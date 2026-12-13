import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import './AdminWorkspace.css';
import { RefreshCw, ShieldCheck, Users, Send, BookOpen, TrendingUp, MessageSquare, Activity } from 'lucide-react';

const labels = { pending_payment: 'En attente', active: 'Actif', cancelled: 'Annulé', expired: 'Expiré' };
const dateLabel = value => value ? new Date(value).toLocaleDateString('fr-FR') : 'Aucune activité';

export default function AdminWorkspace({ onNotice }) {
  const [rows, setRows] = useState([]);
  const [userRows, setUserRows] = useState([]);
  const [progress, setProgress] = useState([]);
  const [domains, setDomains] = useState([]);
  const [reports, setReports] = useState([]);
  const [courseLessons, setCourseLessons] = useState([]);
  const [auditRows, setAuditRows] = useState([]);
  const [pendingAttempts, setPendingAttempts] = useState([]);
  const [examReviewDrafts, setExamReviewDrafts] = useState({});
  const [lessonDraft, setLessonDraft] = useState({id:null,domain_slug:'informatique',title:'',summary:'',content_md:'',position:1,published:false});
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
    const [enrollmentResult, progressResult, domainResult, reportResult, lessonResult, auditResult, attemptResult, usersResult] = await Promise.all([
      supabase.rpc('admin_list_enrollments'),
      supabase.rpc('admin_list_learning_progress'),
      supabase.from('domains').select('slug,title').order('title'),
      supabase.from('student_message_reports').select('id,reporter_id,group_id,message_id,reason,status,created_at').order('created_at',{ascending:false}).limit(200),
      supabase.from('lessons').select('id,domain_slug,title,summary,content_md,position,published').order('domain_slug').order('position'),
      supabase.from('admin_audit_log').select('id,admin_id,action,target_type,target_id,details,created_at').order('created_at',{ascending:false}).limit(100),
      supabase.from('assessment_attempts').select('id,user_id,assessment_id,answers,submitted_at,assessments(title,domain_slug)').eq('grading_status','pending').order('submitted_at',{ascending:true}).limit(100),
      supabase.rpc('admin_list_users')
    ]);
    if (enrollmentResult.error) onNotice('Chargement des inscriptions impossible : ' + enrollmentResult.error.message);
    else setRows(enrollmentResult.data || []);
    if (progressResult.error) onNotice('Chargement du parcours impossible : ' + progressResult.error.message);
    else setProgress(progressResult.data || []);
    if (!domainResult.error) setDomains(domainResult.data || []);
    if (reportResult.error) onNotice('Chargement des signalements impossible : ' + reportResult.error.message);
    else setReports(reportResult.data || []);
    if (lessonResult.error) onNotice('Chargement des leçons impossible : '+lessonResult.error.message); else setCourseLessons(lessonResult.data||[]);
    if (auditResult.error) onNotice('Chargement du journal impossible : '+auditResult.error.message); else setAuditRows(auditResult.data||[]);
    if (attemptResult.error) onNotice('Chargement des copies à corriger impossible : '+attemptResult.error.message); else setPendingAttempts(attemptResult.data||[]);
    if (usersResult.error) onNotice('Chargement des comptes impossible : '+usersResult.error.message); else setUserRows(usersResult.data||[]);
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
    else { setRows(current => current.map(item => item.enrollment_id === row.enrollment_id ? { ...item, status } : item)); await supabase.from('admin_audit_log').insert({admin_id:(await supabase.auth.getUser()).data.user.id,action:'enrollment_status_changed',target_type:'enrollment',target_id:row.enrollment_id,details:{status}}); onNotice('Inscription mise à jour.'); }
    setUpdating('');
  };

  const editLesson = lesson => setLessonDraft({id:lesson.id,domain_slug:lesson.domain_slug,title:lesson.title||'',summary:lesson.summary||'',content_md:lesson.content_md||'',position:lesson.position||1,published:Boolean(lesson.published)});
  const saveLesson = async event => {
    event.preventDefault();
    const payload={domain_slug:lessonDraft.domain_slug,title:lessonDraft.title.trim(),summary:lessonDraft.summary.trim(),content_md:lessonDraft.content_md.trim(),position:Number(lessonDraft.position),published:Boolean(lessonDraft.published)};
    if(!payload.title||!payload.content_md||!Number.isInteger(payload.position)||payload.position<1){onNotice('Ajoutez un titre, un contenu et une position valide.');return;}
    const {data:{user}}=await supabase.auth.getUser();
    const query=lessonDraft.id?supabase.from('lessons').update(payload).eq('id',lessonDraft.id):supabase.from('lessons').insert(payload);
    const {data,error}=await query.select('id').single();
    if(error){onNotice('Enregistrement de la leçon impossible : '+error.message);return;}
    await supabase.from('admin_audit_log').insert({admin_id:user.id,action:lessonDraft.id?'lesson_updated':'lesson_created',target_type:'lesson',target_id:data.id,details:{domain_slug:payload.domain_slug,title:payload.title,published:payload.published}});
    setLessonDraft({id:null,domain_slug:payload.domain_slug,title:'',summary:'',content_md:'',position:courseLessons.filter(x=>x.domain_slug===payload.domain_slug).length+1,published:false});
    onNotice('Leçon enregistrée.');load();
  };
  const reviewAssessmentAttempt = async attempt => {
    const draft=examReviewDrafts[attempt.id]||{};
    const score=Number(draft.score);
    if(!Number.isFinite(score)||score<0||score>100||(draft.feedback||'').trim().length<10){onNotice('Saisissez une note de 0 à 100 et un commentaire pédagogique.');return;}
    setUpdating(attempt.id);
    const {error}=await supabase.rpc('admin_review_assessment_attempt',{p_attempt_id:attempt.id,p_score:score,p_feedback:draft.feedback.trim(),p_corrections:[]});
    if(error)onNotice('Correction impossible : '+error.message);
    else{setPendingAttempts(current=>current.filter(item=>item.id!==attempt.id));setExamReviewDrafts(current=>{const next={...current};delete next[attempt.id];return next;});onNotice('Copie corrigée et résultat publié dans la progression de l’apprenant.');}
    setUpdating('');
  };
  const updateReport = async (report,status) => {
    const {data:{user}} = await supabase.auth.getUser();
    const {error} = await supabase.from('student_message_reports').update({status,reviewed_by:user.id,reviewed_at:new Date().toISOString()}).eq('id',report.id);
    if(error){onNotice('Mise à jour du signalement impossible : '+error.message);return;}
    await supabase.from('admin_audit_log').insert({admin_id:user.id,action:'community_report_'+status,target_type:'student_message_report',target_id:report.id,details:{status}});
    setReports(current=>current.map(item=>item.id===report.id?{...item,status}:item));
    onNotice('Signalement mis à jour.');
  };
  const exportCsv = () => {
    const quote = value => '"' + String(value ?? '').replaceAll('"','""') + '"';
    const lines = [['Apprenant','Email','Domaine','Leçons terminées','Total leçons','Tentatives','Moyenne','Dernière activité'],...progress.map(row=>[row.full_name,row.email,row.domain_slug,row.completed_lessons,row.total_lessons,row.assessment_attempts,row.average_score,row.last_activity])];
    const csv='\uFEFF'+lines.map(line=>line.map(quote).join(';')).join('\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='haify-progression-etudiants.csv';a.click();URL.revokeObjectURL(url);
  };
  const activeEnrollments = rows.filter(row=>row.status==='active').length;
  const averageProgress = progress.length ? Math.round(progress.reduce((sum,row)=>sum+(Number(row.total_lessons)?Number(row.completed_lessons)/Number(row.total_lessons):0),0)/progress.length*100) : 0;
  const inactiveProgress = progress.filter(row=>row.last_activity && Date.now()-new Date(row.last_activity).getTime()>14*24*60*60*1000).length;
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
      <button className={tab === 'overview' ? 'active' : ''} onClick={() => setTab('overview')}><Activity size={16}/> Vue d’ensemble</button>
      <button className={tab === 'progress' ? 'active' : ''} onClick={() => setTab('progress')}><TrendingUp size={16}/> Suivi des parcours</button>
      <button className={tab === 'exam-review' ? 'active' : ''} onClick={() => setTab('exam-review')}><BookOpen size={16}/> Copies à corriger ({pendingAttempts.length})</button>
      <button className={tab === 'moderation' ? 'active' : ''} onClick={() => setTab('moderation')}><ShieldCheck size={16}/> Modération ({reports.filter(r=>r.status==='open').length})</button>
      <button className={tab === 'content' ? 'active' : ''} onClick={() => setTab('content')}><BookOpen size={16}/> Cours et leçons</button>
      <button className={tab === 'journal' ? 'active' : ''} onClick={() => setTab('journal')}><Activity size={16}/> Journal admin</button>
      <button className={tab === 'messages' ? 'active' : ''} onClick={() => setTab('messages')}><MessageSquare size={16}/> Messages étudiants</button>
      <button className={tab === 'enrollments' ? 'active' : ''} onClick={() => setTab('enrollments')}><Users size={16}/> Inscriptions</button>
      <button className={tab === 'users' ? 'active' : ''} onClick={() => setTab('users')}><ShieldCheck size={16}/> Utilisateurs ({userRows.length})</button>
      <button className={tab === 'business' ? 'active' : ''} onClick={() => setTab('business')}><TrendingUp size={16}/> HAIFY Business</button>
      <button className="admin-refresh" onClick={load} disabled={busy}><RefreshCw size={15}/> Actualiser</button>
    </div>

    {tab === 'business' && <section className="admin-panel">
      <div className="admin-panel-heading"><div><TrendingUp size={19}/><strong>HAIFY Business — Sources de revenus</strong></div><span className="status-pill">Configuration initiale</span></div>
      <p>Gérez les activités commerciales de HAIFY. Les statuts ci-dessous indiquent les fonctionnalités prévues ; ils ne signifient pas que les paiements ou ventes sont déjà opérationnels.</p>
      <div className="admin-metric-grid">
        <article><small>REVENUS ENCAISSÉS</small><strong>—</strong><span>Connectez d’abord un moyen de paiement</span></article>
        <article><small>TRANSACTIONS</small><strong>—</strong><span>Aucune transaction commerciale reliée ici</span></article>
        <article><small>PAIEMENTS</small><strong>À configurer</strong><span>MVola et Airtel Money non connectés</span></article>
        <article><small>COURS PARTICULIERS</small><strong>Exclus</strong><span>Cette activité ne fait pas partie de HAIFY</span></article>
      </div>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Activité</th><th>Modèle de revenus</th><th>État</th><th>Prochaine étape</th></tr></thead><tbody>
        <tr><td><strong>Abonnements Premium</strong></td><td>3 $ / mois / domaine</td><td>À connecter</td><td>Finaliser MVola / Airtel Money</td></tr>
        <tr><td><strong>Certificats de formation</strong></td><td>Frais de délivrance facultatifs</td><td>À développer</td><td>Définir critères, prix et vérification</td></tr>
        <tr><td><strong>Boutique numérique</strong></td><td>Vente de ressources pédagogiques</td><td>À développer</td><td>Catalogue, commandes et livraison numérique</td></tr>
        <tr><td><strong>Offres établissements</strong></td><td>Licences par école / centre</td><td>À développer</td><td>Offres, contrats et gestion des licences</td></tr>
        <tr><td><strong>Formations professionnelles</strong></td><td>Contrats entreprises</td><td>À développer</td><td>Catalogue B2B et demandes de devis</td></tr>
        <tr><td><strong>Partenariats & sponsoring</strong></td><td>Financement de programmes</td><td>À développer</td><td>Dossier partenaire et suivi des contrats</td></tr>
        <tr><td><strong>Publicité responsable</strong></td><td>Espaces sponsorisés identifiés</td><td>À étudier</td><td>Politique publicitaire et contrôle des annonces</td></tr>
        <tr><td><strong>Concours éducatifs</strong></td><td>Partenariats et sponsors</td><td>À développer</td><td>Règlement, calendrier et sponsors</td></tr>
        <tr><td><strong>Licence / marque blanche</strong></td><td>Licence annuelle de plateforme</td><td>À développer</td><td>Offre technique et contrats de licence</td></tr>
      </tbody></table></div>
      <div className="admin-callout"><strong>Important — aucun revenu fictif</strong><p>Les chiffres ne seront affichés qu’à partir de transactions réellement confirmées. Les paiements, remboursements, commissions et rapports financiers nécessitent encore leurs intégrations sécurisées.</p></div>
    </section>}
    {tab === 'overview' && <section className="admin-overview">
      <div className="admin-metric-grid">
        <article><small>INSCRIPTIONS</small><strong>{rows.length}</strong><span>Toutes les demandes enregistrées</span></article>
        <article><small>ACCÈS ACTIFS</small><strong>{activeEnrollments}</strong><span>Parcours actuellement actifs</span></article>
        <article><small>PARCOURS SUIVIS</small><strong>{progress.length}</strong><span>Élèves et domaines présents dans le suivi</span></article>
        <article><small>PROGRESSION MOYENNE</small><strong>{averageProgress}%</strong><span>Moyenne des lignes de progression disponibles</span></article>
        <article><small>PARCOURS INACTIFS (+14 JOURS)</small><strong>{inactiveProgress}</strong><span>Dernière activité connue il y a plus de 14 jours</span></article>
        <article><small>SIGNALEMENTS OUVERTS</small><strong>{reports.filter(r=>r.status==='open').length}</strong><span>À examiner par l’administration</span></article>
      </div>
      <div className="admin-panel-heading"><div><Activity size={19}/><strong>Rapport d’activité</strong></div><button className="secondary-tool-btn" onClick={exportCsv}><TrendingUp size={15}/> Exporter le suivi CSV</button></div>
      <p className="admin-help">Les indicateurs sont calculés à partir des inscriptions et progressions effectivement renvoyées par Supabase. Ils ne représentent pas des visiteurs uniques ni des revenus encaissés.</p>
    </section>}
    {tab === 'exam-review' && <section className="admin-panel">
      <div className="admin-panel-heading"><div><BookOpen size={19}/><strong>{pendingAttempts.length} copie(s) en attente</strong></div><span className="admin-muted">Correction pédagogique manuelle</span></div>
      <p className="admin-help">L’équipe HAIFY vérifie chaque réponse avant d’attribuer une note. Une note de 70/100 ou plus valide l’évaluation. Les résultats ne peuvent pas être modifiés par les étudiants.</p>
      {!pendingAttempts.length?<p className="empty-state">Aucune copie en attente de correction.</p>:pendingAttempts.map(attempt=><article className="exam-review-card" key={attempt.id}>
        <div><strong>{attempt.assessments?.title||'Évaluation'}</strong><small>{attempt.assessments?.domain_slug||'Domaine'} · Apprenant {attempt.user_id.slice(0,8)}… · {dateLabel(attempt.submitted_at)}</small></div>
        {(Array.isArray(attempt.answers)?attempt.answers:[]).map((answer,index)=><div className="exam-review-answer" key={index}><strong>{index+1}. {answer.question}</strong><p>{answer.answer}</p></div>)}
        <label>Note finale /100<input type="number" min="0" max="100" value={examReviewDrafts[attempt.id]?.score??''} onChange={e=>setExamReviewDrafts(v=>({...v,[attempt.id]:{...v[attempt.id],score:e.target.value}}))}/></label>
        <label>Commentaire pédagogique<textarea rows={4} maxLength={5000} value={examReviewDrafts[attempt.id]?.feedback||''} onChange={e=>setExamReviewDrafts(v=>({...v,[attempt.id]:{...v[attempt.id],feedback:e.target.value}}))} placeholder="Expliquez les points acquis, les erreurs à corriger et les conseils pour progresser…"/></label>
        <button className="primary-btn" disabled={updating===attempt.id} onClick={()=>reviewAssessmentAttempt(attempt)}>{updating===attempt.id?'Enregistrement…':'Valider la correction'}</button>
      </article>)}
    </section>}
    {tab === 'progress' && <section className="admin-panel">
      <div className="admin-panel-heading"><div><Activity size={19}/><strong>{progress.length} parcours suivi(s)</strong></div><button className="secondary-tool-btn" onClick={exportCsv}><TrendingUp size={15}/> Exporter CSV</button></div>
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

    {tab === 'moderation' && <section className="admin-panel">
      <div className="admin-panel-heading"><div><ShieldCheck size={19}/><strong>{reports.length} signalement(s)</strong></div><span className="admin-muted">Modération des messages communautaires</span></div>
      {!reports.length ? <p className="empty-state">Aucun signalement pour le moment.</p> : <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Signalement</th><th>Motif</th><th>Date</th><th>Statut</th></tr></thead><tbody>{reports.map(report=><tr key={report.id}><td><strong>{report.reporter_id.slice(0,8)}…</strong><small>Message {report.message_id.slice(0,8)}…</small></td><td>{report.reason}</td><td>{dateLabel(report.created_at)}</td><td><select value={report.status} onChange={e=>updateReport(report,e.target.value)}><option value="open">À traiter</option><option value="reviewing">En cours</option><option value="resolved">Résolu</option><option value="dismissed">Classé sans suite</option></select></td></tr>)}</tbody></table></div>}
    </section>}
    {tab === 'content' && <section className="admin-panel">
      <div className="admin-panel-heading"><div><BookOpen size={19}/><strong>Gestion des cours et leçons</strong></div><span className="admin-muted">{courseLessons.length} leçon(s)</span></div>
      <form className="admin-message-form" onSubmit={saveLesson}>
        <label>Domaine<select value={lessonDraft.domain_slug} onChange={e=>setLessonDraft(v=>({...v,domain_slug:e.target.value}))}>{domains.map(d=><option key={d.slug} value={d.slug}>{d.title}</option>)}</select></label>
        <label>Titre<input value={lessonDraft.title} maxLength={180} onChange={e=>setLessonDraft(v=>({...v,title:e.target.value}))} required/></label>
        <label>Résumé<input value={lessonDraft.summary} maxLength={500} onChange={e=>setLessonDraft(v=>({...v,summary:e.target.value}))}/></label>
        <label>Position<input type="number" min="1" value={lessonDraft.position} onChange={e=>setLessonDraft(v=>({...v,position:e.target.value}))}/></label>
        <label>Contenu pédagogique (Markdown)<textarea rows={10} value={lessonDraft.content_md} onChange={e=>setLessonDraft(v=>({...v,content_md:e.target.value}))} required/></label>
        <label className="admin-publish-toggle"><input type="checkbox" checked={lessonDraft.published} onChange={e=>setLessonDraft(v=>({...v,published:e.target.checked}))}/> Publier cette leçon</label>
        <div className="admin-action-row"><button className="primary-btn" type="submit">{lessonDraft.id?'Enregistrer les modifications':'Créer la leçon'}</button><button className="secondary-tool-btn" type="button" onClick={()=>setLessonDraft({id:null,domain_slug:lessonDraft.domain_slug,title:'',summary:'',content_md:'',position:courseLessons.filter(x=>x.domain_slug===lessonDraft.domain_slug).length+1,published:false})}>Nouvelle leçon</button></div>
      </form>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Domaine</th><th>Leçon</th><th>Position</th><th>Publication</th><th></th></tr></thead><tbody>{courseLessons.map(lesson=><tr key={lesson.id}><td>{lesson.domain_slug}</td><td><strong>{lesson.title}</strong><small>{lesson.summary}</small></td><td>{lesson.position}</td><td>{lesson.published?'Publiée':'Brouillon'}</td><td><button className="text-btn" onClick={()=>editLesson(lesson)}>Modifier</button></td></tr>)}</tbody></table></div>
    </section>}
    {tab === 'journal' && <section className="admin-panel"><div className="admin-panel-heading"><div><Activity size={19}/><strong>Journal des actions administratives</strong></div><span className="admin-muted">{auditRows.length} entrée(s) récentes</span></div>{auditRows.length?<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Date</th><th>Action</th><th>Cible</th><th>Détails</th></tr></thead><tbody>{auditRows.map(row=><tr key={row.id}><td>{dateLabel(row.created_at)}</td><td>{row.action}</td><td>{row.target_type}<small>{row.target_id||'—'}</small></td><td>{JSON.stringify(row.details||{})}</td></tr>)}</tbody></table></div>:<p className="empty-state">Aucune action administrative enregistrée pour le moment.</p>}</section>}
    {tab === 'users' && <section className="admin-panel">
      <div className="admin-panel-heading"><div><Users size={19}/><strong>{userRows.length} compte(s) HAIFY</strong></div><span className="admin-muted">Annuaire des utilisateurs</span></div>
      <p className="admin-help">Cette liste affiche tous les comptes créés sur HAIFY, indépendamment de leurs inscriptions aux formations. Les rôles sont lus depuis les profils sécurisés.</p>
      {busy ? <p className="empty-state">Chargement…</p> : userRows.length === 0 ? <p className="empty-state">Aucun compte trouvé.</p> :
        <div className="admin-table-wrap"><table className="admin-table">
          <thead><tr><th>Utilisateur</th><th>Adresse e-mail</th><th>Rôle</th><th>Création du compte</th></tr></thead>
          <tbody>{userRows.map(user => <tr key={user.user_id}>
            <td><strong>{user.full_name || 'Sans nom'}</strong></td>
            <td>{user.email || '—'}</td>
            <td><span className="status-pill">{user.role === 'admin' ? 'Administrateur' : 'Étudiant'}</span></td>
            <td>{dateLabel(user.created_at)}</td>
          </tr>)}</tbody>
        </table></div>}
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
