// What goes on in the player's room by itself: the cat, the robot vacuum, the
// weather outside, and whatever is in the air. The drawings come from life.bin (see
// tools/life.mjs) and src/room/room.js puts them on the page. All of it is decoration.

import { hash, noise } from '../render/noise.js';
import { fairyLights, paintClock, skyline, unpack } from './room-paint.js';
import { stamp } from './room-fx.js';
import { TICK } from './moves.js';

const { min, max, abs, floor, round, sin, cos, hypot, PI } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// --- what the cat and the vacuum do ------------------------------------------------------------
//
// As in moves.js, `perchA*9` is a drawing held for nine ticks.

/** What the cat does while it stays somewhere, over and over. */
export const STAYS = {
  home: 'sleepA*12 sleepB*12 sleepA*12 sleepB*12 sleepTail*7 sleepA*6 sleepB*12 sleepA*12 sleepB*12 sleepA*12 sleepB*12',
  side: 'sideA*7 sideB*3 sideC*6 sideB*3 sideA*8 sideYou*12 sideBlink*2 sideYou*9 sideB*3 sideC*6 sideB*3 washA*3 washB*2 washA*3 washB*2 washA*3 washB*2 washA*3 washB*2 sideA*5 sideHappy*9 sideB*3 sideC*7 sideB*3',
  tree: 'perchA*7 perchB*5 perchA*4 perchC*5 perchA*8 perchUp*12 perchB*5 perchA*4 perchC*5 perchYou*11 perchBlink*2 perchYou*8 perchA*6 perchC*5',
  box: 'loafA*10 loafB*10 loafA*10 loafB*10 loafShut*3 loafA*8 loafLook*14 loafA*6 loafShut*16 loafB*8 loafShut*16 loafB*6',
};
/** Where the vacuum waits. */
export const DOCKED = 'vac0';

const range = (name, a, b) => Array.from({ length: abs(b - a) + 1 }, (_, i) => `${name}${a + (b >= a ? i : -i)}`).join(' ');
const read = (list) => list.split(' ').filter(Boolean).map((p) => { const [name, ticks] = p.split('*'); return { name, ticks: +(ticks ?? 1) }; });
/** One stretch of an event. Whoever is not mentioned carries on with what they were doing. */
const both = (cat, vac) => read(cat).map((p) => ({ cat: p.name, vac, ticks: p.ticks }));
const drive = (list, cat) => read(list).map((p) => ({ cat, vac: p.name, ticks: p.ticks }));

/** Everything that can happen: where the cat has to be, where it ends up, and the frames. `end` is the vacuum's furthest point, `boxes` where it passes the boxes. */
export const EVENTS = {
  stir: { from: 'home', to: 'home', play: () => both('wake*7 wakeUp*16 wake*3 wakeUp*12 wake*7') },
  stretch: { from: 'home', to: 'home', play: () => both('wake*5 wakeUp*9 stretch*15 homeSit*22 wakeUp*7 wake*6') },
  stroll: { from: 'home', to: 'side', play: () => both(`wake*4 wakeUp*8 stretch*11 ${range('go', 0, 11)}`) },
  retire: { from: 'side', to: 'home', play: () => both(`sideYou*8 ${range('back', 0, 11)} wakeUp*9 wake*7`) },
  climb: { from: 'home', to: 'tree', play: () => [...both(`wake*4 wakeUp*8 stretch*11 ${range('tree', 0, 3)} ready*8 up0*2 up1*2 middle*9 top0*2`), ...both('top1*2')] },
  descend: { from: 'tree', to: 'home', play: () => both(`perchYou*8 down0*2 down1*2 midway*8 floor0*2 floor1*2 ${range('untree', 0, 3)} wakeUp*9 wake*7`) },
  // A bird sits down on the other side of the glass.
  bird: { from: 'tree', to: 'tree', play: () => both('perchA*8 perchUp*9 stalkA*7 stalkB*2 stalkA*2 stalkB*2 stalkA*2 stalkB*2 stalkA*7 stalkB*2 stalkA*2 stalkB*2 stalkA*9').map((f, i, all) => ({ ...f, bird: (i + 1) / all.length })) },
  clean: { play: ({ end }) => [...drive(range('vac', 0, end)), ...drive(`vac${end}*9`), ...drive(range('vac', end, 0))] },
  // The cat is given a lift to the boxes, and later one back.
  lift: { from: 'side', to: 'box', play: ({ end, boxes }) => [
    ...drive(range('vac', 0, end)), ...both('sideB*4 sideA*7 on0*2 on1*2', `vac${end}`),
    ...both(`ride${end}*10 ${range('ride', end, boxes)} ride${boxes}*9`, null), ...both('box0*2 box1*2', `vac${boxes}`),
    ...drive(`vac${boxes}*8 ${range('vac', boxes, 0)}`, 'loafA')] },
  return: { from: 'box', to: 'side', play: ({ end, boxes }) => [
    ...drive(range('vac', 0, boxes)), ...both('loafA*6 unbox*7 ride-on0*2 ride-on1*2', `vac${boxes}`),
    ...both(`ride${boxes}*9 ${range('ride', boxes, end)} ride${end}*8`, null), ...both('off0*2 off1*2', `vac${end}`),
    ...drive(`vac${end}*8 ${range('vac', end, 0)}`, 'sideA')] },
};

