// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, dist, clamp, lerp, smax, smin, smooth, ball, egg, box, limb, slab, cap, tube } from '../../render/sdf.js';
import { long } from '../wide/wide.js';
import { every } from '../parts.js';
import { metal, sunk, raised, above, path, edge, disc, line, poly, rect, anod, shiny, coat, glows } from '../models/metal.js';

const { abs, max, min, hypot, sin, atan2, round, PI } = Math;

// --- THOK: Retrocast Cartridges ------------------------------------------
// Yellow: the back of a game cartridge, with a round-ended field, a label with a white X cut through it, three grips on
// each side and the corner that is missing at the back right. Red: a plain cap with a big golden X let into its top.

const lobes = (u, v) => min(line(u, v, -0.135, -0.06, 0.12, -0.385, 0.125), line(u, v, 0.115, -0.06, -0.14, -0.385, 0.125));
const bigX = (u, v) => { const p = (u - v) * 0.7071, q = (u + v) * 0.7071; return min(rect(p, q, 0.55, 0.205, 0.1), rect(p, q, 0.205, 0.55, 0.1)); };
const THOK = { wx: 0.68, wy: 0.79, cy: 0.05, dish: 0.07 };
found('thok-retrocast-cartridges', 'body field x rim', { field: 'body', rim: 'x' }, metal((u, v) => {
  const a = abs(u) / 1.06;
  sunk(max(0.6 - a, v - 0.07), 0, 0.075);
  sunk(rect(a - 0.66, every(v - 0.475, 3, 0.115), 0.1, 0.022), 0, 0.09);
  sunk(rect(u - 0.62, v - 0.82, 0.17, 0.12), 0, 0.14);
  sunk(rect(u + 0.01, v - 0.455, 0.53, 0.155, 0.155), 1, 0.05);
  sunk(rect(u + 0.01, v + 0.215, 0.54, 0.365, 0.02), 1, 0.05);
  sunk(lobes(u, v), 2, 0.085);
}, THOK), {
  shapes: { red: { of: (n) => n === 'Red', map: metal((u, v) => { const d = bigX(u - 0.01, v - 0.01); sunk(d, 3, 0.02); sunk(d + 0.035, 2, 0.06); }, THOK) } },
  list: [
    ['Yellow', { body: anod('#ecca20'), field: anod('#d9ba18'), x: '#f6f5f0' }, 'Anodised aluminium'],
    ['Red', { body: anod('#cd545c'), x: anod('#f2d768'), rim: shiny('#ecc52c') }, 'Anodised aluminium'],
  ],
});

// --- The Gizmo Bazaar: 8-Bit heart ---------------------------------------
// A heart of square blocks in two steps, one on the other, with two blocks missing where the light would shine on it.
const PX = 0.1036, PY = 0.12;
const blocks = (u, v, rows) => { let d = 1e9; for (const [r, a, b] of rows) { const h = ((b - a + 1) * PX) / 2, m = ((a + b) * PX) / 2; d = min(d, rect(abs(u + 0.02) - m, v - 0.59 + r * PY, h, PY * 0.52)); } return d; };
const HEART1 = [[0, 1, 3], [1, 1, 4]], HEART2 = [[1, 2, 3], [2, 1, 4]], tall = (u, v, r0, r1, half) => rect(u + 0.02, v - 0.59 + ((r0 + r1) / 2) * PY, half * PX, ((r1 - r0 + 1) * PY) / 2);
found('the-gizmo-bazaar-8-bit-heart', 'body hole', { hole: 'body' }, metal((u, v) => {
  if (above() > 0.3) return add(above() - 0.11, 0);
  if (above() < -0.2) return;
  let d = min(blocks(u, v, HEART1), tall(u, v, 2, 5, 5.5)), e = min(blocks(u, v, HEART2), tall(u, v, 2, 5, 4.5));
  for (let i = 0; i < 5; i++) { d = min(d, tall(u, v, 5, 6 + i, 4.5 - i)); if (i < 4) e = min(e, tall(u, v, 5, 6 + i, 3.5 - i)); }
  raised(d, 0, 0.05, 0.012); raised(e, 0, 0.105, 0.012);
  carve(max(min(rect(u - 0.195, v - 0.36, 0.055, 0.066), rect(u - 0.3, v - 0.235, 0.055, 0.066)), 0 - above()), 0.012, 1);
}, { wx: 0.74, wy: 0.77, cy: 0.03, high: 1.04, tilt: 0, dish: 0.02, corner: 0.17, edge: 0.09 }), { list: [['Pink', { body: coat('#da1a66'), hole: coat('#a0102c') }, 'Printed in 3D']] });

