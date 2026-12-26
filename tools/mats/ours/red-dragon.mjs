// Our own: a dragon dance in an old Chinese street on the night of the new year.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Eight dancers running a long red dragon through an old street at new year, after a golden ball.';

const night = ['#1e0d12', '#2b1216', '#3a1a1c', '#4f2526', '#6b3230'], red = shades('#e92b25'), grey = shades('#5c5458'), gold = shades('#c59854'), ink = '#160709', warm = '#ffe08a', cream = '#f6e6c8', skin = '#e8b48a', wood = shades('#7d3a2e');

/** Where the dragon's back goes, from its tail to its neck. */
const LINE = smooth([[17, 27], [18, 39], [30, 49], [50, 40], [68, 27], [90, 34], [110, 50], [132, 50], [150, 34], [170, 26], [186, 38], [204, 46]], false, 60);

/** A house front with a tiled roof that turns up at the ends. */
function house(p, a, b, top, tone, windows) {
  const m = (a + b) / 2, eave = (x) => top + 13 - 6 * Math.abs((x - m) / ((b - a) / 2)) ** 3, xs = Array.from({ length: 17 }, (_, i) => a + ((b - a) * i) / 16);
  part(p, (l) => l.rect(a + 6, top + 10, b - a - 12, 90, tone[1]).rect(a + 6, top + 10, b - a - 12, 5, tone[0]), ink);
  for (let x = a + 11, k = 0; x < b - 16; x += 14, k++) part(p, (l) => { l.rect(x, top + 20, 10, 14, windows[k % windows.length]); for (const d of [3, 6]) l.rect(x + d, top + 20, 1, 14, tone[0]); for (const d of [4, 9]) l.rect(x, top + 20 + d, 10, 1, tone[0]); }, ink);
  part(p, (l) => { l.poly([[a + 12, top], [b - 12, top], ...xs.slice().reverse().map((x) => [x, eave(x)])], (x) => ((x - a) % 4 === 0 ? grey[1] : (x - a) % 4 === 1 ? grey[4] : grey[3])); l.line(xs.map((x) => [x, eave(x)]), grey[5]); }, ink);
  part(p, (l) => l.line([[a + 8, top - 3], [a + 13, top], [b - 13, top], [b - 8, top - 3]], grey[2], 2), ink);
}

/** A round lantern with a tassel, hanging from (x, y). */
const lamp = (p, x, y, r) => { p.rect(x, y, 1, 3, ink); part(p, (l) => l.oval(x, y + 3 + r * 0.8, r, r * 0.8, (u, v) => (Math.hypot(u - x, v - y - 3 - r * 0.8) < r * 0.45 ? warm : (u - x) % 3 === 0 ? red[3] : u > x + r * 0.4 ? red[3] : red[5])).rect(x - 2, y + 2, 5, 1, gold[4]).rect(x - 2, Math.round(y + 3 + r * 1.6), 5, 1, gold[4]), ink); p.rect(x, Math.round(y + 5 + r * 1.6), 1, 4, gold[5]); };

