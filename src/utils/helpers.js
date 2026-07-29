import { MATCH_STATUS } from '../constants';

export const classNames = (...args) => args.filter(Boolean).join(' ');

export const buildShareUrl = (path) => `${window.location.origin}${path}`;

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

// GoalPulse date filters use ISO (yyyy-mm-dd) internally (native <input
// type="date">, sorting, etc). The football-api endpoints expect DD/MM/YYYY.
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const isValidIsoDate = (value) => typeof value === 'string' && ISO_DATE_RE.test(value);

export const toApiDate = (isoDate) => {
  if (!isValidIsoDate(isoDate)) {
    throw new Error(`toApiDate expected a "YYYY-MM-DD" string, got: ${JSON.stringify(isoDate)}`);
  }
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
};

export const toIsoDate = (apiDate) => {
  const [d, m, y] = apiDate.split('/');
  return `${y}-${m}-${d}`;
};

// ---------------------------------------------------------------------------
// Response normalization
// ---------------------------------------------------------------------------
// IMPORTANT: samettopaloglu.com/futbol.php does not publish a machine
// readable schema, and its doc page blocks automated fetching, so the exact
// JSON key names below are best-effort guesses based on common conventions
// for this class of API. `pick()` tries several likely key spellings per
// field so the app degrades gracefully instead of crashing on `undefined`.
// If you inspect a real response (browser devtools > Network > futbol.php)
// and find different key names, add them to the candidate lists below —
// that's the only place normalization logic lives.

const pick = (obj, candidates, fallback = undefined) => {
  for (const key of candidates) {
    const value = key.split('.').reduce((acc, k) => acc?.[k], obj);
    if (value !== undefined && value !== null) return value;
  }
  return fallback;
};

const guessStatusBucket = (statusText = '') => {
  const s = String(statusText).toLowerCase();
  if (['ns', 'scheduled', 'not started', "baş." /* upcoming (tr) */].some((t) => s.includes(t))) {
    return MATCH_STATUS.UPCOMING;
  }
  if (['ft', 'finished', 'ended', 'biTTİ', 'bitti'].some((t) => s.includes(t))) {
    return MATCH_STATUS.FINISHED;
  }
  if (s === '' ) return MATCH_STATUS.UPCOMING;
  // Anything else with a running clock (e.g. "45'", "HT", "canlı", "live")
  if (/^\d/.test(s) || ['live', 'canlı', 'ht', "1h", "2h"].some((t) => s.includes(t))) {
    return MATCH_STATUS.LIVE;
  }
  return MATCH_STATUS.UPCOMING;
};

// Normalizes one raw match record (from the daily list, fixtures list, or
// match-detail endpoint) into the shape GoalPulse's UI/state consumes.
export const normalizeMatch = (raw) => {
  const statusText = pick(raw, ['status', 'matchStatus', 'time.status', 'durum'], '');
  return {
    id: pick(raw, ['id', 'matchId', 'eventId']),
    date: pick(raw, ['date', 'matchDate']),
    time: pick(raw, ['time', 'matchTime', 'hour']),
    minute: pick(raw, ['minute', 'elapsed', 'dakika']),
    statusText,
    statusBucket: guessStatusBucket(statusText),
    venue: pick(raw, ['venue', 'stadium', 'stad']),
    referee: pick(raw, ['referee', 'hakem']),
    week: pick(raw, ['week', 'hafta']),
    league: {
      id: pick(raw, ['leagueId', 'league.id']),
      name: pick(raw, ['leagueName', 'league.name', 'league'], 'Unknown League'),
      country: pick(raw, ['country', 'league.country']),
      logo: pick(raw, ['leagueLogo', 'league.logo']),
    },
    homeTeam: {
      id: pick(raw, ['homeId', 'home.id', 'homeTeamId']),
      name: pick(raw, ['home', 'homeTeam', 'homeTeamName', 'home.name'], 'Home'),
      logo: pick(raw, ['homeLogo', 'home.logo']),
    },
    awayTeam: {
      id: pick(raw, ['awayId', 'away.id', 'awayTeamId']),
      name: pick(raw, ['away', 'awayTeam', 'awayTeamName', 'away.name'], 'Away'),
      logo: pick(raw, ['awayLogo', 'away.logo']),
    },
    score: {
      home: pick(raw, ['homeScore', 'home_score', 'score.home', 'homeGoals'], null),
      away: pick(raw, ['awayScore', 'away_score', 'score.away', 'awayGoals'], null),
      halftime: pick(raw, ['halftimeScore', 'ht', 'score.halftime']),
    },
    events: pick(raw, ['events', 'matchEvents'], []),
    statistics: pick(raw, ['statistics', 'stats'], []),
    lineups: pick(raw, ['lineups', 'kadrolar'], null),
    raw,
  };
};

export const normalizeTeam = (raw) => ({
  id: pick(raw, ['id', 'teamId']),
  name: pick(raw, ['name', 'teamName'], 'Team'),
  logo: pick(raw, ['logo', 'crest']),
  coach: pick(raw, ['coach', 'manager', 'teknikDirektor']),
  stadium: pick(raw, ['stadium', 'venue', 'stad']),
  founded: pick(raw, ['founded', 'kurulus']),
  averageAge: pick(raw, ['averageAge', 'avgAge']),
  squad: pick(raw, ['squad', 'players', 'kadro'], []),
  fixtures: pick(raw, ['fixtures', 'matches'], []),
  raw,
});

export const normalizeStandingsRow = (raw, index) => ({
  rank: pick(raw, ['rank', 'position', 'sira'], index + 1),
  teamId: pick(raw, ['teamId', 'team.id']),
  teamName: pick(raw, ['team', 'teamName', 'team.name'], 'Team'),
  teamLogo: pick(raw, ['teamLogo', 'team.logo']),
  played: pick(raw, ['played', 'oynanan', 'P'], 0),
  win: pick(raw, ['win', 'galibiyet', 'W'], 0),
  draw: pick(raw, ['draw', 'beraberlik', 'D'], 0),
  lose: pick(raw, ['lose', 'loss', 'maglubiyet', 'L'], 0),
  goalsFor: pick(raw, ['goalsFor', 'atilanGol', 'GF'], 0),
  goalsAgainst: pick(raw, ['goalsAgainst', 'yenilenGol', 'GA'], 0),
  goalDiff: pick(raw, ['goalDiff', 'averaj', 'GD'], 0),
  points: pick(raw, ['points', 'puan', 'Pts'], 0),
  form: pick(raw, ['form'], []),
});

export const formatMatchTime = (time) => time || '--:--';

export const formatMatchDateLabel = (isoDate) =>
  new Date(isoDate).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });