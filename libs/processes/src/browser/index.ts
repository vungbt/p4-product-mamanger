import { useCallback, useEffect, useRef, useState } from 'react';
import type { ProcessApi, ProcessSnapshot } from '../shared/index.js';
import { isTerminalProcess } from '../shared/index.js';
import { ProcessApiError } from './client.js';

export type { ProcessApi, ProcessIssue, ProcessSnapshot, ProcessState } from '../shared/index.js';

export interface ProcessEvents {
  subscribe(listener: (process: ProcessSnapshot) => void): () => void;
}

/** Keeps the newer snapshot: a late event or response must never move a process backwards. */
export function newerProcess(previous: ProcessSnapshot | null, next: ProcessSnapshot) {
  return !previous || previous.id !== next.id || next.version >= previous.version ? next : previous;
}

/**
 * Tracks one process from its HTTP snapshot, live events and polling. The poll interval is read
 * on each tick, so callers can slow polling while a live socket is connected without restarting.
 */
export function useProcess({
  id,
  api,
  events,
  pollInterval = 2000,
}: {
  id: string | null;
  api: ProcessApi;
  events?: ProcessEvents;
  pollInterval?: number;
}) {
  const [process, setProcess] = useState<ProcessSnapshot | null>(null);

  const [error, setError] = useState<Error | null>(null);

  const [refreshVersion, requestRefresh] = useState(0);

  const interval = useRef(pollInterval);

  interval.current = pollInterval;

  const refresh = useCallback(() => requestRefresh((version) => version + 1), []);

  const accept = useCallback(
    (next: ProcessSnapshot) => {
      if (next.id === id) setProcess((previous) => newerProcess(previous, next));
    },
    [id],
  );

  useEffect(() => {
    setProcess((previous) => (previous?.id === id ? previous : null));
    setError(null);
    if (!id) return;

    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const controller = new AbortController();

    const update = (next: ProcessSnapshot) => {
      if (active && next.id === id) setProcess((previous) => newerProcess(previous, next));
    };

    const unsubscribe = events?.subscribe(update);

    const poll = async () => {
      try {
        const next = await api.getProcess(id, controller.signal);
        if (!active) return;
        update(next);
        setError(null);
        if (!isTerminalProcess(next.state))
          timer = setTimeout(() => void poll(), Math.max(1000, interval.current));
      } catch (reason) {
        if (!active) return;
        setError(reason instanceof Error ? reason : new Error('process_unavailable'));
        // A missing or forbidden process will not appear by retrying; network errors will.
        const final = reason instanceof ProcessApiError && [401, 403, 404].includes(reason.status);
        if (!final) timer = setTimeout(() => void poll(), Math.max(2000, interval.current));
      }
    };

    void poll();

    return () => {
      active = false;
      controller.abort();
      clearTimeout(timer);
      unsubscribe?.();
    };
  }, [id, api, events, refreshVersion]);

  return { process, error, refresh, accept, pending: !!id && !process && !error };
}

export type { UploadFileResult } from './client.js';
export { createProcessApi, ProcessApiError } from './client.js';
