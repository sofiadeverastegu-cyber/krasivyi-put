/* ---------- рисованная карта: краски, рисунки, стиль ----------
   Все рисунки свои и рисуются кодом, поэтому одинаково чёткие на любом экране. */
const THEMES = {
  color:{ land:'#f6dfae', speck:'#d9a95b', town:'#f0cb96', grass:'#d9cf86', wood:'#8f9150', wood2:'#7a7d3f', park:'#c9c67c', sand:'#fbeecb', water:'#a9c6dc', wave:'#6f9dc0', shore:'#fffaf0',
    road:'#fffdf6', edge:'#d8b277', edge2:'#b98a4e', track:'#fff6de', rail:'#8a6a4c', house:'#e9b98a', houseEdge:'#a8703f', ink:'#3a2a20', soft:'#6b4c33', halo:'#fbeccb', wtext:'#2f5f86', border:'#a5543b',
    trip:'#e2432a', trip2:'#fffaf0', direct:'#6b4c33', shield:'#3f6b4f',
    leaf1:'#e0a92c', leaf2:'#d9603a', leaf3:'#a9a23a', fir:'#4b5a2c', trunk:'#4a3222', roof:'#c4452e', roof2:'#3f4d5c', wall:'#fffaf0', wall2:'#e8dcc4', gold:'#eab02f', stone:'#cfc6b8', stone2:'#8d8478', hill:'#a88f5b', hill2:'#7f6b42', snow:'#fffaf0', blue:'#5f93bb', red:'#d9492f' },
  ink:{ land:'#fbfaf7', speck:'#d5d2ca', town:'#efede7', grass:'#f2f1ec', wood:'#dddbd4', wood2:'#c9c6be', park:'#e9e7e1', sand:'#fff', water:'#c3c6c8', wave:'#7d8285', shore:'#fff',
    road:'#fff', edge:'#8f8c86', edge2:'#4c4a47', track:'#fff', rail:'#6b6965', house:'#e4e2dc', houseEdge:'#77746e', ink:'#171615', soft:'#4a4845', halo:'#fff', wtext:'#3d4144', border:'#55524d',
    trip:'#e2432a', trip2:'#fff', direct:'#33312f', shield:'#2b2a28',
    leaf1:'#f1efea', leaf2:'#c4c1ba', leaf3:'#dcd9d2', fir:'#3b3937', trunk:'#1f1e1c', roof:'#33312f', roof2:'#5b5854', wall:'#fff', wall2:'#efede8', gold:'#cfccc5', stone:'#e6e4de', stone2:'#6d6a65', hill:'#c9c6bf', hill2:'#6d6a65', snow:'#fff', blue:'#a9adb0', red:'#4a4845' },
  // «Зефирка»: розовая, бантики, сердечки, сакура
  pink:{ land:'#fde9ee', speck:'#f3b6c8', town:'#fbd9e2', grass:'#fdf1e4', wood:'#f3bccb', wood2:'#e99fb6', park:'#f7cfd9', sand:'#fff6ec', water:'#cfe3f5', wave:'#8fb6dd', shore:'#ffffff',
    road:'#ffffff', edge:'#f0b3c5', edge2:'#dd86a2', track:'#fff7f0', rail:'#c58aa0', house:'#f9cbd6', houseEdge:'#dc93a9', ink:'#5b2740', soft:'#95506f', halo:'#fff4f7', wtext:'#4a77a8', border:'#d2447a',
    trip:'#e8186d', trip2:'#ffffff', direct:'#95506f', shield:'#d2447a', title:'KpPink',
    leaf1:'#ffb3c9', leaf2:'#f58cb0', leaf3:'#ffd0dc', fir:'#8fbfa6', trunk:'#8a4a5e', roof:'#ee6f9b', roof2:'#a98bd0', wall:'#fffafc', wall2:'#fde3ea', gold:'#ffcf6b', stone:'#fbe3ec', stone2:'#d99fb5', hill:'#d9c3ea', hill2:'#a98bc4', snow:'#ffffff', blue:'#a9cdee', red:'#f0427f',
    set:{ wood:['sakura','sakura','hearttree','sakura2','bow'], grass:['flower','flower','heart','hearttree'], field:['heart','flower','flower','bow'], water:'swan' } },
  // «Экспедиция»: вечерний лес, ели, палатки, компас, оранжевый маршрут
  boy:{ land:'#2b3a40', speck:'#4d636a', town:'#35474d', grass:'#30463f', wood:'#1f4b41', wood2:'#2f6553', park:'#28483f', sand:'#5a5a48', water:'#16293a', wave:'#4f7f9c', shore:'#4a6872',
    road:'#d8cba8', edge:'#1a2529', edge2:'#111a1d', track:'#a89d80', rail:'#8b9aa0', house:'#46585e', houseEdge:'#6f858c', ink:'#0f181b', text:'#f4ecd6', soft:'#c9d3cd', halo:'#1c282d', wtext:'#9cc7de', border:'#f0b354',
    trip:'#ff7a1a', trip2:'#10181b', direct:'#f4ecd6', shield:'#1f6a52', title:'KpTitle',
    leaf1:'#d99a35', leaf2:'#c4622d', leaf3:'#6f9150', fir:'#3f8068', trunk:'#c49a68', roof:'#c4522d', roof2:'#3b5a78', wall:'#efe4c8', wall2:'#cdbf9d', gold:'#f0b354', stone:'#a9b3b1', stone2:'#5f6d6e', hill:'#6f8288', hill2:'#3c4c52', snow:'#f4f7f5', blue:'#5f9dbd', red:'#d8602f',
    set:{ wood:['fir1','fir1','fir1','oak3','fir1','tent'], grass:['fir1','oak1','oak3','campfire'], field:['grass','grass','oak3','compass','oak1'], water:'boat' } },
  // «Лавандовый сон»: сирень, звёздочки, бабочки, полумесяц
  lila:{ land:'#efe9fb', speck:'#c3b1ea', town:'#e4daf7', grass:'#e6e6f8', wood:'#cbb9ec', wood2:'#b39ddf', park:'#d9cdf3', sand:'#fff7f2', water:'#b9cdf6', wave:'#7f9be0', shore:'#ffffff',
    road:'#ffffff', edge:'#c7b4ea', edge2:'#9d83d3', track:'#fbf6ff', rail:'#9986c4', house:'#dccdf5', houseEdge:'#a893d6', ink:'#36245f', soft:'#6d57a0', halo:'#f8f4ff', wtext:'#3f5ab0', border:'#8a3fc0',
    trip:'#c2189a', trip2:'#ffffff', direct:'#6d57a0', shield:'#7a56c4', title:'KpLila',
    leaf1:'#c9a7f2', leaf2:'#a98ae6', leaf3:'#f2b8e2', fir:'#7d8fd0', trunk:'#5a4585', roof:'#8d6bd8', roof2:'#5f6fc4', wall:'#fffcff', wall2:'#ece3fb', gold:'#ffd77a', stone:'#eae2fa', stone2:'#ab98d4', hill:'#b7a8e6', hill2:'#7d6bbd', snow:'#ffffff', blue:'#a9c6f7', red:'#e46cc0',
    set:{ wood:['sakura','sakura2','fir1','sakura','fir1'], grass:['lavender','lavender','butterfly','star'], field:['star','lavender','star','butterfly'], water:'moonboat' } },
  // «Вишенка»: сливочная с вишнёвым, клетка, вишни и банты
  cherry:{ land:'#fff5e6', speck:'#ecc9ab', town:'#fde4d6', grass:'#f3efd3', wood:'#d3ddb0', wood2:'#b4c588', park:'#e3e8c4', sand:'#fffaf0', water:'#c4e2e6', wave:'#7fb6be', shore:'#ffffff',
    road:'#ffffff', edge:'#ecb9a8', edge2:'#cf7f74', track:'#fffaf0', rail:'#b07a6d', house:'#f9cdbf', houseEdge:'#d4897a', ink:'#4c1a22', soft:'#86444a', halo:'#fffaf0', wtext:'#2f7480', border:'#b3202f',
    trip:'#d0112b', trip2:'#ffffff', direct:'#86444a', shield:'#b3202f', title:'KpCherry',
    leaf1:'#f7a8b0', leaf2:'#a9c27a', leaf3:'#fbc9c9', fir:'#7fa36a', trunk:'#6e3a34', roof:'#cf2338', roof2:'#7a2f3b', wall:'#fffdf8', wall2:'#fbe6d8', gold:'#f8c65a', stone:'#fbeadb', stone2:'#cf9f8c', hill:'#e2c3a4', hill2:'#a97c5e', snow:'#ffffff', blue:'#a8d3da', red:'#d8203a',
    set:{ wood:['cherrytree','cherrytree','oak2','sakura','cherrytree'], grass:['cherries','flower','bow','flower'], field:['cherries','bow','flower','cherries'], water:'swan' } },
};
for (const k of ['color','ink']) THEMES[k].title = 'KpTitle';
let theme = 'color'; const C = new Proxy({}, { get:(_, k) => THEMES[theme][k] ?? (k === 'text' ? THEMES[theme].ink : undefined) });

