/* «Дорогой дневник» — staging layer: manga pages, thought clouds, time cards, iris/curtain transitions,
   emotes, entrances, ropes and tap gates. Extends window.G (needs engine.js loaded first). */
(() => {
'use strict';
const G = window.G;
const { $, artSVG, artSize, toScreen, audio, sleep, nextFrame, AUTO } = G;
const view = $('#view'), frame = $('#frame'), world = $('#world'), app = $('#app');
const autoWait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- generic tap wait (anywhere), with optional prompt pill ---------- */
function waitTap({ prompt = 'нажми ▸', host = app, ms = 0, where = 'bottom' } = {}) {
  return new Promise(res => {
    if (AUTO) { setTimeout(res, ms || 650); return; }
    const pill = document.createElement('div');
    pill.className = 'tap-pill ' + where; pill.textContent = prompt; host.appendChild(pill);
    const t0 = performance.now();
    let armed = false;
    const down = e => { armed = performance.now() - t0 > 250 && !e.target.closest('#top, .screen, a'); };
    const up = e => {
      if (!armed || e.target.closest('#top, .screen, a')) return;
      app.removeEventListener('pointerdown', down, true); app.removeEventListener('pointerup', up, true);
      pill.remove(); audio.pop && audio.pop(); res();
    };
    app.addEventListener('pointerdown', down, true); app.addEventListener('pointerup', up, true);
  });
}

/* ---------- SVG helpers (drawn in code: UI/manga effects) ---------- */
function speedLines({ color = '#2b211d', bg = '#fff', n = 72, cx = 50, cy = 50, inner = 22 } = {}) {
  let p = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (i % 2) * .02, w = .012 + (i % 3) * .008, r0 = inner + (i % 4) * 4;
    const x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0;
    const x1 = cx + Math.cos(a - w) * 160, y1 = cy + Math.sin(a - w) * 160, x2 = cx + Math.cos(a + w) * 160, y2 = cy + Math.sin(a + w) * 160;
    p += `M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}Z`;
  }
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" fill="${bg}"/><path d="${p}" fill="${color}" opacity=".85"/></svg>`;
}
function hLines({ color = '#2b211d', bg = '#fff', n = 26 } = {}) {
  let p = '';
  for (let i = 0; i < n; i++) { const y = (i + .5) * 100 / n + ((i * 37) % 7) - 3, x = (i * 53) % 40; p += `M${x} ${y.toFixed(1)}h${60 + (i * 29) % 40}`; }
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" fill="${bg}"/><path d="${p}" stroke="${color}" stroke-width=".7" opacity=".55"/></svg>`;
}
function burst({ fill = '#fff3b0', stroke = '#2b211d', spikes = 18 } = {}) {
  let pts = [];
  for (let i = 0; i < spikes * 2; i++) { const a = i / (spikes * 2) * Math.PI * 2, r = i % 2 ? 30 : 48 + (i % 4) * 1.5; pts.push(`${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`); }
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
}
function cloudPath(w, h, bumps = 11) { // puffy cloud outline inside w×h
  const cx = w / 2, cy = h / 2, rx = w / 2 - 14, ry = h / 2 - 12;
  let d = '';
  for (let i = 0; i < bumps; i++) {
    const a0 = i / bumps * Math.PI * 2, a1 = (i + 1) / bumps * Math.PI * 2;
    const x0 = cx + Math.cos(a0) * rx, y0 = cy + Math.sin(a0) * ry, x1 = cx + Math.cos(a1) * rx, y1 = cy + Math.sin(a1) * ry;
    const am = (a0 + a1) / 2, bx = cx + Math.cos(am) * (rx + 22), by = cy + Math.sin(am) * (ry + 18);
    d += (i ? '' : `M${x0.toFixed(1)} ${y0.toFixed(1)}`) + `Q${bx.toFixed(1)} ${by.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d + 'Z';
}
const EMOTES = {
  '!': `<text x="25" y="40" text-anchor="middle" font-size="40" font-weight="900" fill="#7a2335" stroke="#fff" stroke-width="3" paint-order="stroke" font-family="Nunito,sans-serif">!</text>`,
  '?': `<text x="25" y="40" text-anchor="middle" font-size="40" font-weight="900" fill="#2c3e63" stroke="#fff" stroke-width="3" paint-order="stroke" font-family="Nunito,sans-serif">?</text>`,
  '!?': `<text x="25" y="40" text-anchor="middle" font-size="34" font-weight="900" fill="#7a2335" stroke="#fff" stroke-width="3" paint-order="stroke" font-family="Nunito,sans-serif">!?</text>`,
  '♥': `<path d="M25 44C6 30 4 18 12 12c6-4 11-1 13 4 2-5 7-8 13-4 8 6 6 18-13 32z" fill="#e2606f" stroke="#5b4034" stroke-width="2.5"/>`,
  '💢': `<g stroke="#c2384a" stroke-width="5" stroke-linecap="round" fill="none"><path d="M10 18q8 2 10-8M40 18q-8 2-10-8M10 32q8-2 10 8M40 32q-8-2-10 8"/></g>`,
  'sweat': `<path d="M30 8C22 22 18 28 18 33a12 12 0 0 0 24 0c0-5-4-11-12-25z" fill="#9fd0f0" stroke="#2c3e63" stroke-width="2.5"/><path d="M24 34a6 6 0 0 0 6 6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  'zzz': `<text x="8" y="40" font-size="20" font-weight="900" fill="#2c3e63" stroke="#fff" stroke-width="3" paint-order="stroke" font-family="Nunito,sans-serif">z</text><text x="20" y="28" font-size="16" font-weight="900" fill="#2c3e63" stroke="#fff" stroke-width="3" paint-order="stroke">z</text><text x="31" y="16" font-size="12" font-weight="900" fill="#2c3e63" stroke="#fff" stroke-width="3" paint-order="stroke">z</text>`,
  '…': `<text x="25" y="36" text-anchor="middle" font-size="34" font-weight="900" fill="#2b211d" stroke="#fff" stroke-width="3" paint-order="stroke">…</text>`,
  'sparkle': `<path d="M25 4l5 15 15 6-15 5-5 16-5-16-15-5 15-6z" fill="#fff3b0" stroke="#c99a2e" stroke-width="2"/>`,
  'sick': `<path d="M12 25a13 13 0 1 1 26 0a9 9 0 1 1-18 0a5 5 0 1 1 10 0" fill="none" stroke="#5a9a52" stroke-width="4" stroke-linecap="round"/>`,
  'note': `<path d="M18 38V12l20-5v26" fill="none" stroke="#2b211d" stroke-width="3"/><circle cx="14" cy="38" r="6" fill="#2b211d"/><circle cx="34" cy="33" r="6" fill="#2b211d"/>`,
};

/* ---------- emotes (attached to the world, follow the actor) ---------- */
function emote(a, kind, { ms = 1800, dx = 0, dy = 0, size = 46 } = {}) {
  const d = document.createElement('div');
  d.className = 'emote';
  d.innerHTML = `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">${EMOTES[kind] || EMOTES['!']}</svg>`;
  const top = a.top();
  d.style.width = d.style.height = size + 'px';
  d.style.left = (top.x + a.w * .18 * (a.flipped ? -1 : 1) + dx - size / 2) + 'px';
  d.style.top = (top.y - size + 4 + dy) + 'px';
  world.appendChild(d);
  if (ms) setTimeout(() => d.remove(), ms);
  return d;
}

/* ---------- curtain fade + iris ---------- */
let curtain = null;
function curtainEl() { if (!curtain) { curtain = document.createElement('div'); curtain.className = 'curtain'; frame.appendChild(curtain); } if (!curtain.isConnected) frame.appendChild(curtain); return curtain; }
async function fadeOut(ms = 600) { const c = curtainEl(); c.style.transition = `opacity ${ms}ms`; await nextFrame(); c.style.opacity = 1; await sleep(ms); }
async function fadeIn(ms = 700) { const c = curtainEl(); c.style.transition = `opacity ${ms}ms`; await nextFrame(); c.style.opacity = 0; await sleep(ms); }
async function iris(open, { x = 50, y = 60, ms = 900 } = {}) {
  if (!open) { G.hush && G.hush(); G.label && G.label(''); }
  frame.style.transition = 'none';
  const from = open ? 0 : 120, to = open ? 120 : 0;
  frame.style.clipPath = frame.style.webkitClipPath = `circle(${from}% at ${x}% ${y}%)`;
  await nextFrame(); await nextFrame();
  frame.style.transition = `clip-path ${ms}ms cubic-bezier(.6,0,.4,1), -webkit-clip-path ${ms}ms cubic-bezier(.6,0,.4,1), width 1.4s cubic-bezier(.6,0,.3,1)`;
  frame.style.clipPath = frame.style.webkitClipPath = `circle(${to}% at ${x}% ${y}%)`;
  await sleep(ms + 40);
  if (open) { frame.style.clipPath = frame.style.webkitClipPath = ''; }
}

/* ---------- time card (date + place), waits for tap ---------- */
async function timecard({ date, place = '', note = '', icon = '' } = {}) {
  G.hush && G.hush();
  const c = document.createElement('div');
  c.className = 'timecard';
  c.innerHTML = `<div class="tc-inner paper">${icon ? `<div class="tc-icon">${icon}</div>` : ''}<div class="tc-date"></div><div class="tc-place"></div>${note ? '<div class="tc-note"></div>' : ''}</div>`;
  c.querySelector('.tc-date').textContent = date;
  c.querySelector('.tc-place').textContent = place;
  if (note) c.querySelector('.tc-note').textContent = note;
  app.appendChild(c);
  audio.page && audio.page();
  await nextFrame(); c.classList.add('on');
  await sleep(500);
  await waitTap({ prompt: 'нажми ▸', host: c });
  c.classList.remove('on'); await sleep(450); c.remove();
}
const CLOCK = `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#fbf3e4" stroke="#5b4034" stroke-width="4"/><g class="spin-fast"><path d="M30 30V12" stroke="#7a2335" stroke-width="4" stroke-linecap="round"/></g><g class="spin-slow"><path d="M30 30h12" stroke="#2b211d" stroke-width="4" stroke-linecap="round"/></g></svg>`;

/* ---------- items (images + texts) used by panels and clouds ---------- */
function itemEl(it) {
  const d = document.createElement('div');
  if (it.img) {
    const [w, h] = artSize(it.img);
    d.className = 'm-img ' + (it.cls || '');
    d.style.left = (it.x ?? 50) + '%'; d.style.top = (it.y ?? 100) + '%';
    d.style.height = (it.h ?? 80) + '%'; d.style.aspectRatio = `${w} / ${h}`;
    const sx = it.flip ? -1 : 1;
    d.style.setProperty('--tf', `translate(-50%, -100%) scaleX(${sx}) rotate(${it.rot || 0}deg)`);
    d.innerHTML = artSVG(it.img);
    if (it.filter) d.style.filter = it.filter;
    if (it.delay) d.style.animationDelay = it.delay + 'ms';
  } else if (it.svg) {
    d.className = 'm-svg ' + (it.cls || '');
    Object.assign(d.style, { left: (it.x ?? 0) + '%', top: (it.y ?? 0) + '%', width: (it.w ?? 100) + '%', height: (it.h ?? 100) + '%' });
    d.innerHTML = it.svg;
  } else if (it.text != null) {
    const kind = it.kind || 'caption';
    d.className = 'm-text m-' + kind + ' ' + (it.cls || '');
    d.style.left = (it.x ?? 50) + '%'; d.style.top = (it.y ?? 10) + '%';
    if (it.w) d.style.width = it.w + '%';
    if (it.size) d.style.fontSize = it.size + 'cqw';
    d.style.setProperty('--rot', (it.rot ?? (kind === 'sfx' ? -8 : 0)) + 'deg');
    if (it.color) d.style.color = it.color;
    if (kind === 'quote') {
      d.innerHTML = '<span class="q-mark">“</span><span class="q-text"></span>' + (it.src ? '<span class="q-src"></span>' : '');
      d.querySelector('.q-text').textContent = '«' + it.text + '»';
      if (it.src) d.querySelector('.q-src').textContent = it.src;
    } else d.textContent = it.text;
    if (it.tail) d.dataset.tail = it.tail;
    if (it.delay) d.style.animationDelay = it.delay + 'ms';
  }
  return d;
}
function fillBox(box, items = []) { items.forEach(it => box.appendChild(itemEl(it))); }

/* ---------- manga page ---------- */
const LAYOUTS = {
  splash: [[0, 0, 100, 100]],
  '2v': [[0, 0, 100, 49], [0, 51, 100, 49]],
  '2h': [[0, 0, 49, 100], [51, 0, 49, 100]],
  '3v': [[0, 0, 100, 32], [0, 34, 100, 32], [0, 68, 100, 32]],
  '3t': [[0, 0, 100, 47], [0, 49, 49, 51], [51, 49, 49, 51]],
  '3b': [[0, 0, 49, 51], [51, 0, 49, 51], [0, 53, 100, 47]],
  '4': [[0, 0, 49, 49], [51, 0, 49, 49], [0, 51, 49, 49], [51, 51, 49, 49]],
  '4z': [[0, 0, 60, 40], [62, 0, 38, 40], [0, 42, 38, 58], [40, 42, 60, 58]],
  '4v': [[0, 0, 100, 24], [0, 25.3, 100, 24], [0, 50.6, 100, 24], [0, 75.9, 100, 24.1]],
  vs: [[0, 0, 100, 100, 'polygon(0 0, 100% 0, 100% 38%, 0 62%)'], [0, 0, 100, 100, 'polygon(0 66%, 100% 42%, 100% 100%, 0 100%)']],
};
const BGS = {
  white: () => '', speed: o => speedLines(o), speedDark: () => speedLines({ color: '#fff', bg: '#1f1a2e' }),
  lines: o => hLines(o), burst: () => burst(), tone: () => '', sepia: () => '', dark: () => '', night: () => '', pink: () => '', sky: () => '', cream: () => '',
};
async function manga({ layout = '3t', panels = [], sound = 'whoosh', bg = 'paper' } = {}) {
  G.hush && G.hush(); G.label && G.label('');
  const page = document.createElement('div');
  page.className = 'manga ' + bg;
  const inner = document.createElement('div'); inner.className = 'm-inner'; page.appendChild(inner);
  view.appendChild(page);
  await nextFrame(); page.classList.add('on');
  await sleep(300);
  const rects = LAYOUTS[layout] || LAYOUTS['3t'];
  for (let i = 0; i < panels.length; i++) {
    const p = panels[i], r = p.rect || rects[i] || rects[rects.length - 1];
    const el = document.createElement('div');
    el.className = `panel bg-${p.bg || 'white'} enter-${p.enter || (['l', 'r', 'd', 'zoom'][i % 4])}`;
    Object.assign(el.style, { left: r[0] + '%', top: r[1] + '%', width: r[2] + '%', height: r[3] + '%' });
    const clip = p.clip || r[4]; if (clip) el.style.clipPath = el.style.webkitClipPath = clip;
    const bgsvg = BGS[p.bg] ? BGS[p.bg](p.bgOpt || {}) : '';
    if (bgsvg) el.insertAdjacentHTML('beforeend', `<div class="p-bg">${bgsvg}</div>`);
    fillBox(el, p.items);
    inner.appendChild(el);
    await nextFrame(); el.classList.add('in');
    const s = p.sound || (i === 0 ? sound : 'whoosh');
    if (s && audio.sfx) audio.sfx(s);
    if (p.shake) { page.classList.remove('shake'); void page.offsetWidth; page.classList.add('shake'); }
    await sleep(p.wait ?? 450);
    await waitTap({ prompt: i < panels.length - 1 ? 'нажми ▸' : 'дальше ▸', host: page });
  }
  page.classList.remove('on'); page.classList.add('off');
  await sleep(400); page.remove();
}

/* ---------- thought / memory / dream cloud above an actor ---------- */
function cloud(a, { kind = 'thought', items = [], w = 82, h = 40, top = 6, side = 'auto' } = {}) {
  const host = document.createElement('div');
  host.className = 'cloud-host ' + kind;
  const vr = view.getBoundingClientRect();
  const W = Math.min(vr.width * w / 100, 560), H = Math.min(vr.height * h / 100, 260);
  const left = (vr.width - W) / 2, topPx = vr.height * top / 100;
  host.style.left = left + 'px'; host.style.top = topPx + 'px'; host.style.width = W + 'px'; host.style.height = H + 'px';
  const d = cloudPath(W, H);
  host.innerHTML = `<svg class="cloud-shape" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><path d="${d}"/></svg><div class="cloud-box"></div>`;
  // trail of puffs from the actor's head up to the cloud
  const head = a.top(), hp = toScreen(head.x + (a.flipped ? -1 : 1) * a.w * .2, head.y);
  const cx = W / 2 + left, cy = topPx + H - 6;
  for (let i = 0; i < 3; i++) {
    const t = (i + 1) / 4, px = hp.x + (cx - hp.x) * t, py = hp.y + (cy - hp.y) * t, r = 7 + i * 5;
    const puff = document.createElement('div'); puff.className = 'puff';
    Object.assign(puff.style, { left: (px - r - left) + 'px', top: (py - r - topPx) + 'px', width: r * 2 + 'px', height: r * 2 + 'px', animationDelay: (i * 120) + 'ms' });
    host.appendChild(puff);
  }
  const box = host.querySelector('.cloud-box');
  fillBox(box, items);
  view.appendChild(host);
  requestAnimationFrame(() => host.classList.add('on'));
  audio.sfx && audio.sfx(kind === 'memory' ? 'chime' : 'pop');
  return {
    set(newItems, { fx = 'swap' } = {}) {
      box.classList.remove('swap'); void box.offsetWidth; box.classList.add('swap');
      setTimeout(() => { box.innerHTML = ''; fillBox(box, newItems); }, 160);
    },
    async close() { host.classList.remove('on'); host.classList.add('off'); await sleep(350); host.remove(); },
    el: host,
  };
}

/* ---------- rope from a world point to an actor's neck ---------- */
function rope(from, a, { color = '#b8452f' } = {}) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'rope'); svg.setAttribute('width', '2000'); svg.setAttribute('height', '600');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('stroke', color); path.setAttribute('stroke-width', '4'); path.setAttribute('fill', 'none'); path.setAttribute('stroke-linecap', 'round');
  svg.appendChild(path); world.appendChild(svg);
  let on = true, slack = 30;
  const neck = () => ({ x: a.x + (a.flipped ? -1 : 1) * a.w * .2, y: a.y - a.h * .62 });
  (function draw() {
    if (!on) return;
    const n = neck(), mx = (from.x + n.x) / 2, my = Math.max(from.y, n.y) + slack;
    path.setAttribute('d', `M${from.x} ${from.y}Q${mx} ${my} ${n.x} ${n.y}`);
    requestAnimationFrame(draw);
  })();
  return {
    neck,
    async drop() { on = false; const n = neck(); path.setAttribute('d', `M${from.x} ${from.y}Q${(from.x + n.x) / 2} ${G.GROUND + 10} ${n.x} ${G.GROUND - 4}`); },
    remove() { on = false; svg.remove(); },
  };
}

