import React from 'react';
import { Link } from 'react-router-dom';

function TeamCard({ team }) {
  return (
    <Link to={`/team/${team.id}`} className="gp-surface gp-animate-in" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
      {team.logo ? (
        <img src={team.logo} alt="" width={40} height={40} style={{ borderRadius: 10 }} loading="lazy" />
      ) : (
        <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--gp-surface-alt)' }} />
      )}
      <div>
        <div style={{ fontWeight: 700 }}>{team.name}</div>
        {team.stadium && <div style={{ fontSize: 12, color: 'var(--gp-text-muted)' }}>{team.stadium}</div>}
      </div>
    </Link>
  );
}

export default React.memo(TeamCard);
