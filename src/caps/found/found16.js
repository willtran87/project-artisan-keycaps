// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { add, carve, paint, clamp, smax } from '../../render/sdf.js';
import { every } from '../parts.js';
import { metal, longMetal, sunk, raised, flat, above, SA, path, edge, less, spun, disc, line, poly, rect, anod, shiny, coat, glows } from '../models/metal.js';

const { abs, max, min, hypot, atan2, round, PI } = Math;

/** The bulging sides of a profile whose flanks are not straight: a skin outside the plain body, `p` says how round. Put it in `sides`. */
const flank = (o, p) => (x, y, z) => {
  const s = clamp(z / o.high) ** p, r = 0.05 + (o.corner - 0.05) * s, qx = abs(x) - 1 - (o.wx - 1) * s + r, qy = abs(y - o.cy * s) - 1 - (o.wy - 1) * s + r;
  const d = (hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r) * 0.9;
  add(smax(smax(max(d, -d - 0.1), above() * 0.99, o.edge), -z, 0.03), 0);
};
/** MTNU, the rounded profile: a pillow-shaped top that leans to the typist, and bulging sides. Measured from the makers' pictures. */
const MTNU = { wx: 0.71, wy: 0.71, cy: 0.05, high: 1.03, tilt: -0.1, dish: 0.05, bowl: true, edge: 0.05, corner: 0.48 };

// --- Asero Foundry: Moonlight Owl ------------------------------------------
// An owl drawn in one white line on sandblasted brass: horned brows that run together into the beak, a round face and a pointed body.
const OWL = [
  [0, 0.45, 0.26, 0.54, 0.36, 0.56, 0.46, 0.63, 0.44, 0.51, 0.36, 0.41, 0.25, 0.35, 0.13, 0.25, 0.06, 0.15, 0, 0.04],
  [0, 0.65, 0.09, 0.64, 0.17, 0.61, 0.26, 0.54], [0.25, 0.35, 0.27, 0.27, 0.24, 0.2, 0.18, 0.16, 0.12, 0.155, 0.07, 0.17],
  [0.36, 0.41, 0.385, 0.3, 0.37, 0.19, 0.33, 0.09, 0.25, -0.01, 0.13, -0.09, 0, -0.115], [0.37, 0.2, 0.425, 0.05, 0.42, -0.1, 0.36, -0.27, 0.25, -0.44, 0.13, -0.57, 0, -0.66],
];
found('asero-moonlight-owl', 'body line', {}, metal((u, v) => {
  const a = abs(u);
  if (a > 0.55 || abs(v) > 0.75) return;
  let d = 1;
  for (const p of OWL) d = min(d, path(a, v, p, 0.021));
  flat(min(d, poly(a, v, [0, 0.02, 0.06, 0.15, 0, 0.15])), 1);
}), { list: [['Brass', { body: anod('#bcae8e'), line: '#f6f2e6' }, 'Brass, laser engraved']] });

// --- HIBI: Modern Dolch ----------------------------------------------------
// A grille cut into a round MTNU key: three bars, then a wider block with two slots and a square teal window.
// On the back is the maker's ring of eight petals.
found('hibi-modern-dolch', 'body groove teal', {}, metal((u, v) => {
  if (abs(u) < 0.55) {
    const bars = max(rect(every(u + 0.23, 3, 0.155), v - 0.085, 0.052, 0.56, 0.02), rect(u, v - 0.3, 0.435, 0.775, 0.1));
    const block = less(rect(u - 0.225, v - 0.085, 0.21, 0.56, 0.02), rect(abs(u - 0.2275) - 0.0775, v - 0.35, 0.028, 0.405, 0.028));
    sunk(max(rect(u, v - 0.25, 0.48, 0.76, 0.12), -min(bars, block)), 1, 0.055);
    sunk(rect(u - 0.2275, v + 0.265, 0.16, 0.155, 0.03), 2, 0.03);
  }
}, { ...MTNU, sides: (x, y, z) => {
  flank(MTNU, 1.85)(x, y, z);
  if (y < 0.8 || abs(x) > 0.3 || abs(z - 0.41) > 0.3) return;
  const [p, q] = spun(x, z - 0.41, 45 * round(atan2(z - 0.41, x) / (PI / 4)));
  carve(max(disc(p - 0.14, q, 0.07, 0.034), 0.9 - y), 0.012, 0);
} }), { list: [
  ['Dark', { body: anod('#2a2b2d'), groove: '#0e0e10', teal: '#86d6d3' }, 'Anodised aluminium, enamel'],
  ['Light', { body: anod('#7f8291'), groove: '#45474f', teal: '#a3c4bd' }, 'Anodised aluminium, enamel'],
] });

