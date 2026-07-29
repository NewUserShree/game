import React from 'react';

function StatRow({ label, home, away, maxIsPercent }) {
  const h = Number(home) || 0;
  const a = Number(away) || 0;
  const total = h + a || 1;
  const homePct = maxIsPercent ? h : (h / total) * 100;
  const awayPct = maxIsPercent ? a : (a / total) * 100;

  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
        <strong>{home}{maxIsPercent ? '%' : ''}</strong>
        <span style={{ color: 'var(--gp-text-muted)' }}>{label}</span>
        <strong>{away}{maxIsPercent ? '%' : ''}</strong>
      </div>
      <div style={{ display: 'flex', height: 6, borderRadius: 6, overflow: 'hidden', background: 'var(--gp-surface-alt)' }}>
        <div style={{ width: `${homePct}%`, background: 'var(--gp-primary)' }} />
        <div style={{ width: `${awayPct}%`, background: 'var(--gp-accent)', marginLeft: 'auto' }} />
      </div>
    </div>
  );
}

function MatchStatistics({ statistics }) {
  if (!statistics) {
    return <p style={{ color: 'var(--gp-text-muted)', fontSize: 14 }}>Statistics not available yet.</p>;
  }

  // Defensive: accept either a flat object { possession: {home, away}, ... }
  // or an array of { type, home, away } — normalize both to rows.
  const rows = Array.isArray(statistics)
    ? statistics.map((s) => ({ label: s.type || s.label, home: s.home, away: s.away }))
    : Object.entries(statistics).map(([key, val]) => ({
        label: key,
        home: val?.home ?? val?.[0],
        away: val?.away ?? val?.[1],
      }));

  if (!rows.length) {
    return <p style={{ color: 'var(--gp-text-muted)', fontSize: 14 }}>Statistics not available yet.</p>;
  }

  return (
    <div>
      {rows.map((r, i) => (
        <StatRow
          key={i}
          label={r.label}
          home={r.home ?? 0}
          away={r.away ?? 0}
          maxIsPercent={String(r.label).toLowerCase().includes('possession')}
        />
      ))}
    </div>
  );
}

export default React.memo(MatchStatistics);