/* ---------- entrances (no popping) ---------- */
const A = G.Actor.prototype;
A.enter = async function (side, x, { speed = 220, pose, back } = {}) {
  const vw = G.viewW(), left = G.cam.x;
  const start = side === 'left' ? Math.min(left, x) - this.w : Math.max(left + vw, x) + this.w;
  this.place(start, this.y); this.el.style.opacity = 1;
  const keep = this.name;
  if (pose) this.pose(pose);
  await this.move(x, { speed });
  if (pose) this.pose(back || keep);
  return this;
};
A.leave = async function (side, { speed = 240, pose } = {}) {
  const vw = G.viewW(), left = G.cam.x;
  if (pose) this.pose(pose);
  await this.move(side === 'left' ? left - this.w : left + vw + this.w, { speed });
  this.remove();
};
A.dropIn = async function (y, { from = -220, dur = 650 } = {}) {
  const ty = y ?? this.y; this.place(this.x, from); this.el.style.opacity = 1;
  await this.move(this.x, { y: ty, dur, anim: '', face: false, ease: 'cubic-bezier(.3,1.4,.6,1)' });
  return this;
};
A.appear = async function (ms = 500) { this.el.style.opacity = 0; this.el.style.transition = 'none'; await nextFrame(); await this.fade(true, ms); return this; };
A.say = function (kind, o) { return emote(this, kind, o); };

