import React, { useEffect, useState } from 'react';
import { get, patch } from '../api/client';
import { CheckCircle, XCircle } from 'lucide-react';
import Toast from '../components/Toast';
import { PageLoader } from '../components/Spinner';

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const load = async () => { setLoading(true); try { const r = await get(`/reports?status=${filter}`); setReports(r.data); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, [filter]);

  const update = async (id, status) => {
    try { await patch(`/reports/${id}`, { status }); setToast({ msg: `Report ${status}` }); load(); }
    catch (e) { setToast({ msg: e.message, type: 'error' }); }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800 }}>Reports</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ width: 160 }}>
          <option value="pending">Pending</option><option value="resolved">Resolved</option><option value="dismissed">Dismissed</option><option value="">All</option>
        </select>
      </div>

      {loading ? <PageLoader /> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table>
            <thead><tr><th>Mod</th><th>Reason</th><th>Status</th><th>Date</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600 }}>{r.mod_title || r.mod_id}</td>
                  <td>{r.reason}</td>
                  <td><span className={`badge ${r.status === 'pending' ? 'badge-yellow' : r.status === 'resolved' ? 'badge-green' : 'badge-red'}`}>{r.status}</span></td>
                  <td style={{ color: '#94A3B8' }}>{r.created_at?.slice(0, 10)}</td>
                  <td style={{ textAlign: 'right' }}>
                    {r.status === 'pending' && (
                      <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                        <button className="btn-primary btn-sm" onClick={() => update(r.id, 'resolved')}><CheckCircle size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 2 }} />Resolve</button>
                        <button className="btn-secondary btn-sm" onClick={() => update(r.id, 'dismissed')}><XCircle size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 2 }} />Dismiss</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {reports.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', color: '#94A3B8', padding: 48 }}>No reports</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