/** How the cat takes being stroked, or a click. */
const PLEASED = { home: 'wakeHappy', side: 'sideHappy', tree: 'perchBlink', box: 'loafHappy' };

/** Where it is when nothing is to move. */
const SETTLED = { home: 'sleepA', side: 'sideA', tree: 'perchA', box: 'loafA' };

/** What to do next, given where the cat is. `time` is 0 for the afternoon to 1 for the small hours, and `wet` is for rain or snow. */
export function pick({ where, time = 0, wet, wish, last }, random = Math.random) {
  // Somebody is having a bad time. The cat comes and sits with them.
  if (wish === 'side' && where !== 'side') return { home: 'stroll', tree: 'descend', box: 'return' }[where];
  const late = time > 0.7, likes = {
    home: { climb: late ? 1.5 : 4, stroll: 3, clean: 2, stretch: 1.5, stir: late ? 3 : 1.5 },
    side: { lift: 4, retire: late ? 4 : 2 },
    tree: { bird: time > 0.5 || wet ? 0 : 4, descend: 3, clean: 2 },
    box: { return: 1 },
  }[where];
  if (Object.keys(likes).length > 1) delete likes[last];
  let at = random() * Object.values(likes).reduce((a, b) => a + b, 0);
  for (const [name, n] of Object.entries(likes)) if ((at -= n) < 0) return name;
  return Object.keys(likes)[0];
}

// --- the weather ---------------------------------------------------------------------------------

export const WEATHERS = ['clear', 'clouds', 'rain', 'snow'];

/** Each week has weather of its own. It snows more in winter. */
export function forecast(seed, month = new Date().getMonth()) {
  const odds = [11, 0, 1].includes(month) ? [3, 2, 1.5, 3.5] : [4, 3, 3, 0.4];
  let at = seed * odds.reduce((a, b) => a + b, 0);
  return WEATHERS[max(0, odds.findIndex((n) => (at -= n) < 0))];
}

/** Less sun gets in when the sky is grey. Lights are in the order amb, key, sun, lamp, glow, as in room-paint.js. */
export function dampen(light, weather) {
  const [amb, key, sun] = { clear: [1, 1, 1], clouds: [1, 0.97, 0.5], rain: [0.94, 0.88, 0.1], snow: [1.05, 0.95, 0.3] }[weather];
  const cool = weather === 'rain' ? [0.9, 0.97, 1.08] : weather === 'snow' ? [0.96, 1, 1.05] : [1, 1, 1];
  return light.map((l, i) => ({ power: l.power * ([amb, key, sun][i] ?? 1), tint: i < 2 ? l.tint.map((v, j) => v * cool[j]) : l.tint }));
}

const FAR = [['#...#', '.#.#.', '..#..'], ['.....', '##.##', '..#..']];             // birds a long way off

/**
 * The same as `noise(at(x), up(y), z, s)` for a whole picture, and exactly as big, but much quicker: neighbours
 * share their corners. Gives a function of x and y.
 */
