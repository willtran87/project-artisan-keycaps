// Sculpts modelled by eye from archive photos, like those in models14.js: the last of the archive, many of them
// mixed bags with a shape for each cap. This set is in models80.js to models89.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube,
} from '../../render/sdf.js';
import { every, square, hood, posts, strands, bones } from '../parts.js';
import { face, across, along } from '../art/faces.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { borrow } from '../borrow.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Creasi Workshop: shared by Lolita The Fallen Angel, Lolita Devil, Lolita vAme and Lolita Tibetan ------------
// All of them are a face looking out of a thick hood on a ribbed cloth key with a twisted cord round its foot.
// Quick forms of the basic shapes, curves that know how far along and to the side a point lies (locks, plaits),
// feathers, the twisted roll of fur or cloth round the face, and the face itself.

const h14Lerp = (a, b, t) => a + (b - a) * t;
const h14Len = (a, b, c = 0) => sqrt(a * a + b * b + c * c);
const h14Egg = (x, y, z, a, b, c) => {
  const p = x / a, q = y / b, r = z / c, k = sqrt(p * p + q * q + r * r);
  if (k < 1e-4) return -min(a, b, c);
  const s = p / a, t = q / b, w = r / c;
  return (k * (k - 1)) / sqrt(s * s + t * t + w * w);
};
let h14At = 0;
const h14Limb = (x, y, z, ax, ay, az, bx, by, bz, r1, r2 = r1) => {
  const a = bx - ax, b = by - ay, c = bz - az, px = x - ax, py = y - ay, pz = z - az;
  const t = clamp((px * a + py * b + pz * c) / (a * a + b * b + c * c)), i = px - a * t, j = py - b * t, k = pz - c * t;
  h14At = t;
  return sqrt(i * i + j * j + k * k) - r1 - (r2 - r1) * t;
};
/** A feather: thin at the root, full past the middle, pointed at the tip. */
const h14Leaf = (x, y, z, p, r) => { const d = h14Limb(x, y, z, p[0], p[1], p[2], p[3], p[4], p[5], 0), t = h14At; return (d - r * (t < 0.62 ? 0.55 + 0.73 * t : 1.003 * (1 - ((t - 0.62) / 0.4) ** 2))) * 0.85; };
/** A smooth curve through points x, v, n, radius; k pieces between two points. */
const h14Curve = (p, k = 3) => {
  const m = p.length / 4, q = [], s = [], at = (i, j) => p[clamp(i, 0, m - 1) * 4 + j];
  for (let i = 0; i < m - 1; i++) for (let u = 0; u < k; u++) { const t = u / k; q.push([0, 1, 2, 3].map((j) => { const a = at(i - 1, j), b = at(i, j), c = at(i + 1, j), d = at(i + 2, j); return j === 3 ? h14Lerp(b, c, t) : b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))); })); }
  q.push(p.slice(-4));
  const mid = [0, 1, 2].map((j) => { const l = q.map((e) => e[j]); return (max(...l) + min(...l)) / 2; });
  let r = 0, far = 0; for (const e of q) r = max(r, h14Len(e[0] - mid[0], e[1] - mid[1], e[2] - mid[2]) + e[3]);
  for (let i = 1; i < q.length; i++) { const [a, b, c, e] = q[i - 1], x = q[i][0] - a, y = q[i][1] - b, z = q[i][2] - c, l = h14Len(x, y, z); s.push(a, b, c, x, y, z, 1 / (l * l), e, q[i][3] - e, far, l, 1 / (h14Len(x, y) + 1e-6)); far += l; }
  return { s: Float64Array.from(s), x: mid[0], y: mid[1], z: mid[2], r, far };
};
let h14Far = 0, h14Lat = 0;
const h14Path = (x, y, z, { s }) => {
  let best = 9, at = 0, on = 0;
  for (let i = 0; i < s.length; i += 12) {
    const px = x - s[i], py = y - s[i + 1], pz = z - s[i + 2], a = s[i + 3], b = s[i + 4], c = s[i + 5];
    let t = (px * a + py * b + pz * c) * s[i + 6]; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const u = px - a * t, v = py - b * t, w = pz - c * t, d = sqrt(u * u + v * v + w * w) - s[i + 7] - s[i + 8] * t;
    if (d < best) { best = d; at = i; on = t; }
  }
  h14Far = s[at + 9] + s[at + 10] * on; h14Lat = ((x - s[at]) * s[at + 4] - (y - s[at + 1]) * s[at + 3]) * s[at + 11];
  return best;
};
const h14Near = (d) => d < dist() + 0.06;
/** True when a curve is too far away to matter here; a far one only counts as its ball. */
const h14Skip = (x, v, n, c, m) => { const a = x - c.x, b = v - c.y, e = n - c.z, g = sqrt(a * a + b * b + e * e) - c.r; if (g > dist()) return true; if (g > 0.12) { add(g, m); return true; } return false; };
/** A lock of hair: grooves run along it. */
const h14Lock = (x, v, n, c, m, deep = 0.018, fine = 40) => { if (h14Skip(x, v, n, c, m)) return; const d = h14Path(x, v, n, c); add(d < 0.06 && deep ? d + deep * cos(h14Lat * fine) : d, m); };
/** A plait (side 0) or a twisted cord (side 1). */
const h14Cord = (x, v, n, c, m, pitch = 0.13, side = 0, deep = 0.045) => { if (h14Skip(x, v, n, c, m)) return; const d = h14Path(x, v, n, c); if (d > 0.08) return add(d, m); const f = (h14Far + 0.8 * (side ? h14Lat : abs(h14Lat))) / pitch, g = 2 * abs(f - floor(f) - 0.5); add(d + deep * g * g, m); };
/** The key: ribbed cloth (0) and a twisted cord round its foot (m). */
const h14Key = (x, y, z, m) => {
  add(wedge(x, y, z, 0.88, 0.24, 1.14, 0.14, 0.2), 0);
  if (dist() < 0.05) swell(0.014 * cos(z * 58));
  if (z < 0.4) add(smax(rect(x, y, 0.98, 0.98, 0.28), abs(z - 0.13) - 0.13, 0.05), 0);
  if (z < 0.4) { const d = h14Len(rect(x, y, 0.98, 0.98, 0.3), z - 0.09) - 0.075; if (d < 0.1) { const f = ((abs(x) > abs(y) ? y * sign(x) : -x * sign(y)) + 0.7 * (z - 0.09)) / 0.13, g = 2 * abs(f - floor(f) - 0.5); add(d + 0.03 * g * g, m); } }
};
/** A twisted roll round the face: k tufts, tw how far they wind round the roll. */
const h14Roll = (x, v, n, { cx = 0, cv = -0.03, a = 0.72, b = 0.82, nz = 0.36, r = 0.21, k = 15, tw = 0.6, deep = 0.11, fine = 0.016, bow = 0.22, wild = 0.3 }, m) => {
  const q = rect(x - cx, v - cv, a, b, a * 0.78), h = n - nz + bow * x * x, t = h14Len(q, h) - r;
  if (t > 0.12) return add(t * 0.9, m);
  const p = atan2(q, h), w = atan2(v - cv, x - cx), f = (w * k) / (2 * PI) + tw * p + wild * (0.5 * sin(w * 5) + sin(p * 2 + w * 3)), g = 2 * abs(f - floor(f) - 0.5);
  add((t + deep * g * g * g + (fine && fine * cos((f - 0.2 * p) * 2 * PI * 3))) * 0.85, m);
};
/** A face without paint: eyes on v = 0.1 at e to each side, chin at -0.62. */
const h14Face = (u, v, n, m, e = 0.24) => {
  const a = abs(u);
  add(h14Egg(u, v - 0.12, n - 0.04, 0.5, 0.56, 0.42), m);
  melt(h14Egg(u, v + 0.3, n - 0.12, 0.35, 0.33, 0.33), 0.24, m);
  if (n < 0.2) return;
  if (e) carve(h14Egg(a - e, v - 0.12, n - 0.58, 0.17, 0.09, 0.13), 0.08, m);
  melt(h14Limb(u, v, n, 0, 0.1, 0.43, 0, -0.09, 0.51, 0.035, 0.07), 0.08, m);
  melt(h14Egg(u, v + 0.31, n - 0.43, 0.13, 0.075, 0.08), 0.06, m);
};
const h14Lips = (u, v, k = 1) => min(max(disc(abs(u) - 0.045 * k, v + 0.27, 0.085 * k, 0.04 * k), abs(u) - 0.13 * k), disc(u, v + 0.335, 0.095 * k, 0.05 * k));
/** A painted stroke through points x, v, x, v, … */
const h14Stroke = (x, v, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };
/** The banded roll round the neck, in two colours by turns. */
const h14NeckC = h14Curve([-0.56, -0.3, 0.12, 0.1, -0.42, -0.56, 0.24, 0.11, -0.16, -0.72, 0.32, 0.115, 0.16, -0.72, 0.32, 0.115, 0.42, -0.56, 0.24, 0.11, 0.56, -0.3, 0.12, 0.1]);
const h14Neck = (x, v, n, m, m2, w = 0.13, slim = 0) => { if (h14Skip(x, v, n, h14NeckC, m)) return; const d = h14Path(x, v, n, h14NeckC), f = h14Far / w, g = f - floor(f); add((d < 0.06 ? d + 0.02 * cos(g * 2 * PI) + 0.006 * cos(g * 6 * PI) : d) + slim, floor(f) & 1 ? m2 : m); };

// --- Creasi Workshop: Lolita The Fallen Angel -------------------------------------------------------------------
// A blindfolded face in a fur-trimmed hood. One big wing is folded down the left side of the key, the other lies over
// the right back corner; a plait hangs beside the cheek.

const h14Braid = h14Curve([-0.14, 0.66, 0.5, 0.07, -0.34, 0.54, 0.56, 0.09, -0.48, 0.32, 0.56, 0.1, -0.54, 0.02, 0.54, 0.095, -0.53, -0.28, 0.5, 0.085, -0.42, -0.54, 0.46, 0.05]);
const h14Hair = [[-0.34, 0.4, 0.56, 0.05, -0.06, 0.42, 0.62, 0.09, 0.22, 0.38, 0.58, 0.1, 0.44, 0.2, 0.46, 0.09, 0.56, -0.1, 0.34, 0.07], [-0.32, 0.54, 0.5, 0.06, -0.02, 0.58, 0.54, 0.11, 0.3, 0.52, 0.48, 0.12, 0.54, 0.24, 0.36, 0.1, 0.6, -0.2, 0.26, 0.06]].map((p) => h14Curve(p));
// The big wing: five columns from the hood round to the back, five rows of feathers from long to short; tips turn outwards.
const h14Wing = [];
for (const [r, up, lo, wide, out, turn] of [[0, 0.3, -1.06, 0.155, 0, 0.0], [1, 0.62, -0.5, 0.15, 0.03, 0.0], [2, 0.86, -0.06, 0.135, 0.06, 0.06], [3, 1.0, 0.34, 0.11, 0.09, 0.2], [4, 1.08, 0.66, 0.095, 0.1, 0.3]]) {
  for (let c = 0; c < 5; c++) {
    const at = (v, e) => { const t = (PI / 2) * (c / 4) + 0.06 + e, k = 1 - 0.5 * smooth(0.3, 1.2, v), l = 0.46 + out - 5 * max(0, 0.05 - e) * (e < 0 ? 1 : 0); return [-(0.6 + l * sin(t)) * k - 0.02, v - 0.12 * max(0, c - 2) * (v < 0 ? -1 : 0.4), (l * cos(t) + 0.12) * (0.5 + 0.5 * k) - 0.32 * sin(t) - 0.1 * (1 - k)]; };
    const q = (c & 1 ? 0.1 : 0) * (r ? 1 : 0.6);
    h14Wing.push([[...at(up - q, -0.04), ...at(lo - q, turn)], wide, (r * 2 + c * 3) % 5]);
  }
}
// The other wing: feathers fanning out over the back corner.
const h14Fan = [
  [0.1, 0.96, -0.1, 0.74, 1.06, -0.3], [0.22, 0.92, -0.1, 0.94, 0.94, -0.32], [0.36, 0.84, -0.12, 1.05, 0.76, -0.34], [0.48, 0.74, -0.16, 1.11, 0.54, -0.38], [0.58, 0.6, -0.2, 1.12, 0.3, -0.42], [0.66, 0.46, -0.26, 1.08, 0.04, -0.46],
  [0.08, 0.94, 0.0, 0.56, 1.02, -0.12], [0.22, 0.88, 0.0, 0.76, 0.9, -0.14], [0.36, 0.8, -0.02, 0.88, 0.72, -0.16], [0.5, 0.68, -0.06, 0.96, 0.5, -0.2],
].map((p, i) => [p, 0.11, (i * 2 + 1) % 5]);

