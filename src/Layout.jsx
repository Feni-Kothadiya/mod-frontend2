import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from './api/auth';
import { LayoutDashboard, Package, Grid3x3, Image, Flag, Bell, LogOut } from 'lucide-react';

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/mods', label: 'Mods', icon: Package },
  { to: '/categories', label: 'Categories', icon: Grid3x3 },
  { to: '/banners', label: 'Banners', icon: Image },
  { to: '/reports', label: 'Reports', icon: Flag },
  { to: '/campaigns', label: 'Push', icon: Bell },
];

export default function Layout() {
  const { logout } = useAuth();
  const nav = useNavigate();

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{
        width: 220, background: '#1A2940', borderRight: '1px solid #2D3748',
        padding: '20px 0', display: 'flex', flexDirection: 'column',
      }}>
        <h2 style={{ padding: '0 20px', marginBottom: 24, fontSize: 18, fontWeight: 800 }}>
          ⛏️ Admin
        </h2>
        <nav style={{ flex: 1 }}>
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to} to={to} end={to === '/'}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 20px', fontSize: 14, fontWeight: 500,
                color: isActive ? '#00C896' : '#94A3B8',
                background: isActive ? 'rgba(0,200,150,0.08)' : 'transparent',
                borderLeft: isActive ? '3px solid #00C896' : '3px solid transparent',
              })}
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={() => { logout(); nav('/login'); }}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            margin: '0 20px', padding: '10px', background: 'transparent',
            color: '#EF4444', fontSize: 14,
          }}
        >
          <LogOut size={16} /> Logout
        </button>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: 24, overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
}
