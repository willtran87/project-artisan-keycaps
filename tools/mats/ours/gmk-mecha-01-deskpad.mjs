// Our own: a very large machine, off. Everybody here would like it to stay that way.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A giant round robot asleep on a hangar floor with its plug pulled out, and the crew washing it.';

const ink = '#0a090a', dark = ['#120d17', '#1b1226', '#241437', '#33204c', '#452a68'], v = shades('#603492'), red = shades('#a8131b'), green = shades('#2f8a28'), glow = '#8df06a', pale = '#d9c9ee', skin = '#e2b08c';

const BIRD = `
.......gg..
......gigr.
......ggg..
..wwwwwgg..
wwvvvvwww..
.wwvvvvww..
...wwwww...
....r.r....`;

export default (w, h) => {
  const p = new Pic(w, h, bands([dark[0], dark[1], dark[1], dark[2]], (x, y) => y / 86, { soft: 0.5 }));
  // The hangar: ribs in the wall, a door that is shut, beams above.
  for (let x = 6; x < w; x += 26) p.rect(x, 0, 5, 84, dark[2]).rect(x, 0, 1, 84, dark[3]).rect(x + 5, 0, 1, 84, ink);
  p.rect(0, 0, w, 7, dark[0]).rect(0, 7, w, 1, dark[4]); for (let x = 0; x < w; x += 14) p.line([[x, 6], [x + 7, 1]], dark[3]).line([[x + 7, 1], [x + 14, 6]], dark[3]);
  // Work lamps, and the light under them.
  for (const x of [54, 122, 190]) { p.poly([[x - 6, 14], [x + 6, 14], [x + 38, 84], [x - 38, 84]], (a, b) => { const c = p.get(a, b); return c === ink ? null : (b < 30 || (a + b) % 2) ? (c === dark[0] ? dark[2] : c === dark[1] ? dark[2] : c === dark[2] ? dark[3] : null) : null; }); p.rect(x, 0, 1, 10, ink); part(p, (l) => l.poly([[x - 3, 9], [x + 3, 9], [x + 8, 14], [x - 8, 14]], green[3]).rect(x - 6, 14, 13, 1, glow), ink); }
  p.rect(0, 84, w, h, bands([dark[4], dark[3], dark[3], dark[2]], (x, y) => (y - 84) / 31, { soft: 0.6 })).rect(0, 84, w, 1, v[4]);
  for (let i = -9; i <= 9; i++) p.line([[130 + i * 18, 85], [130 + i * 32, 115]], dark[2]);

  // The robot sits against the wall with its legs out, so the soles of its feet are nearest.
  const both = (l, f) => { for (const s of [-1, 1]) f((x) => 122 + s * x, s); };
  p.oval(122, 108, 74, 6, dark[1]);
  part(p, (l) => both(l, (X, s) => l.line([[X(43), 50], [X(55), 66], [X(46), 80]], v[s < 0 ? 3 : 2], [15, 13, 17])), ink);
  part(p, (l) => { l.blob([[89, 50], [98, 40], [122, 37], [146, 40], [155, 50], [152, 78], [142, 96], [122, 99], [102, 96], [92, 78]], (x, y) => (x < 98 + (y - 40) * 0.1 ? v[5] : x < 132 ? v[4] : x < 145 ? v[3] : v[2])); }, ink);
  // Its chest: vents, a window that is dark, a belt in red.
  part(p, (l) => l.rect(101, 47, 42, 17, v[2]).rect(101, 47, 42, 1, v[1]), v[1]); for (const y of [50, 54, 58]) p.rect(104, y, 13, 2, red[4]).rect(104, y, 13, 1, red[5]).rect(127, y, 13, 2, red[3]);
  part(p, (l) => l.oval(122, 71, 8, 8, v[2]).oval(122, 71, 6, 6, dark[1]), ink); p.line([[118, 69], [121, 66]], green[3]).oval(122, 73, 2, 1, green[1]);
  p.rect(96, 84, 52, 4, red[3]).rect(96, 84, 30, 1, red[5]).rect(117, 82, 11, 8, ink).rect(118, 83, 9, 6, v[5]).rect(121, 85, 3, 2, ink);
  // Shoulders like two boilers.
  part(p, (l) => both(l, (X, s) => l.oval(X(44), 47, 17, 16, v[3]).oval(X(44) - 2, 45, 14, 13, v[4]).oval(X(44) - 5, 41, 8, 6, v[5])), ink); both(p, (X) => { p.ring(X(44), 47, 12, 11, v[2]); for (let i = 0; i < 8; i++) p.dot(X(44) + 15 * Math.cos(i * 0.785 + 0.4), 47 + 14 * Math.sin(i * 0.785 + 0.4), v[1]); p.rect(X(44) - 5, 51, 11, 3, red[4]).rect(X(44) - 5, 51, 11, 1, red[5]); });
  // Head: a bell with two shutters down over the eyes.
  part(p, (l) => l.rect(108, 36, 28, 6, v[1]).blob([[99, 36], [99, 24], [107, 14], [122, 11], [137, 14], [145, 24], [145, 36], [122, 39]], (x, y) => (x < 106 ? v[5] : x < 130 ? v[4] : x < 139 ? v[3] : v[2])).rect(95, 23, 5, 10, red[3]).rect(145, 23, 5, 10, red[2]).rect(95, 23, 5, 1, red[5]), ink);
  p.curve([[104, 21], [109, 16], [117, 14]], pale);
  part(p, (l) => both(l, (X) => l.oval(X(10), 25, 6, 5.4, dark[1])), v[2]); both(p, (X) => p.oval(X(10), 25, 5, 4.4, (x, y) => (y < 27 ? (y % 2 ? v[2] : v[3]) : dark[1])).curve([[X(10) - 5, 27], [X(10), 29], [X(10) + 5, 27]], glow));
  part(p, (l) => l.rect(113, 32, 19, 4, dark[2]), v[1]); for (let x = 114; x < 132; x += 3) p.rect(x, 32, 1, 4, v[4]);
  // Hands on its knees, legs, and those soles.
  part(p, (l) => both(l, (X, s) => l.poly([[X(14), 88], [X(20), 80], [X(46), 80], [X(50), 104], [X(16), 104]], v[s < 0 ? 3 : 2])), ink);
  both(p, (X, s) => part(p, (l) => { l.oval(X(44), 77, 10, 5, v[4]); for (let i = 0; i < 4; i++) l.rect(X(44) - 9 + i * 5, 77, 4, 8, v[s < 0 ? 5 : 4]).rect(X(44) - 6 + i * 5, 78, 1, 7, v[2]); }, ink));
  both(p, (X, s) => { const x = X(38); part(p, (l) => l.blob([[x - 17, 107], [x - 18, 92], [x - 12, 83], [x, 81], [x + 12, 83], [x + 18, 92], [x + 17, 107], [x, 110]], v[2]).blob([[x - 14, 104], [x - 15, 93], [x - 10, 86], [x, 84], [x + 10, 86], [x + 15, 93], [x + 14, 104], [x, 107]], dark[4]), ink); for (const y of [88, 93, 98, 103]) p.rect(x - 11, y, 9, 2, dark[2]).rect(x + 3, y, 9, 2, dark[2]).rect(x - 11, y, 9, 1, v[3]); p.rect(x - 1, 86, 3, 19, red[3]).rect(x - 1, 86, 1, 19, red[4]); });

  // Two pigeons have moved in on its shoulders.
  for (const [x, y, flip] of [[70, 23, false], [159, 23, true]]) { const l = p.layer().stamp(x, y, BIRD, { w: pale, v: v[5], g: green[4], r: red[5], i: ink }, { flip }); l.outline(ink); p.put(l); }

  // Left: the socket, the switch behind its lock, and the plug where somebody dropped it.
  part(p, (l) => l.rect(8, 24, 32, 80, dark[4]).rect(8, 24, 32, 2, v[4]).rect(8, 24, 2, 80, v[3]).rect(37, 26, 3, 78, dark[3]).rect(4, 101, 40, 5, dark[3]).rect(4, 101, 40, 1, v[4]), ink);
  part(p, (l) => l.oval(24, 39, 9, 9, pale).ring(24, 39, 8, 8, red[4], 0, 2).rect(22, 35, 1, 5, ink).rect(24, 34, 1, 6, ink).rect(26, 35, 1, 5, ink).rect(21, 38, 7, 5, ink).line([[18, 33], [30, 45]], red[4], 2), ink);
  part(p, (l) => l.rect(13, 53, 23, 20, dark[2]).rect(13, 53, 23, 1, dark[1]), ink); part(p, (l) => l.rect(17, 56, 3, 14, ink).rect(18, 62, 1, 7, pale).rect(15, 58, 7, 5, red[4]).rect(15, 58, 7, 1, red[5]), ink);
  part(p, (l) => l.ring(29, 62, 3, 3, pale).rect(26, 63, 7, 6, green[4]).rect(26, 63, 7, 1, glow).rect(29, 65, 1, 2, ink), ink);
  part(p, (l) => l.oval(24, 86, 9, 9, dark[2]).oval(24, 86, 7, 7, ink), v[4]); p.rect(20, 83, 2, 6, red[4]).rect(27, 83, 2, 6, red[4]);
  p.curve([[82, 109], [74, 112], [66, 106], [60, 109], [56, 108]], ink, 5).curve([[82, 109], [74, 112], [66, 106], [60, 109], [56, 108]], red[4], 3).curve([[80, 109], [74, 111], [66, 105]], red[5]);
  part(p, (l) => l.rect(47, 104, 9, 9, v[4]).rect(47, 104, 9, 2, v[5]).rect(44, 103, 3, 11, v[3]).rect(39, 105, 5, 2, pale).rect(39, 110, 5, 2, pale), ink);

  // Right: a tower of planks, and the crew. Small people in red, with green helmets.
  const crew = (x, y, f = 1, arm = [5, -4]) => part(p, (l) => l.line([[x + (f > 0 ? 5 : 1), y - 8], [x + (f > 0 ? 5 : 1) + f * arm[0], y - 8 + arm[1]]], red[4], 2).rect(x, y - 9, 7, 6, red[4]).rect(x, y - 9, 2, 6, red[5]).rect(x + 5, y - 9, 2, 6, red[3]).rect(x, y - 3, 3, 3, red[3]).rect(x + 4, y - 3, 3, 3, red[3]).rect(x + 1, y - 13, 5, 4, skin).dot(x + (f > 0 ? 4 : 2), y - 11, ink).rect(x + 1, y - 16, 5, 3, green[4]).rect(x + 1, y - 16, 5, 1, glow).rect(x + (f > 0 ? 1 : -1), y - 13, 7, 1, green[3]), ink);
  part(p, (l) => { for (const x of [204, 248]) l.rect(x, 24, 3, 84, green[3]).rect(x, 24, 1, 84, green[5]); for (const y of [40, 70]) l.rect(196, y, 60, 3, green[4]).rect(196, y, 60, 1, glow); l.line([[207, 99], [247, 74]], green[2]).line([[207, 68], [247, 44]], green[2]); l.rect(200, 26, 52, 1, green[3]); }, ink);
  part(p, (l) => { l.line([[230, 107], [238, 72]], pale).line([[236, 107], [244, 72]], pale); for (let i = 1; i < 8; i++) l.line([[230 + i, 107 - i * 4.4], [236 + i, 107 - i * 4.4]], v[5]); }, null);
  crew(208, 39, -1, [6, -1]); p.line([[202, 30], [180, 43]], pale); part(p, (l) => l.rect(172, 41, 9, 4, glow).rect(172, 45, 9, 2, pale), ink);
  for (const [x, y, r] of [[170, 52, 2], [175, 56, 1.4], [168, 58, 1], [172, 63, 1.4], [178, 50, 1]]) p.oval(x, y, r, r, pale);
  crew(217, 69, 1, [5, 0]); part(p, (l) => l.rect(227, 57, 4, 5, pale).rect(227, 57, 4, 1, red[4]), ink); p.line([[229, 55], [228, 53], [229, 51]], v[5]); crew(236, 39, 1, [4, 4]);
  // On the floor: a bucket, somebody with a brush on a stick, and somebody who would rather be off.
  crew(195, 110, -1, [6, -4]); p.line([[189, 97], [178, 91]], pale); part(p, (l) => l.rect(172, 88, 7, 4, glow).rect(172, 92, 7, 2, pale), ink); part(p, (l) => l.poly([[212, 101], [222, 101], [220, 110], [214, 110]], v[5]).rect(212, 101, 10, 1, pale).rect(219, 103, 2, 7, v[3]), ink);
  crew(246, 112, 1, [5, -5]); p.line([[242, 104], [238, 102]], pale).line([[242, 108], [237, 108]], pale);
  return p;
};
