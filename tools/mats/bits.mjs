// Pieces that many of our own deskmats have in common. Each draws on a Pic (see kit.mjs) and gives it back.
// They are a start: a mat that has one of these as its subject should draw a better one of its own.

import { Pic, hash, noise, shades } from './kit.mjs';

const { PI, ceil, cos, floor, max, min, round, sin } = Math;

/** Something on its own layer with a line round it. `draw` gets the layer. */
export function part(p, draw, edge) { const l = p.layer(); draw(l); if (edge) l.outline(edge); p.put(l); return l; }

/** Stars. The first of `colours` is for the plain ones, and every ninth is a small cross in the second. `where(x, y)` keeps them out of things. */
export function stars(p, n, colours, seed = 1, where = () => true) {
  const [plain, bright = plain, faint = plain] = [].concat(colours);
  for (let i = 0; i < n; i++) {
    const x = floor(hash(i, 1, seed, 7) * p.w), y = floor(hash(i, 2, seed, 7) * p.h);
    if (!where(x, y)) continue;
    if (i % 9 === 0) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], faint).dot(x, y, bright); else p.dot(x, y, i % 3 ? faint : plain);
  }
  return p;
}

/** A line of hills from edge to edge: `y` is about where its top is, `high` how far that goes up and down, `long` how wide one hill is. */
export function hills(p, y, high, long, c, seed = 1, x0 = 0, x1 = p.w) {
  for (let x = x0; x < x1; x++) { const top = round(y - high * (noise(x / long, seed * 7.3, seed) - 0.5) * 2 - high * 0.25 * (noise(x / (long * 0.3), seed * 3.1, seed + 5) - 0.5)); for (let j = top; j < p.h; j++) p.dot(x, j, typeof c === 'function' ? c(x, j, top) : c); }
  return p;
}

/** A mountain with its lit side on the left. `tone` is shades() of its rock and `snow` [lit, shaded], or null for none. */
export function peak(p, x, foot, wide, high, tone, snow, { edge = null, seed = 1, cap = 0.38 } = {}) {
  const l = p.layer(), top = foot - high, rough = (t, s) => (noise(t * 6, seed * 5.1 + s, seed) - 0.5) * wide * 0.09 * sin(PI * min(1, t * 1.2)), side = (s) => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [x + s * (wide / 2) * t ** 1.15 + rough(t, s + 2), top + high * t]; });
  const left = side(-1), right = side(1), spine = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [x + wide * 0.09 * sin(t * 7 + seed) * t + wide * 0.06 * t, top + high * t]; });
  l.poly([...left, ...right.slice().reverse()], tone[4]).poly([...spine, ...right.slice().reverse()], tone[2]);
  if (snow) for (let j = floor(top); j < top + high * cap * 1.6; j++) for (let i = floor(x - wide / 2); i < x + wide / 2; i++) { const c = l.get(i, j); if (c && (j - top) / high < cap * (0.75 + 0.75 * noise(i / 5, seed, 3))) l.dot(i, j, c === tone[2] ? snow[1] : snow[0]); }
  if (edge) l.outline(edge);
  return p.put(l);
}

/** A cloud with a flat foot, `wide` dots across. `colours` go from its top to its foot. */
export function cloud(p, x, foot, wide, colours, edge = null, seed = 1) {
  const l = p.layer(), n = max(3, round(wide / 9));
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, r = wide / n * (0.55 + 0.55 * sin(PI * t) + 0.25 * hash(i, seed, 3, 1)); l.oval(x - wide / 2 + wide * t, foot - r * 0.75, r, r * 0.9, colours[0]); }
  l.each((c, i, j) => (j > foot ? null : c)); for (let j = round(foot) + 1; j < p.h; j++) for (let i = 0; i < p.w; i++) l.px[j * p.w + i] = null;
  const was = l.layer().put(l); colours.slice(1).forEach((c, k) => { const up = round((colours.length - 1 - k) * max(2, wide / 16)); l.each((old, i, j) => (was.has(i, j - up - 1) && was.has(i - 1, j - up) ? c : old)); });
  if (edge) l.outline(edge);
  return p.put(l);
}

/** A fir, `high` dots tall, lit from the left. `leaf` is shades() of its green. */
export function pine(p, x, foot, high, leaf, { trunk = leaf[0], edge = null, snow = null } = {}) {
  const l = p.layer(), tiers = max(2, round(high / 6));
  l.rect(x, foot - 3, max(1, round(high / 14)), 4, trunk);
  for (let i = tiers - 1; i >= 0; i--) {
    const y1 = foot - 2 - (tiers - 1 - i) * ((high - 4) / (tiers + 0.6)), r = (high * 0.3 * (i + 1.4)) / (tiers + 0.4), y0 = y1 - (high / tiers) * 1.35;
    l.poly([[x + 0.5, y0], [x + 0.5 + r, y1 - 1], [x + r * 0.5, y1], [x + 0.5, y1 - 1], [x + 1 - r * 0.5, y1], [x + 0.5 - r, y1 - 1]], (u, v) => (u > x + r * 0.15 ? leaf[1] : v > y1 - 2 ? leaf[2] : leaf[3]));
    if (snow) l.line([[x + 0.5, y0], [x + 0.5 - r * 0.8, y1 - 2]], snow);
  }
  if (edge) l.outline(edge);
  return p.put(l);
}

