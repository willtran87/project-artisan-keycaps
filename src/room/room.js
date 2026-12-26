// The player's room: a diorama that acts out what happens on the page. The page
// says what is going on through `setRoom` and `react`; everything here is
// decoration, so the game plays the same if it fails to load.

import { colours, drawLive, fairyLights, findLive, lightAt, paintClock, paintPlanes, paintSky, unpack } from './room-paint.js';
import { keysOf, letterKey } from '../ui/pixels.js';
import { drawCap } from '../render/render.js';
import { deskKeys } from '../gear/keysets/setart.js';
import { calm } from '../ui/motion.js';
import { enlarge } from '../ui/frame.js';
import { pixelsOf } from '../ui/legend.js';
import { MOVES, TICK as BEAT, effects, lasts, pastime, poseAt, sequence } from './moves.js';
import { EFFECTS, zed } from './room-fx.js';
import { stirUp } from './room-life.js';
import { dressed, layersOf, readLook } from './looks.js';
import { atDesk, unzip } from './wardrobe.js';
import { asset } from '../assets.js';

const LOOK = 'grail-season-look';                      // from the game's first name, like the other saves
const { min, max, floor, round, sin } = Math;
const RESTING = 'typeA', STILL = { until: Infinity, move: {} };      // the pose the room is drawn with, and doing nothing

let canvas, ctx, view, R = null, beat = null;   // it is drawn on `ctx`, then enlarged onto `view`
let wanted = null;                                    // what the page last asked for
let look = savedLook();
let time = null;                                      // the time of day shown, which drifts towards the one asked for
let act = STILL, held = RESTING;                      // what the player is doing, and the pose they are in
const turns = {}, since = {};                         // how often each move has been made, and when each effect began
let raised = null;                                    // where the keycap over the player's head is
let life = null;                                      // the cat, the weather and so on, once they have loaded
let paint = { key: '' };                              // the room, coloured for one keyset, look and time of day

function savedLook() {
  try { return readLook(localStorage.getItem(LOOK)); } catch { return readLook(null); }
}

/** A small canvas that is drawn on, then read back as an image. */
function page(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { c, g: c.getContext('2d', { willReadFrequently: true }), w, h };
}
const read = (p) => p.g.getImageData(0, 0, p.w, p.h);
const screen = page(76, 44), chat = page(26, 42);

// --- colouring ---------------------------------------------------------------------------

function repaint() {
  life?.week(wanted.kit);
  const keys = wanted.keys, key = `${life?.weather}/${wanted.kit.name}/${JSON.stringify(look)}/${time.toFixed(3)}/${wanted.clock ?? ''}/${keys ? keys.set.id : ''}`;
  if (paint.key === key) return;
  const light = life ? life.light(lightAt(time)) : lightAt(time), palette = colours(wanted.kit, dressed(look)), n = R.w * R.h * 4;
  if (keys) Object.assign(palette, { alpha: keys.alpha.face }, deskKeys(keys.set, R.mats));      // the keyboard on the desk wears your set
  const sky = new ImageData(40, 44), clock = new ImageData(19, 19);
  paintSky(sky, time);
  paintClock(clock, wanted.clock ?? 5 + time * 8);
  paint = { key, light, palette, sky, clock, fairy: fairyLights(wanted.kit, time), room: paint.room ?? new Uint8ClampedArray(n), poses: {} };
  paintPlanes(R.room, R.mats, palette, light, paint.room);
}

/** One pose, coloured the first time it is needed. It holds only the pixels that differ from the room. */
function pose(name) {
  const p = R.sprites[name];
  if (!p || paint.poses[name]) return paint.poses[name];
  const out = new Uint8ClampedArray(p.w * p.h * 4);
  paintPlanes(p, R.mats, paint.palette, paint.light, out);
  p.live ??= findLive(p, R.mats);
  if (!p.on) { p.on = []; for (let k = 0; k < p.mat.length; k++) if (p.mat[k]) p.on.push(k); }
  return (paint.poses[name] = { p, out, from: new Uint32Array(out.buffer) });
}

function stick(drawn, pages, t, into) {
  if (!drawn) return;                                  // the pose the room is drawn with, or still on its way
  const { p, out, from } = drawn, to = new Uint32Array(into.buffer), corner = p.y * R.w + p.x;
  drawLive(p, p.live, pages, t, out);
  for (const k of p.on) to[corner + floor(k / p.w) * R.w + (k % p.w)] = from[k];
}

