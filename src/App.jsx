import React, { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Menu, X, ArrowRight, CheckCircle2, Globe2, BrainCircuit, Clock3, Sparkles, LogOut, UserCircle2, Bot, Send, ChevronLeft, LockKeyhole, ShieldCheck, Eye, EyeOff, Mail, BadgeCheck } from 'lucide-react';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import AdminWorkspace from './components/AdminWorkspace.jsx';
import StudentCommunity from './components/StudentCommunity.jsx';
import SocialHub from './components/SocialHub.jsx';
import FreeAcademy from './components/FreeAcademy.jsx';
import PedagogicalTools from './components/PedagogicalTools.jsx';
import SmartLearningTools from './components/SmartLearningTools.jsx';
import LearningStudio from './components/LearningStudio.jsx';
import StudentProgress from './components/StudentProgress.jsx';
import StudentPrograms from './components/StudentPrograms.jsx';

const initialDomains = [
  { slug: 'informatique', name: 'Informatique', category: 'TECHNOLOGIE', description: 'Maîtrisez les bases du numérique, de la programmation et des outils informatiques.', icon: '⌘', color: 'mint' },
  { slug: 'mathematiques', name: 'Mathématiques', category: 'SCIENCES', description: 'Développez votre logique, votre raisonnement et vos capacités de résolution.', icon: '∑', color: 'sand' },
  { slug: 'entrepreneuriat', name: 'Entrepreneuriat', category: 'BUSINESS', description: 'Apprenez à structurer une idée, gérer un projet et comprendre une entreprise.', icon: '↗', color: 'peach' },
  { slug: 'langues', name: 'Langues', category: 'COMMUNICATION', description: 'Progressez en expression, compréhension et communication.', icon: '文', color: 'lavender' },
  { slug: 'sciences', name: 'Sciences', category: 'CONNAISSANCES', description: 'Explorez les principes scientifiques et leur application dans la vie réelle.', icon: '⚛', color: 'blue' },
  { slug: 'developpement-personnel', name: 'Développement personnel', category: 'AUTONOMIE', description: 'Renforcez votre méthode de travail, votre responsabilité et votre autonomie.', icon: '✳', color: 'rose' }
  ,{ slug: 'musique', name: 'Musique : guitare & piano', category: 'ARTS & MUSIQUE', description: 'Apprenez la guitare et le piano progressivement : rythme, accords, lecture, mélodie et pratique.', icon: '♫', color: 'peach' }
];

