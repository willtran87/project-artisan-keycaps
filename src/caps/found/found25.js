// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, carve, paint, dist, clamp, lerp, smax, smin, smooth, egg, box, limb, cap } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { long } from '../wide/wide.js';
import { every, paw } from '../parts.js';
import { metal, longMetal, sunk, flat, above, path, edge, less, spun, disc, line, poly, rect, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, round, PI } = Math;

// --- Aconic: Goo -------------------------------------------------------------
// A plain key with a lump of slime poured over it: round eyes, a wide grin with a row of teeth, a fat tongue, and drips down all sides.

/** Where the slime ends on the sides: [angle in degrees, height], going round from the right (0) over the back (90). */
const GOO_HEM = [-180, 0.72, -163, 0.42, -150, 0.5, -132, 0.76, -114, 0.6, -104, 0.4, -94, 0.52, -82, 0.6, -70, 0.26, -60, 0.1, -50, 0.26, -43, 0.7, -36, 0.62, -24, 0.3, -14, 0.36, 2, 0.7, 18, 0.5, 36, 0.4, 54, 0.6, 72, 0.44, 88, 0.62, 108, 0.36, 124, 0.6, 142, 0.42, 158, 0.52, 180, 0.72];
const hem = (a, h) => { let i = 2; while (i < h.length - 2 && h[i] < a) i += 2; const t = clamp((a - h[i - 2]) / (h[i] - h[i - 2])); return lerp(h[i - 1], h[i + 1], t * t * (3 - 2 * t)); };
found('aconic-goo', 'body goo mouth', { goo: 'body', mouth: 'goo' }, (x, y, z) => {
  begin();
  const far = box(x, y + 0.08, z - 0.82, 1.1, 1.12, 0.86, 0.2);
  if (far > 0.2) return far - 0.04;
  const base = cap(x, y, z, 0.62, 0.05, 0, 1);
  add(base, 0);
  // The skin of slime on the sides, thick at the drips, and the head on top of it.
  const low = hem((atan2(y, x) * 180) / PI, GOO_HEM);
  let d = smax(base - 0.1 - 0.06 * smooth(low + 0.4, low + 0.1, z), (low - z) * 0.6, 0.14);
  d = smin(d, egg(x, y - 0.1, z - 0.86, 0.86, 0.8, 0.78), 0.2);
  add(d, 1);
  const u = x - 0.1, a = abs(u);
  if (y < 0.1 && z > 0.3) {
    // The face leans back: t runs up it, n sticks out of it.
    const t = (y + 0.7) * 0.6 + (z - 1.02) * 0.8, n = (z - 1.02) * 0.6 - (y + 0.7) * 0.8, bow = t - 0.22 * u * u;
    carve(max(rect(u, bow, 0.54, 0.17, 0.13), -n - 0.22), 0.05, 2);
    add(egg(every(u, 5, 0.18), bow - 0.09, n + 0.04, 0.09, 0.09, 0.12), 1);
    const v = abs(u - 0.03);
    add((smin(box(v, t + 0.29, n + 0.03, 0.39, 0.22, 0.17, 0.15), box(v, y + 0.94, z - 0.67, 0.37, 0.17, 0.28, 0.16), 0.16) + 0.045 * smooth(0.09, 0, v)) * 0.9, 1);
    // Eyes, each in a shallow hollow.
    const e = hypot(a - 0.38, y + 0.42, z - 1.38);
    carve(e - 0.18, 0.04, 1);
    add(e - 0.15, 1);
  }
  return dist();
}, { step: 0.7, list: [
  ['Pearl on grey', { body: '#5a5a50', goo: '#dcd8d2', mouth: '#7d746a' }],
  ['Pink on teal', { body: '#2f8a92', goo: '#e2507e', mouth: '#8c1f40' }],
  ['Teal', { body: '#0f9a9c', mouth: '#075a60' }],
  ['Yellow', { body: '#f2c420', mouth: '#a8700e' }],
  ['Hot pink', { body: '#f0389a', mouth: '#97125c' }],
  ['Soft pink', { body: '#f6b8b8', mouth: '#dc6a64' }],
  ['Sky blue', { body: '#6db6dc', mouth: '#2c6d98' }],
  ['Lavender', { body: '#b0a4e0', mouth: '#6656a4' }],
] });

