import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class AppGuard extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error('HAIFY render error:', error, info?.componentStack);
  }
  componentDidMount() {
    this.handleError = (event) => this.setState({ error: event.error || new Error(event.message || 'Erreur JavaScript') });
    this.handleRejection = (event) => this.setState({ error: event.reason instanceof Error ? event.reason : new Error(String(event.reason || 'Erreur asynchrone')) });
    window.addEventListener('error', this.handleError);
    window.addEventListener('unhandledrejection', this.handleRejection);
  }
  componentWillUnmount() {
    window.removeEventListener('error', this.handleError);
    window.removeEventListener('unhandledrejection', this.handleRejection);
  }
  render() {
    if (this.state.error) {
      return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:'28px',background:'#fbfaf7',color:'#1d2924',fontFamily:'Arial,sans-serif'}}>
        <section style={{maxWidth:560,width:'100%',padding:28,background:'#fff',border:'1px solid #e6e8df',borderRadius:12}}>
          <div style={{fontSize:13,fontWeight:700,letterSpacing:3,color:'#315745'}}>HAIFY</div>
          <h1 style={{fontSize:26,margin:'18px 0 8px'}}>Un problème technique est survenu.</h1>
          <p style={{color:'#66736b',lineHeight:1.6}}>L’application a détecté une erreur au démarrage. Rechargez la page. Si le problème continue, transmettez ce message au support HAIFY.</p>
          <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',padding:14,background:'#f4f3ee',borderRadius:8,fontSize:12,color:'#8b3d2e'}}>{this.state.error?.message || 'Erreur inconnue'}</pre>
          <button onClick={() => window.location.reload()} style={{border:0,borderRadius:6,padding:'13px 18px',background:'#1e3b30',color:'#fff',fontWeight:700}}>Recharger HAIFY</button>
        </section>
      </main>;
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><AppGuard><App /></AppGuard></React.StrictMode>
);
