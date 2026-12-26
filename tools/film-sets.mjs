// The sets the opening film is shot on, built from simple solids like the player's
// room. tools/film.mjs lights and bakes them.
//
// One unit is one key, 19.05 mm. x runs right, y runs away from you, z is up.
//
// A set has a camera, some lights that are baked one by one (so that the film can
// fade each of them by itself), the colours of what is in it, and `build`, which
// lists its solids. `frames` are versions of it with something moved.

import { SCULPTS } from '../src/caps/sculpts.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { KEYSETS, PROFILES, STARTER } from '../src/gear/keysets/keysets.js';
import { coloursOf } from '../src/gear/keysets/setart.js';
import { legendDots } from '../src/gear/keysets/setlegend.js';
import { GLYPHS, pixelsOf } from '../src/ui/legend.js';
import { material } from '../src/render/sdf.js';

const { min, max, abs, hypot, sin, cos, tan, floor, round, sqrt, PI } = Math;

// --- solids -----------------------------------------------------------------------------------

let D = 0, HIT = 0, NEAR = 0;
export const start = () => { D = 60; HIT = 0; NEAR = 0; };
export const nearest = () => D;
export const struck = () => [HIT, NEAR];
/** `near` marks what stands in front of a cap that is drawn into the picture later. */
const add = (d, m, near = 0) => { if (d < D) { D = d; HIT = m; NEAR = near; } };

const len = (x, y, z) => sqrt(x * x + y * y + z * z);
const ball = (x, y, z, r) => len(x, y, z) - r;
const egg = (x, y, z, a, b, c) => { const k = len(x / a, y / b, z / c); return (k * (k - 1)) / (len(x / (a * a), y / (b * b), z / (c * c)) || 1); };
const box = (x, y, z, a, b, c, r = 0) => { const qx = abs(x) - a + r, qy = abs(y) - b + r, qz = abs(z) - c + r; return len(max(qx, 0), max(qy, 0), max(qz, 0)) + min(max(qx, qy, qz), 0) - r; };
const flat = (x, y, a, b, r = 0) => { const qx = abs(x) - a + r, qy = abs(y) - b + r; return hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r; };
const post = (x, y, z, r, h, k = 0) => { const a = hypot(x, y) - r + k, b = abs(z) - h + k; return min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - k; };
const limb = (x, y, z, a, b, r1, r2 = r1) => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2];
  const t = max(0, min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)));
  return len(px - bx * t, py - by * t, pz - bz * t) - (r1 + (r2 - r1) * t);
};
const spin = (x, y, a) => { const c = cos(a), s = sin(a); return [x * c + y * s, y * c - x * s]; };
const meld = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * 0.25; };
const smax = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * 0.25; };

/** A group has a box around it. Groups further off than the nearest thing so far are skipped. */
const group = (x0, y0, z0, x1, y1, z1, draw) => ({ c: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], h: [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2], draw });

/** Words in the game's own type, as a test for whether a spot is inked. `u` and `v` run from the top left, in dots. */
const print = (text, gap = 1) => { const { dots, width } = pixelsOf(text, gap), on = new Set(dots.map(([i, j]) => j * 512 + i)); return { width, on: (u, v) => on.has(floor(v) * 512 + floor(u)) }; };

// --- real sculpts, standing on a set ---------------------------------------------------------------

const hexOf = (f) => (typeof f === 'string' ? f : [].concat(f.c)[0]);
/** The colours of a sculpt in one of its colorways, under names a set can use. */
function capColours(id, at) {
  const s = SCULPTS[id], { finish } = COLORWAYS[id][at];
  return Object.fromEntries(s.mats.map((name) => {
    let m = name;
    while (finish[m] === undefined && s.fallback?.[m]) m = s.fallback[m];
    return [`${id}${at}.${name}`, hexOf(finish[m] ?? s.defaults?.[name] ?? finish.body)];
  }));
}
/** The sculpt itself, with the middle of its base at x, y, z. `size` is its width in keys. */
function cap(M, id, at, [cx, cy, cz], turn = 0, size = 0.95) {
  const s = SCULPTS[id], k = size / 2, r = size * 0.85, mats = s.mats.map((name) => M[`${id}${at}.${name}`]);
  return group(cx - r, cy - r, cz, cx + r, cy + r, cz + size * 0.98, (x, y, z) => {
    const [u, v] = spin(x - cx, y - cy, turn), w = z - cz, d = max(s.map(u / k, v / k, w / k) * k * 0.9, -w);
    if (d < D) add(d, mats[material()]);
  });
}

// --- the keyboard ------------------------------------------------------------------------------------

const MM = 1 / 19.05, REST = 0.3;                      // how high a key's skirt is off the plate
const STOCK = KEYSETS[STARTER], P = PROFILES[STOCK.profile];
const run = (text) => [...text].map((c) => [1, 'alpha', c]), mods = (names, w = 1) => names.map((n) => [w, 'mod', n]);
/** The player's 75% keyboard, as in setart.js. */
const ROWS = [
  [[1, 'accent', 'Esc'], ...['F1', 'F2', 'F3', 'F4'].map((n) => [1, 'alpha', n]), ...mods(['F5', 'F6', 'F7', 'F8']), ...['F9', 'F10', 'F11', 'F12'].map((n) => [1, 'alpha', n]), ...mods(['Print', 'Ins', 'Del'])],
  [...run('`1234567890-='), [2, 'mod', 'Backspace'], [1, 'mod', 'Home']],
  [[1.5, 'mod', 'Tab'], ...run('QWERTYUIOP[]'), [1.5, 'alpha', '\\'], [1, 'mod', 'PgUp']],
  [[1.75, 'mod', 'Caps Lock'], ...run('ASDFGHJKL;\''), [2.25, 'accent', 'Enter'], [1, 'mod', 'PgDn']],
  [[2.25, 'mod', 'Shift'], ...run('ZXCVBNM,./'), [1.75, 'mod', 'Shift'], [1, 'mod', '↑'], [1, 'mod', 'End']],
  [...mods(['Control', 'Code', 'Alt'], 1.25), [6.25, 'alpha', ''], ...mods(['Alt', 'Fn', 'Ctrl']), ...mods(['←', '↓', '→'])],
].map((row, j) => { let x = 0; return row.map(([w, part, name]) => { const k = { x: x + w / 2, y: -j, w, part, name, row: min(j, 4) }; x += w; return k; }); });

