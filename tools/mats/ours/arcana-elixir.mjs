// Our own: a bench where moonlight is caught in a funnel, boiled down and bottled.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A night bench where moonlight runs through glass and brass and comes out as an elixir, one drop at a time.';

const night = '#1c1028', deep = '#140a1e', ink = '#0d0615', plum = shades('#462b52'), gold = shades('#ebca67'), grey = shades('#7b7184'), violet = shades('#8a5aa8'), cream = '#fbf0c8', wood = shades('#5e3a44');
const { PI, cos, sin } = Math;

/** Glass: a dark see-through look, a light edge at the left, and something in it up to a height. */
function flask(p, points, level, fill, { edge = ink } = {}) {
  const l = p.layer().blob(points, plum[2]);
  l.each((c, x, y) => (y < level ? c : y === level ? fill[1] : fill[0](x, y)));
  const was = l.layer().put(l);
  l.each((c, x, y) => (!was.has(x - 1, y) || !was.has(x, y - 1) ? grey[6] : !was.has(x + 1, y) || !was.has(x, y + 1) ? grey[4] : c));
  l.outline(edge); p.put(l); return l;
}
const spark = (p, x, y, r, c, line = null) => part(p, (l) => l.poly(Array.from({ length: 8 }, (_, i) => { const a = -PI / 2 + (i / 8) * 2 * PI, q = i % 2 ? r * 0.36 : r; return [x + q * cos(a), y + q * sin(a)]; }), c), line);

