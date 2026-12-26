// Our own: a village in the branches of one tree, and a man who is about to remove a branch.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'Four coloured tree houses joined by rope bridges, and a man sawing off the branch he sits on.';

const ink = '#1b1c1f', grey = shades('#484848'), blue = shades('#267a99'), amber = shades('#f3a810'), green = shades('#789849'), red = shades('#b34238'), bark = shades('#6a5a50'), lamp = '#ffe6a0', cream = '#ece4d0', skin = '#e2b08c';

export default (w, h) => {
  const p = new Pic(w, h, bands(['#3a3c40', '#484a4d', '#5c5f61', '#767977', '#93958c', '#aeac9c'], (x, y) => y / 100, { soft: 0.5 }));
  // Woods in the mist, paler the farther they are.
  const trunks = (n, c, seed, wide, foot) => { for (let i = 0; i < n; i++) { const x = Math.round((i + hash(i, seed, 1, 1)) * w / n), k = wide + Math.round(hash(i, seed, 2, 1) * 2); p.rect(x, 0, k, foot, c); for (let j = 0; j < 3; j++) { const y = 10 + hash(i, j, seed, 3) * 60, s = j % 2 ? 1 : -1; p.line([[x + k / 2, y], [x + s * (8 + j * 2), y - 9]], c); } } };
  trunks(15, '#6b6e6d', 3, 2, 98);
  hills(p, 97, 3, 40, '#7d8078', 4);
  trunks(8, '#525557', 8, 4, 102);
  hills(p, 103, 3, 50, (x, y, top) => (y === top ? '#6f7a56' : y < top + 4 ? '#525c44' : '#3f4738'), 7);

  // The tree: roots, trunk, and four great limbs.
  const limb = (pts, wide) => { const l = p.layer(); l.line(smooth(pts), bark[3], wide); l.outline(ink); p.put(l); p.line(smooth(pts.map(([x, y], i) => [x, y - wide[Math.min(i, wide.length - 1)] * 0.28])), bark[5]).line(smooth(pts.map(([x, y], i) => [x, y + wide[Math.min(i, wide.length - 1)] * 0.3])), bark[1]); };
  limb([[134, 58], [110, 46], [74, 44], [40, 46], [6, 38]], [10, 7, 6, 5, 3]);
  limb([[136, 50], [164, 42], [196, 46], [226, 42], [262, 30]], [10, 7, 6, 5, 3]);
  limb([[130, 88], [104, 80], [72, 84], [40, 82], [2, 88]], [11, 8, 7, 5, 4]);
  limb([[138, 86], [166, 78], [204, 86], [236, 84], [264, 76]], [11, 8, 7, 6, 4]);
  part(p, (l) => l.poly(smooth([[118, -4], [122, 30], [118, 62], [116, 90], [104, 106], [92, 112], [174, 112], [160, 105], [152, 90], [150, 60], [148, 30], [152, -4]]), bark[3]), ink);
  p.poly(smooth([[138, -4], [140, 30], [140, 62], [142, 90], [150, 104], [160, 112], [174, 112], [160, 105], [151, 90], [150, 60], [147, 30], [151, -4]]), bark[2]);
  for (const [x, y, n] of [[124, 6, 26], [130, 20, 34], [122, 60, 26], [128, 70, 30], [134, 4, 12], [145, 40, 28], [144, 84, 16], [118, 94, 10]]) p.line([[x, y], [x + 1, y + n * 0.5], [x, y + n]], x > 138 ? bark[1] : bark[2]);

  // Leaves: round clumps, lit from the left. Those over the top edge close the picture.
  const clump = (list, tone = ['#36432c', '#4e6138', '#6c8944']) => part(p, (l) => { for (const [x, y, r] of list) l.oval(x, y, r, r * 0.8, tone[1]); const was = l.layer().put(l); l.each((c, x, y) => (!was.has(x, y + 3) || !was.has(x + 2, y + 1) ? tone[0] : !was.has(x - 2, y - 2) || (x * 7 + y * 13) % 41 === 0 ? tone[2] : c)); }, ink);
  clump([[4, 2, 12], [22, -2, 11], [38, 0, 8]]); clump([[92, -2, 10], [108, 1, 12], [124, -3, 13], [146, -2, 13], [164, 0, 10], [178, -4, 9]]); clump([[236, -2, 10], [252, 2, 13]]);

  // Rope bridges, planks and all.
  const bridge = (x0, y0, x1, y1, sag) => {
    const at = (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)], pts = Array.from({ length: 21 }, (_, i) => at(i / 20)), n = Math.round(Math.abs(x1 - x0) / 4);
    p.line(pts.map(([x, y]) => [x, y - 8]), ink); for (let i = 0; i <= n; i += 2) { const [x, y] = at(i / n); p.line([[x, y - 8], [x, y]], ink); }
    p.line(pts, ink, 4); for (let i = 0; i < n; i++) { const [x, y] = at((i + 0.5) / n); p.rect(Math.round(x) - 1, Math.round(y) - 1, 3, 2, i % 2 ? bark[5] : bark[6]); }
  };
  bridge(98, 78, 113, 62, 2); bridge(157, 62, 195, 80, 3);

  // The houses. Each has a deck, a lamp and its own idea of a roof.
  const deck = (x, y, n) => { part(p, (l) => { l.rect(x, y, n, 3, bark[5]).rect(x, y + 2, n, 1, bark[3]); for (const a of [x + 4, x + n - 7]) l.line([[a, y + 3], [a + (a < x + n / 2 ? 5 : -5), y + 9]], bark[4], 2); }, ink); };
  const pane = (x, y, a, b) => part(p, (l) => l.rect(x, y, a, b, lamp).rect(x + Math.floor(a / 2), y, 1, b, bark[2]).rect(x, y + Math.floor(b / 2), a, 1, bark[2]), ink);
  const planks = (l, x, y, a, b, t) => { l.rect(x, y, a, b, t[4]); for (let i = 4; i < a; i += 4) l.rect(x + i, y, 1, b, t[3]); l.rect(x, y, 1, b, t[5]).rect(x + a - 4, y, 4, b, t[2]); };
  const lantern = (x, y) => part(p, (l) => l.rect(x, y, 3, 4, lamp).rect(x, y - 1, 3, 1, grey[2]), ink);
  // Blue: round, with a hat.
  deck(42, 38, 42);
  part(p, (l) => planks(l, 49, 20, 28, 18, blue), ink);
  part(p, (l) => l.poly([[43, 21], [62, 2], [64, 2], [83, 21]], blue[2]).poly([[43, 21], [62, 2], [58, 21]], blue[4]).rect(43, 20, 40, 2, blue[1]).rect(62, -1, 2, 4, grey[2]), ink);
  pane(53, 26, 7, 7); part(p, (l) => l.rect(65, 25, 7, 13, bark[2]).rect(66, 26, 5, 12, bark[4]).rect(70, 32, 1, 1, lamp), ink); lantern(79, 26);
  // Red: a gable, a chimney, and washing out.
  deck(50, 77, 48);
  part(p, (l) => l.rect(81, 48, 5, 10, grey[4]).rect(80, 47, 7, 2, grey[5]), ink);
  part(p, (l) => planks(l, 56, 60, 32, 17, red), ink);
  part(p, (l) => l.poly([[51, 61], [61, 51], [84, 51], [94, 61]], red[2]).poly([[51, 61], [61, 51], [65, 51], [57, 61]], red[5]).rect(51, 60, 43, 2, red[1]), ink); for (let y = 54; y < 60; y += 3) p.rect(63, y, 22, 1, red[1]);
  pane(60, 65, 8, 7); part(p, (l) => l.rect(74, 64, 7, 13, bark[2]).rect(75, 65, 5, 12, amber[3]).rect(75, 71, 1, 1, ink), ink);
  // Amber: two floors, one of them smaller.
  deck(180, 39, 46);
  part(p, (l) => planks(l, 186, 23, 32, 16, amber), ink);
  part(p, (l) => l.rect(182, 21, 40, 3, bark[3]).rect(182, 21, 40, 1, bark[5]), ink);
  part(p, (l) => planks(l, 191, 10, 20, 11, amber), ink);
  part(p, (l) => l.poly([[186, 11], [193, 2], [210, 2], [216, 11]], bark[3]).poly([[186, 11], [193, 2], [197, 2], [192, 11]], bark[5]), ink);
  pane(197, 13, 8, 5); pane(204, 27, 8, 7); part(p, (l) => l.rect(190, 26, 7, 13, bark[2]).rect(191, 27, 5, 12, blue[3]).rect(195, 33, 1, 1, lamp), ink); lantern(221, 27);
  // Green: a barrel on its side, with a round door.
  deck(194, 80, 50);
  part(p, (l) => l.blob([[200, 80], [198, 68], [204, 56], [219, 52], [234, 56], [240, 68], [238, 80]], green[4]).each((c, x, y) => (y > 80 ? null : x > 232 - (y - 60) * -0.1 ? '#4e6138' : (x - 202) % 6 === 0 ? green[3] : y < 57 ? green[5] : c)), ink);
  for (let y = 81; y < 84; y++) for (let x = 196; x < 243; x++) p.dot(x, y - 1, y === 81 ? bark[5] : bark[4]);
  part(p, (l) => l.rect(207, 68, 9, 12, bark[4]).rect(208, 66, 7, 3, bark[4]).rect(209, 68, 5, 12, bark[5]).rect(213, 74, 1, 1, lamp), ink); part(p, (l) => l.oval(227, 68, 4, 4, lamp).rect(227, 64, 1, 9, bark[2]).rect(223, 68, 9, 1, bark[2]), ink);

  // A gallery round the trunk, where the ways meet, with a door into the tree.
  part(p, (l) => l.rect(124, 44, 10, 18, bark[1]).rect(126, 42, 6, 2, bark[1]).rect(126, 45, 6, 17, red[3]).rect(126, 45, 1, 17, red[5]).rect(130, 54, 1, 1, lamp), ink);
  part(p, (l) => l.oval(142, 52, 3, 4, lamp).rect(142, 48, 1, 9, bark[1]), ink);
  part(p, (l) => { l.rect(110, 62, 50, 4, bark[5]).rect(110, 64, 50, 2, bark[3]); for (const [x, s] of [[115, 1], [154, -1]]) l.line([[x, 66], [x + s * 6, 74]], bark[4], 2); }, ink);

  // Lamps on strings, in the four colours.
  const lights = (x0, y0, x1, y1, sag, from) => { const at = (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)]; p.line(Array.from({ length: 17 }, (_, i) => at(i / 16)), ink); for (let i = 0; i < 4; i++) { const [x, y] = at((i + 0.75) / 4.5), c = [red, amber, blue, green][(i + from) % 4]; part(p, (l) => l.rect(Math.round(x) - 1, Math.round(y) + 1, 3, 4, c[5]).rect(Math.round(x), Math.round(y) + 2, 1, 1, lamp), ink); } };
  lights(83, 19, 119, 22, 5, 0); lights(151, 22, 182, 20, 5, 2);

  // The man with the saw. The leaves below are his whole plan.
  const pile = part(p, (l) => l.blob([[-6, 114], [0, 104], [10, 99], [22, 101], [32, 106], [40, 114]], amber[2]), ink);
  for (let i = 0; i < 70; i++) { const x = Math.floor(hash(i, 1, 6, 6) * 38), y = 100 + Math.floor(hash(i, 2, 6, 6) * 14); if (pile.get(x - 1, y) === amber[2] && pile.get(x + 2, y - 1) === amber[2]) p.dots([[x, y], [x + 1, y], [x + 1, y - 1]], [amber[4], red[4], amber[4], red[3], amber[5]][i % 5]); }
  part(p, (l) => l.rect(7, 69, 9, 12, blue[4]).rect(7, 69, 2, 12, blue[5]).rect(14, 71, 2, 10, blue[2]).oval(12, 63, 4, 4.4, skin).rect(7, 58, 10, 3, red[4]).rect(14, 62, 1, 2, ink).rect(16, 64, 1, 1, skin), ink);
  part(p, (l) => l.poly([[7, 80], [21, 80], [22, 84], [22, 93], [18, 93], [18, 85], [7, 85]], grey[4]).rect(7, 80, 13, 1, grey[5]).rect(17, 92, 8, 3, bark[1]), ink);
  part(p, (l) => l.poly([[28, 75], [32, 75], [33, 94], [31, 94]], grey[6]).rect(27, 70, 6, 5, amber[4]).rect(29, 71, 2, 2, ink), ink); for (let y = 78; y < 94; y += 2) p.dot(31 - (y < 86 ? 1 : 0), y, grey[4]);
  part(p, (l) => l.line([[12, 72], [19, 75], [26, 73]], blue[4], 3).rect(26, 71, 3, 3, skin), ink);
  p.dots([[33, 90], [34, 93], [32, 96], [36, 95], [28, 97]], amber[5]);

  // Somebody halfway over the bridge with a parcel, a basket on a rope, and an owl.
  part(p, (l) => l.rect(174, 67, 2, 5, ink).rect(178, 67, 2, 5, ink).rect(173, 59, 8, 9, green[4]).rect(173, 59, 2, 9, green[5]).oval(177, 54, 3, 3, skin).rect(174, 50, 7, 3, bark[2]).rect(179, 54, 1, 1, ink).rect(179, 60, 8, 6, amber[4]).rect(182, 60, 1, 6, red[3]), ink);
  p.line([[249, 37], [249, 58]], cream); part(p, (l) => l.rect(245, 58, 9, 6, bark[5]).rect(245, 58, 9, 1, bark[6]).oval(249, 56, 3, 2, red[4]), ink);
  part(p, (l) => l.oval(24, 36, 4, 5, grey[5]).rect(20, 29, 2, 3, grey[5]).rect(27, 29, 2, 3, grey[5]).rect(21, 33, 3, 3, lamp).rect(25, 33, 3, 3, lamp).rect(22, 34, 1, 1, ink).rect(26, 34, 1, 1, ink).rect(24, 36, 1, 1, amber[4]), ink);
  // A ladder down, and what grows at the foot.
  part(p, (l) => { l.line([[226, 84], [222, 109]], bark[5], 2).line([[236, 84], [234, 109]], bark[5], 2); for (let y = 88; y < 108; y += 4) l.rect(224, y, 11, 1, bark[6]); }, ink);
  for (const [x, y, r] of [[184, 110, 5], [193, 112, 3], [72, 110, 4], [80, 112, 2.6]]) part(p, (l) => l.rect(x - 1, y - 5, 3, 7, cream).oval(x, y - 6, r, r * 0.6, red[4]).rect(x - 2, y - 7, 1, 1, cream).rect(x + 1, y - 6, 1, 1, cream), ink);
  return p;
};
