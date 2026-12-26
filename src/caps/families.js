// Body shapes for the thousands of archive sculpts that have no model of their
// own. I sorted every sculpt by eye into a family (cat, skull, tower...). Its name
// then picks the details, so two cats by different makers come out different and
// the same sculpt always looks the same. These are stand-ins, not likenesses.

import {
  begin, add, melt, carve, paint, swell, dist, smax, smooth,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube, coil,
} from '../render/sdf.js';
import { every, square, visage, hood, roundEar, pointEar, paw, thorns, posts, strands, bowTie, koi, tri } from './parts.js';
import { noise } from '../render/noise.js';
import { hash, dice } from '../season/chance.js';

const { abs, max, min, hypot, sin, cos, atan2, floor, sqrt, PI } = Math;

/** Every family shares one list of materials, so any colorway can dress any of them. */
export const MATS = 'body face eye pupil nose muzzle ear mane horn tooth mouth paw belly cheek water leaf roof wall mark'.split(' ');
const [BODY, FACE, EYE, PUPIL, NOSE, MUZZLE, EAR, MANE, HORN, TOOTH, MOUTH, PAW, BELLY, CHEEK, WATER, LEAF, ROOF, WALL, MARK] = MATS.keys();
export const FALLBACK = {
  face: 'body', nose: 'pupil', muzzle: 'face', ear: 'body', mane: 'body', horn: 'body', tooth: 'body', mouth: 'pupil',
  paw: 'body', belly: 'face', cheek: 'face', eye: 'face', pupil: 'eye', water: 'body', leaf: 'body', roof: 'body', wall: 'body', mark: 'face',
};

// --- things to put a face on --------------------------------------------------------
// top(u, v) says how high the surface is, so that features sit on it.

const block = (w = 0.86, soft = 0.2, h = 1) => ({ top: () => h, run: (x, y, z) => add(cap(x, y, z, w, soft, 0, h), BODY) });
const head = (w, d, h, z0 = 0.7, tall = 0.82, y0 = 0.05, m = BODY) => ({
  top(u, v) { const q = 1 - (u / w) ** 2 - ((v - y0) / d) ** 2; return q > 0 ? max(tall, z0 + h * sqrt(q)) : tall; },
  run(x, y, z) { add(cap(x, y, z, 0.84, 0.24, 0, tall), BODY); melt(egg(x, y - y0, z - z0, w, d, h), 0.1, m); },
});
const anyBody = (d) => (d.odds(0.35) ? block(d.in(0.82, 0.9), d.in(0.14, 0.26)) : head(d.in(0.76, 0.9), d.in(0.7, 0.86), d.in(0.42, 0.56)));

/** Joins a body and its features into one sculpt. Features get (x, y, z, |x|). */
const build = (base, features, step = 0.8) => {
  const list = features.flat().filter(Boolean);
  return {
    step,
    map(x, y, z) {
      const ax = abs(x);
      begin();
      base.run(x, y, z);
      if (dist() > 1.1) return dist() - 0.75;
      for (const f of list) f(x, y, z, ax);
      return dist();
    },
  };
};

// --- eyes ------------------------------------------------------------------------------------

const eyes = (s, kind, ex, ey, r) => {
  const ez = s.top(ex, ey);
  if (kind === 'ball') return (x, y, z, ax) => {
    add(ball(ax - ex, y - ey, z - ez, r), EYE);
    paint(max(disc(ax - ex + r * 0.15, y - ey + r * 0.15, r * 0.42, r * 0.5), ez - z), PUPIL);
  };
  if (kind === 'socket') return (x, y, z, ax) => { carve(egg(ax - ex, y - ey, z - ez - 0.06, r, r, r), 0.04, PUPIL); add(ball(ax - ex, y - ey, z - ez + 0.1, r * 0.55), EYE); };
  if (kind === 'hollow') return (x, y, z, ax) => carve(egg(ax - ex, y - ey, z - ez - 0.06, r, r * 1.1, r * 1.2), 0.04, PUPIL);
  if (kind === 'slant') {
    const p = [ex - r * 1.3, ey - r * 0.5, ex + r * 1.2, ey + r * 0.9, ex + r * 0.9, ey - r * 0.4, ex - r * 0.5, ey - r * 0.9];
    return (x, y, z, ax) => carve(down(poly(ax, y, p), z, ez - 0.12), 0.03, EYE);
  }
  if (kind === 'shut') return (x, y, z, ax) => paint(max(abs(hypot(ax - ex, y - ey) - r * 0.9) - 0.035, y - ey, ez - 0.3 - z), PUPIL);
  if (kind === 'coin') return (x, y, z, ax) => {
    carve(max(hypot(ax - ex, y - ey) - r * 1.2, ez - 0.14 - z), 0.03, BODY);
    add(max(hypot(ax - ex, y - ey) - r, z - ez - 0.01, ez - 0.4 - z), EYE);
    paint(max(hypot(ax - ex, y - ey) - r * 0.4, ez - 0.2 - z), PUPIL);
  };
  if (kind === 'oval') return (x, y, z, ax) => paint(max(disc(ax - ex, y - ey, r * 0.75, r * 1.25), ez - 0.3 - z), PUPIL);
  return (x, y, z, ax) => add(egg(ax - ex, y - ey, z - ez, r * 0.8, r, r * 0.6), PUPIL); // beads
};
const oneEye = (s, ey, r, lid) => {
  const ez = s.top(0, ey);
  return (x, y, z) => {
    if (lid) melt(ring(x, y - ey, z - ez, r, 0.09), 0.05, BODY);
    add(ball(x, y - ey, z - ez + r * 0.45, r), EYE);
    paint(max(hypot(x + 0.03, y - ey + 0.04) - r * 0.5, ez - z), MARK);
    paint(max(disc(x + 0.03, y - ey + 0.04, r * 0.2, r * 0.32), ez - z), PUPIL);
  };
};
const brows = (s, y0, tilt, r, m = BODY) => {
  const a = s.top(0.08, y0), b = s.top(0.55, y0 + tilt);
  return (x, y, z, ax) => melt(limb(ax, y, z, 0.07, y0, a + 0.05, 0.56, y0 + tilt, b + 0.04, r, r * 0.75), 0.04, m);
};

// --- mouths and muzzles ----------------------------------------------------------------------------

const smile = (s, y0, r, up = 1) => { const z0 = s.top(0, y0); return (x, y, z) => carve(max(abs(hypot(x, y - y0 - r * up) - r) - 0.024, (y - y0) * up - r * 0.55, z0 - 0.22 - z), 0.02, PUPIL); };
const maw = (s, y0, w, h, n, long = 0) => {
  const z0 = s.top(0, y0);
  return (x, y, z) => {
    carve(down(disc(x, y - y0, w, h), z, z0 - 0.26), 0.03, MOUTH);
    const u = every(x, n, (w * 1.7) / n), k = h * 0.75 * sqrt(max(0, 1 - ((x - u) / w) ** 2));
    add(limb(u, y, z, 0, y0 + k, z0 - 0.02, 0, y0 + k - 0.1 - long, z0 - 0.02, (w * 0.75) / n, long ? 0.015 : (w * 0.6) / n), TOOTH);
    add(limb(u, y, z, 0, y0 - k, z0 - 0.06, 0, y0 - k + 0.08 + long, z0 - 0.05, (w * 0.75) / n, long ? 0.015 : (w * 0.6) / n), TOOTH);
  };
};
const grin = (s, y0, bend, n, fangs) => {
  const z0 = s.top(0.3, y0);
  return (x, y, z, ax) => {
    const c = y - y0 - bend * ax * ax;
    carve(max(abs(c) - 0.12, ax - 0.62, z0 - 0.2 - z), 0.03, MOUTH);
    add(box(every(x, n, 1.24 / n), c, z - z0 + 0.06, 0.5 / n, 0.09, 0.08, 0.025), TOOTH);
    if (fangs) add(limb(ax, y, z, 0.36, y0 + bend * 0.13 + 0.12, z0 + 0.06, 0.36, y0 + bend * 0.13 - 0.16, z0 + 0.05, 0.08, 0.02), TOOTH);
  };
};
const cheeks = (s, y0, r) => {
  const z0 = s.top(0, y0);
  return (x, y, z, ax) => {
    melt(egg(ax - r * 0.62, y - y0, z - z0, r, r * 0.86, r * 0.7), 0.04, MUZZLE);
    add(egg(x, y - y0 - r * 0.62, z - z0 - r * 0.6, r * 0.52, r * 0.36, r * 0.36), NOSE);
    carve(max(line(x, y, 0, y0 + r * 0.4, 0, y0 - r, 0.02), z0 - 0.05 - z), 0.02, PUPIL);
  };
};
const snub = (s, y0, w, l = 0.75) => {
  const z0 = s.top(0, y0);
  return (x, y, z, ax) => {
    melt(egg(x, y - y0, z - z0, w, w * l, w * 0.62), 0.05, MUZZLE);
    add(egg(x, y - y0 - w * 0.36, z - z0 - w * 0.52, w * 0.36, w * 0.24, w * 0.22), NOSE);
    carve(max(abs(hypot(ax - w * 0.26, y - y0 + w * 0.02) - w * 0.26) - 0.02, y - y0 + w * 0.08, z0 + 0.05 - z), 0.02, PUPIL);
  };
};
const jaws = (s, y0, len, r, fangs) => {
  const z0 = s.top(0, y0);
  return (x, y, z, ax) => {
    melt(limb(x, y, z, 0, y0 + 0.24, z0 - 0.1, 0, y0 - len, z0 + 0.03, r * 1.5, r), 0.1, BODY);
    paint(max(hypot(x, (y - y0 + len) * 0.9) - r * 1.15, z - z0 - r * 0.55, z0 - 0.3 - z), MUZZLE);
    add(egg(x, y - y0 + len + r * 0.3, z - z0 - r * 0.85, r * 0.55, r * 0.4, r * 0.3), NOSE);
    carve(max(abs(z - z0 - 0.02 + 0.1 * (y - y0)) - 0.03, y - y0 + 0.02, ax - 1), 0.02, MOUTH);
    if (fangs) add(limb(every(ax - r * 0.5, 2, 0.02), y, z, r * 0.42, y0 - len * 0.7, z0 + 0.06, r * 0.55, y0 - len * 0.7 - 0.1, z0 - 0.16, 0.06, 0.015), TOOTH);
  };
};
const snout = (s, y0, w, h) => {
  const z0 = s.top(0, y0);
  return (x, y, z, ax) => {
    melt(smax(disc(x, y - y0, w, h), max(z - z0 - 0.16, z0 - 0.3 - z), 0.07), 0.04, MUZZLE);
    carve(egg(ax - w * 0.38, y - y0, z - z0 - 0.17, w * 0.2, h * 0.42, 0.1), 0.02, PUPIL);
  };
};
const beak = (s, y0, w, len, wide) => {
  const z0 = s.top(0, y0);
  if (wide) return (x, y, z) => {
    add(egg(x, y - y0 + len * 0.4, z - z0 - 0.1, w, len, 0.1), NOSE);
    add(egg(x, y - y0 + len * 0.4, z - z0 + 0.06, w * 0.8, len * 0.85, 0.1), MOUTH);
  };
  return (x, y, z) => add(max(limb(x, y, z, 0, y0 + 0.08, z0 + 0.02, 0, y0 - len, z0 + 0.12, w, 0.03), z - z0 - 0.3), NOSE);
};
const tongue = (s, y0, l) => { const z0 = s.top(0, y0); return (x, y, z) => add(egg(x, y - y0 + l * 0.6, z - z0 - 0.02, 0.13, l, 0.07), CHEEK); };
const whiskers = (s, y0) => { const z0 = s.top(0.4, y0); return (x, y, z, ax) => paint(max(min(line(ax, y, 0.42, y0 + 0.04, 0.76, y0 + 0.12, 0.02), line(ax, y, 0.42, y0 - 0.08, 0.76, y0 - 0.1, 0.02)), z0 - 0.4 - z), PUPIL); };
const blush = (s, ex, y0) => { const z0 = s.top(ex, y0); return (x, y, z, ax) => paint(max(disc(ax - ex, y - y0, 0.13, 0.09), z0 - 0.2 - z), CHEEK); };

// --- ears, horns, hair, hats ---------------------------------------------------------------------------

