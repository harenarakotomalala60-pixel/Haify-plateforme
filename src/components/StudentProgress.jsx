import React,{useEffect,useState} from 'react';
import {supabase} from '../lib/supabase';
import {Award,BookOpenCheck,RefreshCw,Printer} from 'lucide-react';

export default function StudentProgress({user,domains,onNotice,onContinue}){
 const [lessons,setLessons]=useState([]),[done,setDone]=useState([]),[assessments,setAssessments]=useState([]),[attempts,setAttempts]=useState([]),[busy,setBusy]=useState(true);
 const load=async()=>{
  if(!user)return;setBusy(true);
  const results=await Promise.all([
   supabase.from('lessons').select('id,domain_slug,title,position').eq('published',true).order('position'),
   supabase.from('lesson_progress').select('lesson_id,completed_at').eq('user_id',user.id),
   supabase.from('assessments').select('id,domain_slug,kind,title').eq('published',true),
   supabase.from('assessment_attempts').select('assessment_id,score,passed,submitted_at,grading_status,overall_feedback').eq('user_id',user.id).order('submitted_at',{ascending:false})
  ]);
  const errors=results.filter(r=>r.error);
  if(errors.length)onNotice('Certaines données de progression ne sont pas accessibles : '+errors[0].error.message);
  setLessons(results[0].data||[]);setDone(results[1].data||[]);setAssessments(results[2].data||[]);setAttempts(results[3].data||[]);setBusy(false);
 };
 useEffect(()=>{load();},[user?.id]);
 const completed=new Set(done.map(x=>x.lesson_id));
 const latest=new Map();attempts.forEach(a=>{if(!latest.has(a.assessment_id))latest.set(a.assessment_id,a);});
 const printCertificate=(domain)=>{
  const name=user?.user_metadata?.full_name||'Apprenant HAIFY';
  const escapeHtml=value=>String(value).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));
  const html='<!doctype html><html lang="fr"><meta charset="utf-8"><title>Certificat HAIFY</title><style>body{font-family:Georgia,serif;background:#f7f6ef;padding:50px;color:#20382c}.sheet{border:8px double #59745d;padding:65px;text-align:center;max-width:850px;margin:auto}h1{font-size:42px}p{font-size:20px;line-height:1.7}.mark{font-size:60px;color:#59745d}</style><div class="sheet"><div class="mark">H.</div><h1>Certificat de parcours terminé</h1><p>HAIFY atteste que</p><h2>'+name.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))+'</h2><p>a terminé le parcours de formation</p><h2>'+escapeHtml(domain.name)+'</h2><p>Les conditions de complétion du parcours et de réussite à l’évaluation finale ont été remplies.</p><p>'+new Date().toLocaleDateString('fr-FR')+'</p></div><script>window.onload=()=>window.print()</script></html>';
  const w=window.open('','_blank');if(!w){onNotice('Autorisez les fenêtres contextuelles pour imprimer le certificat.');return;}w.document.write(html);w.document.close();
 };
 return <section className="student-progress"><div className="student-progress-head"><div><div className="eyebrow">MES ACQUIS</div><h2><BookOpenCheck size={20}/> Progression et certificats</h2></div><button className="secondary-tool-btn" onClick={load} disabled={busy}><RefreshCw size={15}/> Actualiser</button></div>
 {busy?<p className="empty-state">Chargement de votre progression…</p>:domains.map(domain=>{
  const list=lessons.filter(l=>l.domain_slug===domain.slug),count=list.filter(l=>completed.has(l.id)).length,percent=list.length?Math.round(count/list.length*100):0,nextLesson=list.find(l=>!completed.has(l.id));
  const domainAssessments=assessments.filter(a=>a.domain_slug===domain.slug),domainAttempts=attempts.filter(a=>domainAssessments.some(x=>x.id===a.assessment_id)),pendingCount=domainAttempts.filter(a=>a.grading_status==='pending').length,reviewed=domainAttempts.filter(a=>a.grading_status==='reviewed').sort((a,b)=>new Date(b.submitted_at)-new Date(a.submitted_at)),lastReviewed=reviewed[0];
  const finals=assessments.filter(a=>a.domain_slug===domain.slug&&a.kind==='final');
  const passed=finals.length>0&&finals.some(a=>attempts.some(x=>x.assessment_id===a.id&&x.grading_status==='reviewed'&&x.passed===true));
  const certified=list.length>0&&count===list.length&&passed;
  return <article className="student-progress-card" key={domain.slug}><div><strong>{domain.name}</strong><small>{count} / {list.length} leçons terminées · {percent}%</small></div><div className="admin-progress-track"><i style={{width:percent+'%'}}/></div><small className="certificate-hint">{pendingCount?pendingCount+' évaluation(s) en attente de correction':lastReviewed?'Dernière note corrigée : '+Number(lastReviewed.score).toLocaleString('fr-FR')+'/100':'Aucune évaluation corrigée pour le moment'}</small>{lastReviewed?.overall_feedback&&<small className="certificate-hint">Retour : {lastReviewed.overall_feedback}</small>}{nextLesson&&count>0&&<small className="certificate-hint">Prochaine étape conseillée : {nextLesson.title}</small>}{onContinue&&list.length>0&&<button className="secondary-tool-btn" onClick={()=>onContinue(domain)}>Continuer le parcours <span aria-hidden="true">→</span></button>}{certified?<button className="primary-btn" onClick={()=>printCertificate(domain)}><Award size={16}/> Imprimer le certificat</button>:<small className="certificate-hint">{list.length===0?'Contenu en cours de préparation':!passed?'Réussissez l’évaluation finale pour obtenir le certificat':'Terminez toutes les leçons pour débloquer le certificat.'}</small>}</article>;
 })}
 <p className="certificate-footnote">Le certificat est proposé uniquement lorsque la base confirme toutes les leçons terminées et une évaluation finale réussie.</p></section>;
}