// --- Thock King: Retro Devices 3 in 1 ------------------------------------
// A foot with a slot in its front, and three lids for it: a handheld game, a pocket calculator and an early desktop computer.
const RETRO = { wx: 0.73, wy: 0.73, cy: 0, high: 1.1, tilt: 0, dish: 0, corner: 0.17, edge: 0.07, sides: (x, y, z) => {
  if (z < 0.2 || z > 0.8) return;
  carve(max(abs(z - 0.66) - 0.012, -dist() - 0.03), 0.015);
  if (y < 0) carve(max(rect(x, z - 0.4, 0.52, 0.05, 0.03), -dist() - 0.06), 0.012, 1);
} };
found('thock-king-retro-devices-3-in-1', 'body slot glass dark red orange', { slot: 'body', red: 'body' }, metal((x, y) => {
  if (abs(above()) > 0.3) return add(abs(above()) - 0.07, 0);
  raised(max(rect(x + 0.03, y - 0.24, 0.57, 0.355, 0.05), hypot(max(x - 0.31, 0), max(0.13 - y, 0)) - 0.235), 3, 0.035);
  sunk(rect(x + 0.03, y - 0.235, 0.385, 0.265, 0.05), 2, 0.035);
  raised(min(rect(x + 0.42, y + 0.39, 0.2, 0.072, 0.02), rect(x + 0.42, y + 0.39, 0.072, 0.2, 0.02)), 3, 0.06);
  raised(min(disc(x - 0.31, y + 0.41, 0.095), disc(x - 0.5, y + 0.25, 0.095)), 4, 0.06);
  raised(min(line(x, y, -0.16, -0.61, -0.07, -0.55, 0.045), line(x, y, 0.06, -0.61, 0.15, -0.55, 0.045)), 3, 0.05);
  sunk(rect(x, y + 0.245, 0.15, 0.05, 0.05), 0, 0.03);
  sunk(min(line(x, y, 0.37, -0.57, 0.46, -0.66, 0.024), line(x, y, 0.45, -0.5, 0.55, -0.6, 0.024), line(x, y, 0.53, -0.43, 0.63, -0.53, 0.024)), 1, 0.05);
}, RETRO), {
  defaults: { glass: '#d6dcda', orange: '#f07f28' },
  shapes: {
    calculator: { of: (n) => /calculator/.test(n), map: metal((x, y) => {
      if (abs(above()) > 0.3) return add(abs(above()) - 0.07, 0);
      raised(rect(x, y - 0.31, 0.6, 0.28, 0.09), 0, 0.05, 0.03);
      sunk(rect(x, y - 0.325, 0.5, 0.165, 0.05), 2, 0.02);
      sunk(rect(x, y + 0.34, 0.58, 0.315, 0.04), 0, 0.05);
      const kx = every(x, 3, 0.36), last = x > 0.18;
      if (last) { raised(rect(x - 0.36, y + 0.155, 0.13, 0.07, 0.03), 3, 0.03); raised(rect(x - 0.36, y + 0.43, 0.135, 0.165, 0.03), 5, 0.04); }
      else raised(rect(kx, every(y + 0.345, 3, 0.19), 0.13, 0.068, 0.03), 3, 0.03);
    }, RETRO) },
    computer: { of: (n) => /computer/.test(n), map: metal((x, y) => {
      carve(max(y + 0.46, -0.17 - above()), 0.03);
      sunk(rect(x, y - 0.26, 0.53, 0.31, 0.06), 2, 0.05);
      sunk(rect(x + 0.49, y + 0.24, 0.055, 0.055, 0.03), 1, 0.04);
      sunk(rect(x - 0.38, y + 0.24, 0.185, 0.085, 0.02), 0, 0.03);
      sunk(rect(x - 0.17, y + 0.24, 0.39, 0.032, 0.02), 1, 0.06);
      sunk(rect(x - 0.38, y + 0.605, 0.14, 0.075, 0.03), 1, 0.2);
      raised(rect(x - 0.38, y + 0.605, 0.07, 0.04, 0.02), 0, -0.165);
    }, RETRO) },
  },
  list: ['White #eceae6 #9b9b9c #353d49 #b9393a', 'Pink #edabb4 #c07883 #30313b #b9393a', 'Gray #828a88 #4a5150 #323b47 #b53230', 'Red #cc2229 #7c1118 #2a2e38 #e0602c', 'Black #2f3035 #1d1d21 #4b5b6f #a84440'].flatMap((l) => {
    const [name, body, slot, dark, red] = l.split(' '), f = { body: coat(body), slot: coat(slot), dark: coat(dark), red: coat(red) };
    return [[name, f], [`${name} calculator`, f], [`${name} computer`, f]];
  }),
});

