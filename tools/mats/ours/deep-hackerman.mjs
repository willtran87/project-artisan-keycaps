// Our own: a tidy little desk, and everything that is underneath it.
import { Pic, bands, hash } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A house cut open: a tidy desk upstairs, and a hacker with a wall of screens deep below it.';

// From black to the green of an old screen, with one lamp in amber.
const g = ['#070909', '#0b0e0d', '#141c12', '#202e19', '#30462a', '#48683a', '#6d9a4c', '#a2d468', '#e0f7a8'], ink = g[0], amber = '#e2a544', rust = '#8a5a2c';

export default (w, h) => {
  const p = new Pic(w, h, bands([g[1], g[1], g[2], g[3]], (x, y) => y / 46, { soft: 0.6 }));
  // The night outside, with a moon.
  stars(p, 60, [g[5], g[7], g[4]], 5, (x, y) => y < 34);
  p.oval(226, 13, 7, 7, g[7]).oval(223, 11, 6, 6, g[8]).oval(229, 14, 1, 1, g[6]).oval(222, 14, 1, 1, g[7]);

  // The ground: layers of earth with stones and an old bone or two in them.
  p.rect(0, 44, w, h, (x, y) => { const k = Math.floor((y - 44 + 3 * Math.sin(x / 19) + 2 * Math.sin(x / 7)) / 12); return k % 2 ? g[1] : g[2]; });
  p.rect(0, 44, w, 1, g[6]).rect(0, 45, w, 1, g[4]).rect(0, 46, w, 1, g[3]);
  for (let i = 0; i < 44; i++) { const x = hash(i, 1, 2, 3) * w, y = 51 + hash(i, 2, 2, 3) * 62, r = 1 + hash(i, 3, 2, 3) * 2; p.oval(x, y, r + 1, r, g[3]).line([[x - r, y - r], [x + r, y - r]], g[4]); }

  // The house, cut open on this side.
  part(p, (l) => l.poly([[4, 20], [62, -8], [122, 20]], (x, y) => (y % 4 === 0 ? g[1] : g[4])).rect(12, 20, 102, 25, g[4]), ink);
  p.rect(16, 18, 94, 26, g[3]).rect(16, 18, 94, 1, g[1]).rect(16, 41, 94, 3, g[5]).rect(16, 41, 94, 1, g[6]);
  for (let x = 21; x < 110; x += 8) p.rect(x, 19, 1, 22, g[2]);
  // A window, a picture, a bed that is made.
  part(p, (l) => l.rect(84, 22, 17, 13, g[6]).rect(86, 24, 13, 9, g[1]).rect(92, 24, 1, 9, g[6]).rect(86, 28, 13, 1, g[6]), ink);
  p.dot(88, 26, g[8]).dot(96, 31, g[8]);
  part(p, (l) => l.rect(77, 37, 30, 4, g[5]).rect(77, 37, 30, 1, g[7]).rect(105, 33, 2, 8, g[4]).rect(98, 35, 7, 2, g[8]).rect(76, 35, 1, 6, g[4]), ink);
  // The desk itself: a lamp, a plant, a closed laptop. Nothing else.
  p.poly([[36, 24], [44, 24], [54, 33], [30, 33]], g[4]);
  part(p, (l) => l.rect(26, 34, 40, 2, g[6]).rect(26, 34, 40, 1, g[7]).rect(28, 36, 2, 5, g[5]).rect(62, 36, 2, 5, g[5]).rect(50, 36, 12, 4, g[4]).rect(55, 38, 2, 1, g[7]), ink);
  p.rect(41, 32, 13, 2, ink).rect(42, 32, 11, 1, g[8]);
  p.line([[31, 33], [29, 26], [35, 21]], ink).rect(28, 33, 7, 1, ink);
  part(p, (l) => l.poly([[34, 24], [37, 19], [40, 19], [46, 24]], amber).line([[37, 19], [35, 22]], g[8]), ink);
  p.rect(58, 30, 4, 4, rust).line([[60, 30], [57, 25]], g[7]).line([[60, 30], [60, 23]], g[7]).line([[60, 30], [63, 26]], g[7]);

  // The rooms below, and the shaft that goes down to them.
  const room = (x, y, a, b) => part(p, (l) => l.rect(x, y, a, b, g[3]).rect(x, y, a, 3, g[2]).rect(x, y + b - 3, a, 3, g[4]).rect(x, y + b - 3, a, 1, g[5]), ink);
  room(8, 58, 102, 50); room(142, 52, 112, 56);
  for (const [a, b, y] of [[8, 110, 61], [142, 254, 55]]) for (let j = y + 8; j < 104; j += 9) p.rect(a, j, b - a, 1, g[2]);
  p.rect(116, 42, 22, 66, ink).rect(118, 42, 18, 64, g[2]).rect(104, 86, 40, 19, g[2]).rect(104, 85, 14, 1, ink).rect(136, 85, 8, 1, ink).rect(104, 105, 40, 3, g[4]).rect(104, 105, 40, 1, g[5]);
  p.rect(70, 41, 68, 4, g[4]).rect(116, 36, 22, 9, null);
  // The hatch in the lawn, open, and the ladder.
  part(p, (l) => l.rect(115, 42, 25, 3, g[5]).rect(118, 42, 18, 3, g[0]).poly([[138, 42], [146, 24], [149, 25], [141, 43]], g[5]), ink);
  p.rect(121, 38, 1, 67, g[7]).rect(131, 38, 1, 67, g[7]).rect(122, 38, 1, 67, g[4]).rect(132, 38, 1, 67, g[4]);
  for (let y = 41; y < 104; y += 5) p.rect(122, y, 9, 1, g[6]).rect(122, y + 1, 9, 1, g[1]);

  // Racks full of small lights, warm enough to dry socks on.
  for (let i = 0; i < 4; i++) {
    const x = 12 + i * 21;
    part(p, (l) => l.rect(x, 69, 17, 36, g[1]).rect(x, 69, 17, 1, g[5]).rect(x, 69, 1, 36, g[4]).rect(x + 15, 70, 2, 35, g[0]), ink);
    for (let j = 0; j < 7; j++) {
      const y = 72 + j * 5; p.rect(x + 2, y, 12, 3, g[2]).rect(x + 2, y, 12, 1, g[4]);
      for (let k = 0; k < 4; k++) { const v = hash(i, j, k, 8); p.dot(x + 3 + k * 2, y + 1, v > 0.72 ? g[8] : v > 0.3 ? g[7] : g[5]); }
      p.dot(x + 12, y + 1, (i * 3 + j) % 11 === 4 ? amber : g[6]);
    }
    for (const k of [4, 9]) p.curve([[x + k, 69], [x + k + 1, 65], [x + k + 6, 62], [x + 26, 61]], g[k > 5 ? 6 : 5]);
  }
  p.rect(8, 60, 110, 1, g[6]).rect(8, 61, 110, 1, g[4]).rect(110, 60, 34, 1, g[6]).rect(118, 55, 18, 1, g[4]);
  p.curve([[94, 75], [101, 78], [110, 75]], g[7]);
  for (const [x, c] of [[97, amber], [103, g[8]]]) part(p, (l) => l.rect(x, 77, 3, 6, c).rect(x - 2, 81, 4, 2, c).rect(x, 77, 3, 1, g[5]), ink);

  // The wall of screens.
  const screens = [[148, 60, 24, 17], [173, 55, 38, 26], [212, 60, 24, 17], [148, 80, 20, 14], [216, 80, 20, 14]];
  p.poly([[160, 58], [226, 58], [246, 104], [146, 104]], (x, y) => ((x + y) % 2 ? g[4] : null));
  for (const [x, y, a, b] of screens) part(p, (l) => l.rect(x, y, a, b, g[1]).rect(x, y, a, 1, g[5]).rect(x + 2, y + 2, a - 4, b - 4, g[4]).rect(x + 2, y + 2, a - 4, 1, g[5]), ink);
  // Left: lines of something. Middle: a door with a keyhole. Right: a wave. Below: bars, and a map.
  for (const [j, n] of [12, 7, 15, 10, 13, 5].entries()) p.rect(151 + (j % 3) * 2, 63 + j * 2, n - (j % 3), 1, j === 2 ? g[8] : g[7]);
  p.rect(175, 57, 34, 22, g[6]).rect(175, 57, 34, 1, g[7]);
  part(p, (l) => l.rect(185, 65, 15, 10, g[8]).ring(192, 65, 4, 5, g[8], 0, 2), g[3]); p.oval(192, 69, 1.4, 1.4, g[2]).rect(192, 70, 1, 3, g[2]);
  p.line(Array.from({ length: 20 }, (_, i) => [214 + i, 68 + Math.round(4 * Math.sin(i / 2.1) * Math.sin(i / 6.2))]), g[8]);
  for (const [i, n] of [4, 7, 5, 9, 6].entries()) p.rect(151 + i * 3, 92 - n, 2, n, i === 3 ? g[8] : g[7]);
  p.poly([[219, 84], [225, 83], [224, 88], [221, 90]], g[7]).poly([[228, 83], [233, 85], [231, 91], [227, 88]], g[7]).dot(230, 86, amber);

  // The desk, and what does not lie on the one upstairs: mugs, a pizza box, a duck to talk to.
  part(p, (l) => l.rect(144, 95, 106, 3, g[6]).rect(144, 95, 106, 1, g[7]).rect(147, 98, 3, 8, g[5]).rect(243, 98, 3, 8, g[5]), ink);
  for (const [x, y] of [[238, 90], [239, 85], [244, 90], [238, 80]]) part(p, (l) => l.rect(x, y, 5, 5, g[7]).rect(x + 3, y, 2, 5, g[5]).rect(x, y, 5, 1, g[8]), ink);
  part(p, (l) => l.rect(172, 92, 14, 3, rust).rect(172, 92, 14, 1, amber), ink);
  part(p, (l) => l.oval(225, 57, 3, 2, amber).oval(223, 54, 2, 2, amber).rect(219, 54, 2, 1, '#c9682f').dot(229, 55, amber), ink); p.dot(222, 53, ink);
  // The hacker, from behind, in front of all that light.
  part(p, (l) => {
    l.blob([[175, 107], [177, 97], [185, 92], [199, 92], [207, 97], [209, 107]], g[2]);
    l.blob([[184, 93], [182, 86], [185, 80], [192, 77], [199, 80], [202, 86], [200, 93], [192, 96]], g[3]);
    l.rim(() => g[7], () => g[1]);
  }, ink);
  p.curve([[185, 93], [192, 97], [199, 93]], ink).line([[192, 79], [192, 88]], g[1]);
  part(p, (l) => l.rect(182, 100, 21, 7, g[1]).rect(182, 100, 21, 1, g[5]).rect(191, 107, 3, 2, g[4]), ink);

  // Old shells in the earth that the diggers went straight past.
  for (const [x, y] of [[126, 111], [246, 111], [62, 52], [4, 74]]) p.oval(x, y, 2.4, 2.4, g[4]).ring(x, y, 2, 2, g[6]).dot(x, y, g[6]);
  // An apple tree on the lawn, a fence, and an aerial on the roof.
  p.rect(90, 0, 1, 7, g[6]).line([[85, 1], [95, 1]], g[6]).line([[87, 3], [93, 3]], g[6]);
  for (let x = 152; x < w; x += 9) p.rect(x, 36, 3, 8, g[4]).rect(x, 36, 1, 8, g[5]).dot(x + 1, 35, g[4]); p.rect(150, 38, 110, 1, g[4]);
  part(p, (l) => l.line([[182, 44], [183, 34], [181, 24]], g[4], [5, 4, 3]).oval(171, 22, 8, 7, g[4]).oval(193, 22, 9, 7, g[4]).oval(182, 13, 12, 9, g[4]).oval(182, 25, 9, 6, g[4]), ink);
  p.oval(178, 11, 8, 5, g[5]).oval(168, 20, 4, 3, g[5]).oval(190, 20, 5, 3, g[5]).line([[172, 28], [178, 30], [186, 29]], g[3]).line([[183, 18], [189, 16]], g[3]);
  for (const [x, y] of [[175, 17], [186, 13], [191, 22], [180, 24]]) p.rect(x, y, 2, 2, g[7]);
  return p;
};