model('b7063b8c', 'Creasi Workshop', 'Lolita The Fallen Angel', 'body cord fur wing wingtwo feather feathertwo featherthree skin band lip hair braid neck bead knot tail', { cord: 'body', wingtwo: 'wing', feather: 'wing', feathertwo: 'feather', featherthree: 'feathertwo', braid: 'fur', hair: 'body', neck: 'body', bead: 'neck', knot: 'cord', tail: 'cord' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  h14Key(x, y, z, 1);
  if (dist() > 0.8) return dist() - 0.65;
  // Two short tails of cloth at the back.
  if (y > 0.8 && z < 0.9) for (const [a, b] of [[-0.24, 0.2], [0.06, 0.12]]) add(h14Limb(x, y, z, a * 0.6, 0.86, 0.78, a, 1.08, b, 0.07, 0.11), 16);
  if (n > -0.15 && h14Near(box(x, v, n - 0.2, 0.72, 0.85, 0.5))) {
    add(h14Egg(x, v, n - 0.12, 0.7, 0.78, 0.34), 11);
    const u = (x + 0.02) / 1.08, w = (v - 0.05) / 1.0, h = (n - 0.2) / 1.0;
    h14Face(u, w, h, 8, 0);
    if (h > 0.1 && material() === 8) {
      // The blindfold, a little aslant, and full lips.
      paint(h14Lips(u, w, 1.1), 10);
      const f = w - 0.12 - 0.06 * u;
      raise(max(abs(f) - 0.14 - 0.03 * abs(u), h14Len(u, w) - 0.8), 0.045, 9);
      if (material() === 9 && dist() < 0.05) swell(0.008 * cos((u + f) * 60));
    }
    h14Neck(x, v - 0.05, n - 0.14, 13, 14, 0.14, 0.01);
    for (const c of h14Hair) h14Lock(x, v, n, c, 11, 0.018, 46);
    h14Cord(x, v, n, h14Braid, 12, 0.15, 0, 0.04);
  }
  h14Roll(x, v, n, { cx: 0.1, a: 0.75, r: 0.2 }, 2);
  if (x < -0.2 && h14Near(box(x + 0.8, v, n, 0.4, 1.12, 0.6))) {
    add(h14Egg(x + 0.62, v - 0.02, n + 0.06, 0.42, 0.98, 0.42), 3);
    for (const [p, r, m] of h14Wing) add(h14Leaf(x, v, n, p, r), 3 + m);
  }
  if (x > -0.1 && v > -0.2 && n < 0.3) for (const [p, r, m] of h14Fan) add(h14Leaf(x, v, n, p, r), 3 + m);
  if (v > 0.6) add(h14Egg(x - 0.0, v - 1.0, n + 0.02, 0.13, 0.1, 0.12), 15);
  return dist();
}, { step: 0.75, defaults: { lip: '#b8343c' } });

// --- Creasi Workshop: Lolita Devil ------------------------------------------------------------------------------
// The same fur hood, but a demon mask covers half of the face: frowning eye, bared teeth, cheeks drawn out in points,
// and a thick horn that sweeps up from the brow and curls round the side. Spikes stand along the other edge.

// Points drawn out from the mask's cheek: root and tip.
const h14CheekTips = [[-0.6, 0.12, 0.5, -0.98, 0.3, 0.34], [-0.62, -0.06, 0.5, -1.02, 0.06, 0.32], [-0.62, -0.2, 0.5, -0.98, -0.2, 0.3], [-0.56, -0.3, 0.52, -0.86, -0.42, 0.34]];
const h14Horn = h14Curve([-0.12, 0.34, 0.66, 0.08, -0.36, 0.66, 0.62, 0.17, -0.66, 0.94, 0.3, 0.2, -0.92, 0.84, -0.06, 0.19, -1.0, 0.5, -0.26, 0.16, -1.02, 0.18, -0.14, 0.12, -0.99, 0.06, 0.14, 0.02]);
const h14HornLow = h14Curve([-0.02, 0.26, 0.7, 0.05, -0.28, 0.46, 0.68, 0.11, -0.56, 0.62, 0.5, 0.12, -0.8, 0.66, 0.24, 0.08, -0.94, 0.8, 0.04, 0.02]);
const h14Curl = h14Curve([-0.04, 0.24, 0.72, 0.05, 0.1, 0.38, 0.72, 0.065, 0.28, 0.34, 0.64, 0.06, 0.37, 0.2, 0.56, 0.05, 0.4, 0.02, 0.5, 0.02]);
const h14Jaw = h14Curve([-0.68, -0.3, 0.42, 0.06, -0.6, -0.56, 0.54, 0.09, -0.42, -0.74, 0.64, 0.105, -0.2, -0.79, 0.68, 0.08, -0.04, -0.74, 0.68, 0.02]);
// Foot of each spike on the rim (x, v), going round from the top; the tips lean in over the fur.
const h14Spikes = [[-0.18, 1.06], [0.24, 1.02], [0.66, 0.82], [0.96, 0.4], [1.0, -0.14], [0.94, -0.7]];
const h14Rim = h14Curve([-0.34, 1.06, -0.12, 0.06, 0.24, 1.04, -0.06, 0.08, 0.68, 0.84, -0.04, 0.08, 0.98, 0.4, 0.0, 0.08, 1.02, -0.14, 0.06, 0.08, 0.96, -0.72, 0.12, 0.07, 0.86, -0.98, 0.16, 0.05], 2);

model('99f1531e', 'Creasi Workshop', 'Lolita Devil', 'body cord fur mask horn curl eye ink skin iris lip tooth fang neck bead rim spike spiketwo spikethree spikefour spikefive spikesix tail tailtwo gum', { cord: 'body', horn: 'mask', curl: 'mask', iris: 'eye', fang: 'tooth', neck: 'body', bead: 'skin', rim: 'cord', spike: 'rim', spiketwo: 'spike', spikethree: 'spike', spikefour: 'spiketwo', spikefive: 'spike', spikesix: 'spiketwo', tail: 'body', tailtwo: 'tail' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  h14Key(x, y, z, 1);
  if (dist() > 0.8) return dist() - 0.65;
  if (y > 0.8 && z < 0.9) { add(h14Limb(x, y, z, -0.12, 0.86, 0.78, -0.26, 1.08, 0.2, 0.07, 0.11), 22); add(h14Limb(x, y, z, 0.0, 0.86, 0.78, 0.06, 1.08, 0.12, 0.07, 0.11), 23); }
  if (n > -0.15 && h14Near(box(x, v, n - 0.3, 0.72, 0.9, 0.65))) {
    // The girl's half of the face.
    const u = (x + 0.08) / 1.12, w = (v + 0.02) / 1.1, h = (n - 0.2) / 1.05;
    h14Face(u, w, h, 8, 0.24);
    if (h > 0.2 && material() === 8 && u > 0) {
      const e = u - 0.235, f = w - 0.1 - 0.14 * e;
      paint(disc(e, f, 0.13, 0.066), 9);
      paint(disc(e, f, 0.045, 0.06), 7);
      paint(max(abs(f - 0.06 + 2.4 * e * e) - 0.026, abs(e) - 0.15), 7);
      paint(h14Stroke(u, w, [0.1, 0.22, 0.24, 0.29, 0.38, 0.27], 0.026), 7);
      paint(h14Lips(u - 0.07, w, 1.1), 10);
    }
    for (let i = 0; i < 4; i++) add(h14Limb(x, v, n, 0.16 + 0.08 * i, -0.24 + 0.045 * i, 0.68 - 0.045 * i, 0.15 + 0.075 * i, -0.46 + 0.04 * i, 0.66 - 0.05 * i, 0.045, 0.018), 12);
    h14Neck(x, v, n, 13, 14);
  }
  h14Roll(x, v, n, { cx: 0.01, a: 0.79, b: 0.84, r: 0.2 }, 2);
  if (x < 0.5 && n > -0.05 && h14Near(box(x + 0.4, v, n - 0.4, 0.75, 0.95, 0.6))) {
    // The mask: brow, muzzle and cheek points, cut off along the middle of the face.
    const cut = v > 0.12 ? x - 0.04 - 0.7 * min(v - 0.12, 0.3) : x + 0.08 + 0.1 * (0.12 - v), g = h14Egg(x + 0.3, v - 0.02, n - 0.32, 0.46, 0.66, 0.46);
    add(smax(g + (g < 0.08 && v > 0.12 ? 0.03 * sin((v - 0.55 * x) * 30) : 0), cut, 0.05), 3);
    if (v < 0.3 && v > -0.4) carve(h14Egg(x + 0.44, v + 0.0 - 0.3 * (x + 0.44) * -1, n - 0.8, 0.18, 0.1, 0.14), 0.05, 24);
    add(h14Egg(x + 0.42, v - 0.0, n - 0.68, 0.14, 0.09, 0.09), 6);
    if (material() === 6) paint(h14Len(x + 0.38, v) - 0.045, 7);
    melt(h14Limb(x, v, n, -0.78, 0.26, 0.52, -0.2, 0.04, 0.84, 0.07, 0.085), 0.05, 3);
    melt(h14Egg(x + 0.13, v + 0.2, n - 0.8, 0.1, 0.12, 0.12), 0.08, 3);
    melt(h14Limb(x, v, n, -0.16, -0.24, 0.76, -0.68, -0.18, 0.56, 0.09, 0.09), 0.06, 3);
    for (const [a, b, c, d, e, f] of h14CheekTips) melt(h14Limb(x, v, n, a, b, c, d, e, f, 0.085, 0.008), 0.05, 3);
    // Mouth and teeth, then the lower jaw.
    add(h14Egg(x + 0.38, v + 0.5, n - 0.5, 0.3, 0.24, 0.16), 24);
    for (let i = 0; i < 5; i++) {
      const a = -0.6 + 0.098 * i, b = -0.28 - 0.04 * i, c = 0.6 + 0.035 * i;
      add(min(h14Limb(x, v, n, a, b, c, a + 0.03, b - 0.17, c + 0.02, 0.055, 0.03), h14Limb(x, v, n, a + 0.08, b - 0.3, c - 0.02, a + 0.07, b - 0.18, c + 0.01, 0.055, 0.028)), 11);
    }
    h14Lock(x, v, n, h14Jaw, 3, 0.016, 36);
  }
  if (x < 0.2 && v > -0.1) {
    // The mask's color runs up into the horn in strands.
    h14Lock(x, v, n, h14Horn, 4, 0.024, 38); if (material() === 4 && h14Far + 0.14 * sin(h14Lat * 38 + 1) < 0.66) add(dist() - 1e-4, 3);
    h14Lock(x, v, n, h14HornLow, 3, 0.02, 44);
  }
  if (x > -0.2 && n > 0.2) h14Lock(x, v, n, h14Curl, 5, 0);
  if (x > -0.6) {
    h14Lock(x, v, n, h14Rim, 15, 0);
    for (let i = 0; i < 6; i++) { const [a, b] = h14Spikes[i]; add(h14Limb(x, v, n, a, b, 0.0 + 0.02 * i, a * 0.86, b * 0.86, 0.7 + 0.04 * i, 0.15, 0.012) * 0.95, 16 + i); }
  }
  return dist();
}, { step: 0.75, defaults: { ink: '#1f1a20', gum: '#2a1a20', lip: '#c8383c' } });

// --- Creasi Workshop: Lolita vAme -------------------------------------------------------------------------------
// Awake this time: large dark eyes, a hood of thickly twisted cloth, hair swept across the brow and ribbons at the back.
// Retro has a fringe and a lock on the cheek; Mazca a long pale strand that falls over the hood and ends in a tie.