// --- Salvun: MTNU Space Cadet ----------------------------------------------
// The thumbs up of the Space Cadet keyboard as a raised line on a rough aluminium plate, which sits on a round MTNU key of clear polycarbonate.
// Its frosted hollow shows through the sides.
const THUMB = [-0.44, -0.01, -0.28, 0, -0.24, 0.04, -0.17, 0.14, -0.05, 0.24, 0, 0.32, 0.02, 0.41, 0.065, 0.44, 0.11, 0.41, 0.13, 0.33, 0.1, 0.22, 0.085, 0.16, 0.12, 0.13, 0.3, 0.135, 0.37, 0.11,
  0.405, 0.05, 0.395, 0.01, 0.425, -0.03, 0.4, -0.09, 0.405, -0.14, 0.36, -0.195, 0.32, -0.25, 0.28, -0.3, 0.22, -0.315, 0, -0.315, -0.2, -0.305, -0.39, -0.305];
found('salvun-mtnu-space-cadet', 'body plate line groove core', {}, metal((u, v) => {
  flat(rect(u, v, 0.65, 0.635, 0.4), 4);
  raised(rect(u, v, 0.6, 0.585, 0.36), 1, 0.055, 0.03);
  if (abs(u) > 0.56 || abs(v) > 0.55) return;
  const d = min(path(u, v, THUMB, 0.027, true), line(u, v, -0.27, 0, -0.235, -0.3, 0.027), line(u, v, 0.19, 0, 0.39, 0.012, 0.025), line(u, v, 0.24, -0.105, 0.39, -0.095, 0.025), line(u, v, 0.225, -0.205, 0.36, -0.195, 0.025));
  paint(d - 0.026, 3);
  raised(d, 2, 0.095, 0.012);
}, { ...MTNU, high: 0.99, sides: (x, y, z) => { flank(MTNU, 1.85)(x, y, z); paint(max(min(abs(x), abs(y)) - 0.8 + 0.16 * z, abs(z - 0.32) - 0.25), 4); } }), { step: 0.75, list: [
  ['Raw aluminium', { body: { c: '#a3a1a2', clear: 0.5 }, core: { c: '#7b797a', clear: 0.3 }, plate: { c: ['#c0c2c4', '#e0e2e3'], mix: 'marble', scale: 0.25, metal: true, satin: true }, line: anod('#fafafa'), groove: '#2b2c2f' }, 'Rough aluminium plate on clear polycarbonate'],
] });

// --- Salvun: MV Expo -------------------------------------------------------
// Four leaf-shaped hollows go down in seven steps towards the middle and leave a star with four points between them.
const leaf = (a, b, k) => {
  const p = 0.49 - 0.062 * k, q = 0.63 - 0.062 * k, r = max(0.25 - 0.062 * k, 0.03);
  let d = max(0.03 - a, 0.03 - b, a - p, b - q);
  if (a < 0.36 && b < 0.36) d = max(d, hypot(a - 0.36, b - 0.36) - 0.33);
  if (a > p - r && b > q - r) d = max(d, hypot(a - p + r, b - q + r) - r);
  return d;
};
found('salvun-mv-expo', 'body', {}, metal(() => {}, { sides: (x, y, z) => {
  const a = abs(x), b = abs(y - 0.05), R = above();
  if (a > 0.55 || b > 0.7 || R < -0.36) return;
  for (let k = 0; k < 7; k++) carve(max(leaf(a, b, k), -R - 0.04 * (k + 1)), 0.006, 0);
} }), { step: 0.75, list: [
  ['Aluminium', { body: anod('#b3b5b8') }, 'Tumbled aluminium'],
  ['Copper', { body: anod('#c98763') }, 'Bead-blasted copper'],
  ['Polycarbonate', { body: { c: '#e2641e', clear: 0.6 } }, 'Dyed polycarbonate'],
] });

