// A whole keyboard as a solid thing, seen from any side. No DOM in here.
//
// The flat keyboards in setart.js are painted from above. This one is built from the same
// facts, which are the measured heights, tilts and dishes in keysets.js, the places in
// boards.js and the legends in setlegend.js. Its case and what is under it are in casework.js. The camera, the light and the shades are those
// of gbuffer.js, so that artisans drawn by it can stand among the keys.
//
// In millimetres: x to the right, y towards the back, z up. Keys start at z = 0.

import { BUILDS, coloursOf } from '../gear/keysets/setart.js';
import { PROFILES, rowsOf } from '../gear/keysets/keysets.js';
import { legendDots, spotColour, spotRows } from '../gear/keysets/setlegend.js';
import { ramp } from './color.js';
import { hash } from './noise.js';
import { LEAN, PER, RUBBER, caseLike, footRing, gapsOf, glint, sizeOf, undersideOf } from '../gear/boards/casework.js';
import { pixelsOf } from '../ui/legend.js';

const { abs, ceil, cos, floor, hypot, max, min, round, sign, sin, tan, PI } = Math;

export const PITCH = 19.05, KEY = 32;                  // from key to key, in millimetres and in dots
export const ABOVE = PI / 2, BELOW = -PI / 2, LOWEST = 0.14;    // straight down on it, straight up at the underside, and nearly level
export const TRAVEL = 3.6;                              // how far a key goes down
export const CAP = { view: 1.5 * PITCH, one: (1.5 * PITCH) / 3.16, middle: 0.54 };   // how wide a picture of an artisan is, its unit, and how high up the middle of the picture is

const LIGHT = (() => { const v = [-0.52, 0.62, 0.6], l = hypot(...v); return v.map((c) => c / l); })();
const FLOOR = -2.2, FOOT_HIGH = 2.2;                    // how far down the plate under the keys is, and how far its feet stand out
const SHELL = 1000, WELL = 1001, PORT = 1002, SHADOW = 1003, LOWER = 1004, UNDER = 1005, FEET = 1006, EXTRA = 1100;    // what a pixel shows, when that isn't a key

/** The camera's three directions in the world: right, up and towards you. */
export function axes(yaw, elevation) {
  const ce = cos(elevation), se = sin(elevation), cy = cos(yaw), sy = sin(yaw);
  return { R: [cy, sy, 0], U: [-sy * se, cy * se, ce], C: [sy * ce, -cy * ce, se] };
}

/** The light stands still beside the camera, so it moves round whatever is being turned. This is where it is, seen from that, with the camera's directions, as `glint` wants them. */
export const lightFrom = ({ R, U, C }) => ({ L: [0, 1, 2].map((i) => R[i] * LIGHT[0] + U[i] * LIGHT[1] + C[i] * LIGHT[2]), C, R, U });

/** Points round a rectangle, anticlockwise from the front left. `bends` is how many there are to a corner. */
function ring(x0, x1, y0, y1, r, bends, extra = []) {
  const out = [], turn = (cx, cy, from) => { for (let i = 0; i < bends; i++) { const a = from + ((i / (bends - 1)) * PI) / 2; out.push([cx + r * cos(a), cy + r * sin(a)]); } };
  turn(x0 + r, y0 + r, PI); for (const f of extra) out.push([x0 + r + (x1 - x0 - 2 * r) * f, y0]);
  turn(x1 - r, y0 + r, -PI / 2); for (const f of extra) out.push([x1, y0 + r + (y1 - y0 - 2 * r) * f]);
  turn(x1 - r, y1 - r, 0); for (const f of extra) out.push([x1 - r - (x1 - x0 - 2 * r) * f, y1]);
  turn(x0 + r, y1 - r, PI / 2); for (const f of extra) out.push([x0, y1 - r - (y1 - y0 - 2 * r) * f]);
  return out;
}

/** Quarter steps between the seven shades of a colour, so that a dish can be shaded gently. */
const tables = new Map();
export function shades(hex, clear = false) {
  const id = hex + clear;
  if (!tables.has(id)) {
    const r = ramp(hex, clear), t = new Uint8Array(25 * 3);
    for (let q = 0; q < 25; q++) for (let c = 0; c < 3; c++) { const a = r[q >> 2][c], b = r[min(6, (q >> 2) + 1)][c]; t[q * 3 + c] = round(a + ((b - a) * (q % 4)) / 4); }
    tables.set(id, t);
  }
  return tables.get(id);
}
const bytes = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Collects flat faces: four corners each, and which way it faces. */
class Faces {
  at = []; of = []; way = [];
  add(a, b, c, d, id) {
    const u = [0, 1, 2].map((i) => c[i] - a[i]), v = [0, 1, 2].map((i) => d[i] - b[i]);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = hypot(...n) || 1;
    this.at.push(...a, ...b, ...c, ...d);
    this.way.push(...n.map((q) => q / l));
    this.of.push(id);
  }
  done() { return { at: new Float32Array(this.at), way: new Float32Array(this.way), of: new Int16Array(this.of), count: this.of.length }; }
}

