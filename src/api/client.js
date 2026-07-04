const API = 'https://modsapp-backend.onrender.com/api/admin';

export const apiFetch = async (path, options = {}) => {
  const token = localStorage.getItem('admin_token');
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export const get = (path) => apiFetch(path);
export const post = (path, body) => apiFetch(path, { method: 'POST', body: JSON.stringify(body) });
export const put = (path, body) => apiFetch(path, { method: 'PUT', body: JSON.stringify(body) });
export const patch = (path, body) => apiFetch(path, { method: 'PATCH', body: JSON.stringify(body) });
export const del = (path) => apiFetch(path, { method: 'DELETE' });
