import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ['react', 'react-dom', 'i18next', 'react-i18next'],
    alias: [
      {
        find: '@p4/api-client',
        replacement: path.resolve(import.meta.dirname, '../../libs/api-client/src/index.tsx'),
      },
      {
        find: '@p4/shared',
        replacement: path.resolve(import.meta.dirname, '../../libs/shared/src/index.ts'),
      },
      {
        find: '@p4/auth',
        replacement: path.resolve(import.meta.dirname, '../../libs/auth/src/index.ts'),
      },
      {
        find: '@',
        replacement: path.resolve(import.meta.dirname, 'src'),
      },
    ],
  },
  build: {
    rolldownOptions: {
      output: {
        // Long-lived vendor chunks keep the entry small and cache across releases.
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
            },
            { name: 'query', test: /[\\/]node_modules[\\/]@tanstack[\\/]/ },
            { name: 'i18n', test: /[\\/]node_modules[\\/](i18next|react-i18next)[\\/]/ },
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        // API_PROXY_TARGET=http://127.0.0.1:3001 pnpm dev:web checks the web against a local API.
        target: process.env.API_PROXY_TARGET ?? 'https://p4-api.itclabs.site',
        changeOrigin: true,
        secure: false,
      },
      // Realtime (process progress, notifications) shares the API origin.
      '/socket.io': {
        target: process.env.API_PROXY_TARGET ?? 'https://p4-api.itclabs.site',
        changeOrigin: true,
        secure: false,
        ws: true,
      },
    },
  },
});