// --- Aiglatson Studio: Protagonist -----------------------------------------------
// An anodised key with a deep pocket in its top, open at the front and the back. A magnet holds a loose metal plate in it, which is milled
// in slanting passes: each has a dull strip along one side and is full of fine arcs.
const PLATES = [['', '#bcbfc4', '#85888e', 'stainless steel'], ['Brass', '#ccb85c', '#958135', 'brass'], ['Copper', '#d08468', '#9a5640', 'copper']];
found('aiglatson-protagonist', 'body plate strip', { strip: 'plate' }, metal((u, v) => {
  sunk(rect(u, v, 0.59, 0.69, 0.08), 0, 0.16);
  sunk(max(abs(u) - 0.33, 0.6 - abs(v)), 0, 0.17);
  if (max(abs(u) - 0.6, abs(v) - 0.7) > 0) return;
  // w goes across the passes, s along them.
  const w = (u - v) / 0.4 * 0.7071 + 0.45, q = w - round(w), s = (u + v) * 0.7071 + 0.3 * q * q;
  const cut = q > 0.26 ? 0.012 : 0.004 * sin(s * 62);
  add(smax(rect(u, v, 0.56, 0.66, 0.07), max(above() - 0.012 + cut, -above() - 0.15), 0.025), 1);
  if (q > 0.26) flat(rect(u, v, 0.55, 0.65, 0.06), 2);
}, { wx: 0.65, wy: 0.75, dish: 0, edge: 0.045, corner: 0.1 }), { list: [['Silver', '#c6c8cc'], ['Black', '#2a2a2d'], ['Mocha', '#7c4d42'], ['Sunset Orange', '#cb5631'], ['Rose Gold', '#d3a6b1']].flatMap(([name, c]) =>
  PLATES.map(([metalName, plate, strip, stuff]) => [name + (metalName && ` / ${metalName}`), { body: anod(c), plate: shiny(plate), strip: anod(strip) }, `Anodised aluminium, ${stuff} plate, magnet`])) });

// --- Aihey Studio: Taotie Pattern King Zhou ----------------------------------------
// A straight-sided block like a bronze vessel. In a sunk panel on top lies the beast's face: two great curled horns, a crest between them,
// long oval eyes, curling cheeks and snout. Scrolls and two square eyes are cut into the sides. This is the drawing of the 2.25u one.

