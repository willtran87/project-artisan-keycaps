// Our own: bath time at a waterhole, all in ivory and grey.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { glints, hills, part } from '../bits.mjs';

export const shows = 'An elephant showers her calf at a waterhole, with egrets on her back and an old baobab behind them.';

const { round, sin } = Math;
const ivory = shades('#d8cfc5'), grey = shades('#8b857e'), dark = shades('#5a5653'), ink = '#262525', tusk = '#f7f0e2', white = '#fbf8f1', sand = shades('#c9b8a2'), gold = '#d8a860';

/** An elephant's hide: lit from the top left, darker below. */
const hide = (l, x0, y0, low) => l.each((c, x, y) => { const t = (x - x0) * 0.35 + (y - y0); return t < low * 0.16 ? grey[5] : t > low * 0.78 ? grey[2] : t > low * 0.5 ? grey[3] : grey[4]; });

export default (w, h) => {
  const p = new Pic(w, h, bands([ivory[3], mix(ivory[3], ivory[4], 0.5), ivory[4], ivory[4], ivory[5], '#f3eadb'], (x, y) => y / 68, { soft: 0.6 }));
  // Long flat clouds and table hills.
  for (const [x, y, n] of [[136, 44, 74], [-10, 22, 38], [84, 9, 40], [166, 32, 40]]) p.rect(x, y, n, 2, ivory[5]).rect(x + 7, y - 1, n - 18, 1, ivory[5]).rect(x + 5, y + 2, n - 22, 1, ivory[4]);
  p.poly([[128, 68], [138, 56], [146, 53], [172, 53], [180, 58], [200, 60], [214, 68]], ivory[3]).poly([[-5, 68], [-5, 56], [10, 55], [22, 60], [40, 68]], ivory[3]);
  hills(p, 66, 3, 50, sand[4], 4);
  // Tall mounds that ants build.
  for (const [x, n] of [[204, 14], [197, 8], [52, 9]]) p.poly([[x - 4, 69], [x - 2, 69 - n * 0.7], [x, 69 - n], [x + 2, 69 - n * 0.6], [x + 4, 69]], sand[2]).line([[x - 3, 67], [x - 1, 70 - n]], sand[5]);
  for (let x = 0; x < w; x++) { const y = round(72 + 1.6 * sin(x / 21) + sin(x / 8)); for (let j = y; j < h; j++) p.dot(x, j, j < y + 1 ? ivory[5] : j > y + 9 && j < y + 12 && (x + j) & 1 ? sand[3] : j > y + 11 ? sand[3] : sand[4]); }
  for (let i = 0; i < 44; i++) { const x = round(hash(i, 1, 2, 3) * w), y = 73 + round(hash(i, 2, 2, 3) * 8); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 2 ? sand[2] : ivory[5]); }

  // The baobab: fat, bare and very old.
  part(p, (l) => {
    l.blob([[209, 90], [214, 78], [214, 56], [210, 42], [218, 38], [232, 38], [244, 40], [241, 56], [243, 78], [251, 90], [230, 87]], grey[3]);
    for (const [a, n] of [[[[214, 44], [206, 32], [194, 28], [184, 22]], 7], [[[220, 40], [214, 26], [206, 16], [204, 7]], 7], [[[230, 40], [232, 24], [228, 12], [232, 3]], 7], [[[238, 42], [246, 28], [250, 16], [258, 8]], 7], [[[240, 46], [250, 38], [262, 34]], 6], [[[205, 31], [200, 22], [192, 14]], 3], [[[231, 22], [238, 14], [242, 5]], 3], [[[214, 27], [220, 18], [219, 9]], 3], [[[248, 28], [256, 24], [264, 22]], 3]]) l.curve(a, grey[3], [n, 1.4]);
    l.each((c, x, y) => (y > 36 && x > 236 - (y - 36) * 0.02 ? grey[1] : y > 36 && x < 219 ? grey[5] : y > 36 && x > 229 ? grey[2] : c));
  }, ink);
  for (const [x, a, b] of [[222, 46, 66], [227, 54, 82], [233, 44, 60], [224, 72, 84], [237, 62, 80]]) p.curve([[x, a], [x + 1, (a + b) / 2], [x - 1, b]], grey[1]);
  for (const [x, y, n] of [[184, 21, 7], [193, 12, 6], [204, 5, 7], [219, 7, 5], [232, 2, 7], [243, 4, 5], [257, 7, 6], [259, 21, 5]]) for (const [a, b, k] of [[-0.6, 1, 0.5], [0.6, 0.6, 0.5], [0, -1, 0.7]]) p.oval(x + a * n, y + b, n * k, 2.4, dark[2]).oval(x + a * n - 1, y + b - 1, n * k * 0.7, 1.2, dark[4]);

  // The water, with the sky lying in it.
  p.blob([[-12, 92], [28, 87], [90, 86], [150, 88], [214, 92], [272, 90], [272, 124], [-12, 124]], ink).blob([[-12, 93], [28, 88], [90, 87], [150, 89], [214, 93], [272, 91], [272, 126], [-12, 126]], bands([ivory[5], ivory[4], ivory[3], grey[5]], (x, y) => (y - 88) / 30, { soft: 0.6 }));
  glints(p, 94, 113, [white, grey[4], white], 6, { n: 46 });

  // The mother. Far legs, tail and body, then the near legs.
  for (const [x, y] of [[32, 97], [80, 98]]) p.oval(x + 8, y + 5, 26, 4, grey[4]);
  part(p, (l) => l.poly([[34, 66], [48, 66], [46, 98], [36, 98]], grey[2]).poly([[72, 66], [84, 62], [84, 98], [74, 98]], grey[2]), ink);
  part(p, (l) => l.curve([[17, 46], [9, 56], [9, 70]], grey[3], [3, 2]).oval(9, 74, 2, 4, ink), ink);
  part(p, (l) => { l.blob([[14, 60], [16, 45], [26, 36], [42, 33], [58, 37], [72, 34], [88, 32], [96, 50], [90, 68], [76, 75], [54, 78], [32, 75], [16, 80]], grey[4]).poly([[15, 58], [35, 62], [32, 80], [31, 99], [17, 99], [18, 82]], grey[4]).poly([[60, 60], [84, 60], [78, 80], [76, 100], [62, 100], [61, 80]], grey[4]); hide(l, 30, 32, 62); }, ink);
  p.curve([[36, 62], [33, 72], [35, 80]], grey[1]).curve([[58, 68], [61, 78], [60, 84]], grey[1]).line([[19, 80], [28, 81]], grey[1]).line([[64, 82], [73, 82]], grey[1]).curve([[40, 38], [38, 48], [41, 58]], grey[3]).curve([[48, 39], [46, 50], [50, 62]], grey[3]).curve([[56, 41], [55, 48], [57, 54]], grey[3]);
  for (const x of [19, 23, 27, 65, 69, 73]) p.rect(x, 97, 2, 2, ivory[5]);
  // Her trunk goes up and over, then the head, the tusks and the ear.
  const trunk = [[104, 46], [116, 53], [126, 47], [128, 33], [133, 22], [142, 21]];
  part(p, (l) => l.curve(trunk, grey[3], [17, 13, 9, 7, 6, 5]).curve(trunk.map(([x, y]) => [x - 1, y - 1.6]), grey[4], [12, 8, 5, 4, 3, 2]).curve(trunk.map(([x, y]) => [x - 2, y - 3]), grey[5], [5, 3, 2, 1]), ink);
  for (const [a, b] of [[[112, 51], [110, 57]], [[118, 49], [120, 56]], [[123, 45], [128, 49]], [[125, 39], [130, 41]], [[126, 33], [130, 34]], [[128, 27], [132, 29]]]) p.line([a, b], grey[1]);
  part(p, (l) => { l.blob([[82, 34], [88, 23], [98, 20], [107, 26], [112, 38], [112, 48], [106, 57], [98, 62], [88, 58]], grey[4]); hide(l, 92, 20, 44); }, ink);
  part(p, (l) => l.curve([[102, 54], [110, 62], [120, 63], [128, 58]], tusk, [5, 4, 1.5]).curve([[104, 58], [111, 64], [120, 65]], ivory[3]), ink);
  p.rect(101, 37, 3, 3, ink).dot(101, 37, white).line([[99, 35], [104, 35]], grey[2]).curve([[98, 42], [102, 43], [106, 41]], grey[2]);
  part(p, (l) => l.blob([[91, 28], [80, 23], [68, 26], [62, 37], [65, 50], [73, 63], [80, 70], [84, 60], [91, 52], [94, 40]], grey[5]).each((c, x, y) => ((x - 78) * 0.6 + y > 56 ? grey[3] : (x - 78) * 0.6 + y > 38 ? grey[4] : c)), ink);
  p.curve([[88, 33], [78, 32], [71, 38], [72, 48]], grey[3]).curve([[87, 42], [80, 45], [78, 54]], grey[2]);

  // The calf, up to its knees in it and very pleased.
  p.oval(172, 103, 22, 3, grey[4]);
  part(p, (l) => l.poly([[162, 86], [169, 86], [168, 102], [162, 102]], grey[2]).poly([[180, 86], [187, 86], [187, 101], [181, 101]], grey[2]), ink);
  part(p, (l) => { l.blob([[156, 78], [164, 69], [178, 67], [190, 71], [195, 81], [193, 92], [180, 94], [160, 93]], grey[4]).poly([[156, 84], [166, 86], [165, 104], [157, 104]], grey[4]).poly([[184, 84], [195, 82], [194, 103], [186, 103]], grey[4]); hide(l, 172, 67, 36); }, ink);
  p.curve([[195, 76], [200, 80], [201, 86]], ink).rect(158, 102, 2, 1, ivory[5]).rect(162, 102, 2, 1, ivory[5]).rect(188, 101, 2, 1, ivory[5]);
  part(p, (l) => l.curve([[150, 80], [143, 82], [139, 75], [141, 67]], grey[4], [8, 5, 4, 3]), ink);
  part(p, (l) => { l.blob([[148, 72], [153, 64], [161, 62], [167, 68], [167, 80], [161, 88], [152, 87], [147, 80]], grey[4]); hide(l, 157, 62, 28); }, ink);
  p.curve([[147, 84], [152, 87], [158, 86]], ink).curve([[151, 76], [153, 74], [155, 76]], ink);
  part(p, (l) => l.blob([[164, 66], [172, 62], [181, 66], [182, 76], [176, 86], [169, 86], [164, 78]], grey[5]).each((c, x, y) => ((x - 172) * 0.6 + y > 78 ? grey[3] : (x - 172) * 0.6 + y > 70 ? grey[4] : c)), ink);

  // The shower between them.
  for (const [i, [x, y, top]] of [[146, 66, 15], [152, 60, 9], [159, 57, 6], [167, 58, 3], [175, 58, 0], [183, 62, -2], [192, 68, -4]].entries()) for (let t = 0.04; t < 1; t += 0.02) { const a = 143 + (x - 143) * t, b = 21 * (1 - t) ** 2 + 2 * t * (1 - t) * (top - 4) + y * t * t, k = (round(t * 50) + i * 3) % 8; if (k < 5) p.rect(round(a), round(b), t > 0.45 ? 2 : 1, 1, k === 0 ? grey[4] : white); }
  for (const [x, y] of [[150, 61], [158, 58], [175, 59], [184, 63], [194, 68]]) p.dots([[x, y], [x - 2, y - 2], [x + 2, y - 2], [x, y - 3]], white);

  // Egrets, two sitting and one who has had enough of the splashing.
  for (const [x, y, s] of [[48, 33, 1], [28, 35, -1]]) part(p, (l) => l.poly([[x + 4 * s, y - 9], [x - 3 * s, y - 8], [x - 7 * s, y - 4], [x + 2 * s, y - 5]], white).line([[x + 3 * s, y - 8], [x + 5 * s, y - 11], [x + 3 * s, y - 14], [x + 5 * s, y - 17]], white, 2).line([[x + 7 * s, y - 17], [x + 10 * s, y - 16]], gold), ink), p.line([[x, y - 4], [x, y]], ink).line([[x - 3 * s, y - 4], [x - 3 * s, y]], ink);
  part(p, (l) => l.poly([[88, 10], [100, 14], [94, 3], [85, -1]], white).poly([[92, 11], [102, 14], [112, 6], [109, 1]], ivory[5]).oval(97, 13, 6, 2, white).rect(104, 12, 3, 2, white).rect(107, 13, 3, 1, gold).line([[91, 14], [86, 16]], dark[2]), ink);
  // Reeds, stones, and a hippo who was here first.
  for (let i = 0; i < 15; i++) { const x = [2, 6, 9, 13, 17, 21, 26, 238, 242, 246, 249, 253, 256, 259, 234][i], n = 13 + ((i * 7) % 12); p.curve([[x, 117], [x + 1, 117 - n * 0.6], [x + 3 - (i % 3) * 3, 117 - n]], i % 2 ? dark[2] : dark[3], [2, 1]); if (i % 3 === 0) p.rect(x + 2 - (i % 3), 112 - n, 2, 5, dark[1]); }
  part(p, (l) => l.blob([[205, 110], [207, 104], [214, 102], [224, 103], [232, 106], [233, 110]], dark[4]).rect(210, 100, 3, 3, dark[4]).rect(217, 100, 3, 3, dark[4]).oval(230, 106, 2.4, 2, dark[5]), ink);
  p.rect(211, 102, 2, 2, ink).rect(218, 102, 2, 2, ink).dot(230, 105, ink).rect(198, 111, 42, 1, white).rect(202, 113, 30, 1, grey[4]);
  return p;
};
