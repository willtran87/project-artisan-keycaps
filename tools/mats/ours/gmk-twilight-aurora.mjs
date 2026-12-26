// Our own: the evening post, crossing a frozen lake.
import { Pic, bands, hash, mix, noise, smooth } from '../kit.mjs';
import { part, peak, stars } from '../bits.mjs';

export const shows = 'A dog sled racing over a frozen lake under green and pink northern lights, towards a hut with a lit window.';

const ink = '#1d212b', slate = ['#262a35', '#323743', '#3e4452', '#525a69', '#6d7787', '#93a0ac'], teal = ['#2f434d', '#3d5661', '#4e6b75', '#648a8e'], green = ['#568d80', '#77b39c', '#a2d6b6', '#d8f3d6'], pink = ['#7d5a78', '#a86d92', '#d489ae', '#efb4c8'], snow = ['#8fa3b0', '#b9c8cd', '#dbe5e3', '#f5f6ef'], warm = '#ffd48a';
const { sin, max, min, round, floor, PI } = Math;
const SHORE = 68;

/** A curtain of light hanging from the points of a line: bright at its foot, pink where it ends. */
function curtain(p, points, long, seed) {
  const line = smooth(points, false, 60); let last = -1;
  for (const [i, [x, y]] of line.entries()) {
    const u = round(x); if (u === last) continue; last = u;
    const t = i / line.length, n = long * (0.55 + 0.75 * noise(i / 26, seed, 2)) * (0.75 + 0.35 * hash(floor(i / 9), seed, 1, 1)) * min(1, 7 * t + 0.1, 5 * (1 - t) + 0.08);
    for (let k = 0; k < n; k++) { const v = round(y - k), s = k / n; if (v >= 0 && (s < 0.72 || (u + v) % 2) && (s < 0.88 || v % 2)) p.dot(u, v, k < 2 ? green[3] : bands([green[2], green[1], green[1], green[0], teal[3], pink[1], pink[0], pink[0]], () => s, { soft: 0.7 })(u, v)); }
    p.dot(u, y + 1, green[0]);
  }
}
/** A husky at full stretch (`far` 0) or gathered up (1). Its left foot stands at (x, y). */
function husky(p, x, y, pose, coat, front = true) {
  const at = (list) => list.map(([a, b]) => [x + a, y + b]), pale = front ? snow[3] : snow[1], low = front ? snow[2] : snow[0];
  const legs = pose ? [[[7, -9], [10, -4], [13, 0]], [[20, -9], [21, -4], [18, 0]], [[8, -9], [13, -5], [17, -2]], [[19, -9], [17, -4], [12, -2]]] : [[[8, -8], [3, -4], [0, -1]], [[19, -8], [25, -5], [28, -1]], [[7, -9], [1, -6], [-4, -3]], [[20, -9], [27, -7], [33, -4]]];
  legs.slice(0, 2).forEach((l) => part(p, (d) => d.line(at(l), low, 2.4), ink));
  part(p, (l) => l.curve(at([[5, -12], [0, -15], [0, -20], [4, -21]]), coat[3], 3.4), ink);
  const b = part(p, (l) => l.blob(at([[3, -11], [6, -15], [14, -15], [22, -16], [25, -12], [22, -7], [14, -7], [7, -7]]), coat[2]).line(at([[21, -12], [27, -18]]), coat[2], 7), ink);
  b.each((c, u, v) => (c === ink ? c : v > y - 10 || (u > x + 22 && v > y - 14) ? pale : v < y - 14 && u < x + 21 ? coat[3] : c)); p.put(b);
  legs.slice(2).forEach((l) => { part(p, (d) => d.line(at(l), pale, 2.8), ink); });
  part(p, (l) => l.poly(at([[23, -20], [24, -25], [27, -21]]), coat[2]).poly(at([[27, -21], [29, -25], [30, -20]]), coat[3]).oval(x + 27, y - 19, 4, 3.4, coat[2]).poly(at([[29, -20], [37, -18], [37, -16], [28, -15]]), pale).rect(x + 26, y - 17, 5, 2, pale), ink);
  p.dot(x + 29, y - 20, front ? '#a9d6e0' : ink).rect(x + 36, y - 18, 2, 1, ink).rect(x + 32, y - 15, 2, 2, pink[2]);
  p.line(at([[20, -16], [19, -8]]), pink[2], 2).line(at([[6, -12], [20, -12]]), pink[1]);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([slate[0], slate[1], slate[2], teal[1], teal[2], pink[0], pink[1], pink[2]], (x, y) => (y / 72) * (0.8 + 0.22 * sin((x / w) * PI)), { soft: 0.6 }));
  stars(p, 110, [snow[1], snow[3], slate[4]], 12, (x, y) => y < 44);
  // The lights: two long folds and a short one.
  curtain(p, [[-6, 20], [24, 25], [52, 16], [84, 21], [112, 13], [136, 17]], 22, 9);
  curtain(p, [[126, 38], [142, 46], [156, 36], [182, 28], [206, 38], [232, 32], [266, 20]], 34, 4);
  curtain(p, [[-6, 44], [18, 48], [40, 40], [64, 33], [88, 42], [108, 50], [130, 44]], 19, 2);

  // Mountains, with a gap where the last of the day is.
  for (const [x, wide, high, s] of [[8, 86, 30, 3], [58, 70, 20, 7], [246, 96, 33, 5], [196, 72, 21, 2], [108, 64, 11, 8], [152, 58, 9, 6]]) peak(p, x, SHORE, wide, high, [slate[1], slate[2], slate[2], slate[3], slate[3], slate[4], slate[5]], [snow[1], slate[4]], { seed: s, cap: 0.4 });
  // What is above the lake lies in it again, darker.
  const above = p.layer().put(p);
  for (let y = SHORE; y < h; y++) for (let x = 0; x < w; x++) { const c = above.get(round(x + (y % 3) - 1), max(0, round(SHORE - 3 - (y - SHORE) * 1.45))) ?? slate[1]; p.dot(x, y, mix(c, teal[0], y % 4 === 0 ? 0.62 : 0.48)); }
  p.each((c, x, y) => (y >= SHORE ? [slate[0], slate[1], teal[0], teal[1], slate[2], slate[3], teal[2], green[0], teal[3], pink[0], pink[1], '#5f6f7c'].reduce((b, k) => { const d = [1, 3, 5].reduce((s, i) => s + (parseInt(c.slice(i, i + 2), 16) - parseInt(k.slice(i, i + 2), 16)) ** 2, 0); return d < b[0] ? [d, k] : b; }, [1e9])[1] : c));
  // The far shore, its firs, and the hut that is waiting.
  p.rect(0, SHORE - 1, w, 2, snow[1]).rect(0, SHORE + 1, w, 1, slate[2]);
  for (let i = 0; i < 40; i++) { const x = i < 22 ? i * 4.4 - 3 : 196 + (i - 22) * 4.2; if (Math.abs(x - 233) > 11) { const n = 7 + ((i * 7) % 8); p.poly([[x, SHORE - n], [x + 2.6, SHORE - 1], [x - 2.6, SHORE - 1]], (u) => (u > x ? slate[0] : teal[0])).poly([[x, SHORE - n], [x + 1.6, SHORE - n * 0.5], [x - 1.6, SHORE - n * 0.5]], teal[0]); } }
  part(p, (l) => l.rect(225, 58, 16, 10, slate[2]).poly([[222, 59], [228, 51], [239, 51], [244, 59]], snow[2]).rect(222, 58, 22, 1, snow[0]).rect(236, 47, 3, 5, slate[3]).rect(228, 61, 4, 4, warm).rect(235, 61, 3, 7, slate[0]), ink);
  p.rect(227, 70, 6, 1, warm).rect(228, 73, 4, 1, warm).rect(229, 76, 3, 1, '#b99a7a');
  for (const [x, y, r] of [[239, 42, 1.6], [242, 37, 2.2], [247, 32, 2.6]]) p.oval(x, y, r, r * 0.8, slate[4]);

  // Cracks in the ice, and the snow on our side.
  for (const l of [[[0, 82], [22, 79], [48, 84], [80, 80]], [[48, 84], [60, 92]], [[126, 78], [150, 82], [186, 78], [214, 84], [260, 80]], [[186, 78], [196, 73]], [[214, 84], [206, 94]]]) p.line(l, slate[5]);
  const bank = (x) => 105 + 2.4 * sin(x / 31) + 1.4 * sin(x / 11 + 2);
  for (let x = 0; x < w; x++) for (let y = round(bank(x)); y < h; y++) p.dot(x, y, y === round(bank(x)) ? snow[3] : bands([snow[2], snow[1], snow[0]], (a, b) => (b - bank(a)) / 12, { soft: 0.6 })(x, y));
  p.rect(0, 101, w, 1, (x) => (x < 226 && x % 7 < 5 ? slate[0] : null));

  // The team in pairs, on one long line.
  const grey = [slate[0], slate[1], slate[3], slate[4]], black = [slate[0], slate[0], slate[1], slate[3]], red = ['#4a3440', '#6a4450', '#8f5f64', '#b58079'];
  for (const [x, pose, far] of [[94, 0, black], [140, 1, grey], [186, 0, red]]) husky(p, x + 8, 95, 1 - pose, far, false);
  p.line([[72, 95], [100, 93], [146, 92], [200, 91]], pink[3]);
  for (const [x, pose, near] of [[94, 0, grey], [140, 1, red], [186, 0, black]]) husky(p, x, 102, pose, near);
  // The snow they kick up.
  for (let i = 0; i < 54; i++) { const k = floor(i / 9), x = [14, 88, 100, 146, 154, 184][k] - hash(i, 1, 2, 8) * 16, y = 103 - hash(i, 2, 2, 8) ** 2 * 11; p.rect(x, y, 1 + (i % 3 === 0 ? 1 : 0), 1, snow[i % 2 ? 3 : 1]); }

  // The sled: runners, a basket, and the post in it.
  part(p, (l) => l.line([[8, 103], [68, 103], [76, 100], [80, 94]], warm, 1).line([[8, 104], [68, 104]], '#a8794f'), ink);
  for (const x of [30, 44, 58]) part(p, (l) => l.line([[x, 102], [x + 2, 95]], '#a8794f', 2), ink);
  part(p, (l) => l.line([[26, 96], [70, 94], [78, 97]], '#c99a63', 2).line([[28, 95], [22, 78], [17, 76]], '#c99a63', 2), ink);
  part(p, (l) => l.blob([[32, 95], [31, 84], [40, 80], [47, 85], [46, 94]], teal[3]).each((c, x) => (x > 42 ? teal[2] : c)).line([[37, 81], [43, 81]], ink), ink);
  part(p, (l) => l.rect(47, 82, 14, 12, pink[1]).rect(47, 82, 14, 2, pink[2]).rect(53, 82, 2, 12, snow[2]).rect(47, 87, 14, 2, snow[2]), ink);
  part(p, (l) => l.rect(62, 87, 9, 7, '#c99a63').rect(62, 87, 9, 1, warm).line([[62, 90], [70, 90]], '#a8794f'), ink);
  part(p, (l) => l.rect(64, 79, 5, 7, warm).rect(63, 78, 7, 1, slate[3]).rect(63, 86, 7, 1, slate[3]).rect(66, 76, 1, 2, slate[3]), ink);
  // The driver, on the runners at the back.
  part(p, (l) => l.line([[14, 86], [15, 94], [12, 102]], slate[2], [6, 5, 5]).line([[18, 86], [21, 94], [19, 102]], slate[3], [6, 5, 5]), ink);
  const coat = part(p, (l) => l.blob([[9, 72], [15, 68], [21, 72], [24, 88], [8, 89]], teal[3]), ink);
  coat.each((c, x, y) => (c === ink ? c : y > 86 ? snow[3] : x > 18 ? teal[2] : x < 12 ? green[1] : c)); p.put(coat);
  part(p, (l) => l.line([[16, 74], [22, 81], [21, 78]], green[0], 4).oval(21, 78, 2, 2, pink[2]), ink);
  part(p, (l) => l.oval(17, 62, 6, 6, snow[2]).oval(15, 61, 4.6, 5, teal[3]), ink);
  p.oval(19, 63, 3, 3, '#dba68c').dot(20, 62, ink).dot(18, 62, ink).rect(16, 59, 6, 1, snow[3]);
  part(p, (l) => l.curve([[17, 69], [9, 69], [2, 65], [-3, 68]], pink[2], 3).rect(12, 68, 9, 3, pink[2]), ink);
  return p;
};
