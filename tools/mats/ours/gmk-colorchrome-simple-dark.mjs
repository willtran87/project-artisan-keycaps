// Our own: an evening of holiday slides in a dark room, with somebody's thumb in the best one.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A slide projector shows a bright holiday sunset, with a thumb in the corner, to a sofa of friends.';

const black = '#070707', ink = '#030304', pink = shades('#d3458d'), purple = shades('#694292'), blue = shades('#2957a1'), yellow = shades('#f4e83c'), iron = shades('#4a4650'), white = '#f6f1ee', night = ['#1d1230', '#150e23', '#0f0b18', '#0b090f', black];

export default (w, h) => {
  // The wall takes a little of the light.
  const p = new Pic(w, h, bands(night, (x, y) => Math.max(0, Math.hypot((x - 166) / 1.35, y - 40) - 44) / 74, { soft: 0.6 }));
  p.rect(0, 84, w, h, bands(['#1a1226', '#120d1a', '#0b090f'], (x, y) => Math.hypot((x - 166) / 1.6, (y - 84) * 1.5) / 84, { soft: 0.6 })).rect(0, 83, w, 1, '#2a1b40').rect(0, 80, w, 1, '#1d1230');

  // The beam: from the lens to the four corners of the screen.
  p.poly([[60, 64], [98, 3], [98, 79]], (x, y) => { const k = (x - 60) / 38, mid = 64 + (41 - 64) * k, off = Math.abs(y - mid) / (38 * k + 1); return off < 0.5 ? purple[2] : off < 0.8 ? ((x + y) % 2 ? purple[2] : purple[1]) : purple[1]; });

  // The screen on its stand.
  part(p, (l) => l.rect(164, 76, 4, 28, iron[3]).line([[166, 90], [146, 106]], iron[3], 2).line([[166, 90], [186, 106]], iron[3], 2).rect(94, 2, 144, 4, iron[4]).rect(94, 2, 144, 1, iron[6]).rect(96, 6, 140, 72, white).rect(94, 77, 144, 3, iron[3]), ink);
  // The slide itself: sky, sun, sea, an island, a boat and a palm.
  const s = new Pic(w, h, bands([purple[3], purple[4], pink[3], pink[4], pink[5], yellow[4]], (x, y) => (y - 9) / 40, { soft: 0.5 }));
  s.oval(182, 42, 15, 15, yellow[5]).oval(182, 42, 12, 12, yellow[6]);
  for (const [x, y, n, c] of [[122, 18, 34, pink[3]], [128, 20, 40, pink[4]], [196, 14, 28, pink[3]], [190, 16, 40, pink[4]], [204, 28, 24, pink[6]], [138, 32, 22, pink[6]], [160, 44, 18, pink[5]], [186, 47, 22, pink[5]]]) s.rect(x, y, n, 2, c);
  s.poly([[100, 50], [112, 43], [122, 38], [132, 42], [142, 45], [154, 50]], purple[2]).poly([[122, 38], [132, 42], [142, 45], [154, 50], [128, 50]], purple[1]).poly([[206, 50], [218, 45], [232, 42], [236, 50]], purple[2]);
  s.rect(96, 50, 142, 30, bands([blue[5], blue[4], blue[3], blue[2]], (x, y) => (y - 50) / 26, { soft: 0.5 }));
  for (const [y, a, n] of [[50, 170, 25], [52, 174, 18], [54, 168, 26], [56, 177, 12], [58, 171, 20], [60, 180, 10], [62, 174, 14], [65, 178, 9]]) s.rect(a, y, n, 1, y % 4 ? yellow[5] : yellow[6]);
  for (const [x, y, n] of [[108, 55, 12], [134, 58, 16], [210, 56, 14], [150, 63, 10], [216, 63, 10], [122, 65, 12]]) s.rect(x, y, n, 1, blue[6]);
  s.poly([[146, 55], [164, 55], [161, 59], [149, 59]], purple[1]).poly([[155, 36], [155, 53], [146, 53]], white).poly([[157, 40], [157, 53], [164, 53]], pink[6]).rect(155, 35, 1, 20, purple[1]);
  s.poly([[96, 74], [120, 67], [146, 68], [168, 73], [184, 80], [96, 80]], yellow[4]).line([[98, 73], [120, 67], [146, 68], [168, 73]], yellow[6]);
  s.line([[112, 72], [115, 54], [113, 38], [117, 24]], purple[1], [4, 3, 2]);
  for (const [x, y, bx, by] of [[102, 32, 109, 21], [99, 22, 107, 16], [111, 14, 111, 17], [127, 15, 123, 17], [136, 25, 128, 18], [130, 35, 126, 24]]) s.curve([[117, 24], [bx, by], [x, y]], purple[1], [3, 3, 1]);
  // The thumb.
  s.blob([[214, 84], [208, 72], [205, 63], [208, 56], [215, 54], [222, 58], [232, 68], [244, 80], [240, 92]], pink[5]).blob([[207, 63], [208, 57], [214, 56], [220, 61], [221, 68], [214, 69]], pink[6]).line([[214, 74], [221, 72]], pink[4]).line([[216, 77], [223, 75]], pink[4]).line([[224, 60], [234, 69]], pink[4], 2);
  p.put(s, 0, 0, { only: (x, y) => x >= 99 && x < 233 && y >= 9 && y < 75 });

  // The projector on its table: a round tray of slides on top, and a lamp too hot to touch.
  part(p, (l) => l.rect(6, 86, 62, 4, purple[2]).rect(6, 86, 62, 1, purple[4]).rect(10, 90, 3, 26, purple[1]).rect(61, 90, 3, 26, purple[1]), ink);
  part(p, (l) => l.rect(12, 83, 6, 3, iron[2]).rect(44, 81, 6, 5, iron[2]).poly([[8, 58], [50, 56], [50, 80], [8, 83]], iron[4]).poly([[8, 58], [50, 56], [50, 58], [8, 60]], iron[6]).poly([[8, 78], [50, 75], [50, 80], [8, 83]], iron[2]).rect(50, 57, 5, 18, iron[3]).rect(55, 58, 7, 13, iron[5]).rect(55, 58, 7, 2, iron[6]).rect(55, 68, 7, 3, iron[2]).rect(60, 58, 3, 13, yellow[6]), ink);
  for (let i = 0; i < 6; i++) p.rect(13 + i * 3, 64, 1, 10, i % 2 ? yellow[4] : yellow[5]).rect(14 + i * 3, 64, 1, 10, ink);
  p.rect(35, 65, 4, 4, pink[4]).rect(41, 65, 4, 4, blue[5]).rect(35, 72, 10, 1, iron[2]);
  part(p, (l) => { l.oval(29, 52, 24, 5, iron[2]).oval(29, 49, 24, 5, iron[3]).oval(29, 48, 9, 2, iron[5]); for (let i = 0; i < 17; i++) { const a = (i / 17) * 6.283, x = 29 + 19 * Math.cos(a), y = 48 + 3.6 * Math.sin(a); l.rect(Math.round(x) - 1, Math.round(y) - 4, 3, 4, [white, pink[4], white, blue[5], yellow[5], white][i % 6]); } }, ink);

  // The people. Two of them were there and know how it goes on.
  part(p, (l) => l.rect(92, 92, 122, 26, purple[1]).rect(92, 92, 122, 2, purple[3]).rect(86, 97, 10, 20, purple[2]).rect(86, 97, 10, 1, purple[4]).rect(210, 97, 10, 20, purple[2]).rect(210, 97, 10, 1, purple[4]).rect(152, 94, 1, 24, ink), ink);
  const lit = (draw, rim) => part(p, (l) => { draw(l); l.rim((c, x, y) => rim, null); }, ink);
  lit((l) => l.oval(117, 82, 7, 8, blue[1]).oval(117, 71, 4, 4, blue[1]).rect(114, 88, 7, 5, blue[1]).blob([[103, 100], [107, 93], [117, 90], [127, 93], [131, 100]], blue[2]).rect(103, 99, 28, 4, blue[2]), pink[4]);
  lit((l) => l.oval(141, 81, 7, 8, purple[1]).rect(138, 88, 7, 5, purple[1]).blob([[126, 101], [130, 93], [141, 90], [152, 93], [156, 101]], pink[2]).rect(126, 100, 30, 3, pink[2]).line([[154, 97], [160, 90], [160, 82]], pink[2], 5), pink[4]);
  part(p, (l) => l.poly([[153, 74], [168, 74], [166, 84], [155, 84]], white).rect(156, 74, 2, 10, pink[4]).rect(160, 74, 2, 10, pink[4]).rect(164, 74, 2, 10, pink[4]).oval(157, 73, 2, 2, yellow[6]).oval(161, 72, 2, 2, yellow[5]).oval(165, 73, 2, 2, yellow[6]), ink);
  // The dog has not blinked since the popcorn came out.
  lit((l) => l.blob([[170, 101], [173, 93], [180, 90], [187, 93], [190, 101]], iron[4]).rect(170, 99, 20, 4, iron[4]).oval(180, 83, 8, 7.4, iron[4]).rect(178, 76, 4, 14, white), white);
  part(p, (l) => l.blob([[172, 77], [168, 79], [167, 89], [170, 92], [174, 86]], iron[2]).blob([[188, 77], [192, 79], [193, 89], [190, 92], [186, 86]], iron[2]).line([[171, 78], [168, 81], [168, 88]], pink[4]).line([[189, 78], [192, 80]], pink[4]), ink);
  lit((l) => l.oval(203, 86, 6, 7, iron[1]).oval(202, 76, 4.4, 4, iron[1]).poly([[197, 76], [197, 69], [201, 73]], iron[1]).poly([[207, 76], [207, 69], [203, 73]], iron[1]).line([[206, 91], [212, 94], [212, 104], [208, 107]], iron[1], 2), pink[4]);
  for (let x = 97; x < 209; x++) for (let y = 101; y < 104; y++) p.dot(x, y, x === 152 || y === 101 ? ink : purple[1]);
  for (const x of [110, 124, 138, 166, 180, 194]) for (const y of [107, 113]) p.rect(x + (y > 110 ? 7 : 0), y, 2, 1, purple[3]);
  // The boxes still to come.
  const boxes = (x, foot, list) => list.forEach((c, i) => part(p, (l) => l.rect(x + (i * 5) % 4, foot - 8 - i * 9, 26, 8, c[3]).rect(x + (i * 5) % 4, foot - 8 - i * 9, 26, 1, c[5]).rect(x + (i * 5) % 4 + 20, foot - 7 - i * 9, 6, 7, c[2]).rect(x + (i * 5) % 4 + 4, foot - 6 - i * 9, 11, 4, white).rect(x + (i * 5) % 4 + 5, foot - 5 - i * 9, 7, 1, iron[4]), ink));
  boxes(227, 113, [blue, pink, [0, 0, '#d2ab2c', yellow[4], 0, yellow[6]], purple]); boxes(24, 113, [pink, blue]);
  return p;
};
