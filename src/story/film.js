// The opening film: the camera, the clock, and what is around the picture. What happens
// in it is in film-shots.js, its music is in film-score.js, and tools/film.mjs baked its
// sets. play.js decides when to show it.

import { BEAT, tape } from './film-score.js';
import { LENGTH, SHOTS } from './film-shots.js';
import { BAYER, openReel, paintCap, paintSet } from './film-paint.js';
import { colours, drawLive, fairyLights, findLive, lightAt, paintClock, paintPlanes, paintSky, unpack } from '../room/room-paint.js';
import { dampen, paintWeather, stirUp } from '../room/room-life.js';
import { place } from '../ui/frame.js';
import { speaker, strike, thock, volume, wake } from '../sound/sound.js';
import { still } from '../ui/motion.js';
import { dressed, readLook } from '../room/looks.js';
import { atDesk, wearing } from '../room/wardrobe.js';
import { asset } from '../assets.js';

const LOOK = 'grail-season-look';
const VIEWS = { wide: { w: 480, h: 216, by: 3 }, tall: { w: 216, h: 300, by: 2 } };     // the picture in art pixels, and how many stage pixels cover one
const { min, max, ceil, floor, round, hypot } = Math, TICK = 1 / 12;
// Little pictures that are read back to be painted on to something. On the graphics card that would hold up everything else.
const READ = new Set(['page', 'stage', 'cap/tiny', 'cap/stagecap']);
const LATER = Symbol('later');                         // thrown when the time for getting ready is up
const rgba = (hex) => (255 << 24 | parseInt(hex.slice(5, 7), 16) << 16 | parseInt(hex.slice(3, 5), 16) << 8 | parseInt(hex.slice(1, 3), 16)) >>> 0;

/** It plays every time the game is opened. With animation off, or with ?play, it never starts by itself. */
export const due = () => !still() && !new URLSearchParams(location.search).has('play');

// --- loading -------------------------------------------------------------------------------------

let reels = null, filmed = null;                       // what the film is made of, and the look it was made with
/** A baked file, unzipped if it is zipped. */
const file = async (name) => {
  const r = await fetch(asset(name));
  if (!r.ok) throw new Error(`${name}: ${r.status}`);
  const raw = await r.arrayBuffer(), [a, b] = new Uint8Array(raw, 0, 2);
  return a === 0x1f && b === 0x8b ? new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : raw;
};
const savedLook = () => { let kept = null; try { kept = localStorage.getItem(LOOK); } catch { /* the usual one, then */ } return readLook(kept); };
/** The film's own sets and people, and the room and the player from the rest of the game. */
export function load() {
  const look = savedLook();
  if (JSON.stringify(look) !== JSON.stringify(filmed)) reels = null;
  filmed = look;
  return (reels ??= gather(look).catch((e) => { reels = null; throw e; }));
}
const gather = (look) => Promise.all([...['film.bin', 'room.bin', 'you.bin', 'filmfolk.bin'].map(file), file('life.bin').catch(() => null)]).then(async ([film, room, you, crowd, life]) => {
  const R = unpack(room), poses = await atDesk(unpack(you).sprites, R, look);
  // The cat, its tree and the vacuum are added to the room, just as room.js does it. Without them the cat sleeps where it is painted.
  if (life) stirUp(R, life).tidy(Object.values(poses));
  Object.assign(R.sprites, poses);
  return { reel: openReel(film), R, crowd: unpack(crowd), look };
});

// --- the camera ------------------------------------------------------------------------------------

const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

/**
 * What a shot draws with. A plate is a small canvas of art, and `show` puts it in the
 * picture. Plates are kept until the shot is over, so what does not change is drawn once.
 */
export { rgba };
export class Camera {
  constructor({ reel, R, crowd, look }, { kit, shape = 'wide', px, fromGate = false }) {
    Object.assign(this, { reel, R, crowd, kit, look, fromGate, ...VIEWS[shape], wide: shape === 'wide', px, bags: new Map(), always: new Map(), t: 0, until: 0 });
    this.c = sheet(round(this.w * px), round(this.h * px));
    this.g = this.picture = this.c.getContext('2d', { alpha: false });
    this.nowhere = sheet(1, 1).getContext('2d');
  }

