// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, smax, smooth, box, cap, tube } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { every } from '../parts.js';
import { metal, sunk, flat, above, path, edge, disc, line, poly, rect, anod, shiny } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt, PI } = Math;

// --- shared here --------------------------------------------------------------------------------

/** A key from metal() with something standing on it, which metal() alone would cut off. */
const over = (base, more) => (x, y, z) => {
  const d = base(x, y, z);
  if (dist() > 1e8) add(d, 0);
  more(x, y, z);
  return dist();
};
/** A tube's points [x, y, z, radius, …] with n - 1 more between every two, on a smooth curve through them. */
const bend = (p, n = 3) => {
  const at = (i, k) => p[4 * clamp(i, 0, p.length / 4 - 1) + k], out = [];
  for (let i = 0; i < p.length / 4 - 1; i++) for (let j = 0; j < n; j++) for (let k = 0; k < 4; k++) {
    const t = j / n, a = at(i - 1, k), b = at(i, k), c = at(i + 1, k), d = at(i + 2, k);
    out.push(b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))));
  }
  return [...out, ...p.slice(-4)];
};
// The same as ball(), egg() and limb(), but quicker, for figures of many parts.
const orb = (x, y, z, r) => sqrt(x * x + y * y + z * z) - r;
const oval = (x, y, z, a, b, c) => {
  const p = x / a, q = y / b, r = z / c, k = sqrt(p * p + q * q + r * r), l = p / a, m = q / b, n = r / c;
  return k < 1e-4 ? -min(a, b, c) : (k * (k - 1)) / sqrt(l * l + m * m + n * n);
};
const rod = (x, y, z, ax, ay, az, bx, by, bz, r1, r2 = r1) => {
  const px = x - ax, py = y - ay, pz = z - az, dx = bx - ax, dy = by - ay, dz = bz - az, t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz));
  const qx = px - dx * t, qy = py - dy * t, qz = pz - dz * t;
  return sqrt(qx * qx + qy * qy + qz * qz) - r1 - (r2 - r1) * t;
};
/** A tube like tube(), made once from its points: rope(p)(x, y, z). It is not worked out where it is too far away to matter. */
const rope = (p) => {
  const n = p.length / 4 - 1, seg = [], c = [0, 1, 2].map((k) => { const v = p.filter((_, i) => i % 4 === k); return (min(...v) + max(...v)) / 2; });
  let R = 0;
  for (let i = 0; i <= n; i++) R = max(R, hypot(p[4 * i] - c[0], p[4 * i + 1] - c[1], p[4 * i + 2] - c[2]) + p[4 * i + 3]);
  for (let i = 0; i < n; i++) { const [a, b, e, r, f, g, h, q] = p.slice(4 * i, 4 * i + 8), dx = f - a, dy = g - b, dz = h - e; seg.push([a, b, e, dx, dy, dz, 1 / (dx * dx + dy * dy + dz * dz), r, q - r]); }
  return (x, y, z) => {
    const far = orb(x - c[0], y - c[1], z - c[2], R);
    if (far > dist() + 0.1) return far;
    let d = 1e9;
    for (let i = 0; i < n; i++) {
      const s = seg[i], px = x - s[0], py = y - s[1], pz = z - s[2], t = clamp((px * s[3] + py * s[4] + pz * s[5]) * s[6]), qx = px - s[3] * t, qy = py - s[4] * t, qz = pz - s[5] * t;
      d = min(d, sqrt(qx * qx + qy * qy + qz * qz) - s[7] - s[8] * t);
    }
    return d;
  };
};

