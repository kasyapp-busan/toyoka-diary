/* «Дорогой дневник» — engine: scene, camera, actors, gestures, speech, pages, diary, audio.
   Story scripts live in story.js and call the helpers exported on window.G. */
(() => {
'use strict';

const $ = (s, el = document) => el.querySelector(s);
const ART = window.ART || {};
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GROUND = 520;
const AUTO = new URLSearchParams(location.search).has('auto'); // test autopilot
const autoWait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- storage (never throws) ---------- */
const KEY = 'toyoka-diary-v2'; // v2 keeps its own progress (v1 shares the same site)
const store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
  set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} },
  patch(p) { const v = Object.assign(store.get(), p); store.set(v); return v; },
};

/* ---------- art ---------- */
// fallback sizes (from ART_SPEC) so placeholders lay out correctly before the art lands
const SIZES = {
  'toyoka-puppy-stand': [150, 110], 'toyoka-puppy-walk': [150, 110], 'toyoka-puppy-sit': [150, 110], 'toyoka-puppy-scream': [150, 110],
  'toyoka-puppy-belly': [150, 90], 'toyoka-puppy-greet': [150, 110], 'toyoka-puppy-climb': [150, 130],
  'toyoka-adult-stand': [230, 170], 'toyoka-adult-walk': [230, 170], 'toyoka-adult-run': [260, 160], 'toyoka-adult-sit': [230, 170],
  'toyoka-adult-lie': [240, 110], 'toyoka-adult-charge': [250, 160], 'toyoka-adult-eat': [230, 170], 'toyoka-adult-nose': [230, 190],
  'toyoka-adult-sulk': [230, 170], 'toyoka-adult-hanbok': [230, 170], 'toyoka-adult-carry': [230, 170],
  'chimin-shocked': [120, 110], eva: [90, 70], 'valera-puppy': [110, 80], valera: [220, 160], nosik: [110, 100], pushkin: [70, 60],
  jindo: [300, 220], 'raccoon-dog': [170, 110], 'wild-cat': [170, 110], 'hen-black': [80, 80], 'hen-brown': [80, 80],
  'duck-white': [100, 90], 'bird-small': [70, 50], 'olga-legs': [120, 260], 'olga-hand': [160, 90], dancers: [420, 260], 'gelik-back': [120, 230],
  'olga-stand': [150, 320], 'olga-scold': [165, 320], 'olga-happy': [155, 320], songgeun: [160, 335], sofia: [145, 305], 'gelik-happy': [130, 245],
  home: [1000, 600], apartment: [430, 600], car: [430, 600], 'car-outside': [1600, 600], dacha: [1800, 600],
  'dacha-2022': [1800, 600], 'dacha-netting': [1800, 600], 'dacha-metal': [1800, 600], 'dacha-construction': [1800, 600],
  'dacha-2026': [1800, 600], 'dacha-snow': [1800, 600], 'dacha-autumn': [1800, 600], night: [1800, 600],
  playpen: [180, 110], 'pee-pad': [140, 20], feeder: [80, 120], 'bowl-acana': [110, 70], 'bowl-eva': [70, 30], 'wallpaper-torn': [200, 260],
  'doghouse-2022': [200, 170], boulder: [260, 120], bread: [70, 40], meat: [70, 40], 'dug-hole': [90, 30], bones: [90, 40], cups: [120, 50],
  clasp: [80, 60], 'chicken-whole': [120, 70], 'chicken-chopped': [120, 50], egg: [30, 38], eggshells: [110, 30], manty: [120, 50],
  ledger: [140, 110], campfire: [120, 110], treat: [50, 25], 'fur-tuft': [40, 30], 'tissue-box': [90, 60],
};
const PH_COLORS = { toyoka: '#d9843b', scene: '#cfe3c8' };
function artSize(name) {
  const s = ART[name];
  if (s) {
    const m = s.match(/viewBox\s*=\s*["']\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
    if (m) return [parseFloat(m[3]), parseFloat(m[4])];
  }
  return SIZES[name] || [100, 100];
}
function artSVG(name) {
  if (ART[name]) return ART[name];
  const [w, h] = artSize(name);
  const isScene = w >= 400 && h === 600;
  const fill = name.startsWith('toyoka') ? PH_COLORS.toyoka : isScene ? PH_COLORS.scene : '#e8d6b6';
  const layer = /^(dacha-|night)/.test(name);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">` +
    (layer ? '' : `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="${Math.min(w, h) / 6}" fill="${fill}" stroke="#5b4034" stroke-width="3" opacity="${isScene ? 1 : .9}"/>`) +
    `<text x="${w / 2}" y="${h / 2}" font-size="${Math.max(10, Math.min(28, w / 9))}" text-anchor="middle" fill="#5b4034" font-family="sans-serif">${name}</text></svg>`;
}

/* ---------- DOM refs ---------- */
const app = $('#app'), view = $('#view'), frame = $('#frame'), world = $('#world'), tint = $('#tint'), fx = $('#fx');
const touch = $('#touch'), hint = $('#hint');
const bubble = $('#bubble'), who = $('#who'), line = $('#line'), glabel = $('#gesture-label');

/* ---------- timing ---------- */
const sleep = ms => new Promise(r => setTimeout(r, REDUCED ? Math.min(ms, 400) : ms));
const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));

/* ---------- camera & world ---------- */
const cam = { x: 0, zoom: 1, sceneW: 1000, k: 1 };
const NARROW = 900; // scenes narrower than this (car, apartment) are framed in the centre
/* Full scenes cover the whole frame: fit the height, and if the screen is wider than the scene, fit the width
   instead (the world stays anchored to the bottom, so the ground never moves; any crop comes off the sky). */
