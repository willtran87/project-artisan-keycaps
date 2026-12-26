// Caps that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, swell, dist, clamp, smax, smin, ball, egg, box, limb, cap } from '../../render/sdf.js';
import { raise, sink } from '../models/models14.js';
import { noise } from '../../render/noise.js';
import { paw, pointEar } from '../parts.js';
import { metal, sunk, raised, arc, edge, spun, star, disc, line, poly, rect, anod, shiny, STEEL } from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, round, PI } = Math;

// --- Salvun: HI! VIZ --------------------------------------------------------
// Rough aluminium with a clear plate let into its top, four hex screws in the corners of it, and a polished "Hi!" between.

const HI = [
  [-0.26, 0.23, -0.17, 0.23, -0.2, 0.05, -0.11, 0.05, -0.08, 0.23, 0.02, 0.23, -0.03, -0.22, -0.12, -0.22, -0.1, -0.05, -0.19, -0.05, -0.22, -0.22, -0.31, -0.22],
  [0.07, 0.05, 0.16, 0.05, 0.13, -0.22, 0.04, -0.22], [0.25, 0.23, 0.34, 0.23, 0.315, -0.04, 0.225, -0.04],
];
found('salvun-hi-viz', 'body plate groove well screw letters', { groove: 'plate', well: 'plate', letters: 'screw' }, metal((u, v) => {
  const field = rect(u, v, 0.54, 0.675, 0.16);
  if (field > 0.05) return;
  sunk(field, 1, 0.02);
  const a = abs(u) - 0.37, b = abs(v) - 0.505, hole = hypot(a, b);
  sunk(max(field, -a - 0.19, -b - 0.19, hypot(min(a, 0), min(b, 0)) - 0.19), 3, 0.09);
  raised(max(hole - 0.155, 0.095 - max(abs(a) * 0.866 + abs(b) * 0.5, abs(b))), 4, -0.01, 0.03);
  if (abs(u) < 0.45 && abs(v) < 0.35) {
    const hi = min(poly(u, v, HI[0]), poly(u, v, HI[1]), poly(u, v, HI[2]), disc(u - 0.135, v - 0.165, 0.065), disc(u - 0.255, v + 0.155, 0.065));
    sunk(hi - 0.055, 2, 0.05);
    raised(hi, 5, 0.01, 0.02);
  }
}, { high: 1.12, dish: 0, tilt: 0.02, edge: 0.03, corner: 0.24 }), {
  list: ['Round 1', 'R2'].map((n) => [n, { body: { ...anod('#b9bbbe'), flake: '#e6e8ea', density: 0.2 }, plate: '#7d8084', groove: '#585b5f', well: '#34363a', screw: STEEL, letters: shiny('#dcdee2') }, 'Rough and polished aluminium, clear polycarbonate']),
});

// --- RPTR Keys: Ecto --------------------------------------------------------
// A plain key in ghostly see-through green. Low on its back is the small X of the maker.
found('rptr-ecto', 'body', {}, metal(() => {}, {
  sides: (x, y, z) => { if (y > 0.6) raise(max(min(line(abs(x), z, 0, 0.4, 0.14, 0.54, 0.05), line(abs(x), z, 0, 0.4, 0.14, 0.26, 0.05)), 0.6 - y), 0.05, 0); },
}), { list: [['Ecto', { body: { c: '#84ae88', clear: 0.6 } }]] });