// --- RAMA WORKS: Nautilus R2 -----------------------------------------------
// The submarine of the set on a wide Enter: half ship, half squid, with a round eye, a tail fin and three curling arms inside one black outline.
const HULL = [-1.53, 0.2, -1.45, 0.215, -1.25, 0.2, -1.09, 0.165, -0.7, 0.3, -0.4, 0.42, -0.25, 0.455, -0.1, 0.465, 0.05, 0.45, 0.17, 0.39, 0.24, 0.3, 0.3, 0.25, 1.2, 0.195, 1.2, 0.14, 0.95, 0.115, 0.77, 0.09, 0.68, 0.02, 0.6, 0.02,
  0.5, 0.05, 0.4, 0.08, 0.33, 0.08, 0.35, -0.02, 0.3, -0.1, 0.22, -0.13, 0.17, -0.11, 0.1, -0.05, 0.05, -0.05, -0.1, -0.08, -0.3, -0.125, -0.6, -0.145, -1, -0.13, -1.285, -0.1, -1.4, -0.085, -1.49, -0.05, -1.4, 0.03];
const KEEL = [-1.245, -0.1, -1.22, -0.44, -1.1, -0.435, -0.9, -0.39, -0.6, -0.37, -0.35, -0.375, -0.1, -0.405, 0.2, -0.45, 0.5, -0.47, 0.8, -0.45, 1.1, -0.405, 1.35, -0.33, 1.48, -0.25, 1.505, -0.1, 1.5, 0.05, 1.45, 0.115, 1.35, 0.145, 1.1, 0.175];
const ARMS = [[0.46, 0.08, 0.55, -0.03, 0.58, -0.15, 0.56, -0.26, 0.49, -0.3, 0.41, -0.27, 0.375, -0.2, 0.38, -0.15], [0.72, 0.06, 0.81, -0.02, 0.81, -0.1, 0.75, -0.2, 0.76, -0.29, 0.84, -0.325, 0.92, -0.3, 0.95, -0.25],
  [0.86, 0.08, 1, -0.05, 1.12, -0.19, 1.24, -0.24, 1.35, -0.19, 1.385, -0.09, 1.34, 0, 1.25, 0, 1.205, -0.07]];
found('rama-nautilus-r2', 'body ink', {}, longMetal((u, v) => {
  if (abs(u) > 1.62 || abs(v) > 0.56) return;
  let d = min(poly(u, v, HULL), path(u, v, KEEL, 0.03), path(u, v, [-1.13, -0.17, -0.74, -0.275, -1.12, -0.34], 0.028, true), line(u, v, 1.1, 0.13, 1.17, 0.095, 0.026));
  if (u > 0.3) for (const p of ARMS) d = min(d, path(u, v, p, 0.042));
  const [p, q] = spun(u, v, 45, 0.265, -0.04);
  sunk(less(less(d, disc(u - 0.095, v - 0.25, 0.105)), disc(p, q, 0.072, 0.04)), 1, 0.02);
}), { list: [['Nautilus', { body: anod('#cbc096'), ink: { c: '#232324', matte: true } }, 'Anodised aluminium, enamel']] });

// --- Salvun: Night Runner --------------------------------------------------
// A city of straight cream lines at night: a leaning tower with an aerial, lower blocks, rows of lit windows, and a yellow moon.
const TOWER = [-0.43, 0.2, -0.1, 0.32, -0.1, 0.435, -0.055, 0.435, -0.055, 0.335, -0.012, 0.345, -0.012, -0.24, -0.08, -0.24, -0.08, 0.245, -0.365, 0.15, -0.365, 0.105, -0.235, 0.1, -0.235, -0.425, -0.3, -0.425, -0.3, 0.035, -0.455, 0.035, -0.455, 0.105, -0.43, 0.105];
const BLOCKS = [-0.19, -0.24, 0.07, -0.24, 0.07, -0.125, 0.22, -0.12, 0.22, 0.03, 0.372, 0.035, 0.372, 0.118, 0.418, 0.118, 0.418, 0.035, 0.435, 0.035, 0.435, -0.035, 0.29, -0.038, 0.29, -0.12, 0.31, -0.12, 0.31, -0.42, -0.19, -0.425];
found('salvun-night-runner', 'body line moon', {}, metal((u, v) => {
  if (abs(u) > 0.5 || abs(v) > 0.5) return;
  flat(min(poly(u, v, TOWER), less(poly(u, v, BLOCKS), poly(u, v, [-0.12, -0.31, 0.14, -0.305, 0.14, -0.19, 0.24, -0.19, 0.24, -0.375, -0.12, -0.38])),
    rect(u + 0.42, every(v + 0.222, 5, 0.0825), 0.035, 0.021), rect(u - 0.395, every(v + 0.283, 3, 0.083), 0.035, 0.021)), 1);
  flat(disc(u - 0.21, v - 0.24, 0.15), 2);
}), { list: [['Navy', { body: coat('#47456d'), line: '#f7e8c2', moon: '#f6f41e' }, 'Metal with a cerakote coat']] });

