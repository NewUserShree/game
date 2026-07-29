import { createSlice } from '@reduxjs/toolkit';
import { THEME } from '../../constants';

const STORAGE_KEY = 'goalpulse:theme';

const loadInitial = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === THEME.DARK || stored === THEME.LIGHT) return stored;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? THEME.DARK : THEME.LIGHT;
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: loadInitial() },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === THEME.DARK ? THEME.LIGHT : THEME.DARK;
      localStorage.setItem(STORAGE_KEY, state.mode);
    },
    setTheme(state, action) {
      state.mode = action.payload;
      localStorage.setItem(STORAGE_KEY, state.mode);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
