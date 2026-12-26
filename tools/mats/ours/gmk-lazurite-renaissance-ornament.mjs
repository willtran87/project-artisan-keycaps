// Our own: one ornament from edge to edge, white on ultramarine. Only the snails are not the same on both sides.
import { Pic, bands, shades, smooth } from '../kit.mjs';
import { part, round_ } from '../bits.mjs';

export const shows = 'Two white peacocks at a fountain among curling leaves, all in mirror image except for a snail.';

const ink = '#111a58', deep = '#18236f', ground = '#24399c', lit = '#2d46b2', mid = '#5b6fcb', pale = '#a9b5e3', white = '#eef0f7', gold = shades('#dcb45a');
const { cos, sin, PI } = Math;

/** A curl: from `R` out to a small ring in the middle, starting at the angle `a` and turning by `turn`. */
const curl = (cx, cy, R, a, turn, r1 = 6) => Array.from({ length: 40 }, (_, i) => { const t = i / 39, r = R + (r1 - R) * t ** 0.9; return [cx + r * cos(a + turn * t), cy + r * sin(a + turn * t)]; });
/** A leaf with lobes, `n` long, that leaves (x, y) in the direction `a` and bends by `bend`. */
function acanthus(p, x, y, a, n, bend = 0.8, lobes = 4) {
  const spine = Array.from({ length: 9 }, (_, i) => i / 8).reduce((s, t) => { const [u, v] = s.at(-1), d = a + bend * t; return [...s, [u + cos(d) * n / 9, v + sin(d) * n / 9]]; }, [[x, y]]);
  part(p, (l) => {
    for (let i = 0; i < lobes; i++) { const t = 0.12 + (i / lobes) * 0.72, [u, v] = spine[Math.round(t * 9)], d = a + bend * t, long = n * 0.34 * (1.15 - t); for (const s of [-1, 1]) { const e = d + s * 0.95; l.poly([[u - cos(d) * 1.6, v - sin(d) * 1.6], [u + cos(e) * long * 0.8 - cos(d) * 0.8, v + sin(e) * long * 0.8 - sin(d) * 0.8], [u + cos(e - s * 0.35) * long * 1.1, v + sin(e - s * 0.35) * long * 1.1], [u + cos(d) * 2.4, v + sin(d) * 2.4]], s * Math.sign(bend) > 0 ? pale : white); } }
    l.line(spine, white, [n / 6, n / 7, 1]);
    l.line(spine.slice(1, -2), mid);
  }, ink);
}
const stem = (p, pts, wide) => { const l = part(p, (k) => k.line(pts, white, wide), ink); l.each((c, x, y) => (c === white && l.get(x, y + 1) === ink ? pale : c)); p.put(l); };
const rosette = (p, x, y, r, n = 8) => { part(p, (l) => { for (const [a, b] of round_(x, y, r * 0.68, n, PI / n)) l.oval(a, b, r * 0.36, r * 0.36, white); l.oval(x, y, r * 0.55, r * 0.55, white); }, ink); for (const [a, b] of round_(x, y, r * 0.78, n, 0)) p.line([[x + (a - x) * 0.5, y + (b - y) * 0.5], [a, b]], mid); part(p, (l) => l.oval(x, y, r * 0.28, r * 0.28, gold[4]).dot(x - 1, y - 1, gold[6]), ink); };

