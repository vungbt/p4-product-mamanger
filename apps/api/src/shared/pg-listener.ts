import pg from 'pg';
import { env } from '@/configs/env.js';

const RECONNECT_MS = 2000;

export interface PostgresListener {
  close(): Promise<void>;
}

/**
 * A dedicated connection that LISTENs on `channels` and reconnects on its own. Notifications sent
 * while it was down are lost, so `onConnect` runs after every (re)connect: callers re-read what
 * they may have missed. Resolves after the first attempt, connected or not.
 */
export async function listenPostgres({
  channels,
  onNotification,
  onConnect,
}: {
  channels: readonly string[];
  onNotification: (channel: string, payload: string | undefined) => void;
  onConnect?: () => void;
}): Promise<PostgresListener> {
  let client: pg.Client | null = null;
  let stopped = false;
  let reconnect: ReturnType<typeof setTimeout> | undefined;

  const connect = async () => {
    if (stopped) return;
    const connection = new pg.Client({
      host: env.database.host,
      port: env.database.port,
      user: env.database.username,
      password: env.database.password,
      database: env.database.name,
      connectionTimeoutMillis: 5000,
    });
    client = connection;
    const retry = () => {
      if (stopped || reconnect) return;
      reconnect = setTimeout(() => {
        reconnect = undefined;
        void connect();
      }, RECONNECT_MS);
      reconnect.unref();
    };

    connection.on('error', () => {
      void connection.end().catch(() => {});
      retry();
    });
    connection.on('end', retry);
    connection.on('notification', (message) => onNotification(message.channel, message.payload));
    try {
      await connection.connect();
      if (stopped) {
        await connection.end();
        return;
      }
      for (const channel of channels) await connection.query(`LISTEN ${channel}`);
      onConnect?.();
    } catch {
      void connection.end().catch(() => {});
      retry();
    }
  };

  await connect();

  return {
    close: async () => {
      stopped = true;
      clearTimeout(reconnect);
      await client?.end().catch(() => {});
    },
  };
}