const h14Fringe = [[0.06, 0.66, 0.46, 0.05, -0.12, 0.52, 0.62, 0.1, -0.36, 0.34, 0.58, 0.1, -0.56, 0.1, 0.46, 0.08, -0.62, -0.1, 0.36, 0.02], [0.04, 0.66, 0.48, 0.05, 0.12, 0.5, 0.64, 0.1, 0.3, 0.34, 0.6, 0.09, 0.46, 0.1, 0.5, 0.06, 0.5, -0.02, 0.46, 0.015], [0.1, 0.68, 0.42, 0.05, 0.36, 0.56, 0.48, 0.12, 0.56, 0.26, 0.38, 0.12, 0.62, -0.1, 0.28, 0.08, 0.58, -0.36, 0.26, 0.02]].map((p) => h14Curve(p));
const h14Cheek = h14Curve([0.62, 0.1, 0.36, 0.05, 0.6, -0.14, 0.44, 0.07, 0.48, -0.28, 0.54, 0.055, 0.28, -0.34, 0.64, 0.01]);
const h14Strand = [[-0.02, 0.64, 0.56, 0.05, -0.26, 0.5, 0.64, 0.09, -0.48, 0.2, 0.62, 0.105, -0.55, -0.16, 0.62, 0.11, -0.62, -0.52, 0.62, 0.1, -0.76, -0.86, 0.46, 0.06], [-0.04, 0.64, 0.56, 0.04, -0.04, 0.5, 0.66, 0.06, -0.12, 0.32, 0.68, 0.045, -0.16, 0.22, 0.66, 0.01]].map((p) => h14Curve(p));
// Ribbons behind the hood, and the two ends of the tie.
const h14Bow = [[0.1, 0.92, 0.0, 0.62, 1.04, -0.2], [0.0, 0.98, -0.06, 0.4, 1.16, -0.3], [0.2, 0.86, 0.02, 0.86, 0.82, -0.16], [-0.1, 0.96, -0.04, -0.5, 1.08, -0.2], [-0.79, -0.92, 0.42, -0.86, -1.14, 0.36], [-0.77, -0.92, 0.42, -0.66, -1.12, 0.38]];
const h14Ame = (long) => (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  h14Key(x, y, z, 1);
  if (dist() > 0.8) return dist() - 0.65;
  if (y > 0.8 && z < 0.9) for (const [a, b] of [[-0.24, 0.2], [0.06, 0.12]]) add(h14Limb(x, y, z, a * 0.6, 0.86, 0.78, a, 1.08, b, 0.07, 0.11), 13);
  // Ribbons tucked behind the hood.
  if (v > 0.5) for (let i = 0; i < 4; i++) add(h14Leaf(x, v, n, h14Bow[i], long ? 0.1 : 0.13), 10 + (i % 3));
  if (n > -0.15 && h14Near(box(x, v, n - 0.2, 0.72, 0.85, 0.6))) {
    add(h14Egg(x, v - 0.04, n - 0.14, 0.7, 0.76, 0.36), 3);
    const u = (x - 0.02) / 1.1, w = (v + 0.02) / 1.06, h = (n - 0.2) / 1.0;
    h14Face(u, w, h, 5, 0.25);
    if (h > 0.2 && material() === 5) {
      const e = abs(u) - 0.245, f = w - 0.085 - 0.16 * e;
      paint(disc(e, f, 0.15, 0.08), 8);
      paint(disc(e + 0.01, f + 0.005, 0.07, 0.08), 6);
      paint(max(abs(f - 0.07 + 2.2 * e * e) - 0.03, abs(e - 0.01) - 0.17), 7);
      paint(h14Stroke(abs(u), w, [0.12, 0.23, 0.26, 0.31, 0.42, 0.27], 0.026), 7);
      paint(h14Lips(u, w, 1.1), 9);
    }
    // A smooth collar.
    if (v < 0) add(h14Path(x, v - 0.02, n - 0.12, h14NeckC), 14);
    h14Lock(x, v, n, h14Fringe[2], 3, 0.02, 42); h14Lock(x, v, n, h14Fringe[1], 3, 0.02, 42);
    if (!long) { h14Lock(x, v, n, h14Fringe[0], 3, 0.02, 42); h14Lock(x, v, n, h14Cheek, 3, 0.014, 42); }
  }
  h14Roll(x, v, n, { cv: -0.04, a: 0.78, b: 0.87, r: 0.215, k: 18, tw: 0.5, deep: 0.12, fine: 0, wild: 0.22 }, 2);
  if (long) {
    for (const c of h14Strand) h14Lock(x, v, n, c, 4, 0.02, 42);
    add(h14Egg(x + 0.79, v + 0.9, n - 0.42, 0.11, 0.075, 0.1), 15);
    add(h14Leaf(x, v, n, h14Bow[4], 0.09), 15); add(h14Leaf(x, v, n, h14Bow[5], 0.09), 16);
  }
  return dist();
};
model('328e8dee', 'Creasi Workshop', 'Lolita vAme', 'body cord hood hair strand skin iris ink white lip ribbon ribbontwo ribbonthree tail collar tie tietwo', { cord: 'hood', strand: 'hair', iris: 'ink', ribbon: 'cord', ribbontwo: 'ribbon', ribbonthree: 'ribbon', tail: 'hood', collar: 'hood', tie: 'collar', tietwo: 'tie' }, h14Ame(false), {
  step: 0.65, defaults: { ink: '#1f1a20', white: '#e8dcd8', lip: '#c8383c' }, shapes: { strand: { map: h14Ame(true), step: 0.65, of: (name, at) => at === 0 } },
});

// --- Creasi Workshop: Lolita Tibetan ----------------------------------------------------------------------------
// Asleep under a striped blanket drawn over the head: one plait with a tied end down the left, a banded roll at the
// neck, a coat with a strap and a row of diamonds, and a round button with tassels at the right.

const h14TibBraid = h14Curve([0.0, 0.62, 0.66, 0.08, -0.26, 0.52, 0.72, 0.105, -0.46, 0.26, 0.7, 0.115, -0.55, -0.06, 0.66, 0.115, -0.54, -0.4, 0.62, 0.11, -0.5, -0.76, 0.52, 0.08]);
const h14TibHair = [[0.0, 0.64, 0.64, 0.06, 0.24, 0.52, 0.7, 0.1, 0.46, 0.26, 0.62, 0.1, 0.56, -0.04, 0.5, 0.08, 0.56, -0.24, 0.42, 0.03], [0.1, 0.68, 0.58, 0.06, 0.4, 0.54, 0.58, 0.11, 0.6, 0.24, 0.48, 0.11, 0.66, -0.14, 0.36, 0.06]].map((p) => h14Curve(p));
const h14Stole = [[-0.96, -0.24, 0.1, 0.09, -0.92, -0.56, 0.2, 0.1, -0.78, -0.86, 0.26, 0.09, -0.6, -1.02, 0.28, 0.06], [-0.84, -0.26, 0.2, 0.08, -0.78, -0.52, 0.3, 0.09, -0.62, -0.76, 0.36, 0.08, -0.44, -0.92, 0.38, 0.05]].map((p) => h14Curve(p));

model('6c8982a1', 'Creasi Workshop', 'Lolita Tibetan', 'body cord wide band bandtwo bandthree bandfour back skin ink lid lip mark hair braid tie neck bead stole stoletwo strap panel diamond diamondtwo side disk ring core tassel tasseltwo', { cord: 'body', band: 'wide', bandtwo: 'wide', bandthree: 'band', bandfour: 'bandthree', back: 'wide', lid: 'ink', mark: 'skin', braid: 'hair', bead: 'neck', stole: 'body', stoletwo: 'stole', panel: 'strap', diamondtwo: 'diamond', side: 'body', ring: 'disk', core: 'disk', tassel: 'disk', tasseltwo: 'tassel' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  h14Key(x, y, z, 1);
  if (dist() > 0.9) return dist() - 0.75;
  if (v < -0.1 && n > -0.3) {
    // The coat in folds, two rolls of cloth on the shoulder, the strap, the panel of diamonds, the side piece.
    const f = h14Egg(x, v + 0.62, n - 0.06, 0.98, 0.52, 0.42);
    add(f < 0.08 ? f + 0.018 * sin((v + 0.5 * x) * 26) : f, 0);
    for (let i = 0; i < 2; i++) h14Lock(x, v, n, h14Stole[i], 18 + i, 0);
    if (dist() < 0.12 && n > 0) {
      const q = x + 0.12 * (v + 0.8);
      raise(max(abs(q + 0.1) - 0.09, v + 0.5), 0.05, 20);
      raise(max(abs(q - 0.62) - 0.3, v + 0.4), 0.03, 24);
      raise(max(abs(q - 0.22) - 0.18, v + 0.5), 0.06, 21);
      const g = every(v + 0.9, 3, 0.2);
      raise(abs(q - 0.22) + abs(g) - 0.12, 0.11, v < -0.8 && v > -1.0 ? 23 : 22, 0.02);
    }
    h14Neck(x, v - 0.09, n - 0.2, 16, 17, 0.15, 0.025);
  }
  if (n > 0 && h14Near(box(x, v, n - 0.35, 0.62, 0.8, 0.6))) {
    // The face lies tipped back and to one side.
    const a = (x - 0.05) / 1.14, b = (v - 0.08) / 0.96, u = a * 0.985 + b * 0.17, w = b * 0.985 - a * 0.17, h = (n - 0.3) / 1.05, au = abs(u);
    h14Face(u, w, h, 8, 0.24);
    if (h > 0.2 && material() === 8) {
      // Closed lids with a drooping lash line, thin high brows, paint on the cheeks.
      const e = au - 0.235, f = w - 0.06 - 0.1 * e - 2.0 * e * e;
      paint(max(abs(f - 0.05) - 0.03, abs(e) - 0.12), 10);
      paint(max(abs(f) - 0.024, abs(e) - 0.14), 9);
      paint(h14Stroke(au, w, [0.1, 0.23, 0.24, 0.3, 0.38, 0.27], 0.025), 9);
      paint(max(abs(w + 0.12 + 0.3 * (au - 0.3)) - 0.028, abs(au - 0.31) - 0.08), 12);
      paint(h14Lips(u, w, 0.9), 11);
    }
    for (const c of h14TibHair) h14Lock(x, v, n, c, 13, 0.018, 44);
  }
  // The blanket: a dome over head and key, hollow in front, its stripes following the rim.
  const g = smin(h14Egg(x, v - 0.1, n - 0.02, 1.02, 0.98, 0.7), wedge(x, y, z, 0.86, 0.4, 1.2, 0.2, 0.3) - 0.03, 0.2), R = h14Len(x, (v - 0.02) * 0.96), hem = -0.3 - 0.1 * abs(x) - v;
  let t = smax(smax(g, hem, 0.08), 0.74 - R - 0.12 * max(0, n - 0.3), 0.08);
  if (t < dist() + 0.1) {
    let q = 0.74 * R - 0.68 * n - 0.33, m = 2, w = 0.17, o = 0;
    if (q > 0.17) { q -= 0.17; const c = [0.1, 0.09, 0.12, 0.09]; m = 3; o = 0; while (m < 7 && q > c[m - 3]) { q -= c[m - 3]; m++; } if (m < 7) w = c[m - 3]; else { q -= 0.5 * floor(q / 0.5); m = q < 0.32 ? 7 : q < 0.41 ? 3 : 5; if (m === 7) w = 0.32; else { q -= m === 3 ? 0.32 : 0.41; w = 0.09; } } }
    const k = clamp(abs(q / w - 0.5) * 2); t += (w > 0.2 ? 0.03 * k ** 8 : 0.03 * k ** 3) + o;
    add(t, m);
  } else add(t, 2);
  if (n > 0.1) {
    h14Cord(x, v, n, h14TibBraid, 14, 0.17, 0, 0.05);
    if (x < 0 && v < -0.6) for (const [a, b] of [[-0.66, -1.0], [-0.5, -1.06], [-0.36, -0.98]]) add(h14Leaf(x, v, n, [-0.5, -0.76, 0.52, a, b, 0.5], 0.075), 15);
    if (x > 0.2 && v < 0.2) {
      // The button and its tassels.
      const p = x - 0.66, q = v + 0.3, h = n - 0.5, d = h14Len(p, q), c = atan2(q, p);
      add(smax(d - 0.225 - 0.02 * cos(c * 9), abs(h) - 0.075, 0.05), 25);
      if (d < 0.2) { raise(abs(d - 0.12) - 0.035, 0.03, 26); raise(d - 0.075, 0.04, 27); }
      for (let i = 0; i < 4; i++) add(h14Limb(x, v, n, 0.56 + 0.085 * i, -0.5, 0.44 - 0.03 * i, 0.5 + 0.1 * i, -0.84 + 0.03 * i, 0.42 - 0.05 * i, 0.03, 0.055), 28 + (i & 1));
    }
  }
  return dist();
}, { step: 0.6, defaults: { ink: '#3a2028', lip: '#c84048' } });

