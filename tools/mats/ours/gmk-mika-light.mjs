// Our own: a pale room, and whose sofa it is.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A Shiba Inu in a small crown has the whole sofa, and two floor cushions are for everybody else.';

const { sin } = Math;
const pale = shades('#c2c3bd'), grey = shades('#8d8e89'), ink = '#3a3a38', fur = shades('#d9a850'), white = '#fbfaf4', cream = '#f0e4c6', gold = '#f2cd5c', light = '#e9e9e2', leaf = shades('#7f8c7c');

export default (w, h) => {
  const wall = bands([pale[3], mix(pale[3], pale[4], 0.5), pale[4], pale[4], mix(pale[4], light, 0.4)], (x, y) => 1 - Math.hypot((x - 50) / 260, (y - 50) / 150), { soft: 0.5 }), p = new Pic(w, h, wall);
  // Panels on the wall, the skirting, and the floor in long boards.
  for (let x = 6; x < w; x += 42) { p.rect(x, 66, 34, 1, pale[3]).rect(x, 66, 1, 17, pale[3]).rect(x + 33, 66, 1, 17, light).rect(x, 82, 34, 1, light); }
  p.rect(0, 60, w, 1, light).rect(0, 61, w, 2, pale[4]).rect(0, 63, w, 1, pale[2]).rect(0, 86, w, 4, light).rect(0, 90, w, 1, grey[4]);
  p.rect(0, 91, w, 24, pale[3]); for (const y of [95, 101, 108]) p.rect(0, y, w, 1, pale[2]); for (const [x, y, n] of [[30, 91, 4], [88, 96, 5], [12, 102, 6], [140, 102, 6], [196, 96, 5], [246, 102, 6], [70, 109, 6], [180, 109, 6]]) p.rect(x, y, 1, n, pale[2]);

  // A tall window with the morning in it, and what it does to the floor.
  part(p, (l) => l.rect(12, 6, 52, 74, white), grey[2]);
  p.rect(15, 9, 46, 68, bands(['#dfe6e8', '#ebeeec', '#f6f3e8'], (x, y) => y / 76, { soft: 0.6 }));
  p.oval(28, 66, 16, 12, pale[4]).oval(48, 70, 16, 10, pale[4]).oval(22, 72, 14, 9, pale[3]).oval(56, 75, 12, 8, pale[3]);
  p.each((c, x, y) => (y >= 77 && y < 80 && x > 12 && x < 64 ? white : c)); p.rect(37, 9, 2, 68, white).rect(15, 30, 46, 2, white).rect(15, 54, 46, 2, white).rect(39, 9, 1, 68, pale[3]).rect(15, 32, 46, 1, pale[3]).rect(15, 56, 46, 1, pale[3]);
  part(p, (l) => l.rect(8, 78, 60, 4, white).rect(8, 81, 60, 1, pale[3]), grey[2]);
  for (const [x, s] of [[4, 1], [59, -1]]) part(p, (l) => { l.poly([[x, 4], [x + 13, 4], [x + (s > 0 ? 9 : 13), 88], [x + (s > 0 ? 0 : 4), 88]], pale[5]); for (let k = 2; k < 13; k += 4) l.each((c, i, j) => ((i === x + k || i === x + k + 1) && j > 6 ? pale[3] : c)); }, grey[3]);
  part(p, (l) => l.rect(0, 2, 76, 2, grey[3]).oval(76, 3, 2, 2, grey[4]), ink);
  for (const [a, b] of [[34, 56], [60, 82]]) for (const [y0, y1] of [[91, 98], [100, 107]]) p.poly([[a + (y0 - 91) * 1.6, y0], [b + (y0 - 91) * 1.6, y0], [b + (y1 - 91) * 1.6, y1], [a + (y1 - 91) * 1.6, y1]], (x, y) => ((y === 95 || y === 101) ? light : white));

  // A plant, a picture of a ball by a great master, and a lamp.
  part(p, (l) => { for (const [a, b] of [[-14, 40], [-9, 28], [0, 23], [9, 30], [14, 43]]) l.blob([[84, 70], [84 + a * 0.4, (70 + b) / 2 - 3], [84 + a, b], [84 + a * 0.8, (70 + b) / 2 + 3]], leaf[a < 1 ? 5 : 3]); }, ink); for (const [a, b] of [[-14, 40], [0, 23], [14, 43]]) p.line([[84, 68], [84 + a * 0.8, b + 6]], leaf[2]);
  part(p, (l) => l.poly([[76, 70], [93, 70], [90, 91], [79, 91]], white).poly([[88, 70], [93, 70], [90, 91], [86, 91]], pale[3]).rect(75, 69, 19, 3, light), ink);
  part(p, (l) => l.rect(158, 7, 34, 25, white).rect(161, 10, 28, 19, light).oval(175, 20, 6, 6, gold).curve([[170, 16], [175, 20], [172, 25]], white).rect(161, 27, 28, 2, pale[3]), ink);
  part(p, (l) => l.rect(202, 12, 20, 20, white).rect(204, 14, 16, 16, light).line([[209, 25], [215, 19]], grey[3], 2).oval(208, 24, 1.2, 1.2, grey[3]).oval(210, 26, 1.2, 1.2, grey[3]).oval(214, 18, 1.2, 1.2, grey[3]).oval(216, 20, 1.2, 1.2, grey[3]), ink);
  part(p, (l) => l.rect(246, 34, 2, 62, grey[3]).rect(239, 96, 17, 3, grey[4]), ink);
  part(p, (l) => l.poly([[238, 14], [256, 14], [262, 36], [232, 36]], cream).poly([[251, 14], [256, 14], [262, 36], [254, 36]], fur[5]).rect(232, 34, 31, 2, white), ink);

  // The sofa.
  p.oval(170, 102, 76, 4, grey[4]);
  part(p, (l) => { for (const x of [106, 226]) l.rect(x, 97, 5, 7, fur[2]); }, ink);
  const soft = (x0, y0, x1, y1, c, r = 5) => part(p, (l) => l.blob([[x0, y0 + r], [x0 + r, y0], [(x0 + x1) / 2, y0 - 1], [x1 - r, y0], [x1, y0 + r], [x1, y1 - r], [x1 - r, y1], [(x0 + x1) / 2, y1], [x0 + r, y1], [x0, y1 - r]], c[4]).each((v, x, y) => (y < y0 + 3 ? c[5] : y > y1 - 4 || x > x1 - 4 ? c[3] : v)), ink);
  soft(104, 40, 170, 86, grey); soft(170, 40, 236, 86, grey);
  for (const x of [126, 148, 192, 214]) p.rect(x, 54, 2, 2, grey[2]).line([[x - 3, 52], [x, 54]], grey[3]).line([[x + 4, 52], [x + 1, 54]], grey[3]);
  soft(106, 78, 171, 98, grey, 4); soft(170, 78, 234, 98, grey, 4);
  soft(92, 58, 110, 100, grey, 6); soft(230, 58, 248, 100, grey, 6);
  soft(206, 50, 230, 76, shades('#e2c98a'), 5); p.line([[211, 56], [225, 70]], fur[4]).line([[225, 56], [211, 70]], fur[4]);

  // The princess. Tail first, then the long rest of her, then the head.
  part(p, (l) => l.curve([[202, 72], [212, 62], [210, 50], [200, 45], [191, 50]], fur[4], [11, 10, 9, 8, 7]).each((c, x, y) => (Math.hypot(x - 201, y - 56) < 7.5 ? cream : y < 45 ? fur[5] : x > 211 ? fur[3] : c)).oval(190, 50, 3, 3, white), ink);
  part(p, (l) => l.blob([[124, 62], [136, 52], [158, 50], [182, 52], [199, 59], [207, 70], [204, 81], [180, 84], [150, 84], [124, 84]], fur[4]).each((c, x, y) => (y > 78 + 2 * sin(x / 7) ? cream : y < 55 ? fur[5] : y > 72 + 2 * sin(x / 9) ? fur[3] : c)), ink);
  part(p, (l) => l.blob([[178, 84], [178, 70], [188, 62], [200, 65], [206, 74], [203, 84], [190, 86]], fur[4]).each((c, x, y) => (y > 79 ? cream : (x - 190) + (y - 72) > 14 ? fur[3] : (x - 190) + (y - 72) < -12 ? fur[5] : c)), ink);
  part(p, (l) => l.blob([[162, 87], [164, 81], [176, 80], [190, 82], [190, 87]], white).rect(162, 86, 28, 1, cream), ink); p.line([[166, 84], [166, 86]], ink).line([[169, 84], [169, 86]], ink);
  for (const [a, b] of [[148, 57], [156, 60], [164, 57], [172, 61], [152, 66], [166, 67]]) p.line([[a, b], [a + 3, b + 1]], fur[3]);
  part(p, (l) => l.blob([[112, 70], [138, 70], [142, 82], [132, 88], [116, 88], [109, 80]], white).each((c, x, y) => (x > 134 ? cream : c)), ink);
  for (const x of [113, 129]) { part(p, (l) => l.blob([[x, 76], [x + 9, 76], [x + 10, 90], [x + 5, 93], [x - 1, 90]], white).each((c, i) => (i > x + 6 ? cream : c)), ink); p.line([[x + 3, 90], [x + 3, 92]], ink).line([[x + 6, 90], [x + 6, 92]], ink); }
  part(p, (l) => {
    l.poly([[108, 52], [107, 33], [121, 43]], fur[4]).poly([[131, 43], [145, 33], [144, 52]], fur[3]);
    l.blob([[106, 58], [108, 47], [117, 42], [126, 41], [135, 42], [144, 47], [146, 58], [142, 67], [134, 73], [126, 75], [118, 73], [110, 67]], fur[4]);
    l.each((c, x, y) => (c === fur[4] && x > 140 ? fur[3] : c === fur[4] && y < 46 && y > 40 ? fur[5] : c));
    l.blob([[107, 61], [113, 58], [119, 61], [123, 56], [126, 53], [129, 56], [133, 61], [139, 58], [145, 61], [141, 68], [134, 73], [126, 75], [118, 73], [111, 68]], white);
  }, ink);
  p.poly([[110, 47], [110, 38], [117, 43]], cream).poly([[135, 43], [142, 38], [142, 47]], cream);
  for (const [x, s] of [[116, 1], [134, -1]]) p.rect(x - 1, 49, 4, 2, white).rect(x, 55, 3, 3, ink).dot(x - s, 54, ink).dot(x, 55, white);
  p.oval(126, 62, 3, 1.8, ink).dot(125, 61, grey[4]).line([[126, 64], [126, 66]], ink).curve([[119, 66], [122, 69], [126, 67], [130, 69], [133, 66]], ink).rect(110, 63, 4, 2, '#eebfae').rect(139, 63, 4, 2, '#eebfae');
  part(p, (l) => l.poly([[118, 42], [116, 31], [121, 35], [126, 28], [131, 35], [136, 31], [134, 42]], gold).rect(118, 40, 17, 2, fur[4]).dots([[126, 37], [126, 38], [121, 39], [131, 39]], white), ink);

  // What is left for the others: two cushions, two cups of tea, and a duck that has seen things.
  for (const [x, y, c] of [[150, 107, pale], [196, 109, pale]]) { p.oval(x, y + 5, 21, 2, grey[4]); part(p, (l) => l.blob([[x - 20, y], [x - 14, y - 5], [x, y - 6], [x + 14, y - 5], [x + 20, y], [x + 14, y + 5], [x, y + 6], [x - 14, y + 5]], c[5]).each((v, i, j) => (j > y + 2 ? c[3] : j < y - 3 ? white : v)), ink); p.rect(x - 1, y - 2, 3, 2, grey[3]).line([[x - 9, y - 3], [x - 3, y - 1]], c[3]).line([[x + 9, y - 3], [x + 4, y - 1]], c[3]); }
  for (const x of [226, 238]) part(p, (l) => l.rect(x, 104, 7, 7, white).rect(x + 5, 104, 2, 7, pale[3]).rect(x + 7, 105, 2, 3, white), ink);
  part(p, (l) => l.oval(24, 106, 9, 5, gold).oval(15, 99, 5, 5, gold).poly([[31, 103], [37, 98], [34, 107]], gold).rect(7, 99, 4, 3, '#e08a4a').each((c, x, y) => (c === gold && y > 107 ? fur[4] : c)), ink); p.rect(13, 97, 2, 2, ink).curve([[20, 105], [25, 108], [30, 104]], fur[2]);
  part(p, (l) => l.poly([[50, 104], [74, 104], [78, 112], [46, 112]], pale[4]).poly([[68, 104], [74, 104], [78, 112], [71, 112]], grey[4]).oval(62, 104, 12, 2, grey[2]).oval(62, 103.4, 9, 1.6, fur[2]).oval(59, 103, 3, 1, fur[4]).oval(66, 103, 2, 1, fur[4]).line([[58, 108], [65, 108]], white, 2).dots([[56, 107], [56, 110], [67, 107], [67, 110]], white), ink);
  return p;
};
