import { useEffect, useMemo, useState } from 'react';
import { supabase, supabaseReady } from './lib/supabase.js';
import { getLesson, getExam } from './data/curriculum.js';
import { ArrowLeft, ArrowRight, BookOpen, Brain, CheckCircle2, ChevronDown, Clock3, GraduationCap, LayoutDashboard, LockKeyhole, LogIn, Menu, Search, ShieldCheck, Sparkles, Users, Wallet, X, BookMarked, ChartNoAxesColumnIncreasing, MessageCircle, Send, Award, LogOut, RefreshCw } from 'lucide-react';

const courses = [
 {id:'info',name:'Informatique',category:'TECHNOLOGIE',icon:'⌘',color:'mint',desc:'Comprendre le numérique, apprendre à programmer et maîtriser les outils informatiques.',topics:['Découvrir l’ordinateur et le numérique','Systèmes d’exploitation et fichiers','Internet et sécurité numérique','Algorithmique et logique','Variables et types de données','Conditions et décisions','Boucles et répétitions','Fonctions et modularité','HTML : structurer une page','CSS : mettre en forme','JavaScript : interactivité','Données et bases de données','Réseaux informatiques','Cybersécurité et bonnes pratiques','Créer un mini-projet web','Projet final et révision']},
 {id:'math',name:'Mathématiques',category:'SCIENCES',icon:'∑',color:'sand',desc:'Développer son raisonnement, sa logique et ses capacités de résolution de problèmes.',topics:['Calcul numérique et priorités','Fractions et nombres rationnels','Puissances et racines','Équations du premier degré','Systèmes d’équations','Fonctions et représentations','Fonctions affines et quadratiques','Géométrie plane','Trigonométrie fondamentale','Vecteurs et coordonnées','Matrices et déterminants','Probabilités','Statistiques descriptives','Limites et continuité','Dérivation et applications','Projet de synthèse']},
 {id:'entrepreneur',name:'Entrepreneuriat',category:'BUSINESS',icon:'↗',color:'peach',desc:'Transformer une idée en projet viable et comprendre les bases de la gestion.',topics:['Identifier un problème réel','Trouver et tester une idée','Étudier son marché','Définir ses clients','Proposition de valeur','Construire un modèle économique','Calculer ses coûts et prix','Préparer un budget','Marketing et communication','Vendre et fidéliser','Gérer les opérations','Notions de comptabilité','Équipe et leadership','Risques et décisions','Plan d’affaires','Projet entrepreneurial final']},
 {id:'langues',name:'Langues',category:'COMMUNICATION',icon:'文',color:'lavender',desc:'Améliorer sa compréhension, son expression et sa communication en langue.',topics:['Se présenter et saluer','Prononciation et alphabet','Vocabulaire du quotidien','Construire des phrases','Présent et habitudes','Questions et réponses','Passé et expériences','Futur et projets','Décrire une personne ou un lieu','Compréhension écrite','Compréhension orale','Exprimer son opinion','Écrire un message clair','Dialogues de la vie courante','Présenter un sujet','Évaluation de communication']},
 {id:'science',name:'Sciences',category:'CONNAISSANCES',icon:'⚛',color:'blue',desc:'Explorer les principes scientifiques et apprendre à raisonner à partir de preuves.',topics:['Observer et formuler une question','Démarche scientifique','Mesures et unités','Matière et états physiques','Atomes et molécules','Mélanges et transformations','Énergie et conversions','Forces et mouvement','Électricité fondamentale','Lumière et optique','Cellules et vivant','Corps humain et santé','Écosystèmes','Environnement et climat','Lire des données scientifiques','Projet expérimental']},
 {id:'autonomie',name:'Développement personnel',category:'AUTONOMIE',icon:'✳',color:'rose',desc:'Construire une méthode de travail, mieux décider et agir avec responsabilité.',topics:['Se connaître et définir ses valeurs','Fixer des objectifs réalistes','Organiser son temps','Créer une méthode de travail','Apprendre efficacement','Développer son esprit critique','Résoudre un problème','Prendre une décision','Communiquer avec respect','Écouter et coopérer','Gérer un projet personnel','Comprendre ses émotions','Responsabilité et éthique','Gérer les priorités','Bilan et plan de progression','Projet personnel final']}
];
const stages=['Découverte','Fondamentaux','Mise en pratique','Approfondissement','Projet guidé','Évaluation finale'];
const emptyStats={progress:[],lessonResults:[],examResults:[],access:[]};

