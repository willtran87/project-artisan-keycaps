// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, smax, smooth, ball, egg, box, limb, cap, tube } from '../../render/sdf.js';
import { raise, sink } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { every, paw } from '../parts.js';
import { metal, above, arc, path, edge, spun, star, disc, line, poly, rect, anod, shiny } from '../models/metal.js';

const { abs, max, min, hypot, sin, atan2, floor, round, sqrt, sign } = Math;

/** Whether something inside a box can matter here: x, y, z from its middle and its half sizes. What cannot is left out to save time. */
const near = (x, y, z, a, b, c, k = 0) => { const e = max(abs(x) - a, abs(y) - b, abs(z) - c); return e < dist() + k; };

// --- Keystone Gems: Mahogany Obsidian ------------------------------------
// A key cut from black volcanic glass with sharp polished edges. Lacy bands of rust brown run in a V over the top, down
// the front and over both sides; the lowest part is a base of plain black stone.
const LACE_LEFT = [-0.8, 0.72, -0.62, 0.62, -0.34, 0.24, -0.1, -0.02, 0, -0.1, 0.02, -0.2, -0.1, -0.2, -0.3, 0.1, -0.42, -0.06, -0.58, -0.06, -0.66, 0.12, -0.8, 0.16];
const LACE_RIGHT = [0, -0.1, 0.22, 0.02, 0.36, 0.3, 0.5, 0.74, 0.6, 0.86, 0.8, 0.86, 0.8, -0.14, 0.62, -0.14, 0.56, 0.16, 0.46, 0.18, 0.44, -0.04, 0.56, -0.28, 0.36, -0.3, 0.26, -0.46, 0.14, -0.5, 0.12, -0.34, 0.02, -0.2];
const LACE_FOOT = [-0.5, -0.72, -0.18, -0.66, -0.14, -0.95, -0.5, -0.95], LACE_FRONT = [-1.1, 0.36, -1.1, 0.62, -0.72, 0.58, -0.3, 0.64, -0.24, 1.2, -0.12, 1.2, -0.12, 0.66, 0, 0.62, 0.02, 0.36];
const LACE_EAST = [-0.26, 1.2, 0.98, 1.2, 0.98, 0.5, 0.72, 0.42, 0.56, 0.9, 0.3, 0.94, 0.12, 0.38, -0.02, 0.4], LACE_WEST = [0.95, 1.2, 0.95, 0.72, 0.62, 0.5, 0.36, 0.76, 0.14, 0.52, -0.1, 0.92, -0.4, 1.2];
found('keystone-gems-mahogany-obsidian', 'body rust ember base', { ember: 'rust' }, (x, y, z) => {
  const t = clamp(z / 1.06), k = t ** 1.7, hx = 1 - 0.24 * k, hy = 1 - 0.2 * k, v = y - 0.05 * k, r = 0.05, qx = abs(x) - hx + r, qy = abs(v) - hy + r;
  const side = (hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r) * 0.86, s = min(1, abs(x) / 0.76), roof = z - (1.07 - 0.02 * v - 0.085 * (1 - s * s));
  begin();
  add(smax(smax(side, roof, 0.05), -z, 0.03), 0);
  if (dist() < 0.05 && z > 0.36) {
    let d;
    if (roof > side) d = min(poly(x, v, LACE_LEFT), poly(x, v, LACE_RIGHT), poly(x, v, LACE_FOOT), path(x, v, [-0.05, -0.14, -0.12, -0.45, -0.19, -0.9], 0.045), path(x, v, [0.18, -0.48, 0.1, -0.68, 0.03, -0.95], 0.028), path(x, v, [-0.34, 0.1, -0.3, -0.26, -0.12, -0.34], 0.018), path(x, v, [-0.56, 0, -0.52, -0.42, -0.4, -0.52, -0.4, -0.74], 0.018));
    else if (qy > qx) d = v < 0 ? min(poly(x, z, LACE_FRONT), path(x, z, [0.03, 1.1, -0.02, 0.5], 0.035)) : 1;
    else d = poly(v, z, x > 0 ? LACE_EAST : LACE_WEST);
    // The lace: dark cells of glass, with the brown showing brighter in between.
    const c = 0.6 * noise(x * 6 + 9, v * 6, z * 6, 5) + 0.4 * noise(x * 13 + 3, v * 13, z * 13, 8);
    if (d < 0.02 && c < (z > 0.92 ? 0.66 : 0.58)) paint(-1, c > 0.54 || z < 0.92 && d > -0.03 ? 1 : 2);
  }
  if (z < 0.36) paint(-1, 3);
  return dist();
}, { list: [['Mahogany', { body: '#201b1b', rust: '#a8501c', ember: '#e88a34', base: '#131316' }, 'Polished mahogany obsidian on a black base']] });

// --- Kleecap.bkk: Nub Nib ------------------------------------------------
// A pink key with a bow on it, squeezed on in thick teal lines, and a clear bead that shimmers as its knot.
found('kleecapbkk', 'body bow bead', {}, metal((u, v, x, y, z) => {
  const a = abs(u), tube = (d, r) => { const h = above(); melt(hypot(max(d, 0), h - 0.01) - r, 0.03, 1); };
  tube(edge(disc(a - 0.4, v - 0.06 - 0.12 * a, 0.22, 0.21), 0.02), 0.09);
  tube(min(line(a, v, 0.06, 0.02, 0.27, -0.36, 0), line(a, v, 0.27, -0.36, 0.56, -0.7, 0)), 0.07 + 0.045 * smooth(-0.1, -0.5, v));
  add(ball(u, v - 0.1, above() - 0.08, 0.165), 2);
}, { wx: 0.72, wy: 0.78, high: 1.06, corner: 0.08, dish: 0.05 }), { list: [['Pink and teal', { body: '#dd8cc6', bow: '#3fa3ae', bead: { c: ['#f4eef6', '#d9e4f4', '#f0cfe4'], mix: 'marble', scale: 3 } }]] });

