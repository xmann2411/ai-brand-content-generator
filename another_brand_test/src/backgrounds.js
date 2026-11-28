// Phase 5a: AI backgrounds.
// - If backgrounds/<id>.png (or .jpg/.webp) exists, it is skipped (resume from the last saved phase).
// - Provider (IMAGE_PROVIDER in .env or --provider=…):
//     openai        – OpenAI Images API, needs OPENAI_API_KEY
//     pollinations  – free Pollinations Classic API without a key (at most 768×768 px of area,
//                     a small Pollinations logo in the corner, one request every 45 s)
//     manual        – only writes backgrounds/PROMPTS.md for manual generation
//   Default: openai if a key exists, otherwise manual.
// Usage: node src/backgrounds.js [--provider=pollinations] [--only=post1_slide2] [--force]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { ROOT, background } from './lib/common.js';
import { BACKGROUNDS, CHECKLIST, fullPrompt } from './prompts/backgrounds.js';

const envFile = join(ROOT, '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const dir = join(ROOT, 'backgrounds');
mkdirSync(dir, { recursive: true });
const force = process.argv.includes('--force');
const only = arg('only');
const key = process.env.OPENAI_API_KEY;
const provider = arg('provider') || process.env.IMAGE_PROVIDER || (key ? 'openai' : 'manual');
const metaFile = join(dir, 'meta.json');
const meta = existsSync(metaFile) ? JSON.parse(readFileSync(metaFile, 'utf8')) : {};

async function generateOpenAI(b) {
  const model = process.env.IMAGE_MODEL || 'gpt-image-1';
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, prompt: fullPrompt(b), size: b.size, quality: 'high', n: 1 }),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  const json = await res.json();
  return { data: Buffer.from(json.data[0].b64_json, 'base64'), ext: 'png', model, size: b.size };
}

// Pollinations Classic: area at most 768×768, the aspect ratio is kept.
const POLLI_MAX_AREA = 768 * 768;
const POLLI_GAP_MS = 46_000;
let lastPolli = 0;

async function generatePollinations(b) {
  const [w0, h0] = b.size.split('x').map(Number);
  const scale = Math.sqrt(POLLI_MAX_AREA / (w0 * h0));
  const width = Math.floor((w0 * scale) / 8) * 8;
  const height = Math.floor((h0 * scale) / 8) * 8;
  const seed = b.seed ?? 42;
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(fullPrompt(b))}?width=${width}&height=${height}&seed=${seed}`;

  for (let attempt = 1; attempt <= 4; attempt++) {
    const wait = lastPolli + POLLI_GAP_MS - Date.now();
    if (wait > 0) await sleep(wait);
    lastPolli = Date.now();
    const res = await fetch(url);
    const type = res.headers.get('content-type') || '';
    if (res.ok && type.startsWith('image/')) {
      return { data: Buffer.from(await res.arrayBuffer()), ext: type.includes('png') ? 'png' : 'jpg', model: 'pollinations-classic', size: `${width}x${height}`, seed, url };
    }
    const retry = Number(res.headers.get('retry-after')) || 60;
    console.log(`\n  ${res.status} ${type}; retrying in ${retry} s`);
    await sleep(retry * 1000);
  }
  throw new Error(`Pollinations did not return an image for ${b.id}`);
}

const aspect = (size) => {
  const [w, h] = size.split('x').map(Number);
  return w > h ? 'landscape, 3:2 (1536×1024)' : 'portrait, 2:3 (1024×1536)';
};
const aspectEn = (size) => {
  const [w, h] = size.split('x').map(Number);
  return w > h ? 'landscape 3:2' : 'portrait 2:3';
};

function writePromptsMd(list) {
  const md = [
    '# Prompts for the AI backgrounds',
    '',
    'Manual generation in ChatGPT or Gemini (or any image tool).',
    '',
    '1. Open a **new chat** for each background, so the style of the previous image does not carry over.',
    '2. Paste the whole prompt from the block (the first line already asks for an image and the aspect ratio).',
    '3. Download the image and save it in `backgrounds/` **under exactly the given name** (.png or .jpg).',
    `4. Check: ${CHECKLIST}. If it has, generate it again.`,
    '5. When all images are in the folder, run `npm run render`.',
    '',
    'Write the tool you used in `backgrounds/manual.json`, for the PDF and reproducibility.',
    '',
    ...list.flatMap((b) => [
      `## ${b.id}`,
      '',
      ...(b.post ? [`- Post: ${b.post}`] : []),
      `- File: \`backgrounds/${b.id}.png\``,
      `- Format: ${aspect(b.size)}`,
      '',
      '```',
      `Generate a photorealistic image, ${aspectEn(b.size)}. ${fullPrompt(b)}`,
      '```',
      '',
    ]),
  ].join('\n');
  writeFileSync(join(dir, 'PROMPTS.md'), md, 'utf8');
}

const todo = BACKGROUNDS.filter((b) => (!only || b.id === only) && (force || !background(b.id)));
writePromptsMd(BACKGROUNDS);

if (!todo.length) {
  console.log('All requested AI backgrounds already exist in backgrounds/. To regenerate: --force');
} else if (provider === 'manual') {
  const manualFile = join(dir, 'manual.json');
  if (!existsSync(manualFile)) {
    const stub = {
      provider: 'manual',
      tool: '',
      model: '',
      date: '',
      prompts: 'backgrounds/PROMPTS.md (each image in a new chat)',
      notes: 'Fill in the tool (e.g. ChatGPT or Gemini) and the date. Without them npm run qa reports an error.',
      images: Object.fromEntries(BACKGROUNDS.map((b) => [b.id, { file: `${b.id}.png`, size: b.size }])),
    };
    writeFileSync(manualFile, JSON.stringify(stub, null, 2), 'utf8');
  }
  console.log(`Manual mode: prompts for ${todo.length} backgrounds are in backgrounds/PROMPTS.md; fill in the tool and date in backgrounds/manual.json`);
} else {
  const generate = { openai: generateOpenAI, pollinations: generatePollinations }[provider];
  if (!generate) throw new Error(`Unknown provider: ${provider}`);
  if (provider === 'openai' && !key) throw new Error('The openai provider needs OPENAI_API_KEY in .env');
  for (const b of todo) {
    const t0 = Date.now();
    process.stdout.write(`${b.id} (${provider}) … `);
    const out = await generate(b);
    writeFileSync(join(dir, `${b.id}.${out.ext}`), out.data);
    const { data, ext, ...info } = out;
    meta[b.id] = { provider, ...info, file: `${b.id}.${ext}`, prompt: fullPrompt(b), created: new Date().toISOString(), seconds: Math.round((Date.now() - t0) / 1000) };
    writeFileSync(metaFile, JSON.stringify(meta, null, 2), 'utf8');
    console.log(`done (${meta[b.id].seconds} s, ${out.size})`);
  }
}
