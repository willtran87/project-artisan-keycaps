// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models28.js to models37.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise } from './models14.js';
import { MORE } from './models27.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sign, PI } = Math;

// --- Jelly Key: Cyborg snail -------------------------------------------------------------------------------------------------
// A robot snail in a helmet and goggles, resting its chin on its own slime, with a see-through shell full of machinery.

model('eece1ba0', 'Jelly Key', 'Cyborg snail artisan keycaps (2021/12/17)', 'body face helm badge goggle lens eye horn shell coil core plate gear', { badge: 'coil', goggle: 'coil', core: 'helm', horn: 'helm' }, (x, y, z) => {
  begin();
  // Slime: a melted slab with folds running along it.
  const a0 = atan2(y, x), q = (abs(x) ** 2.6 + abs(y) ** 2.6) ** 0.38462 - 1.0 - 0.022 * sin(a0 * 5 + 1) - 0.014 * sin(a0 * 11);
  const top = 0.44 + 0.06 * sin(x * 4.2 + 2.2) + 0.04 * sin(x * 9 + y * 5) - 0.16 * smooth(-0.5, -1, y);
  add(smax(smax(q + 0.1 * smooth(0.2, 0.5, z), z - top, 0.22), -z, 0.04) * 0.85, 0);
  if (dist() < 0.08) swell(0.028 * sin(z * 17 + 2.4 * sin(x * 3.4 + 0.6) + 1.5 * sin(y * 4)) - 0.03 * smooth(1.35, 1.65, abs(x) + abs(y)));
  // A gap under the chin, so that the head stands clear of the slime.
  if (x < 0.2 && y < 0.2) carve(egg(x + 0.52, (y + 0.44) * 0.8 + (z - 0.96) * 0.6, (z - 0.96) * 0.8 - (y + 0.44) * 0.6, 0.58, 0.56, 0.5), 0.03, 0);
  // The big shell behind.
  const u = x - 0.1, w = y - 0.34, h = z - 0.78, big = egg(u, w, h, 0.94, 0.62, 0.9);
  add(big, 8);
  if (material() === 8 && big < 0.05) {
    const t = atan2(h, u), k = t * 2.2 + 0.7 * sin(w * 4), o = k - floor(k), r = noise(floor(k), floor(w * 4 + 9), 1, 4);
    if (o < 0.1) { paint(-1, 12); swell(-0.02); } else if (r > 0.6) paint(-1, 9); else if (r < 0.2) paint(-1, 11);
    if (t < 1.1 && t > -0.2 && w < 0.12 && abs(every(t - 0.5, 4, 0.3)) < 0.055 && w > -0.42) paint(-1, 11);
  }
  // The curl of the shell, facing the front, with a glass eye in the middle of it.
  const a = x - 0.4, v = (y + 0.26) * 0.77 + (z - 0.88) * 0.64, n = (z - 0.88) * 0.77 - (y + 0.26) * 0.64, r = hypot(a, v);
  if (r < 0.9 && abs(n) < 0.9) {
    const disk = egg(a, v, n, 0.63, 0.62, 0.34);
    add(disk, 9);
    if (material() === 9 && disk < 0.04 && n > 0) {
      const t = atan2(v, a);
      if (r > 0.56) { paint(-1, 12); swell(-0.02); }
      else if (disc(a + 0.18, v + 0.24, 0.24, 0.22) < 0 && disc(a - 0.02, v - 0.1, 0.36) > 0) { paint(-1, 11); swell(0.03); if (hypot(a + 0.1, v + 0.33) < 0.05) paint(-1, 12), swell(-0.02); }
      else if (abs(t + 0.95) < 0.17) { paint(-1, 12); if (sin(r * 60) > 0) swell(0.02); }
      else if (t > -0.6 && t < 0.6 && abs(every(t, 3, 0.4)) < 0.09) paint(-1, 11);
    }
    const e = hypot(a - 0.02, v - 0.13);
    add(egg(a - 0.02, v - 0.13, n - 0.2, 0.35, 0.35, 0.25), 8);
    if (material() === 8 && n > 0.2 && e < 0.36) { if (e > 0.31) paint(-1, 12); else if (abs(atan2(v - 0.13, a - 0.02) + 2.4) < 0.5 || abs(atan2(v - 0.13, a - 0.02) - 1.2) < 0.3) paint(-1, 9); }
    add(egg(a + 0.03, v - 0.16, n - 0.36, 0.19, 0.19, 0.17), 10);
  }
  // Head: chin on the slime, helmet down to the goggles.
  const s = x + 0.52, as = abs(s), p = (y + 0.44) * 0.8 + (z - 0.96) * 0.6, m = (z - 0.96) * 0.8 - (y + 0.44) * 0.6;
  if (hypot(s, p, m) < 0.95) {
    const d = egg(s, p, m, 0.5, 0.47, 0.42);
    add(d, 1);
    if (dist() < 0.05 && material() === 1) {
      if (p > 0.15) { paint(-1, 2); swell(0.045 * smooth(0.15, 0.19, p)); if (m > 0 && as < 0.2 && abs(p - 0.22) < 0.018) paint(-1, 12); }
      else if (m > 0 && abs(p + 0.25 - 0.4 * s * s) < 0.02 && as < 0.2) { paint(-1, 12); swell(-0.02); }
    }
    add(box(s, p - 0.34, m - 0.29, 0.14, 0.07, 0.06, 0.03), 3);
    if (m > 0) {
      add(smax(rect(s, p - 0.03, 0.47, 0.13, 0.12), abs(d - 0.02) - 0.07, 0.04), 4);
      const g = hypot(as - 0.24, p - 0.03);
      add(smax(g - 0.14, d - 0.12, 0.04), 5);
      add(smax(g - 0.085, d - 0.15, 0.03), 6);
    }
    // Feelers.
    add(limb(as, p, m, 0.28, 0.34, 0.1, 0.4, 0.62, 0.02, 0.035, 0.03), 7);
    add(ball(as - 0.41, p - 0.66, m - 0.02, 0.075), 7);
  }
  // Metal joints where the body goes into the slime.
  add(min(ball(x + 0.12, y + 0.72, z - 0.56, 0.09), ball(x + 0.94, y + 0.42, z - 0.5, 0.1), ball(x - 0.95, y + 0.3, z - 0.52, 0.09), ball(x - 0.06, y + 0.6, z - 0.66, 0.07)), 12);
  return dist();
}, { name: 'Cyborg snail', step: 0.6, defaults: { lens: '#f4f2ee', eye: '#c8202c', gear: { c: '#5c5654', metal: true }, plate: '#eeeeee' } });

// --- Jelly Key: Charming Christmas -------------------------------------------------------------------------------------------
// The gift box: four plump corners tied up with a ribbon, a lid that overhangs a little, and a fat bow.

const CHARMING_LOOP = [
  // turn, tilt up from the lid, length, size
  [1.4, 0.95, 0.38, 1.1], [2.9, 0.5, 0.38, 1.1], [0.2, 0.55, 0.38, 1.1], [-1.5, 0.3, 0.22, 0.8],
].map(([a, t, l, k]) => [cos(a) * cos(t), sin(a) * cos(t), sin(t), -sin(a), cos(a), -cos(a) * sin(t), -sin(a) * sin(t), cos(t), l, k]);

model('6de9bdf8', 'Jelly Key', 'Charming Christmas artisan keycaps (2024/12/23)', 'body lid ribbon', { lid: 'body' }, (x, y, z) => {
  begin();
  const ax = abs(x), ay = abs(y), near = min(ax, ay), groove = 0.1 * smooth(0.32, 0.08, near);
  const wide = (ax ** 5 + ay ** 5) ** 0.2, lid = smooth(0.66, 0.7, z);
  // Box and lid, both pinched in where the ribbon goes round.
  const side = wide - 0.97 - 0.03 * lid + 0.06 * z + groove * 1.1;
  add(smax(smax(side, z - 0.96 + groove * 1.1 + 0.05 * wide ** 4, 0.2), -z, 0.05) * 0.86, z > 0.68 ? 1 : 0);
  // Ribbon down the four sides.
  const band = smax(near - 0.125, smax(wide - 0.94 - 0.02 * lid + 0.06 * z, z - 0.93, 0.2), 0.08);
  add(max(band, -z), 2);
  // Bow.
  const h = z - 0.96;
  if (hypot(x, y, h - 0.2) < 1.05) {
    for (let i = 0; i < CHARMING_LOOP.length; i++) {
      const f = CHARMING_LOOP[i], a = x * f[0] + y * f[1] + h * f[2], b = x * f[3] + y * f[4], c = x * f[5] + y * f[6] + h * f[7], l = f[8], k = f[9];
      // A flattened hoop, open sideways.
      const e = (hypot((a - l) / (l + 0.02), c / (0.2 * k)) - 1) * 0.15 * k;
      add(smax(abs(e) - 0.045, abs(b) - 0.13 * k * smooth(-0.1, 0.35, a) - 0.05, 0.05) * 0.8, 2);
    }
    add(egg(x, y, h - 0.1, 0.14, 0.14, 0.12), 2);
  }
  return dist();
}, { name: 'Charming Christmas', step: 0.6 });

// --- Jelly Key: Retro TV series: Galaxy Thieves ------------------------------------------------------------------------------
// A little television shaped like a helmet, with a comic-book explosion on its fat screen and a panelled, painted shell:
// BOOM! in fat yellow letters over a red star with a blue edge, rays below it, puffs of white smoke all round.

const boomB = [0, -1, 0, 1, 0.8, 0.8, 0.8, 0.2, 0, 0, 1, -0.3, 0.9, -0.9, 0, -1], boomM = [0, -1, 0.05, 1, 0.5, 0, 0.95, 1, 1, -1];
const boomStar = [-0.72, 0.42, -0.66, 0.98, -0.34, 0.66, -0.16, 1.02, 0.04, 0.68, 0.36, 1.02, 0.42, 0.62, 0.8, 0.72, 0.6, 0.3];
/** A pen stroke through a list of points: x, y, x, y, … */
const penned = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };
/** What is on the glass, s and t running from -1 to 1 across it: 9 smoke, 12 letters, 13 their dark edge, 14 red, 15 blue. */
const boomPicture = (s, t) => {
  const v = t + 0.02 - 0.06 * s;
  if (abs(v) < 0.6) {
    const o = (hypot((abs(s + 0.13) - 0.2) / 0.17, v / 0.4) - 1) * 0.17;
    if (o < -0.095) return 13;
    const d = min(o, penned((s + 0.86) / 0.24, v / 0.36, boomB, 0.24) * 0.24, penned((s - 0.31) / 0.33, v / 0.36, boomM, 0.2) * 0.36, rect(s - 0.84, v - 0.1, 0.055, 0.34), disc(s - 0.84, v + 0.42, 0.06, 0.09));
    if (d < 0.045) return d < 0 ? 12 : 13;
  }
  if (t > 0.2) { const p = poly(s, t, boomStar); return p < -0.1 ? 14 : p < 0.03 ? 15 : 9; }
  if (abs(s) > 0.62 - 0.1 * t) return 9;
  const a = atan2(s, 0.1 - t) * 4.6 + 0.5, q = floor(a);
  return a - q > 0.5 ? 9 : q & 1 ? 15 : 14;
};

model('888826c2', 'Jelly Key', 'Retro TV series – Galaxy Thieves artisan keycaps (2022/11/05)', 'body hood rear block base bar seam ear bezel screen vent lamp word edge star flash', {
  hood: 'body', rear: 'hood', block: 'body', base: 'rear', bar: 'block', seam: 'body', ear: 'body', lamp: 'bar',
}, (x, y, z) => {
  // f comes out of the screen, w runs up it.
  const ax = abs(x), f = -0.92 * (y + 1.02) + 0.392 * (z - 0.3), w = 0.392 * (y + 1.02) + 0.92 * (z - 0.3);
  begin();
  const side = ax - 1.0 + 0.14 * max(0, z - 0.36), roof = z - 1.6 + 0.4 * (y - 0.02) ** 2 + 0.2 * x * x;
  const plan = smax(side, y - 1.0 + 0.2 * z, 0.6);
  add(smax(smax(plan, f, 0.24), smax(roof * 0.85, -z, 0.02), 0.44), 0);
  if (dist() > 0.3) return dist() - 0.1;
  const back = y - 0.02 + 0.34 * smooth(0.55, 0.95, ax) - 0.5 * clamp(z - 1.2, -0.7, 0.4), low = z - 0.38;
  if (low < 0) {
    paint(-1, 4);
    if (ax > 0.9 && y > -0.75) {
      // Bumpers along the side.
      const k = every(y - 0.05, 3, 0.52);
      if (rect(k, z - 0.2, 0.19, 0.1, 0.04) < 0) { paint(-1, abs(y - 0.05) < 0.25 ? 11 : 5); swell(0.02); }
    } else if (y < -0.6) {
      // Honeycomb vents at the corners, slots in the middle, a lamp on the right.
      const g = rect(x + 0.62, z - 0.2, 0.17, 0.12, 0.06);
      if (g < 0) { paint(-1, g > -0.03 ? 6 : 10); if (g < -0.03) swell(-0.02); }
      else if (rect(x + 0.08, z - 0.22, 0.27, 0.05) < 0) paint(-1, 10);
      else if (rect(x - 0.32, z - 0.2, 0.07, 0.13) < 0) paint(-1, 5);
      else if (hypot(x - 0.66, z - 0.2) < 0.13) { paint(-1, hypot(x - 0.66, z - 0.2) < 0.08 ? 11 : 6); swell(0.03); }
    }
  } else if (back < 0) paint(-1, 1);
  else if (ax < 0.6 && z > 0.8) { paint(-1, 2); if (ax < 0.42 && back > 0.12 && back < 0.6) paint(-1, 3); }
  else if (noise(x * 3, y * 3, z * 3, 8) > 0.58) paint(-1, 3);
  if (low > 0 && abs(back) < 0.035) { swell(0.02); paint(-1, 6); }
  // Two lines run over the hood and round the plate on top.
  if (low > 0 && back < 0 && z > 0.7 && abs(rect(x, y + 0.2, 0.5, 0.17, 0.05)) < 0.02) paint(-1, 6);
  if (abs(low) < 0.03) paint(-1, 6);
  if (ax > 0.6 && low > 0) {
    // Oval windows in the sides, with a couple of wires behind them.
    const e = rect(y - 0.24, z - 0.8, 0.32, 0.3, 0.22);
    if (e < 0) { paint(-1, e > -0.05 ? 6 : 7); swell(0.03 * smooth(0, -0.05, e)); if (e < -0.1 && abs(sin(y * 20 + z * 4)) < 0.3) paint(-1, 3); }
  }
  if (y < 0.4) {
    const s = rect(x, w - 0.68, 0.75, 0.54, 0.3);
    if (s < 0.1) {
      add(smax(s - 0.035, f - 0.03, 0.05), 8);
      add(smax(egg(x, w - 0.68, f + 0.16, 1.02, 0.76, 0.28), s + 0.03, 0.03), 9);
      if (dist() < 0.03 && material() === 9) { const m = boomPicture(x / 0.72, (w - 0.68) / 0.52); paint(-1, m); if (m === 12) swell(0.02); }
    }
  }
  return dist();
}, { name: 'Retro TV series: Galaxy Thieves', step: 0.6, defaults: { bezel: '#1e1e22', screen: '#ece4dc', seam: '#eef2f6', vent: '#26262e', word: '#ffd428', edge: '#a43c10', star: '#e03418', flash: '#1c74d8' } });

// --- Jelly Key: Gaccha series: Capsule Keepers -------------------------------------------------------------------------------
// A toy vending machine on two big feet: a thick-rimmed window full of balls on top, a hatch, a knob and a pair of mitts in front.

model('57e0650', 'Jelly Key', 'Gaccha series: Capsule Keepers artisan keycaps (2025/6/5)', 'body rim wall court ball hatch foot grip knob leaf dial', { wall: 'rim', knob: 'hatch', dial: 'foot' }, (x, y, z) => {
  begin();
  const ax = abs(x);
  // v runs up the window, n comes out of it.
  const v = (y - 0.16) * 0.94 + (z - 1.2) * 0.34, n = (z - 1.2) * 0.94 - (y - 0.16) * 0.34;
  // p runs up the front, f comes out of it.
  const p = (z - 0.46) * 0.86 + (y + 0.76) * 0.51, f = (z - 0.46) * 0.51 - (y + 0.76) * 0.86;
  const belly = 0.86 + 0.1 * smooth(1.0, 0.3, z);
  add(smax(smax(smax(rect(x, y - 0.06, belly, belly + 0.04, 0.4), f - 0.02, 0.2), n, 0.1), -z, 0.05) * 0.9, 0);
  // Window: a deep tray with a fat rim.
  const pane = rect(x, v, 0.86, 0.58, 0.34);
  carve(max(pane + 0.06, -n - 0.42), 0.03, n < -0.38 ? 3 : 2);
  add(hypot(max(abs(pane) - 0.03, 0), max(abs(n - 0.02) - 0.07, 0)) - 0.115, 1);
  if (pane < 0) {
    const m = n + 0.26;
    add(min(ball(x + 0.02, v + 0.28, m, 0.2), ball(x - 0.4, v + 0.3, m, 0.2), ball(x - 0.6, v + 0.02, m, 0.19)), 4);
  }
  if (y < -0.4) {
    // Hatch with a ball waiting in it.
    const o = rect(x + 0.08, p - 0.02, 0.36, 0.42, 0.22);
    carve(max(o + 0.05, -f - 0.16), 0.02, 2);
    add(hypot(o, f - 0.02) - 0.075, 5);
    add(ball(x + 0.08, p - 0.02, f + 0.04, 0.24), 4);
    // Mitts over a round knob.
    add(min(ball(x - 0.44, p - 0.4, f - 0.12, 0.16), ball(x - 0.68, p - 0.36, f - 0.1, 0.16)), 7);
    melt(ball(x - 0.57, p - 0.27, f - 0.12, 0.13), 0.06, 7);
    add(smax(hypot(x - 0.56, p + 0.01) - 0.15, abs(f - 0.05) - 0.07, 0.04), 8);
    add(egg(x - 0.56, p + 0.01, f - 0.12, 0.08, 0.08, 0.06), 10);
    // A hook on the left.
    add(hypot(rect((x + 0.66) * 0.96 + (p - 0.12) * 0.26, p - 0.12, 0.05, 0.13, 0.05), f - 0.05) - 0.05, 8);
    // Feet.
    { const a = (ax - 0.79) * 0.8 - (y + 0.78) * 0.6, b = (y + 0.78) * 0.8 + (ax - 0.79) * 0.6; add(smax(egg(a, b, z - 0.14 + 0.5 * a, 0.33, 0.27, 0.32) * 0.9, -z, 0.05), 6); }
  }
  // Flippers on the sides, a stud at the top left and one at the back.
  add(egg(ax - 0.99, (y + 0.42) * 0.9 - (z - 0.66) * 0.43, (z - 0.66) * 0.9 + (y + 0.42) * 0.43, 0.1, 0.15, 0.32), 9);
  add(min(ball(x + 0.86, y + 0.6, z - 0.86, 0.08), ball(x - 0.3, y - 0.92, z - 1.3, 0.1)), 9);
  return dist();
}, { name: 'Gaccha series: Capsule Keepers', step: 0.7 });

// --- Jelly Key: Cosmos series: Astronaut odyssey -----------------------------------------------------------------------------
// A glass helmet with a galaxy swirling in it: an astronaut floats in the middle, and a panelled collar runs round the bottom.

