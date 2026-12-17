import type { Server as HttpServer } from 'node:http';
import { Server } from 'socket.io';
import * as v from 'valibot';
import {
  type ClientEvents,
  type InterServerEvents,
  type RealtimeEvent,
  ROOM_NAME_PATTERN,
  ROOMS,
  realtimeAuthSchema,
  type ServerEvents,
  type SocketData,
} from '../shared/index.js';
export interface RealtimeBackend {
  authenticate(token: string): Promise<{ id: string } | null>;
  replay(userId: string, offset: string): Promise<{ events: RealtimeEvent[]; resync: boolean }>;
  readNotification(userId: string, id: string): Promise<void>;
  subscribe?(userId: string, listener: () => void): () => void;
  /** Rooms a new socket joins next to `user:<id>`, such as a staff inbox. */
  initialRooms?(userId: string): Promise<string[]>;
  /**
   * The Socket.IO rooms that serve a requested room (`ticket:<id>` may add its staff room), or an
   * empty list when this user may not join it.
   */
  authorizeRoom?(userId: string, room: string): Promise<string[]>;
}
const MAX_JOINED_ROOMS = 20;
export interface RealtimeServerOptions {
  /**
   * Safety re-read when a wake-up (`subscribe`) was missed. Delivery is push-driven, so this stays
   * long: database load must follow the event rate, not the number of open sockets.
   */
  fallbackReadMs?: number;
  /** How often a connected socket's session is checked again. */
  sessionCheckMs?: number;
}
export function createRealtimeServer(
  httpServer: HttpServer,
  backend: RealtimeBackend,
  origins: string[],
  { fallbackReadMs = 60_000, sessionCheckMs = 300_000 }: RealtimeServerOptions = {},
) {
  const io = new Server<ClientEvents, ServerEvents, InterServerEvents, SocketData>(httpServer, {
    serveClient: false,
    allowRequest: (request, callback) =>
      callback(null, !request.headers.origin || origins.includes(request.headers.origin)),
    cors: { origin: origins, credentials: true },
    maxHttpBufferSize: 16384,
  });
  io.use((socket, next) => {
    void (async () => {
      const parsed = v.safeParse(realtimeAuthSchema, socket.handshake.auth);
      if (!parsed.success) throw new Error('authentication_required');
      const user = await backend.authenticate(parsed.output.token);
      if (!user) throw new Error('invalid_session');
      socket.data = { userId: user.id, token: parsed.output.token, offset: parsed.output.offset };
      next();
    })().catch(() => next(new Error('authentication_required')));
  });
  const connections = new Map<string, number>();
  io.on('connection', (socket) => {
    const count = connections.get(socket.data.userId) ?? 0;
    if (count >= 5) {
      socket.disconnect(true);
      return;
    }
    connections.set(socket.data.userId, count + 1);
    let reading = false;
    let pending = false;
    let lastAck = 0;
    const expire = () => {
      socket.emit('session:expired');
      socket.disconnect(true);
    };
    const checkSession = async () => {
      const user = await backend.authenticate(socket.data.token).catch(() => null);
      if (socket.connected && (!user || user.id !== socket.data.userId)) expire();
    };
    // A wake-up that lands while a read runs is kept and served right after it.
    const refresh = async () => {
      if (!socket.connected) return;
      if (reading) {
        pending = true;
        return;
      }
      reading = true;
      try {
        do {
          pending = false;
          const result = await backend.replay(socket.data.userId, socket.data.offset);
          for (const event of result.events) {
            socket.emit('event', event);
            socket.data.offset = event.id;
          }
          if (result.resync) socket.emit('resync');
        } while (pending && socket.connected);
      } catch {
        socket.emit('resync');
      } finally {
        reading = false;
      }
    };
    const joined = new Map<string, string[]>();
    let lastJoin = 0;
    void socket.join(ROOMS.user(socket.data.userId));
    void backend
      .initialRooms?.(socket.data.userId)
      .then((rooms) => socket.join(rooms))
      .catch(() => socket.emit('resync'));
    socket.on('room:join', (payload, ack) => {
      const room = typeof payload?.room === 'string' ? payload.room : '';
      // Each join may read the database: refuse bursts and malformed names before that.
      if (Date.now() - lastJoin < 100) return ack({ ok: false });
      lastJoin = Date.now();
      if (!ROOM_NAME_PATTERN.test(room) || !backend.authorizeRoom) return ack({ ok: false });
      if (joined.has(room)) return ack({ ok: true });
      if (joined.size >= MAX_JOINED_ROOMS) return ack({ ok: false });
      void backend
        .authorizeRoom(socket.data.userId, room)
        .then(async (rooms) => {
          if (rooms.length === 0 || !socket.connected) return ack({ ok: false });
          joined.set(room, rooms);
          await socket.join(rooms);
          ack({ ok: true });
        })
        .catch(() => ack({ ok: false }));
    });
    socket.on('room:leave', (payload) => {
      const rooms = typeof payload?.room === 'string' ? joined.get(payload.room) : undefined;
      if (!rooms) return;
      joined.delete(payload.room);
      for (const room of rooms) void socket.leave(room);
    });
    const unsubscribe = backend.subscribe?.(socket.data.userId, () => void refresh());
    void refresh();
    const readTimer = setInterval(() => void refresh(), fallbackReadMs);
    const sessionTimer = setInterval(() => void checkSession(), sessionCheckMs);
    readTimer.unref();
    sessionTimer.unref();
    socket.on('notification:read', (payload, ack) => {
      if (Date.now() - lastAck < 250) {
        ack({ ok: false });
        return;
      }
      lastAck = Date.now();
      if (typeof payload?.id !== 'string' || !/^[a-f0-9-]{36}$/i.test(payload.id)) {
        ack({ ok: false });
        return;
      }
      void backend
        .authenticate(socket.data.token)
        .then(async (user) => {
          if (!user || user.id !== socket.data.userId) throw new Error('expired');
          await backend.readNotification(user.id, payload.id);
          ack({ ok: true });
        })
        .catch(() => ack({ ok: false }));
    });
    socket.on('disconnect', () => {
      connections.set(
        socket.data.userId,
        Math.max(0, (connections.get(socket.data.userId) ?? 1) - 1),
      );
      if (!connections.get(socket.data.userId)) connections.delete(socket.data.userId);
      clearInterval(readTimer);
      clearInterval(sessionTimer);
      unsubscribe?.();
    });
  });
  return io;
}
