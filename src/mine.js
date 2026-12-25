/* ---------- любимые места: папки, отметки на карте, перенос ссылкой ----------
   Места хранит только браузер человека. Ссылка #m=… несёт их внутри себя после «#», серверу эта часть не передаётся. */
const FOLDERS = ['sights','cafe','food','spa','sport','shop','health','service','hotel','addr','other'];
Object.assign(I, {
  f_sights:I.odd, f_other:'<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0112 6.500 4.500 4.500 0 0121 8.500C21 11.500 19 15 12 20z"/>',
  f_cafe:'<path d="M4 9h12v6a4 4 0 01-4 4H8a4 4 0 01-4-4zM16 10h2a2.500 2.500 0 010 5h-2M8 3v3M12 3v3"/>',
  f_food:'<path d="M7 3v18M4 3v5a3 3 0 006 0V3M17 21V3c-3 1.500-3.500 6-3 10h3"/>',
  f_spa:'<path d="M12 20c-5 0-8-3-9-8 4 0 7 2 9 5 2-3 5-5 9-5-1 5-4 8-9 8zM12 17c-3-4-3-9 0-13 3 4 3 9 0 13z"/>',
  f_sport:'<path d="M7 7v10M17 7v10M4 9.500v5M20 9.500v5M7 12h10"/>',
  f_shop:'<path d="M5 8h14l1 13H4zM8.500 10V7a3.500 3.500 0 017 0v3"/>',
  f_health:'<path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"/>',
  f_service:'<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>',
  f_hotel:'<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 00-3-3h-7v6"/><circle cx="7" cy="12" r="2"/>',
  f_addr:'<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',
  eye:'<path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z"/><circle cx="12" cy="12" r="3"/>',
  noeye:'<path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0zM4 20L20 4"/>',
});
I.heart = I.f_other;
const folderOf = m => m.folder || (CATS.includes(m.cat) ? 'sights' : 'other');
const folderName = f => FOLDERS.includes(f) ? t('f_' + f) : f;
const folderIcon = f => icon(FOLDERS.includes(f) ? 'f_' + f : 'heart');
const kindName = x => CATS.includes(x.cat) ? t(x.cat) : folderName(folderOf(x));
const ownPlaces = () => st.mine.filter(m => m.p);
// Свои папки идут после готовых, пустые не показываем
const usedFolders = () => { const u = [...new Set(ownPlaces().map(folderOf))]; return [...FOLDERS.filter(f => u.includes(f)), ...u.filter(f => !FOLDERS.includes(f)).sort()]; };
// Вид места (cat) есть только у красивых: аптеку или адрес в поездку «покататься» не предлагаем
const minePlaces = () => ownPlaces().map(m => ({ id:m.id, p:m.p, name:m.name, cat:m.cat, folder:folderOf(m), img:m.img, mine:true, links:30, note:m.note }));
let hiddenFolders = new Set(); try { hiddenFolders = new Set(JSON.parse(localStorage.getItem('hidfold')) || []); } catch {}
const openFolders = new Set();
let mineLoaded = Promise.resolve();

function searchMine(q) {
  const n = norm(q); if (!n) return [];
  return ownPlaces().filter(m => (' ' + norm(m.name)).includes(' ' + n)).slice(0, 4).map(m => ({ p:m.p, name:m.name, sub:`${t('myplaces')}, ${folderName(folderOf(m))}` }));
}
const folderSelect = (id, cur) => `<label>${t('folder')}<select id="${id}">${[...FOLDERS, ...usedFolders().filter(f => !FOLDERS.includes(f)), ...(cur && !FOLDERS.includes(cur) && !usedFolders().includes(cur) ? [cur] : [])].map(f => `<option value="${esc(f)}"${f === cur ? ' selected' : ''}>${esc(folderName(f))}`).join('')}<option value="+new">${t('newfolder')}…</select></label><label id="${id}-new" hidden>${t('newfolder')}<input class="name" maxlength="40"></label>`;
// done(папка) вызывается, когда выбор закончен; для новой папки после ввода названия
function wireFolder(id, done) {
  const s = $('#' + id), box = $(`#${id}-new`), inp = box.querySelector('input');
  s.onchange = () => { box.hidden = s.value !== '+new'; if (box.hidden) done?.(s.value); else inp.focus(); };
  inp.onchange = () => { const v = inp.value.trim(); if (v) done?.(v); };
  return () => s.value === '+new' ? inp.value.trim() || 'other' : s.value;
}

