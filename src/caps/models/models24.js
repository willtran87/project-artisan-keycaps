// Sculpts modelled by eye from archive photos, like those in models14.js. The 200
// of this set are in models24.js to models27.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models23.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Frumpzkeys: Torags v1 ------------------------------------------------------------------------
// A pillowy key that is the helm itself: a soft roll of a brow, a slit in the shape of a T between two
// plump cheeks, and a fat tusk hanging down each of them. The helm's colour runs over the shoulders.

model('28754df2', 'Frumpzkeys', 'Torags v1', 'body face slit tusk', { face: 'body', tusk: 'face' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.03;
  begin();
  add(cap(x, y, z, 0.82, 0.4, -0.04, 1.08), 0);
  if (z > 0.4) {
    paint(0.86 + 0.1 * w - z, 1);
    // The brow bulges over the slit.
    melt(box(x, w - 0.5, z - 0.93, 0.6, 0.25, 0.15, 0.14), 0.12, 1);
    raise(rect(ax - 0.34, w + 0.2, 0.28, 0.4, 0.18), 0.035, 1, 0.1);
    sink(min(rect(x, w - 0.18, 0.56, 0.058, 0.03), rect(x, w + 0.28, 0.06, 0.48, 0.04)), 0.09, 2, 0.015);
    add(limb(ax, w, z, 0.48, -0.42, 1.02, 0.46, 0.0, 1.11, 0.18, 0.075), 3);
  }
  return dist();
}, { step: 0.7, defaults: { slit: '#17151a' } });

// --- Gothcaps: Sunken Brimcap ---------------------------------------------------------------------
// The brimstone sign cast on a plate of its own and drowned in clear resin, so that the thick front edge shows its loops twice.

const sunkenLoop = [0, -0.33, 0.18, -0.18, 0.35, -0.12, 0.5, -0.18, 0.56, -0.33, 0.5, -0.48, 0.35, -0.54, 0.18, -0.48, 0, -0.33];

model('8bbd6755', 'Gothcaps', 'Sunken Brimcap', 'body plate seal', { plate: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.02, 1.12), 0);
  if (z > 0.5) {
    const w = y - 0.03, ax = abs(x);
    paint(max(rect(x, w, 0.64, 0.64, 0.1), 0.98 - z), 1);
    // The plate seen through the walls.
    paint(max((abs(y) > ax ? ax : abs(w)) - 0.64, 0.66 - z, z - 0.96), 1);
    if (y < -0.6) paint(max(abs(disc(ax - 0.35, z - 0.98, 0.26, 0.2)) - 0.035, 0.76 - z, z - 0.94), 2);
    if (z > 0.98) {
      const flare = (u, l) => 0.05 + 0.05 * max(0, (abs(u) - l + 0.12) / 0.12) ** 2;
      let loop = 9;
      for (let i = 2; i < sunkenLoop.length; i += 2) loop = min(loop, line(ax, w, sunkenLoop[i - 2], sunkenLoop[i - 1], sunkenLoop[i], sunkenLoop[i + 1], 0.058));
      const bar = (b, l) => max(abs(w - b) - flare(x, l), ax - l);
      const post = max(ax - (w > 0.46 ? flare(w, 0.6) : 0.05), abs(w - 0.14) - 0.46);
      raise(min(loop, bar(0.36, 0.26), bar(0.1, 0.4), post), 0.025, 2, 0.01);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Hunger Work Studio: Topre FNs ----------------------------------------------------------------
// A plain key for Topre boards: a soft, pillowy blank, its walls a little hollow and the trough across its top hardly there.

const topreFnBody = (x, y, z, m) => {
  const q = clamp(z / 1.12), t = q + 0.34 * q * (1 - q), r = 0.17 + 0.05 * q;
  const w = y - 0.05 * t, a = abs(x) - 1 + 0.34 * t + r, b = abs(w) - 1 + 0.33 * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.9;
  add(smax(smax(side, (z - 1.1 - 0.08 * w + 0.02 * (1 - min(1, (x / 0.62) ** 2))) * 0.96, 0.17), -z, 0.04), m);
};

model('a8c82f0', 'Hunger Work Studio', 'Topre FNs', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  topreFnBody(x, y, z, 0);
  paint(max(rect(x, y - 0.05, 0.63, 0.64, 0.14), 0.9 - z), 1);
  return dist();
}, { step: 0.75 });

// --- Lo-Ki Caps: Potion V2 ------------------------------------------------------------------------
// A squat glass jar lying on its back, its thick round lid turned away from the typist and something brewing inside.

model('6ce78932', 'Lo-Ki Caps', 'Potion V2', 'body lid brew', { lid: 'body', brew: 'body' }, (x, y, z) => {
  begin();
  const g = 1 - 0.05 * (y + 1);
  add(smax(rect(x, z, 0.98 * g, 1.12 + 0.03 * y, 0.62) * 0.96, abs(y + 0.2) - 0.8, 0.32), 0);
  // What is in the jar: seen through the top and over the front edge, and through both walls, with clear glass round it.
  const p = abs(y + 0.16);
  if (z > 0.2 && dist() < 0.05) paint(min(max(rect(x, y + 0.36, 0.7, 0.8, 0.24), 0.7 - z), max(rect(x, z - 0.8, 0.7, 0.44, 0.24), y + 0.7), max(rect(p, z - 0.62, 0.58, 0.32, 0.18), 0.84 - abs(x))), 2);
  melt(max(rect(x, z, 0.8, 0.98, 0.6), abs(y - 0.6) - 0.2), 0.06, 0);
  add(smax(rect(x, z, 0.95, 1.22, 0.72), abs(y - 0.85) - 0.15, 0.11), 1);
  return max(dist(), -z);
}, { step: 0.75 });

// --- Frumpzkeys: Leafkey v1 -----------------------------------------------------------------------
// A crisp Cherry blank in clear resin. A colored block with a hemp leaf on it is cast into its upper half.

const leafkeyLeaflet = [[0, 0.66, 0.078], [0.38, 0.5, 0.074], [0.54, 0.14, 0.068], [0.27, -0.13, 0.042]];
const leafkeyLeaf = (ax, w) => {
  let d = line(ax, w, 0, 0, 0, -0.2, 0.022);
  for (const [a, b, r] of leafkeyLeaflet) {
    const l = a * a + b * b, t = clamp((ax * a + w * b) / l);
    d = min(d, hypot(ax - a * t, w - b * t) - r * (t < 0.5 ? 0.1 + 1.8 * t : 2 * (1 - t)));
  }
  return d;
};

model('bfed23bf', 'Frumpzkeys', 'Leafkey v1', 'body block leaf', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.03, 0.06, 1.0), 0);
  if (z > 0.4) {
    const w = y - 0.02, ax = abs(x);
    paint(max(rect(x, w + 0.03, 0.64, 0.6, 0.08), 0.88 - z), 1);
    // The block shows through the walls, its lower edge bent by the resin.
    const u = abs(y) > ax ? ax : abs(w);
    paint(max(u - 0.66, 0.6 + 0.07 * u * u - z, z - 0.93), 1);
    if (z > 0.85) paint(leafkeyLeaf(ax, w + 0.18), 2);
  }
  return dist();
}, { step: 0.75 });

// --- Latrialum: Cosmic(Two-Toned Glitter) -----------------------------------------------------------
// A smooth, rounded blank with a round-cornered window that takes up its top. Clouds of glitter hang in the dark behind it.

model('e6a0cb71', 'Latrialum', 'Cosmic(Two-Toned Glitter)', 'body glass', { glass: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0.05, 1.06), 0);
  if (z > 0.8) {
    const w = rect(x, y - 0.03, 0.62, 0.63, 0.13);
    paint(w, 1);
    if (abs(w) < 0.05) swell(-0.02 * clamp(1 - abs(w) / 0.03));
  }
  return dist();
}, { step: 0.85 });

// --- Tokkipee: 3-Star Blanks (MX) -------------------------------------------------------------------
// A silky blank in layers, with three puffy little stars huddled in the corner of its top.

const threeStarPoint = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((i) => { const a = PI / 2 + (i * PI) / 5, r = i & 1 ? 0.09 : 0.175; return [r * cos(a), r * sin(a)]; });
const threeStarAt = [[-0.43, 0.42], [-0.02, 0.46], [-0.21, 0.08]];

model('b5cd5d37', 'Tokkipee', '3-Star Blanks (MX)', 'body band top star', { band: 'body', top: 'band' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.69, 0.07, 0.02, 1.08), 0);
  paint(0.58 - z, 1);
  paint(0.72 - z, 2);
  if (z > 0.9) {
    const w = y - 0.03;
    swell(-0.018 * smooth(0.02, -0.03, rect(x, w, 0.6, 0.61, 0.12)));
    for (const [a, b] of threeStarAt) raise(poly(x - a, w - b, threeStarPoint) - 0.02, 0.045, 3, 0.05);
  }
  return dist();
}, { step: 0.7 });

// --- Frumpzkeys: Guthans v1 -------------------------------------------------------------------------
// A pillowy key with one long slit for the eyes under a soft roll of a forehead, and a straight cone of a horn at
// each back corner. The helm's colour hangs down below the slit like a bib.

model('365f2c38', 'Frumpzkeys', 'Guthans v1', 'body face slit horn', { face: 'body', horn: 'face' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.03;
  begin();
  add(cap(x, y, z, 0.8, 0.4, -0.04, 1.08), 0);
  if (z > 0.4) {
    // Forehead: a roll of resin behind the slit.
    melt(box(x, w - 0.56, z - 0.95, 0.56, 0.2, 0.13, 0.12), 0.12, 0);
    paint(disc(x, (y < 0 ? w - 0.7 * max(0, 1.06 - z) : w) - 0.28, 0.86, 1.16), 1);
    sink(rect(x, w - 0.27, 0.5, 0.062, 0.05), 0.1, 2, 0.015);
    add(limb(ax, y, z, 0.67, 0.44, 0.88, 0.89, 0.58, 1.46, 0.21, 0.02), 3);
  }
  return dist();
}, { step: 0.7, defaults: { slit: '#17151a' } });

// --- Black Mage Caps: Mage Hat: Retired --------------------------------------------------------------
// The first mage's hat: a plump cone with its tip curled over, and the brim a loose crescent under it, on a plain tall key.

const mageRetiredCone = [-0.27, -0.09, -0.22, 0.14, -0.2, 0.36, -0.13, 0.5, -0.02, 0.55, 0.08, 0.46, 0.13, 0.35, 0.21, 0.29, 0.31, 0.34, 0.34, 0.42, 0.37, 0.28, 0.3, 0.19, 0.17, 0.18, 0.2, 0.06, 0.3, -0.06, 0.16, -0.12, 0, -0.14, -0.14, -0.13];

model('8f88501d', 'Black Mage Caps', 'Mage Hat - Retired', 'body hat', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.63, 0.06, 0.04, 1.14), 0);
  if (z > 0.95) {
    const p = x - 0.02, w = y - 0.02;
    const brim = max(abs(hypot(p, w - 0.62) - 0.87) - 0.085 + 0.05 * (p / 0.48) ** 2, abs(p) - 0.48);
    raise(min(poly(p, w, mageRetiredCone), brim), 0.08, 1, 0.05);
  }
  return dist();
}, { name: 'Mage Hat: Retired', step: 0.7 });

// --- Frumpzkeys: Cherry Blank v1 ---------------------------------------------------------------------
// A low, crisp Cherry blank poured in layers.

model('b965b76f', 'Frumpzkeys', 'Cherry Blank v1', 'body mid top', { mid: 'body', top: 'mid' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.69, 0.05, 0.08, 1.0), 0);
  paint(0.36 - z, 1);
  paint(0.6 - z, 2);
  return dist();
}, { step: 0.75 });

// --- Jelly Key: Jelly Eden -----------------------------------------------------------------------------
// A block of clear resin with inks let loose in it: a flower opening under the top and long roots of color running down the walls.

model('1fbaf598', 'Jelly Key', 'Jelly Eden (2018/06/19)', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.04, 0.03, 1.1), 0);
  return dist();
}, { name: 'Jelly Eden', step: 0.8 });

// --- Symbio Keys: Hel ------------------------------------------------------------------------------------
// The ruler of the underworld: a young face, half of it gone under a smooth glass scar, in a storm of hair
// with a garland on top and a scarf with a skull on it below.

const helhair = [
  [0.16, 0.74, 0.16, 0.14, 0.52, 0.66, 0.2, 0.17, 0.82, 0.34, 0.16, 0.17, 0.9, -0.1, 0.12, 0.16, 0.84, -0.46, 0.12, 0.16, 0.66, -0.76, 0.1, 0.14],
  [0.08, 0.7, 0.3, 0.09, 0.4, 0.6, 0.36, 0.13, 0.64, 0.3, 0.34, 0.15, 0.72, -0.06, 0.3, 0.16, 0.66, -0.4, 0.28, 0.16, 0.46, -0.72, 0.22, 0.14],
];
const hellock = [
  [-0.02, 0.72, 0.3, 0.1, -0.42, 0.6, 0.34, 0.13, -0.7, 0.28, 0.28, 0.13, -0.8, -0.08, 0.24, 0.13, -0.74, -0.42, 0.22, 0.12],
  [-0.2, 0.76, 0.14, 0.12, -0.6, 0.64, 0.14, 0.15, -0.88, 0.24, 0.1, 0.14, -0.92, -0.16, 0.06, 0.13, -0.84, -0.5, 0.06, 0.13],
];
const helcurl = [[0.7, -0.34, 0.36, 0.05, 0.6, -0.6, 0.38, 0.085, 0.42, -0.84, 0.32, 0.07, 0.3, -0.86, 0.32, 0.02], [0.88, -0.36, 0.2, 0.06, 0.82, -0.66, 0.26, 0.09, 0.62, -0.92, 0.22, 0.07, 0.5, -0.98, 0.2, 0.02]];
const helscar = [-0.12, 0.62, -0.08, 0.36, 0.0, 0.08, 0.19, -0.16, 0.46, -0.33, 0.68, -0.3, 0.74, 0.1, 0.54, 0.56, 0.2, 0.72];

