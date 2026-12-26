// Our own: the archive after hours. Raccoons, who come with the black bar already on.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Three raccoons going through the drawers of an archive by torchlight, with papers all over the floor.';

const g = ['#101012', '#1b1b1d', '#2a2a2c', '#3a3a3c', '#545457', '#747477', '#97989a', '#bfc0bd', '#dcdcd8', '#f1f0ea'], ink = '#0b0b0d', warm = '#f6e6b4', amber = '#d9a94e', folder = ['#7c6a48', '#a98f5f', '#cdb684'];
const { round } = Math;

/** A raccoon's head, `k` its size, looking to the front. `eyes` is where it looks: -1 left, 1 right. */
function head(p, x, y, k, eyes = 0) {
  const o = (l, a, b, r, s, c) => l.oval(x + a * k, y + b * k, r * k, s * k, c), q = (a, b) => [x + a * k, y + b * k];
  part(p, (l) => { for (const s of [-1, 1]) { o(l, s * 8, -9, 3.6, 4, g[6]); o(l, s * 8, -8.4, 1.8, 2.4, g[2]); } l.blob([q(-13, 1), q(-9, -8), q(0, -10), q(9, -8), q(13, 1), q(7, 7), q(0, 10), q(-7, 7)], g[6]); l.each((c, i, j) => (c === g[6] && i > x + 8 * k ? g[5] : c)); }, ink);
  // Pale brows, the bar over the eyes, a pale muzzle.
  p.poly([q(-11, -2), q(-4, -5), q(-1, 0), q(-11, 1)], g[9]).poly([q(11, -2), q(4, -5), q(1, 0), q(11, 1)], g[9]);
  p.blob([q(-12, 3), q(-8, -2), q(-2, -1), q(-4, 4), q(-9, 6)], g[1]).blob([q(12, 3), q(8, -2), q(2, -1), q(4, 4), q(9, 6)], g[1]);
  p.oval(x, y + 6 * k, 4 * k, 3.4 * k, g[9]).poly([q(-1, -8), q(1, -8), q(1, 2), q(-1, 2)], g[4]).oval(x, y + 4.6 * k, 1.7 * k, 1.2 * k, ink);
  for (const s of [-1, 1]) { const [a, b] = q(s * 6, 1.4).map(round); p.rect(a - 1, b - 1, 3, 3, g[9]).rect(a + eyes, b, 2 - Math.abs(eyes), 2, ink).dot(a + eyes, b, ink); }
}
/** A ringed tail through the points. */
const tail = (p, way, n) => { const s = smooth(way, false, 12); part(p, (l) => s.forEach(([x, y], i) => l.oval(x, y, n * (0.7 + 0.5 * Math.sin((i / s.length) * 3)), n * (0.7 + 0.5 * Math.sin((i / s.length) * 3)), Math.floor(i / 5) % 2 ? g[2] : g[6])), ink); };
/** A sheet of paper with lines of writing on it, some of them struck out in black. */
const sheet = (p, x, y, n, m, lean = 0, seed = 1) => part(p, (l) => { l.poly([[x, y], [x + n, y + lean], [x + n - 1, y + m + lean], [x - 1, y + m]], g[8]).line([[x, y], [x + n, y + lean]], g[9]); for (let j = 2; j < m - 1; j += 3) { const bar = hash(j, seed, 1, 1) > 0.55, k = n * (0.45 + 0.4 * hash(j, seed, 2, 1)); l.line([[x + 2, y + j], [x + 2 + k, y + j + (lean * k) / n]], bar ? g[1] : g[6]); if (bar) l.line([[x + 2, y + j + 1], [x + 2 + k, y + j + 1 + (lean * k) / n]], g[1]); } }, ink);

