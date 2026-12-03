import { defineMiddleware } from 'astro:middleware';

/**
 * Canonical-host redirect — ported from the old Worker
 * (~/workspace/payrentax/src/worker.ts).
 *
 * Any host other than payrentax.me, localhost or 127.0.0.1 gets a 301 to
 * https://payrentax.me with path + query preserved. This keeps the site
 * from ever being served on a *.workers.dev or preview host.
 *
 * It does not touch /keystatic or /api/* on payrentax.me itself: the
 * redirect only fires for other hosts.
 *
 * NOTE: on Cloudflare Pages, prerendered static pages are served by
 * Pages before the worker runs, so this middleware only sees requests
 * that reach the worker (dynamic routes such as /keystatic and /api/*).
 * The canonical domain is still enforced for those, and the custom
 * domain payrentax.me is what the Pages project serves in production.
 */
const CANONICAL_HOST = 'payrentax.me';
const BYPASS_HOSTS = new Set(['localhost', '127.0.0.1']);

export const onRequest = defineMiddleware(async (context, next) => {
  const host = context.url.hostname;
  if (!BYPASS_HOSTS.has(host) && host !== CANONICAL_HOST) {
    const url = new URL(context.url);
    url.protocol = 'https:';
    url.host = CANONICAL_HOST;
    return context.redirect(url.toString(), 301);
  }
  return next();
});
