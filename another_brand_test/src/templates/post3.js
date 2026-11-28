// Post 3 (Croxet): "Heklica ne zna što je AI." – Cyber Monday, everything drawn in code, no generated images.
// Generic Win95 look; no Windows/Microsoft logo.
// (Before: Dida Boža, sun and fig tree, a pasted fig jar. Now: a ball of yarn, a crochet hook and a bag,
//  the real bag cut-out from assets/ pasted in, logo.jpg.)
import { page, esc, asset, rng, productImg } from '../lib/common.js';

const PALETTE = [
  '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#808040', '#004040', '#0080ff', '#004080', '#8000ff', '#804000',
  '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff0080', '#ff8040',
];

// Tool icons (24x24, drawn with simple shapes).
const TOOLS = {
  freeSelect: '<path d="M4 6 L10 3 L20 6 L18 14 L21 20 L9 19 L5 13 Z" fill="none" stroke="#000" stroke-width="2" stroke-dasharray="3 2"/>',
  select: '<rect x="3" y="4" width="18" height="15" fill="none" stroke="#000" stroke-width="2" stroke-dasharray="3 2"/>',
  eraser: '<path d="M4 15 L12 7 L20 13 L12 21 Z" fill="#ff80c0" stroke="#000" stroke-width="2"/><path d="M4 15 L8 19" stroke="#000" stroke-width="2"/>',
  fill: '<path d="M6 10 L13 3 L20 10 L13 17 Z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M19 13 q3 4 0 6 q-3 -2 0 -6" fill="#0000ff"/>',
  picker: '<path d="M5 19 L14 10 M14 6 L18 10" stroke="#000" stroke-width="3"/><circle cx="17" cy="7" r="3" fill="#000"/>',
  zoom: '<circle cx="10" cy="10" r="6" fill="#80ffff" stroke="#000" stroke-width="2"/><path d="M14 14 L21 21" stroke="#000" stroke-width="3"/>',
  pencil: '<path d="M4 20 L6 14 L16 4 L20 8 L10 18 Z" fill="#ffff00" stroke="#000" stroke-width="2"/>',
  brush: '<path d="M18 3 L21 6 L12 14 L10 12 Z" fill="#804000"/><path d="M10 12 q-6 1 -6 9 q7 0 8 -7 Z" fill="#000"/>',
  airbrush: '<rect x="12" y="9" width="7" height="12" fill="#c0c0c0" stroke="#000" stroke-width="2"/><path d="M13 9 V5 h5 v4" fill="none" stroke="#000" stroke-width="2"/><g fill="#000"><rect x="4" y="4" width="2" height="2"/><rect x="7" y="8" width="2" height="2"/><rect x="3" y="10" width="2" height="2"/><rect x="8" y="3" width="2" height="2"/></g>',
  text: '<text x="5" y="20" font-family="Times New Roman" font-weight="700" font-size="20">A</text>',
  line: '<path d="M4 20 L20 4" stroke="#000" stroke-width="2"/>',
  curve: '<path d="M3 18 C 8 2, 14 22, 21 6" fill="none" stroke="#000" stroke-width="2"/>',
  rect: '<rect x="4" y="6" width="16" height="12" fill="none" stroke="#000" stroke-width="2"/>',
  polygon: '<path d="M4 18 L8 5 L17 4 L20 12 L13 20 Z" fill="none" stroke="#000" stroke-width="2"/>',
  ellipse: '<ellipse cx="12" cy="12" rx="9" ry="6" fill="none" stroke="#000" stroke-width="2"/>',
  roundRect: '<rect x="4" y="6" width="16" height="12" rx="4" fill="none" stroke="#000" stroke-width="2"/>',
};

