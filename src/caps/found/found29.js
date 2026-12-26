// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, dist, clamp, smax, smooth, ball, egg, box, limb, ring, slab, cap } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { metal, longMetal, flat, above, path, edge, disc, line, poly, rect } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, PI } = Math;

// --- Cerakey: Dragon Novelty ---------------------------------------------
// Glazed ceramic keys. The small one has the character for dragon in brush strokes, the 2u one a whole dragon with whiskers, a mane and a scaly body.

const LONG = [-0.37, 0.51, -0.28, 0.55, -0.2, 0.62, -0.1, 0.63, -0.02, 0.58, 0, 0.48, -0.04, 0.32, 0.3, 0.33, 0.34, 0.39, 0.39, 0.33, 0.38, 0.2, 0.32, 0.15, 0.1, 0.17, 0.09, -0.04, 0.16, 0.01, 0.19, 0.08, 0.27, 0.05, 0.3, -0.01, 0.25, -0.08, 0.16, -0.15, 0.09, -0.22, 0.13, -0.28,
  0.28, -0.28, 0.36, -0.21, 0.43, -0.33, 0.38, -0.42, 0.1, -0.42, 0.02, -0.45, -0.03, -0.42, -0.06, -0.35, -0.11, -0.35, -0.13, -0.24, -0.04, -0.17, -0.04, 0.16, -0.09, 0.14, -0.15, -0.1, -0.18, -0.35, -0.24, -0.45, -0.34, -0.45, -0.43, -0.36, -0.45, -0.2, -0.4, -0.2, -0.36, -0.28,
  -0.3, -0.26, -0.25, -0.1, -0.2, 0.14, -0.33, 0.14, -0.41, 0.1, -0.43, 0.2, -0.38, 0.29, -0.18, 0.3, -0.16, 0.43, -0.22, 0.43, -0.27, 0.47, -0.37, 0.49], DOT = [-0.06, 0.67, -0.01, 0.67, 0.1, 0.54, 0.16, 0.55, 0.22, 0.61, 0.25, 0.52, 0.2, 0.4, 0.12, 0.35, 0.05, 0.38, 0.05, 0.5];
