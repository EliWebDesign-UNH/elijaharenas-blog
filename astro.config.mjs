// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// Cloudflare Pages adapter — outputs static files (or SSR if we want server functions later)
export default defineConfig({
  site: 'https://elijaharenas.blog',
  trailingSlash: 'ignore',

  build: {
    format: 'directory',
  },

  server: {
    host: '0.0.0.0',
    port: 8080,
  },

  vite: {
    server: {
      watch: {
        // Don't watch node_modules
        ignored: ['**/node_modules/**', '**/.git/**']
      }
    }
  },

  adapter: cloudflare()
});