import { readAuthSession } from '@p4/auth';
import { createProcessApi, type ProcessEvents, type ProcessSnapshot } from '@p4/processes/browser';
import { createRealtimeClient } from '@p4/realtime/browser';
import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { API_BASE_URL, REALTIME_URL } from '@/constants/constants';
import useAuth from '@/hooks/use-auth';

type Listeners<T> = Set<(value: T) => void>;

function subscribeTo<T>(listeners: Listeners<T>, listener: (value: T) => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

const getToken = () => readAuthSession()?.token ?? null;

/**
 * One socket and one process API for the whole app. Screens subscribe to the events they need;
 * none of them opens its own connection.
 */
function createRealtimeHub() {
  const processListeners: Listeners<ProcessSnapshot> = new Set();
  const resyncListeners: Listeners<void> = new Set();

  const client = createRealtimeClient({
    url: REALTIME_URL,
    getToken,
    onEvent: (event) => {
      if (event.payload.type !== 'process.updated') return;
      for (const listener of processListeners) listener(event.payload.process);
    },
    // The server skipped events it could not replay: every screen reloads its snapshot.
    onResync: () => {
      for (const listener of resyncListeners) listener();
    },
  });

  const processEvents: ProcessEvents = {
    subscribe: (listener) => subscribeTo(processListeners, listener),
  };

  return {
    client,
    processEvents,
    processApi: createProcessApi({ baseUrl: API_BASE_URL, getToken }),
    subscribeResync: (listener: () => void) => subscribeTo(resyncListeners, listener),
  };
}

type RealtimeHub = ReturnType<typeof createRealtimeHub>;

type RealtimeContextValue = Omit<RealtimeHub, 'client'> & { connected: boolean };

const RealtimeContext = createContext<RealtimeContextValue | null>(null);

/** Connects with the signed-in session token and drops the socket and its offset on logout. */
export function RealtimeProvider({ children }: { children: ReactNode }) {
  const { token } = useAuth();

  const [hub] = useState(createRealtimeHub);

  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const { socket } = hub.client;
    const update = () => setConnected(socket.connected);

    socket.on('connect', update);
    socket.on('disconnect', update);

    return () => {
      socket.off('connect', update);
      socket.off('disconnect', update);
    };
  }, [hub]);

  useEffect(() => {
    // A new token restarts the replay offset inside the client; no token means signed out.
    if (token) hub.client.reset();
    else hub.client.disconnect();

    return () => {
      hub.client.disconnect();
    };
  }, [hub, token]);

  const value = useMemo(
    () => ({
      processApi: hub.processApi,
      processEvents: hub.processEvents,
      subscribeResync: hub.subscribeResync,
      connected: connected && Boolean(token),
    }),
    [hub, connected, token],
  );

  return <RealtimeContext.Provider value={value}>{children}</RealtimeContext.Provider>;
}

export function useRealtime() {
  const value = useContext(RealtimeContext);

  if (!value) throw new Error('useRealtime must be used inside RealtimeProvider');

  return value;
}