/** Points read off a grid that is 0.79 deep to the edge of the block. */
const onBlock = (p) => p.map((q, i) => (i & 1 ? q * 1.18 : q));
/** Lines of [points, half their thickness], each with the box round it, and the distance to the nearest of them: `d` or less. */
const strokes = (list) => list.map(([p, r]) => { const xs = p.filter((_, i) => !(i & 1)), ys = p.filter((_, i) => i & 1); return [p, r, min(...xs), max(...xs), min(...ys), max(...ys)]; });
const drawn = (u, v, list, d) => {
  for (const [p, r, a, b, c, e] of list) if (hypot(max(a - u, u - b, 0), max(c - v, v - e, 0)) - r < d) d = min(d, path(u, v, p, r));
  return d;
};
/** The points of a curl round (cx, cy): from radius r at angle `from` (degrees), turning `turn` degrees inwards. */
const curl = (cx, cy, r, from, turn, inner = 0.25, n = 9) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), a = ((from + turn * t) * PI) / 180, q = r * lerp(1, inner, t); return [cx + q * cos(a), cy + q * sin(a)]; }).flat();
const TAO_HORN = onBlock([1.12, 0.4, 1.02, 0.38, 1.0, 0.46, 1.1, 0.52, 1.23, 0.46, 1.24, 0.3, 1.12, 0.23, 0.9, 0.24, 0.8, 0.36, 0.82, 0.54, 0.96, 0.68, 1.2, 0.73, 1.75, 0.73, 1.94, 0.64, 1.99, 0.46, 1.88, 0.3, 1.68, 0.23, 1.45, 0.25, 1.4, 0.38, 1.5, 0.47, 1.62, 0.42]);
const TAO_HEAD = onBlock([1.0, 0.56, 1.2, 0.6, 1.72, 0.59, 1.8, 0.48]);
const TAO_CREST = onBlock([0.4, 0.72, 0.38, 0.56, 0.26, 0.5, 0.15, 0.57, 0.24, 0.63]);
const TAO_NOSE = onBlock([0.56, 0.22, 0.57, 0.36, 0.42, 0.42, 0.24, 0.38, 0.17, 0.24, 0.28, 0.15, 0.42, 0.2]);
const TAO_BROW = onBlock([0.1, 0.03, 0.3, 0.1, 0.8, 0.09, 1.1, 0.13, 1.2, 0.06]);
const TAO_EAR = onBlock([1.52, 0.03, 1.44, -0.06, 1.55, -0.13, 1.72, -0.1, 1.86, 0.0, 1.9, 0.12]);
const TAO_CHEEK = onBlock([0.5, -0.5, 0.72, -0.4, 0.92, -0.31, 1.18, -0.3, 1.26, -0.38, 1.18, -0.47, 1.05, -0.44]);
const TAO_JAW = onBlock([0.93, -0.48, 1.05, -0.57, 1.3, -0.57, 1.54, -0.46, 1.6, -0.33, 1.48, -0.27, 1.4, -0.36]);
const TAO_LIP = onBlock([0, -0.6, 0.25, -0.61, 0.45, -0.57, 0.72, -0.55]);
const TAO_FOOT = onBlock([1.84, -0.24, 2.02, -0.2, 2.0, -0.4, 1.86, -0.42, 2.0, -0.4, 2.0, -0.57, 1.88, -0.57]);
const TAO_TEMPLE = onBlock([0.24, 0.0, 0.17, -0.12, 0.25, -0.24]), TAO_LID = onBlock([0.52, 0.0, 0.43, -0.1, 0.43, -0.2, 0.53, -0.3]);
// The grooves on the long sides, from the middle outwards, in x and z.
const SIDE_NOSE = [0.17, 0.98, 0.17, 0.72, 0.05, 0.6, 0.035, 0.14], SIDE_BROW = [0.28, 0.98, 0.3, 0.76, 0.42, 0.7], SIDE_ONE = curl(0.62, 0.82, 0.18, 150, 560), SIDE_CHEEK = [0.92, 0.98, 0.9, 0.72, 0.82, 0.5, 0.82, 0.08];
const SIDE_TWO = [1.02, 0.36, 1.08, 0.62, 1.1, 0.86, ...curl(1.28, 0.72, 0.18, 140, -500)], SIDE_THREE = [1.58, 0.98, 1.56, 0.7, ...curl(1.86, 0.78, 0.24, 190, 420)];
const SIDE_LONG = [2.18, 0.5, 1.6, 0.42, 1.2, 0.42, 1.08, 0.2, ...curl(1.28, 0.2, 0.15, 230, 330)], SIDE_LOW = [2.18, 0.34, 1.7, 0.27, 1.56, 0.16, ...curl(1.74, 0.13, 0.11, 200, 250)], SIDE_CHIN = curl(0.2, 0.16, 0.1, 200, -330), SIDE_CHIN2 = curl(0.5, 0.15, 0.1, 200, -330);

const TAO_GOLD = strokes([[TAO_HORN, 0.075], [TAO_EAR, 0.075], [TAO_CREST, 0.055], [TAO_FOOT, 0.048], [[0, 0.84, 0, 0.24], 0.07], [[0, -0.32, 0, -0.7], 0.06]]);
const TAO_MID = strokes([[TAO_NOSE, 0.058], [TAO_BROW, 0.044], [TAO_CHEEK, 0.046], [TAO_JAW, 0.046], [TAO_LIP, 0.045], [TAO_TEMPLE, 0.05], [TAO_LID, 0.035], [TAO_HEAD, 0.055]]);
const TAO_SIDE = strokes([[SIDE_NOSE, 0.028], [SIDE_BROW, 0.028], [SIDE_ONE, 0.028], [SIDE_CHEEK, 0.028], [SIDE_CHIN, 0.026], [SIDE_CHIN2, 0.026], [SIDE_TWO, 0.028], [SIDE_THREE, 0.028], [SIDE_LONG, 0.028], [SIDE_LOW, 0.028]]);

