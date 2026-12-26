// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, dist, clamp, smax, smooth, ball, egg, box, limb, cap, tube } from '../../render/sdf.js';
import { sink } from '../models/models14.js';
import { long } from '../wide/wide.js';
import { every, paw } from '../parts.js';
import { metal, sunk, raised, above, arc, path, star, disc, line, poly, rect, anod, shiny } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sqrt, sign, PI } = Math;

/** The flower that HIBI cuts into the back of its caps, and what else is cut there. */
const petals = (x, z) => { const a = atan2(z - 0.4, x), r = hypot(x, z - 0.4); return max(r - 0.15 - 0.04 * cos(a * 10), 0.085 - r); };
/** A metal key with something taller than its top on it: `more` adds that. */
const under = (key, more) => (x, y, z) => { const d = key(x, y, z); if (dist() > 9) add(d, 0); more(x, y, z); return dist(); };

// --- HIBI: Phantom ---------------------------------------------------------------------------------------
// A gold saddle with ten ribs lies across a purple key. Its top is arched while the key under it is dished, so its ends stand
// free in front and behind, and it folds down over both sides. Black enamel between the ribs.
found('hibi-phantom', 'body gold enamel', {}, metal((u, v, x, y, z) => {
  const R = above(), s = min(1, u / 0.64), up = 0.055 + 0.055 * (1 - s * s), long = abs(v + 0.02) - 0.645;
  add(smax(smax(long, R - up, 0.02), max(abs(u) - 0.7, -R - 0.2), 0.03), 1);
  if (long < 0) carve(max(abs(every(u, 11, 0.112)) - 0.027, abs(v + 0.05) - 0.53, up - 0.05 - R), 0.006, 2);
}, { sides: (x, y, z) => {
  paint(max(abs(y - 0.03) - 0.64, 0.82 - z, 0.6 - abs(x)), 1);
  if (y > 0.6 && z < 0.7) carve(petals(x, z), 0.012, 0);
} }), {
  list: [['Gold top', { body: anod('#3b2a63'), gold: shiny('#cdb677'), enamel: '#1d1b20' }, 'Brass with gold PVD and enamel, anodised aluminium']],
});

// --- HIBI: Zimo Die --------------------------------------------------------------------------------------
// A real die with cut corners sits two thirds out of a black key: a blue five on top, the big red one in front, a red four
// on the left. Behind are the screw that holds it and HIBI's flower.
const PIPS = { 3: [-1, 1, 0, 0, 1, -1], 4: [-1, 1, 1, 1, -1, -1, 1, -1], 5: [0, 0, -1, 1, 1, 1, -1, -1, 1, -1], 6: [-1, 1, 1, 1, -1, 0, 1, 0, -1, -1, 1, -1] };
const dieKey = metal((u, v) => sunk(rect(u, v + 0.05, 0.47, 0.47, 0.08), 0, 0.12), { sides: (x, y, z) => { if (y > 0.6) carve(min(petals(x, z), hypot(x, z - 0.8) - 0.06), 0.012, 0); } });
found('hibi-zimo-die', 'body blue red die', { die: 'body' }, under(dieKey, (x, y, z) => {
  const Z = z - 1.1, h = 0.43, ax = abs(x), ay = abs(y), az = abs(Z), d = box(x, y, Z, h, h, h, 0.03);
  if (d > 0.3) { add(d, 3); return; }
  let e = smax(smax(d, (ax + ay + az) * 0.577 - 0.6, 0.02), max(ax + ay, ay + az, ax + az) * 0.707 - 0.575, 0.02), m = 3;
  const top = az > ax && az > ay, end = ay > ax, a = end || top ? x : y, b = top ? y : Z, n = top ? az : end ? ay : ax;
  const spots = top ? 5 : end ? (y < 0 ? 1 : 6) : x < 0 ? 4 : 3, p = PIPS[spots];
  let q = spots === 1 ? hypot(a, b) - 0.2 : 9;
  if (p) for (let i = 0; i < p.length; i += 2) q = min(q, hypot(a - p[i] * 0.22, b - p[i + 1] * 0.22) - 0.112);
  if (q < 0.004 && n > h - 0.05) { m = spots === 1 || spots === 4 ? 2 : 1; e = max(e, min(-q, n - h + 0.04)); }
  add(e, m);
}), { list: [['Zimo', { body: anod('#3a3b3e'), blue: '#1c39d2', red: '#e62536' }, 'Metal, with a removable metal die']] });

