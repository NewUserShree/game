import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'goalpulse:favorites';

const loadInitial = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { teams: [], players: [], leagues: [] };
  } catch {
    return { teams: [], players: [], leagues: [] };
  }
};

const persist = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable (private mode, quota) — fail silently */
  }
};

const toggle = (list, id) => {
  const idx = list.indexOf(id);
  if (idx === -1) list.push(id);
  else list.splice(idx, 1);
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: loadInitial(),
  reducers: {
    toggleFavoriteTeam(state, action) {
      toggle(state.teams, action.payload);
      persist(state);
    },
    toggleFavoritePlayer(state, action) {
      toggle(state.players, action.payload);
      persist(state);
    },
    toggleFavoriteLeague(state, action) {
      toggle(state.leagues, action.payload);
      persist(state);
    },
  },
});

export const { toggleFavoriteTeam, toggleFavoritePlayer, toggleFavoriteLeague } =
  favoritesSlice.actions;

export const selectIsFavoriteTeam = (id) => (state) => state.favorites.teams.includes(id);
export const selectIsFavoritePlayer = (id) => (state) => state.favorites.players.includes(id);
export const selectIsFavoriteLeague = (id) => (state) => state.favorites.leagues.includes(id);

export default favoritesSlice.reducer;
