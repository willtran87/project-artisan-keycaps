// Our own: the roastery cat, who has found something round to watch.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A dark cat on coffee sacks dipping a paw into the cooling beans of a big cream coloured roaster.';

const coral = shades('#c95c4c'), cream = '#f2ede4', dim = '#d9cbbd', dim2 = '#b8a08f', ink = '#2a2422', brown = shades('#8e4a35'), sack = shades('#c49a72'), coat = '#3d3532', coat2 = '#57493f', gold = '#eab765', steel = ['#4d4644', '#7b706c', '#a89c95'], roast = ['#2e1a14', '#472a20', '#6b3f2c', '#8f5a3d'];
const { cos, sin, PI } = Math;
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };
/** One bean, a dot or two with its split. */
const bean = (p, x, y, i, tone = roast) => p.dots([[x, y], [x + 1, y], [x + 2, y], [x, y + 1], [x + 1, y + 1], [x + 2, y + 1]], tone[i % 3 ? 3 : 2]).dots(i % 2 ? [[x + 1, y], [x + 1, y + 1]] : [[x, y + 1], [x + 1, y]], tone[0]);

export default (w, h) => {
  // The wall, brick where the plaster has gone, and light from a window on the left.
  const p = new Pic(w, h, coral[4]);
  p.each((c, x, y) => { const t = x - y * 0.7; return y < 88 && ((t > 70 && t < 100) || (t > 106 && t < 136)) ? coral[5] : c; });
  for (const [x, y, n, m] of [[88, 58, 5, 4], [214, 12, 6, 5], [4, 6, 4, 3]]) for (let j = 0; j < m; j++) for (let i = 0; i < n - (j % 2); i++) if (hash(i, j, x, 1) > 0.2) p.rect(x + i * 9 + (j % 2) * 4, y + j * 5, 8, 4, coral[3]).rect(x + i * 9 + (j % 2) * 4, y + j * 5, 8, 1, mix(coral[4], coral[3], 0.5));
  // The floor.
  p.rect(0, 95, w, 30, brown[3]).rect(0, 92, w, 3, cream).rect(0, 95, w, 1, ink); for (let j = 0, y = 101; y < h; y += 6, j++) { p.rect(0, y, w, 1, brown[2]); for (let x = 18 + (j % 2) * 30; x < w; x += 60) p.rect(x, y - 5, 1, 5, brown[2]); }

  // A lamp over the sacks.
  p.rect(36, 0, 1, 10, ink); part(p, (l) => l.poly([[24, 20], [30, 11], [43, 11], [49, 20]], cream).poly([[38, 11], [43, 11], [49, 20], [41, 20]], dim).rect(33, 9, 7, 2, steel[0]), ink); p.rect(31, 21, 11, 2, gold);

  // A shelf on the right: jars of beans, a cup, and a small kettle with a long thin neck.
  part(p, (l) => l.rect(212, 44, 50, 4, brown[4]).rect(212, 44, 50, 1, brown[6]).rect(218, 48, 3, 6, brown[2]).rect(250, 48, 3, 6, brown[2]), ink);
  for (const [x, c] of [[214, roast], [227, sack]]) part(p, (l) => { l.rect(x, 29, 10, 15, dim).rect(x, 33, 10, 11, c[2]).rect(x + 1, 26, 8, 3, brown[5]).rect(x + 1, 30, 1, 12, cream); for (let i = 0; i < 6; i++) l.dot(x + 3 + (i * 5) % 6, 35 + i * 1.4, c[4]); }, ink);
  part(p, (l) => l.poly([[245, 32], [256, 32], [259, 43], [242, 43]], steel[2]).poly([[252, 32], [256, 32], [259, 43], [254, 43]], steel[1]).rect(247, 29, 7, 3, steel[1]).rect(249, 27, 3, 2, ink).line(smooth([[243, 41], [238, 38], [240, 31], [236, 28]]), steel[2], 1), ink);

  // The pipe that takes the smoke away.
  part(p, (l) => { l.line([[184, 34], [184, 8], [262, 8]], steel[1], 10); l.line([[181, 34], [181, 5], [262, 5]], steel[2], 2); for (const x of [204, 232]) l.rect(x, 2, 3, 13, steel[2]); l.rect(178, 20, 13, 3, steel[2]); }, ink);

  // The roaster. Stand, drum, front plate, hopper.
  part(p, (l) => l.rect(146, 88, 62, 5, steel[0]).poly([[150, 93], [158, 93], [154, 108], [146, 108]], steel[0]).poly([[196, 93], [204, 93], [208, 108], [200, 108]], steel[0]).rect(143, 108, 14, 3, steel[1]).rect(197, 108, 14, 3, steel[1]), ink);
  part(p, (l) => { l.rect(172, 34, 44, 54, dim).rect(172, 34, 44, 5, cream).rect(206, 39, 10, 49, dim2); for (const y of [50, 66, 80]) l.rect(196, y, 12, 1, dim2).rect(196, y + 2, 12, 1, dim2); }, ink);
  part(p, (l) => { l.poly([[158, 4], [188, 4], [180, 18], [177, 27], [169, 27], [166, 18]], cream).poly([[178, 4], [188, 4], [180, 18], [177, 27], [173, 27], [175, 18]], dim).rect(155, 2, 36, 3, coral[3]).rect(155, 2, 36, 1, coral[5]); }, ink);
  part(p, (l) => { l.oval(170, 60, 28, 28, cream).each((c, x, y) => (Math.hypot(x - 166, y - 56) > 29 ? dim2 : Math.hypot(x - 168, y - 58) > 27 ? dim : c)); }, ink);
  for (let i = 0; i < 12; i++) p.rect(169.5 + 25 * cos((i / 12) * 2 * PI), 59.5 + 25 * sin((i / 12) * 2 * PI), 2, 2, steel[1]);
  // The round window in it, with the beans going over and over.
  part(p, (l) => l.oval(166, 52, 11, 11, coral[3]).ring(166, 52, 10, 10, coral[5]), ink);
  part(p, (l) => { l.oval(166, 52, 7, 7, ink); on(l, (t) => { t.rect(156, 54, 20, 10, roast[1]); for (let i = 0; i < 8; i++) bean(t, 158 + (i * 5) % 15, 53 + ((i * 3) % 7), i); t.line([[162, 47], [165, 46]], cream); }); }, ink);
  // Gauge, handle, tap.
  part(p, (l) => l.oval(186, 44, 5, 5, cream).line([[186, 44], [189, 41]], coral[3]).dots([[182, 44], [186, 40], [190, 45]], ink), ink);
  part(p, (l) => l.rect(186, 58, 3, 12, steel[1]).oval(187, 56, 2, 2, coral[3]), ink);
  // The door the beans come out of, and its chute.
  part(p, (l) => l.rect(156, 70, 20, 11, steel[1]).rect(156, 70, 20, 2, steel[2]).poly([[156, 78], [176, 78], [160, 90], [142, 88]], steel[2]).poly([[176, 78], [176, 81], [160, 92], [160, 89]], steel[0]), ink);
  for (const [i, [x, y]] of [[166, 80], [160, 82], [155, 84], [150, 86], [163, 84], [156, 87]].entries()) bean(p, x, y, i);

  // The cooling pan, full, with an arm that goes round.
  part(p, (l) => l.rect(110, 98, 6, 12, steel[0]).rect(104, 109, 18, 3, steel[1]), ink);
  part(p, (l) => { l.rect(74, 89, 78, 10, coral[3]).oval(113, 99, 39, 6, coral[3]).rect(74, 89, 10, 11, coral[4]).rect(136, 89, 16, 12, coral[2]); l.oval(113, 89, 39, 8, cream); }, ink);
  part(p, (l) => { l.oval(113, 89, 35, 6, roast[1]); on(l, (t) => { for (let i = 0; i < 90; i++) bean(t, Math.floor(78 + hash(i, 1, 2, 3) * 70), Math.floor(83 + hash(i, 2, 2, 3) * 12), i); }); }, ink);
  part(p, (l) => l.line([[92, 91], [136, 87]], steel[2], 2).oval(113, 88, 3, 2.4, steel[2]).rect(112, 81, 3, 7, steel[1]), ink);
  for (const [x, y, s] of [[124, 78, 1], [136, 74, -1], [106, 76, -1]]) p.curve([[x, y], [x + 3 * s, y - 6], [x - 2 * s, y - 12], [x + 3 * s, y - 18]], cream, [1, 2, 2, 1]);

  // Sacks: two below, one on top, tied at the corners.
  const bag = (x, y, a, b, k) => part(p, (l) => {
    l.poly(smooth([[x - a, y - b * 0.8], [x - a * 0.5, y - b], [x, y - b * 0.92], [x + a * 0.5, y - b], [x + a, y - b * 0.8], [x + a * 1.02, y], [x + a, y + b * 0.8], [x, y + b], [x - a, y + b * 0.8], [x - a * 1.02, y]], true, 6), sack[4]).poly([[x - a, y - b], [x - a - 4, y - b - 3], [x - a + 5, y - b + 1]], sack[4]).poly([[x + a, y - b], [x + a + 4, y - b - 3], [x + a - 5, y - b + 1]], sack[3]);
    on(l, (t) => { t.poly(smooth([[x - a, y + b * 0.5], [x, y + b * 0.6], [x + a * 0.7, y - b * 0.2], [x + a * 0.8, y - b], [x + a * 1.2, y - b], [x + a * 1.2, y + b * 1.2], [x - a, y + b * 1.2]], true, 6), sack[3]).curve([[x - a * 0.7, y - b * 0.7], [x - a * 0.2, y - b * 0.62], [x + a * 0.3, y - b * 0.7]], sack[5]); t.oval(x - 2, y + 1, 5, 7, k, 0.6).curve([[x + 1, y - 5], [x - 1, y], [x - 3, y + 2], [x - 5, y + 7]], sack[5]); });
  }, ink);
  bag(16, 98, 22, 13, brown[3]); bag(58, 100, 19, 12, coral[3]); bag(34, 76, 26, 13, coral[3]);

  // The cat: tail, back, and the long reach.
  part(p, (l) => l.line(smooth([[14, 58], [6, 62], [4, 72], [9, 80], [6, 88]]), coat, [7, 6, 5, 5, 4]).rim(() => coat2), ink);
  part(p, (l) => { l.blob([[8, 63], [8, 50], [16, 41], [30, 38], [46, 42], [58, 50], [63, 60], [58, 66], [20, 67]], coat).rim(() => coat2); }, ink);
  p.curve([[30, 65], [32, 56], [26, 49], [18, 49]], ink).curve([[31, 65], [33, 56], [27, 48]], coat2);
  part(p, (l) => l.line(smooth([[52, 60], [58, 67], [56, 72]]), coat, [9, 7, 6]).rim(() => coat2).oval(56, 73, 4, 2.6, cream), ink);
  part(p, (l) => l.line(smooth([[58, 56], [72, 64], [84, 76], [92, 85]]), coat, [12, 9, 7, 6]).rim(() => coat2).line([[91, 84], [94, 87]], cream, 6), ink);
  for (let i = 0; i < 5; i++) bean(p, 89 + i * 3, 88 + (i % 2), i);
  // The head, bent over the pan, eyes on the beans.
  part(p, (l) => {
    l.poly([[50, 38], [50, 18], [63, 28]], coat).poly([[71, 27], [85, 19], [84, 39]], coat); l.blob([[48, 42], [51, 32], [60, 27], [73, 27], [83, 32], [87, 42], [84, 51], [75, 57], [61, 57], [52, 51]], coat).rim(() => coat2);
    on(l, (t) => t.blob([[58, 60], [59, 51], [65, 47], [68, 43], [71, 47], [77, 51], [78, 60]], cream).blob([[72, 60], [78, 54], [84, 60]], dim)); l.poly([[53, 33], [53, 24], [59, 29]], coral[4]).poly([[76, 29], [82, 25], [82, 34]], coral[4]);
  }, ink);
  for (const x of [59, 78]) p.oval(x, 42, 4, 4, ink).oval(x, 42, 3, 3, gold).rect(x + 1, 42, 2, 3, ink).dot(x, 40, cream);
  p.rect(67, 48, 3, 2, coral[4]).line([[68, 50], [68, 52]], ink).curve([[64, 52], [66, 54], [68, 52], [70, 54], [72, 52]], ink);
  for (const s of [-1, 1]) p.line([[68 + s * 12, 50], [68 + s * 23, 48]], cream).line([[68 + s * 12, 53], [68 + s * 22, 55]], cream);
  // Beans that got away.
  for (const [i, [x, y]] of [[84, 107], [92, 104], [126, 108], [134, 105], [222, 106], [236, 110], [178, 107]].entries()) bean(p, x, y, i);
  // A bucket and a scoop by the wall.
  part(p, (l) => l.poly([[228, 80], [254, 80], [251, 102], [231, 102]], steel[1]).poly([[228, 80], [235, 80], [236, 102], [231, 102]], steel[2]).oval(241, 80, 13, 3, roast[1]).rect(229, 90, 24, 2, steel[0]), ink);
  for (let i = 0; i < 7; i++) bean(p, 231 + i * 3, 78 + (i % 2) * 2, i);
  part(p, (l) => l.line([[244, 76], [252, 64]], brown[5], 3), ink);
  return p;
};
