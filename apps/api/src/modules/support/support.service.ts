import { randomUUID } from 'node:crypto';
import { BaseError, Forbidden, NotFound } from '@p4/server-core';
import type { SupportMessage, SupportTicket, User } from '@p4/shared';
import type { Transaction } from 'sequelize';
import { canAccessRecord, hasAccess } from '@/middlewares/ability.middleware.js';
import {
  FileModel,
  OrderModel,
  SupportMessageModel,
  SupportTicketModel,
  UserModel,
} from '@/sequelize/models/index.js';
import { auditedTransaction, recordAudit } from '@/shared/audit/audited-command.js';
import { enqueueEvent } from '@/shared/commerce/persistence.js';
import { assertVersion } from '@/shared/commerce/transitions.js';
import { selectFields } from '@/utils/select-fields.js';
import { publishRoom } from '../realtime/realtime.service.js';
export function ticketDto(row: SupportTicketModel): SupportTicket {
  return {
    ...selectFields(row, [
      'userId',
      'id',
      'orderId',
      'subject',
      'category',
      'status',
      'assigneeId',
      'version',
    ]),
    createdAt: row.createdAt.toISOString(),
  };
}
export function messageDto(row: SupportMessageModel): SupportMessage {
  return {
    ...selectFields(row, ['id', 'ticketId', 'authorId', 'body', 'internal', 'attachmentIds']),
    createdAt: row.createdAt.toISOString(),
  };
}
export async function ownedTicket(user: User, id: string, transaction?: Transaction, lock = false) {
  const row = await SupportTicketModel.findByPk(id, {
    transaction,
    ...(transaction && lock ? { lock: transaction.LOCK.UPDATE } : {}),
  });
  if (!row) throw new NotFound();
  if (!canAccessRecord(user, 'read', 'Support', row)) throw new Forbidden();
  return row;
}
/** Announces a ticket change (and the message that caused it) once the transaction commits. */
export function publishSupport(
  ticketId: string,
  messageId: string | null,
  transaction: Transaction,
) {
  return publishRoom({ kind: 'support', ticketId, messageId }, transaction);
}
/** Active staff who can work support tickets: who hears about a customer message. */
export async function supportStaffIds() {
  const staff = await UserModel.findAll({ where: { role: 'admin', accountStatus: 'active' } });

  return staff.filter((user) => hasAccess(user, 'manage', 'Support')).map((user) => user.id);
}
/** Queues the inbox/email notification; the worker routes it away from the author. */
function enqueueSupportMessage(
  ticket: SupportTicketModel,
  authorId: string,
  transaction: Transaction,
) {
  return enqueueEvent(
    {
      type: 'support.message',
      aggregateType: 'support_ticket',
      aggregateId: ticket.id,
      payload: { ticketId: ticket.id, userId: ticket.userId, authorId },
    },
    transaction,
  );
}
async function validateAttachments(userId: string, ids: string[], transaction: Transaction) {
  for (const id of ids) {
    if (!/^[a-f0-9-]{36}$/i.test(id)) throw new BaseError('invalid_attachment');
    const file = await FileModel.findByPk(id, { transaction });
    if (
      !file ||
      file.metadata?.ownerId !== userId ||
      file.metadata?.purpose !== 'support' ||
      file.metadata?.private !== true
    )
      throw new Forbidden();
  }
}
export async function createTicket(
  user: User,
  input: {
    subject: string;
    category: string;
    body: string;
    orderId: string | null;
    attachmentIds: string[];
  },
) {
  return auditedTransaction(async (transaction) => {
    if (input.orderId) {
      const order = await OrderModel.findOne({
        where: { id: input.orderId, userId: user.id },
        transaction,
      });
      if (!order) throw new NotFound();
    }
    await validateAttachments(user.id, input.attachmentIds, transaction);
    const row = await SupportTicketModel.create(
      {
        id: randomUUID(),
        userId: user.id,
        orderId: input.orderId,
        subject: input.subject,
        category: input.category,
        status: 'open',
        assigneeId: null,
        version: 1,
      },
      { transaction },
    );
    const message = await SupportMessageModel.create(
      {
        id: randomUUID(),
        ticketId: row.id,
        authorId: user.id,
        body: input.body,
        internal: false,
        attachmentIds: input.attachmentIds,
      },
      { transaction },
    );
    await recordAudit(
      {
        actorId: user.id,
        action: 'support.created',
        resourceType: 'support_ticket',
        resourceId: row.id,
      },
      transaction,
    );
    await publishSupport(row.id, message.id, transaction);
    await enqueueSupportMessage(row, user.id, transaction);
    return ticketDto(row);
  });
}
export async function addMessage(
  user: User,
  id: string,
  expectedVersion: number,
  input: { body: string; internal: boolean; attachmentIds: string[] },
) {
  return auditedTransaction(async (transaction) => {
    const row = await ownedTicket(user, id, transaction, true);
    assertVersion(row.version, expectedVersion);
    if (row.status === 'closed') throw new BaseError('ticket_closed', 409, 'ticket_closed');
    if (input.internal && !hasAccess(user, 'manage', 'Support')) throw new Forbidden();
    if (!canAccessRecord(user, 'manage', 'Support', row)) throw new Forbidden();
    await validateAttachments(user.id, input.attachmentIds, transaction);
    const message = await SupportMessageModel.create(
      { id: randomUUID(), ticketId: id, authorId: user.id, ...input },
      { transaction },
    );
    await row.update({ version: row.version + 1 }, { transaction });
    await publishSupport(id, message.id, transaction);
    if (!input.internal) await enqueueSupportMessage(row, user.id, transaction);
    await recordAudit(
      {
        actorId: user.id,
        action: 'support.message_added',
        resourceType: 'support_ticket',
        resourceId: id,
      },
      transaction,
    );
    return messageDto(message);
  });
}
