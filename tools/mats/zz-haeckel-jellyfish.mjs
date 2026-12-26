// After Ernst Haeckel's Discomedusae, from Art Forms in Nature.
import { Pic, shades, smooth } from './kit.mjs';

const mint = shades('#a9dccb'), teal = shades('#4fa7a5'), blue = shades('#3c7fa3'), haze = shades('#cfc3da'), paper = shades('#f4e6d4'), line = '#1d3557';
const { PI, cos, hypot, sin } = Math;

/** Places along a smooth line, every `gap` dots: x, y and the way it runs. */
function along(points, gap) {
  const path = smooth(points), out = []; let gone = 0;
  for (let i = 1; i < path.length; i++) { const [a, b] = [path[i - 1], path[i]], d = hypot(b[0] - a[0], b[1] - a[1]); gone += d; if (gone >= gap) { gone -= gap; out.push([...b, Math.atan2(b[1] - a[1], b[0] - a[0])]); } }
  return out;
}
/** A swaying line from (x, y), heading `t` and turning by `lean` on its way, with `n` waves that grow to `wide`. */
function sway(x, y, t, long, lean, n, wide) {
  const pts = [[x, y]], by = n * 4; let u = x, v = y;
  for (let k = 1; k <= by; k++) { const s = k / by, d = t + lean * s, a = wide * Math.min(1, s * 2) * sin(s * n * 2 * PI); u += (long / by) * cos(d); v += (long / by) * sin(d); pts.push([u - a * sin(d), v + a * cos(d)]); }
  return pts;
}
/** A frilled arm: a ribbon that thins to its tip, with rounded ruffles left and right in turn, and a fold along it. */
function frill(p, points, wide, c = mint, fold = teal[4], thin = 1.8) {
  const l = p.layer(), at = along(points, 2.3), n = at.length, half = (i) => (wide + ((thin - wide) * i) / n) / 2;
  l.curve(points, c[4], [wide, wide, (wide + thin) / 2, thin]);
  at.forEach(([x, y, t], i) => { const q = half(i), s = i % 2 ? 1 : -1; if (q > 1.3) l.oval(x - s * q * sin(t), y + s * q * cos(t), q * 0.55, q * 0.55, c[4]); });
  l.rim(() => c[6], null); l.outline(line);
  at.forEach(([x, y, t], i) => { const q = half(i) + 0.4, s = i % 2 ? 1 : -1; if (q > 1.8 && i % 3 < 2) l.line([[x, y], [x + s * q * sin(t + 0.6), y - s * q * cos(t + 0.6)]], fold); });
  l.line(at.slice(0, Math.ceil(n * 0.75)), fold);
  p.put(l);
}
/** Thin feelers. */
const threads = (p, list, c) => { for (const t of list) p.curve(sway(...t), c); };

/** A jellyfish from above: rings of rays round a pale middle. */
function disc(p, x, y, r, n) {
  const ray = (k, a, b, c, w = 1) => { const t = ((k + 0.5) / n) * 2 * PI; p.line([[x + a * cos(t), y + a * sin(t)], [x + b * cos(t), y + b * sin(t)]], c, w); };
  for (let k = 0; k < n; k++) ray(k, r, r + (k % 2 ? 4 : 2.4), k % 2 ? blue[4] : haze[3]);
  p.oval(x, y, r, r, line); p.oval(x, y, r - 1, r - 1, mint[4]);
  for (let k = 0; k < n; k++) ray(k, r * 0.78, r - 1.2, blue[4]);
  p.oval(x, y, r * 0.76, r * 0.76, teal[4]); p.oval(x, y, r * 0.64, r * 0.64, paper[5]);
  for (let k = 0; k < n; k += 2) ray(k, r * 0.36, r * 0.56, blue[3], r > 11 ? 2 : 1);
  p.oval(x, y, r * 0.36, r * 0.36, blue[3]); p.oval(x, y, r * 0.36 - 1.1, r * 0.36 - 1.1, mint[5]);
}

