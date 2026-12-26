// Our own: one night of the moon, all at once, over an observatory that nightshade grows round.
import { Pic, bands, noise } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Seven phases of the moon in an arc over a mountain observatory, with nightshade in flower below.';

const { abs, max, min, PI, round, sin, cos, hypot } = Math;
const black = '#0d0d0e', night = ['#0d0d0e', '#14151b', '#1d1f27', '#292c35', '#3b3f4b', '#4e525e', '#636773', '#868a96'], violet = ['#2a2b4c', '#434679', '#575b96', '#6d72b0', '#8f94cc', '#b9bde4', '#e4e5f6'], leaf = ['#15201f', '#233432', '#36504b', '#527268'], lamp = '#e8d79a';

/** A rocky peak. `c` is lit, lit rib, shaded rib, shaded. */
function peak(p, x, top, foot, left, right, c, seed) {
  for (let y = top; y < foot; y++) {
    const d = y - top, t = d / (foot - top), jag = (s) => (noise(d / 5, seed * 3 + s, seed) - 0.5) * 8 * min(1, t * 5), a = round(x - left * t ** 1.1 + jag(1)), b = round(x + right * t ** 1.1 + jag(2)), spine = x + 4 * sin(d / 7 + seed) * min(1, t * 3) + d * 0.1;
    for (let u = a; u <= b; u++) { const lit = u < spine, q = lit ? (u - x) + d * left / (foot - top) : (x - u) + d * right / (foot - top), rib = noise(q / 4, d / 15, seed + (lit ? 1 : 2)); p.dot(u, y, lit ? (rib > 0.55 ? c[1] : c[0]) : rib > 0.58 ? c[2] : c[3]); }
  }
}
/** A nightshade leaf from its stalk (x, y), `n` long, turned by `a`. */
function blade(p, x, y, n, a, wide = 0.3) {
  const at = (t, s) => [x + n * t * cos(a) - n * s * sin(a), y + n * t * sin(a) + n * s * cos(a)];
  part(p, (l) => l.poly([at(0, 0), at(0.25, wide * 0.8), at(0.5, wide), at(0.8, wide * 0.5), at(1, 0), at(0.8, -wide * 0.5), at(0.5, -wide), at(0.25, -wide * 0.8)], leaf[1]).poly([at(0, 0), at(0.25, -wide * 0.8), at(0.5, -wide), at(0.8, -wide * 0.5), at(1, 0)], cos(a) > 0 ? leaf[2] : leaf[1]).poly(cos(a) > 0 ? [at(0, 0), at(0, 0), at(0, 0)] : [at(0, 0), at(0.25, wide * 0.8), at(0.5, wide), at(0.8, wide * 0.5), at(1, 0)], leaf[2]).line([at(0, 0), at(0.92, 0)], leaf[3]).line([at(0.35, 0), at(0.55, -wide * 0.7)], leaf[3]).line([at(0.35, 0), at(0.55, wide * 0.7)], leaf[0]), black);
}
/** A bell of a flower that hangs from (x, y). */
const bell = (p, x, y, k = 1) => part(p, (l) => l.poly([[x - 2 * k, y + 2], [x + 2 * k, y + 2], [x + 4 * k, y + 5 * k], [x + 4.4 * k, y + 11 * k], [x + 6.5 * k, y + 14 * k], [x + 3 * k, y + 13 * k], [x, y + 15 * k], [x - 3 * k, y + 13 * k], [x - 6.5 * k, y + 14 * k], [x - 4.4 * k, y + 11 * k], [x - 4 * k, y + 5 * k]], violet[3]).each((c, u, v) => (u > x + 1.8 * k ? violet[2] : u < x - 1.8 * k ? violet[4] : v > y + 11 * k ? violet[5] : c)).line([[x, y + 4], [x, y + 10 * k]], violet[2]).poly([[x - 4 * k, y + 3 * k], [x, y - 1], [x + 4 * k, y + 3 * k], [x + k, y + 2 * k], [x, y + 5 * k], [x - k, y + 2 * k]], leaf[3]), black);
/** A berry on its star of green. */
const berry = (p, x, y, r) => { for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * 2 * PI / 5; part(p, (l) => l.poly([[x + r * 0.7 * cos(a - 0.5), y + r * 0.7 * sin(a - 0.5)], [x + (r + 3.4) * cos(a), y + (r + 3.4) * sin(a)], [x + r * 0.7 * cos(a + 0.5), y + r * 0.7 * sin(a + 0.5)]], leaf[3]), black); } part(p, (l) => l.oval(x, y, r, r, night[2]).oval(x - 0.6, y - 0.6, r - 1.4, r - 1.4, night[3]).rect(x - round(r * 0.5), y - round(r * 0.55), 2, 2, violet[5]), black); };

