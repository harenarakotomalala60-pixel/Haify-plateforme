import { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Menu, X, ArrowRight, CheckCircle2, Globe2, BrainCircuit, Clock3, Sparkles, LogOut, UserCircle2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from './lib/supabase';

const initialDomains = [
  { slug: 'informatique', name: 'Informatique', category: 'TECHNOLOGIE', description: 'Maîtrisez les bases du numérique, de la programmation et des outils informatiques.', icon: '⌘', color: 'mint' },
  { slug: 'mathematiques', name: 'Mathématiques', category: 'SCIENCES', description: 'Développez votre logique, votre raisonnement et vos capacités de résolution.', icon: '∑', color: 'sand' },
  { slug: 'entrepreneuriat', name: 'Entrepreneuriat', category: 'BUSINESS', description: 'Apprenez à structurer une idée, gérer un projet et comprendre une entreprise.', icon: '↗', color: 'peach' },
  { slug: 'langues', name: 'Langues', category: 'COMMUNICATION', description: 'Progressez en expression, compréhension et communication.', icon: '文', color: 'lavender' },
  { slug: 'sciences', name: 'Sciences', category: 'CONNAISSANCES', description: 'Explorez les principes scientifiques et leur application dans la vie réelle.', icon: '⚛', color: 'blue' },
  { slug: 'developpement-personnel', name: 'Développement personnel', category: 'AUTONOMIE', description: 'Renforcez votre méthode de travail, votre responsabilité et votre autonomie.', icon: '✳', color: 'rose' }
];

function App() {
  const [active, setActive] = useState('Accueil');
  const [selected, setSelected] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [user, setUser] = useState(null);
  const [domains, setDomains] = useState(initialDomains);
  const [enrollments, setEnrollments] = useState([]);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setNotice(error.message);
      setUser(data?.session?.user ?? null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    supabase.from('domains').select('slug,title,category,description,icon,color').order('title')
      .then(({ data, error }) => {
        if (data?.length) setDomains(data.map(d => ({ slug: d.slug, name: d.title, category: d.category, description: d.description, icon: d.icon, color: d.color })));
        if (error) console.error('Chargement des domaines:', error.message);
      });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !user) { setEnrollments([]); return; }
    supabase.from('enrollments').select('id,domain_slug,status,created_at').order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) setNotice('Impossible de charger vos inscriptions : ' + error.message);
        else setEnrollments(data || []);
      });
  }, [user]);

  const go = (page) => { setActive(page); setMobileOpen(false); setSelected(null); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const openAuth = (mode = 'login') => { setAuthMode(mode); setAuthOpen(true); setSelected(null); };
  const submitAuth = async (event) => {
    event.preventDefault();
    if (!supabase) { setNotice('La connexion Supabase n’est pas configurée.'); return; }
    setBusy(true);
    try {
      if (authMode === 'signup') {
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
      setNotice(error.message || 'Une erreur est survenue.');
    } finally { setBusy(false); }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) setNotice(error.message);
    else { setNotice('Vous êtes déconnecté.'); go('Accueil'); }
  };

  const enroll = async (domain) => {
    if (!user) { openAuth('signup'); setNotice('Créez un compte ou connectez-vous pour demander une inscription.'); return; }
    const existing = enrollments.find(e => e.domain_slug === domain.slug);
    if (existing) {
      setNotice(existing.status === 'active' ? 'Vous êtes déjà inscrit à ce domaine.' : 'Votre demande existe déjà. Le paiement de 3 $/mois n’est pas encore activé.');
      setSelected(null);
      return;
    }
    const { error } = await supabase.from('enrollments').insert({ user_id: user.id, domain_slug: domain.slug, status: 'pending_payment' });
    if (error) setNotice('Inscription non enregistrée : ' + error.message);
    else {
      setEnrollments(prev => [{ domain_slug: domain.slug, status: 'pending_payment' }, ...prev]);
      setNotice('Demande enregistrée. Votre place sera activée après la mise en place du paiement.');
    }
    setSelected(null);
  };

  const statusLabel = (status) => status === 'active' ? 'Actif' : status === 'pending_payment' ? 'En attente de paiement' : status === 'cancelled' ? 'Annulé' : 'Expiré';

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={(e) => {e.preventDefault(); go('Accueil')}}><span className="brand-mark">H</span><span>HAIFY<span className="brand-dot">.</span><small>APPRENDRE AUTREMENT</small></span></a>
      <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Ouvrir le menu">{mobileOpen ? <X/> : <Menu/>}</button>
      <nav className={mobileOpen ? 'nav open' : 'nav'}>
        {['Accueil','Formations','À propos'].map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => go(item)}>{item}</button>)}
        {user ? <><button className="nav-login" onClick={() => go('Mon espace')}><UserCircle2 size={15}/> Mon espace</button><button className="nav-login" onClick={signOut}><LogOut size={15}/> Déconnexion</button></> : <button className="nav-login" onClick={() => openAuth('login')}>Se connecter</button>}
        <button className="nav-cta" onClick={() => go('Formations')}>Découvrir les cours <ArrowRight size={16}/></button>
      </nav>
    </header>

    {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Fermer">×</button></div>}
    {!isSupabaseConfigured && <div className="setup-warning">La connexion à la base de données n’est pas configurée.</div>}

    {active === 'Accueil' && <main>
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
      <section className="stats-strip"><div><strong>06</strong><span>mois par parcours</span></div><div><strong>06</strong><span>domaines disponibles</span></div><div><strong>03 $</strong><span>par domaine / mois</span></div><p>Les contenus pédagogiques seront publiés progressivement.</p></section>
      <section className="section domains-section">
        <div className="section-heading"><div><div className="eyebrow">CHOISISSEZ VOTRE CHEMIN</div><h2>Explorez nos domaines.</h2></div><button className="text-btn" onClick={() => go('Formations')}>Toutes les formations <ArrowRight size={16}/></button></div>
        <div className="domain-grid">{domains.slice(0,3).map(d => <DomainCard key={d.slug} domain={d} onClick={() => setSelected(d)}/>)}</div>
      </section>
      <section className="quote-band"><span className="quote-mark">“</span><p>Le but de l’éducation n’est pas seulement de transmettre un savoir, mais de donner à chacun les moyens de penser et d’agir par lui-même.</p><span className="quote-credit">L’ESPRIT HAIFY</span></section>
      <section className="bottom-cta"><div><div className="eyebrow">VOTRE PROCHAINE ÉTAPE COMMENCE ICI</div><h2>Le savoir ouvre des possibilités.</h2><p>Choisissez un domaine et commencez à construire vos compétences.</p></div><button className="primary-btn" onClick={() => go('Formations')}>Voir les formations <ArrowRight size={17}/></button></section>
    </main>}

    {active === 'Formations' && <main className="page-main"><div className="page-intro"><div className="eyebrow">LES PARCOURS HAIFY</div><h1>Choisissez votre <em>domaine.</em></h1><p>Chaque parcours est conçu sur six mois. Les cours seront accessibles après publication et activation de l’inscription.</p></div><div className="domain-grid all-domains">{domains.map(d => <DomainCard key={d.slug} domain={d} onClick={() => setSelected(d)}/>)}</div><div className="pricing-note"><strong>3 $ / mois / domaine</strong><span>Le paiement en ligne n’est pas encore activé. Aucune somme ne sera prélevée sur ce site actuellement.</span></div></main>}

    {active === 'À propos' && <main className="page-main about-page"><div className="eyebrow">NOTRE VISION</div><h1>Devenir <em>autonome</em> par le savoir.</h1><p className="about-lead">HAIFY est un projet éducatif qui veut rendre l’apprentissage plus accessible, plus clair et plus utile au quotidien.</p><div className="about-values"><div><BrainCircuit/><h3>Comprendre</h3><p>Construire des connaissances solides plutôt que mémoriser sans comprendre.</p></div><div><BookOpen/><h3>Pratiquer</h3><p>Apprendre en faisant, grâce aux exercices et aux mises en situation.</p></div><div><GraduationCap/><h3>Progresser</h3><p>Avancer étape par étape et mesurer les acquis à la fin du parcours.</p></div></div></main>}

    {active === 'Mon espace' && <main className="page-main account-page"><div className="page-intro"><div className="eyebrow">ESPACE PERSONNEL</div><h1>Bienvenue <em>{user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'sur HAIFY'}.</em></h1><p>{user?.email}</p></div><h2>Mes inscriptions</h2>{enrollments.length ? <div className="enrollment-list">{enrollments.map(item => { const domain = domains.find(d => d.slug === item.domain_slug); return <div className="enrollment-item" key={item.id || item.domain_slug}><strong>{domain?.name || item.domain_slug}</strong><span>{statusLabel(item.status)}</span></div>; })}</div> : <p className="empty-state">Vous n’avez pas encore demandé d’inscription. Explorez les domaines pour commencer.</p>}<button className="primary-btn" onClick={() => go('Formations')}>Explorer les domaines <ArrowRight size={17}/></button></main>}

    <footer className="footer"><div className="footer-brand"><span className="brand-mark">H</span><span>HAIFY<span className="brand-dot">.</span></span></div><p>Apprendre autrement. Construire demain.</p><div className="footer-meta"><span>© 2026 HAIFY</span><span><Globe2 size={14}/> Français</span><span><Clock3 size={14}/> Parcours de 6 mois</span></div></footer>

    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="domain-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X/></button><div className={'domain-icon '+selected.color}>{selected.icon}</div><div className="eyebrow">{selected.category}</div><h2>{selected.name}</h2><p>{selected.description}</p><ul><li><CheckCircle2/> Parcours de 6 mois</li><li><CheckCircle2/> Cours et exercices publiés progressivement</li><li><CheckCircle2/> Suivi personnel des inscriptions</li></ul><div className="modal-price"><strong>3 $ <small>/ mois</small></strong><span>par domaine</span></div><button className="primary-btn full-btn" onClick={() => enroll(selected)}>Demander l’inscription <ArrowRight size={17}/></button><small className="demo-disclaimer">L’inscription reste en attente tant que le paiement n’est pas activé.</small></div></div>}

    {authOpen && <div className="modal-backdrop" onClick={() => !busy && setAuthOpen(false)}><div className="domain-modal auth-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setAuthOpen(false)} disabled={busy}><X/></button><div className="eyebrow">ESPACE MEMBRE HAIFY</div><h2>{authMode === 'signup' ? 'Créer un compte' : 'Se connecter'}</h2><p>{authMode === 'signup' ? 'Créez votre compte pour enregistrer vos inscriptions.' : 'Retrouvez vos inscriptions et votre parcours.'}</p><form onSubmit={submitAuth} className="auth-form">{authMode === 'signup' && <label>Nom complet<input required value={fullName} onChange={e => setFullName(e.target.value)} autoComplete="name" /></label>}<label>Adresse e-mail<input type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" /></label><label>Mot de passe<input type="password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'} /></label><button className="primary-btn full-btn" disabled={busy}>{busy ? 'Veuillez patienter…' : authMode === 'signup' ? 'Créer mon compte' : 'Connexion'}</button></form><button className="text-btn auth-switch" onClick={() => setAuthMode(authMode === 'signup' ? 'login' : 'signup')}>{authMode === 'signup' ? 'J’ai déjà un compte' : 'Créer un compte'}</button></div></div>}
  </div>;
}

function DomainCard({ domain, onClick }) {
  return <button className="domain-card" onClick={onClick}><div className={'domain-icon '+domain.color}>{domain.icon}</div><div className="domain-category">{domain.category}</div><h3>{domain.name}</h3><p>{domain.description}</p><div className="domain-card-bottom"><span>Parcours de 6 mois</span><span className="round-arrow"><ArrowRight size={17}/></span></div></button>;
}

export default App;
