import { createClient } from "@supabase/supabase-js";

const MODEL = "google/gemini-2.5-flash-lite";
function send(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  return res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "Méthode non autorisée." });
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token) return send(res, 401, { error: "Connectez-vous pour faire corriger votre exercice." });

  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  // Vercel Functions expose the short-lived OIDC token on the incoming request header.
  const oidc = req.headers["x-vercel-oidc-token"] || process.env.VERCEL_OIDC_TOKEN;
  if (!url || !key || !oidc) return send(res, 503, { error: "Le correcteur IA n'est pas configuré sur ce déploiement." });

  const supabase = createClient(url, key, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  try {
    const { data: authData, error: authError } = await supabase.auth.getUser(token);
    if (authError || !authData.user) return send(res, 401, { error: "Session invalide. Reconnectez-vous." });

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const domainSlug = typeof body.domain_slug === "string" ? body.domain_slug.trim() : "";
    const lessonId = typeof body.lesson_id === "string" ? body.lesson_id.trim() : "";
    const answer = typeof body.answer === "string" ? body.answer.trim().slice(0, 6000) : "";
    if (!domainSlug || !lessonId || answer.length < 2) return send(res, 400, { error: "Écrivez votre réponse avant de la soumettre." });

    const { data: isAdmin, error: adminError } = await supabase.rpc("is_haify_admin");
    if (adminError) return send(res, 403, { error: "Impossible de vérifier les droits du compte." });
    if (!isAdmin) {
      const { data: enrollment, error: enrollmentError } = await supabase.from("enrollments")
        .select("id").eq("user_id", authData.user.id).eq("domain_slug", domainSlug).eq("status", "active").maybeSingle();
      if (enrollmentError || !enrollment) return send(res, 403, { error: "Un accès actif à ce domaine est nécessaire pour faire corriger cet exercice." });
    }

    const { data: lesson, error: lessonError } = await supabase.from("lessons")
      .select("id,title,summary,content_md").eq("id", lessonId).eq("domain_slug", domainSlug).eq("published", true).maybeSingle();
    if (lessonError || !lesson) return send(res, 404, { error: "Leçon introuvable." });

    const content = String(lesson.content_md || "");
    const exerciseMatch = content.match(/^##\s+Exercice(?:\s+pratique)?\s*\n([\s\S]*?)(?=^##\s|$)/im);
    const correctionMatch = content.match(/^##\s+Corrigé(?:\s+détaillé)?\s*\n([\s\S]*?)(?=^##\s|$)/im);
    const verificationMatch = content.match(/^##\s+Vérification des acquis\s*\n([\s\S]*?)(?=^##\s|$)/im);
    const exercise = exerciseMatch?.[1]?.trim() || "";
    const reference = [correctionMatch?.[1], verificationMatch?.[1]].filter(Boolean).join("\n\n");
    if (!exercise) return send(res, 404, { error: "Cette leçon ne contient pas encore d'exercice interactif." });
    if (!reference) return send(res, 503, { error: "Le corrigé de référence de cet exercice n'est pas encore disponible. L'équipe HAIFY doit compléter cette leçon." });

    let used = 0;
    if (!isAdmin) {
      const { data, error } = await supabase.rpc("consume_haify_ai_request", { p_user_id: authData.user.id });
      if (error) return send(res, 503, { error: "Impossible de vérifier le quota IA." });
      used = data;
      if (used === 0) return send(res, 429, { error: "Limite quotidienne de 30 demandes IA atteinte. Réessayez demain.", remaining: 0 });
    }

    const system = `Tu es le correcteur pédagogique IA de HAIFY. Tu évalues la réponse d'un élève avec bienveillance, impartialité et exigence.
Évalue uniquement par rapport à la consigne et au corrigé de référence fournis, sans exiger les mêmes mots. Accepte toute réponse alternative correcte et les formulations simples. N'invente pas d'éléments attendus qui ne découlent pas du cours. Tiens compte des réponses partielles et explique les points manquants. Ne donne jamais la note maximale si la réponse est vide, hors sujet ou manifestement insuffisante.
La note est un nombre entier de 0 à 100. Si la consigne demande plusieurs éléments, répartis équitablement les points. Pour une activité ouverte, évalue la pertinence, la justesse, la complétude et la justification.
Réponds exclusivement avec un objet JSON valide ayant exactement ces clés : score (entier 0-100), verdict (une courte appréciation), feedback (explication pédagogique de la note), strengths (tableau de points réussis), improvements (tableau de points à améliorer), model_answer (proposition de réponse ou démarche correcte).
Rédige en français simple. Ne prétends pas avoir vérifié des sources externes.`;

    const prompt = `Domaine : ${domainSlug}
Leçon : ${lesson.title}
Résumé : ${lesson.summary || ""}
Consigne de l'exercice :
${exercise}

Corrigé de référence confidentiel (à utiliser pour évaluer, ne le recopier qu'en synthèse utile après la réponse) :
${reference.slice(0, 5000)}

Réponse de l'élève :
${answer}`;

    const response = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${oidc}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "system", content: system }, { role: "user", content: prompt }],
        temperature: 0.1,
        max_tokens: 1000,
        response_format: { type: "json_object" },
      }),
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) {
      const details = await response.text().catch(() => "");
      console.error("HAIFY exercise grader gateway", response.status, details.slice(0, 400));
      return send(res, response.status === 429 ? 429 : 502, { error: "Le correcteur IA ne répond pas correctement. Réessayez plus tard.", remaining: isAdmin ? null : Math.max(0, 30 - used) });
    }
    const result = await response.json();
    const raw = result?.choices?.[0]?.message?.content;
    let grade;
    try { grade = JSON.parse(String(raw || "").replace(/^```(?:json)?\s*|\s*```$/g, "")); }
    catch { return send(res, 502, { error: "Le correcteur IA a renvoyé une réponse inexploitable. Réessayez." }); }
    const score = Number(grade.score);
    if (!Number.isFinite(score) || score < 0 || score > 100 || typeof grade.feedback !== "string") {
      return send(res, 502, { error: "La correction IA est incomplète. Réessayez." });
    }
    return send(res, 200, {
      score: Math.round(score),
      verdict: String(grade.verdict || "Correction terminée").slice(0, 180),
      feedback: grade.feedback.slice(0, 3000),
      strengths: Array.isArray(grade.strengths) ? grade.strengths.slice(0, 8).map(x => String(x).slice(0, 300)) : [],
      improvements: Array.isArray(grade.improvements) ? grade.improvements.slice(0, 8).map(x => String(x).slice(0, 300)) : [],
      model_answer: String(grade.model_answer || "").slice(0, 2000),
      remaining: isAdmin ? null : Math.max(0, 30 - used),
      model: MODEL,
    });
  } catch (error) {
    console.error("HAIFY exercise grading error", error);
    return send(res, 500, { error: "Une erreur inattendue a interrompu la correction." });
  }
}
