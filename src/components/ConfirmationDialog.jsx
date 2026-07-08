import React from 'react';

export default function ConfirmationDialog({ title, message, confirmText, cancelText, onConfirm, onCancel }) {
  return (
    <div className="modal-backdrop">
      <div className="modal-card" style={{ maxWidth: '400px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '10px', color: 'var(--text-primary)' }}>
          {title}
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5', marginBottom: '24px' }}>
          {message}
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button 
            onClick={onCancel} 
            className="btn btn-secondary" 
            style={{ padding: '10px 18px', fontSize: '0.88rem' }}
          >
            {cancelText || 'Cancel'}
          </button>
          <button 
            onClick={onConfirm} 
            className="btn btn-primary" 
            style={{ 
              padding: '10px 18px', 
              fontSize: '0.88rem', 
              backgroundColor: 'var(--color-error)', 
              borderColor: 'var(--color-error)' 
            }}
          >
            {confirmText || 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
}
