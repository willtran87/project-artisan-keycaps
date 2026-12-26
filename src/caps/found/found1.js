// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, dist, clamp, lerp, smax, smin, ring, cap } from '../../render/sdf.js';
import { metal, sunk, raised, flat, above, arc, path, soft, edge, less, spun, star, disc, line, poly, rect, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sqrt, PI } = Math;


// --- Aiglatson Studio: KKB Emoji ------------------------------------------------
// A black key with a raised round face in yellow enamel: pixel sunglasses, a wide mouth, and a white tongue with a dollar sign.

const GRIN = [-0.24, -0.005, -0.1, -0.038, 0, -0.045, 0.1, -0.038, 0.24, -0.005, 0.285, -0.07, 0.25, -0.19, 0.13, -0.29, 0.13, -0.5, -0.13, -0.5, -0.13, -0.29, -0.25, -0.19, -0.285, -0.07];
found('aiglatson-kkb-emoji', 'body yellow white', {}, metal((u, v) => {
  if (above() > 0.2 || above() < -0.1) return;
  const y = v - 0.09, face = disc(u, y, 0.465), chin = disc(u, v + 0.315, 0.165), a = abs(u);
  raised(smin(face, chin, 0.05), 0, 0.07, 0.03);
  sunk(edge(min(disc(u, y, 0.44), disc(u, v + 0.315, 0.138)), 0.013), 1, -0.035);
  const bridge = poly(a, v, [0, 0.18, 0.025, 0.18, 0.12, 0.05, 0, 0.05]), temple = poly(a, v, [0.31, 0.05, 0.36, 0.18, 0.45, 0.18, 0.45, 0.05]);
  sunk(max(disc(u, y, 0.37), min(0.24 - v, less(min(v - 0.065, bridge, temple), poly(u, v, GRIN)))), 1, -0.035);
  sunk(less(min(rect(u, v + 0.18, 0.1, 0.1), rect(u, v + 0.24, 0.1, 0.16, 0.099)), path(u, v, [0.05, -0.18, 0.02, -0.155, -0.04, -0.165, -0.05, -0.2, 0.04, -0.255, 0.05, -0.29, 0.01, -0.315, -0.055, -0.295], 0.02)), 2, -0.035);
  sunk(min(poly(u, v, [-0.29, 0.2, -0.2, 0.2, -0.22, 0.16, -0.25, 0.13, -0.29, 0.12]), poly(u, v, [0.11, 0.2, 0.2, 0.2, 0.18, 0.16, 0.15, 0.13, 0.11, 0.12])), 2, -0.05);
}), { list: [['Black and yellow', { body: anod('#2e3134'), yellow: '#dfe650', white: '#dcdedb' }, 'Metal, enamel']] });