model('d8bcd4bd', 'Jelly Key', 'Cosmos series - Astronaut odyssey artisan keycaps (2022/03/16)', 'body swirl haze suit chest visor planet collar grille mesh line trim hose', { haze: 'swirl', trim: 'grille', hose: 'trim', chest: 'suit' }, (x, y, z) => {
  begin();
  const ax = abs(x), q = (ax ** 3 + abs(y) ** 3) ** (1 / 3), r = hypot(x, y);
  // Dome, cut open where the galaxy opens up.
  const dome = egg(x, y, z - 0.42, 0.9, 0.9, 1.16), lid = (z - 1.16) * 0.95 - y * 0.31;
  add(smax(dome, lid, 0.03), 0);
  if (dist() > 0.5) return dist() - 0.1;
  carve(egg(x, y + 0.02, lid - 0.02, 0.58, 0.58, 0.42), 0.04, 1);
  if (material() === 0 && dist() < 0.04) {
    const t = atan2(y, x), k = sin(t * 2 + z * 7 + 3 * noise(x * 2, y * 2, z * 2, 4));
    if (abs(lid + 0.05) < 0.035) paint(-1, 2); else if (abs(lid + 0.24) < 0.07 && ax > 0.52 && y < 0.3) paint(-1, 7); else if (k > 0.55) paint(-1, 1); else if (k < -0.85) paint(-1, 2);
  } else if (material() === 1 && dist() < 0.04) {
    const t = atan2(y, x), k = sin(t * 3 - r * 13 + 2 * noise(x * 3, y * 3, 1, 2));
    if (k > 0.1) paint(-1, 2); else if (k < -0.8) paint(-1, 0);
  }
  // Astronaut, sitting back in the swirl.
  const s = x - 0.02, as = abs(s), v = y * 0.6 + (z - 1.3) * 0.8, n = (z - 1.3) * 0.6 - y * 0.8;
  if (hypot(s, y, z - 1.1) < 0.9) {
    add(egg(s, y - 0.02, z - 1.0, 0.18, 0.16, 0.22), 3);
    if (material() === 3 && dist() < 0.03 && y < 0 && as < 0.12 && z > 0.9) paint(-1, 4);
    melt(tube(as, y, z, [0.1, -0.06, 0.88, 0.1, 0.27, -0.28, 1.0, 0.095, 0.33, -0.4, 0.9, 0.09]), 0.03, 3);
    melt(tube(as, y, z, [0.17, 0.0, 1.12, 0.08, 0.36, -0.04, 1.02, 0.08, 0.46, -0.1, 1.14, 0.075]), 0.03, 3);
    const h = hypot(s, y - 0.06, z - 1.4);
    add(h - 0.2, 3);
    if (material() === 3 && h < 0.26 && n > 0) { const e = rect(s, v - 0.09, 0.145, 0.13, 0.1); if (e < 0) paint(-1, 5); }
  }
  add(ball(x - 0.46, y - 0.34, z - 1.3, 0.16), 6);
  add(min(ball(x + 0.52, y + 0.02, z - 1.08, 0.05), ball(x - 0.2, y + 0.6, z - 0.96, 0.05)), 12);
  // Collar.
  const e = (q - 1.02 + 0.32 * max(0, z - 0.12)) * 0.95, c = smax(smax(e, z - 0.56, 0.08), -z, 0.03);
  add(c, 7);
  if (material() === 7 && c < 0.05) {
    if (y < -0.5) {
      // Two padded vents either side of a latch.
      const g = rect(ax - 0.5, z - 0.25, 0.31, 0.24, 0.12);
      if (g < 0) { paint(-1, 8); swell(0.07 * smooth(0, -0.05, g)); if (g < -0.075) { const i = floor((z + 9) * 9), a = ax * 8 + (i & 1) * 0.5; paint(-1, abs(a - floor(a) - 0.5) < 0.28 ? 10 : 9); swell(-0.05); } }
      else if (g < 0.035) paint(-1, 10);
      else if (hypot(ax - 0.07, (z - 0.28) * 0.6) < 0.035) paint(-1, 10);
      if (ax > 0.82 && z < 0.24) { paint(-1, 12); if (sin(y * 50) > 0.2) swell(0.03); }
    } else if (ax > 0.7) {
      const t = y - 0.35 * (z - 0.26);
      if (hypot(y + 0.36, z - 0.28) < 0.05 || rect(y + 0.16, z - 0.28, 0.035, 0.08) < 0) paint(-1, 10);
      else if (abs(t - 0.06) < 0.025) paint(-1, 10);
      else if (t > 0.18 && t < 0.46 && z < 0.46 && z > 0.08) paint(-1, t < 0.21 || t > 0.43 ? 10 : 11);
      if (y > 0.02 && z > 0.45) paint(-1, 11);
    }
  }
  return dist();
}, { name: 'Cosmos series: Astronaut odyssey', step: 0.5, defaults: { suit: '#e4e6ea', visor: '#0e0e14', line: '#1c1a20', collar: '#f0eeec', mesh: '#8c8c8c', planet: '#c8d4e8' } });

// --- Jelly Key: The Rehabilitation of Lost Cities ----------------------------------------------------------------------------
// A clear cube with a ruined city inside: roofs under the top, pillared fronts, and rivers running out over the ground.

const REHAB_ROOF = (x, y) => { const i = floor(x * 4.2 + 0.5), j = floor(y * 4.2 + 0.5); return [x * 4.2 - i, y * 4.2 - j, noise(i * 3.7 + 0.5, j * 5.3 + 0.5, 1, 7), i, j]; };

model('fa232e06', 'Jelly Key', 'The Rehabilitation of Lost Cities (2020/05/29)', 'body wall roof pane moss soil river bank street', { roof: 'wall', bank: 'river' }, (x, y, z) => {
  begin();
  const t = 1 - 0.07 * z, c = box(x / t, y / t, z - 0.86, 0.95, 0.95, 0.86, 0.24) * 0.94;
  add(c, 0);
  if (c > 0.12) return c - 0.05;
  const ax = abs(x), ay = abs(y), h = z - 0.86, side = max(ax, ay), top = h > side * 0.92;
  const green = noise(x * 4.4, y * 4.4, z * 4.4, 3);
  if (top) {
    // Roofs, seen through the top.
    const e = rect(x, y, 0.71, 0.71, 0.12);
    if (e < 0) {
      const [a, b, k] = REHAB_ROOF(x, y), o = max(abs(a), abs(b));
      if (green > 0.6) { paint(-1, 4); swell(-0.02 * noise(x * 16, y * 16, 1, 2)); }
      else if (k > 0.22 && o < 0.4) { paint(-1, o < 0.17 && k > 0.6 ? 3 : o > 0.3 ? 2 : 1); swell(o > 0.3 ? 0 : -0.03); }
      else { paint(-1, k < 0.4 ? 8 : 3); swell(k < 0.4 ? -0.03 : -0.07); }
    }
  } else {
    const front = ay > ax, u = front ? x : y * 1.04 + 5, a = front ? x : y, e = rect(a, z - 0.7, 0.84 - 0.06 * z, 0.82, 0.12);
    if (e < 0) {
      const line = 0.84 + 0.08 * sin(u * 5) + 0.05 * sin(u * 13);
      if (z < line) {
        // Ground: earth and growth with streams winding down from the bank.
        paint(-1, green > 0.55 ? 4 : 5); swell(-0.03 * noise(x * 11, y * 11, z * 11, 6));
        const s = min(abs(a + 0.44 + 0.09 * sin(z * 9)), abs(a - 0.06 - 0.1 * sin(z * 7 + 1)), abs(a - 0.56 - 0.08 * sin(z * 10 + 2)) + (z > 0.4 ? 0 : 0.05));
        if (s < 0.1) { paint(-1, 6); swell(-0.02); }
        if (z > line - 0.15) paint(-1, 7);
      } else {
        // Fronts of the buildings: storeys, pillars and black windows.
        const k = floor(u * 2.4 + 0.2), b = u * 2.4 + 0.2 - k, tall = 1.3 + 0.28 * noise(k * 7.7, 1, 1, 9), g = b * 2 - floor(b * 2), row = z * 3.6 - 0.1 - floor(z * 3.6 - 0.1);
        if (z > tall) paint(-1, 0);
        else {
          paint(-1, 1);
          if (g > 0.32 && g < 0.82 && row > 0.28) { paint(-1, 3); swell(-0.04); }
          else if (row < 0.26 || b < 0.1) paint(-1, 2);
        }
        if (green > 0.68 || z < line + 0.1 * green) paint(-1, 4);
      }
    }
  }
  return dist();
}, { name: 'The Rehabilitation of Lost Cities', step: 0.5, defaults: { pane: '#2c2824', street: '#38322c' } });

// --- Jelly Key: The Type Writer series ---------------------------------------------------------------------------------------
// A typewriter: a high carriage at the back with a fan of type bars on it, and seven round keys in a tray on the step in front.

const TYPEWRITER_KEY = [[-0.31, -0.28], [0, -0.28], [0.31, -0.28], [-0.465, -0.58], [-0.155, -0.58], [0.155, -0.58], [0.465, -0.58]];
const TYPEWRITER_BAR = Array.from({ length: 7 }, (_, i) => { const a = -PI * (0.06 + 0.88 * i / 6); return [cos(a), sin(a)]; });

model('abb17eb1', 'Jelly Key', 'The Type Writer series (2017/08/26)', 'body tray key bar', { bar: 'key' }, (x, y, z) => {
  begin();
  const ax = abs(x), roof = z - 1.4 - 0.22 * (y - 0.4);
  // A tall cap with the front half cut down to a step.
  add(smax(smax(cap(x, y, z, 0.82, 0.12, 0, 1.6), roof, 0.14), smin(z - 0.86 - 0.12 * (y + 0.5), 0.02 - y + 0.12 * (z - 0.9), 0.16), 0.12), 0);
  if (dist() > 0.4) return dist() - 0.1;
  // Carriage: a sunken plate that folds over the front edge, a slot at the back, and the fan of type bars.
  if (z > 0.9 && y > -0.2) {
    const g = max(ax - 0.64, y - 0.64), o = abs(g + 0.03) - 0.028;
    if (z > 0.98) carve(max(o, -dist() - 0.045), 0.02);
    const v = y - 0.44, n = roof;
    add(limb(ax, v, n, 0, 0.03, 0.02, 0.24, 0.03, 0.02, 0.045, 0.05), 3);
    add(ball(ax - 0.24, v - 0.03, n - 0.02, 0.065), 3);
    for (let i = 0; i < 7; i++) { const [c, s] = TYPEWRITER_BAR[i]; add(limb(x, v, n, c * 0.12, 0.02 + s * 0.1, 0.02, c * 0.36, 0.02 + s * 0.36, 0.025, 0.026, 0.038), 3); }
  }
  // The keys in their tray.
  if (y < 0.1) {
    const deck = z - 0.86 - 0.12 * (y + 0.5), t = rect(x, y + 0.43, 0.68 + 0.1 * (y + 0.43), 0.33, 0.16);
    carve(max(t, -deck - 0.05), 0.03, 1);
    add(max(abs(t) - 0.03, abs(deck) - 0.025), 0);
    if (material() === 0 && t < 0.0 && deck > -0.1) paint(-1, 1);
    for (let i = 0; i < 7; i++) { const [a, b] = TYPEWRITER_KEY[i]; add(box(x - a, y - b, deck - 0.04, 0.13, 0.125, 0.12, 0.05), 2); }
  }
  return dist();
}, { name: 'The Type Writer series', step: 0.7 });

// --- Jelly Key: Cosmos Series: Celestial Sphere ----------------------------------------------------------------------------
// A tall block of clear resin with a white clockwork of rings floating round a bright stone, glitter sunk in the sides.

const CELESTIAL_POD = [
  // x, v, half width, half height: the small lenses set into the lower half of the clockwork
  [0.34, -0.6, 0.24, 0.12], [-0.14, -0.68, 0.16, 0.12], [-0.54, -0.44, 0.1, 0.18],
];

model('b5a82631', 'Jelly Key', 'Cosmos Series – Celestial Sphere (2019/10/06)', 'body glass ring band well gem pod', { glass: 'body', band: 'ring', well: 'glass', pod: 'gem' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.72, 0.16, 0.03, 1.3);
  if (e > 0.3) return e - 0.12;
  add(e, 0);
  // The clockwork lies in a leaning plane: v runs up it.
  const Z = z - 1.02, v = y * 0.78 + Z * 0.626 - 0.26, r = hypot(x, v), a = atan2(v, x);
  if (dist() < 0.05 && z < 1.2 && abs(x) > 0.96 - 0.215 * z) {
    // Seen through the flanks, only the edge of it shows.
    const q = hypot((y - 0.1) / 0.8, (z - 1.32) / 0.62), t = atan2(z - 1.32, y - 0.1) * 5.5;
    if (z > 0.9) paint(-1, 1);
    if (q < 0.9 && z > 0.8) paint(-1, 4);
    if (q > 0.78 && q < (abs(t - floor(t) - 0.5) < 0.3 ? 1.0 : 0.9) && y < 0.75) { paint(-1, 3); swell(0.02); }
  } else if (dist() < 0.05 && z > 0.3) {
    if (z > 0.86) paint(-1, 1);
    const low = smooth(0.1, -0.5, v), R = r * (1 + 0.22 * smooth(0.05, 0.45, v)) - 0.18 * low;
    if (R < 0.92) {
      paint(-1, 4);
      const teeth = (a / PI) * 17, t = abs(teeth - floor(teeth) - 0.5), cog = (a / PI) * 7, c = abs(cog - floor(cog) - 0.5);
      let on = 0;
      if (R > 0.77) on = R > 0.86 ? (t < 0.3 ? 2 : 0) : 2;
      else if (R > 0.62 && R < 0.7) on = c < 0.32 ? 1 : 0;
      else if (abs(R - 0.56) < 0.022) on = 1;
      else if (R > 0.4 && R < 0.5) on = c > 0.16 ? 1 : 0;
      else if (abs(R - 0.31) < 0.03) on = 1;
      for (let i = 0; i < CELESTIAL_POD.length; i++) {
        const p = CELESTIAL_POD[i], d = disc(x - p[0], v - p[1], p[2], p[3]);
        if (d < 0.035) on = d > -0.02 ? 1 : i ? 0 : 3;
      }
      if (on) { paint(-1, on === 3 ? 6 : on === 2 ? 3 : 2); swell(0.025); }
    }
  }
  // The stone.
  add(egg(x, y - 0.07, z - 1.22, 0.29, 0.29, 0.2), 5);
  return dist();
}, { name: 'Cosmos Series: Celestial Sphere', step: 0.6 });

// --- Jelly Key: Witching Hour -------------------------------------------------------------------------------------------------
// Spooki: a round-headed little ghost under a sheet that spreads over the key, small hands up at its cheeks, one end of the sheet flicked up behind.

model('8ccc8af6', 'Jelly Key', 'Witching Hour artisan keycaps (2024/10/30)', 'body head eye mouth blush', { head: 'body', mouth: 'eye', blush: 'head' }, (x, y, z) => {
  // The head tips back: v runs up the face and n comes out of it.
  const ax = abs(x), Y = y - 0.12, Z = z - 1.1, v = Z * 0.86 + Y * 0.51, n = Z * 0.51 - Y * 0.86;
  begin();
  // The sheet, spreading into soft folds at the hem.
  const a = atan2(y, x), q = (x ** 4 + y ** 4) ** 0.25, f = smooth(0.8, 0.02, z);
  add(smax((q - 0.66 - 0.28 * f - 0.05 * f * cos(a * 8 + 0.6)) * 0.8, max(z - 1.0, -z), 0.16), 0);
  melt(limb(x, y, z, 0.5, 0.5, 0.42, 0.96, 0.74, 1.0, 0.28, 0.15), 0.16, 0);
  melt(egg(x, Y, Z, 0.78, 0.76, 0.74), 0.2, 1);
  if (v < -0.42 + 0.05 * sin(a * 3)) paint(-1, 0);
  // Hands.
  melt(limb(ax, v, n, 0.62, -0.42, 0.36, 0.82, -0.26, 0.46, 0.17, 0.14), 0.08, 0);
  if (n > 0) {
    paint(min(disc(ax - 0.3, v - 0.13, 0.22, 0.27), disc(x, v + 0.24, 0.22, 0.22)), 4);
    carve(egg(ax - 0.3, v - 0.13, n - 0.76, 0.15, 0.205, 0.17), 0.05, 2);
    // A mouth with a notched top and two gaps between the fangs along its lower edge.
    const m = poly(x, v + 0.24, [-0.16, -0.15, -0.08, -0.08, -0.02, -0.17, 0.06, -0.08, 0.16, -0.16, 0.12, 0.06, 0.05, 0.17, -0.01, 0.1, -0.07, 0.17, -0.13, 0.04]);
    carve(max(m - 0.012, abs(n - 0.78) - 0.18), 0.03, 3);
  }
  return dist();
}, { name: 'Witching Hour', step: 0.7 });

// --- Jelly Key: Artifact series: Seasonal terraced field ----------------------------------------------------------------------
// Rice terraces under clear resin: rounded steps edged in white coming down from the back corner, on a block of thin wooden layers.

model('4b98e9d3', 'Jelly Key', 'Artifact series – Seasonal terraced field (2019/01/17)', 'body line bloom field paddy edge water moss shade', { paddy: 'field', edge: 'line', shade: 'body', moss: 'paddy' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.7, 0.14, 0, 1.4);
  if (e > 0.4) return e - 0.1;
  const p = x + 0.34, q = y - 0.46, a = atan2(q, p), f = (hypot(p, q) + 0.07 * sin(3 * a + 0.9) + 0.36 * (noise(x * 2.3, y * 2.3, 1, 5) - 0.5)) / 0.2;
  const side = abs(x) > abs(y), u = side ? y : x, lip = 0.54 - 0.07 * abs(side ? y + 1 : x - 1) + 0.03 * sin(u * 9);
  const i = clamp(floor(f), 0, 9), c = f - i, h = max(1.36 - 0.1 * i, lip + 0.02);
  // Near a step, the ray must not jump past the higher terrace beside it.
  add(smax(e, min((z - h) * 0.6, max(c * 0.12, (z - h - 0.11) * 0.6)), 0.04), 5);
  if (z < lip) {
    // Layers of the block, with a pool let into the far end of both faces.
    const pool = side ? hypot((y - 0.58) / 0.24, (z - 0.42) / 0.3) : hypot((x + 0.6) / 0.26, (z - 0.42) / 0.3);
    if (pool < 1 + 0.2 * noise(u * 9, z * 9, 1, 4)) paint(-1, 6);
    else { const k = z / 0.125, g = k - floor(k); paint(-1, g < 0.45 ? 1 : 0); if (g < 0.45) swell(0.015); }
    return dist();
  }
  if (z < h - 0.06) { paint(-1, 8); return dist(); }
  // One terrace to a ring, cut into fields; white banks between them.
  const w = 0.62 + 0.2 * i, cut = a * w + noise(i * 7, 1, 1, 3) * 6, n = abs(cut - round(cut)) / w * f * 0.2, s = noise(floor(cut + 0.5) * 3.7, i * 5.1, 1, 9), wild = noise(x * 3.6, y * 3.6, 2, 7);
  if (wild > 0.7 && i > 1) { paint(-1, 7); if (dist() < 0.05) swell(0.05 * noise(x * 14, y * 14, z * 14, 2)); }
  else if (c > 0.74 || (n < 0.02 && i > 0)) { paint(-1, 5); swell(0.015); }
  else paint(-1, s > 0.68 && i > 3 ? 6 : s < 0.24 && i > 2 ? 8 : i < 3 ? (s > 0.6 ? 3 : 2) : i < 5 ? (s > 0.34 ? 3 : 4) : s > 0.5 ? 3 : 4);
  return dist();
}, { name: 'Artifact series: Seasonal terraced field', step: 0.5 });

// --- Jelly Key: Arcade Cabinets: Virtual Frontier -----------------------------------------------------------------------------
// An arcade machine as low and round as a little car: a bulging window leaning far back, a visor over it, a deck with a stick and two buttons.

model('ac9ab4cf', 'Jelly Key', 'Arcade Cabinets – Virtual Frontier artisan keycaps (2023/15/07)', 'body base deck side frame screen stick button second plate arrow grille slot', { deck: 'base', side: 'base', frame: 'body', second: 'stick', plate: 'stick', arrow: 'slot', slot: 'body' }, (x, y, z) => {
  // The window leans back: t runs up it, m comes out of it.
  const ax = abs(x), t = y * 0.7 + (z - 0.7) * 0.714 - 0.15, m = (z - 0.7) * 0.7 - y * 0.714;
  begin();
  add(smax(rect(x, y, 1.03 - 0.06 * z, 1.03 - 0.06 * z, 0.3), max(z - 0.36, -z), 0.08), 1);
  if (z < 0.36 && dist() < 0.05) {
    if (y < -0.7) {
      // Along the front: a slotted vent, a play button on a square plate, a round-holed grille at the corner.
      paint(rect(x + 0.62, z - 0.12, 0.2, 0.05, 0.02), 12);
      if (abs(z - 0.24) < 0.045 && abs(x + 0.62) < 0.22 && abs(every(x + 0.62, 4, 0.11)) < 0.032) { paint(-1, 12); swell(-0.02); }
      const b = rect(x - 0.24, z - 0.18, 0.2, 0.15, 0.03);
      if (b < 0) { swell(0.03); paint(-1, b > -0.045 ? 4 : 9); paint(poly(x - 0.24, z - 0.18, [-0.09, 0.1, -0.09, -0.1, 0.12, 0]), 10); }
    }
    if (x > 0.5 && y < -0.5 && z > 0.05 && z < 0.32) {
      const o = atan2(y + 0.6, x - 0.6) + PI / 4;
      if (abs(o) < 0.42) { const i = round(z / 0.075), g = hypot(every(o + (i & 1) * 0.1, 7, 0.2) * 0.36, z - i * 0.075); paint(-1, g < 0.03 ? 4 : 11); }
    }
    // Panels down the side.
    if (x > 0.8 && y > -0.35) { const g = every(y - 0.3, 3, 0.4); if (abs(g) < 0.13 && abs(z - 0.2) < 0.09) { paint(-1, 3); swell(0.02); } }
  }
  if (z > 0.25) {
    // The shell, its window and the visor rolled over the top of it.
    add(smax(smax(rect(x, y - 0.1 + 0.1 * z, 0.97 - 0.14 * z, 0.96 - 0.18 * z, 0.4), z - 1.54, 0.5), max(m - 0.4, 0.4 - z), 0.12), 3);
    if (material() === 3 && z > 0.4) paint(-1, m > 0.24 ? 4 : z > 1.1 ? 0 : 3);
    carve(max(rect(x, t, 0.76 - 0.08 * t, 0.61, 0.32), 0.24 - m), 0.05, 4);
    add(smax(egg(x, t, m - 0.08, 0.98, 0.86, 0.4), rect(x, t, 0.75 - 0.08 * t, 0.6, 0.31), 0.03), 5);
    add(limb(ax, t, m, 0, 0.67, 0.42, 0.52, 0.62, 0.36, 0.13, 0.12), 0);
    // Blocks and struts on the flank.
    if (x > 0.6) { const w = max(abs(y - 0.12) - 0.42, abs(z - 0.66) - 0.2); if (w < 0.05) add(max(rect(y - 0.12, z - 0.6, 0.38, 0.12, 0.05), abs(x - 0.86) - 0.12), 12); add(max(rect(y - 0.12, z - 0.68, 0.15, 0.14, 0.04), abs(x - 0.86) - 0.15), 9); }
    // The deck, with its stick and buttons.
    add(box(x, y + 0.56, z - 0.46, 0.99, 0.45, 0.13, 0.12), 2);
    add(limb(x, y, z, -0.62, -0.66, 0.52, -0.62, -0.68, 0.78, 0.075, 0.05), 6);
    add(ball(x + 0.62, y + 0.68, z - 0.86, 0.15), 6);
    add(smax(hypot(x + 0.06, y + 0.76) - 0.14, abs(z - 0.58) - 0.07, 0.06), 7);
    add(smax(hypot(x - 0.36, y + 0.78) - 0.13, abs(z - 0.58) - 0.07, 0.06), 8);
  }
  return dist();
}, { name: 'Arcade Cabinets: Virtual Frontier', step: 0.7, defaults: { screen: '#17181e', button: '#c42434', grille: '#b8bcc4' } });