const keyColours = Object.fromEntries(['alpha', 'mod', 'accent'].flatMap((part) => { const [face, ink] = coloursOf(STOCK, part); return [[`key:${part}`, face], [`ink:${part}`, ink]]; }));

/** One stock key, built to its profile's measurements and printed as the set's legends are. `sink` is how far it is pressed. */
function stockKey(M, k, sink = 0) {
  const [high, tilt] = P.rows[k.row], h = high * MM, lean = tan((tilt * PI) / 180), base = P.base * MM, top = P.top * MM;
  const spare = (base - top) / 2, behind = max(0.0005, spare - P.back * MM), ahead = base - behind - top;
  const wide = k.w - (1 - base), z0 = REST - sink, face = wide - (base - top), mid = base / 2 - behind - top / 2, dots = round(k.w * 32);
  const inked = new Set(legendDots(k.name, { wide: dots, per: 32, x: 6, mid: 13, print: STOCK.print ?? STOCK.profile, real: k.w }).map(([i, j]) => j * 512 + i));
  return group(k.x - wide / 2, k.y - base / 2, z0, k.x + wide / 2, k.y + base / 2, z0 + h + 0.12, (x, y, z) => {
    const u = x - k.x, v = y - k.y, w = z - z0, t = max(0, min(1, w / h)), hx = wide / 2 - ((wide - face) / 2) * t, back = base / 2 - behind * t, front = -base / 2 + ahead * t;
    const across = u / (face / 2), lid = h - lean * (v - mid) - (abs(across) < 1 ? P.dish * MM * (1 - across * across) : 0);
    const d = max(smax(flat(u, v - (back + front) / 2, hx, (back - front) / 2, 0.075) * 0.94, w - lid, 0.035), -w);
    if (d >= D) return;
    // The legend is laid out on the same grid as the flat keys in the shop.
    const i = 6 + ((u + face / 2) / face) * (dots - 12), j = 2 + ((mid + top / 2 - v) / top) * 22;
    add(d, w > lid - 0.03 && inked.has(floor(j) * 512 + floor(i)) ? M[`ink:${k.part}`] : M[`key:${k.part}`]);
  });
}

/** A bare switch, waiting for a cap. */
const bareSwitch = (M, x0, y0) => group(x0 - 0.42, y0 - 0.42, 0, x0 + 0.42, y0 + 0.42, 0.62, (x, y, z) => {
  const u = x - x0, v = y - y0;
  add(box(u, v, z - 0.1, 0.39, 0.39, 0.1, 0.02), M.housing);
  const t = max(0, min(1, (z - 0.2) / 0.16));
  add(smax(flat(u, v, 0.37 - 0.08 * t, 0.37 - 0.08 * t, 0.05) * 0.9, abs(z - 0.27) - 0.09, 0.02), M.lens);
  add(max(min(flat(u, v, 0.108, 0.034), flat(u, v, 0.034, 0.108)), abs(z - 0.44) - 0.12), M.stem);
  add(box(u, v, z - 0.36, 0.19, 0.15, 0.03, 0.01), M.stem);
});

/** The case and the plate under the keys. */
const shell = (M) => [group(-0.5, -5.95, -0.6, 16.5, 0.95, 0.62, (x, y, z) => {
  const u = x - 8, v = y + 2.5, outer = box(u, v, z - 0.02, 8.42, 3.42, 0.56, 0.12), hole = flat(u, v, 8.04, 3.04, 0.04);
  add(max(outer, -max(hole, -z)), M.case);
  add(max(flat(u, v, 8.05, 3.05), abs(z + 0.03) - 0.03), M.plate);
})];

const desk = (M, z0) => group(-40, -40, z0 - 1, 60, 40, z0, (x, y, z) => add(z - z0, M.mat));

// --- 1. the maker's bench ------------------------------------------------------------------------------

const POURED = ['#e01a5c', '#e01a5c', '#e01a5c', '#e01a5c', '#e01a5c', '#e01a5c', '#e01a5c', '#e01a5c'];
const SHELF = [['sirius', 0], ['velites', 0], ['bongo', 0], ['kb7ea1333', 0], ['unikorn', 0]];
const LAMP = [-2.5, 0.6, 8.9];