// --- Sandun: Chuing ---------------------------------------------------------
// A small animal with two thick ears, the right one folded over, a wide face, and two paws held up beside something it likes: the steering
// wheel of the green car it sits in, a strawberry, a cherry blossom or a peach. The first two look out of a window and have wheels on their sides.
const SPARK = star(5, 0.12, 0.06), HUB = star(5, 0.13, 0.065);
const PETALS = (p, q, r) => { let a = atan2(p, q); const s = (2 * PI) / 5; a -= s * round(a / s); const h = hypot(p, q); return hypot(h * sin(a) * 0.95, h * cos(a) - r * 0.6) - r * 0.43; };
const chuing = (holds) => (x, y, z) => {
  const ax = abs(x), car = holds === 'wheel' || holds === 'berry';
  begin();
  add(cap(x, y, z, 0.72, 0.26, 0, 1.1), 0);
  if (dist() > 0.95) return dist() - 0.7;
  melt(egg(x, y - 0.1, z - 0.82, 0.72, 0.72, 0.38), 0.2, 0);
  if (z > 0.55 && dist() < 0.25) {
    const s = y + 0.05;
    if (car) {
      const w = disc(x, s, 0.58, 0.37);
      raise(edge(w - 0.06, 0.05), 0.045, 0, 0.05);
      sink(w, 0.02, 5);
      if (y < -0.3) sink(max(min(line(ax, z, 0.3, 0.6, 1, 0.6, 0.016), line(ax, z, 0.3, 0.6, 0.25, 0.86, 0.016)), z - 0.86), 0.03, 0);
      else if (y < 0.9 && z < 0.9) sink(abs(z - 0.6 + (y + 0.3) * 0.06) - 0.016, 0.03, 0);
    }
    if (holds === 'berry') raise(poly(x - 0.25, s - 0.12, SPARK) - 0.01, 0.04, 7);
    raise(disc(holds === 'berry' ? x + 0.25 : ax - 0.25, s - 0.1, 0.065, 0.08), 0.045, 6);
    add(egg(ax - 0.1, s + 0.03, z - 1.19, 0.125, 0.09, 0.09), 9);
    add(egg(x, s - 0.07, z - 1.2, 0.055, 0.045, 0.06), 8);
    const lash = holds === 'blossom' ? min(line(ax, s, 0.38, 0.04, 0.38, -0.09, 0.032), line(ax, s, 0.48, 0.06, 0.48, -0.07, 0.032), line(ax, s, 0.58, 0.08, 0.58, -0.05, 0.032))
      : min(line(ax, s, 0.36, 0.01, 0.48, 0.045, 0.035), line(ax, s, 0.36, -0.12, 0.47, -0.15, 0.035));
    raise(lash, 0.035, x < 0 ? 10 : 11);
  }
  // the ears lean back a little: v runs up along them, d out of their front
  const v = (y - 0.62) * 0.5 + (z - 1.3) * 0.866, d = (z - 1.3) * 0.5 - (y - 0.62) * 0.866;
  const ears = z > 0.8 ? box(x, y - 0.75, z - 1.35, 0.92, 0.5, 0.48) : 1;
  if (ears > 0.12) add(ears, 0);
  else {
    const p = x + 0.41, a = x - 0.43, r = a * 0.8 + v * 0.6, t = v * 0.8 - a * 0.6;
    melt(egg(p, v + 0.02, d, 0.33, 0.43, 0.24), 0.04, 1);
    add(egg(p - 0.04, v - 0.03, d - 0.21, 0.125, 0.215, 0.08), 3);
    melt(egg(r - 0.04, t - 0.06, d - 0.02, 0.4, 0.31, 0.28), 0.04, 2);
    add(egg((a - 0.13) * 0.85 + (v + 0.02) * 0.52, (v + 0.02) * 0.85 - (a - 0.13) * 0.52, d - 0.25, 0.19, 0.1, 0.09), 4);
  }
  const held = y < -0.2 && z > 0.6 ? box(x, y + 0.68, z - 0.97, 0.8, 0.3, 0.32) : 1;
  if (held > 0.1) add(held, 0);
  else {
    // the paws and what is between them lie on the rounded front edge of the top: q runs up, n out of it
    const q = (y + 0.62) * 0.78 + (z - 0.95) * 0.62, n = (z - 0.95) * 0.78 - (y + 0.62) * 0.62;
    const u = ax - 0.52, a = u * 0.85 + q * 0.5, b = q * 0.85 - u * 0.5;
    add(egg(a, b, n, 0.2, 0.235, 0.12), 12);
    if (n > 0) {
      const bean = x < 0 ? 13 : 14;
      add(egg(a, b + 0.08, n - 0.1, 0.085, 0.075, 0.06), bean);
      add(min(egg(a, b - 0.12, n - 0.08, 0.042, 0.055, 0.06), egg(abs(a) - 0.105, b - 0.05, n - 0.075, 0.04, 0.052, 0.06)), bean);
    }
    const w = q - 0.0, h = hypot(x, w);
    if (holds === 'wheel') {
      add(hypot(h - 0.19, n - 0.06) - 0.042, 15);
      add(smax(min(line(ax, w, 0, 0, 0.18, 0.03, 0.035), line(x, w, 0, 0, 0, -0.18, 0.035), h - 0.065), abs(n - 0.06) - 0.025, 0.02), 15);
      paint(max(h - 0.15, n - 0.03), 19);
    } else if (holds === 'berry') {
      add(egg(x - 0.055, w, n - 0.02, 0.155, 0.105, 0.1), 15);
      add(smax(min(disc(x + 0.13, abs(w) - 0.06, 0.055), disc(x + 0.16, w, 0.05), disc(x + 0.1, w, 0.05)), abs(n - 0.02) - 0.06, 0.03), 16);
    } else if (holds === 'blossom') {
      add(smax(PETALS(x, w + 0.02, 0.25), abs(n) - 0.09, 0.05), 15);
      paint(max(h - 0.17, abs(sin(atan2(x, w + 0.02) * 2.5)) * h - 0.028, 0.04 - h), 16);
    } else {
      add(smin(egg(ax - 0.07, w + 0.02, n - 0.02, 0.14, 0.18, 0.14), egg(x, w + 0.15, n, 0.05, 0.06, 0.08), 0.05), 15);
      add(min(egg(x + 0.09, w - 0.16, n - 0.07, 0.075, 0.045, 0.06), egg((x - 0.06) * 0.9 + (w - 0.2) * 0.4, (w - 0.2) * 0.9 - (x - 0.06) * 0.4, n - 0.07, 0.1, 0.045, 0.06)), 16);
    }
  }
  if (car && ax > 0.6 && box(ax - 0.86, y - 0.2, z - 0.62, 0.16, 0.25, 0.25) < 0.15) {
    const a = y - 0.2, b = z - 0.62, h = hypot(a, b), m = x < 0 ? 17 : 18;
    add(smax(h - 0.23, abs(ax - 0.84 + b * 0.2) - 0.11, 0.05), m);
    if (holds === 'wheel') paint(max(h - 0.165, 0.05 - h, 0.022 - h * abs(sin(atan2(a, b) * 4)), 0.9 - ax - b * 0.2), 19);
    else if (h < 0.2) sink(poly(a, b, HUB), 0.03, m);
  }
  return dist();
};
const GREEN = '#22393a', TAN = '#dcc48a', WHITE = '#f2f3f1';
found('sandun-chuing', 'body earL earR innerL innerR face eye star nose muzzle whiskL whiskR paw beanL beanR gift leaf tyreL tyreR gap', {
  earL: 'body', earR: 'body', innerR: 'innerL', face: 'body', star: 'eye', muzzle: 'face', whiskR: 'whiskL', paw: 'face', beanR: 'beanL', leaf: 'gift', tyreR: 'tyreL', gap: 'body',
}, chuing('wheel'), {
  step: 0.8,
  shapes: { berry: { map: chuing('berry'), step: 0.8, of: (n) => n === 'Future Funk' }, blossom: { map: chuing('blossom'), step: 0.8, of: (n) => n === 'Noel' }, peach: { map: chuing('peach'), step: 0.8, of: (n) => n === 'Velvet Sweet Peach' } },
  list: [
    ['Future Funk', { body: '#33283a', innerL: '#d6d63e', face: WHITE, eye: '#2b2440', star: '#ece34a', nose: '#f79cca', muzzle: '#fafafa', whiskL: '#eed8de', whiskR: '#bfe3e6', beanL: '#f486be', gift: '#f49acb', leaf: '#ccd23f', tyreL: '#a9ced2', tyreR: '#f4d9e8' }],
    ['BRG White', { body: GREEN, innerL: TAN, face: WHITE, eye: '#26262b', nose: TAN, muzzle: '#fafafa', whiskL: TAN, beanL: TAN, gift: TAN, tyreL: '#2c2a2e', gap: '#15211f' }],
    ['BRG Beige', { body: GREEN, innerL: TAN, face: TAN, eye: GREEN, nose: GREEN, muzzle: '#e4cd96', whiskL: GREEN, paw: TAN, beanL: GREEN, gift: TAN, tyreL: TAN, gap: '#15211f' }],
    ['Velvet Sweet Peach', { body: '#f3f0ee', earL: '#c6cf68', earR: '#e07f8a', innerL: '#fafafa', eye: '#1c1c20', nose: '#eba9a9', muzzle: '#fcfcfc', whiskL: '#eeaaa6', paw: '#fcfcfc', beanL: '#cbd464', beanR: '#eda6a4', gift: '#f0aaa6', leaf: '#dfe08e' }],
    ['Noel', { body: '#e9eeee', earL: '#8fcbdd', earR: '#d96f86', innerL: '#e88ca4', innerR: '#f0ecee', eye: '#157fdb', nose: '#e0707c', muzzle: '#fafbfb', whiskL: '#efa9b6', paw: '#fafafa', beanL: '#dc2a38', gift: '#ea91a2', leaf: '#c65a70' }],
  ],
});

