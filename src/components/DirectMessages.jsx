import React,{useCallback,useEffect,useRef,useState} from 'react';
import {supabase} from '../lib/supabase';
import {Search,Send,ArrowLeft,MessageCircle,Users,RefreshCw,Check,CheckCheck,Image as ImageIcon,Video,Mic,Square,Paperclip} from 'lucide-react';

const MESSAGE_FIELDS='id,sender_id,recipient_id,body,created_at,delivered_at,read_at,media_url,media_type';

async function hydrateMedia(message){
 if(!message?.media_url)return message;
 try{
  const {data,error}=await supabase.storage.from('haify-private-messages').createSignedUrl(message.media_url,3600);
  return {...message,media_signed_url:error?null:data?.signedUrl||null,media_error:error?.message||null};
 }catch(error){
  return {...message,media_signed_url:null,media_error:error?.message||'Lien du fichier indisponible'};
 }
}

const MIME_BY_EXT={
 jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif',
 mp4:'video/mp4',webm:'video/webm',mov:'video/quicktime',m4v:'video/mp4',
 ogg:'audio/ogg',oga:'audio/ogg',m4a:'audio/mp4',mp3:'audio/mpeg',wav:'audio/wav'
};
const ALLOWED_MEDIA_TYPES=new Set(Object.values(MIME_BY_EXT));