// --- Keychron: Hammer ---------------------------------------------------------------------------
// A square-headed hammer has struck the key and stuck there with one end: its handle, wound with wire, points up to the
// right. The top is beaten like rock and torn open by black cracks that run out from under the head.
const HAM_CRACKS = [
  [-0.1, 0.12, -0.3, 0.2, -0.4, 0.34, -0.6, 0.3], [-0.1, 0.02, -0.34, 0.04, -0.44, -0.04, -0.62, 0.02], [-0.02, -0.08, -0.2, -0.24, -0.42, -0.26, -0.5, -0.36],
  [0, -0.1, -0.08, -0.34, -0.22, -0.5], [-0.08, -0.34, 0.02, -0.52], [0.04, -0.1, 0.16, -0.3, 0.14, -0.46], [0.1, -0.06, 0.34, -0.24, 0.5, -0.5], [0.34, -0.24, 0.6, -0.28],
  [0.14, 0.06, 0.36, 0.1, 0.44, 0.02, 0.6, 0.06], [0.1, 0.18, 0.28, 0.36, 0.42, 0.34, 0.52, 0.46], [-0.02, 0.2, -0.06, 0.42, -0.2, 0.56],
];
const HAM_A = [0, -0.841, -0.541], HAM_H = [0.72, -0.37, 0.59], HAM_B = [0.696, 0.39, -0.606];
found('keychron-hammer', 'body top crack head grip', { top: 'body', head: 'body', grip: 'head' }, over(metal((u, v) => {
  if (abs(above()) < 0.12) swell(0.05 * (noise(u * 9, v * 9, 1.5, 5) - 0.5));
  flat(rect(u, v, 0.66, 0.66, 0.14), 1);
  let d = disc(u, v - 0.02, 0.2);
  for (const c of HAM_CRACKS) d = min(d, path(u, v, c, 0.024));
  sunk(d, 2, 0.07);
}, { wx: 0.72, wy: 0.72, cy: 0, high: 0.86, tilt: 0, dish: 0, edge: 0.03, corner: 0.17 }), (x, y, z) => {
  const X = x + 0.06, Y = y - 0.06, Z = z - 1.18;
  const a = X * HAM_A[0] + Y * HAM_A[1] + Z * HAM_A[2], h = X * HAM_H[0] + Y * HAM_H[1] + Z * HAM_H[2], b = X * HAM_B[0] + Y * HAM_B[1] + Z * HAM_B[2];
  // A square block with its corners cut off at both ends.
  add(max(abs(a) - 0.44, abs(h) - 0.29, abs(b) - 0.29, (abs(a) + abs(h) - 0.62) * 0.707, (abs(a) + abs(b) - 0.62) * 0.707, (abs(h) + abs(b) - 0.52) * 0.707), 3);
  add(max(hypot(a, b) - 0.085 - 0.02 * (h < 0.82 ? 0.5 + 0.5 * cos(h * 70) : 0), h - 1, 0.1 - h) * 0.9, 4);
}), { step: 0.7, list: [['Silver', { body: anod('#9da2a5'), top: shiny('#a4a8ab'), crack: '#1d1d20', head: anod('#a5a4a3'), grip: shiny('#8d99a3') }, 'Titanium head on anodised aluminium']] });

// --- KeyGeak: Vinyl Record Magnetic -------------------------------------------------------------
// A turntable: a black record lies on the near left corner of the key and hangs over its edge, in a round step cut into
// the top. A black arm with a weight on its end turns on a red post at the back right and rests on the record; the pin is red too.
const VIN_ARM = rope([0.88, 0.37, 1.3, 0.05, 0.36, 0.37, 1.3, 0.05, 0.1, 0.36, 1.3, 0.052, -0.14, 0.26, 1.3, 0.052, -0.5, 0.05, 1.24, 0.05]);
found('keygeak-vinyl-record-magnetic', 'body record arm red', { arm: 'record' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.06, 0, 1.08), 0);
  if (z < 0.7) return dist();
  const u = x + 0.42, v = y + 0.36, r = hypot(u, v);
  // The step: a quarter circle round the record, open to the front and the left.
  if (dist() < 0.3) carve(max(min(r - 0.72, max(x - 0.33, v), max(y - 0.36, u)), 0.94 - z), 0.02, 0);
  // Seven grooves run round the label.
  const rib = r > 0.24 && r < 0.61 ? 0.016 * cos((r - 0.24) * 2 * PI * 13.5) : 0;
  add(smax(r - 0.65, abs(z - 1.05) - 0.06 - rib, 0.03) * 0.85, 1);
  add(smax(r - 0.09, abs(z - 1.14) - 0.08, 0.03), 3);
  add(VIN_ARM(x, y, z), 2);
  add(smax(hypot(y - 0.37, z - 1.3) - 0.09, abs(x - 0.79) - 0.14, 0.03), 2);
  add(smax(hypot(x - 0.36, y - 0.37) - 0.15, abs(z - 1.22) - 0.22, 0.04), 3);
  return dist();
}, { list: [
  ['White', { body: '#e9ecec', record: '#1f2327', red: shiny('#e0453a') }, 'Epoxy resin'],
  ['Green', { body: '#1f7461', record: '#1f2327', red: shiny('#e0453a') }, 'Epoxy resin'],
  ['Silver', { body: shiny('#c3c8cc'), record: '#1f2327', red: shiny('#e0453a') }, 'Epoxy resin'],
  ['Coffee', { body: '#63383a', record: '#1f2327', red: shiny('#e0453a') }, 'Epoxy resin'],
] });

