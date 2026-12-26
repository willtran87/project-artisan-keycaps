// The case round a keyboard: how its sides run, what fills the gaps between its keys, and what
// is underneath, which at a meetup is often the best part. solidboard.js draws it. No DOM in here.
//
// In millimetres, as there: x to the right, y towards the back, z up, and keys start at z = 0.
// The underside is painted on a sheet, as somebody sees it who has turned the keyboard over
// sideways: the back edge is at the top, and left and right have changed places.

import { mix } from '../../render/color.js';
import { pixelsOf } from '../../ui/legend.js';

const { PI, abs, cos, hypot, max, min, round, sin, tan } = Math;

export const PER = 2;                                  // dots of the sheet to a millimetre

/**
 * What a case is like, unless it says otherwise.
 *
 * rim     how wide its border is: at the sides, at the back and at the front
 * lid     how far the border stands up past the foot of the keys
 * front   how high its front edge is, and `angle` how much it slopes, in degrees
 * corner  how round its corners are, and `edge` the bevel along the top
 * sides   its outline from the bottom up: [height, inset] or [height, front, back, side]. Heights under 0 count down from the top
 * curve   how far its underside is hollowed: [how far back, from 0 to 1; millimetres]
 * seam    where the two halves meet: how far up from the bottom, or under 0 how far down from the top, or a list of
 *         [how far back, how far up]. The lower half can have a colour of its own (`base`)
 * plates  pieces let into the walls: { on: 'back' | 'left' | 'right' | 'front', hex, finish, x0, x1, z0, z1, text }, in shares of that wall from the left and from its foot
 * weight  pieces let into the underside, and `marks` what is cut or printed on it
 * feet, screws, extras      see below
 */
const PLAIN = {
  rim: [4.2, 4.2, 7], lid: 1.4, front: 12.4, angle: 4.2, corner: 4, edge: 1.1, sides: [[0, 1.4], [2, 0]], curve: null, seam: 0,
  shell: '#3a3340', base: null, finish: 'matte', plate: '#17141c', port: 0.5, weight: [], marks: [], feet: null, screws: null, extras: [], plates: [],
};
const RUBBER = '#26232b', STEEL = '#8d929c';

/** Where a case has its feet and screws if nobody says: near the corners. */
const CORNERS = (dx, dy) => [[dx, dy], [1 - dx, dy], [dx, 1 - dy], [1 - dx, 1 - dy]];

export function caseLike(like = {}) {
  const c = { ...PLAIN, ...like };
  c.feet ??= CORNERS(0.06, 0.13).map(([x, y]) => ({ x, y, w: 10, h: 10, r: 5 }));
  c.screws ??= CORNERS(0.025, 0.06).map(([x, y]) => ({ x, y }));
  return c;
}

/** Its outside for a keyboard this many keys wide and high: where it ends, and how deep it goes at any distance from the front. */
export function sizeOf(c, layout, pitch) {
  const X = (layout.w * pitch) / 2, Y = (layout.h * pitch) / 2, x = X + c.rim[0], y0 = -Y - c.rim[2], y1 = Y + c.rim[1], slope = tan((c.angle * PI) / 180);
  const hollow = (t) => {
    if (!c.curve) return 0;
    const i = c.curve.findIndex(([at]) => at >= t);
    if (i <= 0) return c.curve.at(i)[1];
    const [a, p] = c.curve[i - 1], [b, q] = c.curve[i], k = (t - a) / (b - a || 1);
    return p + (q - p) * (c.smooth ? k * k * (3 - 2 * k) : k);
  };
  const line = (list, t) => { const i = list.findIndex(([at]) => at >= t); if (i <= 0) return list.at(i)[1]; const [a, p] = list[i - 1], [b, q] = list[i]; return p + ((q - p) * (t - a)) / (b - a || 1); };
  const desk = (y) => c.lid - c.front - slope * (y - y0), deep = (y) => desk(y) + hollow((y - y0) / (y1 - y0));   // the desk stays flat where the underside is hollow
  return { X, Y, x, y0, y1, deep, desk, seam: (y) => (Array.isArray(c.seam) ? deep(y) + line(c.seam, (y - y0) / (y1 - y0)) : c.seam < 0 ? c.lid + c.seam : deep(y) + c.seam) };
}

// --- the gaps between the keys --------------------------------------------------------------

const GRID = 16, LEAST = 3;                            // parts of a key, and how many of them a gap has to be to be worth filling