const bench = {
  view: { eye: [3.2, -33, 17.5], to: [0.6, 0.9, 4.9], wide: 30, w: 600, h: 420 }, grain: 0.32, gap: 0.42, far: 70, key: [-0.4, -0.5, 0.8],
  lights: {
    fill: { dir: [0.35, -0.75, 0.6], soft: 6, far: 14 },
    lamp: { at: LAMP, reach: 13, gain: 1.7, soft: 16, start: 3.1, spot: { to: [-0.1, -1.6, 0], inner: 0.86, outer: 0.5 } },
    moon: { dir: [-0.72, 0.42, 0.62], soft: 26, far: 30, gobo: (x, y, z) => { const t = (8.9 - y) / 0.42, u = x - 0.72 * t + 9.6, v = z + 0.62 * t - 10.3; return abs(u) < 3.1 && abs(v) < 3.6 && abs(u) > 0.16 && abs(v - 0.4) > 0.16 ? 1 : 0.0; } },
    screen: { at: [-1.4, 3.1, 0.8], reach: 2.2, gain: 1.2, soft: 8, start: 0.2 },
  },
  colours: {
    wood: '#a8714b', wall: '#5a5470', peg: '#2c2838', trim: '#d8cbb8', sky: null, mat: '#2f7a5c', line: '#6fbf98', rubber: '#f2b9c6', rim: '#e39cb0', empty: '#c9798f', w0: '#3f62e6', w1: '#e83fb0', w2: '#ff5a3c', w3: '#ffc42b', w4: '#2fc2a0', w5: '#8a4be0', w6: '#f2efe6', w7: '#e01a5c',
    cup: '#efe9f2', pink: '#e8437b', blue: '#2f5bff', cream: '#fff1e6', stick: '#e6c48f', metal: '#a9adbd', steel: '#6f7488', red: '#d23a3a', dial: '#f7f2e6', ink: '#2b2034', lampshade: '#2f5bff', bulb: '#fff3cf',
    plastic: '#e9e5ee', screen: null, paper: '#f3ecdc', shelf: '#dda66f', b0: '#ff7d55', b1: '#3fbf9f', b2: '#7747de', b3: '#ffc42b', b4: '#2a2a34', b5: '#f2f0ea', glass: '#c9d3e6', dust: '#d9a0b4',
    ...Object.assign({}, ...SHELF.map(([id, at]) => capColours(id, at))),
  },
  marks: { lamp: LAMP, mould: [0, -1.6, 1.0], screen: [-1.4, 2.6, 0.7] },
  build: (M) => [
    group(-40, -30, -2, 40, 9.2, 0.02, (x, y, z) => add(z, M.wood)),
    group(-40, 8.6, -1, 40, 12, 30, (x, y, z) => {
      const u = x + 9.6, v = z - 10.3, hole = max(abs(u) - 3.1, abs(v) - 3.6);
      add(max(9 - y, -hole), x > -4.6 && z > 3.4 && z < 15.5 && x < 15 && hypot(((x + 40) % 0.9) - 0.45, ((z + 40) % 0.9) - 0.45) < 0.13 ? M.peg : M.wall);
      add(y > 9.6 ? abs(y - 10.4) - 0.1 : 9, M.sky);
      add(max(flat(u, v, 3.5, 4.0, 0.05), -hole, abs(y - 8.9) - 0.22), M.trim);
      add(max(min(abs(u) - 0.13, abs(v - 0.4) - 0.13), hole, abs(y - 9) - 0.1), M.trim);
    }),
    group(-13.7, 7.6, 5.6, -5.5, 9, 6.4, (x, y, z) => add(box(x + 9.6, y - 8.4, z - 6.0, 4.0, 0.7, 0.14, 0.05), M.trim)),
    // the cutting mat, with its grid
    group(-9.6, -7.6, 0, 9.6, 3.9, 0.2, (x, y, z) => { const u = x, v = y + 1.9; add(box(u, v, z - 0.05, 9.3, 5.5, 0.07, 0.04), (abs(u) < 8.9 && abs(v) < 5.1 && (min(abs(((u + 50.5) % 1) - 0.5), abs(((v + 50.5) % 1) - 0.5)) < 0.045)) ? M.line : M.mat); }),
    // the mould: ten places, and eight of them are full, each with another colour
    group(-4.2, -4.1, 0, 4.2, 0.9, 1.35, (x, y, z) => {
      const v = y + 1.6, i = max(-2, min(2, round(x / 1.42))), j = v > 0 ? 0.5 : -0.5, a = x - i * 1.42, b = v - j * 1.55, full = !(i === 2 && j > 0) && !(i === -2 && j < 0);
      const block = box(x, v, z - 0.66, 3.75, 1.85, 0.54, 0.16), cavity = flat(a, b, 0.53, 0.53, 0.16);
      add(max(block, -max(cavity, 0.45 - z)), abs(cavity) < 0.09 && z > 1.1 ? M.rim : M.rubber);
      add(max(cavity, abs(z - (full ? 1.07 : 0.5)) - 0.03), full ? M[`w${(i + 2 + (j > 0 ? 4 : 0)) % 8}`] : M.empty);
    }),
    // cups of resin, one on the scale
    group(-8.6, -4.6, 0, -4.4, 1.9, 3.4, (x, y, z) => {
      const cup = (cx, cy, z0, r, h, m, lean) => {
        const a = hypot(x - cx, y - cy), w = z - z0, out = r * (0.84 + 0.16 * (w / h));
        add(max(abs(a - out) - 0.05, abs(w - h / 2) - h / 2) * 0.9, M.cup);
        add(max(a - out, abs(w - h * 0.3) - h * 0.3), m);
        if (lean) add(limb(x, y, z, [cx - lean * 0.4, cy, z0 + 0.3], [cx + lean, cy + 0.5, z0 + h + 1.3], 0.09), M.stick);
      };
      cup(-6.3, -3.3, 0.1, 0.95, 1.5, M.pink, 0.9);
      cup(-7.5, -0.2, 0.1, 0.95, 1.5, M.blue, -0.7);
      cup(-5.5, 0.9, 0.1, 0.8, 1.2, M.cream);
    }),
    group(-3.2, 1.9, 0, 0.6, 5.2, 2.9, (x, y, z) => {
      const u = x + 1.3, v = y - 3.6;
      add(box(u, v, z - 0.3, 1.6, 1.2, 0.3, 0.1), M.plastic);
      add(box(u, v - 0.2, z - 0.66, 1.1, 0.8, 0.05, 0.04), M.metal);
      add(box(u, v + 1.19, z - 0.32, 0.7, 0.04, 0.17), M.screen);
      const a = hypot(u, v - 0.2), w = z - 0.72;
      add(max(abs(a - 0.72 - w * 0.06) - 0.05, abs(w - 0.65) - 0.65) * 0.9, M.cup);
      add(max(a - 0.74, abs(w - 0.42) - 0.4), M.pink);
    }),
    // pigments, in a row at the back
    ...Array.from({ length: 6 }, (_, i) => { const cx = 2.2 + i * 1.32, cy = 5.2 + (i % 2) * 0.5; return group(cx - 0.6, cy - 0.6, 0, cx + 0.6, cy + 0.6, 3.1, (x, y, z) => {
      const u = x - cx, v = y - cy;
      add(smax(hypot(u, v) - 0.52, abs(z - 0.85) - 0.85, 0.12), abs(z - 0.85) < 0.45 ? M.paper : M[`b${i}`]);
      add(max(hypot(u, v) - (0.32 - max(0, z - 2.1) * 0.28), abs(z - 2.2) - 0.6), M[`b${i}`]);
    }); }),
    // the pressure pot
    group(8.6, 0.6, 0, 15.6, 8.4, 8.6, (x, y, z) => {
      const u = x - 12.1, v = y - 4.6, a = hypot(u, v);
      add(smax(a - 2.7, abs(z - 2.6) - 2.5, 0.3), M.metal);
      add(smax(a - 3.05, abs(z - 5.25) - 0.22, 0.1), M.steel);
      add(smax(egg(u, v, z - 5.2, 2.8, 2.8, 1.15), 5.3 - z, 0.1), M.metal);
      for (let i = 0; i < 6; i++) { const t = (i * PI) / 3 + 0.3, cx = cos(t) * 2.95, cy = sin(t) * 2.95; add(min(limb(u, v, z, [cx, cy, 4.7], [cx, cy, 6.1], 0.13), limb(u, v, z, [cx - 0.35, cy, 6.1], [cx + 0.35, cy, 6.1], 0.13)), M.red); }
      add(limb(u, v, z, [0, 0, 6.2], [0, 0, 7.1], 0.17), M.steel);
      const g = hypot(u, z - 7.5);
      add(max(g - 0.72, abs(v + 0.05) - 0.2), M.steel);
      add(max(g - 0.6, abs(v + 0.12) - 0.2), abs(u * 0.8 - (z - 7.5) * 0.6) < 0.07 && u < 0.1 ? M.red : M.dial);
    }),
    // the lamp
    group(-9.6, -1.6, 0, 0.4, 7.4, 13, (x, y, z) => {
      add(post(x + 7.6, y - 5.4, z - 0.2, 1.35, 0.2, 0.08), M.lampshade);
      add(limb(x, y, z, [-7.6, 5.4, 0.3], [-8.3, 5.2, 6.4], 0.15), M.metal);
      add(ball(x + 8.3, y - 5.2, z - 6.4, 0.34), M.lampshade);
      add(limb(x, y, z, [-8.3, 5.2, 6.4], [-3.4, 1.4, 11.3], 0.15), M.metal);
      // The shade points at the mould.
      const ax = 0.3, ay = -0.27, az = -0.915, px = x + 3.3, py = y - 1.35, pz = z - 11.1, along = px * ax + py * ay + pz * az, off = len(px - ax * along, py - ay * along, pz - az * along);
      const cone = off - (0.4 + max(0, along) * 0.62);
      add(max(cone, -(cone + 0.1 + max(0, 0.3 - along)), abs(along - 1.1) - 1.15) * 0.75, M.lampshade);
      add(ball(x - LAMP[0], y - LAMP[1], z - LAMP[2] - 0.55, 0.5), M.bulb);
    }),
    // drawings on the pegboard: a cap from the side, and one from the front
    group(-3.6, 8.7, 6.6, 6.8, 9, 14, (x, y, z) => {
      for (const [cx, cz, a, k] of [[-0.9, 10.7, 0.05, 0], [3.7, 10.2, -0.07, 1]]) {
        const [u, v] = spin(x - cx, z - cz, a), r = hypot(u, v - 0.35);
        const art = k ? min(abs(flat(u, v + 0.2 - 0.1 * u * u, 1.15 - (v + 0.2) * 0.22, 0.95)) - 0.05, abs(flat(u, v + 0.2, 1.5, 1.4)) - 0.02)
          : min(abs(max(r - 0.95, -(v - 0.0))) - 0.05, ...[-1.2, -0.72, -0.24, 0.24, 0.72, 1.2].map((t) => abs(hypot(u - t * 1.0, v + 0.62) - 0.3) - 0.05), hypot(abs(u) - 0.38, v - 0.35) - 0.13);
        add(max(box(u, y - 8.95, v, 1.9, 0.04, 2.1), 0), art < 0 ? M.ink : M.paper);
        add(ball(u, y - 8.85, v - 1.8, 0.17), M.red);
      }
    }),
    // a shelf of caps from other days
    group(7.4, 7.3, 10.3, 15.2, 9, 10.8, (x, y, z) => add(box(x - 11.3, y - 8.2, z - 10.5, 3.7, 0.85, 0.13, 0.05), M.shelf)),
    ...SHELF.map(([id, at], i) => cap(M, id, at, [8.5 + i * 1.4, 8.05, 10.63], -0.12, 1.15)),
    // sculpting tools
    group(6.9, -6.8, 0, 9.4, -3.2, 0.5, (x, y, z) => { for (let i = 0; i < 3; i++) { const c = 7.4 + i * 0.6; add(limb(x, y, z, [c, -6.4 + i * 0.3, 0.3], [c + 0.5, -4.4 + i * 0.3, 0.3], 0.13, 0.1), M.stick); add(limb(x, y, z, [c + 0.5, -4.4 + i * 0.3, 0.3], [c + 0.72, -3.5 + i * 0.3, 0.27], 0.06, 0.03), M.metal); } }),
  ],
  frames: [{ name: 'all' }],
  // Boards, a view and a little screen are painted live, so say where on them a spot is.
  uv: (M, m, x, y, z) => (m === M.wood ? [floor((y + 30) / 2.3) * 53 + floor((x + 50 + floor((y + 30) / 2.3) * 5.1) / 11) * 97, ((y + 30) / 2.3) % 1 < 0.05 ? 255 : 0]
    : m === M.sky ? [((x + 14) / 9) * 255, ((16 - z) / 11) * 255] : m === M.screen ? [((x + 2.0) / 1.4) * 255, ((0.49 - z) / 0.34) * 255] : null),
};