// --- what is on the monitors ---------------------------------------------------------------

const caps = new Map();                               // small pictures of caps, by size and by what they look like
function small(cap, size) {
  const id = `${size}/${cap.look}`;
  if (!caps.has(id)) {
    const c = document.createElement('canvas');
    caps.set(id, { c, ready: false });
    // A shape from an earlier visit may be put right later on. Then the monitor has to be drawn again.
    drawCap(c, cap.sculpt, cap.colorway, { size, drawn: () => { shown = []; } }).then((ok) => { caps.get(id).ready = ok; if (ok) poke(); else caps.delete(id); });
  }
  const { c, ready } = caps.get(id);
  return ready && c;
}

const TICK = [[0, 2], [1, 3], [2, 4], [3, 3], [4, 2], [5, 1], [6, 0]];

/** The site on the page, as it looks from across the room. It is only drawn when it isn't what was there before. */
function drawScreen(t) {
  const todo = listScreen(t);
  // Twice, because browsers mix the edges of a picture a little differently the first time that they draw it.
  same = shown.length === todo.length && todo.every((v, i) => v === shown[i]) ? same + 1 : 0;
  if (same > 1) return screen.last;
  const { g } = screen;
  shown = todo;
  for (let i = 0; i < todo.length; i += 5) {
    const [what, x, y, a, b] = todo.slice(i, i + 5);
    if (typeof what === 'string') { g.fillStyle = what; g.fillRect(x, y, a, b); } else { g.globalAlpha = a; g.drawImage(what, x, y); g.globalAlpha = 1; }
  }
  return (screen.last = read(screen));
}
let shown = [], same = 0;                             // what is on it, and for how many drawings it has been

