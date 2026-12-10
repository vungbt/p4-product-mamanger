import { randomUUID } from 'node:crypto';
import { BaseError } from '@p4/server-core';
import type { AccountTokenPurpose, Notification, NotificationPreferences } from '@p4/shared';
import { Op } from 'sequelize';
import {
  ACCOUNT_WEB_ROUTES,
  accountCopy,
  commonText,
  defaultNotificationCopy,
  formatDateTime,
  mailLocaleOf,
  notificationAction,
  notificationKind,
  orderCodeOf,
  orderDetails,
} from '@/modules/mail/mail.content.js';
import { recipientNameOf, sendLayoutEmail } from '@/modules/mail/mail.service.js';
import {
  AccountTokenModel,
  type DomainEventModel,
  NotificationDeliveryModel,
  NotificationModel,
  NotificationPreferencesModel,
  NotificationTemplateModel,
  OrderModel,
  RefundModel,
  StockAlertSubscriptionModel,
  SupportTicketModel,
  UserModel,
} from '@/sequelize/models/index.js';
import { auditedTransaction } from '@/shared/audit/audited-command.js';
import { unseal } from '@/shared/commerce/encryption.js';
import { selectFields } from '@/utils/select-fields.js';
import { markNotificationRead, publishRealtime } from '../realtime/realtime.service.js';
import { supportStaffIds } from '../support/support.service.js';

export const TEMPLATE_TYPES = [
  'order.placed',
  'order.confirmed',
  'order.shipment_delivered',
  'refund.succeeded',
  'support.message',
  'stock.available',
] as const;
export function notificationDto(row: NotificationModel): Notification {
  return {
    ...selectFields(row, ['id', 'type', 'title', 'body', 'href']),
    readAt: row.readAt?.toISOString() ?? null,
    createdAt: row.createdAt.toISOString(),
  };
}
export async function preferences(userId: string) {
  const [row] = await NotificationPreferencesModel.findOrCreate({
    where: { userId },
    defaults: {
      userId,
      transactionalEmail: true,
      marketingEmail: false,
      stockEmail: false,
      version: 1,
    },
  });
  return row;
}
export function preferencesDto(row: NotificationPreferencesModel): NotificationPreferences {
  return selectFields(row, ['transactionalEmail', 'marketingEmail', 'stockEmail', 'version']);
}

export async function authEmail(event: DomainEventModel) {
  const account = await UserModel.findByPk(event.aggregateId);
  if (!account) throw new BaseError('auth_account_pending', 503, 'auth_account_pending');
  if (account.accountStatus !== 'active') return;
  const payload = event.payload;
  if (
    !payload ||
    typeof payload !== 'object' ||
    Array.isArray(payload) ||
    typeof payload.encrypted !== 'string' ||
    typeof payload.expiresAt !== 'string'
  )
    throw new BaseError('invalid_auth_mail_event');
  if (Date.parse(payload.expiresAt) <= Date.now()) return;
  const value: unknown = JSON.parse(unseal(payload.encrypted));
  if (
    !value ||
    typeof value !== 'object' ||
    !('to' in value) ||
    !('url' in value) ||
    !('purpose' in value) ||
    typeof value.to !== 'string' ||
    typeof value.url !== 'string' ||
    typeof value.purpose !== 'string'
  )
    throw new BaseError('invalid_auth_mail_event');
  if (value.purpose !== 'verify_email' && value.purpose !== 'password_reset')
    throw new BaseError('invalid_auth_mail_event');
  // Better Auth builds the link (its own endpoint, then a redirect to the web app).
  await sendAccountEmail(
    event,
    account,
    value.to,
    value.purpose,
    value.url,
    new Date(payload.expiresAt),
  );
}

