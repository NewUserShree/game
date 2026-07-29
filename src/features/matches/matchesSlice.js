import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { footballApi } from '../../api/footballApi';
import { normalizeMatch, toApiDate, isValidIsoDate } from '../../utils/helpers';
import { PAGE_SIZE, MATCH_STATUS } from '../../constants';

// The daily list endpoint (`?date=DD/MM/YYYY`) is also GoalPulse's source
// for "live" matches — there's no separate live-only endpoint on this API,
// so live matches are simply today's list filtered by statusBucket.
const getPastIsoDates = (days) => {
  const today = new Date();
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    return date.toISOString().slice(0, 10);
  });
};

export const fetchMatchesByDate = createAsyncThunk(
  'matches/fetchByDate',
  async (isoDate, { rejectWithValue }) => {
    if (!isValidIsoDate(isoDate)) {
      // Guard rail: never let a missing/invalid date reach the network as
      // ?date=undefined/undefined/undefined — fail fast with a clear reason.
      return rejectWithValue(`No date selected (got: ${JSON.stringify(isoDate)}).`);
    }
    try {
      const res = await footballApi.getMatchesByDate(toApiDate(isoDate));
      const list = Array.isArray(res) ? res : res?.matches || res?.data || res?.response || [];
      return list.map(normalizeMatch);
    } catch (err) {
      if (err.status === 404) {
        return [];
      }
      return rejectWithValue(err.message);
    }
  }
);

export const fetchRecentMatches = createAsyncThunk(
  'matches/fetchRecent',
  async (_, { rejectWithValue }) => {
    try {
      const isoDates = getPastIsoDates(7);
      const results = await Promise.all(
        isoDates.map(async (date) => {
          try {
            const res = await footballApi.getMatchesByDate(toApiDate(date));
            return Array.isArray(res) ? res : res?.matches || res?.data || res?.response || [];
          } catch (err) {
            if (err.status === 404) return [];
            throw err;
          }
        })
      );
      return results.flat().map(normalizeMatch);
    } catch (err) {
      return rejectWithValue(err.message || 'Unable to load recent matches.');
    }
  }
);

