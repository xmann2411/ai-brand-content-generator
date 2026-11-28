// docs/overview.html → docs/Dida_Boza_AI_recipe_guide.pdf (A4, via Chrome or Edge).
import { chromium } from 'playwright-core';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
let browser;
for (const channel of ['chrome', 'msedge']) {
  try { browser = await chromium.launch({ channel }); break; } catch { /* try the next one */ }
}
const page = await browser.newPage();
await page.goto(pathToFileURL(join(root, 'docs', 'overview.html')).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const out = join(root, 'docs', 'Dida_Boza_AI_recipe_guide.pdf');
await page.pdf({ path: out, format: 'A4', preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log(out);
