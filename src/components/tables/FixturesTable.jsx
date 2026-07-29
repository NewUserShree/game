import React from 'react';
import { Link } from 'react-router-dom';

function FixturesTable({ fixtures }) {
  if (!fixtures?.length) return null;
  return (
    <div className="gp-surface" style={{ padding: 8 }}>
      {fixtures.map((f, i) => (
        <Link
          key={f.id ?? i}
          to={f.id ? `/match/${f.id}` : '#'}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '10px 12px',
            borderBottom: i === fixtures.length - 1 ? 'none' : '1px solid var(--gp-border)',
            fontSize: 13,
          }}
        >
          <span>{f.homeTeam?.name || f.home}</span>
          <span style={{ fontWeight: 700 }}>
            {f.score?.home ?? '-'} : {f.score?.away ?? '-'}
          </span>
          <span>{f.awayTeam?.name || f.away}</span>
        </Link>
      ))}
    </div>
  );
}

export default React.memo(FixturesTable);
