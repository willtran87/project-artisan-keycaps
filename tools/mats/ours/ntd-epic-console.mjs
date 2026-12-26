// Our own: inside the head of a very large robot. It is out fishing, and the two at the controls are having a quiet day.
import { Pic, bands, shades } from '../kit.mjs';
import { glints, hills, part } from '../bits.mjs';

export const shows = 'The view out through the eyes of a giant robot that is fishing in a bay, with a goose as co-pilot.';

const ink = '#111015', iron = ['#1b1b1c', '#27272a', '#39393d', '#525256', '#6c6c6d', '#949496'], pale = shades('#bdbcbc'), plum = shades('#4f4a7e'), dusk = ['#1d1a30', '#272340', '#332e55', '#423c6a'], amber = '#f0b45c', rose = '#d2607c', mint = '#8fc7b0';

/** Merge the shades that are nearest to each other, the rarer into the commoner, until `n` are left. */
function fewer(p, n) {
  const list = p.colours().map(([c]) => c), rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), to = {};
  while (list.length > n) { let best = [1e9]; list.forEach((a, i) => list.slice(0, i).forEach((b) => { const x = rgb(a), y = rgb(b), d = x.reduce((s, v, k) => s + (v - y[k]) ** 2, 0); if (d < best[0]) best = [d, i, b]; })); to[list[best[1]]] = best[2]; list.splice(best[1], 1); }
  return p.each((c) => { while (to[c]) c = to[c]; return c; });
}

