import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Users, Plus, Send, Camera, MessageCircle, Flag } from 'lucide-react';

export default function StudentCommunity({ user, enrollments, onNotice }) {
  const activeDomains = enrollments.filter(e => e.status === 'active').map(e => e.domain_slug);
  const [domain, setDomain] = useState(activeDomains[0] || '');
  const [groups, setGroups] = useState([]);
  const [selected, setSelected] = useState(null);
  const [members, setMembers] = useState([]);
  const isMember = members.some(member => member.user_id === user.id);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(user?.user_metadata?.avatar_url || '');

  useEffect(() => { setAvatarUrl(user?.user_metadata?.avatar_url || ''); }, [user]);

  const loadGroups = async (slug = domain) => {
    if (!slug) { setGroups([]); return; }
    const { data, error } = await supabase.from('student_groups').select('id,name,description,created_by,created_at').eq('domain_slug', slug).order('created_at', { ascending: false });
    if (error) onNotice('Chargement des groupes impossible : ' + error.message);
    else setGroups(data || []);
  };
  useEffect(() => { loadGroups(); }, [domain]);

  const loadConversation = async (group) => {
    setSelected(group);
    const [{ data: memberRows, error: memberError }, { data: messageRows, error: messageError }] = await Promise.all([
      supabase.from('student_group_members').select('user_id,joined_at').eq('group_id', group.id),
      supabase.from('student_group_messages').select('id,sender_id,body,created_at').eq('group_id', group.id).order('created_at', { ascending: true }).limit(100)
    ]);
    if (memberError) onNotice(memberError.message); else setMembers(memberRows || []);
    if (messageError) onNotice(messageError.message); else setMessages(messageRows || []);
  };

  const joinGroup = async (group) => {
    const { error } = await supabase.from('student_group_members').insert({ group_id: group.id, user_id: user.id });
    if (error && error.code !== '23505') { onNotice('Impossible de rejoindre ce groupe : ' + error.message); return; }
    await loadConversation(group);
    onNotice('Vous avez rejoint le groupe.');
  };

  const createGroup = async (e) => {
    e.preventDefault();
    if (!groupName.trim() || !domain) return;
    setBusy(true);
    const { data, error } = await supabase.from('student_groups').insert({ domain_slug: domain, name: groupName.trim(), description: description.trim(), created_by: user.id }).select('id,name,description,created_by,created_at').single();
    if (error) { onNotice('Création impossible : ' + error.message); setBusy(false); return; }
    const { error: joinError } = await supabase.from('student_group_members').insert({ group_id: data.id, user_id: user.id });
    if (joinError) onNotice('Groupe créé, mais adhésion impossible : ' + joinError.message);
    setGroupName(''); setDescription(''); setShowCreate(false); await loadGroups(domain); await loadConversation(data); setBusy(false);
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!draft.trim() || !selected || busy) return;
    setBusy(true);
    const { error } = await supabase.from('student_group_messages').insert({ group_id: selected.id, sender_id: user.id, body: draft.trim() });
    if (error) onNotice('Envoi impossible : ' + error.message);
    else { setDraft(''); await loadConversation(selected); }
    setBusy(false);
  };

  const reportMessage = async (message) => {
    const reason = window.prompt('Pourquoi souhaitez-vous signaler ce message ?');
    if (!reason || reason.trim().length < 5) return;
    const { error } = await supabase.from('student_message_reports').insert({
      reporter_id: user.id, group_id: selected.id, message_id: message.id, reason: reason.trim()
    });
    if (error) onNotice('Signalement impossible : ' + error.message);
    else onNotice('Signalement transmis à la modération HAIFY.');
  };

  const uploadAvatar = async (event) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      onNotice('Choisissez une image JPG, PNG ou WebP de 2 Mo maximum.');
      input.value = '';
      return;
    }
    if (!user?.id || !supabase) {
      onNotice('Reconnectez-vous pour modifier votre photo de profil.');
      input.value = '';
      return;
    }
    setBusy(true);
    try {
      const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
      const path = user.id + '/avatar.' + ext;
      const { error: uploadError } = await supabase.storage.from('haify-avatars').upload(path, file, {
        upsert: true, contentType: file.type, cacheControl: '0'
      });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from('haify-avatars').getPublicUrl(path);
      if (!data?.publicUrl) throw new Error('URL de la photo introuvable.');
      const url = data.publicUrl + '?v=' + Date.now();
      const { error: profileError } = await supabase.auth.updateUser({ data: { avatar_url: url } });
      if (profileError) throw profileError;
      setAvatarUrl(url);
      onNotice('Photo de profil mise à jour.');
    } catch (error) {
      onNotice('Photo non envoyée : ' + (error?.message || 'erreur inconnue') + '. Vérifiez votre connexion puis réessayez.');
    } finally {
      setBusy(false);
      input.value = '';
    }
  };

  return <section className="community-panel">
    <div className="community-title"><div><div className="eyebrow">COMMUNAUTÉ HAIFY</div><h2><Users size={22}/> Groupes et échanges entre étudiants</h2><p>Rejoignez un groupe de votre domaine et échangez avec les autres apprenants.</p></div></div>
    <div className="profile-photo-row"><div className="profile-avatar">{avatarUrl ? <img src={avatarUrl} alt="Photo de profil"/> : <span>{(user?.user_metadata?.full_name || user?.email || 'H').slice(0,1).toUpperCase()}</span>}</div><div><strong>Ma photo de profil</strong><small>JPG, PNG ou WebP · 2 Mo maximum</small><label className="avatar-upload"><Camera size={15}/> {busy ? 'Veuillez patienter…' : 'Ajouter / modifier la photo'}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadAvatar} disabled={busy}/></label></div></div>
    {activeDomains.length === 0 ? <p className="empty-state">Les groupes sont accessibles aux étudiants ayant une inscription active. Activez un parcours pour participer à sa communauté.</p> : <>
      <div className="community-toolbar"><label>Domaine<select value={domain} onChange={e => { setDomain(e.target.value); setSelected(null); }}><option value="">Choisir</option>{activeDomains.map(slug => <option key={slug} value={slug}>{slug.replaceAll('-',' ')}</option>)}</select></label><button className="primary-btn" onClick={() => setShowCreate(v => !v)}><Plus size={16}/> Créer un groupe</button></div>
      {showCreate && <form className="create-group-form" onSubmit={createGroup}><label>Nom du groupe<input value={groupName} onChange={e => setGroupName(e.target.value)} minLength={3} maxLength={60} required placeholder="Ex. Entraide en mathématiques"/></label><label>Description<textarea value={description} onChange={e => setDescription(e.target.value)} maxLength={500} rows={2} placeholder="Quel est l’objectif du groupe ?"/></label><button className="primary-btn" disabled={busy}>Créer le groupe</button></form>}
      <div className="community-layout"><div className="group-list"><h3>Groupes disponibles</h3>{groups.length ? groups.map(group => <article className={selected?.id === group.id ? 'group-card selected' : 'group-card'} key={group.id}><button className="group-open" onClick={() => loadConversation(group)}><strong>{group.name}</strong><small>{group.description || 'Groupe d’étudiants'}</small></button><button className="join-group" onClick={() => joinGroup(group)}>Rejoindre</button></article>) : <p className="empty-state">Aucun groupe pour ce domaine. Vous pouvez en créer le premier.</p>}</div>
      <div className="group-chat"><h3><MessageCircle size={17}/> {selected ? selected.name : 'Discussion du groupe'}</h3>{selected ? <><div className="group-members">{members.length} membre(s)</div><div className="group-message-list">{messages.map(m => <article className={m.sender_id === user.id ? 'group-message mine' : 'group-message'} key={m.id}><strong>{m.sender_id === user.id ? 'Vous' : 'Étudiant'}</strong><p>{m.body}</p><small>{new Date(m.created_at).toLocaleString('fr-FR')}</small>{m.sender_id !== user.id && <button className="report-message-btn" onClick={() => reportMessage(m)}><Flag size={12}/> Signaler</button>}</article>)}{!messages.length && <p className="empty-state">Soyez le premier à écrire dans ce groupe.</p>}</div>{isMember ? <form className="group-chat-form" onSubmit={sendMessage}><input value={draft} onChange={e => setDraft(e.target.value)} maxLength={2000} placeholder="Écrire un message…" required/><button className="primary-btn" disabled={busy}><Send size={16}/></button></form> : <button className="primary-btn" onClick={() => joinGroup(selected)}>Rejoindre ce groupe pour écrire</button>}</> : <p className="empty-state">Choisissez un groupe pour lire et envoyer des messages. Rejoignez-le pour participer.</p>}</div></div>
    </>}
  </section>;
}
