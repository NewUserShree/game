import { createSlice } from '@reduxjs/toolkit';

/**
 * Global search is client-side: the football-api source has no dedicated
 * search endpoint, so this slice just holds the query string. The actual
 * matching happens in `GlobalSearch` against data already in the store
 * (today's matches, browsed teams/leagues, favorites) — see
 * components/common/GlobalSearch.jsx.
 */
const searchSlice = createSlice({
  name: 'search',
  initialState: { query: '', isOpen: false, recent: [] },
  reducers: {
    setSearchQuery(state, action) {
      state.query = action.payload;
    },
    openSearch(state) {
      state.isOpen = true;
    },
    closeSearch(state) {
      state.isOpen = false;
    },
    addRecentSearch(state, action) {
      state.recent = [action.payload, ...state.recent.filter((r) => r !== action.payload)].slice(
        0,
        8
      );
    },
  },
});

export const { setSearchQuery, openSearch, closeSearch, addRecentSearch } = searchSlice.actions;
export default searchSlice.reducer;
