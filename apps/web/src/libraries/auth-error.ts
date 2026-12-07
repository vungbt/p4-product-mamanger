import { ApiSdkError, getErrorMessage } from '@p4/api-sdk/shared';
import type { TFunction } from 'i18next';

export const AUTH_ERROR_KEY_MAP = {
  TOKEN_EXPIRED: 'auth.errorTokenExpired',
  INVALID_TOKEN: 'auth.errorInvalidToken',
  USER_NOT_FOUND: 'auth.errorUserNotFound',
  PASSWORD_TOO_SHORT: 'auth.passwordMinLength',
  USER_ALREADY_EXISTS: 'auth.errorEmailExists',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'auth.errorEmailExists',
} as const satisfies Record<string, string>;

export function resolveAuthErrorCode(
  code: string | null | undefined,
  fallback: string,
  t: TFunction,
): string {
  if (code && code in AUTH_ERROR_KEY_MAP) {
    return t(AUTH_ERROR_KEY_MAP[code as keyof typeof AUTH_ERROR_KEY_MAP]);
  }
  return fallback;
}

export function resolveAuthError(error: unknown, fallback: string, t: TFunction): string {
  if (error instanceof ApiSdkError && error.code && error.code in AUTH_ERROR_KEY_MAP) {
    return t(AUTH_ERROR_KEY_MAP[error.code as keyof typeof AUTH_ERROR_KEY_MAP]);
  }
  return getErrorMessage(error, fallback);
}
