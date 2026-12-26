// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import {
  begin, add, melt, carve, paint, swell, dist, clamp, lerp, smax, smin, smooth, ball, egg, box, limb, ring, down, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every } from '../parts.js';
import { metal, above, path, disc, line, poly, rect, anod, shiny, coat, glows, GOLD, STEEL } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, round, sqrt, PI } = Math;

// --- Asero Foundry: Cinder Homing Keys -----------------------------------
// A plain dark key whose whole top is knurled: rows of small pyramids between two sets of slanting grooves.

found('asero-cinder-homing-keys', 'body', {}, metal((u, v) => {
  if (abs(above()) > 0.12) return;
  const e = rect(u, v, 0.63, 0.78, 0.13), p = (u + v) * 0.707, q = (u - v) * 0.707, w = 0.145, near = (t) => abs(t - w * round(t / w));
  if (e < 0.02) swell(-0.045 * smooth(0.02, -0.03, e) * (1 - min(near(p), near(q)) / (w * 0.5)));
}, { corner: 0.14 }), { step: 0.6, list: [['Dark grey', { body: anod('#55545a') }, 'Anodised aluminium']] });

// --- Atelier Lin: Industrial Pack I --------------------------------------
// A valve and a grille. The valve: a steel foot that turns from square to round, a slotted collar, and a red handwheel of
// eight loops on its stem.
const linValve = (x, y, z) => {
  begin();
  const r = hypot(x, y), t = clamp(z / 0.86);
  add(max(smax(lerp(rect(x, y, 1, 1, 0.07), r - 0.8, smooth(0, 1, t) * 0.35 + t * 0.65) * 0.9, z - 0.86, 0.04), -z), 0);
  if (z > 0.6) {
    const q = min(abs(x - y), abs(x + y)) * 0.707;
    carve(max(abs(r - 0.66) - 0.035, 0.76 - z), 0.01, 3);
    paint(max(r - 0.8, 0.83 - z, 0.695 - r), 1);
    paint(max(r - 0.625, 0.84 - z), 1);
    carve(max(r - 0.54, 0.8 - z), 0.02, 3);
    carve(max(q - 0.055, 0.6 - r, 0.72 - z), 0.01, 3);
    add(smax(r - 0.36, z - 1.05, 0.05), 3);
    add(max(r - 0.15, z - 1.75, 0.5 - z), 1);
  }
  z += 0.17;
  if (z > 1.2) {
    // The wheel: one eighth of it, turned so that a gap faces the typist.
    const s = PI / 4, a = atan2(y, x), b = a - s * (floor(a / s) + 0.5), X = r * cos(b), Y = abs(r * sin(b));
    add(ring(x, y, (z - 1.86) * 0.8, 0.55, 0.095), 2);
    melt(tube(X, Y, z, [0.56, 0, 1.88, 0.09, 0.78, 0, 1.9, 0.095, 0.92, 0, 1.78, 0.09, 0.92, 0, 1.5, 0.085]), 0.07, 2);
    melt(limb(X, Y, z, 0.91, 0, 1.49, 0.74, 0.31, 1.53, 0.085, 0.075), 0.09, 2);
    // Hub, four spokes, and the nut on top.
    add(ring(x, y, z - 1.82, 0.27, 0.07), 2);
    add(smax(r - 0.27, abs(z - 1.7) - 0.13, 0.04), 2);
    melt(limb(abs(x), abs(y), z, 0.16, 0.16, 1.82, 0.4, 0.4, 1.87, 0.07), 0.05, 2);
    const h = max(abs(x) * 0.866 + abs(y) * 0.5, abs(y));
    add(smax(h - 0.19, abs(z - 1.86) - 0.09, 0.03), 4);
    add(smax(r - 0.1, abs(z - 1.92) - 0.09, 0.03), 4);
  }
  return dist();
};
// The grille: a low square tray, its rim higher round the back, with eight curved slats that fill a circle.
const linGrille = (x, y, z) => {
  begin();
  const e = rect(x, y, 0.98, 0.98, 0.2), sag = 0.12 * (1 - min(1, (x * x) / 0.6)), r = hypot(x, y);
  add(max(smax(e + 0.05 * z, z - 0.78 - 0.14 * smooth(0.36, 0.42, y), 0.04), -z), 0);
  if (z > 0.3) {
    carve(max(e + 0.13, 0.66 - z), 0.03, 0);
    carve(max(r - 0.74, 0.4 - z), 0.02, 3);
    const w = 0.185, i = clamp(round((y - w / 2) / w), -4, 3), Y = y - w * (i + 0.5);
    add(smax(max(r - 0.75, abs(Y) - 0.05 + 0.02 * (z - 0.6)), max(z - 0.86 + sag, 0.3 - z), 0.03), 0);
  }
  return dist();
};
// The grille of the shop's White and Grey: a block cut like a heat sink, five long ribs with a scoop in them, five short ones on
// either side and four round corners.
const linSink = (x, y, z) => {
  begin();
  const ax = abs(x), ay = abs(y), e = rect(x, y, 0.98, 0.98, 0.22), sag = 0.16 * (1 - min(1, (x * x + y * y) / 0.9));
  add(max(smax(e + 0.05 * z, z - 0.5, 0.04), -z), 0);
  if (z > 0.25) {
    paint(max(e + 0.1, 0.45 - z), 3);
    const top = z - 0.84 + sag;
    add(smax(max(e, -e - 0.13, 0.62 - ax, 0.68 - ay), z - 0.84, 0.03), 0);
    add(smax(max(abs(every(x, 5, 0.235)) - 0.062, ay - 0.96), top, 0.03), 0);
    add(smax(max(abs(every(y, 5, 0.235)) - 0.062, abs(ax - 0.8) - 0.16), top, 0.03), 0);
    add(smax(max(abs(ax - 0.68) - 0.055, abs(ay - 0.72) - 0.055), top, 0.03), 0);
  }
  return dist();
};
found('atelier-lin-industrial-pack-i', 'body trim wheel slot nut', { trim: 'body', wheel: 'body', slot: 'body', nut: 'trim' }, linValve, {
  step: 0.6,
  shapes: { round: { map: linGrille, step: 0.7, of: (name) => name === 'Round grille' }, fins: { map: linSink, step: 0.7, of: (name) => name === 'White grille' || name === 'Grey grille' } },
  list: [
    ['Valve', { body: anod('#8f9196'), trim: anod('#bfc2c6'), wheel: '#cf2a2c', slot: '#2b2c31', nut: shiny('#d4d5d8') }, 'Metal, red handwheel'],
    ['White grille', { body: { c: '#c6c4ba', matte: true }, slot: { c: '#77766e', matte: true } }],
    ['Grey grille', { body: coat('#3a3b3f'), slot: coat('#202125') }],
    ['Round grille', { body: { c: '#c9c3b3', matte: true }, slot: { c: '#7b7669', matte: true } }],
  ],
});