  /** A canvas that is drawn on once. If its drawing is put off, so is the canvas. */
  plate(id, w, h, draw) {
    let p = this.plates.get(id);
    if (!p) {
      const c = sheet(w, h);
      p = { c, g: c.getContext('2d', { willReadFrequently: READ.has(id) }), w, h, made: 0, sharp: null };
      draw?.(p.g, w, h);
      p.made++;
      this.plates.set(id, p);
      if (draw) this.enough();
    }
    return p;
  }
  /** One that is drawn again 12 times a second, or whenever `key` changes. */
  moving(id, w, h, draw, key = floor(this.t / TICK + 0.001)) {
    const p = this.plate(id, w, h);
    if (p.key !== key) { p.g.clearRect(0, 0, w, h); draw(p.g, w, h); p.key = key; p.made++; this.enough(); }
    return p;
  }
  /** Something worked out once. */
  once(id, make) {
    if (!this.kept.has(id)) { this.kept.set(id, make()); this.enough(); }
    return this.kept.get(id);
  }
  /** Colour a plate pixel by pixel. `shade` is given x and y, and returns a colour from `rgba` or 0 for nothing. */
  pixels(id, w, h, shade, key) {
    return this.moving(id, w, h, (g) => {
      const image = (this.images ??= new Map()).get(`${w}/${h}`) ?? g.createImageData(w, h), to = new Uint32Array(image.data.buffer);
      this.images.set(`${w}/${h}`, image);
      for (let y = 0, k = 0; y < h; y++) for (let x = 0; x < w; x++, k++) to[k] = shade(x, y);
      g.putImageData(image, 0, 0);
    }, key);
  }

  // --- getting ready ---
  // Each shot keeps its plates in a bag of its own. While one shot is on, the time left over
  // goes into the bags of the next ones, so that a cut does not have to wait for its art.

  use(shot) {
    let bag = this.bags.get(shot.id);
    if (!bag) this.bags.set(shot.id, bag = { plates: new Map(), kept: new Map(), done: 0 });
    this.plates = bag.plates;
    this.kept = bag.kept;
    return bag;
  }
  enough() { if (this.until && performance.now() > this.until) throw LATER; }
  /** Spend up to `ms` on what comes after the current shot. Returns whether all of it is ready. */
  prepare(ms, shot = this.shot) {
    const from = SHOTS.indexOf(shot), now = this.t;
    this.until = performance.now() + ms;
    this.g = this.nowhere;
    let ready = true;
    try {
      for (const next of SHOTS.slice(from + 1, from + 4)) {
        const bag = this.use(next), times = next.warm ?? [0];
        while (bag.done < times.length) { this.t = times[bag.done] * BEAT; next.draw(this, this.t); bag.done++; }
      }
    } catch (e) { if (e !== LATER) throw e; ready = false; }
    this.until = 0;
    this.g = this.picture;
    this.t = now;
    if (this.shot) this.use(this.shot);
    return ready;
  }

  /**
   * A set, with the frames in `use` laid over it. `key` says when it has to be painted again.
   * With `how.see`, only that part of it is painted: what a camera sees, from `sees`. Sets with
   * a different `how.as` are kept side by side, for a light that goes on and off.
   */
  set(id, use, lights, how = {}, key = '') { return this.paint(id, use, lights, how, key, false); }
  /** Only what stands in front of a cap that has just been drawn. */
  front(id, use, lights, how, key) { return this.paint(id, use, lights, how, key, true); }
  paint(id, use, lights, how, key, near) {
    const name = this.reel.sets[id] ? id : 'esc', set = this.reel.sets[name], frames = Object.keys(use).map((f) => (f === name ? set.first : set.frames[f])), size = how.alone ? frames[0] : set;
    return this.moving(`${id}/${near}/${how.as ?? ''}`, size.w, size.h, (g, w, h) => {
      const image = this.once(`${id}/${near}/image`, () => g.createImageData(w, h)), out = image.data, all = new Uint32Array(out.buffer);
      all.fill(0);
      for (const f of frames) {
        if (near && f !== set.first) for (let y = 0, k = 0; y < f.h; y++) for (let x = 0; x < f.w; x++, k++) if (f.mat[k]) all[(f.y + y) * w + f.x + x] = 0;
        paintSet(how.alone ? { ...f, x: 0, y: 0 } : f, lights, out, { ...how, near, into: w });
      }
      g.putImageData(image, 0, 0);
    }, `${key}/${how.see ?? ''}`);
  }
  /** The part of a set that a camera sees, and a little round it so that it need not be painted again at every move. */
  sees({ cx, cy, zoom }, x = 0, y = 0, size = 1) {
    const a = this.w / 2 / zoom, b = this.h / 2 / zoom, to = (v) => ceil((v / size + 6) / 32) * 32, from = (v) => floor((v / size - 6) / 32) * 32;
    return [from(cx - a - x), from(cy - b - y), to(cx + a - x), to(cy + b - y)];
  }

