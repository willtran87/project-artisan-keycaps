// Our own: a calico who has the whole bed, on a morning when nobody gets up.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A calico cat flopped across a whole unmade bed in the morning sun, while the alarm clock says ten past ten.';

const white = '#fcfcfc', grey = '#e2e1e1', tan = '#bbaa9c', ginger = '#cc8751', dark = '#47403a', ink = '#2e2723', pink = '#e7b3a4', wood = shades('#a98d78'), wall = '#d3c7bb', linen = '#cdc8c5', sheet = '#f1eeeb';
const dim = { [white]: '#ddd5cf', [ginger]: '#ad6a3a', [dark]: '#363029', [pink]: '#d09a8b' };

/** A piece of cat: a shape, the patches on it, the shade along its foot and right side, and a line round it. */
function fur(p, draw, marks, dx = 2, dy = 3) {
  const l = p.layer(), q = p.layer(); draw(l); marks?.(q);
  l.put(q, 0, 0, { only: (x, y) => l.has(x, y) });
  const was = l.layer().put(l);
  l.each((c, x, y) => (was.has(x + dx, y + dy) ? c : dim[c])).outline(ink);
  p.put(l); return l;
}

export default (w, h) => {
  const p = new Pic(w, h, wall);
  // The wall: boards below a rail, and the sun from a window that is behind us.
  for (let x = 6; x < w; x += 13) p.rect(x, 40, 1, 60, mix(wall, tan, 0.6));
  p.rect(0, 37, w, 3, '#eee7e0').rect(0, 40, w, 1, tan);
  const lit = (x, y) => (p.get(x, y) === wall ? '#f4ead8' : '#fdf8ee');
  for (const [a, b] of [[92, 42], [138, 42]]) for (const [c, d] of [[0, 25], [28, 62]]) p.poly([[a + c * 0.5, c - 1], [a + b + c * 0.5, c - 1], [a + b + d * 0.5, d], [a + d * 0.5, d]], lit);
  // Two small frames: a fish, and a ball of wool.
  part(p, (l) => l.rect(34, 8, 24, 19, wood[3]).rect(36, 10, 20, 15, white).oval(45, 17, 5, 3, ginger).poly([[49, 17], [53, 13], [53, 21]], ginger).dot(42, 16, ink), ink);
  part(p, (l) => l.rect(66, 13, 15, 15, wood[3]).rect(68, 15, 11, 11, white).oval(73, 20, 3, 3, tan).line([[71, 21], [75, 18]], wood[2]).line([[72, 23], [76, 21]], wood[2]), ink);

  // The headboard, the mattress, and a sheet that has seen a night.
  part(p, (l) => l.rect(-2, 32, 20, 90, wood[4]).blob([[-6, 34], [2, 22], [10, 22], [18, 33], [10, 36]], wood[4]).rect(13, 38, 3, 80, wood[2]).rect(3, 34, 2, 84, wood[5]).oval(9, 29, 2, 2, wood[2]), ink);
  part(p, (l) => l.blob([[8, 88], [44, 72], [120, 66], [192, 68], [212, 76], [217, 124], [12, 124]], (x, y) => (x < 19 ? null : y < 99 ? sheet : y < 101 ? tan : grey)), ink);
  p.curve([[24, 90], [34, 94], [50, 92]], linen).curve([[40, 105], [44, 114]], linen, 2).curve([[70, 106], [72, 114]], linen, 2).curve([[128, 107], [126, 114]], linen, 2);
  // The blanket is on its way to the floor.
  const rug = part(p, (l) => l.blob([[150, 68], [176, 66], [206, 70], [215, 80], [219, 122], [142, 124], [146, 104], [140, 92], [148, 82]], tan), ink);
  rug.each((c, x, y) => (c === ink ? c : Math.floor((x + y * 0.12) / 9) % 4 === 1 ? ginger : Math.floor((x + y * 0.12) / 3) % 12 === 7 ? white : y > 100 ? '#a5927f' : c)); p.put(rug);
  p.curve([[150, 101], [180, 103], [216, 100]], ink);

  // The pillow.
  const pillow = part(p, (l) => l.blob([[22, 56], [30, 50], [52, 52], [78, 49], [85, 55], [82, 70], [86, 83], [78, 87], [52, 84], [28, 87], [21, 81], [25, 68]], white), ink);
  pillow.each((c, x, y) => (c === white && y > 77 - (x - 52) * 0.08 ? grey : c)); p.put(pillow);
  p.line([[27, 55], [33, 59]], linen).line([[79, 53], [75, 57]], linen).line([[26, 83], [32, 79]], linen);

  // The cat. First the tail, then the far legs, the long body, and the near legs hanging over the edge.
  fur(p, (l) => l.curve([[186, 74], [204, 70], [214, 78], [212, 90], [219, 97]], white, [9, 7, 6, 6]), (q) => q.rect(196, 60, 9, 40, ginger).rect(209, 84, 20, 30, dark));
  fur(p, (l) => l.curve([[172, 80], [190, 86], [203, 84]], white, [15, 9, 8]), (q) => q.oval(176, 78, 10, 7, ginger));
  const body = fur(p, (l) => l.blob([[70, 66], [86, 52], [112, 46], [142, 47], [168, 52], [186, 64], [190, 78], [178, 91], [146, 95], [108, 95], [90, 88], [84, 76]], white),
    (q) => q.blob([[82, 50], [96, 40], [118, 40], [122, 54], [110, 62], [92, 58]], ginger).blob([[128, 40], [156, 40], [168, 56], [152, 66], [136, 62]], dark).blob([[164, 44], [196, 52], [196, 76], [180, 76], [170, 62]], ginger), 3, 5);
  p.curve([[158, 92], [154, 82], [160, 73], [170, 70]], dim[white]);
  for (const [x, y] of [[112, 76], [122, 80], [132, 76], [118, 86], [142, 84]]) p.line([[x, y], [x + 3, y + 1]], dim[white]);
  const leg = (path, wide, marks) => fur(p, (l) => l.curve(path, white, wide), marks);
  leg([[162, 84], [180, 92], [196, 97]], [16, 10, 9]);
  leg([[92, 82], [112, 90], [124, 100]], [13, 9, 9]);
  leg([[84, 80], [97, 94], [103, 108]], [15, 10, 9], (q) => q.oval(88, 84, 10, 8, dark));
  for (const [x, y] of [[121, 102], [125, 102], [100, 110], [104, 110], [196, 95], [197, 99]]) p.rect(x, y, 1, 2, ink);

  // Her head, half off the pillow.
  const X = 62, Y = 68;
  fur(p, (l) => { l.poly([[43, 66], [39, 45], [57, 55]], white).poly([[68, 55], [85, 44], [82, 66]], white); l.blob([[40, 71], [44, 60], [54, 54], [62, 53], [71, 54], [80, 60], [84, 71], [78, 81], [62, 85], [46, 81]], white); },
    (q) => q.blob([[38, 40], [58, 44], [60, 58], [52, 68], [38, 68]], ginger).blob([[66, 44], [88, 40], [88, 68], [76, 69], [68, 60]], dark), 2, 3);
  p.poly([[44, 60], [42, 50], [52, 56]], pink).poly([[73, 56], [82, 49], [80, 60]], pink);
  p.curve([[47, 69], [51, 72], [56, 69]], ink).curve([[69, 69], [73, 72], [78, 69]], '#1c1512');
  p.poly([[60, 73], [65, 73], [62.5, 76]], pink).dots([[62, 76], [62, 77], [61, 78], [60, 78], [59, 77], [63, 78], [64, 78], [65, 77]], ink);
  for (const s of [-1, 1]) p.line([[62 + s * 13, 75], [62 + s * 26, 73]], tan).line([[62 + s * 13, 77], [62 + s * 25, 79]], tan);

  // The table by the bed: a lamp, and a clock that has given up.
  part(p, (l) => l.rect(222, 82, 40, 4, wood[5]).rect(226, 86, 40, 40, wood[4]).rect(226, 86, 40, 2, wood[2]).rect(230, 91, 34, 12, wood[3]).rect(230, 107, 34, 14, wood[3]).rect(245, 96, 5, 3, dark).rect(245, 112, 5, 3, dark), ink);
  part(p, (l) => l.rect(255, 58, 3, 20, tan).rect(249, 78, 15, 3, wood[3]).poly([[247, 32], [265, 32], [270, 57], [241, 57]], (x) => (x < 251 ? white : grey)).rect(240, 54, 24, 3, ginger), ink);
  part(p, (l) => l.rect(226, 78, 3, 3, dark).rect(240, 78, 3, 3, dark).rect(233, 55, 4, 3, dark).oval(229, 59, 4, 3, ginger).oval(240, 59, 4, 3, ginger), ink);
  part(p, (l) => l.oval(234.5, 70, 10, 10, ginger).oval(235, 71, 9, 9, dim[ginger]).oval(234.5, 70, 8, 8, white).line([[234, 70], [230, 67]], ink).line([[235, 70], [239, 65]], ink).dots([[234, 63], [235, 63], [234, 77], [235, 77], [228, 70], [241, 70]], tan), ink);
  return p;
};
