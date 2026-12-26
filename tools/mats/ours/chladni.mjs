// Our own: a plate made to sing with a fiddle bow, and the sand on it falling into line.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A woman bowing the edge of a metal plate so that the sand on it dances into a pattern, watched by a cat.';

const g = ['#1c0a11', '#331620', '#46222c', '#59303a', '#74454f', '#8f7074', '#b59d9c', '#d2c3c0', '#e6dcda', '#f8f3f0'], brass = ['#5e3a22', '#8d5e30', '#bd8a48', '#e0b770', '#f8e2ae'], ink = '#17070d', skin = '#e9b79c', dusk = '#c98a78', hair = ['#2a1218', '#4d2424', '#6e3a30'], plum = ['#3a1626', '#6a2438', '#8e3549', '#ad5160'];
const { abs, cos, hypot, PI, round, sin } = Math;

/** Where sand comes to rest on a square plate that rings, for u and v from 0 to 1: along the lines that stay still. */
const rest = (n, m, u, v, wide) => { const f = (a, b) => cos(n * PI * a) * cos(m * PI * b) - cos(m * PI * a) * cos(n * PI * b), e = 0.004, z = f(u, v); return abs(z) < wide * hypot((f(u + e, v) - z) / e, (f(u, v + e) - z) / e) + 0.03; };

