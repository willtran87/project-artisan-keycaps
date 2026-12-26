// A keyboard you can turn: the angle it is at, the pictures of it, and hands on it.
//
// `spinner` is what every one of them shares. `turnable` is the one at the meetup, which
// lies flat, as it is drawn everywhere else, until somebody drags it or presses "Turn it". It
// goes all the way over, because what is underneath is worth seeing too:
//
//   const turner = turnable(flat, { board, caps, oncap });      flat is on the page, or will be
//   flat.after(turner.canvas, turner.keys);
//
// The ones on the keyset pages are in pickup.js, and those in your collection in turntables.js. The workers in pool.js draw the pictures: the first
// does the keys and the others the artisans, all seen from the same side.

import { drawFacets, drawHalved } from '../render/facets.js';
import { ABOVE, BELOW, CAP, KEY, PITCH, addCap, frameOf, outline, seat, solidBoard } from '../render/solidboard.js';
import { enlarge } from './frame.js';
import { SCULPTS, shapeOf } from '../caps/sculpts.js';
import { viewOf } from '../caps/sizes.js';
import { still } from './motion.js';
import { first, home } from '../render/pool.js';
import { thock, wake } from '../sound/sound.js';
import { playOf } from '../gear/switches/switches.js';
import { nearestKey, reachOf } from './reach.js';

const { PI, abs, floor, max, min, random, round } = Math;

export const VIEW = { yaw: 0.5, elevation: 0.72 };     // where a button turns it to
export const UNDERNEATH = { yaw: PI + 0.3, elevation: -1.05 };     // and where another one turns it over to, with its back edge away from you
export const TIP = 0.85;                               // how far it tips up when you pick it up
const REST = 110;                                      // ms without moving before the artisans are drawn in full
const SLOW = 36;                                       // ms for a picture, before artisans on the move are drawn at half size
const PATIENCE = 160;                                  // ms the first picture waits for artisans whose shapes are still being worked out
const DRAG = 5;                                        // a press that moves less than this is not a drag
const HANG = 12;                                       // stage pixels it may stand out under the flat one

/** What a stock key sounds like. */
export const tap = (k) => { wake(); thock({ pitch: 0.92 + random() * 0.16, deep: k.w > 2 ? 0.9 : k.w > 1 ? 0.35 : 0, gain: k.w > 2 ? 1.2 : 0.9 }); };
/** And on a switch from switches.js, if you know which is in it. */
export const tapOn = (s) => s && ((k) => { wake(); for (const hit of playOf(s, k.w)) thock(hit); });

// --- what the workers are asked ------------------------------------------------------------

let boards = 0;
/** Get the first worker to load what it needs, which takes it longer than any picture. */
export const wakeWorker = () => { first({ kind: 'load' }); };
/** `size` is that of a picture of a 1u artisan. A wide one is drawn to the same scale, so its picture is bigger. */
const askCap = (job) => home({ kind: 'cap', ...job, size: roomFor(job.sculpt, job.size) });
const roomFor = (shape, size) => round((size * viewOf(SCULPTS[shape].half ?? 1)) / 1.58);

// --- what they share ----------------------------------------------------------------------

/** The angle nearest to `yaw` that looks the same as `to`. */
const nearest = (yaw, to) => to + 2 * PI * round((yaw - to) / (2 * PI));

/**
 * layout  from boards.js            set, shine   as in solidboard.js
 * caps    its artisans, each { slot, uid, sculpt, colorway }
 * measure told to say, before the first picture, how many dots wide and high they are, how many stage
 *         pixels that is, and the colours of the case: { w, h, wide, tall, shell, well }
 * view    where it goes in a picture, for a pose: (solid, { yaw, elevation }, { w, h }) => as from frameOf
 * show    told true when the first picture is ready, and false when it lies flat again
 * onkey   told which stock key goes down        oncap   told the uid of an artisan somebody pressed
 * onlift  told when it is picked up             onbare  told of a press beside the keyboard
 * gap     a slot with no keycap on it at all, if there is one
 * works   its case, as in casework.js          onface  told true when its underside comes into view, and false when that goes
 * flat    false if there is no flat one that it gives way to when it lies flat
 * model   for something else than a keyboard, which is drawn right here: `build` it, to be drawn by facets.js
 */