// --- Akko: 8th Anniversary Titanium ---------------------------------------------
// Golden titanium with Akko's cat in full color: a round white face with starry eyes under headphones, a jacket, short legs and a curled tail.
const STAR4 = star(4, 0.08, 0.026);
found('akko-8th-anniversary-titanium', 'body white brown blue tan', {}, metal((u, v) => {
  if (dist() > 0.03) return;
  const put = (d, m, r = 0.02) => { flat(d - r, 2); flat(d, m); };
  flat(arc(u, v, 0.02, 0.25, 0.425, 5, 175, 0.022), 2);
  put(path(u, v, [0.28, -0.42, 0.31, -0.28, 0.36, -0.19, 0.42, -0.19, 0.455, -0.25, 0.43, -0.32, 0.39, -0.29], 0.022), 1, 0.018);
  put(poly(u, v, [-0.22, -0.13, 0.23, -0.13, 0.25, -0.5, 0.235, -0.72, 0.11, -0.72, 0.06, -0.64, -0.06, -0.64, -0.08, -0.71, -0.2, -0.71, -0.25, -0.5]), 4);
  flat(poly(u, v, [-0.25, -0.35, -0.13, -0.36, -0.05, -0.31, 0.02, -0.31, 0.12, -0.36, 0.25, -0.35, 0.245, -0.53, 0, -0.56, -0.245, -0.53]), 1);
  flat(poly(u, v, [-0.25, -0.54, 0, -0.57, 0.25, -0.54, 0.245, -0.6, 0, -0.63, -0.245, -0.6]), 3);
  flat(min(poly(u, v, [-0.24, -0.18, -0.17, -0.25, -0.06, -0.2, -0.05, -0.13, -0.2, -0.13]), poly(u, v, [0.01, -0.23, 0.09, -0.26, 0.22, -0.13, 0.02, -0.13])), 3);
  flat(min(poly(u, v, [-0.13, -0.13, 0.03, -0.13, -0.01, -0.22, -0.01, -0.31, -0.07, -0.42, -0.12, -0.33, -0.06, -0.24]), path(u, v, [-0.07, -0.4, -0.08, -0.56], 0.016)), 2);
  flat(min(poly(u, v, [-0.45, 0.63, -0.23, 0.6, -0.33, 0.42, -0.4, 0.36]), poly(u, v, [0.4, 0.69, 0.22, 0.63, 0.33, 0.45, 0.42, 0.4])), 2);
  flat(min(poly(u, v, [-0.4, 0.6, -0.28, 0.585, -0.35, 0.5]), poly(u, v, [0.36, 0.665, 0.25, 0.63, 0.32, 0.56])), 1);
  put(max(disc(u - 0.02, v - 0.25, 0.4, 0.375), poly(u, v, [-0.45, 0.8, 0.5, 0.8, 0.46, 0.05, 0.2, -0.1, -0.24, -0.1, -0.42, 0.05])), 1);
  flat(path(u, v, [-0.34, 0.42, -0.2, 0.52, 0, 0.55, 0.18, 0.51, 0.31, 0.4, 0.375, 0.24, 0.35, 0.09, 0.26, -0.02], 0.013), 2);
  flat(path(u, v, [-0.27, -0.055, -0.2, -0.115, -0.14, -0.075, -0.02, -0.075, 0.05, -0.115, 0.12, -0.055, 0.27, -0.04], 0.016), 2);
  const [p, q] = spun(u, v, 18, 0.15, 0.205);
  flat(min(disc(u + 0.275, v - 0.15, 0.118, 0.128), disc(p, q, 0.15, 0.13), poly(u, v, [0.2, 0.32, 0.3, 0.31, 0.27, 0.2]), rect(u + 0.09, v - 0.075, 0.035, 0.016)), 2);
  flat(min(poly(u + 0.275, v - 0.135, STAR4), poly(u - 0.145, v - 0.2, STAR4)), 1);
  const [e, f] = spun(u, v, 10, 0.455, 0.23);
  put(min(disc(u + 0.435, v - 0.15, 0.03, 0.125), disc(e, f, 0.05, 0.14)), 3);
  flat(min(rect(u + 0.455, v - 0.15, 0.012, 0.1), rect(e - 0.012, f, 0.018, 0.13)), 2);
}), { list: [['Gold', { body: anod('#e2ab38'), white: '#ccd6d3', brown: '#58302b', blue: '#474a9c', tan: '#a8691f' }, 'Titanium alloy, anodised']] });

