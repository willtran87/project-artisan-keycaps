// Our own: the canvas hangs in a gallery. It is not meant to be the centrepiece, and it hangs a little off.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A big grey canvas hanging a little crooked in a gallery, and a visitor in yellow who has noticed.';

const G = ['#1b1b1d', '#33353b', '#525761', '#70767f', '#868d98', '#9aa1ab', '#b0b6be', '#c7ccd1', '#dde0e3', '#eef0f0'], Y = shades('#f0b92b'), ink = G[0], wood = shades('#8d6a52'), skin = '#dfa988', brown = '#8f5e45';

export default (w, h) => {
  const p = new Pic(w, h, G[8]), F = 53;
  // The wall, brighter under the lamps, and the floor of long boards.
  p.rect(0, 0, w, F, bands([G[7], G[8], G[8], G[7]], (x, y) => y / F, { soft: 0.5 }));
  p.rect(0, F - 4, w, 4, G[6]).rect(0, F - 4, w, 1, G[9]).rect(0, F, w, h, bands([wood[5], wood[4], wood[4]], (x, y) => (y - F) / 20, { soft: 0.4 })).rect(0, F, w, 1, wood[1]);
  for (const [y, s] of [[56, 0], [60, 14], [65, 5]]) { p.rect(0, y, w, 1, wood[3]); for (let x = s; x < w; x += 34) p.rect(x, y, 1, y === 65 ? 7 : 4, wood[3]); }

  // The canvas: a frame turned by a hair, the light across it, and a few threads of the weave.
  const turn = 0.055, cx = 76, cy = 26, at = (a, b) => [cx + a * Math.cos(turn) - b * Math.sin(turn), cy + a * Math.sin(turn) + b * Math.cos(turn)], sheet = (a, b) => [at(-a, -b), at(a, -b), at(a, b), at(-a, b)];
  p.poly(sheet(40, 21).map(([x, y]) => [x + 2, y + 3]), G[6]);
  p.line([at(-20, -20), [cx - 1, 0]], G[3]).line([at(20, -20), [cx - 1, 0]], G[3]);
  part(p, (l) => l.poly(sheet(40, 20), Y[4]).poly([at(-40, 17), at(40, 17), at(40, 20), at(-40, 20)], Y[2]).poly([at(37, -20), at(40, -20), at(40, 20), at(37, 20)], Y[3]), ink);
  p.poly(sheet(37, 17), G[1]).poly(sheet(36, 16), (x, y) => { const t = (x - 40) * 0.9 + (y - 8) * 1.5; return t < 26 ? G[6] : t < 74 ? G[5] : G[4]; });
  for (let i = 0; i < 40; i++) { const a = -33 + hash(i, 1, 1, 9) * 62, b = Math.round(-14 + hash(i, 2, 1, 9) * 28), n = 2 + (i % 3) * 2; i % 2 ? p.line([at(a, b), at(a + n, b)], i % 4 === 1 ? G[6] : G[3]) : p.line([at(a, b), at(a, b + n * 0.7)], i % 4 ? G[6] : G[3]); }
  // The card beside it. The card is straight.
  part(p, (l) => l.rect(121, 24, 8, 6, G[9]).rect(122, 25, 5, 1, G[4]).rect(122, 27, 6, 1, G[6]), G[4]);

  // Lamps on a rail.
  p.rect(0, 0, w, 1, G[2]); for (const x of [46, 104, 150]) part(p, (l) => l.rect(x, 1, 1, 2, G[2]).poly([[x - 2, 3], [x + 3, 3], [x + 4, 6], [x - 3, 6]], G[2]).rect(x - 2, 6, 6, 1, Y[6]), ink);

  // A small landscape at the left edge, which gets no visitors at all.
  part(p, (l) => l.rect(4, 12, 25, 19, wood[2]).rect(4, 12, 25, 1, wood[5]).rect(6, 14, 21, 15, '#cfdbe0').oval(21, 18, 2, 2, Y[5]).poly([[6, 24], [12, 18], [18, 24]], '#7f9aa6').poly([[6, 26], [16, 22], [27, 25], [27, 29], [6, 29]], '#6d8f7d').rect(6, 27, 21, 2, '#52715f'), ink);

  // The visitor, from behind, with their head at the same angle as the picture.
  p.oval(105, 68, 13, 2, wood[2]);
  part(p, (l) => l.rect(99, 56, 5, 11, G[1]).rect(106, 56, 5, 11, G[1]).rect(97, 66, 7, 3, G[0]).rect(106, 66, 7, 3, G[0]).blob([[95, 38], [100, 31], [110, 31], [115, 38], [117, 58], [93, 58]], Y[4]).poly([[110, 32], [115, 38], [117, 58], [111, 58]], Y[2]).poly([[96, 38], [99, 33], [97, 56], [94, 57]], Y[5]).rect(105, 45, 1, 13, Y[2]), ink);
  part(p, (l) => l.line([[97, 38], [93, 46], [100, 50]], Y[5], 4).line([[113, 38], [118, 47], [110, 51]], Y[2], 4).oval(102, 50, 2, 1.6, skin).oval(107, 51, 2, 1.6, skin), ink);
  part(p, (l) => l.oval(108, 24, 5, 6, skin, 0.42).blob([[102, 25], [103, 18], [109, 15], [115, 19], [114, 26], [109, 30], [104, 29]], wood[1]).line([[105, 19], [109, 17]], wood[3]).oval(102, 27, 1, 1.4, skin), ink);
  part(p, (l) => l.rect(120, 57, 8, 10, G[3]).rect(120, 57, 8, 1, G[5]).ring(123.5, 56, 2, 3, G[1]), ink);

  // The attendant, on a chair, asleep since about eleven.
  p.oval(151, 68, 14, 2, wood[2]);
  part(p, (l) => l.rect(156, 36, 3, 31, wood[2]).rect(142, 53, 16, 3, wood[3]).rect(143, 56, 2, 11, wood[2]), ink);
  part(p, (l) => { l.line([[153, 53], [142, 53], [139, 64]], G[1], 5).line([[139, 66], [135, 67]], ink, 2).blob([[145, 38], [150, 35], [157, 38], [157, 55], [146, 55]], G[2]).poly([[153, 36], [157, 38], [157, 55], [153, 55]], G[1]).poly([[146, 38], [149, 36], [147, 42]], G[9]).rect(147, 41, 1, 7, Y[4]).line([[153, 41], [150, 49], [144, 49]], G[3], 3).oval(143, 49, 1.4, 1.4, brown); l.oval(146, 31, 5, 5, brown).rect(141, 25, 11, 3, G[1]).rect(139, 28, 8, 1, ink).rect(144, 26, 3, 1, Y[4]).rect(150, 29, 2, 4, G[6]); }, ink);
  p.line([[142, 32], [144, 32]], ink).rect(142, 35, 2, 1, G[7]).line([[135, 24], [138, 24]], G[3]).line([[138, 24], [135, 27]], G[3]).line([[135, 27], [138, 27]], G[3]).rect(131, 17, 3, 1, G[4]).dot(132, 18, G[4]).rect(131, 19, 3, 1, G[4]);
  // A rope that keeps people away from it, just in case.
  for (const x of [12, 40, 70]) part(p, (l) => l.rect(x, 53, 2, 13, Y[4]).rect(x + 1, 53, 1, 13, Y[2]).rect(x - 2, 66, 6, 2, Y[3]).rect(x - 1, 51, 4, 2, Y[5]), ink);
  for (const [a, b] of [[14, 40], [42, 70]]) p.curve([[a, 55], [(a + b) / 2, 61], [b - 1, 55]], '#8c3b3f', 2);
  return p;
};
