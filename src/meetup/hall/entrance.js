// The front of every place that has a meetup: its wall, its name over the door, and the two doors
// you go in by. between.js swings them open. What a place is painted with comes from
// hall-colours.js, so it looks the same from outside as it does inside. No DOM in here.

import { ramp, rgbToHex } from '../../render/color.js';
import { hallColours, hallLight } from './hall-colours.js';
import { pixelsOf } from '../../ui/legend.js';
import { hash, noise } from '../../render/noise.js';
import { drawKey, keysOf } from '../../ui/pixels.js';
import { VENUES } from './venues.js';

const { abs, floor, hypot, max, min, round } = Math, clamp = (t) => min(1, max(0, t));
const channels = (hex) => (hex[0] === '#' ? [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) : hex.match(/\d+/g).map(Number));       // drawKey says rgb(1 2 3)
const pack = ([r, g, b]) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;

/** What to paint a dot with if you can see through it to who is inside. */
export const PANE = 1;

/**
 * wall   what it is built of, one of WALLS       door   how the doors are made, one of DOORS
 * paint  what colour they are, by its name in hall-colours.js       of   the same for the wall, if not `wall`
 * glow   the light that comes out, if not the light of its lamps
 */
const PLAIN = { wall: 'brick', door: 'half', paint: 'skirting' };
export const FRONTS = {
  coffee: { wall: 'brick', door: 'half', paint: 'curtain' },
  store: { wall: 'plaster', door: 'glass', paint: 'skirting' },
  workshop: { wall: 'plaster', door: 'half', paint: 'skirting' },
  laundromat: { wall: 'tiles', door: 'glass', paint: 'toneA' },
  records: { wall: 'boards', door: 'half', paint: 'curtain' },
  noodles: { wall: 'boards', door: 'grid', paint: 'toneA' },
  train: { wall: 'sheet', of: 'curtain', door: 'half', paint: 'wood' },
  garage: { wall: 'plaster', door: 'grid', paint: 'trim' },
  treehouse: { wall: 'leaves', door: 'planks', paint: 'wood', glow: '#fff3c4' },
  library: { wall: 'stone', of: 'wood', door: 'wood', paint: 'bark' },
  arcade: { wall: 'tiles', door: 'glass', paint: 'pot', glow: '#ff9fe0' },
  campus: { wall: 'brick', door: 'glass', paint: 'trim', glow: '#fff3c4' },
  studio: { wall: 'plaster', door: 'port', paint: 'toneA' },
  catcafe: { wall: 'plaster', door: 'glass', paint: 'toneA' },
  sorting: { wall: 'brick', of: 'skirting', door: 'grid', paint: 'toneB' },
  funfair: { wall: 'boards', door: 'planks', paint: 'toneC', glow: '#ffd2a0' },
  makerspace: { wall: 'plaster', door: 'grid', paint: 'skirting' },
  bowling: { wall: 'boards', door: 'port', paint: 'toneA' },
  rooftop: { wall: 'brick', door: 'port', paint: 'toneB', glow: '#ffc9b0' },
  glasshouse: { wall: 'glass', door: 'glass', paint: 'trim', glow: '#fbffd8' },
  pier: { wall: 'boards', door: 'planks', paint: 'toneB', glow: '#ffd9a0' },
  observatory: { wall: 'stone', door: 'wood', paint: 'wood' },
  pool: { wall: 'tiles', door: 'port', paint: 'toneB' },
  hall: { wall: 'brick', door: 'half', paint: 'shade' },
  ballroom: { wall: 'stone', of: 'skirting', door: 'wood', paint: 'wall' },
  aquarium: { wall: 'sheet', door: 'port', paint: 'toneB', glow: '#b4f0ff' },
  museum: { wall: 'stone', of: 'stone', door: 'wood', paint: 'bark' },
  nightmarket: { wall: 'boards', door: 'grid', paint: 'toneA' },
  skilodge: { wall: 'logs', door: 'planks', paint: 'curtain' },
  castle: { wall: 'stone', door: 'planks', paint: 'wood' },
  theatre: { wall: 'brick', of: 'toneB', door: 'port', paint: 'toneA' },
  convention: { wall: 'sheet', door: 'glass', paint: 'skirting' },
  station: { wall: 'brick', door: 'half', paint: 'curtain' },
  cruise: { wall: 'sheet', door: 'port', paint: 'toneB', glow: '#f4fdff' },
  hangar: { wall: 'sheet', door: 'grid', paint: 'toneA' },
  arena: { wall: 'sheet', of: 'skirting', door: 'glass', paint: 'toneA' },
};
export const frontOf = (id) => FRONTS[id] ?? PLAIN;