// --- Atelier Lin: Twister Pack --------------------------------------------------
// Four keys without any drawing: each square foot turns into another shape on its way up, an X, a square on its corner, a ring or a triangle.
const twister = (side, k = 0.14, more) => (x, y, z) => {
  const t = clamp(z / 1.08);
  begin();
  add(smax(smax(side(x, y - 0.03 * t, t, z), z - 1.08 + 0.03 * y, k), -z, 0.04), 0);
  if (more && z > 0.6) more(x, y - 0.03, z);
  return dist();
};
/** The point on a square foot that turns by `a` degrees and shrinks to `s` on its way up in straight lines: [u, v, size]. */
const turned = (x, y, t, a, s) => { const c = 1 - t + t * s * cos((a * PI) / 180), e = t * s * sin((a * PI) / 180), q = c * c + e * e; return [(x * c + y * e) / q, (y * c - x * e) / q, sqrt(q)]; };
found('atelier-lin-twister-pack', 'body', {}, twister((x, y, t) => 0.82 * lerp(rect(x, y, 1, 1, 0.08), smin(line(abs(x + y), x - y, 0, 0, 1.26, 0, 0.255 * 1.41) / 1.41, line(abs(x - y), x + y, 0, 0, 1.26, 0, 0.255 * 1.41) / 1.41, 0.25), t), 0.11), {
  shapes: {
    square: { map: twister((x, y, t) => { const [p, q, s] = turned(x, y, t, 45, 0.62); return 0.86 * s * rect(p, q, 1, 1, 0.08 + 0.17 * t); }, 0.13), of: (n) => n.endsWith('square') },
    circle: { map: twister((x, y, t) => { const [p, q, s] = turned(x, y, t, 45, 1); return 0.84 * s * lerp(rect(p, q, 1, 1, 0.08), hypot(p, q) - 0.72 / s, t); }, 0.1, (x, y, z) => {
      const r = hypot(x, y);
      melt(hypot(r - 0.67, z - 0.98) - 0.165, 0.1, 0);
      if (z > 0.8) carve(smax(r - 0.36 - (z - 0.93) * 1.2, 0.93 - z, 0.08), 0.12);
    }), of: (n) => n.endsWith('ring') },
    triangle: { map: twister((x, y, t) => {
      const a = abs(x);
      return smax(smax(0.86 * smax(-y - 1 + 0.58 * t, y - 1 + 0.2 * t, 0.06), 0.95 * (a - 1 + 0.27 * t), 0.08), 0.73 * (0.863 * a + 0.504 * y - 1.33 + 0.92 * t), 0.1);
    }, 0.1), of: (n) => n.endsWith('triangle') },
  },
  list: [
    ['Red X', { body: '#dc1613' }, '6063 aluminium with a glossy piano coat'], ['Green square', { body: '#7aae52' }, '6063 aluminium with a glossy piano coat'],
    ['Yellow ring', { body: '#e2a51f' }, '6063 aluminium with a glossy piano coat'], ['Blue triangle', { body: '#5b7c86' }, '6063 aluminium with a glossy piano coat'],
    ['Grey X', { body: anod('#7d7c7e') }, '6063 aluminium, anodised'], ['Grey square', { body: anod('#7d7c7e') }, '6063 aluminium, anodised'],
    ['Grey ring', { body: anod('#7d7c7e') }, '6063 aluminium, anodised'], ['Grey triangle', { body: anod('#7d7c7e') }, '6063 aluminium, anodised'],
  ],
});

