// Shared parts of the HTML templates: dimensions, colours, fonts and helpers.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const W = 1080;
export const H = 1350;

// Colours from the brand analysis (sources.json: ig-colors, brand-colors). The single place for the palette:
// templates use it through C, and scripts/qa.py reads the allowed colours from this file.
export const C = {
  cream: '#fbf4e4',
  olive: '#56652c',
  wine: '#a2182f',
  brown: '#48301e',
  gold: '#a87320',
  darkGreen: '#263522',
  plumNight: '#1d1f3a',
  creamOnGreen: '#efe3a4', // cream text on green (website: menu, footer)
  goldLight: '#e6c77a', // lighter gold for labels on a dark background
};

const FONTS = [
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
  body{position:relative;font-family:'Open Sans',sans-serif;color:${C.brown};background:${C.cream};
       -webkit-font-smoothing:antialiased}
  .label{font-family:'Open Sans';font-weight:600;font-size:26px;letter-spacing:.12em;text-transform:uppercase}
  .headline{font-family:'Lora';font-weight:700;line-height:1.05;letter-spacing:-.01em}
  .logo{position:absolute;display:block}
  .jar{position:absolute;display:block;filter:drop-shadow(0 28px 28px rgba(40,25,10,.35))}
  .missing-bg{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:flex-end;padding:18px;
       font:600 20px 'Open Sans';color:rgba(72,48,30,.55)}
  .missing-bg span{border:2px dashed rgba(72,48,30,.4);padding:6px 10px;border-radius:6px;background:rgba(251,244,228,.7)}
  ${css}
</style></head><body>${body}</body></html>`;
}

// Placeholder background while the AI background is not generated yet: a warm "table" and a visible label.
export function fallbackBg(id, tone = 'warm') {
  const g = tone === 'winter'
    ? 'radial-gradient(120% 80% at 50% 100%,#6b4a32 0%,#3b2a22 45%,#1d1f3a 100%)'
    : 'radial-gradient(120% 90% at 30% 20%,#f3e2c4 0%,#d9b98a 45%,#8a5d3b 100%)';
  return `<div style="position:absolute;inset:0;background:${g}"></div>
          <div class="missing-bg"><span>missing AI background: ${esc(id)}</span></div>`;
}

// Simple seeded pseudo-random generator, so the Paint dots are the same on every render.
export function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}
