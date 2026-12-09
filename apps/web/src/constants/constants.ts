// Dev: Vite proxy `/api` → localhost:3001. Prod (Vercel): set VITE_API_URL=https://your-api-host
export const API_BASE_URL = import.meta.env.VITE_API_URL
  ? `${String(import.meta.env.VITE_API_URL).replace(/\/$/, '')}/api`
  : '/api';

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
  },
} as const;

export * from './list';