// --- KeyRelic: Heresy ---------------------------------------------------------------------------
// The heresiarch burns and screams: angry brows like two waves, eyes pressed shut under them, a short nose, and a long
// oval mouth wide open with a thick lip round it. The face fills the whole top and its chin hangs over the front edge.
const HER_BROW = rope(bend([0.67, 0.2, -0.05, 0.05, 0.61, 0.46, 0.02, 0.065, 0.46, 0.58, 0.04, 0.075, 0.28, 0.5, 0.05, 0.075, 0.07, 0.42, 0.04, 0.06]));
const HER_FROWN = rope(bend([0.68, 0.7, -0.03, 0.05, 0.44, 0.74, 0, 0.065, 0.27, 0.65, 0.02, 0.06, 0.08, 0.5, 0.03, 0.045]));
const HER_LID = rope(bend([0.18, 0.28, -0.05, 0.04, 0.38, 0.24, -0.02, 0.055, 0.67, 0.11, -0.02, 0.06]));
const HER_FOLD = rope(bend([0.23, 0.08, 0.02, 0.05, 0.32, -0.14, 0.02, 0.08, 0.42, -0.31, 0.01, 0.075, 0.67, -0.4, -0.03, 0.06]));
const HER_JAW = rope(bend([0.3, -0.78, -0.02, 0.08, 0.42, -0.7, 0.01, 0.075, 0.67, -0.71, -0.03, 0.08]));
found('keyrelic-heresy', 'body face dark', { face: 'body' }, metal((u, v) => {
  const a = abs(u), h = above();
  flat(rect(u, v, 0.7, 0.86), 1);
  if (h > 0.4) return;
  // The cheeks sink in, the sockets much deeper.
  carve(oval(a - 0.54, v + 0.12, h - 0.06, 0.2, 0.22, 0.11), 0.08, 1);
  carve(oval(a - 0.37, v - 0.39 + 0.15 * (a - 0.36), h - 0.07, 0.3, 0.14, 0.2), 0.05, 2);
  carve(oval(a - 0.28, v + 0.42, h - 0.08, 0.09, 0.32, 0.13), 0.08, 1);
  melt(oval(a - 0.4, v - 0.28, h + 0.1, 0.24, 0.1, 0.12), 0.04, 1);
  melt(HER_LID(a, v, h), 0.05, 1);
  paint(max(line(a, v, 0.28, 0.21, 0.38, 0.19, 0.028), -h - 0.1), 2);
  melt(HER_BROW(a, v, h), 0.05, 1);
  melt(HER_FROWN(a, v, h), 0.06, 1);
  melt(rod(a, v, h, 0.045, 0.56, 0.03, 0.03, 0.4, 0.05, 0.03, 0.035), 0.02, 1);
  // Nose: a short bridge, a round tip and two wings.
  melt(rod(u, v, h, 0, 0.38, 0.03, 0, 0.15, 0.11, 0.075, 0.125), 0.05, 1);
  melt(rod(a, v, h, 0.06, 0.1, 0.08, 0.2, 0.04, 0.03, 0.08, 0.065), 0.03, 1);
  carve(oval(a - 0.1, v + 0.01, h - 0.08, 0.055, 0.045, 0.09), 0.02, 2);
  melt(HER_FOLD(a, v, h), 0.07, 1);
  // Jaw and chin, then the mouth, which goes deep into the key.
  melt(HER_JAW(a, v, h), 0.05, 1);
  melt(oval(u, v + 0.76, h + 0.06, 0.3, 0.2, 0.19), 0.06, 1);
  carve(oval(a - 0.48, v + 0.55, h - 0.02, 0.07, 0.05, 0.09), 0.03, 2);
  const m = disc(u, v + 0.44, 0.24, 0.35);
  melt(hypot(m * 0.95, h - 0.02) - 0.06, 0.03, 1);
  carve(max(0.655 - a, -0.1 - h), 0.03, 1);
}, { cy: 0.08, high: 1.12, tilt: 0.02, dish: -0.05, edge: 0.03, corner: 0.05, sides: (x, y, z) => {
  if (abs(x) < 0.3) carve(max(disc(x, y + 0.36, 0.24, 0.35) + 0.035, 0.6 - z), 0.02, 2);
} }), { step: 0.7, list: [
  ['Ruthenium', { body: shiny('#4b4a50'), face: shiny('#74757a'), dark: { c: '#19191b', matte: true } }, 'Bronze plated with ruthenium'],
] });