model('47459e18', 'Symbio Keys', 'Hel', 'body lock face lid eye pupil brow lip scar crown rose jewel scarf', { lock: 'body', lid: 'face', brow: 'body', rose: 'crown', jewel: 'crown', scarf: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, side = x < 0.02 ? 1 : 0;
  begin();
  add(wedge(x, y, z, 0.86, 0.44, 1.34, 0.12, 0.2), side);
  if (dist() > 0.8) return dist() - 0.6; // nothing stands out further than that
  if (n > -0.5) for (const p of side ? hellock : helhair) melt(tube(x, v, n, p), 0.03, side);
  // Thick locks that follow the outline of the face, and hang down the walls.
  if (dist() < 0.09) {
    const p = (x - 0.05) / 0.66, q = (v + 0.1) / 0.8, A = atan2(p, q);
    const u = n > 0 ? hypot(p, q) * 21 + 1.1 * sin(A * 5) : (abs(y) > ax ? x : y) * 15 + 1.2 * sin(z * 6 + x * 2);
    const w = n > 0 ? A * 2.6 : z * 2.4;
    swell((0.034 * sin(u + 3 * noise(u * 0.12, w, 3, 6)) + 0.07 * (noise(u * 0.4, w, 1, 4) - 0.5)) * smooth(0, 0.3, z));
  }
  if (n > 0) {
    // Scarf across the neck.
    add(tube(x, v, n, [-0.84, -0.42, 0.14, 0.13, -0.64, -0.76, 0.2, 0.19, -0.1, -1.0, 0.24, 0.17, 0.36, -0.96, 0.2, 0.13]), 12);
    if (material() === 12 && dist() < 0.05) swell(0.02 * sin(x * 26 + v * 20));
    // Face, wide at the cheeks, down to a small chin.
    melt(egg(x + 0.06, v - 0.0, n - 0.1, 0.62, 0.68, 0.36), 0.02, 2);
    melt(egg(x + 0.07, v + 0.5, n - 0.13, 0.38, 0.42, 0.32), 0.16, 2);
    if (v < 0.6 && v > -0.95 && ax < 0.8) {
      carve(egg(x + 0.35, v - 0.05, n - 0.55, 0.21, 0.14, 0.13), 0.08, 3);
      add(egg(x + 0.35, v - 0.04, n - 0.36, 0.165, 0.11, 0.09), 4);
      if (material() === 4) paint(disc(x + 0.33, v - 0.04, 0.072), 5);
      melt(limb(x, v, n, -0.52, 0.24, 0.35, -0.37, 0.3, 0.41, 0.028, 0.042), 0.02, 6);
      melt(limb(x, v, n, -0.37, 0.3, 0.41, -0.2, 0.25, 0.44, 0.042, 0.03), 0.02, 6);
      melt(limb(x, v, n, -0.05, 0.0, 0.42, -0.04, -0.28, 0.51, 0.02, 0.065), 0.1, 2);
      melt(egg(abs(x + 0.04) - 0.06, v + 0.31, n - 0.45, 0.05, 0.04, 0.05), 0.03, 2);
      melt(limb(x, v, n, -0.17, -0.55, 0.42, -0.04, -0.51, 0.47, 0.025, 0.036), 0.02, 7);
      melt(limb(x, v, n, -0.04, -0.51, 0.47, 0.09, -0.55, 0.42, 0.036, 0.025), 0.02, 7);
      melt(limb(x, v, n, -0.1, -0.595, 0.44, 0.02, -0.595, 0.44, 0.042), 0.02, 7);
    }
    // The scar: glass laid over the right half of the face.
    add(smax(egg(x - 0.19, v - 0.16, n - 0.1, 0.6, 0.66, 0.43), poly(x, v, helscar), 0.05), 8);
    if (x > 0.3) {
      add(tube(x, v, n, helhair[1]) - 0.018 * sin(v * 17 + (x - 0.7) * 30), 0);
      if (v < 0) for (const p of helcurl) add(tube(x, v, n, p), 0);
    }
  }
  if (v > 0.4) {
    // Garland: two scrolls that meet over a jewel, and a rose at either end.
    add(ring(ax - 0.12, v - 0.88, n - 0.3, 0.08, 0.045), 9);
    add(tube(ax, v, n, [0.16, 0.97, 0.28, 0.05, 0.34, 0.96, 0.28, 0.075, 0.52, 0.88, 0.26, 0.07, 0.66, 0.84, 0.22, 0.06]), 9);
    add(tube(ax, v, n, [0.24, 0.84, 0.32, 0.03, 0.36, 0.82, 0.33, 0.055, 0.5, 0.76, 0.3, 0.03]), 9);
    const R = hypot(ax - 0.74, v - 0.74), A = atan2(v - 0.74, ax - 0.74);
    if (R < 0.4) add(egg(ax - 0.74, v - 0.74, n - 0.24, 0.19, 0.19, 0.17) - 0.022 * sin(A * 5 + R * 34), 10);
    add(egg(x - 0.02, v - 0.7, n - 0.44, 0.085, 0.13, 0.07), 11);
  }
  if (n > 0 && v < -0.4 && x < -0.2) {
    // A small skull pinned to the scarf.
    add(egg(x + 0.66, v + 0.76, n - 0.37, 0.18, 0.18, 0.12), 10);
    if (material() === 10) paint(min(disc(abs(x + 0.66) - 0.07, v + 0.74, 0.048), disc(x + 0.66, v + 0.85, 0.022)), 5);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#f0eeea', pupil: '#1c1a1e' } });

// --- Symbio Keys: Mir (Grieving) --------------------------------------------------------------------------
// A shaggy beast with an underbite. A mop of hair hangs over one eye, a gear-wheel monocle is bolted over the other.

const mirmop = [[-0.84, 0.5, 0.36, 0.12], [-0.86, 0.24, 0.3, 0.12], [-0.72, 0.0, 0.36, 0.12], [-0.52, -0.16, 0.42, 0.12], [-0.3, -0.06, 0.46, 0.11], [-0.12, 0.16, 0.44, 0.1]];
const mirteeth = [[-0.4, 0.24, 0.085], [-0.2, 0.2, 0.08], [-0.02, 0.13, 0.06], [0.14, 0.12, 0.055], [0.3, 0.15, 0.055], [0.46, 0.13, 0.05]];
const mirgear = [0.5, -0.25, -0.85, -1.45, -2.05, -2.7];

model('3ec1c53f', 'Symbio Keys', 'Mir (Grieving)', 'body beard mop snout tooth disc gear ring lens small horn', { beard: 'body', mop: 'beard', gear: 'ring', small: 'lens' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 1.22, 0.1, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.6; // nothing stands out further than that
  // Fur in short clumps, combed downwards.
  if (dist() < 0.1) { const u = n > 0.02 || abs(y) > ax ? x : y, w = n > 0.02 ? v : z; swell(0.085 * (scales(u + 0.12 * noise(u * 4, w * 4, 1, 3), w + 0.1 * noise(u * 5, w * 2, 2, 3), 0.27, 0.27) - 0.4) * smooth(-0.1, 0.15, z)); }
  if (n > -0.3) {
    // Jaw: a thick roll of pale fur from cheek to cheek.
    melt(tube(x, v, n, [-0.84, 0.16, 0.06, 0.16, -0.72, -0.3, 0.14, 0.22, -0.34, -0.6, 0.22, 0.25, 0.15, -0.64, 0.24, 0.25, 0.6, -0.46, 0.18, 0.23, 0.84, -0.04, 0.06, 0.16]), 0.05, 1);
    if (material() === 1 && dist() < 0.1) { const A = atan2(x, 0.8 - v), R = hypot(x, v - 0.8); swell(0.085 * (scales(A * 1.3 + 0.1 * noise(A * 6, R * 4, 1, 5), 0.08 * noise(A * 7, R, 2, 5) - R, 0.23, 0.24) - 0.4)); }
  }
  if (n > 0) {
    add(egg(x + 0.02, v + 0.02, n - 0.12, 0.66, 0.4, 0.34), 3);
    carve(egg(abs(x + 0.04) - 0.09, v + 0.08, n - 0.46, 0.05, 0.04, 0.07), 0.02, 3);
    melt(tube(x, v, n, [-0.6, -0.26, 0.32, 0.05, -0.3, -0.38, 0.44, 0.055, 0.1, -0.4, 0.46, 0.055, 0.56, -0.32, 0.36, 0.05]), 0.03, 3);
    if (v < 0.2 && v > -0.7) for (const [a, h, r] of mirteeth) { const b = -0.36 + 0.24 * a * a, c = 0.5 - 0.42 * a * a; add(limb(x, v, n, a, b, c, a * 0.96, b + h, c + 0.03, r, 0.015), 4); }
    // The mop, combed from the crown down over the left eye.
    if (x < 0.5 && v > -0.5) for (const [a, b, c, r] of mirmop) { const d = tube(x, v, n, [0.08, 0.84, 0.28, 0.1, (a + 0.08) * 0.55, (b + 0.95) * 0.52, c + 0.1, r, a * 0.86, b * 0.86 + 0.08, c + 0.04, r * 0.9, a, b, c - 0.04, 0.02]); add(d, 2); }
    // Monocle: a wide disc, a toothed wheel on it, a ring, and the lens.
    const p = x - 0.42, q = v - 0.34, R = hypot(p, q);
    if (R < 0.75) {
      add(slab(R - 0.5, n, 0.08, 0.5, 0.05), 5);
      let gear = R - 0.31;
      for (const a of mirgear) gear = min(gear, line(p, q, 0.28 * cos(a), 0.28 * sin(a), 0.4 * cos(a), 0.4 * sin(a), 0.04));
      add(slab(gear, n, 0.4, 0.57, 0.03), 6);
      add(ring(p, q, n - 0.6, 0.22, 0.07), 7);
      add(egg(p, q, n - 0.56, 0.175, 0.175, 0.13), 8);
    }
  }
  if (v > 0.3) {
    add(ring(x - 0.76, v - 0.82, n - 0.44, 0.12, 0.065), 7);
    add(egg(x - 0.76, v - 0.82, n - 0.42, 0.11, 0.11, 0.08), 9);
    melt(tube(x, v, n, [-0.44, 0.84, 0.06, 0.17, -0.1, 0.9, 0.12, 0.17, 0.3, 0.88, 0.08, 0.16]), 0.05, 2);
    if (material() === 2 && dist() < 0.06 && n < 0.3) swell(0.05 * (noise(x * 9, v * 5, n * 5, 8) - 0.4));
    add(tube(x, v, n, [-0.7, 0.72, 0.18, 0.18, -0.81, 0.88, 0.3, 0.14, -0.82, 1.04, 0.44, 0.085, -0.72, 1.18, 0.54, 0.02]), 10);
  }
  return dist();
}, { step: 0.55 });

// --- Phage Caps: Cycle --------------------------------------------------------------------------
// A tall blank with a scythe of bone lying on top: the blade along the back edge, the handle bent down the right side.

// A plain blank. tx, ty: half-widths of the top. h: height of the middle. tip: how much the back edge stands higher.
// lean: how far back the top sits. bow: how much the walls bulge. dish and bowl: the scoop. dent: anything else cut out of the top.
const cycleBlank = (x, y, z, tx, ty, h, tip, lean, bow, corner, edge, dish, bowl, dent = 0) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.08 + (corner - 0.08) * q;
  const w = y - lean * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93;
  const u = x / tx, v = w / ty, roof = z - h - tip * w + dish * (1 - min(1, u * u + bowl * v * v)) + dent;
  return smax(smax(side, roof * 0.97, edge), -z, 0.04);
};

const cycleBlade = [-0.63, 0.26, 1.15, 0.03, -0.52, 0.45, 1.17, 0.075, -0.3, 0.6, 1.18, 0.115, 0.0, 0.68, 1.19, 0.13, 0.36, 0.66, 1.2, 0.12];
const cycleHandle = [0.48, 0.62, 1.2, 0.13, 0.35, 0.36, 1.17, 0.105, 0.26, 0.12, 1.14, 0.1, 0.23, -0.12, 1.11, 0.1, 0.27, -0.35, 1.09, 0.105, 0.38, -0.55, 1.07, 0.115];

model('be7841c3', 'Phage Caps', 'Cycle', 'body blade handle', { blade: 'body', handle: 'blade' }, (x, y, z) => {
  begin();
  add(cycleBlank(x, y, z, 0.68, 0.7, 1.1, 0.1, 0.07, 0.06, 0.16, 0.08, 0.05, 0), 0);
  if (z > 0.85) {
    add(tube(x, y, z, cycleHandle), 2);
    add(tube(x, y, z, cycleBlade), 1);
    // The joint: two knuckles that stick out over the back corner.
    melt(ball(x - 0.5, y - 0.7, z - 1.2, 0.13), 0.05, 1);
    melt(ball(x - 0.62, y - 0.56, z - 1.18, 0.12), 0.05, 1);
  }
  return dist();
}, { step: 0.7 });

// --- rtg_caps_: Fuji ----------------------------------------------------------------------------
// A soft round dome of a block under a coat that hangs down in points, with a tiny pleased face high on the front.

model('94d363f6', 'rtg_caps_', 'Fuji', 'body skirt eye mouth', { skirt: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  add(cap(x * 1.01, y * 1.01, z, 0.76, 0.2, 0, 0.9), 1);
  // The coat: two points on every side, a notch between them and one at each corner.
  const u = ax > ay ? y : x, e = 0.42 + 0.22 * cos((u / 0.42) * PI);
  add(smax(cap(x, y, z, 0.76, 0.44, -0.06, 1.14) - 0.06, e - z, 0.07), 0);
  if (y < -0.3 && z > 0.4) {
    add(ball(ax - 0.42, y + 0.7, z - 0.92, 0.12), 2);
    const w = z - 0.92 + 0.5 * (y + 0.75);
    raise(max(disc(x, w - 0.02, 0.135, 0.15), w - 0.03 - 0.4 * ax), 0.045, 3, 0.02);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b191c', mouth: '#1b191c' } });

// --- Klaykaps: Pudding --------------------------------------------------------------------------
// A custard turned out on a plate, with a thick glossy sauce running over the edges and longest at the corners.

model('e98a68b6', 'Klaykaps', 'Pudding', 'body sauce', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.16, 0, 0.9), 0);
  if (z > 0.3) {
    const a = atan2(y, x), e = 0.9 - 0.27 * abs(cos(4 * a + 0.2 * sin(a * 3))) ** 0.7 + 0.07 * cos(4 * a) + 0.035 * sin(3 * a + 1);
    const t = min(1, z / 1.1), k = 1.07 - 0.33 * t, r = 0.42 * k, p = abs(x) - k + r, q = abs(y - 0.03) - k + r;
    const side = (hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.93, roof = egg(x, y - 0.03, z - 0.2, 1.9, 1.9, 0.94);
    add(smax(smax(side, roof, 0.24), e - z, 0.1), 1);
  }
  return dist();
}, { step: 0.7, defaults: { sauce: '#8c2a1c' } });

// --- CYSM: Lickiton -----------------------------------------------------------------------------
// A soft pyramid of a key with hollow flanks and a small face looking straight up: little brows, beads of eyes, a
// half moon of a mouth with two teeth, and a short round tongue hanging out.

model('f69ef100', 'CYSM', 'Lickiton', 'body brow eye mouth tongue', { brow: 'body', eye: 'body', mouth: 'body', tongue: 'body' }, (x, y, z) => {
  const ax = abs(x), q = clamp(z / 1.04), t = 1 - 0.5 * q + 0.15 * q * q, r = 0.12 + 0.2 * q;
  begin();
  {
    const a = ax - t + r, b = abs(y) - t + r;
    const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94;
    add(smax(smax(side, z - 1.08 + 0.05 * (x * x + y * y), 0.4), -z, 0.04), 0);
  }
  if (z > 0.5) {
    // Mouth: a half moon, flat side down.
    sink(max(disc(x, y + 0.61, 0.48, 0.4), -0.61 - y), 0.2, 3, 0.03);
    // Brows arched like lids, round eyes under them.
    raise(max(disc(ax - 0.51, y - 0.3, 0.17, 0.13), 0.3 - y), 0.06, 1, 0.05);
    raise(disc(ax - 0.51, y, 0.105, 0.115), 0.08, 2, 0.06);
    // Tongue, bent over the lower lip.
    const bend = z - 1.0 + 1.1 * max(0, -0.62 - y) * max(0, -0.62 - y) + 0.35 * max(0, y + 0.48);
    add(smax(rect(x, y + 0.6, 0.225, 0.31, 0.2), abs(bend) - 0.12, 0.1) * 0.9, 4);
    // Two small teeth.
    add(egg(ax - 0.12, y + 0.26, z - 0.95, 0.1, 0.075, 0.08), 0);
  }
  return dist();
}, { step: 0.68 });

// --- Fraktal Kaps: Roz (SA) ---------------------------------------------------------------------
// A bug-eyed alien head cast in a tall clear key. It takes up the whole top: bulging eyes near the back, folded cheeks, a
// long snout, and a jaw that runs over the front edge and down the wall. The sides show it a second time.

const rozHead = [0, 0.68, 0.4, 0.67, 0.61, 0.54, 0.66, 0.24, 0.62, 0.03, 0.55, -0.18, 0.5, -0.4, 0.44, -0.74, 0, -0.76];

model('72e45fd0', 'Fraktal Kaps', 'Roz (SA)', 'body head eye pit hollow', { pit: 'head', hollow: 'body' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.03, top = 1.4 + 0.16 * w, t = z - top - 0.13;
  begin();
  add(cycleBlank(x, y, z, 0.71, 0.75, 1.4, 0.16, 0.03, 0.3, 0.2, 0.1, 0, 0), 0);
  // The walls: the head seen from the side, eye and all.
  if (ax > abs(w) && z < 1.32) { paint(rect(y - 0.02, z - 0.94, 0.62, 0.38, 0.24), 1); paint(disc(y - 0.32, z - 1.1, 0.17, 0.13), 2); }
  else if (y > 0.5) paint(rect(x, z - 0.94, 0.6, 0.38, 0.26), 1);
  paint(max(rect(x, w, 0.62, 0.66, 0.17), top - 0.1 - z), 4);
  if (z > 0.5) {
    raise(min(poly(ax, w, rozHead), max(rect(x, z - 1.1, 0.45, 0.46, 0.24), w + 0.5)), 0.1, 1, 0.12);
    if (z > 1.0) {
      // Brow, bulging eyes, folds under them, a long flat snout.
      const p = (ax - 0.34) * 0.95 + (w - 0.3) * 0.3, q = (w - 0.3) * 0.95 - (ax - 0.34) * 0.3;
      melt(egg(x, w - 0.42, t + 0.08, 0.34, 0.22, 0.12), 0.1, 1);
      melt(limb(ax, w, t, 0.12, 0.05, 0, 0.56, 0.12, -0.05, 0.05, 0.05), 0.07, 1);
      melt(smax(rect(x, w + 0.26, 0.24 - 0.1 * w, 0.5, 0.2), abs(t) - 0.065, 0.12), 0.16, 1);
      add(egg(p, q, t + 0.03, 0.22, 0.18, 0.13), 2);
      carve(egg(ax - 0.06, w + 0.1, t - 0.09, 0.035, 0.05, 0.07), 0.01, 3);
    }
    // A small mouth just over the front edge.
    if (y < -0.4) carve(egg(x, w + 0.62, t - 0.04, 0.17, 0.05, 0.11), 0.015, 3);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1b1a1e' } });

// --- Alpha Keycaps: Matapora --------------------------------------------------------------------
// The eye of Horus drawn in thick cord on a tall blank: a brow, two lids that cross the whole top, a ring, a curled tail and a tear.

const mataporaBrow = [-0.46, 0.43, -0.32, 0.54, -0.12, 0.59, 0.1, 0.56, 0.27, 0.48, 0.38, 0.39];
const mataporaLids = [
  [-0.66, 0.17, -0.52, 0.2, -0.36, 0.3, -0.16, 0.37, 0.06, 0.33, 0.28, 0.2, 0.42, 0.14, 0.62, 0.14],
  [-0.66, 0.05, -0.54, 0.0, -0.4, -0.12, -0.22, -0.2, -0.04, -0.21, 0.16, -0.15, 0.34, -0.02, 0.62, 0.03],
  [-0.1, -0.2, -0.26, -0.33, -0.44, -0.44, -0.58, -0.45, -0.66, -0.36],
];
const mataporaTear = [0.24, -0.3, 0.38, -0.42];
const mataporaCord = (x, w, p) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, w, p[i - 2], p[i - 1], p[i], p[i + 1], 0)); return d; };

model('ab69390e', 'Alpha Keycaps', 'Matapora', 'body base lid brow iris tear', { base: 'body', brow: 'lid', iris: 'lid', tear: 'lid' }, (x, y, z) => {
  begin();
  add(cycleBlank(x, y, z, 0.72, 0.74, 1.08, 0.08, 0.06, 0.05, 0.18, 0.08, 0, 0), 0);
  paint(z - 0.56, 1);
  if (z > 0.85) {
    const w = y - 0.05, t = z - 1.1 - 0.08 * w;
    let d = 9; for (const p of mataporaLids) d = min(d, mataporaCord(x, w, p));
    add(hypot(d, t) - 0.067, 2);
    add(hypot(mataporaCord(x, w, mataporaBrow), t) - 0.067, 3);
    add(hypot(mataporaCord(x, w, mataporaTear), t) - 0.075, 5);
    const r = hypot(x + 0.06, w - 0.08);
    add(hypot(r - 0.15, t) - 0.064, 4);
    paint(max(r - 0.13, -t - 0.05), 4);
  }
  return dist();
}, { step: 0.7 });

// --- Alpha Keycaps: Tutre -----------------------------------------------------------------------
// A mummy looking out of a window in a Topre key: one bandage over the brow, two crossed over the chin, and eyes like whirlpools.

model('76fd0525', 'Alpha Keycaps', 'Tutre', 'body brow band face wrap fold eye spiral', { brow: 'body', band: 'brow', face: 'band', wrap: 'brow', fold: 'wrap' }, (x, y, z) => {
  const w = y - 0.06, t = z - 1.0 - 0.08 * w;
  begin();
  add(cycleBlank(x, y, z, 0.74, 0.78, 1.0, 0.08, 0.06, 0.06, 0.24, 0.12, 0, 0), 0);
  if (z > 0.7) {
    const e = rect(x, w, 0.6, 0.64, 0.2);
    carve(max(e, -0.17 - t), 0.03, 0);
    const f = e + 0.035, dome = 0.1 * (x * x + w * w);
    add(smax(f, t + 0.08 + dome, 0.04), 3);
    // Bandages, each lying on the one before.
    add(smax(max(f, 0.08 - w), t + 0.05 + dome, 0.03), 2);
    add(smax(max(f, 0.38 - 0.05 * x * x - w), t + 0.015 + dome, 0.03), 1);
    add(smax(max(f, w + 0.3 + 0.42 * x), t + 0.03 + dome, 0.03), 4);
    add(smax(max(f, w + 0.51 + 0.68 * x), t - 0.0 + dome, 0.03), 5);
    for (const s of [-1, 1]) {
      const p = x - 0.25 * s + 0.01, q = w - 0.08, r = hypot(p, q);
      if (r < 0.4) {
        add(smax(r - 0.225, abs(t + 0.02) - 0.05, 0.03), 6);
        const g = r / 0.114 - atan2(q, p) / (2 * PI) + 0.25;
        if (t > -0.02) paint(max(abs(g - round(g)) - 0.25, r - 0.21), 7);
      }
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#7d8290', spiral: '#1c1b20' } });

// --- FromScratch Caps: Geoheart -----------------------------------------------------------------
// A tall smooth blank with a small cut-gem heart set in the top.

const geoheartEdge = [0, 0.19, 0.13, 0.33, 0.29, 0.32, 0.4, 0.16, 0.36, -0.02, 0, -0.4];
const geoheartFacets = (() => {
  const v = [];
  for (let i = 0; i < 12; i += 2) {
    const ax = geoheartEdge[i], ay = geoheartEdge[i + 1], bx = geoheartEdge[(i + 2) % 12], by = geoheartEdge[(i + 3) % 12], l = hypot(bx - ax, by - ay);
    const nx = -(by - ay) / l, ny = (bx - ax) / l, b = i === 10 ? 0.12 : 0.06, k = (0.21 - b) / -((0.19 - ax) * nx + (0.06 - ay) * ny);
    v.push([ax, ay, nx, ny, b, k, 1 / hypot(1, k)]);
  }
  return v;
})();

model('70c8dbf', 'FromScratch Caps', 'Geoheart', 'body heart', { heart: 'body' }, (x, y, z) => {
  begin();
  add(cycleBlank(x, y, z, 0.7, 0.72, 1.12, 0.06, 0.05, 0.05, 0.2, 0.09, 0, 0), 0);
  if (z > 0.95) {
    const ax = abs(x - 0.02), w = y - 0.14, t = z - 1.12 - 0.06 * (y - 0.05);
    let d = -t - 0.1;
    for (let i = 0; i < 6; i++) { const [a, b, nx, ny, h, k, l] = geoheartFacets[i], e = (ax - a) * nx + (w - b) * ny; d = max(d, (t - h + k * e) * l); if (i < 5) d = max(d, e); }
    add(d, 1);
  }
  return dist();
}, { step: 0.7 });

// --- Q Qaps: Q-Blank ----------------------------------------------------------------------------
// A clear-topped blank with a fat question mark standing on it.

const qblankMark = [-0.29, 0.36, 0.115, -0.19, 0.5, 0.09, -0.02, 0.57, 0.09, 0.16, 0.51, 0.095, 0.24, 0.36, 0.1, 0.17, 0.22, 0.1, 0.03, 0.11, 0.09, -0.02, 0.01, 0.085];

model('b609a2da', 'Q Qaps', 'Q-Blank', 'body top mark dot', { top: 'body', dot: 'mark' }, (x, y, z) => {
  begin();
  add(cycleBlank(x, y, z, 0.74, 0.77, 1.0, 0.08, 0.06, 0.05, 0.2, 0.09, 0.03, 0), 0);
  paint(max(rect(x, y - 0.05, 0.72, 0.75, 0.2), 0.88 + 0.08 * y - z), 1);
  if (z > 0.85) {
    let d = 9;
    for (let i = 3; i < qblankMark.length; i += 3) d = min(d, line(x, y, qblankMark[i - 3], qblankMark[i - 2], qblankMark[i], qblankMark[i + 1], (qblankMark[i - 1] + qblankMark[i + 2]) / 2));
    raise(d, 0.1, 2, 0.04);
    raise(hypot(x + 0.05, y + 0.33) - 0.125, 0.1, 3, 0.04);
  }
  return dist();
}, { step: 0.7 });

// --- Resin Party: Hermes ------------------------------------------------------------------------
// A low key with a deep trough and a small feathered wing on either flank, curled up at the front like a wave.

const hermesPlate = [0.5, 0.86, 0.46, 0.66, 0.36, 0.46, 0.18, 0.26, -0.3, 0.2, -0.44, 0.4, -0.36, 0.56, -0.1, 0.72];

model('4ab10e5c', 'Resin Party', 'Hermes', 'body edge wing twin gap', { edge: 'body', wing: 'body', twin: 'wing', gap: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cycleBlank(x, y, z, 0.6, 0.7, 0.98, 0.04, 0.04, 0.02, 0.1, 0.05, 0.1, 0), 0);
  // Worn or painted edges.
  { const t = clamp(z / 0.98), a = 1 - 0.4 * t - ax, b = 1 - 0.3 * t - abs(y - 0.04 * t); if (max(a, b) < 0.075 || (min(a, b) < 0.035 && z > 0.93 + 0.04 * y - 0.1 * (1 - min(1, (x * x) / 0.36)))) paint(-1, 1); }
  if (ax > 0.5 && z > 0.05) {
    // The wing stands off the flank a little more towards the bottom, so that it faces up.
    const o = ax - 1 + 0.4 * z - 0.1 * max(0, 0.85 - z), m = x > 0 ? 2 : 3;
    // Three feathers, longest at the top, with dark gaps between them, under the leading edge.
    add(smax(poly(y, z, hermesPlate) - 0.03, abs(o) - 0.05, 0.03), 4);
    add(limb(y, z, o, 0.5, 0.69, 0.03, 0.0, 0.62, 0.05, 0.062, 0.075), m);
    add(limb(y, z, o, 0.4, 0.49, 0.03, -0.02, 0.45, 0.05, 0.062, 0.07), m);
    add(limb(y, z, o, 0.24, 0.29, 0.03, -0.04, 0.3, 0.05, 0.06, 0.06), m);
    add(tube(y, z, o, [0.6, 0.93, 0.0, 0.03, 0.38, 0.87, 0.05, 0.065, 0.08, 0.79, 0.09, 0.085, -0.2, 0.68, 0.11, 0.09, -0.42, 0.52, 0.11, 0.09, -0.47, 0.33, 0.1, 0.085, -0.34, 0.19, 0.08, 0.075, -0.18, 0.21, 0.08, 0.065, -0.14, 0.35, 0.09, 0.06, -0.25, 0.41, 0.1, 0.05]), m);
  }
  return dist();
}, { step: 0.6 });

// --- Jelly Key: The Terix -----------------------------------------------------------------------
// A crisp clear key packed with falling blocks: four-square pieces in eight colors on the top and all four sides.

const TERIX_TOP = ['cc.uu..b', 'cc..uu.b', '.g....bb', '.ggguuo.', 'pp...uoo', '.pp..u.o', '..yy...g', '.yy..ggg'];
const TERIX_FRONT = ['....c....r..', '..p.cc..rr..', '..p..c.or...', '..pp.ooo..b.', 'yy..uu..g.bb', 'yy.uu..gggb.'];
const TERIX_SIDE = ['....y...p...', '..g.yy.pp...', '.gg..y.p..c.', '.g.rrr...cc.', 'bb..r..oo.c.', 'bb..uuuuoo..'];

model('39d480cb', 'Jelly Key', 'The Terix artisan keycaps (2024/08/11)', 'body red orange yellow green cyan blue purple pink', {}, (x, y, z) => {
  begin();
  add(cycleBlank(x, y, z, 0.7, 0.74, 1.02, 0.08, 0.05, 0.03, 0.1, 0.045, 0.02, 0), 0);
  if (dist() < 0.05) {
    const w = y - 0.05, roof = z > 0.97 + 0.08 * y, front = abs(y) > abs(x), k = 0.178;
    const map = roof ? TERIX_TOP : front ? TERIX_FRONT : TERIX_SIDE;
    const p = roof ? x / k + 4 : (front ? (y < 0 ? x : -x) : x > 0 ? y : -y) / k + 6, q = roof ? 4 - w / k : (1.02 - z) / 0.17;
    const i = floor(p), j = floor(q), m = ' roygcbup'.indexOf(map[j]?.[i] ?? ' ');
    if (m > 0) { swell(0.016 * smooth(0, 0.12, min(p - i, i + 1 - p, q - j, j + 1 - q))); paint(-1, m); }
  }
  return dist();
}, { name: 'The Terix', step: 0.6, defaults: { red: '#d8283a', orange: '#f28a2c', yellow: '#f4d42c', green: '#5cd83c', cyan: '#38b8d8', blue: '#2c4cb0', purple: '#7a3cb0', pink: '#f04c98' } });

// --- Dreadkeys: The New Wormhole ----------------------------------------------------------------
// The wormhole turned inside out: a whirlpool that takes up the whole top of a tall key, one ridge winding down
// three turns into the dark and its outermost turn cut off by the four edges.

model('b8564009', 'Dreadkeys', 'The New Wormhole', 'body ridge groove pit skirt', { ridge: 'body', groove: 'body', pit: 'groove', skirt: 'body' }, (x, y, z) => {
  const w = y - 0.05, r = hypot(x, w), e = rect(x, w, 0.71, 0.74, 0.12), fade = smooth(0, -0.08, e);
  const g = r / 0.21 + atan2(w, x) / (2 * PI) + 0.35, s = abs(g - round(g)) * 2, lip = (1 - s) * (1 - s);
  begin();
  add(cycleBlank(x, y, z, 0.74, 0.77, 1.12, 0.08, 0.05, 0.05, 0.14, 0.05, 0, 0, z > 0.5 ? fade * (0.05 + 0.4 * smooth(0.66, 0.05, r) - 0.085 * lip) : 0), 0);
  paint(z - 0.92, 4);
  if (z > 0.55 && fade > 0.3 && e < 0) paint(-1, s < 0.42 ? 1 : r < 0.27 ? 3 : 2);
  return dist();
}, { step: 0.5 });

// --- Jelly Key: Coral Oases ----------------------------------------------------------------------------------------------------
// A reef on a square of rock and old planks: rows of button polyps climbing to tube sponges, and a clownfish in a tall anemone.

const OASES_BEAD = [
  // x, y, z, radius, kind: 0 left, 1 upper middle, 2 lower middle, 3 right
  [-0.12, -1.0, 0.16, 0.11, 2], [0.13, -1.02, 0.2, 0.11, 2], [-0.46, -0.98, 0.3, 0.12, 2], [-0.2, -0.96, 0.37, 0.13, 2], [0.07, -0.95, 0.4, 0.13, 2], [0.33, -0.95, 0.42, 0.12, 2],
  [-0.92, -0.8, 0.4, 0.12, 0], [-0.7, -0.84, 0.46, 0.13, 0], [-0.44, -0.8, 0.52, 0.13, 1], [-0.17, -0.78, 0.56, 0.13, 1], [0.1, -0.76, 0.58, 0.13, 2], [0.37, -0.76, 0.56, 0.12, 3], [0.6, -0.8, 0.52, 0.12, 3], [0.82, -0.78, 0.5, 0.1, 3],
  [-0.9, -0.52, 0.56, 0.13, 0], [-0.65, -0.57, 0.62, 0.13, 0], [-0.39, -0.55, 0.68, 0.13, 1], [-0.12, -0.52, 0.71, 0.13, 1], [0.6, -0.54, 0.64, 0.12, 3], [0.82, -0.5, 0.58, 0.12, 3],
  [0.44, -0.3, 0.74, 0.11, 3], [0.68, -0.28, 0.66, 0.12, 3], [0.86, -0.22, 0.58, 0.1, 3], [0.36, -0.55, 0.66, 0.11, 3],
  [-0.84, -0.26, 0.64, 0.12, 0], [-0.58, -0.32, 0.72, 0.12, 1], [-0.32, -0.3, 0.77, 0.12, 1], [-0.04, -0.27, 0.8, 0.12, 1],
];
const OASES_BUSH = [[-0.86, 0.16, 0.64, 0.17], [-0.82, 0.52, 0.68, 0.18], [-0.62, 0.82, 0.68, 0.17], [-0.24, 0.88, 0.72, 0.17], [0.1, 0.84, 0.74, 0.17]];
const OASES_BUNCH = [[0.86, 0.7, 0.76, 0.16], [0.66, 0.5, 0.82, 0.15], [0.88, 0.38, 0.66, 0.14], [0.84, 0.14, 0.62, 0.12], [0.62, 0.84, 0.72, 0.15], [0.5, 0.32, 0.8, 0.13]];
const OASES_CUP = [[0.2, 0.08, 1.14, 0.19, 9], [0.56, 0.06, 0.94, 0.16, 9], [0.36, 0.62, 1.34, 0.14, 10]];
// A little fish seen from its side, nose to the left. Clownfish have three stripes; a tang (tail given) has a dark back and a bright tail.
const oasesFish = (x, y, z, px, py, pz, turn, k, m, stripe, ink, tail) => {
  const a = (x - px) / k, b = ((y - py) * C + (z - pz) * S) / k, n = ((z - pz) * C - (y - py) * S) / k, d = hypot(a, b, n) - 0.5;
  if (d > 0.1) { add(d * k, m); return; }
  const c = cos(turn), s = sin(turn), u = a * c + b * s, w = b * c - a * s, was = dist();
  add(min(egg(u, w, n, 0.28, 0.18, 0.14), max(egg(u - 0.35, w, n, 0.13, 0.16, 0.06), 0.24 - u), egg(u - 0.02, w - 0.16, n, 0.17, 0.08, 0.05), egg(u - 0.02, w + 0.16, n, 0.11, 0.07, 0.05)) * k, m);
  if (dist() >= was || d > 0) return;
  if (tail) { if (u > 0.27) paint(-1, tail); else if (w > 0.13 || (u > 0.18 && w > -0.02) || (u > 0.02 && abs(w - 0.02) < 0.035)) paint(-1, ink); }
  else if (min(abs(u + 0.07), abs(u - 0.13)) < 0.034) paint(-1, stripe);
  else if (u > 0.42) paint(-1, ink);
  if (n > 0 && hypot(u + 0.18, w - 0.04) < 0.045) paint(-1, ink);
};

model('1e5c2369', 'Jelly Key', 'Coral Oases artisan keycaps (2022/07/29)', 'body pearl bead berry bud sponge plank bulb frond cup tube sprig fish band ink tang tail', { berry: 'bead', sponge: 'pearl', sprig: 'cup' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.86, 0.06, 0, 1.0);
  // Rock, pitted all over, highest in the middle.
  add(max(e, (z - 0.42 - 0.32 * smooth(-1, 0, y)) * 0.8), 0);
  if (dist() < 0.05) {
    if (y < -0.7 && x > 0.2 && x < 0.86) swell(-0.05 * smooth(0.55, 0.75, noise(x * 13, y * 13, z * 13, 4)));
    else if (x < -0.42 && z < 0.5) { swell(0.05 * noise(x * 10, y * 10, z * 10, 7)); paint(-1, 5); }
    else swell(0.04 * noise(x * 8, y * 8, z * 8, 7));
  }
  // Old planks down the right-hand side, a post at each end.
  const p = max(abs(x - 0.9 + 0.1 * z) - 0.13, abs(z - 0.28) - 0.24, abs(y - 0.04) - 0.92);
  add(p, 6);
  if (material() === 6 && p < 0.03) swell(-0.035 * smooth(0.5, 0.9, sin(z * 34 + 5 * noise(y * 3, z * 4, 1, 3))) - (abs(z - 0.28) < 0.02 ? 0.03 : 0));
  add(box(x - 0.9, y - 0.8, z - 0.34, 0.15, 0.13, 0.32, 0.03), 6);
  // Button polyps.
  if (y > 0.1) add(y + 0.1, 1);
  else for (let i = 0; i < OASES_BEAD.length; i++) {
    const b = OASES_BEAD[i], q = x - b[0], w = y - b[1], h = z - b[2], d = hypot(q, w, h) - b[3];
    if (d < dist()) add(max(d, 0.052 - hypot(q, w + b[3] * 0.62, h - b[3] * 0.78)), b[4] + 1);
  }
  if (y < -0.45) add(-0.2 - y, 7);
  else if (x < 0.3) {
    // The anemone: a fat stalk with a collar and a crown of tentacles.
    const q = x + 0.36, w = y - 0.34;
    if (hypot(q, w, z - 1.1) < 0.85) {
      add(egg(q, w, z - 0.7, 0.46, 0.42, 0.44), 7);
      add(ring(q, w, z - 0.92, 0.38, 0.075), 7);
      const g = w - 0.08, a = atan2(g, q), o = hypot(q, g), t = 0.5 + 0.5 * cos(a * 11 + 2.5 * noise(q * 3, g * 3, z * 2, 5));
      add((egg(q, g, z - 1.14, 0.42, 0.38, 0.52) + 0.13 * (1 - t) * smooth(0.02, 0.2, o)) * 0.75, 8);
      for (let j = 0; j < 3; j++) add(ball(q - 0.13 * cos(j * 2.1 + 0.5), g - 0.13 * sin(j * 2.1 + 0.5), z - 1.6, 0.085), 8);
    }
    // A little bushy coral at the edge.
    for (const [a, b, c, r] of OASES_BUSH) { const o = hypot(x - a, y - b, z - c); if (o - r - 0.07 < dist()) add(o - r - 0.06 * sin(x * 34) * sin(y * 34 + 1) * sin(z * 34), 11); }
  } else {
    // More polyps, in bunches, behind the planks.
    for (const [a, b, c, r] of OASES_BUNCH) { const d = hypot(x - a, y - b, z - c) - r; if (d < dist()) add(max(d, 0.07 - hypot(x - a - r * 0.2, y - b + r * 0.6, z - c - r * 0.8)), 10); }
  }
  // Tube sponges, open at the top.
  if (y > -0.45) for (const [a, b, h, r, m] of OASES_CUP) {
    const o = hypot(x - a, y - b);
    if (o > r + 0.3) continue;
    const t = r * (0.74 + 0.26 * smooth(h - 0.5, h, z)) + (m === 9 ? 0.015 * sin(atan2(y - b, x - a) * 7) : 0);
    add(max(o - t, z - h, 0.4 - z, min(r * 0.62 - o, z - h + 0.22)) * 0.8, m);
    if (m === 10) add(ring(x - a, y - b, z - h + 0.03, r * 0.85, 0.055), m);
  }
  // Clownfish at home, blue tang on its way past.
  oasesFish(x, y, z, -0.34, -0.1, 1.16, 0.6, 0.78, 12, 13, 14, 0);
  oasesFish(x, y, z, 0.12, -0.46, 0.96, -0.4, 0.86, 15, 13, 14, 16);
  return dist();
}, { name: 'Coral Oases', step: 0.65, defaults: { fish: '#ee5a1c', band: '#f6f2ec', ink: '#1a1a22', tang: '#1c78dc', tail: '#f4cc1c' } });

// --- Jelly Key: The Immense Ocean series: Coral Odyssey -----------------------------------------------------------------------
// A mound of fingered coral over a sunken bronze porthole, with a clownfish and a round, spotted creature in front of it.

const ODYSSEY_FINGER = [];
for (const [n, t] of [[1, 0], [6, 0.52], [11, 1.0], [15, 1.5]]) for (let i = 0; i < n; i++) { const a = (i / n + t * 0.3) * 2 * PI, s = sin(t), c = cos(t); ODYSSEY_FINGER.push([s * cos(a), s * sin(a), c]); }
const ODYSSEY_TUFT = [
  // x, y, z, lean x, lean y, height, radius, material
  [0.62, -0.7, 0.42, 0, 0, 0.34, 0.09, 12], [0.44, -0.78, 0.36, -0.14, -0.08, 0.28, 0.08, 12], [0.8, -0.74, 0.36, 0.1, -0.06, 0.28, 0.08, 12], [0.56, -0.86, 0.3, -0.04, -0.14, 0.26, 0.08, 12], [0.74, -0.88, 0.28, 0.06, -0.14, 0.22, 0.08, 12], [0.76, -0.56, 0.42, 0.1, 0.1, 0.3, 0.08, 12], [0.48, -0.6, 0.44, -0.12, 0.08, 0.28, 0.08, 12],
  [-0.84, -0.26, 0.5, -0.06, -0.06, 0.18, 0.12, 11], [-0.86, -0.02, 0.56, -0.08, 0, 0.18, 0.12, 11], [-0.7, 0.16, 0.66, -0.06, 0, 0.2, 0.12, 11], [-0.9, -0.5, 0.36, -0.08, -0.06, 0.16, 0.12, 11], [-0.92, -0.72, 0.24, -0.06, -0.1, 0.14, 0.12, 11],
  [0.82, 0.62, 0.6, 0.06, 0.04, 0.36, 0.09, 14], [0.66, 0.76, 0.66, 0, 0.06, 0.4, 0.09, 14], [0.9, 0.42, 0.54, 0.08, 0, 0.3, 0.09, 14], [-0.78, 0.6, 0.6, -0.08, 0.02, 0.36, 0.1, 14], [-0.6, 0.78, 0.66, -0.04, 0.06, 0.36, 0.1, 14], [-0.86, 0.4, 0.54, -0.08, 0, 0.28, 0.09, 14],
];

model('81f1fe48', 'Jelly Key', 'The Immense Ocean series – Coral Odyssey artisan keycaps (2023/05/02)', 'body coral tip ring glass needle beast spot fish band ink bead tuft moss sprig pipe', { bead: 'tuft', sprig: 'bead', moss: 'body' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.84, 0.08, 0, 1.0);
  // The reef underneath, covered in beads.
  add(max(e, (z - 0.4 - 0.34 * smooth(-0.9, 0.2, y)) * 0.8), 0);
  if (dist() < 0.06) { const k = sin(x * 21) * sin(y * 21) * sin(z * 21 + 1); swell(0.04 * k + 0.02); if (noise(x * 2.6, y * 2.6, z * 2.6, 5) > 0.55) paint(-1, 13); }
  // Pipework along the right-hand edge.
  const p = hypot((x - 0.93) * 1.0, z - 0.42) - 0.1 - (abs(every(y - 0.05, 4, 0.34)) < 0.05 ? 0.03 : 0);
  add(max(p, abs(y - 0.05) - 0.72) * 0.9, 15);
  // The mound.
  const q = x + 0.08, w = y - 0.34, h = z - 0.72, r = hypot(q, w, h);
  if (r < 0.9) {
    add(r - 0.51, 1);
    if (r > 0.2) for (let i = 0; i < ODYSSEY_FINGER.length; i++) {
      const f = ODYSSEY_FINGER[i], o = q * f[0] + w * f[1] + h * f[2]; if (o < r * 0.6) continue;
      const t = clamp(o, 0.3, 0.62), d = hypot(q - f[0] * t, w - f[1] * t, h - f[2] * t) - 0.09 - 0.022 * smooth(0.45, 0.62, t);
      if (d < dist()) add(d, o > 0.67 ? 2 : 1);
    }
  } else add(r - 0.75, 1);
  for (let i = 0; i < ODYSSEY_TUFT.length; i++) {
    const f = ODYSSEY_TUFT[i], a = x - f[0], b = y - f[1], c = z - f[2], o = hypot(a - f[3] * 0.5, b - f[4] * 0.5, c - f[5] * 0.5) - 0.3;
    if (o < dist()) { const l = limb(a, b, c, 0, 0, -0.1, f[3], f[4], f[5], f[6], f[6]); add(f[7] === 14 ? l : max(l, 0.05 - hypot(a - f[3], b - f[4] + 0.02, c - f[5] - f[6])), f[7]); }
  }
  // Porthole, tipped back against the slope: a riveted ring, dark glass and a compass needle.
  const a = x + 0.36, v = (y + 0.66) * C + (z - 0.58) * S, n = (z - 0.58) * C - (y + 0.66) * S, o = hypot(a, v);
  if (o < 0.6 && abs(n) < 0.5) {
    add(max(o - 0.36, n - 0.04, -n - 0.3), 4);
    if (material() === 4 && dist() < 0.03 && n > 0) { const s = a * 0.82 + v * 0.57, g = v * 0.82 - a * 0.57; if (abs(s) < 0.2 && abs(g) < 0.05 * (1 - s / 0.22)) { paint(-1, 5); swell(0.02); } }
    add(hypot(o - 0.34, n - 0.04) - 0.08 - 0.018 * smooth(0.4, 0.9, cos(atan2(v, a) * 12)), 3);
  }
  oasesFish(x, y, z, 0.42, -0.34, 1.0, -0.2, 0.86, 8, 9, 10, 0);
  // The creature: a round head with a skirt, two eyes and spots.
  const s = x - 0.42, g = (y - 0.12) * C + (z - 1.2) * S, k = (z - 1.2) * C - (y - 0.12) * S, d = hypot(s, g, k);
  if (d < 0.5) {
    add(egg(s, g, k, 0.28, 0.22, 0.22), 6);
    for (let i = 0; i < 3; i++) add(egg(s - 0.1 + 0.1 * i, g + 0.17, k - 0.04, 0.06, 0.1, 0.06), 6);
    if (material() === 6 && dist() < 0.04) {
      if (k > 0 && hypot(abs(s + 0.03) - 0.13, g + 0.06) < 0.048) paint(-1, 10);
      else if (g > 0.0 && hypot(every(s, 3, 0.16), every(g - 0.11, 2, 0.13)) < 0.05) paint(-1, 7);
    }
  } else add(d - 0.35, 6);
  return dist();
}, { name: 'The Immense Ocean series: Coral Odyssey', step: 0.6, defaults: { fish: '#ee4c1c', band: '#f4f0ec', ink: '#1a1a22', needle: '#e08a3c', glass: '#16307c', ring: { c: '#a8764c', metal: true }, pipe: { c: '#8c6440', metal: true } } });

// --- Jelly Key: Eden reimagined: Butterscotch Planet -------------------------------------------------------------------------
// An ordinary steep key in streaky, marbled resin. A crust of ribbed red rock lies over its top and hangs a little way down the sides;
// a small solar rover stands in the crater sunk in the middle.

model('9b497b54', 'Jelly Key', 'Eden reimagined: Butterscotch Planet (2020/10/20)', 'body streak sand cliff floor crack rover panel wheel lamp pod', { streak: 'body' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.72, 0.14, 0.03, 1.26);
  add(e, 0);
  if (e > 0.12) return e - 0.05;
  const side = abs(x) > abs(y), s = side ? y : x;
  // Streaks running down the walls.
  if (noise(s * 13 + 2 * noise(s * 2, z * 3, 1, 5), z * 1.6, x + y > 0 ? 2 : 6, 9) > 0.55) paint(-1, 1);
  if (z > 0.5) {
    // Rock, ribbed outwards from the crater.
    const X = x - 0.06, Y = y - 0.02, n = noise(x * 3, y * 3, 1, 4), o = hypot(X / 0.54, Y / 0.5) + 0.5 * (n - 0.5), rib = abs(sin(atan2(Y, X) * 6 + 7 * noise(x * 2.6, y * 2.6, z * 2.6, 8))), chip = noise(x * 8, y * 8, z * 8, 3);
    const edge = 0.82 + 0.09 * sin(s * 4.2 + (side ? 2 : 0.6)) + 0.14 * noise(s * 6, x + y > 0 ? 1 : 4, 1, 6);
    if (z > edge || e < -0.12) {
      swell(0.035 * rib - 0.05 * chip + 0.02); paint(-1, rib * 0.7 + chip < 0.62 ? 3 : 2);
      const bowl = smooth(1.12, 0.6, o);
      carve((1.24 - 0.27 * bowl + 0.12 * (rib * 0.5 + chip * 0.6) * (1 - bowl) - z) * 0.7, 0.02);
      if (o < 0.72) { paint(-1, 4); if (min(abs(noise(x * 4, y * 4, 1, 9) - 0.5), abs(noise(x * 4 + 9, y * 4, 1, 9) - 0.5)) < 0.05) paint(-1, 5); }
    }
    // Rover: six wheels, a pale chassis and two dark blue panels.
    const c = cos(0.3), k = sin(0.3), p = (x - 0.08) * c + (y - 0.06) * k, q = (y - 0.06) * c - (x - 0.08) * k, r = z - 0.94;
    if (hypot(p, q, r - 0.15) < 0.6) {
      const w = hypot(every(p, 3, 0.21), r - 0.08);
      add(hypot(max(abs(abs(q) - 0.17) - 0.03, 0), max(w - 0.07, 0)) - 0.025, 8);
      add(box(p, q, r - 0.18, 0.32, 0.14, 0.05, 0.03), 6);
      add(box(p + 0.22, q, r - 0.27, 0.09, 0.13, 0.06, 0.03), 6);
      add(box(p - 0.1, q, r - 0.28 + 0.1 * q, 0.22, 0.18, 0.025, 0.01), 7);
      if (material() === 7 && (abs(p - 0.1) < 0.025 || abs(p - 0.1) > 0.2 || abs(q) > 0.155)) paint(-1, 6);
      add(ball(p + 0.24, q + 0.06, r - 0.35, 0.055), 9);
    }
    // A ribbed shelter half buried in the front rim, lit green, and a pod behind the rover.
    const t = clamp((x - 0.02) / 0.42), l = hypot(x - 0.02 - 0.42 * t, y + 0.6 - 0.08 * t, z - 1.16);
    add(l - 0.12, 10);
    if (material() === 10 && abs(every(x - 0.23, 3, 0.18)) < 0.035) paint(-1, 9);
    add(egg(x + 0.42, y + 0.02, z - 1.06, 0.12, 0.12, 0.16), 10);
    if (material() === 10 && x < -0.2 && y < 0 && z > 1.06 && z < 1.16) paint(-1, 9);
  }
  return dist();
}, { name: 'Eden reimagined: Butterscotch Planet', step: 0.7, defaults: { sand: '#e07c24', cliff: '#a04418', floor: '#d8883c', crack: '#7c3c14', rover: '#ccd4e0', panel: '#2858d0', wheel: '#343a4c', lamp: '#34dc7c', pod: '#9ca8c4' } });

// --- Jelly Key: Lost cities 2: City of Catastrophe ---------------------------------------------------------------------------
// A drowned city cast in a clear key: broken blocks packed close together fill it right up to its sloping walls and flat top,
// the flood (or the lava) washes round their feet, and the whole stands on a rusty iron plinth.

const CATASTROPHE_TOWER = [
  // x, y, half width, half depth, top, lean x, lean y, turn
  [-0.64, -0.7, 0.18, 0.15, 1.12, 0.06, 0.05, 0.1], [-0.2, -0.76, 0.14, 0.13, 0.9, 0.0, 0.05, -0.2], [0.2, -0.7, 0.16, 0.14, 1.22, 0.03, 0.04, 0.15], [0.64, -0.7, 0.16, 0.16, 1.02, -0.04, 0.05, -0.1],
  [-0.68, -0.24, 0.16, 0.15, 1.34, 0.06, 0.0, -0.08], [-0.22, -0.28, 0.16, 0.14, 1.26, 0.04, 0.0, 0.2], [0.22, -0.22, 0.14, 0.13, 1.36, 0.06, 0.0, -0.15], [0.68, -0.22, 0.17, 0.16, 1.3, -0.06, 0.0, 0.1],
  [-0.64, 0.24, 0.17, 0.14, 1.2, 0.06, 0.0, 0.12], [-0.18, 0.2, 0.14, 0.14, 1.36, -0.03, 0.0, -0.1], [0.28, 0.24, 0.17, 0.13, 1.24, 0.0, 0.0, 0.18], [0.74, 0.28, 0.15, 0.15, 1.34, -0.08, 0.0, -0.2],
  [-0.58, 0.72, 0.19, 0.15, 1.36, 0.04, -0.04, -0.12], [-0.08, 0.68, 0.16, 0.15, 1.28, 0.03, -0.04, 0.1], [0.48, 0.72, 0.2, 0.15, 1.36, -0.03, -0.04, 0.05],
];

model('930395d', 'Jelly Key', 'Lost cities 2 – City of Catastrophe (2021/07/10)', 'body sea foam turf wall pane moss rust', { moss: 'turf', rust: 'body', foam: 'sea' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.74, 0.12, 0.03, 1.3);
  if (e > 0.12) return e - 0.05;
  const side = abs(x) > abs(y), u = side ? y : x;
  // Iron plinth: plates, seams and rivets.
  add(max(e, z - 0.3), 0);
  if (z < 0.3 && e < 0.03) {
    if (min(abs(z - 0.03), abs(every(u + 0.12, 4, 0.52))) < 0.018) swell(-0.03);
    else if (hypot(every(u + 0.12, 8, 0.26) - 0.0, abs(z - 0.17) - 0.08) < 0.025) swell(0.02);
    if (noise(u * 3, z * 5, side ? 3 : 1, 5) > 0.56) paint(-1, 7);
  }
  // Water running round the island.
  const wave = noise(x * 5, y * 5, 1, 4), chop = noise(x * 11 + 4 * wave, y * 11, 2, 7);
  add(max(e + 0.02, (z - 0.42 - 0.07 * wave - 0.05 * chop) * 0.8), 1);
  if (material() === 1 && abs(wave + 0.35 * chop - 0.68) < 0.075) paint(-1, 2);
  // Rubble between the blocks, so high in the middle that only their upper floors show.
  add(max((e + 0.12 + 0.12 * wave) * 0.8, (z - 1.0 - 0.12 * chop) * 0.8), 3);
  if (z > 0.36) for (let i = 0; i < CATASTROPHE_TOWER.length; i++) {
    const [a, b, w, d, h, lx, ly, t] = CATASTROPHE_TOWER[i], k = (z - 0.5) / 0.7, p0 = x - a - lx * k, q0 = y - b - ly * k;
    if (abs(p0) > 0.4 || abs(q0) > 0.4) { add(max(abs(p0), abs(q0)) - 0.24, 4); continue; }
    const c = cos(t), s = sin(t), p = p0 * c + q0 * s, q = q0 * c - p0 * s, top = h + 0.22 * p * (i & 1 ? 1 : -1) + 0.07 * (noise(p * 9, q * 9, i, 6) - 0.5), g = max(abs(p) - w, abs(q) - d);
    const f = max(g * 0.92, (z - top) * 0.92, e + 0.01);
    if (f >= dist()) continue;
    add(f, 4);
    if (f < 0.03 && z < top - 0.07 && z < 1.2) { const j = (z - top) / 0.13; if (j - floor(j) < 0.46 && abs(every(side ? q : p, 2, side ? d : w)) < 0.3 * (side ? d : w) && noise(p * 6, z * 5, i, 2) < 0.8) { paint(-1, 5); swell(-0.02); } }
    if (z > top - 0.06 && noise(x * 6, y * 6, 3, 5) > 0.54 || (z < 0.72 && noise(x * 8, y * 8 + z * 5, 3, 5) > 0.6)) paint(-1, 6);
  }
  return dist();
}, { name: 'Lost cities 2: City of Catastrophe', step: 0.6, defaults: { wall: '#dcdad4', pane: '#4c4c52' } });

// --- Jelly Key: Born of Forest ------------------------------------------------------------------------------------------------
// A clear key with a steep wood cast inside it: treetops crowd up to its walls, a slab of weathered grey rock comes up to the top face
// at the back, a sandy path runs down past a cabin. Below them a course of pale upright stones and a plinth of planks.

const FORESTBORN_TREE = [
  // x, y, foot, radius, height
  [-0.76, -0.74, 0.34, 0.17, 0.42], [-0.44, -0.82, 0.36, 0.16, 0.38], [-0.14, -0.78, 0.36, 0.18, 0.46], [0.5, -0.8, 0.34, 0.16, 0.36], [0.78, -0.7, 0.34, 0.18, 0.44],
  [-0.62, -0.44, 0.56, 0.2, 0.52], [-0.28, -0.5, 0.56, 0.2, 0.5], [0.02, -0.46, 0.6, 0.19, 0.52], [0.7, -0.38, 0.52, 0.19, 0.5],
  [-0.78, -0.12, 0.5, 0.18, 0.5], [-0.42, -0.2, 0.74, 0.19, 0.5], [-0.12, -0.18, 0.78, 0.18, 0.5], [0.78, 0.0, 0.52, 0.18, 0.52],
  [0.16, 0.12, 0.84, 0.18, 0.46], [0.6, 0.26, 0.76, 0.2, 0.52], [0.36, 0.42, 0.86, 0.19, 0.44], [0.82, 0.4, 0.42, 0.18, 0.5], [0.6, 0.66, 0.68, 0.22, 0.54], [0.24, 0.74, 0.7, 0.2, 0.52],
  [0.78, 0.8, 0.34, 0.18, 0.5], [0.42, 0.9, 0.34, 0.16, 0.5], [-0.86, 0.2, 0.34, 0.15, 0.42], [-0.04, 0.92, 0.34, 0.17, 0.46],
];

model('ecd65ac8', 'Jelly Key', 'Born of Forest (2020/06/15)', 'body stone gap path moss tree fir cliff peak shade cabin roof', { fir: 'tree', peak: 'cliff', roof: 'cabin' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.74, 0.1, 0.03, 1.3);
  if (e > 0.12) return e - 0.05;
  const side = abs(x) > abs(y), u = side ? y : x;
  // Planks.
  add(max(e, z - 0.17), 0);
  if (z < 0.17 && e < 0.03 && (abs(z - 0.09) < 0.014 || abs(z > 0.09 ? every(u - 0.3, 3, 0.8) : every(u + 0.1, 2, 0.9)) < 0.014)) swell(-0.03);
  // Pale stones set upright, dark earth between them.
  const lip = 0.37 + 0.07 * noise(x * 7, y * 7, 1, 2), k = u / 0.17 + 0.5 * noise(u * 3, side ? 1 : 4, 2, 3), f = abs(k - floor(k) - 0.5) * 2;
  add(max(e + 0.02, z - lip), 1);
  if (material() === 1 && z < lip - 0.02 && e < 0.02 && f > 0.86 - 0.4 * noise(floor(k) * 3, z * 6, side ? 2 : 5, 4)) { paint(-1, 2); swell(-0.03); }
  if (z > 0.3) {
    // The ground climbs steeply towards the back, with bushes on it and a sandy path.
    const n = noise(x * 9, y * 9, z * 9, 6), path = min(line(x, y, 0.2, -0.9, 0.36, -0.5, 0.1), line(x, y, 0.36, -0.5, 0.2, -0.16, 0.09), line(x, y, 0.5, -0.1, 0.94, -0.24, 0.09));
    add(max(e + 0.09, (z - 0.46 - 0.44 * smooth(-0.95, 0.1, y - 0.2 * abs(x)) - 0.08 * n) * 0.7), path < 0.06 * n ? 3 : 4);
    // Rock: worn into layers like the rings of a tree, a cliff in front.
    const X = (x + 0.42) * 0.94 + (y - 0.46) * 0.34, Y = (y - 0.46) * 0.94 - (x + 0.42) * 0.34, m = noise(x * 3.2, y * 3.2, z * 2, 7), r = hypot(X / 0.74, Y / 0.48) + 0.5 * (m - 0.5), ring = sin(r * 13 + 9 * noise(x * 2.4, y * 2.4, z, 3));
    const stone = max((r - 0.96) * 0.44 - 0.02 * ring, (z - 1.3 + 0.16 * r - 0.05 * ring) * 0.8, e);
    if (stone < dist()) add(stone, ring < -0.75 || (z < 1.02 && sin(z * 22 + 9 * m) < -0.6) ? 9 : z > 1.02 ? 8 : 7);
    // Firs in tiers.
    for (let i = 0; i < FORESTBORN_TREE.length; i++) {
      const t = FORESTBORN_TREE[i], d = hypot(x - t[0], y - t[1]);
      if (d > t[3] + 0.12) continue;
      const c = z - t[2], j = c / t[4] * 3.4;
      add(max(max(d - t[3] * (1.12 - 0.9 * c / t[4]) - 0.03 * (0.5 - j + floor(j)), -c, c - t[4]) * 0.75, e), i % 3 === 1 ? 6 : 5);
    }
    // A log cabin beside the path.
    const q = (x - 0.4) * 0.94 + (y + 0.14) * 0.34, w = (y + 0.14) * 0.94 - (x - 0.4) * 0.34, h = z - 0.86;
    add(box(q, w, h - 0.08, 0.17, 0.13, 0.12), 10);
    add(max(abs(w) * 0.7 + h * 0.72 - 0.25, abs(q) - 0.2, 0.14 - h), 11);
    if (dist() < 0.03) { if (material() === 11 && abs(every(w, 7, 0.06)) < 0.012) swell(-0.02); if (material() === 10 && w < 0 && abs(q) < 0.05 && h < 0.15) paint(-1, 9); }
  }
  return dist();
}, { name: 'Born of Forest', step: 0.6, defaults: { stone: '#fcf6e6', gap: '#5c4430', shade: '#4c4e56', cabin: '#b87038', roof: '#c8843c', path: '#d89848' } });

// --- Jelly Key: Lost Cities 3: The Mad Future --------------------------------------------------------------------------------
// A clear key filled to its walls and top by an overgrown block of flats: a flat painted roof right under the top face, trees crowding
// the corners, an old camper van in the bushes, and layers of buried rubbish below.

const MADFUTURE_LEAF = [
  // x, y, z, radius
  [-0.88, -0.74, 0.56, 0.2], [-0.5, -0.92, 0.46, 0.15], [-0.06, -0.78, 0.5, 0.15], [0.64, -0.6, 0.72, 0.3], [0.46, -0.84, 0.52, 0.17], [-0.44, -0.4, 1.0, 0.13],
  [0.1, -0.4, 0.98, 0.1], [0.14, 0.46, 1.32, 0.18], [0.62, 0.5, 1.16, 0.24], [0.84, -0.12, 0.66, 0.22], [0.78, -0.08, 1.0, 0.16],
  [0.86, 0.3, 0.62, 0.24], [0.78, 0.66, 0.8, 0.26], [-0.86, -0.1, 0.62, 0.24], [-0.76, 0.1, 1.0, 0.2], [-0.84, 0.36, 0.62, 0.24], [-0.68, 0.66, 0.9, 0.28],
  [-0.2, 0.84, 0.66, 0.24], [0.3, 0.84, 0.7, 0.24], [-0.6, 0.56, 1.18, 0.2],
];

model('57f67588', 'Jelly Key', 'Lost Cities 3 – The Mad Future artisan keycap (2022/09/16)', 'body earth seam vein rubble pond leaf wall trim pane roof mark van glass', { mark: 'trim', van: 'wall', vein: 'body', glass: 'pane', pond: 'leaf' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.74, 0.14, 0, 1.36);
  if (e > 0.12) return e - 0.05;
  const side = abs(x) > abs(y), u = side ? y : x;
  // Buried layers, rolling along the front.
  add(max(e, z - 0.44), 0);
  if (dist() < 0.05 && z < 0.46) {
    const t = z - 0.03 + 0.07 * sin(u * 4 + (side ? 2 : 0)) + 0.05 * noise(u * 5, side ? 1 : 3, 1, 5), b = t - 0.02 + (side ? 0.1 * (y + 1) : 0);
    if (!side || y < -0.4 || x < 0) { if (b > 0.1) paint(-1, 1); if (b > 0.17 && b < 0.215) paint(-1, 2), swell(0.02); if (b > 0.27 && b < 0.33) paint(-1, 3), swell(0.02); }
    else if (b > 0.36) paint(-1, 1);
  }
  // A culvert at the corner.
  const o = hypot(x - 0.68, z - 0.2);
  if (y < -0.8 && o < 0.17) { if (o < 0.09) { paint(-1, 9); swell(-0.05); } else if (dist() < 0.04) { paint(-1, 2); swell(0.03); } }
  add(max(e + 0.05, (z - 0.47 - 0.05 * noise(x * 8, y * 8, 1, 3)) * 0.8), 4);
  if (z > 0.38) {
    if (hypot((x - 0.3) / 0.34, (y + 0.7) / 0.22) < 0.9 + 0.3 * noise(x * 6, y * 6, 1, 8) && z < 0.55) paint(-1, 5);
    // The house: two wide floors, a narrower one, and the roof.
    const p = x, q = y - 0.12, h = z - 0.46, ap = abs(p), aq = abs(q), Q = y - 0.24, aQ = abs(Q);
    const low = max(ap - 0.64, aq - 0.62, h - 0.5), top = max(ap - 0.48, aQ - 0.42, h - 0.8);
    add(low, 7); add(top, 7);
    if (material() === 7 && dist() < 0.04) {
      // Fronts: pillars and floor edges pale, doors and windows dark.
      const front = low < top ? aq - 0.62 > ap - 0.64 : aQ - 0.42 > ap - 0.48, s = front ? p : q, g = every(s, 3, 0.3), up = low < top;
      if (up) {
        if (h > 0.48 && max(low, 0) < 0.01 && ap < 0.58 && aq < 0.56) paint(-1, 7);
        else if (abs(h - 0.27) < 0.03 || h > 0.45 || abs(abs(s) - (front ? 0.61 : 0.59)) < 0.04 || abs(abs(s) - 0.15) < 0.03) paint(-1, 8);
        else if (abs(g) < 0.09 && (h < 0.21 || (h > 0.33 && h < 0.44))) { paint(-1, 9); swell(-0.04); }
      } else if (h > 0.6 && h < 0.71 && abs(every(s, 4, 0.19)) < 0.07) { paint(-1, 9); swell(-0.04); }
      else if (h > 0.71) paint(-1, 8);
    }
    const r = max(ap - 0.52, aQ - 0.46);
    add(max(r, abs(h - 0.84) - 0.05), 8);
    if (r < -0.06 && h > 0.86) {
      paint(-1, 10);
      // The zigzag painted on it.
      if (min(rect(p + 0.29, Q - 0.02, 0.038, 0.24), rect(p + 0.14, Q + 0.21, 0.18, 0.038), rect(p - 0.02, Q + 0.1, 0.038, 0.14), rect(p - 0.17, Q + 0.02, 0.18, 0.038), rect(p - 0.24, Q + 0.12, 0.038, 0.14)) < 0) paint(-1, 11);
    }
    // The camper van, nose to the right.
    const a = (x + 0.5) * 0.98 - (y + 0.68) * 0.2, b = (y + 0.68) * 0.98 + (x + 0.5) * 0.2, c = z - 0.72;
    if (hypot(a, b, c) < 0.6) {
      add(box(a, b, c, 0.31, 0.15, 0.2, 0.07), 12);
      if (material() === 12 && dist() < 0.03) { if (c > 0.12) paint(-1, 8); else if (c > -0.02) paint(-1, abs(b) > 0.1 && abs(every(a, 4, 0.145)) > 0.052 ? 8 : 13); }
    }
    // Leaves over everything.
    let leaf = 9;
    for (const [i, j, k, l] of MADFUTURE_LEAF) leaf = min(leaf, hypot(x - i, y - j, (z - k) * 1.15) - l);
    if (leaf < dist() + 0.12) add((leaf + 0.1 - (leaf < 0.15 ? 0.13 * noise(x * 9, y * 9, z * 9, 6) + 0.05 * noise(x * 19, y * 19, z * 19, 2) : 0.18)) * 0.8, 6);
  }
  // Nothing breaks through the walls of the key.
  return max(dist(), e - 0.015);
}, { name: 'Lost Cities 3: The Mad Future', step: 0.6, defaults: { pane: '#2a2226', glass: '#2a2a30' } });

