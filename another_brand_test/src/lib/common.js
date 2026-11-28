// Shared parts of the HTML templates: dimensions, colours, fonts and helpers.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const W = 1080;
export const H = 1350;

// Boje iz analize brenda Croxet (sources.json: logo, asset-colors; izvor svake boje u plan.json → palette.sources).
// The single place for the palette: templates use it through C, and scripts/qa.py reads the allowed colours from this file.
export const C = {
  cream: '#f7f1e6', // izvedeno: svijetla pozadina
  espresso: '#2a1f20', // torba s resama (izmjereno)
  coral: '#c05e5d', // logo: natpis CROXET
  coralDeep: '#a3423f', // izvedeno: tamnija koraljna za sitni tekst na kremi
  sage: '#d4ddb0', // logo: krug
  blush: '#f8acb5', // logo: obrazi
  burgundy: '#5a2835', // bordo clutch (izmjereno)
  white: '#ffffff', // logo: pozadina
};

const FONTS = [
  'family=EB+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600',
  'family=Lora:ital,wght@0,400;0,700;1,400',
  'family=Open+Sans:wght@400;600;700',
  'family=Patrick+Hand',
  'family=Pixelify+Sans:wght@400;600;700',
  'family=VT323',
].join('&');

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Path to a file relative to build/<post>/, where the HTML is saved.
export const asset = (name) => `../../assets/${name}`;

// Returns the path to the AI background if it exists, otherwise null (the template then draws a placeholder).
export function background(id) {
  for (const ext of ['png', 'jpg', 'webp']) {
    const file = join(ROOT, 'backgrounds', `${id}.${ext}`);
    if (existsSync(file)) return `../../backgrounds/${id}.${ext}`;
  }
  return null;
}

export function page(body, css = '') {
  return `<!doctype html>
<html lang="hr"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${FONTS}&display=block">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:${W}px;height:${H}px;overflow:hidden}
  body{position:relative;font-family:'Open Sans',sans-serif;color:${C.espresso};background:${C.cream};
       -webkit-font-smoothing:antialiased}
  .label{font-family:'Open Sans';font-weight:600;font-size:26px;letter-spacing:.12em;text-transform:uppercase}
  .headline{font-family:'EB Garamond';font-weight:600;line-height:1.0;letter-spacing:-.005em}
  .logo{position:absolute;display:block}
  .product{position:absolute;display:block;filter:drop-shadow(0 26px 26px rgba(30,18,12,.38))}
  .logo-sticker{position:absolute;border-radius:50%;background:${C.white};overflow:hidden;box-shadow:0 6px 18px rgba(30,18,12,.28)}
  .logo-sticker img{width:100%;height:100%;display:block;object-fit:cover}
  .missing-bg{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:flex-end;padding:18px;
       font:600 20px 'Open Sans';color:rgba(42,31,32,.6)}
  .missing-bg span{border:2px dashed rgba(42,31,32,.4);padding:6px 10px;border-radius:6px;background:rgba(247,241,230,.75)}
  ${css}
</style></head><body>${body}</body></html>`;
}

// Placeholder background while the AI background is not generated yet: a gradient from the palette and a visible label.
export function fallbackBg(id, tone = 'warm') {
  const g = tone === 'dark'
    ? `radial-gradient(120% 80% at 50% 100%,${C.burgundy} 0%,${C.espresso} 100%)`
    : `radial-gradient(120% 90% at 30% 20%,${C.cream} 0%,${C.sage} 55%,${C.blush} 100%)`;
  return `<div style="position:absolute;inset:0;background:${g}"></div>
          <div class="missing-bg"><span>missing AI background: ${esc(id)}</span></div>`;
}

// Logo brenda (JPG s bijelom pozadinom) kao okrugla naljepnica.
export const logoSticker = (style) => `<div class="logo-sticker" style="${style}"><img src="${asset('logo.jpg')}" alt=""></div>`;

// Simple seeded pseudo-random generator, so the Paint dots are the same on every render.
export function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

// Product cut-outs (assets/*.webp with a transparent background): natural size and the bounding box of the visible part
// [x0, y0, x1, y1], measured with Pillow (alpha bbox). cut = the edge where the object is cut off in the photo
// (e.g. fringes or a strap), so the template fades it slightly instead of showing a straight cut.
export const PRODUCTS = {
  'bag_burgundy_grey_cream.webp': { w: 1500, h: 2000, box: [149, 742, 1341, 1582] },
  'bag_cream_handle.webp': { w: 1080, h: 1350, box: [172, 229, 935, 1217] },
  'bag_fringe_brown_stripes.webp': { w: 1500, h: 2000, box: [266, 67, 1377, 2000], cut: 'bottom' },
  'bag_fringe_darkgreen_stripes.webp': { w: 1200, h: 1600, box: [5, 262, 1028, 1600], cut: 'bottom' },
  'bag_olive_flowers.webp': { w: 1200, h: 1600, box: [238, 183, 966, 1267] },
  'bag_red_chain.webp': { w: 1200, h: 1600, box: [199, 0, 981, 1314], cut: 'top' },
  'bag_taupe_sticker.webp': { w: 512, h: 512, box: [16, 59, 496, 453] },
  'clutch_burgundy.webp': { w: 1500, h: 2000, box: [150, 772, 1333, 1588] },
  'clutch_peach.webp': { w: 1500, h: 2000, box: [152, 725, 1273, 1556] },
};

// Places the visible part of the product in the box {x, y, w, h} (contain), aligned to the bottom centre of the box.
export function productImg(file, { x, y, w, h }, extra = '') {
  const p = PRODUCTS[file];
  if (!p) throw new Error(`Nepoznat proizvod: ${file} (dodaj ga u PRODUCTS u src/lib/common.js)`);
  const [x0, y0, x1, y1] = p.box;
  const bw = x1 - x0, bh = y1 - y0;
  const s = Math.min(w / bw, h / bh);
  const left = Math.round(x + (w - bw * s) / 2 - x0 * s);
  const top = Math.round(y + (h - bh * s) - y0 * s);
  const fade = p.cut === 'bottom'
    ? `-webkit-mask-image:linear-gradient(180deg,#000 ${Math.round(100 - 10 * (bh / p.h))}%,transparent 100%);`
    : p.cut === 'top' ? `-webkit-mask-image:linear-gradient(0deg,#000 ${Math.round(100 - 12 * (bh / p.h))}%,transparent 100%);` : '';
  return `<img class="product" src="${asset(file)}" style="left:${left}px;top:${top}px;width:${Math.round(p.w * s)}px;${fade}${extra}">`;
}