export default (w, h) => {
  const p = new Pic(w, h, g[1]);
  // The wall of drawers.
  const W = 26, H = 19, face = (l, x, y, lit) => { l.rect(x, y, W - 2, H - 2, lit ? g[4] : g[3]).rect(x, y, W - 2, 1, lit ? g[6] : g[4]).rect(x, y, 1, H - 2, lit ? g[5] : g[4]).rect(x + 8, y + 4, 9, 5, lit ? g[8] : g[6]).rect(x + 10, y + 6, 5, 1, g[2]).rect(x + 9, y + 11, 7, 2, lit ? g[7] : g[5]); };
  for (let c = 0; c < 10; c++) for (let r = 0; r < 5; r++) face(p, c * W + 1, r * H - 4, false);
  p.rect(0, 91, w, 24, bands([g[3], g[2]], (x, y) => (y - 91) / 24, { soft: 0.5 })).rect(0, 91, w, 1, g[5]);
  // The torch's light over them, from the raccoon on the left to the drawer on the right.
  const beam = [[82, 48], [212, 12], [260, 24], [260, 84], [206, 86], [82, 55]], step = { [g[1]]: g[2], [g[2]]: g[3], [g[3]]: g[5], [g[4]]: g[6], [g[5]]: g[7], [g[6]]: g[8] }, lit = (x, y) => step[p.get(x, y)] ?? null;
  p.poly(beam, lit);

  // Two drawers pulled out, one a step and one the place where it is.
  const open = (x, y, long, full) => { part(p, (l) => l.poly([[x, y], [x + W, y], [x + W + 5, y + long], [x - 5, y + long]], g[2]), ink); if (full) for (let i = 0; i < 5; i++) part(p, (l) => l.poly([[x - 1 - i * 0.6, y + 1 + i * 2], [x + 7, y + 1 + i * 2], [x + 9, y - 1 + i * 2], [x + W + i * 0.6, y - 1 + i * 2], [x + W + 2, y + 10 + i], [x - 3, y + 10 + i]], folder[i % 3]).rect(x + 11, y + i * 2, 8, 1, g[8]), ink); part(p, (l) => l.rect(x - 5, y + long, W + 10, H, g[5]).rect(x - 5, y + long, W + 10, 2, g[7]).rect(x + 6, y + long + 4, 14, 7, g[8]).rect(x + 9, y + long + 7, 8, 1, g[3]).rect(x + 7, y + long + 13, 12, 2, g[8]), ink); };
  open(53, 80, 7, false);
  open(209, 57, 11, true);

  // The one on the step, with the torch.
  tail(p, [[40, 82], [26, 86], [15, 78], [14, 64]], 5);
  part(p, (l) => l.blob([[40, 84], [40, 66], [46, 52], [58, 48], [68, 54], [73, 70], [73, 86], [56, 89]], g[5]).each((c, x, y) => (x > 66 ? g[4] : x < 46 ? g[6] : c)).blob([[54, 86], [52, 70], [58, 62], [66, 68], [67, 86]], g[7]), ink);
  part(p, (l) => l.oval(47, 86, 6, 3, g[3]).oval(67, 86, 6, 3, g[3]), ink);
  part(p, (l) => l.line([[64, 58], [70, 62], [75, 54]], g[4], [7, 6, 5]).oval(76, 52, 3, 3, g[2]), ink);
  part(p, (l) => l.poly([[68, 50], [78, 49], [83, 46], [83, 57], [78, 54], [68, 54]], g[3]).rect(82, 46, 3, 12, warm).line([[69, 50], [78, 49]], g[6]), ink);
  part(p, (l) => l.line([[46, 58], [40, 70], [48, 76]], g[5], [7, 6, 5]).oval(49, 76, 3, 2.4, g[2]), ink);
  head(p, 56, 38, 1.15, 1);

  // The one in the drawer, throwing paper over a shoulder.
  part(p, (l) => l.blob([[206, 66], [207, 50], [214, 42], [226, 42], [233, 50], [234, 66]], g[5]).each((c, x) => (x > 227 ? g[4] : x < 211 ? g[7] : c)).blob([[214, 66], [214, 54], [220, 50], [227, 54], [227, 66]], g[7]), ink);
  part(p, (l) => l.line([[230, 52], [240, 46], [243, 36]], g[4], [7, 6, 5]).oval(243, 34, 3, 3, g[2]), ink);
  part(p, (l) => l.rect(204, 62, 32, 6, folder[1]).rect(204, 62, 32, 1, folder[2]).rect(214, 60, 9, 3, folder[2]), ink);
  part(p, (l) => l.line([[210, 52], [203, 59], [208, 64]], g[5], [7, 6, 5]).oval(209, 64, 3, 2.4, g[2]), ink);
  head(p, 219, 31, 1.15, -1);
  sheet(p, 238, 14, 15, 18, -4, 5); sheet(p, 183, 8, 14, 17, 4, 2); sheet(p, 160, 28, 15, 18, -3, 7); sheet(p, 174, 60, 14, 16, 5, 4);

  // The one on the floor, who has found the marker pen.
  tail(p, [[150, 100], [164, 106], [178, 104], [188, 96]], 5);
  part(p, (l) => l.blob([[122, 108], [122, 92], [130, 82], [143, 82], [152, 92], [153, 108]], g[5]).each((c, x) => (x > 146 ? g[4] : x < 127 ? g[6] : c)), ink);
  head(p, 137, 76, 1.05, 0);
  sheet(p, 104, 97, 27, 16, 2, 3); p.rect(108, 104, 15, 4, g[1]);
  part(p, (l) => l.line([[145, 92], [142, 101], [132, 102]], g[4], [7, 6, 5]).oval(130, 102, 3, 2.4, g[2]), ink);
  part(p, (l) => l.line([[124, 106], [134, 94]], g[2], 4).line([[131, 98], [134, 94]], g[8], 4), ink);

  // Paper on the floor, boxes, and a mug they have brought along.
  sheet(p, 72, 101, 24, 11, -2, 8); sheet(p, 196, 101, 22, 11, 2, 9); sheet(p, 2, 103, 20, 10, 2, 6);
  part(p, (l) => l.rect(226, 92, 34, 22, folder[1]).rect(226, 92, 34, 6, folder[2]).rect(226, 98, 34, 1, folder[0]).rect(236, 102, 14, 7, g[8]).rect(239, 105, 8, 1, g[3]).rect(255, 92, 5, 22, folder[0]), ink);
  part(p, (l) => l.rect(28, 98, 28, 16, folder[0]).rect(28, 98, 28, 5, folder[1]).rect(36, 106, 12, 5, g[7]), ink);
  part(p, (l) => l.rect(38, 89, 8, 8, g[8]).rect(44, 89, 2, 8, g[6]).ring(48, 93, 2, 2, g[8]).rect(38, 91, 8, 2, amber), ink);
  return p;
};
