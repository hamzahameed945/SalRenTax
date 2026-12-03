import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CATEGORIES } from './utils/categories';

const faqItem = z.object({
  q: z.string(),
  a: z.string(),
});

const glance = z.object({
  ages: z.string().optional(),
  setupTime: z.string().optional(),
  playTime: z.string().optional(),
  messLevel: z.string().optional(),
  cost: z.string().optional(),
  cleanup: z.string().optional(),
});

/**
 * Articles — one MDX file per article, filename = URL slug.
 * Path: src/content/articles/<slug>.mdx
 * URL: /articles/<slug>/
 *
 * This schema mirrors keystatic.config.ts (the admin's contract) but stays
 * lenient on optional fields so a missing pin description or glance row
 * never fails the build — the layouts render only what is present.
 * Draft articles are excluded from pages, listings, sitemap and search.
 */
const articles = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    category: z.enum(CATEGORIES),
    age: z.string().optional().default(''),
    person: z.string().optional().default(''),
    problem: z.string().optional().default(''),
    hero: z.string().optional().default(''),
    heroAlt: z.string().optional().default(''),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).optional().default([]),
    pinTitle: z.string().optional().default(''),
    pinDescription: z.string().optional().default(''),
    pubDate: z.coerce.date().optional().default(new Date('2026-12-02')),
    glance: glance.optional().default({}),
    faq: z.array(faqItem).optional().default([]),
  }),
});

const categories = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/categories' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    description: z.string().optional().default(''),
  }),
});

const pins = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/pins' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    image: z.string().optional().default(''),
    board: z.string().optional().default(''),
    article: z.string().optional(),
    status: z.enum(['Draft', 'Ready', 'Published']).optional().default('Draft'),
    date: z.coerce.date().optional(),
  }),
});

const authors = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    role: z.string().optional().default(''),
    bio: z.string().optional().default(''),
  }),
});

export const collections = { articles, categories, pins, authors };
