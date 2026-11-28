// Post 2: single image "Didina šljiva. Za hladne dane."
// AI background = winter table; the jar, logo and all text come from code.
import { page, esc, asset, background, fallbackBg, C } from '../lib/common.js';

const CSS = `
  .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .shade{position:absolute;left:0;right:0;top:0;height:640px;
         background:linear-gradient(180deg,rgba(22,22,46,.92) 0%,rgba(22,22,46,.78) 55%,rgba(22,22,46,0) 100%)}
  .shade-bottom{position:absolute;left:0;right:0;bottom:0;height:180px;background:linear-gradient(0deg,rgba(22,18,30,.7),rgba(22,18,30,0))}
  .logo{left:64px;top:56px;width:220px}
  .label{position:absolute;left:72px;top:250px;color:${C.goldLight}}
  h1{position:absolute;left:68px;top:298px;width:940px;font-size:104px;color:${C.cream}}
  .fact{position:absolute;left:72px;top:540px;font:400 44px 'Patrick Hand';color:${C.cream}}
  .jar{left:50%;transform:translateX(-50%);bottom:120px;width:620px}
  .fine{position:absolute;left:72px;bottom:52px;font:400 26px 'Open Sans';color:rgba(251,244,228,.9)}
  .footer{position:absolute;right:72px;bottom:50px;font:600 28px 'Open Sans';letter-spacing:.1em;color:${C.cream}}
`;

export default function post2(copy) {
  const s = copy.image;
  const id = 'post2_image';
  const bg = background(id);
  const html = page(`
    ${bg ? `<img class="bg" src="${bg}">` : fallbackBg(id, 'winter')}
    <div class="shade"></div><div class="shade-bottom"></div>
    <img class="logo" src="${asset('logo.png')}">
    <div class="label">${esc(s.label)}</div>
    <h1 class="headline">${esc(s.headline).replace('. ', '.<br>')}</h1>
    <div class="fact">${esc(s.fact_line)}</div>
    <img class="jar" src="${asset('jar_plum_240.png')}">
    <div class="fine">${esc(s.fine_print)}</div>
    <div class="footer">${esc(s.footer)}</div>`, CSS);
  return [{ name: 'post2_image', html, missingBg: !bg }];
}
