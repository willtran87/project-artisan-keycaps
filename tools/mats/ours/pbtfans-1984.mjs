// Our own: a room from 1920 with a computer from 1984 in it, filled in with the patterns such a computer had.
import { Pic, bands } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A kimono on its stand, a comb left lying by the keys, and a flower half drawn on an old computer.';

const c_ = ['#4a4437', '#665f4e', '#7a735f', '#8b8571', '#a69f8c', '#b6ad98', '#c4bba5', '#d4ccb8', '#e6e0d0'], ink = c_[0];

// Fills by the dot, eight wide, the way paint programs had them.
const FILL = { wave: ['..###...', '.#...#..', '#..#..##', '..#.#...', '.#...#..', '#.....##', '........', '........'], brick: ['########', '#.......', '#.......', '#.......', '########', '....#...', '....#...', '....#...'], scale: ['#...#...', '#...#...', '.#.#.#.#', '..#...#.', '..#...#.', '..#...#.', '.#.#.#.#', '#...#...'], check: ['####....', '####....', '####....', '####....', '....####', '....####', '....####', '....####'], line: ['#...', '.#..', '..#.', '...#'], dot: ['....', '.#..', '....', '...#'], stripe: ['##..'] };
const paint = (name, a, b) => (x, y) => { const f = FILL[name], r = f[y % f.length]; return r[x % r.length] === '#' ? a : b; };

/** A camellia with its leaves. */
function camellia(p, x, y, r, a, b, edge) {
  part(p, (l) => l.poly([[x - r * 0.6, y + r * 0.5], [x - r * 2, y + r * 0.7], [x - r * 1.4, y - r * 0.4]], b).poly([[x + r * 0.5, y + r * 0.6], [x + r * 1.9, y + r * 1.2], [x + r * 1.5, y - r * 0.1]], b), edge);
  part(p, (l) => { for (let i = 0; i < 5; i++) { const t = (i / 5) * 2 * Math.PI - 1.57; l.oval(x + r * 0.55 * Math.cos(t), y + r * 0.55 * Math.sin(t), r * 0.55, r * 0.55, a); } l.oval(x, y, r * 0.3, r * 0.3, b); }, edge);
}