// --- BeeDog Studio: Gameboy Titanium --------------------------------------------
// The front of the old handheld console milled out of titanium: screen, cross, two round and two long buttons, speaker slits that run over the sloped corner,
// and its toothed volume wheel in a slot on the left side. Two grooves run along the front; the lettering above them is left out.
found('beedog-gameboy-titanium', 'body screen bezel cross button', { bezel: 'body', cross: 'body', button: 'body', screen: 'body' }, metal((u, v, x0, y0, z) => {
  const R = above();
  if (R > 0.15) return;
  carve(-(0.88 * R + 0.38 * (u - 0.49) - 0.3 * (v + 0.44)), 0.07);
  sunk(less(max(rect(u - 0.015, v - 0.42, 0.535, 0.3, 0.06), 0.72 * (u - v) - 0.44), rect(u - 0.015, v - 0.415, 0.44, 0.24, 0.02)), 2, 0.05);
  sunk(rect(u - 0.015, v - 0.415, 0.415, 0.215, 0.02), 1, 0.012);
  const x = u + 0.34, y = v + 0.18;
  sunk(edge(disc(x, y, 0.185), 0.016), 2, 0.04);
  sunk(disc(x, y, 0.175), 0, 0.045);
  raised(max(disc(x, y, 0.175), min(rect(x, y, 0.06, 0.18, 0.01), rect(x, y, 0.18, 0.06, 0.01))), 3, 0.025, 0.01);
  sunk(edge(line(u, v, 0.38, -0.09, 0.215, -0.265, 0.12), 0.014), 2, 0.04);
  raised(min(disc(u - 0.38, v + 0.09, 0.085), disc(u - 0.215, v + 0.265, 0.085)), 4, 0.03, 0.03);
  sunk(min(line(u, v, -0.2, -0.52, -0.08, -0.42, 0.05), line(u, v, 0.02, -0.52, 0.13, -0.42, 0.05)), 2, 0.02);
  sunk(line(u, v, -0.28, -0.655, 0, -0.65, 0.028), 0, 0.04);
  for (let i = 0; i < 5; i++) carve(max(line(u, v, 0.47 - 0.07 * i, -0.18 - 0.098 * i, 0.64 - 0.07 * i, -0.32 - 0.098 * i, 0.026), -dist() - 0.05, 0.86 - z), 0.012, 2);
}, { sides: (x, y, z) => {
  if (x < -0.5 && dist() < 0.3) {
    const a = atan2(y - 0.02, x + 0.45);
    carve(max(abs(y - 0.02) - 0.36, abs(z - 0.63) - 0.12, x + 0.68), 0.02, 2);
    add(max(hypot(x + 0.45, y - 0.02) - 0.38 - 0.025 * clamp(3 * cos(a * 20), -1, 1), abs(z - 0.6) - 0.06) * 0.8, 0);
  }
  if (y < -0.6 && z < 0.65) carve(max(min(abs(z - 0.5), abs(z - 0.38)) - 0.026, abs(x) - 0.76, -dist() - 0.035), 0.012, 2);
} }), { list: [
  ['Teal screen', { body: shiny('#c2b7b0'), screen: shiny('#4fc6b6'), button: shiny('#d2785a'), bezel: shiny('#8d8480') }, 'Titanium'],
  ['Green screen', { body: anod('#b2b3b6'), screen: '#79ad58', bezel: '#626a6b', cross: '#343236', button: '#c8407a' }, 'Titanium'],
  ['Plain titanium', { body: anod('#b2b3b6') }, 'Titanium'],
] });

// --- Capsmiths: Plated Steel ----------------------------------------------------
// The bare Escape key, crisp at the edges and polished like a mirror. Nothing is drawn on it.
found('capsmiths-plated-steel', 'body', {}, metal(() => {}, { edge: 0.035, dish: 0.075, corner: 0.09 }), { list: [
  ['Gold', { body: shiny('#e0a83c') }, 'Stainless steel, gold-plated'], ['Rose Gold', { body: shiny('#e3ab8d') }, 'Stainless steel, rose gold-plated'],
] });

// --- esc lab: Series 00 -----------------------------------------------------------
// The Escape key as a plain block with sharp edges and a flat top. Its only mark is a small "esc", cut into the left side near the back.
found('esc-lab-series-00', 'body mark', { mark: 'body' }, metal(() => {}, { edge: 0.012, dish: 0.006, corner: 0.03, wx: 0.66, wy: 0.76, sides: (x, y, z) => {
  if (x > -0.55 || z < 0.7 || dist() > 0.1) return;
  const s = -y, v = z - 0.89;
  carve(max(min(arc(s, v, -0.52, 0, 0.082, 0, 310, 0.021), line(s, v, -0.6, 0, -0.44, 0, 0.018), path(s, v, [-0.265, 0.06, -0.31, 0.08, -0.36, 0.055, -0.345, 0.012, -0.28, -0.01, -0.265, -0.055, -0.31, -0.08, -0.365, -0.06], 0.021), arc(s, v, -0.12, 0, 0.082, 50, 310, 0.021)), -dist() - 0.03), 0.01, 1);
} }), { list: [
  ['Hand Polished Brass', { body: shiny('#c99a4c'), mark: shiny('#84602a') }, 'Brass, polished by hand', 664], ['Hand Polished Stainless Steel', { body: shiny('#b3b4b7'), mark: shiny('#6c6d72') }, 'Stainless steel, polished by hand', 832],
  ['Sandblast Brass', { body: anod('#cf9b3e'), mark: anod('#8a6325') }, 'Brass, sandblasted', 471], ['Sandblast Silver Aluminum', { body: anod('#c0c3c8'), mark: anod('#73767c') }, 'Aluminium, sandblasted', 350],
  ['Sandblast Black Aluminum', { body: anod('#2b2b2e'), mark: anod('#161618') }, 'Aluminium, sandblasted and black', 568],
] });

