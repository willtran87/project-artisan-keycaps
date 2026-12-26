// Our own: a rope bridge between two cliffs, and nobody can see how far down it is.
import { Pic, bands, hash, noise } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A hiker with a big rucksack crossing a rope bridge between two cliffs of firs, high over foggy ridges.';

const { round, sin, max } = Math;
const ink = '#161718', dark = '#232424', deep = '#33383a', slate = '#47494a', moss = '#5f6b6b', sage = '#8e9897', fog = '#b3b6b9', pale = '#cdd0d2', white = '#e0e2e2', snow = '#eef0ef', wool = '#c98f4e';

/** A tall fir with sagging boughs. `c` is its light, middle and dark tone. */
function fir(p, x, foot, high, c, edge) {
  const l = p.layer(), n = max(3, round(high / 6));
  l.rect(x, foot - high * 0.3, max(1, round(high / 22)), high * 0.3 + 3, c[2]);
  for (let i = 0; i < n; i++) {
    const y = foot - high + (i + 0.4) * (high * 0.93 / n), r = 1 + (i + 1) / n * high * 0.23, s = (hash(i, x, 3, 1) - 0.5) * r * 0.5, d = high / n * 1.05;
    l.poly([[x + 0.5, y - d * 0.7], [x + r * 0.5, y + d * 0.35], [x + r + s, y + d], [x + r * 0.4, y + d * 0.72], [x, y + d], [x - r * 0.4, y + d * 0.72], [x - r + s, y + d], [x - r * 0.5, y + d * 0.35]], (u, v) => (u > x + 1 ? c[2] : v > y + d * 0.55 ? c[1] : c[0]));
  }
  if (edge) l.outline(edge);
  p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([fog, pale, white, snow, white], (x, y) => y / 100, { soft: 0.5 }));
  // Ridges with firs along their tops, and fog lying in the valleys between them.
  const ridge = (y0, tall, c, seed, level) => {
    const top = (x) => y0 + 13 * sin(x / 41 + seed) + 6 * sin(x / 17 + seed * 2);
    for (let x = 2; x < w; x += tall * 0.42) fir(p, round(x + hash(x, seed, 1, 1) * 2), round(top(x)) + 3, tall * (0.7 + hash(x, seed, 2, 1) * 0.7), [c, c, c]);
    for (let x = 0; x < w; x++) for (let y = round(top(x)); y < h; y++) { const t = y - level - 3 * sin(x / 19 + seed) - 2 * sin(x / 7); p.dot(x, y, t < 0 || (t < 4 && (x + y) % 2) ? c : t < 13 ? snow : white); }
  };
  ridge(32, 8, pale, 2, 44);
  ridge(50, 12, fog, 4.4, 64);
  ridge(78, 17, '#a0a7a7', 1.1, 91);
  // Long streamers of fog across the gap.
  for (const [x, y, n] of [[70, 57, 52], [140, 48, 60], [96, 101, 80], [58, 94, 44], [168, 86, 40]]) p.oval(x + n / 2, y, n / 2, 1.6, snow).oval(x + n * 0.7, y + 2, n / 3, 1.2, white);

  // The two cliffs, in slabs, and the firs that hold on to them.
  const cliff = (points, x0, side) => {
    const l = part(p, (q) => q.poly(points, slate), ink);
    l.each((c, x, y) => { if (c === ink) return c; const a = noise((x + side * y * 0.25) / 7, y / 26, 5 + x0), b = noise((x + side * y * 0.4) / 3.2, y / 9, 9); return a > 0.6 ? (b > 0.62 ? dark : deep) : a < 0.4 ? (b > 0.6 ? slate : moss) : b > 0.68 ? deep : slate; });
    p.put(l);
  };
  for (const [x, y, n] of [[34, 74, 62], [4, 72, 70]]) fir(p, x, y, n, [slate, deep, dark], ink);
  for (const [x, y, n] of [[232, 66, 52], [256, 66, 64]]) fir(p, x, y, n, [slate, deep, dark], ink);
  cliff([[-2, 72], [20, 69], [44, 71], [60, 70], [62, 78], [55, 84], [58, 94], [49, 102], [52, 117], [-2, 117]], 1, -1);
  cliff([[262, 62], [238, 64], [216, 62], [203, 65], [201, 74], [209, 80], [205, 92], [214, 100], [211, 117], [262, 117]], 2, 1);
  for (const [a, y, n] of [[0, 71, 60], [204, 63, 58]]) for (let x = a; x < a + n; x += 3) p.dots([[x, y + (x % 2)], [x + 1, y - 1], [x + 1, y]], x % 4 ? moss : sage);

  // The bridge: two hand ropes, a walk of planks, and three planks that were there yesterday.
  const sag = (x, y0, y1, deep_) => { const t = (x - 58) / 148; return y0 + (y1 - y0) * t + deep_ * 4 * t * (1 - t); };
  const walk = (x) => sag(x, 70, 64, 16), rail = (x) => sag(x, 55, 49, 19);
  p.line(Array.from({ length: 149 }, (_, i) => [58 + i, rail(58 + i) - 3]), slate);
  for (let x = 62; x < 206; x += 9) p.line([[x + 3, rail(x) - 3], [x + 3, walk(x) - 1]], slate);
  part(p, (l) => { for (let x = 58; x < 206; x += 4) if (![138, 142, 166].includes(x)) l.rect(x, round(walk(x)), 3, 3, sage).rect(x, round(walk(x)) + 2, 3, 1, moss); }, ink);
  p.line(Array.from({ length: 149 }, (_, i) => [58 + i, walk(58 + i) + 1]), ink);
  p.line(Array.from({ length: 149 }, (_, i) => [58 + i, rail(58 + i)]), ink);
  for (let x = 62; x < 206; x += 9) p.line([[x, rail(x)], [x, walk(x)]], ink);
  for (const [x, y] of [[56, 71], [205, 65]]) part(p, (l) => l.rect(x - 2, y - 19, 4, 20, moss).rect(x - 2, y - 19, 1, 20, sage), ink);

  // The hiker, leaning into it, with everything they own on their back.
  const hx = 88, hy = round(walk(hx + 8)) - 1;
  part(p, (l) => l.line([[hx + 9, hy - 14], [hx + 5, hy - 7], [hx + 1, hy - 2]], dark, 4).line([[hx + 10, hy - 14], [hx + 14, hy - 7], [hx + 14, hy - 1]], deep, 4).rect(hx - 1, hy - 2, 5, 3, ink).rect(hx + 13, hy - 1, 6, 3, ink), ink);
  part(p, (l) => l.blob([[hx + 6, hy - 13], [hx + 6, hy - 22], [hx + 10, hy - 27], [hx + 16, hy - 25], [hx + 16, hy - 13]], slate), ink);
  part(p, (l) => l.blob([[hx - 6, hy - 16], [hx - 7, hy - 28], [hx - 3, hy - 34], [hx + 5, hy - 34], [hx + 9, hy - 27], [hx + 8, hy - 16]], sage).each((c, x, y) => (x > hx + 4 || y > hy - 18 ? moss : c)).rect(hx - 6, hy - 27, 14, 1, moss).rect(hx - 4, hy - 24, 7, 5, moss).rect(hx - 4, hy - 24, 7, 1, pale), ink);
  part(p, (l) => l.rect(hx - 6, hy - 39, 12, 5, wool).rect(hx - 6, hy - 39, 12, 1, '#dcae78').rect(hx - 4, hy - 39, 1, 5, '#8d6236').rect(hx + 3, hy - 39, 1, 5, '#8d6236'), ink);
  part(p, (l) => l.stamp(hx + 8, hy - 37, `
    ...ww....
    .wwwwww..
    wwwwwwww.
    dddddddd.
    .ssssss..
    .sssksss.
    .ssssss..
    ..ssss...`, { w: wool, d: '#8d6236', s: '#d8c3b2', k: ink }), ink);
  part(p, (l) => l.line([[hx + 12, hy - 22], [hx + 17, hy - 17], [hx + 23, hy - 18]], moss, 3).rect(hx + 23, hy - 20, 3, 3, '#d8c3b2'), ink);
  for (let x = hx - 8; x < hx + 26; x++) p.dot(x, rail(x), ink);
  p.line([[89, rail(89)], [89, walk(89)]], ink).line([[107, rail(107)], [107, walk(107)]], ink);

  // A goat at the far end, who was here first and is not moving.
  part(p, (l) => {
    for (const [x, c] of [[219, pale], [236, pale], [215, white], [232, white]]) l.rect(x, 50, 3, 12, c).rect(x, 61, 3, 2, ink);
    l.blob([[212, 44], [214, 38], [224, 36], [236, 37], [241, 42], [239, 51], [228, 53], [215, 53]], snow);
    l.each((c, x, y) => (c === snow && y > 48 + (x % 4 < 2 ? 1 : 0) ? pale : c)).line([[240, 41], [244, 39]], snow, 2);
  }, ink);
  part(p, (l) => l.blob([[211, 32], [217, 28], [222, 31], [222, 44], [214, 45]], snow).blob([[202, 34], [207, 28], [214, 27], [217, 32], [212, 37], [204, 38]], snow).poly([[207, 38], [212, 37], [210, 45]], white).poly([[215, 29], [221, 27], [217, 32]], pale), ink);
  p.curve([[212, 27], [213, 21], [218, 17]], ink, [3.4, 1.6]).curve([[208, 27], [208, 21], [212, 17]], ink, [3, 1.6]).line([[212, 24], [213, 21]], moss).rect(209, 31, 2, 1, ink).dot(202, 35, ink).dot(204, 36, moss);
  return p;
};
