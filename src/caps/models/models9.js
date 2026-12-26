// The second half of the 40 begun in models8.js.

import './models7.js';
import './models8.js';
import { cord, rope } from './models6.js';
import {
  begin, add, melt, carve, paint, swell, dist, smax, clamp, smooth, smin,
  ball, egg, box, limb, disc, rect, line, poly, slab, cap, tube,
} from '../../render/sdf.js';
import { every, square, pointEar } from '../parts.js';
import { noise } from '../../render/noise.js';
import { model, MORE, C, S, wedge } from './models2.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, PI } = Math;

/** Rounded stones piled up: 0 in the cracks, 1 on top of each stone. */
const cobbles = (x, y, z, w) => {
  const row = floor(z / w), u = (x + y * 0.9) / w + (row & 1) * 0.5;
  return clamp(1.5 - 2.4 * hypot(u - round(u), z / w - row - 0.5));
};

// --- BrewCaps: Pain ------------------------------------------------------------------
// A maze round a crucifix on top of a hill. A skull yawns out of the front between a brick tower on
// one corner and piled cobbles on the other; a small head hides on the left, a bald one on the right.

const CROSS = [0.12, -0.46, 0.12, 0.08, 0.36, 0.08, 0.36, 0.3, 0.12, 0.3, 0.12, 0.54, -0.12, 0.54, -0.12, 0.3, -0.36, 0.3, -0.36, 0.08, -0.12, 0.08, -0.12, -0.46];
const MAZE = [
  [0.24, -0.46, 0.24, -0.06], [0.24, -0.06, 0.5, -0.06], [0.37, -0.46, 0.37, -0.2], [0.5, 0.06, 0.5, 0.42], [0.24, 0.42, 0.5, 0.42], [0.24, 0.42, 0.24, 0.62],
  [-0.24, -0.34, -0.24, -0.06], [-0.24, -0.06, -0.5, -0.06], [-0.37, -0.46, -0.37, -0.2], [-0.5, 0.06, -0.5, 0.42], [-0.24, 0.42, -0.5, 0.42], [-0.24, 0.42, -0.24, 0.62],
];

model('103e3080', 'BrewCaps', 'Pain', 'body maze tower skull socket tooth head figure', { maze: 'body', tower: 'body', skull: 'body', socket: 'body', tooth: 'skull', head: 'skull', figure: 'skull' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.14, 0, 0.94), 0);
  if (dist() > 0.5) return dist() - 0.36;
  // Cobbles up the back and, heaped, on the front right corner.
  const p = (-x - y) * 0.7071, q = (x - y) * 0.7071;
  if (x > 0 && y < 0) melt(limb(q, p, z, 1.12, 0, 0, 0.84, 0, 0.86, 0.22, 0.13), 0.06, 0);
  if (dist() < 0.1 && z < 0.92 && (y > 0.5 || q > 0.86 || (x < 0 && z < 0.42 + 0.3 * y))) swell(0.07 * cobbles(x, y, z + 0.04, 0.17));
  if (z > 0.7) {
    let d = min(abs(rect(x, y - 0.06, 0.63, 0.59, 0.06)), abs(poly(x, y, CROSS))) - 0.036;
    for (const [ax, ay, bx, by] of MAZE) d = min(d, line(x, y, ax, ay, bx, by, 0.032));
    add(slab(d, z, 0.8, 1.05, 0.015), 1);
    // The figure on the cross, and a turret on the far wall.
    add(min(limb(x, y, z, 0, -0.4, 0.98, 0, 0.18, 1.02, 0.055, 0.09), limb(abs(x), y, z, 0.04, 0.2, 1.03, 0.36, 0.2, 1.02, 0.05), ball(x, y - 0.37, z - 1.05, 0.095)), 7);
    add(box(x - 0.05, y - 0.68, z - 1.04, 0.13, 0.09, 0.13, 0.05), 1);
  }
  if (y < -0.2) {
    // Skull: its crown runs in under the maze, its jaw rests on the desk.
    const w = z * 0.925 + (y + 1) * 0.38, h = (-y - 1 + 0.41 * z) * 0.925, u0 = x - 0.14;
    carve(egg(u0, w - 0.46, h - 0.04, 0.6, 0.46, 0.17), 0.06, 0);
    const u = u0 * 0.98 + (w - 0.5) * 0.18, v = (w - 0.5) * 0.98 - u0 * 0.18, au = abs(u);
    add(egg(u, v - 0.24, h + 0.04, 0.41, 0.28, 0.34), 3);
    melt(egg(u, v - 0.05, h - 0.06, 0.3, 0.12, 0.24), 0.06, 3);
    add(egg(u, v + 0.42, h - 0.04, 0.31, 0.12, 0.29), 3);
    melt(limb(au, v, h, 0.3, -0.3, 0, 0.35, 0, -0.04, 0.08, 0.07), 0.06, 3);
    carve(egg(au - 0.17, v - 0.21, h - 0.28, 0.13, 0.11, 0.17), 0.03, 4);
    carve(egg(u, v - 0.07, h - 0.3, 0.05, 0.06, 0.1), 0.02, 4);
    carve(egg(u, v + 0.21, h - 0.2, 0.29, 0.16, 0.28), 0.03, 4);
    const i = every(u, 5, 0.095);
    add(egg(i, v + 0.055, h - 0.24 + u * u, 0.046, 0.055, 0.06), 5);
    add(egg(i, v + 0.35, h - 0.22 + u * u, 0.048, 0.05, 0.07), 5);
  }
  if (p > 0.4) {
    // The tower: courses of brick stepping up to a round top, a door at its foot.
    const w = 0.44 - 0.3 * clamp(z), t = smax(max(abs(q) - w, p - 1.34 + 0.44 * z), z - 0.74, 0.06) * 0.85;
    const row = floor(z / 0.105), e = q / 0.17 + (row & 1) * 0.5;
    add(t + (t < 0.05 ? 0.035 * clamp(1 - min(abs(z / 0.105 - round(z / 0.105)) * 0.105, abs(e - round(e)) * 0.17 + 0.008) / 0.026) : 0), 2);
    add(egg(q, p - 0.88, z - 0.76, 0.14, 0.14, 0.16), 2);
    carve(max(abs(q) - 0.085, abs(z - 0.2) - 0.17, 0.98 - p), 0.02, 4);
  }
  if (x < -0.3) {
    // The small head in its hollow.
    carve(egg(x + 0.82, y - 0.14, z - 0.56, 0.2, 0.36, 0.28), 0.05, 0);
    add(egg(x + 0.7, y - 0.14, z - 0.56, 0.19, 0.18, 0.21), 6);
    carve(ball(x + 0.88, abs(y - 0.14) - 0.075, z - 0.58, 0.045), 0.02, 4);
  } else if (x > 0.3) {
    // The bald one, with the hill folded round it.
    const r = hypot(y - 0.02, z - 0.46), h = (x - 1 + 0.4 * z) * 0.925;
    if (dist() < 0.1 && r > 0.4 && y > -0.4) swell(0.035 * sin(r * 40));
    add(egg(y - 0.02, z - 0.46, h, 0.42, 0.4, 0.2), 6);
  }
  return max(dist(), -z);
}, { step: 0.72 });

// --- Fraktal Kaps: Xayru ------------------------------------------------------------------
// An owl's mask filling a pillow of clear resin: big discs round the eyes, a plated crown, a thin
// beak running down to the point of the chin, and feathers just showing underneath.

const MASK = [0, 0.94, 0.62, 0.9, 0.74, 0.76, 0.7, 0.14, 0.5, -0.2, 0.2, -0.52, 0, -0.66];
const XEYE = [0.1, -0.16, 0.17, 0.1, 0.33, 0.29, 0.74, 0.5, 0.63, 0.1, 0.5, -0.08, 0.32, -0.16];

model('e9fccec6', 'Fraktal Kaps', 'Xayru', 'body face beak eye collar shell', { shell: 'body', collar: 'beak' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.4, 1.12, 0.34, 0.4), 0);
  if (z < 0.36) paint(-1, 5);
  if (n > 0) {
    const sag = n + 0.16 * x * x + 0.1 * v * v;
    // Neck feathers fan out under the chin.
    const a = atan2(x, -(v - 0.1)), s = 0.24, i = round(clamp(a / s, -5, 5)) * s;
    add(limb(x, v, n, 0.36 * sin(i), 0.1 - 0.36 * cos(i), 0.2, 0.86 * sin(i), 0.1 - 0.96 * cos(i), 0.2, 0.11, 0.14), 4);
    const mask = poly(ax, v, MASK) - 0.14, r = disc(ax - 0.4, v - 0.1, 0.4, 0.38);
    add(slab(mask, sag, 0, 0.42, 0.12), 1);
    // The discs are dished, with a rolled rim.
    carve(max(egg(ax - 0.4, v - 0.1, sag - 0.56, 0.42, 0.4, 0.22), mask + 0.05), 0.06, 1);
    melt(hypot(max(r, -r * 0.6), sag - 0.39) - 0.03, 0.08, 1);
    const e = poly(ax, v, XEYE);
    melt(hypot(max(e, 0), sag - 0.32) - 0.03, 0.03, 1);
    add(smax(e, abs(sag - 0.29) - 0.15, 0.04), 3);
    // Crown plates down to between the eyes, then the beak.
    const w = 0.15 - 0.1 * clamp((0.7 - v) / 0.5);
    add(slab(max(ax - w, 0.02 - v, v - 0.9) + 0.02 * clamp(1 - abs(abs(v - 0.62) - 0.12) / 0.03), sag, 0.2, 0.46, 0.05), 2);
    add(limb(x, v, sag, 0, 0.1, 0.42, 0, -0.76, 0.4, 0.06, 0.04), 2);
  }
  return dist();
}, { step: 0.8 });