// --- Creasi Workshop: Lolita ----------------------------------------------------------------------------
// A calm sleeping face looking out of a big knitted hood: thick fur trim, a cord all round, feathers below
// it, a plait laid over the trim and a ribbed necklace. The rarer face paint and beads are shapes.

const h15Len = (a, b, c = 0) => sqrt(a * a + b * b + c * c);
const h15Egg = (x, y, z, a, b, c) => {
  const p = x / a, q = y / b, r = z / c, k = h15Len(p, q, r);
  return k < 1e-4 ? -min(a, b, c) : (k * (k - 1)) / h15Len(p / a, q / b, r / c);
};
/** A smooth curve through points x, v, n, radius, cut into short pieces. */
const h15Curve = (p, k = 3) => {
  const m = p.length / 4, q = [], s = [], at = (i, j) => p[clamp(i, 0, m - 1) * 4 + j];
  for (let i = 0; i < m - 1; i++) for (let u = 0; u < k; u++) {
    const t = u / k;
    q.push([0, 1, 2, 3].map((j) => { const a = at(i - 1, j), b = at(i, j), c = at(i + 1, j), d = at(i + 2, j); return j === 3 ? b + (c - b) * t : b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))); }));
  }
  q.push(p.slice(-4));
  let far = 0;
  for (let i = 1; i < q.length; i++) { const [a, b, c, e] = q[i - 1], x = q[i][0] - a, y = q[i][1] - b, z = q[i][2] - c, l = h15Len(x, y, z); s.push(a, b, c, x, y, z, 1 / (l * l), e, q[i][3] - e, far, l, 1 / (h15Len(x, y) + 1e-6)); far += l; }
  return Float64Array.from(s);
};
let h15Far = 0, h15Side = 0;
/** Distance to a curve; h15Far is the way along it, h15Side how far to the side the point lies. */
const h15Path = (x, y, z, s) => {
  let best = 9, at = 0, on = 0;
  for (let i = 0; i < s.length; i += 12) {
    const px = x - s[i], py = y - s[i + 1], pz = z - s[i + 2], a = s[i + 3], b = s[i + 4], c = s[i + 5], t = clamp((px * a + py * b + pz * c) * s[i + 6]);
    const d = h15Len(px - a * t, py - b * t, pz - c * t) - s[i + 7] - s[i + 8] * t;
    if (d < best) { best = d; at = i; on = t; }
  }
  h15Far = s[at + 9] + s[at + 10] * on; h15Side = ((x - s[at]) * s[at + 4] - (y - s[at + 1]) * s[at + 3]) * s[at + 11];
  return best;
};
const h15Lock = (x, v, n, c, m) => { const d = h15Path(x, v, n, c); add(d < 0.06 ? d + 0.016 * cos(h15Side * 52) : d, m); };
const h15Stroke = (x, v, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

const h15Hair = [
  [h15Curve([0.06, 0.67, 0.66, 0.06, -0.286, 0.59, 0.7, 0.11, -0.616, 0.25, 0.62, 0.12, -0.66, -0.23, 0.5, 0.1]), 6],
  [h15Curve([0, 0.6, 0.76, 0.05, -0.286, 0.46, 0.76, 0.09, -0.517, 0.16, 0.66, 0.09, -0.572, -0.19, 0.5, 0.06]), 7],
  [h15Curve([-0.04, 0.67, 0.66, 0.06, 0.308, 0.58, 0.7, 0.1, 0.616, 0.26, 0.6, 0.11, 0.66, -0.17, 0.5, 0.08]), 9],
  [h15Curve([-0.02, 0.59, 0.76, 0.05, 0.242, 0.47, 0.77, 0.075, 0.484, 0.2, 0.68, 0.075, 0.583, -0.13, 0.5, 0.04]), 8],
];
const h15Plait = h15Curve([-0.02, 0.54, 0.82, 0.06, -0.24, 0.36, 0.88, 0.075, -0.5, 0.04, 0.86, 0.08, -0.76, -0.34, 0.82, 0.078, -0.86, -0.52, 0.72, 0.06]);

const H15 = 'body strap straptwo knit rib cord hair hairtwo fringe fringetwo fur skin braid star bead beadtwo gem gemtwo lining ink lash lip cheek mark marktwo markthree cordtwo';
/** The hood; marks paints the face (a = |u|, u, w up the face), poms makes every other bead a ball. */
const h15Hood = (marks, poms, dots) => (x, y, z) => {
  const Z = z - 0.6;
  let v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  // The key: feathers below the cord, ribbed knit above it.
  const q = (ax * ax * ax + abs(v) ** 3) ** (1 / 3);
  const b = smax(cap(x, y, z, 0.75, 0.42, 0, 1.75), h15Egg(q, 0, n, 1.12, 1, 0.64), 0.12);
  if (b > 0.9) return b - 0.45;
  const e = atan2(y, x), H = 0.3 + 0.82 * smooth(-0.35, 0.55, y) + (y > 0.3 ? 0.42 * max(0, 1 - ax / 0.4) : 0), g = z - H;
  if (b > 0.2) add(b - 0.13, 0);
  else if (g < 0) {
    const f = e * 32 / (2 * PI), i = floor(f), c = abs(f - i - 0.5), k = ((i % 8) + 8) % 8;
    add(b - 0.055 - 0.07 * smooth(0, 0.7, y) + 0.3 * c * c, y < -0.75 ? 0 : k === 2 || k === 7 ? 1 : k === 4 ? 2 : 0);
    if (y > -0.75 && (k === 1 || k === 4)) paint(abs(g + 0.24 + 0.05 * k) - 0.06, k === 1 ? 16 : 17);
  } else {
    const t = sin(atan2(v, x) * 56);
    add(b + 0.012 * t, t > 0.45 ? 4 : 3);
    if (dots) { const i = floor(atan2(v, x) * 6), j = floor(n * 8), k = ((i * 5 + j * 3) % 7 + 7) % 7; if (k < 3) paint(h15Len(atan2(v, x) * 6 - i - 0.5, n * 8 - j - 0.5) - 0.32, 23 + k); }
  }
  // The cord, twisted.
  const c = h15Len(b, g * 0.85);
  if (c < 0.2) { const t = sin(e * 44 + 1.6 * atan2(g, b)); add(c - 0.074 + 0.016 * t, t > 0.2 ? 26 : 5); } else add(c - 0.09, 5);
  // Diamonds where the cord dips at the back of the hood.
  if (v > 0.5 && ax < 0.6) { add(max((ax + abs(v - 1.0)) * 0.7 - 0.09, abs(n - 0.26) - 0.12), 16); add(max((abs(ax - 0.24) + abs(v - 1.06)) * 0.7 - 0.07, abs(n - 0.14) - 0.12), 17); }
  if (n < 0) return dist();
  // What follows is drawn a little larger than it is.
  x /= 0.92; ax /= 0.92; v = (v + 0.02) / 0.92; n = (n - 0.03) / 0.92;
  // The opening, with the hair, the face and the necklace.
  const V = v + 0.06;
  if (h15Len(x, V) < 0.85) {
    carve(h15Egg(x, V, n - 0.76, 0.72, 0.78, 0.42), 0.03, 18);
    const w = (v + 0.005) / 0.97, X = x / 1.12, a = ax / 1.12, h = n - 0.33;
    add(h15Egg(X, w - 0.12, h - 0.04, 0.54, 0.56, 0.42), 11);
    melt(h15Egg(X, w + 0.3, h - 0.12, 0.42, 0.34, 0.34), 0.24, 11);
    carve(h15Egg(a - 0.23, w - 0.1, h - 0.58, 0.16, 0.08, 0.12), 0.08, 11);
    melt(limb(X, w, h, 0, 0.1, 0.42, 0, -0.1, 0.49, 0.03, 0.05), 0.1, 11);
    melt(h15Egg(X, w + 0.31, h - 0.43, 0.13, 0.075, 0.08), 0.06, 11);
    if (dist() < 0.05 && material() === 11) {
      paint(disc(a - 0.3, w + 0.14, 0.1, 0.09), 22);
      if (marks) marks(X, w, a);
      const l = a - 0.235, f = w - 0.03 + 0.12 * l - 1.8 * l * l;
      paint(max(abs(f - 0.045) - 0.024, abs(l - 0.02) - 0.1), 20);
      paint(max(abs(f) - 0.02, abs(l) - 0.125), 19);
      paint(h15Stroke(a, w, [0.1, 0.215, 0.22, 0.285, 0.36, 0.25], 0.024), 19);
      paint(max(disc(a - 0.04, w + 0.285, 0.062, 0.03), a - 0.1), 21);
      paint(disc(X, w + 0.335, 0.07, 0.036), 21);
    }
    for (const [p, m] of h15Hair) h15Lock(x, v, n, p, m);
    if (v < 0) {
      const r = disc(x, v + 0.06, 0.59, 0.66), t = atan2(v + 0.06, x) * 10 / PI + 0.5, i = floor(t), m = (i & 1) ? 14 : 15, s = t - i - 0.5;
      if (poms && m === 14) add(h15Len(r * 0.9, n - 0.65, s * 0.2) - 0.135 + 0.012 * sin(r * 60) * sin(n * 60), 14);
      else add(h15Len(r, n - 0.64) - (poms ? 0.09 : 0.115) + 0.06 * s * s + 0.01 * cos(s * 18.8), m);
    }
  }
  // The fur trim: heavy curled locks lying one over the next.
  const u = disc(x, V, 0.83, 0.88), N = n - 0.54, d = h15Len(u, N * 0.8) + (V < 0 && ax < 0.12 ? 0.06 * (1 - ax / 0.12) : 0);
  if (d < 0.4) {
    const o = atan2(V, x), s = atan2(N, u) - 1.5 - 0.35 * sin(o * 7), f = o * 15 / (2 * PI) + 0.34 * abs(s) + (s > 0 ? 0.5 : 0) + 0.2 * sin(o * 4 + 1), t = f - floor(f);
    add(d - 0.15 + 0.035 * smooth(-0.3, -0.8, V) - 0.085 * (t < 0.75 ? t / 0.75 : (1 - t) / 0.25) + 0.012 * cos(t * 17), 10);
  } else add(d - 0.24, 10);
  // The plait and its tie.
  if (x < 0.15) {
    const p = h15Path(x, v, n, h15Plait);
    if (p < 0.08) { const f = (h15Far + 0.7 * abs(h15Side)) / 0.105, k = 2 * abs(f - floor(f) - 0.5); add(p + 0.03 * k * k, 12); } else add(p, 12);
    const i = x + 0.88, j = v + 0.66, r = h15Len(i, j);
    if (r < 0.3) add(smax(r - 0.11 - 0.045 * cos(5 * atan2(i, j)), abs(n - 0.58) - 0.07, 0.05), 13); else add(r - 0.2, 13);
  }
  return dist();
};

// Face paint, one kind for each colorway that wears it.
const h15Fan = (u, w) => paint(min(line(u, w, -0.075, 0.34, -0.035, 0.23, 0.02), line(u, w, 0, 0.36, 0, 0.23, 0.02), line(u, w, 0.075, 0.34, 0.035, 0.23, 0.02)), 23);
const h15Jewel = (u, w) => paint(disc(u, w - 0.27, 0.042, 0.055), 23);
const h15Strokes = (u, w, a) => paint(min(line(a, w, 0.24, -0.06, 0.2, -0.18, 0.022), line(a, w, 0.36, -0.05, 0.33, -0.18, 0.022)), 23);
const h15Bars = (u, w, a) => paint(line(a, w, 0.22, -0.09, 0.34, -0.075, 0.034), 23);
const h15Lines = (u, w) => { h15Fan(u, w); paint(line(u, w, 0.22, -0.12, 0.37, -0.15, 0.02), 23); };
const h15Petals = (u, w) => {
  h15Fan(u, w);
  paint(min(line(u, w, -0.4, -0.06, -0.35, -0.3, 0.02), line(u, w, -0.3, -0.1, -0.26, -0.32, 0.02), disc(u - 0.17, w + 0.05, 0.026), disc(u - 0.27, w + 0.06, 0.026), disc(u - 0.37, w + 0.04, 0.026)), 23);
};
const h15Festival = (u, w, a) => {
  paint(disc(a - 0.08, w - 0.27, 0.032, 0.04), u < 0 ? 25 : 24);
  paint(disc(u, w - 0.29, 0.03, 0.055), 23);
  paint(disc(a - 0.37, w + 0.08, 0.07, 0.06), 24);
  paint(disc(a - 0.24, w + 0.42, 0.1, 0.055), 25);
  paint(abs(disc(a - 0.29, w + 0.2, 0.09, 0.06)) - 0.024, 23);
  paint(disc(a - 0.17, w + 0.06, 0.03), 23);
};
const h15Bird = (u, w) => {
  paint(min(line(u, w, 0.13, 0.0, 0.11, -0.12, 0.02), h15Stroke(u, w, [-0.09, -0.32, -0.12, -0.42, -0.08, -0.54], 0.02)), 24);
  paint(poly(u, w, [0.17, -0.09, 0.27, -0.13, 0.31, -0.06, 0.35, -0.12, 0.45, -0.12, 0.41, -0.27, 0.36, -0.21, 0.32, -0.31, 0.28, -0.29, 0.29, -0.2]), 23);
};
const h15Sparkle = (u, w, a) => paint(min(disc(a - 0.18, w + 0.08, 0.022), disc(a - 0.28, w + 0.1, 0.022), disc(a - 0.39, w + 0.05, 0.022), disc(a - 0.23, w + 0.18, 0.022), disc(a - 0.35, w + 0.17, 0.022)), 23);

model('4535c66f', 'Creasi Workshop', 'Lolita', H15, {
  strap: 'cord', straptwo: 'braid', knit: 'body', rib: 'knit', cord: 'fur', hairtwo: 'hair', fringe: 'hair', fringetwo: 'hair', star: 'braid', beadtwo: 'bead', gem: 'star', gemtwo: 'gem', cheek: 'skin', mark: 'skin', marktwo: 'mark', markthree: 'marktwo', cordtwo: 'cord',
}, h15Hood(), {
  step: 0.56, defaults: { lining: '#2c2228', ink: '#2a2024', lash: '#8a3a44', lip: '#c8404a' }, shapes: {
    poms: { map: h15Hood(null, true), step: 0.56, of: (name, at) => [5, 9, 15, 33, 35].includes(at) },
    strokes: { map: h15Hood(h15Strokes), step: 0.56, of: (name, at) => at === 3 },
    jewel: { map: h15Hood(h15Jewel), step: 0.56, of: (name, at) => at === 7 },
    bars: { map: h15Hood(h15Bars), step: 0.56, of: (name, at) => at === 10 || at === 17 },
    festival: { map: h15Hood(h15Festival, false, true), step: 0.56, of: (name, at) => at === 16 },
    bird: { map: h15Hood(h15Bird), step: 0.56, of: (name, at) => at === 18 },
    petals: { map: h15Hood(h15Petals), step: 0.56, of: (name, at) => at === 19 },
    lines: { map: h15Hood(h15Lines), step: 0.56, of: (name, at) => at === 23 },
    sparkle: { map: h15Hood(h15Sparkle), step: 0.56, of: (name, at) => at === 38 },
  },
});

// --- Black Mage Caps: Four Fiends: Nightcaps Collaboration ------------------------------------------------
// A steep key with a face on every side: calm in front, asleep and grinning on the right, shouting through a ring of
// lips at the back, stern with a great nose on the left, and a fifth like a mask across the top. It was
// photographed among the maker's other caps, but every colorway here is this one.

const h16At = (...l) => (name, at) => l.includes(at);

/** Where a point is: 0 front, 1 right, 2 back, 3 left, 4 top; and u across, w up, h out of that side, w = 0 at the middle of its face. */
let h16K = 0, h16U = 0, h16W = 0, h16H = 0;
const h16Side = (x, y, z) => {
  const Y = y - 0.04 * clamp(z / 1.16);
  if (z > 1.04 && max(abs(x), abs(Y)) < 0.36 + (z - 1.04) * 2.2) { h16K = 4; h16U = x; h16W = y - 0.05; h16H = z - 1.16; return; }
  const f = abs(Y) > abs(x), q = 1 - (f ? abs(Y) : abs(x));
  h16K = f ? (Y < 0 ? 0 : 2) : x > 0 ? 1 : 3;
  h16U = f ? (Y < 0 ? x : -x) : x > 0 ? Y : -Y;
  h16W = z * 0.94 + q * 0.34 - 0.6; h16H = z * 0.34 - q * 0.94;
};

/** One face in relief. kind as h16K; skin, eye and lip are materials. */
const h16Face = (kind, skin, eye, lip) => {
  const k = 0.99, u = h16U / k, w = h16W / k, h = h16H / k, au = abs(u);
  if (h < -0.4) return;
  melt(egg(u, w + 0.02, h + 0.17, 0.52, 0.62, 0.25) * k, 0.1, skin);
  carve(egg(au - 0.24, w - 0.12, h - 0.14, 0.2, 0.13, 0.15) * k, 0.06, skin);
  melt(limb(au, w, h, 0.08, 0.26, 0.09, 0.42, kind === 3 ? 0.34 : 0.27, 0.02, 0.05, 0.035) * k, 0.05, skin);
  const g = kind === 3 ? 1.35 : 1;
  melt(limb(u, w, h, 0, 0.2, 0.07, 0, -0.07, 0.14 * g, 0.04, 0.07 * g) * k, 0.05, skin);
  melt(egg(au - 0.08 * g, w + 0.1, h - 0.09, 0.06, 0.05, 0.06) * k, 0.03, skin);
  if (kind === 1) {
    melt(egg(au - 0.24, w - 0.11, h - 0.01, 0.16, 0.09, 0.08) * k, 0.02, skin);
    paint(max(abs(w - 0.06 - 3.2 * (au - 0.24) ** 2) - 0.035, au - 0.4, 0.1 - au), eye);
  } else {
    add(egg(au - 0.24, w - 0.12, h - 0.005, 0.155, kind === 4 ? 0.075 : 0.09, 0.06) * k, eye);
    if (material() === eye) paint(hypot(au - 0.235, w - 0.12) - 0.06, 2);
  }
  if (kind === 2) {
    add(hypot(disc(u, w + 0.31, 0.15, 0.13), h - 0.08) * k - 0.06, 18);
    carve(max(disc(u, w + 0.31, 0.1, 0.085) * k, -0.03 - h), 0.02, skin);
  } else if (kind === 1) {
    add(limb(au, w, h, 0, -0.35, 0.06, 0.25, -0.22, 0.02, 0.065, 0.025) * k, lip);
    carve(limb(au, w, h, 0, -0.32, 0.13, 0.2, -0.22, 0.07, 0.022) * k, 0.02, lip);
  } else {
    const c = kind === 4 ? -0.31 : kind === 3 ? -0.35 : -0.285;
    add(limb(au, w, h, 0, -0.315, 0.06, 0.18, c, 0.025, 0.045, 0.025) * k, lip);
    add(limb(au, w, h, 0, -0.38, 0.05, 0.13, c - 0.04, 0.025, 0.045, 0.025) * k, lip);
  }
  melt(egg(u, w + 0.52, h + 0.03, 0.16, 0.09, 0.09) * k, 0.08, skin);
};

/** The whole key. rough: how ragged the edge of the colored top is; low: how far it runs down; more: paint on top of it. */
const h16Fiends = (rough = 0.03, low = 0.94, more) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.58, 0.16, 0, 1.16), 0);
  const e = dist();
  if (e > 0.3) return e - 0.22;
  h16Side(x, y, z);
  const top = h16K === 4;
  h16Face(h16K, top ? 4 : 0, top ? 5 : 1, top ? 6 : 3);
  if (dist() < 0.04) {
    const m = material(), n = rough && rough * (noise(x * 5 + 9, y * 5 + 9, z * 4, 5) + 0.5 * noise(x * 12, y * 12, z * 12, 6) - 0.7);
    const lid = max(rect(x, y - 0.04, 0.66, 0.66, 0.3) + n, low + 2 * n - z) < 0;
    if (lid && m === 0) paint(-1, 4); else if (!lid && m === 4) paint(-1, 0);
    if (more) more(x, y, z, lid);
  }
  return dist();
};

