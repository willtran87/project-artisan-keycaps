// Our own: flying fish out for the morning, and the gull they have just gone past.
import { Pic, bands, mix, noise, shades, smooth } from '../kit.mjs';
import { cloud, part } from '../bits.mjs';

export const shows = 'Purple flying fish gliding over a teal swell on a bright morning, and a gull they have just overtaken.';

const ink = '#2c2763', sky = '#b4d4f0', light = '#cfe3f5', snow = '#f7fafc', white = '#e8f0f6', shade = '#c3d2e6', teal = shades('#48a8c4'), violet = shades('#6a58b0'), fuchsia = shades('#af62c4'), blush = '#e9bfe6', gold = '#f3c25e';
const { abs, floor, hypot, max, min, round, sin } = Math;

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

/** A flying fish going right. `line` is from its nose to its tail, `n` half its height, `k` how far its wings are up. */
function flyer(p, line, n, k = 1) {
  const l = p.layer(), at = body(l, line, [], null, -1), wide = [0.3, 0.66, 0.86, 0.97, 1, 1, 0.98, 0.94, 0.88, 0.8, 0.7, 0.58, 0.46, 0.36];
  const wing = (t, s, up, c) => part(l, (f) => {
    const root = [at(t, s * n * 0.3), at(t + 0.16, s * n * 0.3)], tips = [[0.3, 0.98], [0.42, 1], [0.5, 0.86], [0.55, 0.66], [0.55, 0.46], [0.48, 0.26]].map(([u, v]) => at(t + u, s * n * up * v)), mid = [(root[0][0] + root[1][0]) / 2, (root[0][1] + root[1][1]) / 2];
    f.poly([root[0], at(t + 0.12, s * n * up * 0.56), ...smooth(tips, false, 6), root[1]], c[0]); for (const q of tips.slice(1)) f.line([mid, q], c[1]);
    f.line([root[0], at(t + 0.12, s * n * up * 0.56), tips[0], tips[1]], c[2]);
  }, ink);
  // The far wing, the tail with its long lower half, then the fish, then the near wing.
  wing(0.2, -1, 4.6 * k, [violet[5], violet[3], blush]);
  part(l, (f) => f.poly([at(0.95, -n * 0.34), at(1.12, -n * 1.3), at(1.2, -n * 1.5), at(1.1, 0), at(1.32, n * 2.1), at(1.2, n * 1.8), at(0.95, n * 0.34)], fuchsia[4]).line([at(1, -n * 0.2), at(1.14, -n * 1.2)], blush).line([at(1, n * 0.2), at(1.24, n * 1.7)], blush), ink);
  part(l, (f) => f.blob([at(0.62, n * 0.5), at(0.7, n * 1.5), at(0.8, n * 1.6), at(0.76, n * 0.4)], fuchsia[4]).poly([at(0.72, -n * 0.6), at(0.8, -n * 1.4), at(0.88, -n * 0.4)], fuchsia[4]), ink);
  part(l, (f) => body(f, line, wide.map((q) => q * n), (t, s) => (s > 0.42 ? (s > 0.75 ? shade : snow) : s > 0.12 ? blush : s > -0.25 ? fuchsia[4] : s > -0.7 ? violet[4] : violet[3]), -1), ink);
  const [ex, ey] = at(0.12, -n * 0.12).map(round), r = max(1.2, n * 0.3); l.oval(ex, ey, r, r, snow).rect(ex, ey - 1, 2, 2, ink).line([at(0, n * 0.25), at(0.06, n * 0.32)], ink).curve([at(0.21, -n * 0.7), at(0.24, 0), at(0.21, n * 0.7)], violet[2]);
  wing(0.26, 1, 4.4 * k, [fuchsia[5], fuchsia[3], blush]);
  p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, bands(['#9cc6ea', sky, sky, light, '#dfecf7', white], (x, y) => y / 74, { soft: 0.6 }));
  cloud(p, 40, 62, 70, [snow, white, light], null, 3); cloud(p, 226, 60, 60, [snow, white, light], null, 7); cloud(p, 136, 66, 56, [snow, white, light], null, 2); cloud(p, 118, 14, 40, [snow, white], null, 4);
  // A sail, far out.
  p.poly([[110, 52], [110, 69], [98, 69]], snow).poly([[112, 55], [112, 69], [119, 69]], shade).rect(111, 50, 1, 21, violet[4]).poly([[97, 71], [121, 71], [118, 76], [100, 76]], violet[4]);

  // The swell, one roller behind the next.
  const roll = [[74, 3, 38, 0.4, teal[6], snow], [82, 5, 52, 2.1, teal[5], white], [93, 6, 66, 4, teal[4], snow], [105, 6, 58, 1.2, teal[3], teal[6]]];
  for (const [y0, high, long, turn, c, crest] of roll) for (let x = 0; x < w; x++) {
    const a = x / long * 6.28 + turn, y = round(y0 - high * (sin(a) + 0.32 * sin(2 * a + 0.9))), up = sin(a) > 0.35;
    for (let j = y; j < h; j++) p.dot(x, j, j - y > high * 1.2 && noise(x / 15, j / 2.2, y0, 1) > 0.64 ? mix(c, teal[2], 0.3) : c);
    p.dot(x, y, crest); if (up && y0 > 78) { p.dot(x, y + 1, crest); if (noise(x / 3, 1, y0, 2) > 0.45) p.dot(x, y + 2, crest).dot(x, y + 3, noise(x / 3, 1, y0, 2) > 0.6 ? crest : null); }
  }
  // Drops falling off the ones who have only just come up.
  const drops = (x, y, n, dx, dy) => { for (let i = 0; i < n; i++) p.rect(x - i * dx + (i % 2) * 2, y + i * dy + (i % 3), i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? snow : teal[6]); };
  // The gull. It was here first.
  part(p, (l) => l.poly([[143, 33], [150, 18], [163, 6], [160, 18], [154, 33]], shade).poly([[150, 18], [163, 6], [161, 13], [153, 21]], '#7f86b8'), ink);
  part(p, (l) => l.blob([[122, 34], [132, 34], [146, 29], [158, 29], [163, 34], [156, 40], [142, 42], [130, 38]], (x, y) => (y > 38 ? shade : snow)).oval(162, 29, 5, 4.6, snow), ink);
  part(p, (l) => l.poly([[166, 28], [175, 26], [167, 30]], gold).poly([[166, 31], [173, 33], [166, 33]], gold), ink);
  p.oval(162, 28, 1.6, 1.6, white).rect(162, 27, 2, 3, ink);
  part(p, (l) => l.poly([[140, 33], [152, 33], [146, 46], [134, 56], [122, 60], [130, 48]], shade).poly([[134, 47], [137, 52], [122, 60], [128, 51]], '#7f86b8').line([[141, 35], [131, 48]], snow), ink);
  // The fish: two far off, three near.
  flyer(p, [[72, 14], [62, 15], [48, 19]], 2.6); flyer(p, [[100, 28], [90, 29], [75, 33]], 2.6);
  drops(20, 80, 7, 3, 3); flyer(p, [[86, 56], [66, 58], [42, 66], [24, 74]], 7);
  flyer(p, [[190, 82], [172, 80], [150, 84], [130, 92]], 6.4, 0.95);
  flyer(p, [[252, 36], [234, 34], [210, 38], [190, 46]], 7.5);
  return p;
};
