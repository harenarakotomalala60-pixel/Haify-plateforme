import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import './AdminWorkspace.css';
import { RefreshCw, ShieldCheck, Users, Send, BookOpen, TrendingUp, MessageSquare, Activity } from 'lucide-react';

const labels = { pending_payment: 'En attente', active: 'Actif', cancelled: 'Annulé', expired: 'Expiré' };
const dateLabel = value => value ? new Date(value).toLocaleDateString('fr-FR') : 'Aucune activité';

export default function AdminWorkspace({ onNotice }) {
  const [rows, setRows] = useState([]);
  const [progress, setProgress] = useState([]);
  const [domains, setDomains] = useState([]);
  const [busy, setBusy] = useState(false);
  const [updating, setUpdating] = useState('');
  const [tab, setTab] = useState('progress');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [target, setTarget] = useState('all');
  const [domain, setDomain] = useState('all');
  const [sending, setSending] = useState(false);

  const load = useCallback(async () => {
    setBusy(true);
    const [enrollmentResult, progressResult, domainResult] = await Promise.all([
      supabase.rpc('admin_list_enrollments'),
      supabase.rpc('admin_list_learning_progress'),
      supabase.from('domains').select('slug,title').order('title')
    ]);
    if (enrollmentResult.error) onNotice('Chargement des inscriptions impossible : ' + enrollmentResult.error.message);
    else setRows(enrollmentResult.data || []);
    if (progressResult.error) onNotice('Chargement du parcours impossible : ' + progressResult.error.message);
    else setProgress(progressResult.data || []);
    if (!domainResult.error) setDomains(domainResult.data || []);
    setBusy(false);
  }, [onNotice]);

  useEffect(() => { load(); }, [load]);

  const students = useMemo(() => {
    const map = new Map();
    progress.forEach(row => {
      if (!map.has(row.student_id)) map.set(row.student_id, { id: row.student_id, email: row.email, full_name: row.full_name });
    });
    return [...map.values()];
  }, [progress]);

  const changeStatus = async (row, status) => {
    setUpdating(row.enrollment_id);
    const { error } = await supabase.rpc('admin_set_enrollment_status', { p_enrollment_id: row.enrollment_id, p_status: status });
    if (error) onNotice('Modification refusée : ' + error.message);
    else { setRows(current => current.map(item => item.enrollment_id === row.enrollment_id ? { ...item, status } : item)); onNotice('Inscription mise à jour.'); }
    setUpdating('');
  };

  const sendMessage = async event => {
    event.preventDefault();
    if (!title.trim() || !body.trim()) { onNotice('Ajoutez un titre et un message.'); return; }
    setSending(true);
    const { data, error } = await supabase.rpc('admin_send_student_message', {
      p_title: title.trim(),
      p_body: body.trim(),
      p_target_user_id: target === 'all' ? null : target,
      p_domain_slug: domain === 'all' ? null : domain
    });
    if (error) onNotice('Envoi impossible : ' + error.message);
    else { onNotice(data + ' message(s) envoyé(s) dans la messagerie HAIFY.'); setTitle(''); setBody(''); }
    setSending(false);
  };

  return <main className="page-main admin-page">
    <div className="page-intro">
      <div className="eyebrow"><ShieldCheck size={15}/> ADMINISTRATION HAIFY</div>
      <h1>Gestion des <em>apprenants.</em></h1>
      <p>Envoyez des annonces aux apprenants inscrits et suivez leur progression dans chaque formation.</p>
    </div>
    <div className="admin-tabs" role="tablist" aria-label="Outils d'administration">
      <button className={tab === 'progress' ? 'active' : ''} onClick={() => setTab('progress')}><TrendingUp size={16}/> Suivi des parcours</button>
      <button className={tab === 'messages' ? 'active' : ''} onClick={() => setTab('messages')}><MessageSquare size={16}/> Messages étudiants</button>
      <button className={tab === 'enrollments' ? 'active' : ''} onClick={() => setTab('enrollments')}><Users size={16}/> Inscriptions</button>
      <button className="admin-refresh" onClick={load} disabled={busy}><RefreshCw size={15}/> Actualiser</button>
    </div>

    {tab === 'progress' && <section className="admin-panel">
      <div className="admin-panel-heading"><div><Activity size={19}/><strong>{progress.length} parcours suivi(s)</strong></div><span className="admin-muted">Leçons terminées et résultats aux évaluations</span></div>
      {busy ? <p className="empty-state">Chargement…</p> : progress.length === 0 ? <p className="empty-state">Aucun parcours étudiant enregistré pour le moment.</p> :
        <div className="admin-table-wrap"><table className="admin-table admin-progress-table">
          <thead><tr><th>Apprenant</th><th>Formation</th><th>Progression</th><th>Évaluations</th><th>Dernière activité</th></tr></thead>
          <tbody>{progress.map((row, index) => {
            const total = Number(row.total_lessons || 0), done = Number(row.completed_lessons || 0);
            const percent = total ? Math.min(100, Math.round(done / total * 100)) : 0;
            return <tr key={row.student_id + row.domain_slug + index}>
              <td><strong>{row.full_name || 'Sans nom'}</strong><small>{row.email}</small></td>
              <td>{row.domain_slug.replaceAll('-', ' ')}</td>
              <td><strong>{percent}%</strong><small>{done} / {total} leçons</small><div className="admin-progress-track"><i style={{width: percent + '%'}}/></div></td>
              <td>{row.assessment_attempts} tentative(s)<small>{row.average_score == null ? 'Pas encore noté' : 'Moyenne : ' + Number(row.average_score).toLocaleString('fr-FR') + ' / 100'}</small></td>
              <td>{dateLabel(row.last_activity)}</td>
            </tr>;
          })}</tbody>
        </table></div>}
    </section>}

    {tab === 'messages' && <section className="admin-panel admin-message-panel">
      <div className="admin-panel-heading"><div><MessageSquare size={19}/><strong>Envoyer un message</strong></div></div>
      <p className="admin-help">Les messages apparaîtront dans la messagerie HAIFY des étudiants ciblés. Seuls les apprenants ayant une inscription active sont destinataires.</p>
      <form onSubmit={sendMessage} className="admin-message-form">
        <label>Destinataires<select value={target} onChange={e => setTarget(e.target.value)}><option value="all">Tous les étudiants inscrits actifs</option>{students.map(student => <option key={student.id} value={student.id}>{student.full_name || student.email} — {student.email}</option>)}</select></label>
        <label>Formation<select value={domain} onChange={e => setDomain(e.target.value)}><option value="all">Toutes les formations</option>{domains.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}</select></label>
        <label>Titre<input value={title} onChange={e => setTitle(e.target.value)} maxLength={160} placeholder="Ex. Nouvelle leçon disponible" required /></label>
        <label>Message<textarea value={body} onChange={e => setBody(e.target.value)} maxLength={5000} rows={6} placeholder="Écrivez votre annonce aux étudiants…" required /></label>
        <button className="primary-btn" type="submit" disabled={sending}><Send size={16}/>{sending ? 'Envoi…' : 'Envoyer le message'}</button>
      </form>
    </section>}

    {tab === 'enrollments' && <section className="admin-panel">
      <div className="admin-panel-heading"><div><Users size={19}/><strong>{rows.length} inscription(s)</strong></div></div>
      {busy ? <p className="empty-state">Chargement…</p> : rows.length === 0 ? <p className="empty-state">Aucune demande d’inscription pour le moment.</p> :
        <div className="admin-table-wrap"><table className="admin-table">
          <thead><tr><th>Apprenant</th><th>Domaine</th><th>Date</th><th>Accès</th></tr></thead>
          <tbody>{rows.map(row => <tr key={row.enrollment_id}>
            <td><strong>{row.full_name || 'Sans nom'}</strong><small>{row.email}</small></td>
            <td>{row.domain_slug.replaceAll('-', ' ')}</td>
            <td>{dateLabel(row.created_at)}</td>
            <td><select aria-label={'Statut pour ' + row.email} value={row.status} disabled={updating === row.enrollment_id} onChange={e => changeStatus(row, e.target.value)}>
              {Object.entries(labels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select></td>
          </tr>)}</tbody>
        </table></div>}
    </section>}
  </main>;
}