/** Gold spots on the cheeks of all four sides, and pink cheeks on the top. */
const h16Dots = (x, y, z, lid) => {
  const m = material(), u = h16U, w = h16W;
  if (m === 0 && h16K < 4) paint(min(disc(u - 0.4, w + 0.1, 0.075, 0.09), disc(u + 0.36, w + 0.36, 0.075), disc(u + 0.5, w - 0.02, 0.05), disc(u - 0.3, w + 0.47, 0.05)), 8);
  if (m === 4 && h16K === 4) paint(disc(abs(u) - 0.38, w + 0.12, 0.085), 7);
};

/** A meadow under a blue sky with clouds. */
const h16Bliss = (x, y, z, lid) => {
  if (!lid) return;
  paint(min(disc(x + 0.3, y - 0.34, 0.2, 0.08), disc(x - 0.28, y - 0.46, 0.24, 0.08), disc(x - 0.12, y - 0.16, 0.16, 0.05)), 13);
  paint(y + 0.06 - 0.07 * sin(x * 3 + 0.6), 12);
};

/** Patches of three colors on the top. */
const h16Patch = (x, y, z, lid) => {
  const m = material();
  if (!lid || m !== 4) return;
  const a = noise(x * 3 + 3, y * 3 + 7, 1, 3) - 0.5;
  paint(max(x - 0.05 + 0.4 * a, y - 0.12 + 0.3 * a), 12);
  paint(max(0.02 - x + 0.4 * a, y - 0.16 - 0.3 * a), 13);
};

/** Bared teeth between two tusks. */
const h16Teeth = (x, y, z, lid) => {
  if (h16K !== 4) return;
  const u = h16U, w = h16W, au = abs(u);
  if (material() === 6) paint(-1, 4);
  for (let i = 0; i < 2; i++) paint(disc(every(u, 5, 0.105), w + 0.27 + 0.13 * i, 0.045, 0.055), 8);
  paint(limb(au, w, 0, 0.44, -0.36, 0, 0.4, -0.1, 0, 0.06, 0.02), 8);
};

/** A red beard and brows, and a face that ends where the marbled resin begins. */
const h16Beard = (x, y, z, lid) => {
  const u = h16U, w = h16W, au = abs(u);
  if (h16K !== 4) return;
  if (material() === 4) {
    paint(line(au, w, 0.12, 0.3, 0.38, 0.27, 0.05), 11);
    paint(max(disc(u, w + 0.24, 0.47, 0.36), w + 0.05 - 0.5 * max(0, au - 0.2), 0.1 - hypot(u / 1.6, w + 0.13)), 11);
  }
};

/** Loose cogs and springs under a clear lid, with a sheet of copper over half of it. */
const h16Cogs = (x, y, z, lid) => {
  if (!lid || material() !== 4) return;
  paint(max(y - 0.05 + 0.3 * (noise(x * 4, y * 4, 0, 2) - 0.5) - 0.5 * x, -9), 12);
  if (material() !== 12) return;
  for (const [a, b, r] of H16_COGS) {
    const d = hypot(x - a, y - b), t = atan2(y - b, x - a);
    paint(max(d - r - (cos(t * 8) > 0 ? 0.035 : 0), r * 0.45 - d), 13);
  }
};
const H16_COGS = [[-0.36, -0.3, 0.13], [0.02, -0.42, 0.1], [0.32, -0.28, 0.13], [-0.08, -0.14, 0.09]];

/** Three big daisies on a side, in materials 12 to 14, their hearts in 15. */
const h16Bloom = () => {
  for (let i = 0; i < 3; i++) {
    const p = h16U - [-0.42, 0.12, 0.6][i], q = h16W + [0.3, 0.12, 0.42][i], r = hypot(p, q), a = atan2(q, p);
    paint(r - 0.27 * (0.78 + 0.22 * abs(cos(a * 5))), 12 + ((i + h16K) % 3));
    paint(r - 0.075, 15);
  }
};

/** A top of deep color with a darker rim. */
const h16Rim = (x, y, z, lid) => { if (lid && material() === 4) paint(0.05 - rect(x, y - 0.04, 0.52, 0.52, 0.24), 12); };

/** Desert camouflage: small patches with a dark edge, all over. */
const h16Camo = (x, y, z) => {
  const m = material();
  if (m !== 0 && m !== 4) return;
  const a = noise(x * 8 + 20, y * 8 + 20, z * 8, 11) * 0.8 + noise(x * 15 + 20, y * 15 + 20, z * 15, 12) * 0.2;
  if (a < 0.45) paint(-1, a < 0.385 ? 12 : 13);
};

