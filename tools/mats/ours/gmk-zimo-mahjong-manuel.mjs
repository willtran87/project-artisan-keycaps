// Our own: a late game of mahjong, seen from the fourth chair. The cat has not blinked for an hour.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A night game of mahjong against a grandmother, a cat and a man in a cap, with neon signs in the window.';

const black = '#010302', ink = '#050a0a', amber = shades('#d89923'), blue = shades('#1f93a8'), pink = shades('#c2557f'), green = shades('#3f8a55'), ivory = '#f5ecd6', shade = '#d3c4a4', white = '#fffaf0', wood = shades('#7a4a2c'), skin = shades('#d9a273'), coal = shades('#33363c');

/** Mahjong faces, drawn in a field 11 wide and 18 high. No writing: circles, sticks and a bird. */
const disc = (l, x, y, r, c) => { l.oval(x, y, r, r, c[3]); if (r > 1.5) l.oval(x, y, r - 1.4, r - 1.4, ivory).oval(x, y, Math.max(0.2, r - 2.4), Math.max(0.2, r - 2.4), pink[3]); else l.dot(x, y, ivory); };
const stick = (l, x, y, c, n = 7) => l.rect(x, y, 2, n, c[3]).rect(x, y, 1, n, c[5]).rect(x - 0, y + (n >> 1), 2, 1, c[1]);
const FACES = {
  one: (l, x, y) => { l.oval(x + 5, y + 8, 5, 5, blue[3]).oval(x + 5, y + 8, 3.6, 3.6, ivory).oval(x + 5, y + 8, 2.4, 2.4, pink[3]).dot(x + 5, y + 8, ivory); for (let i = 0; i < 8; i++) l.dot(x + 5 + 4 * Math.cos(i * 0.785), y + 8 + 4 * Math.sin(i * 0.785), green[3]); },
  two: (l, x, y) => { disc(l, x + 5, y + 3, 3, green); disc(l, x + 5, y + 13, 3, blue); },
  three: (l, x, y) => { disc(l, x + 2, y + 2, 2, blue); disc(l, x + 5, y + 8, 2, pink); disc(l, x + 8, y + 14, 2, green); },
  five: (l, x, y) => { disc(l, x + 2, y + 2, 2, blue); disc(l, x + 8, y + 2, 2, green); disc(l, x + 5, y + 8, 2, pink); disc(l, x + 2, y + 14, 2, green); disc(l, x + 8, y + 14, 2, blue); },
  sticks2: (l, x, y) => { stick(l, x + 5, y, blue); stick(l, x + 5, y + 9, green); },
  sticks3: (l, x, y) => { stick(l, x + 5, y, blue); stick(l, x + 2, y + 9, green); stick(l, x + 8, y + 9, green); },
  sticks4: (l, x, y) => { stick(l, x + 2, y, blue); stick(l, x + 8, y, green); stick(l, x + 2, y + 9, green); stick(l, x + 8, y + 9, blue); },
  sticks6: (l, x, y) => { for (const a of [1, 5, 9]) { stick(l, x + a, y, green); stick(l, x + a, y + 9, blue); } },
  sticks7: (l, x, y) => { stick(l, x + 5, y, pink, 5); for (const a of [1, 5, 9]) { stick(l, x + a, y + 6, green, 5); stick(l, x + a, y + 12, blue, 5); } },
  sticks8: (l, x, y) => { for (const a of [0, 3, 6, 9]) { stick(l, x + a, y, green); stick(l, x + a, y + 9, a % 9 ? pink : green); } },
  bird: (l, x, y) => l.poly([[x + 1, y + 17], [x + 4, y + 8], [x + 8, y + 10], [x + 6, y + 17]], green[3]).line([[x + 3, y + 16], [x + 6, y + 10]], blue[4]).oval(x + 6, y + 7, 3, 3, green[4]).oval(x + 7, y + 3, 1.8, 1.8, pink[3]).rect(x + 9, y + 3, 2, 1, amber[3]).dot(x + 7, y + 2, white).line([[x + 5, y + 6], [x + 7, y + 9]], blue[3]),
};

