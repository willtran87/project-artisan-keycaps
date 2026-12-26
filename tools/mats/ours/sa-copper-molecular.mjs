// Our own: a rose water distillery. Copper, steam, petals, and one still old enough to have gone blue.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A rose water distillery with copper stills, baskets of petals, and a perfumer testing a bottle.';

const ink = '#2d1515', cu = [ink, '#5d2f27', '#83473a', '#b26955', '#cd8569', '#e8ab88', '#fbdcc0'], rose = shades('#946f67'), pat = ['#223a40', '#36565c', '#4a7378', '#5f8b90', '#84adae', '#b3d1cd', '#dcebe4'], wood = shades('#8a5a44'), fire = ['#d9562f', '#f29a45', '#ffd98a'], pink = ['#a8485a', '#d36f7b', '#efa3a3', '#f9d0c8'], cloth = '#f0e2d2', skin = '#d99f7f';

/** A pot still seen from the side: a round pot, an onion on it, and a neck that bends over to `end`. `t` is its metal, light at 6. */
function still(p, cx, foot, r, t, end, wear = null) {
  const s = Math.sign(end[0] - cx), at = (x, y) => [cx + x * r, foot - y * r], neck = [at(0, 1.9), at(0, 2.35), [cx + s * r * 0.35, foot - 2.72 * r], [cx + s * r * 0.95, foot - 2.7 * r], [end[0] - s * r * 0.2, end[1] - r * 0.75], end];
  const metal = (x, y) => { const u = (x - cx) / r, v = (foot - y) / r; return u < -0.62 ? t[4] : u < -0.42 ? t[6] : u < -0.1 ? t[5] : u < 0.42 ? t[4] : u < 0.72 ? t[3] : t[2]; };
  part(p, (l) => l.line(smooth(neck), t[3], [r * 0.5, r * 0.42, r * 0.36, r * 0.28, r * 0.24]), ink);
  const hi = p.layer().line(smooth(neck.map(([x, y]) => [x - 1, y - 1])), t[5], 1); p.put(hi);
  part(p, (l) => l.blob([at(-0.24, 1.35), at(-0.52, 1.62), at(-0.44, 1.9), at(-0.16, 2.12), at(0.16, 2.12), at(0.44, 1.9), at(0.52, 1.62), at(0.24, 1.35)], (x) => { const u = (x - cx) / r; return u < -0.3 ? t[4] : u < -0.18 ? t[6] : u < 0.12 ? t[4] : u < 0.34 ? t[3] : t[2]; }), ink);
  const pot = part(p, (l) => l.blob([at(-0.9, 0.1), at(-1.02, 0.5), at(-0.86, 0.98), at(-0.34, 1.34), at(0.34, 1.34), at(0.86, 0.98), at(1.02, 0.5), at(0.9, 0.1), at(0.5, -0.06), at(-0.5, -0.06)], metal), ink);
  if (wear) for (let i = 0; i < 9; i++) { const x = cx + (hash(i, 1, 3, 3) - 0.5) * 1.7 * r, y = foot - hash(i, 2, 3, 3) * 1.25 * r, l = p.layer().oval(x, y, 2 + hash(i, 3, 3, 3) * 4, 1.4 + hash(i, 4, 3, 3) * 2, wear[i % 2]); p.put(l, 0, 0, { only: (a, b) => pot.get(a, b) !== ink && pot.has(a, b) }); }
  // Bands with rivets, and a hatch.
  for (const v of [0.34, 1.32]) { const k = v > 1 ? 0.4 : 1.03, y = Math.round(foot - v * r); part(p, (l) => l.rect(cx - k * r, y - 1, k * r * 2, 3, t[3]).rect(cx - k * r, y - 1, k * r * 2, 1, t[5]), ink); for (let x = Math.round(cx - k * r) + 2; x < cx + k * r - 1; x += 4) p.dot(x, y, t[6]); }
  part(p, (l) => l.oval(cx + r * 0.1, foot - r * 0.82, r * 0.26, r * 0.22, t[2]).oval(cx + r * 0.1, foot - r * 0.82, r * 0.16, r * 0.13, t[4]), ink);
}