const ears = {
  round: (s, r, ex = 0.62, ey = 0.68) => (x, y, z, ax) => roundEar(ax, y, z, ex, ey, 1.02, r, BODY, EAR),
  point: (s, w, h, lean = 0.14, ex = 0.56) => (x, y, z, ax) => pointEar(ax, y, z, ex, 0.66, 1.0, w, h, lean, BODY, EAR),
  long: (s, h, lean) => (x, y, z, ax) => {
    const v = (y - 0.6) * 0.5 + (z - 1.0) * 0.866 - h * 0.7, w = (z - 1.0) * 0.5 - (y - 0.6) * 0.866, u = ax - 0.32 - lean * (v + h * 0.7);
    melt(egg(u, v, w, 0.19, h, 0.1), 0.05, BODY);
    paint(max(disc(u, v, 0.11, h * 0.76), -w), EAR);
  },
  flop: (s, l, r = 0.2) => (x, y, z, ax) => add(limb(ax, y, z, 0.62, 0.52, 1.04, 0.92, 0.36 - l, 0.72, r * 0.7, r), EAR),
  side: (s, r = 0.15) => (x, y, z, ax) => add(limb(ax, y, z, 0.7, 0.32, 0.98, 1.0, 0.2, 0.96, r * 0.7, r), EAR),
};
const horns = {
  nub: (s, h, ex = 0.4) => (x, y, z, ax) => melt(limb(ax, y, z, ex, 0.56, 1.0, ex + 0.08, 0.7, 1.02 + h, 0.14, 0.035), 0.05, HORN),
  bull: (s, h) => (x, y, z, ax) => add(tube(ax, y, z, [0.5, 0.6, 1.0, 0.17, 0.86, 0.66, 1.1, 0.14, 1.0, 0.6, 1.1 + h, 0.03]), HORN),
  back: (s, h) => (x, y, z, ax) => add(tube(ax, y, z, [0.34, 0.5, 1.02, 0.14, 0.48, 0.8, 1.02 + h * 0.6, 0.11, 0.56, 0.98, 0.96 + h, 0.03]), HORN),
  ram: (s) => (x, y, z, ax) => add(coil(y - 0.34, z - 0.92, ax - 0.86, 0.3, 1.4, 0.13, 0.5), HORN),
  antler: (s, h) => (x, y, z, ax) => add(min(
    tube(ax, y, z, [0.28, 0.62, 1.0, 0.08, 0.46, 0.76, 1.1 + h * 0.5, 0.07, 0.5, 0.82, 1.1 + h, 0.03]),
    limb(ax, y, z, 0.44, 0.76, 1.08 + h * 0.4, 0.74, 0.74, 1.08 + h * 0.8, 0.06, 0.03)), HORN),
  one: (s, h) => (x, y, z) => add(limb(x, y, z, 0, 0.6, 1.04, 0, 0.74, 1.12 + h, 0.13, 0.025) + 0.016 * sin(z * 34 + x * 14), HORN),
};
const crest = (s, h, n = 5) => (x, y, z) => { const v = every(y - 0.2, n, 0.26); add(limb(x, v, z, 0, -0.02, 1.0, 0, 0.1, 1.06 + h, 0.13, 0.02), MANE); };
const fur = (amount, n, cy = 0, from = 0.3) => (x, y) => swell(amount * strands(x, y, cy, n) * smooth(from, from + 0.3, hypot(x, y - cy)));
const maneRing = (n, r) => (x, y, z) => add(thorns(x, y - 0.04, z, n, 0.74, 0.86, 0.98, 0.84, r) - 0.03, MANE);
const beard = (s, y0, w, l, m = MANE) => (x, y, z) => add(egg(x, y - y0 + l * 0.5, z - 0.82, w, l, 0.34) - 0.03 * sin(x * 24 + 3 * sin(y * 5)), m);
const mop = (d) => {
  const h = d.in(0.16, 0.26), part = d.in(-0.3, 0.3);
  return (x, y, z) => melt(max(egg(x, y - 0.5, z - 0.92, 0.86, 0.46, 0.3 + h) - 0.025 * sin((x - part) * 22 + y * 6), 0.2 - y + 0.18 * abs(x - part)), 0.03, MANE);
};
const hats = {
  cone: (d) => { const h = d.in(0.4, 0.55), b = d.in(-0.12, 0.12); return (x, y, z) => { add(egg(x, y - 0.44, z - 1.06, 0.78, 0.52, 0.09), ROOF); add(limb(x, y, z, 0, 0.5, 1.08, b, 0.66, 1.08 + h, 0.36, 0.03), ROOF); add(max(ring(x, y - 0.5, z - 1.16, 0.34, 0.06), -2), MARK); }; },
  top: () => (x, y, z) => { add(max(hypot(x, y - 0.46) - 0.6, abs(z - 1.08) - 0.05), ROOF); add(smax(hypot(x, y - 0.5) - 0.38, abs(z - 1.24) - 0.18, 0.05), ROOF); paint(max(hypot(x, y - 0.5) - 0.5, abs(z - 1.16) - 0.045), MARK); },
  beanie: () => (x, y, z) => { add(max(egg(x, y - 0.34, z - 0.92, 0.8, 0.66, 0.42) - 0.015 * sin(x * 30), 0.24 - y), ROOF); add(ball(x, y - 0.56, z - 1.42, 0.13), MARK); add(limb(x, y, z, -0.62, 0.26, 1.06, 0.62, 0.26, 1.06, 0.1), MARK); },
  crown: () => (x, y, z) => { const a = atan2(y - 0.48, x), q = hypot(x, y - 0.48); add(max(abs(q - 0.44) - 0.05, abs(z - 1.12) - 0.1 - 0.09 * abs(sin(a * 4))), MARK); },
  halo: () => (x, y, z) => add(ring(x, y - 0.5, z - 1.34, 0.36, 0.055), MARK),
};
const anyHat = (d) => hats[d.pick(['cone', 'top', 'beanie', 'crown'])](d);

// --- the rest of the body ------------------------------------------------------------------------------------

const paws = (y0 = -0.5, r = 0.2, pads = true) => (pads
  ? (x, y, z, ax) => paw(ax, y, z, 0.64, y0, 0.98, r, PAW, CHEEK)
  : (x, y, z, ax) => add(egg(ax - 0.5, y - y0, z - 0.92, r, r, r * 0.8), PAW));
const feet = (r = 0.2) => (x, y, z, ax) => add(max(ball(ax - 0.44, y + 0.94, z - 0.18, r), -z), PAW);
const belly = () => (x, y, z) => add(egg(x, y + 0.82, z - 0.55, 0.38, 0.2, 0.3), BELLY);
/** Is this point near the surface? Slow colour patterns only matter there. */
const close = () => abs(dist()) < 0.05;
const speckle = (k, a) => (x, y, z) => { if (close()) paint(noise(x * k, y * k, z * k, 6) - a, MARK); };
const patch = (d) => { const a = d.in(0.3, 0.6), n = d.in(0, 9); return (x, y, z) => { if (close()) paint(noise(x * 2.2 + n, y * 2.2, z * 2, 3) - a, BELLY); }; };
const stripes = (k) => (x, y, z) => paint(max(sin((y + abs(x) * 0.5 - z * 0.4) * k) - 0.55, hypot(x, y) < 0.5 ? 1 : -1), MARK);
const thornsAll = (n, r) => (x, y, z) => { melt(thorns(x, y, z, n, 0.72, 0.82, 0.96, 1.06, r), 0.05, HORN); melt(thorns(x, y, z, n, 0.82, 0.42, 1.04, 0.5, r, PI / n), 0.05, HORN); };
const tentacles = (d) => {
  const k = d.in(0.1, 0.14), out = d.in(0, 0.2), wag = d.in(-0.12, 0.12);
  const T = [0.1, 0.32, 0.56, 0.8].map((a, i) => [a * 0.8, -0.1 + i * 0.12, 1.02 - i * 0.05, k, a + wag * 0.5, -0.5 + i * 0.08, 1.0 - i * 0.06, k, a + out * a + wag, -0.86 + i * 0.14, 0.66, k * 0.9, a + out * a, -1.0 + i * 0.16, 0.22, k * 0.7]);
  return (x, y, z, ax) => { for (const t of T) add(tube(ax, y, z, t), MANE); };
};
const phones = () => (x, y, z, ax) => { add(smax(hypot(y - 0.12, z - 0.84) - 0.26, abs(ax - 0.92) - 0.1, 0.05), MARK); add(max(abs(hypot(x, z - 0.72) - 0.92) - 0.05, abs(y - 0.12) - 0.09, 0.8 - z), MARK); };
const scars = (s, d) => { const a = d.in(0.2, 0.45), z0 = s.top(a, 0.3); return (x, y, z) => carve(max(line(x, y, a - 0.1, 0.55, a + 0.1, 0.05, 0.02), z0 - 0.1 - z), 0.03, CHEEK); };

// --- families of faces ------------------------------------------------------------------------------------------------

