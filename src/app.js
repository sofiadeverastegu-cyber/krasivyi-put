const $ = s => document.querySelector(s);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const API = {
  style: 'https://tiles.openfreemap.org/styles/liberty',
  photon: 'https://photon.komoot.io',
  nominatim: 'https://nominatim.openstreetmap.org',
  valhalla: 'https://valhalla1.openstreetmap.de',
  osrm: 'https://routing.openstreetmap.de',
  motis: 'https://api.transitous.org/api',
  wikidata: 'https://query.wikidata.org/sparql',
  wd: 'https://www.wikidata.org/w/api.php',
  commons: 'https://commons.wikimedia.org/w/api.php',
  overpass: 'https://overpass.private.coffee/api/interpreter',
};
const I = {
  car:'<path d="M4 16v-4l2-5h12l2 5v4M4 12h16M3 16h18v2H3z"/><circle cx="7.5" cy="18.5" r="1.8"/><circle cx="16.5" cy="18.5" r="1.8"/>',
  moto:'<circle cx="5" cy="16" r="3.2"/><circle cx="19" cy="16" r="3.2"/><path d="M5 16l4-6h6l4 6M9 10l3 6h3M14 6h3l2 10"/>',
  scooter:'<circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M8.4 18H15c0-3 1-4 3-4L15 5h-3M5 13h6v5"/>',
  bike:'<circle cx="5.5" cy="16" r="3.8"/><circle cx="18.5" cy="16" r="3.8"/><path d="M5.5 16L9 8h6l3.5 8M9 8l3.5 8L15 8M12.5 16h-7M7.5 8H10M15 8l-.6-2.5H17"/>',
  walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2.4-6L10 12l1.5-4.5 3 3 3 1M11.500 7.500L8 9.500V13M12.400 15l3 2 1 4"/>',
  transit:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l1.500-4M16 21l-1.500-4M8.500 14h.01M15.500 14h.01"/>',
  truck:'<path d="M2 6h12v11H2zM14 10h4.500L22 13.500V17h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17.500" cy="18" r="2"/>',
  nature:'<path d="M2 20L9 7l4 7 2.500-4L22 20z"/>',
  water:'<path d="M3 8c3-3 6 3 9 0s6 3 9 0M3 14c3-3 6 3 9 0s6 3 9 0M3 20c3-3 6 3 9 0s6 3 9 0"/>',
  history:'<path d="M4 21V8h3v3h3V8h4v3h3V8h3v13zM10 21v-4a2 2 0 014 0v4"/>',
  spirit:'<path d="M12 2v5M10 4h4M6 21V13l6-6 6 6v8zM10.500 21v-4h3v4"/>',
  view:'<circle cx="7" cy="16" r="4"/><circle cx="17" cy="16" r="4"/><path d="M11 15h2M4 13L6.500 5H9v8M20 13l-2.500-8H15v8"/>',
  odd:'<path d="M12 3l2.600 5.700 6.200.700-4.600 4.200 1.300 6.100L12 16.600 6.500 19.700l1.300-6.100L3.200 9.400l6.200-.7z"/>',
  loc:'<circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  swap:'<path d="M8 4v15M4 15l4 4 4-4M16 20V5M12 9l4-4 4 4"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
};
const icon = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const MODES = {
  car:{ c:'auto', kmh:65, r:.42, rmax:35 }, moto:{ c:'motorcycle', kmh:60, r:.42, rmax:35 }, scooter:{ c:'motor_scooter', kmh:38, r:.28, rmax:20 },
  bike:{ c:'bicycle', kmh:17, r:.12, rmax:10 }, walk:{ c:'pedestrian', kmh:4.8, r:.035, rmax:4 },
  transit:{ kmh:30, r:.05, rmax:4 }, truck:{ c:'truck', kmh:55, r:.35, rmax:25 },
};
const CATS = ['nature','water','history','spirit','view','odd'];
// Классы Викиданных → категория
const CLS = {
  nature:['Q46169','Q179049','Q23790','Q8502','Q150784','Q35509','Q8072','Q35666','Q107679','Q39816','Q167346','Q1107656','Q473972','Q4421','Q22698'],
  water:['Q34038','Q23397','Q40080','Q124714','Q177380','Q83471','Q131681','Q23442'],
  history:['Q23413','Q57831','Q16560','Q839954','Q109607','Q92026','Q751876','Q1785071','Q676050'],
  spirit:['Q44613','Q2977','Q5393308','Q199451','Q845945','Q44539','Q842402','Q1128397','Q32815'],
  view:['Q6017969','Q1440300','Q39715','Q12518'],
  odd:['Q38720','Q756102','Q860861','Q4989906','Q12280','Q570116','Q194195','Q12570'],
};
const catOf = {}; for (const c in CLS) for (const q of CLS[c]) catOf[q] ??= c;

/* ---------- Telegram и геопозиция ---------- */
const TG = window.Telegram?.WebApp?.initData !== undefined && /^(?!unknown)/.test(Telegram.WebApp.platform || 'unknown') ? Telegram.WebApp : null;
const tgLM = TG?.isVersionAtLeast?.('8.0') ? TG.LocationManager : null;
let tgReady;
// В приложении Telegram геопозицию даёт его LocationManager, в браузере — обычный navigator.geolocation
const tgLoc = async () => {
  await (tgReady ??= new Promise(r => { if (tgLM.isInited) r(); else tgLM.init(r); setTimeout(r, 4000); }));
  if (!tgLM.isLocationAvailable) throw { code:2 };
  return new Promise((ok, no) => { const x = setTimeout(() => no({ code:3 }), 20000);
    tgLM.getLocation(d => { clearTimeout(x); d ? ok({ timestamp:Date.now(), coords:{ longitude:d.longitude, latitude:d.latitude, speed:d.speed, accuracy:d.horizontal_accuracy ?? 30 } }) : no({ code:1 }); }); });
};
const geo = {
  get:o => tgLM ? tgLoc() : new Promise((ok, no) => navigator.geolocation ? navigator.geolocation.getCurrentPosition(ok, no, o) : no({ code:2 })),
  watch(ok, no, o) {
    if (!tgLM) return navigator.geolocation ? { id:navigator.geolocation.watchPosition(ok, no, o) } : (no({ code:2 }), {});
    const w = { on:true }; (async () => { while (w.on) { try { const p = await tgLoc(); if (w.on) ok(p); } catch (e) { if (w.on) no(e); if (e.code === 1) return; } await new Promise(r => setTimeout(r, 2000)); } })(); return w;
  },
  clear(w) { if (!w) return; w.on = false; if (w.id != null) navigator.geolocation.clearWatch(w.id); },
};
if (TG) {
  TG.ready(); TG.expand(); document.documentElement.style.colorScheme = TG.colorScheme === 'dark' ? 'dark' : 'light';
  if (TG.isVersionAtLeast('7.7')) TG.disableVerticalSwipes(); // иначе движение карты вниз закрывает окно
  document.addEventListener('click', e => { const a = e.target.closest('a[target=_blank]'); if (a) { e.preventDefault(); TG.openLink(a.href); } });
}

const st = { from:null, to:null, plan:'go', loop:false, ride:120, ideas:[], mode:'car', cats:new Set(CATS), budget:60, max:3, calm:false, direct:null, trip:null, stops:[], must:[], cands:[], used:new Set(), mine:[], adding:false, busy:0 };

/* ---------- геометрия ---------- */
const R = Math.PI / 180;
function hav(a, b) {
  const x = Math.sin((b[1]-a[1])*R/2)**2 + Math.cos(a[1]*R)*Math.cos(b[1]*R)*Math.sin((b[0]-a[0])*R/2)**2;
  return 12742000 * Math.asin(Math.min(1, Math.sqrt(x)));
}
function decode(s, prec = 6) {
  const out = [], f = 10**prec; let i = 0, la = 0, lo = 0;
  const next = () => { let r = 0, m = 1, b; do { b = s.charCodeAt(i++) - 63; r += (b & 31) * m; m *= 32; } while (b >= 32); return r % 2 ? -(r + 1) / 2 : r / 2; };
  while (i < s.length) { la += next(); lo += next(); out.push([lo / f, la / f]); }
  return out;
}
const cumul = p => { const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i-1] + hav(p[i-1], p[i])); return c; };
// mv: куда едем, в градусах. Участки, идущие навстречу, получают штраф 40 м
function project(line, cum, p, lo = 0, hi = line.length - 1, mv = null) {
  const kx = Math.cos(p[1]*R); let min = Infinity, best = { d:Infinity, at:0, i:lo };
  for (let i = lo; i < hi; i++) {
    const a = line[i], b = line[i+1], dx = (b[0]-a[0])*kx, dy = b[1]-a[1];
    const px = (p[0]-a[0])*kx, py = p[1]-a[1], l = dx*dx + dy*dy;
    const u = l ? Math.max(0, Math.min(1, (px*dx + py*dy) / l)) : 0;
    const d = Math.hypot(px - u*dx, py - u*dy) * 111320;
    const w = mv != null && l && dx * Math.sin(mv * R) + dy * Math.cos(mv * R) < -.2 * Math.sqrt(l) ? d + 40 : d;
    if (w < min) min = w, best = { d, i, at: cum[i] + u * (cum[i+1] - cum[i]), pt:[a[0] + u*(b[0]-a[0]), a[1] + u*(b[1]-a[1])] };
  }
  return best;
}
function sample(line, cum, step) {
  const out = [], total = cum[cum.length-1], n = Math.max(1, Math.ceil(total / step)); let j = 0;
  for (let k = 0; k <= n; k++) {
    const d = total * k / n; while (j < cum.length - 2 && cum[j+1] < d) j++;
    const w = cum[j+1] - cum[j], u = w ? (d - cum[j]) / w : 0;
    out.push([line[j][0] + u*(line[j+1][0]-line[j][0]), line[j][1] + u*(line[j+1][1]-line[j][1])]);
  }
  return out;
}
// WGS-84 → GCJ-02: сдвиг координат, обязательный для китайских карт
function gcj([lon, lat]) {
  const x = lon - 105, y = lat - 35, P = Math.PI, s = Math.sin, q = Math.sqrt(Math.abs(x));
  let a = -100 + 2*x + 3*y + .2*y*y + .1*x*y + .2*q + (20*s(6*x*P) + 20*s(2*x*P) + 20*s(y*P) + 40*s(y/3*P) + 160*s(y/12*P) + 320*s(y*P/30)) * 2/3;
  let o = 300 + x + 2*y + .1*x*x + .1*x*y + .1*q + (20*s(6*x*P) + 20*s(2*x*P) + 20*s(x*P) + 40*s(x/3*P) + 150*s(x/12*P) + 300*s(x/30*P)) * 2/3;
  const e = .00669342162296594323, m = 1 - e * s(lat*R)**2, r = Math.sqrt(m);
  a = a*180 / (6378245*(1-e) / (m*r) * P); o = o*180 / (6378245/r * Math.cos(lat*R) * P);
  return [lon + o, lat + a];
}

/* ---------- сеть ---------- */
async function get(url, opt = {}, ms = 25000) {
  const r = await fetch(url, { ...opt, signal: AbortSignal.timeout(ms) });
  if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status });
  return r.json();
}
// Серверы маршрутов пускают один запрос в секунду с одного адреса, поэтому к каждому своя очередь
const lines_ = {};
function queued(host, url, tries = 2) {
  const q = lines_[host] ??= { tail:Promise.resolve(), next:0 };
  const job = q.tail.then(async () => {
    for (let k = 1; ; k++) {
      await new Promise(r => setTimeout(r, Math.max(0, q.next - Date.now())));
      try { const j = await get(url, {}, 15000); q.next = Date.now() + 1100; return j; }
      catch (e) { const noRoute = e.status === 400; q.next = Date.now() + (noRoute ? 1100 : 2500); if (noRoute || k >= tries) throw e; }
    }
  });
  q.tail = job.catch(() => {}); return job;
}
const valhalla = (path, body) => queued('v', `${API.valhalla}/${path}?json=` + encodeURIComponent(JSON.stringify(body)));
const OSRM = { car:'routed-car', bike:'routed-bike', walk:'routed-foot' };
const osrm = (path, pts, o) => queued('o', `${API.osrm}/${OSRM[st.mode] || 'routed-car'}/${path}/v1/driving/${pts.map(p => p[0].toFixed(6) + ',' + p[1].toFixed(6)).join(';')}?` + new URLSearchParams(o));
const calmCar = () => st.calm && ['car','moto','truck'].includes(st.mode);
const qs = o => new URLSearchParams(o).toString();
const wlang = () => lang === 'sr' ? 'sr' : lang;