// --- Thock King: Water Cooler --------------------------------------------
// An office water dispenser: a white box with a hot and a cold tap in a niche, and a big clear blue bottle with three rims upside down on it.
const RIMS = [1.18, 1.53, 1.88];
found('thock-king-water-cooler', 'body water hot cold go', {}, (x, y, z) => {
  begin();
  const W = 0.72, H = 0.98, r = hypot(x, y - 0.06);
  add(box(x, y - 0.02, z - H / 2, W, W - 0.02, H / 2, 0.06), 0);
  if (z < 1.1 && y < 0) {
    add(box(x, y + 0.36, z - 0.48, 0.52, 0.42, 0.48, 0.05), 0);
    carve(box(x, y + 0.8, z - 0.54, 0.43, 0.34, 0.3, 0.05), 0.02, 0);
    melt(box(x, y + 0.66, z - 0.12, 0.5, 0.18, 0.14, 0.06), 0.03, 0);
    const a = abs(x) - 0.24;
    add(limb(a, y, z, 0, -0.5, 0.6, 0, -0.62, 0.46, 0.08, 0.05), 0);
    add(box(a, y + 0.68, z - 0.67, 0.12, 0.13, 0.085, 0.04), x < 0 ? 2 : 3);
    add(ball(x - 0.06, y + 0.76, z - 0.93, 0.07), 2);
    add(ball(x - 0.27, y + 0.76, z - 0.93, 0.07), 4);
  }
  if (abs(x) > 0.6) carve(max(abs(abs(y - 0.05) - 0.24) - 0.012, W - 0.03 - abs(x), 0.1 - z, z - 0.9), 0.02);
  if (z > 0.9) {
    let d = slab(r - 0.465, z, 1.1, 1.97, 0.08);
    for (const h of RIMS) d = smin(d, hypot(max(r - 0.48, 0), max(abs(z - h) - (h > 1.8 ? 0.05 : 0.01), 0)) - 0.055, 0.015);
    d = smin(d, slab(r - 0.35, z, 0.9, 1.2, 0.03), 0.04);
    add(smax(d, -slab(r - 0.31, z, 1.93, 2.3, 0.04), 0.04), 1);
  }
  return dist();
}, { step: 0.75, list: [['White and blue', { body: '#eeebe8', water: { c: '#4e94d2', clear: 0.5 }, hot: '#d3323a', cold: '#1d5fae', go: '#14803a' }]] });

