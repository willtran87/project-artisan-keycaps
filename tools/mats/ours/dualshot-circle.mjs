// Our own: a grey morning on a grey pontoon, and four sea lions with a ball each.
import { Pic, bands, shades } from '../kit.mjs';
import { glints, hills, part } from '../bits.mjs';

export const shows = 'Four sea lions on a grey pontoon in the fog, each with a ball: blue, yellow, red and teal.';

const ink = '#1d1e24', fog = ['#8b8c90', '#97989c', '#a3a4a7', '#aeafb2', '#b9babc'], sea = ['#4f5056', '#5b5c62', '#67686d', '#747579', '#838489'], wood = ['#3f4046', '#55565c', '#7f8085', '#96979b', '#adaeb2'], fur = ['#2a272d', '#38343b', '#48434b', '#5a545d', '#716a74', '#8d8690'], white = '#e4e5e6', red = shades('#e11d28'), gold = shades('#f2c414'), teal = shades('#11ad9e'), blue = shades('#286eb2');

/** A beach ball: broad panels of its colour, narrow white ones between, and a white button where they meet. Lit from the top left. */
const ball = (p, x, y, r, t, turn = 0) => part(p, (l) => {
  const u0 = x - r * 0.3, v0 = y - r * 0.32;
  l.oval(x, y, r, r, (u, v) => {
    const a = ((Math.atan2(v - v0, u - u0) + turn + Math.PI * 4) % (Math.PI * 2)) / (Math.PI * 2) * 3 % 1, light = Math.hypot(u - x + r * 0.4, v - y + r * 0.45) / r;
    if (Math.hypot(u - u0, v - v0) < r * 0.2) return white;
    return a < 0.24 ? (light > 1.1 ? '#a9aab0' : white) : light < 0.55 ? t[5] : light < 1.1 ? t[4] : t[2];
  });
}, ink);
/** A sleek body: darker underneath and behind, with a shine along the back. */
const sleek = (p, points, shine) => { const l = part(p, (q) => q.blob(points, fur[3]).rim(() => fur[4], () => fur[1]), ink); if (shine) p.curve(shine, fur[5], [1, 2, 1]); return l; };
const flipper = (p, points) => part(p, (l) => l.blob(points, fur[2]).rim(() => fur[3], () => fur[1]), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([fog[0], fog[1], fog[2], fog[3], fog[4]], (x, y) => y / 56, { soft: 0.6 }));
  hills(p, 46, 7, 50, fog[2], 4);
  // What the fog leaves of the harbour: a light, two cranes and a ferry.
  p.poly([[17, 54], [19, 30], [25, 30], [27, 54]], fog[0]).rect(18, 27, 8, 3, sea[4]).rect(19, 22, 6, 5, white).rect(18, 20, 8, 2, sea[4]).rect(20, 18, 4, 2, sea[4]).rect(18, 38, 8, 4, sea[4]);
  for (const x of [176, 196]) p.rect(x, 26, 2, 28, fog[1]).rect(x + 7, 32, 2, 22, fog[1]).rect(x - 12, 31, 24, 2, fog[1]).line([[x - 12, 31], [x, 26], [x + 10, 32]], fog[1]).rect(x - 10, 33, 1, 9, fog[1]);
  p.poly([[72, 47], [118, 47], [114, 55], [76, 55]], sea[4]).rect(79, 41, 32, 6, fog[0]).rect(84, 36, 20, 5, fog[0]).rect(97, 30, 5, 6, sea[4]); for (let x = 82; x < 109; x += 5) p.rect(x, 43, 3, 2, white);
  p.rect(0, 54, w, h, bands([sea[4], sea[3], sea[3], sea[2], sea[1]], (x, y) => (y - 54) / 60, { soft: 0.6 }));
  glints(p, 56, 112, [sea[4], sea[2], fog[1]], 4, { n: 90 });
  // The pontoon: boards from a little above, its front edge, and the floats under it.
  for (let x = 12; x < w; x += 46) part(p, (l) => l.rect(x, 104, 24, 9, wood[0]).rect(x, 104, 24, 2, wood[1]), ink);
  part(p, (l) => { l.rect(0, 84, w, 16, wood[3]).rect(0, 84, w, 1, wood[4]).rect(0, 100, w, 5, wood[1]).rect(0, 100, w, 1, wood[2]); for (let x = 6; x < w + 20; x += 13) l.line([[x, 85], [x - 5, 99]], wood[2]); }, ink);

  // One balances its ball on its nose, as they do.
  p.oval(40, 97, 40, 2, wood[2]);
  flipper(p, [[24, 90], [12, 84], [3, 85], [5, 90], [1, 95], [12, 98], [26, 97]]);
  sleek(p, [[14, 92], [24, 82], [35, 68], [42, 54], [46, 42], [52, 35], [60, 33], [67, 28], [72, 27], [73, 31], [68, 37], [62, 42], [59, 50], [64, 62], [67, 76], [62, 88], [50, 97], [24, 97]], [[25, 85], [38, 67], [47, 46]]);
  flipper(p, [[52, 72], [60, 73], [67, 87], [78, 94], [76, 98], [61, 98], [52, 89]]);
  p.rect(59, 35, 2, 2, ink).dot(59, 35, white).line([[52, 40], [54, 43]], fur[1]).rect(71, 27, 2, 2, ink).line([[68, 35], [73, 38]], fur[5]).line([[67, 37], [70, 41]], fur[5]);
  ball(p, 78, 14, 11, blue, 0.6);

  // One has thrown its ball up and is telling everybody.
  p.oval(112, 97, 26, 2, wood[2]);
  flipper(p, [[98, 92], [91, 88], [85, 90], [87, 94], [84, 98], [98, 98]]);
  sleek(p, [[92, 94], [97, 84], [103, 74], [107, 64], [112, 57], [119, 55], [121, 60], [121, 68], [125, 80], [124, 91], [116, 97], [98, 97]], [[99, 86], [107, 69]]);
  part(p, (l) => l.poly([[117, 54], [126, 46], [129, 48], [122, 57]], fur[3]).poly([[120, 58], [130, 57], [131, 60], [120, 64]], fur[3]).poly([[121, 57], [127, 51], [128, 57]], '#b8606a'), ink);
  p.rect(116, 57, 2, 2, ink).dot(116, 57, white).rect(127, 46, 2, 2, ink).line([[110, 61], [112, 64]], fur[1]);
  flipper(p, [[110, 78], [117, 79], [123, 89], [131, 94], [130, 98], [117, 98], [110, 91]]);
  ball(p, 128, 20, 11, gold, 1.4);
  for (const [x, y] of [[121, 36], [128, 38], [135, 36]]) p.rect(x, y, 1, 4, white);

  // One has found out what a ball is for. A gull has found out what a sea lion is for.
  p.oval(174, 97, 40, 2, wood[2]);
  flipper(p, [[196, 90], [206, 86], [212, 88], [209, 92], [213, 97], [198, 98]]);
  sleek(p, [[163, 80], [172, 76], [186, 78], [200, 87], [204, 94], [198, 98], [164, 98], [156, 90]], [[172, 79], [185, 81], [197, 90]]);
  ball(p, 150, 88, 11, red, 0.2);
  sleek(p, [[140, 74], [142, 70], [150, 69], [156, 65], [165, 67], [174, 76], [176, 86], [166, 86], [158, 78], [148, 78], [141, 78]], null);
  p.line([[154, 71], [156, 72], [158, 72], [160, 71]], ink).rect(140, 72, 2, 2, ink).line([[144, 76], [149, 76]], ink).line([[143, 79], [141, 82]], fur[5]).line([[146, 79], [145, 83]], fur[5]).line([[165, 71], [166, 74]], fur[1]);
  flipper(p, [[168, 88], [174, 89], [172, 95], [164, 99], [156, 98], [162, 93]]);
  part(p, (l) => l.oval(187, 73, 5, 3, white).oval(182, 68, 2, 2, white).rect(178, 68, 2, 1, gold[4]).line([[188, 72], [194, 74]], fog[0], 2).rect(186, 77, 1, 2, gold[4]).rect(189, 77, 1, 2, gold[4]).dot(181, 67, ink), ink);

  // And one does it the other way round.
  p.oval(233, 97, 24, 2, wood[2]);
  const q = new Pic(w + 4, h);
  sleek(q, [[219, 60], [224, 55], [232, 56], [235, 64], [237, 76], [244, 78], [249, 68], [250, 54], [254, 54], [258, 68], [257, 84], [250, 95], [236, 98], [224, 96], [219, 86], [221, 74], [220, 68], [213, 67], [212, 63]], [[251, 60], [253, 74], [248, 87]]);
  flipper(q, [[250, 58], [244, 52], [239, 45], [244, 44], [250, 50], [256, 43], [261, 45], [257, 53], [255, 58]]);
  flipper(q, [[226, 80], [233, 82], [230, 92], [222, 98], [208, 98], [209, 95], [218, 90]]);
  q.rect(222, 60, 2, 2, ink).dot(222, 60, white).rect(212, 63, 2, 2, ink).line([[214, 68], [220, 67]], ink).line([[215, 65], [209, 67]], fur[5]).line([[216, 67], [211, 71]], fur[5]).line([[230, 60], [230, 63]], fur[1]);
  ball(q, 250, 34, 11, teal, 2.2);
  p.put(q, -3, 0);
  return p;
};
