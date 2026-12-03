import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORY_NAMES } from './categories';

export type Article = CollectionEntry<'articles'>;
export type Category = CollectionEntry<'categories'>;

/**
 * Content-layer entry ids carry the file extension ('slug.mdx').
 * URL slugs must not — strip it everywhere an id becomes a path.
 */
export function slugOf(id: string): string {
  return id.replace(/\.(mdx|md)$/, '');
}

/**
 * Normalise a frontmatter date. Keystatic's generated collections hand
 * dates back as ISO strings, not Date objects, so never assume Date.
 */
export function asDate(value: unknown): Date {
  if (value instanceof Date) return value;
  if (typeof value === 'string' || typeof value === 'number') {
    const d = new Date(value);
    if (!Number.isNaN(d.valueOf())) return d;
  }
  return new Date('2026-12-02');
}

export async function getPublishedArticles(): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all.sort((a, b) => asDate(b.data.pubDate).valueOf() - asDate(a.data.pubDate).valueOf());
}

/** Every topic (published + drafts) — used for the search index. */
export async function getAllArticles(): Promise<Article[]> {
  const all = await getCollection('articles');
  return all.sort((a, b) => asDate(b.data.pubDate).valueOf() - asDate(a.data.pubDate).valueOf());
}

export function articleUrl(article: Article): string {
  return `/articles/${slugOf(article.id)}/`;
}

export function categoryName(slug: string): string {
  return CATEGORY_NAMES[slug] ?? slug;
}

export function formatDate(date: Date | string): string {
  return asDate(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Related articles: same category first, then most recent. Never the
 * article itself. Matches the old site, which showed up to 4.
 */
export function getRelatedArticles(current: Article, all: Article[], count = 4): Article[] {
  const others = all.filter((p) => p.id !== current.id);
  const sameCategory = others.filter((p) => p.data.category === current.data.category);
  const rest = others.filter((p) => p.data.category !== current.data.category);
  return [...sameCategory, ...rest].slice(0, count);
}

/**
 * Search index entry, same shape the old site's inline SEARCH_INDEX used:
 * t = title, s = slug, c = category, a = ages, p = person, pr = problem,
 * pub = published (drafts link to their category as "Coming soon").
 */
export function searchIndexEntry(article: Article) {
  return {
    t: article.data.title,
    s: slugOf(article.id),
    c: article.data.category,
    a: article.data.age,
    p: article.data.person,
    pr: article.data.problem,
    pub: !article.data.draft,
  };
}
