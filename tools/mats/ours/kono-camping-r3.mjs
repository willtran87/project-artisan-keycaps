// Our own: a camper van by a lake, early in the morning.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { glints, hills, part, pine } from '../bits.mjs';

export const shows = 'A plum camper van under firs, two folding chairs, and a canoe tied to a jetty on a misty lake.';

const cream = '#f1e9de', ink = '#0b2a2c', leaf = shades('#1c5550'), sage = shades('#6c8c75'), lake = shades('#94b7bb'), plum = shades('#7a4146'), wood = shades('#a5765a'), warm = '#ffdf9c', white = '#fbf6ec';

export default (w, h) => {
  const p = new Pic(w, h, bands(['#cfdcd9', '#dfe3da', '#ebe6da', cream, '#f6e3cc'], (x, y) => y / 58, { soft: 0.5 }));
  // Ridges, each one behind the mist of the next.
  const mist = (c) => (x, y, top) => (y - top > 9 + (x % 3) ? mix(c, cream, 0.45) : y - top > 6 && (x + y) % 2 ? mix(c, cream, 0.45) : c);
  hills(p, 34, 12, 46, mist('#b9cbc6'), 4);
  hills(p, 44, 10, 38, mist('#93b0a8'), 9);
  hills(p, 53, 7, 30, mist(sage[4]), 2);
  for (let x = 3; x < w; x += 5) pine(p, x + (x % 3), 63, 9 + ((x * 7) % 6), [sage[1], sage[2], sage[2], sage[3], sage[3]]);

  // The lake, with the ridge standing on its head in it.
  p.rect(0, 62, w, h, bands([mix(sage[4], lake[4], 0.5), lake[4], lake[5], lake[5], lake[4], lake[3]], (x, y) => (y - 62) / 50, { soft: 0.6 }));
  p.rect(0, 62, w, 1, sage[2]);
  glints(p, 65, 110, [white, lake[3], lake[6]], 3, { n: 90, x0: 96 });

  // The bank on the left.
  const bank = part(p, (l) => l.blob([[-20, 78], [30, 74], [80, 76], [112, 82], [128, 90], [118, 99], [126, 108], [112, 124], [-20, 130]], bands([sage[5], sage[4], sage[3]], (x, y) => (y - 74) / 44, { soft: 0.6 })), ink);
  for (let i = 0; i < 46; i++) { const x = (i * 37) % 122, y = 82 + ((i * 23) % 32); if (bank.has(x + 3, y) && bank.has(x, y + 2)) p.dots([[x, y], [x + 1, y - 1], [x + 3, y], [x + 2, y - 1]], sage[2]); }

  // Firs over the van.
  for (const [x, y, n] of [[8, 84, 74], [27, 80, 62], [98, 82, 54], [111, 86, 40]]) pine(p, x, y, n, leaf, { edge: ink });

  // The van.
  p.oval(62, 95, 36, 3, sage[1]);
  part(p, (l) => {
    l.blob([[33, 62], [36, 53], [44, 50], [80, 50], [87, 54], [93, 67], [96, 75], [96, 88], [32, 88]], plum[4]);
    l.each((c, x, y) => (y < 68 ? (y < 53 ? white : cream) : y > 84 ? plum[2] : c));
    l.line([[32, 68], [95, 68]], white).line([[32, 69], [96, 69]], plum[2]);
    for (const [a, b] of [[38, 49], [52, 63], [66, 76]]) { l.rect(a, 56, b - a, 10, ink).rect(a + 1, 57, b - a - 2, 8, warm).rect(a + 1, 57, 2, 8, plum[5]).rect(b - 3, 57, 2, 8, plum[5]); }
    l.poly([[80, 56], [85, 56], [90, 66], [80, 66]], lake[3]).line([[82, 57], [86, 65]], white);
    l.rect(64, 71, 1, 15, plum[2]).rect(78, 71, 1, 15, plum[2]).rect(74, 76, 3, 1, white).rect(93, 75, 3, 4, warm).rect(30, 85, 68, 2, lake[3]);
  }, ink);
  for (const x of [44, 84]) part(p, (l) => l.oval(x, 89, 5, 5, '#26393a').oval(x, 89, 2, 2, lake[5]), ink);
  // Its roof rack, with a rolled tent and a case.
  part(p, (l) => l.rect(42, 48, 36, 1, ink).rect(45, 43, 14, 5, sage[4]).rect(45, 43, 14, 1, sage[6]).rect(49, 43, 1, 5, plum[3]).rect(55, 43, 1, 5, plum[3]).rect(62, 41, 12, 7, wood[3]).rect(62, 41, 12, 1, wood[5]).rect(67, 40, 3, 1, ink), ink);

  // Lights on a string from the van to a fir.
  const rope = Array.from({ length: 25 }, (_, i) => [80 + i * 0.8, 47 + 7 * Math.sin((i / 24) * Math.PI) - i * 0.45]);
  p.line(rope, ink);
  for (const i of [3, 8, 13, 18, 23]) p.rect(Math.round(rope[i][0]), Math.round(rope[i][1]) + 1, 2, 2, warm).dot(rope[i][0], rope[i][1] + 3, '#f0b45c');

  // Two chairs, a crate with a kettle, and the fire they are looking past.
  for (const [x, c] of [[20, plum], [102, lake]]) part(p, (l) => l.line([[x, 101], [x + 9, 92]], wood[2], 1).line([[x + 9, 101], [x, 92]], wood[2], 1).poly([[x - 1, 82], [x + 2, 82], [x + 3, 93], [x, 93]], c[3]).rect(x, 91, 10, 3, c[4]).rect(x, 91, 10, 1, c[5]), ink);
  part(p, (l) => l.rect(40, 97, 13, 8, wood[4]).rect(40, 97, 13, 1, wood[6]).rect(40, 101, 13, 1, wood[2]).oval(46, 93, 3, 3, lake[3]).rect(44, 90, 5, 1, lake[5]).line([[49, 93], [52, 91]], lake[3]).ring(46, 90, 3, 3, ink), ink);
  part(p, (l) => l.line([[72, 106], [86, 102]], wood[2], 2).line([[72, 102], [86, 106]], wood[3], 2).blob([[74, 102], [75, 96], [79, 89], [81, 94], [84, 96], [84, 102]], '#e8743b').blob([[77, 102], [79, 95], [82, 102]], warm), ink);
  p.dots([[80, 85], [83, 82], [79, 78]], '#e8743b');

  // The jetty, and the canoe tied to it.
  for (const x of [132, 152, 172, 188]) p.rect(x, 92, 2, 14, ink).rect(x, 92, 1, 12, wood[3]).rect(x - 1, 107, 5, 1, lake[2]);
  part(p, (l) => { l.poly([[110, 88], [190, 88], [194, 95], [112, 95]], wood[4]); for (let x = 113; x < 194; x += 5) l.line([[x, 88], [x + 2, 95]], wood[2]); l.line([[110, 88], [190, 88]], wood[6]); l.line([[112, 95], [194, 95]], wood[1]); }, ink);
  p.oval(218, 103, 30, 2, lake[2]);
  part(p, (l) => l.blob([[188, 88], [194, 94], [218, 95], [243, 94], [249, 88], [246, 99], [236, 104], [201, 104], [191, 99]], (x, y) => (y > 100 ? plum[2] : y > 97 ? plum[3] : plum[4])).line([[190, 90], [196, 95], [218, 96], [241, 95], [247, 90]], white).line([[205, 95], [205, 98]], wood[4], 2).line([[230, 95], [230, 98]], wood[4], 2).line([[212, 97], [238, 84]], wood[5]).oval(239, 83, 3, 1.6, wood[4], -0.5), ink);
  p.curve([[193, 91], [190, 95], [185, 92]], cream);

  // Reeds on the right, and two ducks that were here first.
  for (let i = 0; i < 15; i++) { const x = 214 + ((i * 11) % 46), y = 117 - (i % 3); const n = 9 + ((i * 5) % 9); p.curve([[x, y], [x + 1, y - n * 0.6], [x + 3 - (i % 3) * 2, y - n]], i % 2 ? leaf[3] : leaf[4]); if (i % 4 === 0) p.rect(x + 2 - (i % 3), y - n - 4, 2, 5, wood[2]); }
  for (const [x, y] of [[150, 74], [164, 79]]) { part(p, (l) => l.oval(x, y, 4, 2, white).rect(x - 5, y - 4, 3, 4, leaf[3]).dot(x - 6, y - 2, '#e8a03b').line([[x + 3, y - 1], [x + 6, y - 3]], plum[3]), ink); p.line([[x - 8, y + 4], [x + 10, y + 4]], white); }
  return p;
};