// --- 2. Enter --------------------------------------------------------------------------------------------

const ENTER = ROWS[3].find((k) => k.name === 'Enter');
/** A hand coming in from the right, with its first finger over the key. `up` is how far off it is. */
const hand = (M, up) => {
  const z = REST + P.rows[3][0] * MM + 0.27 + up, x0 = ENTER.x + 0.02, y0 = ENTER.y - 0.06, tip = [x0, y0, z], first = [x0 + 0.34, y0 - 1.15, z + 0.78 + up * 0.1], second = [x0 + 0.85, y0 - 2.75, z + 0.98 + up * 0.2], palm = [x0 + 1.7, y0 - 4.7, z + 0.75 + up * 0.3];
  return group(x0 - 1.4, y0 - 9.5, 0.3, x0 + 7, y0 + 0.6, z + 3.4, (x, y, w) => {
    let skin = meld(limb(x, y, w, tip, first, 0.27, 0.32), limb(x, y, w, first, second, 0.32, 0.4), 0.14);
    skin = meld(skin, egg(x - palm[0], y - palm[1], w - palm[2], 1.5, 1.9, 0.72), 0.5);
    // the other fingers, curled out of the way
    for (const [i, a] of [[1, 0.95], [2, 1.75], [3, 2.45]]) { const k = [second[0] + a, second[1] - 0.12 * i, second[2] - 0.05 * i]; skin = meld(skin, min(limb(x, y, w, k, [k[0] + 0.02, k[1] + 0.95 - i * 0.12, k[2] - 0.32], 0.37, 0.31), limb(x, y, w, [k[0] + 0.02, k[1] + 0.95 - i * 0.12, k[2] - 0.32], [k[0] - 0.05, k[1] + 0.45, k[2] - 0.95], 0.31, 0.27)), 0.12); }
    add(skin * 0.92, M.skin);
    // a nail
    add(max(egg(x - x0 + 0.03, y - y0 - 0.05, w - z - 0.2, 0.17, 0.23, 0.17), skin - 0.014) * 0.9, M.nail);
    add(limb(x, y, w, [palm[0] + 0.5, palm[1] - 1.5, palm[2]], [palm[0] + 2, palm[1] - 4.6, palm[2] - 0.2], 1.05, 1.35), M.sleeve);
  });
};
const around = (cx, cy, rx, ry) => ROWS.flat().filter((k) => abs(k.x - cx) < rx + k.w / 2 && abs(k.y - cy) < ry);