found('aihey-taotie-pattern-king-zhou', 'body ground relief gold groove eye', { relief: 'body', gold: 'relief', eye: 'gold' }, (h) => (x, y, z) => {
  begin();
  const a = abs(x), d = box(x, y, z - 0.53, h - 0.02 * z, 0.99 - 0.02 * z, 0.53, 0.05);
  if (d > 0.2) return d - 0.09;
  add(d, 0);
  if (z > 0.9) {
    // The panel and what lies in it.
    carve(max(rect(a, y - 0.02, h - 0.13, 0.9, 0.05), 0.985 - z), 0.02, 1);
    const on = (e, high, m) => add(smax(e, abs(z - 0.95) - high, 0.05), m);
    on(drawn(a, y, TAO_MID, 0.16), 0.12, 2);
    on(min(drawn(a, y, TAO_GOLD, 0.16), a * 0.8 + abs(y - 0.03) - 0.11, edge(disc(a - 0.27, y + 0.54, 0.15, 0.13), 0.038), disc(a - 0.27, y + 0.54, 0.055)), 0.15, 3);
    // The eyes: long domes, each with a slit.
    add(egg(a - 0.84, y + 0.12, z - 0.97, 0.31, 0.19, 0.2), 3);
    paint(max(disc(a - 0.84, y + 0.08, 0.11, 0.035), 1.05 - z), 1);
  }
  // The four sides.
  const long = 0.985 - abs(y) < h - a - 0.005, s = long ? a : abs(y) * 1.25 + 0.95, deep = long ? 0.94 - abs(y) : h - 0.055 - a;
  if (z < 1 && deep < 0.02) {
    if (long) {
      const e = rect(a - 0.46, z - 0.4, 0.17, 0.14, 0.08);
      paint(max(e, deep), 5);
      carve(max(edge(e - 0.02, 0.03), deep), 0.015, 4);
    }
    carve(max(drawn(s, z, TAO_SIDE, 0.1), deep), 0.015, 4);
  }
  return dist();
}, { step: 0.7, list: [
  ['White-Gold', { body: '#efe4cd', ground: coat('#e8d6b0'), relief: '#f5eedf', gold: shiny('#c98f3c'), groove: '#cfa868', eye: '#c08434' }, '3D-printed resin'],
  ['Gold', { body: shiny('#a5873c'), ground: coat('#33291a'), relief: shiny('#bf9d4c'), groove: '#2c2214' }, '3D-printed resin'],
  ['Antique-Bronze', { body: '#1e6a55', ground: coat('#124a40'), relief: '#237a62', gold: '#1c5f4e', groove: '#0c3530', eye: '#2f8468' }, '3D-printed resin'],
  ['Gold-Silver', { body: shiny('#7b8084'), ground: coat('#33383c'), relief: shiny('#9a9fa3'), gold: shiny('#c7a02e'), groove: '#24282b', eye: '#c29a34' }, '3D-printed resin'],
  ['Copper with verdigris', { body: shiny('#b0683a'), ground: coat('#4b9a83'), relief: shiny('#c27a48'), groove: '#4a2c1c' }, '3D-printed resin'],
] });