/* ---------- поиск адресов ---------- */
async function searchWiki(q) {
  const j = await get(`https://${wlang()}.wikipedia.org/w/api.php?` + qs({ action:'query', format:'json', origin:'*', generator:'prefixsearch', gpssearch:q, gpslimit:6, prop:'coordinates|description', coprop:'country', redirects:1 }), {}, 8000);
  return Object.values(j.query?.pages || {}).sort((a, b) => a.index - b.index).filter(p => p.coordinates)
    .map(p => ({ p:[p.coordinates[0].lon, p.coordinates[0].lat], name:p.title, sub:p.description || '', cc:p.coordinates[0].country }));
}
// Встроенный список Сербии: отвечает мгновенно и знает русские, сербские и английские названия
const TR = Object.fromEntries('абвгдђежзијклљмнњопрстћуфхцчџшйыэюя'.split('').map((c, i) => [c, 'a b v g d dj e z z i j k l lj m n nj o p r s t c u f h c c dz s j i e ju ja'.split(' ')[i]]));
const norm = x => x.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ьъ]/g, '').split('').map(c => TR[c] ?? c).join('').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
let rsIndex;
function searchSerbia(q) {
  rsIndex ??= SERBIA.map((v, i) => ({ v, i, k:[...new Set(v.slice(2).filter(Boolean).map(norm))] })); const n = norm(q), hit = []; if (!n) return hit;
  for (const { v, i, k } of rsIndex) { const r = Math.min(...k.map(x => x === n ? 0 : x.startsWith(n) ? 1 : x.includes(' ' + n) ? 2 : 9)); if (r < 9) hit.push({ r, i, v }); }
  return hit.sort((a, b) => a.r - b.r || a.i - b.i).slice(0, 5).map(({ v }) => { const name = lang === 'ru' ? v[2] || v[4] || v[3] : lang === 'sr' ? v[3] : v[5] || v[3]; return { p:[v[0], v[1]], name, sub:[v[3] !== name && v[3], 'Srbija'].filter(Boolean).join(', '), cc:'RS' }; });
}
async function searchPhoton(q) {
  const c = map.getCenter(), o = { q, limit:6, lat:c.lat.toFixed(3), lon:c.lng.toFixed(3), zoom:7, location_bias_scale:.3 };
  if (['en','de','fr'].includes(lang)) o.lang = lang;
  const j = await get(`${API.photon}/api?` + qs(o), {}, 8000);
  return j.features.map(f => fmtPhoton(f));
}
function fmtPhoton(f) {
  const a = f.properties, street = [a.street, a.housenumber].filter(Boolean).join(' ');
  const name = a.name || street || a.city || a.country;
  return { p:f.geometry.coordinates, name, sub:[...new Set([street, a.district, a.city, a.state, a.country])].filter(x => x && x !== name).join(', '), cc:a.countrycode };
}
async function searchDeep(q) {
  const j = await get(`${API.nominatim}/search?` + qs({ q, format:'jsonv2', limit:8, addressdetails:1, 'accept-language':lang }), {}, 12000);
  return j.map(x => ({ p:[+x.lon, +x.lat], name:x.name || x.display_name.split(',')[0], sub:x.display_name, cc:x.address?.country_code?.toUpperCase() }));
}
async function nameAt(p) {
  try { const o = { lon:p[0], lat:p[1] }; if (['en','de','fr'].includes(lang)) o.lang = lang;
    const j = await get(`${API.photon}/reverse?` + qs(o), {}, 8000); const r = fmtPhoton(j.features[0]); return { ...r, p }; }
  catch { return { p, name:`${p[1].toFixed(5)}, ${p[0].toFixed(5)}`, sub:'' }; }
}
function setupField(id) {
  const inp = $('#' + id), box = $(`#${id}-s`); let timer, seq = 0, items = [];
  const draw = (list, deep) => {
    items = list;
    box.innerHTML = list.map((x, i) => `<li><button type="button" data-i="${i}">${esc(x.name)}<small>${esc(x.sub)}</small></button></li>`).join('') + (deep ? `<li><button type="button" data-deep>${esc(t('deeper'))}: «${esc(inp.value)}»</button></li>` : '');
    box.hidden = !box.innerHTML;
  };
  const deep = async () => { const n = ++seq; try { const l = await searchDeep(inp.value); if (n === seq) draw(l); } catch { if (n === seq) { box.hidden = true; status(t('eSearch2'), true); } } };
  inp.addEventListener('input', () => {
    st[id] = null; if (id === 'to') paintForm(); clearTimeout(timer); const q = inp.value.trim(); if (q.length < 2) { seq++; box.hidden = true; return; }
    const local = searchSerbia(q); if (local.length) { seq++; draw(local, true); if (norm(local[0].name) === norm(q)) return; }
    timer = setTimeout(async () => {
      const n = ++seq, [w, p] = await Promise.allSettled([searchWiki(q), searchPhoton(q)]);
      if (n !== seq) return;
      const list = []; for (const x of [...local, ...(w.value || []).slice(0, 4), ...(p.value || [])]) if (!list.some(y => hav(x.p, y.p) < 1500 && y.name === x.name)) list.push(x);
      draw(list, true);
    }, 450);
  });
  inp.addEventListener('keydown', e => {
    if (e.key === 'Escape') box.hidden = true;
    if (e.key === 'ArrowDown') { e.preventDefault(); box.querySelector('button')?.focus(); }
    if (e.key === 'Enter' && !st[id]) { e.preventDefault(); clearTimeout(timer); if (items.length && !box.hidden) choose(id, items[0]); else deep(); }
  });
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('deep' in b.dataset) deep(); else choose(id, items[b.dataset.i]); });
  document.addEventListener('pointerdown', e => { if (!inp.parentNode.contains(e.target)) box.hidden = true; });
}
// Обычный навигатор строит маршрут сразу, как только известны оба конца
const autoGo = () => { if (st.plan === 'go' && st.from && st.to) build(); };
function choose(id, x) { setPoint(id, x); $('#' + id).blur(); autoGo(); }
function setPoint(id, x) {
  $(`#${id}-s`).hidden = true;
  if (id === 'via') { st.must.push({ ...x, id:'v' + uid(), must:true }); $('#via').value = ''; $('#viarow').hidden = true; clearTrip(); paintForm(); return; }
  if (id === 'to') st.loop = false;
  st[id] = x; $('#' + id).value = x ? x.name : '';
  clearTrip(); drawPins(); paintForm();
  if (st.from && st.to) fit([st.from.p, st.to.p]); else if (x) map.flyTo({ center:x.p, zoom:11 });
}

/* ---------- маршруты ---------- */
function costing(mode) {
  const c = MODES[mode].c, o = {};
  if (st.calm && ['auto','motorcycle','truck'].includes(c)) o[c] = { use_highways:.05 };
  return { costing:c, ...(Object.keys(o).length ? { costing_options:o } : {}) };
}
async function roadValhalla(points, fast) {
  const body = { locations:points.map(p => ({ lon:p[0], lat:p[1] })), ...(fast ? { costing:MODES[st.mode].c } : costing(st.mode)), units:'kilometers', directions_options:{ units:'kilometers' } };
  const j = await valhalla('route', body);
  const line = [], steps = [], legs = [];
  for (const L of j.trip.legs) {
    const off = line.length ? line.length - 1 : 0, s = decode(L.shape); line.push(...(line.length ? s.slice(1) : s));
    for (const m of L.maneuvers) steps.push({ i:m.begin_shape_index + off, type:m.type, n:m.roundabout_exit_count, street:(m.street_names || []).join(' / ') });
    legs.push({ time:L.summary.time, dist:L.summary.length * 1000 });
  }
  const cum = cumul(line);
  return { src:'v', line, cum, steps, legs, time:j.trip.summary.time, dist:j.trip.summary.length * 1000 };
}
function osrmType(s) {
  const m = s.maneuver, d = m.modifier || 'straight', side = (r, l, c) => d.includes('right') ? r : d.includes('left') ? l : c;
  if (m.type === 'depart') return 1; if (m.type === 'arrive') return 4; if (s.mode === 'ferry') return 28;
  if (m.type === 'merge') return 25; if (/^(roundabout|rotary)$/.test(m.type)) return 26; if (/exit/.test(m.type)) return 0;
  if (/ramp/.test(m.type)) return side(18, 19, 17); if (m.type === 'fork') return side(23, 24, 22);
  if (d === 'straight') return m.type === 'turn' ? 8 : 0;
  return { uturn:12, 'sharp right':11, right:10, 'slight right':9, 'slight left':16, left:15, 'sharp left':14 }[d];
}
async function roadOSRM(points) {
  const j = await osrm('route', points, { overview:'false', geometries:'polyline6', steps:'true' }), r = j.routes[0], line = [], steps = [], legs = [], lanes = [];
  r.legs.forEach((L, k) => {
    for (const s of L.steps) { const g = decode(s.geometry), i = Math.max(0, line.length - 1), type = osrmType(s); line.push(...(line.length ? g.slice(1) : g));
      for (const x of s.intersections || []) if (x.lanes?.some(l => l.valid) && x.lanes.some(l => l.indications.some(d => d !== 'none'))) { let q = i, m = 1e9; for (let n = i; n < line.length; n++) { const d = hav(line[n], x.location); if (d < m) { m = d; q = n; } if (d < 2) break; } if (x.lanes.some(l => !l.valid) || x === s.intersections[0]) lanes.push({ i:q, turn:x === s.intersections[0] && type > 0, dir:s.maneuver.modifier, l:x.lanes.map(l => [l.indications.filter(d => d !== 'none'), l.valid]) }); }
      if (type && !(k && type === 1)) steps.push({ i:type === 4 ? line.length - 1 : i, type, dir:s.maneuver.modifier, n:s.maneuver.exit, dest:s.destinations || '', exit:s.exits || '', street:[s.name, s.ref].filter(Boolean).join(' / ') }); }
    legs.push({ time:L.duration, dist:L.distance });
  });
  return { src:'o', line, cum:cumul(line), lanes, steps, legs, time:r.duration, dist:r.distance };
}
// Основной сервер зависит от транспорта, второй подстраховывает там, где дороги те же
async function road(points, fast) {
  const src = !fast && st.direct?.src, own = OSRM[st.mode] && !calmCar();
  const order = src ? [src] : own ? ['o','v'] : st.mode === 'car' || st.mode === 'moto' ? (st.calm ? ['v'] : ['v','o']) : ['v'];
  let err; for (const x of order) try { return x === 'o' ? await roadOSRM(points) : await roadValhalla(points, fast); } catch (e) { err = e; if (e.status === 400 && order.length === 1) break; }
  throw err;
}
async function transitLeg(a, b, when) {
  const j = await get(`${API.motis}/v5/plan?` + qs({ fromPlace:`${a[1]},${a[0]}`, toPlace:`${b[1]},${b[0]}`, time:when.toISOString(), numItineraries:3, language:lang }), {}, 40000);
  const all = [...(j.itineraries || []), ...(j.direct || [])];
  if (!all.length) throw new Error('no transit');
  return all.sort((x, y) => new Date(x.endTime) - new Date(y.endTime))[0];
}
async function transit(points) {
  let when = $('#when').value ? new Date($('#when').value) : new Date(); const start = when, line = [], legs = [], nodes = [points[0], points.at(-1)];
  for (let i = 0; i < points.length - 1; i++) {
    const it = await transitLeg(points[i], points[i+1], when), part = [];
    for (const l of it.legs) { const s = l.legGeometry?.points ? decode(l.legGeometry.points, l.legGeometry.precision ?? 6) : [[l.from.lon,l.from.lat],[l.to.lon,l.to.lat]]; line.push(...s); nodes.push([l.from.lon, l.from.lat], [l.to.lon, l.to.lat]);
      part.push({ mode:l.mode, name:l.displayName || l.routeShortName || '', head:l.headsign || '', from:l.from.name, to:l.to.name, dep:l.startTime, arr:l.endTime, dur:l.duration }); }
    legs.push({ time:(new Date(it.endTime) - new Date(it.startTime)) / 1000, parts:part, dep:it.startTime, arr:it.endTime });
    when = new Date(+new Date(it.endTime) + 3600e3);
  }
  const cum = cumul(line);
  return { line, cum, steps:[], legs, time:(new Date(legs.at(-1).arr) - new Date(legs[0].dep)) / 1000 - 3600 * (legs.length - 1), dist:cum[cum.length-1], transit:true, start, nodes };
}
const route = (pts, fast) => st.mode === 'transit' ? transit(pts) : road(pts, fast);

