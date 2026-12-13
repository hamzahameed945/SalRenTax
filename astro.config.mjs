// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';
import keystatic from '@keystatic/astro';
import react from '@astrojs/react';

// Site URL — the single place the domain lives; canonicals, OG tags and
// the sitemap all derive from it.
// Add loading="lazy" + decoding="async" to markdown images, except the
// first image in each article (likely the LCP element).
function rehypeLazyImages() {
  return (tree) => {
    let seen = 0;
    const walk = (node) => {
      if (node.type === 'element' && node.tagName === 'img') {
        seen += 1;
        node.properties = node.properties || {};
        if (seen > 1 && !node.properties.loading) node.properties.loading = 'lazy';
        if (!node.properties.decoding) node.properties.decoding = 'async';
      }
      (node.children || []).forEach(walk);
    };
    walk(tree);
  };
}

export default defineConfig({
  site: 'https://payrentax.me',
  trailingSlash: 'ignore',
  markdown: {
    rehypePlugins: [rehypeLazyImages],
  },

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
