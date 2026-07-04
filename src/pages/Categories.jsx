import React, { useEffect, useState } from 'react';
import { get, post, put, del } from '../api/client';
import { Plus, Trash2, Edit } from 'lucide-react';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import Spinner, { PageLoader } from '../components/Spinner';

const EMPTY = { name: '', icon_url: '', sort_order: 0 };

export default function Categories() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const load = async () => {
    setLoading(true);
    try { const r = await get('/categories'); setCats(r.data); } catch {} finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm({ ...EMPTY }); setShowModal(true); };
  const openEdit = (c) => { setEditing(c.id); setForm({ name: c.name, icon_url: c.icon_url || '', sort_order: c.sort_order }); setShowModal(true); };

  const handleSave = async () => {
    if (!form.name) return setToast({ msg: 'Name required', type: 'error' });
    setSaving(true);
    try {
      if (editing) await put(`/categories/${editing}`, form);
      else await post('/categories', form);
      setShowModal(false); setToast({ msg: editing ? 'Updated!' : 'Created!' }); load();
    } catch (e) { setToast({ msg: e.message, type: 'error' }); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this category?')) return;
    try { await del(`/categories/${id}`); setToast({ msg: 'Deleted' }); load(); }
    catch (e) { setToast({ msg: e.message, type: 'error' }); }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800 }}>Categories</h1>
        <button className="btn-primary" onClick={openCreate}><Plus size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Add</button>
      </div>

      {loading ? <PageLoader /> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table>
            <thead><tr><th>Icon</th><th>Name</th><th>Slug</th><th>Order</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {cats.map((c) => (
                <tr key={c.id}>
                  <td>{c.icon_url ? <img src={c.icon_url} style={{ width: 28, height: 28, borderRadius: 6 }} alt="" /> : '🎮'}</td>
                  <td style={{ fontWeight: 600 }}>{c.name}</td>
                  <td style={{ color: '#94A3B8' }}>{c.slug}</td>
                  <td>{c.sort_order}</td>
                  <td><span className={`badge ${c.is_active ? 'badge-green' : 'badge-red'}`}>{c.is_active ? 'Active' : 'Off'}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                      <button className="btn-secondary btn-sm" onClick={() => openEdit(c)}><Edit size={14} /></button>
                      <button className="btn-danger btn-sm" onClick={() => handleDelete(c.id)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {cats.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', color: '#94A3B8', padding: 48 }}>No categories yet</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <Modal title={editing ? 'Edit Category' : 'New Category'} onClose={() => setShowModal(false)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group"><label>Name *</label><input placeholder="e.g. Weapons" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="form-group"><label>Icon URL</label><input placeholder="https://..." value={form.icon_url} onChange={(e) => setForm({ ...form, icon_url: e.target.value })} /></div>
            {form.icon_url && <img src={form.icon_url} style={{ height: 40, borderRadius: 8 }} alt="" />}
            <div className="form-group"><label>Sort Order</label><input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></div>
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