/* ---------- красивые места ---------- */
const labelLangs = () => lang === 'ru' ? 'ru,sr-ec,sr,en,mul' : lang === 'sr' ? 'sr-el,sr,en,mul' : `${lang},en,sr-el,sr,mul`;
async function placesWikidata(line, cum, rad) {
  const step = Math.max(rad * 1.3, cum.at(-1) / 44), pts = sample(line, cum, step), jobs = [];
  const cls = [...st.cats].flatMap(c => CLS[c]).map(q => 'wd:' + q).join(','), size = 11;
  for (let i = 0; i < pts.length; i += size) {
    const v = pts.slice(i, i + size).map(p => `"Point(${p[0].toFixed(4)} ${p[1].toFixed(4)})"^^geo:wktLiteral`).join(' ');
    const q = `SELECT ?item ?coord ?img ?cls ?links ?itemLabel WHERE { hint:Query hint:optimizer "None" .
VALUES ?c { ${v} } SERVICE wikibase:around { ?item wdt:P625 ?coord . bd:serviceParam wikibase:center ?c ; wikibase:radius "${(rad/1000).toFixed(1)}" . }
?item wdt:P18 ?img . ?item wdt:P31 ?cls . FILTER(?cls IN (${cls})) ?item wikibase:sitelinks ?links .
SERVICE wikibase:label { bd:serviceParam wikibase:language "${labelLangs()}" } } LIMIT 900`;
    jobs.push(() => get(API.wikidata, { method:'POST', headers:{ Accept:'application/sparql-results+json', 'Content-Type':'application/x-www-form-urlencoded' }, body:'query=' + encodeURIComponent(q) }, 45000));
  }
  const res = await pool(jobs, 3), bad = jobs.map((_, i) => i).filter(i => !res[i].ok);
  if (bad.length) { await new Promise(r => setTimeout(r, 3000)); (await pool(bad.map(i => jobs[i]), 2)).forEach((r, k) => res[bad[k]] = r); }
  if (!res.some(r => r.ok)) throw new Error('wikidata');
  return res.flatMap(r => r.ok ? r.v.results.bindings : []).map(b => {
    const id = b.item.value.split('/').pop(), m = b.coord.value.match(/Point\(([-\d.eE]+) ([-\d.eE]+)\)/); if (!m) return;
    const name = b.itemLabel?.value; if (!name || name === id) return;
    return { id, p:[+m[1], +m[2]], name, cat:catOf[b.cls.value.split('/').pop()] || 'odd', img:decodeURIComponent(b.img.value.split('/').pop()), links:+b.links.value };
  }).filter(Boolean);
}
async function placesOSM(line, cum, rad) {
  const pts = sample(line, cum, Math.max(rad, cum.at(-1) / 60)).map(p => `${p[1].toFixed(4)},${p[0].toFixed(4)}`).join(','), a = `(around:${Math.round(rad)},${pts})`;
  const w = { view:[`node${a}[tourism=viewpoint][name];`], water:[`node${a}[waterway=waterfall][name];`, `node${a}[natural~"^(hot_spring|geyser)$"][name];`],
    nature:[`node${a}[natural~"^(cave_entrance|arch|rock)$"][name][wikidata];`], history:[`nwr${a}[historic~"^(castle|fort|ruins)$"][name];`], spirit:[`nwr${a}[historic=monastery][name];`],
    odd:[`nwr${a}[tourism=attraction][name];`, `node${a}[tourism=artwork][name][wikidata];`] };
  const q = `[out:json][timeout:40];(${[...st.cats].flatMap(c => w[c]).join('')});out center tags 300;`;
  const j = await get(API.overpass, { method:'POST', headers:{ 'Content-Type':'application/x-www-form-urlencoded' }, body:'data=' + encodeURIComponent(q) }, 12000);
  return j.elements.map(e => { const g = e.tags, c = e.center || e; if (c.lat == null) return;
    const cat = g.tourism === 'viewpoint' ? 'view' : g.waterway || /spring|geyser/.test(g.natural) ? 'water' : g.natural ? 'nature' : g.historic === 'monastery' ? 'spirit' : g.historic && !g.tourism ? 'history' : 'odd';
    return { id:e.type[0] + e.id, wd:g.wikidata, p:[c.lon, c.lat], name:g['name:' + (lang === 'sr' ? 'sr-Latn' : lang)] || g['name:en'] && lang !== 'sr' && g['name:en'] || g.name, cat, links:g.wikidata || g.wikipedia ? 2 : 0,
      img:/^File:/.test(g.wikimedia_commons || '') ? g.wikimedia_commons.slice(5) : null };
  }).filter(Boolean);
}
async function pool(jobs, n) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length:n }, async () => { while (i < jobs.length) { const k = i++; try { out[k] = { ok:true, v:await jobs[k]() }; } catch (e) { out[k] = { ok:false, e }; } } }));
  return out;
}
const minePlaces = () => st.mine.filter(m => m.p).map(m => ({ id:m.id, p:m.p, name:m.name, cat:m.cat, mine:true, links:30, note:m.note }));
async function findPlaces() {
  const D = st.direct, m = MODES[st.mode], rad = Math.min(m.rmax, Math.max(m.r * st.budget, st.mode === 'walk' ? .5 : 1.5)) * 1000;
  const [w, o] = await Promise.allSettled([placesWikidata(D.line, D.cum, rad), placesOSM(D.line, D.cum, rad)]);
  if (w.status === 'rejected' && places.length) { w.status = 'fulfilled'; w.value = places.map(placeOf).filter(x => st.cats.has(x.cat)); }
  if (w.status === 'rejected' && o.status === 'rejected' && !st.mine.length) throw new Error('places');
  const all = [...minePlaces().filter(x => st.cats.has(x.cat)), ...(w.value || []), ...(o.value || [])], out = [], seen = new Set();
  const A = st.from.p, B = st.to.p, edge = Math.min(8000, D.dist * .12);
  for (const x of all) {
    if (seen.has(x.id) || seen.has(x.wd) || out.some(y => hav(x.p, y.p) < 150 || (y.name === x.name && hav(x.p, y.p) < 3000))) continue;
    seen.add(x.id); const pr = project(D.line, D.cum, x.p); if (pr.d > rad * 1.15) continue;
    x.at = pr.at; x.off = pr.d; x.atEnd = hav(x.p, A) < edge || hav(x.p, B) < edge;
    if (st.mode === 'transit') { // от автобуса идём пешком, поэтому важна близость к остановке, где всё равно выходить
      if (hav(x.p, A) < 250 || hav(x.p, B) < 250) continue; x.atEnd = false; const w = Math.min(...D.nodes.map(n => hav(n, x.p))); if (w > 2500 && pr.d > 1500) continue; x.walk = w; }
    x.detour = st.mode === 'transit' ? Math.min(x.walk * 2 * 1.3 / 1.33, pr.d * 2.6 / 1.33 + 1500) : pr.d * 2 * 1.4 / (m.kmh / 3.6);
    x.score = Math.log2((x.links || 0) + 1) + (x.img ? 2.5 : 0) + (x.mine ? 4 : 0) + ({ nature:1.2, water:1.4, view:2, spirit:.3, odd:.2, history:.6 }[x.cat]);
    out.push(x);
  }
  out.sort((a, b) => rank(b) - rank(a));
  return out.slice(0, 90);
}
const rank = x => x.score / Math.pow(x.detour / 60 + 12, .45) * (x.atEnd ? .7 : 1);
async function exactDetours() {
  // Матрица сервера не считает пары дальше ~70 км, поэтому меряем заезд между двумя соседними опорными точками маршрута
  if (st.mode === 'transit') return;
  if (st.direct.src === 'o') { // одна таблица сразу считает все заезды: каждый меряем между соседними обязательными точками
    const c = st.cands.filter(x => !x.atEnd).slice(0, 45); if (!c.length) return; const ends = [st.from.p, ...st.must.map(x => x.p), st.to.p], n = ends.length;
    try { const d = (await osrm('table', [...ends, ...c.map(x => x.p)], { annotations:'duration' })).durations;
      c.forEach((x, i) => { const a = st.must.filter(m => m.at <= x.at).length, u = d[a][n+i], v = d[n+i][a+1]; if (u != null && v != null) { x.detour = Math.max(0, u + v - d[a][a+1]); x.exact = true; } }); } catch (e) { console.warn('table', e.message); }
    return;
  }
  const D = st.direct, total = D.cum.at(-1), n = Math.max(1, Math.round(total / Math.min(20000, total / 3))), A = sample(D.line, D.cum, total / n), g = total / (A.length - 1), run = st.busy;
  const groups = new Map(); // не больше четырёх запросов: участки с самыми интересными местами
  for (const x of st.cands.filter(x => !x.atEnd)) { const k = Math.min(A.length - 2, Math.floor(x.at / g)); if (!groups.has(k)) { if (groups.size >= 4) continue; groups.set(k, []); } if (groups.get(k).length < 9) groups.get(k).push(x); }
  const L = p => ({ lon:p[0], lat:p[1] });
  for (const [k, xs] of groups) {
    if (run !== st.busy) return;
    const c = xs.map(x => L(x.p)), body = { sources:[L(A[Math.max(0, k - 1)]), ...c], targets:[L(A[Math.min(A.length - 1, k + 2)]), ...c], ...costing(st.mode) };
    try { const m = (await valhalla('sources_to_targets', body)).sources_to_targets, base = m[0][0].time; if (base == null) continue;
      xs.forEach((x, i) => { const u = m[0][i+1].time, v = m[i+1][0].time; if (u != null && v != null) { x.detour = Math.max(0, u + v - base); x.exact = true; } });
    } catch (e) { console.warn('matrix', e.message); }
  }
}
function pick() {
  const budget = st.budget * 60, len = st.direct.dist, chosen = []; let used = 0;
  const exact = st.cands.some(x => x.exact); // оценке по прямой верим, только если точных данных нет
  const list = st.cands.filter(x => (x.exact || !exact) && !x.bad && !x.atEnd && !st.used.has(x.id) && (x.img || x.mine || x.links)).sort((a, b) => rank(b) - rank(a));
  for (const x of list) {
    if (chosen.length >= st.max) break;
    if (used + x.detour > budget * .92 || chosen.some(y => Math.abs(y.at - x.at) < len * .09)) continue;
    const same = chosen.filter(y => y.cat === x.cat).length; if (same && st.cats.size > 1 && same >= Math.ceil(st.max / 2)) continue;
    chosen.push(x); used += x.detour;
  }
  return chosen.sort((a, b) => a.at - b.at);
}

/* ---------- сценарий ---------- */
function status(msg, bad) { const s = $('#status'); s.hidden = !msg; s.textContent = msg || ''; s.className = bad ? 'bad' : ''; }
function clearTrip() { st.busy++; if (st.loop) { st.loop = false; st.to = null; } st.direct = st.trip = null; st.stops = []; st.cands = []; st.used.clear(); $('#result').hidden = true; $('#build').disabled = false; status(''); setLine('trip', []); setLine('direct', []); drawPins(); if (st.plan === 'ride') render(); }
async function build(fresh = true, scenic = st.plan === 'ride') {
  if (scenic && st.from && (!st.to || st.loop)) return buildLoop(fresh);
  if (!st.from || !st.to) { status(t('ePoint'), true); $(st.from ? '#to' : '#from').focus(); return; }
  if (fresh) clearTrip(); const run = ++st.busy, alive = () => run === st.busy; $('#build').disabled = true;
  try {
    if (!st.direct) { status(t('sRoute')); const d = await route([st.from.p, ...st.must.map(s => s.p), st.to.p]); if (!alive()) return; st.direct = d; st.trip = d; setLine('direct', d.line); fit(d.line);
      if (st.must.length) { let sum = 0; st.must.forEach((s, i) => s.at = (sum += d.legs[i].dist ?? 0) / d.dist * d.cum.at(-1)); st.stops = [...st.must]; } }
    if (!scenic) { status(''); render(); showTrip(); return; } // обычный навигатор: только дорога
    if (st.must.length) { render(); showTrip(); }
    status(t('sPlaces'));
    try { const c = await findPlaces(); if (!alive()) return; st.cands = c; } catch { if (!alive()) return; render(); status(t('eSearch'), true); return; }
    status(t('sPick')); await exactDetours(); if (!alive()) return;
    const withMust = l => [...st.must, ...l].sort((a, b) => a.at - b.at);
    let stops = pick(), trip = null, busy = false;
    // если реальный маршрут не влез в запас времени, убираем самый дорогой заезд
    while (stops.length) {
      try { trip = await route([st.from.p, ...withMust(stops).map(s => s.p), st.to.p]); } catch (e) { trip = null; if (st.mode !== 'transit' && e.status !== 400) { busy = true; stops = []; break; } }
      if (!alive()) return;
      if (trip && trip.time - st.direct.time <= st.budget * 60 * 1.05) break;
      const worst = stops.reduce((a, b) => b.detour > a.detour ? b : a); stops = stops.filter(s => s !== worst); trip = null;
    }
    if (!trip && st.mode === 'transit') for (const s of pick().reverse()) { // из-за редких рейсов пробуем каждое место отдельно
      const one = await route([st.from.p, ...withMust([s]).map(x => x.p), st.to.p]).catch(() => null); if (!alive()) return;
      if (one && one.time - st.direct.time <= st.budget * 60 * 1.05) { stops = [s]; trip = one; break; }
    }
    st.stops = withMust(stops); st.trip = trip || st.direct; stops.forEach(s => st.used.add(s.id));
    status(stops.length ? '' : t(busy ? 'eBusy' : 'eNoPlaces'), busy); render(); showTrip();
  } catch (e) { console.warn(e); if (alive()) status(t(st.mode === 'transit' || e.status === 400 ? 'eNoRoute' : 'eBusy'), true); }
  finally { if (alive()) $('#build').disabled = false; }
}
// «Хочу покататься» без адреса: круг от того места, где человек сейчас, через красивые места и обратно
const inCats = x => st.cats.has(x.cat);
const beauty = x => Math.log2((x.links || 0) + 1) + (x.img ? 2.5 : 0) + (x.mine ? 4 : 0) + ({ nature:1.2, water:1.4, view:2, spirit:.3, odd:.2, history:.6 }[x.cat]);
const allPlaces = () => [...minePlaces(), ...places.map(placeOf)].filter(inCats);
async function loopTimes(pts) {
  const m = MODES[st.mode], guess = pts.map(a => pts.map(b => hav(a, b) * 1.4 / (m.kmh * .75 / 3.6)));
  if (!OSRM[st.mode] || calmCar()) return guess;
  try { return (await osrm('table', pts, { annotations:'duration' })).durations.map((r, i) => r.map((v, j) => v ?? guess[i][j] * 9)); } catch (e) { console.warn('table', e.message); return guess; }
}
const loopCost = (D, o) => o.reduce((s, x, i) => s + D[i ? o[i-1] : 0][x], 0) + (o.length ? D[o.at(-1)][0] : 0);
// Куда вставить место, чтобы крюк был меньше всего
function cheapest(D, o, x) { let best = { add:Infinity, i:0 }; for (let i = 0; i <= o.length; i++) { const a = i ? o[i-1] : 0, b = i < o.length ? o[i] : 0, add = D[a][x] + D[x][b] - (o.length ? D[a][b] : 0); if (add < best.add) best = { add, i }; } return best; }
function planLoop(D, c, limit) {
  let best = null; const apart = Math.max(240, limit * .05);
  for (let s = 1; s <= c.length; s++) {
    let o = [s], time = loopCost(D, o); if (time > limit) continue;
    while (o.length < st.max) {
      let pick = null; for (let x = 1; x <= c.length; x++) {
        if (o.includes(x) || o.some(y => Math.min(D[x][y], D[y][x]) < apart)) continue; const same = o.filter(y => c[y-1].cat === c[x-1].cat).length; if (same && st.cats.size > 1 && same >= Math.ceil(st.max / 2)) continue;
        const k = cheapest(D, o, x); if (time + k.add > limit) continue; const v = c[x-1].score / Math.sqrt(k.add / 60 + 8); if (!pick || v > pick.v) pick = { x, v, ...k };
      }
      if (!pick) break; o.splice(pick.i, 0, pick.x); time += pick.add;
    }
    const v = o.reduce((a, x) => a + c[x-1].score, 0) * (.4 + .6 * Math.min(1, time / (limit * .8))); if (!best || v > best.v) best = { v, o };
  }
  return best?.o || [];
}
async function buildLoop(fresh) {
  if (st.mode === 'transit') { status(t('eLoopBus'), true); $('#to').focus(); return; }
  const used = fresh ? new Set() : new Set(st.used); clearTrip(); st.used = used; const run = ++st.busy, alive = () => run === st.busy; $('#build').disabled = true; status(t('sLoop'));
  try {
    const A = st.from.p, limit = st.ride * 60, reach = limit / 3600 * MODES[st.mode].kmh * 1000 * .36, c = [];
    const near = allPlaces().map(x => ({ ...x, far:hav(A, x.p), score:beauty(x) })).filter(x => x.far < reach && x.far > Math.min(1500, reach * .06) && !used.has(x.id) && (x.img || x.mine));
    for (const x of near.sort((a, b) => b.score * (.5 + b.far / reach) - a.score * (.5 + a.far / reach))) { if (c.length >= 45) break; if (!c.some(y => hav(x.p, y.p) < 200 || y.name === x.name)) c.push(x); }
    const D = await loopTimes([A, ...c.map(x => x.p)]); if (!alive()) return;
    let o = planLoop(D, c, limit), trip = null;
    while (o.length) { trip = await route([A, ...o.map(i => c[i-1].p), A]); if (!alive()) return; if (trip.time <= limit * 1.1 || o.length === 1) break;
      const cost = o.map((x, i) => D[i ? o[i-1] : 0][x] + D[x][o[i+1] ?? 0] - D[i ? o[i-1] : 0][o[i+1] ?? 0]); o = o.filter((_, i) => i !== cost.indexOf(Math.max(...cost))); }
    if (!trip) { status(t('eNoPlaces'), true); return; }
    trip.loop = true; st.loop = true; st.to = { p:A, name:t('back'), sub:'', cc:st.from.cc }; st.stops = o.map((x, i) => Object.assign(c[x-1], { at:i })); st.stops.forEach(s => st.used.add(s.id));
    c.forEach((x, i) => { x.detour = cheapest(D, o.filter(y => y !== i + 1), i + 1).add; x.exact = !!OSRM[st.mode] && !calmCar(); }); st.cands = c.sort((a, b) => rank(b) - rank(a));
    st.direct = st.trip = trip; status(''); render(); showTrip();
  } catch (e) { console.warn(e); if (alive()) status(t(e.status === 400 ? 'eNoRoute' : 'eBusy'), true); }
  finally { if (alive()) $('#build').disabled = false; }
}
async function setStops(stops) {
  if (st.must.some(m => !stops.includes(m))) { st.must = st.must.filter(m => stops.includes(m)); paintForm(); return build(); }
  if (st.loop && !stops.length) { clearTrip(); return; }
  const run = ++st.busy; if (!st.loop) stops.sort((a, b) => a.at - b.at); status(t('sRoute'));
  try { const trip = await route([st.from.p, ...stops.map(s => s.p), st.to.p]); if (run !== st.busy) return; trip.loop = st.loop; st.stops = stops; st.trip = trip; status(''); render(); showTrip(); }
  catch (e) { if (run === st.busy) status(t(st.mode === 'transit' || e.status === 400 ? 'eNoRoute' : 'eBusy'), true); }
}
const addStop = x => { if (!st.direct || st.stops.includes(x)) return;
  if (st.loop) { const P = [st.from.p, ...st.stops.map(s => s.p), st.from.p]; let i = 0, m = Infinity; for (let k = 0; k < P.length - 1; k++) { const d = hav(P[k], x.p) + hav(x.p, P[k+1]) - hav(P[k], P[k+1]); if (d < m) { m = d; i = k; } } const s = [...st.stops]; s.splice(i, 0, x); setStops(s); return; }
  if (x.at == null) x.at = project(st.direct.line, st.direct.cum, x.p).at; setStops([...st.stops, x]); };