// --- HIBI: Euler Icosahedron ------------------------------------------------------------------------------
// Half of a solid with twenty faces, in grey, comes out of a black key: a triangle lies flat on top, one of its corners back.
const TWENTY = (() => {
  const f = (1 + sqrt(5)) / 2, Z = [1, 1, 1].map((c) => c / sqrt(3)), V = [0, f, 1], t = (f + 1) / 3, y = V.map((c) => c - t), l = hypot(...y), Y = y.map((c) => c / l);
  const X = [Y[1] * Z[2] - Y[2] * Z[1], Y[2] * Z[0] - Y[0] * Z[2], Y[0] * Z[1] - Y[1] * Z[0]];
  return [0, 1, 2].flatMap((i) => [X[i], Y[i], Z[i]]);
})();
const eulerKey = metal(() => {}, { sides: (x, y, z) => { if (y > 0.6) carve(petals(x, z), 0.012, 0); } });
found('hibi-euler-icosahedron', 'body solid', {}, under(eulerKey, (x, y, z) => {
  const Y = y - 0.01, Z = z - 1.125, r = ball(x, Y, Z, 0.54), a = 0.55;
  if (r > 0.3) { add(r, 1); return; }
  const t = TWENTY, p = abs(t[0] * x + t[1] * Y + t[2] * Z), q = abs(t[3] * x + t[4] * Y + t[5] * Z), s = abs(t[6] * x + t[7] * Y + t[8] * Z);
  add(max((p + q + s) * 0.57735, q * 0.35682 + s * 0.93417, p * 0.93417 + q * 0 + s * 0.35682, p * 0.35682 + q * 0.93417) - 0.7558 * a, 1);
}), { list: [['Black and grey', { body: anod('#232426'), solid: anod('#9c9c99') }, 'Anodised metal, two parts']] });

// --- Gen.s: Gem ---------------------------------------------------------------------------------------------
// A clear key cut by hand like a jewel. No two are the same: this one follows a red one in the maker's picture, with a
// five-sided flat on top, a wide facet in front, a long one down each side and two small ones at the back corners.
const FACETS = [[-0.64, 0.46, -0.1, 0.72, 34], [-0.1, 0.72, 0.45, 0.5, 26], [0.45, 0.5, 0.56, -0.54, 36], [0.56, -0.54, -0.46, -0.42, 40], [-0.46, -0.42, -0.64, 0.46, 42]].map(([ax, ay, bx, by, t]) => {
  const l = hypot(bx - ax, by - ay), s = sin((t * PI) / 180), c = cos((t * PI) / 180);
  return [ax, ay, (-(by - ay) / l) * s, ((bx - ax) / l) * s, c];
});
found('gens-gem', 'body stem', { stem: 'body' }, (x, y, z) => {
  begin();
  let d = max(cap(x, y, z, 0.72, 0.02, 0, 1.3), (z - 1.08 + 0.05 * y) * 0.99);
  for (const f of FACETS) d = smax(d, (x - f[0]) * f[2] + (y - f[1]) * f[3] + (z - 1.08) * f[4], 0.012);
  add(d, 0);
  // The stem shows through: a round post with a cross in it.
  if (z > 0.95) paint(max(hypot(x, y) - 0.27, -min(rect(x, y, 0.19, 0.05), rect(x, y, 0.05, 0.19))), 1);
  return dist();
}, { list: [['Red', '#e01a1e', '#cc151a'], ['Purple', '#9468c8', '#7a4cb0'], ['Blue', '#4a88dc', '#3470c4'], ['Teal', '#0f9488', '#0a7c74'], ['Clear', '#dfe6ee', '#c3ced9'], ['Black', '#1f1f24']].map(([n, c, s]) => [n, s ? { body: { c, clear: 0.55 }, stem: { c: s, clear: 0.55 } } : { body: c }, 'Resin, sanded and varnished']) });

