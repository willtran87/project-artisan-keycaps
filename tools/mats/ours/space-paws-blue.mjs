// Our own: two cats on the moon, which is after all the biggest litter tray there is.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'A ginger cat in a space suit digging a hole in the moon, while a grey one politely looks away.';

const ink = '#22223f', sky = ['#2e2f5c', '#3a3b70', '#454680', '#52538d', '#64659b'], dust = ['#706e92', '#8b89a6', '#9d9bb1', '#adabba', '#c4c2d0', '#dcdbe4'], white = '#ffffff', suit = ['#8f8eb4', '#b7b6d0', '#dcdcea', white], ginger = shades('#e8955a'), glass = '#7f86c4', blue = shades('#52538d');

/** A crater, lit from the top left, so that its near left side is in the dark. */
function crater(p, x, y, rx, ry, c = dust) { p.oval(x, y, rx, ry, c[5]).oval(x, y, rx - 1, ry - 0.7, c[1]).oval(x + rx * 0.14, y + ry * 0.3, rx * 0.78, ry * 0.62, c[2]); }
/** A paw print. */
const paw = (p, x, y) => p.rect(x + 1, y + 2, 3, 2, '#55537a').dots([[x, y + 1], [x + 1, y], [x + 3, y], [x + 4, y + 1]], '#55537a').rect(x + 1, y + 4, 3, 1, dust[5]);