// --- Jelly Key: Crystal Veil Series: Space Odyssey ---------------------------------------------------------------------------
// An ordinary low key of starry resin with ribbons of a second colour through it, one corner of it cratered moon. Marbled planets stand
// half sunk in its edges, and an astronaut lies on top beside a toothbrush.

const ODYSSEYSPACE_CRATER = [
  // x, y, z, radius
  [-0.56, -0.6, 0.94, 0.17], [-0.74, -0.8, 0.62, 0.13], [-0.36, -0.88, 0.56, 0.17], [-0.62, -0.95, 0.3, 0.14], [-0.8, -0.24, 0.8, 0.14], [-0.9, -0.52, 0.48, 0.15], [-0.94, -0.1, 0.42, 0.13],
];
const ODYSSEYSPACE_PLANET = [
  // x, y, z, radius, material
  [0.42, -0.62, 0.9, 0.32, 8], [0.8, 0.34, 0.84, 0.23, 11], [-0.58, 0.62, 0.94, 0.26, 11], [-0.12, -0.72, 0.9, 0.14, 11], [0.5, 0.78, 0.86, 0.17, 8], [-0.84, 0.12, 0.74, 0.13, 8],
];

model('62bc3d24', 'Jelly Key', 'Crystal Veil Series – Space Odyssey artisan keycaps (2023/23/08)', 'body moon pit suit trim visor brush stripe globe land star dot', { pit: 'moon', land: 'globe', dot: 'globe' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.74, 0.12, 0.02, 0.96);
  add(e, 0);
  // Moon: everything in front of a ragged line across the left corner.
  const edge = 0.8 * x + 0.6 * y + 0.62 + 0.16 * noise(x * 5, y * 5, z * 5, 3);
  if (edge < 0 && e < 0.3) {
    swell(0.04 * smooth(0, -0.08, edge) + 0.03 * noise(x * 4, y * 4, z * 4, 6)); paint(-1, 1);
    for (let i = 0; i < ODYSSEYSPACE_CRATER.length; i++) {
      const c = ODYSSEYSPACE_CRATER[i], d = hypot(x - c[0], y - c[1], z - c[2]) / c[3];
      if (d < 1.4) { swell(0.035 * smooth(0.45, 0.2, abs(d - 1)) - 0.09 * smooth(0.95, 0.4, d)); if (d < 0.72) paint(-1, 2); }
    }
  } else if (e < 0.03) {
    if (abs(sin(2.6 * x - 2.2 * y + 3 * z + 3 * noise(x * 1.6, y * 1.6, z * 1.6, 8))) < 0.2) paint(-1, 1);
    else if (noise(floor(x * 15), floor(y * 15), floor(z * 15), 5) > 0.965) paint(-1, 10);
  }
  for (let i = 0; i < ODYSSEYSPACE_PLANET.length; i++) {
    const g = ODYSSEYSPACE_PLANET[i], d = ball(x - g[0], y - g[1], z - g[2], g[3]);
    if (d < dist()) add(d, g[4] === 8 && sin((x * 0.5 + y * 0.7 + z * 0.5) * (3.6 / g[3] + 9) + 3 * noise(x * 3, y * 3, z * 3, 2)) > 0.1 ? 9 : g[4]);
  }
  // Toothbrush lying flat, its striped bristles at the back.
  const p = (x + 0.4) * 0.97 - (y - 0.1) * 0.24, o = (y - 0.1) * 0.97 + (x + 0.4) * 0.24;
  add(tube(p, o, z, [0, -0.46, 0.98, 0.055, 0, 0.1, 1.0, 0.05, 0, 0.3, 1.02, 0.08, 0, 0.6, 1.02, 0.08]), 6);
  add(box(p, o - 0.42, z - 1.14, 0.12, 0.24, 0.1, 0.03), 6);
  if (material() === 6 && z > 1.07 && abs(every(o - 0.42, 4, 0.125)) < 0.034) paint(-1, 7);
  // Astronaut on his back, half sunk in: boots to the front, hands behind the helmet.
  const s = x - 0.12 - 0.16 * y, as = abs(s), h = z - 1.0;
  if (hypot(s, y - 0.02, h - 0.05) < 0.9) {
    melt(egg(s, y - 0.06, h, 0.19, 0.25, 0.17), 0.03, 3);
    melt(limb(as, y, h, 0.1, -0.12, 0.02, 0.13, -0.32, 0.08, 0.1, 0.09), 0.03, 3);
    melt(limb(as, y, h, 0.13, -0.32, 0.08, 0.14, -0.48, -0.02, 0.09, 0.085), 0.03, 3);
    add(egg(as - 0.14, y + 0.52, h, 0.1, 0.085, 0.12), 4);
    melt(limb(as, y, h, 0.18, 0.18, 0.02, 0.35, 0.27, 0.06, 0.08, 0.075), 0.03, 3);
    melt(limb(as, y, h, 0.35, 0.27, 0.06, 0.26, 0.46, 0.12, 0.075, 0.075), 0.03, 4);
    if (material() === 3 && (abs(y + 0.08) < 0.035 || (as > 0.09 && as < 0.14 && y > -0.04))) paint(-1, 4);
    add(box(s, y - 0.06, h - 0.16, 0.075, 0.06, 0.03, 0.02), 4);
    add(ball(s, y - 0.46, h - 0.13, 0.235), 3);
    // Visor looking up and a little forwards.
    if (material() === 3 && y > 0.2) { const v = (y - 0.46) * 0.86 + (h - 0.13) * 0.5, n = (h - 0.13) * 0.86 - (y - 0.46) * 0.5; if (n > 0) { const d = rect(s, v + 0.02, 0.17, 0.14, 0.1); if (d < 0) paint(-1, 5); else if (d < 0.035) paint(-1, 4); } }
  }
  return dist();
}, { name: 'Crystal Veil Series: Space Odyssey', step: 0.6, defaults: { suit: '#f2f0ee', brush: '#f0eeee', stripe: '#e02c34', star: '#f4e8a0' } });

