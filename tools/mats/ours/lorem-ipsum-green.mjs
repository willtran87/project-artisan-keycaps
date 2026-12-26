// Our own: a stonemason cutting a long text, and the goat who is eating the only copy of it.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A mason carves plain strokes into a great slab while a goat on an empty plinth eats the scroll.';

const ink = '#2b2b22', olive = shades('#5a5a4d'), stone = shades('#d3d3c8'), sage = shades('#8b8b7d'), leaf = shades('#7b8258'), clay = shades('#b8714c'), cream = '#f1ecd6', skin = '#c98f68', wood = shades('#8a6a4a');

export default (w, h) => {
  const p = new Pic(w, h, bands(['#b9bba6', '#c8c9b4', '#d8d6c0', '#e6e1c8', cream], (x, y) => y / 74, { soft: 0.5 }));
  p.oval(44, 36, 28, 28, '#e6dfb6').oval(44, 36, 22, 22, '#ecd48c');
  // Hills, a temple on one of them, and cypresses in a row.
  hills(p, 58, 9, 52, '#b4b69c', 3);
  hills(p, 68, 7, 40, '#9da085', 6);
  const temple = (x, y) => { p.rect(x, y, 44, 2, stone[5]).rect(x + 2, y - 14, 40, 3, stone[5]).poly([[x, y - 14], [x + 22, y - 22], [x + 44, y - 14]], stone[4]); for (let i = 0; i < 6; i++) p.rect(x + 3 + i * 7, y - 11, 4, 11, stone[4]).rect(x + 6 + i * 7, y - 11, 1, 11, sage[4]); };
  temple(212, 60);
  hills(p, 76, 5, 34, leaf[3], 9);
  for (const [x, y, n] of [[88, 78, 26], [95, 80, 32], [102, 79, 24], [4, 80, 30], [11, 79, 22]]) p.oval(x, y - n / 2, 2.4, n / 2, leaf[1]).line([[x - 1, y - n + 4], [x - 1, y - 4]], leaf[2]);
  // Paving.
  p.rect(0, 86, w, h, bands([stone[3], sage[4], sage[3]], (x, y) => (y - 86) / 30, { soft: 0.6 })).rect(0, 86, w, 1, stone[5]);
  for (const [y, n, o] of [[91, 26, 4], [98, 34, 18], [107, 44, 0]]) { p.rect(0, y, w, 1, sage[2]); for (let x = o; x < w; x += n) p.line([[x, y], [x + (x - 130) * 0.05, y + 8]], sage[2]); }

  // The slab: a frame, a gable with a wreath, and the text so far.
  p.poly([[104, 96], [222, 96], [240, 102], [112, 104]], olive[3]);
  part(p, (l) => {
    l.rect(104, 90, 116, 8, stone[3]).rect(104, 90, 116, 1, stone[6]).rect(108, 26, 108, 64, stone[4]).rect(108, 26, 3, 64, stone[6]).rect(212, 26, 4, 64, stone[2]);
    l.rect(104, 21, 116, 6, stone[5]).rect(104, 21, 116, 1, stone[6]).rect(104, 26, 116, 1, stone[2]).poly([[104, 20], [162, 3], [220, 20]], stone[4]).line([[104, 20], [162, 3]], stone[6], 2).line([[162, 3], [220, 20]], stone[3], 2);
  }, ink);
  for (let i = 0; i < 9; i++) { const a = 0.6 + i * 0.42; for (const s of [-1, 1]) p.oval(162 + s * 7 * Math.sin(a * 0.75), 13 + 4.5 * Math.cos(a * 0.75), 1.6, 1, i % 2 ? sage[2] : sage[3]); }
  part(p, (l) => l.rect(115, 31, 94, 55, stone[5]).rect(115, 31, 94, 1, stone[3]).rect(115, 31, 1, 55, stone[3]), stone[2]);
  const line = (x, y, long, seed, c, lit) => { let at = x; for (let i = 0; at < x + long - 3; i++) { const n = Math.min(3 + Math.floor(hash(i, seed, 1, 1) * 9), x + long - at); p.rect(at, y, n, 2, c); if (lit) p.rect(at, y + 2, n, 1, lit); at += n + 3; } };
  for (const [x, n] of [[119, 15], [137, 9], [149, 10]]) p.rect(x, 35, n, 4, olive[4]).rect(x, 39, n, 1, '#ffffff');
  for (let j = 0; j < 8; j++) if (j < 5) line(119, 44 + j * 5, j === 4 ? 26 : 40, j + 3, sage[2], '#ffffff'); else p.rect(119, 45 + j * 5, 40, 1, clay[5]);
  for (let j = 0; j < 10; j++) p.rect(165, 36 + j * 5, 40, 1, clay[5]);
  p.rect(162, 34, 1, 49, stone[3]);

  // The mason on his box, mallet up, and the dust of the last word.
  p.rect(150, 107, 40, 3, olive[3]);
  part(p, (l) => l.rect(152, 95, 32, 13, wood[4]).rect(152, 95, 32, 2, wood[6]).rect(152, 101, 32, 1, wood[2]).rect(156, 95, 2, 13, wood[2]).rect(178, 95, 2, 13, wood[2]), ink);
  part(p, (l) => l.line([[179, 62], [188, 54], [184, 44]], skin, 5), ink);
  part(p, (l) => l.line([[185, 46], [177, 34]], wood[4], 2).poly([[170, 34], [180, 27], [184, 33], [174, 40]], wood[3]).line([[170, 34], [180, 27]], wood[5]), ink);
  part(p, (l) => {
    l.rect(163, 82, 5, 11, skin).rect(174, 82, 5, 11, skin).rect(160, 92, 8, 3, wood[1]).rect(172, 92, 8, 3, wood[1]);
    l.blob([[163, 58], [172, 55], [181, 59], [183, 72], [185, 85], [160, 85], [162, 72]], cream).poly([[176, 57], [183, 62], [185, 85], [178, 85]], stone[3]).rect(161, 71, 23, 3, clay[3]).line([[168, 75], [166, 84]], stone[3]).line([[174, 75], [174, 84]], stone[3]);
  }, ink);
  part(p, (l) => l.line([[166, 61], [158, 69], [151, 67]], skin, 5).line([[166, 60], [163, 64]], cream, 6), ink);
  part(p, (l) => l.line([[153, 66], [145, 68]], olive[5], 2).rect(151, 65, 4, 4, skin), ink);
  part(p, (l) => l.oval(171, 48, 7, 7, skin).blob([[166, 43], [172, 40], [179, 44], [179, 52], [175, 54], [175, 47], [168, 45]], olive[2]).rect(163, 48, 2, 3, skin).rect(166, 47, 1, 2, ink).blob([[164, 52], [169, 51], [174, 53], [171, 58], [166, 57]], olive[3]), ink);
  p.dots([[143, 64], [140, 66], [141, 70], [144, 72], [138, 69], [142, 76], [139, 79], [145, 81]], '#ffffff');
  for (const [x, y] of [[132, 98], [139, 100], [146, 98], [128, 101]]) part(p, (l) => l.poly([[x, y], [x + 3, y - 3], [x + 5, y]], stone[5]), ink);

  // The plinth, meant for somebody important.
  p.poly([[14, 104], [70, 104], [92, 110], [28, 111]], olive[3]);
  part(p, (l) => l.rect(16, 68, 54, 5, stone[5]).rect(16, 68, 54, 1, stone[6]).rect(20, 73, 46, 26, stone[4]).rect(20, 73, 2, 26, stone[6]).rect(60, 73, 6, 26, stone[2]).rect(20, 73, 46, 1, stone[2]).rect(14, 99, 58, 7, stone[4]).rect(14, 99, 58, 1, stone[6]).rect(14, 104, 58, 2, stone[2]), ink);
  part(p, (l) => l.rect(27, 79, 28, 13, stone[3]).rect(27, 79, 28, 1, stone[2]).rect(27, 79, 1, 13, stone[2]), null);

  // The goat, who thinks it is for her.
  const coat = '#efe8d6', dim = '#cfc6b0', horn = sage[2];
  part(p, (l) => l.rect(30, 54, 4, 14, dim).rect(47, 54, 4, 14, dim).rect(30, 65, 4, 3, olive[2]).rect(47, 65, 4, 3, olive[2]), ink);
  part(p, (l) => l.line([[57, 24], [53, 15], [45, 12], [39, 15]], horn, [4, 3, 2, 1]).line([[60, 24], [58, 15], [52, 9], [46, 8]], sage[4], [4, 3, 2, 1]), ink);
  part(p, (l) => {
    l.line([[23, 44], [18, 39], [17, 35]], coat, [5, 3, 2]).blob([[21, 47], [26, 41], [40, 42], [50, 39], [56, 44], [55, 53], [48, 58], [30, 58], [23, 55]], coat).poly([[46, 42], [53, 27], [63, 32], [57, 51]], coat);
    l.rect(24, 54, 5, 14, coat).rect(51, 52, 5, 16, coat).blob([[52, 28], [56, 23], [62, 23], [67, 28], [73, 33], [72, 37], [66, 38], [59, 36], [54, 34]], coat);
    l.each((c, x, y) => (y > 53 && x > 28 && x < 51 ? dim : ((x - 34) / 9) ** 2 + ((y - 42) / 8) ** 2 < 1 || ((x - 52) / 4) ** 2 + ((y - 50) / 5) ** 2 < 1 ? clay[3] : c)).line([[54, 29], [47, 31]], clay[4], 3).poly([[63, 37], [69, 38], [65, 45]], dim).rect(24, 65, 5, 3, olive[2]).rect(51, 65, 5, 3, olive[2]);
  }, ink);
  p.rect(61, 27, 3, 2, '#e3b54e').rect(62, 27, 1, 2, ink).rect(71, 33, 1, 1, ink).line([[66, 35], [71, 35]], ink).line([[30, 58], [48, 58]], ink);
  // The scroll, or what is left of it.
  part(p, (l) => l.poly([[69, 35], [73, 38], [76, 36], [80, 39], [82, 60], [80, 84], [82, 100], [71, 100], [69, 84], [72, 62]], cream).each((c, x) => (x > 78 ? '#d9d0b0' : c)), ink);
  for (let j = 0; j < 11; j++) p.rect(74 - (j > 8 ? 1 : 0), 43 + j * 5, 3 + ((j * 3) % 4), 1, clay[3]);
  part(p, (l) => l.rect(68, 100, 18, 5, '#e4dbbd').rect(68, 100, 18, 1, '#ffffff').rect(66, 101, 2, 3, wood[3]).rect(86, 101, 2, 3, wood[3]), ink);

  // An olive tree, a jar, and a basket of tools.
  part(p, (l) => l.line([[240, 104], [237, 86], [244, 70], [240, 50]], sage[2], [11, 7, 6, 4]).line([[243, 72], [254, 54]], sage[2], [5, 3]).line([[238, 88], [228, 62], [230, 48]], sage[2], [5, 3, 2]), ink);
  p.line([[237, 101], [235, 86], [241, 70], [238, 54]], sage[4]).line([[242, 100], [240, 88]], olive[2]);
  part(p, (l) => { for (const [x, y, r] of [[228, 42, 11], [243, 34, 15], [257, 44, 12], [240, 49, 9]]) l.oval(x, y, r, r * 0.75, leaf[3]); }, ink);
  for (let i = 0; i < 46; i++) { const a = hash(i, 1, 4, 4) * 6.28, r = Math.sqrt(hash(i, 2, 4, 4)), x = Math.round(242 + 24 * r * Math.cos(a)), y = Math.round(40 + 14 * r * Math.sin(a)); if (p.get(x, y) === leaf[3] && p.get(x + 3, y) === leaf[3]) p.line([[x, y], [x + 2, y - 1]], y < 40 ? leaf[5] : leaf[1]); }
  for (const [x, y] of [[232, 46], [250, 42], [240, 38], [246, 52]]) p.rect(x, y, 2, 2, ink);
  p.oval(224, 108, 13, 2, olive[3]);
  part(p, (l) => l.blob([[216, 88], [222, 84], [229, 88], [230, 96], [225, 107], [220, 107], [215, 96]], clay[4]).each((c, x) => (x > 225 ? clay[2] : x < 218 ? clay[5] : c)).rect(219, 79, 7, 6, clay[4]).rect(218, 78, 9, 2, clay[5]).rect(216, 93, 14, 1, clay[1]).rect(216, 96, 14, 1, clay[1]), ink);
  return p;
};
