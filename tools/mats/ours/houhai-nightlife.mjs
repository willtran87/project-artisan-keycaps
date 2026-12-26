// Our own: a summer night on a city lake, with three centuries of lights in the same water.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Lantern lit bars, a stone bridge and glass towers round a lake at night, and a boat out for the music.';

const black = '#0d0b18', red = shades('#d8303c'), blue = shades('#1c80b8'), gold = shades('#e8a830'), jade = shades('#38a078'), ink = '#07060e', white = '#f4e8d2', night = ['#0d0b18', '#131226', '#1a1a36', '#22284a'], stone = shades('#8d8fae'), wood = shades('#7a3b34'), skin = '#e0a67f';

export default (w, h) => {
  const p = new Pic(w, h, bands([black, night[1], night[1], night[2], night[3]], (x, y) => y / 62, { soft: 0.5 })), SHORE = 63;
  // New towers, far off: glass, edges of light, and one like a pagoda that has never heard of wood.
  const tower = (x, y, n, c, top) => { p.rect(x, y, n, SHORE - y, night[2]).rect(x, y, 1, SHORE - y, c).rect(x + n - 1, y, 1, SHORE - y, c).rect(x, y, n, 1, c); for (let j = y + 4; j < SHORE - 6; j += 4) for (let i = x + 2; i < x + n - 2; i += 3) if (hash(i, j, 7, 3) > 0.5) p.rect(i, j, 2, 1, hash(i, j, 8, 3) > 0.75 ? gold[4] : blue[2]); if (top) p.rect(x + (n >> 1), y - top, 1, top, c).dot(x + (n >> 1), y - top, red[5]); };
  tower(22, 24, 13, blue[3], 0); tower(37, 14, 11, blue[4], 6); tower(62, 28, 16, blue[3], 0); tower(128, 20, 12, blue[4], 5); tower(142, 30, 15, blue[3], 0); tower(196, 26, 13, blue[3], 4); tower(224, 34, 12, blue[3], 0);
  for (let k = 0; k < 7; k++) { const y = 14 + k * 7, n = 7 + k * 1.4; p.poly([[101 - n / 2, y + 7], [101 - n / 2, y + 2], [101 + n / 2, y + 2], [101 + n / 2, y + 7]], night[2]).rect(Math.round(101 - n / 2 - 2), y + 1, Math.round(n + 4), 1, k % 2 ? jade[4] : blue[5]).rect(Math.round(101 - n / 2 + 1), y + 4, Math.round(n - 2), 1, blue[3]); }
  p.rect(101, 6, 1, 9, blue[5]).dot(101, 5, red[5]);
  // Small machines in the sky, holding a formation, as good as stars.
  for (const [x, y] of [[164, 12], [170, 9], [176, 7], [182, 9], [188, 12], [182, 15], [176, 17], [170, 15]]) p.rect(x, y, 2, 1, gold[5]).dot(x, y + 1, red[4]);

  // The old street along the water: tiled roofs with raised corners, red posts, warm rooms.
  const lantern = (x, y, r = 2, c = red) => part(p, (l) => l.oval(x, y, r, r * 0.8, c[4]).rect(x - 1, y - Math.round(r * 0.8) - 1, 3, 1, gold[4]).rect(x - 1, y + Math.round(r * 0.8) + 1, 3, 1, gold[4]).dot(x - 1, y - 1, c[6]), ink);
  const bar = (x, n, roof, sign) => {
    const y = SHORE - 19;
    part(p, (l) => { l.rect(x, y, n, 19, gold[5]).rect(x, y, n, 4, gold[3]); for (let i = x; i < x + n; i += Math.floor(n / 4)) l.rect(i, y, 2, 19, red[2]); l.rect(x + n - 2, y, 2, 19, red[2]).rect(x, y + 14, n, 5, wood[2]).rect(x, y + 14, n, 1, wood[4]); }, ink);
    for (let i = x + 5; i < x + n - 5; i += 7) p.rect(i, y + 8, 3, 3, ink).rect(i - 1, y + 11, 5, 3, ink);
    part(p, (l) => l.poly([[x - 7, y - 3], [x - 1, y - 2], [x + 5, y - 9], [x + n - 5, y - 9], [x + n + 1, y - 2], [x + n + 7, y - 3], [x + n + 3, y + 2], [x - 3, y + 2]], roof[2]).rect(x + 4, y - 11, n - 8, 2, roof[4]).dot(x + 3, y - 12, roof[4]).dot(x + n - 4, y - 12, roof[4]), ink);
    for (let i = x; i < x + n; i += 3) p.rect(i, y - (i > x + 4 && i < x + n - 5 ? 7 : 2), 1, i > x + 4 && i < x + n - 5 ? 7 : 2, roof[3]);
    p.rect(x - 3, y + 1, n + 6, 1, roof[4]);
    for (let i = x + 4; i < x + n - 2; i += 9) lantern(i, y + 6);
    if (sign) { part(p, (l) => l.rect(x + n / 2 - 9, y - 21, 18, 9, ink), sign); p.stamp(Math.round(x + n / 2 - 7), y - 19, sign === red[5] ? `
..s....s.......
xxxxxx..ss..s..
x....xx.....ss.
x....x.ss..s.s.
.xxxx...sss.s..` : `
..xxxxx...x..s.
.x.....xxx..sss
x.x......x..s.s
.x.....xxx.ss..
..xxxxx...x.ss.`, { x: sign, s: gold[5] }); }
  };
  bar(4, 36, jade, red[5]);
  bar(54, 30, blue, null);
  bar(98, 40, jade, blue[5]);
  p.rect(0, SHORE - 1, w, 3, stone[2]).rect(0, SHORE - 1, w, 1, stone[4]);
  // Out on the quay: a singer under a tree, a kite of a crowd, a bicycle with a cooler.
  for (const [x, c, y] of [[44, blue, 0], [49, red, 1], [88, jade, 0], [93, gold, 0], [143, red, 1], [148, stone, 0]]) p.rect(x, SHORE - 8 + y, 3, 7 - y, c[4]).rect(x + 2, SHORE - 8 + y, 1, 7 - y, c[2]).rect(x, SHORE - 11 + y, 3, 3, skin).rect(x, SHORE - 11 + y, 3, 1, ink);

  // The lake takes all of it and hands it back in pieces.
  for (let y = SHORE + 2; y < h; y++) for (let x = 0; x < w; x++) {
    const d = y - SHORE - 2, wob = Math.round(Math.sin(y * 1.3) * (0.5 + d / 14) + Math.sin(y * 0.55 + 1) * d * 0.07), c = p.get(Math.max(0, Math.min(w - 1, x + wob)), Math.round(SHORE - 2 - d * 1.05));
    const lit = c && !night.includes(c) && c !== ink && c !== black && hash(y, x >> 3, 2, 2) > 0.12 + d * 0.012;
    const dim = (q) => (red.includes(q) || wood.includes(q) ? red[d > 26 ? 1 : 2] : jade.includes(q) ? jade[d > 22 ? 0 : 1] : blue.includes(q) || stone.includes(q) ? blue[1] : gold.includes(q) || q === white || q === skin ? (d < 20 ? gold[3] : gold[2]) : night[2]);
    p.dot(x, y, lit && y % 4 ? dim(c) : d < 14 ? night[2] : d < 32 ? night[1] : black);
  }

  // The bridge on the right, with its other half in the water, so the hole is round.
  const deck = (x) => SHORE + 2 - 26 * Math.exp(-(((x - 208) / 30) ** 2)), hole = (x, y) => ((x - 208) / 16) ** 2 + ((y - 65) / 17) ** 2 < 1;
  part(p, (l) => { for (let x = 156; x < w; x++) for (let y = Math.round(deck(x)); y < 66; y++) if (!hole(x, y)) l.dot(x, y, ((x - 208) / 16) ** 2 + ((y - 65) / 17) ** 2 < 1.42 ? stone[(Math.floor(Math.atan2(y - 65, x - 208) * 6) & 1) ? 5 : 6] : (y - Math.round(deck(x))) % 5 === 4 || (x + Math.floor((y - deck(x)) / 5) * 4) % 9 === 0 ? stone[3] : stone[4]); }, ink);
  for (let x = 158; x < w; x += 6) part(p, (l) => l.rect(x, Math.round(deck(x)) - 6, 2, 6, stone[5]).dot(x, Math.round(deck(x)) - 7, stone[6]), ink);
  p.line(Array.from({ length: 104 }, (_, i) => [156 + i, deck(156 + i) - 4]), stone[6]).line(Array.from({ length: 104 }, (_, i) => [156 + i, deck(156 + i) - 1]), stone[6]);
  for (let x = 156; x < w; x++) for (let y = 67; y < 96; y++) { const m = 131 - y; if (m >= deck(x) && !hole(x, m) && y % 5 !== 1) p.dot(x + Math.round(Math.sin(y * 1.1)), y, y > 80 ? night[2] : night[3]); }
  // Walkers on the bridge, one with a balloon, one with a phone held up.
  for (const [x, c] of [[186, red], [193, jade], [214, gold], [221, blue], [238, red]]) { const y = Math.round(deck(x)); part(p, (l) => l.rect(x, y - 13, 5, 9, c[4]).rect(x + 3, y - 13, 2, 9, c[2]).rect(x + 1, y - 17, 3, 4, skin).rect(x + 1, y - 18, 3, 2, '#2b2036'), ink); }
  p.curve([[197, 28], [199, 22], [198, 18]], stone[4]); part(p, (l) => l.oval(198, 14, 4, 4, red[4]).rect(196, 12, 2, 2, red[6]), ink);

  // The boat: a roof with a fringe, lamps, two at a table, a player, and the one who does the work.
  p.rect(18, 104, 92, 2, black).rect(26, 107, 70, 1, red[2]).rect(34, 110, 50, 1, gold[2]);
  part(p, (l) => l.blob([[10, 90], [20, 95], [60, 96], [100, 95], [114, 88], [108, 101], [96, 105], [30, 105], [18, 101]], (x, y) => (y > 101 ? wood[2] : y > 97 ? wood[3] : wood[4])).line([[11, 91], [22, 96], [60, 97], [99, 96], [113, 89]], gold[4]), ink);
  for (const x of [32, 56, 82]) p.rect(x - 1, 68, 1, 28, ink).rect(x, 68, 2, 28, red[3]).rect(x + 2, 68, 1, 28, ink);
  part(p, (l) => l.poly([[20, 68], [28, 66], [36, 58], [78, 58], [86, 66], [95, 68], [90, 71], [25, 71]], jade[3]).rect(35, 56, 44, 3, jade[5]).rect(25, 70, 66, 2, gold[4]), ink);
  for (let x = 38; x < 78; x += 5) p.line([[x, 60], [x - 2 + Math.round((x - 57) / 10), 68]], jade[1]);
  for (let x = 28; x < 90; x += 3) p.rect(x, 73, 1, 2, red[4]);
  for (const x of [40, 48, 66, 74]) lantern(x, 78, 2.4);
  const sitter = (x, c, s) => part(p, (l) => l.rect(x, 86, 7, 10, c[4]).rect(s > 0 ? x : x + 5, 86, 2, 10, c[s > 0 ? 3 : 2]).rect(x + 1, 80, 5, 6, skin).rect(x + 1, 78, 5, 3, '#2b2036').rect(s > 0 ? x + 1 : x + 5, 80, 1, 4, '#2b2036').dot(s > 0 ? x + 4 : x + 2, 83, ink), ink);
  sitter(37, blue, 1); sitter(51, gold, -1); sitter(68, jade, -1);
  part(p, (l) => l.rect(44, 91, 7, 2, wood[5]).rect(47, 93, 1, 3, wood[3]).rect(46, 88, 2, 3, white), ink);
  part(p, (l) => l.oval(67, 92, 4, 3, wood[5], -0.4).line([[70, 90], [77, 83]], wood[5], 2), ink);
  p.dot(66, 92, ink);
  part(p, (l) => l.rect(98, 76, 7, 15, stone[2]).rect(98, 76, 2, 15, stone[4]).rect(99, 69, 5, 7, skin).poly([[95, 70], [101, 64], [108, 70]], gold[4]).line([[99, 80], [110, 78]], stone[3], 2), ink);
  p.dot(102, 72, ink);
  p.line([[112, 60], [106, 114]], ink, 3).line([[112, 60], [106, 114]], wood[5]);
  lantern(13, 84, 3); p.line([[13, 79], [13, 76], [18, 76]], ink);

  // Lotus in the near corner, and candles somebody has let go.
  const pad = (x, y, r) => { part(p, (l) => l.oval(x, y, r, r * 0.36, jade[2]).poly([[x, y], [x + r * 0.4, y + r], [x + r, y + r * 0.6]], null), ink); p.line([[x - r * 0.6, y - 1], [x + r * 0.5, y - 1]], jade[4]); };
  for (const [x, y, r] of [[246, 98, 13], [218, 106, 15], [248, 112, 14], [190, 113, 12], [168, 108, 8]]) pad(x, y, r);
  const lotus = (x, y, k) => part(p, (l) => { for (const [a, c] of [[-1.1, 3], [1.1, 3], [-0.6, 4], [0.6, 4], [0, 5]]) l.oval(x + Math.sin(a) * k * 0.8, y - Math.cos(a) * k * 0.7, k * 0.32, k * 0.75, [0, 0, 0, '#c9527a', '#ea8ea6', '#f7c4cd'][c], a); }, ink);
  lotus(226, 100, 8); lotus(252, 105, 6);
  p.curve([[203, 112], [205, 104], [203, 97]], jade[3], 2); lotus(203, 97, 5);
  for (const [x, y] of [[128, 82], [146, 92], [136, 104], [158, 78], [122, 95]]) { part(p, (l) => l.rect(x - 3, y, 7, 2, red[5]).dot(x - 4, y - 1, red[5]).dot(x + 4, y - 1, red[5]).rect(x, y - 3, 1, 3, white).dot(x, y - 4, gold[4]), ink); p.rect(x - 2, y + 4, 5, 1, gold[3]).rect(x - 1, y + 6, 3, 1, gold[2]); }
  // A willow leaning in from the right.
  for (let i = 0; i < 12; i++) { const x = 262 - i * 3.4, n = 26 - i * 1.6 + (i % 3) * 5; p.curve([[x, -2], [x - 2, n * 0.5], [x - 1 + (i % 2), n]], i % 3 ? jade[2] : jade[3]); for (let y = 3; y < n; y += 4) p.dot(x - 2 + (y % 8 ? 2 : -1), y, jade[3]); }
  return p;
};