// --- KeyRelic: Gladiator Emperor ----------------------------------------------------------------
// A stern old Roman with a laurel wreath: heavy brows over sunken eyes, a long straight nose, deep folds beside it and a
// wide mouth that turns down. The face fills the top; the wreath stands up behind it, open in the middle.
const EMP_BROW = rope(bend([0.68, 0.24, -0.06, 0.05, 0.54, 0.41, 0.02, 0.055, 0.36, 0.48, 0.04, 0.06, 0.2, 0.42, 0.05, 0.06, 0.06, 0.4, 0.04, 0.05]));
const EMP_LID = rope(bend([0.16, 0.2, -0.05, 0.035, 0.36, 0.13, -0.01, 0.04, 0.67, 0.1, -0.04, 0.05]));
const EMP_FOLD = rope(bend([0.2, 0.03, 0, 0.05, 0.3, -0.12, 0.02, 0.06, 0.4, -0.32, 0.03, 0.06, 0.5, -0.46, 0.01, 0.05]));
const EMP_LIP = rope(bend([0, -0.34, 0.05, 0.05, 0.2, -0.35, 0.045, 0.05, 0.42, -0.44, 0.02, 0.035]));
const EMP_MOUTH = [0, -0.42, 0.24, -0.43, 0.43, -0.49, 0.52, -0.55];
const EMP_BAND = rope([0.68, 0.47, -0.02, 0.09, 0.4, 0.58, 0.05, 0.09, 0.12, 0.72, 0.08, 0.06]);
// The leaves, from the temples to the gap: [u, v, height of the foot, u, v, height of the tip, how wide].
const EMP_LEAVES = [
  [0.72, 0.42, 0.02, 0.46, 0.5, 0.1, 0.075], [0.52, 0.46, 0.05, 0.26, 0.58, 0.14, 0.075], [0.34, 0.54, 0.08, 0.05, 0.72, 0.18, 0.08],
  [0.72, 0.54, 0.05, 0.62, 0.78, 0.15, 0.075], [0.58, 0.56, 0.1, 0.46, 0.84, 0.2, 0.08], [0.44, 0.62, 0.12, 0.29, 0.88, 0.24, 0.08], [0.3, 0.68, 0.13, 0.08, 0.93, 0.28, 0.085],
].map(([p, q, r, s, t, w, b]) => rope([p, q, r, b * 0.6, (p + s) / 2, (q + t) / 2, (r + w) / 2 + 0.02, b, s, t, w, 0.015]));
found('keyrelic-gladiator-emperor', 'body face dark mouth', { face: 'body', mouth: 'dark' }, over(metal((u, v) => {
  const a = abs(u), h = above();
  flat(rect(u, v, 0.7, 0.86), 1);
  if (h > 0.4) return;
  carve(oval(a - 0.38, v - 0.29 + 0.15 * (a - 0.36), h - 0.05, 0.28, 0.13, 0.18), 0.04, 2);
  melt(oval(a - 0.38, v - 0.22, h + 0.08, 0.15, 0.085, 0.1), 0.02, 1);
  melt(EMP_LID(a, v, h), 0.05, 1);
  melt(EMP_BROW(a, v, h), 0.05, 1);
  melt(rod(a, v, h, 0.09, 0.52, 0.02, 0.07, 0.4, 0.05, 0.035, 0.04), 0.02, 1);
  // The part between the folds stands out like a muzzle.
  melt(oval(u, v + 0.24, h + 0.06, 0.4, 0.26, 0.13), 0.05, 1);
  melt(EMP_FOLD(a, v, h), 0.05, 1);
  melt(rod(u, v, h, 0, 0.4, 0.03, 0, 0.04, 0.14, 0.05, 0.095), 0.05, 1);
  melt(rod(a, v, h, 0.05, 0.02, 0.09, 0.19, -0.03, 0.03, 0.07, 0.06), 0.03, 1);
  carve(oval(a - 0.1, v + 0.1, h - 0.09, 0.075, 0.045, 0.06), 0.02, 2);
  carve(rod(u, v, h, 0, -0.13, 0.12, 0, -0.25, 0.1, 0.045, 0.03), 0.03, 1);
  // Lips, turned down at the ends, and the chin with its two ridges.
  melt(EMP_LIP(a, v, h), 0.03, 1);
  melt(rod(a, v, h, 0, -0.52, 0.02, 0.24, -0.53, 0, 0.055, 0.04), 0.03, 1);
  sunk(path(a, v, EMP_MOUTH, 0.016), 3, 0.02);
  melt(rod(a, v, h, 0.06, -0.6, 0.02, 0.07, -0.78, -0.02, 0.05, 0.06), 0.03, 1);
  melt(rod(a, v, h, 0.32, -0.66, -0.01, 0.67, -0.63, -0.04, 0.065, 0.06), 0.05, 1);
  carve(max(0.655 - a, -0.1 - h), 0.03, 1);
}, { cy: 0.08, high: 1.1, tilt: 0.02, dish: -0.05, edge: 0.03, corner: 0.05 }), (x, y, z) => {
  const a = abs(x), h = z - 1.1;
  if (y < 0.1 || z < 0.85) return;
  melt(EMP_BAND(a, y - 0.08, h), 0.03, 1);
  for (const leaf of EMP_LEAVES) add(leaf(a, y - 0.08, h), 1);
}), { step: 0.7, list: [
  ['Bronze', { body: shiny('#7d5f34'), face: shiny('#a57d38'), dark: { c: '#2a1a10', matte: true }, mouth: { c: '#5e3f1c', matte: true } }, 'Solid bronze'],
] });

