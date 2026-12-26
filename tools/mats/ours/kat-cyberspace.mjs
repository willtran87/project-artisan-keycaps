// Our own: a whale of green screen light, over a city that keeps its lights in purple.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A whale made of green screen light swimming over a dark city with purple neon in its streets.';

const g = ['#040806', '#060a08', '#0a1a12', '#0a2619', '#0d4a2b', '#0e7b44', '#2fb866', '#8af0a4', '#dcffe0'], v = ['#150a24', '#2a1248', '#54209a', '#8f3fe0', '#d08bff'], ink = g[0];

export default (w, h) => {
  const p = new Pic(w, h, bands([g[1], g[1], g[2], g[2], g[3], v[0], v[1]], (x, y) => y / 100, { soft: 0.6 }));
  // Rays of light from the surface, very faint, and rows of small squares that rise like bubbles.
  for (const x of [34, 92, 178, 232]) p.poly([[x, -1], [x + 16, -1], [x - 12, 66], [x - 40, 66]], (a, b) => (p.get(a, b) === g[1] ? g[2] : p.get(a, b) === g[2] && (a + b) % 2 ? g[3] : null));

  // The far towers, without an outline.
  for (let i = 0, x = -4; x < w; i++) { const a = 8 + Math.floor(hash(i, 1, 4, 4) * 9), top = 62 + Math.floor(hash(i, 2, 4, 4) * 20) - (x > 200 || x < 40 ? 8 : 0); p.rect(x, top, a, h, v[0]).rect(x, top, a, 1, v[1]); for (let y = top + 3; y < 100; y += 4) for (let u = x + 2; u < x + a - 1; u += 3) if (hash(u, y, 4, 1) > 0.6) p.dot(u, y, hash(u, y, 1, 1) > 0.5 ? g[4] : v[2]); x += a + 1; }

  // The whale. Its back and belly are two lines, and the light goes in rings round it between them.
  const top = smooth([[36, 47], [41, 32], [58, 20], [86, 13], [116, 14], [146, 21], [172, 28], [192, 30], [208, 26]], false, 12), low = smooth([[36, 47], [44, 58], [62, 65], [90, 67], [118, 62], [146, 52], [172, 41], [192, 35], [208, 30]], false, 12);
  const at = (t, k) => { const i = Math.min(top.length - 1, Math.round(t * (top.length - 1))); return [top[i][0] + (low[i][0] - top[i][0]) * k, top[i][1] + (low[i][1] - top[i][1]) * k]; };
  const mouth = smooth([[36, 47], [46, 47], [58, 50], [68, 47], [74, 42]]);
  // The tail, behind, and the far fin.
  part(p, (l) => l.blob([[204, 27], [214, 20], [226, 6], [240, 3], [234, 16], [222, 27], [236, 30], [248, 42], [236, 43], [220, 37], [206, 32]], g[4]).each((c, x, y) => (y < 14 || (y > 28 && y < 32) ? g[5] : c)).line([[208, 29], [222, 20], [236, 6]], g[6]).line([[212, 30], [228, 33], [243, 41]], g[6]), g[7]);
  part(p, (l) => l.blob([[104, 58], [116, 60], [130, 72], [136, 80], [122, 77], [108, 68]], g[3]), g[5]);
  const body = part(p, (l) => l.poly([...top, ...low.slice().reverse()], bands([g[5], g[4], g[4], g[3], g[3]], (x, y) => (y - 13 - Math.max(0, x - 110) * 0.16) / 46, { soft: 0.5 })), g[7]);
  const on = (x, y, c) => body.has(x, y) && body.get(x, y) !== g[7] && p.dot(x, y, c);
  for (let i = 0; i < 9; i++) for (let k = 0; k <= 40; k++) { const t = 0.36 + i * 0.07, [x, y] = at(t, k / 40); on(Math.round(x + 5 * Math.sin((k / 40) * Math.PI)), Math.round(y), k < 20 ? g[6] : g[5]); }
  for (const k of [0.22, 0.45, 0.68]) for (let i = 0; i <= 300; i++) { const t = 0.35 + (i / 300) * 0.62, [x, y] = at(t, k); on(Math.round(x), Math.round(y), k < 0.4 ? g[6] : g[5]); }
  // Its throat, with folds, lighter than the rest.
  const jaw = [...mouth, ...smooth([[74, 42], [84, 45], [98, 53], [112, 63]])], line = (list, x) => list.find((q) => q[0] >= x)?.[1] ?? 70;
  for (let x = 38; x < 112; x++) for (let y = Math.ceil(line(jaw, x)); y < line(low, x); y++) on(x, y, g[7]);
  for (const k of [0.2, 0.4, 0.6, 0.8]) p.line(Array.from({ length: 74 }, (_, i) => [38 + i, line(jaw, 38 + i) + (line(low, 38 + i) - line(jaw, 38 + i)) * k]).filter(([x], i) => i > 3 && x < 106), g[5]);
  p.line(mouth, ink).line(mouth.map(([x, y]) => [x, y + 1]), g[8]);
  p.oval(68, 38, 3, 2, ink).dot(67, 37, g[8]).dot(68, 37, g[8]).curve([[63, 35], [68, 33], [74, 36]], g[7]);
  for (const [x, y] of [[46, 36], [51, 34], [48, 40], [55, 31], [60, 28], [54, 38]]) p.dot(x, y, g[7]);
  // The near fin, and the breath of it.
  part(p, (l) => l.blob([[82, 56], [94, 55], [104, 68], [106, 84], [102, 92], [92, 82], [84, 69]], g[4]).line([[88, 60], [96, 72], [101, 86]], g[6]).line([[86, 63], [91, 74], [97, 83]], g[5]), g[7]);
  for (const [x, y, n] of [[84, 8, 2], [81, 4, 2], [88, 3, 3], [77, 0, 2], [92, 8, 1], [30, 40, 2], [24, 36, 3], [27, 29, 2], [19, 28, 2], [22, 20, 1], [15, 19, 2], [17, 12, 1]]) p.rect(x, y, n, n, n > 2 ? g[6] : g[5]).dot(x, y, g[7]);

  // A calf keeps close.
  part(p, (l) => l.blob([[150, 66], [156, 60], [168, 58], [180, 61], [189, 61], [196, 56], [198, 62], [201, 68], [192, 65], [178, 69], [162, 73], [152, 71]], g[4]).each((c, x, y) => (y > 67 - (x - 150) * 0.05 && x < 180 ? g[6] : y < 61 && x < 180 ? g[5] : c)).blob([[166, 70], [172, 70], [176, 79], [170, 77]], g[5]), g[7]);
  p.rect(158, 65, 2, 1, ink).line([[151, 68], [158, 69]], ink);

  // Roofs close by, with neon along their edges and signs that spell nothing.
  const tower = (x, y, a, c, lit) => { part(p, (l) => l.rect(x, y, a, h - y, g[1]).rect(x, y, a, 1, c).rect(x, y, 1, h - y, c).rect(x + a - 4, y + 1, 4, h, v[0]), ink); for (let j = y + 4; j < h; j += 5) for (let i = x + 3; i < x + a - 5; i += 4) if (hash(i, j, lit, 2) > 0.45) p.rect(i, j, 2, 2, hash(i, j, 3, lit) > 0.7 ? v[3] : g[hash(i, j, 7, lit) > 0.5 ? 5 : 4]); };
  tower(-3, 72, 22, v[3], 1); tower(22, 88, 20, g[5], 2); tower(45, 80, 18, v[2], 3); tower(66, 97, 24, v[3], 4); tower(112, 92, 22, g[5], 6); tower(137, 86, 17, v[3], 7); tower(157, 96, 26, v[2], 8); tower(186, 82, 18, v[3], 9); tower(207, 90, 20, g[5], 10); tower(230, 66, 18, v[3], 11); tower(250, 84, 14, v[2], 12);
  part(p, (l) => l.rect(92, 88, 18, 40, g[1]).poly([[90, 88], [101, 76], [112, 88]], v[1]).line([[90, 88], [101, 77], [112, 88]], v[4]), ink); p.rect(101, 64, 1, 12, v[3]).rect(100, 63, 3, 1, v[4]).dot(101, 61, v[4]);
  for (const [x, y, n] of [[13, 80, 5], [196, 88, 5], [240, 74, 7]]) { part(p, (l) => l.rect(x, y, 7, n * 4 + 2, v[1]).rect(x, y, 7, 1, v[4]).rect(x, y + n * 4 + 1, 7, 1, v[4]).rect(x, y, 1, n * 4 + 2, v[4]).rect(x + 6, y, 1, n * 4 + 2, v[4]), ink); for (let i = 0; i < n; i++) p.rect(x + 2, y + 2 + i * 4, 3, i % 3 ? 1 : 3, v[4]).rect(x + 2, y + 4 + i * 4, i % 3 ? 3 : 1, 1, i % 2 ? g[7] : v[3]); }
  // The street between them, far below, and somebody on a roof who has seen it all.
  p.rect(0, 111, w, 4, (x, y) => (p.get(x, y) === g[1] || p.get(x, y) === v[0] ? (y === 111 ? v[3] : v[2]) : null));
  part(p, (l) => l.rect(172, 87, 4, 5, v[3]).rect(172, 83, 4, 4, v[4]).rect(172, 83, 4, 1, v[2]).line([[176, 88], [180, 84]], v[3]).rect(172, 92, 1, 4, v[2]).rect(175, 92, 1, 4, v[2]), ink);
  return p;
};