/** Hair round the face on top, falling over its edge in locks, and big daisies in the clear sides. */
const h16Lady = (x, y, z, lid) => {
  const u = h16U, w = h16W, au = abs(u), m = material();
  if (lid) {
    if (m === 4) {
      paint(line(au, w, 0.1, 0.25, 0.38, 0.27, 0.035), 11);
      paint(0.5 - hypot(u, (w + 0.02) * 0.86) + 0.05 * sin(atan2(w, u) * 11), 11);
    }
    return;
  }
  if (h16K < 4 && (m === 0 || m === 3 || m === 1)) h16Bloom();
};

/** Confetti: round flecks of every size scattered through the resin. count: how many colors, from material 12 on; fat: how big they are. */
const h16Fleck = (x, y, z, count, size, seed, fat = 0.4) => {
  const a = x / size, b = y / size, c = z / size, i0 = floor(a - 0.5), j0 = floor(b - 0.5), k0 = floor(c - 0.5);
  let best = 0, m = -1;
  for (let n = 0; n < 8; n++) {
    const i = i0 + (n & 1), j = j0 + ((n >> 1) & 1), k = k0 + (n >> 2);
    const r = noise(i * 7.3 + 100, j * 5.1 + 100, k * 3.7 + 100, seed), s = noise(k * 6.1 + 60, i * 4.3 + 60, j * 9.7 + 60, seed);
    const d = hypot(a - i - 0.2 - 0.6 * r, b - j - 0.2 - 0.6 * s, c - k - 0.5) - fat - 0.5 * abs(r - s);
    if (d < best) { best = d; m = 12 + floor(((r * 17 + s * 11) % 1) * count); }
  }
  return m;
};
const h16Confetti = (x, y, z) => { const a = h16Fleck(x, y, z, 6, 0.27, 4); if (a > 0) paint(-1, a); };
/** White flecks in black below, black ones in white on top. */
const h16Spatter = (x, y, z, lid) => { if (material() !== 0 && material() !== 4) return; if (h16Fleck(x, y, z, 1, lid ? 0.25 : 0.36, 8, lid ? 0.24 : 0.27) > 0) paint(-1, lid ? 13 : 12); };

/** Skulls in place of the faces. top: a skull there too, or a black lid with yellow writing round its edge; garden: a skull on top only, daisies over the faces on the sides. */
const h16Skulls = (top, garden) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.6, 0.14, 0, 1.12), 0);
  const e = dist();
  if (e > 0.3) return e - 0.22;
  h16Side(x, y, z);
  if (h16K < 4 && garden) h16Face(h16K, 0, 1, 3);
  else if (h16K < 4) bones(h16U, h16W, h16H, 0.9, 0, 0.04, top ? -0.05 : -0.09, 9, 10);
  else if (top) bones(h16U, h16W, h16H + 0.04, 0.98, 0, 0.02, 0.0, 4, 5);
  if (dist() < 0.04) {
    const m = material(), n = 0.16 * (noise(x * 5 + 9, y * 5 + 9, z * 4, 5) - 0.5), lid = max(rect(x, y - 0.04, 0.64, 0.64, 0.3) + n, 0.95 + n - z) < 0;
    if (garden) { if (h16K < 4 && !lid) h16Bloom(); } else if (top) { if (m === 0 && lid) paint(-1, 12); } else if (lid) {
      paint(-1, 4);
      const a = atan2(y - 0.04, x) * 0.62, r = square(x, y - 0.04), s = floor(a / 0.075);
      if (abs(r - 0.54) < 0.055 && s % 5 !== 0) paint(max(abs(a / 0.075 - s - 0.5) - 0.3, -abs(r - 0.54 + 0.05 * ((s & 1) - 0.5)) + 0.012), 8);
    }
  }
  return dist();
};

/** A black cat's face on every side: pink ears and nose, green eyes, white whiskers. */
const h16Cats = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.6, 0.16, 0, 1.14), 0);
  const e = dist();
  if (e > 0.3) return e - 0.22;
  h16Side(x, y, z);
  const k = 0.95, u = h16U / k, w = h16W / k, h = h16H / k, au = abs(u);
  melt(egg(u, w + 0.04, h + 0.12, 0.46, 0.42, 0.22) * k, 0.08, 0);
  melt(limb(au, w, h, 0.34, 0.28, 0.0, 0.42, 0.44, 0.03, 0.13, 0.05) * k, 0.04, 0);
  melt(egg(au - 0.08, w + 0.16, h - 0.06, 0.12, 0.09, 0.1) * k, 0.05, 0);
  if (dist() < 0.04) {
    paint(poly(au, w, [0.24, 0.27, 0.42, 0.52, 0.5, 0.2]) + 0.015, 6);
    paint(disc(au - 0.21, w - 0.06, 0.115, 0.08), 1);
    paint(disc(au - 0.21, w - 0.06, 0.035, 0.075), 2);
    paint(poly(au, w, [0, -0.02, 0.09, -0.02, 0, -0.14]), 6);
    paint(min(line(au, w, 0.22, -0.13, 0.52, -0.06, 0.028), line(au, w, 0.22, -0.22, 0.52, -0.22, 0.028)), 8);
  }
  return dist();
};

model('ce76b488', 'Black Mage Caps', 'Four Fiends: Nightcaps Collaboration', 'body eye pupil lip lid leye llip blush spot skull hole hair p1 p2 p3 p4 p5 p6 ring', {
  eye: 'body', pupil: 'eye', lip: 'body', lid: 'body', leye: 'eye', llip: 'lid', blush: 'lid', spot: 'body', skull: 'body', hole: 'skull', hair: 'lid', p1: 'body', p2: 'p1', p3: 'p2', p4: 'p3', p5: 'p4', p6: 'p5', ring: 'lip',
}, h16Fiends(0.04, 0.94, h16Dots), { step: 0.7, shapes: {
  drip: { map: h16Fiends(0.22, 0.86, h16Dots), step: 0.7, of: h16At(1, 3, 24) },
  bliss: { map: h16Fiends(0.02, 0.9, h16Bliss), step: 0.7, of: h16At(8) },
  patch: { map: h16Fiends(0.1, 0.92, h16Patch), step: 0.7, of: h16At(16) },
  teeth: { map: h16Fiends(0.03, 0.94, h16Teeth), step: 0.7, of: h16At(11) },
  beard: { map: h16Fiends(0.1, 0.94, h16Beard), step: 0.7, of: h16At(32) },
  cogs: { map: h16Fiends(0.03, 0.9, h16Cogs), step: 0.7, of: h16At(38) },
  lady: { map: h16Fiends(0.08, 0.86, h16Lady), step: 0.7, of: h16At(31) },
  confetti: { map: h16Fiends(0, 0.94, h16Confetti), step: 0.7, of: h16At(33) },
  spatter: { map: h16Fiends(0.05, 0.9, h16Spatter), step: 0.7, of: h16At(34) },
  skulls: { map: h16Skulls(true), step: 0.7, of: h16At(21, 37) },
  doomed: { map: h16Skulls(false), step: 0.7, of: h16At(26) },
  cats: { map: h16Cats, step: 0.7, of: h16At(30) },
  garden: { map: h16Skulls(true, true), step: 0.7, of: h16At(20) },
  rimmed: { map: h16Fiends(0.03, 0.9, h16Rim), step: 0.7, of: h16At(29) },
  camo: { map: h16Fiends(0, 0.94, h16Camo), step: 0.7, of: h16At(35) },
} });

// --- Booper-Omniclectic: Other Creations ------------------------------------------------------------------
// What the maker made besides keycaps. First a sitting elephant, eyes shut with pleasure, ears hanging, its trunk curled
// up in front of its feet; then a pizza hero, the knob of a gear stick, two clay squirrels, pins, a keychain and magnets.

const h16Trunk = [0, -0.36, 1.3, 0.3, 0.06, -0.66, 0.98, 0.22, 0.08, -0.84, 0.62, 0.19, -0.1, -0.9, 0.36, 0.185, -0.36, -0.88, 0.34, 0.18, -0.52, -0.86, 0.54, 0.16, -0.4, -0.9, 0.76, 0.13];
const h16Elephant = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(egg(x, y - 0.18, z - 0.62, 0.72, 0.64, 0.74), 0);
  melt(limb(x, y, z, 0, 0.1, 0.9, 0, 0.02, 1.3, 0.55, 0.46), 0.15, 0);
  // Legs: the front ones like posts, the hind ones stretched out sideways, soles to the front.
  add(limb(ax, y, z, 0.3, -0.3, 0.75, 0.3, -0.62, 0.2, 0.2, 0.24), 0);
  add(limb(ax, y, z, 0.56, 0.05, 0.34, 0.84, -0.5, 0.28, 0.3, 0.25), 0);
  add(smax(hypot(ax - 0.86, z - 0.28) - 0.28, abs(y + 0.62) - 0.12, 0.08), 0);
  if (z < 0.3 && y < -0.5) sink(min(abs(ax - 0.24), abs(ax - 0.38), abs(ax - 0.78), abs(ax - 0.94)) + max(0, z - 0.16) - 0.012, 0.03, 2);
  if (z > 0.6) {
    // The head: a high brow, cheeks, and ears that hang down both sides.
    melt(egg(x, y + 0.08, z - 1.42, 0.52, 0.48, 0.44), 0.1, 0);
    melt(egg(ax - 0.26, y + 0.3, z - 1.1, 0.26, 0.24, 0.22), 0.1, 0);
    const p = (ax - 0.62) - 0.22 * (1.7 - z);
    add(smax(disc(y - 0.02 - 0.1 * (1.4 - z), z - 1.24, 0.3, 0.52), abs(p + 0.05) - 0.075, 0.08), 0);
    add(ball(ax - 0.5, y - 0.02, z - 1.66, 0.13), 0);
    add(limb(ax, y, z, 0.36, -0.5, 1.02, 0.4, -0.66, 0.94, 0.09, 0.07), 3);
  }
  melt(tube(x, y, z, h16Trunk), 0.05, 0);
  if (y < -0.3) {
    add(hypot(hypot(x + 0.4, z - 0.8) - 0.09, y + 0.97) - 0.045, 2);
    if (z > 1 && dist() < 0.03) paint(max(abs(z - 1.4 + 3.4 * (ax - 0.26) ** 2) - 0.045, abs(ax - 0.26) - 0.15), 1);
  }
  return max(dist(), -z);
};