// --- Thock King: Xao Long Bao Soup Dumpling ------------------------------
// A round bamboo steamer with twelve slats and slots in its floor, and one big pleated soup dumpling on it.
found('thock-king-xao-long-bao-soup-dumpling', 'body dough slot broth', { slot: 'body', broth: 'dough' }, (x, y, z) => {
  begin();
  const r = hypot(x, y), a = atan2(y, x), s = PI / 6;
  add(slab(r - 0.9, z, 0, 0.98, 0.05), 0);
  let w = a + PI / 2; w -= s * round(w / s);
  if (r > 0.6) add(slab(max(r - 0.99, abs(w) * r - 0.23), z, 0.02, 0.86, 0.05), 0);
  if (z < 0.84 && r > 0.8 && r < 0.93) paint(0.225 - abs(w) * r, 2);
  if (z > 0.5 && r < 1) {
    carve(slab(r - 0.79, z, 0.86, 1.4, 0.03), 0.03, 0);
    const row = round(x / 0.36), sy = every(y - (row & 1 ? 0.075 : 0), 11, 0.15);
    carve(max(rect(x - row * 0.36, sy, 0.13, 0.032, 0.03), r - 0.77, 0.75 - z), 0.01, 2);
  }
  if (z > 0.7) {
    const t = clamp((r - 0.08) / 0.62), pleat = sin(13 * (a + 0.9 * (1 - t)) + 0.6 * sin(a * 2 + 1)), deep = (0.026 + 0.012 * sin(a * 3 + 2)) * (1 - smooth(0.45, 0.9, t)) * smooth(0, 0.15, t);
    let d = smax(egg(x, y, z - 1.14, 0.72, 0.72, 0.43), 0.88 - z, 0.08);
    d = smin(d, limb(x, y, z, 0, 0, 1.45, 0.02, 0.0, 1.64, 0.2, 0.1), 0.18);
    add(d + deep * pleat, 1);
    carve(ball(x - 0.02, y, z - 1.74, 0.11), 0.03, 3);
  }
  return dist();
}, { step: 0.7, list: [['White and bamboo', { body: coat('#c08430'), slot: '#4d2a10', dough: '#f0eee2', broth: '#f3e9a8' }]] });