// --- Atelier Lin: Industrial Pack II -------------------------------------
// A switch and a louver. The switch: a square foot with a hump across it, two slots in the hump, and a ribbed orange lever that
// leans towards the typist on two arms. An orange cross-head screw on either side.
const linSwitch = (x, y, z) => {
  begin();
  const ax = abs(x), foot = rect(x, y, 0.98, 0.98, 0.09), h = z - 0.5, r = hypot(y, h);
  const band = ax < 0.29 || ax > 0.61 ? 0 : 0.045;
  add(max(smax(foot, smin(z - 0.62, r - 0.72 + band, 0.24), 0.05), -z), 0);
  if (z > 0.3 && dist() < 0.3) {
    // The seam: along the front, then up behind the screw.
    carve(max(min(max(abs(z - 0.5) - 0.02, y - 0.4), max(abs(y - 0.4) - 0.02, 0.5 - z)), -foot - 0.05, 0.9 - r - (ax > 0.9 ? 1 : 0)), 0.01, 2);
    carve(max(ax < 0.9 ? 9 : 0, abs(y - 0.4) - 0.02, 0.5 - z, -foot - 0.05), 0.01, 2);
    carve(max(hypot(ax - 0.45, max(0, -h - 0.02)) - 0.095, 0.4 - r, y - 0.45, -h - 0.05), 0.02, 2);
    add(smax(r - 0.2, ax - 1.04, 0.03), 1);
    if (ax > 0.95) carve(max(min(rect(y, h, 0.12, 0.035), rect(y, h, 0.035, 0.12)), 1.0 - ax), 0.01, 3);
  }
  // The lever, in its own upright: P up along the arms, Q from its front edge to its back edge.
  const P = h * 0.95 - y * 0.31, Q = y * 0.95 + h * 0.31;
  if (P > 0.3) {
    add(max(rect(ax - 0.45, Q, 0.07, 0.11, 0.03), P - 1.02), 1);
    const lift = P - 1.04 - 0.42 * Q * Q;
    add(smax(rect(x, Q, 0.96, 0.56, 0.16), abs(lift) - 0.075 - 0.032 * cos(Q * 27) * (lift > 0 ? 1 : 0), 0.05) * 0.8, 1);
  }
  return dist();
};
// The louver: a square box with a thin rim, and five slats in it that lean like those of a vent.
const linLouver = (x, y, z) => {
  begin();
  const e = rect(x, y, 0.98, 0.98, 0.14);
  add(max(smax(e, z - 0.82, 0.04), -z), 0);
  if (z > 0.3) {
    carve(max(e + 0.1, 0.5 - z), 0.02, 2);
    const w = 0.31, t = (y + 0.775) / w, f = t - floor(t);
    add(smax(rect(x, y, 0.76, 0.78, 0.02), z - 0.66 - 0.13 * sin(PI * min(1, f * 1.02)) ** 0.7, 0.03) * 0.75, 0);
  }
  return dist();
};
found('atelier-lin-industrial-pack-ii', 'body lever slot cross', { slot: 'body', cross: 'slot' }, linSwitch, {
  step: 0.55,
  shapes: { louver: { map: linLouver, step: 0.6, of: (name) => name.endsWith('louver') } },
  list: [
    ['Anodized Silver switch', { body: anod('#bfc1c2'), lever: shiny('#efa01e'), slot: '#2a2a2d', cross: '#8a4a10' }, 'Anodised metal, orange lever'],
    ['Anodized Grey switch', { body: anod('#4d4b4e'), lever: shiny('#efa01e'), slot: '#1a1a1d', cross: '#8a4a10' }, 'Anodised metal, orange lever'],
    ['Coating Grey switch', { body: coat('#94938e'), lever: shiny('#efa01e'), slot: '#2f2f30', cross: '#8a4a10' }, 'Coated metal, orange lever'],
    ['Anodized Silver louver', { body: anod('#bfc1c2'), slot: '#3a3b3f' }, 'Anodised metal'],
    ['Anodized Grey louver', { body: anod('#4d4b4e'), slot: '#1a1a1d' }, 'Anodised metal'],
    ['Coating Grey louver', { body: coat('#94938e'), slot: '#38383a' }, 'Coated metal'],
  ],
});