// --- Jelly Key: Born of forest series: Seasons of Sylvan Splendor -------------------------------------------------------------
// A log hut in front of a rocky arch, firs on both sides, and two waterfalls pouring over the edge past pillars of stone.

const SYLVAN_TREE = [
  // x, y, radius, height, which color
  [-0.76, -0.36, 0.15, 0.56, 5], [-0.5, -0.34, 0.15, 0.7, 6], [-0.7, 0.04, 0.16, 0.72, 5], [-0.4, -0.02, 0.15, 0.8, 7],
  [0.8, 0.0, 0.14, 0.6, 6], [0.62, 0.2, 0.15, 0.8, 5], [0.82, 0.36, 0.15, 0.74, 6],
];
const SYLVAN_BUSH = [
  // x, y, z, radius, which color
  [0.78, -0.72, 0.66, 0.23, 8], [0.56, -0.78, 0.6, 0.14, 8], [0.84, -0.44, 0.62, 0.13, 9], [-0.82, -0.68, 0.6, 0.19, 8], [-0.62, -0.62, 0.6, 0.14, 9], [-0.88, -0.2, 0.62, 0.15, 8],
  [0.86, -0.2, 0.62, 0.15, 8], [0.88, 0.2, 0.62, 0.14, 9], [0.84, 0.6, 0.62, 0.18, 8], [-0.84, 0.36, 0.62, 0.17, 9], [-0.24, -0.4, 0.62, 0.12, 8], [0.44, -0.3, 0.62, 0.13, 8],
];
const SYLVAN_ROCK = [
  // x, y, z and the three radii
  [-0.4, 0.3, 0.8, 0.24, 0.24, 0.42], [0.42, 0.32, 0.8, 0.24, 0.24, 0.42], [0.0, 0.5, 0.86, 0.56, 0.2, 0.46], [-0.3, 0.24, 1.22, 0.23, 0.2, 0.15], [-0.03, 0.22, 1.34, 0.22, 0.18, 0.13], [0.26, 0.24, 1.24, 0.24, 0.2, 0.15], [-0.62, 0.46, 0.76, 0.2, 0.3, 0.3], [0.6, 0.52, 0.74, 0.2, 0.26, 0.3],
];

model('d540d24d', 'Jelly Key', 'Born of forest series: Seasons of Sylvan Splendor artisan keycaps (2025/08/10)', 'body gap water foam cliff tree fir red bush bloom roof log door', { fir: 'tree', red: 'fir', bloom: 'bush', roof: 'log' }, (x, y, z) => {
  begin();
  const e = max(cap(x, y, z, 0.74, 0.08, 0, 1.5), (0.36 * z - y - 1.02) * 0.94);
  if (e > 0.3) return e - 0.12;
  const right = x > -y, u = right ? y : x, back = y > 0.8 || x < -0.9;
  // The falls: a wide one in front, a narrower one round the corner.
  const near = e < 0.12, jag = near ? 0.06 * noise(u * 9, z * 7, right ? 1 : 3, 4) : 0.03, fall = back ? 1 : (right ? abs(y + 0.42) - 0.17 : abs(x + 0.1) - 0.42) + jag;
  const lip = near ? 0.56 + 0.05 * noise(x * 7, y * 7, 1, 2) : 0.61;
  if (fall < 0.03) {
    add(max(e + 0.05, z - 0.55), 2);
    if (z < 0.53) { const s = noise(u * 19 + 2 * noise(u * 5, z * 4, 1, 2), z * 2.4, right ? 2 : 7, 5); if (s > 0.52 || z < 0.05 + 0.14 * noise(u * 9, 2, 1, 3)) { paint(-1, 3); swell(0.02); } }
  } else if (!near) add(max(e - 0.05, z - lip), 0);
  else {
    // Pillars of stone with dark gaps between them.
    const k = u / 0.21 + 0.5 * noise(u * 3, z * 2, right ? 1 : 4, 3), f = abs(k - floor(k) - 0.5) * 2, l = z / 0.27 + 1.7 * noise(floor(k) * 3.1, 1, right ? 2 : 6, 8), g = abs(l - floor(l) - 0.5) * 2;
    add(max(e + 0.01, z - lip), 0);
    if (dist() < 0.05) { if (f > 0.82 || g > 0.84) { paint(-1, 1); swell(-0.05); } else swell(0.045 * (1 - f * f) * (1 - g * g)); }
  }
  if (z > 0.35) {
    // Still water behind the falls, earth round it.
    add(max(rect(x - 0.02, y - 0.06, 0.86, 0.8, 0.1), z - 0.55), hypot((x - 0.06) / 0.64, (y + 0.52) / 0.26) < 1 ? 2 : 1);
    // Everything standing leans back a little, so that it is seen from the front.
    const Y = y - 0.34 * (z - 0.55), o = hypot(x, Y - 0.3, z - 0.95) - 0.9;
    if (o > dist() + 0.1) add(o, 4);
    else {
      // The rocks behind, piled into an arch.
      const n = noise(x * 5, y * 5, z * 4, 7), g = 0.05 * abs(sin(x * 12 + y * 7 + 5 * n)) + 0.04 * abs(sin(z * 14 + 6 * n));
      for (let i = 0; i < SYLVAN_ROCK.length; i++) { const r = SYLVAN_ROCK[i]; if (hypot(x - r[0], Y - r[1], z - r[2]) - max(r[3], r[4], r[5]) > dist() * 1.5) continue; const d = (egg(x - r[0], Y - r[1], z - r[2], r[3], r[4], r[5]) + g) * 0.7; if (d < dist()) add(d, g < 0.022 ? 1 : i > 2 && i < 6 ? 0 : 4); }
    }
    // The hut looks out over the water: a rounded roof of logs, a dark door, steps down to the shore.
    const p = (x - 0.06) * 0.96 + (Y - 0.02) * 0.28, q = (Y - 0.02) * 0.96 - (x - 0.06) * 0.28, w = z - 0.55, ap = abs(p);
    if (hypot(p, q, w - 0.3) < 0.7) {
      add(max(ap - 0.17, abs(q) - 0.14, w - 0.36), 11);
      if (material() === 11 && dist() < 0.03) { if (q < -0.1 && ap < 0.1 && w > 0.1) { paint(-1, 12); swell(-0.04); } }
      // Bowed logs laid over it, each a little proud of the next.
      const r = hypot(p * 0.95, w - 0.2), arch = max(abs(r - 0.28) - 0.05, abs(q + 0.02) - 0.23, 0.1 - w);
      if (arch < 0.1) { const b = every(atan2(p, w - 0.2), 7, 0.42); add(max(hypot(r - 0.28, b * 0.26) - 0.062, abs(q + 0.02) - 0.24, 0.12 - w) * 0.8, 10); add(max(arch, abs(q + 0.02) - 0.2) + 0.03, 1); }
      for (let i = 0; i < 4; i++) add(limb(p, q, w, -0.13, -0.24 - i * 0.075, 0.13 - i * 0.035, 0.13, -0.24 - i * 0.075, 0.13 - i * 0.035, 0.036), 11);
    }
    for (let i = 0; i < SYLVAN_TREE.length; i++) {
      const t = SYLVAN_TREE[i], c = z - 0.55, d = hypot(x - t[0], Y - t[1]);
      if (d < t[2] + 0.15) { const j = c / t[3] * 4 + 0.35 * sin(3 * atan2(Y - t[1], x - t[0]) + i); add(max(d - t[2] * (1.2 - 1.05 * c / t[3]) - 0.05 * (0.5 - j + floor(j)), -c, c - t[3]) * 0.72, t[4]); }
    }
    let bush = 9, m = 8;
    if (z < 1.1) for (let i = 0; i < SYLVAN_BUSH.length; i++) { const b = SYLVAN_BUSH[i], d = hypot(x - b[0], y - b[1], (z - b[2]) * 1.5) - b[3]; if (d < bush) { bush = d; m = b[4]; } }
    if (bush < dist() + 0.12) add((bush + 0.06 - (bush < 0.15 ? 0.1 * noise(x * 11, y * 11, z * 11, 6) + 0.05 * noise(x * 21, y * 21, z * 21, 2) : 0.15)) * 0.7, m);
  }
  return dist();
}, { name: 'Born of forest series: Seasons of Sylvan Splendor', step: 0.6, defaults: { gap: '#3c2c24', door: '#241814' } });

// --- Jelly Key: Year of the Rattilicious --------------------------------------------------------------------------------------
// A very fat rat on a slab of cheese: jowls out to the edges, a sly grin with two long teeth, crumbs on its cheek and a cook's hat between the ears.

const RATTILICIOUS_HOLE = [
  // along the side, height, radius: the front, then the right-hand side
  -0.74, 0.4, 0.09, -0.4, 0.18, 0.12, -0.12, 0.36, 0.07, 0.12, 0.17, 0.13, 0.32, 0.2, 0.1, 0.6, 0.38, 0.09, 0.78, 0.15, 0.1,
  -0.62, 0.3, 0.12, -0.32, 0.17, 0.11, -0.04, 0.38, 0.08, 0.2, 0.26, 0.17, 0.56, 0.16, 0.1, 0.7, 0.4, 0.08,
];

model('2002bf28', 'Jelly Key', 'Year of the Rattilicious (2020/01/18)', 'body face back ear rightear patch spot nose tooth line crumb cheese hole hat paw band', { band: 'hat', face: 'body', back: 'body', rightear: 'ear', patch: 'body', spot: 'body', hole: 'cheese', paw: 'nose' }, (x, y, z) => {
  const ax = abs(x), v = y * C + (z - 0.6) * S, n = (z - 0.6) * C - y * S;
  begin();
  // The cheese.
  add(smax(rect(x, y, 1.05 - 0.2 * z, 1.05 - 0.2 * z, 0.22) * 0.97, max(z - 0.54 - 0.05 * sin(x * 5 + y * 3), -z), 0.08), 11);
  if (z < 0.6 && dist() < 0.3) {
    const right = x > abs(y), s = right ? y : x, o = right ? x - 1.05 + 0.2 * z : y + 1.05 - 0.2 * z;
    if (right || y < -abs(x)) for (let i = right ? 21 : 0, l = right ? 39 : 21; i < l; i += 3) carve(hypot(s - RATTILICIOUS_HOLE[i], z - RATTILICIOUS_HOLE[i + 1], o * 0.8) - RATTILICIOUS_HOLE[i + 2] * 1.15, 0.03, 12);
    // A hind foot dangling out of the biggest hole.
    if (right) for (let i = 0; i < 3; i++) add(limb(x, y, z, 0.94, 0.12 + i * 0.08, 0.34, 1.0, 0.13 + i * 0.075, 0.2, 0.05), 14);
  }
  if (z > 0.4) {
    // The body, jowls and muzzle.
    add(egg(x, y - 0.02, z - 0.98, 0.95, 0.82, 0.6), 0);
    melt(egg(x, y + 0.08, z - 1.28, 0.7, 0.54, 0.34), 0.22, 0);
    melt(egg(ax - 0.5, y + 0.46, z - 0.96, 0.53, 0.48, 0.42), 0.12, 0);
    melt(egg(x, y + 0.56, z - 1.28, 0.38, 0.32, 0.26), 0.16, 0);
    if (dist() < 0.06 && material() === 0) {
      // Fur that some colorways color on its own.
      if (y > 0.36 + 0.08 * sin(x * 8) - 0.3 * ax * ax) paint(-1, 2);
      else if (v > -0.26 + 0.05 * sin(x * 7) + 0.7 * ax * ax * ax && y < 0.4) paint(-1, 1);
      paint(hypot(x - 0.62, y - 0.02, z - 1.4) - 0.34 - 0.05 * sin(y * 9 + z * 5), 5);
      paint(min(hypot(x - 0.72, y + 0.72, z - 1.14), hypot(x + 0.9, y + 0.38, z - 1.16)) - 0.18, 6);
    }
    // Ears curled round like shells.
    if (z > 1.15) for (const i of [-1, 1]) {
      const p = x - i * 0.58, q = z - 1.54, w = y - 0.02 - 0.45 * q;
      if (hypot(p, q, y) - 0.45 > dist()) continue;
      add(smax(hypot(p, q) - 0.23, abs(w) - 0.09, 0.1), i > 0 ? 4 : 3);
      if (abs(p) < 0.4) carve(egg(p + i * 0.04, q + 0.03, w + 0.14, 0.14, 0.14, 0.13), 0.05, i > 0 ? 4 : 3);
    }
    // The hat: a pleated band under four puffs.
    const hx = x - 0.12, hy = y + 0.03, t = (z - 1.5) * 0.72 + hy * 0.69, w = hy * 0.72 - (z - 1.5) * 0.69;
    const hat = z > 1.2 && hypot(hx, w, t - 0.3) - 0.5 < dist();
    if (hat) add(max(hypot(hx, w) - 0.18 - 0.05 * t - 0.016 * cos(atan2(w, hx) * 10), abs(t - 0.15) - 0.2) * 0.85, 15);
    if (hat) add(min(ball(hx - 0.2, w, t - 0.46, 0.185), ball(hx + 0.2, w, t - 0.46, 0.185), ball(hx, w + 0.13, t - 0.52, 0.18), ball(hx, w - 0.12, t - 0.48, 0.18)), 13);
    // Front feet.
    if (hypot(ax - 0.52, y + 0.9, z - 0.58) - 0.25 < dist()) for (let i = -1; i < 2; i++) add(egg(ax - 0.52 - i * 0.09, y + 0.9 - 0.02 * abs(i), z - 0.58, 0.055, 0.12, 0.07), 14);
  }
  if (n > 0.2 && z > 0.7 && dist() < 0.15) {
    // Slanting shut eyes, a nose, and the grin with its two teeth.
    raise(line(ax, v, 0.17, 0.27, 0.43, 0.38, 0.042), 0.02, 9);
    raise(line(x, v, 0, 0.02, 0, -0.14, 0.022), 0.02, 9);
    raise(min(line(ax, v, 0, -0.16, 0.24, -0.2, 0.036), line(ax, v, 0.24, -0.2, 0.46, -0.06, 0.036), line(ax, v, 0.46, -0.06, 0.5, 0.06, 0.03)), 0.025, 9);
    raise(rect(x, v + 0.37, 0.18, 0.21, 0.04), 0.08, 8);
    if (material() === 8 && ax < 0.022) paint(-1, 9);
    raise(disc(x, v - 0.05, 0.1, 0.075), 0.06, 7, 0.06);
    raise(min(disc(ax - 0.17, v + 0.02, 0.035), disc(ax - 0.27, v - 0.05, 0.035)), 0.015, 9);
    raise(min(disc(x - 0.36, v + 0.36, 0.06), disc(x - 0.5, v + 0.28, 0.06), disc(x + 0.5, v + 0.2, 0.06)), 0.04, 10);
  }
  return dist();
}, { name: 'Year of the Rattilicious', step: 0.6, defaults: { ear: '#f0a08c', nose: '#8c5038', tooth: '#f6f6fa', line: '#3a2622', crumb: '#e89020', cheese: '#f8b02c', hat: '#f4f2ee' } });

// --- Jelly Key: Summer Sneaker collection -------------------------------------------------------------------------------------
// A shell-toed trainer squeezed into a keycap: padded collar, tongue with a badge, laces pulled tight, three stripes on the flank.

model('f22a12d1', 'Jelly Key', 'Summer Sneaker collection (2019/08/28)', 'body sole toe rib eyelet lace stripe middle last tongue badge mark lining', { rib: 'toe', eyelet: 'body', middle: 'stripe', last: 'middle', tongue: 'body', mark: 'tongue', lining: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The sole, crimped round the toe.
  const s = rect(x, y, 0.98, 0.98, 0.42);
  add(smax(s - (y < -0.3 ? 0.03 * abs(sin(atan2(x, -y) * 13)) : 0.01), max(z - 0.24, -z), 0.07), 1);
  // The upper: tall at the heel, sloping down over the toe.
  const w = y < 0.1 ? y - 0.1 : 0, top = 1.2 + 0.5 * w - 0.26 * w * w - 0.42 * x * x, up = smax(cap(x, y, z, 0.64, 0.42, 0, 1.6), (z - top) * 0.75, 0.24);
  add(max(up, 0.12 - z), 0);
  if (dist() < 0.08 && z > 0.2) {
    // The shell toe: a fan of ribs spreading from the laces.
    const a = atan2(x, -(y - 0.12)), r = hypot(x, y - 0.12), k = every(a, 7, 0.185);
    if (y < -0.4 && abs(a) < 0.66) {
      const rib = abs(k) * r < 0.036;
      paint(-1, rib ? 3 : 2); swell(rib ? 0.05 : 0.015);
    } else if (abs(abs(a) - 0.71) < 0.03 && y < -0.36) swell(-0.03);
    // Three stripes leaning back up the flank.
    if (ax > 0.5 && y > -0.7 && y < 0.6) for (let i = 0; i < 3; i++) if (rect((y + 0.4 - i * 0.25) - 0.34 * (z - 0.6), z - 0.64, 0.065, 0.32, 0.03) < 0) { paint(-1, i === 0 ? 6 : i === 1 ? 7 : 8); swell(0.05); }
  }
  if (z > 0.6) {
    // The foot hole with a padded collar round the back of it, dying away towards the laces.
    const q = y - 0.44, d = disc(x, q, 0.5, 0.42), rise = 1.2 + 0.2 * q - 0.1 * x * x, pad = 0.14 * smooth(-0.44, -0.1, q) + 0.01;
    melt(hypot(d - 0.06, z - rise) - pad, 0.08, 0);
    carve(max(d + 0.05, 0.72 - z), 0.06, 12);
    // Eyelet flaps either side of the laces.
    add(max(rect(ax - 0.5, y + 0.2, 0.18, 0.25, 0.1), z - top - 0.05, top - 0.14 - z) * 0.8, 4);
    if (material() === 4 && dist() < 0.02 && hypot(ax - 0.6, every(y + 0.2, 3, 0.15)) < 0.028) swell(-0.04);
    // The tongue and its badge, standing in the front of the hole and facing up.
    const t = (y - 0.2) * 0.86 + (z - 1.36) * 0.5, p = (z - 1.36) * 0.86 - (y - 0.2) * 0.5;
    add(smax(rect(x, t, 0.3 - 0.06 * t, 0.29, 0.17), abs(p + 0.03) - 0.07, 0.08), 9);
    add(smax(rect(x, t - 0.02, 0.21, 0.17, 0.07), abs(p - 0.05) - 0.04, 0.02), 10);
    if (material() === 10 && p > 0.07) {
      const f = min(line(x, t, 0, -0.06, 0, 0.09, 0.028), line(ax, t, 0.03, -0.06, 0.12, 0.05, 0.028));
      if (f < 0 || rect(x, t - 0.02, 0.21, 0.17, 0.07) > -0.035) paint(-1, 11);
    }
    // Laces: three pulled across one way, two the other way over them.
    const l = z - top;
    for (let i = 0; i < 3; i++) add(limb(x, y + 0.42 - i * 0.16, l, -0.46, -0.1, 0.05, 0.46, 0.12, 0.05, 0.06) * 0.8, 5);
    for (let i = 0; i < 2; i++) add(limb(x, y + 0.36 - i * 0.18, l, -0.46, 0.14, 0.08, 0.46, -0.12, 0.08, 0.06) * 0.8, 5);
  }
  return dist();
}, { name: 'Summer Sneaker collection', step: 0.6 });