/** The walls and the top of one key. A top is a fan of thin faces round its middle. */
function shapeKey(k, id, p, walls, tops) {
  const { cx, cy, hw, hd, tw, mid, half } = k, r = p.round ? 2.6 : 1.4, extra = [0.25, 0.5, 0.75], steps = p.bulge > 1 ? 4 : 1;
  const foot = ring(-hw, hw, -hd, hd, 1, 3, extra), rim = ring(-tw, tw, mid - half, mid + half, r, 3, extra), n = rim.length;
  // How far the top is below its rim. A bowl is deepest in the middle, and a scoop all along it. A space bar has neither.
  const sunk = (x, y) => { if (k.bar) return 0; const u = x / tw, v = (y - mid) / half; return p.dish * (p.round ? max(0, 1 - (u * u + v * v) / 2) : 1 - u * u); };
  const lid = (x, y) => k.high - k.lean * (y - mid) - sunk(x, y);
  const high = rim.map(([x, y]) => lid(x, y));
  const at = (i, s) => { const f = s / steps, a = foot[i], b = rim[i], q = f ** p.bulge; return [cx + a[0] + (b[0] - a[0]) * q, cy + a[1] + (b[1] - a[1]) * q, high[i] * f]; };
  for (let i = 0; i < n; i++) for (let s = 0; s < steps; s++) walls.add(at(i, s), at((i + 1) % n, s), at((i + 1) % n, s + 1), at(i, s + 1), id);
  const O = [cx, cy + mid, lid(0, mid)];
  for (let i = 0; i < n; i += 2) tops.add(O, at(i, steps), at((i + 1) % n, steps), at((i + 2) % n, steps), id);
}

/**
 * Build one.
 *
 * layout  from boards.js             set     from keysets.js
 * worn    the slots that hold artisans, whose stock keys are left off
 * shell   the colour of the case     well    of the plate under the keys     shine  1 for a new set, less with use
 * works   what else there is to know about its case, as in casework.js
 */
export function solidBoard(layout, set, { worn = [], shell = '#3a3340', well = '#17141c', shine = 1, works } = {}) {
  const p = PROFILES[set.profile], b = BUILDS[set.profile], rows = rowsOf(set), under = 6 - round(layout.h), taken = new Set(worn), walls = new Faces(), tops = new Faces(), rest = new Faces();
  const keys = layout.keys.map((k, id) => {
    const cx = (k.x + k.w / 2 - layout.w / 2) * PITCH, cy = (layout.h / 2 - k.y - 0.5) * PITCH, [high, tilt] = rows[min(5, floor(k.y + 0.01) + max(0, under))];
    const side = p.round ? (p.base - p.top) / 2 : (p.base - 11.85) / 2, hw = (k.w * PITCH - (PITCH - p.base)) / 2;
    const key = { cx, cy, hw, hd: p.base / 2, tw: hw - side, mid: p.back, half: p.top / 2, high, lean: tan((tilt * PI) / 180), bar: !k.legend && k.w > 1.75, worn: k.slot !== undefined && taken.has(k.slot), slot: k.slot };
    if (key.worn) return key;
    const [face, ink] = coloursOf(set, k.kind, k.legend, k.w, k.right), from = set.parts?.[k.kind] ?? set, plastic = from.material, worse = 1 - (set.shines?.[k.kind] ?? shine);
    key.tones = shades(face, plastic === 'pc');
    // How narrow the glare on it is (2 for none), whether it is rough, and whether light comes through.
    Object.assign(key, { gloss: plastic === 'pbt' ? 2 : plastic === 'ceramic' ? 0.99 : plastic === 'metal' ? 0.98 : 0.998 - worse * 0.05, grain: plastic === 'pbt', pc: plastic === 'pc' });
    // Its legend is a sheet of dots stretched over the top, from the part of the flat key that is its top.
    const wide = round(k.w * KEY), sheet = { i: b.side * 2, j: b.back * 2, w: wide - b.side * 4, h: KEY - (b.back + b.front) * 2 }, on = new Uint8Array(sheet.w * sheet.h);
    const dot = (i, j) => { i -= sheet.i; j -= sheet.j; if (i >= 0 && j >= 0 && i < sheet.w && j < sheet.h) on[j * sheet.w + i] = 1; };
    if (k.legend && from.legends !== 'blank') {
      if (from.dots) for (const [i, j, a] of spotRows(wide, KEY, sheet.j + sheet.h / 2)) for (let q = 0; q < a; q++) dot(i + q, j);
      else for (const [i, j] of legendDots(k.legend, { wide, per: KEY, x: sheet.i, mid: sheet.j + sheet.h / 2, print: from.print ?? from.profile, real: k.w })) dot(i, j);
    }
    Object.assign(key, { sheet, on: on.includes(1) ? on : null, ink: bytes(from.dots && k.legend ? spotColour(k.legend, ink) : ink) });
    shapeKey(key, id, p, walls, tops);
    return key;
  });

  const like = caseLike({ shell, ...works }), size = sizeOf(like, layout, PITCH), extras = buildCase(like, size, layout, rest);
  let under_ = null;
  return { keys, p, set, shine, extras, walls: walls.done(), tops: tops.done(), rest: rest.done(), shell: shades(like.shell), lower: shades(like.base ?? like.shell), finish: like.finish, well: shades(well), rubber: shades(RUBBER),
    /** Painted when somebody first looks at it. */ get under() { return (under_ ??= { ...undersideOf(like, size, shades), ...size, tilt: (y) => size.deep(y + 0.5) - size.deep(y - 0.5) }); }, box: corners(size, max(...rows.map(([v]) => v), ...extras.map((e) => e.top ?? 0)) + (taken.size ? 5 : 0)) };
}

