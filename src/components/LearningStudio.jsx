import React, { useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import { BriefcaseBusiness, FileText, Languages, MessageSquareText, Code2, Lightbulb, Copy, Download, Sparkles, BookOpenCheck, ClipboardList } from 'lucide-react';

const tasks = [
  {id:'cv',label:'Générateur de CV',icon:BriefcaseBusiness,desc:'Construire un CV clair et professionnel.'},
  {id:'interview',label:'Simulateur d’entretien',icon:MessageSquareText,desc:'Préparer des réponses et s’entraîner.'},
  {id:'business',label:'Business plan',icon:Lightbulb,desc:'Structurer une idée d’entreprise.'},
  {id:'writing',label:'Correcteur de rédaction',icon:FileText,desc:'Améliorer un texte sans perdre son sens.'},
  {id:'translate',label:'Traducteur pédagogique',icon:Languages,desc:'Traduire et comprendre les nuances.'},
  {id:'quiz',label:'Créateur de quiz',icon:ClipboardList,desc:'Créer des questions pour réviser.'},
];
const resources = [
  ['Méthode de prise de notes','Avant le cours : écris une question centrale. Pendant : note les idées, exemples et mots inconnus. Après : reformule sans regarder, puis liste ce qui reste flou.'],
  ['Méthode de révision active','1. Ferme le cours. 2. Rappelle les idées de mémoire. 3. Vérifie les oublis. 4. Fais un exercice. 5. Recommence après un délai.'],
  ['Préparer un entretien','Renseigne-toi sur l’organisation. Prépare trois exemples concrets. Structure tes réponses avec situation, action et résultat. Prépare deux questions pertinentes.'],
  ['Valider une idée d’entreprise','Décris le problème, identifie les clients, interroge-les, compare les solutions existantes, estime les coûts et teste une petite version avant d’investir.'],
  ['Apprendre une langue','Écoute chaque jour un contenu compréhensible, note quelques expressions, réutilise-les dans tes propres phrases et demande une correction.'],
  ['Résoudre un problème scientifique','Définis les données et l’inconnue, choisis une relation adaptée, vérifie les unités, calcule puis interprète le résultat.'],
];
const templates = {
 cv:'Crée un CV professionnel en français avec ces informations. N’invente aucune expérience ni diplôme. Signale les champs manquants. Présente : profil, compétences, formation, expériences/projets, langues et références.',
 interview:'Agis comme un recruteur bienveillant. Prépare une simulation d’entretien pour le poste ou la formation indiqué. Pose une question à la fois, attends ma réponse et donne un retour précis et constructif.',
 business:'Aide-moi à rédiger un business plan réaliste adapté au contexte malgache. Structure : résumé, problème, clients, proposition de valeur, concurrence, opérations, marketing, budget prévisionnel avec hypothèses explicites, risques et prochaines étapes. Ne fabrique pas de chiffres certains.',
 writing:'Corrige ce texte en conservant son idée et mon niveau de langage. Donne une version améliorée puis explique les principales corrections de grammaire, orthographe et clarté.',
 translate:'Traduis le texte fourni vers la langue demandée. Ajoute le sens des expressions importantes, les variantes naturelles et une courte explication pédagogique. Ne change pas le sens.',
 quiz:'Crée un quiz de révision à partir du thème indiqué. Propose 8 questions progressives, mélange QCM et réponses courtes, puis place le corrigé expliqué à la fin.'
};

export default function LearningStudio({user,onNotice}) {
 const [task,setTask]=useState('cv');
 const [input,setInput]=useState('');
 const [language,setLanguage]=useState('français');
 const [output,setOutput]=useState('');
 const [busy,setBusy]=useState(false);
 const [tab,setTab]=useState('studio');
 const [snippet,setSnippet]=useState('function addition(a, b) {\n  return a + b;\n}\n\nconsole.log(addition(2, 3));');
 const [resource,setResource]=useState(0);
 const active=tasks.find(x=>x.id===task);
 const prompt=useMemo(()=>templates[task], [task]);
 const generate=async e=>{
  e.preventDefault();
  if(!input.trim()||busy)return;
  if(!user){onNotice('Connectez-vous pour utiliser les assistants IA.');return;}
  setBusy(true);setOutput('');
  try{
   const {data:{session}}=await supabase.auth.getSession();
   if(!session?.access_token)throw new Error('Session expirée. Reconnectez-vous.');
   const response=await fetch('/api/studio',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({task,prompt,input:input.trim(),language})});
   const data=await response.json();
   if(!response.ok)throw new Error(data.error||'Le service IA est indisponible.');
   setOutput(data.answer);
  }catch(err){onNotice(err.message||'Une erreur est survenue.');}
  finally{setBusy(false);}
 };
 const copy=async text=>{try{await navigator.clipboard.writeText(text);onNotice('Texte copié.');}catch{onNotice('Copie indisponible sur cet appareil.');}};
 const download=()=>{
  const blob=new Blob([output],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='haify-document.txt';a.click();URL.revokeObjectURL(url);
 };
 return <main className="page-main studio-page">
  <div className="page-intro"><div className="eyebrow">ATELIER HAIFY</div><h1>Apprendre et <em>construire.</em></h1><p>Des assistants pratiques, un petit laboratoire de code et une bibliothèque de méthodes pour passer de la théorie à l’action.</p></div>
  <div className="studio-tabs"><button className={tab==='studio'?'active':''} onClick={()=>setTab('studio')}><Sparkles size={16}/> Assistants</button><button className={tab==='code'?'active':''} onClick={()=>setTab('code')}><Code2 size={16}/> Laboratoire de code</button><button className={tab==='library'?'active':''} onClick={()=>setTab('library')}><BookOpenCheck size={16}/> Bibliothèque</button></div>
  {tab==='studio'&&<div className="studio-layout"><aside className="studio-menu">{tasks.map(item=><button key={item.id} className={task===item.id?'active':''} onClick={()=>{setTask(item.id);setOutput('');}}><item.icon size={17}/><span><strong>{item.label}</strong><small>{item.desc}</small></span></button>)}</aside><section className="studio-panel"><div className="studio-heading"><active.icon size={22}/><div><h2>{active.label}</h2><p>{active.desc}</p></div></div><form onSubmit={generate} className="studio-form"><label>Langue de réponse<select value={language} onChange={e=>setLanguage(e.target.value)}><option>français</option><option>malgache</option><option>anglais</option></select></label><label>{task==='translate'?'Langue cible et texte à traduire':'Informations / consigne'}<textarea rows={7} maxLength={8000} value={input} onChange={e=>setInput(e.target.value)} placeholder={task==='cv'?'Nom (facultatif), formation, compétences, projets, expériences…':task==='business'?'Décris ton idée, ta ville, tes clients et les moyens disponibles…':'Écris ici ta demande ou colle ton texte…'} required/></label><button className="primary-btn" disabled={busy||!user}><Sparkles size={16}/>{busy?'Préparation…':'Générer avec l’IA'}</button>{!user&&<small>Connectez-vous pour activer les assistants IA.</small>}</form>{output&&<div className="studio-output"><div className="studio-output-head"><strong>Résultat HAIFY</strong><div><button onClick={()=>copy(output)}><Copy size={15}/> Copier</button><button onClick={download}><Download size={15}/> Télécharger</button></div></div><pre>{output}</pre><small>Relisez et vérifiez les informations importantes avant utilisation. L’IA ne doit pas inventer vos qualifications ou données financières.</small></div>}</section></div>}
  {tab==='code'&&<section className="studio-panel code-lab"><div className="studio-heading"><Code2 size={22}/><div><h2>Laboratoire de programmation</h2><p>Écrivez, modifiez et copiez des exemples de code.</p></div></div><label>Éditeur de code<textarea className="code-editor" spellCheck="false" value={snippet} onChange={e=>setSnippet(e.target.value)}/></label><div className="studio-output-head"><small>Exemple JavaScript — exécution désactivée dans cet espace.</small><button onClick={()=>copy(snippet)}><Copy size={15}/> Copier le code</button></div><div className="code-note">Pour éviter l’exécution de code non vérifié dans le navigateur, cet éditeur sert à rédiger et copier. Testez vos programmes uniquement dans un environnement adapté et contrôlé.</div></section>}
  {tab==='library'&&<div className="resource-layout"><aside className="resource-list">{resources.map(([title],i)=><button className={resource===i?'active':''} key={title} onClick={()=>setResource(i)}><BookOpenCheck size={16}/>{title}</button>)}</aside><article className="resource-card"><div className="eyebrow">FICHE PRATIQUE {String(resource+1).padStart(2,'0')}</div><h2>{resources[resource][0]}</h2><p>{resources[resource][1]}</p><button className="primary-btn" onClick={()=>copy(resources[resource][0]+'\n\n'+resources[resource][1])}><Copy size={16}/> Copier la fiche</button></article></div>}
 </main>;
}
