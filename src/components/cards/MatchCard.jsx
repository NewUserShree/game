import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';
import Badge from '../ui/Badge';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleFavoriteTeam } from '../../features/favorites/favoritesSlice';
import { MATCH_STATUS } from '../../constants';
import { formatMatchTime } from '../../utils/helpers';

function TeamRow({ team, isWinner }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, opacity: isWinner === false ? 0.6 : 1 }}>
      {team.logo ? (
        <img src={team.logo} alt="" width={24} height={24} style={{ borderRadius: 6 }} loading="lazy" />
      ) : (
        <div className="gp-surface-alt" style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--gp-surface-alt)' }} />
      )}
      <span style={{ fontSize: 14, fontWeight: isWinner ? 700 : 500 }}>{team.name}</span>
    </div>
  );
}

function MatchCard({ match }) {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector((s) => s.favorites.teams.includes(match.homeTeam.id));

  const isLive = match.statusBucket === MATCH_STATUS.LIVE;
  const isFinished = match.statusBucket === MATCH_STATUS.FINISHED;
  const showScore = isLive || isFinished;

  return (
    <Link to={`/match/${match.id}`} className="gp-surface gp-animate-in" style={{ display: 'block', padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 12, color: 'var(--gp-text-muted)', fontWeight: 600 }}>
          {match.league.name}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Badge bucket={match.statusBucket}>
            {isLive ? `${match.minute ?? ''}'` : isFinished ? 'FT' : formatMatchTime(match.time)}
          </Badge>
          <button
            aria-label="Toggle favorite team"
            onClick={(e) => {
              e.preventDefault();
              dispatch(toggleFavoriteTeam(match.homeTeam.id));
            }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}
          >
            <Star size={16} fill={isFavorite ? 'var(--gp-warning)' : 'none'} color="var(--gp-warning)" />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <TeamRow team={match.homeTeam} isWinner={showScore ? match.homeTeam.winner : undefined} />
          {showScore && <strong>{match.score.home ?? '-'}</strong>}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <TeamRow team={match.awayTeam} isWinner={showScore ? match.awayTeam.winner : undefined} />
          {showScore && <strong>{match.score.away ?? '-'}</strong>}
        </div>
      </div>

      {match.venue && (
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--gp-text-muted)' }}>
          <MapPin size={12} /> {match.venue}
        </div>
      )}
    </Link>
  );
}

export default React.memo(MatchCard);