function measure() {
  const fh = frame.clientHeight || 600, fw = frame.clientWidth || 800;
  const base = cam.sceneW >= NARROW ? Math.max(fh / 600, fw / cam.sceneW) : fh / 600;
  cam.k = base * cam.zoom;
  cam.fw = fw; cam.fh = fh;
  return cam;
}
function viewW() { measure(); return cam.fw / cam.k; } // visible world width
function clampX(x) {
  const vw = viewW();
  if (vw >= cam.sceneW) return (cam.sceneW - vw) / 2;
  return Math.max(0, Math.min(x, cam.sceneW - vw));
}
function syncFrameBounds() {
  const vh = view.clientHeight || 600;
  const narrow = !!cam.sceneW && cam.sceneW < NARROW;
  frame.style.maxWidth = narrow ? Math.round(cam.sceneW * (vh / 600) * Math.max(1, cam.zoom)) + 'px' : '';
  frame.classList.toggle('narrow', narrow && frame.clientWidth < view.clientWidth - 2);
}
function applyCam(dur = 0, ease = 'cubic-bezier(.45,0,.25,1)') {
  syncFrameBounds();
  measure();
  const x = clampX(cam.x);
  world.style.transition = dur ? `transform ${dur}ms ${ease}` : 'none';
  world.style.transform = `translate(${-x * cam.k}px, 0) scale(${cam.k})`;
  world.style.setProperty('--cam-x', Math.max(0, x).toFixed(1) + 'px');
  world.style.setProperty('--cam-dur', dur ? `${dur}ms` : '0ms');
  world.style.setProperty('--cam-ease', ease);
  world.style.width = cam.sceneW + 'px'; world.style.height = '600px';
}
async function camTo(x, dur = 900, ease) { cam.x = x; applyCam(dur, ease); if (dur) await sleep(dur); }
async function camCenter(x, dur = 900, ease) { return camTo(x - viewW() / 2, dur, ease); }
async function zoomTo(z, dur = 1200, centerX) {
  cam.zoom = z; if (centerX != null) cam.x = centerX - viewW() / 2; applyCam(dur); if (dur) await sleep(dur);
}
async function frameWidth(pct, dur = 1400, cramped = false) {
  frame.style.transitionDuration = dur + 'ms';
  frame.style.width = pct + '%';
  frame.classList.toggle('cramped', cramped);
  const t0 = performance.now();
  // keep camera math right while the frame animates
  while (performance.now() - t0 < dur) { applyCam(0); await nextFrame(); }
  applyCam(0);
}
addEventListener('resize', () => applyCam(0));

/* world <-> screen (relative to #view) */
function toScreen(wx, wy) {
  measure();
  const fr = frame.getBoundingClientRect(), vr = view.getBoundingClientRect();
  const worldTop = cam.fh - 600 * cam.k;
  return { x: fr.left - vr.left + (wx - clampX(cam.x)) * cam.k, y: fr.top - vr.top + worldTop + wy * cam.k };
}
function toWorld(sx, sy) { // sx, sy relative to #view
  measure();
  const fr = frame.getBoundingClientRect(), vr = view.getBoundingClientRect();
  const worldTop = cam.fh - 600 * cam.k;
  return { x: (sx - (fr.left - vr.left)) / cam.k + clampX(cam.x), y: (sy - (fr.top - vr.top) - worldTop) / cam.k };
}

/* ---------- scene & living atmosphere ---------- */
let actors = [];
let currentSceneBg = '';
const SKY = { 'home-outside': '#1a2744', dacha: '#8fbadb', home: '#f6ead3', car: '#efe4d2', apartment: '#e8c9a3' };
const Z0 = 1.0; // crisp 1:1 landscape scale for iPad and Mac
function makeParticles(cls, n, styleFn) {
  const wrap = document.createElement('div');
  wrap.className = 'atmo ' + cls;
  let html = '';
  for (let i = 0; i < n; i++) html += `<i style="${styleFn(i, n)}"></i>`;
  wrap.innerHTML = html;
  return wrap;
}
function refreshAtmosphere() {
  fx.querySelectorAll('.atmo').forEach(n => n.remove());
  const layerNames = new Set([...world.querySelectorAll('.layer')].map(el => el.dataset.name));
  const isNight = layerNames.has('night') || tint.classList.contains('night');
  if (currentSceneBg === 'dacha') {
    // drifting mountain mist ribbons across the valley
    fx.appendChild(makeParticles('atmo-mist', 3, i =>
      `top:${14 + i * 11}%;left:${-20 + i * 35}%;width:${58 + i * 14}%;animation-duration:${28 + i * 9}s;animation-delay:${-i * 11}s;opacity:${isNight ? 0.16 : 0.32}`));
    if (isNight) {
      // soft warm fireflies / drifting campfire sparks at night
      fx.appendChild(makeParticles('atmo-fireflies', 10, i =>
        `left:${8 + ((i * 23) % 84)}%;top:${34 + ((i * 19) % 52)}%;animation-duration:${3.2 + (i % 4) * 1.1}s;animation-delay:${-(i * 0.7)}s`));
    } else if (!layerNames.has('dacha-snow')) {
      // gentle drifting sunlit pollen / mountain air motes
      fx.appendChild(makeParticles('atmo-motes', 8, i =>
        `left:${6 + ((i * 29) % 88)}%;top:${18 + ((i * 17) % 62)}%;animation-duration:${7 + (i % 4) * 2}s;animation-delay:${-(i * 1.3)}s`));
    }
    if (layerNames.has('dacha-autumn')) {
      // drifting crimson & amber maple leaves
      fx.appendChild(makeParticles('atmo-leaves', 9, i =>
        `left:${5 + ((i * 17) % 90)}%;animation-duration:${6.5 + (i % 4) * 1.6}s;animation-delay:${-(i * 1.1)}s;--leaf:${i % 2 ? '#b5413a' : '#d9843b'}`));
    }
  } else if (currentSceneBg === 'home' || currentSceneBg === 'home-wallpaper') {
    // warm indoor sunbeam dust motes
    fx.appendChild(makeParticles('atmo-motes warm-motes', 7, i =>
      `left:${16 + ((i * 21) % 66)}%;top:${18 + ((i * 15) % 58)}%;animation-duration:${8 + (i % 3) * 2.5}s;animation-delay:${-(i * 1.4)}s`));
  } else if (currentSceneBg === 'apartment') {
    // subtle rising ondol heat shimmer ribbons
    fx.appendChild(makeParticles('atmo-heat', 5, i =>
      `left:${12 + i * 19}%;animation-duration:${2.6 + (i % 3) * 0.6}s;animation-delay:${-(i * 0.6)}s`));
  }
}
function scene({ bg, layers = [], width, sky, x = 0, zoom = Z0, tintName = '', cctv = false } = {}) {
  sky = sky || SKY[bg] || '#bfdcf0';
  currentSceneBg = bg || '';
  world.innerHTML = ''; fx.innerHTML = ''; actors = [];
  cam.sceneW = width || artSize(bg)[0];
  cam.zoom = zoom; cam.x = x;
  frame.style.backgroundColor = sky;
  view.style.setProperty('--scene-sky', sky);
  frame.classList.toggle('cctv', cctv);
  setTint(tintName);
  if (bg) addLayer(bg, 0);
  layers.forEach((l, i) => addLayer(l, 1 + i));
  refreshAtmosphere();
  applyCam(0);
}
function addLayer(name, z = 1, { x = 0, w, id, opacity } = {}) {
  const [aw] = artSize(name);
  const d = document.createElement('div');
  d.className = 'layer'; d.dataset.name = name;
  d.style.left = x + 'px'; d.style.width = (w || aw) + 'px'; d.style.zIndex = z;
  if (opacity != null) d.style.opacity = opacity;
  d.innerHTML = artSVG(name);
  const svg = d.firstElementChild; if (svg) svg.setAttribute('preserveAspectRatio', 'xMidYMax slice');
  if (id) d.id = id;
  world.appendChild(d);
  if (name === 'dacha-autumn' || name === 'dacha-snow' || name === 'night') refreshAtmosphere();
  return d;
}
function removeLayer(name) { world.querySelectorAll(`.layer[data-name="${name}"]`).forEach(n => n.remove()); if (name === 'dacha-autumn' || name === 'dacha-snow' || name === 'night') refreshAtmosphere(); }
async function fadeLayer(name, on, dur = 1200, z = 3) {
  let d = world.querySelector(`.layer[data-name="${name}"]`);
  if (on && !d) { d = addLayer(name, z, { opacity: 0 }); await nextFrame(); }
  if (!d) return;
  d.style.transition = `opacity ${dur}ms`; d.style.opacity = on ? 1 : 0;
  await sleep(dur);
  if (!on) { d.remove(); refreshAtmosphere(); }
}
function setTint(name) { tint.className = name || ''; }

