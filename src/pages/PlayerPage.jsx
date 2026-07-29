import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { selectPlayer } from '../features/players/playersSlice';
import { toggleFavoritePlayer, selectIsFavoritePlayer } from '../features/favorites/favoritesSlice';
import EmptyState from '../components/common/EmptyState';

function StatBox({ label, value }) {
  return (
    <div className="gp-surface" style={{ padding: 16, textAlign: 'center' }}>
      <div style={{ fontSize: 24, fontWeight: 800, fontFamily: 'var(--gp-font-display)' }}>{value ?? '—'}</div>
      <div style={{ fontSize: 12, color: 'var(--gp-text-muted)' }}>{label}</div>
    </div>
  );
}

function PlayerPage() {
  const { playerId } = useParams();
  const dispatch = useAppDispatch();
  const player = useAppSelector(selectPlayer(playerId));
  const isFavorite = useAppSelector(selectIsFavoritePlayer(playerId));

  if (!player) {
    return (
      <EmptyState
        title="Player not loaded yet"
        subtitle="Open this player from their team's squad page first — this API only exposes player data nested inside a team's squad response."
      />
    );
  }

  return (
    <div className="gp-animate-in">
      <div className="gp-glass" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
        {player.photo ? (
          <img src={player.photo} alt="" width={80} height={80} style={{ borderRadius: '50%', objectFit: 'cover' }} />
        ) : (
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--gp-surface-alt)' }} />
        )}
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: '0 0 6px', fontFamily: 'var(--gp-font-display)', fontSize: 26 }}>{player.name}</h1>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13, color: 'var(--gp-text-muted)' }}>
            {player.position && <span>{player.position}</span>}
            {player.nationality && <span>{player.nationality}</span>}
            {player.age && <span>{player.age} yrs</span>}
            {player.teamId && (
              <Link to={`/team/${player.teamId}`} style={{ color: 'var(--gp-primary)', fontWeight: 600 }}>
                {player.teamName}
              </Link>
            )}
          </div>
        </div>
        <button
          className="gp-btn gp-btn-outline gp-btn-sm"
          onClick={() => dispatch(toggleFavoritePlayer(player.id))}
        >
          <Star size={16} fill={isFavorite ? 'var(--gp-warning)' : 'none'} color="var(--gp-warning)" />
          {isFavorite ? 'Favorited' : 'Add to favorites'}
        </button>
      </div>

      <div className="gp-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' }}>
        <StatBox label="Goals" value={player.goals} />
        <StatBox label="Assists" value={player.assists} />
        <StatBox label="Appearances" value={player.appearances} />
        <StatBox label="Market Value" value={player.marketValue} />
      </div>
    </div>
  );
}

export default PlayerPage;
