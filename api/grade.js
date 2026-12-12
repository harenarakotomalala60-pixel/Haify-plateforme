import { createClient } from '@supabase/supabase-js';
import { getLesson, getExam } from '../src/data/curriculum.js';

const MAX_TEXT = 6000;
const domainNames = {
  info: 'Informatique',
  math: 'Mathématiques',
  entrepreneur: 'Entrepreneuriat',
  langues: 'Langues',
  science: 'Sciences',
  autonomie: 'Développement personnel'
};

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

  const body = req.body || {};
  const kind = body.kind === 'exam' ? 'exam' : 'lesson';
  const domainId = typeof body.domainId === 'string' ? body.domainId : '';
  if (!Object.prototype.hasOwnProperty.call(domainNames, domainId)) {
    return res.status(400).json({ error: 'Domaine invalide.' });
  }

  let title = '';
  let items = [];
  let lessonNumber = null;
  if (kind === 'lesson') {
    lessonNumber = Number(body.lessonNumber);
    const answer = typeof body.answer === 'string' ? body.answer.trim() : '';
    if (!Number.isInteger(lessonNumber) || lessonNumber < 1 || lessonNumber > 16) {
      return res.status(400).json({ error: 'Leçon invalide.' });
    }
    if (answer.length < 2 || answer.length > MAX_TEXT) {
      return res.status(400).json({ error: 'Réponse invalide.' });
    }
    const lesson = getLesson(domainId, lessonNumber - 1);
    if (!lesson) return res.status(404).json({ error: 'Contenu de leçon introuvable.' });
    title = lesson.title;
    items = [{ question: lesson.exercise, expected: lesson.correction, answer, points: 100 }];
  } else {
    const exam = getExam(domainId);
    if (!exam || !Array.isArray(exam.questions)) return res.status(404).json({ error: 'Examen introuvable.' });
    title = exam.title;
    items = exam.questions.map((question, index) => ({
      question: question[0],
      points: Number(question[1]),
      expected: question[2],
      answer: typeof body.answers?.[index] === 'string' ? body.answers[index].trim() : ''
    }));
    if (items.some(item => !item.answer || item.answer.length < 2 || item.answer.length > MAX_TEXT)) {
      return res.status(400).json({ error: 'Réponds à toutes les questions avec un minimum de précision.' });
    }
  }

  const totalPoints = items.reduce((sum, item) => sum + item.points, 0);
  if (!Number.isFinite(totalPoints) || totalPoints <= 0 || totalPoints > 1000) {
    return res.status(400).json({ error: 'Barème invalide.' });
  }

  const { data: quotaAllowed, error: quotaError } = await supabase.rpc('consume_haify_ai_quota', { max_requests: 30 });
  if (quotaError) return res.status(503).json({ error: 'Le quota IA doit être configuré dans Supabase.' });
  if (!quotaAllowed) return res.status(429).json({ error: 'Limite quotidienne de 30 demandes IA atteinte. Réessaie demain.' });

  const adminDb = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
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
        input: JSON.stringify({ kind, domain: domainNames[domainId], title, total_points: totalPoints, items: rubric }),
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
    const passed = kind === 'exam' ? score >= 70 : undefined;

    if (kind === 'exam') {
      const answers = Object.fromEntries(items.map((item, index) => [String(index), item.answer]));
      const { data: savedExam, error: saveError } = await adminDb.from('exam_submissions')
        .insert({ user_id: user.id, domain_id: domainId, answers, feedback, details, score, passed })
        .select('id,score,passed,created_at').single();
      if (saveError) return res.status(503).json({ error: 'La correction est prête, mais son enregistrement a échoué.' });
      saved = savedExam;
    } else {
      const { data: savedLesson, error: saveError } = await adminDb.from('lesson_submissions')
        .insert({ user_id: user.id, domain_id: domainId, lesson_number: lessonNumber, answer: items[0].answer, feedback, details, score })
        .select('id,score,created_at').single();
      if (saveError) return res.status(503).json({ error: 'La correction est prête, mais son enregistrement a échoué.' });
      const { error: progressError } = await adminDb.from('lesson_progress').upsert({
        user_id: user.id, domain_id: domainId, lesson_number: lessonNumber,
        completed: true, updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,domain_id,lesson_number' });
      if (progressError) return res.status(503).json({ error: 'La réponse est enregistrée, mais la progression n’a pas pu être mise à jour.' });
      saved = savedLesson;
    }
    return res.status(200).json({ score, feedback, details, totalPoints, saved, passed });
  } catch {
    return res.status(500).json({ error: 'Impossible de réaliser la correction pour le moment.' });
  }
}
