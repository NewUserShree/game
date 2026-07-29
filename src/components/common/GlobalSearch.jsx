import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { useDebounce } from '../../hooks/useDebounce';
import { addRecentSearch } from '../../features/search/searchSlice';
import Modal from '../ui/Modal';
import Input from '../ui/Input';

/**
 * There's no dedicated search endpoint on the data source, so this
 * searches across whatever is already in the Redux store: today's
 * matches, browsed teams, and league groups. It's intentionally scoped —
 * a proper implementation would hit a real search endpoint per entity.
 */
function GlobalSearch({ open, onClose }) {
  const dispatch = useAppDispatch();
  const [raw, setRaw] = useState('');
  const query = useDebounce(raw, 250);

  const matches = useAppSelector((s) => Object.values(s.matches.byId));
  const teams = useAppSelector((s) => Object.values(s.teams.byId));
  const groups = useAppSelector((s) => s.leagues.groups);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { matches: [], teams: [], leagues: [] };

    return {
      matches: matches
        .filter(
          (m) =>
            m.homeTeam.name.toLowerCase().includes(q) || m.awayTeam.name.toLowerCase().includes(q)
        )
        .slice(0, 5),
      teams: teams.filter((t) => t.name.toLowerCase().includes(q)).slice(0, 5),
      leagues: groups
        .filter((g) => (g.name || g.title || '').toLowerCase().includes(q))
        .slice(0, 5),
    };
  }, [query, matches, teams, groups]);

  const hasResults = results.matches.length || results.teams.length || results.leagues.length;

  const commit = () => {
    if (raw.trim()) dispatch(addRecentSearch(raw.trim()));
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy="search-title">
      <div style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Search size={18} color="var(--gp-text-muted)" />
          <Input
            autoFocus
            id="search-title"
            placeholder="Search teams, players, leagues, matches…"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && commit()}
          />
          <button className="gp-btn gp-btn-ghost gp-btn-sm" onClick={onClose} aria-label="Close search">
            <X size={16} />
          </button>
        </div>

        {query && !hasResults && (
          <p style={{ color: 'var(--gp-text-muted)', fontSize: 14 }}>No matches found for "{query}".</p>
        )}

        {results.matches.length > 0 && (
          <SearchSection title="Matches">
            {results.matches.map((m) => (
              <Link key={m.id} to={`/match/${m.id}`} onClick={onClose} className="gp-search-row">
                {m.homeTeam.name} vs {m.awayTeam.name}
              </Link>
            ))}
          </SearchSection>
        )}

        {results.teams.length > 0 && (
          <SearchSection title="Teams">
            {results.teams.map((t) => (
              <Link key={t.id} to={`/team/${t.id}`} onClick={onClose} className="gp-search-row">
                {t.name}
              </Link>
            ))}
          </SearchSection>
        )}

        {results.leagues.length > 0 && (
          <SearchSection title="Leagues">
            {results.leagues.map((g, i) => (
              <Link key={i} to={`/league`} onClick={onClose} className="gp-search-row">
                {g.name || g.title}
              </Link>
            ))}
          </SearchSection>
        )}
      </div>
    </Modal>
  );
}

function SearchSection({ title, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gp-text-muted)', marginBottom: 6 }}>
        {title}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>{children}</div>
      <style>{`.gp-search-row{padding:8px 10px;border-radius:8px;font-size:14px}.gp-search-row:hover{background:var(--gp-surface-alt)}`}</style>
    </div>
  );
}

export default GlobalSearch;
