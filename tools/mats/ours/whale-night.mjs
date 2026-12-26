// Our own: a whale coming up through the clouds beside an observatory that is looking the other way.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A blue whale leaping out of a sea of clouds, and an observatory whose telescope points the other way.';

const ink = '#14153a', night = '#1d1e4c', navy = '#2a2c66', dusk = '#2d3f8a', deep = '#2349a2', blue = '#1f5fc0', mid = '#4a86d6', light = '#8cb8e8', pale = '#c4dbf4', white = '#f2f2f6', gold = '#f7b56b', amber = '#d9824a', cream = '#ffe2ae';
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

/** A bank of cloud from edge to edge: heads in a row, lit from above. `c` goes from its top to its foot. */
function bank(p, y, r, seed, c, edge) {
  const l = p.layer(), heads = Array.from({ length: Math.ceil(p.w / (r * 1.15)) + 2 }, (_, i) => [i * r * 1.15 - r * 0.5 + hash(i, 1, seed, 9) * r * 0.5, y + (hash(i, 2, seed, 9) - 0.5) * r * 0.9, r * (0.7 + 0.5 * hash(i, 3, seed, 9))]);
  for (const [x, v, q] of heads) l.oval(x, v, q, q * 0.85, c[1]);
  l.rect(0, round(y), p.w, p.h, c[1]);
  for (const [x, v, q] of heads) l.oval(x - q * 0.12, v - q * 0.1, q * 0.82, q * 0.68, c[0]).oval(x + q * 0.12, v + q * 0.22, q * 0.8, q * 0.66, c[1]);
  l.each((k, x, v) => (v > y + r * 1.3 ? c[3] : v > y + r * 0.75 + (((x * 3) / r) % 2 < 1 ? 1 : 0) ? c[2] : k));
  if (edge) l.outline(edge);
  return p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([night, night, navy, navy, '#2b3678', dusk], (x, y) => y / 84, { soft: 0.6 }));
  stars(p, 120, [light, white, mid], 11, (x, y) => y < 74);
  // Two rays going home, very high up.
  for (const [x, y, k] of [[176, 14, 1], [150, 26, 0.7]]) p.blob([[x, y - 3 * k], [x + 6 * k, y - 2 * k], [x + 15 * k, y - 5 * k], [x + 8 * k, y + 2 * k], [x, y + 4 * k], [x - 8 * k, y + 2 * k], [x - 15 * k, y - 5 * k], [x - 6 * k, y - 2 * k]], mid).curve([[x, y + 4 * k], [x + k, y + 9 * k], [x - 2 * k, y + 14 * k]], mid);
  // A peak that reaches through, and the far clouds.
  p.poly([[-4, 90], [10, 66], [22, 78], [30, 90]], deep).poly([[10, 66], [14, 72], [9, 75], [5, 74]], light);
  bank(p, 80, 9, 3, [mid, blue, deep, dusk]);
  // The tail of another one, going down.
  part(p, (l) => l.blob([[155, 90], [157, 76], [153, 70], [144, 68], [137, 61], [149, 61], [159, 67], [169, 60], [181, 59], [175, 66], [165, 70], [161, 76], [163, 90]], deep).line([[143, 64], [152, 66], [159, 71]], mid).line([[175, 62], [166, 65]], mid), ink);
  bank(p, 92, 11, 5, [light, mid, blue, deep]);

  // The rock, the house on it, and a dome with a lamp on inside.
  part(p, (l) => l.poly([[178, 118], [184, 92], [190, 84], [188, 72], [196, 64], [250, 64], [262, 70], [262, 118]], deep).each((c, x, y) => (x + y * 0.5 > 262 ? navy : c)).rim(() => mid, null), ink);
  for (const [a, b, c] of [[[190, 76], [204, 74], [212, 79]], [[188, 88], [198, 84], [214, 88]], [[206, 82], [216, 80], [222, 84]], [[232, 78], [244, 74], [258, 78]], [[226, 88], [238, 85], [246, 89]]]) p.line([a, b, c], a[0] < 226 ? mid : dusk).line([a, b, c].map(([x, y]) => [x + 1, y + 2]), a[0] < 226 ? dusk : night);
  part(p, (l) => l.rect(206, 40, 38, 24, light).each((c, x) => (x < 212 ? pale : x > 234 ? mid : c)).rect(204, 38, 42, 3, pale).rect(206, 60, 38, 1, mid), ink);
  part(p, (l) => { l.oval(225, 38, 19, 19, pale).each((c, x, y) => (y > 37 ? null : c)); for (let y = 38; y < 60; y++) for (let x = 200; x < 250; x++) l.px[y * l.w + x] = null; l.each((c, x, y) => (hypot(x - 219, y - 33) > 21 ? mid : hypot(x - 218, y - 31) > 15.5 ? light : c)); }, ink);
  part(p, (l) => l.poly([[226, 37], [226, 21], [234, 21], [242, 30], [243, 37]], gold).poly([[226, 37], [226, 30], [233, 30], [238, 37]], cream), ink);
  part(p, (l) => l.line([[229, 33], [250, 12]], white, 5).line([[231, 34], [251, 14]], mid, 2).line([[248, 10], [254, 16]], amber, 2), ink);
  p.oval(228, 32, 2, 2, ink).rect(226, 34, 5, 4, ink);
  for (const x of [211, 236]) part(p, (l) => l.rect(x, 46, 5, 8, gold).rect(x, 46, 5, 3, cream).rect(x + 2, 46, 1, 8, amber), ink);
  part(p, (l) => l.rect(221, 48, 8, 16, amber).rect(222, 49, 6, 15, gold).rect(226, 56, 1, 2, ink), ink);
  // Lamp light on the steps, a rail, and the dog, who has noticed.
  p.poly([[221, 64], [229, 64], [234, 70], [216, 70]], gold);
  for (const x of [188, 194, 200]) p.rect(x, 57, 1, 8, pale); p.rect(188, 56, 16, 1, pale);
  part(p, (l) => l.rect(194, 57, 8, 4, gold).rect(194, 61, 2, 4, gold).rect(200, 61, 2, 4, amber).rect(190, 52, 6, 5, gold).rect(188, 54, 3, 2, gold).rect(194, 52, 2, 4, amber).line([[202, 57], [204, 53]], amber), ink).dot(191, 53, ink);
  p.dot(191, 53, ink).line([[184, 52], [181, 51]], white).line([[184, 55], [181, 56]], white);

  // The whale. Back to the right, belly to the left, one long fin out.
  const line = [[30, 20], [54, 27], [80, 44], [102, 70], [112, 104], [114, 124]], n = 21, at = body(p.layer(), line, []), wide = [0.34, 0.62, 0.8, 0.9, 0.97, 1, 1, 0.98, 0.95, 0.9, 0.85];
  part(p, (l) => l.blob([at(0.5, -n * 0.8), at(0.6, -n * 1.3), at(0.66, -n * 1.25), at(0.66, -n * 0.8)], deep), ink);
  const skin = (t, s, u) => (s > 0.16 + 0.26 * max(0, 0.3 - t) * 3 ? (round((s + 1) * n * 0.95) % 4 === 0 && t > 0.05 ? mid : s > 0.8 ? pale : white) : s > -0.12 ? mid : s > -0.62 ? blue : deep);
  part(p, (l) => body(l, line, wide.map((k) => k * n), skin), ink);
  p.curve([at(-0.01, n * 0.12), at(0.09, n * 0.2), at(0.17, n * 0.3), at(0.22, n * 0.16)], ink);
  const [ex, ey] = at(0.235, -n * 0.02).map(round); p.oval(ex, ey, 2, 1.6, white).rect(ex, ey - 1, 2, 3, ink).curve([[ex - 4, ey - 3], [ex, ey - 4], [ex + 4, ey - 1]], deep);
  for (const [t, v] of [[0.04, -0.2], [0.09, -0.35], [0.14, -0.2], [0.08, -0.05], [0.17, -0.45], [0.2, -0.65]]) { const [x, y] = at(t, v * n).map(round); p.rect(x, y, 2, 2, light); }
  part(p, (l) => { l.blob([at(0.33, n * 0.1), at(0.42, n * 0.2), at(0.5, n * 0.9), at(0.52, n * 1.7), at(0.47, n * 2.3), at(0.42, n * 1.8), at(0.37, n * 1.1)], blue).each((c, x, y) => (x < at(0.42, n)[0] - (y - at(0.42, n)[1]) * 0.55 ? mid : c)); }, ink);
  for (const v of [0.9, 1.3, 1.7]) { const [x, y] = at(0.4 + v * 0.02, v * n).map(round); p.rect(x, y, 2, 2, pale); }

  // Cloud thrown up round it, then the near bank.
  for (const [x, y, r] of [[48, 92, 6], [60, 88, 8], [74, 90, 9], [88, 88, 8], [100, 93, 8], [124, 92, 8], [134, 87, 7], [143, 92, 6], [66, 76, 2.5], [80, 77, 3], [136, 74, 2.5], [129, 79, 3]]) p.oval(x, y, r, r * 0.85, light).oval(x - r * 0.15, y - r * 0.15, r * 0.8, r * 0.66, pale).oval(x + r * 0.15, y + r * 0.2, r * 0.75, r * 0.6, light);
  bank(p, 107, 13, 8, [white, pale, light, mid], ink);
  return p;
};
