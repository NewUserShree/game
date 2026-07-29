import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchTeam, selectTeam } from '../features/teams/teamsSlice';
import { indexPlayersFromSquad } from '../features/players/playersSlice';
import { toggleFavoriteTeam, selectIsFavoriteTeam } from '../features/favorites/favoritesSlice';
import PlayerCard from '../components/cards/PlayerCard';
import FixturesTable from '../components/tables/FixturesTable';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';

function TeamPage() {
  const { teamId } = useParams();
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((s) => s.teams);
  const team = useAppSelector(selectTeam(teamId));
  const isFavorite = useAppSelector(selectIsFavoriteTeam(teamId));

  useEffect(() => {
    dispatch(fetchTeam({ teamId, season: import.meta.env.VITE_DEFAULT_SEASON }));
  }, [dispatch, teamId]);

  useEffect(() => {
    if (team?.squad?.length) {
      dispatch(
        indexPlayersFromSquad({
          teamId: team.id,
          teamName: team.name,
          teamLogo: team.logo,
          squad: team.squad,
        })
      );
    }
  }, [dispatch, team]);

  if (status === 'loading' && !team) return <Loader label="Loading team…" />;
  if (status === 'failed' && !team) return <ErrorState message={error} />;
  if (!team) return null;

  return (
    <div className="gp-animate-in">
      <div className="gp-glass" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
        {team.logo ? (
          <img src={team.logo} alt="" width={72} height={72} style={{ borderRadius: 16 }} />
        ) : (
          <div style={{ width: 72, height: 72, borderRadius: 16, background: 'var(--gp-surface-alt)' }} />
        )}
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: '0 0 6px', fontFamily: 'var(--gp-font-display)', fontSize: 26 }}>{team.name}</h1>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13, color: 'var(--gp-text-muted)' }}>
            {team.coach && <span>Coach: {team.coach}</span>}
            {team.stadium && <span>Stadium: {team.stadium}</span>}
            {team.averageAge && <span>Avg. Age: {team.averageAge}</span>}
          </div>
        </div>
        <button
          className="gp-btn gp-btn-outline gp-btn-sm"
          onClick={() => dispatch(toggleFavoriteTeam(team.id))}
        >
          <Star size={16} fill={isFavorite ? 'var(--gp-warning)' : 'none'} color="var(--gp-warning)" />
          {isFavorite ? 'Favorited' : 'Add to favorites'}
        </button>
      </div>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>Squad</h2>
        {team.squad?.length ? (
          <div className="gp-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
            {team.squad.map((p, i) => (
              <PlayerCard key={p.id ?? i} player={{ ...p, id: p.id ?? `${team.id}-${i}` }} />
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--gp-text-muted)' }}>Squad data not available.</p>
        )}
      </section>

      <section>
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>Fixtures & Recent Form</h2>
        {team.fixtures?.length ? (
          <FixturesTable fixtures={team.fixtures} />
        ) : (
          <p style={{ color: 'var(--gp-text-muted)' }}>No fixture history available.</p>
        )}
      </section>
    </div>
  );
}

export default TeamPage;