/** Somebody running to the right with a pole up to (px, py). */
function dancer(p, x, foot, px, py, i, pole = gold[4]) {
  const s = i % 2 ? 1 : -1, coat = i % 2 ? gold : grey, y = foot;
  p.oval(x, foot + 1, 11, 1.6, night[1]);
  p.line([[x + 5, y - 17], [px, py]], ink, 4).line([[x + 5, y - 17], [px, py]], pole, 2);
  part(p, (l) => l.line([[x - 1, y - 13], [x + 5 * s, y - 7], [x + 8 * s - 3, y - 1]], red[2], [5, 4, 3]).line([[x + 1, y - 13], [x - 4 * s, y - 7], [x - 7 * s, y - 2]], red[3], [5, 4, 3]), ink);
  part(p, (l) => l.rect(x + 8 * s - 4, y - 2, 6, 2, cream).rect(x - 7 * s - 2, y - 3, 6, 2, cream), ink);
  part(p, (l) => l.poly([[x - 4, y - 26], [x + 5, y - 26], [x + 5, y - 12], [x - 6, y - 12]], (u) => coat[u > x + 2 ? 3 : u < x - 3 ? 5 : 4]).rect(x - 6, y - 16, 11, 2, red[4]), ink);
  part(p, (l) => l.oval(x + 1, y - 30, 4, 4, skin).rect(x - 3, y - 34, 8, 3, red[4]).rect(x - 3, y - 32, 2, 4, ink).line([[x - 4, y - 32], [x - 8, y - 30]], red[4], 2), ink);
  p.dot(x + 4, y - 30, ink);
  part(p, (l) => l.line([[x - 1, y - 23], [x + 3, y - 18], [x + 6, y - 19]], coat[5], 3).rect(x + 6, y - 20, 2, 3, skin), ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([night[0], night[1], night[2], night[3], night[4]], (x, y) => y / 74, { soft: 0.6 }));
  stars(p, 40, [gold[5], cream, gold[2]], 9, (x, y) => y < 18);
  // Fireworks far off.
  for (const [x, y, r, c] of [[110, 13, 11, gold[5]], [177, 13, 9, red[5]]]) for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI, at = (k) => [x + r * k * Math.cos(a), y + r * k * Math.sin(a)]; p.line([at(0.45), at(0.75)], c).dot(...at(1), c); }
  // The street: a gate tower in the middle, houses on both sides.
  const lit = [warm, '#e7a24f', night[1]], tone = [night[2], night[3]];
  house(p, 104, 178, 24, [night[1], night[3]], lit); house(p, 118, 164, 8, [night[1], night[3]], [lit[1], lit[0]]);
  house(p, -14, 66, 36, tone, [lit[1], lit[2], lit[0]]); house(p, 58, 114, 42, tone, [lit[0], lit[1]]); house(p, 168, 226, 40, tone, [lit[2], lit[0]]); house(p, 214, 276, 32, tone, [lit[0], lit[1], lit[0]]);
  // The people who came to look, a dark row with a few lit heads.
  for (let x = 2; x < w; x += 7) { const y = 80 + hash(x, 1, 5, 5) * 4, c = hash(x, 2, 5, 5) > 0.55 ? night[4] : night[2]; p.oval(x, y, 3, 3, c).rect(x - 4, Math.round(y) + 4, 9, 14, c); }
  p.rect(0, 90, w, 25, bands([grey[3], grey[2], grey[1]], (x, y) => (y - 90) / 25, { soft: 0.6 })).rect(0, 90, w, 1, ink);
  for (let j = 0; j < 4; j++) for (let x = (j % 2) * 13; x < w; x += 26) p.rect(x, 93 + j * 6, 1, 5, grey[1]).rect(x + 1, 92 + j * 6, 24, 1, grey[j < 1 ? 4 : 3]);
  // Strings of lanterns over the street.
  for (const [a, b, y, d] of [[-8, 104, 6, 9], [168, 270, 4, 10]]) { const f = (x) => y + d * Math.sin(((x - a) / (b - a)) * Math.PI); p.line(Array.from({ length: 20 }, (_, i) => a + ((b - a) * i) / 19).map((x) => [x, f(x)]), ink); for (let x = a + (a < 0 ? 52 : 16); x < b - 8; x += 21) lamp(p, x, Math.round(f(x)), 5); }

  // The dancers behind their poles.
  const men = [[13, 0.12], [38, 0.24], [64, 0.36], [92, 0.49], [118, 0.6], [146, 0.73], [174, 0.86]];
  for (const [i, [x, t]] of men.entries()) { const [u, v] = LINE[Math.round(t * (LINE.length - 1))]; dancer(p, x, 106 + (i % 2) * 5, u, v + 4, i); }

  // The dragon: fins on its back, scales, and a gold belly.
  const n = LINE.length, body = p.layer(), fin = p.layer();
  let s = 0, next = 38;
  LINE.forEach(([x, y], i) => {
    const [a, b] = [LINE[Math.max(0, i - 6)], LINE[Math.min(n - 1, i + 6)]], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / d, ny = -(b[0] - a[0]) / d, r = 3 + 6 * Math.min(1, i / (n * 0.3));
    if (i) s += Math.hypot(x - LINE[i - 1][0], y - LINE[i - 1][1]);
    if (s > next && i < n - 90) { next += 11; const e = (k, m) => [x + nx * k + (ny * m), y + ny * k - nx * m]; fin.poly([e(r - 2, -5), e(r + 6, 6), e(r - 2, 5)], gold[5]).line([e(r - 2, 5), e(r + 6, 6)], gold[3]); }
    for (let k = -r; k <= r; k += 0.3) { const j = Math.floor((r - k) / 3), q = Math.floor(s + (j % 2) * 3) % 6, m = ((r - k) % 3) / 3; body.dot(x + nx * k, y + ny * k, k < -r * 0.45 ? (Math.floor(s) % 5 === 0 ? gold[1] : k < -r * 0.8 ? gold[3] : gold[5]) : k > r * 0.8 ? red[5] : q === 0 || (m > 0.66 && q > 3) ? red[2] : k < 0 ? red[3] : red[4]); }
  });
  part(p, (l) => l.put(fin), ink); part(p, (l) => l.put(body), ink);
  // Its tail, like a flame.
  part(p, (l) => l.poly([[13, 34], [6, 29], [1, 18], [8, 22], [7, 8], [14, 17], [19, 5], [21, 18], [31, 14], [26, 26], [22, 34]], gold[4]).poly([[15, 34], [10, 27], [11, 18], [15, 24], [19, 14], [20, 25], [24, 22], [21, 33]], gold[5]).poly([[16, 36], [14, 30], [17, 25], [20, 31], [20, 36]], red[5]), ink);

  // The head: mane, horns, jaws, eye, whiskers.
  const at = (...q) => q.map(([a, b]) => [208 + a, 44 + b]);
  part(p, (l) => { l.poly(at([2, -16], [-10, -30], [-8, -20], [-22, -24], [-13, -13], [-27, -10], [-14, -4], [-26, 6], [-13, 5], [-18, 18], [-6, 11], [-2, 20], [6, 10]), gold[4]).poly(at([0, -12], [-9, -19], [-8, -12], [-17, -11], [-10, -5], [-17, 3], [-8, 3], [-9, 11], [0, 8]), gold[2]); }, ink);
  part(p, (l) => l.curve(at([2, -16], [-3, -27], [-12, -33]), cream, [4, 3, 1]).line(at([-2, -25], [3, -33]), cream, 2).curve(at([10, -16], [8, -27], [1, -36]), cream, [4, 3, 1]).line(at([8, -26], [14, -33]), cream, 2), ink);
  part(p, (l) => l.poly(at([-2, 0], [24, -2], [26, 12], [0, 14]), '#5d0f18'), ink);
  part(p, (l) => l.curve(at([2, 9], [14, 9], [22, 5], [29, 8]), '#ff8a7a', [4, 4, 3, 1]), ink);
  part(p, (l) => l.blob(at([-9, 0], [-1, 5], [4, 12], [16, 14], [25, 10], [27, 14], [18, 20], [4, 19], [-7, 12]), (x, y) => (y > 60 ? red[2] : red[3])), ink);
  part(p, (l) => { for (const [a, b] of [[8, 13], [15, 14], [22, 12]]) l.poly(at([a - 2, b], [a, b - 5], [a + 2, b]), cream); }, ink);
  part(p, (l) => l.blob(at([-10, 2], [-11, -10], [-3, -18], [8, -17], [14, -11], [23, -12], [28, -15], [34, -12], [35, -5], [30, 0], [16, 1], [6, 4]), (x, y) => (y < 31 ? red[5] : y > 42 || x < 201 ? red[3] : red[4])), ink);
  part(p, (l) => { for (const [a, b, d] of [[12, 1, 5], [20, 0, 6], [28, 0, 7]]) l.poly(at([a - 2, b], [a, b + d], [a + 2, b]), cream); }, ink);
  p.line(at([10, 0], [32, -1]), gold[5]).rect(236, 32, 3, 2, ink).curve(at([16, -8], [24, -8], [27, -10]), red[2]);
  part(p, (l) => l.oval(214, 35, 6, 6, gold[5]).oval(215, 35, 4, 4, '#fffbea'), ink); p.rect(216, 34, 3, 4, ink);
  part(p, (l) => l.poly(at([-4, -14], [2, -20], [14, -18], [18, -13], [10, -15], [2, -13]), gold[5]), ink);
  p.curve(at([32, -4], [40, 2], [38, 12], [44, 18]), gold[5]).curve(at([28, -14], [36, -22], [44, -20]), gold[5]);
  part(p, (l) => { for (const [a, b] of [[4, 18], [9, 19], [14, 19]]) l.curve(at([a, b], [a - 2, b + 7], [a - 6, b + 12]), cream, [3, 2, 1]); }, ink);

  // The one in front with the golden ball.
  dancer(p, 232, 110, 246, 26, 7, wood[4]);
  part(p, (l) => l.oval(247, 20, 7, 7, (x, y) => (Math.hypot(x - 244, y - 17) < 3 ? '#fffbea' : x + y > 271 ? gold[3] : warm)), ink); p.curve([[241, 21], [247, 24], [253, 20]], gold[3]);
  for (const [x, y] of [[236, 14], [258, 12], [257, 30], [247, 9]]) p.rect(x, y, 2, 1, warm);
  // Red paper from the firecrackers.
  for (let i = 0; i < 44; i++) { const x = Math.floor(hash(i, 3, 5, 5) * w), y = 92 + Math.floor(hash(i, 4, 5, 5) * 22); p.rect(x, y, 2, 1, i % 4 ? red[4] : gold[5]); }
  return p;
};