// --- Jelly Key: Lunar Delicacies ------------------------------------------------------------------------------------
// A mooncake as big as the key: fluted sides, a rim of curling clouds, and a pressed seal in a frame on top.

model('71993342', 'Jelly Key', 'Lunar Delicacies artisan keycaps (2025/09/20)', 'body rim frame', { rim: 'body', frame: 'rim' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), p = max(ax, ay), q = min(ax, ay);
  begin();
  // Five flutes to a side, bulging like dough pressed out of a wooden mould.
  const lobe = abs(cos(q * PI / 0.38)), belly = 0.05 * (1 - (z / 0.62 - 1) ** 2);
  const wall = rect(x, y, 0.86, 0.86, 0.26) - 0.1 * sqrt(lobe) - belly + 0.02;
  add(smax(wall, abs(z - 0.62) - 0.62 - 0.05 * max(0, 1 - p * p), 0.12), 0);
  if (z > 1.0) {
    const top = z - 1.24 - 0.05 * max(0, 1 - p * p);
    // Clouds round the rim: a curl on each corner and a pair along each side.
    const u = p - 0.72, a = coil(u, q - 0.24, top, 0.2, 1.3, 0.055, 0.25), k = (ax - 0.72) * 0.707, l = (ay - 0.72) * 0.707;
    const b = coil(k + l, abs(k - l) - 0.12, top, 0.16, 1.2, 0.05, 0);
    add(min(a, b, hypot(rect(x, y, 0.9, 0.9, 0.28), top + 0.02) - 0.06), 1);
    add(smax(abs(rect(x, y, 0.54, 0.54, 0.14)) - 0.035, abs(top) - 0.045, 0.03), 2);
  }
  return dist();
}, { name: 'Lunar Delicacies', step: 0.6 });

