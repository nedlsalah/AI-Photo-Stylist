import { Prompt } from './types';

const PROMPT_PREFIX = "Strictly make the outcome an exact copy of the reference photo with 100% accuracy in facial detail, features, and expression. The generated image must be an ultra-realistic, 8K resolution, 1:1 square format photograph. The style is as follows: ";

export const PROMPTS: Prompt[] = [
  {
    id: 1,
    title: 'Fashion Portrait (Brown Monochrome)',
    prompt: `${PROMPT_PREFIX}Generate a fashion portrait of a man sitting confidently on a modern red chair against a solid brown background. He wears a brown checkered blazer with matching trousers, a plain white t-shirt, white sneakers, and a smartwatch. Soft warm lighting enhances the monochromatic brown aesthetic. Ensure balanced proportions of body and head. Mood: classy, stylish, modern fashion photography.`
  },
  {
    id: 2,
    title: 'Cinematic Low-Angle Portrait',
    prompt: `${PROMPT_PREFIX}Lighting should be stark, cinematic, and high-contrast. Captured from a slightly low, upward-facing angle to emphasize the jawline and neck. Subject wears a black coat over a white shirt, set against a deep crimson red background. Mood: dominant, sculptural elegance.`
  },
  {
    id: 3,
    title: 'Stylish Bathroom Selfie',
    prompt: `${PROMPT_PREFIX}Potret realistis seorang pria muda berdiri di kamar mandi modern bergaya minimalis, mengenakan setelan jas formal warna abu-abu gelap, kemeja putih, dan dasi hitam ramping. Pria tersebut memegang ponsel dengan tangan kanan sambil mengambil selfie di cermin, tangan kiri dimasukkan ke saku celana. Latar belakang berupa dinding keramik abu-abu mengkilap, wastafel putih di depan, pintu kaca buram, toilet modern di sisi kanan. Pencahayaan soft putih dari lampu langit-langit.`
  },
  {
    id: 4,
    title: 'Modern Elevator (Black Outfit)',
    prompt: `${PROMPT_PREFIX}Edit the photo to be standing casually in a modern style elevator with reflective metal walls. He is wearing an all black outfit: a black suit and trousers, wearing sunglasses and holding a cup of take-away coffee. Elegant and edgy style with a mysterious feel. The dim lighting from the neon lights on the ceiling creates subtle shadows.`
  },
  {
    id: 5,
    title: 'Black & White Studio Portrait',
    prompt: `${PROMPT_PREFIX}Create a black-and-white studio photo, featuring a young man sitting casually on a metal folding chair with his legs crossed. He is wearing a denim jacket, a dark t-shirt, straight-cut jeans, and black boots. The lighting is soft and minimal, producing sharp shadows and a moody atmosphere. His pose is relaxed, slightly leaning with one hand on the chair's backrest, his face turned to the side. The background is plain, with a simple and modern aesthetic.`
  },
  {
    id: 6,
    title: 'Studio Headshot (LinkedIn Style)',
    prompt: `${PROMPT_PREFIX}Create a professional studio style headshot of the uploaded face. The background should be solid black with a studio look. The person should wear a black formal blazer. Pose them in a natural, professional posture that’s suitable for a LinkedIn profile picture. Render the image in 8K, DSLR quality.`
  },
  {
    id: 7,
    title: 'Parisian Café Scene',
    prompt: `${PROMPT_PREFIX}A cinematic photo of the subject sitting at a Parisian-style outdoor café. Outfit: black-and-cream zigzag patterned open shirt over a black t-shirt, white slim trousers, grey Nike sneakers. Accessories: silver chain necklace, wristwatch. On the table: espresso on marble café table. Background: warm urban streets, blurred cozy café chairs, golden sunlight. Mood: stylish, photorealistic.`
  },
  {
    id: 8,
    title: 'Modern Architectural Portrait',
    prompt: `${PROMPT_PREFIX}A stylish young man posing indoors under a modern glass ceiling structure with exposed white beams and natural daylight. He is wearing dark sunglasses, a light beige overshirt with large chest pockets over a black t-shirt, and black trousers. He leans casually against a railing, exuding confidence and a relaxed urban aesthetic. The background includes concrete walls, a large wooden spherical structure, and architectural details with a futuristic, contemporary design.`
  },
  {
    id: 9,
    title: 'Beach Café Vibe',
    prompt: `${PROMPT_PREFIX}A realistic cinematic photo of the uploaded person sitting at a stylish outdoor café near the beach, palm trees in the background, reflections on large glass windows, relaxed modern vibe. The person is wearing casual stylish clothes (dark sweater or t-shirt, jeans, sunglasses), sitting comfortably on a chair holding a refreshing drink with mint and ice. Natural daylight, aesthetic cine tones, high quality, professional lifestyle photography, beach café ambiance.`
  },
  {
    id: 10,
    title: 'Stylish Café Portrait',
    prompt: `${PROMPT_PREFIX}Ultra-realistic 4K photo of a man. He sits stylishly on a clear chair, one leg crossed, wearing black sunglasses, a soft pink shirt, white formal trousers, and brown loafers. Confident and relaxed pose with one hand on the table and one on the armrest. In front is a modern table with white glassware and designer cutlery. Background: outdoor café with geometric tiles, a decorated tree with silver ornaments, soft sunlight filtering through greenery, blurred people in background. Camera slightly low and farther away to show both shoes, outfit, chair, and surroundings clearly.`
  },
  {
    id: 11,
    title: 'Dreamy Floral Portrait',
    prompt: `${PROMPT_PREFIX}Create a softly lit portrait of the uploaded person standing indoors near a window with warm sunlight streaming through. Use a cinematic, golden-hour lighting style that highlights the face and hair with natural glow and soft shadows. The person should be wearing a loose, casual white shirt. The mood should feel calm, dreamy, and natural, with soft depth of field and a warm, intimate atmosphere.`
  }
];