import { createSlice } from '@reduxjs/toolkit';

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: {
    items: [], // { id, type, title, body, matchId, read, createdAt }
    unreadCount: 0,
    permission: typeof Notification !== 'undefined' ? Notification.permission : 'default',
  },
  reducers: {
    notificationReceived: {
      reducer(state, action) {
        state.items.unshift(action.payload);
        state.unreadCount += 1;
        if (state.items.length > 100) state.items.pop();
      },
      prepare({ type, title, body, matchId }) {
        return {
          payload: {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            type,
            title,
            body,
            matchId,
            read: false,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    markAllRead(state) {
      state.items.forEach((n) => (n.read = true));
      state.unreadCount = 0;
    },
    markOneRead(state, action) {
      const n = state.items.find((i) => i.id === action.payload);
      if (n && !n.read) {
        n.read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    clearNotifications(state) {
      state.items = [];
      state.unreadCount = 0;
    },
    setPermission(state, action) {
      state.permission = action.payload;
    },
  },
});

export const {
  notificationReceived,
  markAllRead,
  markOneRead,
  clearNotifications,
  setPermission,
} = notificationsSlice.actions;

export default notificationsSlice.reducer;