const CSS = `
  body{background:#008080;font-family:'Pixelify Sans',monospace;color:#000}
  .raised{background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #000;border-bottom:2px solid #000;box-shadow:inset -2px -2px #808080,inset 2px 2px #dfdfdf}
  .sunken{border-top:2px solid #808080;border-left:2px solid #808080;border-right:2px solid #fff;border-bottom:2px solid #fff;box-shadow:inset 2px 2px #000,inset -2px -2px #dfdfdf}
  .win{position:absolute;left:22px;top:22px;right:22px;bottom:22px;padding:4px}
  .title{position:absolute;left:6px;right:6px;top:6px;height:44px;background:linear-gradient(90deg,#000080,#1084d0);
         color:#fff;font:700 24px 'Open Sans',sans-serif;display:flex;align-items:center;padding-left:12px;gap:10px}
  .title .ico{width:26px;height:26px;background:#fff;border:2px solid #000;position:relative}
  .title .ico:after{content:'';position:absolute;left:4px;top:4px;width:12px;height:12px;background:#ff0000;box-shadow:6px 6px 0 #0000ff}
  .btns{position:absolute;right:6px;top:7px;display:flex;gap:4px}
  .btns div{width:34px;height:30px;font:700 22px 'Pixelify Sans';display:flex;align-items:center;justify-content:center;line-height:1}
  .menu{position:absolute;left:6px;right:6px;top:52px;height:38px;display:flex;gap:26px;padding-left:12px;align-items:center;font:30px 'VT323',monospace}
  .menu span:first-letter{text-decoration:underline}
  .tools{position:absolute;left:8px;top:96px;width:100px;display:grid;grid-template-columns:46px 46px;gap:4px;padding:2px}
  .tools div{width:46px;height:46px;display:flex;align-items:center;justify-content:center}
  .tools div.on{background:#dfdfdf;border-top:2px solid #000;border-left:2px solid #000;border-right:2px solid #fff;border-bottom:2px solid #fff;box-shadow:none}
  .tools svg{width:28px;height:28px}
  .opts{position:absolute;left:16px;top:500px;width:84px;height:120px}
  .area{position:absolute;left:116px;right:8px;top:96px;bottom:142px;background:#808080}
  .canvas{position:absolute;left:10px;top:10px;right:22px;bottom:22px;background:#fff;overflow:hidden}
  .handle{position:absolute;width:8px;height:8px;background:#000080}
  .pal{position:absolute;left:8px;right:8px;bottom:42px;height:94px;display:flex;align-items:center;gap:10px;padding-left:6px}
  .cur{width:78px;height:78px;position:relative;background:#c0c0c0}
  .cur .fg,.cur .bg{position:absolute;width:36px;height:36px;border:2px solid #000}
  .cur .fg{left:10px;top:10px;z-index:2}.cur .bg{left:28px;top:28px;background:#fff}
  .sw{display:grid;grid-template-columns:repeat(14,40px);grid-template-rows:38px 38px;gap:3px}
  .sw div{border-top:2px solid #808080;border-left:2px solid #808080;border-right:2px solid #fff;border-bottom:2px solid #fff}
  .status{position:absolute;left:8px;right:8px;bottom:6px;height:32px;display:flex;gap:6px;font:26px 'VT323',monospace}
  .status div{display:flex;align-items:center;padding:0 10px}
  .status .msg{flex:1}
  .px{font-family:'Pixelify Sans';position:absolute;line-height:1.05}
  .ants{position:absolute;border:3px dashed #000}
`;

function chrome({ title, menu, status, tool, fg, coords, canvas }) {
  const toolOrder = ['freeSelect', 'select', 'eraser', 'fill', 'picker', 'zoom', 'pencil', 'brush', 'airbrush', 'text', 'line', 'curve', 'rect', 'polygon', 'ellipse', 'roundRect'];
  return `
  <div class="win raised">
    <div class="title"><div class="ico"></div>${esc(title)}
      <div class="btns"><div class="raised">_</div><div class="raised">□</div><div class="raised">×</div></div>
    </div>
    <div class="menu">${menu.map((m) => `<span>${esc(m)}</span>`).join('')}</div>
    <div class="tools">${toolOrder.map((t) => `<div class="raised${t === tool ? ' on' : ''}"><svg viewBox="0 0 24 24" shape-rendering="crispEdges">${TOOLS[t]}</svg></div>`).join('')}</div>
    <div class="opts sunken"></div>
    <div class="area sunken"><div class="canvas">${canvas}</div>
      <div class="handle" style="right:12px;bottom:12px"></div><div class="handle" style="right:12px;top:50%"></div><div class="handle" style="left:50%;bottom:12px"></div>
    </div>
    <div class="pal"><div class="cur sunken"><div class="fg" style="background:${fg}"></div><div class="bg"></div></div>
      <div class="sw">${PALETTE.map((c) => `<div style="background:${c}"></div>`).join('')}</div></div>
    <div class="status"><div class="msg sunken">${esc(status)}</div><div class="sunken" style="width:150px">${esc(coords)}</div><div class="sunken" style="width:120px"></div></div>
  </div>`;
}

