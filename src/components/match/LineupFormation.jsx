import React from 'react';

function LineupFormation({ lineups }) {
  if (!lineups) {
    return <p style={{ color: 'var(--gp-text-muted)', fontSize: 14 }}>Lineups not published yet.</p>;
  }

  const sides = Array.isArray(lineups) ? lineups : [lineups.home, lineups.away];

  return (
    <div className="gp-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
      {sides.filter(Boolean).map((side, i) => (
        <div key={i} className="gp-surface" style={{ padding: 14 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>{side.team || side.teamName}</div>
          <div style={{ fontSize: 12, color: 'var(--gp-text-muted)', marginBottom: 10 }}>
            Formation: {side.formation || '—'}
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Starting XI</div>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {(side.startXI || side.starters || []).map((p, idx) => (
              <li key={idx} style={{ fontSize: 13, marginBottom: 3 }}>
                {p.number ? `${p.number}. ` : ''}
                {p.name || p.player}
              </li>
            ))}
          </ul>
          {(side.substitutes || side.bench)?.length > 0 && (
            <>
              <div style={{ fontSize: 13, fontWeight: 600, margin: '10px 0 6px' }}>Bench</div>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {(side.substitutes || side.bench).map((p, idx) => (
                  <li key={idx} style={{ fontSize: 13, marginBottom: 3, color: 'var(--gp-text-muted)' }}>
                    {p.name || p.player}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default React.memo(LineupFormation);