// --- Sandun: the wolf suit --------------------------------------------------
// A shaggy wolf's head pulled over the key like a hood: ears in the far corners, ruffs of fur on both sides, a snout with hanging lips over the
// middle, and under it a round opening with the face of whoever wears it. Two caps share it. q runs up along that face and n out of it.
const RUFF = [[0.6, 0.42, 1.0, 0.9, 0.38, 1.03], [0.62, 0.22, 1.0, 0.99, 0.12, 0.98], [0.64, 0.02, 0.97, 1.03, -0.14, 0.88], [0.62, -0.16, 0.93, 0.95, -0.36, 0.77], [0.56, 0.1, 1.1, 0.82, -0.02, 1.09], [0.55, -0.08, 1.06, 0.8, -0.22, 1.0]];
const wolf = (x, y, z, lip) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.76, 0.24, 0, 1.0), 0);
  if (dist() > 0.95) return false;
  if (dist() < 0.05) swell(0.035 * (noise(x * 13, y * 13, z * 9, 5) - 0.5));
  if (z < 0.4) return true;
  melt(egg(x, y - 0.32, z - 0.95, 0.72, 0.56, 0.31), 0.14, 0);
  const far = box(ax - 0.8, y - 0.03, z - 0.93, 0.38, 0.62, 0.32);
  if (far > 0.12) add(far, 0);
  else for (const t of RUFF) melt(limb(ax, y, z, t[0], t[1], t[2], t[3], t[4], t[5], 0.135, 0.045), 0.03, 0);
  const back = box(ax - 0.72, y - 0.78, z - 1.18, 0.32, 0.32, 0.36);
  if (back > 0.12) add(back, 0);
  else {
    pointEar(ax, y, z, 0.66, 0.68, 1.04, 0.235, 0.4, 0.2, 0, 0);
    const e = (y - 0.68) * 0.5 + (z - 1.04) * 0.866;
    if (e > 0.03) paint(max((abs(ax - 0.66 - 0.2 * e) - 0.235 * (1 - e / 0.4)) * 0.82 + 0.045, (y - 0.68) * 0.866 - (z - 1.04) * 0.5), 1);
  }
  // furrows over the brow, and the snout
  if (z > 1 && y > 0.05 && dist() < 0.15) for (let k = 0; k < 3; k++) carve(abs(hypot(ax - 0.45, y - 0.4) - 0.3 - k * 0.11) - 0.004 + max(0, ax - 0.4), 0.05);
  const q = (y + 0.45) * 0.8 + (z - 0.98) * 0.6, n = (z - 0.98) * 0.8 - (y + 0.45) * 0.6;
  const rim = n > -0.3 && y < 0.1 ? disc(x, q, 0.61, 0.42) : 1;
  if (abs(rim) < 0.25 && abs(n) < 0.3) {
    const a = atan2(x, q * 1.5);
    melt(hypot(rim, n + 0.03) - 0.085 - 0.025 * abs(sin(a * 11)) + max(0, q - 0.1) * 0.5, 0.05, 0);
  }
  const nose = box(x, y + 0.03, z - 1.18, 0.7, 0.4, 0.34);
  if (nose > 0.12) add(nose, 0);
  else {
    melt(limb(ax, y, z, 0.1, 0.12, 1.2, 0.24, -0.15, 1.16, 0.18, 0.17), 0.05, lip);
    melt(limb(ax, y, z, 0.24, -0.15, 1.16, 0.5, -0.24, 1.09, 0.17, 0.12), 0.05, lip);
    melt(ball(ax - 0.52, y + 0.27, z - 1.07, 0.14), 0.05, lip);
    carve(line(ax, y, 0.15, 0.1, 0.24, -0.04, 0.004) + max(0, 1.2 - z) * 2, 0.07);
    carve(line(ax, y, 0.24, -0.04, 0.42, -0.14, 0.004) + max(0, 1.15 - z) * 2, 0.07);
    add(smax(egg(x, y - 0.2, z - 1.36, 0.17, 0.12, 0.11), ax * 0.8 - (y - 0.03) * 0.6 - 0.06, 0.06), 2);
  }
  return true;
};