function editPlace(p, name = '') {
  let ph = []; const first = name ? 'addr' : 'sights';
  dlg.innerHTML = `<form class="body" id="pf"><h2>${t('mine')}</h2><label>${t('name')}<input class="name" id="p-name" required maxlength="90" value="${esc(name)}"></label>${folderSelect('p-folder', first)}<label id="p-catrow">${t('want')}<select id="p-cat">${CATS.map(c => `<option value="${c}">${t(c)}`).join('')}</select></label><label>${t('note')}<textarea id="p-note" maxlength="1200"></textarea></label>
<label class="quiet file">${t('addphoto')}<input type="file" id="p-photo" accept="image/*" multiple></label><div class="thumbs" id="p-th"></div><p class="small">${t('localnote')}</p><div class="row"><button class="main">${t('save')}</button><button type="button" class="quiet" id="p-x">${t('cancel')}</button></div></form>`;
  const folder = wireFolder('p-folder'), cats = () => $('#p-catrow').hidden = $('#p-folder').value !== 'sights'; $('#p-folder').addEventListener('change', cats); cats();
  dlg.showModal(); $('#p-x').onclick = () => dlg.close();
  $('#p-photo').onchange = async e => { ph.push(...await shrinkAll(e.target.files)); $('#p-th').innerHTML = ph.map(b => `<img src="${photoURL(b)}" alt="">`).join(''); };
  $('#pf').onsubmit = async e => { e.preventDefault(); const f = folder(), o = { id:'u' + uid(), p, name:$('#p-name').value.trim(), folder:f, cat:f === 'sights' ? $('#p-cat').value : null, note:$('#p-note').value.trim(), photos:ph }; if (!o.name) return; await keep(o); dlg.close(); openFolders.add(f); refreshMine(); };
}
async function keep(o) { try { await put(o); navigator.storage?.persist?.().catch(() => {}); } catch { if (!st.mine.some(m => m.id === o.id)) st.mine.push(o); } }
async function favOn(x) { await keep({ id:x.id, p:x.p, name:x.name, cat:CATS.includes(x.cat) ? x.cat : null, folder:'sights', img:x.img && !x.nearImg ? x.img : null, note:'', photos:[] }); openFolders.add('sights'); refreshMine(); }
// Фотографии места, которое есть на общей карте, остаются и после снятия отметки
async function favOff(own) { const ph = own.photos || []; await drop(own.id); if (ph.length && !/^[ug]/.test(own.id)) await put({ id:'u' + uid(), of:own.id, photos:ph }); refreshMine(); }

