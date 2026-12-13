import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

function hex(bytes: Uint8Array) {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function equal(a: Uint8Array, b: Uint8Array) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
async function validSignature(raw: Uint8Array, header: string | null, secret: string) {
  if (!header || !secret) return false;
  let timestamp = "";
  const signatures: string[] = [];
  for (const item of header.split(",")) {
    const [key, value] = item.trim().split("=", 2);
    if (key === "t") timestamp = value || "";
    if (key === "v1" && /^[0-9a-f]{64}$/.test(value || "")) signatures.push(value);
  }
  if (!/^\d{1,18}$/.test(timestamp) || !signatures.length) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > 300) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const message = new Uint8Array([...new TextEncoder().encode(timestamp + "."), ...raw]);
  const expected = new Uint8Array(await crypto.subtle.sign("HMAC", key, message));
  return signatures.some((signature) => equal(expected, Uint8Array.from(signature.match(/../g)!.map((v) => parseInt(v, 16)))));
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Méthode non autorisée." }, 405);

  const url = Deno.env.get("SUPABASE_URL") || "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!url || !serviceKey) return json({ error: "Configuration Supabase serveur manquante." }, 503);
  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

  // Papi webhook: validate signature on the raw body before trusting the payload.
  if (req.headers.has("X-Papi-Signature")) {
    const raw = new Uint8Array(await req.arrayBuffer());
    const secret = Deno.env.get("PAPI_WEBHOOK_SECRET") || "";
    if (!await validSignature(raw, req.headers.get("X-Papi-Signature"), secret)) return json({ error: "Signature Papi invalide." }, 401);
    let event: Record<string, unknown>;
    try { event = JSON.parse(new TextDecoder().decode(raw)); } catch { return json({ error: "Notification invalide." }, 400); }
    const reference = String(event.merchantPaymentReference || "");
    const token = String(event.notificationToken || "");
    const { data: order } = await admin.from("payment_orders").select("*").eq("reference", reference).maybeSingle();
    // The callback can arrive very quickly, before the checkout request saves
    // notification_token. The signed callback itself is authentic; bind its token
    // to this order on first receipt, then require an exact match thereafter.
    if (!order || !token || (order.notification_token && token !== order.notification_token)
      || Number(event.amount) !== order.amount_mga || event.currency !== "MGA"
      || event.paymentMethod !== order.payment_method) {
      return json({ error: "Notification non reconnue." }, 403);
    }
    if (order.status === "success" || order.status === "failed") return json({ received: true });
    if (event.paymentStatus === "SUCCESS") {
      const { error: updateError } = await admin.from("payment_orders").update({
        status: "success", notification_token: order.notification_token || token,
        papi_payment_reference: String(event.paymentReference || ""),
        fee_mga: Number(event.fee) || 0, paid_at: new Date().toISOString(),
      }).eq("id", order.id);
      if (updateError) return json({ error: "Mise à jour du paiement impossible." }, 500);
      const { error: enrollError } = await admin.from("enrollments").upsert({
        user_id: order.user_id, domain_slug: order.domain_slug, status: "active", updated_at: new Date().toISOString(),
      }, { onConflict: "user_id,domain_slug" });
      if (enrollError) return json({ error: "Paiement reçu, activation à vérifier." }, 500);
    } else if (event.paymentStatus === "FAILED") {
      const { error: updateError } = await admin.from("payment_orders").update({
        status: "failed", notification_token: order.notification_token || token,
      }).eq("id", order.id);
      if (updateError) return json({ error: "Mise à jour du paiement impossible." }, 500);
      await admin.from("enrollments").update({ status: "cancelled", updated_at: new Date().toISOString() })
        .eq("user_id", order.user_id).eq("domain_slug", order.domain_slug);
    }
    return json({ received: true });
  }

  // Checkout: require a valid signed-in Supabase user.
  const authorization = req.headers.get("Authorization") || "";
  const jwt = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!jwt) return json({ error: "Connexion requise." }, 401);
  const publicKey = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY") || "";
  if (!publicKey) return json({ error: "Configuration Supabase publique manquante." }, 503);
  const client = createClient(url, publicKey, { global: { headers: { Authorization: `Bearer ${jwt}` } }, auth: { persistSession: false, autoRefreshToken: false } });
  const { data: authData, error: authError } = await client.auth.getUser(jwt);
  if (authError || !authData.user) return json({ error: "Session invalide." }, 401);

  const apiKey = Deno.env.get("PAPI_API_KEY") || "";
  if (!apiKey || !Deno.env.get("PAPI_WEBHOOK_SECRET")) return json({ error: "Papi n'est pas encore configuré dans les secrets Supabase." }, 503);
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Requête invalide." }, 400); }
  const slug = String(body.domain_slug || "");
  const method = String(body.payment_method || "");
  const phone = String(body.phone_number || "").trim();
  if (!["MVOLA", "AIRTEL_MONEY"].includes(method)) return json({ error: "Moyen de paiement non accepté." }, 400);
  if (!/^\+?\d{9,15}$/.test(phone.replace(/[\s-]/g, ""))) return json({ error: "Numéro de téléphone invalide." }, 400);

  const { data: domain } = await admin.from("domains").select("slug,title,monthly_price_usd").eq("slug", slug).maybeSingle();
  if (!domain || Number(domain.monthly_price_usd) !== 3) return json({ error: "Domaine ou tarif introuvable." }, 400);
  const { data: existing } = await admin.from("enrollments").select("status").eq("user_id", authData.user.id).eq("domain_slug", slug).maybeSingle();
  if (existing?.status === "active") return json({ error: "Abonnement déjà actif." }, 409);

  // Live USD/MGA quote; charge MGA integer, rounded up to avoid undercharging.
  const fxResponse = await fetch("https://open.er-api.com/v6/latest/USD");
  if (!fxResponse.ok) return json({ error: "Taux de change indisponible. Réessayez." }, 503);
  const fx = await fxResponse.json();
  const rate = Number(fx?.rates?.MGA);
  if (fx?.result !== "success" || !Number.isFinite(rate) || rate <= 0) return json({ error: "Taux USD/MGA invalide." }, 503);
  const amount = Math.ceil(3 * rate);
  const reference = `HAIFY-${crypto.randomUUID()}`;
  const name = String(authData.user.user_metadata?.full_name || authData.user.email || "Membre HAIFY").slice(0, 255);
  const { error: insertError } = await admin.from("payment_orders").insert({
    reference, user_id: authData.user.id, domain_slug: slug, amount_mga: amount,
    usd_mga_rate: rate, amount_usd: 3, payment_method: method, payer_phone: phone,
  });
  if (insertError) return json({ error: "Impossible de créer la commande." }, 500);
  const { error: pendingError } = await admin.from("enrollments").upsert({
    user_id: authData.user.id, domain_slug: slug, status: "pending_payment", updated_at: new Date().toISOString(),
  }, { onConflict: "user_id,domain_slug" });
  if (pendingError) {
    await admin.from("payment_orders").update({ status: "failed" }).eq("reference", reference);
    return json({ error: "Impossible de préparer l'inscription." }, 500);
  }

  const papiResponse = await fetch("https://app.papi.mg/engine/api/v1/payments", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Token": apiKey },
    body: JSON.stringify({
      paymentMethod: method, amount, currency: "MGA", reference,
      description: `HAIFY — ${domain.title} — abonnement mensuel 3 USD`,
      notificationUrl: `${url}/functions/v1/haify-payment`,
      clientName: name, payerEmail: authData.user.email || undefined, phoneNumber: phone, lang: "fr",
    }),
  });
  const papi = await papiResponse.json().catch(() => ({}));
  const data = papi?.data;
  if (!papiResponse.ok || !data) {
    await admin.from("payment_orders").update({ status: "failed" }).eq("reference", reference);
    return json({ error: papi?.error?.message || "Papi a refusé la demande de paiement." }, 502);
  }
  if (data.paymentStatus === "FAILED") {
    await admin.from("payment_orders").update({ status: "failed" }).eq("reference", reference);
    return json({ error: data.error?.message || "Le paiement a échoué. Vous pouvez réessayer." }, 400);
  }
  const { error: saveError } = await admin.from("payment_orders").update({
    notification_token: data.notificationToken, papi_payment_reference: data.papiPaymentReference,
    fee_mga: Number(data.payerFee) || 0,
  }).eq("reference", reference);
  if (saveError) return json({ error: "Paiement initié, mais sauvegarde de suivi impossible. Contactez HAIFY." }, 500);
  return json({
    status: data.paymentStatus, reference, amountMGA: amount, rate,
    payerFeeMGA: Number(data.payerFee) || 0, totalMGA: Number(data.totalAmount) || amount,
    message: "Une demande de confirmation vient d'être envoyée sur votre téléphone. Confirmez-la dans votre application mobile money.",
  });
});