export default (w, h) => {
  // Outside: a grey bay early in the day.
  const p = new Pic(w, h, bands(['#d9d8dc', '#e2e0e0', '#ebe8e4', '#f1ede6'], (x, y) => y / 42, { soft: 0.6 }));
  p.oval(66, 25, 8, 8, '#fbf8ef');
  hills(p, 36, 9, 40, '#c6c3cc', 6);
  hills(p, 41, 6, 26, '#aba8b8', 3);
  for (const [x, y, c] of [[93, 38, 0], [97, 34, 1], [101, 37, 0], [104, 31, 1], [109, 36, 0], [146, 37, 0], [150, 33, 1], [155, 36, 0]]) p.rect(x, y, 4 - c, 12, '#97949f').rect(x, y, 1, 12, '#c6c3cc');
  p.rect(0, 44, w, 60, bands(['#c9c8cd', '#b7b6bd', '#a3a2ac', '#8d8b99'], (x, y) => (y - 44) / 34, { soft: 0.6 })).rect(0, 44, w, 1, '#8d8b99');
  glints(p, 46, 68, ['#ebe8e4', '#8d8b99', '#d9d8dc'], 5, { n: 70 });
  // A small boat for scale, and the float.
  part(p, (l) => l.poly([[25, 51], [41, 51], [38, 55], [28, 55]], plum[3]).rect(34, 46, 5, 5, pale[5]).rect(29, 47, 2, 4, rose).rect(29, 45, 2, 2, ink), ink);
  p.line([[24, 57], [44, 57]], '#ebe8e4');
  // Its own rod, arm and hand, out of the right eye.
  p.line([[216, 60], [150, 30], [58, 14]], ink, [5, 3.4, 2]).line([[216, 59], [150, 29], [80, 17]], plum[5]);
  p.line([[58, 14], [49, 34], [47, 56]], '#fbf8ef');
  part(p, (l) => l.oval(47, 58, 3, 3, rose).rect(44, 58, 7, 2, '#fbf8ef'), ink); p.line([[40, 63], [55, 63]], '#ebe8e4').line([[43, 65], [51, 65]], '#ebe8e4');
  part(p, (l) => l.poly([[214, 60], [226, 48], [262, 62], [262, 90], [232, 84]], plum[4]).rim(() => plum[6], () => plum[2]).line([[238, 53], [232, 80]], plum[2]).line([[248, 60], [246, 84]], plum[2]), ink);
  for (let i = 0; i < 4; i++) part(p, (l) => l.line([[222 - i * 7, 54 - i * 3], [217 - i * 7, 63 - i * 3]], iron[4], 6).line([[220 - i * 7, 52 - i * 3], [217 - i * 7, 58 - i * 3]], iron[5], 1), ink);
  part(p, (l) => l.line([[224, 52], [212, 44]], iron[4], 7).line([[222, 48], [212, 41]], iron[5]), ink);
  // A gull has found the rod.
  part(p, (l) => l.oval(160, 27, 4, 2, '#fbf8ef').oval(156, 23, 2, 2, '#fbf8ef').rect(153, 23, 2, 1, amber).line([[160, 26], [166, 28]], '#949496').rect(160, 30, 1, 3, amber).dot(156, 22, ink), ink);

  // The inside of the head: plates and ribs, with the two eyes cut out of it.
  const eye = (x, y, cx, more = 0) => (Math.abs(x - cx) / (49 + more)) ** 3.2 + (Math.abs(y - 37) / (29 + more)) ** 3.2 <= 1, eyes = (x, y, more) => eye(x, y, 70, more) || eye(x, y, 190, more);
  const wall = p.layer().all(bands([dusk[2], dusk[1], dusk[1], dusk[0]], (x, y) => y / 90, { soft: 0.5 }));
  for (const x of [8, 130, 252]) wall.rect(x - 7, 0, 14, 90, dusk[2]).rect(x - 7, 0, 1, 90, dusk[3]).rect(x + 6, 0, 1, 90, dusk[0]);
  wall.rect(0, 0, w, 6, dusk[0]).rect(0, 6, w, 1, dusk[3]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (eyes(x, y, 0)) wall.px[y * w + x] = null; else if (eyes(x, y, 1)) wall.dot(x, y, ink); else if (eyes(x, y, 5)) wall.dot(x, y, x + y * 1.6 < (x < 130 ? 118 : 238) ? iron[5] : iron[3]); else if (eyes(x, y, 6)) wall.dot(x, y, ink);
  p.put(wall);
  for (const cx of [70, 190]) for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * Math.PI, f = (v) => Math.sign(v) * Math.abs(v) ** 0.62; p.dot(cx + 52 * f(Math.cos(a)), 37 + 32 * f(Math.sin(a)), iron[1]); }
  // Between them: dials, one above the other.
  for (const [y, a] of [[17, -0.8], [34, -2.2]]) part(p, (l) => l.oval(130, y, 6, 6, pale[4]).ring(130, y, 6, 6, iron[4]).line([[130, y], [130 + 4 * Math.cos(a), y + 4 * Math.sin(a)]], rose), ink);
  for (const [i, c] of [mint, amber, rose].entries()) p.rect(125 + i * 4, 45, 3, 3, c).rect(125 + i * 4, 48, 3, 1, ink);

  // The console, all the way across.
  part(p, (l) => { l.poly([[-2, 82], [30, 74], [230, 74], [262, 82], [262, 118], [-2, 118]], bands([plum[3], plum[3], plum[2]], (x, y) => (y - 74) / 42, { soft: 0.4 })).line([[-2, 82], [30, 74], [230, 74], [262, 82]], plum[6]).line([[-2, 83], [30, 75], [230, 75], [262, 83]], plum[4]); }, ink);
  const panel = (x, y, n, m, c = dusk[1]) => p.rect(x, y, n, m, c).rect(x, y, n, 1, dusk[0]).rect(x, y + m, n, 1, plum[4]);
  // The fish finder. It has found one.
  panel(6, 87, 46, 24, iron[4]); p.rect(8, 89, 42, 20, '#16302b');
  for (const x of [18, 29, 40]) p.rect(x, 89, 1, 20, '#1f453c'); p.rect(8, 98, 42, 1, '#1f453c');
  p.blob([[13, 99], [20, 93], [30, 93], [38, 98], [30, 105], [20, 105]], mint).poly([[36, 98], [46, 92], [44, 99], [46, 106]], mint).rect(18, 96, 2, 2, '#16302b').curve([[24, 95], [26, 99], [24, 103]], '#16302b');
  // Switches, buttons and levers.
  panel(112, 80, 36, 11);
  for (let i = 0; i < 8; i++) p.rect(114 + i * 4, 82, 3, 3, [amber, pale[4], rose, pale[4], mint, pale[4], amber, pale[4]][i]).rect(114 + i * 4, 87, 3, 2, i % 3 ? pale[2] : pale[5]);
  for (const [x, y, c] of [[118, 95, rose], [130, 98, amber], [142, 94, pale[5]]]) { p.rect(x - 1, y + 2, 5, 18, dusk[0]); part(p, (l) => l.rect(x, y + 4, 3, 7, iron[5]).rect(x - 2, y, 7, 5, c), ink); }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) p.rect(56 + i * 3 - j, 80 + j * 4, 2, 2, (i + j) % 3 ? pale[3] : amber);
  panel(212, 82, 20, 9);
  for (let i = 0; i < 4; i++) p.rect(214 + i * 4, 84, 3, 5, i === 1 ? rose : pale[3]).rect(214 + i * 4, 84, 3, 2, i === 1 ? '#f0a0b0' : pale[5]);
  part(p, (l) => l.oval(246, 97, 8, 8, pale[4]).ring(246, 97, 8, 8, iron[4]).line([[246, 97], [251, 92]], rose).line([[246, 97], [242, 97]], ink), ink);

  // The pilot, from behind, with headphones and a mug.
  part(p, (l) => l.line([[98, 76], [109, 72], [111, 62]], rose, [7, 6, 5]).oval(111, 60, 2, 2, '#d9a98c'), ink);
  part(p, (l) => l.rect(108, 50, 8, 9, '#fbf8ef').rect(114, 50, 2, 9, pale[3]).rect(108, 53, 8, 2, plum[4]).rect(116, 52, 2, 1, pale[3]).rect(118, 52, 1, 5, pale[3]).rect(116, 56, 2, 1, pale[3]), ink);
  p.curve([[111, 47], [113, 44], [110, 41], [112, 38]], '#fbf8ef');
  part(p, (l) => l.blob([[62, 84], [68, 73], [84, 70], [100, 73], [106, 84], [106, 100], [62, 100]], rose).each((c, x) => (x > 96 ? '#a8425f' : c)), ink);
  part(p, (l) => l.rect(80, 64, 9, 9, '#c08d72').blob([[73, 58], [74, 49], [84, 45], [94, 49], [95, 58], [91, 66], [77, 66]], '#3b2a35').each((c, x, y) => (c === '#3b2a35' && (y < 50 && x < 86) ? '#5b4250' : c)).oval(84, 43, 5, 4, '#3b2a35').rect(81, 40, 4, 1, '#5b4250'), ink);
  part(p, (l) => l.rect(70, 53, 4, 9, iron[4]).rect(94, 53, 4, 9, iron[4]).rect(70, 53, 1, 9, iron[5]), ink); p.curve([[72, 52], [75, 45], [84, 42], [93, 45], [96, 52]], iron[5]);
  // The co-pilot.
  part(p, (l) => l.blob([[166, 98], [170, 84], [182, 77], [198, 80], [206, 90], [208, 104], [166, 106]], '#fbf8ef').each((c, x, y) => (x > 194 + (y - 90) * 0.2 ? '#c6c3cc' : c)), ink);
  part(p, (l) => l.curve([[182, 86], [176, 74], [179, 60], [178, 50]], '#fbf8ef', [15, 9, 8, 9]).oval(177, 49, 7, 5, '#fbf8ef').each((c, x, y) => (x > 181 && y > 52 ? '#c6c3cc' : c)), ink);
  part(p, (l) => l.poly([[171, 46], [171, 53], [161, 52], [161, 50]], amber).line([[161, 52], [170, 52]], '#b87a34'), ink); p.rect(173, 47, 2, 2, ink);
  part(p, (l) => l.oval(181, 50, 3, 4, iron[4]).oval(180, 49, 1, 2, iron[5]), ink); p.curve([[181, 45], [179, 42], [175, 43]], iron[5]);
  // Their two seats.
  for (const x of [84, 187]) part(p, (l) => l.blob([[x - 21, 92], [x - 15, 85], [x + 15, 85], [x + 21, 92], [x + 22, 120], [x - 22, 120]], iron[3]).rim(() => iron[5], () => iron[1]).rect(x - 14, 92, 29, 24, iron[2]).rect(x - 14, 92, 29, 1, iron[1]).rect(x - 14, 103, 29, 1, iron[1]).rect(x, 92, 1, 24, iron[1]), ink);
  // Its lunch.
  part(p, (l) => l.line([[222, 101], [219, 92]], '#97949f', 4).poly([[214, 92], [219, 94], [223, 89], [220, 86], [218, 90], [214, 88]], '#97949f').line([[229, 101], [231, 94]], pale[3], 4).poly([[227, 90], [231, 95], [236, 92], [233, 89], [231, 91], [229, 88]], pale[3]).poly([[213, 99], [237, 99], [234, 114], [216, 114]], iron[4]).rect(212, 98, 26, 2, iron[5]).rect(218, 101, 2, 12, iron[5]).rect(214, 106, 22, 1, iron[2]), ink);
  return fewer(p, 45);
};