function refreshMine() {
  const own = ownPlaces(), row = m => `<li><button class="go-open" data-open="${esc(m.id)}"><b>${esc(m.name)}</b>${m.note ? `<small>${esc(m.note)}</small>` : ''}</button><button class="ico" data-to="${esc(m.id)}" title="${t('toHere')}" aria-label="${t('toHere')}: ${esc(m.name)}">${icon('car')}</button></li>`;
  $('#mine').innerHTML = `<h2>${t('myplaces')}</h2>${usedFolders().map(f => { const L = own.filter(m => folderOf(m) === f), off = hiddenFolders.has(f);
    return `<details class="folder" data-f="${esc(f)}"${openFolders.has(f) ? ' open' : ''}><summary>${folderIcon(f)}<b>${esc(folderName(f))}</b><span>${L.length}</span><button type="button" class="ico" data-eye="${esc(f)}" aria-pressed="${!off}" title="${t('onmap')}" aria-label="${t('onmap')}: ${esc(folderName(f))}">${icon(off ? 'noeye' : 'eye')}</button></summary><ul>${L.map(row).join('')}</ul></details>`; }).join('')}
<p class="small">${t(own.length ? 'localnote' : 'favhint')}</p><div class="row"><button class="quiet" id="m-add">${t('mine')}</button><button class="quiet" id="m-move">${t('moveplaces')}</button></div>`;
  $('#m-add').onclick = startAdd; $('#m-move').onclick = moveDialog;
  $('#mine').querySelectorAll('details').forEach(d => d.ontoggle = () => openFolders[d.open ? 'add' : 'delete'](d.dataset.f));
  $('#mine').querySelectorAll('[data-eye]').forEach(b => b.onclick = e => { e.preventDefault(); const f = b.dataset.eye; hiddenFolders.has(f) ? hiddenFolders.delete(f) : hiddenFolders.add(f); store.set('hidfold', JSON.stringify([...hiddenFolders])); refreshMine(); });
  if (st.direct) render(); drawPins(); paintFav();
}
// Кнопка под адресами: сохранить место, куда едем
function paintFav() {
  const x = st.to, b = $('#favto'), can = x && !st.loop && !ownPlaces().some(m => hav(m.p, x.p) < 30); b.hidden = !can;
  if (can) { b.innerHTML = icon('heart') + t('favto'); b.onclick = () => editPlace(x.p, x.name); }
}
function drawMine(on) {
  pinSize(); // при готовом маршруте отметки становятся точками и не закрывают дорогу
  for (const x of minePlaces()) { if (on.has(x.id) || hiddenFolders.has(x.folder)) continue;
    pin(x.p, 'my', x.name, () => openPlace(st.cands.find(c => c.id === x.id) || x)); pins.at(-1).getElement().innerHTML = `${folderIcon(x.folder)}<span>${esc(x.name)}</span>`; }
}
const pinSize = () => { const z = map.getZoom(), c = $('#map').classList; c.toggle('zfar', z < 11.5 || !!st.trip); c.toggle('znear', z >= 15 && !st.trip); };