function half(w, h) {
  const p = new Pic(w, h);
  // The lowest stem runs along the foot of the picture.
  stem(p, smooth([[118, 104], [92, 104], [66, 101], [44, 104], [22, 100], [9, 90], [7, 80], [12, 76], [16, 80], [13, 84]]), [4, 3, 3, 2, 2]);
  for (const [x, y, a, n, b] of [[60, 102, -2.5, 13, 0.7], [46, 103, 2.9, 12, 0.5], [30, 101, -2.2, 12, 0.7], [18, 98, 2.4, 9, 0.5]]) acanthus(p, x, y, a, n, b, 3);

  // The small curl by the fountain, and the great one it feeds.
  const A = curl(88, 82, 20, PI / 2, 2 * PI * 1.35, 7), B = curl(36, 60, 27, 1.5 * PI, -2 * PI * 1.35, 9);
  const sprout = (C, i, n, bend, side) => { const [x, y] = C[i], [u, v] = C[i + 1], d = Math.atan2(v - y, u - x); acanthus(p, x + cos(d + side * 1.57) * 2, y + sin(d + side * 1.57) * 2, d + side * 0.75, n, -side * bend, 4); };
  for (const [i, n] of [[1, 15], [7, 15]]) sprout(A, i, n, 1, -1);
  for (const [i, n] of [[4, 20], [9, 20], [14, 21], [19, 19]]) sprout(B, i, n, 1, 1);
  stem(p, [...smooth([[126, 100], [112, 104], [98, 103]]), ...A], [5, 5, 4, 3, 2]);
  stem(p, [...smooth([[68, 88], [67, 74], [66, 58], [60, 42], [48, 34]]), ...B], [3, 4, 5, 4, 3, 2]);
  acanthus(p, 67, 82, -2.4, 15, -0.9, 4); acanthus(p, 67, 64, -0.5, 17, -0.9, 4);
  rosette(p, 88, 82, 9); rosette(p, 36, 60, 12, 10);

  // The peacock: a train of long feathers first, and then the bird.
  const eyes = [[45, 21], [47, 12], [55, 25], [58, 15], [64, 30], [66, 19], [71, 12], [74, 25]];
  part(p, (l) => { l.blob([[99, 44], [90, 52], [78, 46], [66, 36], [48, 28], [42, 18], [46, 9], [62, 10], [76, 10], [84, 22], [92, 34]], mid); }, ink);
  for (const [x, y] of eyes) p.curve([[94, 44], [(94 + x) / 2 + 2, (44 + y) / 2 + 4], [x, y]], pale);
  for (const [x, y] of eyes) { part(p, (l) => l.oval(x, y, 3, 3, white), ink); p.oval(x, y, 1, 1, gold[4]).dot(x, y, ink); }
  stem(p, [...smooth([[84, 63], [94, 64], [106, 64], [113, 68]]), ...curl(110, 71, 3.4, -0.7, 4, 1)], [3, 3, 2, 2]);
  p.line([[99, 53], [98, 62]], white).line([[104, 53], [105, 62]], white).line([[96, 62], [101, 62]], white).line([[103, 62], [108, 62]], white);
  const bird = part(p, (l) => l.blob([[88, 45], [92, 37], [101, 34], [106, 27], [106, 20], [109, 15], [114, 16], [116, 20], [113, 25], [113, 34], [112, 45], [104, 53], [95, 53]], white).poly([[114, 17], [120, 21], [114, 21]], gold[4]), ink);
  bird.each((c, x, y) => (c === white && (y > 48 - (112 - x) * 0.1 || (x > 110 && y > 24)) ? pale : c)); p.put(bird);
  for (const [a, b] of [[[91, 44], [101, 47]], [[93, 41], [103, 44]], [[95, 38], [104, 41]]]) p.curve([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 2], b], mid);
  p.rect(111, 18, 2, 2, ink).line([[109, 14], [106, 11]], white).line([[111, 14], [111, 10]], white).line([[113, 15], [115, 11]], white).dots([[105, 10], [111, 9], [116, 10]], gold[5]);
  // A string of bellflowers down the edge.
  p.rect(7, 8, 1, 32, pale);
  for (let i = 0; i < 4; i++) { const y = 11 + i * 9, r = 4 - i * 0.5; part(p, (l) => l.poly([[7 - r, y], [7, y - 2], [7.5, y - 2], [8 + r, y], [8 + r * 0.5, y + 6], [7.5, y + 4], [7 - r * 0.5, y + 6]], (x) => (x > 8 ? pale : white)), ink); p.dot(7, y + 6, gold[5]); }
  return p;
}
/** A snail, going right, or only its shell when it is `shy`. */
const snail = (p, x, y, flip, shy) => { const X = (u) => x + (flip ? -u : u); part(p, (l) => { if (!shy) l.blob([[X(-14), y], [X(-6), y - 3], [X(6), y - 3], [X(8), y - 9], [X(12), y - 9], [X(12), y - 3], [X(9), y + 1]], pale).line([[X(9), y - 9], [X(8), y - 13]], pale).line([[X(12), y - 9], [X(13), y - 13]], pale); l.oval(X(-2), y - 7, 7, 6.6, white); }, ink); p.line(curl(X(-2), y - 7, 5, 1, flip ? 9 : -9, 0.5).map(([u, v]) => [u, v]), mid); if (!shy) p.dot(X(10), y - 7, ink); };

