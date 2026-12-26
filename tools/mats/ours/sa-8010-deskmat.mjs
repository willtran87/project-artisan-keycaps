// Our own: a computer hall of sixty years ago, one second after the tray slipped.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An old computer hall with tape cabinets, and a whole programme of punch cards dropped on the floor.';

const d = ['#0c2c3a', '#14485e', '#1d6582', '#3b7790', '#588899', '#7b9dab', '#9ab2bb', '#bccbd1', '#e3e9eb', '#f8faf9'], ink = d[0], card = ['#c9b684', '#e6d6a6', '#f6ebc8'], skin = ['#c98f6f', '#e9b795'], coral = ['#a84a3c', '#d9705a'], hair = '#5a3a2e';

/** A punch card lying flat, or at a slant, with a corner cut off and some holes. */
const punched = (p, x, y, turn = 0) => {
  for (let j = -1; j <= 7; j++) { const o = Math.round((-turn * j) / 6), cut = Math.max(0, 2 - Math.max(0, j)); p.rect(x + o - (j < 0 || j > 6 ? 0 : 1) + cut, y + j, 16 + (j < 0 || j > 6 ? 0 : 2) - cut, 1, ink); if (j >= 0 && j < 7) p.rect(x + o + cut, y + j, 16 - cut, 1, card[j === 6 ? 0 : 2]); }
  for (const [i, j] of [[3, 3], [5, 1], [7, 3], [9, 3], [11, 1], [13, 3]]) p.rect(x + i - Math.round((turn * j) / 6), y + j, 1, 2, d[2]);
};