export default (w, h) => {
  const p = new Pic(w, h, bands(sky, (x, y) => y / 66, { soft: 0.6 }));
  stars(p, 90, ['#c9c8ea', white, '#7f80b8'], 11, (x, y) => y < 58);
  // Home, a long way off.
  part(p, (l) => { l.oval(24, 20, 11, 11, '#6f93d6').blob([[15, 14], [22, 11], [27, 15], [23, 21], [17, 20]], '#cfe0f0').blob([[24, 24], [31, 20], [35, 24], [28, 30]], '#cfe0f0').each((c, x, y) => ((x - 20) ** 2 + (y - 16) ** 2 > 130 ? '#47508f' : c)); }, ink);

  // Far hills, then the ground with its craters.
  hills(p, 58, 10, 44, (x, y, top) => (y - top < 2 ? '#8f8db4' : '#706e92'), 6);
  hills(p, 66, 6, 30, (x, y, top) => (y === top ? dust[4] : dust[1]), 12);
  hills(p, 74, 3, 70, (x, y, top) => (y === top ? white : bands([dust[4], dust[3], dust[3], dust[2]], (a, b) => (b - 72) / 44, { soft: 0.6 })(x, y)), 3);
  for (const [x, y, a, b] of [[14, 82, 11, 3], [120, 81, 14, 3], [166, 79, 7, 2], [250, 84, 12, 3], [136, 95, 8, 2.4], [6, 106, 12, 4], [108, 110, 7, 2]]) crater(p, x, y, a, b);
  for (let i = 0; i < 34; i++) { const x = hash(i, 1, 9, 1) * w, y = 80 + hash(i, 2, 9, 1) * 32; p.rect(x, y, 2, 1, dust[1]).dot(x, y - 1, dust[5]); }

  // The lander. Somebody gave it ears.
  p.oval(214, 101, 42, 4, dust[1]);
  part(p, (l) => l.line([[190, 74], [178, 99]], suit[1], 2).line([[236, 74], [248, 99]], suit[0], 2).line([[199, 78], [184, 88]], suit[0]).line([[228, 78], [243, 88]], suit[0]).rect(172, 99, 13, 2, suit[2]).rect(242, 99, 13, 2, suit[1]), ink);
  part(p, (l) => l.poly([[205, 82], [221, 82], [226, 92], [200, 92]], blue[2]).rect(202, 82, 22, 2, blue[4]), ink);
  part(p, (l) => {
    l.poly([[194, 66], [232, 66], [240, 71], [238, 83], [188, 83], [186, 71]], (x, y) => (x > 230 ? ginger[2] : (x + y * 2) % 11 < 2 ? ginger[5] : (x * 2 - y) % 13 < 2 ? ginger[3] : ginger[4])).rect(186, 74, 54, 1, ginger[2]);
  }, ink);
  part(p, (l) => {
    l.poly([[192, 34], [196, 16], [208, 29]], suit[2]).poly([[218, 29], [230, 16], [234, 34]], suit[1]);
    l.blob([[187, 50], [190, 36], [202, 28], [224, 28], [236, 36], [239, 50], [235, 65], [191, 65]], suit[2]);
    l.each((c, x, y) => (x > 229 + (50 - y) * 0.1 ? suit[0] : x > 221 ? suit[1] : x < 194 && y > 30 ? white : c));
  }, ink);
  p.poly([[196, 30], [198, 21], [204, 28]], ginger[4]).poly([[222, 28], [229, 21], [231, 31]], ginger[3]).line([[190, 58], [236, 58]], suit[0]);
  for (const x of [203, 223]) part(p, (l) => l.oval(x, 43, 6, 6, suit[0]).oval(x, 43, 5, 5, '#ffd9a0').rect(x - 1, 38, 2, 11, ink), ink);
  p.rect(211, 51, 5, 2, ginger[3]).rect(212, 53, 3, 1, ginger[3]).line([[182, 49], [198, 52]], ink).line([[182, 55], [198, 54]], ink).line([[230, 52], [245, 49]], ink).line([[230, 54], [245, 55]], ink);
  part(p, (l) => { l.rect(209, 68, 1, 32, suit[3]).rect(217, 68, 1, 32, suit[1]); for (let y = 71; y < 99; y += 4) l.rect(210, y, 7, 1, suit[2]); }, ink);

  // The flag, with the only thing on it that matters.
  part(p, (l) => l.rect(150, 44, 1, 44, suit[2]).rect(151, 45, 25, 15, blue[3]).rect(151, 45, 25, 1, blue[5]).rect(151, 59, 25, 1, blue[2]), ink);
  p.oval(162, 52, 6, 3, white).poly([[167, 52], [172, 48], [172, 56]], white).dot(158, 51, ink).line([[161, 50], [161, 54]], suit[1]);

  // Paw prints from the ladder to the hole.
  for (let i = 0; i < 13; i++) paw(p, 202 - i * 8.6, 102 + (i % 2) * 5 + 2 * Math.sin(i / 2));

  // What he has dug up, in flight and in a heap.
  part(p, (l) => l.blob([[98, 102], [105, 95], [114, 90], [122, 95], [130, 102], [114, 104]], (x, y) => (x + y > 213 ? dust[2] : dust[5])), dust[0]);
  for (const [high, far] of [[50, 30], [38, 26], [26, 21]]) for (let i = 1; i < 11; i++) { const t = i / 12 + hash(i, high, 6, 6) * 0.06, x = 104 + far * t, y = 100 - high * 4 * t * (1 - t) * 0.92 - 2, n = 1 + ((i + high) % 3); p.rect(x, y, n + 1, n, dust[5]).rect(x, y + n, n + 1, 1, dust[0]); }
  p.oval(72, 104, 40, 4, dust[1]);
  crater(p, 40, 104, 25, 6);
  p.oval(40, 104, 21, 4, ink);

  // The digger: tail and far legs first, then his body, his pack and his head in its bowl.
  part(p, (l) => l.curve([[97, 72], [108, 66], [111, 54], [105, 46], [100, 49]], suit[2], [7, 6, 5, 5]), ink);
  part(p, (l) => l.poly([[84, 80], [94, 80], [92, 102], [84, 102]], suit[0]).poly([[56, 82], [64, 84], [56, 104], [48, 103]], suit[0]), ink);
  const body = part(p, (l) => l.blob([[52, 76], [60, 66], [76, 62], [92, 60], [102, 68], [104, 82], [96, 92], [80, 90], [64, 92], [54, 88]], suit[2]).poly([[90, 82], [103, 80], [102, 104], [88, 104], [88, 100], [93, 98]], suit[2]).poly([[52, 80], [62, 84], [46, 106], [36, 104]], suit[2]), ink);
  body.each((c, x, y) => (c === ink ? c : y < 66 + Math.abs(x - 84) * 0.12 || (x < 45 && y > 90 && x + y < 142) ? white : (y > 84 && y < 93 && x > 60 && x < 90) || x > 100 ? suit[1] : c));
  p.put(body).curve([[88, 70], [84, 80], [90, 92]], suit[0]).rect(88, 97, 14, 2, ginger[4]).line([[41, 95], [49, 100]], ginger[4], 2);
  part(p, (l) => l.blob([[66, 62], [67, 50], [84, 48], [88, 52], [88, 61], [78, 65]], blue[4]).rect(68, 50, 17, 2, blue[6]).rect(84, 52, 4, 9, blue[2]).rect(71, 55, 9, 4, ginger[4]).rect(71, 55, 9, 1, ginger[6]), ink);
  // His head, and the glass round it.
  part(p, (l) => l.oval(43, 77, 17, 16, glass).each((c, x, y) => (x + y > 132 ? blue[4] : c)), ink);
  part(p, (l) => l.poly([[31, 76], [32, 63], [41, 70]], ginger[4]).poly([[46, 70], [55, 63], [56, 77]], ginger[4]).blob([[31, 78], [36, 70], [44, 69], [52, 70], [57, 78], [53, 87], [44, 90], [35, 87]], ginger[4]), ink);
  p.poly([[33, 72], [34, 67], [38, 71]], ginger[6]).poly([[50, 71], [54, 67], [54, 73]], ginger[6]).oval(44, 85, 6, 4, white);
  for (const x of [40, 44, 48]) p.rect(x, 70, 1, 4, ginger[2]);
  p.rect(33, 79, 3, 1, ginger[2]).rect(53, 79, 3, 1, ginger[2]).rect(38, 77, 2, 4, ink).rect(48, 77, 2, 4, ink).rect(43, 82, 3, 1, ginger[2]).dot(44, 83, ginger[2]).line([[41, 85], [43, 86], [44, 84], [46, 86], [47, 85]], ink).dot(38, 77, white).dot(48, 77, white);
  p.curve([[29, 78], [31, 69], [37, 63]], white).rect(29, 80, 1, 3, white);
  part(p, (l) => l.line([[54, 90], [59, 82], [59, 74]], ginger[4], 3), ink);

  // The other one, who has seen nothing.
  const cat = part(p, (l) => l.curve([[150, 101], [160, 102], [163, 96]], suit[1], 4).blob([[132, 104], [133, 92], [137, 82], [147, 82], [153, 92], [154, 104]], suit[2]), ink);
  cat.each((c, x, y) => (c === ink ? c : x > 148 ? suit[1] : x < 137 ? white : c));
  p.put(cat).rect(142, 95, 1, 9, suit[0]).rect(136, 101, 14, 1, blue[4]).rect(139, 88, 7, 4, blue[3]).rect(140, 89, 2, 1, ginger[4]).rect(143, 89, 2, 1, white);
  part(p, (l) => l.oval(142, 73, 11, 10, glass), ink);
  part(p, (l) => l.poly([[135, 73], [135, 64], [142, 69]], '#8583a6').poly([[144, 69], [150, 64], [151, 73]], '#8583a6').oval(143, 74, 8, 6, '#8583a6'), ink);
  p.dots([[137, 67], [137, 68], [138, 68], [149, 67], [149, 68], [148, 68]], '#c9b6d6').rect(139, 69, 1, 2, blue[3]).rect(142, 69, 1, 2, blue[3]);
  p.oval(146, 77, 3, 2, white).rect(142, 74, 3, 1, ink).dot(141, 73, ink).rect(148, 74, 2, 1, ink).dot(150, 73, ink).rect(146, 76, 2, 1, ginger[4]).curve([[133, 74], [134, 68], [138, 65]], white);
  return p;
};
