import React from 'react';

function Loader({ label = 'Loading…' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 24, justifyContent: 'center' }}>
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: '50%',
          border: '3px solid var(--gp-border)',
          borderTopColor: 'var(--gp-primary)',
          animation: 'gp-spin 0.7s linear infinite',
        }}
      />
      <span className="gp-sr-only">{label}</span>
      <style>{`@keyframes gp-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default Loader;