// --- Aihey Studio: A Square Orange ------------------------------------------------
// A tangerine that grew square: a dimpled peel torn off all round, higher at the corners and white inside, and the peeled fruit bulging
// out of it, with white threads between the segments and white shreds on them.
found('aihey-a-square-orange', 'body flesh pith', {}, (x, y, z) => {
  begin();
  const ax = abs(x), ay = abs(y), q = (ax ** 6 + ay ** 6) ** (1 / 6), far = max(q - 1.05, z - 1.45);
  if (far > 0.3) return far;
  // The fruit: a square dome with a hollow in the middle, pinched in between the segments.
  const s = (ax ** 3.4 + ay ** 3.4) ** (1 / 3.4), r = hypot(x, y), a = (atan2(y, x) + 0.2 + 0.12 * sin(atan2(y, x) * 3)) * 9 / (2 * PI), f = abs(a - round(a)) * 2 * PI * r / 9;
  let d = (hypot(s / 0.95, max(0, z - 0.5) / 0.86) - 1) * 0.78 + 0.075 * smooth(0.3, 0, r);
  if (d < 0.12) d += 0.06 * smooth(0.11, 0, f) * smooth(0, 0.2, r);
  add(max(d, 0.25 - z), 1);
  if (abs(d) < 0.05) {
    const shred = noise(x * 6 + 3, y * 6, z * 6, 3) * 0.6 + noise(x * 13, y * 13 + 5, z * 13, 8) * 0.4;
    if (f < 0.022 + 0.02 * smooth(0.3, 0, r) || r < 0.07 || shred > 0.625) paint(-1, 2);
  }
  // The peel.
  const torn = 0.1 * (noise(x * 6, y * 6, 1, 5) - 0.5) + 0.16 * (noise(x * 2.2 + 7, y * 2.2, 2, 6) - 0.5);
  const lip = 0.72 + 0.26 * smooth(1.1, 1.75, (ax + ay) / max(q, 0.1)) + torn, wall = q - 0.985 + 0.02 * z;
  let p = smax(smax(wall, z - lip, 0.04), -z, 0.04);
  if (p < 0.06) p += 0.014 * noise(x * 11, y * 11, z * 11, 9);
  p = smax(p, min(0.9 - s, z - 0.4) * 0.9, 0.04);
  add(p, wall < -0.055 ? 2 : 0);
  return dist() * 0.9;
}, { step: 0.7, list: [
  ['Orange', { body: '#fb8626', flesh: '#e88f24', pith: '#fbe9d4' }],
  ['Green', { body: '#1f7f3c', flesh: '#e08a22', pith: '#f7efdc' }],
] });

// --- Akko: Silicone Praise --------------------------------------------------------
// A white key whose sides flow up into the outline of a hand; in it sits a soft pink fist with its thumb up.
const PRAISE = [[-0.19, 0.64, 0.12, 0.35, 0.225], [-0.46, 0.5, -0.06, 0.16, 0.2], [-0.62, 0.26, -0.21, -0.07, 0.19], [-0.64, 0, -0.38, -0.25, 0.215], [0.48, 0.26, 0.57, 0.58, 0.225]];
found('akko-silicone-praise', 'body hand', {}, (x, y, z) => {
  begin();
  const H = 1.14 - 0.04 * y;
  let o = min(disc(x - 0.4, y - 0.02, 0.34, 0.38), disc(x - 0.05, y + 0.3, 0.6, 0.46), disc(x - 0.38, y + 0.46, 0.34, 0.31));
  for (const f of PRAISE) o = min(o, line(x, y, f[0], f[1], f[2], f[3], f[4]));
  const t = clamp(z / H), foot = rect(x, y, 1, 1, 0.06), side = lerp(foot, o - 0.1, t ** 1.2) * 0.86;
  add(smax(smax(side, z - H, 0.05), -z, 0.03), 0);
  if (z < H - 0.3) return dist();
  if (dist() > 0.45) return dist() - 0.25;
  carve(max(o - 0.01, H - 0.12 - z), 0.02, 0);
  // The hand: heel, palm and ball of the thumb, then four fingers and the thumb over them.
  const n = z - H + 0.05;
  let d = min(egg(x - 0.05, y + 0.3, n, 0.6, 0.46, 0.18), egg(x - 0.38, y + 0.46, n, 0.34, 0.31, 0.21), egg(x - 0.4, y - 0.02, n, 0.34, 0.38, 0.24));
  for (const f of PRAISE) d = min(d, limb(x, y, n * 0.85, f[0], f[1], 0, f[2], f[3], 0.02, f[4]) * 0.95);
  add(max(d, -n - 0.1), 1);
  return dist();
}, { step: 0.7, list: [['White and pink', { body: '#f2f2f3', hand: { c: '#eebfbf', matte: true } }, 'Polycarbonate and food-grade silicone']] });