// --- Hammer: Skull --------------------------------------------------------------------------------------------
// A tall key with a scowling skull in relief: two big hollow eyes under horned brows, an open nose, small front teeth and
// two long curved fangs, on a field with a grain like leather.
const SKULL_MASK = [0, 0.4, 0.1, 0.44, 0.28, 0.52, 0.44, 0.58, 0.58, 0.74, 0.66, 0.5, 0.68, 0.22, 0.65, 0.02, 0.5, 0.0, 0.38, 0.04, 0.3, -0.06, 0.27, -0.24, 0.24, -0.34, 0, -0.34];
const SKULL_EYE = [0.13, 0.33, 0.28, 0.42, 0.43, 0.49, 0.53, 0.48, 0.59, 0.34, 0.57, 0.17, 0.47, 0.1, 0.34, 0.13, 0.2, 0.2];
const SKULL_NOSE = [0, 0.24, 0.07, 0.2, 0.16, 0.04, 0.17, -0.08, 0.08, -0.11, 0, -0.08];
const SKULL_FANG = [0.21, -0.28, 0.4, -0.27, 0.42, -0.4, 0.37, -0.62, 0.23, -0.82, 0.25, -0.6, 0.22, -0.42];
found('hammer-skull', 'body skull hole', { skull: 'body', hole: 'body' }, metal((u, v) => {
  const a = abs(u);
  if (above() > 0.2) return;
  raised(min(poly(a, v, SKULL_MASK), poly(a, v, SKULL_FANG)) - 0.01, 1, 0.06, 0.05);
  raised(min(line(a, v, 0, -0.3, 0, -0.43, 0.042), line(a, v, 0.12, -0.3, 0.12, -0.41, 0.04)), 1, 0.05, 0.03);
  sunk(poly(a, v, SKULL_EYE), 2, 0.02);
  sunk(poly(a, v, SKULL_NOSE), 2, 0.02);
  sunk(min(path(a, v, [0.21, -0.22, 0.14, -0.16, 0, -0.15], 0.0), line(a, v, 0.24, -0.33, 0.42, -0.33, 0), line(a, v, 0.06, -0.24, 0.06, -0.42, 0)) - 0.016, 2, -0.025);
  sunk(min(arc(a, v, 0.24, -0.12, 0.1, -20, 70, 0.012), line(a, v, 0.06, 0.46, 0.13, 0.37, 0.018)), 2, -0.025);
}, { wx: 0.65, wy: 0.75, high: 1.24, dish: 0.07 }), { list: [
  ['Clear red', { body: { c: '#b8101a', clear: 0.5, matte: true }, skull: { c: '#d8323c', clear: 0.4 }, hole: { c: '#780810', clear: 0.4, matte: true } }],
  ['Clear black', { body: { c: '#1f2126', clear: 0.15, matte: true }, skull: '#3d474e', hole: { c: '#101114', matte: true } }],
] });

/** Whether anything within r of a point could be nearer than what is here already: a cheap test before a costly part. */
const could = (x, y, z, r) => { const e = dist() + r; return e > 0 && x * x + y * y + z * z < e * e; };
/** Adds a part and says whether it is the nearest one here. */
const put = (d, m) => { const on = d < dist(); add(d, m); return on; };