/* ---------- actors ---------- */
class Actor {
  constructor(name, { x = 300, y = GROUND, scale = 1, flip = false, z = 10, cls = '' } = {}) {
    this.el = document.createElement('div');
    this.el.className = 'actor ' + cls;
    this.sprite = document.createElement('div'); this.sprite.className = 'sprite';
    this.el.appendChild(this.sprite);
    this.scale = scale; this.x = x; this.y = y; this.z = z;
    this.el.style.zIndex = z;
    world.appendChild(this.el);
    this.pose(name); this.flip(flip); this.place(x, y);
    actors.push(this);
  }
  pose(name) {
    this.name = name;
    const [w, h] = artSize(name);
    this.w = w * this.scale; this.h = h * this.scale;
    this.el.style.width = this.w + 'px'; this.el.style.height = this.h + 'px';
    this.sprite.innerHTML = artSVG(name);
    this.place(this.x, this.y);
    return this;
  }
  flip(f) { this.flipped = f; this.el.classList.toggle('flip', !!f); return this; }
  place(x, y = this.y) {
    this.x = x; this.y = y;
    this.el.style.transition = 'none';
    this.el.style.transform = `translate(${x - this.w / 2}px, ${y - this.h}px)`;
    return this;
  }
  async move(x, { y = this.y, dur, speed = 240, anim = 'walking', face = true, ease = 'linear' } = {}) {
    const dist = Math.hypot(x - this.x, y - this.y);
    const d = dur != null ? dur : (dist / speed) * 1000;
    if (face && Math.abs(x - this.x) > 4) this.flip(x < this.x);
    if (anim) this.el.classList.add(anim);
    await nextFrame();
    this.el.style.transition = `transform ${d}ms ${ease}`;
    this.x = x; this.y = y;
    this.el.style.transform = `translate(${x - this.w / 2}px, ${y - this.h}px)`;
    await sleep(d);
    if (anim) this.el.classList.remove(anim);
    return this;
  }
  add(c) { this.el.classList.add(...c.split(' ')); return this; }
  rm(c) { this.el.classList.remove(...c.split(' ')); return this; }
  async hop() { this.el.classList.remove('hop'); void this.el.offsetWidth; this.el.classList.add('hop'); await sleep(460); this.el.classList.remove('hop'); }
  fade(on = false, dur = 600) { this.el.style.transition = `opacity ${dur}ms`; this.el.style.opacity = on ? 1 : 0; return sleep(dur); }
  remove() { this.el.remove(); actors = actors.filter(a => a !== this); }
  top() { return { x: this.x, y: this.y - this.h }; }
  center() { return { x: this.x, y: this.y - this.h / 2 }; }
}
const actor = (name, opts) => new Actor(name, opts);

/* ---------- effects ---------- */
function letter(text, wx, wy, { size = 34, rot, color, stay = false, ms = 2400 } = {}) {
  const p = toScreen(wx, wy);
  const fr = frame.getBoundingClientRect(), vr = view.getBoundingClientRect();
  const d = document.createElement('div');
  d.className = 'lettering' + (stay ? ' stay' : '');
  d.textContent = text;
  d.style.left = (p.x - (fr.left - vr.left)) + 'px'; d.style.top = p.y + 'px';
  d.style.fontSize = Math.round(size * Math.max(.75, Math.min(1.3, cam.k * 1.1))) + 'px';
  d.style.setProperty('--rot', (rot != null ? rot : (Math.random() * 14 - 7)) + 'deg');
  if (color) d.style.color = color;
  fx.appendChild(d);
  if (!stay) setTimeout(() => d.remove(), ms + 100);
  return d;
}
function fxEl(cls, html = '') { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; fx.appendChild(d); return d; }
function rain(on) { fx.querySelectorAll('.rain').forEach(n => n.remove()); if (on) fxEl('rain'); }
function snowfall(on) { fx.querySelectorAll('.snowfall').forEach(n => n.remove()); if (on) fxEl('snowfall'); }
function flash() { const d = fxEl('flash'); setTimeout(() => d.remove(), 600); }
function dust(wx, wy, ms = 1400) {
  const p = toScreen(wx, wy), fr = frame.getBoundingClientRect(), vr = view.getBoundingClientRect();
  const d = fxEl('dust', Array.from({ length: 7 }, (_, i) => {
    const s = 30 + Math.random() * 40;
    return `<i style="width:${s}px;height:${s}px;left:${10 + Math.random() * 90}px;top:${10 + Math.random() * 55}px;animation-delay:${i * 60}ms"></i>`;
  }).join(''));
  d.style.left = (p.x - (fr.left - vr.left)) + 'px'; d.style.top = p.y + 'px';
  d.style.transform += ` scale(${Math.max(.6, cam.k)})`;
  setTimeout(() => d.remove(), ms);
  return d;
}
function sparkle(wx, wy, n = 6) {
  const fr = frame.getBoundingClientRect(), vr = view.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const p = toScreen(wx + (Math.random() - .5) * 120, wy + (Math.random() - .5) * 80);
    const d = fxEl('sparkle'); d.style.left = (p.x - (fr.left - vr.left)) + 'px'; d.style.top = p.y + 'px';
    d.style.animationDelay = (i * 80) + 'ms'; setTimeout(() => d.remove(), 1500);
  }
}