// --- something to paint on ------------------------------------------------------------------

/** As much of a canvas as drawKey needs. `lit` is which dots shine by themselves (1) or are never quite dark (2), and `shine` which of those what is painted now is. */
function sheet(w, h) {
  const all = new Uint32Array(w * h), lit = new Uint8Array(w * h), inks = new Map();
  let ink = 0;
  return {
    w, h, all, lit, shine: 0,
    set fillStyle(hex) { ink = typeof hex === 'number' ? hex : inks.get(hex) ?? (inks.set(hex, pack(channels(hex))), inks.get(hex)); },
    fillRect(x, y, wide, tall) {
      const x0 = max(0, round(x)), x1 = min(w, round(x) + round(wide)), y1 = min(h, round(y) + round(tall));
      for (let b = max(0, round(y)); b < y1; b++) if (x1 > x0) { all.fill(ink, b * w + x0, b * w + x1); lit.fill(this.shine, b * w + x0, b * w + x1); }
    },
    box(colour, x, y, wide, tall) { this.fillStyle = colour; this.fillRect(x, y, wide, tall); },
  };
}
const shades = (hex) => ramp(hex).map(rgbToHex);             // seven, from dark to light. The colour itself is number 4

// --- walls ----------------------------------------------------------------------------------
// Each covers all of `s`. `c` has the seven shades of the wall, and `own` every colour of the place.

