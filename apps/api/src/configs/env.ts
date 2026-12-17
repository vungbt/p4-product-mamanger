import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// apps/api/src/configs → monorepo root .env
dotenv.config({
  path: path.resolve(__dirname, '../../../../.env'),
  quiet: true,
});

function parseCorsOrigins(raw: string | undefined): boolean | string[] {
  if (!raw || raw.trim() === '*') return true;
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

/** A positive integer from the environment, else `fallback`. */
function positiveInt(raw: string | undefined, fallback: number) {
  const value = Number(raw);

  return Number.isInteger(value) && value > 0 ? value : fallback;
}

export const env = {
  port: Number(process.env.PORT) || 3001,
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProd: (process.env.NODE_ENV ?? 'development') === 'production',
  corsOrigin: parseCorsOrigins(process.env.CORS_ORIGIN ?? 'http://localhost:5173'),
  runSeed: process.env.RUN_SEED === 'true',
  defaultLocale: process.env.LOCALE_DEFAULT || 'vi',
  jwt: {
    secret: process.env.JWT_SECRET || 'p4-dev-secret-change-me',
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    refreshExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d',
  },
  database: {
    host: process.env.DATABASE_HOST || 'localhost',
    port: Number(process.env.DATABASE_PORT || 5432),
    name: process.env.DATABASE_NAME || 'p4_product_manager',
    username: process.env.DATABASE_USERNAME || 'postgres',
    password: process.env.DATABASE_PASSWORD || 'postgres',
    /** Per process. The worker needs about two per job slot (handler plus nested work). */
    poolMax: positiveInt(process.env.DATABASE_POOL_MAX, 10),
  },
  /** Public origin of the web app; links in emails point here. */
  webUrl: (process.env.PUBLIC_WEB_URL?.trim() || 'http://localhost:5173').replace(/\/+$/, ''),
  /** SMTP relay for account and notification email, sent by the worker. No host disables email. */
  smtp: {
    host: process.env.SMTP_HOST?.trim() || '',
    port: positiveInt(process.env.SMTP_PORT, 587),
    /** `true` for implicit TLS (port 465); otherwise the connection is upgraded with STARTTLS. */
    secure: ['true', '1'].includes((process.env.SMTP_SECURE ?? '').trim().toLowerCase()),
    user: process.env.SMTP_USER?.trim() || '',
    password: process.env.SMTP_PASSWORD || '',
    from: process.env.MAIL_FROM?.trim() || 'no-reply@p4.local',
  },
  worker: {
    /** Job slots for everything except heavy work. */
    concurrency: positiveInt(process.env.WORKER_CONCURRENCY, 2),
    /** Job slots for imports and exports, so they never hold up emails and notifications. */
    heavyConcurrency: positiveInt(process.env.WORKER_HEAVY_CONCURRENCY, 1),
    /**
     * Lanes this process runs (`heavy`, `default`, comma separated; both by default). Lets a
     * dedicated container take imports/exports, and the integration tests run them in-process.
     */
    lanes: (process.env.WORKER_LANES || 'heavy,default')
      .split(',')
      .map((lane) => lane.trim())
      .filter(Boolean),
  },
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
    folder: process.env.CLOUDINARY_FOLDER || 'p4-product-manager',
    domain: process.env.CLOUDINARY_DOMAIN || 'https://api.cloudinary.com/v1_1',
    get tempFolder() {
      return `${this.folder.replace(/^\/+|\/+$/g, '')}/temp`;
    },
    get assetsFolder() {
      return `${this.folder.replace(/^\/+|\/+$/g, '')}/assets`;
    },
  },
  payment: {
    provider: (process.env.PAYMENT_PROVIDER === 'stripe' ? 'stripe' : 'mock') as 'mock' | 'stripe',
    mockSecret: process.env.PAYMENT_MOCK_SECRET || 'p4-mock-pay-secret',
    defaultShippingFee: Number(process.env.DEFAULT_SHIPPING_FEE || 30000),
    stripeSecretKey: process.env.STRIPE_SECRET_KEY || '',
    stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET || '',
    stripeCurrency: (process.env.STRIPE_CURRENCY || 'vnd').toLowerCase(),
    checkoutSuccessUrl:
      process.env.CHECKOUT_SUCCESS_URL || 'http://localhost:5173/shop/orders/{ORDER_ID}?paid=1',
    checkoutCancelUrl:
      process.env.CHECKOUT_CANCEL_URL || 'http://localhost:5173/shop/cart?cancelled=1',
  },
  google: {
    /** Đọc lúc runtime — restart API sau khi sửa .env */
    get clientId() {
      return process.env.GOOGLE_CLIENT_ID || '';
    },
  },
};