// --- Jelly Key: Mosaic Rose ---------------------------------------------------------------------------------------------------
// A glass globe on a square plate with a hole in each corner: tiles of colored glass laid round it, a round window on top and cut pieces of resin inside.

const MOSAIC_PIECE = [
  // x, y, which color
  [-0.36, -0.16, 12], [0.36, -0.16, 12], [-0.18, 0.06, 10], [0.18, 0.06, 10], [0.0, 0.32, 12], [-0.34, 0.3, 10], [0.36, 0.3, 11], [0, -0.3, 11],
];

model('c6e41e70', 'Jelly Key', 'Mosaic Rose artisan keycap (2020/01/08)', 'body hole petal second tile third skirt chip grout rim heart leaf pip', { hole: 'body', second: 'petal', third: 'tile', skirt: 'tile', leaf: 'heart', pip: 'leaf' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), r = hypot(x, y);
  begin();
  // The plate, with a ring let into it round the globe.
  add(smax(rect(x, y, 1.0, 1.0, 0.16), max(z - 0.36, -z), 0.06), 0);
  if (z > 0.2) { carve(max(hypot(ax - 0.8, ay - 0.8) - 0.075, 0.2 - z), 0.02, 1); add(smax(abs(r - 0.86) - 0.05, z - 0.41, 0.04), 0); }
  const h = z - 0.88, g = hypot(r, h) - 0.88;
  add(smax(g, z - 1.52, 0.03), 8);
  if (g > -0.06 && g < 0.06 && z > 0.36 && z < 1.5) {
    // Tiles in three rows, half a tile out of step, each a little off its place.
    const a = atan2(y, x) / (2 * PI) + 0.5, l = Math.asin(clamp(h / 0.88, -1, 1)), k = clamp(round((0.5 - l) / 0.44), 0, 3), c = cos(l) * 0.88;
    let d1 = 9, d2 = 9, d3 = 9, hit = 0;
    for (let j = max(0, k - 1); j <= min(3, k + 1); j++) {
      const o = (j & 1) * 0.5, i0 = round(a * 10 - o);
      for (let i = i0 - 1; i <= i0 + 1; i++) {
        const id = ((i % 10) + 10) % 10, u = (a * 10 - o - i - 0.24 * (noise(id * 3.3, j * 5.1, 1, 3) - 0.5)) * 0.628 * c, w = l - 0.5 + j * 0.44 - 0.14 * (noise(id * 4.7, j * 3.9, 2, 5) - 0.5), d = hypot(u, w * 0.88);
        if (d < d1) { d3 = d2; d2 = d1; d1 = d; hit = j * 10 + id; } else if (d < d2) { d3 = d2; d2 = d; } else if (d < d3) d3 = d;
      }
    }
    if (d3 - d1 < 0.13) paint(-1, d3 - d1 < 0.1 ? 7 : 8);
    else if (d2 - d1 > 0.052) { const j = floor(hit / 10), s = noise(hit * 3.7, j, 1, 8) > 0.5; paint(-1, j === 0 ? (s ? 3 : 2) : j === 1 ? (s ? 5 : 4) : 6); }
    if (material() !== 8) swell(0.012);
  }
  if (z > 1.0) {
    // The window: a silver rim, and cut pieces of colored resin down inside, a small star in front of them.
    carve(max(egg(x, y, z - 1.5, 0.56, 0.56, 0.3), r - 0.55), 0.02, 11);
    if (material() === 11 && dist() < 0.05) {
      let d1 = 9, d2 = 9, m = 10;
      for (let i = 0; i < MOSAIC_PIECE.length; i++) { const p = MOSAIC_PIECE[i], d = hypot(x - p[0], y - p[1]); if (d < d1) { d2 = d1; d1 = d; m = p[2]; } else if (d < d2) d2 = d; }
      const b = hypot(x, y + 0.3), star = b - 0.15 - 0.06 * cos(5 * atan2(x, y + 0.3));
      if (star < 0) paint(-1, b < 0.06 ? 1 : 10); else { paint(-1, star < 0.03 || d2 - d1 < 0.035 ? 11 : m); swell(0.35 * min(0.2, d2 - d1)); }
    }
    add(hypot(r - 0.6, z - 1.51) - 0.045, 9);
  }
  return dist();
}, { name: 'Mosaic Rose', step: 0.7, defaults: { hole: '#1a181c', grout: '#c8ccd0', rim: { c: '#c8ccd4', metal: true } } });

// --- Jelly Key: Atlantis Coral collection -------------------------------------------------------------------------------------
// A low clear block packed up to the glass with clay reef: one great coral flower under the top, then fans, buds and pebbles.

const ATLANTIS_SIDE = [
  // along the side, up, radius, kind: 6 fan, 7 second fan, 9 bud, 10 leaf, 11 pebble; the right side starts at 10
  [-0.6, 0.66, 0.22, 9], [-0.26, 0.6, 0.28, 6], [0.12, 0.66, 0.25, 7], [0.5, 0.56, 0.3, 6], [-0.8, 0.36, 0.14, 10], [-0.52, 0.28, 0.15, 7], [-0.12, 0.24, 0.13, 9], [0.2, 0.22, 0.15, 10], [0.82, 0.52, 0.15, 9], [0.56, 0.14, 0.09, 11], [-0.3, 0.12, 0.08, 11], [0.82, 0.22, 0.12, 9], [-0.84, 0.12, 0.09, 11], [0.02, 0.08, 0.07, 11],
  [9.3, 0.58, 0.18, 7], [9.62, 0.5, 0.2, 9], [9.98, 0.56, 0.22, 10], [10.4, 0.52, 0.28, 9], [9.44, 0.24, 0.12, 9], [9.78, 0.2, 0.12, 11], [10.14, 0.22, 0.14, 7], [10.52, 0.18, 0.1, 11],
];

model('c2d4348c', 'Jelly Key', 'Atlantis Coral collection (2019/03/28)', 'body petal gap bead heart hole fan shell knob bud leaf pebble', { gap: 'petal', heart: 'bead', shell: 'fan', knob: 'bead', leaf: 'bead', pebble: 'knob' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.07, 0, 1.0), 0);
  if (dist() > 0.06) return dist();
  // The flower lies just under the glass; the sides show what is further down.
  const p = x - 0.17 * (z - 0.92), q = y - 0.06 + 0.56 * (z - 0.92), r = hypot(p, q);
  if (z > 0.62 && r < 0.84) {
    const k = (atan2(q, p) / (2 * PI)) * 11 + 0.2, o = abs(k - round(k)), e = (0.5 - o) * r * 0.57;
    if (r > 0.81 - 0.1 * smooth(0.3, 0.5, o)) return dist();
    if (r < 0.23) { paint(-1, 4); swell(0.01); if (hypot(every(p, 3, 0.13), every(q, 3, 0.13)) < 0.036 && r < 0.18) paint(-1, 5); }
    else if (r < 0.27) paint(-1, 2);
    else {
      const b = hypot(o * r * 0.57, r - 0.45);
      if (b < 0.085) { paint(-1, b < 0.03 ? 5 : 3); swell(0.012); }
      else if (e < 0.026) { paint(-1, 2); swell(-0.012); }
      else { paint(-1, 1); swell(0.014 * smooth(0, 0.1, e)); if (noise(p * 15, q * 15, 1, 8) > 0.84) paint(-1, 5); }
    }
    return dist();
  }
  if (z > 0.96) { if (noise(x * 7, y * 7, 1, 4) > 0.5) paint(-1, noise(x * 3, y * 3, 1, 6) > 0.5 ? 10 : 9); return dist(); }
  const s = x > abs(y) ? 10 + y : y < 0 && -y >= abs(x) ? x : 20 + y;
  for (const [a, b, c, m] of ATLANTIS_SIDE) {
    const u = s - a, w = (z - b) * 0.9; if (abs(u) > c || abs(w) > c) continue;
    if (m === 6 || m === 7) {
      // A fan opens downwards from a knob at its top.
      const g = w - c * 0.55, h = hypot(u, g), t = atan2(u, -g);
      if (h < c * 0.42) { paint(-1, 8); swell(0.03); return dist(); }
      if (h < c * 1.5 && abs(t) < 1.05) { const f = abs(sin(t * 5)); paint(-1, m); swell(f < 0.3 ? -0.02 : 0.025); return dist(); }
    } else {
      const h = hypot(u, w * 1.2); if (h > c) continue;
      paint(-1, m); swell(0.035 * (1 - (h / c) ** 2)); if (m === 9 && h < c * 0.34) paint(-1, 8); if (m === 10 && abs(sin((u + w) * 24)) < 0.35) paint(-1, 0); return dist();
    }
  }
  if (noise(s * 9, z * 9, 2, 5) > 0.74) paint(-1, 11);
  return dist();
}, { name: 'Atlantis Coral collection', step: 0.7, defaults: { hole: '#4a2430' } });

// --- Jelly Key: Retro TV series: Universality -------------------------------------------------------------------------------
// A cushion of a television: a domed screen nearly as big as the key, a slotted grille in front, a cross and four buttons round the corner, an aerial.

model('38dc01a7', 'Jelly Key', 'Retro TV series – Universality (2019/01/05)', 'body screen bezel grille slot cross dial red blue yellow green rod tip', { bezel: 'body', dial: 'grille' }, (x, y, z) => {
  begin();
  const q = (abs(x) ** 3.4 + abs(y) ** 3.4) ** (1 / 3.4), up = max(0, z - 0.42);
  add(smax(smax((q - 1.04 + 0.3 * up * up + 0.26 * up + 0.5 * max(0, 0.2 - z) ** 1.5) * 0.92, z - 1.12, 0.22), -z, 0.04), 0);
  if (z > 0.7) {
    const s = rect(x + 0.02, y - 0.02, 0.73, 0.74, 0.24);
    if (s < 0.09) { add(smax(s - 0.045, z - 1.13, 0.05), 2); add(smax(egg(x + 0.02, y - 0.02, z - 0.82, 1.1, 1.1, 0.46), s, 0.04), 1); }
  } else if (dist() < 0.12) {
    if (y < 0 && -y > abs(x) - 0.12) {
      // Grille: a raised plate with a row of slots.
      const g = rect(x + 0.16, z - 0.38, 0.78, 0.4, 0.26);
      if (g < 0) { swell(0.045 * smooth(0, 0.05, -g)); paint(-1, 3); if (rect(every(x + 0.12, 6, 0.21), z - 0.28, 0.036, 0.2, 0.03) < 0) { swell(-0.09); paint(-1, 4); } }
    }
    const c = (x + y) * 0.7071;
    if (x > 0 && y < 0.02 && abs(c) < 0.5) {
      // The cross sits on the corner, a white lamp beside it.
      const a = abs(c - 0.12), b = abs(z - 0.4) * 0.76, k = min(max(a - 0.23, b - 0.068), max(a - 0.072, b - 0.23));
      if (k < 0) { swell(0.06); paint(-1, 5); } else if (hypot(c + 0.13, (z - 0.68) * 0.8) < 0.06) { swell(0.03); paint(-1, 6); }
    }
  }
  if (x > 0.7 && z < 1.05 && dist() < 0.12 && material() === 0) {
    // A round plate with four buttons further back.
    const u = y - 0.2, w = (z - 0.62) * 0.9;
    if (disc(u, w, 0.46, 0.38) < 0) {
      swell(0.04); paint(-1, 6);
      for (const [i, j, m] of [[-0.22, 0.03, 9], [0.04, 0.2, 7], [0.26, 0.05, 8], [0.02, -0.15, 10]]) if (hypot(u - i, w - j) < 0.105) { swell(0.02); paint(-1, m); }
    }
  }
  if (y > 0.4) {
    melt(egg(x - 0.12, y - 0.9, z - 0.98, 0.15, 0.14, 0.16), 0.06, 0);
    add(limb(x, y, z, 0.12, 0.94, 1.06, 0.58, 1.08, 1.16, 0.035), 11);
    add(ball(x - 0.62, y - 1.09, z - 1.17, 0.09), 12);
  }
  return dist();
}, { name: 'Retro TV series: Universality', step: 0.7, defaults: { slot: '#8c7a6c', cross: '#84e4dc', red: '#dc3030', blue: '#2c78d0', yellow: '#f2bc24', green: '#2c8c4c', rod: { c: '#a8a6a4', metal: true }, tip: '#b0143c' } });

// --- Jelly Key: Meditation Gems series ----------------------------------------------------------------------------------------
// A cut stone as big as the key: upright round the foot, then two rings of facets closing over poured, feathered colour.

let meditationRidge = 9;
const meditationCut = (x, y, z) => {
  const a = abs(x), b = abs(y - 0.02), g = (a + b) * 0.7071, m = max(a, b), h = z * 0.86;
  const foot = smax(smax((a - 1 + 0.08 * z), (b - 1 + 0.08 * z), 0.1), g - 1.22, 0.12);
  // Two rings of facets; the ridge between two of them catches the light.
  const f = [m * 0.86 + h * 0.51 - 1.05, g * 0.78 + h * 0.626 - 1.15, m * 0.5 + h * 0.866 - 1.15, g * 0.42 + h * 0.907 - 1.2, h - 1.24 + 0.2 * (x - 0.1) + 0.1 * y];
  let one = -9, two = -9; for (const e of f) { if (e > one) { two = one; one = e; } else if (e > two) two = e; }
  meditationRidge = one > foot + 0.02 ? one - two : 9;
  return smax(max(foot, one), -z, 0.04);
};

model('be485ec5', 'Jelly Key', 'Meditation Gems series (2018/10/26)', 'body streak cloud drip deep foil rim edge', { streak: 'body', drip: 'cloud', deep: 'streak', rim: 'cloud', edge: 'drip' }, (x, y, z) => {
  begin();
  add(meditationCut(x, y, z), 0);
  const ridge = meditationRidge;
  if (dist() > 0.03) return dist();
  // Colour hangs from the crown in feathers and runs out into fine lines towards the foot; round the crown the resin is clearer.
  const a = atan2(y + 0.16, x), r = hypot(x, y + 0.16), t = noise(x * 5, y * 5, z * 5, 5), f = noise(a * 9, z * 1.8 + r, 1, 9), h = z + 0.4 * (noise(a * 5, r * 2, 1, 3) - 0.5) + 0.2 * (f - 0.5);
  const q = y + 0.5 * (z - 0.7), crown = hypot(x * 1.02, (q + 0.1) * 1.05) - 0.62 + 0.24 * (noise(a * 3, 1, 1, 6) - 0.5);
  if (z > 0.5 && crown > 0 && (y > 0.1 || (abs(x) > 0.7 && z > 0.78))) { paint(-1, 6); if (t > 0.68) paint(-1, 3); }
  else if (h > 0.94) paint(-1, t > 0.56 ? 2 : t > 0.4 ? 3 : 4);
  else if (f > 0.6) paint(-1, h > 0.36 ? 3 : 1);
  else if (f < 0.4) paint(-1, h > 0.3 ? 1 : 4);
  if (abs(x - 0.08) * 1.1 + abs(y + 0.4) < 0.17 + 0.1 * (noise(x * 9, y * 9, 1, 2) - 0.5) && z > 0.8) paint(-1, 5);
  else if (ridge < 0.013) paint(-1, 7);
  return dist();
}, { name: 'Meditation Gems series', step: 0.8 });

// --- Jelly Key: Cosmos Series: Act of Creation ----------------------------------------------------------------------------------
// A tall block of dark clear resin with glittering foil round the foot. Inside float two discs of white lace, one above the other, and an opal.

// What lies at height h inside the block, seen through the glass from the front.
const cosmosDepth = (x, y, z, h, turn = 0) => { const t = (z - h) * 0.75, p = x - 0.17 * t, q = y + 0.56 * t, c = cos(turn), s = sin(turn); return [p * c - q * s, q * c + p * s]; };

model('17cdc18', 'Jelly Key', 'Cosmos Series – Act of Creation (2019/06/21)', 'body glass foil spark wire opal veil', { glass: 'body', spark: 'foil', veil: 'body' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.68, 0.05, 0, 1.24);
  add(smax(e, hypot(x * 0.8, y * 0.8, z * 0.42) - 1.02, 0.1), 0);
  if (dist() > 0.03) return dist();
  const foot = 0.34 + 0.08 * (noise(x * 4, y * 4, 1, 3) - 0.5);
  if (z < foot) { paint(-1, noise(x * 9, y * 9, z * 9, 7) > 0.6 ? 3 : 2); }
  else if (max(abs(x), abs(y - 0.03)) > 0.62 && z > 1.12) paint(-1, 1);
  // The lower disc: two rims, a net between them, and small loops hanging off the edge.
  const [p, q] = cosmosDepth(x, y + 0.0, z, 0.55), r = hypot(p, q), a = atan2(q, p);
  if (r < 0.9) {
    const k = (a / (2 * PI)) * 6, i = k - round(k), loop = abs(hypot(i * 6.283 / 6 * 0.74, r - 0.74) - 0.085) - 0.02;
    if (abs(r - 0.64) < 0.026 || abs(r - 0.54) < 0.022 || loop < 0) paint(-1, 4);
    else if (r < 0.54) {
      const n = min(abs(sin(a * 6 + r * 7)), abs(sin(a * 6 - r * 7))) * r;
      paint(-1, n < 0.085 ? 4 : 6);
    }
  }
  // The upper disc, and the opal in its middle.
  const [u, w] = cosmosDepth(x, y - 0.12, z, 1.1), o = hypot(u, w), b = atan2(w, u);
  if (o < 0.41) {
    if (o > 0.35 || abs(o - 0.29) < 0.02) paint(-1, 4);
    else if (o < 0.125) paint(-1, 5);
    else paint(-1, abs(sin(b * 4 + 0.4)) * o < 0.06 || abs(o - 0.19) < 0.018 ? 4 : 6);
  }
  return dist();
}, { name: 'Cosmos Series: Act of Creation', step: 0.8, defaults: { wire: '#e6e4e0' } });

// --- Jelly Key: A Big Toothed Life keycap series ---------------------------------------------------------------------------------
// A creature that is nearly all mouth: a rolled lip like a boat, two big teeth in braces between folds of gum, a patch sewn on the side, a small face at the end.

const toothedTooth = (x, y, z, cx, y0, z0, L) => {
  const a = x - cx, b = y - y0, c = z - z0, v = b * 0.56 + c * 0.83, n = c * 0.56 - b * 0.83, t = clamp(v / L), wide = 0.2 - 0.05 * t * t + 0.012 * sin(v * 13);
  const d = smax(rect(a, n, wide, 0.15 - 0.03 * t, 0.1), max(v - L, -v - 0.4), 0.14);
  if (d > dist() + 0.2) return;
  add(d * 0.9, 4);
  for (const [f, s] of [[0.16, 0.075], [0.52, 0.075], [0.88, 0.07]]) add(box(a, v - L * f, n - 0.16 + 0.03 * f, s, s, 0.07, 0.03), 5);
  add(limb(a, v, n, 0.03, 0.02, 0.22, -0.02, L * 0.95, 0.22, 0.024), 6);
};

model('f37f7bc6', 'Jelly Key', 'A Big Toothed Life keycap series (2018/11/22)', 'body half inside gum tooth brace wire patch stitch eye nose ear', { half: 'body', inside: 'ear', wire: 'brace', stitch: 'brace', nose: 'ear' }, (x, y, z) => {
  begin();
  // The lip dips in the middle and climbs to a crest at the right-hand end.
  const q = (abs(x / 1.06) ** 2.7 + abs((y - 0.02) / 1.0) ** 2.7) ** (1 / 2.7), H = 0.74 + 0.05 * x * x + 0.5 * smooth(0.35, 1.0, x) + 0.08 * smooth(0.1, 0.9, y);
  // The front leans back a little.
  const lean = 0.14 * max(0, -y), wall = q - 1.02 + 0.16 * max(0, z - 0.3) + lean * z + 0.5 * max(0, 0.16 - z) ** 1.4;
  add(smax(smax(wall * 0.9, (z - H) * 0.85, 0.12), -z, 0.05), 0);
  melt(egg(x - 0.86, y + 0.42, z - 0.36, 0.27, 0.3, 0.26), 0.12, 0);
  if (dist() < 0.5) {
    melt(hypot(q - 0.87 + 0.6 * lean, z - H + 0.02) * 0.9 - 0.1, 0.08, 0);
    carve(max(q - 0.79 + 0.6 * lean, 0.5 - z) * 0.8, 0.04, 2);
    if (z < H - 0.12 && dist() < 0.06) swell(-0.035 * smooth(0.05, 0, abs(z - H + 0.2)));
  }
  if (material() === 0 && x > 0.3) paint(-1, 1);
  if (dist() < 0.1 && y < 0) {
    // The patch and its four stitches.
    const u = x + 0.2, w = (z - 0.1) * 0.9, d = disc(u, w, 0.44, 0.44);
    if (d < 0.02) { swell(d < -0.03 ? 0.03 : -0.02); paint(-1, 7); }
    for (const t of [0.22, 1.2, 2.08, 2.92]) { const c = cos(t), s = sin(t), i = u * c + w * s - 0.45, j = w * c - u * s; if (rect(i, j, 0.12, 0.062, 0.04) < 0 && z > 0.02) { swell(0.07); paint(-1, 8); } }
    // Eye and nose.
    const g = atan2(y, x);
    if (x > 0.3) { if (disc((g + 0.7) * 1.05, z - 0.76, 0.12, 0.17) < 0) { swell(0.02); paint(-1, 9); } if (disc((g + 0.62) * 1.1, z - 0.47, 0.18, 0.1) < 0) { swell(-0.02); paint(-1, 10); } }
  }
  if (x > 0.5 && y > 0) {
    const o = hypot(x - 1.0, y - 0.5);
    add(smax(smax(o - 0.21, abs(z - 0.45) - 0.4, 0.08), 0.1 - o - 0.4 * max(0, 0.7 - z), 0.05), 11);
  }
  if (z > 0.35) {
    // Folds of gum on both sides, the right one taller.
    const f = 0.045 * sin(x * 24 + z * 3 + y * 2);
    if (x < 0) add((egg(x + 0.58, y - 0.12, z - 0.74, 0.29, 0.52, 0.62) - f) * 0.7, 3); else add((egg(x - 0.57, y - 0.2, z - 0.9, 0.29, 0.54, 0.76) - f) * 0.7, 3);
    toothedTooth(x, y, z, -0.23, -0.44, 0.68, 1.06);
    toothedTooth(x, y, z, 0.2, -0.42, 0.68, 1.3);
  }
  return dist();
}, { name: 'A Big Toothed Life keycap series', step: 0.6, defaults: { eye: '#18171c' } });

