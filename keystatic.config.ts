/**
 * Keystatic CMS admin (/keystatic).
 *
 * Storage: local files in dev, GitHub in production (commits go straight to
 * the hamzahameed945/SalRenTax repo, which is what Cloudflare Pages builds
 * from). The GitHub App OAuth values live in environment variables — see
 * .env.example. The site builds and serves fine without them; only the
 * admin sign-in needs them. See README "Keystatic admin setup".
 */
import { config, collection, fields } from '@keystatic/core';

export default config({
  storage:
    process.env.NODE_ENV === 'production'
      ? { kind: 'github', repo: 'hamzahameed945/SalRenTax' }
      : { kind: 'local' },
  ui: {
    brand: { name: 'Little Makers' },
  },
  collections: {
    articles: collection({
      label: 'Articles',
      slugField: 'title',
      path: 'src/content/articles/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        description: fields.text({
          label: 'Description (meta, ~150–160 chars)',
          validation: { length: { max: 200 } },
        }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Sensory Play & Screen-Free', value: 'sensory-play' },
            { label: 'Paper & Recycled Crafts', value: 'paper-recycled-crafts' },
            { label: 'Learning Crafts', value: 'learning-crafts' },
            { label: 'Gifts, Keepsakes & Party', value: 'gifts-party-crafts' },
            { label: 'Seasonal & Holiday Crafts', value: 'seasonal-crafts' },
          ],
          defaultValue: 'sensory-play',
        }),
        age: fields.text({ label: 'Ages (e.g. 1–3)' }),
        person: fields.text({ label: 'Who it is for (e.g. Toddler moms)' }),
        problem: fields.text({ label: 'Problem it solves (e.g. no-mess afternoon)' }),
        hero: fields.text({
          label: 'Hero image path (e.g. /articles/<slug>/<slug>-hero.webp)',
        }),
        heroAlt: fields.text({ label: 'Hero image alt text' }),
        draft: fields.checkbox({ label: 'Draft (hidden from the site)', defaultValue: false }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value,
        }),
        pinTitle: fields.text({ label: 'Pinterest pin title' }),
        pinDescription: fields.text({ label: 'Pinterest pin description', multiline: true }),
        pubDate: fields.date({ label: 'Publish date' }),
        glance: fields.object(
          {
            ages: fields.text({ label: 'Ages' }),
            setupTime: fields.text({ label: 'Setup time' }),
            playTime: fields.text({ label: 'Total play time' }),
            messLevel: fields.text({ label: 'Mess level' }),
            cost: fields.text({ label: 'Cost' }),
            cleanup: fields.text({ label: 'Cleanup' }),
          },
          { label: 'At a glance' },
        ),
        faq: fields.array(
          fields.object({
            q: fields.text({ label: 'Question' }),
            a: fields.text({ label: 'Answer', multiline: true }),
          }),
          {
            label: 'FAQ',
            itemLabel: (props) => props.fields.q.value,
          },
        ),
        content: fields.mdx({ label: 'Content' }),
      },
    }),
    categories: collection({
      label: 'Categories',
      slugField: 'name',
      path: 'src/content/categories/*',
      format: { contentField: 'content' },
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        slug: fields.text({ label: 'URL slug' }),
        description: fields.text({ label: 'Description', multiline: true }),
        content: fields.mdx({ label: 'Intro (shown on the category page)' }),
      },
    }),
    pins: collection({
      label: 'Pins',
      slugField: 'title',
      path: 'src/content/pins/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        description: fields.text({ label: 'Description', multiline: true }),
        image: fields.text({ label: 'Image path' }),
        board: fields.text({ label: 'Pinterest board' }),
        article: fields.relationship({ label: 'Article', collection: 'articles' }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Draft', value: 'Draft' },
            { label: 'Ready', value: 'Ready' },
            { label: 'Published', value: 'Published' },
          ],
          defaultValue: 'Draft',
        }),
        date: fields.date({ label: 'Date' }),
        content: fields.mdx({ label: 'Notes (not shown on the site)' }),
      },
    }),
    authors: collection({
      label: 'Authors',
      slugField: 'name',
      path: 'src/content/authors/*',
      format: { contentField: 'content' },
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        role: fields.text({ label: 'Role' }),
        bio: fields.text({ label: 'Short bio', multiline: true }),
        content: fields.mdx({ label: 'Long bio' }),
      },
    }),
  },
});