// --- Gloyz: Gryllus ---------------------------------------------------------------------------------------------
// A dragon's head on a slab of ribbed fur, painted part by part: two horns, a big lozenge with a cross on the brow, thin
// brows that run together into the nose, round staring eyes, a pitted snout, and a tusk curling up out of each cheek.
const GRY_BROW = [0, 0.16, 0.44, 0.075, 0.2, 0.44, 0.46, 0.08, 0.46, 0.65, 0.4, 0.095, 0.82, 0.7, 0.24, 0.075];
const GRY_TUSK = [0.84, -0.52, 0.18, 0.17, 0.87, -0.4, 0.22, 0.175, 0.82, -0.27, 0.26, 0.16, 0.7, -0.19, 0.3, 0.115];
const GRY_LID = [0, 0.05, 0, 0.3, 0.3, 0.58, 0.7, 0.64, 0.62, 0.38, 0.5, 0.12, 0.3, 0.02];
const GRY_NOSE = [0, 0.2, 0.48, 0.07, 0, -0.1, 0.58, 0.062, 0, -0.42, 0.63, 0.06];
found('gloyz-gryllus', 'body fur mask lid ear horn crown brow gem mark nose jaw cheek tusk tooth eye pupil', {
  mask: 'fur', lid: 'mask', ear: 'fur', horn: 'fur', crown: 'fur', brow: 'fur', gem: 'fur', mark: 'gem', nose: 'fur', jaw: 'fur', cheek: 'jaw', tusk: 'fur', tooth: 'fur',
}, (x, y, z) => {
  const c = 0.955, s = 0.296, ax = abs(x), Y = y - 0.02, Z = z - 0.82, v = Y * c + Z * s, n = Z * c - Y * s;
  begin();
  add(cap(x, y, z, 0.76, 0.06, 0, 0.72), 0);
  // The slab, with ribs all round and over the back.
  const rib = 0.016 * sin((abs(x) > abs(Y) ? Y : x) * 42);
  let d = smax(smax(rect(x, Y, 0.92 - 0.06 * z, 0.92 - 0.06 * z, 0.2) + rib, n - 0.06 + rib, 0.12), 0.4 + 0.06 * Y - z, 0.05);
  add(d, 1);
  if (n < -0.3) return dist();
  // Far from the face, or from its upper or lower half, only the way there matters.
  const far = max(egg(x, v, n - 0.1, 1.2, 1.2, 0.8), abs(v) - 1.24);
  if (far > 0.3) return min(dist(), far * 0.9);
  let near = 9;
  if (v < -0.25) near = 0.05 - v;
  else {
    melt(egg(x, v - 0.26, n - 0.04, 0.8, 0.54, 0.36), 0.05, 2);
    melt(egg(ax - 0.5, v - 0.42, n - 0.1, 0.36, 0.3, 0.27), 0.1, 2);
    carve(egg(ax - 0.37, v - 0.32, n - 0.46, 0.3, 0.2, 0.16), 0.05);
    if (dist() < 0.05) paint(max(poly(ax, v, GRY_LID), 0.12 - n), 3);
    const ex = (ax - 0.74) * 0.94 + (v - 0.24) * 0.34, ey = (v - 0.24) * 0.94 - (ax - 0.74) * 0.34;
    if (could(ex - 0.14, ey, n - 0.12, 0.29)) add(smax(egg(ex - 0.14, ey, n - 0.12, 0.28, 0.17, 0.12), -egg(ex - 0.18, ey, n - 0.25, 0.18, 0.075, 0.08), 0.03), 4);
    // Crown and horns, brows, the lozenge with its cross, eyes.
    if (could(x, v - 0.8, n - 0.08, 0.66)) { d = egg(x, v - 0.8, n - 0.08, 0.64, 0.26, 0.27); if (d < 0.08) d += 0.012 * sin(x * 50); add(d, 6); }
    if (could(ax - 0.62, v - 0.88, n - 0.2, 0.36)) add(limb(ax, v, n, 0.54, 0.79, 0.13, 0.75, 1.05, 0.34, 0.2, 0.065), 5);
    if (could(ax - 0.4, v - 0.42, n - 0.4, 0.62)) add(tube(ax, v, n, GRY_BROW), 7);
    const gn = n - 0.4 - 0.12 * (0.7 - v);
    if (put(smax((ax / 0.29 + abs(v - 0.67) / 0.38 - 1) * 0.22, abs(gn) - 0.12, 0.04), 8) && dist() < 0.05) sink(min(disc(x, v - 0.67, 0.05, 0.25), disc(x, v - 0.67, 0.18, 0.055)), 0.05, 9, 0.015);
    if (could(ax - 0.37, v - 0.3, n - 0.3, 0.18) && put(egg(ax - 0.37, v - 0.3, n - 0.3, 0.175, 0.175, 0.14), 15)) paint(hypot(ax - 0.36, v - 0.3) - 0.1, 16);
  }
  if (v > 0.4) near = v - 0.1;
  else {
    // The snout, pitted all over, with two deep nostrils, then jaw, cheeks, tusks and two teeth.
    if (could(x, v + 0.34, n - 0.22, 0.56)) {
      d = egg(x, v + 0.34, n - 0.22, 0.54, 0.4, 0.34);
      if (d < 0.06) d += 0.05 * max(0, cos(x * 27 + 14 * v) * cos(v * 27) - 0.5);
      add(d, 10);
      if (dist() < 0.2) carve(egg(ax - 0.25, v + 0.52, n - 0.5, 0.11, 0.1, 0.16), 0.03, 10);
    }
    if (could(x, v + 0.8, n - 0.1, 0.45)) add(egg(x, v + 0.8, n - 0.1, 0.44, 0.17, 0.2), 11);
    if (could(ax - 0.52, v + 0.62, n - 0.12, 0.21)) add(ball(ax - 0.52, v + 0.62, n - 0.12, 0.21), 11);
    if (could(ax - 0.82, v + 0.66, n - 0.1, 0.24)) add(egg(ax - 0.82, v + 0.66, n - 0.1, 0.23, 0.19, 0.2), 12);
    if (could(ax - 0.8, v + 0.36, n - 0.24, 0.39)) add(tube(ax, v, n, GRY_TUSK), 13);
    if (could(ax - 0.27, v + 0.84, n - 0.34, 0.26)) add(limb(ax, v, n, 0.27, -0.7, 0.34, 0.28, -0.95, 0.34, 0.11, 0.04), 14);
  }
  if (could(x, v + 0.12, n - 0.56, 0.42)) add(tube(x, v, n, GRY_NOSE), 7);
  if (could(x, v + 0.55, n - 0.55, 0.12)) add(ball(x, v + 0.55, n - 0.55, 0.12), 7);
  return min(dist(), near);
}, { step: 0.75, list: [
  ['Painted, pink base', { body: '#f49a98', fur: '#93b896', mask: '#ee6f3a', lid: '#c4564c', ear: '#e2603a', horn: '#b52c48', crown: '#6a3f72', brow: '#74aab8', gem: '#f2d222', mark: '#4d8c28', nose: '#b41f3c', jaw: '#27479c', cheek: '#8c98aa', tusk: '#86565a', tooth: '#f4efe6', eye: '#e9ede6', pupil: '#18241a' }],
  ['Painted, plum base', { body: '#45304a', fur: '#9a94b8', mask: '#a9a78c', lid: '#a4ac2e', ear: '#a9a78c', horn: '#8f8f92', crown: '#a04452', brow: '#372e8e', gem: '#2aa066', mark: '#b4e4cc', nose: '#eda422', jaw: '#15819c', cheek: '#1786a4', tusk: '#5f54b4', tooth: '#f4efe6', eye: '#eceee6', pupil: '#1a2620' }],
  ['Painted, orange base', { body: '#ee6a34', fur: '#44743c', mask: '#1c62c4', lid: '#172f80', ear: '#1b58b4', horn: '#eee6e2', crown: '#b01c3a', brow: '#dca03a', gem: '#443072', mark: '#c22420', nose: '#bc5c60', jaw: '#46205a', cheek: '#4a2a78', tusk: '#8c7cc0', tooth: '#f4efe6', eye: '#dfe4d4', pupil: '#26301a' }],
  ['Painted, white base', { body: '#e8e8e0', fur: '#6cb0c8', mask: '#94487e', lid: '#6c2c5e', ear: '#7a70c0', horn: '#1c62cc', crown: '#2a86d0', brow: '#1a5cc6', gem: '#e8e4d6', mark: '#d8381c', nose: '#7cc0d8', jaw: '#b48cae', cheek: '#a878a4', tusk: '#92407e', tooth: '#f6f2ea', eye: '#e8ece8', pupil: '#24344c' }],
  ['Painted, green base', { body: '#38b48c', fur: '#5f64a4', mask: '#ec6248', lid: '#d4583c', ear: '#c02c40', horn: '#3396a4', crown: '#46a08c', brow: '#b02a48', gem: '#eeaa30', mark: '#c47c14', nose: '#e2b228', jaw: '#e4521e', cheek: '#e4521e', tusk: '#a4c8c8', tooth: '#f4f0ea', eye: '#ece8e2', pupil: '#201614' }],
  ['Painted, slate base', { body: '#5a7f98', fur: '#e28a58', mask: '#a4c0c8', lid: '#8298a4', ear: '#17569c', horn: '#b04cae', crown: '#4c3c94', brow: '#a8b8c0', gem: '#4c9cc8', mark: '#28608c', nose: '#1766a0', jaw: '#1c8478', cheek: '#1a469c', tusk: '#94b0a8', tooth: '#f2efe8', eye: '#ece4d0', pupil: '#b47814' }],
  ['Painted, grey base', { body: '#6a696c', fur: '#a4708c', mask: '#5a68a4', lid: '#a4b0cc', ear: '#2c6e60', horn: '#e05a28', crown: '#2c5c84', brow: '#5a68a4', gem: '#d02838', mark: '#8c1420', nose: '#d42430', jaw: '#d43426', cheek: '#d43426', tusk: '#ecb024', tooth: '#f4ecd8', eye: '#ece6d0', pupil: '#4c5c5c' }],
  ['Purple', { body: '#a884b4', fur: '#75559c', eye: '#ece8c4', pupil: '#6c6c70' }],
  ['Turquoise', { body: '#77705c', fur: '#17a2a6', eye: '#e4deb8', pupil: '#201c18' }],
  ['Yellow', { body: '#26252a', fur: '#f2dc34', eye: '#e8dfa8', pupil: '#201c18' }],
] });