const FACES = {
  ca(d, name) {
    const s = d.odds(0.5) ? block(d.in(0.84, 0.9), d.in(0.16, 0.24)) : head(0.84, 0.78, d.in(0.4, 0.52));
    const y0 = d.in(-0.06, 0.1), e = d.pick(['bead', 'ball', 'slant', 'shut', 'oval', 'coin']);
    return build(s, [ears.point(s, d.in(0.2, 0.28), d.in(0.32, 0.5)), eyes(s, e, d.in(0.28, 0.36), y0 + 0.22, d.in(0.11, 0.17)),
      cheeks(s, y0 - 0.08, d.in(0.15, 0.21)), whiskers(s, y0 - 0.1), d.odds(0.35) && stripes(d.in(11, 15)), d.odds(0.35) && patch(d),
      d.odds(0.5) && paws(d.in(-0.62, -0.46), d.in(0.16, 0.2), d.odds(0.6)), /bongo|cat ?bread/i.test(name) && smile(s, -0.35, 0.2)]);
  },
  be(d, name) {
    const s = anyBody(d), panda = /pand/i.test(name) || d.odds(0.18), y0 = d.in(-0.08, 0.06);
    return build(s, [ears.round(s, d.in(0.2, 0.28)), panda && ((x, y, z, ax) => paint(max(disc(ax - 0.33, y - y0 - 0.2, 0.2, 0.22), 0.8 - z), EAR)),
      eyes(s, d.pick(['bead', 'bead', 'ball', 'slant', 'shut']), d.in(0.26, 0.34), y0 + 0.22, d.in(0.09, 0.14)), snub(s, y0 - 0.08, d.in(0.24, 0.33)),
      d.odds(0.35) && brows(s, y0 + 0.34, d.in(0.05, 0.2), 0.08), d.odds(0.35) && fur(0.022, d.int(13, 19)), d.odds(0.5) && paws(-0.52, 0.19), d.odds(0.3) && belly(),
      d.odds(0.2) && blush(s, 0.5, y0 - 0.02)]);
  },
  do(d) {
    const s = anyBody(d), flop = d.odds(0.55), y0 = d.in(-0.06, 0.06);
    return build(s, [flop ? ears.flop(s, d.in(0.2, 0.5)) : ears.point(s, 0.2, d.in(0.34, 0.46)), eyes(s, d.pick(['bead', 'ball', 'oval', 'shut']), 0.28, y0 + 0.26, d.in(0.1, 0.14)),
      d.odds(0.5) ? jaws(s, y0 + 0.02, d.in(0.16, 0.3), d.in(0.18, 0.22)) : snub(s, y0 - 0.04, d.in(0.28, 0.36)), d.odds(0.45) && tongue(s, y0 - 0.3, 0.16), d.odds(0.4) && patch(d), d.odds(0.4) && paws(-0.62, 0.18, false)]);
  },
  fx(d) {
    const s = head(0.8, 0.74, d.in(0.4, 0.5)), y0 = 0.02;
    return build(s, [ears.point(s, d.in(0.2, 0.26), d.in(0.46, 0.62), 0.1), eyes(s, d.pick(['slant', 'shut', 'bead']), 0.3, y0 + 0.22, 0.12), jaws(s, y0, d.in(0.2, 0.32), 0.15),
      (x, y, z, ax) => paint(max(disc(ax - 0.36, y - y0 + 0.08, 0.26, 0.2), 0.8 - z), MUZZLE), d.odds(0.5) && fur(0.012, 15), d.odds(0.5) && paws(-0.6, 0.17)]);
  },
  li(d) {
    const s = head(0.72, 0.68, 0.46), y0 = d.in(-0.04, 0.06), shishi = d.odds(0.45);
    return build(s, [maneRing(d.int(12, 18), d.in(0.14, 0.2)), fur(0.03, d.int(13, 17), 0, 0.5), ears.round(s, 0.16, 0.56, 0.62), eyes(s, d.pick(['slant', 'ball', 'bead']), 0.29, y0 + 0.24, 0.12),
      brows(s, y0 + 0.36, d.in(0.02, 0.16), 0.09, shishi ? MANE : BODY), cheeks(s, y0 - 0.04, 0.2), shishi && grin(s, y0 - 0.36, 0.4, 7, true), !shishi && smile(s, y0 - 0.3, 0.16, -1)]);
  },
  bu(d) {
    const s = head(0.8, 0.76, d.in(0.44, 0.54)), y0 = d.in(-0.04, 0.06);
    return build(s, [ears.long(s, d.in(0.36, 0.42), d.in(0.05, 0.28)), eyes(s, d.pick(['bead', 'ball', 'shut', 'hollow']), 0.3, y0 + 0.18, d.in(0.1, 0.15)), snub(s, y0 - 0.06, 0.2),
      (x, y, z) => add(box(x, y - y0 + 0.24, z - s.top(0, y0 - 0.24), 0.08, 0.08, 0.06, 0.02), TOOTH), blush(s, 0.5, y0), d.odds(0.6) && paws(-0.54, 0.17)]);
  },
  co(d, name) {
    const s = anyBody(d), ele = /tusk|elep|mam/i.test(name), deer = /deer|rudol|elk|moos/i.test(name), goat = /goat|baph|ram|baa/i.test(name);
    const horn = deer ? horns.antler(s, 0.36) : goat ? horns.back(s, 0.36) : ele ? null : d.pick([horns.bull(s, 0.2), horns.nub(s, 0.2, 0.5), horns.bull(s, 0.3)]);
    if (ele) return build(s, [(x, y, z, ax) => add(egg(ax - 0.86, y - 0.3, z - 0.92, 0.26, 0.42, 0.12), EAR), eyes(s, 'bead', 0.34, 0.26, 0.09),
      (x, y, z) => add(tube(x, y, z, [0, 0.16, 1.0, 0.22, 0, -0.3, 1.1, 0.19, 0, -0.76, 0.9, 0.16, 0.1, -1.0, 0.5, 0.13]) + 0.012 * sin(y * 30), BODY), (x, y, z, ax) => add(limb(ax, y, z, 0.3, -0.1, 1.0, 0.36, -0.52, 1.16, 0.08, 0.03), TOOTH)]);
    return build(s, [horn, ears.side(s), eyes(s, d.pick(['bead', 'ball', 'oval', 'shut']), 0.36, 0.24, d.in(0.1, 0.14)), snout(s, -0.2, d.in(0.4, 0.5), d.in(0.22, 0.28)), d.odds(0.6) && patch(d),
      /bull|ox/i.test(name) && ((x, y, z) => add(hypot(hypot(x, y + 0.4) - 0.13, z - s.top(0, -0.3) - 0.12) - 0.04, MARK)), d.odds(0.4) && feet(0.18)]);
  },
  pi(d) {
    const s = head(0.88, 0.82, 0.54), y0 = d.in(-0.14, -0.04);
    return build(s, [ears.point(s, 0.22, d.in(0.28, 0.4), 0.3, 0.6), eyes(s, d.pick(['bead', 'ball', 'slant', 'shut']), 0.34, y0 + 0.36, 0.11), snout(s, y0, d.in(0.28, 0.36), d.in(0.2, 0.26)),
      d.odds(0.35) && ((x, y, z, ax) => add(limb(ax, y, z, 0.34, y0 - 0.16, s.top(0.3, y0), 0.42, y0 - 0.02, s.top(0.4, y0) + 0.26, 0.08, 0.02), TOOTH)), smile(s, y0 - 0.34, 0.2), d.odds(0.5) && feet(0.18), d.odds(0.3) && blush(s, 0.56, y0 + 0.06)]);
  },
  fr(d, name) {
    const s = head(0.9, 0.82, d.in(0.36, 0.46)), r = d.in(0.2, 0.28), pepe = /pep|peep/i.test(name);
    return build(s, [(x, y, z, ax) => {
      melt(ball(ax - 0.42, y - 0.4, z - 1.02, r), 0.06, BODY);
      add(ball(ax - 0.42, y - 0.36, z - 1.08, r * 0.86), EYE);
      if (pepe) add(max(ball(ax - 0.42, y - 0.38, z - 1.06, r * 1.04), 0.38 - y), BODY);
      paint(max(disc(ax - 0.38, y - 0.28, r * (pepe ? 0.4 : 0.55), r * 0.4), 1 - z), PUPIL);
    }, (x, y, z) => carve(max(abs(y + 0.18 - 0.32 * x * x) - 0.03, abs(x) - 0.66, 0.7 - z), 0.03, MOUTH), pepe && ((x, y, z) => { melt(egg(x, y + 0.13, z - 1.08, 0.5, 0.08, 0.08), 0.02, CHEEK); melt(egg(x, y + 0.28, z - 1.04, 0.46, 0.08, 0.08), 0.02, CHEEK); }),
      (x, y, z, ax) => paint(hypot(ax - 0.07, y + 0.0, z - 1.14) - 0.045, PUPIL), d.odds(0.4) && tongue(s, -0.26, 0.2), d.odds(0.6) && paws(-0.66, 0.17, false), d.odds(0.35) && speckle(4, 0.36)]);
  },
  ha(d) {
    const s = head(0.86, 0.82, d.in(0.48, 0.58)), y0 = d.in(-0.02, 0.08);
    return build(s, [ears.round(s, d.in(0.14, 0.2), 0.54, 0.66), eyes(s, d.pick(['bead', 'bead', 'ball']), d.in(0.28, 0.36), y0 + 0.16, 0.11), snub(s, y0 - 0.08, 0.2),
      (x, y, z, ax) => paint(max(disc(ax - 0.34, y - y0 + 0.12, 0.3, 0.26), 0.7 - z), MUZZLE), d.odds(0.5) && ((x, y, z, ax) => paint(max(disc(ax - 0.33, y - y0 - 0.16, 0.2, 0.15), 0.7 - z), EAR)), paws(-0.5, 0.15, false), d.odds(0.5) && belly()]);
  },
  di(d) {
    const s = head(0.8, 0.78, d.in(0.4, 0.5)), y0 = 0.02;
    return build(s, [crest(s, d.in(0.14, 0.26)), eyes(s, d.pick(['ball', 'slant', 'bead']), 0.4, 0.26, d.in(0.12, 0.17)), jaws(s, y0, d.in(0.2, 0.36), d.in(0.24, 0.3), d.odds(0.6)), (x, y, z, ax) => paint(ball(ax - 0.1, y - y0 + 0.36, z - s.top(0, 0) - 0.24, 0.04), PUPIL),
      d.odds(0.5) && speckle(5, 0.34), d.odds(0.4) && feet(0.2)]);
  },
  mo(d) {
    const s = anyBody(d), y0 = d.in(-0.36, -0.22), one = d.odds(0.18), ey = d.in(0.2, 0.34);
    const m = d.pick(['maw', 'maw', 'grin', 'fangs', 'smile', 'jag']);
    return build(s, [one ? oneEye(s, ey, d.in(0.24, 0.32), true) : eyes(s, d.pick(['ball', 'socket', 'slant', 'coin', 'hollow', 'ball']), d.in(0.3, 0.42), ey, d.in(0.13, 0.22)), d.odds(0.5) && !one && brows(s, ey + 0.2, d.in(-0.06, 0.2), 0.08),
      m === 'maw' && maw(s, y0, d.in(0.44, 0.62), d.in(0.18, 0.28), d.int(4, 7)), m === 'jag' && maw(s, y0, d.in(0.5, 0.66), d.in(0.2, 0.3), d.int(5, 8), 0.12), m === 'grin' && grin(s, y0, d.in(-0.2, 0.5), d.int(5, 8), d.odds(0.5)),
      m === 'fangs' && ((x, y, z, ax) => { carve(max(abs(y - y0 - 0.1) - 0.03, ax - 0.5, 0.7 - z), 0.03, MOUTH); add(limb(ax, y, z, 0.28, y0 + 0.1, s.top(0.28, y0) + 0.02, 0.28, y0 - 0.16, s.top(0.28, y0) + 0.02, 0.09, 0.02), TOOTH); }), m === 'smile' && smile(s, y0, 0.3),
      d.pick([null, horns.nub(s, d.in(0.16, 0.34)), horns.bull(s, 0.2), horns.back(s, 0.3), crest(s, 0.2), thornsAll(d.int(9, 13), 0.13), ears.point(s, 0.22, 0.4, 0.4), ears.round(s, 0.22), null]),
      d.odds(0.25) && fur(0.035, d.int(11, 17)), d.odds(0.25) && tentacles(d), d.odds(0.25) && paws(-0.6, 0.18, false), d.odds(0.2) && scars(s, d), d.odds(0.2) && tongue(s, y0 - 0.05, 0.22),
      d.odds(0.25) && ((x, y, z) => swell(0.05 * (noise(x * 4, y * 4, z * 4, 7) - 0.5)))], 0.72);
  },
  on(d) {
    const s = head(0.84, 0.82, 0.46), sam = d.odds(0.4);
    return build(s, [sam ? ((x, y, z, ax) => { add(max(egg(x, y - 0.46, z - 0.92, 0.9, 0.5, 0.42), 0.22 - y), ROOF); add(limb(ax, y, z, 0.08, 0.36, 1.32, 0.56, 0.52, 1.62, 0.09, 0.03), MARK); }) : horns.nub(s, d.in(0.26, 0.4), d.in(0.3, 0.46)),
      eyes(s, d.pick(['slant', 'socket', 'slant']), 0.33, 0.12, 0.15), brows(s, 0.24, d.in(0.1, 0.24), 0.1), (x, y, z, ax) => { const z0 = s.top(0, 0); melt(egg(x, y + 0.04, z - z0 - 0.04, 0.17, 0.14, 0.15), 0.05, BODY); melt(egg(ax - 0.42, y + 0.12, z - s.top(0.42, -0.12), 0.18, 0.13, 0.1), 0.05, CHEEK); },
      d.odds(0.5) ? grin(s, -0.4, d.in(0.1, 0.5), 7, true) : maw(s, -0.42, 0.48, 0.2, 6), d.odds(0.35) && beard(s, -0.66, 0.5, 0.36), d.odds(0.25) && mop(d)], 0.72);
  },
  zo(d, name) {
    const s = block(d.in(0.84, 0.9), d.in(0.14, 0.22)), mummy = /mum|wrap|phar|bandag/i.test(name);
    return build(s, [mummy && ((x, y, z) => { const w = (y + z * 0.9 + 0.1 * cos(x * 2.4)) * 4.6; swell(0.045 * (1 - (w - floor(w)))); }), !mummy && ((x, y, z) => swell(0.045 * (noise(x * 4, y * 4, z * 4, 9) - 0.5))),
      eyes(s, d.pick(['socket', 'socket', 'hollow', 'coin']), 0.34, 0.24, d.in(0.15, 0.21)), brows(s, 0.44, d.in(-0.08, 0.14), 0.08), (x, y, z, ax) => carve(down(disc(ax - 0.06, y - 0.02, 0.05, 0.1), z, 0.88), 0.03, PUPIL),
      d.odds(0.6) ? maw(s, -0.36, d.in(0.36, 0.5), 0.18, d.int(4, 6)) : grin(s, -0.36, d.in(-0.3, 0.2), 6), d.odds(0.4) && ((x, y, z) => { melt(egg(x - 0.2, y - 0.62, z - 1.02, 0.4, 0.26, 0.14) - 0.02 * sin(x * 22 + 4 * sin(y * 16)), 0.02, CHEEK); }), scars(s, d), d.odds(0.3) && mop(d)], 0.75);
  },
  sk(d, name) {
    const w = d.in(0.74, 0.86), s = head(w, d.in(0.7, 0.8), d.in(0.46, 0.56), 0.74, 0.7, 0.18), y0 = -0.46, r = d.in(0.2, 0.26), angry = d.odds(0.35), horn = /horn|demon|dev|bull|viking/i.test(name) || d.odds(0.2), hole = d.odds(0.75) ? PUPIL : EYE;
    return build(s, [(x, y, z, ax) => {
      melt(egg(ax - 0.42, y + 0.06, z - 0.9, 0.26, 0.18, 0.2), 0.08, BODY);
      if (angry) carve(down(poly(ax, y, [0.1, 0.06, 0.56, 0.36, 0.62, 0.1, 0.4, -0.06, 0.16, -0.06]), z, 0.96), 0.05, hole);
      else carve(egg(ax - 0.34, y - 0.14, z - s.top(0.34, 0.14) - 0.04, r, r * 1.05, r * 1.2), 0.05, hole);
      carve(down(poly(x, y, [0, 0.0, 0.11, -0.2, -0.11, -0.2]), z, 0.96), 0.03, PUPIL);
      add(box(x, y - y0, z - 0.84, 0.46, 0.24, 0.2, 0.1), BODY);
      add(box(every(x, 6, 0.14), y - y0 - 0.09, z - 1.02, 0.055, 0.09, 0.07, 0.025), TOOTH);
      add(box(every(x, 6, 0.14), y - y0 + 0.11, z - 1.0, 0.055, 0.09, 0.07, 0.025), TOOTH);
    }, horn && d.pick([horns.nub(s, 0.34), horns.bull(s, 0.24), horns.ram(s)]), d.odds(0.2) && crest(s, 0.26), d.odds(0.18) && anyHat(d), d.odds(0.25) && scars(s, d)], 0.75);
  },
  ap(d) {
    const s = head(0.86, 0.8, 0.5);
    return build(s, [ears.side(s, 0.2), (x, y, z, ax) => { melt(egg(ax - 0.26, y - 0.18, z - s.top(0.2, 0.18) + 0.05, 0.34, 0.28, 0.16), 0.05, FACE); melt(egg(x, y + 0.2, z - s.top(0, -0.2), 0.48, 0.32, 0.24), 0.05, FACE); carve(ball(ax - 0.09, y + 0.06, z - s.top(0, 0) - 0.18, 0.06), 0.02, PUPIL); },
      eyes(s, d.pick(['bead', 'ball', 'shut', 'socket', 'slant']), 0.27, 0.2, 0.12), brows(s, 0.36, d.in(-0.04, 0.1), 0.09), d.odds(0.4) ? maw(s, -0.32, 0.36, 0.12, 5) : smile(s, -0.38, 0.3), d.odds(0.35) && fur(0.024, 15), d.odds(0.25) && anyHat(d)]);
  },
  pe(d) {
    const s = head(0.8, 0.8, 0.54);
    return build(s, [(x, y, z, ax) => paint(max(min(disc(ax - 0.26, y - 0.14, 0.32, 0.32), disc(x, y + 0.4, 0.6, 0.6)), 0.4 - z), FACE), eyes(s, d.pick(['bead', 'ball']), 0.27, 0.2, 0.1), beak(s, 0.06, 0.15, 0.24), (x, y, z, ax) => add(egg(ax - 0.92, y + 0.1, z - 0.6, 0.1, 0.34, 0.3), BODY), (x, y, z, ax) => add(egg(ax - 0.36, y + 0.98, z - 0.1, 0.24, 0.18, 0.1), NOSE), d.odds(0.3) && anyHat(d)]);
  },
  du(d) {
    const s = head(0.76, 0.72, d.in(0.5, 0.58));
    return build(s, [eyes(s, d.pick(['bead', 'ball', 'shut']), 0.3, 0.28, 0.11), beak(s, 0.04, d.in(0.3, 0.38), d.in(0.22, 0.3), true), (x, y, z) => add(tube(x, y, z, [0, 0.4, 1.2, 0.07, 0.04, 0.56, 1.36, 0.06, 0.16, 0.6, 1.44, 0.03]), BODY), (x, y, z, ax) => add(egg(ax - 0.86, y + 0.12, z - 0.6, 0.14, 0.36, 0.22), EAR), d.odds(0.35) && anyHat(d)]);
  },
  ow(d) {
    const s = d.odds(0.5) ? block(0.86, 0.24, 1) : head(0.84, 0.82, 0.48), r = d.in(0.22, 0.28);
    return build(s, [ears.point(s, 0.18, 0.34, 0.36, 0.56), (x, y, z, ax) => { melt(egg(ax - 0.32, y - 0.2, z - s.top(0.32, 0.2) + 0.02, r * 1.4, r * 1.4, 0.12), 0.03, FACE); }, eyes(s, 'coin', 0.31, 0.2, r * 0.8), beak(s, 0.06, 0.12, 0.2),
      (x, y, z) => paint(max(sin(y * 9) * 0.5 + abs(((x * 4 + 40 + (floor(y * 3) & 1) * 0.5) % 1) - 0.5) - 0.5, y + 0.3), BELLY), (x, y, z, ax) => add(egg(ax - 0.9, y + 0.1, z - 0.62, 0.12, 0.4, 0.34), EAR)]);
  },
  bi(d, name) {
    const s = head(0.78, 0.76, d.in(0.46, 0.56)), hook = d.odds(0.4), cock = /roost|cock|chick|fry/i.test(name), plague = /plague|corv|crow|raven/i.test(name);
    return build(s, [eyes(s, d.pick(['bead', 'ball', 'coin', 'slant']), 0.33, 0.24, d.in(0.11, 0.17)), beak(s, 0.08, d.in(0.14, 0.2), plague ? 0.62 : d.in(0.22, 0.4)), hook && ((x, y, z) => add(limb(x, y, z, 0, -0.18, s.top(0, 0) + 0.1, 0, -0.3, s.top(0, 0) - 0.08, 0.08, 0.02), NOSE)),
      cock ? ((x, y, z) => { add(ball(x, every(y - 0.42, 3, 0.2), z - 1.26 - 0.06 * y, 0.14), CHEEK); add(egg(x, y + 0.26, z - 1.04, 0.09, 0.14, 0.1), CHEEK); }) : d.odds(0.5) && crest(s, 0.2, 3), (x, y, z, ax) => add(egg(ax - 0.88, y + 0.08, z - 0.62, 0.13, 0.42, 0.28), EAR), d.odds(0.4) && blush(s, 0.52, 0.02)]);
  },
  wh(d) {
    const s = head(0.92, 0.88, 0.5), tusk = d.odds(0.3);
    return build(s, [eyes(s, d.pick(['bead', 'shut', 'oval']), 0.38, 0.2, 0.09), cheeks(s, -0.04, 0.2), tusk && ((x, y, z, ax) => add(limb(ax, y, z, 0.16, -0.16, 1.1, 0.2, -0.56, 1.06, 0.07, 0.03), TOOTH)), !tusk && whiskers(s, -0.06), (x, y, z, ax) => add(egg(ax - 0.92, y + 0.4, z - 0.4, 0.2, 0.3, 0.1), BODY), (x, y, z, ax) => add(egg(ax - 0.24, y - 0.96, z - 0.42, 0.26, 0.16, 0.1), BODY), d.odds(0.4) && blush(s, 0.5, 0.02)]);
  },
  fi(d) {
    const s = head(0.8, 0.86, 0.46);
    return build(s, [eyes(s, d.pick(['ball', 'bead', 'slant']), 0.44, 0.16, 0.14), maw(s, -0.34, 0.5, 0.2, 7, 0.1), (x, y, z) => add(max(egg(x, y - 0.36, z - 1.1, 0.07, 0.34, 0.42), 0.8 - z), BODY), (x, y, z, ax) => add(limb(ax, y, z, 0.8, 0.1, 0.62, 1.04, -0.2, 0.52, 0.12, 0.04), BODY), (x, y, z) => paint(max(z - 0.62, y + 0.2), BELLY), (x, y, z, ax) => carve(max(abs(((y * 6 + 40) % 1) - 0.5) - 0.12, abs(y - 0.32) - 0.2, 0.7 - ax), 0.02, PUPIL)]);
  },
  un(d) {
    const s = head(0.84, 0.8, 0.5);
    return build(s, [horns.one(s, d.in(0.34, 0.46)), ears.point(s, 0.16, 0.36, 0.16, 0.6), (x, y, z) => add(min(tube(x, y, z, [0.1, 0.62, 1.12, 0.18, -0.3, 0.48, 1.18, 0.2, -0.66, 0.18, 1.04, 0.16, -0.84, -0.16, 0.8, 0.09]), tube(x, y, z, [0, 0.68, 1.1, 0.18, 0.36, 0.54, 1.14, 0.16, 0.6, 0.36, 1.04, 0.08])) - 0.02 * sin((x * 0.6 - y) * 26), MANE), eyes(s, d.pick(['bead', 'ball', 'shut']), 0.4, 0.04, 0.14), snout(s, -0.34, 0.46, 0.26), d.odds(0.6) && feet(0.18)]);
  },
  gh(d) {
    const s = d.odds(0.6) ? head(0.82, 0.84, 0.54) : block(0.88, 0.3, 1);
    return build(s, [(x, y, z) => swell(-0.05 * smooth(0.5, 0.1, z) * sin(atan2(y, x) * 7)), eyes(s, d.pick(['oval', 'hollow', 'hollow', 'slant']), d.in(0.22, 0.32), 0.18, d.in(0.12, 0.18)), d.pick([(x, y, z) => carve(egg(x, y + 0.16, z - s.top(0, -0.16) - 0.04, 0.11, 0.17, 0.16), 0.03, PUPIL), smile(s, -0.16, 0.18), grin(s, -0.24, 0.3, 6)]), (x, y, z, ax) => add(egg(ax - 0.88, y + 0.02, z - 0.82, 0.13, 0.15, 0.13), BODY), d.odds(0.3) && tongue(s, -0.2, 0.2), d.odds(0.25) && blush(s, 0.44, -0.02)]);
  },
  cy(d) {
    const s = anyBody(d), ey = d.in(0.1, 0.24);
    return build(s, [oneEye(s, ey, d.in(0.32, 0.42), d.odds(0.8)), d.odds(0.6) ? maw(s, -0.46, d.in(0.34, 0.5), 0.14, d.int(4, 7)) : smile(s, -0.42, 0.22), d.pick([null, horns.nub(s, 0.24), horns.one(s, 0.28), thornsAll(10, 0.12), tentacles(d)]), d.odds(0.3) && fur(0.03, 13)], 0.75);
  },
  cl(d) {
    const s = head(0.8, 0.8, 0.5);
    return build(s, [(x, y, z, ax) => { for (let i = 0; i < 3; i++) add(ball(ax - 0.72 - i * 0.05, y - 0.5 + i * 0.24, z - 1.0 + i * 0.09, 0.24), MANE); add(ball(x, y - 0.02, z - s.top(0, 0) - 0.06, 0.17), NOSE); }, eyes(s, d.pick(['ball', 'slant', 'bead', 'hollow']), 0.3, 0.24, 0.13), (x, y, z, ax) => paint(max(poly(ax, y, [0.24, 0.3, 0.36, 0.3, 0.3, 0.62]), 0.8 - z), CHEEK), grin(s, -0.36, 0.6, 7, d.odds(0.4)), d.odds(0.35) && anyHat(d)]);
  },
  tr(d, name) {
    const s = block(0.82, 0.2, 0.98), deer = /deer|horn/i.test(name);
    return build(s, [(x, y, z) => swell(0.035 * sin(atan2(y, x) * 13 + 2 * noise(x * 3, y * 3, z * 3, 5)) + 0.02 * sin(hypot(x, y) * 26) * smooth(0.8, 0.95, z)), eyes(s, d.pick(['hollow', 'ball', 'slant']), 0.3, 0.2, 0.15), d.odds(0.5) ? smile(s, -0.3, 0.26) : maw(s, -0.32, 0.36, 0.14, 4),
      (x, y, z) => add(limb(x, y, z, 0, 0.06, 1.02, 0, -0.1, 1.2, 0.09, 0.05), BODY), deer ? horns.antler(s, 0.4) : ((x, y, z) => { add(limb(x, y, z, 0.5, 0.56, 0.96, 0.66, 0.72, 1.4, 0.1, 0.05), BODY); add(egg(x - 0.72, y - 0.7, z - 1.44, 0.2, 0.14, 0.1), LEAF); add(egg(x - 0.5, y - 0.8, z - 1.4, 0.16, 0.12, 0.09), LEAF); add(limb(x, y, z, -0.52, 0.56, 0.96, -0.66, 0.7, 1.26, 0.09, 0.04), BODY); })], 0.72);
  },
};

