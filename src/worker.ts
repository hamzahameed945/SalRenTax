/**
 * Cloudflare Worker entry point for the Little Makers static site.
 *
 * The site is a static build served from ./dist via Workers Static
 * Assets. This Worker sits in front of the assets and enforces one
 * rule: only the real domain is ever allowed to serve the site. Every other
 * hostname the Worker can be reached on — the production *.workers.dev URL,
 * the wildcard preview *.workers.dev URL, or any other host that ends up
 * pointed at this Worker — is permanently redirected to the canonical
 * domain, path and query string preserved.
 *
 * This makes the redirect independent of the "Enable workers.dev" toggle in
 * the Cloudflare dashboard (Workers & Pages → this worker → Settings →
 * Domains & Routes): even if that toggle is switched back on, this Worker
 * still refuses to render the site on that host and sends visitors/crawlers
 * to https://payrentax.me instead.
 *
 * `run_worker_first` must stay enabled in wrangler.jsonc for this file to
 * run on every request (see the "assets" block there) — without it, static
 * assets would be served directly and this check would be skipped.
 *
 * Admin data API (/api/*) — Cloudflare KV storage for the admin panel.
 * The panel is private: EVERY /api/* route requires the admin key.
 *
 *   POST /api/auth     { "key": "..." } -> { ok: true } when the key
 *                      matches the ADMIN_KEY Worker secret, else 401.
 *                      This is how the panel checks a typed key without
 *                      exposing any data.
 *   GET  /api/data     full dataset { articles, pins, categories }
 *   GET  /api/articles just the articles array
 *   GET  /api/pins     just the pins array
 *   POST /api/data     replace the full dataset
 *   POST /api/articles replace the articles array
 *   POST /api/pins     replace the pins array
 *   POST /api/reset    restore the dataset from the bundled seed
 *                      (the 59 planned articles, 10 pins, 5 categories)
 *
 * Reads and writes both require the X-Admin-Key header to match the
 * ADMIN_KEY Worker secret (set with: wrangler secret put ADMIN_KEY).
 * If no ADMIN_KEY secret is set at all, all endpoints are open and a
 * warning is logged, so local development still works.
 */

import seedData from "../data/seed.json" with { type: "json" };

const CANONICAL_HOST = "payrentax.me";
const KV_KEY = "lm-data-v1";
const SUBS_KEY = "lm-subscribers-v1";

// Hosts that should bypass the redirect and be served directly. Only local
// dev/preview hosts belong here — never a public domain.
const BYPASS_HOSTS = new Set(["localhost", "127.0.0.1"]);

interface KVNamespaceLike {
  get(key: string, type: "json"): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  // Workers Static Assets binding, configured in wrangler.jsonc.
  ASSETS: { fetch(request: Request): Promise<Response> };
  // KV namespace for admin data, configured in wrangler.jsonc.
  LITTLE_MAKERS_DATA: KVNamespaceLike;
  // Admin key for write endpoints. Set as a Worker secret, never in code.
  ADMIN_KEY?: string;
}

type Dataset = {
  articles: Array<Record<string, unknown>>;
  pins: Array<Record<string, unknown>>;
  categories: Array<Record<string, unknown>>;
  // `cats` is the same array under the panel's historical key, so old
  // admin copies and exports keep working. The API accepts either key.
  cats: Array<Record<string, unknown>>;
};

// The seed is the same shape the admin panel uses: { articles, pins, cats }.
// Normalise it once to the API shape { articles, pins, categories }.
function seedDataset(): Dataset {
  const seed = seedData as unknown as {
    articles?: unknown;
    pins?: unknown;
    cats?: unknown;
    categories?: unknown;
  };
  const categories: Dataset["categories"] = Array.isArray(seed.categories)
    ? (seed.categories as Dataset["categories"])
    : Array.isArray(seed.cats)
      ? (seed.cats as Dataset["categories"])
      : [];
  return {
    articles: Array.isArray(seed.articles) ? (seed.articles as Dataset["articles"]) : [],
    pins: Array.isArray(seed.pins) ? (seed.pins as Dataset["pins"]) : [],
    categories: categories,
    cats: categories,
  };
}