// --- BadMojo Caps: Pyro --------------------------------------------------
// A cross little fire spirit: a square head that leans back, heavy slanting lids over big blank eyes, a small slot of a mouth a
// little off the middle, fists under the cheeks, and flames of hair swept up and back into a crest.
const PYRO_LOCKS = [
  [-0.17, 0.3, -0.06, 0.05, -0.19, 0.68, -0.09, 0.24, -0.13, 1.07, 0.03, 0.09], [0.32, 0.26, -0.07, 0.06, 0.25, 0.62, -0.08, 0.23, 0.05, 1.0, 0.01, 0.1],
  [0.62, 0.2, -0.08, 0.05, 0.56, 0.6, -0.1, 0.21, 0.28, 1.04, 0.03, 0.08], [0.86, 0.3, -0.2, 0.06, 0.82, 0.62, -0.18, 0.21, 0.54, 0.98, -0.02, 0.1],
  [-0.48, 0.16, -0.08, 0.05, -0.5, 0.58, -0.11, 0.22, -0.38, 0.99, -0.01, 0.1], [-0.84, 0.24, -0.2, 0.06, -0.8, 0.6, -0.18, 0.21, -0.64, 0.94, -0.06, 0.1],
];
found('badmojo-pyro', 'body face hair back streak eye hand', { face: 'body', hair: 'face', back: 'hair', streak: 'hair', eye: 'face', hand: 'body' }, (x, y, z) => {
  const ax = abs(x), v = (y + 0.15) * 0.8 + (z - 1.0) * 0.6, n = (z - 1.0) * 0.8 - (y + 0.15) * 0.6;
  begin();
  const side = rect(x, y, 1.0 - 0.07 * z, 1.0 - 0.03 * z, 0.3 + 0.12 * z), back = (y - 0.72) * 0.94 + (z - 1.35) * 0.34;
  add(max(smax(smax(side, n + 0.1 * v * v, 0.34), back, 0.3), -z), 0);
  if (dist() > 0.4) return dist() - 0.17;
  // Hair: ridges that run back over the crown and along the sides.
  const jag = 0.06 * abs(sin(x * 9)) - 0.03, q = min(0.42 - 0.18 * smooth(0.6, 0, abs(x - 0.12)) + jag - v, 0.12 + 0.12 * abs(sin(z * 7)) - y), o = smooth(0.45, 0.95, y), a = atan2(x, z - 0.35 + 1.5 * o) * (1 + 1.3 * o) + 0.3 * (y - 0.3);
  if (q < 0.25 && dist() < 0.2) swell(0.075 * smooth(0.25, -0.05, q) * (abs(sin(a * 9)) - 0.5));
  if (v > 0 && n > -0.45) {
    let d = 9, e = 9;
    for (const l of PYRO_LOCKS) if (abs(x - l[4]) < 0.42) { const c = tube(x, v, n + 0.06, l); if (c < d) { e = d; d = c; } else if (c < e) e = c; }
    melt(d, 0.1, 0);
    if (n > -0.2) paint(max(-v - 0.95, ax - 0.86), 1);
    paint(max(q, -n - 0.2), 2);
    paint(max(0.52 - v, e - d - 0.045, -n - 0.12), 4);
  }
  paint(max(q, min(n + 0.2, y > 0.72 ? -1 : 1)), 3);
  if (v < 0.3 && n > -0.5 && y < 0.2) {
    paint(max(-v - 0.86, ax - 0.88, -n - 0.16), 1);
    // The eyes under their lids: p runs along a lid, w up from its edge.
    const p = (ax - 0.5) * 0.935 + (v + 0.29) * 0.355, w = (v + 0.29) * 0.935 - (ax - 0.5) * 0.355;
    carve(egg(p, w + 0.1, n - 0.1, 0.36, 0.25, 0.14), 0.05);
    melt(smax(egg(p + 0.02, w - 0.01, n + 0.05, 0.43, 0.23, 0.22), -w - 0.015, 0.03), 0.08, 1);
    add(max(egg(p + 0.03, w + 0.09, n + 0.02, 0.27, 0.21, 0.15), w), 5);
    // The mouth, and a lip below it.
    melt(egg(x - 0.14, v + 0.79, n + 0.05, 0.2, 0.09, 0.11), 0.08, 1);
    carve(egg(x - 0.14, v + 0.72, n - 0.05, 0.13, 0.04, 0.12), 0.02);
    // Fists on the ends of arms that come round the sides.
    add(tube(ax, v, n, [1.0, -0.22, -0.42, 0.08, 0.97, -0.58, -0.3, 0.16, 0.74, -0.86, -0.15, 0.2]), 6);
    melt(min(ball(ax - 0.76, v + 0.71, n + 0.05, 0.12), ball(ax - 0.58, v + 0.82, n + 0.06, 0.125), ball(ax - 0.55, v + 0.97, n + 0.16, 0.115)), 0.07, 6);
  }
  return max(dist(), -z);
}, { step: 0.72, list: [
  ['Black and red', { body: coat('#2e2c2c'), hair: coat('#e8323e') }],
  ['Light blue', { body: coat('#7fc6da'), streak: coat('#f2f2f0'), eye: coat('#f2f2f0'), hand: coat('#f2f2f0') }],
  ['Pink', { body: coat('#e8809a'), streak: coat('#f6eeee'), eye: coat('#f6eeee'), hand: coat('#f6eeee') }],
  ['Blue and purple', { body: coat('#2f8fdc'), hair: coat('#6a34b4') }],
  ['Grey and light blue', { body: coat('#4a4a4c'), hair: coat('#7fd6e4') }],
  ['Black and white', { body: coat('#2a2a2c'), hair: coat('#f0f0ee') }],
  ['Purple and light blue', { body: coat('#6e42c4'), hair: coat('#56aef0') }],
  ['Black, red hands', { body: coat('#26262a'), streak: coat('#c8243c'), eye: coat('#f2f2f0'), hand: coat('#c8304c') }],
] });

// --- BAD: QuackuLa -------------------------------------------------------
// A vampire duck: a black square head with frowning brows, white-ringed eyes with a spiral in them, and an orange bill right
// across the front that arches over two white fangs.
const QUACK_LIP = [0, -0.95, 0.76, 0.21, 0.3, -0.95, 0.7, 0.21, 0.6, -0.92, 0.5, 0.2, 0.82, -0.84, 0.33, 0.15];
found('bad-quackula', 'body bill eye ring fang', {}, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The head slopes down to the face and rounds off at the back.
  add(max(smax(smax(cap(x, y, z, 0.8, 0.2, 0, 1.36), z * 0.86 - y * 0.5 - 1.2, 0.3), z * 0.9 + y * 0.42 - 1.28, 0.3), -z), 0);
  if (dist() > 0.5) return dist() - 0.28;
  if (z > 0.6) {
    // The tuft at the back of the crown.
    melt(min(egg(x - 0.06, y - 0.42, z - 1.24, 0.15, 0.17, 0.1), egg(x + 0.12, y - 0.52, z - 1.2, 0.1, 0.16, 0.1)), 0.04, 0);
    if (y < 0.2) {
      const w = (y + 0.6) * 0.77 + (z - 0.94) * 0.64, n = (z - 0.94) * 0.77 - (y + 0.6) * 0.64, u = ax - 0.46, r = hypot(u, w * 0.95);
      // The brows run down to the bill and hang over the eyes.
      melt(tube(ax, y, z, [0.0, -0.68, 0.86, 0.2, 0.34, -0.42, 1.14, 0.2, 0.68, -0.26, 1.14, 0.2]), 0.16, 0);
      if (r < 0.5) {
        carve(smax(r - 0.3, abs(n - 0.14) - 0.16, 0.05), 0.03, 0);
        add(smax(r - 0.29, n - 0.03 - 0.09 * (r > 0.16 ? 1 - ((r - 0.235) / 0.07) ** 2 : 0), 0.03) * 0.8, 3);
        add(smax(r - 0.175, n - 0.08, 0.05), 2);
        if (r < 0.18) carve(max(coil(x > 0 ? u : -u, w, 0, 0.16, 1.1, 0.014, 0.2), 0.05 - n), 0.015, 0);
      }
      melt(tube(ax, y, z, [0.02, -0.75, 0.88, 0.15, 0.36, -0.51, 1.22, 0.14, 0.74, -0.33, 1.24, 0.12]), 0.06, 0);
    }
  }
  if (y < -0.3 && z < 1.1) {
    // The bill: under half, bridge, the arched upper lip, and a cheek with a crease at each end of it.
    melt(egg(x, y + 0.7, z - 0.36, 0.88, 0.43, 0.32), 0.03, 1);
    melt(egg(x, y + 0.74, z - 0.76, 0.62, 0.3, 0.2), 0.06, 1);
    melt(egg(ax - 0.86, y + 0.66, z - 0.46, 0.21, 0.28, 0.3), 0.05, 1);
    carve(ball(ax - 0.99, y + 0.86, z - 0.4, 0.09), 0.05, 1);
    add(tube(ax, y, z, QUACK_LIP), 1);
    add(limb(ax, y, z, 0.47, -0.97, 0.46, 0.43, -1.06, 0.22, 0.19, 0.04), 4);
  }
  return dist();
}, { step: 0.72, list: [
  ['Red eyes', { body: '#1f2024', bill: '#d9802a', eye: glows('#f4565a'), ring: '#dfe6f2', fang: '#eceaf0' }],
  ['Green eyes', { body: '#1f2024', bill: '#d9802a', eye: glows('#35d480'), ring: '#dfe6f2', fang: '#eceaf0' }],
] });