const rnd = n => { let s = n * 2654435761 >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; };
// Рисунок в поле w×h: f(g) получает кисть с короткими командами
function sketch(w, h, f, k = w > 90 && h > 90 && w < 110 ? 7 : 3) {
  const c = document.createElement('canvas'); c.width = w * k; c.height = h * k; const x = c.getContext('2d'); x.scale(k, k); x.lineCap = x.lineJoin = 'round';
  const g = { x, p(d, fill, stroke, lw = 1.6) { const q = new Path2D(d); if (fill) { x.fillStyle = fill; x.fill(q); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(q); } return g; },
    blob(cx, cy, rx, ry, fill, seed = 1, n = 11, a = .09) { const r = rnd(seed), P = []; for (let i = 0; i < n; i++) { const t = i / n * 6.283, q = 1 - a + r() * a * 2; P.push([cx + Math.cos(t) * rx * q, cy + Math.sin(t) * ry * q]); }
      x.beginPath(); for (let i = 0; i < n; i++) { const A = P[i], B = P[(i + 1) % n], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; i ? x.quadraticCurveTo(A[0], A[1], m[0], m[1]) : x.moveTo((P[n-1][0] + A[0]) / 2, (P[n-1][1] + A[1]) / 2) || x.quadraticCurveTo(A[0], A[1], m[0], m[1]); } x.closePath(); x.fillStyle = fill; x.fill(); return g; },
    dots(cx, cy, rx, ry, col, n, seed = 1, s = .7) { const r = rnd(seed); x.fillStyle = col; for (let i = 0; i < n; i++) { const t = r() * 6.283, q = Math.sqrt(r()); x.beginPath(); x.arc(cx + Math.cos(t) * rx * q, cy + Math.sin(t) * ry * q, s * (.5 + r()), 0, 7); x.fill(); } return g; } };
  f(g); return c;
}
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(full(a).slice(i, i + 2), 16) * (1 - t) + parseInt(full(b).slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const full = c => c.length === 4 ? '#' + [...c.slice(1)].map(x => x + x).join('') : c;
const leafy = (col, seed) => g => { const o = C.trunk, d = mix(col, C.ink, .3);
  g.blob(20, 18, 16, 15, col, seed).dots(20, 18, 14, 13, d, 46, seed, .6).dots(16, 13, 9, 7, mix(col, '#ffffff', .5), 16, seed + 3, .7)
   .p('M20 45C20.600 38 20 30 20 12M20 32C16 29 13 26 11 22M20 28C24 26 27 23 29 18M20 22C17 20 16 17 15 13M20 20C22 18 23 16 24 12', null, o, 1.5).p('M18.300 45.500C19.300 41 19.200 37 19.300 33H20.900C20.900 38 21.200 42 22 45.500Z', o); };
const fir = seed => g => { const c = C.fir, l = mix(c, '#ffffff', .45); g.p('M17 47V38', null, C.trunk, 2.6);
  for (const [y, w, h] of [[24, 15, 17], [14, 12, 15], [4, 8.500, 14]]) g.p(`M17 ${y - 2}C${17 + w * .4} ${y + h * .6} ${17 + w * .8} ${y + h * .9} ${17 + w} ${y + h}C${17 + w * .6} ${y + h - 2.500} ${17 + w * .4} ${y + h - 1} 17 ${y + h - 2}C${17 - w * .4} ${y + h - 1} ${17 - w * .6} ${y + h - 2.500} ${17 - w} ${y + h}C${17 - w * .8} ${y + h * .9} ${17 - w * .4} ${y + h * .6} 17 ${y - 2}Z`, c);
  g.p('M17 8V36M17 17L13 21M17 17L21 21M17 26L11.500 31M17 26L22.500 31', null, l, 1); };
const house = (roof, wall, door) => g => { const k = C.ink; g.p('M5 17L6 34H29L29 17Z', wall, k, 1.3).p('M2.500 18.500L10 6.500H25L32 18.500Z', roof, k, 1.3).p('M8 14H27M10 10.500H25', null, mix(roof, '#ffffff', .4), .8).p('M22 7V2.500H26V9', C.wall2, k, 1.2).p('M9 34V25C9 23.500 14 23.500 14 25V34Z', door, k, 1).p('M18.500 22H24.500V28H18.500ZM21.500 22V28M18.500 25H24.500', C.blue, k, .9); };
const cross = (x, y, k = 1) => `M${x} ${y}V${y + 7 * k}M${x - 2.500 * k} ${y + 2.300 * k}H${x + 2.500 * k}`;
const BOW = (x, y, k = 1, c = C.red) => g => { const l = mix(c, '#ffffff', .35), o = mix(c, C.ink, .45); g.x.save(); g.x.translate(x, y); g.x.scale(k, k);
  g.p('M-1 2C-4 8 -8 12 -11 14L-6.500 14.500L-5 18.500C-2 14 0 8 0 3ZM1 2C4 8 8 12 11 14L6.500 14.500L5 18.500C2 14 0 8 0 3Z', c, o, 1).p('M0 0C-5 -8 -14 -10 -15 -5C-16 0 -14 6 -11 6C-7 6 -3 3 0 0ZM0 0C5 -8 14 -10 15 -5C16 0 14 6 11 6C7 6 3 3 0 0Z', l, o, 1.100).p('M-4 -.500C-7 -3 -10 -4 -12 -3.500M4 -.500C7 -3 10 -4 12 -3.500M-4 1.500L-9 3M4 1.500L9 3', null, o, .8).p('M-3 -2.500C-1 -4 1 -4 3 -2.500C4 0 4 2 3 3.500C1 4.500 -1 4.500 -3 3.500C-4 2 -4 0 -3 -2.500Z', c, o, 1); g.x.restore(); return g; };
const HEART = 'M0 6C-9 0 -7 -8 -2.500 -7C-1 -6.700 0 -5 0 -4C0 -5 1 -6.700 2.500 -7C7 -8 9 0 0 6Z', STAR = 'M0 -8C.8 -2 2 -.8 8 0C2 .8 .8 2 0 8C-.8 2 -2 .8 -8 0C-2 -.8 -.8 -2 0 -8Z';
const at2 = (g, x, y, k, f) => { g.x.save(); g.x.translate(x, y); g.x.scale(k, k); f(g); g.x.restore(); return g; };
const petal = (g, x, y, r, c, mid) => { for (let i = 0; i < 5; i++) { const a = i * 1.257 - 1.57; g.x.beginPath(); g.x.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .72, 0, 7); g.x.fillStyle = c; g.x.fill(); } g.x.beginPath(); g.x.arc(x, y, r * .55, 0, 7); g.x.fillStyle = mid; g.x.fill(); return g; };
const bloom = (col, seed) => g => { const o = C.trunk, l = mix(col, '#ffffff', .55), d = mix(col, C.red, .3); g.p('M20 46C20.500 38 20 32 20 24M20 34C16 31 13 28 11 25M20 31C24 28 27 25 29 22', null, o, 2.200);
  g.blob(12, 20, 10, 9, d, seed, 9).blob(28, 19, 10, 9.500, d, seed + 1, 9).blob(20, 13, 13, 11, col, seed + 2, 10).blob(13, 18, 8, 7, col, seed + 3, 9).blob(27, 17, 8, 7, col, seed + 4, 9).dots(20, 15, 15, 10, l, 34, seed, 1); const r = rnd(seed + 7); for (let i = 0; i < 5; i++) petal(g, 9 + r() * 22, 7 + r() * 16, 1.500, '#ffffff', C.gold); };