/** Pete-Zzaman: a hero in a cheese-yellow cowl and cape with pepperoni on it, a slice held high, standing on pizza. */
const h16PeteCape = [-0.34, 1.32, -0.56, 1.0, -0.62, 0.78, -0.86, 0.64, -0.8, 0.46, -0.62, 0.42, -0.66, 0.26, -0.98, 0.12, -0.9, 0.05, 0.5, 0.05, 0.56, 0.4, 0.48, 0.9, 0.34, 1.32];
const h16Pete = (x, y, z) => {
  begin();
  add(smax(hypot(x, y) - 0.98, abs(z - 0.05) - 0.05, 0.03), 5);
  if (dist() < 0.02) { const a = noise(x * 5 + 9, y * 5 + 9, 1, 7); paint(0.62 - a, 5); paint(a - 0.4, 6); paint(hypot(x - 0.1, y + 0.66) - 0.15, 4); paint(hypot(x + 0.62, y - 0.42) - 0.15, 4); }
  // Cape.
  const c = poly(x, z, h16PeteCape), fold = 0.24 + 0.05 * sin(x * 8 + z * 2) + 0.1 * z * (1 - z) - 0.5 * max(0, -0.5 - x) * smooth(0.8, 0.3, z);
  add(smax(c, abs(y - fold) - 0.05, 0.05) * 0.8, 1);
  if (material() === 1) paint(hypot(x + 0.74, z - 0.24) - 0.13, 4);
  if (hypot(x, y) > 0.75) return dist();
  const ax = abs(x);
  // Legs, wide apart, and the arms: one up with the slice, one bent with a pistol.
  add(tube(ax, y, z, [0.1, 0, 0.72, 0.115, 0.32, -0.12, 0.46, 0.085, 0.36, 0.0, 0.14, 0.065, 0.4, -0.16, 0.1, 0.055]), 2);
  add(tube(x, y, z, [-0.2, 0.04, 1.2, 0.095, -0.44, -0.02, 1.24, 0.07, -0.42, -0.04, 1.6, 0.06, -0.36, -0.06, 1.68, 0.07]), 2);
  add(tube(x, y, z, [0.2, 0.04, 1.2, 0.095, 0.46, -0.06, 0.98, 0.07, 0.42, -0.22, 1.16, 0.06]), 2);
  add(limb(x, y, z, 0.36, -0.26, 1.24, 0.6, -0.3, 1.24, 0.05, 0.04), 7);
  add(slab(poly(x, z, [-0.5, 1.6, -0.14, 1.6, -0.3, 1.94]), y + 0.1, -0.05, 0.05, 0.03), 1);
  paint(max(abs(z - 1.63) - 0.03, abs(y + 0.1) - 0.08, abs(x + 0.33) - 0.2), 7);
  // Chest, belly, and a slice for a loincloth.
  add(egg(x, y, z - 1.12, 0.25, 0.16, 0.24), 2);
  melt(egg(x, y + 0.02, z - 0.84, 0.17, 0.15, 0.2), 0.08, 2);
  melt(egg(ax - 0.1, y + 0.11, z - 1.14, 0.1, 0.06, 0.08), 0.03, 2);
  add(max(hypot(x, y * 1.1) - 0.18, abs(z - 0.7) - 0.035), 7);
  add(slab(poly(x, z, [-0.13, 0.7, 0.13, 0.7, 0, 0.44]), y + 0.15, -0.04, 0.04, 0.02), 1);
  paint(hypot(x - 0.03, z - 0.62, y + 0.19) - 0.06, 4);
  // Collar with a pepperoni for a brooch.
  add(hypot(hypot(x, y) - 0.2, (z - 1.32) * 0.9 - 0.12 * y) - 0.07, 1);
  add(egg(x, y + 0.28, z - 1.28, 0.065, 0.04, 0.05), 4);
  // Head: chin and grin below the cowl, a wing over each ear.
  if (z > 1.3) {
    add(egg(x, y, z - 1.52, 0.15, 0.16, 0.18), 2);
    add(max(egg(x, y - 0.005, z - 1.53, 0.175, 0.185, 0.2), 1.52 - 0.35 * (y + 0.1) - z), 1);
    add(limb(ax, y, z, 0.17, 0.02, 1.5, 0.25, 0.08, 1.8, 0.05, 0.02), 1);
    paint(max(disc(ax - 0.065, z - 1.57, 0.04, 0.02), y), 7);
    paint(max(disc(x, z - 1.43, 0.07, 0.025), y), 7);
  }
  return dist();
};

/** An elephant's head on a black shaft: wide ribbed ears, white tusks, trunk tucked under. */
const h16Shifter = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(hypot(x, y) - 0.24, z - 0.9, 0.03), 5);
  add(smax(hypot(x, y) - 0.46, z - 0.14, 0.06), 5);
  add(hypot(hypot(x, y) - 0.26, z - 0.24) - 0.06, 5);
  if (z > 0.15) {
    add(egg(x, y - 0.02, z - 1.2, 0.54, 0.58, 0.47), 0);
    melt(egg(x, y + 0.14, z - 1.46, 0.36, 0.4, 0.26), 0.12, 0);
    melt(tube(x, y, z, [0, -0.4, 1.16, 0.34, 0, -0.76, 0.96, 0.25, 0, -0.92, 0.66, 0.2, 0, -0.84, 0.4, 0.17, 0, -0.62, 0.3, 0.15, 0, -0.44, 0.42, 0.12]), 0.12, 0);
    // Ears, set back like sails.
    const p = (ax - 0.36) * 0.82 + (y - 0.16) * 0.57, n = (y - 0.16) * 0.82 - (ax - 0.36) * 0.57, q = z - 1.12 + 0.25 * p;
    if (p > -0.1) {
      const a = atan2(q, p + 0.12);
      melt(smax(disc(p - 0.36, q, 0.5, 0.62), abs(n - 0.1 * sin(p * 5)) - 0.055, 0.06) * 0.85, 0.06, 0);
      if (dist() < 0.05 && p > 0.12) swell(0.02 * sin(a * 16));
      melt(limb(p, q, n, 0.1, 0.5, 0.02, 0.62, 0.46, 0, 0.08, 0.07), 0.06, 0);
    }
    if (y < 0.1) {
      carve(egg(ax - 0.4, y + 0.1, z - 1.46, 0.12, 0.14, 0.1), 0.08, 0);
      const e = hypot(ax - 0.44, y + 0.32, z - 1.24);
      melt(e - 0.19, 0.06, 0);
      add(hypot(ax - 0.5, y + 0.38, z - 1.25) - 0.115, 1);
      add(hypot(hypot((ax - 0.52) * 0.7 - (y + 0.4) * -0.7, z - 1.25) - 0.13, (ax - 0.52) * 0.7 - (y + 0.4) * 0.7 - 0.02) - 0.035, 0);
      melt(limb(ax, y, z, 0.22, -0.42, 1.0, 0.3, -0.66, 0.92, 0.17, 0.13), 0.06, 0);
      add(tube(ax, y, z, [0.29, -0.62, 0.92, 0.1, 0.36, -0.86, 0.94, 0.075, 0.42, -1.06, 1.06, 0.02]), 3);
    }
  }
  return max(dist(), -z);
};

/** A flying squirrel in a pilot's jacket. way: which side it looks to; pilot: goggles up, saluting, or standing on its round base among odds and ends. */
const h16Squirrel = (way, pilot) => (x0, y, z0) => {
  const x = x0 * way, z = pilot ? z0 : (z0 - 0.16) / 0.92, ax = abs(x);
  begin();
  if (!pilot) {
    add(smax(hypot(x0, y) - 1.0, abs(z0 - 0.08) - 0.08, 0.04), 5);
    if (z0 < 0.5) {
      add(min(smax(hypot(x0 - 0.66, y + 0.3) - 0.22, abs(z0 - 0.2) - 0.05, 0.03), smax(hypot(x0 - 0.7, y + 0.26) - 0.19, abs(z0 - 0.3) - 0.045, 0.03), smax(hypot(x0 - 0.62, y + 0.32) - 0.16, abs(z0 - 0.39) - 0.04, 0.03)), 4);
      add(min(smax(hypot(x0 + 0.68, y + 0.42) - 0.15, abs(z0 - 0.21) - 0.06, 0.03), limb(x0, y, z0, -0.42, -0.62, 0.22, -0.3, -0.8, 0.22, 0.08, 0.08), ball(x0 + 0.58, y + 0.68, z0 - 0.2, 0.08)), 4);
    }
  }
  // Feet, thighs, hips and the great brush of a tail.
  add(limb(ax, y, z, 0.3, -0.12, 0.1, 0.36, -0.42, 0.07, 0.11, 0.09), 0);
  if (z < 0.14) sink(min(abs(ax - 0.32), abs(ax - 0.4)) + max(0, y + 0.38) - 0.01, 0.03, 2);
  add(limb(ax, y, z, 0.2, 0, 0.6, 0.29, -0.08, 0.24, 0.24, 0.12), 0);
  melt(egg(x, y - 0.02, z - 0.62, 0.36, 0.3, 0.24), 0.08, 0);
  const t = x0;
  add(egg(t + 0.62, y - 0.22, z - 0.34, 0.38, 0.4, 0.34), 0);
  melt(limb(t, y, z, -0.68, 0.22, 0.5, -0.6, 0.12, 0.92, 0.2, 0.03), 0.1, 0);
  // Jacket: a hem, a zip and a collar.
  add(egg(x, y, z - 1.0, 0.31, 0.26, 0.36), 3);
  melt(hypot(hypot(x / 1.12, y) - 0.25, z - 0.78) - 0.05, 0.04, 3);
  add(hypot(hypot(x, y) - 0.19, z - 1.27 - 0.15 * y) - 0.065, 3);
  if (y < 0) sink(max(abs(x - 0.03) - 0.014, abs(z - 1.0) - 0.24), 0.03, 2);
  // Arms.
  add(tube(x, y, z, [0.24, -0.02, 1.16, 0.12, 0.42, -0.14, 0.94, 0.1, 0.26, -0.34, 0.94, 0.075]), 3);
  add(ball(x - 0.2, y + 0.38, z - 0.95, 0.08), 0);
  if (pilot) { add(tube(x, y, z, [-0.24, -0.02, 1.16, 0.12, -0.56, -0.16, 1.02, 0.1, -0.52, -0.26, 1.34, 0.07]), 3); add(limb(x, y, z, -0.51, -0.27, 1.4, -0.36, -0.3, 1.6, 0.075, 0.045), 0); }
  else { add(tube(x, y, z, [-0.24, -0.02, 1.16, 0.12, -0.36, -0.16, 0.94, 0.1, -0.12, -0.34, 0.92, 0.075]), 3); add(ball(x + 0.06, y + 0.38, z - 0.93, 0.08), 0); }
  if (z > 1.2) {
    // Head, turned aside: p runs along the snout, q across it.
    const Y = y + 0.02, W = z - 1.54, p = x * 0.8 - Y * 0.6, q = x * 0.6 + Y * 0.8, aq = abs(q);
    add(egg(p, q, W, 0.33, 0.28, 0.26), 0);
    melt(limb(p, aq, W, 0.18, 0, -0.05, 0.42, 0, -0.07, 0.19, 0.11), 0.08, 0);
    add(egg(p - 0.52, q, W + 0.02, 0.05, 0.06, 0.045), 2);
    if (p > 0.3) sink(abs(W + 0.13 - 0.1 * (p - 0.4)) - 0.012, 0.03, 2);
    add(egg(p - 0.18, aq - 0.2, W - 0.05, 0.1, 0.07, 0.1), 1);
    // The helmet: crown, back and a rolled edge.
    add(max(egg(p + 0.02, q, W - 0.01, 0.36, 0.31, 0.29), p - 0.06 - 0.35 * W), 3);
    melt(max(abs(egg(p + 0.02, q, W - 0.01, 0.36, 0.31, 0.29)) - 0.03, abs(p - 0.06 - 0.35 * W) - 0.03), 0.03, 3);
    add(egg(p + 0.14, aq - 0.3, W + 0.04, 0.1, 0.05, 0.12), 3);
    if (pilot) {
      const g = aq - 0.17, h = W - 0.22, u = p + 0.02;
      add(smax(hypot(g, (h * 0.8 - u * 0.6)) - 0.15, abs(h * 0.6 + u * 0.8) - 0.07, 0.03), 3);
      add(smax(hypot(g, (h * 0.8 - u * 0.6)) - 0.1, abs(h * 0.6 + u * 0.8) - 0.085, 0.02), 4);
    } else add(egg(p + 0.24, aq - 0.2, W - 0.14, 0.09, 0.08, 0.1), 0);
  }
  return max(dist(), -z0);
};

/** Pins lean back on the clasp behind them: u across, v up the plate, n out of it. */
const h16Clasp = (x, y, z) => { add(limb(x, y, z, 0, 0.34, 0.76, 0, 0.62, 0.1, 0.07, 0.07), 5); add(smax(hypot(x, y - 0.6) - 0.2, abs(z - 0.08) - 0.08, 0.04), 5); };

