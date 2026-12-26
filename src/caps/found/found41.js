// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, dist, smax, ball, egg, box, limb, cap, tube } from '../../render/sdf.js';
import { metal, sunk, flat, above, path, soft, edge, less, disc, line, poly, rect, anod, shiny, coat, BRASS, JET } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, round, sign, PI } = Math;

// --- Reigning Hell: Gummy WASD Gamer Set ------------------------------------
// Four blank keys with a soft, scooped top, cast in one colour with dark specks in the resin. Some sets have few specks, others many.

const SPECKS = [
  [-0.42, 0.45, 0.022], [0.16, 0.22, 0.026], [0.4, -0.38, 0.022], [-0.2, -0.36, 0.02], [0.5, 0.42, 0.018], [-0.02, 0.6, 0.018],
], MORE = [
  [-0.5, 0.12, 0.034], [-0.28, 0.2, 0.024], [0.02, -0.12, 0.03], [0.3, 0.52, 0.032], [0.54, 0.1, 0.028], [0.2, -0.5, 0.034], [-0.46, -0.5, 0.03], [-0.16, 0.02, 0.018], [0.36, 0.0, 0.02], [-0.22, 0.56, 0.026], [0.06, 0.36, 0.018], [-0.36, -0.18, 0.02], [0.52, -0.16, 0.022],
];
const spots = (x, y, list) => { let d = 1; for (const [a, b, r] of list) d = min(d, hypot(x - a, y - b) - r); return d; };
found('reigning-hell-gummy-wasd-gamer-set', 'body speck more', { more: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.75, 0.15, 0.07, 1.04), 0);
  if (dist() > 0.05) return dist();
  if (z > 0.85) { paint(spots(x, y, SPECKS), 1); paint(spots(x, y, MORE), 2); }
  else { const s = abs(x) > abs(y) ? y : x, q = abs(x) > abs(y) ? 0.3 : 0; paint(spots(s, z * 1.6 - 0.75 + q, SPECKS), 1); paint(spots(s, z * 1.6 - 0.75 + q, MORE), 2); }
  return dist();
}, {
  list: [
    ['Blue', { body: '#4fa3dc', speck: '#23425e' }],
    ['Teal', { body: '#5cc6bb', speck: '#3f8f8c' }],
    ['Lilac with specks', { body: '#a9a9cf', speck: '#3b3350', more: '#3b3350' }],
    ['Pink with specks', { body: '#dc9fae', speck: '#5a2c3c', more: '#5a2c3c' }],
    ['Grey', { body: '#8f959e', speck: '#4a4c58' }],
  ],
});

// --- RAMA WORKS: High Voltage -----------------------------------------------
// The warning sign for electricity: a triangle with round corners set into the top, and in it the bolt with an arrow head, left standing in the metal of the key.
const BOLT = [-0.045, 0.25, 0.055, 0.25, -0.012, 0.055, 0.09, 0.075, 0.03, -0.19, 0.06, -0.19, -0.012, -0.315, -0.062, -0.175, -0.032, -0.185, -0.012, -0.03, -0.13, -0.085];
found('rama-high-voltage', 'body sign', { sign: 'body' }, metal((u, v) => {
  const t = soft(u, v, [0, 0.36, -0.385, -0.3, 0.385, -0.3], 0.085);
  sunk(less(t, soft(u, v, BOLT, 0.008)), 1, 0.05);
}), {
  list: [
    ['Brass', { body: BRASS }, 'Brass'],
    ['Red/Yellow', { body: anod('#a8353a'), sign: anod('#e59a30') }, 'Anodised aluminium in red and yellow'],
  ],
});

// --- RAMA WORKS: Masterpiece Knife ------------------------------------------
// The top is ground like a blade: a wide bevel falls away towards the front, and a narrow one runs round the sides and the back.
found('rama-masterpiece-knife', 'body edge', { edge: 'body' }, metal((u, v) => {
  const r = above();
  carve(-(r - 0.42 * (v + 0.41)) * 0.92, 0.006);
  carve(-(r + 0.95 * rect(u, v + 1, 0.585, 1.74, 0.12)) * 0.72, 0.006, 1);
}, { edge: 0.02, corner: 0.12 }), {
  step: 0.7,
  list: [
    ['Gold PVD', { body: shiny('#c9a659'), edge: shiny('#e3cd92') }, 'Brass with a gold PVD coat', 362],
    ['Black PVD', { body: JET, edge: shiny('#4b4c53') }, 'Brass with a black PVD coat', 342],
  ],
});

