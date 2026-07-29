import React from 'react';

function SkeletonCard() {
  return (
    <div className="gp-surface" style={{ padding: 16 }}>
      <div className="gp-skeleton" style={{ height: 14, width: '40%', marginBottom: 12 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <div className="gp-skeleton" style={{ width: 28, height: 28, borderRadius: '50%' }} />
        <div className="gp-skeleton" style={{ height: 12, flex: 1 }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="gp-skeleton" style={{ width: 28, height: 28, borderRadius: '50%' }} />
        <div className="gp-skeleton" style={{ height: 12, flex: 1 }} />
      </div>
    </div>
  );
}

export default React.memo(SkeletonCard);
