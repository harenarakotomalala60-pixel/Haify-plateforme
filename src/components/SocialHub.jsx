import React,{useCallback,useEffect,useState} from 'react';
import {supabase} from '../lib/supabase';
import {House,Users,MessageCircle,Clapperboard,Bell,Search,Plus,Image as ImageIcon,Send,MoreHorizontal,Heart,MessageSquare,Share2,UserPlus,X,Trash2,Video,Paperclip,BadgeCheck} from 'lucide-react';

const BUCKET='haify-social';
const MAX_IMAGE=10*1024*1024, MAX_VIDEO=50*1024*1024;
const mediaKind=f=>f?.type?.startsWith('video/')?'video':f?.type?.startsWith('image/')?'image':null;
const initialsOf=s=>(s||'H').trim().split(/[\\s._-]+/).filter(Boolean).slice(0,2).map(x=>x[0]?.toUpperCase()).join('')||'H';

export default function SocialHub({user,onNotice,onOpenMessages}) {
 const [tab,setTab]=useState('Fil'),[posts,setPosts]=useState([]),[stories,setStories]=useState([]);
 const [draft,setDraft]=useState(''),[postFile,setPostFile]=useState(null),[storyDraft,setStoryDraft]=useState(''),[storyFile,setStoryFile]=useState(null);
 const [showStory,setShowStory]=useState(false),[busy,setBusy]=useState(false),[query,setQuery]=useState('');
 const [people,setPeople]=useState([]),[requests,setRequests]=useState([]),[friends,setFriends]=useState([]);
 const [liked,setLiked]=useState({}),[comments,setComments]=useState({}),[commentDraft,setCommentDraft]=useState({}),[expanded,setExpanded]=useState({});
 const name=user?.user_metadata?.full_name||user?.email?.split('@')[0]||'Membre HAIFY';
 const avatar=user?.user_metadata?.avatar_url||'';
 const isFounder=user?.email?.toLowerCase()==='harenarakotomalala60@gmail.com';
 const FounderMark=({showTitle=true})=>isFounder?<span className="founder-mark"><BadgeCheck className="verified-blue" size={16} aria-label="Badge HAIFY vérifié"/>{showTitle&&<span className="founder-title">CEO</span>}</span>:null;

 const uploadMedia=async file=>{
  if(!file)return {url:null,type:null};
  const type=mediaKind(file);
  if(!type)throw new Error('Format non pris en charge. Choisissez une image ou une vidéo.');
  if(type==='image'&&file.size>MAX_IMAGE)throw new Error('Image trop volumineuse : maximum 10 Mo.');
  if(type==='video'&&file.size>MAX_VIDEO)throw new Error('Vidéo trop volumineuse : maximum 50 Mo.');
  const ext=(file.name.split('.').pop()|| (type==='video'?'mp4':'jpg')).toLowerCase().replace(/[^a-z0-9]/g,'');
  const path=user.id+'/'+Date.now()+'-'+crypto.randomUUID()+'.'+ext;
  const {error}=await supabase.storage.from(BUCKET).upload(path,file,{cacheControl:'3600',upsert:false,contentType:file.type});
  if(error)throw error;
  const {data}=supabase.storage.from(BUCKET).getPublicUrl(path);
  return {url:data.publicUrl,type};
 };
 const load=useCallback(async()=>{
  if(!user?.id)return;
  const [p,s,r,f,l,c]=await Promise.all([
   supabase.from('haify_posts').select('*').order('created_at',{ascending:false}).limit(60),
   supabase.from('haify_stories').select('*').gt('expires_at',new Date().toISOString()).order('created_at',{ascending:false}).limit(30),
   supabase.from('haify_friend_requests').select('*').eq('receiver_id',user.id).eq('status','pending'),
   supabase.rpc('haify_list_friends'),
   supabase.from('haify_post_likes').select('post_id,user_id'),
   supabase.from('haify_post_comments').select('*').order('created_at',{ascending:true}).limit(300)
  ]);
  if(p.error)onNotice('Fil d’actualité : '+p.error.message);else {const counts=(l.data||[]).reduce((a,x)=>(a[x.post_id]=(a[x.post_id]||0)+1,a),{});setPosts((p.data||[]).map(x=>({...x,_likes:counts[x.id]||0})));}
  if(s.error)onNotice('Stories : '+s.error.message);else setStories(s.data||[]);
  if(r.error)onNotice('Demandes : '+r.error.message);else setRequests(r.data||[]);
  if(f.error)onNotice('Amis : '+f.error.message);else setFriends(f.data||[]);
  if(l.error)onNotice('Mentions J’aime : '+l.error.message);else setLiked(Object.fromEntries((l.data||[]).filter(x=>x.user_id===user.id).map(x=>[x.post_id,true])));
  if(c.error)onNotice('Commentaires : '+c.error.message);else setComments((c.data||[]).reduce((a,x)=>{(a[x.post_id]??=[]).push(x);return a;},{}));
 },[user?.id,onNotice]);
 useEffect(()=>{load();},[load]);

 const publish=async e=>{
  e.preventDefault();if((!draft.trim()&&!postFile)||busy)return;setBusy(true);
  try{
   const media=await uploadMedia(postFile);
   const {error}=await supabase.from('haify_posts').insert({author_id:user.id,author_name:name,author_avatar:avatar||null,body:draft.trim()||' ',media_url:media.url,media_type:media.type});
   if(error)throw error;
   setDraft('');setPostFile(null);e.target.reset();await load();onNotice('Publication mise en ligne.');
  }catch(err){onNotice('Publication impossible : '+err.message);}finally{setBusy(false);}
 };
 const publishStory=async e=>{
  e.preventDefault();if((!storyDraft.trim()&&!storyFile)||busy)return;setBusy(true);
  try{
   const media=await uploadMedia(storyFile);
   const {error}=await supabase.from('haify_stories').insert({author_id:user.id,author_name:name,author_avatar:avatar||null,body:storyDraft.trim()||'Story',media_url:media.url,media_type:media.type});
   if(error)throw error;
   setStoryDraft('');setStoryFile(null);setShowStory(false);await load();onNotice('Story publiée pour 24 heures.');
  }catch(err){onNotice('Story impossible : '+err.message);}finally{setBusy(false);}
 };
 const searchPeople=async e=>{
  e?.preventDefault();if(!query.trim())return;
  const {data,error}=await supabase.rpc('haify_search_members',{search_text:query.trim()});
  if(error)onNotice('Recherche impossible : '+error.message);else setPeople(data||[]);
 };
 const sendRequest=async id=>{
  const {error}=await supabase.from('haify_friend_requests').insert({sender_id:user.id,receiver_id:id});
  if(error)onNotice(error.code==='23505'?'Demande déjà envoyée.':error.message);else onNotice('Demande d’amitié envoyée.');
 };
 const respond=async(id,status)=>{
  const {error}=await supabase.from('haify_friend_requests').update({status}).eq('id',id);
  if(error)onNotice('Réponse impossible : '+error.message);else{onNotice(status==='accepted'?'Demande acceptée.':'Demande refusée.');await load();}
 };
 const toggleLike=async postId=>{
  const was=!!liked[postId];setLiked(v=>({...v,[postId]:!was}));
  const result=was?await supabase.from('haify_post_likes').delete().eq('post_id',postId).eq('user_id',user.id):await supabase.from('haify_post_likes').insert({post_id:postId,user_id:user.id});
  if(result.error){setLiked(v=>({...v,[postId]:was}));onNotice('Action J’aime impossible : '+result.error.message);return;}
  setPosts(v=>v.map(p=>p.id===postId?{...p,_likes:Math.max(0,(p._likes||0)+(was?-1:1))}:p));
 };
 const addComment=async(postId,e)=>{
  e.preventDefault();const body=(commentDraft[postId]||'').trim();if(!body)return;
  const {data,error}=await supabase.from('haify_post_comments').insert({post_id:postId,author_id:user.id,author_name:name,body}).select().single();
  if(error)onNotice('Commentaire impossible : '+error.message);else{setComments(v=>({...v,[postId]:[...(v[postId]||[]),data]}));setCommentDraft(v=>({...v,[postId]:''}));}
 };
 const sharePost=async post=>{
  const {error}=await supabase.from('haify_post_shares').upsert({post_id:post.id,user_id:user.id},{onConflict:'post_id,user_id',ignoreDuplicates:true});
  if(error){onNotice('Partage impossible : '+error.message);return;}
  const url=window.location.origin+'/#post-'+post.id;
  try{if(navigator.share)await navigator.share({title:'Publication HAIFY',text:post.body,url});else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);onNotice('Lien de la publication copié.');}else onNotice('Partage enregistré. Lien : '+url);}catch(err){if(err?.name!=='AbortError')onNotice('Partage enregistré, mais le partage système a échoué.');}
 };
 const deletePost=async id=>{
  if(!window.confirm('Supprimer définitivement cette publication ?'))return;
  const {error}=await supabase.from('haify_posts').delete().eq('id',id).eq('author_id',user.id);
  if(error)onNotice('Suppression impossible : '+error.message);else{setPosts(v=>v.filter(p=>p.id!==id));onNotice('Publication supprimée.');}
 };
 const nav=[['Fil',House],['Amis',Users],['Messages',MessageCircle],['Vidéos',Clapperboard],['Notifications',Bell]];
 const renderMedia=(url,type)=>url?(type==='video'?<video className="social-media" src={url} controls playsInline preload="metadata"/>:<img className="social-media" src={url} alt="Média partagé par un membre" loading="lazy"/>):null;
 return <main className="social-shell">
  <div className="social-toolbar"><div className="social-brand">HAIFY<span>.</span></div><form className="social-search" onSubmit={searchPeople}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher sur HAIFY…"/></form><div className="social-shortcuts"><button onClick={()=>setShowStory(true)} aria-label="Créer"><Plus/></button><button onClick={()=>setTab('Amis')} aria-label="Amis"><Users/></button><button onClick={onOpenMessages} aria-label="Messages"><MessageCircle/></button></div></div>
  <nav className="social-tabs">{nav.map(([label,Icon])=><button key={label} className={tab===label?'selected':''} onClick={()=>label==='Messages'?onOpenMessages():setTab(label)}><Icon size={21}/><span>{label}</span>{label==='Notifications'&&requests.length>0&&<i>{requests.length}</i>}</button>)}</nav>
  {tab==='Fil'&&<div className="social-layout"><section className="social-feed">
   <form className={isFounder?"social-composer founder-composer":"social-composer"} onSubmit={publish}>{isFounder?<div className="social-composer-identity"><div className="social-avatar">{avatar?<img src={avatar} alt=""/>:initialsOf(name)}</div><div className="social-composer-name"><strong>{name}<FounderMark/></strong><small>Fondateur · CEO de HAIFY</small></div></div>:<div className="social-avatar">{avatar?<img src={avatar} alt=""/>:initialsOf(name)}</div>}<input className="social-composer-input" value={draft} onChange={e=>setDraft(e.target.value)} maxLength={5000} placeholder="À quoi pensez-vous ?"/><button disabled={busy||(!draft.trim()&&!postFile)}><Send size={17}/> Publier</button><label className="story-add"><Paperclip size={18}/> Média<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime" onChange={e=>setPostFile(e.target.files?.[0]||null)} hidden/></label><button type="button" className="story-add" onClick={()=>setShowStory(true)}><ImageIcon size={18}/> Story</button>{postFile&&<small className="selected-file">{postFile.name} <button type="button" onClick={()=>setPostFile(null)}>×</button></small>}</form>
   <div className="social-stories"><button className="story-card own-story" onClick={()=>setShowStory(true)}><div className="story-cover"><span className="social-avatar">{avatar?<img src={avatar} alt=""/>:initialsOf(name)}</span><b>+</b></div><strong>Créer une story</strong></button>{stories.map(s=><article className="story-card" key={s.id}><div className="story-cover story-cover-text">{s.media_url&&renderMedia(s.media_url,s.media_type)}<span className="story-ring">{s.author_avatar?<img src={s.author_avatar} alt=""/>:initialsOf(s.author_name)}</span><p>{s.body}</p></div><strong>{s.author_name}{s.author_id===user.id&&<FounderMark/>}</strong></article>)}</div>
   {posts.length?posts.map(p=><article className="social-post" id={'post-'+p.id} key={p.id}><header><div className="social-avatar">{p.author_avatar?<img src={p.author_avatar} alt=""/>:initialsOf(p.author_name)}</div><div><strong>{p.author_name}{p.author_id===user.id&&<FounderMark/>}</strong><small>{new Date(p.created_at).toLocaleString('fr-FR')}</small></div>{p.author_id===user.id&&<button className="post-more" onClick={()=>deletePost(p.id)} aria-label="Supprimer"><Trash2 size={17}/></button>}</header>{p.body&&p.body!=='Story'&&<p className="post-body">{p.body}</p>}{renderMedia(p.media_url,p.media_type)}<footer><button className={liked[p.id]?'liked':''} onClick={()=>toggleLike(p.id)}><Heart size={17} fill={liked[p.id]?'currentColor':'none'}/> J’aime <small>{p._likes??''}</small></button><button onClick={()=>setExpanded(v=>({...v,[p.id]:!v[p.id]}))}><MessageSquare size={17}/> Commenter <small>{(comments[p.id]||[]).length}</small></button><button onClick={()=>sharePost(p)}><Share2 size={17}/> Partager</button></footer>{expanded[p.id]&&<div className="social-comments">{(comments[p.id]||[]).map(c=><div className="social-comment" key={c.id}><strong>{c.author_name}</strong><p>{c.body}</p></div>)}<form onSubmit={e=>addComment(p.id,e)}><input value={commentDraft[p.id]||''} onChange={e=>setCommentDraft(v=>({...v,[p.id]:e.target.value}))} maxLength={2000} placeholder="Écrire un commentaire…"/><button disabled={!(commentDraft[p.id]||'').trim()}><Send size={16}/></button></form></div>}</article>):<div className="social-empty"><h3>Bienvenue dans le fil HAIFY</h3><p>Les publications de la communauté apparaîtront ici. Partagez votre première idée !</p></div>}
  </section><aside className="social-side"><section><h3>Demandes d’amitié</h3>{requests.length?requests.map(r=><div className="friend-request" key={r.id}><span>Nouvelle demande</span><div><button onClick={()=>respond(r.id,'accepted')}>Accepter</button><button onClick={()=>respond(r.id,'declined')}>Refuser</button></div></div>):<p>Aucune demande pour le moment.</p>}</section><section><h3>Mes amis · {friends.length}</h3>{friends.length?friends.map(f=><p key={f.id}>{f.full_name}</p>):<p>Vos amis apparaîtront ici après acceptation.</p>}</section><section><h3>Votre espace d’apprentissage</h3><p>Retrouvez vos cours, vos groupes d’étude et vos outils pédagogiques.</p><button onClick={onOpenMessages}>Mon espace HAIFY →</button></section></aside></div>}
  {tab==='Amis'&&<section className="social-directory"><h2>Retrouver des amis</h2><form onSubmit={searchPeople}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nom de la personne"/><button className="primary-btn"><Search size={16}/> Rechercher</button></form><div className="people-grid">{people.map(p=><article key={p.id}><div className="social-avatar">{initialsOf(p.full_name)}</div><strong>{p.full_name||'Membre HAIFY'}</strong><button onClick={()=>sendRequest(p.id)}><UserPlus size={15}/> Ajouter</button></article>)}</div><h3>Demandes reçues</h3>{requests.map(r=><div className="friend-request" key={r.id}>Demande reçue<div><button onClick={()=>respond(r.id,'accepted')}>Accepter</button><button onClick={()=>respond(r.id,'declined')}>Refuser</button></div></div>)}</section>}
  {tab==='Notifications'&&<section className="social-directory"><h2>Notifications</h2><h3>Demandes d’amitié reçues</h3>{requests.length?requests.map(r=><div className="friend-request" key={r.id}><span>Une personne souhaite vous ajouter comme ami(e).</span><div><button onClick={()=>respond(r.id,'accepted')}>Accepter</button><button onClick={()=>respond(r.id,'declined')}>Refuser</button></div></div>):<p>Vous n’avez aucune nouvelle demande.</p>}</section>}
  {tab==='Vidéos'&&<section className="social-directory"><h2>Vidéos de la communauté</h2>{posts.filter(p=>p.media_type==='video'&&p.media_url).length?posts.filter(p=>p.media_type==='video'&&p.media_url).map(p=><article className="social-post" key={p.id}><header><strong>{p.author_name}{p.author_id===user.id&&<FounderMark/>}</strong><small>{new Date(p.created_at).toLocaleString('fr-FR')}</small></header>{p.body&&<p className="post-body">{p.body}</p>}{renderMedia(p.media_url,'video')}</article>):<p>Aucune vidéo publiée pour le moment. Vous pouvez partager une vidéo depuis le fil d’actualité.</p>}</section>}
  {tab==='Messages'&&<section className="social-placeholder"><div className="social-placeholder-icon"><MessageCircle/></div><h2>Messages</h2><p>Discutez avec les membres depuis votre espace communautaire.</p><button className="primary-btn" onClick={onOpenMessages}>Ouvrir les messages et groupes</button></section>}
  {showStory&&<div className="modal-backdrop" onClick={()=>setShowStory(false)}><form className="domain-modal" onSubmit={publishStory} onClick={e=>e.stopPropagation()}><button type="button" className="modal-close" onClick={()=>setShowStory(false)}><X/></button><div className="eyebrow">STORY · 24 HEURES</div><h2>Créer une story</h2><textarea value={storyDraft} onChange={e=>setStoryDraft(e.target.value)} maxLength={500} rows={4} placeholder="Partagez une pensée avec la communauté…"/><label className="primary-btn"><Paperclip size={16}/> Ajouter photo ou vidéo<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime" hidden onChange={e=>setStoryFile(e.target.files?.[0]||null)}/></label>{storyFile&&<p>{storyFile.name}</p>}<button className="primary-btn full-btn" disabled={busy||(!storyDraft.trim()&&!storyFile)}>Publier la story</button></form></div>}
 </main>;
}
