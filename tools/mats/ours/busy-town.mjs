// Our own: a town of wooden blocks on the bedroom floor, on the day the cat lay down in it.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A toy town on a bedroom rug at rush hour, held up both ways by a ginger cat lying across the road.';

const green = shades('#2d9148'), grey = shades('#b5b5b1'), red = shades('#f84f2e'), sun = shades('#f4d21f'), blue = shades('#2b7fd0'), fur = shades('#ee9a42'), ink = '#1d2a33', white = '#f7f5ec', wood = shades('#d9ab72'), lawn = green[3], road = '#8f9294';

export default (w, h) => {
  const p = new Pic(w, h, '#cfe0e3');
  // The room far behind: striped paper, the skirting board, a bed leg, the edge of a toy chest.
  for (let x = 0; x < w; x += 10) p.rect(x, 0, 5, 15, '#c0d5dc');
  p.rect(0, 13, w, 11, white).rect(0, 13, w, 1, grey[4]).rect(0, 16, w, 1, grey[5]).rect(0, 22, w, 4, wood[4]).rect(0, 22, w, 1, wood[2]);
  part(p, (l) => l.rect(82, -2, 70, 11, blue[4]).rect(82, 6, 70, 3, blue[2]).rect(86, 9, 6, 14, wood[3]).rect(142, 9, 6, 14, wood[3]).rect(86, 9, 2, 14, wood[5]).rect(142, 9, 2, 14, wood[5]), ink);
  p.rect(93, 9, 49, 9, ink).rect(100, 14, 9, 3, red[2]).rect(112, 15, 12, 2, blue[2]);

  // The rug: lawn, a road along it, two side roads going back, and a fringe.
  p.rect(0, 27, w, h, bands([green[4], lawn], (x, y) => (y - 27) / 70, { soft: 0.7 }));
  for (let x = 1; x < w; x += 4) p.rect(x, 25, 2, 3, white);
  for (const [a, b, c, d] of [[56, 70, 50, 78], [226, 238, 230, 256]]) { p.poly([[a - 1, 28], [b + 1, 28], [d + 1, 72], [c - 1, 72]], white).poly([[a, 28], [b, 28], [d, 72], [c, 72]], road); for (let y = 31; y < 68; y += 9) { const t = (y - 28) / 44, m = (a + b) / 2 + ((c + d) / 2 - (a + b) / 2) * t; p.rect(Math.round(m), y, 2, 5, white); } }
  p.rect(0, 70, w, 27, road).rect(0, 69, w, 1, white).rect(0, 97, w, 1, white).rect(0, 98, w, 1, green[1]);
  p.rect(50, 69, 29, 1, road).rect(230, 69, 27, 1, road);
  for (let x = 4; x < w; x += 16) p.rect(x, 83, 9, 2, white);
  for (let i = 0; i < 7; i++) p.rect(1 + i * 5, 72, 3, 23, i < 5 ? white : road);
  for (let i = 0; i < 70; i++) { const x = Math.floor(hash(i, 1, 2, 1) * w), y = 30 + Math.floor(hash(i, 2, 2, 1) * 82); if ([lawn, green[4]].includes(p.get(x, y)) && [lawn, green[4]].includes(p.get(x + 3, y))) p.dots([[x, y], [x + 1, y - 1], [x + 2, y], [x + 3, y - 1]], green[2]); }

  // Houses made of blocks: a body, a roof, a door, and windows somebody has painted on.
  const house = (x, y, n, m, body, roof, top = 12) => {
    p.rect(x + 3, y, n + 4, 2, green[1]);
    part(p, (l) => {
      l.rect(x, y - m, n, m, body[4]).rect(x, y - m, 2, m, body[5]).rect(x + n - 4, y - m, 4, m, body[3]);
      l.rect(x + Math.floor(n / 2) - 2, y - 9, 5, 9, roof[2]).dot(x + Math.floor(n / 2) + 1, y - 5, white);
      for (let j = y - m + 4; j < y - 12 || j === y - m + 4; j += 9) for (const i of [x + 3, x + n - 8]) l.rect(i, j, 5, 5, ink).rect(i + 1, j + 1, 3, 3, white);
    }, ink);
    part(p, (l) => l.poly([[x - 3, y - m], [x + n / 2, y - m - top], [x + n + 3, y - m]], (i, j) => (i > x + n / 2 + 2 ? roof[3] : i - j * 0.8 < x - (y - m) * 0.8 ? roof[5] : roof[4])), ink);
  };
  const tree = (x, y, r = 6) => { p.rect(x - 2, y, 9, 1, green[1]); part(p, (l) => l.rect(x - 1, y - r, 3, r, wood[4]).rect(x + 1, y - r, 1, r, wood[2]), ink); part(p, (l) => l.oval(x, y - r - 5, r, r, green[4]).each((c, i, j) => ((i - x) + (j - y + r + 5) > r * 0.6 ? green[2] : (i - x) + (j - y + r + 5) < -r * 0.7 ? green[5] : c)), ink); };
  house(2, 62, 24, 22, grey, red);
  tree(33, 56, 5);
  tree(45, 63, 6);
  house(84, 60, 22, 17, sun, blue, 11);
  // The church is two blocks and a cone. A shop with an awning on the right.
  part(p, (l) => l.rect(110, 34, 13, 28, white).rect(119, 34, 4, 28, grey[4]).rect(114, 53, 5, 9, blue[2]).oval(116, 41, 3, 3, blue[4]).oval(116, 41, 1, 1, white), ink);
  part(p, (l) => l.poly([[108, 34], [116.5, 17], [125, 34]], (x) => (x > 118 ? red[3] : red[4])), ink);
  tree(205, 44, 5);
  house(240, 58, 24, 20, blue, sun);

  // Wheels and bodies. `way` is where it is going.
  const wheels = (y, ...xs) => { for (const x of xs) part(p, (l) => l.oval(x, y, 3, 3, '#3a4650').oval(x, y, 1, 1, grey[5]), ink); };
  const bus = (x, y) => { p.rect(x + 1, y + 4, 42, 2, '#6f7376'); part(p, (l) => { l.rect(x, y - 23, 41, 24, red[4]).rect(x + 1, y - 24, 39, 1, red[6]).rect(x, y - 12, 41, 2, white).rect(x, y - 3, 41, 4, red[2]); for (let i = 0; i < 5; i++) { l.rect(x + 2 + i * 8, y - 21, 6, 7, ink).rect(x + 3 + i * 8, y - 20, 4, 5, i % 2 ? '#cfe0e3' : sun[5]); if (i < 4) l.rect(x + 2 + i * 8, y - 9, 6, 5, ink).rect(x + 3 + i * 8, y - 8, 4, 3, '#cfe0e3'); } l.rect(x + 34, y - 9, 5, 10, ink).rect(x + 35, y - 8, 3, 8, '#cfe0e3').rect(x + 40, y - 2, 2, 2, sun[5]); }, ink); wheels(y + 1, x + 9, x + 29); };
  const car = (x, y, c, way) => { p.rect(x + 1, y + 4, 26, 2, '#6f7376'); part(p, (l) => l.poly([[x + 5, y - 7], [x + 8, y - 14], [x + 18, y - 14], [x + 22, y - 7]], c[4]).rect(x, y - 7, 26, 8, c[4]).rect(x, y - 7, 26, 1, c[6]).rect(x, y - 1, 26, 2, c[2]).poly([[x + 8, y - 7], [x + 10, y - 12], [x + 12, y - 12], [x + 12, y - 7]], '#cfe0e3').poly([[x + 14, y - 7], [x + 14, y - 12], [x + 17, y - 12], [x + 19, y - 7]], '#cfe0e3').rect(way > 0 ? x + 24 : x, y - 5, 2, 2, way > 0 ? sun[6] : red[4]), ink); wheels(y + 1, x + 6, x + 20); };
  car(-8, 91, blue, 1);
  car(27, 91, sun, 1);
  bus(60, 91);
  // The fire engine cannot get past either.
  p.rect(231, 95, 40, 2, '#6f7376');
  part(p, (l) => { l.rect(230, 77, 12, 15, red[4]).rect(231, 76, 11, 1, red[6]).rect(232, 79, 6, 6, '#cfe0e3').rect(243, 82, 24, 10, red[3]).rect(243, 82, 24, 1, red[5]).rect(230, 88, 34, 2, white).rect(234, 73, 5, 3, blue[4]).rect(229, 86, 2, 2, sun[5]); }, ink);
  part(p, (l) => { l.line([[242, 80], [262, 73]], white).line([[242, 76], [262, 69]], white); for (let i = 0; i < 6; i++) l.line([[244 + i * 4, 79 - i * 1.4], [244 + i * 4, 76 - i * 1.4]], white); }, ink);
  wheels(92, 236, 255);

  // The cat. Her tail goes round a tree, because it can.
  p.oval(172, 99, 58, 4, '#5f6b66');
  const tail = part(p, (l) => l.line(smooth([[210, 88], [222, 94], [226, 84], [219, 70], [213, 58], [219, 48], [226, 49]]), fur[4], [11, 9, 8, 8, 8, 8, 7]), ink);
  tail.each((c, x, y) => (c === ink ? c : y < 53 && x > 218 ? white : (y + (x >> 2)) % 9 < 3 ? fur[2] : c)); p.put(tail);
  const body = part(p, (l) => l.blob([[132, 98], [130, 78], [136, 60], [152, 50], [176, 45], [200, 50], [215, 66], [219, 86], [212, 99], [170, 101]], fur[4]), ink);
  body.each((c, x, y) => (c === ink ? c : y > 95 || x > 211 + (92 - y) * 0.05 ? fur[2] : x > 200 + (y - 60) * 0.25 ? fur[3] : y < 54 + Math.abs(x - 176) * 0.18 ? fur[5] : c)); p.put(body);
  for (const [x, y, n] of [[170, 48, 17], [180, 47, 21], [190, 49, 19], [200, 53, 14]]) p.curve([[x, y], [x + 4, y + n * 0.5], [x + 2, y + n]], fur[2], [4, 3, 1]);
  p.curve([[182, 98], [180, 84], [189, 73], [203, 72], [212, 80]], ink).curve([[183, 97], [181, 85], [190, 74], [203, 73]], fur[5]);
  part(p, (l) => l.blob([[176, 101], [176, 94], [188, 92], [208, 94], [210, 102]], fur[4]).each((c, x) => (x < 184 ? white : c)), ink);
  // Her front paws, on the white line.
  for (const [x, y] of [[121, 91], [128, 97]]) { part(p, (l) => l.blob([[x, y + 4], [x, y - 2], [x + 8, y - 4], [x + 30, y - 6], [x + 34, y + 5], [x + 8, y + 6]], (i) => (i < x + 9 ? white : fur[4])), ink); p.rect(x + 2, y + 1, 1, 3, grey[3]).rect(x + 5, y + 2, 1, 3, grey[3]); }
  part(p, (l) => l.blob([[134, 82], [136, 68], [150, 66], [160, 72], [156, 88], [144, 94]], white), null);
  const head = part(p, (l) => l.poly([[129, 50], [128, 30], [142, 40]], fur[4]).poly([[154, 40], [168, 30], [167, 50]], fur[4]).blob([[126, 56], [130, 44], [148, 38], [166, 44], [170, 56], [165, 68], [148, 75], [131, 68]], fur[4]), ink);
  head.each((c, x, y) => (c === ink ? c : (x - 148) ** 2 / 130 + (y - 67) ** 2 / 50 < 1 ? white : x > 163 || y > 69 ? fur[3] : c)); p.put(head);
  p.poly([[131, 45], [130, 34], [138, 41]], '#f3b7a0').poly([[158, 41], [166, 34], [165, 45]], '#f3b7a0');
  for (const x of [143, 148, 153]) p.rect(x, 40, 2, x === 148 ? 9 : 6, fur[2]);
  for (const s of [-1, 1]) { p.rect(148 + s * 20 - 1, 55, 4, 1, fur[2]).rect(148 + s * 19 - 1, 59, 4, 1, fur[2]); const x = 148 + s * 10; p.oval(x, 55, 4, 3, green[5]).rect(x - 5, 51, 11, 3, fur[4]).rect(x - 5, 54, 11, 1, ink).rect(x - (s > 0 ? 2 : 1), 55, 3, 3, ink); p.line([[148 + s * 13, 65], [148 + s * 26, 62]], white).line([[148 + s * 13, 67], [148 + s * 26, 68]], white); }
  p.rect(146, 61, 5, 2, '#d9705e').dot(148, 63, '#d9705e').line([[143, 67], [146, 67], [148, 64], [150, 67], [153, 67]], ink);

  // The lawn in front: cones, a man with a sign, a pond with a wooden duck, more trees.
  for (const [x, y] of [[113, 104], [172, 109], [213, 108]]) part(p, (l) => l.poly([[x, y - 8], [x + 2, y - 8], [x + 5, y], [x - 3, y]], red[4]).rect(x - 1, y - 5, 4, 2, white).rect(x - 4, y, 10, 1, red[3]), ink);
  part(p, (l) => l.rect(99, 101, 6, 10, blue[4]).rect(103, 101, 2, 10, blue[2]).oval(101.5, 97, 3, 3, wood[5]).poly([[98, 96], [99, 92], [104, 92], [106, 96]], sun[4]).rect(108, 92, 1, 18, wood[2]).oval(108, 90, 4, 4, red[4]).rect(105, 89, 7, 2, white), ink);
  p.dots([[101, 98], [104, 98]], ink);
  part(p, (l) => l.blob([[20, 108], [34, 101], [58, 101], [76, 106], [66, 114], [36, 115]], blue[4]).each((c, x, y) => (y < 105 ? blue[5] : c)), ink);
  part(p, (l) => l.oval(47, 106, 6, 3, sun[4]).oval(41, 101, 3, 3, sun[4]).rect(36, 101, 3, 2, red[4]).dot(41, 100, ink).line([[45, 106], [50, 105]], sun[2]), ink);
  p.rect(30, 109, 9, 1, white).rect(54, 110, 10, 1, white);
  tree(10, 112, 6);
  tree(236, 113, 6);
  tree(251, 116, 6);
  return p;
};