// --- KPrepublic: Cloudy smile --------------------------------------------
// A puffy cloud of round lumps. The one in front at the top is its face, with two oval eyes and a wide smile that ends in little points.
const PUFFS = [
  // x, y, z, radius; those off the middle are on both sides
  [0.62, -0.62, 0.38, 0.42], [0.72, 0.1, 0.46, 0.4], [0.62, 0.62, 0.44, 0.44], [0.62, -0.2, 0.86, 0.42], [0.5, 0.54, 0.98, 0.42], [0, 0.64, 1.02, 0.44], [0, 0.56, 0.5, 0.5],
];
const SMILE = [-0.44, -0.15, -0.24, -0.28, 0, -0.325, 0.24, -0.28, 0.44, -0.15];
found('kprepublic-cloudy-smile', 'body face eye deep', { face: 'body', deep: 'body' }, (x, y, z) => {
  const ax = abs(x), p = (y + 0.12) * 0.766 + (z - 1) * 0.643, n = (z - 1) * 0.766 - (y + 0.12) * 0.643;
  const far = box(x, y, z - 0.76, 1.15, 1.12, 0.82);
  if (far > 0.25) return far;
  begin();
  add(egg(x, y, z - 0.5, 0.94, 0.94, 0.7), 0);
  for (let i = 0; i < PUFFS.length; i++) { const p = PUFFS[i]; melt(ball(ax - p[0], y - p[1], z - p[2], p[3]), 0.15, 0); }
  melt(egg(x, y + 0.6, z - 0.56, 0.6, 0.4, 0.5), 0.2, 0);
  if (dist() < 0.1) {
    const cloud = noise(x * 3 + 4, y * 3, z * 3, 6);
    if (y < -0.4 && z < 0.68 - 0.5 * x * x - 0.2 * cloud && abs(x + 0.05) < 0.25 + 0.3 * cloud) paint(-1, 3);
    else if (0.8 * z - y + 0.5 * cloud > 1.2 && z > 0.42 + 0.3 * cloud) paint(-1, 1);
  }
  melt(ball(x, p, n, 0.55), 0.04, 1);
  if (n > 0 && dist() < 0.1) {
    // The smile lies in the fold under the face, its corners flare up and down.
    paint(min(path(x, p, SMILE, 0.034), poly(ax, p, [0.36, -0.22, 0.46, -0.06, 0.47, -0.27])), 2);
    if (n > 0.2) add(egg(ax - 0.23, p - 0.14, n - 0.46, 0.095, 0.14, 0.05), 2);
  }
  carve(z, 0.04);
  return dist();
}, { list: [['White', { body: '#f4f2ec', eye: '#232226' }], ['Pink', { body: '#f0a6c4', face: '#f8e6ee', eye: '#232226', deep: '#e283aa' }], ['Green', { body: '#a9e4e4', face: '#dcf4f2', eye: '#232226', deep: '#8ad8d9' }]] });

// --- KPrepublic: Metal Skeleton Hand -------------------------------------
// The bones of a right hand hold on to a metal key: the wrist hangs over the back edge, the fingers arch over the top and
// hook over the front edge, the thumb over the left one. The top under it has two rows of small round holes.
const BONES = [
  // each finger from the wrist to its tip: x, y, z, x, y, z, …
  [-0.16, 0.74, 1.3, -0.4, 0.2, 1.52, -0.52, -0.42, 1.44, -0.5, -0.74, 1.16, -0.46, -0.9, 0.86],
  [-0.05, 0.76, 1.34, -0.06, 0.16, 1.62, -0.05, -0.5, 1.52, -0.02, -0.84, 1.2, 0.02, -0.98, 0.84],
  [0.07, 0.76, 1.34, 0.32, 0.18, 1.64, 0.42, -0.44, 1.54, 0.42, -0.8, 1.22, 0.42, -0.94, 0.88],
  [0.18, 0.74, 1.32, 0.64, 0.32, 1.62, 0.92, -0.06, 1.5, 0.95, -0.36, 1.2, 0.86, -0.52, 0.92],
  [-0.2, 0.72, 1.22, -0.68, 0.36, 1.3, -0.96, 0, 1.08, -0.9, -0.34, 0.8],
];
// The box round each of them: its middle and its half sizes.
for (const p of BONES) p.at = [0, 1, 2].map((k) => p.filter((_, i) => i % 3 === k)).flatMap((v) => (max(...v) + min(...v)) / 2).concat([0, 1, 2].map((k) => p.filter((_, i) => i % 3 === k)).map((v) => (max(...v) - min(...v)) / 2 + 0.12));
found('kprepublic-metal-skeleton-hand', 'body hand hole', { hand: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.05), 0);
  if (z > 0.95) carve(min(hypot(abs(x) - 0.4, y - 0.02 - 0.24 * clamp(round((y - 0.02) / 0.24), -2, 1)), hypot(abs(x) - 0.13, y + 0.6)) - 0.065, 0.01, 2);
  if (near(x, y - 0.03, z - 1.24, 1.1, 1.18, 0.56, 0.05)) {
    add(egg(x, y - 0.8, z - 1.24, 0.36, 0.24, 0.25), 1);
    melt(limb(x, y, z, 0, 0.9, 1.2, 0, 1.0, 0.92, 0.22, 0.17), 0.08, 1);
    for (const p of BONES) if (near(x - p.at[0], y - p.at[1], z - p.at[2], p.at[3], p.at[4], p.at[5], 0.05)) for (let i = 0; i < p.length - 3; i += 3) {
      const r = i ? 0.075 : 0.08;
      melt(limb(x, y, z, p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5], r), 0.03, 1);
      melt(ball(x - p[i + 3], y - p[i + 4], z - p[i + 5], 0.118), 0.05, 1);
    }
  }
  return dist();
}, { step: 0.7, list: [['Silver', { body: anod('#c6c8cc'), hand: shiny('#8d9198'), hole: '#2c2c30' }, 'Metal, silver'], ['Gold', { body: anod('#dcc680'), hand: shiny('#b48a30'), hole: '#4a3a1c' }, 'Metal, gold'], ['Rose', { body: anod('#e4bfae'), hand: shiny('#bb775f'), hole: '#4f2d24' }, 'Metal, rose gold']] });