// --- Jelly Key: Dawn Hoofbeats ------------------------------------------------------------------------------------------
// Two horses galloping to the right over clouds and plum blossom, cast in a clear block with the sun behind them.

const dawnBarrel = [-0.35, 0.05, 0.07, 0.23, -0.04, 0.07, 0.08, 0.19, 0.28, 0.13, 0.1, 0.21];
const dawnNeck = [0.28, 0.18, 0.12, 0.2, 0.31, 0.46, 0.14, 0.155, 0.32, 0.68, 0.16, 0.115];
const dawnHead = [0.33, 0.7, 0.17, 0.125, 0.45, 0.55, 0.19, 0.1, 0.57, 0.38, 0.19, 0.075];
const dawnLegs = [
  [0.36, 0.12, 0.12, 0.12, 0.67, 0.18, 0.16, 0.07, 0.78, 0.08, 0.16, 0.055, 0.73, -0.1, 0.16, 0.045],
  [0.28, -0.02, 0.08, 0.12, 0.54, -0.22, 0.12, 0.07, 0.7, -0.4, 0.12, 0.045],
  [-0.44, -0.08, 0.1, 0.16, -0.65, -0.32, 0.12, 0.08, -0.82, -0.6, 0.12, 0.045],
  [-0.32, -0.08, 0.06, 0.13, -0.3, -0.38, 0.1, 0.075, -0.06, -0.55, 0.1, 0.045],
];
const dawnHooves = [[0.72, -0.17], [0.75, -0.46], [-0.86, -0.67], [0.0, -0.59]];
const dawnTail = [-0.52, 0.12, 0.08, 0.06, -0.7, 0.14, 0.12, 0.1, -0.84, 0.04, 0.12, 0.09, -0.88, -0.1, 0.08, 0.03];
const dawnMane = [0.27, 0.8, 0.24, 0.07, 0.17, 0.62, 0.24, 0.12, 0.02, 0.44, 0.2, 0.11, -0.16, 0.33, 0.14, 0.03];
const dawnFar = [-0.2, 0.4, 0.02, 0.22, 0.1, 0.4, 0, 0.2, 0.42, 0.78, 0.02, 0.13, 0.62, 0.86, 0.06, 0.1, 0.9, 0.84, 0.06, 0.065];
const dawnFarLeg = [0.4, 0.3, 0.02, 0.1, 0.72, 0.3, 0.06, 0.06, 0.88, 0.06, 0.08, 0.045];
const dawnFarMane = [0.12, 0.74, 0.08, 0.07, 0.34, 0.88, 0.1, 0.08, 0.56, 0.92, 0.1, 0.05];
const dawnFarTail = [-0.38, 0.52, 0.04, 0.07, -0.58, 0.52, 0.08, 0.1, -0.7, 0.34, 0.08, 0.08, -0.88, 0.3, 0.04, 0.03];
const dawnFlowers = [[-0.45, -0.73, 0.21], [0.35, -0.57, 0.18], [0.73, -0.72, 0.24]];
const dawnBerries = [[-0.1, -0.84, 0.05], [0.04, -0.78, 0.06], [-0.8, -0.4, 0.06], [0.88, -0.3, 0.08], [0.46, -0.86, 0.05], [-0.84, -0.82, 0.08]];
const dawnClouds = [
  [0.0, 0.8, -0.42, 0.8, -0.42, 0.65, -0.2, 0.65], [-0.56, 0.52, -0.84, 0.52, -0.84, 0.4, -0.6, 0.4],
  [0.7, 0.62, 0.88, 0.62, 0.8, 0.5, 0.9, 0.48, 0.86, 0.36, 0.68, 0.36],
  [0.46, -0.32, -0.02, -0.32, -0.02, -0.44, 0.3, -0.44],
];

model('5f3cfd25', 'Jelly Key', 'Dawn Hoofbeats artisan keycaps (2026/2/15)', 'body sun cloud horse mane far farmane hoof flower heart ground', {
  cloud: 'horse', mane: 'horse', far: 'horse', farmane: 'mane', hoof: 'horse', ground: 'body',
}, (x, y, Z) => {
  // The block slopes up towards the back.
  const z = Z + 0.2 - 0.14 * y * clamp(Z);
  if (z > 1.6) return z - 1.45;
  begin();
  add(smax(box(x, y, z - 0.5, 0.97, 0.97, 0.52, 0.2), cap(x, y, z, 0.92, 0.12, 0, 1.02), 0.05), 0);
  if (z < 0.86) return dist();
  const u = x, v = y, h = z - 1.02;
  if (h > -0.05) {
    if (v < -0.42 + 0.06 * sin(u * 7)) paint(-1, 10);
    paint(disc(u + 0.5, v - 0.52, 0.42), 1);
    if (dist() < 0.05) swell(0.03 * noise(u * 5, v * 5, 1, 7));
  }
  for (const c of dawnClouds) { let d = 9; for (let i = 2; i < c.length; i += 2) d = min(d, line(u, v, c[i - 2], c[i - 1], c[i], c[i + 1], 0.05)); add(smax(d, h - 0.06, 0.04), 2); }
  // The far horse first: rump, back, a reaching foreleg, a long tail.
  add(min(tube(u, v, h, dawnFar), tube(u, v, h, dawnFarLeg)), 5);
  add(min(tube(u, v, h, dawnFarTail), tube(u, v, h, dawnFarMane)) - 0.012 * sin(u * 14 + v * 30), 6);
  // The near one, well clear of it.
  let near = tube(u, v, h, dawnBarrel);
  near = smin(near, tube(u, v, h, dawnNeck), 0.08);
  near = smin(near, tube(u, v, h, dawnHead), 0.04);
  for (const l of dawnLegs) near = smin(near, tube(u, v, h, l), 0.05);
  near = min(near, limb(u, v, h, 0.31, 0.76, 0.18, 0.3, 0.9, 0.2, 0.05, 0.02));
  add(near, 3);
  for (const [a, b] of dawnHooves) add(ball(u - a, v - b, h - 0.12, 0.075), 7);
  add(tube(u, v, h, dawnTail) - 0.014 * sin(u * 12 + v * 34), 4);
  add(tube(u, v, h - 0.06, dawnMane) - 0.014 * sin(u * 30 - v * 14), 4);
  // Blossom along the bottom.
  if (v < -0.2) {
    for (const [a, b, r] of dawnFlowers) {
      const p = u - a, q = v - b, d = hypot(p, q);
      if (d > r + 0.1) { add(hypot(d - r * 0.7, h - 0.06) - r * 0.4, 8); continue; }
      const t = atan2(q, p);
      add(smax(d - r * (0.86 + 0.14 * cos(t * 5 + a * 9)), abs(h - 0.05 - 0.35 * d * d / r) - 0.07, 0.05), 8);
      add(smax(d - r * (0.5 + 0.1 * cos(t * 5 + 3 + a * 9)), abs(h - 0.1 - 0.4 * d * d / r) - 0.06, 0.04), 8);
      add(ball(p, q, h - 0.15, r * 0.26), 9);
    }
    for (const [a, b, r] of dawnBerries) add(ball(u - a, v - b, h - 0.03, r), 8);
  }
  return dist();
}, { name: 'Dawn Hoofbeats', step: 0.65, defaults: { heart: '#e0b04c' } });

// --- Jelly Key: Retro TV series: Disco hustle ---------------------------------------------------------------------
// A little television shaped like a helmet: a fat curved screen with a party going on, round ears, a clear shell.

model('a779532b', 'Jelly Key', 'Retro TV series – Disco hustle artisan keycaps (2022/04/23)', 'body hood rear block base bar seam ear bezel screen', {
  hood: 'body', rear: 'hood', block: 'body', base: 'rear', bar: 'block', seam: 'body', ear: 'body',
}, (x, y, z) => {
  // f comes out of the screen, w runs up it.
  const ax = abs(x), f = -0.84 * (y + 1.02) + 0.543 * (z - 0.3), w = 0.543 * (y + 1.02) + 0.84 * (z - 0.3);
  begin();
  const side = ax - 1.0 + 0.15 * max(0, z - 0.3), roof = z - 1.66 + 0.3 * (y - 0.1) ** 2 + 0.14 * x * x;
  add(smax(smax(smax(side, f, 0.3), y - 1.0 + 0.16 * z, 0.4), smax(roof * 0.85, -z, 0.02), 0.34), 0);
  if (dist() > 0.3) return dist() - 0.1;
  // The hood wraps the screen; behind a pale seam the works show through clear resin.
  const back = y - 0.06 - 0.5 * clamp(z - 1.2, -0.7, 0.4), low = z - 0.42;
  if (low < 0) {
    paint(-1, 4);
    const k = ax > 0.86 ? y * 2.6 : x * 2.6 + 9;
    if (abs(z - 0.24) < 0.08 && k - floor(k) < 0.6) paint(-1, 5);
  } else if (back < 0) paint(-1, 1);
  else if (ax < 0.56 && z > 0.8) { paint(-1, 2); if (abs(ax - 0.2) < 0.1 && back > 0.16 && back < 0.62) paint(-1, 3); }
  else if (z < 0.62) paint(-1, 3);
  if (low > 0 && abs(back) < 0.045) { swell(0.02); paint(-1, 6); }
  if (abs(low) < 0.035) paint(-1, 6);
  // Clear corners, where the light runs through the resin.
  if (low > 0 && back < 0 && ax > 0.9 - 0.15 * (z - 0.3)) paint(-1, 0);
  if (ax > 0.7) {
    const e = smax(rect(y - 0.2, z - 0.88, 0.37, 0.35, 0.24), abs(ax - 0.95) - 0.2, 0.09);
    add(e, 7);
    if (e < 0.02 && rect(y - 0.2, z - 0.88, 0.24, 0.24, 0.16) < 0 && abs(sin(z * 26)) < 0.3) swell(-0.02);
  }
  if (y < 0.4) {
    const s = rect(x, w - 0.75, 0.83, 0.59, 0.34);
    if (s < 0.1) {
      add(smax(s - 0.035, f - 0.03, 0.05), 8);
      add(smax(egg(x, w - 0.75, f + 0.16, 1.2, 0.92, 0.27), s + 0.035, 0.03), 9);
    }
  }
  return dist();
}, { name: 'Retro TV series: Disco hustle', step: 0.6, defaults: { bezel: '#26262e', screen: '#262a52', seam: '#eef2f6' } });

// --- Jelly Key: Sweet Theory ------------------------------------------------------------------------------------------
// A plump, rather square pastry filling a low pleated paper cup whose lip flares out all round it: thick icing running down over the
// dough, a well in the middle.

model('2c83bd4d', 'Jelly Key', 'Sweet Theory artisan keycaps (2025/4/24)', 'body dough icing well', { icing: 'dough', well: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), Y = y - 0.02, r = 0.35 * hypot(x, Y) + 0.65 * square(x, Y), a = atan2(Y, x);
  begin();
  // The cup: square, folded into some forty pleats, its lip bent outwards.
  const t = ax > ay ? y : x, w = 0.82 + 0.17 * (clamp(z / 0.46) ** 2), fold = 0.034 * sin(t * 28);
  add(max(smax((rect(x, y, w, w, 0.3) + fold) * 0.85, z - 0.46 - 0.4 * fold, 0.03), -z), 0);
  // Dough: a fat ring, flatter than it is wide.
  const Z = z - 0.78, q = hypot((r - 0.56) / 0.38, Z / 0.38), dough = (q - 1) * 0.34;
  add(dough + 0.02 * noise(x * 5, y * 5, z * 5, 3) - 0.01, 1);
  add(max(r - 0.32, abs(z - 0.8) - 0.12), 3);
  // Icing over the top, thick at its edge, ending in drips.
  if (dough < 0.15) {
    const wave = 0.5 * sin(a * 11 + 1) + 0.5 * sin(a * 7 + 2.2), edge = r > 0.58 ? Z - 0.2 + 0.26 * max(0, wave) : Z - 0.04;
    add(smax(dough - 0.05, -edge, 0.06), 2);
  }
  return dist();
}, { name: 'Sweet Theory', step: 0.6, defaults: { dough: '#c87830' } });

// --- Jelly Key: Pillow Craft ----------------------------------------------------------------------------------------------
// A stuffed pillow doubled over on itself: from the front a slumped cushion with tufted corners, a deep fold across the top and a crease
// running down from it; from the sides and back two fat rolls, one lying on the other, puckered where they meet.

model('12e3cb46', 'Jelly Key', 'Pillow Craft artisan keycaps (2023/12/12)', 'body', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.72, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The two rolls behind, pinched together along their crease.
  let rolls = min(box(x, y - 0.02, z - 0.27, 1.0, 0.94, 0.36, 0.35), box(x, y - 0.38, z - 0.98, 0.98, 0.64, 0.37, 0.36), box(x, y - 0.2, z - 0.65, 0.76, 0.62, 0.4, 0.2)) - 0.035;
  if (abs(rolls) < 0.16 && n < 0.3) {
    const near = smooth(0.36, 0, abs(z - 0.66));
    rolls += 0.035 - 0.07 * noise(x * 2.2, y * 2.2, z * 2.2, 9) - (near && 0.035 * near * sin(13 * (ax > abs(y) ? y : x) + 5 * noise(x * 2, y * 2, z * 3, 4)));
  }
  add(smax(rolls, n - 0.14, 0.16), 0);
  // The front lies back against them, thin at its seams and narrower at the top.
  const X = x * (1 + 0.14 * smooth(-0.3, 1, v)), aX = abs(X), px = clamp(1 - aX ** 4), pv = clamp(1 - (abs(v + 0.04) / 1.02) ** 4), gather = aX > 0.55 ? 0.02 * sin(v * 24 + 5 * noise(v * 2, 1, x > 0 ? 3 : 8, 2)) * smooth(0.55, 0.95, aX) : 0;
  melt(smax(smax(abs(n) - 0.04 - 0.24 * sqrt(px * pv) - gather, rect(X, v + 0.04, 0.96, 0.98, 0.3), 0.18), -z, 0.05) * 0.7, 0.06, 0);
  // Two swells of filling: a roll bowed over the top and a broad belly below it, split by a slanting crease.
  if (n > -0.2) {
    const t = clamp((0.3 - v) / 0.85), q = x - 0.08 - 0.36 * t, dent = 0.13 * smooth(0.2, 0, abs(q)) * smooth(1, 0.5, t) * smooth(-0.1, 0.1, 0.3 - v);
    const d = smin(egg(X, v + 0.3, n - 0.02 - 0.04 * (q < 0 ? 1 : 0), 1.02, 0.8, 0.42) * 0.9 + dent, egg(X, v - 0.66 + 0.24 * x * x, n - 0.18, 0.96, 0.34, 0.4), 0.02);
    melt(d - gather, 0.05, 0);
  }
  // Tufts on the corners.
  melt(limb(ax, y, z, 0.66, 0.5, 1.28, 0.9, 0.62, 1.42, 0.2, 0.1), 0.08, 0);
  melt(egg(ax - 0.86, y + 0.84, z - 0.17, 0.24, 0.24, 0.2), 0.16, 0);
  return max(dist(), -z);
}, { name: 'Pillow Craft', step: 0.7 });

// --- Jelly Key: Dragon Sigil --------------------------------------------------------------------------------------------------
// A Chinese dragon coiled up to fill the key, thick rolls of scaly body running round the top and out over the sides: antlered head low
// on the left, one paw across its own back, a foot of curling clouds underneath.