/** Short level lines on water, closer together far off. `colours` are picked in turn. */
export function glints(p, y0, y1, colours, seed = 1, { n = 60, where = () => true, x0 = 0, x1 = p.w } = {}) {
  for (let i = 0; i < n; i++) { const t = hash(i, 5, seed, 2) ** 1.4, y = round(y0 + t * (y1 - y0)), x = round(x0 + hash(i, 6, seed, 2) * (x1 - x0)), long = round(2 + t * 9 * (0.5 + hash(i, 7, seed, 2))); for (let k = 0; k < long; k++) if (where(x + k, y)) p.dot(x + k, y, colours[i % colours.length]); }
  return p;
}

const ROWS = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25], [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75], [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25]];
/** A 60% keyboard from above, `key` dots to a key (4 or more), so 15 keys wide and 5 deep. `caps`, `mods` and `body` are shades(). `accent` is for Esc and Enter. */
export function keyboard(p, x, y, key, { caps, mods = caps, accent = mods, body, edge }) {
  const l = p.layer(), pad = max(1, round(key / 3));
  l.rect(x, y, key * 15 + pad * 2, key * 5 + pad * 2, body[3]).rect(x, y, key * 15 + pad * 2, 1, body[5]);
  ROWS.forEach((row, j) => { let at = 0; row.forEach((u, i) => { const c = (j === 0 && i === 0) || (j === 2 && i === row.length - 1) ? accent : u > 1 && u < 6 ? mods : caps, a = round(x + pad + at * key), b = round(x + pad + (at + u) * key) - 1, t = y + pad + j * key; l.rect(a, t, b - a, key - 1, c[2]).rect(a, t, b - a, max(1, key - 2), c[4]).rect(a, t, b - a, 1, c[5]); at += u; }); });
  if (edge) l.outline(edge);
  return p.put(l);
}

/** One keycap from the front and a little above, `n` dots wide at its foot (8 or more). */
export function keycap(p, x, y, n, tone, edge) {
  const l = p.layer(), high = round(n * 0.8), dip = max(1, round(n * 0.18)), top = round(n * 0.46);
  l.poly([[x + dip, y], [x + n - dip, y], [x + n, y + high], [x, y + high]], tone[2]);
  l.poly([[x + dip, y + top], [x + n - dip, y + top], [x + n, y + high], [x, y + high]], tone[3]);
  l.rect(x + dip, y, n - dip * 2, top, tone[5]).rect(x + dip + 1, y + 1, max(1, n - dip * 2 - 2), max(1, top - 2), tone[4]);
  if (edge) l.outline(edge);
  return p.put(l);
}

/** A keyboard switch from the front, `n` dots wide (10 or more): stem, top and bottom housing, two pins. */
export function mx(p, x, y, n, { stem, top, foot = top, pin = shades('#c79a4b') }, edge) {
  const l = p.layer(), k = n / 14, r = (a, b, w, h, c) => l.rect(round(x + a * k), round(y + b * k), max(1, round(w * k)), max(1, round(h * k)), c);
  r(5, 0, 4, 5, stem[4]); r(8, 0, 1, 5, stem[2]); r(4, 3, 6, 2, stem[3]);
  l.poly([[x + 2.5 * k, y + 4.5 * k], [x + 11.5 * k, y + 4.5 * k], [x + 13 * k, y + 10 * k], [x + k, y + 10 * k]], (u) => (u > x + 9 * k ? top[3] : u < x + 4 * k ? top[5] : top[4]));
  r(0, 10, 14, 1.4, foot[5]); r(1, 11, 12, 4, foot[3]); r(10, 11, 3, 4, foot[2]); r(3, 15, 1, 3, pin[4]); r(9, 15, 1, 2, pin[4]); r(6, 15, 2, 2, foot[2]);
  if (edge) l.outline(edge);
  return p.put(l);
}

/** Petals or leaves blowing about: small slanted pairs of dots. */
export function petals(p, n, colours, seed = 1, where = () => true) {
  for (let i = 0; i < n; i++) { const x = floor(hash(i, 1, seed, 4) * p.w), y = floor(hash(i, 2, seed, 4) * p.h), c = colours[i % colours.length]; if (where(x, y)) p.dots(i % 2 ? [[x, y], [x + 1, y], [x + 1, y + 1]] : [[x, y], [x + 1, y - 1], [x, y + 1]], c); }
  return p;
}

/** Points on a circle, for wheels, flowers and suns. */
export const round_ = (cx, cy, r, n, turn = 0) => Array.from({ length: n }, (_, i) => [cx + r * cos(turn + (i / n) * 2 * PI), cy + r * sin(turn + (i / n) * 2 * PI)]);
export { Pic, ceil };