export default (w, h) => {
  const p = new Pic(w, h, black);
  // The window, and the street in it: walls, lit rooms, and signs that are pictures.
  p.rect(0, 0, w, 62, '#0c1216'); for (const [x, y, n] of [[4, 8, 40], [60, 0, 34], [104, 10, 52], [166, 2, 36], [214, 12, 46]]) { p.rect(x, y, n, 60 - y, '#141d23'); for (let j = y + 5; j < 58; j += 9) for (let i = x + 4; i < x + n - 4; i += 8) p.rect(i, j, 4, 5, hash(i, j, 1, 1) < 0.24 ? '#6b4a1a' : '#0c1216'); }
  const sign = (x, y, a, b, c, draw) => { p.rect(x - 1, y - 1, a + 2, b + 2, c[0]).rect(x, y, a, b, c[1]).rect(x + 2, y + 2, a - 4, b - 4, ink); p.line([[x + 1, y], [x + a - 2, y], [x + a - 1, y + 1], [x + a - 1, y + b - 2], [x + a - 2, y + b - 1], [x + 1, y + b - 1], [x, y + b - 2], [x, y + 1], [x + 1, y]], c[4]); draw(p, x, y); };
  // A teapot, a string of lanterns, a fish, a flower, a stem of bamboo, and a bowl of noodles.
  sign(6, 5, 38, 27, amber, (l, x, y) => l.line(smooth([[x + 11, y + 11], [x + 9, y + 17], [x + 13, y + 22], [x + 24, y + 22], [x + 28, y + 17], [x + 26, y + 11], [x + 11, y + 11]]), amber[5]).line([[x + 27, y + 18], [x + 32, y + 11]], amber[5]).curve([[x + 10, y + 13], [x + 5, y + 14], [x + 10, y + 20]], amber[5]).line([[x + 14, y + 9], [x + 23, y + 9]], pink[5]).rect(x + 18, y + 6, 2, 2, pink[5]));
  sign(52, 3, 15, 44, pink, (l, x, y) => { l.rect(x + 7, y + 3, 1, 38, amber[4]); for (const j of [6, 18, 30]) l.oval(x + 7, y + j + 4, 4, 4, ink).ring(x + 7, y + j + 4, 4, 4, pink[5]).ring(x + 7, y + j + 4, 1.4, 4, pink[5]).rect(x + 5, y + j - 1, 5, 1, amber[5]).rect(x + 5, y + j + 9, 5, 1, amber[5]); });
  sign(74, 8, 42, 22, blue, (l, x, y) => l.curve([[x + 6, y + 11], [x + 15, y + 5], [x + 26, y + 8], [x + 35, y + 15]], blue[5]).curve([[x + 6, y + 11], [x + 15, y + 17], [x + 26, y + 14], [x + 35, y + 6]], blue[5]).line([[x + 35, y + 6], [x + 33, y + 11], [x + 35, y + 15]], blue[5]).rect(x + 11, y + 9, 2, 2, white).curve([[x + 16, y + 7], [x + 18, y + 11], [x + 16, y + 15]], amber[5]));
  sign(146, 6, 30, 26, pink, (l, x, y) => { for (let i = 0; i < 5; i++) { const t = -Math.PI / 2 + i * 1.257; l.ring(x + 15 + 5.4 * Math.cos(t), y + 13 + 5.4 * Math.sin(t), 3, 3, pink[5]); } l.oval(x + 15, y + 13, 1.4, 1.4, amber[5]); });
  sign(184, 4, 14, 40, green, (l, x, y) => { for (const j of [3, 13, 23]) l.line([[x + 5, y + j], [x + 5, y + j + 8]], green[6]).line([[x + 8, y + j], [x + 8, y + j + 8]], green[6]).rect(x + 5, y + j + 9, 4, 1, green[6]); l.line([[x + 9, y + 11], [x + 11, y + 7]], blue[5]).line([[x + 4, y + 21], [x + 2, y + 16]], blue[5]).line([[x + 9, y + 31], [x + 11, y + 27]], blue[5]); });
  sign(206, 7, 46, 24, amber, (l, x, y) => l.line([[x + 10, y + 12], [x + 36, y + 12], [x + 31, y + 20], [x + 15, y + 20], [x + 10, y + 12]], amber[5]).curve([[x + 13, y + 10], [x + 17, y + 7], [x + 21, y + 10], [x + 25, y + 7], [x + 29, y + 10], [x + 33, y + 8]], blue[5]).line([[x + 26, y + 10], [x + 38, y + 3]], pink[5]).line([[x + 29, y + 10], [x + 40, y + 5]], pink[5]));
  // Rain on the glass, and the frame.
  for (let i = 0; i < 34; i++) { const x = Math.floor(hash(i, 1, 7, 2) * w), y = Math.floor(hash(i, 2, 7, 2) * 54); if (p.get(x, y) === '#0c1216' || p.get(x, y) === '#141d23') p.line([[x, y], [x, y + 2]], blue[1]); }
  for (const x of [-2, 127, 257]) p.rect(x, 0, 5, 62, ink).rect(x + 1, 0, 1, 62, coal[3]); p.rect(0, 58, w, 5, ink).rect(0, 58, w, 1, coal[4]);

  // Three players. Grandmother has four more rounds in her.
  const body = (x, c, wide) => { const l = part(p, (q) => q.blob([[x - wide, 86], [x - wide + 1, 62], [x - 9, 54], [x + 9, 54], [x + wide - 1, 62], [x + wide, 86]], c[3]), ink); l.each((v, a) => (v === ink ? v : a < x - wide + 5 ? c[4] : a > x + wide - 8 ? c[1] : v)); p.put(l); };
  body(42, pink, 24); for (const [x, y] of [[26, 66], [34, 73], [54, 64], [60, 73], [28, 77], [48, 74]]) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], amber[5]).dot(x, y, white);
  part(p, (l) => l.oval(43, 26, 6, 5, coal[5]).oval(42, 39, 13, 13, coal[5]).blob([[32, 36], [38, 32], [50, 33], [54, 40], [51, 50], [43, 54], [35, 50]], skin[4]).poly([[36, 54], [50, 54], [46, 61], [42, 63], [38, 60]], skin[3]), ink);
  p.curve([[33, 33], [40, 29], [50, 31]], '#c9ced1').oval(39, 42, 3, 2.4, skin[6]).oval(49, 42, 3, 2.4, skin[6]).ring(39, 42, 4, 3.4, wood[1]).ring(49, 42, 4, 3.4, wood[1]).line([[43, 41], [45, 41]], wood[1]).rect(39, 42, 2, 1, ink).rect(49, 42, 2, 1, ink).curve([[40, 49], [44, 50], [48, 48]], wood[1]).line([[34, 45], [35, 47]], skin[2]).line([[53, 45], [52, 47]], skin[2]).oval(31, 45, 1, 1, green[5]);
  body(214, blue, 25); part(p, (l) => l.oval(213, 39, 12, 13, skin[3]).poly([[206, 50], [221, 50], [219, 58], [208, 58]], skin[2]).blob([[200, 36], [201, 27], [211, 22], [223, 25], [227, 35], [214, 34]], coal[4]).poly([[200, 33], [214, 33], [212, 37], [195, 37]], coal[2]), ink);
  p.rect(206, 41, 2, 2, ink).rect(214, 41, 2, 2, ink).rect(204, 39, 5, 1, wood[1]).rect(213, 38, 5, 1, wood[1]).poly([[205, 46], [217, 46], [215, 49], [207, 49]], coal[5]).rect(209, 43, 3, 2, skin[2]).line([[214, 58], [214, 80]], blue[1]).line([[205, 27], [212, 25]], coal[6]);

  // The table under its lamp.
  part(p, (l) => l.poly([[44, 71], [216, 71], [296, 120], [-36, 120]], wood[3]), ink); p.line([[44, 71], [216, 71]], wood[5]);
  p.poly([[50, 74], [210, 74], [284, 116], [-24, 116]], bands([green[4], green[3], green[3], green[2]], (x, y) => Math.hypot((x - 130) / 150, (y - 80) / 34), { soft: 0.4 }));

  // The cat, who has the seat opposite.
  part(p, (l) => l.blob([[108, 78], [109, 60], [118, 50], [142, 50], [151, 60], [152, 78]], amber[3]), ink); for (const s of [-1, 1]) for (const y of [59, 64, 69]) p.line([[130 + s * 20, y], [130 + s * 14, y + 1]], wood[2]);
  p.blob([[122, 60], [130, 56], [138, 60], [137, 76], [123, 76]], ivory);
  part(p, (l) => l.poly([[112, 38], [111, 20], [124, 29]], amber[3]).poly([[136, 29], [149, 20], [148, 38]], amber[3]).blob([[110, 40], [114, 31], [124, 27], [136, 27], [146, 31], [150, 40], [146, 51], [130, 56], [114, 51]], amber[4]), ink);
  p.poly([[114, 33], [114, 25], [120, 30]], pink[4]).poly([[140, 30], [146, 25], [146, 33]], pink[4]).blob([[122, 49], [126, 44], [134, 44], [138, 49], [130, 54]], ivory);
  for (const x of [125, 130, 135]) p.rect(x, 28, 2, x === 130 ? 7 : 5, wood[2]); for (const s of [-1, 1]) p.line([[130 + s * 19, 41], [130 + s * 13, 42]], wood[2]).line([[130 + s * 18, 46], [130 + s * 13, 46]], wood[2]).line([[130 + s * 9, 49], [130 + s * 24, 47]], white).line([[130 + s * 9, 51], [130 + s * 23, 53]], white);
  for (const x of [121, 139]) p.oval(x, 40, 4, 3.4, ink).oval(x, 40, 3, 2.6, green[5]).rect(x, 38, 1, 5, ink).dot(x - 2, 39, white);
  p.rect(129, 45, 3, 2, pink[3]).line([[130, 47], [130, 49], [127, 50]], ink).line([[130, 49], [133, 50]], ink);

  // Their tiles, from behind: green backs with a line of ivory over them.
  const row = (x, y, n, lean = 0) => { for (let i = 0; i < n; i++) { const a = x + i * 6, b = Math.round(y + i * lean); p.rect(a - 1, b - 1, 8, 11, ink); } for (let i = 0; i < n; i++) { const a = x + i * 6, b = Math.round(y + i * lean); p.rect(a, b, 5, 2, ivory).rect(a, b + 2, 5, 7, green[4]).rect(a, b + 2, 1, 7, green[5]).rect(a + 4, b + 2, 1, 7, green[2]); } };
  row(95, 68, 12); row(8, 78, 9, -0.45); row(200, 74, 9, 0.45);
  for (const x of [115, 145]) part(p, (l) => l.oval(x, 77, 5, 3, amber[4]), ink).dot(x, 77, ink) && p.rect(x - 2, 78, 1, 2, ink).rect(x + 1, 78, 1, 2, ink);
  // What has been thrown away so far, two dice, and tea.
  const flat = (x, y, c, d) => part(p, (l) => l.poly([[x + 1, y], [x + 9, y], [x + 10, y + 5], [x, y + 5]], ivory).rect(x, y + 5, 11, 1, shade).rect(x, y + 6, 11, 1, green[4]).oval(x + 3, y + 2, 1, 1, c[3]).oval(x + 7, y + 2, 1, 1, d[3]), ink);
  [[82, 80, blue, pink], [95, 80, green, green], [155, 80, pink, blue], [168, 80, amber, green], [181, 79, blue, blue]].forEach((a) => flat(...a));
  for (const [x, y] of [[124, 81], [133, 80]]) part(p, (l) => l.rect(x, y, 6, 6, white).rect(x + 5, y, 1, 6, shade).dot(x + 1, y + 1, pink[3]).dot(x + 3, y + 3, pink[3]).dot(x + 3, y + 1, pink[3]).dot(x + 1, y + 3, pink[3]), ink);
  part(p, (l) => l.poly([[62, 78], [75, 78], [73, 87], [64, 87]], blue[4]).oval(68, 78, 6, 1.6, white).oval(68, 78, 4.6, 0.8, amber[3]).rect(64, 81, 9, 1, white), ink); p.curve([[66, 75], [64, 71], [68, 67], [66, 62]], coal[6]).curve([[71, 74], [73, 70], [70, 66]], coal[6]);

  // Our own hand, on the near edge. The bird that was missing has just come.
  const tile = (x, y, face) => { part(p, (l) => l.rect(x, y, 15, 3, green[4]).rect(x, y, 15, 1, green[5]).rect(x, y + 3, 15, 22, ivory).rect(x, y + 3, 15, 1, white).rect(x, y + 3, 1, 22, white).rect(x + 14, y + 4, 1, 21, shade).rect(x, y + 24, 15, 1, shade), ink); FACES[face](p, x + 2, y + 6); };
  ['one', 'two', 'three', 'sticks2', 'sticks3', 'sticks4', 'five', 'five', 'five', 'sticks6', 'sticks7', 'sticks8', 'bird'].forEach((f, i) => tile(12 + i * 16, 89, f));
  tile(230, 85, 'bird'); for (const [a, b] of [[[226, 86], [223, 83]], [[249, 86], [252, 83]]]) p.line([a, b], amber[5]);
  return p;
};