/** The far points of a keyboard, for working out how much room it takes. */
const corners = ({ x, y0, y1, deep }, high) => [-x, x].flatMap((a) => [y0, y1].flatMap((b) => [[a, b, deep(b) - FOOT_HIGH], [a, b, high]]));

/**
 * The case: its outside from the bottom up, a rim, a well for the keys with the gaps between them filled, a
 * socket at the back, the underside and its feet, and whatever else is on it. Answers with that last part.
 */
function buildCase(c, { X, Y, x, y0, y1, deep, desk, seam }, layout, rest) {
  // Where the underside or the seam bends, there have to be points for it to bend at.
  const bent = [...(c.curve ?? []), ...(Array.isArray(c.seam) ? c.seam : [])].map(([t]) => (t * (y1 - y0) - c.corner) / (y1 - y0 - 2 * c.corner)), even = c.smooth || Array.isArray(c.seam) ? [0.08, 0.16, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.84, 0.92] : [];
  const bend = 5, extra = [...new Set([...bent, ...even].flatMap((f) => [f, 1 - f]).filter((f) => f > 0.01 && f < 0.99).map((f) => round(f * 1e4) / 1e4))].sort((a, b) => a - b), levels = [...c.sides.map(([up, f, k = f, s = f]) => ({ z: (y) => (up < 0 || Object.is(up, -0) ? c.lid + up : deep(y) + up), f, k, s })), { z: () => c.lid - c.edge, f: 0, k: 0, s: 0 }, { z: () => c.lid, f: c.edge, k: c.edge, s: c.edge }];
  const band = (l) => ring(-x + l.s, x - l.s, y0 + l.f, y1 - l.k, max(0.6, c.corner - min(l.f, l.k, l.s)), bend, extra).map(([a, b]) => [a, b, l.z(b)]);
  const bands = levels.map(band), inner = ring(-X, X, -Y, Y, 1, bend, extra), n = inner.length;
  // Where the two halves of the case meet, there is a line all the way round.
  const ids = bands.map(() => SHELL);
  if (c.seam) {
    const at = max(1, levels.findIndex((l) => l.z(0) > seam(0) + 0.6)), under = bands[at - 1], over = bands[at], cut = (more) => under.map(([a, b, z], i) => { const [p, q, r] = over[i], t = max(0, min(1, (seam(b) + more - z) / (r - z || 1))); return [a + (p - a) * t, b + (q - b) * t, z + (r - z) * t]; });
    bands.splice(at, 0, cut(0), cut(0.6));
    ids.fill(LOWER, 0, at).splice(at, 0, WELL, SHELL);
  }
  bands.push(inner.map(([a, b]) => [a, b, c.lid]), inner.map(([a, b]) => [a, b, FLOOR]));
  for (let s = 0; s < bands.length - 1; s++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; rest.add(bands[s][i], bands[s][j], bands[s + 1][j], bands[s + 1][i], s === bands.length - 2 ? WELL : ids[s] ?? SHELL); }
  rest.add([-X, -Y, FLOOR], [X, -Y, FLOOR], [X, Y, FLOOR], [-X, Y, FLOOR], WELL);

  const box = (a0, a1, b0, b1, z0, z1, id, under = 0) => {     // `under` is how far its sides stay below its top, for ones that lie against each other
    const at = [[a0, b0], [a1, b0], [a1, b1], [a0, b1]];
    rest.add(...at.map(([a, b]) => [a, b, z1]), id);
    at.forEach(([a, b], i) => { const [p, q] = at[(i + 1) % 4]; rest.add([a, b, z0], [p, q, z0], [p, q, z1 - under], [a, b, z1 - under], id); });
  };
  if (c.filled !== false) for (const g of gapsOf(layout, c.extras)) box(g.x * PITCH - X, (g.x + g.w) * PITCH - X, Y - (g.y + g.h) * PITCH, Y - g.y * PITCH, FLOOR, c.lid, SHELL, 0.05);

  const px = x * (2 * c.port - 1) * 0.94, back = y1 + 0.05, pz = deep(y1) * 0.5;
  rest.add([px + 5, back, pz - 1.8], [px - 5, back, pz - 1.8], [px - 5, back, pz + 1.8], [px + 5, back, pz + 1.8], PORT);

  // Pieces let into the walls stand a hair in front of them, between the bevel and the foot.
  const sheets = c.plates.map((p, i) => {
    const flat = levels.find((l, j) => j && !l.f && !l.k && !l.s) ?? levels[0], on = p.on ?? 'back', out = 0.12 + (p.raise ?? 0), long = on === 'back' || on === 'front', from = p.x0 ?? 0.1, to = p.x1 ?? 0.9, id = EXTRA + c.extras.length + i;
    const spot = (u) => (on === 'back' ? [x - 2 * x * u, y1 + out] : on === 'front' ? [-x + 2 * x * u, y0 - out] : on === 'left' ? [-x - out, y1 - (y1 - y0) * u] : [x + out, y0 + (y1 - y0) * u]);
    const cut = c.corner / (long ? 2 * x : y1 - y0), [a, b] = [spot(max(cut, from)), spot(min(1 - cut, to))], z = ([, y], share) => { const low = max(deep(y), flat.z(y)), high = c.lid - c.edge; return low + (high - low) * share; }, z0 = p.z0 ?? 0, z1 = p.z1 ?? 1;
    rest.add([...a, z(a, z0)], [...b, z(b, z0)], [...b, z(b, z1)], [...a, z(a, z1)], id);
    const wide = Math.hypot(b[0] - a[0], b[1] - a[1]), tall = (z(a, z1) - z(a, z0) + z(b, z1) - z(b, z0)) / 2, w = round(wide * 2), h = max(1, round(tall * 2)), dots = new Uint8Array(w * h), words = pixelsOf(String(p.text ?? '').toUpperCase()), by = max(1, min(p.most ?? 2, floor((h - 4) / 9)));
    if (p.text && h > 10) for (const [i_, j_] of words.dots) for (let q = 0; q < by * by; q++) { const u = round((w - words.width * by) * (p.at ?? 0.5)) + i_ * by + (q % by), v = round((h - 9 * by) / 2) + j_ * by + floor(q / by); if (u >= 0 && v >= 0 && u < w && v < h) dots[v * w + u] = 1; }
    return { tones: shades(p.hex ?? c.shell), finish: p.finish ?? 'brushed', wall: { a, b, wide, z0, z1, z }, ink: bytes(p.ink ?? '#2a2630'), w, h, on: p.text ? dots : null, way: on === 'back' ? [0, 1, 0] : on === 'front' ? [0, -1, 0] : on === 'left' ? [-1, 0, 0] : [1, 0, 0] };
  });

  // The underside goes from side to side in strips, between the points of the case's bottom edge.
  const foot = bands[0], edge = new Map();
  for (const [a, b] of [...foot].sort((p, q) => p[1] - q[1])) { const last = [...edge.keys()].at(-1), y = b - last < 0.02 ? last : b; edge.set(y, max(edge.get(y) ?? 0, abs(a))); }
  const ys = [...edge.keys()];
  for (let i = 1; i < ys.length; i++) { const [p, q] = [ys[i - 1], ys[i]], [a, b] = [edge.get(p), edge.get(q)]; rest.add([-a, p, deep(p)], [-b, q, deep(q)], [b, q, deep(q)], [a, p, deep(p)], UNDER); }
  const base = ring(-x + 1.4, x - 1.4, y0 + 1.4, y1 - 1.4, 3.2, bend), m = base.length, gone = base.map(([a, b]) => [a * 1.012 + 2, b * 1.02 - 2.5, desk(b) - 3]);
  for (let i = 0; i < m / 2 - 1; i++) rest.add(gone[i], gone[i + 1], gone[m - 2 - i], gone[m - 1 - i], SHADOW);

  for (const f of c.feet) {
    const round_ = footRing(f, 2 * x, y1 - y0).map(([i, j]) => [x - i, y1 - j]), k = round_.length, O = [0, 1].map((q) => round_.reduce((s, r) => s + r[q], 0) / k), out = (y) => deep(y) - (f.high ?? FOOT_HIGH);
    for (let i = 0; i < k; i++) {
      const [a, b] = round_[i], [p, q] = round_[(i + 1) % k];
      rest.add([p, q, deep(q) + 0.5], [a, b, deep(b) + 0.5], [a, b, out(b)], [p, q, out(q)], FEET);
      rest.add([p, q, out(q)], [a, b, out(b)], [...O, out(O[1])], [...O, out(O[1])], FEET);
    }
  }

  return [...c.extras.map((e, i) => {
    const a0 = e.x * PITCH - X, a1 = a0 + e.w * PITCH, b1 = Y - e.y * PITCH, b0 = b1 - e.h * PITCH, cx = (a0 + a1) / 2, cy = (b0 + b1) / 2, knob = e.kind === 'knob', top = e.high ?? (knob ? 12 : c.lid + 0.4), low = e.over ? c.lid - 0.2 : FLOOR, id = EXTRA + i, inset = e.inset ?? (knob ? 1.4 : 0.35);
    if (knob) {
      const r = min(a1 - a0, b1 - b0) / 2 - inset, k = 20, at = (q, s, z) => [cx + s * cos((q / k) * 2 * PI), cy + s * sin((q / k) * 2 * PI), z];
      for (let q = 0; q < k; q++) { rest.add(at(q, r, low), at(q + 1, r, low), at(q + 1, r, top - 0.8), at(q, r, top - 0.8), id); rest.add(at(q, r, top - 0.8), at(q + 1, r, top - 0.8), at(q + 1, r - 0.8, top), at(q, r - 0.8, top), id); rest.add(at(q, r - 0.8, top), at(q + 1, r - 0.8, top), [cx, cy, top], [cx, cy, top], id); }
    } else box(a0 + inset, a1 - inset, b0 + inset, b1 - inset, low, top, id);
    // What it says on it is a sheet of dots, two to a millimetre.
    const w = round((a1 - a0) * 2), h = round((b1 - b0) * 2), on = new Uint8Array(w * h), { dots, width: long } = pixelsOf(String(e.text ?? '').toUpperCase()), by = max(1, min(floor((w - 4) / long), floor((h - 2) / 9), e.most ?? 2));
    for (const [i, j] of dots) for (let q = 0; q < by * by; q++) { const u = round((w - long * by) / 2) + i * by + (q % by), v = round((h - 9 * by) / 2) + j * by + floor(q / by); if (u >= 0 && v >= 0 && u < w && v < h) on[v * w + u] = 1; }
    return { tones: shades(e.hex ?? (knob ? '#b9bec7' : '#1a1720')), finish: e.finish ?? (e.kind === 'screen' ? 'matte' : 'brushed'), glow: e.kind === 'screen', knob, ink: bytes(e.ink ?? (e.kind === 'screen' ? '#bfe9ff' : '#2a2630')), top, a0, b1, w, h, on: dots.length ? on : null, cx, cy };
  }), ...sheets];
}