const sigilInner = [-0.5, 0.76, 0.88, 0.22, -0.1, 0.76, 0.96, 0.27, 0.26, 0.64, 0.98, 0.28, 0.44, 0.36, 0.98, 0.28, 0.44, 0.04, 0.95, 0.26, 0.3, -0.24, 0.88, 0.2];
const sigilOuter = [0.3, 0.92, 0.6, 0.22, 0.72, 0.76, 0.66, 0.31, 0.8, 0.34, 0.7, 0.33, 0.8, -0.12, 0.7, 0.33, 0.68, -0.56, 0.66, 0.33, 0.32, -0.74, 0.64, 0.3, -0.08, -0.78, 0.58, 0.24];
const sigilBack = [-0.76, 0.0, 0.6, 0.26, -0.78, 0.44, 0.62, 0.28, -0.62, 0.76, 0.62, 0.28, -0.2, 0.84, 0.6, 0.26, 0.3, 0.88, 0.56, 0.22];
const sigilFins = [
  [-0.48, 0.52, 1.08, 0.09, -0.2, 0.58, 1.2, 0.1, 0.04, 0.5, 1.22, 0.11, 0.18, 0.32, 1.2, 0.09, 0.2, 0.12, 1.1, 0.03],
  [0.56, 0.84, 0.92, 0.08, 0.72, 0.52, 1.06, 0.11, 0.73, 0.1, 1.08, 0.11, 0.62, -0.28, 1.05, 0.1, 0.38, -0.46, 0.96, 0.06],
  [0.2, -0.7, 0.96, 0.07, 0.54, -0.68, 1.03, 0.1, 0.84, -0.42, 1.03, 0.08],
];
const sigilMane = [[-0.3, 0.02, -0.44, 0.46], [-0.24, 0.04, -0.28, 0.52], [-0.14, 0.04, -0.12, 0.5], [-0.06, 0.02, 0.02, 0.42], [-0.02, -0.02, 0.12, 0.28], [-0.14, -0.2, 0.18, -0.02], [-0.18, -0.3, 0.12, -0.22], [-0.24, -0.36, -0.02, -0.4], [-0.78, -0.24, -0.96, 0.02], [-0.76, -0.14, -0.92, 0.2]];
const sigilHornL = [-0.6, -0.06, 1.18, 0.1, -0.64, 0.2, 1.3, 0.085, -0.7, 0.46, 1.32, 0.07, -0.8, 0.64, 1.28, 0.06];
const sigilHornR = [-0.28, -0.14, 1.2, 0.1, -0.12, 0.04, 1.32, 0.085, 0.08, 0.12, 1.34, 0.07, 0.28, 0.26, 1.3, 0.06];
const sigilToes = [[-0.08, -0.36, -0.1, -0.68], [0.12, -0.44, 0.1, -0.78], [0.32, -0.5, 0.32, -0.8]];
const sigilBeard = [-0.98, -0.5, 0.86, 0.08, -0.94, -0.78, 0.84, 0.11, -0.72, -0.92, 0.84, 0.12, -0.5, -0.8, 0.86, 0.11, -0.38, -0.62, 0.9, 0.08];

model('59f7d3cc', 'Jelly Key', 'Dragon Sigil artisan keycap (2023/28/12)', 'body mane horn face claw talon eye bed cloud', { face: 'body', claw: 'body', talon: 'face', cloud: 'body' }, (x, y, Z) => {
  // The whole relief slopes up towards the back.
  const z = Z - 0.1 * y * clamp(Z);
  if (z > 1.6) return z - 1.45;
  begin();
  const foot = cap(x, y, z, 0.9, 0.16, 0, 0.62);
  add(foot, z > 0.52 ? 7 : 8);
  if (z < 0.56 && foot < 0.2) {
    // Clouds: a row of curls round the foot, smaller ones above and between them.
    const s = abs(x) > abs(y) ? y : x, h = x + y > 0 ? 1 : -1;
    add(min(coil(every(s, 3, 0.62) * h, z - 0.2, foot, 0.2, 1.4, 0.055, 0.3), coil(every(s, 2, 0.62) * h, z - 0.36, foot, 0.15, 1.3, 0.05, 0.6)), 8);
  }
  if (z < 0.22) return dist();
  add(min(tube(x, y, z, sigilInner), tube(x, y, z, sigilOuter), tube(x, y, z, sigilBack)), 0);
  if (dist() < 0.05 && material() === 0) swell(0.075 * scales(z < 0.7 ? 1.5 - z : hypot(x + 0.05, y - 0.1), atan2(y - 0.1, x + 0.05) * 0.7, 0.17, 0.15) - 0.04);
  if (z < 0.6) return dist();
  // Fins along the back, cut into flames.
  for (let i = 0; i < 3; i++) add(tube(x, y, z, sigilFins[i]) - 0.03 * sin(22 * atan2(y - 0.1, x + 0.05) * (i ? 1 : 0.7) + 8 * hypot(x, y)), 1);
  // Forearm and paw: three toes with a knuckle and a long nail each.
  add(limb(x, y, z, 0.4, -0.02, 1.02, 0.14, -0.34, 1.06, 0.13, 0.15), 4);
  const paw = hypot(x - 0.1, y + 0.6, z - 1.05) - 0.5;
  if (paw > 0.12) add(paw, 4);
  else for (const [a, b, c, d] of sigilToes) {
    add(limb(x, y, z, a, b, 1.12, c, d + 0.14, 1.04, 0.1, 0.09), 4);
    add(ball(x - a, y - b, z - 1.18, 0.085), 3);
    add(limb(x, y, z, c, d + 0.1, 1.05, c - 0.02, d - 0.1, 0.92, 0.075, 0.025), 5);
  }
  add(limb(x, y, z, -0.42, 0.5, 0.92, -0.66, 0.74, 1.0, 0.1, 0.1), 4);
  add(min(ball(x + 0.62, y - 0.88, z - 1.04, 0.09), ball(x + 0.82, y - 0.74, z - 1.02, 0.09), ball(x + 0.66, y - 0.72, z - 1.1, 0.085)), 3);
  const near = hypot(x + 0.42, y + 0.14, z - 1.05) - 1.0;
  if (near > 0.12) add(near, 3);
  else {
    // Head: mane first, then brow, muzzle and the beard under it.
    for (const [a, b, c, d] of sigilMane) add(limb(x, y, z, a, b, 1.06, c, d, 1.12, 0.11, 0.02), 1);
    add(tube(x, y, z, sigilBeard) - 0.03 * sin(x * 30 + y * 18), 1);
    add(limb(x, y, z, -0.48, -0.2, 1.0, -0.68, -0.56, 1.02, 0.25, 0.17), 3);
    add(limb(x, y, z, -0.44, -0.06, 1.14, -0.54, -0.3, 1.28, 0.12, 0.05), 3);
    melt(egg(x + 0.73, y + 0.66, z - 1.06, 0.2, 0.14, 0.15), 0.05, 3);
    // Nostrils, a grin along the lip, eyes under flaming brows.
    carve(min(ball(x + 0.82, y + 0.74, z - 1.17, 0.045), ball(x + 0.65, y + 0.76, z - 1.17, 0.045)), 0.02, 6);
    paint(tube(x, y, z, [-0.4, -0.36, 1.0, 0.03, -0.5, -0.66, 0.98, 0.035]), 6);
    add(ball(x + 0.36, y + 0.36, z - 1.1, 0.085), 6);
    add(ball(x + 0.76, y + 0.28, z - 1.1, 0.085), 6);
    add(limb(x, y, z, -0.44, -0.28, 1.2, -0.24, -0.3, 1.16, 0.06, 0.05), 1);
    add(limb(x, y, z, -0.7, -0.18, 1.2, -0.86, -0.26, 1.14, 0.06, 0.05), 1);
    add(tube(x, y, z, sigilHornL), 2);
    add(tube(x, y, z, sigilHornR), 2);
    add(limb(x, y, z, -0.64, 0.18, 1.3, -0.5, 0.36, 1.34, 0.065, 0.045), 2);
    add(limb(x, y, z, -0.1, 0.06, 1.32, -0.18, 0.24, 1.36, 0.065, 0.045), 2);
  }
  return dist();
}, { name: 'Dragon Sigil', step: 0.6, defaults: { mane: '#e05820', horn: '#9c6c40', eye: '#17151a', bed: '#33262a' } });

// --- Jelly Key: Enchanted Expedition Series -----------------------------------------------------------------------------
// A squat, overstuffed rucksack: a flap buckled down over the front, a pocket with a clip below it, pouches at both sides, a bedroll and
// a carrying loop on top. On the other pocket rides the small patched-up teddy of the AdvenBear Duo.

const advenTilt = [cos(0.3), sin(0.3)];

model('5208ef5', 'Jelly Key', 'Enchanted Expedition Series (2023/04/08)', 'body strap buckle band bear hat brim shirt belt pad nose patch roll cup', {
  buckle: 'strap', band: 'strap', brim: 'hat', shirt: 'hat', belt: 'brim', nose: 'shirt', patch: 'brim', roll: 'band', cup: 'hat',
}, (x, y, z) => {
  begin();
  // The sack, bulging at the foot, and its flap hanging down over the front.
  const e = cap(x, y, z, 0.8, 0.34, 0, 1.3) - 0.05 * smooth(0.55, 0.1, abs(z - 0.42));
  add(e, 0);
  if (dist() > 0.6) return dist() - 0.4;
  const hem = 0.74 + 0.1 * x * x + 0.5 * smooth(-0.6, 0.2, y);
  if (e < 0.08) { if (z > hem) { swell(0.06); if (z < hem + 0.08) paint(-1, 3); } else if (abs(z - 0.12) < 0.05) paint(-1, 3); }
  // Two straps over the flap, each with a big buckle.
  const sx = x < 0.1 ? x + 0.5 : x - 0.42;
  add(smax(abs(sx) - 0.105, max(e - 0.1, 0.56 - z, y - 0.3), 0.03), 1);
  add(box(sx, y + 0.86 - 0.16 * (z - 0.8), z - 0.8, 0.17, 0.09, 0.14, 0.04), 2);
  paint(max(rect(sx, z - 0.8, 0.07, 0.055, 0.02), y + 0.88), 1);
  // Front pocket with its clip, pouches at the sides, one with a bottle standing in it.
  add(box(x - 0.42, y + 0.94, z - 0.33, 0.4, 0.15, 0.23, 0.1), 12);
  if (dist() < 0.05 && y < -1 && abs(z - 0.42) < 0.02 && x > 0.05) swell(-0.03);
  add(box(x - 0.42, y + 1.07, z - 0.36, 0.08, 0.05, 0.12, 0.03), 1);
  add(smax(egg(abs(x) - 0.94, y - 0.12, z - 0.34, 0.2, 0.46, 0.34), z - 0.56, 0.05), 3);
  add(limb(x, y, z, 0.98, 0.1, 0.5, 0.92, 0.1, 0.86, 0.13, 0.1), 13);
  if (z > 1.0) {
    // On top: the bedroll at the back, the loop, a mitten and a mug tied on beside it.
    const r = hypot(y - 0.52, z - 1.36);
    add(smax(r - 0.2 + 0.014 * sin(x * 34), abs(x) - 0.62, 0.05), 12);
    if (abs(x) > 0.6 && dist() < 0.03) { const k = r / 0.08 - atan2(z - 1.36, y - 0.52) / (2 * PI); if (k - floor(k) < 0.4) swell(-0.03); }
    if (material() === 12) paint(abs(abs(x) - 0.36) - 0.06, 1);
    add(tube(x, y, z, [-0.2, 0.06, 1.32, 0.06, -0.14, 0.04, 1.5, 0.06, 0.14, 0.04, 1.5, 0.06, 0.2, 0.06, 1.32, 0.06]), 3);
    add(limb(x, y, z, -0.5, 0.12, 1.28, -0.62, 0.14, 1.46, 0.1, 0.13), 4);
    add(limb(x, y, z, 0.52, 0.0, 1.3, 0.62, -0.08, 1.46, 0.09, 0.15), 13);
  }
  // Teddy, three quarters of the size it is written in: body, belt, arms and big soft soles.
  const K = 0.76, X = (x + 0.42) / K, V = (y + 0.9) / K - 0.78, H = (z - 0.56) / K + 0.8;
  const near = hypot(X, V + 0.7, H - 1.0) - 1.12;
  if (near > 0.15) add(near * K, 4);
  else {
    const a = abs(X);
    add(egg(X, V + 0.76, H - 0.76, 0.33, 0.28, 0.36) * K, 7);
    if (material() === 7) paint(max(abs(H - 0.68) - 0.09, V + 0.7), 8);
    add(limb(a, V, H, 0.27, -0.8, 0.94, 0.5, -0.94, 0.62, 0.125, 0.125) * K, 4);
    add(limb(a, V, H, 0.14, -0.88, 0.46, 0.33, -1.0, 0.42, 0.15, 0.185) * K, 4);
    paint(ball(a - 0.35, V + 1.14, H - 0.56, 0.15), 9);
    // Head, tipped to the left and looking up.
    const c0 = X + 0.05, c2 = H - 1.26, p = c0 * advenTilt[0] + c2 * advenTilt[1], up = c2 * advenTilt[0] - c0 * advenTilt[1], c1 = V + 0.66, v = up * 0.7 + c1 * 0.714, n = up * 0.714 - c1 * 0.7;
    if (hypot(p, up, c1) < 0.95) {
      add(egg(p, v, n, 0.49, 0.42, 0.38) * K, 4);
      add(egg(abs(p) - 0.43, v - 0.29, n + 0.04, 0.17, 0.17, 0.11) * K, 4);
      paint(ball(abs(p) - 0.44, v - 0.28, n - 0.09, 0.11), 9);
      melt(egg(p, v + 0.17, n - 0.31, 0.24, 0.17, 0.13) * K, 0.05, 4);
      add(egg(p, v + 0.08, n - 0.43, 0.1, 0.08, 0.06) * K, 10);
      add(egg(p + 0.22, v - 0.09, n - 0.28, 0.135, 0.135, 0.1) * K, 11);
      paint(max(min(line(p, v, 0.13, 0.0, 0.31, 0.18, 0.045), line(p, v, 0.13, 0.18, 0.31, 0.0, 0.045)), 0.1 - n), 6);
      // Hat, pushed back.
      add(egg(p + 0.07, v - 0.36, n - 0.0, 0.36, 0.1, 0.32) * K, 6);
      add(limb(p, v, n, -0.07, 0.36, 0.0, -0.1, 0.62, -0.02, 0.21, 0.2) * K, 5);
    }
  }
  return dist();
}, { name: 'Enchanted Expedition Series', step: 0.6, defaults: { bear: '#f4ede0', pad: '#ec8c9c' } });

// --- Dwarf Factory: Astrovert: Adventure of Worlds -----------------------------------------------------------------------
// A stubby rover as big as the key: a round windscreen fills its sloping front, with a dog and an astronaut squeezed in behind it;
// lamps along the roof, a bumper with two round headlights below, wheels under the doors and a spare one on the back.

model('ffff49c4', 'Dwarf Factory', 'Astrovert: Adventure of Worlds', 'body sea land grid rig knob stripe badge rim', { rig: 'grid', badge: 'body', rim: 'rig' }, (x, y, z) => {
  // f comes out of the windscreen, w runs up it.
  const ax = abs(x), f = 0.64 * (z - 1.02) - 0.77 * (y + 0.42), w = 0.77 * (z - 1.02) + 0.64 * (y + 0.42);
  begin();
  add(smax(cap(x, y, z, 0.8, 0.22, 0, 1.5), f, 0.12), 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (dist() < 0.05) {
    // Doors with a striped panel, a dark sill, a grille under the screen.
    if (z < 0.1) paint(-1, 8);
    else if (ax > 0.78 && y > -0.6) {
      const s = rect(y - 0.16, z - 0.74, 0.44, 0.36, 0.1);
      if (abs(s) < 0.025) { swell(-0.03); paint(-1, 8); } else if (s < -0.06 && z < 0.66) paint(-1, 6); else if (s < -0.06 && z > 0.78) paint(-1, 4);
    } else if (y > 0.7 && abs(z - 0.5) < 0.1 && abs(every(x, 5, 0.3)) < 0.1) paint(-1, 6);
    if (y < -0.7 && ax < 0.36 && abs(z - 0.47) < 0.1) { paint(-1, abs(every(x, 5, 0.14)) < 0.035 ? 8 : 4); swell(-0.02); }
  }
  // Bumper, wheels, headlights.
  add(box(x, y + 0.92, z - 0.17, 0.98, 0.13, 0.12, 0.06), 4);
  if (material() === 4 && y < -0.9 && abs(ax - 0.42) < 0.12 && abs(z - 0.17) < 0.06) paint(-1, 6);
  add(smax(hypot(abs(y - 0.02) - 0.56, z - 0.24) - 0.26, abs(ax - 0.92) - 0.1, 0.05), 4);
  const l = hypot(ax - 0.66, z - 0.47), out = -0.95 - y;
  add(smax(l - 0.19, abs(out) - 0.1, 0.04), 7);
  if (l < 0.13 && y < -0.8) paint(-1, 5);
  if (z > 0.4) {
    // The screen: a hollow with a thick frame, and the crew leaning out to its glass.
    const s = rect(x, w, 0.76, 0.56, 0.32);
    if (s < 0.2 && f > -0.6) {
      carve(max(s, -0.3 - f), 0.03, 1);
      add(hypot(s - 0.02, f - 0.01) - 0.06, 8);
      if (s < 0.05) {
        const a = x - 0.24, b = x + 0.36;
        add(smax(min(egg(a, w - 0.16, f + 0.06, 0.27, 0.26, 0.22), egg(a - 0.04, w + 0.24, f + 0.14, 0.3, 0.24, 0.2), limb(x, w, f, 0.06, -0.16, -0.02, -0.06, -0.32, 0.0, 0.09, 0.08)), s, 0.03), 2);
        add(egg(a + 0.02, w - 0.13, f - 0.08, 0.19, 0.14, 0.12), 3);
        add(smax(min(egg(b, w + 0.02, f + 0.08, 0.2, 0.18, 0.18), egg(b + 0.02, w + 0.32, f + 0.14, 0.22, 0.18, 0.18), limb(abs(b), w, f, 0.12, 0.12, -0.1, 0.2, 0.27, -0.08, 0.08, 0.03)), s, 0.03), 2);
        add(egg(b - 0.03, w + 0.06, f - 0.1, 0.11, 0.075, 0.09), 3);
      }
    }
    // Roof rack with its lamps, and the spare wheel.
    add(limb(ax, y, z, 0, -0.06, 1.55, 0.6, -0.02, 1.48, 0.085, 0.085), 4);
    add(limb(ax, y, z, 0.6, -0.02, 1.48, 0.68, 0.7, 1.4, 0.07, 0.07), 4);
    add(ball(every(x, 4, 0.32), y + 0.12, z - 1.54, 0.085), 5);
    const t = hypot(x + 0.24, z - 1.06);
    add(smax(abs(t - 0.26) - 0.12 + 0.015 * sin(atan2(z - 1.06, x + 0.24) * 16), abs(y - 0.92) - 0.13, 0.05), 4);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { grid: '#1c2024', rig: '#2a2a2e', knob: '#e8481c', stripe: '#c8b494' } });

// --- Latrialum: Retired: CrystalMine --------------------------------------------------------------------------------------
// Five big quartz points growing out of a steep key, with a crust of little cubes round their feet.

const crystalPoints = [[-0.36, 0.02, 0.29, 2.12, -0.1, 0.36, 0.3], [-0.04, -0.3, 0.24, 1.66, -0.02, 0.22, 0.9], [0.13, 0.14, 0.2, 2.0, 0.04, 0.36, 0.1], [0.33, -0.18, 0.15, 1.56, 0.08, 0.22, 0.5], [0.54, 0.06, 0.22, 1.9, 0.16, 0.36, 0.7]];
const crystalCubes = Array.from({ length: 56 }, (_, i) => {
  const a = i * 2.39996, r = 0.5 + 0.34 * ((i * 7) % 9) / 8, q = 1 / max(abs(cos(a)), abs(sin(a))) ** 0.55;
  return [cos(a) * r * q, sin(a) * r * q, 0.86 - 0.62 * (r - 0.5), 0.07 + 0.045 * ((i * 11) % 7) / 6, cos(i * 1.7), sin(i * 1.7), cos(0.4 + i), sin(0.4 + i)];
});

model('40ecb3e0', 'Latrialum', 'Retired: CrystalMine', 'body crystal chip', { chip: 'crystal' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.62, 0.12, 0, 0.82), 0);
  if (dist() < 0.05) swell(0.05 * noise(x * 4, y * 4, z * 4, 6) - 0.02);
  if (z > 0.9 && z < 1.3 && hypot(x, y) > 1.4) add(0.3, 2);
  else if (z > 0.35 && z < 1.3) {
    for (const [a, b, c, s, c1, s1, c2, s2] of crystalCubes) {
      const p = x - a, q = y - b, h = z - c;
      const e = p * p + q * q + h * h;
      if (e > 0.07) { if (e < 0.6) add(sqrt(e) - 0.2, 2); continue; }
      const u = p * c1 + q * s1, w = q * c1 - p * s1, k = w * c2 + h * s2, t = h * c2 - w * s2;
      add(box(u, k, t, s, s, s * 0.8, 0.012), 2);
    }
  }
  for (const [a, b, r, h, lx, ly, turn] of crystalPoints) {
    // Six flat sides, leaning back a little, and a point set off the middle.
    const t = z - 0.7, p = x - a - lx * t, q = y - b - ly * t, c = cos(turn), s = sin(turn), u = p * c + q * s, w = q * c - p * s;
    const hex = max(abs(u), abs(u) * 0.5 + abs(w) * 0.866), tip = max(abs(u + 0.04), abs(u + 0.04) * 0.5 + abs(w - 0.03) * 0.866);
    add(max(hex - r * (0.92 + 0.08 * t), (tip + (z - h) * 0.68) * 0.82, 0.6 - z) * 0.94, 1);
  }
  return dist();
}, { step: 0.7 });

// --- Alpha Keycaps: Kerebro ---------------------------------------------------------------------------------------------
// A plain key with a window in its top, and a fat little brain pressed up into it.