/* ---------- вывод ---------- */
const dur = s => { const m = Math.round(s / 60), h = Math.floor(m / 60); return h ? `${h} ${t('h')} ${m % 60 ? m % 60 + ' ' + t('min') : ''}`.trim() : `${m} ${t('min')}`; };
const dist = m => m < 1000 ? `${Math.round(m / 10) * 10} ${t('m')}` : `${(m / 1000).toLocaleString(lang, { maximumFractionDigits: m < 10000 ? 1 : 0 })} ${t('km')}`;
const clock = d => new Date(d).toLocaleTimeString(lang, { hour:'2-digit', minute:'2-digit' });
const thumb = (f, w = 500) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${w}`;
const myMedia = id => st.mine.filter(m => m.id === id || m.of === id).flatMap(m => m.photos || []);
const photoURL = b => (b._u ??= URL.createObjectURL(b));
function pic(x, big) {
  const my = myMedia(x.id)[0]; if (my) return `<img class="pic" src="${photoURL(my)}" alt="">`;
  return x.img ? `<img class="pic" loading="lazy" src="${esc(thumb(x.img, big ? 960 : 500))}" alt="" data-ph="${x.cat}">` : `<span class="pic no" data-lazy="${esc(x.id)}"><img alt="" src="${artImg(kindOf(x))}"></span>`;
}
const plus = x => `+${dur(x.detour)}`;
const all = () => [...st.cands, ...st.stops, ...st.ideas, ...minePlaces()];
const byId = id => all().find(x => x.id === id);
function legText(l) {
  if (!l.parts) return `<span class="leg">${dur(l.time)} · ${dist(l.dist)}</span>`;
  return l.parts.map(p => `<span class="leg">${clock(p.dep)} – ${clock(p.arr)} · <b>${esc(p.mode === 'WALK' ? t('walk') : p.name || p.mode)}</b> ${esc(p.mode === 'WALK' ? dur(p.dur) : `${p.from} → ${p.to}`)}</span>`).join('');
}
// Пока поездка не выбрана, показываем красивые места поблизости
function renderIdeas(r) {
  const A = st.from?.p || [20.4573, 44.8178]; st.ideas = [];
  for (const x of allPlaces().filter(x => x.img || x.mine).map(x => ({ ...x, far:hav(A, x.p) })).sort((a, b) => beauty(b) / (1 + b.far / 25000) - beauty(a) / (1 + a.far / 25000))) { if (st.ideas.length >= 12) break; if (!st.ideas.some(y => hav(x.p, y.p) < 200)) st.ideas.push(x); }
  r.hidden = !st.ideas.length; r.innerHTML = `<h2>${t('ideas')}</h2><div class="grid">${st.ideas.map(x => `<div class="cell"><button class="card" data-open="${esc(x.id)}">${pic(x)}<span class="cap">${esc(x.name)}</span><span class="meta">${t(x.cat)}, ${dist(x.far)}</span></button><button class="quiet" data-to="${esc(x.id)}">${t('toHere')}</button></div>`).join('')}</div>`; lazyPhotos(r);
}
function render() {
  const r = $('#result'), D = st.direct, T = st.trip, ride = st.plan === 'ride'; if (!D) { if (ride) renderIdeas(r); else r.hidden = true; return; }
  const rest = ride ? st.cands.filter(x => !st.stops.includes(x) && !x.bad).slice(0, 24) : [];
  r.innerHTML = `${ride && !st.loop ? `<div class="sum"><div><span>${t('direct')}</span><b>${dur(D.time)}</b><span>${dist(D.dist)}</span></div>
<div class="s"><span>${t('scenic')}</span><b>${dur(T.time)}</b><span>${dist(T.dist)}${T !== D ? `, ${T.time >= D.time ? '+' : '−'}${dur(Math.abs(T.time - D.time))}` : ''}</span></div></div>` : `<div class="sum one"><div class="s"><b>${dur(T.time)}</b><span>${dist(T.dist)}, ${t('arrive')} ${clock(T.transit ? T.legs.at(-1).arr : Date.now() + T.time * 1000)}</span></div></div>`}
<ol class="track"><li>${esc(st.from.name)}${legText(T.legs[0])}</li>${st.stops.map((s, i) => `<li class="st">${s.must ? `<b>${esc(s.name)}</b> ` : `<button class="card" data-open="${esc(s.id)}">${pic(s)}<span class="cap">${esc(s.name)}</span><span class="meta">${t(s.cat)}</span></button>`}<button class="rm" data-rm="${esc(s.id)}">${t('remove')}</button>${T.legs[i+1] ? legText(T.legs[i+1]) : ''}</li>`).join('')}<li>${esc(st.to.name)}</li></ol>
${T.transit && st.stops.length ? `<p class="small">${t('stay')}</p>` : ''}
<div class="row">${T.transit ? '' : `<button class="main" id="go">${t('go')}</button><button class="quiet" id="demo">${t('demo')}</button>`}${ride ? `<button class="quiet" id="other">${st.cands.length ? t('other') : t('again')}</button>` : `<button class="quiet" id="along">${t('along')}</button>`}</div>
<p class="links"><span>${t('openin')}</span>${extLinks()}</p>
${rest.length ? `<h2>${t('more')}</h2><div class="grid">${rest.map(x => `<div class="cell"><button class="card" data-open="${esc(x.id)}">${pic(x)}<span class="cap">${esc(x.name)}</span><span class="meta">${t(x.cat)}, ${x.exact ? '' : '≈'}${plus(x)}</span></button><button class="quiet" data-add="${esc(x.id)}">${t('add')}</button></div>`).join('')}</div>` : ''}`;
  r.hidden = false; lazyPhotos(r);
}
function extLinks() {
  const ll = p => `${p[1].toFixed(6)},${p[0].toFixed(6)}`, F = st.from.p, B = st.to.p, S = st.stops, m = st.mode;
  const g = 'https://www.google.com/maps/dir/?' + qs({ api:1, origin:ll(F), destination:ll(B), travelmode:{ bike:'bicycling', walk:'walking', transit:'transit' }[m] || 'driving', ...(S.length && m !== 'transit' ? { waypoints:S.map(s => ll(s.p)).join('|') } : {}) });
  const y = 'https://yandex.com/maps/?' + qs({ rtext:[F, ...S.map(s => s.p), B].map(ll).join('~'), rtt:{ bike:'bc', walk:'pd', transit:'mt' }[m] || 'auto' });
  let h = `<a href="${esc(g)}" target="_blank" rel="noopener">Google Maps</a><a href="${esc(y)}" target="_blank" rel="noopener">Yandex Maps</a>`;
  if (/^CN$/i.test(st.from.cc || '') && /^CN$/i.test(st.to.cc || '')) {
    const c = (p, n) => gcj(p).map(v => v.toFixed(6)).join(',') + ',' + n.replace(/,/g, ' ');
    h += `<a href="${esc('https://uri.amap.com/navigation?' + qs({ from:c(F, st.from.name), to:c(B, st.to.name), ...(S.length ? { via:c(S[0].p, S[0].name) } : {}), mode:{ bike:'ride', walk:'walk', transit:'bus' }[m] || 'car', callnative:1 }))}" target="_blank" rel="noopener">Amap 高德</a>${S.length > 1 ? `<small>${t('amap1')}</small>` : ''}`;
  }
  return h;
}
const nearCache = new Map();
async function nearbyPhoto(x) {
  if (!nearCache.has(x.id)) nearCache.set(x.id, get(API.commons + '?' + qs({ action:'query', format:'json', origin:'*', generator:'geosearch', ggsprimary:'all', ggsnamespace:6, ggsradius:250, ggslimit:12, ggscoord:`${x.p[1]}|${x.p[0]}`, prop:'imageinfo', iiprop:'mime|size' }), {}, 12000)
    .then(j => Object.values(j.query?.pages || {}).filter(p => p.imageinfo?.[0].mime === 'image/jpeg' && p.imageinfo[0].width > 900).sort((a, b) => a.index - b.index)[0]?.title.replace(/^[^:]+:/, '') || null).catch(() => null));
  return nearCache.get(x.id);
}
function lazyPhotos(root) {
  root.querySelectorAll('img[data-ph]').forEach(i => i.addEventListener('error', () => { if (!i.dataset.again) { i.dataset.again = 1; const u = i.src; setTimeout(() => i.src = u + '&r=1', 2500); return; } const s = document.createElement('span'); s.className = 'pic no'; s.innerHTML = `<img alt="" src="${artImg(i.dataset.ph)}">`; i.replaceWith(s); }));
  const io = new IntersectionObserver(es => es.forEach(async e => { if (!e.isIntersecting) return; io.unobserve(e.target); const x = byId(e.target.dataset.lazy); if (!x) return;
    const f = await nearbyPhoto(x); if (f && e.target.isConnected) { x.img = f; x.nearImg = true; const d = document.createElement('div'); d.innerHTML = pic(x); lazyPhotos(d); e.target.replaceWith(d.firstChild); } }));
  root.querySelectorAll('[data-lazy]').forEach(e => io.observe(e));
}

/* ---------- карта ---------- */
const lines = { direct:[], trip:[] }; let ready = false, pins = [], me = null, places = [];
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
// Стили: розовый с бантиками и обычный рисованный. Выбор помнит это устройство
function dress() { const h = document.documentElement; h.dataset.theme = theme; h.style.setProperty('--deco', C.set ? `url(${artImg('bow')})` : 'none'); document.querySelector('meta[name=theme-color]').content = theme === 'pink' ? '#c42a6b' : '#3f6b4f'; }
if (THEMES[store.get('theme')]) theme = store.get('theme'); dress();
const map = new maplibregl.Map({ container:'map', style:{ version:8, sources:{}, layers:[{ id:'land', type:'background', paint:{ 'background-color':C.land } }] }, center:[20.6, 44.2], zoom:6.4, maxPitch:60, attributionControl:{ compact:true } });
map.addControl(new maplibregl.NavigationControl({ visualizePitch:true }), 'top-right');
map.addControl({ onAdd() { const d = document.createElement('div'); d.className = 'maplibregl-ctrl maplibregl-ctrl-group'; d.innerHTML = '<button type="button" class="look"></button>'; d.firstChild.onclick = () => { theme = theme === 'pink' ? 'color' : 'pink'; store.set('theme', theme); dress(); paintLook(); paintForm(); mapLang(); refreshMine(); }; return d; }, onRemove() {} }, 'top-right');
// На кнопке нарисовано то, во что карта переоденется
function paintLook() { const b = $('.look'), now = theme; theme = now === 'pink' ? 'color' : 'pink'; b.innerHTML = `<img alt="" src="${artImg(now === 'pink' ? 'oak1' : 'bow')}">`; theme = now; b.title = b.ariaLabel = t('look'); }
const gj = c => ({ type:'Feature', properties:{}, geometry:{ type:'LineString', coordinates:c.length > 1 ? c : [[0,0],[0,0]] } });
function setLine(k, c) { lines[k] = c; if (ready) { map.getSource(k).setData(gj(c)); decorate(map, tripLine(), true); } }
const tripLine = () => lines.trip.length > 1 ? lines.trip : lines.direct;
const placeName = x => (lang === 'ru' ? x[6] || x[7] : lang === 'sr' ? x[7] || x[8] : x[9] || x[7]) || x[6] || x[7] || x[8] || x[9];
const KINDS = [...CATS, 'museum','monument','bridge','mosque','lake','park','cave','ruins','palace'];
// Камера: x.cam складывается из 1 (скорость), 2 (красный свет) и 4 (средняя скорость), x.lim ограничение
const camArt = x => x.cam === 2 ? 'camred' : x.lim ? 'cam' + x.lim : 'camera', camText = x => t(x.cam & 4 ? 'camA' : x.cam === 3 ? 'camB' : x.cam === 2 ? 'camR' : 'camS');
let signs = []; const signsGJ = () => ({ type:'FeatureCollection', features:signs.map(x => ({ type:'Feature', properties:{ k:x.cam ? camArt(x) : 'signal' }, geometry:{ type:'Point', coordinates:x.p } })) });
const gjs = features => ({ type:'FeatureCollection', features });
const setSrc = (k, d) => { if (ready) map.getSource(k)?.setData(d); };
// Места, которые уже стоят на маршруте отдельными отметками, второй раз не рисуем
const placesGJ = () => {
  const f = (id, c, n, t, p) => ({ type:'Feature', properties:{ id, c, n, t }, geometry:{ type:'Point', coordinates:p } }), on = new Set(st.stops.map(x => x.id)), near = new Map(st.cands.slice(0, 40).filter(x => !on.has(x.id) && !x.mine && !x.bad).map(x => [x.id, x]));
  return { type:'FeatureCollection', features:[...places.filter(x => !on.has(x[0]) && !near.has(x[0])).map(x => f(x[0], KINDS[x[3]], x[4], placeName(x), [x[1], x[2]])), ...[...near.values()].map((x, i) => f(x.id, kindOf(x), 100 - i, x.name, x.p))] };
};
const nameExpr = () => { const k = lang === 'sr' ? 'name:sr-Latn' : 'name:' + lang; return ['coalesce', ['get', k], ['get', 'name:' + lang], ['get', 'name_' + lang], ['get', 'name']]; };
// Стиль собирается заново при смене языка или красок; надписи рисуются своими шрифтами, поэтому сначала ждём их
const fontsReady = Promise.race([Promise.all([C.title,'KpText','KpStrong','KpHand'].map(f => document.fonts.load(`24px ${f}`, 'Aačš Жђљ'))), new Promise(r => setTimeout(r, 4000))]).catch(() => {});
let styled = '';
async function mapLang() {
  const key = lang + theme; if (styled === key) return; styled = key; await fontsReady; if (styled !== key) return; ready = false;
  map.setStyle(mapStyle(nameExpr(), { decor:{ type:'FeatureCollection', features:[] }, direct:gj(lines.direct), trip:gj(lines.trip), ahead:gjs([]), places:placesGJ(), signs:signsGJ() }), { diff:false });
}
map.on('styleimagemissing', e => { if (map.hasImage(e.id)) return; const a = mapImage(e.id); if (a) map.addImage(e.id, ...a); });
map.on('style.load', () => { if (!map.getSource('omt')) return; ready = true; for (const k of ['direct','trip']) map.getSource(k).setData(gj(lines[k])); setSrc('places', placesGJ()); setSrc('signs', signsGJ()); decorAt = null; calmMap(!!nav); if (nav) { nav.cutAt = 0; trimLine(nav.T, nav.at, map.getZoom()); } if (innerWidth < 821) setTimeout(() => $('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'), 2500); });
// В дороге убираем подписи мест и мелочи, чтобы остались маршрут, улицы и знаки
function calmMap(on) { if (!ready) return; map.setLayoutProperty('places', 'icon-size', on ? .5 : ['interpolate', ['linear'], ['zoom'], 6, .5, 10, .68, 15, .95]); map.setLayoutProperty('places', 'text-field', on ? '' : ['step', ['zoom'], '', 9.5, ['get','t']]); map.setLayoutProperty('places', 'visibility', st.plan === 'ride' ? 'visible' : 'none'); map.setLayoutProperty('t-poi', 'visibility', on ? 'none' : 'visible'); for (const k of ['direct','tripway']) map.setLayoutProperty(k, 'visibility', on ? 'none' : 'visible'); if (!on) setSrc('ahead', gjs([])); }
const placeOf = x => ({ id:x[0], p:[x[1], x[2]], name:placeName(x), cat:CATS[x[10]], kind:KINDS[x[3]], img:x[5], links:x[4] });
map.on('click', 'places', e => { if (!st.adding && !nav) { const id = e.features[0].properties.id; openPlace(byId(id) || placeOf(places.find(x => x[0] === id))); } });
map.on('mouseenter', 'places', () => { if (!st.adding) map.getCanvas().style.cursor = 'pointer'; }); map.on('mouseleave', 'places', () => { if (!st.adding) map.getCanvas().style.cursor = ''; });
let decorT = 0; const decorLater = (force, ms = 250) => { clearTimeout(decorT); decorT = setTimeout(() => ready && decorate(map, tripLine(), force), ms); };
map.on('moveend', () => decorLater(false)); map.on('sourcedata', e => { if (e.sourceId === 'omt' && e.tile) decorLater(true, 350); });
map.once('idle', () => { if (innerWidth < 821) $('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'); });
// Просмотр файла внутри других приложений закрывает доступ к сети: объясняем, а не показываем пустую карту
map.on('error', e => { if (!/openfreemap\.org\/planet/.test(e.error?.message + e.error?.url) || map.isSourceLoaded?.('omt')) return; const n = $('#nomap'); n.textContent = t('eNoMap'); n.hidden = false; });
fetch('places.json').then(r => r.json()).then(j => { places = j; setSrc('places', placesGJ()); decorLater(true); drawPins(); if (st.plan === 'ride' && !st.direct) render(); }).catch(() => {});
function fit(c) { const b = c.reduce((b, p) => b.extend(p), new maplibregl.LngLatBounds(c[0], c[0])); map.fitBounds(b, { padding:Math.min(70, innerWidth / 8), maxZoom:14 }); }
const kindOf = x => x.kind || KINDS[places.find(y => y[0] === x.id)?.[3]] || x.cat;
function pin(p, cls, title, onclick, bg) {
  const e = document.createElement(onclick ? 'button' : 'div'); e.className = 'pin ' + cls; if (title) { e.title = title; e.ariaLabel = title; }
  if (bg) e.style.backgroundImage = `url("${bg.replace(/["\\]/g, encodeURIComponent)}")`;
  if (onclick) e.addEventListener('click', ev => { ev.stopPropagation(); onclick(); });
  pins.push(new maplibregl.Marker({ element:e }).setLngLat(p).addTo(map));
}
function drawPins() {
  setSrc('places', placesGJ());
  pins.forEach(m => m.remove()); pins = [];
  const on = new Set(st.stops.map(s => s.id));
  for (const x of minePlaces()) if (!on.has(x.id)) pin(x.p, 'my', x.name, () => openPlace(st.cands.find(c => c.id === x.id) || x));
  for (const x of st.stops) { if (x.must) { pin(x.p, 'b', x.name); continue; } const my = myMedia(x.id)[0]; pin(x.p, 'on', x.name, () => openPlace(x), my ? photoURL(my) : x.img ? thumb(x.img, 250) : null); }
  if (car) { pin(car.p, 'car', t('carParked')); pins.at(-1).getElement().textContent = 'P'; }
  if (st.from) pin(st.from.p, 'a', st.from.name); if (st.to) pin(st.to.p, 'b', st.to.name);
}
function showTrip() { setLine('trip', st.trip.line); drawPins(); fit(st.trip.line); $('#result').scrollIntoView({ block:'start' }); } // на телефоне сразу видны время и «Поехали»
map.on('click', async e => { if (!st.adding) return; const p = [e.lngLat.lng, e.lngLat.lat]; endAdd(); editPlace(p); });

