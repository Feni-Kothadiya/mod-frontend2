import React, { useEffect, useState } from 'react';
import { get, post, put, del } from '../api/client';
import { Plus, Trash2, Edit } from 'lucide-react';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import Spinner, { PageLoader } from '../components/Spinner';

const EMPTY = { image: '', link: '', position: 'home', sort_order: 0 };

export default function Banners() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const load = async () => { setLoading(true); try { const r = await get('/banners'); setBanners(r.data); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm({ ...EMPTY }); setShowModal(true); };
  const openEdit = (b) => { setEditing(b.id); setForm({ image: b.image, link: b.link || '', position: b.position, sort_order: b.sort_order }); setShowModal(true); };

  const handleSave = async () => {
    if (!form.image) return setToast({ msg: 'Image URL required', type: 'error' });
    setSaving(true);
    try {
      if (editing) await put(`/banners/${editing}`, form);
      else await post('/banners', form);
      setShowModal(false); setToast({ msg: editing ? 'Updated!' : 'Created!' }); load();
    } catch (e) { setToast({ msg: e.message, type: 'error' }); } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    try { await del(`/banners/${id}`); setToast({ msg: 'Deleted' }); load(); } catch (e) { setToast({ msg: e.message, type: 'error' }); }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800 }}>Banners</h1>
        <button className="btn-primary" onClick={openCreate}><Plus size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Add</button>
      </div>

      {loading ? <PageLoader /> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {banners.map((b) => (
            <div key={b.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src={b.image} style={{ width: '100%', height: 100, objectFit: 'cover' }} alt="" />
              <div style={{ padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className={`badge ${b.is_active ? 'badge-green' : 'badge-red'}`}>{b.position}</span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn-secondary btn-sm" onClick={() => openEdit(b)}><Edit size={12} /></button>
                    <button className="btn-danger btn-sm" onClick={() => handleDelete(b.id)}><Trash2 size={12} /></button>
                  </div>
                </div>
                {b.link && <p style={{ color: '#94A3B8', fontSize: 11, marginTop: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.link}</p>}
              </div>
            </div>
          ))}
          {banners.length === 0 && <div className="card" style={{ textAlign: 'center', color: '#94A3B8', padding: 48 }}>No banners yet</div>}
        </div>
      )}

      {showModal && (
        <Modal title={editing ? 'Edit Banner' : 'New Banner'} onClose={() => setShowModal(false)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group"><label>Image URL *</label><input placeholder="https://..." value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} /></div>
            {form.image && <img src={form.image} style={{ height: 80, borderRadius: 8, objectFit: 'cover' }} alt="" />}
            <div className="form-group"><label>Link URL</label><input placeholder="https://..." value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} /></div>
            <div className="form-row">
              <div className="form-group"><label>Position</label>
                <select value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })}>
                  <option value="home">Home</option><option value="detail">Detail</option><option value="category">Category</option>
                </select>
              </div>
              <div className="form-group"><label>Sort Order</label><input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ flex: 1 }}>
                {saving ? <><Spinner size={16} /> Saving...</> : editing ? 'Update' : 'Create'}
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
