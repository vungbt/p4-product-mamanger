import type { ProcessSnapshot } from '@p4/processes/shared';
import type { Notification, SupportMessage, SupportTicket } from '@p4/shared';
import * as v from 'valibot';
export const realtimeAuthSchema = v.object({
  token: v.pipe(v.string(), v.minLength(1), v.maxLength(8192)),
  offset: v.optional(
    v.pipe(
      v.string(),
      v.regex(/^\d{1,19}$/),
      v.check((value) => /^\d{1,19}$/.test(value) && BigInt(value) <= 9223372036854775807n),
    ),
    '0',
  ),
});
export type RealtimeEvent = {
  id: string;
  createdAt: string;
  payload:
    | { type: 'process.updated'; process: ProcessSnapshot }
    | { type: 'notification.created'; notification: Notification }
    | { type: 'notification.read'; id: string | null };
};
/**
 * Live-only events sent to a room. Unlike `RealtimeEvent` they are not stored or replayed: after a
 * reconnect the client reloads what it shows over HTTP and merges by ID and version.
 */
export type RoomEvent =
  | { type: 'support.message'; ticket: SupportTicket; message: SupportMessage }
  | { type: 'support.ticket'; ticket: SupportTicket };

/** Room names. Clients join `ticket:<id>` themselves; the server picks the others. */
export const ROOMS = {
  user: (userId: string) => `user:${userId}`,
  supportInbox: 'support:inbox',
  ticket: (ticketId: string) => `ticket:${ticketId}`,
  /** Internal notes: joined next to `ticket:<id>` by staff only. */
  ticketStaff: (ticketId: string) => `ticket:${ticketId}:staff`,
} as const;
export const ROOM_NAME_PATTERN = /^[a-z]+:[a-f0-9-]{36}$/i;

export interface ServerEvents {
  event: (event: RealtimeEvent) => void;
  room: (event: RoomEvent) => void;
  resync: () => void;
  'session:expired': () => void;
}
export interface ClientEvents {
  'notification:read': (payload: { id: string }, ack: (result: { ok: boolean }) => void) => void;
  'room:join': (payload: { room: string }, ack: (result: { ok: boolean }) => void) => void;
  'room:leave': (payload: { room: string }) => void;
}
export interface InterServerEvents {
  ping: () => void;
}
export interface SocketData {
  userId: string;
  token: string;
  offset: string;
}
export const REALTIME_CHANNEL = 'p4_realtime';
/** Wakes every API instance to relay a room event; the payload names what changed, not its data. */
export const ROOM_CHANNEL = 'p4_realtime_rooms';
