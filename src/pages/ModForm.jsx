import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { get, post, put } from '../api/client';
import { ArrowLeft, Save, Eye } from 'lucide-react';
import Toast from '../components/Toast';
import Spinner, { PageLoader } from '../components/Spinner';

export default function ModForm() {
  const { id } = useParams(); // undefined = create, string = edit
  const isEdit = !!id;
  const nav = useNavigate();

  const [form, setForm] = useState({
    title: '', category_id: '', description: '', version: '1.0',
    thumb_image: '', is_premium: 0, is_featured: 0, is_active: 1,
    compatibility: 'Bedrock 1.20+', tags: '', sub_images: [],
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [newImageUrl, setNewImageUrl] = useState('');

  // Load categories
  useEffect(() => {
    get('/categories').then((r) => setCategories(r.data)).catch(() => {});
  }, []);

  // Load mod data if editing — use detail endpoint for complete data
  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    get(`/mods/${id}`).then((r) => {
      const mod = r.data?.mod || r.data;
      if (mod) {
        setForm({
          title: mod.title || '',
          category_id: mod.category_id || '',
          description: mod.description || '',
          version: mod.version || '1.0',
          thumb_image: mod.thumb_image || '',
          is_premium: mod.is_premium ?? 0,
          is_featured: mod.is_featured ?? 0,
          is_active: mod.is_active ?? 1,
          compatibility: mod.compatibility || 'Bedrock 1.20+',
          tags: Array.isArray(mod.tags) ? mod.tags.join(', ') : (mod.tags || ''),
          sub_images: Array.isArray(mod.sub_images) ? mod.sub_images : [],
        });
      }
    }).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  const set = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleSave = async () => {
    if (!form.title) return setToast({ msg: 'Title is required', type: 'error' });
    if (!form.category_id) return setToast({ msg: 'Category is required', type: 'error' });

    setSaving(true);
    try {
      const body = {
        ...form,
        tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
        sub_images: form.sub_images || [],
      };

      if (isEdit) {
        await put(`/mods/${id}`, body);
        setToast({ msg: 'Mod updated successfully!' });
      } else {
        await post('/mods', body);
        setToast({ msg: 'Mod created successfully!' });
        setTimeout(() => nav('/mods'), 1000);
      }
    } catch (e) {
      setToast({ msg: e.message, type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
        <button className="btn-secondary btn-sm" onClick={() => nav('/mods')} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <ArrowLeft size={16} /> Back
        </button>
        <h1 style={{ fontSize: 24, fontWeight: 800, flex: 1 }}>
          {isEdit ? 'Edit Mod' : 'Create New Mod'}
        </h1>
      </div>

      {/* Form Card */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Title */}
        <div className="form-group">
          <label>Title *</label>
          <input
            placeholder="e.g. Diamond Sword Pack"
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            style={{ fontSize: 16, padding: '12px 14px' }}
          />
        </div>

        {/* Category */}
        <div className="form-group">
          <label>Category *</label>
          <select value={form.category_id} onChange={(e) => set('category_id', e.target.value)} style={{ padding: '12px 14px' }}>
            <option value="">Select a category...</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        {/* Description */}
        <div className="form-group">
          <label>Description</label>
          <textarea
            placeholder="What does this mod do? Describe features, compatibility, etc."
            rows={5}
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
          />
        </div>

        {/* Thumbnail */}
        <div className="form-group">
          <label>Thumbnail Image URL</label>
          <input placeholder="https://cdn.example.com/image.jpg" value={form.thumb_image} onChange={(e) => set('thumb_image', e.target.value)} />
          {form.thumb_image && (
            <div style={{ marginTop: 8, borderRadius: 10, overflow: 'hidden', border: '1px solid #2D3748', maxWidth: 320 }}>
              <img src={form.thumb_image} style={{ width: '100%', height: 180, objectFit: 'cover' }} alt="Preview" onError={(e) => e.target.style.display = 'none'} />
            </div>
          )}
        </div>

        {/* Screenshots / Sub Images */}
        <div className="form-group">
          <label>Screenshots ({form.sub_images.length}/8)</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              placeholder="Paste screenshot URL and click Add"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  if (newImageUrl.trim() && form.sub_images.length < 8) {
                    set('sub_images', [...form.sub_images, newImageUrl.trim()]);
                    setNewImageUrl('');
                  }
                }
              }}
              style={{ flex: 1 }}
            />
            <button
              className="btn-primary btn-sm"
              disabled={!newImageUrl.trim() || form.sub_images.length >= 8}
              onClick={() => {
                if (newImageUrl.trim()) {
                  set('sub_images', [...form.sub_images, newImageUrl.trim()]);
                  setNewImageUrl('');
                }
              }}
            >+ Add</button>
          </div>
          {form.sub_images.length > 0 && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
              {form.sub_images.map((url, i) => (
                <div key={i} style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', border: '1px solid #2D3748' }}>
                  <img src={url} style={{ width: 120, height: 75, objectFit: 'cover', display: 'block' }} alt={`Screenshot ${i + 1}`} onError={(e) => e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="75"><rect fill="%232D3748" width="120" height="75"/><text x="50%" y="50%" fill="%2394A3B8" font-size="10" text-anchor="middle" dy=".3em">Error</text></svg>'} />
                  <button
                    onClick={() => set('sub_images', form.sub_images.filter((_, j) => j !== i))}
                    style={{
                      position: 'absolute', top: 4, right: 4,
                      width: 20, height: 20, borderRadius: 10,
                      background: 'rgba(239,68,68,0.9)', color: '#fff',
                      border: 'none', cursor: 'pointer', fontSize: 12,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >✕</button>
                </div>
              ))}
            </div>
          )}
          <p style={{ fontSize: 11, color: '#4A5568', marginTop: 4 }}>Add up to 8 screenshot URLs. Press Enter or click Add.</p>
        </div>

        {/* Row: Version + Compatibility */}
        <div className="form-row">
          <div className="form-group">
            <label>Version</label>
            <input value={form.version} onChange={(e) => set('version', e.target.value)} />
          </div>
          <div className="form-group">
            <label>Compatibility</label>
            <input value={form.compatibility} onChange={(e) => set('compatibility', e.target.value)} placeholder="Bedrock 1.20+" />
          </div>
        </div>

        {/* Tags */}
        <div className="form-group">
          <label>Tags (comma separated)</label>
          <input placeholder="weapons, diamond, sword, pvp" value={form.tags} onChange={(e) => set('tags', e.target.value)} />
          {form.tags && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
              {form.tags.split(',').map((t, i) => t.trim() && (
                <span key={i} className="badge badge-green">{t.trim()}</span>
              ))}
            </div>
          )}
        </div>

        {/* Toggles */}
        <div style={{ display: 'flex', gap: 24, padding: '12px 0', borderTop: '1px solid #2D3748' }}>
          <Toggle label="Premium" sublabel="Requires rewarded ad to unlock" checked={!!form.is_premium} onChange={(v) => set('is_premium', v ? 1 : 0)} color="#7B61FF" />
          <Toggle label="Featured" sublabel="Shows in home slider" checked={!!form.is_featured} onChange={(v) => set('is_featured', v ? 1 : 0)} color="#FFD700" />
          <Toggle label="Active" sublabel="Visible in app" checked={!!form.is_active} onChange={(v) => set('is_active', v ? 1 : 0)} color="#00C896" />
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12, paddingTop: 8 }}>
          <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ flex: 1, padding: '14px', fontSize: 15 }}>
            {saving ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Spinner size={18} /> {isEdit ? 'Updating...' : 'Creating...'}
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Save size={18} /> {isEdit ? 'Update Mod' : 'Create Mod'}
              </span>
            )}
          </button>
          <button className="btn-secondary" onClick={() => nav('/mods')} style={{ padding: '14px 24px' }}>Cancel</button>
        </div>
      </div>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

/** Custom toggle switch */
function Toggle({ label, sublabel, checked, onChange, color = '#00C896' }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', flex: 1 }}>
      <div
        onClick={() => onChange(!checked)}
        style={{
          width: 44, height: 24, borderRadius: 12, position: 'relative',
          background: checked ? color : '#2D3748', transition: 'background 0.2s',
          flexShrink: 0,
        }}
      >
        <div style={{
          width: 18, height: 18, borderRadius: 9, background: '#fff',
          position: 'absolute', top: 3,
          left: checked ? 23 : 3, transition: 'left 0.2s',
        }} />
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#E8F4F8' }}>{label}</div>
        {sublabel && <div style={{ fontSize: 11, color: '#94A3B8' }}>{sublabel}</div>}
      </div>
    </label>
  );
}
