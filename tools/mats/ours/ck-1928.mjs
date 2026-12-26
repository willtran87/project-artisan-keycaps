// Our own: a picture palace in 1928, with a river steamer on the screen and a hat in front of it.
import { Pic, bands } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A picture palace with a river steamer on the screen, a pianist, and a lady who kept her hat on.';

const g = ['#14161d', '#21232b', '#2f3038', '#404148', '#5c5d66', '#7f7f88', '#9d9ca5', '#b7b6bc', '#d0d0d8', '#ecebf0'], lamp = '#fbf7e6';
const { sin, abs, PI, round, floor } = Math;

/** The film: a stern wheeler from behind, going away up the river. */
function film(w, h) {
  const f = new Pic(w, h, bands([g[9], g[8]], (x, y) => (y - 10) / 44, { soft: 0.7 }));
  hills(f, 45, 6, 26, g[7], 3);
  f.rect(0, 51, w, h, bands([g[9], g[8], g[7]], (x, y) => (y - 51) / 26, { soft: 0.6 }));
  // Willows on both banks, the near ones darker.
  f.blob([[60, 52], [88, 49], [106, 52], [98, 58], [84, 64], [60, 68]], g[4]).blob([[200, 51], [178, 49], [160, 52], [170, 57], [184, 62], [200, 66]], g[4]);
  for (const [x, foot, r, c] of [[110, 52, 6, 6], [165, 52, 6, 6], [98, 53, 10, 5], [174, 52, 9, 5], [80, 57, 15, 4], [188, 56, 13, 4]]) {
    f.rect(x - 1, foot - r, 2, r + 1, g[c - 2]).blob([[x - r, foot - r * 0.5], [x - r * 0.9, foot - r * 1.4], [x - r * 0.2, foot - r * 1.9], [x + r * 0.8, foot - r * 1.5], [x + r, foot - r * 0.4], [x + r * 0.5, foot - r * 0.8], [x, foot - r * 0.4], [x - r * 0.5, foot - r * 0.8]], g[c - 1]);
    f.oval(x - r * 0.3, foot - r * 1.35, r * 0.5, r * 0.35, g[c]); for (let i = -r + 2; i < r - 1; i += 3) f.rect(x + i, foot - r * 0.8 - abs(i) * 0.15, 1, r * (i % 2 ? 0.6 : 0.45), g[i < 0 ? c : c - 1]);
  }
  // Smoke out of both chimneys, all of it going the same way.
  for (const [X, k] of [[126, 1], [150, 0.8]]) for (const [x, y, r] of [[-1, 19, 2], [-4, 17, 3], [-10, 15, 4], [-18, 14, 5]]) f.oval(X + x * k, y, r * 1.3, r * 0.7, g[6]).oval(X + x * k - 1, y - 1, r, r * 0.4, g[7]);
  // The wake, then the boat: chimneys, the pilot's house, two decks, and the wheel at the back.
  f.poly([[122, 64], [154, 64], [170, 80], [106, 80]], g[9]);
  for (const x of [126, 150]) part(f, (l) => l.rect(x - 1, 22, 3, 14, g[3]).rect(x - 1, 22, 1, 14, g[5]).rect(x - 2, 20, 5, 2, g[4]), g[0]);
  part(f, (l) => {
    l.rect(134, 24, 9, 6, g[9]).rect(135, 26, 7, 2, g[3]).rect(133, 23, 11, 1, g[5]).rect(130, 30, 17, 6, g[9]);
    for (let x = 132; x < 146; x += 4) l.rect(x, 32, 2, 3, g[3]);
    l.rect(120, 38, 37, 11, g[7]).rect(117, 36, 43, 2, g[9]).rect(118, 47, 41, 2, g[9]);
    for (let x = 119; x < 159; x += 6) l.rect(x, 38, 1, 9, g[9]).rect(x + 1, 44, 5, 1, g[9]);
    for (let x = 124; x < 152; x += 6) l.rect(x, 39, 2, 5, g[3]);
    l.rect(120, 49, 37, 14, g[2]).rect(121, 49, 3, 13, g[8]).rect(153, 49, 3, 13, g[8]);
    for (const [y, n, c] of [[50, 1, 6], [52, 2, 7], [55, 3, 8], [59, 3, 7], [63, 2, 6]]) l.rect(126, y, 25, n, g[c]).rect(126, y + n, 25, 1, g[1]);
    l.rect(130, 49, 1, 16, g[4]).rect(138, 49, 1, 16, g[4]).rect(146, 49, 1, 16, g[4]);
  }, g[0]);
  // Spray at its foot, and rings on the water.
  for (const [x, r] of [[122, 3], [128, 4], [135, 4], [142, 5], [149, 4], [155, 3]]) f.oval(x, 67, r, r * 0.6, g[9]);
  f.line([[116, 69], [124, 70], [132, 69], [140, 71], [148, 69], [161, 70]], g[7]).curve([[112, 73], [124, 75], [138, 73], [152, 75], [166, 73]], g[7]);
  // Scratches: it has been round the country.
  return f.rect(101, 10, 1, 24, g[9]).rect(170, 28, 1, 16, g[9]);
}

