import React, { useEffect, useState } from 'react';
import { get } from '../api/client';
import { PageLoader } from '../components/Spinner';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    get('/dashboard').then((res) => setData(res.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;
  if (!data) return <p style={{ color: '#94A3B8', textAlign: 'center', padding: 48 }}>Failed to load dashboard</p>;

  const s = data.stats;

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Dashboard</h1>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        <Stat label="Total Mods" value={s.total_mods} />
        <Stat label="Total Users" value={s.total_users} />
        <Stat label="Downloads Today" value={s.downloads_today} />
        <Stat label="DAU" value={s.dau} />
        <Stat label="Total Downloads" value={s.total_downloads || 0} />
        <Stat label="Ad Events Today" value={s.ad_events_today} />
        <Stat label="Categories" value={s.total_categories} />
        <Stat label="Pending Reports" value={s.pending_reports} color={s.pending_reports > 0 ? '#EF4444' : undefined} />
      </div>

      {/* Downloads Trend */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 16, fontWeight: 700 }}>📈 Downloads (7 days)</h3>
        {data.downloadsTrend.length === 0 ? (
          <p style={{ color: '#94A3B8', textAlign: 'center', padding: 24 }}>No download data yet</p>
        ) : (
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 140 }}>
            {data.downloadsTrend.map((d) => {
              const max = Math.max(...data.downloadsTrend.map(x => x.count), 1);
              const h = Math.max((d.count / max) * 120, 4);
              return (
                <div key={d.date} style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: '#E8F4F8', fontWeight: 600, marginBottom: 4 }}>{d.count}</div>
                  <div style={{ height: h, background: 'linear-gradient(180deg, #00C896, #00896a)', borderRadius: 4 }} />
                  <span style={{ fontSize: 10, color: '#94A3B8', marginTop: 4, display: 'block' }}>{d.date?.slice(5)}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Top Mods + Top Searches */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="card">
          <h3 style={{ marginBottom: 14, fontWeight: 700 }}>🏆 Top Mods</h3>
          {data.topMods.length === 0 ? <p style={{ color: '#94A3B8', textAlign: 'center' }}>No data</p> : (
            <table>
              <thead><tr><th>Mod</th><th>Downloads</th></tr></thead>
              <tbody>{data.topMods.map((m) => <tr key={m.post_id}><td style={{ fontWeight: 500 }}>{m.title}</td><td style={{ fontWeight: 700, color: '#00C896' }}>{m.downloads}</td></tr>)}</tbody>
            </table>
          )}
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 14, fontWeight: 700 }}>🔍 Top Searches</h3>
          {data.topSearches.length === 0 ? <p style={{ color: '#94A3B8', textAlign: 'center' }}>No data</p> : (
            <table>
              <thead><tr><th>Query</th><th>Count</th></tr></thead>
              <tbody>{data.topSearches.map((s, i) => <tr key={i}><td>{s.query}</td><td style={{ fontWeight: 600 }}>{s.count}</td></tr>)}</tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, color }) {
  return (
    <div className="card stat">
      <h3 style={{ color: color || '#00C896' }}>{value ?? 0}</h3>
      <p>{label}</p>
    </div>
  );
}
