// HAIFY AI tutor — Vercel serverless function.
// Configure OPENAI_API_KEY, SUPABASE_URL and SUPABASE_ANON_KEY côté serveur.
import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'Connexion requise.' });

  const { OPENAI_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY } = process.env;
  if (!OPENAI_API_KEY || !SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return res.status(503).json({ error: 'Le tuteur IA n’est pas encore configuré.' });
  }
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: 'Bearer ' + token } }
  });
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return res.status(401).json({ error: 'Session invalide.' });

  const { data: quotaAllowed, error: quotaError } = await supabase.rpc('consume_haify_ai_quota', { max_requests: 30 });
  if (quotaError) return res.status(503).json({ error: 'Le quota IA doit être configuré dans Supabase.' });
  if (!quotaAllowed) return res.status(429).json({ error: 'Limite quotidienne de 30 demandes IA atteinte. Réessaie demain.' });

  const { question, domain, lesson } = req.body || {};
  if (typeof question !== 'string' || question.trim().length < 2 || question.length > 6000) {
    return res.status(400).json({ error: 'Question invalide (2 à 6000 caractères).' });
  }

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        instructions: 'Tu es le tuteur pédagogique de HAIFY. Réponds en français clair, adapte ton explication au niveau de l’apprenant, explique les étapes, encourage le raisonnement personnel et ne prétends pas remplacer un enseignant. Ne demande jamais de données personnelles. Pour une évaluation, donne un retour constructif et explique les erreurs sans humilier.',
        input: `Domaine: ${String(domain || 'général').slice(0,100)}\nLeçon: ${String(lesson || 'non précisée').slice(0,200)}\nQuestion de l’apprenant: ${question.trim()}`
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: 'Le service IA a rencontré un problème.' });
    const answer = (data.output || []).flatMap(item => item.content || []).filter(item => item.type === 'output_text').map(item => item.text).join('\n');
    return res.status(200).json({ answer });
  } catch {
    return res.status(500).json({ error: 'Impossible de contacter le tuteur IA pour le moment.' });
  }
}