export const fetchMatchDetail = createAsyncThunk(
  'matches/fetchDetail',
  async ({ isoDate, id }, { rejectWithValue }) => {
    if (!isValidIsoDate(isoDate) || id === undefined || id === null || id === '') {
      return rejectWithValue(
        `Missing date or match id (date: ${JSON.stringify(isoDate)}, id: ${JSON.stringify(id)}).`
      );
    }
    try {
      const [detailRes, statsRes] = await Promise.all([
        footballApi.getMatchDetail(toApiDate(isoDate), id),
        footballApi.getMatchStatistics(id).catch(() => null), // stats can fail independently
      ]);
      const detailRaw = Array.isArray(detailRes) ? detailRes[0] : detailRes?.match || detailRes;
      const match = normalizeMatch(detailRaw);
      if (statsRes) {
        match.statistics = statsRes.statistics || statsRes.stats || statsRes;
      }
      return match;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  byId: {},
  dateIds: [],
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
  filters: {
    query: '',
    date: new Date().toISOString().slice(0, 10),
    leagueId: null,
    statusBucket: 'ALL', // ALL | LIVE | UPCOMING | FINISHED
  },
  page: 1,
  pageSize: PAGE_SIZE,
  activeMatch: {
    data: null,
    status: 'idle',
    error: null,
  },
};

const matchesSlice = createSlice({
  name: 'matches',
  initialState,
  reducers: {
    setQuery(state, action) {
      state.filters.query = action.payload;
      state.page = 1;
    },
    setDateFilter(state, action) {
      state.filters.date = action.payload;
      state.page = 1;
    },
    setLeagueFilter(state, action) {
      state.filters.leagueId = action.payload;
      state.page = 1;
    },
    setStatusFilter(state, action) {
      state.filters.statusBucket = action.payload;
      state.page = 1;
    },
    nextPage(state) {
      state.page += 1;
    },
    resetPage(state) {
      state.page = 1;
    },
    // ---- Socket.IO driven real-time reducers ----------------------------
    liveScoreUpdated(state, action) {
      const { matchId, homeScore, awayScore, statusText, minute } = action.payload;
      const match = state.byId[matchId];
      if (match) {
        match.score.home = homeScore;
        match.score.away = awayScore;
        match.statusText = statusText;
        match.minute = minute;
        match.statusBucket = MATCH_STATUS.LIVE;
      }
      if (state.activeMatch.data?.id === matchId) {
        state.activeMatch.data.score.home = homeScore;
        state.activeMatch.data.score.away = awayScore;
        state.activeMatch.data.statusText = statusText;
        state.activeMatch.data.minute = minute;
      }
    },
    matchEventReceived(state, action) {
      const { matchId, event } = action.payload;
      if (state.activeMatch.data?.id === matchId) {
        state.activeMatch.data.events.push(event);
      }
      if (state.byId[matchId]) {
        state.byId[matchId].events.push(event);
      }
    },
    matchStatsUpdated(state, action) {
      const { matchId, statistics } = action.payload;
      if (state.activeMatch.data?.id === matchId) {
        state.activeMatch.data.statistics = statistics;
      }
    },
    matchStatusChanged(state, action) {
      const { matchId, statusBucket, statusText } = action.payload;
      if (state.byId[matchId]) {
        state.byId[matchId].statusBucket = statusBucket;
        state.byId[matchId].statusText = statusText;
      }
    },
    clearActiveMatch(state) {
      state.activeMatch = initialState.activeMatch;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMatchesByDate.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMatchesByDate.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.dateIds = action.payload.map((m) => m.id);
        action.payload.forEach((m) => {
          state.byId[m.id] = m;
        });
      })
      .addCase(fetchRecentMatches.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const ids = action.payload.map((m) => m.id);
        state.dateIds = Array.from(new Set(ids));
        action.payload.forEach((m) => {
          state.byId[m.id] = m;
        });
      })
      .addCase(fetchMatchesByDate.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchMatchDetail.pending, (state) => {
        state.activeMatch.status = 'loading';
        state.activeMatch.error = null;
      })
      .addCase(fetchMatchDetail.fulfilled, (state, action) => {
        state.activeMatch.status = 'succeeded';
        state.activeMatch.data = action.payload;
      })
      .addCase(fetchMatchDetail.rejected, (state, action) => {
        state.activeMatch.status = 'failed';
        state.activeMatch.error = action.payload;
      });
  },
});

export const {
  setQuery,
  setDateFilter,
  setLeagueFilter,
  setStatusFilter,
  nextPage,
  resetPage,
  liveScoreUpdated,
  matchEventReceived,
  matchStatsUpdated,
  matchStatusChanged,
  clearActiveMatch,
} = matchesSlice.actions;

// ---- Selectors -----------------------------------------------------------
export const selectFilteredMatches = (state) => {
  const { byId, dateIds, filters, page, pageSize } = state.matches;
  let list = dateIds.map((id) => byId[id]).filter(Boolean);

  if (filters.statusBucket !== 'ALL') {
    list = list.filter((m) => m.statusBucket === filters.statusBucket);
  }
  if (filters.leagueId) {
    list = list.filter((m) => m.league.id === filters.leagueId);
  }
  if (filters.query.trim()) {
    const q = filters.query.trim().toLowerCase();
    list = list.filter(
      (m) =>
        m.homeTeam.name.toLowerCase().includes(q) ||
        m.awayTeam.name.toLowerCase().includes(q) ||
        m.league.name.toLowerCase().includes(q)
    );
  }
  return { total: list.length, items: list.slice(0, page * pageSize) };
};

export const selectMatchesByBucket = (bucket) => (state) =>
  state.matches.dateIds
    .map((id) => state.matches.byId[id])
    .filter((m) => m && (bucket === 'ALL' || m.statusBucket === bucket));

export const selectLiveMatches = selectMatchesByBucket(MATCH_STATUS.LIVE);
export const selectUpcomingMatches = selectMatchesByBucket(MATCH_STATUS.UPCOMING);
export const selectFinishedMatches = selectMatchesByBucket(MATCH_STATUS.FINISHED);

export default matchesSlice.reducer;