// --- creatures that need their own frame -----------------------------------------------------------------------------------------

const human = (d, name, kind) => {
  const s = block(0.82, 0.14, 0.98), k = d.in(0.92, 1.04), cy = d.in(-0.06, 0.04);
  const top = kind === 'wm' ? d.pick(['helm', 'crown', 'hair', 'band', 'mohawk', 'beanie']) : d.pick(['hair', 'none', 'none', 'cap', 'band', 'hair']);
  return build(s, [(x, y, z) => { if (z > 0.6) { paint(max(rect(x, y - cy, 0.66, 0.74, 0.3), 0.8 - z), FACE); visage(x, y, z, k, cy, 0.96, FACE, EYE, CHEEK); } },
    top === 'hair' && mop(d), top === 'cap' && hats.beanie(d), top === 'beanie' && hats.beanie(d), top === 'crown' && hats.crown(d), top === 'mohawk' && crest(s, 0.24, 4),
    top === 'band' && ((x, y, z) => add(max(abs(y - cy - 0.52 * k) - 0.09, abs(cap(x, y, z, 0.86, 0.16, 0, 1.1)) - 0.05), MARK)),
    top === 'helm' && ((x, y, z, ax) => { add(max(egg(x, y - 0.3, z - 0.8, 0.92, 0.74, 0.56), 0.34 * (1 - ax) - 0.1 - y + cy + 0.32), ROOF); add(limb(ax, y, z, 0.72, 0.3, 0.98, 0.72, -0.4, 0.86, 0.13, 0.1), ROOF); add(box(x, y - 0.5, z - 1.32, 0.05, 0.36, 0.1, 0.03), MARK); }),
    kind === 'bm' && beard(s, cy - 0.42, d.in(0.5, 0.64), d.in(0.3, 0.44)), kind === 'bm' && ((x, y, z, ax) => add(limb(ax, y, z, 0.03, cy - 0.24, 1.12, 0.32, cy - 0.34, 1.02, 0.08, 0.03), MANE)), kind === 'bm' && d.odds(0.4) && anyHat(d),
    kind !== 'bm' && d.odds(0.25) && ((x, y, z, ax) => paint(max(abs(ax - 0.36) - 0.05, abs(y - cy + 0.1) - 0.2, 0.8 - z), MARK))]);
};