// --- Sandun: Skull ----------------------------------------------------------
// In the hood is a small round skull that frowns on one side, and below it lies a cross of two bones. The wolf has a four-pointed glint in each eye.
const bone = (x, z, a, b, c, d) => {
  const l = hypot(c - a, d - b), s = ((x - a) * (c - a) + (z - b) * (d - b)) / l, t = ((z - b) * (c - a) - (x - a) * (d - b)) / l;
  return max(abs(t) - 0.095 + 0.09 * abs((2 * s) / l - 1), abs(s - l / 2) - l / 2) - 0.012;
};
found('sandun-skull', 'body ear nose eye glint skull hole cross', { ear: 'skull', hole: 'eye' }, (x, y, z) => {
  if (!wolf(x, y, z, 0)) return dist() - 0.7;
  const ax = abs(x);
  if (z > 1) {
    const u = ax - 0.45, v = (y - 0.4) * 0.92 - (z - 1.24) * 0.39, w = (z - 1.24) * 0.92 + (y - 0.4) * 0.39;
    add(egg(u, v, w, 0.19, 0.215, 0.11), 3);
    const g = hypot(max(0.17 - abs(u), 0), max(0.19 - abs(v), 0));
    add(max(0.165 - g, abs(u) - 0.14, abs(v) - 0.165, abs(w - 0.08) - 0.05), 4);
  }
  const q = (y + 0.45) * 0.8 + (z - 0.98) * 0.6, n = (z - 0.98) * 0.8 - (y + 0.45) * 0.6;
  if (n > -0.3 && y < 0.2) {
    add(egg(x, q, n - 0.02, 0.58, 0.38, 0.17), 5);
    melt(min(egg(ax - 0.1, q + 0.36, n - 0.05, 0.12, 0.13, 0.08), egg(ax - 0.29, q + 0.31, n - 0.04, 0.1, 0.12, 0.075)), 0.05, 5);
    const eye = disc(ax - 0.23, q - 0.01, 0.105, 0.145);
    raise(max(line(x, q, 0.12, 0.09, 0.34, 0.175, 0.03), n - 0.3), 0.02, 5);
    sink(x < 0 ? eye : max(eye, q - 0.02 - x * 0.37 + 0.02), 0.035, 6);
    sink(poly(ax, q, [-0.01, -0.09, 0.05, -0.19, 0, -0.17]) - 0.012, 0.035, 6);
  }
  if (y < -0.6 && z < 0.8 && dist() < 0.2) raise(min(bone(x, z, -0.42, 0.13, 0.42, 0.58), bone(x, z, -0.3, 0.58, 0.36, 0.16)), 0.06, 7);
  return dist();
}, {
  step: 0.7,
  list: [
    ['OG', { body: '#a39aa2', nose: '#a95550', eye: '#1c1b1f', glint: '#f4f3f1', skull: '#f2f3f0', hole: { c: '#26262b', matte: true }, cross: '#efeee8' }],
    ['Noel', { body: '#9fdcda', ear: '#dba9b6', nose: '#e27f8e', eye: '#f1f3f3', glint: '#4aa3df', skull: '#f0f0ee', hole: { c: '#26262b', matte: true }, cross: '#d9a6b6' }],
  ],
});

