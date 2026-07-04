import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { get, del } from '../api/client';
import { Plus, Trash2, Edit, FileDown, Star } from 'lucide-react';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import Spinner, { PageLoader } from '../components/Spinner';

export default function ModsList() {
  const nav = useNavigate();
  const [mods, setMods] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Assets modal
  const [assetsMod, setAssetsMod] = useState(null);
  const [assets, setAssets] = useState([]);
  const [assetForm, setAssetForm] = useState({ asset_type: 'mcaddon', file_name: '', file_url: '', file_size_kb: '' });
  const [addingAsset, setAddingAsset] = useState(false);

  const load = async () => {
    setLoading(true);
    try { const r = await get(`/mods?page=${page}&search=${search}`); setMods(r.data); setTotal(r.total); }
    catch {} finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [page, search]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this mod permanently?')) return;
    try { await del(`/mods/${id}`); setToast({ msg: 'Mod deleted' }); load(); }
    catch (e) { setToast({ msg: e.message, type: 'error' }); }
  };

  // Assets
  const openAssets = async (mod) => {
    setAssetsMod(mod);
    setAssetForm({ asset_type: 'mcaddon', file_name: '', file_url: '', file_size_kb: '' });
    try { const r = await get(`/mods/${mod.post_id}/assets`); setAssets(r.data || []); } catch { setAssets([]); }
  };

  const handleAddAsset = async () => {
    if (!assetForm.file_name || !assetForm.file_url) return setToast({ msg: 'File name and URL required', type: 'error' });
    setAddingAsset(true);
    try {
      const { post: apiPost } = await import('../api/client');
      await apiPost(`/mods/${assetsMod.post_id}/assets`, { ...assetForm, file_size_kb: parseInt(assetForm.file_size_kb) || 0 });
      setAssetForm({ asset_type: 'mcaddon', file_name: '', file_url: '', file_size_kb: '' });
      const r = await get(`/mods/${assetsMod.post_id}/assets`); setAssets(r.data || []);
      setToast({ msg: 'File added!' });
    } catch (e) { setToast({ msg: e.message, type: 'error' }); }
    finally { setAddingAsset(false); }
  };

  const handleDeleteAsset = async (assetId) => {
    if (!confirm('Delete this file?')) return;
    try {
      await del(`/mods/${assetsMod.post_id}/assets/${assetId}`);
      const r = await get(`/mods/${assetsMod.post_id}/assets`); setAssets(r.data || []);
      setToast({ msg: 'File deleted' });
    } catch (e) { setToast({ msg: e.message, type: 'error' }); }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800 }}>Mods <span style={{ color: '#94A3B8', fontSize: 16, fontWeight: 500 }}>({total})</span></h1>
        <div style={{ display: 'flex', gap: 10 }}>
          <input placeholder="Search mods..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: 220 }} />
          <button className="btn-primary" onClick={() => nav('/mods/new')}>
            <Plus size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Add Mod
          </button>
        </div>
      </div>

      {loading ? <PageLoader /> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table>
            <thead><tr><th>Mod</th><th>Category</th><th>Downloads</th><th>Rating</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {mods.map((m) => (
                <tr key={m.post_id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {m.is_featured ? <Star size={14} color="#FFD700" fill="#FFD700" /> : null}
                      <span style={{ fontWeight: 600 }}>{m.title}</span>
                      {m.is_premium ? <span className="badge badge-purple">Premium</span> : null}
                    </div>
                  </td>
                  <td>{m.category_name}</td>
                  <td style={{ fontWeight: 600 }}>{m.downloads}</td>
                  <td>{m.rating}</td>
                  <td><span className={`badge ${m.is_active ? 'badge-green' : 'badge-red'}`}>{m.is_active ? 'Active' : 'Inactive'}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                      <button className="btn-secondary btn-sm" title="Files" onClick={() => openAssets(m)}><FileDown size={14} /></button>
                      <button className="btn-secondary btn-sm" title="Edit" onClick={() => nav(`/mods/${m.post_id}/edit`)}><Edit size={14} /></button>
                      <button className="btn-danger btn-sm" title="Delete" onClick={() => handleDelete(m.post_id)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {mods.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', color: '#94A3B8', padding: 48 }}>No mods found</td></tr>}
            </tbody>
          </table>
          {total > 20 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, padding: 16, borderTop: '1px solid #2D3748' }}>
              <button className="btn-secondary btn-sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>← Prev</button>
              <span style={{ color: '#94A3B8', lineHeight: '28px', fontSize: 13 }}>Page {page}</span>
              <button className="btn-secondary btn-sm" disabled={mods.length < 20} onClick={() => setPage(page + 1)}>Next →</button>
            </div>
          )}
        </div>
      )}

      {/* Assets Modal (keep as modal — it's a quick action) */}
      {assetsMod && (
        <Modal title={`📦 Files — ${assetsMod.title}`} onClose={() => setAssetsMod(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20, padding: 16, background: '#0F1923', borderRadius: 10 }}>
            <div className="form-row">
              <div className="form-group"><label>Type</label>
                <select value={assetForm.asset_type} onChange={(e) => setAssetForm({ ...assetForm, asset_type: e.target.value })}>
                  <option value="mcaddon">mcaddon</option><option value="map">map</option><option value="skin">skin</option>
                  <option value="shader">shader</option><option value="texture">texture</option><option value="resource">resource</option>
                </select>
              </div>
              <div className="form-group"><label>Size (KB)</label><input type="number" placeholder="512" value={assetForm.file_size_kb} onChange={(e) => setAssetForm({ ...assetForm, file_size_kb: e.target.value })} /></div>
            </div>
            <div className="form-group"><label>File Name *</label><input placeholder="sword_pack.mcaddon" value={assetForm.file_name} onChange={(e) => setAssetForm({ ...assetForm, file_name: e.target.value })} /></div>
            <div className="form-group"><label>Download URL *</label><input placeholder="https://..." value={assetForm.file_url} onChange={(e) => setAssetForm({ ...assetForm, file_url: e.target.value })} /></div>
            <button className="btn-primary" onClick={handleAddAsset} disabled={addingAsset}>
              {addingAsset ? <><Spinner size={16} /> Adding...</> : '+ Add File'}
            </button>
          </div>
          {assets.length === 0 ? <p style={{ color: '#94A3B8', textAlign: 'center', padding: 20 }}>No files yet</p> : (
            <table>
              <thead><tr><th>Type</th><th>Name</th><th>Size</th><th>DLs</th><th></th></tr></thead>
              <tbody>{assets.map((a) => (
                <tr key={a.id}>
                  <td><span className="badge badge-green">{a.asset_type}</span></td>
                  <td style={{ fontWeight: 500 }}>{a.file_name}</td>
                  <td style={{ color: '#94A3B8' }}>{a.file_size_kb ? `${a.file_size_kb} KB` : '—'}</td>
                  <td style={{ fontWeight: 600 }}>{a.download_count}</td>
                  <td><button className="btn-danger btn-sm" onClick={() => handleDeleteAsset(a.id)}><Trash2 size={12} /></button></td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </Modal>
      )}

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
