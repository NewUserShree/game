import { footballClient, getCached } from './axiosClient';

/**
 * Thin, explicit wrapper around the free football-api service:
 * https://github.com/topaloglusamet/football-api
 *
 * Every function is a single GET against `/futbol.php` — no API key, no
 * write operations. Endpoint shapes are taken from the repo's README; the
 * provider does not publish a machine-readable schema and the doc page
 * blocks automated fetching, so response field names are normalized
 * defensively in `utils/helpers.js` (normalizeMatch). If your real
 * responses use different key names, that's the one place to adjust.
 */

const ENDPOINT = '/futbol.php';

const get = (params = {}) => getCached(footballClient, { url: ENDPOINT, params }).then((r) => r.data);

export const footballApi = {
  // ---- Matches -----------------------------------------------------------
  // date format required by the API: DD/MM/YYYY
  getMatchesByDate: (date) => get({ date }),

  getMatchDetail: (date, id) => get({ date, id }),

  getMatchStatistics: (id) => get({ id, stats: 1 }),

  // ---- Browse / Archive ---------------------------------------------------
  getGroups: () => get({ op: 'groups' }),

  getSeasons: (groupId) => get({ op: 'years', group: groupId }),

  getLeagues: (groupId, year) => get({ op: 'leagues', group: groupId, year }),

  getStandings: (leagueId) => get({ op: 'table', league: leagueId }),

  getFixtures: (leagueId, week) => get({ op: 'fixtures', league: leagueId, week }),

  // ---- Teams ---------------------------------------------------------
  getTeam: (teamId, season) => get({ op: 'team', id: teamId, season }),

  getTeamFixtures: (teamId, season) => get({ op: 'team', id: teamId, season, fixtures: 1 }),
};