const FRAMES = {
  fa: (d, n) => human(d, n, 'fa'), wm: (d, n) => human(d, n, 'wm'), bm: (d, n) => human(d, n, 'bm'),
  oc(d) {
    const s = head(d.in(0.7, 0.8), d.in(0.6, 0.7), d.in(0.5, 0.6), 0.76, 0.72, d.in(0.2, 0.28)), spike = d.odds(0.3);
    return build(s, [tentacles(d), eyes(s, d.pick(['slant', 'ball', 'socket', 'bead', 'coin']), d.in(0.32, 0.42), 0.16, d.in(0.12, 0.18)), d.odds(0.6) && brows(s, 0.3, d.in(0.06, 0.2), 0.09), spike && crest(s, 0.2), !spike && d.odds(0.4) && speckle(5, 0.36), d.odds(0.2) && anyHat(d)], 0.72);
  },
  dr(d, name) {
    if (/snak|serp|basil|cobra|naja/i.test(name) || d.odds(0.16)) {
      const s = block(0.8, 0.2, 0.6);
      return build(s, [(x, y, z) => { add(coil(x, y, z - 0.72, 0.8, 1.7, 0.2, 0.4) - 0.012 * sin(atan2(y, x) * 40), BODY); const h = limb(x, y, z, 0, 0.06, 0.98, 0, -0.34, 1.1, 0.26, 0.2); melt(h, 0.06, BODY); add(limb(abs(x), y, z, 0.03, -0.54, 1.08, 0.07, -0.78, 1.04, 0.03, 0.015), CHEEK); }, (x, y, z, ax) => { add(ball(ax - 0.17, y + 0.12, z - 1.24, 0.08), EYE); paint(max(abs(ax - 0.17) - 0.02, 1.2 - z, abs(y + 0.14) - 0.09), PUPIL); }], 0.75);
    }
    const s = head(0.72, 0.8, 0.44), scale = d.in(5, 7);
    return build(s, [(x, y, z) => swell(0.02 * (abs(sin(x * scale * 2 + (floor(y * scale) & 1) * 1.57)) + abs(((y * scale + 40) % 1) - 0.5) - 0.8)), d.pick([horns.back(s, 0.36), horns.back(s, 0.44), horns.antler(s, 0.36), horns.bull(s, 0.26)]), jaws(s, 0.04, d.in(0.3, 0.46), d.in(0.24, 0.29), true),
      eyes(s, d.pick(['slant', 'ball']), 0.36, 0.2, 0.13), brows(s, 0.32, 0.12, 0.09, d.odds(0.5) ? MANE : BODY), (x, y, z, ax) => add(limb(ax, y, z, 0.64, 0.24, 0.9, 1.04, 0.44, 0.96, 0.14, 0.03), MANE), (x, y, z, ax) => add(limb(ax, y, z, 0.66, -0.04, 0.82, 1.04, 0.0, 0.8, 0.12, 0.03), MANE), d.odds(0.5) && ((x, y, z, ax) => add(tube(ax, y, z, [0.2, -0.36, 1.14, 0.05, 0.5, -0.5, 1.2, 0.04, 0.8, -0.3, 1.3, 0.02]), MARK)), (x, y, z, ax) => carve(ball(ax - 0.11, y + 0.42, z - s.top(0, 0) - 0.24, 0.05), 0.02, PUPIL)], 0.7);
  },
  fg(d) {
    const s = head(0.72, 0.72, 0.5);
    return build(s, [thornsAll(d.int(11, 15), 0.14), eyes(s, d.pick(['ball', 'socket', 'coin']), 0.31, 0.18, 0.17), (x, y, z) => { melt(ring(x, y + 0.2, z - s.top(0, -0.2), 0.11, 0.055), 0.03, BODY); carve(max(hypot(x, y + 0.2) - 0.07, 0.9 - z), 0.02, PUPIL); }, d.odds(0.5) && brows(s, 0.38, d.in(-0.1, 0.1), 0.07)], 0.72);
  },
  as(d, name) {
    const bear = d.odds(0.4), cat = !bear && d.odds(0.4), a = d.in(0.58, 0.7), b = d.in(0.48, 0.58);
    const s = block(0.82, 0.2, 0.95);
    return build(s, [(x, y, z, ax) => {
      hood(x, y, z, a, b, -0.06, BODY, FACE);
      if (bear) roundEar(ax, y, z, 0.62, 0.74, 1.02, 0.24, BODY, EAR);
      if (cat) pointEar(ax, y, z, 0.58, 0.68, 1.0, 0.22, 0.42, 0.14, BODY, EAR);
      add(hypot(disc(x, y + 0.06, a * 1.02, b * 1.02), z - 1.02) - 0.05, MARK);
    }, d.odds(0.55) ? ((x, y, z) => { if (z > 0.8) paint(max(disc(x, y + 0.06, a, b), 0.9 - z), WATER); }) : [eyes({ top: () => 1.16 }, d.pick(['bead', 'oval', 'shut']), 0.22, 0.0, 0.09), (x, y, z, ax) => { melt(egg(x, y + 0.16, z - 1.15, 0.15, 0.1, 0.08), 0.03, MUZZLE); add(egg(x, y + 0.11, z - 1.23, 0.06, 0.04, 0.035), NOSE); }],
      (x, y, z, ax) => { add(box(x, y + 0.86, z - 0.62, 0.2, 0.08, 0.12, 0.03), MARK); add(limb(ax, y, z, 0.8, 0.0, 0.7, 0.9, -0.44, 0.52, 0.14, 0.14), PAW); }, d.odds(0.3) && phones()]);
  },
  gm(d) {
    const s = head(0.84, 0.8, 0.48), two = d.odds(0.45);
    return build(s, [(x, y, z, ax) => {
      add(ring(ax - 0.36, y - 0.18, z - s.top(0.36, 0.18), 0.24, 0.07), MARK); add(egg(ax - 0.36, y - 0.18, z - s.top(0.36, 0.18), 0.21, 0.21, 0.09), EYE);
      if (two) add(limb(ax, y, z, 0.2, -0.24, 1.02, 0.56, -0.56, 1.02, 0.2, 0.22), MARK); else add(limb(x, y, z, 0, -0.16, 1.04, 0, -0.56, 1.14, 0.22, 0.27), MARK);
      paint(max(abs(((x * 7 + 40) % 1) - 0.5) - 0.2, y + 0.44, 1.12 - z), PUPIL); add(limb(ax, y, z, 0.6, 0.2, 0.98, 0.92, 0.34, 0.76, 0.06, 0.06), MANE);
    }, d.odds(0.3) && hats.beanie(d)]);
  },
  he(d, name) {
    const s = head(0.88, 0.84, d.in(0.5, 0.6)), kind = /troop|0\d/i.test(name) ? 'trooper' : /spart|knight|beow|frost/i.test(name) ? 'knight' : d.pick(['bar', 'knight', 'trooper', 'dome', 'bar']);
    return build(s, [(x, y, z, ax) => {
      if (kind === 'bar') { const v = abs(y - 0.08) - 0.17; carve(max(v, 0.72 - z), 0.03, PUPIL); add(max(egg(x, y - 0.05, z - 0.7, 0.85, 0.81, 0.53), v + 0.02), EYE); paint(max(abs(y - 0.14) - 0.03, 0.9 - z, abs(x + 0.2) - 0.2), MARK); }
      if (kind === 'knight') { carve(max(min(rect(x, y - 0.14, 0.6, 0.06, 0.02), rect(x, y + 0.28, 0.05, 0.38, 0.02)), 0.72 - z), 0.02, PUPIL); add(box(x, y - 0.44, z - 1.2, 0.06, 0.42, 0.16, 0.03), MANE); paint(dots(ax, y, z), PUPIL); }
      if (kind === 'trooper') { carve(down(poly(ax, y, [0.08, 0.02, 0.54, 0.16, 0.56, 0.3, 0.12, 0.26]), z, 0.94), 0.03, EYE); melt(limb(ax, y, z, 0.04, 0.36, 1.18, 0.62, 0.4, 1.04, 0.07), 0.04, BODY); carve(max(rect(every(x, 5, 0.12), y + 0.34, 0.03, 0.12, 0.01), 0.8 - z), 0.02, PUPIL); add(hypot(y + 0.36, z - 0.8, ax - 0.5) - 0.15, MARK); }
      if (kind === 'dome') { add(egg(x, y - 0.02, z - 0.78, 0.68, 0.6, 0.5), EYE); add(ring(x, y - 0.02, z - 1.0, 0.62, 0.07), MARK); }
    }, d.odds(0.4) && phones(), d.odds(0.25) && horns.nub(s, 0.3, 0.5), d.odds(0.3) && ((x, y, z) => { add(limb(x, y, z, 0.66, 0.5, 1.0, 0.7, 0.62, 1.44, 0.035), MARK); add(ball(x - 0.7, y - 0.62, z - 1.46, 0.08), CHEEK); })], 0.75);
  },
  ro(d) {
    const s = d.odds(0.6) ? block(d.in(0.8, 0.9), 0.06, 1) : head(0.84, 0.8, 0.46), e = d.pick(['coin', 'screen', 'square', 'ball', 'bar']), y0 = d.in(0.12, 0.24);
    return build(s, [e === 'coin' && eyes(s, 'coin', 0.34, y0, 0.18), e === 'ball' && eyes(s, 'ball', 0.34, y0, 0.18), (x, y, z, ax) => {
      const z0 = s.top(0.3, y0);
      if (e === 'square') { carve(down(rect(ax - 0.34, y - y0, 0.19, 0.16, 0.03), z, z0 - 0.1), 0.02, PUPIL); add(box(ax - 0.34, y - y0, z - z0 + 0.1, 0.13, 0.1, 0.05, 0.02), EYE); }
      if (e === 'screen') { carve(down(rect(x, y - 0.02, 0.62, 0.52, 0.1), z, z0 - 0.08), 0.02, PUPIL); add(box(ax - 0.26, y - y0, z - z0 + 0.08, 0.08, 0.14, 0.03, 0.02), EYE); add(box(x, y + 0.26, z - z0 + 0.08, 0.2, 0.04, 0.03, 0.01), EYE); }
      if (e === 'bar') { carve(down(rect(x, y - y0, 0.62, 0.13, 0.04), z, z0 - 0.1), 0.02, PUPIL); add(box(x - 0.16, y - y0, z - z0 + 0.09, 0.2, 0.07, 0.04, 0.03), EYE); }
      if (e !== 'screen') { const z1 = s.top(0, -0.36); carve(down(rect(x, y + 0.36, 0.44, 0.13, 0.03), z, z1 - 0.1), 0.02, PUPIL); add(box(every(x, 5, 0.17), y + 0.36, z - z1 + 0.05, 0.05, 0.12, 0.05, 0.01), TOOTH); }
      add(smax(hypot(y - 0.1, z - 0.62) - 0.2, abs(ax - 0.94) - 0.09, 0.03), MARK);
      paint(max(hypot(ax - 0.7, abs(y) - 0.72) - 0.06, 0.9 - z), MARK);
    }, d.odds(0.6) && ((x, y, z) => { add(limb(x, y, z, 0.3, 0.6, 1.0, 0.34, 0.68, 1.4, 0.035), MARK); add(ball(x - 0.34, y - 0.68, z - 1.44, 0.1), CHEEK); }), d.odds(0.35) && ((x, y, z) => carve(max(abs(abs(x) - 0.62) - 0.015, 0.9 - z), 0.01))], 0.8);
  },
  hd(d) {
    const s = head(0.86, 0.86, 0.52);
    return build(s, [(x, y, z, ax) => { melt(limb(x, y, z, 0, 0.4, 1.12, 0, 0.72, 1.36, 0.28, 0.08), 0.1, BODY); carve(egg(x, y + 0.16, z - 1.2, 0.5, 0.48, 0.44), 0.05, PUPIL); swell(0.02 * sin(ax * 16 + y * 5) * smooth(0.1, -0.5, y)); },
      d.odds(0.6) ? ((x, y, z, ax) => { add(ball(ax - 0.19, y + 0.02, z - 0.88, 0.09), EYE); }) : ((x, y, z, ax) => { add(egg(x, y + 0.14, z - 0.84, 0.3, 0.32, 0.2), FACE); carve(ball(ax - 0.12, y + 0.06, z - 1.04, 0.09), 0.02, PUPIL); add(box(every(x, 4, 0.08), y + 0.34, z - 0.98, 0.03, 0.05, 0.04, 0.01), TOOTH); }), (x, y, z) => { add(egg(x, y + 0.8, z - 0.66, 0.13, 0.1, 0.14), MARK); }, d.odds(0.4) && ((x, y, z) => { add(limb(x, y, z, 0.86, -0.6, 0.1, 0.8, 0.0, 1.5, 0.05), MARK); add(tube(x, y, z, [0.8, 0, 1.5, 0.06, 0.4, 0.02, 1.58, 0.06, 0.1, -0.1, 1.44, 0.02]), TOOTH); })], 0.75);
  },
  mk(d) {
    const s = block(0.82, 0.14, 0.8), n = d.int(5, 8), w = d.in(0.56, 0.72), long = d.in(0.72, 0.86), P = [0, 0.74, w * 0.7, 0.7, w, 0.3, w * 0.9, -0.2, w * 0.5, -long + 0.1, 0, -long];
    const Q = [...P, ...P.slice(2, 10).reduce((a, _, i, l) => (i % 2 ? a : [...a, -l[l.length - 2 - i], l[l.length - 1 - i]]), [])];
    const F = { top: (u, v) => 1.16 - 0.3 * u * u };
    return build(s, [(x, y, z, ax) => { add(smax(poly(x, y, Q) - 0.05, max(z - 1.16 + 0.3 * ax * ax, 0.7 - z), 0.1), FACE); }, eyes(F, d.pick(['slant', 'hollow', 'slant', 'shut']), 0.3, 0.12, d.in(0.13, 0.18)), (x, y, z) => melt(limb(x, y, z, 0, 0.32, 1.14, 0, -0.12, 1.24, 0.05, 0.09), 0.06, FACE),
      d.pick([smile(F, -0.42, 0.22), grin(F, -0.42, 0.3, 6), (x, y, z) => carve(egg(x, y + 0.4, z - 1.16, 0.12, 0.12, 0.14), 0.03, PUPIL)]), d.odds(0.6) && ((x, y, z, ax) => paint(max(sin(atan2(y - 0.1, ax) * n * 2), abs(hypot(ax - 0.3, (y - 0.1) * 0.8) - 0.36) - 0.08, 0.9 - z), MARK)), d.odds(0.45) && horns.nub(s, 0.36, 0.36), d.odds(0.35) && brows(F, 0.32, 0.12, 0.06, MARK)], 0.75);
  },
  hn(d, name) {
    if (/meow|bear|trif|paw|nutria|hamst|^kl/i.test(name)) { const s = head(0.86, 0.84, 0.44); return build(s, [(x, y, z, ax) => { add(egg(x, y + 0.24, z - s.top(0, -0.24), 0.36, 0.28, 0.12), CHEEK); add(egg(ax - 0.18, y - 0.36, z - s.top(0.18, 0.36), 0.14, 0.18, 0.1), CHEEK); add(egg(ax - 0.52, y - 0.12, z - s.top(0.5, 0.12), 0.13, 0.17, 0.1), CHEEK); }, d.odds(0.5) && ((x, y, z, ax) => add(limb(every(ax - 0.36, 2, 0.34), y, z, 0, 0.62, 0.98, 0, 0.92, 1.1, 0.06, 0.015), TOOTH))]); }
    const s = block(0.8, 0.16, 0.7), b = d.in(0.2, 0.42), z1 = d.in(1.1, 1.3), claw = d.odds(0.3);
    return build(s, [(x, y, z) => { add(egg(x, y + 0.34, z - 0.74, 0.62, 0.46, 0.3), PAW); const i = clampInt((x + 0.6) / 0.38), u = x + 0.57 - i * 0.38, l = [0, 0.1, 0.08, -0.04][i]; add(min(limb(u, y, z, 0, -0.12, 0.86, 0, b + l * 0.5, z1, 0.15, 0.14), limb(u, y, z, 0, b + l * 0.5, z1, 0, b + 0.34 + l, z1 - 0.22, 0.14, 0.12)), PAW); paint(max(ball(u, y - b - 0.36 - l, z - z1 + 0.12, 0.13), z1 - 0.2 - z), claw ? HORN : CHEEK); add(tube(x, y, z, [0.5, -0.5, 0.8, 0.16, 0.86, -0.2, 0.96, 0.14, 0.86, 0.1, 1.06, 0.11]), PAW); }], 0.8);
  },
  ey(d) {
    const r = d.in(0.56, 0.72), s = block(0.84, 0.18, 0.86), lids = d.odds(0.6), veins = d.odds(0.6), many = d.odds(0.25);
    if (many) return build(s, [(x, y, z) => { const E = [[-0.36, 0.3, 0.34], [0.4, 0.42, 0.26], [0.3, -0.2, 0.36], [-0.4, -0.42, 0.28], [0.02, 0.78, 0.17]]; for (const [a, b, q] of E) { melt(ring(x - a, y - b, z - 0.86, q, 0.08), 0.05, BODY); add(ball(x - a, y - b, z - 0.86, q), EYE); paint(max(hypot(x - a, y - b + 0.05) - q * 0.5, 0.95 - z), MARK); paint(max(hypot(x - a, y - b + 0.05) - q * 0.24, 0.95 - z), PUPIL); } }]);
    return build(s, [(x, y, z) => { add(ball(x, y, z - 0.78, r), EYE); if (veins) paint(max(abs(noise(x * 4, y * 4, z * 4, 3) - 0.5) - 0.02, 0.34 - hypot(x, y)), CHEEK); paint(max(hypot(x, y + 0.08) - r * 0.5, 1 - z), MARK); paint(max(hypot(x, y + 0.08) - r * 0.24, 1 - z), PUPIL); paint(ball(x + 0.14, y - 0.1, z - 0.78 - r, 0.12), TOOTH); if (lids) { add(max(ball(x, y, z - 0.78, r + 0.09), 0.3 - y - 0.2 * x * x), BODY); add(max(ball(x, y, z - 0.78, r + 0.09), y + 0.42 - 0.2 * x * x), BODY); } }]);
  },
  bo(d, name) {
    const kind = /heart|coeur|stitch/i.test(name) ? 'heart' : d.pick(['brain', 'teeth', 'heart', 'brain', 'tongue']), s = block(0.82, 0.18, 0.72);
    return build(s, [(x, y, z, ax) => {
      if (kind === 'brain') { add(egg(ax - 0.34, y, z - 0.8, 0.46, 0.76, 0.42) - 0.045 * sin(noise(x * 2.4, y * 2.4, z * 2.4, 5) * 34), CHEEK); }
      if (kind === 'heart') { const q = max(heart(x, y + 0.02, 0.86), abs(z - 0.8) - 0.3); add(smax(heart(x, y + 0.02, 0.92), abs(z - 0.76) - 0.34, 0.34), CHEEK); if (q < 0.1) paint(max(abs(noise(x * 3, y * 3, 1, 5) - 0.5) - 0.02, 0.8 - z), MARK); add(limb(x, y, z, 0.1, 0.5, 0.96, 0.2, 0.8, 1.1, 0.12), MARK); }
      if (kind === 'teeth') { melt(egg(x, y + 0.06, z - 0.8, 0.8, 0.62, 0.34), 0.05, CHEEK); carve(max(disc(x, y + 0.06, 0.6, 0.28), 0.9 - z), 0.03, PUPIL); add(box(every(x, 6, 0.18), y - 0.12, z - 0.98, 0.08, 0.11, 0.12, 0.04), TOOTH); add(box(every(x, 6, 0.18), y + 0.24, z - 0.96, 0.08, 0.11, 0.12, 0.04), TOOTH); }
      if (kind === 'tongue') { carve(max(disc(x, y - 0.1, 0.62, 0.46), 0.5 - z), 0.04, PUPIL); add(tube(x, y, z, [0, 0.3, 0.7, 0.3, 0, -0.3, 0.96, 0.33, 0.02, -0.9, 0.7, 0.28, 0, -1.02, 0.34, 0.2]), CHEEK); carve(max(abs(x) - 0.02, y - 0.2, 0.6 - z), 0.04, CHEEK); add(box(every(x, 6, 0.17), y - 0.46, z - 0.72, 0.075, 0.07, 0.12, 0.03), TOOTH); }
    }], 0.7);
  },
  bg: (d) => { const s = head(0.8, 0.84, 0.5); return build(s, [(x, y, z, ax) => { carve(max(abs(x) - 0.018, y - 0.36, 0.8 - z), 0.02, PUPIL); add(egg(x, y + 0.62, z - 0.92, 0.42, 0.3, 0.26), MANE); add(limb(ax, y, z, 0.12, -0.78, 1.0, 0.34, -1.0, 1.26, 0.05, 0.03), MANE); add(limb(ax, every(y, 3, 0.42), z, 0.7, 0, 0.5, 1.02, 0, 0.2, 0.07), MANE); paint(max(hypot(ax - 0.36, abs(y - 0.1) - 0.24) - 0.12, 0.8 - z), MARK); add(ball(ax - 0.2, y + 0.82, z - 1.06, 0.1), EYE); }]); },
};
const clampInt = (v) => max(0, min(3, floor(v)));
const dots = (ax, y) => { const u = every(ax - 0.34, 3, 0.13), v = every(y + 0.34, 3, 0.13); return hypot(u, v) - 0.032; };

