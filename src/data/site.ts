export const SITE = {
  name: 'PromptWala',
  tagline: 'Free AI Image Prompts',
  url: 'https://payrentax.me',
  description:
    'PromptWala is a free gallery of viral AI image prompts for Gemini, Nano Banana, Midjourney and ChatGPT. Browse portrait, couple, saree, cinematic and anime prompts with sample images — copy any prompt in one click.',
  email: 'dreamharbor18@gmail.com',
  operator: 'Hamza Hameed',
};

export interface Category {
  slug: string;
  name: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: 'portrait',
    name: 'Portrait Prompts',
    description:
      'Studio-quality AI portrait prompts for Gemini and Nano Banana — upload your photo and get a professional headshot, royal look or magazine-style portrait in seconds.',
  },
  {
    slug: 'couple',
    name: 'Couple Prompts',
    description:
      'Romantic AI couple photo prompts — matching outfits, wedding shoots, travel scenes and cinematic couple portraits you can create from your own photos.',
  },
  {
    slug: 'saree-traditional',
    name: 'Saree & Traditional',
    description:
      'Elegant saree, lehenga and traditional outfit AI prompts — royal palace looks, festive ethnic wear and classic desi portrait styles for Gemini photo editing.',
  },
  {
    slug: 'cinematic',
    name: 'Cinematic Prompts',
    description:
      'Movie-poster style AI prompts with dramatic lighting, film grain and storytelling scenes — turn any photo into a cinematic frame.',
  },
  {
    slug: 'anime-cartoon',
    name: 'Anime & Cartoon',
    description:
      'Turn your photo into anime and cartoon art with these prompts — cute, stylish and viral anime portrait styles for Gemini and ChatGPT.',
  },
  {
    slug: 'dp-profile',
    name: 'DP & Profile Picture',
    description:
      'Attractive DP and profile picture prompts for WhatsApp, Instagram and Facebook — stylish, attitude and aesthetic profile photo ideas.',
  },
  {
    slug: 'festival-wedding',
    name: 'Festival & Wedding',
    description:
      'Diwali, Eid, Christmas and wedding AI photo prompts — festive outfits, celebration scenes and bridal looks ready to copy and create.',
  },
  {
    slug: 'kids-family',
    name: 'Kids & Family',
    description:
      'Wholesome AI prompts for kids and family photos — birthday shoots, cute costumes and warm family portrait styles.',
  },
  {
    slug: '3d-pixar',
    name: '3D & Pixar Style',
    description:
      'Pixar-style 3D character prompts — convert any photo into a cute animated movie character with big eyes and soft studio lighting.',
  },
  {
    slug: 'attitude-boys',
    name: 'Attitude & Boys',
    description:
      'Attitude DP, bike, car and stylish boys photo prompts — bold looks, luxury scenes and viral boys portrait styles for Gemini.',
  },
];

export function categoryBySlug(slug: string): Category {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
}

export interface ToolModel {
  slug: string;
  name: string;
  description: string;
}

export const MODELS: ToolModel[] = [
  {
    slug: 'gemini',
    name: 'Gemini',
    description:
      'Free AI photo prompts made for Google Gemini — upload your photo, paste the prompt, and get viral portrait, couple and saree edits in seconds. Every prompt includes a sample image and one-click copy.',
  },
  {
    slug: 'nano-banana',
    name: 'Nano Banana',
    description:
      'Copy-paste Nano Banana prompts for Gemini image editing — keep your face, change the outfit, background and mood. Tested prompt wording with sample results for every style.',
  },
  {
    slug: 'midjourney',
    name: 'Midjourney',
    description:
      'Detailed Midjourney prompts with aspect-ratio parameters — cinematic portraits, anime art and 3D renders. Copy the full prompt including --ar settings and generate instantly.',
  },
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    description:
      'AI image prompts written for ChatGPT image generation — clear, detailed instructions for portraits, family photos and festival scenes, each with a sample image.',
  },
];