function noises(w, h, at, up, z, s) {
  const f = (t) => t * t * (3 - 2 * t), line = (n, go) => { const all = Array.from({ length: n }, (_, i) => go(i)); return { cell: all.map(floor), part: all.map((v) => f(v - floor(v))) }; };
  const X = line(w, at), Y = line(h, up), iz = floor(z), d1 = f(z - iz), d0 = 1 - d1, corners = new Map();
  const corner = (ix, iy) => {
    let row = corners.get(iy);
    if (!row) corners.set(iy, (row = new Map()));
    if (!row.has(ix)) row.set(ix, [0, 1, 2, 3, 4, 5, 6, 7].map((c) => hash(ix + (c & 1), iy + ((c >> 1) & 1), iz + (c >> 2), s)));
    return row.get(ix);
  };
  return (x, y) => {
    const q = corner(X.cell[x], Y.cell[y]), a1 = X.part[x], a0 = 1 - a1, b1 = Y.part[y], b0 = 1 - b1;
    return q[0] * a0 * b0 * d0 + q[1] * a1 * b0 * d0 + q[2] * a0 * b1 * d0 + q[3] * a1 * b1 * d0 + q[4] * a0 * b0 * d1 + q[5] * a1 * b0 * d1 + q[6] * a0 * b1 * d1 + q[7] * a1 * b1 * d1;
  };
}

/**
 * Put the weather, and whatever passes, over a picture of the sky from `paintSky`.
 * With `still` nothing moves.
 */
