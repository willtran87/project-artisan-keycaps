// Metal keycaps: milled from aluminium, brass, copper or steel, mostly for one keycap set, with a picture cut into the
// top and filled with enamel. They share one body, measured from makers' pictures of it, and differ in what is on top.
//
//   metal((u, v) => { sunk(disc(u, v, 0.3), 1); }, { … })     a 1u cap with a round enamel field, in the second material
//
// u runs from left to right and v from front to back over the top, both 0 in the middle, in the units of sdf.js:
// the top of a 1u cap goes from u = -0.64 to 0.64 and from v = -0.79 to 0.79. Nothing else of the cap is drawn there.

import { begin, add, carve, paint, dist, clamp, smax, disc, line, poly, rect, TOP } from '../../render/sdf.js';
import { along, wide } from '../wide/wide.js';

const { abs, max, min, hypot, atan2, cos, sin, PI } = Math;

/**
 * The body. `h` is half the width at the foot, `wx` and `wy` half the width and depth of the top and `cy` how far that sits back;
 * `high` is the height, `tilt` how much higher the front edge is than the back one, `dish` how deep the scoop, which runs from
 * front to back, or is a round bowl if `bowl` is set; `edge` rounds the edge of the top and `corner` the corners. `belly` over 1 lets the sides bulge.
 */
const BODY = { wx: 0.64, wy: 0.79, cy: 0.05, high: 1.08, tilt: 0.03, dish: 0.055, bowl: false, edge: 0.05, corner: 0.11, belly: 1 };
/** Bodies of other profiles, to give as `own`: { ...SA, … }. */
export const SA = { wx: 0.66, wy: 0.66, cy: 0.02, high: 1.36, tilt: 0, dish: 0.07, bowl: true, edge: 0.07, corner: 0.2, belly: 1.7 };
export const KAT = { wx: 0.69, wy: 0.71, cy: 0.03, high: 1.16, tilt: 0.03, dish: 0.06, bowl: true, edge: 0.09, corner: 0.2, belly: 1.8 };
export const DSA = { wx: 0.69, wy: 0.69, cy: 0, high: 0.98, tilt: 0, dish: 0.06, bowl: true, edge: 0.07, corner: 0.18, belly: 1.7 };
let R = 0;                                               // how far above the top's surface the point is
export const key = (x, y, z, h, o) => {
  const t = clamp(z / o.high), w = o.belly === 1 ? t : t ** o.belly, X = along(x, h), hx = 1 + (o.wx - 1) * w, hy = 1 + (o.wy - 1) * w, r = 0.05 + (o.corner - 0.05) * t, v = y - o.cy * w;
  const qx = abs(X) - hx + r, qy = abs(v) - hy + r, side = (hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r) * (o.belly === 1 ? 0.94 : 0.85);
  const s = min(1, o.bowl ? hypot(x / (h - 1 + o.wx), v / o.wy) : abs(x) / (h - 1 + o.wx));
  R = z - (o.high - o.tilt * v - o.dish * (1 - s * s));
  return smax(smax(side, R * 0.99, o.edge), -z, 0.03);
};

/** How far the point is above the surface of the top: below 0 inside the metal. */
export const above = () => R;

/** Cut the outline `d` into the top and fill it with material `m`. The filling stays `deep` below the edge. */
export const sunk = (d, m, deep = 0.035) => { carve(max(d, -R - deep), 0.012, m); };
/** Lift the outline `d` off the top by `high`. */
export const raised = (d, m, high = 0.05, k = 0.02) => { add(smax(d, max(R - high, -R - 0.1), k), m); };
/** Print or etch the outline `d` without any depth. */
export const flat = (d, m) => { paint(max(d, -R - 0.03), m); };

/** The shape of a metal cap: what `draw(u, v, x, y, z)` puts on the top of the body. `sides(x, y, z)` is for a cap that has anything on its sides. */
export const metal = (draw, own = {}) => {
  const o = { ...BODY, ...own }, { h = 1, sides } = own, low = o.high - o.dish - o.tilt - 0.16;
  return (x, y, z) => {
    const d = key(x, y, z, h, o);
    begin();
    if (d > 0.35) return d * 0.98 - 0.06;                // far off, only the way there matters
    add(d, 0);
    if (z > low) draw(x, y - o.cy, x, y, z);
    if (sides) sides(x, y, z);
    return dist();
  };
};
/** The same on a wide key: put this in `scene` for found(). `draw` is also told how far the middle of the top is from its ends. */
export const longMetal = (draw, own = {}) => (h) => metal((u, v, x, y, z) => draw(u, v, h - 1 + (own.wx ?? BODY.wx), x, y, z), { ...own, h });

// --- drawing on the top ------------------------------------------------------------------------------

