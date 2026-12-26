// Our own: a potting bench at dusk, where the old computers have been given something to do.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'Old computers on a potting bench: ferns and a frog in one, a hen on her nest in the other.';

const ink = '#1b1a22', dark = shades('#323139'), shell = shades('#d1d0d5'), pink = shades('#e8548f'), green = shades('#6fc96a'), yellow = shades('#f1d44c'), leaf = shades('#3f8f5a'), wood = shades('#8a5a55');

export default (w, h) => {
  const p = new Pic(w, h, dark[3]);
  // The boards of the shed, and a window with the last of the day in it.
  for (let i = 0; i < 14; i++) { const x = -4 + i * 20; p.rect(x, 0, 19, 84, i % 3 === 1 ? '#3a3843' : dark[4]).rect(x + 19, 0, 1, 84, ink).rect(x, 0, 1, 84, '#45424f'); const k = 24 + hash(i, 1, 1, 1) * 34; p.curve([[x + 6, k], [x + 8, k + 5], [x + 6, k + 11]], dark[2]); }
  const pane = new Pic(w, h, bands([dark[5], pink[2], pink[3], pink[4], yellow[5]], (x, y) => (y - 6) / 40, { soft: 0.5 }));
  hills(pane, 42, 4, 16, pink[1], 3); hills(pane, 48, 3, 12, dark[2], 6); pane.oval(142, 14, 3, 3, yellow[6]);
  part(p, (l) => l.rect(98, 5, 56, 46, wood[3]).rect(98, 5, 56, 1, wood[5]), ink);
  p.put(pane, 0, 0, { only: (x, y) => x >= 102 && x < 150 && y >= 9 && y < 46 });
  p.rect(125, 9, 2, 37, wood[2]).rect(102, 26, 48, 2, wood[2]).rect(94, 50, 64, 4, wood[4]).rect(94, 50, 64, 1, wood[6]).rect(94, 53, 64, 1, wood[1]);

  // The bench.
  p.rect(0, 80, w, 27, bands([wood[4], wood[3], wood[3]], (x, y) => (y - 80) / 27, { soft: 0.5 })).rect(0, 80, w, 1, wood[5]).rect(0, 107, w, 8, wood[2]).rect(0, 107, w, 1, wood[5]).rect(0, 114, w, 1, wood[1]);
  for (const [x, y, n] of [[0, 90, 60], [70, 86, 50], [140, 93, 60], [30, 101, 40], [180, 102, 70], [214, 88, 46]]) p.rect(x, y, n, 1, wood[2]);

  /** A big old screen without its glass: a case, a frame, and a dark hole to put things in. Gives back the hole. */
  const screen = (x, y, a, b) => {
    p.oval(x + a / 2, y + b + 4, a / 2 + 6, 3, wood[1]);
    part(p, (l) => l.rect(x + 14, y + b - 2, a - 28, 7, shell[2]).rect(x + 10, y + b + 3, a - 20, 3, shell[3]), ink);
    part(p, (l) => l.poly([[x + 2, y], [x + a - 2, y], [x + a, y + 2], [x + a, y + b - 2], [x + a - 2, y + b], [x + 2, y + b], [x, y + b - 2], [x, y + 2]], shell[4]).rect(x + 2, y, a - 4, 2, shell[5]).rect(x, y + 2, 2, b - 4, shell[5]).rect(x + a - 2, y + 2, 2, b - 3, shell[2]).rect(x + 2, y + b - 1, a - 3, 2, shell[2]), ink);
    p.rect(x + a - 22, y + b - 7, 5, 2, shell[2]).rect(x + a - 14, y + b - 7, 5, 2, shell[2]).rect(x + 8, y + b - 7, 10, 1, shell[2]).rect(x + a - 6, y + b - 7, 2, 2, green[5]);
    return part(p, (l) => l.poly([[x + 9, y + 7], [x + a - 9, y + 7], [x + a - 7, y + 9], [x + a - 7, y + b - 13], [x + a - 9, y + b - 11], [x + 9, y + b - 11], [x + 7, y + b - 13], [x + 7, y + 9]], dark[1]), shell[1]);
  };
  const inside = (hole, draw) => { const l = p.layer(); draw(l); p.put(l, 0, 0, { only: (x, y) => hole.get(x, y) === dark[1] }); };
  /** A fern leaf: a bent stalk with pairs of small leaves. */
  const fern = (l, pts, c, lit, n = 9) => { l.curve(pts, c); for (let i = 1; i < n; i++) { const t = i / n, [a, b, d] = pts, at = (j) => (1 - t) ** 2 * a[j] + 2 * t * (1 - t) * b[j] + t * t * d[j], long = 5.5 * (1 - t) + 1, dir = d[0] > a[0] ? 1 : -1; l.line([[at(0), at(1)], [at(0) + dir * 2, at(1) - long]], lit).line([[at(0), at(1)], [at(0) + dir * 2 - dir, at(1) + long]], c); } };

  // The first: a jungle under a pink lamp, with a frog.
  const one = screen(10, 12, 78, 66);
  inside(one, (l) => {
    l.rect(0, 0, 100, 90, bands([pink[2], pink[1], dark[1]], (x, y) => (y - 18) / 40, { soft: 0.5 })).rect(30, 19, 38, 3, pink[6]);
    for (const [a, b, c] of [[[34, 60], [30, 40], [20, 30]], [[48, 62], [52, 36], [44, 25]], [[62, 62], [66, 40], [80, 30]]]) fern(l, [a, b, c], leaf[2], leaf[3]);
    l.blob([[10, 60], [24, 56], [40, 59], [58, 55], [74, 58], [90, 56], [90, 80], [10, 80]], wood[1]).line([[16, 58], [26, 56], [40, 58], [58, 55], [74, 57], [84, 56]], leaf[4], 3);
    for (const [a, b, c] of [[[28, 64], [20, 46], [14, 44]], [[30, 64], [38, 42], [50, 40]], [[74, 64], [82, 46], [88, 44]]]) fern(l, [a, b, c], leaf[3], green[4]);
    for (const [x, y, r] of [[70, 57, 5], [77, 59, 3]]) l.rect(x - 1, y, 2, 7, shell[5]).oval(x, y - 1, r, r * 0.6, pink[4]).rect(x - 2, y - 2, 1, 1, shell[6]).rect(x + 1, y - 3, 1, 1, shell[6]);
  });
  part(p, (l) => l.blob([[43, 66], [42, 60], [46, 55], [54, 53], [61, 56], [64, 62], [63, 66]], green[4]).oval(47, 53, 3, 3, green[5]).oval(57, 52, 3, 3, green[5]).rect(46, 52, 3, 3, yellow[5]).rect(56, 51, 3, 3, yellow[5]).rect(47, 53, 2, 1, ink).rect(57, 52, 2, 1, ink).line([[45, 59], [51, 61], [59, 58]], leaf[2]).rect(41, 65, 7, 2, green[3]).rect(56, 65, 8, 2, green[3]).rect(48, 62, 8, 3, green[6]), ink);
  // Ivy that has found the way out.
  const ivy = (pts) => { p.curve(pts, leaf[1]); pts.forEach(([x, y], i) => part(p, (l) => l.poly([[x - 3, y - 2], [x, y - 3], [x + 3, y - 2], [x + 3, y + 1], [x, y + 4], [x - 3, y + 1]], i % 2 ? leaf[4] : green[4]).rect(x, y - 1, 1, 4, leaf[2]), ink)); };
  ivy([[24, 9], [15, 11], [7, 17], [5, 27], [8, 37], [4, 47]]); ivy([[34, 8], [44, 10], [54, 7]]);

  // The second: straw, and a hen who does not want to be asked.
  const two = screen(172, 16, 78, 62);
  inside(two, (l) => l.rect(170, 20, 90, 60, bands([dark[2], dark[1]], (x, y) => (y - 24) / 30, { soft: 0.5 })).blob([[172, 58], [190, 52], [212, 56], [234, 52], [250, 58], [250, 80], [172, 80]], yellow[2]));
  part(p, (l) => {
    l.blob([[187, 60], [189, 46], [196, 40], [203, 44], [214, 47], [226, 42], [234, 33], [237, 45], [233, 58], [222, 66], [200, 66]], shell[5]);
    l.blob([[191, 45], [190, 33], [196, 27], [203, 30], [204, 40], [202, 48]], shell[5]);
    l.each((c, x, y) => (y > 57 + 2 * Math.sin(x / 4) ? shell[3] : x > 226 && y > 36 ? shell[4] : c));
  }, ink);
  p.curve([[206, 50], [210, 57], [220, 59], [228, 53]], shell[2]).line([[211, 52], [217, 54]], shell[3]).line([[219, 51], [224, 50]], shell[3]);
  part(p, (l) => l.rect(192, 24, 3, 4, pink[4]).rect(195, 22, 3, 6, pink[4]).rect(198, 24, 3, 4, pink[4]).rect(191, 37, 3, 5, pink[4]), ink);
  part(p, (l) => l.poly([[189, 32], [189, 36], [184, 35]], yellow[4]), ink); p.rect(195, 32, 2, 2, ink).rect(194, 31, 3, 1, ink);
  for (let i = 0; i < 40; i++) { const x = 180 + hash(i, 1, 2, 2) * 60, y = 61 + hash(i, 2, 2, 2) * 7; p.line([[x, y], [x + 3 + hash(i, 3, 2, 2) * 5, y + (hash(i, 4, 2, 2) - 0.5) * 6]], [yellow[4], yellow[3], yellow[5]][i % 3]); }
  // One chick on the roof, one in the cup.
  const chick = (x, y, flip) => p.stamp(x, y, '..iiii...\n.iyyyyi..\nioyiyyyi.\n.iyyyyyii\n.iyyyyyyi\n.iyydyyi.\n..iyyyi..\n...oio...', { i: ink, y: yellow[5], d: yellow[3], o: yellow[3] }, { flip });
  chick(216, 7, false);

  // A can for watering, seed packets, and a keyboard that has come up nicely.
  part(p, (l) => l.line([[128, 64], [140, 62], [139, 76], [130, 80]], dark[5], 2).line([[110, 76], [100, 62], [97, 59]], pink[3], 3).poly([[94, 60], [99, 55], [101, 57], [96, 62]], pink[5]).rect(110, 62, 20, 20, pink[4]).rect(110, 62, 20, 2, pink[6]).rect(110, 62, 2, 20, pink[5]).rect(126, 64, 4, 18, pink[2]).rect(110, 74, 20, 1, pink[2]), ink);
  p.oval(130, 104, 44, 2, wood[1]);
  part(p, (l) => {
    l.poly([[96, 88], [164, 88], [168, 100], [92, 100]], shell[3]).rect(92, 100, 77, 4, shell[2]).rect(96, 88, 69, 1, shell[5]);
    [[98, 90, 12], [97, 94, 12], [96, 98, 13]].forEach(([x, y, n], j) => { for (let i = 0; i < n; i++) if ((i * 5 + j * 3) % 7 !== 2) l.rect(x + i * 5 + j, y, 4, 3, shell[5]).rect(x + i * 5 + j, y + 2, 4, 1, shell[4]); else l.rect(x + i * 5 + j, y, 4, 3, wood[1]); });
    l.rect(161, 97, 4, 3, pink[4]);
  }, ink);
  for (const [x, y, n] of [[110, 91, 7], [145, 91, 9], [130, 95, 8], [118, 99, 10], [153, 99, 7], [99, 95, 6]]) part(p, (l) => l.rect(x, y - n, 1, n, leaf[4]).oval(x - 2, y - n, 2, 1, green[4]).oval(x + 3, y - n - 1, 2, 1, green[5]), ink);
  // The mouse, and a snail that means to have it.
  p.curve([[168, 98], [178, 95], [186, 99], [194, 97]], ink);
  part(p, (l) => l.oval(202, 98, 8, 4, shell[4]).rect(195, 99, 15, 3, shell[3]).rect(200, 94, 1, 4, shell[1]).rect(196, 95, 3, 1, shell[6]), ink);
  part(p, (l) => l.rect(219, 100, 20, 3, yellow[4]).rect(219, 95, 4, 6, yellow[4]).rect(218, 91, 1, 4, yellow[4]).rect(222, 91, 1, 4, yellow[4]).oval(231, 95, 6, 6, pink[4]).ring(231, 95, 3, 3, pink[2]).rect(231, 95, 2, 1, pink[2]).rect(228, 90, 4, 1, pink[6]), ink);
  part(p, (l) => l.rect(28, 90, 16, 14, wood[5]).rect(26, 88, 20, 4, wood[5]).rect(26, 88, 20, 1, wood[6]).rect(40, 92, 4, 12, wood[3]), ink);
  part(p, (l) => l.rect(35, 78, 2, 10, leaf[3]).oval(36, 74, 6, 6, yellow[4]).oval(36, 74, 2.4, 2.4, wood[2]).oval(31, 84, 3, 1.4, green[4]).oval(41, 83, 3, 1.4, green[4]), ink);
  chick(56, 95, true); chick(72, 98, false);
  return p;
};