// --- RAMA WORKS: Rainy Day Brutalist ----------------------------------------
// The top is broken into three slabs like poured concrete. The scooped one keeps the back left, a lower one leans down at the back right,
// and the third falls away inwards from the front edge, so that a steep wall runs across the key from the front left corner.
const WALL = [-0.53, -0.76, 0.4, 0.38, 0.5, 0.36, 0.72, -0.14, 1.3, -0.14, 1.3, -1.3, -0.53, -1.3];
found('rama-rainy-day-brutalist', 'body wall', { wall: 'body' }, metal(() => {}, {
  edge: 0.035,
  sides: (x, y, z) => {
    if (z < 0.5 || dist() > 0.4) return;
    const u = x, v = y - 0.05, e = (u - 0.2) * 0.91 + (v - 0.8) * 0.414;
    carve(max(-(above() + 1.1 * e) * 0.67, -(z - 0.9 + 0.15 * (u - 0.33) + 0.05 * (0.75 - v)) * 0.98), 0.008);
    carve(max(poly(u, v, WALL), -(z - 0.94 + 0.25 * (v + 0.79)) * 0.97), 0.008);
    paint(max(line(u, v, -0.53, -0.76, 0.4, 0.38, 0.016), above() + 0.02), 1);
  },
}), { step: 0.7, list: [['Rainy Day', { body: anod('#5d5e63'), wall: anod('#c2c3c8') }, 'Brass with a bead-blasted grey PVD coat']] });

// --- Pixeldrama.club: Worried Keyxel ----------------------------------------
// A black key with a face made of pixels under a clear top: two big eyes that look up and past each other, tired bags below them,
// and a cream jaw with a crooked, unhappy mouth.
const EYE_L = [-0.44, 0.03, -0.12, 0.03, -0.12, 0.16, -0.08, 0.16, -0.08, 0.36, -0.12, 0.36, -0.12, 0.52, -0.4, 0.52, -0.4, 0.46, -0.48, 0.46, -0.48, 0.32, -0.53, 0.32, -0.53, 0.18, -0.49, 0.18, -0.49, 0.08, -0.44, 0.08];
const EYE_R = [0.15, 0.04, 0.44, 0.04, 0.44, 0.1, 0.5, 0.1, 0.5, 0.2, 0.54, 0.2, 0.54, 0.34, 0.49, 0.34, 0.49, 0.45, 0.43, 0.45, 0.43, 0.52, 0.15, 0.52, 0.15, 0.36, 0.11, 0.36, 0.11, 0.16, 0.15, 0.16];
found('pixeldramaclub-worried-keyxel', 'body mask line eye pupil bag jaw mouth', {}, metal((u, v) => {
  if (dist() > 0.04) return;
  flat(rect(u, v, 0.62, 0.77, 0.09), 1);
  flat(min(rect(u + 0.23, v - 0.68, 0.13, 0.05), rect(u - 0.27, v - 0.69, 0.13, 0.05), rect(u - 0.46, v - 0.63, 0.06, 0.05)), 2);
  flat(min(poly(abs(u + 0.01), v, [0.1, -0.02, 0.38, -0.02, 0.38, -0.09, 0.33, -0.09, 0.33, -0.15, 0.17, -0.15, 0.17, -0.09, 0.1, -0.09])), 5);
  const l = poly(u, v, EYE_L), r = poly(u, v, EYE_R);
  flat(min(l, r, rect(u + 0.06, v - 0.36, 0.05, 0.07)) - 0.06, 2);
  flat(min(l, r), 3);
  flat(min(rect(u + 0.22, v - 0.42, 0.085, 0.085, 0.02), rect(u - 0.28, v - 0.41, 0.095, 0.085, 0.04)), 4);
  flat(rect(u + 0.01, v + 0.475, 0.57, 0.275, 0.03), 6);
  sunk(path(u, v, [-0.17, -0.55, -0.15, -0.44, -0.06, -0.36, 0.04, -0.35, 0.12, -0.42], 0.07), 7, 0.02);
}, { wx: 0.67, corner: 0.1, edge: 0.06 }), {
  list: [['Black', { body: { c: '#1f2024', matte: true }, mask: { c: '#626d77', flake: '#c3ced8', density: 0.16 }, line: '#141417', eye: '#d6d3ce', pupil: '#3c3d42', bag: '#434950', jaw: '#d6d0c2', mouth: '#1d1612' }, 'PU resin in five shots']],
});