/* hands carry something in from the top and leave it */
async function carryIn(thing, { hands = 'hands-carry', x, y, dur = 900 } = {}) {
  const tx = x ?? thing.x, ty = y ?? thing.y;
  const hand = G.actor(hands, { x: tx, y: -40, z: (thing.z || 10) + 2 });
  thing.place(tx, -40 - hand.h * .25); thing.el.style.opacity = 1;
  await Promise.all([hand.move(tx, { y: ty - thing.h * .45 + hand.h * .6, dur, anim: '', face: false }), thing.move(tx, { y: ty, dur, anim: '', face: false })]);
  await sleep(250);
  await hand.move(tx, { y: -60, dur: 700, anim: '', face: false }); hand.remove();
  return thing;
}
/* a single hand slides in from the left edge to a point, then leaves */
async function handIn(name, x, y, { stay = false, z = 14 } = {}) {
  const h = G.actor(name, { x: G.cam.x - 200, y, z });
  await h.move(x, { dur: 700, anim: '', face: false, ease: 'cubic-bezier(.3,.8,.4,1)' });
  if (!stay) { await sleep(300); await h.move(G.cam.x - 220, { dur: 600, anim: '', face: false }); h.remove(); }
  return h;
}

/* hand-lettered overlay text centred in the view (for titles like ОПЕРАЦИЯ «ЯЙЦО») */
async function bigTitle(text, { sub = '', style = 'spy', wait = true } = {}) {
  const t = document.createElement('div'); t.className = 'big-title ' + style;
  t.innerHTML = '<div class="bt-main"></div>' + (sub ? '<div class="bt-sub"></div>' : '');
  t.querySelector('.bt-main').textContent = text; if (sub) t.querySelector('.bt-sub').textContent = sub;
  view.appendChild(t); await nextFrame(); t.classList.add('on');
  audio.sfx && audio.sfx(style === 'spy' ? 'taiko' : 'impact');
  if (wait) await waitTap({ host: t });
  else await sleep(1600);
  t.classList.remove('on'); await sleep(400); t.remove();
}