/** The pilot cat as an enamel pin: white face, purple leather helmet, goggles pushed up, gold lines. */
const h16CatPin = (x, y, z) => {
  const v = y * 0.825 + (z - 0.66) * 0.565, n = (z - 0.66) * 0.825 - y * 0.565, u = x, au = abs(x);
  begin();
  h16Clasp(x, y, z);
  if (abs(n) > 0.3) return min(dist(), abs(n) - 0.12);
  const hood = smin(disc(u, v - 0.02, 0.74, 0.66), rect(u, v + 0.1, 0.66, 0.52, 0.3), 0.05);
  const ear = poly(au, v, [0.38, 0.6, 0.72, 1.06, 0.8, 0.4]), strap = line(au, v, 0.56, -0.5, 0.66, -0.94, 0.095);
  const gog = disc(au - 0.34, v - 0.56, 0.3, 0.2), all = min(hood, ear - 0.02, strap, gog);
  add(slab(all, n, -0.07, 0.07, 0.03), 6);
  if (dist() < 0.05 && n > 0) {
    const g = 0.04, face = smin(disc(u, v + 0.16, 0.56, 0.46), rect(u, v + 0.18, 0.5, 0.4, 0.2), 0.04);
    paint(max(ear + g, -(hood - g)), 7);
    paint(max(poly(au, v, [0.58, 0.68, 0.68, 0.84, 0.7, 0.64]), -(hood - g)), 6);
    paint(strap + g, 8); paint(hood + g, 8);
    paint(abs(line(au, v, 0.64, 0.1, 0.62, -0.5, 0.02)) - 0.012, 6);
    paint(face, 6); paint(face + g, 7);
    paint(gog, 6); paint(gog + 0.05, 9); paint(disc(au - 0.28, v - 0.61, 0.07, 0.035), 7);
    paint(line(u, v, -0.08, 0.56, 0.08, 0.56, 0.05), 6);
    // Shut eyes with lashes, a nose, a mouth and freckles.
    paint(max(abs(hypot(au - 0.27, v - 0.06) - 0.15) - 0.03, v - 0.03), 2);
    paint(min(line(au, v, 0.38, -0.03, 0.48, 0.05, 0.024), line(au, v, 0.35, -0.08, 0.46, -0.05, 0.024)), 2);
    paint(poly(au, v, [0, -0.16, 0.12, -0.16, 0.1, -0.24, 0, -0.32]), 2);
    paint(min(line(au, v, 0, -0.3, 0, -0.46, 0.024), line(au, v, 0, -0.46, 0.16, -0.52, 0.024)), 2);
    paint(min(hypot(au - 0.3, v + 0.26), hypot(au - 0.38, v + 0.22), hypot(au - 0.36, v + 0.32)) - 0.022, 2);
  }
  return max(dist(), -z);
};

/** An astronaut afloat across a purple night, two fingers up, on a round pin edged with gold. */
const h16CosmoPin = (x, y, z) => {
  const v = y * 0.825 + (z - 0.66) * 0.565, n = (z - 0.66) * 0.825 - y * 0.565, u = x;
  begin();
  h16Clasp(x, y, z);
  if (abs(n) > 0.3) return min(dist(), abs(n) - 0.14);
  const r = hypot(u + 0.06, v - 0.02);
  const legA = min(line(u, v, 0.22, -0.12, 0.76, -0.12, 0.17), line(u, v, 0.76, -0.14, 0.76, -0.44, 0.13), line(u, v, 0.76, -0.44, 0.9, -0.66, 0.1));
  const legB = min(line(u, v, 0.18, -0.26, 0.56, -0.46, 0.17), line(u, v, 0.56, -0.48, 0.56, -0.8, 0.13), line(u, v, 0.56, -0.82, 0.74, -0.95, 0.09));
  const helm = disc(u + 0.26, v - 0.3, 0.27, 0.26), body = line(u, v, -0.16, 0.0, 0.2, -0.14, 0.27), pack = line(u, v, -0.5, 0.06, -0.44, -0.12, 0.09);
  const armA = min(line(u, v, 0.18, 0.02, 0.46, 0.08, 0.12), line(u, v, 0.46, 0.08, 0.6, 0.34, 0.09), disc(u - 0.62, v - 0.4, 0.1, 0.1), line(u, v, 0.58, 0.42, 0.52, 0.6, 0.042), line(u, v, 0.66, 0.42, 0.7, 0.6, 0.042));
  const armB = min(line(u, v, -0.3, -0.04, -0.38, -0.3, 0.12), line(u, v, -0.38, -0.32, -0.14, -0.38, 0.09));
  const suit = min(legA, legB, helm, body, pack, armA, armB);
  add(slab(min(r - 0.94, suit - 0.03), n, -0.08, 0.05, 0.03), 6);
  add(slab(suit - 0.02, n, -0.08, 0.09, 0.02), 6);
  if (dist() < 0.05 && n > 0) {
    const g = 0.028;
    if (suit > 0.02) {
      paint(r - 0.84, 8);
      if (r < 0.84) {
        paint(max(0.66 - hypot(u + 0.02, v - 0.5), -0.44 + 0.9 * u - v, v + 0.34), 10);
        for (const [a, b, s] of H16_STARS) paint(min(max(abs(u - a) - s * 1.3, abs(v - b) - s * 0.4), max(abs(u - a) - s * 0.4, abs(v - b) - s * 1.3)), 7);
      }
    } else {
      paint(pack + g, 7); paint(armB + g, 7); paint(legA + g, 7); paint(legB, 6); paint(legB + g, 7); paint(body, 6); paint(body + g, 7); paint(armA + g, 7); paint(armB, 6); paint(armB + g, 7);
      paint(helm, 6); paint(helm + g, 7);
      paint(disc(u + 0.19, v - 0.31, 0.19, 0.2), 6); paint(disc(u + 0.19, v - 0.31, 0.165, 0.175), 11); paint(disc(u + 0.25, v - 0.38, 0.05, 0.035), 7);
      const p = (u - 0.1) * 0.92 - (v - 0.0) * 0.38, q = (v - 0.0) * 0.92 + (u - 0.1) * 0.38;
      paint(rect(p, q, 0.17, 0.13, 0.02), 6); paint(rect(p, q, 0.145, 0.105, 0.02), 7);
      paint(min(hypot(p + 0.05, q + 0.03) - 0.04, rect(p - 0.05, q - 0.03, 0.05, 0.025)), 6);
      paint(min(line(u, v, 0.4, -0.02, 0.44, -0.24, 0.018), line(u, v, 0.66, -0.34, 0.86, -0.34, 0.018), line(u, v, 0.46, -0.68, 0.66, -0.68, 0.018), line(u, v, 0.4, -0.24, 0.32, -0.46, 0.018), line(u, v, 0.5, 0.26, 0.64, 0.22, 0.018), line(u, v, -0.26, -0.26, -0.24, -0.44, 0.018)), 6);
    }
  }
  return max(dist(), -z);
};
const H16_STARS = [[-0.12, 0.74, 0.05], [-0.4, 0.62, 0.065], [0.24, 0.56, 0.05], [0.36, 0.66, 0.06], [-0.7, 0.24, 0.06], [-0.78, -0.06, 0.05], [-0.62, -0.26, 0.06], [-0.3, -0.62, 0.05], [0.12, -0.66, 0.06], [0.72, 0.1, 0.05]];

/** A round charm crowded with teal masks, a purple note, mushrooms and leaves on dark glitter; the chain runs off behind. */
const h16MaskEdge = [-0.96, 0.32, -0.62, 0.62, -0.14, 0.72, 0.12, 0.6, 0.44, 0.48, 0.5, 0.22, 0.28, 0, -0.12, 0, -0.5, -0.06, -0.86, 0.08];
const h16Charm = (x, y, z) => {
  const u = x, v = (y + 0.08) * 1.04, r = hypot(u, v);
  begin();
  // Chain and split ring.
  if (y > 0.4) {
    const a = -(x + 0.2), t = clamp(round(a / 0.17), 0, 3), p = a - t * 0.17, q = y - 0.88 - 0.05 * t;
    add(t % 2 < 1 ? hypot(hypot(p, q) - 0.075, z - 0.12) - 0.03 : hypot(hypot(p, z - 0.12) - 0.075, q) - 0.03, 5);
    add(hypot(hypot(x + 0.92, y - 0.86) - 0.2, z - 0.08) - 0.04, 5);
  }
  add(smax(r - 0.9, abs(z - 0.13) - 0.13, 0.1), 0);
  if (z > 0.05 && r < 1.1) {
    const f = 0.24, wob = 0.03 * sin(u * 9 + v * 4);
    // Two masks, one laughing over the other, with grooves for the brows and holes for eyes and mouths.
    const m = poly(u, v, h16MaskEdge) * 0.9;
    add(smax(m, abs(z - f - 0.06) - 0.12, 0.07), 1);
    if (material() === 1 && dist() < 0.05) {
      sink(abs(v - 0.34 - 0.6 * (u + 0.44) ** 2 - 0.5 * (u + 0.2)) - 0.012, 0.03, 1);
      sink(abs(hypot(u + 0.18, v - 0.5) - 0.24) - 0.014, 0.04, 1);
      sink(min(disc((u + 0.66) * 0.8 + (v - 0.3) * 0.6, (v - 0.3) * 0.8 - (u + 0.66) * 0.6, 0.14, 0.06), disc(u + 0.12, v - 0.56, 0.12, 0.05), disc(u - 0.2, v - 0.42, 0.05, 0.07), disc(u + 0.2, v - 0.16, 0.05, 0.09), disc(u - 0.04, v - 0.3, 0.08, 0.05)), 0.08, 2);
    }
    // The note, a bent bar with a ring for its head.
    const note = min(line(u, v, -0.14, 0.52, 0.34, 0.3, 0.05), line(u, v, -0.14, 0.52, -0.5, -0.14, 0.05), line(u, v, 0.34, 0.3, 0.12, -0.02, 0.05), line(u, v, -0.5, -0.14, -0.28, -0.24, 0.05));
    add(slab(note, z, 0.1, f + 0.24, 0.02), 7);
    add(hypot(hypot(u + 0.5, v + 0.4) - 0.12, z - f - 0.03) - 0.06, 7);
    // Mushrooms.
    add(limb(u, v, z, 0.12, -0.3, f + 0.08, -0.26, -0.68, f + 0.03, 0.09, 0.14), 9);
    add(smax(egg((u - 0.22) * 0.86 - (v + 0.12) * 0.5, (v + 0.12) * 0.86 + (u - 0.22) * 0.5, z - f - 0.06, 0.42, 0.27, 0.2), -(hypot(u - 0.1, v + 0.44) - 0.23), 0.04), 8);
    if (material() === 8 && dist() < 0.04) sink(min(hypot(u - 0.24, v + 0.04), hypot(u - 0.42, v + 0.14), hypot(u - 0.08, v - 0.02)) - 0.045, 0.03, 8);
    add(smax(egg(u + 0.76, v + 0.08, z - f, 0.22, 0.15, 0.13), -0.18 - v, 0.03), 11);
    add(limb(u, v, z, -0.74, -0.18, f, -0.82, -0.34, f, 0.045, 0.05), 9);
    add(smax(egg(u + 0.66, v + 0.5, z - f, 0.2, 0.15, 0.13), -0.6 - v, 0.03), 8);
    // Leaves on a winding stalk.
    add(tube(u, v, z, [0.56, 0.34, f, 0.03, 0.76, 0.02, f, 0.03, 0.68, -0.34, f, 0.035, 0.36, -0.64, f, 0.03, 0.04, -0.8, f, 0.02]), 10);
    for (const [a, b, c, s] of H16_LEAVES) {
      const p = (u - a) * c + (v - b) * s, q = (v - b) * c - (u - a) * s;
      if (hypot(p, q) < 0.3) { add(smax(max(disc(p, q - 0.06, 0.2, 0.17), disc(p, q + 0.06, 0.2, 0.17)), abs(z - f - 0.04) - 0.055, 0.03), 10); sink(max(abs(q) - 0.01, abs(p) - 0.11), 0.03, 0); }
    }
  }
  return max(dist(), -z);
};
const H16_LEAVES = [[0.6, 0.2, 0.3, 0.95], [0.78, -0.06, 0.8, -0.6], [0.32, -0.76, 0.95, -0.3], [0.48, -0.5, 0.6, 0.8]];

model('37e54674', 'Booper-Omniclectic', 'Other Creations', 'body p1 dark p3 p4 p5 p6 p7 p8 p9 p10 p11 face eye nose lip ear tuft button visor ring hose', {
  p1: 'body', dark: 'body', p3: 'body', p4: 'body', p5: 'body', p6: 'p1', p7: 'body', p8: 'body', p9: 'body', p10: 'body', p11: 'body',
  face: 'body', eye: 'body', nose: 'face', lip: 'nose', ear: 'face', tuft: 'ear', button: 'body', visor: 'body', ring: 'body', hose: 'body',
}, h16Elephant, { step: 0.7, shapes: {
  pete: { map: h16Pete, step: 0.6, of: h16At(1) },
  shifter: { map: h16Shifter, step: 0.7, of: h16At(2) },
  squirrel: { map: h16Squirrel(-1, false), step: 0.7, of: h16At(3) },
  pilot: { map: h16Squirrel(1, true), step: 0.7, of: h16At(4) },
  catpin: { map: h16CatPin, step: 0.8, of: h16At(5) },
  charm: { map: h16Charm, step: 0.65, of: h16At(6) },
  cosmopin: { map: h16CosmoPin, step: 0.8, of: h16At(7) },
  keywok: borrow('k308237e9', h16At(8)),
  cosmonaut: borrow('cosmonaut', h16At(9)),
} });