/* ссылка с местами */
const b64 = u => { let s = ''; for (const b of u) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const through = async (u, S) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
const placeId = p => `g${p[1].toFixed(5)}_${p[0].toFixed(5)}`;
async function packMine() {
  const u = new TextEncoder().encode(JSON.stringify(ownPlaces().map(m => [m.name, +m.p[1].toFixed(6), +m.p[0].toFixed(6), folderOf(m), m.cat || 0, m.note || 0, m.id === placeId(m.p) ? 0 : m.id, m.img || 0])));
  return window.CompressionStream ? 'z' + b64(await through(u, new CompressionStream('deflate-raw'))) : 'j' + b64(u);
}
async function unpackMine(s) {
  if (s.length > 200000) throw 0; let u = unb64(s.slice(1)); if (s[0] === 'z') u = await through(u, new DecompressionStream('deflate-raw'));
  const txt = (x, n) => typeof x === 'string' ? x.trim().slice(0, n) : '', L = JSON.parse(new TextDecoder().decode(u)); if (!Array.isArray(L)) throw 0;
  return L.slice(0, 2000).map(([name, la, lo, f, c, note, id, img]) => { if (la === null) return /^[\w.-]{2,60}$/.test(id) ? { id, gone:true } : null; // строка без координат просит убрать место
     const p = [lo, la]; if (!Number.isFinite(lo) || !Number.isFinite(la) || Math.abs(la) > 85 || Math.abs(lo) > 180 || !txt(name, 90)) return;
    return { id:/^[\w.-]{2,60}$/.test(id) ? id : placeId(p), p, name:txt(name, 90), folder:txt(f, 40) || 'other', cat:CATS.includes(c) ? c : null, note:txt(note, 1200), img:txt(img, 240) || null, photos:[] }; }).filter(Boolean);
}
async function offerMine(code) {
  let L; try { L = await unpackMine(code); await mineLoaded; } catch { L = []; }
  const gone = st.mine.filter(m => L.some(x => x.gone && x.id === m.id)); L = L.filter(x => !x.gone);
  if (dlg.open) dlg.close();
  if (!L.length) { dlg.innerHTML = `<div class="body"><h2>${t('myplaces')}</h2><p>${t('badlink')}</p><div class="row"><button class="quiet" id="i-x">${t('cancel')}</button></div></div>`; dlg.showModal(); $('#i-x').onclick = () => dlg.close(); return; }
  const n = {}; L.forEach(m => n[m.folder] = (n[m.folder] || 0) + 1);
  dlg.innerHTML = `<div class="body"><h2>${t('myplaces')}</h2><p>${t('inlink')}: <b>${L.length}</b></p>${gone.length ? `<p>${t('remove')}: ${gone.map(m => esc(m.name)).join(', ')}</p>` : ''}<ul class="flist">${Object.entries(n).sort((a, b) => b[1] - a[1]).map(([f, k]) => `<li>${folderIcon(f)}<b>${esc(folderName(f))}</b><span>${k}</span></li>`).join('')}</ul><p class="small">${t('localnote')}</p><div class="row"><button class="main" id="i-ok">${t('addmine')}</button><button class="quiet" id="i-x">${t('cancel')}</button></div></div>`;
  dlg.showModal(); $('#i-x').onclick = () => dlg.close();
  $('#i-ok').onclick = async () => { $('#i-ok').disabled = true; for (const m of gone) await drop(m.id); for (const m of L) if (!st.mine.some(x => x.id === m.id)) await keep(m); dlg.close(); refreshMine(); $('#mine').scrollIntoView({ block:'start' }); };
}
async function moveDialog() {
  const has = ownPlaces().length, url = has ? location.href.split(/[?#]/)[0] + '#m=' + await packMine() : '';
  dlg.innerHTML = `<div class="body"><h2>${t('moveplaces')}</h2>${has ? `<p class="small">${t('linknote')}</p><button class="main" id="v-copy">${t('copylink')}</button>` : ''}<label>${t('pastelink')}<input class="name" id="v-in" autocomplete="off"></label><p id="v-bad" class="bad" hidden>${t('badlink')}</p><div class="row">${has && !TG ? `<button class="quiet" id="m-exp">${t('exp')}</button>` : ''}<label class="quiet file">${t('imp')}<input type="file" id="m-imp" accept=".json,application/json"></label><button class="quiet" id="v-x">${t('cancel')}</button></div></div>`;
  dlg.showModal(); $('#v-x').onclick = () => dlg.close();
  if (has) $('#v-copy').onclick = async () => { try { await navigator.clipboard.writeText(url); $('#v-copy').textContent = t('copied'); } catch { const i = $('#v-in'); i.value = url; i.select(); } };
  $('#v-in').oninput = e => { const v = e.target.value.trim(), m = v.match(/#m=([\w-]+)/); $('#v-bad').hidden = !v || !!m; if (m && v !== url) offerMine(m[1]); };
  if ($('#m-exp')) $('#m-exp').onclick = exportMine; $('#m-imp').onchange = async e => { await importMine(e.target.files[0]); dlg.close(); };
}
// Личные места сразу убираем из адресной строки, чтобы они не ушли вместе со скопированным адресом
function mineLink() { const h = location.hash.match(/^#m=([\w-]+)/); if (!h) return; history.replaceState(null, '', location.pathname + location.search); offerMine(h[1]); }
function startMine() {
  mineLoaded = tx('readonly', s => s.getAll()).then(a => { st.mine = a || []; refreshMine(); }).catch(() => {});
  map.on('zoom', pinSize); pinSize(); mineLink(); addEventListener('hashchange', mineLink);
}
