import type { APIRoute } from 'astro';

/**
 * POST /api/subscribe — ported exactly from the old Worker's /api/subscribe
 * (~/workspace/payrentax/src/worker.ts).
 *
 * Validates the email, trims/lowercases it, dedupes, caps the list at
 * 10,000, and stores { email, at } in KV LITTLE_MAKERS_DATA under
 * lm-subscribers-v1. Returns { ok: true }.
 *
 * In local dev there is no Cloudflare KV binding by default, so the
 * endpoint answers 503 instead of pretending the signup worked. (In
 * practice `astro dev` with the Cloudflare adapter provides a local
 * simulated KV from wrangler.toml, so subscribe works in dev too.)
 */

const SUBS_KEY = 'lm-subscribers-v1';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Server endpoint — must NOT be prerendered, or Cloudflare Pages would
// exclude it from the worker routes and POST /api/subscribe would 404.
export const prerender = false;

interface Env {
  LITTLE_MAKERS_DATA?: KVNamespace;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const POST: APIRoute = async ({ request, locals }) => {
  const env = (locals as unknown as { runtime?: { env?: Env } }).runtime?.env ?? {};
  const kv = env.LITTLE_MAKERS_DATA;
  if (!kv) {
    return json({ ok: false, error: 'Subscribe is unavailable right now — please try again later.' }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Request body must be valid JSON.' }, 400);
  }
  const email =
    body && typeof body === 'object' ? (body as { email?: unknown }).email : undefined;
  if (
    typeof email !== 'string' ||
    email.length > 254 ||
    !EMAIL_RE.test(email.trim())
  ) {
    return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }
  const clean = email.trim().toLowerCase();

  let list: Array<{ email: string; at: string }> = [];
  try {
    const stored = await kv.get(SUBS_KEY, 'json');
    if (Array.isArray(stored)) list = stored as typeof list;
  } catch {
    // Treat an unreadable list as empty, same as the old worker.
  }

  if (!list.some((s) => s.email === clean)) {
    if (list.length >= 10000) {
      return json({ ok: false, error: 'Subscriber list is full.' }, 503);
    }
    list.push({ email: clean, at: new Date().toISOString() });
    await kv.put(SUBS_KEY, JSON.stringify(list));
  }
  return json({ ok: true });
};
