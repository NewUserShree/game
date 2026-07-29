import { createSlice } from '@reduxjs/toolkit';

/**
 * The football-api data source has no standalone "get player by id"
 * endpoint — player data only comes back nested inside a team's squad
 * (`op=team`). So instead of a fetch thunk, this slice just indexes
 * players out of whatever squads have already been loaded into
 * `teams.byId[...].squad`, keyed by player id, so the Player Details page
 * can look one up without a network round-trip.
 */

const playersSlice = createSlice({
  name: 'players',
  initialState: {
    byId: {}, // playerId -> normalized-ish player object (whatever squad gave us) + teamId/teamName
  },
  reducers: {
    indexPlayersFromSquad(state, action) {
      const { teamId, teamName, teamLogo, squad } = action.payload;
      (squad || []).forEach((p) => {
        const id = p.id ?? p.playerId;
        if (id == null) return;
        state.byId[id] = {
          id,
          name: p.name || p.playerName || 'Player',
          photo: p.photo || p.image,
          position: p.position || p.pos,
          nationality: p.nationality || p.country,
          age: p.age,
          number: p.number || p.shirtNumber,
          goals: p.goals ?? 0,
          assists: p.assists ?? 0,
          appearances: p.appearances ?? p.apps ?? 0,
          marketValue: p.marketValue || p.value,
          teamId,
          teamName,
          teamLogo,
          raw: p,
        };
      });
    },
  },
});

export const { indexPlayersFromSquad } = playersSlice.actions;

export const selectPlayer = (playerId) => (state) => state.players.byId[playerId];

export default playersSlice.reducer;
