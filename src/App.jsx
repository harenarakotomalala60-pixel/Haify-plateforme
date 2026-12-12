import { useState } from 'react';
import { BookOpen, GraduationCap, LayoutDashboard, Menu, X, ArrowRight, CheckCircle2, Globe2, BrainCircuit, Clock3, Sparkles } from 'lucide-react';

const domains = [
  { id: 1, name: 'Informatique', category: 'TECHNOLOGIE', description: 'Maîtrisez les bases du numérique, de la programmation et des outils informatiques.', icon: '⌘', color: 'mint', lessons: '16 leçons' },
  { id: 2, name: 'Mathématiques', category: 'SCIENCES', description: 'Développez votre logique, votre raisonnement et vos capacités de résolution.', icon: '∑', color: 'sand', lessons: '16 leçons' },
  { id: 3, name: 'Entrepreneuriat', category: 'BUSINESS', description: 'Apprenez à structurer une idée, gérer un projet et comprendre une entreprise.', icon: '↗', color: 'peach', lessons: '16 leçons' },
  { id: 4, name: 'Langues', category: 'COMMUNICATION', description: 'Progressez en expression, compréhension et communication.', icon: '文', color: 'lavender', lessons: '16 leçons' },
  { id: 5, name: 'Sciences', category: 'CONNAISSANCES', description: 'Explorez les principes scientifiques et leur application dans la vie réelle.', icon: '⚛', color: 'blue', lessons: '16 leçons' },
  { id: 6, name: 'Développement personnel', category: 'AUTONOMIE', description: 'Renforcez votre méthode de travail, votre responsabilité et votre autonomie.', icon: '✳', color: 'rose', lessons: '16 leçons' }
];

function App() {
  const [active, setActive] = useState('Accueil');
  const [selected, setSelected] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const go = (page) => { setActive(page); setMobileOpen(false); setSelected(null); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const enroll = (domain) => { setNotice(domain ? domain + ' ajouté à votre liste de formations (démonstration).' : 'La création de compte sera bientôt disponible.'); setSelected(null); };

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={(e) => {e.preventDefault(); go('Accueil')}}><span className="brand-mark">H</span><span>HAIFY<span className="brand-dot">.</span><small>APPRENDRE AUTREMENT</small></span></a>
      <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Ouvrir le menu">{mobileOpen ? <X/> : <Menu/>}</button>
      <nav className={mobileOpen ? 'nav open' : 'nav'}>
        {['Accueil','Formations','À propos'].map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => go(item)}>{item}</button>)}
        <button className="nav-login" onClick={() => setNotice('L’espace membre et la connexion seront ajoutés dans une prochaine version.')}>Se connecter</button>
        <button className="nav-cta" onClick={() => go('Formations')}>Découvrir les cours <ArrowRight size={16}/></button>
      </nav>
    </header>

    {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Fermer">×</button></div>}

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

      <section className="stats-strip"><div><strong>06</strong><span>mois par parcours</span></div><div><strong>16</strong><span>leçons par domaine*</span></div><div><strong>03 $</strong><span>par domaine / mois</span></div><p>*Structure initiale indicative, contenu pédagogique à développer.</p></section>

      <section className="section domains-section">
        <div className="section-heading"><div><div className="eyebrow">CHOISISSEZ VOTRE CHEMIN</div><h2>Explorez nos domaines.</h2></div><button className="text-btn" onClick={() => go('Formations')}>Toutes les formations <ArrowRight size={16}/></button></div>
        <div className="domain-grid">{domains.slice(0,3).map(d => <DomainCard key={d.id} domain={d} onClick={() => setSelected(d)}/>)}</div>
      </section>
      <section className="quote-band"><span className="quote-mark">“</span><p>Le but de l’éducation n’est pas seulement de transmettre un savoir, mais de donner à chacun les moyens de penser et d’agir par lui-même.</p><span className="quote-credit">L’ESPRIT HAIFY</span></section>
      <section className="bottom-cta"><div><div className="eyebrow">VOTRE PROCHAINE ÉTAPE COMMENCE ICI</div><h2>Le savoir ouvre des possibilités.</h2><p>Choisissez un domaine et commencez à construire vos compétences.</p></div><button className="primary-btn" onClick={() => go('Formations')}>Voir les formations <ArrowRight size={17}/></button></section>
    </main>}

    {active === 'Formations' && <main className="page-main"><div className="page-intro"><div className="eyebrow">LES PARCOURS HAIFY</div><h1>Choisissez votre <em>domaine.</em></h1><p>Chaque parcours est conçu sur six mois, avec des leçons, des exercices et une évaluation finale.</p></div><div className="domain-grid all-domains">{domains.map(d => <DomainCard key={d.id} domain={d} onClick={() => setSelected(d)}/>)}</div><div className="pricing-note"><strong>3 $ / mois / domaine</strong><span>La tarification est affichée à titre de présentation. Le paiement en ligne n’est pas encore activé.</span></div></main>}

    {active === 'À propos' && <main className="page-main about-page"><div className="eyebrow">NOTRE VISION</div><h1>Devenir <em>autonome</em> par le savoir.</h1><p className="about-lead">HAIFY est un projet éducatif qui veut rendre l’apprentissage plus accessible, plus clair et plus utile au quotidien.</p><div className="about-values"><div><BrainCircuit/><h3>Comprendre</h3><p>Construire des connaissances solides plutôt que mémoriser sans comprendre.</p></div><div><BookOpen/><h3>Pratiquer</h3><p>Apprendre en faisant, grâce aux exercices et aux mises en situation.</p></div><div><GraduationCap/><h3>Progresser</h3><p>Avancer étape par étape et mesurer les acquis à la fin du parcours.</p></div></div></main>}

    <footer className="footer"><div className="footer-brand"><span className="brand-mark">H</span><span>HAIFY<span className="brand-dot">.</span></span></div><p>Apprendre autrement. Construire demain.</p><div className="footer-meta"><span>© 2026 HAIFY</span><span><Globe2 size={14}/> Français</span><span><Clock3 size={14}/> Parcours de 6 mois</span></div></footer>

    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="domain-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X/></button><div className={'domain-icon '+selected.color}>{selected.icon}</div><div className="eyebrow">{selected.category}</div><h2>{selected.name}</h2><p>{selected.description}</p><ul><li><CheckCircle2/> Parcours de 6 mois</li><li><CheckCircle2/> Leçons et supports pédagogiques</li><li><CheckCircle2/> Exercices et évaluation finale</li></ul><div className="modal-price"><strong>3 $ <small>/ mois</small></strong><span>par domaine</span></div><button className="primary-btn full-btn" onClick={() => enroll(selected.name)}>Choisir ce domaine <ArrowRight size={17}/></button><small className="demo-disclaimer">Inscription et paiement non activés dans cette version de démonstration.</small></div></div>}
  </div>;
}

function DomainCard({ domain, onClick }) {
  return <button className="domain-card" onClick={onClick}><div className={'domain-icon '+domain.color}>{domain.icon}</div><div className="domain-category">{domain.category}</div><h3>{domain.name}</h3><p>{domain.description}</p><div className="domain-card-bottom"><span>{domain.lessons}</span><span className="round-arrow"><ArrowRight size={17}/></span></div></button>;
}

export default App;