export default (w, h) => {
  // The wall: boards, darker towards the top.
  const p = new Pic(w, h, bands([night, '#22142f', '#291838'], (x, y) => y / 92, { soft: 0.5 }));
  for (let x = 13; x < w; x += 26) p.rect(x, 0, 1, 92, deep).rect(x + 1, 0, 1, 92, '#33204a');
  // The round window, with the full moon in it.
  part(p, (l) => l.oval(38, 36, 29, 29, wood[4]).oval(38, 36, 27, 27, wood[2]), ink);
  p.oval(38, 36, 25, 25, bands(['#2b2050', '#3a2c66', '#4d3b7c'], (x, y) => (y - 10) / 52, { soft: 0.5 }));
  const pane = (x, y) => (x - 38) ** 2 + (y - 36) ** 2 < 25.2 ** 2;
  for (let i = 0; i < 26; i++) { const x = 14 + Math.floor(hash(i, 1, 8, 1) * 48), y = 12 + Math.floor(hash(i, 2, 8, 1) * 48); if (pane(x, y)) p.dot(x, y, i % 3 ? grey[5] : cream); }
  p.oval(32, 30, 14, 14, '#5b4790').oval(32, 30, 12, 12, (x, y) => (x + y > 71 ? gold[5] : cream)).oval(28, 26, 2.4, 2, gold[5]).oval(35, 33, 3, 2.4, gold[4]).oval(30, 36, 1.6, 1.2, gold[4]).oval(37, 24, 1.4, 1, gold[5]);
  for (const [x, y, n] of [[50, 48, 30], [24, 53, 26]]) for (let k = 0; k < 4; k++) p.line([[x - n / 2 + k * 3, y + k], [x + n / 2 - k * 2, y + k]], (u, v) => (pane(u, v) ? (k < 2 ? '#7a66ab' : '#5b4790') : null));
  p.rect(37, 10, 2, 53, wood[3]).rect(12, 41, 53, 2, wood[3]);
  // Its light, falling on the funnel.
  p.poly([[60, 22], [112, 30], [82, 42], [54, 52]], (x, y) => { const c = p.get(x, y); return pane(x, y) || c === ink || c === wood[2] || c === wood[4] ? null : (x + y) % 2 ? '#5b4668' : '#443156'; });

  // The shelf on the right, and what is kept on it.
  part(p, (l) => l.rect(150, 36, 110, 4, wood[4]).rect(150, 36, 110, 1, wood[6]).poly([[162, 40], [170, 40], [162, 48]], wood[2]).poly([[242, 40], [250, 40], [242, 48]], wood[2]), ink);
  const jar = (x, wide, high, inside) => { flask(p, [[x, 35], [x, 35 - high * 0.9], [x + 2, 35 - high], [x + wide - 2, 35 - high], [x + wide, 35 - high * 0.9], [x + wide, 35]], 99, [() => ink, ink]); part(p, (l) => l.rect(x + 1, 32 - high, wide - 1, 3, wood[5]).rect(x + 1, 32 - high, wide - 1, 1, gold[4]), ink); inside(x + Math.round(wide / 2), 35); };
  jar(156, 15, 19, (x, y) => { part(p, (l) => l.oval(x, y - 9, 4, 4, (u, v) => (u + v > x + y - 8 ? violet[3] : violet[5])).line([[x - 6, y - 7], [x + 6, y - 11]], gold[5]), ink); });
  jar(177, 11, 13, (x, y) => { for (const [i, j] of [[-3, -3], [0, -4], [3, -3], [-2, -6], [2, -7]]) p.rect(x + i, y + j, 2, 2, gold[(i + 9) % 2 ? 4 : 6]); });
  for (const [x, wide, high, t] of [[193, 6, 22, violet], [200, 5, 19, wood], [206, 7, 24, plum], [214, 5, 20, gold]]) part(p, (l) => l.rect(x, 36 - high, wide, high, t[3]).rect(x, 36 - high, 1, high, t[5]).rect(x, 36 - high + 3, wide, 1, t === gold ? plum[2] : gold[4]).rect(x, 31, wide, 1, t === gold ? plum[2] : gold[4]), ink);
  jar(224, 13, 16, (x, y) => { part(p, (l) => l.rect(x - 3, y - 6, 2, 5, cream).oval(x - 2, y - 7, 3, 2, violet[4]).rect(x + 2, y - 4, 1, 3, cream).oval(x + 2, y - 5, 2, 1, gold[4]), null); });
  part(p, (l) => l.oval(249, 28, 7, 7, violet[3]).oval(247, 26, 4, 4, violet[5]).rect(246, 25, 2, 2, cream).poly([[243, 36], [255, 36], [252, 32], [246, 32]], gold[3]), ink);
  // Herbs to dry, on a string along the top.
  p.curve([[70, -1], [104, 5], [148, 1]], wood[4]);
  for (const [x, y, t] of [[76, 1, violet], [124, 4, grey], [138, 2, violet]]) { p.rect(x, y, 1, 5, wood[5]); for (let k = 0; k < 7; k++) p.line([[x, y + 3], [x - 6 + k * 2, y + 14 + (k % 2) * 3]], k % 2 ? t[2] : t[3]); p.rect(x - 1, y + 4, 3, 2, gold[3]); for (let k = 0; k < 4; k++) p.rect(x - 6 + k * 4, y + 14 + (k % 2) * 3, 2, 2, t[5]); }

  // The bench.
  part(p, (l) => l.rect(0, 94, w, h, wood[3]).rect(0, 94, w, 6, wood[4]).rect(0, 94, w, 1, wood[6]).rect(0, 100, w, 2, wood[1]), ink);
  for (const [x, y, n] of [[14, 97, 30], [90, 96, 24], [160, 98, 40], [228, 96, 20], [2, 108, 22], [84, 110, 20], [240, 107, 18]]) p.line([[x, y], [x + n, y]], y < 100 ? wood[3] : wood[2]);

  for (const x of [30, 108, 186]) { p.rect(x, 104, 48, 12, wood[2]).rect(x + 1, 105, 46, 11, wood[3]).rect(x + 1, 105, 46, 1, wood[4]); part(p, (l) => l.oval(x + 24, 110, 2.4, 2, gold[4]).dot(x + 23, 109, cream), ink); }

  // The still. A brass funnel, the round glass over a flame, and a pipe that winds down to the bottle.
  const glow = bands([gold[6], gold[5], gold[4], violet[4], violet[3]], (x, y) => (y - 60) / 26 + 0.05 * sin(x / 3), { soft: 0.4 });
  part(p, (l) => l.line([[82, 93], [88, 80]], gold[2], 2).line([[114, 93], [108, 80]], gold[2], 2).rect(83, 79, 31, 2, gold[3]), ink);
  part(p, (l) => l.rect(92, 88, 12, 6, plum[4]).rect(92, 88, 12, 1, plum[6]).blob([[94, 88], [94, 84], [98, 79], [102, 84], [102, 88]], gold[4]).blob([[96, 88], [98, 83], [100, 88]], cream), ink);
  flask(p, [[94, 44], [94, 50], [84, 56], [80, 66], [85, 76], [98, 80], [111, 76], [116, 66], [112, 56], [102, 50], [102, 44]], 60, [glow, cream]);
  for (const [x, y, r] of [[90, 68, 1.4], [103, 64, 1], [108, 70, 1.6], [96, 73, 1], [99, 66, 1.4]]) p.ring(x, y, r, r, cream);
  p.line([[86, 60], [84, 66], [86, 71]], '#ffffff');
  part(p, (l) => l.poly([[80, 27], [116, 27], [102, 40], [102, 46], [94, 46], [94, 40]], (x) => (x > 104 ? gold[2] : x > 98 ? gold[3] : gold[4])).oval(98, 27, 18, 4, gold[5]).oval(98, 27, 15, 2.6, cream), ink);
  spark(p, 98, 20, 5, cream, ink); spark(p, 88, 17, 3, gold[5]); spark(p, 108, 15, 3, gold[5]);
  // The cooler: a glass pillar with the pipe going round in it.
  part(p, (l) => l.curve([[111, 56], [116, 46], [126, 41], [137, 42], [138, 50]], grey[5], 3), ink);
  p.curve([[111, 55], [116, 45], [126, 40], [136, 41]], gold[6]);
  part(p, (l) => l.rect(133, 91, 12, 3, gold[2]).rect(126, 48, 26, 43, plum[2]).rect(126, 48, 1, 43, grey[6]).rect(151, 48, 1, 43, grey[3]).rect(124, 46, 30, 3, gold[4]).rect(124, 46, 30, 1, gold[6]).rect(124, 88, 30, 3, gold[3]).rect(124, 88, 30, 1, gold[5]), ink);
  p.rect(127, 58, 24, 30, '#4a3b86').rect(127, 58, 24, 1, violet[5]);
  for (let k = 0; k < 6; k++) { const y = 52 + k * 6; p.line([[147, y + 1], [130, y + 4]], gold[2], 1); part(p, (l) => l.line([[130, y - 2], [139, y + 2], [148, y + 1]], gold[k > 3 ? 4 : 5], 2), ink); }
  p.rect(128, 50, 1, 30, grey[5]);
  part(p, (l) => l.curve([[153, 84], [160, 82], [160, 60], [166, 53], [176, 52], [179, 56]], grey[5], 3), ink);
  p.curve([[153, 83], [159, 81], [159, 60], [165, 52], [175, 51]], gold[6]);
  part(p, (l) => l.poly([[180, 58], [182, 62], [180, 64], [178, 62]], cream), ink);

  // The bottle. What is in it turns slowly, and has stars.
  const swirl = (x, y) => { const u = (x - 180) / 17, v = (y - 81) / 9, r = Math.hypot(u, v), a = Math.atan2(v, u), k = sin(a * 2 - r * 6.5); return r < 0.22 ? cream : k > 0.45 ? (r < 0.7 ? gold[5] : gold[4]) : k > -0.1 ? violet[5] : k > -0.6 ? violet[4] : violet[3]; };
  p.oval(181, 95, 21, 1.4, wood[2]);
  const bottle = flask(p, [[175, 66], [175, 71], [164, 75], [161, 84], [163, 92], [180, 94], [197, 92], [199, 84], [196, 75], [185, 71], [185, 66]], 74, [swirl, cream]);
  for (const [x, y] of [[168, 80], [191, 78], [186, 89], [173, 90], [194, 86]]) if (bottle.has(x, y)) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], cream).dot(x, y, '#ffffff');
  part(p, (l) => l.rect(173, 66, 15, 3, grey[5]).rect(173, 66, 15, 1, grey[6]), ink);
  p.curve([[175, 72], [168, 77], [165, 84]], '#ffffff');
  part(p, (l) => l.rect(204, 87, 7, 7, wood[5]).rect(204, 87, 7, 1, cream).rect(209, 88, 2, 6, wood[4]), ink);

  // The cat, who has been promised nothing and is waiting anyway.
  part(p, (l) => l.curve([[244, 91], [254, 88], [253, 76], [257, 70]], plum[2], 4).blob([[224, 94], [222, 82], [226, 70], [236, 67], [246, 76], [249, 94]], plum[2]).poly([[222, 58], [221, 48], [228, 54]], plum[2]).poly([[233, 54], [241, 48], [240, 60]], plum[2]).oval(231, 60, 10, 8, plum[2]).rect(224, 90, 6, 4, plum[2]), '#8a6a9c');
  p.poly([[223, 56], [222, 51], [226, 55]], violet[3]).poly([[236, 55], [240, 51], [239, 57]], violet[3]);
  p.oval(226, 60, 2, 2, gold[5]).oval(235, 60, 2, 2, gold[5]).rect(225, 59, 1, 3, ink).rect(234, 59, 1, 3, ink).rect(230, 64, 2, 1, violet[5]).rect(226, 90, 1, 4, '#8a6a9c').curve([[242, 78], [238, 86], [240, 93]], plum[4]);
  part(p, (l) => l.curve([[224, 70], [231, 72], [238, 69]], gold[4], 2).oval(230, 74, 1.6, 1.6, gold[6]), null);

  // Two old books with a candle on them, and three cards that have already been drawn.
  part(p, (l) => l.rect(4, 86, 32, 8, violet[2]).rect(4, 86, 32, 1, violet[4]).rect(33, 87, 3, 6, cream).rect(9, 86, 2, 8, gold[4]).rect(27, 86, 2, 8, gold[4]).rect(7, 79, 26, 7, wood[4]).rect(7, 79, 26, 1, wood[6]).rect(7, 80, 3, 5, cream).rect(14, 79, 2, 7, gold[3]), ink);
  part(p, (l) => l.rect(17, 68, 7, 11, cream).rect(22, 69, 2, 10, gold[5]).rect(17, 70, 2, 5, '#ffffff').rect(14, 77, 13, 2, gold[3]).blob([[18, 66], [18, 62], [20.5, 57], [23, 62], [23, 66]], gold[4]).rect(20, 62, 2, 4, cream), ink);
  const card = (x, y, lean, art) => part(p, (l) => { l.poly([[x + lean, y], [x + 13 + lean, y], [x + 13, y + 21], [x, y + 21]], cream); l.each((c, i, j) => { const u = i - x - lean * (1 - (j - y) / 21), v = j - y; return u < 1.6 || u > 11.2 || v < 2 || v > 18 ? c : art(u - 6.5, v - 10); }); }, ink);
  card(42, 72, 1, (u, v) => { const r = Math.hypot(u, v); return r < 2.6 ? gold[4] : r < 5 && Math.cos(Math.atan2(v, u) * 8) > 0.2 ? gold[3] : plum[4]; });
  card(57, 73, 1, (u, v) => { const q = Math.abs(u), z = Math.abs(v + 2); return v > 4 ? (Math.abs(u + sin(v * 2)) < 3 ? violet[5] : violet[4]) : Math.sqrt(q) + Math.sqrt(z) < 2.15 ? (u > 0.4 ? gold[4] : cream) : '#3a2c66'; });
  return p;
};
