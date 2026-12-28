// Dev: Vite proxy `/api` and `/socket.io` → localhost:3001. Prod: set VITE_API_URL=https://your-api-host
const API_ORIGIN = String(import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

export const API_BASE_URL = `${API_ORIGIN}/api`;

/** Socket.IO origin: the API host when the API is cross-origin, otherwise this page's origin. */
export const REALTIME_URL = API_ORIGIN || undefined;

/** Polling cadence for a running process: fast without a live socket, a safety net with one. */
export const PROCESS_POLL_MS = { offline: 2000, live: 15000 } as const;

/** Delay before a process's item table reloads after a burst of progress events. */
export const PROCESS_ITEMS_RELOAD_MS = 1000;

export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
} as const;

export const ROUTES = {
  storefront: {
    home: '/',
    login: '/login',
    register: '/register',
    password: '/account/password',
    shop: '/shop',
    productDetail: (slug: string) => `/shop?product=${encodeURIComponent(slug)}`,
    collections: '/collections',
    collectionDetailPattern: '/collections/:slug',
    collectionDetail: (slug: string) => `/collections/${encodeURIComponent(slug)}`,
    cart: '/cart',
    verifyEmail: '/verify-email',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
    profile: '/account/profile',
    emailChange: '/account/email-change',
  },
  admin: {
    login: '/admin/login',
    dashboard: '/admin/dashboard',
    products: '/admin/products',
    'product-categories': '/admin/products/categories',
    'product-new': '/admin/products/new',
    'product-edit': (id: string) => `/admin/products/${id}/edit`,
    'product-detail': (id: string) => `/admin/products/${id}`,
    'product-variants': '/admin/products/variants',
    orders: '/admin/orders',
    profile: '/admin/profile',
    'email-change': '/admin/email-change',
    settings: '/admin/settings',
    processes: '/admin/processes',
    promotions: '/admin/promotions',
    coupons: '/admin/coupons',
    'coupon-detail': (id: string) => `/admin/coupons/${id}`,
    'process-detail': (id: string) => `/admin/processes/${id}`,
    'order-detail': (id: string) => `/admin/orders/${id}`,
  },
} as const;

export * from './list';
