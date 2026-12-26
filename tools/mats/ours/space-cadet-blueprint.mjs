// Our own: a school ship cut open from end to end, with the cadets still in it.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A blueprint of a school ship cut open: bunks, kitchen, library, garden, a bath, and a keyboard on the bridge.';

const deep = '#141b48', dark = '#1c2560', room = '#243077', blue = '#2b3a86', lit = '#3f4fa0', mid = '#6573bd', soft = '#98a3d6', line = '#c9cde0', white = '#f4f5fb';

// Cadets: w white, d dark (their edge and face), s a shade.
const KEY = { w: white, d: deep, s: soft, l: line };
const STAND = `
.dddd.
dwwwwd
dwddwd
dwwwwd
ddssdd
dssssd
wssssw
dssssd
.dssd.
.sdds.
.wddw.`;
const SIT = `
.dddd..
dwwwwd.
dwwddd.
dwwwwd.
ddssdd.
dsssswd
dssssdd
dsssssd
.ddddsd
....dwd`;

/** A measure: a thin line with a stop at each end and a few strokes for the figures. */
function measure(p, x0, y, x1) { p.rect(x0, y, x1 - x0 + 1, 1, soft).rect(x0, y - 2, 1, 5, line).rect(x1, y - 2, 1, 5, line).dots([[x0 + 1, y - 1], [x0 + 2, y - 2], [x0 + 1, y + 1], [x0 + 2, y + 2], [x1 - 1, y - 1], [x1 - 2, y - 2], [x1 - 1, y + 1], [x1 - 2, y + 2]], line); const m = Math.round((x0 + x1) / 2); p.rect(m - 6, y - 1, 13, 3, blue).rect(m - 4, y, 4, 1, line).rect(m + 2, y, 3, 1, line); }