// --- KeyRelic: Gladiator Corinthian -------------------------------------------------------------
// A Corinthian helmet lies on the key like a mask: a sharp ridge down the forehead into the nose guard, round eyes drawn
// out to a point, and two long cheek plates that end in points at the front with a narrow gap between them. A raised rim
// follows the openings and the lower edge, and it is dark inside.
const COR_OUT = [0, 0.86, 0.34, 0.84, 0.6, 0.72, 0.68, 0.5, 0.68, 0.08, 0.6, -0.1, 0.67, -0.3, 0.09, -0.89, 0, -0.89];
const COR_EYE = [0, -0.2, 0.11, -0.07, 0.065, 0.08, 0.075, 0.24, 0.14, 0.37, 0.28, 0.43, 0.43, 0.37, 0.61, 0.14, 0.42, 0.05, 0.27, 0.03, 0.11, -0.9, 0.09, -1.1, 0, -1.1];
found('keyrelic-gladiator-corinthian', 'body helmet dark', { helmet: 'body' }, over(metal(() => {}, { cy: 0.05, high: 0.96, dish: 0, tilt: 0, edge: 0.04, wx: 0.68, wy: 0.76, corner: 0.08 }), (x, y, z) => {
  if (z < 0.6 || dist() > 0.8) return;
  const a = abs(x), v = y - 0.05;
  const top = 1.42 - 0.2 * a - 0.5 * a * a - 0.55 * max(0, v - 0.4) ** 2 - 0.4 * max(0, -0.2 - v) ** 1.6;
  const out = poly(a, v, COR_OUT), hole = poly(a, v, COR_EYE), h = (z - top) * 0.8;
  add(smax(max(out, 0.8 - z), h, 0.03), 1);
  carve(max(hole, 0.75 - z), 0.01);
  // The rims.
  add(smax(max(abs(hole - 0.035) - 0.038, out), abs(h) - 0.045, 0.02), 1);
  if (v < 0) add(smax(abs(out + 0.03) - 0.045, max(abs(h) - 0.045, -hole), 0.02), 1);
  add(max(out + 0.06, h + 0.14, 0.8 - z, -0.84 - v), 2);
}), { step: 0.7, list: [
  ['Bronze', { body: shiny('#7d5f34'), helmet: shiny('#c2a052'), dark: { c: '#1d1c1e', matte: true } }, 'Solid bronze'],
] });

// --- KeyRelic: Terror Below ---------------------------------------------------------------------
// The thing from the deep: a folded octopus head with two black holes for eyes under heavy brows, two fat smooth
// tentacles that hang from between them like a beard, thinner ones beside those, and arms full of suckers that curl along the sides.
const TER_BEARD = rope(bend([0.17, -0.5, 1.14, 0.16, 0.2, -0.78, 0.98, 0.19, 0.22, -0.93, 0.72, 0.15, 0.36, -1.0, 0.46, 0.115, 0.42, -1.03, 0.24, 0.07], 6));
const TER_MID = rope(bend([0, -0.86, 0.6, 0.05, -0.07, -1.0, 0.4, 0.1, -0.02, -1.04, 0.2, 0.09, 0.12, -1.08, 0.06, 0.06]));
const TER_SIDE = rope(bend([0.46, -0.72, 0.82, 0.07, 0.56, -0.88, 0.6, 0.09, 0.68, -0.96, 0.34, 0.07]));
const TER_ARM = rope(bend([0.52, -0.62, 0.98, 0.12, 0.78, -0.72, 0.8, 0.13, 0.94, -0.72, 0.52, 0.12, 0.99, -0.5, 0.28, 0.1, 1.0, -0.26, 0.34, 0.08, 1.0, -0.26, 0.52, 0.06, 0.98, -0.38, 0.52, 0.04]));
const TER_LOOP = rope(bend([0.86, -0.42, 0.82, 0.08, 0.98, -0.12, 0.62, 0.1, 1.02, 0.28, 0.46, 0.1, 1.02, 0.66, 0.56, 0.09, 1.0, 0.76, 0.86, 0.075, 0.98, 0.52, 0.98, 0.06, 0.96, 0.4, 0.82, 0.05]));
const TER_BROW = rope(bend([0.1, -0.6, 1.14, 0.05, 0.24, -0.52, 1.32, 0.08, 0.48, -0.38, 1.38, 0.09, 0.74, -0.2, 1.24, 0.07]));
const TER_FOLDS = [
  rope(bend([0.06, -0.52, 1.24, 0.045, 0.12, -0.36, 1.45, 0.06, 0.34, -0.2, 1.54, 0.07, 0.62, 0, 1.42, 0.07, 0.84, 0.3, 1.06, 0.07], 2)),
  rope(bend([0, -0.18, 1.62, 0.06, 0.2, -0.06, 1.66, 0.07, 0.48, 0.16, 1.54, 0.07, 0.74, 0.5, 1.14, 0.07], 2)),
  rope(bend([0, 0.16, 1.69, 0.06, 0.2, 0.3, 1.64, 0.07, 0.42, 0.55, 1.4, 0.07, 0.5, 0.82, 0.98, 0.07], 2)),
];
// Suckers: [x, y, z, radius].
const TER_CUPS = [0.56, -0.74, 1.04, 0.06, 0.74, -0.83, 0.92, 0.06, 0.88, -0.85, 0.76, 0.055, 0.98, -0.83, 0.58, 0.05, 1.02, -0.72, 0.4, 0.045,
  0.72, -1.0, 0.36, 0.045, 0.84, -0.98, 0.34, 0.045, 0.74, -1.02, 0.2, 0.04, 0.86, -1.0, 0.18, 0.04, 0.42, -1.05, 0.12, 0.04, 0.56, -1.04, 0.12, 0.04,
  1.02, -0.2, 0.75, 0.045, 1.06, 0, 0.63, 0.045, 1.08, 0.2, 0.56, 0.045, 1.08, 0.4, 0.54, 0.04];
