// Our own: a switch the size of a ferry, in dry dock for its yearly service.
import { Pic, bands, shades } from '../kit.mjs';
import { cloud, glints, part } from '../bits.mjs';

export const shows = 'A keyboard switch as big as a ship in dry dock, while a crane lifts its stem and a crew rolls the spring.';

const ink = '#16263f', b = ['#223a5e', '#31527f', '#446fa3', '#5b89bb', '#8ea9c9', '#b5c8de', '#d6e1ee', '#f0f4fa'], gold = shades('#d2a04c'), orange = ['#a94f22', '#e07b34', '#f6a860'], skin = '#e4b08c';

export default (w, h) => {
  const p = new Pic(w, h, bands([b[4], b[5], b[5], b[6], b[7]], (x, y) => y / 58, { soft: 0.6 }));
  cloud(p, 44, 26, 52, [b[7], b[6]], null, 2); cloud(p, 236, 20, 60, [b[7], b[6]], null, 5); cloud(p, 128, 48, 70, [b[7], b[6]], null, 7);
  // The harbour behind: hills, small cranes, a ship that waits its turn.
  p.blob([[-20, 62], [10, 50], [44, 53], [76, 58], [100, 62]], b[4]).blob([[170, 62], [200, 54], [232, 48], [280, 56], [280, 62]], b[4]);
  for (const x of [14, 30, 240]) p.rect(x, 38, 2, 22, b[3]).line([[x - 8, 40], [x + 14, 34]], b[3]).line([[x + 12, 35], [x + 12, 44]], b[3]).rect(x - 9, 39, 4, 3, b[3]);
  p.rect(0, 60, w, 24, bands([b[3], b[3], b[2]], (x, y) => (y - 60) / 24, { soft: 0.6 })).rect(0, 60, w, 1, b[5]); glints(p, 62, 80, [b[4], b[5], b[7]], 3, { n: 70 });
  p.poly([[62, 58], [92, 58], [88, 65], [66, 65]], b[1]).rect(70, 52, 10, 6, b[7]).rect(82, 48, 4, 10, orange[1]).rect(66, 62, 22, 1, b[5]);

  // The dock: its wall with steps, and a floor that is almost dry.
  part(p, (l) => l.rect(-2, 80, 264, 40, b[6]).rect(-2, 80, 264, 3, b[7]).rect(-2, 83, 264, 1, b[4]), ink);
  p.rect(0, 92, w, 23, bands([b[5], b[5], b[4]], (x, y) => (y - 92) / 23, { soft: 0.6 })).rect(0, 91, w, 1, b[3]); for (let x = 9; x < w; x += 22) p.rect(x, 84, 1, 7, b[4]); for (const [x, y, a] of [[4, 99, 26], [70, 110, 40], [180, 96, 24], [150, 112, 44], [226, 107, 30]]) p.rect(x, y, a, 1, b[3]);
  p.oval(34, 111, 26, 2, b[3]).oval(210, 112, 20, 2, b[3]);

  // The crane that stands over it all.
  const mast = (x) => part(p, (l) => { l.rect(x, 12, 9, 90, b[1]).rect(x, 12, 2, 90, b[3]).rect(x - 5, 100, 19, 6, b[0]).rect(x - 5, 100, 19, 1, b[3]); for (let y = 16; y < 98; y += 9) l.line([[x + 2, y], [x + 8, y + 8]], b[3]).line([[x + 8, y], [x + 2, y + 8]], b[0]); for (const i of [-3, 8]) l.oval(x + i + 2, 107, 3, 3, b[2]); }, ink);
  mast(64); mast(187);
  part(p, (l) => l.rect(52, 5, 156, 9, orange[1]).rect(52, 5, 156, 2, orange[2]).rect(52, 12, 156, 2, orange[0]), ink); for (let x = 58; x < 206; x += 8) p.line([[x, 11], [x + 4, 7]], orange[0]);
  part(p, (l) => l.rect(118, 2, 24, 14, b[1]).rect(118, 2, 24, 1, b[4]).rect(122, 5, 8, 6, b[7]).rect(133, 5, 6, 8, b[0]), ink); p.rect(125, 7, 3, 3, skin).rect(125, 6, 3, 1, orange[1]);

  // The lower half of the switch, open at the top, in a cradle.
  for (const x of [94, 160]) part(p, (l) => l.poly([[x - 8, 108], [x - 2, 88], [x + 8, 88], [x + 14, 108]], gold[2]).line([[x - 2, 88], [x - 8, 108]], gold[4]), ink);
  part(p, (l) => l.rect(110, 98, 3, 10, gold[4]).rect(110, 98, 1, 10, gold[6]).rect(144, 98, 3, 8, gold[4]).rect(144, 98, 1, 8, gold[6]).rect(123, 98, 12, 9, b[2]).rect(123, 98, 3, 9, b[4]), ink);
  part(p, (l) => l.poly([[88, 64], [170, 64], [178, 72], [80, 72]], b[5]).poly([[80, 72], [178, 72], [174, 100], [84, 100]], (x, y) => (x < 96 ? b[5] : x < 150 ? b[4] : b[3])).rect(80, 72, 99, 4, b[6]).rect(80, 76, 99, 1, b[2]), ink);
  part(p, (l) => l.poly([[95, 66], [163, 66], [168, 71], [90, 71]], b[0]), b[2]); p.rect(98, 82, 14, 12, b[2]).rect(98, 82, 14, 1, ink).rect(98, 93, 14, 1, b[6]).rect(146, 82, 14, 12, b[1]).rect(146, 82, 14, 1, ink).rect(146, 93, 14, 1, b[5]).rect(116, 80, 26, 16, b[5]).rect(116, 80, 26, 1, b[7]).rect(116, 95, 26, 1, b[2]);
  // Inside it: the post for the spring, and the two leaves of metal it is all about.
  part(p, (l) => l.rect(124, 57, 11, 13, b[5]).rect(124, 57, 3, 13, b[7]).rect(132, 57, 3, 13, b[3]).oval(129, 57, 5, 2, b[6]).oval(129, 57, 2, 0.6, b[0]), ink);
  part(p, (l) => l.poly([[146, 69], [146, 52], [151, 48], [156, 52], [156, 69]], gold[4]).line([[146, 69], [146, 52], [151, 48]], gold[6]).rect(153, 54, 3, 15, gold[2]), ink);

  // The stem on its two ropes. From above it is a cross, as it should be.
  p.line([[130, 17], [109, 37]], ink).line([[131, 17], [152, 37]], ink);
  part(p, (l) => l.rect(107, 45, 9, 13, b[2]).rect(107, 45, 2, 13, b[4]).rect(144, 45, 9, 13, b[1]).rect(144, 45, 2, 13, b[3]).rect(126, 46, 8, 8, b[1]).poly([[111, 35], [149, 35], [155, 40], [105, 40]], b[4]).rect(105, 40, 51, 7, b[3]).rect(105, 40, 51, 1, b[5]).rect(138, 41, 18, 6, b[2]), ink);
  part(p, (l) => { for (let k = 11; k >= 0; k--) l.rect(115, 25 + k, 31, 4, k ? b[1] : b[7]).rect(126, 21 + k, 9, 12, k ? b[2] : b[7]); l.rect(115, 29, 2, 11, b[3]).rect(126, 33, 2, 11, b[4]); }, ink);

  // The crew: overalls, orange helmets.
  const crew = (x, y, f = 1, arm = [5, -4], suit = b[1]) => part(p, (l) => l.line([[x + (f > 0 ? 5 : 1), y - 8], [x + (f > 0 ? 5 : 1) + f * arm[0], y - 8 + arm[1]]], suit, 2).rect(x, y - 9, 7, 6, suit).rect(x, y - 9, 2, 6, b[3]).rect(x, y - 3, 3, 3, b[0]).rect(x + 4, y - 3, 3, 3, b[0]).rect(x + 1, y - 13, 5, 4, skin).dot(x + (f > 0 ? 4 : 2), y - 11, ink).rect(x + 1, y - 16, 5, 3, orange[1]).rect(x + 1, y - 16, 5, 1, orange[2]).rect(x + (f > 0 ? 1 : -1), y - 13, 7, 1, orange[0]), ink);
  crew(86, 71, 1, [5, -6]); crew(165, 71, -1, [4, -7]);

  // The spring, on its side. It takes two, and it takes all morning.
  part(p, (l) => { for (let i = 0; i < 7; i++) l.ring(16 + i * 6, 98, 4, 11, b[2], 0.12, 2); }, null);
  for (let i = 0; i < 7; i++) { const l = p.layer().curve([[17 + i * 6, 87], [21 + i * 6, 93], [21 + i * 6, 103], [15 + i * 6 + 2, 109]], b[7], 3); l.outline(ink); p.put(l); p.curve([[19 + i * 6, 90], [22 + i * 6, 97], [20 + i * 6, 104]], b[5]); }
  crew(4, 111, 1, [6, 0]); crew(60, 112, -1, [6, -1]);

  // The upper half on trestles, getting its first coat, and somebody below with tea.
  for (const x of [212, 246]) part(p, (l) => l.line([[x, 97], [x - 4, 110]], gold[2], 2).line([[x, 97], [x + 5, 110]], gold[3], 2), ink);
  part(p, (l) => l.poly([[214, 60], [246, 60], [256, 92], [204, 92]], (x) => (x > 243 - (92 - 60) * 0.1 ? b[4] : b[7])).rect(203, 90, 54, 7, b[6]).rect(203, 90, 54, 1, b[7]).rect(203, 96, 54, 1, b[3]).rect(220, 57, 21, 4, b[5]), ink); p.rect(225, 58, 11, 2, b[0]).rect(218, 78, 24, 8, b[1]).rect(218, 78, 24, 1, ink).rect(218, 85, 24, 1, b[5]).line([[216, 64], [209, 86]], b[5]);
  p.poly([[244, 61], [247, 61], [256, 91], [238, 91], [240, 78]], (x, y) => (p.get(x, y) === b[7] || p.get(x, y) === b[4] ? ((x + y) % 5 ? b[4] : b[5]) : null));
  crew(231, 57, 1, [6, 3]); part(p, (l) => l.rect(242, 53, 4, 7, b[7]).rect(242, 53, 4, 2, gold[3]), ink); part(p, (l) => l.rect(222, 50, 6, 7, b[4]).rect(222, 50, 6, 1, b[7]), ink);
  crew(221, 112, -1, [4, -1]); part(p, (l) => l.rect(213, 101, 4, 4, b[7]), ink);
  // Gulls, who are paid nothing and watch everything.
  for (const [x, y] of [[20, 78], [31, 78]]) part(p, (l) => l.oval(x, y - 1, 3, 1.6, b[7]).oval(x - 3, y - 3, 1.4, 1.4, b[7]).rect(x + 2, y - 1, 3, 1, b[2]).rect(x - 6, y - 3, 2, 1, orange[1]), ink);
  for (const [x, y] of [[26, 14], [36, 9], [216, 30]]) p.line([[x - 4, y - 2], [x - 2, y - 3], [x, y], [x + 2, y - 3], [x + 4, y - 2]], b[1]);
  return p;
};
