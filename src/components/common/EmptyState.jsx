import React from 'react';
import { SearchX } from 'lucide-react';

function EmptyState({ icon, title = 'Nothing here yet', subtitle }) {
  return (
    <div className="gp-surface gp-animate-in" style={{ padding: 40, textAlign: 'center' }}>
      {icon || <SearchX size={28} color="var(--gp-text-muted)" />}
      <h3 style={{ margin: '12px 0 4px' }}>{title}</h3>
      {subtitle && <p style={{ color: 'var(--gp-text-muted)', margin: 0 }}>{subtitle}</p>}
    </div>
  );
}

export default EmptyState;