const enter = {
  view: { eye: [9.6, -9.6, 6.2], to: [13.72, -2.95, 0.98], wide: 5.4, w: 560, h: 340 }, grain: 0.06, gap: 0.09, far: 40, key: [-0.3, 0.6, 0.7],
  lights: {
    fill: { dir: [-0.5, -0.45, 0.75], soft: 8, far: 6 },
    glow: { at: [9.5, 5.4, 4.6], reach: 11, gain: 1.7, soft: 9, start: 0.4 },
    lamp: { dir: [0.75, 0.55, 0.42], soft: 14, far: 8 },
    under: { plate: 0.42 },
  },
  colours: { mat: '#8f2450', case: '#6d6a80', plate: '#1c1a24', skin: null, nail: null, sleeve: null, ...keyColours },
  marks: { key: [ENTER.x, ENTER.y, 0.8] },
  build: (M, { up, sink }) => [desk(M, -0.6), ...shell(M), ...around(13, -2.4, 6, 4.2).map((k) => stockKey(M, k, k === ENTER ? sink : 0)), hand(M, up)],
  frames: [{ name: 'f0', up: 1.5, sink: 0 }, { name: 'f1', up: 1.15, sink: 0 }, { name: 'f2', up: 0.8, sink: 0 }, { name: 'f3', up: 0.5, sink: 0 }, { name: 'f4', up: 0.22, sink: 0 }, { name: 'f5', up: 0, sink: 0 }, { name: 'f6', up: -0.19, sink: 0.19 }],
};

// --- 3. the empty Esc switch ----------------------------------------------------------------------------------