// --- Alveeno Caps: Paw Caps ----------------------------------------------------------
// A plain key with a cat's paw print pressed into its top: a big pad with a notch below and four toes, all shallow hollows.
found('alveeno-paw-caps', 'body pad', { pad: 'body' }, metal((u, v) => {
  const a = abs(u), big = smin(disc(a - 0.2, v + 0.49, 0.26, 0.25), disc(a, v + 0.24, 0.2, 0.22), 0.16);
  const d = min(big, disc(a - 0.21, v - 0.41, 0.195, 0.24), disc(a - 0.45, v - 0.08, 0.175, 0.22));
  carve(smax(d, -above() - 0.09, 0.09), 0.025, 1);
}, { dish: 0.03, edge: 0.07, corner: 0.14 }), { list: [
  ['Violet', { body: '#8f7fe6' }],
  ['Midnight glitter', { body: { c: '#30245f', flake: '#58d8a8', density: 0.08 } }],
  ['Clear blue', { body: { c: '#2458c4', clear: 0.5 } }],
  ['Sky blue', { body: '#43aee8' }],
  ['Sky blue and pink', { body: { c: ['#4ab2ea', '#6fb4e4', '#d99ccb'], mix: 'marble' } }],
  ['Turquoise', { body: { c: '#22c6b0', clear: 0.3 } }],
  ['Purple', { body: { c: '#b567c0', clear: 0.4 } }],
  ['Yellow', { body: '#f8d021' }],
  ['Clear red', { body: { c: '#b02421', clear: 0.5 } }],
  ['Pink', { body: { c: '#e07fb6', clear: 0.3 } }],
  ['White glitter', { body: { c: '#efecf1', flake: '#c9b6dc', density: 0.05 } }],
  ['Clear pink, black pads', { body: { c: '#cf6480', clear: 0.5 }, pad: '#262028' }],
  ['Pale green', { body: '#e4e9cb' }],
  ['Lavender glitter', { body: { c: '#c4bcf2', flake: '#9fe8e4', density: 0.05 } }],
  ['Pale yellow', { body: '#efe984' }],
  ['Grey glitter', { body: { c: '#b9beba', clear: 0.5, flake: '#a4ecc8', density: 0.05 } }],
] });

// --- Anthony Works: Mini Kohaku ---------------------------------------------------------
// A coloured frame with a rivet in each corner and a plate slid into it from behind. A koi swims in the plate: cut into it, with the ridge
// of its back left standing and spots in the color of the frame. A strip like a mountain range closes the front below. For 1u the fish is
// smaller and turned upwards; the wide one has a longer plate with the same fish larger and level.
const KOI_BODY = [-0.79, 0.2, -0.74, 0.31, -0.6, 0.36, -0.35, 0.3, 0, 0.21, 0.25, 0.19, 0.45, 0.25, 0.56, 0.33, 0.61, 0.27, 0.46, 0.08, 0.22, -0.09, 0, -0.16, -0.22, -0.14, -0.45, -0.05, -0.68, 0.06];
const KOI_TAIL = [0.54, 0.29, 0.52, 0.42, 0.62, 0.45, 0.64, 0.52, 0.71, 0.53, 0.74, 0.64, 0.79, 0.52, 0.75, 0.38, 0.62, 0.25];
const KOI_FINS = [[-0.38, 0.26, -0.27, 0.39, -0.14, 0.45, -0.11, 0.37, -0.16, 0.22], [-0.48, -0.03, -0.44, -0.23, -0.37, -0.29, -0.3, -0.21, -0.28, -0.08]];
const KOI_SPOTS = [[-0.21, 0.05, 0.12, 0.05, 0.17, -0.06, 0.08, -0.14, -0.01, -0.12, -0.06, -0.05, -0.2, -0.04], [-0.24, 0.135, -0.15, 0.21, -0.07, 0.15, 0.02, 0.2, 0.1, 0.12], [-0.55, -0.01, -0.36, 0.08, -0.28, 0.04, -0.28, -0.11, -0.41, -0.08],
  [0.29, 0.06, 0.5, 0.2, 0.54, 0.14, 0.42, 0.0, 0.33, 0.01], [0.23, 0.13, 0.46, 0.25, 0.49, 0.22, 0.34, 0.14]];