const kerebroFolds = [
  [0.0, 1.1, 0.0, 0.5, -0.02, -0.28, 0.01, -1.1],
  [-1.1, 0.53, -0.72, 0.46, -0.46, 0.6, -0.02, 0.52], [-0.36, 1.1, -0.34, 0.77],
  [-0.84, 0.2, -0.55, -0.05, -0.27, 0.16], [-0.55, -0.05, -0.54, -0.34],
  [-1.1, -0.54, -0.7, -0.52, -0.52, -0.34, -0.02, -0.28], [-0.72, -0.64, -0.42, -0.84],
  [0.0, 0.52, 0.36, 0.58, 0.56, 0.65, 0.7, 0.46, 1.1, 0.4], [0.54, 1.1, 0.56, 0.65],
  [0.0, -0.18, 0.3, -0.12, 0.44, 0.06], [0.0, -0.52, 0.26, -0.46],
  [1.1, -0.08, 0.72, -0.32, 0.5, -0.54, 0.5, -1.1], [0.56, -0.48, 1.1, -0.58],
];
const kerebroEdge = (u, p) => { for (let i = 2; i < p.length; i += 2) if (u < p[i]) return lerp(p[i - 1], p[i + 1], (u - p[i - 2]) / (p[i] - p[i - 2])); return p[p.length - 1]; };

model('ccc54568', 'Alpha Keycaps', 'Kerebro', 'body brain crown lobe right brow tail', { crown: 'brain', lobe: 'brain', right: 'brain', brow: 'right', tail: 'right' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0, 1.0), 0);
  if (z < 0.75) return dist();
  const u = x / 0.55, v = (y - 0.07) / 0.6, hole = rect(x, y - 0.07, 0.59, 0.64, 0.16);
  carve(max(hole, 0.84 - z), 0.03, 0);
  let d = 9;
  for (const f of kerebroFolds) for (let i = 2; i < f.length; i += 2) d = min(d, line(u, v, f[i - 2], f[i - 1], f[i], f[i + 1], 0));
  const edge = rect(x, y - 0.07, 0.56, 0.61, 0.16), fat = sqrt(clamp(min(d * 0.58, -edge) / 0.15));
  const m = u < 0 ? (v > kerebroEdge(u, kerebroFolds[1]) ? 2 : v < kerebroEdge(u, kerebroFolds[5]) ? 3 : 1) : v > kerebroEdge(u, kerebroFolds[7]) ? 5 : u > 0.5 && v < -0.54 + (u - 0.5) * 0.9 ? 6 : 4;
  add(smax(edge, z - 0.89 - 0.13 * fat, 0.02) * 0.8, m);
  return dist();
}, { step: 0.6 });

// --- Goldenstar Keycap: Unibot -------------------------------------------------------------------------
// A unicorn built as a robot: a square helmet with a scowling visor, a plate for a face, a jaw like a
// drawer with a latch on it, and a mane that falls over the brow from under the horn.

const UBOT_FACE = [0, 0.62, 0.7, 0.62, 0.7, 0.16, 0.52, 0.05, 0.52, -0.4, 0, -0.4];
const UBOT_VISOR = [0, 0.4, 0.15, 0.36, 0.7, 0.52, 0.9, 0.47, 0.94, 0.84, 0, 0.8];
const UBOT_EYE = [0.12, 0.23, 0.16, 0.36, 0.66, 0.52, 0.65, 0.28, 0.24, 0.17];
const UBOT_LOCKS = [
  [-0.06, 1.0, 0.36, 0.19, -0.4, 1.0, 0.4, 0.18, -0.76, 0.88, 0.3, 0.16, -1.0, 0.62, 0.1, 0.06],
  [-0.08, 0.9, 0.54, 0.16, -0.32, 0.82, 0.62, 0.16, -0.56, 0.76, 0.54, 0.12, -0.78, 0.64, 0.42, 0.03],
  [0.16, 1.02, 0.34, 0.19, 0.48, 1.0, 0.38, 0.18, 0.8, 0.86, 0.28, 0.16, 1.02, 0.6, 0.08, 0.06],
  [0.2, 0.9, 0.54, 0.16, 0.44, 0.82, 0.6, 0.15, 0.64, 0.74, 0.52, 0.11, 0.82, 0.62, 0.4, 0.03],
];
const UBOT_FORELOCK = [-0.02, 0.9, 0.5, 0.16, -0.1, 0.76, 0.66, 0.17, -0.02, 0.58, 0.74, 0.17, 0.16, 0.4, 0.74, 0.12, 0.38, 0.27, 0.68, 0.03];

model('f66a2d45', 'Goldenstar Keycap', 'Unibot', 'body mane horn ear inner visor face eye socket nose jaw latch base phone', { ear: 'mane', visor: 'body', jaw: 'body', base: 'body', latch: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.1, 1.3, 0.42, 0.08), z < 0.38 ? 12 : 0);
  if (dist() > 0.8) return dist() - 0.6;
  // A slot runs round above the foot.
  if (z < 0.5) carve(max(abs(z - 0.38) - 0.02, -dist() - 0.04), 0.02, 12);
  add(smax(disc(y - 0.04, z - 0.8, 0.33), abs(ax - 0.92) - 0.14, 0.06), 13);
  carve(smax(abs(disc(y - 0.04, z - 0.8, 0.2)) - 0.02, 0.98 - ax, 0.02), 0.02, 13);
  // The jaw: a flat lid, then a long sloping front.
  const q = 0.367 * z - 0.93 * y - 1.112;
  add(smax(max(ax - 0.9, y + 0.56, 0.42 - z), smax(smax(q, 0.908 * z - 0.419 * y - 1.095, 0.03), ax * 0.8 - 0.6 * y - 1.2, 0.03), 0.04), 10);
  add(box(x, 0.367 * y + 0.93 * z - 0.26, q, 0.16, 0.2, 0.08, 0.025), 11);
  if (n > -0.5) {
    if (n > 0.2) {
      add(smax(poly(ax, v, UBOT_FACE), n - 0.5, 0.03), 6);
      carve(max(poly(ax, v, UBOT_EYE), 0.42 - n), 0.02, 8);
      add(max(poly(ax, v, UBOT_EYE) + 0.05, n - 0.46), 7);
      add(smax(poly(ax, v, UBOT_VISOR), n - 0.62 + 0.1 * ax, 0.04), 5);
      add(box(x, v - 0.06, n - 0.52, 0.09, 0.1, 0.1, 0.03), 9);
    }
    // Mane over the crown and down both sides, ears standing up through it.
    if (v > -0.7) {
      let d = smax(egg(x, v - 1.0, n + 0.02, 0.95, 0.28, 0.42), 0.76 - v, 0.05);
      if (v > 0.2) for (const l of UBOT_LOCKS) d = min(d, tube(x, v, n, l));
      add(d * 0.95 - 0.018 * sin((v + 0.3 * ax + 0.3 * x * x) * 23), 1);
      add(tube(x, v, n, UBOT_FORELOCK) - 0.018 * sin((x + 0.35 * v) * 23), 1);
      add(tube(ax, v, n, [0.88, 0.5, 0.0, 0.15, 0.96, 0.2, -0.2, 0.14, 0.98, -0.2, -0.3, 0.12, 0.96, -0.56, -0.36, 0.04]) - 0.015 * sin((ax - v * 0.2) * 60), 1);
      if (v < 0.4) return dist();
      const e = poly(ax, v, [0.5, 0.9, 0.91, 0.8, 0.85, 1.12]) - 0.06;
      add(smax(e, abs(n - 0.36) - 0.13, 0.08), 3);
      paint(max(e + 0.11, -n), 4);
      add(limb(x, v, n, 0.02, 0.92, 0.56, 0.02, 1.33, 0.68, 0.17, 0.035) - 0.018 * sin(v * 34 + 5 * x), 2);
    }
  }
  return dist();
}, { step: 0.65, defaults: { face: '#f2efec', eye: '#e8b838', socket: '#1d1b20', inner: '#f0ece8', phone: '#e8e6e4' } });

// --- Goldenstar Keycap: Ace ----------------------------------------------------------------------------
// Caught in a yawn under a tall baseball cap pulled down to the nose: the head is the whole key, a shaggy muzzle as wide
// as the cap, eyes shut, and squeezed in below it one paw up and the other arm across the chest in its sleeve.

const ACE_BRIM = [0, 0.15, 0.7, 0.12, 0.4, 0.12, 0.64, 0.12, 0.74, 0.03, 0.46, 0.12, 0.95, -0.08, 0.2, 0.1];

model('1cc021b9', 'Goldenstar Keycap', 'Ace', 'body cap panel brim ear inner face nose eye mouth tongue paw bean sleeve cuff', { panel: 'cap', brim: 'cap', ear: 'face', inner: 'ear', paw: 'face', bean: 'tongue', sleeve: 'body', cuff: 'sleeve' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.36, 1.36, 0.12, 0.24), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (n < -0.6) return dist();
  // The fur: two heavy lobes under the nose, a small chin below the open mouth.
  if (v < 0.2) {
    const a = atan2(ax - 0.05, -0.06 - v), r = hypot(x, v + 0.06);
    let d = egg(x, v + 0.34, n - 0.16, 0.97, 0.54, 0.45);
    d = smin(d, egg(ax - 0.36, v + 0.38, n - 0.44, 0.4, 0.31, 0.28), 0.06);
    d = smin(d, egg(x, v + 0.84, n - 0.42, 0.34, 0.16, 0.2), 0.05);
    add(d - 0.017 * sin(a * 15 + 4 * sin(r * 8)) * smooth(0.1, 0.3, r), 6);
    if (n > 0.3) {
      carve(egg(x, v + 0.6, n - 0.72, 0.17, 0.26, 0.27), 0.03, 9);
      add(egg(x, v + 0.7, n - 0.54, 0.115, 0.14, 0.1), 10);
      add(egg(x, v + 0.08, n - 0.7, 0.15, 0.1, 0.11), 7);
      melt(egg(ax - 0.37, v + 0.07, n - 0.52, 0.18, 0.09, 0.08), 0.03, 6);
      add(tube(ax, v, n, [0.2, -0.11, 0.65, 0.035, 0.36, -0.16, 0.65, 0.05, 0.54, -0.13, 0.56, 0.035]), 8);
    }
  }
  if (v < -0.4) {
    // Sleeve on one side, a raised paw with its pads out on the other.
    add(tube(x, v, n, [0.1, -1.02, 0.34, 0.14, 0.46, -0.94, 0.42, 0.19, 0.86, -0.76, 0.28, 0.21]) - 0.012 * sin(x * 24), 13);
    add(egg(x - 0.74, v + 1.06, n - 0.28, 0.24, 0.1, 0.14), 11);
    add(limb(x, v, n, -0.2, -1.02, 0.32, -0.6, -0.98, 0.34, 0.12, 0.13), 13);
    add(box((x + 0.5) * 0.96 + (v + 0.98) * 0.28, v + 0.98, n - 0.34, 0.09, 0.15, 0.17, 0.05), 14);
    const u = (x + 0.8) * 0.85, w = (v + 0.8) * 0.85, h = (n - 0.42) * 0.85;
    add(egg(u, w, h, 0.21, 0.2, 0.15), 11);
    for (const [p, q] of [[-0.17, 0.05], [-0.07, 0.17], [0.07, 0.18], [0.18, 0.07]]) {
      add(ball(u - p, w - q, h - 0.04, 0.082), 11);
      add(egg(u - p, w - q, h - 0.11, 0.05, 0.055, 0.04), 12);
    }
    add(egg(u, w + 0.05, h - 0.13, 0.1, 0.08, 0.05), 12);
  }
  // The cap: six panels sewn together, a broad brim bent down at the sides, ears through the crown.
  if (v > -0.5) {
    add(smax(hypot(ax - 0.76, v - 1.0) - 0.22, abs(n - 0.06) - 0.12, 0.1), 4);
    paint(max(hypot(ax - 0.76, v - 1.0) - 0.13, -n), 5);
    const f = 0.6 + 0.12 * (0.9 - v);
    add(box(x, v - 0.59, n - 0.06, 0.93 - 0.06 * v, 0.49, 0.54 - 0.14 * x * x, 0.34), ax < f ? 2 : 1);
    if (dist() < 0.06 && n > 0 && v > 0.1) {
      const seam = min(ax, abs(ax - f));
      if (seam < 0.05) swell(-0.035 * smooth(0.035, 0, seam));
    }
    add(tube(ax, v, n, ACE_BRIM), 3);
  }
  return dist();
}, { step: 0.62, defaults: { face: '#f0ece6', nose: '#f0a090', eye: '#241f22', mouth: '#7c2c3c', tongue: '#ec9098' } });

// --- Goldenstar Keycap: Scoot --------------------------------------------------------------------------
// A duck in a horned baseball cap with a deep, heavy brim, big round eyes right under it, a broad fat bill turned
// down at the corners, a beard, and a spray can held up in each hand.

const SCOOT_BRIM = [0, 0.49, 0.76, 0.185, 0.34, 0.45, 0.74, 0.18, 0.6, 0.29, 0.6, 0.16, 0.76, 0.1, 0.42, 0.1];
const SCOOT_BILL = [0, -0.27, 0.74, 0.15, 0.24, -0.29, 0.73, 0.145, 0.44, -0.35, 0.62, 0.125, 0.6, -0.45, 0.48, 0.06];

model('9a0d88e9', 'Goldenstar Keycap', 'Scoot', 'body cap panel brim horn face rim eye glint bill beard hand can nozzle', { panel: 'cap', brim: 'cap', beard: 'face', can: 'body', rim: 'face', nozzle: 'can' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.2, 0.08, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n < -0.6) return dist();
  if (v < 0.4) {
    const tuft = 0.022 * sin(atan2(x, v - 0.1) * 26);
    add(egg(x, v + 0.18, n - 0.14, 0.88, 0.5, 0.4) - tuft * smooth(0.4, 0.7, ax), 5);
    if (v < -0.2) add(egg(x, v + 0.6, n - 0.32, 0.54, 0.3, 0.28) - 0.035 * sin(atan2(x, v + 0.1) * 24), 10);
    if (n > 0.2) {
      melt(egg(x, v - 0.06, n - 0.46, 0.14, 0.2, 0.18), 0.08, 5);
      add(egg(ax - 0.3, v - 0.09, n - 0.52, 0.225, 0.22, 0.09), 6);
      add(egg(ax - 0.29, v - 0.08, n - 0.58, 0.145, 0.15, 0.075), 7);
      paint(disc(x + (x < 0 ? 0.34 : -0.24), v - 0.14, 0.06), 8);
      // The bill, humped in the middle and hanging at the corners.
      add(tube(ax, v, n, SCOOT_BILL), 9);
      melt(egg(x, v + 0.19, n - 0.72, 0.24, 0.12, 0.13), 0.08, 9);
      carve(egg(ax - 0.08, v + 0.13, n - 0.85, 0.028, 0.03, 0.05), 0.02, 9);
      carve(tube(ax, v, n, [0, -0.36, 0.9, 0.015, 0.26, -0.4, 0.86, 0.015, 0.5, -0.47, 0.64, 0.015]), 0.03, 9);
    }
    // Cans, with fingers wrapped round them from the outside.
    const u = ax - 0.76, w = v + 0.34;
    add(smax(hypot(u, n - 0.42) - 0.15, abs(w) - 0.19, 0.04), 12);
    add(smax(hypot(u, n - 0.44) - 0.095, abs(w - 0.25) - 0.1, 0.03), 13);
    if (ax > 0.5) {
      add(egg(ax - 0.98, v + 0.46, n - 0.28, 0.12, 0.26, 0.18), 11);
      add(tube(ax, v, n, [1.0, -0.3, 0.32, 0.08, 0.98, -0.12, 0.44, 0.07, 0.9, 0.04, 0.5, 0.045]), 11);
      for (let i = 0; i < 2; i++) add(tube(ax, v, n, [1.0, -0.4 - i * 0.15, 0.36, 0.08, 0.92, -0.38 - i * 0.15, 0.56, 0.07, 0.76, -0.42 - i * 0.15, 0.6, 0.05]), 11);
    }
  }
  if (v > -0.2) {
    const f = 0.5 - 0.42 * (v - 0.4) * (v - 0.4);
    add(smin(box(x, v - 0.68, n - 0.04, 0.86, 0.42, 0.42, 0.36), egg(x, v - 0.64, n - 0.14, 0.78, 0.48, 0.58), 0.08), ax < f ? 2 : 1);
    if (dist() < 0.05 && n > 0 && abs(ax - f) < 0.04) swell(-0.03 * smooth(0.035, 0, abs(ax - f)));
    add(tube(ax, v, n, SCOOT_BRIM) + 0.02, 3);
    add(tube(ax, v, n, [0.62, 0.86, 0.3, 0.17, 0.74, 1.02, 0.44, 0.13, 0.77, 1.18, 0.54, 0.075, 0.71, 1.32, 0.58, 0.02]) - 0.01 * sin(v * 40), 4);
  }
  return dist();
}, { step: 0.62, defaults: { face: '#f4f0ea', eye: '#26242a', glint: '#f8f6f2', bill: '#f0a030', horn: '#f0a030', hand: '#f0a030' } });

// --- Goldenstar Keycap: Zed ----------------------------------------------------------------------------
// A hunter inside the head of an eagle. The beak hangs down between his eyes; below it a ridged mask with
// four claws set in it, plumes and fangs tied at the cheeks, and wings folded down both sides.

const ZED_MASK = [0, 0.3, 0.56, 0.2, 0.62, -0.28, 0.46, -0.7, 0.14, -0.98, 0, -1.0];
const ZED_SLIT = [0.06, -0.2, 0.2, -0.31, 0.46, -0.27, 0.58, -0.02, 0.4, -0.02, 0.18, -0.08];
const ZED_BEAK = [0, 0.56, 0.17, 0.48, 0.23, 0.26, 0.17, 0.06, 0.05, -0.18, 0, -0.24];

model('2deefa38', 'Goldenstar Keycap', 'Zed', 'body hood gaze beak mask slit eye stud plume wrap fang wing collar', { hood: 'body', wing: 'body', plume: 'beak', fang: 'beak', stud: 'gaze', collar: 'wrap', eye: 'fang' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.14, 0.1, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (dist() < 0.12 && n < 0.1) swell(0.09 * scales((ax > abs(y) ? y : x) + 5, z + 5, 0.34, 0.28) - 0.04);
  if (n < -0.6) return dist();
  // Wings: one long roll of quills at each side.
  if (v < 0.4) add(tube(ax, v, n, [0.92, 0.3, 0.06, 0.15, 0.96, -0.2, 0.06, 0.16, 0.92, -0.86, 0.06, 0.14]) - 0.03 * abs(sin((v - 0.5 * ax) * 15)), 11);
  if (v < 0.35) {
    add(tube(ax, v, n, [0, -0.98, 0.34, 0.1, 0.34, -0.9, 0.3, 0.1, 0.62, -0.7, 0.2, 0.1]) - 0.015 * sin(ax * 40), 12);
    add(smax(poly(ax, v, ZED_MASK), n - 0.6 + 0.42 * ax + 0.12 * max(0, -0.6 - v), 0.05), 4);
    if (n > 0.1) {
      carve(max(poly(ax, v, ZED_SLIT) - 0.03, 0.26 - n), 0.03, 5);
      add(egg((ax - 0.33) * 0.95 + (v + 0.16) * 0.3, (v + 0.16) * 0.95 - (ax - 0.33) * 0.3, n - 0.38, 0.18, 0.068, 0.07), 6);
      // Claws, two large and two small.
      const c = (px, py, r) => { const u = (ax - px) * 0.92 - (v - py) * 0.4, w = (v - py) * 0.92 + (ax - px) * 0.4; return egg(u, w, n - 0.52 + 0.42 * px, r, r * 1.65, 0.13); };
      add(c(0.36, -0.48, 0.115), 7);
      add(c(0.18, -0.71, 0.085), 7);
    }
    // Plumes at the cheek, then a binding, then a fang.
    add(egg(ax - 0.69, v + 0.28, n - 0.42, 0.145, 0.32, 0.12), 8);
    for (const [p, q] of [[0.58, 0.14], [0.74, 0.1], [0.9, 0.12]]) add(limb(ax, v, n, p, q + 0.12, 0.48 - 0.34 * (p - 0.5), p + 0.03, q - 0.14, 0.54 - 0.4 * (p - 0.5), 0.115, 0.035), 8);
    add(limb(ax, v, n, 0.67, -0.54, 0.4, 0.66, -0.7, 0.4, 0.125, 0.12) - 0.012 * sin(v * 60), 9);
    add(limb(ax, v, n, 0.66, -0.72, 0.4, 0.62, -1.0, 0.4, 0.1, 0.025), 10);
  }
  if (v > -0.3) {
    // The eagle: feathers combed back from the beak, a brow over each eye.
    const r = hypot(x, v - 0.3), a = atan2(ax, v - 0.2);
    if (v > 0.0) {
      add(egg(x, v - 0.62, n - 0.1, 0.96, 0.46, 0.46) - 0.085 * scales(a * 1.0 + 5, r + 5, 0.33, 0.27) + 0.04, 1);
      melt(limb(ax, v, n, 0.13, 0.64, 0.62, 0.66, 0.84, 0.42, 0.11, 0.1), 0.05, 1);
      melt(limb(ax, v, n, 0.24, 0.36, 0.58, 0.62, 0.46, 0.42, 0.09, 0.09), 0.05, 1);
      for (const [p, q, s, t] of [[0.56, 0.36, 0.62, 0.06], [0.74, 0.4, 0.84, 0.12], [0.88, 0.46, 1.02, 0.24]]) add(limb(ax, v, n, p, q, 0.42 - 0.3 * (p - 0.5), s, t, 0.44 - 0.4 * (p - 0.5), 0.13, 0.03), 1);
      const u = (ax - 0.36) * 0.92 + (v - 0.53) * 0.4, w = (v - 0.53) * 0.92 - (ax - 0.36) * 0.4;
      carve(egg(u, w, n - 0.66, 0.18, 0.085, 0.14), 0.03, 5);
      add(egg(u, w, n - 0.54, 0.15, 0.08, 0.08), 2);
    }
    add(smax(poly(ax, v, ZED_BEAK) - 0.03, n - 0.95 + 0.8 * ax + 0.5 * max(0, v - 0.2), 0.08) * 0.8, 3);
    if (n > 0.6) carve(egg(ax - 0.12, v - 0.26, n - 0.83, 0.025, 0.04, 0.05), 0.02, 3);
  }
  return dist();
}, { step: 0.5, defaults: { slit: '#1f1b20', gaze: '#d83030' } });

