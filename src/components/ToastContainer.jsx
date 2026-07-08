import React, { useState, useEffect } from 'react';
import { toast } from '../utils/toast';

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleToast = (newToast) => {
      setToasts((prev) => [...prev, newToast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 3500); // dismiss after 3.5s
    };

    return toast.subscribe(handleToast);
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div style={styles.container}>
      {toasts.map((t) => {
        let bg = 'var(--bg-secondary)';
        let border = '1px solid var(--card-border)';
        let color = 'var(--text-primary)';
        let icon = 'ℹ️';

        if (t.type === 'success') {
          bg = 'var(--color-success-bg)';
          border = '1px solid var(--color-success)';
          color = 'var(--color-success)';
          icon = '✅';
        } else if (t.type === 'error') {
          bg = 'var(--color-error-bg)';
          border = '1px solid var(--color-error)';
          color = 'var(--color-error)';
          icon = '❌';
        } else if (t.type === 'warning') {
          bg = 'var(--color-warning-bg)';
          border = '1px solid var(--color-warning)';
          color = 'var(--color-warning)';
          icon = '⚠️';
        }

        return (
          <div key={t.id} style={{ ...styles.toastCard, background: bg, border, color }} onClick={() => removeToast(t.id)}>
            <span style={{ marginRight: '8px' }}>{icon}</span>
            <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{t.message}</span>
            <button style={styles.closeBtn}>&times;</button>
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed',
    top: '20px',
    right: '20px',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    maxWidth: '350px',
    width: 'calc(100% - 40px)',
  },
  toastCard: {
    padding: '12px 16px',
    borderRadius: '10px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    cursor: 'pointer',
    animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    backdropFilter: 'blur(8px)',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'inherit',
    fontSize: '1.2rem',
    cursor: 'pointer',
    padding: '0 0 0 12px',
    lineHeight: 1,
    opacity: 0.7,
  }
};