// Clumsy "hand-drawn" points for curves: small offsets around the given points.
function wobble(points, amp, r) {
  return points.map(([x, y]) => `${Math.round(x + (r() - 0.5) * amp)},${Math.round(y + (r() - 0.5) * amp)}`).join(' ');
}

function spray(cx, cy, radius, n, color, r) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * radius;
    out += `<rect x="${Math.round(cx + Math.cos(a) * d)}" y="${Math.round(cy + Math.sin(a) * d)}" width="4" height="4" fill="${color}"/>`;
  }
  return out;
}

function yarnAndBag() {
  const r = rng(27);
  const ring = (cx, cy, rx, ry, n = 20) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });
  // ball of yarn: a circle with a few clumsy "threads" across it
  const ball = ring(250, 640, 150, 145);
  const threads = [
    [[130, 560], [210, 520], [300, 530], [370, 590]],
    [[115, 640], [200, 600], [300, 610], [390, 660]],
    [[130, 720], [220, 690], [310, 700], [370, 750]],
    [[200, 505], [180, 600], [190, 700], [230, 785]],
  ].map((pts) => `<polyline points="${wobble(pts, 10, r)}" fill="none" stroke="#ff8040" stroke-width="7"/>`).join('');
  // a loose thread from the ball to the bag
  const strand = [[390, 700], [450, 760], [500, 720], [540, 780], [590, 760]];
  // bag: a trapezoid with stripes and a handle
  const bag = [[560, 610], [830, 610], [860, 860], [530, 860]];
  const stripes = [650, 700, 750, 800].map((y, i) =>
    `<polygon points="${555 - i * 6},${y} ${835 + i * 6},${y} ${838 + i * 6},${y + 22} ${552 - i * 6},${y + 22}" fill="${i % 2 ? '#ffff80' : '#804000'}"/>`).join('');
  return `
  <svg class="px" style="left:0;top:0" width="900" height="1080" viewBox="0 0 900 1080" shape-rendering="crispEdges">
    ${spray(700, 380, 150, 200, '#ff80c0', r)}
    <polygon points="${wobble(ball, 14, r)}" fill="#800000" stroke="#000" stroke-width="6"/>
    ${threads}
    <polyline points="${wobble(strand, 12, r)}" fill="none" stroke="#800000" stroke-width="7"/>
    <line x1="300" y1="470" x2="500" y2="300" stroke="#000" stroke-width="20"/>
    <line x1="300" y1="470" x2="500" y2="300" stroke="#c0c0c0" stroke-width="10"/>
    <polyline points="500,300 522,286 515,262 498,270" fill="none" stroke="#000" stroke-width="8"/>
    <path d="M610 612 C 610 470, 780 470, 780 612" fill="none" stroke="#000" stroke-width="14"/>
    <path d="M610 612 C 610 470, 780 470, 780 612" fill="none" stroke="#808040" stroke-width="7"/>
    <polygon points="${wobble(bag, 10, r)}" fill="#808040" stroke="#000" stroke-width="6"/>
    ${stripes}
    <polyline points="${wobble([[-10, 900], [120, 880], [260, 905], [420, 878], [600, 900], [760, 882], [900, 898]], 14, r)}" fill="none" stroke="#000" stroke-width="6"/>
  </svg>
  <svg class="px" style="left:745px;top:470px" width="60" height="60" viewBox="0 0 24 24" shape-rendering="crispEdges">${TOOLS.airbrush}</svg>`;
}