/** Where there are no keys, as rectangles in keys. The case comes up between them there. */
export function gapsOf(layout, extras = []) {
  const w = round(layout.w * GRID), h = round(layout.h * GRID), taken = new Uint8Array(w * h);
  const mark = (x, y, a, b) => { for (let j = max(0, round(y * GRID)); j < min(h, round((y + b) * GRID)); j++) taken.fill(1, j * w + max(0, round(x * GRID)), j * w + min(w, round((x + a) * GRID))); };
  for (const k of layout.keys) mark(k.x, k.y, k.w, 1);
  for (const e of extras) if (!e.over) mark(e.x, e.y, e.w, e.h);
  // Leave the slivers out, which are where there isn't room for a square of the least size.
  const free = (i, j) => { for (let q = 0; q < LEAST * LEAST; q++) if (taken[(j + (q % LEAST)) * w + i + Math.floor(q / LEAST)]) return false; return true; }, wide = new Uint8Array(w * h);
  for (let j = 0; j + LEAST <= h; j++) for (let i = 0; i + LEAST <= w; i++) if (free(i, j)) for (let q = 0; q < LEAST; q++) wide.fill(1, (j + q) * w + i, (j + q) * w + i + LEAST);
  taken.forEach((_, i) => { taken[i] = wide[i] ? 0 : 1; });
  const out = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    if (taken[j * w + i]) continue;
    let a = i, b = j + 1;
    while (a < w && !taken[j * w + a]) a++;
    const same = () => { for (let q = i; q < a; q++) if (taken[b * w + q]) return false; return true; };
    while (b < h && same()) b++;
    for (let q = j; q < b; q++) taken.fill(1, q * w + i, q * w + a);
    out.push({ x: i / GRID, y: j / GRID, w: (a - i) / GRID, h: (b - j) / GRID });
  }
  return out;
}

// --- shapes ------------------------------------------------------------------------------------

/** How far a point is outside a shape with these corners, blown up by `r`. One corner makes a circle and two a pill. */
function away(points, r, x, y) {
  let least = Infinity, inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, ay] = points[j], [bx, by] = points[i], ex = bx - ax, ey = by - ay, l = ex * ex + ey * ey, t = l ? max(0, min(1, ((x - ax) * ex + (y - ay) * ey) / l)) : 0;
    least = min(least, hypot(x - ax - ex * t, y - ay - ey * t));
    if (ay > y !== by > y && x < ax + (ex * (y - ay)) / ey) inside = !inside;
  }
  return (inside ? -least : least) - r;
}

/** The corners of a piece, in millimetres from the top left of the sheet, and how far to blow them up. */
function outline({ form = 'plain', x0, y0, x1, y1, corner = 2, points, lean = 0 }, W, H) {
  const [a, b, c, d] = [x0 * W, y0 * H, x1 * W, y1 * H], cx = (a + c) / 2, cy = (b + d) / 2, half = min(c - a, d - b) / 2, r = min(corner, half - 0.01);
  if (points) return [points.map(([x, y]) => [a + (c - a) * x, b + (d - b) * y]), corner];
  if (form === 'round') return [[[cx, cy]], half];
  if (form === 'pill') return [c - a > d - b ? [[a + half, cy], [c - half, cy]] : [[cx, b + half], [cx, d - half]], half];
  if (form === 'hexagon') return [Array.from({ length: 6 }, (_, i) => [cx + (half - r) * cos((i * PI) / 3), cy + (half - r) * sin((i * PI) / 3)]), r];
  if (form === 'scooped') { const q = lean || 9, out = []; for (const [px, py, from] of [[a, b, 0], [a, d, -90], [c, d, 180], [c, b, 90]]) { const arc = Array.from({ length: 6 }, (_, i) => { const t = ((from + i * 18) * PI) / 180; return [px + q * cos(t), py + q * sin(t)]; }); out.push(...arc); } return [out, 0.3]; }
  if (form === 'diamond') return [[[cx, b + r], [c - r, cy], [cx, d - r], [a + r, cy]], r];
  return [[[a + r + lean, b + r], [c - r - lean, b + r], [c - r, d - r], [a + r, d - r]], r];
}