const ART = {
  oak1:[40, 47, g => leafy(C.leaf1, 3)(g)], oak2:[40, 47, g => leafy(C.leaf2, 8)(g)], oak3:[40, 47, g => leafy(C.leaf3, 5)(g)],
  fir1:[34, 48, g => fir(1)(g)],
  home1:[35, 36, g => house(C.roof, C.wall, C.red)(g)], home2:[35, 36, g => house(C.roof2, C.wall, C.gold)(g)],
  home3:[26, 42, g => { const k = C.ink; g.p('M4 16V39H22V16Z', C.wall, k, 1.3).p('M2 17L13 3L24 17Z', C.roof, k, 1.3).p('M7 20H11V25H7ZM15 20H19V25H15ZM7 29H11V33H7Z', C.blue, k, .9).p('M14.500 39V30H19.500V39', C.roof2, k, 1); }],
  waves:[30, 14, g => g.p('M2 5C5 1.500 7 1.500 9 5C11 1.500 14 1.500 16 5M13 11C16 7.500 18 7.500 20 11C22 7.500 25 7.500 27 11', null, C.wave, 1.5)],
  boat:[34, 36, g => { const k = C.ink; g.p('M16 3V25', null, k, 1.5).p('M17.500 4C25 10 28 16 28.500 22H17.500Z', C.wall, k, 1.1).p('M14.500 8C10 13 8 18 7 22H14.500Z', C.red, k, 1.1).p('M3 25H31C29 31 26 32 22 32H11C7 32 4 29 3 25Z', C.roof, k, 1.2); }],
  grass:[18, 10, g => g.p('M3 9C3 6 2 4 1 3M5 9C5 5 6 3 7 1M8 9C9 6 10 5 12 4', null, mix(C.wood, C.land, .25), 1.2)],
  hill:[52, 38, g => { const k = C.hill2; g.p('M2 36C8 26 13 15 19 6C24 14 26 18 29 22C32 17 34 14 37 12C42 20 46 29 50 36Z', C.hill, k, 1.4).p('M19 6C15 12 13 16 11.500 20L15 17.500L18 21L21 17L25 19.500C23 14 21 9 19 6Z', C.snow, k, 1).p('M34 21L37 12L42 22M22 27L18 34M32 28L29 34M41 28L43 34', null, k, 1).dots(26, 30, 18, 5, k, 26, 4, .6); }],
  // места по категориям
  history:[52, 52, g => { const k = C.ink, s = C.stone; g.p('M6 24V48H46V24Z', s, k, 1.4).p('M4 14H14V48H4ZM38 14H48V48H38Z', mix(s, '#ffffff', .35), k, 1.4).p('M19 10H33V48H19Z', mix(s, '#ffffff', .2), k, 1.4)
    .p('M2.500 15L9 3L15.500 15ZM36.500 15L43 3L49.500 15Z', C.roof, k, 1.3).p('M17 11H20V7.500H23.500V11H28.500V7.500H32V11H35V14H17Z', s, k, 1.2).p('M22 48V37C22 32 30 32 30 37V48Z', C.trunk, k, 1).p('M26 7.500V1M26 1.500L33 3.500L26 5.500', C.gold, k, 1.1)
    .p('M7.500 21V25M42 21V25M7.500 32V36M42 32V36M24 20V24M28.500 20V24', null, k, 2).p('M16 30H18M34 40H36M15 42H17M33 28H35M21 28H23.500M28 29H31', null, C.stone2, 1.1); }],
  spirit:[46, 56, g => { const k = C.ink; g.p('M6 32H40V52H6Z', C.wall, k, 1.4).p('M3 33L11 24H35L43 33Z', C.roof, k, 1.3).p('M16 14H30V25H16Z', C.wall, k, 1.3).p('M14 15C14 6 32 6 32 15Z', C.gold, k, 1.3).p(cross(23, .8), null, k, 1.5).p('M20 17V22M26 17V22', null, k, 1.8)
    .p('M19 52V43C19 37 27 37 27 43V52Z', C.roof2, k, 1.1).p('M11 46V41C11 38 15 38 15 41V46ZM31 46V41C31 38 35 38 35 41V46Z', C.blue, k, 1).p('M7 35.500H39', null, C.stone2, 1); }],
  water:[52, 48, g => { const k = C.ink; g.p('M3 44C3 30 6 14 11 7L20 6V44ZM49 44C49 32 46 16 41 9L32 7V44Z', C.hill, k, 1.4).p('M18 6C22 4.500 30 4.500 34 7V40H18Z', C.water, k, 1.2).p('M22 9V34M26 8V38M30 10V32', null, C.wall, 1.7).p('M8 40C12 35 16 40 20 37C24 34 28 39 32 36.500C37 35 42 38 45 41C44 46 8 46 8 40Z', C.wall, C.blue, 1.4).dots(26, 41, 14, 2.500, C.blue, 12, 2, .9).p('M8 24L12 20M44 25L40 21M7 33L11 31', null, C.hill2, 1.2); }],
  nature:[56, 46, g => { const k = C.ink; g.p('M2 43C9 31 15 17 21 6C26 14 29 20 32 25C35 20 38 16 40 14C46 23 51 34 54 43Z', C.hill, k, 1.4).p('M21 6C17 13 15 17 13 22L17 19L20 23.500L24 19L28.500 21.500C26 15 23 10 21 6Z', C.snow, k, 1.1).p('M40 14L36 22M44 28L46 36M24 30L20 38', null, C.hill2, 1.2).p('M10 43L14 32L18 43ZM16 43L20 34L24 43ZM40 43L44 33L48 43Z', C.fir, k, .9); }],
  view:[50, 52, g => { const k = C.ink; g.p('M3 49C10 38 38 38 47 49Z', C.wood, k, 1.3).p('M24 43V8', null, C.trunk, 3).p('M8 10H31L36 14.500L31 19H8Z', C.wall, k, 1.3).p('M42 23H18L13 27.500L18 32H42Z', C.gold, k, 1.3).p('M12 14.500H28M21 27.500H37', null, C.soft, 1.3).p('M24 5L25.500 2L27 5Z', C.red, k, 1); }],
  odd:[52, 50, g => { const k = C.ink; g.p('M6 24L4 46H48L46 24Z', C.wall, k, 1.3).p('M11 24L10 46H17L18 24ZM34 24L35 46H42L41 24Z', C.red, null).p('M26 6C20 15 11 21 3 24C10 28 14 25 18 24.500C23 28 29 28 34 24.500C39 25 43 28 49 24C41 21 32 15 26 6Z', C.red, k, 1.4).p('M26 6C24 14 21 20 18 24.500C23 28 29 28 34 24.500C31 20 28 14 26 6Z', C.gold, k, 1.1).p('M20 46C21 38 23 33 26 29C29 33 31 38 32 46Z', C.trunk, k, 1).p('M26 6V1M26 1.500L33 3.500L26 5.500', C.gold, k, 1.1).p('M4 46H48', null, k, 1.5); }],
  // уточнения внутри категорий: чтобы музей не выглядел крепостью, а парк горой
  museum:[52, 44, g => { const k = C.ink; g.p('M4 40H48V43H4ZM8 18H44V40H8Z', C.wall, k, 1.3).p('M4 18L26 4L48 18Z', C.roof, k, 1.4).p('M12 20H16V39H12ZM20 20H24V39H20ZM28 20H32V39H28ZM36 20H40V39H36Z', C.wall2, k, 1.1).p('M26 9.500A3 3 0 1 0 26.100 9.500Z', C.gold, k, 1); }],
  monument:[34, 54, g => { const k = C.ink; g.p('M4 51V46H30V51ZM8 46V40H26V46Z', C.stone, k, 1.3).p('M13 40L14.500 14H19.500L21 40Z', mix(C.stone, '#ffffff', .4), k, 1.3).p('M17 2L19 7L24 7.400L20.200 10.600L21.500 15.500L17 12.800L12.500 15.500L13.800 10.600L10 7.400L15 7Z', C.gold, k, 1.1).p('M12 43H22M16 24V34', null, C.stone2, 1.1); }],
  bridge:[62, 34, g => { const k = C.ink; g.p('M2 30C10 26 14 33 22 29C30 26 34 33 42 29C50 26 54 32 60 29', null, C.blue, 2).p('M3 25C12 8 50 8 59 25H51C49 17 40 15 37 24H25C22 15 13 17 11 25Z', C.roof, k, 1.4).p('M3 19C14 2 48 2 59 19M12 12V17M21 7V12M31 5.500V11M41 7V12M50 12V17', null, k, 1.500); }],
  mosque:[50, 54, g => { const k = C.ink; g.p('M4 32H36V50H4Z', C.wall, k, 1.4).p('M7 32C5 14 35 14 33 32Z', C.blue, k, 1.4).p('M41 50V14H46V50Z', C.wall, k, 1.3).p('M39.500 14L43.500 4L47.500 14ZM39.500 24H47.500', C.blue, k, 1.200).p('M20 18V13M22 9A3 3 0 1 0 22 13.500A2.400 2.400 0 1 1 22 9Z', C.gold, k, .9).p('M15 50V42C15 35 25 35 25 42V50Z', C.roof2, k, 1.1); }],
  lake:[56, 40, g => { const k = C.ink; g.blob(28, 28, 26, 10.500, C.water, 6, 13, .08).p('M9 27q3 -3.500 6 0q3 -3.500 6 0M34 32q3 -3.500 6 0q3 -3.500 6 0M12 33q2.500 -3 5 0', null, C.wave, 1.4).p('M28 5V24', null, k, 1.4).p('M29.500 6C36 11 38 16 38 21H29.500Z', C.wall, k, 1.1).p('M26.500 9C22 13 20 17 19.500 21H26.500Z', C.red, k, 1.1).p('M17 24H41C39 29 36 30 33 30H24C20 30 18 28 17 24Z', C.roof, k, 1.2); }],
  park:[54, 46, g => { const x = g.x; x.save(); x.translate(-1, 0); leafy(C.leaf3, 5)(g); x.restore(); x.save(); x.translate(26, 8); x.scale(.8, .8); leafy(C.leaf1, 3)(g); x.restore(); g.p('M14 45V38H38V45M12 38H40M14 41.500H38', null, C.ink, 1.700); }],
  cave:[52, 42, g => { const k = C.ink; g.p('M3 39C5 22 14 6 27 5C40 6 47 22 49 39Z', C.hill, k, 1.4).p('M15 39C14 26 19 18 26 18C34 18 38 27 37 39Z', C.trunk, k, 1.1).p('M20 21L21.500 27L23.500 19.500M28 18.500L30 26L32 21', C.hill, C.hill2, 1).p('M10 27L14 24M40 20L37 17M42 31L45 30', null, C.hill2, 1.2); }],
  ruins:[52, 42, g => { const k = C.ink; g.p('M4 39V36H48V39ZM8 36V12H14V36ZM21 36V8H27V36ZM35 36V22L38 20L41 23V36Z', mix(C.stone, '#ffffff', .3), k, 1.3).p('M6 12V8H29V4H19V8', C.stone, k, 1.3).p('M10 16V32M24 12V32M38 26V33', null, C.stone2, 1.1).p('M44 36L46 31L50 34L49 36Z', C.stone, k, 1); }],
  palace:[56, 44, g => { const k = C.ink; g.p('M4 20H52V41H4Z', C.wall, k, 1.3).p('M2 20L8 11H48L54 20Z', C.roof, k, 1.3).p('M20 20V9L28 3L36 9V20Z', C.wall, k, 1.3).p('M25 41V32C25 28 31 28 31 32V41Z', C.roof2, k, 1).p('M8 25H12V31H8ZM16 25H20V31H16ZM36 25H40V31H36ZM44 25H48V31H44ZM26 11H30V17H26Z', C.blue, k, .9); }],
  // экспедиция
  tent:[42, 32, g => { const k = C.ink; g.p('M3 29L18 5L39 29Z', C.red, k, 1.300).p('M18 5L11 29H25Z', C.gold, k, 1.100).p('M18 9L15 29H21.500Z', C.ink, null).p('M18 5L16.500 2M18 5L20 2.500', null, C.trunk, 1.600); }],
  campfire:[30, 32, g => { g.p('M15 3C17 9 24 12 23 19C22.500 25 8 25 7 19C6 14 11 13 11 8C14 10 14 7 15 3Z', C.trip, C.ink, 1.100).p('M15 12C16 16 19 17 18.500 20C18 23 12 23 11.500 20C11 17 14 16 15 12Z', C.gold, null).p('M5 28L25 23M5 23L25 28', null, C.trunk, 3); }],
  compass:[34, 34, g => { const k = C.ink; g.p('M17 2A15 15 0 1 0 17.100 2Z', C.wall, k, 1.500).p('M17 5.500A11.500 11.500 0 1 0 17.100 5.500Z', null, C.stone2, 1).p('M17 6L20.500 17H13.500Z', C.red, k, .9).p('M17 28L13.500 17H20.500Z', C.roof2, k, .9); }],
  // нежные украшения
  sakura:[40, 47, g => bloom(C.leaf1, 3)(g)], sakura2:[40, 47, g => bloom(C.leaf2, 9)(g)],
  hearttree:[40, 48, g => { g.p('M20 47V30M20 38L14 32M20 36L26 30', null, C.trunk, 2.200); at2(g, 20, 19, 2.250, g => g.p(HEART, C.leaf2, mix(C.leaf2, C.ink, .35), .55)); g.dots(15, 14, 6, 5, mix(C.leaf2, '#ffffff', .65), 12, 4, 1).dots(25, 20, 6, 6, mix(C.leaf2, C.red, .4), 9, 8, .9); }],
  cherrytree:[40, 47, g => { const c = C.leaf2; g.p('M20 46C20.500 38 20 32 20 24M20 34L12 26M20 31L28 24', null, C.trunk, 2.200).blob(20, 17, 16, 14, c, 4, 11).dots(16, 12, 9, 7, mix(c, '#ffffff', .5), 20, 5, .8); for (const [x, y] of [[11, 17], [19, 10], [27, 15], [22, 21], [14, 24], [29, 23]]) { g.x.beginPath(); g.x.arc(x, y, 2.300, 0, 7); g.x.fillStyle = C.red; g.x.fill(); g.x.beginPath(); g.x.arc(x - .8, y - .8, .6, 0, 7); g.x.fillStyle = '#fff'; g.x.fill(); } }],
  bow:[36, 34, g => BOW(18, 12, 1)(g)], heart:[20, 18, g => at2(g, 10, 9.500, 1.050, g => g.p(HEART, C.red, null).p('M-4 -4C-5 -3 -5 -2 -4.500 -1', null, '#fff', 1.2))],
  star:[22, 22, g => { at2(g, 9, 12, 1, g => g.p(STAR, C.gold, mix(C.gold, C.ink, .3), .7)); at2(g, 17.500, 5, .45, g => g.p(STAR, C.red)); }],
  flower:[20, 26, g => { g.p('M10 25C10.500 20 10 16 10 11M10 20C7 20 5 18 4 16C8 15.500 10 17 10 20Z', C.fir, C.fir, 1.300); petal(g, 10, 8, 4, C.leaf1, C.gold); }],
  lavender:[24, 30, g => { g.p('M7 29C8 22 7 16 6 9M12 29V8M17 29C16 22 17 16 18 10', null, C.fir, 1.300); for (const [x, y] of [[6, 5], [12, 3], [18, 6]]) for (let i = 0; i < 5; i++) g.blob(x + (i % 2 ? 1.300 : -1.300), y + i * 2.700, 2.100, 1.700, i % 2 ? C.leaf2 : C.leaf1, i + x, 7); }],
  butterfly:[28, 24, g => { const o = mix(C.leaf2, C.ink, .4); g.p('M14 12C9 1 1 2 3 9C4 13 9 14 14 12ZM14 12C19 1 27 2 25 9C24 13 19 14 14 12Z', C.leaf3, o, 1).p('M14 12C8 13 5 18 8 21C11 22 13 17 14 12ZM14 12C20 13 23 18 20 21C17 22 15 17 14 12Z', C.leaf2, o, 1).p('M14 8V18M14 8L11.500 4M14 8L16.500 4', null, C.ink, 1.200); }],
  cherries:[28, 30, g => { g.p('M9 20C10 12 14 6 20 3C18 9 19 14 20 18', null, C.fir, 1.600).p('M20 3C24 1 27 3 27 6C23 8 21 6 20 3Z', C.fir, null); for (const [x, y] of [[8.500, 22.500], [20, 21]]) { g.x.beginPath(); g.x.arc(x, y, 5.800, 0, 7); g.x.fillStyle = C.red; g.x.fill(); g.p(`M${x - 3} ${y - 1}C${x - 3} ${y - 3} ${x - 1.500} ${y - 3.500} ${x - .5} ${y - 3.500}`, null, '#fff', 1.300); } }],
  swan:[40, 34, g => { const o = mix(C.wave, C.ink, .3); g.p('M4 27q4 -3 8 0q4 -3 8 0q4 -3 8 0q4 -3 8 0', null, C.wave, 1.400).p('M8 24C5 18 10 15 16 16C20 16.500 23 17 25 16C29 13 22 10 24 5C26 1 32 2 32 7L36 9L31.500 10C31 7 29 6 28.500 8C28 12 33 15 31 20C30 23 27 25 23 25H13C10 25 9 25 8 24Z', '#fff', o, 1.100).p('M10 19C14 17 19 19 22 21C18 23 13 23 10 19Z', C.wall2, o, .8).p('M32 7L36.500 9L31.500 10Z', C.gold, null); g.x.fillStyle = C.ink; g.x.fillRect(29.500, 5, 1.300, 1.300); at2(g, 27, 15, .3, BOW(0, 0, 1)); }],
  moonboat:[38, 40, g => { g.p('M8 14C6 28 26 34 34 20C30 24 18 25 16 14C15 9 17 5 20 3C13 3 8.500 8 8 14Z', C.gold, mix(C.gold, C.ink, .35), 1.100).p('M5 35q4 -3 8 0q4 -3 8 0q4 -3 8 0', null, C.wave, 1.400); at2(g, 27, 10, .6, g => g.p(STAR, '#fff', C.wave, .8)); }],
  // для дороги
  arrow:[24, 12, g => g.p('M3 6H20M15 2.500L20 6L15 9.500', null, C.edge2, 1.8)],
  fuel:[22, 22, g => g.p('M2 11C2 3 20 2 20 11C20 20 2 20 2 11Z', C.wall, C.ink, 1.2).p('M7 16V7H12V16ZM12 9L15 11V15', C.red, C.ink, 1.2)],
  parking:[22, 22, g => { g.p('M3 3.500L19 3L19 19L3.500 19Z', '#2f6fae', '#fff', 1.4).p('M8.500 16V6.500H12C15.500 6.500 15.500 12 12 12H8.500', null, '#fff', 2); }],
};
// Фактуры: повторяются без видимых швов
const TEX = {
  paper:g => { const r = rnd(5); for (let i = 0; i < 90; i++) { g.x.globalAlpha = .12 + r() * .3; g.x.fillStyle = C.speck; g.x.beginPath(); g.x.arc(3 + r() * 122, 3 + r() * 122, .3 + r() * .7, 0, 7); g.x.fill(); } g.x.globalAlpha = .3; g.x.strokeStyle = C.speck; g.x.lineWidth = .6; for (let i = 0; i < 9; i++) { const a = 10 + r() * 105, b = 10 + r() * 105; g.x.beginPath(); g.x.moveTo(a, b); g.x.lineTo(a + r() * 8 - 4, b + r() * 8 - 4); g.x.stroke(); } },
  leaves:g => { const r = rnd(9); for (let i = 0; i < 200; i++) { g.x.globalAlpha = .2 + r() * .4; g.x.fillStyle = r() < .6 ? C.wood2 : mix(C.wood, '#ffffff', .35); g.x.beginPath(); g.x.arc(2 + r() * 124, 2 + r() * 124, .5 + r() * 1.1, 0, 7); g.x.fill(); } },
  ripple:g => { const r = rnd(12); g.x.globalAlpha = .55; for (let y = 0; y < 4; y++) for (let i = 0; i < 3; i++) { const a = 6 + i * 42 + r() * 14 + (y % 2) * 8, b = 10 + y * 31 + r() * 10; g.p(`M${a} ${b}q4 -5 8 0q4 -5 8 0`, null, C.wave, 1.3); } },
};
// Мазок кистью с неровными краями для линии маршрута
const brush = (col, seed) => sketch(96, 16, g => { const r = rnd(seed), A = [], B = [], n = 24; for (let i = 0; i < n; i++) { A.push(1 + r() * 2.200); B.push(15 - r() * 2.200); } A.push(A[0]); B.push(B[0]);
  g.x.beginPath(); A.forEach((y, i) => g.x.lineTo(i * 4, y)); B.reverse().forEach((y, i) => g.x.lineTo(96 - i * 4, y)); g.x.fillStyle = col; g.x.fill();
  g.x.globalAlpha = .16; g.x.strokeStyle = '#fff'; g.x.lineWidth = .8; for (let i = 0; i < 7; i++) { const a = 6 + r() * 60, y = 4 + r() * 8; g.x.beginPath(); g.x.moveTo(a, y); g.x.lineTo(a + 10 + r() * 14, y + r() - .5); g.x.stroke(); } }, 2);
