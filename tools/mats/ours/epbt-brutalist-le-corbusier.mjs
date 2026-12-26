// Our own: a concrete block across the court, one afternoon, with everybody who lives in it.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A long concrete block on heavy legs in the afternoon sun, with washing, plants and a kite on the roof.';

const con = shades('#8a8687'), dark = shades('#464547'), mid = shades('#5d5b5e'), pale = shades('#a5a2a2'), ink = '#232125', sky = '#cfcac8', white = '#efebe6', sun = shades('#d9a53c'), red = shades('#b8503c'), blue = shades('#4f7387'), leaf = shades('#6f8463'), skin = ['#d9a98a', '#94664c'];

export default (w, h) => {
  const p = new Pic(w, h, bands(['#bdb8b7', sky, '#dcd7d3'], (x, y) => y / 26, { soft: 0.5 }));
  // Other blocks far off, each a little paler.
  for (const [x, y, n, c] of [[-4, 12, 40, '#b3aeae'], [58, 15, 34, '#b3aeae'], [118, 9, 22, '#b3aeae'], [196, 13, 30, '#b3aeae'], [28, 17, 38, con[5]], [150, 16, 40, con[5]]]) { p.rect(x, y, n, 30, c); for (let i = x + 3; i < x + n - 2; i += 5) p.rect(i, y + 3, 3, 1, c === con[5] ? con[4] : con[5]); }

  // The court: slabs, long shadows, a drain.
  p.rect(0, 84, w, 31, pale[4]);
  for (const y of [98, 104, 111]) p.rect(0, y, w, 1, pale[3]);
  for (let x = -60; x < w + 40; x += 26) p.line([[x + 26, 92], [x - 14 + (x - 130) * 0.25, 115]], pale[3]);
  // Under the block it is always evening.
  p.rect(0, 82, 214, 14, dark[2]).rect(0, 93, 214, 3, dark[1]);
  for (const x of [20, 72, 124, 176]) p.rect(x, 84, 16, 9, dark[3]).rect(x + 1, 85, 6, 8, sun[3]).rect(x + 9, 85, 6, 8, dark[1]);

  // The long wall: three floors of deep boxes, eight to a floor. The sun comes in from the top left.
  const X = 6, Y = 24, N = 26, H = 20;
  part(p, (l) => l.rect(X - 4, Y - 4, N * 8 + 6, H * 3 + 5, pale[5]), ink);
  p.rect(X - 4, Y - 4, N * 8 + 6, 1, white).rect(X - 4, Y + H * 3 - 1, N * 8 + 6, 2, con[3]);
  const SIDE = { 1: sun, 4: red, 6: blue, 10: blue, 13: sun, 16: red, 19: blue, 23: sun };
  for (let k = 0; k < 24; k++) {
    const x = X + (k % 8) * N, y = Y + Math.floor(k / 8) * H, paint = SIDE[k] ?? con;
    p.rect(x, y, 23, 17, ink).rect(x + 1, y + 1, 21, 15, mid[3]);
    // The right cheek is in the sun, and the light lies slanting on the back wall.
    p.poly([[x + 17, y + 1], [x + 22, y + 1], [x + 22, y + 16], [x + 17, y + 14]], paint[4]).poly([[x + 17, y + 1], [x + 22, y + 1], [x + 22, y + 5]], paint[2]).rect(x + 17, y + 1, 1, 14, ink);
    p.poly([[x + 1, y + 1], [x + 4, y + 1], [x + 4, y + 14], [x + 1, y + 16]], dark[3]).rect(x + 5, y + 4, 11, 10, ink).rect(x + 6, y + 5, 4, 9, dark[3]).rect(x + 11, y + 5, 4, 9, dark[3]).poly([[x + 9, y + 14], [x + 14, y + 5], [x + 15, y + 5], [x + 15, y + 14]], (i, j) => (p.get(i, j) === ink ? null : mid[5]));
    // The parapet: rough boards have left their lines in it.
    p.rect(x, y + 11, 23, 6, ink).rect(x + 1, y + 11, 21, 5, pale[4]).rect(x + 1, y + 11, 21, 1, white).rect(x + 1, y + 15, 21, 1, con[3]);
    for (let i = x + 4; i < x + 21; i += 5) p.rect(i, y + 12, 1, 3, con[4]);
  }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) p.rect(X - 3 + i * N, Y + r * H, 1, 17, white).rect(X - 1 + i * N, Y + r * H, 1, 17, con[4]);

  // Who lives here. Boxes are counted from the top left.
  const at = (k) => [X + (k % 8) * N, Y + Math.floor(k / 8) * H];
  const pot = (k, i, c) => { const [x, y] = at(k); part(p, (l) => l.rect(x + i, y + 8, 4, 3, red[3]).oval(x + i + 1.5, y + 5, 2.4, 2.4, leaf[3]).dots([[x + i, y + 4], [x + i + 2, y + 5], [x + i + 2, y + 3]], c), ink); };
  const who = (k, i, c, s, hair = ink) => { const [x, y] = at(k); part(p, (l) => l.rect(x + i, y + 7, 6, 4, c[4]).rect(x + i + 4, y + 7, 2, 4, c[2]).rect(x + i + 1, y + 3, 4, 4, s).rect(x + i + 1, y + 2, 4, 2, hair).dots([[x + i + 2, y + 5], [x + i + 4, y + 5]], ink), ink); };
  pot(0, 3, sun[5]); pot(0, 10, red[5]); who(2, 8, sun, skin[1]); pot(7, 5, white); pot(7, 11, sun[5]); pot(7, 17, red[5]);
  who(9, 5, red, skin[0], '#6a4a3a'); who(9, 13, blue, skin[1]); who(14, 9, leaf, skin[0], white); pot(20, 4, red[5]); who(22, 6, sun, skin[0]); pot(22, 15, white);
  { const [x, y] = at(11); p.rect(x + 1, y + 6, 21, 1, white); for (const [i, n, m, c] of [[2, 6, 9, white], [9, 4, 7, red[4]], [14, 3, 10, blue[4]], [18, 3, 6, sun[4]]]) part(p, (l) => l.rect(x + i, y + 6, n, m, c), ink); }
  { const [x, y] = at(5); part(p, (l) => l.stamp(x + 7, y + 3, '\n.....o...o\no....ooooo\no....oioio\noooooooooo\n.ooooooww.\n.oooooooo.\n.oooooooo.', { o: pale[5], i: ink, w: white }), ink); }
  { const [x, y] = at(16); part(p, (l) => l.rect(x + 2, y + 13, 20, 4, red[4]).rect(x + 2, y + 13, 20, 1, red[5]).rect(x + 5, y + 15, 14, 1, white), ink); }
  { const [x, y] = at(18); part(p, (l) => l.line([[x + 4, y + 9], [x + 15, y + 3]], blue[4], 3).line([[x + 10, y + 6], [x + 10, y + 11]], pale[2]), ink); }

  // The roof: a funnel, a low nursery on it, a child with a kite.
  p.rect(X - 2, 17, N * 8 + 2, 3, con[4]).rect(X - 2, 17, N * 8 + 2, 1, pale[6]).rect(X - 2, 19, N * 8 + 2, 1, ink);
  part(p, (l) => l.poly([[38, 17], [41, 8], [38, 1], [54, 1], [51, 8], [55, 17]], (x) => (x < 43 ? pale[6] : x < 48 ? con[4] : con[2])), ink); p.rect(39, 2, 15, 2, dark[2]);
  part(p, (l) => l.rect(66, 7, 34, 10, pale[4]).rect(66, 7, 34, 1, white).rect(94, 7, 6, 10, con[3]), ink);
  for (const [x, y, c] of [[69, 10, red], [76, 12, sun], [82, 9, blue], [88, 12, red]]) p.rect(x, y, 4, 3, ink).rect(x + 1, y + 1, 2, 1, c[5]);
  part(p, (l) => l.rect(134, 11, 4, 5, red[4]).rect(134, 8, 4, 3, skin[1]).rect(134, 7, 4, 2, ink).rect(138, 10, 3, 1, skin[1]), ink);
  p.curve([[141, 10], [156, 12], [170, 5]], ink); part(p, (l) => l.poly([[170, 5], [176, 0], [182, 5], [175, 11]], sun[4]).poly([[176, 0], [182, 5], [175, 11]], red[4]), ink); p.curve([[174, 12], [170, 15], [173, 18]], red[4]);

  // The stair tower on the right, round and heavy, with holes for the light.
  part(p, (l) => { for (let x = 214; x < 262; x++) { const t = (x - 214) / 46; l.rect(x, 6, 1, 90, t < 0.16 ? pale[5] : t < 0.42 ? pale[6] : t < 0.62 ? pale[4] : t < 0.8 ? con[4] : con[3]); } }, ink);
  for (let y = 14; y < 96; y += 9) p.rect(214, y, 46, 1, (x) => (x > 242 ? con[2] : con[4]));
  for (let x = 219; x < 260; x += 8) for (let y = 10; y < 94; y += 9) p.dot(x, y, con[2]);
  part(p, (l) => l.rect(210, 2, 52, 5, pale[5]).rect(210, 2, 52, 1, white).rect(240, 3, 22, 4, con[3]), ink);
  for (const [x, y, n, m, c] of [[221, 18, 7, 7, sun], [234, 27, 11, 4, null], [222, 38, 4, 12, null], [235, 45, 8, 8, red], [248, 34, 5, 5, blue], [222, 60, 12, 5, blue], [242, 62, 5, 10, sun], [229, 74, 5, 5, null]]) p.rect(x - 1, y - 1, n + 2, m + 2, ink).rect(x, y, n, m, c ? c[4] : dark[2]).rect(x, y, n, 1, c ? c[2] : ink).rect(x, y, 1, m, c ? c[2] : ink).rect(x, y + m, n, 1, white);
  part(p, (l) => l.rect(236, 82, 12, 14, dark[2]).rect(231, 79, 22, 3, pale[5]), ink); p.rect(246, 89, 1, 2, sun[5]);

  // The legs it stands on, thick at the top. Their shadows come towards us.
  for (const x of [6, 58, 110, 162]) {
    p.poly([[x + 9, 97], [x + 19, 97], [x + 44, 115], [x + 24, 115]], pale[2]);
    part(p, (l) => l.poly([[x, 85], [x + 26, 85], [x + 20, 98], [x + 6, 98]], con[4]).poly([[x, 85], [x + 8, 85], [x + 10, 98], [x + 6, 98]], pale[6]).poly([[x + 18, 85], [x + 26, 85], [x + 20, 98], [x + 16, 98]], con[2]), ink);
  }

  // In the court: chess on a concrete table, a ball, a dog that would like it, and a tree in a tub.
  const kid = (x, y, c, s, run) => part(p, (l) => l.rect(x, y - 9, 5, 5, c[4]).rect(x + 4, y - 9, 1, 5, c[2]).rect(x, y - 13, 5, 4, s).rect(x, y - 14, 5, 2, ink).rect(x - (run ? 1 : 0), y - 4, 2, 4, dark[3]).rect(x + 3 + (run ? 1 : 0), y - 4, 2, run ? 3 : 4, dark[3]), ink);
  p.rect(38, 108, 20, 1, pale[2]).rect(83, 111, 12, 1, pale[2]);
  kid(42, 108, red, skin[0], 1); kid(86, 111, sun, skin[1], 1);
  part(p, (l) => l.oval(64, 105, 3, 3, white).rect(63, 104, 2, 2, ink), ink); p.rect(62, 110, 6, 1, pale[2]);
  part(p, (l) => l.rect(103, 104, 11, 4, '#8a6a50').rect(103, 107, 2, 4, '#8a6a50').rect(111, 107, 2, 4, '#8a6a50').rect(100, 101, 5, 4, '#8a6a50').rect(99, 100, 2, 3, ink).rect(114, 101, 2, 4, '#8a6a50'), ink); p.dot(101, 102, ink);
  part(p, (l) => l.rect(140, 101, 18, 2, pale[6]).rect(147, 103, 4, 8, con[3]).rect(143, 98, 2, 3, ink).rect(147, 99, 1, 2, white).rect(150, 98, 2, 3, white).rect(154, 99, 1, 2, ink), ink);
  for (const [x, c, s, hair] of [[131, blue, skin[1], white], [161, leaf, skin[0], white]]) part(p, (l) => l.rect(x, 97, 6, 8, c[4]).rect(x + 4, 97, 2, 8, c[2]).rect(x + 1, 92, 4, 5, s).rect(x + 1, 91, 4, 2, hair).rect(x, 105, 6, 2, con[3]).rect(x + 1, 107, 4, 4, con[2]), ink);
  part(p, (l) => l.rect(203, 104, 20, 9, con[4]).rect(203, 104, 20, 1, pale[6]).rect(217, 105, 6, 8, con[2]).rect(212, 88, 2, 16, '#7a5c48'), ink);
  part(p, (l) => { for (const [x, y, r] of [[206, 86, 6], [219, 85, 7], [212, 78, 8]]) l.oval(x, y, r, r * 0.85, leaf[4]); l.each((c, x, y) => ((x - 212) + (y - 82) * 1.2 > 7 ? leaf[2] : (x - 212) + (y - 82) * 1.2 < -8 ? leaf[5] : c)); }, ink);
  return p;
};
