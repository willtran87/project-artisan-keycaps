// Our own: a koi jumping up a waterfall by night, and two more waiting for their turn.
import { Pic, bands, hash, noise, shades, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A koi leaping up a waterfall between dark rocks at night, while two others wait their turn in the pool.';

const navy = '#081f40', ink = '#04122a', pale = '#dfe1e5', sky = '#a9c2d7', white = '#f6f7f8', mid = '#69819c', dusk = '#374e6a', warm = shades('#d98a6a'), rock = ['#06182f', '#0d2645', '#1a3556', '#2b4766', '#42607f', '#69819c'];
const { abs, hypot, sin, floor, round, max, min } = Math;

/** A body along a line from head to tail. `wide` is a list of half widths, `paint(t, s, u, v)` the colour: t along, s from the back (-1) to the belly (1). */
function body(l, line, wide, paint, side = 1) {
  const pts = smooth(line, false, 12), far = [0];
  pts.slice(1).forEach((p, i) => far.push(far[i] + hypot(p[0] - pts[i][0], p[1] - pts[i][1])));
  const long = far.at(-1), half = (t) => { const k = max(0, min(0.9999, t)) * (wide.length - 1), i = floor(k); return wide[i] + (wide[i + 1] - wide[i]) * (k - i); };
  const turn = (i) => { const a = pts[max(0, i - 1)], b = pts[min(pts.length - 1, i + 1)], d = hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
  if (paint) for (let y = 0; y < l.h; y++) for (let x = 0; x < l.w; x++) {
    let best = 1e9, i = 0; pts.forEach((p, k) => { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < best) { best = d; i = k; } });
    const [a, b] = turn(i), v = ((y - pts[i][1]) * a - (x - pts[i][0]) * b) * side, u = far[i] + (x - pts[i][0]) * a + (y - pts[i][1]) * b, t = u / long, n = half(t); if (abs(v) <= n && hypot(x - pts[i][0], y - pts[i][1]) <= max(n, 3)) l.dot(x, y, paint(t, v / n, u, v));
  }
  return (t, v) => { const i = max(0, min(pts.length - 1, round(t * (pts.length - 1)))), [a, b] = turn(i), more = (t - i / (pts.length - 1)) * long; return [pts[i][0] + a * more - b * v * side, pts[i][1] + b * more + a * v * side]; };
}

/** Rock in flat faces: every dot belongs to the nearest of some scattered points. */
const stone = (seed, sx = 21, sy = 27) => (x, y) => {
  let a = 1e9, b = 1e9, who = [0, 0], from = [0, 0];
  for (let j = floor(y / sy) - 1; j <= floor(y / sy) + 1; j++) for (let i = floor(x / sx) - 1; i <= floor(x / sx) + 1; i++) { const u = (i + hash(i, j, seed, 1)) * sx, v = (j + hash(i, j, seed, 2)) * sy, d = hypot(x - u, (y - v) * 0.7); if (d < a) { b = a; a = d; who = [i, j]; from = [u, v]; } else if (d < b) b = d; }
  const lit = (x - from[0]) + (y - from[1]) * 0.45, k = 1 + floor(hash(who[0], who[1], seed, 3) * 2.2); return b - a < 0.9 ? rock[1] : lit < -6 ? rock[k + 2] : lit > 5 ? rock[k] : rock[k + 1];
};


const WIDE = [0.34, 0.6, 0.74, 0.84, 0.92, 0.98, 1, 0.99, 0.96, 0.9, 0.82, 0.73, 0.63, 0.53, 0.44, 0.38, 0.36];
/** A koi from the side. `line` goes from its nose to where the tail begins, `n` is half its height. Below `foot` it is under water. */
function koi(p, line, n, side, foot = 200, tint = [dusk, mid, pale]) {
  const l = p.layer(), at = body(l, line, [], null, side), fin = [sky, pale, mid];
  const spread = (points, rays, c = fin[0]) => { l.blob(points, c); for (const [a, b] of rays) l.line([a, b], fin[2]); };
  // Tail, back fin and belly fins first, the body over them.
  spread([at(0.96, -n * 0.3), at(1.14, -n * 1.1), at(1.36, -n * 1.3), at(1.24, -n * 0.1), at(1.32, n * 1.2), at(1.12, n * 0.9), at(0.96, n * 0.3)], [-0.8, -0.35, 0.3, 0.75].map((k) => [at(1.02, n * k * 0.4), at(1.24, n * k * 1.2)]));
  spread([at(0.3, -n * 0.8), at(0.38, -n * 1.75), at(0.5, -n * 1.6), at(0.68, -n * 1.05), at(0.66, -n * 0.5)], [0.4, 0.47, 0.54, 0.61].map((t) => [at(t, -n * 0.8), at(t + 0.03, -n * 1.35)]));
  spread([at(0.52, n * 0.7), at(0.6, n * 1.6), at(0.68, n * 1.5), at(0.64, n * 0.5)], [[at(0.58, n * 0.8), at(0.62, n * 1.4)]]);
  spread([at(0.78, n * 0.4), at(0.84, n * 1.2), at(0.91, n * 1.1), at(0.88, n * 0.3)], []);
  l.outline(ink);
  body(l, line, WIDE.map((k) => k * n + 1), () => ink, side);
  body(l, line, WIDE.map((k) => k * n), (t, s, u, v) => {
    if (t < 0.2) return s > 0.45 ? warm[4] : t > 0.18 ? tint[1] : s < -0.5 ? pale : white;
    if (s > 0.62) return s > 0.85 ? warm[3] : warm[5];
    const i = floor((v + 60) / 5), a = (u + (i & 1 ? 3.5 : 0)) % 7, b = (v + 60) % 5, edge = abs(hypot(a, b - 2.5) - 3) < 0.6;
    return s > 0.2 ? (edge ? sky : pale) : edge ? tint[2] : s < -0.55 ? tint[0] : tint[1];
  }, side);
  const [ex, ey] = at(0.1, -n * 0.12); l.oval(ex, ey, 1.4, 1.4, white).rect(round(ex), round(ey), 2, 2, ink);
  l.line([at(0.0, n * 0.12), at(0.06, n * 0.3)], ink).curve([at(0.02, n * 0.3), at(0.03, n * 0.75), at(-0.03, n * 0.95)], ink);
  spread([at(0.22, n * 0.45), at(0.34, n * 1.0), at(0.45, n * 1.5), at(0.42, n * 0.85), at(0.3, n * 0.35)], [[at(0.27, n * 0.55), at(0.4, n * 1.15)]], pale);
  p.put(l, 0, 0, { only: (x, y) => y < foot + (x % 7 > 3 ? 1 : 0) });
}

export default (w, h) => {
  const p = new Pic(w, h, bands([navy, '#0c2749', '#143155', '#1f3f63'], (x, y) => y / 90, { soft: 0.6 }));
  stars(p, 70, [mid, white, dusk], 5, (x, y) => y < 60);
  // The moon, low cloud across it, and hills far off.
  p.oval(52, 26, 13, 13, pale).oval(48, 22, 2, 2, sky).oval(57, 30, 3, 2, sky).oval(50, 33, 2, 1, sky);
  for (const [x, y, n] of [[34, 30, 24], [44, 34, 40], [6, 45, 34], [92, 14, 30], [100, 17, 16]]) p.rect(x, y, n, 2, dusk).rect(x + 4, y + 2, n - 10, 1, dusk);
  for (let x = 0; x < w; x++) { const y = round(62 - 10 * sin(x / 31 + 1) - 4 * sin(x / 11)); for (let j = y; j < 92; j++) p.dot(x, j, j - y > 14 ? '#1f3f63' : '#234368'); }

  // The fall: streams side by side, broken where they pass a ledge.
  const fall = (x0, x1, y0, y1, seed) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const near = min(x - x0, x1 - 1 - x), t = noise(x / 2.6, y / 22 - (x % 5) * 0.03, seed, 1) + (near < 2 ? -0.25 : 0) + (y1 - y < 14 ? 0.12 : 0); p.dot(x, y, t < 0.27 ? dusk : t < 0.44 ? mid : t < 0.62 ? sky : t < 0.8 ? pale : white); } };
  fall(158, 214, 0, 92, 3);
  fall(44, 56, 60, 92, 8);

  // Dark rock on both sides of it.
  part(p, (l) => l.poly([[212, -2], [262, -2], [262, 118], [208, 118], [212, 92], [205, 84], [213, 66], [208, 44], [216, 24]], stone(4)), ink);
  part(p, (l) => l.poly([[132, -2], [160, -2], [157, 14], [162, 26], [156, 44], [162, 60], [158, 78], [166, 94], [140, 96], [138, 82], [146, 66], [141, 50], [148, 36], [140, 20]], stone(9)), ink);
  part(p, (l) => l.poly([[-2, 48], [14, 46], [30, 54], [44, 60], [46, 74], [43, 96], [-2, 96]], stone(6)), ink);
  part(p, (l) => l.poly([[55, 60], [64, 63], [70, 74], [80, 80], [84, 94], [54, 94]], stone(7)), ink);

  // The pool: foam under the fall, ripples going out from it, and what the moon leaves on it.
  p.rect(0, 90, w, h, bands([dusk, '#28466a', '#1a3659', '#102a4c'], (x, y) => (y - 90) / 26, { soft: 0.6 }));
  const foam = (x0, x1, y, seed) => { for (let k = 0; k < (x1 - x0) / 5; k++) { const x = x0 + k * 5 + hash(k, 1, seed, 1) * 3, r = 3 + hash(k, 2, seed, 1) * 3.5; p.oval(x, y + 1, r + 1, r * 0.8, sky); } for (let k = 0; k < (x1 - x0) / 5; k++) { const x = x0 + k * 5 + hash(k, 1, seed, 1) * 3, r = 3 + hash(k, 2, seed, 1) * 3.5; p.oval(x - 0.5, y - 0.5, r, r * 0.65, white); } };
  foam(156, 218, 92, 1); foam(42, 58, 92, 2);
  for (const [x, y, n, c] of [[140, 96, 20, sky], [150, 99, 46, pale], [208, 98, 28, sky], [168, 103, 60, mid], [128, 104, 26, mid], [226, 107, 30, mid], [186, 110, 44, dusk], [140, 111, 22, dusk], [2, 97, 14, mid], [38, 98, 18, mid], [44, 95, 14, pale], [48, 101, 12, pale], [42, 105, 16, sky], [52, 109, 9, sky], [240, 96, 20, mid]]) p.rect(x, y, n, 1, c);
  koi(p, [[160, 30], [142, 30], [122, 40], [106, 58], [96, 78]], 13, -1, 98);
  // Where it came out of the water.
  const spray = [[[84, 102], [74, 95], [67, 84]], [[88, 102], [83, 94], [80, 87]], [[104, 102], [112, 92], [115, 78]], [[108, 102], [120, 95], [127, 86]]];
  part(p, (l) => { l.oval(97, 101, 34, 4, pale); for (const line of spray) l.curve(line, pale, [13, 7, 1]); l.each((c, x, y) => (y > 102 || (y > 97 && x > 108) ? sky : c)); for (const line of spray) l.curve(line.map(([x, y]) => [x - 1, y]), white, [5, 3, 1]); }, ink);
  p.rect(52, 104, 90, 1, sky).rect(62, 107, 72, 1, pale).rect(74, 110, 40, 1, mid);
  for (const [x, y] of [[72, 78], [82, 82], [66, 86], [113, 72], [118, 82], [124, 88], [86, 74]]) p.rect(x, y, 2, 2, white);
  // The two who are next. They are not so sure.
  koi(p, [[222, 82], [232, 88], [243, 97], [252, 112]], 11, 1, 102, ['#2b4766', dusk, sky]);
  koi(p, [[33, 88], [24, 92], [14, 100], [5, 114]], 9, -1, 105, [sky, pale, white]);
  p.rect(222, 103, 38, 1, pale).rect(230, 105, 24, 1, sky).rect(0, 106, 32, 1, pale).rect(4, 108, 20, 1, sky);
  return p;
};
