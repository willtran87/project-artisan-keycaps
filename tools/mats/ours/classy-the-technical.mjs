// Our own: the way to work, at the red light.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Somebody in a bowler hat on a penny farthing at a red light, eye to eye with the top deck of a bus.';

// Black, white and the greys between them, and one lamp that is red.
const k = ['#0c0c0c', '#141414', '#212121', '#303030', '#444443', '#606060', '#8a8a88', '#aeaeab', '#cbcbc8', '#e4e4e2', '#f6f6f4'], ink = k[0], red = '#d23c30', dim = '#6e2019';
const TAU = Math.PI * 2;

export default (w, h) => {
  const p = new Pic(w, h, bands([k[7], k[7], k[8], k[8], k[9]], (x, y) => y / 80, { soft: 0.6 }));
  // The city in the morning mist, one row of blocks behind the other, and a low white sun.
  p.oval(143, 31, 12, 12, k[10]);
  for (const [seed, y0, c, lit] of [[3, 24, k[7], k[8]], [8, 38, k[6], k[7]]]) for (let i = 0, x = -4; x < w; i++) { const a = 14 + Math.floor(hash(i, 1, seed, 4) * 16), top = y0 + Math.floor(hash(i, 2, seed, 4) * 16) + (Math.abs(x - 136) < 26 ? 16 : 0); p.rect(x, top, a, 100, c).rect(x + a - 2, top, 2, 100, lit); if (i % 3 === 1) p.rect(x + 4, top - 5, 2, 5, c); for (let j = top + 4; j < 82; j += 5) for (let u = x + 3; u < x + a - 4; u += 4) if (hash(u, j, seed, 1) > 0.45) p.rect(u, j, 2, 2, lit); x += a + (i % 4 === 2 ? 5 : 0); }

  // The pavement at the back, the road, the line where one has to stop, and the crossing.
  p.rect(0, 82, w, 5, k[7]).rect(0, 82, w, 1, k[9]).rect(0, 87, w, 1, k[2]).rect(0, 88, w, 27, bands([k[4], k[4], k[3], k[3]], (x, y) => (y - 88) / 27, { soft: 0.6 }));
  for (const y of [92, 98, 104, 110]) { const s = (y - 88) * 0.35; p.poly([[12 - s, y], [44 - s, y], [43 - s, y + 3], [10.6 - s, y + 3]], k[8]); } p.poly([[53, 90], [57, 90], [49, 115], [44, 115]], k[8]);

  // The bus, on the right: two decks of people, all looking the same way.
  p.oval(200, 107, 62, 4, k[1]);
  part(p, (l) => l.poly([[157, 6], [270, 6], [270, 105], [151, 105], [148, 101], [148, 56], [150, 38], [152, 12]], k[8]).rect(149, 92, 112, 9, k[6]).rect(157, 6, 105, 2, k[10]).rect(148, 53, 112, 5, k[4]).rect(148, 53, 112, 1, k[2]), ink);
  part(p, (l) => l.poly([[153, 21], [160, 21], [160, 45], [150, 45]], k[3]).poly([[150, 62], [160, 62], [160, 86], [149, 86]], k[3]), ink); p.line([[157, 23], [153, 34]], k[6]).line([[157, 64], [152, 76]], k[6]);
  // Every window has a face in it, and one has a dog.
  const face = (x, y, i) => { const hair = [k[1], k[6], k[9], k[2], k[5]][i % 5], skin = [k[9], k[8], k[10], k[7]][i % 4]; p.rect(x - 5, y + 6, 11, 4, [k[5], k[1], k[7], k[4]][i % 4]).oval(x, y, 4, 5, skin).rect(x - 4, y - 5, 9, 3, hair).rect(x + 3, y - 4, 2, 6, hair); if (i % 3 === 1) p.rect(x - 6, y - 5, 12, 1, hair).rect(x - 3, y - 8, 7, 3, hair); p.dot(x - 3, y, ink).dot(x, y, ink).rect(x - 3, y + 3, 2, i % 4 === 2 ? 2 : 1, ink); };
  const window = (x, y, a, b, draw) => { part(p, (l) => l.rect(x, y, a, b, k[3]), ink); p.rect(x, y, a, 2, k[2]); draw?.(); for (let j = 0; j < 9; j++) p.dot(x + a - 3 - j, y + 2 + j, k[6]); p.rect(x, y + b - 1, a, 1, k[3]); };
  for (let i = 0; i < 5; i++) window(165 + i * 20, 21, 17, 24, () => face(173 + i * 20, 34, i));
  for (let i = 1; i < 5; i++) window(165 + i * 20, 63, 17, 22, i === 2 ? () => p.blob([[211, 84], [213, 78], [219, 77], [221, 84]], k[8]).oval(214, 74, 4, 4, k[9]).rect(207, 74, 5, 4, k[9]).rect(206, 73, 3, 2, ink).rect(208, 78, 4, 1, k[2]).dot(212, 72, ink).poly([[215, 70], [220, 71], [220, 79], [217, 79]], k[6]) : () => face(173 + i * 20, 74, i + 2));
  part(p, (l) => l.rect(164, 62, 17, 40, k[4]).rect(172, 62, 1, 40, ink).rect(166, 65, 5, 33, k[2]).rect(174, 65, 5, 33, k[2]), ink); p.line([[170, 66], [167, 74]], k[6]).line([[178, 66], [175, 74]], k[6]);
  for (const x of [198, 246]) part(p, (l) => l.oval(x, 102, 10, 10, k[1]).oval(x, 102, 5, 5, k[7]).oval(x, 102, 2, 2, k[3]), ink); part(p, (l) => l.rect(145, 95, 6, 5, k[10]).rect(144, 66, 4, 12, k[2]), ink);
  part(p, (l) => l.rect(190, 11, 48, 6, k[2]), k[5]); for (let i = 0; i < 9; i++) p.rect(193 + i * 5, 13, 2 + (i * 2) % 3, 1, k[8]).rect(193 + i * 5, 15, 3, 1, k[8]);

  // The penny farthing. A wheel as high as a door, and one that follows.
  const X = 88, Y = 81, R = 28, x2 = 126, y2 = 101, r2 = 9;
  p.oval(100, 111, 40, 3, k[1]);
  const wheel = (cx, cy, r, n, wide) => { for (let i = 0; i < n; i++) { const t = (i / n) * TAU + 0.1; p.line([[cx + 3 * Math.cos(t + 0.5), cy + 3 * Math.sin(t + 0.5)], [cx + r * Math.cos(t), cy + r * Math.sin(t)]], i % 2 ? k[9] : k[2]); } p.ring(cx, cy, r + 1, r + 1, ink, 0, wide + 2).ring(cx, cy, r, r, k[2], 0, wide).ring(cx, cy, r - 1.6, r - 1.6, k[9]); part(p, (l) => l.oval(cx, cy, r > 20 ? 3.4 : 1.6, r > 20 ? 3.4 : 1.6, k[9]), ink); };
  wheel(x2, y2, r2, 10, 2); wheel(X, Y, R, 26, 3);
  part(p, (l) => l.curve([[X + 1, Y - R - 5], [X + 17, Y - R - 1], [X + 30, Y - 12], [X + 37, y2 - 8], [x2, y2]], k[9], [3, 3, 2]).line([[X, Y - R - 9], [X, Y]], k[9], 2), ink);
  part(p, (l) => l.line([[X - 1, Y - R - 9], [X - 11, Y - R - 9]], k[4], 2).line([[X - 11, Y - R - 9], [X - 12, Y - R - 6]], k[2], 3).blob([[X + 7, Y - R - 7], [X + 14, Y - R - 9], [X + 22, Y - R - 6], [X + 14, Y - R - 4]], k[2]), ink);

  // The rider: one foot on a pedal, a coat, a scarf, and on the back a keyboard for the office.
  part(p, (l) => l.line([[X + 13, Y - R - 9], [X + 1, Y - R + 1]], k[4], 7).line([[X + 1, Y - R + 1], [X + 3, Y - 10]], k[4], 5).rect(X - 3, Y - 10, 9, 4, ink), ink); p.line([[X, Y], [X + 2, Y - 6]], k[9], 2);
  part(p, (l) => l.poly([[X + 19, 25], [X + 30, 22], [X + 36, 50], [X + 25, 53]], k[9]).poly([[X + 30, 22], [X + 32, 22], [X + 38, 50], [X + 36, 50]], k[6]), ink); for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) p.rect(Math.round(X + 21.6 + j * 0.62 + i * 3), Math.round(26 + j * 2.9 - i * 0.7), 2, 2, i === 1 && j > 2 && j < 6 ? k[6] : (i + j) % 6 === 0 ? k[4] : k[7]);
  part(p, (l) => l.blob([[X + 6, 49], [X + 5, 34], [X + 9, 26], [X + 16, 25], [X + 21, 32], [X + 22, 46], [X + 25, 54], [X + 15, 54]], k[3]).each((c, x) => (x < X + 9 ? k[5] : c)).line([[X + 12, 31], [X + 5, 40], [X - 9, 42]], k[4], 5).rect(X - 13, 40, 4, 4, k[9]), ink); p.line([[X + 12, 27], [X + 18, 34]], k[8], 2).line([[X + 18, 34], [X + 21, 43]], k[8], 2).line([[X + 12, 30], [X + 6, 38]], k[6]);
  part(p, (l) => l.curve([[X + 14, 23], [X + 23, 18], [X + 30, 20], [X + 38, 14]], k[9], [5, 4]).rect(X + 6, 23, 10, 4, k[9]), ink); for (const [x, y] of [[21, 17], [27, 18], [33, 16]]) p.rect(X + x, y, 2, 4, k[5]);
  part(p, (l) => l.oval(X + 9, 18, 5, 6, k[9]).rect(X + 12, 15, 3, 7, k[2]).rect(X + 3, 18, 2, 2, k[9]), ink); p.rect(X + 6, 17, 1, 2, ink).line([[X + 4, 21], [X + 9, 20]], k[2], 2);
  part(p, (l) => l.rect(X, 12, 20, 2, k[2]).blob([[X + 4, 12], [X + 4, 6], [X + 7, 3], [X + 13, 3], [X + 16, 6], [X + 16, 12]], k[2]).rect(X + 4, 10, 13, 2, k[6]), ink); p.line([[X + 6, 6], [X + 8, 4]], k[5]);

  // The light. Red, and it takes its time.
  part(p, (l) => l.rect(24, 30, 3, 60, k[4]).rect(24, 30, 1, 60, k[6]).rect(21, 86, 9, 4, k[3]), ink);
  p.oval(25, 12, 15, 13, (x, y) => ((x + y) % 2 ? '#e79a8f' : null));
  part(p, (l) => l.rect(17, 2, 17, 40, k[2]).rect(17, 2, 2, 40, k[4]).oval(25, 11, 5, 5, red).oval(25, 22, 5, 5, k[4]).oval(25, 33, 5, 5, k[4]), ink); p.rect(22, 8, 3, 2, '#f7b0a4').curve([[20, 7], [25, 4], [31, 7]], k[5]).curve([[20, 18], [25, 15], [31, 18]], k[5]).curve([[20, 29], [25, 26], [31, 29]], k[5]).rect(23, 13, 5, 2, dim);
  // Two pigeons use the crossing properly.
  for (const [x, y] of [[8, 104], [27, 98]]) part(p, (l) => l.oval(x, y, 4, 2.4, k[7]).oval(x + 4, y - 4, 1.8, 1.8, k[4]).line([[x - 3, y], [x - 7, y + 1]], k[5], 2).dot(x + 6, y - 4, k[9]).line([[x - 1, y + 3], [x - 1, y + 4]], red).line([[x + 1, y + 3], [x + 1, y + 4]], red), ink);
  return p;
};