// --- R.A.G Caps: Sakura -----------------------------------------------------
// A cherry blossom that fills the whole top of a plain key: five broad petals with a notch at the tip and a crease down the middle,
// parted by deep grooves that run into the heart. The petals are frosted, the grooves and the key are clear.
found('rag-sakura', 'body petal groove', { petal: 'body', groove: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.09, 0, 1.0), 0);
  if (dist() > 0.25 || z < 0.7) return dist() - (z < 0.7 ? 0 : 0.12);
  paint(0.88 - z, 2);
  const v = y - 0.09, s = (2 * PI) / 5, r = hypot(x, v);
  let a = atan2(x, v);
  a -= s * round(a / s);
  const p = r * cos(a), q = abs(r * sin(a)), high = 1.1 - 0.1 * (r - 0.4) * (r - 0.4) - 0.5 * max(0, q - 0.16) * max(0, q - 0.16);
  const leaf = max((q - p * 0.727) * 0.81 + 0.028, disc(q, p - 0.4, 0.47, 0.47), -disc(q, p - 0.92, 0.1, 0.13), 0.1 - p, rect(x, y - 0.04, 0.77, 0.77, 0.14));
  add(smax(leaf, max(z - high, 0.85 - z), 0.04), 1);
  carve(max(line(q, p, 0, 0.08, 0, 0.46, 0.022), high - 0.045 - z), 0.02, 2);
  melt(egg(x, v, z - 1.0, 0.1, 0.1, 0.1), 0.03, 2);
  return dist();
}, {
  step: 0.7,
  list: [
    ['Blue', { body: { c: '#4a8cc6', clear: 0.6 }, petal: { c: '#98a3c9', clear: 0.3, matte: true }, groove: { c: '#3b62ad', clear: 0.5 } }],
    ['Red on black', { body: { c: '#262a3c', clear: 0.2 }, petal: { c: '#94323c', clear: 0.3, matte: true }, groove: { c: '#c4141c', clear: 0.5 } }],
    ['Red', { body: { c: '#a80a12', clear: 0.6 }, petal: { c: '#b23a3e', clear: 0.3, matte: true }, groove: { c: '#c8161a', clear: 0.5 } }],
  ],
});

// --- Retrocaps: Goyle -------------------------------------------------------
// A goblin's head on a square key, looking straight up. From back to front: a creased forehead, one heavy brow right across,
// dark slits for eyes, a long broad nose between two tusks, and a huge lower lip that hangs over the front. Pointed ears lie flat on the sides.
found('retrocaps-goyle', 'body', {}, (x, y, z) => {
  const ax = abs(x), far = box(x, y + 0.02, z - 0.84, 1.02, 1.06, 0.86);
  if (far > 0.12) return far;
  begin();
  add(cap(x, y, z, 0.8, 0.06, 0, 1.0), 0);
  melt(box(x, y + 0.02, z - 0.97, 0.84, 0.82, 0.42, 0.28), 0.1, 0);
  melt(egg(x, y - 0.56, z - 1.16, 0.7, 0.4, 0.44), 0.12, 0);
  melt(limb(ax, y, z, 0, 0.36, 1.42, 0.56, 0.3, 1.34, 0.27, 0.24), 0.06, 0);
  melt(egg(x, y + 0.72, z - 1.2, 0.78, 0.31, 0.34), 0.05, 0);
  if (ball(ax - 0.36, y + 0.16, z - 1.36, 0.62) < dist()) {
    carve(egg(ax - 0.36, y - 0.01, z - 1.44, 0.26, 0.12, 0.15), 0.05, 0);
    melt(limb(x, y, z, 0, 0.2, 1.46, 0, -0.26, 1.42, 0.14, 0.2), 0.05, 0);
    melt(egg(ax - 0.17, y + 0.34, z - 1.38, 0.13, 0.13, 0.15), 0.05, 0);
    melt(limb(ax, y, z, 0.48, -0.42, 1.36, 0.41, 0.06, 1.45, 0.15, 0.04), 0.02, 0);
    melt(limb(ax, y, z, 0.74, -0.4, 1.26, 0.68, 0.1, 1.34, 0.11, 0.06), 0.04, 0);
  }
  // ears, creases in the forehead and folds of the neck
  if (ax > 0.6 && z > 0.3 && dist() < 0.3) {
    melt(egg(ax - 0.86, y - 0.02, z - 0.78 - 0.25 * y, 0.1, 0.42, 0.2), 0.04, 0);
    carve(egg(ax - 0.97, y - 0.02, z - 0.78 - 0.25 * y, 0.08, 0.28, 0.1), 0.03, 0);
  }
  if (y > 0.5 && z > 1.2) carve(max(min(abs(y - 0.7 + 0.25 * x * x), abs(y - 0.83 + 0.3 * x * x)) - 0.012, ax - 0.4, -dist() - 0.03), 0.05, 0);
  if (y < -0.7 && z < 0.9) carve(max(min(abs(z - 0.72 + 0.14 * x * x), abs(z - 0.55 + 0.1 * x * x)) - 0.012, ax - 0.55, -dist() - 0.025), 0.05, 0);
  return dist();
}, { step: 0.72, list: [['Red', { body: { c: '#ee4334', matte: true } }]] });