// --- Level caps: Joy Boy -----------------------------------------------------------------------
// A square block with a temple lion's face: flat stub horns, heavy brows over narrow eyes, a grin
// from cheek to cheek and big ears.

model('c835aea8', 'Level caps', 'Joy Boy', 'body brow horn eye nose lip tooth mouth', { brow: 'body', horn: 'body', nose: 'body', lip: 'brow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.12, 1.12, 0.24, 0.14), 0);
  // Ears with a deep shell.
  add(egg(ax - 0.94, v - 0.24, n + 0.06, 0.16, 0.32, 0.24), 0);
  carve(egg(ax - 1.06, v - 0.26, n - 0.12, 0.1, 0.19, 0.14), 0.04, 0);
  if (n > -0.5) {
    add(box(ax - 0.44, v - 0.9, n - 0.02, 0.21, 0.13, 0.24, 0.08), 2);
    // Brows roll down to the nose; the eyes are slits under them.
    melt(egg((ax - 0.42) * 0.97 - (v - 0.6) * 0.24, (v - 0.6) * 0.97 + (ax - 0.42) * 0.24, n - 0.2, 0.42, 0.22, 0.25), 0.05, 1);
    melt(egg(ax - 0.76, v - 0.4, n - 0.16, 0.15, 0.17, 0.15), 0.05, 1);
    add(egg(ax - 0.42, v - 0.3, n - 0.24, 0.27, 0.15, 0.17), 3);
    melt(limb(x, v, n, 0, 0.62, 0.26, 0, 0.46, 0.34, 0.12, 0.12), 0.05, 1);
    add(egg(x, v - 0.26, n - 0.4, 0.17, 0.16, 0.17), 4);
    melt(egg(ax - 0.17, v - 0.1, n - 0.32, 0.13, 0.11, 0.13), 0.04, 1);
    // Cheeks above the mouth.
    melt(egg((ax - 0.52) * 0.95 - (v - 0.04) * 0.3, (v - 0.04) * 0.95 + (ax - 0.52) * 0.3, n - 0.24, 0.28, 0.14, 0.17), 0.04, 1);
    // The grin.
    const g = v + 0.34 - 0.42 * x * x;
    melt(smax(egg(x, g, n - 0.2, 0.84, 0.27, 0.22), ax - 0.76, 0.1), 0.06, 5);
    carve(egg(x, g - 0.01, n - 0.42, 0.56, 0.15, 0.24), 0.04, 7);
    melt(tube(ax, v, n, [0, -0.64, 0.36, 0.09, 0.4, -0.54, 0.33, 0.09, 0.72, -0.16, 0.22, 0.05]), 0.06, 5);
    const w = every(x, 6, 0.17);
    add(box(w, g - 0.085, n - 0.34 + 0.2 * x * x, 0.08, 0.07, 0.08, 0.03), 6);
    add(box(w, g + 0.075, n - 0.33 + 0.2 * x * x, 0.08, 0.065, 0.08, 0.03), 6);
    melt(egg(x, v + 0.82, n - 0.2, 0.36, 0.13, 0.13), 0.1, 0);
  }
  return dist();
}, { step: 0.9, defaults: { tooth: '#ece8dc', mouth: '#241820' } });

// --- Rath: Sapling ------------------------------------------------------------------------------------
// A tree stump of a child: a smooth, grained face, black eyes set wide apart, a small smile low
// down and a crown of blunt, broken-off wood along the back.

model('76bcff01', 'Rath', 'Sapling', 'body moss eye mouth', { moss: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.12, 0.4, 0.24), 0);
  // The crown: thick stumps, tallest in the middle.
  for (const [px, py, h, r] of [[-0.62, 0.42, 1.16, 0.21], [-0.3, 0.5, 1.3, 0.24], [0.08, 0.5, 1.47, 0.25], [0.42, 0.52, 1.28, 0.21], [0.66, 0.42, 1.13, 0.19]]) melt(limb(x, y, z, px, py - 0.1, 0.7, px, py, h, r, r), 0.04, 0);
  if (z > 1.24 - 0.2 * x * x + 0.05 * sin(x * 21)) paint(-1, 1);
  const eyes = ball(ax - 0.57, v + 0.02, n - 0.27, 0.235);
  if (dist() < 0.06 && eyes > 0.08) swell(0.007 * sin(x * 32 + 7 * noise(x * 2.4, v * 1.1, z, 4)) * noise(x * 6, v * 1.6, z * 2, 6) ** 0.7);
  if (n > 0) {
    // Heavy lids over the eyes, and a broad, barely raised nose.
    melt(tube(ax, v, n, [0.24, 0.24, 0.36, 0.05, 0.48, 0.34, 0.33, 0.08, 0.78, 0.26, 0.24, 0.05]), 0.08, 0);
    melt(limb(x, v, n, 0, 0.4, 0.22, 0, -0.3, 0.29, 0.14, 0.13), 0.2, 0);
    carve(ball(ax - 0.57, v + 0.02, n - 0.37, 0.26), 0.04, 0);
    add(eyes, 2);
    // A small, pleased smile.
    carve(tube(ax, v, n, [0, -0.7, 0.41, 0.05, 0.18, -0.66, 0.41, 0.045, 0.32, -0.56, 0.4, 0.025]), 0.03, 3);
    melt(limb(ax, v, n, 0, -0.81, 0.36, 0.14, -0.79, 0.36, 0.05, 0.03), 0.06, 0);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#141216' } });

// --- Nightcaps: Lunar Allium ---------------------------------------------------------------------------------
// A head of garlic: fat cloves round the bottom that draw in to a neck and end in blunt fingertips.

model('1db68868', 'Nightcaps', 'Lunar Allium', 'body neck groove', { neck: 'body', groove: 'body' }, (x, y, z) => {
  const a = atan2(y, x), r = hypot(x, y);
  begin();
  // Eight cloves of uneven width, each with its own tip.
  const lobe = abs(cos(a * 4 + 0.6 * sin(a * 2 + 1))), bump = 1 - lobe ** 0.6;
  const w = z < 0.42 ? 1 - 1.1 * (0.42 - z) ** 2 : 0.35 + 0.65 * (0.5 + 0.5 * cos(PI * clamp((z - 0.42) / 1.0))), up = clamp((z - 0.5) / 0.9);
  add(smax((r - w * (1 - (0.11 + 0.17 * up) * bump * clamp(r * 3 - 0.2))) * 0.62, (z - 1.68 + 0.26 * bump) * 0.6, 0.1), z > 1.2 - 0.16 * lobe ? 1 : 0);
  if (z > 1.2) carve(egg(x, y, z - 1.72, 0.14, 0.14, 0.26), 0.08);
  if (lobe < 0.15 + 0.12 * up && z < 1.1) paint(-1, 2);
  return max(dist(), -z);
}, { step: 0.6 });

// --- Just Another Keymaker: Peek -----------------------------------------------------------------------------------
// A little horned toad sitting on the desk: a wide head with its chin in the air, an eye bulging on
// each side, a long crest down its back between two rows of studs.

model('39457e95', 'Just Another Keymaker', 'Peek', 'body spike eye', { spike: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Rump, haunches and belly go right down to the desk.
  add(egg(x, y - 0.3, z - 0.4, 0.8, 0.74, 0.62), 0);
  melt(egg(x, y - 0.05, z - 0.1, 0.88, 0.86, 0.34), 0.16, 0);
  melt(egg(ax - 0.7, y - 0.4, z - 0.36, 0.3, 0.46, 0.4), 0.08, 0);
  // Head: blunt snout, jaw as broad as the body.
  melt(egg(x, y + 0.26, z - 0.62, 0.8, 0.62, 0.46), 0.1, 0);
  melt(egg(x, y + 0.62, z - 0.62, 0.54, 0.4, 0.3), 0.14, 0);
  // Front legs with three toes each.
  add(limb(ax, y, z, 0.68, -0.2, 0.42, 0.82, -0.6, 0.12, 0.2, 0.13), 0);
  const f = every(ax - 0.82, 3, 0.14);
  add(limb(f, y, z, 0, -0.62, 0.1, 0, -0.9 + 1.2 * (ax - 0.82) ** 2, 0.06, 0.075, 0.07), 0);
  if (y < 0.3) {
    // The mouth droops from the snout back to below the eyes.
    const lip = z - 0.62 + 0.3 * (y + 1.0) - 0.12 * (1 - clamp(ax * 2.2)) ** 2;
    if (y < -0.2) { carve(max(abs(lip) - 0.022, y + 0.24), 0.05, 0); if (dist() < 0.1) swell(0.045 * clamp(1 - abs(lip - 0.08) / 0.09)); }
    carve(egg(ax - 0.13, y + 0.9, z - 0.84, 0.045, 0.05, 0.04), 0.03, 0);
    carve(ball(ax - 0.66, y + 0.38, z - 0.86, 0.25), 0.05, 0);
    add(ball(ax - 0.55, y + 0.36, z - 0.79, 0.205), 2);
    melt(tube(ax, y, z, [0.34, -0.6, 0.95, 0.05, 0.4, -0.36, 1.06, 0.08, 0.56, -0.1, 0.96, 0.07]), 0.08, 0);
  }
  // The crest, highest in the middle, and the studs.
  if (z > 0.6) {
    add(tube(x, y, z, [0, -0.02, 1.02, 0.09, 0, 0.26, 1.12, 0.1, 0, 0.62, 1.02, 0.09, 0, 0.92, 0.78, 0.05]), 1);
    const j = clamp(round((y - 0.4) / 0.3), -1, 1) * 0.3 + 0.4;
    add(limb(ax, y, z, 0.36, j, 0.98 - 0.6 * (j - 0.16) ** 2, 0.42, j + 0.03, 1.08 - 0.6 * (j - 0.16) ** 2, 0.135, 0.07), 1);
  }
  return max(dist(), -z);
}, { step: 0.8, defaults: { eye: '#141216' } });

// --- Latrialum: Encapsulated -------------------------------------------------------------------------------------------
// A plain key with a picture drowned in a round-cornered window that takes up its whole top. Every
// colorway has its own picture; the ones we have are in art5.js, the rest keep a plain window.

model('5605194c', 'Latrialum', 'Encapsulated', 'body glass', { glass: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0.07, 1), 0);
  if (z > 0.78) {
    const w = rect(x, y - 0.03, 0.66, 0.66, 0.2);
    paint(w, 1);
    if (abs(w) < 0.05) swell(-0.02 * clamp(1 - abs(w) / 0.03));
  }
  return dist();
}, { step: 0.9 });