// --- Kō Caps: Lucky Cat --------------------------------------------------
// A beckoning cat lying in the top of the key: a broad head with happy closed eyes, a collar with a bell, a raised paw on
// the right, and on the left a gold coin with the maker's mark, a K over an o with a line on it.
const FOREARM = [0.42, -0.78, 0.86, 0.17, 0.72, -0.56, 0.98, 0.165, 0.7, -0.14, 1.12, 0.15];
const BRONZE = shiny('#94794a');
found('ko-lucky-cat', 'body belly earleft earright inner line nose collar bell coin mark paw spot foot patch', {
  belly: 'body', foot: 'belly', patch: 'belly', earleft: 'body', earright: 'body', inner: 'line', nose: 'body', collar: 'belly', bell: 'collar', coin: 'body', mark: 'line', paw: 'belly', spot: 'body',
}, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.22, 0, 1), 1);
  if (dist() > 0.85) return dist() - 0.45;
  melt(egg(x, y + 0.46, z - 0.86, 0.76, 0.46, 0.3), 0.1, 1);
  if (z < 0.72) paint(-1, 13);
  melt(egg(x, y - 0.36, z - 0.98, 0.8, 0.5, 0.34), 0.06, 0);
  if (z > 0.5) {
    // Ears, leaning back, with a triangle cut into each.
    const v = (y - 0.66) * 0.74 + (z - 1.12) * 0.67, d = (z - 1.12) * 0.74 - (y - 0.66) * 0.67, u = ax - 0.54 - 0.16 * v, ear = smax(abs(u) * 0.87 + v * 0.5 - 0.23, -v - 0.2, 0.1);
    if (near(ax - 0.56, y - 0.8, z - 1.3, 0.36, 0.45, 0.45, 0.12)) {
    melt(smax(ear - 0.01 + 0.5 * max(0, v - 0.24), abs(d + 0.02) - 0.15, 0.2), 0.1, x < 0 ? 2 : 3);
    carve(max(ear + 0.12, 0.03 - d, -v - 0.02), 0.03, 4);
    }
    if (z > 0.6) {
      if (near(x, y - 0.31, z - 1.31, 0.065, 0.065, 0.065)) add(ball(x, y - 0.31, z - 1.31, 0.065), 6);
      if (dist() < 0.1 && x * x + (y - 0.4) ** 2 < 0.8) {
        paint(max(hypot(x + 0.3, y - 0.46) - 0.23, -y + 0.05), 12);
        sink(arc(ax, y, 0.29, 0.4, 0.14, 15, 165, 0.036), 0.04, 5);
        sink(arc(ax, y, 0.115, 0.17, 0.115, 175, 335, 0.034), 0.04, 5);
        sink(max(min(line(ax, y, 0.56, 0.3, 0.72, 0.35, 0.022), line(ax, y, 0.56, 0.18, 0.72, 0.18, 0.022)), 0.98 - z), 0.03, 5);
      }
      if (y < 0.3) {
        if (hypot(x - 0.42, y + 0.72) < 0.24 || hypot(x + 0.1, y + 0.66) < 0.14) paint(-1, 14);
        raise(rect(x, y + 0.14, 0.9, 0.07), 0.05, 7);
        add(ball(x, y + 0.27, z - 1.19, 0.09), 8);
        // Coin.
        if (near(x + 0.5, y + 0.42, z - 1.1, 0.28, 0.4, 0.25)) {
        const [a, b] = spun(x, y, 10, -0.5, -0.42), c = rect(a, b, 0.21, 0.36, 0.2);
        add(smax(c, abs(z - 1.1) - 0.24, 0.12), 9);
        if (c < 0 && dist() < 0.1) sink(min(path(a, b, [-0.07, 0.26, -0.07, 0.04], 0.026), path(a, b, [0.08, 0.26, -0.06, 0.14, 0.08, 0.04], 0.026), line(a, b, -0.09, -0.05, 0.09, -0.05, 0.024), edge(disc(a, b + 0.19, 0.07), 0.024)), 0.05, 10);
        }
      }
      // Paw with its arm coming up from below.
      if (near(x - 0.58, y + 0.45, z - 1.05, 0.34, 0.56, 0.36, 0.05)) {
      melt(tube(x, y, z, FOREARM), 0.05, 11);
      melt(egg(x - 0.68, y + 0.06, z - 1.2, 0.19, 0.21, 0.19), 0.04, 11);
      if (dist() < 0.1 && x > 0.5 && y < 0.02) sink(max(abs(every(x - 0.67, 3, 0.09)) - 0.018, abs(y + 0.13) - 0.08, 1.2 - z), 0.03, 5);
      }
    }
  }
  return dist();
}, { step: 0.7, list: [
  ['White and red', { body: '#f4f1ee', line: '#d5cfca', inner: '#d3202c', nose: '#d3202c', collar: '#c8202a', bell: BRONZE, coin: BRONZE, mark: '#2a2420' }],
  ['Terracotta', { body: '#b0603f', line: '#5f2e1c', coin: '#989ba0', mark: '#4a4c52' }],
  ['Gold', { body: shiny('#d0a040'), line: '#7a3f14' }],
  ['Teal', { body: { c: ['#349c82', '#5cc4a4'], mix: 'marble', clear: 0.5 }, line: '#1c6a58' }],
  ['Lavender', { body: { c: ['#9a7eb0', '#bfa3c6'], mix: 'marble', clear: 0.5 }, line: '#6a4a80' }],
  ['Purple', { body: { c: '#6a489c', clear: 0.3 }, line: '#38205e' }],
  ['Orange', { body: { c: '#f0622c', clear: 0.4 }, line: '#b03412' }],
  ['Red and gold', { body: { c: ['#c4243a', '#d28a4a', '#c4243a'], mix: 'marble', clear: 0.3 }, line: '#8a1424' }],
  ['Slate and yellow', { body: { c: ['#54708e', '#6a86a2'], mix: 'marble' }, line: '#26323f', coin: '#e9ab34', mark: '#7a4e14' }],
  ['Taupe and yellow', { body: { c: ['#8a7a74', '#9c8d86'], mix: 'marble' }, line: '#463833', coin: '#eda832', mark: '#7a4e14' }],
  ['Rust and black', { body: { c: ['#8f4426', '#b8623a'], mix: 'marble' }, line: '#4a1f10', coin: '#34373d', mark: '#121317' }],
  ['Silver', { body: shiny('#a3b2c0'), line: '#38424e' }],
  ['Dark slate and white', { body: '#40526a', line: '#1c2530', earright: '#f0e4ea', nose: '#ece6ea', collar: '#ece4ea', coin: '#f0e4ea', mark: '#b76d8a' }],
  ['Rainbow', { body: { c: '#dcb868', clear: 0.3 }, earleft: '#ee7c3c', earright: '#e0307c', line: '#93602f', collar: '#6d8fb4', belly: { c: '#4486b4', clear: 0.3 }, bell: '#3a7cba', coin: '#4c62ba', mark: '#2c3a80', paw: '#34a483' }],
  ['Orange and blue', { body: { c: '#d0bfa2', clear: 0.3 }, earleft: '#ea843e', earright: '#3ba6c6', line: '#8a6a50', belly: { c: ['#e0a878', '#a8b8ae', '#5fa6b4'], mix: 'marble', clear: 0.3 }, collar: '#c4a888', bell: '#b07a4c', coin: '#3f9fc6', mark: '#246c92', paw: '#ecaa78' }],
  ['Pink and violet', { body: { c: '#d870aa', clear: 0.3 }, earleft: '#e23a70', earright: '#9c4ecc', line: '#8a2c6a', belly: { c: ['#8a3cbc', '#c83c98'], mix: 'fade', axis: 'x', clear: 0.3 }, coin: '#7e42c4', mark: '#4c2288', paw: '#ea3a74' }],
  ['Pastel', { body: { c: ['#dfe4e2', '#b4d6de', '#cbbce0', '#e8d9ae'], mix: 'marble', clear: 0.5 }, line: '#8f8f9c' }],
  ['Orange and yellow', { body: '#f2683e', line: '#a83418', nose: '#f4f0ea', bell: '#f4f0ea', coin: '#f4f0ea', mark: '#c9c2ba', foot: '#f2e02e' }],
  ['Black and gold', { body: { c: ['#b88c42', '#26242a'], mix: 'split', metal: true }, line: '#d42a52', bell: '#e0264e', coin: shiny('#b88c42'), mark: '#5a3c14' }],
  ['Violet and red', { body: '#9068d2', line: '#4a2a80', inner: '#a01f30', nose: '#a81c2c', collar: '#a02030', bell: BRONZE, coin: BRONZE, mark: '#2a2420' }],
  ['Red and violet', { body: '#96182a', line: '#4a0a12', inner: BRONZE, nose: '#9068d2', collar: '#9068d2', bell: BRONZE, coin: BRONZE, mark: '#2a2420' }],
  ['Calico', { body: '#f4f1ee', line: '#cfc8c2', inner: '#b5693a', nose: '#d99466', collar: '#c98444', bell: BRONZE, coin: BRONZE, mark: '#2a2420', spot: '#f2a930', patch: '#f2a930', earright: '#f2a930' }],
  ['Sky blue and navy', { body: '#55a8ea', line: '#2a68b4', inner: BRONZE, nose: '#2c3c9c', collar: '#2c3590', bell: BRONZE, coin: BRONZE, mark: '#2a2420' }],
  ['Navy and sky blue', { body: '#2b3696', line: '#141a58', inner: BRONZE, nose: '#55a8ea', collar: '#55a8ea', bell: BRONZE, coin: BRONZE, mark: '#2a2420' }],
] });