/* ---------- карточка места ---------- */
const dlg = $('#dlg'); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
function openPlace(x) {
  const my = myMedia(x.id), own = st.mine.find(m => m.id === x.id), inTrip = st.stops.some(s => s.id === x.id);
  dlg.innerHTML = `${x.img && !my.length ? `<img class="hero" src="${esc(thumb(x.img, 960))}" alt="">` : ''}${my.length ? `<img class="hero" src="${photoURL(my[0])}" alt="">` : ''}
<div class="body"><h2>${esc(x.name)}</h2><p class="small">${t(x.cat)}${x.detour != null ? `, ${x.exact ? '' : '≈'}${plus(x)}` : ''}</p><p id="about">${esc(own?.note || '')}</p>
${my.length ? `<div class="thumbs">${my.map(b => `<img src="${photoURL(b)}" alt="">`).join('')}</div>` : ''}
${x.img ? `<p class="small">${x.nearImg ? t('near') + '. ' : ''}<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(x.img)}" target="_blank" rel="noopener">${t('source')}: Wikimedia Commons</a></p>` : ''}
<div class="row">${st.direct ? `<button class="main" id="d-add">${inTrip ? t('remove') : t('add')}</button>` : ''}<button class="${st.direct ? 'quiet' : 'main'}" id="d-to">${t('toHere')}</button><label class="quiet file">${t('addphoto')}<input type="file" id="d-photo" accept="image/*" multiple></label>${own ? `<button class="quiet" id="d-del">${t('del')}</button>` : ''}<button class="quiet" id="d-close">${t('cancel')}</button></div></div>`;
  dlg.showModal(); $('#d-close').onclick = () => dlg.close();
  if ($('#d-add')) $('#d-add').onclick = () => { dlg.close(); inTrip ? setStops(st.stops.filter(s => s.id !== x.id)) : addStop(x); };
  $('#d-to').onclick = () => { dlg.close(); goTo(x); };
  $('#d-photo').onchange = async e => { const ph = await shrinkAll(e.target.files); if (!ph.length) return; if (own) { own.photos.push(...ph); await put(own); } else await put({ id:'u' + uid(), of:x.id, photos:ph }); refreshMine(); openAgain(x); };
  if (own) $('#d-del').onclick = async () => { await drop(own.id); st.cands = st.cands.filter(c => c.id !== own.id); dlg.close(); refreshMine(); if (inTrip) setStops(st.stops.filter(s => s.id !== own.id)); };
  about(x);
}
const goTo = x => { st.must = []; setPlan('go'); setPoint('to', { p:x.p, name:x.name, sub:'' }); if (st.from) build(); else status(t('ePoint'), true); };
const openAgain = x => { dlg.close(); openPlace(x); };
async function about(x) {
  const q = /^Q\d+$/.test(x.id) ? x.id : x.wd; if (!/^Q\d+$/.test(q || '')) return;
  try {
    const j = await get(API.wd + '?' + qs({ action:'wbgetentities', format:'json', origin:'*', ids:q, props:'sitelinks' }), {}, 12000), s = j.entities[q].sitelinks;
    const key = [wlang() + 'wiki', 'enwiki', 'srwiki', 'zhwiki'].find(k => s[k]) || Object.keys(s).find(k => /^[a-z]{2,3}wiki$/.test(k)); if (!key) return;
    const L = key.slice(0, -4), title = s[key].title, base = `https://${L}.wikipedia.org`;
    const e = await get(`${base}/w/api.php?` + qs({ action:'query', format:'json', origin:'*', prop:'extracts', exintro:1, explaintext:1, exsentences:4, redirects:1, titles:title }), {}, 12000);
    const el = $('#about'); if (!el || !dlg.open || $('#dlg h2').textContent !== x.name) return;
    el.textContent = Object.values(e.query.pages)[0].extract?.trim() || ''; const a = document.createElement('a'); a.href = `${base}/wiki/${encodeURIComponent(title)}`; a.target = '_blank'; a.rel = 'noopener'; a.textContent = t('read'); el.append(' ', a);
  } catch {}
}

