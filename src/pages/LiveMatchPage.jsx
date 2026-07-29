import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Share2, Copy, MapPin, UserCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchMatchDetail, clearActiveMatch } from '../features/matches/matchesSlice';
import { useMatchSocket } from '../hooks/useSocket';
import Badge from '../components/ui/Badge';
import Tabs from '../components/ui/Tabs';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import MatchTimeline from '../components/match/MatchTimeline';
import MatchStatistics from '../components/match/MatchStatistics';
import LineupFormation from '../components/match/LineupFormation';
import { MATCH_STATUS } from '../constants';
import { buildShareUrl, copyToClipboard } from '../utils/helpers';

const TABS = [
  { value: 'timeline', label: 'Timeline' },
  { value: 'stats', label: 'Statistics' },
  { value: 'lineups', label: 'Lineups' },
];

function LiveMatchPage() {
  const { matchId } = useParams();
  const dispatch = useAppDispatch();
  const { data: match, status, error } = useAppSelector((s) => s.matches.activeMatch);
  const [tab, setTab] = useState('timeline');

  useMatchSocket(matchId);

  useEffect(() => {
    if (!matchId || matchId === 'undefined') return;
    const today = new Date().toISOString().slice(0, 10);
    dispatch(fetchMatchDetail({ isoDate: today, id: matchId }));
    return () => dispatch(clearActiveMatch());
  }, [dispatch, matchId]);

  const handleShare = async () => {
    const url = buildShareUrl(`/match/${matchId}`);
    if (navigator.share) {
      await navigator.share({ title: 'GoalPulse match', url }).catch(() => {});
    } else {
      const ok = await copyToClipboard(url);
      toast(ok ? 'Link copied!' : 'Could not copy link');
    }
  };

  if (status === 'loading') return <Loader label="Loading match…" />;
  if (status === 'failed') return <ErrorState message={error} />;
  if (!match) return null;

  const isLive = match.statusBucket === MATCH_STATUS.LIVE;

  return (
    <div className="gp-animate-in">
      <div className="gp-glass" style={{ padding: 24, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--gp-text-muted)' }}>{match.league.name}</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <Badge bucket={match.statusBucket}>
              {isLive ? `${match.minute ?? ''}' LIVE` : match.statusText || match.statusBucket}
            </Badge>
            <button className="gp-btn gp-btn-ghost gp-btn-sm" onClick={handleShare} aria-label="Share match">
              <Share2 size={16} />
            </button>
            <button
              className="gp-btn gp-btn-ghost gp-btn-sm"
              onClick={async () => {
                const ok = await copyToClipboard(buildShareUrl(`/match/${matchId}`));
                toast(ok ? 'Link copied!' : 'Could not copy link');
              }}
              aria-label="Copy match URL"
            >
              <Copy size={16} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 32 }}>
          <TeamBlock team={match.homeTeam} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--gp-font-display)', fontSize: 44, fontWeight: 800 }}>
              {match.score.home ?? '-'} : {match.score.away ?? '-'}
            </div>
            {match.score.halftime && (
              <div style={{ fontSize: 12, color: 'var(--gp-text-muted)' }}>HT {match.score.halftime}</div>
            )}
          </div>
          <TeamBlock team={match.awayTeam} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 20, fontSize: 13, color: 'var(--gp-text-muted)' }}>
          {match.venue && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={14} /> {match.venue}
            </span>
          )}
          {match.referee && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <UserCheck size={14} /> {match.referee}
            </span>
          )}
        </div>
      </div>

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      <div className="gp-surface gp-animate-in" style={{ padding: 20, marginTop: 16 }}>
        {tab === 'timeline' && <MatchTimeline events={match.events} />}
        {tab === 'stats' && <MatchStatistics statistics={match.statistics} />}
        {tab === 'lineups' && <LineupFormation lineups={match.lineups} />}
      </div>
    </div>
  );
}

function TeamBlock({ team }) {
  return (
    <div style={{ textAlign: 'center', minWidth: 100 }}>
      {team.logo ? (
        <img src={team.logo} alt="" width={56} height={56} style={{ borderRadius: 12 }} />
      ) : (
        <div style={{ width: 56, height: 56, borderRadius: 12, background: 'var(--gp-surface-alt)', margin: '0 auto' }} />
      )}
      <div style={{ fontWeight: 700, marginTop: 8, fontSize: 14 }}>{team.name}</div>
    </div>
  );
}

export default LiveMatchPage;