// --- Cerakey: Premium Lacquer ------------------------------------------------------
// The Escape key of a whole set in ceramic under polished lacquer, with its name inlaid. Every colorway has its own pattern: sparks, dust of mother-of-pearl,
// marbling, and on two of them something on the top alone, the vane of a peacock's feather and dark streaks like deep water.
const spark = (x, y, z, s) => {
  const i = floor(x / s), j = floor(y / s), k = floor(z / s), h = abs(sin(i * 12.9 + j * 78.2 + k * 37.7) * 437.58) % 1, g = (h * 91.7) % 1, f = (h * 517.3) % 1;
  return h < 0.32 ? 1 : hypot(x - (i + 0.3 + 0.4 * f) * s, y - (j + 0.3 + 0.4 * g) * s, z - (k + 0.5) * s) - s * (0.1 + 0.27 * g);
};
const lacquer = (sparks) => metal((u, v, x, y, z) => {
  if (dist() > 0.05) return;
  const top = rect(u, v, 0.6, 0.745, 0.1);
  flat(top, 2);
  const [n, s] = spun(u, v, 38, -0.06, 0.1), bend = n + 0.12 - 0.35 * s * s, a = abs(bend), q = s + 1.15 * a - 0.35 * a * a;
  if (!sparks) flat(max(abs(q - 0.13 * round(q / 0.13)) - 0.036, 0.014 - a, a - 0.62 - 0.2 * s, top + 0.02), 3);
  if (!sparks) flat(min(poly(u, v, [-0.35, 0.6, 0, 0.62, 0.3, 0.55, 0.05, 0.52, -0.2, 0.55]), poly(u, v, [0.2, 0.36, 0.45, 0.33, 0.62, 0.4, 0.62, 0.3, 0.4, 0.25]), poly(u, v, [-0.45, 0.28, -0.1, 0.31, 0.1, 0.26, -0.15, 0.23]),
    poly(u, v, [-0.6, -0.28, -0.35, -0.3, 0, -0.38, 0.35, -0.36, 0.62, -0.42, 0.62, -0.48, 0.2, -0.46, -0.2, -0.44]), poly(u, v, [-0.6, -0.55, -0.4, -0.58, -0.1, -0.68, -0.6, -0.68])), 4);
  if (sparks) paint(spark(x, y, z, 0.24), 3);
  sunk(min(path(u, v, [-0.2, 0.145, -0.4, 0.145, -0.4, -0.19, -0.2, -0.19], 0.035), line(u, v, -0.4, -0.02, -0.21, -0.02, 0.033),
    path(u, v, [0.07, 0.005, 0.02, 0.04, -0.05, 0.03, -0.07, -0.02, 0.05, -0.085, 0.07, -0.14, 0.02, -0.19, -0.07, -0.16], 0.033), arc(u, v, 0.255, -0.075, 0.105, 45, 315, 0.034)), 1, 0.008);
}, { edge: 0.075, corner: 0.15, dish: 0.06, sides: (x, y, z) => { if (sparks && z < 1 && dist() < 0.05 && max(abs(x) - 0.6, abs(y - 0.05) - 0.745) > 0) paint(spark(x, y, z, 0.24), 3); } });
found('cerakey-premium-lacquer', 'body legend face vane streak', { face: 'body', vane: 'face', streak: 'face', legend: 'body' }, lacquer(false), { shapes: { sparks: { map: lacquer(true), of: (n) => n === 'Flame' || n === 'Fireflies' } }, list: [
  ['Peacock', { body: '#1f1f23', legend: '#dcb978', vane: { c: ['#2a7fc4', '#3aa7d4'], mix: 'fade', axis: 'y' } }, 'Ceramic under lacquer, copper inlay'],
  ['Deep Sea', { body: '#1b2f5c', legend: '#dcb978', face: '#2a62ae', streak: '#16233f' }, 'Ceramic under lacquer, copper inlay'],
  ['Afterglow', { body: { c: ['#3a1d1a', '#8f2a1c', '#4b2a24', '#b8432a'], mix: 'marble', scale: 1.1 }, legend: '#e8cf9a' }, 'Ceramic under lacquer, copper inlay'],
  ['Blue Tears', { body: { c: ['#79c6d6', '#4fafd6', '#2f86c8'], mix: 'fade', axis: 'y', flake: '#aee0ea', density: 0.28 }, legend: '#eef2f2' }, 'Ceramic under lacquer, mother-of-pearl inlay'],
  ['Galaxy', { body: { c: '#2a2623', flake: '#b4c4b8', density: 0.32 }, legend: '#c8a468' }, 'Ceramic under lacquer, copper inlay'],
  ['Flame', { body: '#231d1b', vane: { c: ['#a02a16', '#d8571f', '#e39a3c'], mix: 'marble', scale: 1.6 }, legend: '#e6c985' }, 'Ceramic under lacquer, copper inlay'],
  ['Fireflies', { body: '#1d1e23', vane: '#63cf3e', legend: '#cfdfe2' }, 'Ceramic under lacquer, mother-of-pearl inlay'],
] });