const WHISK = [-0.68, -0.33, -0.9, -0.36, -1.12, -0.31, -1.27, -0.18, -1.33, -0.02, -1.26, 0.06, -1.15, 0.04, -1.12, -0.06, -1.19, -0.12], WHISK2 = [-0.7, -0.45, -0.8, -0.58, -0.95, -0.65, -1.08, -0.63, -1.14, -0.53, -1.08, -0.46, -1, -0.5, -1.04, -0.58];
const FEELER = [-0.66, 0.45, -0.58, 0.39, -0.68, 0.35, -0.9, 0.35, -0.97, 0.27, -0.92, 0.17, -0.76, 0.06], FEELER2 = [-0.4, 0.38, -0.33, 0.31, -0.42, 0.27, -0.6, 0.25, -0.67, 0.18, -0.62, 0.06];
const SNOUT = [-0.87, 0.03, -0.8, 0.02, -0.7, 0.07, -0.6, 0.02, -0.48, 0, -0.5, -0.1, -0.55, -0.14, -0.5, -0.29, -0.6, -0.2, -0.66, -0.25, -0.74, -0.2, -0.84, -0.2, -0.82, -0.12, -0.88, -0.08], EYE = [-0.32, 0.02, -0.22, 0.07, -0.13, 0, -0.22, -0.04, -0.3, -0.01], LID = [-0.48, 0.13, -0.36, 0.12, -0.36, 0.03, -0.42, 0.05];
const HORNS = [-0.32, 0.1, -0.14, 0.22, -0.12, 0.34, -0.06, 0.26, -0.06, 0.45, 0, 0.5, 0.05, 0.4, 0, 0.28, 0.1, 0.36, 0.14, 0.34, 0.17, 0.46, 0.22, 0.4, 0.2, 0.28, 0.24, 0.25, 0.06, 0.17, -0.18, 0.12, -0.1, 0.18], MANE = [-0.18, 0.09, 0, 0.13, 0.2, 0.2, 0.2, 0.08, 0.17, -0.02, 0.19, -0.1, 0.33, -0.06, 0.2, -0.2, 0.2, -0.3, 0.13, -0.28, 0.08, -0.3, 0.02, -0.14, -0.18, -0.1, -0.02, -0.02, -0.14, 0.05];
const MANE2 = [0.28, 0.46, 0.32, 0.5, 0.44, 0.5, 0.36, 0.42, 0.44, 0.4, 0.36, 0.3, 0.37, 0.2, 0.44, 0.24, 0.38, 0.1, 0.32, -0.02, 0.23, -0.04, 0.32, 0.08, 0.26, 0.08, 0.32, 0.18, 0.27, 0.28, 0.31, 0.34], JAW = [-0.5, -0.15, -0.34, -0.19, -0.07, -0.12, -0.1, -0.17, -0.24, -0.27, -0.36, -0.37, -0.45, -0.4, -0.6, -0.32, -0.42, -0.31, -0.33, -0.25];
const CHIN = [0, -0.16, -0.02, -0.28, -0.2, -0.38, -0.24, -0.44, -0.06, -0.47, -0.02, -0.4, 0.13, -0.38, 0, -0.5, -0.02, -0.57, -0.16, -0.51, -0.3, -0.48, -0.36, -0.56, -0.42, -0.61, -0.56, -0.56, -0.58, -0.42, -0.5, -0.5, -0.45, -0.45, -0.36, -0.46, -0.26, -0.32, -0.1, -0.22], CLAW = [-0.34, -0.68, -0.3, -0.6, -0.2, -0.55, -0.14, -0.6, -0.06, -0.58, 0.02, -0.68];
const BELLY = [-0.02, -0.56, 0.16, -0.58, 0.18, -0.44, 0.34, -0.5, 0.35, -0.58, 0.3, -0.65, 0.44, -0.6, 0.4, -0.52, 0.56, -0.48, 0.66, -0.34, 0.69, -0.45, 0.62, -0.59, 0.47, -0.68, 0.2, -0.68], BACK = [0.32, -0.2, 0.36, -0.08, 0.4, -0.08, 0.44, 0.02, 0.5, 0, 0.54, 0.14, 0.6, 0.08, 0.64, 0.24, 0.7, 0.2, 0.8, 0.38, 0.86, 0.3, 0.97, 0.48, 1.02, 0.4, 1.16, 0.53, 1.18, 0.42, 1.34, 0.53, 1.37, 0.37, 1.1, 0.34, 0.85, 0.2, 0.7, 0.06, 0.55, -0.14, 0.45, -0.2];
const HAUNCH = [0.78, -0.2, 0.84, -0.12, 1, -0.07, 1.22, -0.05, 1.26, -0.12, 1.1, -0.22, 0.96, -0.33, 0.84, -0.33], TAIL = [1.06, 0, 1.24, 0.08, 1.42, 0.1, 1.42, -0.12, 1.34, -0.1, 1.26, 0], FOOT = [1.12, -0.24, 1.28, -0.16, 1.29, -0.4, 1.42, -0.42, 1.42, -0.55, 1.32, -0.52, 1.14, -0.68, 1.12, -0.6, 1.04, -0.6, 1.06, -0.5, 1, -0.48, 1.06, -0.36, 1.16, -0.38, 1.19, -0.26], KNEE = [0.72, -0.28, 0.85, -0.38, 0.72, -0.5];
const PLATES = [[0.3, -0.33], [0.5, -0.34], [0.64, -0.2], [0.76, -0.06], [0.91, 0.08], [1.09, 0.18], [1.28, 0.24]];
const dragon = (u, v) => {
  if (u < -0.46) return min(path(u, v, WHISK, 0.045), path(u, v, WHISK2, 0.036), path(u, v, FEELER, 0.032), path(u, v, FEELER2, 0.032), line(u, v, -1.1, -0.28, -1.08, -0.2, 0.03), max(poly(u, v, SNOUT), -line(u, v, -0.76, -0.05, -0.62, -0.04, 0.025)), poly(u, v, CHIN), poly(u, v, JAW), poly(u, v, LID));
  let d = min(poly(u, v, HORNS), poly(u, v, MANE), poly(u, v, MANE2), poly(u, v, JAW), poly(u, v, CHIN), poly(u, v, CLAW), poly(u, v, EYE), poly(u, v, LID), path(u, v, FEELER2, 0.032));
  if (u > -0.2) d = min(d, poly(u, v, BELLY), poly(u, v, BACK), poly(u, v, HAUNCH), poly(u, v, TAIL), poly(u, v, FOOT), poly(u, v, KNEE));
  for (const [a, b] of PLATES) d = min(d, max(disc(u - a, v - b, 0.105, 0.12), -disc(u - a + 0.075, v - b + 0.035, 0.1, 0.12)));
  return d;
};
const CERAMIC = { edge: 0.09, corner: 0.17 }, GLAZES = [['White/Indigo', '#eeeef3', '#2c49cf'], ['Canal Blue/White', '#1f9dad', '#e9f0f1'], ['White/Canal Blue', '#eeeef0', '#27aec4'], ['Indigo/White', '#16205a', '#eceef4'], ['Black/White', '#26262b', '#eceef0'], ['White/Black', '#eeeef0', '#26262b'],
  ['Water Blue/White', '#3aa0d6', '#eaf1f5'], ['White/Red', '#eeeef0', '#d42c2d'], ['Red/White', '#c92727', '#f3e8e8'], ['Pink/White', '#e09a9c', '#f7ecec'], ['Green/White', '#56995f', '#e8f0e9']];
