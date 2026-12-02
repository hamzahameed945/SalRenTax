# Little Makers

A Pinterest-first kids crafts blog for US moms, published on payrentax.me.
Crafts for parents and guardians to make *with* children aged 1–12 — 5-minute
setup, pantry and recycling supplies, screen-free, adult supervision required.

## Categories

1. **Sensory Play & Screen-Free** — `/sensory-play/` — 12 topics
2. **Paper & Recycled Crafts** — `/paper-recycled-crafts/` — 11 topics
3. **Learning Crafts** — `/learning-crafts/` — 8 topics
4. **Gifts, Keepsakes & Party** — `/gifts-party-crafts/` — 6 topics
5. **Seasonal & Holiday Crafts** — `/seasonal-crafts/` — 22 topics, one category
   until we pass 100 articles

Age (1–3, 3–5, 5–8, 9–12) and material are tags/filters, not categories.

## Pages

Homepage (`public/index.html`, the approved visual prototype), 5 category pages,
About, Contact, Privacy Policy, Terms of Service, Disclaimer, plus
`robots.txt`, `sitemap.xml` and `favicon.svg`.

## Deploy

```bash
npm install
npm run deploy
```

`npm run build` copies `public/` to `dist/`; `wrangler deploy` publishes the
`salrentax` worker, which redirects every non-canonical host to payrentax.me.

## Admin data (Cloudflare KV)

The admin panel at `/admin/` is private and saves to Cloudflare KV, not
just the browser. Nothing is shown before login: the panel shows only a key
prompt, and every API call needs the admin key. The Worker exposes a small
API backed by the `LITTLE_MAKERS_DATA` KV namespace, key `lm-data-v1`:

- `POST /api/auth` — `{ "key": "..." }` → `{ ok: true }` when the key matches
  the `ADMIN_KEY` secret, else 401. This is how the panel checks a typed key.
- `GET /api/data`, `/api/articles`, `/api/pins` — require the `X-Admin-Key`
  header; 401 without it.
- `POST /api/data`, `/api/articles`, `/api/pins` — replace data; same key check.
- `POST /api/reset` — restore the bundled seed (59 articles, 10 pins,
  5 categories); same key check. This is what the panel's "Reset to defaults"
  button calls.

If KV is empty, reads fall back to `data/seed.json` and the Worker seeds KV
itself. No article or pin data is embedded in the panel's JavaScript — it
loads everything from the API after login.

One-time setup, from the repo root:

```bash
# 1. Seed KV with the defaults (only needed once, or to reset):
node scripts/seed-kv.mjs   # prints the wrangler command — run the command it shows
# 2. Set the admin key (every API call is refused with 401 without it):
wrangler secret put ADMIN_KEY
```

Until `ADMIN_KEY` is set, all admin endpoints are open and log a warning, so
local development still works. The key is typed once in the admin panel and
kept in `sessionStorage` only — never in the code or in local storage. The
Lock button clears it and returns to the login screen.

## Warning

Deploying this replaces payrentax.me. The old site is backed up in
`~/workspace/backups/` (`salrentax-remote-main-20261201.bundle` and
`salrentax-local-main-20261201.bundle`) — the old tax calculators live only in
those bundles now, not in this repo.