// --- Jelly Key: Poring Ghoul -----------------------------------------------------------------------------------------------------
// A dome of marbled jelly with one enormous cat's eye, a little horn behind it and two stubby paws on its side.

model('c5bdd759', 'Jelly Key', 'Poring Ghoul (2018/10/31)', 'body streak deep iris ray pupil horn paw mouth', { horn: 'body', deep: 'body', mouth: 'deep' }, (x, y, z) => {
  begin();
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ex = x + 0.06, ev = v + 0.1, r = hypot(ex, ev);
  add(smax(cap(x, y, z, 0.8, 0.42, 0, 1.36), hypot(x * 0.88, y * 0.88, z * 0.72) - 1.08, 0.3), 0);
  if (n > 0) melt(hypot(r - 0.57, n - 0.68) - 0.11, 0.16, 0);
  melt(limb(x, y, z, 0.02, 0.6, 1.16, 0.0, 0.74, 1.56, 0.25, 0.045), 0.08, 6);
  if (dist() < 0.04) {
    // Marbling that streams round the eye and up to the horn.
    const w = noise(x * 2.2, y * 2.2, z * 2.2, 6), k = sin((hypot(x, v * 0.8, n * 0.6) + w * 0.9) * 26 + 3 * noise(x * 6, y * 6, z * 6, 3));
    if (material() === 0) { if (k > 0.35 && w > 0.4) paint(-1, 1); else if (k < -0.5 && w < 0.56) paint(-1, 2); }
    // A small mouth low on the front.
    if (y < 0 && z < 0.6) { const m = abs(z - 0.4 - 0.8 * (x - 0.44) ** 2) - 0.055; if (m < 0 && abs(x - 0.44) < 0.22) { swell(-0.05); paint(-1, 8); } }
  }
  if (n > 0) {
    const d = smax(egg(ex, ev, n - 0.6, 0.58, 0.58, 0.36), r - 0.47, 0.03);
    add(d, 3);
    if (material() === 3 && d < 0.03) {
      const a = atan2(ev, ex), t = ex * 0.9 - ev * 0.43, u = ev * 0.9 + ex * 0.43, k = (a / (2 * PI)) * 17 + 0.6 * noise(a * 2, 1, 1, 4), f = abs(k - round(k)), i = noise(round(k) * 3.7, 2, 1, 5);
      if (abs(t) < 0.17 * (1 - (u / 0.36) ** 2) + 0.02 * sin(a * 23) || r > 0.445 || (t > 0 && u < 0.2 && r > 0.4)) paint(-1, 5);
      else if (f < 0.27 && r > 0.2 + 0.1 * i) paint(-1, 4);
      else if (f > 0.44) paint(-1, 5);
    }
  }
  if (x > 0.4 && y < 0.7) {
    add(limb(x, y, z, 0.86, 0.1, 0.92, 0.95, 0.24, 0.72, 0.13, 0.13), 7);
    add(limb(x, y, z, 0.8, -0.52, 0.82, 0.92, -0.62, 0.54, 0.13, 0.13), 7);
  }
  return dist();
}, { name: 'Poring Ghoul', step: 0.75, defaults: { pupil: { c: '#121114', matte: true } } });

// --- Jelly Key: Artifact series: Frozen Realms ----------------------------------------------------------------------------------
// A tall block of banded wood and white under a ragged frozen landscape: a lake on top that spills down the near corner.

model('14daf34a', 'Jelly Key', 'Artifact series: Frozen Realms (2018/09/17)', 'body band snow moss lake pool ridge', { band: 'snow', pool: 'lake', ridge: 'body' }, (x, y, z) => {
  begin();
  const e = smax(cap(x, y, z, 0.7, 0.1, 0.02, 1.22), hypot(x * 0.8, y * 0.8, z * 0.42) - 1.02, 0.12);
  add(e, 0);
  if (dist() > 0.06) return dist();
  // c runs across the near corner, where the ice comes down.
  const c = (x + y) * 0.7071, near = x > -0.1 && y < 0.1, a = noise(x * 5, y * 5, z * 5, 7), b = noise(x * 11, y * 11, z * 11, 3);
  const fall = near ? abs(c + 0.06) - 0.27 - 0.3 * max(0, z - 0.2) : 9, line_ = 0.72 + 0.44 * (a - 0.5) + 0.14 * (b - 0.5);
  const cover = min(line_ - z, fall + 0.16 * (a - 0.5) + 0.08 * (b - 0.5), z < 0.07 ? 0.1 : 9);
  if (cover > 0 || z < 0.07) {
    // Bands of wood and white.
    const k = z / 0.168, f = k - floor(k);
    if (f > 0.52) paint(-1, 1);
    return dist();
  }
  const n = noise(x * 3.1 + 2, y * 3.1, z * 2.4, 12), s = noise(x * 6.5, y * 6.5, z * 5, 21), g = 0.7 * n + 0.3 * s;
  const lake = z > 0.9 ? min(line(x, y, -0.12, 0.2, 0.34, -0.4, 0.2), hypot(x - 0.36, y - 0.2) - 0.14) + 0.5 * (noise(x * 8 + 3, y * 8, 1, 14) - 0.5) : fall + 0.12 + 0.3 * (s - 0.5);
  if (lake < 0) { paint(-1, z > 0.86 ? 4 : 5); swell(-0.02); if (z < 0.7 && abs(sin(z * 15 + 3 * a)) < 0.22) paint(-1, 2); return dist(); }
  paint(-1, 2); swell(0.03 * smooth(0.3, 0.6, g));
  if (lake > 0.1 && s > 0.57) { paint(-1, 3); swell(0.02); }
  if (abs(g - 0.5) < 0.026 && lake > 0.05) { paint(-1, 6); swell(-0.03); }
  return dist();
}, { name: 'Artifact series: Frozen Realms', step: 0.7 });

// --- Jelly Key: Retro TV series: Fly to the moon -------------------------------------------------------------------
// A square television lying on its back: a flared case with three keys and a row of vents, a white frame, a fat glass screen.

model('32de06a3', 'Jelly Key', 'Retro TV series – Fly to the moon (2017/5/22)', 'body trim glass key vent', { key: 'trim', vent: 'body' }, (x, y, z) => {
  const w = 1.0 - 0.17 * z / 0.84;
  begin();
  add(smax(rect(x, y, w, w, 0.24) * 0.97, max(z - 0.84, -z), 0.05), 0);
  // A line round the case just under the frame.
  if (dist() < 0.05 && abs(z - 0.68) < 0.022) swell(-0.03);
  if (z > 0.6) {
    add(smax(abs(rect(x, y, 0.79, 0.79, 0.2) + 0.045) - 0.055, abs(z - 0.86) - 0.07, 0.04), 1);
    add(smax(egg(x, y, z - 0.8, 0.94, 0.94, 0.62), rect(x, y, 0.72, 0.72, 0.17), 0.16), 2);
  }
  if (y < -0.7) {
    // Three keys with clipped corners.
    const u = every(x - 0.1, 3, 0.31), h = z - 0.36, f = y + 1.0 - 0.2 * z;
    add(smax(max(rect(u, h, 0.12, 0.17, 0.02), (abs(u) + abs(h) * 0.8 - 0.19) * 0.78), abs(f) - 0.12, 0.05), 3);
  }
  if (x > 0.7) {
    const s = max(rect(every(y - 0.06, 5, 0.19), z - 0.37, 0.05, 0.23, 0.04), 0.9 - 0.2 * z - x);
    carve(s, 0.015, 4);
  }
  return dist();
}, { name: 'Retro TV series: Fly to the moon', step: 0.75, defaults: { trim: '#f2f1ee', glass: '#17171c' } });

// --- Jelly Key: Retro TV series: Life on planets ---------------------------------------------------------------------
// A little television shaped like a helmet, cast in clear resin over coloured blocks: a fat curved screen, ribbed round ears,
// a strip of controls under the picture. On the screen a rocket and an astronaut with a flag stand on a grey moon, three
// planets behind them.

const planetPits = [0.18, -0.56, 0.17, 0.6, -0.42, 0.13, 0.46, -0.82, 0.13, -0.16, -0.84, 0.12, 0.84, -0.7, 0.1];
/** The picture, s and t running from -1 to 1 across it: 9 sky, 10 planet, 11 moon, 12 crater, 13 white, 14 blue, 15 red, 16 orange. */
const planetPicture = (s, t) => {
  // Rocket: a blue drum with windows, red cone and red skirt, a gold hatch and legs.
  const p = (s - 0.52) * 0.98 + (t - 0.34) * 0.12, q = (t - 0.34) - (s - 0.52) * 0.1, r = 0.27 - 0.13 * max(0, q - 0.1) - 0.1 * max(0, -q);
  if (abs(p) < r && q > -0.42 && q < 0.6) {
    if (disc(p - 0.12, q + 0.24, 0.09, 0.12) < 0) return 16;
    if (min(disc(p + 0.1, q - 0.06, 0.085, 0.1), disc(p - 0.15, q - 0.08, 0.075, 0.1)) < 0) return 13;
    return q > 0.24 || q < -0.22 ? 15 : 14;
  }
  if (min(line(s, t, 0.34, -0.08, 0.28, -0.3, 0.035), line(s, t, 0.7, -0.06, 0.78, -0.26, 0.035)) < 0) return 16;
  const a = (s + 0.13) * 0.9 - (t - 0.56) * 0.42, b = (t - 0.56) * 0.9 + (s + 0.13) * 0.42;
  if (abs(a) < 0.18 && abs(b) < 0.17) return a < -0.01 && b > -0.03 ? 14 : floor((b + 0.17) / 0.085) & 1 ? 15 : 13;
  // Astronaut leaping off the ground: helmet, arm with the flag, orange pack, two legs.
  if (disc(s + 0.38, t - 0.1, 0.105, 0.13) < 0) return disc(s + 0.35, t - 0.1, 0.06, 0.07) < 0 ? 16 : 13;
  if (min(line(s, t, -0.28, 0.02, -0.14, 0.2, 0.05), line(s, t, -0.14, 0.2, -0.24, 0.42, 0.05)) < 0) return 13;
  if (line(s, t, -0.3, -0.06, -0.24, -0.24, 0.12) < 0) return 16;
  if (min(line(s, t, -0.22, -0.26, 0.04, -0.16, 0.06), line(s, t, 0.04, -0.16, 0.1, -0.34, 0.06), line(s, t, -0.3, -0.26, -0.42, -0.5, 0.06)) < 0) return 13;
  if (t < -0.34 + 0.34 * s + 0.05 * sin(s * 13)) {
    for (let i = 0; i < 15; i += 3) if (hypot(s - planetPits[i], t - planetPits[i + 1]) < planetPits[i + 2] * 0.75) return 12;
    return 11;
  }
  if (disc(s + 0.62, t - 0.6, 0.26, 0.31) < 0) return 10;
  return min(disc(s + 0.74, t + 0.02, 0.1, 0.13), disc(s + 0.68, t + 0.5, 0.12, 0.15)) < 0 ? 16 : 9;
};

model('f3e415bb', 'Jelly Key', 'Retro TV series – Life on planets (2021/8/16)', 'body hood rear block base bar seam ear bezel screen globe ground pit suit rocket cone glow', {
  hood: 'body', rear: 'hood', block: 'body', base: 'rear', bar: 'block', seam: 'body', ear: 'body',
}, (x, y, z) => {
  // f comes out of the screen, w runs up it.
  const ax = abs(x), f = -0.92 * (y + 1.02) + 0.392 * (z - 0.3), w = 0.392 * (y + 1.02) + 0.92 * (z - 0.3);
  begin();
  const side = ax - 1.0 + 0.09 * max(0, z - 0.3), roof = z - 1.58 + 0.3 * (y - 0.1) ** 2 + 0.1 * x * x;
  add(smax(smax(smax(side, f, 0.26), y - 1.0 + 0.16 * z, 0.4), smax(roof * 0.85, -z, 0.02), 0.32), 0);
  if (dist() > 0.3) return dist() - 0.1;
  // Coloured blocks under the clear shell: one round the picture, others over the top and along the foot.
  const back = y + 0.1 - 0.5 * clamp(z - 1.2, -0.7, 0.4), low = z - 0.36;
  if (low < 0) {
    paint(-1, 4);
    const k = ax > 0.86 ? y * 2.2 : x * 3.2 + 9;
    if (abs(z - 0.2) < 0.085 && k - floor(k) < 0.62 && (ax > 0.86 || abs(x - 0.06) < 0.5)) paint(-1, 5);
  } else if (back < 0) paint(-1, 1);
  else { paint(-1, 2); if (ax < 0.7 && z > 0.8 && floor(y * 3.4 + 0.2) & 1) paint(-1, 3); }
  if (low > 0 && back > 0 && ax > 0.88 - 0.09 * (z - 0.3)) paint(-1, 0);
  if (low > 0 && abs(back) < 0.035) { swell(0.015); paint(-1, 6); }
  if (abs(low) < 0.028) paint(-1, 6);
  if (ax > 0.7) {
    const e = smax(rect(y - 0.3, z - 0.84, 0.36, 0.36, 0.26), abs(ax - 0.93) - 0.1, 0.09);
    add(e, 0);
    if (rect(y - 0.3, z - 0.84, 0.27, 0.27, 0.2) < 0) { paint(-1, 7); if (dist() < 0.03 && abs(sin(z * 24)) < 0.35) swell(-0.025); }
  }
  if (y < 0.4) {
    const s = rect(x, w - 0.68, 0.74, 0.54, 0.3);
    if (s < 0.1) {
      add(smax(s - 0.035, f - 0.03, 0.05), 8);
      add(smax(egg(x, w - 0.68, f + 0.1, 0.99, 0.78, 0.26), s + 0.035, 0.05), 9);
      if (dist() < 0.03 && material() === 9) paint(-1, planetPicture(x / 0.71, (w - 0.68) / 0.53));
    }
  }
  return dist();
}, { name: 'Retro TV series: Life on planets', step: 0.6, defaults: { bezel: '#1c1c22', screen: '#1a2260', seam: '#eef2f6', globe: '#3cb4b4', ground: '#9c9c9c', pit: '#3c3c42', suit: '#f6efe2', rocket: '#2c9cdc', cone: '#dc3a30', glow: '#f09028' } });

// --- Jelly Key: Year of the Dragon --------------------------------------------------------------------------------------
// A child in a dragon hat biting a gold coin: a broad face with red cheeks under a thick fur brim, on the hat two white eyes
// that touch over a knobbly snout, flaps with a rope along them and a ringed horn at each side. Both hands hold the coin;
// wide sleeves with a curl on them run out to the front corners. Six of the twelve are somebody else; see `elder`.

// An old man looking out of a dragon costume: round glasses with a star in each, a rainbow of a beard, fists at his cheeks.
// The dragon is a boxy hood with bolted cheeks, a row of teeth over his brow and two horns; a knot hangs at its side.

const elderPlate = [-0.3, 0.92, -0.14, 1.36, 0.12, 1.52, 0.42, 1.44, 0.86, 1.02, 0.92, 0.3, 0.0, 0.3, -0.04, 0.66];
const elderKnot = [[-0.24, 0.8, 0.075], [-0.36, 0.52, 0.07], [-0.12, 0.52, 0.07], [-0.24, 0.42, 0.08], [-0.38, 0.32, 0.065], [-0.1, 0.32, 0.065], [-0.24, 0.22, 0.07]];

const elder = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The foot of the cap, striped like a rope.
  add(cap(x, y, z, 0.93, 0.1, 0, 0.42), 0);
  if (dist() < 0.05) { const k = (ax > abs(y) ? y : x) * 2.6 + z * 1.6; if (k - floor(k) < 0.5) paint(-1, 1); }
  add(smax(cap(x, y - 0.1, z, 0.78, 0.08, 0, 1.36), n - 0.14, 0.06), 2);
  // Hood: a heavy brow that hangs over the face, roof behind it.
  add(smax(box(x, v - 0.61, n - 0.2, 0.74, 0.19, 0.34, 0.05), y - 0.8, 0.05), 2);
  add(box(x, y - 0.42, z - 1.12 + 0.24 * (y - 0.2), 0.76, 0.42, 0.24, 0.05), 2);
  // Cheek plates with bolts, an eye and a knot on each side.
  if (ax > 0.55) {
    add(smax(poly(y, z, elderPlate), abs(ax - 0.84) - 0.1, 0.05), 3);
    if (ax > 0.8) {
      const e = hypot(y - 0.4, z - 0.92);
      add(egg(y - 0.4, z - 0.92, ax - 0.92, 0.25, 0.2, 0.1), 2);
      add(ball(y - 0.4, z - 0.89, ax - 0.92, 0.155), 16);
      if (e < 0.3) paint(max(z > 1.0 ? -1 : 1, e - 0.3), 2);
      add(min(ball(y + 0.0, z - 1.24, ax - 0.93, 0.07), ball(y - 0.62, z - 1.08, ax - 0.93, 0.065)), 4);
      add(hypot(hypot((y + 0.24) * 1.3, z - 0.8) - 0.1, ax - 0.98) - 0.045, 15);
      for (let i = 1; i < 7; i++) { const [a, b, r] = elderKnot[i]; add(ball(y - a, z - b, ax - 1.0, r), 15); }
    }
  }
  // Two horns with bright tips and a tuft of flame between them.
  if (z > 1.1) {
    const h = ax - 0.42;
    add(limb(h, y, z, 0, 0.44, 1.2, 0, 0.44, 1.62, 0.16, 0.12), 6);
    add(smax(egg(h, y - 0.44, z - 1.72, 0.13, 0.13, 0.28), 1.62 - z, 0.02), 7);
    add(min(limb(x, y, z, -0.02, 0.56, 1.3, 0.1, 0.5, 1.6, 0.15, 0.05), limb(x, y, z, 0.06, 0.6, 1.3, -0.12, 0.54, 1.54, 0.14, 0.05)), 8);
  }
  if (n > -0.2) {
    // Face, with rosy cheeks bulging beside the beard.
    add(egg(x, v - 0.06, n - 0.06, 0.74, 0.44, 0.3), 9);
    melt(egg(ax - 0.36, v + 0.08, n - 0.26, 0.24, 0.2, 0.16), 0.08, 9);
    // Teeth hang from the brow, studs run across it.
    if (ax < 0.74 && v > 0.08) {
      add(egg(every(x, 5, 0.27), v - 0.38, n - 0.37, 0.125, 0.15, 0.13), 5);
      const k = every(x, 4, 0.36);
      add(box((k + v - 0.6) * 0.707, (k - v + 0.6) * 0.707, n - 0.54, 0.075, 0.05, 0.05, 0.02), 4);
    }
    // Glasses: thick rings with a star inside.
    const e = ax - 0.31, q = v - 0.09, r = hypot(e, q);
    if (r < 0.3) {
      add(smax(r - 0.15, abs(n - 0.36) - 0.07, 0.03), 10);
      carve(max(r - 0.125, 0.39 - n), 0.01, 10);
      const a = atan2(e, q) / (2 * PI / 5), t = abs(a - round(a)) * 2;
      add(max(r - 0.13 + 0.07 * t, abs(n - 0.4) - 0.04), 11);
    }
    melt(egg(x, v + 0.0, n - 0.38, 0.11, 0.1, 0.12), 0.05, 9);
    // The beard: a fan of locks from under the nose down to the edge of the key.
    const t = clamp((-0.02 - v) / 0.98), wide = 0.12 + 0.62 * t ** 0.75, u = (x + 0.05 * t) / wide;
    if (v < 0.15) add(smax(egg(x + 0.05 * t, v + 0.52, n - 0.1, wide + 0.02, 0.58, 0.42) - 0.022 * cos(u * 11), -z, 0.03) * 0.8, 12);
    // Fists, sleeves turned back below them.
    const hx = ax - 0.64, hv = v + 0.12;
    if (hypot(hx, hv, n - 0.4) < 0.5) {
      add(egg(hx, hv + 0.06, n - 0.34, 0.16, 0.15, 0.16), 9);
      add(egg(every(hx, 4, 0.085), hv - 0.07, n - 0.44, 0.05, 0.1, 0.09), 9);
    }
    const cx = ax - 0.76, cv = v + 0.56;
    add(box(cx * 0.96 - cv * 0.28, cv * 0.96 + cx * 0.28, n - 0.2, 0.19, 0.29, 0.22, 0.05), 13);
    add(max(abs(cv - 0.08 + 0.6 * abs(cx)) - 0.05, abs(cx) - 0.12, abs(n - 0.42) - 0.04), 14);
  }
  return max(dist(), -z);
};