export async function accountEmail(event: DomainEventModel) {
  const payload = event.payload;
  if (
    !payload ||
    typeof payload !== 'object' ||
    Array.isArray(payload) ||
    typeof payload.encrypted !== 'string' ||
    typeof payload.tokenId !== 'string'
  )
    throw new BaseError('invalid_account_mail_event');
  const record = await AccountTokenModel.findByPk(payload.tokenId);
  if (!record || record.consumedAt || record.expiresAt.getTime() <= Date.now()) return;
  const value: unknown = JSON.parse(unseal(payload.encrypted));
  if (
    !value ||
    typeof value !== 'object' ||
    !('to' in value) ||
    !('token' in value) ||
    !('purpose' in value) ||
    typeof value.to !== 'string' ||
    typeof value.token !== 'string' ||
    typeof value.purpose !== 'string' ||
    !isAccountTokenPurpose(value.purpose)
  )
    throw new BaseError('invalid_account_mail_event');
  const user = await UserModel.findByPk(record.userId);
  if (user?.accountStatus !== 'active') return;
  const link = `${ACCOUNT_WEB_ROUTES[value.purpose]}?${new URLSearchParams({ token: value.token })}`;
  const extra =
    'newEmail' in value && typeof value.newEmail === 'string'
      ? { newEmail: value.newEmail }
      : 'staffRole' in value && typeof value.staffRole === 'string'
        ? { staffRole: value.staffRole }
        : {};

  await sendAccountEmail(event, user, value.to, value.purpose, link, record.expiresAt, extra);
}

const isAccountTokenPurpose = (purpose: string): purpose is AccountTokenPurpose =>
  Object.hasOwn(ACCOUNT_WEB_ROUTES, purpose);

/** Verify, reset, email change and staff invitation emails: one action link that expires. */
async function sendAccountEmail(
  event: DomainEventModel,
  user: UserModel,
  to: string,
  purpose: AccountTokenPurpose,
  href: string,
  expiresAt: Date,
  extra: { newEmail?: string; staffRole?: string } = {},
) {
  const locale = mailLocaleOf(user.locale);
  const copy = accountCopy(locale, purpose);
  const text = commonText(locale);
  const details = [
    ...(extra.newEmail ? [{ label: text.newEmail, value: extra.newEmail }] : []),
    ...(extra.staffRole ? [{ label: text.role, value: extra.staffRole }] : []),
    { label: text.expiresAt, value: formatDateTime(locale, expiresAt, user.timezone) },
  ];

  await sendLayoutEmail({
    to,
    key: event.id,
    locale,
    recipientName: recipientNameOf(user),
    kind: copy.kind,
    title: copy.title,
    content: copy.content,
    details,
    action: { label: copy.action, href },
  });
}

interface NotifyOptions {
  /** Adds the order code to the title and the order/total rows to the email. */
  order?: OrderModel;
  /** Adds the ticket subject to the email. */
  ticket?: SupportTicketModel;
  stockSubscriptionId?: string;
}

async function notify(
  event: DomainEventModel,
  userId: string,
  type: string,
  href: string,
  { order, ticket, stockSubscriptionId }: NotifyOptions = {},
) {
  const user = await UserModel.findByPk(userId);
  if (user?.accountStatus !== 'active') return;
  const pref = await preferences(userId);
  const locale = mailLocaleOf(user.locale);
  // An admin template replaces the default copy, in the inbox and in the email alike.
  const template = await NotificationTemplateModel.findOne({ where: { type, locale } });
  const fallback = defaultNotificationCopy(locale, type, order && orderCodeOf(order.id));
  const title = template?.subject ?? fallback.title;
  const body = template?.body ?? fallback.content;
  const [inbox] = await NotificationModel.findOrCreate({
    where: { userId, eventId: event.id },
    defaults: {
      id: randomUUID(),
      userId,
      eventId: event.id,
      type,
      title,
      body,
      href,
      readAt: null,
    },
  });
  await auditedTransaction(async (transaction) =>
    publishRealtime(
      userId,
      { type: 'notification.created', notification: notificationDto(inbox) },
      `notification:${inbox.id}`,
      transaction,
    ),
  );
  const [delivery] = await NotificationDeliveryModel.findOrCreate({
    where: { eventId: event.id, userId },
    defaults: {
      id: randomUUID(),
      eventId: event.id,
      userId,
      status: 'pending',
      providerReference: null,
    },
  });
  if (delivery.status !== 'pending') return;
  const subscription = stockSubscriptionId
    ? await StockAlertSubscriptionModel.findByPk(stockSubscriptionId)
    : null;
  if (
    !user.emailVerifiedAt ||
    !(type === 'stock.available' ? pref.stockEmail : pref.transactionalEmail) ||
    (stockSubscriptionId && subscription?.status !== 'active')
  ) {
    await delivery.update({ status: 'suppressed' });
    return;
  }
  const reference = await sendLayoutEmail({
    to: user.email,
    key: `${event.id}:${userId}`,
    locale,
    recipientName: recipientNameOf(user),
    kind: notificationKind(type),
    title,
    content: body,
    details: [
      ...(order ? orderDetails(locale, order) : []),
      ...(ticket ? [{ label: commonText(locale).ticket, value: ticket.subject }] : []),
    ],
    action: { label: notificationAction(locale, type), href },
  });
  await delivery.update({ status: 'delivered', providerReference: reference });
  if (subscription) await subscription.update({ status: 'notified' });
}

