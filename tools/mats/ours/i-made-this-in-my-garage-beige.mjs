// Our own: the garage, on the Saturday the thing first switched on.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An open garage with a home-made beige computer on the bench, its maker soldering, and a dog asleep outside.';

const ink = '#3d3028', beige = shades('#dccab2'), cream = '#efe1ce', white = '#fbf5ea', green = shades('#56c271'), yellow = shades('#fdd26e'), coral = shades('#f2827f'), blue = shades('#69b3e7'), orange = '#f2a25c', plum = shades('#9b7fc4'), wood = shades('#b88a5e'), tar = '#cdbca6', skin = '#e8b48f';

export default (w, h) => {
  const p = new Pic(w, h, cream);
  // The house: boards, a gutter, and the hedge beside it.
  for (let y = 3; y < 100; y += 6) p.rect(0, y, w, 1, beige[4]).rect(0, y + 1, w, 1, white);
  p.rect(0, 100, w, 15, tar).rect(0, 100, w, 1, beige[2]).rect(0, 108, w, 1, beige[4]); for (const x of [64, 130, 196]) p.line([[x, 101], [130 + (x - 130) * 1.25, 115]], beige[4]);

  // The opening, the back wall with its pegboard, and the floor.
  part(p, (l) => l.rect(19, 12, 222, 89, beige[2]).rect(23, 16, 214, 85, bands([beige[3], '#d3bd9f', beige[4]], (x, y) => (y - 16) / 60, { soft: 0.5 })).rect(23, 88, 214, 13, wood[3]).rect(23, 88, 214, 1, wood[1]), ink);
  for (let x = 40; x < 236; x += 30) p.line([[x, 89], [130 + (x - 130) * 1.12, 100]], wood[2]);
  // The rolled-up door.
  part(p, (l) => { l.rect(23, 14, 214, 9, white).rect(23, 14, 214, 1, '#ffffff').rect(23, 18, 214, 1, beige[4]).rect(23, 22, 214, 1, beige[3]).rect(126, 19, 9, 2, ink); }, ink);

  // Pegboard, and the outline of every tool that should be on it.
  part(p, (l) => { l.rect(122, 28, 45, 29, wood[5]); for (let y = 30; y < 56; y += 3) for (let x = 124; x < 166; x += 3) l.dot(x, y, wood[4]); }, ink);
  part(p, (l) => l.rect(125, 32, 10, 4, blue[3]).rect(125, 32, 10, 1, blue[5]).rect(129, 36, 3, 16, coral[4]), ink); part(p, (l) => l.rect(139, 31, 4, 10, yellow[4]).rect(139, 31, 1, 10, yellow[6]).rect(140, 41, 2, 10, blue[3]), ink); part(p, (l) => l.rect(146, 31, 4, 9, green[4]).rect(146, 31, 1, 9, green[6]).rect(147, 40, 2, 7, blue[3]), ink);
  p.stamp(154, 32, `
    ooo.ooo
    o.o.o.o
    o.o.o.o
    o.ooo.o
    oo...oo
    .oo.oo.
    ..o.o..
    ..o.o..
    ..o.o..
    ..o.o..
    ..o.o..
    .oo.oo.
    .o.o.o.
    .o...o.
    .ooooo.`, { o: wood[2] });

  // A window with the garden in it.
  part(p, (l) => l.rect(172, 28, 30, 25, white).rect(174, 30, 26, 21, blue[5]).oval(181, 48, 8, 7, green[4]).oval(194, 50, 7, 6, green[3]).rect(174, 49, 26, 2, green[3]).oval(192, 35, 4, 2, white).rect(186, 30, 2, 21, white).rect(174, 40, 26, 1, white).rect(170, 53, 34, 2, white), ink);
  // Shelves of paint on the right, no two tins alike.
  for (const y of [44, 62]) part(p, (l) => l.rect(208, y, 29, 3, wood[4]).rect(208, y, 29, 1, wood[6]), ink);
  [[210, 34, green], [219, 34, coral], [228, 34, blue], [210, 52, yellow], [219, 52, plum], [228, 52, green]].forEach(([x, y, c]) => part(p, (l) => l.rect(x, y, 7, 9, '#d8dcdc').rect(x, y + 2, 7, 5, c[4]).rect(x, y + 2, 2, 5, c[5]).rect(x, y, 7, 1, white).rect(x + 1, y - 1, 4, 1, c[3]), ink));
  // Boxes below, each with a word on it that only the owner can read.
  for (const [x, y, n, m] of [[206, 76, 31, 19], [212, 66, 20, 10]]) part(p, (l) => l.rect(x, y, n, m, wood[5]).rect(x, y, n, 1, wood[6]).rect(x + n - 3, y, 3, m, wood[4]).rect(x + n / 2 - 3, y, 5, Math.min(5, m), yellow[5]).line([[x + 4, y + m - 4], [x + 7, y + m - 5], [x + 11, y + m - 4]], ink), ink);

  // A bicycle on hooks, left.
  for (const x of [35, 62]) { p.ring(x, 45, 9, 9, ink, 0, 2).ring(x, 45, 7, 7, beige[5]); for (let k = 0; k < 3; k++) p.line([[x - 6 * Math.cos(k * 1.05), 45 - 6 * Math.sin(k * 1.05)], [x + 6 * Math.cos(k * 1.05), 45 + 6 * Math.sin(k * 1.05)]], beige[5]); }
  part(p, (l) => l.line([[35, 45], [41, 33], [56, 33], [62, 45]], coral[4], 2).line([[41, 33], [48, 46], [56, 33]], coral[4], 2).line([[48, 46], [35, 45]], coral[4], 2), ink); p.rect(37, 28, 8, 2, ink).line([[40, 30], [41, 33]], ink).line([[56, 33], [55, 27], [59, 27]], ink, 2);

  // The washing machine, which lives here too, and the washing.
  part(p, (l) => l.rect(29, 64, 25, 27, white).rect(51, 64, 3, 27, beige[4]).rect(29, 69, 25, 1, beige[4]).rect(32, 66, 6, 2, blue[4]).rect(45, 66, 2, 2, coral[4]).oval(40, 80, 8, 8, beige[3]).oval(40, 80, 6, 6, blue[3]).blob([[35, 80], [39, 78], [45, 81], [43, 85], [37, 85]], coral[4]).line([[36, 77], [39, 75]], white), ink);
  part(p, (l) => l.oval(34, 57, 4, 3, green[4]).oval(41, 56, 5, 4, yellow[4]).oval(48, 57, 4, 3, plum[4]).poly([[29, 58], [53, 58], [51, 64], [31, 64]], blue[4]).rect(29, 58, 25, 1, blue[6]).rect(34, 60, 1, 3, blue[2]).rect(39, 60, 1, 3, blue[2]).rect(44, 60, 1, 3, blue[2]), ink);

  // The bench.
  part(p, (l) => l.rect(70, 71, 128, 4, wood[5]).rect(70, 71, 128, 1, white).rect(70, 74, 128, 1, wood[3]).rect(73, 75, 5, 21, wood[4]).rect(190, 75, 5, 21, wood[4]).rect(154, 75, 34, 13, wood[4]).rect(154, 81, 34, 1, wood[2]).rect(168, 77, 6, 2, ink).rect(168, 84, 6, 2, ink).rect(73, 88, 84, 2, wood[3]), ink);
  // Drawers of small parts underneath.
  part(p, (l) => { l.rect(82, 77, 34, 11, beige[3]); for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) l.rect(84 + i * 5, 78 + j * 5, 4, 4, [green, yellow, coral, blue, plum, coral][(i + j * 2) % 6][4]).rect(85 + i * 5, 80 + j * 5, 2, 1, white); }, ink);

  // The computer: a screen on a box, a fat keyboard in front, everything beige but the keys.
  part(p, (l) => l.rect(80, 60, 44, 10, beige[5]).rect(80, 60, 44, 1, white).rect(118, 60, 6, 10, beige[3]).rect(84, 64, 16, 2, ink).rect(106, 63, 9, 1, beige[2]).rect(106, 65, 9, 1, beige[2]).rect(106, 67, 9, 1, beige[2]).rect(103, 66, 1, 1, green[4]), ink);
  part(p, (l) => l.blob([[85, 58], [84, 40], [88, 36], [114, 36], [119, 40], [118, 58], [102, 60]], beige[5]).each((c, x, y) => (x > 113 ? beige[3] : y < 38 ? white : c)).rect(88, 40, 24, 16, ink).rect(89, 41, 22, 14, '#22382c').rect(91, 43, 9, 1, green[5]).rect(91, 46, 14, 1, green[5]).rect(91, 49, 6, 1, green[5]).rect(91, 51, 2, 2, green[6]).line([[106, 42], [109, 45]], '#4c7a5c'), ink);
  part(p, (l) => { l.poly([[127, 64], [157, 64], [160, 71], [125, 71]], beige[5]).rect(125, 70, 35, 1, beige[2]); for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) l.rect(129 + i * 3 - (j === 2 ? 1 : 0), 65 + j * 2, 2, 1, i === 0 && j === 0 ? green[4] : i === 8 ? [yellow, coral, blue][j][4] : wood[3]); }, ink);
  p.curve([[124, 66], [126, 62], [130, 63]], ink);
  // Its second half, still in the open: a green board with chips.
  part(p, (l) => l.poly([[162, 67], [184, 67], [187, 71], [160, 71]], green[3]).rect(165, 66, 5, 2, ink).rect(173, 66, 4, 2, ink).rect(180, 67, 2, 2, yellow[4]).rect(162, 70, 24, 1, green[5]), ink);

  // The maker, on a stool, iron in hand. A thread of smoke.
  part(p, (l) => l.rect(196, 84, 13, 3, wood[5]).line([[198, 87], [195, 98]], wood[3], 2).line([[207, 87], [210, 98]], wood[3], 2), ink);
  part(p, (l) => l.line([[203, 80], [190, 81], [188, 95]], blue[3], [7, 6, 5]).rect(181, 95, 9, 4, white), ink);
  part(p, (l) => l.blob([[197, 61], [206, 60], [211, 68], [210, 84], [197, 84], [195, 70]], yellow[4]).each((c, x, y) => (y > 70 && x < 209 ? blue[4] : x > 207 ? yellow[3] : c)).line([[200, 62], [199, 71]], blue[4], 2).line([[207, 62], [207, 71]], blue[3], 2), ink);
  part(p, (l) => l.oval(200, 51, 7, 7, skin).blob([[195, 45], [201, 42], [208, 45], [210, 53], [206, 59], [204, 52], [200, 48], [194, 48]], wood[2]).oval(211, 47, 3, 3, wood[2]), ink); p.rect(194, 51, 4, 3, white).rect(199, 51, 4, 3, white).rect(193, 50, 11, 1, ink).rect(198, 51, 1, 2, ink).rect(195, 52, 1, 1, ink).rect(200, 52, 1, 1, ink).rect(196, 56, 3, 1, coral[3]);
  part(p, (l) => l.line([[201, 65], [194, 72], [185, 66]], yellow[5], 4).oval(184, 65, 1.6, 1.6, skin), ink); part(p, (l) => l.line([[183, 64], [178, 65]], blue[3], 2), ink); p.line([[177, 65], [174, 66]], '#d8dcdc'); p.curve([[173, 63], [171, 58], [174, 54], [171, 49]], white);

  // On the wall: a sunflower that has outgrown its pot, a lamp, and the garden hose.
  part(p, (l) => l.curve([[8, 94], [9, 74], [7, 52]], green[3], 2).poly([[8, 78], [15, 71], [17, 74], [10, 81]], green[4]).poly([[8, 70], [1, 64], [0, 68], [7, 74]], green[4]), ink);
  part(p, (l) => { for (let k = 0; k < 10; k++) l.oval(8 + 6 * Math.cos(k * 0.628), 46 + 6 * Math.sin(k * 0.628), 2, 2, k % 2 ? yellow[4] : orange); l.oval(8, 46, 4, 4, wood[2]); }, ink); p.rect(6, 44, 2, 1, wood[4]);
  part(p, (l) => l.poly([[1, 92], [16, 92], [14, 105], [3, 105]], coral[3]).rect(0, 91, 17, 3, coral[4]).rect(0, 91, 17, 1, coral[6]), ink);
  part(p, (l) => l.rect(249, 26, 3, 5, ink).poly([[245, 31], [255, 31], [257, 36], [243, 36]], green[3]).rect(247, 36, 7, 5, yellow[5]), ink);
  part(p, (l) => l.oval(250, 72, 8, 9, green[4]).oval(250, 72, 4, 5, beige[3]).ring(250, 72, 6, 7, green[2]).line([[257, 75], [256, 95], [248, 98]], green[4], 2), ink); p.rect(248, 70, 5, 4, coral[4]).rect(249, 60, 3, 3, ink);

  // Outside, in the sun: the dog, and its ball.
  p.oval(52, 111, 26, 2, beige[2]);
  part(p, (l) => l.curve([[28, 108], [20, 108], [16, 103]], wood[3], 3), ink);
  part(p, (l) => l.blob([[26, 109], [28, 99], [40, 95], [56, 97], [62, 104], [60, 111], [30, 111]], wood[4]).each((c, x, y) => (y < 99 ? wood[5] : y > 107 ? wood[3] : c)), ink);
  part(p, (l) => l.blob([[52, 107], [54, 99], [62, 97], [69, 101], [78, 105], [77, 110], [56, 111]], wood[4]).each((c, x, y) => (x > 68 ? white : y < 99 ? wood[5] : c)).rect(76, 104, 3, 3, ink), ink); part(p, (l) => l.blob([[54, 99], [59, 98], [60, 108], [55, 110], [51, 104]], wood[2]), ink); p.curve([[64, 103], [66, 104], [68, 103]], ink);
  part(p, (l) => l.oval(94, 109, 4, 4, coral[4]).line([[91, 107], [97, 110]], white), ink);
  return p;
};
