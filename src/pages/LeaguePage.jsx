import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  fetchGroups,
  fetchSeasons,
  fetchLeaguesByGroupYear,
  fetchStandings,
  fetchLeagueFixtures,
  selectGroup,
  selectYear,
  selectLeague,
  selectLeaguesFor,
  selectStandings,
  selectFixtures,
} from '../features/leagues/leaguesSlice';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import StandingsTable from '../components/tables/StandingsTable';
import FixturesTable from '../components/tables/FixturesTable';
import Tabs from '../components/ui/Tabs';

const VIEW_TABS = [
  { value: 'table', label: 'Standings' },
  { value: 'fixtures', label: 'Fixtures & Results' },
];

function LeaguePage() {
  const dispatch = useAppDispatch();
  const { groups, groupsStatus, seasonsByGroup, selectedGroupId, selectedYear, selectedLeagueId, error } =
    useAppSelector((s) => s.leagues);

  const leagues = useAppSelector(selectLeaguesFor(selectedGroupId, selectedYear));
  const standings = useAppSelector(selectStandings(selectedLeagueId));
  const [week, setWeek] = useState(1);
  const fixtures = useAppSelector(selectFixtures(selectedLeagueId, week));
  const [view, setView] = useState('table');

  useEffect(() => {
    dispatch(fetchGroups());
  }, [dispatch]);

  useEffect(() => {
    if (selectedGroupId) dispatch(fetchSeasons(selectedGroupId));
  }, [dispatch, selectedGroupId]);

  useEffect(() => {
    if (selectedGroupId && selectedYear) {
      dispatch(fetchLeaguesByGroupYear({ groupId: selectedGroupId, year: selectedYear }));
    }
  }, [dispatch, selectedGroupId, selectedYear]);

  useEffect(() => {
    if (selectedLeagueId && view === 'table') dispatch(fetchStandings(selectedLeagueId));
  }, [dispatch, selectedLeagueId, view]);

  useEffect(() => {
    if (selectedLeagueId && view === 'fixtures') {
      dispatch(fetchLeagueFixtures({ leagueId: selectedLeagueId, week }));
    }
  }, [dispatch, selectedLeagueId, view, week]);

  const years = seasonsByGroup[selectedGroupId] || [];

  return (
    <div className="gp-animate-in">
      <h1 style={{ fontFamily: 'var(--gp-font-display)', fontSize: 28, marginBottom: 20 }}>Leagues</h1>

      {groupsStatus === 'loading' && <Loader label="Loading leagues…" />}
      {groupsStatus === 'failed' && <ErrorState message={error} onRetry={() => dispatch(fetchGroups())} />}

      {groupsStatus === 'succeeded' && (
        <div className="gp-glass" style={{ padding: 16, marginBottom: 20, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Select
            label="Country / Group"
            value={selectedGroupId ?? ''}
            onChange={(v) => dispatch(selectGroup(v))}
            options={groups.map((g) => ({
              value: g.id ?? g.group,
              label: g.name || g.title || `Group ${g.id ?? g.group}`,
            }))}
          />
          <Select
            label="Season"
            value={selectedYear ?? ''}
            onChange={(v) => dispatch(selectYear(v))}
            options={years.map((y) => ({ value: y, label: String(y) }))}
            disabled={!selectedGroupId}
          />
          <Select
            label="League"
            value={selectedLeagueId ?? ''}
            onChange={(v) => dispatch(selectLeague(v))}
            options={leagues.map((l) => ({ value: l.id ?? l.leagueId, label: l.name || l.title }))}
            disabled={!selectedYear}
          />
        </div>
      )}

      {!selectedLeagueId && (
        <EmptyState title="Pick a league" subtitle="Choose a group, season, and league above to see standings and fixtures." />
      )}

      {selectedLeagueId && (
        <>
          <Tabs tabs={VIEW_TABS} active={view} onChange={setView} />
          <div style={{ marginTop: 16 }}>
            {view === 'table' && (
              standings.length ? <StandingsTable rows={standings} /> : <Loader label="Loading standings…" />
            )}
            {view === 'fixtures' && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <span style={{ fontSize: 13, color: 'var(--gp-text-muted)' }}>Week</span>
                  <input
                    type="number"
                    min={1}
                    className="gp-input"
                    style={{ width: 80 }}
                    value={week}
                    onChange={(e) => setWeek(Number(e.target.value) || 1)}
                  />
                </div>
                {fixtures.length ? <FixturesTable fixtures={fixtures} /> : <Loader label="Loading fixtures…" />}
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function Select({ label, value, onChange, options, disabled }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: 'var(--gp-text-muted)' }}>
      {label}
      <select
        className="gp-input"
        style={{ width: 200 }}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default LeaguePage;

