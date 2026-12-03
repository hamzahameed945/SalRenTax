export const CATEGORIES = [
  'sensory-play',
  'paper-recycled-crafts',
  'learning-crafts',
  'gifts-party-crafts',
  'seasonal-crafts',
] as const;

export const CATEGORY_NAMES: Record<string, string> = {
  'sensory-play': 'Sensory Play & Screen-Free',
  'paper-recycled-crafts': 'Paper & Recycled Crafts',
  'learning-crafts': 'Learning Crafts',
  'gifts-party-crafts': 'Gifts, Keepsakes & Party',
  'seasonal-crafts': 'Seasonal & Holiday Crafts',
};

/**
 * Category display data ported from the live site (payrentax.me).
 *
 * The categories content collection is the source of truth for the
 * description when it exists (the content agent ports the live copy
 * there). These fallbacks keep the pages rendering — with the exact live
 * copy — before the collection lands, and they supply the eyebrow labels,
 * which are presentation, not content.
 */
export interface CategoryMeta {
  slug: string;
  name: string;
  eyebrow: string;
  /** Verbatim live-site description (may contain <strong> markup). */
  description: string;
  /** Homepage "start here" tile image. */
  tileImage: string;
}

export const CATEGORY_META: Record<string, CategoryMeta> = {
  'sensory-play': {
    slug: 'sensory-play',
    name: 'Sensory Play & Screen-Free',
    eyebrow: 'Start here',
    description:
      'For a <strong>toddler mom</strong> who needs a <strong>no-mess afternoon</strong>: 9 live sensory tutorials you can set up in 5 minutes, with sealed bags, bottles and dry bins &mdash; no big cleanup after.',
    tileImage: '/articles/sensory-bins-no-mess-afternoon/sensory-bins-no-mess-afternoon-hero.webp',
  },
  'paper-recycled-crafts': {
    slug: 'paper-recycled-crafts',
    name: 'Paper & Recycled Crafts',
    eyebrow: 'Zero cost',
    description:
      'For a <strong>budget mom</strong> with <strong>only the recycling bin</strong>: 9 live paper and recycled crafts &mdash; no craft-store trip, no extra supplies to buy.',
    tileImage: '/articles/paper-plate-crafts/paper-plate-crafts-hero.webp',
  },
  'learning-crafts': {
    slug: 'learning-crafts',
    name: 'Learning Crafts',
    eyebrow: 'Learn by making',
    description:
      'For a <strong>homeschool mom</strong> teaching <strong>without worksheets</strong>: 2 live nature and learning crafts where the making <em>is</em> the lesson.',
    tileImage: '/articles/nature-collages/nature-collages-1.webp',
  },
  'gifts-party-crafts': {
    slug: 'gifts-party-crafts',
    name: 'Gifts, Keepsakes & Party',
    eyebrow: 'Made to give',
    description:
      'For a <strong>toddler mom</strong> who wants a <strong>gift Grandma actually keeps</strong>: 1 live keepsake tutorial &mdash; a handprint gift Grandma actually keeps, made in 10 minutes for under $5.',
    tileImage: '/articles/handprint-keepsakes/handprint-keepsakes-1.webp',
  },
  'seasonal-crafts': {
    slug: 'seasonal-crafts',
    name: 'Seasonal & Holiday Crafts',
    eyebrow: 'One category, every season',
    description:
      'For a <strong>busy working mom</strong> who needs the kids <strong>busy while she wraps, packs, or preps</strong>: 9 live seasonal crafts in one place &mdash; Christmas, Valentine&rsquo;s and winter.',
    tileImage: '/articles/christmas-crafts-preschool-moms/christmas-crafts-preschool-moms-hero.webp',
  },
};

export const CATEGORY_ORDER = [
  'sensory-play',
  'paper-recycled-crafts',
  'learning-crafts',
  'gifts-party-crafts',
  'seasonal-crafts',
] as const;

/** The note shown under the Seasonal hero on the live site. */
export const SEASONAL_NOTE =
  '<strong>Seasonal crafts live in one category until we pass 100 articles &mdash; then we&rsquo;ll split it.</strong> Each season is published ahead of its time: Christmas in October, Valentine&rsquo;s in January, winter crafts in December.';
