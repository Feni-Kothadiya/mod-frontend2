import React, { createContext, useContext, useState } from 'react';

const API = 'https://modsapp-backend.onrender.com/api/admin';
const Ctx = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('admin_token'));
  const [admin, setAdmin] = useState(null);

  const login = async (username, password) => {
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    localStorage.setItem('admin_token', data.data.token);
    setToken(data.data.token);
    setAdmin(data.data.admin);
    return data.data;
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    setToken(null);
    setAdmin(null);
  };

  return <Ctx.Provider value={{ token, admin, login, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
