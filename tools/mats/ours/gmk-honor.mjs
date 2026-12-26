// Our own: a rider coming home to a grey castle in the snow.
import { Pic, bands, hash } from '../kit.mjs';
import { glints, hills, part } from '../bits.mjs';

export const shows = 'A warrior on horseback coming home through the snow to a tall white castle behind its moat.';

const slate = ['#262832', '#343643', '#444653', '#5a5c69', '#74757f'], grey = ['#8e8d92', '#aaa8aa', '#c6c3c0'], cream = '#f1ece2', cream2 = '#ddd7cd', ink = '#1d1f28', rust = ['#6d3734', '#9a4a43'], horse = ['#2b2d38', '#3f414e', '#545662', '#6c6e7a'];

/** A roof with snow on it: `a` to `b` at the eaves, which turn up at the ends. */
function eaves(p, a, b, top, foot, inset) {
  const m = (a + b) / 2, up = (x) => foot - 3 * Math.abs((x - m) / ((b - a) / 2)) ** 3, xs = Array.from({ length: 13 }, (_, i) => a + ((b - a) * i) / 12);
  part(p, (l) => { l.poly([[a + inset, top], [b - inset, top], ...xs.slice().reverse().map((x) => [x, up(x)])], (x, y) => (y < up(x) - 3 ? cream : slate[(Math.round(x) % 3 === 0) ? 2 : 3])); l.line(xs.map((x) => [x, up(x)]), grey[0]); }, ink);
}
const gable = (p, x, foot, n) => part(p, (l) => l.poly([[x - n, foot], [x, foot - n * 0.9], [x + n, foot]], slate[3]).poly([[x - n + 3, foot], [x, foot - n * 0.9 + 3], [x + n - 3, foot]], cream2).line([[x - n, foot - 1], [x, foot - n * 0.9], [x + n, foot - 1]], cream, 2).rect(x - 1, foot - 3, 2, 2, slate[1]), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([slate[1], slate[2], slate[2], slate[3], slate[4]], (x, y) => y / 80, { soft: 0.6 }));
  hills(p, 52, 16, 60, (x, y, top) => (y - top < 5 + (x % 5) ? '#9b9a9f' : slate[4]), 12);
  hills(p, 66, 9, 40, (x, y, top) => (y - top < 3 ? grey[1] : grey[0]), 5);

  // The castle wall, then the keep on its stone foot, floor on floor.
  const stones = (l, x0, x1, y0, y1) => { for (let y = y0, k = 0; y < y1; y += 5, k++) for (let x = x0 - (k % 2) * 4; x < x1; x += 9) for (let v = 0; v < 4; v++) for (let u = 0; u < 8; u++) if (l.has(x + u, y + v)) l.dot(x + u, y + v, v === 0 ? grey[1] : hash(x, y, 4, 4) > 0.5 ? grey[0] : slate[4]); };
  const wall = (a, b, y) => { part(p, (l) => { l.poly([[a, y + 9], [b, y + 9], [b + 3, 96], [a - 3, 96]], slate[3]); stones(l, a - 4, b + 4, y + 10, 96); l.rect(a, y, b - a, 9, cream); for (let x = a + 5; x < b - 3; x += 9) l.rect(x, y + 3, 2, 3, slate[2]); }, ink); eaves(p, a - 3, b + 3, y - 4, y, 2); };
  wall(132, 262, 74);
  part(p, (l) => { l.poly([[172, 58], [230, 58], [236, 74], [240, 90], [162, 90], [166, 74]], slate[3]); stones(l, 160, 242, 59, 90); }, ink);
  for (const [a, b, y] of [[173, 229, 46], [178, 224, 33], [184, 218, 20], [190, 212, 9]]) {
    part(p, (l) => { l.rect(a, y, b - a, 13, (x) => (x > b - 5 ? cream2 : cream)); for (let x = a + 5; x < b - 4; x += 7) l.rect(x, y + 4, 3, 5, slate[1]).rect(x + 1, y + 4, 1, 5, grey[0]); l.rect(a, y + 11, b - a, 2, slate[4]); }, ink);
    eaves(p, a - 7, b + 7, y - 6, y + 1, y < 10 ? 10 : 6);
  }
  gable(p, 201, 46, 12); gable(p, 201, 21, 8); gable(p, 187, 34, 6); gable(p, 215, 34, 6);
  part(p, (l) => l.line([[194, 3], [208, 3]], slate[3], 2).line([[194, 3], [192, -1]], grey[1], 2).line([[208, 3], [210, -1]], grey[1], 2), ink);
  // The gate, and the lit window of somebody who is waiting.
  part(p, (l) => l.rect(140, 70, 24, 26, slate[2]).rect(144, 78, 16, 18, ink).rect(140, 70, 24, 3, grey[1]).rect(145, 79, 6, 17, slate[3]).rect(153, 79, 6, 17, slate[3]), ink);
  eaves(p, 134, 170, 62, 70, 6);
  p.rect(205, 24, 3, 5, '#f3cf8e');

  // The moat, the bridge over it, and the bank that the rider is on.
  p.rect(0, 96, w, 19, bands([slate[2], slate[1], slate[0]], (x, y) => (y - 96) / 19, { soft: 0.6 }));
  glints(p, 98, 113, [slate[4], slate[3], grey[0]], 6, { n: 60, x0: 110 });
  for (const [x, y, n] of [[176, 103, 26], [214, 108, 34], [242, 101, 22]]) p.rect(x, y, n, 3, cream2).rect(x + 2, y - 1, n - 6, 1, cream).rect(x + 1, y + 3, n - 3, 1, slate[1]);
  for (const x of [112, 126, 140]) part(p, (l) => l.rect(x, 92, 3, 14, slate[2]), ink);
  part(p, (l) => l.poly([[92, 92], [162, 88], [162, 93], [92, 98]], cream).line([[92, 98], [162, 93]], slate[4], 2), ink);
  part(p, (l) => { l.line([[96, 84], [160, 80]], slate[4], 2).line([[96, 83], [160, 79]], cream); for (const x of [96, 112, 128, 144, 158]) l.rect(x, 80 - Math.round((x - 128) / 16), 2, 12, slate[3]); }, ink);
  part(p, (l) => l.blob([[-14, 90], [20, 87], [60, 89], [92, 90], [110, 95], [118, 104], [128, 120], [-14, 126]], (x, y) => (y > 108 + 3 * Math.sin(x / 11) ? grey[2] : y > 100 + 3 * Math.sin(x / 9 + 2) ? cream2 : cream)), ink);
  // Hoof prints behind him.
  for (const [x, y] of [[2, 102], [9, 105], [15, 101], [22, 104], [27, 100]]) p.rect(x, y, 3, 1, grey[0]).rect(x, y + 1, 2, 1, slate[4]);

  // Banners along the way.
  for (const [x, y, k] of [[92, 88, 0.8], [106, 88, 0.7], [119, 87, 0.6]]) part(p, (l) => { l.rect(x, y - 58 * k, 1, 60 * k, slate[2]); for (let j = 0; j < 38 * k; j++) l.rect(x + 1, Math.round(y - 57 * k) + j, Math.round(12 * k + 1.2 * Math.sin(j / 5 + x)), 1, (u) => (u > x + 9 * k ? cream2 : cream)); l.oval(x + 6 * k, y - 46 * k, 3 * k, 3 * k, slate[2]).rect(x + 1, Math.round(y - 26 * k), Math.round(11 * k), 2, slate[2]).rect(x + 1, Math.round(y - 57 * k), Math.round(12 * k), 2, slate[2]); }, ink);

  // The horse, the rider, and the banner on his back.
  const X = 50, Y = 105, at = (...q) => q.map(([a, b]) => [X + a, Y + b]);
  p.oval(X, Y, 32, 3, grey[0]);
  const leg = (c, ...q) => part(p, (l) => l.line(at(...q), c, [6, 4, 3]).rect(X + q.at(-1)[0] - 2, Y + q.at(-1)[1] - 2, 5, 3, ink), ink);
  leg(horse[0], [15, -20], [23, -15], [21, -6]); leg(horse[0], [-13, -20], [-11, -10], [-7, -1]);
  part(p, (l) => l.curve(at([-19, -30], [-28, -26], [-29, -12]), horse[0], [4, 6, 2]), ink);
  part(p, (l) => l.line(at([-3, -36], [-11, -88]), slate[4], 2), ink);
  part(p, (l) => { for (let j = 0; j < 34; j++) l.rect(Math.round(X - 11 + j * 0.14 - 16 + 1.4 * Math.sin(j / 5)), Y - 87 + j, 17, 1, (u) => (j < 5 || j > 28 ? slate[2] : u < X - 23 + j * 0.14 ? cream : cream2)); l.oval(X - 17, Y - 71, 5, 5, slate[2]).oval(X - 17, Y - 71, 2, 2, cream); }, ink);
  part(p, (l) => l.blob(at([-22, -26], [-19, -33], [-8, -34], [6, -33], [13, -39], [19, -52], [25, -57], [31, -53], [40, -42], [38, -37], [32, -38], [27, -42], [24, -34], [20, -22], [10, -16], [-6, -15], [-17, -17]), (x, y) => (y > Y - 21 ? horse[1] : y < Y - 30 && x < X + 24 ? horse[3] : horse[2])).poly(at([24, -56], [24, -62], [28, -57]), horse[2]), ink);
  part(p, (l) => l.curve(at([8, -37], [13, -45], [18, -55], [25, -58]), horse[0], [3, 5, 4, 3]), ink);
  p.rect(X + 30, Y - 50, 2, 2, ink).rect(X + 37, Y - 41, 1, 2, ink).line(at([33, -52], [30, -42]), rust[1]).line(at([30, -42], [12, -36], [6, -38]), rust[1]);
  leg(horse[2], [16, -20], [17, -10], [16, -1]); leg(horse[2], [-16, -22], [-20, -11], [-18, -1]);
  p.line(at([20, -30], [14, -26], [8, -27]), rust[1], 2).line(at([-21, -28], [-12, -25], [-6, -27]), rust[1], 2);
  part(p, (l) => l.poly(at([-9, -35], [10, -35], [11, -21], [-8, -21]), (x, y) => (y > Y - 24 ? cream2 : rust[x > X + 3 ? 0 : 1])), ink);
  part(p, (l) => l.line(at([1, -36], [7, -27], [5, -17]), slate[2], [7, 5, 4]).rect(X + 3, Y - 17, 7, 3, grey[0]), ink);
  part(p, (l) => { l.poly(at([-7, -56], [6, -56], [8, -44], [9, -34], [-9, -34], [-8, -44]), slate[2]); for (const [y, c] of [[-53, 0], [-49, 1], [-45, 0], [-41, 1], [-37, 0]]) l.rect(X - 9, Y + y, 19, 2, c ? slate[4] : grey[0]); }, ink);
  part(p, (l) => l.line(at([4, -48], [12, -41]), slate[3], 4).oval(X + 13, Y - 40, 2, 2, cream2), ink);
  part(p, (l) => { l.poly(at([-9, -56], [0, -57], [3, -44], [-10, -43]), slate[3]); for (const y of [-53, -49, -45]) l.line(at([-9, y], [1, y - 1]), grey[1]); }, ink);
  part(p, (l) => l.rect(X - 2, Y - 64, 9, 7, '#c79a80').rect(X + 4, Y - 60, 4, 3, slate[2]), ink);
  part(p, (l) => l.poly(at([-10, -57], [-5, -66], [2, -66], [1, -57]), (x, y) => (y % 3 ? slate[3] : grey[0])).blob(at([-7, -65], [-5, -72], [1, -74], [7, -71], [9, -65], [1, -64]), (x) => (x < X - 1 ? slate[4] : slate[2])).line(at([5, -65], [12, -64]), slate[3], 2), ink);
  part(p, (l) => l.curve(at([6, -68], [12, -71], [13, -78]), cream, [2, 2, 1]).curve(at([5, -69], [5, -76], [8, -81]), cream, [2, 2, 1]), ink);
  p.rect(X + 4, Y - 62, 2, 1, ink).line(at([-5, -73], [1, -75], [4, -74]), cream).line(at([-9, -57], [-1, -58]), cream);

  // The snow, still falling.
  for (let i = 0; i < 105; i++) { const x = Math.floor(hash(i, 1, 9, 9) * w), y = Math.floor(hash(i, 2, 9, 9) * 104); if (i % 4) p.dot(x, y, cream); else p.rect(x, y, 2, 2, cream); }
  return p;
};
