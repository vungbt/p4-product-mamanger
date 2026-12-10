import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import { after, before, describe, test } from 'node:test';
import bcrypt from 'bcryptjs';
import { Op } from 'sequelize';
import { safeContentUrl } from '../dist/modules/content/content.validation.js';
import * as db from '../dist/sequelize/models/index.js';

test('content URL policy rejects executable and protocol-relative URLs', () => {
  assert.equal(safeContentUrl('/shop'), '/shop');
  assert.throws(() => safeContentUrl('javascript:alert(1)'));
  assert.throws(() => safeContentUrl('//evil.example'));
  assert.throws(() => safeContentUrl('/\\evil.example'));
  assert.throws(() => safeContentUrl('https://user:pass@example.com'));
});
const require = createRequire(import.meta.url);
const { io } = require('../node_modules/socket.io-client');
const base = process.env.P4_TEST_API_URL;
describe('content/support/notifications local APIs', { skip: !base }, () => {
  const suffix = randomUUID();
  let admin, customer, other, post, ticket;
  const userIds = [];
  const roomTicketIds = [];
  const sockets = [];
  async function call(method, path, body, session = customer, expected = 200) {
    const res = await fetch(base + path, {
      method,
      headers: {
        'content-type': 'application/json',
        ...(session ? { authorization: `Bearer ${session.token}` } : {}),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const result = await res.json();
    assert.equal(res.status, expected, `${method} ${path}: ${JSON.stringify(result)}`);
    return result.data;
  }
  before(async () => {
    assert.ok(['127.0.0.1', 'localhost'].includes(new URL(base).hostname));
    admin = await call(
      'POST',
      '/auth/login',
      { email: 'admin@example.com', password: 'password123' },
      null,
    );
    for (const label of ['content-test', 'content-other']) {
      const user = await db.UserModel.create({
        email: `${label}-${suffix}@example.invalid`,
        role: 'user',
        passwordHash: await bcrypt.hash('test-password-12345', 10),
      });
      userIds.push(user.id);
      const session = await call(
        'POST',
        '/auth/login',
        { email: user.email, password: 'test-password-12345' },
        null,
      );
      if (!customer) customer = session;
      else other = session;
    }
  });
  after(async () => {
    for (const socket of sockets) socket.disconnect();
    try {
      // Support events now also notify staff (the seeded admin): drop what they created first.
      const supportEvents = await db.DomainEventModel.findAll({
        where: { aggregateId: [ticket?.id, ...roomTicketIds].filter(Boolean) },
      });
      const eventIds = supportEvents.map((event) => event.id);
      const notices = await db.NotificationModel.findAll({ where: { eventId: eventIds } });
      await db.RealtimeEventModel.destroy({
        where: { dedupeKey: notices.map((notice) => `notification:${notice.id}`) },
      });
      await db.NotificationModel.destroy({ where: { eventId: eventIds } });
      await db.NotificationDeliveryModel.destroy({ where: { eventId: eventIds } });
      await db.SupportMessageModel.destroy({ where: { ticketId: roomTicketIds } });
      await db.SupportTicketModel.destroy({ where: { id: roomTicketIds } });
      await db.DomainEventModel.destroy({ where: { aggregateId: roomTicketIds } });
      if (ticket) {
        await db.SupportMessageModel.destroy({ where: { ticketId: ticket.id } });
        await db.SupportTicketModel.destroy({ where: { id: ticket.id } });
      }
      if (post) {
        await db.ContentRevisionModel.destroy({ where: { entryId: post.id } });
        await db.ContentRedirectModel.destroy({ where: { entryId: post.id } });
        await db.ContentEntryModel.destroy({ where: { id: post.id } });
        await db.DomainEventModel.destroy({ where: { aggregateId: post.id } });
      }
      await db.RealtimeEventModel.destroy({ where: { userId: userIds } });
      await db.NotificationModel.destroy({ where: { userId: userIds } });
      await db.NotificationDeliveryModel.destroy({ where: { userId: userIds } });
      await db.NotificationPreferencesModel.destroy({ where: { userId: userIds } });
      await db.DomainEventModel.destroy({ where: { aggregateId: ticket?.id ?? '' } });
      await db.AuditLogModel.destroy({
        where: {
          [Op.or]: [{ actorId: userIds }, { resourceId: [post?.id, ticket?.id].filter(Boolean) }],
        },
      });
      await db.RefreshTokenModel.destroy({ where: { userId: userIds } });
      await db.UserModel.destroy({ where: { id: userIds } });
    } finally {
      await db.sequelize.close();
    }
  });
  test('drafts stay private and editing published content preserves the public revision', async () => {
    const input = {
      slug: `test-${suffix}`,
      title: 'Original',
      body: [{ type: 'paragraph', text: 'Safe body' }],
    };
    await call(
      'POST',
      '/admin/posts',
      { ...input, body: [{ type: 'paragraph', text: '<script>evil</script>' }] },
      admin,
      400,
    );
    post = await call('POST', '/admin/posts', input, admin, 201);
    await call('GET', `/posts/${input.slug}`, undefined, null, 404);
    post = await call(
      'POST',
      `/admin/posts/${post.id}/publish`,
      { expectedVersion: post.version },
      admin,
    );
    assert.equal((await call('GET', `/posts/${input.slug}`, undefined, null)).title, 'Original');
    post = await call(
      'PATCH',
      `/admin/posts/${post.id}`,
      { ...input, title: 'Unpublished change', expectedVersion: post.version },
      admin,
    );
    assert.equal((await call('GET', `/posts/${input.slug}`, undefined, null)).title, 'Original');
    await call('PATCH', `/admin/posts/${post.id}`, { ...input, expectedVersion: 1 }, admin, 409);
    await call(
      'POST',
      `/admin/posts/${post.id}/publish`,
      { expectedVersion: post.version },
      customer,
      403,
    );
  });
  test('support ownership, internal messages and version conflicts are enforced', async () => {
    ticket = await call(
      'POST',
      '/support/tickets',
      { subject: 'Test request', category: 'other', body: 'Customer message' },
      customer,
      201,
    );
    await call('GET', `/support/tickets/${ticket.id}`, undefined, other, 403);
    await call(
      'POST',
      `/support/tickets/${ticket.id}/messages`,
      { body: 'Cannot inject internal', internal: true, expectedVersion: ticket.version },
      customer,
      403,
    );
    await call(
      'POST',
      `/support/tickets/${ticket.id}/messages`,
      { body: 'Staff private note', internal: true, expectedVersion: ticket.version },
      admin,
      201,
    );
    const publicMessages = await call('GET', `/support/tickets/${ticket.id}/messages`);
    assert.equal(publicMessages.length, 1);
    assert.equal(publicMessages[0].internal, false);
    const staffMessages = await call(
      'GET',
      `/support/tickets/${ticket.id}/messages`,
      undefined,
      admin,
    );
    assert.equal(staffMessages.length, 2);
    await call(
      'POST',
      `/support/tickets/${ticket.id}/messages`,
      { body: 'Stale', expectedVersion: ticket.version },
      customer,
      409,
    );
    const refreshed = await call('GET', `/support/tickets/${ticket.id}`);
    await call('POST', `/support/tickets/${ticket.id}/close`, {
      reason: 'Resolved',
      expectedVersion: refreshed.version,
    });
  });
  test('support rooms deliver live messages only to people who may read the ticket', async () => {
    const url = new URL(base).origin;
    const connect = (session) =>
      new Promise((resolve, reject) => {
        // A far offset skips replaying older per-user events; rooms are live-only anyway.
        const socket = io(url, {
          auth: { token: session.token, offset: '999999999999999' },
          transports: ['websocket'],
          forceNew: true,
        });
        sockets.push(socket);
        const events = [];
        socket.on('room', (event) => events.push(event));
        socket.once('connect', () => resolve({ socket, events }));
        socket.once('connect_error', reject);
      });
    const join = (socket, room) =>
      new Promise((resolve) => socket.emit('room:join', { room }, (result) => resolve(result.ok)));
    const messages = ({ events }) =>
      events.filter((event) => event.type === 'support.message').map((event) => event.message.body);
    const latestTicket = ({ events }) =>
      events.filter((event) => event.type === 'support.ticket').at(-1)?.ticket;

    const live = await call(
      'POST',
      '/support/tickets',
      { subject: 'Live chat', category: 'other', body: 'Opening message' },
      customer,
      201,
    );
    roomTicketIds.push(live.id);
    const [mine, foreign, staff] = await Promise.all([
      connect(customer),
      connect(other),
      connect(admin),
    ]);
    const room = `ticket:${live.id}`;
    assert.equal(await join(mine.socket, room), true);
    assert.equal(await join(foreign.socket, room), false);
    assert.equal(await join(staff.socket, room), true);
    assert.equal(await join(staff.socket, 'ticket:not-a-ticket'), false);

    const steps = [
      [admin, { body: 'Staff private note', internal: true }],
      [admin, { body: 'Staff reply' }],
      [customer, { body: 'Customer reply' }],
    ];
    for (const [index, [session, body]] of steps.entries())
      await call(
        'POST',
        `/support/tickets/${live.id}/messages`,
        { ...body, expectedVersion: index + 1 },
        session,
        201,
      );
    const deadline = Date.now() + 5000;
    while (messages(staff).length < 3 && Date.now() < deadline)
      await new Promise((resolve) => setTimeout(resolve, 50));

    assert.deepEqual(messages(staff), ['Staff private note', 'Staff reply', 'Customer reply']);
    assert.deepEqual(messages(mine), ['Staff reply', 'Customer reply']);
    assert.deepEqual(foreign.events, []);
    // The staff inbox and the customer's own room follow the ticket version for the next write.
    assert.equal(latestTicket(staff)?.version, 4);
    assert.equal(latestTicket(mine)?.version, 4);

    // After a reconnect the chat fetches only what it may have missed.
    const missed = await call(
      'GET',
      `/support/tickets/${live.id}/messages?sortOrder=asc&createdFrom=${encodeURIComponent(
        mine.events.find((event) => event.type === 'support.message').message.createdAt,
      )}`,
    );
    assert.deepEqual(
      missed.map((message) => message.body),
      ['Staff reply', 'Customer reply'],
    );
  });
  test('support notifications skip the author and route customer messages to staff', async () => {
    const { supportNotification } = await import(
      '../dist/modules/notifications/notifications.service.js'
    );
    const routed = await call(
      'POST',
      '/support/tickets',
      { subject: 'Who hears about this', category: 'other', body: 'Customer opens' },
      customer,
      201,
    );
    roomTicketIds.push(routed.id);
    // Delivered status keeps a running local worker from claiming these hand-made events.
    const deliver = async (authorId) => {
      const event = await db.DomainEventModel.create({
        id: randomUUID(),
        type: 'support.message',
        aggregateType: 'support_ticket',
        aggregateId: routed.id,
        payload: { ticketId: routed.id, userId: customer.user.id, authorId },
        status: 'delivered',
        attempts: 1,
        availableAt: new Date(),
        leaseUntil: null,
        deliveredAt: new Date(),
      });
      await supportNotification(event);
      const rows = await db.NotificationModel.findAll({ where: { eventId: event.id } });

      return rows.map((row) => ({ userId: row.userId, href: row.href }));
    };
    const staffIds = (
      await db.UserModel.findAll({ where: { role: 'admin', accountStatus: 'active' } })
    ).map((user) => user.id);

    // Unassigned: every support staff member hears; the customer who wrote does not.
    const fromCustomer = await deliver(customer.user.id);
    assert.ok(fromCustomer.some(({ userId }) => userId === admin.user.id));
    assert.ok(fromCustomer.every(({ userId }) => staffIds.includes(userId)));
    assert.ok(fromCustomer.every(({ href }) => href === `/admin/support/${routed.id}`));

    // A staff reply reaches only the customer, never the staff author.
    assert.deepEqual(await deliver(admin.user.id), [
      { userId: customer.user.id, href: `/shop/support/${routed.id}` },
    ]);

    // Assigned: only the assignee hears about the next customer message.
    await call(
      'POST',
      `/admin/support/tickets/${routed.id}/assign`,
      { assigneeId: admin.user.id, expectedVersion: routed.version },
      admin,
    );
    assert.deepEqual(await deliver(customer.user.id), [
      { userId: admin.user.id, href: `/admin/support/${routed.id}` },
    ]);
  });
  test('notification preferences are versioned and inbox/read actions are scoped', async () => {
    let pref = await call('GET', '/me/notification-preferences');
    pref = await call('PATCH', '/me/notification-preferences', {
      expectedVersion: pref.version,
      transactionalEmail: false,
      marketingEmail: false,
      stockEmail: false,
    });
    await call(
      'PATCH',
      '/me/notification-preferences',
      {
        expectedVersion: pref.version - 1,
        transactionalEmail: true,
        marketingEmail: true,
        stockEmail: true,
      },
      customer,
      409,
    );
    const event = await db.DomainEventModel.create({
      id: randomUUID(),
      type: 'support.message',
      aggregateType: 'support_ticket',
      aggregateId: ticket.id,
      payload: { ticketId: ticket.id },
      status: 'pending',
      attempts: 0,
      availableAt: new Date(),
      leaseUntil: null,
      deliveredAt: null,
    });
    const { supportNotification } = await import(
      '../dist/modules/notifications/notifications.service.js'
    );
    await supportNotification(event);
    await supportNotification(event);
    // Other support tests (and a running local worker) also fill this inbox: check this event's own.
    const notices = await db.NotificationModel.findAll({ where: { eventId: event.id } });
    assert.deepEqual(
      notices.map((notice) => notice.userId),
      [customer.user.id],
    );
    const unread = (await call('GET', '/notifications/unread-count')).count;
    await call('POST', `/notifications/${notices[0].id}/read`, {}, other, 404);
    await call('POST', `/notifications/${notices[0].id}/read`, {});
    assert.equal((await call('GET', '/notifications/unread-count')).count, unread - 1);
    assert.equal(
      await db.NotificationDeliveryModel.count({
        where: { eventId: event.id, userId: userIds[0], status: 'suppressed' },
      }),
      1,
    );
  });
});