/** How much room it takes seen from here, in millimetres from the middle of its plate: left and right, up and down. */
function reach({ box }, yaw, elevation) {
  const { R, U } = axes(yaw, elevation), xs = [], ys = [];
  for (const [x, y, z] of box) { xs.push(R[0] * x + R[1] * y); ys.push(U[0] * x + U[1] * y + U[2] * z); }
  return { x: max(...xs.map(abs)), up: max(...ys), down: -min(...ys) };
}

/**
 * How big it is and where it goes, in a picture `w` by `h` dots, so that all of it shows. It
 * shrinks a little when it would not fit, and rises when its near side would touch the bottom.
 * `foot` is from the bottom of the picture to the middle of the keys when it lies flat.
 */
export function frameOf(solid, { yaw, elevation }, { w, h, foot }) {
  const r = reach(solid, yaw, elevation), scale = min(KEY / PITCH, (w / 2 - 2) / r.x, (h - 6) / (r.up + r.down));
  return { yaw, elevation, scale, x: w / 2, y: max(3 + r.up * scale, min(h - foot, h - 3 - r.down * scale)) };
}

/** Where a key's artisan goes in the picture: the middle of it, and how far away that is. */
export function seat(k, { yaw, elevation, scale, x, y }) {
  const { R, U, C } = axes(yaw, elevation), z = CAP.middle * CAP.one;
  return { x: x + (R[0] * k.cx + R[1] * k.cy) * scale, y: y - (U[0] * k.cx + U[1] * k.cy + U[2] * z) * scale, depth: C[0] * k.cx + C[1] * k.cy + C[2] * z };
}