/** Courses of bricks or blocks, each a little different from the next. */
const courses = (wide, tall) => (s, c, own, seed) => {
  s.box(c[2], 0, 0, s.w, s.h);
  for (let y = 0, row = 0; y < s.h; y += tall, row++) for (let x = -round(hash(row, 1, 0, seed) * 3) - (row % 2 ? wide / 2 : 0), i = 0; x < s.w; i++) {
    const long = wide > 20 ? round(wide * (0.8 + hash(i, row, 1, seed) * 0.5)) : wide, odd = hash(i, row, 2, seed), tone = odd < 0.16 ? 3 : odd > 0.9 ? 5 : 4;
    s.box(c[tone], x, y, long - 1, tall - 1);
    s.box(c[min(6, tone + 1)], x, y, long - 1, 1);
    if (tall > 9) { s.box(c[tone - 1], x, y + tall - 2, long - 1, 1); for (let k = 0; k < 3; k++) s.box(c[tone - 1], x + 2 + hash(i, row, k + 3, seed) * (long - 6), y + 2 + hash(i, row, k + 6, seed) * (tall - 5), 2, 1); }
    x += long;
  }
};
const across = (tall, round_) => (s, c, own, seed) => {
  for (let y = 0, row = 0; y < s.h; y += tall, row++) {
    const tone = hash(row, 1, 0, seed) < 0.3 ? 3 : 4;
    s.box(c[tone], 0, y, s.w, tall);
    s.box(c[5], 0, y, s.w, round_ ? 3 : 1);
    if (round_) s.box(c[6], 0, y + 1, s.w, 1);
    s.box(c[2], 0, y + tall - (round_ ? 3 : 1), s.w, round_ ? 3 : 1);
    if (round_) s.box(c[1], 0, y + tall - 1, s.w, 1);
    for (let i = 0; i < s.w / 26; i++) s.box(c[tone - 1], hash(i, row, 1, seed) * s.w, y + 2 + hash(i, row, 2, seed) * (tall - 4), 4 + hash(i, row, 3, seed) * 12, 1);
  }
};
const WALLS = {
  brick: courses(14, 6),
  stone: courses(30, 15),
  boards: across(9),
  logs: across(15, true),
  plaster(s, c, own, seed) {
    s.box(c[4], 0, 0, s.w, s.h);
    for (let i = 0; i < (s.w * s.h) / 160; i++) s.box(c[hash(i, 3, 0, seed) < 0.5 ? 3 : 5], hash(i, 1, 0, seed) * s.w, hash(i, 2, 0, seed) * s.h, 1 + hash(i, 4, 0, seed) * 4, 1);
  },
  tiles(s, c, own, seed) {
    s.box(c[3], 0, 0, s.w, s.h);
    for (let y = 0, j = 0; y < s.h; y += 11, j++) for (let x = 0, i = 0; x < s.w; x += 11, i++) { const tone = hash(i, j, 1, seed) < 0.14 ? 5 : 4; s.box(c[tone], x, y, 10, 10); s.box(c[min(6, tone + 1)], x, y, 10, 1); s.box(c[min(6, tone + 1)], x + 1, y + 2, 1, 3); }
  },
  /** Sheets of metal, with ribs and a row of rivets. */
  sheet(s, c) {
    s.box(c[4], 0, 0, s.w, s.h);
    for (let x = 0; x < s.w; x += 6) { s.box(c[5], x, 0, 1, s.h); s.box(c[3], x + 4, 0, 1, s.h); }
    for (let y = 26; y < s.h; y += 52) { s.box(c[4], 0, y - 3, s.w, 7); s.box(c[5], 0, y - 3, s.w, 1); s.box(c[2], 0, y + 4, s.w, 1); for (let x = 5; x < s.w; x += 12) { s.box(c[6], x, y, 1, 1); s.box(c[2], x + 1, y + 1, 1, 1); } }
  },
  leaves(s, c, own, seed) {
    const tones = [own.shade, own.leaf, own.leafB].map(shades), dark = shades(own.shade);
    for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) s.box(dark[noise(x / 9, y / 8, 1, seed) < 0.5 ? 1 : 2], x, y, 1, 1);
    for (let i = 0; i < (s.w * s.h) / 26; i++) {
      const x = hash(i, 1, 0, seed) * s.w, y = hash(i, 2, 0, seed) * s.h, t = tones[floor(noise(x / 22, y / 18, 2, seed) * 2.99)], lean = hash(i, 3, 0, seed) < 0.5;
      s.box(t[3], x, y, 4, 3); s.box(t[5], x + (lean ? 0 : 1), y, 3, 1); s.box(t[4], x + 1, y + 1, 3, 1);
    }
  },
  /** Panes with a garden behind them. */
  glass(s, c, own, seed) {
    const back = [own.backA, own.backB, own.backC], green = [own.backD, own.backE, own.backF];
    for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) { const up = 1 - y / s.h, n = noise(x / 13, y / 11, 1, seed); s.box(n * 0.7 + 0.42 > up ? green[floor(noise(x / 5, y / 5, 2, seed) * 2.99)] : back[floor(min(2.9, (1 - up) * 3 + n))], x, y, 1, 1); }
    for (let x = 6; x < s.w; x += 26) { s.box(own.trim, x, 0, 3, s.h); s.box(c[3], x + 3, 0, 1, s.h); }
    for (let y = 20; y < s.h; y += 34) { s.box(own.trim, 0, y, s.w, 3); s.box(c[3], 0, y + 3, s.w, 1); }
  },
};

// --- doors ----------------------------------------------------------------------------------
// One leaf, `w` by `h`, from its hinge on the left. `rail` and `sill` are the top and bottom of the solid part
// in the middle, where the bar and the key are.

