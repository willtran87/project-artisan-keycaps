// Our own: a bedroom at dusk, with one of the two in it already asleep.
import { Pic, bands, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Somebody asleep under a lilac quilt at dusk, and a white cat at the foot of the bed about to follow.';

const lilac = shades('#a896c4'), soft = shades('#c6b2da'), blue = shades('#b4dcea'), pink = shades('#ecc4de'), white = '#f4f3f8', off = '#e4e4e8', shade = '#cfcade', ink = '#54467a', wood = ['#6d5a92', '#8a76ae', '#a896c4', '#c0aed8'], lamp = '#fbe9c0', gold = '#e9c88f', hair = shades('#8b6f9c'), face = '#f7dcd6';

export default (w, h) => {
  // The wall, with a paper of thin stripes, and the floor.
  const p = new Pic(w, h, (x) => (x % 12 < 2 ? '#d2c1e2' : soft[4]));
  p.rect(0, 92, w, 3, white).rect(0, 95, w, 1, lilac[3]).rect(0, 96, w, 20, bands([wood[3], wood[2]], (x, y) => (y - 96) / 19, { soft: 0.6 }));
  for (const y of [101, 107]) p.rect(0, y, w, 1, wood[1]);

  // The window: a dusk of pink and blue, a low moon, roofs.
  part(p, (l) => l.rect(10, 8, 58, 62, white), ink);
  p.rect(14, 12, 50, 54, bands(['#9db6de', blue[4], '#cfd9ee', '#ecd3e6', pink[4], '#f7d6d2'], (x, y) => (y - 12) / 48, { soft: 0.6 }));
  const view = p.layer().oval(48, 28, 8, 8, lamp).oval(46, 26, 3, 2, white);
  for (const [x, y, n] of [[40, 32, 20], [52, 35, 14], [16, 24, 16], [22, 21, 9], [30, 44, 12]]) view.rect(x, y, n, 2, white).rect(x + 2, y + 2, n - 3, 1, '#ecd3e6');
  view.poly([[12, 68], [12, 56], [20, 49], [28, 56], [28, 60], [38, 60], [38, 53], [47, 47], [56, 54], [56, 58], [66, 58], [66, 68]], lilac[4]).rect(18, 57, 3, 4, lamp).rect(45, 55, 3, 4, lamp).rect(51, 46, 3, 6, lilac[4]);
  p.put(view, 0, 0, { only: (x, y) => x >= 14 && x < 64 && y >= 12 && y < 66 });
  p.rect(38, 12, 2, 54, white).rect(14, 38, 50, 2, white).rect(38, 12, 1, 54, off).rect(14, 40, 50, 1, shade);
  part(p, (l) => l.rect(6, 69, 66, 4, white).rect(6, 72, 66, 1, shade), ink);
  // Curtains, and one of them is moving.
  const fold = (l, c) => l.each((v, x, y) => ([c[4], c[4], c[5], c[4], c[3], c[4]][(x + Math.round(2 * Math.sin(y / 14))) % 6]));
  part(p, (l) => fold(l.blob([[1, 4], [18, 5], [17, 26], [12, 46], [14, 66], [9, 86], [-6, 88], [-6, 4]], blue[4]), blue), ink);
  part(p, (l) => fold(l.blob([[59, 5], [80, 4], [82, 30], [78, 52], [84, 80], [66, 82], [70, 58], [63, 36]], blue[4]), blue), ink);
  part(p, (l) => l.rect(-2, 4, 90, 2, wood[1]).oval(89, 4.5, 2.4, 2.4, wood[1]), ink);

  // A picture of the sea, and stars and a moon hung from the ceiling.
  part(p, (l) => l.rect(112, 14, 34, 24, white).rect(115, 17, 28, 18, blue[4]).rect(115, 28, 28, 7, blue[3]).poly([[128, 20], [128, 28], [121, 28]], white).poly([[129, 22], [129, 28], [134, 28]], pink[4]).poly([[120, 29], [136, 29], [133, 32], [123, 32]], lilac[3]), ink);
  for (const [x, y, k] of [[166, 24, 0], [180, 15, 1], [194, 27, 0], [207, 13, 0]]) { p.line([[x, 0], [x, y - 5]], lilac[3]); part(p, (l) => (k ? l.poly([...smooth([[x + 2, y - 7], [x - 5, y - 4], [x - 6, y + 2], [x - 1, y + 7], [x + 6, y + 5]]), ...smooth([[x + 6, y + 5], [x, y + 2], [x - 1, y - 3], [x + 2, y - 7]])], lamp) : l.poly([[x, y - 6], [x + 1.6, y - 1.8], [x + 6, y - 1.6], [x + 2.6, y + 1.2], [x + 4, y + 5.6], [x, y + 3], [x - 4, y + 5.6], [x - 2.6, y + 1.2], [x - 6, y - 1.6], [x - 1.6, y - 1.8]], lamp)), ink); }

  // The head of the bed, the bedside table and its lamp.
  p.oval(247, 50, 24, 22, (x, y) => ((x + y) % 2 ? lamp : null)).oval(247, 50, 16, 15, mix(soft[4], lamp, 0.55));
  part(p, (l) => l.rect(236, 74, 26, 30, wood[2]).rect(236, 74, 26, 3, wood[3]).rect(240, 81, 22, 9, wood[3]).rect(249, 85, 4, 2, ink).rect(240, 93, 22, 8, wood[3]).rect(249, 96, 4, 2, ink), ink);
  part(p, (l) => l.poly([[241, 42], [253, 42], [258, 57], [236, 57]], lamp).poly([[250, 42], [253, 42], [258, 57], [252, 57]], gold).rect(246, 58, 3, 10, pink[3]).oval(247, 70, 5, 3, pink[4]).rect(242, 72, 11, 2, pink[3]), ink);
  part(p, (l) => l.poly([[208, 108], [208, 56], [213, 47], [221, 44], [229, 47], [234, 56], [234, 108]], wood[2]).poly([[212, 74], [212, 58], [216, 51], [221, 49], [226, 51], [230, 58], [230, 74]], wood[3]).oval(221, 60, 4, 4, wood[2]), ink);

  // The mattress, the pillow, and the one who sleeps.
  part(p, (l) => l.rect(84, 82, 128, 17, white).rect(84, 92, 128, 7, wood[2]).rect(84, 92, 128, 1, wood[3]).rect(88, 99, 5, 8, wood[1]).rect(204, 99, 5, 8, wood[1]), ink);
  part(p, (l) => l.blob([[176, 82], [178, 71], [192, 66], [208, 66], [216, 71], [216, 82], [206, 86], [184, 86]], white).each((c, x, y) => (y > 79 ? shade : c)), ink);
  part(p, (l) => l.blob([[186, 66], [190, 56], [199, 53], [208, 57], [211, 66], [209, 76], [200, 78], [190, 76]], hair[4]).each((c, x, y) => (x + y > 270 ? hair[3] : c)), ink);
  part(p, (l) => l.blob([[184, 70], [186, 62], [193, 60], [199, 64], [200, 73], [194, 79], [187, 78]], face).oval(200, 69, 2, 3, face).each((c, x, y) => (y > 75 ? '#ecc4c4' : c)), ink);
  p.blob([[185, 62], [191, 56], [201, 56], [203, 66], [198, 65], [193, 61]], hair[4]).curve([[192, 57], [200, 59], [204, 66]], hair[5]);
  p.curve([[186, 69], [188, 71], [191, 70]], ink).oval(191, 74, 1.6, 1, pink[3]).rect(186, 75, 2, 1, ink);

  // The quilt: patches of the four colours, over knees and shoulders.
  const top = smooth([[80, 84], [84, 74], [94, 71], [104, 73], [116, 66], [130, 63], [142, 69], [156, 72], [170, 70], [182, 74], [188, 81]]);
  const quilt = part(p, (l) => l.poly([...top, [188, 86], [182, 94], [172, 96], [160, 95], [148, 98], [134, 96], [120, 99], [106, 96], [92, 99], [79, 96]], soft[4]), ink);
  const patch = [soft[4], pink[4], blue[4], off, lilac[4], pink[4], soft[5], blue[4], off];
  quilt.each((c, x, y) => {
    if (c === ink) return c;
    const up = top.reduce((b, q) => (Math.abs(q[0] - x) < Math.abs(b[0] - x) ? q : b))[1], u = x - (y - up) * 0.25, v = y - up, i = Math.floor((u - 70) / 13), j = Math.floor(v / 9), a = (((u - 70) % 13) + 13) % 13, b = v % 9;
    const it = patch[(i * 2 + j * 5) % 9];
    if (a < 1 || b < 1) return lilac[3];
    return y > 91 ? mix(it, lilac[3], 0.35) : (i + j) % 3 === 0 && Math.abs(a - 7) + Math.abs(b - 5) < 3 ? white : v < 3 ? mix(it, white, 0.5) : it;
  });
  p.put(quilt);
  part(p, (l) => l.line([[176, 73], [184, 78], [189, 84], [186, 91]], white, 6).each((c, x, y) => (x > 186 || y > 87 ? shade : c)), ink);
  part(p, (l) => l.oval(182, 78, 3, 2.4, face), ink);

  // The cat, which is nearly there.
  part(p, (l) => l.line(smooth([[82, 74], [74, 80], [76, 90], [82, 94]]), white, [5, 5, 4]), ink);
  const cat = part(p, (l) => l.blob([[80, 78], [84, 63], [96, 58], [112, 62], [119, 72], [116, 80], [98, 83], [84, 83]], white).poly([[84, 62], [83, 49], [91, 55]], white).poly([[97, 55], [105, 49], [104, 62]], white).oval(94, 62, 12, 9.4, white), ink);
  cat.each((c, x, y) => (c === ink ? c : y > 77 || x > 113 ? shade : c)); p.put(cat);
  p.poly([[85, 57], [85, 52], [88, 55]], pink[3]).poly([[100, 55], [103, 52], [103, 57]], pink[3]);
  p.line([[86, 61], [91, 61]], ink).rect(87, 62, 3, 1, lilac[3]).line([[97, 61], [102, 61]], ink).rect(98, 62, 3, 1, lilac[3]).rect(93, 65, 2, 1, pink[2]).line([[91, 67], [94, 66], [97, 67]], ink).line([[80, 65], [84, 65]], lilac[3]).line([[104, 65], [109, 64]], lilac[3]);
  for (const x of [87, 97]) part(p, (l) => l.oval(x, 81, 4, 2, white), ink);

  // A rug, two slippers, and a book put down in the middle.
  part(p, (l) => l.oval(38, 107, 34, 6, pink[4]).oval(38, 107, 27, 4, white).oval(38, 107, 20, 2.6, pink[4]), ink);
  for (const [x, y] of [[20, 97], [38, 99]]) part(p, (l) => l.poly([[x, y + 8], [x, y + 3], [x + 6, y + 3], [x + 9, y], [x + 14, y], [x + 18, y + 4], [x + 18, y + 8]], blue[4]).rect(x, y + 7, 19, 2, white).rect(x + 1, y + 3, 6, 2, lilac[2]).oval(x + 14, y + 1, 2.4, 2.4, white).line([[x + 7, y + 6], [x + 9, y + 1]], blue[3]), ink);
  part(p, (l) => l.rect(130, 106, 28, 4, pink[4]).rect(130, 107, 26, 2, white).rect(130, 106, 3, 4, pink[2]).rect(133, 101, 24, 4, blue[4]).rect(135, 102, 22, 2, white).rect(154, 101, 3, 4, blue[2]), ink);
  part(p, (l) => l.rect(140, 92, 9, 8, white).rect(147, 92, 2, 8, shade).rect(140, 95, 9, 2, pink[4]).ring(151, 95.5, 2, 2, white), ink);
  return p;
};
