// Our own: what a computer in a case with a handle was for. An engineer, a cold hangar, and an engine that will not say what is wrong.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'An engineer in a dark hangar at night, with a portable computer wired to the engine of a small plane.';

const G = ['#141616', '#1f2222', '#2b2d2d', '#383838', '#4a4d4d', '#656565', '#8d9190', '#bcc1bf', '#e6eae7'], teal = shades('#29928b'), moss = '#3d5858', ink = '#0c0e0e', glow = '#7fe0d0', amber = shades('#e0a85a'), skin = '#d9a481', coral = '#c8604e';

export default (w, h) => {
  const p = new Pic(w, h, G[2]), F = 88;
  // The hangar: a wall of ribbed sheet, beams, and the door left open on the night.
  for (let x = 0; x < w; x += 6) p.rect(x, 0, 1, F, G[1]).rect(x + 1, 0, 1, F, G[3]);
  part(p, (l) => l.rect(150, 14, 82, F - 14, '#14292c'), ink);
  p.rect(150, 14, 82, F - 14, bands(['#10201f', '#14292b', '#1a3a3b', '#23504e'], (x, y) => (y - 14) / 66, { soft: 0.5 }));
  stars(p, 260, [glow, G[8], '#4a7f7a'], 3, (x, y) => x > 152 && x < 229 && y > 15 && y < 60);
  p.oval(184, 27, 7, 7, G[8]).oval(187, 25, 6, 6, '#10201f').rect(150, 76, 82, 12, '#16302f').rect(150, 76, 82, 1, '#2f6a66');
  p.poly([[176, 76], [180, 76], [204, 88], [160, 88]], '#101f1f'); for (const [x, y] of [[174, 78], [182, 78], [170, 81], [188, 81], [164, 85], [196, 85]]) p.rect(x, y, 2, 1, amber[5]);
  for (let x = -20; x < w; x += 40) p.line([[x, 11], [x + 20, 1]], G[4]).line([[x + 20, 1], [x + 40, 11]], G[4]); p.rect(0, 0, w, 2, G[1]).rect(0, 11, w, 3, G[4]).rect(0, 13, w, 1, ink);
  for (const x of [6, 74, 144, 233]) p.rect(x, 14, 6, F - 14, G[4]).rect(x, 14, 1, F - 14, G[5]).rect(x + 5, 14, 1, F - 14, ink);
  // Shelves with tins, and tools on the wall, each with its own place.
  for (const y of [34, 50]) { p.rect(18, y, 48, 2, G[5]); for (let x = 20, i = 0; x < 62; x += 7, i++) { const k = 5 + Math.floor(hash(i, y, 1, 1) * 6); p.rect(x, y - k, 5, k, [moss, G[5], teal[2], G[4]][(i + y) % 4]).rect(x, y - k, 5, 1, G[6]).rect(x + 1, y - k + 2, 3, 2, i % 3 ? G[4] : amber[3]); } }
  p.rect(0, F, w, h, bands([G[4], G[3], G[3], G[2]], (x, y) => (y - F) / 28, { soft: 0.5 })).rect(0, F, w, 1, ink);
  for (const x of [-30, 40, 110, 180, 250]) p.line([[x + 20, F], [x, h]], G[2]);

  // The lamp that hangs over the nose of the plane.
  const lit = { [G[1]]: '#263635', [G[2]]: '#314443', [G[3]]: '#3b504f', [G[4]]: '#4b6361', [G[5]]: '#6d8583' };
  p.poly([[132, 24], [148, 24], [180, F + 14], [104, F + 14]], (x, y) => (x < 150 || y > F ? lit[p.get(x, y)] : null)).oval(145, 103, 44, 5, moss);

  // The plane. It stands on its tail, with the nose up.
  p.oval(74, 106, 66, 3, G[1]);
  part(p, (l) => l.line([[28, 72], [25, 97]], G[5], 2).oval(25, 100, 4, 4, G[1]).oval(25, 100, 1, 1, G[6]), ink);
  part(p, (l) => l.line([[96, 66], [104, 92]], G[4], 3).oval(104, 95, 8, 8, G[1]).oval(104, 95, 3, 3, G[4]), ink);
  part(p, (l) => l.poly([[6, 30], [17, 28], [38, 56], [16, 64]], teal[3]).poly([[6, 30], [11, 29], [26, 60], [16, 64]], teal[4]).line([[15, 40], [22, 60]], teal[2]), ink);
  const hull = part(p, (l) => l.blob([[12, 62], [40, 52], [72, 42], [84, 28], [112, 26], [124, 38], [142, 42], [152, 50], [151, 60], [140, 67], [112, 74], [74, 74], [36, 71], [14, 68]], G[7]), ink);
  hull.each((c, x, y) => { if (c === ink) return c; const mid = 63 - (x - 10) * 0.06; return y < mid - 4 && !(x > 74 && y < 42) ? (y < 46 + (100 - x) * 0.12 ? G[8] : G[7]) : y < mid + 1 ? teal[4] : y < mid + 3 ? G[8] : y < mid + 8 ? G[6] : G[5]; }); p.put(hull);
  part(p, (l) => l.poly([[80, 44], [87, 31], [98, 31], [98, 45]], '#17383a').poly([[101, 31], [111, 30], [121, 40], [118, 45], [101, 45]], '#17383a').line([[84, 42], [90, 33]], teal[5]).line([[105, 42], [112, 34]], teal[5]), ink);
  p.rect(99, 47, 1, 22, G[5]).rect(83, 47, 1, 22, G[5]).rect(94, 53, 4, 1, ink).rect(40, 57, 26, 1, G[5]);
  // Its engine with the lid off, the propeller, the wing on top and the tail.
  part(p, (l) => { l.poly([[124, 44], [142, 46], [145, 60], [124, 62]], G[1]); for (const x of [126, 132, 138]) l.rect(x, 47, 5, 11, G[5]).rect(x, 47, 1, 11, G[7]).rect(x, 50, 5, 1, G[2]).rect(x, 53, 5, 1, G[2]).rect(x, 56, 5, 1, G[2]); l.line([[125, 60], [143, 58]], amber[4], 1); }, ink);
  part(p, (l) => l.poly([[122, 40], [126, 27], [144, 30], [141, 42]], G[7]).poly([[122, 40], [126, 27], [128, 27], [125, 41]], G[8]), ink);
  part(p, (l) => l.oval(156, 54, 2, 23, G[6]).rect(154, 34, 2, 40, G[7]).rect(154, 31, 5, 3, amber[4]).rect(154, 75, 5, 3, amber[4]).poly([[150, 48], [157, 50], [161, 54], [157, 58], [150, 60]], teal[4]), ink);
  part(p, (l) => l.line([[100, 70], [106, 26]], G[6], 2).poly([[70, 20], [74, 17], [118, 20], [126, 25], [118, 27], [72, 25]], G[8]).poly([[71, 23], [124, 26], [118, 27], [72, 25]], G[5]), ink);
  part(p, (l) => l.poly([[-2, 60], [30, 57], [35, 60], [28, 63], [-2, 64]], G[7]).rect(-2, 62, 32, 2, G[5]), ink);
  part(p, (l) => l.rect(140, 14, 2, 4, G[5]).poly([[136, 18], [146, 18], [151, 25], [131, 25]], teal[3]).rect(133, 25, 16, 2, '#f3f7e4'), ink);

  // The computer on its flight case: a screen, two drives, a grille and a handle. Its lead goes to the engine.
  p.curve([[140, 60], [150, 78], [160, 92], [172, 90], [180, 78]], ink, 3).curve([[140, 60], [150, 78], [160, 92], [172, 90], [180, 78]], amber[4]);
  p.oval(206, 110, 44, 3, G[1]);
  part(p, (l) => { l.rect(176, 86, 56, 24, moss).rect(176, 86, 56, 2, teal[3]).rect(176, 96, 56, 1, ink).rect(176, 107, 56, 3, G[1]); for (const x of [176, 228]) l.rect(x, 86, 4, 24, G[6]).rect(x, 86, 1, 24, G[7]); for (const x of [190, 214]) l.rect(x, 94, 5, 5, G[7]).rect(x + 1, 96, 3, 2, G[4]); }, ink);
  part(p, (l) => { l.poly([[190, 42], [193, 38], [217, 38], [220, 42]], G[5]).poly([[195, 42], [196, 40], [214, 40], [215, 42]], null); l.rect(177, 42, 54, 43, G[4]).rect(177, 42, 54, 2, G[6]).rect(177, 42, 2, 43, G[5]).rect(228, 42, 3, 43, G[2]).rect(177, 82, 54, 3, G[2]); l.rect(181, 47, 36, 30, ink).rect(182, 48, 34, 28, '#0e3230'); l.rect(220, 48, 7, 4, ink).rect(220, 55, 7, 4, ink).rect(221, 50, 5, 1, G[6]).rect(221, 57, 5, 1, G[6]); for (let y = 63; y < 77; y += 2) l.rect(220, y, 7, 1, G[1]); l.rect(182, 79, 3, 2, glow).rect(187, 79, 3, 2, amber[4]); }, ink);
  for (let x = 185; x < 215; x += 6) p.rect(x, 48, 1, 28, teal[1]); for (let y = 52; y < 76; y += 6) p.rect(182, y, 34, 1, teal[1]);
  p.line(Array.from({ length: 33 }, (_, i) => [183 + i, 62 - 8 * Math.sin(i * 0.7) * (i > 18 && i < 25 ? 1.35 : 0.55)]), glow).rect(184, 50, 9, 1, teal[5]).rect(184, 73, 5, 1, teal[5]).rect(191, 73, 8, 1, teal[5]);

  // The engineer on a box of tools, with the keyboard on their knees.
  part(p, (l) => l.rect(234, 96, 24, 14, coral).rect(234, 96, 24, 2, '#e08a72').rect(234, 102, 24, 1, '#8a3b34').rect(234, 107, 24, 3, '#8a3b34').rect(243, 99, 6, 2, G[7]), ink);
  part(p, (l) => {
    l.line([[250, 92], [236, 92], [234, 105]], moss, 6).line([[250, 94], [240, 94], [239, 106]], '#2f4646', 5).rect(228, 105, 8, 4, G[1]).rect(234, 106, 8, 3, G[1]);
    l.blob([[242, 68], [248, 64], [257, 68], [260, 92], [243, 94], [241, 80]], teal[4]).poly([[254, 66], [262, 74], [262, 93], [253, 94]], teal[2]);
    l.oval(248, 56, 6, 7, skin).blob([[245, 48], [251, 46], [257, 51], [257, 62], [252, 62], [251, 54], [244, 52]], G[2]).rect(247, 62, 5, 4, '#b37f61');
    l.line([[250, 72], [246, 83], [237, 84]], teal[5], 4).oval(236, 84, 1.6, 1.4, skin);
  }, ink);
  p.rect(243, 55, 4, 1, ink).rect(244, 56, 2, 2, glow).rect(247, 55, 5, 1, ink).rect(243, 61, 3, 1, '#8a5a44');
  part(p, (l) => l.poly([[223, 87], [242, 85], [243, 88], [224, 90]], G[5]).line([[223, 87], [242, 85]], G[7]), ink);
  p.dots([[222, 85], [220, 86], [221, 88], [219, 89], [220, 91], [218, 92]], G[6]);
  // The hangar cat has found the warm place, on the wing.
  part(p, (l) => l.blob([[82, 18], [83, 13], [90, 11], [98, 13], [101, 18]], G[5]).oval(83, 14, 3.4, 2.8, G[5]).poly([[80, 13], [80, 9], [83, 11]], G[5]).poly([[83, 11], [86, 9], [86, 13]], G[5]).line([[100, 18], [104, 19], [105, 24]], G[4], 2).line([[91, 12], [92, 15]], G[3]).line([[95, 13], [96, 16]], G[3]), ink);
  p.line([[81, 14], [82, 15]], ink).line([[84, 15], [85, 14]], ink);
  return p;
};
