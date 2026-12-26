// Everything drawn in pixels that is not an artisan: stock keycaps, buttons and
// desk mats. Colours come from the week's kit.

import { ramp } from '../render/color.js';
import { hash, noise } from '../render/noise.js';
import { GLYPHS, pixelsOf } from './legend.js';
import { paletteOf } from '../season/kits.js';

const rgb = (c) => `rgb(${c.join()})`;

function sheet(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

// --- keycaps ----------------------------------------------------------------------

/**
 * Draw one stock keycap. `unit` is how many canvas pixels an art pixel covers;
 * legends are always drawn at one canvas pixel per dot.
 */
export function drawKey(ctx, x, y, w, h, { face, ink }, { legend = '', skirt = 4, sink = 0, unit = 1, corner = false } = {}) {
  const r = ramp(face).map(rgb);
  const box = (colour, a, b, cw, ch) => { ctx.fillStyle = colour; ctx.fillRect(x + a * unit, y + b * unit, cw * unit, ch * unit); };
  const top = sink, tall = h - sink, wall = skirt - sink, fw = w - 4, fh = tall - 2 - wall;
  box(r[0], 1, top, w - 2, tall);
  box(r[0], 0, top + 1, w, tall - 2);
  box(r[2], 1, top + 1, w - 2, tall - 2);
  box(r[3], 1, top + 1, 1, tall - 3);
  box(r[1], w - 2, top + 1, 1, tall - 2);
  box(r[1], 1, h - 2, w - 2, 1);
  // The top, with light along the far rim and in the near half of the dish.
  box(r[4], 2, top + 1, fw, fh);
  box(r[5], 3, top + 1, fw - 2, 1);
  box(r[5], 2, top + 2, 1, fh - 2);
  box(r[3], 2, top + fh, fw, 1);
  if (!legend) return;
  const { dots, width } = pixelsOf(legend, legend.length > 1 && unit === 1 ? 0 : 1);
  const lx = corner ? x + 4 * unit : x + Math.round((w * unit - width) / 2);
  const ly = corner ? y + (top + 2) * unit + 1 : y + Math.round((top + 1) * unit + (fh * unit - 9) / 2);
  ctx.fillStyle = ink;
  for (const [i, j] of dots) ctx.fillRect(lx + i, ly + j, 1, 1);
}

const LETTER = { w: 16, h: 18 };

/** A headline keycap with one letter on it. */
export function letterKey(char, colours) {
  const [c, ctx] = sheet(LETTER.w, LETTER.h);
  drawKey(ctx, 0, 0, LETTER.w, LETTER.h, colours, { legend: char });
  if (!GLYPHS[char]) {
    // Not in our typeface (Korean, say), so borrow a system font and square it off.
    const [, tiny] = sheet(LETTER.w, LETTER.h);
    tiny.font = '700 10px "Malgun Gothic", "Yu Gothic", sans-serif';
    tiny.textAlign = 'center';
    tiny.textBaseline = 'middle';
    tiny.fillText(char, LETTER.w / 2, 7);
    const { data } = tiny.getImageData(0, 0, LETTER.w, LETTER.h);
    ctx.fillStyle = colours.ink;
    for (let i = 0; i < data.length / 4; i++) if (data[i * 4 + 3] > 110) ctx.fillRect(i % LETTER.w, Math.floor(i / LETTER.w), 1, 1);
  }
  return c;
}

/** A stock keycap for the board: one unit is 16 art pixels, drawn at double size. */
export function boardKey(colours, legend = '', units = 1) {
  const [c, ctx] = sheet(units * 32, 32);
  drawKey(ctx, 0, 0, units * 16, 16, colours, { legend, skirt: 3, unit: 2, corner: true });
  return c;
}

/** The unopened blind box: a keycap that will not say what it is. */
export function mysteryKey(colours) {
  const [c, ctx] = sheet(24, 24);
  drawKey(ctx, 2, 2, 20, 21, colours, { legend: '?', skirt: 5 });
  return c;
}

/** Split a cap's name into rows, the way it would be typed. `fit` is how many keys go on a row, if it matters. */
function nameRows(name, fit) {
  // Accents have no room on a keycap, but the letters under them do.
  const words = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toUpperCase().replace(/[’‘]/g, '\'').replace(/[–—]/g, '-').trim().split(/\s+/);
  if (words.length < 3 && !fit) return words;
  fit = Math.max(fit ?? 9, ...words.map((w) => w.length));
  const rows = [''];
  for (const w of words) {
    const last = rows.at(-1);
    if (last && last.length + 1 + w.length > fit) rows.push(w); else rows[rows.length - 1] = last ? `${last} ${w}` : w;
  }
  return rows;
}

const INDENT = [0, 0.5, 0.75, 0.25];                   // rows are staggered like a real board
const longest = (rows) => Math.max(...rows.map((r, i) => r.length + INDENT[i % 4]));

/** The rows that let a name be typed biggest inside a box, and how big that is, to the half pixel. */
function bestRows(name, room, tall, max) {
  let best = null;
  for (const fit of [undefined, 6, 9, 12, 16, 20, 25, 32, 50]) {
    const rows = nameRows(name, fit), high = rows.length * (LETTER.h - 1) + 1;
    const scale = Math.min(max, Math.floor(Math.min(room / (longest(rows) * LETTER.w), tall / high) * 2) / 2);
    if (!best || scale > best.scale || (scale === best.scale && rows.length < best.rows.length)) best = { rows, scale };
  }
  return { ...best, scale: Math.max(0.5, best.scale) };
}

// Where a long name comes apart: before a bracket, a dash, a slash or a joining word, and after a comma.
const JOINTS = /\s+(?=\(|[-–—/|]\s|(?:with|for|from|by|in)\s)|(?<=[:;,])\s+|(?<=\))(?=\()/gi;
const SEAMS = /(?<=[\p{L}\d]-)(?=[\p{L}\d])|(?<=\p{Ll})(?=[\p{Lu}\d])/gu;       // and inside one long word: after-a-dash, or beforeACapital
const GAP = 4;                                         // between the keys and the words under them

/**
 * A name too long for keycaps big enough to read: how much of it to type in them, and the
 * `rest` for plain words underneath. It breaks between any two words, or inside one, only if there
 * is no better place. However long the `rest` is, there is a row of the smallest keys above it. Of those, it takes the longest start that still gets keys of the size `good`, or else
 * the one that gets the biggest. `width` says how wide some words are.
 */
export function breakName(name, room, { tall, text, least, good }, max, width) {
  const lines = (words) => {
    let n = 1, line = '';
    for (const w of words.split(/\s+/)) { const more = line ? `${line} ${w}` : w; if (line && width(more, text) > room) { n++; line = w; } else line = more; }
    return n;
  };
  const cut = (joints) => joints.map((m) => ({ front: name.slice(0, m.index), rest: name.slice(m.index + m[0].length) }))
    .filter(({ front, rest }) => front && rest && front.split('(').length === front.split(')').length)
    .map((c) => ({ ...c, ...bestRows(c.front, room, Math.max(LETTER.h * least, tall - GAP - lines(c.rest) * Math.round(text * 1.15)), max) }));
  let best = null;
  for (const joints of [JOINTS, /\s+/g, SEAMS]) {
    for (const c of cut([...name.matchAll(joints)])) if (!best || Math.min(c.scale, good) >= Math.min(best.scale, good)) best = c;        // they come shortest first
    if (best?.scale >= least) break;
  }
  return best;
}

let ruler = null;
const wordsWide = (words, size) => {
  ruler ??= document.createElement('canvas').getContext('2d');
  ruler.font = `700 ${size}px ${getComputedStyle(document.body).fontFamily}`;
  return ruler.measureText(words).width;
};

/**
 * A cap's name typed out in keycaps, as a heading. `room` is the width to fill in
 * CSS pixels. With `tall` it is kept to that height too, whatever its length. `long` is for
 * names whose keys would then be smaller than its `least`: see breakName.
 */
export function typeName(name, keys, { tag = 'h2', room = 520, max = 4, fit, tall, long } = {}) {
  const make = (t, className) => Object.assign(document.createElement(t), { className });
  let rows = nameRows(name, fit), scale, rest;
  if (tall) ({ rows, scale } = bestRows(name, room, tall, max));
  else scale = Math.max(1, Math.min(max, Math.floor(room / (longest(rows) * LETTER.w)), rows.length > 2 ? (fit ? 2 : 3) : max));
  if (long && scale < long.least) ({ rows, scale, rest } = breakName(name, room, long, max, wordsWide) ?? { rows, scale });
  const el = make(tag, 'typed'), spoken = make('span', 'hush');
  let count = 0;
  spoken.textContent = name;
  el.append(spoken);
  el.style.setProperty('--s', scale);
  rows.forEach((row, i) => {
    const line = make('span', 'typed-row');
    line.setAttribute('aria-hidden', 'true');
    line.style.marginLeft = `${INDENT[i % 4] * LETTER.w * scale}px`;
    for (const char of row) {
      if (char === ' ') { line.append(make('i', 'space')); continue; }
      const c = letterKey(char, count === 0 ? keys.accent : keys.alpha);
      c.style.setProperty('--i', count++);
      line.append(c);
    }
    el.append(line);
  });
  if (rest) {
    const words = make('span', 'typed-rest');
    words.setAttribute('aria-hidden', 'true');
    words.style.fontSize = `${long.text}px`;
    words.textContent = rest;
    el.append(words);
  }
  return { el, count };
}

// --- desk mats --------------------------------------------------------------------

// Each motif takes the size of the mat and the spot the cap stands on, and gives
// back a function saying which of the mat's three tones a pixel has at time t.
const TAU = Math.PI * 2, frac = (v) => v - Math.floor(v);

/** Work something out once per pixel, for motifs whose pattern is slow to compute. */
function field(w, h, f) {
  const v = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) v[y * w + x] = f(x, y);
  return (x, y) => v[y * w + x];
}

const MOTIFS = {
  rays: (w, h, cx) => {                                   // a sunburst, slowly turning
    const cy = h / 2, turn = field(w, h, (x, y) => (Math.hypot(x - cx, y - cy) < 9 ? -9 : (Math.atan2(y - cy, x - cx) / TAU + 1) * 24));
    return (x, y, t) => { const a = turn(x, y); return a < 0 || frac(a + t * 0.16) < 0.5 ? 1 : 0; };
  },
  pool: (w, h) => {                                       // light on the bottom of a pool
    const depth = field(w, h, (x, y) => noise(x / 15 + noise(x / 9, y / 9, 2, 4) * 1.4, y / 9 + noise(x / 11, y / 11, 7, 4) * 1.4, 1, 3));
    return (x, y, t) => { const n = depth(x, y), line = 0.5 + 0.07 * Math.sin(t * 0.8); return Math.abs(n - line) < 0.035 ? 1 : n < line - 0.16 ? 2 : 0; };
  },
  checks: () => (x, y, t) => ((Math.floor((x + t * 5) / 12) + Math.floor((y + 4) / 12)) % 2 ? 1 : 0),      // a cab's chequers, rolling past from one side to the other
  maze: () => (x, y, t) => {                              // one diagonal per tile; now and then one flips
    const s = 12, i = Math.floor(x / s), j = Math.floor(y / s), u = x % s, v = y % s;
    const flip = (hash(i, j, 0, 11) < 0.5) !== (Math.floor(t / 7 + hash(i, j, 1, 11)) % 2 === 1);
    return (flip ? Math.abs(u - v) : Math.abs(u + v - s + 1)) < 2.5 ? 1 : 0;
  },
  fizz: (w) => {                                          // bubbles going up, on a loop 130 pixels tall
    const LOOP = 130, tone = field(w, LOOP, (x, y) => {
      for (const s of [26, 13]) {
        const i = Math.floor(x / s), j = Math.floor(y / s), rows = LOOP / s;
        for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
          const n = (j + b + rows) % rows, px = (i + a + hash(i + a, n, 1, s)) * s, py = (j + b + hash(i + a, n, 2, s)) * s;
          const r = s * (0.12 + 0.3 * hash(i + a, n, 3, s)), d = Math.hypot(x - px, y - py);
          if (d < r) return d > r - 1.5 || (d < r * 0.45 && x < px && y < py) ? 1 : 2;
        }
      }
      return 0;
    });
    return (x, y, t) => tone(x, Math.floor(y + t * 7) % LOOP);
  },
  stripes: () => (x, y, t) => ((x + y + Math.floor(t * 6)) % 32 < 16 ? 1 : 0),
  stems: () => (x, y, t) => {                             // switch stems, with a wave of presses running through
    const col = Math.floor(x / 20), v = (y + (col % 2) * 10) % 20, a = Math.abs((x % 20) - 9.5), b = Math.abs(v - 9.5);
    if (!((a < 1.6 && b < 5) || (b < 1.6 && a < 5))) return 0;
    return frac((col * 20 + Math.floor(y / 20) * 20) / 260 - t * 0.14) < 0.16 ? 2 : 1;
  },
  beams: (w, h, cx) => {                                  // stage lights finding the cap
    const dust = field(w, h, (x, y) => (hash(x, y, 5, 9) > 0.994 ? 1 : 0)), from = [0, 1, 2].map((i) => cx - 120 + i * 85), lean = [0, 0, 0];
    let now;
    return (x, y, t) => {
      if (t !== now) { now = t; for (let i = 0; i < 3; i++) lean[i] = cx + Math.sin(t * 0.5 + i * 2.1) * 26 - from[i]; }
      if (dust(x, y)) return frac(hash(x, y, 6, 9) + t * 0.3) < 0.7 ? 1 : 2;
      for (let i = 0; i < 3; i++) if (Math.abs(x - from[i] - lean[i] * (y / (h / 2))) < 5 + y * (0.16 + i * 0.03)) return 1;
      return 2;
    };
  },
};

