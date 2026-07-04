import React, { useEffect, useState } from 'react';
import { get, post } from '../api/client';
import { Plus, Send } from 'lucide-react';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import Spinner, { PageLoader } from '../components/Spinner';

const EMPTY = { title: '', body: '', target_segment: 'all', deep_link: '' };

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const load = async () => { setLoading(true); try { const r = await get('/campaigns'); setCampaigns(r.data); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const handleCreate = async () => {
    if (!form.title || !form.body) return setToast({ msg: 'Title and body required', type: 'error' });
    setSaving(true);
    try { await post('/campaigns', form); setShowModal(false); setForm({ ...EMPTY }); setToast({ msg: 'Campaign created!' }); load(); }
    catch (e) { setToast({ msg: e.message, type: 'error' }); } finally { setSaving(false); }
  };

  const handleSend = async (id) => {
    if (!confirm('Send this push notification to users?')) return;
    try { await post(`/campaigns/${id}/send`); setToast({ msg: 'Campaign sent!' }); load(); }
    catch (e) { setToast({ msg: e.message, type: 'error' }); }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800 }}>Push Campaigns</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}><Plus size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />New</button>
      </div>

      {loading ? <PageLoader /> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table>
            <thead><tr><th>Title</th><th>Segment</th><th>Status</th><th>Sent</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {campaigns.map((c) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 600 }}>{c.title}</td>
                  <td><span className="badge badge-purple">{c.target_segment}</span></td>
                  <td><span className={`badge ${c.status === 'sent' ? 'badge-green' : c.status === 'draft' ? 'badge-yellow' : 'badge-red'}`}>{c.status}</span></td>
                  <td>{c.sent_count}</td>
                  <td style={{ textAlign: 'right' }}>
                    {c.status === 'draft' && (
                      <button className="btn-primary btn-sm" onClick={() => handleSend(c.id)}>
                        <Send size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 2 }} />Send
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {campaigns.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', color: '#94A3B8', padding: 48 }}>No campaigns yet</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <Modal title="New Push Campaign" onClose={() => setShowModal(false)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group"><label>Title *</label><input placeholder="e.g. New Shaders Pack!" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div className="form-group"><label>Body *</label><textarea placeholder="Message body..." rows={3} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} /></div>
            <div className="form-group"><label>Target Segment</label>
              <select value={form.target_segment} onChange={(e) => setForm({ ...form, target_segment: e.target.value })}>
                <option value="all">All Users</option><option value="new_users">New Users</option>
                <option value="lapsed_7d">Lapsed 7 Days</option><option value="lapsed_30d">Lapsed 30 Days</option>
                <option value="rewarded_users">Rewarded Users</option>
              </select>
            </div>
            <div className="form-group"><label>Deep Link (optional)</label><input placeholder="modsapp://mod/abc123" value={form.deep_link} onChange={(e) => setForm({ ...form, deep_link: e.target.value })} /></div>
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <button className="btn-primary" onClick={handleCreate} disabled={saving} style={{ flex: 1 }}>
                {saving ? <><Spinner size={16} /> Creating...</> : 'Create Campaign'}
              </button>
              <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
