// Measures the real size of every visible text in the rendered templates (build/*/*.html).
// Prints JSON: [{ file, px, text }], smallest first. Used by scripts/qa.py.
import { chromium } from 'playwright-core';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const files = readdirSync(join(root, 'build'), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => readdirSync(join(root, 'build', d.name)).filter((f) => f.endsWith('.html')).map((f) => join(root, 'build', d.name, f)));

let browser;
for (const channel of ['chrome', 'msedge']) {
  try { browser = await chromium.launch({ channel }); break; } catch { /* try the next one */ }
}
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
const out = [];
for (const f of files) {
  await page.goto(pathToFileURL(f).href, { waitUntil: 'networkidle' });
  const items = await page.evaluate(() => {
    const res = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const n = walker.currentNode;
      const text = n.textContent.trim();
      if (!text || !/[\p{L}\p{N}]/u.test(text)) continue; // skip icons such as _ □ ×
      const el = n.parentElement;
      if (el.closest('svg')) continue; // text inside SVG icons (e.g. "A" on the text tool)
      if (el.closest('.missing-bg')) continue; // the placeholder-background label is not part of the post
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      if (!r.width || !r.height || cs.visibility === 'hidden' || cs.display === 'none') continue;
      res.push({ px: parseFloat(cs.fontSize), text: text.slice(0, 50) });
    }
    return res;
  });
  for (const i of items) out.push({ file: f.split(/[\\/]/).slice(-1)[0], ...i });
}
await browser.close();
out.sort((a, b) => a.px - b.px);
console.log(JSON.stringify(out));
