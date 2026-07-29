// Central place for magic strings/numbers so nothing is hard-coded inline.

export const MATCH_STATUS = {
  LIVE: 'LIVE',
  UPCOMING: 'UPCOMING',
  FINISHED: 'FINISHED',
};

export const EVENT_TYPE = {
  GOAL: 'goal',
  YELLOW_CARD: 'yellow_card',
  RED_CARD: 'red_card',
  SUBSTITUTION: 'substitution',
  PENALTY: 'penalty',
};

export const NOTIFICATION_TYPE = {
  GOAL: 'GOAL',
  MATCH_START: 'MATCH_START',
  MATCH_END: 'MATCH_END',
  YELLOW_CARD: 'YELLOW_CARD',
  RED_CARD: 'RED_CARD',
  PENALTY: 'PENALTY',
  MATCH_REMINDER: 'MATCH_REMINDER',
};

// The football-api data source has no push/streaming feed of its own — it's
// a plain GET JSON endpoint. GoalPulse's Socket.IO layer is the real-time
// transport: a lightweight backend gateway (not part of this repo) polls
// the GET endpoints on the server side and re-broadcasts diffs over these
// socket events, so the browser never has to poll.
export const SOCKET_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  MATCH_UPDATE: 'match:update',
  MATCH_EVENT: 'match:event',
  MATCH_STATS: 'match:stats',
  NOTIFICATION: 'notification:new',
  SUBSCRIBE_MATCH: 'match:subscribe',
  UNSUBSCRIBE_MATCH: 'match:unsubscribe',
};

export const THEME = {
  LIGHT: 'light',
  DARK: 'dark',
};

export const PAGE_SIZE = 12;

// Groups (countries/categories) are discovered dynamically via
// footballApi.getGroups() — there's no fixed list of numeric league IDs in
// this API, so leagues are browsed as Group -> Season -> League rather than
// hard-coded.
export const DEFAULT_GROUP_ID = 22; // sensible default (Türkiye) until groups load

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'tr', label: 'Türkçe' },
];