// --- Geonworks: Aluminum Keycaps ----------------------------------------------------
// Four drawings, each on a black and on a white key: the outline of an eggplant, a sitting frog with a crown, a small triangle in the corner, and the maker's own sign.
const FROG = (u, v) => {
  const a = abs(u - 0.01);
  if (max(a - 0.6, abs(v) - 0.6) > 0) return 0.05;
  const all = min(rect(a, v - 0.31, 0.145, 0.09, 0.02), line(a, v, 0.115, 0.35, 0.115, 0.44, 0.032), line(a, v, 0, 0.35, 0, 0.44, 0.032), disc(a - 0.175, v - 0.115, 0.145), rect(a, v + 0.07, 0.315, 0.14, 0.05),
    poly(a, v, [0, -0.1, 0.32, -0.14, 0.375, -0.22, 0.385, -0.3, 0.47, -0.35, 0.51, -0.44, 0.49, -0.49, 0.09, -0.49, 0.09, -0.425, 0, -0.425]));
  const holes = min(edge(disc(a - 0.175, v - 0.115, 0.066), 0.022), rect(a, v - 0.3, 0.085, 0.024), rect(a, v - 0.175, 0.035, 0.025), poly(a, v, [0, 0.06, 0.03, 0.04, 0.1, -0.045, 0.255, -0.045, 0.255, -0.1, 0, -0.1]),
    max(disc(a, v + 0.1, 0.24, 0.145), v + 0.175), poly(a, v, [0.28, -0.2, 0.315, -0.23, 0.33, -0.365, 0.41, -0.4, 0.4, -0.42, 0.27, -0.42]), poly(a, v, [0.26, -0.23, 0.15, -0.3, 0.15, -0.42, 0.2, -0.42, 0.2, -0.3, 0.27, -0.27]), rect(a, v + 0.335, 0.085, 0.024));
  return less(all, holes);
};
found('geonworks-aluminum-keycaps', 'body mark leaf', { leaf: 'mark' }, metal((u, v) => {
  sunk(path(u, v, [0.15, 0.26, 0.07, 0.15, -0.03, 0.06, -0.2, 0, -0.33, -0.07, -0.4, -0.2, -0.39, -0.36, -0.3, -0.46, -0.15, -0.49, 0, -0.42, 0.15, -0.28, 0.28, -0.1, 0.36, 0.06, 0.39, 0.15], 0.027), 1, 0.02);
  sunk(path(u, v, [0.36, 0.48, 0.4, 0.36, 0.42, 0.26, 0.39, 0.22, 0.33, 0.27, 0.29, 0.23, 0.26, 0.3, 0.19, 0.33, 0.23, 0.38, 0.3, 0.39], 0.024, true), 2, 0.02);
}), {
  shapes: {
    frog: { map: metal((u, v) => { sunk(FROG(u, v), 1, 0.02); }), of: (n) => n.endsWith('frog') },
    triangle: { map: metal((u, v) => { sunk(soft(u, v, [-0.44, 0.6, -0.15, 0.6, -0.44, 0.29], 0.055), 1); }), of: (n) => n.endsWith('triangle') },
  },
  list: [
    ['Black eggplant', { body: anod('#3b3d3f'), mark: '#c5376c', leaf: '#3fc23a' }, 'Aluminium, enamel'], ['White eggplant', { body: coat('#edeeeb'), mark: '#a83a6c', leaf: '#3fc23a' }, 'Aluminium, enamel'],
    ['Black frog', { body: anod('#3b3d3f'), mark: '#f0eeea' }, 'Aluminium, enamel'], ['White frog', { body: coat('#edeeeb'), mark: '#46cc48' }, 'Aluminium, enamel'],
    ['Black triangle', { body: anod('#3b3d3f'), mark: '#f0eeea' }, 'Aluminium, enamel'], ['White triangle', { body: coat('#edeeeb'), mark: '#26262b' }, 'Aluminium, enamel'],
  ],
});