export default function post3(copy) {
  const ui = copy.window_ui;
  const [s1, s2, s3] = copy.slides;
  const base = { title: ui.title_bar, menu: ui.menu, status: ui.status_bar };

  const slide1 = chrome({
    ...base, tool: 'airbrush', fg: '#ff80c0', coords: '745,472',
    canvas: `${yarnAndBag()}
      <div class="px" style="left:44px;top:46px;width:800px;font-size:92px;font-weight:700">${esc(s1.headline)}</div>`,
  });

  const slide2 = chrome({
    ...base, tool: 'select', fg: '#0000ff', coords: '388,412',
    canvas: `
      <div class="px" style="left:44px;top:46px;width:800px;font-size:84px;font-weight:700">${esc(s2.headline)}</div>
      <div style="position:absolute;left:120px;top:300px;transform:rotate(-7deg)">
        <svg style="position:absolute;left:-40px;top:-30px" width="620" height="560" shape-rendering="crispEdges">
          <polygon points="18,40 120,8 330,22 560,4 600,180 586,420 540,540 260,520 60,548 8,330" fill="#fff" stroke="#c0c0c0" stroke-width="3"/>
        </svg>
        <div style="position:relative;width:520px;height:500px">${productImg(s2.product, { x: 0, y: 0, w: 520, h: 500 }, 'filter:none')}</div>
        <div class="ants" style="left:-52px;top:-42px;width:644px;height:584px"></div>
      </div>
      <svg class="px" style="left:560px;top:790px" width="200" height="140" shape-rendering="crispEdges">
        <polyline points="180,120 120,90 70,40 30,12" fill="none" stroke="#ff0000" stroke-width="8"/>
        <polyline points="30,12 70,16 52,52" fill="none" stroke="#ff0000" stroke-width="8"/>
      </svg>
      <div class="px" style="left:44px;top:900px;width:800px;font-size:46px;color:#0000ff">${esc(s2.canvas_text)}</div>`,
  });

  // Eraser trail across the end of the word: it erases only part of the letters, so POPUST stays readable.
  const ERASER = 36;
  const trail = Array.from({ length: 23 }, (_, i) => [500 + i * 9, Math.round(132 - i * 1.2 + Math.sin(i / 3) * 4)]);
  const erase = trail.map(([x, y]) => `<rect x="${x}" y="${y}" width="${ERASER}" height="${ERASER}" fill="#fff"/>`).join('');
  const [ex, ey] = trail[trail.length - 1];
  const slide3 = chrome({
    ...base, tool: 'eraser', fg: '#ff0000', coords: '772,438',
    canvas: `
      <div class="px" style="left:44px;top:46px;width:810px;font-size:80px;font-weight:700">${esc(s3.headline)}</div>
      <div style="position:absolute;left:30px;top:330px;width:840px;height:230px">
        <div class="px" style="left:0;top:0;font-size:196px;font-weight:700;color:#ff0000;letter-spacing:4px">POPUST</div>
        <svg style="position:absolute;left:0;top:0" width="840" height="230" shape-rendering="crispEdges">${erase}</svg>
        <div style="position:absolute;left:${ex}px;top:${ey}px;width:${ERASER}px;height:${ERASER}px;border:4px solid #000;background:#fff"></div>
      </div>
      <div class="px" style="left:44px;top:590px;width:800px;font:400 76px/1 'VT323',monospace">${esc(s3.sub)}</div>
      <div style="position:absolute;left:560px;top:760px;transform:rotate(4deg)">
        <div style="background:#fff;padding:14px 18px;border:3px solid #c0c0c0"><img src="${asset('logo.jpg')}" style="width:200px;display:block"></div>
        <div class="ants" style="left:-22px;top:-16px;width:280px;height:276px"></div>
      </div>`,
  });

  return [
    { name: 'post3_slide1', html: page(slide1, CSS) },
    { name: 'post3_slide2', html: page(slide2, CSS) },
    { name: 'post3_slide3', html: page(slide3, CSS) },
  ];
}
