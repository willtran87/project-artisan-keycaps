// Our own: a river town seen from above through flat bars of mist, the way old folding screens show one.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A river town seen from above between bars of mist, with a red bridge and a queue for rice balls.';

const ink = '#2b1d20', earth = ['#8c5329', '#b9793f', '#cb9252', '#dcab6c'], tile = shades('#708f8c'), red = shades('#a8322e'), sea = shades('#1f7f8c'), mistc = ['#f3dfb4', '#e5c188', '#fbf0d3'], paper = '#f6ead0', wood = ['#5a3423', '#7d4b2c', '#a86d40'], skin = '#ecc39b';
const { floor, round, sin } = Math;

/** A house from above: a front wall, a roof that leans back to the right, and a gable at its end. */
function house(p, x, y, wide, roof, { deep = 16, wall = 11, open = null } = {}) {
  const up = round(deep * 0.75);
  part(p, (l) => {
    l.poly([[x + wide, y], [x + wide + deep * 0.9, y - up + 2], [x + wide + deep * 0.9, y - up + wall], [x + wide, y + wall]], wood[1]);
    l.rect(x + 2, y, wide - 2, wall, paper);
    for (let i = x + 2; i < x + wide; i += 6) l.rect(i, y, 1, wall, wood[1]);
    l.rect(x + 2, y + 5, wide - 2, 1, wood[2]).rect(x + 2, y + wall - 1, wide - 2, 1, wood[0]).rect(x + 2, y, wide - 2, 2, wood[0]);
    if (open) l.rect(x + open, y + 1, 7, wall - 1, red[3]).rect(x + open + 3, y + 1, 1, wall - 3, ink).rect(x + open, y + wall - 2, 7, 2, wood[0]);
  }, ink);
  part(p, (l) => {
    l.poly([[x - 3, y + 1], [x + wide + 2, y + 1], [x + wide + deep, y - up], [x + deep - 5, y - up]], roof[4]);
    for (let i = x; i < x + wide; i += 4) l.line([[i, y], [i + deep - 3, y - up]], roof[2]);
    l.line([[x - 3, y + 1], [x + wide + 2, y + 1]], roof[1]).rect(x + deep - 6, y - up - 2, wide + 7, 3, roof[2]).rect(x + deep - 6, y - up - 2, wide + 7, 1, roof[6]);
  }, ink);
}

/** Somebody in town: a robe, a sash and a head. `shade` is the colour of a paper umbrella, seen from above. */
const who = (p, x, y, robe, shade) => { part(p, (l) => l.rect(x - 2, y - 7, 5, 7, robe).rect(x - 2, y - 5, 5, 1, paper).rect(x - 1, y - 10, 3, 3, skin).rect(x - 1, y - 11, 3, 2, ink).rect(x - 1, y, 1, 1, ink).rect(x + 1, y, 1, 1, ink), ink); if (shade) part(p, (l) => l.oval(x + 1, y - 10, 6, 3, shade[4]).line([[x - 5, y - 10], [x + 1, y - 12], [x + 7, y - 10]], shade[5]).line([[x + 1, y - 12], [x + 1, y - 7]], shade[2]).line([[x + 1, y - 12], [x - 3, y - 8]], shade[2]).line([[x + 1, y - 12], [x + 5, y - 8]], shade[2]).dot(x + 1, y - 13, ink), ink); };

/** Trees with flat tops: pads of leaves on a bent stem. */
const tree = (p, x, y, leaf, pads) => { part(p, (l) => l.curve([[x, y], [x - 2, y - 7], [x + 2, y - 14], [x, y - 20]], wood[1], [3, 2]), ink); for (const [a, b, r] of pads) part(p, (l) => l.oval(x + a, y + b, r, r * 0.45, leaf[3]).oval(x + a - 1, y + b - 1, r - 2, r * 0.45 - 1, leaf[4]).line([[x + a - r + 3, y + b - 1], [x + a, y + b - r * 0.4]], leaf[5]), ink); };
const PINE = [[-7, -13, 8], [8, -17, 8], [-1, -24, 9]], MAPLE = [[-7, -15, 9], [7, -17, 9], [0, -25, 9], [0, -18, 8]];

