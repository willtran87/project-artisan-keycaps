// Our own: the video shop on the corner, two minutes before it shuts.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A video shop at night with walls of tapes, and somebody in slippers running to bring one back.';

const ink = '#0d1226', navy = shades('#273657'), coral = shades('#f06d5a'), sand = shades('#d6c166'), pink = shades('#f05a86'), purple = shades('#8a69cc'), cream = '#f5ead2', glow = '#f3d79a', skin = '#e0a888', FIVE = [sand[4], '#e8935c', coral[4], pink[4], purple[4]];

export default (w, h) => {
  const p = new Pic(w, h, bands([ink, navy[1], navy[2], purple[2]], (x, y) => y / 74, { soft: 0.6 }));
  stars(p, 40, [navy[5], cream, navy[4]], 3, (x, y) => y < 34);
  // The rest of the street, mostly in bed.
  for (const [x, n, top, roof] of [[-6, 30, 38, 1], [24, 26, 46, 0], [50, 22, 34, 1], [218, 24, 40, 0], [240, 28, 28, 1]]) {
    p.rect(x, top, n, 60, navy[2]).rect(x, top, 1, 60, navy[1]); if (roof) p.poly([[x - 2, top], [x + n / 2, top - 11], [x + n + 2, top]], navy[1]).rect(x + n - 8, top - 12, 4, 9, navy[1]); else p.rect(x - 1, top - 2, n + 2, 3, navy[1]);
    for (let k = 0; k < 6; k++) { const u = x + 5 + (k % 2) * (n / 2 - 1), v = top + 6 + Math.floor(k / 2) * 13; p.rect(u, v, 6, 8, hash(k, x + 9, 2, 2) > 0.74 ? glow : navy[1]).rect(u, v + 4, 6, 1, navy[2]); }
  }
  // Pavement, wet, and the kerb.
  p.rect(0, 89, w, 26, bands([navy[3], navy[2], navy[1]], (x, y) => (y - 87) / 28, { soft: 0.5 })).rect(0, 89, w, 1, navy[5]).rect(0, 106, w, 2, navy[4]).rect(0, 108, w, 1, ink);

  // The shop: walls, then the window with its shelves.
  part(p, (l) => { l.rect(78, 26, 138, 63, purple[2]); for (let y = 28; y < 88; y += 4) l.rect(78, y, 138, 1, purple[1]); l.rect(74, 24, 146, 4, purple[4]).rect(74, 24, 146, 1, purple[6]); }, ink);
  const shelves = (l, x0, n) => {
    l.rect(x0, 46, n, 36, bands([glow, glow, '#d9a86e'], (x, y) => (y - 46) / 36, { soft: 0.6 }));
    for (let r = 0; r < 3; r++) { for (let x = x0 + 2, i = 0; x < x0 + n - 3; i++) { const k = 3 + Math.floor(hash(i, r, x0, 3) * 2), c = FIVE[(i + r * 2 + Math.floor(hash(i, r, 7, 3) * 2)) % 5], gap = hash(i, r, 9, x0) > 0.9; if (!gap) l.rect(x, 49 + r * 11, k - 1, 8, c).rect(x, 51 + r * 11, k - 1, 2, i % 4 ? cream : navy[3]).rect(x + k - 1, 49 + r * 11, 1, 8, navy[2]); x += k; } l.rect(x0, 57 + r * 11, n, 2, navy[3]); }
  };
  part(p, (l) => shelves(l, 84, 66), navy[1]); part(p, (l) => shelves(l, 184, 28), navy[1]);
  p.rect(83, 82, 68, 2, purple[5]).rect(183, 82, 30, 2, purple[5]).rect(116, 46, 2, 36, navy[1]);
  // The door, open, and the owner in it looking at a watch.
  part(p, (l) => l.rect(155, 46, 24, 43, bands([glow, '#d9a86e'], (x, y) => (y - 46) / 44, { soft: 0.6 })).rect(155, 46, 4, 43, coral[2]).rect(157, 66, 1, 4, sand[5]), ink);
  p.oval(170, 88, 8, 1, navy[1]);
  part(p, (l) => l.rect(165, 74, 4, 14, navy[3]).rect(170, 74, 4, 14, navy[2]).blob([[163, 60], [169, 58], [176, 60], [176, 76], [163, 76]], pink[4]).rect(172, 60, 4, 15, pink[2]).rect(164, 88, 5, 1, ink), ink);
  part(p, (l) => l.line([[164, 62], [160, 68], [167, 68]], pink[5], 3).oval(168, 68, 1, 1, skin), ink); p.rect(166, 67, 1, 2, cream);
  part(p, (l) => l.oval(169, 53, 4, 5, skin).poly([[165, 52], [165, 47], [174, 47], [174, 54], [171, 50]], navy[2]), ink); p.rect(166, 53, 3, 1, ink).rect(167, 56, 2, 1, coral[2]);

  // The awning, in five colours, and its lamps.
  part(p, (l) => { for (let i = 0; i < 28; i++) { const x = 77 + i * 5, c = i % 2 ? cream : FIVE[Math.floor(i / 2) % 5]; l.poly([[x + 1, 30], [x + 6, 30], [x + (i - 13.5) * 0.18 + 6, 43], [x + (i - 13.5) * 0.18 + 1, 43]], c).oval(x + (i - 13.5) * 0.18 + 3, 43, 2, 2, c); } }, ink);
  p.rect(79, 30, 138, 1, cream);

  // Above it the sign: a tape as big as a car, in neon.
  part(p, (l) => l.rect(108, 2, 78, 24, ink).rect(112, 26, 2, 2, navy[4]).rect(180, 26, 2, 2, navy[4]), navy[4]);
  p.line([[111, 4], [182, 4], [182, 23], [111, 23], [111, 4]], pink[5]).line([[124, 7], [169, 7], [169, 17], [124, 17], [124, 7]], sand[5]);
  for (const x of [134, 159]) { p.ring(x, 12, 4, 4, coral[5]).rect(x, 11, 1, 3, coral[5]).rect(x - 1, 12, 3, 1, coral[5]); } p.rect(141, 10, 11, 1, purple[5]).rect(141, 12, 11, 1, purple[5]).rect(141, 14, 11, 1, purple[5]);
  for (const [i, c] of FIVE.entries()) p.rect(124 + i * 9, 20, 8, 1, c); for (const x of [115, 175]) p.rect(x, 9, 4, 1, purple[5]).rect(x, 18, 4, 1, purple[5]);

  // A street lamp, and the light it stands in.
  p.oval(228, 97, 26, 5, mix(navy[4], sand[3], 0.35)).oval(228, 96, 17, 3, mix(navy[5], sand[4], 0.4));
  part(p, (l) => l.rect(227, 30, 3, 66, navy[4]).rect(227, 30, 1, 66, navy[6]).rect(225, 90, 7, 7, navy[3]).poly([[222, 20], [234, 20], [232, 30], [224, 30]], glow).rect(221, 18, 14, 2, navy[4]).rect(226, 15, 4, 3, navy[4]).rect(227, 20, 1, 10, navy[4]), ink);
  // A bicycle leaning on it.
  for (const x of [237, 255]) p.ring(x, 90, 6, 6, ink, 0, 2).ring(x, 90, 6, 6, cream).oval(x, 90, 1, 1, cream);
  p.line([[237, 90], [241, 80], [251, 80], [255, 90]], coral[4], 2).line([[241, 80], [246, 90], [251, 80]], coral[4], 2).line([[246, 90], [237, 90]], coral[4], 2).line([[240, 81], [239, 76]], ink, 2).rect(237, 75, 6, 2, ink).line([[251, 80], [252, 74], [256, 75]], ink, 2);

  // The return box, and the cat that minds it.
  p.oval(66, 97, 10, 2, ink);
  part(p, (l) => l.rect(58, 70, 17, 27, coral[4]).rect(72, 70, 3, 27, coral[2]).rect(58, 70, 17, 2, coral[6]).rect(61, 76, 10, 3, ink).rect(61, 83, 10, 6, cream).rect(63, 85, 6, 1, navy[3]).rect(63, 87, 4, 1, navy[3]), ink);
  part(p, (l) => l.blob([[62, 69], [62, 61], [66, 57], [71, 60], [73, 69]], cream).poly([[61, 54], [61, 47], [65, 51], [69, 51], [73, 47], [73, 55], [70, 59], [64, 59]], cream).rect(69, 60, 4, 9, '#d9a86e').poly([[69, 51], [73, 47], [73, 54], [70, 55]], '#d9a86e'), ink);
  part(p, (l) => l.curve([[72, 67], [77, 70], [76, 77], [79, 80]], '#d9a86e', 2), ink); p.rect(64, 54, 1, 2, ink).rect(69, 54, 1, 2, ink).rect(66, 56, 2, 1, pink[4]);

  // The runner: dressing gown, slippers, tape held out in front.
  const r = new Pic(w, h);
  r.oval(28, 104, 20, 2, ink);
  part(r, (l) => l.line([[24, 78], [14, 86], [4, 83]], purple[2], 6).line([[4, 83], [1, 80]], skin, 3), ink); part(r, (l) => l.poly([[-1, 76], [3, 76], [3, 84], [-1, 86]], pink[4]), ink);
  part(r, (l) => l.line([[23, 56], [14, 63], [10, 72]], sand[2], 5).oval(9, 74, 2, 2, skin), ink);
  part(r, (l) => l.blob([[21, 53], [30, 52], [35, 58], [32, 70], [36, 82], [24, 86], [12, 90], [9, 84], [18, 74]], sand[4]).each((c, x, y) => (x < 20 + (70 - y) * 0.1 ? sand[2] : c)).line([[31, 53], [28, 66], [33, 82]], cream, 2).rect(19, 68, 15, 3, coral[4]).line([[20, 70], [11, 75]], coral[4], 2), ink);
  part(r, (l) => l.line([[27, 79], [38, 86], [37, 97]], purple[4], 6).line([[36, 88], [36, 97]], purple[5], 1), ink); part(r, (l) => l.poly([[33, 97], [40, 97], [46, 101], [46, 103], [33, 103]], pink[4]).oval(42, 98, 2, 2, cream), ink);
  part(r, (l) => l.oval(31, 44, 6, 7, skin).poly([[24, 46], [23, 37], [30, 33], [38, 36], [37, 40], [30, 40], [28, 46]], coral[1]).poly([[24, 38], [17, 35], [22, 42]], coral[1]), ink); r.rect(34, 43, 1, 2, ink).rect(33, 48, 3, 2, ink).rect(28, 45, 2, 2, coral[4]);
  part(r, (l) => l.line([[29, 57], [38, 63], [46, 60]], sand[5], 5).oval(47, 60, 2, 2, skin), ink);
  part(r, (l) => l.rect(47, 52, 14, 10, navy[1]).rect(49, 54, 10, 4, cream).rect(47, 59, 14, 1, pink[4]).rect(47, 60, 14, 1, sand[4]), ink);
  for (const [x, y, n] of [[-1, 62, 6], [2, 68, 5], [6, 50, 8]]) r.rect(x, y, n, 1, navy[6]);
  p.put(r, -5);

  // The colours again, upside down in the wet road.
  const dim = FIVE.map((c) => mix(c, navy[2], 0.45));
  for (let i = 0; i < 26; i++) { const x = 84 + i * 5; if (x > 152 && x < 180) continue; p.rect(x, 91, 4, 1, FIVE[i % 5]).rect(x, 94, 3, 1, FIVE[i % 5]).rect(x + (i % 2), 97, 3, 1, dim[i % 5]).rect(x + 1, 101, 2, 1, dim[i % 5]).rect(x, 111, 3, 1, dim[i % 5]); }
  for (const [y, n] of [[91, 20], [93, 18], [95, 16], [98, 12], [101, 8], [111, 12]]) p.rect(168 - n / 2, y, n, 1, y < 97 ? glow : '#d9a86e');
  return p;
};