// --- ArtKeycaps by Mandolin: Demon Cat -----------------------------------
// A wrinkled cat's head looking up out of a plain key: small ears, a deep frown, narrow silver eyes, a broad muzzle and an open
// snarling mouth with a row of teeth over a heavy chin.
found('artkeycaps-by-mandolin-demon-cat', 'body face muzzle eye mouth tooth ear', { muzzle: 'face', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), v = (y + 0.08 + z - 1.0) * 0.707, n = (z - 0.92 - y) * 0.707 - 0.22;
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0, 0.86), 0);
  const far = ball(x, y + 0.02, (z - 1.0) * 1.1, 1.05);  // a ball that holds the head and nearly all of the ears
  if (far > 0.25) return min(dist(), far);
  if (z > 0.2) {
    add(egg(x, y - 0.18, z - 0.9, 0.78, 0.74, 0.62), 0);
    // Ears: small and pointed, open to the front.
    const e = poly(ax, v, [0.6, 0.72, 1.08, 0.5, 0.78, 0.16, 0.6, 0.2]) - 0.05;
    melt(smax(e, abs(n + 0.16) - 0.1, 0.08), 0.06, 6);
    if (n > -0.16) carve(max(e + 0.1, -0.08 - n), 0.04, 6);
    // The head, then the masses of the face on it.
    add(egg(x, v + 0.03, n + 0.06, 0.84, 0.96, 0.5), 1);
    if (dist() > 0.3) return dist() - 0.18;
    if (n > -0.05) {
      melt(tube(ax, v, n, [0.14, 0.32, 0.4, 0.15, 0.42, 0.5, 0.33, 0.16, 0.66, 0.38, 0.17, 0.12]), 0.12, 1);
      melt(egg(x, v - 0.6, n - 0.3, 0.36, 0.3, 0.14), 0.16, 1);
      melt(tube(ax, v, n, [0.36, 0.04, 0.36, 0.12, 0.58, -0.04, 0.24, 0.17, 0.6, -0.34, 0.16, 0.17, 0.42, -0.66, 0.16, 0.14]), 0.12, 1);
      // Eyes, sunk and slanting.
      const a = (ax - 0.44) * 0.95 + (v - 0.24) * 0.31, b = (v - 0.24) * 0.95 - (ax - 0.44) * 0.31;
      paint(max(egg(a, b, n - 0.3, 0.3, 0.2, 0.4), -n), 2);
      carve(egg(a, b, n - 0.46, 0.2, 0.12, 0.14), 0.05, 2);
      add(egg(a, b, n - 0.33, 0.17, 0.115, 0.09), 3);
      // The muzzle: bridge, nose, two fat lips, the open mouth and the chin.
      melt(limb(x, v, n, 0, 0.3, 0.38, 0, 0.06, 0.5, 0.13, 0.18), 0.1, 2);
      melt(egg(ax - 0.17, v + 0.1, n - 0.44, 0.25, 0.17, 0.18), 0.08, 2);
      melt(egg(x, v + 0.62, n - 0.34, 0.34, 0.23, 0.22), 0.1, 2);
      carve(egg(ax - 0.08, v - 0.03, n - 0.66, 0.045, 0.04, 0.07), 0.02, 4);
      // One corner of the mouth is drawn up further than the other.
      const up = 0.22 * x * x + 0.1 * max(0, x) - 0.35;
      carve(smax(disc(x - 0.03, v - up, 0.34, 0.1), 0.26 - n, 0.04), 0.03, 4);
      if (ax < 0.3) add(min(egg(every(x, 5, 0.11), v - up - 0.07, n - 0.44, 0.045, 0.065, 0.05), egg(ax - 0.19, v - up + 0.07, n - 0.42, 0.05, 0.09, 0.05)), 5);
    }
  }
  return max(dist(), -z);
}, { step: 0.75, list: [
  ['Red and green', { body: { c: ['#2c8a48', '#57c47a'], mix: 'marble' }, face: { c: ['#c8504a', '#a83a40'], mix: 'marble' }, eye: STEEL, mouth: '#3a1418', tooth: '#e8c8bc' }, 'Resin'],
  ['Orange, grey and blue', { body: { c: ['#6fa9cf', '#cfd8cc'], mix: 'marble' }, face: { c: ['#e8b080', '#ecd8c0'], mix: 'marble' }, muzzle: '#8a8786', eye: STEEL, mouth: '#33292a', tooth: '#e8e0d4' }, 'Resin'],
  ['Green', { body: { c: ['#33474c', '#6f8f90'], mix: 'marble' }, face: { c: ['#a8c890', '#7fae8a'], mix: 'marble' }, eye: STEEL, mouth: '#2f5a34', tooth: '#e4e8cc' }, 'Resin'],
] });