  /** One view of a cap. */
  cap(id, cap, view, how) {
    return this.moving(`cap/${id}`, cap.size, cap.size, (g, w) => {
      const image = this.once(`cap/${id}/image`, () => g.createImageData(w, w));
      paintCap(cap, view, image.data, how);
      g.putImageData(image, 0, 0);
    });
  }

  /** The player's room, with them in it. `page` draws what is on the monitor, and `pets` are the frames of the cat and the vacuum. */
  room({ kit, time, clock, pose, t, page, weather = 'clear', pets = [] }) {
    const { R, look } = this, n = R.w * R.h * 4, key = `${kit.name}/${time}/${clock}/${weather}`;
    const paint = this.once(`room/${key}`, () => {
      const p = { light: dampen(lightAt(time), weather), palette: colours(kit, dressed(look)), sky: new ImageData(40, 44), clock: new ImageData(19, 19), fairy: fairyLights(kit, time), still: new Uint8ClampedArray(n), sprites: {} };
      paintSky(p.sky, time);
      paintClock(p.clock, clock);
      paintPlanes(R.room, R.mats, p.palette, p.light, p.still);
      return p;
    });
    const live = this.once('room/live', () => findLive(R.room, R.mats)), glass = this.once('room/glass', () => new ImageData(40, 44)), chat = this.once('room/chat', () => { const c = new ImageData(26, 42); for (let k = 0; k < c.width * c.height; k++) { const x = k % 26, y = floor(k / 26), on = y % 6 < 3 && x > 1 && x < 5, line = x > 6 && x < 12 + ((y * 7) % 11) && y % 6 !== 5 && y % 2 === 0; c.data.set(on ? [255, 143, 168, 255] : line ? [197, 194, 221, 255] : [45, 43, 72, 255], k * 4); } return c; });
    return this.moving('room', R.w, R.h, (g) => {
      const screen = this.moving('page', 76, 44, page), image = this.once('room/image', () => g.createImageData(R.w, R.h)), out = image.data, to = new Uint32Array(out.buffer);
      out.set(paint.still);
      const pages = { screen: screen.g.getImageData(0, 0, 76, 44), chat, sky: paintWeather(paint.sky, glass, { t, time, weather }) ?? glass, clock: paint.clock, fairy: paint.fairy };
      drawLive(R.room, live, pages, t, out);
      for (const name of [pose, ...pets]) {
        const p = R.sprites[name];
        if (!p) continue;                               // typeA is the pose the room was baked with, headphones and all
        const mine = (paint.sprites[name] ??= (() => { const o = new Uint8ClampedArray(p.w * p.h * 4); paintPlanes(p, R.mats, paint.palette, paint.light, o); return { o, live: findLive(p, R.mats) }; })());
        drawLive(p, mine.live, pages, t, mine.o);
        const from = new Uint32Array(mine.o.buffer);
        for (let k = 0; k < p.w * p.h; k++) if (p.mat[k]) to[(p.y + floor(k / p.w)) * R.w + p.x + (k % p.w)] = from[k];
      }
      g.putImageData(image, 0, 0);
    });
  }

