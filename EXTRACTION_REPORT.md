# Little Makers — Content Extraction Report

**Source:** `~/workspace/payrentax/data/seed.json` (canonical; 79 articles, 10 pins, 5 categories)
+ article HTML in `~/workspace/payrentax/public/articles/<slug>/index.html`.
The stale `~/workspace/little-makers-site/data/seed.json` (59 articles) was **not** used.
**Method:** Python + BeautifulSoup script (`/tmp/extract_lm.py`); no hand-written articles.
**Date:** 2026-12-02

## Counts

| Output | Count | Expected | Status |
|---|---|---|---|
| `src/content/articles/*.mdx` | 79 | 79 | ✅ |
| — published (`draft: false`) | 30 | 30 | ✅ |
| — draft (`draft: true`) | 49 | 49 | ✅ |
| Article slug set == seed slug set | — | exact | ✅ (no missing, no extra; slugs unchanged) |
| `src/content/categories/*.md` | 5 | 5 | ✅ |
| `src/content/pins/*.md` | 10 | 10 | ✅ |
| `src/content/authors/hamza-hameed.md` | 1 | 1 | ✅ |
| Pin JPGs copied to `public/pins/` | 10/10 | 10 | ✅ |

## Verification (published articles)

- **Word count:** for each published article, word count of (MDX body + FAQ answers + glance values) vs the same text extracted from the HTML (body range + JSON-LD FAQ answers + glance values, **including `<img>` alt text**, which is text in the HTML). All 30 within **2%** — range **−0.23% to +1.21%** (worst: sensory-bottles-quiet-time +1.21%). Residual <1.2% is a counting artefact (ordered-list numbers `1.` count as words in MDX but are not present in HTML text), not missing content.
- **FAQ:** all 30 published articles have exactly **5 items**, parsed from the JSON-LD `FAQPage` `mainEntity` (no fallbacks needed).
- **Images:** all **526 body image references** resolve to existing files under `~/workspace/payrentax/public/articles/<slug>/`; all 30 hero files exist. No missing images.
- **Excluded sections:** breadcrumb, title/byline, hero figure, "At a glance" block, FAQ section, "Pin this", "Related articles", "Join the Little Makers Letter", header/footer/nav and Save/Print/Share buttons are absent from all bodies (checked by string scan). Per the brief, the intro paragraph that sits between the "At a glance" block and the first `<h2>` is also excluded — bodies start at the first `<h2>` after "At a glance" and run through "Safety Note" inclusive.
- **YAML:** all 95 content files parse cleanly with PyYAML; all frontmatter uses the specified field names.
- **Drafts:** body is the single line `This article is a draft — content not written yet.`; `description`/`hero`/`heroAlt` are `""`, `glance: {}`, `faq: []`.

## Anomalies / judgement calls

1. **`-1.webp` heroes: 7, not 8.** The brief said 8 articles use `<slug>-1.webp` as hero; the `og:image` tags show **7**: handprint-keepsakes, how-to-set-up-a-sensory-bin, letter-crafts-preschoolers, mess-free-sensory-bags, nature-collages, rainbow-rice-sensory-play, recycled-crafts-for-kids. All hero paths were taken verbatim from `og:image`, so the files are correct as extracted.
2. **Broken hero `alt` text (3 articles).** The source HTML has malformed hero `alt` attributes containing an embedded link, e.g. `alt="A toddler scooping <a href="/articles/rainbow-rice-sensory-play/">rainbow rice</a> in a lidded sensory bin on a tray"`. Affected: sensory-bins-no-mess-afternoon, sensory-bottles-quiet-time, cardboard-castle-how-to. `heroAlt` was recovered from the hero figure's `<figcaption>`, which carries the clean text. Body-image alts are all clean.
3. **"Format" glance label (1 article).** salt-dough-christmas-ornaments has an extra glance row — `Format: A complete standalone guide, not one idea buried in a round up` — which has no key in the specified glance schema, so it was omitted from frontmatter (noted here instead). All other glance rows map to ages/setupTime/playTime/messLevel/cost/cleanup; glance key sets vary per article (only keys present are emitted).
4. **Author bio** taken from `public/about/index.html` ("Meet the Founder"): Hamza Hameed, founder, frontend developer from Karachi, React/Next.js, frontend developer intern at Neural Hub (healthcare patient portal).
5. **Field-name choices not specified in the brief:** category files use `slug` / `name` / `description` (seed key was `desc`); pin files use `id` / `title` / `description` / `image` / `board` / `article` / `status` / `date`; author file uses `slug` / `name` / `role` / `bio` (+ bio as body). Flag to the scaffold agent if it expects different names.
6. **Pin images:** all 10 `~/workspace/pins/<slug>-pin.jpg` files existed and were copied to `public/pins/`; every pin file's `image` is `/pins/<slug>-pin.jpg`. No pin was left with `image: ""`.
7. **Seed tags:** every article's `tags` field in the seed is empty, so all articles have `tags: []`.