// --- Kraken Rebels: Abandoned Pets ---------------------------------------
// Four sad stuffed animals shaped like cubes, with sewn eyes, sloping brows, tears and something in their paws: Fluffhorn the
// ram has a skull, Furmew the cat a scratching post, Ashpaw the dog an empty bowl, Wanbell the horned crocodile a bell.
// For Halloween they are dressed up: a ghost with a brain, a pumpkin, a mummy, and a sewn-up monster with a first-aid box.
// For Mictlán they are painted as for the Day of the Dead: hearts for pupils, flowers on the forehead, stitches at the mouth.
// The face is drawn on the front, which leans back more than on the real ones, so that it shows from above: u to the right, w up along it, n out of it.
const PET = 'body ear earleft inner horn star brow eye stitch stitchleft nose muzzle cheek tear hand claw foot prop trim hole thread cotton low cover stem petal bloom'.split(' ');
const [pBody, pEar, pEarleft, pInner, pHorn, pStar, pBrow, pEye, pStitch, pStitchleft, pNose, pMuzzle, pCheek, pTear, pHand, pClaw, pFoot, pProp, pTrim, pHole, pThread, pCotton, pLow, pCover, pStem, pPetal, pBloom] = PET.keys();
const STAR = star(5, 0.17, 0.075), ARM = [0.96, 0.46, -0.5, 0.22, 0.92, 0.42, -0.1, 0.22, 0.62, 0.36, 0.04, 0.2];
const HORN = [0.52, 1.56, 0.06, 0.2, 0.52, 1.64, 0.02, 0.22, 0.66, 1.78, -0.12, 0.2, 0.9, 1.7, -0.22, 0.18, 1.02, 1.42, -0.24, 0.14, 1, 1.18, -0.2, 0.09];
const EAR = [0.56, 1.66, -0.04, 0.17, 0.82, 1.62, -0.06, 0.21, 0.94, 1.36, -0.04, 0.19, 0.95, 1.14, 0, 0.13];
const HEART_LEFT = [0, -0.12, 0.13, 0.03, 0.12, 0.1, 0.06, 0.12, 0, 0.07, -0.06, 0.12, -0.12, 0.1, -0.13, 0.03];
const HEART = [0, -0.1, 0.11, 0.02, 0.1, 0.09, 0.05, 0.1, 0, 0.05], LID = [0.12, 1.34, 0.42, 1.27, 0.76, 1.1, 0.7, 1.04, 0.36, 0.98, 0.18, 1.08];
/** One of the four; `style` is 0 as they are, 1 for Halloween and 2 for Mictlán. */
const pet = (kind, style) => {
  const dressed = style === 1, dead = style === 2, ram = kind === 0, cat = kind === 1, dog = kind === 2, croc = kind === 3, ghost = ram && dressed, gourd = cat && dressed, mummy = dog && dressed;
  const [eu, ew, er] = [[0.27, 1.13, 0.18], [0.47, 1.14, 0.22], [0.39, 1.12, 0.21], [0.35, 1.18, 0.21]][kind];
  const brow = [[0.54, 1.27, 0.2, 1.44], [0.76, 1.26, 0.24, 1.47], [0.72, 1.24, 0.2, 1.42], [0.7, 1.31, 0.18, 1.47]][kind];
  return (x, y, z) => {
    const w = (y + 1) * 0.643 + z * 0.766, n = z * 0.643 - (y + 1) * 0.766, a = abs(x), s = sign(x) || 1;
    begin();
    add(smax(box(x, y + 0.05, z - 0.71, 0.98, 0.95, 0.71, 0.3), n, 0.34), z < (gourd ? 0.72 : ghost ? 0.62 + 0.07 * sin(9 * (x + y)) : 0) ? pLow : pBody);
    if (dist() > 0.7) return dist() - 0.5;
    swell(-0.05 * Math.exp(-(((z - 0.6) / 0.07) ** 2)));
    if (dist() < 0.08) {
      if (ghost && z > 0.7 && 0.6 * noise(x * 7, y * 7, z * 7, 3) + 0.4 * noise(x * 16, y * 16, z * 16, 4) > 0.66) paint(-1, pHole);
      if (gourd && z > 0.8 + 0.06 * abs(every(8 * (x + y), 9, 2))) { swell(0.05 - 0.05 * abs(sin(4 * atan2(y - 0.3, x) + 0.4)) ** 8 * smooth(0.05, 0.4, hypot(x, y - 0.3))); paint(-1, pCover); }
      if (mummy && w > 0.9) { const b = 3.1 * (w + 0.5 * x + 0.4 * y); swell(0.055 * (b - floor(b))); paint(-1, pCover); }
    }
    // Patches: cotton that comes out of the seams, and stitches.
    if (near(a - 0.99, y - 0.1, z - 0.62, 0.12, 0.6, 0.6)) {
      const t = s * (ram || cat ? -1 : 1) > 0 ? 1 : 0, Y = y - (t ? 0.24 : -0.08), Z = z - (t ? 0.84 : 0.4);
      if (t || !cat) {
        add(min(ball(a - 0.99, Y + 0.12, Z - 0.17, 0.095), ball(a - 0.99, Y - 0.14, Z + 0.15, 0.11)), pCotton);
        add(limb(a, every(Y - 0.02, 3, 0.19), Z + 0.3 * Y, 1.01, -0.04, -0.08, 1.01, 0.04, 0.1, 0.042), pThread);
      }
    }
    if (!near(a, w - 0.92, n - 0.02, 1.2, 1.05, 0.5, 0.1)) return dist();
    // Arms from the sides to the middle, paws with three fingers, toes.
    if (near(a - 0.79, w - 0.42, n + 0.2, 0.42, 0.28, 0.6, 0.08)) melt(tube(a, w, n, ARM), 0.08, pLow);
    if (near(a - 0.46, w - 0.28, n - 0.06, 0.39, 0.34, 0.26)) {
      const f = every(w - 0.36, 3, 0.15), t = cat ? 0.24 : 0.3;
      add(limb(a, f, n, 0.52, 0, 0.14, t, 0, 0.22, 0.085), pHand);
      if (cat) add(ball(a - 0.17, f, n - 0.23, 0.045), pClaw);
      add(limb(every(a - 0.56, 3, 0.17), w - 0.06, n, 0, 0, -0.1, 0, 0, 0.09, 0.1), pFoot);
    }
    if (!near(a - 0.72, w - 1.46, n + 0.02, 0.5, 0.56, 0.42, 0.08)) { /* too far off */ } else if (ram) {
      const h = tube(a, w, n, HORN);
      if (h < 0.2) add(h + 0.022 * abs(sin(6.5 * atan2(w - 1.36, a - 0.78))) ** 8, pHorn);
      if (!ghost) add(egg(a - 0.79, w - 1.35, n - 0.02 + 0.25 * abs(a - 0.79), 0.13, 0.2, 0.12), s < 0 ? pEarleft : pEar);
    } else if (cat) {
      // Ears with a thick rim.
      const p = a - 0.76, q = w - 1.56, e = max(disc(p - 0.25 * q, q, 0.25 - 0.22 * min(q, 0.5), 0.32), q - 0.4);
      melt(smax(e, abs(n + 0.06) - 0.16, 0.14), 0.05, pEar);
      carve(max(e + 0.1, -0.01 - n, 1.42 - w), 0.03, pInner);
    } else if (dog) add(tube(a, w, n, EAR) - 0.02, pEar);
    else {
      const e = egg(a - 0.93, w - 1.4, n + 0.12, 0.18, 0.38, 0.26);
      add(e, pEar);
      add(limb(a, w, n, 0.47, 1.6, -0.1, 0.47, 1.66, 0.3, 0.17, 0.05), pHorn);
      if (dressed) add(limb(a, w, n, 0.92, 1.52, 0, 1.0, 1.54, 0.2, 0.1), pCotton);
    }
    if (n > -0.45) {
      if (dog && !mummy && w > 1.3) melt(min(arc(a, w, 0.14, 1.42, 0.14, 40, 150, 0.035), arc(a, w, 0.16, 1.58, 0.13, 40, 150, 0.03)) + 0.5 * abs(n), 0.05, pBody);
      if (cat && !gourd) melt(min(egg(x, w - 1.32, n, 0.06, 0.11, 0.07), egg(a - 0.11, w - 1.25, n, 0.06, 0.08, 0.07), egg(x, w - 1.2, n, 0.09, 0.07, 0.07)), 0.03, pBody);
      if (ram && !style && near(x, w - 1.57, n, 0.2, 0.2, 0.07)) add(max(path(x, w - 1.57, STAR, 0.024, true), abs(n - 0.01) - 0.05), pStar);
      if (dead && w > 1.3) {
        if (ram) {
          const rose = (u, v, t, k, m) => { const q = hypot(u, v); add(egg(u, v, t, k, k, k * 0.8) + 0.02 * sin(q * 48 + 3 * atan2(v, u)), m); };
          rose(x, w - 1.6, n - 0.1, 0.23, pStar); rose(a - 0.3, w - 1.47, n - 0.12, 0.16, pPetal);
        } else {
          const petal = (g, l, k, m) => { const [p, q] = spun(a, w, -g, 0, dog ? 1.72 : 1.46), t = (dog ? -q : q) - 0.1 - l / 2; add(egg(p, t, n - 0.04, k, l / 2, 0.07), m); };
          petal(0, 0.24, 0.06, pBloom); petal(dog ? -38 : 38, 0.2, 0.07, pStar); petal(dog ? -72 : 72, 0.3, 0.08, pPetal);
          add(egg(x, w - (dog ? 1.72 : 1.46), n - 0.06, dog ? 0.15 : 0.08, 0.08, 0.07), pEye);
        }
      }
      if (dead && w < 0.9 && !ram) add(limb(croc ? abs(x) - 0.13 * (abs(x) > 0.07 ? 1 : 0) : a - 0.12 - 0.12 * (a > 0.23 ? 1 : 0), w, n, 0, croc ? 0.7 : 0.52, croc ? 0.34 : 0.3, croc ? 0 : 0.03, croc ? 0.54 : 0.42, 0.31, 0.04), pHole);
      if (croc && dressed && w > 1.3) add(max(line(every(x, 4, 0.12), w - 1.62, 0, -0.06, 0, 0.06, 0.024), abs(n) - 0.05), pThread);
      // Eyes and brows.
      if (!near(a - 0.42, w - 1.2, n, 0.44, 0.38, 0.22, 0.1)) { /* too far off */ } else if (ghost) {
        const [p, q] = spun(a, w, -32, 0.38, 1.19);
        carve(egg(p, q, n, 0.27, 0.15, 0.16), 0.05, pHole);
      } else if (gourd) {
        const d = poly(a, w, LID);
        carve(max(d, -0.05 - n), 0.02, pHole);
        add(max(egg(a - 0.4, w - 1.2, n + 0.02, 0.13, 0.11, 0.08), d + 0.015), pEye);
        melt(limb(a, w, n, 0.1, 1.43, 0.02, 0.8, 1.18, 0, 0.08), 0.1, pCover);
      } else {
        const p = a - eu, q = w - ew, m = s < 0 === !dog ? pStitchleft : pStitch;
        if (!near(p, q, n - 0.07, 0.25, 0.25, 0.14)) { /* too far off */ } else if (ram) {
          add(egg(p, q, n - 0.02, er, er * 1.1, 0.12), pEye);
          add(min(limb(p, q, n, -0.09, -0.02, 0.14, 0.08, 0.03, 0.14, 0.03), ball(p + 0.1, q + 0.03, n - 0.13, 0.05), ball(p - 0.09, q - 0.035, n - 0.13, 0.05)), m);
        } else if (dead) {
          const r = hypot(p, q), k = er + 0.03 * abs(sin(4 * atan2(q, p)));
          add(smax(r - k, abs(n - 0.05) - 0.08, 0.03), pEye);
          add(smax(r - er * 0.78, abs(n - 0.06) - 0.085, 0.02), pHole);
          add(max(poly(p, q, HEART_LEFT) * 0.9, abs(n - 0.08) - 0.1), pStitch);
        } else {
          const r = hypot(p, q);
          add(smax(r - er, abs(n - 0.05) - (r > er - 0.045 ? 0.08 : 0.05), 0.03), pEye);
          add(min(limb(p, q, n, -0.1, -0.1, 0.13, 0.1, 0.1, 0.13, 0.042), limb(p, q, n, -0.1, 0.1, 0.14, 0.1, -0.1, 0.14, 0.042)), m);
        }
        add(limb(a, w, n, brow[0], brow[1], 0.05, brow[2], brow[3], 0.06, 0.055, 0.075), pBrow);
      }
      // Muzzles.
      if (!near(a - 0.5, w - 0.74, n - 0.1, 0.72, 0.44, 0.42, 0.12)) { /* too far off */ } else if (ram) {
        add(egg(a - 0.46, w - 0.82, n - 0.02, 0.24, 0.2, 0.13), pCheek);
        add(egg(x, w - 0.64, n - 0.02, 0.16, 0.12, 0.12), pNose);
        add(egg(a - 0.19, w - 0.76, n - 0.12, 0.19, 0.17, 0.15), pMuzzle);
        add(smax(max((a - 0.0) * 0.8 - (w - 0.8) * 0.6, w - 1.0) - 0.02, abs(n - 0.12) - 0.13, 0.09), pNose);
        if (ghost) add(limb(a, w, n, 0.62, 1.02, 0.08, 0.66, 0.76, 0.12, 0.06, 0.09), pTear);
        else add(limb(a, w, n, 0.42, 1.0, 0.13, 0.62, 0.92, 0.1, 0.05, 0.09), pTear);
      } else if (cat) {
        const fur = atan2(w - 0.86, a - 0.4), k = 0.09 * abs(sin(4.5 * fur));
        add(smax(disc(a - 0.62, w - 0.72, 0.46, 0.28) + k * smooth(0.55, 0.85, a), abs(n - 0.02) - 0.15, 0.16), pCheek);
        add(egg(a - 0.25, w - 0.74, n - 0.14, 0.26, 0.22, 0.2), pMuzzle);
        add(egg(x, w - 0.95, n - 0.18, 0.17, 0.085, 0.11), pNose);
        add(egg(x, w - 0.55, n - 0.08, 0.16, 0.12, 0.1), gourd ? pCheek : pBody);
        add(gourd ? limb(a, w, n, 0.72, 0.92, 0.14, x > 0 ? 0.8 : 0.76, x > 0 ? 0.6 : 0.8, 0.18, 0.05, 0.08) : tube(a, w, n, [0.6, 1.0, 0.14, 0.04, 0.74, 0.95, 0.17, 0.05, 0.82, 0.76, 0.16, 0.055]), pTear);
      } else if (dog) {
        melt(egg(x, w - 1.04, n - 0.04, 0.17, 0.1, 0.12), 0.03, mummy ? pMuzzle : pBody);
        const j = min(egg(a - 0.43, w - 0.7, n - 0.1, 0.46, 0.3, 0.25), egg(a - 0.86, w - 0.76, n + 0.02, 0.22, 0.22, 0.24)), strip = max(abs(0.5 * x + 0.87 * w - 0.5) - 0.1, abs(x + 0.4) - 0.34);
        add(j, mummy && a > 0.62 ? pCover : pMuzzle);
        if (mummy && j < 0.06) { if (a > 0.62) swell(0.035 * abs(sin(11 * w + 4 * a))); else if (strip < 0) { swell(0.035); paint(-1, pCover); } }
        add(smax(max(a * 0.86 + (w - 0.62) * 0.5, 0.42 - w), abs(n - 0.1) - 0.14, 0.08) - 0.03, mummy ? pMuzzle : pBody);
        add(egg(x - 0.2, w - 0.46, n - 0.26, 0.05, 0.075, 0.05), pClaw);
        add(smax(max(a * 0.7 + (0.86 - w) * 0.7 - 0.13, w - 0.96, a - 0.18), abs(n - 0.2) - 0.14, 0.1), pNose);
        add(x < 0 ? limb(x, w, n, -0.54, 0.96, 0.24, -0.62, 0.84, 0.28, 0.035, 0.06) : limb(x, w, n, 0.52, 0.95, 0.26, 0.6, 0.72, 0.33, 0.045, 0.085), pTear);
      } else {
        add(box(x, w - 0.73, n, 1.06, 0.31, 0.3, 0.27), pMuzzle);
        melt(egg(x, w - 0.82, n - 0.24, 0.44, 0.2, 0.18), 0.12, pMuzzle);
        melt(ball(a - 0.33, w - 0.95, n - 0.28, 0.12), 0.06, pMuzzle);
        carve(ball(a - 0.33, w - 0.95, n - 0.41, 0.065), 0.03, pHole);
        const b = dist();
        if (!dead && n > 0 && b < 0.05) carve(max(arc(x, w, 0.02, 0.44, 0.27, 32, 148, 0.022), -b - 0.08), 0.03, pHole);
        if (dressed && x > 0 && n > 0) add(max(min(line(x, w, 0.46, 0.5, 0.86, 0.92, 0.016), line(0.7 * x + 0.71 * w > 0 ? every(0.69 * (x - 0.66) + 0.72 * (w - 0.71), 4, 0.13) : 1, 0.72 * (x - 0.66) - 0.69 * (w - 0.71), 0, -0.06, 0, 0.06, 0.022)), b - 0.03), pThread);
        add(limb(x, w, n, 0.36, 0.86, 0.42, 0.37, 0.7, 0.43, 0.04, 0.085), pTear);
      }
      // What they hold.
      if (near(a, w - 0.31, n - 0.16, 0.36, 0.37, 0.34, 0.06)) {
        if (ram && !ghost) {
          add(egg(x, w - 0.36, n - 0.2, 0.28, 0.24, 0.24), pProp);
          melt(box(x, w - 0.13, n - 0.22, 0.17, 0.12, 0.14, 0.06), 0.06, pProp);
          carve(egg(a - 0.12, w - 0.31, n - 0.43, 0.085, 0.075, 0.1), 0.02, pHole);
          carve(egg(x, w - 0.2, n - 0.42, 0.035, 0.05, 0.08), 0.01, pHole);
          if (dead) add(min(limb(a, w, n, 0.02, 0.48, 0.38, 0.14, 0.52, 0.3, 0.035), limb(x, w, n, 0, 0.48, 0.38, 0, 0.6, 0.24, 0.035)), pBloom);
        } else if (ram) {
          add(egg(a - 0.13, w - 0.32, n - 0.2, 0.17, 0.28, 0.2) + 0.022 * sin(24 * w + 5 * sin(14 * a)), pProp);
        } else if (cat) {
          add(smax(hypot(x, n - 0.08) - 0.18 + 0.02 * abs(sin(24 * w)), abs(w - 0.27) - 0.27, 0.04), sin(12 * w + 1) > 0 ? pProp : pTrim);
          if (dead) add(min(limb(x, w, n, 0, 0.12, 0.28, 0, 0.44, 0.28, 0.035), ball(a - 0.035, abs(w - 0.28) - 0.17, n - 0.28, 0.045)), pCotton);
        } else if (dog) {
          const r = hypot(x, w - 0.27);
          add(smax(r - 0.28, abs(n - 0.14) - 0.15, 0.06), pProp);
          carve(max(r - 0.2, 0.18 - n), 0.03, pTrim);
        } else if (!dressed) {
          add(smax(a - 0.26 * sqrt(max(0.02, 1 - ((w - 0.04) / 0.56) ** 2)) - 0.02, max(abs(n - 0.12) - 0.18, w - 0.55, -w), 0.08), pProp);
          add(box(x, w - 0.07, n - 0.12, 0.34, 0.07, 0.23, 0.05), pTrim);
        } else {
          add(box(x, w - 0.25, n - 0.14, 0.33, 0.24, 0.18, 0.04), pProp);
          add(box(a - 0.18, w - 0.51, n - 0.14, 0.06, 0.05, 0.08, 0.02), pProp);
          if (n > 0.28 && poly(a, w - 0.25, HEART) - 0.03 < 0 && line(x, w, 0.03, 0.4, -0.02, 0.27, 0.018) > 0 && line(x, w, -0.02, 0.27, 0.02, 0.14, 0.018) > 0) paint(-1, pTrim);
        }
      }
    }
    if (gourd && near(x, y - 0.25, z - 1.44, 0.3, 0.36, 0.25)) add(min(tube(x, y, z, [0, 0.31, 1.4, 0.13, 0.05, 0.41, 1.54, 0.08]), limb(every(x, 3, 0.2), y, z, 0, 0.31, 1.46, 0, 0.05 + 0.4 * a, 1.44, 0.055)), pStem);
    return dist();
  };
};
const PETS = ['Fluffhorn', 'Furmew', 'Ashpaw', 'Wanbell'], waxy = (o) => Object.fromEntries(Object.entries(o).map(([k, c]) => [k, { c, clear: 0.4 }]));
const DREAM = { body: '#f6e8bc', ear: '#a4eed4', inner: '#a4eed4', brow: '#f8cd4c', eye: '#b696e2', stitch: '#f6f2f4', nose: '#a4eed4', muzzle: '#ea92d6', cheek: '#ea92d6', tear: '#4cc4de', hand: '#f8cd4c', claw: '#a4eed4', foot: '#b28ade', thread: '#dc2c86', cotton: '#f6f2ee', hole: '#6e3a6c' };
const BEIGE = { body: '#b8ab98', ear: '#7d7b7a', inner: '#77757a', horn: '#f0eeea', brow: '#5f4636', eye: '#e8e6e4', stitch: '#8f8d8e', stitchleft: '#cf1f24', nose: '#5a3a2c', muzzle: '#b5a578', cheek: '#7d7b7c', tear: '#35b2e4', hand: '#6a6869', claw: '#efece6', foot: '#6a6869', thread: '#e8e6e2', cotton: '#7f7d7e', hole: '#3a332e' };
const MICTLAN = { body: '#3b3940', ear: '#d3228e', brow: '#3b3940', eye: '#f4c02c', stitch: '#e0332a', nose: '#33313a', muzzle: '#f2efe9', cheek: '#f2efe9', tear: '#38a8dc', hand: '#e2482c', claw: '#efece6', foot: '#5a4290', thread: '#a8286f', cotton: '#f2eeea', hole: '#26242a', star: '#dc2f35', petal: '#f0762c', bloom: '#6a4ac0' };
found('kraken-rebels-abandoned-pets', PET.join(' '), { earleft: 'ear', stitchleft: 'stitch', low: 'body', cover: 'body', horn: 'claw', stem: 'horn', star: 'thread', trim: 'prop', petal: 'star', bloom: 'star' }, pet(0, 0), {
  step: 0.75,
  shapes: Object.fromEntries(PETS.flatMap((name, kind) => ['', ' Halloween', ' Mictlán'].map((when, style) => [name.toLowerCase() + (style || ''), {
    map: pet(kind, style), step: 0.75, of: (c) => kind + style > 0 && c.startsWith(name + when) && (style > 0 || !/Halloween|Mictlán/.test(c)),
  }])).filter(([key]) => key !== 'fluffhorn')),
  list: [
    ['Fluffhorn Analog Dream', waxy({ ...DREAM, horn: '#e492d4', earleft: '#f8cd4c', brow: '#bc9ee6', eye: '#f6f2f6', stitch: '#a881d8', nose: '#e68ccc', cheek: '#bc9ee6', muzzle: '#a4eed4', foot: '#96e8d2', prop: '#e08ad2', star: '#e2388e' })],
    ['Furmew Analog Dream', waxy({ ...DREAM, ear: '#f6e8bc', prop: '#e08ad2', trim: '#f6e8bc' })],
    ['Ashpaw Analog Dream', waxy({ ...DREAM, prop: '#3cbcc4', trim: '#2aa0aa', claw: '#f6f2f4' })],
    ['Wanbell Analog Dream', waxy({ ...DREAM, horn: '#f4f0f0', prop: '#a4eed4', trim: '#f4f2ee' })],
    ['Fluffhorn Beige', { ...BEIGE, ear: '#b0a274', prop: '#f0eeea', star: '#2a2829', cotton: '#7f7d7e' }],
    ['Furmew Beige', { ...BEIGE, ear: '#b8ab98', nose: '#b8a68e', hand: '#b5a578', foot: '#b5a578', prop: '#5a3a2c', trim: '#6e4a38' }],
    ['Ashpaw Beige', { ...BEIGE, hand: '#b5a578', foot: '#b5a578', prop: '#efedea', trim: '#c9c5c0' }],
    ['Wanbell Beige', { ...BEIGE, ear: '#b8ab98', prop: '#6a4836', trim: '#5a3a2c' }],
    ['Fluffhorn Halloween (Ghosty Horn)', { body: '#ece8e0', horn: '#4a4d54', ear: '#ece8e0', nose: '#ece8e0', muzzle: '#ece8e0', cheek: '#ece8e0', tear: '#4ab4e2', hand: '#3d3f46', foot: '#3d3f46', low: '#74777e', prop: '#ea3f9c', thread: '#2a2a2e', cotton: '#ece8e0', hole: '#242428' }],
    ['Furmew Halloween (Jack o Mew)', { body: '#4a2a86', ear: '#4a2a86', inner: '#7c7c82', eye: '#e8e6e8', nose: '#7a7b80', muzzle: '#8c8d92', cheek: '#8c8d92', tear: '#4ab4e2', hand: '#75767b', claw: '#eeeaea', foot: '#75767b', prop: '#f06022', trim: '#d44c14', cover: '#f2622a', stem: '#b4cc2a', thread: '#f06022', cotton: '#eeeaea', hole: '#2c2c30' }],
    ['Ashpaw Halloween (Pawmy)', { body: '#e2dabb', ear: '#7a4430', cover: '#efe8cc', brow: '#c8b484', eye: '#2c2d32', stitch: '#e2dfe0', nose: '#6a3626', muzzle: '#c0ad80', tear: '#35a8e0', hand: '#c8b98e', claw: '#eeeaea', foot: '#d6ca9e', prop: '#d08a1c', trim: '#a86a14', thread: '#2a2a2e', cotton: '#eeeaea' }],
    ['Wanbell Halloween', { body: '#7d8d96', ear: '#2c3036', horn: '#a9a7a8', brow: '#4c5055', eye: '#7f8f98', stitch: '#d4d6d8', muzzle: '#4f6874', tear: '#4ab4e2', hand: '#36393f', foot: '#36393f', prop: '#d02420', trim: '#f0eae6', thread: '#24262a', cotton: '#d6d3d2', hole: '#22282c' }],
    ['Fluffhorn Mictlán', { ...MICTLAN, ear: '#5f3cab', horn: '#efece8', eye: '#2a282e', stitch: '#efece8', nose: '#7b7d86', muzzle: '#74767f', cheek: '#4b4d55', foot: '#dc8a2c', prop: '#efe8e0' }],
    ['Furmew Mictlán', { ...MICTLAN, ear: '#3b3940', inner: '#a02c92', claw: '#f0b02c', prop: '#a01e54', trim: '#7a1840' }],
    ['Ashpaw Mictlán', { ...MICTLAN, prop: '#e08226', trim: '#a4541a', bloom: '#6a4ac0' }],
    ['Wanbell Mictlán', { ...MICTLAN, horn: '#efece8', prop: '#2f6496', trim: '#254f7c' }],
  ],
});
