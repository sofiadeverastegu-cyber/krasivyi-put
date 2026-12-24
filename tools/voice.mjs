// Голос навигатора: node tools/voice.mjs → voice/<язык>.mp3 и .json (фраза → начало и длина в секундах)
// Нужны RHVoice (ru, en, pt), pico2wave (es fr de it), espeak-ng (sr) и ffmpeg. Китайский, турецкий, арабский и японский говорит голос телефона
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'; import { execFileSync as x } from 'node:child_process';
const dir = new URL('..', import.meta.url).pathname, tmp = '/tmp/voice/'; mkdirSync(dir + 'voice', { recursive:true });
const { STR, LANGS } = new Function(readFileSync(dir + 'src/i18n.js', 'utf8') + ';return { STR, LANGS }')();
const M = { ru:'метров', en:'meters', sr:'metara', es:'metros', fr:'mètres', de:'Metern', it:'metri', pt:'metros' };
const RING = { ru:n => `На кольце ${['', 'первый', 'второй', 'третий', 'четвёртый', 'пятый', 'шестой', 'седьмой', 'восьмой'][n]} съезд`, sr:n => `Na kružnom toku ${['', 'prvi', 'drugi', 'treći', 'četvrti', 'peti', 'šesti', 'sedmi', 'osmi'][n]} izlaz` };
const rh = v => (s, f) => x('RHVoice-test', ['-p', v, '-o', f], { input:s }), pico = l => (s, f) => x('pico2wave', ['-l', l, '-w', f, s]);
const TTS = { ru:rh('anna'), en:rh('slt'), pt:rh('Leticia-F123'), es:pico('es-ES'), fr:pico('fr-FR'), de:pico('de-DE'), it:pico('it-IT'), sr:(s, f) => x('espeak-ng', ['-v', 'sr', '-s', '150', '-w', f, s]) };
for (const [l, tts] of Object.entries(TTS)) {
  rmSync(tmp, { recursive:true, force:true }); mkdirSync(tmp, { recursive:true });
  const i = Object.keys(LANGS).indexOf(l), P = { offroute:STR.offroute[i] };
  for (const k in STR) if (/^t_/.test(k) && k !== 't_ring') P[k] = STR[k][i];
  for (let n = 1; n < 9; n++) P['t_ring' + n] = (RING[l]?.(n) ?? STR.t_ring[i].replace('{n}', n));
  for (let d = 50; d <= 400; d += 50) P['in' + d] = `${STR.in_[i]} ${d} ${M[l]}`;
  const map = {}, parts = []; let at = .1;
  for (const [k, s] of Object.entries(P)) {
    tts(s, tmp + 'a.wav'); const f = `${tmp}${k}.wav`; // убираем тишину по краям, выравниваем громкость с запасом, чтобы было слышно поверх музыки
    x('ffmpeg', ['-v', 'error', '-y', '-i', tmp + 'a.wav', '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,highpass=f=90,acompressor=threshold=-20dB:ratio=5:attack=4:release=80:makeup=5,dynaudnorm=f=250:g=5:p=0.95,alimiter=limit=0.95,apad=pad_dur=0.25', '-ar', '24000', '-ac', '1', f]);
    const len = +x('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]) ; map[k] = [+at.toFixed(3), +(len - .25).toFixed(3)]; at += len; parts.push(`file '${f}'`);
  }
  x('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', '0.1', tmp + '0.wav']); writeFileSync(tmp + 'l.txt', [`file '${tmp}0.wav'`, ...parts].join('\n'));
  x('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', tmp + 'l.txt', '-c:a', 'libmp3lame', '-b:a', '48k', `${dir}voice/${l}.mp3`]); writeFileSync(`${dir}voice/${l}.json`, JSON.stringify(map)); console.log(l, Object.keys(map).length, at.toFixed(1) + ' с');
}