export default (w, h) => {
  // A papered wall with a rail, darker away from the candles.
  const p = new Pic(w, h, bands([g[4], g[3], g[3], g[2], g[2]], (x, y) => hypot((x - 150) / 190, (y - 40) / 130), { soft: 0.4 }));
  for (let x = 6; x < w; x += 16) for (let y = (x % 32 < 16 ? 4 : 13); y < 80; y += 18) { const c = p.get(x, y), d = c === g[2] ? g[1] : c === g[3] ? g[2] : g[3]; p.poly([[x, y - 4], [x + 3, y], [x, y + 4], [x - 3, y]], d).dots([[x, y - 1], [x, y], [x, y + 1]], c); }
  p.rect(0, 80, w, 12, g[2]).rect(0, 80, w, 1, g[5]).rect(0, 82, w, 1, g[1]);

  // A curtain on the left, tied back.
  part(p, (l) => l.blob([[-6, -4], [44, -4], [38, 14], [20, 30], [7, 42], [9, 60], [14, 94], [-6, 96]], plum[2]).each((c, x, y) => { const f = (x + y * 0.32) % 9; return f < 2 ? plum[1] : f > 6.5 ? plum[3] : c; }), ink);
  part(p, (l) => l.line([[-2, 39], [4, 43], [10, 42]], brass[2], 4).line([[9, 44], [11, 54]], brass[3], 3), ink);

  // Finished plates on the wall: two square ones and a round one.
  const hung = (x, y, r, f) => { p.line([[x, y - r - 5], [x - 5, y - r]], ink).line([[x, y - r - 5], [x + 5, y - r]], ink); part(p, (l) => l.rect(x - r, y - r, r * 2 + 1, r * 2 + 1, brass[2]).rect(x - r, y - r, r * 2 + 1, 1, brass[4]).rect(x - r, y - r, 1, r * 2 + 1, brass[4]).rect(x - r + 2, y - r + 2, r * 2 - 3, r * 2 - 3, (i, j) => (f((i - x + r - 2) / (r * 2 - 4), (j - y + r - 2) / (r * 2 - 4)) ? g[8] : g[0])), ink); };
  hung(202, 26, 16, (u, v) => rest(2, 5, u, v, 0.03)); hung(243, 26, 14, (u, v) => rest(1, 4, u, v, 0.034));
  p.line([[100, 0], [95, 4]], ink).line([[100, 0], [105, 4]], ink);
  part(p, (l) => l.oval(100, 17, 13, 13, brass[2]).oval(99.4, 16.4, 12, 12, brass[4]).oval(100, 17, 11, 11, (x, y) => { const d = hypot(x - 100, y - 17), a = Math.atan2(y - 17, x - 100); return abs(d - 7) < 0.7 || abs(sin(2 * a + 0.8)) * d < 1 ? g[8] : g[0]; }), ink);

  // Two candles on a bracket, with a little light round them.
  const flame = (x, y) => { p.oval(x, y - 4, 9, 10, (i, j) => { const k = g.indexOf(p.get(i, j)); return k > 0 && k < 5 ? g[k + 1] : null; }); part(p, (l) => l.rect(x - 2, y, 4, 10, g[8]).rect(x + 1, y, 1, 10, g[6]).rect(x - 4, y + 10, 8, 2, brass[3]), ink); p.poly([[x, y - 8], [x + 2, y - 3], [x, y], [x - 2, y - 3]], brass[3]).rect(x - 1, y - 4, 2, 3, g[9]); };
  flame(178, 66); flame(188, 70);

  // The table.
  part(p, (l) => l.rect(-2, 92, 266, 8, brass[1]).rect(-2, 92, 266, 1, brass[3]).rect(-2, 98, 266, 2, brass[0]).rect(-2, 100, 266, 18, g[1]), ink);
  for (let x = -4; x < w; x += 22) p.line([[x, 101], [x + 7, 109], [x + 15, 109], [x + 22, 101]], g[3]).oval(x + 11, 109, 1.6, 1.6, brass[2]);
  for (const [x, n] of [[24, 30], [90, 44], [200, 26]]) p.rect(x, 95, n, 1, brass[2]);

  // The plate on its one foot. Its corners, then the sand by the numbers.
  part(p, (l) => l.rect(73, 70, 4, 18, brass[2]).rect(73, 70, 1, 18, brass[4]).rect(65, 88, 20, 4, brass[2]).rect(65, 88, 20, 1, brass[4]), ink);
  const A = [18, 57], B = [80, 33], C = [136, 56], D = [74, 80], det = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]);
  part(p, (l) => l.poly([A, D, C, [C[0], C[1] + 3], [D[0], D[1] + 3], [A[0], A[1] + 3]], brass[2]).poly([D, C, [C[0], C[1] + 3], [D[0], D[1] + 3]], brass[1]).poly([A, B, C, D], (x, y) => {
    const u = ((x - A[0]) * (D[1] - A[1]) - (y - A[1]) * (D[0] - A[0])) / det, v = ((B[0] - A[0]) * (y - A[1]) - (B[1] - A[1]) * (x - A[0])) / det;
    return u < 0.025 || v < 0.025 || u > 0.975 || v > 0.975 ? brass[3] : rest(3, 5, u, v, 0.02) ? g[9] : rest(3, 5, u - 0.02, v - 0.03, 0.02) ? g[5] : u + v < 0.8 ? g[2] : g[1];
  }), ink);
  // Sand still in the air.
  for (let i = 0; i < 26; i++) { const x = 34 + hash(i, 1, 4, 2) * 84, y = 31 + abs(x - 80) * 0.36 - hash(i, 2, 4, 2) * 8; p.rect(round(x), round(y), 1 + (i % 3 === 0), 1, i % 2 ? g[8] : g[7]); }

  // The one with the bow: skirt, bodice, the arm that holds the plate still, a face, the bow arm.
  part(p, (l) => l.blob([[146, 74], [168, 72], [178, 84], [184, 118], [136, 118], [140, 90]], plum[1]).each((c, x, y) => ((x - 160) * 26 / (y - 48) % 7 > 4.4 ? plum[0] : x < 148 ? plum[2] : c)), ink);
  part(p, (l) => l.line([[150, 50], [130, 53], [118, 48]], plum[2], [9, 6, 5]).line([[118, 48], [108, 46]], skin, 3).line([[110, 47], [103, 46]], skin), ink);
  part(p, (l) => l.blob([[146, 48], [152, 42], [166, 42], [173, 50], [171, 64], [168, 76], [146, 76], [147, 62]], plum[2]).each((c, x) => (x > 164 ? plum[1] : x < 150 ? plum[3] : c)).poly([[149, 45], [158, 42], [160, 48], [152, 54]], g[8]).line([[146, 75], [168, 75]], brass[2], 2), ink);
  part(p, (l) => l.rect(153, 37, 7, 7, dusk).oval(171, 23, 5, 5, hair[1]).blob([[146, 22], [148, 16], [160, 14], [165, 20], [164, 32], [157, 39], [150, 38], [146, 32], [143, 29]], skin), ink);
  part(p, (l) => l.blob([[145, 20], [149, 12], [160, 10], [168, 16], [169, 27], [164, 34], [161, 26], [156, 20]], hair[1]).curve([[150, 14], [159, 13], [165, 20]], hair[2], 2), ink);
  p.rect(148, 25, 2, 3, ink).line([[147, 22], [151, 22]], hair[0]).line([[147, 34], [151, 33]], '#a34b4b').rect(151, 30, 3, 2, '#e09a86').line([[169, 21], [173, 20]], hair[2]).oval(161, 31, 1, 1, brass[3]);
  // The bow: a stick, its hair on the corner of the plate, and the hand at its foot.
  part(p, (l) => l.line(smooth([[144, 20], [138, 44], [134, 68], [127, 96]]), brass[0], 2).poly([[125, 94], [128, 98], [123, 98]], brass[0]), null);
  p.line([[140, 22], [124, 97]], g[9]);
  part(p, (l) => l.line([[168, 50], [164, 64], [148, 52]], plum[2], [9, 8, 6]).each((c, x, y) => (y > 60 ? plum[1] : c)).rect(146, 48, 4, 6, g[8]), ink);
  part(p, (l) => l.blob([[134, 43], [138, 40], [143, 46], [145, 51], [141, 53], [136, 48]], skin).line([[137, 45], [139, 44]], dusk).line([[138, 48], [141, 47]], dusk), ink);

  // A jar of sand, a spoon, some of it spilt, and a cat with an interest in it.
  part(p, (l) => l.rect(196, 76, 15, 16, g[6]).rect(198, 82, 11, 9, brass[3]).rect(198, 82, 11, 1, brass[4]).rect(197, 77, 2, 13, g[9]).rect(195, 74, 17, 3, brass[2]), ink);
  p.blob([[188, 92], [194, 89], [198, 92]], brass[4]);
  part(p, (l) => l.line([[250, 90], [259, 86], [261, 74]], hair[0], 5).blob([[226, 92], [227, 76], [234, 68], [244, 70], [252, 80], [254, 92]], g[1]).poly([[222, 58], [220, 48], [227, 53]], g[1]).poly([[232, 53], [239, 48], [238, 59]], g[1]).oval(230, 60, 9.4, 8, g[1]), g[5]);
  p.poly([[222, 55], [222, 51], [225, 54]], plum[3]).poly([[235, 54], [237, 51], [237, 56]], plum[3]).oval(225, 60, 2, 2, brass[4]).oval(234, 60, 2, 2, brass[4]).rect(224, 59, 1, 3, ink).rect(233, 59, 1, 3, ink).rect(228, 64, 3, 1, plum[3]).line([[215, 63], [221, 64]], g[6]).line([[239, 64], [245, 63]], g[6]);
  part(p, (l) => l.line([[230, 78], [222, 86], [213, 90]], g[1], [6, 5, 4]), g[5]); p.rect(209, 90, 4, 2, brass[4]).curve([[240, 76], [246, 82], [246, 90]], g[3]);
  return p;
};