const artURL = {}; const artImg = k => artURL[theme + k] ??= sketch(ART[k][0], ART[k][1], ART[k][2]).toDataURL();
function mapImage(id) {
  const [k, n] = id.split(':'), c = k === 'tex' ? sketch(128, 128, TEX[n], 2) : k === 'brush' ? brush(C[n], 7) : ART[n] ? sketch(ART[n][0], ART[n][1], ART[n][2], 2) : null; if (!c) return;
  return [c.getContext('2d').getImageData(0, 0, c.width, c.height), { pixelRatio:2 }];
}

/* ---------- стиль карты ---------- */
const zoomed = (...s) => ['interpolate', ['exponential', 1.5], ['zoom'], ...s];
const HEAVY = ['motorway','trunk','primary','secondary','tertiary'];
function mapStyle(name, data) {
  const S = 'omt', L = [], cls = (...c) => ['match', ['get', 'class'], c, true, false], add = (id, type, layer, o) => L.push({ id, type, source:S, 'source-layer':layer, ...o });
  const poly = ['match', ['geometry-type'], ['Polygon','MultiPolygon'], true, false], ln = ['match', ['geometry-type'], ['LineString','MultiLineString'], true, false], rj = { 'line-cap':'round', 'line-join':'round' };
  L.push({ id:'land', type:'background', paint:{ 'background-color':C.land } }, { id:'paper', type:'background', paint:{ 'background-pattern':'tex:paper' } });
  add('grass', 'fill', 'landcover', { filter:cls('grass','farmland'), paint:{ 'fill-color':C.grass, 'fill-opacity':.55, 'fill-antialias':false } });
  add('sand', 'fill', 'landcover', { filter:cls('sand','ice'), paint:{ 'fill-color':C.sand } });
  add('town', 'fill', 'landuse', { filter:cls('residential','suburb','neighbourhood'), paint:{ 'fill-color':C.town, 'fill-opacity':['interpolate', ['linear'], ['zoom'], 7, .9, 14, .45] } });
  add('park', 'fill', 'park', { filter:poly, paint:{ 'fill-color':C.park, 'fill-opacity':.45 } });
  add('wood', 'fill', 'landcover', { filter:cls('wood'), paint:{ 'fill-color':C.wood, 'fill-opacity':['interpolate', ['linear'], ['zoom'], 5, .75, 11, .95] } });
  add('wood-tex', 'fill', 'landcover', { filter:cls('wood'), minzoom:7, paint:{ 'fill-pattern':'tex:leaves' } });
  add('wetland', 'fill', 'landcover', { filter:cls('wetland'), minzoom:10, paint:{ 'fill-color':C.water, 'fill-opacity':.35 } });
  add('river0', 'line', 'waterway', { filter:['!=', ['get','brunnel'], 'tunnel'], minzoom:9, layout:rj, paint:{ 'line-color':C.shore, 'line-opacity':.7, 'line-width':zoomed(9, 2, 14, ['match', ['get','class'], 'river', 11, 5], 18, ['match', ['get','class'], 'river', 40, 14]) } });
  add('river', 'line', 'waterway', { filter:['!=', ['get','brunnel'], 'tunnel'], layout:rj, paint:{ 'line-color':C.water, 'line-width':zoomed(6, ['match', ['get','class'], 'river', 1.5, .1], 9, ['match', ['get','class'], 'river', 2, .6], 14, ['match', ['get','class'], 'river', 7, 2.5], 18, ['match', ['get','class'], 'river', 34, 9]) } });
  add('shore', 'line', 'water', { filter:['!=', ['get','brunnel'], 'tunnel'], layout:rj, paint:{ 'line-color':C.shore, 'line-width':zoomed(6, 1.5, 12, 5, 17, 9) } });
  add('water', 'fill', 'water', { filter:['!=', ['get','brunnel'], 'tunnel'], paint:{ 'fill-color':C.water } });
  add('water-tex', 'fill', 'water', { filter:['!=', ['get','brunnel'], 'tunnel'], minzoom:9, paint:{ 'fill-pattern':'tex:ripple' } });
  add('pier', 'fill', 'transportation', { filter:poly, minzoom:13, paint:{ 'fill-color':C.track, 'fill-opacity':.7 } });
  add('runway', 'line', 'aeroway', { filter:['all', ln, cls('runway','taxiway')], minzoom:10, paint:{ 'line-color':C.stone, 'line-width':zoomed(10, 1, 14, ['match', ['get','class'], 'runway', 12, 3], 18, ['match', ['get','class'], 'runway', 120, 30]) } });
  add('house', 'fill', 'building', { minzoom:13.500, paint:{ 'fill-color':C.house, 'fill-opacity':['interpolate', ['linear'], ['zoom'], 13.500, 0, 14.500, .85] } });
  add('house-ink', 'line', 'building', { minzoom:14.500, layout:rj, paint:{ 'line-color':C.houseEdge, 'line-width':zoomed(14.500, .4, 18, 1.6), 'line-opacity':.8 } });
  // Дороги: сначала тоннели, потом обычные, потом мосты; у каждой светлая полоса с карандашным краем
  const W = { motorway:[2.200, 7, 34], trunk:[1.900, 6.500, 32], primary:[1.600, 6, 30], secondary:[1.100, 5, 27], tertiary:[.700, 4.200, 24], minor:[.1, 2.600, 19], service:[0, 1.200, 11], path:[0, .900, 5] };
  const width = (i, extra) => ['+', extra, ['match', ['get','class'], ...Object.entries(W).flatMap(([k, v]) => [k === 'service' ? ['service','track'] : k === 'path' ? ['path','pedestrian'] : k, ['motorway','trunk','primary'].includes(k) ? ['case', ['==', ['get','ramp'], 1], v[i] * .62, v[i]] : v[i]]), 1]];
  const rank = ['match', ['get','class'], 'motorway', 9, 'trunk', 8, 'primary', 7, 'secondary', 6, 'tertiary', 5, 'minor', 4, 3], seen = ['step', ['zoom'], cls('motorway','trunk'), 7, cls('motorway','trunk','primary'), 8.500, cls('motorway','trunk','primary','secondary'), 10, cls(...HEAVY), 12, cls(...HEAVY, 'minor'), 13.500, cls(...HEAVY, 'minor','service','track'), 14.500, cls(...HEAVY, 'minor','service','track','path','pedestrian','busway')];
  for (const [n, b] of [['tunnel', ['==', ['get','brunnel'], 'tunnel']], ['road', ['!', ['in', ['get','brunnel'], ['literal', ['bridge','tunnel']]]]], ['bridge', ['==', ['get','brunnel'], 'bridge']]]) {
    const filter = seen.map((x, i) => i > 1 && i % 2 === 0 ? ['all', ln, b, x] : x), op = n === 'tunnel' ? .5 : 1, cap = { 'line-cap':n === 'bridge' ? 'butt' : 'round', 'line-join':'round', 'line-sort-key':rank };
    add(n + '0', 'line', 'transportation', { filter, minzoom:5, layout:cap, paint:{ 'line-color':n === 'bridge' ? C.edge2 : ['match', ['get','class'], ['motorway','trunk','primary'], C.edge2, C.edge], 'line-opacity':op, ...(n === 'tunnel' ? { 'line-dasharray':[2, 1.500] } : {}), 'line-width':zoomed(6, width(0, .9), 13, width(1, 1.8), 18, width(2, 3)) } });
    add(n, 'line', 'transportation', { filter, minzoom:5, layout:{ ...cap, 'line-cap':'round' }, paint:{ 'line-color':['match', ['get','class'], ['path','pedestrian','track'], C.track, C.road], 'line-opacity':op, 'line-width':zoomed(6, width(0, 0), 13, width(1, 0), 18, width(2, 0)) } });
  }
  add('rail', 'line', 'transportation', { filter:['all', ln, cls('rail','transit')], minzoom:9, paint:{ 'line-color':C.rail, 'line-width':zoomed(9, .7, 15, 1.6), 'line-opacity':.8 } });
  add('ties', 'line', 'transportation', { filter:['all', ln, cls('rail')], minzoom:11, paint:{ 'line-color':C.rail, 'line-width':zoomed(11, 3, 15, 7), 'line-dasharray':[.3, 2.200], 'line-opacity':.8 } });
  add('border', 'line', 'boundary', { filter:['all', ['==', ['get','admin_level'], 2], ['!=', ['get','maritime'], 1]], layout:rj, paint:{ 'line-color':C.border, 'line-width':zoomed(5, 1.6, 12, 4), 'line-dasharray':[.1, 2.200], 'line-opacity':.9 } });
  const F = { title:[C.title], strong:['KpStrong'], text:['KpText'], hand:['KpHand'] };
  add('oneway', 'symbol', 'transportation', { filter:['all', ln, ['in', ['get','oneway'], ['literal', [1, -1]]], cls(...HEAVY, 'minor')], minzoom:15.500, layout:{ 'symbol-placement':'line', 'symbol-spacing':160, 'icon-image':'art:arrow', 'icon-size':['interpolate', ['linear'], ['zoom'], 15.500, .6, 18, 1], 'icon-rotate':['match', ['get','oneway'], -1, 180, 0], 'icon-rotation-alignment':'map' }, paint:{ 'icon-opacity':.75 } });
  // Рисунки: деревья, домики, волны. Точки для них считает decorate()
  L.push({ id:'decor', type:'symbol', source:'decor', layout:{ 'icon-image':['concat', 'art:', ['get','k']], 'icon-size':['interpolate', ['exponential', 2], ['zoom'], ...Array.from({ length:17 }, (_, i) => [i + 5, ['get','s'], i + 5.999, ['*', ['get','s'], 1.7]]).flat()], 'icon-anchor':'bottom', 'icon-allow-overlap':true, 'icon-ignore-placement':true, 'symbol-z-order':'viewport-y', 'icon-padding':0 } });
  L.push({ id:'direct', type:'line', source:'direct', layout:rj, paint:{ 'line-color':C.direct, 'line-width':3.500, 'line-dasharray':[.2, 2] } });
  L.push({ id:'trip0', type:'line', source:'trip', layout:rj, paint:{ 'line-color':C.trip2, 'line-width':zoomed(6, 9, 13, 13, 18, 26) } });
  L.push({ id:'trip', type:'line', source:'trip', layout:{ 'line-join':'round' }, paint:{ 'line-pattern':'brush:trip', 'line-width':zoomed(6, 6, 13, 9, 18, 19) } });
  L.push({ id:'tripway', type:'symbol', source:'trip', minzoom:12, layout:{ 'symbol-placement':'line', 'symbol-spacing':110, 'icon-image':C.set && theme !== 'boy' ? 'art:chev2' : 'art:chev', 'icon-allow-overlap':true, 'icon-ignore-placement':true, 'icon-size':['interpolate', ['linear'], ['zoom'], 12, .45, 18, 1] } });
  const halo = { 'text-color':C.text, 'text-halo-color':C.halo, 'text-halo-width':1.8 };
  add('t-river', 'symbol', 'waterway', { filter:ln, minzoom:9, layout:{ 'symbol-placement':'line', 'symbol-spacing':420, 'text-field':name, 'text-font':F.hand, 'text-size':zoomed(9, 15, 15, 21), 'text-letter-spacing':.08, 'text-max-angle':35 }, paint:{ 'text-color':C.wtext, 'text-halo-color':C.water, 'text-halo-width':1.500 } });
  add('t-water', 'symbol', 'water_name', { layout:{ 'symbol-placement':'point', 'text-field':name, 'text-font':F.hand, 'text-size':zoomed(6, 14, 14, 23), 'text-max-width':7 }, paint:{ 'text-color':C.wtext, 'text-halo-color':C.water, 'text-halo-width':1.500 } });
  add('t-peak', 'symbol', 'mountain_peak', { filter:['<=', ['get','rank'], 2], minzoom:9, layout:{ 'icon-image':'art:hill', 'icon-size':.62, 'text-field':name, 'text-font':F.hand, 'text-size':15, 'text-anchor':'top', 'text-offset':[0, .8], 'text-max-width':7 }, paint:{ ...halo, 'text-color':C.soft } });
  for (const [id, c, z, a, b] of [['t-minor', ['minor','service','track','path'], 14.500, 12, 16], ['t-major', ['primary','secondary','tertiary','trunk'], 12, 13, 18]])
    add(id, 'symbol', 'transportation_name', { filter:cls(...c), minzoom:z, layout:{ 'symbol-placement':'line', 'symbol-spacing':350, 'text-field':name, 'text-font':id === 't-major' ? F.strong : F.text, 'text-size':zoomed(z, a, 18, b), 'text-letter-spacing':.03 }, paint:{ 'text-color':C.ink, 'text-halo-color':C.road, 'text-halo-width':2 } });
  add('t-ref', 'symbol', 'transportation_name', { filter:['all', ['<=', ['coalesce', ['get','ref_length'], 9], 6], cls('motorway','trunk','primary')], minzoom:8, layout:{ 'symbol-placement':['step', ['zoom'], 'point', 11, 'line'], 'symbol-spacing':420, 'text-field':['get','ref'], 'text-font':F.strong, 'text-size':12, 'text-rotation-alignment':'viewport', 'icon-image':'art:plate', 'icon-text-fit':'both', 'icon-text-fit-padding':[2, 5, 2, 5], 'icon-rotation-alignment':'viewport' }, paint:{ 'text-color':'#fff' } });
  add('poi', 'symbol', 'poi', { filter:['all', cls('fuel','parking')], minzoom:14.500, layout:{ 'icon-image':['match', ['get','class'], 'fuel', 'art:fuel', 'art:parking'], 'icon-size':.85 } });
  add('t-poi', 'symbol', 'poi', { filter:['all', ['<', ['get','rank'], 12], ['!', cls('fuel','parking')]], minzoom:16, layout:{ 'text-field':name, 'text-font':F.text, 'text-size':12.500, 'text-max-width':8 }, paint:{ ...halo, 'text-color':C.soft } });
  const big = n => ['>=', ['coalesce', ['get','n'], 0], n];
  L.push({ id:'places', type:'symbol', source:'places', filter:['step', ['zoom'], big(30), 7, big(16), 8, big(10), 9, big(5), 10, big(2), 11.500, big(0)], layout:{ 'icon-image':['concat', 'art:', ['get','c']], 'icon-size':['interpolate', ['linear'], ['zoom'], 6, .5, 10, .68, 15, .95], 'icon-anchor':'bottom', 'icon-padding':1, 'symbol-sort-key':['-', 0, ['get','n']],
    'text-field':['step', ['zoom'], '', 9.500, ['get','t']], 'text-font':F.hand, 'text-size':['interpolate', ['linear'], ['zoom'], 9, 15, 15, 18], 'text-anchor':'top', 'text-offset':[0, .05], 'text-max-width':8, 'text-line-height':.95, 'text-optional':true }, paint:{ ...halo, 'text-color':C.border } });
  add('t-village', 'symbol', 'place', { filter:cls('village'), minzoom:10, layout:{ 'text-field':name, 'text-font':F.text, 'text-size':zoomed(10, 12, 15, 18), 'text-max-width':8 }, paint:halo });
  add('t-area', 'symbol', 'place', { filter:cls('suburb','quarter','neighbourhood','hamlet'), minzoom:11.500, layout:{ 'text-field':name, 'text-font':F.hand, 'text-size':zoomed(11.500, 15, 16, 21), 'text-max-width':8 }, paint:{ ...halo, 'text-color':C.soft } });
  add('t-town', 'symbol', 'place', { filter:cls('town'), minzoom:7, layout:{ 'text-field':name, 'text-font':F.strong, 'text-size':zoomed(7, 12, 13, 21), 'text-max-width':8 }, paint:halo });
  add('t-city', 'symbol', 'place', { filter:cls('city'), minzoom:4, layout:{ 'text-field':name, 'text-font':F.title, 'text-size':zoomed(5, 21, 8, 29, 13, 44), 'text-max-width':8, 'text-letter-spacing':.04, 'symbol-sort-key':['get','rank'] }, paint:{ ...halo, 'text-halo-width':2.500 } });
  add('t-land', 'symbol', 'place', { filter:cls('country'), maxzoom:8, layout:{ 'text-field':name, 'text-font':F.title, 'text-size':zoomed(4, 20, 7, 34), 'text-letter-spacing':.14, 'text-max-width':7 }, paint:{ ...halo, 'text-color':C.border } });
  const geoj = d => ({ type:'geojson', data:d });
  return { version:8, sources:{ omt:{ type:'vector', url:'https://tiles.openfreemap.org/planet', attribution:'<a href="https://openfreemap.org">OpenFreeMap</a> <a href="https://www.openmaptiles.org/">© OpenMapTiles</a> <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>' }, decor:geoj(data.decor), direct:geoj(data.direct), trip:geoj(data.trip), places:geoj(data.places) }, layers:L };
}
ART.chev = [16, 16, g => g.p('M5 3L11 8L5 13', null, '#fff', 2.600)];
ART.chev2 = [20, 16, g => { g.p('M3 3L8 8L3 13', null, '#fff', 2.600); at2(g, 14.500, 8, .55, g => { g.x.rotate(-Math.PI / 2); g.p(HEART, '#fff'); }); }];
ART.plate = [30, 18, g => g.p('M2 3C10 2 20 2 28 2.500C28.500 7 28.500 11 28 15.500C20 16.500 10 16 2.500 15.500C1.500 11 1.500 7 2 3Z', C.shield)];

