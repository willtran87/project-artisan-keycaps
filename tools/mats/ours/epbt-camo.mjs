// Our own: a writer in a far cabin with a second book to finish, and an audience that thinks it is hidden.
import { Pic, bands, hash } from '../kit.mjs';
import { hills, part, pine } from '../bits.mjs';

export const shows = 'A writer stuck at a typewriter in a snowy cabin, watched from outside by an owl, a hare and a fox.';

const g = ['#26282c', '#383a3e', '#4c4e52', '#5c5f63', '#6c7074', '#8c9094', '#a3a6a9', '#bfc3c6', '#dadde0', '#f0f2f3'], fire = ['#7d3f2c', '#c9683a', '#f0ab5c', '#fbe0a0'], ink = g[0];
/** Camouflage in square blocks, for one jumper. */
const camo = (x, y) => [g[4], g[2], g[6], g[4], g[5]][Math.floor(hash(Math.floor(x / 3), Math.floor(y / 3), 7, 3) * 5)];

export default (w, h) => {
  // Log walls: each one lit along its top.
  const p = new Pic(w, h, (x, y) => { const j = (y + 3) % 12; return j === 0 ? g[1] : j < 3 ? g[5] : j < 9 ? g[4] : g[3]; });
  for (let i = 0; i < 30; i++) { const x = Math.floor(hash(i, 1, 2, 8) * w), y = Math.floor(hash(i, 2, 2, 8) * 8) * 12 + 14; p.rect(x, y, 6 + (i % 5) * 2, 1, g[3]).rect(x + 3, y + 2, 5, 1, g[3]); }

  // Outside: a white slope, firs, and nobody at all.
  const out = new Pic(w, h, bands([g[7], g[8], g[8], g[9]], (x, y) => (y - 6) / 50, { soft: 0.6 }));
  hills(out, 38, 7, 34, g[7], 4);
  for (let x = 92; x < 214; x += 6) pine(out, x + (x % 4), 44 + (x % 3), 10 + ((x * 7) % 8), [g[5], g[6], g[6], g[6], g[6]]);
  hills(out, 47, 3, 30, (x, y, top) => (y < top + 2 ? g[9] : (x + y) % 2 && y < top + 5 ? g[9] : g[8]), 7);
  for (const [x, y, n] of [[95, 64, 44], [206, 66, 50], [174, 50, 24]]) pine(out, x, y, n, [g[2], g[3], g[4], g[5], g[5]], { snow: g[9] });
  // The fox, all but the eyes and the nose behind a drift.
  part(out, (l) => l.poly([[178, 50], [179, 40], [186, 46]], g[9]).poly([[192, 46], [199, 40], [200, 50]], g[9]).blob([[177, 51], [182, 45], [196, 45], [201, 51], [196, 58], [189, 62], [182, 58]], g[9]), g[6]);
  out.poly([[180, 48], [180, 43], [184, 47]], g[7]).poly([[194, 47], [198, 43], [198, 48]], g[7]).rect(183, 51, 2, 2, ink).rect(193, 51, 2, 2, ink).rect(188, 57, 3, 2, ink);
  hills(out, 61, 2, 20, g[9], 3);
  // The hare, flat to the ground.
  part(out, (l) => l.blob([[106, 60], [110, 54], [119, 51], [126, 54], [128, 62], [106, 63]], g[9]).oval(109, 55, 4.4, 4, g[9]).line([[111, 52], [119, 47]], g[9], 2.4).line([[110, 51], [116, 44]], g[9], 2), g[6]);
  out.rect(107, 54, 2, 2, ink).dot(105, 57, g[4]).rect(116, 43, 2, 2, g[2]).rect(119, 46, 2, 2, g[2]).line([[117, 60], [120, 57], [124, 58]], g[7]);
  // The owl has the best seat and is reading along.
  out.curve([[128, 45], [146, 43], [162, 38], [190, 36]], g[2], [3, 5]).curve([[130, 43], [146, 41], [162, 36], [184, 34]], g[9], 2);
  part(out, (l) => l.blob([[138, 41], [137, 28], [141, 19], [150, 17], [158, 20], [161, 29], [158, 40], [148, 44]], g[9]), g[6]);
  for (const [x, y] of [[143, 33], [150, 34], [155, 32], [146, 38], [153, 38]]) out.line([[x - 1, y], [x, y + 1], [x + 1, y]], g[7]);
  out.oval(145, 24, 2.4, 2.4, fire[2]).oval(154, 24, 2.4, 2.4, fire[2]).rect(145, 24, 2, 2, ink).rect(153, 24, 2, 2, ink).rect(149, 27, 2, 2, g[2]).rect(144, 43, 3, 2, ink).rect(151, 42, 3, 2, ink);
  // The window it all goes behind.
  part(p, (l) => l.rect(86, 3, 126, 66, g[6]).rect(86, 3, 126, 1, g[8]).rect(86, 3, 1, 66, g[8]), ink);
  p.rect(89, 6, 120, 58, ink).put(out, 0, 0, { only: (x, y) => x > 89 && x < 208 && y > 6 && y < 63 });
  for (const x of [128, 168]) p.rect(x, 7, 3, 56, g[5]).rect(x, 7, 1, 56, g[7]).rect(x + 3, 7, 1, 56, g[3]);
  for (const [a, b, n] of [[90, 128, 4], [131, 168, 3], [171, 208, 5]]) for (let x = a; x < b; x++) { const y = Math.round(63 - n * Math.exp(-(((x - (n % 2 ? a : b)) / 13) ** 2)) - 1); p.rect(x, y, 1, 63 - y, g[9]); }
  part(p, (l) => l.rect(83, 64, 132, 4, g[5]).rect(83, 64, 132, 1, g[8]), ink);

  // The floor, and the stove on the right.
  p.rect(0, 101, w, h, g[2]).rect(0, 101, w, 1, ink); for (const [x, y] of [[20, 106], [90, 106], [170, 106], [52, 111], [130, 111], [214, 111]]) p.rect(x, 102, 1, 4, g[1]).rect(0, y, w, 1, g[1]);
  part(p, (l) => l.rect(231, -1, 9, 42, g[2]).rect(231, -1, 2, 42, g[4]).rect(229, 34, 13, 3, g[3]), ink);
  part(p, (l) => l.rect(217, 97, 4, 8, g[1]).rect(249, 97, 4, 8, g[1]).rect(213, 44, 45, 54, g[1]).rect(213, 44, 3, 54, g[2]).rect(210, 41, 51, 4, g[3]).rect(210, 41, 51, 1, g[5]), ink);
  part(p, (l) => l.rect(221, 57, 29, 25, fire[0]).blob([[224, 81], [225, 70], [231, 62], [235, 68], [240, 60], [246, 71], [247, 81]], fire[1]).blob([[229, 81], [231, 72], [235, 73], [239, 68], [242, 81]], fire[2]).blob([[233, 81], [236, 75], [239, 81]], fire[3]), g[4]);
  for (const x of [230, 240]) p.rect(x, 57, 1, 25, ink); p.rect(222, 88, 27, 5, ink).rect(224, 90, 23, 1, g[3]).rect(253, 66, 3, 8, g[6]);
  part(p, (l) => l.blob([[219, 40], [218, 33], [223, 28], [230, 28], [234, 33], [233, 40]], g[5]).rect(224, 26, 5, 2, g[6]).line([[233, 36], [238, 31]], g[5], 2).line([[220, 32], [222, 35]], g[8]), ink); p.ring(226, 27, 7, 6, ink);
  p.poly([[214, 102], [256, 102], [248, 109], [200, 109]], (x, y) => ((x + y) % 2 ? fire[0] : null));

  // Snowshoes and a shelf with one book on it many times.
  for (const [x, t] of [[14, -0.25], [30, 0.25]]) { part(p, (l) => l.oval(x, 22, 6, 14, g[7], t).oval(x, 22, 4, 12, g[4], t), ink); for (let j = 14; j < 32; j += 4) p.line([[x - 4, j], [x + 4, j + 1]], g[7]); }
  part(p, (l) => l.rect(46, 29, 34, 3, g[6]).rect(46, 29, 34, 1, g[8]), ink);
  for (let i = 0; i < 6; i++) part(p, (l) => l.rect(48 + i * 4, 15, 4, 14, g[7]).rect(48 + i * 4, 18, 4, 2, fire[1]).rect(51 + i * 4, 15, 1, 14, g[5]), ink);

  // The desk: typewriter, pages, a mug, a lamp.
  part(p, (l) => l.rect(74, 80, 4, 26, g[3]).rect(190, 80, 4, 26, g[2]).rect(156, 81, 34, 18, g[4]).rect(158, 83, 30, 6, g[3]).rect(158, 91, 30, 6, g[3]).rect(171, 85, 4, 2, g[8]).rect(171, 93, 4, 2, g[8]).rect(68, 76, 132, 5, g[5]).rect(68, 76, 132, 1, g[8]), ink);
  part(p, (l) => l.rect(140, 50, 18, 15, g[9]).rect(143, 53, 9, 1, g[5]).rect(143, 56, 5, 1, g[5]), ink);
  part(p, (l) => l.rect(135, 61, 29, 5, g[3]).rect(135, 61, 29, 1, g[6]).rect(132, 62, 3, 3, g[7]).rect(164, 62, 3, 3, g[7]).poly([[137, 66], [162, 66], [167, 76], [132, 76]], g[2]), ink);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 7 + j; i++) p.rect(139 - j * 2 + i * 3, 68 + j * 3, 2, 1, i === 0 && j === 0 ? fire[1] : g[8]);
  part(p, (l) => { for (let i = 0; i < 4; i++) l.rect(88 + (i % 2), 74 - i * 2, 18, 2, i % 2 ? g[8] : g[9]); }, ink);
  part(p, (l) => l.rect(115, 68, 8, 8, fire[1]).rect(115, 68, 2, 8, fire[2]).ring(123, 71, 2, 2, fire[1]), ink); p.curve([[118, 65], [120, 62], [118, 58]], g[7]);
  part(p, (l) => l.rect(176, 73, 19, 3, g[3]).rect(178, 70, 16, 3, g[7]).rect(177, 70, 3, 3, fire[1]).rect(176, 73, 3, 3, g[6]), ink);

  // The writer, in a jumper made for not being found.
  part(p, (l) => l.rect(28, 58, 4, 48, g[3]).rect(28, 84, 34, 4, g[4]).rect(28, 84, 34, 1, g[6]).rect(57, 88, 4, 18, g[3]), ink);
  part(p, (l) => l.poly([[34, 78], [58, 78], [71, 84], [71, 104], [62, 104], [61, 90], [36, 88]], g[1]).poly([[60, 103], [72, 103], [79, 107], [79, 109], [60, 109]], fire[1]), ink);
  part(p, (l) => l.blob([[33, 84], [32, 64], [38, 53], [48, 50], [57, 55], [60, 68], [58, 84]], camo), ink);
  part(p, (l) => l.oval(52, 41, 8, 9, '#d8c4b4').blob([[42, 42], [42, 31], [50, 27], [60, 31], [59, 35], [50, 36], [49, 43], [47, 50], [43, 48]], g[1]).rect(60, 42, 2, 2, '#d8c4b4'), ink);
  p.ring(56, 40, 2.4, 2.4, ink).dot(57, 40, ink).line([[53, 39], [48, 39]], ink).line([[56, 46], [59, 46]], g[2]).line([[54, 35], [58, 36]], g[1]);
  part(p, (l) => l.line([[46, 60], [58, 76], [69, 73]], camo, [9, 7, 6]).line([[69, 73], [65, 55]], camo, [6, 5]).oval(62, 51, 3, 3, '#d8c4b4'), ink);

  p.poly([[59, 59], [62, 59], [65, 69], [61, 70], [57, 65]], g[1]);

  // First sentences, so far.
  for (const [x, y, r] of [[92, 108, 4], [104, 111, 3.4], [116, 107, 3], [136, 110, 4], [12, 109, 4]]) part(p, (l) => l.blob([[x - r, y], [x - r * 0.4, y - r], [x + r * 0.6, y - r * 0.8], [x + r, y + 0.4], [x + r * 0.3, y + r], [x - r * 0.7, y + r * 0.8]], (u, v) => (u + v > x + y + 2 ? g[7] : g[9])).line([[x - 2, y - 1], [x, y], [x - 1, y + 2]], g[6]).line([[x + 1, y - 2], [x, y]], g[6]), ink);
  return p;
};
