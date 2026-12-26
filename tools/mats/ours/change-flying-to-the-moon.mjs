// Our own: the back of the moon palace on washing day.
import { Pic, bands, hash, mix } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Rabbits pounding, sweeping and hanging out red and teal silk on the moon, with the earth far off.';

const night = ['#141829', '#1f2438', '#2b2d4b', '#3d2f55', '#54305a', '#7a4a77'], moon = ['#5f7788', '#8ba3b0', '#abc0ca', '#cfdde2', '#e6eef0', '#fbfdfc'], teal = ['#1c5d64', '#2c7f85', '#3f9ea3', '#7cc7c6'], red = ['#7c1f22', '#c23a2c', '#e36a4d'], gold = ['#a9733a', '#dba651', '#f5d58c'], ink = '#141829', blush = '#e9a6a6';

/** A rabbit on its hind legs, its feet at x, y. `side` is which way it looks, `arms` where its paws go, `scarf` its colour. */
function rabbit(p, x, y, k, side, arms, scarf) {
  const X = (v) => x + side * v * k, Y = (v) => y + v * k, [w, s] = [moon[5], moon[3]];
  part(p, (l) => l.oval(X(-7), Y(-4), 2.4 * k, 2.4 * k, w).blob([[X(-6), Y(0)], [X(-7), Y(-7)], [X(-3), Y(-14)], [X(3), Y(-14)], [X(5), Y(-7)], [X(5), Y(0)]], w).each((c, u, v) => (u > x + 2 * k ? s : c)).oval(X(4), Y(-0.7), 4 * k, 1.3 * k, w), ink);
  part(p, (l) => l.blob([[X(-2), Y(-20)], [X(-6), Y(-29)], [X(-4), Y(-31)], [X(0), Y(-22)]], s).blob([[X(0), Y(-20)], [X(0), Y(-31)], [X(3), Y(-31)], [X(4), Y(-21)]], w).line([[X(1.6), Y(-28)], [X(1.8), Y(-22)]], blush), ink);
  part(p, (l) => l.oval(X(2), Y(-17.5), 5.6 * k, 4.6 * k, w).each((c, u, v) => (v > Y(-15) ? s : c)), ink);
  p.rect(Math.round(X(4)), Math.round(Y(-18.5)), 1, 2, ink).rect(Math.round(X(5.2)) - (side < 0 ? 1 : 0), Math.round(Y(-15.8)), 2, 1, blush);
  part(p, (l) => l.line([[X(-3), Y(-12.6)], [X(4), Y(-12.6)]], scarf, 2.6), ink);
  for (const [i, j] of arms) part(p, (l) => l.line([[X(0), Y(-9.5)], [i, j]], w, 3), ink);
}

/** A length of silk on the line, blown a little to one side. */
function silk(p, x, y, b, long, c, blow = 4) { part(p, (l) => { for (let j = 0; j < long; j++) { const s = Math.round(blow * (j / long) ** 1.5 + Math.sin(j / 6 + x) * 1.2 * (j / long)); for (let i = 0; i < b; i++) l.dot(x + s + i, y + j, (i + Math.floor(j / 9)) % 6 === 4 ? c[0] : i % 6 === 1 ? c[2] : c[1]); } }, ink); }