found('keyrelic-terror-below', 'body high eye', { high: 'body' }, (x, y, z) => {
  const a = abs(x);
  begin();
  add(cap(x, y, z, 0.93, 0.05, 0, 0.5), 0);
  melt(oval(x, y - 0.16, z - 0.84, 0.86, 0.82, 0.82), 0.1, 0);
  if (dist() > 0.45) return dist() - 0.36;
  melt(oval(x, y + 0.42, z - 0.5, 0.82, 0.54, 0.62), 0.12, 0);
  melt(oval(a - 0.6, y + 0.46, z - 0.89, 0.15, 0.13, 0.1), 0.05, 1);
  // Folds of skin over the head, polished only along their crests.
  if (z > 0.9) {
    const w = y + 0.05 * sin(9 * a);
    for (const f of TER_FOLDS) melt(f(a, w, z), 0.07, 0);
    if (dist() < 0.03) for (const f of TER_FOLDS) paint(f(a, w, z - 0.055) + 0.02, 1);
  }
  carve(oval(a - 0.45, y + 0.62, z - 1.1, 0.2, 0.32, 0.155), 0.04, 2);
  melt(TER_BROW(a, y, z), 0.05, 1);
  if (y < 0) {
    melt(TER_SIDE(a, y, z), 0.03, 1);
    melt(TER_MID(x, y, z), 0.03, 1);
    melt(TER_ARM(a, y, z), 0.03, 0);
    melt(TER_BEARD(a, y, z), 0.03, 1);
  }
  if (a > 0.6) add(TER_LOOP(a, y, z), 0);
  if (dist() > 0.3) return dist() - 0.1;
  let c = 1e9;
  if (a > 0.35) for (let i = 0; i < TER_CUPS.length; i += 4) c = min(c, orb(a - TER_CUPS[i], y - TER_CUPS[i + 1], z - TER_CUPS[i + 2], TER_CUPS[i + 3]));
  add(c, 1);
  carve(z, 0.02);
  return dist();
}, { step: 0.7, list: [
  ['Argentin alloy', { body: shiny('#4c4e50'), high: shiny('#9a968e'), eye: { c: '#141416', matte: true } }, 'Argentan alloy', 279],
  ['Sterling silver', { body: shiny('#5b6064'), high: shiny('#bdb4ad'), eye: { c: '#141416', matte: true } }, 'Sterling silver', 112],
] });

// --- Keylusion: Dragon Key ----------------------------------------------------------------------
// A chubby dragon's head, as square as the key: it slopes down to a wide closed mouth with a tusk at each corner. Plain
// round eyes lie in deep sockets under a row of knobs, and two ringed ram's horns roll down behind them.
const DRA_HORN = rope(bend([0.22, 0.5, 1.12, 0.17, 0.46, 0.66, 1.26, 0.23, 0.76, 0.74, 1.2, 0.23, 0.96, 0.74, 0.92, 0.2, 1.02, 0.66, 0.6, 0.16, 1.02, 0.48, 0.34, 0.1], 4));
const DRA_KNOBS = [0.33, -0.36, 0.95, 0.09, 0.31, -0.19, 1.03, 0.1, 0.35, -0.02, 1.08, 0.1, 0.45, 0.12, 1.1, 0.095, 0.59, 0.2, 1.08, 0.085];
found('keylusion-dragon-key', 'body eye', {}, (x, y, z) => {
  const a = abs(x);
  begin();
  // A block with round edges whose top falls towards the mouth.
  const top = 1.08 + 0.2 * y - 0.12 * a * a, w = 1 - 0.1 * z;
  add(smax(smax(rect(x, y, w, w, y < 0 ? 0.42 : 0.28), (z - top) * 0.96, 0.34), -z, 0.04), 0);
  if (dist() > 0.6) return dist() - 0.42;
  // Brow and snout stand a little higher than the sockets.
  melt(oval(a - 0.48, y + 0.74, z - 0.74, 0.2, 0.2, 0.13), 0.1, 0);
  carve(oval(a - 0.47, y + 0.86, z - 0.86, 0.11, 0.12, 0.1), 0.03, 0);
  carve(oval(a - 0.64, y + 0.12, z - 1.08, 0.26, 0.31, 0.24), 0.06, 0);
  add(oval(a - 0.6 - 0.25 * (y + 0.13), y + 0.13, z - 0.87, 0.145, 0.22, 0.17), 1);
  for (let i = 0; i < DRA_KNOBS.length; i += 4) melt(orb(a - DRA_KNOBS[i], y - DRA_KNOBS[i + 1], z - DRA_KNOBS[i + 2], DRA_KNOBS[i + 3]), 0.05, 0);
  // The mouth runs round the front to the tusks; two slits in the cheek behind them.
  if (z < 0.6) {
    carve(max(abs(z - 0.27 - 0.12 * a * a) - 0.03, y + 0.3, -dist() - 0.07), 0.03, 0);
    melt(rod(a, y, z, 0.84, -0.78, 0.28, 0.9, -0.88, 0.52, 0.13, 0.085), 0.04, 0);
    carve(min(rod(a, y, z, 1, -0.3, 0.36, 1, -0.14, 0.6, 0.035), rod(a, y, z, 1, -0.08, 0.3, 1, 0.04, 0.5, 0.03)), 0.04, 0);
  }
  melt(oval(a - 0.95, y - 0.12, z - 0.78, 0.09, 0.13, 0.18), 0.04, 0);
  melt(oval(a - 0.97, y - 0.06, z - 0.58, 0.07, 0.1, 0.1), 0.03, 0);
  if (y > 0.1) {
    const horn = DRA_HORN(a, y, z);
    if (horn < dist() + 0.1) melt(horn + 0.017 * cos(14 * atan2(z - 0.72, a - 0.34)), 0.05, 0);
  }
  carve(z, 0.02);
  return dist();
}, { step: 0.7, list: [
  ['Black with white eyes', { body: '#4a4e55', eye: '#eceaee' }],
  ['White with black eyes', { body: '#eeecf0', eye: '#3c4149' }],
  ['White with pink eyes', { body: '#efdfdf', eye: '#ef8f97' }],
  ['Pink with white eyes', { body: '#e88791', eye: '#f3dcdc' }],
  ['Purple with white eyes', { body: '#9d8bc9', eye: '#d9dadf' }],
] });