/**
 * Draw it. `view` is { yaw, elevation, scale, x, y }: dots to the millimetre, and where the
 * middle of the plate goes. `down` is a key being pressed. The answer has the picture, and
 * for every pixel how near it is and which key it shows, or -1.
 */
export function drawSolid(board, w, h, view, down = -1) {
  const { yaw, elevation, scale, x: ox, y: oy } = view, { R, U, C } = axes(yaw, elevation), { keys, p, set } = board, n = w * h;
  const depth = new Float32Array(n).fill(-1e9), who = new Int16Array(n).fill(-1), lit = new Float32Array(n), top = new Uint8Array(n), rgba = new Uint8ClampedArray(n * 4);
  // The light stands still beside the camera, so it moves round the keyboard. Here it is seen from the keyboard, and halfway from it to the camera.
  const [gx, gy, gz] = [0, 1, 2].map((i) => R[i] * LIGHT[0] + U[i] * LIGHT[1] + C[i] * LIGHT[2]), far = hypot(gx + C[0], gy + C[1], gz + C[2]), hx = (gx + C[0]) / far, hy = (gy + C[1]) / far, hz = (gz + C[2]) / far;

  // Whoever turns it over holds it so that light falls on the underside.
  const lamp = 0.6 * max(0, min(1, 0.25 - elevation * 1.6));

  const px = new Float32Array(4), py = new Float32Array(4), pd = new Float32Array(4);
  const tri = (a, b, c, id, light, lid) => {
    const ax = px[a], ay = py[a], bx = px[b] - ax, by = py[b] - ay, qx = px[c] - ax, qy = py[c] - ay, area = bx * qy - by * qx;
    if (abs(area) < 1e-6) return;
    const x0 = max(0, ceil(min(ax, px[b], px[c]) - 0.5)), x1 = min(w - 1, floor(max(ax, px[b], px[c]) - 0.5)), y0 = max(0, ceil(min(ay, py[b], py[c]) - 0.5)), y1 = min(h - 1, floor(max(ay, py[b], py[c]) - 0.5));
    if (x0 > x1 || y0 > y1) return;
    const vx = qy / area, vy = -qx / area, ux = -by / area, uy = bx / area, db = pd[b] - pd[a], dc = pd[c] - pd[a], dx = vx * db + ux * dc;
    for (let j = y0; j <= y1; j++) {
      let sx = x0 + 0.5 - ax, sy = j + 0.5 - ay, v = sx * vx + sy * vy, u = sx * ux + sy * uy, d = pd[a] + v * db + u * dc;
      for (let i = x0, k = j * w + x0; i <= x1; i++, k++, v += vx, u += ux, d += dx) {
        if (v < -1e-4 || u < -1e-4 || u + v > 1.0001 || d <= depth[k]) continue;
        depth[k] = d; who[k] = id; lit[k] = light; top[k] = lid;
      }
    }
  };
  const put = ({ at, way, of, count }, lid, from = 0) => {
    for (let f = 0; f < count; f++) {
      const a = way[f * 3], b = way[f * 3 + 1], c = way[f * 3 + 2];
      if (a * C[0] + b * C[1] + c * C[2] <= 0) continue;
      const id = of[f], sink = id === down ? TRAVEL : 0;
      for (let q = 0; q < 4; q++) { const m = f * 12 + q * 3, x = at[m], y = at[m + 1], z = at[m + 2] - sink; px[q] = ox + (R[0] * x + R[1] * y) * scale; py[q] = oy - (U[0] * x + U[1] * y + U[2] * z) * scale; pd[q] = C[0] * x + C[1] * y + C[2] * z; }
      const light = lid ? 0 : (a * gx + b * gy + c * gz) * (1 - lamp) + (a * C[0] + b * C[1] + c * C[2]) * lamp * 0.8;
      tri(0, 1, 2, id, light, lid); tri(0, 2, 3, id, light, lid);
    }
  };
  put(board.rest, 0); put(board.walls, 0); put(board.tops, 1);

  // What the light does to a dish, and where on the key each pixel is.
  const from = { L: [gx, gy, gz], C, R, U }, UP = [0, 0, 1], ASIDE = [-0.4, -0.75, 0.52], N = [0, 0, 0], { extras } = board, under = who.includes(UNDER) ? board.under : null;
  const { round: bowl, dish } = p, [r0, r1] = R, [u0, u1, u2] = U, [c0, c1, c2] = C, tip = c2 > 0.05 ? 1 / c2 : 20;
  // How far one step right or down in the picture goes along the top of a key.
  const ax = r0 / scale, ay = r1 / scale, bx = (c0 * u2 * tip - u0) / scale, by = (c1 * u2 * tip - u1) / scale;
  for (let y = 0, q = 0; y < h; y++) for (let x = 0; x < w; x++, q++) {
    const id = who[q];
    if (id === -1) continue;
    const o = q * 4;
    if (id === SHADOW) { rgba[o + 3] = 64; who[q] = -1; depth[q] = -1e9; continue; }
    let t = 1.4 + 4.3 * max(0, lit[q]), tones, cover = 0, ink;
    if (id >= SHELL) {
      const a = (x + 0.5 - ox) / scale, b = (oy - y - 0.5) / scale, d = depth[q], lx = r0 * a + u0 * b + c0 * d, ly = r1 * a + u1 * b + c1 * d;
      if (id >= EXTRA) {
        const e = extras[id - EXTRA], lz = u2 * b + c2 * d, flat = lz > e.top - 0.1;
        tones = e.tones;
        if (e.wall) {
          const { wall: q_ } = e, along = Math.hypot(lx - q_.a[0], ly - q_.a[1]) / q_.wide, low = q_.z([lx, ly], q_.z0), i = floor(along * e.w), j = floor((q_.z([lx, ly], q_.z1) - lz) / (q_.z([lx, ly], q_.z1) - low) * e.h);
          t = glint(e.finish, e.way, from, lx, lz * 4, t);
          if (e.on && i >= 0 && j >= 0 && i < e.w && j < e.h && e.on[j * e.w + i]) { cover = 3; ink = e.ink; }
        } else t = glint(e.finish, flat ? UP : ASIDE, from, lx, ly, t);
        if (flat && e.on) { const i = floor((lx - e.a0) * 2), j = floor((e.b1 - ly) * 2); if (i >= 0 && j >= 0 && i < e.w && j < e.h && e.on[j * e.w + i]) { cover = 4; ink = e.ink; } }
        else if (e.knob && !flat && lz < e.top - 0.9) t += floor((Math.atan2(ly - e.cy, lx - e.cx) / PI) * 22) & 1 ? -0.5 : 0.25;    // its grip
      } else if (id === UNDER) {
        const i = floor((under.x - lx) * PER), j = floor((under.y1 - ly) * PER), m = max(0, min(under.h - 1, j)) * under.w + max(0, min(under.w - 1, i)), kind = under.kinds[under.what[m]];
        const fx = under.lean[m * 2] * LEAN, fy = under.tilt(ly) + under.lean[m * 2 + 1] * LEAN, l = 1 / Math.sqrt(fx * fx + fy * fy + 1);
        N[0] = fx * l; N[1] = fy * l; N[2] = -l;
        tones = kind.slide ? kind.slide[max(0, min(8, floor(9 * (1 - abs(lx) / under.x) + (hash(i >> 1, j >> 1, 9, 4) - 0.5) * 0.9 + N[1] * 6)))] : kind.tones;
        t = 1.4 + 4.3 * max(0, (N[0] * gx + N[1] * gy - l * gz) * (1 - lamp) + (N[0] * c0 + N[1] * c1 - l * c2) * lamp * 0.8) + under.tint[m];
        t = glint(kind.finish, N, from, lx, ly, t) + (kind.finish === 'mirror' ? under.tint[m] * 1.2 : kind.finish === 'brushed' ? (hash(j, floor(i / 24), 3, 7) - 0.5) * 0.7 : 0);
      } else { tones = id === SHELL ? board.shell : id === LOWER ? board.lower : id === FEET ? board.rubber : board.well; if (id === PORT) t = 0; else if (id === WELL) t = min(t, 4); }
    }
    else {
      const k = keys[id], { gloss, grain, pc } = k, a = (x + 0.5 - ox) / scale, b = (oy - y - 0.5) / scale, d = depth[q], lx = r0 * a + u0 * b + c0 * d - k.cx, ly = r1 * a + u1 * b + c1 * d - k.cy - k.mid;
      tones = k.tones;
      ink = k.ink;
      if (top[q]) {
        const v = ly / k.half;
        let sx = 0, sy = -k.lean;
        if (k.bar) sy -= v * 0.3;                      // a space bar is rounded over instead
        else if (bowl) { const flat = max(0, k.tw - k.half), u = (sign(lx) * max(0, abs(lx) - flat)) / k.half; sx = (2 * dish * u) / k.half; sy += (2 * dish * v) / k.half; }
        else sx = (2.4 * dish * (lx / k.tw)) / min(k.tw, 7);
        const l = 1 / Math.sqrt(sx * sx + sy * sy + 1);
        t = 1.4 + 4.3 * max(0, (gz - sx * gx - sy * gy) * l);
        // The rim catches the light on the far side and on the left, and falls away on the right.
        if ((y > 0 && (who[q - w] !== id || !top[q - w])) || (x > 0 && (who[q - 1] !== id || !top[q - 1]))) t += 0.8;
        else if (x < w - 1 && (who[q + 1] !== id || !top[q + 1])) t -= 0.5;
        else if (gloss < 1 && (hz - sx * hx - sy * hy) * l > gloss) t = max(t + 0.75, 5);
        const { sheet, on } = k, sw = sheet.w, sh = sheet.h, px = sw / (2 * k.tw), py = sh / (2 * k.half), i = (lx + k.tw) * px, j = (k.half - ly) * py;
        if (grain) { const g = hash(floor(i / 2) + id * 40, floor(j / 2), 5, 3); if (g > 0.9) t += g > 0.95 ? -0.4 : 0.4; }
        // Four looks at the print for every pixel, so that thin strokes last when they are far from square on.
        if (on) for (let q4 = 0; q4 < 4; q4++) {
          const e = q4 & 1 ? 0.25 : -0.25, f = q4 & 2 ? 0.25 : -0.25, m = floor(i + (e * ax + f * bx) * px), g = floor(j - (e * ay + f * by) * py);
          if (m >= 0 && g >= 0 && m < sw && g < sh) cover += on[g * sw + m];
        }
      } else {
        const lz = u2 * b + c2 * d + (id === down ? TRAVEL : 0), low = max(0, 1 - lz / (k.high * 0.7));
        t += pc ? 1.6 * low : -1.1 * low;               // darker between the keys, unless the light below shows through
      }
    }
    const s = max(0, min(24, round(t * 4))) * 3, m = cover === 0 ? 0 : cover >= 3 ? 1 : cover === 2 ? 0.8 : 0.45;
    rgba[o] = tones[s]; rgba[o + 1] = tones[s + 1]; rgba[o + 2] = tones[s + 2]; rgba[o + 3] = 255;
    if (m) { rgba[o] += (ink[0] - rgba[o]) * m; rgba[o + 1] += (ink[1] - rgba[o + 1]) * m; rgba[o + 2] += (ink[2] - rgba[o + 2]) * m; }
    if (id >= SHELL) who[q] = -1;
  }
  return { w, h, rgba, depth, who };
}