const ESC = ROWS[0][0], HERO = 0.98;                    // an artisan's base is a touch wider than a stock key's
const esc = {
  view: { eye: [2.35, -6.6, 9.4], to: [0.98, -0.34, 0.62], wide: 5.0, w: 560, h: 360 }, grain: 0.055, gap: 0.09, far: 30, key: [-0.4, -0.5, 0.8],
  lights: {
    fill: { dir: [0.45, -0.6, 0.72], soft: 8, far: 6 },
    lamp: { dir: [-0.72, 0.3, 0.62], soft: 12, far: 8 },
    rim: { dir: [0.35, 0.86, 0.34], soft: 10, far: 6 },
    under: { plate: 0.42 },
  },
  colours: { mat: '#8f2450', case: '#6d6a80', plate: '#1c1a24', housing: '#26242e', lens: '#cfd3e2', stem: '#ff4b6e', ...keyColours, ...capColours('kolkrabba', 4) },
  marks: { seat: [ESC.x, ESC.y, REST], above: [ESC.x, ESC.y, REST + 1] },
  build: (M, { seated, alone }) => (alone ? [cap(M, 'kolkrabba', 4, [ESC.x, ESC.y, REST], 0, HERO)] : [desk(M, -0.6), ...shell(M), ...around(1.6, -1, 4.4, 3.4).filter((k) => k !== ESC).map((k) => stockKey(M, k)), bareSwitch(M, ESC.x, ESC.y), ...(seated ? [cap(M, 'kolkrabba', 4, [ESC.x, ESC.y, REST], 0, HERO)] : [])]),
  frames: [{ name: 'bare' }, { name: 'seated', seated: true }, { name: 'cap', alone: true }],
  // How far each spot is from Esc, for a wave of light that spreads out from it.
  uv: (M, m, x, y) => [hypot(x - ESC.x, y - ESC.y) * 32, 0],
};

// --- 4. the parcel ----------------------------------------------------------------------------------------------

const BOX = { x: 1.95, y: 1.5, z: 1.75, thick: 0.07 }, FRAGILE = print('FRAGILE'), TO = print('YOU');
const parcel = {
  view: { eye: [2.7, -11.6, 7.4], to: [0.02, -0.1, 1.72], wide: 9.6, w: 560, h: 380 }, grain: 0.1, gap: 0.16, far: 40, key: [-0.4, -0.5, 0.8],
  lights: {
    fill: { dir: [0.3, -0.75, 0.6], soft: 7, far: 8 },
    sun: { dir: [-0.8, -0.18, 0.42], soft: 30, far: 14, gobo: (x, y, z) => { const t = (x + 9) / 0.8, v = z + 0.42 * t, u = y - 0.18 * t; return (v % 1.25) < 0.8 && abs(u + 1.2) < 4.6 && abs(u + 1.2) > 0.14 ? 1 : 0; } },
    inside: { at: [0, 0, 0.9], reach: 3.1, gain: 2.2, soft: 10, start: 0.3 },
  },
  colours: { table: '#a8714b', wall: '#6b5a86', card: '#cf9f6b', edge: '#a87a4a', tape: '#ead8ae', label: '#f6f2ec', ink: '#2b2034', stamp: '#c23a3a', paper: '#fff1e6', knife: '#ffc42b', blade: '#c9cdd9' },
  marks: { mouth: [0, 0, BOX.z], floor: [0, 0, 0.4], high: [0, 0, BOX.z + 2.2] },
  build: (M, { open }) => {
    const { x: X, y: Y, z: Z, thick: T } = BOX;
    /** A flap hinged on an edge of the box. Shut is 0, and 1 is folded back past upright. */
    const flap = (x, y, z, side, wide, deep, a, near, m = M.card) => {
      // `side` turns the box so that every hinge is at the front edge.
      const [u, v] = spin(x, y, side), hinge = side % PI === 0 ? -Y : -X, w = v - hinge, t = a * 2.25, p = w * cos(t) + (z - Z) * sin(t), q = (z - Z) * cos(t) - w * sin(t);
      add(box(u, p - deep / 2, q, wide, deep / 2, T / 2, 0.02), abs(u) > wide - 0.03 || p > deep - 0.04 ? M.edge : m, near);
    };
    return [
      group(-30, -20, -1, 30, 30, 0.01, (x, y, z) => add(z, M.table)),
      group(-30, 8, -1, 30, 12, 20, (x, y, z) => add(9 - y, M.wall)),
      group(-X - 3.6, -Y - 3.4, 0, X + 3.6, Y + 3.4, Z + 3.4, (x, y, z) => {
        const outer = box(x, y, z - Z / 2, X, Y, Z / 2, 0.03), inner = max(abs(x) - X + T, abs(y) - Y + T, T - z);
        const front = y < -Y + T + 0.02, dot = 0.052, u = (x + 1.68) / dot, v = (1.2 - z) / dot;
        // What is printed on the front: a warning, and who it is for.
        const words = FRAGILE.on(u, v), lab = abs(x - 1.02) < 0.72 && abs(z - 0.38) < 0.27, name = TO.on((x - 0.42) / 0.042, (0.6 - z) / 0.042) || (z < 0.2 && z > 0.15 && abs(x - 0.8) < 0.38);
        const m = front && y < -Y + 0.01 ? (words ? M.stamp : lab ? (name ? M.ink : M.label) : abs(x) < 0.24 && z > Z - 0.42 && open < 0.1 ? M.tape : M.card) : M.card;
        add(max(outer, -inner), z > Z - 0.02 ? M.edge : m, front || (x > X - T - 0.02 && y < 0.2) ? 255 : 0);
        // tissue paper, all crumpled
        if (open > 0.05) add((max(abs(x) - X + T, abs(y) - Y + T, z - 0.95 - 0.2 * sin(x * 5.1 + y * 3) * cos(y * 6.3 - x * 2.2) - 0.09 * sin(x * 13 + y * 11) - 0.16 * hypot(x, y))) * 0.5, M.paper);
        const side = max(0, min(1, open * 1.5)), ends = max(0, min(1, open * 1.5 - 0.5));
        flap(x, y, z, 0, X - 0.02, Y - 0.01, side, 255, abs(y + 0.0) < 0.26 && open < 0.1 ? M.tape : M.card);
        flap(x, y, z, PI, X - 0.02, Y - 0.01, side, 0, abs(y) < 0.26 && open < 0.1 ? M.tape : M.card);
        if (open > 0.3) { flap(x, y, z + 0.08, PI / 2, Y - 0.1, 1.2, ends, 0); flap(x, y, z + 0.08, -PI / 2, Y - 0.1, 1.2, ends, 0); }
      }),
      group(3.0, -3.6, 0, 5.4, -0.4, 0.4, (x, y, z) => { add(limb(x, y, z, [3.3, -3.2, 0.17], [4.5, -1.5, 0.17], 0.17), M.knife); add(max(limb(x, y, z, [4.5, -1.5, 0.17], [4.95, -0.85, 0.15], 0.13, 0.02), abs(z - 0.17) - 0.03), M.blade); }),
    ];
  },
  frames: [{ name: 'shut', open: 0 }, { name: 'o1', open: 0.16 }, { name: 'o2', open: 0.34 }, { name: 'o3', open: 0.55 }, { name: 'o4', open: 0.8 }, { name: 'open', open: 1 }],
  uv: (M, m, x, y) => (m === M.table ? [floor((x + 30) / 3.1) * 53, ((x + 30) / 3.1) % 1 < 0.03 ? 255 : 0] : null),
};

