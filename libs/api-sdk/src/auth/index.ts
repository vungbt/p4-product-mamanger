import { createAuthClient } from 'better-auth/client';

export interface P4AuthClientOptions {
  /** Extra request headers, e.g. `Accept-Language` so Better Auth errors use the app language. */
  getHeaders?: () => HeadersInit;
}

export function createP4AuthClient(baseUrl: string, options: P4AuthClientOptions = {}) {
  return createAuthClient({
    baseURL: `${baseUrl.replace(/\/$/, '')}/auth`,
    fetchOptions: {
      credentials: 'include',
      onRequest: (context) => {
        if (options.getHeaders)
          new Headers(options.getHeaders()).forEach((value, key) => {
            context.headers.set(key, value);
          });
        return context;
      },
    },
  });
}