model('b0d55f59', 'Jelly Key', 'Year of the Dragon (2024/01/16)', 'body stripe roof plate stud tooth horn tip tuft skin ring star beard cuff mark knot orb white pupil cheek coin', {
  stripe: 'body', roof: 'body', plate: 'body', horn: 'roof', tuft: 'horn', cuff: 'plate', mark: 'roof', knot: 'mark', orb: 'tip', tip: 'stud', ring: 'horn', star: 'stud',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Robe with a hem, and the hood that hangs down the back of it.
  add(cap(x, y, z, 0.92, 0.12, 0, 0.5), z < 0.17 ? 1 : 0);
  add(smax(cap(x, y - 0.04, z, 0.78, 0.4, 0, 1.38), n - 0.24, 0.14), 2);
  if (dist() > 0.8) return dist() - 0.6;
  // Bumps of fur down the sides and the back.
  if (y > -0.3 && dist() < 0.06 && material() === 2) { swell(0.03 * sin((ax > y ? y : x) * 11) * sin(z * 11)); if (z < 1.0 && ax > 0.6 && y < 0.35) paint(-1, 15); }
  if (n > -0.45) {
    // Face: cheeks wider than the brow, ears at the ends.
    add(egg(x, v + 0.08, n - 0.06, 0.82, 0.5, 0.36), 9);
    add(egg(ax - 0.84, v + 0.06, n - 0.08, 0.1, 0.16, 0.13), 9);
    melt(egg(ax - 0.46, v + 0.2, n - 0.26, 0.26, 0.2, 0.16), 0.1, 9);
    melt(ball(x, v + 0.08, n - 0.43, 0.06), 0.05, 9);
    if (dist() < 0.04) paint(max(disc(ax - 0.56, v + 0.18, 0.13, 0.12), 0.1 - n), 19);
    add(egg(ax - 0.28, v - 0.02, n - 0.36, 0.165, 0.16, 0.12), 10);
    paint(hypot(ax - 0.26, v) - 0.075, 18);
    add(limb(ax, v, n, 0.52, 0.12, 0.36, 0.8, 0.04, 0.18, 0.07, 0.05), 12);
    add(egg(x, v + 0.22, n - 0.42, 0.17, 0.085, 0.08), 19);
    add(egg(x, v + 0.18, n - 0.485, 0.1, 0.04, 0.04), 5);
    // The hat, its fur brim combed outwards from the middle.
    add(egg(x, v - 0.56, n - 0.1, 0.84, 0.42, 0.38), 2);
    const bv = v - 0.34 - 0.06 * x * x, bn = n - 0.4 + 0.4 * x * x;
    add(smax((hypot(bv, bn) - 0.21 + 0.012 * sin(ax * 20 - bv * 16)) * 0.76, ax - 0.95, 0.12), 8);
    add(egg(ax - 0.62, v - 0.64, n - 0.26, 0.3, 0.2, 0.2), 3);
    if (hypot(every(ax - 0.66, 2, 0.2), v - 0.62) < 0.05) paint(-1, 4);
    add(limb(ax, v, n, 0.24, 0.5, 0.56, 0.88, 0.55, 0.2, 0.05), 4);
    // Eyes, snout and nose of the dragon.
    add(ball(ax - 0.21, v - 0.71, n - 0.49, 0.225), 17);
    paint(hypot(ax - 0.15, v - 0.66) - 0.06, 18);
    add(egg(ax - 0.13, v - 0.43, n - 0.59, 0.16, 0.13, 0.13), 11);
    paint(hypot(ax - 0.13, v - 0.41) - 0.04, 18);
    add(ball(x, v - 0.56, n - 0.66, 0.105), 16);
  }
  if (z > 0.95 && y > -0.1) {
    add(limb(ax, y, z, 0.56, 0.42, 1.2, 0.64, 0.5, 1.65, 0.18, 0.09) + 0.012 * sin(z * 38), z > 1.46 ? 7 : 6);
    add(egg(every(x, 3, 0.24), y - 0.46, z - 1.36, 0.13, 0.12, 0.2), 8);
  }
  if (y < 0) {
    // Sleeves out to the corners, hands and coin between them.
    const sl = smax(limb(ax, y, z, 0.52, -0.62, 0.42, 0.78, -0.7, 0.3, 0.24, 0.27), -z, 0.04);
    add(sl, 13);
    add(smax(cap(x, y, z, 1.0, -0.08, 0, 0.34), max(0.5 - ax, y + 0.2), 0.08), 13);
    if (dist() < 0.03 && material() === 13) { const p = ax - 0.74, q = v + 0.74, r = hypot(p, q), k = r / 0.11 - atan2(q, p) / (2 * PI); if (r < 0.2 && k - floor(k) < 0.42) paint(-1, 14); }
    const cv = v + 0.62, r = hypot(x, cv);
    add(smax(r - 0.35, abs(n - 0.5) - 0.07, 0.04), 20);
    if (r < 0.27 && n > 0.5) carve(max(min(abs(every(x, 3, 0.16)) - 0.025, abs(every(cv, 3, 0.16)) - 0.025), r - 0.26, 0.54 - n), 0.01, 20);
    add(egg(ax - 0.44, cv - 0.02, n - 0.46, 0.15, 0.17, 0.15), 9);
    add(egg(ax - 0.34, every(cv - 0.02, 3, 0.105), n - 0.56, 0.11, 0.056, 0.07), 9);
  }
  return max(dist(), -z);
}, { name: 'Year of the Dragon', step: 0.6, defaults: { tooth: '#f4efe6', skin: '#f2b09c', beard: '#3c2a2c', stud: '#c8ccd0', white: '#f6f2ea', pupil: '#1e1a20', cheek: '#e8483c', coin: '#c8963c' }, shapes: {
  elder: { map: elder, of: (name) => /Clown|Enchanter|Sage|Champion|Admiral|Governor/.test(name), defaults: { tooth: '#f4efe6', skin: '#f2b09c', beard: '#8450a0', stud: '#c8ccd0' } },
} });

// --- Jelly Key: Cans Craft ------------------------------------------------------------------------------------------------
// A drinks can stepped on until it is as low as a key: square at the foot, round at the lid, folds running in from the sides.

model('3b450e09', 'Jelly Key', 'Cans Craft artisan keycaps (In-stock)', 'body rim lid tab', { lid: 'rim', tab: 'lid' }, (x, y, z) => {
  begin();
  // Lid and foot are not quite level with each other.
  const X = x + 0.03, Y = y - 0.17, h = z - 1.2 + 0.05 * x - 0.04 * y, r = hypot(X, Y);
  add(smax(rect(x, y, 0.93, 0.93, 0.3), max(z - 0.24, -z), 0.06), 1);
  // Walls: out over the foot, in at the fold, out again, then over the shoulder to the lid.
  const t = clamp((z - 0.2) / 0.96), sq = rect(x, y - 0.15 * t, 0.93, 0.96 - 0.12 * t, 0.4), ro = (r - 0.68);
  const mix = smooth(0.62, 1.0, t), waist = 0.075 * Math.exp(-(((z - 0.5 - 0.1 * x + 0.06 * sin(y * 5)) / 0.12) ** 2)) * smooth(0.2, 0.9, abs(x) + 0.3 * (y > 0 ? 1 : 0));
  const bulge = 0.07 * (1 - smooth(0.75, 1.0, t)) * smooth(-1.0, -0.3, y);
  let d = lerp(sq, ro - bulge, mix) + waist;
  if (d < 0.12) {
    // Dents, each a crease that dies away.
    d += 0.075 * Math.exp(-(((z - 0.74 + 0.4 * (x - 0.6)) / 0.06) ** 2)) * smooth(0.2, 0.7, x);
    d += 0.05 * Math.exp(-(((z - 0.42 - 0.3 * (x + 0.5)) / 0.06) ** 2)) * smooth(0.3, 0.8, -x);
    d += 0.08 * Math.exp(-(((y + 0.1 + 0.5 * (z - 0.6)) / 0.09) ** 2)) * smooth(0.5, 0.9, x);
    d -= 0.035 * (noise(x * 2.6, y * 2.6, z * 3.4, 4) - 0.5);
  }
  add(smax(d, max(h + 0.02, 0.2 - z), 0.08) * 0.8, 0);
  if (z > 0.9) {
    // Lid: a rolled edge, a gutter inside it, the panel, the pull and its rivet.
    add(hypot(r - 0.66, h * 0.9 - 0.02) - 0.07, 2);
    carve(max(r - 0.59, 0.0 - h), 0.03, 2);
    add(hypot(r - 0.5, h + 0.0) - 0.04, 2);
    add(max(r - 0.64, abs(h + 0.06) - 0.05), 2);
    const e = disc(X + 0.02, Y + 0.24, 0.24, 0.17);
    add(hypot(e, h - 0.0) - 0.028, 2);
    // The pull leans up towards the back.
    const p = X - 0.06 - 0.12 * Y, q = Y - 0.1, m = h - 0.11 - 0.22 * q;
    const plate = min(disc(p, q - 0.12, 0.2, 0.25), disc(p, q + 0.16, 0.16, 0.16));
    add(smax(plate, abs(m) - 0.045, 0.04), 3);
    carve(max(disc(p, q - 0.16, 0.1, 0.12), -m - 0.03), 0.03, 3);
    add(egg(p, q + 0.12, h - 0.12, 0.085, 0.085, 0.07), 3);
  }
  return dist();
}, { step: 0.55, defaults: { rim: '#c4c8cc' } });

// --- EzKeys: KyBook --------------------------------------------------------------------------------------------------------
// A small book lying on its back, clasped shut: on the cover a cat's head with a ball of glass for a face, and below it two
// paws holding up a banner that says meow.

const kyBanner = [-0.4, 0.17, -0.2, 0.2, 0.0, 0.17, 0.2, 0.14, 0.4, 0.17, 0.4, -0.17, 0.2, -0.2, 0.0, -0.17, -0.2, -0.14, -0.4, -0.17];
const kyMeow = [[-0.25, -0.09, -0.24, 0.08], [-0.24, 0.08, -0.17, -0.02], [-0.17, -0.02, -0.11, 0.09], [-0.11, 0.09, -0.1, -0.08], [-0.03, 0.0, 0.04, 0.01], [-0.03, 0.0, 0.03, -0.07], [0.12, -0.02, 0.121, -0.02], [0.19, 0.05, 0.22, -0.05], [0.22, -0.05, 0.27, 0.04]];

model('a8774c93', 'EzKeys', 'KyBook', 'body page head inner glass paw pad banner word clasp', { page: 'body', inner: 'head', paw: 'head', pad: 'body', banner: 'paw', word: 'pad', clasp: 'head' }, (x, y, z) => {
  begin();
  // Two covers, the pages between them, a flat spine on the left with ribs across it.
  add(box(x, y, z - 0.93, 0.94, 0.98, 0.12, 0.04), 0);
  add(box(x, y, z - 0.1, 0.94, 0.98, 0.1, 0.03), 0);
  add(box(x + 0.03, y, z - 0.5, 0.86, 0.9, 0.4, 0.02), 1);
  add(box(x + 0.86, y, z - 0.52, 0.1, 0.98, 0.5, 0.05), 0);
  carve(max(abs(x + 0.76) - 0.022, 1.01 - z), 0.02, 0);
  // Clasp on the right, a ridged strap over the edge.
  add(box(x - 0.98, y - 0.02, z - 0.72, 0.1, 0.25, 0.36, 0.05) - 0.022 * cos((y - 0.02) * 50), 9);
  if (z > 0.8) {
    const c = x - 0.1, h = z - 1.05, ac = abs(c), Y = y - 0.24;
    // The head: wide cheeks, a flat chin, ears at the corners.
    const face = min(smax(rect(c, Y + 0.02, 0.66, 0.62, 0.3), disc(c, Y - 0.0, 0.74, 0.7), 0.1), poly(ac, Y, [0.2, 0.52, 0.52, 0.72, 0.62, 0.7, 0.66, 0.1]));
    add(slab(face, h, -0.06, 0.09, 0.04), 2);
    carve(max(poly(ac, Y, [0.37, 0.55, 0.55, 0.64, 0.585, 0.38]), 0.055 - h), 0.015, 3);
    const r = hypot(c, Y);
    carve(max(r - 0.55, 0.05 - h), 0.02, 2);
    add(egg(c, Y, h - 0.02, 0.53, 0.53, 0.36), 4);
    const q = y + 0.66;
    if (q < 0.4) {
      // Banner and paws.
      add(slab(poly(c, q, kyBanner), h, -0.06, 0.08, 0.03), 7);
      carve(max(poly(c / 0.9, q / 0.66, kyBanner) * 0.66, 0.05 - h), 0.015, 7);
      if (abs(q) < 0.12) { let d = 9; for (const [a, b, e, f] of kyMeow) d = min(d, line(c, q, a, b, e, f, 0.032)); add(slab(d, h, 0.0, 0.09, 0.02), 8); }
      const p = ac - 0.58;
      add(slab(min(disc(p, q + 0.03, 0.2, 0.21), hypot(p + 0.12, q - 0.13) - 0.095, hypot(p - 0.02, q - 0.18) - 0.1, hypot(p - 0.15, q - 0.11) - 0.095), h, -0.06, 0.11, 0.04), 5);
      add(egg(p, q + 0.07, h - 0.1, 0.115, 0.1, 0.06), 6);
      add(min(egg(p + 0.125, q - 0.1, h - 0.1, 0.05, 0.065, 0.05), egg(p - 0.015, q - 0.16, h - 0.1, 0.05, 0.065, 0.05), egg(p - 0.15, q - 0.08, h - 0.1, 0.05, 0.065, 0.05)), 6);
    }
  }
  return max(dist(), -z);
}, { step: 0.75, defaults: { glass: '#17161c' } });

// --- Keycat: Tony -------------------------------------------------------------------------------------------------------------
// A baby in a suit and a very bad mood, wearing a knitted hood with a tiger's face on it. One lick of hair, a frown, a tie.

