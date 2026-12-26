// Our own: the Sphinx on the night shift, with a small fox and one lamp for company.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'The Sphinx under a sky full of stars, a fox on its paw, and a camel resting by a lamplit tent.';

const night = shades('#3c3f4c'), stone = shades('#6b7280'), ash = shades('#a3abb8'), bone = '#e8e6df', ink = '#14151c', dark = '#24262f', lamp = '#f0c374', ember = shades('#c98a4b');

export default (w, h) => {
  const p = new Pic(w, h, bands(['#1c1e27', dark, '#2b2d38', '#343744', night[4]], (x, y) => y / 88, { soft: 0.5 }));
  // The Milky Way leans across the sky.
  const band = (x, y) => Math.abs(y + 14 - (x - 100) * 0.52 + 5 * Math.sin(x / 19)) / (9 + 4 * Math.sin(x / 13));
  p.all((x, y) => { if (y > 84) return null; const d = band(x, y); return d < 0.3 ? '#5a6070' : d < 0.55 && (x + y) % 2 ? '#5a6070' : d < 0.95 ? '#464a59' : d < 1.2 && (x + y) % 2 ? '#464a59' : d < 1.7 ? '#343744' : null; });
  stars(p, 150, [ash[4], bone, stone[4]], 4, (x, y) => y < 78);
  stars(p, 260, [bone, bone, ash[3]], 9, (x, y) => y < 80 && band(x, y) < 0.7);
  // Three in a row, which the builders knew well.
  for (const [x, y] of [[204, 10], [214, 14], [223, 19]]) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], ash[4]).dot(x, y, '#ffffff');

  // The great pyramid, course on course, too near to get all of it in.
  for (let y = 0; y < 90; y++) { const row = y >> 2, far = (row * 4 + 17) * 0.84; for (let x = Math.round(70 - far); x <= 70 + far; x++) p.dot(x, y, y % 4 === 3 && x > 76 - far ? '#2f323e' : hash(x >> 1, row, 3, 3) < 0.07 && x % 2 ? '#2f323e' : hash(x >> 3, row, 5, 3) < 0.16 ? '#454959' : night[4]); if (y % 4 === 0) p.rect(70 - far, y, 5, 1, stone[4]).rect(68 + far, y, 3, 1, stone[4]); else p.rect(70 - far, y, 1, 1, stone[4]).rect(70 + far, y, 1, 1, stone[2]); }

  // Sand, in long low swells.
  const sand = (y0, high, long, c, lit, off) => { for (let x = 0; x < w; x++) { const y = Math.round(y0 - high * Math.sin((x + off) / long)); for (let j = y; j < h; j++) p.dot(x, j, c); p.dot(x, y, lit); } };
  sand(86, 2, 27, stone[3], stone[4], 20);

  // The Sphinx: back, haunch, long paws, and a head that has lost its nose.
  const body = part(p, (l) => {
    l.blob([[10, 100], [6, 88], [12, 74], [26, 68], [48, 70], [72, 68], [90, 62], [104, 60], [112, 70], [114, 100]], stone[5]);
    l.blob([[8, 102], [6, 90], [14, 80], [28, 78], [40, 88], [44, 102]], stone[5]);
    l.poly([[82, 102], [90, 88], [110, 86], [150, 90], [158, 93], [160, 102]], ash[3]);
  }, ink);
  body.each((c, x, y) => { if (c === ink) return c; const wear = (y + Math.round(1.4 * Math.sin(x / 9))) % 7; return y > 96 ? stone[3] : c === stone[5] ? (wear === 0 ? stone[3] : y < 74 || x < 12 ? ash[3] : wear === 1 ? ash[3] : c) : wear === 3 ? stone[5] : y < 92 ? ash[5] : c; }); p.put(body);
  // The haunch, and the hind foot under it.
  p.blob([[12, 100], [11, 90], [17, 82], [28, 80], [38, 86], [42, 96], [40, 102]], (x, y) => (y < 84 || x < 15 ? ash[4] : y > 95 ? stone[3] : ash[3])).curve([[22, 81], [32, 81], [39, 87], [43, 96], [43, 101]], ink).curve([[18, 83], [28, 80], [36, 84]], ash[5]);
  part(p, (l) => l.blob([[14, 103], [16, 97], [40, 95], [60, 96], [64, 100], [62, 104]], (x, y) => (y < 98 ? ash[5] : ash[3])), ink); p.line([[57, 98], [57, 101]], ink).line([[61, 99], [61, 101]], ink);
  p.line([[88, 101], [92, 95], [150, 95]], ink); for (const x of [146, 151, 155]) p.line([[x, 95], [x + 1, 101]], ink);
  // Its headcloth and face, looking right.
  const head = part(p, (l) => {
    l.blob([[86, 72], [80, 58], [82, 40], [92, 28], [106, 25], [118, 29], [120, 38], [116, 62], [108, 76], [96, 80]], stone[5]);
    l.poly([[106, 34], [121, 34], [123, 40], [122, 44], [125, 48], [123, 51], [124, 54], [122, 57], [121, 62], [112, 66], [104, 62]], ash[5]);
  }, ink);
  head.each((c, x, y) => { if (c === ink || c === ash[5]) return c; const k = Math.floor((x * 0.32 + y) / 4); return x > 104 && y > 62 ? stone[3] : k % 2 ? ash[4] : stone[4]; }); p.put(head);
  p.poly([[104, 34], [121, 32], [121, 36], [105, 38]], stone[2]).line([[104, 38], [103, 62]], ink).line([[111, 41], [119, 41]], ink).rect(113, 43, 6, 3, bone).rect(116, 43, 2, 3, ink).line([[112, 46], [119, 46]], ink).line([[117, 55], [123, 55]], ink).line([[122, 47], [122, 51]], stone[3]).rect(121, 50, 3, 2, stone[3]).blob([[105, 44], [108, 43], [109, 49], [106, 52]], stone[5]).line([[110, 63], [120, 61]], stone[4]).line([[106, 45], [107, 50]], ink);
  p.line([[84, 46], [88, 35], [97, 28]], bone).dots([[90, 60], [91, 60], [91, 61], [98, 44], [99, 44], [99, 45], [87, 52]], stone[2]);

  sand(103, 1.6, 23, stone[4], ash[4], 60);
  // The fox, on the end of the paw.
  part(p, (l) => l.blob([[137, 89], [136, 83], [140, 79], [145, 82], [146, 89]], ember[5]).oval(145, 77, 4, 3, ember[5]).poly([[141, 76], [138, 67], [145, 74]], ember[5]).poly([[145, 74], [148, 67], [149, 77]], ember[5]).poly([[147, 77], [152, 79], [147, 80]], bone).line(smooth([[138, 88], [131, 88], [129, 83]]), ember[4], [4, 2]), ink);
  p.dot(147, 77, ink).dot(151, 79, ink).line([[143, 82], [145, 88]], bone).line([[140, 70], [143, 74]], ember[2]).rect(128, 82, 2, 2, bone);

  // The tent, with somebody's tea on.
  p.oval(226, 109, 44, 6, (x, y) => { const d = Math.hypot((x - 226) / 44, (y - 109) / 6); return d < 0.72 || (x + y) % 2 ? '#94826f' : null; });
  part(p, (l) => l.poly([[210, 106], [217, 74], [242, 66], [272, 78], [272, 106]], ember[2]).poly([[210, 106], [217, 74], [234, 80], [240, 106]], lamp).poly([[214, 106], [219, 84], [231, 86], [236, 106]], '#f8dfa4'), ink);
  const cloth = p.layer().poly([[215, 75], [243, 66], [274, 78], [284, 107], [242, 107], [233, 81]], bone); cloth.each((c, x, y) => (Math.floor((x - y * 0.32) / 6) % 2 ? night[2] : x > 248 ? stone[4] : ash[4])); p.put(cloth.outline(ink));
  p.line([[243, 67], [243, 60]], ink, 2).poly([[244, 60], [252, 62], [244, 65]], ember[3]).line([[218, 74], [218, 106]], ember[2]);
  part(p, (l) => l.rect(224, 87, 6, 8, lamp).rect(224, 85, 6, 2, ember[2]).rect(224, 95, 6, 2, ember[2]), ink); p.line([[227, 79], [227, 83]], ink).rect(226, 89, 2, 4, '#ffffff');
  part(p, (l) => l.blob([[224, 112], [222, 107], [226, 104], [232, 104], [235, 107], [233, 112]], ash[4]).line([[222, 107], [218, 104]], ash[4], 1.6).rect(227, 101, 4, 3, ash[5]), ink); p.rect(224, 106, 2, 4, bone);
  p.curve([[215, 101], [213, 98], [216, 94], [214, 90]], ash[5]);

  // The camel, folded up for the night.
  part(p, (l) => {
    l.line(smooth([[160, 101], [157, 104], [158, 108]]), stone[3], 2);
    l.blob([[160, 109], [159, 100], [164, 94], [169, 93], [173, 85], [178, 86], [181, 94], [187, 98], [189, 106], [184, 110]], ash[3]).line(smooth([[184, 104], [192, 104], [194, 96], [193, 86], [196, 82]]), ash[3], [9, 6, 5, 5]).blob([[193, 82], [196, 78], [201, 79], [206, 83], [206, 86], [200, 87], [195, 86]], ash[3]).poly([[194, 80], [193, 76], [197, 79]], ash[3]).line([[166, 110], [180, 110]], ash[3], 3).line([[182, 110], [194, 110]], ash[3], 3);
  }, ink);
  part(p, (l) => l.poly([[165, 96], [170, 90], [172, 85], [178, 85], [182, 94], [184, 99], [182, 104], [167, 104]], ember[3]), ink); p.line([[167, 97], [183, 97]], bone).line([[167, 101], [183, 101]], lamp); for (let x = 168; x < 183; x += 3) p.dot(x, 105, lamp);
  p.line([[198, 82], [200, 82]], ink).dot(205, 84, ink).line([[202, 80], [200, 87]], ember[3]).line([[164, 111], [193, 111]], stone[2]);
  return p;
};