export function spinner({ layout, set, shine, works, gap, caps = [], flat = true, model, picked, measure, view, show, onkey = tap, oncap, onlift, onbare, onface }) {
  const id = ++boards, seats = caps.map((c) => layout.keys.findIndex((k) => k.slot === c.slot));
  for (const c of caps) void c.colorway.finish;                    // some are only worked out when somebody asks, and a worker gets what is there already
  const canvas = Object.assign(document.createElement('canvas'), { className: 'turning', width: 1, height: 1, tabIndex: 0 }), small = document.createElement('canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'The keyboard, turned. The arrow keys turn it.');

  let yaw = 0, elevation = ABOVE, wanted = false, up = false, over = false;       // `up` follows `wanted` once its first picture is ready
  let busy = false, stale = false, rest = 0, moving = 0, coarse = false, late = false, pic = null, last = null, down = -1, grip = null, dragged = false;
  let whole = null, solid = null, w = 1, h = 1, line = 1;           // all of it, its shape, the size of a picture, and how wide a line on it is

  /** Measure where it goes, once that is on the page, and build it. Says whether it is there: while the flat one is hidden, as on the mat's page, there is nothing to measure. */
  function build() {
    if (solid) return true;
    const { wide, tall, shell, well, ...size } = measure(), by = enlarge(size.w, wide);
    if (!Number.isFinite(size.w * size.h)) return false;
    ({ w, h } = size);
    line = max(1, round((2 * w) / wide));
    whole = { id, layout: layout.id, set, shine, worn: [...caps.map((c) => c.slot), ...(gap === undefined ? [] : [gap])], shell, well, works };
    solid = model ? model.build() : solidBoard(layout, set, whole);
    Object.assign(small, { width: w, height: h });
    Object.assign(canvas, { width: w * by, height: h * by });
    Object.assign(canvas.style, { width: `${wide}px`, height: `${tall}px`, imageRendering: 'auto' });
    return true;
  }
  const keysAt = async (at, half) => (model ? (half ? drawHalved(solid, w, h, at, down) : drawFacets(solid, w, h, at, down)) : first({ kind: 'keys', board: whole, w, h, view: at, down }));

  // The first picture of an artisan can take seconds on a busy computer. The keyboard doesn't wait for it: it comes up with that place empty, and is drawn again once there is something to put there.
  const known = new Set(), firsts = [];
  const meet = (c, i, job) => (firsts[i] ??= askCap({ sculpt: shapeOf(c.sculpt, c.colorway), colorway: c.colorway, ...job }).then(() => { known.add(i); if (wanted && pic) draw(true); }));
  async function artOf(c, i, job) {
    if (!known.has(i)) {
      const first = meet(c, i, job);
      if (!pic) await Promise.race([first, new Promise((r) => { setTimeout(r, PATIENCE); })]);
    }
    return known.has(i) ? askCap({ sculpt: shapeOf(c.sculpt, c.colorway), colorway: c.colorway, ...job }) : null;
  }

  /** While a picture is being worked out, newer angles only mark it stale, so that it never falls behind the pointer. */
  async function draw(quick = false) {
    clearTimeout(rest);
    if (!wanted) return;
    if (busy) { stale = true; return; }
    busy = true;
    stale = false;
    const at = view(solid, { yaw, elevation }, { w, h }), began = performance.now(), size = round(CAP.view * at.scale), half = quick && coarse, pose = [yaw, elevation, size].join();
    // Artisans seen from the same side as before, and no better, don't have to be drawn again, unless there are more of them now.
    const arts = last?.pose === pose && last.met === known.size && (quick || last.full) ? last : { pose, met: pic ? known.size : -1, full: !quick, all: await Promise.all([keysAt(at, half), ...caps.map((c, i) => artOf(c, i, { size: half ? round(size / 2) : size, yaw, elevation, quick }))]) };
    const keys = arts === last ? await keysAt(at, half) : arts.all.shift();
    busy = false;
    if (!keys) { wanted = up = false; show(false); return; }        // then the flat one stays
    const took = performance.now() - began;
    if (model) {
      // One slow picture can be anything, two of them are not.
      if (half) coarse = took * 4 > SLOW * 0.7; else if (quick) { coarse = late && took > SLOW; late = took > SLOW; }
    } else if (quick && pic && known.size === caps.length && took > SLOW) coarse = true;
    last = arts;
    arts.all.forEach((art, i) => art && addCap(keys, art, seats[i], seat(solid.keys[seats[i]], at), roomFor(shapeOf(caps[i].sculpt, caps[i].colorway), size)));
    pic = Object.assign(keys, { key: PITCH * at.scale });          // and how many dots wide a key on it is
    paint();
    if (stale) draw(true); else if (quick && (caps.length || half)) rest = setTimeout(draw, REST);
  }

  /** The picked artisan has a white line round it, two screen pixels wide. It is not part of the picture that is kept. */
  function paint() {
    if (!pic || !wanted) return;
    const n = seats[caps.findIndex((c) => c.uid === picked)] ?? -1, rgba = n < 0 ? pic.rgba : pic.rgba.slice();
    if (n >= 0) outline({ ...pic, rgba }, n, line);
    small.getContext('2d').putImageData(new ImageData(rgba, w, h), 0, 0);
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
    if (!up) { up = true; show(true); }
  }

  function look(y, e) {
    if (!build()) return;
    yaw = y;
    elevation = max(BELOW, min(ABOVE, e));
    face(elevation < -0.12);
    if (!wanted) { wanted = true; onlift?.(); }
    draw(true);
  }

  /** Which way up it is. */
  function face(under) { if (under !== over) { over = under; onface?.(over); } }

  const halt = () => { cancelAnimationFrame(moving); moving = 0; };
  /** Turn it this much over `ms`. What the pointer does meanwhile is added to it. */
  function glide(dy, de, ms, then) {
    halt();
    if (still()) { look(yaw + dy, elevation + de); then?.(); return; }
    let done = 0, start = 0;
    const tick = (now) => {
      start ||= now;
      const t = min(1, (now - start) / ms), k = t * t * (3 - 2 * t);
      look(yaw + dy * (k - done), elevation + de * (k - done));
      done = k;
      if (t < 1) moving = requestAnimationFrame(tick); else { moving = 0; then?.(); }
    };
    moving = requestAnimationFrame(tick);
  }
  const turnTo = (to, ms = 520, then) => glide(nearest(yaw, to.yaw) - yaw, to.elevation - elevation, ms, then);

  /** Give way to the flat one at once. */
  function drop() {
    halt();
    clearTimeout(rest);
    if (!wanted) return;
    wanted = up = false;
    grip = null;
    down = -1;
    yaw = 0;
    elevation = ABOVE;
    face(false);
    show(false);
  }
  /** Lay it flat again, and give way to the one that lies there. */
  function land() {
    turnTo({ yaw: 0, elevation: ABOVE }, 420, async () => {
      while (busy || stale) await new Promise((r) => { setTimeout(r, 16); });
      if (!moving && !grip && elevation > ABOVE - 0.01) drop();     // unless it was picked up again
    });
  }

  // --- hands on it ---

  /** What of the picture is under the pointer: which dot, if it is in it, and which key. A finger gets the artisan it only just missed. */
  function under(e) {
    if (!up || !pic) return { q: -1, n: -1 };
    const box = canvas.getBoundingClientRect(), x = floor(((e.clientX - box.left) / box.width) * w), y = floor(((e.clientY - box.top) / box.height) * h);
    const q = x >= 0 && y >= 0 && x < w && y < h ? y * w + x : -1, n = q < 0 ? -1 : pic.who[q], worn = (id) => !!solid.keys[id]?.worn;
    const near = e.pointerType === 'touch' && !worn(n) ? nearestKey(pic, x, y, reachOf((pic.key * box.width) / w, true) * (w / box.width), worn) : -1;
    return { q, n: near < 0 ? n : near };
  }
  function press(n) {
    if (n === down) return;
    down = n;
    if (n >= 0) onkey?.(layout.keys[n]);
    draw(true);
  }

  /**
   * Let people take hold of it by this element, but not by `except`, which is a button in it. `wide` is how far a drag
   * goes that turns it half round. With `sideways`, a finger that moves up or down is scrolling the page instead.
   */
  function grab(el, { except, wide, sideways }) {
    el.addEventListener('pointerdown', (e) => {
      if (e.button || except?.contains(e.target)) return;
      const { q, n } = under(e), worn = n >= 0 && solid.keys[n].worn;
      dragged = false;
      grip = { x: e.clientX, y: e.clientY, id: e.pointerId, cap: worn ? n : -1, bare: up && (q < 0 || pic.rgba[q * 4 + 3] < 255), since: performance.now() };
      if (n >= 0 && !worn) press(n);
    });
    el.addEventListener('pointermove', (e) => {
      if (!grip || e.pointerId !== grip.id) return;
      const dx = e.clientX - grip.x, dy = e.clientY - grip.y;
      if (!dragged) {
        if (abs(dx) + abs(dy) < DRAG || (sideways && !wanted && e.pointerType === 'touch' && abs(dy) >= abs(dx))) return;
        dragged = true;
        el.setPointerCapture(e.pointerId);
        press(-1);
        // Picked up, it tips towards you so that you see its sides.
        if (wanted) halt(); else glide(0, TIP - ABOVE, 380);
      }
      const k = 3.4 / wide();
      look(yaw - dx * k, elevation + dy * k * 1.3);
      Object.assign(grip, { x: e.clientX, y: e.clientY });
    });
    for (const end of ['pointerup', 'pointercancel']) el.addEventListener(end, (e) => {
      if (!grip || e.pointerId !== grip.id) return;
      const { cap, bare, since } = grip;
      grip = null;
      if (down >= 0) setTimeout(() => { if (!grip) press(-1); }, max(0, 110 - (performance.now() - since)));
      if (flat && dragged && !moving && elevation > 1.42 && abs(yaw - nearest(yaw, 0)) < 0.2) land();
      else if (dragged || end === 'pointercancel') return;
      else if (seats.includes(cap)) oncap?.(caps[seats.indexOf(cap)].uid);
      else if (bare) onbare?.();
    });
    // Letting go over something after a drag doesn't press it.
    el.addEventListener('click', (e) => { if (!dragged) return; dragged = false; if (!except?.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  }

  /** Turn it over, or the right way up again. */
  const flip = () => turnTo(over ? VIEW : UNDERNEATH, 900);

  /** The arrow keys turn it. Says whether it used the key. */
  function steer(e) {
    const go = { ArrowLeft: [0.2, 0], ArrowRight: [-0.2, 0], ArrowUp: [0, -0.14], ArrowDown: [0, 0.14] }[e.key];
    if (!go || !wanted) return false;
    halt();
    look(yaw + go[0], elevation + go[1]);
    return true;
  }

  /** The first picture takes longest, because the shapes have to be worked out. This gets them ready before it is asked for. */
  let ready = false;
  function prepare() {
    if (ready || !build()) return;
    ready = true;
    const at = view(solid, { yaw, elevation }, { w, h }), size = round(CAP.view * at.scale);
    keysAt(at);
    caps.forEach((c, i) => meet(c, i, { size, yaw, elevation, quick: true }));
  }

  /** Let go of it without anything happening, because a second finger came down. */
  const letgo = () => { grip = null; press(-1); };
  /** Press a key for a moment. */
  const poke = (n) => { press(n); setTimeout(() => { if (!grip) press(-1); }, 110); };

  return { canvas, look, turnTo, flip, land, drop, grab, steer, prepare, letgo, poke, /** Draw it again as it is. */ again() { if (wanted) draw(true); }, /** Draw the line round this artisan. */ pick(uid) { picked = uid; paint(); },
    /** Is it up, or on its way? */ get up() { return wanted; }, /** Does somebody have hold of it? */ get held() { return !!grip; } };
}

// --- the one at the meetup ----------------------------------------------------------------

/** What the computed colour behind an element is, in hex. */
export const colourOf = (el) => hexOf(getComputedStyle(el).backgroundColor);
const hexOf = (rgb) => `#${(rgb.match(/[\d.]+/g) ?? [58, 51, 64]).slice(0, 3).map((v) => round(v).toString(16).padStart(2, '0')).join('')}`;

/**
 * flat    the keyboard as it lies, a case with a plate in it, which is hidden while the solid one is up
 * board   { layout, set, shine, works }: its layout from boards.js, and the rest as in solidboard.js
 * room    how wide the solid one may be, and `head` how far it may stand out above the flat one
 * caps, onkey, oncap, onlift, onface   as for a spinner
 */
export function turnable(flat, { board, room, head, onlift, onface, ...how }) {
  const { layout } = board, held = flat.parentElement, keys = Object.assign(document.createElement('div'), { className: 'turn-keys' });
  const button = (id) => { const b = Object.assign(document.createElement('button'), { type: 'button', className: 'key mini turn-key' }); b.append(document.createElement('span')); b.dataset.key = id; keys.append(b); return b; };
  const over = button('closer-over'), key = button('closer-turn'), say = (b, words, title) => { b.firstChild.textContent = words; b.title = title; };
  const label = (up) => say(key, up ? 'From above' : 'Turn it', up ? 'Lay it flat again' : 'Or drag the keyboard'), side = (under) => say(over, under ? 'Right way up' : 'Flip it over', under ? 'See the keys again' : 'See what\'s underneath');
  label(false);
  side(false);
  let foot = 0;                                        // how far up the middle of the flat one is
  const turner = spinner({ ...how, layout, set: board.set, shine: board.shine, works: board.works,
    measure() {
      const plate = flat.querySelector('.plate'), dot = plate.offsetWidth / layout.w / KEY, tall = flat.offsetHeight + head + HANG;
      foot = (HANG + flat.offsetHeight - plate.offsetTop - plate.offsetHeight / 2) / dot;
      turner.canvas.style.bottom = `${-HANG}px`;
      return { w: round(room / dot), h: round(tall / dot), wide: room, tall, shell: colourOf(flat), well: colourOf(plate) };
    },
    view: (solid, pose, size) => frameOf(solid, pose, { ...size, foot }),
    show(on) {
      const focused = document.activeElement === turner.canvas;
      if (on) held.dataset.up = ''; else { delete held.dataset.up; label(false); }
      if (!on && focused) key.focus({ preventScroll: true });
    },
    onlift() { label(true); onlift?.(); },
    onface(under) { side(under); onface?.(under); } });

  turner.grab(held, { except: keys, wide: () => held.getBoundingClientRect().width });
  key.addEventListener('click', () => { if (turner.up) turner.land(); else turner.turnTo(VIEW); });
  over.addEventListener('click', () => turner.flip());
  const prepare = () => { if (turner.canvas.isConnected) turner.prepare(); };
  held.addEventListener('pointerenter', prepare);
  keys.addEventListener('focusin', prepare);
  setTimeout(prepare, 700);
  return { canvas: turner.canvas, keys, pick: turner.pick, steer: (e) => (e.target === turner.canvas || keys.contains(e.target)) && turner.steer(e) };
}
