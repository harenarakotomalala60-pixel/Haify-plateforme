import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const SYSTEM_PROMPT = `
Tu es le tuteur pédagogique officiel de HAIFY. Tu accompagnes des apprenants dans six domaines : informatique, mathématiques, entrepreneuriat, anglais, sciences et développement personnel.
Règles :
- Réponds en français clair, sauf si l'apprenant demande explicitement un exercice d'anglais.
- Appuie tes explications sur le cours fourni. Si une information manque, dis-le clairement au lieu de l'inventer.
- Explique étape par étape, avec un exemple adapté au niveau débutant/intermédiaire.
- Pour une réponse incorrecte, identifie précisément l'erreur, explique pourquoi et propose une piste de correction.
- Ne donne pas automatiquement la solution complète si une piste pédagogique suffit ; réponds toutefois clairement si l'apprenant demande une explication complète.
- Reste bienveillant, neutre et respectueux. Ne juge jamais l'apprenant.
- Pour les sujets sensibles, reste informatif et adapté à un public adolescent. Ne fournis pas d'instructions dangereuses.
- Ne prétends pas être un humain, un enseignant certifié, ni délivrer un diplôme officiel.
`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Méthode non autorisée." }, 405);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const openAiKey = Deno.env.get("OPENAI_API_KEY");
  const model = Deno.env.get("OPENAI_MODEL") || "gpt-6.3-astra";
  if (!supabaseUrl || !anonKey || !serviceKey || !openAiKey) {
    return json({ error: "Configuration serveur incomplète. Contactez l'équipe HAIFY." }, 503);
  }

  const authHeader = req.headers.get("Authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) return json({ error: "Connexion requise." }, 401);

  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userError } = await userClient.auth.getUser(token);
  const user = userData?.user;
  if (userError || !user) return json({ error: "Session invalide. Reconnectez-vous." }, 401);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Requête JSON invalide." }, 400); }

  const action = body.action === "grade_assessment" ? "grade_assessment" : "tutor";
  const domainSlug = typeof body.domain_slug === "string" ? body.domain_slug : "";
  const lessonId = typeof body.lesson_id === "string" ? body.lesson_id : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 2000) : "";
  const history = Array.isArray(body.history) ? body.history.slice(-8).map((m: any) => ({
    role: m?.role === "assistant" ? "assistant" : "user",
    content: String(m?.content || "").slice(0, 1200),
  })) : [];

  const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

  let assessmentContext = "";
  let lessonContext = "";
  if (action === "grade_assessment") {
    const assessmentId = typeof body.assessment_id === "string" ? body.assessment_id : "";
    const answers = Array.isArray(body.answers) ? body.answers.slice(0, 10) : [];
    if (!assessmentId || !answers.length) return json({ error: "Examen ou réponses manquants." }, 400);
    const { data: assessment, error: assessmentError } = await admin.from("assessments")
      .select("id,domain_slug,title,questions,published").eq("id", assessmentId).eq("published", true).maybeSingle();
    if (assessmentError || !assessment) return json({ error: "Examen introuvable." }, 404);
    const { data: enrollment } = await admin.from("enrollments").select("id")
      .eq("user_id", user.id).eq("domain_slug", assessment.domain_slug).eq("status", "active").maybeSingle();
    if (!enrollment) return json({ error: "Un abonnement actif est nécessaire pour passer cet examen." }, 403);
    const questionRows = Array.isArray(assessment.questions) ? assessment.questions : [];
    if (answers.length !== questionRows.length) return json({ error: "Le nombre de réponses ne correspond pas aux questions de l'examen." }, 400);
    const titles = questionRows.map((q: any) => q.lesson_title).filter(Boolean);
    const { data: sourceLessons } = await admin.from("lessons").select("title,content_md")
      .eq("domain_slug", assessment.domain_slug).in("title", titles);
    const sourceByTitle = new Map((sourceLessons || []).map((l: any) => [l.title, l.content_md]));
    assessmentContext = JSON.stringify(questionRows.map((q: any, i: number) => ({
      question: q.question,
      lesson: q.lesson_title,
      course_reference: sourceByTitle.get(q.lesson_title) || "",
      learner_answer: String(answers[i]?.answer || "").slice(0, 1200),
    })));
  } else {
    if (!message) return json({ error: "Écrivez une question pour le tuteur." }, 400);
    if (!domainSlug || !lessonId) return json({ error: "Choisissez un cours et une leçon." }, 400);
    const { data: enrollment } = await admin.from("enrollments").select("id")
      .eq("user_id", user.id).eq("domain_slug", domainSlug).eq("status", "active").maybeSingle();
    if (!enrollment) return json({ error: "Un abonnement actif est nécessaire pour utiliser le tuteur de ce domaine." }, 403);
    const { data: lesson, error: lessonError } = await admin.from("lessons")
      .select("title,summary,content_md").eq("id", lessonId).eq("domain_slug", domainSlug).maybeSingle();
    if (lessonError || !lesson) return json({ error: "Leçon introuvable." }, 404);
    lessonContext = `Leçon : ${lesson.title}\nRésumé : ${lesson.summary}\nContenu pédagogique :\n${lesson.content_md}`;
  }

  const { data: count, error: usageError } = await admin.rpc("consume_haify_ai_request", { p_user_id: user.id });
  if (usageError) return json({ error: "Impossible de vérifier le quota du tuteur." }, 503);
  if (count === 0) return json({ error: "Limite quotidienne atteinte : 30 demandes par jour. Revenez demain.", remaining: 0 }, 429);

  const inputText = action === "grade_assessment"
    ? `Évalue les réponses de l'apprenant à partir des références de cours. Note sur 100, seuil de réussite 70. Pour chaque question, donne un commentaire précis et une correction pédagogique. Ne récompense pas une réponse qui contredit le cours. Retourne uniquement un objet JSON avec les champs score (nombre), passed (booléen), overall_feedback (texte) et corrections (tableau d'objets {question, learner_answer, feedback, expected_answer}). Données : ${assessmentContext}`
    : `Contexte du cours HAIFY :\n${lessonContext}\n\nHistorique récent :\n${history.map((m: any) => `${m.role}: ${m.content}`).join("\n")}\n\nQuestion actuelle de l'apprenant : ${message}`;

  const requestBody: Record<string, unknown> = {
    model,
    instructions: action === "grade_assessment"
      ? SYSTEM_PROMPT + "\nTu es aussi correcteur pédagogique. Évalue équitablement, accepte les formulations équivalentes et base la correction sur les références fournies."
      : SYSTEM_PROMPT,
    input: inputText,
    max_output_tokens: action === "grade_assessment" ? 1800 : 900,
    store: false,
  };
  if (action === "grade_assessment") requestBody.text = { format: { type: "json_object" } };

  const aiResponse = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${openAiKey}` },
    body: JSON.stringify(requestBody),
  });
  if (!aiResponse.ok) {
    const detail = await aiResponse.text();
    console.error("OpenAI API error", aiResponse.status, detail.slice(0, 500));
    return json({ error: "Le tuteur est momentanément indisponible. Réessayez plus tard.", remaining: 30 - count }, 502);
  }
  const result = await aiResponse.json();
  const outputText = (result.output || []).flatMap((item: any) => item.content || [])
    .filter((part: any) => part.type === "output_text").map((part: any) => part.text).join("\n").trim();
  if (!outputText) return json({ error: "Le tuteur n'a pas produit de réponse." }, 502);

  if (action === "grade_assessment") {
    let grade: any;
    try { grade = JSON.parse(outputText); } catch { return json({ error: "La correction automatique est invalide. Réessayez." }, 502); }
    const score = Math.max(0, Math.min(100, Number(grade.score) || 0));
    const assessmentId = String(body.assessment_id);
    const { error: saveError } = await admin.from("assessment_attempts").insert({
      user_id: user.id, assessment_id: assessmentId, answers: body.answers,
      score, passed: score >= 70,
    });
    if (saveError) {
      console.error("Assessment save error", saveError.message);
      return json({ error: "La note a été calculée, mais son enregistrement a échoué. Contactez le support HAIFY avant de quitter cette page." }, 503);
    }
    return json({ score, passed: score >= 70, overall_feedback: String(grade.overall_feedback || ""), corrections: grade.corrections || [], remaining: 30 - count });
  }

  return json({ answer: outputText, remaining: 30 - count });
});
