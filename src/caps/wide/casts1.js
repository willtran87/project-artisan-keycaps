// Sculpts that were only ever made for wide keys, such as space bars and Enter keys, modelled by eye from archive
// photos, with their colorways (same format as in colorways.js) and painted artwork (same format as in art.js).

import {
  add, ball, begin, box, cap, disc, dist, egg, line, paint, poly, rect, smax, smin, smooth,
  swell,
} from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { along, bar, long, nth, which } from './wide.js';
import { cast } from './cast.js';

const { PI, abs, atan2, cos, floor, hypot, max, min, round, sign, sin } = Math;

export const MATCHED35 = {}, ART35 = {};

// Space bars that are plain keycaps outside: what makes them theirs is the profile, the resin and what is painted or poured into it.

/** A number from 0 to 1 that is always the same for one cell of a pattern. */
const plankHash = (i, j, s = 0) => { const v = sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return v - floor(v); };
/** Loose round drops, about one to a cell of `size`: how far the edge of the nearest one is. plankDrop is then a number from 0 to 1 of its own. */
let plankDrop = 0;
const plankDrops = (x, v, size, s, fill = 1, small = 0.12, big = 0.45) => {
  const ci = floor(x / size), cj = floor(v / size);
  let d = 9;
  for (let i = ci - 1; i <= ci + 1; i++) for (let j = cj - 1; j <= cj + 1; j++) {
    if (plankHash(i, j, s) > fill) continue;
    const q = plankHash(i, j, s + 1), r = (small + (big - small) * q * q) * size;
    const e = hypot(x - (i + 0.2 + 0.6 * plankHash(i, j, s + 2)) * size, v - (j + 0.2 + 0.6 * plankHash(i, j, s + 3)) * size) - r;
    if (e < d) { d = e; plankDrop = plankHash(i, j, s + 4); }
  }
  return d;
};
/** The top and the sides laid out flat: y goes on over the edge, `high` being where the top is. */
const plankV = (y, z, high) => y + sign(y) * max(0, high - z);
/** The same, but everything past the edge is drawn out into runs that go down the side. */
const plankRun = (y, z, high, edge, long = 0.35) => { const v = plankV(y, z, high); return abs(v) < edge ? v : sign(v) * (edge + (abs(v) - edge) * long); };
/** A space bar that is rounded over by `bulge` from front to back, for the taller profiles. */
const plankBarrel = (x, y, z, h, top, soft, bulge, high) => {
  const v = min(1.25, abs(y) / top);
  return smax(cap(along(x, h), y, z, top, soft, 0, high), (z - high + bulge * v * v) * 0.88, soft);
};
/** Lettering out of strokes: [x, y, x, y] for each. */
const plankStroke = (x, y, strokes, r) => { let d = 9; for (const [a, b, c, e] of strokes) d = min(d, line(x, y, a, b, c, e, r)); return d; };

// --- Fraktal Kaps: Cherry 6.25u Spacebar ---
// Low and crisp, nearly flat on top.
const fkCherry = (x, y, z, h) => bar(x, y, z, h, 0.76, 0.05, 0.06, 0.98);
cast('fcb95ecd', 'Fraktal Kaps', 'Cherry 6.25u Spacebar', 'body', {}, (h) => (x, y, z) => { begin(); add(fkCherry(x, y, z, h), 0); return dist(); }, { step: 0.85 });

const FK_EVA = [[-5.75, 0.32, -5.75, -0.32], [-5.75, 0.32, -5.3, 0.32], [-5.75, 0, -5.38, 0], [-5.75, -0.32, -5.3, -0.32], [-4.98, 0.32, -4.72, -0.32], [-4.72, -0.32, -4.46, 0.32],
  [-4.14, -0.32, -3.86, 0.32], [-3.86, 0.32, -3.58, -0.32], [-4.02, -0.1, -3.7, -0.1], [-3.22, 0, -2.86, 0]];
