import React from 'react';
import { Link } from 'react-router-dom';

function PlayerCard({ player }) {
  return (
    <Link to={`/player/${player.id}`} className="gp-surface gp-animate-in" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
      {player.photo ? (
        <img src={player.photo} alt="" width={44} height={44} style={{ borderRadius: '50%', objectFit: 'cover' }} loading="lazy" />
      ) : (
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--gp-surface-alt)' }} />
      )}
      <div>
        <div style={{ fontWeight: 700 }}>{player.name}</div>
        <div style={{ fontSize: 12, color: 'var(--gp-text-muted)' }}>
          {player.position} {player.number ? `· #${player.number}` : ''}
        </div>
      </div>
    </Link>
  );
}

export default React.memo(PlayerCard);
