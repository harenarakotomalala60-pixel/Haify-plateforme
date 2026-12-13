import React,{useMemo,useState} from 'react';
import {supabase} from '../lib/supabase';
import {Sparkles,Languages,BookOpen,ClipboardList,FileText,Layers,Code2,ChartNoAxesCombined,Copy} from 'lucide-react';
import './SmartLearningTools.css';

const aiTools=[
 {id:'translate',label:'Traducteur multilingue',icon:Languages,desc:'Traduire et comprendre les nuances.',prompt:'Traduis fidèlement le texte vers la langue demandée. Explique les expressions importantes et propose une formulation naturelle.'},
 {id:'dictionary',label:'Dictionnaire intelligent',icon:BookOpen,desc:'Définitions, synonymes et exemples.',prompt:'Explique le ou les mots demandés : définition simple, sens selon le contexte, synonymes, antonymes si pertinents, prononciation approximative et trois exemples.'},
 {id:'quiz',label:'Générateur de quiz',icon:ClipboardList,desc:'Créer des questions et un corrigé expliqué.',prompt:'Crée un quiz progressif de 8 questions sur le sujet fourni, mélange QCM et réponses courtes, puis ajoute un corrigé expliqué à la fin.'},
 {id:'summarize',label:'Résumeur de cours',icon:FileText,desc:'Transformer un texte en fiche claire.',prompt:'Résume le cours fourni en fiche structurée : idée centrale, notions clés, définitions, explications simples, exemples, erreurs fréquentes et mini-récapitulatif. N’ajoute pas de faits absents du texte sans les signaler.'},
 {id:'writing',label:'Assistant de rédaction',icon:FileText,desc:'Structurer, corriger et améliorer un texte.',prompt:'Améliore le texte fourni en conservant son idée et le niveau de langage demandé. Donne une version corrigée puis explique brièvement les principales améliorations.'},
 {id:'flashcards',label:'Fiches de révision',icon:Layers,desc:'Générer des cartes question-réponse.',prompt:'Transforme le sujet ou le cours fourni en 10 fiches de mémorisation au format Question : ... / Réponse : ... avec des réponses courtes, précises et progressives.'},
 {id:'programming',label:'Assistant de programmation',icon:Code2,desc:'Comprendre un concept et corriger du code.',prompt:'Agis comme un tuteur en programmation. Explique le code ou le concept fourni étape par étape, repère les erreurs éventuelles, propose une correction et un petit exercice. Ne prétends pas avoir exécuté le code.'}
];
export default function SmartLearningTools({user,onNotice}){
 const [active,setActive]=useState('translate');
 const [input,setInput]=useState('');
 const [language,setLanguage]=useState('français');
 const [answer,setAnswer]=useState('');
 const [busy,setBusy]=useState(false);
 const [numbers,setNumbers]=useState('12, 15, 18, 20, 25');
 const tool=aiTools.find(x=>x.id===active);
 const stats=useMemo(()=>{
  const values=numbers.split(/[;,\\s]+/).filter(Boolean).map(Number);
  if(!values.length||values.some(x=>!Number.isFinite(x)))return null;
  const sorted=[...values].sort((a,b)=>a-b),sum=values.reduce((s,x)=>s+x,0),mean=sum/values.length;
  const counts=new Map();values.forEach(x=>counts.set(x,(counts.get(x)||0)+1));
  const maxCount=Math.max(...counts.values()),modes=maxCount===1?[]:[...counts].filter(([,n])=>n===maxCount).map(([x])=>x);
  const median=sorted.length%2?sorted[(sorted.length-1)/2]:(sorted[sorted.length/2-1]+sorted[sorted.length/2])/2;
  const variance=values.reduce((s,x)=>s+(x-mean)**2,0)/values.length;
  return {count:values.length,mean,median,modes,range:sorted[sorted.length-1]-sorted[0],variance,deviation:Math.sqrt(variance),min:sorted[0],max:sorted[sorted.length-1]};
 },[numbers]);
 const generate=async e=>{
  e.preventDefault();if(!input.trim()||busy)return;
  if(!user){onNotice('Connectez-vous pour utiliser cet assistant IA.');return;}
  setBusy(true);setAnswer('');
  try{
   const {data:{session}}=await supabase.auth.getSession();
   if(!session?.access_token)throw new Error('Session expirée. Reconnectez-vous.');
   const response=await fetch('/api/studio',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({task:active,prompt:tool.prompt,input:input.trim(),language})});
   const data=await response.json();if(!response.ok)throw new Error(data.error||'Le service IA est indisponible.');
   setAnswer(data.answer||'Aucun résultat reçu.');
  }catch(err){onNotice(err.message||'Une erreur est survenue.');}
  finally{setBusy(false);}
 };
 const copy=async()=>{try{await navigator.clipboard.writeText(answer);onNotice('Résultat copié.');}catch{onNotice('Copie indisponible sur cet appareil.');}};
 const fmt=n=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:5});
 return <section className="smart-tools">
  <div className="page-intro"><div className="eyebrow">BOÎTE À OUTILS INTELLIGENTE</div><h1>Des outils pour <em>aller plus loin.</em></h1><p>Des assistants pour apprendre, rédiger, comprendre et pratiquer. Les assistants IA nécessitent une connexion à ton compte HAIFY.</p></div>
  <div className="smart-tools-grid">
   <aside className="smart-tools-menu" aria-label="Outils supplémentaires">
    {aiTools.map(item=><button key={item.id} className={active===item.id?'active':''} onClick={()=>{setActive(item.id);setAnswer('');}}><item.icon size={18}/><span><strong>{item.label}</strong><small>{item.desc}</small></span></button>)}
    <button className={active==='statistics'?'active':''} onClick={()=>{setActive('statistics');setAnswer('');}}><ChartNoAxesCombined size={18}/><span><strong>Calculateur de statistiques</strong><small>Moyenne, médiane, mode, variance…</small></span></button>
   </aside>
   <div className="smart-tools-content">
    {active==='statistics'?<section className="smart-tool-panel"><div className="smart-tool-title"><ChartNoAxesCombined/><div><h2>Calculateur de statistiques</h2><p>Entre une série de nombres séparés par des virgules, espaces ou points-virgules.</p></div></div><label className="smart-tool-label">Données numériques<textarea rows="4" value={numbers} onChange={e=>setNumbers(e.target.value)} placeholder="Ex. 12, 15, 18, 20, 25"/></label>{stats?<div className="smart-stat-grid">{[['Effectif',stats.count],['Moyenne',fmt(stats.mean)],['Médiane',fmt(stats.median)],['Mode',stats.modes.length?stats.modes.map(fmt).join(', '):'Aucun'],['Étendue',fmt(stats.range)],['Variance (population)',fmt(stats.variance)],['Écart-type (population)',fmt(stats.deviation)],['Minimum / maximum',fmt(stats.min)+' / '+fmt(stats.max)]].map(([label,value])=><article key={label}><small>{label}</small><strong>{value}</strong></article>)}</div>:<p className="smart-tool-error">Saisis uniquement des nombres valides pour afficher les résultats.</p>}<p className="smart-tool-note">La variance et l’écart-type sont calculés pour la population entière (division par n).</p></section>
    :<section className="smart-tool-panel"><div className="smart-tool-title"><tool.icon/><div><h2>{tool.label}</h2><p>{tool.desc}</p></div></div><form className="smart-tool-form" onSubmit={generate}><label className="smart-tool-label">Langue du résultat<select value={language} onChange={e=>setLanguage(e.target.value)}><option>français</option><option>malgache</option><option>anglais</option></select></label><label className="smart-tool-label">{active==='translate'?'Indique la langue cible et colle le texte à traduire':'Sujet, question ou texte'}<textarea rows="8" maxLength={8000} value={input} onChange={e=>setInput(e.target.value)} placeholder={active==='dictionary'?'Ex. Explique le mot « responsabilité »…':active==='programming'?'Colle ton code ou décris le concept à comprendre…':'Écris ta demande ou colle ton texte ici…'} required/></label><button className="primary-btn" disabled={busy||!user}><Sparkles size={16}/>{busy?'Génération en cours…':'Utiliser l’assistant IA'}</button>{!user&&<small>Connecte-toi pour utiliser cet outil.</small>}</form>{answer&&<div className="smart-tool-result"><div><strong>Résultat HAIFY</strong><button onClick={copy}><Copy size={15}/> Copier</button></div><pre>{answer}</pre><small>Vérifie les informations importantes et utilise le résultat comme aide à l’apprentissage.</small></div>}</section>}
   </div>
  </div>
 </section>;
}
