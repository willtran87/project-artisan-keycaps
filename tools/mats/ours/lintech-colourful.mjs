// Our own: a soldering bench late in the evening, and what is being made on it.
import { Pic, bands, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A soldering bench at night: reels of coloured wire, and a small robot who has just been given one eye.';

const ink = '#0b0e0f', k = ['#181c1d', '#20272a', '#2c363a', '#3e4b50', '#5d6d72'], red = shades('#d8392f'), yellow = shades('#e8b83c'), blue = shades('#3fa4d4'), white = ['#7d8587', '#a9afae', '#d8dad8', '#f4f5f2'];

export default (w, h) => {
  const p = new Pic(w, h, k[0]);
  // A wall with holes for hooks, lighter where the lamp reaches it.
  p.all((x, y) => (Math.hypot(x - 226, (y - 50) * 1.3) < 74 ? k[1] : Math.hypot(x - 226, (y - 50) * 1.3) < 80 && (x + y) % 2 ? k[1] : null));
  for (let y = 5; y < 98; y += 8) for (let x = 4; x < w; x += 8) p.rect(x, y, 2, 2, ink).rect(x, y + 2, 2, 1, k[2]);

  // Tools on the wall: cutters, pliers, two screwdrivers.
  const shadow = (l) => p.put(l.layer().put(l).each(() => ink), 2, 2);
  const tool = (draw) => { const l = p.layer(); draw(l); l.outline(ink); shadow(l); p.put(l); };
  tool((l) => l.curve([[16, 21], [10, 31], [11, 43]], red[4], 4).curve([[19, 21], [25, 31], [24, 43]], red[4], 4).curve([[15, 21], [9, 31], [10, 42]], red[5]).poly([[13, 18], [22, 18], [21, 23], [14, 23]], white[1]).blob([[13, 18], [13, 11], [17, 6], [17, 18]], white[2]).blob([[22, 18], [22, 11], [18, 6], [18, 18]], white[1]).dot(17, 20, ink));
  tool((l) => l.curve([[40, 21], [34, 31], [35, 43]], blue[3], 4).curve([[43, 21], [49, 31], [48, 43]], blue[3], 4).curve([[39, 21], [33, 31], [34, 42]], blue[5]).poly([[37, 18], [46, 18], [45, 23], [38, 23]], white[1]).poly([[38, 18], [40, 3], [41, 3], [41, 18]], white[2]).poly([[42, 18], [42, 3], [43, 3], [45, 18]], white[1]).dot(41, 20, ink));
  for (const [x, c, n] of [[62, yellow, 22], [74, red, 17]]) tool((l) => l.rect(x - 3, 8, 7, 14, c[4]).rect(x - 3, 8, 2, 14, c[5]).rect(x + 2, 8, 2, 14, c[2]).rect(x - 1, 22, 3, 2, c[2]).rect(x, 24, 1, n, white[2]).rect(x + 1, 24, 1, n, white[0]));

  // Four reels on a rod.
  const reels = [[104, red], [128, yellow], [152, blue], [176, [ink, white[0], white[0], white[1], white[2], white[3], white[3]]]];
  part(p, (l) => l.rect(92, 17, 102, 2, white[1]).rect(90, 12, 3, 12, k[4]).rect(193, 12, 3, 12, k[4]), ink);
  for (const [x, c] of reels) { part(p, (l) => { l.rect(x - 7, 9, 15, 19, c[4]); for (let y = 9; y < 28; y += 3) l.rect(x - 7, y, 15, 1, c[2]).rect(x - 5, y + 1, 5, 1, c[6]); l.rect(x - 10, 5, 3, 27, white[2]).rect(x - 10, 5, 1, 27, white[3]).rect(x + 8, 5, 3, 27, white[1]); }, ink); }

  // The bench, and the mat that takes the drops of solder.
  p.rect(0, 98, w, 46, bands([k[3], k[2], k[2], k[1]], (x, y) => (y - 98) / 46, { soft: 0.5 })).rect(0, 98, w, 1, k[4]).rect(0, 97, w, 1, ink);
  part(p, (l) => l.poly([[98, 103], [230, 103], [246, 134], [82, 134]], blue[1]), ink); p.poly([[101, 105], [227, 105], [241, 132], [87, 132]], blue[2]).poly([[102, 106], [226, 106], [239, 131], [89, 131]], blue[1]);
  // The wire from the reels: three to the board, and one to the robot.
  for (const [[, c], path] of reels.map((r, i) => [r, [[[108, 32], [98, 52], [104, 78], [118, 88], [122, 111]], [[132, 32], [142, 54], [128, 74], [134, 92], [138, 110]], [[156, 32], [146, 50], [160, 72], [152, 90], [154, 111]], [[180, 32], [172, 50], [188, 62], [196, 58], [202, 70]]][i]])) p.line(smooth(path).map(([x, y]) => [x + 1, y + 1]), ink, 3).line(smooth(path), c[4], 2);

  // Left: a scope that draws two waves.
  p.rect(9, 108, 80, 4, ink);
  part(p, (l) => l.rect(6, 50, 80, 57, white[2]).rect(6, 50, 80, 2, white[3]).rect(82, 52, 4, 55, white[0]).rect(6, 103, 80, 4, white[1]).rect(10, 107, 8, 3, k[3]).rect(72, 107, 8, 3, k[3]).rect(30, 46, 30, 4, k[3]).rect(30, 46, 30, 1, k[4]), ink);
  part(p, (l) => l.rect(11, 56, 46, 38, blue[0]), white[0]);
  for (let x = 15; x < 57; x += 7) p.rect(x, 56, 1, 38, blue[1]); for (let y = 60; y < 94; y += 7) p.rect(11, y, 46, 1, blue[1]);
  const wave = (y, high, long, c, square) => p.line(Array.from({ length: 46 }, (_, i) => { const s = Math.sin(i / long); return [11 + i, y + high * (square ? Math.sign(s + 0.01) : s)]; }), c);
  wave(82, 5, 3.4, blue[5], true); wave(68, 8, 5.2, yellow[5], false);
  for (const [x, y, c] of [[66, 61, yellow], [75, 61, blue], [66, 73, red], [75, 73, [k[1], k[2], k[3], k[3], k[4], k[4]]]]) part(p, (l) => l.oval(x, y, 3, 3, c[4]).rect(x, y - 3, 1, 3, white[3]), ink);
  for (let i = 0; i < 6; i++) p.rect(63 + (i % 3) * 5, 82 + Math.floor(i / 3) * 4, 3, 2, i === 1 ? red[4] : white[0]); for (const [x, c] of [[16, yellow[4]], [26, blue[4]], [36, red[4]]]) p.oval(x, 99, 2, 2, ink).dot(x, 99, c);
  p.line(smooth([[26, 99], [30, 116], [52, 124], [84, 121], [106, 118]]).map(([x, y]) => [x + 1, y + 1]), ink, 3).curve([[26, 99], [30, 116], [52, 124], [84, 121], [106, 118]], blue[4], 2);

  // The board with holes, its bridges of wire, and three lamps.
  part(p, (l) => l.poly([[108, 108], [180, 108], [186, 125], [102, 125]], white[2]).poly([[102, 125], [186, 125], [186, 129], [102, 129]], white[0]).line([[108, 108], [180, 108]], white[3]), ink);
  p.line([[109, 110], [179, 110]], red[4]).line([[105, 123], [183, 123]], blue[4]).rect(105, 116, 79, 2, white[1]); for (const [y, a, b] of [[112, 109, 180], [114, 108, 181], [119, 106, 182], [121, 106, 183]]) for (let x = a; x < b; x += 3) p.dot(x, y, k[3]);
  part(p, (l) => l.rect(136, 113, 20, 7, k[1]).rect(136, 113, 20, 1, k[4]), ink); for (let x = 138; x < 156; x += 4) p.rect(x, 121, 2, 2, white[1]); p.dot(139, 116, white[2]);
  for (const [a, b, up, c] of [[108, 124, 12, red], [114, 137, 17, yellow], [156, 176, 13, blue], [150, 182, 21, red]]) p.curve([[a, 119], [a + 1, 119 - up * 0.7], [(a + b) / 2, 119 - up], [b - 1, 119 - up * 0.7], [b, 119]].map(([x, y]) => [x + 1, y]), ink, 3).curve([[a, 119], [a + 1, 119 - up * 0.7], [(a + b) / 2, 119 - up], [b - 1, 119 - up * 0.7], [b, 119]], c[4], 2);
  for (const [x, c] of [[162, red], [169, yellow], [176, blue]]) { part(p, (l) => l.rect(x - 1, 108, 5, 5, c[4]).rect(x, 106, 3, 2, c[5]).rect(x - 2, 113, 7, 1, c[2]).rect(x, 107, 1, 4, white[3]), ink); p.rect(x, 115, 1, 4, white[0]).rect(x + 2, 115, 1, 4, white[0]); }

  // The robot: a head with the lid off, one eye that works, one that is still on the bench.
  p.oval(213, 124, 20, 3, blue[0]);
  part(p, (l) => l.rect(203, 111, 6, 9, k[4]).rect(217, 111, 6, 9, k[4]).rect(200, 119, 11, 5, red[3]).rect(200, 119, 11, 1, red[5]).rect(215, 119, 11, 5, red[3]).rect(215, 119, 11, 1, red[5]).line([[199, 97], [193, 104], [195, 111]], k[4], 3).line([[227, 97], [235, 92], [237, 83]], k[4], 3).rect(192, 110, 6, 4, red[4]).rect(234, 78, 6, 5, red[4]), ink);
  part(p, (l) => l.rect(199, 91, 28, 21, yellow[4]).rect(199, 91, 28, 2, yellow[5]).rect(223, 93, 4, 19, yellow[2]).rect(209, 87, 8, 4, k[4]), ink);
  part(p, (l) => l.rect(203, 96, 14, 11, k[1]).rect(204, 97, 12, 9, k[2]), yellow[2]); p.rect(206, 99, 2, 6, red[4]).rect(209, 101, 2, 4, yellow[4]).rect(212, 98, 2, 7, blue[4]); for (const y of [96, 100, 104]) p.rect(219, y, 2, 2, y === 100 ? red[4] : yellow[2]);
  part(p, (l) => l.rect(196, 66, 34, 21, yellow[4]).rect(196, 66, 34, 2, k[0]).rect(196, 66, 1, 2, yellow[5]).rect(196, 68, 2, 19, yellow[5]).rect(226, 68, 4, 19, yellow[2]).rect(193, 73, 3, 7, red[3]).rect(230, 73, 3, 7, red[3]), ink);
  part(p, (l) => l.oval(206, 75, 4, 4, white[3]).oval(219, 75, 4, 4, k[1]), ink); p.oval(207, 76, 1.6, 1.6, blue[2]).dot(206, 74, white[3]).line([[217, 73], [221, 77]], red[4]).line([[221, 73], [218, 77]], blue[4]).line([[206, 83], [209, 84], [216, 84], [219, 82]], ink);
  p.curve([[202, 70], [203, 62], [209, 61], [210, 67]], white[2]).curve([[213, 67], [214, 58], [220, 60], [221, 67]], red[4]).curve([[217, 67], [219, 62], [225, 61], [225, 67]], blue[4]);

  // The lamp with a lens, on an arm that will not quite stay up.
  part(p, (l) => l.line([[284, 98], [282, 56], [258, 24]], k[4], 3).oval(282, 56, 3, 3, red[4]).rect(276, 94, 13, 4, k[3]).rect(276, 94, 13, 1, k[4]), ink); p.line([[283, 94], [281, 57]], white[1]).line([[280, 54], [259, 26]], white[1]);
  part(p, (l) => l.oval(240, 26, 21, 9, white[1], 0.12).oval(239, 25, 20, 8, white[3], 0.12).oval(239, 26, 14, 5, blue[3], 0.12), ink); p.line([[230, 25], [240, 23]], white[3]).line([[232, 27], [238, 26]], blue[6]); for (const [x, y] of [[222, 26], [230, 31], [247, 34], [256, 29], [250, 21], [232, 19]]) p.rect(x, y, 3, 1, yellow[6]);

  // The iron in its spring, with a sponge, and the smoke of the last joint.
  p.oval(264, 128, 23, 3, ink);
  part(p, (l) => l.poly([[246, 118], [284, 118], [288, 127], [243, 127]], k[3]).rect(243, 127, 46, 3, k[2]).poly([[248, 119], [260, 119], [260, 125], [246, 125]], yellow[4]).line([[248, 119], [260, 119]], yellow[6]), ink);
  p.curve([[272, 100], [268, 88], [274, 76], [267, 62], [272, 50], [267, 42]], white[0], [1, 2.4, 1]);
  part(p, (l) => l.line([[262, 98], [249, 74]], blue[3], 7).line([[259, 97], [247, 75]], blue[5], 2).line([[251, 78], [248, 73]], blue[2], 7).line([[264, 102], [262, 98]], white[3], 4), ink);
  part(p, (l) => { l.poly([[272, 119], [278, 116], [270, 95], [257, 102]], k[2]); for (let i = 0; i < 6; i++) { const t = i / 5, x = 275 - t * 11.5, y = 117 - t * 18, r = 3 + t * 4; l.line([[x - r, y + r * 0.55], [x + r, y - r * 0.55]], white[i % 2 ? 1 : 3], 2); } l.rect(272, 116, 9, 3, k[4]); }, ink);

  // Small parts at the front: resistors with stripes, the other eye, a chip on its back, solder.
  for (const [x, y, a, b, c] of [[24, 133, red, yellow, blue], [50, 137, blue, red, red], [70, 131, yellow, yellow, red], [186, 139, red, blue, yellow]]) { p.line([[x - 8, y + 3], [x + 17, y + 3]], white[1]); part(p, (l) => l.rect(x - 1, y, 12, 6, '#d6b98a').rect(x, y - 1, 2, 8, '#d6b98a').rect(x + 8, y - 1, 2, 8, '#d6b98a').rect(x, y, 10, 1, '#efdcb6').rect(x + 1, y - 1, 1, 8, a[4]).rect(x + 4, y, 1, 6, b[4]).rect(x + 7, y - 1, 1, 8, c[4]), ink); }
  part(p, (l) => l.oval(224, 134, 4, 4, white[3]).oval(225, 135, 1.6, 1.6, blue[2]), ink); p.curve([[228, 136], [236, 140], [244, 137], [250, 141]], red[4]);
  part(p, (l) => l.rect(107, 137, 22, 7, k[1]).rect(107, 137, 22, 1, k[4]), ink); for (let x = 109; x < 129; x += 4) p.rect(x, 133, 2, 3, white[2]);
  part(p, (l) => l.oval(156, 141, 12, 5, white[1]).oval(156, 139, 12, 5, white[2]).oval(156, 139, 5, 2, k[1]).ring(156, 139, 9, 3.6, white[0]), ink); p.curve([[168, 139], [174, 134], [178, 137]], white[2]);
  return p;
};
