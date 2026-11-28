// Phase 5: HTML templates -> PNG (1080x1350).
// Usage: node src/render.js [post1|post2|post3]
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, W, H } from './lib/common.js';

const only = process.argv[2];

const copy = JSON.parse(readFileSync(join(ROOT, 'copy.json'), 'utf8'));
const plan = JSON.parse(readFileSync(join(ROOT, 'plan.json'), 'utf8'));

async function launch() {
  for (const channel of ['chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // try the next browser
    }
  }
  throw new Error('Neither Chrome nor Edge was found. Install one of them or set up Playwright Chromium.');
}

const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const pageTab = await ctx.newPage();

for (const post of copy.posts) {
  if (only && post.id !== only) continue;
  const planPost = plan.posts.find((p) => p.id === post.id);
  const { default: template } = await import(`./templates/${post.id}.js`);
  const slides = template(post, planPost);
  const buildDir = join(ROOT, 'build', post.id);
  const outDir = join(ROOT, 'output', post.id);
  mkdirSync(buildDir, { recursive: true });
  mkdirSync(outDir, { recursive: true });

  for (const { name, html, missingBg } of slides) {
    const htmlFile = join(buildDir, `${name}.html`);
    writeFileSync(htmlFile, html, 'utf8');
    await pageTab.goto(pathToFileURL(htmlFile).href, { waitUntil: 'networkidle' });
    await pageTab.evaluate(() => document.fonts.ready);
    const png = join(outDir, `${name}.png`);
    await pageTab.screenshot({ path: png, clip: { x: 0, y: 0, width: W, height: H } });
    console.log(`${missingBg ? '⚠ ' : '✓ '}${post.id}/${name}.png${missingBg ? '  (no AI background)' : ''}`);
  }

  // Post caption next to the images, ready to copy.
  writeFileSync(join(outDir, 'caption.txt'), `${post.caption}\n\n${post.hashtags.join(' ')}\n`, 'utf8');
}

await browser.close();
