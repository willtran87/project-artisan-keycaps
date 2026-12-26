// Our own: a gallery on a warm afternoon. The guard is asleep, and the shapes are leaving their picture.
import { Pic, bands, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Coloured shapes float out of their frame and off through a gallery window while the guard sleeps.';

const ink = '#33222a', wall = '#d0ccc1', wallLit = '#dcd8cd', wallDim = '#bfbaad', cream = '#f1ece0', yellow = shades('#c99632'), pink = shades('#d99c9a'), green = shades('#18754b'), red = shades('#7a2d39'), wood = shades('#b39a78'), skin = '#e3b795', cloth = shades('#5a5560');
const { cos, sin, PI } = Math, PI2 = 2 * PI;

export default (w, h) => {
  const p = new Pic(w, h, wall);
  // The room: a wall with the light of the window on it, a skirting board and a floor of planks.
  p.poly([[150, 0], [w, 0], [w, 84], [118, 84]], wallLit);
  p.rect(0, 3, w, 1, wallDim).rect(0, 5, w, 1, wallDim).rect(0, 78, w, 6, cream).rect(0, 78, w, 1, wallDim).rect(0, 83, w, 1, wood[1]);
  p.rect(0, 84, w, h, wood[4]).rect(0, 84, w, 2, wood[3]);
  for (let i = -15; i < 16; i++) { const at = (y) => 130 + i * (13 + (y - 84) * 0.62); p.line([[at(84), 84], [at(115), 115]], wood[3]); const y = 89 + ((i * 7 + 105) % 23), n = 13 + (y - 84) * 0.62; p.line([[at(y), y], [at(y) + n, y]], wood[3]); }
  p.poly([[206, 84], [246, 84], [222, 115], [158, 115]], (x, y) => (p.get(x, y) === wood[4] ? wood[5] : wood[4]));

  // The window, wide open on a park.
  part(p, (l) => l.rect(210, 8, 42, 76, cream).rect(210, 8, 42, 1, '#ffffff'), ink);
  p.rect(214, 12, 34, 72, bands(['#f0dcae', '#f3e6c8', cream], (x, y) => (y - 12) / 40, { soft: 0.6 }));
  for (const [x, y, r] of [[216, 58, 8], [228, 54, 9], [241, 57, 9]]) p.oval(x, y, r, r, (u, v) => (u >= 214 && u < 248 ? (u + v < x + y - r * 0.5 ? green[5] : green[4]) : null));
  p.rect(214, 62, 34, 22, (x, y) => (y < 65 ? green[3] : y > 77 - (x - 214) * 0.12 ? wood[5] : green[4])).rect(227, 61, 3, 10, wood[1]).rect(238, 63, 2, 6, wood[1]);

  // The big frame. Where the shapes used to be there are only paler marks.
  p.rect(54, 14, 66, 54, wallDim);
  part(p, (l) => l.rect(50, 10, 66, 54, yellow[3]).rect(50, 10, 66, 1, yellow[5]).rect(50, 10, 1, 54, yellow[5]).rect(53, 13, 60, 48, yellow[2]).rect(54, 14, 58, 46, cream), ink);
  const ghost = '#e0d8c6';
  p.poly([[59, 50], [84, 19], [89, 23], [64, 54]], ghost).oval(69, 24, 6, 6, ghost).poly([[88, 40], [103, 36], [106, 53], [90, 55]], ghost).rect(94, 20, 12, 4, ghost).rect(94, 27, 8, 3, ghost);
  p.rect(120, 52, 9, 7, cream).rect(121, 54, 6, 1, wallDim).rect(121, 56, 4, 1, wallDim);

  // A shape that floats: its shadow falls on the wall or the floor, and it has a lit edge and a dark one.
  const float = (points, c, drop = 4) => {
    const l = p.layer().poly(points, c[4]), was = l.layer().put(l);
    p.put(was.each(() => ink), drop, drop + 1, { only: (x, y) => { const q = p.get(x, y); if (was.has(x - drop, y - drop - 1) && [wall, wallLit, cream, ...wood].includes(q)) p.dot(x, y, q === wall || q === cream ? wallDim : q === wallLit ? wall : wood[3]); return false; } });
    l.rim(() => c[5], () => c[2]); p.put(l);
  };
  const bar = (x, y, long, wide, turn) => { const a = [cos(turn) * long / 2, sin(turn) * long / 2], b = [-sin(turn) * wide / 2, cos(turn) * wide / 2]; return [[x - a[0] - b[0], y - a[1] - b[1]], [x + a[0] - b[0], y + a[1] - b[1]], [x + a[0] + b[0], y + a[1] + b[1]], [x - a[0] + b[0], y - a[1] + b[1]]]; };
  const disc = (x, y, n) => Array.from({ length: 48 }, (_, i) => [x + n * cos(i * PI2 / 48), y + n * sin(i * PI2 / 48)]);
  // Small ones still climbing out, then the big ones in the middle of the room, then those that are nearly at the window.
  float(bar(108, 50, 26, 5, -0.35), pink); float(bar(101, 22, 20, 4, 0.1), red, 3);
  float([[122, 14], [139, 10], [143, 27], [126, 31]], yellow); float(bar(118, 37, 18, 3, -0.7), green, 3);
  float(bar(150, 44, 74, 12, -0.62), red, 6);
  float([[128, 58], [152, 63], [147, 79], [124, 72]], green, 6);
  float(bar(174, 33, 46, 4, -0.62), yellow, 5); float(bar(165, 64, 22, 4, -0.62), shades(ink), 5);
  float([[176, 12], [191, 9], [185, 24]], green, 4); float(bar(202, 34, 18, 6, -0.4), pink, 3);
  float(bar(226, 28, 14, 4, -0.5), red, 0); float(disc(238, 18, 3.4), yellow, 0); float([[238, 33], [245, 31], [244, 38]], pink, 0); 
  float(disc(189, 46, 11), pink, 5);

  // A rope to keep people away from the picture. Nobody thought of the other direction.
  for (const x of [54, 112]) part(p, (l) => l.rect(x, 78, 2, 20, yellow[4]).rect(x + 1, 78, 1, 20, yellow[2]).oval(x + 0.5, 77, 1.6, 1.6, yellow[5]).rect(x - 3, 98, 8, 2, yellow[3]), ink);
  part(p, (l) => l.curve([[56, 80], [68, 88], [84, 91], [100, 88], [112, 80]], red[4], 2.4), ink);

  // A visitor from behind, who thinks it is a very modern picture.
  p.oval(86, 111, 13, 2, wood[3]);
  part(p, (l) => l.rect(78, 94, 5, 16, cloth[1]).rect(85, 94, 5, 16, cloth[1]).rect(77, 108, 6, 3, ink).rect(85, 108, 6, 3, ink), ink);
  part(p, (l) => l.poly(smooth([[74, 100], [73, 80], [75, 71], [81, 67], [88, 67], [94, 71], [96, 80], [95, 100]], true), green[3]).each((c, x) => (x < 77 ? green[4] : x > 90 ? green[2] : c)).line([[84, 88], [84, 101]], green[1]), ink);
  part(p, (l) => l.line([[76, 74], [75, 82], [82, 88]], green[4], 4).line([[93, 74], [94, 82], [87, 88]], green[3], 4).oval(84.5, 88, 3, 2, skin), ink);
  part(p, (l) => l.rect(82, 62, 6, 5, skin).oval(85, 56, 6, 6.5, skin).blob([[78, 58], [78, 51], [85, 48], [92, 51], [92, 58], [89, 62], [81, 62]], wood[1]).rect(79, 66, 12, 3, yellow[4]), ink);

  // The guard, on a chair that is too comfortable. One small square has sat down on the cap.
  p.oval(32, 110, 24, 2, wood[3]);
  part(p, (l) => l.rect(9, 62, 3, 47, wood[2]).rect(9, 86, 24, 3, wood[3]).rect(29, 89, 3, 20, wood[2]).rect(9, 62, 1, 47, wood[4]), ink);
  part(p, (l) => l.line([[18, 84], [38, 86]], cloth[2], 8).line([[38, 86], [50, 104]], cloth[2], 6).line([[20, 81], [37, 83]], cloth[3]).poly([[46, 105], [52, 101], [57, 104], [57, 109], [47, 109]], ink), ink);
  part(p, (l) => l.poly(smooth([[13, 87], [12, 74], [16, 67], [24, 66], [30, 72], [32, 80], [30, 87]], true), cloth[3]).each((c, x) => (x < 16 ? cloth[4] : x > 27 ? cloth[2] : c)).rect(27, 72, 2, 1, yellow[5]).rect(29, 77, 2, 1, yellow[5]), ink);
  part(p, (l) => l.line(smooth([[18, 71], [18, 81], [29, 83]]), cloth[4], 5).oval(31, 83, 2.6, 2, skin), ink);
  part(p, (l) => l.rect(19, 62, 6, 5, skin).oval(24, 59, 6, 6, skin).rect(30, 60, 3, 3, skin).rect(26, 63, 6, 2, cream).rect(26, 60, 3, 1, ink).rect(18, 58, 3, 6, wood[1]), ink);
  part(p, (l) => l.poly([[16, 57], [17, 50], [21, 48], [29, 49], [32, 54], [32, 57]], cloth[3]).rect(17, 54, 15, 2, red[4]).poly([[28, 55], [38, 56], [38, 58], [28, 58]], ink), ink);
  p.oval(37, 64, 2.4, 2.4, cream).ring(37, 64, 3, 3, ink).dot(36, 63, '#ffffff');
  part(p, (l) => l.poly([[20, 40], [28, 38], [30, 46], [22, 48]], pink[4]).line([[20, 40], [28, 38]], pink[5]), pink[2]);

  // A child has caught the disc by a string, and is not going to let go. Look at the feet.
  p.oval(181, 111, 9, 2, wood[4]);
  p.line(smooth([[189, 58], [187, 64], [191, 70], [192, 76]]), ink);
  part(p, (l) => l.rect(177, 96, 3, 7, skin).rect(183, 95, 3, 7, skin).poly([[176, 103], [180, 103], [181, 106], [176, 106]], red[4]).poly([[183, 102], [186, 102], [188, 105], [183, 105]], red[4]), ink);
  part(p, (l) => l.poly([[178, 85], [185, 85], [189, 97], [174, 98]], yellow[4]).each((c, x) => (x > 184 ? yellow[3] : c)).line([[183, 88], [190, 85], [192, 80]], yellow[4], 3).oval(192, 78, 1.6, 1.6, skin).line([[179, 88], [174, 93]], yellow[5], 3), ink);
  part(p, (l) => l.oval(181, 79, 5, 5, skin).blob([[175, 83], [175, 76], [179, 72], [184, 73], [184, 76], [180, 78], [179, 84]], wood[0]).dot(184, 78, ink).rect(173, 82, 3, 4, wood[0]).rect(174, 81, 2, 2, red[4]), ink);
  return p;
};