// --- Sludgekidd: Weeper -----------------------------------------------------------------------------------------------------
// The front of a skull floating to the top of a puddle: sad, slanting sockets in thick bone and a row
// of long, fat teeth. No jaw.

model('36489366', 'Sludgekidd', 'Weeper', 'body bone socket tooth', { bone: 'body', socket: 'body', tooth: 'bone' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.18, 1.02, 0.3, 0.16), 0);
  if (dist() < 0.04 && n < 0.24) swell(0.03 * noise(x * 6, y * 6, z * 6, 3));
  if (n > 0) {
    // p runs across each socket and q along it, from the brow out and down to the cheek.
    const sag = n + 0.12 * x * x, p = (ax - 0.46) * 0.86 + (v - 0.22) * 0.5, q = (v - 0.22) * 0.86 - (ax - 0.46) * 0.5, e = disc(p, q, 0.15, 0.3);
    add(smax(e - 0.15, abs(sag - 0.27) - 0.18, 0.16), 1);
    melt(smax(egg(x, v - 0.1, sag - 0.24, 0.44, 0.4, 0.24), v - 0.46 + 0.5 * (0.16 - ax), 0.06), 0.1, 1);
    melt(egg(x, v + 0.16, sag - 0.27, 0.62, 0.18, 0.21), 0.1, 1);
    carve(max(e, 0.12 - n), 0.06, 2);
    // Two slits for a nose.
    carve(max(disc((ax - 0.09) * 0.94 + (v - 0.08) * 0.34, (v - 0.08) * 0.94 - (ax - 0.09) * 0.34, 0.06, 0.15), 0.2 - n), 0.04, 2);
    const i = clamp(round(x / 0.23), -2, 2), t = x - i * 0.23, len = 0.66 - 0.05 * i * i;
    add(limb(t, v, sag, 0, -0.32, 0.35, 0, -len, 0.35, 0.095, 0.125), 3);
  }
  return dist();
}, { step: 0.8 });

// --- LazyCaps: Jikininkey ----------------------------------------------------------------------------------------------------------
// A tall, pillowy lump of wrinkled skin with one long hole to look out of. A string of broken teeth
// hangs round it from ear to ear like a necklace, and below them the flesh is raw.

model('a7aae9a7', 'LazyCaps', 'Jikininkey', 'body rim hole nose tooth gum', { rim: 'body', hole: 'body', nose: 'hole', gum: 'body', tooth: 'rim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.3, 1.16, 0.38, 0.3), 0);
  // The teeth lie on a curve; jaw is the height above it.
  const jaw = v + 0.45 - 0.56 * x * x, ring = disc(x, v - 0.32, 0.19, 0.32);
  if (dist() < 0.08) {
    if (jaw > 0) swell(0.012 * sin(ring * 58 + 4 * noise(x * 3, v * 3, n * 2, 2)));
    else {
      // Raw flesh: a gum under the teeth, then lumps down to a ragged hem.
      const w = noise(x * 6, y * 6 + z * 2, z * 4, 5);
      swell(0.07 * w - 0.02);
      if (jaw > -0.2 - 0.12 * w) paint(-1, 5);
    }
  }
  if (n > 0) {
    carve(max(ring, 0.1 - n), 0.05, 2);
    melt(hypot(ring - 0.03, n - 0.42) - 0.075, 0.03, 1);
    // The rim runs down to two lumps of bone, with the nose between them.
    melt(limb(ax, v, n, 0.15, -0.02, 0.4, 0.13, -0.18, 0.4, 0.06, 0.055), 0.04, 1);
    carve(max(disc(x, v + 0.2, 0.08, 0.1), 0.26 - n), 0.03, 3);
  }
  // Teeth like broken shells, straight round the corners of the cap.
  if (n > -0.6) {
    const i = clamp(round(x / 0.23), -4, 4), a = i * 0.23, t = 0.56 * a * a, at = 0.43 - 0.62 * max(0, abs(a) - 0.4) ** 1.4;
    const p = x - a, q = v + 0.47 - t, h = n - at;
    melt(tube(ax, v, n, [0, -0.56, 0.36, 0.09, 0.36, -0.49, 0.36, 0.09, 0.88, -0.12, 0.1, 0.08]), 0.06, 5);
    add(smax(max(abs(p) - 0.105 - 0.35 * q, -q - 0.15 + abs(p) * 0.7), hypot(p * 0.72, q * 0.8, h) - 0.145, 0.04) * 0.85, 4);
  }
  return dist();
}, { step: 0.78 });

// --- Win Keys: Booger -----------------------------------------------------------------------------------------------------------------------
// A melted face slapped on a plain block: goggling eyes close together, bags under them, a long drip
// from the nose and a grin of torn strings from cheek to cheek.

model('cf588177', 'Win Keys', 'Booger', 'body eye pupil snot mouth face', { mouth: 'body', snot: 'eye', face: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.04, 0.24, 0.14), 0);
  if (n > -0.2) {
    // The face, sagging over the edges in lobes.
    const a = atan2(x, v), r = square(x * 1.02, v) + 0.05 * sin(a * 9 + 1) + 0.03 * sin(a * 5);
    melt(smax(r - 0.88, abs(n - 0.12 + 0.12 * (x * x + v * v)) - 0.26, 0.2), 0.03, 5);
    const g = v + 0.44 - 0.34 * x * x;
    for (const [px, py, R] of [[-0.36, 0.3, 0.3], [0.32, 0.31, 0.26]]) {
      const p = x - px, q = v - py, d = hypot(p, q);
      // Lid above, two bags below.
      melt(limb(p, q, n, -R * 0.9, R * 1.0, 0.28, R * 0.7, R * 1.25, 0.3, 0.08), 0.08, 5);
      melt(max(hypot(d - R * 1.2, n - 0.34) - 0.045, q), 0.05, 5);
      melt(max(hypot(d - R * 1.6, n - 0.3) - 0.035, q + 0.05), 0.05, 5);
      carve(egg(p, q, n - 0.5, R * 1.1, R * 1.1, 0.24), 0.04, 4);
      add(egg(p, q, n - 0.32, R * 0.82, R * 0.82, 0.2), 1);
      paint(max(hypot(p - (px < 0 ? 0.04 : -0.03), q) - R * 0.4, 0.3 - n), 2);
    }
    melt(limb(x, v, n, -0.02, 0.36, 0.34, 0.03, 0.04, 0.44, 0.08, 0.13), 0.08, 5);
    // The grin, with strings of skin left across it.
    carve(max(smax(abs(g) - 0.2, ax - 0.68, 0.14), 0.2 - n), 0.05, 4);
    const s = clamp(round((x + 0.02) / 0.22), -2, 2), t = x + 0.02 - s * 0.22 - 0.03 * sin(s * 4 + v * 5);
    melt(limb(t, g, n, 0, 0.2, 0.32, 0, -0.2, 0.32, 0.04 + 0.12 * abs(g)), 0.05, 5);
    melt(tube(ax, v, n, [0, -0.66, 0.3, 0.07, 0.4, -0.58, 0.3, 0.07, 0.74, -0.26, 0.2, 0.05]), 0.07, 5);
    add(limb(x, v, n, 0.05, -0.04, 0.52, 0.09, -0.34, 0.5, 0.055, 0.105), 3);
  }
  return dist();
}, { step: 0.75 });