model('fa244acf', 'Keycat', 'Tony', 'body ear muzzle whisker bead pupil skin hair brow eye suit collar tie lip', { ear: 'body', brow: 'hair', tie: 'suit' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The hood: a tall square block, knitted all over. Shoulders run along its foot.
  add(wedge(x, y, z, 0.92, 0.26, 1.3, 0.26, 0.3), 0);
  if (dist() < 0.06) swell(0.05 * scales(ax > 0.8 ? y : x, ax > 0.8 ? z * 1.2 : v, 0.17, 0.13) - 0.03);
  add(smax(box(x, y + 0.42, z - 0.28, 1.05, 0.6, 0.34, 0.24), v + 0.44 + 0.14 * ax, 0.12), 10);
  if (n > -0.4 && v > 0.3) {
    // Round knitted ears.
    const e = hypot(ax - 0.67, v - 0.82);
    if (e < 0.45) {
      add(smax(e - 0.29, abs(n - 0.04) - 0.15, 0.14), 1);
      if (dist() < 0.05 && material() === 1) swell(0.05 * scales(ax, v, 0.13, 0.11) - 0.03);
      carve(egg(ax - 0.64, v - 0.76, n - 0.24, 0.15, 0.15, 0.09), 0.06, 1);
    }
    // The tiger on the hood: beads for eyes, a pale muzzle, three stripes to a side.
    add(egg(x, v - 0.61, n - 0.4, 0.29, 0.22, 0.18), 2);
    add(egg(x, v - 0.72, n - 0.55, 0.07, 0.045, 0.05), 5);
    add(limb(x, v, n, 0, 0.7, 0.58, 0, 0.58, 0.575, 0.02, 0.016), 5);
    add(ball(ax - 0.165, v - 0.88, n - 0.3, 0.105), 4);
    add(ball(ax - 0.15, v - 0.87, n - 0.39, 0.045), 5);
    for (let i = 0; i < 3; i++) add(limb(ax, v, n, 0.36, 0.7 - 0.13 * i, 0.36, 0.64, 0.66 - 0.145 * i, 0.27, 0.045, 0.03), 3);
  }
  if (n > 0 && v < 0.5) {
    // The baby's head: mostly forehead, cheeks low and full, one round ear on each side.
    add(egg(x, v + 0.08, n - 0.2, 0.655, 0.58, 0.58), 6);
    melt(egg(x, v + 0.5, n - 0.3, 0.6, 0.35, 0.44), 0.2, 6);
    if (v < 0) {
      melt(egg(ax - 0.33, v + 0.56, n - 0.5, 0.22, 0.19, 0.2), 0.1, 6);
      add(egg(ax - 0.7, v + 0.38, n - 0.26, 0.13, 0.2, 0.14), 6);
      carve(egg(ax - 0.72, v + 0.38, n - 0.4, 0.06, 0.1, 0.06), 0.03, 6);
      // Half-shut eyes under brows that come down to the middle.
      add(egg(ax - 0.27, v + 0.4, n - 0.66, 0.17, 0.115, 0.12), 9);
      melt(limb(ax, v, n, 0.1, -0.31, 0.76, 0.44, -0.29, 0.62, 0.05, 0.04), 0.04, 6);
      add(limb(ax, v, n, 0.09, -0.25, 0.8, 0.3, -0.14, 0.75, 0.024, 0.032), 8);
      add(limb(ax, v, n, 0.3, -0.13, 0.75, 0.48, -0.16, 0.62, 0.032, 0.016), 8);
      melt(egg(x, v + 0.49, n - 0.78, 0.095, 0.08, 0.1), 0.05, 6);
      // A smirk, higher on one side.
      melt(egg(x - 0.02, v + 0.7, n - 0.64, 0.15, 0.07, 0.1), 0.06, 6);
      add(limb(x, v, n, -0.1, -0.69, 0.71, 0.1, -0.67, 0.73, 0.022, 0.024), 13);
      add(limb(x, v, n, 0.1, -0.67, 0.73, 0.19, -0.6, 0.7, 0.024, 0.016), 13);
    }
    // The lick of hair.
    const t = clamp((0.42 - v) / 0.46), hx = (x + 0.04 - 0.1 * t) / (0.25 * (1 - t) + 0.02);
    if (v > -0.15) add(max(smax(abs(hx) * 0.2 - 0.2, abs(n - 0.62 - 0.14 * t) - 0.11, 0.08), v - 0.46, -0.04 - v) * 0.7 - 0.014 * cos(hx * 9), 7);
    // Collar points and the tie.
    if (v < -0.7) {
      add(egg(x, v + 1.0, n - 0.52, 0.09, 0.12, 0.09), 12);
      add(egg(x, v + 0.89, n - 0.55, 0.07, 0.05, 0.08), 12);
      add(limb(ax, v, n, 0.1, -0.89, 0.53, 0.3, -0.95, 0.47, 0.075, 0.13), 11);
    }
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { muzzle: '#f4f0ec', whisker: '#f6f3ee', bead: '#f6f4f0', pupil: '#1c1a20', skin: '#fbd8c8', hair: '#1f1c20', eye: '#1c1a1e', collar: '#f4f1ec', lip: '#a8605c' } });

// --- Jelly Key: Retro TV series: First Frame -----------------------------------------------------------------
// A little home computer of the eighties: a thick frame round a tube screen, a drive slot and a knob under it, a clear hood behind.

model('1c174ef2', 'Jelly Key', 'Retro TV series: First Frame artisan keycaps (2025/10/26)', 'body shell base works flower slot knob bezel screen', {
  shell: 'body', base: 'body', works: 'base', flower: 'works', slot: 'base', knob: 'flower',
}, (x, y, z) => {
  // f comes out of the screen, w runs up it.
  const ax = abs(x), f = -0.84 * (y + 0.96) + 0.543 * (z - 0.42), w = 0.543 * (y + 0.96) + 0.84 * (z - 0.42);
  begin();
  // The clear hood, narrower than the frame and rounded off at the back.
  const roof = z - 1.5 + 0.1 * x * x + 0.24 * max(0, y - 0.3) ** 2;
  add(smax(smax(ax - 0.94 + 0.12 * max(0, z - 0.4), y - 1.02 + 0.2 * max(0, z - 0.4), 0.3), smax(max(roof, 0.42 - z), f + 0.12, 0.1), 0.24), 1);
  add(smax(smax(ax - 0.95, abs(y - 0.02) - 0.98, 0.2), smax(z - 0.5, -z, 0.03), 0.05), 2);
  if (dist() > 0.4) return dist() - 0.12;
  // The frame, with cheeks that run back and down to a point.
  const back = y + 0.12 - 0.5 * (1.5 - z) * smooth(1.5, 0.7, z), low = z - 0.45;
  add(smax(smax(smax(ax - 1.03 + 0.13 * max(0, z - 0.4), f, 0.14), roof - 0.05, 0.2), smax(back, -low, 0.06), 0.07), 0);
  // The base: works showing at the sides, a drive slot and a knob in front.
  if (material() === 2 && z > 0.06 && z < 0.34) {
    if (ax > 0.86) { const k = y * 4.2 + 9 + 0.5 * floor(z * 9); if (k - floor(k) < 0.5) paint(-1, 3); }
    else if (y < 0 && x > 0.18 && x < 0.5) paint(-1, 3);
  }
  if (y < -0.7 && z < 0.5) {
    const s = rect(x + 0.34, z - 0.2, 0.42, 0.075, 0.03);
    carve(max(s, abs(y + 0.93) - 0.1), 0.02, 5);
    add(box(x + 0.34, y + 0.9, z - 0.19, 0.36, 0.05, 0.03, 0.02), 5);
    add(ball(x - 0.7, (y + 0.95) * 0.9, z - 0.24, 0.16), 6);
  }
  if (material() === 1 && dist() < 0.06) {
    // What stands inside: a flower of folded petals near the top, brackets down the sides.
    const a = atan2(y - 0.44, x - 0.18), r = hypot(x - 0.18, y - 0.44);
    if (z > 1.2) { paint(max(r - 0.24 - 0.05 * abs(cos(a * 4)), 0.26 - y), 4); if (abs(sin(a * 4)) < 0.2 && r > 0.1) swell(-0.02); paint(hypot(x - 0.2, y - 0.34) - 0.11, 3); if (abs(rect(x, y - 0.46, 0.7, 0.4, 0.2)) < 0.025) swell(-0.03); }
    else if (ax > 0.7 && z > 0.56 && z < 1.2) {
      const q = rect(y - 0.42, z - 0.86, 0.2, 0.24, 0.12);
      paint(max(q, -q - 0.12), 3);
      paint(hypot(y - 0.76, z - 0.72) - 0.1, 4);
    }
  }
  if (y < 0.5) {
    const s = rect(x, w - 0.6, 0.77, 0.53, 0.2);
    if (s < 0.12) {
      carve(max(s - 0.03, -0.05 - f), 0.05, 0);
      add(smax(s, f + 0.0, 0.07), 7);
      add(smax(egg(x, w - 0.6, f + 0.18, 1.12, 0.86, 0.25), s + 0.085, 0.03), 8);
    }
  }
  return dist();
}, { name: 'Retro TV series: First Frame', step: 0.6, defaults: { bezel: '#1c1c22', screen: '#10141c' } });

// --- Jelly Key: Tiger Cubs ---------------------------------------------------------------------------------------
// A fat tiger cub looking sideways over a white ruff of cheeks as deep as its brow, tongue out, hugging what it holds with all
// four paws: a wallet, a phone, a camera or a bottle. Head, arms and legs are three soft rolls, widest at the foot.

const CUBS_ITEM = [-0.42, -0.1, 0.28, -0.01, 0.36, -0.06, 0.36, -0.55, 0.26, -0.98, -0.22, -1.02, -0.27, -0.6];
const CUBS_STRIPES = [
  [-0.12, 0.98, -0.05, 0.84, 0.035], [0.14, 0.98, 0.1, 0.84, 0.035], [-0.02, 1.02, 0.02, 0.9, 0.03],
  [0.62, 0.82, 0.56, 0.62, 0.035], [0.72, 0.58, 0.68, 0.42, 0.035], [-0.58, 0.86, -0.66, 0.68, 0.035], [-0.72, 0.62, -0.68, 0.48, 0.03],
  [-0.92, -0.18, -0.78, -0.44, 0.035], [0.98, -0.16, 0.9, -0.44, 0.035], [-0.84, -0.6, -0.72, -0.88, 0.055], [0.84, -0.58, 0.8, -0.86, 0.055],
];

/** What a cub holds in front of its belly. */
const cubsHold = {
  wallet: (x, v, n) => add(smax(poly(x, v, CUBS_ITEM), n - 0.64 - 0.08 * v, 0.05), 7),
  phone(x, v, n) {
    add(smax(rect(x - 0.02, v + 0.54, 0.31, 0.5, 0.08), n - 0.62, 0.04), 7);
    add(smax(rect(x + 0.13, v + 0.27, 0.17, 0.14, 0.06), n - 0.68, 0.03), 7);
    for (const [a, b] of [[-0.21, -0.2], [-0.21, -0.34], [-0.07, -0.27]]) add(smax(disc(x - a, v - b, 0.055), n - 0.71, 0.02), 10);
  },
  camera(x, v, n) {
    const r = hypot(x - 0.08, v + 0.6);
    add(smax(rect(x - 0.03, v + 0.64, 0.47, 0.36, 0.08), n - 0.58, 0.05), 7);
    add(smax(rect(x - 0.03, v + 0.24, 0.44, 0.08, 0.03), n - 0.6, 0.03), 17);
    add(smax(rect(x - 0.08, v + 0.26, 0.07, 0.12, 0.02), n - 0.65, 0.03), 13);
    add(smax(r - 0.3, n - 0.82, 0.06), 10);
    carve(max(r - 0.2, 0.74 - n), 0.03, 10);
    paint(max(r - 0.12, 0.6 - n), 11);
  },
  bottle(x, v, n) {
    add(limb(x, v, n, 0.03, -0.54, 0.44, 0.03, -0.84, 0.4, 0.37, 0.29), 7);
    add(limb(x, v, n, -0.2, -0.3, 0.6, 0.26, -0.3, 0.6, 0.13), 12);
    add(egg(x - 0.03, v + 0.15, n - 0.62, 0.25, 0.13, 0.17), 13);
    melt(ball(x - 0.03, v + 0.02, n - 0.68, 0.085), 0.06, 13);
  },
};

const cubs = (hold) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.42, 1.3, 0.3, 0.4), -z, 0.02), 0);
  if (dist() > 0.55) return dist() - 0.3;
  // Two fat lobes: the head over the body, with a fold between them.
  melt(egg(x, v - 0.56, n + 0.02, 0.96, 0.62, 0.54), 0.12, 0);
  melt(egg(x, v + 0.24, n + 0.04, 1.06, 0.42, 0.5), 0.08, 0);
  melt(egg(x, v + 0.74, n + 0.06, 1.06, 0.4, 0.5), 0.08, 0);
  for (const [ex, ev, s] of [[-0.76, 0.96, -1], [0.82, 0.86, 1]]) {
    melt(egg(x - ex, v - ev, n - 0.04, 0.2, 0.2, 0.15), 0.06, 0);
    if (n > 0) carve(egg(x - ex - 0.02 * s, v - ev - 0.01, n - 0.19, 0.13, 0.13, 0.1), 0.03, 9);
  }
  if (dist() > 0.5) return dist() - 0.36;
  if (n > -0.3 && v < -0.35) add(-0.06 - v, 0);
  else if (n > -0.3) {
    // The ruff: one broad white band from ear to ear, tufted at its ends.
    add(egg(x, v - 0.18 - 0.1 * x * x, n - 0.26, 0.94, 0.28, 0.32), 1);
    add(limb(ax, v, n, 0.4, 0.18, 0.3, 0.74, 0.24, 0.14, 0.28, 0.28), 1);
    add(limb(ax, v, n, 0.84, 0.44, 0.1, 0.96, 0.66, 0.02, 0.15, 0.06), 1);
    melt(egg(ax - 0.24, v - 0.18, n - 0.51, 0.3, 0.23, 0.19), 0.04, 1);
    if (n > 0.3 && dist() < 0.05) {
      paint(max(abs(hypot(ax - 0.23, v - 0.22) - 0.19) - 0.028, v - 0.14), 5);
      paint(min(disc(ax - 0.2, v - 0.21, 0.026), disc(ax - 0.3, v - 0.18, 0.026), disc(ax - 0.25, v - 0.28, 0.022)), 2);
    }
    // Brow bones, and the wide eye next to the squinting one.
    melt(egg(x + 0.26, v - 0.8, n - 0.34, 0.3, 0.13, 0.16), 0.08, 0);
    melt(egg(x - 0.36, v - 0.69, n - 0.34, 0.3, 0.13, 0.16), 0.08, 0);
    add(egg(x + 0.4, v - 0.54, n - 0.38, 0.27, 0.18, 0.16), 3);
    add(egg(x - 0.37, v - 0.46, n - 0.45, 0.25, 0.13, 0.14), 3);
    if (material() === 3) {
      const i = min(disc(x + 0.44, v - 0.54, 0.105, 0.135), disc(x - 0.29, v - 0.45, 0.1, 0.105));
      paint(i, 4); paint(min(disc(x + 0.44, v - 0.54, 0.045, 0.08), disc(x - 0.29, v - 0.45, 0.045, 0.07)), 5);
      if (abs(i) < 0.018) paint(-1, 5);
    }
    // Nose and tongue.
    melt(egg(x - 0.03, v - 0.52, n - 0.42, 0.13, 0.18, 0.14), 0.06, 0);
    add(smax(egg(x - 0.03, v - 0.39, n - 0.6, 0.17, 0.12, 0.1), abs(x - 0.03) - 0.05 - 0.45 * (v - 0.27), 0.05), 6);
    add(egg(x - 0.01, v - 0.05, n - 0.6, 0.1, 0.1, 0.07), 6);
  }
  if (n > -0.3 && v > 0.3) add(v - 0.02, 0);
  else if (n > -0.3) {
    hold(x, v, n);
    // Arms and paws closing on it, feet below, with white claws.
    melt(limb(ax, v, n, 0.92, -0.3, 0.2, 0.56, -0.24, 0.5, 0.26, 0.19), 0.04, 0);
    melt(egg(ax - 0.52, v + 0.12, n - 0.56, 0.15, 0.12, 0.15), 0.04, 0);
    melt(egg(ax - 0.54, v + 0.32, n - 0.56, 0.17, 0.12, 0.15), 0.04, 0);
    add(min(egg(ax - 0.4, v + 0.08, n - 0.66, 0.07, 0.06, 0.07), egg(ax - 0.4, v + 0.3, n - 0.66, 0.075, 0.06, 0.07)), 1);
    melt(egg(ax - 0.84, v + 0.74, n - 0.2, 0.34, 0.3, 0.34), 0.05, 0);
    melt(egg(ax - 0.56, v + 0.76, n - 0.44, 0.24, 0.24, 0.22), 0.04, 0);
    melt(egg(x - 0.34, v + 0.72, n - 0.62, 0.15, 0.13, 0.13), 0.04, 0);
    add(min(egg(x - 0.24, v + 0.64, n - 0.72, 0.06, 0.06, 0.06), egg(x - 0.24, v + 0.8, n - 0.72, 0.06, 0.06, 0.06)), 1);
    add(egg(x + 0.42, v + 0.82, n - 0.58, 0.12, 0.15, 0.1), 8);
    add(min(egg(x + 0.72, v + 0.6, n - 0.56, 0.07, 0.07, 0.07), egg(x + 0.58, v + 0.56, n - 0.6, 0.065, 0.065, 0.07), egg(x + 0.7, v + 0.96, n - 0.5, 0.07, 0.07, 0.07)), 1);
  }
  if (material() === 0 && n > -0.3 && dist() < 0.06) {
    paint(min(line(x, v, -0.38, 0.79, -0.26, 0.86, 0.085), line(x, v, -0.26, 0.86, -0.12, 0.87, 0.065), line(x, v, 0.24, 0.72, 0.36, 0.78, 0.065), line(x, v, 0.36, 0.78, 0.52, 0.74, 0.085)), 2);
    for (const [a, c, e, g, r] of CUBS_STRIPES) paint(line(x, v, a, c, e, g, r), 2);
  }
  return max(dist(), -z);
};

// The lucky cub throws its head back, eyes shut and mouth wide open round a coin as big as the mouth. A twisted rope hangs
// from paw to paw under it, with a bell between the feet.
const CUBS_S = [0.13, 0.17, -0.04, 0.22, -0.14, 0.12, -0.04, 0.03, 0.08, -0.03, 0.14, -0.13, 0.03, -0.22, -0.14, -0.17];
const luckyCub = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.4, 1.24, 0.3, 0.34), -z, 0.02), 0);
  if (dist() > 0.6) return dist() - 0.35;
  melt(egg(x, v - 0.7, n - 0.02, 0.96, 0.4, 0.5), 0.1, 0);
  melt(egg(ax - 0.8, v - 0.94, n - 0.02, 0.2, 0.2, 0.15), 0.05, 0);
  if (n > 0) carve(egg(ax - 0.82, v - 0.95, n - 0.16, 0.13, 0.13, 0.1), 0.03, 9);
  if (n > -0.3) {
    if (material() === 0 && v > 0.4 && dist() < 0.06) {
      // Shut eyes, and the stripes over them.
      paint(min(line(ax, v, 0.24, 0.7, 0.4, 0.79, 0.055), line(ax, v, 0.4, 0.79, 0.58, 0.72, 0.055)), 2);
      paint(min(line(ax, v, 0.12, 0.92, 0.2, 1.02, 0.035), line(ax, v, 0.0, 0.88, 0.0, 1.04, 0.035), line(ax, v, 0.68, 0.76, 0.8, 0.66, 0.035), line(ax, v, 0.72, 0.62, 0.86, 0.54, 0.03)), 2);
    }
    carve(max(rect(x, v + 0.02, 0.66, 0.44, 0.2), 0.14 - n), 0.05, 16);
    // The upper lip, the sides of the jaw, two fangs and a chin.
    add(limb(ax, v, n, 0.16, 0.5, 0.44, 0.78, 0.38, 0.28, 0.21, 0.18), 1);
    add(limb(ax, v, n, 0.82, 0.36, 0.26, 0.83, -0.1, 0.24, 0.17, 0.14), 1);
    add(limb(ax, v, n, 0.52, 0.36, 0.44, 0.5, 0.16, 0.44, 0.09, 0.02), 1);
    add(egg(x, v + 0.76, n - 0.2, 0.62, 0.3, 0.34), 1);
    add(egg(x, v - 0.64, n - 0.5, 0.18, 0.1, 0.1), 6);
    const r = hypot(x, v);
    add(smax(r - 0.42, abs(n - 0.4) - 0.09, 0.03), 14);
    if (r < 0.34 && n > 0.4) { carve(max(r - 0.33, 0.45 - n), 0.02, 14); add(max(CUBS_S.reduce((d, a, i) => (i % 2 || i > 13 ? d : min(d, line(x, v, a, CUBS_S[i + 1], CUBS_S[i + 2], CUBS_S[i + 3], 0.045))), 9), abs(n - 0.46) - 0.035), 14); }
    add(tube(ax, v, n, [0, -0.52, 0.56, 0.12, 0.42, -0.44, 0.52, 0.12, 0.8, -0.14, 0.34, 0.11]) + 0.014 * sin((x + v * sign(x)) * 32), 15);
    add(egg(x, v + 0.8, n - 0.5, 0.2, 0.17, 0.15), 14);
    // Arms at the sides with the paws on the rope, feet at the corners.
    const m = min(egg(ax - 0.86, v + 0.36, n - 0.24, 0.2, 0.26, 0.3), egg(ax - 0.68, v + 0.4, n - 0.54, 0.17, 0.17, 0.15), egg(ax - 0.76, v + 0.82, n - 0.26, 0.3, 0.22, 0.36), egg(ax - 0.62, v + 0.84, n - 0.5, 0.2, 0.16, 0.16));
    add(m, 0);
    if (material() === 0) paint(min(line(ax, v, 0.98, -0.2, 0.84, -0.28, 0.035), line(ax, v, 1.0, -0.42, 0.88, -0.5, 0.035)), 2);
    add(min(egg(ax - 0.57, v + 0.33, n - 0.66, 0.05, 0.06, 0.05), egg(ax - 0.57, v + 0.46, n - 0.66, 0.05, 0.06, 0.05)), 1);
  }
  return max(dist(), -z);
};

model('44303092', 'Jelly Key', 'Tiger Cubs artisan keycaps (2022/02/04)', 'body cheek stripe eye iris pupil nose item foot ear lens glass band teat coin rope mouth strap', { foot: 'nose', ear: 'cheek' }, cubs(cubsHold.wallet), {
  name: 'Tiger Cubs', step: 0.6,
  defaults: { eye: '#f4f1ea', iris: '#e8b020', pupil: '#17151a', nose: '#f08a9c', stripe: '#231c1e', lens: '#1c2028', glass: '#2c50a0', band: '#d43c3c', teat: '#f0d88c', coin: '#c09838', rope: '#c82c30', mouth: '#9c2830', strap: '#5c3424' },
  shapes: {
    phone: { map: cubs(cubsHold.phone), of: (name) => /Cubinfluencer|GenZ/.test(name) },
    camera: { map: cubs(cubsHold.camera), of: (name) => /Photogenic|Cubcamera/.test(name), step: 0.4 },
    bottle: { map: cubs(cubsHold.bottle), of: (name) => /Baby|Milky/.test(name) },
    lucky: { map: luckyCub, of: (name) => /Lucky/.test(name) },
  },
});

// --- Jelly Key: Zen Pond -----------------------------------------------------------------------------------------
// The first pond: one koi hanging in clear resin over ruffled water, pale weed standing up the sides, lily pads at the edge.

const POND1_KOI = [-0.06, -0.4, 0, 0.1, -0.08, -0.24, 0, 0.14, -0.1, 0.0, 0, 0.125, -0.03, 0.26, 0, 0.07, 0.06, 0.42, 0, 0.04];
const POND1_PADS = [[-0.46, 0.5, 0.09], [-0.3, 0.6, 0.06], [-0.58, 0.22, 0.05], [0.5, 0.06, 0.05], [0.42, -0.2, 0.06], [0.2, -0.56, 0.055], [-0.5, -0.36, 0.05], [0.56, 0.38, 0.045]];

model('8fddeea0', 'Jelly Key', 'Zen Pond (2018/07/30)', 'body deep weed pad fish crown patch ink', { deep: 'body', pad: 'weed', crown: 'fish', patch: 'fish', ink: 'patch' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.07, 0.03, 1.12), 0);
  if (dist() > 0.36) return dist() - 0.14;
  if (z < 1.04) {
    // Strands of weed in uneven clumps, each with a round head, thickest towards the corner.
    const side = abs(x) > abs(y), u = side ? y : x, k = u * (side ? 5 : 7) + 0.3 * sin(z * 6 + u * 9) + 0.5 * noise(u * 3, z * 3, 1, 7) + (side ? 40 : 0), i = floor(k), c = abs(k - i - 0.5);
    const h = noise(i * 3.7, 2.2, 1, 9), top = 0.2 + 1.0 * h * smooth(3.0, 0.6, hypot(x - 1, y + 1)), low = 0.1 * noise(i * 5.1, 7, 1, 3);
    if (noise(u * 3, z * 2.4, side ? 3 : 8, 12) > 0.56) paint(-1, 1);
    if (z > low && (z < top ? c < 0.2 + 0.12 * z : hypot(c, (z - top) * 9) < 0.36)) { paint(-1, 2); if (dist() < 0.05) swell(0.02); }
    return dist();
  }
  // p and q follow the picture as it faces us.
  const p = x * 0.955 + y * 0.296, q = y * 0.955 - x * 0.296 + 0.05, t = z - 1.1, r = hypot(p, q);
  if (r < 0.95) {
    const a = noise(p * 4, q * 4, 1, 6), s = sin(r * 26 + a * 7);
    if (s > 0.35 && max(abs(x), abs(y - 0.04)) < 0.6) { paint(-1, 1); swell(-0.012); }
  }
  for (const [a, b, c] of POND1_PADS) add(egg(p - a, q - b, t, c * 1.15, c, 0.035), 3);
  const w = q > 0 ? 0.0 : 0.02, f = tube(p, q, (t - w) * 1.3, POND1_KOI);
  if (f < 0.5) {
    add(f, 4);
    add(limb(p, q, t * 1.8, 0.05, 0.4, 0.02, 0.12, 0.66, 0.03, 0.035, 0.05), 4);
    add(limb(p, q, t * 1.8, 0.05, 0.4, 0.02, 0.28, 0.5, 0.03, 0.035, 0.05), 4);
    add(limb(p, q, t * 1.8, -0.16, -0.24, 0.04, -0.29, -0.34, 0.04, 0.04, 0.055), 4);
    add(limb(p, q, t * 1.8, 0.02, -0.24, 0.04, 0.15, -0.26, 0.04, 0.04, 0.06), 4);
    if (material() === 4) {
      const e = 0.1 * (noise(p * 9, q * 9, 1, 3) - 0.5);
      paint(disc(p + 0.03, q + 0.12, 0.13, 0.09) + e, 6);
      paint(disc(p + 0.13, q - 0.12, 0.13, 0.12) + e, 6);
      paint(min(disc(p + 0.13, q + 0.02, 0.1, 0.06), disc(p + 0.02, q - 0.3, 0.1, 0.06), disc(p - 0.16, q + 0.27, 0.09, 0.06)) + e, 7);
      paint(disc(p + 0.075, q + 0.32, 0.085, 0.095), 5);
    }
  }
  return dist();
}, { name: 'Zen Pond', step: 0.7 });

