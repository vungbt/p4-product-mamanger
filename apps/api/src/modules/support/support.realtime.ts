import { ROOMS } from '@p4/realtime/shared';
import { canAccessRecord, hasAccess } from '@/middlewares/ability.middleware.js';
import { SupportMessageModel, SupportTicketModel, UserModel } from '@/sequelize/models/index.js';
import type { RoomDelivery, RoomRelay } from '../realtime/realtime.service.js';
import { messageDto, ticketDto } from './support.service.js';

const TICKET_ROOM = /^ticket:([a-f0-9-]{36})$/i;

async function activeUser(userId: string) {
  const user = await UserModel.findByPk(userId);

  return user?.accountStatus === 'active' ? user : null;
}

/**
 * The message goes to whoever has the conversation open (internal notes to staff only); the
 * ticket summary goes to the staff inbox and to the customer's other screens.
 */
export async function relaySupport({ ticketId, messageId }: RoomRelay): Promise<RoomDelivery[]> {
  const row = await SupportTicketModel.findByPk(ticketId);
  if (!row) return [];

  const ticket = ticketDto(row);
  const deliveries: RoomDelivery[] = [
    {
      rooms: [ROOMS.supportInbox, ROOMS.user(row.userId)],
      event: { type: 'support.ticket', ticket },
    },
  ];
  const message = messageId ? await SupportMessageModel.findByPk(messageId) : null;

  if (message?.ticketId === ticketId)
    deliveries.push({
      rooms: [message.internal ? ROOMS.ticketStaff(ticketId) : ROOMS.ticket(ticketId)],
      event: { type: 'support.message', ticket, message: messageDto(message) },
    });

  return deliveries;
}

/** Staff who can work tickets follow the inbox from the moment they connect. */
export async function supportInitialRooms(userId: string) {
  const user = await activeUser(userId);

  return user && hasAccess(user, 'manage', 'Support') ? [ROOMS.supportInbox] : [];
}

/** `ticket:<id>` for anyone who may read the ticket, plus its internal-note room for staff. */
export async function authorizeSupportRoom(userId: string, room: string) {
  const ticketId = TICKET_ROOM.exec(room)?.[1];
  if (!ticketId) return [];

  const [user, ticket] = await Promise.all([
    activeUser(userId),
    SupportTicketModel.findByPk(ticketId),
  ]);
  if (!user || !ticket || !canAccessRecord(user, 'read', 'Support', ticket)) return [];

  return hasAccess(user, 'read', 'Support')
    ? [ROOMS.ticket(ticketId), ROOMS.ticketStaff(ticketId)]
    : [ROOMS.ticket(ticketId)];
}
