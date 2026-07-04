import React, { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, []);

  if (!message) return null;
  return <div className={`toast ${type === 'error' ? 'error' : ''}`}>{message}</div>;
}
