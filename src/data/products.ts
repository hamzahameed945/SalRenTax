/**
 * Shop products, ported verbatim from the live shop pages.
 * Gumroad URLs are exact — do not change them.
 */
export interface Product {
  slug: string;
  name: string;
  title: string;
  price: number;
  gumroadUrl: string;
  image: string;
  imageAlt: string;
  short: string;
  metaDescription?: string;
  intro: string;
  inside: string[];
  details: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
  extra?: string;
}

export const FREE_SAMPLE_URL = 'https://getdigitalnest.gumroad.com/l/ljxbn';

export const PRODUCTS: Product[] = [
  {
    slug: 'kids-routine-chore-chart-bundle',
    metaDescription:
      'Kids Routine & Chore Chart Bundle — $9 printable with 22 morning, after-school and bedtime charts for ages 3-8. US Letter and A4, instant download.',
    name: 'Kids Routine & Chore Chart Bundle',
    title: 'Kids Routine & Chore Chart Bundle',
    price: 9,
    gumroadUrl: 'https://getdigitalnest.gumroad.com/l/little-makers-routine-bundle',
    image: '/articles/sensory-bins-no-mess-afternoon/sensory-bins-no-mess-afternoon-1.webp',
    imageAlt:
      'A calm morning sensory bin setup at home, the kind of slow start this routine bundle is built around',
    short:
      'Morning, after-school and bedtime routine charts, chore charts and reward trackers for ages 3–8.',
    intro: '',
    inside: [
      'Morning routine chart (wake up to out-the-door, picture steps for pre-readers)',
      'After-school routine chart (snack, homework, play, tidy-up)',
      'Bedtime routine chart (bath to lights-out, in order)',
      'Weekly chore chart with age-right chores for 3-4, 5-6 and 7-8 year olds',
      'Reward chart and sticker-star tracker',
      'Screen-time tracker with earn-your-minutes rules',
      'Blank versions of every chart, so you can write in your own steps',
    ],
    details: [
      { label: 'Format', value: 'Printable PDF, instant download' },
      { label: 'Pages', value: '20+ charts' },
      { label: 'Ages', value: '3-8 years' },
      { label: 'Print sizes', value: 'US Letter and A4' },
      { label: 'Use it again', value: 'Print fresh copies any time, or laminate and use a dry-erase marker' },
    ],
    faqs: [
      {
        q: 'Is this a physical product?',
        a: 'No — it is a digital download. You print the charts at home, as many copies as your family needs.',
      },
      {
        q: 'My child cannot read yet. Will it work?',
        a: 'Yes. The routine charts use simple picture steps, so pre-readers can follow the order on their own.',
      },
      {
        q: 'How do I get my files?',
        a: 'Right after checkout on Gumroad, your download links appear instantly — both the US Letter and A4 PDFs are included in every pack.',
      },
    ],
    extra: 'free-sample',
  },
  {
    slug: 'preschool-activity-pack',
    metaDescription:
      'Preschool Activity Pack — $10 printable with 62 pages of tracing, cutting, counting and matching activities for ages 3-5. Instant PDF download.',
    name: 'Preschool Activity Pack',
    title: 'Preschool Activity Pack — Screen-Free Printables for Ages 3–6',
    price: 10,
    gumroadUrl: 'https://getdigitalnest.gumroad.com/l/little-makers-activity-pack',
    image: '/articles/rainbow-rice-sensory-play/rainbow-rice-sensory-play-1.webp',
    imageAlt:
      'Rainbow rice sensory play in bright colours, the hands-on style of learning this activity pack follows',
    short:
      '50+ screen-free printable pages for ages 3–6: tracing, matching, counting, cutting practice and calm-down pages.',
    intro: '',
    inside: [
      'Letter and number tracing pages (big, friendly strokes)',
      'Matching, sorting and odd-one-out games',
      'Counting and simple number puzzles',
      'Scissor-skills cutting lines and shapes',
      'Colouring pages built from the same crafts your child already loves',
      'Calm-down pages for quiet time (breathing shapes, feelings faces)',
    ],
    details: [
      { label: 'Format', value: 'Printable PDF, instant download' },
      { label: 'Pages', value: '50+ activity pages' },
      { label: 'Ages', value: '3-6 years' },
      { label: 'Print sizes', value: 'US Letter and A4' },
      { label: 'Prep', value: 'Just print — no special supplies beyond crayons and safety scissors' },
    ],
    faqs: [
      {
        q: 'Is this a physical product?',
        a: 'No — it is a digital download you print at home. Print a page again whenever your child wants another go.',
      },
      {
        q: 'Do I need teaching experience?',
        a: 'None at all. Every page is self-explanatory, and the pack opens with a one-page guide for parents.',
      },
      {
        q: 'How do I get my files?',
        a: 'Right after checkout on Gumroad, your download links appear instantly — both the US Letter and A4 PDFs are included in every pack.',
      },
    ],
  },
  {
    slug: 'birthday-party-printables-pack',
    metaDescription:
      'Birthday Party Printables Pack — $8 editable party kit with invitations, banners, labels and games in two colourways. Instant download, print at home.',
    name: 'Birthday Party Printables Pack',
    title: 'Birthday Party Printables Pack',
    price: 8,
    gumroadUrl: 'https://getdigitalnest.gumroad.com/l/little-makers-party-pack',
    image: '/articles/handprint-keepsakes/handprint-keepsakes-1.webp',
    imageAlt:
      'A colourful handprint keepsake craft, the handmade party style this printable pack is designed to match',
    short:
      'Invitations, banner, cupcake toppers, bottle labels, favor tags and thank-you cards — editable, one matching design.',
    intro: '',
    inside: [
      'Party invitations (edit the name, age, date and place)',
      'Happy Birthday banner, letter by letter',
      'Cupcake toppers and food tent cards',
      'Water bottle labels and favor bag tags',
      'Thank-you cards in the same design',
      'A one-page party-day checklist for mom',
    ],
    details: [
      { label: 'Format', value: 'Editable PDF, instant download' },
      { label: 'Ages', value: 'Party themes for 3-8 year olds' },
      { label: 'Print sizes', value: 'US Letter and A4' },
      { label: 'Editing', value: 'Type your details in any free PDF reader before printing' },
    ],
    faqs: [
      {
        q: 'Is this a physical product?',
        a: 'No — it is a digital download. You edit the details, print at home or at a copy shop, and cut along the guides.',
      },
      {
        q: 'Can I change the colours?',
        a: 'Each pack comes in more than one colourway, so you can pick the one that matches your party.',
      },
      {
        q: 'How do I get my files?',
        a: 'Right after checkout on Gumroad, your download links appear instantly — both the US Letter and A4 PDFs are included in every pack.',
      },
    ],
  },
];
