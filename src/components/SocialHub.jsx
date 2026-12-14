import React,{useEffect,useState} from 'react';
import {supabase} from '../lib/supabase';
import {House,Users,MessageCircle,Clapperboard,Bell,Store,Search,Plus,Image as ImageIcon,Send,MoreHorizontal,Heart,MessageSquare,Share2,UserPlus,X} from 'lucide-react';

export default function SocialHub({user,onNotice,onOpenMessages}) {
 const [tab,setTab]=useState('Fil');
 const [posts,setPosts]=useState([]);
 const [stories,setStories]=useState([]);
 const [draft,setDraft]=useState('');
 const [storyDraft,setStoryDraft]=useState('');
 const [showStory,setShowStory]=useState(false);
 const [busy,setBusy]=useState(false);
 const [query,setQuery]=useState('');
 const [people,setPeople]=useState([]);
 const [requests,setRequests]=useState([]);
 const name=user?.user_metadata?.full_name||user?.email?.split('@')[0]||'Membre HAIFY';
 const avatar=user?.user_metadata?.avatar_url||'';
 const initials=name.split(/[\\s._-]+/).filter(Boolean).slice(0,2).map(x=>x[0]?.toUpperCase()).join('')||'H';
 const load=async()=>{
  const [{data:p,error:pe},{data:s,error:se},{data:r}]=await Promise.all([
   supabase.from('haify_posts').select('*').order('created_at',{ascending:false}).limit(60),
   supabase.from('haify_stories').select('*').gt('expires_at',new Date().toISOString()).order('created_at',{ascending:false}).limit(30),
   supabase.from('haify_friend_requests').select('*').eq('receiver_id',user.id).eq('status','pending')
  ]);
  if(pe) onNotice('Fil d’actualité : '+pe.message); else setPosts(p||[]);
  if(se) onNotice('Stories : '+se.message); else setStories(s||[]);
  setRequests(r||[]);
 };
 useEffect(()=>{if(user?.id)load();},[user?.id]);
 const publish=async e=>{
  e.preventDefault();if(!draft.trim()||busy)return;setBusy(true);
  const {error}=await supabase.from('haify_posts').insert({author_id:user.id,author_name:name,author_avatar:avatar||null,body:draft.trim()});
  if(error)onNotice('Publication impossible : '+error.message);else{setDraft('');await load();onNotice('Votre publication est en ligne.');}
  setBusy(false);
 };
 const publishStory=async e=>{
  e.preventDefault();if(!storyDraft.trim())return;
  const {error}=await supabase.from('haify_stories').insert({author_id:user.id,author_name:name,author_avatar:avatar||null,body:storyDraft.trim()});
  if(error)onNotice('Story impossible : '+error.message);else{setStoryDraft('');setShowStory(false);await load();onNotice('Votre story est publiée pour 24 heures.');}
 };
 const searchPeople=async e=>{
  e?.preventDefault();if(!query.trim())return;
  const {data,error}=await supabase.from('profiles').select('id,full_name').ilike('full_name','%'+query.trim()+'%').neq('id',user.id).limit(20);
  if(error)onNotice('Recherche : '+error.message);else setPeople(data||[]);
 };
 const sendRequest=async id=>{
  const {error}=await supabase.from('haify_friend_requests').insert({sender_id:user.id,receiver_id:id});
  if(error)onNotice(error.code==='23505'?'Demande déjà envoyée.':error.message);else onNotice('Demande d’amitié envoyée.');
 };
 const respond=async(id,status)=>{
  const {error}=await supabase.from('haify_friend_requests').update({status}).eq('id',id);
  if(error)onNotice(error.message);else{onNotice(status==='accepted'?'Demande acceptée.':'Demande refusée.');await load();}
 };
 const nav=[['Fil',House],['Amis',Users],['Messages',MessageCircle],['Vidéos',Clapperboard],['Notifications',Bell],['Marketplace',Store]];
 return <main className="social-shell">
  <div className="social-toolbar"><div className="social-brand">HAIFY<span>.</span></div><form className="social-search" onSubmit={searchPeople}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher sur HAIFY…"/></form><div className="social-shortcuts"><button onClick={()=>setShowStory(true)} aria-label="Créer"><Plus/></button><button onClick={()=>setTab('Amis')} aria-label="Amis"><Users/></button><button onClick={onOpenMessages} aria-label="Messages"><MessageCircle/></button></div></div>
  <nav className="social-tabs">{nav.map(([label,Icon])=><button key={label} className={tab===label?'selected':''} onClick={()=>label==='Messages'?onOpenMessages():setTab(label)}><Icon size={21}/><span>{label}</span>{label==='Notifications'&&requests.length>0&&<i>{requests.length}</i>}</button>)}</nav>
  {tab==='Fil'&&<div className="social-layout"><section className="social-feed">
   <form className="social-composer" onSubmit={publish}><div className="social-avatar">{avatar?<img src={avatar} alt=""/>:initials}</div><input value={draft} onChange={e=>setDraft(e.target.value)} maxLength={5000} placeholder="À quoi pensez-vous ?"/><button disabled={busy||!draft.trim()}><Send size={17}/> Publier</button><button type="button" className="story-add" onClick={()=>setShowStory(true)}><ImageIcon size={18}/> Story</button></form>
   <div className="social-stories"><button className="story-card own-story" onClick={()=>setShowStory(true)}><div className="story-cover"><span className="social-avatar">{avatar?<img src={avatar} alt=""/>:initials}</span><b>+</b></div><strong>Créer une story</strong></button>{stories.map(s=><article className="story-card" key={s.id}><div className="story-cover story-cover-text"><span className="story-ring">{s.author_avatar?<img src={s.author_avatar} alt=""/>:(s.author_name||'H').slice(0,1)}</span><p>{s.body}</p></div><strong>{s.author_name}</strong></article>)}</div>
   {posts.length?posts.map(p=><article className="social-post" key={p.id}><header><div className="social-avatar">{p.author_avatar?<img src={p.author_avatar} alt=""/>:(p.author_name||'H').slice(0,1)}</div><div><strong>{p.author_name}</strong><small>{new Date(p.created_at).toLocaleString('fr-FR')}</small></div><button className="post-more" aria-label="Plus"><MoreHorizontal/></button></header><p className="post-body">{p.body}</p><footer><button><Heart size={17}/> J’aime</button><button><MessageSquare size={17}/> Commenter</button><button><Share2 size={17}/> Partager</button></footer></article>):<div className="social-empty"><h3>Bienvenue dans le fil HAIFY</h3><p>Les publications de la communauté apparaîtront ici. Partagez votre première idée !</p></div>}
  </section><aside className="social-side"><section><h3>Demandes d’amitié</h3>{requests.length?requests.map(r=><div className="friend-request" key={r.id}><span>Nouvelle demande</span><div><button onClick={()=>respond(r.id,'accepted')}>Accepter</button><button onClick={()=>respond(r.id,'declined')}>Refuser</button></div></div>):<p>Aucune demande pour le moment.</p>}</section><section><h3>Votre espace d’apprentissage</h3><p>Retrouvez vos cours, vos groupes d’étude et vos outils pédagogiques.</p><button onClick={()=>window.dispatchEvent(new CustomEvent('haify-open-account'))}>Mon espace HAIFY →</button></section></aside></div>}
  {tab==='Amis'&&<section className="social-directory"><h2>Retrouver des amis</h2><form onSubmit={searchPeople}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nom de la personne"/><button className="primary-btn"><Search size={16}/> Rechercher</button></form><div className="people-grid">{people.map(p=><article key={p.id}><div className="social-avatar">{(p.full_name||'H').slice(0,1)}</div><strong>{p.full_name||'Membre HAIFY'}</strong><button onClick={()=>sendRequest(p.id)}><UserPlus size={15}/> Ajouter</button></article>)}</div></section>}
  {tab!=='Fil'&&tab!=='Amis'&&<section className="social-placeholder"><div className="social-placeholder-icon">{tab==='Messages'?<MessageCircle/>:tab==='Vidéos'?<Clapperboard/>:tab==='Notifications'?<Bell/>:<Store/>}</div><h2>{tab}</h2><p>{tab==='Messages'?'Discutez avec les membres depuis votre espace communautaire.':tab==='Vidéos'?'Les vidéos pédagogiques et les contenus de la communauté seront regroupés ici.':tab==='Notifications'?'Les alertes et les demandes reçues apparaîtront ici.':'Découvrez bientôt les ressources et créations proposées par la communauté HAIFY.'}</p>{tab==='Messages'&&<button className="primary-btn" onClick={onOpenMessages}>Ouvrir les messages et groupes</button>}</section>}
  {showStory&&<div className="modal-backdrop" onClick={()=>setShowStory(false)}><form className="domain-modal" onSubmit={publishStory} onClick={e=>e.stopPropagation()}><button type="button" className="modal-close" onClick={()=>setShowStory(false)}><X/></button><div className="eyebrow">STORY · 24 HEURES</div><h2>Créer une story</h2><textarea value={storyDraft} onChange={e=>setStoryDraft(e.target.value)} maxLength={500} rows={4} placeholder="Partagez une pensée avec la communauté…" required/><button className="primary-btn full-btn" disabled={!storyDraft.trim()}>Publier la story</button></form></div>}
 </main>;
}