export default (w, h) => {
  // The sheet: squared, a little lighter in the middle, folded twice, and somebody stood a mug on it.
  const p = new Pic(w, h, bands([blue, blue, '#2a3882', '#26337a'], (x, y) => Math.hypot((x - 120) / 170, (y - 52) / 90), { soft: 0.5 }));
  for (let x = 5; x < w; x += 10) p.rect(x, 0, 1, h, '#30408b');
  for (let y = 5; y < h; y += 10) p.rect(0, y, w, 1, '#30408b');
  for (const x of [87, 174]) p.rect(x, 0, 1, h, lit).rect(x + 1, 0, 1, h, dark);
  p.ring(148, 104, 11, 10, '#26337a', 0, 2).ring(148, 104, 11, 10, dark);

  // Engine bell and fins.
  part(p, (l) => l.poly([[56, 30], [40, 7], [22, 5], [30, 38]], blue).poly([[56, 78], [40, 101], [22, 103], [30, 70]], blue), line);
  for (const s of [-1, 1]) for (const k of [0.3, 0.55, 0.8]) p.line([[30 - 7 * k, 54 + s * (16 + 32 * k)], [54 - 14 * k, 54 + s * (25 + 22 * k)]], mid);
  part(p, (l) => l.poly([[34, 45], [14, 36], [11, 38], [11, 70], [14, 72], [34, 63]], dark), line);
  for (const x of [17, 22, 27]) p.line([[x, 39 + (x - 17) * 0.45], [x, 69 - (x - 17) * 0.45]], mid);
  for (const [y, n] of [[42, 5], [48, 8], [54, 9], [60, 8], [66, 5]]) p.rect(9 - n, y, n - 2, 1, soft);

  // The hull: two skins with ribs between them, and the dark of the inside.
  const cy = 54, half = (x) => (x < 34 || x > 238 ? 0 : x < 62 ? 27 - 11 * ((62 - x) / 28) ** 2 : x < 160 ? 27 : 27 * Math.sqrt(Math.max(0, 1 - ((x - 160) / 78) ** 2)) ** 1.15);
  part(p, (l) => { for (let x = 34; x <= 238; x++) { const r = half(x); for (let y = Math.ceil(cy - r); y <= cy + r; y++) l.dot(x, y, Math.abs(y - cy) > half(x + 2) - 3.4 || x < 37 ? (x % 6 === 0 && x < 184 ? soft : lit) : room); } }, white);
  const inside = p.layer(); for (let x = 37; x <= 236; x++) for (let y = Math.ceil(cy - half(x)); y <= cy + half(x); y++) if (p.get(x, y) === room) inside.dot(x, y, room);
  inside.outline(line); p.put(inside);
  const put = (draw, edge) => { const l = p.layer(); draw(l); if (edge) l.outline(edge); p.put(l, 0, 0, { only: (x, y) => inside.get(x, y) === room }); };
  // Decks and walls, with a way through each.
  put((l) => l.rect(67, 55, 170, 1, white).rect(67, 56, 170, 1, mid).rect(67, 57, 170, 1, line));
  for (const x of [66, 100, 132, 164, 206]) put((l) => l.rect(x, 26, 1, 56, line).rect(x + 1, 26, 1, 56, mid).rect(x, 43, 2, 12, room).rect(x, 43, 2, 1, line).rect(x, 68, 2, 11, room).rect(x, 67, 2, 1, line));

  // The engine: a boiler with a glow in it, and pipes.
  put((l) => l.oval(50, 54, 11, 14, dark).ring(50, 54, 11, 14, line).ring(50, 54, 8, 11, mid).oval(50, 54, 5, 6, soft).oval(50, 54, 3, 4, white).line([[42, 44], [42, 34], [62, 34], [62, 46]], line).line([[42, 64], [42, 75], [62, 75], [62, 62]], line).rect(38, 53, 3, 3, line).rect(60, 53, 6, 3, soft));
  for (const y of [47, 61]) put((l) => l.rect(41, y, 19, 1, line));

  // Up: bunks, one of them in use.
  put((l) => { for (const y of [40, 52]) l.rect(69, y, 24, 2, line).rect(70, y - 3, 22, 3, mid).rect(70, y - 4, 5, 2, white); l.rect(69, 31, 1, 24, line).rect(92, 31, 1, 24, line).oval(73, 34, 2, 2, white).rect(75, 34, 15, 3, soft).rect(75, 34, 15, 1, line).dots([[73, 35], [72, 35]], deep); for (let y = 33; y < 55; y += 3) l.rect(95, y, 3, 1, soft); l.rect(94, 31, 1, 24, line).rect(98, 31, 1, 24, line); });
  put((l) => l.rect(78, 45, 9, 3, dark).rect(79, 45, 3, 1, soft));
  // The kitchen: two at the table, a lamp, and a pot.
  p.stamp(104, 44, SIT, KEY).stamp(122, 44, SIT, KEY, { flip: true });
  put((l) => l.rect(111, 48, 11, 1, white).rect(116, 49, 1, 6, line).rect(113, 46, 3, 2, line).rect(118, 46, 3, 2, line).line([[117, 28], [117, 34]], soft).poly([[113, 38], [115, 34], [119, 34], [121, 38]], line).rect(115, 38, 4, 1, white).rect(103, 33, 7, 1, line).rect(104, 34, 2, 3, soft).rect(107, 34, 3, 4, soft).rect(124, 33, 6, 1, line).rect(125, 30, 2, 3, soft).rect(128, 29, 1, 4, white));
  // The library, with somebody up the ladder.
  put((l) => { for (const y of [36, 45, 54]) { l.rect(135, y, 28, 1, line); for (let x = 135; x < 163; x++) { const n = 4 + Math.floor(hash(Math.floor(x / 2), y, 4, 4) * 4); if (hash(Math.floor(x / 2), y, 1, 4) > 0.14) l.rect(x, y - n, 1, n, x % 2 ? [mid, soft, lit, line][Math.floor(hash(Math.floor(x / 2), y, 2, 4) * 4)] : dark); } } });
  put((l) => { l.line([[151, 55], [155, 30]], white).line([[156, 55], [160, 30]], white); for (let y = 33; y < 54; y += 3) l.rect(156 - (y - 30) * 0.16, y, 5, 1, white); });
  p.stamp(152, 34, STAND, KEY).rect(148, 40, 4, 3, white).rect(148, 40, 4, 1, line);
  // The bridge: a captain's chair and the longest keyboard in the fleet.
  p.stamp(170, 44, SIT, KEY).rect(168, 47, 1, 8, line).rect(168, 54, 6, 1, line);
  put((l) => { l.poly([[180, 55], [180, 48], [205, 44], [205, 55]], dark); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) l.rect(181 + i * 4, Math.round(48 + j * 3 - i * 0.7), 3, 2, (i * 2 + j) % 5 === 0 ? white : soft); l.line([[179, 47], [205, 42]], white).rect(187, 32, 12, 8, dark).rect(188, 33, 10, 6, lit).line([[189, 37], [191, 34], [194, 37], [197, 35]], white).rect(187, 40, 12, 1, line).rect(192, 41, 2, 4, line); });
  put((l) => { l.rect(186, 31, 14, 1, line).rect(186, 31, 1, 10, line).rect(199, 31, 1, 10, line); });
  // Nose: a window seat, and a telescope to go with it.
  put((l) => l.line([[211, 52], [224, 45]], white, 3).line([[216, 50], [214, 55]], line).line([[216, 50], [219, 55]], line).rect(222, 44, 3, 3, soft));
  p.line([[214, 36], [222, 40], [230, 46]], white);

  // Down: the garden under its lamps.
  put((l) => { l.rect(70, 60, 28, 1, line); for (const x of [74, 84, 93]) l.rect(x - 2, 61, 5, 1, white); for (const x of [70, 80, 90]) l.poly([[x, 72], [x + 7, 72], [x + 6, 78], [x + 1, 78]], line).rect(x, 72, 8, 1, white); for (const [x, n] of [[72, 6], [75, 8], [82, 9], [85, 6], [91, 5], [94, 8]]) l.line([[x, 72], [x, 72 - n]], soft).oval(x, 71 - n * 0.6, 2, n * 0.42, n % 2 ? line : soft).rect(x, 72 - n, 1, n, n % 2 ? soft : lit); });
  // The store, and the robot that minds it.
  put((l) => { for (const [x, y] of [[104, 71], [112, 71], [108, 63]]) l.rect(x, y, 7, 7, lit).rect(x, y, 7, 1, line).rect(x, y, 1, 7, line).rect(x + 6, y, 1, 7, soft).rect(x, y + 6, 7, 1, soft).line([[x + 1, y + 5], [x + 5, y + 1]], soft); l.rect(122, 66, 8, 9, line).rect(123, 60, 6, 5, white).rect(124, 62, 1, 1, deep).rect(127, 62, 1, 1, deep).rect(125, 58, 1, 2, white).rect(124, 68, 4, 3, mid).rect(122, 76, 3, 2, soft).rect(127, 76, 3, 2, soft).line([[121, 67], [119, 72]], line).line([[130, 67], [131, 72]], line); });
  // The bath.
  put((l) => { l.poly([[137, 70], [159, 70], [156, 77], [140, 77]], line).poly([[139, 71], [157, 71], [155, 76], [141, 76]], mid).rect(141, 72, 1, 3, line).rect(135, 69, 26, 1, white).rect(140, 78, 2, 1, line).rect(154, 78, 2, 1, line).rect(142, 67, 8, 2, soft).rect(143, 62, 6, 5, white).rect(144, 61, 4, 1, white).rect(145, 63, 4, 2, deep).line([[158, 69], [158, 62], [154, 62]], line); });
  for (const [x, y, r] of [[150, 65, 1.4], [153, 60, 1.6], [148, 61, 1]]) p.ring(x, y, r, r, soft);
  // Tanks and the wheels, put away.
  put((l) => { for (const x of [172, 184, 196]) l.oval(x, 68, 4.4, 7, lit).ring(x, 68, 4.4, 7, line).rect(x - 2, 64, 1, 5, white).line([[x, 61], [x, 58]], line); l.rect(168, 77, 36, 1, line); });
  put((l) => l.ring(216, 65, 4, 4, line).oval(216, 65, 1, 1, white).line([[216, 65], [209, 59]], line));

  // One outside with a tin of paint, on a rope.
  part(p, (l) => l.line([[118, 9], [118, 15]], soft).oval(118, 13, 3, 3, white).rect(115, 16, 7, 7, line).rect(112, 16, 3, 6, soft).rect(115, 23, 3, 3, line).rect(119, 23, 3, 3, line).line([[122, 18], [128, 22]], white, 2).rect(128, 22, 2, 4, soft), deep);
  p.rect(118, 12, 3, 2, deep).curve([[112, 20], [98, 14], [84, 20], [80, 26]], soft).rect(131, 21, 5, 4, soft).rect(131, 21, 5, 1, white).rect(124, 25, 16, 2, white);
  // Measures, and lines to the notes.
  measure(p, 66, 92, 164); measure(p, 34, 4, 100);
  p.rect(66, 84, 1, 6, mid).rect(164, 84, 1, 6, mid);
  for (const [x0, y0, x1, y1] of [[192, 31, 200, 13], [228, 60, 236, 74], [150, 28, 158, 13]]) { p.line([[x0, y0], [x1, y1], [x1 + 5, y1]], soft).oval(x0, y0, 0.8, 0.8, white); for (const [k, n] of [[0, 14], [2, 10]]) p.rect(x1 + 7, y1 - 1 + k, n, 1, k ? soft : line); }

  // In the corners: one key drawn to size, the ship from the front, and the box for the names.
  part(p, (l) => l.poly([[72, 98], [84, 98], [88, 112], [68, 112]], blue), line);
  p.poly([[74, 99], [82, 99], [83, 106], [73, 106]], lit).line([[73, 106], [83, 106], [87, 111]], line).line([[73, 106], [69, 111]], line).ring(78, 102, 2, 2, white).rect(92, 98, 1, 15, soft).rect(91, 98, 3, 1, line).rect(91, 112, 3, 1, line).rect(95, 104, 5, 1, line);
  part(p, (l) => l.oval(206, 98, 13, 13, blue), white);
  p.ring(206, 98, 10, 10, soft).ring(206, 98, 4, 4, line).rect(187, 98, 6, 1, mid).rect(219, 98, 7, 1, mid).rect(206, 79, 1, 6, mid).rect(203, 91, 7, 1, line).rect(202, 92, 3, 2, white).rect(207, 92, 3, 2, white);
  for (const a of [0.8, 2.34, 3.94, 5.48]) p.line([[206 + 13 * Math.cos(a), 98 + 13 * Math.sin(a)], [206 + 19 * Math.cos(a), 98 + 19 * Math.sin(a)]], white, 2);
  p.rect(228, 92, 29, 20, blue).rect(228, 92, 29, 1, line).rect(228, 111, 29, 1, line).rect(228, 92, 1, 20, line).rect(256, 92, 1, 20, line).rect(228, 99, 29, 1, line).rect(243, 99, 1, 13, line);
  for (const [x, y, n] of [[231, 95, 14], [247, 95, 6], [231, 102, 9], [231, 105, 6], [231, 108, 8], [246, 102, 8], [246, 105, 5]]) p.rect(x, y, n, 1, soft);
  return p;
};