/* ---------- свои места и фото (IndexedDB) ---------- */
const dbp = new Promise((ok, no) => { try { const r = indexedDB.open('scenic', 1); r.onupgradeneeded = () => r.result.createObjectStore('p', { keyPath:'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } }); dbp.catch(() => {});
const tx = async (mode, f) => { const db = await dbp; return new Promise((ok, no) => { const x = db.transaction('p', mode), r = f(x.objectStore('p')); x.oncomplete = () => ok(r.result); x.onerror = () => no(x.error); }); };
async function put(o) { const c = { ...o, photos:(o.photos || []).map(b => new Blob([b], { type:b.type })) }; await tx('readwrite', s => s.put(c)); const i = st.mine.findIndex(m => m.id === o.id); if (i < 0) st.mine.push(o); else st.mine[i] = o; }
async function drop(id) { await tx('readwrite', s => s.delete(id)); st.mine = st.mine.filter(m => m.id !== id); }
async function shrinkAll(files) {
  const out = []; for (const f of files) try { const b = await createImageBitmap(f), k = Math.min(1, 1600 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); out.push(await new Promise(r => c.toBlob(r, 'image/jpeg', .84))); } catch {}
  return out;
}
function startAdd() { st.adding = true; const h = $('#hint'); h.innerHTML = `${t('tapmap')} <button>${t('cancel')}</button>`; h.hidden = false; h.querySelector('button').onclick = endAdd; map.getCanvas().style.cursor = 'crosshair'; }
function endAdd() { st.adding = false; $('#hint').hidden = true; map.getCanvas().style.cursor = ''; }
function editPlace(p) {
  let ph = [];
  dlg.innerHTML = `<form class="body" id="pf"><h2>${t('mine')}</h2><label>${t('name')}<input class="name" id="p-name" required maxlength="90"></label><label>${t('want')}<select id="p-cat">${CATS.map(c => `<option value="${c}">${t(c)}`).join('')}</select></label><label>${t('note')}<textarea id="p-note" maxlength="1200"></textarea></label>
<label class="quiet file">${t('addphoto')}<input type="file" id="p-photo" accept="image/*" multiple></label><div class="thumbs" id="p-th"></div><p class="small">${t('localnote')}</p><div class="row"><button class="main">${t('save')}</button><button type="button" class="quiet" id="p-x">${t('cancel')}</button></div></form>`;
  dlg.showModal(); $('#p-x').onclick = () => dlg.close();
  $('#p-photo').onchange = async e => { ph.push(...await shrinkAll(e.target.files)); $('#p-th').innerHTML = ph.map(b => `<img src="${photoURL(b)}" alt="">`).join(''); };
  $('#pf').onsubmit = async e => { e.preventDefault(); const o = { id:'u' + uid(), p, name:$('#p-name').value.trim(), cat:$('#p-cat').value, note:$('#p-note').value.trim(), photos:ph }; if (!o.name) return; try { await put(o); } catch { st.mine.push(o); } dlg.close(); refreshMine(); };
}
function refreshMine() {
  const own = st.mine.filter(m => m.p), has = st.mine.length;
  $('#mine').innerHTML = `<h2>${t('myplaces')}</h2>${own.length ? `<div class="grid">${own.map(m => `<div class="cell"><button class="card" data-open="${esc(m.id)}">${pic(m)}<span class="cap">${esc(m.name)}</span><span class="meta">${t(m.cat)}</span></button></div>`).join('')}</div>` : ''}<p class="small">${t('localnote')}</p><div class="row"><button class="quiet" id="m-add">${t('mine')}</button>${has && !TG ? `<button class="quiet" id="m-exp">${t('exp')}</button>` : ''}<label class="quiet file">${t('imp')}<input type="file" id="m-imp" accept=".json,application/json"></label></div>`;
  $('#m-add').onclick = startAdd; if ($('#m-exp')) $('#m-exp').onclick = exportMine; $('#m-imp').onchange = e => importMine(e.target.files[0]);
  if (st.direct) render(); drawPins();
}
const toData = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
async function exportMine() {
  const d = []; for (const m of st.mine) d.push({ ...m, photos:await Promise.all((m.photos || []).map(toData)) });
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ scenic:1, places:d })], { type:'application/json' })); a.download = 'scenic-places.json'; a.click();
}
async function importMine(f) {
  try { const j = JSON.parse(await f.text()); if (!Array.isArray(j.places)) throw 0;
    for (const m of j.places) { if (typeof m.id !== 'string' || !(m.of || (Array.isArray(m.p) && m.p.length === 2 && m.p.every(Number.isFinite)))) continue; const photos = [];
      for (const s of m.photos || []) if (/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s)) photos.push(new Blob([Uint8Array.from(atob(s.split(',')[1]), c => c.charCodeAt(0))], { type:'image/jpeg' }));
      await put({ id:m.id, of:m.of && String(m.of), p:m.p, name:String(m.name || ''), cat:CATS.includes(m.cat) ? m.cat : 'odd', note:String(m.note || ''), photos }); }
    refreshMine();
  } catch { status('JSON?', true); }
}

