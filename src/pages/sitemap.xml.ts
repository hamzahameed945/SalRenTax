import type { APIRoute } from 'astro';
import { getPublishedArticles, articleUrl, asDate } from '../utils/posts';
import { CATEGORY_ORDER } from '../utils/categories';
import { PRODUCTS } from '../data/products';

/**
 * /sitemap.xml — a single-file sitemap with exactly the URLs the old
 * site's sitemap.xml listed.
 *
 * @astrojs/sitemap (see astro.config.mjs) always emits a sitemap INDEX
 * (sitemap-index.xml + sitemap-0.xml) — it has no single-file option —
 * and robots.txt advertises /sitemap.xml, so this route generates the
 * same URL set as a plain sitemap.xml. The two are kept in sync by the
 * link-audit step (see README): both must list the same 47 URLs.
 */

export const prerender = true;

const SITE = 'https://payrentax.me';

// Lastmod values copied from the old sitemap.xml.
const STATIC: { loc: string; lastmod?: string }[] = [
  { loc: '/', lastmod: '2026-12-02' },
  ...CATEGORY_ORDER.map((c) => ({ loc: `/${c}/`, lastmod: '2026-12-02' })),
  { loc: '/about/', lastmod: '2026-12-01' },
  { loc: '/contact/', lastmod: '2026-12-01' },
  { loc: '/privacy-policy/', lastmod: '2026-12-01' },
  { loc: '/terms-of-service/', lastmod: '2026-12-01' },
  { loc: '/disclaimer/', lastmod: '2026-12-01' },
  { loc: '/dmca/', lastmod: '2026-12-02' },
  { loc: '/articles/', lastmod: '2026-12-02' },
];

const SHOP: { loc: string; lastmod?: string }[] = [
  { loc: '/shop/' },
  ...PRODUCTS.map((p) => ({ loc: `/shop/${p.slug}/` })),
];

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const GET: APIRoute = async () => {
  const published = await getPublishedArticles();
  const urls: { loc: string; lastmod?: string }[] = [...STATIC];
  for (const a of published) {
    urls.push({
      loc: articleUrl(a),
      lastmod: asDate(a.data.pubDate).toISOString().slice(0, 10),
    });
  }
  urls.push(...SHOP);
  // Same order as the old sitemap: statics first, then articles.
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map(
        (u) =>
          `  <url><loc>${esc(SITE + u.loc)}</loc>` +
          (u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : '') +
          `</url>`,
      )
      .join('\n') +
    '\n</urlset>\n';
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