/** Small pictures that get cut into weights. Ours, after what is on the real ones. */
const picture = (art) => { const rows = art.trim().split('\n').map((r) => r.trimEnd()), w = Math.max(...rows.map((r) => r.length)); return rows.map((r) => r.padEnd(w, '.')); };
export const PICTURES = {
  cat: picture(`
..#.........#..
.#.#.......#.#.
.#..#######..#.
.#...........#.
#.............#
#...#.....#...#
#...#.....#...#
#......#......#
#.....#.#.....#
.#...........#.
..###########..
`),
  unicorn: picture(`
.................#
................#.
...............#..
.......##.....#...
......#.##...##...
.....#..#####.#...
....#..#.......#..
...#..#..#......#.
..#..#...........#
..#.#.......#....#
.#..#......###..#.
.#.#.......#..##..
#..#......#.......
#.#.......#.......
#.#........#......
#..#........#.....
`),
  key: picture(`
....####....
...#....#...
...#.##.#...
...#.##.#...
...#....#...
....####....
...#....#...
...#.##.#...
...#....#...
....####....
...#....#...
...#.##.#...
...#....#...
....####....
.....##.....
.....##.....
..#..##..#..
..#..##..#..
..########..
..#..##..#..
..#..##..#..
.....##.....
`),
  chest: picture(`
..##########..
.#..#....#..#.
#...#....#...#
#...#....#...#
##############
#...#.##.#...#
#...#.##.#...#
#...#....#...#
#...#....#...#
##############
`),
  sabre: picture(`
.......................##
.....................##..
..................###....
#..............####......
##........#####..........
.#########...............
.##......................
##.#.....................
#........................
`),
  trail: picture(`
...................##.
.............##.......
.......##.............
.##...................
......................
`),
  cross: picture(`
##.....##
.##...##.
..##.##..
...###...
..##.##..
.##...##.
##.....##
`),
  dots: picture(`
......#####......
...###.....###...
..#...........#..
.#......#......#.
#...............#
.......#.#.......
.................
......#.#.#......
.................
.....#.#.#.#.....
.................
....#.#.#.#.#....
`),
  bulb: picture(`
.......#.......
...#...#...#...
....#.....#....
.#..........#..
.....#####.....
...#########...
..###########..
..###.#.#.###..
..###..#..###..
..###.#.#.###..
...##.#.#.##...
....#######....
.....#####.....
......###......
.....#####.....
......###......
.......#.......
`),
  label: picture(Array(19).fill('#'.repeat(33)).map((r, i) => (i % 4 === 2 && i < 17 ? `###${'.'.repeat(i % 8 === 2 ? 24 : 17)}`.padEnd(33, '#') : r)).join('\n')),
  archer: picture(`
.....##..............................................................####...
.....#.#...........................................................##....##.
......#.#..........................................................#..#...#.
.......#.#........................................................#...#....#
..##....#.#.......................................................#..###...#
.#..#...#..#......................................................#########.#
.#..#..#...#..#...................................................#..###...#
..##..#############################################################...#....#
.####.#....#..#...................................................#........#
#.##..#...#........................................................#......#.
#.##...#.#.........................................................##....##.
..##..#.#............................................................####...
.####.##....................................................................
#....#......................................................................
#....#......................................................................
`),
  knot: picture(`
....####....
..##....##..
.#..####..#.
.#.#....#.#.
#.#..##..#.#
#.#.#..#.#.#
#.#.#..#.#.#
#.#..##..#.#
.#.#....#.#.
.#..####..#.
..##....##..
....####....
`),
};

// --- the underside --------------------------------------------------------------------------------

/**
 * Paint it. `tone` makes the shades of a colour. The answer has, for every dot: which of `kinds`
 * it is, how much lighter or darker, and which way it leans, so that edges catch the light as it turns.
 *
 * A piece of the weight  { x0, y0, x1, y1, form, corner, hex, finish, raise, marks }, in shares of the underside
 * A mark                 { text, x, y, size, turn } or { art: 'lines' | 'rings' | 'grid' | 'waves' | 'rays', ... }, in shares of its piece
 * A foot                 { x, y, w, h, r }, where it is in shares and its size in millimetres. They stand out, so solidboard.js builds them
 */