found('cerakey-dragon-novelty', 'body ink', {}, metal((u, v) => flat(min(poly(u, v, LONG), poly(u, v, DOT)), 1), CERAMIC), {
  wide: longMetal((u, v) => flat(dragon(u, v), 1), CERAMIC),
  list: ['', ' Backspace 2u'].flatMap((size) => GLAZES.map(([name, body, ink]) => [name + size, { body, ink }, 'Glazed ceramic'])),
});

// --- Cerakey: Year of the Snake ------------------------------------------
// Keys after the Legend of the White Snake. The small one, for Escape, has the paper umbrella of the story seen from above; the 1.25u one a snake that swims through rings on the water.
const umbrella = (u, v) => {
  const r = hypot(u, v), a = atan2(v, u), s = PI / 6, w = r * sin(abs(a - s * round(a / s)));
  return max(r - 0.52, 0.025 - w * (r > 0.17 ? 1 : 9), 0.022 - abs(r - 0.165 - 0.02 * cos(5 * a)), 0.05 - r);
};
const HEAD = [0.17, 0.57, 0.2, 0.63, 0.32, 0.66, 0.46, 0.66, 0.57, 0.59, 0.67, 0.49, 0.72, 0.35, 0.68, 0.2, 0.6, 0.08, 0.47, 0, 0.36, -0.04, 0.23, -0.04, 0.23, 0, 0.38, 0.01, 0.5, 0.08, 0.58, 0.18, 0.61, 0.32, 0.57, 0.41, 0.48, 0.44, 0.33, 0.44, 0.24, 0.49, 0.18, 0.54];
const COILS = [0.42, -0.08, 0.41, -0.13, 0.25, -0.15, 0.1, -0.13, -0.03, -0.13, -0.11, -0.18, -0.13, -0.25, -0.08, -0.33, 0.04, -0.4, 0.13, -0.47, 0.16, -0.55, 0.12, -0.66, 0, -0.76, -0.14, -0.83, -0.28, -0.84, -0.42, -0.78, -0.54, -0.69, -0.62, -0.59, -0.67, -0.44, -0.63, -0.44, -0.57, -0.57, -0.48, -0.66, -0.36, -0.7, -0.2, -0.69, -0.07, -0.64, 0.01, -0.56, -0.02, -0.5, -0.14, -0.43, -0.24, -0.33, -0.28, -0.2, -0.24, -0.12, -0.14, -0.07, 0, -0.06, 0.2, -0.09];
const RING1 = [0.11, 0.24, 0.18, 0.21, 0.16, 0.14, 0.04, 0.13, -0.12, 0.17, -0.18, 0.26, -0.12, 0.33, 0.08, 0.36, 0.28, 0.32, 0.37, 0.23, 0.32, 0.11, 0.19, 0.06], RING2 = [0.32, -0.3, 0.2, -0.3, 0.18, -0.25, 0.28, -0.21, 0.42, -0.22, 0.53, -0.3, 0.55, -0.4, 0.45, -0.48, 0.31, -0.51], RING3 = [0.12, -0.37, 0.28, -0.41, 0.44, -0.38, 0.5, -0.32];
const snake = (u, v) => {
  const p = u / 0.92, q = (v - 0.06) / 0.88;
  return 0.88 * min(max(poly(p, q, HEAD), 0.035 - hypot(p - 0.35, q - 0.55)), poly(p, q, COILS), path(p, q, RING1, 0.026), path(p, q, RING2, 0.026), path(p, q, RING3, 0.024), path(p, q, [0.1, 0.6, 0.13, 0.55, 0.2, 0.56], 0.02), path(p, q, [-0.08, 0.43, -0.28, 0.36, -0.32, 0.24, -0.2, 0.12], 0.024),
    path(p, q, [0.6, -0.23, 0.72, -0.34, 0.74, -0.46, 0.66, -0.55, 0.38, -0.6], 0.027), path(p, q, [-0.38, 0.05, -0.44, 0.09, -0.5, 0.04, -0.54, -0.16, -0.7, -0.33, -0.75, -0.42, -0.72, -0.55], 0.032));
};
const SCROLLS = [['Pink', '#c4607c', '#f6e6ec'], ['Canal Blue', '#1c8ba6', '#e4f2f6'], ['White/Black', '#eceef3', '#2a2c36'], ['Black', '#26262b', '#e6eaf2'], ['White/Indigo', '#eceef5', '#3350cc'], ['Indigo', '#151c50', '#e8ebf5']];
found('cerakey-year-of-the-snake', 'body ink', {}, metal((u, v) => flat(umbrella(u, v - 0.02), 1), CERAMIC), {
  wide: longMetal((u, v) => flat(snake(u, v), 1), CERAMIC),
  list: ['', ' 1.25u'].flatMap((size) => SCROLLS.map(([name, body, ink]) => [name + size, { body, ink }, 'Glazed ceramic'])),
});