const pane = (s, d, x, y, wide, tall) => { s.box(d[1], x - 2, y - 2, wide + 4, tall + 4); s.box(d[5], x - 2, y + tall + 2, wide + 4, 1); s.shine = 1; s.box(PANE, x, y, wide, tall); s.shine = 0; };
const panel = (s, d, x, y, wide, tall) => { if (wide < 4 || tall < 4) return; s.box(d[2], x, y, wide, tall); s.box(d[5], x + 1, y + tall - 1, wide - 1, 1); s.box(d[5], x + wide - 1, y + 1, 1, tall - 1); s.box(d[3], x + 2, y + 2, wide - 4, tall - 4); s.box(d[4], x + 3, y + 3, wide - 5, tall - 5); };
const plate = (s, m, w, h) => { s.box(m[3], 6, h - 17, w - 12, 12); s.box(m[5], 6, h - 17, w - 12, 1); s.box(m[2], 6, h - 6, w - 12, 1); for (const x of [8, w - 10]) s.box(m[1], x, h - 12, 1, 1); };
const DOORS = {
  /** A window over a panel. */
  half(s, d, m, { w, h, rail, sill }) {
    const x = round(w * 0.15), wide = w - 2 * x, y = 10, tall = rail - y - 4;
    pane(s, d, x, y, wide, tall);
    s.box(d[3], x, y + round(tall / 2), wide, 2); s.box(d[3], x + round(wide / 2) - 1, y, 2, tall);
    panel(s, d, x - 2, sill + 3, wide + 4, h - sill - 24);
    plate(s, m, w, h);
  },
  glass(s, d, m, { w, h, rail, sill }) {
    const x = max(5, round(w * 0.09));
    pane(s, d, x, 7, w - 2 * x, rail - 11);
    pane(s, d, x, sill + 4, w - 2 * x, h - sill - 14);
  },
  /** Panels, with a little light over them. */
  wood(s, d, m, { w, h, rail, sill }) {
    const x = round(w * 0.12), gap = 5, wide = floor((w - 2 * x - gap) / 2), high = round((rail - 10) * 0.6);
    for (const a of [x, x + wide + gap]) { pane(s, d, a + 1, 9, wide - 2, high); panel(s, d, a, 9 + high + 6, wide, rail - high - 18); panel(s, d, a, sill + 3, wide, h - sill - 11); }
  },
  /** A round window, like the ones on a ship or in a theatre. */
  port(s, d, m, { w, h, rail, sill }) {
    const r = min(w * 0.3, rail * 0.34), cx = w / 2, cy = rail * 0.5;
    for (let y = floor(cy - r - 4); y <= cy + r + 4; y++) for (let x = floor(cx - r - 4); x <= cx + r + 4; x++) {
      const far = hypot(x + 0.5 - cx, y + 0.5 - cy), up = (x + 0.5 - cx + y + 0.5 - cy) / (r + 3);
      if (far < r) { s.shine = 1; s.box(PANE, x, y, 1, 1); s.shine = 0; } else if (far < r + 3) s.box(m[up < -0.5 ? 6 : up < 0.4 ? 4 : 2], x, y, 1, 1); else if (far < r + 4) s.box(d[2], x, y, 1, 1);
    }
    panel(s, d, 7, sill + 3, w - 14, h - sill - 24);
    plate(s, m, w, h);
  },
  /** Planks and iron, and a hole to look through. */
  planks(s, d, m, { w, h, rail, sill }) {
    const iron = shades('#4a4650');
    for (let x = 1, i = 0; x < w - 1; x += 9, i++) { s.box(d[i % 3 === 1 ? 3 : 4], x, 1, 9, h - 2); s.box(d[5], x, 1, 1, h - 2); s.box(d[2], x + 8, 1, 1, h - 2); for (let k = 0; k < 7; k++) s.box(d[i % 3 === 1 ? 2 : 3], x + 2 + hash(i, k, 1) * 4, hash(i, k, 2) * h, 1, 5 + hash(i, k, 3) * 12); }
    for (const y of [round(h * 0.06), h - 16]) { s.box(iron[3], 0, y, w * 0.86, 7); s.box(iron[5], 0, y, w * 0.86, 1); s.box(iron[1], 0, y + 6, w * 0.86, 1); for (let x = 5; x < w * 0.84; x += 11) s.box(iron[6], x, y + 3, 2, 1); }
    const wide = round(w * 0.44), x = round((w - wide) / 2), y = round(h * 0.06) + 14, tall = min(rail - y - 6, round(wide * 0.95));
    pane(s, d, x, y, wide, tall);
    for (let i = 1; i < 4; i++) s.box(iron[2], x + round((wide * i) / 4) - 1, y, 2, tall);
  },
  /** Many small panes. */
  grid(s, d, m, { w, h, rail, sill }) {
    const x = max(5, round(w * 0.1)), wide = w - 2 * x, tall = rail - 12, over = max(2, round(wide / 17)), down = max(3, round(tall / 17));
    pane(s, d, x, 8, wide, tall);
    for (let i = 1; i < over; i++) s.box(d[3], x + round((wide * i) / over) - 1, 8, 2, tall);
    for (let i = 1; i < down; i++) s.box(d[3], x, 8 + round((tall * i) / down) - 1, wide, 2);
    panel(s, d, x - 2, sill + 3, wide + 4, h - sill - 24);
    plate(s, m, w, h);
  },
};