// --- The Eye Key: Horus --------------------------------------------------
// The falcon god as a bust: a hooked beak, the marked eyes, a striped head cloth that falls to the front corners and a big arch on
// each side. The first run of 2018 wears a collar with a fringe; the sharper remake of 2025 shows its breast with bars across.
const horus = (v2) => (x, y, z) => {
  begin();
  const far = box(x, y + 0.06, z - 0.97, 1.09, 1.14, 1.0); if (far > 0.1) return far;
  const ax = abs(x), r = hypot(y - 0.02, z);
  add(cap(x, y, z, 0.5, 0.2, 0, 1.4), 0);
  melt(limb(x, y, z, 0, 0.42, 0.7, 0, 0.1, 1.45, 0.5, 0.465), 0.15, 0);
  if (z > 1.12 && y > 0.05) paint(-1, 1);
  const b = dist();
  // the breast between the ends of the cloth
  if (y < -0.3) {
    melt(limb(x, y, z, 0, -0.38, 1.25, 0, -0.52, 0.45, 0.33, 0.36), 0.1, 6);
    if (v2) { if (z < 0.88 && ax < 0.45) paint(min(abs(z - 0.64) - 0.05, abs(z - 0.36) - 0.05, z - 0.18), 11); }
    else if (z < 0.62) { add(smax(max(ax - 0.42, z - 0.62), b - 0.03, 0.03), 11); if (z > 0.24 && z < 0.5) paint(abs(every(x, 4, 0.18)) - 0.045, 4); }
  }
  // the arch on each side, and the field in it
  if (b > 0.35) add(b - 0.09, 0);
  else if (ax > 0.4) {
    const band = abs(r - 0.72) - 0.12;
    add(smax(band, b - 0.055, 0.05), 2);
    paint(max(r - 0.6, b - 0.04), 3);
  }
  // the ends of the cloth, in seven stripes
  const th = b < 0.35 && r > 0.8 ? (atan2(z, -y) * 180) / PI : 180;
  if (th < 108) {
    const edges = [0, 40, 50, 62, 71, 82, 91, 105]; let i = 1; while (i < 7 && th > edges[i]) i++;
    const gap = min(th - edges[i - 1] + (i === 1 ? 9 : 0), edges[i] - th) * 0.0175 * r;
    add(smax(max(0.87 - r, lerp(0.42, 0.3, clamp(z)) - ax, z - 1.42), b - 0.085 * smooth(0, 0.035, gap), 0.03), i & 1 ? 4 : 5);
  }
  // the head
  if (z > 0.9) {
    add(smax(egg(x, y + 0.33, z - 1.48, 0.53, 0.6, 0.45), y - 0.13, 0.05), 6);
    melt(egg(x, y + 0.64, z - 1.37, 0.36, 0.34, 0.22), 0.1, 6);
    const h = dist();
    if (h < 0.15) {
      add(smax(line(x, y, 0, -0.5, 0, 0.3, 0.17 + 0.16 * clamp(y + 0.5)), max(h - 0.03, 1.5 - z), 0.03), 7);
      if (ax > 0.12 && y < 0.2) {
        const m = min(poly(y, z, [-0.86, 1.52, -0.66, 1.73, -0.42, 1.79, -0.34, 1.62, -0.45, 1.37, -0.57, 1.48]), path(y, z, [-0.44, 1.71, -0.26, 1.72, -0.12, 1.61, -0.08, 1.45, -0.12, 1.3], 0.07));
        add(smax(m, h - 0.02, 0.02), 8);
        add(ball(ax - 0.4, y + 0.6, z - 1.62, 0.115), x < 0 ? 9 : 12);
      }
    }
    const bx = x * 1.15;
    add(smin(limb(bx, y, z, 0, -0.84, 1.44, 0, -1.02, 1.38, 0.2, 0.15), limb(bx, y, z, 0, -1.02, 1.38, 0, -1.12, 1.17, 0.14, 0.03), 0.06), 10);
  }
  return dist();
};
const TEAL = '#2f626c', OCHRE = anod('#d09a26'), INK = '#2b2a2d', CHALK = '#efece6';
found('the-eye-horus', 'body upper arch field stripe band face crown mask eye beak collar eye2', { upper: 'body', eye2: 'eye' }, horus(false), {
  step: 0.85, shapes: { v2: { of: (n) => /V2/.test(n), step: 0.85, map: horus(true) } },
  list: [
    ['Horus Aswad', { body: OCHRE, arch: INK, field: OCHRE, stripe: OCHRE, band: INK, face: INK, crown: OCHRE, mask: CHALK, eye: OCHRE, beak: OCHRE, collar: CHALK }],
    ['Horus Alasfar', { body: OCHRE, upper: CHALK, arch: CHALK, field: OCHRE, stripe: OCHRE, band: CHALK, face: INK, crown: OCHRE, mask: CHALK, eye: OCHRE, beak: OCHRE, collar: CHALK }],
    ['Horus Arijwani', { body: OCHRE, arch: OCHRE, field: '#46307c', stripe: '#46307c', band: OCHRE, face: CHALK, crown: OCHRE, mask: OCHRE, eye: '#46307c', beak: INK, collar: OCHRE }],
    ['Horus Akhdir', { body: '#23784a', upper: CHALK, arch: CHALK, field: '#23784a', stripe: '#2f8a56', band: CHALK, face: INK, crown: '#23784a', mask: CHALK, eye: '#2f8a56', beak: CHALK, collar: CHALK }],
    ['Horus Bunaa', { body: CHALK, arch: anod('#a8572e'), field: CHALK, stripe: anod('#a8572e'), band: CHALK, face: INK, crown: CHALK, mask: CHALK, eye: '#c2622f', beak: anod('#b8682f'), collar: CHALK }],
    ['Horus Dakn', { body: TEAL, upper: INK, arch: INK, field: TEAL, stripe: TEAL, band: OCHRE, face: CHALK, crown: INK, mask: OCHRE, eye: '#3d8794', beak: TEAL, collar: INK }],
    ['Horus Sama', { body: TEAL, upper: OCHRE, arch: OCHRE, field: TEAL, stripe: TEAL, band: OCHRE, face: CHALK, crown: TEAL, mask: OCHRE, eye: '#3d8794', beak: TEAL, collar: OCHRE }],
    ['God of Egypt V2', { body: '#27304a', arch: anod('#a3942c'), field: '#d8732a', stripe: '#2f86c0', band: anod('#a3942c'), face: '#d3ba80', crown: '#34425c', mask: '#262a35', eye: '#2f66e0', eye2: '#cf2230', beak: '#3a3a40', collar: '#c8702c' }],
  ],
});

