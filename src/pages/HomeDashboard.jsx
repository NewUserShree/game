import React, { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  fetchMatchesByDate,
  fetchRecentMatches,
  setQuery,
  setDateFilter,
  setStatusFilter,
  nextPage,
  selectFilteredMatches,
} from '../features/matches/matchesSlice';
import { useDebounce } from '../hooks/useDebounce';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import MatchCard from '../components/cards/MatchCard';
import SkeletonGrid from '../components/common/SkeletonGrid';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import Input from '../components/ui/Input';
import Tabs from '../components/ui/Tabs';
import { Search } from 'lucide-react';

const STATUS_TABS = [
  { value: 'ALL', label: 'All' },
  { value: 'LIVE', label: 'Live' },
  { value: 'UPCOMING', label: 'Upcoming' },
  { value: 'FINISHED', label: 'Finished' },
];

function HomeDashboard() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { status, error, filters } = useAppSelector((s) => s.matches);
  const { total, items } = useAppSelector(selectFilteredMatches);

  const [queryInput, setQueryInput] = React.useState(filters.query);
  const debouncedQuery = useDebounce(queryInput, 350);

  useEffect(() => {
    dispatch(setQuery(debouncedQuery));
  }, [debouncedQuery, dispatch]);

  useEffect(() => {
    if (filters.date) {
      dispatch(fetchMatchesByDate(filters.date));
    } else {
      dispatch(fetchRecentMatches());
    }
  }, [dispatch, filters.date]);

  const loadMore = useCallback(() => {
    if (items.length < total) dispatch(nextPage());
  }, [dispatch, items.length, total]);

  const sentinelRef = useInfiniteScroll(loadMore, { enabled: status === 'succeeded' });

  const hasMore = items.length < total;

  return (
    <div className="gp-animate-in">
      <section style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--gp-font-display)', fontSize: 30, margin: '0 0 4px' }}>
          {t('dashboard.title', 'Live Football Scores')}
        </h1>
        <p style={{ color: 'var(--gp-text-muted)', margin: 0 }}>
          {t('dashboard.subtitle', 'Real-time scores, stats and standings — all in one place.')}
        </p>
      </section>

      <section
        className="gp-glass"
        style={{ padding: 16, marginBottom: 20, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}
      >
        <div style={{ position: 'relative', flex: '1 1 260px' }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gp-text-muted)' }}
          />
          <Input
            style={{ paddingLeft: 34 }}
            placeholder={t('dashboard.searchPlaceholder', 'Search team or league…')}
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
          />
        </div>

        <Input
          type="date"
          style={{ width: 170 }}
          value={filters.date}
          onChange={(e) => dispatch(setDateFilter(e.target.value))}
        />

        <Tabs
          tabs={STATUS_TABS}
          active={filters.statusBucket}
          onChange={(v) => dispatch(setStatusFilter(v))}
        />
      </section>

      {status === 'loading' && items.length === 0 && <SkeletonGrid count={9} />}

      {status === 'failed' && (
        <ErrorState message={error} onRetry={() => dispatch(fetchMatchesByDate(filters.date))} />
      )}

      {status === 'succeeded' && items.length === 0 && (
        <EmptyState
          title={filters.date ? t('dashboard.empty', 'No matches for this filter') : t('dashboard.noDate', 'No date selected')}
          subtitle={
            filters.date
              ? 'Try another date or clear filters.'
              : 'Select a date to load matches.'
          }
        />
      )}

      {items.length > 0 && (
        <>
          <div className="gp-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {items.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
          {hasMore && (
            <div ref={sentinelRef} style={{ marginTop: 24 }}>
              <SkeletonGrid count={3} />
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default HomeDashboard;