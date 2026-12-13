// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';

// Read real pixel dimensions from image file headers (WebP + JPEG) so
// markdown images can carry width/height attributes (CLS guard; CSS
// already reserves aspect-ratio, attributes make it explicit in HTML).
// Returns null on any failure — an enhancement, never a build risk.
const dimCache = new Map();
function imageSize(src) {
  if (dimCache.has(src)) return dimCache.get(src);
  let size = null;
  try {
    const file = path.join(process.cwd(), 'public', decodeURIComponent(src));
    const fd = fs.openSync(file, 'r');
    const head = Buffer.alloc(64 * 1024);
    const read = fs.readSync(fd, head, 0, head.length, 0);
    fs.closeSync(fd);
    const b = head.subarray(0, read);
    if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = b.toString('ascii', 12, 16);
      if (chunk === 'VP8X') {
        size = { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
      } else if (chunk === 'VP8L') {
        const bits = b.readUInt32LE(21);
        size = { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
      } else if (chunk === 'VP8 ') {
        size = { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
      }
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      let off = 2;
      while (off + 9 < b.length) {
        if (b[off] !== 0xff) break;
        const marker = b[off + 1];
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          size = { height: b.readUInt16BE(off + 5), width: b.readUInt16BE(off + 7) };
          break;
        }
        off += 2 + b.readUInt16BE(off + 2);
      }
    }
  } catch {
    size = null;
  }
  dimCache.set(src, size);
  return size;
}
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
        const src = node.properties.src;
        if (typeof src === 'string' && src.startsWith('/') && !node.properties.width) {
          const size = imageSize(src);
          if (size) {
            node.properties.width = size.width;
            node.properties.height = size.height;
          }
        }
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