// --- The Eye Key: Krampus - Kramping -------------------------------------
// The Christmas demon looks out of a thick mane: an angry skull with bared teeth, two short ringed horns, and behind them a
// green pack with teal bundles and something orange on it.
const MANE = [0.66, -0.82, 0.2, 0.3, 0.7, -0.68, 0.6, 0.31, 0.6, -0.36, 1.0, 0.3, 0.28, -0.27, 1.21, 0.28, 0, -0.29, 1.25, 0.28];
const PACK = [0.8, 0.3, 0.62, 0.22, 0.66, 0.42, 1.12, 0.24, 0.3, 0.52, 1.24, 0.24];
found('the-eye-krampus-kramping', 'body mane skull hole horn teal orange teeth', { horn: 'skull', teeth: 'skull' }, (x, y, z) => {
  begin();
  const far = box(x, y, z - 0.9, 1.1, 1.18, 0.98); if (far > 0.1) return far;
  const ax = abs(x);
  add(smax(cap(x, y, z, 0.9, 0.14, 0, 1.08), (z - 0.3 - 0.75 * (y + 0.95)) * 0.8, 0.06), 0);
  if (z > 0.3 && y > 0) {
    add(tube(ax, y, z, PACK) - 0.025 * sin(x * 17) * sin(y * 15 + z * 9), 5);
    add(box(x, y - 0.6, z - 1.28, 0.36, 0.26, 0.22, 0.1) - 0.02 * sin(x * 19 + y * 7), 6);
  }
  // the mane, in locks that hang outwards and down
  if (z > 0.7) add(egg(x, y, z - 1.04, 0.62, 0.34, 0.38), 1);
  const m = y > 0.33 ? y - 0.08 : tube(ax, y, z, MANE);
  if (y > 0.33) add(m, 1);
  else if (m < 0.2) { const a = atan2(z - 0.75 + (y + 0.4) * 0.5, ax); add(m - 0.035 * sin(a * 15 + 5 * sin(ax * 6 + y * 5)) - 0.012 * sin(ax * 31 + z * 23), 1); } else add(m - 0.05, 1);
  // the skull, on a plane that looks up at the typist: u to the right, v up its forehead, h out of it
  const k = 1.13, v = ((y + 0.5) * 0.707 + (z - 0.86) * 0.707) / k, h = ((z - 0.86) * 0.707 - (y + 0.5) * 0.707) / k, u = x / k, au = ax / k;
  const near = hypot(x, y + 0.55, z - 0.8) - 0.85;
  if (near > 0.23) add(near, 2);
  else {
    carve(egg(u, v + 0.22, h - 0.12, 0.47, 0.48, 0.3) * k, 0.05, 3);
    let d = egg(u, v - 0.16, h + 0.02, 0.45, 0.32, 0.27);
    d = smin(d, limb(au, v, h, 0.12, -0.04, 0.12, 0.41, -0.02, 0.02, 0.1, 0.09), 0.06);
    d = smin(d, box(u, v + 0.27, h, 0.22, 0.24, 0.2, 0.12), 0.08);
    d = smin(d, box(u, v + 0.49, h, 0.2, 0.11, 0.2, 0.09), 0.05);
    add(d * k, 2);
    if (h > 0) {
      carve(max(poly(au, v, [0.08, 0.03, 0.42, 0.2, 0.43, 0.04, 0.28, -0.05, 0.12, -0.03]) - 0.025, 0.05 - h), 0.03, 3);
      carve(max(poly(au, v, [0, -0.05, 0.1, -0.2, 0.03, -0.23, 0, -0.17]) - 0.015, 0.1 - h), 0.015, 3);
      if (abs(v + 0.38) < 0.13 && au < 0.215) paint(-1, 7);
      carve(max(min(abs(v + 0.38) - 0.014, max(0.034 - abs(every(u, 5, 0.09)), abs(v + 0.38) - 0.11)), au - 0.215, 0.15 - h), 0.01, 3);
    }
    if (v < -0.4) add(limb(x, y, z, 0, -0.78, 0.45, 0, -0.95, 0.1, 0.17, 0.17) - 0.02 * sin(z * 40), 2);
  }
  // the horns
  if (z > 0.95) add(limb(ax, y, z, 0.42, -0.06, 1.24, 0.68, 0.06, 1.66, 0.2, 0.14) - 0.01 * sin((z + ax * 0.6) * 38), 4);
  return dist();
}, { step: 0.8, list: [['Camping', { body: '#1c5a36', mane: '#70332a', skull: glows('#c4e6a4', '#c8f59a'), hole: coat('#1b2b20'), horn: glows('#d3dc85', '#c8f59a'), teal: '#1f8f78', orange: coat('#f0481e'), teeth: glows('#a6d3a6', '#c8f59a') }]] });