// --- Monokei: bisoromi Keicap -----------------------------------------------------------
// Kei looks over the front edge of a white key: a cap of black hair with a scalloped fringe, two eyes that look to the side, and a nose.
found('monokei-bisoromi-keicap', 'body ink', {}, metal((u, v) => {
  if (v > 0.1) return;
  const a = abs(u + 0.01), eye = (x) => min(disc(x, v + 0.55, 0.048, 0.05), path(x, v, [-0.155, -0.57, -0.1, -0.51, -0.03, -0.49, 0.06, -0.53], 0.022));
  sunk(poly(a, v, [0, -0.07, 0.17, -0.09, 0.3, -0.15, 0.4, -0.25, 0.45, -0.38, 0.485, -0.57, 0.45, -0.49, 0.42, -0.49, 0.42, -0.405, 0.37, -0.4, 0.31, -0.29, 0.26, -0.28, 0.2, -0.345, 0.14, -0.25, 0.06, -0.25, 0, -0.33]) - 0.006, 1, 0.045);
  sunk(min(eye(u + 0.17), eye(u - 0.25), poly(u, v, [-0.018, -0.55, -0.002, -0.55, 0.026, -0.68, -0.046, -0.68])), 1, 0.03);
}), { list: [['White', { body: coat('#efeeec'), ink: '#26262b' }, 'Aluminium with a white e-coat, enamel']] });

