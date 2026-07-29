import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchMatchesByDate } from '../../features/matches/matchesSlice';
import { toggleFavoriteLeague } from '../../features/favorites/favoritesSlice';
import Badge from '../../components/ui/Badge';
import Loader from '../../components/common/Loader';

/**
 * The underlying data source (futbol.php) is read-only — there's no write
 * endpoint to "edit" a match server-side. This screen is the management
 * surface for what GoalPulse *can* actually control: which matches get
 * pinned as "Featured" in the app (stored via the favorites/featured
 * mechanism, client-side).
 */
function AdminMatches() {
  const dispatch = useAppDispatch();
  const { status, dateIds, byId, filters } = useAppSelector((s) => s.matches);
  const featuredLeagues = useAppSelector((s) => s.favorites.leagues);

  useEffect(() => {
    dispatch(fetchMatchesByDate(filters.date));
  }, [dispatch, filters.date]);

  const matches = dateIds.map((id) => byId[id]).filter(Boolean);

  return (
    <div className="gp-animate-in">
      <h1 style={{ fontFamily: 'var(--gp-font-display)', fontSize: 26, marginBottom: 20 }}>Matches</h1>
      {status === 'loading' && <Loader label="Loading matches…" />}

      <div className="gp-surface">
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: 'left', color: 'var(--gp-text-muted)' }}>
              <th style={cell}>Match</th>
              <th style={cell}>League</th>
              <th style={cell}>Status</th>
              <th style={cell}>Featured league?</th>
            </tr>
          </thead>
          <tbody>
            {matches.map((m) => (
              <tr key={m.id} style={{ borderTop: '1px solid var(--gp-border)' }}>
                <td style={cell}>
                  {m.homeTeam.name} vs {m.awayTeam.name}
                </td>
                <td style={cell}>{m.league.name}</td>
                <td style={cell}>
                  <Badge bucket={m.statusBucket}>{m.statusBucket}</Badge>
                </td>
                <td style={cell}>
                  <input
                    type="checkbox"
                    checked={featuredLeagues.includes(m.league.id)}
                    onChange={() => dispatch(toggleFavoriteLeague(m.league.id))}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const cell = { padding: '10px 14px' };

export default AdminMatches;