export function paintWeather(base, out, { t, time, weather, still }) {
  const { width: w, height: h } = base, to = out.data, night = clamp((time - 0.45) * 2.5, 0, 1), day = 1 - night;
  if (still) t = 40;
  const put = (x, y, c, a = 1) => {                      // c[0] and so on, because taking it apart costs more than all the rest
    x = floor(x); y = floor(y);
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const k = (y * w + x) * 4;
    to[k] += (c[0] - to[k]) * a; to[k + 1] += (c[1] - to[k + 1]) * a; to[k + 2] += (c[2] - to[k + 2]) * a;
  };
  const roofs = Array.from({ length: w }, (_, x) => skyline(x, h)), open = (x, y) => y <= (roofs[floor(x)] ?? skyline(floor(x), h));          // is this sky, and not a building?
  const wet = weather === 'rain' || weather === 'snow', grey = weather === 'rain' ? [92, 100, 132] : [168, 176, 200];
  to.set(base.data);

  // Clouds, in flat steps so that they look drawn.
  const cover = { clear: 0.66, clouds: 0.46, rain: 0.3, snow: 0.36 }[weather], white = [255, 247, 240].map((v) => v * (0.34 + 0.66 * day));
  const walls = grey.map((v) => v * (0.3 + 0.5 * day)), haze = grey.map((v) => v * (0.3 + 0.7 * day)), cloud = wet ? grey.map((v) => v * (0.42 + 0.72 * day)) : white;
  const thick = noises(w, h, (x) => x * 0.11 - t * 0.09, (y) => y * 0.24, t * 0.02, 5);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!open(x, y)) { if (wet) put(x, y, walls, weather === 'snow' ? 0.22 : 0.3); continue; }
    if (wet) put(x, y, haze, 0.62);
    const n = thick(x, y) - y * 0.003;
    if (n > cover) put(x, y, cloud, n > cover + 0.09 ? 0.8 : 0.5);
  }
  // Some of the windows opposite go on and off.
  if (night > 0.3) for (let y = 1; y < h; y += 3) for (let x = 1; x < w; x += 2) {
    if (open(x, y - 1) || hash(x, y, 9, 9) > 0.3) continue;
    const lit = hash(x, y, floor(t / 9 + hash(x, y, 4, 4) * 9), 6) < 0.45, k = ((y - 1) * w + x) * 4;
    put(x, y, lit ? [255, 214, 130] : [to[k], to[k + 1], to[k + 2]]);
  }
  if (!still) {
    // Birds by day, a plane after dark, and once in a while a falling star.
    if (day > 0.5 && !wet) for (let i = 0; i < 3; i++) {
      const x = ((t * 5.5 + i * 5) % 150) - 12, y = 9 + i * 2.5 + sin(t * 0.7 + i) * 2;
      FAR[floor(t * 5 + i) % 2].forEach((row, j) => [...row].forEach((c, k) => { if (c === '#' && open(x + k, y + j)) put(x + k, y + j, [62, 54, 84], 0.9); }));
    }
    if (night > 0.6) {
      const x = w + 10 - ((t * 2.2) % 120), y = 7 + x * 0.05;
      if (open(x, y)) { put(x, y, t % 1 < 0.5 ? [255, 90, 90] : [150, 150, 180]); put(x + 2, y, [235, 238, 255], 0.8); }
      const p = (t % 23) / 0.6;
      if (p < 1 && !wet && weather === 'clear') for (let i = 0; i < 6; i++) { const a = 6 + p * 24 - i, b = 3 + p * 9 - i * 0.4; if (open(a, b)) put(a, b, [255, 255, 255], 1 - i / 6); }
    }
    // A train goes by along the bottom.
    const at = (t % 31) * 24 - 70, rail = h - 5;
    for (let x = 0; x < w; x++) {
      put(x, rail + 2, [44, 38, 66], 0.85);
      if (x % 9 === 4) { put(x, rail + 3, [44, 38, 66], 0.85); put(x, rail + 4, [44, 38, 66], 0.85); }
      const car = x - at;
      if (car < 0 || car > 62 || car % 21 > 19) continue;
      for (let y = -2; y < 2; y++) put(x, rail + y, y === -2 ? [214, 220, 235].map((v) => v * (0.5 + 0.5 * day)) : [226, 92, 92].map((v) => v * (0.55 + 0.45 * day)));
      if (floor(car % 21) % 4 !== 0) put(x, rail - 1, night > 0.2 ? [255, 226, 150] : [70, 84, 120]);
    }
  }
  if (weather === 'snow') {
    for (let x = 0; x < w; x++) put(x, floor(skyline(x, h)) + 1, [244, 247, 255].map((v) => v * (0.6 + 0.4 * day)));
    for (let i = 0; i < 46; i++) {
      const near = i % 3 === 0, y = (hash(i, 1, 0, 8) * h + t * (near ? 9 : 5.5)) % h, x = (hash(i, 2, 0, 8) * w + sin(t * 0.8 + i) * 2.4 + t * 1.2) % w;
      put(x, y, [255, 255, 255], near ? 0.95 : 0.65);
      if (near) put(x + 1, y, [255, 255, 255], 0.6);
    }
    // It gathers on the ledge.
    for (let x = 0; x < w; x++) for (let y = 0; y < 2 + hash(floor(x / 3), 7, 0, 2) * 2; y++) put(x, h - 1 - y, [240, 245, 255].map((v) => v * (0.62 + 0.38 * day)));
  }
  if (weather === 'rain') {
    for (let i = 0; i < 40; i++) {
      const y = (hash(i, 1, 0, 8) * h + t * 46) % (h + 6) - 3, x = (((hash(i, 2, 0, 8) * w - t * 7.4) % w) + w) % w;
      for (let j = 0; j < 5; j++) put(x - j * 0.2, y + j, [222, 234, 255], 0.4 + j * 0.13);
    }
    // Drops run down the glass, stopping on the way.
    for (let i = 0; i < 9; i++) {
      const p = (t * 0.11 + hash(i, 3, 0, 8)) % 1, x = hash(i, floor(t * 0.11 + hash(i, 3, 0, 8)), 4, 8) * w, y = (p + sin(p * 26) * 0.03) * h;
      put(x, y, [232, 240, 255], 0.9); put(x, y - 1, [214, 226, 250], 0.55); put(x, y - 2, [214, 226, 250], 0.3);
    }
  }
  return out;
}

// --- in the air -----------------------------------------------------------------------------------------

/** Dust in the sunbeam. It runs down from the window, about as steeply as the light does. */
function dust(ctx, t, time) {
  const strong = clamp(1 - time * 2.4, 0, 1);
  for (let i = 0; i < 16 && strong; i++) {
    const p = (hash(i, 1, 0, 3) + t * 0.012 * (1 + hash(i, 2, 0, 3))) % 1, side = (hash(i, 3, 0, 3) - 0.5) * 52 + sin(t * 0.5 + i * 2) * 4;
    const x = 78 + p * 92 - side * 0.35, y = 92 + p * 66 + side, a = strong * sin(p * PI) * (0.45 + 0.4 * sin(t * 1.3 + i * 1.7));
    if (a > 0.08) { ctx.fillStyle = `rgba(255,246,214,${a.toFixed(2)})`; ctx.fillRect(round(x), round(y), 1, 1); }
  }
}

