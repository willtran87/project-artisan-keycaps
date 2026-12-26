// Our own: a foxes' wedding goes by over the hills, and all that can be seen of it is the lanterns.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part, pine, stars } from '../bits.mjs';

export const shows = 'Lanterns that nobody carries crossing snowy hills, and sandal prints that turn into paw prints.';

const ink = '#16161e', night = ['#1f1f28', '#282832', '#363441', '#4d4553'], rose = ['#8a5a68', '#b97e88', '#e6acae', '#f3cfcd'], red = shades('#cd232c'), snow = ['#6f6b7d', '#918d9d', '#b5b1bb', '#dcdada', '#f1eeec'], warm = '#ffe3b0', wood = shades('#6b4f52'), leaf = shades('#3f4654');

const PAW = `
.x.x.
x...x
..x..
.xxx.
.x.x.`, SMALL = `
x.x
...
.x.
xxx`, CLOG = `
.xxxx.
......
.xxxx.
.xxxx.`;

/** A paper lantern on its stick, `r` dots across the middle, with its light on the snow at `foot`. */
function lantern(p, x, y, r, foot) {
  if (r < 2) { p.rect(Math.round(x), Math.round(y), 2, 2, r < 1.4 ? red[5] : warm).dot(x, y + 2, red[4]); return; }
  p.oval(x, foot, r * 2.2, r * 0.6, (u, v) => (Math.abs(u - x) < r * 1.2 ? rose[3] : (u + v) % 2 ? rose[2] : rose[3]));
  p.line([[x + r * 0.2, y - r * 1.5], [x + r * 2.6, y - r * 1.9]], ink, r > 5 ? 2 : 1);
  part(p, (l) => { l.oval(x, y, r, r * 1.3, (u, v) => { const d = Math.hypot((u - x) / r, (v - y) / (r * 1.3)); return d < 0.42 ? warm : d < 0.72 ? red[5] : u > x + r * 0.4 ? red[3] : red[4]; }); if (r > 4) for (const d of [-0.75, -0.25, 0.25, 0.75]) l.line([[x - r * 0.8, y + d * r * 1.2], [x + r * 0.8, y + d * r * 1.2]], (u, v) => (l.get(u, v) === warm ? '#f7bf86' : red[3])); l.rect(Math.round(x - r * 0.45), Math.round(y - r * 1.45), Math.round(r * 0.9) + 1, r > 4 ? 2 : 1, ink).rect(Math.round(x - r * 0.45), Math.round(y + r * 1.25), Math.round(r * 0.9) + 1, r > 4 ? 2 : 1, ink); }, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([night[0], night[1], night[1], night[2], night[3], rose[0], rose[1]], (x, y) => y / 56, { soft: 0.6 }));
  stars(p, 60, [snow[3], snow[4], snow[1]], 3, (x, y) => y < 22);
  // The last of the evening on long clouds.
  for (const [x, y, n, c] of [[150, 14, 80, 1], [172, 17, 88, 2], [28, 22, 74, 1], [4, 25, 66, 2], [96, 29, 90, 2], [120, 32, 96, 3], [-6, 34, 60, 3], [204, 27, 60, 1]]) p.rect(x, y, n, 2, rose[c]).rect(x + 7, y - 1, n - 20, 1, rose[c]).rect(x + 12, y + 2, n - 18, 1, rose[c - 1]);

  // Hills under snow, with woods between them.
  const slope = (y, high, long, lit, base, seed) => hills(p, y, high, long, (x, v, top) => (v - top < 2 ? lit : base), seed);
  slope(42, 9, 46, snow[1], snow[0], 4);
  for (let x = 2; x < w; x += 7) pine(p, x + hash(x, 1, 2, 2) * 4, 52 + hash(x, 2, 2, 2) * 3, 8 + hash(x, 3, 2, 2) * 6, [night[1], night[1], night[2], night[2], night[2]]);
  slope(55, 8, 60, snow[2], snow[1], 9);
  for (const [x, y, n] of [[204, 62, 20], [214, 64, 26], [226, 63, 18], [238, 66, 30], [251, 66, 24], [122, 63, 13], [130, 64, 17]]) pine(p, x, y, n, [night[1], night[1], leaf[2], leaf[3], leaf[3]], { snow: snow[3], edge: ink });
  slope(68, 7, 70, snow[3], snow[2], 14);
  hills(p, 80, 5, 90, bands([snow[4], snow[3], snow[3], snow[2]], (x, y) => (y - 78) / 37, { soft: 0.6 }), 21);
  for (const [a, b, c, d] of [[96, 96, 40, 2], [176, 104, 50, -2], [30, 88, 34, 1], [214, 92, 40, 2]]) p.curve([[a, b], [a + c / 2, b + d], [a + c, b]], snow[2]);

  // The wedding: far off, then round the hill, then close by.
  for (const [x, y] of [[84, 38], [91, 39], [98, 41], [106, 43], [114, 45], [122, 48]]) lantern(p, x, y, 1.3);
  for (const [x, y] of [[116, 52], [108, 53], [98, 53], [89, 54], [80, 55]]) lantern(p, x, y, 1.8);
  for (const [x, foot, r] of [[70, 65, 2.2], [76, 70, 2.4], [90, 70, 2.8], [100, 76, 3.1], [118, 75, 3.6], [132, 83, 4.2], [154, 81, 5], [174, 92, 6.2], [212, 101, 8.6]]) lantern(p, x, foot - r * 3.3, r, foot);

  // A small shrine by the way, with an empty plate in front of it.
  p.oval(24, 98, 24, 3, snow[2]);
  part(p, (l) => { l.rect(8, 88, 34, 9, (x, y) => ['#5a5766', '#75717f', snow[1]][y === 88 ? 2 : (x + (y > 92 ? 5 : 0)) % 11 === 0 ? 0 : 1]); l.rect(12, 64, 26, 24, wood[3]).rect(12, 64, 3, 24, wood[5]).rect(35, 64, 3, 24, wood[2]).rect(17, 69, 16, 19, wood[1]).rect(18, 70, 7, 18, wood[2]).rect(26, 70, 7, 18, wood[2]); for (const x of [20, 22, 28, 30]) l.rect(x, 71, 1, 9, warm); }, ink);
  part(p, (l) => l.poly([[2, 66], [10, 58], [16, 50], [34, 50], [40, 58], [48, 66], [46, 68], [4, 68]], (x, y) => (y > 65 ? wood[2] : y > 62 + Math.sin(x / 3) ? snow[2] : x > 34 ? snow[3] : snow[4])).rect(15, 47, 20, 3, snow[4]), ink);
  p.line([[14, 72], [25, 75], [36, 72]], '#e0c48e', 2); for (const x of [18, 25, 31]) p.dots([[x, 76], [x + 1, 77], [x, 78], [x + 1, 79]], snow[4]);
  part(p, (l) => l.oval(47, 97, 6, 1.6, snow[4]).rect(44, 98, 7, 1, snow[1]).rect(54, 90, 5, 8, snow[3]).rect(55, 87, 3, 3, snow[3]).rect(57, 90, 2, 8, snow[1]), ink);
  p.dots([[46, 97], [48, 96]], '#c98a4a');

  // Somebody walked here in sandals, stepped out of them, and went on.
  const mark = snow[0];
  for (const [x, y] of [[24, 107], [36, 103], [47, 108], [59, 103], [69, 107]]) p.stamp(x, y, CLOG, { x: mark });
  for (const [x, y] of [[80, 97], [88, 98]]) part(p, (l) => l.poly([[x, y], [x + 5, y], [x + 6, y + 9], [x + 1, y + 9]], '#a87862').rect(x + 1, y + 1, 1, 7, '#c79a80').line([[x + 1, y + 6], [x + 3, y + 2], [x + 5, y + 6]], red[4]), ink);
  for (const [x, y] of [[101, 100], [111, 104], [121, 98], [132, 102], [142, 96], [153, 100], [163, 95]]) p.stamp(x, y, PAW, { x: mark });
  for (const [x, y] of [[174, 101], [182, 97], [190, 101], [197, 97]]) p.stamp(x, y, SMALL, { x: mark });

  // Winter grass in front, on the right.
  for (const [x, n, b] of [[232, 24, 7], [240, 38, 9], [247, 30, 6], [252, 52, 10], [258, 42, 7], [263, 60, 9]]) {
    const u = x - b, v = 116 - n; p.curve([[x, 116], [x - 1, 116 - n * 0.55], [u, v]], ink).curve([[x + 1, 116], [x, 116 - n * 0.4], [x - 9, 116 - n * 0.52]], ink);
    for (const [c, d, k] of [[rose[2], 1, 6], [rose[3], 0, 4], [snow[4], -1, 1]]) p.curve([[u + 1, v + 2], [u - 4, v + k - 3], [u - 9, v + k], [u - 12, v + k + 5 + d]], c, k === 4 ? 2 : 1);
  }
  return p;
};
