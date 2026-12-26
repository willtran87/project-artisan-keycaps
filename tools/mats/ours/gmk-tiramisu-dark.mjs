// Our own: a tray of tiramisu getting its cocoa, half done, with one corner gone already.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A tray of tiramisu under a sieve of cocoa, a moka pot, and one slice that could not wait.';

const { floor, round, sin, PI } = Math;
const brown = shades('#673a28'), tan = shades('#c98a52'), mid = shades('#8a5436'), cream = '#f7ead2', shade = '#e2c9a4', deep = '#c7a67c', ink = '#26100b', steel = shades('#a9a09c'), white = '#fffaf0', skin = shades('#dba07a');

/** What a cut shows, `t` of the way down: cocoa, cream, sponge, cream, sponge, cream. `u` runs along it. */
function cut(u, t, fw, dark) {
  const wave = t + 0.012 * sin(u / 5), c = [cream, shade, tan[4], tan[3], mid[4], mid[2]];
  const at = wave < 0.055 ? 'cocoa' : wave < 0.24 ? 'cream' : wave < 0.48 ? 'one' : wave < 0.7 ? 'cream' : wave < 0.93 ? 'two' : 'cream';
  if (at === 'cocoa') return dark ? brown[1] : brown[2];
  if (at === 'cream') return dark ? deep : wave > 0.215 && wave < 0.24 || wave > 0.665 ? c[1] : c[0];
  // Biscuits side by side, round at the corners, soaked from below.
  const [top, long] = at === 'one' ? [0.24, 0.24] : [0.7, 0.23], v = (wave - top) / long, k = ((u + (at === 'one' ? 0 : fw / 2)) % fw + fw) % fw / fw, corner = Math.abs(k - 0.5) > 0.38 && Math.abs(v - 0.5) > 0.3;
  if (corner || k < 0.03) return dark ? deep : c[1];
  const wet = v > 0.55 + 0.1 * sin(u / 2.3);
  return dark ? (wet ? brown[3] : mid[3]) : wet ? (k > 0.85 ? mid[2] : mid[4]) : k > 0.85 ? tan[3] : v < 0.2 ? tan[5] : tan[4];
}
/** A block of it with its front, its right side and its top. */
const block = (l, x, y, w, h, dx, dy, fw) => {
  l.poly([[x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]], brown[3]);
  for (let i = 0; i < dx; i++) for (let j = 0; j < h; j++) l.dot(x + w + i, y + j - round((i * dy) / dx), cut(i * 1.4, j / h, fw, true));
  for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) l.dot(x + i, y + j, cut(i, j / h, fw, false));
};
/** A dollop of cream, with cocoa on it or not yet. */
const dollop = (p, x, y, r, done) => part(p, (l) => { l.oval(x, y, r, r * 0.72, shade).oval(x - 0.6, y - 0.8, r * 0.82, r * 0.55, cream); if (done) l.each((c, i, j) => (j < y - r * 0.05 + 0.8 * sin(i) ? (i > x + r * 0.35 ? brown[2] : brown[3]) : c)).oval(x - r * 0.35, y - r * 0.4, r * 0.3, 0.6, brown[5]); else l.oval(x - r * 0.35, y - r * 0.35, r * 0.3, 0.7, white); }, ink);