// --- Apostle Keycaps: Blue-ringed Octopus --------------------------------
// An octopus sprawled over the whole key: its bag of a body lies over the back left corner, a horned eye sticks up beside it, and
// the arms run down on every side and curl along the foot, with the dark block of the key showing between them.
const RINGED_ARMS = [
  [-0.35, 0.75, 0.9, 0.2, -0.82, 0.78, 0.72, 0.17, -0.98, 0.42, 0.52, 0.15, -1.0, 0.1, 0.24, 0.12, -0.86, -0.08, 0.2, 0.08],
  [0.05, -0.05, 0.95, 0.24, -0.45, -0.18, 0.86, 0.2, -0.84, -0.12, 0.68, 0.17, -1.0, -0.38, 0.38, 0.14, -0.98, -0.78, 0.16, 0.12],
  [0.15, -0.25, 0.92, 0.26, -0.22, -0.56, 0.76, 0.2, -0.62, -0.74, 0.56, 0.17, -0.84, -0.94, 0.24, 0.15, -0.5, -1.02, 0.14, 0.13, -0.2, -0.98, 0.36, 0.1],
  [0.3, -0.25, 0.92, 0.25, 0.24, -0.66, 0.68, 0.18, 0.06, -0.94, 0.38, 0.15, 0.2, -1.02, 0.14, 0.13, 0.5, -1.0, 0.18, 0.11, 0.48, -0.92, 0.42, 0.08],
  [0.4, 0.0, 0.92, 0.25, 0.66, -0.42, 0.66, 0.18, 0.82, -0.78, 0.44, 0.15, 0.98, -0.94, 0.17, 0.13, 1.02, -0.6, 0.14, 0.11, 0.92, -0.42, 0.34, 0.08],
  [0.45, 0.2, 0.92, 0.24, 0.84, 0.08, 0.64, 0.17, 1.0, -0.12, 0.34, 0.14, 1.02, 0.18, 0.14, 0.12, 0.96, 0.42, 0.26, 0.09],
  [0.35, 0.45, 0.9, 0.24, 0.78, 0.66, 0.62, 0.17, 0.96, 0.92, 0.28, 0.14, 0.68, 1.02, 0.14, 0.12, 0.42, 0.98, 0.3, 0.09],
  [0.0, 0.7, 0.85, 0.24, 0.12, 0.94, 0.46, 0.17, -0.12, 1.02, 0.17, 0.14, -0.5, 1.02, 0.14, 0.12, -0.72, 0.98, 0.3, 0.09],
].flatMap((p) => [p.slice(0, 12), p.slice(8, 20), p.slice(16)].filter((l) => l.length > 4)).map((p) => { // in short pieces, each with the ball it fits in, so that a point far from one need not look at it
  const c = [0, 1, 2].map((k) => { const l = p.filter((_, i) => i % 4 === k); return (max(...l) + min(...l)) / 2; });
  let r = 0;
  for (let i = 0; i < p.length; i += 4) r = max(r, hypot(p[i] - c[0], p[i + 1] - c[1], p[i + 2] - c[2]) + p[i + 3]);
  return { cx: c[0], cy: c[1], cz: c[2], cr: r + 0.03, a: p };
});
const ringedShape = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.1, 0, 0.72), 1);
  const far = box(x, y, z - 0.75, 1.17, 1.17, 0.85, 0.3);
  if (far > 0.25) return far;
  const web = egg(x - 0.12, y - 0.06, z - 0.8, 0.62, 0.62, 0.36), bag = egg(x + 0.36, y - 0.5, z - 1.08, 0.52, 0.48, 0.38);
  let d = min(web, bag) + 0.08;
  for (let j = 0; j < RINGED_ARMS.length; j++) {
    const o = RINGED_ARMS[j], a = o.a, X = x - o.cx, Y = y - o.cy, Z = z - o.cz, reach = max(d, 0.02) + o.cr;
    if (X * X + Y * Y + Z * Z > reach * reach) continue;
    let e = 9;
    for (let i = 0; i < a.length - 4; i += 4) {                  // limb() with a plain root: there are many of them
      const px = x - a[i], py = y - a[i + 1], pz = z - a[i + 2], dx = a[i + 4] - a[i], dy = a[i + 5] - a[i + 1], dz = a[i + 6] - a[i + 2];
      const t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz)), qx = px - dx * t, qy = py - dy * t, qz = pz - dz * t;
      e = smin(e, sqrt(qx * qx + qy * qy + qz * qz) - lerp(a[i + 3], a[i + 7], t), 0.12);
    }
    d = smin(d, e, 0.03);
  }
  add(d, 0);
  if (z > 0.5) {
    // The bag of the body, the web between the arms, the horned eye, the other eye and the spout below them.
    melt(web, 0.16, 0);
    melt(bag, 0.1, 0);
    melt(limb(x, y, z, 0.02, 0.28, 1.08, 0.5, 0.32, 1.4, 0.24, 0.14), 0.16, 0);
    carve(egg(x + 0.6, y - 0.06, z - 1.0, 0.2, 0.1, 0.17), 0.06, 1);
    add(limb(x, y, z, -0.42, 0.14, 0.98, -0.52, 0.0, 1.08, 0.1, 0.075), 0);
    add(egg(x + 0.14, y - 0.2, z - 1.3, 0.09, 0.08, 0.08), 4);
  }
  return dist();
};
const RINGED_SPOTS = [[-0.46, 0.42], [-0.3, 0.78], [0.1, 0.6], [-0.95, 0.5], [-0.8, -0.14], [-0.14, -0.28], [-0.58, -0.76], [0.5, 0.02], [0.3, -0.58], [0.76, -0.62], [0.86, 0.06], [0.72, 0.62], [0.06, 0.96]].map(([a, b]) => { let z = 1.8; while (z > 0.1 && ringedShape(a, b, z) > 0.004) z -= 0.004; return [a, b, z]; });
found('apostle-blue-ringed-octopus', 'body base ring dark eye', { eye: 'dark' }, (x, y, z) => {
  const d = ringedShape(x, y, z);
  if (d < 0.04) for (let i = 0; i < RINGED_SPOTS.length; i++) {
    const p = RINGED_SPOTS[i], X = x - p[0], Y = y - p[1], Z = z - p[2], r = X * X + Y * Y + Z * Z;
    if (r < 0.029) paint(-1, r > 0.0156 || r < 0.002 ? 3 : 2);
  }
  return d;
}, { step: 0.7, list: [
  ['White', { body: '#e4e4e4', base: coat('#3a2824'), ring: '#2f78b8', dark: '#1c2430' }],
  ['Yellow', { body: '#d6c01c', base: coat('#3a2824'), ring: '#2f78a8', dark: '#1c2430' }],
  ['Red', { body: '#c4281c', base: coat('#3a2824'), ring: '#2f88a0', dark: '#1c2430' }],
  ['Crimson', { body: '#c23a54', base: coat('#3a2824'), ring: '#5aa8c8', dark: '#1c2430' }],
  ['Green', { body: '#48c63c', base: coat('#3a2824'), ring: '#2f78b8', dark: '#1c2430' }],
  ['Blue', { body: '#1f9cc8', base: coat('#3a2824'), ring: '#2a6c9c', dark: '#1c2430' }],
  ['Purple', { body: '#6e4ab8', base: coat('#3a2824'), ring: '#3a9cc4', dark: '#1c2430' }],
] });

