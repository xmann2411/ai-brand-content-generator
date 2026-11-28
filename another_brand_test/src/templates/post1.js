// Post 1 (Croxet): hero, single image "Prugasta. S resama. Jedina takva."
// AI background = an empty scene (wall, leaf shadows); the bag cut-out, logo and all text come from code.
// (Before: a recipe carousel with the fig jar for Dida Boža; the single-image structure comes from the old post2.js.)
import { page, esc, background, fallbackBg, logoSticker, productImg, C } from '../lib/common.js';

const CSS = `
  .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .wash{position:absolute;left:0;right:0;top:0;height:760px;
        background:linear-gradient(180deg,rgba(247,241,230,.94) 0%,rgba(247,241,230,.82) 55%,rgba(247,241,230,0) 100%)}
  .wash-left{position:absolute;left:0;top:0;bottom:0;width:620px;
        background:linear-gradient(90deg,rgba(247,241,230,.55) 0%,rgba(247,241,230,0) 100%)}
  .label{position:absolute;left:68px;top:232px;color:${C.coralDeep}}
  h1{position:absolute;left:62px;top:272px;width:960px;font-size:100px;color:${C.espresso}}
  .fact{position:absolute;left:68px;top:540px;width:430px;font:400 42px/1.2 'Patrick Hand';color:${C.espresso}}
  .fine{position:absolute;left:56px;bottom:104px;font:600 27px 'Open Sans';color:${C.espresso};
        background:rgba(247,241,230,.9);padding:10px 18px;border-radius:30px}
  .footer{position:absolute;left:56px;bottom:48px;font:600 26px 'Open Sans';letter-spacing:.06em;color:${C.cream};
        background:rgba(42,31,32,.82);padding:8px 18px;border-radius:30px}
`;

export default function post1(copy) {
  const s = copy.image;
  const id = 'post1_image';
  const bg = background(id);
  // Line break after the second sentence: "Prugasta. S resama." / "Jedina takva."
  const parts = esc(s.headline).split('. ');
  const headline = parts.length > 2 ? `${parts.slice(0, 2).join('. ')}.<br>${parts.slice(2).join('. ')}` : parts.join('.<br>');
  const html = page(`
    ${bg ? `<img class="bg" src="${bg}">` : fallbackBg(id)}
    <div class="wash"></div><div class="wash-left"></div>
    ${logoSticker('left:56px;top:48px;width:150px;height:150px')}
    <div class="label">${esc(s.label)}</div>
    <h1 class="headline">${headline}</h1>
    <div class="fact">${esc(s.fact_line)}</div>
    ${productImg(s.product, { x: 500, y: 480, w: 560, h: 930 })}
    <div class="fine">${esc(s.fine_print)}</div>
    <div class="footer">${esc(s.footer)}</div>`, CSS);
  return [{ name: 'post1_image', html, missingBg: !bg }];
}