/** Mist: bars [x0, x1, row], joined where they touch. */
const mist = (p, y, bars) => part(p, (l) => {
  for (const [a, b, r] of bars) l.rect(a + 2, y + r * 7, b - a - 4, 8, mistc[0]).rect(a, y + r * 7 + 2, b - a, 4, mistc[0]).rect(a + 1, y + r * 7 + 1, b - a - 2, 6, mistc[0]);
  const was = l.layer().put(l);
  l.each((c, i, j) => { const near = (n) => [[n, 0], [-n, 0], [0, n], [0, -n]].some(([u, v]) => i + u >= 0 && i + u < l.w && j + v >= 0 && j + v < l.h && !was.has(i + u, j + v)); return near(1) ? mistc[2] : near(2) ? mistc[1] : c; });
}, earth[0]);

export default (w, h) => {
  const p = new Pic(w, h, bands([earth[1], earth[2], earth[2], earth[3], earth[3], '#d3b98a', '#b9b793'], (x, y) => (y + x * 0.12) / 140, { soft: 0.7 }));

  // The river, from the far right down to the near left.
  const west = (y) => 158 - y * 0.62 + 5 * sin(y / 15), east = (y) => 214 - y * 0.44 + 5 * sin(y / 19 + 2);
  for (let y = 0; y < h; y++) for (let x = floor(west(y)); x <= east(y); x++) { const a = x - west(y), b = east(y) - x; p.dot(x, y, a < 1 || b < 1 ? ink : a < 4 ? paper : a < 7 || b < 3 ? sea[5] : (x - y * 0.3) % 1 > 2 ? sea[4] : b < 12 ? sea[3] : sea[4]); }
  for (let y = 5; y < h; y += 6) for (let i = 0; i < 4; i++) { const x = round(west(y) + 12 + i * 12 + (y % 12 ? 6 : 0)); if (x + 9 < east(y)) p.curve([[x, y + 1], [x + 2, y - 1], [x + 5, y + 1], [x + 8, y - 1]], i % 2 ? sea[5] : sea[6]); }

  // The far side of town, then the near one.
  tree(p, 118, 34, tile, PINE);
  house(p, 60, 28, 40, tile, { open: 16 });
  house(p, 8, 40, 34, shades('#a86d40'));
  tree(p, 236, 30, red, MAPLE);
  house(p, 196, 46, 44, tile, { open: 24, deep: 18 });
  tree(p, 60, 62, red, MAPLE);
  tree(p, 252, 76, tile, PINE);

  // A boat with sacks of rice.
  part(p, (l) => l.poly([[101, 107], [109, 103], [139, 101], [149, 96], [146, 105], [138, 110], [110, 112]], wood[2]).line([[103, 108], [111, 105], [140, 103], [148, 98]], wood[0]).oval(120, 103, 5, 3, paper).oval(129, 102, 5, 3, paper).oval(125, 98, 5, 3, paper).line([[120, 100], [120, 106]], wood[2]).line([[129, 99], [129, 105]], wood[2]).line([[125, 95], [125, 101]], wood[2]), ink);
  who(p, 141, 101, sea[2]); p.line([[146, 84], [152, 111]], ink);

  // The bridge: a deck, posts, and a rail at each side.
  const arch = (x) => 80 - 15 * sin(((x - 92) / 104) * Math.PI), far = [12, -18];
  for (const x of [112, 143, 174]) part(p, (l) => l.rect(x, round(arch(x)), 3, 25 - round((80 - arch(x)) * 0.1), red[2]), ink);
  part(p, (l) => { for (let x = 92; x <= 196; x++) l.line([[x, arch(x)], [x + far[0], arch(x) + far[1]]], x % 5 ? wood[2] : wood[1], 2); }, ink);
  const rail = (dx, dy) => part(p, (l) => { for (let x = 92; x <= 196; x++) l.rect(x + dx, round(arch(x)) + dy - 8, 1, 2, red[5]).rect(x + dx, round(arch(x)) + dy - 4, 1, 1, red[4]).rect(x + dx, round(arch(x)) + dy - 1, 1, 3, red[3]); for (let x = 92; x <= 196; x += 13) l.rect(x + dx - 1, round(arch(x)) + dy - 11, 3, 13, red[4]).rect(x + dx + 1, round(arch(x)) + dy - 11, 1, 13, red[2]).rect(x + dx - 1, round(arch(x)) + dy - 12, 3, 2, '#e8b65a'); }, ink);
  rail(...far);
  for (const [x, c, u] of [[118, sea[3], null], [133, paper, red], [150, tile[3], null], [164, red[3], tile], [184, '#cf9a4a', sea]]) who(p, x, round(arch(x)) - 6, c, u);
  rail(0, 0);

  // The stall everybody is waiting for, under the sign of the rice ball.
  part(p, (l) => l.rect(12, 74, 38, 24, wood[0]).rect(10, 90, 42, 11, wood[2]).rect(10, 90, 42, 2, earth[3]), ink);
  who(p, 31, 95, sea[3]);
  p.rect(10, 90, 42, 11, wood[2]).rect(10, 90, 42, 2, earth[3]); for (let x = 16; x < 50; x += 8) p.rect(x, 92, 1, 9, wood[1]);
  const ball = (x, y, n) => part(p, (l) => l.blob([[x, y - n], [x + n * 0.95, y + n * 0.6], [x, y + n * 0.8], [x - n * 0.95, y + n * 0.6]], paper).rect(x - n * 0.35, y + n * 0.1, n * 0.8, n * 0.8, ink), ink);
  for (const x of [16, 23, 41, 47]) ball(x, 87, 3.4);
  part(p, (l) => { for (let i = 0; i < 8; i++) l.poly([[8 + i * 6, 78], [14 + i * 6, 78], [16 + i * 5, 68], [11 + i * 5, 68]], i % 2 ? paper : red[4]).rect(8 + i * 6, 78, 6, 3 + (i % 2), i % 2 ? paper : red[3]); }, ink);
  p.line([[31, 58], [31, 68]], ink); ball(31, 54, 11);
  for (const [i, c] of [red[3], tile[3], '#cf9a4a', sea[2], red[2]].entries()) who(p, 60 + i * 9, 102 - round(i * 1.2), c, i === 2 ? sea : null);
  // And a dog, which has worked out where the queue ends.
  part(p, (l) => l.rect(72, 108, 7, 3, paper).rect(78, 105, 4, 4, paper).rect(72, 111, 1, 2, paper).rect(78, 111, 1, 2, paper).line([[71, 108], [70, 105]], paper).dot(78, 104, paper), ink).dot(80, 106, ink); p.dot(80, 106, ink);

  // A well and a cart on the far bank.
  part(p, (l) => l.poly([[206, 88], [232, 86], [236, 92], [210, 95]], wood[2]).oval(214, 85, 6, 4, paper).oval(225, 84, 6, 4, paper).line([[232, 88], [246, 84]], wood[1], 2), ink);
  part(p, (l) => l.ring(217, 96, 6, 6, wood[0], 0, 2).line([[211, 96], [223, 96]], wood[1]).line([[217, 90], [217, 102]], wood[1]), ink);
  who(p, 248, 94, sea[3]);

  // The mist comes last, over everything.
  mist(p, -5, [[-9, 60, 0], [-9, 38, 1], [96, 172, 0], [120, 200, 1], [232, 270, 0]]);
  mist(p, 44, [[-9, 14, 0], [-9, 22, 1]]);
  mist(p, 52, [[212, 270, 0], [190, 244, 1], [232, 270, 2]]);
  mist(p, 101, [[154, 236, 0], [-9, 46, 1], [132, 270, 1]]);
  // Three cranes on their way over.
  for (const [x, y] of [[163, 24], [180, 16], [185, 30]]) part(p, (l) => l.line([[x - 6, y + 1], [x + 6, y - 1]], paper, 2).poly([[x - 1, y], [x + 3, y], [x - 3, y - 7]], paper).poly([[x - 1, y], [x + 3, y], [x + 1, y + 6]], paper).dot(x - 3, y - 7, ink).dot(x - 7, y + 1, ink).dot(x + 6, y - 1, red[4]), ink);
  return p;
};