// --- Sandun: Rooky ----------------------------------------------------------
// The same wolf suit, with big round glasses pushed up on it and a zip down the front. A cat looks out with slanting eyes, sticks out its tongue and
// holds up a finger of each paw.
found('sandun-rooky', 'body ear nose snout glasses face white pupil catnose tongue zip', { snout: 'body', catnose: 'pupil', white: 'face' }, (x, y, z) => {
  if (!wolf(x, y, z, 3)) return dist() - 0.7;
  const ax = abs(x);
  if (z > 0.95) {
    const u = ax - 0.45, v = (y - 0.4) * 0.92 - (z - 1.26) * 0.39, w = (z - 1.26) * 0.92 + (y - 0.4) * 0.39;
    add(min(hypot(hypot(u, v) - 0.19, w) - 0.075, limb(ax, y, z, 0.08, 0.38, 1.27, 0.27, 0.4, 1.27, 0.05)), 4);
  }
  const q = (y + 0.45) * 0.8 + (z - 0.98) * 0.6, n = (z - 0.98) * 0.8 - (y + 0.45) * 0.6;
  if (n > -0.3 && y < 0.2) {
    add(egg(x, q, n - 0.02, 0.56, 0.36, 0.17), 5);
    const [a, b] = spun(ax, q, 24, 0.27, 0.07);
    add(egg(a, b, n - 0.13, 0.17, 0.105, 0.06), 6);
    add(egg(a - 0.03, b, n - 0.17, 0.115, 0.07, 0.05), 7);
    melt(egg(ax - 0.075, q + 0.09, n - 0.18, 0.085, 0.07, 0.07), 0.02, 5);
    add(egg(x, q - 0.0, n - 0.22, 0.07, 0.05, 0.05), 8);
    add(limb(x, q, n, 0, -0.16, 0.18, 0, -0.23, 0.18, 0.065, 0.06), 9);
  }
  if (y < -0.5 && z > 0.25) {
    const a = ax - 0.66, b = (y + 0.86) * 0.45 + (z - 0.68) * 0.89, c = (z - 0.68) * 0.45 - (y + 0.86) * 0.89;
    add(egg(a, b, c, 0.185, 0.14, 0.12), 6);
    melt(min(ball(abs(a) - 0.115, b - 0.05, c - 0.03, 0.09), limb(a, b, c, 0, 0.02, 0.04, 0, 0.23, 0.04, 0.075, 0.06)), 0.03, 6);
  }
  if (y < -0.5 && ax < 0.2 && z < 0.8) {
    raise(max(ax - 0.06 - 0.012 * abs(sin(z * 26)), z - 0.74), 0.045, 10);
    raise(max(ax - 0.05 - (z - 0.4) * 0.14, abs(z - 0.53) - 0.13), 0.09, 10);
  }
  return dist();
}, {
  step: 0.7,
  list: [
    ['OG', { body: '#8d7c79', ear: '#434c63', nose: '#3a2226', snout: '#e6e6da', glasses: '#2b3448', face: '#dccabf', white: '#f3f2f0', pupil: '#1d1c20', tongue: '#cf3330', zip: '#cfcdc4' }],
    ['Noel Pink', { body: '#e69aae', ear: '#e0596e', nose: '#d64e62', glasses: '#8fd0da', face: '#e6eef0', white: '#eef4f5', pupil: '#2492dd', catnose: '#eb8b92', tongue: '#ec95a3', zip: '#d8414e' }],
  ],
});

