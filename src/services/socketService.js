import { io } from 'socket.io-client';
import { SOCKET_EVENTS } from '../constants';

/**
 * Singleton Socket.IO client. The backend gateway (not part of this
 * front-end repo) is expected to bridge a football-data provider's push
 * feed / webhooks into these socket events. The client here never emits
 * writes to third-party APIs — it only subscribes to rooms and listens.
 */
class SocketService {
  socket = null;
  listeners = new Map();

  connect() {
    if (this.socket?.connected) return this.socket;

    this.socket = io(import.meta.env.VITE_SOCKET_URL, {
      transports: ['websocket'],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 2000,
    });

    return this.socket;
  }

  disconnect() {
    this.socket?.disconnect();
    this.socket = null;
    this.listeners.clear();
  }

  subscribeToMatch(fixtureId) {
    this.socket?.emit(SOCKET_EVENTS.SUBSCRIBE_MATCH, { fixtureId });
  }

  unsubscribeFromMatch(fixtureId) {
    this.socket?.emit(SOCKET_EVENTS.UNSUBSCRIBE_MATCH, { fixtureId });
  }

  on(event, handler) {
    if (!this.socket) this.connect();
    this.socket.on(event, handler);
    this.listeners.set(handler, event);
    return () => this.off(event, handler);
  }

  off(event, handler) {
    this.socket?.off(event, handler);
    this.listeners.delete(handler);
  }
}

export const socketService = new SocketService();