// --- KeyGeak: Guardian Lions --------------------------------------------------------------------
// A stone guardian lion sits on a carved plinth: a great head full of curls with a domed brow, a broad nose and bared
// teeth, a collar with a bell on its chest. The lion has one paw on a ball, the lioness has hers on a cub.
const LIO_CURLS = [
  0.44, -0.16, 1.62, 0.12, 0.5, -0.08, 1.44, 0.13, 0.5, -0.14, 1.26, 0.13, 0.42, -0.28, 1.1, 0.13, 0.3, -0.12, 1.72, 0.12, 0.11, -0.2, 1.76, 0.1,
  0.46, 0.12, 1.54, 0.14, 0.5, 0.14, 1.32, 0.14, 0.42, 0.16, 1.12, 0.14, 0.28, 0.14, 1.68, 0.14, 0.12, 0.34, 1.6, 0.14, 0.32, 0.36, 1.48, 0.14, 0.14, 0.42, 1.38, 0.14, 0.34, 0.38, 1.26, 0.14, 0.13, 0.42, 1.16, 0.13,
];
const LIO_TAIL = rope([0, 0.72, 0.52, 0.12, 0, 0.82, 0.7, 0.13, 0, 0.74, 0.92, 0.06]);
const lion = (cub) => (x, y, z) => {
  const a = abs(x);
  begin();
  // The plinth: a foot plate, two rows of petals with a cloth hanging over each side, a top plate.
  if (z < 0.75) {
    const side = max(a, abs(y)), t = a > abs(y) ? y : x, at = abs(t);
    add(box(x, y, z - 0.06, 0.98, 0.98, 0.07, 0.02), 0);
    add(box(x, y, z - 0.24, 0.84, 0.84, 0.2, 0.02), 0);
    const e = every(t, 7, 0.26);
    add(oval(e, side - 0.84, z - 0.19, 0.125, 0.12, 0.085), 0);
    add(oval(every(t, 4, 0.45), side - 0.84, z - 0.34, 0.21, 0.12, 0.065), 0);
    const cloth = (at + (0.4 - z) * 2.4 - 0.72) * 0.38;
    add(max(cloth, z - 0.42, side - 0.965, 0.8 - side), 0);
    if (cloth < 0 && side > 0.88) carve(max(min(abs(cloth + 0.045) - 0.014, hypot(t, z - 0.25) - 0.03, abs(hypot(at - 0.14, z - 0.32) - 0.05) - 0.018), 0.935 - side, z - 0.4), 0.015, 0);
    add(box(x, y, z - 0.42, 0.97, 0.97, 0.05, 0.02), 0);
    carve(max(rect(at - 0.2, z, 0.36, 0.05, 0.03), 0.9 - side), 0.02, 0);
  }
  const b = cub ? -x : x;                                 // the raised paw is on the side where b is above 0
  if (box(x, y, z - 1.15, 0.72, 0.95, 0.78) > 0.3) return dist() < 0.3 ? dist() : min(dist(), box(x, y, z - 1.15, 0.72, 0.95, 0.78) + 0.02);
  // Haunches, back and chest.
  melt(oval(x, y - 0.36, z - 0.72, 0.4, 0.42, 0.34), 0.03, 0);
  melt(rod(x, y, z, 0, 0.36, 0.8, 0, -0.04, 1.02, 0.34, 0.36), 0.08, 0);
  melt(oval(a - 0.42, y - 0.34, z - 0.68, 0.19, 0.3, 0.25), 0.03, 0);
  melt(rod(a, y, z, 0.5, 0.36, 0.52, 0.52, 0.0, 0.53, 0.1, 0.085), 0.03, 0);
  melt(LIO_TAIL(x, y, z), 0.04, 0);
  // Front legs: one stands, the other rests on the ball or the cub.
  melt(rod(b, y, z, -0.3, -0.18, 0.95, -0.36, -0.42, 0.58, 0.19, 0.12), 0.05, 0);
  melt(rod(b, y, z, 0.3, -0.18, 0.95, 0.36, -0.46, 0.8, 0.19, 0.12), 0.05, 0);
  if (y < -0.2 && z < 1) {
    const p = every(b + 0.37, 4, 0.085), q = every(b - 0.37, 4, 0.085);
    add(oval(b + 0.37, y + 0.5, z - 0.53, 0.17, 0.17, 0.08), 0);
    add(rod(p, y, z, 0, -0.56, 0.55, 0, -0.7, 0.5, 0.048, 0.03), 0);
    if (cub) {
      add(oval(b - 0.38, y + 0.54, z - 0.56, 0.2, 0.18, 0.12), 2);
      add(orb(b - 0.38, y + 0.72, z - 0.58, 0.12), 2);
      add(orb(abs(b - 0.38) - 0.1, y + 0.7, z - 0.68, 0.045), 2);
      add(oval(b - 0.38, y + 0.83, z - 0.55, 0.055, 0.04, 0.04), 2);
    } else add(orb(b - 0.38, y + 0.58, z - 0.63, 0.18), 2);
    melt(oval(b - 0.37, y + 0.56, z - 0.8, 0.16, 0.15, 0.075), 0.03, 0);
    add(rod(q, y, z, 0, -0.64, 0.8, 0, -0.75, 0.68, 0.048, 0.03), 0);
  }
  if (z < 0.65) return dist();
  // Collar and bell.
  if (z < 1.2) {
    melt(smax(abs(hypot(x / 0.44, (y + 0.06) / 0.42) - 1) * 0.42 - 0.045, abs(z - 1 + 0.25 * (y + 0.1)) - 0.045, 0.03), 0.02, 0);
    add(oval(x, y + 0.5, z - 1, 0.13, 0.08, 0.09), 0);
    add(orb(x, y + 0.53, z - 0.85, 0.1), 0);
  }
  if (z < 0.95) return dist();
  // The head: skull, curls, ears.
  add(oval(x, y + 0.04, z - 1.4, 0.44, 0.42, 0.38), 0);
  let c = 1e9;
  for (let i = 0; i < LIO_CURLS.length; i += 4) c = min(c, orb(a - LIO_CURLS[i], y - LIO_CURLS[i + 1], z - LIO_CURLS[i + 2], LIO_CURLS[i + 3]));
  melt(c, 0.02, 0);
  add(rod(a, y, z, 0.38, -0.28, 1.6, 0.47, -0.32, 1.74, 0.07, 0.025), 0);
  if (y > -0.2) return dist();
  // The face: muzzle and jaw with the mouth between them, then nose, brow and eyes.
  melt(oval(x, y + 0.34, z - 1.3, 0.33, 0.3, 0.24), 0.04, 0);
  carve(oval(a - 0.2, y + 0.6, z - 1.45, 0.13, 0.12, 0.065), 0.02, 1);
  add(oval(x, y + 0.46, z - 1.35, 0.25, 0.24, 0.085), 0);
  carve(max(oval(x, y + 0.6, z - 1.215, 0.25, 0.26, 0.07), y + 0.36), 0.02, 1);
  add(oval(x, y + 0.44, z - 1.13, 0.22, 0.22, 0.065), 0);
  add(box(every(x, 5, 0.085), y + 0.6, z - 1.26, 0.034, 0.03, 0.035, 0.01), 0);
  add(rod(a, y, z, 0.2, -0.57, 1.29, 0.19, -0.6, 1.17, 0.035, 0.015), 0);
  add(oval(x, y + 0.68, z - 1.41, 0.1, 0.07, 0.07), 0);
  add(orb(a - 0.12, y + 0.66, z - 1.375, 0.06), 0);
  add(orb(a - 0.25, y + 0.56, z - 1.33, 0.07), 0);
  add(oval(a - 0.17, y + 0.53, z - 1.45, 0.07, 0.05, 0.045), 0);
  add(oval(x, y + 0.41, z - 1.61, 0.29, 0.22, 0.15), 0);
  add(orb(a - 0.32, y + 0.46, z - 1.54, 0.085), 0);
  add(orb(every(x, 5, 0.105), y + 0.6, z - 1.53, 0.055), 0);
  add(orb(a - 0.2, y + 0.5, z - 1.06, 0.08), 0);
  return dist();
};
found('keygeak-guardian-lions', 'body shade held', { shade: 'body', held: 'body' }, lion(false), { step: 0.7, shapes: { lioness: { map: lion(true), step: 0.7, of: (name) => name.startsWith('Lioness') } }, list: [
  ['Lion, white', { body: { c: '#efebe6', matte: true }, shade: '#b9aea5' }, '3D-printed resin'],
  ['Lion, gray', { body: { c: '#70757b', matte: true }, shade: '#33363b' }, '3D-printed resin'],
  ['Lioness, white', { body: { c: '#efebe6', matte: true }, shade: '#b9aea5' }, '3D-printed resin'],
  ['Lioness, gray', { body: { c: '#70757b', matte: true }, shade: '#33363b' }, '3D-printed resin'],
] });