// --- Daitetsu Yatsui Lacquer Ware Studio: HHKB Wajima Lacquer Keycaps ------
// Blank HHKB key tops under many coats of lacquer. In the tame-nuri ones a clear brown coat lies over red, which shows at the edges, where it is thinnest.
const lacquer = (h) => ({ dish: 0.07, edge: 0.05, sides: (x, y, z) => {
  const t = clamp(z / 1.08), a = abs(x) - h + 0.36 * t, b = abs(y - 0.05 * t) - 1 + 0.21 * t;
  paint(min(max(-0.07 - a, -0.07 - b), max(-0.055 - above(), -0.07 - max(a, b))), 1);
} });
found('daitetsu-yatsui-lacquer-ware-hhkb-wajima-lacquer', 'body edge', {}, metal(() => {}, lacquer(1)), {
  wide: (h) => longMetal(() => {}, lacquer(h))(h),
  list: [['Tame-nuri Esc', { body: '#4c1a16', edge: '#8f3320' }, 'Wajima lacquer on PBT'], ['Tame-nuri Control 1.75u', { body: '#4c1a16', edge: '#8f3320' }, 'Wajima lacquer on PBT'],
    ['Black', { body: '#26262b', edge: '#3b3733' }, 'Wajima lacquer on PBT']],
});

// --- do_Og@n: HyPnoCaP ----------------------------------------------------
// An ordinary key painted by hand with a spiral in two colors, which starts in the middle of the top and runs on down all four sides to the foot.
const SILVER = { c: '#aeb6bf', metal: true, satin: true };
found('do-og-n-hypnocap', 'body spiral', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.09, 0.05), 0);
  if (dist() > 0.1) return dist();
  const v = y - 0.04, far = max(abs(x), abs(v)) + 0.73 * max(0, 1 - z), near = min(abs(x), abs(v)), p = 2 + smooth(0.6, 1.2, far), r = (far ** p + near ** p) ** (1 / p) / 0.25 - atan2(v, x) / (2 * PI);
  if (r - floor(r) < 0.5) paint(-1, 1);
  return dist();
}, { list: [['Red and white', { body: '#f0ede4', spiral: '#c0201f' }], ['Olive and silver', { body: '#474c3c', spiral: SILVER }], ['Navy and yellow', { body: '#1f2c52', spiral: '#e0c91c' }], ['Two blues', { body: '#1558c8', spiral: '#22d3f2' }], ['Black and cream', { body: '#2c2a24', spiral: '#f3efc4' }],
  ['Pink and slate blue', { body: '#eccfdc', spiral: '#474a7e' }], ['Red and gunmetal', { body: '#c2203a', spiral: { c: '#5d6e90', metal: true, satin: true } }], ['White and aqua', { body: '#eefaf8', spiral: '#6fdbe0' }], ['Black and hot pink', { body: '#26202a', spiral: '#f52aa8' }], ['Turquoise and graphite', { body: '#35c6cc', spiral: '#5a5558' }],
  ['Navy and cream', { body: '#25316e', spiral: '#ddd7bf' }], ['Blue and crimson', { body: '#3e4592', spiral: '#a32c4e' }], ['Lime and purple', { body: '#9fd32c', spiral: '#54306e' }], ['Black and silver', { body: '#26262b', spiral: SILVER }], ['Yellow and purple', { body: '#ddc61e', spiral: '#56356f' }], ['Black and dark green', { body: '#262a2b', spiral: '#33504b' }]] });