const koiBox = { wx: 0.88, wy: 0.79, cy: 0.02, high: 1.1, tilt: 0, dish: 0, edge: 0.05, corner: 0.14 };
/** What is on the top: `pocket` is half the width of the opening, `turn`, `k` and the middle (cu, cv) are how the fish lies in the plate. */
const kohakuTop = (u, v, end, pocket, turn, k, cu, cv) => {
  const a = abs(u);
  sunk(edge(rect(u, v, end - 0.07, 0.72, 0.09), 0.018), 0, 0.022);
  add(egg(a - end + 0.16, abs(v) - 0.62, above(), 0.07, 0.07, 0.06), 0);
  sunk(rect(u, v - 1, pocket + 0.05, 1.56, 0.1), 0, 0.2);
  // The plate, with a bar across its back edge.
  const lift = 0.01 + 0.05 * smooth(0.67, 0.69, v) + 0.014 * smooth(-0.38, -0.4, v);
  add(smax(rect(u, v - 0.15, pocket - 0.01, 0.66, 0.05), max(above() - lift, -above() - 0.24), 0.02), 1);
  if (a > pocket || v > 0.68 || v < -0.4) return;
  const [p0, q0] = spun(u, v, turn, cu, cv), p = p0 / k, q = q0 / k + 0.2;
  const fish = min(poly(p, q, KOI_BODY), poly(p, q, KOI_TAIL), poly(p, q, KOI_FINS[0]), poly(p, q, KOI_FINS[1]));
  if (fish > 0.1) return;
  const back = path(p, q, [-0.44, 0.16, -0.15, 0.1, 0.22, 0.09, 0.42, 0.18, 0.56, 0.31], 0.024);
  carve(max(less(fish, back) * k, -above() - 0.06), 0.01, 2);
  let s = disc(p + 0.56, q - 0.19, 0.1, 0.1);
  for (const o of KOI_SPOTS) s = min(s, poly(p, q, o) - 0.012);
  add(smax(max(s, -back - 0.004) * k, abs(above() + 0.05) - 0.045, 0.02), 3);
};
/** The strip along the foot of the front: `w` half its width, with a peak in the middle and one at each end. */
const range = (x, y, z, w) => {
  if (y > -0.7 || z > 0.6) return;
  const a = abs(x) / w, d = max(abs(x) - w, z - 0.27 - 0.13 * abs(a * 2 - 1));
  carve(max(edge(d - 0.02, 0.022), y + 0.86), 0.01, 0);
  paint(max(d, y + 0.8), 1);
};
/** Every finish, small and wide: name, frame, plate, and the plate in the shade of the cut. */
const KOHAKU = [['Reseda Green', '#587f69', '#dba283', '#b97b5c'], ['Champagne Gold', '#e6b996', '#ec7a45', '#bf5428'], ['Mocha Mousse', '#533c33', '#dedde3', '#adaab2'], ['Yale Blue', '#23509c', '#e4e5e9', '#b0b4bd'],
  ['Maroon Berry', '#83234a', '#e6e5e9', '#b4b0b8'], ['Autumn Lilac', '#a98aad', '#ded7d4', '#b2a9a8'], ['Amethyst Purple', '#6c58ab', '#dcd7de', '#aea7b4'], ['Smoke Gray', '#7e7c7a', '#e0d8d4', '#b3a9a5'],
  ['Beloved Pink', '#f6c4d0', '#f9859b', '#d65b75'], ['Beloved White', '#eff1f4', '#f78fa5', '#d4647e'], ['British Racing Green', '#214334', '#dcc075', '#b2924a'], ['Imperial Red', '#c41c1e', '#e0bb72', '#b68f48'], ['Lunar Black', '#3a322f', '#ddbe76', '#b3924b']];
found('anthony-mini-kohaku', 'body plate cut spot', { cut: 'plate', spot: 'body' }, metal((u, v) => kohakuTop(u, v, 0.88, 0.59, 25, 0.71, 0.04, 0.07), { ...koiBox, sides: (x, y, z) => range(x, y, z, 0.66) }), {
  wide: longMetal((u, v, end) => kohakuTop(u, v, end, end - 0.54, 0, 1, 0, 0.2), { ...koiBox, sides: (x, y, z) => range(x, y, z, 1.76) }),
  list: ['', ' 2.25u'].flatMap((size) => KOHAKU.map(([name, body, plate, cut]) => [name + size, { body: { c: body, matte: true }, plate: { c: plate, matte: true }, cut, spot: body }])),
});