// --- Sandun: Catsper --------------------------------------------------------
// A dark, tousled cat dressed up as a ghost: a white sheet with a knob on top and a wavy hem hangs over it, only the ears, the face
// and the claws look out, and it lifts the sheet with both paws.
found('sandun-catsper', 'body fur ear eye nose', {}, (x, y, z) => {
  const ax = abs(x);
  begin();
  // the sheet: a soft square dome that spreads towards the floor in folds
  const a = atan2(y, x), low = clamp(1 - z / 0.95), wave = low * low * 0.05 * sin(a * 9 + 0.6) + low * 0.025 * sin(a * 5);
  const R = 0.9 + 0.15 * low * low * low - 0.05 * clamp(z - 0.4), sq = (abs(x) ** 3.6 + abs(y) ** 3.6) ** (1 / 3.6);
  const side = (sq - R - wave) * 0.85, dome = egg(x, y - 0.06, max(z - 0.6, 0), 1.0, 1.0, 0.94) - max(0, 0.6 - z) * 0.5;
  add(smax(smax(side, dome, 0.12), 0.03 + 0.03 * sin(a * 9 + 0.6) - z, 0.03), 0);
  if (dist() > 0.75) return dist() - 0.45;
  if (z > 1.1) {
    melt(egg(x, y - 0.04, z - 1.52, 0.25, 0.29, 0.21), 0.06, 0);
    const v = (y - 0.08) * 0.3 + (z - 1.3) * 0.954, d = (z - 1.3) * 0.3 - (y - 0.08) * 0.954, u = ax - 0.55 - v * 0.12;
    carve(egg(u, v, d, 0.23, 0.2, 0.17), 0.05, 0);
    add(smax(hypot(max(abs(u) - 0.005, 0), max(v - 0.12, 0) * 0.55, d * 1.3) - 0.175, -v - 0.2, 0.03), 1);
    add(egg(u, v - 0.09, d - 0.13, 0.085, 0.14, 0.05), 2);
  }
  if (y < 0 && z > 0.3) {
    // the face lies behind an oval opening that leans back with the sheet
    const q = (z - 0.98) * 0.8 + (y + 0.8) * 0.6, n = -(y + 0.8) * 0.8 + (z - 0.98) * 0.6, w = disc(x, q, 0.6, 0.39);
    carve(max(w, -n - 0.16), 0.05, 0);
    const f = egg(x, q, n + 0.17, 0.64, 0.45, 0.2);
    if (f < 0.2) {
      const h = hypot(x, q * 1.4), t = (atan2(q * 1.4, x) * 10) / PI;
      add(f, 1);
      if (h > 0.3) carve(max(abs(sin(t * PI)) * h * 0.1 - 0.012, abs(h - 0.45 - 0.06 * sin(t * 2.6)) - 0.07, -f - 0.03), 0.02, 1);
      add(egg(ax - 0.28, q - 0.04, n - 0.0, 0.095, 0.1, 0.07), 3);
      add(egg(x, q + 0.05, n - 0.03, 0.06, 0.05, 0.05), 4);
      raise(arc(ax, q, 0.085, -0.1, 0.085, 180, 350, 0.018), 0.015, 3);
      for (const k of [0, 1, 2]) add(limb(ax, q, n, 0.46 + k * 0.035, -0.23 + k * 0.075, 0.0, 0.4 + k * 0.04, -0.2 + k * 0.085, 0.07, 0.035, 0.03), 3);
    }
    melt(limb(ax, y, z, 0.5, -0.8, 0.52, 0.34, -1.0, 0.6, 0.14, 0.13), 0.07, 0);
    if (z < 0.6) melt(limb(ax, y, z, 0.36, -0.98, 0.55, 0.42, -0.98, 0.1, 0.06, 0.05), 0.12, 0);
  }
  return dist();
}, { step: 0.65, list: [['OG', { body: '#e3e5de', fur: '#625d6d', ear: '#b9a9bd', eye: '#211e26', nose: '#d9d0de' }]] });