/** A piece of a circle round (a, b), from one angle to another, in degrees: 0 is right, 90 is back, and it goes on anticlockwise. */
export const arc = (u, v, a, b, radius, from, to, r) => {
  const x = u - a, y = v - b, half = ((to - from) * PI) / 360, mid = ((to + from) * PI) / 360;
  let w = atan2(y, x) - mid;
  w -= 2 * PI * Math.round(w / (2 * PI));
  if (abs(w) <= half) return abs(hypot(x, y) - radius) - r;
  const e = mid + (w < 0 ? -half : half);
  return hypot(x - radius * cos(e), y - radius * sin(e)) - r;
};
/** A line through points given as [u, v, u, v, …], `r` to either side. `round` closes it. */
export const path = (u, v, p, r, round = false) => {
  let d = 1e9;
  for (let i = 0; i < p.length - 2; i += 2) d = min(d, line(u, v, p[i], p[i + 1], p[i + 2], p[i + 3], 0));
  if (round) d = min(d, line(u, v, p[p.length - 2], p[p.length - 1], p[0], p[1], 0));
  return d - r;
};
/** An outline [u, v, …] with its corners rounded by r. The points are where the corners would be. */
export const soft = (u, v, p, r) => poly(u, v, p) - r;
/** Only the edge of a shape, `r` to either side of its outline. */
export const edge = (d, r) => abs(d) - r;
/** Without another shape. */
export const less = (d, e) => max(d, -e);
/** The point as it is on something turned by `a` degrees round (cu, cv): [u, v]. */
export const spun = (u, v, a, cu = 0, cv = 0) => { const c = cos((a * PI) / 180), s = sin((a * PI) / 180), x = u - cu, y = v - cv; return [x * c + y * s, y * c - x * s]; };
/** A regular shape or a star round (0, 0): n corners at `out`, and if there is an `inn` one between every two. The first corner points back. */
export const star = (n, out, inn) => Array.from({ length: inn ? 2 * n : n }, (_, i) => { const a = (2 * PI * i) / (inn ? 2 * n : n), r = inn && i % 2 ? inn : out; return [r * sin(a), r * cos(a)]; }).flat();

// Letters as lines, on a grid 4 wide and 6 high. A pair of numbers is a point, and a gap starts a new line.
const GLYPHS = Object.fromEntries(`A 00 26 40|12 32;B 00 06 26 35 34 23 03|23 32 31 20 00;C 45 36 16 05 01 10 30 41;D 00 06 26 44 42 20 00;E 40 00 06 46|03 33;F 00 06 46|03 33;G 45 36 16 05 01 10 30 41 43 23
H 00 06|40 46|03 43;I 20 26;J 46 41 30 10 01;K 00 06|46 02|13 40;L 06 00 40;M 00 06 22 46 40;N 00 06 40 46;O 10 01 05 16 36 45 41 30 10;P 00 06 36 45 44 33 03;Q 10 01 05 16 36 45 41 30 10|22 40;R 00 06 36 45 44 33 03|23 40
S 45 36 16 05 04 13 33 42 41 30 10 01;T 20 26|06 46;U 06 01 10 30 41 46;V 06 20 46;W 06 10 24 30 46;X 00 46|06 40;Y 06 23 46|23 20;Z 06 46 00 40
0 10 01 05 16 36 45 41 30 10|11 35;1 05 26 20|10 30;2 05 16 36 45 44 00 40;3 05 16 36 45 44 33 13|33 42 41 30 10 01;4 30 36 02 42;5 46 06 03 33 42 41 30 10 01;6 35 26 16 05 01 10 30 41 42 33 03;7 06 46 10;8 13 04 05 16 36 45 44 33 13 02 01 10 30 41 42 33;9 43 13 04 05 16 36 45 41 30 10
! 26 22|20 20;? 05 16 36 45 44 23 22|20 20;+ 03 43|21 25;- 03 43;. 20 20;: 21 21|24 24;/ 00 46;# 10 16|30 36|02 42|04 44;_ 00 40`.split(/[;\n]/).map((g) => [g[0], g.slice(2).split('|').map((l) => l.split(' ').flatMap((p) => [+p[0], +p[1]]))]));
/** A word in plain capitals round (cu, cv): `tall` is how high the letters are, `r` half the thickness of a stroke, `wide` how wide a letter is for its height. */
export const word = (u, v, text, { cu = 0, cv = 0, tall = 0.3, r = 0.03, wide: fat = 0.62, gap = 0.3 } = {}) => {
  const s = tall / 6, w = tall * fat, step = w + tall * gap, n = text.length, x0 = cu - (step * n - tall * gap) / 2, y = (v - cv) / s + 3;
  if (abs(v - cv) > tall || abs(u - cu) > (step * n) / 2 + tall) return max(abs(v - cv) - tall / 2, abs(u - cu) - (step * n) / 2) - r;
  let d = 1e9;
  for (let i = 0; i < n; i++) {
    const X = u - x0 - i * step;
    if (X < -tall || X > w + tall) continue;
    for (const p of GLYPHS[text[i]] ?? []) for (let k = 0; k < p.length - 2 || k === 0; k += 2) d = min(d, line(X, y * s, (p[k] * w) / 4, p[k + 1] * s, (p[Math.min(k + 2, p.length - 2)] * w) / 4 + 1e-6, p[Math.min(k + 3, p.length - 1)] * s, 0));
  }
  return d - r;
};

// --- what they are made of ---------------------------------------------------------------------------

/** Anodised aluminium of any color, which is bead-blasted first and shines softly. */
export const anod = (c) => ({ c, metal: true, satin: true });
/** Polished metal of any color, or with a PVD coat: it shines like a mirror. */
export const shiny = (c) => ({ c, metal: true });
/** Two or more colors that run into each other on shiny metal, as on a PVD coat of many colors. */
export const oil = (...c) => ({ c, mix: 'marble', scale: 0.55, metal: true });
/** Cerakote, e-coat, powder coat or bead-blasted: a dull coat. */
export const coat = (c) => ({ c, matte: true });
/** Enamel that shines in the dark. */
export const glows = (c, glow = c) => ({ c, glow });
export const GOLD = shiny('#d8a53e'), BRASS = shiny('#c9a24e'), COPPER = shiny('#c0704a'), ROSE = shiny('#d99a86'), STEEL = shiny('#a9adb3'), RAW = anod('#bcc0c4'), GUN = shiny('#5b5e66'), JET = shiny('#26262b');

export { disc, line, poly, rect, wide, TOP };
