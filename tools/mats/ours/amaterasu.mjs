// Our own: the morning when the sun came out of her cave again, because of the noise.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Gold light spilling from a cave as its stone door rolls back, a mirror in a tree, and roosters crowing.';

const cream = '#f2eeea', pale = '#ecd7b1', gold = shades('#c8963c'), red = shades('#b0141c'), rock = ['#2c0b10', '#45121a', '#641a22', '#852830', '#a63f41', '#d98a8a'], ink = '#2a0a0e', leaf = ['#2f3a26', '#4a5a35', '#6f7f48'], glow = '#fffbee';

/** A rooster in full voice, facing right, with its feet at (x, y). About 58 dots tall when `k` is 1. */
function rooster(p, x, y, k, tail) {
  const at = (...q) => q.map(([a, b]) => [x + a * k, y + b * k]);
  for (const [i, c] of [[0, 1], [1, 2], [2, 3], [3, 2]]) part(p, (l) => l.curve(at([-9, -20], [-17 - i * 2, -40 + i * 5], [-27 - i * 1.5, -42 + i * 8], [-33, -28 + i * 8]), tail[c], [6 * k, 6 * k, 5 * k, 1.5]), ink);
  part(p, (l) => l.line(at([-1, -12], [-2, -1]), gold[4], Math.max(1, 2 * k)).line(at([6, -12], [7, -1]), gold[4], Math.max(1, 2 * k)).line(at([-5, 0], [3, 0]), gold[4]).line(at([4, 0], [12, 0]), gold[4]), ink);
  part(p, (l) => l.poly(at([2, -52], [0, -60], [5, -57], [6, -63], [9, -57], [13, -60], [12, -52]), red[4]).blob(at([12, -47], [15, -45], [14, -39], [11, -41]), red[4]), ink);
  part(p, (l) => l.poly(at([12, -53], [20, -57], [14, -49]), gold[5]).poly(at([13, -49], [19, -50], [12, -46]), gold[3]), ink);
  part(p, (l) => {
    l.blob(at([-15, -27], [-11, -14], [0, -9], [11, -13], [15, -25], [14, -38], [14, -50], [8, -55], [3, -51], [1, -40], [-5, -30]), (u, v) => (v > y - 15 * k ? pale : cream));
    for (let i = 0; i < 6; i++) l.line(at([1 + i * 2.4, -34 + (i % 2) * 2], [i * 2.8 - 2, -26 + (i % 2) * 3]), gold[i % 2 ? 4 : 5], Math.max(1, 1.6 * k));
    l.blob(at([-12, -24], [-3, -27], [5, -22], [0, -16], [-9, -17]), gold[4]).line(at([-10, -21], [2, -21]), gold[2]).line(at([-8, -19], [-1, -18]), gold[2]);
  }, ink);
  p.rect(Math.round(x + 9 * k), Math.round(y - 51 * k), k > 0.7 ? 2 : 1, k > 0.7 ? 2 : 1, ink);
}

