// Our own: a painted wall, with a family out in the marsh in their papyrus boat.
import { Pic, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An old painted wall of a family in a papyrus boat, with a cat, ducks, an ibis and a blue hippo below.';

const sand = '#ece4d4', gold = shades('#cc9a45'), straw = shades('#d9b878'), ink = '#4a2c17', white = '#fbf7ec', skin = shades('#a9623e'), tan = shades('#d8a262'), hair = '#2f1d14', teal = shades('#5d9b96'), water = '#bcd3c6', green = shades('#87935a'), brick = '#b4553b';

export default (w, h) => {
  const p = new Pic(w, h, sand);
  // The plaster, a little uneven.
  for (let i = 0; i < 26; i++) p.oval(hash(i, 1, 8, 1) * w, 18 + hash(i, 2, 8, 1) * 60, 9 + hash(i, 3, 8, 1) * 14, 2 + hash(i, 4, 8, 1) * 2, i % 2 ? '#e6dcc8' : '#f1eadc');

  // The top border: bound bundles of reeds, over a row of coloured blocks.
  p.rect(0, 0, w, 14, straw[5]);
  for (let x = -3, i = 0; x < w; x += 9, i++) { const c = [brick, teal[4], gold[4]][i % 3]; p.poly([[x + 1, 0], [x + 8, 0], [x + 5.5, 4], [x + 7, 11], [x + 2, 11], [x + 3.5, 4]], c).rect(x + 3, 3, 3, 2, white).line([[x + 4, 6], [x + 4, 10]], white).rect(x, 0, 1, 11, ink); }
  p.rect(0, 11, w, 1, ink).rect(0, 15, w, 1, ink);
  for (let x = 0, i = 0; x < w; x += 6, i++) p.rect(x, 12, 5, 3, [gold[3], teal[3], white, brick][i % 4]).rect(x + 5, 12, 1, 3, ink);

  // Water, drawn the old way in zigzags that stand on end.
  p.rect(0, 80, w, 30, water).rect(0, 80, w, 1, teal[2]);
  for (let x = 2; x < w; x += 6) for (let y = 81; y < 109; y++) p.dot(x + [0, 1, 2, 1][(y + (x % 4)) & 3], y, x % 12 < 6 ? teal[5] : '#a3c4b8');
  // The bottom border.
  p.rect(0, 109, w, 6, gold[3]).rect(0, 109, w, 1, ink).rect(0, 113, w, 2, brick).rect(0, 112, w, 1, ink);

  // The thicket, stems behind and heads on top.
  const umbel = (x, y, r, c) => part(p, (l) => l.poly([[x - 1, y], [x - r, y - r * 0.9], [x - r * 0.5, y - r * 1.25], [x, y - r * 1.35], [x + r * 0.5, y - r * 1.25], [x + r, y - r * 0.9], [x + 1, y]], (a, b) => (b > y - r * 0.4 ? green[2] : Math.abs(a - x) % 3 === 0 ? c[3] : c[5])), ink);
  const reeds = [[207, 58], [214, 38], [221, 52], [227, 30], [234, 44], [240, 28], [246, 50], [252, 34], [258, 46], [211, 70], [224, 68], [237, 64], [249, 68]];
  for (const [x, y] of reeds) p.rect(x - 1, y, 3, 82 - y, green[1]).rect(x - 1, y, 2, 82 - y, green[3]).rect(x - 1, y, 1, 82 - y, green[5]);
  reeds.forEach(([x, y], i) => umbel(x, y, i > 8 ? 5 : 7, i % 3 === 1 ? straw : i % 3 ? gold : green));
  // A nest in it, with three eggs and somebody on top.
  part(p, (l) => l.poly([[219, 60], [243, 60], [238, 67], [224, 67]], gold[3]).oval(225, 58, 2, 3, white).oval(230, 58, 2, 3, white), ink); for (let x = 222; x < 242; x += 3) p.line([[x, 61], [x + 2, 66]], gold[5]);

  // Ducks getting out of the way, wings up.
  const duck = (x, y, f = 1, c = gold) => part(p, (l) => { const X = (q) => q.map(([a, b]) => [x + a * f, y + b]); l.poly(X([[-2, 0], [-10, -9], [-5, -10], [2, -5], [5, 0]]), c[3]).poly(X([[1, 0], [1, -10], [6, -10], [7, -2]]), c[5]).blob(X([[-9, 3], [-3, 0], [6, -1], [9, 1], [5, 5], [-3, 5]]), white).poly(X([[-8, 2], [-15, 1], [-14, 4], [-15, 6], [-7, 5]]), c[4]).line(X([[8, 1], [13, -1]]), teal[3], 2.6).oval(x + 14 * f, y - 2, 2, 1.7, teal[3]).line(X([[16, -2], [19, -1]]), brick, 1.4); }, ink).get(0, 0) || p.dot(x + 15 * f, y - 3, white);
  duck(184, 31, 1); duck(128, 27, -1, straw);
  part(p, (l) => { const X = (q) => q.map(([a, b]) => [236 + a, 57 + b]); l.blob(X([[-8, 1], [-2, -4], [5, -3], [7, 2], [0, 4], [-7, 4]]), tan[4]).line(X([[-6, 0], [-9, -5]]), teal[3], 2.6).oval(227, 51, 2, 2, teal[3]).line(X([[-11, -6], [-14, -5]]), brick, 1.4); }, ink); p.dot(226, 51, white);

  // An ibis on a mud bank, among lotuses.
  part(p, (l) => l.blob([[-8, 86], [6, 78], [30, 77], [46, 82], [44, 88], [-8, 90]], straw[3]), ink);
  p.line([[24, 58], [25, 68], [23, 79]], ink).line([[29, 58], [30, 68], [32, 79]], ink).line([[22, 79], [27, 79]], ink).line([[31, 79], [36, 79]], ink);
  part(p, (l) => l.blob([[12, 54], [18, 46], [28, 44], [36, 48], [36, 55], [27, 59], [17, 58]], white).poly([[20, 55], [10, 52], [6, 58], [12, 62], [20, 60]], hair), ink);
  part(p, (l) => l.line(smooth([[34, 50], [41, 45], [39, 38], [41, 33]]), hair, [4, 3, 3]).oval(42, 32, 3, 2.4, hair).line(smooth([[44, 32], [51, 34], [53, 41]]), hair, [2.4, 1.6, 1]), ink); p.dot(43, 31, white).curve([[18, 50], [25, 53], [32, 51]], straw[4]);
  const lotus = (x, y, r, n) => { p.curve([[x, y], [x + 1, y + n / 2], [x - 1, y + n]], green[2]); part(p, (l) => l.poly([[x - r, y - r], [x - r * 0.45, y - r * 0.75], [x, y - r * 1.35], [x + r * 0.45, y - r * 0.75], [x + r, y - r], [x + r * 0.35, y + 1], [x - r * 0.35, y + 1]], white).poly([[x - r * 0.3, y], [x, y - r], [x + r * 0.3, y]], teal[5]), ink); };
  lotus(5, 60, 6, 20); lotus(56, 66, 7, 16); lotus(47, 74, 5, 9);

  // The boat: bundles of papyrus, bound with rope, both ends in flower.
  const hull = smooth([[64, 48], [66, 62], [78, 74], [110, 79], [150, 79], [182, 74], [195, 62], [197, 48]]), keel = smooth([[201, 48], [200, 66], [186, 81], [152, 88], [108, 88], [74, 81], [60, 66], [60, 48]]);
  umbel(62, 48, 8, straw); umbel(199, 48, 8, straw);
  const boat = part(p, (l) => l.poly([...hull, ...keel], gold[4]), ink);
  boat.each((c, x, y) => { if (c === ink) return c; const top = hull.reduce((b, q) => (Math.abs(q[0] - x) < Math.abs(b[0] - x) ? q : b))[1], d = y - top; return x < 68 || x > 192 ? (x % 3 ? gold[5] : gold[3]) : d < 2 ? straw[6] : d % 3 === 2 ? gold[2] : gold[4]; }); p.put(boat);
  for (const x of [80, 95, 111, 130, 149, 165, 180]) for (const d of [0, 2]) for (let y = 60; y < 90; y++) if (boat.has(x + d, y) && boat.get(x + d, y) !== ink) p.dot(x + d, y, brick);

  // People as the old painters set them down: heads from the side, shoulders from the front.
  const head = (l, x, y, c, long) => l.blob([[x - 6, y + 1], [x - 5, y - 5], [x, y - 7], [x + 4, y - 5], [x + 3, y - 1], [x, y + 3], [x + 1, y + long], [x - 6, y + long]], hair).blob([[x - 1, y - 3], [x + 4, y - 3], [x + 6, y + 1], [x + 4, y + 4], [x, y + 4]], c).rect(x, y + 4, 3, 3, c);
  const face = (x, y, band) => p.rect(x + 1, y - 1, 4, 1, hair).rect(x + 1, y, 3, 1, white).dot(x + 2, y, hair).rect(x + 1, y + 1, 3, 1, hair).line([[x - 5, y - 3], [x + 4, y - 4]], band);
  const man = (x, y, arms) => {
    part(p, (l) => {
      l.rect(x - 6, y - 14, 4, 13, skin[3]).rect(x + 3, y - 14, 4, 13, skin[4]).rect(x - 6, y - 2, 7, 2, skin[3]).rect(x + 3, y - 2, 7, 2, skin[4]);
      l.poly([[x - 8, y - 38], [x + 8, y - 38], [x + 5, y - 24], [x - 5, y - 24]], skin[4]).poly([[x - 6, y - 26], [x + 6, y - 26], [x + 11, y - 12], [x - 8, y - 12]], white);
      for (const a of arms) l.line(a.map(([i, j]) => [x + i, y + j]), skin[4], 3);
      head(l, x, y - 46, skin[4], 7);
      l.poly([[x - 7, y - 38], [x + 7, y - 38], [x + 4, y - 34], [x - 4, y - 34]], teal[4]).rect(x - 5, y - 38, 11, 1, gold[5]).rect(x - 5, y - 26, 11, 2, gold[3]);
    }, ink);
    face(x, y - 46, brick); p.line([[x + 2, y - 23], [x + 6, y - 13]], straw[4]).line([[x + 5, y - 23], [x + 9, y - 13]], straw[4]);
  };
  // He steers at the back.
  part(p, (l) => l.line([[90, 30], [66, 98]], tan[3], 2.4).poly([[70, 86], [74, 88], [66, 106], [60, 104]], tan[4]), ink);
  man(94, 79, [[[-7, -37], [-13, -28], [-11, -22]], [[7, -37], [1, -30], [-7, -33]]]);
  // She sits in the middle with a flower.
  part(p, (l) => { l.blob([[116, 82], [115, 72], [119, 62], [127, 62], [130, 69], [142, 70], [144, 76], [142, 82]], white).poly([[118, 56], [130, 56], [128, 66], [120, 66]], white).line([[129, 57], [136, 62], [143, 57]], tan[4], 2.6).line([[119, 57], [122, 66], [132, 69]], tan[4], 2.6); head(l, 124, 47, tan[4], 14); l.poly([[118, 54], [130, 54], [127, 58], [121, 58]], teal[4]); }, ink); face(124, 47, gold[5]);
  p.line([[134, 80], [142, 80]], straw[4]).line([[132, 77], [142, 77]], straw[4]); lotus(145, 53, 5, 6); part(p, (l) => l.poly([[121, 41], [123, 35], [126, 41]], straw[5]), ink);
  // He poles at the front.
  part(p, (l) => l.line([[166, 30], [175, 103]], tan[3], 2.4), ink);
  man(155, 79, [[[7, -37], [11, -30], [13, -36]], [[-7, -37], [-1, -29], [13, -29]]]);
  // The cat has seen the ducks.
  part(p, (l) => l.line(smooth([[183, 73], [178, 70], [180, 62], [177, 57]]), gold[4], 2.4).blob([[182, 76], [182, 67], [186, 59], [190, 58], [192, 66], [191, 75]], gold[4]).line([[190, 63], [196, 57]], gold[4], 2.4).oval(190, 54, 4, 3.4, gold[4]).poly([[186, 53], [186, 47], [190, 51]], gold[4]).poly([[190, 51], [194, 47], [194, 53]], gold[4]), ink); p.rect(191, 53, 2, 1, ink).dot(194, 55, ink).rect(184, 66, 2, 1, gold[2]).rect(187, 69, 2, 1, gold[2]).rect(185, 72, 2, 1, gold[2]).rect(188, 64, 2, 1, gold[2]);

  // Under water: a blue hippo with flowers painted on it, and fish.
  part(p, (l) => l.rect(13, 100, 5, 7, teal[2]).rect(21, 100, 5, 7, teal[2]).rect(33, 100, 5, 7, teal[2]).blob([[7, 98], [9, 90], [20, 87], [34, 87], [40, 88], [48, 88], [55, 93], [57, 99], [52, 102], [45, 101], [38, 104], [14, 104]], teal[3]).oval(41, 87, 1.6, 1.6, teal[3]), ink);
  p.curve([[12, 92], [20, 89], [33, 89]], teal[5]).rect(45, 90, 3, 2, white).rect(46, 90, 2, 2, ink).dot(55, 94, ink).line([[48, 99], [56, 98]], ink).line([[22, 103], [22, 96]], ink).line([[22, 97], [18, 92]], ink).line([[22, 97], [22, 91]], ink).line([[22, 97], [26, 92]], ink).line([[18, 92], [26, 92]], ink).line([[34, 101], [34, 95]], ink).line([[34, 96], [31, 93]], ink).line([[34, 96], [37, 93]], ink);
  const fish = (x, y, f, c) => part(p, (l) => { const X = (q) => q.map(([a, b]) => [x + a * f, y + b]); l.blob(X([[-7, 0], [-2, -5], [5, -3], [8, 0], [5, 3], [-2, 5]]), c[4]).poly(X([[-5, 0], [-12, -4], [-11, 0], [-12, 4]]), c[3]).poly(X([[-4, -3], [0, -7], [4, -3]]), c[3]).line(X([[-2, -3], [-3, 0], [-2, 3]]), c[2]).line(X([[1, -3], [0, 0], [1, 3]]), c[2]); }, ink) && p.dot(x + 5 * f, y - 1, ink);
  fish(101, 98, 1, gold); fish(131, 101, -1, tan); fish(156, 97, 1, gold); fish(207, 97, -1, tan); fish(240, 99, 1, gold);

  // Where the plaster has come away.
  const gone = (pts) => { const l = part(p, (q) => q.poly(pts, straw[3]), ink); l.each((c, x, y) => (c === ink ? straw[1] : l.get(x - 1, y - 1) === ink || l.get(x, y - 1) === ink || l.get(x, y - 2) === ink ? straw[2] : (y % 7 === 0 || (x + (y / 7 | 0) * 5) % 15 === 0) ? straw[2] : c)); p.put(l); };
  gone([[-2, -2], [44, -2], [40, 5], [33, 7], [30, 14], [19, 17], [12, 24], [6, 25], [-2, 34]]);
  gone([[262, 78], [255, 82], [252, 90], [244, 104], [234, 110], [231, 117], [262, 117]]);
  p.line([[30, 15], [36, 22], [35, 27], [42, 31]], straw[2]).line([[255, 82], [247, 78], [244, 73]], straw[2]);
  return p;
};
