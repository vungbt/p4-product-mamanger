export { type LifecycleStates, TRANSITIONS } from '@p4/shared';

export const CONTRACT_VERSION = '2026-11-09.1';

export const COMMERCE_POLICY = {
  currency: 'VND',
  moneyUnit: 'currency_unit',
  timezone: 'UTC',
  quoteTtlSeconds: 600,
  reservationTtlSeconds: 1800,
  returnWindowDays: 7,
  idempotencyTtlHours: 24,
  maxPageSize: 100,
};
