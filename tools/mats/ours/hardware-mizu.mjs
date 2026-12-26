// Our own: water cooling, taken at its word.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A computer with a glass side that is also an aquarium, with koi among the fans and a cat watching.';

const ink = '#1b2338', navy = ['#232d49', '#2d3a59', '#384668', '#465779', '#556c89', '#6d8aa4'], sea = ['#4f7f9e', '#6a9ab5', '#8bb4c9', '#a9cad8', '#c9e0e6'], pale = ['#a3a5b5', '#b9bac6', '#d0cfd5', '#e4e4e8', '#f7f7f8'], coral = shades('#d9694f'), leaf = ['#2b5b5e', '#3b7a74', '#62a38f'];

/** A fan from the front: ring, seven blades, hub. */
const fan = (p, x, y, r, c, blade, turn = 0) => part(p, (l) => {
  l.oval(x, y, r, r, c[0]).oval(x, y, r - 2, r - 2, navy[1]);
  for (let i = 0; i < 7; i++) { const t = turn + (i / 7) * 2 * Math.PI, q = (k, d) => [x + k * Math.cos(t + d), y + k * Math.sin(t + d)]; l.poly([q(r * 0.25, 0), q(r - 2.6, 0.3), q(r - 2.6, 0.85), q(r * 0.25, 0.7)], blade[i % 2]); }
  l.oval(x, y, r * 0.28, r * 0.28, c[1]).dot(x - 1, y - 1, pale[4]); l.each((v, i, j) => (v === c[0] && i + j < x + y - r * 0.7 ? c[1] : v));
}, ink);