/** One door, and the same with its key pressed. */
function leaf(kind, { w, h, d, sign, left }) {
  const steel = shades('#a9afbd'), rail = round(h * 0.5), sill = rail + 27, s = sheet(w, h), out = [];
  s.box(d[1], 0, 0, w, h); s.box(d[4], 1, 1, w - 2, h - 2); s.box(d[5], 1, 1, w - 2, 1); s.box(d[5], 1, 1, 1, h - 2);
  DOORS[kind](s, d, steel, { w, h, rail, sill });
  // A bar to push, and what it says on it.
  s.box(d[4], 1, rail, w - 2, sill - rail); s.box(d[5], 1, rail, w - 2, 1); s.box(d[2], 1, sill, w - 2, 1);
  s.box(d[2], 5, rail + 7, w - 10, 1); s.box(steel[3], 5, rail + 2, w - 10, 5); s.box(steel[6], 5, rail + 2, w - 10, 1); s.box(steel[4], 5, rail + 3, w - 10, 2);
  for (const x of [4, w - 8]) { s.box(steel[2], x, rail + 1, 4, 7); s.box(steel[4], x, rail + 1, 4, 1); }
  s.box(d[1], w - 1, 0, 1, h);
  // The words have to be the right way round on both.
  const wide = min(40, w - 5);
  return [0, 3].map((sink) => { const one = copy(s, !left); one.shine = 2; drawKey(one, left ? w - wide - 2 : 2, rail + 9, wide, 17, sign, { legend: left ? 'MEET' : 'UP', sink }); return one; });
}
function copy(s, turned) {
  const t = sheet(s.w, s.h);
  t.all.set(s.all); t.lit.set(s.lit);
  if (turned) for (let y = 0; y < s.h; y++) for (const list of [t.all, t.lit]) list.subarray(y * s.w, (y + 1) * s.w).reverse();
  return t;
}

// --- what is beside them --------------------------------------------------------------------

