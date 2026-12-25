// node build.mjs <папка с maplibre-gl/dist> → ../krasivyi-put.html (один файл, открывается двойным щелчком)
import { readFileSync as r, writeFileSync as w } from 'node:fs';
const dir = new URL('.', import.meta.url).pathname, ml = process.argv[2], f = n => r(dir + n, 'utf8'), js = s => s.replace(/<\/script/gi, '<\\/script');
const html = f('index.html')
  .replace('<!--CSS-->', () => `<style>${r(ml + '/maplibre-gl.css', 'utf8')}</style>\n<style>${f('fonts.css')}${f('style.css')}</style>`)
  .replace('<!--JS-->', () => `<script>${js(r(ml + '/maplibre-gl.js', 'utf8'))}</script>\n<script>${js(f('i18n.js'))}</script>\n<script>${js(f('serbia.js'))}</script>\n<script>${js(f('art.js'))}</script>\n<script>${js(f('app.js').replace('/*MINE*/', () => f('mine.js')))}</script>`);
w(dir + '../krasivyi-put.html', html);