/* ---------- the paw that writes the diary ---------- */
const PAW_PEN = `<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">
<g transform="rotate(28 45 45)"><rect x="40" y="-4" width="11" height="52" rx="3" fill="#f2c94c" stroke="#5b4034" stroke-width="3"/>
<rect x="40" y="-4" width="11" height="9" rx="3" fill="#e79aa5" stroke="#5b4034" stroke-width="3"/>
<path d="M40 48l5.5 13 5.5-13z" fill="#e2b98a" stroke="#5b4034" stroke-width="3" stroke-linejoin="round"/><path d="M44 57l1.5 4 1.5-4z" fill="#2b211d"/></g>
<path d="M30 52c-10 3-16 14-12 24 4 9 16 13 28 11 13-2 22-11 21-21-1-9-9-14-17-13" fill="#d9843b" stroke="#5b4034" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M27 78c6 5 17 6 26 3" fill="none" stroke="#fff4e2" stroke-width="7" stroke-linecap="round"/>
<ellipse cx="33" cy="58" rx="6" ry="5" fill="#fff4e2" stroke="#5b4034" stroke-width="2.4"/><ellipse cx="45" cy="54" rx="5.5" ry="4.6" fill="#fff4e2" stroke="#5b4034" stroke-width="2.4"/>
<ellipse cx="56" cy="57" rx="5" ry="4.3" fill="#fff4e2" stroke="#5b4034" stroke-width="2.4"/></svg>`;
let writer = null; // { finish() } while a paw is writing
function handwrite(el, text, { speed = 32, host, size = 64 } = {}) {
  return new Promise(res => {
    el.textContent = '';
    if (AUTO || REDUCED) { el.textContent = text; res(); return; }
    const written = document.createTextNode(''); const caret = document.createElement('span'); caret.className = 'caret';
    el.append(written, caret);
    const paw = document.createElement('div'); paw.className = 'paw-pen'; paw.innerHTML = PAW_PEN;
    paw.style.width = paw.style.height = size + 'px';
    const H = host || el.parentElement; H.appendChild(paw);
    let i = 0, done = false, tm = null, lastSnd = 0;
    const place = () => {
      const hr = H.getBoundingClientRect(), cr = caret.getBoundingClientRect();
      paw.style.left = (cr.left - hr.left + H.scrollLeft - size * .33) + 'px';
      paw.style.top = (cr.top - hr.top + H.scrollTop + cr.height * .55 - size * .08) + 'px';
    };
    const finish = () => {
      if (done) return; done = true; clearTimeout(tm);
      written.textContent = text; caret.remove(); paw.classList.add('away'); setTimeout(() => paw.remove(), 450);
      writer = null; res();
    };
    writer = { finish };
    const step = () => {
      if (done) return;
      i++; written.textContent = text.slice(0, i); place();
      const now = performance.now(); if (now - lastSnd > 380) { lastSnd = now; audio.play && audio.play('scratch', { vol: .12, rate: 1.8 }); }
      if (i >= text.length) { setTimeout(finish, 250); return; }
      const ch = text[i - 1]; tm = setTimeout(step, /[.,!?…—]/.test(ch) ? speed * 6 : ch === ' ' ? speed * 1.6 : speed);
    };
    requestAnimationFrame(() => { place(); paw.classList.add('on'); tm = setTimeout(step, 250); });
  });
}

/* ---------- speech (dock) ---------- */
/* every caption stays until a tap (anywhere outside buttons/pages, and not during a gesture) */
let advanceResolver = null, shownAt = 0, armed = false;
const ignoreTap = e => e.target.closest('#page, #seal, .screen, #top, a, button') || touch.classList.contains('on');
app.addEventListener('pointerdown', e => { armed = !!advanceResolver && !ignoreTap(e) && performance.now() - shownAt > 300; }, true);
app.addEventListener('pointerup', e => { if (armed && advanceResolver && !ignoreTap(e)) { armed = false; if (writer) writer.finish(); else advanceResolver(); } }, true);
async function say(name, text, { voice = false, quote = false, src = '', tag = '' } = {}) {
  who.textContent = tag || (quote ? `${name} · цитата из видео` : voice ? `${name} · пишет в дневник` : (name || ''));
  if (writer) writer.finish();
  if (voice) handwrite(line, text, { host: bubble, size: 54, speed: 30 }); else line.textContent = quote ? `«${text}»` : text;
  let srcEl = bubble.querySelector('.q-src');
  if (!srcEl) { srcEl = document.createElement('span'); srcEl.className = 'q-src'; bubble.insertBefore(srcEl, $('#tap-more')); }
  srcEl.textContent = quote && src ? src : '';
  bubble.classList.toggle('quote', quote);
  bubble.classList.toggle('voice', voice);
  bubble.classList.toggle('narr', !name);
  bubble.classList.remove('waiting'); void bubble.offsetWidth;
  bubble.classList.add('on', 'waiting');
  audio.blip();
  shownAt = performance.now(); armed = false;
  await new Promise(res => {
    const t = AUTO ? setTimeout(done, 700) : null;
    function done() { clearTimeout(t); advanceResolver = null; res(); }
    advanceResolver = done;
  });
  bubble.classList.remove('waiting');
  audio.pop();
}
const olga = (text, o) => say('Оля', text, Object.assign({ quote: true }, o));
const toyo = (text, o) => say('Тоёка', text, Object.assign({ voice: true }, o));
function hush() { if (writer) writer.finish(); bubble.classList.remove('on', 'waiting'); }

