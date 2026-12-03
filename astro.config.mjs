// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';
import keystatic from '@keystatic/astro';
import react from '@astrojs/react';

// Site URL — the single place the domain lives; canonicals, OG tags and
// the sitemap all derive from it.
export default defineConfig({
  site: 'https://payrentax.me',
  trailingSlash: 'ignore',

  // Hybrid output - allows the Keystatic admin panel and API routes
  // to run server-side while every content page is prerendered static.
  output: 'hybrid',
  adapter: cloudflare({
    mode: 'directory',
  }),

  integrations: [
    mdx(),
    react(),
    keystatic(),
    sitemap({
      filter: (page) =>
        !page.includes('/search') &&
        !page.includes('/keystatic') &&
        !page.includes('404'),
    }),
  ],
});