function normaliseDataset(raw: unknown): Dataset | null {
  if (!raw || typeof raw !== "object") return null;
  const d = raw as { articles?: unknown; pins?: unknown; categories?: unknown; cats?: unknown };
  if (!Array.isArray(d.articles) || !Array.isArray(d.pins)) return null;
  const categories = Array.isArray(d.categories)
    ? d.categories
    : Array.isArray(d.cats)
      ? d.cats
      : [];
  return {
    articles: d.articles as Dataset["articles"],
    pins: d.pins as Dataset["pins"],
    categories: categories as Dataset["categories"],
    cats: categories as Dataset["categories"],
  };
}

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("Origin");
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Admin-Key",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function jsonResponse(
  request: Request,
  body: unknown,
  status = 200,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(request),
    },
  });
}

async function loadDataset(env: Env): Promise<Dataset> {
  try {
    const stored = await env.LITTLE_MAKERS_DATA.get(KV_KEY, "json");
    const data = normaliseDataset(stored);
    if (data) return data;
  } catch (err) {
    console.warn("[lm-api] KV read failed, falling back to seed:", err);
  }
  // KV is empty (or unreadable): seed it from the bundled defaults.
  const seed = seedDataset();
  try {
    await env.LITTLE_MAKERS_DATA.put(KV_KEY, JSON.stringify(seed));
  } catch (err) {
    console.warn("[lm-api] KV seed write failed:", err);
  }
  return seed;
}

async function saveDataset(env: Env, data: Dataset): Promise<void> {
  await env.LITTLE_MAKERS_DATA.put(KV_KEY, JSON.stringify(data));
}