export default (w, h) => {
  const cx = 194, cy = 62, p = new Pic(w, h, cream);
  // The rays, wider and paler the farther they go.
  p.all((x, y) => { const a = Math.atan2(y - cy, x - cx) / Math.PI * 26, d = Math.hypot(x - cx, (y - cy) * 1.2), odd = Math.floor(a + 60) % 2; return d < 48 ? glow : odd ? (d < 100 ? '#f6dfa8' : d < 104 && (x + y) % 2 ? '#f6dfa8' : pale) : d < 74 ? glow : d < 78 && (x + y) % 2 ? glow : cream; });
  // Hills, then the riverbed where everybody met.
  p.poly([[0, 78], [20, 70], [46, 76], [70, 72], [100, 80], [130, 78], [180, 84], [180, 92], [0, 92]], '#e6c48a');
  p.poly([[0, 88], [40, 84], [90, 88], [140, 86], [260, 90], [260, 115], [0, 115]], bands([gold[5], gold[4], gold[4], gold[3]], (x, y) => (y - 86) / 29, { soft: 0.6 }));
  for (let i = 0; i < 42; i++) { const x = Math.floor(hash(i, 1, 3, 3) * 170), y = 92 + Math.floor(hash(i, 2, 3, 3) * 21); p.rect(x, y, 3 + (i % 3) * 2, 1, i % 3 ? gold[2] : pale); }

  // Light on the ground, all the way to the tree.
  p.poly([[176, 91], [120, 92], [58, 101], [104, 108], [176, 108]], (x, y) => (x > 104 || (x > 98 && (x + y) % 2) ? '#f6dfa8' : pale));

  // The rock, with the cave in it.
  const face = part(p, (l) => l.poly([[262, -2], [160, -2], [166, 10], [158, 20], [164, 32], [156, 46], [160, 62], [152, 78], [156, 92], [146, 104], [150, 118], [262, 118]], rock[2]), ink);
  for (let i = 0; i < 40; i++) { const x = 150 + hash(i, 3, 3, 3) * 106, y = hash(i, 4, 3, 3) * 112, n = 6 + hash(i, 5, 3, 3) * 9; const q = [[x, y], [x + n, y - 3], [x + n * 1.5, y + 4], [x + n * 0.8, y + 10], [x - 2, y + 7]]; if (q.every(([a, b]) => face.has(Math.round(a), Math.round(b)) || a > 259)) p.poly(q, rock[i % 3 ? 1 : 3]).line([q[0], q[1]], rock[3]); }
  part(p, (l) => l.oval(202, 64, 35, 41, glow).each((c, x, y) => (y > 101 ? null : c)), gold[4]);
  p.ring(202, 64, 37, 43, red[3], 0, 1);
  // The stone door, with a straw rope and white paper on it.
  const door = part(p, (l) => l.oval(218, 66, 33, 38, (x, y) => { const d = Math.hypot((x - 206) / 33, (y - 50) / 38); return rock[d < 0.45 ? 4 : d < 0.95 ? 3 : d < 1.3 ? 2 : 1]; }), ink);
  p.ring(218, 66, 32, 37, (x) => (x < 206 ? gold[5] : null));
  for (const pts of [[[204, 40], [210, 48], [206, 56]], [[232, 84], [238, 92], [234, 98]], [[226, 36], [232, 42]], [[196, 82], [202, 88], [200, 94]]]) p.line(pts, rock[1]);
  const rope = Array.from({ length: 23 }, (_, i) => [186 + i * 2.95, 60 + 9 * Math.sin((i / 22) * Math.PI)]);
  part(p, (l) => l.line(rope, (x, y) => gold[(x + y) % 5 < 2 ? 3 : 5], 5).each((c, x, y) => (door.has(x, y) ? c : null)), ink);
  for (const x of [198, 212, 226, 240]) { const y = 65 + Math.round(6 * Math.sin(((x - 186) / 65) * Math.PI)); part(p, (l) => l.rect(x, y, 4, 5, cream).rect(x + 3, y + 5, 4, 5, cream).rect(x, y + 10, 4, 5, pale), ink); }

  // The tree, and what they hung in it: a mirror, beads and paper.
  part(p, (l) => l.poly([[74, 104], [82, 94], [84, 84], [90, 84], [92, 95], [99, 104], [90, 101], [85, 104], [82, 101]], rock[2]).curve([[87, 98], [87, 80], [84, 62], [88, 40]], rock[2], [7, 5, 4, 3]).curve([[86, 66], [74, 52], [66, 46]], rock[2], [3, 2]).curve([[86, 58], [100, 46], [112, 42]], rock[2], [3, 2]), ink);
  part(p, (l) => { for (const [x, y, r] of [[88, 24, 17], [68, 34, 13], [108, 32, 14], [78, 14, 12], [100, 15, 12], [58, 43, 8], [119, 41, 8]]) l.oval(x, y, r, r * 0.75, leaf[1]); }, ink);
  for (let i = 0; i < 60; i++) { const x = 54 + Math.floor(hash(i, 6, 3, 3) * 68), y = 4 + Math.floor(hash(i, 7, 3, 3) * 42); if (p.get(x, y) === leaf[1] && p.get(x + 4, y + 2) === leaf[1]) p.dots([[x, y + 1], [x + 1, y], [x + 2, y], [x + 3, y + 1], [x + 2, y + 1], [x + 1, y + 1]], leaf[i % 2 ? 2 : 0]); }
  p.line([[106, 42], [106, 52]], ink);
  part(p, (l) => l.oval(106, 61, 9, 9, gold[3]).oval(106, 61, 7, 7, glow).each((c, x, y) => (c === glow && x + y > 171 ? '#f6dfa8' : c)), ink);
  p.line([[102, 62], [107, 57]], gold[4]).line([[103, 64], [109, 58]], gold[4]);
  for (const [x, y, n] of [[66, 44, 6], [76, 46, 5]]) for (let i = 0; i < n; i++) p.rect(x, y + i * 4, 3, 3, i % 2 ? gold[4] : red[4]).rect(x, y + i * 4 + 3, 3, 1, ink);

  // The tub that was danced on, upside down.
  p.oval(134, 107, 18, 2, gold[2]);
  part(p, (l) => l.poly([[117, 90], [143, 90], [146, 106], [114, 106]], (x) => (x % 6 === 0 ? rock[2] : gold[x < 124 ? 4 : x > 138 ? 2 : 3])).rect(114, 100, 33, 2, rock[3]).rect(116, 93, 29, 2, rock[3]).rect(117, 89, 27, 2, gold[5]), ink);
  rooster(p, 34, 110, 1, [rock[0], rock[2], red[3], red[4]]);
  rooster(p, 168, 111, 0.5, [rock[0], rock[2], red[3], red[4]]);
  return p;
};