const BIRD = {
  fly: [['bb....bb', '.bb..bb.', '..bbbb..', '...oo...'], ['........', '..bbbb..', '.bboobb.', 'bb....bb']],
  sit: ['.bb....', 'kib....', '.bbbb..', '.oobbb.', '.ooo.bb', '..o....'],
};
const PLUMAGE = { b: '#d8464c', o: '#ffdeba', i: '#2b2034', k: '#ffc450' };

/** A bird on the bar across the window, seen through the glass. `p` runs from 0 to 1: it flies in, looks about, and is off again. */
function bird(ctx, t, p, glazed) {
  const come = clamp(1 - p / 0.12, 0, 1), go = clamp((p - 0.88) / 0.12, 0, 1), flying = come || go, turned = !flying && floor(p * 13) % 3 === 1, bob = !flying && floor(t * 2.5) % 4 === 0;
  const x = round(55 + come * 14 - go * 12), y = round(65 - (come + go) * 15), art = flying ? BIRD.fly[floor(t * 9) % 2] : BIRD.sit;
  art.forEach((row, j) => [...row].forEach((c, k) => {
    const i = x + (turned ? row.length - 1 - k : k), v = y + j - (bob && j < 2 ? 0 : -1);
    if (c !== '.' && glazed(i, v)) { ctx.fillStyle = PLUMAGE[c]; ctx.fillRect(i, v, 1, 1); }
  }));
}

/** A moth that comes to the lamp at night, now and then. */
function moth(ctx, t, time, [x, y]) {
  if (time < 0.6 || t % 47 > 30) return;
  const p = t % 47, away = max(0, 1 - p / 3, (p - 27) / 3), r = 13 + sin(t * 0.9) * 5 + away * 60, a = t * 2.6 + sin(t * 1.7) * 1.4;
  const i = round(x + cos(a) * r), j = round(y - 6 + sin(a * 1.3) * r * 0.55 - away * 20), up = floor(t * 12) % 2;
  if (j < 24) return;
  ctx.fillStyle = '#f6ead0';
  ctx.fillRect(i - 2, j - up, 2, 2);
  ctx.fillRect(i + 1, j - up, 2, 2);
  ctx.fillStyle = '#8a745c';
  ctx.fillRect(i, j - 1, 1, 3);
}

// --- all of it together ---------------------------------------------------------------------------------------

const RESTLESS = [10000, 26000];                      // how long the cat stays put between two things, in milliseconds
const PARTY = 3400, GLOOM = 3800;

/** Which of a list's drawings is up after so many milliseconds, starting over at the end. */
function around(list, ms) {
  const all = read(list);
  let left = (ms / TICK) % all.reduce((sum, p) => sum + p.ticks, 0);
  return all.find((p) => (left -= p.ticks) < 0).name;
}

/**
 * Bring the room to life. `R` is the unpacked room, which gets the cat's tree and
 * the vacuum's dock, and loses the cat that is painted into it.
 */
