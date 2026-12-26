// Our own: a noodle cart under the cherry trees at night, with lamps that light the flowers from below.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part, petals } from '../bits.mjs';

export const shows = 'A noodle cart at night under cherry trees, with paper lamps that light the flowers from below.';

const T = ['#1a181f', '#232128', '#2d2b33', '#3f3a41', '#52474c', '#66565a', '#7c6569', '#947678', '#b89a99', '#dcc3bd'], ink = '#121016', glow = '#ffe0a3', amber = '#efb269', ember = '#b5734d', rust = '#7d4038', skin = '#d9a88c';
const bloom = [T[3], T[5], T[7], T[8], T[9]];

/** One round clump of blossom with the light under it, and a crumbly edge between its tones. */
function puff(l, x, y, r, tones, seed = 1, up = 0.5) {
  const bumps = Math.round(r * 0.8) + 4;
  for (let j = Math.floor(y - r - 1); j <= y + r + 1; j++) for (let i = Math.floor(x - r * 1.25 - 1); i <= x + r * 1.25 + 1; i++) {
    const u = (i - x) / (r * 1.2), v = (j - y) / r, d = Math.hypot(u, v), rim = 0.9 + 0.12 * Math.abs(Math.sin(Math.atan2(v, u) * bumps * 0.5 + seed));
    if (d > rim) continue;
    const cell = hash(Math.floor((i + (j >> 1) % 2) / 2), j >> 1, seed, 3) - 0.5, t = up + v * 0.45 + cell * 0.3 - d * d * 0.1;
    l.dot(i, j, tones[Math.max(0, Math.min(4, Math.floor(t * 5)))]);
  }
}
/** A paper lamp. */
function lamp(p, x, y, rx, ry) {
  part(p, (l) => { l.oval(x, y, rx, ry, (u) => (u - x > rx * 0.45 ? ember : u - x < -rx * 0.5 ? amber : glow)); for (let j = y - ry + 2; j < y + ry; j += 3) l.rect(x - rx, j, rx * 2 + 1, 1, (u, v) => (l.has(u, v) ? (u - x > rx * 0.45 ? rust : amber) : null)); l.rect(x - rx * 0.5, y - ry - 1, rx + 1, 2, T[4]).rect(x - rx * 0.5, y + ry, rx + 1, 2, T[4]); }, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([T[0], T[0], T[1], T[1], T[2]], (x, y) => y / 82, { soft: 0.6 }));
  for (const [x, y] of [[112, 8], [118, 20], [128, 4], [106, 26], [124, 32], [131, 40]]) p.dot(x, y, T[8]);
  // The far side of the park: more trees, each with a lamp at its foot.
  for (let i = 0; i < 17; i++) puff(p, 8 + i * 16, 62 - 6 * hash(i, 1, 7, 1), 9 + 5 * hash(i, 2, 7, 1), [T[1], T[2], T[3], T[4], T[5]], i, 0.42);
  for (let i = 0; i < 17; i++) p.rect(8 + i * 16, 66, 2, 12, T[2]);
  // The ground, lighter where the lamps are.
  p.rect(0, 76, w, h, bands([T[3], T[3], T[2], T[2], T[1]], (x, y) => (y - 76) / 40, { soft: 0.6 }));
  for (const [x, y, rx, ry] of [[72, 96, 78, 13], [200, 92, 56, 10]]) p.oval(x, y, rx, ry, (u, v) => ((u + v) % 2 ? T[4] : null)).oval(x, y, rx * 0.86, ry * 0.8, T[4]).oval(x, y, rx * 0.6, ry * 0.5, T[5]);

  // Blossom that has settled, and tufts of grass at the front.
  for (let i = 0; i < 70; i++) { const x = Math.floor(hash(i, 1, 2, 9) * w), y = 80 + Math.floor(hash(i, 2, 2, 9) * 34); p.rect(x, y, 2 + (i % 3), 1, i % 3 ? T[6] : T[7]); }
  for (const i of [1, 2, 6, 11, 12, 13, 16, 18, 19, 22, 24, 25]) { const x = i * 10 + Math.floor(hash(i, 3, 2, 9) * 9); p.dots([[x, 114], [x, 113], [x + 1, 112], [x + 2, 114], [x + 2, 113], [x + 3, 111], [x + 4, 114], [x + 4, 112]], T[4]); }
  // The great tree on the right, lit by two lamps on the ground.
  part(p, (l) => l.line(smooth([[206, 90], [204, 74], [212, 58], [204, 36]]), T[5], [18, 12, 10, 8]).line(smooth([[210, 62], [232, 48], [252, 34]]), T[5], [9, 5]).line(smooth([[206, 64], [184, 52], [166, 38]]), T[5], [8, 4]).line(smooth([[202, 92], [201, 74], [208, 58]]), T[7], [4, 3, 2]).line(smooth([[212, 92], [209, 76]]), T[3], [3, 2]).line(smooth([[214, 61], [232, 51]]), T[7], 1).line(smooth([[200, 62], [184, 54]]), T[7], 1).poly([[198, 84], [214, 84], [217, 91], [226, 97], [212, 96], [206, 99], [200, 96], [187, 97], [195, 91]], T[5]).poly([[198, 84], [202, 84], [200, 93], [192, 96], [196, 91]], T[7]), ink);
  part(p, (l) => [[150, 6, 14, 0.3], [176, 2, 16, 0.3], [204, 4, 17, 0.3], [234, 2, 18, 0.3], [260, 8, 15, 0.3], [136, 16, 10, 0.36], [160, 20, 13, 0.42], [188, 20, 15, 0.45], [220, 22, 16, 0.45], [250, 26, 15, 0.45], [148, 29, 10, 0.52], [172, 34, 11, 0.6], [200, 36, 11, 0.64], [230, 38, 11, 0.6], [254, 44, 9, 0.6], [214, 46, 6, 0.7]].forEach(([x, y, r, up], i) => puff(l, x, y, r, bloom, i + x, up)), ink);
  // One more behind the cart.
  part(p, (l) => l.line(smooth([[8, 92], [10, 70], [4, 46], [12, 24]]), T[4], [12, 9, 7]).line(smooth([[4, 94], [7, 72], [1, 50]]), T[6], 2).poly([[2, 86], [15, 86], [18, 94], [26, 100], [12, 99], [8, 102], [2, 99], [-8, 101], [0, 94]], T[4]).line([[4, 86], [3, 96]], T[6], 2), ink);
  part(p, (l) => [[8, 4, 17, 0.3], [38, 0, 16, 0.3], [66, -2, 14, 0.3], [92, 0, 11, 0.34], [24, 18, 14, 0.45], [54, 14, 13, 0.45], [80, 12, 10, 0.5], [4, 28, 12, 0.55], [40, 26, 9, 0.62]].forEach(([x, y, r, up], i) => puff(l, x, y, r, bloom, i + x * 3, up)), ink);

  // The cart. Its lit inside first, then the cook, the counter, the roof.
  p.oval(72, 100, 50, 3, T[1]);
  part(p, (l) => l.rect(32, 46, 80, 28, '#8a5a3f').rect(32, 46, 80, 9, ember).rect(36, 57, 72, 1, rust).rect(36, 64, 72, 1, rust), ink);
  for (const [x, c] of [[40, T[9]], [45, rust], [50, T[9]], [92, amber], [97, T[8]], [102, amber]]) p.rect(x, 59, 3, 5, c).rect(x + 1, 58, 1, 1, c);
  part(p, (l) => l.blob([[62, 78], [63, 70], [68, 66], [76, 66], [81, 70], [82, 78]], T[9]).oval(72, 62, 5, 5, skin).rect(67, 57, 11, 3, T[9]).rect(68, 55, 9, 2, T[2]).rect(78, 57, 2, 2, T[9]), ink);
  p.dots([[70, 62], [74, 62]], ink).rect(71, 65, 3, 1, rust).rect(71, 58, 3, 1, rust);
  part(p, (l) => l.rect(26, 73, 92, 4, '#a87351').rect(26, 73, 92, 1, amber).rect(30, 77, 84, 17, rust).rect(30, 77, 84, 2, '#56292a'), ink);
  for (let x = 40; x < 112; x += 10) p.rect(x, 80, 1, 14, '#56292a');
  // Pots, bowls and steam.
  part(p, (l) => l.rect(88, 65, 17, 8, T[7]).rect(88, 65, 17, 1, T[9]).rect(100, 66, 5, 7, T[5]).rect(91, 63, 11, 2, T[8]), ink);
  for (const x of [36, 48]) part(p, (l) => l.rect(x, 69, 8, 2, T[9]).rect(x + 1, 71, 6, 2, T[8]), ink);
  for (const [x, y] of [[92, 60], [97, 58], [40, 66], [52, 66]]) p.curve([[x, y], [x + 2, y - 4], [x - 1, y - 8], [x + 1, y - 12]], T[9]);
  // The roof, with a cloth of plain strips.
  for (let i = 0; i < 9; i++) part(p, (l) => l.rect(33 + i * 9, 45, 8, 9 - (i % 2), i % 2 ? '#93493d' : rust).rect(35 + i * 9, 48, 4, 1, T[9]).rect(36 + i * 9, 50, 2, 1, T[9]), ink);
  part(p, (l) => l.poly([[20, 45], [32, 34], [112, 34], [124, 45]], (x, y) => ((x + (x > 72 ? y : -y)) % 7 < 1 ? T[3] : y < 37 ? T[7] : T[5])).rect(20, 44, 105, 2, T[6]), ink);
  // Its wheel, and a shaft to pull it by.
  part(p, (l) => l.line([[112, 84], [138, 90]], '#8a5a3f', 3), ink);
  part(p, (l) => l.ring(94, 94, 9, 9, '#a87351', 0, 2).line([[85, 94], [103, 94]], '#a87351').line([[94, 85], [94, 103]], '#a87351').line([[88, 88], [100, 100]], '#a87351').line([[100, 88], [88, 100]], '#a87351').oval(94, 94, 2, 2, amber), ink);
  // Three guests on stools, from behind.
  for (const [x, c, hair, n] of [[38, T[4], 0, 0], [56, '#5a5570', 1, 2], [76, T[6], 0, 1]]) {
    part(p, (l) => l.rect(x - 5, 99, 10, 2, '#a87351').rect(x - 4, 101, 2, 9, '#8a5a3f').rect(x + 2, 101, 2, 9, '#8a5a3f'), ink);
    part(p, (l) => l.blob([[x - 6, 99], [x - 7, 88], [x - 3, 82 - n], [x + 3, 82 - n], [x + 7, 88], [x + 6, 99]], c).oval(x, 76 - n, 4, 5, T[2]).rect(x - 3, 80 - n, 6, 2, skin), ink);
    if (hair) p.rect(x - 3, 78 - n, 6, 8, T[2]).rect(x - 3, 84 - n, 6, 1, rust);
    p.line([[x - 6, 90], [x - 5, 97]], T[8]).line([[x - 3, 72 - n], [x + 1, 71 - n]], T[4]);
  }
  lamp(p, 22, 57, 6, 8); lamp(p, 122, 57, 6, 8);

  // Lamps on a line from the roof through the tree.
  const rope = smooth([[124, 44], [146, 53], [168, 50], [190, 55], [214, 53], [238, 58], [264, 52]]);
  p.line(rope, ink);
  for (const x of [145, 167, 189, 229, 250]) { const y = Math.round(rope.reduce((b, q) => (Math.abs(q[0] - x) < Math.abs(b[0] - x) ? q : b))[1]); lamp(p, x, y + 8, 4, 5); }
  // Ground lamps, and those who came to look up.
  for (const x of [184, 226]) part(p, (l) => l.poly([[x - 5, 96], [x - 3, 90], [x + 3, 90], [x + 5, 96]], T[5]).rect(x - 3, 89, 7, 2, glow), ink);
  const folk = (x, y, c, k) => { part(p, (l) => l.rect(x, y + 6, 8, 11, c).rect(x, y + 6, 2, 11, k ? T[7] : T[8]).rect(x + 1, y + 17, 2, 6, T[2]).rect(x + 5, y + 17, 2, 6, T[2]).rect(x + 1, y, 6, 6, skin).rect(x + (k ? 3 : 0), y - 1, 5, 6, T[2]).rect(x + 1, y - 2, 6, 2, T[2]), ink); };
  folk(148, 79, '#5a5570', 0); folk(159, 81, rust, 1); folk(240, 82, T[6], 1);
  part(p, (l) => l.line([[156, 88], [163, 80]], rust, 3).oval(164, 79, 1, 1, skin), ink);
  petals(p, 60, [T[8], T[9], T[7]], 9, (x, y) => y > 46 && !(x > 24 && x < 122 && y < 100));
  return p;
};