// --- Awekeys: Lords of Wild Ice ------------------------------------------
// Seven golden animal heads on a plain tapered block: reindeer, wolf, wildcat, eagle, horse, tiger and ram. The block and the
// necks are lower than on the real ones, which stand almost three keys high. Part 1 is the same gold in the hollows.
const iceFoot = (x, y, z) => { begin(); add(cap(x, y, z, 0.7, 0.03, 0, 0.55), 0); return ball(x, y, (z - 1.1) * 1.0, 1.05); };
/** One head: `draw(ax, v, n, x, y, z)` with v up the face and n out of it, which looks up by 30 degrees from (0, cy, cz). */
const iceHead = (cy, cz, draw) => (x, y, z) => {
  const far = iceFoot(x, y, z);
  if (far > 0.3) return min(dist(), far);
  if (z > 0.3) draw(abs(x), (z - cz) * 0.87 + (y - cy) * 0.5, (z - cz) * 0.5 - (y - cy) * 0.87, x, y, z);
  return dist();
};
/** A pointed ear, hollow in front, from (a, b) on the head to the tip at (c, d). */
const iceEar = (ax, v, n, a, b, c, d, r) => {
  melt(limb(ax, v, n * 1.25, a, b, 0, c, d, -0.02, r, 0.025), 0.05, 0);
  carve(limb(ax, v, n, a + 0.02, b + 0.06, r * 0.95, lerp(a, c, 0.85), lerp(b, d, 0.85), 0.05, r * 0.72, 0.02), 0.03, 1);
};
/** A slanting eye under a brow. */
const iceEye = (ax, v, n, ex, ev, en, r) => {
  const a = (ax - ex) * 0.93 + (v - ev) * 0.36, b = (v - ev) * 0.93 - (ax - ex) * 0.36;
  carve(egg(a, b, n - en - 0.04, r * 1.5, r * 0.75, r * 1.2), 0.02, 1);
  add(egg(a, b, n - en + 0.03, r * 0.65, r * 0.5, r * 0.65), 0);
  melt(limb(a, b, n - en, -r * 1.5, r * 0.75, 0.05, r * 1.3, r * 1.15, -0.05, 0.05), 0.04, 0);
};
const ICE_BEAM = [0.12, 0.06, 1.08, 0.075, 0.38, 0.2, 1.24, 0.07, 0.62, 0.24, 1.44, 0.065, 0.72, 0.2, 1.62, 0.055, 0.68, 0.14, 1.84, 0.035];
const ICE_TINES = [[0.16, 0.04, 1.1, 0.055, 0.22, -0.26, 1.34, 0.032], [0.42, 0.21, 1.27, 0.055, 0.54, -0.06, 1.46, 0.032], [0.62, 0.24, 1.44, 0.06, 0.98, 0.16, 1.54, 0.032], [0.72, 0.2, 1.62, 0.05, 0.94, 0.12, 1.76, 0.03]];
const iceReindeer = iceHead(0.08, 0.86, (ax, v, n, x, y, z) => {
  add(limb(x, y, z, 0, 0.1, 0.5, 0, 0.12, 0.86, 0.48, 0.4), 0);
  melt(egg(x, v - 0.04, n, 0.39, 0.35, 0.4), 0.08, 0);
  melt(limb(x, v, n, 0, 0.0, 0.2, 0, -0.16, 0.64, 0.31, 0.19), 0.08, 0);
  melt(egg(x, v + 0.18, n - 0.7, 0.23, 0.18, 0.15), 0.05, 0);
  carve(egg(ax - 0.1, v + 0.12, n - 0.85, 0.05, 0.05, 0.06), 0.02, 1);
  carve(max(abs(v + 0.26 - 0.1 * (0.8 - n)) - 0.02, 0.5 - n), 0.02, 1);
  carve(egg(ax - 0.34, v - 0.06, n - 0.24, 0.1, 0.12, 0.14), 0.04, 1);
  add(ball(ax - 0.29, v - 0.06, n - 0.25, 0.09), 0);
  add(egg((ax - 0.56) * 0.97 + (z - 1.04) * 0.24, y - 0.12, (z - 1.04) * 0.97 - (ax - 0.56) * 0.24, 0.22, 0.05, 0.11), 0);
  carve(egg((ax - 0.58) * 0.97 + (z - 1.04) * 0.24, y - 0.04, (z - 1.04) * 0.97 - (ax - 0.58) * 0.24, 0.15, 0.05, 0.06), 0.02, 1);
  if (z > 0.95) {
    let d = tube(ax, y, z, ICE_BEAM);
    for (let i = 0; i < 4; i++) { const t = ICE_TINES[i]; d = smin(d, limb(ax, y, z, t[0], t[1], t[2], t[4], t[5], t[6], t[3], t[7]), 0.05); }
    melt(d, 0.05, 0);
  }
});
const iceWolf = iceHead(0.12, 1.08, (ax, v, n, x, y, z) => {
  add(limb(x, y, z, 0, 0.12, 0.5, 0, 0.16, 1.0, 0.54, 0.44), 0);
  melt(egg(x, v - 0.06, n - 0.02, 0.5, 0.42, 0.46), 0.08, 0);
  // Fur that stands out from the cheeks.
  melt(min(limb(ax, v, n, 0.3, 0.02, 0.15, 0.66, -0.06, -0.04, 0.22, 0.05), limb(ax, v, n, 0.28, -0.16, 0.12, 0.56, -0.36, 0.0, 0.2, 0.05)), 0.06, 0);
  melt(limb(x, v, n, 0, 0.02, 0.3, 0, -0.08, 0.84, 0.25, 0.15), 0.08, 0);
  add(limb(x, v, n, 0, -0.26, 0.25, 0, -0.42, 0.66, 0.18, 0.1), 0);
  carve(max(egg(x, v + 0.24, n - 0.6, 0.15, 0.09, 0.3), -1), 0.03, 1);
  add(egg(x, v + 0.03, n - 0.95, 0.09, 0.07, 0.07), 1);
  add(min(limb(ax, v, n, 0.1, -0.16, 0.86, 0.09, -0.32, 0.87, 0.045, 0.012), limb(ax, v, n, 0.07, -0.36, 0.7, 0.07, -0.24, 0.72, 0.035, 0.012)), 0);
  iceEye(ax, v, n, 0.23, 0.14, 0.42, 0.1);
  iceEar(ax, v, n, 0.3, 0.26, 0.4, 0.84, 0.19);
});
/** Three pointed tufts of fur down each cheek. */
const iceRuff = (ax, v, n, w) => min(limb(ax, v, n, 0.4, 0.08, 0.0, w - 0.06, -0.04, -0.1, 0.24, 0.08), limb(ax, v, n, 0.36, -0.14, 0.05, w - 0.08, -0.32, -0.04, 0.24, 0.08), limb(ax, v, n, 0.26, -0.34, 0.08, w - 0.24, -0.58, 0.06, 0.22, 0.07));
/** The open mouth of a big cat: bridge, two lips, nose, jaw and four fangs. */
const iceMaw = (ax, v, n, x, k) => {
  melt(limb(x, v, n, 0, 0.16, 0.36, 0, 0.0, 0.58, 0.17, 0.15), 0.08, 0);
  melt(egg(ax - 0.14, v + 0.06, n - 0.52, 0.19, 0.13, 0.17), 0.05, 0);
  melt(egg(x, v + 0.42, n - 0.42, 0.24, 0.13, 0.2), 0.06, 0);
  carve(egg(x, v + 0.26, n - 0.62, 0.2 * k, 0.12 * k, 0.3), 0.03, 1);
  add(egg(x, v - 0.05, n - 0.7, 0.09, 0.055, 0.06), 1);
  add(min(limb(ax, v, n, 0.13 * k, -0.14, 0.6, 0.12 * k, -0.34, 0.63, 0.05 * k, 0.012), limb(ax, v, n, 0.1 * k, -0.4, 0.56, 0.1 * k, -0.27, 0.58, 0.04 * k, 0.012)), 0);
};
const iceWildcat = iceHead(0.1, 1.08, (ax, v, n, x, y, z) => {
  add(limb(x, y, z, 0, 0.1, 0.5, 0, 0.14, 1.0, 0.56, 0.5), 0);
  melt(egg(x, v - 0.06, n - 0.02, 0.54, 0.44, 0.44), 0.08, 0);
  melt(iceRuff(ax, v, n, 0.74), 0.05, 0);
  iceMaw(ax, v, n, x, 1);
  iceEye(ax, v, n, 0.24, 0.16, 0.4, 0.11);
  iceEar(ax, v, n, 0.4, 0.24, 0.62, 0.7, 0.2);
});
const iceTiger = iceHead(0.1, 1.08, (ax, v, n, x, y, z) => {
  add(limb(x, y, z, 0, 0.1, 0.5, 0, 0.14, 1.0, 0.58, 0.52), 0);
  melt(egg(x, v - 0.06, n - 0.02, 0.56, 0.5, 0.46), 0.08, 0);
  melt(iceRuff(ax, v, n, 0.7), 0.08, 0);
  iceMaw(ax, v, n, x, 1.25);
  iceEye(ax, v, n, 0.25, 0.2, 0.42, 0.1);
  const e = hypot(ax - 0.52, v - 0.42) - 0.15;
  melt(smax(e, abs(n - 0.02) - 0.08, 0.06), 0.04, 0);
  carve(max(e + 0.06, 0.04 - n), 0.03, 1);
  // Stripes over the forehead and the cheeks.
  if (dist() < 0.06) carve(max(min(line(ax, v, 0, 0.34, 0.14, 0.42, 0.018), line(ax, v, 0, 0.46, 0.16, 0.55, 0.018), line(ax, v, 0.44, 0.0, 0.6, 0.06, 0.018), line(ax, v, 0.42, -0.14, 0.58, -0.12, 0.018)), -dist() - 0.03, -n), 0.02, 1);
});
const iceEagle = iceHead(0.08, 1.12, (ax, v, n, x, y, z) => {
  add(limb(x, y, z, 0, 0.12, 0.5, 0, 0.12, 1.1, 0.6, 0.48), 0);
  melt(egg(x, y - 0.02, z - 1.3, 0.47, 0.54, 0.4), 0.12, 0);
  // Feathers, which overlap downwards all round the neck and end on the crown.
  if (dist() < 0.08 && z > 0.6) swell(smooth(0.6, 0.68, z) * (1 - smooth(1.42, 1.62, z)) * smooth(-0.5, -0.3, y + 0.5 * max(0, 1.1 - z)) * (0.075 * scales(atan2(x, 0.1 - y) * 0.55, z, 0.19, 0.17) - 0.045));
  // The hooked beak with the line of the mouth, and the eyes under heavy brows.
  add(tube(ax * 1.12, y, z, [0, -0.36, 1.3, 0.25, 0, -0.64, 1.26, 0.23, 0, -0.85, 1.12, 0.15, 0, -0.94, 0.84, 0.03]), 0);
  carve(max(abs(z - 1.15 + 0.12 * (y + 0.7)) - 0.022, y + 0.32, -0.8 - y), 0.02, 1);
  carve(egg(ax - 0.44, y + 0.28, z - 1.29, 0.13, 0.19, 0.11), 0.03, 1);
  add(ball(ax - 0.365, y + 0.3, z - 1.29, 0.095), 0);
  melt(limb(ax, y, z, 0.17, -0.46, 1.42, 0.42, -0.04, 1.43, 0.09, 0.06), 0.05, 0);
});
const ICE_MANE = [[0.02, 0.26, 1.5, 0.06, 0.54, 1.52, 0.02, 0.66, 1.66], [-0.04, 0.36, 1.34, -0.1, 0.66, 1.28, -0.06, 0.82, 1.42], [0.05, 0.4, 1.12, 0.12, 0.74, 1.02, 0.08, 0.92, 1.16], [-0.05, 0.42, 0.92, -0.12, 0.74, 0.8, -0.08, 0.92, 0.92], [0.04, 0.4, 0.72, 0.08, 0.7, 0.62, 0.04, 0.86, 0.7]];
const iceHorse = iceHead(-0.05, 1.3, (ax, v, n, x, y, z) => {
  add(limb(x * 1.2, y, z, 0, 0.12, 0.5, 0, 0.16, 1.24, 0.5, 0.34) * 0.9, 0);
  // The long head: a deep jaw, a brow, and a soft square muzzle with open nostrils.
  melt(egg(x, y + 0.02, z - 1.32, 0.25, 0.34, 0.3), 0.06, 0);
  melt(limb(x, y, z, 0, -0.1, 1.36, 0, -0.6, 1.02, 0.25, 0.17), 0.06, 0);
  melt(egg(x, y + 0.72, z - 0.96, 0.21, 0.19, 0.18), 0.05, 0);
  melt(limb(ax, y, z, 0.15, 0.0, 1.5, 0.17, -0.24, 1.4, 0.1, 0.07), 0.04, 0);
  carve(egg(ax - 0.15, y + 0.86, z - 1.02, 0.06, 0.07, 0.06), 0.02, 1);
  carve(max(abs(z - 0.88 + 0.35 * (y + 0.7)) - 0.02, y + 0.56), 0.02, 1);
  carve(egg(ax - 0.28, y + 0.16, z - 1.37, 0.08, 0.12, 0.08), 0.03, 1);
  add(egg(ax - 0.22, y + 0.17, z - 1.37, 0.07, 0.08, 0.065), 0);
  add(limb(ax, y, z, 0.16, 0.16, 1.54, 0.23, 0.1, 1.78, 0.085, 0.02), 0);
  // The mane: a crest along the neck with locks that curl up at their ends, and a forelock.
  if (y > -0.4) {
    let d = tube(x, y, z, [0, -0.2, 1.6, 0.05, 0, -0.02, 1.7, 0.12, 0, 0.18, 1.62, 0.15, 0, 0.36, 1.36, 0.16, 0, 0.44, 1.0, 0.16, 0, 0.44, 0.6, 0.16]);
    for (let i = 0; i < 5; i++) { const m = ICE_MANE[i]; d = smin(d, min(limb(x, y, z, m[0], m[1], m[2], m[3], m[4], m[5], 0.16, 0.13), limb(x, y, z, m[3], m[4], m[5], m[6], m[7], m[8], 0.13, 0.02)), 0.03); }
    add(d, 0);
  }
});
/** The horn as a smooth path of short pieces: x, y, z, radius and the way along it. */
const ICE_HORN = (() => {
  const c = [[0.12, -0.04, 1.4, 0.18], [0.36, 0.2, 1.59, 0.2], [0.64, 0.46, 1.52, 0.19], [0.82, 0.56, 1.22, 0.175], [0.9, 0.38, 0.93, 0.15], [0.95, 0.06, 0.85, 0.11], [1.0, -0.18, 0.98, 0.07], [1.05, -0.24, 1.18, 0.02]], out = [];
  for (let i = 0; i < 7; i++) for (let k = 0; k < 2; k++) {
    const t = k / 2, p = c[max(0, i - 1)], q = c[i], u = c[i + 1], w = c[min(7, i + 2)];
    out.push(q.map((_, j) => q[j] + 0.5 * t * (u[j] - p[j] + t * (2 * p[j] - 5 * q[j] + 4 * u[j] - w[j] + t * (3 * (q[j] - u[j]) + w[j] - p[j])))));
  }
  out.push(c[7]);
  let s = 0;
  return out.map((p, i) => { if (i) s += hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1], p[2] - out[i - 1][2]); return [...p, s]; });
})();
const iceRam = iceHead(0.02, 1.2, (ax, v, n, x, y, z) => {
  add(limb(x, y, z, 0, 0.14, 0.5, 0, 0.12, 1.1, 0.46, 0.34), 0);
  melt(egg(x, y - 0.02, z - 1.26, 0.34, 0.36, 0.3), 0.06, 0);
  melt(limb(x, y, z, 0, -0.08, 1.24, 0, -0.62, 0.94, 0.28, 0.17), 0.06, 0);
  melt(egg(x, y + 0.72, z - 0.88, 0.19, 0.15, 0.15), 0.05, 0);
  carve(egg(ax - 0.1, y + 0.85, z - 0.92, 0.045, 0.05, 0.045), 0.02, 1);
  carve(max(abs(z - 0.8 + 0.3 * (y + 0.7)) - 0.018, y + 0.55), 0.02, 1);
  carve(egg(ax - 0.31, y + 0.14, z - 1.28, 0.08, 0.12, 0.09), 0.03, 1);
  add(egg(ax - 0.27, y + 0.14, z - 1.27, 0.07, 0.085, 0.07), 0);
  add(egg(ax - 0.52, y - 0.12, z - 1.16, 0.2, 0.07, 0.09), 0);
  // The horns, ringed with fine grooves: s is the way along them.
  const near = ball(ax - 0.62, y - 0.16, z - 1.2, 0.72);
  if (near > dist()) return;
  if (near > 0.25) { add(near, 0); return; }
  let d = 9, s = 0;
  for (let i = 0; i < 14; i++) {
    const a = ICE_HORN[i], b = ICE_HORN[i + 1], px = ax - a[0], py = y - a[1], pz = z - a[2], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz)), qx = px - dx * t, qy = py - dy * t, qz = pz - dz * t, c = sqrt(qx * qx + qy * qy + qz * qz) - lerp(a[3], b[3], t);
    if (c < d) { d = c; s = lerp(a[4], b[4], t); }
  }
  const g = s < 2.1 ? min(1, abs(s / 0.15 - round(s / 0.15)) * 5) : 1;
  add(d + 0.03 * (1 - g), 0);
  paint(g < 0.5 && d < dist() + 0.04 ? -1 : 1, 1);
});
found('awekeys-lords-of-wild-ice', 'body deep', { deep: 'body' }, iceReindeer, {
  step: 0.6,
  shapes: {
    wolf: { map: iceWolf, step: 0.65, of: (name) => name.startsWith('Wolf') }, wildcat: { map: iceWildcat, step: 0.65, of: (name) => name.startsWith('Wildcat') },
    eagle: { map: iceEagle, step: 0.6, of: (name) => name.startsWith('Eagle') }, horse: { map: iceHorse, step: 0.65, of: (name) => name.startsWith('Horse') },
    tiger: { map: iceTiger, step: 0.65, of: (name) => name.startsWith('Tiger') }, ram: { map: iceRam, step: 0.6, of: (name) => name.startsWith('Ram') },
  },
  list: ['Reindeer (Runa)', 'Wolf (Zander)', 'Wildcat (Lysa)', 'Eagle (Eldric)', 'Horse (Haden)', 'Tiger (Tyson)', 'Ram (Glen)'].map((name) => [name, { body: GOLD, deep: shiny('#8a5a1c') }, 'Brass, 18K gold plating']),
});