function write(s, text, x, y, colour, size = 1) { for (const [i, j] of pixelsOf(text).dots) s.box(colour, x + i * size, y + j * size, size, size); }
/** The name, as big as it goes: { lines, size, wide, tall }. */
function nameIn(name, room, most) {
  const words = name.toUpperCase().split(' '), ways = [[name.toUpperCase()], ...words.slice(1).map((_, i) => [words.slice(0, i + 1).join(' '), words.slice(i + 1).join(' ')])];
  const sizes = ways.flatMap((lines) => [2, 1].map((size) => ({ lines, size, wide: max(...lines.map((l) => pixelsOf(l).width)) * size, tall: lines.length * 11 * size - 2 * size })));
  const fit = sizes.filter((o) => o.wide <= room && o.tall <= most);
  return fit.sort((a, b) => b.size - a.size || a.lines.length - b.lines.length || a.wide - b.wide)[0] ?? sizes.sort((a, b) => a.wide - b.wide)[0];
}
function lantern(s, x, y, glow) {
  s.box('#2a2430', x - 1, y - 6, 3, 3); s.box('#2a2430', x - 4, y - 3, 9, 2); s.box('#2a2430', x - 3, y + 8, 7, 2);
  s.shine = 1; s.box(glow, x - 3, y - 1, 7, 9); s.box('#ffffff', x - 1, y + 1, 3, 5); s.shine = 0;
}
function poster(s, x, y, kit, seed) {
  const keys = keysOf(kit), word = ['KEYS', 'CAPS', 'SWAP', 'CLACK'][floor(hash(seed, 7) * 4)], wide = 48;
  s.box('#1b1420', x + 1, y + 2, wide, 64); s.box(kit.alpha, x, y, wide, 64); s.box(kit.panel, x + 3, y + 3, wide - 6, 38);
  for (let i = 0; i < 4; i++) s.box(kit.mat[i % kit.mat.length], x + 3, y + 3 + i * 10, wide - 6, 5);
  drawKey(s, x + 12, y + 8, 24, 27, keys.accent, { skirt: 7 });
  write(s, word, x + round((wide - pixelsOf(word).width) / 2), y + 45, kit.panel);
  s.box(kit.accent, x + 8, y + 58, wide - 16, 2);
}
function plant(s, x, y, own, seed) {
  const pot = shades(own.pot), leaf = shades(own.leaf);
  for (let i = 0; i < 26; i++) { const a = (hash(i, 1, 5, seed) - 0.5) * 2, up = hash(i, 2, 5, seed); s.box(leaf[3 + floor(hash(i, 3, 5, seed) * 3)], x + a * 9 * (1 - up * 0.4), y - 11 - up * 24, 5, 3); }
  s.box(pot[2], x - 6, y - 12, 15, 12); s.box(pot[4], x - 5, y - 12, 11, 12); s.box(pot[5], x - 7, y - 14, 17, 3); s.box(pot[2], x - 6, y - 11, 15, 1);
}

/** People going past inside, as a strip that goes round: 1 where somebody is. */
function crowd(tall, r, high, seed) {
  const LONG = 256, mask = new Uint8Array(LONG * tall), many = floor(LONG / (r * 5.2));
  for (let i = 0; i < many; i++) {
    const x = ((i + 0.25 + hash(i, 1, 0, seed) * 0.5) / many) * LONG, y = high + hash(i, 2, 0, seed) * r * 1.6, carries = i % 4 === 1, tilt = hash(i, 4, 0, seed) < 0.5 ? 0.16 : -0.16;
    for (let b = 0; b < tall; b++) for (let a = floor(-r * 2.4); a <= r * 2.4; a++) {
      const neck = b - (y + r * 1.35), head = hypot(a, (b - y) * 0.92) < r || (hash(i, 3, 0, seed) < 0.4 && hypot(a - r * 0.6, b - y + r * 0.9) < r * 0.45);
      const body = neck > 0 && abs(a) < r * 1.95 * (neck > r ? 1 : (1 - (1 - neck / r) ** 2) ** 0.5);
      // One of them holds a keyboard over their head, for everybody to see.
      const up = b - (y - r * 1.95 + a * tilt), hand = abs(a) - r * (1.25 + 0.55 * clamp((b - y + r * 1.9) / (r * 3.4)));
      const board = carries && ((abs(a) < r * 2.1 && up < 0 && up > -r * 0.62 - (((a % 3) + 3) % 3 ? 1 : 0)) || (up >= 0 && b < y + r * 1.9 && abs(hand) < r * 0.27));
      if (head || body || board) mask[b * LONG + ((floor(x) + a + LONG) & (LONG - 1))] = 1;
    }
  }
  return mask;
}
export const STRIP = 256;                              // how long that is