// --- 5. the hall ----------------------------------------------------------------------------------------------------

const BIG_R = GLYPHS.R, hall = {
  view: { eye: [0, -34, 5.2], to: [0, 0, 8.4], wide: 40, w: 560, h: 320 }, grain: 0.4, gap: 0.6, far: 80, key: [-0.3, -0.7, 0.6],
  lights: {
    wash: { dir: [0.1, -0.86, 0.5], soft: 6, far: 16 },
    left: { at: [-13, -2, 17], reach: 17, gain: 1.6, soft: 12, start: 1.4 },
    right: { at: [13, -2, 17], reach: 17, gain: 1.6, soft: 12, start: 1.4 },
    screen: { at: [0, 2.0, 9.5], reach: 8, gain: 1.3, soft: 8, start: 0.6 },
  },
  colours: { wall: '#3a2a5a', floor: '#2a2140', truss: '#8d90a3', can: '#33313f', bulb: '#fff3cf', screen: null, frame: '#1c1826', posterA: '#e8437b', posterB: '#d92f6a', posterC: '#fff1e6', rod: '#c9cdd9', stage: '#4a3a6a', edge: '#ffc42b', speaker: '#26232f', cone: '#4a4658' },
  marks: { left: [-13, -2, 17], right: [13, -2, 17], a: [-6.5, -2, 17.4], b: [6.5, -2, 17.4] },
  build: (M) => [
    group(-60, 7.5, -4, 60, 12, 40, (x, y, z) => add(8 - y - (abs(((x + 60) % 4) - 2) < 0.08 ? 0.12 : 0), M.wall)),
    group(-60, -60, -6, 60, 8, 0.02, (x, y, z) => add(z, M.floor)),
    group(-16, 1.2, 0, 16, 8, 2.1, (x, y, z) => { add(box(x, y - 5, z - 1, 15, 3.4, 1, 0.1), z > 1.8 && y < 1.8 ? M.edge : M.stage); }),
    group(-8, 5, 2.6, 8, 7, 15, (x, y, z) => { add(box(x, y - 6.2, z - 9, 7.2, 0.3, 4.5, 0.1), M.frame); add(box(x, y - 5.95, z - 9, 6.8, 0.1, 4.1), M.screen); }),
    ...[-1, 1].map((s) => group(s * 13.4 - 3, 4, 2.4, s * 13.4 + 3, 7, 16, (x, y, z) => {
      const u = (x - s * 13.4) / 2.5, v = (z - 9.6) / 5, d = box(x - s * 13.4, y - 6, z - 9.6, 2.5, 0.1, 5), px = floor((u + 1) * 5), py = floor((1 - v) * 8) - 4, a = (Math.atan2(v * 2, u) / PI) * 8;
      add(d, BIG_R[py]?.[px - 2] === '#' ? M.posterC : (((a % 2) + 2) % 2) < 1 ? M.posterA : M.posterB);
      add(limb(x, y, z, [s * 13.4 - 2.7, 6, 14.7], [s * 13.4 + 2.7, 6, 14.7], 0.14), M.rod);
    })),
    // the lighting rig
    group(-22, -3.4, 16.6, 22, -0.6, 19.4, (x, y, z) => {
      const u = ((x + 40) % 2) - 1;
      for (const [b, c] of [[-3, 19], [-1, 19], [-2, 17.4]]) add(hypot(y - b, z - c) - 0.13, M.truss);
      add(min(limb(u, y, z, [-1, -3, 19], [1, -2, 17.4], 0.07), limb(u, y, z, [1, -1, 19], [-1, -2, 17.4], 0.07), limb(u, y, z, [-1, -3, 19], [1, -1, 19], 0.07)), M.truss);
    }),
    ...[-13, -6.5, 6.5, 13].map((cx) => group(cx - 1.2, -3.4, 14.4, cx + 1.2, -0.6, 17.6, (x, y, z) => {
      const ax = -cx * 0.035, l = len(ax, -0.32, -0.9), dx = ax / l, dy = -0.32 / l, dz = -0.9 / l, px = x - cx, py = y + 2, pz = z - 16.7, along = px * dx + py * dy + pz * dz, off = len(px - dx * along, py - dy * along, pz - dz * along);
      add(max(off - 0.62, abs(along - 0.6) - 0.8), along > 1.3 ? M.bulb : M.can);
      add(max(off - 0.75, abs(along - 1.15) - 0.12), M.truss);
    })),
    ...[-1, 1].map((s) => group(s * 19 - 2, 2, 0, s * 19 + 2, 7, 9, (x, y, z) => { const v = ((z - 0.4) % 2.8) - 1.4, r = hypot(x - s * 19, v); add(box(x - s * 19, y - 4.6, z - 4.4, 1.7, 1.5, 4.4, 0.12), r < 1.1 && z > 0.4 && z < 8.8 ? (r < 0.35 ? M.can : M.cone) : M.speaker); })),
  ],
  frames: [{ name: 'all' }],
  uv: (M, m, x, y, z) => (m === M.screen ? [((x + 6.8) / 13.6) * 255, ((13.1 - z) / 8.2) * 255] : null),
};

