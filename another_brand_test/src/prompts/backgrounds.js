// Prompts for the AI backgrounds (part of the prompt pack), Croxet brand.
// Rule: the model only draws an empty scene. The bag (cut-out from assets/), logo and text are added by code,
// so every prompt explicitly forbids text, bags, crochet items, logos and people.
// (Before: food and jars for Dida Boža; the ids post1_slide2–5 and post2_image were replaced with post1_image and post2_slide2–5.)

export const STYLE =
  'Authentic lifestyle photography, photorealistic, natural light, muted warm late-autumn tones, slightly moody, ' +
  'soft shadows, shallow depth of field, 35mm look, like a real photo on the Instagram profile of a small handmade brand.';

export const NEGATIVE =
  'Strictly no text, no letters, no numbers, no signs, no logos, no brand names, ' +
  'no bags, no handbags, no purses, no crochet or knitted items, no yarn, no people, no hands, no faces.';

// What to check on every image before rendering (goes into backgrounds/PROMPTS.md).
export const CHECKLIST = 'the image has no text, signs, bags, crochet items, logos or people';

// size: the format requested from the model API; the template crops the image (object-fit: cover).
export const BACKGROUNDS = [
  {
    id: 'post1_image',
    post: 'post1 (hero)',
    size: '1024x1536',
    scene:
      'A calm, warm cream plaster wall in a quiet room, soft dappled shadows of autumn leaves falling across it from a window ' +
      'on the left, late-afternoon golden light. At the very bottom a strip of dark old wooden floorboards with two or three dry ' +
      'brown leaves. The upper 45 percent of the frame is plain, evenly lit wall. The right half of the frame is empty, ' +
      'calm wall where a product will be placed later.',
  },
  {
    id: 'post2_slide2',
    post: 'post2 slide 2 (glavni lik / the main character)',
    size: '1536x1024',
    scene:
      'A small round marble cafe table on a cobblestone old-town street at dusk, one espresso cup on a saucer on the left side of the table, ' +
      'blurred warm string lights and shop windows in the background (no readable signs). ' +
      'Keep the right third of the frame calm and uncluttered.',
  },
  {
    id: 'post2_slide3',
    post: 'post2 slide 3 (vrtlarica u duši / a gardener at heart)',
    size: '1536x1024',
    scene:
      'A weathered wooden garden table in a small cottage garden on a mild late-autumn morning, terracotta pots with herbs and a few ' +
      'late pink flowers on the left, an old metal watering can, soft hazy light, blurred hedge in the background. ' +
      'Keep the right third of the frame calm and uncluttered.',
  },
  {
    id: 'post2_slide4',
    post: 'post2 slide 4 (slobodna duša / a free spirit)',
    size: '1536x1024',
    scene:
      'An old wooden fence at the edge of a wide meadow with tall dry golden grass at golden hour, low sun flare from the left, ' +
      'soft wind in the grass, distant hills under a pale sky. ' +
      'Keep the right third of the frame calm and uncluttered.',
  },
  {
    id: 'post2_slide5',
    post: 'post2 slide 5 (uvijek spremna / always ready)',
    size: '1536x1024',
    scene:
      'A cosy cafe table by a large window on an overcast morning: a cappuccino with simple latte art and a croissant on a small plate ' +
      'on the left side of the table, soft daylight, blurred street outside the window. ' +
      'Keep the right third of the frame calm and uncluttered.',
  },
];

export const fullPrompt = (b) => `${STYLE} ${b.scene} ${NEGATIVE}`;