// --- things that are not alive ---------------------------------------------------------------------------------------------------------

const star = (x, y, n, r, dent) => { const s = PI / n; let a = atan2(x, y); a = abs(a - 2 * s * Math.round(a / (2 * s))); const q = hypot(x, y); return (q * cos(a) + q * sin(a) * ((r - r * dent * cos(s)) / (r * dent * sin(s))) - r) * 0.5; };
const heart = (x, y, r) => { const a = abs(x) / r, v = y / r; return (v > 0.35 ? hypot(a - 0.45, v - 0.35) - 0.5 : max(a * 0.76 - v * 0.65 - 0.52, -9)) * r; };
const petals = (x, y, n, r) => hypot(x, y) - r * (0.62 + 0.38 * abs(cos((atan2(x, y) * n) / 2)));
const EMBLEMS = {
  star: (x, y) => star(x, y, 5, 0.52, 0.45), sun: (x, y) => star(x, y, 9, 0.54, 0.62), heart: (x, y) => heart(x, y, 0.5), flower: (x, y) => petals(x, y, 5, 0.5), daisy: (x, y) => max(petals(x, y, 8, 0.52), 0.12 - hypot(x, y)),
  moon: (x, y) => max(hypot(x, y) - 0.48, 0.42 - hypot(x - 0.2, y - 0.1)), bolt: (x, y) => poly(x, y, [0.12, 0.6, -0.34, -0.08, -0.04, -0.08, -0.14, -0.6, 0.34, 0.12, 0.06, 0.12]), cross: (x, y) => min(rect(x, y, 0.13, 0.54, 0.02), rect(x, y - 0.14, 0.36, 0.13, 0.02)),
  drop: (x, y) => min(hypot(x, y + 0.14) - 0.32, poly(x, y, [0, 0.56, 0.28, 0.02, -0.28, 0.02])), eye: (x, y) => max(max(hypot(x, y + 0.42) - 0.68, hypot(x, y - 0.42) - 0.68), 0.12 - hypot(x, y)), paw: (x, y) => min(disc(x, y + 0.16, 0.28, 0.22), disc(abs(x) - 0.13, y - 0.3, 0.1, 0.14), disc(abs(x) - 0.38, y - 0.12, 0.1, 0.14)),
  skull: (x, y) => max(min(disc(x, y - 0.1, 0.42, 0.38), rect(x, y + 0.32, 0.24, 0.16, 0.05)), 0.12 - hypot(abs(x) - 0.17, y - 0.06), 0.05 - hypot(x, y + 0.14)), crown: (x, y) => poly(x, y, [-0.46, -0.34, 0.46, -0.34, 0.52, 0.36, 0.24, 0.02, 0, 0.48, -0.24, 0.02, -0.52, 0.36]),
  gem: (x, y) => max(poly(x, y, [-0.28, 0.4, 0.28, 0.4, 0.52, 0.12, 0, -0.54, -0.52, 0.12]), 0.018 - abs(y - 0.12)), ring: (x, y) => abs(hypot(x, y) - 0.4) - 0.08, tri: (x, y) => abs(tri(x, y + 0.08, 0.54)) - 0.06, smile: (x, y) => min(max(abs(hypot(x, y) - 0.34) - 0.05, y + 0.06), hypot(abs(x) - 0.18, y - 0.22) - 0.09),
  leaf: (x, y) => max(hypot(x - 0.36, y) - 0.6, hypot(x + 0.36, y) - 0.6, 0.02 - abs(x)), pine: (x, y) => min(poly(x, y, [0, 0.58, 0.24, 0.2, -0.24, 0.2]), poly(x, y, [0, 0.36, 0.32, -0.08, -0.32, -0.08]), poly(x, y, [0, 0.1, 0.4, -0.38, -0.4, -0.38]), rect(x, y + 0.46, 0.07, 0.1)), cloud: (x, y) => min(disc(x, y + 0.12, 0.52, 0.18), hypot(x + 0.16, y - 0.06) - 0.24, hypot(x - 0.18, y - 0.0) - 0.2),
  hex: (x, y) => max(max(abs(x) * 0.866 + abs(y) * 0.5, abs(y)) - 0.46, 0.3 - max(abs(x) * 0.866 + abs(y) * 0.5, abs(y))), wave: (x, y) => abs(((y + 0.1 * sin(x * 9) + 0.6) % 0.3) - 0.15) - 0.05 + max(0, hypot(x, y) - 0.54), arrow: (x, y) => min(rect(x, y + 0.16, 0.1, 0.34, 0.02), poly(x, y, [0, 0.54, 0.38, 0.12, -0.38, 0.12])), face: (x, y) => min(disc(abs(x) - 0.2, y - 0.14, 0.08, 0.16), max(abs(hypot(x, y + 0.02) - 0.28) - 0.045, y + 0.12)), sword: (x, y) => min(poly(x, y, [0, 0.62, 0.09, 0.46, 0.09, -0.18, -0.09, -0.18, -0.09, 0.46]), rect(x, y + 0.22, 0.28, 0.05), rect(x, y + 0.42, 0.05, 0.16)),
};
const EMBLEM_HINTS = [[/pine|tree/i, 'pine'], [/cloud/i, 'cloud'], [/skull|mortem|death|reaper|dread/i, 'skull'], [/cross|pray|templ/i, 'cross'], [/drip|drop|blood/i, 'drop'], [/crescent|moon|lun/i, 'moon'], [/ros[ea]|sakura|flower|flor|daisy/i, 'flower'], [/heart|love|luc/i, 'heart'], [/star/i, 'star'], [/hex/i, 'hex'], [/420|weed|leaf/i, 'leaf'], [/king|queen|crown|princ/i, 'crown'], [/smil|happy|shitface/i, 'smile'], [/bolt|thun|volt/i, 'bolt'], [/paw|cat|bear/i, 'paw'], [/eye|see/i, 'eye'], [/sword|blade|knight/i, 'sword'], [/wave|sea|sunk|ocean/i, 'wave'], [/sun|sol/i, 'sun'], [/gem|crystal|ice/i, 'gem']];
const hint = (list, name) => list.find(([re]) => re.test(name))?.[1];

