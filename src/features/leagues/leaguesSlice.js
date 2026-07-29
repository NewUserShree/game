import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { footballApi } from '../../api/footballApi';
import { normalizeStandingsRow } from '../../utils/helpers';

export const fetchGroups = createAsyncThunk('leagues/fetchGroups', async (_, { rejectWithValue }) => {
  try {
    const res = await footballApi.getGroups();
    return Array.isArray(res) ? res : res?.groups || res?.data || [];
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const fetchSeasons = createAsyncThunk(
  'leagues/fetchSeasons',
  async (groupId, { rejectWithValue }) => {
    try {
      const res = await footballApi.getSeasons(groupId);
      return { groupId, years: Array.isArray(res) ? res : res?.years || res?.data || [] };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchLeaguesByGroupYear = createAsyncThunk(
  'leagues/fetchLeagues',
  async ({ groupId, year }, { rejectWithValue }) => {
    try {
      const res = await footballApi.getLeagues(groupId, year);
      return Array.isArray(res) ? res : res?.leagues || res?.data || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchStandings = createAsyncThunk(
  'leagues/fetchStandings',
  async (leagueId, { rejectWithValue }) => {
    try {
      const res = await footballApi.getStandings(leagueId);
      const rows = Array.isArray(res) ? res : res?.table || res?.standings || res?.data || [];
      return { leagueId, rows: rows.map(normalizeStandingsRow) };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchLeagueFixtures = createAsyncThunk(
  'leagues/fetchFixtures',
  async ({ leagueId, week }, { rejectWithValue }) => {
    try {
      const res = await footballApi.getFixtures(leagueId, week);
      const fixtures = Array.isArray(res) ? res : res?.fixtures || res?.data || [];
      return { leagueId, week, fixtures };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const leaguesSlice = createSlice({
  name: 'leagues',
  initialState: {
    groups: [],
    groupsStatus: 'idle',
    seasonsByGroup: {}, // groupId -> [years]
    leaguesByGroupYear: {}, // `${groupId}-${year}` -> [leagues]
    standingsByLeague: {}, // leagueId -> rows
    fixturesByLeagueWeek: {}, // `${leagueId}-${week}` -> fixtures
    selectedGroupId: null,
    selectedYear: null,
    selectedLeagueId: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    selectGroup(state, action) {
      state.selectedGroupId = action.payload;
    },
    selectYear(state, action) {
      state.selectedYear = action.payload;
    },
    selectLeague(state, action) {
      state.selectedLeagueId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGroups.pending, (state) => {
        state.groupsStatus = 'loading';
      })
      .addCase(fetchGroups.fulfilled, (state, action) => {
        state.groupsStatus = 'succeeded';
        state.groups = action.payload;
      })
      .addCase(fetchGroups.rejected, (state, action) => {
        state.groupsStatus = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchSeasons.fulfilled, (state, action) => {
        state.seasonsByGroup[action.payload.groupId] = action.payload.years;
      })
      .addCase(fetchLeaguesByGroupYear.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchLeaguesByGroupYear.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const { groupId, year } = action.meta.arg;
        state.leaguesByGroupYear[`${groupId}-${year}`] = action.payload;
      })
      .addCase(fetchLeaguesByGroupYear.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchStandings.fulfilled, (state, action) => {
        state.standingsByLeague[action.payload.leagueId] = action.payload.rows;
      })
      .addCase(fetchLeagueFixtures.fulfilled, (state, action) => {
        state.fixturesByLeagueWeek[`${action.payload.leagueId}-${action.payload.week}`] =
          action.payload.fixtures;
      });
  },
});

export const { selectGroup, selectYear, selectLeague } = leaguesSlice.actions;

export const selectLeaguesFor = (groupId, year) => (state) =>
  state.leagues.leaguesByGroupYear[`${groupId}-${year}`] || [];

export const selectStandings = (leagueId) => (state) =>
  state.leagues.standingsByLeague[leagueId] || [];

export const selectFixtures = (leagueId, week) => (state) =>
  state.leagues.fixturesByLeagueWeek[`${leagueId}-${week}`] || [];

export default leaguesSlice.reducer;