export default function DirectMessages({user,onNotice}) {
 const [friends,setFriends]=useState([]),[people,setPeople]=useState([]),[query,setQuery]=useState('');
 const [selected,setSelected]=useState(null),[messages,setMessages]=useState([]),[draft,setDraft]=useState('');
 const [busy,setBusy]=useState(false),[loading,setLoading]=useState(false),[recording,setRecording]=useState(false);
 const fileRef=useRef(null),recorderRef=useRef(null),chunksRef=useRef([]);
 const loadFriends=useCallback(async()=>{
  const {data,error}=await supabase.rpc('haify_list_friends');
  if(error)onNotice('Chargement des membres impossible : '+error.message);else setFriends(data||[]);
 },[onNotice]);
 useEffect(()=>{loadFriends();},[loadFriends]);
 const search=async e=>{
  e?.preventDefault();const term=query.trim();
  if(!term){setPeople([]);return;}
  const {data,error}=await supabase.rpc('haify_search_members',{search_text:term});
  if(error)onNotice('Recherche impossible : '+error.message);else setPeople((data||[]).filter(p=>p.id!==user.id));
 };
 const loadConversation=useCallback(async person=>{
  setSelected(person);setLoading(true);
  const {data,error}=await supabase.from('haify_direct_messages').select(MESSAGE_FIELDS)
   .or('and(sender_id.eq.'+user.id+',recipient_id.eq.'+person.id+'),and(sender_id.eq.'+person.id+',recipient_id.eq.'+user.id+')')
   .order('created_at',{ascending:true}).limit(200);
  if(error)onNotice('Chargement de la conversation impossible : '+error.message);
  else{
   setMessages(await Promise.all((data||[]).map(hydrateMedia)));
   const incoming=(data||[]).filter(m=>m.recipient_id===user.id);
   const pendingDelivery=incoming.filter(m=>!m.delivered_at).map(m=>m.id);
   if(pendingDelivery.length)await supabase.rpc('haify_mark_messages_delivered',{message_ids:pendingDelivery});
   const unread=incoming.filter(m=>!m.read_at).map(m=>m.id);
   if(unread.length)await supabase.from('haify_direct_messages').update({read_at:new Date().toISOString()}).in('id',unread);
   if(pendingDelivery.length||unread.length){
    const now=new Date().toISOString();
    setMessages(v=>v.map(m=>incoming.some(x=>x.id===m.id)?{...m,delivered_at:m.delivered_at||now,read_at:m.read_at||now}:m));
   }
  }
  setLoading(false);
 },[user.id,onNotice]);
 useEffect(()=>{
  if(!selected)return;
  const channel=supabase.channel('haify-dm-'+user.id+'-'+selected.id)
   .on('postgres_changes',{event:'INSERT',schema:'public',table:'haify_direct_messages',filter:'recipient_id=eq.'+user.id},payload=>{
    const m=payload.new;
    if(m.sender_id===selected.id){hydrateMedia(m).then(hydrated=>setMessages(v=>v.some(x=>x.id===m.id)?v:[...v,{...hydrated,delivered_at:new Date().toISOString(),read_at:new Date().toISOString()}]));
     supabase.rpc('haify_mark_messages_delivered',{message_ids:[m.id]});
     supabase.from('haify_direct_messages').update({read_at:new Date().toISOString()}).eq('id',m.id);}
   })
   .on('postgres_changes',{event:'UPDATE',schema:'public',table:'haify_direct_messages',filter:'sender_id=eq.'+user.id},payload=>{
    const updated=payload.new;
    if(updated.recipient_id===selected.id){
     setMessages(v=>v.map(m=>m.id===updated.id?{...m,delivered_at:updated.delivered_at,read_at:updated.read_at}:m));
    }
   }).subscribe();
  return()=>{supabase.removeChannel(channel);};
 },[selected?.id,user.id]);
 const uploadAndSend=async(file,kind,caption='')=>{
  if(!selected||busy)return;
  const max=kind==='video'?25*1024*1024:kind==='audio'?10*1024*1024:12*1024*1024;
  if(!file||!file.size){onNotice('Le fichier sélectionné est vide ou inaccessible.');return;}
  if(file.size>max){onNotice('Fichier trop volumineux. Limite : '+(kind==='video'?25:kind==='audio'?10:12)+' Mo.');return;}
  const ext=(file.name?.split('.').pop()||(kind==='audio'?'webm':kind==='video'?'mp4':'jpg')).replace(/[^a-z0-9]/gi,'').toLowerCase();
  let contentType=(file.type||'').toLowerCase();
  if(!contentType||contentType==='application/octet-stream')contentType=MIME_BY_EXT[ext]||'';
  if(contentType==='image/jpg')contentType='image/jpeg';
  if(!ALLOWED_MEDIA_TYPES.has(contentType)||!contentType.startsWith(kind==='audio'?'audio/':kind==='video'?'video/':'image/')){
   onNotice('Format non pris en charge. Utilisez une image JPEG/PNG/WEBP/GIF, une vidéo MP4/WEBM/MOV ou un vocal WEBM/OGG/M4A/MP3/WAV.');
   return;
  }
  setBusy(true);
  let uploadedPath=null;
  try{
   const path=user.id+'/'+selected.id+'/messages/'+Date.now()+'-'+Math.random().toString(36).slice(2)+'.'+ext;
   const {error:upError}=await supabase.storage.from('haify-private-messages').upload(path,file,{contentType,upsert:false});
   if(upError)throw upError;
   uploadedPath=path;
   const body=caption.trim()||(kind==='audio'?'Message vocal':kind==='video'?'Vidéo':'Photo');
   const {data,error}=await supabase.from('haify_direct_messages').insert({sender_id:user.id,recipient_id:selected.id,body,media_url:path,media_type:kind}).select(MESSAGE_FIELDS).single();
   if(error)throw error;
   const hydrated=await hydrateMedia(data);
   setMessages(v=>v.some(m=>m.id===hydrated.id)?v:[...v,hydrated]);
   if(hydrated.media_error)onNotice('Fichier envoyé, mais son aperçu n’a pas pu être chargé : '+hydrated.media_error);
  }catch(error){
   if(uploadedPath){
    try{await supabase.storage.from('haify-private-messages').remove([uploadedPath]);}catch(_cleanupError){}
   }
   onNotice('Envoi du fichier impossible : '+(error?.message||'erreur inconnue'));
  }finally{
   setBusy(false);
  }
 };
 const send=async e=>{
  e.preventDefault();const body=draft.trim();if(!body||!selected||busy)return;
  setBusy(true);
  try{
   const {data,error}=await supabase.from('haify_direct_messages').insert({sender_id:user.id,recipient_id:selected.id,body}).select(MESSAGE_FIELDS).single();
   if(error)throw error;
   setMessages(v=>v.some(m=>m.id===data.id)?v:[...v,data]);setDraft('');
  }catch(error){
   onNotice('Envoi impossible : '+(error?.message||'erreur inconnue'));
  }finally{
   setBusy(false);
  }
 };
 const chooseFile=e=>{
  const file=e.target.files?.[0];if(!file)return;
  const ext=(file.name?.split('.').pop()||'').toLowerCase();
  const type=(file.type||MIME_BY_EXT[ext]||'').toLowerCase();
  const kind=type.startsWith('video/')?'video':type.startsWith('image/')?'image':null;
  if(!kind){onNotice('Choisissez une photo ou une vidéo dans un format pris en charge.');e.target.value='';return;}
  uploadAndSend(file,kind);e.target.value='';
 };
 const toggleRecording=async()=>{
  if(recording){
   try{if(recorderRef.current&&recorderRef.current.state!=='inactive')recorderRef.current.stop();}
   catch(err){onNotice('Impossible d’arrêter le vocal : '+(err?.message||'erreur inconnue'));}
   setRecording(false);
   return;
  }
  if(!selected){onNotice('Ouvrez une conversation avant d’enregistrer un vocal.');return;}
  if(!window.isSecureContext){onNotice('Le microphone nécessite une connexion HTTPS sécurisée.');return;}
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){onNotice('Les messages vocaux ne sont pas pris en charge par ce navigateur ou cette version de HAIFY.');return;}
  let stream;
  try{
   stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
   const candidates=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus','audio/ogg'];
   const mime=candidates.find(type=>MediaRecorder.isTypeSupported?.(type));
   const recorder=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
   recorderRef.current=recorder;
   chunksRef.current=[];
   recorder.ondataavailable=e=>{if(e.data&&e.data.size)chunksRef.current.push(e.data);};
   recorder.onerror=e=>{
    stream.getTracks().forEach(t=>t.stop());
    setRecording(false);
    onNotice('Erreur pendant l’enregistrement vocal : '+(e.error?.message||'enregistrement interrompu'));
   };
   recorder.onstop=async()=>{
    stream.getTracks().forEach(t=>t.stop());
    setRecording(false);
    const type=recorder.mimeType||chunksRef.current[0]?.type||'audio/webm';
    const blob=new Blob(chunksRef.current,{type});
    chunksRef.current=[];
    if(!blob.size){onNotice('Aucun son enregistré. Vérifiez le microphone puis réessayez.');return;}
    const ext=type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm';
    try{await uploadAndSend(new File([blob],'message-vocal.'+ext,{type}),'audio');}
    catch(err){onNotice('Envoi du vocal impossible : '+(err?.message||'erreur inconnue'));}
   };
   recorder.start(250);
   setRecording(true);
  }catch(err){
   if(stream)stream.getTracks().forEach(t=>t.stop());
   const reason=err?.name==='NotAllowedError'?'Autorisez le microphone dans les paramètres du navigateur ou du téléphone.':err?.name==='NotFoundError'?'Aucun microphone disponible sur cet appareil.':(err?.message||'erreur inconnue');
   onNotice('Microphone inaccessible : '+reason);
   setRecording(false);
  }
 };
 const open=person=>loadConversation(person);
 return <section className="haify-dm">
  <header className="haify-dm-heading"><div><div className="eyebrow">MESSAGERIE PRIVÉE</div><h2><MessageCircle size={22}/> Messages entre membres</h2><p>Échangez directement avec les membres de HAIFY.</p></div><button className="dm-refresh" onClick={loadFriends} aria-label="Actualiser"><RefreshCw size={17}/></button></header>
  {selected?<div className="dm-conversation"><div className="dm-conversation-head"><button onClick={()=>setSelected(null)} aria-label="Retour"><ArrowLeft size={19}/></button><div className="dm-person-avatar">{(selected.full_name||'M').slice(0,1).toUpperCase()}</div><strong>{selected.full_name||'Membre HAIFY'}</strong></div>
   <div className="dm-messages">{loading?<p className="empty-state">Chargement des messages…</p>:messages.length?messages.map(m=><article key={m.id} className={m.sender_id===user.id?'dm-bubble mine':'dm-bubble'}>
    {m.media_type==='image'&&m.media_url&&<a href={m.media_signed_url} target="_blank" rel="noreferrer"><img className="dm-attachment" src={m.media_signed_url} alt="Photo reçue"/></a>}
    {m.media_type==='video'&&m.media_url&&<video className="dm-attachment" src={m.media_signed_url} controls playsInline preload="metadata"/>}
    {m.media_type==='audio'&&m.media_url&&<audio className="dm-audio" src={m.media_signed_url} controls preload="metadata"/>}
    {m.body&&<p>{m.body}</p>}<small>{new Date(m.created_at).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'})}{m.sender_id===user.id&&<span className="dm-message-status" title={m.read_at?'Vu':m.delivered_at?'Reçu':'Envoyé'}>{m.read_at?<><CheckCheck size={14}/> Vu</>:m.delivered_at?<><CheckCheck size={14}/> Reçu</>:<><Check size={14}/> Envoyé</>}</span>}</small>
   </article>):<p className="empty-state">Aucun message. Envoyez le premier !</p>}</div>
   <div className="dm-composer">
    <div className="dm-media-actions">
     <input ref={fileRef} type="file" accept="image/*,video/*" hidden onChange={chooseFile}/>
     <button type="button" className="dm-tool-btn" title="Envoyer une photo ou vidéo" aria-label="Envoyer une photo ou vidéo" disabled={busy} onClick={()=>fileRef.current?.click()}><Paperclip size={18}/><ImageIcon size={17}/><Video size={17}/><span>Photo / vidéo</span></button>
     <button type="button" className={recording?'dm-tool-btn recording':'dm-tool-btn'} title={recording?'Arrêter le vocal':'Enregistrer un message vocal'} aria-label={recording?'Arrêter le vocal':'Enregistrer un message vocal'} disabled={busy} onClick={toggleRecording}>{recording?<Square size={18}/>:<Mic size={19}/>}<span>{recording?'Arrêter':'Message vocal'}</span></button>
    </div>
    <form className="dm-send-form" onSubmit={send}>
     <input value={draft} onChange={e=>setDraft(e.target.value)} maxLength={4000} placeholder="Écrire un message…" aria-label="Votre message"/>
     <button className="primary-btn" disabled={busy||!draft.trim()} aria-label="Envoyer"><Send size={17}/></button>
    </form>
   </div>
   {recording&&<div className="dm-recording-note"><span/> Enregistrement vocal en cours… Appuyez sur le carré pour envoyer.</div>}
  </div>:<>
   <form className="dm-search" onSubmit={search}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un membre par son nom…"/><button className="primary-btn"><Search size={15}/> Rechercher</button></form>
   {people.length>0&&<div className="dm-people"><h3>Résultats de recherche</h3>{people.map(p=><button key={p.id} onClick={()=>open(p)}><span className="dm-person-avatar">{(p.full_name||'M').slice(0,1).toUpperCase()}</span><strong>{p.full_name||'Membre HAIFY'}</strong><MessageCircle size={17}/></button>)}</div>}
   <div className="dm-people"><h3><Users size={17}/> Mes amis</h3>{friends.length?friends.map(p=><button key={p.id} onClick={()=>open(p)}><span className="dm-person-avatar">{(p.full_name||'M').slice(0,1).toUpperCase()}</span><strong>{p.full_name||'Membre HAIFY'}</strong><MessageCircle size={17}/></button>):<p className="empty-state">Vous n’avez pas encore d’amis. Recherchez un membre et ajoutez-le depuis l’onglet Amis pour commencer à discuter.</p>}</div>
  </>}
 </section>;
}