// --- Monokei: dogethink Kei Cap --------------------------------------------------------------
// The thinking dog in one thin line: small eyes under raised brows, a big nose, whiskers, and a hand with the finger under its chin.
found('monokei-dogethink-kei-cap', 'body line', {}, metal((u, v) => {
  if (dist() > 0.1 || max(abs(u) - 0.55, abs(v) - 0.66) > 0) return;
  const r = 0.019;
  let d = path(u, v, [-0.39, -0.27, -0.46, -0.17, -0.49, -0.06, -0.465, 0.06, -0.36, 0.29, -0.31, 0.355, -0.2, 0.42, -0.165, 0.5, -0.155, 0.56, -0.12, 0.585, -0.08, 0.56, -0.02, 0.47, 0.1, 0.455, 0.18, 0.425, 0.28, 0.49, 0.36, 0.545, 0.41, 0.5, 0.43, 0.4, 0.43, 0.24, 0.475, 0.1,
    0.485, -0.02, 0.46, -0.17, 0.38, -0.29, 0.2, -0.41, 0.05, -0.435, -0.07, -0.415], r);
  if (v < -0.15) d = min(d, path(u, v, [-0.38, -0.3, -0.385, -0.22, -0.345, -0.215, -0.31, -0.26, -0.27, -0.345, -0.08, -0.335, -0.05, -0.375, -0.08, -0.415, -0.17, -0.42, -0.155, -0.47, -0.185, -0.55, -0.23, -0.58, -0.33, -0.575, -0.41, -0.52, -0.43, -0.42], r, true));
  d = min(d, path(u, v, [-0.285, 0.315, -0.225, 0.33, -0.19, 0.28], 0.026), path(u, v, [-0.045, 0.245, 0.03, 0.265, 0.13, 0.21], 0.027), disc(u + 0.245, v - 0.22, 0.032, 0.045), disc(u + 0.005, v - 0.15, 0.032, 0.048),
    less(disc(u + 0.28, v - 0.05, 0.082, 0.066), min(disc(u + 0.325, v - 0.055, 0.024), disc(u + 0.255, v - 0.05, 0.024))), path(u, v, [-0.34, -0.085, -0.22, -0.11, -0.11, -0.165], 0.018));
  sunk(min(d, line(u, v, -0.09, -0.005, 0.06, -0.055, 0.014), line(u, v, -0.1, -0.055, 0.03, -0.155, 0.014), line(u, v, -0.465, 0.09, -0.4, 0.075, 0.014), line(u, v, 0.25, 0.37, 0.38, 0.245, 0.015), disc(u - 0.36, v - 0.385, 0.028, 0.048), line(u, v, -0.12, 0.445, -0.07, 0.46, 0.014)), 1, 0.02);
}), { list: [['White', { body: coat('#eeeef0'), line: '#26262b' }, 'Aluminium, enamel'], ['Black', { body: anod('#2f3034'), line: '#f0eeea' }, 'Aluminium, enamel']] });

// --- Monokei: SingaKBD Kei Caps ----------------------------------------------------------------
// Kei as a sleeping cat rolled up into a circle: two ears and closed eyes at the upper left, and the tail as an arch inside.
found('monokei-singakbd-kei-caps', 'body line', {}, metal((u, v) => {
  const r = 0.028;
  sunk(min(arc(u, v, -0.05, -0.08, 0.415, -214, 97, r), path(u, v, [-0.1, 0.335, -0.215, 0.395, -0.245, 0.37, -0.235, 0.31, -0.33, 0.25, -0.4, 0.268, -0.425, 0.245, -0.394, 0.155], r), arc(u, v, -0.035, -0.225, 0.24, -5, 190, r),
    path(u, v, [-0.44, 0.015, -0.395, 0.01, -0.37, -0.04, -0.345, -0.17, -0.25, -0.33, -0.272, -0.24], 0.026), path(u, v, [-0.185, 0.215, -0.145, 0.193, -0.1, 0.235], 0.024), path(u, v, [-0.295, 0.095, -0.255, 0.1, -0.243, 0.155], 0.024), disc(u + 0.165, v - 0.105, 0.036)), 1, 0.016);
}), { list: [['Pink', { body: anod('#e0b3ae'), line: '#f2edeb' }, 'Anodised aluminium, enamel'], ['e-White', { body: coat('#edecea'), line: '#c9806a' }, 'Aluminium with a white e-coat, enamel']] });
