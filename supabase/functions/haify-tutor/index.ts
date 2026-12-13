import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

const normalize = (s: string) => s.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const words = (s: string) => normalize(s).match(/[a-z0-9]{3,}/g) || [];
const stop = new Set(["dans","avec","pour","quoi","quel","quelle","quels","quelles","comment","pourquoi","est","sont","une","des","les","aux","sur","par","que","qui","plus","moins","cela","cette","votre","vous","peut","faire","sert","principalement"]);

function retrieve(question: string, content: string) {
  const terms = [...new Set(words(question).filter(w => !stop.has(w)))];
  const paragraphs = content.split(/\n{1,}|(?<=[.!?])\s+/).map(x => x.trim()).filter(x => x.length > 35);
  return paragraphs.map(text => ({
    text,
    score: terms.reduce((n, term) => n + (normalize(text).includes(term) ? 1 : 0), 0),
  })).filter(x => x.score > 0).sort((a,b) => b.score-a.score).slice(0,4);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Méthode non autorisée." }, 405);
  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY") ?? Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anon || !service) return json({ error: "Configuration Supabase incomplète." }, 503);
  const auth = req.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token) return json({ error: "Connectez-vous pour utiliser le tuteur HAIFY." }, 401);
  const userClient = createClient(url, anon, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false, autoRefreshToken: false } });
  const { data: userData, error: userError } = await userClient.auth.getUser(token);
  if (userError || !userData.user) return json({ error: "Session invalide. Reconnectez-vous." }, 401);
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Requête invalide." }, 400); }
  if (body.action === "grade_assessment") return json({ error: "La correction automatique n'est pas encore activée : les évaluations ne contiennent pas de corrigés de référence. Le tuteur peut toutefois vous aider à réviser chaque leçon avant l'examen." }, 501);
  const domainSlug = typeof body.domain_slug === "string" ? body.domain_slug : "";
  const lessonId = typeof body.lesson_id === "string" ? body.lesson_id : "";
  const question = typeof body.message === "string" ? body.message.trim().slice(0, 2000) : "";
  if (!question || !domainSlug || !lessonId) return json({ error: "Choisissez une leçon et écrivez votre question." }, 400);
  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
  const userId = userData.user.id;
  const { data: enrollment } = await admin.from("enrollments").select("id").eq("user_id", userId).eq("domain_slug", domainSlug).eq("status", "active").maybeSingle();
  if (!enrollment) return json({ error: "Un abonnement actif est nécessaire pour utiliser le tuteur de ce domaine." }, 403);
  const { data: lesson, error: lessonError } = await admin.from("lessons").select("title,summary,content_md").eq("id", lessonId).eq("domain_slug", domainSlug).eq("published", true).maybeSingle();
  if (lessonError || !lesson) return json({ error: "Leçon introuvable." }, 404);
  const { data: count, error: quotaError } = await admin.rpc("consume_haify_ai_request", { p_user_id: userId });
  if (quotaError) return json({ error: "Impossible de vérifier le quota du tuteur." }, 503);
  if (count === 0) return json({ error: "Limite quotidienne atteinte : 30 questions par jour. Revenez demain.", remaining: 0 }, 429);
  const matches = retrieve(question, lesson.content_md || "");
  const answer = matches.length
    ? `Voici les éléments du cours « ${lesson.title} » qui répondent le mieux à votre question :\n\n${matches.map((m,i) => `${i+1}. ${m.text}`).join("\n\n")}\n\nÀ retenir : reformulez ces idées avec vos propres mots, puis essayez de donner un exemple. Si vous voulez, posez une question plus précise sur l'un de ces points.`
    : `Je suis le tuteur pédagogique HAIFY, en mode gratuit basé sur les contenus du cours. Je n'ai pas trouvé de passage correspondant précisément à votre question dans « ${lesson.title} ».\n\nRésumé de la leçon : ${lesson.summary || "Aucun résumé n'est encore disponible."}\n\nEssayez de préciser le mot ou la notion qui vous pose problème. Je préfère vous dire quand le cours ne contient pas la réponse plutôt que d'inventer une explication.`;
  return json({ answer, remaining: 30 - count, mode: "course_retrieval", model: "HAIFY tutor sans API externe" });
});
