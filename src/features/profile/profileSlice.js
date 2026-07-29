import { createSlice } from '@reduxjs/toolkit';

// No authentication in this build (per project scope) — "profile" is just
// locally-persisted preferences, not a logged-in account.
const STORAGE_KEY = 'goalpulse:profile';

const loadInitial = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw
      ? JSON.parse(raw)
      : { displayName: 'Guest', language: 'en', notificationsEnabled: true };
  } catch {
    return { displayName: 'Guest', language: 'en', notificationsEnabled: true };
  }
};

const persist = (state) => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

const profileSlice = createSlice({
  name: 'profile',
  initialState: loadInitial(),
  reducers: {
    setDisplayName(state, action) {
      state.displayName = action.payload;
      persist(state);
    },
    setLanguage(state, action) {
      state.language = action.payload;
      persist(state);
    },
    setNotificationsEnabled(state, action) {
      state.notificationsEnabled = action.payload;
      persist(state);
    },
  },
});

export const { setDisplayName, setLanguage, setNotificationsEnabled } = profileSlice.actions;
export default profileSlice.reducer;