export function undersideOf(c, { x, y0, y1 }, tone) {
  const W = 2 * x, H = y1 - y0, w = round(W * PER), h = round(H * PER), n = w * h;
  const high = new Float32Array(n), what = new Uint8Array(n), tint = new Float32Array(n), kinds = [], known = new Map();
  const kind = (hex, finish) => { const id = hex + finish; if (!known.has(id)) { known.set(id, kinds.length); kinds.push(finish === 'chroma' ? { slide: Array.from({ length: 9 }, (_, i) => tone(mix(hex, '#8a4fc4', i / 8))), tones: tone(hex), finish: 'mirror' } : { tones: tone(hex), finish }); } return known.get(id); };
  kind(c.base ?? c.shell, c.finish);
  const dark = kind('#141118', 'matte'), steel = kind(STEEL, 'brushed');

  /** Go over the dots within `grow` of a shape. */
  function over([points, r], grow, f) {
    const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]), i0 = max(0, round((min(...xs) - r - grow) * PER)), i1 = min(w, round((max(...xs) + r + grow) * PER)), j0 = max(0, round((min(...ys) - r - grow) * PER)), j1 = min(h, round((max(...ys) + r + grow) * PER));
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const d = away(points, r, (i + 0.5) / PER, (j + 0.5) / PER); if (d < grow) f(j * w + i, d, i, j); }
  }

  /** Cut something into a piece, or print it on. `box` is where the piece is, in millimetres, and `on` says which dots are its own. */
  function mark(m, [a, b, wide, tall], on) {
    const deep = m.deep ?? 0.35, shade = m.shade ?? -1.3, ink = m.ink ? kind(m.ink, m.finish ?? 'matte') : -1;
    const dot = (i, j, much = 1) => { if (i < 0 || j < 0 || i >= w || j >= h) return; const k = j * w + i; if (!on(k)) return; high[k] -= deep * much; tint[k] += shade * much; if (ink >= 0) what[k] = ink; };
    if (m.text) {
      const { dots: px, width: long } = pixelsOf(String(m.text).toUpperCase()), by = max(1, round((m.size ?? 0.5) * PER)), across = (m.turn ? 9 : long) * by, down = (m.turn ? long : 9) * by;
      const left = round((a + wide * (m.x ?? 0.5)) * PER - across / 2), top = round((b + tall * (m.y ?? 0.5)) * PER - down / 2);
      for (const [i, j] of px) for (let q = 0; q < by * by; q++) { const [u, v] = m.turn ? [j, long - 1 - i] : [i, j]; dot(left + u * by + (q % by), top + v * by + Math.floor(q / by)); }
      return;
    }
    if (PICTURES[m.art]) {
      const rows = PICTURES[m.art], by = max(1, round((m.size ?? 0.5) * PER)), left = round((a + wide * (m.x ?? 0.5)) * PER - (rows[0].length * by) / 2), top = round((b + tall * (m.y ?? 0.5)) * PER - (rows.length * by) / 2);
      rows.forEach((row, v) => [...row].forEach((c_, u) => { if (c_ === '#') for (let q = 0; q < by * by; q++) dot(left + u * by + (q % by), top + v * by + Math.floor(q / by)); }));
      return;
    }
    const gap = m.gap ?? 5, thick = m.thick ?? 1, cx = a + wide * (m.x ?? 0.5), cy = b + tall * (m.y ?? 0.5), reach = (m.reach ?? 1) * hypot(wide, tall) / 2;
    const lines = {
      lines: (u, v) => abs(((v - b) % gap) - gap / 2) * 2 < thick, bars: (u) => abs(((u - a) % gap) - gap / 2) * 2 < thick, slant: (u, v) => abs((((u + v) % gap) + gap) % gap - gap / 2) * 2 < thick,
      grid: (u, v) => abs(((v - b) % gap) - gap / 2) * 2 < thick || abs(((u - a) % gap) - gap / 2) * 2 < thick, rings: (u, v) => { const d = hypot(u - cx, v - cy); return d < reach && d % gap < thick; },
      waves: (u, v) => abs(((v + sin(u / (m.long ?? 9)) * gap * 0.45 + 1000 * gap) % gap) - gap / 2) * 2 < thick, rays: (u, v) => { const d = hypot(u - cx, v - cy), q = (Math.atan2(v - cy, u - cx) / (2 * PI) + 1) * (m.count ?? 24); return d < reach && d > gap && abs((q % 1) - 0.5) * d * ((2 * PI) / (m.count ?? 24)) * 2 < thick; },
      ring: (u, v) => abs(hypot(u - cx, v - cy) - gap) * 2 < thick, field: () => true,
    }[m.art];
    if (!lines) throw new Error(`There is no mark called ${m.art}`);
    // Between `from` and `to`, in shares of the piece, if it doesn't cover all of it.
    for (let j = max(0, round((b + tall * (m.from ?? 0)) * PER)); j < min(h, round((b + tall * (m.to ?? 1)) * PER)); j++) for (let i = max(0, round(a * PER)); i < min(w, round((a + wide) * PER)); i++) if (lines((i + 0.5) / PER, (j + 0.5) / PER)) dot(i, j);
  }

  c.marks.forEach((m) => mark(m, [0, 0, W, H], () => true));
  for (const piece of c.weight) {
    const shape = outline(piece, W, H), raise = piece.raise ?? 0.8, bevel = piece.bevel ?? 1, id = kind(piece.hex, piece.finish ?? 'brushed'), mine = new Uint8Array(n);
    over(shape, 0.8, (k, d) => {
      if (d >= 0) { what[k] = piece.cut ? what[k] : dark; high[k] = -0.5; tint[k] = 0; return; }        // the joint round it
      const up = min(1, -d / bevel);
      what[k] = id; high[k] = raise * up; tint[k] = 0;
      if (up === 1 || d < -0.5) mine[k] = 1;
    });
    for (const m of piece.marks ?? []) mark(m, [piece.x0 * W, piece.y0 * H, (piece.x1 - piece.x0) * W, (piece.y1 - piece.y0) * H], (k) => mine[k]);
  }
  for (const s of c.screws) {
    const r = s.r ?? 2.4, at = [[s.x * W, s.y * H]];
    over([at, r + 0.9], 0, (k, d, i, j) => {
      const u = (i + 0.5) / PER - at[0][0], v = (j + 0.5) / PER - at[0][1], far = hypot(u, v);
      tint[k] = 0;
      if (far > r) { what[k] = dark; high[k] = -1.4; return; }
      const socket = max(abs(u), abs(u) / 2 + abs(v) * 0.866) < r * 0.5;
      what[k] = socket ? dark : steel; high[k] = socket ? -1.6 : -0.7 - max(0, far - r + 0.7) * 0.6;
    });
  }

  const lean = new Int8Array(n * 2);
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k++) {
    const p = i && i < w - 1 ? (high[k + 1] - high[k - 1]) * PER / 2 : 0, q = j && j < h - 1 ? (high[k + w] - high[k - w]) * PER / 2 : 0;
    lean[k * 2] = round(max(-2, min(2, p)) * 60); lean[k * 2 + 1] = round(max(-2, min(2, q)) * 60);
  }
  return { w, h, what, tint, lean, kinds };
}
export const LEAN = 1 / 60;                            // what one step of `lean` is

