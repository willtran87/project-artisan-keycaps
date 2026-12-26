// Our own: a clearing among tall mushrooms at dusk, where everybody has come to see an egg hatch.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Small round creatures of the wood waiting at dusk around a big speckled egg that has begun to crack.';

const ink = '#0b1f3f', blue = shades('#1272b8'), leaf = shades('#0a6b3c'), lilac = shades('#b9a8dc'), sky = shades('#5aa3e0'), pink = shades('#ef5f9a'), cream = '#fdf3dc', gold = '#ffd66b';

/** A mushroom as big as a house: a stem, the gills under its cap, and spots that follow the curve. */
function mushroom(p, x, foot, high, r, cap, stem, edge, home = false) {
  const top = foot - high, dome = r * 0.62, under = top + dome;
  part(p, (l) => { l.poly([[x - r * 0.2, under - 2], [x + r * 0.2, under - 2], [x + r * 0.27, foot], [x - r * 0.27, foot]], (u) => (u < x - r * 0.08 ? stem[2] : u > x + r * 0.12 ? stem[0] : stem[1])); }, edge);
  if (home) { part(p, (l) => l.oval(x, foot - 8, 4, 5, '#8a4f3d').rect(x - 4, foot - 8, 9, 9, '#8a4f3d').rect(x, foot - 13, 1, 13, '#6b3a30').dot(x + 2, foot - 5, gold), edge); part(p, (l) => l.oval(x, foot - 22, 3, 3, gold).rect(x, foot - 25, 1, 7, edge).rect(x - 3, foot - 22, 7, 1, edge), edge); }
  part(p, (l) => {
    l.oval(x, under, r, r * 0.18, cap[1]);
    for (let i = -r + 3; i < r; i += 5) l.line([[x + i * 0.4, under - 1], [x + i, under + r * 0.16 * Math.sqrt(Math.max(0, 1 - (i / r) ** 2))]], cap[0]);
    for (let y = Math.floor(top); y <= under; y++) for (let i = Math.floor(-r); i <= r; i++) if ((i / r) ** 2 + ((under - y) / dome) ** 2 <= 0.985) { const lit = (i / r + 0.35) ** 2 + ((under - y) / dome - 0.55) ** 2; l.dot(x + i, y, lit < 0.12 ? cap[5] : lit < 0.75 ? cap[4] : cap[3]); }
    for (const [a, b, n] of [[-0.62, 0.3, 0.13], [-0.25, 0.66, 0.15], [0.12, 0.28, 0.17], [0.4, 0.68, 0.11], [0.68, 0.24, 0.12]]) l.oval(x + a * r, under - b * dome, r * n, r * n * 0.66, (u, v) => (l.has(u, v) ? (u > x + (a + n * 0.4) * r ? cap[6] : cream) : null));
  }, edge);
}
/** Eyes, cheeks and a mouth. `mood`: o is amazed, u is pleased, z is asleep. */
const face = (p, x, y, gap, mood = 'u', blush = pink[5]) => {
  for (const s of [-1, 1]) { const u = Math.round(x + s * gap); if (mood === 'z') p.rect(u - 1, y, 3, 1, ink); else p.rect(u, y - 1, 2, 3, ink).dot(u, y - 1, '#ffffff'); p.rect(u + (s < 0 ? -2 : 2), y + 3, 2, 1, blush); }
  if (mood === 'o') p.rect(x, y + 3, 2, 2, ink); else if (mood === 'u') p.dots([[x - 1, y + 2], [x, y + 3], [x + 1, y + 3], [x + 2, y + 2]], ink); else p.rect(x, y + 3, 2, 1, ink);
};
/** A round body, paler on its front. */
const body = (p, points, t, belly) => part(p, (l) => { l.blob(points, t[4]); const xs = points.map((q) => q[0]), ys = points.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y1 = Math.max(...ys), y0 = Math.min(...ys); l.each((c, x, y) => (x > x1 - (x1 - x0) * 0.17 || y > y1 - 2 ? t[3] : x < x0 + (x1 - x0) * 0.3 && y < y0 + (y1 - y0) * 0.3 ? t[5] : c)); if (belly) l.oval((x0 + x1) / 2, y1 - (y1 - y0) * 0.2, (x1 - x0) * 0.27, (y1 - y0) * 0.17, belly); }, ink);
const feet = (p, x, y, gap, c) => part(p, (l) => l.oval(x - gap, y, 2.6, 1.6, c).oval(x + gap, y, 2.6, 1.6, c), ink);

/** Merge the shades that are nearest to each other, the rarer into the commoner, until `n` are left. */
function fewer(p, n) {
  const list = p.colours().map(([c]) => c), rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), to = {};
  while (list.length > n) { let best = [1e9]; list.forEach((a, i) => list.slice(0, i).forEach((b) => { const x = rgb(a), y = rgb(b), d = x.reduce((s, v, k) => s + (v - y[k]) ** 2, 0); if (d < best[0]) best = [d, i, b]; })); to[list[best[1]]] = best[2]; list.splice(best[1], 1); }
  return p.each((c) => { while (to[c]) c = to[c]; return c; });
}