// --- HIBI: Nightlife -------------------------------------------------------
// Two neon signs in colored enamel on black metal: a tilted beer mug with a cloud of pink foam running over the rim, and a bowl of ramen under a pair of chopsticks.
const FOAM = [0.01, 0.315, -0.04, 0.37, -0.11, 0.405, -0.19, 0.405, -0.27, 0.365, -0.33, 0.29, -0.352, 0.2, -0.34, 0.12, -0.38, 0.09, -0.385, 0.04, -0.35, -0.005, -0.3, -0.015, -0.07, 0.05, -0.04, -0.03, 0.01, -0.063, 0.065, -0.04, 0.085, 0.02, 0.06, 0.1, 0.16, 0.14, 0.21, 0.2, 0.215, 0.28, 0.17, 0.34, 0.1, 0.36, 0.05, 0.345];
const NEON = { body: anod('#262b36'), pink: '#ee4fbd', blue: '#3fb4e6', green: '#1fbe1c' };
found('hibi-nightlife-beer', 'body pink blue green', {}, metal((u, v) => {
  if (abs(u) > 0.5 || abs(v) > 0.52) return;
  sunk(path(u, v, FOAM, 0.03, true), 1, 0.015);
  sunk(min(path(u, v, [-0.245, -0.15, -0.165, -0.39, -0.12, -0.435, 0.21, -0.33, 0.255, -0.28, 0.18, -0.01], 0.031), path(u, v, [0.255, 0.09, 0.32, 0.085, 0.36, 0.04, 0.39, -0.08, 0.375, -0.14, 0.33, -0.175], 0.031)), 2, 0.015);
  sunk(min(line(u, v, -0.135, -0.11, -0.07, -0.315, 0.031), line(u, v, -0.005, -0.165, 0.03, -0.28, 0.031), line(u, v, 0.1, -0.15, 0.13, -0.25, 0.031)), 3, 0.015);
}), { list: [['Black', NEON, 'Metal, enamel']] });
const BOWL = [-0.13, -0.15, -0.32, -0.215, -0.27, -0.31, -0.2, -0.385, -0.1, -0.43, 0, -0.44, 0.11, -0.425, 0.21, -0.365, 0.28, -0.27, 0.32, -0.15, 0.32, -0.05, 0.295, 0.035];
found('hibi-nightlife-ramen-bowl', 'body pink blue green', {}, metal((u, v) => {
  if (abs(u) > 0.45 || abs(v) > 0.52) return;
  sunk(line(u, v, -0.27, 0.1, 0.05, 0.41, 0.032), 1, 0.015);
  sunk(min(line(u, v, -0.085, 0.115, 0.32, 0.285, 0.03), path(u, v, [-0.075, 0.1, -0.07, 0.02, -0.03, -0.03, -0.01, -0.08, -0.012, -0.145], 0.03), path(u, v, [0.025, 0.15, 0.04, 0.06, 0.08, 0, 0.1, -0.05, 0.095, -0.1], 0.03),
    path(u, v, [0.13, 0.18, 0.14, 0.11, 0.18, 0.05, 0.2, 0, 0.195, -0.055], 0.03)), 2, 0.015);
  sunk(path(u, v, BOWL, 0.032), 3, 0.015);
}), { list: [['Black', NEON, 'Metal, enamel']] });

