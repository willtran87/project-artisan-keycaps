// Our own: a book of plants that do not exist, and one of them in a pot beside it.
import { Pic, hash, shades, smooth } from '../kit.mjs';
import { keycap, part } from '../bits.mjs';

export const shows = 'An old book open at two impossible plants, and one of the two climbing out of a pot beside it.';

const page = ['#a8926f', '#c9b897', '#dacfb8', '#e4dccd', '#f1ebdf'], pen = '#6b4a35', ink = '#2a1c18', wood = ['#3a261f', '#4a3127', '#5b3e30', '#6e4d3a'], cover = shades('#7d3a2f'), brass = shades('#b67d33');
const { cos, sin, PI, round } = Math;
// The same plant twice: thin paint on the page, and alive.
const PAINT = { edge: pen, green: ['#5b7a5c', '#7f9a78', '#a3b594'], red: ['#a9564b', '#c9766a', '#dd9c8d'], blue: ['#5f7aac', '#8299c0', '#aebcd2'], gold: ['#a97b42', '#c79f64', '#dcc08d'] };
const ALIVE = { edge: ink, green: ['#2c4736', '#41634a', '#6b9166'], red: ['#8b2f30', '#c04f45', '#e58a74'], blue: ['#33497c', '#4c6aa6', '#86a4d6'], gold: ['#85571f', '#b67d33', '#e3b562'] };

/** A plant nobody can name: feet for roots, round leaves with an eye, and a scaly cup with a blue crown. (x, y) is where it leaves the ground. */
function oddity(p, x, y, k, T, feet) {
  const at = (u, v) => [x + u * k, y + v * k], stem = smooth([at(0, 0), at(-4, -14), at(4, -30), at(-2, -44), at(0, -56)]);
  part(p, (l) => { for (const [knee, foot] of feet) { l.line(smooth([at(0, -2), at(...knee), at(...foot)]), T.gold[1], [5 * k, 4 * k, 3 * k]); for (const [a, b] of [[-6, 2], [0, 4], [6, 2]]) l.line([at(...foot), at(foot[0] + a, foot[1] + b)], T.gold[1], [3 * k, 2 * k]); } }, T.edge);
  for (const [knee, foot] of feet) p.line(smooth([at(-1, -2), at(knee[0] - 1, knee[1]), at(foot[0] - 1, foot[1] - 1)]), T.gold[2]);
  part(p, (l) => l.line(stem, T.green[1], [5 * k, 4 * k, 3.4 * k]), T.edge); p.line(stem.map(([a, b]) => [a - k, b]), T.green[2]);
  for (const [u, v, s, r] of [[-3, -13, -1, 7], [-1, -20, 1, 7.5], [3, -30, -1, 6.5], [1, -38, 1, 6]]) {
    const [cx, cy] = at(u + s * (10 + r * 0.7), v - 7);
    part(p, (l) => l.curve([at(u, v), at(u + s * 6, v - 1), [cx, cy]], T.green[1], 2), T.edge);
    part(p, (l) => { for (let i = 0; i < 9; i++) { const a = (i / 9) * 2 * PI; l.oval(cx + cos(a) * r * k * 0.72, cy + sin(a) * r * k * 0.72, r * k * 0.34, r * k * 0.34, sin(a) + cos(a) > 0.3 ? T.green[0] : T.green[1]); } l.oval(cx, cy, r * k * 0.74, r * k * 0.74, T.green[1]).oval(cx - k, cy - k, r * k * 0.5, r * k * 0.5, T.green[2]); }, T.edge);
    part(p, (l) => l.oval(cx, cy, r * k * 0.3, r * k * 0.3, T.red[1]), T.edge); p.dot(cx - 1, cy - 1, T.red[2]);
  }
  // The head: spikes behind, a ball of red, the cup in front.
  for (const [a, n] of [[-0.95, 19], [0.95, 19], [-0.5, 22], [0.5, 22], [0, 24]]) part(p, (l) => { const t = (u, v) => at(u * cos(a) + v * sin(a), -62 - v * cos(a) + u * sin(a)); l.poly([t(-1, 2), t(-3.6, 11), t(0, n), t(0, 2)], T.blue[2]).poly([t(1, 2), t(3.6, 11), t(0, n), t(0, 2)], T.blue[a > 0.3 ? 0 : 1]); }, T.edge);
  part(p, (l) => l.blob([at(-10, -68), at(-5, -74), at(0, -76), at(5, -74), at(10, -68), at(0, -64)], T.red[1]).line([at(-7, -70), at(-2, -73)], T.red[2]), T.edge);
  part(p, (l) => l.blob([at(-11, -70), at(-10, -59), at(-4, -53), at(4, -53), at(10, -59), at(11, -70), at(0, -66)], (i, j) => (i > x + 5 * k ? T.gold[0] : i < x - 4 * k ? T.gold[2] : T.gold[1])), T.edge);
  for (const [u, v] of [[-6, -64], [0, -62], [6, -64], [-3, -58], [3, -58]]) p.line([at(u - 2, v - 1), at(u, v + 1), at(u + 2, v - 1)], T.gold[0]);
}

