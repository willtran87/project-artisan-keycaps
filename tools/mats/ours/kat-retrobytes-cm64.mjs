// Our own: a home computer late at night, and the little monsters who load its games.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Little monsters carry a cassette across a desk to the tape deck of an old home computer at night.';

const black = '#0b0b0c', ink = '#050507', red = shades('#d81012'), amber = shades('#f4ae07'), green = shades('#3f9e45'), blue = shades('#2b7fb0'), beige = shades('#cbbd9c'), dark = shades('#3a363d'), desk = shades('#4a332c'), white = '#f3ecd8';

/** Four monsters, row by row. Letters: c colour, l light, d dark, w white, i a line. */
const art = (rows) => rows.split('/').join('\n');
const HORNS = art('.ii.........ii./ilwi.......iwdi/ilcciiiiiiiccdi/.illccccccccdi./.ilcwwccwwccdi./ilccwiccwiccddi/ilcccccccccccdi/'
  + 'ilcciiiiiiiccdi/ilcciwiwiwiccdi/.icccccccccddi./.iccccccccdddi./..icdiiiiicdi../..iii.....iii..');
const EYE = art('....iiiiii..../..iilccccdii../.illccccccddi./.ilccwwwwccdi./ilccwwwwwwcddi/ilccwwiiwwcddi/ilccwwiiwwcddi/'
  + 'ilcccwwwwccddi/.ilccccccccdi./.ilcciiiiccdi./.ilccccccccdi./.icccccccdddi./..icdiiiicdi../..iiii..iiii..');
const TOAD = art('..iii.......iii../.iwwwi.....iwwwi./.iwiwi.....iwiwi./.iwwwiiiiiiiwwwi./.ilcccccccccccdi./ilcccccccccccccdi/iccciiiiiiiiiccdi/'
  + 'icccciwwiwwiccddi/iccccciiiiicccddi/.icccccccccccddi./.iccccccccccdddi./..icdi.....icdi../..iiii.....iiii..');
const TUFT = art('.....i...i...../....ili.ici..../..i.iliiici.i../.iliilcccdiidi./.ilclccccccddi./ilccccccccccddi/ilccwwccwwcccdi/'
  + 'ilcciwcciwcccdi/ilcccccccccccdi/.icccciiicccdi./.iccccccccccdi./..icdiiiiicdi../..iii.....iii..');
const monster = (p, x, y, art, t, flip = false) => p.stamp(x, y, art, { c: t[4], l: t[6], d: t[2], w: white, i: ink }, { flip });

