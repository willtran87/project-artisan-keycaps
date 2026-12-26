// Our own: a black cat on white snow and a white koi in black water, with a fishing rod between them.
import { Pic, bands, hash, noise, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A black cat on a snowy bank minding a fishing rod, and a white koi in black water minding the cat.';

const black = '#0b0b0c', coal = '#1b1b1d', slate = '#2e2e31', iron = '#48484b', grey = '#6a6a6c', mid = '#8c8c8c', silver = '#b2b2b3', pale = '#dcdcdc', white = '#f7f7f6';
const { abs, floor, hypot, max, min, round } = Math;

/** A body along a line from head to tail. `wide` is a list of half widths, `paint(t, s, u, v)` the colour: t along, s from the back (-1) to the belly (1). Gives back where a spot of the body is. */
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

export default (w, h) => {
  const p = new Pic(w, h, black);
  // The water: long slow swells, only just lighter than nothing.
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const t = noise(x / 34, y / 7 + x / 90, 3, 1); if (t > 0.6) p.dot(x, y, t > 0.7 ? slate : coal); }
  // Plates of thin ice, further out.
  const plate = (points) => { p.poly(points.map(([x, y]) => [x + 1, y + 3]), iron); part(p, (l) => l.poly(points, silver).each((c, x, y) => ((x * 2 + y * 3) % 31 < 4 ? pale : c)).rim(() => white, () => mid), black); };
  plate([[6, 8], [26, 4], [36, 10], [28, 18], [10, 17]]); plate([[44, 14], [58, 10], [68, 15], [60, 22], [47, 21]]); plate([[72, 2], [92, 0], [96, 7], [80, 10]]); plate([[-4, 28], [10, 26], [14, 33], [4, 38], [-4, 36]]);

  // The bank, a long S from the top to the foot.
  const shore = smooth([[118, -4], [104, 14], [102, 34], [116, 52], [120, 70], [106, 86], [86, 100], [80, 120]]);
  p.poly([...shore.map(([x, y]) => [x - 5, y + 3]), [w + 4, 122], [w + 4, -4]], slate).line(shore.map(([x, y]) => [x - 5, y + 3]), grey);
  const bank = part(p, (l) => l.poly([...shore, [w + 4, 122], [w + 4, -4]], bands([silver, pale, pale, white, pale, silver], (x, y) => (y + (x - 100) * 0.35) / 150, { soft: 0.6 })), black);
  p.line(shore.map(([x, y]) => [x + 2, y]), white, 2);
  for (const [a, b, c] of [[[130, 10], [150, 14], [172, 8]], [[150, 56], [172, 50], [202, 56]], [[126, 104], [156, 98], [190, 104]], [[112, 96], [126, 92], [140, 94]]]) p.curve([a, b, c], silver).curve([a, b, c].map(([x, y]) => [x + 3, y + 1]), mid);
  // Firs at the back, black under their snow.
  const fir = (x, y, n) => part(p, (l) => { l.rect(x - 1, y - 3, 3, 4, coal); for (let i = 0; i < 4; i++) { const b = y - 2 - i * n * 0.2, r = n * (0.3 - i * 0.06); l.poly([[x, b - n * 0.36], [x + r, b], [x - r, b]], (u, v) => (v < b - n * 0.36 + abs(u - x) * 1.25 + 2.5 - (u > x ? 1.5 : 0) ? white : u > x + r * 0.2 ? black : slate)); } }, black);
  fir(186, 32, 34); fir(160, 26, 27); fir(140, 18, 20); fir(200, 46, 30);

  // Where the cat walked, to here and no further.
  for (let i = 0; i < 9; i++) { const x = 196 - i * 5.4, y = 66 + i * 2.1 + (i % 2) * 3; p.rect(x, y, 2, 2, grey).dot(x - 1, y - 1, mid).dot(x + 1, y - 1, mid); }

  // The rod, stuck in the snow, its line and its float.
  p.line([[121, 92], [104, 62], [80, 34]], iron, [3, 2, 1]).line([[120, 91], [103, 61], [79, 33]], pale);
  p.curve([[80, 34], [79, 46], [80, 58]], mid);
  p.oval(122, 93, 5, 2, silver).oval(122, 92, 3, 1, white);
  p.ring(80, 64, 9, 3, iron).ring(80, 64, 5, 1.6, mid);
  part(p, (l) => l.oval(80, 61, 2.4, 3, white).rect(78, 61, 5, 2, black), black);

  // The koi from above, coming to see. One black spot, no more.
  const line = [[70, 72], [58, 70], [42, 76], [30, 90], [14, 98]], n = 9, l = p.layer(), at = body(l, line, [], null), rays = (a, b) => { for (const k of [0.25, 0.5, 0.75]) l.line([a, [b[0][0] + (b[1][0] - b[0][0]) * k, b[0][1] + (b[1][1] - b[0][1]) * k]], silver); };
  l.blob([at(0.95, -2), at(1.1, -7), at(1.3, -12), at(1.22, 0), at(1.36, 9), at(1.12, 6), at(0.95, 2)], mid);
  rays(at(0.98, 0), [at(1.24, -9), at(1.27, 7)]);
  for (const s of [-1, 1]) { l.blob([at(0.24, s * 6), at(0.26, s * 14), at(0.36, s * 20), at(0.44, s * 17), at(0.36, s * 7)], mid); rays(at(0.27, s * 7), [at(0.3, s * 16), at(0.42, s * 17)]); l.blob([at(0.6, s * 5), at(0.64, s * 10), at(0.72, s * 11), at(0.7, s * 4)], mid); }
  l.outline(black);
  body(l, line, [0.45, 0.72, 0.86, 0.96, 1, 1, 0.97, 0.92, 0.84, 0.74, 0.62, 0.5, 0.4, 0.34].map((k) => k * n), (t, s, u, v) => {
    if (hypot((t - 0.42) * 9, s + 0.1) < 0.72) return black;
    if (t < 0.2) return s < -0.55 ? silver : white;
    const i = floor((v + 60) / 4), a = (u + (i & 1 ? 3 : 0)) % 6, b = (v + 60) % 4;
    return abs(s) < 0.09 && t < 0.8 ? mid : abs(hypot(a, b - 2) - 2.6) < 0.55 ? silver : s < -0.5 ? pale : white;
  });
  for (const s of [-1, 1]) { const [x, y] = at(0.13, s * 4).map(round); l.rect(x, y, 2, 2, black).curve([at(0.01, s * 3), at(-0.03, s * 6), at(-0.02, s * 9)], pale); }
  p.put(l);

  // The cat. Black, with one white spot.
  p.oval(158, 97, 26, 4, mid);
  part(p, (l) => l.curve([[162, 92], [176, 95], [186, 90], [186, 80], [180, 77]], black, [8, 7, 6, 5, 4]), grey);
  const cat = part(p, (l) => l.blob([[142, 58], [152, 60], [163, 70], [169, 84], [167, 96], [150, 97], [134, 97], [133, 94], [138, 91], [136, 76], [135, 64]], black).oval(139, 53, 12, 10.5, black).poly([[128, 50], [127, 36], [136, 44]], black).poly([[142, 43], [150, 35], [151, 50]], black), grey);
  p.curve([[153, 74], [161, 78], [163, 88], [154, 94]], iron).line([[142, 80], [143, 95]], iron).curve([[145, 45], [152, 52], [152, 60], [162, 70]], slate);
  p.poly([[130, 47], [129, 40], [133, 44]], iron).poly([[145, 44], [149, 39], [149, 46]], iron);
  for (const x of [131, 140]) p.oval(x, 53, 2.2, 1.8, white).rect(x - 1, 52, 1, 3, black);
  p.rect(134, 57, 3, 1, mid).dot(135, 58, mid).line([[127, 58], [120, 57]], grey).line([[127, 60], [121, 62]], grey).line([[143, 59], [150, 60]], grey);
  p.oval(141, 71, 3, 5, white).rect(142, 74, 2, 2, silver);

  // Its bucket. Nothing in it.
  part(p, (l) => l.poly([[177, 98], [195, 98], [192, 112], [180, 112]], (x) => (x < 182 ? pale : x > 189 ? grey : mid)).oval(186, 98, 9, 2.4, iron).ring(186, 98, 9, 2.4, pale), black).ring(186, 98, 10, 9, iron);
  // Snow, coming down on both alike.
  for (let i = 0; i < 46; i++) { const x = floor(hash(i, 1, 6, 1) * w), y = floor(hash(i, 2, 6, 1) * h); if (!l.has(x, y) && !bank.has(x, y)) p.rect(x, y, i % 4 ? 1 : 2, i % 4 ? 1 : 2, i % 3 ? silver : white); }
  return p;
};
