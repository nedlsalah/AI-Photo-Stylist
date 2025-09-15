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
    title: '35mm Film Editorial (Yellow Flowers I)',
    prompt: `${PROMPT_PREFIX}A 35mm film-style editorial photograph of the subject standing outdoors next to a wall of blooming yellow flowers. He wears a loose blue denim shirt with a camera strap around his neck, gently holding a vintage camera. His head tilts upward, eyes closed, basking in soft sunlight filtering through the flowers. Mood: dreamy, cinematic.`
  },
  {
    id: 4,
    title: 'Modern Elevator (White Outfit)',
    prompt: `${PROMPT_PREFIX}The subject stands casually in a modern-style elevator with reflective metal walls. He wears an all-white oversized blazer over a light grey t-shirt and matching white trousers, holding a takeaway coffee cup. Lighting is dim and moody, creating an elegant, edgy atmosphere.`
  },
  {
    id: 5,
    title: 'Black & White Urban Crowd',
    prompt: `${PROMPT_PREFIX}A striking black-and-white medium shot of the subject, sharply dressed in a dark collared jacket over a t-shirt and pants. He stands still amidst a blurred, ghost-like crowd created with long exposure. His gaze is intense, directly at the viewer. The background shows blurred urban buildings. Mood: powerful, cinematic.`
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
    title: 'High-Fashion Editorial',
    prompt: `${PROMPT_PREFIX}A stylish man in a sleek, all-black outfit poses confidently against a pitch-black background. He wears a tailored black suit, a black shirt with the top buttons open, and a subtle silver chain around his neck. He sports black sunglasses and a well-groomed beard, exuding charisma and mystery. A luxury wristwatch glints on his left wrist. The lighting is dramatic highlighting his facial features and casting sort shadows, creating a bold, high-fashion editorial look.`
  },
  {
    id: 10,
    title: 'Stylish Café Portrait',
    prompt: `${PROMPT_PREFIX}Ultra-realistic 4K photo of a man. He sits stylishly on a clear chair, one leg crossed, wearing black sunglasses, a soft pink shirt, white formal trousers, and brown loafers. Confident and relaxed pose with one hand on the table and one on the armrest. In front is a modern table with white glassware and designer cutlery. Background: outdoor café with geometric tiles, a decorated tree with silver ornaments, soft sunlight filtering through greenery, blurred people in background. Camera slightly low and farther away to show both shoes, outfit, chair, and surroundings clearly.`
  },
  {
    id: 11,
    title: 'Dreamy Floral Portrait',
    prompt: `${PROMPT_PREFIX}A cinematic close-up portrait with dreamy floral gaze. Scene: golden hour, filtered sunlight through wildflowers casting shadows on skin. Details: muted green palette, subtle film grain, 85mm lens f/1.4, sharp skin texture, delicate freckles, glossy lips, soft bokeh. Outfit: white off-shoulder shirt. Mood: dreamlike, natural.`
  }
];