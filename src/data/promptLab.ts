// Prompt Lab: per-prompt anatomy breakdown + model settings + customizer options.
// Added 26 Dec 2026 as PromptWala's differentiating feature: competitor galleries
// give image + prompt + copy only; PromptWala also teaches why the prompt works
// and lets users customise it before copying.

export interface AnatomyPart {
  label: string;
  why: string;
  text: string;
}

const PART_DEFS: { key: string; label: string; why: string; test: RegExp }[] = [
  {
    key: 'face',
    label: 'Face Lock',
    why: 'Written first so the model protects your identity before changing anything else. This single instruction is what stops the result looking like a stranger.',
    test: /\b(face|identity|unchanged|same person|recognis|features exactly|keep me|keep the person|do not change)\b/i,
  },
  {
    key: 'outfit',
    label: 'Outfit & Fabric',
    why: 'Naming the fabric, weave and coverage makes the outfit render like real clothing instead of a shiny costume, and keeps the look modest and wearable.',
    test: /\b(wearing|dress|outfit|saree|lehenga|kurta|blazer|sweater|fabric|embroidery|jacket|suit|gown|costume|uniform|hoodie|shirt)\b/i,
  },
  {
    key: 'lighting',
    label: 'Lighting',
    why: 'Light direction is what separates a flat filter from a photograph. Specifying where light falls keeps skin tones natural and adds depth.',
    test: /\b(light|sunlight|lamp|glow|shadow|golden hour|softbox|backlit|illuminat|catchlight)\b/i,
  },
  {
    key: 'camera',
    label: 'Camera & Quality',
    why: 'Lens, aperture and grading words tell the model which photographic language to imitate, so focus, blur and colour behave like a real camera.',
    test: /\b(lens|f\/\d|camera|8K|depth of field|bokeh|grading|render|cel|line art|ultra-detailed|composition)\b/i,
  },
  {
    key: 'avoid',
    label: 'Avoid List',
    why: 'The closing negative line blocks the most common AI failures: extra fingers, plastic skin, watermarks and stray text.',
    test: /^no blur/i,
  },
  {
    key: 'scene',
    label: 'Scene & Pose',
    why: 'Place, pose and expression give the image its story. Specific settings beat generic backgrounds every time.',
    test: /./,
  },
];

const ORDER = ['face', 'outfit', 'scene', 'lighting', 'camera', 'avoid'];