function App(){
 const [page,setPage]=useState('home'),[course,setCourse]=useState(courses[0]),[lesson,setLesson]=useState(0),[menu,setMenu]=useState(false),[query,setQuery]=useState(''),[showCorrection,setShowCorrection]=useState(false),[answer,setAnswer]=useState(''),[toast,setToast]=useState(''),[authMode,setAuthMode]=useState('connexion');
 const [user,setUser]=useState(null),[profile,setProfile]=useState(null),[authEmail,setAuthEmail]=useState(''),[authPassword,setAuthPassword]=useState(''),[fullName,setFullName]=useState(''),[newPassword,setNewPassword]=useState(''),[busy,setBusy]=useState(false);
 const [stats,setStats]=useState(emptyStats),[tutorQuestion,setTutorQuestion]=useState(''),[tutorAnswer,setTutorAnswer]=useState(''),[tutorBusy,setTutorBusy]=useState(false);
 const [examAnswers,setExamAnswers]=useState({}),[examResult,setExamResult]=useState(null),[adminData,setAdminData]=useState({profiles:[],lessons:[],exams:[],access:[]}),[adminBusy,setAdminBusy]=useState(false);
 const notify=(s)=>{setToast(s);window.setTimeout(()=>setToast(''),4200)};
 const go=(p)=>{setPage(p);setMenu(false);window.scrollTo({top:0,behavior:'smooth'});};
 const openCourse=(c)=>{setCourse(c);setLesson(0);setShowCorrection(false);setAnswer('');setExamAnswers({});setExamResult(null);go('course');};
 const filtered=useMemo(()=>courses.filter(c=>(c.name+' '+c.desc).toLowerCase().includes(query.toLowerCase())),[query]);
 const current=getLesson(course.id,lesson);
 const finalExam=getExam(course.id);
 const completedForCourse=stats.progress.filter(p=>p.domain_id===course.id&&p.completed).length;
 const nav=[['home','Accueil',LayoutDashboard],['courses','Formations',BookOpen],['dashboard','Mon espace',ChartNoAxesColumnIncreasing]];

 useEffect(()=>{
  if(!supabaseReady) return;
  supabase.auth.getSession().then(({data})=>setUser(data.session?.user||null));
  const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{setUser(session?.user||null);if(event==='PASSWORD_RECOVERY')setPage('reset-password');});
  return ()=>subscription.unsubscribe();
 },[]);
 useEffect(()=>{
  let live=true;
  async function load(){
   if(!user||!supabaseReady){setProfile(null);setStats(emptyStats);return;}
   const [p,pr,ls,ex,ac]=await Promise.all([
    supabase.from('profiles').select('*').eq('id',user.id).maybeSingle(),
    supabase.from('lesson_progress').select('*').eq('user_id',user.id),
    supabase.from('lesson_submissions').select('*').eq('user_id',user.id).order('created_at',{ascending:false}).limit(20),
    supabase.from('exam_submissions').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
    supabase.from('domain_access').select('*').eq('user_id',user.id)
   ]);
   if(!live)return;
   if(p.error) notify('Impossible de charger le profil : '+p.error.message);
   if (p.data) setProfile(p.data);
   else {
    const {data:createdProfile}=await supabase.from('profiles').upsert({
     id:user.id, full_name:user.user_metadata?.full_name||'', role:'learner'
    }).select('*').single();
    setProfile(createdProfile||null);
   }
   setStats({progress:pr.data||[],lessonResults:ls.data||[],examResults:ex.data||[],access:ac.data||[]});
  }
  load();
  return ()=>{live=false;};
 },[user]);
 useEffect(()=>{if(page==='admin'&&profile?.role==='admin')loadAdmin();},[page,profile?.role]);
 async function loadAdmin(){
  setAdminBusy(true);
  const [p,l,e,a]=await Promise.all([
   supabase.from('profiles').select('id,full_name,role,created_at').order('created_at',{ascending:false}).limit(200),
   supabase.from('lesson_submissions').select('id,user_id,domain_id,lesson_number,score,created_at').order('created_at',{ascending:false}).limit(100),
   supabase.from('exam_submissions').select('id,user_id,domain_id,score,passed,created_at').order('created_at',{ascending:false}).limit(100),
   supabase.from('domain_access').select('*').order('created_at',{ascending:false}).limit(200)
  ]);
  setAdminData({profiles:p.data||[],lessons:l.data||[],exams:e.data||[],access:a.data||[]});
  if(p.error||l.error||e.error||a.error)notify('Certaines données administratives ne sont pas accessibles. Vérifie les politiques SQL.');
  setAdminBusy(false);
 }
 async function authenticate(e){
  e.preventDefault();
  if(!supabaseReady){notify('Supabase doit être configuré avant de créer un compte.');return;}
  setBusy(true);
  try{
   if(authMode==='inscription'){
    const {data,error}=await supabase.auth.signUp({email:authEmail.trim(),password:authPassword,options:{data:{full_name:fullName.trim()}}});
    if(error)throw error;
    if(data.session){notify('Compte créé. Bienvenue sur HAIFY !');go('dashboard');}
    else notify('Inscription enregistrée. Vérifie ta boîte e-mail pour confirmer ton adresse.');
   }else{
    const {error}=await supabase.auth.signInWithPassword({email:authEmail.trim(),password:authPassword});
    if(error)throw error;
    notify('Connexion réussie.');go('dashboard');
   }
  }catch(err){notify(err.message||'Une erreur est survenue.');}
  finally{setBusy(false);}
 }
 async function signOut(){await supabase.auth.signOut();setProfile(null);setStats(emptyStats);go('home');notify('Déconnexion effectuée.');}
 async function resetPassword(){
  if(!authEmail.trim()){notify('Saisis ton adresse e-mail avant de demander une réinitialisation.');return;}
  const {error}=await supabase.auth.resetPasswordForEmail(authEmail.trim(),{redirectTo:window.location.origin});
  notify(error?error.message:'Si cette adresse correspond à un compte, un e-mail de réinitialisation sera envoyé.');
 }
 async function updatePassword(e){
  e.preventDefault();
  if(newPassword.length<8){notify('Le nouveau mot de passe doit contenir au moins 8 caractères.');return;}
  setBusy(true);
  const {error}=await supabase.auth.updateUser({password:newPassword});
  setBusy(false);
  if(error){notify(error.message);return;}
  setNewPassword('');notify('Mot de passe mis à jour.');go('dashboard');
 }
 async function saveProgress(){
  if(!user){notify('Connecte-toi pour enregistrer ta progression.');go('auth');return;}
  const {error}=await supabase.from('lesson_progress').upsert({user_id:user.id,domain_id:course.id,lesson_number:lesson+1,completed:true,updated_at:new Date().toISOString()},{onConflict:'user_id,domain_id,lesson_number'});
  if(error){notify('Enregistrement impossible : '+error.message);return;}
  setStats(s=>({...s,progress:[...s.progress.filter(p=>!(p.domain_id===course.id&&p.lesson_number===lesson+1)),{domain_id:course.id,lesson_number:lesson+1,completed:true}]}));
  notify('Leçon marquée comme terminée.');
 }
 async function submitExercise(){
  if(!user){notify('Connecte-toi pour soumettre un exercice.');go('auth');return;}
  if(answer.trim().length<5){notify('Écris une réponse un peu plus développée.');return;}
  setBusy(true);
  try{
   const {data:{session}}=await supabase.auth.getSession();
   const response=await fetch('/api/grade',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({kind:'lesson',domainId:course.id,lessonNumber:lesson+1,answer})});
   const result=await response.json();
   if(!response.ok)throw new Error(result.error||'Correction indisponible.');
   setStats(s=>({...s,progress:[...s.progress.filter(p=>!(p.domain_id===course.id&&p.lesson_number===lesson+1)),{domain_id:course.id,lesson_number:lesson+1,completed:true}],lessonResults:[{id:result.saved?.id,domain_id:course.id,lesson_number:lesson+1,score:result.score,feedback:result.feedback,created_at:result.saved?.created_at||new Date().toISOString()},...s.lessonResults]}));
   setTutorAnswer('Correction IA · '+result.score+'/100\n'+result.feedback+'\n'+(result.details||[]).map(d=>'Question '+(d.index+1)+' : '+d.score+' points — '+d.feedback).join('\n'));
   notify('Exercice corrigé et progression enregistrée.');
  }catch(err){notify(err.message||'La correction a échoué.');}
  finally{setBusy(false);}
 }
 async function askTutor(e){
  e.preventDefault();
  if(!user){notify('Connecte-toi pour utiliser le tuteur IA.');go('auth');return;}
  if(!tutorQuestion.trim())return;
  setTutorBusy(true);setTutorAnswer('');
  try{
   const {data:{session}}=await supabase.auth.getSession();
   const response=await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({question:tutorQuestion,domain:course.name,lesson:course.topics[lesson]})});
   const data=await response.json();if(!response.ok)throw new Error(data.error||'Tuteur indisponible.');
   setTutorAnswer(data.answer||'Aucune réponse reçue.');setTutorQuestion('');
  }catch(err){setTutorAnswer(err.message||'Erreur du tuteur IA.');}
  finally{setTutorBusy(false);}
 }
 async function submitExam(){
  if(!user){notify('Connecte-toi pour passer un examen.');go('auth');return;}
  const missing=finalExam.questions.some((q,i)=>(examAnswers[i]||'').trim().length<5);
  if(missing){notify('Réponds à toutes les questions avant de soumettre.');return;}
  setBusy(true);setExamResult(null);
  try{
   const items=finalExam.questions.map((q,i)=>({question:q[0],points:q[1],expected:q[2],answer:examAnswers[i]||''}));
   const {data:{session}}=await supabase.auth.getSession();
   const response=await fetch('/api/grade',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({kind:'exam',domainId:course.id,answers:examAnswers})});
   const result=await response.json();if(!response.ok)throw new Error(result.error||'Correction indisponible.');
   const passed=Boolean(result.passed);
   setExamResult({...result,passed,id:result.saved?.id});
   setStats(s=>({...s,examResults:[{id:result.saved?.id,domain_id:course.id,score:result.score,passed,created_at:result.saved?.created_at||new Date().toISOString()},...s.examResults]}));
   notify(passed?'Examen réussi ! Résultat enregistré.':'Examen terminé. Consulte les conseils pour progresser.');
  }catch(err){notify(err.message||'La soumission a échoué.');}
  finally{setBusy(false);}
 }
 async function changeAccess(userId,domainId,status){
  const now=new Date(),end=new Date(now);end.setMonth(end.getMonth()+1);
  const payload={user_id:userId,domain_id:domainId,status,starts_at:status==='active'?now.toISOString():null,ends_at:status==='active'?end.toISOString():null};
  const {error}=await supabase.from('domain_access').upsert(payload,{onConflict:'user_id,domain_id'});
  if(error){notify('Modification refusée : '+error.message);return;}
  notify('Accès mis à jour.');loadAdmin();
 }
 const userIsAdmin=profile?.role==='admin';
 return <div className="site">
  <header className="header"><button className="brand" onClick={()=>go('home')}><span className="brand-icon">H</span><span>HAIFY<small>APPRENDRE AUTREMENT</small></span></button>
   <button className="mobile-menu" onClick={()=>setMenu(!menu)}><Menu/></button>
   <nav className={menu?'nav show':'nav'}>{nav.map(([id,label,Icon])=><button key={id} className={page===id?'nav-item active':'nav-item'} onClick={()=>go(id)}><Icon size={16}/>{label}</button>)}<button className="nav-item" onClick={()=>go('about')}>Notre vision</button>{userIsAdmin&&<button className="nav-item" onClick={()=>go('admin')}>Administration</button>}{user?<><button className="nav-item" onClick={()=>go('dashboard')}>{user.email}</button><button className="btn btn-outline" onClick={signOut}><LogOutIcon/> Déconnexion</button></>:<><button className="btn btn-outline" onClick={()=>{setAuthMode('connexion');go('auth')}}><LogIn size={16}/> Connexion</button><button className="btn btn-primary" onClick={()=>{setAuthMode('inscription');go('auth')}}>Commencer <ArrowRight size={16}/></button></>}</nav>
  </header>
  {toast&&<div className="toast">{toast}<button onClick={()=>setToast('')}><X size={15}/></button></div>}
  {!supabaseReady&&<div className="page-wrap"><div className="lesson-box">Mode démonstration : configure les variables Supabase pour activer les comptes, la sauvegarde et les évaluations.</div></div>}
  {page==='home'&&<><main><section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> UNE ÉDUCATION QUI DONNE DES MOYENS</div><h1>Le savoir pour<br/><em>devenir autonome.</em></h1><p>Des parcours structurés, des exercices pratiques et un accompagnement pédagogique pour apprendre avec méthode et avancer à ton rythme.</p><div className="actions"><button className="btn btn-primary btn-large" onClick={()=>go('courses')}>Explorer les formations <ArrowRight size={17}/></button><button className="btn btn-quiet" onClick={()=>go('about')}>Découvrir HAIFY</button></div><div className="hero-foot"><span className="avatar-stack"><i>H</i><i>+</i></span><span><b>Apprendre étape par étape</b><small>Un parcours de 6 mois par domaine</small></span></div></div><div className="hero-visual"><div className="visual-ring ring-a"/><div className="visual-ring ring-b"/><div className="learning-card"><div className="learning-top"><span>VOTRE PARCOURS</span><Sparkles size={16}/></div><div className="learning-title">Apprendre.<br/><em>Comprendre.</em><br/>Agir.</div><div className="learning-progress"><div><span>Progression du parcours</span><b>01 / 06 mois</b></div><i><span/></i></div><div className="learning-bottom"><BookOpen size={18}/> Une compétence à la fois</div></div><div className="float-chip chip-one"><CheckCircle2/> Leçons structurées</div><div className="float-chip chip-two"><Brain/> Évaluations guidées</div></div></section>
  <section className="metrics"><div><b>06</b><span>domaines d’apprentissage</span></div><div><b>96</b><span>leçons au programme</span></div><div><b>06</b><span>mois par domaine</span></div><div><b>3 $</b><span>par mois et par domaine</span></div></section>
  <section className="section"><div className="section-head"><div><div className="eyebrow">APPRENDRE SELON SES OBJECTIFS</div><h2>Choisis ton domaine.</h2><p>Un parcours progressif avec des notions, des exercices et un bilan.</p></div><button className="btn btn-quiet" onClick={()=>go('courses')}>Voir les 6 domaines <ArrowRight size={16}/></button></div><div className="course-grid">{courses.slice(0,3).map(c=><CourseCard key={c.id} c={c} onClick={()=>openCourse(c)}/>)}</div></section>
  <section className="manifesto"><span>“</span><p>Apprendre, c’est acquérir les moyens de penser, de choisir et d’agir par soi-même.</p><small>L’ESPRIT HAIFY</small></section>
  <section className="final-cta"><div><div className="eyebrow">TON PARCOURS COMMENCE ICI</div><h2>Chaque progrès compte.</h2><p>Découvre les formations et choisis le domaine qui t’intéresse.</p></div><button className="btn btn-primary btn-large" onClick={()=>go('courses')}>Découvrir les formations <ArrowRight/></button></section></main></>}
  {page==='courses'&&<main className="page-wrap"><div className="page-heading"><div className="eyebrow">CATALOGUE HAIFY</div><h1>Les domaines de <em>formation.</em></h1><p>Chaque domaine propose un programme de 16 leçons réparties sur six mois.</p></div><div className="searchbar"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un domaine..."/></div><div className="course-grid">{filtered.map(c=><CourseCard key={c.id} c={c} onClick={()=>openCourse(c)}/>)}</div><div className="price-panel"><div><b>3 $ / mois / domaine</b><span>Les accès sont gérés par HAIFY pendant la phase de préparation.</span></div></div></main>}
  {page==='course'&&<main className="page-wrap"><button className="back-link" onClick={()=>go('courses')}><ArrowLeft size={16}/> Retour aux formations</button><div className="course-hero"><div className={'course-icon '+course.color}>{course.icon}</div><div><div className="eyebrow">{course.category} · PARCOURS DE 6 MOIS</div><h1>{course.name}</h1><p>{course.desc}</p><div className="course-facts"><span><BookOpen/> 16 leçons</span><span><Clock3/> 6 mois</span><span><GraduationCap/> Évaluation finale</span></div><p>{completedForCourse} / 16 leçons terminées</p></div><div className="course-price"><b>3 $</b><span>par mois</span><small>Accès activé par l'administration</small></div></div><div className="curriculum"><div className="curriculum-head"><div><div className="eyebrow">PROGRAMME PÉDAGOGIQUE</div><h2>Les 16 leçons</h2></div><span>6 étapes · 6 mois</span></div>{stages.map((s,si)=><div className="stage" key={s}><div className="stage-title"><span>0{si+1}</span><b>{s}</b><small>Mois {si+1}</small></div><div className="lesson-list">{course.topics.slice(si===0?0:Math.ceil(si*16/6),si===5?16:Math.ceil((si+1)*16/6)).map(t=>{const idx=course.topics.indexOf(t);const done=stats.progress.some(p=>p.domain_id===course.id&&p.lesson_number===idx+1&&p.completed);return <button key={t} className="lesson-row" onClick={()=>{setLesson(idx);setShowCorrection(false);setAnswer('');go('lesson')}}><span className="lesson-number">{done?'✓':String(idx+1).padStart(2,'0')}</span><span>{t}</span><small>{done?'Terminée':'Ouvrir la leçon'}</small><ArrowRight size={16}/></button>})}</div></div>)}</div></main>}
  {page==='lesson'&&<main className="page-wrap lesson-layout"><aside className="lesson-sidebar"><button className="back-link" onClick={()=>go('course')}><ArrowLeft size={15}/> Programme</button><h3>{course.name}</h3>{course.topics.map((t,i)=><button key={t} className={lesson===i?'side-lesson selected':'side-lesson'} onClick={()=>{setLesson(i);setShowCorrection(false);setAnswer('');setTutorAnswer('')}}><span>{String(i+1).padStart(2,'0')}</span>{t}</button>)}</aside><article className="lesson-content"><div className="eyebrow">LEÇON {String(lesson+1).padStart(2,'0')} / 16 · {course.name.toUpperCase()}</div><h1>{course.topics[lesson]}</h1><p className="lesson-intro">{current.intro}</p><div className="lesson-box"><h3><BookMarked/> Objectifs d’apprentissage</h3><ul>{current.goals.map(g=><li key={g}><CheckCircle2/>{g}</li>)}</ul></div><div className="lesson-box"><h3><BookOpen/> Support de cours</h3><p>{current.support}</p><h4>Exemple expliqué</h4><p>{current.example}</p></div><div className="exercise-box"><div className="eyebrow">À TOI DE JOUER</div><h3>Exercice d’application</h3><p>{current.exercise}</p><textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Rédige ta réponse ici..."/><button className="btn btn-primary" disabled={busy} onClick={submitExercise}>{busy?'Correction en cours...':'Soumettre et demander une correction IA'} <ArrowRight size={16}/></button>{showCorrection&&<div className="correction"><b>Corrigé indicatif</b><p>{current.correction}</p></div>}<button className="correction-toggle" onClick={()=>setShowCorrection(!showCorrection)}>{showCorrection?'Masquer':'Afficher'} le corrigé indicatif <ChevronDown size={15}/></button>{tutorAnswer&&<div className="correction"><b>Retour pédagogique</b><p style={{whiteSpace:'pre-wrap'}}>{tutorAnswer}</p></div>}<button className="btn btn-outline" onClick={saveProgress}>Marquer cette leçon comme terminée <CheckCircle2 size={16}/></button></div>
   <div className="lesson-box"><h3><MessageCircle/> Poser une question au tuteur IA</h3><form onSubmit={askTutor}><textarea value={tutorQuestion} onChange={e=>setTutorQuestion(e.target.value)} placeholder="Demande une explication, un exemple supplémentaire..." /><button className="btn btn-primary" disabled={tutorBusy}>{tutorBusy?'Réponse en cours...':'Envoyer au tuteur IA'} <Send size={16}/></button></form>{tutorAnswer&&<p style={{whiteSpace:'pre-wrap'}}>{tutorAnswer}</p>}</div>
   <div className="lesson-nav"><button className="btn btn-outline" disabled={lesson===0} onClick={()=>{setLesson(lesson-1);setShowCorrection(false);setAnswer('')}}>Précédente</button><button className="btn btn-primary" onClick={()=>lesson===15?go('evaluation'):(setLesson(lesson+1),setShowCorrection(false),setAnswer(''))}>{lesson===15?'Passer à l’évaluation':'Leçon suivante'} <ArrowRight size={16}/></button></div></article></main>}
  {page==='evaluation'&&<main className="page-wrap"><div className="evaluation-card"><div className="evaluation-icon"><Brain/></div><div className="eyebrow">EXAMEN FINAL · {course.name.toUpperCase()}</div><h1>{finalExam.title}</h1><p>Réponds à chaque question. L'IA évaluera la justesse, la méthode et la qualité du raisonnement. Note sur 100 ; seuil de réussite indicatif : 70/100.</p>{finalExam.questions.map((q,i)=><div className="lesson-box" key={i}><b>Question {i+1} · {q[1]} points</b><p>{q[0]}</p><textarea value={examAnswers[i]||''} onChange={e=>setExamAnswers(s=>({...s,[i]:e.target.value}))} placeholder="Ta réponse..." /></div>)}<button className="btn btn-primary" disabled={busy} onClick={submitExam}>{busy?'Correction de l’examen...':'Soumettre l’examen à l’IA'} <ArrowRight/></button>{examResult&&<div className="lesson-box"><h2>Résultat : {examResult.score}/100</h2><p>{examResult.feedback}</p>{(examResult.details||[]).map(d=><div className="correction" key={d.index}><b>Question {d.index+1} · {d.score}/{d.points} points</b><p>{d.feedback}</p></div>)}<h3>{examResult.passed?'Examen réussi':'À retravailler'}</h3>{examResult.passed&&<div className="correction"><Award/> Attestation numérique HAIFY — {course.name}. Résultat enregistré dans ton espace apprenant. Cette attestation confirme la réussite de l'évaluation HAIFY, et ne constitue pas un diplôme officiel reconnu par l'État.</div>}</div>}</div></main>}
  {page==='dashboard'&&<main className="page-wrap"><div className="page-heading left"><div className="eyebrow">ESPACE APPRENANT</div><h1>Bienvenue sur ton <em>espace.</em></h1><p>{user?.email||'Connecte-toi pour retrouver tes formations et ta progression.'}</p></div>{!user?<div className="dash-card"><p>Tu dois te connecter pour accéder à ton espace personnel.</p><button className="btn btn-primary" onClick={()=>{setAuthMode('connexion');go('auth')}}>Se connecter</button></div>:<div className="dashboard-grid"><div className="dash-main"><div className="dash-card"><div className="dash-card-head"><div><div className="eyebrow">MES FORMATIONS</div><h2>Mes parcours</h2></div><button className="btn btn-outline" onClick={()=>go('courses')}>Explorer</button></div>{courses.map(c=>{const n=stats.progress.filter(p=>p.domain_id===c.id&&p.completed).length;return <div className="enrolled" key={c.id}><div className={'course-icon '+c.color}>{c.icon}</div><div className="enrolled-info"><b>{c.name}</b><span>{n}/16 leçons · {Math.round(n/16*100)} %</span><i><span style={{width:(n/16*100)+'%'}}/></i></div><button className="btn btn-outline" onClick={()=>openCourse(c)}>Ouvrir</button></div>})}</div><div className="dash-card"><div className="eyebrow">MES RÉSULTATS</div><h2>Examens et exercices</h2>{stats.examResults.length===0&&stats.lessonResults.length===0?<p>Aucun résultat enregistré pour le moment.</p>:<><p>{stats.lessonResults.length} exercice(s) corrigé(s) · {stats.examResults.length} examen(s) passé(s).</p>{stats.examResults.map((r,i)=><p key={r.id||i}>{courses.find(c=>c.id===r.domain_id)?.name||r.domain_id} : {r.score}/100 · {r.passed?'Réussi':'À revoir'}</p>)}</>}</div></div><aside className="dash-side"><div className="dash-card"><div className="eyebrow">MON COMPTE</div><h2>{profile?.full_name||user.email}</h2><p>Statut : {profile?.role==='admin'?'Administrateur':'Apprenant'}</p><button className="btn btn-outline" onClick={signOut}>Se déconnecter</button></div><div className="dash-card"><ShieldCheck/><h3>Accès aux domaines</h3>{stats.access.length?stats.access.map(a=><p key={a.domain_id}>{courses.find(c=>c.id===a.domain_id)?.name||a.domain_id} : {a.status}</p>):<p>Aucun accès activé. Contacte l'administration HAIFY.</p>}</div></aside></div>}</main>}
  {page==='auth'&&<main className="auth-wrap"><form className="auth-card" onSubmit={authenticate}><div className="brand auth-brand"><span className="brand-icon">H</span><span>HAIFY<small>APPRENDRE AUTREMENT</small></span></div><div className="eyebrow">TON ESPACE D’APPRENTISSAGE</div><h1>{authMode==='connexion'?'Content de te revoir.':'Créer ton compte.'}</h1><p>{authMode==='connexion'?'Connecte-toi pour retrouver tes formations.':'Inscris-toi pour choisir tes domaines de formation.'}</p><div className="auth-tabs"><button type="button" className={authMode==='connexion'?'selected':''} onClick={()=>setAuthMode('connexion')}>Connexion</button><button type="button" className={authMode==='inscription'?'selected':''} onClick={()=>setAuthMode('inscription')}>Inscription</button></div><label>Adresse e-mail<input type="email" required value={authEmail} onChange={e=>setAuthEmail(e.target.value)} placeholder="exemple@email.com"/></label><label>Mot de passe<input type="password" required minLength={8} value={authPassword} onChange={e=>setAuthPassword(e.target.value)} placeholder="Au moins 8 caractères"/></label>{authMode==='inscription'&&<label>Nom complet<input required value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Ton nom"/></label>}<button className="btn btn-primary auth-submit" disabled={busy}>{busy?'Veuillez patienter...':authMode==='connexion'?'Se connecter':'Créer mon compte'} <ArrowRight/></button>{authMode==='connexion'&&<button type="button" className="correction-toggle" onClick={resetPassword}>Mot de passe oublié ?</button>}<small><LockKeyhole size={13}/> Les données sont protégées par l'authentification Supabase.</small></form></main>}
  {page==='admin'&&<main className="page-wrap"><div className="page-heading left"><div className="eyebrow">ADMINISTRATION SÉCURISÉE</div><h1>Pilotage de <em>HAIFY.</em></h1><p>Gestion des apprenants, résultats et accès. Les données sont visibles selon les droits administrateur.</p></div>{!userIsAdmin?<div className="dash-card"><h2>Accès réservé</h2><p>Connecte-toi avec un compte administrateur autorisé.</p></div>:<><div className="admin-grid"><div className="admin-stat"><Users/><b>{adminData.profiles.length}</b><span>Profils chargés</span></div><div className="admin-stat"><BookOpen/><b>6</b><span>Domaines</span></div><div className="admin-stat"><Wallet/><b>{adminData.access.filter(a=>a.status==='active').length}</b><span>Accès actifs</span></div><div className="admin-stat"><ChartNoAxesColumnIncreasing/><b>{adminData.exams.length}</b><span>Examens soumis</span></div></div><div className="dash-card"><div className="dash-card-head"><h2>Apprenants et accès aux domaines</h2><button className="btn btn-outline" onClick={loadAdmin}><RefreshCw size={15}/> Actualiser</button></div>{adminBusy&&<p>Chargement...</p>}{adminData.profiles.map(p=><div className="enrolled" key={p.id}><div className="course-icon mint"><Users/></div><div className="enrolled-info"><b>{p.full_name||'Apprenant'}</b><span>{p.id} · {p.role}</span></div><select aria-label="Domaine à gérer" id={'domain-'+p.id} defaultValue="info">{courses.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select><button className="btn btn-primary" onClick={()=>{const el=document.getElementById('domain-'+p.id);changeAccess(p.id,el.value,'active')}}>Activer 1 mois</button><button className="btn btn-outline" onClick={()=>{const el=document.getElementById('domain-'+p.id);changeAccess(p.id,el.value,'expired')}}>Suspendre</button></div>)}</div><div className="dash-card"><h2>Derniers examens</h2>{adminData.exams.length?adminData.exams.map(e=><p key={e.id}>{e.user_id} · {e.domain_id} · {e.score}/100 · {e.passed?'Réussi':'À revoir'}</p>):<p>Aucun examen enregistré.</p>}</div><div className="dash-card"><h2>Derniers exercices</h2>{adminData.lessons.length?adminData.lessons.map(e=><p key={e.id}>{e.user_id} · {e.domain_id} · Leçon {e.lesson_number} · {e.score}/100</p>):<p>Aucun exercice enregistré.</p>}</div></>}</main>}
  {page==='about'&&<main className="page-wrap about"><div className="eyebrow">NOTRE VISION</div><h1>Former des personnes capables de <em>penser par elles-mêmes.</em></h1><p>HAIFY veut rendre l’apprentissage plus accessible, plus clair et plus utile. Chaque parcours associe connaissances, pratique, réflexion et évaluation.</p><div className="values-grid"><div><Brain/><h3>Comprendre</h3><p>Construire des connaissances solides.</p></div><div><BookOpen/><h3>Pratiquer</h3><p>Transformer les notions en compétences.</p></div><div><GraduationCap/><h3>Progresser</h3><p>Avancer et mesurer ses acquis.</p></div></div></main>}
  <footer className="footer"><div className="brand"><span className="brand-icon">H</span><span>HAIFY<small>APPRENDRE AUTREMENT</small></span></div><span>© 2026 HAIFY · Prototype en préparation</span><div><button onClick={()=>go('about')}>À propos</button>{userIsAdmin&&<button onClick={()=>go('admin')}>Administration</button>}</div></footer>
 </div>;
}
function LogOutIcon(){return <LogIn size={16}/>}
function CourseCard({c,onClick}){return <button className="course-card" onClick={onClick}><div className={'course-icon '+c.color}>{c.icon}</div><div className="eyebrow">{c.category}</div><h3>{c.name}</h3><p>{c.desc}</p><div className="course-card-foot"><span>16 leçons · 6 mois</span><span className="circle-arrow"><ArrowRight size={17}/></span></div><div className="course-card-price">3 $ <small>/ mois / domaine</small></div></button>}
export default App;