export default (w, h) => {
  const p = new Pic(w, h, d[7]);
  // The wall, the lamps in the ceiling and the light under them.
  p.rect(0, 0, w, 76, bands([d[8], d[8], d[7], d[7], d[6]], (x, y) => y / 76, { soft: 0.5 })).rect(0, 0, w, 6, d[5]).rect(0, 6, w, 1, d[4]);
  for (let x = 8; x < w; x += 64) part(p, (l) => l.rect(x, 3, 44, 5, d[9]).rect(x, 7, 44, 1, d[7]), d[4]);
  for (let x = 20; x < w; x += 44) p.rect(x, 9, 1, 66, d[6]);
  // The floor: tiles that run away to the middle of the back wall.
  p.rect(0, 74, w, h, d[5]).rect(0, 73, w, 1, d[3]).rect(0, 74, w, 2, d[4]);
  for (let i = -14; i <= 14; i++) p.line([[130 + i * 15, 76], [130 + i * 42, 115]], d[4]); for (const y of [80, 86, 94, 104]) p.rect(0, y, w, 1, d[4]);

  // The machine itself, all along the wall: tape cabinets with two reels each.
  const cabinet = (x, a, draw) => { p.rect(x + 1, 75, a, 3, d[3]); part(p, (l) => { l.rect(x, 18, a, 57, d[8]).rect(x, 18, a, 2, d[9]).rect(x + a - 3, 20, 3, 55, d[6]).rect(x, 71, a, 4, d[2]); draw(l); }, ink); };
  const reel = (l, cx, cy, turn, full) => { l.oval(cx, cy, 6.6, 6.6, d[1]).oval(cx, cy, 5.6, 5.6, d[full]).oval(cx, cy, 2.2, 2.2, d[9]).dot(cx, cy, ink); for (let i = 0; i < 3; i++) { const t = turn + i * 2.094; l.line([[cx + 2.6 * Math.cos(t), cy + 2.6 * Math.sin(t)], [cx + 5 * Math.cos(t), cy + 5 * Math.sin(t)]], d[9], 1.6); } };
  for (const [i, x] of [44, 66, 88, 188, 210, 232].entries()) cabinet(x, 21, (l) => {
    l.rect(x + 2, 22, 15, 33, d[2]).rect(x + 2, 22, 15, 1, d[1]).rect(x + 2, 59, 15, 9, d[7]).rect(x + 2, 59, 15, 1, d[5]);
    reel(l, x + 9, 30, i * 0.7, 3); reel(l, x + 9, 46, i * 1.1 + 0.5, 4); l.rect(x + 3, 36, 1, 6, card[0]).rect(x + 15, 34, 1, 8, card[0]);
    for (const k of [0, 1, 2, 3]) l.rect(x + 4 + k * 3, 62, 2, 2, (k + i) % 4 === 0 ? coral[1] : (k + i) % 2 ? card[1] : d[4]);
  });
  // The panel in the middle: lamps in rows, dials, and one switch nobody has labelled.
  cabinet(111, 75, (l) => {
    l.rect(115, 22, 65, 28, d[1]).rect(115, 22, 65, 1, ink);
    for (let j = 0; j < 5; j++) for (let i = 0; i < 15; i++) l.rect(118 + i * 4, 25 + j * 5, 2, 2, hash(i, j, 3, 8) > 0.55 ? card[2] : hash(i, j, 4, 8) > 0.75 ? coral[1] : d[3]);
    for (const x of [122, 137, 152]) l.oval(x, 60, 5, 5, d[9]).ring(x, 60, 5, 5, d[2]).line([[x, 60], [x + (x === 137 ? 3 : -2), 56]], coral[0]); l.rect(163, 54, 15, 13, d[6]).rect(163, 54, 15, 1, d[4]); for (let i = 0; i < 6; i++) l.rect(165 + (i % 3) * 4, 57 + Math.floor(i / 3) * 5, 3, 3, i === 4 ? coral[1] : d[2]);
  });
  // A clock: five to five.
  part(p, (l) => l.oval(24, 20, 7, 7, d[9]).line([[24, 20], [22, 25]], ink).line([[24, 20], [20, 17]], ink), ink);

  // Left: a card punch, and the operator who goes on typing.
  p.oval(44, 107, 42, 4, d[3]);
  part(p, (l) => l.rect(12, 86, 3, 18, d[1]).rect(6, 103, 16, 3, d[1]).rect(4, 82, 19, 5, coral[0]).rect(4, 82, 19, 1, coral[1]).blob([[1, 60], [5, 59], [7, 72], [6, 83], [2, 83]], coral[1]), ink);
  part(p, (l) => l.line([[20, 84], [33, 86], [34, 101]], d[2], 6).rect(31, 101, 9, 4, ink), ink);
  part(p, (l) => l.blob([[8, 86], [8, 70], [11, 60], [19, 58], [25, 62], [26, 72], [25, 86]], d[9]).line([[21, 66], [29, 74], [38, 73]], d[8], 5).rect(37, 71, 4, 3, skin[1]).poly([[14, 58], [21, 58], [19, 64]], d[2]), ink); p.line([[19, 65], [28, 77]], d[5]).line([[12, 82], [24, 82]], d[6]);
  part(p, (l) => l.oval(18, 48, 7, 8, skin[1]).blob([[10, 52], [7, 42], [11, 34], [20, 33], [25, 38], [24, 43], [16, 44], [14, 53]], hair).rect(14, 55, 6, 4, skin[0]), ink); p.rect(20, 46, 4, 3, d[9]).rect(20, 46, 4, 1, ink).dot(22, 47, ink).rect(16, 47, 4, 1, ink).rect(22, 52, 2, 1, coral[0]).line([[11, 38], [15, 36]], '#8a5c46');
  part(p, (l) => { l.rect(36, 78, 50, 5, d[8]).rect(36, 78, 50, 1, d[9]).rect(39, 83, 5, 23, d[3]).rect(62, 83, 21, 23, d[2]).rect(62, 83, 21, 1, d[1]).rect(50, 54, 36, 24, d[2]).rect(50, 54, 36, 2, d[4]).rect(83, 56, 3, 22, d[1]).poly([[36, 78], [38, 74], [51, 74], [51, 78]], d[5]); l.rect(53, 48, 12, 7, card[1]).rect(53, 48, 12, 1, card[2]).rect(70, 50, 12, 5, card[1]).rect(70, 50, 12, 1, card[2]).rect(53, 60, 27, 9, d[1]).rect(54, 62, 11, 5, card[2]).rect(68, 62, 11, 5, card[2]); for (const x of [56, 59, 61, 70, 73, 76]) l.dot(x, 63 + (x % 3), ink); l.rect(54, 72, 4, 2, coral[1]).rect(60, 72, 4, 2, d[8]).rect(66, 72, 4, 2, d[8]); }, ink);
  for (const x of [40, 43, 46]) p.rect(x, 75, 2, 1, d[9]); for (const y of [88, 94, 100]) p.rect(65, y, 14, 1, d[4]).rect(70, y - 3, 4, 1, d[7]);

  // Right: the sorter, with a pocket for every number, and a colleague who saw it happen.
  part(p, (l) => l.blob([[208, 74], [208, 52], [213, 46], [226, 46], [232, 52], [232, 74]], d[9]).poly([[216, 46], [224, 46], [220, 58]], d[2]).rect(219, 47, 2, 9, coral[1]).line([[211, 52], [203, 62], [209, 68]], d[9], 5).line([[230, 52], [235, 42], [229, 38]], d[9], 5), ink);
  part(p, (l) => l.oval(220, 36, 7, 8, skin[1]).blob([[212, 34], [213, 27], [221, 25], [228, 28], [228, 35], [224, 31], [215, 31]], ink).rect(226, 37, 5, 4, skin[1]), ink); p.rect(214, 35, 5, 3, d[9]).rect(220, 35, 5, 3, d[9]).dot(215, 36, ink).dot(221, 36, ink).rect(214, 34, 5, 1, ink).rect(220, 34, 5, 1, ink).oval(217, 42, 1, 1.4, coral[0]);
  p.oval(214, 109, 48, 3, d[3]);
  part(p, (l) => { l.rect(168, 72, 94, 6, d[8]).rect(168, 72, 94, 1, d[9]).rect(168, 78, 94, 20, d[2]).rect(168, 98, 94, 3, d[1]).rect(172, 101, 5, 8, d[1]).rect(248, 101, 5, 8, d[1]); for (let i = 0; i < 8; i++) { const x = 172 + i * 11, n = [9, 4, 12, 7, 2, 10, 5, 8][i]; l.rect(x, 81, 9, 15, d[0]).rect(x + 1, 96 - n, 7, n, card[1]).rect(x + 1, 96 - n, 7, 1, card[2]); for (let y = 97 - n + 1; y < 96; y += 2) l.rect(x + 1, y, 7, 1, card[0]); } }, ink);
  part(p, (l) => l.rect(236, 58, 20, 14, d[4]).rect(236, 58, 20, 1, d[6]).rect(239, 49, 14, 10, card[1]).rect(239, 49, 14, 1, card[2]).rect(239, 52, 14, 1, card[0]).rect(239, 55, 14, 1, card[0]), ink); p.rect(172, 74, 3, 2, coral[1]).rect(177, 74, 3, 2, d[2]).rect(182, 74, 3, 2, d[2]);

  // In between, on the floor: the programme.
  for (const [x, y, t] of [[92, 80, 3], [146, 80, -3], [89, 89, -2], [147, 89, 3], [93, 98, 3], [148, 98, -2], [111, 104, -3], [134, 105, 3], [90, 107, 2], [152, 107, 0]]) punched(p, x, y, t);
  p.oval(126, 101, 18, 3, d[3]);
  part(p, (l) => l.line([[118, 98], [108, 100]], d[1], 6).line([[128, 98], [139, 100]], d[1], 6).blob([[112, 99], [114, 82], [119, 76], [129, 76], [134, 82], [136, 99], [124, 102]], d[9]).poly([[120, 76], [128, 76], [124, 84]], d[3]).rect(123, 77, 2, 7, d[1]), ink); p.line([[124, 85], [124, 99]], d[6]).rect(128, 88, 4, 1, d[5]);
  part(p, (l) => l.oval(124, 66, 8, 8, skin[1]).blob([[115, 66], [115, 58], [121, 54], [129, 55], [133, 60], [133, 66], [129, 61], [120, 61]], '#b5623c').line([[114, 82], [106, 72], [113, 64]], d[8], 5).line([[134, 82], [142, 72], [135, 64]], d[8], 5).rect(112, 61, 5, 5, skin[1]).rect(132, 61, 5, 5, skin[1]), ink);
  p.rect(120, 66, 2, 2, ink).rect(126, 66, 2, 2, ink).line([[119, 64], [122, 63]], hair).line([[126, 63], [129, 64]], hair).rect(122, 71, 5, 1, ink).dot(121, 72, ink).dot(127, 72, ink);
  part(p, (l) => l.poly([[100, 92], [122, 94], [120, 102], [98, 100]], d[3]).poly([[100, 92], [122, 94], [122, 96], [100, 94]], d[6]).rect(107, 96, 5, 2, d[8]), ink);
  punched(p, 142, 45, 5); punched(p, 92, 55, -5); punched(p, 149, 63, 3);
  return p;
};
