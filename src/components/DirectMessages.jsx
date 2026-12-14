import React,{useCallback,useEffect,useState} from 'react';
import {supabase} from '../lib/supabase';
import {Search,Send,ArrowLeft,MessageCircle,Users,RefreshCw,Check,CheckCheck} from 'lucide-react';

export default function DirectMessages({user,onNotice}) {
 const [friends,setFriends]=useState([]),[people,setPeople]=useState([]),[query,setQuery]=useState('');
 const [selected,setSelected]=useState(null),[messages,setMessages]=useState([]),[draft,setDraft]=useState('');
 const [busy,setBusy]=useState(false),[loading,setLoading]=useState(false);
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
  const {data,error}=await supabase.from('haify_direct_messages').select('id,sender_id,recipient_id,body,created_at,delivered_at,read_at')
   .or('and(sender_id.eq.'+user.id+',recipient_id.eq.'+person.id+'),and(sender_id.eq.'+person.id+',recipient_id.eq.'+user.id+')')
   .order('created_at',{ascending:true}).limit(200);
  if(error)onNotice('Chargement de la conversation impossible : '+error.message);
  else{
   setMessages(data||[]);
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
    if(m.sender_id===selected.id){setMessages(v=>v.some(x=>x.id===m.id)?v:[...v,{...m,delivered_at:new Date().toISOString(),read_at:new Date().toISOString()}]);
    supabase.rpc('haify_mark_messages_delivered',{message_ids:[m.id]});
    supabase.from('haify_direct_messages').update({read_at:new Date().toISOString()}).eq('id',m.id);}
   }).subscribe();
  return()=>{supabase.removeChannel(channel);};
 },[selected?.id,user.id]);
 const send=async e=>{
  e.preventDefault();const body=draft.trim();if(!body||!selected||busy)return;
  setBusy(true);
  const {data,error}=await supabase.from('haify_direct_messages').insert({sender_id:user.id,recipient_id:selected.id,body}).select('id,sender_id,recipient_id,body,created_at,delivered_at,read_at').single();
  if(error)onNotice('Envoi impossible : '+error.message);
  else{setMessages(v=>[...v,data]);setDraft('');}
  setBusy(false);
 };
 const open=person=>loadConversation(person);
 return <section className="haify-dm">
  <header className="haify-dm-heading"><div><div className="eyebrow">MESSAGERIE PRIVÉE</div><h2><MessageCircle size={22}/> Messages entre membres</h2><p>Échangez directement avec les membres de HAIFY.</p></div><button className="dm-refresh" onClick={loadFriends} aria-label="Actualiser"><RefreshCw size={17}/></button></header>
  {selected?<div className="dm-conversation"><div className="dm-conversation-head"><button onClick={()=>setSelected(null)} aria-label="Retour"><ArrowLeft size={19}/></button><div className="dm-person-avatar">{(selected.full_name||'M').slice(0,1).toUpperCase()}</div><strong>{selected.full_name||'Membre HAIFY'}</strong></div>
   <div className="dm-messages">{loading?<p className="empty-state">Chargement des messages…</p>:messages.length?messages.map(m=><article key={m.id} className={m.sender_id===user.id?'dm-bubble mine':'dm-bubble'}><p>{m.body}</p><small>{new Date(m.created_at).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'})}{m.sender_id===user.id&&<span className="dm-message-status" title={m.read_at?'Vu':m.delivered_at?'Reçu':'Envoyé'}>{m.read_at?<><CheckCheck size={14}/> Vu</>:m.delivered_at?<><CheckCheck size={14}/> Reçu</>:<><Check size={14}/> Envoyé</>}</span>}</small></article>):<p className="empty-state">Aucun message. Envoyez le premier !</p>}</div>
   <form className="dm-send-form" onSubmit={send}><input value={draft} onChange={e=>setDraft(e.target.value)} maxLength={4000} placeholder="Écrire un message…" aria-label="Votre message"/><button className="primary-btn" disabled={busy||!draft.trim()}><Send size={17}/></button></form>
  </div>:<>
   <form className="dm-search" onSubmit={search}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un membre par son nom…"/><button className="primary-btn"><Search size={15}/> Rechercher</button></form>
   {people.length>0&&<div className="dm-people"><h3>Résultats de recherche</h3>{people.map(p=><button key={p.id} onClick={()=>open(p)}><span className="dm-person-avatar">{(p.full_name||'M').slice(0,1).toUpperCase()}</span><strong>{p.full_name||'Membre HAIFY'}</strong><MessageCircle size={17}/></button>)}</div>}
   <div className="dm-people"><h3><Users size={17}/> Mes amis</h3>{friends.length?friends.map(p=><button key={p.id} onClick={()=>open(p)}><span className="dm-person-avatar">{(p.full_name||'M').slice(0,1).toUpperCase()}</span><strong>{p.full_name||'Membre HAIFY'}</strong><MessageCircle size={17}/></button>):<p className="empty-state">Vous n’avez pas encore d’amis. Recherchez un membre et ajoutez-le depuis l’onglet Amis pour commencer à discuter.</p>}</div>
  </>}
 </section>;
}