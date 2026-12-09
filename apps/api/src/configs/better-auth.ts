import { AUTH_AUDIT_ACTIONS, type AuthEmailRequest, createBetterAuth } from '@p4/server-core';
import pg from 'pg';
import { UserModel } from '@/sequelize/models/index.js';
import { auditedTransaction, recordAudit } from '@/shared/audit/audited-command.js';
import { seal } from '@/shared/commerce/encryption.js';
import { enqueueEvent } from '@/shared/commerce/persistence.js';
import { env } from './env.js';
import { i18next } from './i18n.js';
import { isBlockedPassword } from './production.js';

export const authPool = new pg.Pool({
  host: env.database.host,
  port: env.database.port,
  user: env.database.username,
  password: env.database.password,
  database: env.database.name,
  max: 5,
  allowExitOnIdle: true,
});

/** Mail goes through the outbox; the worker sends it after commit. */
async function queueAuthEmail({ userId, email, url, purpose }: AuthEmailRequest) {
  await auditedTransaction(async (transaction) => {
    await enqueueEvent(
      {
        type: 'auth.mail_requested',
        aggregateType: 'user',
        aggregateId: userId,
        payload: {
          encrypted: seal(JSON.stringify({ to: email, url, purpose })),
          expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
        },
      },
      transaction,
    );
  });
}

export const authAuditActions = AUTH_AUDIT_ACTIONS;

const AUTH_LANGUAGES = ['vi', 'en'];

/** Better Auth errors in the request language, from `error.json` › `better_auth.<CODE>`. */
function translateAuthError(code: string, acceptLanguage: string | null) {
  const language =
    acceptLanguage
      ?.split(',')
      .map((part) => part.split(';')[0]?.trim().slice(0, 2).toLowerCase())
      .find((tag) => tag !== undefined && AUTH_LANGUAGES.includes(tag)) ?? env.defaultLocale;
  const key = `better_auth.${code}`;
  const message = i18next.getFixedT(language, 'error')(key);

  return message === key ? undefined : message;
}

export const auth = createBetterAuth({
  appName: 'P4 Store',
  translateError: translateAuthError,
  baseURL:
    process.env.BETTER_AUTH_URL ?? process.env.PUBLIC_API_URL ?? `http://127.0.0.1:${env.port}`,
  secret: process.env.BETTER_AUTH_SECRET ?? env.jwt.secret,
  pool: authPool,
  trustedOrigins: [
    ...(Array.isArray(env.corsOrigin) ? env.corsOrigin : []),
    ...(!env.isProd ? ['http://127.0.0.1:5173', 'http://localhost:5173'] : []),
  ],
  isProd: env.isProd,
  isBlockedPassword,
  sendAuthEmail: queueAuthEmail,
  loadUser: async (id) => {
    const user = await UserModel.findByPk(id);
    return user ? { id: user.id, email: user.email, role: user.role } : null;
  },
  audit: { auditedTransaction, recordAudit },
  socialSignInBlockedRoles: ['admin'],
  ...(env.google.clientId
    ? {
        google: {
          clientId: env.google.clientId,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
        },
      }
    : {}),
});

/**
 * Better Auth's rate limiter answers before any hook runs, so its 429 is localized here; every
 * other auth error is localized by `translateError` in the after hook.
 */
export async function authHandler(request: Request): Promise<Response> {
  const response = await auth.handler(request);

  if (response.status !== 429) return response;
  const code = 'TOO_MANY_REQUESTS';
  const message = translateAuthError(code, request.headers.get('accept-language'));

  if (!message) return response;
  return new Response(JSON.stringify({ code, message }), {
    status: 429,
    headers: response.headers,
  });
}
