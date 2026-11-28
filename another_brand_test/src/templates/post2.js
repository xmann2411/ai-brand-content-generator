// Post 2 (Croxet): carousel "Svaka ima karakter. Koja si ti?" (6 slides).
// AI background only on the personality-type slides (post2_slide2–post2_slide5); the bag cut-outs, logo and text always come from code.
// (Before: a single image with the plum jar for Dida Boža; the slide layout comes from the old post1.js, recipe → type.)
import { page, esc, background, fallbackBg, logoSticker, productImg, C } from '../lib/common.js';

const CSS = `
  .counter{position:absolute;right:56px;top:62px;font:600 24px 'Open Sans';letter-spacing:.08em}
  .badge{position:absolute;width:64px;height:64px;border-radius:50%;background:${C.coral};color:${C.white};
         font:700 34px/64px 'Open Sans';text-align:center;box-shadow:0 4px 10px rgba(42,31,32,.25)}
  /* naslovnica */
  .cover .ring{position:absolute;right:-220px;top:-160px;width:760px;height:760px;border-radius:50%;background:${C.sage}}
  .cover .label{position:absolute;left:72px;top:250px;color:${C.coralDeep}}
  .cover h1{position:absolute;left:66px;top:296px;width:940px;font-size:120px;color:${C.espresso}}
  .cover .sub{position:absolute;left:72px;top:560px;width:620px;font:400 34px/1.35 'Open Sans';color:${C.espresso}}
  .cover .shelf{position:absolute;left:40px;right:40px;top:1010px;height:150px;border-radius:24px;background:${C.sage}}
  .cover .hint{position:absolute;right:72px;bottom:64px;font:400 42px 'Patrick Hand';color:${C.coralDeep}}
  /* tip */
  .photo{position:absolute;left:0;top:0;width:1080px;height:760px;overflow:hidden}
  .photo img.bg{width:100%;height:100%;object-fit:cover;display:block}
  .photo:after{content:'';position:absolute;left:0;right:0;top:0;height:200px;background:linear-gradient(180deg,rgba(30,20,15,.35),rgba(30,20,15,0))}
  .panel{position:absolute;left:0;top:760px;width:1080px;height:590px;background:${C.cream}}
  .body{position:absolute;left:72px;width:560px;top:796px;bottom:44px;display:flex;flex-direction:column}
  .type .label{color:${C.coralDeep};margin-bottom:12px}
  .type h2{font-size:70px;color:${C.espresso};margin-bottom:26px}
  .steps{list-style:none}
  .steps li{position:relative;padding-left:44px;margin-bottom:16px;font:400 30px/1.3 'Open Sans';color:${C.espresso}}
  .steps li:before{content:'';position:absolute;left:4px;top:13px;width:16px;height:16px;border-radius:50%;background:${C.coral}}
  .tip{margin-top:auto;font:italic 500 29px 'EB Garamond';color:${C.coralDeep}}
  .type .counter{color:${C.cream};text-shadow:0 1px 4px rgba(0,0,0,.5)}
  /* poziv */
  .cta{background:${C.burgundy};color:${C.cream}}
  .cta h1{position:absolute;left:60px;right:60px;top:290px;text-align:center;font-size:108px;color:${C.cream};text-wrap:balance}
  .cta .sub{position:absolute;left:140px;right:140px;top:560px;text-align:center;font:400 36px/1.4 'Open Sans'}
  .cta .accent{position:absolute;left:60px;right:60px;top:700px;text-align:center;font:400 42px 'Patrick Hand';color:${C.blush}}
  .cta .shelf{position:absolute;left:60px;right:60px;top:830px;height:320px;border-radius:28px;background:${C.sage}}
  .cta .footer{position:absolute;left:0;right:0;bottom:64px;text-align:center;font:600 28px 'Open Sans';letter-spacing:.08em}
`;

const br = (t) => esc(t).replace('. ', '.<br>').replace('? ', '?<br>');

function cover(s, total) {
  const slots = s.products.map((f, i) => {
    const x = 60 + i * 245;
    return `${productImg(f, { x, y: 760, w: 225, h: 360 })}<div class="badge" style="left:${x - 4}px;top:730px">${i + 1}</div>`;
  }).join('');
  return page(`<div class="cover">
    <div class="ring"></div>
    ${logoSticker('left:56px;top:48px;width:140px;height:140px')}
    <div class="counter" style="color:${C.espresso}">1/${total}</div>
    <div class="label">${esc(s.label)}</div>
    <h1 class="headline">${br(s.headline)}</h1>
    <div class="sub">${esc(s.sub)}</div>
    <div class="shelf"></div>
    ${slots}
    <div class="hint">${esc(s.hint)}</div>
  </div>`, CSS);
}

function type(s, total) {
  const id = `post2_slide${s.n}`;
  const bg = background(id);
  return {
    missingBg: !bg,
    html: page(`<div class="type">
      <div class="photo">${bg ? `<img class="bg" src="${bg}">` : fallbackBg(id)}</div>
      ${logoSticker('left:56px;top:44px;width:118px;height:118px')}
      <div class="counter">${s.n}/${total}</div>
      <div class="panel"></div>
      ${productImg(s.product, { x: 630, y: 300, w: 420, h: 720 })}
      <div class="badge" style="left:650px;top:300px">${s.n - 1}</div>
      <div class="body">
        <div class="label">${esc(s.label)}</div>
        <h2 class="headline">${br(s.headline)}</h2>
        <ul class="steps">${s.steps.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        ${s.tip ? `<div class="tip">${esc(s.tip)}</div>` : ''}
      </div>
    </div>`, CSS),
  };
}

function cta(s) {
  const slots = s.products.map((f, i) => productImg(f, { x: 90 + i * 230, y: 860, w: 210, h: 260 })).join('');
  return page(`<div class="cta" style="position:absolute;inset:0">
    ${logoSticker('left:465px;top:96px;width:150px;height:150px')}
    <h1 class="headline">${esc(s.headline)}</h1>
    <div class="sub">${esc(s.sub)}</div>
    <div class="accent">${esc(s.accent)}</div>
    <div class="shelf"></div>
    ${slots}
    <div class="footer">${esc(s.footer)}</div>
  </div>`, CSS);
}

export default function post2(copy) {
  const total = copy.slides.length;
  return copy.slides.map((s) => {
    const name = `post2_slide${s.n}`;
    if (s.type === 'cover') return { name, html: cover(s, total) };
    if (s.type === 'cta') return { name, html: cta(s) };
    return { name, ...type(s, total) };
  });
}
