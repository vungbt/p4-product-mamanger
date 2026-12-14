import { io, type Socket } from 'socket.io-client';
import type { ClientEvents, RealtimeEvent, RoomEvent, ServerEvents } from '../shared/index.js';

export type { RealtimeEvent, RoomEvent } from '../shared/index.js';
export { ROOMS } from '../shared/index.js';
export function createRealtimeClient({
  url,
  getToken,
  onEvent,
  onResync,
  onSessionExpired,
  onRoomEvent,
}: {
  url?: string;
  getToken: () => string | null;
  onEvent: (event: RealtimeEvent) => void;
  onResync: () => void;
  onSessionExpired?: () => void;
  /** Live room events; after a reconnect, reload what is shown over HTTP (they are not replayed). */
  onRoomEvent?: (event: RoomEvent) => void;
}) {
  let offset = '0';
  let lastToken: string | null = null;
  const socket: Socket<ServerEvents, ClientEvents> = io(url, {
    autoConnect: false,
    auth: (done) => {
      const token = getToken();
      if (token !== lastToken) {
        offset = '0';
        lastToken = token;
      }
      done({ token, offset });
    },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 10000,
  });
  socket.on('event', (event) => {
    if (!/^\d+$/.test(event.id)) return;
    if (BigInt(event.id) <= BigInt(offset)) return;
    onEvent(event);
    offset = event.id;
  });
  socket.on('resync', onResync);
  socket.on('room', (event) => onRoomEvent?.(event));
  // Rooms the screens asked for; joined again on every (re)connect.
  const rooms = new Set<string>();
  const join = (room: string) =>
    new Promise<boolean>((resolve) => {
      if (!socket.connected) return resolve(false);
      socket.emit('room:join', { room }, (result) => resolve(result.ok));
    });
  socket.on('connect', () => {
    for (const room of rooms) void join(room);
  });
  socket.on('session:expired', () => {
    socket.disconnect();
    onSessionExpired?.();
  });
  return {
    socket,
    connect: () => {
      if (getToken()) socket.connect();
    },
    disconnect: () => socket.disconnect(),
    /** Joins `room` now if connected and again after each reconnect. Resolves whether it was allowed. */
    joinRoom: (room: string) => {
      rooms.add(room);
      return join(room);
    },
    leaveRoom: (room: string) => {
      rooms.delete(room);
      if (socket.connected) socket.emit('room:leave', { room });
    },
    reset: () => {
      offset = '0';
      // Another account: its screens join their own rooms.
      rooms.clear();
      socket.disconnect();
      if (getToken()) socket.connect();
    },
  };
}
