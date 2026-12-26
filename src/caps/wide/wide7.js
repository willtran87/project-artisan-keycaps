// The wide caps of two makers whose archive page holds all sorts of one-off caps. Nothing else on those pages
// is modelled, so these bring materials and colorways of their own. See wide.js for how a scene works.

import { add, ball, begin, box, carve, clamp, dist, egg, limb, melt, paint, rect, disc, smax, swell, tube } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { bar, long, wide } from './wide.js';

const { abs, cos, hypot, max, min, sin, sqrt } = Math;

export const MATCHED38 = {};

/** What a scene for one of these is made of, instead of the parts of a stand-in. */
const made = (mats, fallback, step) => ({ mats: mats.split(' '), fallback, defaults: {}, step });

// --- 2Tcraft: Doxie ---
// A dachshund on its back in a hot dog bun: its head at the right end, a line of sauce on its belly, lettuce down
// both sides and the soles of its hind paws at the left end.

wide('k1fd744a', (h) => {
  const e = h - 0.86;                                     // where the head is
  return (x, y, z) => {
    const ay = abs(y);
    begin();
    add(box(x, y, z - 0.42, h - 0.06, 0.97, 0.42, 0.4), 4);
    melt(limb(x, ay, z, -h + 0.5, 0.7, 0.66, h - 0.6, 0.7, 0.66, 0.3), 0.1, 4);
    if (dist() > 1.3) return dist() - 1.1;
    // Lettuce between the dog and the bun, in small folds.
    const fold = 0.06 * sin(x * 13 + (y > 0 ? 2 : 0));
    add(max(hypot(ay - 0.56 - fold, max(0, abs(z - 0.92) - 0.13)) - 0.06, abs(x + 0.3) - h + 1.12) * 0.7, 5);
    // The dog, and the pale patch on its belly.
    add(limb(x, y, z, -h + 0.62, 0, 0.84, e - 0.2, 0, 0.86, 0.5, 0.48), 0);
    if (dist() < 0.05 && rect(x + 0.42, y, h - 1.2, 0.27, 0.2) < 0 && z > 1) { paint(-1, 2); swell(0.015); }
    melt(limb(x, y, z, -h + 0.55, -0.3, 0.72, -h + 0.8, -0.66, 0.86, 0.09, 0.05), 0.04, 0);
    // Sauce, squeezed out from side to side.
    const k = 7.2, s = (y - 0.2 * sin(k * x)) / sqrt(1 + (0.2 * k * cos(k * x)) ** 2);
    add(max(hypot(s, z - 1.36 + 0.3 * y * y) - 0.095, abs(x + 0.42) - h + 1.34) * 0.85, 3);
    // Hind paws with their soles up, and front paws over the edge of the lettuce.
    const px = x + h - 0.52, py = ay - 0.56;
    const paw = egg(px, py, z - 1.02, 0.27, 0.27, 0.24);
    add(paw, 1);
    if (paw < 0.04 && z > 1.05) {
      const v = y > 0 ? py : -py;                         // toes away from you on both
      if (min(disc(px + 0.02, v + 0.06, 0.1, 0.085), hypot(px + 0.15, v - 0.09) - 0.042, hypot(px + 0.02, v - 0.14) - 0.045, hypot(px - 0.12, v - 0.09) - 0.042) < 0) { paint(-1, 9); swell(0.02); }
    }
    const fx = x - e + 0.6, front = egg(fx, ay - 0.6, z - 1.08, 0.2, 0.19, 0.2);
    add(front, 1);
    if (front < 0.03 && fx < 0.02 && min(abs(ay - 0.54), abs(ay - 0.67)) < 0.014) swell(-0.035);
    // The head, looking up over its nose, with an ear down each side.
    const X = x - e;
    add(egg(X - 0.1, y, z - 1.16, 0.62, 0.6, 0.58), 0);
    melt(egg(X - 0.2 - 0.15 * (0.8 - z), ay - 0.68 - 0.1 * (1 - z), z - 0.8, 0.36, 0.13, 0.52), 0.05, 0);
    melt(egg(X + 0.38, y, z - 1.38, 0.27, 0.3, 0.25), 0.06, 1);
    if (hypot(X, y, z - 1.4) < 0.9) {
      add(egg(X + 0.4, y, z - 1.62, 0.13, 0.17, 0.1), 8);
      carve(limb(X, y, z, -0.6, 0, 1.52, -0.66, 0, 1.36, 0.018), 0.02, 8);
      const eye = ball(X + 0.05, ay - 0.31, z - 1.58, 0.155);
      add(eye, 6);
      if (eye < 0.02) {
        const a = X + 0.09, b = ay - 0.31;
        if (hypot(a, b) < 0.125) paint(-1, 7);
        if (hypot(a - 0.045, y - (y > 0 ? 0.31 : -0.31) - 0.045) < 0.042 || hypot(a + 0.05, y - (y > 0 ? 0.31 : -0.31) + 0.03) < 0.022) paint(-1, 6);
      }
      add(egg(X - 0.22, ay - 0.17, z - 1.71, 0.085, 0.07, 0.05), 1);
    }
    return dist();
  };
}, made('body tan belly sauce bun lettuce eye pupil nose pad', { tan: 'body', belly: 'tan', bun: 'tan', lettuce: 'bun', eye: 'belly', pupil: 'body', nose: 'pupil', pad: 'nose', sauce: 'bun' }, 0.7));

