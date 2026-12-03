# Little Makers — Astro + Keystatic

**Little Makers — Easy Kids Crafts for Busy Moms**, rebuilt from the static
`payrentax` site as an Astro + Keystatic site for Cloudflare Pages.

- Live domain: https://payrentax.me
- Content: `src/content/` — 79 article topics (30 published, 49 drafts),
  5 categories, 10 pins, 1 author. Articles are MDX; the admin edits them
  through Keystatic at `/keystatic`.
- Design: ported exactly from the live site — paper `#FBF5E9`, Fraunces
  headings + Nunito body, solid sticker buttons (3px ink border, hard offset
  shadow, no gradients/glow). Shared styles live in `src/styles/global.css`.

## Build / run

```bash
npm install
npm run dev      # local dev at http://127.0.0.1:4321 (Keystatic admin: /keystatic)
npm run build    # prerendered output in dist/
npm run preview  # serve the production build locally
```

`npm run build` prerenders every page: homepage, 5 category pages,
`/articles/` index, one page per non-draft article, shop hub + 3 product
pages, about/contact/legal pages, `robots.txt`, and `sitemap.xml` (via
`@astrojs/sitemap`, filtered to exclude `/keystatic` and `/search`).

## Keystatic admin setup (GitHub App)

Local dev uses **local file storage** — the admin at `/keystatic` reads and
writes `src/content/` directly, no setup needed.

Production uses **GitHub storage** (`keystatic.config.ts` switches on
`NODE_ENV === 'production'`): the admin commits straight to the
`hamzahameed945/SalRenTax` repo, and Cloudflare Pages rebuilds on each
commit. Hamza creates the GitHub App:

1. GitHub → Settings → Developer settings → GitHub Apps → **New GitHub App**
   - **Homepage URL:** `https://payrentax.me`
   - **Callback URL:** `https://payrentax.me/api/keystatic/github/oauth/callback`
   - Add a second callback URL for local testing: `http://127.0.0.1:4321/api/keystatic/github/oauth/callback`
   - Uncheck **Expire user authorization tokens** (Keystatic sessions last longer that way)
   - Repository permissions: **Contents — Read and write**, **Pull requests — Read and write**, **Metadata — Read-only**
   - **Where can this GitHub App be installed?** Any account (or "Only on this account" — either works for a single repo)
2. Create the app, then **Install** it on the `hamzahameed945/SalRenTax` repository.
3. **Give every editor Write access to the repo.** The GitHub App signs
   editors in with their own GitHub account, and Keystatic can only save
   for people who can push to `SalRenTax`. Hamza (repo owner) must add
   Shahwaiz as a collaborator (repo → Settings → Collaborators →
   **Add people**, role **Write**) — without this, Shahwaiz can sign in to
   the admin but every save will fail. (Alternative: use Keystatic Cloud
   instead of GitHub mode — editors are invited by email there and don't
   need repo access — but that is a different setup; see
   https://keystatic.cloud.)
4. On the app page, note the **App slug** (from the app URL, e.g. `little-makers-admin`),
   copy the **Client ID**, and generate a **Client secret**.
4. Generate a random secret for sessions (32+ characters):
   `openssl rand -hex 32`
5. Set these as environment variables on the Cloudflare Pages project
   (Settings → Environment variables → Production), and in a local `.env`
   for testing (copy `.env.example` — never commit `.env`):
   - `KEYSTATIC_GITHUB_CLIENT_ID`
   - `KEYSTATIC_GITHUB_CLIENT_SECRET`
   - `KEYSTATIC_SECRET`
   - `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`
   - `NODE_ENV=production` (build variable — this is what flips storage to GitHub)

Until the GitHub App values are set, the site builds and serves fine — only
the admin sign-in fails.

## Deploy (Cloudflare Pages)

1. Commit this directory to the `hamzahameed945/SalRenTax` repo (at the repo
   root, or set the Pages **Root directory** to wherever it lands).
2. Cloudflare dashboard → Workers & Pages → **Create application → Pages →
   Connect to Git**, pick `hamzahameed945/SalRenTax`.
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** repo root (or the subdirectory, if committed there)
4. Environment variables (Production): the four Keystatic values above plus
   `NODE_ENV=production` as a **build** variable.
5. KV binding: `wrangler.toml` already declares `[[kv_namespaces]]`
   `LITTLE_MAKERS_DATA` (`7243409a5ab742b097a3341696f10827`) — verify it
   appears under Settings → Functions → KV namespace bindings after the
   first deploy, and add it there if it doesn't.
6. Custom domain: add `payrentax.me` (Pages → Custom domains). The
   middleware in `src/middleware.ts` 301-redirects any other host
   (e.g. `*.pages.dev`) to `https://payrentax.me`, path + query preserved.
   Note: on Pages, prerendered static pages are served before the worker
   runs, so the middleware redirect applies to requests that reach the
   worker (`/keystatic`, `/api/*`); the custom domain is what makes the
   static pages canonical.

## How it works

- **Pages** are Astro, prerendered at build from the content collections
  (`src/content.config.ts` mirrors `keystatic.config.ts`).
- **Search** on the homepage and `/articles/` is client-side over a
  build-time index of all 79 topics. Published matches link to the article;
  drafts link to their category as "Coming soon".
- **Subscribe** (`POST /api/subscribe`) ports the old Worker's endpoint
  exactly: email regex validation, trim/lowercase, dedupe, 10,000 cap,
  stored as `{ email, at }` in KV `LITTLE_MAKERS_DATA` key
  `lm-subscribers-v1`, returns `{ ok: true }`. In local dev the Cloudflare
  adapter provides a local simulated KV from `wrangler.toml`, so subscribe
  works there too. It answers 503 only if the binding is missing at
  runtime (e.g. deployed without the KV binding attached).
- **Save / Print / Share** on article pages use the same localStorage /
  clipboard behaviour as the old site.
- **Shop** is three hardcoded products in `src/data/products.ts` with the
  exact Gumroad URLs from the live shop.

## Trade-offs vs the old admin (`/admin/`)

The old site had a bespoke KV-backed admin panel at `/admin/` with a live
dataset, subscriber list view, and pin queue. This rebuild replaces it with
Keystatic, which is a better fit for a content site but differs in kind:

- **No realtime stats dashboard.** Keystatic is a content editor, not an
  analytics panel. Subscriber counts live in KV (`lm-subscribers-v1`) and
  are not surfaced in the admin UI.
- **Pins are a content collection, not a publishing queue.** Pins are
  edited as entries (`src/content/pins/`) with Draft/Ready/Published
  status. Pinterest publishing itself stays **manual** — Keystatic does not
  post to Pinterest.
- **Publish latency = commit + Pages rebuild (~30–90s).** Saving in the
  admin commits to GitHub; the live site updates when the Pages build
  finishes. There is no instant in-place update like the old KV panel.
- **Old `/admin/` URL is gone.** The admin is now at `/keystatic`. The old
  panel's `/api/data`, `/api/articles`, `/api/pins` and auth endpoints are
  gone too — only `/api/subscribe` survives.
- **Drafts are real files.** The 49 unwritten topics are `draft: true` MDX
  files. They appear in search as "Coming soon" and are excluded from
  pages, listings and the sitemap until `draft` is flipped off.
