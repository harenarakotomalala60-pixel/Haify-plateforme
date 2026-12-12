import { createClient } from '@supabase/supabase-js';

const MAX_ITEMS = 20;
const MAX_TEXT = 6000;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'Connexion requise.' });

  const { OPENAI_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  if (!OPENAI_API_KEY || !SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(503).json({ error: 'La correction IA n’est pas encore configurée.' });
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: 'Bearer ' + token } }
  });
  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user) return res.status(401).json({ error: 'Session invalide.' });
  const adminDb = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  const { data: quotaAllowed, error: quotaError } = await supabase.rpc('consume_haify_ai_quota', { max_requests: 30 });
  if (quotaError) return res.status(503).json({ error: 'Le quota IA doit être configuré dans Supabase.' });
  if (!quotaAllowed) return res.status(429).json({ error: 'Limite quotidienne de 30 demandes IA atteinte. Réessaie demain.' });

  const body = req.body || {};
  const kind = body.kind === 'exam' ? 'exam' : 'lesson';
  const domain = typeof body.domain === 'string' ? body.domain.slice(0, 100) : 'Général';
  const domainId = typeof body.domainId === 'string' ? body.domainId : '';
  const allowedDomains = ['info', 'math', 'entrepreneur', 'langues', 'science', 'autonomie'];
  const title = typeof body.title === 'string' ? body.title.slice(0, 200) : 'Évaluation';
  if (!allowedDomains.includes(domainId)) return res.status(400).json({ error: 'Domaine invalide.' });
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > MAX_ITEMS) {
    return res.status(400).json({ error: 'Nombre de questions invalide.' });
  }

  const items = [];
  let totalPoints = 0;
  for (const item of body.items) {
    const question = typeof item.question === 'string' ? item.question.trim() : '';
    const expected = typeof item.expected === 'string' ? item.expected.trim() : '';
    const answer = typeof item.answer === 'string' ? item.answer.trim() : '';
    const points = Number(item.points);
    if (!question || question.length > MAX_TEXT || expected.length > MAX_TEXT || answer.length < 2 || answer.length > MAX_TEXT || !Number.isFinite(points) || points <= 0 || points > 100) {
      return res.status(400).json({ error: 'Une question ou une réponse est invalide.' });
    }
    totalPoints += points;
    items.push({ question, expected, answer, points });
  }
  if (totalPoints <= 0 || totalPoints > 1000) return res.status(400).json({ error: 'Barème invalide.' });

  const lessonNumber = Number(body.lessonNumber);
  if (kind === 'lesson' && (!Number.isInteger(lessonNumber) || lessonNumber < 1 || lessonNumber > 16 || items.length !== 1)) {
    return res.status(400).json({ error: 'Leçon invalide.' });
  }
  if (kind === 'exam' && items.length < 2) return res.status(400).json({ error: 'Examen invalide.' });

  const rubric = items.map((item, index) => ({
    index,
    points: item.points,
    question: item.question,
    expected_criteria: item.expected,
    learner_answer: item.answer
  }));

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + OPENAI_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        instructions: 'Tu es le correcteur pédagogique de HAIFY. Évalue avec bienveillance, rigueur et impartialité. Compare chaque réponse aux critères attendus sans exiger une formulation identique. Accepte toute réponse équivalente et correcte. N’invente pas d’éléments absents. Pour chaque question, attribue un pourcentage de maîtrise de 0 à 100, puis explique brièvement les points réussis et à améliorer. Si une réponse est vide ou hors sujet, attribue une note basse. Ne révèle pas de données personnelles. Le résultat est une aide pédagogique et doit pouvoir être revu par un enseignant.',
        input: JSON.stringify({ kind, domain, title, total_points: totalPoints, items: rubric }),
        text: {
          format: {
            type: 'json_schema',
            name: 'haify_correction',
            strict: true,
            schema: {
              type: 'object',
              additionalProperties: false,
              properties: {
                items: {
                  type: 'array',
                  items: {
                    type: 'object',
                    additionalProperties: false,
                    properties: {
                      index: { type: 'integer' },
                      mastery: { type: 'number' },
                      feedback: { type: 'string' }
                    },
                    required: ['index', 'mastery', 'feedback']
                  }
                },
                feedback: { type: 'string' }
              },
              required: ['items', 'feedback']
            }
          }
        }
      })
    });

    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: 'Le service de correction IA a rencontré un problème.' });
    const output = (data.output || []).flatMap(item => item.content || []).find(item => item.type === 'output_text')?.text;
    if (!output) return res.status(502).json({ error: 'La correction IA n’a pas retourné de résultat exploitable.' });

    const graded = JSON.parse(output);
    const byIndex = new Map((graded.items || []).map(item => [Number(item.index), item]));
    let weighted = 0;
    const details = items.map((item, index) => {
      const mark = byIndex.get(index);
      const mastery = Math.max(0, Math.min(100, Number(mark?.mastery) || 0));
      weighted += mastery * item.points;
      return { index, points: item.points, score: Math.round(mastery * item.points) / 100, feedback: String(mark?.feedback || 'Réponse à revoir.') };
    });
    const score = Math.round((weighted / totalPoints) * 100);
    const feedback = String(graded.feedback || 'Correction terminée.');
    let saved;
    if (kind === 'exam') {
      const passed = score >= 70;
      const answers = Object.fromEntries(items.map((item, index) => [String(index), item.answer]));
      const { data, error: saveError } = await adminDb.from('exam_submissions')
        .insert({ user_id: user.id, domain_id: domainId, answers, feedback, score, passed })
        .select('id,score,passed,created_at').single();
      if (saveError) return res.status(503).json({ error: 'La correction est prête, mais son enregistrement a échoué.' });
      saved = data;
    } else {
      const itemAnswer = items[0].answer;
      const { data, error: saveError } = await adminDb.from('lesson_submissions')
        .insert({ user_id: user.id, domain_id: domainId, lesson_number: lessonNumber, answer: itemAnswer, feedback, score })
        .select('id,score,created_at').single();
      if (saveError) return res.status(503).json({ error: 'La correction est prête, mais son enregistrement a échoué.' });
      const { error: progressError } = await adminDb.from('lesson_progress').upsert({
        user_id: user.id, domain_id: domainId, lesson_number: lessonNumber,
        completed: true, updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,domain_id,lesson_number' });
      if (progressError) return res.status(503).json({ error: 'La réponse est enregistrée, mais la progression n’a pas pu être mise à jour.' });
      saved = data;
    }
    return res.status(200).json({ score, feedback, details, totalPoints, saved, passed: kind === 'exam' ? score >= 70 : undefined });
  } catch {
    return res.status(500).json({ error: 'Impossible de réaliser la correction pour le moment.' });
  }
}