/** What to draw on it: five things for each box (its colour, place and size) or picture (what, where and how solid). */
function listScreen(t) {
  const { w, h } = screen, { kit, site, cap, keyset, state } = wanted, typing = act.asked && /^(type|windup|press)/.test(held), todo = [];
  const box = (c, x, y, a, b) => { todo.push(c, round(x), round(y), a, b); }, picture = (art, x, y, solid) => { todo.push(art, x, y, solid, 0); };
  const say = (c, text, x, y) => { for (const [i, j] of pixelsOf(text).dots) todo.push(c, x + i, y + j, 1, 1); };
  if (site === 'title') {
    // Between seasons the monitor shows the game's own name over the week's sunburst.
    if (!rays.length) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) rays.push((Math.atan2(y - 24, x - 38) / Math.PI) * 9);
    // Boxes as long as they can be, because there are thousands of pixels.
    for (let y = 0; y < h; y++) for (let x = 0, from = 0; x < w; x++) {
      const light = floor(rays[y * w + x] + t * 0.4) % 2 === 0;
      if (x + 1 < w && (floor(rays[y * w + x + 1] + t * 0.4) % 2 === 0) === light) continue;
      box(kit.mat[light ? 1 : 0], from, y, x + 1 - from, 1);
      from = x + 1;
    }
    for (const [text, y] of [['RESIN', 10], ['LYFE', 24]]) {
      const x = round((w - pixelsOf(text).width) / 2);
      say(kit.mod, text, x + 1, y + 1);
      say('#ffffff', text, x, y);
    }
    return todo;
  }
  const bar = { capfeed: kit.mod, clacker: '#4b4f9c', thockboard: '#37725a', luckydip: kit.accent, inbox: kit.panel, swapmeet: '#a94830', setlist: '#7d3f74', mechmarket: '#c2410c', discord: '#4650b8', gear: '#5b6470' }[site] ?? kit.mod;
  box('#fffaf3', 0, 0, w, h);
  box(bar, 0, 0, w, 8);
  box('#ffffff', 3, 3, 14, 2);
  for (let i = 0; i < 3; i++) box('#ffffff88', w - 24 + i * 8, 3, 5, 2);
  if (['swapmeet', 'mechmarket', 'discord'].includes(site)) {
    // Three photos in a row, like any classifieds page.
    (wanted.listings ?? []).slice(0, 3).forEach((c, i) => {
      const x = 4 + i * 24, art = c.sculpt && small(c, 20);
      box('#ffffff', x, 12, 21, 23);
      box(c.sold ? '#8b8790' : kit.mat[0], x + 1, 13, 19, 18);
      if (art) picture(art, x, 12, c.sold ? 0.4 : 1);
      if (c.keys) ['mod', 'alpha', 'alpha', 'alpha', 'alpha', 'accent'].forEach((part, n) => box(c.keys[part].face, x + 3 + (n % 3) * 5, 17 + floor(n / 3) * 6, 4, 5));
      box('#4a4155', x, 37, 14, 2);
      box(c.sold ? '#43a861' : kit.accent, x, 40, 9, 3);
    });
    if (!wanted.listings?.length) { box('#a79fae', 18, 22, 40, 2); box('#a79fae', 24, 27, 28, 2); }
    return todo;
  }
  if (site === 'thockboard' && !cap && !keyset) {
    // A thread: a face and a few lines for each post, and the reply being typed.
    for (let i = 0; i < 3; i++) {
      const y = 12 + i * 11;
      box([kit.accent, kit.mod, kit.mat[0]][i], 4, y, 6, 6);
      if (i === 2 && !state && !typing) { box('#d9d2cc', 13, y, 40, 7); if (t % 1 < 0.5) box('#2b2034', 15, y + 1, 1, 5); continue; }
      const long = i === 2 && typing ? floor(((performance.now() - act.from) / 1400) * 50) : 50 - i * 9;
      box('#8f8698', 13, y, min(56, long), 2);
      box('#c9c1cc', 13, y + 4, min(44, long * 0.7), 2);
    }
    if (state) box(state === 'good' ? '#43a861' : '#d8564f', 62, 34, 9, 6);
    return todo;
  }
  // A listing, or a letter: the cap on a coloured square, with details beside it.
  box(state === 'lost' ? '#8b8790' : kit.mat[0], 4, 11, 30, 30);
  const art = cap && small(cap, 30);
  if (state === 'sealed' || (!cap && site === 'luckydip')) say('#ffffff', '?', 16, 21);
  else if (art) picture(art, 4, 11, state === 'lost' ? 0.45 : 1);
  if (keyset) [['mod', 0, 13], ['alpha', 0, 0], ['alpha', 13, 0], ['accent', 13, 13]].forEach(([part, x, y]) => { box('#2b2034', 6 + x, 13 + y, 13, 13); box(keyset[part].face, 7 + x, 14 + y, 11, 9); box(keyset[part].ink, 9 + x, 16 + y, 4, 3); });
  if (site === 'inbox' && !cap && !keyset) { box('#fffaf3', 4, 11, 30, 30); say('#8f8698', ':(', 12, 21); }
  box('#4a4155', 38, 13, 30, 3);
  box('#a79fae', 38, 18, 24, 2);
  box('#a79fae', 38, 22, 28, 2);
  const label = { won: '#43a861', entered: '#43a861', lost: '#8b8790' }[state] ?? kit.accent;
  box(label, 38, 30, 30, 10);
  if (state === 'entered' || state === 'won') for (const [i, j] of TICK) box('#ffffff', 50 + i, 32 + j, 1, 2);
  else { box('#ffffff', 43, 34, typing ? min(20, floor((performance.now() - act.from) / 60)) : 20, 2); }
  // The pointer drifts about, and goes to the button to click it.
  const [px, py] = typing ? [56, 36] : [44 + sin(t * 0.7) * 20, 24 + sin(t * 1.1) * 10];
  for (let i = 0; i < 5; i++) { box('#2b2034', px, py + i, i + 1, 1); if (i < 4 && i) box('#ffffff', px + 1, py + i, max(0, i - 1), 1); }
  return todo;
}
const rays = [];                                      // how far round the middle each pixel is, for the sunburst

const talk = Array.from({ length: 40 }, (_, i) => [2 + (i * 7) % 5, 5 + (i * 11) % 13, (i * 5) % 6]);

/** The chat that never stops, on the other monitor. It lights up when something is on. */
function drawChat(t) {
  const { g, w, h } = chat, shift = t * 3, says = `${floor(-shift)}/${wanted.ping ? wanted.kit.accent : ''}`;      // it goes up by whole pixels
  if (chat.says === says) return chat.last;
  chat.says = says;
  g.fillStyle = '#2d2b48';
  g.fillRect(0, 0, w, h);
  for (let i = floor(shift / 6); i * 6 - shift < h; i++) {
    const [name, text, tone] = talk[i % talk.length], y = floor(i * 6 - shift);
    if (wanted.ping && i % 9 === 4) { g.fillStyle = wanted.kit.accent; g.fillRect(0, y - 1, w, 6); }
    g.fillStyle = ['#ff8fa8', '#ffd166', '#7fe0a8', '#7fc8ff', '#c9a4ff', '#ffb38a'][tone];
    g.fillRect(2, y, 3, 3);
    g.fillRect(7, y, name, 1);
    g.fillStyle = '#c5c2dd';
    g.fillRect(7, y + 2, text, 1);
  }
  return (chat.last = read(chat));
}

