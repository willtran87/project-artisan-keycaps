// Our own: a raccoon on its break, in black and white. The bins can wait, and so must the others.
import { Pic, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A raccoon having its coffee in a cardboard box under a street lamp, with other eyes waiting in the dark.';

const black = '#050505', white = '#f2f2f2', g1 = '#161616', g2 = '#262626', g3 = '#404040', g4 = '#6a6a6a', g5 = '#9a9a9a', g6 = '#c6c6c6';
const { hypot, abs, sin } = Math;
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

export default (w, h) => {
  const p = new Pic(w, h, black), LX = 152, LY = 17;
  /** How well the lamp lights a dot: 0 dark, 1 edge, 2 lit. */
  const lit = (x, y) => { const half = 7 + (y - LY) * 0.78, d = abs(x - LX); return y < LY ? 0 : d < half - 3 ? 2 : d < half + 2 ? 1 : 0; };

  // Bricks, that show only near the light.
  for (let j = 0; j < 14; j++) for (let i = -1; i < 23; i++) {
    const x = i * 12 + (j % 2) * 6, y = j * 7 - 4, far = hypot(x + 5 - LX, (y - 44) * 1.2), k = hash(i, j, 3, 1);
    for (let b = 0; b < 6; b++) for (let a = 0; a < 11; a++) { const u = x + a, v = y + b, t = lit(u, v), top = b === 0 || a === 0; if (v > 89) continue; if (t === 2 || (t === 1 && (u + v) % 2)) p.dot(u, v, top ? g4 : k > 0.8 ? g2 : g3); else if (far < 130 && k > 0.12) p.dot(u, v, top ? g2 : g1); }
  }
  // The street, and the pool of light on it.
  p.rect(0, 90, w, 30, g1).rect(0, 90, w, 1, g3);
  p.oval(LX, 104, 88, 12, (x, y) => (y > 90 && (x + y) % 2 ? g3 : null)).oval(LX, 104, 80, 10, (x, y) => (y > 90 ? g3 : null)).oval(LX, 104, 62, 7, (x, y) => (y > 90 ? g4 : null));
  for (const [x, y, n] of [[84, 100, 14], [196, 98, 18], [120, 111, 22], [170, 112, 12], [14, 104, 16], [34, 111, 10], [236, 108, 14]]) p.rect(x, y, n, 1, abs(x - LX) < 80 ? g2 : g2);

  // A shut window up on the left, with a flower pot, and a pipe down the wall.
  part(p, (l) => { l.rect(20, 6, 34, 34, g2).rect(23, 9, 13, 28, black).rect(39, 9, 12, 28, black).rect(17, 40, 40, 4, g3).rect(17, 40, 40, 1, g4); l.line([[25, 20], [32, 11]], g2).line([[42, 24], [49, 14]], g2).rect(40, 32, 9, 8, g4).rect(40, 32, 9, 2, g5).line(smooth([[44, 32], [43, 26], [40, 23]]), g4).line(smooth([[45, 32], [47, 27], [49, 25]]), g4).oval(40, 22, 2, 2, g5); }, black);
  part(p, (l) => { l.rect(226, 0, 6, 88, g2).rect(226, 0, 2, 88, g3); for (const y of [18, 52, 80]) l.rect(224, y, 10, 3, g3); }, black);

  // The lamp on its post.
  part(p, (l) => l.line(smooth([[204, 92], [204, 40], [202, 16], [190, 5], [156, 5]]), g5, 4).line([[203, 90], [203, 40]], white).rect(199, 84, 11, 8, g4).rect(199, 84, 11, 1, white), black);
  part(p, (l) => l.rect(148, 3, 9, 4, g4).poly([[146, 6], [159, 6], [170, 16], [135, 16]], g5).poly([[146, 6], [150, 6], [144, 16], [135, 16]], white).rect(135, 15, 36, 2, g6).poly([[142, 17], [163, 17], [159, 20], [146, 20]], white), black);
  // Moths.
  for (const [x, y] of [[132, 26], [174, 30], [160, 36]]) p.dots([[x - 2, y - 1], [x - 1, y], [x, y], [x + 1, y], [x + 2, y - 1]], white);

  // Two bins. One has company.
  const bin = (x, y, a, b, lid) => {
    part(p, (l) => { l.poly([[x - a, y - b], [x + a, y - b], [x + a - 3, y], [x - a + 3, y]], g3); on(l, (t) => { for (let i = -a + 4; i < a; i += 6) t.line([[x + i, y - b + 5], [x + i * 0.88, y - 3]], g2, 2); t.rect(x + a - 7, y - b, 4, b, g5).rect(x - a, y - b, a * 2, 3, g5); }); }, black);
    if (lid) part(p, (l) => l.blob([[x - a - 3, y - b - 1], [x - a + 3, y - b - 7], [x, y - b - 9], [x + a - 3, y - b - 7], [x + a + 3, y - b - 1]], g3).rect(x - a - 3, y - b - 3, a * 2 + 7, 3, g5).rect(x - 4, y - b - 12, 9, 3, g5), black);
  };
  bin(66, 98, 18, 40, true);
  part(p, (l) => { l.oval(17, 58, 5, 5, g2).oval(39, 58, 5, 5, g2).blob([[10, 74], [13, 63], [20, 58], [36, 58], [43, 63], [46, 74]], g2); on(l, (t) => { for (const s of [-1, 1]) t.blob([[28 + s * 3, 63], [28 + s * 9, 59], [28 + s * 17, 65], [28 + s * 8, 63]], g4).blob([[28 + s * 2, 66], [28 + s * 7, 62], [28 + s * 13, 64], [28 + s * 17, 71], [28 + s * 6, 71]], black); }); }, black); // Somebody looking out.
  for (const x of [21, 35]) p.oval(x, 66, 3, 3, white).rect(x, 65, 2, 3, black);
  bin(28, 106, 21, 36, false);
  for (const x of [15, 41]) part(p, (l) => l.oval(x, 71, 4, 3, g4), black);
  // More eyes, further off.
  for (const [x, y, n] of [[244, 60, 6], [246, 76, 5], [92, 82, 5]]) p.rect(x, y, 2, 2, white).rect(x + n, y, 2, 2, white);

  // The box, flaps out, and its tail over the side.
  p.oval(150, 107, 44, 3, g1);
  part(p, (l) => { l.poly([[116, 72], [186, 72], [182, 80], [120, 80]], g3); }, black);
  part(p, (l) => { l.line(smooth([[176, 74], [188, 66], [198, 72], [200, 86], [194, 96]]), g5, [9, 11, 12, 11, 5]); const pts = smooth([[176, 74], [188, 66], [198, 72], [200, 86], [194, 96]], false, 10); l.each((c, x, y) => { let best = 0, d = 1e9; pts.forEach(([a, b], i) => { const e = hypot(a - x, b - y); if (e < d) { d = e; best = i; } }); return best > 34 || (best % 11 > 6) ? g2 : x > 198 ? g4 : c; }); }, black);

  // The raccoon. Body, head, then the mask that gives it away.
  part(p, (l) => { l.blob([[126, 82], [126, 66], [134, 56], [166, 56], [174, 66], [174, 82]], g5); on(l, (t) => t.blob([[164, 54], [178, 60], [178, 86], [164, 86], [168, 70]], g4).blob([[138, 84], [140, 62], [150, 58], [160, 62], [162, 84]], g6)); }, black);
  part(p, (l) => {
    for (const [x, c] of [[129, g5], [171, g4]]) l.oval(x, 27, 6, 6, c).oval(x, 28, 3, 3, black).ring(x, 27, 6, 6, x < 150 ? white : g6);
    l.blob([[118, 46], [122, 35], [132, 28], [150, 25], [168, 28], [178, 35], [182, 46], [174, 55], [162, 62], [150, 65], [138, 62], [126, 55]], g5);
    on(l, (t) => {
      t.blob([[172, 28], [188, 40], [184, 58], [160, 70], [168, 56], [174, 46]], g4);
      t.poly([[147, 22], [153, 22], [152, 42], [148, 42]], g2);
      for (const s of [-1, 1]) t.blob([[150 + s * 5, 42], [150 + s * 10, 35], [150 + s * 22, 35], [150 + s * 31, 42], [150 + s * 28, 48], [150 + s * 14, 41]], white).blob([[150 + s * 4, 46], [150 + s * 11, 40], [150 + s * 22, 42], [150 + s * 32, 52], [150 + s * 24, 60], [150 + s * 12, 55], [150 + s * 5, 52]], black).poly([[150 + s * 34, 50], [150 + s * 27, 56], [150 + s * 20, 64], [150 + s * 34, 60]], white);
      t.blob([[139, 60], [143, 52], [148, 46], [152, 46], [157, 52], [161, 60], [150, 68]], white).blob([[152, 66], [158, 56], [164, 60], [156, 70]], g6);
    });
  }, black);
  // Eyes shut over the cup.
  for (const x of [135, 165]) p.curve([[x - 4, 48], [x, 51], [x + 4, 48]], white);
  part(p, (l) => l.oval(150, 53, 4, 2.6, black), black); p.rect(147, 52, 3, 1, g5).rect(150, 56, 1, 3, black).curve([[145, 60], [148, 61], [150, 59], [153, 61], [156, 60]], black);

  // The box front.
  part(p, (l) => { l.poly([[116, 79], [186, 79], [182, 106], [120, 106]], g6).poly([[116, 79], [104, 88], [106, 91], [119, 84]], white).poly([[186, 79], [197, 89], [195, 92], [183, 84]], g5); on(l, (t) => t.poly([[172, 79], [186, 79], [182, 106], [170, 106]], g5).rect(116, 79, 72, 2, white).rect(145, 81, 10, 7, white).rect(145, 87, 10, 1, g5)); }, black);
  // Marks on it: this way up, and a tree.
  for (const x of [126, 133]) p.rect(x, 95, 2, 7, g3).poly([[x - 2, 95], [x + 1, 91], [x + 4, 95]], g3); p.rect(124, 103, 13, 1, g3);
  p.poly([[164, 90], [169, 97], [159, 97]], g3).poly([[164, 94], [170, 101], [158, 101]], g3).rect(163, 101, 2, 2, g3);

  // The cup in both paws.
  part(p, (l) => l.poly([[142, 66], [158, 66], [156, 84], [144, 84]], white).poly([[153, 66], [158, 66], [156, 84], [152, 84]], g6).rect(143, 72, 14, 6, g4).rect(140, 64, 20, 3, g3).rect(140, 64, 20, 1, g5), black);
  for (const s of [-1, 1]) part(p, (l) => l.line(smooth([[150 + s * 20, 72], [150 + s * 15, 79], [150 + s * 9, 76]]), s < 0 ? g5 : g4, [9, 8, 6]).line([[150 + s * 9, 74], [150 + s * 6, 74]], black, 4).line([[150 + s * 9, 77], [150 + s * 6, 77]], black, 4), black);

  // A young tree in an old cup, on the kerb.
  part(p, (l) => l.poly([[218, 92], [236, 92], [233, 109], [221, 109]], g6).poly([[230, 92], [236, 92], [233, 109], [228, 109]], g4).rect(216, 90, 22, 3, white).rect(219, 97, 16, 4, g3), black);
  part(p, (l) => l.line(smooth([[227, 90], [227, 80], [228, 70]]), g5, 2).blob([[227, 82], [218, 80], [214, 73], [222, 73]], g6).blob([[228, 78], [236, 77], [241, 70], [233, 69]], white).blob([[228, 71], [223, 64], [228, 57], [232, 64]], white).line([[218, 76], [226, 81]], g4).line([[238, 72], [229, 77]], g4), black);
  return p;
};