const doxie = (name, body, tan, belly, sauce, bun, pupil, nose, pad) => ({ name, finish: { body, tan, belly, sauce, bun, lettuce: '#3c9c24', eye: '#f4f2f0', pupil, nose, pad } });
MATCHED38.k1fd744a = [
  doxie('Black Doxie 2.25u', '#2c2b30', '#cf9468', '#dcaa80', '#d4222a', '#e08a24', '#1a191d', '#222126', '#2a292e'),
  doxie('Cream Doxie 2.25u', '#f2ebc8', '#f4eed0', '#f6f4f2', '#f4b41c', '#b87c44', '#1a191d', '#e8a0a8', '#eea4ac'),
  doxie('Chocolate Doxie 2.25u', '#64403a', '#c89468', '#d8b08c', '#f4c02c', '#e08c2c', '#1a191d', '#3a2826', '#3c2a28'),
  doxie('Red Doxie 2.25u', '#b45a34', '#c8784c', '#f0e8e0', '#cc2028', '#d8923c', '#1a191d', '#2c2426', '#33282a'),
];

// --- Azi Keycaps: Niguiri, and Koi spacebar ---
// A block of rice with a slice of salmon that hangs over it. And a clear space bar, black at one end and clouded
// white at the other, with four koi just under the surface.

const nigiri = (h) => (x, y, z) => {
  begin();
  add(long(x, y, z, h, 0.86, 0.14, 0, 0.72), 0);
  const Z = z - 0.98 + 0.12 * (x / h) ** 2 + 0.16 * y * y;
  const fish = box(x, y, Z, h + 0.02, 0.96, 0.32, 0.31);
  add(fish * 0.85, 1);
  if (dist() < 0.05 && fish * 0.85 <= dist() + 1e-6) {
    // Lines of fat, slanting across.
    const u = (x - 0.32 * y + 0.12 * y * y) / 0.62 + 0.5, k = abs(u - Math.round(u));
    if (k < 0.085 && y < 0.78 - 0.1 * Math.round(u)) { paint(-1, 2); swell(-0.012); }
    else swell(0.012 * (noise(x * 3, y * 3, z * 3, 4) - 0.5));
  }
  return dist();
};

const KOI = [[-4.75, 0.02, 1.15, 1], [-1.35, 0.1, -0.7, 1], [1.95, 0.05, -0.5, 0], [4.85, 0.12, -0.5, 0]];
const koiBar = (h) => (x, y, z) => {
  begin();
  add(bar(x, y, z, h, 0.76, 0.05, 0.05, 1.0), 0);
  if (dist() > 0.12) return dist();
  const n = noise(x * 1.6, y * 1.8, z * 1.8, 6) - 0.5, t = clamp((x + 1.5 + 1.5 * n) / 1.5);
  if (t < 0.45) paint(-1, 1); else if (t < 0.85 && noise(x * 5, y * 5, z * 5, 7) > 0.45) paint(-1, 4);
  for (const [cx, cy, turn, shown] of KOI) {
    if (abs(x - cx) > 0.75 || z < 0.8) continue;
    const c = cos(turn), s = sin(turn), a = (x - cx) * c + (y - cy) * s, b = (y - cy) * c - (x - cx) * s + 0.5 * a * a, w = z - 0.955;
    const body = egg(a - 0.04, b, w, 0.36, 0.105, 0.09), tail = egg(a + 0.42, b - 0.03, w, 0.16, 0.1 + 0.25 * max(0, -a - 0.36), 0.05), fins = egg(a - 0.12, abs(b) - 0.14, w, 0.07, 0.12, 0.045);
    const all = min(body, tail, fins);
    if (shown) add(smax(all, w - 0.09, 0.02) * 0.8, 2);
    // Deep in the white end you only see the red on their backs.
    if ((shown ? all < 0.03 : body < 0.03) && min(disc(a - 0.24, b, 0.1, 0.09), disc(a + 0.06, b + 0.02, 0.13, 0.08)) < (shown ? 0 : -0.005)) paint(-1, 3);
  }
  return dist();
};
wide('k29d404e3', (h, u) => (u === 1.25 ? nigiri(h) : koiBar(h)), made('body dark fish red smoke', { dark: 'body', fish: 'body', red: 'fish', smoke: 'body' }, 0.8));

MATCHED38.k29d404e3 = [
  { name: 'Koi spacebar (6.25u)', finish: { body: { c: '#dcdcd8', clear: 0.35 }, dark: { c: '#17171b', clear: 0.2 }, fish: '#f0ece6', red: '#e0401c', smoke: '#8c8c8c' } },
  { name: 'Niguiri (1.25u)', finish: { body: '#eceae6', dark: '#f0641c', fish: '#f8efe6', red: '#f0641c', smoke: '#f0641c' } },
];