const THINGS = {
  lo(d, name) {
    const f = EMBLEMS[hint(EMBLEM_HINTS, name) ?? d.pick(Object.keys(EMBLEMS))], sunk = d.odds(0.45), frame = d.odds(0.25), t = d.in(0.66, 0.76), tile = d.odds(0.25), k = d.in(0.88, 1.08);
    return plain((x, y, z) => { add(cap(x, y, z, t, 0.05, 0.03), BODY); if (z < 0.7) return; const m = f(x / k, (y - 0.02) / k) * k; if (tile) paint(max(rect(x, y, 0.62, 0.62, 0.1), 0.9 - z), FACE); if (sunk) carve(down(m, z, 0.93), 0.015, MARK); else add(slab(m, z, 0.9, 1.1, 0.02), MARK); if (frame) carve(max(abs(rect(x, y, 0.62, 0.62, 0.12)) - 0.02, 0.96 - z), 0.02, MARK); });
  },
  bl(d) {
    const t = d.in(0.66, 0.8), soft = d.pick([0.04, 0.06, 0.12, 0.2]), dish = d.pick([0, 0.03, 0.06]), kind = d.pick(['plain', 'plain', 'tile', 'lip', 'step', 'dome']);
    return plain((x, y, z) => { add(cap(x, y, z, t, soft, dish, 1.02), BODY); if (kind === 'dome') melt(egg(x, y, z - 0.6, 0.84, 0.84, 0.58), 0.1, BODY); if (z < 0.4) return; if (kind === 'tile') paint(max(rect(x, y, t * 0.88, t * 0.88, 0.1), 0.94 - z), FACE); if (kind === 'lip') carve(down(rect(x, y, t * 0.8, t * 0.8, 0.12), z, 0.92), 0.03, FACE); if (kind === 'step') add(box(x, y, z - 0.98, t * 0.66, t * 0.66, 0.14, 0.06), FACE); });
  },
  tx(d, name) {
    const kind = hint([[/drip|slim|melt|goo/i, 'drip'], [/brick|castle/i, 'brick'], [/scale|dragon|fish/i, 'scale'], [/hex|honey|bee/i, 'hex'], [/facet|diamond|crystal|poly/i, 'facet'], [/ripple|wave|sand|zen/i, 'ripple'], [/crack|lava|volc|ston|rock/i, 'crack'], [/swirl|vortex|spiral/i, 'swirl'], [/knit|weav|bask/i, 'weave'], [/stud|spik/i, 'stud']], name) ?? d.pick(['drip', 'scale', 'hex', 'facet', 'ripple', 'crack', 'swirl', 'weave', 'stud', 'rib', 'crater', 'step']);
    const t = d.in(0.7, 0.8), k = d.in(4, 6.5), a = d.in(-0.4, 0.4), q = d.in(0, 9), two = d.odds(0.6), M2 = two ? MARK : BODY;
    return plain((x, y, z) => {
      add(cap(x, y, z, t, 0.07, 0), BODY);
      if (dist() > 0.2) return;
      const u = x * cos(a) - (y - z * 0.6) * sin(a), v = (y - z * 0.6) * cos(a) + x * sin(a);
      if (kind === 'rib') { const w = sin(u * k * 3.4); swell(0.035 * w); if (w > 0.3) paint(-1, M2); }
      if (kind === 'ripple') { const w = sin((hypot(x - 0.3, y - 0.2) + 0.07 * sin(atan2(y - 0.2, x - 0.3) * 3)) * k * 4); swell(0.03 * w); if (w > 0.4) paint(-1, M2); }
      if (kind === 'scale') { const r = floor(v * k), f = v * k - r, c = ((u * k + (r & 1) * 0.5 + 80) % 1) - 0.5, e = hypot(c, f * 0.9) - 0.56; swell(e < 0 ? 0.05 * (0.6 - f) : -0.01); if (e > -0.08) paint(-1, M2); }
      if (kind === 'weave') { const i = floor(u * k), j = floor(v * k), o = (i + j) & 1, w = o ? sin((u * k - i) * PI) : sin((v * k - j) * PI); swell(0.05 * w - 0.02); if (o) paint(-1, M2); }
      if (kind === 'crack' || kind === 'facet') { const c = cells(x * k * 0.55 + q, y * k * 0.55, z * k * 0.55); swell(kind === 'crack' ? (c.edge < 0.09 ? -0.05 : 0) : 0.09 * (c.id - 0.5)); if (kind === 'crack' ? c.edge < 0.09 : c.id > 0.62) paint(-1, M2); }
      if (kind === 'hex') { const hx = u * k * 0.7, hy = v * k * 0.7, r = floor(hy / 0.866), g = hx + (r & 1) * 0.5, e = hypot(g - Math.round(g), hy - (r + 0.5) * 0.866) - 0.42; swell(e < 0 ? 0.03 : -0.03); if (e < 0) paint(-1, M2); }
      if (kind === 'swirl') { const w = sin(atan2(y, x) * 5 + hypot(x, y) * k * 2 - z * 3); swell(0.035 * w); if (w > 0.25) paint(-1, M2); }
      if (kind === 'crater') { const c = cells(x * 2.4 + q, y * 2.4, z * 2.4); swell(c.near < 0.3 ? -0.09 : c.near < 0.4 ? 0.03 : 0); if (c.near < 0.3) paint(-1, M2); }
      if (kind === 'brick') { const r = floor(z * 5.4 + 40), l = abs(x) > abs(y) ? y : x, e = z > 1 ? abs(((x * 2.4 + 40.5) % 1) - 0.5) < 0.44 && abs(((y * 3.4 + 40.5) % 1) - 0.5) < 0.44 : abs(((l * 2.6 + (r & 1) * 0.5 + 40) % 1) - 0.5) < 0.44 && abs(z * 5.4 + 40 - r - 0.5) < 0.42; swell(e ? 0.02 : -0.015); if (!e) paint(-1, M2); }
      if (kind === 'step') { const w = (z + 0.04 * sin(x * 3)) * k; swell(0.06 * (1 - (w - floor(w))) - 0.02); if (floor(w) & 1) paint(-1, M2); }
      if (kind === 'drip') { const l = abs(x) > abs(y) ? y : x, edge = 0.62 - 0.26 * abs(sin(l * k)) - 0.14 * sin(l * 7 + q); if (z > edge) { swell(0.07); paint(-1, MARK); } }
      if (kind === 'stud') { const m = hypot(every(x, 4, 0.36), every(y, 4, 0.36), (z - 1.04) * 0.9) - 0.13; melt(m, 0.02, M2); }
    }, 0.65);
  },
  cr(d) {
    const R = Array.from({ length: d.int(5, 8) }, (_, i) => ({ a: d.in(-0.6, 0.6), b: d.in(-0.55, 0.6), h: d.in(0.3, 0.72), r: d.in(0.16, 0.28), t: d.in(-0.4, 0.4), u: d.in(-0.3, 0.3), m: i % 3 ? BODY : MARK }));
    return plain((x, y, z) => { add(cap(x, y, z, 0.76, 0.06, 0, 0.66), WALL); swell(0.05 * (noise(x * 4, y * 4, z * 4, 3) - 0.5)); for (const c of R) { const w = z - 0.6, u = x - c.a - w * c.t, v = y - c.b - w * c.u, q = max(abs(u) * 0.866 + abs(v) * 0.5, abs(v)); add(max(q - c.r, (q * 0.9 + w - c.h) * 0.74, -w - 0.2) * 0.9, c.m); } }, 0.75);
  },
  rs(d, name) {
    const inside = hint([[/fish|koi|betta|shark|sea|ocean/i, 'fish'], [/flow|petal|rose|bloom|sakura|flor/i, 'flower'], [/skull|death|mort|fossil/i, 'skull'], [/heart|love/i, 'heart'], [/moon|star|cosm|galax|nebul|space/i, 'orb']], name) ?? d.pick(['fish', 'flower', 'skull', 'orb', 'smoke', 'chunks', 'layers', 'heart']);
    const t = d.in(0.66, 0.78), soft = d.pick([0.04, 0.08, 0.2]), q = d.in(0, 9), a = d.in(-1, 1);
    return plain((x, y, z) => {
      add(cap(x, y, z, t, soft, 0), BODY);
      const u = x * cos(a) - y * sin(a), v = y * cos(a) + x * sin(a);
      if (!close()) return;
      paint(z - 0.22 - 0.16 * noise(x * 4 + q, y * 4, z * 4, 3), WALL);
      if (inside === 'fish') { const f = koi((u - 0.12 * sin(v * 3)) / 1.6, v / 1.6); paint(max(f, 0.8 - z), MARK); paint(max(f, min(hypot(u, v - 0.24) - 0.15, hypot(u, v + 0.2) - 0.1), 0.8 - z), CHEEK); }
      if (inside === 'flower') { paint(max(petals(u, v, 5, 0.52), 0.8 - z), MARK); paint(max(hypot(x, y) - 0.12, 0.8 - z), CHEEK); }
      if (inside === 'heart') paint(max(heart(u, v, 0.48), 0.8 - z), MARK);
      if (inside === 'skull') { paint(max(EMBLEMS.skull(x, y), 0.8 - z), MARK); }
      if (inside === 'orb') { paint(max(hypot(x - 0.1, y - 0.1) - 0.34, 0.8 - z), MARK); paint(max(hypot(x - 0.2, y - 0.2) - 0.24, 0.8 - z), CHEEK); }
      if (inside === 'smoke') { const n = noise(x * 2.6 + q, y * 2.6, z * 2.6, 6); if (n > 0.55) paint(-1, MARK); else if (n > 0.48) paint(-1, CHEEK); }
      if (inside === 'chunks') { const c = cells(x * 2 + q, y * 2, z * 2); if (c.near < 0.34) paint(-1, c.id > 0.5 ? MARK : CHEEK); }
      if (inside === 'layers') { const w = z + 0.05 * sin(x * 4 + q) + 0.05 * sin(y * 5); if (w < 0.72 && w > 0.5) paint(-1, MARK); else if (w <= 0.5 && w > 0.34) paint(-1, CHEEK); }
    });
  },
  sc(d, name) {
    const kind = hint([[/betta|coral|ocean|atlant|sea|kraken|zen pond/i, 'sea'], [/forest|timber|terra|viva|leaf|tree|cherry|eden/i, 'wood'], [/cit|8-?bit|pipeline|mecha|island/i, 'town'], [/dragon|snake|lava/i, 'peak']], name) ?? d.pick(['sea', 'wood', 'town', 'peak']);
    const q = d.in(0, 9), T = Array.from({ length: 5 }, () => [d.in(-0.55, 0.55), d.in(-0.35, 0.6), d.in(0.7, 1.15)]);
    return plain((x, y, z) => {
      add(cap(x, y, z, 0.74, 0.05, 0, 0.8), WATER);
      paint(z - 0.3 - 0.2 * noise(x * 3 + q, y * 3, 1, 4), WALL);
      if (z < 0.5) return;
      const n = noise(x * 1.8 + q, y * 1.8, 0.5, 7), land = 0.6 + (kind === 'peak' ? 0.7 : 0.42) * n * smooth(0.86, 0.5, square(x, y));
      add((z - land) * 0.6 + max(0, square(x, y) - 0.72), kind === 'sea' ? WALL : LEAF);
      if (kind === 'peak') { paint(0.98 - z, TOOTH); paint(max(abs(x + 0.2 * sin(y * 6)) - 0.05, z - 1.1), CHEEK); }
      for (const [i, [a, b, k]] of T.entries()) {
        if (kind === 'wood' || (kind === 'town' && i > 2)) { add(limb(x, y, z, a, b, 0.7, a, b, 0.95 + 0.1 * k, 0.05), WALL); add(max(hypot(x - a, y - b) - 0.26 * k * (1.4 - z) * 1.6, 0.9 - z, z - 1.4) * 0.7, i & 1 ? LEAF : MARK); }
        if (kind === 'sea') add(tube(x, y, z, [a, b, 0.66, 0.1, a + 0.06, b + 0.04, 0.92, 0.09, a - 0.04, b + 0.08, 1.0 + 0.16 * k, 0.05]), i & 1 ? MARK : CHEEK);
        if (kind === 'town' && i < 3) { add(box(x - a, y - b, z - 0.86, 0.17, 0.17, 0.24 * k, 0.01), FACE); add(max(abs(x - a) * 0.7 + z - 1.0 - 0.24 * k, 0.86 + 0.2 * k - z, abs(y - b) - 0.2, abs(x - a) - 0.24) * 0.8, ROOF); }
      }
      if (kind === 'sea') paint(max(koi((x - 0.1) / 0.9, (y + 0.56) / 0.6), z - 0.9), MARK);
    }, 0.7);
  },
  fd(d, name) {
    const kind = hint([[/burg|fry|greas|van/i, 'burger'], [/donut|dough/i, 'donut'], [/cake|pud|patis|sweet|dess|brown|tart|tat/i, 'cake'], [/bun|bao|siu|shum|har gow|xlb|jiao|mant|dump|gimme/i, 'bun'], [/can|cup|tea|boba|brew|coffee|jam/i, 'cup'], [/bento|sushi|kizu|zong|onig/i, 'bento'], [/egg/i, 'egg'], [/toast|bread|sandw|pock/i, 'toast'], [/tomat|fruit|apple|garlic|melon|peach|lemon/i, 'fruit'], [/cream|frost|popsic|smor|cone/i, 'cone']], name) ?? d.pick(['burger', 'donut', 'cake', 'bun', 'cup', 'bento', 'toast', 'fruit', 'cone']);
    const cute = d.odds(0.6), top = { burger: 1.12, donut: 0, cake: 1.08, bun: 1.12, cup: 1.06, bento: 0.92, egg: 1.0, toast: 0.92, fruit: 1.16, cone: 1.3 }[kind], F = { top: () => top };
    const face = cute && top ? [eyes(F, 'bead', 0.24, 0.02, 0.09), smile(F, -0.2, 0.12), blush(F, 0.42, -0.1)] : [];
    const s = { top: () => top, run(x, y, z) {
      const r = hypot(x, y);
      if (kind === 'burger') { add(smax(r - 0.86, abs(z - 0.2) - 0.18, 0.12), BODY); add(smax(r - 0.92, abs(z - 0.44) - 0.08, 0.06), CHEEK); add(smax(r - 0.9 - 0.06 * sin(atan2(y, x) * 9), abs(z - 0.55) - 0.045, 0.03), LEAF); add(max(egg(x, y, z - 0.6, 0.88, 0.88, 0.54), 0.6 - z), BODY); if (close() && z > 0.8) paint(max(cells(x * 3.4, y * 3.4, z * 3.4).near - 0.2, 0.86 - z), TOOTH); }
      if (kind === 'donut') { add(ring(x, y, z - 0.42, 0.56, 0.4), BODY); add(max(ring(x, y, z - 0.45, 0.56, 0.42), 0.5 + 0.06 * sin(atan2(y, x) * 7) - z), CHEEK); if (close() && z > 0.6) { const c = cells(x * 4.4, y * 4.4, z * 4.4); paint(max(c.near - 0.22, 0.66 - z), c.id > 0.5 ? MARK : TOOTH); } }
      if (kind === 'cake') { add(smax(square(x, y) - 0.84, abs(z - 0.4) - 0.4, 0.05), BODY); paint(abs(z - 0.42) - 0.07, CHEEK); add(smax(square(x, y) - 0.9, max(z - 1.0, 0.72 + 0.09 * sin(x * 9) + 0.09 * sin(y * 9) - z), 0.06), FACE); if (!cute) { add(egg(x, y, z - 1.12, 0.2, 0.2, 0.22), CHEEK); } for (let i = 0; i < 6; i++) add(ball(x - 0.66 * cos(i * 1.047), y - 0.66 * sin(i * 1.047), z - 1.02, 0.15), TOOTH); }
      if (kind === 'bun') { add(egg(x, y, z - 0.42, 0.9, 0.9, 0.7) - 0.03 * sin(atan2(y, x) * 14) * smooth(0.6, 0.2, r) * smooth(0.6, 1, z), BODY); if (!cute) add(ball(x, y, z - 1.1, 0.13), CHEEK); add(smax(r - 0.96, abs(z - 0.08) - 0.08, 0.03), WALL); }
      if (kind === 'cup') { add(smax(r - 0.62 - 0.14 * z, abs(z - 0.5) - 0.5, 0.05), BODY); carve(max(r - 0.62, 0.9 - z), 0.03, CHEEK); add(hypot(hypot(x - 0.8, z - 0.52) - 0.22, y) - 0.08, BODY); paint(max(abs(z - 0.5) - 0.12, 0.5 - r), MARK); add(limb(x, y, z, 0.3, 0.2, 0.7, 0.4, 0.44, 1.5, 0.05), MARK); }
      if (kind === 'bento') { add(box(x, y, z - 0.34, 0.94, 0.94, 0.34, 0.12), WALL); add(box(x + 0.36, y, z - 0.7, 0.4, 0.74, 0.2, 0.12), TOOTH); add(box(x + 0.36, y + 0.0, z - 0.76, 0.42, 0.18, 0.18, 0.04), PUPIL); add(ball(x - 0.42, y - 0.42, z - 0.74, 0.24), CHEEK); add(ball(x - 0.42, y + 0.1, z - 0.74, 0.22), LEAF); add(egg(x - 0.42, y + 0.56, z - 0.72, 0.28, 0.2, 0.18), MARK); }
      if (kind === 'egg') { add(smax(disc(x, y, 0.92 + 0.05 * sin(atan2(y, x) * 5), 0.86), abs(z - 0.2) - 0.18, 0.12), FACE); add(egg(x, y - 0.04, z - 0.36, 0.52, 0.5, 0.64), MARK); }
      if (kind === 'toast') { add(smax(min(rect(x, y + 0.14, 0.8, 0.76, 0.1), rect(x, y - 0.5, 0.9, 0.36, 0.3)), abs(z - 0.42) - 0.42, 0.06), WALL); paint(max(min(rect(x, y + 0.14, 0.68, 0.64, 0.1), rect(x, y - 0.5, 0.76, 0.24, 0.24)), 0.8 - z), BODY); add(box((x * 0.9 + y * 0.4) - 0.1, y * 0.9 - x * 0.4 - 0.44, z - 0.88, 0.2, 0.18, 0.08, 0.04), MARK); }
      if (kind === 'fruit') { add(egg(x, y, z - 0.56, 0.9, 0.88, 0.62) + 0.03 * cos(atan2(y, x) * 5) * smooth(0.7, 0.2, r), BODY); add(limb(x, y, z, 0, 0.36, 1.06, 0.06, 0.48, 1.42, 0.07, 0.05), WALL); add(petalLeaf(x, y - 0.38, z - 1.14), LEAF); }
      if (kind === 'cone') { add(limb(x, y, z, 0, 0, 0.1, 0, 0, 0.7, 0.5, 0.74), WALL); swell(0.02 * (sin((x + z) * 16) > 0.7 || sin((x - z) * 16) > 0.7 ? 1 : 0)); add(egg(x, y, z - 0.86, 0.84, 0.82, 0.46) - 0.03 * sin(atan2(y, x) * 7 + z * 9), BODY); if (!cute) add(ball(x, y, z - 1.38, 0.17), CHEEK); }
    } };
    return build(s, face, 0.7);
  },
  bd(d, name) {
    const kind = hint([[/castle|tower|throne|chess/i, 'tower'], [/box|gift|cube|present|thing/i, 'box'], [/gate|door|portal|escape/i, 'gate'], [/house|camp|timber|beach|haunt|flat/i, 'house']], name) ?? d.pick(['tower', 'box', 'gate', 'house']);
    return plain((x, y, z, ax) => {
      if (kind === 'tower') { add(cap(x, y, z, 0.8, 0.1, 0, 0.7), BODY); bricks(x, y, z); add(max(hypot(ax - 0.5, y - 0.3) - 0.28, z - 1.1), BODY); add(limb(ax, y, z, 0.5, 0.3, 1.1, 0.5, 0.3, 1.5, 0.36, 0.02), ROOF); add(box(x, y - 0.1, z - 0.84, 0.3, 0.3, 0.24, 0.02), BODY); add(posts(x, y + 0.2, z, 12, 0.7, 0.84, 0.09, 0), BODY); carve(max(rect(x, z - 0.24, 0.17, 0.3, 0.14), y + 0.6), 0.02, PUPIL); paint(max(rect(ax - 0.5, z - 0.9, 0.06, 0.1), y - 0.3), MARK); }
      if (kind === 'box') { add(box(x, y, z - 0.44, 0.88, 0.88, 0.44, 0.05), BODY); add(box(x, y, z - 0.88, 0.94, 0.94, 0.12, 0.05), FACE); paint(max(min(abs(x), abs(y)) - 0.12, -dist() - 0.05), MARK); add(min(egg(ax - 0.24, y, z - 1.1, 0.26, 0.15, 0.14), ball(x, y, z - 1.08, 0.12)), MARK); }
      if (kind === 'gate') { add(cap(x, y, z, 0.86, 0.08, 0), BODY); bricks(x, y, z); if (z > 0.6) { const g = min(rect(x, y + 0.2, 0.44, 0.44, 0.02), hypot(x, y - 0.2) - 0.44); carve(down(g, z, 0.74), 0.03, WATER); add(hypot(g, z - 1.02) - 0.07, MARK); paint(max(sin(atan2(y, x) * 3 + hypot(x, y) * 14) - 0.3, g + 0.04, z - 0.9), CHEEK); } }
      if (kind === 'house') { add(cap(x, y, z, 0.86, 0.06, 0, 0.42), LEAF); add(box(x, y - 0.06, z - 0.6, 0.56, 0.5, 0.42, 0.03), FACE); add(max(abs(x) * 0.7 + (z - 1.5) * 0.7, 0.86 - z, abs(y - 0.06) - 0.62), ROOF); carve(max(rect(x, z - 0.6, 0.12, 0.2), y + 0.4), 0.02, PUPIL); paint(max(rect(ax - 0.34, z - 0.72, 0.09, 0.1), y + 0.4), MARK); add(box(x - 0.34, y - 0.3, z - 1.3, 0.09, 0.09, 0.24, 0.02), WALL); }
    }, 0.75);
  },
  ve(d, name) {
    const kind = hint([[/tv|screen|micro|radio|dream/i, 'tv'], [/car|drive|van|low|camp/i, 'car'], [/ship|sea|boat|whale|ark/i, 'boat'], [/astro|cosm|rock|space|planet/i, 'rocket'], [/arcade|game|retro|key|board/i, 'arcade'], [/tape|analog|record|boom|music/i, 'tape']], name) ?? d.pick(['tv', 'car', 'arcade', 'tape', 'rocket']);
    return plain((x, y, z, ax) => {
      if (kind === 'tv') { add(cap(x, y, z, 0.88, 0.1, 0, 0.98), BODY); if (z < 0.6) return; carve(down(rect(x + 0.16, y - 0.06, 0.52, 0.5, 0.16), z, 0.88), 0.03, PUPIL); add(egg(x + 0.16, y - 0.06, z - 0.8, 0.5, 0.48, 0.17), WATER); paint(max(abs(((y * 7 + 40) % 1) - 0.5) - 0.14, 0.9 - z, rect(x + 0.16, y - 0.06, 0.42, 0.4)), EYE); add(max(hypot(x - 0.62, every(y - 0.2, 2, 0.36)) - 0.11, z - 1.08), MARK); paint(max(rect(x - 0.62, every(y + 0.4, 3, 0.12), 0.1, 0.025), 0.9 - z), PUPIL); add(limb(ax, y, z, 0.04, 0.76, 0.9, 0.42, 0.9, 1.5, 0.035), MARK); }
      if (kind === 'car') { add(box(x, y, z - 0.42, 0.74, 0.98, 0.26, 0.14), BODY); add(box(x, y - 0.08, z - 0.8, 0.6, 0.5, 0.26, 0.14), BODY); paint(max(abs(z - 0.84) - 0.12, abs(square(x / 0.6, (y - 0.08) / 0.5)) - 1.2), WATER); add(max(hypot(abs(y) - 0.56, z - 0.24) - 0.24, abs(ax - 0.74) - 0.12), PUPIL); add(max(hypot(abs(y) - 0.56, z - 0.24) - 0.11, abs(ax - 0.76) - 0.13), TOOTH); add(ball(ax - 0.46, y + 0.94, z - 0.48, 0.13), EYE); paint(max(ax - 0.12, 0.6 - z), MARK); add(box(x, y + 1.0, z - 0.3, 0.7, 0.05, 0.07, 0.03), TOOTH); }
      if (kind === 'boat') { add(cap(x, y, z, 0.8, 0.06, 0, 0.4), WATER); swell(0.03 * sin(x * 9 + y * 5)); add(max(disc(x, y, 0.44 + 0.1 * z, 0.86), abs(z - 0.56) - 0.24), WALL); add(limb(x, y, z, 0, 0.1, 0.6, 0, 0.1, 1.5, 0.05), WALL); add(max(abs(y - 0.02 + 0.1 * cos(x * 3)) - 0.04, abs(x) - 0.42, abs(z - 1.12) - 0.28), FACE); paint(max(hypot(x, z - 1.12) - 0.14, y), MARK); }
      if (kind === 'rocket') { add(cap(x, y, z, 0.8, 0.16, 0, 0.36), WALL); add(max(limb(x, y, z, 0, -0.62, 0.8, 0, 0.3, 0.86, 0.36, 0.4), -9), BODY); add(limb(x, y, z, 0, 0.36, 0.86, 0, 0.92, 0.96, 0.36, 0.03), CHEEK); add(limb(ax, y, z, 0.3, -0.5, 0.8, 0.72, -0.84, 0.7, 0.13, 0.06), CHEEK); add(ring(x, y - 0.12, z - 1.2, 0.17, 0.05), MARK); add(ball(x, y - 0.12, z - 1.1, 0.16), WATER); add(egg(x, y + 0.92, z - 0.78, 0.2, 0.26, 0.2), MARK); }
      if (kind === 'arcade') { add(cap(x, y, z, 0.86, 0.06, 0, 0.86), BODY); add(box(x, y - 0.32, z - 0.98, 0.7, 0.42, 0.2, 0.06), BODY); if (z > 0.6) { carve(down(rect(x, y - 0.32, 0.54, 0.3, 0.05), z, 1.08), 0.02, PUPIL); paint(max(rect(x, y - 0.32, 0.46, 0.22), noise(floor(x * 8), floor(y * 8), 1, 5) - 0.5, 1 - z), EYE); add(limb(x, y, z, -0.44, -0.44, 0.86, -0.44, -0.44, 1.12, 0.05), PUPIL); add(ball(x + 0.44, y + 0.44, z - 1.16, 0.13), CHEEK); add(max(hypot(every(x - 0.32, 2, 0.32), y + 0.44) - 0.12, z - 0.95), MARK); } }
      if (kind === 'tape') { add(cap(x, y, z, 0.86, 0.06, 0, 0.92), BODY); if (z > 0.6) { paint(max(rect(x, y - 0.12, 0.66, 0.5, 0.08), 0.8 - z), FACE); carve(max(hypot(ax - 0.34, y - 0.1) - 0.2, 0.82 - z), 0.02, PUPIL); add(max(abs(hypot(ax - 0.34, y - 0.1) - 0.12) - 0.04, z - 0.94, 0.7 - z), TOOTH); paint(max(rect(x, y - 0.46, 0.56, 0.06), 0.8 - z), MARK); add(box(x, y + 0.62, z - 0.9, 0.42, 0.12, 0.08, 0.02), MARK); } }
    }, 0.75);
  },
  mu(d) {
    const w = d.in(0.86, 0.98), h = d.in(0.5, 0.66), q = d.in(0, 9), cute = d.odds(0.6);
    return plain((x, y, z, ax) => { add(cap(x, y, z, 0.7, 0.2, 0, 0.6), FACE); add(max(egg(x, y - 0.1, z - 0.66, w, w * 0.9, h), 0.56 - z), CHEEK); if (close() && z > 0.6) paint(max(cells(x * 1.7 + q, y * 1.7, z * 1.7).near - 0.36, 0.66 - z), TOOTH); if (cute) { add(egg(ax - 0.24, y + 0.88, z - 0.42, 0.07, 0.05, 0.1), PUPIL); paint(max(hypot(ax - 0.42, z - 0.32) - 0.08, y + 0.6), MARK); } add(limb(x, y, z, 0.62, -0.7, 0, 0.62, -0.7, 0.34, 0.09), FACE); add(max(egg(x - 0.62, y + 0.7, z - 0.36, 0.22, 0.22, 0.2), 0.34 - z), CHEEK); });
  },
  pl(d, name) {
    const kind = hint([[/ros|peon|flor|bud|flow|dais/i, 'rose'], [/bonsai|tree|sap/i, 'bonsai'], [/cact/i, 'cactus'], [/leaf|kudz|exot/i, 'leaf'], [/snap|pilot|trap/i, 'trap']], name) ?? d.pick(['rose', 'cactus', 'leaf', 'trap']);
    return plain((x, y, z, ax) => {
      const a = atan2(y, x), r = hypot(x, y);
      add(cap(x, y, z, 0.78, 0.12, 0, 0.6), kind === 'rose' || kind === 'leaf' ? LEAF : WALL);
      if (kind === 'rose') for (let i = 0; i < 4; i++) { const n = 5 - (i >> 1), R = 0.86 - i * 0.2, b = a + i * 0.7, s2 = (2 * PI) / n, c = b - s2 * Math.round(b / s2); add(egg(r * cos(c) - R * 0.6, r * sin(c), z - 0.66 - i * 0.14, R * 0.44, R * 0.52, 0.1 + i * 0.05), i & 1 ? CHEEK : MARK); }
      if (kind === 'cactus') { add(egg(x, y - 0.05, z - 0.82, 0.5, 0.5, 0.6) - 0.04 * cos(a * 10), LEAF); add(tube(x, y, z, [0.4, 0, 0.8, 0.16, 0.74, 0, 0.86, 0.16, 0.76, 0.02, 1.2, 0.14]), LEAF); add(petalLeaf(x, y - 0.05, z - 1.44), CHEEK); add(egg(ax - 0.17, y + 0.36, z - 1.12, 0.06, 0.05, 0.08), PUPIL); }
      if (kind === 'leaf') for (let i = 0; i < 3; i++) { const b = i * 2.1 + 0.5, u = x * cos(b) + y * sin(b), v = y * cos(b) - x * sin(b); add(egg(u - 0.36, v, z - 0.76 - i * 0.1, 0.56, 0.32, 0.09) + 0.02 * smooth(0.04, 0, abs(v)), i & 1 ? MARK : LEAF); }
      if (kind === 'bonsai') { add(tube(x, y, z, [0, -0.1, 0.56, 0.17, 0.2, 0.06, 0.86, 0.12, -0.1, 0.16, 1.14, 0.08]), WALL); add(egg(x + 0.24, y - 0.2, z - 1.24, 0.46, 0.4, 0.2) - 0.04 * noise(x * 9, y * 9, z * 9, 2), LEAF); add(egg(x - 0.4, y - 0.1, z - 1.0, 0.34, 0.3, 0.16) - 0.04 * noise(x * 9, y * 9, z * 9, 2), MARK); }
      if (kind === 'trap') { add(limb(x, y, z, 0, 0.5, 0.5, 0, 0.3, 0.9, 0.12), LEAF); add(max(egg(x, y - 0.02, z - 0.9, 0.7, 0.66, 0.4), abs(y + 0.16 + 0.3 * (z - 0.9)) * -1 + 0.1), CHEEK); add(limb(every(x, 6, 0.2), y, z, 0, 0.02, 1.2, 0, -0.26, 1.18, 0.05, 0.015), TOOTH); paint(max(hypot(ax - 0.3, y - 0.34) - 0.1, 1 - z), TOOTH); }
    }, 0.7);
  },
  kn(d) {
    const n = d.int(18, 30), r = d.in(0.76, 0.9), h = d.in(0.8, 1.05), tip = d.pick(['dot', 'line', 'ring']);
    return plain((x, y, z) => { const q = hypot(x, y); add(smax(q - r - 0.025 * cos(atan2(y, x) * n), abs(z - h / 2) - h / 2, 0.07), BODY); add(smax(q - r * 0.78, abs(z - h) - 0.05, 0.03), FACE); if (tip === 'dot') paint(max(hypot(x, y - r * 0.5) - 0.09, h - 0.05 - z), MARK); if (tip === 'line') paint(max(rect(x, y - r * 0.4, 0.05, r * 0.36), h - 0.05 - z), MARK); if (tip === 'ring') paint(max(abs(q - r * 0.5) - 0.05, h - 0.05 - z), MARK); });
  },
};