// --- Sandun: Sinnamon -------------------------------------------------------
// A fat little dog on its back: the ears at the far edge, the face in the middle of the top, a big round belly down the front, and two feet with their pads out.
const sinnamon = (bib) => (x, y, z) => {
  const ax = abs(x);
  begin();
  add(box(x, y - 0.02, z - 0.22, 0.98, 0.98, 0.56, 0.32), 0);
  if (dist() > 0.95) return dist() - 0.75;
  melt(egg(x, y + 0.2, z - 0.54, 1.02, 0.84, 0.62), 0.1, 0);
  melt(egg(x, y - 0.38, z - 0.7, 0.68, 0.58, 0.48), 0.16, 0);
  carve(z, 0.03);
  if (z > 0.6 && y > 0.3) {
    const u = ax - 0.56, a = u * 0.86 - (y - 0.8) * 0.5, b = (y - 0.8) * 0.86 + u * 0.5;
    melt(egg(a, b, z - 0.95, 0.2, 0.26, 0.15), 0.05, 0);
    paint(max(poly(a, b, [-0.1, -0.14, 0.1, -0.12, 0.0, 0.15]) - 0.02, 0.96 - z), 1);
  }
  if (bib) paint(max(bib === 'round' ? disc(x, y + 0.5, 0.74, 0.56) + max(0, 0.45 - z) * 0.6 : min(disc(x, y + 0.55, 0.78, 0.56) + max(0, 0.45 - z) * 0.6, poly(ax, y, [-0.1, 0.4, 0.12, 0.4, 0.72, -0.35, 0.6, -0.8, -0.1, -0.8])), 0.3 - z), 2);
  if (z > 0.8 && y > -0.2) {
    if (bib === 'round') raise(disc(ax - 0.27, y - 0.66, 0.075, 0.065), 0.01, 2);
    paint(max(disc(ax - 0.5, y - 0.2, 0.15, 0.13), 0.7 - z), 8);
    add(egg(ax - 0.33, y - 0.44, z - 1.13, 0.095, 0.095, 0.08), 3);
    melt(egg(ax - 0.1, y - 0.33, z - 1.17, 0.14, 0.115, 0.13), 0.02, 4);
    add(smin(egg(x, y - 0.43, z - 1.29, 0.1, 0.045, 0.055), egg(x, y - 0.38, z - 1.29, 0.045, 0.055, 0.05), 0.04), 5);
  }
  if (y < -0.4 && z < 1) {
    const u = ax - 0.42, v = (z - 0.42) * 0.8 + (y + 0.98) * 0.6, n = (z - 0.42) * 0.6 - (y + 0.98) * 0.8;
    melt(egg(u, v, n, 0.2, 0.17, 0.16), 0.03, 6);
    add(egg(u, v + 0.05, n - 0.13, 0.105, 0.06, 0.05), 7);
    add(min(egg(abs(u) - 0.05, v - 0.05, n - 0.13, 0.035, 0.04, 0.05), egg(abs(u) - 0.135, v - 0.02, n - 0.1, 0.035, 0.04, 0.05)), 7);
  }
  return dist();
};
found('sandun-sinnamon', 'body ear bib eye muzzle nose foot pad cheek', { bib: 'body', muzzle: 'bib', foot: 'bib', cheek: 'body' }, sinnamon(''), {
  step: 0.75,
  shapes: { round: { map: sinnamon('round'), step: 0.75, of: (n) => n === 'Orange' }, pear: { map: sinnamon('pear'), step: 0.75, of: (n) => n === 'Yellow' } },
  list: [
    ['Hazakura White', { body: '#f1f0ea', ear: '#f0c3cd', eye: '#26262b', muzzle: '#f4f3ee', nose: '#e8506e', pad: '#e02f52', cheek: '#f4c9d2' }],
    ['White', { body: '#efeeec', ear: '#f0c9d2', eye: '#26262b', muzzle: '#f5f4f2', nose: '#26262b', pad: '#f0c3cf' }],
    ['Yellow', { body: '#eebd68', ear: '#f0dccb', bib: '#e6dfdb', eye: '#26262b', muzzle: '#f2e6df', nose: '#26262b', pad: '#26262b' }],
    ['Orange', { body: '#e2813f', ear: '#efd8c8', bib: '#e4dfda', eye: '#26262b', muzzle: '#f0e6de', nose: '#26262b', pad: '#2b2c36' }],
  ],
});