// --- Artkey: Raiju -------------------------------------------------------------------------------------------------------------------------------------
/** A strand of hair: 1 along its back, 0 in the groove to the next one. */
const strand = (p) => { const f = p - floor(p) - 0.5; return 1 - 4 * f * f; };
/////////// The thunder beast. A mask of thick fur hangs over the top two thirds: brows sweeping up and out from a snub
// nose with a ringed bridge, whiskers curving round under it, small slanted eyes between them, four short horns
// along the crown. Below it a dark mouth with fangs over a fat roll of a lip, a braid and a ribbed clasp on
// each side, and pebbles along the front edge.

model('34323b6a', 'Artkey', 'Raiju', 'body brow eye gem ring nose horn mouth tusk lip braid paw bead crown', { brow: 'body', nose: 'brow', ring: 'body', horn: 'gem', tusk: 'horn', lip: 'horn', braid: 'horn', paw: 'ring', bead: 'brow', gem: 'eye', crown: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const hull = wedge(x, y, z, 0.88, 0.26, 1.12, 0.02, 0.2);
  if (hull > 0.8) return hull - 0.65;
  add(hull < 0.1 ? hull - 0.05 * strand((y > ax ? x : y) * 4.5 + 0.4 * sin(z * 7)) * smooth(0.1, 0.4, z) + 0.02 : hull, 13);
  if (z > 0.8) add(min(limb(ax, y, z, 0.32, 0.56, 1.1, 0.33, 0.6, 1.44, 0.13, 0.05), limb(ax, y, z, 0.78, 0.46, 1.0, 1.0, 0.56, 1.22, 0.14, 0.035)), 6);
  if (n > -0.35) {
    // The mask. Fur flows up and out above the eyes and round under the nose below them.
    const mask = egg(x, v - 0.24, n - 0.03, 0.97, 0.62, 0.48), up = v > 0.08 + 0.4 * ax;
    add(mask < 0.12 ? mask - 0.06 * strand(up ? atan2(v - 0.05, ax + 0.1) * 5.6 + 0.2 * sin(ax * 9) : (v - 0.5 * x * x) * 7.6 + 0.3 * sin(ax * 8)) + 0.02 : mask, 0);
    if (n > 0) {
      // Brows and the fur below the eyes, thicker than the rest.
      const fan = (px, py, t, l, h, up) => {
        const c = cos(t), s = sin(t), p = (ax - px) * c + (v - py) * s, q = (v - py) * c - (ax - px) * s - 0.25 * p * p, d = egg(p, q, n - 0.42 + 0.26 * ax, l, h, 0.17);
        add(d < 0.1 ? d - 0.05 * strand(q * 8.5 - up * p * 1.6) + 0.01 : d, 1);
      };
      fan(0.42, 0.46, 0.42, 0.42, 0.17, 1);
      fan(0.46, 0.06, 0.12, 0.4, 0.13, -1);
      const p = (ax - 0.38) * 0.93 + (v - 0.22) * 0.36, q = (v - 0.22) * 0.93 - (ax - 0.38) * 0.36;
      carve(egg(p, q, n - 0.56, 0.25, 0.11, 0.17), 0.03, 1);
      add(egg(p, q, n - 0.41, 0.19, 0.08, 0.1), 2);
      // Nose: three rings for a bridge, a drooping tip, a nostril on either side.
      add(egg(x, every(v - 0.34, 3, 0.115), n - 0.5, 0.085, 0.065, 0.1), 5);
      add(limb(x, v, n, 0, 0.12, 0.52, 0, -0.06, 0.62, 0.11, 0.165), 5);
      melt(ball(ax - 0.16, v + 0.05, n - 0.54, 0.11), 0.04, 5);
      carve(ball(ax - 0.12, v + 0.14, n - 0.62, 0.05), 0.02, 5);
      // The third eye, standing on end.
      add(hypot(disc(x, v - 0.7, 0.13, 0.17), n - 0.4) - 0.055, 4);
      add(egg(x, v - 0.7, n - 0.38, 0.11, 0.16, 0.12), 3);
    }
    if (v < 0.1) {
      add(egg(x, v + 0.46, n - 0.1, 0.62, 0.2, 0.22), 7);
      add(limb(ax, v, n, 0.34, -0.3, 0.38, 0.32, -0.56, 0.44, 0.08, 0.02), 8);
      add(limb(ax, v, n, 0.52, -0.22, 0.32, 0.5, -0.48, 0.38, 0.09, 0.02), 8);
      add(tube(ax, v, n, [0, -0.68, 0.34, 0.16, 0.26, -0.68, 0.32, 0.155, 0.5, -0.72, 0.24, 0.1]) - 0.015 * strand(x * 9), 9);
      add(tube(ax, v, n, [0, -0.86, 0.32, 0.08, 0.3, -0.86, 0.29, 0.08, 0.46, -0.88, 0.22, 0.06]), 9);
      // Braids, plaited like an ear of wheat, and the clasps outside them.
      const s = (v + 0.5) * 0.99 - (ax - 0.63) * 0.13, t = (ax - 0.63) * 0.99 + (v + 0.5) * 0.13, d = egg(t, s, n - 0.22, 0.12, 0.38, 0.17);
      add(d < 0.1 ? d - 0.04 * strand(s * 9 + abs(t) * 7) : d, 10);
      const e = box(ax - 0.9, v + 0.36, n - 0.0, 0.13, 0.3, 0.24, 0.07);
      add(e < 0.1 ? e - 0.05 * strand((v * 0.85 + ax * 0.6 - n * 0.3) * 7) + 0.01 : e, 11);
      add(ball(ax - 0.74, v + 0.05, n - 0.26, 0.075), 12);
      add(ball(ax - 0.68, v + 0.2, n - 0.3, 0.06), 12);
      const i = clamp(round(x / 0.25), -3, 3), k = sin(i * 2.4), l = cos(i * 4.1);
      add(egg(x - i * 0.25 - 0.03 * l, v + 0.94 - 0.04 * k, n - 0.14 + 0.1 * x * x, 0.15 + 0.02 * l, 0.13 + 0.025 * k, 0.2) + 0.03 * noise(x * 9, v * 9, 0, 1), 12);
    }
  }
  return dist();
}, { step: 0.66, defaults: { mouth: '#1c1014' } });

// --- Artkey: Goodoo --------------------------------------------------------------------------------------------------------------------------------------------
// A round leather pillow slashed open from side to side and sewn up again with fat thread. Out of the gash lolls
// a big smooth tongue: pointed on the right, broad on the left, where its rim rolls up into a curl that stands
// clear of the cap. A little round eye peeps out on either side of it.

const GOODOO_CURL = cord([
  // along the gash, across it, above the skin, radius
  0.72, -0.2, 0.0, 0.03, 0.5, -0.32, 0.04, 0.045, 0.2, -0.45, 0.07, 0.06, -0.12, -0.53, 0.11, 0.08, -0.42, -0.5, 0.17, 0.1, -0.68, -0.34, 0.26, 0.125,
  -0.82, -0.08, 0.36, 0.145, -0.8, 0.18, 0.45, 0.15, -0.62, 0.34, 0.48, 0.145, -0.43, 0.3, 0.42, 0.125, -0.36, 0.15, 0.32, 0.1,
], 2);
/** How far the gash gapes at u, above (1) and below (-1) its middle line. */
const goodooLip = (u, side) => (side > 0 ? 0.45 : 0.63 - 0.12 * u) * clamp(1.04 - u ** 4 * (u > 0 ? 1.6 : 0.95));

model('d1af8c7d', 'Artkey', 'Goodoo', 'body under gum tongue stitch eye curl', { under: 'body', gum: 'under', eye: 'tongue', curl: 'tongue' }, (x, y, z) => {
  begin();
  add(smax(cap(x, y, z, 0.86, 0.5, 0, 1.16), egg(x, y + 0.02, z - 0.1, 1.24, 1.24, 1.02), 0.16), 0);
  // u runs along the gash, which slopes down to the right, h is the height above the skin.
  const v0 = y * C + (z - 0.6) * S, u = x * 0.98 - v0 * 0.18, v = v0 * 0.98 + x * 0.18 - 0.02, n = (z - 0.6) * C - y * S, h = dist();
  if (v < 0) paint(-1, 1);
  if (h < 0.06) swell(0.03 * noise(x * 10, y * 10, z * 10, 2) - 0.015);
  if (n > -0.4 && h < 1) {
    const side = v < 0 ? -1 : 1, open = goodooLip(u, side), seam = abs(v) - open;
    // Inside, gathered folds run lengthwise.
    carve(max(seam, -h - 0.22), 0.06, v > 0 ? 0 : 1);
    add(smax(h + 0.12 - 0.05 * sin((v / (open + 0.12)) * 13 + 2.4 * u), seam - 0.02, 0.03), 2);
    // The skin is puckered along the edges, with a fat stitch over each pucker.
    const i = clamp(round(u / 0.24), -3, 3) * 0.24 + 0.03, e = goodooLip(i, side), near = u - i - 0.03 * side;
    melt(hypot(seam - 0.03, h + 0.03) - 0.06 - 0.012 * cos(near * 26), 0.06, v > 0 ? 0 : 1);
    add(hypot(near, max(abs(abs(v) - e - 0.03) - 0.07, 0), h - 0.06) - 0.062, 4);
    add(min(ball(u - 0.52, v - 0.17, n - 0.42, 0.14), ball(u + 0.56, v + 0.71, n - 0.6, 0.14)), 5);
    // The tongue: a hollow, knobbly blade, climbing to the left, inside a smooth rim that grows into the curl.
    const t = clamp((0.72 - u) / 1.12), blade = hypot(u - 0.72 + 1.12 * t, v + 0.2 - 0.12 * t) - 0.02 - 0.4 * t, rise = 0.2 * t * t, flat = abs(h - rise) - 0.07;
    add(smax(blade, blade < 0.1 && flat < 0.1 ? flat - 0.05 * noise(u * 12, v * 12, 0, 3) : flat - 0.025, 0.05) * 0.8, 3);
    melt(rope(u, v, h, GOODOO_CURL, 0.03), 0.03, 6);
  }
  return dist();
}, { step: 0.62 });