export async function orderNotification(event: DomainEventModel) {
  const order = await OrderModel.findByPk(event.aggregateId);
  if (!order) return;
  await notify(event, order.userId, event.type, `/shop/orders/${order.id}`, { order });
}
export async function refundNotification(event: DomainEventModel) {
  const refund = await RefundModel.findByPk(event.aggregateId);
  if (!refund) return;
  const order = await OrderModel.findByPk(refund.orderId);
  if (order) await notify(event, order.userId, event.type, `/shop/orders/${order.id}`, { order });
}
export async function inventoryNotification(event: DomainEventModel) {
  const payload = event.payload;
  if (
    !payload ||
    typeof payload !== 'object' ||
    Array.isArray(payload) ||
    typeof payload.available !== 'number' ||
    typeof payload.previousAvailable !== 'number' ||
    payload.available <= 0 ||
    payload.previousAvailable > 0
  )
    return;
  const rows = await StockAlertSubscriptionModel.findAll({
    where: { variantId: event.aggregateId, status: 'active' },
  });
  for (const row of rows)
    await notify(event, row.userId, 'stock.available', `/shop`, { stockSubscriptionId: row.id });
}

export async function readNotifications(userId: string, id?: string) {
  if (id) await markNotificationRead(userId, id);
  else
    await auditedTransaction(async (transaction) => {
      await NotificationModel.update(
        { readAt: new Date() },
        { where: { userId, readAt: null }, transaction },
      );
      await publishRealtime(
        userId,
        { type: 'notification.read', id: null },
        `notification-read-all:${randomUUID()}`,
        transaction,
      );
    });
  return { read: true };
}
export async function unreadCount(userId: string) {
  return { count: await NotificationModel.count({ where: { userId, readAt: { [Op.is]: null } } }) };
}

/**
 * A customer message reaches the assignee (or every support staff member while the ticket is
 * unassigned or its assignee left); a staff reply reaches the customer. The author is never
 * notified. Events queued before `authorId` existed keep notifying the customer.
 */
export async function supportNotification(event: DomainEventModel) {
  const ticket = await SupportTicketModel.findByPk(event.aggregateId);
  if (!ticket) return;

  const payload = event.payload;
  const authorId =
    payload && typeof payload === 'object' && !Array.isArray(payload)
      ? payload.authorId
      : undefined;
  let recipients = [ticket.userId];

  if (typeof authorId === 'string' && authorId === ticket.userId) {
    const staff = await supportStaffIds();

    recipients =
      ticket.assigneeId && staff.includes(ticket.assigneeId) ? [ticket.assigneeId] : staff;
  }

  for (const userId of recipients.filter((id) => id !== authorId))
    await notify(
      event,
      userId,
      'support.message',
      userId === ticket.userId ? `/shop/support/${ticket.id}` : `/admin/support/${ticket.id}`,
      { ticket },
    );
}