/** A foot as a ring of points round it, on the sheet, in millimetres. */
export function footRing({ x, y, w, h, r = 1.5 }, W, H, bends = 4) {
  const cx = x * W, cy = y * H, q = min(r, w / 2, h / 2), out = [];
  for (const [sx, sy, from] of [[1, 1, 0], [-1, 1, PI / 2], [-1, -1, PI], [1, -1, 1.5 * PI]]) for (let i = 0; i < bends; i++) { const a = from + (i / (bends - 1)) * (PI / 2); out.push([cx + sx * (w / 2 - q) + q * cos(a), cy + sy * (h / 2 - q) + q * sin(a)]); }
  return out;
}
export { RUBBER };

/**
 * How light a finish is where it faces `n`, seen from `C` with the light from `L`, all in the keyboard's
 * own directions. `u` and `v` are where on it that is, so that a flat mirror is not one flat colour.
 */
export function glint(finish, n, { L, C, R, U }, u, v, t) {
  if (finish === 'matte') return t;
  const face = n[0] * C[0] + n[1] * C[1] + n[2] * C[2], r = [0, 1, 2].map((i) => 2 * face * n[i] - C[i]);
  const up = r[0] * U[0] + r[1] * U[1] + r[2] * U[2], across = r[0] * R[0] + r[1] * R[1];
  const sheen = (at, wide) => { const d = (at - (up * 1.4 + across * 0.8)) / wide; return 1 / (1 + d * d); };
  if (finish === 'mirror') {
    // A room: a light ceiling with a lamp in it, a dark line where the walls meet the floor, and the floor.
    const h = up + across * 0.35 + u * 0.0035 + v * 0.009, lamp = abs(h - 0.62) < 0.13 ? 2 : 0;
    return max(0.6, min(6, (h > 0.1 ? 3.7 + min(1.4, (h - 0.1) * 1.8) : h > 0.04 ? 1.5 : 3 + max(-0.8, (h - 0.04) * 1.1)) + lamp));
  }
  if (finish === 'satin') return min(6, t * 0.85 + 0.4 + 1.1 * sheen(u * 0.006 + v * 0.004, 0.8));
  return min(6, t * 0.8 + 0.6 + 2.1 * sheen(u * 0.011 + v * 0.004, 0.42));
}