export default (w, h) => {
  // A dark wall with the light of the television on it.
  const p = new Pic(w, h, bands(['#1d3a52', '#173045', '#132536', '#101a26', '#0d1118', black], (x, y) => Math.hypot((x - 44) / 175, (y - 46) / 118), { soft: 0.5 }));

  // A shelf with tapes, boxes and a lamp that is off.
  part(p, (l) => l.rect(108, 38, 146, 3, desk[3]).rect(108, 38, 146, 1, desk[5]).rect(120, 41, 3, 5, desk[1]).rect(238, 41, 3, 5, desk[1]), ink);
  const spine = [dark[4], blue[3], dark[5], amber[3], dark[3], dark[4], red[3], dark[5], green[3], dark[4], dark[3], blue[2], dark[5], dark[4]];
  part(p, (l) => spine.forEach((c, i) => { const x = 116 + i * 5, high = 17 + (i % 3 === 1 ? 2 : 0); l.rect(x, 38 - high, 4, high, c).rect(x + 1, 38 - high + 4, 2, 5, beige[4]).rect(x + 4, 38 - high, 1, high, ink); }), ink);
  part(p, (l) => l.poly([[190, 18], [194, 17], [200, 37], [195, 38]], red[3]).line([[190, 18], [195, 37]], red[5]), ink);
  part(p, (l) => l.rect(208, 26, 34, 12, dark[4]).rect(208, 26, 34, 3, dark[5]).rect(213, 31, 10, 4, white).rect(214, 32, 7, 1, dark[3]).rect(210, 17, 28, 9, blue[2]).rect(210, 17, 28, 2, blue[3]).rect(216, 21, 8, 3, white), ink);

  // The desk.
  p.rect(0, 82, w, h, bands([desk[4], desk[3], desk[3], desk[2]], (x, y) => (y - 82) / 34 + Math.max(0, x - 60) / 330, { soft: 0.5 })).rect(0, 82, w, 1, desk[5]);
  for (const [x, y, n] of [[4, 101, 40], [60, 110, 34], [118, 88, 30], [150, 112, 44], [206, 95, 48], [226, 109, 30], [90, 98, 16]]) p.rect(x, y, n, 1, desk[2]);

  // The television, with a game on it that somebody left running.
  p.oval(46, 87, 44, 4, desk[1]);
  p.line([[32, 16], [16, 1]], dark[5]).line([[38, 16], [58, -1]], dark[5]);
  part(p, (l) => l.rect(10, 17, 74, 66, beige[3]).rect(10, 17, 74, 3, beige[5]).rect(10, 17, 2, 66, beige[4]).rect(82, 19, 2, 64, beige[2]).rect(10, 79, 74, 4, beige[2]).rect(28, 14, 14, 3, dark[4]).rect(16, 83, 8, 3, dark[2]).rect(70, 83, 8, 3, dark[2]), ink);
  const glass = part(p, (l) => l.poly([[18, 24], [62, 24], [65, 27], [66, 32], [66, 68], [65, 72], [62, 75], [18, 75], [15, 72], [14, 68], [14, 32], [15, 27]], blue[3]), ink), on = (x, y) => glass.has(x, y);
  // The game: a small boat, a moon, and something large under the boat.
  const tv = p.layer().all(blue[1]);
  tv.rect(50, 28, 8, 8, amber[5]).rect(48, 30, 12, 4, amber[5]);
  for (const [x, y] of [[20, 30], [30, 38], [40, 29], [18, 44], [62, 42], [45, 40]]) tv.rect(x, y, 2, 2, white);
  for (let x = 12; x < 70; x += 8) tv.rect(x, 54, 4, 2, blue[5]).rect(x, 56, 8, 24, blue[4]);
  tv.rect(24, 50, 16, 2, red[4]).rect(26, 52, 12, 4, red[4]).rect(32, 38, 2, 12, white).rect(34, 40, 6, 8, white).rect(28, 44, 4, 4, white);
  tv.rect(30, 64, 26, 10, green[4]).rect(34, 62, 18, 2, green[5]).rect(56, 60, 4, 6, green[4]).rect(60, 58, 4, 12, green[4]).rect(34, 66, 4, 4, white).rect(34, 66, 2, 2, ink).rect(30, 72, 10, 2, white);
  p.put(tv, 0, 0, { only: (x, y) => on(x, y) && p.get(x, y) !== ink });
  p.line([[18, 40], [18, 29], [21, 27], [28, 27]], white);
  part(p, (l) => l.oval(74, 31, 4, 4, dark[4]).rect(74, 28, 1, 4, white), ink); part(p, (l) => l.oval(74, 44, 4, 4, dark[4]).rect(75, 44, 3, 1, white), ink);
  for (let y = 54; y < 74; y += 3) p.rect(70, y, 9, 1, beige[1]);

  // The computer: a wedge with its keys on the slope.
  p.oval(142, 92, 58, 4, desk[1]);
  part(p, (l) => {
    l.poly([[100, 53], [186, 53], [196, 84], [90, 84]], beige[4]).rect(90, 84, 107, 7, beige[2]).rect(90, 84, 107, 1, beige[1]).rect(101, 53, 85, 2, beige[5]);
    l.rect(106, 57, 30, 1, beige[2]).rect(106, 59, 30, 1, beige[2]).rect(176, 57, 6, 2, red[4]);
    [[104, 63, 11], [103, 68, 11], [102, 73, 11], [118, 78, 1]].forEach(([x, y, n], j) => { for (let i = 0; i < n; i++) { const wide = j === 3 ? 40 : 5, a = x + i * 6 + (j % 2) * 2; l.rect(a, y, wide, 4, dark[1]).rect(a, y, wide, 3, dark[4]).rect(a, y, wide, 1, dark[5]); } });
    [red, amber, green, blue].forEach((c, j) => l.rect(178 + Math.round(j * 0.7), 63 + j * 5, 8, 4, c[2]).rect(178 + Math.round(j * 0.7), 63 + j * 5, 8, 3, c[4]).rect(178 + Math.round(j * 0.7), 63 + j * 5, 8, 1, c[5]));
  }, ink);

  // The tape deck, open and waiting, and its lead.
  p.curve([[196, 76], [203, 80], [206, 74], [212, 78]], ink, 2);
  p.oval(232, 97, 27, 4, desk[1]);
  part(p, (l) => l.poly([[214, 52], [250, 52], [252, 72], [212, 72]], dark[4]).line([[214, 52], [250, 52]], dark[6]).poly([[219, 56], [245, 56], [246, 69], [218, 69]], blue[1]).line([[222, 66], [230, 58]], blue[4]).line([[226, 66], [234, 58]], blue[4]), ink);
  part(p, (l) => {
    l.poly([[212, 73], [252, 73], [256, 90], [208, 90]], dark[5]).rect(208, 90, 49, 6, dark[3]).rect(208, 90, 49, 1, dark[2]).poly([[218, 75], [246, 75], [248, 83], [216, 83]], ink).rect(226, 78, 3, 3, white).rect(236, 78, 3, 3, white);
    for (let i = 0; i < 5; i++) l.rect(213 + i * 8, 85, 7, 4, i ? beige[4] : red[4]).rect(213 + i * 8, 88, 7, 1, i ? beige[2] : red[2]);
  }, ink);

  // The night shift. Four carry, one gives directions, and two would rather watch the game.
  p.oval(136, 113, 42, 2, desk[1]).oval(203, 112, 10, 2, desk[1]).oval(31, 112, 10, 2, desk[1]);
  monster(p, 97, 101, TOAD, green); monster(p, 116, 101, HORNS, red); monster(p, 133, 100, EYE, amber); monster(p, 150, 101, TUFT, blue);
  part(p, (l) => l.rect(102, 80, 60, 20, amber[4]).rect(102, 80, 60, 1, amber[5]).rect(102, 80, 1, 20, amber[5]).rect(106, 83, 52, 11, white).rect(106, 83, 52, 2, red[4]).rect(116, 87, 32, 6, dark[3]).rect(120, 88, 4, 4, white).rect(140, 88, 4, 4, white).rect(127, 88, 10, 4, dark[5]).poly([[114, 100], [118, 95], [146, 95], [150, 100]], amber[2]), ink);
  monster(p, 196, 99, HORNS, blue, true);
  monster(p, 64, 4, EYE, red);
  monster(p, 24, 99, TUFT, amber);
  return p;
};