// --- Artkey: Amu --------------------------------------------------------------------------------------------------------------------------------------------------------
// An old grump of great thought: a head like an egg in a cup, the top half of it all bare brain. Heavy brows
// press down on slit eyes, wrinkles run in rings round the snout, two small hands hold up the jowls and a drop
// hangs from the nose. The cup is his own neck, thick rolls of skin, with stubby feet sticking out at the corners.

/** Directions out of the middle of the head, pushed out to its surface: x, v, n, radius, ... */
const amuHead = (p) => { const q = []; for (let i = 0; i < p.length; i += 4) { const k = 1 / hypot(p[i] / 0.84, p[i + 1] / 0.86, p[i + 2] / 0.64); q.push(p[i] * k, p[i + 1] * k, p[i + 2] * k, p[i + 3]); } return cord(q, 2); };
const AMU_FOLDS = [
  [0.15, 0.16, 0.6, 0.12, 0.17, 0.36, 0.55, 0.14, 0.26, 0.52, 0.45, 0.13, 0.41, 0.48, 0.42, 0.13, 0.46, 0.32, 0.46, 0.12, 0.38, 0.22, 0.52, 0.1],
  [0.13, 0.66, 0.36, 0.13, 0.3, 0.74, 0.28, 0.13, 0.52, 0.66, 0.24, 0.14, 0.66, 0.46, 0.28, 0.13, 0.7, 0.24, 0.34, 0.13, 0.62, 0.1, 0.44, 0.1],
  [0.13, 0.88, 0.08, 0.13, 0.36, 0.88, 0.0, 0.14, 0.62, 0.78, 0.0, 0.14, 0.82, 0.52, 0.04, 0.14, 0.9, 0.24, 0.08, 0.13, 0.88, 0.0, 0.14, 0.11],
  [0.13, 0.86, -0.26, 0.13, 0.4, 0.84, -0.3, 0.14, 0.7, 0.62, -0.26, 0.14, 0.88, 0.34, -0.22, 0.14, 0.92, 0.1, -0.16, 0.12],
  [0.13, 0.62, -0.56, 0.13, 0.34, 0.6, -0.56, 0.13, 0.58, 0.42, -0.54, 0.13, 0.76, 0.2, -0.5, 0.12],
].map(amuHead);
const AMU_BROW = amuHead([0.05, -0.08, 0.66, 0.1, 0.22, 0.02, 0.64, 0.13, 0.42, 0.1, 0.56, 0.14, 0.62, 0.06, 0.46, 0.13, 0.78, -0.08, 0.34, 0.1]);