export default (w, h) => {
  const p = new Pic(w, h, bands([night[0], night[0], night[1], night[2], night[3]], (x, y) => y / 104 + 0.02 * sin(x / 40), { soft: 0.5 }));
  const moons = [[22, 58, 7, 0.14, 1], [52, 33, 8, 0.34, 1], [88, 18, 9, 0.62, 1], [130, 15, 12, 1, 1], [172, 18, 9, 0.62, -1], [208, 33, 8, 0.34, -1], [238, 58, 7, 0.14, -1]];
  stars(p, 130, [night[7], violet[6], night[5]], 9, (x, y) => y < 74 && moons.every(([a, b, r]) => hypot(x - a, y - b) > r + 6));

  // The moon, seven times on its way over. `lit` goes from new (0) to full (1), `side` is where the light is.
  const moon = (x, y, r, lit, side) => {
    for (let v = -r - 3; v <= r + 3; v++) for (let u = -r - 3; u <= r + 3; u++) if (hypot(u, v) > r + 0.4 && hypot(u, v) < r + 3.4 && (x + u + y + v) % 2) p.dot(x + u, y + v, violet[0]);
    p.oval(x, y, r, r, night[3]);
    for (let v = -r; v <= r; v++) { const half = Math.sqrt(max(0, (r + 0.3) ** 2 - v * v)), cut = half * (1 - 2 * lit); for (let u = -r; u <= r; u++) if (abs(u) <= half && side * u >= cut) { const n = noise((x + u) / 4.4, (y + v) / 3.6, 4); p.dot(x + u, y + v, n > 0.6 ? violet[4] : hypot(u - 1.4, v - 1.4) > r ? violet[6] : violet[5]); } }
  };
  moons.forEach((m) => moon(...m));

  // Mountains, with mist lying between the rows.
  const mist = (y, c, seed) => { for (let x = 0; x < w; x++) { const top = round(y + 4 * sin(x / 23 + seed) + 2 * sin(x / 9)); for (let j = top; j < h; j++) if (j > top + 3 || (x + j) % 2) p.dot(x, j, c); } };
  [[36, 60, 34], [84, 54, 40], [226, 56, 36], [252, 64, 30]].forEach(([x, y, n]) => peak(p, x, y, 104, n, n, [night[4], night[3], night[3], night[2]], x));
  mist(86, night[3], 1);
  peak(p, 118, 66, 110, 46, 40, [night[5], night[4], night[3], night[2]], 5);
  const crag = p.layer(); peak(crag, 172, 38, 118, 62, 62, [night[6], night[5], night[3], night[2]], 12);
  p.put(crag, 0, 0, { only: (x, y) => y > 67 });
  mist(100, night[4], 3);

  // The observatory on its rock, open and looking up.
  part(p, (l) => l.rect(152, 68, 42, 3, night[6]).rect(152, 68, 42, 1, night[7]).rect(182, 69, 12, 2, night[4]), black);
  part(p, (l) => l.rect(159, 53, 28, 15, night[6]).rect(159, 53, 8, 15, night[7]).rect(180, 53, 7, 15, night[4]).rect(170, 59, 6, 9, lamp).rect(173, 59, 1, 9, black).rect(162, 57, 3, 4, lamp), black);
  part(p, (l) => { for (let y = 38; y < 53; y++) { const a = Math.sqrt(15 ** 2 - (y - 53) ** 2) + 0.4; l.rect(round(173 - a), y, round(a * 2), 1, violet[3]); } l.each((c, x, y) => (x < 163 + (y - 40) * -0.3 ? violet[4] : x > 183 - (53 - y) * 0.2 ? violet[1] : x > 178 ? violet[2] : c)).rect(156, 51, 34, 2, night[7]).rect(180, 51, 10, 2, night[5]); }, black);
  part(p, (l) => l.poly([[167, 52], [163, 41], [167, 38], [174, 51]], black), violet[1]);
  part(p, (l) => l.line([[169, 49], [160, 35]], night[7], 5).line([[170, 48], [162, 35]], night[5], 2).line([[158, 36], [163, 33]], violet[6], 2), black);

  // Its cable car, with the astronomer in it, late again.
  p.line([[159, 70], [120, 80], [70, 100]], black);
  part(p, (l) => l.line([[112, 83], [112, 87]], night[7]).rect(105, 87, 15, 10, violet[3]).rect(105, 87, 15, 1, violet[5]).rect(117, 88, 3, 9, violet[1]).rect(107, 90, 4, 4, lamp).rect(113, 90, 4, 4, lamp).rect(108, 91, 2, 3, black), black);

  // Nightshade on both sides, in flower and in fruit.
  const stem = (points) => part(p, (l) => l.curve(points, leaf[2], [3, 2]).curve(points.map(([x, y]) => [x - 1, y]), leaf[3]), black);
  for (const [x, y, n, a] of [[6, 112, 26, -1.9], [20, 100, 28, -0.5], [44, 112, 26, -0.35], [16, 92, 22, -2.6], [30, 114, 24, -2.7], [58, 116, 24, -1.2]]) blade(p, x, y, n, a);
  stem([[10, 117], [16, 98], [28, 82], [46, 78]]); stem([[16, 98], [8, 84], [5, 78]]); stem([[40, 117], [52, 102], [68, 96]]);
  bell(p, 47, 80, 1.1); bell(p, 28, 84, 1); bell(p, 69, 98, 0.9); bell(p, 7, 80, 0.9);
  berry(p, 40, 106, 5); berry(p, 14, 107, 4);
  for (const [x, y, n, a] of [[252, 114, 28, -1.3], [238, 102, 28, -2.7], [246, 92, 20, -0.4], [214, 114, 24, -2.6], [226, 116, 26, -1.9]]) blade(p, x, y, n, a);
  stem([[250, 117], [244, 98], [232, 86], [214, 84]]); stem([[232, 117], [214, 104], [198, 102]]); stem([[246, 104], [254, 92], [257, 82]]);
  bell(p, 213, 86, 1.1); bell(p, 232, 88, 1); bell(p, 197, 100, 0.8); bell(p, 256, 84, 0.9);
  berry(p, 222, 108, 5); berry(p, 246, 107, 4.4);
  return p;
};