/* ---------- gestures ---------- */
const HINT_SVG = `<svg viewBox="0 0 48 48"><circle class="ring" cx="18" cy="10" r="14" fill="none" stroke="#7a2335" stroke-width="3" pathLength="100" transform="rotate(-90 18 10)"/>
<g class="finger"><path d="M15 9c0-2.2 3.5-2.2 3.5 0v11l1.2-1.6c1.6-2 4.6.1 3.3 2.3l2.6-.3c2.2 0 3 2.6 1.4 3.8 2.2.2 2.8 3 1 4.1 1.4 1 1.2 3.4-.6 4l-4 9.7H13l-6-10.5c-1.2-2.2 1.4-4.4 3.4-2.8L15 34z" fill="#fff" stroke="#2b211d" stroke-width="2" stroke-linejoin="round"/></g></svg>`;
hint.innerHTML = HINT_SVG;
function ensureVisible(wx) { // never ask for a gesture on something off-screen
  const left = clampX(cam.x), w = viewW();
  if (wx < left + 40 || wx > left + w - 40) { cam.x = wx - w / 2; applyCam(350); }
}
function showHint(kind, wx, wy, extra = {}) {
  ensureVisible(wx);
  const p = toScreen(wx, wy);
  hint.className = 'on ' + kind;
  hint.style.left = p.x + 'px'; hint.style.top = p.y + 'px';
  Object.entries(extra).forEach(([k, v]) => hint.style.setProperty(k, v));
}
function hideHint() { hint.className = ''; hint.style.removeProperty('--p'); }
function label(t) { if (t) hush(); glabel.textContent = t || ''; glabel.classList.toggle('on', !!t); }
function touchOn(on) { touch.classList.toggle('on', on); }
function rel(e) { const r = view.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
const nearEdge = e => e.clientX < 24 || e.clientX > innerWidth - 24;
function resolveAt(at) { return at instanceof Actor ? at.center() : at; }
function ringAt(wx, wy, r = 60) {
  const p = toScreen(wx, wy);
  const d = document.createElement('div'); d.className = 'target-ring';
  const s = r * 2 * cam.k; d.style.width = d.style.height = s + 'px';
  d.style.left = p.x + 'px'; d.style.top = p.y + 'px';
  view.appendChild(d); return d;
}

/* tap: `times` taps anywhere (or near `at`), onTap(i) per tap */
function gTap({ at, times = 1, text = 'Нажми', onTap, radius } = {}) {
  if (AUTO) return (async () => { label(text); await autoWait(500); for (let i = 0; i < times; i++) { onTap && await onTap(i); await autoWait(120); } label(''); })();
  return new Promise(res => {
    const pos = resolveAt(at) || { x: cam.x + viewW() / 2, y: 380 };
    showHint('tap', pos.x, pos.y); label(text); touchOn(true);
    let n = 0, busy = false;
    const ring = radius ? ringAt(pos.x, pos.y, radius) : null;
    touch.onpointerdown = async e => {
      if (busy) return;
      if (radius) { const w = toWorld(...Object.values(rel(e))); if (Math.hypot(w.x - pos.x, w.y - pos.y) > radius * 1.6) return; }
      n++; audio.pop(); busy = true;
      if (onTap) await onTap(n - 1, e);
      busy = false;
      if (n >= times) { touch.onpointerdown = null; touchOn(false); hideHint(); label(''); ring && ring.remove(); res(); }
    };
  });
}

/* hold: press and hold for `ms` total (progress decays slowly when released) */
function gHold({ at, ms = 1500, text = 'Держи', onProgress, onStart, onStop } = {}) {
  if (AUTO) return (async () => { label(text); await autoWait(400); onStart && onStart(); for (let p = 0; p <= 1; p += .1) { onProgress && onProgress(p, true); await autoWait(70); } onStop && onStop(); label(''); })();
  return new Promise(res => {
    const pos = resolveAt(at) || { x: cam.x + viewW() / 2, y: 380 };
    showHint('hold', pos.x, pos.y); label(text); touchOn(true);
    let p = 0, down = false, last = performance.now(), raf;
    const tick = now => {
      const dt = now - last; last = now;
      p = Math.max(0, Math.min(1, p + (down ? dt / ms : -dt / (ms * 3))));
      hint.style.setProperty('--p', p.toFixed(3));
      onProgress && onProgress(p, down);
      if (p >= 1) { finish(); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    touch.onpointerdown = () => { down = true; audio.pop(); onStart && onStart(); };
    touch.onpointerup = touch.onpointercancel = touch.onpointerleave = () => { if (down) { down = false; onStop && onStop(); } };
    function finish() {
      cancelAnimationFrame(raf); touch.onpointerdown = touch.onpointerup = touch.onpointercancel = touch.onpointerleave = null;
      down = false; onStop && onStop(); touchOn(false); hideHint(); label(''); res();
    }
  });
}

/* swipe: direction 'left'|'right'|'up'|'down'|'any', `times` swipes */
function gSwipe({ dir = 'right', times = 1, at, text = 'Смахни', onSwipe, min = 40 } = {}) {
  if (AUTO) return (async () => { label(text); await autoWait(500); for (let i = 0; i < times; i++) { onSwipe && await onSwipe(i); await autoWait(150); } label(''); })();
  return new Promise(res => {
    const pos = resolveAt(at) || { x: cam.x + viewW() / 2, y: 380 };
    const v = { right: [-30, 0, 30, 0], left: [30, 0, -30, 0], up: [0, 30, 0, -30], down: [0, -30, 0, 30], any: [-30, 0, 30, 0] }[dir];
    showHint('swipe', pos.x, pos.y, { '--sx0': v[0] + 'px', '--sy0': v[1] + 'px', '--sx1': v[2] + 'px', '--sy1': v[3] + 'px' });
    label(text); touchOn(true);
    let start = null, n = 0, busy = false;
    touch.onpointerdown = e => { if (nearEdge(e) || busy) return; start = rel(e); };
    touch.onpointerup = async e => {
      if (!start || busy) return;
      const p = rel(e), dx = p.x - start.x, dy = p.y - start.y; start = null;
      const ok = dir === 'any' ? Math.hypot(dx, dy) > min
        : dir === 'right' ? dx > min && Math.abs(dx) > Math.abs(dy)
        : dir === 'left' ? -dx > min && Math.abs(dx) > Math.abs(dy)
        : dir === 'up' ? -dy > min && Math.abs(dy) > Math.abs(dx)
        : dy > min && Math.abs(dy) > Math.abs(dx);
      if (!ok) return;
      n++; audio.swish(); busy = true;
      if (onSwipe) await onSwipe(n - 1);
      busy = false;
      if (n >= times) { touch.onpointerdown = touch.onpointerup = null; touchOn(false); hideHint(); label(''); res(); }
    };
  });
}

/* drag: drag `who` (an Actor) until its x,y is within `r` of target `to` */
function gDrag({ who, to, r = 70, text = 'Тащи', axis = 'xy', onMove } = {}) {
  if (AUTO) return (async () => { label(text); await autoWait(500); await who.move(to.x, { y: to.y, dur: 600 }); label(''); })();
  return new Promise(res => {
    ensureVisible((who.x + to.x) / 2);
    const ring = ringAt(to.x, to.y - (who.h / 2), r);
    const c = who.center(); showHint('drag', c.x, c.y); label(text); touchOn(true);
    let grab = null, origin = { x: who.x, y: who.y };
    touch.onpointerdown = e => {
      const w = toWorld(...Object.values(rel(e)));
      const cc = who.center();
      if (Math.abs(w.x - cc.x) < who.w * .75 + 30 && Math.abs(w.y - cc.y) < who.h * .75 + 40) { grab = { dx: who.x - w.x, dy: who.y - w.y }; who.add('wag'); hideHint(); audio.pop(); }
    };
    touch.onpointermove = e => {
      if (!grab) return;
      const w = toWorld(...Object.values(rel(e)));
      const nx = axis.includes('x') ? w.x + grab.dx : who.x, ny = axis.includes('y') ? Math.min(GROUND + 20, w.y + grab.dy) : who.y;
      if (Math.abs(nx - who.x) > 2) who.flip(nx < who.x);
      who.place(nx, ny); onMove && onMove(who);
    };
    touch.onpointerup = touch.onpointercancel = async () => {
      if (!grab) return; grab = null; who.rm('wag');
      if (Math.hypot(who.x - to.x, who.y - to.y) <= r) {
        touch.onpointerdown = touch.onpointermove = touch.onpointerup = touch.onpointercancel = null;
        touchOn(false); label(''); ring.remove(); await who.move(to.x, { y: to.y, dur: 200, anim: '' }); res();
      } else {
        const c2 = who.center(); showHint('drag', c2.x, c2.y);
      }
    };
  });
}

/* choose: tap one of several actors; returns index (story may ignore it — canon wins) */
function gChoose({ options, text = 'Выбери' } = {}) {
  if (AUTO) return (async () => { label(text); await autoWait(700); label(''); return 0; })();
  return new Promise(res => {
    label(text); touchOn(true);
    ensureVisible(options.reduce((s, o) => s + o.x, 0) / options.length);
    const rings = options.map(o => { const c = o.center(); return ringAt(c.x, c.y, Math.max(o.w, o.h) * .6); });
    const c0 = options[0].center(); showHint('tap', c0.x, c0.y);
    touch.onpointerdown = e => {
      const w = toWorld(...Object.values(rel(e)));
      let best = -1, bd = 1e9;
      options.forEach((o, i) => { const c = o.center(); const d = Math.hypot(w.x - c.x, w.y - c.y); if (d < bd) { bd = d; best = i; } });
      if (bd > 220) return;
      audio.pop(); touch.onpointerdown = null; touchOn(false); hideHint(); label(''); rings.forEach(r => r.remove()); res(best);
    };
  });
}

/* don't touch: wait `ms` without touching; touching calls onTouch and restarts the clock */
function gDontTouch({ ms = 3000, text = 'Не трогай…', at, onTouch } = {}) {
  if (AUTO) return (async () => { label(text); await autoWait(900); label(''); })();
  return new Promise(res => {
    label(text); touchOn(true);
    const pos = resolveAt(at) || { x: cam.x + viewW() / 2, y: 380 };
    let t0 = performance.now(), raf;
    const meter = document.createElement('div'); meter.className = 'meter';
    const p = toScreen(pos.x, pos.y - 60); meter.style.left = p.x + 'px'; meter.style.top = p.y + 'px'; meter.style.width = '120px';
    meter.innerHTML = '<i></i>'; view.appendChild(meter);
    const tick = now => {
      const f = Math.min(1, (now - t0) / ms); meter.firstChild.style.width = (f * 100) + '%';
      if (f >= 1) { cancelAnimationFrame(raf); touch.onpointerdown = null; touchOn(false); label(''); meter.remove(); res(); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    touch.onpointerdown = () => { t0 = performance.now(); onTouch && onTouch(); };
  });
}

/* tap all: every target must be tapped once (any order); onTap(i) is awaited */
function gTapAll({ targets, text = 'Обнюхай всё' } = {}) {
  if (AUTO) return (async () => { label(text); await autoWait(500); for (let i = 0; i < targets.length; i++) await targets[i].onTap(i); label(''); })();
  return new Promise(res => {
    label(text); touchOn(true);
    const left = new Set(targets.map((_, i) => i));
    let busy = false, rings = [];
    const draw = () => {
      const f0 = [...left][0]; if (f0 != null) ensureVisible(targets[f0].x);
      rings.forEach(r => r.remove());
      rings = [...left].map(i => ringAt(targets[i].x, targets[i].y, targets[i].r || 55));
      const first = [...left][0]; if (first != null) showHint('tap', targets[first].x, targets[first].y);
    };
    draw();
    touch.onpointerdown = async e => {
      if (busy) return;
      const w = toWorld(...Object.values(rel(e)));
      const i = [...left].find(j => Math.hypot(w.x - targets[j].x, w.y - targets[j].y) < (targets[j].r || 55) * 1.5);
      if (i == null) return;
      busy = true; audio.pop(); left.delete(i); rings.forEach(r => r.remove()); rings = []; hideHint();
      await targets[i].onTap(i);
      busy = false;
      if (!left.size) { touch.onpointerdown = null; touchOn(false); label(''); res(); } else draw();
    };
  });
}

/* idle poke: tapping the dog between moments makes him react (age-aware) */
let idleDog = null, idleFn = null;
function setIdle(dog, fn) { idleDog = dog; idleFn = fn; }
view.addEventListener('pointerdown', e => {
  if (app.classList.contains('roaming') || touch.classList.contains('on') || !idleDog || !idleFn || !idleDog.el.isConnected) return;
  const w = toWorld(...Object.values(rel(e))), c = idleDog.center();
  if (Math.abs(w.x - c.x) < idleDog.w * .7 && Math.abs(w.y - c.y) < idleDog.h * .8) idleFn(idleDog);
});

/* ---------- diary pages ---------- */
const pageEl = $('#page');
const PAGES = []; // registry filled by story.js (in reading order)
function yt(id, t) { return `https://www.youtube.com/watch?v=${id}${t ? `&t=${t}s` : ''}`; }
function fillPage(root, pg) {
  let art = root.querySelector('.page-art');
  if (!art) { art = document.createElement('div'); art.className = 'page-art'; const dt = root.querySelector('.page-date'); dt.parentNode.insertBefore(art, dt); }
  art.innerHTML = pg.art ? artSVG(pg.art) : ''; art.hidden = !pg.art;
  $('.page-date', root).textContent = pg.date || '';
  $('.page-voice', root).textContent = pg.voice || '';
  const q = $('.page-quote', root);
  let ql = q.querySelector('.q-label');
  if (!ql) { ql = document.createElement('div'); ql.className = 'q-label'; q.insertBefore(ql, q.firstChild); }
  ql.textContent = /коммент/.test(pg.who || '') ? 'комментарий зрителя' : 'цитата из видео';
  if (pg.quote) {
    q.hidden = false;
    $('p', q).textContent = '«' + pg.quote + '»';
    $('cite', q).textContent = [pg.who || 'Оля', pg.title ? `«${pg.title}»` : '', pg.vdate].filter(Boolean).join(' · ');
  } else q.hidden = true;
  const a = $('.page-link', root);
  if (pg.vid) { a.hidden = false; a.href = yt(pg.vid, pg.t); } else a.hidden = true;
}
const PAW = `<svg viewBox="0 0 48 48"><g fill="#7a2335" opacity=".85"><ellipse cx="24" cy="31" rx="10" ry="8.5"/><ellipse cx="12" cy="20" rx="4.2" ry="5.4"/><ellipse cx="20" cy="13" rx="4.2" ry="5.6"/><ellipse cx="29" cy="13" rx="4.2" ry="5.6"/><ellipse cx="37" cy="20" rx="4.2" ry="5.4"/></g></svg>`;
$('.paw-seal', pageEl).innerHTML = PAW;
function unlock(id) {
  const s = store.get(); const set = new Set(s.pages || []);
  if (!set.has(id)) { set.add(id); store.patch({ pages: [...set] }); }
}
async function page(pg) {
  hush();
  if (window.G.waitTap) await window.G.waitTap({ prompt: '✎ записать в дневник ▸' });
  if (pg.id) unlock(pg.id);
  fillPage(pageEl, pg);
  pageEl.hidden = false; pageEl.scrollTop = 0;
  await nextFrame(); await nextFrame();
  pageEl.classList.add('on'); audio.page();
  const rest = ['.page-quote', '.page-link', '.btn-next'].map(s => $(s, pageEl));
  rest.forEach(r => r.classList.add('pending'));
  await sleep(450);
  const skip = e => { if (writer && !e.target.closest('a, button')) writer.finish(); };
  pageEl.addEventListener('pointerup', skip);
  await handwrite($('.page-voice', pageEl), pg.voice || '', { host: $('.page-inner', pageEl), size: 88, speed: 34 });
  pageEl.removeEventListener('pointerup', skip);
  rest.forEach((r, i) => setTimeout(() => r.classList.remove('pending'), 120 * i));
  await new Promise(res => { $('.btn-next', pageEl).onclick = () => { audio.pop(); res(); }; if (AUTO) setTimeout(res, 1100); });
  pageEl.classList.remove('on');
  await sleep(450);
  pageEl.hidden = true;
}

/* ---------- chapter seal ---------- */
async function seal({ n, title, stamp, years, sub }) {
  hush();
  const s = $('#seal');
  $('.seal-num', s).textContent = n === 0 ? 'Пролог' : n === 8 ? 'Эпилог' : `Глава ${n}`;
  $('.seal-stamp span', s).textContent = stamp || title;
  $('.seal-title', s).textContent = title;
  $('.seal-years', s).textContent = years || '';
  $('.seal-sub', s).textContent = sub || '';
  $('#chapter-label').textContent = title;
  s.hidden = false; audio.stamp();
  await new Promise(res => { $('.btn-next', s).onclick = () => { audio.pop(); res(); }; if (AUTO) setTimeout(res, 900); });
  s.hidden = true;
}

/* ---------- audio: real recorded CC0 sounds (assets/audio, see CREDITS.md), WebAudio, iPadOS-safe ---------- */
const audio = (() => {
  const CORE = ['ui-pop', 'page-flip', 'whoosh', 'stamp', 'scratch', 'dog-bark', 'puppy-squeal', 'chime'];
  const NAMES = ['amb-rain', 'amb-wind', 'amb-night', 'amb-fire', 'amb-birds', 'amb-room', 'amb-car',
    'dog-bark', 'dog-bark-angry', 'dog-growl', 'dog-whine', 'puppy-squeal', 'dog-pant', 'dog-sniff', 'dog-crunch', 'dog-dig', 'dog-gulp',
    'cat-meow', 'cat-hiss', 'hen-cluck', 'hen-squawk', 'duck-quack', 'bird-chirp', 'wings-flap', 'animal-scuffle',
    'page-flip', 'ui-pop', 'whoosh', 'impact', 'chime', 'stamp', 'door', 'car-door', 'fence-rattle', 'hammer', 'fabric', 'paper-tear',
    'scratch', 'snow-steps', 'metal-clang', 'cctv-beep', 'taiko', 'mus-cozy', 'mus-run', 'mus-sneak', 'mus-tense'];
  const AMB = { rain: 'amb-rain', wind: 'amb-wind', night: 'amb-night', fire: 'amb-fire', day: 'amb-birds', birds: 'amb-birds', room: 'amb-room', car: 'amb-car' };
  const MUS = { run: 'mus-run', cozy: 'mus-cozy', soft: 'mus-cozy', sneak: 'mus-sneak', tense: 'mus-tense' };
  let ctx = null, master = null, sfxG = null, ambG = null, musG = null, preloaded = false, htmlUnlocked = false;
  let amb = null, ambName = null, mus = null, musName = null, META = {};
  const OFFSET = { door: 2.5 }; // skip quiet starts
  let on = store.get().sound !== false;
  const bufs = {}, loading = {};
  const btn = $('#btn-sound');
  btn.classList.toggle('off', !on);

  // Tiny silent PCM WAV played once via HTML5 <audio> on first user gesture so iPadOS / WKWebView
  // switches its hardware audio session from Ambient (silenced by Mute/Focus) to Playback.
  const SILENT_WAV = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
  let unlockTag = null;
  function unlockPlaybackSession() {
    // iPadOS 17+ AudioSession API: allow game audio even when iPad silent/Focus switch is on
    try {
      if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
        navigator.audioSession.type = 'playback';
      }
    } catch {}
    if (htmlUnlocked) return;
    try {
      if (!unlockTag) {
        unlockTag = document.createElement('audio');
        unlockTag.setAttribute('playsinline', '');
        unlockTag.setAttribute('webkit-playsinline', '');
        unlockTag.preload = 'auto';
        unlockTag.src = SILENT_WAV;
      }
      const p = unlockTag.play();
      if (p && p.then) {
        p.then(() => { htmlUnlocked = true; }).catch(() => {});
      } else {
        htmlUnlocked = true;
      }
    } catch {}
  }

  function syncLoops() {
    if (!ctx || ctx.state !== 'running') return;
    if (ambName && !amb && bufs[ambName]) amb = loop(ambName, ambG);
    if (musName && !mus && bufs[musName]) mus = loop(musName, musG, .6);
  }

  function kickWebAudio() {
    if (!ctx) return;
    if (ctx.state !== 'running') {
      try {
        const silent = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = silent;
        src.connect(ctx.destination);
        src.start(0);
      } catch {}
      try {
        const p = ctx.resume();
        if (p && p.then) p.then(syncLoops).catch(() => {});
      } catch {}
    } else {
      syncLoops();
    }
  }

  function preloadTrickle() {
    if (preloaded) return;
    preloaded = true;
    fetch('assets/audio/manifest.json').then(r => r.json()).then(m => { META = m || {}; }).catch(() => {});
    // Load core UI/feedback sounds first, then trickle the rest 3 at a time so we never choke active scene audio
    const rest = NAMES.filter(n => !CORE.includes(n));
    (async () => {
      await Promise.all(CORE.map(n => load(n).catch(() => {})));
      for (let i = 0; i < rest.length; i += 3) {
        await Promise.all(rest.slice(i, i + 3).map(n => load(n).catch(() => {})));
      }
    })();
  }

  function ensure(fromGesture = false) {
    if (fromGesture) unlockPlaybackSession();
    if (!ctx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctx = new AC();
        master = ctx.createGain(); master.gain.value = on ? 1 : 0; master.connect(ctx.destination);
        sfxG = ctx.createGain(); sfxG.gain.value = .85; sfxG.connect(master);
        ambG = ctx.createGain(); ambG.gain.value = .45; ambG.connect(master);
        musG = ctx.createGain(); musG.gain.value = .32; musG.connect(master);
        ctx.addEventListener('statechange', () => { if (ctx && ctx.state === 'running') syncLoops(); });
      } catch { ctx = null; return; }
    }
    kickWebAudio();
    preloadTrickle();
  }

  const onGesture = () => ensure(true);
  ['touchstart', 'touchend', 'pointerdown', 'click', 'keydown'].forEach(ev =>
    addEventListener(ev, onGesture, { capture: true, passive: true })
  );
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && ctx && ctx.state !== 'running') kickWebAudio();
  });
  btn.addEventListener('click', () => {
    on = !on; store.patch({ sound: on }); btn.classList.toggle('off', !on);
    ensure(true);
    if (master && ctx) master.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, .05);
  });

  const decode = ab => new Promise((res, rej) => {
    try {
      const p = ctx.decodeAudioData(ab, res, rej);
      if (p && p.then) p.then(res, rej);
    } catch (e) { rej(e); }
  });
  function load(name) {
    if (!name || !ctx) return Promise.resolve(null);
    if (bufs[name]) return Promise.resolve(bufs[name]);
    if (loading[name]) return loading[name];
    loading[name] = (async () => {
      for (const ext of ['mp3', 'wav', 'm4a']) {
        try {
          const r = await fetch(`assets/audio/${name}.${ext}`);
          if (!r.ok) continue;
          bufs[name] = await decode(await r.arrayBuffer());
          return bufs[name];
        } catch {}
      }
      return null;
    })();
    return loading[name];
  }
  function startSfx(name, b, { vol = 1, rate = 1, bus } = {}) {
    if (!ctx || !on || !b) return null;
    if (ctx.state !== 'running') kickWebAudio();
    const s = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = rate;
    const g = ctx.createGain(); g.gain.value = Math.min(4, vol * ((META[name] && META[name].gain) || 1));
    s.connect(g); g.connect(bus || sfxG); s.start(0, OFFSET[name] || 0);
    return s;
  }
  function play(name, opts = {}) {
    if (!on) return null;
    ensure(false);
    if (!ctx) return null;
    const b = bufs[name];
    if (b) return startSfx(name, b, opts);
    const t0 = performance.now();
    load(name).then(dec => {
      if (dec && performance.now() - t0 < 450) startSfx(name, dec, opts);
    });
    return null;
  }
  function loop(name, bus, fadeIn = 1.2) {
    const b = bufs[name]; if (!b || !ctx || ctx.state !== 'running') return null;
    const s = ctx.createBufferSource(); s.buffer = b; s.loop = true;
    const m = META[name] || {};
    if (m.loopEnd) { s.loopStart = m.loopStart || 0; s.loopEnd = m.loopEnd; }
    const g = ctx.createGain(); g.gain.value = 0; s.connect(g); g.connect(bus); s.start(0, m.loopStart || 0);
    g.gain.setTargetAtTime(Math.min(4, m.gain || 1), ctx.currentTime, fadeIn / 3);
    return { s, g };
  }
  function stopLoop(l, out = .8) { if (!l || !ctx) return; try { l.g.gain.setTargetAtTime(0, ctx.currentTime, out / 3); l.s.stop(ctx.currentTime + out + .2); } catch {} }
  async function ambient(kind) {
    ensure(false); const name = AMB[kind] || kind || null;
    if (name === ambName && (amb || !name)) return;
    stopLoop(amb); amb = null; ambName = name;
    if (!name || !ctx) return;
    await load(name);
    if (ambName === name && !amb && ctx.state === 'running') amb = loop(name, ambG);
  }
  async function tune(kind) {
    ensure(false); const name = MUS[kind] || kind || null;
    if (name === musName && (mus || !name)) return;
    stopLoop(mus, 1.2); mus = null; musName = name;
    if (!name || !ctx) return;
    await load(name);
    if (musName === name && !mus && ctx.state === 'running') mus = loop(name, musG, .6);
  }
  const ALIAS = { pop: 'ui-pop', swish: 'whoosh', bark: 'dog-bark', growl: 'dog-growl', squeal: 'puppy-squeal', crunch: 'dog-crunch' };
  return {
    ensure, ambient, tune, play, stopAll() { ambient(null); tune(null); },
    sfx: (n, o) => play(ALIAS[n] || n, o),
    pop: () => play('ui-pop', { vol: .5 }),
    blip: () => play('ui-pop', { vol: .18, rate: 1.5 }),
    swish: () => play('whoosh', { vol: .6 }),
    page: () => play('page-flip', { vol: .8 }),
    stamp: () => play('stamp'),
    scream: (d = .7) => play('puppy-squeal', { vol: .7, rate: .95 + Math.random() * .15 }),
    yip: () => play('dog-bark', { vol: .45, rate: 1.35 }),
    bark: () => play('dog-bark', { vol: .8, rate: .95 + Math.random() * .1 }),
    growl: () => play('dog-growl', { vol: .8 }),
    chime: () => play('chime', { vol: .7 }),
    munch: () => play('dog-crunch', { vol: .8 }),
    voice: () => play('cctv-beep', { vol: .6 }),
  };
})();