// --- the scene ---------------------------------------------------------------------------------

/** Start a move. Those that come in several versions take turns. */
function begin(name, sign, asked) {
  const all = [MOVES[name]].flat(), move = all[(turns[name] = (turns[name] ?? floor(Math.random() * all.length)) + 1) % all.length];
  const list = sequence(move, held), from = performance.now();
  act = { name, move, list, sign, asked, from, until: from + lasts(list) };
}

/** Which pose the player holds now. Left alone, they find something to do. */
function posture() {
  const now = performance.now();
  if (now >= act.until) { if (act.move.then) begin(act.move.then, null, true); else act = STILL; }
  if (calm()) { if (!act.asked) act = STILL; return act.move.still ?? 'idle'; }
  if (act === STILL) begin(pastime({ time, title: wanted.site === 'title', caps: wanted.caps.length, ping: wanted.ping, worried: wanted.worried, away: life && !life.asleep }, act.name ?? before), null, false);
  before = act.name;
  return poseAt(act.list, now - act.from) ?? held;
}
let before = null;                                    // the last thing they did

function draw() {
  const t = performance.now() / 1000;
  // On the title screen a whole day goes by every minute or so.
  const goal = wanted.time === 'cycle' ? (calm() ? 0.4 : 0.5 - 0.5 * Math.cos(t / 9)) : wanted.time;
  time = time === null || calm() || Math.abs(goal - time) < 0.01 ? goal : time + (goal - time) * 0.21;
  if (wanted.time === 'cycle') time = round(time * 100) / 100;          // colouring the room takes a while, so not on every frame
  repaint();
  held = posture();
  const now = performance.now(), still = calm(), around = life?.beat(now, { time, still, busy: act.name === 'cat', stroked: /^cat[AB]$/.test(held) });
  const pages = { screen: drawScreen(t), chat: drawChat(still ? 0 : t), sky: paint.sky, clock: paint.clock, fairy: paint.fairy };
  if (life) Object.assign(pages, { sky: life.sky(paint.sky, now, time, still), clock: life.clock(wanted.clock ?? 5 + time * 8, now, still), fairy: life.fairy(paint.fairy, now) });
  const image = (R.image ??= new ImageData(R.w, R.h)), out = image.data;
  out.set(paint.room);
  drawLive(R.room, (R.live ??= findLive(R.room, R.mats)), pages, calm() ? 0 : t, out);
  for (const name of [...(around?.under ?? []), held, ...(around?.over ?? [])]) stick(pose(name), pages, still ? 0 : t, out);
  if (!life && !still && t % 6 < 0.7) stick(pose('tail'), pages, t, out);
  ctx.putImageData(image, 0, 0);

  shine();
  // Your best caps, on the shelf over the desk.
  const dim = max(0, (time - 0.3) * 0.75);
  wanted.caps.slice(0, R.shelf.length).forEach((cap, i) => {
    const art = small(cap, 25), [x, y] = R.shelf[i];
    if (!art) return;
    ctx.drawImage(art, x - 12, y - 22);
    if (dim) { ctx.save(); ctx.filter = 'brightness(0)'; ctx.globalAlpha = dim; ctx.drawImage(art, x - 12, y - 22); ctx.restore(); }
  });
  const at = R.sprites[held] ?? R, mug = at.mug ?? R.mug;       // where the head, the hands and so on are in this pose
  if (!calm()) {
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.45 + i / 3) % 1;
      ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - p)})`;
      ctx.fillRect(round(mug[0] - 1 + sin(t * 2 + i * 2 + p * 5) * 2), round(mug[1] - 3 - p * 13), 2, 2);
    }
  }
  // The cat is asleep.
  if (!calm() && (!life || life.asleep)) for (let i = 0; i < 2; i++) {
    const p = (t * 0.22 + i * 0.5) % 1;
    if (p < 0.86) zed(ctx, R.cat[0] + 3 + p * 9 + sin(p * 9) * 1.5, R.cat[1] - 7 - p * 17, p < 0.45 ? 3 : 4, time > 0.5 ? '#ffffff' : '#fff6ea');
  }
  if (!calm()) {
    const on = effects(act.move, held);
    for (const name in since) if (!on.includes(name)) delete since[name];
    for (const name of on) EFFECTS[name](ctx, { t, age: t - (since[name] ??= t), at, kit: wanted.kit, cat: R.cat, shelf: R.shelf.slice(0, wanted.caps.length), sign: act.sign });
  }
  if (life && !still) life.air(ctx, now, time);
  // A keycap over the player's head says how it went.
  if (act.sign) {
    const age = performance.now() - act.from, hop = calm() ? 0 : max(0, 1 - age / 260) * 14 - (age > 260 ? round(sin(age / 160)) : 0);
    const cap = letterKey(act.sign, keysOf(wanted.kit)[/slump|despair|grump/.test(act.name) ? 'mod' : 'accent']);
    raised = raised && !calm() ? raised.map((v, i) => v + (at.head[i] - v) * 0.6) : at.head;         // it follows the head, a little behind
    ctx.drawImage(cap, round(raised[0]) - 8, round(raised[1] - 18 + hop));
  } else raised = null;
}

/** The monitor and the lamp glow after dark. Rings of flat light, so that it still looks drawn. */
function shine() {
  const night = max(0, min(1, (time - 0.25) * 1.8));
  if (!night) return;
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  for (const [[x, y], reach, colour] of [[R.glare, 78, '159,214,255'], [R.bulb, 52, '255,205,130']]) {
    for (let i = 4; i > 0; i--) {
      ctx.fillStyle = `rgba(${colour},${0.16 * night})`;
      ctx.beginPath();
      ctx.arc(x, y, (reach * i) / 4, 0, 7);
      ctx.fill();
    }
  }
  ctx.restore();
  ctx.globalCompositeOperation = 'destination-in';      // nothing shines outside the walls
  ctx.drawImage((R.shape ??= outline()), 0, 0);
  ctx.globalCompositeOperation = 'source-over';
}

/** The room's silhouette. */
function outline() {
  const c = document.createElement('canvas'), image = new ImageData(R.w, R.h);
  c.width = R.w;
  c.height = R.h;
  for (let k = 0; k < R.w * R.h; k++) image.data[k * 4 + 3] = R.room.mat[k] ? 255 : 0;
  c.getContext('2d').putImageData(image, 0, 0);
  return c;
}

/** Put the drawing on the page, enlarged by a whole number so that its pixels stay even. */
function show() {
  const by = enlarge(R.w, canvas.clientWidth);
  if (canvas.width !== R.w * by) { canvas.width = R.w * by; canvas.height = R.h * by; }
  view.imageSmoothingEnabled = false;
  view.clearRect(0, 0, canvas.width, canvas.height);
  view.drawImage(ctx.canvas, 0, 0, canvas.width, canvas.height);
}

/** Draw soon, and keep going for as long as there is something to see. */
function poke() {
  clearTimeout(beat);                                  // with reduced motion the next drawing may be seconds away
  beat = setTimeout(step, 0);
}
function step() {
  beat = null;
  if (!R || !wanted || !canvas.offsetParent) return;
  draw();
  show();
  // With reduced motion the picture only changes when something happens.
  if (!calm()) beat = setTimeout(step, BEAT);
  else if (act.until < Infinity) beat = setTimeout(step, max(BEAT, act.until - performance.now() + 20));
}

// --- what the page can ask for -------------------------------------------------------------------

/** `mayLift()` says whether the keyboard on the desk can be picked up now, and `lift()` does it. */
export async function openRoom(el, { mayLift = () => false, lift } = {}) {
  canvas = el;
  const onIt = (e) => mayLift() && onKeyboard(spot(e));
  canvas.addEventListener('click', (e) => { if (onIt(e)) lift(); else if (!calm()) life?.poke(...spot(e)); });
  canvas.addEventListener('pointermove', (e) => { canvas.style.cursor = onIt(e) || (!calm() && life?.at(...spot(e))) ? 'pointer' : ''; });
  view = canvas.getContext('2d');
  ctx = document.createElement('canvas').getContext('2d');
  document.addEventListener('visibilitychange', poke);
  try {
    const [room, you, rest] = ['room.bin', 'you.bin', 'life.bin'].map((name) => fetch(asset(name)).then((file) => { if (!file.ok) throw new Error(`${name}: ${file.status}`); return file; }));
    for (const later of [you, rest]) later.catch(() => {});             // looked at below
    R = unpack(await (await room).arrayBuffer());
    ctx.canvas.width = R.w;
    ctx.canvas.height = R.h;
    poke();
    await Promise.all([settleIn(you), wakeUp(rest)]);
  } catch (e) {
    console.warn('The room could not be loaded, so only the page beside it shows.', e);
    canvas.closest('.room').classList.add('bare');
  }
}

let packed = null;                                    // the player's poses as they came, with headphones on
let poses = null;                                     // and as they are now, once they are here

/** The player's poses come packed, in a file of their own. Until they are here, the player sits still. */
async function settleIn(you) {
  try {
    packed = await (await you).arrayBuffer();
    await putOn();
  } catch (e) { console.warn('The player will not move.', e); }
}

/** What the player has on that is a layer of its own, and not only a colour. */
const layers = () => layersOf(look, true).join();
/** Draw the player with what they have on now. */
async function putOn() {
  const on = layers(), now = await atDesk(unpack(await unzip(new Blob([packed]).stream())).sprites, R, look);
  if (on !== layers()) return;                         // they have changed their mind since
  life?.tidy(Object.values(now));
  for (const name in poses) delete R.sprites[name];
  Object.assign(R.sprites, (poses = now));
  paint.poses = {};
  poke();
}

/** So does everything else that moves. Until it is here, the cat sleeps where it is painted. */
async function wakeUp(rest) {
  try {
    life = stirUp(R, await unzip((await rest).body));
    if (poses) life.tidy(Object.values(poses));
    R.live = R.shape = null;
    paint.key = '';                                    // the room itself has changed
    poke();
  } catch (e) { console.warn('Only the player will move.', e); }
}

/** Is the pointer on the keyboard on the desk? The keys are too small to have to hit exactly. */
let keyboard = null;
function onKeyboard([x, y]) {
  if (!R || /^board/.test(held)) return false;         // they have it in their hands
  if (!keyboard) {
    const { mat, w } = R.room, on = [];
    mat.forEach((m, k) => { if (/^(alpha|mod|accent)(:|$)/.test(R.mats[m] ?? '')) on.push([k % w, floor(k / w)]); });
    const xs = on.map((p) => p[0]), ys = on.map((p) => p[1]), low = (v) => v.reduce((a, b) => min(a, b), Infinity), high = (v) => v.reduce((a, b) => max(a, b), -1);
    keyboard = [low(xs) - 2, low(ys) - 2, high(xs) + 3, high(ys) + 3];
  }
  return x >= keyboard[0] && y >= keyboard[1] && x < keyboard[2] && y < keyboard[3];
}

/** Which pixel of the drawing the pointer is on. */
function spot(e) {
  if (!R) return [-1, -1];
  const box = canvas.getBoundingClientRect();
  return [((e.clientX - box.left) / box.width) * R.w, ((e.clientY - box.top) / box.height) * R.h];
}

/**
 * kit    this week's keyset          time   0 for late afternoon to 1 for the small hours, or 'cycle'
 * clock  the hour on the wall, if it should not follow `time`
 * keys   the colours of the set on your keyboard      keyset   those of a set on the monitor
 * site   what is on the monitor, with its `cap` and `state` (entered, won, lost, sealed, good, bad)
 * listings  caps on the swapmeet page. A cap is { sculpt, colorway, look }, and `look` tells it apart from any other
 * caps   for the shelf, best first   ping   is something on in the chat?
 * worried  does the player owe anybody money?
 */
export function setRoom(next) {
  const moved = wanted && (wanted.kit !== next.kit || wanted.clock !== next.clock);
  if (moved && next.time !== 'cycle' && wanted.time !== 'cycle') time = next.time;                        // a new week or a new day does not run backwards
  wanted = next;
  poke();
}

/** Act something out: one of MOVES in moves.js. `sign` is a letter to hold up; `wait` puts it off, unless something else happens first. */
export function react(name, sign = null, wait = 0) {
  const go = () => { begin(MOVES[name] ? name : 'look', sign, true); life?.notice(name); poke(); };
  clearTimeout(waiting);
  if (wait) waiting = setTimeout(go, wait); else go();
}
let waiting = null;

/** How the player looks, for when they are out. `wear` is what they have chosen (see looks.js). */
export const playerLook = () => dressed(look);

export function changeLook(next) {
  const was = layers();
  look = next;
  try { localStorage.setItem(LOOK, JSON.stringify(look)); } catch { /* private window */ }
  if (was !== layers() && packed) putOn().catch((e) => console.warn('The player could not change.', e));
  poke();
}
