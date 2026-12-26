// Our own: carp streamers on a windy morning, over the roofs of a valley.
import { Pic, bands, shades, smooth } from '../kit.mjs';
import { cloud, hills, part, peak } from '../bits.mjs';

export const shows = 'Three carp streamers filling with wind on a pole over tiled roofs, and three sparrows who do not trust them.';

const ink = '#123a48', teal = shades('#3a94a5'), sky = '#86d9e8', light = '#b6e9f0', white = '#eef0f8', snow = '#fbfcff', shade = '#c5d3e6', pink = '#ecb3dc', rose = '#c87ab4', plum = '#8a4a83', wood = '#b98a72';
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

/** A carp of cloth: a hoop for a mouth, a great round eye, scales in rows, and a tail that is only hem. `c` is its colours: dark, middle, light, fin. */
function streamer(p, line, n, c) {
  const l = p.layer(), at = body(l, line, []), wide = [0.94, 1, 1, 0.99, 0.97, 0.94, 0.9, 0.86, 0.81, 0.76, 0.7, 0.64, 0.6, 0.62];
  l.poly([at(0.97, -n * 0.62), at(1.08, -n * 0.95), at(1.17, -n * 1.15), at(1.1, 0), at(1.15, n * 1.2), at(1.07, n * 0.95), at(0.97, n * 0.62)], c[3]);
  for (const k of [-0.7, -0.35, 0.35, 0.7]) l.line([at(1, n * k * 0.8), at(1.1, n * k * 1.3)], c[0]);
  const dye = (s) => (s < -0.38 ? c[0] : c[1]);
  body(l, line, wide.map((k) => k * n), (t, s, u) => (u < 0 || t > 1 ? null : t < 0.05 || (t > 0.2 && t < 0.22) || t > 0.965 ? white : s > 0.7 ? (s > 0.87 ? shade : white) : dye(s)));
  // Its scales, a row of bows at a time.
  const long = hypot(line.at(-1)[0] - line[0][0], line.at(-1)[1] - line[0][1]), rows = max(2, round(n / 4.4)), bows = l.layer(), half = (t) => n * wide[floor(t * 13)], one = 1.7 / rows, by = (n > 9 ? 10.5 : 8) / long;
  for (let j = 0; j < rows; j++) for (let t = 0.25 + (j & 1 ? by / 2 : 0); t < 0.94; t += by) { const s = -1 + one * (j + 0.5), k = half(t); bows.curve([at(t, (s - one * 0.5) * k), at(t + by * 0.42, s * k), at(t, (s + one * 0.5) * k)], white); if (n > 12) bows.dot(...at(t + by * 0.02, s * k), c[2]).dot(...at(t + by * 0.1, s * k), c[2]); }
  l.put(bows, 0, 0, { only: (x, y) => l.get(x, y) === c[0] || l.get(x, y) === c[1] });
  l.outline(ink);
  // Fins sewn on, the eye, and the hoop with the dark inside.
  for (const [t, v, k] of [[0.3, 0.5, 1], [0.62, 0.42, 0.7]]) part(l, (f) => f.blob([at(t, n * v), at(t + 0.06 * k, n * (v - 0.25)), at(t + 0.17 * k, n * (v + 0.35)), at(t + 0.15 * k, n * (v + 0.75)), at(t + 0.05 * k, n * (v + 0.4))], c[3]).line([at(t + 0.04 * k, n * (v + 0.05)), at(t + 0.14 * k, n * (v + 0.45))], white), ink);
  const [ex, ey] = at(0.125, -n * 0.08); l.oval(ex, ey, n * 0.38, n * 0.38, ink).oval(ex, ey, n * 0.38 - 1, n * 0.38 - 1, snow).oval(ex, ey, n * 0.17, n * 0.17, ink).dot(ex - 1, ey - 1, snow);
  const [mx, my] = at(0, 0), r = max(3, n * 0.32); l.oval(mx, my, r + 1, n + 1, ink).oval(mx, my, r, n, white).oval(mx, my, r - 1.6, n - 2, ink);
  p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([sky, sky, '#9be0ec', light, '#cff0f3', white], (x, y) => y / 84, { soft: 0.6 }));
  // Clouds, a white mountain, hills one behind the other.
  cloud(p, 226, 22, 58, [snow, white, shade], null, 3); cloud(p, 14, 30, 40, [snow, white, shade], null, 5); cloud(p, 178, 9, 34, [snow, white], null, 2);
  peak(p, 214, 84, 116, 50, ['#7fb7c9', '#7fb7c9', '#8cc3d2', '#8cc3d2', '#a3d3de', light, white], [snow, shade], { seed: 4, cap: 0.42 });
  hills(p, 72, 9, 40, '#74bccb', 4); hills(p, 80, 7, 34, teal[5], 9); hills(p, 90, 6, 40, teal[4], 2);
  // Rice fields in steps, with the sky in them.
  for (const [y, x0, x1] of [[86, 150, 262], [91, 160, 262], [97, 172, 262], [104, 186, 262]]) { const edge = Array.from({ length: 20 }, (_, i) => { const x = x0 + (i * (x1 - x0)) / 19; return [x, y + 2 * sin(x / 13 + y)]; }); p.poly([...edge, [262, y + 9], [x0 + 8, y + 8]], (x, v) => ((v - y) === 6 && (x + y * 3) % 37 < 15 ? white : (v - y) > 4 ? '#9be0ec' : light)).line(edge, teal[2]); for (let i = 1; i < 19; i++) p.rect(round(edge[i][0]), round(edge[i][1]) + 3 + (i % 2), 1, 2, teal[3]); }

  // Roofs of the village, the nearest one under the pole.
  const roof = (x0, x1, y, high, over) => part(p, (l) => {
    l.rect(x0 + over, y + high, x1 - x0 - over * 2, 40, white).rect(x1 - over - 8, y + high, 8, 40, shade);
    l.poly([[x0 + over + 6, y], [x1 - over - 6, y], [x1, y + high], [x0, y + high]], (x, v) => ((x + round((v - y) * (x < (x0 + x1) / 2 ? 0.5 : -0.5)) + 200) % 5 === 0 ? teal[1] : (v - y) % 5 === 4 ? teal[2] : teal[3]));
    l.rect(x0 + over + 4, y - 2, x1 - x0 - over * 2 - 8, 3, teal[5]).rect(x0, y + high, x1 - x0, 2, teal[1]);
  }, ink);
  roof(112, 162, 91, 9, 7);
  p.rect(124, 105, 9, 8, wood).rect(128, 105, 1, 8, ink).rect(140, 105, 9, 8, wood).rect(144, 105, 1, 8, ink);
  roof(-14, 116, 97, 13, 10);

  // The pole, with a gold ball and a wheel that turns.
  part(p, (l) => l.rect(24, 6, 3, 92, wood).rect(26, 6, 1, 92, '#8d6452'), ink);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * Math.PI + 0.2; part(p, (l) => l.poly([[25, 8], [25 + 9 * Math.cos(a), 8 + 9 * sin(a)], [25 + 9 * Math.cos(a + 0.55), 8 + 9 * sin(a + 0.55)]], i % 2 ? pink : snow), plum); }
  part(p, (l) => l.oval(25, 8, 1.6, 1.6, '#ffe08a'), ink);

  // The three of them.
  const T = [teal[2], teal[4], sky, pink], P = [rose, pink, snow, teal[5]], S = [teal[5], light, snow, pink];
  for (const [y, x] of [[28, 38], [56, 36], [79, 35]]) p.line([[27, y - 4], [x, y - 7]], ink).line([[27, y - 4], [x, y + 5]], ink);
  streamer(p, [[37, 79], [56, 80], [74, 76], [92, 80], [108, 77]], 6, S);
  streamer(p, [[38, 56], [62, 58], [90, 52], [118, 58], [144, 54]], 10, P);
  streamer(p, [[41, 26], [72, 22], [108, 30], [146, 23], [184, 30]], 14, T);

  // Sparrows on the ridge.
  for (const [x, y, f] of [[128, 88, 1], [137, 88, 1], [151, 88, -1]]) part(p, (l) => l.oval(x, y - 4, 3.4, 2.8, wood).oval(x - f, y - 3, 2, 1.6, white).oval(x - f * 2, y - 7, 2, 2, '#8d6452').dot(x - f * 3, y - 7, ink).dot(x - f * 5, y - 7, ink).line([[x + f * 3, y - 5], [x + f * 6, y - 7]], '#8d6452'), ink);
  return p;
};
