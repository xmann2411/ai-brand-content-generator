// Post 1: carousel "Jedna smokva. Četiri recepta." (6 slides).
// AI background only on the recipe slides; the jar, logo and text always come from code.
import { page, esc, asset, background, fallbackBg, C } from '../lib/common.js';

const CSS = `
  .top-logo{left:56px;top:48px;width:210px}
  .counter{position:absolute;right:56px;top:62px;font:600 24px 'Open Sans';letter-spacing:.08em}
  /* naslovnica */
  .cover .label{position:absolute;left:72px;top:250px;color:${C.olive}}
  .cover h1{position:absolute;left:68px;top:300px;width:900px;font-size:116px;color:${C.brown}}
  .cover .sub{position:absolute;left:72px;top:570px;width:560px;font:400 36px/1.35 'Open Sans';color:${C.brown}}
  .cover .hint{position:absolute;left:72px;bottom:72px;font:400 40px 'Patrick Hand';color:${C.olive}}
  /* recept */
  .photo{position:absolute;left:0;top:0;width:1080px;height:760px;overflow:hidden}
  .photo img.bg{width:100%;height:100%;object-fit:cover;display:block}
  .photo:after{content:'';position:absolute;left:0;right:0;top:0;height:200px;background:linear-gradient(180deg,rgba(30,20,10,.35),rgba(30,20,10,0))}
  .panel{position:absolute;left:0;top:760px;width:1080px;height:590px;background:${C.cream}}
  .body{position:absolute;left:72px;right:72px;top:800px;bottom:40px;display:flex;flex-direction:column}
  .recipe .label{color:${C.olive};margin-bottom:14px}
  .recipe h2{font-size:66px;color:${C.brown};margin-bottom:34px}
  .steps{list-style:none;counter-reset:s}
  .steps li{position:relative;padding-left:70px;margin-bottom:22px;font:400 34px/1.3 'Open Sans';color:${C.brown};counter-increment:s}
  .steps li:before{content:counter(s);position:absolute;left:0;top:-2px;width:48px;height:48px;border-radius:50%;
       background:${C.olive};color:${C.cream};font:700 28px/48px 'Open Sans';text-align:center}
  .tip{margin-top:auto;font:italic 400 29px 'Lora';color:${C.olive}}
  .recipe .jar{right:60px;top:440px;width:350px}
  .recipe .top-logo{filter:drop-shadow(0 2px 6px rgba(0,0,0,.35))}
  .recipe .counter{color:${C.cream};text-shadow:0 1px 4px rgba(0,0,0,.5)}
  /* poziv na akciju */
  .cta{background:${C.olive};color:${C.cream}}
  .cta h1{position:absolute;left:0;right:0;top:330px;text-align:center;font-size:120px;color:${C.cream}}
  .cta .sub{position:absolute;left:140px;right:140px;top:600px;text-align:center;font:400 38px/1.4 'Open Sans'}
  .cta .bookmark{position:absolute;left:470px;top:120px}
  .cta .accent{position:absolute;left:0;right:0;top:800px;text-align:center;font:400 40px 'Patrick Hand';color:${C.creamOnGreen}}
  .cta .logo{left:340px;top:960px;width:400px}
  .cta .footer{position:absolute;left:0;right:0;bottom:60px;text-align:center;font:600 28px 'Open Sans';letter-spacing:.1em}
`;

// Fig leaf drawn in code (decoration on the cover).
const FIG_LEAF = `<svg style="position:absolute;right:-60px;top:120px;opacity:.16" width="640" height="640" viewBox="0 0 100 100">
  <path fill="${C.olive}" d="M50 95 C48 80 46 72 40 66 C28 70 14 66 8 54 C18 52 24 48 26 42 C14 38 8 26 12 14 C24 18 32 24 36 32
    C38 20 44 10 50 4 C56 10 62 20 64 32 C68 24 76 18 88 14 C92 26 86 38 74 42 C76 48 82 52 92 54 C86 66 72 70 60 66 C54 72 52 80 50 95Z"/>
  <path d="M50 92 V20 M50 60 L30 46 M50 60 L70 46 M50 42 L36 30 M50 42 L64 30" stroke="${C.cream}" stroke-width="1.4" fill="none"/></svg>`;

const BOOKMARK = `<svg class="bookmark" width="140" height="170" viewBox="0 0 28 34">
  <path d="M3 2 H25 V32 L14 24 L3 32 Z" fill="none" stroke="${C.cream}" stroke-width="2.4" stroke-linejoin="round"/></svg>`;

function cover(s, total) {
  return page(`<div class="cover">
    ${FIG_LEAF}
    <img class="logo top-logo" src="${asset('logo.png')}">
    <div class="counter" style="color:${C.olive}">1/${total}</div>
    <div class="label">${esc(s.label)}</div>
    <h1 class="headline">${esc(s.headline).replace('. ', '.<br>')}</h1>
    <div class="sub">${esc(s.sub)}</div>
    <img class="jar" src="${asset('jar_fig_240.png')}" style="right:30px;bottom:70px;width:600px">
    <div class="hint">${esc(s.hint)}</div>
  </div>`, CSS);
}

function recipe(s, total) {
  const id = `post1_slide${s.n}`;
  const bg = background(id);
  return {
    missingBg: !bg,
    html: page(`<div class="recipe">
      <div class="photo">${bg ? `<img class="bg" src="${bg}">` : fallbackBg(id)}</div>
      <img class="logo top-logo" src="${asset('logo.png')}">
      <div class="counter">${s.n}/${total}</div>
      <div class="panel"></div>
      <img class="jar" src="${asset('jar_fig_240.png')}">
      <div class="body">
        <div class="label">${esc(s.label)}</div>
        <h2 class="headline">${esc(s.headline).replace('. ', '.<br>')}</h2>
        <ol class="steps">${s.steps.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
        ${s.tip ? `<div class="tip">${esc(s.tip)}</div>` : ''}
      </div>
    </div>`, CSS),
  };
}

function cta(s) {
  return page(`<div class="cta" style="position:absolute;inset:0">
    ${BOOKMARK}
    <h1 class="headline">${esc(s.headline)}</h1>
    <div class="sub">${esc(s.sub)}</div>
    <div class="accent">${esc(s.accent)}</div>
    <img class="logo" src="${asset('logo.png')}">
    <div class="footer">${esc(s.footer)}</div>
  </div>`, CSS);
}

export default function post1(copy) {
  const total = copy.slides.length;
  return copy.slides.map((s) => {
    const name = `post1_slide${s.n}`;
    if (s.type === 'cover') return { name, html: cover(s, total) };
    if (s.type === 'cta') return { name, html: cta(s) };
    return { name, ...recipe(s, total) };
  });
}
