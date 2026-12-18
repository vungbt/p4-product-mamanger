import { ApiSdkError } from '@p4/api-sdk/shared';
import { useCallback, useEffect, useRef, useState } from 'react';

type SyncedForm<TValues> = {
  state: { isDirty: boolean };
  reset: (values?: TValues) => void;
};

function areValuesEqual<T extends Record<string, unknown>>(a: T, b: T): boolean {
  const keys = Object.keys(a) as (keyof T)[];
  return keys.every((key) => Object.is(a[key], b[key]));
}

export function useSyncedVersion<TValues extends Record<string, unknown>>(
  serverVersion: number,
  serverValues: TValues,
  form: SyncedForm<TValues>,
) {
  const [baseVersion, setBaseVersion] = useState(serverVersion);
  const [hasConflict, setHasConflict] = useState(false);
  const syncedVersionRef = useRef(serverVersion);
  const syncedValuesRef = useRef(serverValues);

  useEffect(() => {
    const valuesChanged = !areValuesEqual(serverValues, syncedValuesRef.current);
    const versionChanged = serverVersion !== syncedVersionRef.current;

    if (!valuesChanged && !versionChanged) return;

    if (valuesChanged && form.state.isDirty) return;

    if (valuesChanged) {
      form.reset(serverValues);
      syncedValuesRef.current = serverValues;
    }

    syncedVersionRef.current = serverVersion;
    setBaseVersion(serverVersion);
    setHasConflict(false);
  }, [serverVersion, serverValues, form]);

  const markSaved = useCallback(
    (savedVersion: number, savedValues: TValues) => {
      form.reset(savedValues);
      syncedValuesRef.current = savedValues;
      syncedVersionRef.current = savedVersion;
      setBaseVersion(savedVersion);
      setHasConflict(false);
    },
    [form],
  );

  const checkConflict = useCallback((error: unknown) => {
    if (error instanceof ApiSdkError && error.status === 409) {
      setHasConflict(true);
    }
  }, []);

  return [baseVersion, hasConflict, markSaved, checkConflict] as const;
}
