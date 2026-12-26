// Our own: an evening at a keyboard meetup, seen over the shoulders of two people at the big table.
import { Pic, bands, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A busy keyboard meetup in the evening, with boards, bags of switches and curious hands along one table.';

const ink = '#12163a', navy = shades('#2b3478'), mint = shades('#a9cfd4'), pale = '#cde6e6', white = '#f3f8f4', yellow = shades('#f7d203'), green = shades('#50a84a'), lilac = shades('#a98fd0'), fair = shades('#eab891'), brown = shades('#a4683f'), dark = shades('#6b4030');

/** A keyboard lying on the table, three dots to a key, with its front edge towards us. `lean` shifts the far rows. */
function board(p, x, y, body, caps, mods, accent, lean = 0) {
  const ROWS = [[1, 13, 1], [1, 13, 1], [2, 11, 2], [2, 10, 3], [1, 1, 1, 7, 1, 1, 1, 1, 1]];
  part(p, (l) => {
    for (let j = 0; j < 18; j++) l.rect(x + Math.round(lean * (1 - j / 18)), y + j, 48, 1, j > 15 ? body[2] : j === 0 ? body[6] : body[4]);
    ROWS.forEach((_, j) => { const a = x + 2 + Math.round(lean * (1 - (j * 3 + 1) / 18)), t = y + 1 + j * 3; for (let i = 0; i < 15; i++) { const wide = j === 4 && i > 3 && i < 10, edge = i < [1, 1, 2, 2, 4][j] || i > [12, 13, 12, 11, 10][j], c = (j === 0 && i === 0) || (j === 2 && i > 12) ? accent : edge ? mods : caps; l.rect(a + i * 3, t, wide ? 3 : 2, 1, c[5]).rect(a + i * 3, t + 1, wide ? 3 : 2, 1, c[3]); } });
  }, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, navy[3]);
  // The hall: a wall in panels, tall windows with the evening in them, and a floor.
  p.rect(0, 0, w, 14, navy[2]).rect(0, 14, w, 1, navy[1]);
  for (const x of [8, 66, 158, 216]) {
    p.rect(x, 18, 38, 34, navy[1]).rect(x + 2, 20, 34, 30, bands(['#3d4a9c', '#5a5fb4', '#8478c4', '#b79bd6'], (u, v) => (v - 20) / 30, { soft: 0.6 }));
    for (let i = 0; i < 34; i++) { const n = 5 + ((i * 7 + x) % 11 > 5 ? 5 : 0) + (((i >> 2) * 5 + x) % 7); for (let j = 0; j < n; j++) p.dot(x + 2 + i, 49 - j, (i % 4 === 1 && j % 3 === 1 && (i + j + x) % 5 < 2) ? yellow[5] : navy[2]); }
    p.rect(x + 18, 20, 2, 30, navy[1]).rect(x + 2, 33, 34, 1, navy[1]).rect(x - 1, 51, 40, 2, navy[4]);
  }
  // Strings of flags from side to side.
  for (const [a, b, dip, k] of [[-6, 132, 9, 0], [128, 266, 9, 2]]) {
    const rope = Array.from({ length: 47 }, (_, i) => [a + ((b - a) * i) / 46, 3 + dip * Math.sin((i / 46) * Math.PI)]);
    p.line(rope, ink);
    for (let i = 2; i < 45; i += 4) { const [x, y] = rope[i].map(Math.round), c = [yellow[4], pale, green[4], lilac[4]][((i - 2) / 4 + k) % 4]; p.poly([[x - 3, y + 1], [x + 3, y + 1], [x, y + 8]], c); }
  }
  // The crowd at the back, only shapes.
  part(p, (l) => {
    for (let i = 0; i < 15; i++) { const x = 4 + i * 18.4, y = 45 + ((i * 5) % 7); l.oval(x, y, 4, 5, navy[2]).blob([[x - 9, 78], [x - 8, y + 9], [x, y + 5], [x + 8, y + 9], [x + 9, 78]], navy[2]); }
    l.rim(() => navy[4]);
  });

  // Four people on the far side. x and y are the top of the head.
  const guest = (x, y, skin, top, more, look = 0) => part(p, (l) => {
    l.blob([[x - 18, 78], [x - 17, y + 25], [x - 9, y + 18], [x + 9, y + 18], [x + 17, y + 25], [x + 18, 78]], top[4]);
    l.each((c, u) => (u > x + 9 ? top[3] : c));
    l.rect(x - 3, y + 13, 7, 6, skin[3]).oval(x, y + 8, 7, 7.5, skin[4]);
    l.rect(x - 5 + look, y + 9, 3, 1, ink).rect(x + 2 + look, y + 9, 3, 1, ink).rect(x + look, y + 10, 1, 2, skin[3]).rect(x - 1 + look, y + 13, 3, 1, skin[2]).dot(x - 2 + look, y + 12, skin[2]).dot(x + 2 + look, y + 12, skin[2]);
    l.rect(x - 5, y + 18, 11, 2, top[3]).rect(x - 3, y + 17, 7, 2, skin[3]);
    more(l, x, y);
  }, ink);
  const hair = '#2a1f33', auburn = '#8a4530';
  guest(28, 33, brown, lilac, (l, x, y) => { l.blob([[x - 8, y + 7], [x - 7, y], [x, y - 3], [x + 7, y], [x + 8, y + 7], [x + 3, y + 3], [x - 3, y + 4]], hair).oval(x - 6, y - 2, 3, 3, hair).oval(x + 6, y - 2, 3, 3, hair); }, 1);
  guest(98, 27, fair, green, (l, x, y) => { l.blob([[x - 8, y + 6], [x - 6, y - 1], [x, y - 3], [x + 6, y - 1], [x + 8, y + 6]], yellow[4]).rect(x - 8, y + 4, 17, 3, yellow[3]).oval(x, y - 4, 2, 2, white); }, -1);
  guest(144, 34, dark, yellow, (l, x, y) => { l.blob([[x - 8, y + 6], [x - 7, y - 1], [x, y - 3], [x + 7, y - 1], [x + 8, y + 6], [x, y + 2]], hair).ring(x - 3, y + 9, 2.4, 2, white).ring(x + 4, y + 9, 2.4, 2, white); });
  guest(200, 30, fair, mint, (l, x, y) => { l.blob([[x - 8, y + 15], [x - 9, y + 5], [x - 6, y - 1], [x, y - 3], [x + 6, y - 1], [x + 9, y + 5], [x + 8, y + 15], [x + 6, y + 6], [x, y + 3], [x - 6, y + 6]], auburn); }, 1);

  // The table, with a cloth over it, and the boards on show.
  p.rect(0, 70, w, h, bands([mint[4], pale, pale, mint[4]], (x, y) => (y - 70) / 45, { soft: 0.5 })).rect(0, 69, w, 1, ink).rect(0, 70, w, 1, white);
  board(p, 5, 79, yellow, navy, lilac, yellow, 3);
  board(p, 120, 78, navy, yellow, navy, green, 1);
  board(p, 180, 77, green, mint, green, lilac, -2);

  // Their arms: a sleeve through some points, and a hand at the end of it.
  const arm = (points, top, skin) => part(p, (l) => { l.line(smooth(points), top[3], [9, 7]); const [x, y] = points.at(-1); l.oval(x, y, 2.6, 2.6, skin[4]).rect(x - 1, y + 2, 1, 1, skin[3]); }, ink);
  arm([[14, 64], [13, 74], [20, 84]], lilac, brown);
  arm([[42, 64], [44, 74], [38, 84]], lilac, brown);
  arm([[128, 64], [129, 74], [136, 82]], yellow, dark);
  arm([[160, 64], [160, 74], [154, 82]], yellow, dark);
  arm([[187, 62], [188, 72], [196, 80]], mint, fair);
  // The one in the hat holds a switch to an ear, to hear it.
  arm([[85, 52], [76, 62], [80, 50], [84, 39]], green, fair);
  part(p, (l) => l.rect(82, 26, 4, 3, yellow[4]).rect(85, 26, 1, 3, yellow[3]).poly([[80, 29], [88, 29], [89, 33], [79, 33]], lilac[4]).rect(79, 33, 11, 1, white).rect(80, 34, 9, 3, lilac[3]), ink);

  // On this side of the table: bags of switches, a tester, loose caps.
  const bag = (x, y, c) => part(p, (l) => { l.rect(x + 1, y, 18, 20, white).rect(x, y + 5, 20, 15, white).rect(x + 1, y, 18, 2, navy[4]).rect(x + 1, y + 3, 18, 1, mint[4]); for (let i = 0; i < 13; i++) { const a = x + 1 + (i % 5) * 4 - ((i / 5 | 0) % 2), b = y + 6 + (i / 5 | 0) * 5; l.rect(a + 1, b, 1, 1, ink).rect(a, b + 1, 3, 2, c[4]).rect(a, b + 3, 3, 1, c[3]); } }, ink);
  bag(99, 97, green); bag(168, 98, lilac);
  part(p, (l) => { l.rect(130, 101, 28, 13, navy[3]).rect(130, 101, 28, 1, navy[5]); for (let i = 0; i < 8; i++) l.rect(132 + (i % 4) * 7, 103 + (i >> 2) * 5, 4, 3, [yellow, green, lilac, mint][(i * 3 + (i >> 2)) % 4][4]).rect(133 + (i % 4) * 7, 103 + (i >> 2) * 5, 2, 1, white); }, ink);
  for (const [x, y, c] of [[8, 104, green], [20, 107, yellow], [31, 103, lilac]]) part(p, (l) => l.rect(x, y, 8, 7, c[3]).rect(x + 1, y, 6, 4, c[5]).rect(x + 2, y + 1, 4, 3, c[4]), ink);

  // Two people on this side, from behind.
  part(p, (l) => {
    l.blob([[44, 124], [46, 102], [54, 93], [66, 89], [80, 93], [88, 102], [90, 124]], yellow[4]).each((c, x) => (x > 79 ? yellow[3] : c));
    l.rect(54, 97, 25, 20, navy[4]).rect(54, 97, 25, 2, navy[5]).rect(58, 105, 17, 12, navy[3]).rect(58, 105, 17, 1, ink).rect(51, 92, 4, 24, navy[3]).rect(78, 92, 4, 24, navy[3]);
    l.rect(62, 84, 9, 8, brown[3]).blob([[56, 74], [58, 66], [67, 62], [75, 66], [77, 75], [74, 84], [67, 87], [59, 84]], hair).oval(67, 60, 5, 5, hair).rect(63, 63, 8, 2, green[4]);
    l.curve([[60, 70], [63, 67], [67, 66]], '#4a3a5c').curve([[64, 58], [66, 56], [69, 56]], '#4a3a5c');
  }, ink);
  part(p, (l) => {
    l.blob([[208, 124], [211, 103], [220, 94], [234, 90], [248, 94], [257, 103], [260, 124]], lilac[4]).each((c, x) => (x > 246 ? lilac[3] : c));
    l.blob([[221, 96], [226, 91], [234, 90], [243, 91], [247, 96], [241, 104], [234, 107], [227, 104]], lilac[3]).curve([[222, 97], [228, 103], [234, 105], [241, 103], [246, 97]], lilac[2]);
    l.rect(229, 84, 10, 8, fair[3]).blob([[224, 74], [226, 65], [234, 61], [243, 65], [245, 75], [242, 85], [234, 88], [227, 85]], auburn);
    l.curve([[223, 74], [225, 64], [234, 59], [244, 64], [246, 74]], white, 2).rect(220, 71, 5, 10, green[4]).rect(245, 71, 5, 10, green[3]).rect(220, 71, 2, 10, green[5]);
  }, ink);
  return p;
};