// --- Retrocaps: Pugsley -----------------------------------------------------
// A pug puppy looking up at you: folded ears over the back corners, round eyes far apart with a deep fold round each, a wrinkled brow,
// a flat nose under an arched fold, hanging flews with whisker holes, and a broad tongue in the open mouth. Two of them have a small coloured knot on the crown.
// u, v and h are the face's own directions: right, up and out of it. It leans back by 40 degrees.
const PUG = [Math.cos(0.68), Math.sin(0.68)];
const HOLES = [0.2, -0.2, 0.33, -0.12, 0.33, -0.27, 0.46, -0.27];
found('retrocaps-pugsley', 'body ear eye nose muzzle mouth tongue mark', { ear: 'body', eye: 'body', nose: 'muzzle', muzzle: 'body', mouth: 'body', mark: 'body' }, (x, y, z) => {
  const far = box(x, y + 0.02, z - 0.84, 1.14, 1.06, 0.86);
  if (far > 0.12) return far;
  const u = abs(x), a = y + 0.25, b = z - 0.94, v = a * PUG[0] + b * PUG[1], h = b * PUG[0] - a * PUG[1];
  begin();
  add(cap(x, y, z, 0.84, 0.08, 0, 1.0), 0);
  // the head: a soft block with the face cut slanting, then the cheeks, the brow and the chin below the mouth
  melt(smax(box(x, y - 0.06, z - 0.86, 0.84, 0.84, 0.66 - 0.1 * x * x, 0.36), h - 0.26, 0.3), 0.12, 0);
  melt(egg(u - 0.52, v + 0.36, h - 0.06, 0.38, 0.36, 0.3), 0.1, 0);
  melt(egg(x, v + 0.8, h - 0.08, 0.48, 0.18, 0.26), 0.1, 0);
  if (v > 0.25 && u < 0.4 && h > 0) carve(max(min(max(abs(u - 0.05 - 0.05 * (v - 0.44)) - 0.012, abs(v - 0.6) - 0.15), max(abs(u - 0.13 - 0.25 * (v - 0.44)) - 0.012, abs(v - 0.56) - 0.09)), -dist() - 0.028), 0.05, 0);
  // folded ears: a flap that lies over the corner, thicker along its front edge, with the dark opening inside the fold
  if (ball(u - 0.8, v - 0.45, h, 0.7) < dist() + 0.02) {
    const flap = min(limb(u, v, h, 0.72, 0.74, -0.02, 0.88, 0.42, -0.1, 0.23, 0.17), limb(u, v, h, 0.88, 0.42, -0.1, 0.96, 0.04, -0.16, 0.17, 0.04));
    if (flap < dist() + 0.05) {
      add(smax(flap, dist() - 0.16, 0.1), 1);
      melt(tube(u, v, h, [0.62, 0.86, 0.04, 0.1, 0.65, 0.68, 0.18, 0.095, 0.8, 0.42, 0.18, 0.085, 0.93, 0.14, 0.04, 0.05]), 0.05, 1);
      carve(limb(u, v, h, 0.62, 0.62, 0.27, 0.7, 0.46, 0.25, 0.06, 0.035), 0.03, 5);
    }
  }
  // eyes in their folds
  if (ball(u - 0.56, v - 0.22, h - 0.25, 0.45) < dist() + 0.02) {
    melt(egg(u - 0.46, v - 0.38, h - 0.27, 0.23, 0.21, 0.18), 0.05, 0);
    add(ball(u - 0.455, v - 0.375, h - 0.34, 0.14), 2);
    melt(tube(u, v, h, [0.72, 0.44, 0.2, 0.045, 0.75, 0.2, 0.22, 0.055, 0.65, 0.0, 0.28, 0.06, 0.52, -0.1, 0.32, 0.05]), 0.04, 0);
  }
  // the arched fold, the mouth with the tongue, the flews and the nose
  if (ball(u - 0.15, v + 0.2, h - 0.36, 0.68) < dist() + 0.02) {
    melt(tube(u, v, h, [0, 0.27, 0.42, 0.075, 0.17, 0.23, 0.42, 0.075, 0.38, 0.0, 0.38, 0.065, 0.6, -0.28, 0.3, 0.05]), 0.03, 0);
    carve(egg(x, v + 0.48, h - 0.36, 0.48, 0.28, 0.24), 0.05, 5);
    add(egg(x, v + 0.47, h - 0.31, 0.36, 0.26, 0.14), 6);
    carve(max(u - 0.012, abs(v + 0.48) - 0.18, 0.4 - h), 0.03, 6);
    melt(tube(u, v, h, [0.13, -0.11, 0.42, 0.17, 0.36, -0.2, 0.4, 0.17, 0.55, -0.45, 0.3, 0.09]), 0.02, 4);
    carve(max(u - 0.012, abs(v + 0.18) - 0.14, 0.46 - h), 0.04, 4);
    if (h > 0.4 && v < -0.1 && v > -0.6) { let d = 1; for (let i = 0; i < 8; i += 2) d = min(d, hypot(u - HOLES[i], v - HOLES[i + 1])); carve(max(d - 0.018, -dist() - 0.04), 0.02, 5); }
    add(egg(x, v - 0.08, h - 0.51, 0.2, 0.11, 0.12), 3);
    carve(egg(u - 0.085, v - 0.07, h - 0.63, 0.05, 0.05, 0.08), 0.02, 5);
  }
  // the knot on the crown, only seen where it has its own colour
  if (z > 1.2 && y > 0.1) paint(max(disc(x, y - 0.42, 0.28, 0.14), 0.014 - abs(abs(x) * 0.42 - abs(y - 0.42))), 7);
  return dist();
}, {
  step: 0.6,
  list: [
    ['Rainbow Kibble', { body: '#eceae6', ear: '#b468b4', eye: '#c583bf', muzzle: '#b468b4', mouth: '#8f4a92', tongue: '#1fb3c6' }],
    ['Chocolate Milkbone', { body: '#3e3a37', tongue: '#e0757a', mouth: '#1f1c1c' }],
    ['Classic Fawn', { body: '#e3c9b8', ear: '#34322f', eye: '#3a3a3c', muzzle: '#34322f', mouth: '#2a2422', tongue: '#dd8f90' }],
    ['Heart of Barkness', { body: '#46363a', eye: '#e2e3dc', mark: '#dcdcd4', tongue: '#e37a80', mouth: '#1f1717' }],
    ['Space Bork', { body: '#8794a8', tongue: '#e2c21e', mouth: '#4d596a' }],
    ['Strawberry Pugs Forever', { body: { c: '#d38ac2', flake: '#a82c56', density: 0.07 }, eye: '#36b4c2', nose: '#2aa3b8', muzzle: { c: '#d38ac2', flake: '#a82c56', density: 0.07 }, mark: '#3db3c0', tongue: '#d4544f', mouth: '#7c2f5c' }],
  ],
});