/**
 * Put an artisan into a picture, behind whatever is nearer. `art` is its own picture:
 * { size, rgba, depth, hit }. If it was drawn at half size, each of its dots covers four.
 */
export function addCap(pic, art, id, at, wide) {
  const by = max(1, round(wide / art.size)), size = art.size * by, x0 = round(at.x - size / 2), y0 = round(at.y - size / 2);
  for (let j = 0; j < size; j++) {
    const y = y0 + j;
    if (y < 0 || y >= pic.h) continue;
    for (let i = 0; i < size; i++) {
      const x = x0 + i, q = floor(j / by) * art.size + floor(i / by);
      if (x < 0 || x >= pic.w || art.hit[q] !== 1) continue;
      const k = y * pic.w + x, d = at.depth + art.depth[q] * CAP.one;
      if (d <= pic.depth[k]) continue;
      pic.depth[k] = d; pic.who[k] = id;
      for (let c = 0; c < 4; c++) pic.rgba[k * 4 + c] = art.rgba[q * 4 + c];
    }
  }
}

/** Draw a line round one key: white, `thick` dots wide, with a dark edge outside it so that it shows on light keycaps too. */
export function outline({ w, h, rgba, who }, id, thick = 1) {
  const near = (k) => [k - 1, k + 1, k - w, k + w], inside = (k) => { const x = k % w; return x > 0 && x < w - 1 && k >= w && k < w * (h - 1); }, seen = new Set();
  let edge = [];
  for (let y = 1, k = w + 1; y < h - 1; y++, k += 2) for (let x = 1; x < w - 1; x++, k++) {
    if (who[k] !== id && (who[k - 1] === id || who[k + 1] === id || who[k - w] === id || who[k + w] === id)) { edge.push(k); seen.add(k); }
  }
  for (let n = 0; n <= thick; n++) {
    const [r, g, b] = n < thick ? [255, 255, 255] : [43, 32, 52], next = [];
    for (const k of edge) {
      rgba.set([r, g, b, 255], k * 4);
      for (const j of near(k)) if (inside(j) && who[j] !== id && !seen.has(j)) { seen.add(j); next.push(j); }
    }
    edge = next;
  }
}