export default (w, h) => {
  const p = new Pic(w, h, bands([night[1], night[1], night[2], night[3], night[4]], (x, y) => (y + 0.0012 * (x - 130) ** 2) / 84, { soft: 0.6 }));
  stars(p, 120, ['#8f93b8', moon[4], '#5e5f86'], 21, (x, y) => y < 76 && Math.hypot(x - 128, y - 25) > 24);
  // The earth, with one side of it asleep.
  p.oval(128, 25, 21, 21, mix(night[2], teal[1], 0.4)); const globe = p.layer().oval(128, 25, 18, 18, teal[2]);
  const land = p.layer().blob([[112, 14], [122, 9], [130, 13], [127, 20], [120, 22], [117, 29], [111, 24]], moon[3]).blob([[128, 26], [137, 22], [143, 27], [139, 36], [132, 41], [129, 34]], moon[3]).blob([[136, 11], [142, 15], [140, 19], [134, 16]], moon[3]);
  globe.each((c, x, y) => { const d = Math.hypot(x - 121, y - 19); return d > 25 ? teal[0] : land.has(x, y) ? (d > 20 ? moon[1] : moon[3]) : (y === 17 || y === 32) && (x * 3) % 17 < 9 ? moon[4] : d > 20 ? teal[1] : c; }).outline(ink); p.put(globe);

  // The moon itself: far rims, then the ground with its craters.
  p.blob([[-10, 90], [10, 74], [40, 78], [74, 72], [110, 79], [150, 74], [190, 78], [226, 71], [270, 78], [270, 100], [-10, 100]], moon[0]);
  p.blob([[-10, 96], [30, 82], [90, 80], [140, 78], [200, 80], [270, 84], [270, 130], [-10, 130]], bands([moon[4], moon[3], moon[3], moon[2], moon[1]], (x, y) => (y - 78) / 38, { soft: 0.6 }));
  const crater = (x, y, r) => p.oval(x, y, r, r * 0.3, moon[1]).oval(x, y + 1, r - 2, r * 0.3 - 1, moon[2]).curve([[x - r, y + 1], [x, y + r * 0.34 + 1], [x + r, y + 1]], moon[5]);
  crater(82, 87, 9); crater(150, 85, 7); crater(48, 109, 12); crater(126, 108, 15); crater(196, 111, 13); crater(170, 95, 6); crater(8, 98, 8);

  // The palace: two roofs with their corners up, red posts, and lights on.
  part(p, (l) => l.poly([[178, 88], [260, 88], [260, 98], [172, 98]], moon[4]).rect(172, 93, 90, 1, moon[2]).rect(176, 88, 90, 1, moon[5]).poly([[210, 88], [230, 88], [236, 98], [204, 98]], moon[2]), ink);
  for (let y = 90; y < 98; y += 2) p.line([[210 - (y - 88) * 0.5, y], [230 + (y - 88) * 0.5, y]], moon[4]);
  part(p, (l) => l.rect(186, 60, 76, 28, night[4]).rect(186, 60, 76, 4, teal[1]).rect(186, 60, 76, 1, gold[1]), ink);
  for (const x of [192, 204, 236, 248]) p.rect(x, 67, 9, 18, gold[2]).rect(x + 4, 67, 1, 18, red[0]).rect(x, 72, 9, 1, red[0]).rect(x, 78, 9, 1, red[0]).rect(x - 1, 66, 11, 1, red[0]);
  p.rect(214, 65, 19, 23, red[0]).rect(216, 67, 15, 21, gold[2]).rect(223, 67, 1, 21, gold[0]).poly([[216, 67], [231, 67], [231, 71], [216, 71]], gold[1]);
  for (const x of [187, 211, 233, 256]) part(p, (l) => l.rect(x, 60, 3, 28, red[1]).rect(x, 60, 1, 28, red[2]), ink);
  const roof = (x0, x1, y, high, lift) => part(p, (l) => { const m = (x0 + x1) / 2; l.poly([[x0 - 4, y - lift], [x0 + 4, y - 3], [x0 + high * 1.1, y - high * 0.6], [x0 + high * 1.6, y - high], [x1 - high * 1.6, y - high], [x1 - high * 1.1, y - high * 0.6], [x1 - 4, y - 3], [x1 + 4, y - lift], [x1 - 1, y + 2], [x0 + 1, y + 2]], teal[2]); l.each((c, x, yy) => ((x - m + Math.round((yy - y) * (x - m) * 0.008)) % 4 === 0 ? teal[1] : yy > y ? teal[0] : x < m - (x1 - x0) * 0.2 ? teal[3] : c)); l.rect(x0 + high * 1.5, y - high - 2, x1 - x0 - high * 3, 3, gold[1]).rect(x0 + high * 1.5, y - high - 2, x1 - x0 - high * 3, 1, gold[2]); for (const x of [x0 + high * 1.5 - 1, x1 - high * 1.5 - 1]) l.rect(x, y - high - 5, 3, 5, gold[1]); }, ink);
  part(p, (l) => l.rect(204, 34, 40, 14, night[4]), ink); for (const x of [208, 217, 226, 235]) p.rect(x, 37, 6, 9, gold[2]).rect(x + 3, 37, 1, 9, red[0]).rect(x, 41, 6, 1, red[0]);
  roof(174, 272, 60, 13, 9); roof(194, 254, 34, 14, 8);
  for (const x of [181, 263]) p.rect(x, 60, 1, 4, ink);
  part(p, (l) => l.oval(181, 67, 4, 4, red[1]).oval(180, 66, 1, 2, red[2]).rect(179, 63, 4, 1, gold[1]).rect(179, 71, 4, 1, gold[1]).rect(181, 72, 1, 4, gold[1]), ink);

  // The cinnamon tree, gold with flowers, and the ground gold under it.
  p.oval(26, 101, 28, 4, moon[1]); for (let i = 0; i < 22; i++) p.rect(4 + Math.floor(hash(i, 1, 1, 3) * 44), 98 + Math.floor(hash(i, 2, 1, 3) * 7), 2, 1, gold[i % 3]);
  part(p, (l) => l.line([[22, 102], [25, 84], [20, 66], [24, 48]], night[5], [10, 7, 6, 5]).line([[22, 70], [38, 54], [46, 42]], night[5], [5, 3]).line([[22, 64], [10, 50]], night[5], [4, 3]).each((c, x, y) => (x > 24 && y > 60 && x < 30 ? night[4] : c)), ink);
  for (const [x, y, r] of [[8, 42, 13], [48, 34, 15], [26, 22, 17], [34, 44, 11]]) { part(p, (l) => { for (const [a, b] of round7(x, y, r)) l.oval(a, b, r * 0.5, r * 0.42, gold[1]); l.oval(x, y, r * 0.75, r * 0.6, gold[1]); l.each((c, u, v) => { const d = (u - x) * 0.5 + (v - y); return d < -r * 0.35 ? gold[2] : d > r * 0.35 ? gold[0] : c; }); }, ink); for (let i = 0; i < 9; i++) { const u = Math.round(x + (hash(i, x, 4, 1) - 0.5) * r * 1.5), v = Math.round(y + (hash(i, x, 5, 1) - 0.5) * r); p.rect(u, v, 2, 1, i % 2 ? gold[2] : gold[0]).dot(u, v + 1, i % 2 ? gold[2] : gold[0]); } }

  // The line from the tree to the palace, and what hangs on it.
  p.curve([[44, 50], [90, 58], [140, 59], [187, 54]], moon[4]);
  silk(p, 56, 53, 12, 15, red, 4); silk(p, 88, 58, 12, 13, teal, 3); silk(p, 110, 59, 10, 16, red, 4); silk(p, 145, 59, 13, 18, teal, 4); silk(p, 164, 58, 8, 14, red, 3);

  // Two at the mortar, taking turns.
  p.oval(108, 112, 42, 3, moon[1]);
  part(p, (l) => l.line([[96, 98], [70, 78]], gold[0], 2).poly([[66, 70], [74, 75], [69, 84], [61, 79]], gold[1]).poly([[66, 70], [74, 75], [73, 77], [64, 73]], gold[2]), ink);
  rabbit(p, 82, 110, 1.15, 1, [[92, 95], [95, 99]], red[1]);
  part(p, (l) => l.poly([[97, 94], [120, 94], [117, 104], [120, 111], [97, 111], [100, 104]], moon[1]).poly([[113, 94], [120, 94], [117, 104], [120, 111], [112, 111]], moon[0]).rect(96, 93, 25, 3, moon[3]).rect(98, 91, 21, 3, moon[5]), ink);
  part(p, (l) => l.line([[132, 97], [112, 84]], gold[0], 2).poly([[106, 80], [115, 80], [115, 92], [106, 92]], gold[1]).rect(106, 80, 2, 12, gold[2]), ink);
  rabbit(p, 136, 110, 1.15, -1, [[121, 90], [128, 95]], teal[2]);

  // A basket still to do. One sweeps, and one has done enough.
  part(p, (l) => l.poly([[42, 99], [61, 99], [58, 111], [45, 111]], gold[1]).each((c, x, y) => ((x + y) % 4 && (x - y + 200) % 4 ? c : gold[0])).blob([[42, 99], [46, 93], [53, 94], [61, 99]], red[1]).line([[45, 97], [50, 95]], red[2]).poly([[54, 97], [62, 98], [60, 107], [57, 105]], teal[2]), ink);
  p.oval(172, 112, 16, 2, moon[1]); part(p, (l) => l.line([[178, 82], [184, 105]], gold[0], 2).poly([[181, 103], [187, 102], [193, 112], [180, 113]], gold[1]), ink); p.line([[184, 105], [186, 111]], gold[0]).line([[186, 105], [189, 111]], gold[0]);
  rabbit(p, 169, 112, 0.95, 1, [[180, 99], [181, 103]], red[1]);
  for (const [x, y] of [[196, 109], [199, 106], [202, 111], [205, 108]]) p.rect(x, y, 2, 1, moon[5]);
  p.oval(236, 112, 18, 2, moon[1]);
  part(p, (l) => l.blob([[222, 112], [221, 105], [227, 101], [238, 101], [248, 103], [252, 109], [250, 113]], moon[5]).each((c, x, y) => (y > 108 || x > 247 ? moon[3] : c)).oval(252, 109, 2, 2, moon[5]), ink);
  part(p, (l) => l.oval(225, 107, 6, 5, moon[5]).blob([[226, 103], [233, 99], [240, 100], [239, 103], [230, 106]], moon[5]).line([[231, 103], [237, 101]], blush), ink); p.line([[221, 107], [223, 107]], ink).dot(219, 109, blush);
  return p;
};
/** Seven points round a clump of leaves. */
const round7 = (x, y, r) => Array.from({ length: 7 }, (_, i) => [x + r * 0.75 * Math.cos(i * 0.9), y + r * 0.5 * Math.sin(i * 0.9)]);
