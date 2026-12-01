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

## Warning

Deploying this replaces payrentax.me. The old site is backed up in
`~/workspace/backups/` (`salrentax-remote-main-20261201.bundle` and
`salrentax-local-main-20261201.bundle`) — the old tax calculators live only in
those bundles now, not in this repo.
