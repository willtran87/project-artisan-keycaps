// Our own: a magazine being printed in a cellar. Every page has the same cap on it, but for one.
import { Pic, bands, hash } from '../kit.mjs';
import { keycap, part } from '../bits.mjs';

export const shows = 'A printing press in a cellar turning out the same keycap over and over, and one that is not the same.';

const g = ['#1b1917', '#32302d', '#504e4b', '#747371', '#8f8e8a', '#aeaeab', '#c5c4be', '#d9d8d2', '#f1f0ea'], ink = g[0];

/** A gear with `n` teeth, or without teeth a hand wheel. */
function wheel(p, x, y, r, n, c, spokes = 5) {
  part(p, (l) => { for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI + 0.1; l.line([[x, y], [x + (r + 2) * Math.cos(a), y + (r + 2) * Math.sin(a)]], c[1], 3); } l.oval(x, y, r, r, (u, v) => (u + v < x + y - r * 0.5 ? c[2] : c[1])); }, ink);
  p.oval(x, y, r - 3, r - 3, ink);
  for (let i = 0; i < spokes; i++) { const a = (i / spokes) * 2 * Math.PI - 0.6; p.line([[x, y], [x + (r - 3) * Math.cos(a), y + (r - 3) * Math.sin(a)]], c[1], 3); }
  p.oval(x, y, 3, 3, c[2]).oval(x, y, 1, 1, ink);
}

/** A pile of issues tied up with string. */
function pile(p, x, y, wide, n) { part(p, (l) => { for (let i = 0; i < n; i++) { const s = Math.floor(hash(i, x, 1, 1) * 3) - 1; l.rect(x + s, y - (i + 1) * 3, wide, 3, g[8]).rect(x + s, y - i * 3 - 1, wide, 1, g[5]).rect(x + s + wide - 6, y - (i + 1) * 3, 6, 2, g[6]); } l.rect(x + Math.round(wide / 2), y - n * 3, 2, n * 3, g[2]); }, ink); }

