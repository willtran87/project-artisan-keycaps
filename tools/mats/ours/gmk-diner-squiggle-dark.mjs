// Our own: the counter of an all-night diner, and the last customer.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A diner counter late at night, with red stools, a jukebox, pie under glass and one customer.';

const ink = '#1c1a1d', char = shades('#454245'), red = shades('#c4503c'), gold = shades('#e3c24f'), blue = shades('#4f86b5'), cream = '#f3e6cc', chrome = ['#6b6a70', '#8f9096', '#b9bcc0', '#e6e8e6'], skin = '#dfa27c', crust = '#c98a45';

export default (w, h) => {
  const p = new Pic(w, h, char[3]);
  // Tiled wall with a row of blue ones, then the floor in a check.
  for (let y = 0; y < 98; y += 7) for (let x = -((y / 7) % 2) * 7; x < w; x += 14) p.rect(x, y, 13, 6, y === 42 ? blue[2] : y < 14 ? char[2] : char[3]).rect(x, y, 13, 1, y === 42 ? blue[3] : char[4]).rect(x, y + 6, 14, 1, char[1]).rect(x + 13, y, 1, 7, char[1]);
  p.rect(0, 96, w, 19, (x, y) => { const d = y - 84, u = Math.floor((x - 130) / d * 1.15 + 50), v = Math.floor(74 / d); return (u + v) % 2 ? char[2] : '#8d8a86'; }).rect(0, 96, w, 1, ink);

  // The window: night, a filling station far off, and rain not yet decided.
  part(p, (l) => { l.rect(186, 6, 68, 44, chrome[1]).rect(186, 6, 68, 1, chrome[3]).rect(189, 9, 62, 38, bands([blue[0], blue[1], blue[2]], (x, y) => (y - 9) / 36, { soft: 0.6 })); l.rect(189, 40, 62, 7, ink).rect(196, 27, 30, 3, red[4]).rect(196, 27, 30, 1, cream).rect(199, 30, 2, 11, char[4]).rect(221, 30, 2, 11, char[4]).rect(207, 33, 4, 8, gold[4]).rect(213, 33, 4, 8, gold[4]).rect(208, 34, 2, 2, ink).rect(214, 34, 2, 2, ink).rect(238, 18, 1, 23, char[4]).rect(233, 14, 11, 6, gold[4]).rect(235, 16, 7, 1, red[3]); for (const [x, y] of [[194, 13], [203, 18], [218, 12], [228, 20], [247, 25]]) l.dot(x, y, cream); l.rect(219, 9, 2, 38, chrome[1]).line([[191, 20], [201, 10]], blue[3]).line([[191, 23], [204, 10]], blue[3]); }, ink);
  // Half a curtain, on rings.
  for (let x = 187; x < 253; x += 6) p.rect(x, 5, 5, 8 + (x % 4), (x - 187) % 12 ? red[4] : cream).rect(x + 4, 5, 1, 8 + (x % 4), red[2]);

  // Neon: a cup, and steam that got away from whoever bent the glass.
  const tube = (pts, a, b) => p.curve(pts, b, 4).curve(pts, a, 2);
  tube([[74, 24], [75, 34], [82, 37], [92, 37], [98, 34], [100, 24], [74, 24]], cream, red[3]); tube([[100, 26], [106, 26], [106, 32], [99, 33]], cream, red[3]);
  tube([[81, 18], [78, 13], [84, 9], [81, 4]], gold[5], gold[2]); tube([[92, 18], [97, 12], [90, 8], [98, 3], [110, 6], [120, 2], [131, 7]], gold[5], gold[2]); p.line([[70, 41], [106, 41]], red[3], 3).line([[70, 41], [106, 41]], red[5]);

  // Shelf with the good cups, and the coffee machine.
  part(p, (l) => l.rect(112, 26, 66, 3, chrome[2]).rect(112, 26, 66, 1, chrome[3]), ink);
  for (let i = 0; i < 5; i++) part(p, (l) => l.rect(115 + i * 9, 20, 6, 6, [cream, blue[4], cream, red[4], cream][i]).rect(121 + i * 9, 21, 1, 3, cream).rect(115 + i * 9, 20, 6, 1, '#ffffff'), ink);
  part(p, (l) => { for (let i = 0; i < 4; i++) l.rect(163, 24 - i * 2, 12, 2, i % 2 ? cream : blue[4]); }, ink);
  part(p, (l) => l.rect(140, 38, 34, 27, chrome[1]).rect(140, 38, 34, 5, chrome[3]).rect(140, 43, 4, 22, chrome[2]).rect(148, 47, 22, 14, ink).rect(150, 40, 3, 2, red[4]).rect(155, 40, 3, 2, gold[4]).poly([[153, 51], [164, 51], [167, 61], [151, 61]], '#5b3626').rect(151, 50, 14, 2, chrome[2]).rect(154, 52, 2, 6, red[2]), ink);

  // The person behind the counter, with the pot, who has seen everything.
  part(p, (l) => l.blob([[112, 47], [118, 43], [130, 43], [135, 48], [134, 70], [113, 70]], blue[4]).each((c, x) => (x > 130 ? blue[2] : c)).poly([[118, 51], [130, 51], [131, 70], [116, 70]], cream).poly([[120, 43], [128, 43], [124, 49]], cream), ink);
  part(p, (l) => l.oval(124, 35, 6, 7, skin).blob([[117, 37], [117, 29], [124, 26], [131, 29], [131, 38], [129, 33], [119, 32]], red[2]).oval(132, 38, 2, 4, red[2]).poly([[117, 29], [119, 22], [130, 22], [131, 29]], cream).rect(117, 28, 15, 1, blue[4]), ink); p.rect(121, 35, 1, 2, ink).rect(126, 35, 1, 2, ink).rect(122, 39, 4, 1, red[3]).rect(120, 33, 3, 1, ink).rect(125, 33, 3, 1, ink);
  part(p, (l) => l.line([[113, 49], [106, 56], [101, 55]], blue[5], 4).oval(100, 55, 1.6, 1.6, skin), ink);
  part(p, (l) => l.poly([[89, 55], [98, 55], [101, 65], [86, 65]], '#5b3626').rect(88, 53, 11, 2, chrome[3]).poly([[90, 56], [92, 56], [90, 64], [88, 64]], '#8b5a3c').rect(86, 53, 3, 2, chrome[2]), ink);

  // The counter: chrome edge, red front, quilted.
  part(p, (l) => { l.rect(56, 68, 210, 5, cream).rect(56, 68, 210, 1, '#ffffff').rect(56, 73, 210, 4, chrome[2]).rect(56, 73, 210, 1, chrome[3]).rect(56, 76, 210, 1, chrome[0]).rect(60, 77, 206, 24, red[3]); for (let x = 60; x < 270; x += 12) l.line([[x, 77], [x + 12, 101]], red[2]).line([[x + 12, 77], [x, 101]], red[2]); l.rect(60, 77, 206, 2, red[1]).rect(60, 99, 206, 3, chrome[1]).rect(60, 99, 206, 1, chrome[3]); }, ink);

  // On the counter: pie, sauces, napkins, a milkshake with two straws.
  part(p, (l) => l.rect(188, 64, 32, 3, chrome[2]).rect(200, 67, 8, 2, chrome[1]).blob([[190, 64], [191, 58], [198, 56], [210, 56], [217, 58], [218, 64]], crust), ink);
  p.poly([[205, 56], [219, 57], [218, 63], [207, 63]], char[3]).poly([[206, 58], [207, 63], [212, 63]], red[4]); for (let x = 192; x < 205; x += 4) p.line([[x, 57], [x + 3, 63]], '#e9b86a'); p.line([[191, 61], [206, 61]], '#a5672f').line([[204, 56], [207, 63]], ink).line([[207, 63], [218, 63]], ink);
  p.curve([[188, 63], [189, 48], [204, 42], [219, 48], [220, 63]], chrome[3]).line([[193, 50], [193, 56]], '#ffffff').line([[195, 47], [197, 46]], '#ffffff'); part(p, (l) => l.oval(204, 40, 2, 2, chrome[3]), ink);
  part(p, (l) => l.rect(172, 58, 5, 10, red[4]).rect(173, 54, 3, 4, red[5]).rect(179, 58, 5, 10, gold[4]).rect(180, 54, 3, 4, gold[5]).rect(173, 61, 1, 6, red[6]).rect(180, 61, 1, 6, cream), ink);
  part(p, (l) => l.poly([[233, 48], [244, 48], [242, 64], [235, 64]], '#eeb7a4').rect(234, 65, 9, 3, chrome[2]).oval(238, 46, 6, 3, cream).oval(238, 43, 4, 2, cream).oval(238, 40, 1.6, 1.6, red[4]).poly([[234, 50], [236, 50], [237, 63], [236, 63]], cream), ink); p.line([[242, 44], [247, 34], [250, 34]], blue[5], 2).line([[243, 44], [246, 37]], cream);
  part(p, (l) => l.rect(66, 58, 12, 10, chrome[1]).rect(66, 58, 12, 2, chrome[3]).rect(69, 61, 6, 5, cream).rect(76, 60, 2, 8, chrome[0]), ink);

  // Stools, and somebody on one of them.
  const stool = (x) => { p.oval(x, 111, 11, 2, ink); part(p, (l) => l.rect(x - 2, 90, 4, 19, chrome[2]).rect(x - 2, 90, 1, 19, chrome[3]).rect(x - 7, 108, 15, 3, chrome[1]).rect(x - 7, 108, 15, 1, chrome[3]).rect(x - 6, 99, 13, 1, chrome[2]), ink); part(p, (l) => l.blob([[x - 12, 86], [x - 10, 82], [x + 10, 82], [x + 12, 86], [x + 10, 89], [x - 10, 89]], red[4]).rect(x - 10, 82, 20, 1, red[6]).rect(x - 12, 88, 25, 3, chrome[2]).rect(x - 12, 88, 25, 1, chrome[3]), ink); };
  for (const x of [84, 116, 180, 212, 244]) stool(x);
  // From behind: a big coat, a small hat, elbows on the counter.
  stool(148);
  part(p, (l) => l.line([[146, 88], [143, 97], [139, 98]], char[1], 5).line([[151, 88], [154, 97], [158, 98]], char[1], 5), ink);
  part(p, (l) => l.blob([[134, 60], [139, 53], [148, 51], [157, 53], [162, 60], [163, 70], [158, 73], [159, 86], [137, 86], [138, 73], [133, 70]], gold[3]).each((c, x, y) => (y > 82 ? gold[1] : x > 155 ? gold[2] : x < 139 && y < 68 ? gold[5] : c)).line([[148, 58], [148, 84]], gold[2]).line([[138, 75], [139, 66]], gold[1]).line([[158, 75], [157, 66]], gold[1]).poly([[141, 53], [155, 53], [152, 57], [144, 57]], gold[5]), ink);
  part(p, (l) => l.rect(144, 45, 8, 7, skin).rect(142, 43, 2, 4, skin).rect(152, 43, 2, 4, skin).rect(143, 41, 10, 7, '#5b3626').rect(138, 38, 20, 3, blue[2]).poly([[141, 38], [143, 30], [153, 30], [155, 38]], blue[3]).rect(141, 36, 14, 2, cream), ink);

  // The jukebox. It is playing something slow.
  p.oval(28, 109, 25, 3, ink);
  part(p, (l) => {
    const dome = (n, c) => l.oval(28, 46, 21 - n, 21 - n, c).rect(7 + n, 46, 43 - n * 2, 62 - n, c);
    dome(0, '#7a3f2c'); dome(1, crust); dome(3, gold[4]); dome(5, gold[6]); dome(6, red[4]); dome(8, red[6]); dome(9, blue[4]); dome(11, blue[6]); dome(12, ink);
    l.rect(7, 74, 43, 34, '#7a3f2c').rect(8, 74, 1, 34, crust).rect(47, 74, 3, 34, '#5b3626');
    // Its records, and the arm on one of them.
    l.oval(28, 47, 8, 8, char[2]).ring(28, 47, 6, 6, char[4]).oval(28, 47, 2, 2, red[4]).line([[37, 38], [36, 45], [32, 49]], chrome[3], 2); for (let i = 0; i < 6; i++) l.rect(20 + i * 3, 58, 2, 6, i === 2 ? red[4] : cream);
    l.rect(11, 66, 35, 7, cream).rect(11, 66, 35, 1, '#ffffff'); for (let i = 0; i < 5; i++) l.rect(13 + i * 7, 68, 4, 1, red[4]).rect(13 + i * 7, 70, 4, 1, blue[4]);
    l.rect(13, 77, 31, 25, gold[2]); for (let i = 0; i < 6; i++) l.line([[13, 80 + i * 5], [28, 75 + i * 5], [43, 80 + i * 5]], gold[4], 2); l.each((c, x, y) => (y > 101 && y < 108 && x > 10 && x < 46 ? (y === 102 ? chrome[3] : chrome[1]) : c)); l.oval(28, 88, 5, 5, red[4]).oval(28, 88, 3, 3, red[6]).rect(7, 102, 43, 1, ink);
  }, ink);
  for (const [x, y] of [[54, 40], [58, 28]]) p.stamp(x, y, `
    .ooooo
    .oiiio
    .oiooo
    ooio..
    oiio..
    oiio..
    oooo..`, { i: cream, o: ink });
  return p;
};