// --- DOOMCAPS: Blank Escape -----------------------------------------------
// The blank Escape key that all of the maker's colors were cast as: a plain shell of swirled resin with metal powder dusted over the top, and a small bat low on the front.
const BAT = [0, 0.03, 0.05, 0.025, 0.09, 0.06, 0.2, 0.05, 0.31, 0.1, 0.27, -0.02, 0.18, 0, 0.1, -0.045, 0, -0.06];
const dust = (c) => ({ c, metal: true, satin: true }), swirl = (...c) => ({ c, mix: 'marble', scale: 1.3 });
found('doomcaps-cannibal', 'body top dust dust2', { top: 'body', dust: 'top', dust2: 'dust' }, metal((u, v) => {
  flat(rect(u, v, 0.63, 0.78, 0.1), 1);
  if (above() < -0.06 || above() > 0.06) return;
  // Grains that lie closest together in a few spots and thin out from there.
  const grain = (n, du, dv) => noise(u * 17 + du, v * 17 + dv, 0.5, n) + 0.85 * noise(u * 3 + dv, v * 3 + du, 0.5, n + 3) - 0.25 * hypot(u, v);
  if (abs(u) < 0.6 && abs(v) < 0.75) { if (grain(5, 7, 3) > 0.93) flat(-1, 2); if (grain(8, 21, 11) > 0.98) flat(-1, 3); }
}, { sides: (x, y, z) => { if (y < -0.8 && z < 0.4) add(smax(poly(abs(x), z - 0.17, BAT), dist() - 0.03, 0.01), 0); } }), { list: [
  ['Purple and gold', { body: '#43309a', top: '#5a48ae', dust: dust('#d9a63c'), dust2: '#5a48ae' }],
  ['Gold and silver over brown', { body: swirl('#8a7048', '#6e5638', '#54402c'), top: dust('#c6b078'), dust: dust('#a9b4c2') }],
  ['Green and blue', { body: swirl('#6aa03c', '#5a9440', '#58a2c0'), top: swirl('#62a8ca', '#80b668') }],
  ['Sea green', { body: swirl('#62a88c', '#478a72'), top: swirl('#8abca6', '#74aa94') }],
  ['Copper over dark teal', { body: swirl('#5e2f1e', '#1f4c50'), top: dust('#a8623e'), dust: dust('#5e5e4e') }],
  ['Mint', { body: '#9ed6cd', top: '#b4e2dc' }],
  ['Dark violet', { body: '#2d2456', top: '#4c4672' }],
  ['Violet and blue', { body: swirl('#46306e', '#3f689e', '#74397a'), top: swirl('#8a80ae', '#9cb2ca', '#8c5c92') }],
  ['Olive and lilac', { body: swirl('#a9a83a', '#93922f', '#3a3a48'), top: '#a59aa8', dust: dust('#8389ba') }],
  ['Teal and white', { body: swirl('#2f8f88', '#52b0a6'), top: swirl('#e2e8e4', '#e2e8e4', '#84c2ba') }],
  ['Red and black', { body: swirl('#b02234', '#a81f2e', '#3a1a20') }],
  ['Plum', { body: '#551a3c', top: '#6c4a5e' }],
  ['Red and silver', { body: swirl('#a3201f', '#bc463e'), top: '#b2534b', dust: dust('#aaa29c') }],
  ['Lime and blue', { body: swirl('#a9c043', '#a9c043', '#33507f'), top: '#a2bc4c', dust: dust('#5d92d0') }],
  ['Dark teal and red', { body: swirl('#1f5c5a', '#1f5c5a', '#4e262a') }],
  ['Pink', { body: '#f59aae', top: '#f8a6b8', dust: '#c894bc', dust2: '#f8a6b8' }],
  ['Pale blue', { body: '#a6c4ec', top: swirl('#bcd4f4', '#dce7f5') }],
  ['Red with gold and silver', { body: '#b31c22', dust: dust('#d9a63c'), dust2: dust('#b4aac6') }],
  ['Navy', { body: '#19246e', top: '#434870' }],
  ['Orange and blue', { body: swirl('#d04c2e', '#d04c2e', '#5e2c2c'), dust: dust('#4f7cc2') }],
  ['White, sky blue and gold', { body: swirl('#e8efee', '#e8efee', '#92d8de'), dust: dust('#e0b84a'), dust2: '#92d8de' }],
  ['Yellow and white', { body: swirl('#e3dc4a', '#ece59a'), top: '#f0ecca' }],
  ['Red and sky blue', { body: swirl('#a02a24', '#c23a30'), dust: dust('#92b2ee') }],
] });

