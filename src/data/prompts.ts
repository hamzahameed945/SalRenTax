export interface PromptItem {
  slug: string;
  title: string;
  category: string;
  model: string;
  prompt: string;
  description: string;
  howTo: string[];
  tags: string[];
  image: string;
  date: string;
}

export const PROMPTS: PromptItem[] = [
  {
    "slug": "royal-golden-hour-portrait-gemini",
    "title": "Royal Golden Hour Portrait Prompt for Gemini",
    "category": "portrait",
    "model": "Gemini",
    "prompt": "Use my uploaded photo and keep my face, identity, skin tone, hairstyle, eye shape and natural facial features completely unchanged, exactly as in the original picture, with no beautification filter and no change to my age or expression structure. Dress me in an deep maroon traditional outfit made of rich flowing fabric with subtle gold embroidery along the neckline, sleeves and hem, modest full coverage, fine woven texture and soft natural folds. Place me standing gracefully beside a palace balcony with carved stone railings and aged arches at golden hour, one hand resting lightly on the railing, shoulders relaxed, chin slightly lifted. Warm low sunlight should fall softly across one side of my face, creating gentle golden highlights on my skin and hair while the other side stays in soft shadow. Behind me, a blurred heritage building, distant domes and a glowing amber-orange sky melt into creamy bokeh with real background depth. Calm, confident expression, looking slightly away from the camera as if watching the sunset. Shot on a full-frame camera, 85mm portrait lens at f/1.8, shallow depth of field, tack-sharp focus on the eyes, ultra-detailed realistic skin texture with visible natural pores, cinematic warm colour grading, rich contrast, 8K quality, vertical portrait composition. No blur, no distorted hands, no extra fingers, no plastic skin, no watermark, no text.",
    "description": "This prompt turns a simple selfie into a royal golden hour portrait with palace scenery, warm evening light and rich traditional styling. It suits anyone who wants a premium profile photo or a festive post without a photoshoot. The face stays natural while the background, outfit and lighting create a polished cinematic result.",
    "howTo": [
      "Open Gemini and upload a clear, front-facing photo of yourself.",
      "Paste the full prompt and keep the face instruction at the start.",
      "Generate, then download the sharpest result in vertical size."
    ],
    "tags": [
      "portrait",
      "golden hour",
      "royal",
      "traditional",
      "gemini"
    ],
    "image": "/images/prompts/royal-golden-hour-portrait-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "soft-studio-light-portrait-nano-banana",
    "title": "Soft Studio Light Portrait Prompt for Nano Banana",
    "category": "portrait",
    "model": "Nano Banana",
    "prompt": "Keep the person in my uploaded photo exactly the same, preserving the identical face, identity, eyes, eyebrows, smile, hairstyle, skin tone and natural skin texture, without slimming, reshaping or over-smoothing any feature. Place me in a clean professional photography studio wearing a tailored cream blazer with visible fine fabric weave over a plain modest top, seated upright on a simple wooden stool against a seamless warm beige backdrop with a very soft gradient. Relaxed, confident pose with arms gently folded, shoulders down, head held naturally, warm genuine smile and direct eye contact with the camera. Light the scene with one large softbox from the left at a forty-five degree angle, creating soft directional light, gentle feathered shadows on the right side of the face and bright catchlights in both eyes, plus a faint fill light so no detail is lost. The background stays clean and distraction-free with smooth falloff and subtle depth. Shot on a full-frame camera, 85mm lens at f/2.0, sharp focus on the eyes, minimal honest retouching, elegant editorial magazine portrait style, natural colour grading, ultra-detailed, 8K quality, vertical composition. No blur, no distorted hands, no extra fingers, no plastic skin, no harsh shadows, no watermark, no text.",
    "description": "A clean studio portrait prompt with soft lighting, a beige backdrop and smart formal styling that works for LinkedIn, resumes and professional profiles. It keeps your real face untouched while giving the photo a photographer-shot finish. Best with a clear selfie taken in daylight and a neutral expression.",
    "howTo": [
      "Upload a sharp selfie to Nano Banana in Gemini.",
      "Paste this prompt and ask for a vertical portrait.",
      "Regenerate once if the background looks too busy or dark."
    ],
    "tags": [
      "studio portrait",
      "professional",
      "soft light",
      "profile",
      "nano banana"
    ],
    "image": "/images/prompts/soft-studio-light-portrait-nano-banana.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "rainy-window-mood-portrait-gemini",
    "title": "Rainy Window Mood Portrait Prompt for Gemini",
    "category": "portrait",
    "model": "Gemini",
    "prompt": "Take my uploaded photo and do not change my face, identity, hairstyle, skin tone or natural features at all; keep me recognisably and exactly the same person. Show me sitting beside a large window on a rainy evening, wearing a cosy mustard knitted sweater with visible soft wool texture and ribbed cuffs, holding a warm cup of tea with both hands near my chest, gentle steam rising from the cup. Raindrops streak and bead on the glass beside me, some in focus and some melting into soft bokeh circles. Cool blue-grey evening light comes through the window from one side while a warm indoor lamp glows from the other, mixing beautifully across my face and sweater. Thoughtful, peaceful expression, eyes looking outside at the rain, lips relaxed, hair falling naturally. Behind me, a blurred bookshelf with warm book spines and a small plant adds depth and a homely storytelling feel. Cinematic mood, realistic detailed skin texture, 50mm lens feel at f/1.8, shallow depth of field, sharp focus on my eyes, soft film-like colour grading, ultra-detailed, 8K quality, vertical composition. No blur on the face, no distorted hands, no extra fingers, no plastic skin, no watermark, no text.",
    "description": "This cosy rainy window portrait creates a calm, emotional mood with tea, soft lamp light and raindrops on glass. It is perfect for Instagram posts, WhatsApp status and aesthetic profile pictures during monsoon or winter. Your face remains unchanged while the scene adds warmth and a quiet storytelling feel.",
    "howTo": [
      "In Gemini, attach a clear photo where your face is well lit.",
      "Copy and paste the prompt exactly as written.",
      "Pick the version with the most natural hands and cup."
    ],
    "tags": [
      "rainy",
      "cosy",
      "mood portrait",
      "window",
      "aesthetic"
    ],
    "image": "/images/prompts/rainy-window-mood-portrait-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "mountain-sunrise-portrait-midjourney",
    "title": "Mountain Sunrise Portrait Prompt for Midjourney",
    "category": "portrait",
    "model": "Midjourney",
    "prompt": "photorealistic portrait of a young South Asian traveller standing on a rocky mountain viewpoint at sunrise, wearing a rust orange insulated jacket with visible zipper and fabric texture over a dark layer, dark hiking trousers and sturdy boots, a backpack resting on one shoulder, one hand holding the strap, relaxed upright posture. A gentle mountain breeze moves the hair slightly, natural skin texture with realistic pores, hopeful warm smile, eyes looking toward the distant horizon rather than the camera. Behind, layered misty mountain ridges fade into blue atmospheric haze, golden clouds catch the first sunlight, and soft fog drifts through the valley far below, giving deep background separation and creamy bokeh on the nearest rocks. Warm golden rim light outlines the hair, shoulder and jacket edge while soft diffused sunrise light fills the face evenly with no harsh shadows. Cinematic travel photography mood, rich but natural colour grading, crisp detail in the jacket weave and rock surface, shot on Canon EOS R5, 85mm lens at f/2.0, shallow depth of field, tack-sharp focus, ultra-detailed, 8K quality, vertical composition, no blur, no distorted hands, no extra fingers, no watermark, no text --ar 4:5 --v 6.1 --style raw",
    "description": "A travel-style Midjourney portrait with misty mountains, sunrise colours and a backpacker outfit that looks like a real adventure photograph. Ideal for travel pages, posters and inspirational posts. Since Midjourney creates a new person, describe age, hairstyle and clothing clearly if you want a closer personal match.",
    "howTo": [
      "Open Midjourney and start a new imagine prompt.",
      "Paste the prompt including the aspect ratio at the end.",
      "Upscale your favourite of the four results before downloading."
    ],
    "tags": [
      "mountain",
      "travel",
      "sunrise",
      "midjourney",
      "adventure"
    ],
    "image": "/images/prompts/mountain-sunrise-portrait-midjourney.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "classic-black-white-portrait-chatgpt",
    "title": "Classic Black and White Portrait Prompt for ChatGPT",
    "category": "portrait",
    "model": "ChatGPT",
    "prompt": "Create a classic black and white portrait using my uploaded photo, keeping my face, identity, hairstyle, skin tone translated faithfully into monochrome tones, and every natural feature exactly the same, with no reshaping, slimming or beauty-filter smoothing. Dress me in a timeless dark turtleneck sweater with fine knitted texture visible in the collar and shoulders, modest and elegant, against a plain charcoal studio background that falls gradually into deep shadow at the edges. Dramatic side lighting from a single soft source shapes the face with sculpted highlights along the cheekbone, nose and jaw, while the opposite side rests in soft, detailed shadow with a gentle catchlight keeping both eyes alive. Thoughtful, confident expression, chin slightly raised, shoulders square and relaxed, looking directly into the camera with quiet intensity. Fine film grain across the image, rich deep blacks, bright clean whites, full tonal range, detailed realistic skin texture with natural pores and no plastic smoothing. Shot like a magazine editorial portrait, 85mm lens at f/2.0, shallow depth of field, tack-sharp focus on the eyes, ultra-detailed, 8K quality, vertical composition. No blur, no distorted hands, no extra fingers, no watermark, no text, no colour tint.",
    "description": "A timeless monochrome portrait with dramatic side light and a plain studio background, inspired by classic magazine photography. It suits artistic profiles, book covers and serious personal branding. ChatGPT keeps your uploaded face while rebuilding the outfit, lighting and mood, so start with a sharp, well-lit selfie.",
    "howTo": [
      "Upload your photo to ChatGPT image editing.",
      "Paste the prompt and request a vertical image.",
      "Ask for stronger contrast if the first result looks flat."
    ],
    "tags": [
      "black and white",
      "classic",
      "editorial",
      "portrait",
      "chatgpt"
    ],
    "image": "/images/prompts/classic-black-white-portrait-chatgpt.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "sunset-beach-couple-walk-gemini",
    "title": "Sunset Beach Couple Walk Prompt for Gemini",
    "category": "couple",
    "model": "Gemini",
    "prompt": "Use our uploaded couple photo and keep both faces, identities, hairstyles, skin tones and smiles completely unchanged, exactly the same two people with no face swapping, reshaping or beautification. Show us walking hand in hand along a quiet sandy beach at sunset, wearing coordinated soft pastel outfits with light flowing fabric that moves gently in the sea breeze, modest and elegant, bare feet stepping near the edge of gentle foaming waves. Wet sand mirrors the warm orange and pink sky, small wave ripples catch golden reflections, and our footprints trail softly behind us. Natural laughing expressions, heads turned slightly toward each other, wind moving our hair, relaxed swinging arms and an easy unhurried walking pose. Tall palm trees and distant beach huts blur softly in the background, creating layered depth and creamy bokeh. Golden backlight from the low sun rims our hair and shoulders while soft warm fill keeps both faces clearly and naturally lit. Romantic but modest mood, 85mm lens look at f/1.8, shallow depth of field, sharp focus on our faces, ultra-realistic detailed skin texture, cinematic travel photography, rich warm colour grading, 8K quality, vertical composition. No blur, no distorted hands, no extra fingers, no plastic skin, no watermark, no text.",
    "description": "A warm beach sunset scene for couples who want a holiday-style photo without travelling. Matching pastel outfits, gentle waves and golden light keep the mood romantic and modest. Works best with a clear photo of both faces, and the result suits anniversaries, save-the-date posts and profile pictures.",
    "howTo": [
      "Upload one clear photo showing both faces in Gemini.",
      "Paste the prompt without removing the face instruction.",
      "Generate again if hands look merged or unnatural."
    ],
    "tags": [
      "couple",
      "beach",
      "sunset",
      "romantic",
      "gemini"
    ],
    "image": "/images/prompts/sunset-beach-couple-walk-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "cafe-window-couple-nano-banana",
    "title": "Cosy Cafe Window Couple Prompt for Nano Banana",
    "category": "couple",
    "model": "Nano Banana",
    "prompt": "Keep both people in my uploaded photo exactly the same, preserving identical faces, identities, hairstyles, skin tones and natural expressions, with no reshaping, slimming or filter smoothing. Seat us side by side at a small round marble table inside a cosy cafe beside a big window, two ceramic cups of coffee with delicate latte art and a small glass vase of fresh flowers between us, our hands resting naturally near the cups. We wear smart casual winter outfits in cream and warm brown tones, soft knit and wool textures clearly visible, modest and comfortable. Soft daylight streams through the window from one side, modelling our faces gently, while warm hanging Edison lights glow in the blurred cafe interior behind us, adding round golden bokeh and real background depth. Candid smiling moment, looking at each other mid-conversation, relaxed shoulders, genuine laughter lines and catchlights in our eyes. Wooden chairs, a blurred counter and shelves of cups complete the scene without distracting from us. Photorealistic, 50mm lens at f/2.0, gentle shallow depth of field, sharp focus on our faces, detailed realistic skin texture, warm cinematic colour grading, ultra-detailed, 8K quality, vertical composition. No blur, no distorted hands, no extra fingers, no plastic skin, no watermark, no text.",
    "description": "This cafe prompt creates a candid coffee date photo with warm lights, window daylight and smart casual styling. It suits couples who prefer a soft everyday look over a grand photoshoot. Your real faces stay intact, making it ideal for anniversary posts, stories and a sweet shared profile picture.",
    "howTo": [
      "Add a two-person photo to Nano Banana.",
      "Paste the prompt and choose portrait orientation.",
      "Download the version with the cleanest table details."
    ],
    "tags": [
      "couple",
      "cafe",
      "coffee date",
      "cosy",
      "nano banana"
    ],
    "image": "/images/prompts/cafe-window-couple-nano-banana.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "traditional-festive-couple-gemini",
    "title": "Traditional Festive Couple Portrait Prompt for Gemini",
    "category": "couple",
    "model": "Gemini",
    "prompt": "Take our uploaded photo and do not change either face, identity, hairstyle, skin tone or smile; keep us exactly the same two people with no beautification or reshaping. Dress us in coordinated traditional festive outfits in deep green and gold, rich silk-like fabric with detailed gold embroidery, woven borders and fine threadwork clearly visible, modest full coverage with elegant draping and natural folds. Stand us close together in a decorated courtyard at dusk, holding hands, shoulders relaxed, looking at the camera with happy natural expressions and bright catchlights in our eyes. Behind us, strings of marigold garlands in orange and yellow hang from carved pillars, rows of small clay lamps flicker with warm flames, and soft evening fairy lights melt into glowing bokeh, giving the background beautiful depth. Warm festive light washes gently across our faces from the lamps while a soft ambient glow keeps skin tones natural and detailed. Blurred guests, arches and decorations sit far behind so we remain the clear focus. Shot on a full-frame camera, 85mm portrait lens at f/1.8, shallow depth of field, tack-sharp eyes, ultra-realistic skin texture, rich saturated colours, cinematic grading, 8K quality, vertical celebration photograph. No blur, no distorted hands, no extra fingers, no plastic skin, no watermark, no text.",
    "description": "A festive traditional couple portrait with marigold garlands, clay lamps and coordinated green and gold outfits. Perfect for Eid, Diwali, mehndi functions and family celebrations when you have no good photo together. Faces remain unchanged while the courtyard setting gives a joyful, ready-to-share celebration picture.",
    "howTo": [
      "Upload a clear couple photo to Gemini.",
      "Paste the prompt and mention vertical framing.",
      "Regenerate if embroidery or jewellery looks distorted."
    ],
    "tags": [
      "couple",
      "traditional",
      "festival",
      "celebration",
      "gemini"
    ],
    "image": "/images/prompts/traditional-festive-couple-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "paris-street-couple-midjourney",
    "title": "Paris Street Couple Portrait Prompt for Midjourney",
    "category": "couple",
    "model": "Midjourney",
    "prompt": "photorealistic portrait of a young couple standing close on a charming Paris street at blue hour, holding hands naturally, wearing elegant long wool coats in camel and navy with visible fabric texture, scarves tucked neatly, modest and timeless styling. They stand on wet cobblestones that reflect the warm glow of nearby cafe windows and vintage street lamps, with classic cream stone buildings, wrought-iron balconies and tall shuttered windows rising behind them. Far in the soft evening haze, a distant tower silhouette rises above the rooftops, gently blurred so the couple stays the clear subject. Gentle affectionate smiles, heads turned toward each other, relaxed posture, natural skin texture with realistic detail, hair slightly moved by a cool evening breeze. A hint of light rain sparkles in the lamplight, and the background melts into creamy bokeh with layered depth from foreground cobblestones to glowing cafes. Cinematic romance mood, teal-blue shadows balanced against warm amber highlights, rich film-like colour grading, shot on Sony A7R V, 85mm lens at f/1.8, shallow depth of field, tack-sharp focus on their faces, ultra-detailed, 8K quality, vertical composition, no blur, no distorted hands, no extra fingers, no watermark, no text --ar 4:5 --v 6.1 --style raw",
    "description": "A cinematic Paris street scene with blue hour light, cafe glow and elegant winter coats for a dreamy couple portrait. Great for travel mood boards, invitation cards and romantic social posts. Midjourney invents the couple, so adjust age, hair and outfit details in the prompt to match your taste.",
    "howTo": [
      "Paste the prompt into Midjourney imagine.",
      "Use the variation button on the closest result.",
      "Upscale before saving for print or posting."
    ],
    "tags": [
      "couple",
      "paris",
      "cinematic",
      "travel",
      "midjourney"
    ],
    "image": "/images/prompts/paris-street-couple-midjourney.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "picnic-garden-couple-chatgpt",
    "title": "Garden Picnic Couple Photo Prompt for ChatGPT",
    "category": "couple",
    "model": "ChatGPT",
    "prompt": "Edit our uploaded photo into a sunny garden picnic scene while keeping both faces, identities, hairstyles, skin tones and natural features exactly the same, with no reshaping, slimming or beauty-filter smoothing. Seat us side by side on a red and white checked picnic blanket spread over soft green grass, a woven picnic basket beside us with sandwiches on a plate, fresh fruit, a glass jug of lemonade and two glasses, our hands resting naturally on the blanket. We wear fresh spring outfits in white and soft blue, light cotton fabric with visible weave, modest and relaxed. Around us, a green lawn stretches toward flowering trees with pink and white blossoms, dappled sunlight filtering through leaves and dancing across the blanket, while a bicycle with a flower basket stands blurred in the background, adding depth and story. Laughing naturally toward the camera, bright catchlights in our eyes, hair moved slightly by a gentle breeze. Bright cheerful colours, photorealistic detailed skin texture, 50mm lens look at f/2.2, soft shallow depth of field, sharp focus on our faces, clean natural colour grading, ultra-detailed, 8K quality, vertical composition, high quality lifestyle photograph. No blur, no distorted hands, no extra fingers, no plastic skin, no watermark, no text.",
    "description": "A bright spring picnic photo with a checked blanket, lemonade and flowering trees for a cheerful couple post. It feels like a real lifestyle shoot and suits birthdays, anniversaries and seasonal greetings. Start with a clear photo of both of you so ChatGPT preserves faces, smiles and hairstyles accurately.",
    "howTo": [
      "Upload your couple photo to ChatGPT.",
      "Paste the prompt and ask for a vertical result.",
      "Request brighter sunlight if the scene looks dull."
    ],
    "tags": [
      "couple",
      "picnic",
      "garden",
      "spring",
      "chatgpt"
    ],
    "image": "/images/prompts/picnic-garden-couple-chatgpt.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "royal-red-saree-portrait-gemini",
    "title": "Royal Red Saree Portrait Prompt for Gemini",
    "category": "saree-traditional",
    "model": "Gemini",
    "prompt": "Use my uploaded photo and keep my face, identity, skin tone, facial features and hairstyle completely unchanged, exactly as in the original photo, with natural realistic skin texture and no beautification filter. Dress me in a royal deep red silk saree with a rich handwoven gold zari border and delicate gold motifs scattered across the drape, paired with a modest full-sleeve blouse in matching red with gold trim. Add traditional gold jhumka earrings, a small red bindi, thin gold bangles and soft festive makeup with defined eyes and natural lips. I am standing gracefully beside carved wooden pillars in a heritage haveli courtyard during soft evening golden hour, warm light falling from the left, strings of orange marigold flowers blurred into creamy bokeh behind me, stone arches fading into the background. Elegant upright posture, one hand gently holding the saree pallu at my waist, the other relaxed by my side, gentle confident smile looking directly at the camera. Shot on an 85mm portrait lens at f/1.8, shallow depth of field, ultra detailed silk weave and embroidery, sharp focus on the eyes, cinematic warm colour grading, ultra realistic, 8K quality, vertical portrait composition. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A regal red silk saree portrait with gold zari work, heritage architecture and warm evening light. It suits festive posts, wedding guest looks and traditional profile pictures. Your face stays exactly as uploaded while the saree, jewellery and courtyard setting create a rich, celebration-ready photograph in seconds.",
    "howTo": [
      "Upload a clear front-facing photo in Gemini.",
      "Paste the prompt and keep the modest blouse detail.",
      "Choose the result with the cleanest saree border."
    ],
    "tags": [
      "saree",
      "red saree",
      "traditional",
      "festive",
      "gemini"
    ],
    "image": "/images/prompts/royal-red-saree-portrait-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "pastel-pink-saree-garden-nano-banana",
    "title": "Pastel Pink Saree Garden Prompt for Nano Banana",
    "category": "saree-traditional",
    "model": "Nano Banana",
    "prompt": "Keep my face, identity, skin tone and facial features from the uploaded photo exactly the same, with natural realistic skin texture, visible pores and my real gentle smile, no face change and no heavy filter. Dress me in a soft pastel pink chiffon saree with delicate silver thread embroidery along the border and tiny sequins that catch the light, paired with a modest elbow-sleeve blouse in a matching blush shade. Add small pearl drop earrings, a thin silver bracelet, and style my hair in a neat low bun decorated with fresh white jasmine flowers, a few soft strands framing my face. I am standing in a blooming rose garden in fresh morning light, holding a small bunch of pink and white roses near my waist, a soft breeze gently lifting the saree drape and dupatta edge. Rows of rose bushes melt into dreamy pastel bokeh behind me, dewdrops sparkling on petals, soft diffused sunlight wrapping around me with a gentle glow. Relaxed elegant posture, head slightly tilted, calm happy expression looking at the camera. Shot on an 85mm lens at f/2, shallow depth of field, fresh pastel colour grading, ultra detailed chiffon fabric, sharp focus, ultra realistic, 8K quality, vertical portrait. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A soft pastel pink saree look in a rose garden with morning light and pearl jewellery, giving a fresh and graceful feel. Lovely for daytime functions, engagement posts and spring celebrations. Nano Banana preserves your real face while rebuilding the outfit and garden, so a clear daylight selfie works best.",
    "howTo": [
      "Add your selfie to Nano Banana.",
      "Paste this prompt and request vertical framing.",
      "Regenerate if the saree drape looks tangled."
    ],
    "tags": [
      "saree",
      "pink saree",
      "garden",
      "pastel",
      "nano banana"
    ],
    "image": "/images/prompts/pastel-pink-saree-garden-nano-banana.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "emerald-green-lehenga-gemini",
    "title": "Emerald Green Lehenga Portrait Prompt for Gemini",
    "category": "saree-traditional",
    "model": "Gemini",
    "prompt": "Take my uploaded photo and do not change my face, identity, skin tone, facial features or hairstyle at all, keeping natural realistic skin texture and my real expression. Dress me in a rich emerald green embroidered lehenga with intricate gold threadwork and a wide embellished hem, a modest long-sleeve blouse with detailed cuffs, and a sheer net dupatta with a gold border draped gracefully over one shoulder and across my arm. Add antique gold jhumka earrings, a delicate maang tikka, stacked gold bangles and soft glam makeup with warm eyeshadow and natural glossy lips. I am standing on wide white marble steps of a grand palace at dusk, rows of warm glowing lanterns and arched windows blurred behind me, deep blue twilight sky above. Regal upright posture, one hand lightly holding the lehenga skirt, the other resting elegantly, gentle confident smile looking at the camera. Warm lantern light mixing with cool evening tones on my face, cinematic rim light outlining the dupatta. Shot on an 85mm lens at f/1.8, shallow depth of field, ultra detailed embroidery and jewellery, sharp focus on the eyes, cinematic colour grading, ultra realistic, 8K quality, vertical full-length portrait. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "An emerald lehenga portrait on palace steps with lantern light and antique jewellery for a grand festive look. Ideal for mehndi, sangeet and wedding season posts. The prompt keeps your face untouched and focuses detail on embroidery, drape and lighting, producing a polished full-length celebration photograph.",
    "howTo": [
      "In Gemini, upload a full or half body clear photo.",
      "Paste the prompt exactly as written.",
      "Pick the version where hands and dupatta look natural."
    ],
    "tags": [
      "lehenga",
      "green",
      "wedding guest",
      "traditional",
      "gemini"
    ],
    "image": "/images/prompts/emerald-green-lehenga-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "vintage-bengal-saree-midjourney",
    "title": "Vintage Bengal Saree Portrait Prompt for Midjourney",
    "category": "saree-traditional",
    "model": "Midjourney",
    "prompt": "photorealistic portrait of a graceful Bengali woman in her late twenties wearing an elegant white cotton saree with a deep red woven border and subtle red motifs, modest red full-sleeve blouse, antique gold jhumka earrings, thin gold bangles, small red bindi, hair in a neat low bun decorated with fresh white jasmine flowers, soft natural makeup, gentle nostalgic smile, standing beside an old Kolkata tram street at golden hour, a vintage tram softly blurred in the background, weathered colonial buildings, warm glowing shop lights and hanging signboards melting into creamy bokeh, light evening haze in the air, dust particles catching the sunlight, one hand holding the saree pallu gracefully, detailed handloom fabric weave and natural skin texture, soft golden backlight rimming her hair and the saree edge, gentle evening mist drifting between the old buildings, warm reflections shimmering on the damp street stones, timeless nostalgic atmosphere, cinematic warm colour grading, shot on Canon EOS R5, 85mm lens, f/1.8, shallow depth of field, sharp focus on the eyes, ultra detailed, 8K, photorealistic, vertical portrait composition --ar 4:5 --v 6.1 --style raw",
    "description": "A nostalgic Kolkata street portrait in a white and red bordered saree with jasmine flowers and golden hour haze. Perfect for cultural posts, festival greetings and artistic pages. Midjourney creates an original person, so edit age, hairstyle or saree colours in the prompt to suit your own concept.",
    "howTo": [
      "Paste the prompt into Midjourney.",
      "Use variations to refine the street background.",
      "Upscale the most realistic face before downloading."
    ],
    "tags": [
      "saree",
      "kolkata",
      "vintage",
      "traditional",
      "midjourney"
    ],
    "image": "/images/prompts/vintage-bengal-saree-midjourney.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "royal-blue-anarkali-chatgpt",
    "title": "Royal Blue Anarkali Portrait Prompt for ChatGPT",
    "category": "saree-traditional",
    "model": "ChatGPT",
    "prompt": "Edit my uploaded photo into an elegant traditional portrait, keeping my face, identity, skin tone, facial features and hairstyle exactly the same, with natural realistic skin texture and no beautification filter. Dress me in a royal blue floor-length anarkali with intricate silver embroidery across the bodice and hem, modest full sleeves with embroidered cuffs, and a matching sheer dupatta with a silver border draped over one shoulder. Add silver jhumka earrings, a delicate silver bracelet and soft makeup with defined eyes and natural pink lips. I am standing in a bright heritage courtyard with white scalloped arches, carved pillars and hanging brass lanterns, patterned tiles under my feet, soft daylight streaming in from the side and gentle shadows adding depth behind me. Graceful upright posture, one hand lightly holding the dupatta edge, the other relaxed, gentle confident smile looking directly at the camera. Background arches softly blurred with creamy bokeh while I stay in sharp focus. Shot on an 85mm lens at f/2, shallow depth of field, ultra detailed embroidery and flowing fabric, rich royal blue tones, clean colour grading, ultra realistic, 8K quality, vertical composition. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A royal blue anarkali portrait with silver embroidery and white courtyard arches for a graceful festive look. It works well for Eid, wedding functions and family celebration posts. ChatGPT preserves your uploaded face while changing the outfit and setting, so begin with a sharp photo in even lighting.",
    "howTo": [
      "Upload your photo to ChatGPT image editing.",
      "Paste the prompt and ask for vertical size.",
      "Request more embroidery detail if it looks plain."
    ],
    "tags": [
      "anarkali",
      "blue",
      "traditional",
      "festive",
      "chatgpt"
    ],
    "image": "/images/prompts/royal-blue-anarkali-chatgpt.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "neon-city-night-cinematic-gemini",
    "title": "Neon City Night Cinematic Prompt for Gemini",
    "category": "cinematic",
    "model": "Gemini",
    "prompt": "Use my uploaded photo and keep my face, identity, skin tone, facial features and hairstyle completely unchanged, with natural realistic skin texture, visible pores and no beautification filter. Place me standing alone in a rainy city street at night wearing a dark charcoal long coat over a plain black sweater, collar slightly raised, hands in my coat pockets, fine rain droplets settled on my shoulders and hair. Behind me, neon shop signs in teal, magenta and warm amber glow through cinematic haze, their colours reflecting in long streaks on the wet pavement, blurred pedestrians with umbrellas passing far in the background. Serious thoughtful expression, jaw relaxed, eyes looking past the camera into the distance, as if waiting for someone. Moody practical lighting from the neon signs sculpting one side of my face while the other falls into soft shadow, gentle rain streaks caught in the light. Anamorphic lens feel with subtle horizontal flare, teal and orange cinematic colour grading, deep blacks, fine film grain, detailed wet fabric texture, sharp focus on the eyes, ultra realistic movie still, 8K quality, vertical frame composition. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A moody neon city portrait that looks like a frame from a modern film, with rain reflections and teal-magenta lighting. Great for attitude posts, story covers and cinematic profile pictures. Your real face stays unchanged while Gemini builds the street, coat and dramatic night atmosphere around you.",
    "howTo": [
      "Upload a clear photo to Gemini.",
      "Paste the prompt and keep the movie still wording.",
      "Generate again if neon text looks garbled."
    ],
    "tags": [
      "cinematic",
      "neon",
      "night",
      "city",
      "gemini"
    ],
    "image": "/images/prompts/neon-city-night-cinematic-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "desert-dune-cinematic-nano-banana",
    "title": "Desert Dune Cinematic Portrait for Nano Banana",
    "category": "cinematic",
    "model": "Nano Banana",
    "prompt": "Keep my face, identity, skin tone and facial features from the uploaded photo exactly the same, with natural realistic skin texture and no face change or heavy filter. Show me standing on the sharp ridge of a vast golden sand dune at sunset, wearing a flowing rust-coloured long dress with full sleeves and a soft fabric belt, a light scarf around my neck moving in the desert wind, the skirt hem lifting gently with the breeze. A single trail of footprints curves behind me across the smooth untouched sand, endless rolling dunes fading into warm haze on the horizon, a huge orange and rose sky filling the background with thin glowing clouds. Long dramatic shadows stretch across the dune face, golden rim light outlining my silhouette and hair, soft warm light on my skin. Calm powerful expression, chin slightly raised, eyes looking toward the horizon, arms relaxed at my sides. Epic cinematic wide portrait with generous sky above me, photorealistic sand grain detail, warm film colour grading, gentle lens glow, sharp focus, ultra realistic, 8K quality, vertical composition. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "An epic desert portrait with golden dunes, flowing fabric and a huge sunset sky for a powerful cinematic post. It suits travel pages, book covers and dramatic profile banners. Nano Banana keeps your face natural while creating the vast landscape, so a clear head-and-shoulders selfie gives the best result.",
    "howTo": [
      "Add your selfie in Nano Banana.",
      "Paste the prompt and choose portrait mode.",
      "Download the version with smooth, clean dunes."
    ],
    "tags": [
      "desert",
      "cinematic",
      "sunset",
      "epic",
      "nano banana"
    ],
    "image": "/images/prompts/desert-dune-cinematic-nano-banana.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "old-train-station-cinematic-gemini",
    "title": "Old Train Station Cinematic Prompt for Gemini",
    "category": "cinematic",
    "model": "Gemini",
    "prompt": "Take my uploaded photo and do not change my face, identity, skin tone, facial features or hairstyle at all, keeping natural realistic skin texture and my real expression. Place me standing on the platform of an old railway station in the early morning, wearing a brown tweed coat over a cream sweater, a knitted scarf around my neck, holding a vintage brown leather suitcase in one hand. Soft fog rolls between the tracks behind me, a classic train waits blurred in the background with warm glowing windows, hanging station lamps still lit, pigeons scattered near the platform edge. Thoughtful quiet expression, eyes looking down the platform into the mist, posture relaxed with weight shifted to one side. Shafts of golden morning light cut through the station roof and fog, volumetric rays, gentle rim light on my coat and hair, muted cinematic colours with warm highlights and cool shadows. Fine film grain, detailed tweed and leather textures, shot on a 50mm lens at f/2.8, shallow depth of field, sharp focus on the eyes, ultra realistic movie still, 8K quality, vertical frame. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A nostalgic railway platform scene with morning fog, a vintage suitcase and warm train lights, like a still from a period film. Lovely for storytelling posts, book aesthetics and thoughtful profile pictures. Your face remains untouched while the station atmosphere adds emotion and a sense of journey.",
    "howTo": [
      "Upload your photo in Gemini.",
      "Paste the full prompt without shortening it.",
      "Pick the result with the clearest fog and light."
    ],
    "tags": [
      "train station",
      "cinematic",
      "vintage",
      "fog",
      "gemini"
    ],
    "image": "/images/prompts/old-train-station-cinematic-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "lighthouse-storm-cinematic-midjourney",
    "title": "Lighthouse Storm Cinematic Prompt for Midjourney",
    "category": "cinematic",
    "model": "Midjourney",
    "prompt": "cinematic portrait of a lone traveller in a bright yellow hooded raincoat standing on dark wet coastal rocks facing a tall striped lighthouse during a dramatic storm, huge waves crashing against the rocks with white spray exploding into the air, moody grey-blue storm sky with heavy rolling clouds, the lighthouse beam cutting through sheets of rain, wind whipping the raincoat and hood, determined expression seen in three-quarter profile, droplets streaming down the coat fabric, sea foam swirling around the rocks, distant cliffs fading into mist, epic sense of scale with the small human figure against the towering lighthouse, rain streaks slashing diagonally through the beam, gulls wheeling in the turbulent sky, one hand gripping a weathered wooden railing, boots planted firmly against the gale, salt spray misting the air, dramatic clouds parting slightly behind the tower, photorealistic, ultra detailed water droplets and wet rock texture, natural skin detail, shot on ARRI Alexa, anamorphic lens, shallow depth of field, teal and amber cinematic colour grading, fine film grain, sharp focus, 8K, vertical composition --ar 4:5 --v 6.1 --style raw",
    "description": "A dramatic coastal scene with a lighthouse beam, crashing waves and a lone figure in a yellow raincoat. Perfect for posters, motivational posts and cinematic wallpapers. Midjourney generates an original traveller, and you can change coat colour, weather or time of day directly inside the prompt text.",
    "howTo": [
      "Paste the prompt into Midjourney imagine.",
      "Vary the best result for stronger waves.",
      "Upscale before using as a wallpaper."
    ],
    "tags": [
      "lighthouse",
      "storm",
      "cinematic",
      "ocean",
      "midjourney"
    ],
    "image": "/images/prompts/lighthouse-storm-cinematic-midjourney.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "library-lamp-cinematic-chatgpt",
    "title": "Old Library Lamp Cinematic Prompt for ChatGPT",
    "category": "cinematic",
    "model": "ChatGPT",
    "prompt": "Edit my uploaded photo into a cinematic old library scene, keeping my face, identity, skin tone, facial features and hairstyle exactly the same, with natural realistic skin texture and no beautification filter. Seat me at a polished wooden table in a grand old library, wearing a dark green knitted sweater, an open hardcover book with aged pages in front of me, one hand resting lightly on the page. A brass banker's lamp with a green glass shade casts warm golden light across my face and the book, while the rest of the room falls into rich soft shadow. Towering wooden bookshelves filled with old books and a spiral staircase blur into the background, tall arched windows letting in faint cool daylight, dust particles glowing as they drift through the light. Absorbed thoughtful expression, eyes lowered toward the page, calm and focused. Warm amber highlights against deep brown shadows, fine film grain, detailed knit and wood textures, shot on a 50mm lens at f/2, shallow depth of field, sharp focus on the face, ultra realistic, 8K quality, vertical movie still composition. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A warm old-library portrait with brass lamp light, tall bookshelves and glowing dust in window light. Ideal for readers, students, writers and thoughtful profile pictures. ChatGPT keeps your real face while building the grand interior, so use a clear selfie and let the lighting create the cinematic mood.",
    "howTo": [
      "Upload your photo to ChatGPT.",
      "Paste the prompt and request a vertical image.",
      "Ask for warmer lamp light if needed."
    ],
    "tags": [
      "library",
      "cinematic",
      "books",
      "lamp light",
      "chatgpt"
    ],
    "image": "/images/prompts/library-lamp-cinematic-chatgpt.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "anime-school-uniform-gemini",
    "title": "Anime School Style Portrait Prompt for Gemini",
    "category": "anime-cartoon",
    "model": "Gemini",
    "prompt": "Transform my uploaded photo into a high quality modern anime illustration while keeping my face shape, hairstyle, hair colour, eye colour and smile clearly recognisable, so anyone who knows me can tell it is me. Draw me wearing a modest navy blue school-style blazer with neat gold buttons, a crisp white shirt underneath and a soft red ribbon tie at the collar, the outfit clean, well fitted and fully modest. Place me standing on a quiet school pathway beneath tall cherry blossom trees in full bloom, delicate pink petals drifting and swirling gently around me in a light spring breeze, a few petals resting softly on my hair and shoulders. Behind me, a classic school building with large windows sits softly blurred, under a bright clear blue sky with fluffy white clouds and warm afternoon sunlight filtering through the blossoms. Use clean confident line art with smooth tapered strokes, soft cel shading with gentle gradients on the skin and clothes, sparkling detailed eyes with layered highlights and delicate eyelashes, individual hair strands with glossy shine, and a cheerful hopeful expression. Vibrant yet harmonious colours, richly detailed hand-drawn anime background, soft depth of field keeping me in sharp focus, vertical composition, polished modern anime film quality. No blurry lines, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A cheerful anime transformation with cherry blossoms, a navy blazer and clean modern line art that still resembles you. Fun for profile pictures, fan pages and cartoon-style posts. Gemini keeps your hairstyle and smile recognisable, so a front-facing photo with visible hair gives the closest anime likeness.",
    "howTo": [
      "Upload a front-facing selfie in Gemini.",
      "Paste the prompt and mention keeping your hairstyle.",
      "Regenerate if the face stops resembling you."
    ],
    "tags": [
      "anime",
      "cherry blossom",
      "cartoon",
      "school style",
      "gemini"
    ],
    "image": "/images/prompts/anime-school-uniform-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "chibi-cartoon-avatar-nano-banana",
    "title": "Cute Chibi Cartoon Avatar Prompt for Nano Banana",
    "category": "anime-cartoon",
    "model": "Nano Banana",
    "prompt": "Turn my uploaded photo into an adorable chibi cartoon avatar while keeping my hairstyle, hair colour, eye colour, skin tone and smile recognisable, reimagined in a cute small-body chibi style with a big round head and tiny proportions. Dress the character in a cosy oversized mustard yellow hoodie with soft ribbed cuffs and a front pocket, paired with simple blue jeans and little white sneakers, the outfit modest, comfy and cheerful. The character holds a tiny cup of bubble tea with both small hands, a wide straw and visible tapioca pearls inside, cheeks slightly puffed in a happy expression. Place the avatar centred on a soft pastel pink background decorated with floating golden stars, tiny hearts, sparkles and small clouds scattered playfully around the edges, leaving clean space around the character. Big glossy expressive eyes with star-shaped highlights, rosy blush on the cheeks, soft rounded shapes everywhere, clean smooth vector illustration with gentle cel shading and subtle gradients, thick tidy outlines, kawaii sticker style with a soft white border effect. Bright candy colours, perfectly centred composition, high quality digital art, vertical image. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A cute chibi avatar with an oversized hoodie, bubble tea and pastel sparkles, perfect for stickers, gaming profiles and fun social avatars. The character keeps your hairstyle and smile in miniature form. Nano Banana works best from a clear selfie, and the plain background makes cropping for stickers easy.",
    "howTo": [
      "Add your selfie to Nano Banana.",
      "Paste the prompt and ask for a centred avatar.",
      "Save the cleanest version for sticker use."
    ],
    "tags": [
      "chibi",
      "kawaii",
      "avatar",
      "cartoon",
      "nano banana"
    ],
    "image": "/images/prompts/chibi-cartoon-avatar-nano-banana.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "retro-anime-city-gemini",
    "title": "Retro Anime City Portrait Prompt for Gemini",
    "category": "anime-cartoon",
    "model": "Gemini",
    "prompt": "Convert my uploaded photo into a retro 1990s anime illustration while keeping my face shape, hairstyle, hair colour and gentle expression clearly recognisable. Draw me wearing a teal windbreaker jacket with subtle colour-block panels over a plain white t-shirt, chunky retro headphones resting around my neck, the outfit modest and casually nostalgic. Place me standing on a city rooftop at golden sunset, hands resting on the railing as I look out over the skyline with a calm, wistful smile. Behind me stretch old apartment buildings with tiny lit windows, tangled power lines and utility poles silhouetted against a huge orange and pink gradient sky, a few birds flying in the distance and soft clouds catching the last light. Hand-painted background feel with visible gouache texture, soft film grain across the whole image, slightly faded warm colours, detailed cel shading with gentle shadow tones, delicate line art, and a nostalgic lo-fi mood like a classic anime film still. Warm rim light on my hair and shoulders from the setting sun, rich atmospheric depth, vertical composition, timeless 90s anime aesthetic. No blurry details, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A nostalgic nineties anime scene with a rooftop sunset, power lines and faded film colours for a lo-fi aesthetic post. Great for music pages, wallpapers and retro profile pictures. Gemini preserves your hairstyle and expression, so use a clear photo and enjoy the hand-painted anime atmosphere.",
    "howTo": [
      "Upload your photo in Gemini.",
      "Paste the prompt with the retro details intact.",
      "Choose the version with the warmest sky."
    ],
    "tags": [
      "retro anime",
      "lofi",
      "city",
      "sunset",
      "gemini"
    ],
    "image": "/images/prompts/retro-anime-city-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "fantasy-anime-forest-midjourney",
    "title": "Fantasy Anime Forest Prompt for Midjourney",
    "category": "anime-cartoon",
    "model": "Midjourney",
    "prompt": "beautiful detailed anime illustration of a young traveller wearing a flowing brown hooded cloak over a cream tunic, a leather satchel at the hip and a tall wooden staff with a small glowing crystal at its tip, walking along a mossy stone path through an ancient magical forest of giant towering trees with twisted roots and hanging vines, hundreds of soft golden fireflies floating in the air, gentle blue mist curling between the trunks, clusters of luminous mushrooms and tiny wildflowers along the path, a small sparkling waterfall and an old arched stone bridge in the misty distance, shafts of warm golden sunlight breaking through the dense emerald canopy and illuminating drifting pollen and leaves, expressive character design with large detailed eyes and wind-swept hair, clean confident line art, rich cel shading blended with painterly gradients, hand-painted storybook background with incredible depth and atmosphere, rich jewel-tone colours, cinematic anime film composition, sense of wonder and quiet adventure, ultra detailed --ar 4:5 --niji 6 --style expressive",
    "description": "A magical forest anime scene with fireflies, ancient trees and a cloaked traveller for fantasy lovers. Ideal as a phone wallpaper, story cover or art page post. Midjourney Niji mode gives clean anime styling, and you can swap the cloak colour or add a companion animal inside the prompt.",
    "howTo": [
      "Paste the prompt into Midjourney with Niji mode.",
      "Use variations to improve the forest glow.",
      "Upscale for wallpaper quality."
    ],
    "tags": [
      "anime",
      "fantasy",
      "forest",
      "wallpaper",
      "midjourney"
    ],
    "image": "/images/prompts/fantasy-anime-forest-midjourney.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "watercolour-cartoon-portrait-chatgpt",
    "title": "Watercolour Cartoon Portrait Prompt for ChatGPT",
    "category": "anime-cartoon",
    "model": "ChatGPT",
    "prompt": "Turn my uploaded photo into a soft watercolour cartoon portrait while keeping my face, hairstyle, hair colour, smile and outfit colours clearly recognisable. Paint me with gentle flowing ink outlines in warm brown, never harsh or heavy, and fill the shapes with translucent watercolour washes in peach, mint green and sky blue that bleed softly into each other at the edges, with visible pigment pooling and delicate granulation for a genuine hand-painted feel. Add small hand-painted flowers, leaves and tiny buds decorating the corners of the portrait like a storybook frame, in soft coral, butter yellow and sage tones. The background is plain warm cream paper with a subtle visible paper texture and faint deckled edges, keeping all attention on the portrait. Give me a cheerful warm expression with rosy cheeks, sparkling friendly eyes with tiny white highlights, and soft shading under the chin and hair using layered transparent washes. Storybook illustration style, delicate varied brush strokes, light airy colour palette, centred vertical composition with comfortable breathing space around the head and shoulders, high quality hand-painted look. No harsh lines, no blur, no distorted features, no watermark, no text.",
    "description": "A gentle storybook watercolour portrait with ink outlines, pastel washes and floral corners on cream paper. Lovely for gifts, greeting cards and soft profile pictures. ChatGPT keeps your likeness while changing the medium, so a smiling, well-lit photo produces the sweetest hand-painted result.",
    "howTo": [
      "Upload your photo to ChatGPT.",
      "Paste the prompt and request paper texture.",
      "Ask for softer colours if it looks too bold."
    ],
    "tags": [
      "watercolour",
      "cartoon",
      "storybook",
      "portrait",
      "chatgpt"
    ],
    "image": "/images/prompts/watercolour-cartoon-portrait-chatgpt.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "clean-gradient-dp-gemini",
    "title": "Clean Gradient DP Profile Prompt for Gemini",
    "category": "dp-profile",
    "model": "Gemini",
    "prompt": "Use my uploaded photo and keep my face, identity, hairstyle, skin tone and smile completely unchanged, exactly as in the original photo, with no beautification that alters who I am. Create a clean premium profile picture with me wearing a smart navy blue button-up shirt with the top button open, sleeves neat, arms folded confidently across my chest, posture relaxed and assured. Place me against a smooth seamless gradient background blending deep teal on one side into soft violet on the other, with a subtle glowing circular halo of light directly behind my head to separate me from the backdrop. Professional studio lighting with a large soft key light, gentle fill to avoid harsh shadows, and bright catchlights sparkling in my eyes, natural realistic skin texture with visible pores and no plastic smoothing. Frame me in a centred head-and-shoulders composition with balanced space around my head and shoulders so the image crops perfectly into a circle for WhatsApp, Instagram and LinkedIn profile pictures. Sharp focus on the face, shallow depth of field, ultra realistic photograph, square image. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A clean gradient profile picture with studio lighting and a glowing circle backdrop, designed to look sharp inside circular crops. Perfect for WhatsApp, Instagram, LinkedIn and gaming profiles. Your face stays exactly the same while the background and outfit become polished and professional in one step.",
    "howTo": [
      "Upload a clear selfie in Gemini.",
      "Paste the prompt and ask for a square image.",
      "Crop from the centre for your DP."
    ],
    "tags": [
      "dp",
      "profile picture",
      "gradient",
      "studio",
      "gemini"
    ],
    "image": "/images/prompts/clean-gradient-dp-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "golden-ring-dp-nano-banana",
    "title": "Golden Ring Frame DP Prompt for Nano Banana",
    "category": "dp-profile",
    "model": "Nano Banana",
    "prompt": "Keep my face and identity from the uploaded photo exactly the same, preserving my real smile, hairstyle, skin tone and natural skin texture without any change. Place me inside an elegant glowing golden ring frame, like a premium circular portrait medallion, set against a deep dark charcoal background that makes the gold shine. I am wearing a tailored black blazer over a clean white top, modest and smart, with a confident relaxed pose, shoulders slightly angled and eyes looking directly into the camera with a warm assured expression. Soft cinematic rim light outlines my hair and shoulders in warm gold, while gentle frontal studio light keeps my face bright, even and sharply detailed. Tiny golden sparkles and soft bokeh particles float around the ring, adding a luxurious celebratory feel without distracting from my face. Compose the image perfectly centred with my head and shoulders inside the ring and comfortable margin around it, designed specifically for circular profile picture cropping on WhatsApp and Instagram. Premium studio portrait photography, ultra realistic, rich contrast, square format. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A premium dark profile picture with a glowing golden ring, sparkles and rim lighting for a bold, expensive look. It stands out in chat lists and comment sections on every platform. Nano Banana preserves your real face, and the centred ring design is made to fit circular DP crops perfectly.",
    "howTo": [
      "Add your selfie to Nano Banana.",
      "Paste the prompt and choose square size.",
      "Download and set as your profile picture."
    ],
    "tags": [
      "dp",
      "golden ring",
      "premium",
      "profile",
      "nano banana"
    ],
    "image": "/images/prompts/golden-ring-dp-nano-banana.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "nature-leaf-dp-gemini",
    "title": "Nature Leaf Frame DP Prompt for Gemini",
    "category": "dp-profile",
    "model": "Gemini",
    "prompt": "Take my uploaded photo and do not change my face, identity, hairstyle or skin tone in any way; keep my real features and natural smile exactly as they are. Create a fresh nature profile picture with me wearing a soft white modest outfit, standing among lush green leaves and small white flowers that gently frame the left and right edges of the image like a natural border. Golden morning sunlight filters through the leaves above, creating soft dappled patterns of light and shadow across my face and shoulders, with tiny dewdrops sparkling on the leaves around me. I have a peaceful relaxed smile, looking softly at the camera, hair moving very slightly in a gentle breeze. The background is a beautifully blurred garden in fresh green tones with creamy bokeh circles, giving a calm, pure and refreshing mood. Shot with an 85mm portrait lens look, shallow depth of field, natural realistic skin texture, sharp focus on my eyes, centred head-and-shoulders composition with space around my head for perfect circular profile cropping. Ultra realistic photograph, square image. No blur on the face, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A fresh garden profile picture framed by green leaves, white flowers and soft sunlight patterns. It gives a calm, natural feel that suits WhatsApp and Instagram DPs, especially in spring and summer. Your face remains unchanged while Gemini builds the leafy frame and gentle garden light around you.",
    "howTo": [
      "Upload a smiling selfie in Gemini.",
      "Paste the prompt and request square format.",
      "Pick the version with balanced leaf framing."
    ],
    "tags": [
      "dp",
      "nature",
      "leaves",
      "fresh",
      "gemini"
    ],
    "image": "/images/prompts/nature-leaf-dp-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "minimal-illustrated-dp-midjourney",
    "title": "Minimal Illustrated DP Prompt for Midjourney",
    "category": "dp-profile",
    "model": "Midjourney",
    "prompt": "minimal flat illustration avatar portrait of a cheerful young person with voluminous curly dark hair and warm brown skin, wearing a cosy mustard yellow sweater with simple ribbed collar detail, friendly gentle smile, rosy cheeks, simple dot-and-curve facial features with expressive eyebrows, small gold hoop earrings, built from clean geometric shapes and smooth vector forms with confident flat colour blocking in terracotta, mustard, sage green and cream, warm cream background with one large terracotta circle centred behind the head like a rising sun, small delicate leaf sprig and tiny sun motifs floating at the edges, centred head and shoulders composition designed for circular profile picture cropping, generous balanced negative space, modern editorial illustration style, subtle soft paper grain texture over the whole image, crisp clean edges, harmonious limited colour palette, calm joyful mood, soft rounded shoulders, gentle highlight shapes on the hair and sweater for subtle depth, small scattered dots and tiny stars balancing the corners, print ready quality, ultra clean vector art, perfectly centred symmetrical framing with the face as the clear focal point --ar 1:1 --v 6.1 --style raw",
    "description": "A modern flat illustration avatar with warm colours and simple geometric shapes for a friendly, artistic profile. Great for creators, writers and anyone who prefers illustration over a photo. Edit hair, skin tone and sweater colour in the prompt to make the character feel more like you.",
    "howTo": [
      "Paste the prompt into Midjourney.",
      "Adjust hair and clothing words to match you.",
      "Upscale and crop into a circle."
    ],
    "tags": [
      "dp",
      "illustration",
      "minimal",
      "avatar",
      "midjourney"
    ],
    "image": "/images/prompts/minimal-illustrated-dp-midjourney.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "business-headshot-dp-chatgpt",
    "title": "Business Headshot DP Prompt for ChatGPT",
    "category": "dp-profile",
    "model": "ChatGPT",
    "prompt": "Edit my uploaded photo into a professional business headshot while keeping my face, identity, hairstyle, skin tone and natural smile exactly the same, with no change to who I am. Dress me in a tailored charcoal grey suit jacket with a crisp white dress shirt, modest and corporate, the fabric showing realistic weave and natural folds at the shoulders. Place me against a plain light grey seamless studio background with a very subtle vignette, clean and distraction-free like a LinkedIn corporate portrait. Use soft even studio lighting from a large softbox, gentle shadows under the chin, bright catchlights in my eyes, and realistic skin texture with only minimal retouching so I still look like myself on a good day. My expression is confident and friendly, looking directly into the camera, shoulders angled slightly to one side with my head turned back toward the lens. Frame a centred head-and-shoulders composition with comfortable headroom above and space at the sides, so it crops perfectly into a circle for LinkedIn, WhatsApp and company profiles. Sharp focus, ultra realistic corporate photograph, square image. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A corporate headshot with a tailored suit, clean grey background and even studio lighting for LinkedIn, CVs and company profiles. It saves a studio visit while keeping your real face and smile. ChatGPT works best from a clear, front-facing photo taken in daylight without sunglasses or heavy filters.",
    "howTo": [
      "Upload your photo to ChatGPT.",
      "Paste the prompt and ask for square size.",
      "Use the result on LinkedIn or your CV."
    ],
    "tags": [
      "dp",
      "business",
      "headshot",
      "linkedin",
      "chatgpt"
    ],
    "image": "/images/prompts/business-headshot-dp-chatgpt.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "bridal-red-lehenga-gemini",
    "title": "Bridal Red Lehenga Portrait Prompt for Gemini",
    "category": "festival-wedding",
    "model": "Gemini",
    "prompt": "Use my uploaded photo and keep my face, identity, skin tone, hairstyle and natural smile completely unchanged, exactly like the original picture, with realistic skin texture and no beautifying filter. Dress me as an elegant bride in a rich deep red embroidered lehenga with intricate gold zari threadwork, a modest full-sleeve blouse, and a sheer red dupatta draped gracefully over my head and one shoulder, its embroidered border framing my face softly. Add traditional gold jewellery including a maang tikka, jhumka earrings, layered necklaces and red and gold bangles, soft bridal makeup with warm blush, defined eyes and a gentle red lipstick, plus detailed henna patterns covering my hands. I am standing gracefully in a decorated wedding hall with warm golden fairy lights, marigold garlands and red and white rose arrangements softly blurred behind me in creamy bokeh. One hand rests lightly on the lehenga skirt, posture poised, gentle happy smile looking at the camera. Soft directional lighting from the left, warm cinematic colour grading, 85mm portrait lens at f/1.8, shallow depth of field, ultra-detailed embroidery and fabric, sharp focus, 8K quality, vertical bridal photograph. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A classic bridal portrait in a red embroidered lehenga with gold jewellery, henna and warm wedding hall lights. Perfect for brides-to-be previewing their look, anniversary posts and wedding mood boards. Your face stays exactly as uploaded while Gemini creates the full bridal styling and celebration setting.",
    "howTo": [
      "Upload a clear smiling photo in Gemini.",
      "Paste the prompt and keep the jewellery details.",
      "Choose the result with the neatest henna hands."
    ],
    "tags": [
      "bridal",
      "lehenga",
      "wedding",
      "red",
      "gemini"
    ],
    "image": "/images/prompts/bridal-red-lehenga-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "mehndi-yellow-outfit-nano-banana",
    "title": "Mehndi Yellow Outfit Prompt for Nano Banana",
    "category": "festival-wedding",
    "model": "Nano Banana",
    "prompt": "Keep my face and identity from the uploaded photo exactly the same, with my real smile, natural skin texture, original hairstyle and unchanged facial features, no face swap and no heavy filter. Dress me in a bright yellow and green mehndi outfit with a modest embroidered kurti with full sleeves, a flowing layered skirt with a colourful printed border, and a light green dupatta draped over one shoulder. Add fresh flower jewellery made of marigolds and white jasmine, including earrings, a bracelet and a small floral tiara, plus intricate henna patterns on both hands. I am sitting gracefully on a decorated wooden swing with colourful drapes, marigold garlands, clay pots and hanging paper decorations softly blurred behind me. Joyful laughing expression, head tilted slightly, hands raised playfully to show the henna, natural makeup with a fresh festive glow. Bright soft daylight, vivid festive colours, gentle shadows, detailed embroidery and fabric weave, 85mm lens look at f/2.0, creamy background bokeh, ultra realistic, sharp focus, 8K quality, vertical celebration portrait. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A joyful mehndi look with yellow and green colours, marigold flower jewellery and a decorated swing. Ideal for mehndi functions, dholki nights and festive social posts. Nano Banana keeps your face natural while building the colourful setting, so a cheerful daylight selfie gives the brightest result.",
    "howTo": [
      "Add your selfie to Nano Banana.",
      "Paste the prompt and request vertical size.",
      "Regenerate if flower jewellery looks messy."
    ],
    "tags": [
      "mehndi",
      "yellow",
      "festival",
      "wedding",
      "nano banana"
    ],
    "image": "/images/prompts/mehndi-yellow-outfit-nano-banana.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "eid-white-kurta-gemini",
    "title": "Eid White Kurta Portrait Prompt for Gemini",
    "category": "festival-wedding",
    "model": "Gemini",
    "prompt": "Take my uploaded photo and do not change my face, identity, hairstyle or skin tone at all, keeping my real features, natural skin texture and original smile exactly as they are. Dress me in an elegant white embroidered kurta with fine tone-on-tone threadwork along the collar and cuffs, a tailored beige waistcoat with subtle woven texture and classic buttons, and clean white trousers. I am standing in a bright open courtyard with graceful Islamic arches, hanging brass lanterns and potted green plants softly blurred behind me, a small carved wooden table beside me holding a plate of dates and traditional sweets. Warm welcoming smile looking directly at the camera, relaxed confident posture with hands gently clasped, neatly groomed hair and beard exactly as in my photo. Soft morning sunlight from the side, clean festive atmosphere, gentle soft shadows, detailed embroidery and fabric texture, warm natural colour grading, 85mm portrait lens at f/2.0, shallow depth of field, ultra realistic skin texture, sharp focus, 8K quality, vertical Eid greeting photograph. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "An elegant Eid portrait in a white kurta and waistcoat with arches, lanterns and morning light, ready to send as a greeting. It suits Eid cards, family group posts and festive profile pictures. Your face remains unchanged while Gemini creates the respectful, bright celebration setting around you.",
    "howTo": [
      "Upload a clear photo in Gemini.",
      "Paste the prompt exactly as written.",
      "Add your Eid greeting text afterwards."
    ],
    "tags": [
      "eid",
      "kurta",
      "festival",
      "greeting",
      "gemini"
    ],
    "image": "/images/prompts/eid-white-kurta-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "diwali-lamps-festival-midjourney",
    "title": "Diwali Lamps Festival Prompt for Midjourney",
    "category": "festival-wedding",
    "model": "Midjourney",
    "prompt": "photorealistic portrait of a smiling young woman in a deep purple silk saree with a rich gold zari border and a modest full-sleeve blouse, the silk fabric showing fine woven texture and a soft natural sheen, holding a polished brass plate with five lit clay diyas, their small flames glowing warmly, standing at a beautifully decorated home entrance with carved wooden doors with marigold garlands, hanging lanterns and a colourful rangoli pattern at her feet, warm lamp glow lighting one side of her face, gentle evening blue sky, sparkling golden bokeh lights and softly blurred festive decorations behind her, traditional gold jhumka earrings and bangles, natural festive makeup, henna patterns on her hands, graceful posture, joyful expression looking at the camera, realistic skin texture, detailed jewellery and embroidery, cinematic festive photography, warm colour grading, 85mm lens, shallow depth of field, ultra-detailed, sharp focus, 8K quality, vertical composition, no blur, no distorted hands, no extra fingers, no watermark, no text --ar 4:5 --v 6.1 --style raw",
    "description": "A glowing Diwali portrait with clay diyas, marigold garlands and rangoli colours for festive greetings and posts. The warm lamp light against the blue evening sky creates a beautiful celebration mood. Midjourney creates an original person, and you can change saree colour or decorations inside the prompt.",
    "howTo": [
      "Paste the prompt into Midjourney.",
      "Vary the best result for cleaner diyas.",
      "Upscale before using as a greeting image."
    ],
    "tags": [
      "diwali",
      "festival",
      "diyas",
      "saree",
      "midjourney"
    ],
    "image": "/images/prompts/diwali-lamps-festival-midjourney.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "wedding-guest-pastel-chatgpt",
    "title": "Wedding Guest Pastel Look Prompt for ChatGPT",
    "category": "festival-wedding",
    "model": "ChatGPT",
    "prompt": "Edit my uploaded photo into an elegant wedding guest portrait, keeping my face, identity, hairstyle, skin tone and smile exactly the same, with natural realistic skin texture and no face change at all. Dress me in a pastel mint embroidered long dress with modest full sleeves, delicate silver threadwork and sequin detailing across the bodice, and a soft matching dupatta draped over one arm. Add delicate silver drop earrings, a slim bracelet and a small elegant clutch bag held gently in both hands. I am standing beside a floral wedding arch decorated with white and blush roses, green foliage and warm fairy lights glowing softly in the evening background, with blurred guests and draped fabric far behind me in creamy bokeh. Graceful upright posture, gentle confident smile, soft glam makeup with rosy blush and natural lipstick, hair styled exactly as in my original photo. Warm evening lighting from the fairy lights, soft shadows, romantic pastel colour grading, detailed embroidery and fabric texture, 85mm lens look at f/1.8, shallow depth of field, ultra realistic, sharp focus, 8K quality, vertical celebration photograph. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A pastel wedding guest look beside a floral arch with fairy lights, perfect for reception posts and outfit inspiration. The mint dress and soft makeup keep the mood elegant and modest. ChatGPT preserves your real face while changing the outfit and venue, so start with a sharp, smiling photo.",
    "howTo": [
      "Upload your photo to ChatGPT.",
      "Paste the prompt and ask for vertical size.",
      "Request softer makeup if it looks heavy."
    ],
    "tags": [
      "wedding guest",
      "pastel",
      "reception",
      "festive",
      "chatgpt"
    ],
    "image": "/images/prompts/wedding-guest-pastel-chatgpt.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "kids-superhero-cape-gemini",
    "title": "Kids Superhero Cape Photo Prompt for Gemini",
    "category": "kids-family",
    "model": "Gemini",
    "prompt": "Use my uploaded photo of my child and keep the face, identity, hairstyle and happy expression completely unchanged, exactly like the original picture, with natural skin texture and no face change at all. Dress my child in a cheerful blue superhero costume with a modest full-coverage design, a flowing bright red cape gently lifted by a soft breeze, a plain golden star emblem on the chest, and comfortable red shoes. My child is standing proudly with hands on hips in a heroic pose in a sunny green park, colourful balloons, leafy trees and a soft blue sky with white clouds blurred behind in gentle bokeh. Big confident smile, eyes looking slightly upward like a brave hero, natural hair moving softly in the breeze. Bright warm daylight, soft shadows on the grass, vivid cheerful colours, detailed costume fabric and cape folds, wholesome family photo style, 50mm lens look at f/2.8, sharp focus on my child, ultra realistic, 8K quality, vertical composition. No blur, no distorted hands, no extra fingers, no watermark, no text, no scary elements.",
    "description": "A wholesome superhero photo for kids with a red cape, sunny park and balloons, perfect for birthdays and fun family posts. The child face and smile stay exactly as uploaded. Use a clear daytime photo of your child, and Gemini will add the costume and cheerful park setting safely.",
    "howTo": [
      "Upload a clear photo of your child in Gemini.",
      "Paste the prompt and keep the wholesome wording.",
      "Download the happiest, sharpest result."
    ],
    "tags": [
      "kids",
      "superhero",
      "birthday",
      "family",
      "gemini"
    ],
    "image": "/images/prompts/kids-superhero-cape-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "family-picnic-park-nano-banana",
    "title": "Family Picnic in Park Prompt for Nano Banana",
    "category": "kids-family",
    "model": "Nano Banana",
    "prompt": "Keep every person in my uploaded family photo exactly the same, the same faces, hairstyles, skin tones and smiles, with natural realistic skin texture and no face changes for anyone. Seat us together on a large woven picnic blanket in a lush green park, with a spread of sandwiches, fresh fruit, juice boxes, cookies and a small cake arranged neatly in front of us, plus a wicker picnic basket beside the blanket. We are wearing coordinated casual outfits in soft blue and white, modest and comfortable, while the children play nearby with a colourful ball. Big shady trees, green grass, flowers and warm afternoon sunlight surround us, with a softly blurred park path and distant trees in the background bokeh. Happy candid laughter, everyone looking relaxed and joyful, some looking at the camera and others laughing together naturally. Bright natural colours, gentle golden sunlight filtering through leaves, soft shadows, photorealistic detail in faces, food and fabric, 35mm lens look at f/4, deep enough focus to keep the whole family sharp, ultra realistic, 8K quality, vertical family photograph. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A warm family picnic scene with coordinated outfits, shady trees and afternoon sunlight for a joyful group photo. Great for family albums, greeting cards and social posts. Nano Banana keeps every face unchanged, so upload a photo where all family members are clearly visible and looking towards the camera.",
    "howTo": [
      "Add your family photo to Nano Banana.",
      "Paste the prompt and choose vertical framing.",
      "Regenerate if any face changes."
    ],
    "tags": [
      "family",
      "picnic",
      "park",
      "kids",
      "nano banana"
    ],
    "image": "/images/prompts/family-picnic-park-nano-banana.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "baby-first-birthday-gemini",
    "title": "Baby First Birthday Photo Prompt for Gemini",
    "category": "kids-family",
    "model": "Gemini",
    "prompt": "Use my uploaded baby photo and keep the baby face, identity, hairstyle and sweet expression completely unchanged, exactly like the original picture, with soft natural baby skin texture and no face change at all. Seat my baby safely on a soft cream rug in a pastel first birthday setup, with a small white frosted cake on a wooden stand beside the baby, gold and blush balloons clustered behind, a wooden number one sign, paper garlands and gentle warm fairy lights glowing softly in the background bokeh. My baby is wearing a cute cream and gold birthday outfit with soft comfortable fabric, tiny matching shoes and a small party hat sitting gently on the head. One little hand reaching curiously toward the cake, joyful curious smile, bright eyes looking at the camera. Soft window light from the side, warm pastel colour grading, shallow depth of field with creamy blurred balloons behind, detailed fabric and cake frosting texture, 85mm portrait lens at f/1.8, ultra realistic, sharp focus on the baby, 8K quality, vertical birthday photograph. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A sweet first birthday setup with pastel balloons, a small cake and fairy lights for a keepsake family photo. The baby face and expression stay exactly as uploaded. Use a clear, well-lit baby photo and Gemini will build the gentle celebration scene around your little one.",
    "howTo": [
      "Upload a clear baby photo in Gemini.",
      "Paste the prompt exactly as written.",
      "Pick the result with the naturalest smile."
    ],
    "tags": [
      "baby",
      "first birthday",
      "family",
      "pastel",
      "gemini"
    ],
    "image": "/images/prompts/baby-first-birthday-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "kids-astronaut-space-midjourney",
    "title": "Kids Astronaut Space Prompt for Midjourney",
    "category": "kids-family",
    "model": "Midjourney",
    "prompt": "photorealistic portrait of a happy young child wearing a white astronaut suit with padded fabric texture, colourful mission patches, a clear round helmet visor showing a joyful amazed expression, and chunky white gloves, floating weightlessly inside a bright friendly space station with large round windows revealing blue Earth, white clouds and tiny stars outside, holding a small red toy rocket in one hand, colourful control panels, soft glowing buttons and padded white walls around, a small plush planet toy floating beside the child, tiny colourful flags and stickers on the station wall, reflections of the window light dancing on the helmet glass, gentle blue ambient light mixed with warm sunlight streaming through the window, realistic skin texture visible through the visor, detailed suit stitching, straps and backpack, cinematic family friendly photography, sense of wonder and adventure, sharp focus on the child, softly blurred station interior behind, ultra-detailed, 8K quality, vertical composition, wholesome and safe mood, no blur, no distorted hands, no extra fingers, no watermark, no text, no scary elements --ar 4:5 --v 6.1 --style raw",
    "description": "A joyful astronaut adventure for kids inside a bright space station with Earth visible through round windows. Perfect for birthday themes, school projects and fun posters. Midjourney creates an original child character, and you can adjust age, suit colour or props directly within the prompt text.",
    "howTo": [
      "Paste the prompt into Midjourney.",
      "Use variations for a clearer visor reflection.",
      "Upscale before printing as a poster."
    ],
    "tags": [
      "kids",
      "astronaut",
      "space",
      "adventure",
      "midjourney"
    ],
    "image": "/images/prompts/kids-astronaut-space-midjourney.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "grandparents-garden-family-chatgpt",
    "title": "Grandparents Garden Family Prompt for ChatGPT",
    "category": "kids-family",
    "model": "ChatGPT",
    "prompt": "Edit our uploaded family photo into a warm garden scene, keeping every face, identity, hairstyle and smile exactly the same, with natural realistic skin texture and no face changes for anyone. Seat the grandparents comfortably in cushioned chairs in the centre, with children and parents gathered closely around them, some standing behind the chairs and the youngest children sitting on a rug in front. We are wearing soft festive outfits in cream, maroon and gold, modest and elegant, with detailed embroidery and rich fabric textures. Flowering plants, green hedges and warm string lights fill the garden behind us in soft evening bokeh, and a small side table nearby holds a teapot, cups and a plate of sweets. Golden evening light falling gently across the group, genuine laughter and warm expressions, everyone close together like a treasured family portrait. Rich warm colour grading, soft shadows, photorealistic detail in faces, clothing and garden foliage, 35mm lens look at f/4 keeping the whole family in focus, ultra realistic, sharp focus, 8K quality, vertical family portrait. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A heartwarming multi-generation family portrait in a garden with string lights and evening warmth. Ideal for Eid, Diwali, anniversaries and framed family gifts. ChatGPT keeps all faces unchanged, so upload a photo where grandparents and children are clearly visible for the most faithful result.",
    "howTo": [
      "Upload your family photo to ChatGPT.",
      "Paste the prompt and request vertical size.",
      "Regenerate if anyone is missing or changed."
    ],
    "tags": [
      "family",
      "grandparents",
      "garden",
      "portrait",
      "chatgpt"
    ],
    "image": "/images/prompts/grandparents-garden-family-chatgpt.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "pixar-style-character-gemini",
    "title": "Pixar Style 3D Character Prompt for Gemini",
    "category": "3d-pixar",
    "model": "Gemini",
    "prompt": "Transform my uploaded photo into a high quality 3D animated movie character while keeping my hairstyle, hair colour, eye colour, face shape, smile and outfit colours clearly recognisable, so the character still looks like me in animated form. Render me with smooth stylised skin, gentle subsurface scattering on the cheeks and ears, big expressive eyes with detailed glossy irises, soft rounded facial features, a friendly natural smile and individually sculpted hair strands with soft highlights. Dress me in a teal hoodie with visible fabric stitching, a front pocket and drawstrings, paired with dark blue jeans and clean casual sneakers. Place me standing relaxed in a cosy animated bedroom with warm glowing lamp light, colourful posters on the wall, a wooden bookshelf filled with books, a soft rug and a window with gentle evening light behind me. Add soft cinematic shadows, warm colour grading, detailed textures on clothing and furniture, shallow depth of field and octane render quality. Charming family film style, vertical composition, ultra detailed 3D render. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A charming 3D animated character version of you with expressive eyes, smooth rendering and a cosy bedroom scene. Fun for profile pictures, stickers and social posts. Gemini keeps your hairstyle, smile and outfit colours recognisable, so a clear front-facing selfie gives the closest animated likeness.",
    "howTo": [
      "Upload a front-facing selfie in Gemini.",
      "Paste the prompt and mention keeping your hairstyle.",
      "Save the version that resembles you most."
    ],
    "tags": [
      "3d",
      "pixar style",
      "animated",
      "character",
      "gemini"
    ],
    "image": "/images/prompts/pixar-style-character-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "3d-couple-animation-nano-banana",
    "title": "3D Animated Couple Prompt for Nano Banana",
    "category": "3d-pixar",
    "model": "Nano Banana",
    "prompt": "Turn our uploaded couple photo into a sweet 3D animated movie scene while keeping both hairstyles, hair colours, smiles, face shapes and outfit colours clearly recognisable, so we still look like ourselves as animated characters. Render us as stylised 3D characters with smooth skin, soft subsurface scattering, big expressive eyes with glossy detailed irises, rounded gentle features and individually sculpted hair strands with natural highlights. Dress us in matching cream and terracotta outfits with detailed fabric stitching and soft folds, standing close together holding hands with happy relaxed expressions. Place us in a colourful animated park with round stylised trees, a small sparkling pond with cute ducks, a curved walking path, soft grass, flowers and a pastel sunset sky with pink and golden clouds behind us. Add soft cinematic lighting, warm romantic colour grading, detailed textures, gentle shadows, shallow depth of field and octane render quality. Cheerful family film style, vertical composition, ultra detailed 3D render. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A sweet 3D animated couple scene in a pastel park at sunset, holding hands beside a pond with ducks. Perfect for anniversary posts, invitation art and cute profile pictures. Nano Banana keeps both hairstyles and smiles recognisable, so use a clear photo of the two of you together.",
    "howTo": [
      "Add your couple photo to Nano Banana.",
      "Paste the prompt and choose vertical size.",
      "Download the cutest matching version."
    ],
    "tags": [
      "3d",
      "couple",
      "animated",
      "cute",
      "nano banana"
    ],
    "image": "/images/prompts/3d-couple-animation-nano-banana.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "3d-kid-adventure-gemini",
    "title": "3D Kid Adventure Character Prompt for Gemini",
    "category": "3d-pixar",
    "model": "Gemini",
    "prompt": "Transform my uploaded child photo into an adorable 3D animated movie character while keeping the hairstyle, hair colour, smile, face shape and outfit colours clearly recognisable, so the character still looks like my child in animated form. Render my child with smooth stylised skin, soft subsurface scattering, big sparkling expressive eyes with glossy detailed irises, round cheerful cheeks and individually sculpted hair strands. Dress my child in a bright yellow raincoat with visible buttons and fabric texture, red rain boots and comfortable trousers, splashing happily with both feet in a shallow puddle with tiny water droplets in the air. Place the scene on a colourful animated street with round cute houses, a soft rainbow, fluffy clouds, green trees and warm sunlight after rain behind. Add a joyful laughing expression, soft cinematic lighting, vibrant colour grading, detailed textures, gentle shadows and octane render quality. Wholesome family film style, vertical composition, ultra detailed 3D render. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "An adorable 3D animated kid in a yellow raincoat splashing in puddles under a rainbow. Lovely for birthday cards, family posts and cute wallpapers. Gemini keeps your child hairstyle and smile recognisable in animated form, so start with a clear, happy photo in good light.",
    "howTo": [
      "Upload a clear child photo in Gemini.",
      "Paste the prompt exactly as written.",
      "Pick the most joyful expression."
    ],
    "tags": [
      "3d",
      "kids",
      "animated",
      "rainbow",
      "gemini"
    ],
    "image": "/images/prompts/3d-kid-adventure-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "3d-cute-robot-friend-midjourney",
    "title": "Cute 3D Robot Friend Prompt for Midjourney",
    "category": "3d-pixar",
    "model": "Midjourney",
    "prompt": "adorable 3D animated render of a small round white robot with big glowing blue eyes, smooth glossy shell, soft rounded body, tiny arms waving hello and a friendly smiling face display, standing in a cosy futuristic bedroom with warm golden lamp light, plush toys on a soft bed, a wooden bookshelf filled with colourful books, a round rug, small plants and a large window showing a deep blue night sky with twinkling stars and a crescent moon, gentle reflections on the robot surface, soft subsurface scattering, detailed textures on fabric, wood and metal, soft cinematic lighting, warm and cool colour contrast, shallow depth of field, charming family animation film style, vibrant colours, centred composition, joyful storytelling mood, ultra detailed octane render quality, clean stylised character design, expressive pose, polished Pixar inspired 3D illustration, soft glowing accents, rounded futuristic furniture, gentle storytelling warmth, premium animated feature quality, no blur, no distorted hands, no extra fingers, no watermark, no text --ar 4:5 --v 6.1 --style raw",
    "description": "A cute round robot waving hello in a cosy futuristic bedroom, rendered like a family animation film. Great for kids content, stickers, wallpapers and tech page posts. Change the robot colour, room theme or expression inside the prompt to create your own little character series.",
    "howTo": [
      "Paste the prompt into Midjourney.",
      "Vary the result for cuter expressions.",
      "Upscale for wallpaper use."
    ],
    "tags": [
      "3d",
      "robot",
      "cute",
      "animated",
      "midjourney"
    ],
    "image": "/images/prompts/3d-cute-robot-friend-midjourney.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "3d-family-portrait-chatgpt",
    "title": "3D Animated Family Portrait Prompt for ChatGPT",
    "category": "3d-pixar",
    "model": "ChatGPT",
    "prompt": "Turn our uploaded family photo into a warm 3D animated movie portrait while keeping every family member hairstyle, hair colour, smile, face shape and outfit colour clearly recognisable, so we all still look like ourselves as animated characters. Render us as stylised 3D characters with smooth skin, soft subsurface scattering, big expressive eyes with glossy detailed irises, gentle rounded features and individually sculpted hair strands with natural highlights. Seat us together closely on a cosy comfortable sofa with relaxed happy expressions, wearing our original outfit colours with detailed fabric stitching, folds and textures. Place us in a bright animated living room with green indoor plants, framed pictures on the wall, a wooden bookshelf, soft cushions, a warm rug and golden window light streaming in from the side, with a small cute dog sitting beside us on the floor. Add soft cinematic shadows, warm colour grading, shallow depth of field and octane render quality. Heartwarming family film style, vertical composition, ultra detailed 3D render. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A warm 3D animated family portrait on a cosy sofa with plants, window light and a small dog. Perfect for greeting cards, framed gifts and fun family posts. ChatGPT keeps hairstyles, smiles and outfit colours recognisable, so upload a clear group photo where everyone faces the camera.",
    "howTo": [
      "Upload your family photo to ChatGPT.",
      "Paste the prompt and ask for vertical size.",
      "Regenerate if anyone looks missing."
    ],
    "tags": [
      "3d",
      "family",
      "animated",
      "portrait",
      "chatgpt"
    ],
    "image": "/images/prompts/3d-family-portrait-chatgpt.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "black-suit-attitude-gemini",
    "title": "Black Suit Attitude Portrait Prompt for Gemini",
    "category": "attitude-boys",
    "model": "Gemini",
    "prompt": "Use my uploaded photo and keep my face, identity, facial features, skin tone, hairstyle, hairline and beard exactly unchanged, with no beautification that changes who I am. Dress me in a sharp tailored black three-piece suit with a crisp white shirt, dark tie, fitted waistcoat, polished black formal shoes and a subtle pocket square, with detailed wool fabric texture, clean stitching and natural folds. Show me standing confidently in a luxury hotel lobby with tall marble pillars, warm golden chandelier light, polished reflective flooring and elegant blurred background depth behind me. Pose me with straight posture, one hand adjusting my shirt cuff, the other relaxed by my side, serious confident expression looking slightly away from the camera with a strong attitude. Add dramatic soft lighting sculpting the face, realistic skin texture with visible pores, detailed beard strands, cinematic warm colour grading, shallow depth of field and an 85mm portrait lens look at f/1.8. Ultra realistic, vertical attitude portrait, high resolution. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A sharp black suit portrait in a luxury lobby with chandelier light and a confident attitude pose. Perfect for profile pictures, business pages and stylish social posts. Your face, hairstyle and beard stay exactly the same while Gemini adds the suit, setting and dramatic lighting.",
    "howTo": [
      "Upload a clear photo in Gemini.",
      "Paste the prompt and keep the suit details.",
      "Choose the sharpest, most confident result."
    ],
    "tags": [
      "attitude",
      "black suit",
      "boys",
      "luxury",
      "gemini"
    ],
    "image": "/images/prompts/black-suit-attitude-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "sports-car-street-style-nano-banana",
    "title": "Sports Car Street Style Prompt for Nano Banana",
    "category": "attitude-boys",
    "model": "Nano Banana",
    "prompt": "Keep my face, identity, facial features, skin tone, hairstyle, hairline and beard from the uploaded photo exactly the same, with no change to who I am. Show me leaning casually against a glossy black sports car on a city street at dusk, wearing a fitted black jacket with detailed zipper and fabric texture, a plain white t-shirt, dark slim jeans and clean white sneakers. Pose me with arms folded across my chest, one shoulder resting against the car, relaxed confident smirk looking directly at the camera with a bold street style attitude. Add glowing city lights, neon sign reflections dancing across the polished car body, wet pavement reflections, blurred buildings and traffic lights creating deep background bokeh behind me. Use cinematic evening lighting with warm highlights and cool blue shadows, realistic skin texture, detailed beard strands, sharp clothing folds, glossy car paint reflections and a 50mm lens look at f/2.0. Ultra realistic, vertical street style portrait, high resolution. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A street style attitude photo leaning on a black sports car with city lights and neon reflections at dusk. Great for Instagram posts, reels covers and bold profile pictures. Nano Banana preserves your real face and beard while building the car and city scene around you.",
    "howTo": [
      "Add your selfie to Nano Banana.",
      "Paste the prompt and request vertical framing.",
      "Regenerate if the car shape looks distorted."
    ],
    "tags": [
      "attitude",
      "sports car",
      "street style",
      "boys",
      "nano banana"
    ],
    "image": "/images/prompts/sports-car-street-style-nano-banana.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "gym-fitness-attitude-gemini",
    "title": "Gym Fitness Attitude Prompt for Gemini",
    "category": "attitude-boys",
    "model": "Gemini",
    "prompt": "Take my uploaded photo and do not change my face, identity, facial features, skin tone, hairstyle, hairline or beard in any way. Place me inside a modern premium gym wearing a fitted dark grey training t-shirt with breathable fabric texture and black joggers with clean athletic shoes, holding heavy dumbbells down at my sides with visible grip and natural arm tension. Pose me standing tall with strong posture, focused determined expression looking slightly past the camera, jaw set with quiet confidence and a subtle sweat sheen on the skin for realism. Add chalk dust floating in dramatic shafts of window light, weight racks, benches and large mirrors blurred into deep background depth behind me, with dark moody gym tones and warm rim light outlining the shoulders and arms. Use dramatic side lighting, detailed muscle definition without exaggeration, realistic skin texture and pores, detailed beard strands, cinematic colour grading and a 50mm lens look at f/2.0. Ultra realistic, vertical fitness attitude portrait, high resolution. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A focused gym portrait with dumbbells, window light and a determined attitude for fitness pages and motivation posts. The look stays realistic rather than exaggerated, keeping your real face and beard unchanged. Use a clear photo and Gemini will build the modern gym atmosphere around you.",
    "howTo": [
      "Upload a clear photo in Gemini.",
      "Paste the prompt exactly as written.",
      "Pick the version with natural arms and hands."
    ],
    "tags": [
      "gym",
      "fitness",
      "attitude",
      "boys",
      "gemini"
    ],
    "image": "/images/prompts/gym-fitness-attitude-gemini.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "biker-highway-attitude-midjourney",
    "title": "Biker Highway Attitude Prompt for Midjourney",
    "category": "attitude-boys",
    "model": "Midjourney",
    "prompt": "photorealistic cinematic portrait of a confident young man with styled dark hair and a neatly trimmed beard wearing a black leather biker jacket with detailed grain texture, zippers and stitching, dark t-shirt, fitted jeans, sturdy boots and stylish sunglasses, sitting relaxed on a classic cruiser motorcycle with chrome details and a matte black helmet resting on the fuel tank, parked on an empty desert highway at golden hour, long straight road stretching into the distance, dramatic orange and pink sky, distant red rock mesas, warm dust in the air, gentle wind moving his jacket, strong attitude expression looking toward the horizon, golden rim lighting on skin and leather, realistic skin texture, detailed beard strands, deep background depth with soft bokeh, cinematic road trip mood, rich warm colour grading, shot on Canon EOS R5, 85mm lens, f/1.8, ultra detailed, high resolution, bold confident presence, timeless highway freedom, no blur, no distorted hands, no extra fingers, no watermark, no text --ar 4:5 --v 6.1 --style raw",
    "description": "A cinematic biker portrait on a desert highway at golden hour with a classic cruiser motorcycle and dramatic sky. Ideal for attitude posts, wallpapers and road trip pages. Midjourney creates an original rider, and you can change jacket, bike colour or landscape inside the prompt.",
    "howTo": [
      "Paste the prompt into Midjourney.",
      "Vary the best result for a cleaner bike.",
      "Upscale before using as wallpaper."
    ],
    "tags": [
      "biker",
      "motorcycle",
      "attitude",
      "highway",
      "midjourney"
    ],
    "image": "/images/prompts/biker-highway-attitude-midjourney.webp",
    "date": "2026-12-22"
  },
  {
    "slug": "royal-king-throne-chatgpt",
    "title": "Royal King Throne Attitude Prompt for ChatGPT",
    "category": "attitude-boys",
    "model": "ChatGPT",
    "prompt": "Edit my uploaded photo into a royal king portrait while keeping my face, identity, facial features, skin tone, hairstyle, hairline and beard exactly the same, with no change to who I am. Seat me confidently on an ornate golden throne with carved details, deep red velvet cushioning and tall majestic backrest inside a grand palace hall. Dress me in a deep navy royal sherwani with intricate gold embroidery along the collar, chest and cuffs, detailed fabric texture, elegant buttons and a jewelled brooch, paired with formal traditional footwear. Pose me sitting upright with royal posture, one arm resting powerfully on the throne armrest, the other relaxed on my knee, calm powerful expression looking directly at the camera. Add tall marble pillars, a rich red carpet, warm chandelier light, soft golden glow and blurred palace depth behind me. Use dramatic soft lighting, realistic skin texture, detailed beard strands, cinematic warm colour grading, shallow depth of field and an 85mm lens look at f/1.8. Ultra realistic, vertical majestic portrait, high resolution. No blur, no distorted hands, no extra fingers, no watermark, no text.",
    "description": "A majestic king portrait on a golden throne with a navy sherwani, palace pillars and chandelier light. Perfect for attitude posts, birthday edits and royal profile pictures. ChatGPT keeps your face, hairstyle and beard unchanged while creating the grand palace setting and royal outfit.",
    "howTo": [
      "Upload your photo to ChatGPT.",
      "Paste the prompt and ask for vertical size.",
      "Request richer gold detail if needed."
    ],
    "tags": [
      "king",
      "royal",
      "attitude",
      "throne",
      "chatgpt"
    ],
    "image": "/images/prompts/royal-king-throne-chatgpt.webp",
    "date": "2026-12-22"
  }
];
