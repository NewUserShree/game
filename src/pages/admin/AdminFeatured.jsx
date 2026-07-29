import React from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleFavoriteLeague, toggleFavoriteTeam } from '../../features/favorites/favoritesSlice';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/ui/Button';

function AdminFeatured() {
  const dispatch = useAppDispatch();
  const { leagues, teams } = useAppSelector((s) => s.favorites);
  const byId = useAppSelector((s) => s.matches.byId);
  const teamById = useAppSelector((s) => s.teams.byId);

  const leagueNames = leagues.map((id) => {
    const match = Object.values(byId).find((m) => m.league.id === id);
    return { id, name: match?.league.name || `League ${id}` };
  });

  const teamNames = teams.map((id) => ({ id, name: teamById[id]?.name || `Team ${id}` }));

  return (
    <div className="gp-animate-in">
      <h1 style={{ fontFamily: 'var(--gp-font-display)', fontSize: 26, marginBottom: 20 }}>Featured</h1>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 16, marginBottom: 12 }}>Featured Leagues</h2>
        {leagueNames.length === 0 && <EmptyState title="No featured leagues yet" subtitle="Star a league from the Matches admin screen." />}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {leagueNames.map((l) => (
            <div key={l.id} className="gp-surface" style={{ padding: 12, display: 'flex', justifyContent: 'space-between' }}>
              <span>{l.name}</span>
              <Button size="sm" variant="ghost" onClick={() => dispatch(toggleFavoriteLeague(l.id))}>
                Remove
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: 16, marginBottom: 12 }}>Featured Teams</h2>
        {teamNames.length === 0 && <EmptyState title="No featured teams yet" subtitle="Favorite a team from its team page." />}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {teamNames.map((t) => (
            <div key={t.id} className="gp-surface" style={{ padding: 12, display: 'flex', justifyContent: 'space-between' }}>
              <span>{t.name}</span>
              <Button size="sm" variant="ghost" onClick={() => dispatch(toggleFavoriteTeam(t.id))}>
                Remove
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminFeatured;