/* ---------- где рисовать деревья, домики и волны ----------
   Грубо раскрашиваем видимый кусок карты по видам земли и дорогам, потом ставим рисунки по сетке туда, где есть место.
   На дороги, маршрут и отметки рисунки не попадают. */
const merc = ([x, y]) => [(x + 180) / 360, (1 - Math.log(Math.tan(Math.PI / 4 + y * Math.PI / 360)) / Math.PI) / 2];
const unmerc = (x, y) => [x * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180 / Math.PI];
const maskC = document.createElement('canvas'), maskX = maskC.getContext('2d', { willReadFrequently:true });
let decorAt = null;
function decorate(map, line, force) {
  if (!map.getSource('omt') || !map.getSource('decor')) return;
  const z = Math.floor(map.getZoom()), b = map.getBounds(), A = merc([b.getWest(), b.getNorth()]), B = merc([b.getEast(), b.getSouth()]), w = B[0] - A[0], h = B[1] - A[1], full = 512 * 2 ** z;
  const c = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; if (!force && decorAt && decorAt.z === z && Math.abs(c[0] - decorAt.c[0]) < w * .2 && Math.abs(c[1] - decorAt.c[1]) < h * .2) return;
  if (z < 5 || w * full > 6000) return;
  decorAt = { z, c }; const m = .35, x0 = A[0] - w * m, y0 = A[1] - h * m, W = w * (1 + 2 * m), H = h * (1 + 2 * m), k = Math.min(1, 700 / (Math.max(W, H) * full)) * full; // точек маски на единицу мира
  maskC.width = Math.ceil(W * k); maskC.height = Math.ceil(H * k); const X = maskX, px = k / full; X.fillStyle = '#000'; X.fillRect(0, 0, maskC.width, maskC.height); X.lineJoin = X.lineCap = 'round';
  const ring = r => r.forEach((p, i) => { const q = merc(p), a = (q[0] - x0) * k, d = (q[1] - y0) * k; i ? X.lineTo(a, d) : X.moveTo(a, d); });
  const paint = (layer, filter, col, lw) => { X.beginPath(); for (const f of map.querySourceFeatures('omt', { sourceLayer:layer, filter })) { const g = f.geometry, t = g.type; const R = t === 'Polygon' || t === 'MultiLineString' ? g.coordinates : t === 'MultiPolygon' ? g.coordinates.flat() : t === 'LineString' ? [g.coordinates] : []; if (lw ? !/Line/.test(t) : !/Polygon/.test(t)) continue; R.forEach(ring); }
    if (lw) { X.strokeStyle = col; X.lineWidth = Math.max(1, lw * px); X.stroke(); } else { X.fillStyle = col; X.fill('evenodd'); } };
  const is = (...c) => ['match', ['get','class'], c, true, false];
  paint('landcover', is('grass'), '#400000'); paint('landuse', is('residential'), '#800000'); paint('landcover', is('wood'), '#c00000'); paint('water', ['!=', ['get','brunnel'], 'tunnel'], '#0000ff');
  if (z > 12) paint('building', ['has', 'render_height'], '#00ff00');
  paint('waterway', is('river'), '#00ff00', 12);
  paint('transportation', z < 9 ? is('motorway','trunk') : z < 11 ? is('motorway','trunk','primary','secondary') : z < 13 ? is(...HEAVY) : is(...HEAVY, 'minor','rail'), '#00ff00', z < 9 ? 5 : z < 13 ? 9 : 22);
  if (line?.length > 1) { X.beginPath(); ring(line); X.strokeStyle = '#00ff00'; X.lineWidth = Math.max(2, 30 * px); X.stroke(); }
  X.fillStyle = '#00ff00'; for (const f of map.queryRenderedFeatures({ layers:['places'] })) { const q = merc(f.geometry.coordinates); X.beginPath(); X.arc((q[0] - x0) * k, (q[1] - y0) * k - 12 * px, 26 * px, 0, 7); X.fill(); }
  const D = X.getImageData(0, 0, maskC.width, maskC.height).data, at = (x, y) => { const a = (x - x0) * k | 0, d = (y - y0) * k | 0; if (a < 0 || d < 0 || a >= maskC.width || d >= maskC.height) return null; const i = (d * maskC.width + a) * 4; return [D[i], D[i+1], D[i+2]]; };
  const step = (z < 9 ? 24 : 28) / full, out = [];
  for (let gy = Math.floor(y0 / step); gy * step < y0 + H; gy++) for (let gx = Math.floor(x0 / step); gx * step < x0 + W; gx++) {
    const r = rnd((gx * 73856093 ^ gy * 19349663 ^ z * 83492791) >>> 0), x = (gx + .15 + r() * .7) * step, y = (gy + .15 + r() * .7) * step, u = r(), v = r(), q = at(x, y); if (!q || q[1] > 90) continue;
    const up = at(x, y - 20 / full); if (!up || up[1] > 90) continue; let kind, s = .6 + r() * .2;
    if (q[2] > 128) { if (u < .16 && at(x - 20 / full, y)?.[2] > 128 && at(x + 20 / full, y)?.[2] > 128 && up[2] > 128) { kind = v < (C.set ? .3 : .06) && z > 9 ? 'boat' : 'waves'; s = kind === 'boat' ? .7 : .8; } }
    else if (q[0] > 160) { if (u < .8) { const n = Math.sin(gx * .31) + Math.cos(gy * .27 + gx * .11); kind = n > .35 ? 'fir1' : v < .4 ? 'oak1' : v < .62 ? 'oak2' : v < .85 ? 'oak3' : 'fir1'; if (z < 9) s *= .75; } }
    else if (q[0] > 100) { if (z < 14 && z > 7 && u < .3) { kind = v < .45 ? 'home1' : v < .75 ? 'home2' : 'home3'; s = .5 + r() * .12; } else if (z > 13 && u < .1) kind = v < .5 ? 'oak1' : 'oak3'; }
    else if (q[0] > 40) { if (u < .1) kind = v < .4 ? 'oak1' : v < .7 ? 'oak3' : 'grass'; }
    else if (u < (C.set ? .1 : .05)) kind = v < .3 ? 'oak3' : v < .5 ? 'oak1' : 'grass';
    const T = C.set; if (T && kind) { const pick = a => a[v * a.length | 0]; if (kind === 'boat') { kind = T.water; s = .8; } else if (/^(oak|fir)/.test(kind)) kind = q[0] > 160 ? pick(T.wood) : pick(T.grass); else if (kind === 'grass') kind = pick(T.field); if (/^(bow|heart|star|butterfly|cherries|flower|lavender|tent|campfire|compass)$/.test(kind)) s = .62 + r() * .2; }
    if (kind) out.push({ type:'Feature', properties:{ k:kind, s:+s.toFixed(2) }, geometry:{ type:'Point', coordinates:unmerc(x, y) } });
    if (out.length > 2600) break;
  }
  map.getSource('decor').setData({ type:'FeatureCollection', features:out });
}