// --- all of it ------------------------------------------------------------------------------

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

let last = null;                                       // painting it takes a moment, so between.js asks for it ahead of time

/**
 * The front of a venue, `w` by `h` dots, as it looks with the doors shut.
 *
 * mid, half     the middle of the doorway, and how wide each door is        top, bottom   where the doors are
 * eye           how high up you look at it from
 * wall          every dot of it. leaves   both doors, left and right, each [as it is, with its key pressed]. A dot can be PANE
 * glow          the light inside, from pale to deep, as [r, g, b]           near, far     who is inside, and their colours `dim`
 */
export function entrance({ w, h, kit, place, seed = 1 }) {
  const key_ = [w, h, kit.name, place, seed].join();
  if (last?.id === key_) return last;
  const id = VENUES[place] ? place : 'hall', { name, time } = VENUES[id], how = frontOf(id), own = hallColours(kit, id), [amb, key, , lamp] = hallLight(id, time), sign = keysOf(kit).accent;
  const mid = floor(w / 2), half = round(min(w * 0.4, h * 0.4)), tall = round(min(h * 0.73, half * 2.7)), bottom = h - 14, top = bottom - tall, side = mid - half - 6;
  const glow = channels(how.glow ?? rgbToHex(lamp.tint.map((v) => round(v * 255)))), towards = (c, to, t) => c.map((v, i) => round(v + (to[i] - v) * t)), warm = rgbToHex(glow);
  const s = sheet(w, h), trim = shades(own.trim), path = shades(own.path), stone = shades(own[how.of ?? 'wall']);
  WALLS[how.wall](s, stone, own, seed);
  if (!['leaves', 'glass', 'logs'].includes(how.wall)) { const k = shades(own.skirting); s.box(k[3], 0, bottom - 11, w, 11); s.box(k[5], 0, bottom - 11, w, 1); s.box(k[1], 0, bottom - 1, w, 1); }
  // The step, and a mat to wipe your feet on.
  s.box(path[4], 0, bottom, w, h - bottom); s.box(path[6], 0, bottom, w, 1); s.box(path[2], 0, h - 4, w, 1); s.box(path[3], 0, h - 3, w, 3);
  for (let x = mid % 37; x < w; x += 37) s.box(path[2], x, bottom + 1, 1, h - bottom - 5);
  const rug = shades(kit.desk), wide = round(half * 1.3);
  s.box(rug[1], mid - wide / 2 - 1, bottom + 2, wide + 2, 8); s.box(rug[4], mid - wide / 2, bottom + 2, wide, 7); s.box(sign.face, mid - wide / 2 + 2, bottom + 4, wide - 4, 1); s.box(sign.face, mid - wide / 2 + 2, bottom + 7, wide - 4, 1);
  // Around the doors.
  s.box(trim[1], mid - half - 6, top - 6, half * 2 + 12, tall + 6); s.box(trim[4], mid - half - 5, top - 5, half * 2 + 10, tall + 5); s.box(trim[6], mid - half - 5, top - 5, half * 2 + 10, 1); s.box(trim[2], mid - half - 1, top - 1, half * 2 + 2, tall + 1);
  // Its name.
  const n = nameIn(name, w - 20, top - 16), high = n.tall + 8, long = n.wide + 14, x0 = round(mid - long / 2), y0 = max(2, round((top - 6 - high) / 2));
  s.box('#17111c', x0 - 1, y0 - 1, long + 2, high + 3); s.box(own.signA, x0, y0, long, high); s.box(mixed(own.signA, own.signB, 0.4), x0, y0, long, 1); s.box(mixed(own.signA, own.signB, 0.18), x0 + 2, y0 + 2, long - 4, 1); s.box(mixed(own.signA, own.signB, 0.18), x0 + 2, y0 + high - 3, long - 4, 1);
  s.shine = 1; n.lines.forEach((line, i) => write(s, line, round(mid - (pixelsOf(line).width * n.size) / 2), y0 + 4 + i * 11 * n.size, own.signB, n.size)); s.shine = 0;
  // What is on the wall, if there is room for it.
  const lamps = side >= 14 ? [mid - half - 6 - min(15, side / 2), mid + half + 5 + min(15, side / 2)].map((x) => [round(x), top + 26]) : [];
  for (const [x, y] of lamps) lantern(s, x, y, warm);
  if (side >= 88) {
    const free = side - 26, a = round((free - 48) / 2), b = w - round((free - 52) / 2) - 52, y = top + 22;
    poster(s, a, y, kit, seed);
    s.box(trim[1], b - 4, y - 4, 60, 60); s.box(trim[4], b - 3, y - 3, 58, 58); s.shine = 1; s.box(PANE, b, y, 52, 50); s.shine = 0; s.box(trim[4], b + 25, y, 2, 50); s.box(trim[4], b, y + 20, 52, 2); s.box(trim[1], b - 6, y + 55, 64, 2); s.box(trim[5], b - 6, y + 52, 64, 3);
  }
  if (side >= 34) for (const x of [mid - half - 24, mid + half + 22]) plant(s, x, bottom, own, seed + x);

  const [left, right] = [true, false].map((l) => leaf(how.door, { w: half, h: tall, d: shades(own[how.paint]), sign, left: l }));
  // The light of the hour, and of the lamps. What shines by itself stays as it is.
  const base = [0, 1, 2].map((i) => (amb.power * amb.tint[i] + key.power * key.tint[i] * 0.55) * 0.92);
  const paint = ({ all, lit, w: wide }, dx, dy) => {
    for (let i = 0; i < all.length; i++) {
      if (lit[i] === 1) continue;
      const x = (i % wide) + dx, y = floor(i / wide) + dy, c = all[i];
      let much = 0;
      for (const [lx, ly] of lamps) much += max(0, 1 - hypot(x - lx, (y - ly - 4) * 0.8) / 74) ** 1.7;
      much += 0.3 * max(0, 1 - hypot(max(0, abs(x - mid) - long / 2), max(0, y0 - y, y - y0 - high)) / 26);
      much = floor(min(1, much) * 7 + BAYER[(x & 3) + (y & 3) * 4]) / 7;
      all[i] = pack([c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v, k) => min(255, round(v * (max(base[k], lit[i] ? 0.82 : 0) + much * 0.72 * (glow[k] / 255))))));
    }
    return all;
  };
  const r = min(tall * 0.06, half * 0.15);
  return last = {
    id: key_, mid, half, top, bottom, tall, eye: round(top + tall * 0.36), wall: paint(s, 0, 0), leaves: [left.map((d) => paint(d, mid - half, top)), right.map((d) => paint(d, mid, top))],
    glow: [towards(glow, [255, 255, 255], 0.6), towards(glow, [255, 255, 255], 0.15), towards(glow, [190, 90, 50], 0.22)], near: crowd(tall, r, tall * 0.24, seed + 1), far: crowd(tall, r * 0.78, tall * 0.23, seed + 2),
    dim: [towards(channels(kit.panel), glow, 0.24), towards(channels(kit.panel), glow, 0.62)],
  };
}
const mixed = (a, b, t) => rgbToHex(channels(a).map((v, i) => round(v + (channels(b)[i] - v) * t)));

export const WALL_KINDS = Object.keys(WALLS), DOOR_KINDS = Object.keys(DOORS);