export function promptAnatomy(prompt: string): AnatomyPart[] {
  let sentences = prompt
    .split(/(?<=[.!])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  // Midjourney prompts are comma-separated clauses, not sentences.
  if (sentences.length < 4) {
    sentences = prompt
      .split(/,\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  const buckets = new Map<string, string[]>();
  for (const sentence of sentences) {
    const def = PART_DEFS.find((d) => d.test.test(sentence)) ?? PART_DEFS[PART_DEFS.length - 1];
    if (!buckets.has(def.key)) buckets.set(def.key, []);
    buckets.get(def.key)!.push(sentence);
  }
  return ORDER.filter((k) => buckets.has(k)).map((k) => {
    const def = PART_DEFS.find((d) => d.key === k)!;
    return { label: def.label, why: def.why, text: buckets.get(k)!.join(' ') };
  });
}

export interface ModelSettings {
  aspect: string;
  inputPhoto: string;
  fixes: { problem: string; fix: string }[];
}

export const MODEL_SETTINGS: Record<string, ModelSettings> = {
  Gemini: {
    aspect: 'Vertical 4:5 for DP and posts, 9:16 for status and stories — write the size in your message with the prompt.',
    inputPhoto: 'One clear, front-facing daylight selfie. No sunglasses, no heavy filter, face uncovered.',
    fixes: [
      { problem: 'Face looks like a stranger', fix: 'Regenerate once with the prompt unchanged; keep the face-lock sentence first. A sharper input photo helps more than new wording.' },
      { problem: 'Hands or fingers merged', fix: 'Regenerate and pick the cleanest version, or add "hands relaxed and clearly separated" before the avoid list.' },
      { problem: 'Outfit colour drifted', fix: 'Use the customizer above to restate the colour, or repeat the colour word twice in the outfit sentence.' },
    ],
  },
  'Nano Banana': {
    aspect: 'Vertical 4:5 works best for portraits; ask for 9:16 when the result is for WhatsApp status or Reels cover.',
    inputPhoto: 'One sharp photo with even light on the face. Group photos convert poorly — crop to one person first.',
    fixes: [
      { problem: 'Background too busy', fix: 'Regenerate once, or customise the background to a studio backdrop above for a cleaner result.' },
      { problem: 'Skin looks plastic', fix: 'The avoid list already blocks this; if it persists, add "visible natural skin pores, no beauty filter" after the face-lock sentence.' },
      { problem: 'Saree drape looks wrong', fix: 'Use a standing full-length input photo so pleats have room to fall, then regenerate.' },
    ],
  },
  Midjourney: {
    aspect: 'Keep the --ar parameter at the end of the prompt (4:5 vertical). Change only the numbers if you need square or wide.',
    inputPhoto: 'No selfie needed — Midjourney builds the full scene from the description. Use --cref with your photo URL only if you want resemblance.',
    fixes: [
      { problem: 'Composition cropped badly', fix: 'Check the --ar value survived copying; parameters must stay at the very end of the prompt.' },
      { problem: 'Style too generic', fix: 'Upscale the strongest grid result, then rerun with the same prompt — Midjourney improves noticeably on variation.' },
      { problem: 'Text or watermark appeared', fix: 'Add --no text, watermark, logo to the end of the prompt.' },
    ],
  },
  ChatGPT: {
    aspect: 'Ask for vertical 4:5 in the same message; ChatGPT follows plain-language size requests reliably.',
    inputPhoto: 'Attach one clear front-facing photo. Mention hair colour and one personal detail, like glasses, for stronger resemblance.',
    fixes: [
      { problem: 'Resemblance is weak', fix: 'Reply in the same chat: "Keep my exact face from the uploaded photo, change nothing else" and regenerate.' },
      { problem: 'Scene too plain', fix: 'Ask for one change at a time — warmer light, richer background — instead of rewriting the whole prompt.' },
      { problem: 'Image too soft for DP', fix: 'Download the largest version offered; profile apps compress small images aggressively.' },
    ],
  },
};

export interface CustomOption {
  value: string;
  instruction: string;
}

export const CUSTOMIZER: { id: string; label: string; options: CustomOption[] }[] = [
  {
    id: 'colour',
    label: 'Outfit colour',
    options: [
      { value: 'Keep original', instruction: '' },
      { value: 'Deep maroon', instruction: 'Change the outfit colour to deep maroon with subtle gold detailing.' },
      { value: 'Emerald green', instruction: 'Change the outfit colour to rich emerald green.' },
      { value: 'Royal blue', instruction: 'Change the outfit colour to royal blue.' },
      { value: 'Mustard yellow', instruction: 'Change the outfit colour to warm mustard yellow.' },
      { value: 'Ivory white', instruction: 'Change the outfit colour to elegant ivory white.' },
      { value: 'Black & gold', instruction: 'Change the outfit colour to black with fine gold border detailing.' },
      { value: 'Pastel pink', instruction: 'Change the outfit colour to soft pastel pink.' },
    ],
  },
  {
    id: 'background',
    label: 'Background',
    options: [
      { value: 'Keep original', instruction: '' },
      { value: 'Golden hour outdoors', instruction: 'Move the scene outdoors at golden hour with a warm glowing sky and soft background bokeh.' },
      { value: 'Clean studio backdrop', instruction: 'Replace the background with a clean seamless studio backdrop in a warm neutral tone.' },
      { value: 'Rainy window indoors', instruction: 'Move the scene indoors beside a large rainy window with raindrops on the glass and cosy lamp light.' },
      { value: 'Palace courtyard', instruction: 'Move the scene to a heritage palace courtyard with carved stone arches and aged pillars.' },
      { value: 'Neon city night', instruction: 'Move the scene to a neon-lit city street at night with colourful reflections on wet pavement.' },
      { value: 'Flower garden', instruction: 'Move the scene to a lush flower garden with soft green depth and gentle daylight.' },
    ],
  },
  {
    id: 'lighting',
    label: 'Lighting',
    options: [
      { value: 'Keep original', instruction: '' },
      { value: 'Soft studio light', instruction: 'Light the scene with one large softbox from the left, gentle feathered shadows and bright catchlights in the eyes.' },
      { value: 'Golden hour glow', instruction: 'Use warm low golden-hour sunlight falling softly across one side of the face.' },
      { value: 'Moody low light', instruction: 'Use moody low-key lighting with deep soft shadows and a single warm light source.' },
      { value: 'Bright daylight', instruction: 'Use bright clean daylight with even exposure and true-to-life colours.' },
      { value: 'Warm lamp glow', instruction: 'Use warm indoor lamp glow mixed with cool window light for a cosy evening mood.' },
    ],
  },
  {
    id: 'finish',
    label: 'Style finish',
    options: [
      { value: 'Keep original', instruction: '' },
      { value: 'Cinematic film', instruction: 'Finish with cinematic film colour grading, gentle grain and rich contrast.' },
      { value: 'Clean editorial', instruction: 'Finish with clean editorial magazine grading, minimal retouching and natural colours.' },
      { value: 'Soft dreamy', instruction: 'Finish with a soft dreamy glow, pastel tones and gentle highlight bloom.' },
      { value: 'Vivid social-media', instruction: 'Finish with vivid saturated colours and punchy contrast made for social media.' },
    ],
  },
  {
    id: 'aspect',
    label: 'Photo size',
    options: [
      { value: 'Vertical 4:5 (post / DP)', instruction: 'Output one vertical 4:5 image.' },
      { value: 'Square 1:1', instruction: 'Output one square 1:1 image.' },
      { value: 'Story 9:16', instruction: 'Output one tall vertical 9:16 image for status and stories.' },
      { value: 'Wide 16:9', instruction: 'Output one wide 16:9 image.' },
    ],
  },
];