// --- THOK: Nightlight Moon -------------------------------------------------
// One large crescent, lying on its back, in white that glows in the dark. A tall SA key with bulging sides.
const TALL = { ...SA, high: 1.55, corner: 0.16 };
found('thok-nightlight-moon', 'body moon top', { top: 'body' }, metal((u, v) => { flat(rect(u, v, 0.62, 0.68, 0.1), 2); sunk(less(disc(u - 0.03, v, 0.43), disc(u - 0.25, v - 0.205, 0.36)), 1, 0.03); }, { ...TALL, sides: flank(TALL, 1.7) }), { list: [
  ['Silver Moon', { body: anod('#7e8088'), moon: glows('#f4f6f5', '#6fe3d8') }, 'Anodised aluminium, glowing legend'],
  ['Cobalt Moon', { body: anod('#707278'), top: anod('#3a6b88'), moon: glows('#f4f6f5', '#6fe3d8') }, 'Anodised aluminium, glowing legend'],
] });

// --- Salvun: Nightshade ----------------------------------------------------
// A sprig of nightshade drawn in pale green lines on violet: two leaves on a bent stem and a flower with pointed petals.
const SPRIG = [[0.03, 0.15, -0.06, 0.095, -0.13, 0.02, -0.165, -0.1, -0.175, -0.25, -0.165, -0.34, -0.115, -0.47, -0.075, -0.49], [-0.35, 0.23, -0.23, 0.18, -0.17, 0.12, -0.145, 0.02, -0.17, -0.01, -0.25, 0.025, -0.3, 0.09, -0.35, 0.23],
  [-0.215, 0.085, -0.155, 0], [-0.16, -0.27, -0.09, -0.17, -0.03, -0.11, 0.1, -0.09, 0.25, -0.09, 0.2, -0.16, 0.13, -0.24, 0.06, -0.295, -0.03, -0.315, -0.14, -0.3], [-0.12, -0.28, -0.03, -0.22, 0.07, -0.19],
  [0.15, 0.33, 0.205, 0.37, 0.265, 0.53, 0.28, 0.42, 0.25, 0.24, 0.375, 0.3, 0.28, 0.165, 0.34, 0.07, 0.375, -0.05, 0.29, 0.02, 0.2, 0.09]];
found('salvun-nightshade', 'body line', {}, metal((u, v) => {
  if (abs(u) > 0.5 || abs(v) > 0.62) return;
  let d = poly(u, v, [0, 0.16, 0.03, 0.25, 0.09, 0.31, 0.14, 0.375, 0.17, 0.35, 0.135, 0.21, 0.21, 0.19, 0.21, 0.15, 0.165, 0.13, 0.22, 0.07, 0.19, 0.03, 0.1, 0.07, 0.04, 0.11]);
  for (const p of SPRIG) d = min(d, path(u, v, p, 0.023));
  flat(d, 1);
}), { list: [['Nightshade', { body: coat('#7678c4'), line: '#bccabd' }, 'Coated aluminium']] });

// --- Monokei: Nimbus -------------------------------------------------------
// One white cloud, drawn in outline, on polished metal.
found('monokei-nimbus', 'body cloud', {}, metal((u, v) => {
  if (abs(u) > 0.5 || abs(v) > 0.45) return;
  sunk(edge(min(disc(u + 0.235, v + 0.09, 0.16), disc(u + 0.125, v - 0.1, 0.14), disc(u - 0.11, v - 0.115, 0.18), disc(u - 0.235, v + 0.05, 0.152), disc(u, v + 0.11, 0.155), disc(u + 0.1, v + 0.02, 0.15), disc(u - 0.1, v, 0.15)), 0.032), 1, 0.012);
}, { corner: 0.14, edge: 0.04 }), { list: [['Polished', { body: shiny('#98969b'), cloud: '#f2f2ee' }, 'Polished metal, enamel']] });

// --- Salvun: Cherry Spellbook ----------------------------------------------
// A closed spellbook in gold lines, seen from above and turned a little, with a clasp and a white crescent on its cover. The top is violet with sparkles, the sides are grey.
const BOOK = [[-0.2, 0.5, -0.145, 0.535, 0.46, 0.345, 0.5, 0.3, 0.475, 0.13, 0.41, -0.03, 0.2, -0.555, -0.46, -0.345, -0.51, -0.295, -0.505, -0.21, -0.42, -0.02, -0.2, 0.5], [0.475, 0.3, 0.42, 0.18, 0.2, -0.33, 0.13, -0.41, -0.49, -0.23], [0.17, -0.39, 0.195, -0.46, 0.2, -0.55],
  [0, 0.485, -0.13, 0.45, -0.22, 0.38, -0.28, 0.28], [0.27, 0.39, 0.36, 0.3, 0.41, 0.2, 0.4, 0.1, 0.36, 0.02], [0.24, -0.25, 0.15, -0.33, 0, -0.375], [-0.3, -0.28, -0.37, -0.2, -0.4, -0.08, -0.41, 0.03],
  [0.36, 0.065, 0.28, 0.04, 0.22, -0.02, 0.21, -0.09, 0.25, -0.17, 0.29, -0.17], [0.33, -0.01, 0.41, -0.04], [0.3, -0.13, 0.375, -0.16]];
