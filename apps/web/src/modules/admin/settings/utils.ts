import { setErrors } from '@itclabs/react-ui';
import { ApiSdkError, getErrorMessage } from '@p4/api-sdk/shared';

export function applySettingsFormError(
  form: Parameters<typeof setErrors>[0],
  error: unknown,
  fallback: string,
  setSubmitError: (message?: string) => void,
  onConflict?: () => void,
) {
  const unmatched =
    error instanceof ApiSdkError ? setErrors(form, error.fieldErrors).unmatched : [];

  if (error instanceof ApiSdkError && error.status === 409) {
    onConflict?.();
  }
  if (
    !(error instanceof ApiSdkError) ||
    !Object.keys(error.fieldErrors).length ||
    unmatched.length
  ) {
    setSubmitError(getErrorMessage(error, fallback));
  }
}

export function parseCities(raw: string): string[] {
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}
