import { createClient } from "@supabase/supabase-js";

const MODEL = "google/gemini-2.5-flash-lite";
const MAX_QUESTION = 2000;
const MAX_HISTORY = 8;
const MAX_CONTEXT_CHARS = 30000;

function send(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  return res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "Méthode non autorisée." });

  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) return send(res, 401, { error: "Connectez-vous pour utiliser le tuteur HAIFY." });

  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const anonKey = process.env.VITE_SUPABASE_ANON_KEY;
  // Vercel Functions expose the short-lived OIDC token on the incoming request header.
  const oidcToken = req.headers["x-vercel-oidc-token"] || process.env.VERCEL_OIDC_TOKEN;
  if (!supabaseUrl || !anonKey) return send(res, 503, { error: "Configuration de la base de données indisponible." });
  if (!oidcToken) return send(res, 503, { error: "Authentification IA Vercel indisponible. Le tuteur IA n'est pas encore activé sur ce déploiement." });

  const supabase = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  try {
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData.user) return send(res, 401, { error: "Session invalide. Reconnectez-vous." });

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const domainSlug = typeof body.domain_slug === "string" ? body.domain_slug.trim() : "";
    const lessonId = typeof body.lesson_id === "string" ? body.lesson_id.trim() : "";
    const question = typeof body.message === "string" ? body.message.trim().slice(0, MAX_QUESTION) : "";
    if (!domainSlug || !lessonId || !question) return send(res, 400, { error: "Choisissez un domaine et une leçon, puis posez votre question." });

    const { data: isAdmin, error: adminError } = await supabase.rpc("is_haify_admin");
    if (adminError) return send(res, 403, { error: "Impossible de vérifier les droits du compte." });
    if (!isAdmin) {
      const { data: enrollment, error: enrollmentError } = await supabase
        .from("enrollments").select("id")
        .eq("user_id", userData.user.id).eq("domain_slug", domainSlug).eq("status", "active").maybeSingle();
      if (enrollmentError) return send(res, 403, { error: "Impossible de vérifier votre accès au domaine." });
      if (!enrollment) return send(res, 403, { error: "Un accès actif à ce domaine est nécessaire pour utiliser son tuteur." });
    }

    const [{ data: domain, error: domainError }, { data: lessons, error: lessonsError }] = await Promise.all([
      supabase.from("domains").select("title,description").eq("slug", domainSlug).maybeSingle(),
      supabase.from("lessons").select("id,title,summary,content_md,position")
        .eq("domain_slug", domainSlug).eq("published", true).order("position"),
    ]);
    if (domainError || !domain) return send(res, 404, { error: "Domaine introuvable." });
    if (lessonsError || !lessons?.length) return send(res, 503, { error: "Les leçons de ce domaine ne sont pas disponibles." });
    const selected = lessons.find((lesson) => lesson.id === lessonId);
    if (!selected) return send(res, 404, { error: "La leçon choisie n'appartient pas à ce domaine." });

    let used = 0;
    if (!isAdmin) {
      const { data, error: quotaError } = await supabase.rpc("consume_haify_ai_request", { p_user_id: userData.user.id });
      if (quotaError) return send(res, 503, { error: "Impossible de vérifier le quota du tuteur." });
      used = data;
      if (used === 0) return send(res, 429, { error: "Limite quotidienne atteinte : 30 questions par jour. Revenez demain.", remaining: 0 });
    }

    let context = "";
    for (const lesson of lessons) {
      const entry = [
        `LEÇON ${lesson.position}: ${lesson.title}`,
        lesson.summary || "",
        String(lesson.content_md || "").slice(0, lesson.id === lessonId ? 6500 : 1800),
      ].filter(Boolean).join("\n");
      if (context.length + entry.length > MAX_CONTEXT_CHARS) break;
      context += entry + "\n\n---\n\n";
    }

    const history = Array.isArray(body.history)
      ? body.history.slice(-MAX_HISTORY).filter((m) =>
          m && (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" && m.content.length <= 2000
        ).map((m) => ({ role: m.role, content: m.content }))
      : [];

    const system = `Tu es HAIFY, un tuteur pédagogique patient, clair et exigeant, destiné à des élèves qui apprennent dans plusieurs domaines : informatique, mathématiques, entrepreneuriat, langues, sciences, développement personnel et musique (guitare et piano).
Tu réponds à toute question raisonnable liée au domaine choisi, même si la formulation est familière, comporte des fautes ou ne reprend pas les mots exacts du cours.
LANGUE : réponds dans la langue de l'élève (français, malgache ou anglais) et adapte le niveau à sa question.
PÉDAGOGIE : commence par une réponse directe, puis explique progressivement avec des mots simples. Donne un exemple concret adapté au contexte de Madagascar quand c'est pertinent. Pour un calcul, montre les étapes et vérifie le résultat. Pour une notion, donne une définition, explique son utilité et distingue les notions proches. Pour une question de méthode, donne des étapes concrètes. Si l'élève est confus, reformule autrement sans le juger.
FIDÉLITÉ : utilise d'abord le programme fourni. Si les cours ne contiennent pas l'information, tu peux mobiliser tes connaissances générales pour répondre, mais indique brièvement que cette précision dépasse les leçons HAIFY. Ne prétends jamais qu'une information absente figure dans le cours. Si la question est ambiguë, pose une seule question de clarification.
SÉCURITÉ ET HONNÊTETÉ : ne fabrique pas de faits, de références ou de corrigés. Si tu n'es pas sûr, dis-le. Ne demande jamais de mot de passe, code secret ou donnée bancaire. Ne donne pas de conseil professionnel personnalisé à la place d'un adulte qualifié.
FORMAT : réponse lisible avec petits titres ou listes seulement si utiles. Évite les réponses vagues du type « relis le cours ». Termine si utile par une petite question pour vérifier la compréhension, mais pas systématiquement.
Domaine : ${domain.title}. Description : ${domain.description || ""}.
Leçon ouverte : ${selected.title}.
Pour le domaine Musique, accompagne l’élève dans la pratique de la guitare ou du piano selon son instrument, explique progressivement les notions de rythme, notes, accords, lecture et technique. Ne suppose jamais qu’il possède un instrument ou du matériel particulier.
CONTENU DU PROGRAMME DE CE DOMAINE (plusieurs leçons) :
${context}`;

    const gatewayResponse = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${oidcToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: system },
          ...history,
          { role: "user", content: question },
        ],
        temperature: 0.35,
        max_tokens: 900,
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (!gatewayResponse.ok) {
      const details = await gatewayResponse.text().catch(() => "");
      console.error("AI Gateway error", gatewayResponse.status, details.slice(0, 500));
      const status = gatewayResponse.status === 429 ? 429 : 502;
      return send(res, status, { error: gatewayResponse.status === 429
        ? "Le service IA est momentanément très sollicité. Réessayez dans un instant."
        : "Le service IA n'a pas répondu correctement. Réessayez plus tard.", remaining: Math.max(0, 30 - used) });
    }
    const result = await gatewayResponse.json();
    const answer = result?.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) return send(res, 502, { error: "Le tuteur n'a pas produit de réponse. Réessayez." });
    return send(res, 200, {
      answer: answer.trim(),
      remaining: isAdmin ? null : Math.max(0, 30 - used),
      model: MODEL,
      mode: "generative_course_tutor",
      lessons_searched: lessons.length,
    });
  } catch (error) {
    console.error("HAIFY tutor error", error);
    return send(res, 500, { error: "Une erreur inattendue a interrompu la réponse du tuteur." });
  }
}