/* ---------- screens ---------- */
function show(id, on = true) { $(id).hidden = !on; }

/* diary book */
const diary = (() => {
  let list = [], idx = 0;
  const book = $('#book');
  function build() {
    const have = new Set(store.get().pages || []);
    list = [{ cover: true }, ...PAGES.filter(p => have.has(p.id))];
    $('#diary-count').textContent = `${list.length - 1} из ${PAGES.length} страниц`;
  }
  function render() {
    book.innerHTML = '';
    const pg = list[idx];
    const d = document.createElement('div');
    if (pg.cover) {
      d.className = 'book-page cover-page';
      d.innerHTML = `<div style="width:62%">${artSVG('toyoka-adult-sit')}</div><h2>Дневник Тоёки</h2><div style="font-family:var(--hand);font-size:24px">(он же Такояки) · 2021–2026</div><p style="font-size:13px;opacity:.8;margin-top:18px">листай →</p>`;
    } else {
      d.className = 'book-page paper';
      d.innerHTML = `<div class="chap"></div><div class="page-date"></div><p class="page-voice"></p><blockquote class="page-quote"><p></p><cite></cite></blockquote><a class="page-link" target="_blank" rel="noopener">Смотреть этот момент ↗</a>`;
      fillPage(d, pg); $('.chap', d).textContent = pg.chapter || '';
    }
    book.appendChild(d);
    $('#diary-prev').disabled = idx === 0; $('#diary-next').disabled = idx === list.length - 1;
  }
  function go(n) { idx = Math.max(0, Math.min(list.length - 1, n)); render(); audio.page(); }
  $('#diary-prev').onclick = () => go(idx - 1);
  $('#diary-next').onclick = () => go(idx + 1);
  let sx = null;
  book.addEventListener('pointerdown', e => { sx = e.clientX; });
  book.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1)); });
  return {
    open(at = 0) { build(); idx = Math.min(at, list.length - 1); render(); show('#screen-diary'); },
    close() { show('#screen-diary', false); },
  };
})();
$('#diary-close').onclick = () => diary.close();

/* ---------- public API ---------- */
window.G = {
  AUTO, $, ART, GROUND, REDUCED, store, sleep, nextFrame, artSVG, artSize,
  cam, camTo, camCenter, zoomTo, frameWidth, applyCam, viewW, toScreen, toWorld, clampX, refreshAtmosphere,
  scene, addLayer, removeLayer, fadeLayer, setTint, actor, Actor,
  letter, rain, snowfall, flash, dust, sparkle, fxEl,
  say, olga, toyo, hush,
  gTap, gHold, gSwipe, gDrag, gChoose, gDontTouch, gTapAll, setIdle, label,
  page, seal, PAGES, unlock, yt, audio, show, diary,
};
})();
