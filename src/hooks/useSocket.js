import { useEffect } from 'react';
import { socketService } from '../services/socketService';
import { SOCKET_EVENTS } from '../constants';
import { useAppDispatch } from '../app/hooks';
import {
  liveScoreUpdated,
  matchEventReceived,
  matchStatsUpdated,
  matchStatusChanged,
} from '../features/matches/matchesSlice';
import { notificationReceived } from '../features/notifications/notificationsSlice';
import toast from 'react-hot-toast';

/**
 * Mounts once (see App.jsx) to wire global real-time listeners: live score
 * ticks, match events, and push-style notifications. Individual pages use
 * `useMatchSocket(matchId)` below to additionally subscribe/unsubscribe to
 * a specific match room while that page is open.
 */
export function useGlobalSocket() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    socketService.connect();

    const offScore = socketService.on(SOCKET_EVENTS.MATCH_UPDATE, (payload) => {
      dispatch(liveScoreUpdated(payload));
      if (payload.statusText) {
        dispatch(
          matchStatusChanged({
            matchId: payload.matchId,
            statusBucket: payload.statusBucket,
            statusText: payload.statusText,
          })
        );
      }
    });

    const offEvent = socketService.on(SOCKET_EVENTS.MATCH_EVENT, (payload) => {
      dispatch(matchEventReceived(payload));
    });

    const offStats = socketService.on(SOCKET_EVENTS.MATCH_STATS, (payload) => {
      dispatch(matchStatsUpdated(payload));
    });

    const offNotification = socketService.on(SOCKET_EVENTS.NOTIFICATION, (payload) => {
      dispatch(notificationReceived(payload));
      toast(payload.title, { icon: '⚽' });
    });

    return () => {
      offScore();
      offEvent();
      offStats();
      offNotification();
    };
  }, [dispatch]);
}

export function useMatchSocket(matchId) {
  useEffect(() => {
    if (!matchId) return;
    socketService.subscribeToMatch(matchId);
    return () => socketService.unsubscribeFromMatch(matchId);
  }, [matchId]);
}