// --- Dodgy's Keycaps: Mister ----------------------------------------------
// A square head that looks straight up: one long brow along the back, a big block of a nose, two round eyes, and a combed moustache that spreads out below it.
const TASH = [-0.28, -0.34, 0.28, -0.34, 0.72, -0.76, 0.7, -0.82, -0.7, -0.82, -0.72, -0.76];
found('dodgys-mister', 'body', {}, (x, y, z) => {
  const ax = abs(x), v = y - 0.04;
  begin();
  add(cap(x, y, z, 0.87, 0.05, 0, 1.0), 0);
  if (dist() > 0.5) return dist() - 0.28;
  if (z > 0.7) {
    melt(box(x, v - 0.7, z - 1.02, 0.85, 0.155, 0.13, 0.05), 0.03, 0);
    melt(box(x, v - 0.1, z - 1.03 - 0.03 * v, 0.29 - 0.03 * v, 0.47, 0.24, 0.05), 0.03, 0);
    add(slab(poly(x, v, TASH), z, 0.9, 1.12 + 0.1 * (v + 0.55), 0.05), 0);
    for (const t of [0, 0.36, 0.72]) carve(limb(ax, v, z, 0.3 * t, -0.36, 1.16, 0.74 * t, -0.84, 1.09, 0.026), 0.02);
    carve(ring(ax - 0.53, v - 0.3, z - 1.0, 0.14, 0.05), 0.02);
    carve(ball(ax - 0.53, v - 0.3, z - 1.03, 0.055), 0.01);
  }
  return dist();
}, { list: [['Green, yellow and blue', { body: { c: ['#1f5f96', '#2c9c78', '#3cab80', '#4bb58a', '#a4d048'], mix: 'marble', clear: 0.6 } }], ['Orange', { body: { c: ['#ff7a1c', '#ff9a2a'], mix: 'marble', clear: 0.5 } }], ['Red and white marble', { body: { c: ['#f3e9e9', '#f3e9e9', '#d8344e'], mix: 'marble', scale: 1.5 } }], ['Aqua', { body: { c: '#3aa6c4', clear: 0.6 } }],
  ['Dark teal', { body: { c: '#27616e', clear: 0.6 } }], ['Green', { body: { c: ['#1c8a62', '#2fb47c'], mix: 'marble', clear: 0.6 } }], ['Purple', { body: { c: '#5e2290', clear: 0.55 } }], ['Clear', { body: { c: '#d6e6e2', clear: 0.75 } }], ['Neon yellow', { body: { c: '#e4ee3a', clear: 0.5 } }], ['Ice blue', { body: { c: '#72bdea', clear: 0.6 } }],
  ['Smoke and green', { body: { c: ['#5f5a5a', '#5f5a5a', '#2fa670'], mix: 'marble', clear: 0.55 } }], ['Amber', { body: { c: ['#c46a48', '#e6a45c'], mix: 'marble', clear: 0.6 } }], ['Apple green', { body: { c: '#84c63c', clear: 0.3 } }], ['Smoke and yellow', { body: { c: ['#45454c', '#45454c', '#b0921f'], mix: 'marble', clear: 0.5 } }]] });