  /** A plate all in one colour, so that only its shape is left. */
  outline(id, of, colour) {
    return this.plate(`outline/${id}`, of.w, of.h, (g, w, h) => { g.drawImage(of.c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = colour; g.fillRect(0, 0, w, h); });
  }

  /** Somebody at the meetup, down to their shoes: { id, look }. `left` and `top` are where the plate goes in the picture they were baked in, which is the same for everyone. */
  person({ id, look }, mood, shade) {
    const C = this.crowd, p = this.once(`who/${id}/${mood}`, () => wearing(C, C.sprites[mood] ? mood : 'watch', look.wear));
    const plate = this.plate(`who/${id}/${mood}/${shade}`, p.w, p.h, (g, w, h) => {
      const image = g.createImageData(w, h), light = lightAt(0).map((l, i) => (i === 2 ? l : { ...l, power: l.power * shade }));
      paintPlanes(p, C.mats, colours(this.kit, look), light, image.data);
      drawLive(p, findLive(p, C.mats), { screen: null, chat: null, sky: null, clock: null, fairy: fairyLights(this.kit, 0) }, 0, image.data);
      g.putImageData(image, 0, 0);
    });
    return Object.assign(plate, { left: p.x, top: p.y });
  }

  /** Keep a camera from looking past the edges of a plate. */
  within(p, cam) {
    const a = this.w / 2 / cam.zoom, b = this.h / 2 / cam.zoom, zoom = max(cam.zoom, this.w / p.w, this.h / p.h);
    return zoom > cam.zoom ? this.within(p, { ...cam, zoom: zoom + 1e-6 }) : { ...cam, cx: min(p.w - a, max(a, cam.cx)), cy: min(p.h - b, max(b, cam.cy)) };
  }

  /**
   * Put a plate in the picture.
   * cx, cy, zoom   where the camera is, in the plate's own pixels or the shot's
   * x, y           where the plate is. With `mid` that is its middle, and without a camera it is measured from the middle of the picture
   * size           how big it is before the camera zooms       turn   how far it leans
   * corner         a size for things fixed to the picture       alpha, blend, dark (only its shape)
   */
  show(p, { cx, cy, zoom = 1, x = 0, y = 0, size = 1, turn = 0, alpha = 1, blend, mid = false, corner, dark = false } = {}) {
    if (alpha <= 0.004) return;
    const { g, px } = this, loose = cx === undefined, scale = zoom * size * (corner ?? 1) * px;
    // Loose plates fill the picture unless they say where they are.
    const left = loose ? (mid ? this.w / 2 + x - (p.w * scale) / px / 2 : x) : this.w / 2 + (x - cx) * zoom - (mid ? (p.w * size * zoom) / 2 : 0), top = loose ? (mid ? this.h / 2 + y - (p.h * scale) / px / 2 : y) : this.h / 2 + (y - cy) * zoom - (mid ? (p.h * size * zoom) / 2 : 0);
    const X = left * px, Y = top * px, W = p.w * scale, H = p.h * scale;
    if (!turn && (X > this.c.width || Y > this.c.height || X + W < 0 || Y + H < 0)) return;
    // Pixels at an uneven scale come out uneven, so enlarge by a whole number first and shrink that.
    const by = scale >= 5 || p.w * p.h < 4 ? 1 : min(4, max(1, ceil(scale - 0.02)));
    let from = p.c;
    if (by > 1 || dark) {
      if (!p.sharp || p.sharp.by !== by || p.sharp.made !== p.made || p.sharp.dark !== dark) {
        const c = p.sharp?.by === by ? p.sharp.c : sheet(p.w * by, p.h * by), s = c.getContext('2d');
        s.globalCompositeOperation = 'copy';
        s.imageSmoothingEnabled = false;
        s.drawImage(p.c, 0, 0, c.width, c.height);
        if (dark) { s.globalCompositeOperation = 'source-in'; s.fillStyle = '#000000'; s.fillRect(0, 0, c.width, c.height); }
        p.sharp = { c, by, made: p.made, dark };
      }
      from = p.sharp.c;
    }
    if (this.until) { this.enough(); return; }
    g.save();
    g.globalAlpha = min(1, alpha);
    if (blend) g.globalCompositeOperation = blend;
    g.imageSmoothingEnabled = by > 1;
    if (turn) { g.translate(X + W / 2, Y + H / 2); g.rotate(turn); g.drawImage(from, -W / 2, -H / 2, W, H); } else g.drawImage(from, X, Y, W, H);
    g.restore();
  }

  /** Cover the picture with a colour, one pixel at a time. */
  fade(level, colour = '#000000') {
    const step = round(min(1, max(0, level)) * 16);
    if (!step || this.until) return;
    const { g, px } = this;
    if (step === 16) { g.fillStyle = colour; g.fillRect(0, 0, this.c.width, this.c.height); return; }
    const name = `fade/${step}/${colour}`, tile = this.always.get(name) ?? (() => { const c = sheet(4, 4), s = c.getContext('2d'); s.fillStyle = colour; for (let i = 0; i < 16; i++) if (BAYER[i] + 0.5 < step / 16) s.fillRect(i % 4, floor(i / 4), 1, 1); const made = g.createPattern(c, 'repeat'); this.always.set(name, made); return made; })();
    g.save();
    g.imageSmoothingEnabled = false;
    g.scale(px, px);
    g.fillStyle = tile;
    g.fillRect(0, 0, this.w, this.h);
    g.restore();
  }

  /** Draw the film as it is `at` seconds in. */
  draw(at) {
    const beat = at / BEAT, shot = SHOTS.find((s) => beat < s.to) ?? SHOTS.at(-1);
    if (this.shot !== shot) { const i = SHOTS.indexOf(shot); this.shot = shot; for (const id of this.bags.keys()) if (!SHOTS.slice(i, i + 4).some((s) => s.id === id)) this.bags.delete(id); }
    this.use(shot);
    this.t = at - shot.from * BEAT;
    this.g.fillStyle = '#000000';
    this.g.fillRect(0, 0, this.c.width, this.c.height);
    shot.draw(this, this.t);
    this.edge();
  }

  /** The corners of the picture are darker, as through a lens. */
  edge() {
    let p = this.always.get('edge');
    if (!p) {
      const c = sheet(this.w, this.h), s = c.getContext('2d'), image = s.createImageData(this.w, this.h);
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        const v = max(0, hypot((x / this.w - 0.5) * 1.75, (y / this.h - 0.5) * 1.6) - 0.62) * 1.5 + BAYER[(y & 3) * 4 + (x & 3)] * 0.3;
        image.data.set([8, 4, 18, v > 0.42 ? 120 : v > 0.16 ? 60 : 0], (y * this.w + x) * 4);
      }
      s.putImageData(image, 0, 0);
      this.always.set('edge', p = { c, w: this.w, h: this.h, made: 1, sharp: null });
    }
    this.show(p, {});
  }
}