export default (w, h) => {
  // An old table of planks.
  const p = new Pic(w, h, (x, y) => wood[2 - (Math.floor(y / 23) % 2)]);
  for (let y = 0; y < h; y += 23) p.rect(0, y, w, 1, wood[0]).rect(0, y + 1, w, 1, wood[3]);
  for (let i = 0; i < 34; i++) { const x = round(hash(i, 1, 4, 4) * w), y = round(4 + hash(i, 2, 4, 4) * 108), n = 10 + round(hash(i, 3, 4, 4) * 22); if (y % 23 > 3) p.rect(x, y, n, 1, wood[i % 2 ? 0 : 3]); }
  // Candle light on it.
  p.oval(14, 40, 46, 34, (x, y) => ((x + y) % 2 ? wood[3] : null)).oval(14, 40, 33, 25, wood[3]);

  // The book: its cover, the edges of its leaves, then the two pages that bend into the middle.
  p.poly([[34, 12], [206, 12], [210, 113], [38, 113]], wood[0]);
  part(p, (l) => l.rect(31, 7, 172, 102, cover[3]).rect(31, 7, 172, 2, cover[5]).rect(31, 107, 172, 2, cover[1]), ink);
  const edgeY = (x) => { const d = Math.abs(x - 117) / 82; return round(5 - 4 * sin(Math.min(1, d) * PI * 0.62) + 4 * Math.max(0, 1 - d * 5)); };
  for (let x = 35; x < 200; x++) { const t = edgeY(x), side = Math.abs(x - 117); for (let y = 6 + t; y < 105 + t * 0.4; y++) p.dot(x, y, y > 99 + t * 0.4 ? (round(y - t * 0.4) % 2 ? page[1] : page[3]) : side < 3 ? page[0] : side < 7 ? (side < 5 || (x + y) % 2 ? page[1] : page[2]) : side < 13 ? (side < 10 || (x + y) % 2 ? page[2] : page[3]) : x > 117 ? page[4] : page[3]); p.dot(x, 5 + t, ink).dot(x, round(105 + t * 0.4), ink); }
  p.rect(34, 7, 1, 98, ink).rect(200, 7, 1, 98, ink).rect(117, 12, 1, 92, pen);
  for (const [x, y, r] of [[44, 16, 3], [190, 92, 4], [128, 94, 2]]) p.oval(x, y, r, r * 0.7, page[2]);

  // Lines of a script that says nothing at all.
  const line = (x, y, n, i) => { for (let k = 0; k < n; ) { const long = 4 + Math.floor(hash(k, i, 6, 2) * 6); for (let j = 0; j < long && k + j < n; j++) { const s = hash(k + j, i, 7, 2); if (j % 2 === 0) p.dot(x + k + j, y, pen).dot(x + k + j, y + 1, pen); else p.dot(x + k + j, y + (s > 0.5 ? 0 : 1), pen); if (s > 0.86) p.dot(x + k + j, y - 1, pen).dot(x + k + j, y - 2, pen); if (s < 0.1) p.dot(x + k + j, y + 2, pen); } k += long + 2; } };
  [[39, 14, 22], [39, 19, 19], [39, 24, 20], [39, 29, 15], [91, 15, 18], [91, 20, 16], [91, 25, 18], [39, 82, 15], [39, 87, 17], [39, 92, 15], [92, 84, 17], [92, 89, 14], [92, 94, 17]].forEach(([x, y, n], i) => line(x, y, n, i));
  [[124, 14, 24], [124, 19, 20], [178, 60, 18], [178, 65, 16], [178, 70, 18], [178, 75, 12], [124, 84, 14], [124, 89, 16]].forEach(([x, y, n], i) => line(x, y, n, i + 20));

  // On the left page: the plant with feet.
  oddity(p, 74, 83, 0.92, PAINT, [[[-5, 5], [-12, 13]], [[6, 5], [11, 13]]]);

  // On the right page: one root, three stems, wheels for flowers, and leaves in two colours.
  const T = PAINT;
  for (const [a, b, c] of [[[152, 80], [140, 60], [138, 42]], [[153, 80], [156, 50], [152, 28]], [[155, 80], [168, 62], [176, 46]]]) part(p, (l) => l.line(smooth([a, b, c]), T.green[1], 2), T.edge);
  for (const [x, y, a, n, c] of [[150, 66, 0.5, 17, 0], [147, 70, 2.5, 18, 1], [157, 58, -0.25, 15, 1], [154, 46, 3.3, 13, 0], [141, 56, 3.5, 13, 0], [170, 60, 0.6, 12, 0]]) { const at = (u, v) => [x + cos(a) * u - sin(a) * v, y + sin(a) * u + cos(a) * v]; part(p, (l) => l.poly([at(0, 0), at(n * 0.3, -3.6), at(n * 0.7, -3), at(n, 0)], T.green[2]).poly([at(0, 0), at(n, 0), at(n * 0.7, 3), at(n * 0.3, 3.6)], c ? T.blue[1] : T.red[1]), T.edge); p.line([at(0, 0), at(n * 0.9, 0)], T.edge); }
  for (const [x, y, r, t] of [[137, 38, 9, 0.2], [152, 22, 11, 0], [178, 40, 10, 0.4]]) {
    part(p, (l) => { for (let i = 0; i < 10; i++) { const a = t + (i / 10) * 2 * PI; l.line([[x, y], [x + cos(a) * r, y + sin(a) * r]], i % 2 ? T.red[1] : T.blue[1], [2, 4, 3]); } }, T.edge);
    part(p, (l) => l.oval(x, y, r * 0.42, r * 0.42, T.gold[1]).oval(x - 1, y - 1, r * 0.2, r * 0.2, T.gold[2]), T.edge);
  }
  part(p, (l) => l.poly([[142, 79], [166, 79], [166, 84], [161, 84], [161, 89], [147, 89], [147, 84], [142, 84]], T.gold[1]).rect(142, 79, 25, 1, T.gold[2]).rect(147, 88, 15, 2, T.gold[0]), T.edge);
  for (const [a, b, c] of [[[148, 90], [142, 92], [138, 97]], [[152, 90], [151, 94], [147, 98]], [[156, 90], [158, 94], [163, 98]], [[160, 90], [167, 92], [172, 97]]]) { p.line(smooth([a, b, c]), T.gold[0]); part(p, (l) => l.oval(c[0], c[1], 1.4, 1.4, T.red[1]), T.edge); }

  // Left of the book: a candle, an ink bottle and a quill.
  p.oval(18, 66, 16, 4, wood[0]);
  part(p, (l) => l.oval(14, 61, 14, 5, brass[4]).oval(14, 60, 10, 3, brass[2]).line([[2, 60], [-4, 56]], brass[4], 3), ink);
  part(p, (l) => l.rect(9, 36, 11, 24, page[4]).rect(16, 36, 4, 24, page[2]).line([[10, 38], [10, 46]], '#ffffff', 2).line([[18, 37], [18, 50]], page[3], 2).oval(14, 36, 5, 1.4, page[3]), ink);
  p.rect(14, 32, 1, 4, ink); part(p, (l) => l.blob([[14, 14], [18, 24], [18, 30], [14, 34], [10, 30], [11, 23]], '#e3b562').blob([[14, 22], [16, 28], [14, 33], [12, 28]], '#fff3cf'), '#b67d33');
  part(p, (l) => l.poly([[6, 92], [22, 92], [25, 97], [25, 109], [3, 109], [3, 97]], ALIVE.blue[0]).rect(3, 97, 4, 12, ALIVE.blue[1]).rect(9, 87, 10, 5, ALIVE.blue[1]).rect(8, 86, 12, 2, ALIVE.blue[2]).rect(8, 100, 12, 5, page[3]), ink);
  part(p, (l) => l.blob([[15, 88], [16, 78], [22, 69], [30, 65], [28, 74], [21, 82], [17, 88]], page[4]).line([[23, 80], [29, 70]], page[1], 2), ink); p.line(smooth([[14, 89], [18, 79], [27, 68]]), pen);

  // Right of it: the pot, and the plant that has had enough of it.
  p.oval(234, 111, 22, 3, wood[0]);
  part(p, (l) => l.poly([[216, 88], [248, 88], [243, 112], [221, 112]], (x) => (x < 224 ? '#d98a6a' : x > 238 ? '#8f4330' : '#b8603f')).rect(213, 83, 38, 6, '#c9714e').rect(213, 83, 38, 1, '#e5a481').rect(243, 84, 8, 5, '#8f4330'), ink);
  p.rect(216, 82, 32, 2, ink); for (let x = 219; x < 246; x += 5) p.rect(x, 98 + (x % 2), 3, 2, '#e5a481');
  oddity(p, 231, 82, 0.92, ALIVE, [[[-10, -4], [-17, 13]], [[10, 0], [15, 17]]]);
  // A keycap keeps the page from turning.
  p.rect(182, 104, 18, 2, page[1]); keycap(p, 183, 90, 16, shades('#4c6aa6'), ink); p.dots([[189, 93], [190, 92], [191, 93], [190, 94], [192, 95], [193, 94], [189, 95]], page[4]);
  return p;
};