/* ---------- ведение по маршруту ---------- */
let nav = null;
const along = (T, a) => { a = Math.min(Math.max(a, 0), T.cum.at(-1)); const i = Math.max(1, T.cum.findIndex(c => c >= a)), u = (a - T.cum[i-1]) / (T.cum[i] - T.cum[i-1] || 1); return { i, p:[0, 1].map(n => T.line[i-1][n] + u * (T.line[i][n] - T.line[i-1][n])) }; };
// Где мы на маршруте. Сначала ищем рядом с прошлым местом: дорога «туда и обратно» идёт по одной улице, и обратную часть нельзя принять за нашу
function onRoute(T, p) {
  if (!nav.mp) nav.mp = p; else if (hav(nav.mp, p) > 12) { nav.mv = bearing(nav.mp, p); nav.mp = p; }
  const n = T.line.length - 1, mv = nav.mv, end = T.cum.findIndex(c => c >= nav.at + 150), a = Math.max(0, along(T, nav.at - 60).i - 1);
  let pr = project(T.line, T.cum, p, a, end < 0 ? n : end, mv); if (pr.d < 45) return pr;
  // Круг кончается там же, где начался: в первой половине пути конец не рассматриваем
  const far = T.loop && nav.at < T.cum.at(-1) / 2 ? T.cum.findIndex(c => c >= T.cum.at(-1) * .6) : n;
  pr = project(T.line, T.cum, p, Math.max(0, nav.last - 5), Math.min(far, nav.last + 400), mv); if (pr.d > 80) { const g = project(T.line, T.cum, p, 0, far, mv); if (g.d < pr.d - 40) pr = g; }
  return pr;
}
// Проеханная часть линии исчезает за стрелкой
function trimLine(T, at, z) {
  if (!ready || nav.demo && Date.now() - (nav.cutAt || 0) < 250 && at < T.cum.at(-1)) return; nav.cutAt = Date.now();
  const { i, p } = along(T, at); setSrc('trip', gj(T.cum.at(-1) - at < 1 ? [] : [p, ...T.line.slice(i)]));
  const step = 110 * 78271 * Math.cos(p[1] * R) / 2 ** z, F = []; if (z >= 12) for (let a = Math.ceil((at + step * .4) / step) * step; a < Math.min(T.cum.at(-1), at + step * 40); a += step) F.push({ type:'Feature', properties:{ b:bearing(along(T, a - 5).p, along(T, a + 5).p) - 90 }, geometry:{ type:'Point', coordinates:along(T, a).p } });
  setSrc('ahead', gjs(F));
}
const TURN = { 1:'t_start',2:'t_start',3:'t_start',4:'t_arrive',5:'t_arrive',6:'t_arrive',7:'t_cont',8:'t_cont',9:'t_sr',10:'t_r',11:'t_hr',12:'t_u',13:'t_u',14:'t_hl',15:'t_l',16:'t_sl',17:'t_cont',18:'t_xr',19:'t_xl',20:'t_xr',21:'t_xl',22:'t_cont',23:'t_kr',24:'t_kl',25:'t_merge',26:'t_ring',27:'t_cont',28:'t_ferry',29:'t_cont',37:'t_merge',38:'t_merge' };
const turnText = s => t(TURN[s.type] || 't_cont').replace('{n}', s.n || 1);
// Голос. Системный голос iPhone останавливает музыку, поэтому фразы записаны заранее (voice/) и звучат поверх неё. Для остальных языков говорит телефон
const VOICED = ['ru','en','sr','es','fr','de','it','pt']; let voiceOn = store.get('voice') !== '0', actx = null, talk = [], sayNo = 0, spoke = false; const voices = {};
// Звук смешивается с чужой музыкой, а не забирает её. Ставим до первого звука и перед каждой фразой
const mixSound = () => { try { if (navigator.audioSession && navigator.audioSession.type !== 'ambient') navigator.audioSession.type = 'ambient'; } catch {} };
mixSound();
// Разрешение на звук браузер даёт только в момент нажатия
function wakeAudio() {
  if (!voiceOn || !VOICED.includes(lang)) return; mixSound();
  try { actx ??= new (window.AudioContext || window.webkitAudioContext)(); if (actx.state !== 'running') actx.resume().catch(() => {}); loadVoice(lang); } catch {}
}
const loadVoice = l => voices[l] ??= Promise.all([fetch(`voice/${l}.json`).then(r => r.ok ? r.json() : Promise.reject(r.status)), fetch(`voice/${l}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => new Promise((ok, no) => actx.decodeAudioData(b, ok, no)))]).then(([map, buf]) => ({ map, buf })).catch(e => { console.warn('voice', e); setTimeout(() => delete voices[l], 5000); return null; });
function hush() { sayNo++; talk.forEach(s => { try { s.stop(); } catch {} }); talk = []; if (spoke) speechSynthesis.cancel(); }
async function say(keys, text) {
  if (!voiceOn) return; hush(); const no = sayNo;
  if (VOICED.includes(lang)) { // системный голос здесь не включаем никогда: он останавливает музыку
    if (!actx) return; mixSound(); if (actx.state !== 'running') actx.resume().catch(() => {}); const v = await loadVoice(lang); if (no !== sayNo || !v) return;
    let at = actx.currentTime + .05; for (const k of keys) { const c = v.map[k]; if (!c) continue; const s = actx.createBufferSource(); s.buffer = v.buf; s.connect(actx.destination); s.start(at, Math.max(0, c[0] - .02), c[1] + .1); at += c[1] + .1; talk.push(s); }
    return;
  }
  if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(text); u.lang = { zh:'zh-CN', sr:'sr-RS' }[lang] || lang; spoke = true; speechSynthesis.speak(u);
}
const sayTurn = (s, d) => { const k = TURN[s.type] || 't_cont', T = turnText(s); say([...(d ? ['in' + Math.min(400, Math.max(50, Math.round(d / 50) * 50))] : []), k === 't_ring' ? k + Math.min(8, s.n || 1) : k], d ? `${t('in_')} ${dist(d)}: ${T}` : T); };
function paintVoice() { const b = $('#voice'); b.setAttribute('aria-pressed', voiceOn); b.title = b.ariaLabel = t(voiceOn ? 'voiceOff' : 'voiceOn'); b.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><path class="f" d="M5 12H10L17 6V26L10 20H5Z"/>${voiceOn ? '<path d="M21 12Q24 16 21 20M24.500 8Q30 16 24.500 24"/>' : '<path d="M22 12L29 20M29 12L22 20"/>'}</svg>`; }
$('#voice').onclick = () => { voiceOn = !voiceOn; store.set('voice', voiceOn ? '1' : '0'); paintVoice(); if (!voiceOn) hush(); else { wakeAudio(); if (nav?.s) sayTurn(nav.s); } };
document.addEventListener('click', () => { if (nav && !nav.demo && actx?.state !== 'running') wakeAudio(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && nav && actx && actx.state !== 'running') actx.resume().catch(() => {}); });
function startNav(demo) {
  const T = st.trip; if (!T) return; nav = { T, k:1, said:{}, off:0, last:0, at:0, demo, left:[...st.stops] }; document.body.classList.add('navon'); $('#nav').hidden = false; paintVoice(); if (!demo) wakeAudio(); $('#navpark').hidden = demo || !DRIVE.includes(st.mode); dot?.getElement().style.setProperty('display', 'none'); map.resize();
  const e = document.createElement('div'); e.className = 'me go'; e.innerHTML = '<svg viewBox="0 0 48 48"><path d="M24 3L43 43L24 34L5 43Z"/></svg>'; me = new maplibregl.Marker({ element:e, rotationAlignment:'map', pitchAlignment:'map' }).setLngLat(T.line[0]).addTo(map);
  calmMap(true); loadSigns(T);
  navigator.wakeLock?.request('screen').then(w => nav ? nav.wake = w : w.release()).catch(() => {});
  if (demo) { let d = 0; const total = T.cum.at(-1), v = total / 90 / 10; onPos(T.line[0]); nav.timer = setInterval(() => { d += v; const i = Math.max(1, T.cum.findIndex(c => c >= d)); onPos(d >= total ? T.line.at(-1) : (() => { const u = (d - T.cum[i-1]) / (T.cum[i] - T.cum[i-1] || 1); return [0, 1].map(n => T.line[i-1][n] + u * (T.line[i][n] - T.line[i-1][n])); })()); if (d >= total) clearInterval(nav?.timer); }, 100); }
  else { sayTurn(T.steps[0]); onPos(T.line[0], 0, true); nav.watch = geo.watch(p => onPos([p.coords.longitude, p.coords.latitude], p.coords.accuracy), e => { $('#turn').textContent = e.code === 1 ? geoHelp() : t('eGeo'); }, { enableHighAccuracy:true, maximumAge:1000 }); }
}
function onPos(p, acc = 0, first) {
  if (!nav) return; const { T } = nav, pr = onRoute(T, p);
  me.setLngLat(pr.d < 45 ? pr.pt : p);
  if (!nav.demo && !first && pr.d > Math.max(70, acc * 1.5)) { if (++nav.off >= 4) reroute(p); } else { nav.off = 0; nav.last = pr.i; nav.at = pr.at; }
  const k = T.steps.findIndex(s => T.cum[s.i] > pr.at + 8), s = T.steps[k < 0 ? T.steps.length - 1 : k], d = Math.max(0, T.cum[s.i] - pr.at), left = T.cum.at(-1) - pr.at;
  while (nav.left[0]?.must && hav(p, nav.left[0].p) < 120) nav.left.shift(); // дела проезжаем строго по порядку
  nav.left = nav.left.filter(x => x.must || !(hav(p, x.p) < 150 || (project(T.line, T.cum, x.p).at < pr.at - 300)));
  const end = left < 30; nav.s = s;
  drawTurn(T, s, k, d, end, pr.at);
  const sec = T.time * left / T.cum.at(-1); $('#eta').textContent = `${dist(left)}, ${dur(sec)}, ${clock(Date.now() + sec * 1000)}`;
  if (!nav.demo) for (const lim of [400, 60]) if (d < lim && !nav.said[k + ':' + lim]) { nav.said[k + ':' + lim] = 1; nav.said[k + ':400'] = 1; sayTurn(s, lim === 400 && d); break; }
  const z = nav.demo ? Math.max(9, 15 - Math.log2(T.dist / 3000 + 1) * .7) : 16;
  if (pr.d < 45) trimLine(T, pr.at, z);
  const brg = heading(T, pr.at); me.setRotation(brg); nav.brg = brg; limitAt(p, brg, pr.d < 45);
  const cam = signs.find(x => x.cam && x.at > pr.at - 10 && x.at - pr.at < 700); $('#speedcam').hidden = !cam; if (cam) $('#speedcam').innerHTML = `<img alt="" src="${artImg(cam.cam & 2 ? 'camred' : 'camera')}">${cam.lim ? `<i>${cam.lim}</i>` : ''}<span><b>${dist(Math.max(0, cam.at - pr.at))}</b>${esc(camText(cam))}</span>`;
  if (!nav.held) { if (nav.demo) map.jumpTo({ center:me.getLngLat(), zoom:z, bearing:0, pitch:0 }); else map.easeTo({ center:me.getLngLat(), zoom:d < 250 ? 17 : z, bearing:brg, pitch:45, padding:{ top:innerHeight * .38, bottom:0, left:0, right:0 }, duration:first ? 0 : 950, easing:x => x }); }
}
// Куда смотрит дорога в этой точке: по ней разворачиваем карту
function heading(T, at) { return bearing(along(T, at - 4).p, along(T, at + 22).p); }
const bearing = (a, b) => (Math.atan2((b[0] - a[0]) * Math.cos(a[1] * Math.PI / 180), b[1] - a[1]) * 180 / Math.PI + 360) % 360;
// Стрелки манёвров и полос нарисованы на сетке 32×32, стебель снизу
const ARW = { straight:'M16 29V5M9 12L16 4L23 12', right:'M10 29V17C10 13 12 11 16 11H26M20 4L27 11L20 18', left:'M22 29V17C22 13 20 11 16 11H6M12 4L5 11L12 18', 'slight right':'M12 29V19C12 16 13 14 15 12L23 5M14 4.500L23.500 4.500L23.500 14', 'slight left':'M20 29V19C20 16 19 14 17 12L9 5M18 4.500L8.500 4.500L8.500 14',
  'sharp right':'M9 29V8C9 5 12 4 14 7L24 20M25 10V21H14', 'sharp left':'M23 29V8C23 5 20 4 18 7L8 20M7 10V21H18', uturn:'M23 29V12C23 3 10 3 10 12V22M4 16L10 23L16 16', arrive:'M9 29V4M9 5H25L21 10.500L25 16H9',
  ring:'M16 30V23M16 23A8 8 0 1 1 23 17M27 11L23.500 18L17 14' };
const arw = (d, on = true) => `<svg class="arw${on ? '' : ' off'}" viewBox="0 0 32 32" aria-hidden="true"><path d="${ARW[d] || ARW.straight}"/></svg>`;
const DIR = { 4:'arrive', 5:'arrive', 6:'arrive', 9:'slight right', 10:'right', 11:'sharp right', 12:'uturn', 13:'uturn', 14:'sharp left', 15:'left', 16:'slight left', 18:'slight right', 19:'slight left', 20:'slight right', 21:'slight left', 23:'slight right', 24:'slight left', 26:'ring', 37:'slight right', 38:'slight left' };
const dirOf = s => DIR[s.type] || (s.type === 25 && ARW[s.dir] ? s.dir : 'straight');
function drawTurn(T, s, k, d, end, at) {
  const far = T.lanes?.find(x => x.turn && x.i === s.i && d < 400) || T.lanes?.find(x => T.cum[x.i] > at - 5 && T.cum[x.i] - at < (x.turn && s.type >= 18 && s.type <= 24 && d > 400 ? 1500 : 500) && T.cum[x.i] <= T.cum[s.i] + 5), next = !end && T.steps[k + 1], gap = next ? T.cum[next.i] - T.cum[s.i] : 1e9;
  const h = `<div class="now">${arw(end ? 'arrive' : dirOf(s))}<div><b>${end ? esc(t('t_arrive')) : dist(d)}</b><span>${esc(end ? st.to.name : turnText(s))}</span></div>${gap < 250 && !end ? `<div class="then">${arw(dirOf(next))}</div>` : ''}</div>`
    + (!end && (s.dest || s.exit) ? `<div class="sign">${s.exit ? `<i>${esc(s.exit)}</i>` : ''}${esc(s.dest.replace(/^[^:]*: /, m => m).split(',').slice(0, 3).join(', '))}</div>` : !end && s.street ? `<small>${esc(s.street)}</small>` : '')
    + (far ? `<div class="lanes">${far.l.map(([dirs, ok]) => { const main = ok && dirs.includes(far.dir) ? far.dir : dirs[0] || 'straight'; return `<span class="${ok ? 'ok' : ''}">${arw(main, ok)}${dirs.filter(x => x !== main).slice(0, 1).map(x => arw(x, false)).join('')}</span>`; }).join('')}</div>` : '');
  if (nav.html !== h) { nav.html = h; $('#turn').innerHTML = h; }
}
// Ограничения скорости лежат рядом с сайтом клетками по 0,1°. Где в OpenStreetMap знака нет, ничего не показываем
const roadCells = {}; const roadCell = k => roadCells[k] ??= fetch(`roads/${k}.json`).then(r => r.ok ? r.json() : { v:[] }).then(j => { const c = roadCells[k]; c.n = j.n || []; c.data = j.v.map(([f, b, d]) => { let x = d[0], y = d[1]; const P = [[x / 1e5, y / 1e5]]; for (let i = 2; i < d.length; i += 2) P.push([(x += d[i]) / 1e5, (y += d[i + 1]) / 1e5]); return [f, b, P]; }); }).catch(() => { setTimeout(() => delete roadCells[k], 15000); });
// Светофоры и камеры: берём те, что стоят на самой линии маршрута
async function loadSigns(T) {
  signs = []; setSrc('signs', signsGJ()); if (!DRIVE.includes(st.mode)) return;
  const keys = [...new Set(T.line.map(p => `${Math.floor(p[0] * 10)}_${Math.floor(p[1] * 10)}`))]; await pool(keys.map(k => () => roadCell(k)), 6); if (nav?.T !== T) return;
  const seen = new Set(), found = []; for (const k of keys) for (const [cam, x, y, lim, x2, y2] of roadCells[k]?.n || []) {
    const p = [x / 1e5, y / 1e5], q = project(T.line, T.cum, p); if (q.d > (cam === 1 || cam === 3 ? 18 : cam ? 10 : 6)) continue;
    if (cam === 2) { const e = project(T.line, T.cum, [x2 / 1e5, y2 / 1e5]); if (e.d > 10 || e.at <= q.at || e.at - q.at > 250) continue; } // едем через перекрёсток именно так, как смотрит камера
    if (!cam) { const id = Math.round(q.at / 45); if (seen.has(id)) continue; seen.add(id); } found.push({ cam, p, at:q.at, lim:lim || 0 });
  }
  // Соседние камеры одного места показываем одним знаком
  for (const x of found.sort((a, b) => a.at - b.at)) { const o = x.cam && [...signs].reverse().find(y => y.cam && x.at - y.at < 45); if (o && !(o.lim && x.lim && o.lim !== x.lim)) { o.cam |= x.cam; o.lim ||= x.lim; } else signs.push(x); }
  setSrc('signs', signsGJ());
}
function limitAt(p, brg, on) {
  const k = `${Math.floor(p[0] * 10)}_${Math.floor(p[1] * 10)}`, c = roadCell(k); let best = 14, v = 0, kx = Math.cos(p[1] * Math.PI / 180) * 111320, ky = 110540;
  if (on && c.data && DRIVE.includes(st.mode)) for (const [f, b, P] of c.data) for (let i = 1; i < P.length; i++) {
    const ax = (P[i-1][0] - p[0]) * kx, ay = (P[i-1][1] - p[1]) * ky, dx = (P[i][0] - P[i-1][0]) * kx, dy = (P[i][1] - P[i-1][1]) * ky; if (Math.abs(ax) > 3000 || Math.abs(ay) > 3000) break;
    const u = Math.min(1, Math.max(0, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1))), q = Math.hypot(ax + u * dx, ay + u * dy); if (q >= best) continue;
    const a = Math.abs(((Math.atan2(dx, dy) * 180 / Math.PI - brg + 540) % 360) - 180), w = a < 30 ? f : a > 150 ? b : null; if (w == null) continue; best = q; v = w; }
  $('#limit').hidden = !v; $('#limit').textContent = v || '';
}
async function reroute(p) {
  if (nav.re) return; const n = nav; n.re = true; $('#turn').textContent = t('offroute'); say(['offroute'], t('offroute'));
  try { const T = await road([p, ...n.left.map(s => s.p), st.to.p]); if (nav !== n) return; n.T = T; loadSigns(T); n.last = n.at = 0; n.said = {}; setLine('trip', T.line); } catch {} finally { n.off = 0; setTimeout(() => n.re = false, 8000); }
}
function stopNav() { if (!nav) return; clearInterval(nav.timer); geo.clear(nav.watch); nav.wake?.release(); nav = null; me?.remove(); dot?.getElement().style.removeProperty('display'); hush(); document.body.classList.remove('navon'); $('#nav').hidden = true; $('#limit').hidden = $('#speedcam').hidden = true; signs = []; setSrc('signs', signsGJ()); calmMap(false); map.stop(); map.setPadding({ top:0, bottom:0, left:0, right:0 }); map.jumpTo({ bearing:0, pitch:0 }); map.resize(); if (st.trip) { setLine('trip', st.trip.line); fit(st.trip.line); } }
map.on('dragstart', () => { if (nav) { nav.held = true; clearTimeout(nav.ht); nav.ht = setTimeout(() => nav && (nav.held = false), 8000); } });

/* ---------- парковка ---------- */
// Пока навигатор открыт, следим за скоростью: ехали, потом полторы минуты стоим или идём — значит, припарковались там, где остановились
const DRIVE = ['car','moto','scooter','truck'];
let car = null, tr = null;
const saveCar = () => { try { car ? localStorage.setItem('car', JSON.stringify(car)) : localStorage.removeItem('car'); } catch {} if (TG?.isVersionAtLeast('6.9')) car ? TG.CloudStorage.setItem('car', JSON.stringify(car)) : TG.CloudStorage.removeItem('car'); paintCar(); drawPins(); };
function park(p, auto) { const c = car = { p, at:Date.now(), auto:!!auto, addr:'' }; saveCar(); nameAt(p).then(n => { if (car === c && n.sub) { c.addr = n.name; saveCar(); } }); }
function track() {
  if (tr) return; tr = { last:null, slow:null, drove:false };
  tr.id = geo.watch(e => fix([e.coords.longitude, e.coords.latitude], e.coords.speed, e.coords.accuracy, e.timestamp || Date.now()), e => { if (e.code === 1 && tr) { geo.clear(tr.id); tr = null; } }, { enableHighAccuracy:true, maximumAge:2000 });
}
setInterval(() => checkParked(Date.now()), 5000);
function fix(p, speed, acc, now) {
  dot?.setLngLat(p); const L = tr.last;
  if (speed == null || speed < 0) { if (L && now - L.now < 3000) return; speed = L && now - L.now < 60000 && acc < 80 ? Math.max(0, hav(p, L.p) - acc / 2) / ((now - L.now) / 1000) : 0; }
  tr.last = { p, now, acc };
  if (speed > 6) { if (DRIVE.includes(st.mode)) tr.drove = true; tr.slow = null; if (car?.auto && now - car.at < 9e5) { car = null; saveCar(); } } // снова поехали: это был светофор или пробка
  else if (speed > 3) tr.slow = null;
  else if (!tr.slow) tr.slow = { p, now };
  checkParked(now);
}
function checkParked(now) { if (tr?.drove && tr.slow && now - tr.slow.now > 90000) { tr.drove = false; park(tr.slow.p, true); } }
async function parkHere() {
  try { const p = await here(); if (tr) tr.drove = false; park(p, false); geoMsg(''); return true; }
  catch (e) { geoMsg(e.code === 1 ? geoHelp() : t('eGeo')); return false; }
}
async function toCar() {
  const c = car, b = $('#c-go'); if (!c) return; b.disabled = true;
  try { const p = await here(); geoMsg(''); st.mode = 'walk';
    $('#from').value = t('myloc'); $('#to').value = t('carParked'); setPlan('go'); clearTrip(); st.must = []; st.from = { p, name:t('myloc') }; st.to = { p:c.p, name:t('carParked') }; paint();
    st.direct = st.trip = await road([p, c.p]); render(); showTrip(); startNav(false); }
  catch (e) { geoMsg(e.code === 1 ? geoHelp() : e.code ? t('eGeo') : t('eBusy')); if ($('#c-go')) $('#c-go').disabled = false; }
}
function paintCar() {
  $('#car').innerHTML = car ? `<div class="box"><b>${t('carParked')}</b><span class="small">${esc([car.addr, new Date(car.at).toLocaleString(lang, { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' })].filter(Boolean).join(', '))}</span><div class="row"><button class="main" id="c-go">${t('backToCar')}</button><button class="quiet" id="c-del">${t('remove')}</button></div></div>` : `<button class="quiet" id="c-park">${t('parkedHere')}</button>`;
  if (car) { $('#c-go').onclick = toCar; $('#c-del').onclick = () => { car = null; saveCar(); }; } else $('#c-park').onclick = parkHere;
}

/* ---------- запуск ---------- */
// Две плашки: обычный навигатор и «Хочу покататься» с красивыми местами
function setPlan(p) { if (st.plan === p) return; clearTrip(); st.plan = p; clearTrip(); paintForm(); if (ready) calmMap(!!nav); }
function paintForm() {
  const ride = st.plan === 'ride', loop = ride && (!st.to || st.loop);
  document.querySelectorAll('[data-plan]').forEach(b => { b.ariaChecked = b.dataset.plan === st.plan; b.innerHTML = (b.dataset.plan === 'go' ? icon('car') : `<img alt="" src="${artImg(C.set ? 'bow' : 'view')}">`) + t(b.dataset.plan === 'go' ? 'planGo' : 'planRide'); });
  $('#wantrow').hidden = $('#tworow').hidden = !ride; $('#to').placeholder = t(ride ? 'optional' : 'ph'); $('#build').textContent = t(!ride ? 'buildGo' : loop ? 'buildLoop' : 'build');
  $('#budgetname').textContent = t(loop ? 'rideTime' : 'extra'); $('#budget').innerHTML = (loop ? [60, 90, 120, 180, 240, 360] : [15, 30, 60, 90, 120, 180, 300]).map(m => `<option value="${m}"${m === (loop ? st.ride : st.budget) ? ' selected' : ''}>${dur(m * 60)}`).join('');
  $('#vias').hidden = loop; $('#vias').innerHTML = st.must.map(s => `<div class="field"><label>${t('via')}</label><b>${esc(s.name)}</b><button type="button" class="ico" data-unvia="${esc(s.id)}" aria-label="${t('remove')}">${icon('x')}</button></div>`).join('');
  $('#addvia').hidden = ride || !$('#viarow').hidden; $('#addvia').innerHTML = icon('plus') + t('addvia'); $('#viax').innerHTML = icon('x'); if (ride) $('#viarow').hidden = true;
}
$('#plan').onclick = e => { const b = e.target.closest('button'); if (b) { setPlan(b.dataset.plan); autoGo(); } };
$('#addvia').onclick = () => { $('#viarow').hidden = false; paintForm(); $('#via').focus(); };
$('#viax').onclick = () => { $('#via').value = ''; $('#via-s').hidden = true; $('#viarow').hidden = true; paintForm(); };
$('#vias').onclick = e => { const b = e.target.closest('[data-unvia]'); if (!b) return; st.must = st.must.filter(m => m.id !== b.dataset.unvia); clearTrip(); paintForm(); autoGo(); };
function paint() {
  document.documentElement.lang = lang === 'sr' ? 'sr-Latn' : lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = t('title');
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); document.querySelectorAll('input[data-ph]').forEach(e => e.placeholder = t(e.dataset.ph));
  document.querySelectorAll('[data-title]').forEach(e => { e.title = t(e.dataset.title); e.ariaLabel = e.title; });
  $('#modes').innerHTML = Object.keys(MODES).map(m => `<button type="button" role="radio" data-m="${m}" aria-checked="${m === st.mode}">${icon(m)}${t(m)}</button>`).join('');
  $('#cats').innerHTML = CATS.map(c => `<button type="button" data-c="${c}" aria-pressed="${st.cats.has(c)}">${t(c)}</button>`).join('');
  $('#addplace').innerHTML = icon('plus') + t('mine'); $('#addplace').ariaLabel = t('mine'); $('#whenrow').hidden = st.mode !== 'transit'; $('#calmrow').hidden = !['car','moto','truck'].includes(st.mode);
  paintForm(); paintCar(); refreshMine(); mapLang(); paintLook();
}
const wanted = store.get('lang') || (TG?.initDataUnsafe?.user?.language_code || navigator.language).slice(0, 2).replace(/^(hr|bs)$/, 'sr'); lang = LANGS[wanted] ? wanted : 'en';
$('#lang').innerHTML = Object.entries(LANGS).map(([k, v]) => `<option value="${k}"${k === lang ? ' selected' : ''}>${v}`).join('');
$('#lang').onchange = e => { lang = e.target.value; store.set('lang', lang); const re = st.direct && st.cands.length; paint(); if (re) build(); };
$('#loc').innerHTML = icon('loc'); $('#swap').innerHTML = icon('swap');
// Геопозиция: спрашиваем сразу при открытии, чтобы маршрут начинался оттуда, где человек находится
const ask = o => geo.get(o);
// Свежая точка из слежения быстрее нового запроса, а старая выручает, если новый не ответил
async function here() {
  const L = tr?.last; if (L && Date.now() - L.now < 15000 && L.acc < 60) return L.p;
  try { const g = await ask({ enableHighAccuracy:true, timeout:10000, maximumAge:5000 }); return [g.coords.longitude, g.coords.latitude]; }
  catch (e) { if (e.code !== 1 && L && Date.now() - L.now < 3e5) return L.p; throw e; }
}
let dot = null, locating = false;
function geoHelp() {
  if (tgLM) return t('eDenied') + ' ' + t('gTG');
  const ua = navigator.userAgent, k = /iPhone|iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'gIOS' : /Macintosh/.test(ua) && !/Chrome|Firefox/.test(ua) ? 'gSafari' : /Macintosh/.test(ua) ? 'gMac' : '';
  return t('eDenied') + (k && STR[k][Object.keys(LANGS).indexOf(lang)] ? ' ' + t(k) : '');
}
const geoMsg = m => { $('#geomsg').textContent = m; $('#geomsg').hidden = !m; };
async function locate(auto) {
  if (locating) return; locating = true; const inp = $('#from'), busy = () => auto && (st.from || inp.value.trim()); inp.placeholder = t('locating');
  try {
    let p; try { p = await ask({ timeout:9000, maximumAge:60000 }); } catch (e) { if (e.code === 1) throw e; p = await ask({ enableHighAccuracy:true, timeout:15000 }); }
    const c = [p.coords.longitude, p.coords.latitude];
    if (!dot) { const e = document.createElement('div'); e.className = 'me'; dot = new maplibregl.Marker({ element:e }).setLngLat(c).addTo(map); } else dot.setLngLat(c);
    geoMsg(''); track(); if (busy()) return; status('');
    const x = { p:c, name:t('myloc'), sub:'' }; setPoint('from', x); if (st.link) { st.link = false; build(true, false); } else autoGo();
    nameAt(c).then(n => { if (st.from !== x) return; x.cc = n.cc; if (n.sub) { x.name = `${t('myloc')}, ${n.name}`; inp.value = x.name; if (st.direct) render(); } });
  } catch (e) { if (!busy()) geoMsg(e.code === 1 ? geoHelp() : t('eGeo')); }
  finally { locating = false; inp.placeholder = t('ph'); }
}
$('#loc').onclick = () => locate(false);
$('#swap').onclick = () => { const a = st.from, b = st.to; if (st.loop) return; st.must.reverse(); st.from = b; st.to = a; $('#from').value = b?.name || ''; $('#to').value = a?.name || ''; clearTrip(); paintForm(); autoGo(); };
$('#modes').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.mode = b.dataset.m; clearTrip(); paint(); autoGo(); };
$('#cats').onclick = e => { const b = e.target.closest('button'); if (!b) return; const c = b.dataset.c; if (st.cats.has(c)) { if (st.cats.size > 1) st.cats.delete(c); } else st.cats.add(c); b.ariaPressed = st.cats.has(c); if (!st.direct) render(); };
$('#budget').onchange = e => { st[!st.to || st.loop ? 'ride' : 'budget'] = +e.target.value; }; $('#nstops').onchange = e => st.max = +e.target.value; $('#calm').onchange = e => { st.calm = e.target.checked; if (st.plan === 'go') { clearTrip(); autoGo(); } };
$('#when').onchange = clearTrip;
$('#form').onsubmit = e => { e.preventDefault(); build(); };
$('#addplace').onclick = startAdd; $('#navstop').onclick = stopNav; $('#navpark').onclick = async () => { if (await parkHere()) stopNav(); else $('#turn').textContent = $('#geomsg').textContent; };
$('#panel').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.open) openPlace(byId(b.dataset.open)); else if (b.dataset.add) addStop(byId(b.dataset.add)); else if (b.dataset.rm) setStops(st.stops.filter(s => s.id !== b.dataset.rm));
  else if (b.id === 'go') startNav(false); else if (b.id === 'demo') startNav(true); else if (b.id === 'other') build(false); else if (b.id === 'along') { setPlan('ride'); build(); } else if (b.dataset.to) goTo(byId(b.dataset.to)); });