/* glowing eyes in the dark (world-attached) */
function eyes(x, y, { color = '#ffe46b', gap = 14, size = 7 } = {}) {
  const d = document.createElement('div'); d.className = 'eyes';
  d.style.left = (x - gap / 2 - size) + 'px'; d.style.top = (y - size) + 'px';
  d.innerHTML = `<i style="width:${size * 2}px;height:${size * 2}px;background:${color}"></i><i style="width:${size * 2}px;height:${size * 2}px;margin-left:${gap}px;background:${color}"></i>`;
  world.appendChild(d); return d;
}
/* warm light spill (world-attached), e.g. an opened door */
function glow(x, y, { r = 160, color = 'rgba(255,214,140,.75)' } = {}) {
  const d = document.createElement('div'); d.className = 'glow';
  Object.assign(d.style, { left: (x - r) + 'px', top: (y - r) + 'px', width: r * 2 + 'px', height: r * 2 + 'px', background: `radial-gradient(circle, ${color}, transparent 68%)` });
  world.appendChild(d); requestAnimationFrame(() => d.classList.add('on')); return d;
}
/* CCTV timestamp ticker in the frame corner */
function cctvClock(text) {
  let c = frame.querySelector('.cctv-clock');
  if (!c) { c = document.createElement('div'); c.className = 'cctv-clock'; frame.appendChild(c); }
  c.textContent = text || ''; c.hidden = !text; return c;
}
/* ---------- half open-world free-roam mode (Mac keyboard + trackpad + iPad touch) ---------- */
function roam({
  dog,
  puppy = false,
  bounds,
  platforms = [],
  hotspots = [],
  companion = null,
  goalText = '',
  onBark = null,
  onDig = null,
  sandbox = false,
  onSeason = null,
  initialSeason = 'summer',
  onExit = null,
} = {}) {
  const hud = $('#roam-hud');
  const minX = bounds ? bounds[0] : 80;
  const maxX = bounds ? bounds[1] : Math.max(400, G.cam.sceneW - 80);
  const P = puppy ? 'toyoka-puppy-' : 'toyoka-adult-';
  const idlePose = P + 'stand', walkPose = P + 'walk', runPose = puppy ? 'toyoka-puppy-walk' : 'toyoka-adult-run';

  if (AUTO) {
    return (async () => {
      G.label && G.label(goalText);
      await sleep(350);
      const goal = hotspots.find(h => h.goal) || hotspots[0];
      if (goal) {
        await dog.move(goal.x, { speed: 340, anim: 'running' });
        if (goal.onUse) await goal.onUse(dog, { finish: () => {}, toast: () => {}, done: new Set() });
      }
      G.label && G.label('');
      return goal ? goal.id : null;
    })();
  }

  return new Promise(resolve => {
    let active = true, busy = false, moved = false;
    let targetX = null, pointerDown = false;
    let holdTime = 0, onPlatform = null, jumping = false, jumpT = 0, jumpFromY = dog.y, jumpToY = dog.y;
    let compPose = companion ? companion.name : '';
    let lastTs = performance.now(), raf = 0, toastTm = null;
    const keys = new Set();
    const done = new Set();
    const markers = new Map();

    G.hush && G.hush();
    G.label && G.label(goalText);

    // Build roam HUD
    hud.innerHTML = `
      <div class="roam-topbar">
        ${sandbox ? `<div class="roam-seasons" role="radiogroup" aria-label="Погода и сезон">
          <button type="button" data-s="summer" class="${initialSeason === 'summer' ? 'active' : ''}">Лето</button>
          <button type="button" data-s="autumn" class="${initialSeason === 'autumn' ? 'active' : ''}">Осень</button>
          <button type="button" data-s="winter" class="${initialSeason === 'winter' ? 'active' : ''}">Зима</button>
          <button type="button" data-s="night" class="${initialSeason === 'night' ? 'active' : ''}">Ночь</button>
        </div>` : '<span></span>'}
        ${sandbox ? `<button type="button" class="roam-exit">В меню</button>` : ''}
      </div>
      <div class="roam-bottom">
        <div class="roam-help">← → / WASD или клик по земле · Space прыжок</div>
        <div class="roam-actions">
          <button type="button" class="roam-btn primary muted" data-act="use"><span class="act-label">Осмотреть</span> <kbd>E</kbd></button>
          <button type="button" class="roam-btn" data-act="jump">Прыг <kbd>Space</kbd></button>
          <button type="button" class="roam-btn" data-act="bark">Гав <kbd>B</kbd></button>
          <button type="button" class="roam-btn" data-act="dig">${puppy ? 'Кувырок' : 'Копать'} <kbd>F</kbd></button>
        </div>
      </div>
    `;
    hud.hidden = false;
    const helpEl = hud.querySelector('.roam-help');
    const useBtn = hud.querySelector('[data-act="use"]');
    const useLabel = useBtn.querySelector('.act-label');

    // Create world-attached hotspot markers
    function buildMarkers() {
      world.querySelectorAll('.roam-marker').forEach(n => n.remove());
      markers.clear();
      hotspots.forEach(h => {
        if (h.hidden) return;
        const m = document.createElement('button');
        m.type = 'button';
        m.className = 'roam-marker' + (h.goal ? ' goal' : '') + (done.has(h.id) ? ' done' : '');
        m.textContent = h.label;
        m.style.left = h.x + 'px';
        m.style.top = (h.markerY ?? (G.GROUND - 150)) + 'px';
        m.addEventListener('pointerdown', e => e.stopPropagation());
        m.addEventListener('click', e => {
          e.stopPropagation();
          if (!active || busy) return;
          if (Math.abs(dog.x - h.x) <= (h.r || 85)) {
            triggerSpot(h);
          } else {
            pendingSpot = h;
            targetX = Math.max(minX, Math.min(maxX, h.x));
          }
        });
        world.appendChild(m);
        markers.set(h.id, m);
      });
    }
    let pendingSpot = null;
    buildMarkers();

    function toast(text, { who = 'Тоёка', voice = true, ms = 2600 } = {}) {
      clearTimeout(toastTm);
      const b = $('#bubble'), w = $('#who'), l = $('#line');
      if (!b || !w || !l) return;
      w.textContent = who;
      l.textContent = text;
      b.classList.toggle('voice', voice);
      b.classList.toggle('quote', false);
      b.classList.toggle('narr', !who);
      b.classList.remove('waiting');
      b.classList.add('on');
      if (ms) toastTm = setTimeout(() => { if (active) b.classList.remove('on'); }, ms);
    }

    function finish(result = null) {
      if (!active) return;
      active = false;
      cancelAnimationFrame(raf);
      clearTimeout(toastTm);
      removeEventListener('keydown', onKeyDown);
      removeEventListener('keyup', onKeyUp);
      view.removeEventListener('pointerdown', onPtrDown);
      view.removeEventListener('pointermove', onPtrMove);
      removeEventListener('pointerup', onPtrUp);
      removeEventListener('pointercancel', onPtrUp);
      world.querySelectorAll('.roam-marker').forEach(n => n.remove());
      hud.innerHTML = '';
      hud.hidden = true;
      dog.rm('walking running');
      if (companion) companion.rm('walking running');
      G.label && G.label('');
      G.hush && G.hush();
      resolve(result);
    }

    function nearestSpot() {
      let best = null, bd = 1e9;
      for (const h of hotspots) {
        if (h.hidden) continue;
        if (h.once && done.has(h.id)) continue;
        const d = Math.abs(dog.x - h.x);
        if (d <= (h.r || 90) && d < bd) { bd = d; best = h; }
      }
      return best;
    }

    const ctx = {
      finish,
      toast,
      done,
      refreshMarkers: buildMarkers,
      setGoalText: t => G.label && G.label(t),
    };

    async function triggerSpot(h) {
      if (!h || busy || !active) return;
      busy = true; targetX = null; pendingSpot = null;
      dog.rm('walking running');
      if (Math.abs(h.x - dog.x) > 12) dog.flip(h.x < dog.x);
      done.add(h.id);
      const m = markers.get(h.id);
      if (m) m.classList.add('done');
      audio.pop && audio.pop();
      try {
        if (h.onUse) await h.onUse(dog, ctx);
      } finally {
        if (active) {
          if (h.goal && !h.stayAfter) { finish(h.id); return; }
          if (h.once && m) m.remove();
          dog.pose(idlePose);
          busy = false;
        }
      }
    }

    async function doBark() {
      if (busy || !active) return;
      busy = true; targetX = null;
      dog.rm('walking running');
      dog.pose(puppy ? 'toyoka-puppy-greet' : 'toyoka-adult-charge');
      if (puppy) audio.yip && audio.yip(); else audio.bark && audio.bark();
      G.letter(puppy ? 'ТЯФ!' : 'ГАВ!', dog.x + (dog.flipped ? -45 : 45), dog.y - dog.h - 14, { size: 34 });
      const near = nearestSpot();
      if (onBark) await onBark(dog, near, ctx);
      else await sleep(420);
      if (active) { dog.pose(idlePose); busy = false; }
    }

    async function doDig() {
      if (busy || !active) return;
      const near = nearestSpot();
      if (near && near.action === 'dig') { triggerSpot(near); return; }
      busy = true; targetX = null;
      dog.rm('walking running');
      if (puppy) {
        dog.pose('toyoka-puppy-belly');
        audio.yip && audio.yip();
        G.letter('оп! неваляшка!', dog.x, dog.y - dog.h - 24, { size: 26 });
        await sleep(850);
      } else {
        dog.pose('toyoka-adult-dig');
        audio.sfx && audio.sfx('dog-dig', { vol: .75 });
        G.dust(dog.x + (dog.flipped ? 24 : -24), dog.y - 12, 900);
        await sleep(750);
      }
      if (onDig) await onDig(dog, near, ctx);
      if (active) { dog.pose(idlePose); busy = false; }
    }

    function doJump() {
      if (busy || jumping || !active) return;
      audio.swish && audio.swish();
      jumping = true; jumpT = 0; jumpFromY = dog.y;
      const plat = platforms.find(p => dog.x >= p.x1 - 55 && dog.x <= p.x2 + 55);
      if (!onPlatform && plat) {
        onPlatform = plat;
        jumpToY = plat.y;
        dog.x = Math.max(plat.x1 + 18, Math.min(plat.x2 - 18, dog.x));
      } else {
        onPlatform = null;
        jumpToY = G.GROUND;
      }
      dog.rm('walking running');
      dog.pose(puppy ? 'toyoka-puppy-greet' : 'toyoka-adult-jump');
    }

    // HUD button bindings
    hud.querySelector('[data-act="use"]').addEventListener('click', e => { e.stopPropagation(); const n = nearestSpot(); if (n) triggerSpot(n); });
    hud.querySelector('[data-act="jump"]').addEventListener('click', e => { e.stopPropagation(); doJump(); });
    hud.querySelector('[data-act="bark"]').addEventListener('click', e => { e.stopPropagation(); doBark(); });
    hud.querySelector('[data-act="dig"]').addEventListener('click', e => { e.stopPropagation(); doDig(); });
    if (sandbox) {
      hud.querySelectorAll('.roam-seasons button').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          hud.querySelectorAll('.roam-seasons button').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          audio.pop && audio.pop();
          onSeason && onSeason(btn.dataset.s, ctx);
        });
      });
      hud.querySelector('.roam-exit').addEventListener('click', e => {
        e.stopPropagation();
        audio.pop && audio.pop();
        finish('exit');
        onExit && onExit();
      });
    }

    // Keyboard bindings (Mac)
    function onKeyDown(e) {
      if (!active) return;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space', 'KeyA', 'KeyD', 'KeyW', 'KeyE', 'KeyB', 'KeyF', 'Enter'].includes(e.code)) {
        if (!e.metaKey && !e.ctrlKey) e.preventDefault();
      }
      keys.add(e.code);
      if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'ArrowRight' || e.code === 'KeyD') {
        targetX = null; pendingSpot = null;
      }
      if (!e.repeat) {
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') doJump();
        else if (e.code === 'KeyE' || e.code === 'Enter') { const n = nearestSpot(); if (n) triggerSpot(n); }
        else if (e.code === 'KeyB') doBark();
        else if (e.code === 'KeyF') doDig();
      }
    }
    function onKeyUp(e) { keys.delete(e.code); }

    // Pointer / iPad touch movement on #view
    function setTargetFromEvent(e) {
      const r = view.getBoundingClientRect();
      const w = G.toWorld(e.clientX - r.left, e.clientY - r.top);
      targetX = Math.max(minX, Math.min(maxX, w.x));
      // Clicking directly on a platform when near it hops onto it!
      if (!onPlatform) {
        const plat = platforms.find(p => w.x >= p.x1 && w.x <= p.x2 && w.y <= p.y + 30 && w.y >= p.y - 110);
        if (plat && Math.abs(dog.x - w.x) < 120) doJump();
      }
    }
    function onPtrDown(e) {
      if (!active || busy || e.target.closest('#roam-hud, .roam-marker, #top, .screen')) return;
      pointerDown = true; pendingSpot = null;
      setTargetFromEvent(e);
    }
    function onPtrMove(e) {
      if (!active || busy || !pointerDown) return;
      setTargetFromEvent(e);
    }
    function onPtrUp() { pointerDown = false; }

    addEventListener('keydown', onKeyDown);
    addEventListener('keyup', onKeyUp);
    view.addEventListener('pointerdown', onPtrDown);
    view.addEventListener('pointermove', onPtrMove);
    addEventListener('pointerup', onPtrUp);
    addEventListener('pointercancel', onPtrUp);

    function tick(now) {
      if (!active) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (!busy) {
        let vx = 0;
        const left = keys.has('ArrowLeft') || keys.has('KeyA');
        const right = keys.has('ArrowRight') || keys.has('KeyD');
        const shift = keys.has('ShiftLeft') || keys.has('ShiftRight');

        if (left && !right) vx = -1;
        else if (right && !left) vx = 1;
        else if (targetX != null) {
          const dx = targetX - dog.x;
          if (Math.abs(dx) > 10) vx = Math.sign(dx);
          else {
            targetX = null;
            if (pendingSpot) { const s = pendingSpot; pendingSpot = null; triggerSpot(s); }
          }
        }

        if (vx !== 0) {
          if (!moved) { moved = true; helpEl.classList.add('faded'); }
          holdTime += dt;
          const farTarget = targetX != null && Math.abs(targetX - dog.x) > 220;
          const sprinting = !puppy && (shift || holdTime > 0.65 || farTarget);
          const spd = puppy ? 195 : (sprinting ? 375 : 245);
          const nx = Math.max(minX, Math.min(maxX, dog.x + vx * spd * dt));
          dog.flip(vx < 0);
          dog.x = nx;

          // Step down smoothly if walking off a platform
          if (onPlatform && !jumping && (dog.x < onPlatform.x1 - 12 || dog.x > onPlatform.x2 + 12)) {
            onPlatform = null;
            jumping = true; jumpT = 0.25; jumpFromY = dog.y; jumpToY = G.GROUND;
          }

          if (!jumping) {
            const want = sprinting ? runPose : walkPose;
            if (dog.name !== want) dog.pose(want);
            dog.el.classList.toggle('running', sprinting);
            dog.el.classList.toggle('walking', !sprinting);
          }
          dog.place(dog.x, dog.y);
        } else {
          holdTime = 0;
          if (!jumping) {
            if (dog.name !== idlePose) dog.pose(idlePose);
            dog.rm('walking running');
          }
        }

        // Handle parabolic jump animation
        if (jumping) {
          jumpT += dt / 0.42;
          if (jumpT >= 1) {
            jumping = false;
            dog.y = jumpToY;
            dog.pose(onPlatform && !puppy ? 'toyoka-adult-lie' : idlePose);
            dog.place(dog.x, dog.y);
            if (onPlatform && onPlatform.onLand) onPlatform.onLand(dog, ctx);
          } else {
            const base = jumpFromY + (jumpToY - jumpFromY) * jumpT;
            const arc = Math.sin(jumpT * Math.PI) * 78;
            dog.y = base - arc;
            dog.place(dog.x, dog.y);
          }
        }

        // Smooth camera follow (drives 2.5D parallax via --cam-x!)
        const desiredCam = G.clampX(dog.x - G.viewW() * 0.5);
        G.cam.x += (desiredCam - G.cam.x) * Math.min(1, dt * 7.5);
        G.applyCam(0);

        // Optional companion (Valera) follows Toyoka playfully!
        if (companion && companion.el.isConnected) {
          const gap = dog.x - companion.x;
          if (Math.abs(gap) > 135) {
            const cdir = Math.sign(gap);
            companion.flip(cdir < 0);
            companion.x += cdir * Math.min(265, Math.abs(gap) * 1.4) * dt;
            companion.place(companion.x, G.GROUND);
            companion.add('walking');
          } else {
            companion.rm('walking');
          }
        }

        // Update nearest hotspot button & marker highlights
        const near = nearestSpot();
        markers.forEach((m, id) => m.classList.toggle('near', !!near && near.id === id));
        if (near) {
          useBtn.classList.remove('muted');
          useLabel.textContent = near.label;
        } else {
          useBtn.classList.add('muted');
          useLabel.textContent = 'Подойди ближе';
        }
      }

      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
  });
}

Object.assign(G, { eyes, glow, cctvClock, waitTap, speedLines, burst, emote, fadeOut, fadeIn, iris, timecard, CLOCK, manga, cloud, rope, carryIn, handIn, bigTitle, roam, LAYOUTS });
})();
