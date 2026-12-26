// Our own: a pangolin, because nothing overlaps like a pangolin. Her young one rides on the tail.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'A pangolin in her coat of overlapping scales, out for ants at night with her young one riding on her tail.';

const g = ['#0d1018', '#141821', '#1c202a', '#292c36', '#3a3c45', '#4a4c54', '#5c5b62', '#6c6970', '#8d8880', '#b9b3a8', '#e2dccf'], ink = '#0a0c12', skin = shades('#8a7a74'), rose = '#c98f8c';
const { cos, floor, hypot, max, min, PI, round, sin } = Math;

/** A body of scales along a line of [x, y, half its width] from the head to the tail. `n` is how long one scale is. */
function scaly(p, line, n, tones) {
  const pts = smooth(line.map(([x, y]) => [x, y]), false, 24), rs = smooth(line.map(([, , r], i) => [i, r]), false, 24), l = p.layer();
  let gone = 0; const at = [];
  for (let i = 1; i < pts.length; i++) { gone += hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (gone >= at.length * n * 0.62) { const d = hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) || 1; at.push([...pts[i], max(1, rs[i][1]), (pts[i][0] - pts[i - 1][0]) / d, (pts[i][1] - pts[i - 1][1]) / d]); } }
  for (let i = at.length - 1; i >= 0; i--) {
    const [x, y, r, tx, ty] = at[i], rows = max(2, round((r * 2.5) / n));
    for (let j = rows; j >= 0; j--) {
      const f = ((j + (i % 2) / 2) / rows - 0.5) * PI * 0.98; if (f > PI / 2) continue;
      const a = r * sin(f), half = max(1.4, ((r * PI) / rows / 2) * (0.42 + 0.72 * cos(f))), long = n * (r < 8 ? 0.95 : 1.25), bx = x - ty * a, by = y + tx * a, to = (u, v) => [bx + tx * u * long - ty * v * half, by + ty * u * long + tx * v * half];
      const k = min(tones.length - 2, max(1, floor(((PI / 2 - f) / PI) * (tones.length - 2) + 0.7 + hash(i, j, 3, 3) * 0.5)));
      const s = l.layer().poly([to(-0.4, -1.05), to(0.2, -1.05), to(0.62, -0.8), to(0.96, 0), to(0.62, 0.8), to(0.2, 1.05), to(-0.4, 1.05)], tones[k]);
      if (half > 2) s.line([to(0.2, -0.72), to(0.56, -0.5), to(0.76, 0)], tones[k + 1]);
      l.put(s.outline(ink));
    }
  }
  l.outline(ink); p.put(l); return l;
}