try { car = JSON.parse(localStorage.getItem('car')); if (!Array.isArray(car?.p)) car = null; } catch {}
setupField('from'); setupField('via'); setupField('to'); paint();
tx('readonly', s => s.getAll()).then(a => { st.mine = a || []; refreshMine(); }).catch(() => {});
// Готовый маршрут по ссылке: #r=широта,долгота,название~широта,долгота,название. Начало там, где человек сейчас; последняя точка конечная
function fromLink() {
  const h = location.hash.match(/^#r=(.+)/); if (!h) return;
  let L; try { L = decodeURIComponent(h[1]).split('~').map(x => { const [a, b, ...n] = x.split(','); return { p:[+b, +a], name:n.join(',').trim() || `${a}, ${b}`, sub:'' }; }); } catch { return; }
  L = L.filter(x => Math.abs(x.p[0]) <= 180 && Math.abs(x.p[1]) <= 85); if (!L.length) return;
  setPlan('go'); setPoint('to', L.pop()); st.must = L.map((x, i) => ({ ...x, id:'must' + i, must:true })); st.link = true; paintForm();
}
addEventListener('hashchange', () => { stopNav(); fromLink(); if (st.link) { linkAt = Date.now(); checked = 0; refreshApp(); } if (st.link && st.from) { st.link = false; build(true, false); } else locate(true); });
fromLink();
locate(true);
if (TG?.isVersionAtLeast('6.9') && !car) TG.CloudStorage.getItem('car', (e, v) => { try { const c = JSON.parse(v); if (!car && Array.isArray(c?.p)) { car = c; paintCar(); drawPins(); } } catch {} });

/* ---------- свежая версия ---------- */
// Телефон держит вкладку открытой днями. Если на сайте версия новее, перезагружаемся, но не во время поездки и не поверх маршрута
let checked = 0, hidAt = 0, linkAt = /^#r=/.test(location.hash) ? Date.now() : 0;
async function refreshApp() {
  if (!/^http/.test(location.protocol) || document.hidden || Date.now() - checked < 60000) return; checked = Date.now();
  // Маршрут, к которому не возвращались три часа, переносим в новую версию ссылкой: те же остановки, начало там, где человек сейчас
  const old = st.trip && !st.loop && !TG && hidAt && Date.now() - hidAt > 108e5 && st.from?.name.startsWith(t('myloc')), typing = () => /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  const idle = () => !nav && (old || Date.now() - linkAt < 20000 || !st.trip && !st.to) && !st.adding && !typing() && !document.querySelector('dialog[open]');
  try {
    const u = location.pathname, r = await fetch(u, { method:'HEAD', cache:'no-store' }), m = r.ok && r.headers.get('last-modified'); if (!m || Date.parse(m) - Date.parse(document.lastModified) < 2000 || store.get('reloaded') === m) return;
    if (!(await fetch(u, { cache:'reload' }).then(x => x.ok && x.arrayBuffer())) || !idle()) { checked = 0; return; }
    if (old && Date.now() - linkAt >= 20000) history.replaceState(null, '', '#r=' + [...st.stops, st.to].map(s => encodeURIComponent(`${s.p[1]},${s.p[0]},${s.name.replaceAll('~', ' ')}`)).join('~'));
    store.set('reloaded', m); location.reload();
  } catch {}
}
refreshApp(); addEventListener('pageshow', refreshApp); document.addEventListener('visibilitychange', () => { if (document.hidden) hidAt = Date.now(); else refreshApp(); });
