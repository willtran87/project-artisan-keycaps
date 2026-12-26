// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { add, carve, paint, clamp, lerp, smax, smin, cap } from '../../render/sdf.js';
import { metal, longMetal, sunk, above, path, soft, edge, less, spun, star, disc, line, poly, rect, anod, shiny, coat } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, round, PI } = Math;

/** A stroke from (ax, ay) to (bx, by) that goes from r1 to r2 to either side, like a brush or a drip. */
const taper = (u, v, ax, ay, bx, by, r1, r2) => { const t = clamp(((u - ax) * (bx - ax) + (v - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)); return hypot(u - ax - (bx - ax) * t, v - ay - (by - ay) * t) - lerp(r1, r2, t); };
/** A groove shaped like a V: the outline `d` at the surface, and the further in, the deeper, `steep` times as deep as wide. */
const groove = (d, m, steep, most = 0.2) => { const R = above(); carve(max(d, (steep * d - R) / hypot(steep, 1), -R - most), 0.01, m); };
/** HIBI's mark, a flower of eight round petals, sunk into the back of a cap as wide as the standard body. */
const hibi = (part, high = 0.42) => (x, y, z) => {
  if (y < 0.6) return;
  const p = x, q = z - high, a = Math.round((atan2(q, p) - PI / 8) / (PI / 4)) * (PI / 4) + PI / 8;
  carve(max(min(hypot(p, q) - 0.11, hypot(p - 0.135 * cos(a), q - 0.135 * sin(a)) - 0.045), 0.952 - 0.125 * z - y), 0.01, part);
};

// --- THOK: Stargaze ------------------------------------------------------
// A navy cap with a round pit that goes down in rings; at the bottom, under clear resin, a plump brass star in a night sky full of glitter.
const PLUMP = star(5, 0.2, 0.118);
found('thok-stargaze', 'body sky star spark', { spark: 'star' }, metal((u, v) => {
  const r = hypot(u, v);
  if (r > 0.65) return;
  sunk(r - 0.57, 0, 0.05); sunk(r - 0.48, 0, 0.1); sunk(r - 0.385, 1, 0.15);
  const R = above(), d = soft(u, v + 0.02, PLUMP, 0.065);
  for (const [a, b, s] of [[-0.27, 0.1, 0.028], [0.24, 0.17, 0.022], [-0.13, 0.28, 0.02], [0.3, -0.1, 0.022], [-0.22, -0.2, 0.022], [0.12, -0.31, 0.02], [0.1, 0.3, 0.018]]) paint(max(hypot(u - a, v - b) - s, -R - 0.17), 3);
  add(smax(d, max(R + 0.07, -R - 0.17), 0.04), 2);
}, {
  wx: 0.75, wy: 0.75, cy: 0.05, high: 1.08, tilt: 0, dish: 0, edge: 0.06, corner: 0.2,
  sides: (x, y, z) => { if (z < 0.3) add(max(rect(x, y, 1, 1, 0.08), z - 0.09, -z), 0); },
}), { list: [['Navy', { body: shiny('#1a2c5a'), sky: { c: '#1b1f35', flake: '#d8c48c', density: 0.1 }, star: shiny('#dcb765'), spark: '#d9e2e6' }, 'Brass with a navy powder coat, clear resin']] });

// --- RAMA WORKS: Stargaze Twinkle ----------------------------------------
// The outline of a star, and three trails of light that are cut deep into the front left corner and break its edge.
const TWINKLE = star(5, 0.35, 0.185);
found('rama-stargaze-twinkle', 'body line trail', { line: 'body', trail: 'body' }, metal((u, v) => {
  if (hypot(u - 0.08, v - 0.1) < 0.5) sunk(edge(soft(u - 0.08, v - 0.085, TWINKLE, 0.03), 0.028), 1, 0.05);
  if (u < 0.25 && v < 0.2) groove(min(
    poly(u, v, [-0.36, 0.1, -0.62, -0.08, -0.7, -0.29, -0.62, -0.25]),
    poly(u, v, [-0.255, -0.31, -0.61, -0.55, -0.72, -0.86, -0.55, -0.72]),
    poly(u, v, [0.16, -0.41, -0.25, -0.76, -0.27, -0.9, -0.16, -0.82]),
  ), 2, 2.2, 0.17);
}), { list: [['Brass', { body: shiny('#c9b06a'), line: shiny('#8a7238'), trail: shiny('#a38a48') }, 'Solid brass']] });

// --- RAMA WORKS: Stealth Hawk --------------------------------------------
// A key cut like a stealth plane: the scooped top gets narrower to the back between two sloping faces, and its front is
// bevelled, as are the two front corners. No picture and no color but black.
found('rama-stealth-hawk', 'body side bevel', { side: 'body', bevel: 'body' }, metal(() => {}, {
  wx: 0.655, wy: 0.77, cy: 0.15, high: 1.14, tilt: -0.02, dish: 0.075, edge: 0.012, corner: 0.05,
  sides: (x, y, z) => {
    const a = abs(x);
    carve(1.243 - 0.592 * a - 0.215 * y - 0.776 * z, 0.01, 1);
    carve(1.19 - 0.521 * a + 0.572 * y - 0.633 * z, 0.01, 1);
    carve(1.081 + 0.772 * y - 0.635 * z, 0.01, 2);
    carve(1.385 - 0.54 * z - (a - y) * 0.7071, 0.01, 1);
  },
}), { list: [
  ['Matte', { body: coat('#37373a'), side: coat('#2b2b2e'), bevel: coat('#242427') }, 'Brass with a matte black coat', 1110],
  ['Polished', { body: shiny('#2c2c31'), side: shiny('#26262b'), bevel: shiny('#26262b') }, 'Mirror-polished brass with a black coat', 968],
] });

// --- RAMA WORKS: Storm ---------------------------------------------------
// Two caps: a bolt of lightning, and the weather map's sign for a hurricane, a ring with three hooked arms and an eye.
const BOLT = [-0.11, 0.39, 0.21, 0.39, 0.01, 0.03, 0.18, 0.03, 0.19, -0.05, -0.19, -0.48, -0.06, -0.13, -0.235, -0.13];
const ARM = [-0.29, 0.07, -0.22, 0.22, -0.07, 0.34, 0.1, 0.4, 0.28, 0.36, 0.41, 0.265, 0.42, 0.22, 0.32, 0.225];
const SWIRL = [0, 1, 2].flatMap((k) => { const c = cos(k * 2 * PI / 3), s = -sin(k * 2 * PI / 3), p = []; for (let i = 0; i < ARM.length; i += 2) p.push(ARM[i] * c - ARM[i + 1] * s, ARM[i] * s + ARM[i + 1] * c); return p; });
found('rama-storm', 'body cut', { cut: 'body' }, metal((u, v) => { sunk(soft(u, v, BOLT, 0.03), 1, 0.06); }), {
  list: [
    ['Lightning', { body: shiny('#dcae3c'), cut: shiny('#b98526') }, 'Polished metal, gold', 215],
    ['Hurricane', { body: shiny('#474e54'), cut: shiny('#30363a') }, 'Polished metal, dark grey', 152],
  ],
  shapes: { hurricane: { map: metal((u, v) => { const a = u - 0.02, b = v + 0.02; if (hypot(a, b) < 0.55) sunk(less(poly(a, b, SWIRL), hypot(a, b) - 0.095), 1, 0.06); }), step: 0.85, of: (name) => name === 'Hurricane' } },
});

// --- Salvun: Striker Classic Football ------------------------------------
// A white coat, lasered away so that the copper shows as an old leather football: three pairs of curved panels, turned round the middle.
const PANEL_OUT = [0.01, 0.49, 0.15, 0.468, 0.28, 0.4, 0.38, 0.3, 0.445, 0.185, 0.3, 0.262, 0.14, 0.318, 0.03, 0.327, -0.062, 0.31, -0.086, 0.38, -0.06, 0.44];
const PANEL_IN = [-0.06, 0.225, 0.05, 0.245, 0.2, 0.213, 0.35, 0.13, 0.45, 0.04, 0.48, -0.02, 0.465, -0.105, 0.4, -0.045, 0.28, -0.005, 0.2, 0.06, 0.11, 0.085, 0.04, 0.07, 0, 0.05, -0.06, 0.1, -0.073, 0.16];
found('salvun-striker-classic-football', 'body copper', {}, metal((u, v) => {
  if (hypot(u, v) > 0.53) return;
  for (const a of [0, 120, 240]) { const [p, q] = spun(u, v, a); sunk(min(poly(p, q, PANEL_OUT), poly(p, q, PANEL_IN)), 1, 0.015); }
}), { list: [['Classic Football', { body: coat('#e4e5e6'), copper: shiny('#c07a4c') }, 'Copper with white cerakote, laser-etched, clear coat']] });

// --- RAMA WORKS: Sumi Torii ----------------------------------------------
// A red sun, and the gate of a shrine left standing white in front of it.
const torii = (u, v) => min(
  path(u, v, [-0.35, 0.004, -0.17, -0.018, 0, -0.024, 0.17, -0.018, 0.35, 0.004], 0.026), rect(u, v + 0.122, 0.35, 0.026),
  line(abs(u), v, 0.168, -0.03, 0.182, -0.6, 0.028), rect(u, v + 0.07, 0.022, 0.05),
);
found('rama-sumi-torii', 'body red', {}, metal((u, v) => {
  const d = disc(u, v + 0.025, 0.45, 0.47);
  if (d < 0.05) sunk(less(d, torii(u, v)), 1, 0.035);
}), { list: [['Torii', { body: coat('#f0eeea'), red: '#a92a35' }, 'Metal with a white coat, red enamel']] });

// --- RAMA WORKS: Sumi Kanji ----------------------------------------------
// The character for ink, written with a brush, in red.
const ink = (u, v) => min(
  path(u, v, [-0.3, 0.44, -0.2, 0.435, 0, 0.436, 0.24, 0.452, 0.28, 0.425], 0.03), taper(u, v, -0.275, 0.42, -0.225, 0.2, 0.03, 0.036), taper(u, v, 0.275, 0.42, 0.205, 0.22, 0.045, 0.032),
  line(u, v, -0.005, 0.43, -0.005, 0, 0.031), line(u, v, -0.23, 0.32, 0.23, 0.335, 0.02), line(u, v, -0.21, 0.213, 0.2, 0.217, 0.022),
  taper(u, v, -0.19, 0.118, 0, 0.115, 0.035, 0.022), taper(u, v, 0, 0.115, 0.17, 0.135, 0.022, 0.03),
  soft(u, v, [-0.325, 0.02, -0.2, 0.008, 0, 0.008, 0.26, 0.048, 0.33, 0, 0.28, -0.018, 0, -0.03, -0.22, -0.047], 0.008),
  taper(u, v, -0.322, -0.08, -0.4, -0.195, 0.017, 0.036), taper(u, v, -0.19, -0.075, -0.125, -0.15, 0.014, 0.034),
  taper(u, v, 0.06, -0.06, 0.125, -0.13, 0.015, 0.034), taper(u, v, 0.285, -0.06, 0.39, -0.16, 0.015, 0.04),
  path(u, v, [-0.05, -0.13, -0.012, -0.17, -0.012, -0.4], 0.031), taper(u, v, -0.23, -0.268, 0, -0.262, 0.034, 0.022), taper(u, v, 0, -0.262, 0.22, -0.243, 0.022, 0.032),
  soft(u, v, [-0.375, -0.385, -0.27, -0.41, 0, -0.4, 0.26, -0.342, 0.39, -0.405, 0.35, -0.435, 0, -0.43, -0.22, -0.475, -0.33, -0.46], 0.008),
);
found('rama-sumi-kanji', 'body red', {}, metal((u, v) => { if (max(abs(u) - 0.46, abs(v) - 0.52) < 0) sunk(ink(u, v), 1, 0.028); }), {
  list: [['White with red', { body: coat('#f0eeea'), red: '#a32c38' }, 'Aluminium with a white coat, red enamel']],
});

// --- RAMA WORKS: Symbiote Protomodifier ----------------------------------
// The set's emblem in pink: a round cell with sixteen feelers.
found('rama-symbiote-protomodifier', 'body pink', {}, metal((u, v) => {
  const r = hypot(u, v);
  if (r > 0.56) return;
  const w = PI / 8, t = atan2(v, u), a = t - w * round(t / w);
  sunk(smin(r - 0.3, line(r * cos(a), r * sin(a), 0.2, 0, 0.47, 0, 0.03), 0.09), 1, 0.03);
}), { list: [['Purple with pink', { body: anod('#a87ca2'), pink: '#f898aa' }, 'Purple anodised aluminium, pink enamel']] });

// --- Asero Foundry: Tako -------------------------------------------------
// The character for octopus in plump white strokes.
const octopus = (u, v) => min(
  taper(u, v, -0.235, 0.29, -0.225, -0.2, 0.046, 0.043), path(u, v, [-0.335, 0.13, -0.335, 0, -0.3, -0.075], 0.036), path(u, v, [-0.33, 0.145, -0.2, 0.175, -0.085, 0.18, -0.09, 0.1, -0.13, 0, -0.2, -0.05, -0.3, -0.065], 0.035),
  taper(u, v, -0.355, -0.265, -0.1, -0.185, 0.028, 0.036), taper(u, v, -0.125, -0.12, -0.082, -0.23, 0.032, 0.036),
  taper(u, v, 0.158, 0.325, 0.145, 0.15, 0.052, 0.042), taper(u, v, -0.012, 0.3, 0.045, 0.215, 0.032, 0.028), taper(u, v, 0.32, 0.285, 0.245, 0.215, 0.044, 0.024),
  path(u, v, [0.025, -0.31, 0.02, 0, 0.045, 0.095, 0.15, 0.11, 0.27, 0.095, 0.29, 0, 0.29, -0.2, 0.26, -0.31, 0.205, -0.325], 0.041),
  line(u, v, 0.08, -0.03, 0.17, -0.012, 0.031), line(u, v, 0.08, -0.165, 0.175, -0.135, 0.033),
);
found('asero-tako', 'body white', {}, metal((u, v) => { if (max(abs(u) - 0.45, abs(v) - 0.45) < 0) sunk(octopus(u, v), 1, 0.024); }), {
  list: [['Gold with white', { body: anod('#dda035'), white: '#efe9df' }, 'Aluminium'], ['Purple with white', { body: anod('#5e1a6a'), white: '#efe9df' }, 'Aluminium']],
});

// --- HIBI: Superstar Enter -----------------------------------------------
// A violet Enter with two clouds on a curling line of wind, and eleven stars, large and small, cut into the sky above them. HIBI's flower is on the back.
const cloud = (u, v) => max(min(hypot(u + 1.04, v + 0.31) - 0.225, hypot(u + 0.8, v + 0.17) - 0.315, hypot(u + 0.56, v + 0.18) - 0.24, hypot(u + 0.29, v + 0.275) - 0.24, rect(u + 0.68, v + 0.36, 0.45, 0.115)), -0.475 - v);
const wind = (u, v) => min(path(u, v, [-1.63, -0.31, -1.56, -0.28, -1.49, -0.265, -1.42, -0.18, -1.33, -0.11, -1.22, -0.085, -1.08, -0.11], 0.024), path(u, v, [-0.1, -0.18, 0, -0.125, 0.1, -0.1, 0.26, -0.115], 0.024), path(u, v, [1.22, -0.17, 1.33, -0.1, 1.44, -0.075, 1.54, -0.085, 1.64, -0.13], 0.024));
const BIG = star(5, 0.095, 0.045), LITTLE = star(4, 0.058, 0.032), NIGHT = [[-0.89, 0.265, 8, BIG], [-0.105, 0.235, -10, BIG], [1.09, 0.265, 15, BIG], [-1.48, -0.015, 5, LITTLE], [-1.285, 0.395, 10, LITTLE], [-0.48, 0.325, 10, LITTLE], [0.16, 0.06, 15, LITTLE], [0.35, 0.33, 10, LITTLE], [0.69, 0.2, 15, LITTLE], [1.46, 0.37, 10, LITTLE]];
found('hibi-superstar-enter', 'body cloud star', { star: 'cloud' }, longMetal((u, v) => {
  if (v < 0.2) sunk(min(cloud(u, v), cloud(u - 1.335, v), wind(u, v)), 1, 0.03);
  if (v > -0.12) for (const [a, b, turn, p] of NIGHT) if (abs(u - a) < 0.14) { const [s, t] = spun(u, v, turn, a, b); sunk(soft(s, t, p, 0.012), 2, 0.04); }
}, { high: 0.86, tilt: 0.07, cy: 0.1, sides: hibi(2, 0.38) }), { list: [['Superstar', { body: anod('#4d4088'), cloud: '#d2d2d4', star: anod('#b9adae') }, 'Violet metal, filled clouds']] });

// --- HIBI: Terror Goopy --------------------------------------------------
// A horned monster of slime with a wicked grin, melting and dripping down the key. HIBI's flower is on the back.
const slime = (u, v) => {
  let d = poly(u, v, [-0.395, 0.475, -0.36, 0.4, -0.31, 0.345, -0.22, 0.42, -0.11, 0.475, 0.02, 0.495, 0.15, 0.475, 0.26, 0.425, 0.335, 0.375, 0.36, 0.42, 0.385, 0.475, 0.415, 0.44, 0.43, 0.36, 0.405, 0.25, 0.4, 0.13, 0.35, -0.02, -0.3, -0.03, -0.39, -0.02, -0.385, 0.22, -0.425, 0.29, -0.43, 0.39]);
  if (v < 0.06) d = min(d, smin(min(taper(u, v, -0.345, 0, -0.345, -0.07, 0.045, 0.045), taper(u, v, -0.05, 0, -0.055, -0.4, 0.045, 0.06), taper(u, v, 0.068, 0, 0.068, -0.27, 0.046, 0.048), taper(u, v, 0.31, 0, 0.31, -0.28, 0.045, 0.05)),
    min(taper(u, v, -0.24, -0.02, -0.195, -0.24, 0.05, 0.038), taper(u, v, 0.193, 0, 0.183, -0.2, 0.034, 0.036), hypot(u + 0.19, v + 0.285) - 0.062, hypot(u + 0.052, v + 0.45) - 0.09, hypot(u - 0.182, v + 0.215) - 0.046, hypot(u - 0.31, v + 0.305) - 0.077), 0.03),
  taper(u, v, 0.165, -0.38, 0.165, -0.485, 0.015, 0.06));
  const m = abs(u - 0.032);
  return less(d, v > 0.21 ? soft(m, v, [0.075, 0.27, 0.13, 0.31, 0.205, 0.36, 0.22, 0.32, 0.2, 0.265, 0.15, 0.245, 0.095, 0.245], 0.02)
    : soft(m, v, [0, 0.115, 0.1, 0.115, 0.122, 0.085, 0.15, 0.1, 0.18, 0.135, 0.198, 0.175, 0.222, 0.185, 0.215, 0.13, 0.17, 0.07, 0.092, 0.028, 0.06, 0.072, 0.035, 0.07, 0.018, 0.005, 0, 0.005], 0.014));
};
found('hibi-terror-goopy', 'body slime', {}, metal((u, v) => { if (max(abs(u) - 0.47, abs(v) - 0.58) < 0) sunk(slime(u, v), 1, 0.03); }, { sides: hibi(1) }), {
  list: [['Purple with pale green', { body: anod('#6a10ac'), slime: '#cbe2b0' }, 'Purple aluminium, pale green fill']],
});

// --- HIBI: Terror Scratch ------------------------------------------------
// Slime green, torn open by three claws from the back edge to the front one. HIBI's flower is on the back, in purple.
found('hibi-terror-scratch', 'body cut mark', { cut: 'body' }, metal((u, v) => {
  groove(min(
    poly(u, v, [-0.72, 0.36, -0.68, 0.51, -0.6, 0.48, -0.35, 0, -0.15, -0.4, 0.045, -0.8, 0.02, -0.87, -0.02, -0.83, -0.25, -0.4, -0.5, 0, -0.67, 0.27]),
    poly(u, v, [-0.4, 1, -0.29, 1, -0.1, 0.5, 0.09, 0, 0.225, -0.4, 0.345, -0.77, 0.3, -0.88, 0.235, -0.8, 0.065, -0.4, -0.1, 0, -0.25, 0.4]),
    poly(u, v, [0.12, 1, 0.22, 1, 0.31, 0.5, 0.43, 0, 0.52, -0.4, 0.58, -0.76, 0.53, -0.87, 0.47, -0.79, 0.385, -0.4, 0.28, 0, 0.2, 0.4]),
  ), 1, 1.7, 0.16);
}, { sides: hibi(2) }), { list: [['Green', { body: anod('#72dc0a'), cut: anod('#4a9a06'), mark: '#3d1470' }, 'Green aluminium']] });

// --- RAMA WORKS: ThinkCaps -----------------------------------------------
// Black with a round red field, like the pointing stick of a ThinkPad: a high cap for the top row, and a low one that slopes to the back for the bottom row.
const nub = (own) => metal((u, v) => { sunk(disc(u, v, 0.275), 1, 0.05); }, own);
found('rama-thinkcaps', 'body red', {}, nub(), {
  list: [['R1', { body: coat('#2d2d2f'), red: '#b01020' }, 'Black metal, red enamel', 225], ['R4', { body: coat('#2d2d2f'), red: '#b01020' }, 'Black metal, red enamel', 119]],
  shapes: { r4: { map: nub({ high: 0.88, tilt: 0.16, cy: 0.1, wy: 0.78 }), step: 0.85, of: (name) => name === 'R4' } },
});