function App() {
  const [active, setActive] = useState('Accueil');
  const [selected, setSelected] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [user, setUser] = useState(null);
  const [domains, setDomains] = useState(initialDomains);
  const [enrollments, setEnrollments] = useState([]);
  const [studentMessages, setStudentMessages] = useState([]);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [currentDomain, setCurrentDomain] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('MVOLA');
  const [paymentPhone, setPaymentPhone] = useState('');
  const [paymentBusy, setPaymentBusy] = useState(false);

  useEffect(() => {
    if (!supabase) return;

    let mounted = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;
      if (error) setNotice('Impossible de restaurer la session : ' + error.message);
      setUser(data?.session?.user ?? null);
      if (data?.session?.user) {
        setAuthOpen(false);
        if (window.location.hash) window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
      }
    });
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        setAuthMode('recovery');
        setPassword('');
        setShowPassword(false);
        setAuthOpen(true);
        setNotice('Choisissez votre nouveau mot de passe HAIFY.');
      }
      setUser(session?.user ?? null);
      if (session?.user && (event === 'SIGNED_IN' || event === 'INITIAL_SESSION')) {
        setAuthOpen(false);
        setNotice('Connexion réussie. Bienvenue sur HAIFY !');
      }
    });
    supabase.from('domains').select('slug,title,category,description,icon,color').order('title')
      .then(({ data, error }) => {
        if (data?.length) setDomains(data.map(d => ({ slug: d.slug, name: d.title, category: d.category, description: d.description, icon: d.icon, color: d.color })));
        if (error) console.error('Chargement des domaines:', error.message);
      });
    return () => { mounted = false; listener.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    let active = true;
    if (!supabase || !user) { setIsAdmin(false); return; }
    supabase.from('admin_users').select('user_id').eq('user_id', user.id).maybeSingle()
      .then(({ data }) => { if (active) setIsAdmin(Boolean(data)); });
    return () => { active = false; };
  }, [user]);

  useEffect(() => {
    if (!supabase || !user) { setEnrollments([]); return; }
    supabase.from('enrollments').select('id,domain_slug,status,current_month,created_at').order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) setNotice('Impossible de charger vos inscriptions : ' + error.message);
        else setEnrollments(data || []);
      });
  }, [user]);

  useEffect(() => {
    if (!supabase || !user) { setStudentMessages([]); return; }
    supabase.from('student_messages').select('id,title,body,created_at,read_at').order('created_at', { ascending: false }).limit(50)
      .then(({ data, error }) => {
        if (error) console.error('Chargement des messages:', error.message);
        else setStudentMessages(data || []);
      });
  }, [user]);

  const go = (page) => { setActive(page); setMobileOpen(false); setSelected(null); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const openCourse = (domain) => { setCurrentDomain(domain); setActive('Cours'); setSelected(null); setMobileOpen(false); window.scrollTo({top:0,behavior:'smooth'}); };
  const openAuth = (mode = 'login') => { setAuthMode(mode); setAuthOpen(true); };
  const submitAuth = async (event) => {
    event.preventDefault();
    if (!supabase) { setNotice('La connexion Supabase n’est pas configurée.'); return; }
    setBusy(true);
    try {
      if (authMode === 'recovery') {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setPassword('');
        setAuthOpen(false);
        setAuthMode('login');
        setNotice('Votre mot de passe a été modifié. Vous pouvez maintenant vous connecter.');
      } else if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: { data: { full_name: fullName.trim() } } });
        if (error) throw error;
        if (data.session) {
          setNotice('Compte créé et connecté. Bienvenue sur HAIFY !');
          setAuthOpen(false);
        } else {
          setNotice('Compte créé. Vérifiez votre boîte e-mail pour confirmer votre adresse avant de vous connecter.');
          setAuthMode('login');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        setNotice('Connexion réussie. Bienvenue sur HAIFY !');
        setAuthOpen(false);
      }
      setPassword('');
    } catch (error) {
      const code = error?.code || error?.name || '';
      const message = String(error?.message || '');
      if (authMode === 'signup' && (code === 'user_already_exists' || /already registered|user already exists/i.test(message))) {
        setAuthMode('login');
        setShowPassword(false);
        setNotice('Cette adresse e-mail possède déjà un compte HAIFY. Connectez-vous avec cette adresse ou utilisez « Mot de passe oublié ? » si nécessaire.');
      } else if (/password should be at least|weak password|password is too short/i.test(message)) {
        setNotice('Le mot de passe doit contenir au moins 8 caractères. Choisissez un mot de passe plus long.');
      } else if (/invalid email/i.test(message)) {
        setNotice('Cette adresse e-mail ne semble pas valide. Vérifiez son orthographe.');
      } else {
        setNotice(message || 'Une erreur est survenue. Réessayez.');
      }
    } finally { setBusy(false); }
  };

  const resetPassword = async () => {
    const targetEmail = email.trim();
    if (!targetEmail) { setNotice('Saisissez votre adresse e-mail pour recevoir le lien de réinitialisation.'); return; }
    if (!supabase) { setNotice('La connexion Supabase n’est pas configurée.'); return; }
    setBusy(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(targetEmail, { redirectTo: 'https://haify-plateforme.vercel.app/' });
      if (error) throw error;
      setNotice('Si cette adresse correspond à un compte HAIFY, un lien de réinitialisation vient d’être envoyé. Consultez aussi les courriers indésirables.');
      setAuthOpen(false);
    } catch (error) { setNotice(error.message || 'Impossible d’envoyer le lien de réinitialisation.'); }
    finally { setBusy(false); }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) setNotice(error.message);
    else { setNotice('Vous êtes déconnecté.'); go('Accueil'); }
  };

  const enroll = async (domain) => {
    if (isAdmin) { openCourse(domain); return; }
    const existing = enrollments.find(e => e.domain_slug === domain.slug);
    setSelected(domain);
    if (existing?.status === 'active') {
      setNotice('Votre abonnement à ce domaine est déjà actif.');
      return;
    }
    if (!user) {
      openAuth('signup');
      setNotice('Créez votre compte ou connectez-vous pour poursuivre votre inscription.');
      return;
    }
    setPaymentPhone('');
    setPaymentMethod('MVOLA');
  };

  const startPayment = async (event) => {
    event.preventDefault();
    if (!user || !selected || paymentBusy) return;
    setPaymentBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke('haify-payment', {
        body: { domain_slug: selected.slug, payment_method: paymentMethod, phone_number: paymentPhone.trim() }
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setEnrollments(prev => {
        const without = prev.filter(e => e.domain_slug !== selected.slug);
        return [{ domain_slug: selected.slug, status: 'pending_payment' }, ...without];
      });
      setNotice(data.message + ' Montant : ' + Number(data.amountMGA).toLocaleString('fr-FR') + ' Ar. Frais éventuels : ' + Number(data.payerFeeMGA || 0).toLocaleString('fr-FR') + ' Ar.');
      setSelected(null);
    } catch (error) {
      setNotice(error.message || 'Impossible de lancer le paiement. Réessayez.');
    } finally {
      setPaymentBusy(false);
    }
  };

  const statusLabel = (status) => status === 'active' ? 'Actif' : status === 'pending_payment' ? 'En attente de paiement' : status === 'cancelled' ? 'Annulé' : 'Expiré';
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Mon compte';
  const isFounder = user?.email?.toLowerCase() === 'harenarakotomalala60@gmail.com';
  const displayInitials = displayName.split(/[\\s._-]+/).filter(Boolean).slice(0, 2).map(part => part[0]?.toUpperCase()).join('') || 'U';
  const haifyAllowedEmails = ['harimananaantsafitia@gmail.com','rakotomalalaharena96@gmail.com'];
  const haifyAccessAllowed = Boolean(user?.email && haifyAllowedEmails.includes(user.email.toLowerCase()));

  const restrictedLogin = async (event) => {
    event.preventDefault();
    if (!supabase || busy) return;
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setNotice('Accès refusé ou identifiants incorrects.');
    else { setPassword(''); setNotice('Connexion réussie. Bienvenue sur HAIFY !'); }
    setBusy(false);
  };

  if (!haifyAccessAllowed) return <main className="haify-access-gate">
    <div className="haify-access-card">
      <div className="brand-mark gate-mark" aria-hidden="true">H</div>
      <div className="eyebrow">ACCÈS PRIVÉ</div>
      <h1>HAIFY est temporairement privé</h1>
      <p>La plateforme est actuellement réservée aux deux comptes autorisés. Connectez-vous avec l’un de ces comptes pour continuer.</p>
      <form onSubmit={restrictedLogin}>
        <label>Adresse e-mail<input type="email" required autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Votre adresse e-mail"/></label>
        <label>Mot de passe<input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Votre mot de passe"/></label>
        <button className="primary-btn" disabled={busy}>{busy?'Connexion…':'Se connecter'}</button>
      </form>
      {notice&&<p className="gate-notice" role="status">{notice}</p>}
      <small>Les nouvelles inscriptions sont momentanément désactivées.</small>
    </div>
  </main>;

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={(e) => {e.preventDefault(); go('Accueil')}}><span className="brand-mark" aria-label="HAIFY"><svg viewBox="0 0 64 64" role="img" aria-hidden="true"><text x="8" y="51" fontFamily="Georgia, serif" fontSize="54" fontWeight="700" fill="#f4e9d5">H</text><path d="M5 47 C20 34 36 24 59 21 C43 29 26 40 5 47Z" fill="#c18c54"/><path d="M42 17 C45 7 54 4 62 5 C61 15 55 23 44 24 C43 21 42 19 42 17Z" fill="#f4e9d5"/><path d="M45 21 C50 15 55 10 60 7" fill="none" stroke="#c18c54" strokeWidth="1.8" strokeLinecap="round"/></svg></span><span>HAIFY<span className="brand-dot">.</span><small>APPRENDRE AUTREMENT</small></span></a>
      <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Ouvrir le menu">{mobileOpen ? <X/> : <Menu/>}</button>
      <nav className={mobileOpen ? 'nav open' : 'nav'}>
        {['Accueil','Formations','Cours gratuits','Outils','Atelier','À propos'].map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => go(item)}>{item}</button>)}
        {user ? <><button className="nav-account" onClick={() => go('Mon espace')} aria-label={'Ouvrir le compte de ' + displayName}>{user.user_metadata?.avatar_url ? <img className="nav-account-avatar" src={user.user_metadata.avatar_url} alt=""/> : <span className="nav-account-initials">{displayInitials}</span>}<span className="nav-account-name">{displayName}{isFounder && <span className="founder-title">CEO</span>}</span>{isFounder && <BadgeCheck className="verified-blue" size={18} aria-label="Badge HAIFY vérifié"/>}<span className="nav-account-caret">⌄</span></button><button className="nav-login" onClick={() => go('Mon espace')}><UserCircle2 size={15}/> Mon espace</button>{isAdmin && <button className="nav-login" onClick={() => go('Administration')}><ShieldCheck size={15}/> Administration</button>}<button className="nav-login" onClick={signOut}><LogOut size={15}/> Déconnexion</button></> : <><button className="nav-login" onClick={() => openAuth('login')}>Se connecter</button><button className="nav-cta" onClick={() => openAuth('signup')}>Créer un compte <ArrowRight size={16}/></button></>}
        <button className="nav-cta" onClick={() => go('Formations')}>Découvrir les cours <ArrowRight size={16}/></button>
      </nav>
    </header>

    {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Fermer">×</button></div>}
    {!isSupabaseConfigured && <div className="setup-warning">La connexion à la base de données n’est pas configurée.</div>}

    {active === 'Accueil' && user && <SocialHub user={user} onNotice={setNotice} onOpenMessages={() => go('Mon espace')}/>}
    {active === 'Accueil' && !user && <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> LE SAVOIR À LA PORTÉE DE TOUS</div>
          <h1>Apprenez aujourd’hui.<br/><em>Construisez demain.</em></h1>
          <p className="hero-text">Une plateforme d’apprentissage pensée pour développer vos compétences, à votre rythme et avec un parcours structuré.</p>
          <div className="hero-actions"><button className="primary-btn" onClick={() => go('Formations')}>Explorer les formations <ArrowRight size={17}/></button><button className="text-btn" onClick={() => go('À propos')}>Découvrir HAIFY</button></div>
          <div className="hero-proof"><div className="proof-icon"><GraduationCap size={19}/></div><span><strong>Apprendre avec méthode</strong><small>Un parcours progressif sur 6 mois</small></span></div>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
          <div className="art-card main-art-card"><div className="art-card-top"><span>VOTRE PROGRESSION</span><span className="live-dot"></span></div><div className="art-number">01<span> / 06 mois</span></div><div className="progress-line"><i></i></div><div className="art-bottom"><span>Un pas après l’autre.</span><BookOpen size={20}/></div></div>
          <div className="floating-note note-top"><Sparkles size={17}/><span>Apprendre<br/><b>à son rythme</b></span></div>
          <div className="floating-note note-bottom"><CheckCircle2 size={18}/><span>Objectifs<br/><b>clairement définis</b></span></div>
          <div className="art-stamp">H<span>.</span></div>
        </div>
      </section>
      <section className="stats-strip"><div><strong>06</strong><span>mois par parcours</span></div><div><strong>07</strong><span>domaines disponibles</span></div><div><strong>03 $</strong><span>par domaine / mois</span></div><p>112 leçons, 49 évaluations et un tuteur IA pédagogique.</p></section>
      <section className="section domains-section">
        <div className="section-heading"><div><div className="eyebrow">CHOISISSEZ VOTRE CHEMIN</div><h2>Explorez nos domaines.</h2></div><button className="text-btn" onClick={() => go('Formations')}>Toutes les formations <ArrowRight size={16}/></button></div>
        <div className="domain-grid">{domains.slice(0,3).map(d => <DomainCard key={d.slug} domain={d} onClick={() => enroll(d)}/>)}</div>
      </section>
      <section className="quote-band"><span className="quote-mark">“</span><p>Le but de l’éducation n’est pas seulement de transmettre un savoir, mais de donner à chacun les moyens de penser et d’agir par lui-même.</p><span className="quote-credit">L’ESPRIT HAIFY</span></section>
      <section className="bottom-cta"><div><div className="eyebrow">VOTRE PROCHAINE ÉTAPE COMMENCE ICI</div><h2>Le savoir ouvre des possibilités.</h2><p>Choisissez un domaine et commencez à construire vos compétences.</p></div><button className="primary-btn" onClick={() => go('Formations')}>Voir les formations <ArrowRight size={17}/></button></section>
    </main>}

    {active === 'Cours gratuits' && <FreeAcademy user={user} onNotice={setNotice} onSignup={() => openAuth('signup')}/>}
    {active === 'Outils' && <><PedagogicalTools/><SmartLearningTools user={user} onNotice={setNotice}/></>}
    {active === 'Atelier' && <LearningStudio user={user} onNotice={setNotice}/>}

    {active === 'Formations' && <main className="page-main"><div className="page-intro"><div className="eyebrow">LES PARCOURS HAIFY</div><h1>Choisissez votre <em>domaine.</em></h1><p>Chaque parcours dure six mois et comprend 16 leçons, six évaluations mensuelles et un examen final. Les cours sont accessibles après activation de l’inscription.</p></div><div className="domain-grid all-domains">{domains.map(d => <DomainCard key={d.slug} domain={d} onClick={() => setSelected(d)}/>)}</div><div className="pricing-note"><strong>3 $ / mois / domaine</strong><span>Paiement prévu par MVola ou Airtel Money. Les paiements seront ouverts après validation des comptes marchands.</span></div></main>}

    {active === 'Cours' && <main className="page-main course-page"><button className="text-btn" onClick={() => go('Formations')}><ChevronLeft size={16}/> Tous les domaines</button><div className="page-intro"><div className="eyebrow">PARCOURS HAIFY · 6 MOIS</div><h1>{currentDomain?.name}</h1><p>16 leçons, exercices corrigés, six évaluations mensuelles et examen final.</p></div><CourseWorkspace domain={currentDomain} user={user} currentMonth={enrollments.find(e=>e.domain_slug===currentDomain?.slug)?.current_month || 0} isEnrolled={enrollments.some(e=>e.domain_slug===currentDomain?.slug && e.status==='active')} isAdmin={isAdmin} onNotice={setNotice} onLogin={() => openAuth('login')}/></main>}
    {active === 'Administration' && isAdmin && <AdminWorkspace onNotice={setNotice}/>}
    {active === 'À propos' && <main className="page-main about-page"><div className="eyebrow">NOTRE VISION</div><h1>Devenir <em>autonome</em> par le savoir.</h1><p className="about-lead">HAIFY est une plateforme éducative créée par Harena Rakotomalala, avec l’ambition de rendre l’apprentissage plus accessible, plus clair et plus utile au quotidien. Le projet encourage chacun à développer ses connaissances, son autonomie et ses compétences.</p><div className="about-values"><div><BrainCircuit/><h3>Comprendre</h3><p>Construire des connaissances solides plutôt que mémoriser sans comprendre.</p></div><div><BookOpen/><h3>Pratiquer</h3><p>Apprendre en faisant, grâce aux exercices et aux mises en situation.</p></div><div><GraduationCap/><h3>Progresser</h3><p>Avancer étape par étape et mesurer les acquis à la fin du parcours.</p></div></div></main>}

    {active === 'Mon espace' && <main className="page-main account-page"><div className="page-intro"><div className="eyebrow">ESPACE PERSONNEL</div><h1>Bienvenue <em>{user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'sur HAIFY'}</em>{isFounder && <span className="account-founder-mark"><BadgeCheck className="verified-blue" size={23}/> <span className="founder-title">CEO</span></span>}.</h1><p>{user?.email}</p></div><h2>Mes inscriptions</h2>{enrollments.length ? <div className="enrollment-list">{enrollments.map(item => { const domain = domains.find(d => d.slug === item.domain_slug); return <div className="enrollment-item" key={item.id || item.domain_slug}><strong>{domain?.name || item.domain_slug}</strong><span>{statusLabel(item.status)}</span></div>; })}</div> : <p className="empty-state">Vous n’avez pas encore demandé d’inscription. Explorez les domaines pour commencer.</p>}<button className="primary-btn" onClick={() => go('Formations')}>Explorer les domaines <ArrowRight size={17}/></button><StudentProgress user={user} domains={domains} onNotice={setNotice} onContinue={openCourse}/><StudentPrograms user={user} domains={domains} enrollments={enrollments} isAdmin={isAdmin} onNotice={setNotice}/><StudentCommunity user={user} enrollments={enrollments} onNotice={setNotice}/><section className="student-inbox"><div className="student-inbox-heading"><h2><Mail size={19}/> Messages de HAIFY</h2><span>{studentMessages.length} message(s)</span></div>{studentMessages.length ? studentMessages.map(message => <article className="student-message" key={message.id}><div><strong>{message.title}</strong><small>{new Date(message.created_at).toLocaleString('fr-FR')}</small></div><p>{message.body}</p></article>) : <p className="empty-state">Vous n’avez pas encore reçu de message.</p>}</section></main>}

    <footer className="footer"><div className="footer-brand"><span className="brand-mark" aria-label="HAIFY"><svg viewBox="0 0 64 64" role="img" aria-hidden="true"><text x="8" y="51" fontFamily="Georgia, serif" fontSize="54" fontWeight="700" fill="#f4e9d5">H</text><path d="M5 47 C20 34 36 24 59 21 C43 29 26 40 5 47Z" fill="#c18c54"/><path d="M42 17 C45 7 54 4 62 5 C61 15 55 23 44 24 C43 21 42 19 42 17Z" fill="#f4e9d5"/><path d="M45 21 C50 15 55 10 60 7" fill="none" stroke="#c18c54" strokeWidth="1.8" strokeLinecap="round"/></svg></span><span>HAIFY<span className="brand-dot">.</span></span></div><p>Apprendre autrement. Construire demain.</p><p style={{marginTop:10}}><a href="mailto:harenarakotomalala60@gmail.com?subject=Assistance%20HAIFY" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",textDecoration:"underline"}}><Mail size={15}/> Assistance : harenarakotomalala60@gmail.com</a></p><div className="footer-meta"><span>© 2026 HAIFY</span><span><Globe2 size={14}/> Français</span><span><Clock3 size={14}/> Parcours de 6 mois</span></div></footer>

    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="domain-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X/></button><div className={'domain-icon '+selected.color}>{selected.icon}</div><div className="eyebrow">{selected.category}</div><h2>{selected.name}</h2><p>{selected.description}</p><ul><li><CheckCircle2/> Parcours de 6 mois</li><li><CheckCircle2/> 16 leçons, supports et exercices corrigés</li><li><CheckCircle2/> Suivi personnel des inscriptions</li></ul><div className="modal-price"><strong>3 $ <small>/ mois</small></strong><span>par domaine</span></div>{isAdmin ? <div className="payment-total"><strong>Accès administrateur — Premium illimité</strong><span>Votre compte administrateur accède à ce parcours sans abonnement ni paiement.</span><button className="primary-btn full-btn" onClick={() => openCourse(selected)}>Accéder gratuitement au parcours <ArrowRight size={17}/></button></div> : !user ? <div className="payment-total"><span>Pour continuer</span><strong>Connectez-vous ou créez votre compte HAIFY.</strong><button className="primary-btn full-btn" onClick={() => openAuth('signup')}>Créer mon compte <ArrowRight size={17}/></button><button className="text-btn auth-switch" onClick={() => openAuth('login')}>J’ai déjà un compte</button></div> : enrollments.find(e => e.domain_slug === selected.slug)?.status === 'active' ? <div className="payment-total"><strong>Votre abonnement est actif.</strong><button className="primary-btn full-btn" onClick={() => openCourse(selected)}>Accéder au parcours <ArrowRight size={17}/></button></div> : <div className="payment-total"><strong>Choisissez votre moyen de paiement préféré</strong><span>HAIFY proposera uniquement MVola et Airtel Money dans cette première version. L'activation réelle nécessite les comptes marchands approuvés par chaque opérateur et les identifiants API correspondants. Aucun paiement ne sera prélevé tant que ces validations ne sont pas terminées.</span><div style={{display:"grid",gap:10,marginTop:12}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,padding:13,border:"1px solid #dfe7df",borderRadius:10,background:"#f8faf7"}}><strong>MVola</strong><span style={{fontSize:12,color:"#66736b"}}>À connecter</span></div><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,padding:13,border:"1px solid #dfe7df",borderRadius:10,background:"#f8faf7"}}><strong>Airtel Money</strong><span style={{fontSize:12,color:"#66736b"}}>À connecter</span></div></div><button className="primary-btn full-btn" onClick={() => setSelected(null)}>Fermer</button></div>}<button className="text-btn auth-switch" onClick={() => openCourse(selected)}>Voir le programme pédagogique</button></div></div>}

    {authOpen && <div className="modal-backdrop" onClick={() => !busy && setAuthOpen(false)}><div className="domain-modal auth-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setAuthOpen(false)} disabled={busy}><X/></button><div className="eyebrow">ESPACE MEMBRE HAIFY</div><h2>{authMode === 'signup' ? 'Créer un compte' : authMode === 'recovery' ? 'Nouveau mot de passe' : 'Se connecter'}</h2><p>{authMode === 'signup' ? 'Créez votre compte pour enregistrer vos inscriptions.' : authMode === 'recovery' ? 'Choisissez un nouveau mot de passe pour votre compte HAIFY.' : 'Retrouvez vos inscriptions et votre parcours.'}</p><form onSubmit={submitAuth} className="auth-form">{authMode === 'signup' && <label>Nom complet<input required value={fullName} onChange={e => setFullName(e.target.value)} autoComplete="name" /></label>}{authMode !== 'recovery' && <label>Adresse e-mail<input type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" /></label>}<label>{authMode === 'recovery' ? 'Nouveau mot de passe' : 'Mot de passe'}<div style={{position:"relative",display:"flex",alignItems:"center"}}><input style={{paddingRight:52,width:"100%"}} type={showPassword ? "text" : "password"} required minLength={8} value={password} onChange={e => setPassword(e.target.value)} autoComplete={authMode === 'signup' || authMode === 'recovery' ? 'new-password' : 'current-password'} /><button type="button" aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"} onClick={()=>setShowPassword(v=>!v)} style={{position:"absolute",right:8,background:"transparent",border:0,padding:10,color:"#315744"}}>{showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}</button></div></label><button className="primary-btn full-btn" disabled={busy}>{busy ? 'Veuillez patienter…' : authMode === 'signup' ? 'Créer mon compte' : authMode === 'recovery' ? 'Enregistrer le nouveau mot de passe' : 'Connexion'}</button></form>{authMode !== 'recovery' && <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",marginTop:14}}>{authMode === "login" && <button type="button" className="text-btn" onClick={resetPassword} disabled={busy}>Mot de passe oublié ?</button>}<button type="button" className="text-btn auth-switch" onClick={() => {setAuthMode(authMode === 'signup' ? 'login' : 'signup');setShowPassword(false);}}>{authMode === 'signup' ? 'J’ai déjà un compte' : 'Créer un compte'}</button></div>}<p style={{fontSize:13,marginTop:14,color:"#66736b"}}>Besoin d’aide ? <a href="mailto:harenarakotomalala60@gmail.com?subject=Assistance%20HAIFY" style={{color:"#245b3b",fontWeight:700,textDecoration:"underline"}}>Contacter HAIFY par e-mail</a></p></div></div>}
  </div>;
}