// --- Goldenstar Keycap: Merrymaker -------------------------------------------------------------------------------
// A wind-up monkey in a green hood: a flat tan face with a brown widow's peak and big green eyes with a red star in each, two
// red ears that hang over like the ends of a jester's hat, a gold key in the crown, a gold cymbal at either cheek, and paws
// held out of striped sleeves. Behind the hood the toy is red, trimmed with fur and gold stars.
const LEAN = 0.62, LC = cos(LEAN), LS = sin(LEAN), STAR5 = star(5, 0.15, 0.078);
const MER_SKIN = [0, 0.18, 0.14, 0.36, 0.34, 0.44, 0.54, 0.37, 0.68, 0.16, 0.69, -0.2, 0.58, -0.52, 0.34, -0.7, 0, -0.74];
const MER_EAR = [0.24, 0.86, 0.14, 0.2, 0.56, 0.98, 0.16, 0.25, 0.86, 0.82, 0.18, 0.22, 0.97, 0.6, 0.2, 0.18];
const MER_TRIM = [0.2, 0.98, -0.14, 0.13, 0.66, 0.92, -0.2, 0.14, 0.95, 0.6, -0.16, 0.14, 0.95, 0.36, -0.08, 0.11];
found('goldenstar-merrymaker', 'body back skin fur eye iris star shine gold trim paw pad stripe line foot', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * LC + Z * LS, n = Z * LC - y * LS;
  begin();
  let d = smax(cap(x, y, z, 0.9, 0.34, 0, 1.36), n - 0.36, 0.3);
  add(d, 0);
  if (d > 1.05) return d - 0.85;
  if (d < 0.05) { paint(n + 0.06 + 0.05 * cos(v * 17), 1); paint(z - 0.1, 14); }
  // The face: a shallow dome in a ring of brown fur.
  if (n > 0 && could(x, v + 0.1, n - 0.2, 0.86)) {
    d = egg(x, v + 0.1, n - 0.2, 0.82, 0.77, 0.34);
    if (d < 0.06) d += 0.007 * sin(atan2(x, v) * 40) * smooth(0.6, 0.75, hypot(x, v));
    if (put(d, 3) && d < 0.06) paint(poly(ax, v, MER_SKIN), 2);
    melt(egg(x, v + 0.4, n - 0.46, 0.34, 0.26, 0.16), 0.1, 2);
    if (dist() < 0.05 && n > 0.4) paint(min(line(ax, v, 0, -0.44, 0, -0.52, 0.02), line(ax, v, 0, -0.52, 0.15, -0.47, 0.022), line(ax, v, 0.03, -0.28, 0.07, -0.25, 0.024)), 13);
    if (put(egg(ax - 0.4, v - 0.02, n - 0.42, 0.25, 0.27, 0.16), 4) && dist() < 0.05) {
      const u = ax - 0.38, w = v - 0.02;
      paint(hypot(u, w) - 0.205, 5); paint(poly(u, w, STAR5) - 0.02, 6);
      paint(min(hypot(x - sign(x) * 0.38 + 0.07, w - 0.09) - 0.055, hypot(x - sign(x) * 0.38 - 0.08, w + 0.08) - 0.07), 7);
    }
  }
  // Fur trim behind, ears with white tips.
  if (v > 0.1) {
    if (could(ax - 0.66, v - 0.68, n + 0.14, 0.62)) add(tube(ax, v, n, MER_TRIM), 9);
    if (could(ax - 0.62, v - 0.8, n - 0.16, 0.64)) { if (put(tube(ax, v, n, MER_EAR), 1)) paint(max(v - 0.66, 0.7 - ax), 9); }
  }
  // The key: a loop like a clover leaf, turned a little to one side.
  if (could(x, y - 0.54, z - 1.48, 0.5)) {
    const p = x * 0.9 + (y - 0.54) * 0.44, q = (y - 0.54) * 0.9 - x * 0.44, h = z - 1.24, a = abs(p);
    const leaf = (r) => min(hypot(p, h - 0.38) - r, hypot(a - 0.2, h - 0.12) - r), out = leaf(0.18);
    add(smax(max(out, -leaf(0.115), 0.075 - hypot(p, h - 0.2)), abs(q) - 0.19, 0.03), 8);
    add(box(p, q, h, 0.09, 0.12, 0.2, 0.03), 8);
  }
  // Stars down the seams.
  if (ax > 0.7 && n < 0.2 && dist() < 0.3) for (const c of [0.12, -0.24, -0.58]) add(smax(poly(v - c, n + 0.06, STAR5) - 0.02, abs(ax - 0.95 + 0.06 * abs(v)) - 0.09, 0.04), 8);
  // Sleeves, paws and cymbals.
  if (v < 0) {
    if (could(ax - 0.86, v + 0.78, n - 0.05, 0.5)) { d = limb(ax, v, n, 0.88, -0.7, -0.24, 0.86, -0.82, 0.24, 0.2, 0.2); if (put(d, 12) && sin(n * 38) > 0) paint(-1, 9); }
    if (could(ax - 0.86, v + 0.84, n - 0.36, 0.25) && put(egg(ax - 0.86, v + 0.84, n - 0.36, 0.23, 0.23, 0.15), 10)) paint(max(min(disc(ax - 0.86, v + 0.9, 0.1, 0.08), disc(ax - 0.86, v + 0.73, 0.04), disc(abs(ax - 0.86) - 0.11, v + 0.77, 0.035)), 0.4 - n), 11);
    if (could(ax - 0.66, v + 0.5, n - 0.5, 0.4)) {
      const p = ax - 0.66, q = v + 0.5, k = 0.5 * p + 0.8 * (n - 0.5) - 0.15 * q, r = hypot(p, q, n - 0.5), f = sqrt(max(0, r * r - k * k));
      add(smax(smax(f - 0.36, k - 0.05, 0.03), -k - 0.03, 0.03), 8);
      add(smax(f - 0.22 + 0.5 * k, k - 0.13, 0.05), 8);
    }
  }
  return dist();
}, { step: 0.7, list: [['Red and green', {
  body: { c: '#1a8a3c', flake: '#3fae5e', density: 0.1 }, back: { c: '#b01a2c', flake: '#cc3448', density: 0.09 }, skin: '#f3cfae', fur: '#b97548', eye: '#c4ece0', iris: '#16983c', star: '#e2331f', shine: '#ffffff',
  gold: { c: '#d8ae24', flake: '#ecca50', density: 0.06 }, trim: { c: '#f2f0ee', matte: true }, paw: '#f4f0ee', pad: '#e03a38', stripe: '#cc3a34', line: '#8f5a3c', foot: { c: '#c8c8c4', clear: 0.5 },
}]] });