export default (w, h) => {
  const p = new Pic(w, h, (x, y) => bands([lit, lit, ground, ground, deep], (a, b) => Math.hypot((a - 129.5) / 150, (b - 57) / 105), { soft: 0.7 })(x, y));
  const l = half(w, h);
  p.put(l).put(l, 0, 0, { flip: true });
  snail(p, 28, 32, false, false); snail(p, w - 1 - 28, 32, true, true);

  // The fountain in the middle, two basins and a pine cone, with water over all of it.
  const c = 129.5, both = (k, pts, col) => k.poly([...pts.map(([x, y]) => [c - x, y]), ...pts.slice().reverse().map(([x, y]) => [c + x, y])], col);
  const f = part(p, (k) => {
    both(k, [[13, 107], [13, 104], [8, 101], [5, 97], [4, 90], [7, 84], [7, 80], [3, 76], [3, 70]], white);
    both(k, [[24, 60], [24, 63], [18, 68], [8, 72], [2, 73]], white); both(k, [[2, 62], [2, 56], [4, 52], [2, 48], [2, 43]], white);
    both(k, [[13, 36], [13, 38], [9, 42], [2, 44]], white); both(k, [[2, 38], [3, 34], [6, 30], [5, 25], [1, 19]], gold[4]);
  }, ink);
  f.each((v, x) => (v === white && x > c + 1 && (x - c) > 0.35 * 13 ? pale : v === gold[4] && x > c + 1 ? gold[3] : v)); p.put(f);
  p.rect(106, 60, 48, 1, white).rect(106, 62, 48, 1, mid).rect(117, 36, 26, 1, white).rect(117, 38, 26, 1, mid);
  for (let x = 110; x < 151; x += 6) p.line([[x, 64], [x + (c - x) * 0.25, 68]], mid);
  for (const [x, y] of [[127, 24], [131, 24], [125, 28], [129, 28], [133, 28], [127, 32], [131, 32]]) p.dots([[x, y], [x + 1, y + 1]], gold[2]);
  for (const y of [82, 88, 94]) p.rect(125, y, 10, 1, mid);
  for (const s of [-1, 1]) for (const [a, b, y0, y1, up] of [[2, 9, 18, 35, 5], [3, 16, 18, 59, 9], [13, 20, 37, 59, 1]]) { const pts = Array.from({ length: 12 }, (_, i) => { const t = i / 11; return [c + s * (a + (b - a) * t), y0 + (y1 - y0) * t * t - up * sin(PI * t)]; }); p.line(pts, pale); p.dots(pts.filter((_, i) => i % 3 === 1), white); }

  // A border of beads above and below.
  for (const y of [0, h - 7]) { p.rect(0, y, w, 7, deep).rect(0, y ? y : 6, w, 1, white).rect(0, y ? y + 1 : 5, w, 1, ink).rect(0, y ? h - 1 : 0, w, 1, pale); for (let x = 2; x < w; x += 13) { p.oval(x + 3, y + 3 - (y ? 0 : 1) + (y ? 1 : 0), 2, 1, white).rect(x + 7, y + (y ? 3 : 1), 1, 3, pale).rect(x + 9, y + (y ? 3 : 1), 1, 3, gold[4]).rect(x + 11, y + (y ? 3 : 1), 1, 3, pale); } }
  return p;
};