function splitLessonContent(content) {
  const sections = String(content || "").split(/(?=^##\s)/m);
  const visible = [];
  let exercise = "";
  for (const section of sections) {
    const lines = section.split("\n");
    const heading = (lines[0] || "").replace(/^##\s*/, "").trim().toLowerCase();
    const body = lines.slice(1).join("\n").trim();
    if (heading.startsWith("exercice")) exercise = body;
    else if (!heading.startsWith("corrigé") && !heading.startsWith("correction") && !heading.startsWith("vérification des acquis") && section.trim()) visible.push(section.trim());
  }
  return { visible: visible.join("\n\n"), exercise };
}

function renderLessonText(content) {
  return String(content || "").split("\n").map((line, i) =>
    line.startsWith("## ") ? <h3 key={i}>{line.slice(3)}</h3> :
    line.startsWith("**") ? <p key={i}><strong>{line.replaceAll("**", "")}</strong></p> :
    line ? <p key={i}>{line}</p> : null
  );
}

function LessonExercise({domain, lesson, onNotice, onGraded}) {
  const [answer, setAnswer] = useState("");
  const [grade, setGrade] = useState(null);
  const [busy, setBusy] = useState(false);
  const parts = splitLessonContent(lesson?.content_md || "");
  const submit = async (e) => {
    e.preventDefault();
    if (!answer.trim() || busy) return;
    setBusy(true); setGrade(null);
    try {
      const {data: sessionData, error: sessionError} = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      const token = sessionData?.session?.access_token;
      if (!token) throw new Error("Reconnectez-vous pour faire corriger votre réponse.");
      const response = await fetch("/api/exercise-grade", {
        method: "POST",
        headers: {"Content-Type": "application/json", "Authorization": "Bearer " + token},
        body: JSON.stringify({domain_slug: domain.slug, lesson_id: lesson.id, answer})
      });
      const data = await response.json();
      if (!response.ok || data.error) throw new Error(data.error || "Correction impossible.");
      setGrade(data);onGraded?.();
    } catch (err) {
      onNotice("Correction IA impossible : " + err.message);
    } finally {
      setBusy(false);
    }
  };
  if (!parts.exercise) return <p className="certificate-hint">Cet exercice interactif n’est pas encore renseigné pour cette leçon.</p>;
  return <section style={{margin:"24px 0",padding:22,border:"1px solid #dce8df",borderRadius:18,background:"#f7fbf8"}}>
    <div className="eyebrow">À TOI DE JOUER</div>
    <h3>Exercice pratique</h3>
    <p style={{whiteSpace:"pre-wrap"}}>{parts.exercise}</p>
    <form onSubmit={submit}>
      <label style={{display:"block",fontWeight:700,margin:"14px 0 8px"}}>Ta réponse</label>
      <textarea required minLength={2} maxLength={6000} rows={6} value={answer}
        onChange={e=>{setAnswer(e.target.value);setGrade(null);}}
        placeholder="Écris ta réponse ici avec tes propres mots…"
        style={{width:"100%",padding:14,border:"1px solid #cbd9ce",borderRadius:12,font:"inherit",resize:"vertical",boxSizing:"border-box"}} />
      <button className="primary-btn" disabled={busy || !answer.trim()} style={{marginTop:12}}>
        {busy ? "L’IA corrige ta réponse…" : "Soumettre à la correction IA"}
      </button>
    </form>
    {grade && <div style={{marginTop:18,padding:18,borderRadius:14,background:"#fff",border:"1px solid #dce8df"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
        <h3 style={{margin:0}}>Résultat de la correction IA</h3>
        <strong style={{fontSize:24,color:"#245b3b"}}>{grade.score}/100</strong>
      </div>
      <p><strong>{grade.verdict}</strong></p>
      <p style={{whiteSpace:"pre-wrap"}}>{grade.feedback}</p>
      {grade.strengths?.length > 0 && <><strong>Points réussis</strong><ul>{grade.strengths.map((v,i)=><li key={i}>{v}</li>)}</ul></>}
      {grade.improvements?.length > 0 && <><strong>À améliorer</strong><ul>{grade.improvements.map((v,i)=><li key={i}>{v}</li>)}</ul></>}
      <details style={{marginTop:12}}><summary style={{cursor:"pointer",fontWeight:700}}>Voir une réponse ou démarche possible</summary><p style={{whiteSpace:"pre-wrap"}}>{grade.model_answer}</p></details>
    </div>}
  </section>;
}

function CourseWorkspace({domain,user,currentMonth=0,isEnrolled=false,isAdmin=false,onNotice,onLogin}) {
  const [lessons,setLessons]=useState([]);
  const [assessments,setAssessments]=useState([]);
  const [completed,setCompleted]=useState([]);
  const [selected,setSelected]=useState(null);
  const [messages,setMessages]=useState([]);
  const [question,setQuestion]=useState('');
  const [busy,setBusy]=useState(false);
  const [exam,setExam]=useState(null);
  const [answers,setAnswers]=useState([]);
  const [grade,setGrade]=useState(null);
  const [remaining,setRemaining]=useState(30);
  const [exerciseCompleted,setExerciseCompleted]=useState(false);
  const lessonParts=splitLessonContent(selected?.content_md || '');
  useEffect(()=>{
    if(!domain||!user||!supabase)return;
    let cancelled=false;
    (async()=>{
      const [l,p,a]=await Promise.all([
        supabase.from('lessons').select('id,title,summary,content_md,position').eq('domain_slug',domain.slug).eq('published',true).order('position'),
        supabase.from('lesson_progress').select('lesson_id').eq('user_id',user.id),
        supabase.from('assessments').select('id,title,kind,month_number,questions').eq('domain_slug',domain.slug).eq('published',true).order('month_number')
      ]);
      if(cancelled)return;
      if(l.error)onNotice('Accès aux cours refusé : '+l.error.message+'. La migration SQL et une inscription active sont nécessaires.');
      else setLessons(l.data||[]);
      if(p.data)setCompleted(p.data.map(x=>x.lesson_id));
      if(a.error)onNotice('Évaluations indisponibles : '+a.error.message);else setAssessments(a.data||[]);
    })();
    return()=>{cancelled=true;};
  },[domain,user]);
  const markDone=async()=>{
    const {error}=await supabase.from('lesson_progress').upsert({user_id:user.id,lesson_id:selected.id},{onConflict:'user_id,lesson_id',ignoreDuplicates:true});
    if(error)onNotice(error.message);else setCompleted(prev=>prev.includes(selected.id)?prev:[...prev,selected.id]);
  };
  const ask=async(e)=>{
    e.preventDefault();if(!question.trim()||busy||!selected)return;
    const q=question.trim();const prev=messages;
    setMessages([...prev,{role:'user',content:q}]);setQuestion('');setBusy(true);
    try{
      const {data:sessionData,error:sessionError}=await supabase.auth.getSession();
      if(sessionError)throw sessionError;
      const accessToken=sessionData?.session?.access_token;
      if(!accessToken)throw new Error('Reconnectez-vous pour utiliser le tuteur IA.');
      const response=await fetch('/api/tutor',{
        method:'POST',
        headers:{'Content-Type':'application/json','Authorization':`Bearer ${accessToken}`},
        body:JSON.stringify({domain_slug:domain.slug,lesson_id:selected.id,message:q,history:prev.slice(-8)})
      });
      const data=await response.json();
      if(!response.ok||data.error)throw new Error(data.error||'Le tuteur est indisponible.');
      setMessages(x=>[...x,{role:'assistant',content:data.answer}]);if(typeof data.remaining==='number')setRemaining(data.remaining);
    }catch(err){setMessages(x=>[...x,{role:'assistant',content:'Le tuteur est indisponible : '+err.message}]);}
    finally{setBusy(false);}
  };
  const submitExam=async(e)=>{
    e.preventDefault();if(answers.some(x=>!x.trim())){onNotice('Répondez à toutes les questions.');return;}
    setBusy(true);
    try{
      const payload=answers.map((answer,i)=>({question:exam.questions[i].question,answer}));
      const {data,error}=await supabase.functions.invoke('haify-tutor',{body:{action:'grade_assessment',assessment_id:exam.id,answers:payload}});
      if(error)throw error;if(data.error)throw new Error(data.error);setGrade(data);if(typeof data.remaining==='number')setRemaining(data.remaining);
    }catch(err){onNotice('Correction impossible : '+err.message);}
    finally{setBusy(false);}
  };
  if(!user)return <div className="course-locked"><LockKeyhole/><h2>Connexion requise</h2><button className="primary-btn" onClick={onLogin}>Se connecter</button></div>;
  if(!lessons.length)return <div className="course-locked"><LockKeyhole/><h2>{isAdmin?'Chargement du parcours administrateur':'Parcours verrouillé'}</h2><p>{isAdmin?'Le contenu du cours est en cours de chargement.':isEnrolled?`Votre dernier mois payé est le mois ${currentMonth}/6. Les leçons correspondantes seront affichées dès que le paiement sera confirmé.`:'Un paiement confirmé de 3 $ est nécessaire pour débloquer les leçons du premier mois de ce domaine.'}</p></div>;
  if(exam)return <section className="exam-panel"><button className="text-btn" onClick={()=>{setExam(null);setGrade(null);}}>Retour au parcours</button><h2>{exam.title}</h2>{!grade?<form className="exam-form" onSubmit={submitExam}>{exam.questions.map((q,i)=><label className="exam-question" key={i}><strong>{i+1}. {q.question}</strong><textarea required rows={3} value={answers[i]||''} onChange={e=>setAnswers(v=>v.map((x,j)=>i===j?e.target.value:x))} placeholder="Votre réponse…"/></label>)}<button className="primary-btn" disabled={busy}>{busy?'Correction…':'Envoyer ma copie pour correction'}</button></form>:<div className="exam-result">{grade.status==='pending_review'?<><h3>Copie transmise à l’équipe pédagogique</h3><p>{grade.overall_feedback}</p><p className="certificate-hint">Votre note n’est pas encore disponible. Elle sera affichée ici après correction par un administrateur HAIFY.</p></>:<><h3>{Math.round(grade.score)} / 100 — {grade.passed?'Réussi':'À retravailler'}</h3><p>{grade.overall_feedback}</p>{(grade.corrections||[]).map((c,i)=><div className="exam-correction" key={i}><strong>{c.question}</strong><p>{c.feedback}</p><small>{c.expected_answer}</small></div>)}</>}</div>}</section>;
  return <div className="course-layout"><aside className="course-sidebar"><div className="course-progress"><strong>{completed.length} / {lessons.length}</strong><span>leçons terminées</span><div className="progress-line"><i style={{width:(completed.length/lessons.length*100)+'%'}}/></div></div>{[1,2,3,4,5,6].map(m=><div className="course-month" key={m}><h3>Mois {m}</h3>{lessons.filter(l=>l.position>=([1,4,7,10,13,15][m-1])&&l.position<=([3,6,9,12,14,16][m-1])).map(l=><button key={l.id} className={selected?.id===l.id?'lesson-nav selected':'lesson-nav'} onClick={()=>{setSelected(l);setMessages([]);setExerciseCompleted(false);}}><span>{completed.includes(l.id)?'✓':l.position+'.'}</span>{l.title}</button>)}</div>)}<div className="course-exams"><h3>Évaluations</h3>{assessments.map(a=><button key={a.id} onClick={()=>{setExam(a);setAnswers(a.questions.map(()=>''));setGrade(null);setSelected(null);}}>{a.kind==='final'?'Examen final':'Mois '+a.month_number}</button>)}</div></aside><section className="lesson-workspace">{!selected?<div className="lesson-empty"><BookOpen size={34}/><h2>Choisissez une leçon</h2><p>Votre cours et les exercices apparaîtront ici.</p></div>:<><div className="lesson-heading"><div className="eyebrow">LEÇON {selected.position} / 16</div><h2>{selected.title}</h2><p>{selected.summary}</p></div><article className="lesson-content">{renderLessonText(splitLessonContent(selected.content_md).visible)}</article><LessonExercise key={selected.id} domain={domain} lesson={selected} onNotice={onNotice} onGraded={()=>setExerciseCompleted(true)}/><button className="primary-btn" onClick={markDone} disabled={completed.includes(selected.id)||(Boolean(lessonParts.exercise)&&!exerciseCompleted)}>{completed.includes(selected.id)?'Leçon terminée ✓':(lessonParts.exercise&&!exerciseCompleted?'Soumettre l’exercice pour terminer la leçon':'Marquer comme terminée')}</button><section className="tutor-panel"><div className="tutor-title"><Bot/><div><h3>Tuteur IA HAIFY</h3><p>{isAdmin?'Accès administrateur · demandes illimitées':`${remaining} demandes restantes aujourd’hui`}</p></div></div><div className="chat-history">{messages.length===0?<p>Demandez une autre explication ou de l’aide sur l’exercice.</p>:messages.map((m,i)=><div className={'chat-message '+m.role} key={i}><strong>{m.role==='assistant'?'HAIFY IA':'Vous'}</strong><p>{m.content}</p></div>)}{busy&&<p>Le tuteur prépare sa réponse…</p>}</div><form className="tutor-input" onSubmit={ask}><input value={question} onChange={e=>setQuestion(e.target.value)} maxLength={2000} placeholder="Posez une question…" disabled={busy}/><button className="primary-btn" disabled={busy||!question.trim()}><Send size={16}/></button></form></section></>}</section></div>;
}

function DomainCard({ domain, onClick }) {
  return <button className="domain-card" onClick={onClick}><div className={'domain-icon '+domain.color}>{domain.icon}</div><div className="domain-category">{domain.category}</div><h3>{domain.name}</h3><p>{domain.description}</p><div className="domain-card-bottom"><span>Parcours de 6 mois</span><span className="round-arrow"><ArrowRight size={17}/></span></div></button>;
}

export default App;
