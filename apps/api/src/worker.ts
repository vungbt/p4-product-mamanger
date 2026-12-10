import { logger } from '@p4/server-core';
import { env } from '@/configs/env.js';
import { assertProductionConfig } from '@/configs/production.js';
import { eventHandlers, HEAVY_JOB_TYPES, scheduledContentSweep } from '@/modules/jobs/handlers.js';
import {
  type JobLane,
  runNextEvent,
  sweepExpiredReservations,
} from '@/modules/jobs/jobs.service.js';
import { sweepProcessFiles } from '@/modules/processes/process-retention.service.js';
import { sweepRealtimeEvents } from '@/modules/realtime/realtime.service.js';
import { sequelize } from '@/sequelize/models/index.js';
import { listenPostgres } from '@/shared/pg-listener.js';

/** Sent by the domain_events insert trigger once the enqueuing transaction commits. */
const JOBS_CHANNEL = 'p4_jobs';
/**
 * Idle slots still look this often: retries become due on a timer (no insert, so no NOTIFY),
 * dead workers' leases expire, and a wake-up can be lost while the listener reconnects.
 */
const IDLE_POLL_MS = 5000;
const FAILED_CLAIM_PAUSE_MS = 1000;
const SWEEP_MS = 30_000;

let stopped = false;
const jobWaiters = new Set<() => void>();
const stopWaiters = new Set<() => void>();

function wake(waiters: Set<() => void>) {
  for (const resolve of [...waiters]) resolve();
}

/** Sleeps up to `ms`, or until one of `waiters` is woken. */
function pause(ms: number, waiters: Set<() => void>) {
  return new Promise<void>((resolve) => {
    const done = () => {
      clearTimeout(timer);
      waiters.delete(done);
      resolve();
    };
    const timer = setTimeout(done, ms);

    waiters.add(done);
  });
}

function stop() {
  stopped = true;
  wake(jobWaiters);
  wake(stopWaiters);
}

process.on('SIGTERM', stop);
process.on('SIGINT', stop);

/** One job at a time; several slots run side by side and SKIP LOCKED keeps them apart. */
async function runSlot(name: string, lane: JobLane) {
  while (!stopped) {
    try {
      if (!(await runNextEvent(eventHandlers, lane))) await pause(IDLE_POLL_MS, jobWaiters);
    } catch {
      logger.error(`[worker] ${name} claim failed`);
      await pause(FAILED_CLAIM_PAUSE_MS, stopWaiters);
    }
  }
}

/** Heartbeat and retention sweeps on their own loop, so they never wait behind a job. */
async function runSweeps() {
  while (!stopped) {
    try {
      await sequelize.query(
        "INSERT INTO worker_heartbeats (id,last_seen_at) VALUES ('commerce',NOW()) ON CONFLICT(id) DO UPDATE SET last_seen_at=NOW()",
      );
      await sweepExpiredReservations();
      await scheduledContentSweep();
      await sweepProcessFiles();
      await sweepRealtimeEvents();
    } catch {
      logger.error('[worker] Scheduled sweep failed');
    }
    await pause(SWEEP_MS, stopWaiters);
  }
}

const LANES = ['heavy', 'default'] as const;

/** The lanes named in WORKER_LANES; an unknown or empty list stops startup instead of idling. */
function selectedLanes() {
  const unknown = env.worker.lanes.filter((lane) => !LANES.some((known) => known === lane));
  if (unknown.length || env.worker.lanes.length === 0)
    throw new Error(`WORKER_LANES must list heavy and/or default, got "${env.worker.lanes}"`);

  return new Set(env.worker.lanes);
}

async function main() {
  assertProductionConfig();
  const lanes = selectedLanes();
  await sequelize.authenticate();

  const listener = await listenPostgres({
    channels: [JOBS_CHANNEL],
    onNotification: () => wake(jobWaiters),
    // Inserts made while the listener was down sent no signal we heard.
    onConnect: () => wake(jobWaiters),
  });
  // Each lane claims only types this build can handle: during a rolling deploy an older worker
  // leaves new event types to the newer one instead of failing them into dead_letter.
  const handled = [...eventHandlers.keys()];
  const heavyTypes = new Set<string>(HEAVY_JOB_TYPES);
  const heavy: JobLane = { types: handled.filter((type) => heavyTypes.has(type)) };
  const light: JobLane = { types: handled.filter((type) => !heavyTypes.has(type)) };

  try {
    // A stop lets every slot finish its current job before the process exits.
    await Promise.all([
      runSweeps(),
      ...(lanes.has('heavy')
        ? Array.from({ length: env.worker.heavyConcurrency }, () => runSlot('heavy', heavy))
        : []),
      ...(lanes.has('default')
        ? Array.from({ length: env.worker.concurrency }, () => runSlot('default', light))
        : []),
    ]);
  } finally {
    await listener.close();
    await sequelize.close();
  }
}

main().catch((error) => {
  logger.error(`[worker] Startup failed${error instanceof Error ? `: ${error.message}` : ''}`);
  process.exitCode = 1;
});