/** A bell: its shape, the ribs on it as [points, colour, widths], and a line round it. */
function bell(p, shape, ground, ribs, edge = line) {
  const l = p.layer().blob(shape, ground), on = l.layer().put(l), r = l.layer();
  for (const [pts, c, wide] of ribs) r.curve(pts, c, wide);
  l.put(r, 0, 0, { only: (x, y) => on.has(x, y) }); l.outline(edge); p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, paper[4]), one = p.layer();

  // Above on the right: the low ribbed bell, with feelers floating out on both sides.
  for (const s of [-1, 1]) {
    const from = (list) => list.map(([x, y, t, long, lean, n, a]) => [128 + s * x, y, s > 0 ? t : PI - t, long, s * lean, n, s * a]);
    threads(one, from([[12, 8, -0.6, 15, 0.9, 1, 1.6], [13, 14, 0.2, 16, 0.3, 1.5, 1.6]]), blue[4]);
    threads(one, from([[13, 11, -0.2, 14, 0.4, 1, -1.8], [10, 16, 0.5, 13, -0.4, 1, 1.4], [3, 18, 1.2, 5, -0.8, 1, 0.6]]), haze[3]);
  }
  bell(one, [[112, 13], [114, 8], [120, 4], [128, 2.6], [136, 4], [142, 8], [144, 13], [140, 17], [134, 18.4], [128, 19], [122, 18.4], [116, 17]], mint[4], [
    ...[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => [[[128 + k * 0.7, 5 + (k % 2 ? 2 : 0)], [128 + k * 2, 9], [128 + k * 2.7, 18]], k % 2 ? blue[4] : teal[4], [1, 1.6, 1.6]]),
    [[[118, 6.4], [123, 4.4], [129, 3.6]], mint[6], 1], [[[113, 14.4], [120, 17.4], [128, 18], [136, 17.4], [143, 14.4]], blue[3], 1]]);

  disc(one, 87, 12, 8, 16);

  // On the left: the tall striped bell, tipped over, trailing everything behind it.
  threads(one, [[88, 46, 2.3, 26, -0.9, 2, 1.6], [96, 48, 1.7, 34, 0.2, 2, 2], [102, 48, 1.1, 30, -0.5, 2, 2], [105, 46, 0.7, 18, 0.9, 1.5, 1.6]], blue[4]);
  threads(one, [[92, 47, 2, 34, -0.5, 2, 2], [99, 48, 1.4, 32, 0.4, 2, -2], [104, 47, 0.9, 26, 0.3, 2, -2], [107, 44, 0.4, 13, 1, 1, 1.4]], haze[3]);
  frill(one, sway(103, 45, 1.3, 25, 0.3, 1.5, 2.2), 4.4, haze, haze[3]);
  frill(one, sway(87, 42, 2.5, 30, -1.3, 1.5, 2), 4.4);
  frill(one, sway(99, 45, 1.8, 36, 0, 1.5, 2.6), 5.6);
  frill(one, sway(92, 44, 2.2, 32, -0.4, 1.5, -2.4), 5, haze, haze[3]);
  const rim = [[83.4, 38], [85.6, 41.4], [88.4, 43.8], [91.8, 45.6], [95.4, 46.8], [99, 47.4], [102.6, 47.4], [105.8, 46], [108, 43]];
  bell(one, [[83, 38], [87, 31], [94, 24], [101, 20.4], [106, 21], [109, 26], [110.5, 33], [109, 41], [106, 47], [99, 47.6], [92, 46], [86, 43]], paper[5], [
    [[[108, 24], [111, 31], [111, 38], [108, 45]], teal[4], 3],
    ...rim.map(([x, y], i) => { const q = (k) => [104 + (x - 104) * k + sin(k * PI) * (1 + i * 0.3), 21 + (y - 21) * k - sin(k * PI) * (2.4 - i * 0.3)]; return [[q(i % 2 ? 0.36 : 0.06), q(0.5), q(0.75), q(1)], i > 5 ? blue[4] : teal[4], i > 5 ? [1, 1, 1.6, 1.6] : [1, 1.2, 1.8, 2.2]]; })]);

  // On the right: the clear bell, with a dark striped body inside and long arms looping out below.
  threads(one, [[126, 46, 2.6, 16, -1.6, 1, 1.4], [138, 46, 0.6, 20, 0.8, 1.5, 1.6]], blue[4]);
  frill(one, [[136, 44], [143, 40], [150, 42], [152, 49], [147, 55], [141, 53]], 5, haze, haze[3]);
  frill(one, [[130, 45], [122, 47], [118, 53], [121, 60], [127, 62]], 5);
  frill(one, [[133, 46], [131, 53], [135, 60], [143, 60], [150, 62], [150, 70], [153, 77], [150, 85], [153, 92]], 6);
  bell(one, [[117, 38], [118, 31], [123, 26], [131, 23.6], [138, 25], [143, 29], [144.6, 35], [141, 40], [134, 43], [124, 44], [119, 43]], paper[5], [[[[119, 33], [124, 27.6], [131, 25.4], [138, 27], [142, 31], [142.4, 36], [139, 39.6]], mint[4], [1, 2, 3, 4.6, 3, 1]]], teal[3]);
  bell(one, [[128, 40], [134, 38], [138, 40], [139, 46], [133, 49], [127, 46]], blue[4], [[[[131, 40], [131, 47]], teal[5], 1], [[[135, 40], [136, 47]], teal[5], 1]]);
  bell(one, [[120, 41], [122, 34], [127, 30], [134, 29], [140, 32], [141, 37], [137, 40], [133, 39], [129, 42], [125, 41]], mint[4], [[120, 40], [124, 42], [128, 43], [132, 40], [136, 41], [140, 38]].map(([x, y], i) => [[[134, 30], [(134 + x) / 2 + (i - 3) * 0.4, (30 + y) / 2 - 1.4], [x, y]], i % 2 ? blue[4] : teal[4], [1, 1.8, 2]]));

  // Below on the right: the great clear bell seen from the side, its ribs running to a dark stalk.
  threads(one, [[116, 95, 2.2, 20, -0.9, 1.5, 1.6], [124, 98, 1.8, 20, 0, 1, 1.6], [142, 96, 0.9, 22, 0.8, 1.5, 1.6], [147, 88, 0.5, 14, 1.2, 1, 1.4]], blue[4]);
  threads(one, [[120, 97, 2, 20, -0.3, 1.5, -1.6], [135, 98, 1.5, 20, 0, 1, 1.6], [145, 92, 0.7, 20, 1, 1.5, -1.6]], haze[3]);
  frill(one, sway(140, 94, 0.8, 28, 0.8, 1.5, 2.2), 4.6, mint, teal[4], 2.4);
  frill(one, sway(124, 95, 2.2, 28, -0.6, 1.5, -2.2), 4.6, mint, teal[4], 2.4);
  frill(one, sway(136, 95, 1.3, 30, 0.2, 1.5, 2.2), 5, haze, haze[3], 3);
  frill(one, sway(130, 96, 1.7, 32, 0, 1.5, 2.4), 5.6, mint, teal[4], 4);
  bell(one, [[111.6, 92], [112, 84], [116, 76], [123, 70.6], [131, 69.4], [139, 70.6], [145, 76], [147, 84], [146, 91], [139, 95], [130, 97], [120, 97], [113, 96]], paper[5], [[[[114, 83], [118, 76], [125, 72.4], [132, 71.4], [139, 73], [144, 79]], mint[4], [1, 2.6, 3.4, 3.4, 1]]], teal[3]);
  bell(one, [[113, 94], [115, 86], [120, 79], [127, 75], [135, 74], [142, 77], [144, 84], [140, 91], [138, 97], [130, 98], [121, 96]], mint[4], [
    ...[[115, 94], [118.6, 96], [122.4, 97], [126.4, 98]].map(([x, y]) => [[[135, 76], [(135 + x) / 2 - 1, (76 + y) / 2 - 3], [x, y]], teal[4], [1, 1.6, 2]]),
    [[[143, 80], [142, 86], [139, 92]], teal[4], 2], [[[136, 76], [138, 84], [136, 91], [131, 97]], blue[3], [2, 4, 5, 4]], [[[137, 78], [138.6, 85], [136, 92]], teal[4], 1]]);

  // Below on the left: the big one from above.
  disc(one, 93, 97, 12, 24);

  // The same plate three times over, so nothing shows where they meet.
  for (const d of [-81, 81, 0]) p.put(one, d, 0);
  return p;
};
