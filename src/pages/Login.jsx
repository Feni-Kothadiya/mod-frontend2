import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../api/auth';
import Spinner from '../components/Spinner';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try { await login(username, password); nav('/'); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <form onSubmit={handleSubmit} style={{
        background: '#1A2940', borderRadius: 16, padding: 36, width: 380,
        border: '1px solid #2D3748', display: 'flex', flexDirection: 'column', gap: 18,
      }}>
        <div style={{ textAlign: 'center', marginBottom: 8 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>⛏️</div>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>ModsApp Admin</h2>
          <p style={{ color: '#94A3B8', fontSize: 13, marginTop: 4 }}>Sign in to manage your mods</p>
        </div>
        {error && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #EF4444', borderRadius: 8, padding: '8px 12px', color: '#EF4444', fontSize: 13, textAlign: 'center' }}>{error}</div>}
        <div className="form-group"><label>Username</label><input placeholder="admin" value={username} onChange={(e) => setUsername(e.target.value)} required /></div>
        <div className="form-group"><label>Password</label><input placeholder="••••••••" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
        <button type="submit" className="btn-primary" disabled={loading} style={{ padding: '12px', fontSize: 15 }}>
          {loading ? <><Spinner size={16} /> Signing in...</> : 'Sign In'}
        </button>
      </form>
    </div>
  );
}
