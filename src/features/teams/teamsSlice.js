import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { footballApi } from '../../api/footballApi';
import { normalizeTeam } from '../../utils/helpers';

export const fetchTeam = createAsyncThunk(
  'teams/fetchTeam',
  async ({ teamId, season }, { rejectWithValue }) => {
    try {
      const res = await footballApi.getTeam(teamId, season);
      const raw = Array.isArray(res) ? res[0] : res?.team || res;
      return normalizeTeam(raw);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchTeamFixtures = createAsyncThunk(
  'teams/fetchTeamFixtures',
  async ({ teamId, season }, { rejectWithValue }) => {
    try {
      const res = await footballApi.getTeamFixtures(teamId, season);
      const raw = Array.isArray(res) ? res[0] : res?.team || res;
      return { teamId, fixtures: normalizeTeam(raw).fixtures };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const teamsSlice = createSlice({
  name: 'teams',
  initialState: {
    byId: {},
    status: 'idle',
    error: null,
    fixturesStatus: 'idle',
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeam.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTeam.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.byId[action.payload.id] = action.payload;
      })
      .addCase(fetchTeam.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchTeamFixtures.pending, (state) => {
        state.fixturesStatus = 'loading';
      })
      .addCase(fetchTeamFixtures.fulfilled, (state, action) => {
        state.fixturesStatus = 'succeeded';
        if (state.byId[action.payload.teamId]) {
          state.byId[action.payload.teamId].fixtures = action.payload.fixtures;
        }
      });
  },
});

export const selectTeam = (teamId) => (state) => state.teams.byId[teamId];

export default teamsSlice.reducer;
