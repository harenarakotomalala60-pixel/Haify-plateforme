const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Méthode non autorisée." }), {
      status: 405,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  }

  // Live collection is locked until approved direct merchant credentials
  // from MVola and Airtel Money are provisioned by the responsible adult.
  // Never trust client-side receipts or activate subscriptions from a browser.
  return new Response(JSON.stringify({
    error: "Les paiements MVola et Airtel Money de HAIFY ne sont pas encore activés. Les comptes marchands et les accès API officiels doivent d'abord être validés.",
    paymentMethods: ["MVOLA", "AIRTEL_MONEY"],
    status: "not_configured",
  }), {
    status: 503,
    headers: { ...cors, "Content-Type": "application/json" },
  });
});