// --- 6. the one behind glass ---------------------------------------------------------------------------------------------

const ONE = print('1/1');
const grail = {
  view: { eye: [1.1, -15.5, 3.3], to: [0, 0, 0.95], wide: 11.5, w: 560, h: 360 }, grain: 0.12, gap: 0.2, far: 50, key: [-0.4, -0.5, 0.8],
  lights: {
    fill: { dir: [-0.4, -0.7, 0.55], soft: 7, far: 8 },
    spot: { at: [-0.4, -1.4, 11], reach: 26, gain: 1.25, soft: 30, start: 0.5, spot: { to: [0, 0, 0], inner: 0.985, outer: 0.955 } },
    back: { dir: [0.5, 0.75, 0.42], soft: 10, far: 9 },
  },
  colours: { floor: '#4a3a6a', velvet: '#6b1636', stone: '#d9d3e2', dark: '#2b2438', cushion: '#5b1a3a', brass: '#e0ab3f', ink: '#2b2034', glass: '#cfe0ff', rope: '#a01f45' },
  marks: { seat: [0, 0, 0.5], top: [0, 0, 1.4] },
  build: (M) => [
    group(-40, -30, -8, 40, 20, -4.98, (x, y, z) => add(z + 5, M.floor)),
    group(-40, 5, -6, 40, 9, 20, (x, y, z) => add((6.4 + 0.42 * sin(x * 2.1) + 0.16 * sin(x * 5.3 + 1) - y) * 0.72, M.velvet)),
    group(-2.2, -2.2, -5, 2.2, 2.2, 0.6, (x, y, z) => {
      add(box(x, y, z + 2.6, 1.42, 1.42, 2.4, 0.05), M.stone);
      add(box(x, y, z + 0.1, 1.72, 1.72, 0.12, 0.04), M.stone);
      add(box(x, y, z + 4.8, 1.8, 1.8, 0.2, 0.04), M.stone);
      add(box(x, y + 1.43, z + 1.5, 0.78, 0.05, 0.46, 0.03), ONE.on((x + 0.5) / 0.083 + 0.0, (-1.14 - z) / 0.083) ? M.ink : M.brass);
      add(smax(egg(x, y, z - 0.12, 1.02, 1.02, 0.42), 0.02 - z, 0.08), M.cushion);
    }),
    // glass: only its edges show
    group(-1.6, -1.6, 0, 1.6, 1.6, 3.4, (x, y, z) => {
      const a = abs(x) - 1.42, b = abs(y) - 1.42, c = abs(z - 1.66) - 1.64, e = 0.035, front = y < 0 ? 255 : 0;
      add(min(max(hypot(a, b) - e, c), max(hypot(a, z - 3.3) - e, b), max(hypot(b, z - 3.3) - e, a)), M.glass, front);
    }),
    ...[-1, 1].map((s) => group(s * 4.3 - 0.8, -3.4, -5, s * 4.3 + 0.8, -1.6, 0.2, (x, y, z) => {
      const u = x - s * 4.3, v = y + 2.5;
      add(min(post(u, v, z + 2.6, 0.13, 2.3), post(u, v, z + 4.9, 0.62, 0.1, 0.04)), M.brass);
      add(ball(u, v, z + 0.12, 0.26), M.brass);
    })),
    ...[[-4.3, 4.3], [-13, -4.3], [4.3, 13]].map(([a, b]) => group(a, -2.9, -3, b, -2.1, -0.3, (x, y, z) => { const t = (x - (a + b) / 2) / ((b - a) / 2); add((hypot(z + 0.55 + 1.75 * (1 - t * t), y + 2.5) - 0.14) * 0.6, M.rope, 255); })),
  ],
  frames: [{ name: 'all' }],
};

export const SETS = { bench, enter, esc, parcel, hall, grail };
for (const s of Object.values(SETS)) {
  s.mats = ['none', ...Object.keys(s.colours)];
  s.M = Object.fromEntries(s.mats.map((m, i) => [m, i]));
}