// --- Dwarf Factory: The Happy Hippo -----------------------------------------------------------------------------
// A square block with a clear dome on it, as broad as the key and rounding off to a soft point. Inside lies a fat hippo asleep
// in the bend of a river, curled on its side next to a small boat, coral round it: the picture hardly rises above the dome.

const HAPPYHIPPO_BODY = [-0.14, 0.68, -0.1, 0.27, -0.26, 0.42, -0.24, 0.45, -0.28, 0.12, -0.24, 0.44, -0.08, -0.13, -0.14, 0.32, 0.16, -0.21, -0.08, 0.25];
const HAPPYHIPPO_BOAT = [0.12, 0.68, 0.42, 0.75, 0.84, 0.5, 0.76, 0.28, 0.14, 0.2];

// The square ones: a tall clear block. Seen from above, the hippo bends round from its feet at the back to its chin at the
// front, with the boat in the crook of its belly.
const HAPPYHIPPO_BEND = [0.3, 0.56, -0.08, 0.27, -0.08, 0.5, -0.12, 0.36, -0.44, 0.14, -0.1, 0.36, -0.44, -0.28, -0.08, 0.28];
const HAPPYHIPPO_RAFT = [0.1, 0.1, 0.5, 0.36, 0.88, 0.2, 0.84, -0.3, 0.5, -0.46, 0.14, -0.2];
const happyhippoBlock = (x, y, z) => {
  begin();
  const s = smax(cap(x, y, z, 0.8, 0.2, 0, 1.6), z - 1.4 - 0.09 * y, 0.14);
  add(s, 0);
  if (s > 0.2) return max(s - 0.1, -z);
  if (z < 0.9) { if (z < 0.56) paint(0.5 + 0.04 * sin(x * 9) * sin(y * 9) - z, 1); return max(dist(), -z); }
  // u and v run across the top, 1 at its edges.
  const u = x / 0.78, v = (y + 0.02) / 0.8, k = 0.78, e = rect(u, v, 0.98, 0.98, 0.2);
  paint(max(e, 1.1 - z), 1);
  const b = poly(u, v, HAPPYHIPPO_RAFT) * k;
  if (b < 0.2) {
    add(smax(b, s - 0.03, 0.04), 5);
    carve(max(smax(b + 0.08, -0.08 - s, 0.03), 0.035 - abs(u - 0.4), 0.035 - abs(u - 0.64)), 0.03, 6);
  }
  const g = 0.1 * (noise(u * 11, v * 11, s * 11, 6) - 0.4), lid = s - 0.05;
  add(smax(disc(u + 0.7, v - 0.74, 0.24, 0.2) * k - g, lid - g * 0.4, 0.05) * 0.7, 7);
  add(smax(min(disc(u - 0.36, v + 0.76, 0.28, 0.16), disc(u + 0.8, v + 0.66, 0.12, 0.16)) * k - g, lid - g * 0.4, 0.05) * 0.7, 8);
  const h = tube(u, v, s / k, HAPPYHIPPO_BEND);
  if (h < 0.5) {
    add(smax(h * k, s - 0.09, 0.1), 2);
    melt(smax(min(limb(u, v, s / k, 0.3, 0.6, 0, 0.72, 0.66, 0, 0.14, 0.12), limb(u, v, s / k, 0.2, 0.4, 0, 0.66, 0.42, 0, 0.13, 0.11)) * k, s - 0.07, 0.06), 0.03, 2);
    if (material() === 2 && dist() < 0.05) for (const [c, d, r] of [[-0.06, 0.7, 0.06], [-0.3, 0.5, 0.06], [-0.06, 0.42, 0.055], [-0.56, 0.24, 0.06], [-0.32, 0.12, 0.055], [0.16, 0.62, 0.05], [-0.6, -0.04, 0.05]]) paint(hypot(u - c, v - d) - r, 3);
    // Cheeks, snout, ears and nostrils.
    melt(smax(egg(u + 0.4, v + 0.46, s / k, 0.29, 0.26, 0.2) * k, s - 0.11, 0.07), 0.02, 2);
    melt(smax(egg(u + 0.24, v + 0.7, s / k, 0.24, 0.19, 0.18) * k, s - 0.12, 0.07), 0.02, 2);
    melt(egg(u + 0.66, v + 0.22, s / k - 0.1, 0.1, 0.09, 0.08) * k, 0.02, 2);
    add(min(egg(u + 0.52, v + 0.52, s / k - 0.15, 0.07, 0.08, 0.05), egg(u + 0.26, v + 0.42, s / k - 0.15, 0.07, 0.08, 0.05)) * k, 4);
    if (material() === 2) carve(min(ball(u + 0.28, v + 0.78, s / k - 0.16, 0.05), ball(u + 0.14, v + 0.72, s / k - 0.16, 0.05)) * k, 0.02, 6);
  }
  return max(dist(), -z);
};

model('e7186cad', 'Dwarf Factory', 'The Happy Hippo', 'body floor hippo spot eye boat hold coral reef', { floor: 'body', hold: 'boat', reef: 'coral', eye: 'spot' }, (x, y, z) => {
  begin();
  const t = max(0, z - 0.44), q = rect(x, y, 1.0, 1.0, min(0.12 + 0.42 * t, 0.62)) + 0.03 * z + 0.24 * t * t;
  const s = smax(q * 0.86, (z - 1.72 + 0.4 * (x * x + y * y)) * 0.8, 0.36);
  add(max(s, -z), 0);
  if (s > 0.25) return s - 0.12;
  if (z > 0.44) {
    paint(0.5 + 0.05 * sin(x * 9) * sin(y * 9) - z, 1);
    // Pebbles along the bank.
    if (dist() < 0.05) swell(0.05 * noise(x * 7, y * 7, z * 7, 4) * smooth(0.46, 0.54, z) * smooth(0.78, 0.62, z));
    // u and v follow the picture as it faces us; s is how far a point lies outside the dome.
    const u = 0.955 * x + 0.296 * y, v = 0.824 * y - 0.255 * x + 0.506 * (z - 0.54);
    if (0.15 * x - 0.484 * y + 0.862 * (z - 0.54) < 0.2) return dist();
    // The boat, tipped up behind the hippo.
    const b = poly(u, v, HAPPYHIPPO_BOAT);
    if (b < 0.3) {
      add(smax(b, s - 0.03, 0.05), 5);
      carve(max(smax(b + 0.09, -0.08 - s, 0.03), 0.04 - abs(u - 0.36), 0.04 - abs(u - 0.62)), 0.03, 6);
    }
    // Clumps of coral either side and in front.
    const g = 0.12 * (noise(u * 13, v * 13, s * 13, 6) - 0.4), lid = s - 0.05;
    add(smax(min(disc(u + 0.72, v - 0.1, 0.13, 0.32), disc(u - 0.8, v + 0.12, 0.13, 0.28)) - g, lid - g * 0.4, 0.05) * 0.7, 7);
    add(smax(disc(u - 0.16, v + 0.62, 0.26, 0.11) - g, lid - g * 0.4, 0.05) * 0.7, 8);
    // The hippo: rump and feet at the top, back to the left, chin on the sand.
    const h = tube(u, v, s, HAPPYHIPPO_BODY);
    if (h < 0.4) {
      add(smax(h, s - 0.1, 0.12), 2);
      melt(smax(limb(u, v, s, -0.08, 0.72, 0, -0.02, 0.9, 0, 0.14, 0.12), s - 0.08, 0.06), 0.03, 2);
      melt(smax(limb(u, v, s, 0.04, 0.52, 0, 0.18, 0.6, 0, 0.13, 0.11), s - 0.08, 0.06), 0.03, 2);
      // Folds across the belly and behind the neck.
      if (material() === 2 && dist() < 0.05) {
        const a = atan2(v - 0.24, u - 0.42), fold = abs(sin(a * 5));
        if (fold < 0.16 && v < 0.6 && hypot(u - 0.42, v - 0.24) < 0.62) swell(-0.025);
        for (const [c, d, r] of [[-0.34, 0.66, 0.05], [-0.22, 0.54, 0.05], [-0.42, 0.46, 0.05], [-0.2, 0.34, 0.06], [-0.44, 0.22, 0.05], [-0.08, 0.64, 0.045], [-0.32, 0.08, 0.05]]) paint(hypot(u - c, v - d) - r, 3);
      }
      melt(smax(egg(u - 0.22, v + 0.19, s, 0.29, 0.23, 0.2), s - 0.13, 0.08), 0.02, 2);
      melt(smax(egg(u - 0.51, v + 0.29, s, 0.19, 0.19, 0.18), s - 0.14, 0.08), 0.02, 2);
      melt(egg(u - 0.04, v - 0.06, s - 0.08, 0.09, 0.08, 0.07), 0.02, 2);
      add(min(egg(u - 0.24, v + 0.06, s - 0.12, 0.085, 0.06, 0.05), egg(u - 0.2, v + 0.27, s - 0.12, 0.085, 0.06, 0.05)), 4);
      if (material() === 2) carve(min(ball(u - 0.59, v + 0.21, s - 0.14, 0.045), ball(u - 0.61, v + 0.35, s - 0.14, 0.045)), 0.02, 6);
    }
  }
  return max(dist(), -z);
}, { step: 0.55, shapes: { square: { map: happyhippoBlock, of: (name) => name.startsWith('SA ') } } });

// --- Dwarf Factory: Viking Novelty -----------------------------------------------------------------------------
// A cast metal key, deeper than it is wide on top, with rough grain and a sign cut into it.

model('603b078a', 'Dwarf Factory', 'Viking Novelty', 'body top', { top: 'body' }, (x, y, z) => {
  const t = clamp(z / 0.94), a = abs(x) - 1 + 0.32 * t, b = abs(y - 0.05 * t) - 1 + 0.2 * t, r = 0.13;
  begin();
  const side = (hypot(max(a + r, 0), max(b + r, 0)) + min(max(a, b) + r, 0) - r) * 0.94, roof = z - 0.94 + 0.07 * (1 - min(1, (x / 0.68) ** 2)) - 0.05 * y;
  add(smax(smax(side, roof, 0.07), -z, 0.03), 0);
  if (roof > -0.045) paint(-1, 1);
  if (dist() < 0.05) swell(0.014 * noise(x * 22, y * 22, z * 22, 3));
  return dist();
}, { step: 0.75 });

// --- Dwarf Factory: The Seacrets ---------------------------------------------------------------------------------
// A mermaid curled up with a golden shell inside a glass globe, on a block of ship's fittings with an eye in the porthole.

const SEACRETS_TAIL = [0.12, 0.06, 0.12, 0.2, 0.38, -0.14, 0.14, 0.29, 0.22, -0.5, 0.12, 0.25, -0.16, -0.62, 0.06, 0.18, -0.54, -0.42, 0.1, 0.12, -0.7, -0.12, 0.1, 0.07];

model('5897386', 'Dwarf Factory', 'The Seacrets', 'body plank pipe eye weed sea tail fin skin hair shell reef glass', { plank: 'body', fin: 'tail' }, (x, y, z) => {
  const Z = z - 1.2, r = hypot(x, y - 0.04, Z), ax = abs(x);
  begin();
  // The block: planks on top, iron all round.
  add(smax(rect(x, y, 1.02 - 0.34 * z, 1.02 - 0.34 * z, 0.08) * 0.94, abs(z - 0.32) - 0.33, 0.05), 0);
  add(r - 0.9, 12);
  const far = dist();
  if (far > 0.5) return far - 0.32;
  if (z > 1.25) add(z - 0.95, 0);
  else {
    if (z > 0.6) { paint(-1, 1); if (abs(every(x, 7, 0.3)) < 0.02 && dist() < 0.05) swell(-0.03); }
    {
      // Front: a riveted porthole with an eye in it, struts, a wheel. j runs up the slope, o out of it.
      if (y < -0.5) {
        const j = 0.94 * (z - 0.36) + 0.32 * (y + 0.92), o = 0.32 * (z - 0.36) - 0.94 * (y + 0.92), h = hypot(x + 0.36, j);
        add(hypot(h - 0.29, o - 0.03) - 0.09, 1);
        if (h < 0.42 && h > 0.25 && abs(sin(atan2(j, x + 0.36) * 4)) > 0.94 && o > 0.09) swell(0.035);
        add(egg(x + 0.36, j, o - 0.0, 0.23, 0.23, 0.12), 3);
        if (material() === 3) paint(min(disc(x + 0.36 - 0.2 * j, j, 0.045, 0.13), disc(x + 0.33, j + 0.07, 0.07, 0.05)), 0);
        add(limb(x, y, z, 0.14, -0.98, 0.08, 0.14, -0.86, 0.56, 0.06, 0.07), 0);
        add(limb(x, y, z, 0.0, -0.93, 0.34, 0.5, -0.93, 0.34, 0.055), 0);
        add(box(x - 0.36, y + 0.97, z - 0.1, 0.14, 0.08, 0.09, 0.03), 0);
        add(limb(x, y, z, -0.94, -0.94, 0.0, -0.8, -0.8, 0.62, 0.12, 0.09), 0);
      }
      // The corner towards us: two bollards, and weed growing beside them.
      add(max(hypot(x - 0.72, y + 0.94) - 0.13 - 0.03 * (sin(z * 26) > 0.4 ? 1 : 0), z - 0.74, -z), 0);
      add(max(hypot(x - 0.92, y + 0.84) - 0.12, z - 0.56, -z), 0);
      if (x > 0.7) {
        const c = 0.05 * sin(y * 24) * sin(z * 22);
        add((egg(x - 0.96, y + 0.48, z - 0.34, 0.12, 0.24, 0.34) - c) * 0.8, 4);
        // Right side: pipes with collars.
        for (const [h, k] of [[0.54, 0.11], [0.26, 0.12]]) add(max(hypot(x - 1.02 + 0.24 * h, z - h) - k - (abs(every(y - 0.3, 3, 0.42)) < 0.06 ? 0.035 : 0), abs(y - 0.22) - 0.68), 2);
      }
      // Knobs down the left edge, and what stands behind the globe.
      add(min(ball(x + 0.9, y + 0.35, z - 0.68, 0.14), ball(x + 0.92, y - 0.02, z - 0.7, 0.15), ball(x - 0.86, y + 0.4, z - 0.66, 0.09)), 0);
      add(box(x - 0.86, y - 0.72, z - 0.78, 0.13, 0.16, 0.14, 0.05), 0);
    }
  }
  if (y > 0.2 && x < 0.2) {
    add(max(hypot(x + 0.66, y - 0.78) - 0.24 - 0.05 * (sin(z * 18) > 0 ? 1 : 0), z - 1.36), 0);
    add(ball(x + 0.92, y - 0.5, z - 0.98, 0.2) - 0.03 * sin(x * 22) * sin(z * 22), 0);
  }
  if (r < 1.25) {
    // u and v follow the picture as it faces us, h comes out of it.
    const u = 0.955 * x + 0.296 * y, v = 0.824 * y - 0.255 * x + 0.506 * Z, h = 0.15 * x - 0.484 * y + 0.862 * Z;
    const w = hypot(u, v);
    if (h > -0.3 && w > 1.2) add(w - 0.95, 12);
    else if (h > -0.3) {
      // The globe is cut open in front, so that the scene stands in it as in a bowl.
      carve(max(-0.16 - h, w - 0.83), 0.03, 5);
      add(hypot(w - 0.86, h - 0.02) - 0.05, 12);
      const g = 0.035 * sin(u * 38) * sin(v * 36);
      add((egg(u + 0.44, v - 0.24, h - 0.06, 0.2, 0.2, 0.2) - g) * 0.8, 11);
      add((egg(u - 0.62, v - 0.24, h - 0.06, 0.17, 0.24, 0.2) - g) * 0.8, 11);
      // The fin sweeps up behind her on the left.
      add(tube(u, v, (h - 0.1) * 1.4, [-0.7, -0.12, 0, 0.1, -0.68, 0.2, 0, 0.13, -0.48, 0.5, 0, 0.12, -0.2, 0.66, 0, 0.07]), 7);
      const t = tube(u, v, h, SEACRETS_TAIL);
      add(t, 6);
      if (material() === 6 && t < 0.04) swell(0.022 * scales(atan2(v + 0.2, u + 0.1) * 0.7, hypot(u + 0.1, v + 0.2), 0.13, 0.1));
      add(tube(u, v, h, [-0.52, -0.3, 0.26, 0.03, -0.24, -0.18, 0.3, 0.03, 0.0, 0.0, 0.32, 0.03]), 7);
      // Torso, the arm round the shell, the head bent over it.
      add(limb(u, v, h, 0.1, 0.12, 0.2, 0.0, 0.4, 0.22, 0.15, 0.17), 8);
      add(tube(u, v, h, [-0.1, 0.44, 0.3, 0.09, 0.02, 0.14, 0.46, 0.08, 0.36, 0.1, 0.5, 0.07]), 8);
      add(egg(u - 0.2, v - 0.56, h - 0.36, 0.16, 0.17, 0.17), 8);
      add(egg(u - 0.13, v - 0.68, h - 0.32, 0.24, 0.17, 0.22) - 0.02 * sin(u * 30 + v * 14), 9);
      add(limb(u, v, h, 0.0, 0.66, 0.26, -0.14, 0.42, 0.2, 0.12, 0.05), 9);
      add(limb(u, v, h, 0.2, 0.24, 0.42, 0.4, 0.4, 0.42, 0.17, 0.09) - 0.02 * sin((u + v) * 34), 10);
      add(ball(u - 0.42, v - 0.14, h - 0.56, 0.075), 8);
    }
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { skin: '#f0b896', shell: '#d09438', glass: '#c4d4d8' } });

// --- Dwarf Factory: The Astrovert ----------------------------------------------------------------------------------
// An armoured crate with a pillow of clear resin in it, and an astronaut adrift in the resin.

model('9a199686', 'Dwarf Factory', 'The Astrovert', 'body trim strap cross badge scene', { badge: 'body', strap: 'trim' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  // The dome: a square cushion that comes to a soft point.
  const t = max(0, z - 0.6), q = rect(x, y, 0.95, 0.95, 0.24) + 0.06 * t + 0.36 * t * t;
  add(smax(q * 0.8, z - 1.84 + 0.36 * (x * x + y * y), 0.36), 5);
  if (z < 1.1) {
    add(box(x, y, z - 0.34, 1.04, 1.04, 0.34, 0.2), 0);
    // A dark rail round the dome, and iron at the foot.
    add(hypot(max(rect(x, y, 0.98, 0.98, 0.24), -0.03), z - 0.68) - 0.07, 1);
    if (material() === 0) {
      const s = ax > ay ? y : x, front = y < -0.8 && ax < ay;
      if (z < 0.1) paint(-1, 1);
      else if (front) {
        // Front: a door with a cross, then slanting straps.
        const k = x + 0.35 * (z - 0.35);
        if (k > -0.16 && k < 0.42) { paint(-1, 2); if (abs(every(k - 0.13, 3, 0.2)) < 0.035) swell(-0.05); else swell(0.03); }
        else if (abs(k + 0.22) < 0.03 || abs(x + 0.93) < 0.025) { paint(-1, 1); swell(-0.03); }
        const c = min(line(x, z, -0.68, 0.24, -0.44, 0.5, 0.055), line(x, z, -0.68, 0.5, -0.44, 0.24, 0.055));
        if (c < 0) { paint(-1, 3); swell(0.02); }
      } else if (abs(abs(s) - 0.36) < 0.07) { paint(-1, 2); swell(0.03); }
      else if (abs(s) < 0.03) { paint(-1, 1); swell(-0.03); }
    }
    // The plate on the corner.
    const k = (x - y) * 0.707, l = (x + y) * 0.707, e = smax(rect(l, z - 0.5, 0.33, 0.27, 0.08), abs(k - 1.24) - 0.09, 0.04);
    add(e, 4);
    if (e < 0.03 && k > 1.26) paint(min(max(rect(l + 0.12, z - 0.53, 0.09, 0.13, 0.04), -rect(l + 0.12, z - 0.53, 0.03, 0.07)), max(rect(l - 0.12, z - 0.53, 0.09, 0.13, 0.04), -rect(l - 0.12, z - 0.5, 0.03, 0.035))), 1);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { trim: '#33343a', scene: '#1c4a60' } });
