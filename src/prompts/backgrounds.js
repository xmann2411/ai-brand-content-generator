// Prompts for the AI backgrounds (part of the prompt pack).
// Rule: the model only draws the food scene. The jar, logo and text are added by code,
// so every prompt explicitly forbids text, jars, packaging and people.

export const STYLE =
  'Editorial food photography, photorealistic, natural daylight, warm Mediterranean tones, ' +
  'rustic Dalmatian table, shallow depth of field, soft shadows, high detail.';

export const NEGATIVE =
  'Strictly no text, no letters, no numbers, no labels, no logos, no brand names, ' +
  'no jars, no glass containers, no bottles, no packaging, no people, no hands.';

// size: the format requested from the model API; the template crops the image (object-fit: cover).
export const BACKGROUNDS = [
  {
    id: 'post1_slide2',
    size: '1536x1024',
    scene:
      'A wooden cheese board on a light stone table, seen from a 45 degree angle: aged cheese, goat cheese, ' +
      'a wedge of blue cheese, thin slices of prosciutto folded loosely, walnuts, two fresh figs cut in half, ' +
      'a small ceramic bowl of dark golden fig jam in the centre. Keep the lower right quarter of the frame calm and empty.',
  },
  {
    id: 'post1_slide3',
    size: '1536x1024',
    scene:
      'A whole round brie cheese cut horizontally in half, the cut side spread with glossy dark golden fig jam and ' +
      'sprinkled with chopped walnuts, on a white plate on a natural linen tablecloth, a small knife beside it. ' +
      'Keep the lower right quarter of the frame calm and empty.',
  },
  {
    id: 'post1_slide4',
    size: '1536x1024',
    scene:
      'A stack of thin folded crepes on a ceramic plate, drizzled with dark golden fig jam and chopped walnuts, ' +
      'a cup of coffee, morning light on a wooden table, cosy Sunday breakfast. ' +
      'Keep the lower right quarter of the frame calm and empty.',
  },
  {
    id: 'post1_slide5',
    size: '1536x1024',
    scene:
      'A glossy glazed roast (chicken or pork) on a wooden carving board, rosemary sprigs and roasted potatoes, ' +
      'festive but simple dinner table, warm evening light, no decorations with writing. ' +
      'Keep the lower right quarter of the frame calm and empty.',
  },
  {
    id: 'post2_image',
    size: '1024x1536',
    scene:
      'Winter morning by a window: a wooden table, a ceramic mug of tea with steam, a chunky wool blanket in the background, ' +
      'a plate of crepes and a few fresh dark blue plums, cool blue window light mixed with warm interior light. ' +
      'The upper 40 percent of the frame is a dark, simple, out-of-focus wall and window. ' +
      'Leave an empty space on the table in the lower centre of the frame.',
  },
];

export const fullPrompt = (b) => `${STYLE} ${b.scene} ${NEGATIVE}`;
