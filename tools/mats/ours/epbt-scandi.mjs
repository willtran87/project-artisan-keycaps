// Our own: a boy's room in the north, snowed in, with a visitor at the window.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A snowed in bedroom with a stove, skis, a child reading in a box bed, and an elk looking in at the window.';

const beige = shades('#cbc3bc'), coal = shades('#4a4644'), white = '#f1eeea', blue = shades('#6d8fa3'), gold = shades('#d9a441'), ink = '#2a2726', wood = shades('#b98f68'), elk = shades('#8b6b56'), flame = '#e8743b', skin = '#e8bfa0';

export default (w, h) => {
  // Planks on the wall, and the light of the stove on the near ones.
  const p = new Pic(w, h, beige[4]);
  for (let y = 0; y < 90; y += 9) p.rect(0, y, w, 1, beige[3]).rect(0, y + 1, w, 1, beige[5]);
  for (let i = 0; i < 40; i++) { const x = Math.floor(hash(i, 1, 1, 6) * w), y = Math.floor(hash(i, 2, 1, 6) * 10) * 9 + 4; p.rect(x, y, 5, 1, beige[3]); }
  // The floor, and a round rug with rings.
  p.rect(0, 88, w, 27, wood[5]).rect(0, 85, w, 3, white).rect(0, 88, w, 1, wood[2]).rect(0, 85, w, 1, beige[3]);
  for (const y of [94, 101, 109]) p.rect(0, y, w, 1, wood[4]);
  for (let i = 0; i < 26; i++) { const k = i % 4; p.rect(Math.floor(hash(i, 3, 1, 6) * w), [89, 95, 102, 110][k], 1, [5, 6, 7, 5][k], wood[4]); }
  p.oval(128, 103, 58, 11, blue[2]).oval(128, 102, 58, 11, white).oval(128, 102, 53, 9.4, blue[4]).oval(128, 102, 47, 7.8, white).oval(128, 102, 43, 6.8, blue[5]);
  for (let a = 0; a < 40; a++) { const t = (a / 40) * 2 * Math.PI; p.rect(Math.round(128 + 50 * Math.cos(t)), Math.round(102 + 8.7 * Math.sin(t)), 2, 1, white); }

  // The window. Outside: a pale morning, a far shore, birches, and snow up to the sill.
  const out = p.layer();
  out.rect(76, 8, 104, 56, bands([blue[4], blue[5], blue[5], blue[6]], (x, y) => (y - 8) / 34, { soft: 0.5 }));
  for (let x = 76; x < 180; x++) out.rect(x, Math.round(36 - 5 * Math.sin((x - 60) / 26) - 2 * Math.sin(x / 7)), 1, 30, blue[3]);
  for (let x = 76; x < 180; x += 3) out.rect(x, 38 - (x * 7) % 4, 2, 10, blue[2]);
  out.rect(76, 43, 104, 30, white);
  // A hut on the far shore, with somebody at home.
  out.rect(87, 36, 11, 8, coal[3]).poly([[85, 37], [92.5, 31], [100, 37]], white).rect(90, 39, 4, 3, gold[5]).rect(95, 29, 2, 5, coal[3]);
  for (const [x, n] of [[106, 3], [168, 4], [176, 3]]) { out.rect(x, 8, n, 46, white).rect(x + n - 1, 8, 1, 46, blue[5]); for (let y = 11; y < 50; y += 6) out.rect(x + (y % 4 ? 0 : 1), y, 2, 1, coal[2]); }
  out.line([[107, 24], [101, 15]], white).line([[169, 22], [162, 12]], white).line([[170, 30], [176, 20]], white);
  // The elk, who has walked up the drift and would like to know what is going on in here.
  const face = part(out, (l) => {
    for (const s of [-1, 1]) { l.blob([[137 + s * 7, 25], [137 + s * 13, 24], [137 + s * 16, 18], [137 + s * 26, 18], [137 + s * 27, 24], [137 + s * 20, 29], [137 + s * 11, 29]], gold[5]); for (const [d, e, y] of [[16, 15, 12], [21, 21, 11], [25, 27, 13], [27, 31, 18]]) l.line([[137 + s * d, 21], [137 + s * e, y]], gold[5], [3, 2]); l.poly([[137 + s * 8, 31], [137 + s * 19, 32], [137 + s * 17, 37], [137 + s * 9, 37]], elk[3]); }
    l.poly([[120, 66], [124, 46], [150, 46], [156, 66]], elk[2]);
    l.blob([[128, 25], [137, 22], [146, 25], [147, 38], [150, 50], [146, 59], [137, 61], [128, 59], [124, 50], [127, 38]], elk[4]);
  }, ink);
  face.each((c, x, y) => (c === elk[4] ? (y > 45 ? elk[5] : x > 143 ? elk[3] : c) : c)); out.put(face);
  out.rect(130, 34, 3, 4, ink).rect(142, 34, 3, 4, ink).dot(130, 34, white).dot(142, 34, white).rect(130, 32, 4, 1, elk[2]).rect(141, 32, 4, 1, elk[2]).oval(132, 50, 1, 2, ink).oval(142, 50, 1, 2, ink).line([[131, 56], [137, 57], [143, 56]], ink).rect(130, 24, 15, 2, white).rect(126, 11, 1, 1, white);
  for (let x = 76; x < 180; x++) out.rect(x, Math.round(57 - 3 * Math.sin((x - 70) / 15) + 2 * Math.sin(x / 40)), 1, 14, '#ffffff');
  for (let i = 0; i < 46; i++) { const x = 78 + Math.floor(hash(i, 5, 1, 6) * 100), y = 9 + Math.floor(hash(i, 6, 1, 6) * 48); if (!face.has(x, y)) out.rect(x, y, i % 4 ? 1 : 2, i % 4 ? 1 : 2, '#ffffff'); }
  part(p, (l) => l.rect(72, 4, 112, 64, white), coal[4]);
  p.rect(75, 7, 106, 58, ink).put(out, 0, 0, { only: (x, y) => x > 75 && x < 180 && y > 7 && y < 64 });
  p.rect(110, 8, 3, 56, white).rect(113, 8, 1, 56, blue[4]);
  part(p, (l) => l.rect(68, 68, 120, 4, white).rect(68, 71, 120, 1, beige[3]), coal[4]);
  // On the sill: a wooden horse, a candle, three keycaps, a plant.
  part(p, (l) => l.rect(81, 60, 11, 4, gold[4]).rect(81, 63, 2, 5, gold[4]).rect(89, 63, 2, 5, gold[3]).poly([[88, 61], [90, 53], [96, 56], [95, 58], [92, 58], [92, 62]], gold[4]).rect(84, 60, 4, 3, blue[3]).rect(80, 60, 1, 4, coal[3]).line([[89, 54], [88, 60]], coal[3]), ink);
  p.dot(92, 56, ink);
  part(p, (l) => l.rect(168, 62, 9, 6, blue[4]).rect(168, 62, 9, 1, blue[6]).curve([[172, 61], [170, 54], [165, 51]], '#7d8f78', 2).curve([[173, 61], [174, 52], [178, 48]], '#7d8f78', 2).curve([[172, 61], [172, 54], [173, 49]], '#94a68d', 2), ink);

  // The stove: iron, with a fire in it, its pipe, a kettle, and the logs next to it.
  part(p, (l) => l.rect(33, -2, 9, 44, coal[3]).rect(34, -2, 2, 44, coal[5]).rect(32, 12, 11, 2, coal[2]), ink);
  p.oval(37, 104, 34, 3, wood[3]);
  part(p, (l) => l.rect(14, 45, 46, 50, coal[4]).rect(14, 45, 4, 50, coal[5]).rect(54, 45, 6, 50, coal[3]).rect(11, 41, 52, 4, coal[3]).rect(11, 41, 52, 1, coal[6]).rect(16, 95, 5, 8, coal[2]).rect(53, 95, 5, 8, coal[2]).rect(20, 86, 34, 5, coal[2]), ink);
  part(p, (l) => l.rect(21, 52, 32, 28, ink), coal[2]);
  p.blob([[24, 79], [24, 70], [28, 64], [31, 69], [35, 56], [41, 66], [44, 62], [50, 71], [50, 79]], flame).blob([[28, 79], [29, 73], [32, 74], [36, 63], [40, 73], [44, 70], [46, 79]], gold[5]).blob([[33, 79], [36, 71], [41, 79]], white);
  p.rect(23, 76, 28, 3, wood[2]).rect(23, 76, 28, 1, wood[3]).rect(37, 52, 1, 28, coal[3]).rect(21, 66, 32, 1, coal[3]).rect(54, 63, 3, 7, gold[4]);
  part(p, (l) => l.blob([[17, 40], [16, 32], [20, 28], [28, 28], [31, 33], [30, 40]], blue[4]).each((c, x) => (x < 20 ? blue[6] : x > 27 ? blue[2] : c)).line([[31, 34], [36, 30]], blue[3], 2).ring(24, 26, 5, 5, coal[3]).rect(22, 26, 4, 2, coal[2]), ink);
  part(p, (l) => { for (const [x, y] of [[66, 99], [74, 99], [82, 99], [70, 92], [78, 92], [74, 85]]) l.oval(x, y, 3.4, 3.2, wood[4]).ring(x, y, 3.4, 3.2, wood[2]).dot(x, y, wood[2]); }, ink);
  // Socks and mittens on a line.
  p.curve([[43, 21], [57, 26], [72, 20]], ink);
  for (const [x, y, c] of [[47, 23, gold], [54, 25, blue], [62, 24, white]]) part(p, (l) => { const t = Array.isArray(c) ? c : shades(beige[5]); l.rect(x, y, 4, 9, t[4]).rect(x, y + 8, 6, 4, t[4]).rect(x, y, 4, 2, c === white ? blue[4] : white).rect(x, y + 5, 4, 1, t[2]); }, ink);

  // The bed built into the wall, with curtains and a patterned quilt.
  part(p, (l) => l.rect(196, 2, 66, 90, blue[3]).rect(196, 2, 66, 9, blue[2]).rect(196, 2, 66, 1, blue[5]).rect(196, 2, 2, 90, blue[5]), ink);
  for (let x = 202; x < w; x += 11) p.poly([[x, 6.5], [x + 3, 3], [x + 6, 6.5], [x + 3, 10]], gold[4]).rect(x + 2, 6, 3, 1, white);
  p.rect(203, 13, 57, 56, ink).rect(204, 14, 56, 55, coal[4]);
  for (let y = 20; y < 62; y += 7) p.rect(204, y, 56, 1, coal[3]);
  p.oval(240, 36, 21, 21, (x, y) => (x > 203 && y < 69 && y > 13 ? '#8a7560' : null)).oval(240, 36, 13, 13, (x) => (x > 203 ? '#b0936c' : null));
  part(p, (l) => l.rect(247, 14, 1, 7, ink).poly([[242, 27], [245, 20], [251, 20], [254, 27]], gold[4]).rect(244, 27, 9, 2, white), ink);
  // The child, and a book with a map in it.
  part(p, (l) => l.rect(238, 46, 22, 20, white).rect(238, 46, 22, 2, '#ffffff').rect(256, 48, 4, 18, beige[4]), ink);
  part(p, (l) => l.blob([[222, 68], [224, 54], [230, 49], [242, 49], [247, 55], [249, 68]], gold[4]).each((c, x, y) => (y % 5 === 1 && y > 53 ? white : c)), ink);
  part(p, (l) => l.oval(235, 41, 7, 7, skin).poly([[227, 41], [228, 34], [235, 31], [243, 34], [244, 45], [240, 38], [231, 37]], wood[3]), ink);
  p.rect(231, 42, 2, 2, ink).rect(236, 42, 2, 2, ink).rect(233, 46, 3, 1, elk[3]);
  part(p, (l) => l.rect(204, 63, 58, 22, blue[4]).rect(204, 63, 58, 4, white).rect(204, 63, 58, 1, '#ffffff'), ink);
  for (let x = 208; x < w; x += 12) p.dots([[x, 75], [x + 1, 74], [x + 2, 73], [x + 3, 74], [x + 4, 75], [x + 3, 76], [x + 2, 77], [x + 1, 76]], white).rect(x + 2, 75, 1, 1, gold[5]).rect(x + 6, 70, 2, 2, white).rect(x + 6, 80, 2, 2, white);
  part(p, (l) => l.poly([[217, 52], [228, 55], [228, 67], [217, 64]], white).poly([[228, 55], [239, 52], [239, 64], [228, 67]], beige[5]).line([[228, 55], [228, 67]], beige[2]).rect(219, 56, 6, 3, blue[4]).rect(220, 61, 5, 1, gold[3]).rect(231, 57, 5, 1, beige[2]).rect(231, 60, 5, 1, beige[2]), ink);
  part(p, (l) => l.oval(217, 61, 2, 2, skin).oval(239, 61, 2, 2, skin), ink);
  p.rect(196, 85, 66, 7, blue[2]).rect(196, 85, 66, 1, blue[5]).rect(196, 92, 66, 1, ink);
  part(p, (l) => l.poly([[199, 12], [208, 12], [207, 40], [202, 62], [199, 62]], white).rect(202, 13, 1, 46, beige[4]).rect(205, 13, 1, 30, beige[4]).rect(199, 42, 8, 2, gold[4]), ink);

  // Skis and poles in the corner.
  for (const [x, c] of [[186, gold], [191, gold]]) part(p, (l) => l.curve([[x + 1, 93], [x, 50], [x, 18], [x + 3, 13]], c[4], 3).rect(x - 1, 54, 3, 6, ink), ink);

  // The dog, on the best spot in the house.
  p.oval(122, 107, 25, 2, blue[2]);
  part(p, (l) => l.blob([[98, 104], [100, 94], [112, 88], [128, 89], [140, 96], [143, 105], [120, 108]], coal[5]).each((c, x, y) => (y > 102 - Math.abs(x - 124) * 0.05 ? white : x > 134 ? coal[3] : c)), ink);
  part(p, (l) => l.curve([[140, 102], [148, 104], [143, 108], [128, 107]], coal[5], [6, 5, 4]).each((c, x, y) => (y > 105 ? white : c)), ink);
  part(p, (l) => l.poly([[92, 94], [92, 85], [98, 90]], coal[4]).poly([[104, 90], [110, 85], [110, 95]], coal[4]).blob([[90, 98], [94, 90], [101, 88], [109, 91], [112, 98], [108, 105], [101, 108], [94, 105]], coal[5]).each((c, x, y) => (y > 95 && !(Math.abs(x - 101) < 2 && y < 97) ? white : c)), ink);
  p.line([[94, 98], [96, 99], [98, 98]], ink).line([[104, 98], [106, 99], [108, 98]], ink).rect(99, 101, 4, 2, ink).rect(101, 103, 1, 2, ink);
  return p;
};
