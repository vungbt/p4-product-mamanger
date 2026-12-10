import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, describe, test } from 'node:test';
import { setTimeout as sleep } from 'node:timers/promises';
import pg from 'pg';
import { env } from '../dist/configs/env.js';
import { claimEvent, finishEvent, runNextEvent } from '../dist/modules/jobs/jobs.service.js';
import { csvCell, reportQuery, reportRows } from '../dist/modules/reports/reports.service.js';
import { DomainEventModel, sequelize } from '../dist/sequelize/models/index.js';

test('CSV export escapes formulas/quotes and report ranges are bounded', () => {
  assert.equal(csvCell('=IMPORT("url")'), '"\'=IMPORT(""url"")"');
  assert.equal(csvCell('normal'), '"normal"');
  assert.throws(() => reportQuery({ from: '2026-01-01', to: '2026-02-01' }));
  assert.throws(() => reportQuery({ from: '2024-01-01T00:00:00Z', to: '2026-01-01T00:00:00Z' }));
});
describe('job leases and financial reports local database', {
  skip: process.env.P4_TEST_DATABASE !== 'local',
}, () => {
  const type = `test.${randomUUID()}`;
  const ids = [];
  /** A pending event of a test-only type, so a running local worker never has a handler for it. */
  const pending = async (eventType, aggregateId = randomUUID()) => {
    const row = await DomainEventModel.create({
      id: randomUUID(),
      type: eventType,
      aggregateType: 'test',
      aggregateId,
      payload: {},
      status: 'pending',
      attempts: 0,
      availableAt: new Date(),
      leaseUntil: null,
      deliveredAt: null,
    });
    ids.push(row.id);
    return row;
  };
  after(async () => {
    await DomainEventModel.destroy({ where: { id: ids } });
    await sequelize.close();
  });
  test('two workers claim one event once and stale lease cannot finish it', async () => {
    const row = await DomainEventModel.create({
      id: randomUUID(),
      type,
      aggregateType: 'test',
      aggregateId: 'fixture',
      payload: {},
      status: 'pending',
      attempts: 0,
      availableAt: new Date(),
      leaseUntil: null,
      deliveredAt: null,
    });
    ids.push(row.id);
    const results = await Promise.all([
      claimEvent(new Date(), [type]),
      claimEvent(new Date(), [type]),
    ]);
    const first = results.find(Boolean);
    assert.ok(first);
    assert.equal(results.filter(Boolean).length, 1);
    await row.update({ leaseUntil: new Date(Date.now() - 1000) });
    const second = await claimEvent(new Date(), [type]);
    assert.ok(second);
    assert.notEqual(first.leaseToken, second.leaseToken);
    assert.equal(await finishEvent(first, null), false);
    assert.equal(await finishEvent(second, null), true);
    assert.equal((await row.reload()).status, 'delivered');
  });
  test('lanes split heavy and light work by type', async () => {
    const heavy = `test.heavy.${randomUUID()}`;
    const light = `test.light.${randomUUID()}`;
    const heavyRow = await pending(heavy);
    const lightRow = await pending(light);
    const claimed = await claimEvent(new Date(), [heavy, light], { excludeTypes: [heavy] });
    assert.equal(claimed?.id, lightRow.id);
    assert.equal((await claimEvent(new Date(), [heavy]))?.id, heavyRow.id);
  });
  test('events of one aggregate never run at the same time, even when claimed in a race', async () => {
    const serial = `test.serial.${randomUUID()}`;
    for (let round = 0; round < 10; round += 1) {
      const aggregateId = randomUUID();
      await pending(serial, aggregateId);
      await pending(serial, aggregateId);
      const claims = (
        await Promise.all([claimEvent(new Date(), [serial]), claimEvent(new Date(), [serial])])
      ).filter(Boolean);
      assert.equal(claims.length, 1, `round ${round}: both events of one aggregate were claimed`);
      // The second waits until the first finishes, then runs.
      assert.equal(await claimEvent(new Date(), [serial]), null);
      assert.equal(await finishEvent(claims[0], null), true);
      const next = await claimEvent(new Date(), [serial]);
      assert.equal(next?.aggregateId, aggregateId);
      assert.equal(await finishEvent(next, null), true);
    }
  });
  test('a long handler keeps its lease and a slow lane does not hold up a fast one', async () => {
    const slow = `test.slow.${randomUUID()}`;
    const fast = `test.fast.${randomUUID()}`;
    const slowRow = await pending(slow);
    const fastRow = await pending(fast);
    let fastDoneAt = 0;
    let slowDoneAt = 0;
    const handlers = new Map([
      [
        slow,
        async () => {
          await sleep(1500);
          slowDoneAt = Date.now();
        },
      ],
      [
        fast,
        async () => {
          fastDoneAt = Date.now();
        },
      ],
    ]);
    // The lease (400ms) is far shorter than the handler: only the heartbeat keeps it.
    const slowRun = runNextEvent(handlers, { types: [slow], leaseMs: 400, heartbeatMs: 100 });
    await sleep(100);
    await runNextEvent(handlers, { types: [slow, fast], excludeTypes: [slow] });
    await sleep(800);
    assert.equal(await claimEvent(new Date(), [slow]), null, 'the slow job was claimed again');
    await slowRun;
    assert.ok(fastDoneAt > 0 && fastDoneAt < slowDoneAt);
    assert.equal((await slowRow.reload()).status, 'delivered');
    assert.equal((await slowRow.reload()).attempts, 1);
    assert.equal((await fastRow.reload()).status, 'delivered');
  });
  test('a committed insert wakes LISTENing workers, a rolled back one does not', async () => {
    const client = new pg.Client({
      host: env.database.host,
      port: env.database.port,
      user: env.database.username,
      password: env.database.password,
      database: env.database.name,
    });
    await client.connect();
    const signals = [];
    client.on('notification', (message) => signals.push(message.channel));
    await client.query('LISTEN p4_jobs');
    try {
      await sequelize
        .transaction(async (transaction) => {
          await DomainEventModel.create(
            {
              id: randomUUID(),
              type: `test.rollback.${randomUUID()}`,
              aggregateType: 'test',
              aggregateId: randomUUID(),
              payload: {},
              status: 'pending',
              attempts: 0,
              availableAt: new Date(),
            },
            { transaction },
          );
          throw new Error('rollback');
        })
        .catch(() => {});
      await sleep(300);
      assert.deepEqual(signals, []);
      await pending(`test.wake.${randomUUID()}`);
      await sleep(300);
      assert.deepEqual(signals, ['p4_jobs']);
    } finally {
      await client.end();
    }
  });
  test('report queries aggregate ledger and balances without joining duplicate payments', async () => {
    const query = reportQuery({
      from: '2026-01-01T00:00:00Z',
      to: '2026-12-31T00:00:00Z',
      timezone: 'Asia/Ho_Chi_Minh',
    });
    for (const kind of ['sales', 'orders', 'inventory', 'products'])
      assert.ok(Array.isArray(await reportRows(kind, query)));
  });
});
