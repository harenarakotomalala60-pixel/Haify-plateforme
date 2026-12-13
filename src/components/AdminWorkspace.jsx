import React, { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import './AdminWorkspace.css';
import { RefreshCw, ShieldCheck, Users } from 'lucide-react';

const labels = {
  pending_payment: 'En attente',
  active: 'Actif',
  cancelled: 'Annulé',
  expired: 'Expiré',
};

export default function AdminWorkspace({ onNotice }) {
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState(false);
  const [updating, setUpdating] = useState('');

  const load = useCallback(async () => {
    setBusy(true);
    const { data, error } = await supabase.rpc('admin_list_enrollments');
    if (error) onNotice('Chargement administrateur impossible : ' + error.message);
    else setRows(data || []);
    setBusy(false);
  }, [onNotice]);

  useEffect(() => { load(); }, [load]);

  const changeStatus = async (row, status) => {
    setUpdating(row.enrollment_id);
    const { error } = await supabase.rpc('admin_set_enrollment_status', {
      p_enrollment_id: row.enrollment_id,
      p_status: status,
    });
    if (error) onNotice('Modification refusée : ' + error.message);
    else {
      setRows(current => current.map(item => item.enrollment_id === row.enrollment_id ? { ...item, status } : item));
      onNotice('Inscription mise à jour.');
    }
    setUpdating('');
  };

  return <main className="page-main admin-page">
    <div className="page-intro">
      <div className="eyebrow"><ShieldCheck size={15}/> ADMINISTRATION HAIFY</div>
      <h1>Gestion des <em>apprenants.</em></h1>
      <p>Consultez les demandes et activez manuellement les accès aux domaines. Aucun paiement n’est traité ici.</p>
    </div>
    <section className="admin-panel">
      <div className="admin-panel-heading">
        <div><Users size={19}/><strong>{rows.length} inscription(s)</strong></div>
        <button className="text-btn" onClick={load} disabled={busy}><RefreshCw size={15}/> Actualiser</button>
      </div>
      {busy ? <p className="empty-state">Chargement…</p> : rows.length === 0 ? <p className="empty-state">Aucune demande d’inscription pour le moment.</p> :
        <div className="admin-table-wrap"><table className="admin-table">
          <thead><tr><th>Apprenant</th><th>Domaine</th><th>Date</th><th>Accès</th></tr></thead>
          <tbody>{rows.map(row => <tr key={row.enrollment_id}>
            <td><strong>{row.full_name || 'Sans nom'}</strong><small>{row.email}</small></td>
            <td>{row.domain_slug.replaceAll('-', ' ')}</td>
            <td>{new Date(row.created_at).toLocaleDateString('fr-FR')}</td>
            <td><select aria-label={'Statut pour ' + row.email} value={row.status} disabled={updating === row.enrollment_id} onChange={e => changeStatus(row, e.target.value)}>
              {Object.entries(labels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select></td>
          </tr>)}</tbody>
        </table></div>
      }
    </section>
  </main>;
}