/** Her face: a long bare snout, a round ear and a small eye. `k` is its size. */
function head(p, x, y, k, turn) {
  const to = (a, b) => [x + k * (a * cos(turn) - b * sin(turn)), y + k * (a * sin(turn) + b * cos(turn))];
  part(p, (l) => l.blob([to(9, -7), to(1, -7), to(-8, -3), to(-19, 1), to(-20, 3), to(-8, 5), to(2, 7), to(9, 6)], skin[4]).each((c, u, v) => { const b = ((v - y) * cos(turn) - (u - x) * sin(turn)) / k; return b > 2.6 ? skin[2] : b < -3.6 ? skin[5] : c; }), ink);
  const [ex, ey] = to(-3, -1.4), [ox, oy] = to(5, 0); p.rect(round(ex), round(ey), k > 0.7 ? 3 : 2, k > 0.7 ? 3 : 2, ink).dot(round(ex), round(ey), g[10]);
  if (k > 0.7) part(p, (l) => l.oval(ox, oy, 2.4, 3.4, skin[3]).oval(ox, oy, 1, 1.8, rose), ink);
  p.dot(...to(-19, 1.6), ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([g[2], g[3], g[3], g[4]], (x, y) => y / 74, { soft: 0.6 }));
  stars(p, 46, [g[8], g[10], g[6]], 5, (x, y) => y < 40);
  // A thin moon, and the wood in three layers.
  p.oval(228, 20, 12, 12, g[10]).oval(233, 17, 11, 11, (x, y) => (hypot(x - 228, y - 20) < 12.6 ? g[3] : null));
  const wood = (y, high, c, seed, wide) => { for (let i = 0; i < 40; i++) { const x = i * wide + hash(i, seed, 1, 1) * wide, t = y - high * (0.5 + 0.7 * hash(i, seed, 2, 1)); p.rect(x, t, 2, 90, c); for (let k = 0; k < 4; k++) p.oval(x + (k - 1.5) * wide * 0.3, t + 3 * Math.abs(k - 1.5), wide * 0.34, wide * 0.3, c); } p.rect(0, y, w, h, c); };
  wood(62, 34, g[4], 3, 17); wood(76, 34, g[3], 8, 23);
  for (const [x, n] of [[74, 5], [172, 6]]) p.poly([[x, 0], [x + n, 0], [x + n + 3, 92], [x - 4, 92]], g[2]);

  // The ground, with last year's leaves on it.
  hills(p, 88, 3, 46, (x, y, top) => (y < top + 1 ? g[6] : y < top + 8 ? g[4] : y < top + 17 ? g[3] : g[2]), 4);
  for (let i = 0; i < 44; i++) { const x = hash(i, 1, 6, 1) * w, y = 93 + hash(i, 2, 6, 1) * 20, c = [g[5], g[6], '#38453f', g[4]][i % 4]; p.poly([[x, y], [x + 3, y - 2], [x + 8, y - 1], [x + 5, y + 2]], c).line([[x + 1, y], [x + 7, y - 1]], g[2]); }

  // The ants' hill on the left.
  const nest = part(p, (l) => l.blob([[-14, 104], [-6, 72], [4, 50], [9, 40], [14, 50], [18, 62], [24, 72], [28, 88], [36, 100], [20, 106]], g[5]).each((c, x, y) => (x > 13 + (y - 50) * 0.22 ? g[4] : x + y * 0.3 < 17 ? g[6] : c)), ink);
  for (const [x, y] of [[8, 58], [15, 72], [4, 78], [20, 86], [10, 92]]) p.oval(x, y, 2, 1.4, ink).line([[x - 2, y + 2], [x + 2, y + 2]], g[7]);
  for (const [x, y] of [[9, 48], [12, 64], [6, 69], [17, 79], [13, 85], [25, 95], [4, 88]]) if (nest.has(x, y)) p.rect(x, y, 2, 1, rose).dot(x + 3, y, rose);

  // Ferns on the right, behind her tail.
  const frond = (way, c) => { const f = smooth(way, false, 6); p.line(f, c); f.slice(0, -1).forEach(([u, v], i) => { const [q, r] = f[i + 1], d = hypot(q - u, r - v) || 1, tx = (q - u) / d, ty = (r - v) / d, n = 10 * (1 - i / f.length) ** 0.8 + 2; for (const s of [-1, 1]) p.line([[u, v], [u + (tx * 0.5 - ty * s) * n, v + (ty * 0.5 + tx * s) * n]], c, [2.6, 1]); }); };
  frond([[256, 104], [250, 78], [236, 58], [218, 50]], '#2c3638'); frond([[258, 104], [259, 76], [254, 56], [244, 42]], '#38453f'); frond([[250, 108], [240, 90], [228, 82], [212, 80]], '#38453f');

  // Her far legs, then the scales, then the near legs.
  p.oval(120, 101, 74, 4, g[1]);
  part(p, (l) => l.line([[84, 82], [79, 92], [76, 98]], skin[2], [10, 7, 6]).line([[146, 82], [150, 92], [147, 98]], skin[2], [12, 8, 7]), ink);
  part(p, (l) => l.blob([[60, 84], [84, 90], [116, 94], [146, 92], [160, 86], [130, 80], [80, 76]], skin[3]).each((c, x, y) => ((x * 3 + y) % 7 === 0 ? skin[2] : c)), ink);
  scaly(p, [[50, 74, 8], [66, 68, 15], [88, 60, 22], [112, 56, 25], [136, 61, 23], [156, 72, 17], [178, 84, 13], [204, 93, 10], [228, 97, 7], [251, 96, 3]], 14, [g[2], g[3], g[4], g[5], g[6], g[7], g[8], g[9]]);
  part(p, (l) => l.line([[72, 80], [68, 90], [63, 98]], skin[4], [11, 8, 7]).each((c, x, y) => (x > 71 - (y - 80) * 0.4 ? skin[3] : c)), ink);
  part(p, (l) => l.line([[136, 80], [134, 92], [130, 99]], skin[4], [15, 10, 9]).each((c, x) => (x > 135 ? skin[3] : c)), ink);
  for (const [x, y] of [[58, 100], [62, 101], [66, 101], [125, 102], [129, 103], [133, 103], [72, 101], [143, 101]]) part(p, (l) => l.line([[x, y], [x - 3, y + 2]], g[9], 2), ink);
  scaly(p, [[76, 62, 9], [73, 74, 8], [69, 85, 6]], 11, [g[3], g[4], g[5], g[6], g[7]]);
  scaly(p, [[134, 64, 12], [139, 76, 11], [135, 89, 7]], 12, [g[3], g[4], g[5], g[6], g[7]]);
  scaly(p, [[40, 71, 2], [50, 69, 6], [62, 69, 11]], 9, [g[4], g[5], g[6], g[7], g[8], g[9]]);
  head(p, 45, 81, 1.05, -0.28);
  // Her tongue, which is as long as she is.
  p.curve([[27, 87], [22, 92], [27, 97], [34, 95], [38, 99]], rose);

  // The young one, holding on.
  part(p, (l) => l.line([[180, 70], [177, 78]], skin[4], 4).line([[196, 76], [196, 84]], skin[4], 4), ink);
  scaly(p, [[172, 63, 5], [182, 59, 10], [194, 62, 11], [206, 72, 8], [217, 83, 5], [226, 90, 2]], 9, [g[5], g[7], g[8], g[9], g[10], g[10]]);
  head(p, 170, 65, 0.7, -0.12);
  for (const [x, y] of [[36, 107], [41, 109], [46, 107], [52, 110], [58, 108], [64, 110]]) p.rect(x, y, 2, 1, rose).dot(x + 3, y, rose);
  return p;
};
