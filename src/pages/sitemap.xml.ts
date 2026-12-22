import type { APIRoute } from 'astro';
import { CATEGORIES, MODELS } from '../data/site';
import { PROMPTS } from '../data/prompts';
import { BLOG_POSTS } from '../data/blog';

export const prerender = true;

const SITE = 'https://payrentax.me';
const TODAY = '2026-12-22';

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const GET: APIRoute = () => {
  const urls: { loc: string; lastmod?: string }[] = [
    { loc: '/', lastmod: TODAY },
    ...CATEGORIES.map((c) => ({ loc: `/category/${c.slug}/`, lastmod: TODAY })),
    ...MODELS.map((m) => ({ loc: `/tool/${m.slug}/`, lastmod: TODAY })),
    ...PROMPTS.map((p) => ({ loc: `/prompts/${p.slug}/`, lastmod: p.date })),
    { loc: '/blog/', lastmod: TODAY },
    ...BLOG_POSTS.map((p) => ({ loc: `/blog/${p.slug}/`, lastmod: p.date })),
    { loc: '/about/', lastmod: TODAY },
    { loc: '/contact/', lastmod: TODAY },
    { loc: '/privacy-policy/', lastmod: TODAY },
    { loc: '/terms-of-service/', lastmod: TODAY },
    { loc: '/disclaimer/', lastmod: TODAY },
    { loc: '/dmca/', lastmod: TODAY },
    { loc: '/editorial-policy/', lastmod: TODAY },
  ];

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url><loc>${esc(SITE + u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`,
    ),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