export default (w, h) => {
  const p = new Pic(w, h, bands(['#0f3f7e', '#1f5a9c', '#4b7fc0', '#8d9cd6', lilac[4], '#e2b9dc', '#f6c3d2'], (x, y) => y / 70, { soft: 0.6 }));
  for (const [x, y] of [[62, 9], [88, 17], [120, 7], [133, 22], [160, 12], [100, 28]]) p.dot(x, y, cream);
  p.oval(108, 15, 7, 7, cream).oval(111, 13, 7, 7, (x, y) => (y < 9 ? '#0f3f7e' : y < 11 && (x + y) % 2 ? '#0f3f7e' : '#1f5a9c'));
  // Far mushrooms, no more than shapes, and the edge of the wood.
  const dim = (c) => [c, c, c, c, c, c, c];
  for (const [x, foot, n, r, c] of [[70, 76, 40, 15, '#7f8bcd'], [128, 76, 34, 12, '#8d9cd6'], [164, 76, 46, 17, '#7f8bcd'], [98, 78, 24, 10, '#6a7ec4'], [146, 80, 26, 11, '#5a72b8']]) p.rect(x - 1, foot - n + 5, 4, n, c).poly(Array.from({ length: 19 }, (_, i) => [x + 0.5 - r * Math.cos((i / 18) * Math.PI), foot - n + r * 0.6 - r * 0.62 * Math.sin((i / 18) * Math.PI)]), c);
  hillsOf(p, 72, dim('#4a7fa8')[0], 3, 34); hillsOf(p, 78, leaf[4], 7, 46);
  p.rect(0, 84, w, h, bands([leaf[4], leaf[4], leaf[3], leaf[2]], (x, y) => (y - 82) / 33, { soft: 0.6 }));

  // Two houses.
  mushroom(p, 26, 88, 74, 40, lilac, [lilac[2], cream, '#ffffff'], ink, true);
  mushroom(p, 226, 90, 82, 44, pink, [lilac[2], cream, '#ffffff'], ink, true);
  mushroom(p, 182, 86, 36, 17, sky, [sky[2], cream, '#ffffff'], ink);
  mushroom(p, 60, 84, 22, 10, pink, [lilac[2], cream, '#ffffff'], ink);

  // Tufts and small flowers.
  for (let i = 0; i < 70; i++) { const x = Math.floor(hash(i, 1, 6, 3) * w), y = 88 + Math.floor(hash(i, 2, 6, 3) * 26); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 3 ? leaf[2] : leaf[5]); if (i % 6 === 0) p.rect(x, y - 4, 2, 2, [pink[5], cream, gold][i % 3]); }

  // The egg in its nest.
  p.oval(100, 109, 34, 4, leaf[1]);
  part(p, (l) => l.blob([[100, 48], [111, 57], [119, 76], [117, 92], [108, 101], [92, 101], [83, 92], [81, 76], [89, 57]], cream).each((c, x, y) => (x > 112 - (y - 76) ** 2 * 0.004 || y > 97 ? '#dcc7d6' : x < 91 && y < 70 ? '#ffffff' : c)), ink);
  for (const [x, y, a, b, c] of [[91, 80, 4, 3, blue[5]], [106, 87, 5, 4, blue[5]], [96, 93, 3, 2, pink[5]], [110, 72, 3, 3, pink[5]], [87, 90, 2, 2, sky[5]], [98, 60, 3, 2, sky[5]]]) p.oval(x, y, a, b, c);
  p.line([[84, 71], [89, 67], [92, 73], [98, 66], [102, 73], [107, 67], [111, 74], [116, 69]], ink, 1).line([[98, 66], [100, 60], [97, 57]], ink).line([[107, 67], [109, 62]], ink);
  // Whoever is in there is looking out.
  part(p, (l) => l.poly([[92, 73], [98, 66], [102, 73], [101, 77], [94, 77]], ink)); p.rect(95, 72, 2, 2, '#ffffff').rect(98, 72, 2, 2, '#ffffff');
  part(p, (l) => { for (let i = 0; i < 15; i++) { const x = 78 + i * 3.2, y = 98 + 2.5 * Math.sin(i * 2.1) + Math.abs(i - 8) * -0.35; l.line([[x - 6, y + 8 - (i % 3) * 2], [x + 6, y - 2 + (i % 4) * 2]], ['#a06a48', '#c98f63', '#8a4f3d'][i % 3], 3); } l.blob([[72, 101], [100, 104], [130, 101], [124, 109], [100, 112], [77, 109]], '#a06a48'); for (let i = 0; i < 13; i++) l.line([[76 + i * 4, 108 - (i % 3)], [82 + i * 4, 103 + (i % 2) * 3]], i % 2 ? '#c98f63' : '#6b3a30'); }, ink);

  // Everybody. On the left: one with twigs on its head, and one that came with its cup.
  const shadow = (x, y, n) => p.oval(x, y, n, 2, leaf[1]);
  shadow(20, 111, 15); feet(p, 20, 110, 5, blue[5]);
  part(p, (l) => l.line([[15, 86], [12, 79], [7, 76]], '#8a4f3d', 2).line([[12, 80], [13, 75]], '#8a4f3d', 2).line([[26, 86], [29, 79], [34, 76]], '#8a4f3d', 2).line([[29, 80], [28, 75]], '#8a4f3d', 2), ink);
  body(p, [[20, 83], [28, 88], [32, 100], [28, 109], [12, 109], [8, 100], [12, 88]], sky, cream);
  face(p, 22, 93, 5, 'o');
  shadow(54, 105, 13); feet(p, 54, 104, 4, pink[4]);
  body(p, [[54, 84], [63, 88], [66, 96], [62, 103], [46, 103], [42, 96], [45, 88]], pink, null);
  part(p, (l) => l.rect(47, 77, 14, 7, cream).rect(47, 77, 14, 1, '#ffffff').rect(47, 80, 14, 2, sky[4]).rect(58, 77, 3, 7, '#dcc7d6').rect(49, 84, 10, 2, cream).rect(62, 78, 2, 1, cream).rect(63, 78, 1, 4, cream).rect(62, 82, 1, 1, cream), ink);
  face(p, 56, 94, 5, 'u', lilac[4]);
  // On the right: three who are too short on their own.
  shadow(148, 108, 11); feet(p, 148, 107, 4, lilac[4]);
  body(p, [[148, 94], [156, 97], [158, 102], [154, 107], [142, 107], [138, 102], [140, 97]], lilac, null); face(p, 146, 101, 4, 'z');
  body(p, [[147, 82], [154, 85], [156, 90], [152, 95], [142, 95], [138, 90], [140, 85]], sky, null); face(p, 145, 89, 4, 'u');
  body(p, [[148, 70], [154, 73], [156, 78], [152, 83], [143, 83], [139, 78], [141, 73]], pink, null); face(p, 146, 77, 4, 'o', lilac[4]);
  p.curve([[148, 69], [148, 65], [151, 63]], ink); part(p, (l) => l.oval(152, 62, 2, 2, gold), ink);
  // The one with the lantern, who had to bring somebody small.
  shadow(196, 110, 18); feet(p, 196, 109, 7, blue[4]);
  body(p, [[196, 79], [208, 83], [213, 95], [210, 107], [182, 107], [179, 95], [184, 83]], blue, null);
  part(p, (l) => l.curve([[187, 82], [180, 84], [178, 93]], blue[3], [5, 6, 7]).curve([[205, 82], [213, 84], [215, 93]], blue[3], [5, 6, 7]), ink);
  part(p, (l) => l.curve([[196, 80], [195, 75], [190, 73]], leaf[5], [2, 3, 1]).curve([[196, 80], [198, 74], [203, 73]], leaf[4], [2, 3, 1]), ink);
  part(p, (l) => l.curve([[182, 99], [196, 102], [210, 99]], pink[4], 4).line([[203, 101], [205, 107]], pink[3], 4).rect(203, 107, 5, 1, cream), ink);
  face(p, 194, 90, 7, 'o');
  part(p, (l) => l.rect(175, 73, 2, 37, '#8a4f3d').rect(170, 73, 6, 1, '#8a4f3d'), ink); part(p, (l) => l.rect(167, 77, 7, 8, gold).rect(169, 78, 2, 6, '#ffffff').rect(166, 76, 9, 1, '#6b3a30').rect(166, 85, 9, 1, '#6b3a30').rect(170, 74, 1, 2, '#6b3a30'), ink); part(p, (l) => l.oval(178, 95, 3, 3, blue[4]), ink);
  // And one who has been waiting since the morning.
  shadow(240, 111, 18);
  body(p, [[228, 100], [238, 96], [250, 98], [256, 105], [252, 110], [228, 110], [223, 105]], lilac, null);
  part(p, (l) => l.poly([[224, 101], [236, 95], [246, 90], [250, 93], [240, 99]], pink[4]).line([[232, 98], [236, 101]], cream, 2).line([[239, 94], [242, 98]], cream, 2).oval(251, 92, 2, 2, cream), ink);
  face(p, 232, 105, 4, 'z'); part(p, (l) => l.oval(244, 109, 3, 2, lilac[5]), ink);
  return fewer(p, 45);
};

/** A soft line of bushes. */
function hillsOf(p, y, c, seed, long) { for (let i = 0; i * long * 0.4 < p.w + long; i++) p.oval(i * long * 0.4, y + 8 * hash(i, seed, 1, 1), long * 0.36, long * 0.24, c); p.rect(0, y + 6, p.w, p.h, c); }