## Per-article word-count diffs (MDX vs HTML, %)

sensory-bins-no-mess-afternoon +0.63 · mess-free-sensory-bags +0.41 · sensory-bottles-quiet-time +1.21 · rainbow-rice-sensory-play +0.47 · taste-safe-finger-paints +0.72 · homemade-playdough-recipes +1.02 · paper-plate-crafts +1.02 · cardboard-box-crafts +0.86 · toilet-roll-crafts +0.23 · sticker-crafts-rainy-day +0.81 · christmas-crafts-preschool-moms +0.40 · salt-dough-christmas-ornaments +0.22 · popsicle-stick-crafts +0.70 · paper-plate-christmas-crafts 0.00 · christmas-handprint-crafts +0.62 · disguise-a-gingerbread-man +0.29 · winter-crafts-for-kids +0.58 · snow-crafts-for-kids +0.80 · valentine-crafts-for-kids +0.62 · heart-crafts-for-toddlers +0.92 · cloud-dough-moon-sand +0.88 · yarn-pom-pom-crafts +0.57 · cardboard-castle-how-to −0.23 · egg-carton-crafts +0.19 · quiet-time-crafts-toddlers +0.50 · nature-collages +0.47 · letter-crafts-preschoolers +0.15 · handprint-keepsakes +0.43 · how-to-set-up-a-sensory-bin +0.47 · recycled-crafts-for-kids +0.41

## Post-extraction fixes (coordinator, 2026-12-02)

The extracted files as first written did NOT load in Keystatic — verified with
`@keystatic/core`'s `createReader` (and a control run against Cozy Tiny Space,
which showed the same two latent issues in the "proven" pattern). Fixed:

1. **Slug fields are plain strings, not objects.** `fields.slug` stores the
   display name as a plain string in frontmatter (`title: "..."`); the slug
   is the filename. The first version of these files used a nested
   `title: {slug, name}` object, which the reader rejects ("Must be a
   string"). All 79 articles, 5 categories, 10 pins and 1 author were
   reverted to plain-string titles/names. Extra frontmatter keys not in the
   Keystatic schema were also removed (`slug:` on articles/authors,
   `id:` on pins) — the reader rejects unknown keys.
2. **`.md` files are invisible to Keystatic.** With an MDX content field,
   the reader only globs `*.mdx`. Categories, pins and authors were
   `.md` (0 entries found, incl. in Cozy's own repo — same latent bug
   there). Renamed to `.mdx`; Astro loader globs updated to match.
3. **Intro paragraphs restored.** The first extraction started article
   bodies at the first H2 after "At a glance", dropping the intro paragraph
   on 20 articles. The 21 intro paragraphs were re-extracted from the live
   HTML and prepended to the MDX bodies (10 articles have no standalone
   intro — their opening paragraph sits under the first H2 and was already
   in the body).
4. **Category descriptions replaced with the live copy** (from
   `src/utils/categories.ts` CATEGORY_META) — the seed's short descriptions
   did not match the live category pages.
5. **Pins config fix:** the `pins` collection declared
   `format: { contentField: 'content' }` without a `content` field, which
   made `createReader` throw at startup. Added an MDX `content` field.
6. **Description validation relaxed** in `keystatic.config.ts` (min 100
   chars removed): the 49 drafts legitimately have empty descriptions and
   would otherwise fail validation on read/save.
7. **`pubDate`/`date` unquoted** (YAML dates) to match Keystatic's own
   serialization.

After these fixes the reader loads all four collections cleanly:
articles 79 (30 published, 49 drafts), categories 5, pins 10, authors 1.