/** A koi, `n` dots long, looking left; with `flip` looking right. */
const koi = (p, x, y, n, spots, flip = false) => part(p, (l) => {
  const s = flip ? -1 : 1, q = (a, b) => [x + s * n * a, y + n * b];
  l.blob([q(0.68, -0.02), q(0.84, -0.13), q(1, -0.18), q(0.93, 0.0), q(1, 0.17), q(0.84, 0.11)], spots[5]);
  l.blob([q(0.32, -0.14), q(0.42, -0.26), q(0.56, -0.24), q(0.6, -0.08)], pale[2]);
  l.blob([q(0, 0.02), q(0.1, -0.1), q(0.32, -0.16), q(0.55, -0.11), q(0.76, -0.03), q(0.74, 0.05), q(0.52, 0.13), q(0.28, 0.16), q(0.08, 0.12)], (a, b) => (b > y + n * 0.07 ? pale[2] : pale[4]));
  const body = l.layer().put(l); for (const [a, b, r] of [[0.26, -0.09, 0.1], [0.47, -0.04, 0.09], [0.66, 0, 0.05]]) l.oval(...q(a, b), n * r, n * r * 0.75, (u, v) => (body.get(u, v) === pale[4] || body.get(u, v) === pale[2] ? (v > y ? spots[3] : spots[4]) : null));
  l.blob([q(0.26, 0.1), q(0.42, 0.26), q(0.36, 0.1)], pale[3]).rect(...q(0.1, -0.03), 2, 2, ink); l.line([q(0.17, -0.06), q(0.19, 0.08)], pale[1]);
}, ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([pale[4], pale[3], pale[3], pale[2]], (x, y) => y / 90, { soft: 0.5 }));
  // The room: a window with rain on it, a shelf.
  part(p, (l) => l.rect(3, 6, 32, 52, pale[4]).rect(6, 9, 26, 46, sea[3]).rect(18, 9, 2, 46, pale[4]).rect(6, 30, 26, 2, pale[4]).rect(1, 58, 36, 3, pale[1]), navy[4]);
  for (let i = 0; i < 13; i++) { const x = 7 + ((i * 7) % 24), y = 11 + ((i * 11) % 38); if (x < 17 || x > 20) p.rect(x, y, 1, 4, i % 3 ? sea[1] : pale[4]); }
  part(p, (l) => l.rect(208, 26, 52, 3, pale[1]).rect(208, 26, 52, 1, pale[4]), navy[4]);
  for (const [x, a, b, c] of [[214, 5, 16, navy[4]], [220, 4, 19, sea[1]], [225, 6, 14, coral[4]], [232, 4, 17, navy[3]]]) part(p, (l) => l.rect(x, 26 - b, a, b, c).rect(x, 26 - b + 3, a, 2, pale[3]), ink);
  part(p, (l) => l.rect(243, 17, 11, 9, pale[4]).rect(251, 17, 3, 9, pale[2]).curve([[248, 17], [246, 9], [241, 6]], leaf[1], 2).curve([[249, 17], [250, 7], [255, 3]], leaf[2], 2).line([[248, 17], [248, 8]], leaf[1], 2), ink);
  // The table.
  p.rect(0, 97, w, 18, bands([pale[2], pale[2], pale[1], pale[0]], (x, y) => (y - 97) / 18, { soft: 0.6 })).rect(0, 97, w, 1, navy[4]).rect(0, 98, w, 1, pale[4]);
  p.oval(124, 106, 92, 5, navy[5]);

  // The case: a frame with glass in front, and everything behind that is under water.
  part(p, (l) => l.rect(38, 5, 164, 98, navy[2]).rect(38, 5, 164, 2, navy[4]).rect(38, 5, 2, 98, navy[4]).rect(48, 103, 16, 4, navy[1]).rect(176, 103, 16, 4, navy[1]), ink);
  const X0 = 43, X1 = 197;
  p.rect(X0, 10, X1 - X0, 88, bands([sea[2], sea[2], sea[1], sea[1], sea[0]], (x, y) => (y - 10) / 88, { soft: 0.5 })).rect(X0, 10, X1 - X0, 5, pale[4]);
  for (let x = X0; x < X1; x++) { const y = 15 + Math.round(1.2 * Math.sin(x / 5)); p.rect(x, y, 1, 1, pale[4]).rect(x, y + 1, 1, 2, sea[4]); if (y > 15) p.dot(x, 15, pale[4]); }
  for (const x of [70, 118, 158]) p.poly([[x, 18], [x + 11, 18], [x - 6, 82], [x - 24, 82]], (a, b) => { const c = p.get(a, b), i = sea.indexOf(c); return i >= 0 && i < 3 && (b < 56 || (a + b) % 2) ? sea[i + 1] : null; });

  // The board on the back wall, with its tracks, and the parts in it.
  part(p, (l) => l.rect(56, 22, 96, 66, navy[4]).rect(56, 22, 96, 1, navy[5]), navy[2]);
  for (const [a, b] of [[[60, 30], [70, 40]], [[60, 35], [68, 43]], [[60, 40], [66, 46]], [[140, 26], [148, 34]], [[136, 26], [148, 38]], [[124, 60], [146, 60]], [[124, 57], [148, 57]]]) p.line([a, b], sea[1]).rect(a[0] - 1, a[1] - 1, 2, 2, sea[3]);
  part(p, (l) => l.rect(59, 24, 34, 5, pale[1]).rect(59, 24, 34, 1, pale[4]), ink); for (let x = 62; x < 92; x += 3) p.rect(x, 25, 1, 4, pale[0]);
  for (let i = 0; i < 4; i++) part(p, (l) => l.rect(119 + i * 6, 25, 4, 19, i % 2 ? pale[3] : sea[3]).rect(119 + i * 6, 25, 1, 19, pale[4]).rect(119 + i * 6, 31, 4, 8, navy[3]), ink);
  fan(p, 96, 43, 17, [pale[1], pale[3]], [sea[2], pale[2]], 0.3);
  // The graphics card is a ledge, and things grow on it.
  part(p, (l) => l.rect(56, 65, 104, 16, pale[2]).rect(56, 65, 104, 3, pale[4]).rect(56, 78, 104, 3, pale[0]).rect(52, 63, 4, 21, pale[1]), ink); fan(p, 80, 73, 7, [navy[4], navy[5]], [sea[1], sea[3]], 0.1); fan(p, 104, 73, 7, [navy[4], navy[5]], [sea[1], sea[3]], 0.9); p.rect(118, 71, 34, 2, navy[5]).rect(118, 75, 24, 2, sea[2]);
  // Three big fans at the front, that turn slowly now.
  p.rect(168, 16, 29, 82, navy[3]).rect(168, 16, 1, 82, navy[1]); for (const [i, y] of [30, 57, 84].entries()) fan(p, 183, y, 13, [pale[2], pale[4]], [sea[1], sea[3]], i * 0.5);

  // The floor: gravel, a drive half buried, plants.
  for (let x = X0; x < 168; x++) { const y = Math.round(90 + 2 * Math.sin(x / 11) + Math.sin(x / 4)); p.rect(x, y, 1, 98 - y, pale[2]).dot(x, y, pale[4]); for (let j = y + 1; j < 98; j++) if (hash(x >> 1, j, 3, 3) > 0.72) p.dot(x, j, j % 2 ? sea[1] : pale[0]); }
  part(p, (l) => l.poly([[116, 84], [140, 86], [139, 95], [115, 93]], navy[5]).poly([[118, 86], [130, 87], [129, 92], [117, 91]], pale[4]).oval(135, 90, 2, 2, navy[2]), ink);
  const weed = (x, y, n, c, k) => p.curve([[x, y], [x + 3 * k, y - n * 0.35], [x - 2 * k, y - n * 0.7], [x + 3 * k, y - n]], c, [3.4, 1]);
  for (const [x, y, n, c, k] of [[47, 92, 44, 0, 1], [51, 92, 58, 1, -1], [55, 91, 34, 2, 1], [64, 91, 15, 1, 1], [68, 91, 11, 2, -1], [148, 92, 16, 1, 1], [153, 92, 24, 0, -1], [158, 91, 42, 1, 1], [163, 91, 30, 2, -1], [146, 65, 13, 2, 1], [150, 65, 19, 1, -1], [154, 65, 10, 2, 1]]) weed(x, y, n, leaf[c], k);
  // A snail on the glass, bubbles from a hose.
  part(p, (l) => l.oval(90, 91, 3, 3, coral[4]).rect(84, 93, 10, 2, pale[3]).line([[85, 93], [83, 90]], pale[3]), ink); p.dot(90, 91, coral[2]).dot(89, 90, coral[6]);
  for (const [x, y, r] of [[112, 60, 2], [114, 48, 3], [112, 34, 2], [115, 24, 3], [48, 44, 2], [51, 34, 3], [47, 25, 2], [111, 84, 2], [113, 72, 2]]) if (r > 2) p.ring(x, y, 2, 2, pale[4]); else p.rect(x, y, 2, 2, pale[4]);

  // Two koi, and a shoal that does not trust the big fan.
  koi(p, 62, 54, 34, coral); koi(p, 148, 54, 29, [navy[0], navy[0], navy[1], navy[2], navy[3], pale[3], pale[4]], true);
  for (const [x, y] of [[153, 26], [159, 23], [158, 31], [154, 37], [160, 39]]) p.rect(x, y, 5, 3, coral[4]).rect(x, y, 5, 1, coral[5]).dot(x, y, sea[2]).dot(x, y + 2, sea[2]).rect(x + 5, y, 2, 1, coral[3]).rect(x + 5, y + 2, 2, 1, coral[3]).dot(x + 5, y + 1, coral[3]).dot(x + 1, y + 1, ink);

  // Light on the glass, and its four screws.
  p.line([[46, 36], [64, 13]], pale[4], 2).line([[46, 45], [70, 14]], pale[4]).line([[152, 95], [165, 78]], sea[4]).line([[157, 95], [165, 85]], sea[4], 2);
  for (const [x, y] of [[40, 7], [198, 7], [40, 99], [198, 99]]) p.rect(x, y, 2, 2, pale[3]);

  // The cat, one paw on the glass.
  p.oval(232, 109, 24, 3, navy[5]);
  part(p, (l) => l.curve([[250, 104], [258, 100], [257, 88], [252, 84]], navy[4], 5), ink);
  part(p, (l) => l.blob([[218, 107], [217, 86], [221, 73], [232, 66], [244, 74], [252, 90], [252, 107], [236, 109]], pale[3]).each((c, x, y) => (x > 240 - (y - 86) * 0.12 && x > 236 ? navy[4] : c)).blob([[217, 82], [207, 76], [203, 72], [206, 69], [212, 71], [224, 76]], pale[4]), ink);
  p.curve([[238, 107], [236, 98], [241, 92], [247, 92]], ink).line([[224, 106], [224, 92]], pale[1]).rect(220, 107, 4, 1, ink).rect(226, 107, 4, 1, ink);
  part(p, (l) => l.poly([[214, 53], [213, 40], [222, 47]], navy[4]).poly([[230, 46], [238, 38], [240, 52]], navy[4]).blob([[210, 60], [211, 51], [218, 46], [230, 45], [239, 50], [241, 60], [236, 69], [226, 73], [215, 70]], pale[4]).each((c, x, y) => (c === pale[4] && (x > 228 && y < 60 || x < 215 && y < 54) ? navy[4] : c)), ink);
  p.poly([[215, 50], [215, 44], [219, 48]], coral[5]).poly([[233, 46], [237, 42], [238, 49]], coral[5]);
  for (const x of [214, 225]) p.oval(x + 1, 59, 2.6, 3, sea[2]).rect(x, 57, 2, 5, ink).dot(x, 57, pale[4]); p.rect(219, 64, 3, 2, coral[4]).dot(220, 66, ink).line([[217, 68], [220, 67], [223, 68]], ink).line([[230, 64], [237, 62]], pale[1]).line([[230, 66], [237, 67]], pale[1]);
  // A tin of fish food, a screwdriver, and a drop or two that got out.
  part(p, (l) => l.rect(12, 88, 14, 19, sea[1]).rect(12, 88, 3, 19, sea[3]).rect(23, 88, 3, 19, navy[4]).rect(11, 85, 16, 4, pale[4]).rect(13, 94, 12, 8, pale[4]), ink); p.oval(18, 98, 3, 1.6, coral[4]).dot(22, 97, coral[4]).dot(22, 99, coral[4]).dot(16, 98, ink);
  for (const [x, y] of [[8, 110], [29, 109], [33, 111], [5, 107]]) p.rect(x, y, 2, 1, coral[4]);
  part(p, (l) => l.line([[74, 111], [92, 110]], pale[4], 2).line([[92, 110], [106, 109]], coral[4], 5), ink); p.line([[94, 108], [105, 107]], coral[6]); for (const [x, y, r] of [[150, 110, 4], [160, 112, 2], [142, 112, 1.6]]) p.oval(x, y, r, r * 0.4, sea[2]).rect(x - r * 0.4, y - 1, r * 0.8, 1, pale[4]);
  return p;
};