/** Constant-time-ish string comparison, so a wrong key is not measurably faster than a right one. */
function keysMatch(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function isAuthorised(request: Request, env: Env): boolean {
  if (!env.ADMIN_KEY) {
    console.warn(
      "[lm-api] ADMIN_KEY secret is not set — admin endpoints are open. " +
        "Set it with: wrangler secret put ADMIN_KEY",
    );
    return true;
  }
  const provided = request.headers.get("X-Admin-Key") || "";
  return provided.length > 0 && keysMatch(provided, env.ADMIN_KEY);
}

async function handleApi(request: Request, env: Env, url: URL): Promise<Response> {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(request) });
  }

  const path = url.pathname.replace(/\/+$/, "") || "/";

  // Key check: the panel posts the typed key here to find out whether it
  // is right, without any data being returned. Checked BEFORE the generic
  // header auth below, because the key arrives in the body, not a header.
  if (request.method === "POST" && path === "/api/auth") {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return jsonResponse(request, { ok: false, error: "Request body must be valid JSON." }, 400);
    }
    const key =
      body && typeof body === "object" ? (body as { key?: unknown }).key : undefined;
    if (!env.ADMIN_KEY) {
      console.warn("[lm-api] ADMIN_KEY secret is not set — auth check passes in dev.");
      return jsonResponse(request, { ok: true });
    }
    if (typeof key === "string" && key.length > 0 && keysMatch(key, env.ADMIN_KEY)) {
      return jsonResponse(request, { ok: true });
    }
    return jsonResponse(request, { ok: false, error: "Wrong admin key." }, 401);
  }

  // Public newsletter signup — the ONLY unauthenticated write in the API.
  // Append-only, validated, de-duplicated and capped; it can never read or
  // change the admin dataset. Subscribers live under their own KV key and
  // are readable by the admin via GET /api/subscribers (key required).
  if (request.method === "POST" && path === "/api/subscribe") {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return jsonResponse(request, { ok: false, error: "Request body must be valid JSON." }, 400);
    }
    const email =
      body && typeof body === "object" ? (body as { email?: unknown }).email : undefined;
    if (
      typeof email !== "string" ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
    ) {
      return jsonResponse(request, { ok: false, error: "Please enter a valid email address." }, 400);
    }
    const clean = email.trim().toLowerCase();
    let list: Array<{ email: string; at: string }> = [];
    try {
      const stored = await env.LITTLE_MAKERS_DATA.get(SUBS_KEY, "json");
      if (Array.isArray(stored)) list = stored as typeof list;
    } catch {}
    if (!list.some((s) => s.email === clean)) {
      if (list.length >= 10000) {
        return jsonResponse(request, { ok: false, error: "Subscriber list is full." }, 503);
      }
      list.push({ email: clean, at: new Date().toISOString() });
      await env.LITTLE_MAKERS_DATA.put(SUBS_KEY, JSON.stringify(list));
    }
    return jsonResponse(request, { ok: true });
  }

  if (request.method === "GET") {
    // The panel is private: reads need the admin key, same as writes.
    if (!isAuthorised(request, env)) {
      return jsonResponse(
        request,
        { ok: false, error: "Missing or wrong admin key." },
        401,
      );
    }
    if (path === "/api/subscribers") {
      try {
        const stored = await env.LITTLE_MAKERS_DATA.get(SUBS_KEY, "json");
        return jsonResponse(request, Array.isArray(stored) ? stored : []);
      } catch {
        return jsonResponse(request, []);
      }
    }
    if (path === "/api/data") {
      return jsonResponse(request, await loadDataset(env));
    }
    if (path === "/api/articles") {
      return jsonResponse(request, (await loadDataset(env)).articles);
    }
    if (path === "/api/pins") {
      return jsonResponse(request, (await loadDataset(env)).pins);
    }
    return jsonResponse(request, { ok: false, error: "Unknown API route." }, 404);
  }

  if (request.method === "POST") {
    if (!isAuthorised(request, env)) {
      return jsonResponse(
        request,
        { ok: false, error: "Missing or wrong admin key." },
        401,
      );
    }
    // Restore the bundled seed (59 articles, 10 pins, 5 categories).
    // This is what the panel's "Reset to defaults" button calls.
    // Handled before the JSON body parse: reset sends no body.
    if (path === "/api/reset") {
      const seed = seedDataset();
      await saveDataset(env, seed);
      return jsonResponse(request, {
        ok: true,
        articles: seed.articles.length,
        pins: seed.pins.length,
        categories: seed.categories.length,
      });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return jsonResponse(request, { ok: false, error: "Request body must be valid JSON." }, 400);
    }

    if (path === "/api/data") {
      const data = normaliseDataset(body);
      if (!data) {
        return jsonResponse(
          request,
          { ok: false, error: "Body must be { articles, pins, categories } arrays." },
          400,
        );
      }
      await saveDataset(env, data);
      return jsonResponse(request, {
        ok: true,
        articles: data.articles.length,
        pins: data.pins.length,
        categories: data.categories.length,
      });
    }

    if (path === "/api/articles" || path === "/api/pins") {
      if (!Array.isArray(body)) {
        return jsonResponse(
          request,
          { ok: false, error: "Body must be a JSON array." },
          400,
        );
      }
      const data = await loadDataset(env);
      if (path === "/api/articles") data.articles = body as Dataset["articles"];
      else data.pins = body as Dataset["pins"];
      await saveDataset(env, data);
      return jsonResponse(request, {
        ok: true,
        articles: data.articles.length,
        pins: data.pins.length,
        categories: data.categories.length,
      });
    }

    return jsonResponse(request, { ok: false, error: "Unknown API route." }, 404);
  }

  return jsonResponse(request, { ok: false, error: "Method not allowed." }, 405);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // The admin data API is handled before the canonical-host redirect and
    // before the static-asset fallback, so it also works from localhost
    // and from preview deployments while the site is being built.
    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      return handleApi(request, env, url);
    }

    const host = url.hostname.toLowerCase();

    if (host !== CANONICAL_HOST && !BYPASS_HOSTS.has(host)) {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
      url.port = "";
      // 301: permanent redirect, so search engines consolidate on the
      // canonical domain instead of indexing the workers.dev URL.
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