// --- showing it --------------------------------------------------------------------------------------

/**
 * Put the film over the page. `h`, `key` and `wide` are play.js's building blocks, `kit` is
 * the week's keyset, and `onend` is called when it is over or skipped. `leave(change)` may
 * put something between the last picture and that. With `gate` it waits for a key press first, because a browser will not make a sound until there has been one.
 */
export function openFilm({ h, key, kit, gate = false, onend, leave = (change) => change() }) {
  const canvas = h('canvas', { class: 'film-picture', role: 'img', 'aria-label': 'A keycap is cast by hand and thousands want it. You lose nine raffles in a row, win one, put it on Esc and take it to a meetup. Then there is another one.' }), stage = h('div', { class: 'film-stage' }, canvas);
  const el = h('section', { class: 'film', role: 'dialog', tabindex: '-1', 'aria-modal': 'true', 'aria-label': 'Opening film' }, stage);
  const music = tape(strike);
  let camera = null, reel = null, t = 0, before = 0, playing = false, over = false;

  /**
   * Fit the picture to the window. A camera is made for one size, so a new size needs a new one.
   * There is no small print in the film, so a phone on its side gets the wide picture, unlike the game.
   */
  function fit() {
    const dpr = devicePixelRatio || 1, { shape, scale, left, top } = place(innerWidth, innerHeight, dpr, 0), px = min(5, VIEWS[shape].by * scale * dpr);
    stage.style.transform = `translate(${left}px, ${top}px) scale(${scale})`;
    el.dataset.shape = shape;
    if (!reel || (camera && camera.wide === (shape === 'wide') && camera.px === px)) return;
    camera = new Camera(reel, { kit, shape, px, fromGate: gate });
    canvas.width = camera.c.width;
    canvas.height = camera.c.height;
    paint();
  }
  function paint() {
    if (!camera) return;
    camera.draw(t);
    canvas.getContext('2d', { alpha: false }).drawImage(camera.c, 0, 0);
  }

  function step(now) {
    if (over) return;
    const dt = min(0.25, max(0, (now - before) / 1000));
    before = now;
    if (playing) {
      t += dt;
      const s = speaker();
      if (s?.ctx.state === 'running') t = music.follow(s, t); else music.lose();
      if (volume()) music.ahead(t);
      if (t >= LENGTH) { end(); return; }
      paint();
      camera.prepare(5);
    }
    requestAnimationFrame(step);
  }

  function start() {
    if (playing || over || !reel) return;
    playing = true;
    el.classList.remove('waiting');
    paint();
    const gateEl = stage.querySelector('.film-gate');
    if (gateEl) {
      if (still()) gateEl.remove();
      else { gateEl.classList.add('leaving'); setTimeout(() => gateEl.remove(), 800); }
    }
    el.focus({ preventScroll: true });          // Tab goes on to Skip
    before = performance.now();
    requestAnimationFrame(step);
  }
  function end() {
    if (over) return;
    over = true;
    music.stop(t >= LENGTH ? 0.9 : 0.6);
    removeEventListener('keydown', keys, { capture: true });
    removeEventListener('resize', resized);
    document.removeEventListener('visibilitychange', away);
    leave(() => { document.body.classList.remove('filming'); el.remove(); onend?.(); });
  }

  const skip = key('Skip', end, { id: 'skip-film', mini: true, title: 'Or press Esc' });
  /** Keys are for the film while it is on. Any of them starts it, and Esc ends it. */
  function keys(e) {
    if (e.altKey || e.ctrlKey || e.metaKey || ['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'F5', 'F11', 'F12'].includes(e.key)) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') { e.preventDefault(); end(); return; }
    const pressing = ['Enter', ' '].includes(e.key) && !!e.target.closest?.('.film button');
    if (!playing && !pressing) { e.preventDefault(); if (!e.repeat) { wake(); thock({ deep: 1 }); begin(); } } else if (!pressing) e.preventDefault();
  }
  const resized = () => requestAnimationFrame(fit);
  // Nobody misses anything by looking away.
  const away = () => { const s = speaker(); if (document.hidden) { if (playing) s?.ctx.suspend(); } else { if (playing) s?.ctx.resume(); before = performance.now(); } };

  let asked = !gate;
  function begin() {
    if (asked) return;
    asked = true;
    el.querySelector('[data-key="film-go"]')?.setAttribute('aria-pressed', 'true');
    start();
  }

  stage.append(skip);
  // Only the button starts it on click; Skip stays on top.
  if (gate) {
    const coarse = matchMedia('(pointer: coarse)').matches;
    el.classList.add('waiting');
    skip.before(h('div', { class: 'film-gate' },
      h('div', { class: 'film-poster-wrap', 'aria-hidden': 'true' },
        h('img', { class: 'film-poster', src: asset('bench-still.png'), alt: '' })),
      key(coarse ? 'Tap to start' : 'Press any key', () => { wake(); begin(); }, { id: 'film-go', accent: true })));
  }
  document.body.classList.add('filming');
  document.body.append(el);
  addEventListener('keydown', keys, { capture: true });
  addEventListener('resize', resized);
  document.addEventListener('visibilitychange', away);
  fit();
  el.focus({ preventScroll: true });
  if (volume()) music.ahead(0);
  load().then((r) => { if (over) return; reel = r; fit(); if (asked) start(); }).catch((e) => { console.warn('The film could not be loaded.', e); end(); });

  return { end, on: () => !over };
}