model('92cb74d4', 'Artkey', 'Amu', 'body brain brow eye nose beard robe drip', { brain: 'body', beard: 'body', nose: 'brow', robe: 'brow', brow: 'body', drip: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The cup: rolls of skin that hug the head, higher at the back than under the chin, on a square foot.
  const h = egg(x, v, n, 0.84, 0.86, 0.64), roll = z - 0.12 * y + 0.03 * sin(x * 4 + y * 3);
  add(smin(cap(x, y, z, 0.92, 0.5, 0, 0.46), smax(h - 0.16, abs(z - 0.3) - 0.3 - 0.12 * y, 0.14), 0.12), 6);
  melt(limb(ax, y, z, 0, -0.84, 0.2, 0.62, -0.8, 0.22, 0.17, 0.18), 0.12, 6);
  if (dist() < 0.1) swell((0.06 * abs(sin(roll * 14 + 0.5)) - 0.03) * smooth(0, 0.15, z));
  melt(egg(ax - 0.76, y + 0.8, z - 0.06, 0.25, 0.22, 0.2), 0.1, 0);
  // The head.
  if (h > 0.35) { add(h - 0.15, 0); return max(dist(), -z); }
  add(h, 0);
  if (v > -0.25 || n < 0) {
    add(h - 0.02, 1);
    for (const f of AMU_FOLDS) add(rope(ax, v, n, f), 1);
  }
  if (n > -0.1 && v < 0.5) {
    // Jowls and snout, wrinkled in rings round the nose.
    const r = hypot(ax * 0.9, v + 0.36), ring = 0.014 * sin(r * 40);
    melt(egg(ax - 0.56, v + 0.3, n - 0.34, 0.27, 0.28, 0.2) - ring, 0.1, 5);
    melt(egg(x, v + 0.5, n - 0.42, 0.42, 0.27, 0.2) - ring, 0.08, 5);
    // The wide mouth, its corners turned down, and the lip below it.
    carve(max(abs(v + 0.66 - 0.35 * x * x + 0.9 * x * x * x * x) - 0.03, ax - 0.4, 0.36 - n), 0.03, 5);
    melt(tube(ax, v, n, [0, -0.77, 0.46, 0.08, 0.24, -0.75, 0.44, 0.08, 0.42, -0.68, 0.36, 0.06]), 0.02, 0);
    carve(egg(ax - 0.3, v + 0.21, n - 0.7, 0.2, 0.12, 0.14), 0.05, 0);
    add(egg((ax - 0.3) * 0.94 + (v + 0.21) * 0.34, (v + 0.21) * 0.94 - (ax - 0.3) * 0.34, n - 0.57, 0.19, 0.1, 0.12), 3);
    add(rope(ax, v, n, AMU_BROW), 2);
    melt(limb(x, v, n, 0, 0.0, 0.66, 0, -0.32, 0.66, 0.07, 0.08), 0.03, 2);
    add(egg(x, v + 0.42, n - 0.64, 0.2, 0.12, 0.13), 4);
    add(egg((x - 0.28) * 0.8 - (v + 0.55) * 0.6, (v + 0.55) * 0.8 + (x - 0.28) * 0.6, n - 0.6, 0.12, 0.17, 0.12), 7);
    // Hands under the jowls, three fingers each.
    add(egg(ax - 0.5, v + 0.68, n - 0.42, 0.17, 0.14, 0.13), 5);
    add(limb(every(ax - 0.47, 3, 0.1), v, n, 0, -0.72, 0.48, 0, -0.82, 0.46, 0.055, 0.045), 5);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#ece6d4' } });

// --- Artkey: Skudu -------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A skull on life support. It looks out of a square window that takes up the whole front, its thick,
// wrinkled frame running along the edge of the key; hoses are packed in round it, valves stick out of
// the frame and the bottom edge drips.

const KNOBS = [0.0, 0.88, 1.72, 2.5, -2.5, -1.72, -0.88];

model('ed508524', 'Artkey', 'Skudu', 'body hood skull hole eye tube berry knob neck drip', { hood: 'body', knob: 'body', neck: 'tube', berry: 'eye', drip: 'berry', skull: 'hood' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  let ax = abs(x), w = v + 0.03;
  begin();
  add(wedge(x, y, z, 0.88, 0.36, 1.08, 0.24, 0.3), 0);
  if (dist() < 0.06) swell(0.024 * sin((x + y) * 9 + z * 14 + 5 * noise(x * 3, y * 3, z * 3, 1)));
  // Valves sticking out all round.
  const a = atan2(x, w);
  for (const k of KNOBS) {
    if (abs(a - k) > 0.6 && abs(a - k) < 5.7) continue;
    const s = sin(k), c = cos(k), out = x * s + w * c, over = x * c - w * s, r = hypot(over, n - 0.1);
    const edge = 1.02 / max(abs(s), abs(c)) ** 0.45;
    add(smax(r - 0.17 - 0.014 * sin(atan2(over, n - 0.1) * 12), abs(out - edge) - 0.12, 0.03), 8);
    add(smax(r - 0.21, abs(out - edge - 0.13) - 0.055, 0.05), 7);
  }
  if (n > -0.1) {
    const q = 0.55 * square(x, w) + 0.45 * hypot(x, w) - 0.83;
    carve(max(q, 0.04 - n), 0.04, 3);
    add(hypot(q - 0.07, (n - 0.28) * 0.8) - 0.14 - 0.014 * sin(a * 11 + 2.5 * sin(a * 5) + 9 * q), 1);
    // Goo along the bottom of the frame, hanging in drips.
    const i = every(x, 5, 0.27), j = round((x - i) / 0.27);
    add(limb(i, w, n, 0, -0.83, 0.36, 0, -0.96 - 0.07 * (j & 1), 0.28, 0.145, 0.13), 9);
    if (q > 0.15) return dist(); // nothing inside the window is nearer than its frame
    x /= 1.2; ax /= 1.2; w /= 1.2;
    // Ribbed hoses: two down each side of the skull and one over the top.
    const rib = 0.024 * abs(sin((v + 0.6 * ax) * 26));
    add(tube(ax, w, n, [0.24, 0.56, 0.1, 0.11, 0.5, 0.42, 0.18, 0.12, 0.55, 0.12, 0.14, 0.1]) - rib, 5);
    add(tube(ax, w, n, [0.56, -0.08, 0.12, 0.11, 0.48, -0.3, 0.2, 0.12, 0.3, -0.5, 0.14, 0.11]) - rib, 5);
    add(limb(x, w, n, 0.02, 0.62, 0.16, 0.02, 0.4, 0.26, 0.1) - rib, 5);
    add(egg(x, w - 0.46, n - 0.36, 0.3, 0.09, 0.11) - 0.05 * noise(x * 11, w * 11, 1, 2), 6);
    // The skull: no lower jaw, wide cheekbones, a frown.
    add(egg(x, w - 0.2, n - 0.14, 0.52, 0.34, 0.33), 2);
    melt(egg(ax - 0.38, w + 0.06, n - 0.3, 0.15, 0.09, 0.13), 0.08, 2);
    melt(box(x, w + 0.24, n - 0.22, 0.22, 0.24, 0.21, 0.09), 0.1, 2);
    melt(limb(ax, w, n, 0.05, 0.14, 0.49, 0.48, 0.32, 0.36, 0.08, 0.06), 0.03, 2);
    carve(egg((ax - 0.28) * 0.93 + (w - 0.06) * 0.36, (w - 0.06) * 0.93 - (ax - 0.28) * 0.36, n - 0.48, 0.19, 0.12, 0.18), 0.03, 3);
    add(ball(ax - 0.27, w - 0.05, n - 0.34, 0.105), 4);
    carve(max(poly(ax, w, [0, -0.02, 0.1, -0.24, 0.02, -0.21]), 0.28 - n), 0.02, 3);
    const t = every(x, 5, 0.1);
    add(egg(t, w + 0.46, n - 0.39, 0.046, 0.09, 0.06), 2);
  }
  return dist();
}, { step: 0.68, defaults: { hole: '#161013' } });

// --- Goldenstar Keycap: Solunar -------------------------------------------------------------------------------------------------------------------------------------------------------------
/////////// A block split down the middle by a seam. Left, a bird: a plume with beads on its upper edge sweeps from the
// corner down to a big hooked beak with a tusk in it. Right, a lion: a rolled brow, a snub nose and a mouth
// that roars off to one side. Flat dots on the crown, curls with a pearl in each round the cheeks and sides.

/** Where the curls sit: on the cheeks (x, v), on the sides (y, z) and behind (x, z). */
const CURLS = [
  [0.92, 0.4, 0.95, -0.06, 0.86, -0.54],
  [-0.62, 0.28, -0.2, 0.52, 0.2, 0.2, 0.3, 0.68, 0.66, 0.36, 0.62, 0.86, 0.02, 0.92, -0.2, 0.08],
  [0, 0.34, 0.42, 0.62, 0.76, 0.26, 0, 0.88, 0.8, 0.94, 0.38, 0.12],
];
const LION_LIP = [[-0.04, -0.33], [0.2, -0.33], [0.36, -0.2], [0.5, -0.03], [0.7, -0.05], [0.8, -0.22], [0.72, -0.42], [0.54, -0.64], [0.4, -0.72], [0.2, -0.61], [-0.04, -0.62]];
const LION_MOUTH = LION_LIP.flat(), LION_RIM = LION_LIP.flatMap(([a, b], i) => [a, b, 0.46 - 0.16 * a * a, i > 1 && i < 6 ? 0.075 : 0.06]);
const BEAK = [-0.1, 0.24, 0.06, 0.2, 0.26, 0.02, 0.6, -0.08, 0.7, -0.22, 0.62, -0.38, 0.42, -0.32, 0.22, -0.36, 0.08, -0.54, -0.1, -0.56];
const CHIN = [-0.1, -0.64, 0.2, -0.56, 0.5, -0.5, 0.62, -0.58, 0.52, -0.8, 0.28, -1.0, -0.1, -1.04];

model('f19caa45', 'Goldenstar Keycap', 'Solunar', 'body right crest brow eye pupil beak lip fang spot mouth', { crest: 'right', beak: 'right', brow: 'body', lip: 'brow', fang: 'lip', spot: 'eye', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, L = x < 0, m = L ? 0 : 1;
  begin();
  const hull = wedge(x, y, z, 0.95, 0.24, 1.3, 0.22, 0.22);
  if (hull > 0.75) return hull - 0.55;
  add(hull, m);
  if (hull < 0.12) {
    const face = n > -0.04, list = CURLS[face ? 0 : y > ax ? 2 : 1], a = face || y > ax ? ax : y, b = face ? v : z;
    let r = 0.36, t = 0;
    if (!(L && face)) for (let i = 0; i < list.length; i += 2) { const p = a - list[i], q = b - list[i + 1], d = hypot(p, q); if (d < r) { r = d; t = atan2(q, p); } }
    if (r < 0.36) swell(0.11 * max(strand(r / 0.2 + t / (2 * PI)), clamp(1.7 - r / 0.075)) * smooth(0.36, 0.25, r));
    // Hair on the crown, parted at the seam.
    if (v > 0.25 && ax < 0.56) swell(0.055 * strand(ax * 4.6 - 0.75 * sin((v - 0.2) * 5.4) + 0.5) * smooth(0.25, 0.4, v) * smooth(0.56, 0.44, ax));
  }
  if (v > 0.5 && z > 1.05 && y < 0.86) {
    let s = 9;
    for (const [p, q, r] of L ? [[0.34, 0.7, 0.07], [0.54, 0.96, 0.08], [0.26, 0.98, 0.075]] : [[0.38, 0.55, 0.06], [0.54, 0.65, 0.07], [0.75, 0.72, 0.075], [0.36, 0.73, 0.065], [0.7, 0.98, 0.08], [0.44, 0.97, 0.075]]) s = min(s, hypot(ax - p, v - q) - r);
    add(smax(s, abs(hull - 0.02) - 0.05, 0.04), 9);
  }
  if (n > -0.1) {
    if (L) {
      const u = -x;
      // Feathers on the cheek, one behind the other.
      for (const [p, q, t, h] of [[0.7, 0.04, 0.5, 0.16], [0.66, -0.66, -0.2, 0.12], [0.68, -0.3, 0.12, 0.2]]) {
        const a = (u - p) * cos(t) + (v - q) * sin(t), b = (v - q) * cos(t) - (u - p) * sin(t) - 0.5 * a * a, d = limb(a, b, n, 0, 0, h, 0.38, 0, h - 0.06, 0.2, 0.06);
        add(d < 0.1 ? d - 0.04 * strand(b * 7 / (1.2 - 1.6 * clamp(a, 0, 0.4)) + 0.5) : d, 0);
      }
      carve(egg(u - 0.5, v - 0.14, n - 0.46, 0.22, 0.15, 0.16), 0.04, 0);
      melt(tube(u, v, n, [0.1, 0.1, 0.42, 0.06, 0.44, -0.02, 0.36, 0.07, 0.8, 0.1, 0.18, 0.05]), 0.05, 0);
      add(ball(u - 0.52, v - 0.15, n - 0.33, 0.155), 4);
      // The plume.
      add(tube(u, v, n, [0.86, 0.96, 0.24, 0.17, 0.74, 0.68, 0.34, 0.17, 0.46, 0.41, 0.42, 0.11, 0.04, 0.24, 0.48, 0.07]), 2);
      for (const p of [0.6, 0.72]) carve(limb(u, v, n, p, p + 0.1, 0.52, p + 0.12, p - 0.12, 0.5, 0.03, 0.02), 0.04, 2);
      for (const [p, q, r] of [[0.55, 0.64, 0.11], [0.4, 0.52, 0.105], [0.25, 0.42, 0.095], [0.11, 0.33, 0.075]]) add(ball(u - p, v - q, n - 0.42, r), 2);
      // Beak, tusk and the lower half of the beak.
      add(max(smax(poly(u, v, BEAK) - 0.02, (n + 0.5 * u - 0.72 + 0.5 * (v + 0.2) ** 2) * 0.88, 0.1), -n, -u), 6);
      carve(egg(u - 0.28, v + 0.15, n - 0.62, 0.08, 0.055, 0.14), 0.04, 6);
      add(max(egg(u - 0.2, v + 0.54, n - 0.2, 0.42, 0.14, 0.24), -u), 10);
      add(max(smax(poly(u, v, CHIN) - 0.02, (n + 0.4 * u - 0.58 - 0.4 * (v + 0.64)) * 0.86, 0.1), -n, -u), 6);
      add(tube(u, v, n, [0.44, -0.3, 0.42, 0.11, 0.52, -0.44, 0.48, 0.1, 0.64, -0.66, 0.46, 0.02]), 8);
    } else {
      carve(egg(x - 0.42, v - 0.13, n - 0.46, 0.23, 0.17, 0.16), 0.04, 1);
      melt(tube(x, v, n, [0.24, 0.0, 0.38, 0.05, 0.44, -0.05, 0.36, 0.06, 0.68, 0.12, 0.26, 0.05]), 0.05, 1);
      add(ball(x - 0.43, v - 0.14, n - 0.33, 0.16), 4);
      // The brow: rolls of hair, the last one the fattest.
      for (const [p, q, r] of [[0.12, 0.3, 0.1], [0.26, 0.36, 0.115], [0.41, 0.41, 0.125], [0.57, 0.47, 0.14], [0.72, 0.55, 0.15]]) add(ball(x - p, v - q, n - 0.44 + 0.3 * p * p, r), 3);
      // Nose.
      add(max(egg(x, v + 0.06, n - 0.44, 0.19, 0.17, 0.25), -x), 1);
      melt(ball(x - 0.2, v + 0.11, n - 0.44, 0.12), 0.03, 1);
      carve(ball(x - 0.14, v + 0.19, n - 0.62, 0.07), 0.02, 1);
      // The roaring mouth, its fangs inside the lip.
      const e = poly(x, v, LION_MOUTH);
      carve(max(e, 0.12 - n, -x), 0.04, 10);
      add(max(tube(x, v, n, LION_RIM), -x), 7);
      add(tube(x, v, n, [0.47, -0.12, 0.4, 0.08, 0.56, -0.2, 0.46, 0.1, 0.7, -0.2, 0.46, 0.06, 0.78, -0.13, 0.42, 0.02]), 8);
      add(limb(x, v, n, 0.35, -0.3, 0.4, 0.25, -0.5, 0.46, 0.09, 0.025), 8);
      add(limb(x, v, n, 0.42, -0.66, 0.36, 0.46, -0.5, 0.42, 0.085, 0.035), 8);
    }
    paint(max(hypot(ax - (L ? 0.52 : 0.43), v - 0.13) - 0.04, 0.4 - n), 5);
  }
  // The seam.
  if (ax < 0.03 && dist() < 0.05) swell(-0.05 * clamp(1 - ax / 0.026));
  return dist();
}, { step: 0.7, defaults: { mouth: '#1c1418' } });

// --- Jelly Key: Cat Knights ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A kitten as round as it is tall: a big head in a sewn hood with a button for a visor, sitting on
// a body puffed up in quilted squares.

model('4f7b5c58', 'Jelly Key', 'The Dream Walkers – Cat Knights (2022/08/06)', 'body patch hood ear button rim face eye shine nose trim zip paw pom', { patch: 'hood', ear: 'hood', button: 'body', rim: 'button', face: 'patch', nose: 'trim', zip: 'paw', pom: 'patch', paw: 'eye', shine: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Quilted squares in three rows, laid like bricks round the sides.
  const side = ax > abs(y) ? y : x, q = z / 0.27, j = floor(q), p = side / 0.34 + (j & 1) * 0.5, i = floor(p);
  add(wedge(x, y, z, 0.88, 0.3, 0.94, 0.16, 0.24), (i + j) & 1 ? 1 : 0);
  if (dist() < 0.1) swell(0.06 * clamp(3 * min(p - i, 1 - p + i, q - j, 1 - q + j)) ** 0.6 - 0.02);
  if (z > 0.3) {
    // The head, hood pulled down to the eyes.
    const g = egg(x, v - 0.26, n - 0.02, 0.93, 0.68, 0.54), edge = v - 0.17 - 0.12 * x * x;
    add(g, 6);
    add(smax(g - 0.045, -edge, 0.03), 2);
    pointEar(ax, y, z, 0.64, 0.38, 1.14, 0.34, 0.46, 0.22, 2, 3);
    add(ball(x + 0.06, y - 0.52, z - 1.32, 0.23) - 0.06 * noise(x * 9, y * 9, z * 9, 2), 13);
  }
  if (n > -0.1) {
    add(egg(ax - 0.36, v + 0.02, n - 0.46, 0.23, 0.22, 0.14), 7);
    add(ball(ax - 0.29, v - 0.06, n - 0.58, 0.065), 8);
    add(egg(x, v + 0.12, n - 0.56, 0.07, 0.05, 0.05), 9);
    // Teeth, or a fringe, round the edge of the hood.
    if (ax < 0.86) add(ball(every(x, 9, 0.19), v - 0.17 - 0.12 * x * x, n - 0.56 + 0.4 * x * x, 0.08), 10);
    // The visor, a coat button as big as an eye, and a smaller one sewn on opposite.
    const tilt = n - 0.32 * (0.42 - x) - 0.1 * (0.34 - v), d = hypot(x - 0.42, v - 0.36);
    add(slab(d - 0.35, tilt, 0.2, 0.62, 0.06), 5);
    carve(slab(d - 0.25, tilt, 0.56, 0.9, 0.02), 0.03, 4);
    paint(max(d - 0.255, 0.3 - n), 4);
    add(limb(abs(x - 0.42) - 0.09, v, tilt, 0, 0.27, 0.56, 0, 0.45, 0.56, 0.05), 8);
    add(egg(x + 0.44, v - 0.42, n - 0.42, 0.19, 0.14, 0.12), 4);
    add(limb(x, v, n, -0.52, 0.4, 0.54, -0.36, 0.44, 0.55, 0.035), 7);
    // Zip, paws, boots, and the claws of something hanging on to its back.
    add(box(x, v + 0.6, n - 0.26, 0.075, 0.24, 0.1, 0.03) - 0.01 * sin(v * 60), 11);
    add(egg(x, v + 0.42, n - 0.4, 0.1, 0.1, 0.08), 11);
    add(egg(ax - 0.62, v + 0.44, n - 0.28, 0.2, 0.17, 0.18), 12);
    add(egg(ax - 0.62, v + 0.94, n - 0.16, 0.24, 0.16, 0.2), 12);
  }
  if (x > 0.5) { const k = every(y + 0.1, 3, 0.17); add(tube(x, k, z, [0.86, 0, 1.0, 0.075, 1.0, -0.02, 0.8, 0.065, 0.96, -0.06, 0.58, 0.02]), 8); }
  return dist();
}, { name: 'The Dream Walkers: Cat Knights', step: 0.7, defaults: { eye: '#1c1a20', trim: '#e8b040' } });

// --- KB Keycraft: Hootie --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A well-read owl. Its spectacles go from one side of the cap to the other, and from there down hang
// five big feathers, veined like leaves.

model('b0890747', 'KB Keycraft', 'Hootie', 'body glasses eye pupil lid beak feather wing', { feather: 'body', wing: 'glasses', lid: 'eye', beak: 'glasses' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.08, 0.26, 0.2), 0);
  // Two tufts, and wings folded along the sides.
  melt(egg(ax - 0.62, y - 0.42, z - 1.02, 0.3, 0.3, 0.16), 0.14, 0);
  if (n < 0.1 && z < 0.86 && ax > 0.7) paint(-1, 7);
  if (dist() < 0.06) swell(0.014 * sin(ax > 0.86 ? z * 18 + y * 9 : (v - ax * 0.8) * 18));
  if (n > -0.3) {
    const w = every(x, 5, 0.37), i = round((x - w) / 0.37), sag = n + 0.1 * x * x;
    if (v < 0.2) add(egg(w, v + 0.48 - 0.03 * i * i, sag - 0.2, 0.2, 0.56, 0.2) - 0.01 * sin((v - abs(w) * 1.2) * 27) + 0.03 * clamp(1 - abs(w) / 0.035), 6);
    // Spectacles.
    const r = hypot(ax - 0.44, v - 0.34);
    add(slab(r - 0.45, n, 0, 0.42, 0.08), 1);
    add(box(x, v - 0.36, n - 0.28, 0.2, 0.13, 0.14, 0.06), 1);
    add(box(ax - 0.86, v - 0.34, n + 0.06, 0.12, 0.13, 0.34, 0.06), 1);
    carve(slab(r - 0.34, n, 0.32, 1, 0.03), 0.04, 1);
    add(egg(ax - 0.44, v - 0.34, n - 0.25, 0.33, 0.33, 0.15), 2);
    if (n > 0.3) {
      paint(hypot(ax - 0.42, v - 0.32) - 0.13, 3);
      paint(max(r - 0.33, 0.52 - v), 4);
    }
    add(smax(ax * 0.75 + abs(v + 0.02) * 0.62 - 0.13, abs(n - 0.4) - 0.16, 0.08), 5);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#e8ece8', pupil: '#1c2030' } });

// --- Win Keys: Ghoo ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A sheet with nobody under it: a tall, soft block with two deep round sockets, one a little bigger,
// and a torn hem that hangs over some rubble.

model('f53d5c46', 'Win Keys', 'Ghoo', 'body socket eye rock mouth', { socket: 'body', rock: 'body', mouth: 'body' }, (x, y, z) => {
  // Its face stands more upright than most, so it has its own lean.
  const Z = z - 0.6, v = y * 0.55 + Z * 0.835, n = Z * 0.55 - y * 0.835;
  begin();
  if (z < 0.8) add(cap(x, y, z, 0.84, 0.12, 0, 0.5) - 0.12 * noise(x * 5, y * 5, z * 6, 4) + 0.06, 3);
  // The hem is torn into points; each side is measured along its own edge.
  const u = abs(x) > abs(y) ? y : x, t = abs(u / 0.36 - round(u / 0.36)) * 2;
  const hem = 0.12 + 0.24 * t + 0.1 * noise(u * 4, 0, 0, 7);
  add(smax(smax(cap(x, y, z, 0.95, 0.34, 0, 1.34), n - 0.62, 0.3) - 0.03, hem - z, 0.05), 0);
  if (n > 0) {
    for (const [px, r] of [[-0.36, 0.27], [0.37, 0.31]]) {
      const q = v - 0.1, d = hypot(x - px, q);
      melt(hypot(max(d - r, 0), n - 0.6) - 0.05, 0.1, 0);
      carve(egg(x - px, q, n - 0.7, r, r, 0.32), 0.05, 1);
      add(egg(x - px, q, n - 0.4, r * 0.56, r * 0.62, 0.1), 2);
    }
    carve(ball(x - 0.02, v + 0.36, n - 0.66, 0.1), 0.06, 4);
  }
  return dist();
}, { step: 0.82 });

// --- haoN: Apostle -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// No jaw to speak of, only teeth: fat, smooth pods that fan out from under the nose and fill the whole lower
// half, edge to edge. Above them a pair of heavy, horned lids and a nose like a bud; under them a rolled lip.

const PODS = [[0.12, -0.18, 0.19, -0.92, 0.32, 0.13], [0.3, 0.02, 0.47, -0.92, 0.3, 0.135], [0.49, 0.1, 0.75, -0.8, 0.21, 0.135], [0.68, 0.14, 0.97, -0.55, 0.05, 0.13], [0.84, 0.18, 1.03, -0.2, -0.1, 0.09]];

model('bcc0889c', 'haoN', 'Apostle', 'body brow horn eye nose tooth lip gem', { brow: 'body', horn: 'tooth', nose: 'body', lip: 'tooth', gem: 'body', eye: 'gem' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.04, 0.2, 0.16), 0);
  if (dist() < 0.05 && v > 0.2) swell(0.012 * sin(v * 16 + 3 * sin(ax * 6)));
  if (n > -0.3) {
    // Lids like cushions, a horn at each end and one between.
    melt(limb(x, v, n, 0, 0.62, 0.08, 0, 0.2, 0.2, 0.08, 0.13), 0.14, 0);
    add(egg((ax - 0.49) * 0.97 + (v - 0.56) * 0.24, (v - 0.56) * 0.97 - (ax - 0.49) * 0.24, n - 0.18, 0.46, 0.3, 0.27), 1);
    for (const [px, py, h] of [[0.32, 0.56, 0.4], [0.58, 0.66, 0.38], [0.8, 0.6, 0.28]]) add(limb(ax, v, n, px, py, h, px * 1.04, py + 0.05, h + 0.14, 0.085, 0.045), 2);
    carve(egg((ax - 0.42) * 0.96 + (v - 0.2) * 0.26, (v - 0.2) * 0.96 - (ax - 0.42) * 0.26, n - 0.34, 0.24, 0.085, 0.16), 0.05, 0);
    add(egg((ax - 0.42) * 0.96 + (v - 0.2) * 0.26, (v - 0.2) * 0.96 - (ax - 0.42) * 0.26, n - 0.2, 0.19, 0.06, 0.1), 3);
    // The nose: a pointed bud with two slits.
    add(smax(disc(ax + 0.08, v - 0.0, 0.26, 0.3), abs(n - 0.3) - 0.18, 0.1), 4);
    carve(limb(ax, v, n, 0.05, 0.09, 0.5, 0.05, -0.12, 0.5, 0.028), 0.03, 0);
    // Teeth: t runs from root to tip, and each is fattest three quarters of the way down.
    for (const [x0, y0, x1, y1, h, r] of PODS) {
      const dx = x1 - x0, dy = y1 - y0, l = hypot(dx, dy), s = ((ax - x0) * dx + (v - y0) * dy) / l, t = clamp(s / l);
      add((hypot(((ax - x0) * dy - (v - y0) * dx) / l, n - h, s - t * l) - 0.045 - r * sin(PI * t ** 2) ** 0.6) * 0.8, 5);
    }
    // Lip: a smooth double roll each side, tied together with a bead.
    add(tube(ax, v, n, [0.1, -1.0, 0.16, 0.07, 0.5, -1.03, 0.15, 0.1, 0.92, -0.86, 0.0, 0.09]), 6);
    add(tube(ax, v, n, [0.1, -1.1, 0.1, 0.06, 0.5, -1.13, 0.1, 0.09, 0.93, -1.02, 0.02, 0.09]), 6);
    add(ball(x, v + 1.02, n - 0.2, 0.1), 7);
  }
  return max(dist(), -z);
}, { step: 0.75 });

// --- Hello Caps: Schrodinger -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A cat looking over the edge of its box, and the experiment went both ways: fur and a big raised paw
// on the left, a bare skull with a bone in its teeth on the right.

model('da595ae4', 'Hello Caps', 'Schrodinger', 'body fur ear eye shine nose mouth paw pad bone hole', { fur: 'body', ear: 'pad', paw: 'fur', pad: 'bone', shine: 'bone', hole: 'bone' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const L = x < 0, m = L ? 1 : 9;
  begin();
  add(wedge(x, y, z, 0.88, 0.1, 0.9, 0.24, 0.08), 0);
  // One ear furred, one bare.
  pointEar(ax, y, z, 0.56, 0.46, 1.06, 0.36, 0.64, 0.2, m, L ? 2 : 9);
  add(smax(wedge(x, y, z, 0.88, 0.32, 1.12, 0.46, 0.32), -0.34 - v, 0.1), m);
  if (n > 0) {
    if (L) {
      add(smax(hypot(ax - 0.5, v - 0.14) - 0.14, abs(n - 0.42) - 0.09, 0.04), 3);
      add(ball(ax - 0.46, v - 0.19, n - 0.5, 0.05), 4);
      melt(egg(ax - 0.16, v + 0.12, n - 0.46, 0.22, 0.16, 0.13), 0.06, 1);
      // The paw, as big as a cheek, pads out.
      const p = ax - 0.72, q = v + 0.42;
      add(egg(p, q, n - 0.34, 0.31, 0.34, 0.32), 7);
      add(egg(p, q + 0.08, n - 0.62, 0.14, 0.12, 0.08), 8);
      const t = clamp(round((atan2(q + 0.04, p) - 0.5) / 0.72), 0, 3) * 0.72 + 0.5;
      add(egg(p - 0.2 * cos(t), q + 0.04 - 0.2 * sin(t), n - 0.58, 0.06, 0.07, 0.07), 8);
    } else {
      // Skull: a socket with a rolled rim, a cheekbone, the mouth hanging open under it.
      carve(egg(x - 0.3, v + 0.46, n - 0.42, 0.46, 0.16, 0.3), 0.04, 6);
      melt(hypot(hypot(x - 0.42, v - 0.14) - 0.21, n - 0.46) - 0.05, 0.06, 9);
      carve(ball(x - 0.42, v - 0.14, n - 0.6, 0.2), 0.03, 10);
      add(ball(x - 0.42, v - 0.14, n - 0.3, 0.13), 10);
      melt(limb(x, v, n, 0.1, -0.12, 0.46, 0.72, -0.12, 0.32, 0.12, 0.13), 0.08, 9);
      carve(egg(x - 0.09, v - 0.01, n - 0.58, 0.045, 0.075, 0.08), 0.02, 10);
      add(egg(every(x - 0.34, 4, 0.16), v + 0.29, n - 0.46 + 0.12 * x, 0.07, 0.1, 0.09), 9);
      // And something to chew on.
      add(limb(x, v, n, 0.3, -0.5, 0.44, 0.84, -0.42, 0.42, 0.125), 9);
      add(ball(x - 0.88, v + 0.29, n - 0.4, 0.145), 9);
      add(ball(x - 0.93, v + 0.54, n - 0.38, 0.145), 9);
    }
    add(egg(x, v + 0.02, n - 0.57, 0.075, 0.05, 0.05), 5);
    carve(max(egg(x, v + 0.3, n - 0.54, 0.24, 0.09, 0.12), x), 0.02, 6);
  }
  if (ax < 0.03 && v > -0.34 && dist() < 0.05) swell(-0.035 * clamp(1 - ax / 0.022));
  return dist();
}, { step: 0.7, defaults: { eye: '#1c1a20', nose: '#2a2226', mouth: '#5a2028' } });