/** The desk mat for a kit, as a function of pixel and time. */
export const matTone = (kit, w, h, cx) => MOTIFS[kit.motif](w, h, cx);

const MAT = { w: 360, h: 130 };

function drawMat(kit, cx) {
  const [c, ctx] = sheet(MAT.w, MAT.h), tone = matTone(kit, MAT.w, MAT.h, cx);
  for (let y = 0; y < MAT.h; y++) for (let x = 0; x < MAT.w; x++) {
    ctx.fillStyle = kit.mat[tone(x, y, 0)];
    ctx.fillRect(x, y, 1, 1);
  }
  return c;
}

// --- putting a kit on the page --------------------------------------------------------

const url = (canvas) => `url(${canvas.toDataURL()})`;

/** A button's face, sliced into nine by CSS so that it fits any label. */
function buttonFace(colours, sink) {
  const s = 6, [c, ctx] = sheet(16 * s, 17 * s);          // style.css shows it at half this size
  drawKey(ctx, 0, 0, 16, 17, colours, { unit: s, sink });
  return url(c);
}

let worn = null;
export function wear(kit) {
  if (worn === kit) return;
  worn = kit;
  const p = paletteOf(kit), root = document.documentElement.style;
  const set = (name, value) => root.setProperty(`--${name}`, value);
  for (const s of ['desk', 'panel', 'label']) for (const [k, v] of Object.entries(p[s])) set(k === 'bg' ? s : `${s}-${k}`, v);
  for (const [k, colours] of Object.entries(p.keys)) {
    set(k, colours.face);
    set(`${k}-ink`, colours.ink);
    set(`${k}-up`, buttonFace(colours, 0));
    set(`${k}-down`, buttonFace(colours, 3));
  }
  kit.mat.forEach((c, i) => set(`mat-${i}`, c));
  set('mat-art', url(drawMat(kit, 306)));
  set('mat-wide', url(drawMat(kit, 180)));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', kit.panel);
}

const keySets = new Map();                             // every key on the page asks for these
export function keysOf(kit) {
  if (!keySets.has(kit)) keySets.set(kit, paletteOf(kit).keys);
  return keySets.get(kit);
}