// --- Goldenstar Keycap: Mandril ------------------------------------------------------------------------
// A mandrill roaring so wide that the man inside looks out of its throat: long fangs above, short ones
// below, blocks at the corners of the mouth, chains from the ears, and four cut stones on the chest.

const MDR_MANE = [0.86, 0.5, 0.06, 0.16, 0.74, 0.0, 0.3, 0.2, 0.58, -0.5, 0.38, 0.18, 0.3, -0.92, 0.36, 0.14, 0, -1.02, 0.36, 0.12];
const MDR_LIP = [0, 0.44, 0.74, 0.11, 0.24, 0.41, 0.7, 0.11, 0.42, 0.26, 0.6, 0.11, 0.49, 0.02, 0.48, 0.09];

model('49f8a243', 'Goldenstar Keycap', 'Mandril', 'body hide lip nose swirl eye gum face mouth tooth fang bar link gem', { lip: 'hide', swirl: 'nose', gum: 'face', fang: 'tooth', link: 'bar', gem: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.18, 1.16, 0.16, 0.18), v > 0.5 ? 1 : 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (n < -0.6) return dist();
  // Skin drawn tight round the open mouth, grooved like a drum.
  const t = atan2(ax, v + 0.35);
  add(tube(ax, v, n, MDR_MANE) - 0.012 * sin(t * 44) * smooth(0.56, 0.68, hypot(ax, v + 0.35)) * smooth(-0.62, -0.4, v), 1);
  if (v > 0.2) {
    melt(egg(x, v - 0.62, n - 0.12, 0.82, 0.42, 0.42), 0.08, 1);
    melt(limb(ax, v, n, 0, 0.9, 0.46, 0.6, 0.98, 0.32, 0.12, 0.11), 0.06, 1);
    carve(egg(ax - 0.47, v - 0.83, n - 0.54, 0.18, 0.09, 0.15), 0.04, 8);
    add(egg((ax - 0.46) * 0.97 + (v - 0.83) * 0.25, (v - 0.83) * 0.97 - (ax - 0.46) * 0.25, n - 0.44, 0.13, 0.075, 0.09), 5);
  }
  if (n > 0) {
    // The throat, and in it a man's face: nose, pale open lips, teeth in front of his chin.
    const e = disc(x * (1 - 0.12 * v), v + 0.28, 0.46, 0.76);
    carve(max(e, 0.12 - n), 0.05, 8);
    if (v < 0.5) {
      add(smax(egg(x, v + 0.36, n - 0.06, 0.45, 0.76, 0.32), e, 0.02), 7);
      melt(limb(x, v, n, 0, 0.12, 0.36, 0, -0.18, 0.49, 0.06, 0.11), 0.05, 7);
      carve(egg(x, v + 0.52, n - 0.44, 0.19, 0.07, 0.16), 0.03, 8);
      add(tube(ax, v, n, [0, -0.4, 0.46, 0.05, 0.14, -0.41, 0.44, 0.045, 0.22, -0.45, 0.4, 0.03]), 10);
      add(tube(ax, v, n, [0, -0.63, 0.47, 0.06, 0.12, -0.62, 0.45, 0.05, 0.2, -0.57, 0.4, 0.03]), 10);
      add(tube(ax, v, n, [0, -0.96, 0.44, 0.09, 0.2, -0.88, 0.42, 0.09, 0.34, -0.7, 0.4, 0.06]), 6);
      add(egg(every(x, 3, 0.11), v + 0.9, n - 0.54, 0.055, 0.075, 0.055), 10);
      add(limb(ax, v, n, 0.32, -0.8, 0.48, 0.34, -0.67, 0.55, 0.1, 0.055), 10);
    }
    // The snout, thrown right back over it.
    if (v > -0.4) {
      const u = v - 0.16;
      add(tube(ax, u, n, MDR_LIP), 2);
      add(tube(ax, u, n, [0, 0.31, 0.7, 0.08, 0.2, 0.27, 0.68, 0.08, 0.32, 0.14, 0.6, 0.06]), 6);
      add(egg(ax - 0.28, u - 0.56, n - 0.58, 0.19, 0.13, 0.17) - 0.02 * sin(hypot(ax - 0.36, u - 0.46) * 52), 4);
      add(smin(egg(x, u - 0.6, n - 0.68, 0.14, 0.14, 0.17), egg(ax - 0.1, u - 0.56, n - 0.75, 0.095, 0.09, 0.1), 0.04), 3);
      carve(ball(ax - 0.085, u - 0.53, n - 0.86, 0.04), 0.02, 8);
      add(egg(every(x, 4, 0.11), u - 0.21, n - 0.74, 0.055, 0.08, 0.06), 9);
      add(tube(ax, u, n, [0.31, 0.2, 0.68, 0.105, 0.34, 0.0, 0.76, 0.095, 0.31, -0.18, 0.79, 0.065, 0.27, -0.3, 0.78, 0.025]), 9);
      add(box((ax - 0.66) * 0.98 + (u + 0.02) * 0.2, (u + 0.02) * 0.98 - (ax - 0.66) * 0.2, n - 0.52, 0.19, 0.1, 0.1, 0.025), 11);
    }
  }
  // Chains of cut links, and the stones.
  if (ax < 0.4) return dist();
  if (v > -0.1) for (const [p, q, a, b, h] of [[0.92, 0.78, 0.8, 0.6, 0.2], [0.98, 0.5, 0.96, -0.28, 0.24], [0.88, 0.24, 0.8, 0.6, 0.36]]) {
    const u = (ax - p) * a + (v - q) * b, w = (v - q) * a - (ax - p) * b;
    add(max(box(u, w, n - h, 0.1, 0.18, 0.1, 0.03), 0.028 - hypot(u, max(0, abs(w) - 0.05))), 12);
  }
  else for (const [p, q, s, w] of [[0.9, -0.5, 1.02, -0.4], [0.66, -0.9, 0.82, -1.0]]) add(max(limb(ax, v, n, p, q, 0.2, s, w, 0.4, 0.17, 0.02), abs(ax - p + (v - q) * 0.4) - 0.13), 13);
  return dist();
}, { step: 0.6, defaults: { tooth: '#f2ece0', fang: '#f2ece0', mouth: '#251a1c', eye: '#c83038' } });

// --- Goldenstar Keycap: Anatomy Unikorn ----------------------------------------------------------------
// The plush unicorn cut down the middle: shining eye and smooth nose on the left; on the right a doll
// with a button for an eye and stitches along the muzzle. Horn, mane, and two round hooves held up.

const AUNI_LEFT = [
  [-0.06, 0.78, 0.56, 0.17, -0.34, 0.74, 0.62, 0.17, -0.64, 0.62, 0.54, 0.15, -0.88, 0.4, 0.36, 0.05],
  [-0.06, 0.94, 0.36, 0.18, -0.44, 0.92, 0.38, 0.18, -0.82, 0.7, 0.26, 0.16, -1.0, 0.42, 0.1, 0.08],
];
const AUNI_RIGHT = [
  [0.14, 0.88, 0.48, 0.19, 0.44, 0.84, 0.56, 0.2, 0.68, 0.66, 0.54, 0.14, 0.64, 0.5, 0.58, 0.04],
  [0.08, 0.78, 0.58, 0.15, 0.2, 0.62, 0.68, 0.14, 0.34, 0.46, 0.64, 0.04],
  [0.3, 0.94, 0.26, 0.17, 0.7, 0.8, 0.26, 0.17, 0.92, 0.52, 0.1, 0.1],
];

model('3a19065b', 'Goldenstar Keycap', 'Anatomy Unikorn', 'body right mane curl horn ear inner muzzle snout eye glint button cross hoof line ring', { right: 'body', curl: 'mane', snout: 'muzzle', ear: 'mane', hoof: 'muzzle', ring: 'button' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, left = x < 0;
  begin();
  add(wedge(x, y, z, 0.92, 0.3, 1.16, 0.2, 0.26), left ? 0 : 1);
  if (dist() > 0.8) return dist() - 0.6;
  if (n < -0.6) return dist();
  melt(box(x, v - 0.06, n - 0.06, 0.92, 0.78, 0.47, 0.44), 0.06, left ? 0 : 1);
  if (n > 0) {
    if (v < 0.2) {
      add(box(x, v + 0.4, n - 0.26, 0.78, 0.34, 0.4 - 0.12 * x * x, 0.27), left ? 7 : 8);
      carve(egg(ax - 0.3, v + 0.26, n - 0.68, 0.045, 0.055, 0.08), 0.03, 14);
      if (left) carve(tube(x, v, n, [-0.44, -0.6, 0.56, 0.02, -0.26, -0.55, 0.62, 0.022, -0.06, -0.6, 0.63, 0.02]), 0.02, 14);
      else {
        // Stitches: one long thread with short ones across it.
        const s = v + 0.12 + 0.12 * x * x;
        if (x > 0.05 && dist() < 0.05) paint(min(max(abs(v + 0.56 - 0.2 * x * x) - 0.02, x - 0.66), max(abs(abs(x * 6.5 - floor(x * 6.5)) - 0.5) * 0.3 - 0.03, abs(v + 0.56 - 0.2 * x * x) - 0.08, x - 0.66)), 14);
        carve(max(abs(s) - 0.012, 0.3 - n), 0.02, 14);
      }
    }
    const u = ax - 0.52, w = v - 0.2;
    if (left) {
      add(egg(u, w + 0.02, n - 0.48, 0.185, 0.24, 0.12), 9);
      paint(min(disc(x + 0.46, w - 0.07, 0.065, 0.075), max(disc(x + 0.52, w + 0.02, 0.13, 0.18), -disc(x + 0.5, w - 0.03, 0.14, 0.18))), 10);
    } else {
      // A ring round a hollow, with the button sewn in by a cross.
      add(hypot(disc(u, w, 0.18, 0.21), n - 0.5) - 0.055, 15);
      add(egg(u, w, n - 0.47, 0.17, 0.2, 0.09), 11);
      paint(max(min(abs(u + w * 0.8), abs(u - w * 0.8)) - 0.032, hypot(u, w) - 0.12, 0.3 - n), 12);
    }
    // The cut.
    if (ax < 0.03 && dist() < 0.05 && v < 0.6) swell(-0.05 * smooth(0.03, 0, ax));
  }
  if (v > -0.7) {
    const comb = 0.022 * sin((v + 0.42 * ax + 0.3 * x * x) * 26);
    let d = smax(egg(x, v - 0.86, n + 0.02, 0.92, 0.3, 0.42), 0.6 - v, 0.05);
    for (const l of left ? AUNI_LEFT : AUNI_RIGHT) d = min(d, tube(x, v, n, l));
    d = min(d, tube(ax, v, n, [0.88, 0.54, 0.1, 0.18, 1.0, 0.18, 0.06, 0.18, 1.0, -0.2, 0.04, 0.15, 0.96, -0.52, 0.06, 0.05]));
    add(d - comb, left ? 2 : 3);
    const e = poly(ax, v, [0.62, 0.88, 0.88, 0.8, 0.85, 1.03]) - 0.12;
    add(smax(e, abs(n - 0.28) - 0.13, 0.09), 5);
    paint(max(e + 0.1, -n), 6);
    add(limb(x, v, n, 0, 0.84, 0.58, 0, 1.3, 0.7, 0.16, 0.035) - 0.018 * sin(v * 34 + 5 * x), 4);
  }
  if (v < -0.3) {
    const u = ax - 0.78, w = v + 0.72;
    add(limb(ax, v, n, 0.7, -0.84, 0.2, 0.78, -0.74, 0.44, 0.2, 0.16), left ? 0 : 1);
    add(smax(hypot(u, w) - 0.21, abs(n - 0.48) - 0.1, 0.08), 13);
    carve(max(min(abs(u + w * 0.5), abs(w - u * 0.5)) - 0.012, hypot(u, w) - 0.14, 0.5 - n), 0.03, 14);
    add(egg(ax - 0.26, v + 0.96, n - 0.26, 0.24, 0.13, 0.2), left ? 0 : 1);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#211d24', glint: '#f8f6f4', button: '#5c5860', cross: '#f0eeec', line: '#241d22', horn: '#f0c050' } });

// --- Goldenstar Keycap: Nawa ---------------------------------------------------------------------------
// A narwhal the shape of a tall, plump pillow, its face in the upper half, dressed for the islands: a twisted horn, a bow, round eyes, a small
// cat's mouth, two scallop shells and a string of flowers over a skirt of leaves.

/** Two scallops side by side, ribbed from the hinge at the bottom. */
const nawaShell = (u, w, n, lean) => {
  const p = u - lean * w, a = atan2(p, w + 0.27);
  return egg(p, w, n, 0.225, 0.23, 0.16) - 0.034 * abs(cos(a * 6)) * smooth(-0.24, 0, w);
};

const nawaFlower = (u, w, n, r, turn = 0) => {
  const t = atan2(w, u) + turn, h = hypot(u, w);
  return smax(h - r * (0.84 + 0.2 * abs(cos(t * 3))), abs(n - 0.25 * h) - 0.055, 0.05) * 0.85;
};

const NAWA_FLOWERS = [[-0.59, -0.78, 0.205], [-0.2, -0.87, 0.2], [0.2, -0.87, 0.2], [0.59, -0.78, 0.205]];

model('7905c1a1', 'Goldenstar Keycap', 'Nawa', 'body horn eye glint rim mark bow knot shell flower pistil leaf skirt fin', { rim: 'body', knot: 'bow', skirt: 'leaf', fin: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.46, 1.34, 0.3, 0.3), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (n < -0.6) return dist();
  melt(box(x, v - 0.03, n - 0.02, 0.92, 0.92, 0.42, 0.42), 0.1, 0);
  // Fins hang down like little arms.
  add(smax(tube(ax, v, n, [0.86, -0.3, 0.2, 0.13, 0.98, -0.52, 0.26, 0.14, 1.05, -0.78, 0.3, 0.06]), abs(n - 0.26) - 0.1, 0.06), 13);
  if (n > 0) {
    if (v > -0.2) {
      const u = ax - 0.34, w = v - 0.3;
      add(egg(u, w, n - 0.41, 0.235, 0.24, 0.09), 4);
      add(egg(u, w, n - 0.45, 0.17, 0.175, 0.08), 2);
      paint(min(disc(x + (x < 0 ? 0.38 : -0.3), v - 0.37, 0.07), disc(x + (x < 0 ? 0.27 : -0.41), v - 0.21, 0.036)), 3);
      melt(egg(ax - 0.07, v - 0.02, n - 0.4, 0.1, 0.075, 0.07), 0.04, 0);
      add(tube(ax, v, n, [0, 0.0, 0.48, 0.024, 0.08, -0.055, 0.47, 0.026, 0.19, -0.01, 0.44, 0.024]), 5);
      if (dist() < 0.03) for (let i = 0; i < 2; i++) paint(line(ax, v, 0.56 + i * 0.1, -0.06, 0.62 + i * 0.1, 0.02, 0.017), 5);
    }
    if (v < 0) {
      add(egg(x, v + 1.03, n - 0.28, 0.66, 0.17, 0.2) - 0.03 * sin(x * 22 + 3 * sin(v * 14)), 12);
      add(nawaShell((ax - 0.27) * 0.92, (v + 0.44) * 0.92, (n - 0.44) * 0.92, 0.24), 8);
      for (const [p, q, r] of NAWA_FLOWERS) { add(nawaFlower(x - p, v - q, n - 0.54 + 0.2 * p * p, r, p * 3), 9); add(ball(x - p, v - q, n - 0.58 + 0.2 * p * p, 0.065), 10); }
      add(limb(ax, v, n, 0.72, -0.66, 0.4, 0.88, -0.55, 0.38, 0.06, 0.05), 11);
    }
  }
  if (v > 0.4) {
    add(limb(x, v, n, 0, 0.8, 0.38, 0, 1.12, 0.62, 0.22, 0.06) - 0.016 * sin((v + n) * 32 + 4 * x), 1);
    // The bow, tied at one corner.
    const u = (x - 0.64) * 0.86 - (v - 0.88) * 0.5, w = (v - 0.88) * 0.86 + (x - 0.64) * 0.5, au = abs(u);
    add(smax((abs(w) - 0.05 - 0.5 * au) * 0.88, smax(au - 0.26, abs(n - 0.34) - 0.1, 0.06), 0.06), 6);
    add(egg(u, w, n - 0.38, 0.085, 0.1, 0.12), 7);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#26232a', glint: '#f8f6f4', mark: '#5a4a50' } });

// --- Goldenstar Keycap: Anatomy Nawa -------------------------------------------------------------------
// The narwhal cut down the middle. Left, the whale with its fin, a shell and its flowers; right, a bare
// skull with a hollow eye, the hide standing round it as a rim, and ribs rolled up below.

model('8678feb6', 'Goldenstar Keycap', 'Anatomy Nawa', 'body right rim horn eye glint socket pupil mark shell scallop flower pistil leaf rib roll hem', { right: 'body', rim: 'right', scallop: 'shell', rib: 'rim', roll: 'rib', hem: 'roll' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, left = x < 0;
  begin();
  add(wedge(x, y, z, 0.92, 0.3, 1.22, 0.28, 0.26), left ? 0 : 2);
  if (dist() > 0.8) return dist() - 0.6;
  if (n < -0.6) return dist();
  if (left) {
    melt(box(x, v + 0.02, n - 0.02, 0.9, 0.88, 0.42, 0.36), 0.08, 0);
    add(smax(tube(x, v, n, [-0.86, -0.2, 0.2, 0.14, -1.0, -0.46, 0.26, 0.13, -1.12, -0.74, 0.3, 0.035]), abs(n - 0.26) - 0.1, 0.06), 0);
  } else {
    // The hide ends in a lip; the skull stands a little proud of it.
    add(hypot(rect(x, v, 0.96, 0.94, 0.34), n - 0.12) - 0.08, 2);
    add(smax(box(x, v - 0.05, n - 0.08, 0.92, 0.84, 0.4, 0.34), -x, 0.02), 1);
  }
  if (n > 0) {
    if (v > -0.2) {
      const u = ax - 0.38, w = v - 0.3;
      if (left) {
        add(egg(u, w, n - 0.42, 0.195, 0.2, 0.08), 4);
        paint(min(disc(x + 0.33, w - 0.07, 0.065), max(disc(x + 0.38, w, 0.145), -disc(x + 0.36, w - 0.045, 0.145))), 5);
        melt(egg(x + 0.08, v - 0.02, n - 0.44, 0.14, 0.12, 0.13), 0.05, 0);
        if (dist() < 0.03) for (let i = 0; i < 2; i++) paint(line(ax, v, 0.56 + i * 0.1, -0.06, 0.64 + i * 0.1, 0.0, 0.017), 8);
      } else {
        melt(hypot(hypot(u, w) - 0.21, n - 0.44) - 0.06, 0.04, 1);
        carve(egg(u, w, n - 0.56, 0.19, 0.19, 0.2), 0.03, 6);
        add(ball(u, w, n - 0.37, 0.14), 7);
        carve(tube(x, v, n, [0.04, -0.04, 0.47, 0.018, 0.16, -0.08, 0.48, 0.02, 0.3, -0.03, 0.48, 0.018]), 0.02, 8);
      }
    }
    if (ax < 0.03 && dist() < 0.05) swell(-0.05 * smooth(0.03, 0, ax));
    if (v < 0) {
      if (left) {
        add(egg(x + 0.3, v + 0.92, n - 0.26, 0.36, 0.17, 0.2) - 0.03 * sin(x * 22 + 3 * sin(v * 14)), 13);
        for (const [p, q, r] of [[-0.47, -0.64, 0.215], [-0.1, -0.74, 0.2]]) { add(nawaFlower(x - p, v - q, n - 0.54, r, p * 3), 11); add(ball(x - p, v - q, n - 0.59, 0.07), 12); }
        add(limb(x, v, n, -0.62, -0.5, 0.44, -0.8, -0.38, 0.42, 0.065, 0.055), 13);
      } else {
        // Ribs: three fat rolls, each shorter than the one above.
        for (let i = 0; i < 3; i++) add(tube(x, v, n, [0.1, -0.7 - i * 0.12, 0.42, 0.075, 0.44, -0.68 - i * 0.13, 0.42, 0.085, 0.78 - i * 0.04, -0.54 - i * 0.14, 0.28, 0.08, 0.92 - i * 0.04, -0.46 - i * 0.14, 0.08, 0.06]), 14 + i);
      }
      add(nawaShell(x + 0.18, v + 0.32, n - 0.5, -0.25), 9);
      add(nawaShell((x - 0.28) * 0.8 - (v + 0.34) * 0.6, (v + 0.34) * 0.8 + (x - 0.28) * 0.6, n - 0.5, 0), 10);
    }
  }
  if (v > 0.4) add(limb(x, v, n, 0, 0.74, 0.4, 0, 1.12, 0.7, 0.18, 0.05) - 0.016 * sin((v + n) * 32 + 4 * x), 3);
  return dist();
}, { step: 0.62, defaults: { eye: '#26232a', glint: '#f8f6f4', socket: '#2a262c', pupil: '#3c383e', mark: '#4a3c42' } });