ART35.fkmecha = {
  paints: { gold: '#e6a32a', red: '#e0163e', plum: '#5a2f86', haze: '#3a2350', green: '#54dc1c', moss: { c: '#9cc43a', clear: 0.2 }, neon: { c: '#8df02a', clear: 0.4 } },
  mark(x, y, z) {
    const v = plankV(y, z, 0.88);
    if (v > -0.72) {
      if (plankStroke(x, y, FK_EVA, 0.075) < 0) return 'gold';
      if (abs(disc(x + 2.3, y, 0.23, 0.3)) < 0.085 || line(x, y, -1.68, 0.28, -1.68, -0.28, 0.09) < 0) return 'red';
      const lush = smooth(1.5, 5, x + (noise(x * 2, v * 2, 3, 5) - 0.5) * 2);
      if (plankDrops(x, v, 0.42, 3, 0.12 + 0.8 * lush, 0.2, 0.55) < 0) return 'green';
      if (plankDrops(x, v, 0.26, 9, 0.7, 0.2, 0.5) < 0) return 'plum';
      return;
    }
    const n = noise(x * 3.2 + noise(x * 2, v * 2, 1, 2) * 2, v * 1.1, 4, 8), lush = x + (noise(x * 3, v * 3, 6, 4) - 0.5) * 3;
    if (lush > 3.4) return n > 0.42 ? 'neon' : 'moss';
    if (lush > 1.6) return n > 0.55 ? 'moss' : 'haze';
    return n > 0.55 ? 'plum' : n > 0.4 ? 'haze' : undefined;
  },
};
const FK_CAPES = [[-5.3, -0.78, 0.9, 0.24], [-3.0, -0.76, 1.1, 0.26], [-0.7, -0.74, 0.7, 0.3], [1.5, -0.78, 1.0, 0.22], [4.4, -0.76, 1.6, 0.25], [-4.6, 0.76, 1.3, 0.2], [-1.6, 0.76, 1.1, 0.2], [0.9, 0.78, 0.8, 0.24], [3.0, 0.76, 0.9, 0.2], [5.4, 0.74, 0.8, 0.26], [-6.2, 0, 0.16, 0.6]];
ART35.fksuper = {
  paints: { red: '#dc1220' },
  mark(x, y, z) {
    const v = plankV(y, z, 0.88);
    if (v > -0.92) for (const [a, b, p, q] of FK_CAPES) if (disc(x - a, v - b, p, q) < (noise(x * 2.4, v * 2, 3, 6) - 0.5) * 0.3) return 'red';
    if (abs(v) < 0.74 && (plankDrops(x, v, 0.5, 2, 0.8, 0.12, 0.4) < 0 || plankDrops(x, v, 0.23, 5, 0.5, 0.2, 0.4) < 0)) return 'red';
    return v < -0.8 && plankDrops(x, v, 0.4, 8, 0.4, 0.12, 0.26) < 0 ? 'red' : undefined;
  },
};
const FK_STAR = Array.from({ length: 10 }, (_, i) => { const a = (i * PI) / 5 + 0.2, r = i & 1 ? 0.17 : 0.42; return [r * cos(a), r * sin(a)]; }).flat();
ART35.fkaviator = {
  paints: { blush: '#efbfae', shade: '#4a4460' },
  mark(x, y, z) {
    const v = plankV(y, z, 0.88), side = v < -0.74;
    const torn = -1.2 + (noise(x * 0.6, v * 3.4, 2, 3) - 0.5) * 3.2 - (v < 0 ? 0.7 : 0) * abs(v);
    if (!side) {
      if (x > torn && noise(x * 2.6, v * 4.5, 5, 9) < 0.5 + (x - torn) * 0.32) return;
      if (poly(x + 5.35, y, FK_STAR) < 0) return;
      if (line(x, y, -4.5, 0.3, -2.95, 0.3, 0.075) < 0 || line(x, y, -4.6, 0, -2.5, 0, 0.075) < 0 || line(x, y, -4.5, -0.3, -2.75, -0.3, 0.075) < 0) return;
      return 'blush';
    }
    const run = 0.1 + 1.7 * max(0, noise(x * 3, 3, 3, 12) - 0.38) * (x < -2 ? 1.3 : 0.7);
    return x < torn + 0.6 && -v - 0.74 < run ? 'blush' : 'shade';
  },
};
ART35.fkkarbon = {
  paints: { orange: '#ee6a20', bone: '#efe8c8', ember: { c: '#ff9242', clear: 0.35 }, ash: '#474a50', slate: '#3e4147', soot: '#1c1c1f' },
  mark(x, y, z) {
    const v = plankV(y, z, 0.88), rough = (noise(x * 3, v * 5, 2, 4) - 0.5) * 0.16;
    if (abs(v) < 0.8) {
      const X = x + 5.42, hex = max(abs(X), abs(X) * 0.5 + abs(y) * 0.866);
      if (abs(hex - 0.36) < 0.045 || line(X, y, -0.03, 0.2, 0.13, 0.17, 0.035) < 0 || line(X, y, 0.17, -0.13, 0.08, -0.19, 0.035) < 0) return 'bone';
      if (x < -4.45 && (x < -6.0 + rough || abs(v) > 0.6 + rough)) return 'orange';
      if (x > -4.45 && x < 0.9 && abs(v) > 0.6 + smooth(-3.4, 0.6, x + sign(v) * 0.4) * 0.2 + rough) return 'bone';
      return noise(x * 0.8, v * 6, 7, 5) > 0.6 ? 'slate' : 'ash';
    }
    if (x < -4.3 + rough * 4 && v < 0) return noise(x * 5, v * 3.4, 3, 7) < 0.52 + (-v - 0.8) * 0.3 ? 'ember' : 'soot';
    return v < -1.45 && v > -1.56 && noise(x * 1.7, 2, 2, 9) > 0.52 ? 'bone' : 'soot';
  },
};
ART35.fkshimmer = {
  paints: { ice: '#8ff2f2', aqua: '#3fc4dc', jade: '#2fae8e', deep: { c: ['#1d6f9c', '#2a86b8', '#1a5c86'], flake: '#6fd8e4', density: 0.2 } },
  mark(x, y, z) {
    const v = plankV(y, z, 0.88), low = v < -0.76;
    if (plankDrops(x, v, 0.17, 3, low ? 0.22 : 0.6, 0.2, 0.42) < 0) return plankDrop < 0.12 ? 'jade' : plankDrop < (low ? 0.85 : 0.5) ? 'aqua' : 'ice';
    return low ? 'deep' : undefined;
  },
};
// The word poured into Sha(n)shin, one letter after the other.
const FK_SHAN = (() => {
  const arch = [[0, 0, 0.2, 0.12], [0.2, 0.12, 0.36, 0], [0.36, 0, 0.36, -0.42]], glyphs = {
    S: [[0.44, 0.42, 0.12, 0.44], [0.12, 0.44, 0, 0.24], [0, 0.24, 0.4, -0.04], [0.4, -0.04, 0.4, -0.3], [0.4, -0.3, 0, -0.42]],
    h: [[0, 0.5, 0, -0.42], ...arch], n: [[0, 0.1, 0, -0.42], ...arch], i: [[0, 0.1, 0, -0.42], [0, 0.34, 0, 0.36]],
    a: [[0.36, 0.1, 0.1, 0.08], [0.1, 0.08, 0, -0.16], [0, -0.16, 0.1, -0.42], [0.1, -0.42, 0.36, -0.24], [0.36, 0.1, 0.36, -0.42]],
    s: [[0.32, 0.1, 0.06, 0.06], [0.06, 0.06, 0.08, -0.1], [0.08, -0.1, 0.32, -0.22], [0.32, -0.22, 0.28, -0.4], [0.28, -0.4, 0, -0.42]],
  };
  return [['S', -5.86], ['h', -5.18], ['a', -4.6], ['n', -4.02], ['s', -3.46], ['h', -2.9], ['i', -2.3], ['n', -2.06]].flatMap(([c, at]) => glyphs[c].map(([a, b, p, q]) => [a + at, b, p + at, q]));
})();
ART35.fkshanshin = { paints: { ink: '#1c1c1f' }, mark(x, y, z) { return z > 0.86 && plankStroke(x, y, FK_SHAN, 0.075) < 0 ? 'ink' : undefined; } };
/** How far it is to the edge between two cells of a crackle. */
const plankCrack = (x, v, size, s) => {
  const p = x / size, q = v / size; let a = 9, b = 9;
  for (let i = floor(p) - 1; i < floor(p) + 2; i++) for (let j = floor(q) - 1; j < floor(q) + 2; j++) { const d = hypot(p - i - plankHash(i, j, s), q - j - plankHash(i, j, s + 1)); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
  return (b - a) * size;
};
ART35.fksnowdrift = {
  paints: { snow: '#eeebe0', crack: '#c2bcae' },
  mark(x, y, z) {
    const v = plankV(y, z, 0.88);
    if (abs(v) > 0.8 + 0.1 * noise(x * 2.4, 1, 1, 4) || abs(x) > 6) return;
    return plankCrack(x + 0.2 * noise(x * 3, v * 3, 1, 2), v, 0.42, 3) < 0.045 ? 'crack' : 'snow';
  },
};
ART35.fknightlife = {
  paints: { dot: '#a4f0f0', cloud: { c: ['#8c3ca4', '#6c44b4'], mix: 'marble', clear: 0.3 }, green: { c: '#1cb87c', clear: 0.4 }, teal: { c: '#2090b8', clear: 0.4 }, blue: { c: '#2c6cd0', clear: 0.4 } },
  mark(x, y, z) {
    const v = plankV(y, z, 0.88);
    if (plankDrops(x, v, 0.56, 4, 0.42, 0.06, 0.24) < 0 && v > -0.8) return 'dot';
    if (x > 0.2 && noise(x * 1.5, v * 1.7, 2, 6) > 0.62 - 0.02 * x) return 'cloud';
    // Green at the left end, through teal, to blue at the right.
    const t = x + (plankHash(floor(x * 14), floor(v * 14)) - 0.5) * 2.4;
    return t < -2.6 ? 'green' : t < 0.2 ? undefined : t < 2.8 ? 'teal' : 'blue';
  },
};
// Orbits drawn over the edge and down the front, and a cluster of planets at the left end.
const FK_CHART = [[-5.55, 0, 1.0], [-3.5, -1.0, 0.62], [-4.05, 0.42, 0.15], [-3.05, 0.34, 0.24], [-0.7, -0.1, 0.5], [1.2, 0.3, 0.8], [1.5, -0.1, 0.22], [3.4, -0.9, 0.7], [4.3, 0.36, 0.24], [5.6, 0.2, 0.7]];
const FK_CLUSTER = [[-5.6, 0.0, 0.17], [-5.94, 0.1, 0.06], [-5.72, 0.34, 0.07], [-5.4, 0.3, 0.05], [-5.3, -0.12, 0.07], [-5.72, -0.32, 0.06]];
ART35.fknavigator = {
  paints: { orbit: '#1e4a58', planet: '#201c74' },
  mark(x, y, z) {
    const v = plankV(y, z, 0.88);
    if (z > 0.86) for (const [a, b, r] of FK_CLUSTER) if (hypot(x - a, y - b) < r) return 'planet';
    for (const [a, b, r] of FK_CHART) if (abs(hypot(x - a, v - b) - r) < 0.032) return 'orbit';
    return abs(x + 1.95 - 0.35 * v * v) < 0.032 || abs(x - 2.5 + 0.3 * v) < 0.032 ? 'orbit' : undefined;
  },
};
MATCHED35.kfcb95ecd = [
  { name: 'Manic Mecha*°', finish: { body: '#25202c' }, art: 'fkmecha' },
  { name: 'S00perman*', finish: { body: { c: ['#1a2684', '#2244b8', '#3a78e4', '#1c3098'], scale: 1.8 } }, art: 'fksuper' },
  { name: 'Aviator*', finish: { body: '#1b2444' }, art: 'fkaviator' },
  { name: 'Sea Shimmer*', finish: { body: { c: ['#2f7fc4', '#3a9ad4'], flake: '#a4f0f4', density: 0.25 } }, art: 'fkshimmer' },
  { name: 'Karbon', finish: { body: '#2a2b2f' }, art: 'fkkarbon' },
  { name: 'Prototype', finish: { body: '#6cb6e0' } },
  { name: 'Intergalactic Gelatin*', finish: { body: { c: ['#100e1c', '#17203a', '#26496c', '#306286'], mix: 'fade', axis: 'z', flake: '#8cc0dc', density: 0.12 } } },
  { name: 'Spacebar the Grey*', finish: { body: { c: '#46465e', flake: '#8486a4', density: 0.08 } } },
  { name: 'Sha(n)shin*', finish: { body: { c: ['#e6e6ea', '#8a8a90', '#d2d2d8', '#2a2a2e', '#b4b4ba'], mix: 'marble', scale: 1.3 } }, art: 'fkshanshin' },
  { name: 'Carbonite* (Cold Cast)', finish: { body: { c: '#4a4b4f', matte: true } } },
  { name: 'Snowdrift*', finish: { body: { c: ['#d4dede', '#aebfc4', '#eef2f0'], mix: 'marble', scale: 1.4, clear: 0.4 } }, art: 'fksnowdrift' },
  { name: 'Neon Nightlife', finish: { body: { c: '#1ca894', clear: 0.4 } }, art: 'fknightlife' },
  { name: 'Celestial Navigator*', finish: { body: { c: ['#b0a89c', '#c0b0ac', '#aca698'], mix: 'marble', flake: '#e4d8d2', density: 0.08 } }, art: 'fknavigator' },
];

// --- Fraktal Kaps: SA 6.25u Spacebar ---
// Tall, and rounded over from front to back like the side of a barrel.
const fkSA = (x, y, z, h) => plankBarrel(x, y, z, h, 0.72, 0.1, 0.16, 1.22);
cast('db7daf13', 'Fraktal Kaps', 'SA 6.25u Spacebar', 'body', {}, (h) => (x, y, z) => { begin(); add(fkSA(x, y, z, h), 0); return dist(); }, { step: 0.8 });

/** A gummy bear on its back, 2.2 long, its head to the right. */
const fkBear = (x, y, z) => {
  const ay = abs(y);
  let d = smin(box(x + 0.34, y, z, 0.78, 0.54, 0.42, 0.42), egg(x - 0.7, y, z - 0.04, 0.44, 0.44, 0.38), 0.06);
  d = smin(d, egg(x - 0.76, y, z - 0.34, 0.2, 0.2, 0.2), 0.02);
  d = min(d, ball(x - 0.98, ay - 0.36, z - 0.05, 0.15));
  return min(d, min(ball(x - 0.1, ay - 0.36, z - 0.36, 0.17), ball(x + 0.8, ay - 0.36, z - 0.34, 0.19)));
};
const FK_BEARS = [[-4.95, -1], [-1.75, 1], [1.55, -1], [4.8, 1]];
const fkBears = (x, y, z) => { let d = 9; for (const [cx, way] of FK_BEARS) if (abs(x - cx) < 1.6) d = min(d, fkBear((x - cx) * way, y - 0.02, z - 0.62)); return d; };
ART35.fkgummy = {
  paints: { glow: '#fffbe2', cream: '#f0ead0', milk: '#d6cfb2', shade: '#b3ad9a', deep: { c: '#cfc8b0', clear: 0.6 }, foot: { c: '#e4dfcc', clear: 0.5 }, speck: '#f4f6fb', wall: { c: '#8f94a6', clear: 0.5 } },
  mark(x, y, z) {
    // Look on into the clear resin from here, a little bent as it does, until there is a bear.
    const top = z > 1.0, dy = top ? 0.12 : 0.8, dz = top ? -0.99 : -0.6;
    let t = 0.02, d = 0;
    for (let i = 0; i < 14 && t < 1.1; i++) { d = fkBears(x, y + dy * t, z + dz * t); if (d < 0.015) break; t += max(d * 0.9, 0.02); }
    if (d < 0.015) {
      const Y = y + dy * t, Z = z + dz * t, e = 0.03;
      const nx = fkBears(x + e, Y, Z) - d, ny = fkBears(x, Y + e, Z) - d, nz = fkBears(x, Y, Z + e) - d;
      if (!top) return 'deep';
      const s = (-0.5 * nx + 0.5 * ny + 0.72 * nz) / e;
      return s > 0.86 ? 'glow' : s > 0.5 ? 'cream' : s > 0.12 ? 'milk' : 'shade';
    }
    if (top && plankDrops(x, y, 0.16, 6, 0.5 * noise(x * 1.2, y * 2, 1, 3), 0.12, 0.3) < 0) return 'speck';
    return z < 0.16 ? 'foot' : top ? undefined : 'wall';
  },
};
const FK_FIVE = [[0.19, 0.12, 0.19, -0.1], [0.19, 0.12, 0.02, 0.12], [0.02, 0.12, 0.04, -0.04], [0.04, -0.04, -0.03, -0.12], [-0.03, -0.12, -0.13, -0.1], [-0.13, -0.1, -0.18, 0.0], [-0.18, 0, -0.15, 0.13]];
const FK_23 = [[-0.13, 0.27, -0.19, 0.18], [-0.19, 0.18, -0.13, 0.08], [-0.13, 0.08, -0.05, 0.09], [-0.05, 0.09, 0.19, 0.29], [0.19, 0.29, 0.19, 0.06],
  [-0.15, -0.06, -0.19, -0.17], [-0.19, -0.17, -0.12, -0.27], [-0.12, -0.27, -0.02, -0.22], [-0.02, -0.22, -0.01, -0.13], [-0.02, -0.22, 0.08, -0.29], [0.08, -0.29, 0.18, -0.2], [0.18, -0.2, 0.17, -0.06]].map(([a, b, c, d]) => [a, -b, c, -d]);
ART35.fkrunway = {
  paints: { line: '#dfe5f2' },
  mark(x, y, z) {
    const v = plankV(y, z, 1.0) - 0.03, ax = abs(x), ay = abs(v);
    const edge = max(rect(ax, ay, 6.12, 0.75), (ax + ay - 6.6) * 0.7);
    if (abs(edge + 0.03) < 0.034) return 'line';
    if (edge > 0) return;
    if (ax > 4.95 && ax < 5.92) return ay > 0.08 && ay < 0.66 && (ay - 0.08) % 0.146 < 0.094 ? 'line' : undefined;
    if (ax > 3.1 && ax < 3.55) return ay > 0.27 && ay < 0.66 && (ay - 0.27) % 0.14 < 0.088 ? 'line' : undefined;
    if (ax > 1.7 && ax < 2.5 && ay > 0.27 && ay < 0.56) return 'line';
    if (plankStroke((x + 4.4) * 0.8, y * 0.8, FK_FIVE, 0.045) < 0 || plankStroke((x - 4.4) * 0.84, y * 0.84, FK_23, 0.044) < 0) return 'line';
    return ax < 3.95 && ay < 0.04 && abs((ax + 0.36) % 0.72 - 0.36) < 0.2 ? 'line' : undefined;
  },
};
const FK_ORBITS = [[-5.9, 0.1, 1.42], [-3.6, 0.72, 0.6], [-4.0, -1.35, 0.62], [-2.35, 0.42, 0.13], [-2.75, -1.25, 0.2], [-1.0, -1.3, 0.55], [-1.0, -1.3, 0.3], [0.75, 0.15, 0.62], [0.7, -1.45, 0.5], [2.1, 0.45, 0.13], [2.0, -1.2, 0.14], [4.4, 0.35, 1.15], [3.75, 0.1, 0.16], [5.5, -0.9, 0.5]];
ART35.fkorbits = {
  paints: { orbit: '#1f6c84', gem: { c: '#2f22a4' }, rosy: { c: '#ecd4d8', flake: '#f6e8ea', density: 0.1 }, dusk: { c: '#8c9cb4', flake: '#d8cfd8', density: 0.1 } },
  mark(x, y, z) {
    const v = plankV(y, z, 1.0);
    if (hypot(x + 5.55, y - 0.05) < 0.19) return 'gem';
    for (const [a, b] of [[-0.3, 0.3], [0.32, 0.26], [0.3, -0.26], [-0.32, -0.2]]) if (hypot(x + 5.55 - a, y - 0.05 - b) < 0.07) return 'gem';
    for (const [a, b, r] of FK_ORBITS) if (abs(hypot(x - a, v - b) - r) < 0.032) return 'orbit';
    if (abs(x + 1.75 - 0.42 * v - 0.16 * sin(v * 3)) < 0.034) return 'orbit';
    if (v > -0.76) return;
    return noise(x * 1.1, v * 1.5, 2, 4) > 0.75 - (-v - 0.8) * 0.42 ? 'dusk' : 'rosy';
  },
};
MATCHED35.kdb7daf13 = [
  { name: 'Gummy Bogmare*', finish: { body: { c: '#c3c8d8', clear: 0.5 } }, art: 'fkgummy' },
  { name: 'Intergalactic Gelatin*', finish: { body: { c: ['#101614', '#1b3a30', '#3f8468', '#69b591', '#7cc4a0'], mix: 'fade', axis: 'z', flake: '#b8e6cc', density: 0.08 } } },
  { name: 'Runway* °', finish: { body: { c: '#24252c', flake: '#5a6070', density: 0.05 } }, art: 'fkrunway' },
  { name: 'Celestial Navigator', finish: { body: { c: '#beb8ac', flake: '#e6e0d6', density: 0.12 } }, art: 'fkorbits' },
];

// --- Fraktal Kaps: Cherry Split Spacebar ---
// The longer half of a space bar in two parts.
cast('4f872987', 'Fraktal Kaps', 'Cherry Split Spacebar', 'body base', { base: 'body' }, (h) => (x, y, z) => {
  begin(); add(fkCherry(x, y, z, h), 0);
  if (dist() < 0.05) paint(z - 0.72 - (noise(x * 1.6, y * 1.6, 2, 5) - 0.5) * 0.16, 1);
  return dist();
}, { step: 0.85 });
ART35.fknickel = {
  paints: { orange: '#f0782a', violet: '#5a2c9c' },
  mark(x, y, z, m) {
    const v = plankV(y, z, 0.88);
    if (m === 'base') {
      if (plankDrops(x, v, 0.42, 4, 0.4, 0.12, 0.22) < 0) return 'orange';
      return noise(x * 1.6, y * 2, z * 2, 6) > 0.62 ? 'violet' : undefined;
    }
    const rim = max(abs(v) - 0.7, abs(x) - 2.5);
    const n = noise(x * 1.5, v * 2.6, 1, 14);
    return n > 0.6 - smooth(-0.35, 0.2, rim) * 0.14 || plankDrops(x, v, 0.36, 7, 0.5, 0.1, 0.26) < 0 ? 'orange' : undefined;
  },
};
MATCHED35.k4f872987 = [
  { name: 'Malk*', finish: { body: '#f4f3ee' } },
  { name: 'Nickel-0-D-1*', finish: { body: '#2cd07c', base: { c: ['#141c5c', '#1f3aa0', '#2f74d8', '#1a2678'], scale: 1.7 } }, art: 'fknickel' },
];

// --- Fraktal Kaps: SA Split Spacebar ---
// The longer half again, in the tall profile.
cast('6843d859', 'Fraktal Kaps', 'SA Split Spacebar', 'body', {}, (h) => (x, y, z) => { begin(); add(fkSA(x, y, z, h), 0); return dist(); }, { step: 0.8 });
const FK_GHOSTS = [[-1.75, 0.35, 0.3, 0.2], [-0.35, 0.05, 0.42, 0.28], [1.2, 0.3, 0.5, 0.3], [1.0, -0.62, 0.62, 0.2], [2.1, -0.1, 0.34, 0.3], [-1.5, -0.75, 0.5, 0.17], [-2.3, -0.2, 0.2, 0.3], [0.35, 0.68, 0.4, 0.15], [0.1, -1.0, 0.24, 0.4], [2.15, -0.9, 0.22, 0.4]];
ART35.fkghost = {
  paints: { haze: '#c4c4c3', ghost: '#a9a9aa' },
  mark(x, y, z) {
    const v = plankV(y, z, 1.0), w = (noise(x * 2.4, v * 2.4, 2, 3) - 0.5) * 0.26;
    let d = 9;
    for (const [a, b, p, q] of FK_GHOSTS) d = min(d, disc(x - a + w, v - b + w, p, q));
    return d < -0.05 ? 'ghost' : d < 0.07 ? 'haze' : undefined;
  },
};
ART35.fksplotter = {
  paints: { ink: '#34353c' },
  mark(x, y, z) {
    const v = plankRun(y, z, 1.0, 0.72, 0.3), n = noise(x * 1.1, v * 1.7, 2, 21);
    if (n + (noise(x * 7, v * 7, 3, 2) - 0.5) * 0.42 > 0.66) return 'ink';
    const near = 0.25 + smooth(0.3, 0.6, n);
    return plankDrops(x, v, 0.4, 3, 0.75 * near, 0.12, 0.42) < 0 || plankDrops(x, v, 0.17, 8, 0.6 * near, 0.18, 0.45) < 0 ? 'ink' : undefined;
  },
};
MATCHED35.k6843d859 = [
  { name: 'Ghost Vision* °', finish: { body: '#e2e2e0' }, art: 'fkghost' },
  { name: 'Splotter °', finish: { body: '#e6e8ee' }, art: 'fksplotter' },
];

// --- Fraktal Kaps: Topre SA 6U Spacebar ---
// As tall as the SA one, but soft all round.
cast('6d586f44', 'Fraktal Kaps', 'Topre SA 6U Spacebar', 'body base', { base: 'body' }, (h) => (x, y, z) => {
  begin(); add(plankBarrel(x, y, z, h, 0.74, 0.17, 0.1, 1.18), 0);
  if (dist() < 0.05) paint(z - 0.98, 1);
  return dist();
}, { step: 0.8 });
const FK_HUES = ['crimson', 'pink', 'orange', 'yellow', 'lime', 'blue', 'violet'];
ART35.fkspectrum = {
  paints: { crimson: '#c22347', pink: '#dc5f9a', orange: '#ec7a28', yellow: '#f4ea88', lime: '#86d840', blue: '#2f7fd0', violet: '#5a35a4' },
  mark(x, y, z) {
    const v = plankRun(y, z, 1.0, 0.7, 0.35), n = noise(x * 1.4, v * 2.2, 2, 17);
    const drop = plankDrops(x, v, 0.36, 3, 0.8, 0.12, 0.45) < 0, tone = plankDrop;
    const fine = plankDrops(x, v, 0.15, 8, 0.5, 0.18, 0.45) < 0;
    const at = (x + 6.2) / 12.4 + (drop ? tone - 0.5 : n - 0.5) * 0.12;
    const wash = 0.74 - 0.1 * smooth(0.6, 0.9, at) - 0.36 * max(0, 1 - abs(at - 0.46) / 0.12) + (noise(x * 6, v * 7, 4, 3) - 0.5) * 0.5;
    if (!drop && !fine && n < wash) return;
    return FK_HUES[at < 0.1 ? 0 : at < 0.22 ? (tone < 0.7 ? 1 : 0) : at < 0.38 ? 2 : at < 0.57 ? (drop && at > 0.5 ? 4 : 3) : at < 0.67 ? 4 : at < 0.86 ? 5 : 6];
  },
};
ART35.fkmoldy = {
  paints: { mold: '#5a5660', grey: '#8d8878' },
  mark(x, y, z) {
    const v = plankRun(y, z, 1.0, 0.7, 0.28), n = noise(x * 0.9, v * 1.5, 2, 31), low = abs(v) > 0.7;
    if (n + (noise(x * 6, v * 6, 3, 2) - 0.5) * 0.3 > 0.76 + 0.3 * smooth(0.1, 0.7, v)) return low ? 'mold' : 'grey';
    if (plankDrops(x, v, 0.42, 5, 0.7, 0.1, 0.42) < 0 || plankDrops(x, v, 0.18, 9, 0.42, 0.18, 0.42) < 0) return 'mold';
  },
};
const FK_POOLS = [[-5.5, 0.1, 0.55, 0.42, 'sky'], [-4.3, 0.5, 0.4, 0.2, 'sky'], [-3.1, -0.05, 0.62, 0.42, 'mint'], [-2.0, 0.45, 0.4, 0.22, 'mint'], [-1.35, -0.2, 0.26, 0.2, 'mint'], [-0.3, 0.12, 0.85, 0.44, 'lemon'], [0.55, -0.5, 0.34, 0.24, 'lemon'],
  [2.0, 0.12, 1.25, 0.55, 'lemon'], [3.1, -0.05, 1.0, 0.55, 'peach'], [4.35, 0.12, 0.85, 0.42, 'rose'], [2.4, -0.66, 0.6, 0.2, 'lemon'], [5.55, -0.25, 0.32, 0.24, 'rose']];
const FK_SKY = [[-4.6, 'teal'], [-1.6, 'fern'], [1.9, 'olive'], [3.5, 'rust'], [9, 'ruby']];
ART35.fkvisual = {
  paints: { teal: { c: ['#2c6c84', '#3f8a8c', '#2f7468'], scale: 1.6 }, fern: { c: ['#2d6a44', '#3f8448', '#2a5a48'], scale: 1.6 }, olive: { c: ['#7c8a2c', '#98a03a', '#68802e'], scale: 1.6 }, rust: { c: ['#b8682c', '#c47c40', '#a85030'], scale: 1.6 }, ruby: { c: ['#c03238', '#d2484a', '#a82a34'], scale: 1.6 },
    sky: '#a8d4dc', mint: '#c2e8b4', lemon: '#f2f09a', peach: '#f6cc9c', rose: '#f6b0a4' },
  mark(x, y, z) {
    const v = plankV(y, z, 1.0), w = (noise(x * 2.2, v * 2.2, 2, 3) - 0.5) * 0.2;
    if (v > -0.8) {
      let best = 0, name;
      for (const [a, b, p, q, c] of FK_POOLS) { const d = disc(x - a + w, v - b + w, p, q); if (d < best) { best = d; name = c; } }
      if (name) return name;
      if (plankDrops(x, v, 0.32, 4, 0.55, 0.12, 0.36) < 0) return x < -3.6 ? 'sky' : x < -1 ? 'mint' : x < 2.6 ? 'lemon' : 'rose';
    } else if (noise(x * 8, v * 0.7, 3, 5) > 0.68 + (-v - 0.8) * 0.12) return x < -3.6 ? 'sky' : x < -1.6 ? 'mint' : x < 2.4 ? 'lemon' : 'rose';
    const at = x + (noise(x * 1.5, v * 1.5, 5, 6) - 0.5) * 2;
    return FK_SKY.find(([e]) => at < e)[1];
  },
};
ART35.fktucket = {
  paints: { navy: '#252c58', red: '#c42a34' },
  mark(x) { return x > 3.45 && x < 4.2 ? 'navy' : x >= 4.2 && x < 4.85 ? 'red' : undefined; },
};
ART35.fkpew = {
  paints: { laser: '#f98c96' },
  mark(x, y, z) {
    if (z < 0.98) return;
    const X = x + 5.05, Y = y, a = atan2(Y, X), n = round(a / (PI / 4)), b = a - (n * PI) / 4, r = hypot(X, Y);
    if (r < 0.15) return 'laser';
    if (line(X, Y, 0.3, 0, 3.1, 0.06, 0.095) < 0) return 'laser';
    return line(r * cos(b), r * sin(b), 0.28, 0, 0.62, 0, 0.07 + 0.05 * r) < 0 ? 'laser' : undefined;
  },
};
ART35.fkfyre = {
  paints: { red: '#d0303c', orange: '#e8662c', yellow: '#dccc3c' },
  mark(x, y, z) {
    const v = plankRun(y, z, 1.0, 0.7, 0.6), hue = noise(x * 1.1, v * 1.4, 1, 5);
    if (v < -1.15) return;
    const name = hue < 0.42 ? 'yellow' : hue < 0.58 ? 'orange' : 'red';
    if (plankDrops(x, v, 0.4, 3, 0.62, 0.1, 0.42) < 0) return name;
    return plankDrops(x, v, 0.17, 8, 0.5, 0.14, 0.42) < 0 ? plankDrop < 0.3 ? 'red' : name : undefined;
  },
};
ART35.fksporkly = {
  paints: { mint: '#9cf4cc', green: '#74e4a8', lilac: '#b4a8d4', white: '#f8f6f8' },
  mark(x, y, z) {
    if (z < 0.98) return z > 0.9 && plankDrops(x, plankV(y, z, 1.0), 0.18, 5, 0.6, 0.2, 0.45) < 0 ? 'lilac' : undefined;
    return plankDrops(x, y, 0.19, 3, 0.7, 0.24, 0.5) < 0 ? plankDrop < 0.4 ? 'mint' : plankDrop < 0.6 ? 'green' : plankDrop < 0.75 ? 'lilac' : 'white' : undefined;
  },
};
MATCHED35.k6d586f44 = [
  { name: 'Spectrum*', finish: { body: { c: '#e2dcdc', flake: '#f8f4f6', density: 0.12 } }, art: 'fkspectrum' },
  { name: 'Moldy ‘Nana*', finish: { body: '#f4eb98', base: { c: '#f8f0a8', clear: 0.35 } }, art: 'fkmoldy' },
  { name: 'Visual Overstimulation', finish: { body: '#8a9a3c' }, art: 'fkvisual' },
  { name: '‘Tucket* °', finish: { body: '#f4f4f1' }, art: 'fktucket' },
  { name: 'Pew Pew*', finish: { body: '#b691d2', base: '#4c2c84' }, art: 'fkpew' },
  { name: 'Fyre (Prototype))', finish: { body: { c: '#b0aaa0', flake: '#c8c2b8', density: 0.16 } }, art: 'fkfyre' },
  { name: 'SPORKLYBOI*', finish: { body: { c: ['#e6dee4', '#d2cedc'], mix: 'marble' }, base: { c: '#f4e6e0', clear: 0.5 } }, art: 'fksporkly' },
  { name: 'Phazers Set to Stun °', finish: { body: '#2e2c84' } },
  { name: 'Godspeed Cream* °', finish: { body: '#e4d6b6' } },
  { name: 'Sail*', finish: { body: '#177a76' } },
];

// --- Resin Party: Spacebars ---
// A flat top with a sharp edge, the ends leaning in as far as the front.
const partyBar = (x, y, z, h) => bar(x, y, z, h, 0.72, 0.03, 0.03, 1.05);
const partyTop = (z) => z - 0.985;
cast('bb450ec7', 'Resin Party', 'Spacebars', 'body base', { base: 'body' }, (h) => (x, y, z) => {
  begin(); add(partyBar(x, y, z, h), 0);
  if (dist() < 0.05) paint(partyTop(z), 1);
  return dist();
}, { step: 0.85 });
ART35.partyleaf = {
  paints: { gold: '#ecbf52', pale: '#f6e09a', amber: '#cc7a20', green: '#3f8264', dark: '#26241e' },
  mark(x, y, z) {
    const v = plankV(y, z, 1.05), w = (noise(x * 6, v * 6, 2, 3) - 0.5) * 0.24;
    if (plankDrops(x + w, v - w, 0.46, 4, 0.75, 0.24, 0.5) < 0) return plankDrop < 0.4 ? 'gold' : plankDrop < 0.6 ? 'pale' : plankDrop < 0.82 ? 'amber' : 'green';
    if (plankDrops(x - w, v + w, 0.22, 7, 0.7, 0.2, 0.5) < 0) return plankDrop < 0.35 ? 'green' : plankDrop < 0.6 ? 'amber' : plankDrop < 0.8 ? 'gold' : 'dark';
  },
};
ART35.partycow = {
  paints: { hide: '#54332c' },
  mark(x, y, z) {
    const v = plankV(y, z, 1.05);
    return noise(x * 2.7 + 3, v * 2.7, 2, 11) + (noise(x * 4.4, v * 4.4, 5, 2) - 0.5) * 0.2 > 0.56 ? 'hide' : undefined;
  },
};
MATCHED35.kbb450ec7 = [
  { name: 'Sailing', finish: { body: { c: ['#f3f8fb', '#cdeaf8', '#7accf2', '#34a8ec', '#2b9be6', '#1f7ad4', '#2272c8'], scale: 0.8 } } },
  { name: 'Green & Gold', finish: { body: { c: '#5c5a48', clear: 0.3 } }, art: 'partyleaf' },
  { name: 'Pachuca Sunrise', finish: { body: { c: '#e4844c', flake: '#f0a878', density: 0.06 }, base: { c: '#f8cc98', clear: 0.6 } } },
  { name: 'Mootwo', finish: { body: '#f2f0ee' }, art: 'partycow' },
  { name: 'Twilight V2 (Blue Core)', finish: { body: { c: '#96ced8', flake: '#cfe6f2', density: 0.3 }, base: { c: ['#157fae', '#1f97c2'], clear: 0.4 } } },
  { name: 'Night Sky', finish: { body: { c: '#1d1c21', flake: '#8c94a8', density: 0.18 }, base: { c: '#2e3548', flake: '#9cacc8', density: 0.22 } } },
  { name: 'Honey', finish: { body: { c: '#f0dc20', clear: 0.5 } } },
  { name: 'Phantom Sakura', finish: { body: { c: ['#ecd0e2', '#d8d0f0', '#f0dce6'], mix: 'marble', clear: 0.5 } } },
  { name: 'Ghost of Grape', finish: { body: { c: ['#8070d0', '#8c8ce0', '#7864c4'], mix: 'marble', clear: 0.3 }, base: { c: '#949cea', clear: 0.4 } } },
  { name: 'Copper', finish: { body: { c: '#ae7a68', metal: true } } },
  { name: 'Hocus Pocus', finish: { body: { c: ['#2a1c30', '#5c2050', '#30203a'], mix: 'marble', scale: 0.5, flake: '#6c4470', density: 0.07 } } },
  { name: 'Celeryman', finish: { body: { c: '#c8f224', clear: 0.25 } } },
  { name: 'Bubblegum Fizz', finish: { body: { c: '#ee6fae', flake: '#fbc0dc', density: 0.18 } } },
  { name: 'Cosmos', finish: { body: { c: '#36353b', flake: '#a4a4b0', density: 0.1 } } },
  { name: 'Party Man', finish: { body: { c: '#7a36a6', flake: '#c090e0', density: 0.22 } } },
  { name: 'Diamond Jack', finish: { body: { c: '#147a94', flake: '#5cb0c4', density: 0.08 } } },
  { name: 'Slimer', finish: { body: '#64b83c' } },
];

// --- Resin Party: Arc Spacebars ---
// Ridges in wide arcs round a point far off to the lower right run over the top and on down the sides.
const partyArc = (x, y, z, h) => {
  const past = 0.55 * max(0, 0.96 - z), end = abs(x) - h + 0.28 > abs(y) - 0.72;
  return hypot(x + (end ? sign(x) * past : 0) - h + 0.2, y + (end ? 0 : sign(y) * past) + 12.2) / 0.27;
};
cast('4cdce4fe', 'Resin Party', 'Arc Spacebars', 'body base groove', { base: 'body', groove: 'body' }, (h) => (x, y, z) => {
  begin(); add(bar(x, y, z, h, 0.72, 0.03, 0, 1.0), 0);
  if (dist() < 0.12) {
    const f = partyArc(x, y, z, h), t = f - floor(f), rise = t < 0.7 ? t / 0.7 : (1 - t) / 0.3, top = z > 0.94;
    swell((top ? 0.06 : 0.035) * rise);
    if (!top) paint(-1, 1); else if (t < 0.2 || t > 0.94) paint(-1, 2);
  }
  return dist();
}, { step: 0.6 });
const partyPatina = (x, v, size) => {
  if (plankDrops(x, v, size, 3, 0.85, 0.24, 0.5) < 0) return plankDrop < 0.4 ? 'teal' : plankDrop < 0.75 ? 'pale' : 'sage';
  return plankDrops(x, v, size * 0.5, 6, 0.75, 0.24, 0.48) < 0 ? 'pale' : undefined;
};
const PARTY_PATINA = { teal: '#5cbcb8', pale: '#a0dcd4', sage: '#8ccca8' };
ART35.partypatina = { paints: PARTY_PATINA, mark(x, y, z) { const v = plankV(y, z, 1.05); return partyPatina(x, v, x < -1 ? 0.27 : 0.2); } };
MATCHED35.k4cdce4fe = [
  { name: 'Brass', finish: { body: '#c4a664', base: '#a8a078', groove: '#94783c' } },
  { name: 'Copper', finish: { body: '#bf8a76', groove: '#94604e' } },
  { name: 'Patina Copper 2026', finish: { body: '#857068' }, art: 'partypatina' },
  { name: 'Bubblegum Fizz', finish: { body: { c: '#ee6fae', flake: '#fbc0dc', density: 0.18 }, groove: '#cc3f86' } },
  { name: 'Twilight V2 (Blue Core)', finish: { body: { c: '#dcdcf2', flake: '#ffffff', density: 0.2 }, base: { c: ['#0f74a8', '#1888b8'], clear: 0.4 }, groove: '#8a74cc' } },
  { name: 'Night Sky', finish: { body: '#5a626e', base: '#505a66', groove: '#444b57' } },
];

// --- Resin Party: All-Terrain Spacebars ---
// The top is a tyre tread: arrowheads on a bed of small studs, a row of little triangles along either edge.
const partyTri = (x, y, r) => max(-x - r * 0.5, x * 0.5 + abs(y) * 0.866 - r * 0.5);
cast('9448246c', 'Resin Party', 'All-Terrain Spacebars', 'body base mark', { base: 'body', mark: 'body' }, (h) => {
  const n = 21, gap = (2 * h - 0.72) / n;
  return (x, y, z) => {
    begin(); add(bar(x, y, z, h, 0.72, 0.03, 0.03, 1.02), 0);
    if (dist() > 0.12) return dist();
    if (z < 0.93) { paint(-1, 1); return dist(); }
    const Y = y - 0.04, X = nth(x, h, n, 0.36), i = which(), ay = abs(Y);
    const big = partyTri(X, Y, 0.27);
    if (ay < 0.4 && abs(x) < h - 0.31) {
      if (big < 0) { swell(i & 1 || big > -0.06 ? 0.07 : 0); paint(-1, 2); }
      else {
        const p = (x + Y) / 0.15, q = (x - Y) / 0.15, s = max(abs(p - floor(p) - 0.5), abs(q - floor(q) - 0.5));
        swell(0.045 * smooth(0.5, 0.2, s));
      }
    } else if (abs(x) < h - 0.36) {
      const X2 = nth(x, h, 2 * n, 0.36), up = which() & 1 ? 1 : -1, small = partyTri((Y - sign(Y) * 0.55) * up, X2, 0.16);
      if (small < 0 && small > -0.05) { swell(0.05); paint(-1, 2); }
    }
    return dist();
  };
}, { step: 0.55 });
ART35.partytread = { paints: PARTY_PATINA, mark(x, y, z, m) { return m === 'mark' && noise(x * 9, y * 9, 1, 4) > 0.35 ? 'pale' : partyPatina(x, plankV(y, z, 1.05), z > 0.93 ? 0.19 : 0.27); } };
MATCHED35.k9448246c = [
  { name: 'Brass', finish: { body: '#c4a664', base: '#a49c72', mark: '#dcc284' } },
  { name: 'Patina Copper 2026', finish: { body: '#857068' }, art: 'partytread' },
  { name: 'Night Sky', finish: { body: { c: '#5f6a7a', flake: '#aab8cc', density: 0.06 }, base: { c: '#2f3646', flake: '#8898b4', density: 0.06 }, mark: '#7a8698' } },
];
