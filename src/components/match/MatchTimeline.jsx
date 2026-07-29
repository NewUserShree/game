import React from 'react';
import { Goal, Square, RefreshCw } from 'lucide-react';

function iconFor(type) {
  const t = String(type).toLowerCase();
  if (t.includes('goal')) return <Goal size={14} color="var(--gp-primary)" />;
  if (t.includes('red')) return <Square size={14} color="var(--gp-danger)" fill="var(--gp-danger)" />;
  if (t.includes('yellow')) return <Square size={14} color="var(--gp-warning)" fill="var(--gp-warning)" />;
  if (t.includes('sub')) return <RefreshCw size={14} color="var(--gp-accent)" />;
  return <Square size={14} color="var(--gp-text-muted)" />;
}

function MatchTimeline({ events }) {
  if (!events?.length) {
    return <p style={{ color: 'var(--gp-text-muted)', fontSize: 14 }}>No events reported yet.</p>;
  }

  const sorted = [...events].sort((a, b) => (a.minute ?? 0) - (b.minute ?? 0));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {sorted.map((e, i) => (
        <div
          key={i}
          className="gp-animate-in"
          style={{
            display: 'flex',
            gap: 12,
            padding: '10px 0',
            borderBottom: i === sorted.length - 1 ? 'none' : '1px solid var(--gp-border)',
          }}
        >
          <span style={{ width: 34, fontWeight: 700, fontSize: 13, color: 'var(--gp-text-muted)' }}>
            {e.minute ?? e.min ?? ''}'
          </span>
          <span>{iconFor(e.type || e.eventType)}</span>
          <div style={{ fontSize: 14 }}>
            <strong>{e.player || e.playerName}</strong>{' '}
            <span style={{ color: 'var(--gp-text-muted)' }}>
              {e.detail || e.type} {e.team ? `· ${e.team}` : ''}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default React.memo(MatchTimeline);