export default (w, h) => {
  const p = new Pic(w, h, g[1]);
  // The arch round the screen, in steps.
  for (const [i, c] of [g[2], g[4], g[2], g[5], g[3], g[0]].entries()) p.rect(52 + i * 3, i * 2, w - 104 - i * 6, 96, c);
  for (let x = 54; x < w - 54; x += 8) p.rect(x, 84, 5, 12, g[3]);
  p.put(film(w, h), 0, 0, { only: (x, y) => x > 70 && x < 189 && y > 10 && y < 75 && !(abs(x - 129.5) + abs(y - 42.5) > 88) });
  // The stage, with a row of footlights.
  p.rect(48, 79, w - 96, 5, g[5]).rect(48, 79, w - 96, 1, g[7]).rect(48, 84, w - 96, 1, g[0]);
  for (let x = 72; x < 190; x += 13) p.rect(x, 77, 6, 2, lamp).rect(x + 1, 76, 4, 1, g[8]).rect(x, 79, 6, 1, g[2]);

  // Curtains, tied back.
  const edge = (y) => (y < 62 ? 68 - 38 * sin((y / 62) * PI * 0.5) ** 1.5 : 30 + 9 * sin(((y - 62) / 40) * PI * 0.5));
  for (const flip of [false, true]) {
    const l = p.layer();
    for (let y = 0; y < 104; y++) for (let x = 0; x < edge(y); x++) { const t = (x / edge(y)) * 7, f = t - floor(t); l.dot(x, y, g[f < 0.14 ? 0 : f < 0.36 ? 4 : f < 0.5 ? 5 : f < 0.76 ? 3 : 2]); }
    l.line(Array.from({ length: 104 }, (_, y) => [round(edge(y)), y]), g[0]);
    l.poly([[0, 57], [30, 60], [30, 65], [0, 63]], g[7]).line([[0, 63], [30, 66]], g[0]).line([[0, 56], [30, 59]], g[0]).rect(26, 65, 5, 4, g[7]).rect(25, 69, 7, 8, g[6]).rect(27, 69, 1, 8, g[4]).rect(30, 69, 1, 8, g[4]);
    p.put(l, 0, 0, { flip });
  }
  // The valance along the top.
  for (let x = 0; x < w; x++) { const low = round(5 + 7 * abs(sin((PI * x) / 26))), f = (x % 26) / 26; for (let y = 0; y <= low; y++) p.dot(x, y, y === low ? g[0] : y > low - 3 ? (x % 2 ? g[7] : g[5]) : (x + (f < 0.5 ? y : -y) + 260) % 7 < 2 ? g[2] : g[4]); }

  // The piano and the one who plays it.
  part(p, (l) => l.rect(8, 68, 26, 34, g[3]).rect(8, 66, 28, 3, g[5]).rect(11, 72, 17, 8, g[2]).rect(30, 82, 14, 3, g[4]).rect(32, 81, 13, 1, g[9]).rect(39, 85, 3, 17, g[3]).poly([[29, 71], [32, 71], [35, 80], [32, 80]], g[9]), g[0]);
  part(p, (l) => l.rect(17, 58, 2, 8, g[5]).poly([[14, 53], [23, 53], [27, 60], [11, 60]], lamp).rect(11, 60, 17, 1, g[7]), g[0]);
  part(p, (l) => l.blob([[52, 74], [60, 77], [62, 90], [60, 98], [50, 98], [50, 84]], g[2]).line([[54, 78], [49, 85], [42, 81]], g[2], 3).rect(41, 79, 3, 2, g[8]).oval(54, 67, 5, 5.5, g[8]).poly([[49, 65], [51, 60], [58, 60], [61, 66], [59, 71], [57, 66]], g[1]).rect(48, 67, 1, 2, g[8]).rect(51, 67, 1, 1, g[0]).rect(52, 73, 4, 2, g[9]), g[0]);

  // The front rows, only the tops of them.
  for (const [x, r, c] of [[76, 4, 2], [90, 4, 3], [104, 4, 1], [119, 4, 3], [131, 4, 2], [146, 4, 1], [160, 4, 3], [196, 4, 2], [210, 4, 3]]) part(p, (l) => l.oval(x, 90, r, 5, g[c]).poly([[x - 9, 104], [x - 7, 96], [x + 7, 96], [x + 9, 104]], g[c]).each((v, u, y) => (!l.has(u, y - 1) ? g[6] : v)), g[0]);

  // The back row, from behind, with the light of the screen on their edges. Letters: h hair or felt, d its shade, n neck, c collar, b band, l light.
  const HEADS = {
    bowler: `
.......lllllll.......
.....llhhhhhhhll.....
....lhhhhhhhhhhhl....
....hhhhhhhhhhhhd....
....hhhhhhhhhhhhd....
....bbbbbbbbbbbbb....
.lllllllllllllllllll.
..ddddddddddddddddd..
....ehhhhhhhhhhhe....
....enhhhhhhhhhne....
.....nnnnnnnnnnn.....
......nnnnnnnnd......
......nnnnnnnnd......
.....ccccccccccc.....`,
    cloche: `
.......lllllll.......
.....llhhhhhhhll.....
....lhhhhhhhhhhhl....
...lhhhhhhhhhhhhhl...
...hhhhhhhhhhhhhhd...
...hhhhhhhhhhhhbbb...
...bbbbbbbbbbbbblb...
...bbbbbbbbbbbbbbb...
..lhhhhhhhhhhhhhhdd..
..dddddddddddddddd...
.....ddddddddddd.....
......nnnnnnnnd......
......nnnnnnnnd......
.....ccccccccccc.....`,
    bald: `
.......lllllll.......
.....llnnnnnnnll.....
....lnnnnnnnnnnnl....
....nnnnnnnnnnnnn....
....nnnnnnnnnnnnn....
...ddnnnnnnnnnnndd...
..eddddnnnnnnndddde..
..eddddddddddddddde..
...ddddddddddddddd...
....ddddddddddddd....
.....nnnnnnnnnnn.....
......nnnnnnnnd......
......nnnnnnnnd......
.....ccccccccccc.....`,
    bob: `
.......lllllll.......
.....llddddddddl.....
....ldddddldddddd....
...lddddddldddddddd..
...dddddddldddddddd..
...dddddddldddddddd..
...dddddddldddddddd..
...lddddddldddddddd..
...ddddddddddddddd...
....dddd.nnn.dddd....
.........nnn.........
......nnnnnnnnd......
.....nnnnnnnnnnd.....
.....ccccccccccc.....`,
  };
  const sit = (x, y, hat, felt, coat, lean = 0, collar = coat + 1) => part(p, (l) => {
    l.blob([[x - 14, y + 30], [x - 14, y + 19], [x - 9, y + 14], [x, y + 12], [x + 9, y + 14], [x + 14, y + 19], [x + 14, y + 30]], g[coat]);
    l.each((c, u, v) => (!l.has(u, v - 1) ? g[6] : c));
    l.stamp(x - 10 + lean, y, HEADS[hat], { h: g[felt], d: g[Math.max(0, felt - 2)], b: g[felt > 5 ? 2 : 7], n: g[5], e: g[6], c: g[collar], l: g[felt + 3] });
  }, g[0]);
  for (const [x, y, hat, felt, coat, lean, collar] of [[16, 91, 'bowler', 2, 1, 0, 8], [80, 94, 'bob', 3, 4, 0], [109, 91, 'bald', 3, 2, 0, 8], [138, 93, 'cloche', 5, 3, 0], [213, 92, 'bald', 3, 1, 9, 8], [244, 93, 'cloche', 6, 4, 0]]) sit(x, y, hat, felt, coat, lean, collar);
  // The lady in front of them all: three ostrich feathers on a brim like a cartwheel.
  sit(179, 91, 'bob', 3, 3);
  part(p, (l) => {
    l.oval(179, 94, 21, 4, g[4]).oval(177, 93, 17, 2, g[5]).blob([[169, 94], [170, 85], [179, 82], [188, 85], [189, 94]], g[4]).rect(169, 89, 21, 3, g[8]);
  }, g[0]);
  for (const [a, c] of [[[[184, 90], [193, 78], [196, 66], [191, 58], [183, 60], [184, 66]], 5], [[[178, 90], [181, 75], [180, 62], [173, 54], [165, 58], [167, 64]], 6], [[[174, 90], [169, 80], [161, 74], [153, 77], [155, 83]], 7]]) {
    part(p, (l) => l.curve(a, g[c], [4, 9, 9, 7, 5]), g[0]);
    p.curve(a, g[c - 3]);
  }
  part(p, (l) => l.oval(179, 90, 3, 3, g[9]).oval(179, 90, 1, 1, g[5]), g[0]);
  return p;
};