export function stirUp(R, packed, random = Math.random) {
  const L = unpack(packed), was = R.room.mat.slice(), route = { end: L.route - 1, boxes: L.boxes };
  const { bare } = L.sprites;
  for (let k = 0; k < bare.w * bare.h; k++) if (bare.mat[k]) {
    const q = (bare.y + floor(k / bare.w)) * R.w + bare.x + (k % bare.w);
    for (const plane of L.planes) R.room[plane][q] = bare[plane][k];
  }
  delete L.sprites.bare;
  const sky = R.mats.indexOf('sky');
  Object.assign(R.sprites, L.sprites);

  const salt = random() * 1000 | 0, wait = () => performance.now() + RESTLESS[0] + random() * (RESTLESS[1] - RESTLESS[0]);
  let where = 'home', settled = 0, event = null, next = performance.now() + 5000, wish = null, last = null;
  let weather = 'clear', kit = null, festive = null, party = 0, gloom = 0, pleased = 0, swung = 0, hour = null;
  let drawn = { cat: 'sleepA', vac: DOCKED }, shows = '';           // `shows` is what the clock says
  const glass = new ImageData(40, 44), face = new ImageData(19, 19);

  function start(name, now) {
    const { play, from, to } = EVENTS[name], frames = play(route);
    event = { name, frames, to: to ?? where, from: now, until: now + frames.reduce((sum, f) => sum + f.ticks, 0) * TICK, moves: !!from };
    last = name;
  }
  function finish(now) {
    if (event.to !== where || event.moves) settled = now;
    if (event.name === 'climb' || event.name === 'descend') swung = now;
    where = event.to;
    if (wish === where) wish = null;
    event = null;
    next = wish ? now + 400 : wait();
  }

  return {
    get weather() { return weather; },
    get where() { return event ? null : where; },
    /** Is the cat asleep in its place, where the player can stroke it? */
    get asleep() { return where === 'home' && (!event || event.name === 'clean') && !pleased; },

    /**
     * The player's poses come with bits of the cat, and with light on the wall behind the tree.
     * Blank what is not there any more, and what is moving.
     */
    tidy(sprites) {
      const ids = (list) => list.map((m) => R.mats.indexOf(m)), cats = ids(['cat', 'cat2', 'nose']), loose = ids(['curtain', 'leaf']);
      const yours = ['hoodie', 'hoodie2', 'skin', 'hair', 'phones', 'pads', 'jeans', 'shoe', 'hat', 'hat2', 'hat3', 'specs', 'specs2', 'beard', 'skirt', 'front', 'front2', 'bib', 'bib2', 'stool', 'blush', 'ink', 'white', 'mug', 'coffee', 'led', 'tear', 'tongue'], body = R.mats.map((m) => yours.includes(m.split(':')[0]));
      for (const p of sprites) {
        for (let k = 0; k < p.w * p.h; k++) {
          const m = p.mat[k], q = (p.y + floor(k / p.w)) * R.w + p.x + (k % p.w);
          if (m && (cats.includes(m) || (m === was[q] && loose.includes(m)) || (R.room.mat[q] !== was[q] && !body[m]))) p.mat[k] = 0;
        }
        p.on = p.live = null;                            // room.js works these out again
      }
    },

    /** Set the week's keyset, which decides the weather. */
    week(to) {
      if (kit === to) return;
      kit = to;
      festive = fairyLights(kit, 1);
      weather = forecast(hash([...kit.name].reduce((n, c) => n * 31 + c.charCodeAt(0) | 0, 7), salt, 0, 1));
    },

    /** Move on to `now`, and say what to draw behind the player and what in front. */
    beat(now, { time, still, busy, stroked }) {
      if (event && now >= event.until) finish(now);
      if (pleased && now - pleased > 2200) { pleased = 0; next = max(next, now + 3000); }
      if (still) return { under: [], over: [DOCKED, SETTLED[event?.to ?? where]] };
      if (busy) next = max(next, now + 3000);                     // the player is on their way to stroke it
      if (!event && !pleased && now >= next) start(pick({ where, time, wet: weather === 'rain' || weather === 'snow', wish, last }, random), now);

      let frame = {};
      if (event) { let left = (now - event.from) / TICK; frame = event.frames.find((f) => (left -= f.ticks) < 0) ?? {}; }
      drawn = { vac: frame.vac === undefined ? DOCKED : frame.vac, cat: frame.cat ?? (stroked || pleased ? PLEASED[where] : around(STAYS[where], now - settled)), bird: frame.bird ?? 0 };

      // The draught comes and goes, and there is more of it in bad weather.
      const t = now / 1000, wind = noise(t * 0.16, 0, 0, 12) * { clear: 1, clouds: 1.15, rain: 1.4, snow: 1.2 }[weather], wave = sin(t * 1.5) * 0.12, blow = wind + wave;
      const under = [];
      if (blow > 0.6) under.push(`gust${blow > 0.84 ? 2 : blow > 0.72 ? 1 : 0}`);
      const lean = sin(t * 1.1 + 1) * 0.5 + (wind - 0.4) * 1.6;
      if (abs(lean) > 0.24) under.push(lean < 0 ? 'sway2' : lean > 0.62 ? 'sway1' : 'sway0');
      const swing = swung && now - swung < 4200 ? cos((now - swung) / 210) * (1 - (now - swung) / 4200) : /^(middle|midway|top0)$/.test(drawn.cat) ? cos(now / 200) : 0;
      if (abs(swing) > 0.35) under.push(swing > 0 ? 'toy1' : 'toy0');
      // Whichever is nearer goes on top.
      const over = [drawn.cat, drawn.vac].filter(Boolean);
      return { under, over: /^(loaf|box|unbox|ride-on)/.test(drawn.cat) ? over.reverse() : over };
    },

    sky: (base, now, time, still) => paintWeather(base, glass, { t: now / 1000, time, weather, still }),
    light: (light) => dampen(light, weather),

    /** The clock's hands run on to a new hour, and a thin one counts the seconds. */
    clock(hours, now, still) {
      if (hour === null || still) hour = hours;
      let to = hours - hour;
      if (to < -1.5) to += 12;
      hour = abs(to) < 0.02 ? hours : hour + to * 0.16;
      const second = still ? null : floor(now / 1000) % 60, says = `${hour}/${second}/${kit.accent}`;
      if (says === shows) return face;
      shows = says;
      paintClock(face, hour);
      if (!still) {
        const a = second * (PI / 30), [r, g, b] = [1, 3, 5].map((i) => parseInt(kit.accent.slice(i, i + 2), 16));
        for (let i = 1; i < 7; i++) face.data.set([r, g, b, 255], (round(9 - cos(a) * i) * 19 + round(9 + sin(a) * i)) * 4);
      }
      return face;
    },

    /** The string of lights runs round after a win, and dims after a loss. */
    fairy: (usual, now) => (x, t) => {
      const c = usual(x, t);
      if (now < party) return festive(x, 1).map((v) => v * ((floor(x / 5) + floor(t * 6)) % 3 ? 0.42 : 1.2));
      if (now < gloom) { const d = 1 - 0.62 * min(1, (gloom - now) / 900); return c.map((v) => v * d); }
      return c;
    },

    /** What is in the air, drawn over everything. */
    air(ctx, now, time) {
      const t = now / 1000;
      if (weather === 'clear' || weather === 'clouds') dust(ctx, t, time);
      moth(ctx, t, time, R.bulb);
      if (drawn.bird) bird(ctx, t, drawn.bird, (x, y) => R.room.mat[y * R.w + x] === sky);
      const at = R.sprites[drawn.cat]?.ears;
      if (pleased && at) for (let i = 0; i < 2; i++) {
        const p = ((now - pleased) / 900 + i * 0.5) % 1;
        if (p < 0.8 && (now - pleased) / 900 + i * 0.5 >= i) stamp(ctx, 'heart', at[0] + (i ? 7 : -4) + sin(p * 8) * 2, at[1] - 4 - p * 16, '#ff5d86', '#fffaf3');
      }
    },

    /** The player has made a move: see MOVES in moves.js. */
    notice(name) {
      const now = performance.now();
      if (/cheer|yes|wow/.test(name)) { party = now + PARTY; if (where === 'home' && !event) { start('stir', now); } }
      if (/slump|despair|grump/.test(name)) { gloom = now + GLOOM; if (where !== 'side') { wish = 'side'; next = min(next, now + 900); } }
    },

    /** Is there something at this spot to click? */
    at(x, y) {
      const cat = R.sprites[drawn.cat]?.ears, vac = R.sprites[drawn.vac];
      if (cat && hypot(x - cat[0], (y - cat[1] - 14) * 0.9) < 20) return 'cat';
      return vac && hypot(x - vac.x - vac.w / 2, y - vac.y - vac.h / 2) < 14 ? 'vac' : null;
    },
    poke(x, y) {
      const what = this.at(x, y), now = performance.now();
      if (what === 'cat') pleased = now;
      if (what === 'vac' && !event) start(where === 'side' ? 'lift' : where === 'box' ? 'return' : 'clean', now);
      return what;
    },
  };
}
