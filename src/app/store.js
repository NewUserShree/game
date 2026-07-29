import { configureStore } from '@reduxjs/toolkit';
import matchesReducer from '../features/matches/matchesSlice';
import leaguesReducer from '../features/leagues/leaguesSlice';
import teamsReducer from '../features/teams/teamsSlice';
import playersReducer from '../features/players/playersSlice';
import favoritesReducer from '../features/favorites/favoritesSlice';
import notificationsReducer from '../features/notifications/notificationsSlice';
import newsReducer from '../features/news/newsSlice';
import themeReducer from '../features/theme/themeSlice';
import profileReducer from '../features/profile/profileSlice';
import searchReducer from '../features/search/searchSlice';

export const store = configureStore({
  reducer: {
    matches: matchesReducer,
    leagues: leaguesReducer,
    teams: teamsReducer,
    players: playersReducer,
    favorites: favoritesReducer,
    notifications: notificationsReducer,
    news: newsReducer,
    theme: themeReducer,
    profile: profileReducer,
    search: searchReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // socket payloads / Date strings flow through freely
    }),
  devTools: import.meta.env.DEV,
});
