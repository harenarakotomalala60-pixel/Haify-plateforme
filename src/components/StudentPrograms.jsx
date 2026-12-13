import React,{useEffect,useMemo,useState} from 'react';
import {supabase} from '../lib/supabase';
import {CalendarDays,Send,Users,ShieldCheck,BookOpenCheck,MessageCircle,Flag,CheckCircle2,RefreshCw,Plus,Award} from 'lucide-react';

const contactPattern=/(\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b)|(https?:\/\/|www\.)|(\+?\d[\d\s().-]{7,}\d)/i;
const mondayOf=(date=new Date())=>{const d=new Date(date);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.toISOString().slice(0,10);};
const niceDate=value=>value?new Date(value).toLocaleDateString('fr-FR'):'—';

export default function StudentPrograms({user,domains,enrollments,isAdmin=false,onNotice}){
 const activeDomains=useMemo(()=>isAdmin?domains:domains.filter(d=>enrollments.some(e=>e.domain_slug===d.slug&&e.status==='active')),[domains,enrollments,isAdmin]);
 const [tab,setTab]=useState('challenges');
 const [busy,setBusy]=useState(false);
 const [challenges,setChallenges]=useState([]);
 const [submissions,setSubmissions]=useState([]);
 const [mySubmissions,setMySubmissions]=useState([]);
 const [profiles,setProfiles]=useState([]);
 const [requests,setRequests]=useState([]);
 const [messages,setMessages]=useState([]);
 const [selectedRequest,setSelectedRequest]=useState(null);
 const [reports,setReports]=useState([]);
 const [drafts,setDrafts]=useState({});
 const [challengeForm,setChallengeForm]=useState({domain_slug:activeDomains[0]?.slug||'informatique',week_start:mondayOf(),title:'',description:'',instructions:'',xp_reward:25});
 const [mentorForm,setMentorForm]=useState({domain_slug:activeDomains[0]?.slug||'informatique',display_name:user?.user_metadata?.full_name||'',bio:''});
 const [requestForm,setRequestForm]=useState({subject:'',message:''});
 const [messageDraft,setMessageDraft]=useState('');
 const [reviewDrafts,setReviewDrafts]=useState({});

 const load=async()=>{
  if(!user)return;
  setBusy(true);
  const [c,s,p,r,rep]=await Promise.all([
   supabase.from('weekly_challenges').select('id,domain_slug,week_start,title,description,instructions,xp_reward,published,created_at').order('week_start',{ascending:false}).limit(100),
   supabase.from('weekly_challenge_submissions').select('id,challenge_id,user_id,response,status,score,feedback,submitted_at,reviewed_at').order('submitted_at',{ascending:false}).limit(200),
   supabase.from('student_mentor_profiles').select('id,user_id,domain_slug,display_name,bio,status,created_at').order('created_at',{ascending:false}).limit(100),
   supabase.from('mentor_requests').select('id,mentor_profile_id,requester_id,domain_slug,subject,message,status,created_at,updated_at').order('created_at',{ascending:false}).limit(100),
   isAdmin?supabase.from('mentor_message_reports').select('id,reporter_id,message_id,reason,status,created_at').order('created_at',{ascending:false}).limit(100):Promise.resolve({data:[],error:null})
  ]);
  const failed=[c,s,p,r,rep].find(x=>x.error);
  if(failed)onNotice('Chargement des programmes : '+failed.error.message);
  setChallenges(c.data||[]);setSubmissions(s.data||[]);setProfiles(p.data||[]);setRequests(r.data||[]);setReports(rep.data||[]);
  setMySubmissions((s.data||[]).filter(x=>x.user_id===user.id));
  setBusy(false);
 };
 useEffect(()=>{load();},[user?.id,isAdmin]);
 useEffect(()=>{if(activeDomains.length&&!activeDomains.some(d=>d.slug===challengeForm.domain_slug))setChallengeForm(v=>({...v,domain_slug:activeDomains[0].slug}));},[activeDomains]);
 useEffect(()=>{if(activeDomains.length&&!activeDomains.some(d=>d.slug===mentorForm.domain_slug))setMentorForm(v=>({...v,domain_slug:activeDomains[0].slug}));},[activeDomains]);

 const loadMessages=async request=>{
  setSelectedRequest(request);
  const {data,error}=await supabase.from('mentor_messages').select('id,request_id,sender_id,body,created_at').eq('request_id',request.id).order('created_at');
  if(error)onNotice('Conversation indisponible : '+error.message);else setMessages(data||[]);
 };
 const createChallenge=async e=>{
  e.preventDefault();if(!isAdmin)return;
  const payload={...challengeForm,title:challengeForm.title.trim(),description:challengeForm.description.trim(),instructions:challengeForm.instructions.trim(),xp_reward:Number(challengeForm.xp_reward),published:true,created_by:user.id};
  if(payload.title.length<5||payload.description.length<20||payload.instructions.length<20){onNotice('Complétez le titre, la description et les consignes.');return;}
  setBusy(true);const {error}=await supabase.from('weekly_challenges').insert(payload);
  if(error)onNotice('Création impossible : '+error.message);else{onNotice('Défi hebdomadaire créé.');setChallengeForm(v=>({...v,title:'',description:'',instructions:''}));await load();}
  setBusy(false);
 };
 const submitChallenge=async(challenge)=>{
  const response=(drafts[challenge.id]||'').trim();
  if(response.length<20){onNotice('Votre réponse doit contenir au moins 20 caractères.');return;}
  if(contactPattern.test(response)){onNotice('Pour votre sécurité, ne partagez pas de coordonnées personnelles ou de liens.');return;}
  setBusy(true);const {error}=await supabase.from('weekly_challenge_submissions').insert({challenge_id:challenge.id,user_id:user.id,response});
  if(error)onNotice(error.code==='23505'?'Vous avez déjà envoyé votre travail pour ce défi.':'Envoi impossible : '+error.message);
  else{onNotice('Votre travail a été envoyé à l’équipe pédagogique.');setDrafts(v=>({...v,[challenge.id]:''}));await load();}
  setBusy(false);
 };
 const reviewSubmission=async submission=>{
  const value=reviewDrafts[submission.id]||{};
  const score=Number(value.score);
  if(!Number.isInteger(score)||score<0||score>100||(value.feedback||'').trim().length<10){onNotice('Ajoutez une note de 0 à 100 et un retour pédagogique détaillé.');return;}
  const {error}=await supabase.rpc('admin_review_weekly_challenge_submission',{p_submission_id:submission.id,p_status:score>=70?'reviewed':'needs_revision',p_score:score,p_feedback:value.feedback.trim()});
  if(error)onNotice('Correction impossible : '+error.message);else{onNotice('Travail corrigé. Les points XP sont attribués si la note atteint 70/100.');await load();}
 };
 const applyMentor=async e=>{
  e.preventDefault();if(!mentorForm.display_name.trim()||mentorForm.bio.trim().length<20)return;
  if(contactPattern.test(mentorForm.bio)){onNotice('Ne publiez aucune adresse e-mail, numéro de téléphone ou lien personnel.');return;}
  setBusy(true);const {error}=await supabase.from('student_mentor_profiles').insert({...mentorForm,display_name:mentorForm.display_name.trim(),bio:mentorForm.bio.trim(),user_id:user.id,status:'pending'});
  if(error)onNotice('Candidature impossible : '+error.message);else{onNotice('Candidature envoyée. Elle doit être approuvée par HAIFY avant d’être visible.');await load();}
  setBusy(false);
 };
 const mentorStatus=async(profile,status)=>{
  const {error}=await supabase.from('student_mentor_profiles').update({status}).eq('id',profile.id);
  if(error)onNotice('Mise à jour impossible : '+error.message);else{await supabase.from('admin_audit_log').insert({admin_id:user.id,action:'mentor_profile_'+status,target_type:'student_mentor_profile',target_id:profile.id,details:{domain_slug:profile.domain_slug}});onNotice('Profil de mentor mis à jour.');await load();}
 };
 const createRequest=async(profile)=>{
  const subject=requestForm.subject.trim(),message=requestForm.message.trim();
  if(subject.length<5||message.length<20){onNotice('Précisez le sujet et votre question.');return;}
  if(contactPattern.test(message)){onNotice('Pour votre sécurité, gardez les échanges dans HAIFY et ne partagez pas vos coordonnées.');return;}
  setBusy(true);const {error}=await supabase.from('mentor_requests').insert({mentor_profile_id:profile.id,requester_id:user.id,domain_slug:profile.domain_slug,subject,message});
  if(error)onNotice('Demande impossible : '+error.message);else{onNotice('Demande envoyée au mentor.');setRequestForm({subject:'',message:''});await load();}
  setBusy(false);
 };
 const setRequestStatus=async(request,status)=>{
  const {error}=await supabase.rpc('student_update_mentor_request_status',{p_request_id:request.id,p_status:status});
  if(error)onNotice('Mise à jour impossible : '+error.message);else{onNotice('Demande mise à jour.');await load();}
 };
 const sendMentorMessage=async e=>{
  e.preventDefault();const body=messageDraft.trim();
  if(!selectedRequest||!body||body.length>2000)return;
  if(contactPattern.test(body)){onNotice('Ne partagez pas de coordonnées personnelles. Gardez la conversation sur HAIFY.');return;}
  const {error}=await supabase.from('mentor_messages').insert({request_id:selectedRequest.id,sender_id:user.id,body});
  if(error)onNotice('Envoi impossible : '+error.message);else{setMessageDraft('');await loadMessages(selectedRequest);}
 };
 const reportMentorMessage=async message=>{
  const reason=window.prompt('Expliquez brièvement pourquoi ce message doit être examiné (5 caractères minimum).');
  if(!reason||reason.trim().length<5)return;
  const {error}=await supabase.from('mentor_message_reports').insert({reporter_id:user.id,message_id:message.id,reason:reason.trim()});
  if(error)onNotice('Signalement impossible : '+error.message);else onNotice('Signalement envoyé à la modération HAIFY.');
 };
 const reviewReport=async(report,status)=>{
  const {error}=await supabase.from('mentor_message_reports').update({status,reviewed_by:user.id,reviewed_at:new Date().toISOString()}).eq('id',report.id);
  if(error)onNotice('Mise à jour impossible : '+error.message);else{await supabase.from('admin_audit_log').insert({admin_id:user.id,action:'mentor_report_'+status,target_type:'mentor_message_report',target_id:report.id,details:{status}});await load();}
 };
 const myProfiles=profiles.filter(p=>p.user_id===user.id);
 const visibleMentors=profiles.filter(p=>p.status==='approved'&&activeDomains.some(d=>d.slug===p.domain_slug)&&p.user_id!==user.id);
 const challengeRows=challenges.filter(c=>isAdmin||c.published&&activeDomains.some(d=>d.slug===c.domain_slug));
 const requestParticipants=request=>{const profile=profiles.find(p=>p.id===request.mentor_profile_id);return {profile,mentorId:profile?.user_id};};
 const domainName=slug=>domains.find(d=>d.slug===slug)?.name||slug;

 return <section className="student-programs">
  <div className="program-heading"><div><div className="eyebrow">APPRENDRE ENSEMBLE</div><h2>Défis et mentorat</h2><p>Des exercices pratiques et un accompagnement entre apprenants, dans un espace modéré.</p></div><button className="secondary-tool-btn" onClick={load} disabled={busy}><RefreshCw size={15}/> Actualiser</button></div>
  <div className="program-tabs">
   <button className={tab==='challenges'?'active':''} onClick={()=>setTab('challenges')}><CalendarDays size={16}/> Défis hebdomadaires</button>
   <button className={tab==='mentoring'?'active':''} onClick={()=>setTab('mentoring')}><Users size={16}/> Mentorat entre pairs</button>
   {isAdmin&&<button className={tab==='moderation'?'active':''} onClick={()=>setTab('moderation')}><ShieldCheck size={16}/> Modération</button>}
  </div>
  {tab==='challenges'&&<div className="program-content">
   {isAdmin&&<form className="program-form" onSubmit={createChallenge}><h3><Plus size={17}/> Publier un défi</h3><div className="program-form-grid">
    <label>Domaine<select value={challengeForm.domain_slug} onChange={e=>setChallengeForm(v=>({...v,domain_slug:e.target.value}))}>{domains.map(d=><option key={d.slug} value={d.slug}>{d.name}</option>)}</select></label>
    <label>Semaine du lundi<input type="date" value={challengeForm.week_start} onChange={e=>setChallengeForm(v=>({...v,week_start:e.target.value}))} required/></label>
    <label>Titre<input value={challengeForm.title} onChange={e=>setChallengeForm(v=>({...v,title:e.target.value}))} maxLength={160} required/></label>
    <label>Récompense XP<input type="number" min="0" max="100" value={challengeForm.xp_reward} onChange={e=>setChallengeForm(v=>({...v,xp_reward:e.target.value}))}/></label>
   </div><label>Description<textarea rows={2} value={challengeForm.description} onChange={e=>setChallengeForm(v=>({...v,description:e.target.value}))} minLength={20} maxLength={4000} required/></label>
   <label>Consignes<textarea rows={4} value={challengeForm.instructions} onChange={e=>setChallengeForm(v=>({...v,instructions:e.target.value}))} minLength={20} maxLength={8000} required/></label>
   <button className="primary-btn" disabled={busy}>Créer le défi</button></form>}
   {challengeRows.length===0?<p className="empty-state">{activeDomains.length?'Aucun défi publié pour le moment.':'Activez un parcours pour participer aux défis de son domaine.'}</p>:challengeRows.map(challenge=>{
    const mine=mySubmissions.find(s=>s.challenge_id===challenge.id);
    const waiting=isAdmin?submissions.filter(s=>s.challenge_id===challenge.id):[];
    return <article className="challenge-card" key={challenge.id}><div className="challenge-meta"><span>{domainName(challenge.domain_slug)}</span><span>Semaine du {niceDate(challenge.week_start)}</span><span><Award size={13}/> {challenge.xp_reward} XP</span></div><h3>{challenge.title}</h3><p>{challenge.description}</p><div className="challenge-instructions">{challenge.instructions}</div>
     {isAdmin?<div className="challenge-admin-count">{waiting.length} soumission(s) reçue(s) · {challenge.published?'Publié':'Brouillon'}</div>:mine?<div className="submission-status"><CheckCircle2 size={16}/><span>Travail envoyé · {mine.status==='submitted'?'En attente de correction':mine.status==='reviewed'?'Corrigé':'À améliorer'}{mine.score!==null&&mine.score!==undefined?' · '+mine.score+'/100':''}</span>{mine.feedback&&<p>{mine.feedback}</p>}</div>:<form className="challenge-submit" onSubmit={e=>{e.preventDefault();submitChallenge(challenge);}}><label>Votre réponse / réalisation<textarea rows={5} maxLength={8000} minLength={20} value={drafts[challenge.id]||''} onChange={e=>setDrafts(v=>({...v,[challenge.id]:e.target.value}))} placeholder="Expliquez votre démarche, vos résultats et ce que vous avez appris…" required/></label><button className="primary-btn" disabled={busy}>Envoyer mon travail <Send size={15}/></button></form>}
    </article>;
   })}
   {isAdmin&&submissions.length>0&&<section className="program-admin-list"><h3>Soumissions à corriger</h3>{submissions.map(s=><article className="program-review-card" key={s.id}><div><strong>{challenges.find(c=>c.id===s.challenge_id)?.title||'Défi'}</strong><small>Apprenant {s.user_id.slice(0,8)}… · {niceDate(s.submitted_at)}</small></div><p>{s.response}</p><label>Note /100<input type="number" min="0" max="100" value={reviewDrafts[s.id]?.score??''} onChange={e=>setReviewDrafts(v=>({...v,[s.id]:{...v[s.id],score:e.target.value}}))}/></label><label>Retour pédagogique<textarea rows={3} value={reviewDrafts[s.id]?.feedback||''} onChange={e=>setReviewDrafts(v=>({...v,[s.id]:{...v[s.id],feedback:e.target.value}}))} placeholder="Points réussis, points à améliorer, prochaine étape…"/></label><button className="primary-btn" onClick={()=>reviewSubmission(s)}>Enregistrer la correction</button></article>)}</section>}
  </div>}
  {tab==='mentoring'&&<div className="program-content">
   <div className="mentor-safety-note"><ShieldCheck size={18}/><span>Les mentors sont approuvés par l’administration. Les échanges restent sur HAIFY : ne partagez pas votre adresse, numéro, mot de passe ou autres coordonnées personnelles. Les messages peuvent être signalés et examinés.</span></div>
   {activeDomains.length===0&&!isAdmin?<p className="empty-state">Activez un parcours pour accéder au mentorat.</p>:<>
    <form className="program-form" onSubmit={applyMentor}><h3>Proposer mon aide comme mentor</h3><p>Les candidatures sont vérifiées avant publication. Décrivez uniquement vos compétences d’apprentissage, sans coordonnées personnelles.</p><div className="program-form-grid"><label>Domaine<select value={mentorForm.domain_slug} onChange={e=>setMentorForm(v=>({...v,domain_slug:e.target.value}))}>{activeDomains.map(d=><option key={d.slug} value={d.slug}>{d.name}</option>)}</select></label><label>Nom d’affichage<input value={mentorForm.display_name} onChange={e=>setMentorForm(v=>({...v,display_name:e.target.value}))} maxLength={60} required/></label></div><label>Présentation<textarea rows={3} value={mentorForm.bio} onChange={e=>setMentorForm(v=>({...v,bio:e.target.value}))} minLength={20} maxLength={700} placeholder="Expliquez ce que vous pouvez aider à comprendre…" required/></label><button className="secondary-tool-btn" disabled={busy||!activeDomains.length}>Envoyer ma candidature</button>{myProfiles.map(p=><small key={p.id}>Candidature {domainName(p.domain_slug)} : {p.status==='approved'?'approuvée':p.status==='pending'?'en attente':p.status==='rejected'?'refusée':'en pause'}</small>)}</form>
    {isAdmin&&profiles.filter(p=>p.status==='pending').length>0&&<section className="program-admin-list"><h3>Candidatures de mentors à examiner</h3>{profiles.filter(p=>p.status==='pending').map(p=><article className="program-review-card" key={p.id}><strong>{p.display_name} · {domainName(p.domain_slug)}</strong><p>{p.bio}</p><div className="program-button-row"><button className="primary-btn" onClick={()=>mentorStatus(p,'approved')}>Approuver</button><button className="secondary-tool-btn" onClick={()=>mentorStatus(p,'rejected')}>Refuser</button></div></article>)}</section>}
    <h3 className="program-subheading">Mentors disponibles</h3>{visibleMentors.length?visibleMentors.map(profile=><article className="mentor-card" key={profile.id}><div><strong>{profile.display_name}</strong><small>{domainName(profile.domain_slug)}</small></div><p>{profile.bio}</p><label>Sujet de votre demande<input value={requestForm.subject} onChange={e=>setRequestForm(v=>({...v,subject:e.target.value}))} maxLength={120} placeholder="Ex. Comprendre les fonctions"/></label><label>Votre question<textarea rows={2} value={requestForm.message} onChange={e=>setRequestForm(v=>({...v,message:e.target.value}))} maxLength={2000} placeholder="Expliquez ce qui vous bloque…"/></label><button className="primary-btn" disabled={busy} onClick={()=>createRequest(profile)}>Demander de l’aide</button></article>):<p className="empty-state">Aucun mentor approuvé dans vos domaines pour le moment.</p>}
    <h3 className="program-subheading">Mes demandes et accompagnements</h3>{requests.filter(r=>r.requester_id===user.id||profiles.some(p=>p.id===r.mentor_profile_id&&p.user_id===user.id)).map(request=>{const {profile,mentorId}=requestParticipants(request);const mine=request.requester_id===user.id;return <article className="mentor-request-card" key={request.id}><div><strong>{request.subject}</strong><small>{domainName(request.domain_slug)} · {mine?'Votre demande':'Demande reçue'} · {request.status}</small></div><p>{request.message}</p><div className="program-button-row">{request.status==='open'&&!mine&&<><button className="primary-btn" onClick={()=>setRequestStatus(request,'accepted')}>Accepter</button><button className="secondary-tool-btn" onClick={()=>setRequestStatus(request,'declined')}>Décliner</button></>}{request.status==='accepted'&&<button className="primary-btn" onClick={()=>loadMessages(request)}><MessageCircle size={15}/> Ouvrir la conversation</button>}{request.status!=='closed'&&(mine||mentorId===user.id)&&<button className="secondary-tool-btn" onClick={()=>setRequestStatus(request,'closed')}>Clôturer</button>}</div></article>;})}
    {selectedRequest&&selectedRequest.status==='accepted'&&<section className="mentor-chat"><h3>Conversation : {selectedRequest.subject}</h3><div className="mentor-chat-messages">{messages.map(m=><article key={m.id}><strong>{m.sender_id===user.id?'Vous':'Mentor / apprenant'}</strong><p>{m.body}</p><small>{new Date(m.created_at).toLocaleString('fr-FR')}</small><button className="report-message-btn" onClick={()=>reportMentorMessage(m)}><Flag size={12}/> Signaler</button></article>)}</div><form onSubmit={sendMentorMessage}><textarea rows={2} value={messageDraft} onChange={e=>setMessageDraft(e.target.value)} maxLength={2000} placeholder="Écrire dans HAIFY…"/><button className="primary-btn" disabled={!messageDraft.trim()}>Envoyer</button></form></section>}
   </>}
  </div>}
  {tab==='moderation'&&isAdmin&&<div className="program-content"><h3>Signalements de conversations de mentorat</h3>{reports.length?reports.map(report=><article className="program-review-card" key={report.id}><p>{report.reason}</p><small>Signalement {report.id.slice(0,8)}… · {niceDate(report.created_at)} · {report.status}</small><select value={report.status} onChange={e=>reviewReport(report,e.target.value)}><option value="open">À traiter</option><option value="reviewing">En cours</option><option value="resolved">Résolu</option><option value="dismissed">Classé sans suite</option></select></article>):<p className="empty-state">Aucun signalement.</p>}</div>}
 </section>;
}