export default (w, h) => {
  // Plaster above, brick below, both warm from the fires.
  const p = new Pic(w, h, bands(['#9a5a49', cu[3], '#bd7560', cu[3], '#9a5a49'], (x, y) => y / 100, { soft: 0.6 }));
  for (let y = 66; y < 100; y += 6) for (let x = (y % 12 ? 0 : -7); x < w; x += 14) p.rect(x, y, 13, 5, hash(x, y, 1, 1) < 0.3 ? cu[2] : '#93523f').rect(x, y + 5, 14, 1, cu[1]).rect(x + 13, y, 1, 5, cu[1]);
  p.rect(0, 65, w, 1, cu[1]);
  // Beams, with bunches hung up to dry.
  part(p, (l) => l.rect(-2, -2, w + 4, 8, wood[2]).rect(-2, 4, w + 4, 2, wood[1]).rect(-2, -2, w + 4, 3, wood[3]), ink);
  for (const x of [8, 118, 134, 150, 196]) { p.rect(x, 7, 1, 4, cloth); part(p, (l) => { l.poly([[x - 1, 10], [x + 2, 10], [x + 4, 17], [x - 3, 17]], pat[1]); for (const [a, b] of [[-3, 18], [0, 20], [3, 18], [1, 17]]) l.oval(x + a, b, 2, 2, pink[(a + 5) % 3]); }, ink); }

  // The window: rows of roses up to blue hills.
  part(p, (l) => l.rect(118, 25, 46, 36, wood[4]).rect(118, 25, 46, 1, wood[6]).rect(114, 60, 54, 4, wood[3]).rect(114, 60, 54, 1, wood[5]), ink);
  p.rect(121, 28, 40, 30, bands([pat[5], pat[6], '#f6e6d2'], (x, y) => (y - 28) / 16, { soft: 0.6 }));
  p.poly([[121, 46], [121, 41], [131, 37], [142, 42], [152, 38], [161, 42], [161, 46]], pat[4]);
  p.rect(121, 45, 40, 13, pat[3]);
  for (let y = 46; y < 58; y++) for (let x = 121; x < 161; x++) { const u = (x - 141) / (1.6 + (y - 45) * 0.42), f = ((u % 2) + 2) % 2; if (f < 1) p.dot(x, y, (Math.floor(u) + y) % 3 === 0 ? pink[2] : (x + y) % 3 ? pink[1] : pink[0]); else if (f > 1.7) p.dot(x, y, pat[2]); }
  p.rect(140, 28, 2, 30, wood[3]).rect(121, 42, 40, 1, wood[3]);
  // A shelf with a small model of what it all smells of.
  part(p, (l) => l.rect(-1, 51, 23, 3, wood[4]).rect(-1, 51, 23, 1, wood[6]), ink);
  const balls = [[4, 47], [10, 43], [16, 47], [10, 35], [4, 31], [17, 32]]; for (const [i, j] of [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5]]) p.line([balls[i], balls[j]], ink, 2);
  balls.forEach(([x, y], i) => part(p, (l) => l.oval(x, y, i % 2 ? 3 : 2, i % 2 ? 3 : 2, [pat[4], cu[5], pink[1]][i % 3]).dot(x - 1, y - 1, cloth), ink));

  // The floor.
  p.rect(0, 98, w, h, wood[1]).rect(0, 98, w, 1, ink); for (let x = -30; x < w + 60; x += 22) p.line([[x + (130 - x) * 0.1, 99], [x, 115]], ink);
  p.poly([[26, 106], [78, 106], [92, 115], [12, 115]], (x, y) => ((x + y) % 2 ? fire[0] : wood[2]));

  // The new still, on its fire.
  part(p, (l) => { l.rect(14, 86, 76, 24, rose[2]); for (let y = 86; y < 110; y += 5) for (let x = 14 + (y % 2 ? 0 : 6); x < 90; x += 12) l.rect(x, y, 11, 4, rose[3]); l.each((c, x, y) => (x > 13 && x < 90 ? c : null)); l.rect(12, 84, 80, 3, rose[4]); }, ink);
  part(p, (l) => l.poly([[34, 110], [34, 98], [40, 91], [64, 91], [70, 98], [70, 110]], cu[0]).blob([[36, 110], [38, 100], [44, 104], [50, 93], [56, 103], [64, 98], [68, 110]], fire[0]).blob([[41, 110], [46, 103], [51, 98], [57, 106], [63, 110]], fire[1]).blob([[47, 110], [51, 103], [56, 110]], fire[2]), ink);
  // The tub its neck runs through.
  part(p, (l) => l.poly([[93, 58], [129, 58], [126, 106], [96, 106]], (x) => (x < 98 ? wood[4] : (x - 93) % 6 === 0 ? wood[1] : x > 120 ? wood[2] : wood[3])).rect(93, 56, 36, 4, pat[4]).rect(93, 56, 36, 1, pat[6]).rect(94, 68, 35, 3, pat[2]).rect(94, 68, 35, 1, pat[4]).rect(95, 93, 33, 3, pat[2]).rect(95, 93, 33, 1, pat[4]), ink);
  still(p, 50, 84, 28, cu, [109, 58]);
  part(p, (l) => l.line([[125, 86], [134, 86], [136, 90]], cu[4], 3), ink);
  part(p, (l) => l.rect(133, 96, 7, 3, cloth).blob([[132, 99], [141, 99], [145, 106], [142, 112], [131, 112], [128, 106]], pat[5]).rect(129, 106, 16, 1, cloth).blob([[129, 107], [144, 107], [142, 111], [131, 111]], pink[2]), ink); p.rect(136, 92, 1, 3, pink[2]);

  // The old one on the right.
  part(p, (l) => { l.rect(192, 88, 62, 22, rose[2]); for (let y = 88; y < 110; y += 5) for (let x = 192 + (y % 2 ? 0 : 6); x < 254; x += 12) l.rect(x, y, 11, 4, rose[3]); l.each((c, x) => (x < 254 ? c : null)); l.rect(190, 86, 66, 3, rose[4]); }, ink);
  part(p, (l) => l.poly([[211, 110], [211, 101], [216, 95], [232, 95], [237, 101], [237, 110]], cu[0]).blob([[213, 110], [216, 104], [221, 107], [225, 101], [230, 106], [235, 110]], cu[2]).blob([[219, 110], [225, 105], [230, 110]], fire[0]), ink);
  part(p, (l) => l.rect(172, 64, 9, 3, cloth).blob([[171, 67], [182, 67], [190, 80], [187, 92], [166, 92], [163, 80]], pat[5]).blob([[165, 81], [188, 81], [186, 91], [167, 91]], pink[1]).rect(164, 80, 25, 1, pink[3]), ink); p.curve([[168, 74], [166, 80], [168, 86]], cloth);
  part(p, (l) => l.rect(161, 93, 32, 3, wood[4]).rect(164, 96, 3, 15, wood[3]).rect(187, 96, 3, 15, wood[2]), ink);
  still(p, 224, 86, 24, pat, [176, 65], [cu[3], cu[4]]);

  // The perfumer, who has stopped everything for this one.
  p.oval(153, 111, 13, 2, ink);
  part(p, (l) => l.rect(147, 100, 5, 10, pat[0]).rect(154, 100, 5, 10, pat[0]).rect(144, 108, 8, 3, cu[2]).rect(152, 108, 8, 3, cu[2]), ink);
  part(p, (l) => l.poly([[147, 69], [158, 69], [162, 80], [163, 103], [143, 103], [145, 80]], (x) => (x > 157 ? pat[1] : pat[2])).poly([[145, 76], [153, 76], [156, 102], [142, 102]], (x) => (x > 152 ? pink[3] : cloth)).line([[148, 69], [149, 76]], cloth, 2), ink);
  part(p, (l) => l.oval(151, 60, 6, 7, skin).blob([[147, 54], [152, 50], [159, 53], [161, 62], [157, 68], [155, 60], [149, 56]], rose[5]).oval(162, 55, 3.4, 3.4, rose[5]), ink);
  p.line([[146, 59], [148, 60], [149, 59]], ink).rect(143, 61, 2, 2, skin).rect(147, 64, 3, 1, pink[0]).oval(150, 63, 1, 1, pink[2]);
  part(p, (l) => l.line([[156, 74], [152, 84], [141, 72]], pat[3], [7, 6, 4]).oval(140, 70, 2, 2, skin), ink);
  part(p, (l) => l.rect(138, 62, 2, 3, cloth).rect(136, 65, 6, 5, pink[2]).rect(136, 65, 6, 1, pat[6]), ink); p.curve([[139, 59], [141, 56], [139, 53]], pink[3]);

  // This morning's petals.
  const basket = (x, y, n) => { part(p, (l) => { for (let i = 0; i < 16; i++) l.oval(x + 3 + hash(i, x, 1, 1) * (n - 6), y - 1 - hash(i, x, 2, 1) * 6 * Math.sin(Math.PI * (0.15 + 0.7 * hash(i, x, 1, 1))), 2.6, 2, pink[i % 4]); }, ink); part(p, (l) => l.poly([[x, y], [x + n, y], [x + n - 4, y + 13], [x + 4, y + 13]], (u, v) => ((Math.floor(u / 3) + Math.floor((v - y) / 3)) % 2 ? cu[4] : cu[2])).rect(x - 1, y - 1, n + 2, 2, cu[5]), ink); };
  basket(95, 100, 29); basket(238, 99, 24); basket(-6, 98, 22);
  for (const [x, y] of [[127, 113], [88, 112], [148, 113], [170, 112], [181, 114], [201, 113], [232, 113], [20, 113]]) p.dots([[x, y], [x + 1, y], [x + 1, y - 1]], pink[2]);
  return p;
};