// --- Goldenstar Keycap: Corn in the Box ----------------------------------------------------------------------------
// A jester's head tipped back over an open green box (the spring under it is out of sight): huge mouth with a row of round teeth and the tongue out, a
// red ball for a nose, blond curls, a red hat with three glittering bobbles, and a pale blue ruff. The box is low in front and
// high behind, with a string of stars and lights round it and two round windows in the back.
const CORN_BRIM = [-0.66, -0.2, 0.06, 0.08, -0.7, 0.12, 0.08, 0.1, -0.5, 0.5, 0.1, 0.11, 0, 0.68, 0.12, 0.11, 0.5, 0.5, 0.1, 0.11, 0.7, 0.12, 0.08, 0.1, 0.66, -0.2, 0.06, 0.08];
const CORN_HAIR = [[-0.42, 0.36, 0.11], [-0.2, 0.47, 0.12], [0.06, 0.48, 0.15], [0.31, 0.4, 0.14], [0.5, 0.24, 0.11]];
const STAR_FLAT = star(5, 0.17, 0.09);
const CORN_MOUTH = [0, -0.02, 0.3, -0.1, 0.47, -0.3, 0.4, -0.6, 0, -0.66];
found('goldenstar-corn-in-the-box', 'body string star bulb block hat brim ball ruff drop skin hair eye pupil shine nose tooth tongue mouth', { mouth: 'string' }, (x, y, z) => {
  const ax = abs(x), top = 0.72 + 0.27 * y;
  begin();
  // The box with its pocket.
  let d = smax(cap(x, y, z, 0.8, 0.05, 0, 1.25), (z - top) * 0.965, 0.07);
  if (d < 0.4) d = smax(d, -max(rect(x, y - 0.02, 0.64, 0.62, 0.15), 0.3 - z), 0.05);
  if (d < 0.24) add(d, 0);
  if (d > 0.24) add(d - 0.11, 0);
  else if (z < 1.25) {
    // On each side: a string that sags between lights at the rim, with a star at every low point.
    const front = y < 0 && -y > ax, back = y > 0 && y > ax;
    const a = front ? x : y, out = (front ? -y : back ? y : ax) - 1 + 0.17 * z;
    if (!back) {
      const p = abs(a) - 0.62 * floor(abs(a) / 0.62 + 0.5), h = front ? 0.45 : 0.47 + 0.25 * y;
      add(hypot(z - h + 0.2 * min(1, abs(every(a, 4, 0.62)) / 0.31), out) - 0.03, 1);
      add(hypot(every(a, 4, 0.62), z - h, out - 0.02) - 0.095, 3);
      add(smax(poly(p, z - h + 0.2, STAR_FLAT) - 0.02, abs(out) - 0.07, 0.03), 2);
    } else {
      const w = hypot(ax - 0.44, z - 0.52);
      add(max(w - 0.19, abs(out) - 0.05), 3);
      add(hypot(w - 0.2, out) - 0.05, 1);
      if (z < 0.4) add(limb(every(x, 5, 0.09), out, z, 0, 0, 0.02, 0, 0.03, 0.26 - 0.5 * abs(x), 0.06, 0.03), 4);
    }
    // Blocks on the rim: white in front, a row of gold ones behind.
    if (back || y > 0.6) add(box(every(x, 5, 0.33), y - 0.76, z - top - 0.05, 0.13, 0.08, 0.1, 0.05), 2);
    else {
      add(box(ax - 0.56, y + 0.78, z - top - 0.05, 0.08, 0.08, 0.1, 0.04), 4);
      add(box(ax - 0.78, y + 0.56, z - top - 0.05, 0.08, 0.08, 0.1, 0.04), 4);
    }
  }
  if (z < 0.3) return dist();
  // The head: v runs up the face, n out of it.
  const c = 0.878, s = 0.479, Y = y - 0.08, Z = z - 1.05, v = Y * c + Z * s, n = Z * c - Y * s, far = ball(x, v, n, 1.2);
  if (far > 0.3) return min(dist(), far);
  if (could(x, v - 0.08, n + 0.18, 0.95)) add(smax(egg(x, v - 0.08, n + 0.06, 0.88, 0.86, 0.62), n - 0.14, 0.14), 5);
  // Three ends of the hat, each with a bobble.
  if (could(ax - 0.76, v - 0.22, n - 0.06, 0.4)) add(limb(ax, v, n, 0.6, 0.12, -0.1, 0.8, 0.28, 0.04, 0.24, 0.12), 5);
  if (could(x, v - 0.72, n, 0.4)) add(limb(x, v, n, 0, 0.6, -0.12, 0, 0.8, 0.04, 0.26, 0.12), 5);
  add(ball(ax - 0.83, v - 0.32, n - 0.2, 0.21), 7);
  add(ball(x, v - 0.86, n - 0.2, 0.21), 7);
  // The ruff: two wavy layers, the lower one of dark drops.
  if (v < 0.15 && could(x, v + 0.35, n + 0.05, 1.1)) {
    const a = atan2(x, -v), r = hypot(x, v);
    if (abs(a) < 1.75) {
      const w = 0.1 * sin(a * 10);
      add(smax(hypot(r - 0.77 - 0.5 * w, n - 0.02 - 0.6 * w) - 0.17, abs(a) - 1.62, 0.08) * 0.75, 8);
      const k = a - 0.36 * clamp(round(a / 0.36), -4, 4);
      add(hypot(r - 0.9, n + 0.16, r * k) - 0.14, 9);
    }
  }
  if (n > -0.1) {
    if (could(x, v, n, 0.72)) {
      add(egg(x, v, n, 0.7, 0.66, 0.3), 10);
      if (dist() < 0.3) carve(max(poly(ax, v, CORN_MOUTH), 0.08 - n), 0.03, 18);
    }
    if (could(x, v - 0.2, n - 0.1, 0.85)) add(tube(x, v, n, CORN_BRIM), 6);
    if (could(x, v - 0.38, n - 0.24, 0.65)) for (const [p, q, r] of CORN_HAIR) add(egg(x - p, v - q, n - 0.24, r * 1.15, r * 0.85, r), 11);
    // Eyes, nose, teeth, tongue.
    if (could(ax - 0.47, v - 0.08, n - 0.2, 0.22) && put(egg(ax - 0.47, v - 0.08, n - 0.2, 0.15, 0.2, 0.09), 12)) {
      paint(disc(ax - 0.46, v - 0.07, 0.105, 0.15), 13);
      paint(min(disc(x - sign(x) * 0.46 + 0.02, v - 0.14, 0.05, 0.055), disc(x - sign(x) * 0.46 - 0.03, v, 0.04)), 14);
    }
    add(ball(x, v - 0.13, n - 0.42, 0.19), 15);
    if (could(ax - 0.28, v + 0.15, n - 0.26, 0.35)) {
      add(egg(ax - 0.115, v + 0.04, n - 0.3, 0.12, 0.11, 0.12), 16);
      add(egg(ax - 0.32, v + 0.12, n - 0.26, 0.11, 0.115, 0.12), 16);
      add(egg(ax - 0.45, v + 0.29, n - 0.2, 0.095, 0.12, 0.11), 16);
    }
    if (could(x + 0.04, v + 0.45, n - 0.26, 0.45)) {
      add(egg(x + 0.03, v + 0.42, n - 0.18, 0.32, 0.22, 0.15), 17);
      melt(egg(x + 0.11, v + 0.6, n - 0.25, 0.28, 0.2, 0.13), 0.12, 17);
      if (dist() < 0.05) sink(line(x, v, -0.02, -0.3, -0.1, -0.62, 0.012), 0.03, 17, 0.03);
    }
  }
  return dist();
}, { step: 0.7, list: [['Red and green', {
  body: { c: ['#1b6a2a', '#1f8234', '#2aa444'], mix: 'fade', axis: 'z' }, string: '#cc2420', star: '#ecb81c', bulb: '#6cb8dc', block: '#f4f0f2',
  hat: { c: ['#7c3a1a', '#a4301c', '#ba2a28'], mix: 'fade', axis: 'z', flake: '#d87038', density: 0.08 }, brim: { c: '#f4f2f0', matte: true }, ball: { c: '#86c6de', clear: 0.6, flake: '#eed4f4', density: 0.14 }, ruff: { c: '#a8d0e8', clear: 0.4, flake: '#e8f4ff', density: 0.06 }, drop: { c: '#2f8cc4', clear: 0.5 },
  skin: '#f8cfb0', hair: '#ded2a8', eye: '#8b919c', pupil: '#17181c', shine: '#ffffff', nose: '#e0201f', tooth: '#f8f6f2', tongue: '#e88a98', mouth: '#7c1018',
}]] });
