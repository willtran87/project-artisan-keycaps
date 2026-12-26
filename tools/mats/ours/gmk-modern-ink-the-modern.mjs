// Our own: a modern house at night with one red chair in it, and a pine done with a wide brush.
import { Pic, hash, noise, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A white house with a glass wall by a dark pool at night, one red chair inside and a pine by the moon.';

const g = ['#0b0b0c', '#131313', '#1c1c1e', '#28282b', '#3a3a3e', '#57575b', '#808084', '#b2b2b2', '#d6d6d4', '#f2f2f2'], red = ['#6d1218', '#b8232a', '#e35a52'], glow = ['#c6c6c3', '#e2e2de', '#f2f2f2'];
const { floor, hypot, round, sin } = Math;

/** A stroke of a dry brush: solid where it starts, and split into hairs where it ends. */
function brush(p, points, wide, c, seed = 1) {
  const path = smooth(points, false, 50), n = path.length;
  path.forEach(([x, y], i) => {
    const [a, b] = path[Math.max(0, i - 1)], [e, f] = path[Math.min(n - 1, i + 1)], d = hypot(e - a, f - b) || 1, nx = -(f - b) / d, ny = (e - a) / d, t = i / n;
    for (let k = -wide / 2; k <= wide / 2; k += 0.5) if (t < 0.45 + 0.6 * hash(round(k), seed, 5, 5)) p.dot(x + nx * k, y + ny * k, c);
  });
}

export default (w, h) => {
  // The sky: washes of nearly black.
  const p = new Pic(w, h, (x, y) => { const n = noise((x + y * 0.8) / 46, (y - x * 0.25) / 15, 7); return n > 0.68 ? g[3] : n > 0.5 ? g[2] : g[1]; });

  // The moon, and a cloud drawn over it in two strokes.
  p.oval(47, 33, 21, 21, g[9]).oval(47, 33, 21, 21, (x, y) => (hypot(x - 41, y - 27) > 20.5 ? g[8] : null));
  for (const [x, y, r] of [[38, 24, 3], [55, 38, 4], [44, 43, 2]]) p.oval(x, y, r, r * 0.8, g[8]);
  brush(p, [[108, 47], [74, 44], [44, 47], [14, 44]], 5, g[3], 3);

  // Hills behind the house.
  for (let x = 0; x < w; x++) { const top = round(72 - 9 * sin((x + 20) / 52) - 3 * sin(x / 17)); for (let y = top; y < 92; y++) p.dot(x, y, y === top ? g[4] : g[0]); }

  // The house, on its own layer, for the pool. First the room behind the glass.
  const house = p.layer();
  house.rect(112, 45, 132, 38, glow[1]).rect(112, 45, 132, 3, glow[0]).rect(112, 76, 132, 7, g[7]).rect(112, 76, 132, 1, g[6]);
  for (let x = 116; x < 244; x += 11) house.line([[x, 77], [x - 4, 82]], g[6]);
  // The picture on its wall is most of what is in there.
  part(house, (l) => l.rect(172, 49, 44, 22, g[9]), g[1]);
  const art = house.layer().rect(172, 49, 44, 22, g[9]);
  const ground = art.layer().put(art);
  brush(art, [[175, 66], [184, 55], [196, 52], [205, 60], [211, 68]], 5, g[1], 2); brush(art, [[180, 53], [190, 63], [206, 66]], 3, g[5], 4); brush(art, [[214, 52], [208, 55], [204, 64]], 3, g[4], 9);
  house.put(art, 0, 0, { only: (x, y) => ground.has(x, y) });
  // The chair and the lamp that leans over it.
  house.oval(150, 80, 15, 1.4, g[6]);
  part(house, (l) => l.blob([[137, 58], [142, 56], [147, 68], [161, 68], [163, 73], [145, 75]], red[1]).line([[138, 58], [145, 72]], red[2]).line([[148, 69], [160, 69]], red[2]).line([[147, 74], [161, 74]], red[0]), g[0]);
  house.line([[146, 76], [142, 81]], g[0]).line([[158, 76], [162, 81]], g[0]);
  house.curve([[121, 81], [122, 60], [133, 49], [146, 51]], g[1]).rect(118, 81, 7, 1, g[1]).poly([[141, 54], [144, 49], [149, 49], [152, 54]], g[1]).rect(143, 54, 7, 1, '#ffffff');
  // Somebody looking at the picture, and a cat looking at them.
  part(house, (l) => l.rect(223, 68, 2, 12, g[2]).rect(227, 68, 2, 12, g[2]).poly([[223, 57], [229, 57], [231, 61], [231, 72], [221, 72], [221, 61]], (x) => (x > 227 ? g[4] : g[5])).line([[222, 62], [226, 68], [230, 62]], g[3]).rect(225, 55, 2, 3, g[7]).oval(225.5, 52, 2.2, 2.6, g[2]), g[0]);
  part(house, (l) => l.oval(208, 78, 3, 3, g[2]).rect(209, 72, 4, 4, g[2]).dot(209, 71, g[2]).dot(212, 71, g[2]).line([[205, 80], [201, 78]], g[2]), null);
  // The frame of the glass, and a shine on it.
  for (const x of [112, 134, 166, 218, 243]) house.rect(x, 45, 1, 38, g[1]);
  for (const x of [114]) for (const s of [0, 4]) house.line([[x + s, 74], [x + s + 14, 46]], s ? glow[2] : '#ffffff');
  // Slabs: roof, floor, and the box on top with its one long window.
  part(house, (l) => l.rect(96, 39, 164, 6, g[9]).rect(96, 43, 164, 2, g[7]).rect(104, 83, 156, 4, g[8]).rect(104, 85, 156, 2, g[6]), g[0]);
  part(house, (l) => l.rect(176, 13, 72, 26, g[9]).rect(240, 13, 8, 26, g[7]).rect(176, 13, 72, 2, '#ffffff'), g[0]);
  part(house, (l) => l.rect(184, 20, 40, 11, glow[1]).rect(184, 20, 40, 2, glow[0]), g[1]);
  house.rect(203, 20, 1, 11, g[1]).rect(212, 24, 5, 7, g[4]).oval(214, 22, 2, 2, g[4]).rect(188, 26, 9, 5, g[7]).rect(190, 23, 5, 3, g[5]);
  part(house, (l) => l.rect(100, 45, 4, 38, g[8]).rect(103, 45, 1, 38, g[6]).rect(248, 45, 12, 38, g[8]).rect(248, 45, 2, 38, g[6]), g[0]);
  for (const y of [52, 60, 68, 76]) house.rect(250, y, 10, 1, g[7]);
  p.put(house);

  // The bank, the edge of the pool, and the house again in the water.
  p.rect(0, 87, w, 28, g[0]);
  const edge = (y) => 92 - (y - 91) * 1.5;
  for (let y = 91; y < h; y++) for (let x = round(edge(y)); x < w; x++) {
    const from = 87 - round((y - 91) * 1.3), c = house.get(x + round(1.3 * sin(y * 1.1)), from), k = [red[1], red[2], red[0]].includes(c) ? red[0] : [g[9], '#ffffff', glow[1], glow[2], g[8]].includes(c) ? (y < 99 ? g[5] : g[4]) : [glow[0], g[7], g[6]].includes(c) ? (y < 99 ? g[4] : g[3]) : c ? g[1] : g[2];
    p.dot(x, y, (y + floor(x / 31)) % 5 === 0 ? g[1] : k);
  }
  p.rect(92, 89, 168, 2, g[7]).rect(92, 91, 168, 1, g[4]).line([[91, 89], [50, 115]], g[7]).line([[92, 90], [52, 115]], g[4]).line([[90, 89], [49, 115]], g[6]);
  for (const [x, y, n] of [[120, 97, 22], [170, 103, 30], [98, 106, 16], [212, 109, 26], [142, 111, 14]]) p.rect(x, y, n, 1, g[6]);

  // Stepping stones and grass on the near side.
  for (const [x, y, r] of [[80, 91, 6], [61, 96, 8], [36, 103, 11]]) part(p, (l) => l.oval(x, y, r, r * 0.32, g[5]).oval(x - 1, y - 1, r - 2, r * 0.18, g[6]), g[1]);

  // The pine, all in wide strokes, with its needles in flat fans. It stands in front of the moon.
  part(p, (l) => l.line(smooth([[4, 118], [12, 98], [8, 80], [20, 64], [34, 56], [46, 40], [66, 36]]), g[1], [12, 9, 8, 6, 5, 3, 2]).line(smooth([[18, 66], [8, 50], [-4, 44]]), g[1], [5, 3]).line(smooth([[36, 54], [54, 58], [74, 56]]), g[1], [4, 2]), g[5]);
  p.line(smooth([[7, 112], [10, 98], [5, 82], [17, 64], [31, 54]]), g[4]);
  const pad = (x, y, r) => part(p, (l) => { l.oval(x, y, r, r * 0.26, g[2]).oval(x - 1, y - 1, r * 0.8, r * 0.16, g[4]); for (let i = 0; i <= r; i++) { const u = x - r + i * 2, up = 2 + r * 0.32 * sin((i / r) * Math.PI) + 2 * hash(i, r, 1, 1); l.line([[u, y], [u + (u - x) * 0.14, y - up]], i % 3 === 0 ? g[7] : i % 3 === 1 ? g[5] : g[4]); } }, g[0]);
  for (const [x, y, r] of [[24, 48, 10], [4, 42, 13], [58, 60, 9], [79, 55, 12], [47, 27, 11], [69, 35, 14], [-1, 66, 10]]) pad(x, y, r);
  for (let i = 0; i < 13; i++) { const x = i * 4.2 - 1, n = 8 + hash(i, 2, 2, 2) * 9; p.curve([[x, 116], [x + 1, 116 - n * 0.6], [x + 4 - hash(i, 3, 2, 2) * 8, 116 - n]], i % 3 ? g[4] : g[6], [2, 1]); }
  return p;
};