export default (w, h) => {
  const p = new Pic(w, h, c_[6]);
  // Paper screens with the morning behind them, and the shadow of bamboo on the paper.
  p.rect(104, 0, 156, 70, bands([c_[7], c_[8], c_[8], c_[7]], (x, y) => y / 74, { soft: 0.6 }));
  for (const [x, lean] of [[121, 3], [205, -4], [216, 2], [251, -2]]) for (let y = -2; y < 70; y += 15) { p.line([[x + (lean * y) / 60, y], [x + (lean * (y + 13)) / 60, y + 13]], c_[6], 3); for (const [a, b, n] of [[1, 4, 11], [-1, 7, 9]]) if ((y + x) % 2) p.poly([[x + a * 2, y + b], [x + a * n, y + b + 5], [x + a * (n + 4), y + b + 11], [x + a * (n - 3), y + b + 7]], c_[6]); }
  for (let x = 104; x < w; x += 26) p.rect(x, 0, x % 52 ? 1 : 3, 70, c_[3]);
  for (const y of [14, 32, 50]) p.rect(104, y, 156, 1, c_[3]);
  p.rect(102, 0, 4, 72, c_[2]).rect(102, 0, 1, 72, c_[4]).rect(102, 66, 158, 6, c_[4]).rect(102, 66, 158, 1, c_[2]).rect(102, 72, 158, 1, c_[2]);
  // The wall on the left gets the shade.
  p.rect(0, 0, 102, 72, c_[6]).rect(0, 72, 104, 1, c_[2]);
  // Mats on the floor.
  p.rect(0, 73, w, h, bands([c_[4], c_[5], c_[5], c_[4]], (x, y) => (y - 73) / 46, { soft: 0.6 }));
  for (let y = 77; y < h; y += 4) p.rect(0, y, w, 1, (x) => ((x + y * 3) % 23 < 15 ? c_[4] : null));
  for (const [a, b] of [[108, 84], [252, 262]]) p.line([[a, 73], [b, 115]], c_[2], 3); p.rect(0, 94, 98, 2, c_[2]);

  // The kimono, spread on its stand. Each part of it has a pattern of its own.
  p.poly([[8, 104], [92, 104], [100, 109], [2, 109]], c_[3]);
  part(p, (l) => l.rect(4, 9, 92, 3, c_[1]).rect(4, 9, 92, 1, c_[3]).rect(8, 12, 3, 92, c_[1]).rect(89, 12, 3, 92, c_[1]).rect(2, 103, 14, 4, c_[1]).rect(84, 103, 14, 4, c_[1]).rect(1, 7, 5, 4, c_[2]).rect(94, 7, 5, 4, c_[2]), ink);
  part(p, (l) => {
    l.poly([[13, 13], [87, 13], [90, 62], [68, 64], [68, 98], [32, 98], [32, 64], [10, 62]], paint('dot', c_[5], c_[7]));
    l.poly([[13, 40], [32, 46], [32, 64], [10, 62]], paint('scale', c_[3], c_[7])).poly([[68, 46], [88, 40], [90, 62], [68, 64]], paint('scale', c_[3], c_[7]));
    l.poly([[32, 70], [50, 60], [68, 72], [68, 98], [32, 98]], paint('wave', c_[2], c_[7])).rect(32, 92, 36, 6, c_[2]);
    l.poly([[12, 24], [32, 14], [38, 14], [12, 34]], paint('line', c_[3], c_[8])).poly([[88, 24], [68, 14], [62, 14], [89, 34]], paint('line', c_[3], c_[8]));
  }, ink);
  p.line([[32, 22], [32, 98]], c_[2]).line([[68, 22], [68, 98]], c_[2]).line([[50, 34], [50, 98]], c_[2]);
  part(p, (l) => l.poly([[41, 13], [47, 13], [50, 26], [53, 13], [59, 13], [52, 38], [48, 38]], c_[8]), c_[2]);
  part(p, (l) => l.rect(31, 44, 38, 13, paint('check', c_[1], c_[4])).rect(31, 49, 38, 3, c_[8]).rect(47, 47, 7, 7, c_[8]).rect(49, 48, 3, 5, c_[4]), ink);
  camellia(p, 22, 34, 5, c_[8], c_[3], c_[1]); camellia(p, 79, 52, 5, c_[8], c_[3], c_[1]); camellia(p, 58, 79, 6, c_[8], c_[3], c_[1]); camellia(p, 41, 86, 4, c_[8], c_[3], c_[1]);

  // A mirror on its stand, tilted towards the garden.
  part(p, (l) => l.rect(214, 78, 38, 16, c_[2]).rect(214, 78, 38, 2, c_[4]).rect(217, 83, 15, 8, c_[3]).rect(234, 83, 15, 8, c_[3]).rect(223, 86, 3, 1, c_[7]).rect(240, 86, 3, 1, c_[7]).rect(219, 52, 2, 26, c_[1]).rect(245, 52, 2, 26, c_[1]), ink);
  part(p, (l) => l.oval(233, 56, 17, 17, c_[2]), ink);
  p.oval(233, 56, 14, 14, c_[7]).ring(233, 56, 14, 14, c_[0]);
  p.poly([[222, 60], [236, 43], [241, 45], [225, 65]], c_[8]).line([[230, 67], [245, 51]], c_[8], 2);

  // The low table.
  p.poly([[112, 104], [214, 104], [220, 110], [106, 110]], c_[3]);
  part(p, (l) => l.rect(114, 98, 5, 11, c_[1]).rect(209, 98, 5, 11, c_[1]).poly([[116, 80], [212, 80], [222, 97], [106, 97]], c_[3]).rect(106, 97, 117, 4, c_[1]), ink);
  p.line([[118, 82], [210, 82]], c_[4]).line([[111, 93], [150, 93]], c_[4]).line([[186, 87], [214, 87]], c_[4]);
  // The computer.
  part(p, (l) => {
    l.poly([[136, 22], [139, 19], [187, 19], [190, 22], [190, 82], [136, 82]], c_[7]).poly([[190, 22], [196, 26], [196, 80], [190, 82]], c_[4]).rect(136, 22, 2, 60, c_[8]).rect(139, 19, 48, 1, c_[8]);
    l.rect(136, 76, 54, 6, c_[5]).rect(136, 75, 54, 1, c_[3]).rect(164, 68, 21, 2, ink).rect(164, 70, 21, 1, c_[8]).rect(141, 69, 6, 1, c_[4]).rect(141, 71, 6, 1, c_[4]);
    l.poly([[141, 25], [185, 25], [185, 63], [141, 63]], c_[4]).rect(143, 27, 40, 34, ink);
  }, ink);
  p.rect(145, 29, 36, 30, c_[8]).rect(145, 29, 36, 3, c_[8]).rect(147, 30, 4, 1, ink).rect(153, 30, 5, 1, ink).rect(160, 30, 3, 1, ink).rect(145, 32, 36, 1, ink);
  for (let k = 0; k < 6; k++) p.rect(146, 34 + k * 4, 3, 3, k === 2 ? ink : c_[4]).rect(150, 34 + k * 4, 3, 3, c_[4]);
  p.rect(154, 33, 1, 26, ink);
  // The flower on it is done, and one of its leaves is not.
  p.curve([[156, 58], [161, 55], [166, 50], [170, 43]], ink, 2);
  part(p, (l) => l.blob([[172, 40], [170, 36], [174, 34], [179, 34], [177, 39]], c_[4]), ink);
  part(p, (l) => l.blob([[160, 55], [157, 50], [158, 45], [162, 49], [163, 53]], c_[4]), ink);
  part(p, (l) => l.oval(165, 40, 3, 3, c_[8]).oval(171, 41, 3, 3, c_[8]).oval(173, 47, 3, 3, c_[8]).oval(167, 50, 3, 3, c_[8]).oval(163, 45, 3, 3, c_[8]).oval(168, 45, 4, 4, c_[8]), ink);
  p.oval(168, 45, 2, 2, c_[3]).dot(168, 45, c_[8]).dots([[173, 54], [175, 54], [177, 53], [179, 51], [178, 55], [176, 57], [174, 57], [172, 56]], ink);
  p.poly([[177, 55], [181, 59], [179, 59], [178, 61], [176, 58]], ink);

  // Its keys and its mouse, and what she put down next to them.
  part(p, (l) => l.poly([[131, 87], [186, 87], [189, 95], [128, 95]], c_[7]).rect(128, 95, 62, 2, c_[5]), ink);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 13; i++) p.rect(134 - j + i * 4, 88 + j * 2, 3, 1, j === 2 && i > 3 && i < 9 ? c_[3] : i % 12 === 0 ? c_[3] : c_[4]);
  p.curve([[194, 81], [201, 84], [199, 87]], ink);
  part(p, (l) => l.poly([[195, 88], [203, 88], [204, 95], [194, 95]], c_[7]).rect(196, 89, 6, 2, c_[4]).rect(194, 94, 11, 1, c_[5]), ink);
  part(p, (l) => l.poly([[108, 88], [111, 85], [116, 84], [121, 85], [124, 88], [124, 91], [108, 91]], c_[8]).rect(108, 91, 17, 4, c_[6]).rect(111, 88, 11, 1, c_[3]).rect(114, 86, 5, 1, c_[3]), ink);
  for (let x = 109; x < 124; x += 2) p.rect(x, 91, 1, 5, ink);

  // In front: a branch in a vase.
  part(p, (l) => l.blob([[234, 112], [229, 104], [234, 96], [236, 90], [244, 90], [246, 96], [251, 104], [246, 112]], (x) => (x < 235 ? c_[8] : x > 245 ? c_[4] : c_[6])).rect(231, 101, 19, 2, c_[3]), ink);
  p.curve([[240, 90], [241, 80], [250, 70], [254, 60]], ink, 2).curve([[241, 84], [236, 81], [233, 77]], ink);
  camellia(p, 253, 64, 6, c_[8], c_[2], ink); part(p, (l) => l.oval(232, 75, 2, 3, c_[8]).rect(231, 77, 3, 1, c_[2]), ink);
  return p;
};