// --- sassa95: Cat-Shaped Keycap ---------------------------------------------
// A round cat with small ears, wide apart round eyes and a curly mouth, sitting on the key with its front paws in the near corners.
found('sassa95', 'body face ear patch', { ear: 'body', patch: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(box(x, y, z - 0.28, 0.93, 0.93, 0.4, 0.28), 0);
  melt(egg(x, y, z - 0.75, 0.99, 0.98, 0.83), 0.2, 0);
  if (dist() > 0.5) return dist() - 0.35;
  carve(z, 0.03);
  paint(max(egg(x + 0.5, y - 0.6, z - 1.35, 0.85, 0.62, 0.55), 1 - z), 3);
  if (z > 1) {
    const u = ax - 0.6, v = (y - 0.12) * 0.25 + (z - 1.28) * 0.968, d = (z - 1.28) * 0.25 - (y - 0.12) * 0.968;
    const e = smax(smax((abs(u - v * 0.15) - 0.2 * (1 - v / 0.4)) * 0.86, (abs(d) - 0.15 * (1 - v / 0.4)) * 0.9, 0.09), -v - 0.03, 0.03) - 0.07;
    melt(e, 0.04, 2);
    carve(egg(u - 0.02, v - 0.18, d - 0.24, 0.1, 0.12, 0.1), 0.05);
  }
  if (y < 0 && z > 0.7) {
    // the face: q runs up along it
    const q = (z - 1.29) * 0.55 + (y + 0.45) * 0.835, n = (z - 1.29) * 0.835 - (y + 0.45) * 0.55;
    if (n > -0.3) {
      melt(egg(x, q + 0.12, n + 0.02, 0.33, 0.2, 0.1), 0.06, 0);
      add(ball(ax - 0.4, q - 0.05, n + 0.01, 0.14), 1);
      raise(min(disc(x, q + 0.0, 0.085, 0.07), line(x, q, 0, 0, 0, -0.11, 0.045), arc(ax, q, 0.12, -0.11, 0.12, 180, 345, 0.052)), 0.05, 1, 0.05);
    }
  }
  if (y < -0.5 && z < 0.5) {
    melt(egg(ax - 0.68, y + 0.88, z - 0.17, 0.26, 0.26, 0.2), 0.04, 0);
    carve(max(abs(abs(ax - 0.69) - 0.075) - 0.006, y + 0.98), 0.05);
  }
  return dist();
}, {
  step: 0.75,
  list: [
    ['White', { body: { c: '#f1f3f5', matte: true }, face: '#26262b', ear: { c: '#7b828c', matte: true }, patch: { c: '#878e97', matte: true } }],
    ['Black', { body: { c: '#2e2e33', matte: true }, face: '#f4f4f2' }],
    ['Clear', { body: { c: '#c3c9d2', clear: 0.6, matte: true }, face: '#26262b' }],
  ],
});