found('salvun-cherry-spellbook', 'body top gold moon', {}, metal((u, v) => {
  flat(rect(u, v, 0.66, 0.81, 0.12), 1);
  if (abs(u) > 0.58 || abs(v) > 0.64) return;
  let d = 1;
  for (const p of BOOK) d = min(d, path(u, v, p, 0.02));
  flat(d, 2);
  flat(max(less(disc(u - 0.12, v, 0.325), disc(u - 0.165, v + 0.01, 0.285)), u - 0.18, -0.25 - v), 3);
}), { list: [['Violet and grey', { body: coat('#767475'), top: { c: '#33293f', flake: '#7c55b8', density: 0.14, matte: true }, gold: '#e0c47c', moon: '#eef1f4' }, 'Metal, printed or enamelled top']] });

// --- Salvun: Noire ---------------------------------------------------------
// A pattern of quarter discs, four by four, etched through a black coat down to the bare metal. The four in the middle make a full circle.
const TURN = ['00', '01', '00', '01', '11', '10', '00', '10', '10', '11', '01', '01', '01', '11', '01', '10'];    // which corner of its square each is cut from: right?, top?
found('salvun-noire', 'body top metal', {}, metal((u, v) => {
  flat(rect(u, v, 0.63, 0.78, 0.1), 1);
  const V = v + 0.03, i = clamp(round(u / 0.29 + 1.5), 0, 3), j = clamp(round(1.5 - V / 0.29), 0, 3), [r, t] = TURN[j * 4 + i];
  const p = (u - (i - 1.5) * 0.29) * (r === '1' ? -1 : 1) + 0.131, q = (V - (1.5 - j) * 0.29) * (t === '1' ? -1 : 1) + 0.131;
  flat(max(hypot(p, q) - 0.262, -p, -q), 2);
}), { list: [
  ['Copper', { body: coat('#54585e'), top: coat('#1e1e20'), metal: anod('#c98363') }, 'Copper, black cerakote, laser etched', 172],
  ['Brass', { body: coat('#54585e'), top: coat('#1e1e20'), metal: anod('#dcc988') }, 'Brass, black cerakote, laser etched', 261],
  ['Aluminium', { body: coat('#54585e'), top: coat('#1e1e20'), metal: anod('#d8dbd6') }, 'Aluminium, black cerakote, laser etched', 132],
] });

// --- RAMA WORKS: Norse -----------------------------------------------------
// Four runes side by side, in wide round strokes.
found('rama-norse', 'body rune', {}, metal((u, v) => {
  if (abs(u) > 0.6 || abs(v) > 0.46) return;
  sunk(min(line(u, v, -0.4, 0.37, -0.4, -0.37, 0.028), line(u, v, -0.52, 0.16, -0.285, -0.045, 0.026), line(u, v, -0.52, 0.05, -0.285, -0.155, 0.026), path(u, v, [-0.205, 0.365, -0.205, -0.1, 0.02, 0.085, 0.02, -0.38], 0.028),
    line(u, v, 0.13, 0.365, 0.13, -0.38, 0.028), line(u, v, 0.355, 0.365, 0.355, -0.375, 0.028), path(u, v, [0.212, -0.38, 0.225, -0.3, 0.275, -0.22, 0.355, -0.182, 0.437, -0.22, 0.487, -0.3, 0.5, -0.375], 0.029)), 1, 0.015);
}), { list: [
  ['Brass', { body: shiny('#bfb17e'), rune: '#2c3c49' }, 'Brass, enamel', 622],
  ['Aluminium', { body: anod('#30414a'), rune: '#e0d8c8' }, 'Anodised aluminium, enamel', 353],
] });