export default (w, h) => {
  const p = new Pic(w, h, bands(['#43241a', '#4f2b1e', '#5b3223', '#673a28', '#744531'], (x, y) => 1.12 - Math.hypot((x - 128) / 175, (y - 50) / 92), { soft: 0.5 }));
  // Tiles behind it, only their edges.
  for (let y = 14; y < 84; y += 17) for (let x = 0; x < w; x++) p.dot(x, y, (a, b) => mix(p.get(a, b), ink, 0.3));
  for (let j = 0; j < 5; j++) for (let x = j % 2 ? 15 : 30; x < w; x += 30) for (let y = 14 + (j - 1) * 17 + 1; y < 14 + j * 17; y++) p.dot(x, y, (a, b) => mix(p.get(a, b), ink, 0.3));
  // The table.
  p.rect(0, 84, w, 40, bands([mid[4], mid[4], mid[3], mid[3]], (x, y) => (y - 84) / 31, { soft: 0.6 })).rect(0, 84, w, 1, tan[4]).rect(0, 85, w, 1, mid[5]);
  for (let i = 0; i < 26; i++) { const x = floor(hash(i, 1, 4, 4) * w), y = 88 + floor(hash(i, 2, 4, 4) * 26); p.rect(x, y, 8 + floor(hash(i, 3, 4, 4) * 18), 1, i % 3 ? mid[2] : mid[5]); }

  // A rail with a whisk, a ladle and a spatula, and a shelf with cups.
  p.rect(59, 4, 42, 2, ink).rect(59, 4, 42, 1, mid[5]);
  part(p, (l) => l.rect(66, 6, 2, 12, tan[3]).rect(66, 6, 1, 12, tan[5]).oval(66.5, 26, 5, 8, brown[1]).ring(66.5, 26, 5, 8, steel[5]).ring(66.5, 26, 2, 8, steel[4]).line([[66, 18], [66, 34]], steel[6]), ink);
  part(p, (l) => l.rect(79, 6, 2, 20, steel[4]).oval(79.5, 29, 5, 4, steel[4]).oval(78.5, 28, 3, 1.4, steel[6]), ink);
  part(p, (l) => l.rect(92, 6, 2, 14, tan[3]).rect(92, 6, 1, 14, tan[5]).rect(89, 20, 8, 13, cream).rect(95, 20, 2, 13, shade), ink);
  part(p, (l) => l.rect(206, 44, 54, 3, tan[3]).rect(206, 44, 54, 1, tan[5]).rect(213, 47, 3, 5, mid[2]).rect(249, 47, 3, 5, mid[2]), ink);
  part(p, (l) => { l.rect(210, 30, 13, 14, tan[4]).rect(210, 30, 13, 3, tan[6]).rect(219, 33, 4, 11, tan[3]).rect(212, 35, 6, 6, cream).oval(215, 38, 1.4, 2, brown[3]); }, ink);
  for (const y of [43, 36]) part(p, (l) => l.blob([[228, y - 6], [243, y - 6], [241, y], [230, y]], cream).ring(244, y - 4, 2.4, 2, cream).rect(238, y - 5, 3, 5, shade), ink);
  part(p, (l) => l.rect(250, 26, 10, 18, steel[3]).rect(250, 26, 3, 18, steel[5]).rect(249, 24, 11, 3, steel[4]), ink);

  // The dish: its shadow, the board, what is on it, and the cream on top. One corner has been taken.
  p.oval(130, 108, 82, 5, mid[2]);
  part(p, (l) => l.poly([[48, 102], [70, 80], [212, 80], [194, 102]], steel[6]).poly([[48, 102], [194, 102], [194, 106], [48, 106]], steel[5]).poly([[194, 102], [212, 80], [212, 84], [194, 106]], steel[3]), ink);
  part(p, (l) => block(l, 63, 58, 124, 38, 12, 14, 15), ink);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 12; i++) dollop(p, 76.4 - j * 5.4 + i * 10.2, 48 + j * 6.4, 5, i > 4);
  part(p, (l) => block(l, 57, 64, 102, 38, 5, 6, 15), ink);
  for (let i = 0; i < 10; i++) dollop(p, 65.6 + i * 10.1, 60.8, 5, i > 4);

  // The sieve, the hand that taps it, and the cocoa on its way down.
  for (let i = 0; i < 44; i++) { const x = 108 + floor(hash(i, 1, 6, 2) * 36), y = 26 + floor(hash(i, 2, 6, 2) * 24); p.rect(x, y, 1, 2 + (i % 2), i % 3 ? tan[2] : tan[3]); }
  part(p, (l) => l.line([[144, 9], [170, 9]], steel[4], 3), ink);
  part(p, (l) => { l.oval(126, 9, 20, 15, (x, y) => ((x + y) % 3 === 0 || (x - y + 300) % 3 === 0 ? steel[2] : brown[3])); for (let y = 0; y < 9; y++) for (let x = 100; x < 150; x++) l.px[y * w + x] = null; l.rect(105, 7, 43, 3, steel[5]).rect(105, 7, 43, 1, white).rect(134, 9, 13, 1, steel[3]); }, ink);
  p.blob([[110, 6], [118, 2], [128, 3], [136, 2], [142, 6]], tan[2]).line([[112, 5], [119, 2], [126, 3]], tan[4]);
  part(p, (l) => l.poly([[178, 2], [186, 14], [212, 4], [214, -4], [180, -4]], cream).line([[182, 0], [189, 12]], shade, 3), ink);
  part(p, (l) => l.blob([[162, 7], [170, 4], [181, 3], [185, 11], [176, 15], [165, 14]], skin[4]).line([[165, 13], [171, 13]], skin[3], 2), ink);
  for (const x of [164, 168, 172]) p.line([[x, 8], [x, 13]], skin[2]);

  // The moka pot, just off the stove.
  p.oval(30, 101, 24, 4, mid[2]);
  part(p, (l) => l.curve([[12, 50], [2, 50], [3, 60], [8, 72]], brown[1], 4), ink);
  const face = (x0, x1) => (x) => { const t = (x - x0) / (x1 - x0); return t < 0.18 ? steel[5] : t < 0.42 ? steel[6] : t < 0.72 ? steel[4] : steel[2]; };
  part(p, (l) => l.poly([[40, 48], [49, 45], [40, 58]], steel[3]).poly([[11, 46], [41, 46], [36, 70], [16, 70]], face(12, 40)).poly([[11, 46], [41, 46], [29, 39], [23, 39]], face(12, 40)).rect(24, 34, 4, 5, brown[1]).rect(24, 34, 1, 4, mid[5]), ink);
  part(p, (l) => l.poly([[16, 74], [36, 74], [42, 100], [10, 100]], face(11, 41)).rect(13, 70, 26, 4, steel[3]).rect(13, 70, 26, 1, steel[6]), ink);
  p.rect(20, 80, 4, 2, white).oval(34, 81, 1, 1, tan[4]);
  for (const [x, y] of [[50, 40], [45, 28]]) p.curve([[x, y], [x + 4, y - 5], [x - 1, y - 11], [x + 3, y - 17]], '#a47a62', 2);

  // The slice, and a fork that has been in it.
  p.oval(230, 108, 30, 5, mid[2]);
  part(p, (l) => l.oval(229, 102, 29, 7, steel[5]).oval(229, 101, 26, 5, white).oval(230, 101, 21, 3.4, steel[6]), ink);
  part(p, (l) => block(l, 211, 74, 27, 27, 9, 10, 13.5), ink);
  for (const [x, y] of [[220, 65.4], [230, 65.4], [240, 65.4], [215, 71.4], [225, 71.4], [235, 71.4]]) dollop(p, x + 1, y, 5, true);
  part(p, (l) => l.rect(142, 110, 36, 2, steel[5]).rect(178, 109, 8, 4, steel[5]).rect(133, 109, 9, 1, steel[6]).rect(133, 111, 9, 1, steel[6]).rect(133, 113, 9, 1, steel[6]).rect(140, 109, 3, 5, steel[5]).rect(143, 112, 43, 1, steel[3]), ink);
  return p;
};