export default (w, h) => {
  // Cellar bricks, only where the light picks them out.
  const p = new Pic(w, h, bands([g[1], g[2], g[2], g[1]], (x, y) => y / 100, { soft: 0.6 }));
  for (const [x, y] of [[4, 28], [14, 28], [9, 34], [19, 34], [14, 40], [2, 6], [12, 6], [7, 12], [154, 66], [164, 66], [159, 72], [154, 78], [-3, 52], [7, 52], [12, 58]]) p.rect(x, y, 9, 5, g[3]).rect(x, y, 9, 1, g[4]);
  // The lamp over the bench, and the ring of light under it.
  const lit = (x, y) => Math.hypot((x - 214) * 0.8, y - 58);
  p.all((x, y) => (lit(x, y) < 46 ? g[5] : lit(x, y) < 51 && (x + y) % 2 ? g[5] : lit(x, y) < 58 ? g[4] : lit(x, y) < 63 && (x + y) % 2 ? g[4] : null));
  for (const [x, y] of [[178, 34], [188, 34], [183, 40], [228, 62], [238, 62], [233, 68], [243, 68], [223, 68]]) p.rect(x, y, 9, 5, g[4]).rect(x, y, 9, 1, g[6]);
  p.rect(0, 100, w, h, bands([g[3], g[2], g[1]], (x, y) => (y - 100) / 15, { soft: 0.6 })).rect(0, 100, w, 1, g[0]);

  // A window up at the pavement, and who goes past it.
  part(p, (l) => l.rect(150, 5, 46, 22, g[2]).rect(152, 7, 42, 18, g[7]).rect(152, 21, 42, 4, g[5]), ink);
  for (const [x, c, lean] of [[159, g[1], 2], [181, g[3], -2]]) p.line([[x, 7], [x - lean, 20]], c, 3).line([[x + 4, 7], [x + 4 + lean, 20]], c, 3).rect(x - lean - 1, 20, 5, 2, ink).rect(x + 3 + lean, 20, 5, 2, ink);
  p.rect(168, 15, 8, 4, g[2]).rect(168, 19, 1, 3, g[2]).rect(170, 19, 1, 3, g[2]).rect(173, 19, 1, 3, g[2]).rect(175, 19, 1, 3, g[2]).rect(175, 12, 4, 4, g[2]).line([[168, 15], [166, 12]], g[2]).rect(173, 7, 1, 18, ink);

  // Pages drying on a line. All the same.
  p.curve([[196, 34], [222, 38], [262, 33]], ink);
  for (const [x, y] of [[199, 35], [217, 38], [241, 36]]) { part(p, (l) => l.rect(x, y, 14, 19, g[8]).rect(x + 13, y, 1, 19, g[6]).rect(x + 2, y + 13, 9, 1, g[4]).rect(x + 2, y + 15, 7, 1, g[4]), ink); keycap(p, x + 3, y + 3, 8, [g[2], g[2], g[3], g[4], g[5], g[6]], ink); p.rect(x + 2, y - 2, 2, 3, g[2]).rect(x + 10, y - 2, 2, 3, g[2]); }
  part(p, (l) => l.rect(213, 0, 2, 8, ink).poly([[208, 8], [220, 8], [229, 17], [199, 17]], g[2]).poly([[208, 8], [212, 8], [206, 17], [199, 17]], g[4]).oval(214, 18, 4, 3, g[8]), ink);

  // The press. Frames at both ends, and four rollers between them.
  p.rect(18, 103, 146, 4, g[0]);
  const roller = (y, n, c) => part(p, (l) => l.rect(52, y, 82, n, (x, v) => c[Math.min(c.length - 1, Math.floor(((v - y) / n) * c.length))]), ink);
  p.rect(50, 8, 86, 66, g[0]);
  roller(9, 13, [g[7], g[8], g[8], g[7], g[6], g[5]]);
  for (let x = 58; x < 130; x += 14) p.rect(x, 14, 8, 1, g[6]);
  roller(24, 6, [g[4], g[3], g[1]]);
  roller(32, 12, [g[3], g[4], g[3], g[2], g[1]]);
  for (let i = 0; i < 6; i++) p.rect(56 + i * 13, 35, 9, 6, g[1]).rect(58 + i * 13, 35, 5, 3, g[5]);
  roller(46, 6, [g[4], g[3], g[1]]);
  part(p, (l) => l.poly([[34, 104], [34, 12], [38, 6], [48, 6], [52, 12], [52, 104]], g[3]).rect(34, 8, 4, 96, g[4]).rect(47, 12, 5, 92, g[2]), ink);
  part(p, (l) => l.poly([[134, 104], [134, 12], [138, 6], [148, 6], [152, 12], [152, 104]], g[3]).rect(134, 12, 4, 92, g[4]).rect(147, 12, 5, 92, g[2]), ink);
  for (const x of [43, 143]) for (const y of [12, 96]) p.oval(x, y, 1, 1, ink).dot(x - 1, y - 1, g[6]);
  wheel(p, 43, 66, 15, 14, [g[2], g[4], g[6]]);
  wheel(p, 43, 35, 9, 9, [g[2], g[5], g[7]], 4);
  wheel(p, 143, 48, 15, 0, [g[2], g[5], g[7]], 6);
  part(p, (l) => l.rect(152, 45, 9, 5, g[6]).rect(152, 48, 9, 2, g[4]), ink);
  part(p, (l) => l.rect(137, 74, 12, 14, g[1]).oval(141, 78, 2, 2, g[8]).oval(146, 78, 1, 1, g[5]).rect(139, 83, 8, 2, g[4]), ink); p.line([[141, 78], [142, 77]], ink);

  // The paper comes down towards us with twelve caps on it.
  part(p, (l) => l.poly([[59, 54], [127, 54], [144, 118], [42, 118]], g[8]).poly([[59, 54], [127, 54], [128, 58], [58, 58]], g[6]).poly([[124, 54], [127, 54], [144, 118], [139, 118]], g[7]), ink);
  for (let k = 0; k < 9; k++) { const y = 59 + k * 6.6, d = (y - 54) * 0.265; p.rect(61 - d, y, 2, 2, g[3]).rect(123 + d, y, 2, 2, g[3]); }
  for (const [j, [y, n, x0, x1]] of [[60, 11, 67, 120], [76, 13, 64, 123], [96, 15, 61, 126]].entries()) for (let i = 0; i < 4; i++) {
    const x = Math.round(x0 + ((x1 - x0 - n) * i) / 3), odd = j === 1 && i === 2;
    keycap(p, x, y, n, odd ? [ink, ink, g[0], g[1], g[2], g[3]] : [g[2], g[2], g[4], g[5], g[6], g[7]], ink);
    if (odd) p.dots([[x + 4, y + 2], [x + 8, y + 2]], g[8]).line([[x + 4, y + 4], [x + 6, y + 5], [x + 8, y + 4]], g[8]).line([[x + 1, y - 1], [x + 1, y - 4], [x + 4, y - 1]], ink).line([[x + 11, y - 1], [x + 11, y - 4], [x + 8, y - 1]], ink);
    p.rect(x, y + Math.round(n * 0.8) + 3, n, 1, g[5]);
  }

  // The next roll of paper, with somebody asleep on it.
  part(p, (l) => l.rect(2, 74, 28, 32, bands([g[8], g[8], g[7], g[6], g[5]], (x) => (x - 2) / 28, { soft: 0 })).oval(16, 106, 14, 3, bands([g[8], g[8], g[7], g[6], g[5]], (x) => (x - 2) / 28, { soft: 0 })).oval(16, 74, 14, 4, g[7]).oval(16, 74, 4, 1, g[2]), ink);
  part(p, (l) => l.blob([[4, 73], [6, 65], [15, 62], [25, 65], [28, 72], [22, 76], [9, 76]], g[1]).oval(9, 69, 5, 4, g[1]).poly([[4, 67], [4, 61], [8, 65]], g[1]).poly([[9, 65], [13, 61], [13, 67]], g[1]).line([[27, 72], [29, 78], [27, 83]], g[1], 3), ink);
  p.line([[6, 69], [8, 70]], g[6]).line([[11, 70], [13, 69]], g[6]).curve([[17, 66], [22, 67], [24, 71]], g[3]).dot(9, 71, g[7]).dots([[27, 82], [27, 83], [26, 83]], g[7]);

  // The printer has stopped to read it.
  p.oval(210, 108, 46, 4, g[1]);
  pile(p, 174, 107, 34, 6); pile(p, 226, 107, 30, 8);
  part(p, (l) => l.line([[196, 86], [214, 78], [234, 80]], g[1], [9, 8, 6]).line([[194, 88], [212, 83], [236, 80]], g[2], [8, 7, 5]).poly([[232, 73], [237, 72], [238, 83], [232, 83]], ink), ink);
  part(p, (l) => l.blob([[184, 88], [183, 72], [187, 63], [195, 61], [201, 66], [202, 78], [200, 89]], g[6]).each((c, x) => (x < 187 ? g[7] : c)).poly([[194, 66], [202, 68], [203, 89], [193, 89]], g[3]).line([[190, 63], [196, 72]], g[3], 2), ink);
  part(p, (l) => l.oval(196, 54, 6, 7, g[7]).rect(192, 58, 6, 5, g[7]).blob([[188, 53], [189, 46], [196, 44], [202, 47], [203, 50], [207, 51], [206, 53], [198, 52], [193, 53]], g[2]).rect(189, 52, 3, 5, g[1]), ink);
  p.rect(199, 54, 1, 2, ink).dot(203, 56, g[7]).line([[199, 59], [201, 59]], ink);
  part(p, (l) => l.poly([[206, 56], [215, 58], [215, 75], [206, 72]], g[8]).poly([[215, 58], [221, 54], [221, 71], [215, 75]], g[7]), ink);
  p.poly([[208, 60], [213, 61], [213, 66], [208, 65]], g[4]).line([[208, 68], [213, 69]], g[5]);
  part(p, (l) => l.line([[190, 69], [196, 78], [206, 71]], g[7], [6, 5, 4]).rect(205, 67, 4, 5, g[8]), ink);
  part(p, (l) => l.rect(243, 74, 9, 9, g[5]).rect(243, 74, 3, 9, g[7]).rect(243, 72, 9, 2, g[2]).rect(244, 77, 7, 3, g[8]).line([[250, 72], [255, 63]], g[6], 2), ink);
  return p;
};