/** A sculpt drawn by one function of (x, y, z, |x|). */
function plain(draw, step = 0.8) { return { step, map(x, y, z) { begin(); draw(x, y, z, abs(x)); return dist(); } }; }
const petalLeaf = (x, y, z) => { const a = atan2(y, x), r = hypot(x, y); return max(r - 0.34 * abs(cos(a * 2.5)) - 0.06, abs(z + r * 0.3) - 0.05) * 0.7; };
const bricks = (x, y, z) => { const row = floor(z * 6), l = abs(x) > abs(y) ? y : x; swell(abs(z * 6 - row - 0.5) < 0.42 && abs(((l * 2.8 + (row & 1) * 0.5 + 40) % 1) - 0.5) < 0.45 ? 0.015 : -0.015); };

/** Nearest of a scatter of random points: distance to it, to the border, and its id. */
function cells(x, y, z) {
  const i = floor(x), j = floor(y), k = floor(z);
  let a = 9, b = 9, id = 0;
  for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) for (let r = -1; r < 2; r++) {
    const h = Math.imul((i + p) * 73856093 ^ (j + q) * 19349663 ^ (k + r) * 83492791, 0x5bd1e995);
    const d = hypot(x - i - p - 0.2 - ((h >>> 8) & 255) / 425, y - j - q - 0.2 - ((h >>> 16) & 255) / 425, z - k - r - 0.2 - (h >>> 24) / 425);
    if (d < a) { b = a; a = d; id = ((h >>> 4) & 255) / 255; } else if (d < b) b = d;
  }
  return { near: a, edge: b - a, id };
}

const ALL = { ...FACES, ...FRAMES, ...THINGS };
export const FAMILIES = Object.keys(ALL);

/** The shape of an archive sculpt: always the same for the same maker and name. */
export const shapeOf = (family, maker, name) => (ALL[family] ?? ALL.mo)(dice(hash(`${maker}/${name}`)), name);