// --- Dark Atelier: Leshy --------------------------------------------------
// A forest spirit that grins up from the key: a huge nose between two ringed eyes, and below it a mouth from side to side, with a lower lip like a ledge and two rows of crooked teeth.
const BIG = [[-0.69, -0.47, 0.14, 0.12], [-0.38, -0.6, 0.19, 0.16], [0.01, -0.67, 0.2, 0.17], [0.42, -0.59, 0.22, 0.17], [0.74, -0.42, 0.12, 0.16]], SMALL = [[-0.55, -0.27, 0.12], [-0.17, -0.42, 0.13], [0.2, -0.42, 0.12], [0.6, -0.26, 0.11]];
found('dark-atelier-leshy', 'body teeth iris pupil wart dot mouth blood', { mouth: 'body', wart: 'body', dot: 'body', pupil: 'body', blood: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.12, 0, 1.0), 0);
  const off = z > 0.95 ? 0.4 : 0.2;
  if (dist() > off + 0.16) return dist() - off;
  if (z > 0.3) {
    const smile = -0.36 + 0.5 * x * x;
    if (y < 0) melt(egg(x, y + 0.62, z - 0.7, 0.88, 0.36, 0.4), 0.15, 0);
    if (y < 0.15 && z > 0.8) melt(smax(hypot((ax ** 2.5 + abs(y) ** 2.5) ** 0.4 - 0.92, z - 1.06 - 0.04 * ax + 0.1 * smooth(-0.35, 0.1, y)) - 0.125 + 0.07 * smooth(-0.4, 0.05, y), y - 0.06, 0.05), 0.08, 0);
    if (z > 0.75) {
      carve(slab(max(disc(x, y + 0.2, 0.8, 0.62), (y - smile - 0.14) * 0.9), z, 0.86, 1.6, 0.06), 0.05, 6);
      // The face hangs over the mouth with a sharp upper lip.
      add(slab(smax((smile - y) * 0.85, max(ax - 0.88, y - 0.86), 0.1), z, 0.9, 1.16 - 0.1 * y * y, 0.14), 0);
      if (ax < 0.8) melt(limb(x, y, z, 0, 0.7, 1.0, 0, 0.12, 1.1, 0.24, 0.3), 0.2, 0);
      if (ax < 0.7) { melt(egg(x, y + 0.08, z - 1.2, 0.25, 0.2, 0.2), 0.14, 0); melt(egg(ax - 0.26, y - 0.02, z - 1.14, 0.14, 0.17, 0.14), 0.1, 0); }
    }
    if (abs(dist()) < 0.012 && noise(x * 5, y * 5, z * 5, 4) > 0.75) paint(-1, 7);
    if (box(x, y + 0.47, z - 1.05, 0.9, 0.37, 0.24) < dist()) {
      for (const [a, b, r, d] of BIG) if (abs(x - a) - r < dist()) add(box(x - a, y - b, z - 1.05, r * 0.93, d, 0.2, 0.07), 1);
      for (const [a, b, r] of SMALL) if (abs(x - a) - r < dist()) add(box(x - a, y - b, z - 0.98, r * 0.93, 0.08, 0.16, 0.05), 1);
    }
    if (z > 0.95 && y > -0.3) {
      melt(limb(ax, y, z, 0.44, 0.56, 1.13, 0.76, 0.58, 1.08, 0.06, 0.08), 0.12, 0);
      carve(egg(ax - 0.6, y - 0.36, z - 1.26, 0.22, 0.18, 0.13), 0.06);
      add(egg(ax - 0.6, y - 0.36, z - 1.12, 0.18, 0.165, 0.11), 2);
      carve(ball(ax - 0.6, y - 0.35, z - 1.25, 0.075), 0.01, 3);
      paint(min(hypot(ax - 0.42, y - 0.02) - 0.08, hypot(ax - 0.62, y - 0.7) - 0.065), 4);
      paint(hypot(x, y - 0.2 - 0.17 * clamp(round((y - 0.2) / 0.17), 0, 2)) - 0.045, 5);
    }
  }
  return dist();
}, { step: 0.8, list: [['Green with red teeth', { body: { c: ['#178a63', '#0f7a5e', '#2fae7c'], mix: 'marble', clear: 0.45 }, teeth: '#e02a24', iris: '#e2882c', wart: '#26262b', mouth: '#0e5a47' }], ['Red with black teeth', { body: { c: '#e8321e', clear: 0.3 }, teeth: '#26262b', iris: '#ff8a4a', dot: '#33201f', mouth: '#a81c14' }],
  ['Black with bloody teeth', { body: '#26262b', blood: '#c8261e', teeth: { c: ['#d4d4e2', '#e0342c'], mix: 'spots', scale: 1.6 }, iris: '#d8301f', mouth: '#1e1e23' }], ['Grey', { body: '#76808d', teeth: '#838d9a', iris: '#838d9a', pupil: '#2c3038', mouth: '#4c545f' }]] });
