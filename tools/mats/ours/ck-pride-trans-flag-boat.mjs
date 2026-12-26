// Our own: a canal parade at night, in front of six houses that got the message.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A party boat under a pale blue, pink and white awning on a canal, past six houses in rainbow colours.';

const navy = ['#0d1629', '#13203a', '#1a2c4b', '#26406a', '#3b5c8c'], ink = '#0b1326', sky = '#6fcdf2', pink = '#f7a8bd', white = '#fff8f0', lamp = '#ffe9a6';
const row = ['#f85950', '#fb8d3c', '#fdc301', '#b5c74a', '#4c9fd8', '#8c75b5'], tone = row.map(shades);
const skin = ['#f3c9a5', '#c98d63', '#8a5a3e', '#5f3d2e'];
const { sin, floor, round } = Math, STRIPES = [sky, pink, white, pink, sky], dim = new Map([sky, pink, white].map((c) => [c, mix(c, navy[3], 0.25)]).concat(row.map((c, i) => [c, tone[i][3]])));

export default (w, h) => {
  const quay = 72, p = new Pic(w, h, bands([navy[1], navy[2], navy[3]], (x, y) => y / 74, { soft: 0.6 }));
  stars(p, 40, [white, white, navy[4]], 8, (x, y) => y < 24);

  // The houses, each with a gable of its own.
  const gable = [
    (l, x, a, c) => { for (let i = 0; i < 5; i++) l.rect(x + i * 4, 22 - i * 4, a - i * 8, 4, c); },
    (l, x, a, c) => l.poly([[x, 24], [x + a / 2 - 3, 6], [x + a / 2 + 3, 6], [x + a, 24]], c).rect(x + a / 2 - 4, 4, 8, 5, c),
    (l, x, a, c) => l.blob([[x, 26], [x + 1, 20], [x + 9, 19], [x + 11, 8], [x + a / 2, 3], [x + a - 11, 8], [x + a - 9, 19], [x + a - 1, 20], [x + a, 26]], c),
    (l, x, a, c) => l.rect(x, 12, a, 12, c).rect(x - 2, 10, a + 4, 3, white).poly([[x + 8, 10], [x + a / 2, 3], [x + a - 8, 10]], c),
    (l, x, a, c) => l.rect(x + 9, 7, a - 18, 18, c).poly([[x, 25], [x, 21], [x + 9, 11], [x + 9, 25]], white).poly([[x + a, 25], [x + a, 21], [x + a - 9, 11], [x + a - 9, 25]], white).poly([[x + 8, 8], [x + a / 2, 2], [x + a - 8, 8]], white),
    (l, x, a, c) => l.oval(x + a / 2, 24, a / 2 - 1, 19, c),
  ];
  const at = [-3, 41, 85, 131, 175, 219], wide = [43, 43, 45, 43, 43, 43];
  row.forEach((c, i) => {
    const x = at[i], a = wide[i], t = tone[i], mid = x + floor(a / 2);
    const house = part(p, (l) => { gable[i](l, x, a, c); l.rect(x, 24, a, quay - 24, c); }, ink);
    house.each((v, u, y) => (v === c && u > x + a - 6 ? t[3] : v)); p.put(house);
    p.rect(x, 25, a, 1, white).rect(x, 26, a, 1, t[3]);
    const win = (u, y, n, k, on) => { p.rect(u - 1, y - 1, n + 2, k + 2, white).rect(u, y, n, k, on ? lamp : navy[2]).rect(u + floor(n / 2), y, 1, k, white).rect(u, y + floor(k / 2), n, 1, white).rect(u - 2, y + k + 1, n + 4, 1, t[2]); };
    win(mid - 3, 13, 7, 7, i % 2 === 0);
    for (const [j, y] of [30, 47].entries()) for (const [k, u] of [x + 5, mid - 3, x + a - 12].entries()) win(u, y, 7, 10, (i + j + k * 2) % 3 !== 0);
    p.rect(mid - 4, 61, 9, 11, white).rect(mid - 3, 62, 7, 10, tone[(i + 3) % 6][3]).rect(mid + 2, 67, 1, 1, lamp);
  });
  // The quay, and the houses again in the water.
  p.rect(0, quay, w, 6, navy[3]).rect(0, quay, w, 1, navy[4]); for (let x = 3; x < w; x += 11) p.rect(x, quay + 2, 1, 4, navy[2]);
  p.rect(0, quay + 6, w, h, bands([navy[1], navy[2], navy[1]], (x, y) => (y - 78) / 37, { soft: 0.5 }));
  row.forEach((c, i) => { for (let y = 80; y < h; y++) { const s = round(2.4 * sin(y * 1.3 + i)), cut = (y * 3 + i) % 7; if (cut < 4) p.rect(at[i] + 3 + s + cut * 2, y, wide[i] - 7 - cut * 3, 1, cut === 3 ? navy[3] : mix(c, navy[2], 0.42)); if (cut === 1 && y % 2) p.rect(at[i] + 18 + s, y, 7, 1, '#c2a565'); } });

  // Strings of lamps from roof to roof.
  for (const [x0, y0, x1, y1] of [[-4, 24, 62, 20], [62, 20, 128, 22], [128, 22, 194, 20], [194, 20, 264, 25]]) { const n = 44, pts = Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n + 13 * sin((i / n) * Math.PI)]); p.line(pts, ink); for (let i = 4; i < n; i += 6) p.rect(round(pts[i][0]) - 1, round(pts[i][1]) + 1, 3, 3, row[(i - 4) / 6 % 6]).dot(round(pts[i][0]) - 1, round(pts[i][1]) + 1, white); }

  // The boat: posts, people, hull, awning.
  const person = (x, y, s, hair, top, pose, long = false) => part(p, (l) => {
    const up = { both: [[-7, -8], [7, -8]], left: [[-7, -8], [6, 3]], right: [[-6, 3], [7, -8]], wave: [[-6, 4], [6, -9]], hug: [[-5, 4], [8, 0]] }[pose];
    l.line([[x - 3, y + 1], [x + up[0][0], y + up[0][1] + 2]], s, 2).line([[x + 3, y + 1], [x + up[1][0], y + up[1][1] + 2]], s, 2);
    l.blob([[x - 4, y + 1], [x, y - 1], [x + 4, y + 1], [x + 4, y + 13], [x - 4, y + 13]], top).rect(x + 2, y + 2, 2, 11, dim.get(top));
    l.oval(x, y - 5, 3.4, 4, hair).rect(x - 2, y - 6, 5, 5, s); if (long) l.rect(x - 4, y - 5, 2, 6, hair).rect(x + 3, y - 5, 2, 6, hair);
    l.dot(x - 1, y - 4, ink).dot(x + 2, y - 4, ink).rect(x, y - 2, 2, 1, row[0]);
  }, ink);
  for (const x of [76, 116, 156, 196]) part(p, (l) => l.rect(x, 52, 2, 40, white), ink);
  person(88, 78, skin[0], '#7a4a2e', row[2], 'both'); person(104, 79, skin[2], ink, pink, 'right', true); person(127, 78, skin[1], '#3a2a2a', row[4], 'left'); person(143, 79, skin[3], ink, white, 'both'); person(169, 78, skin[0], row[0], row[3], 'hug', true); person(181, 79, skin[1], '#3a2a2a', row[5], 'left');
  person(62, 79, skin[3], ink, row[1], 'hug'); person(219, 78, skin[0], '#e8c25a', sky, 'wave', true);
  part(p, (l) => l.poly([[44, 88], [226, 88], [240, 82], [236, 96], [226, 104], [60, 104], [48, 98]], (x, y) => (y < 91 ? white : y > 100 ? navy[3] : navy[4])), ink);
  p.rect(50, 92, 185, 1, navy[3]); for (let x = 60; x < 226; x += 12) part(p, (l) => l.oval(x, 96, 2.4, 2.4, row[((x - 60) / 12) % 6]), ink);
  part(p, (l) => l.poly([[78, 42], [194, 42], [208, 61], [64, 61]], (x, y) => STRIPES[Math.min(4, floor((y - 42) / 4))]), ink);
  for (let x = 78; x < 196; x += 13) { const e = 64 + ((x - 78) / 116) * 144; p.line([[x, 43], [e, 61]], (u, y) => dim.get(STRIPES[Math.min(4, floor((y - 42) / 4))])); }
  for (let x = 65; x < 208; x += 6) part(p, (l) => l.oval(x + 2, 62, 2, 2, x % 12 === 5 ? sky : white), ink);
  // Bunting to a pole at the bow, and a rainbow at the stern.
  part(p, (l) => l.rect(237, 52, 1, 33, white).rect(49, 46, 1, 42, white), ink);
  part(p, (l) => row.forEach((c, i) => { for (let x = 28; x < 49; x++) l.rect(x, 48 + i * 2 + round(1.2 * sin((x - 48) / 3.4)), 1, 2, c); }), ink);
  const rope = Array.from({ length: 30 }, (_, i) => [208 + i, 60 - i * 0.24 + 5 * sin((i / 29) * Math.PI)]); p.line(rope, ink);
  for (let i = 0; i < 5; i++) { const [x, y] = rope[3 + i * 6].map(round); part(p, (l) => l.poly([[x - 2, y + 1], [x + 3, y + 1], [x, y + 6]], row[i])); }
  for (const [x, y, n] of [[38, 105, 30], [80, 106, 44], [140, 107, 60], [212, 105, 34], [226, 101, 24], [30, 109, 22]]) p.rect(x, y, n, 1, white);

  // Two swans who were on their way home.
  const SWAN = `
...iiii............
..iwwwwi...........
.ooiwwwwi..........
.ooiiiwwi....iiii..
...i.iwwi..iiwwsi..
....iwwi.iiwwwsi...
...iwwiiiwwwwssi...
...iwwwwwwwwwwsi...
...iwwwwwwwwwssi...
....iwwwwwwwssi....
.....iiiiiiiii.....`;
  for (const [x, y] of [[8, 92], [24, 101]]) p.stamp(x, y, SWAN, { i: ink, w: white, s: '#c9d6e6', o: row[1] }, { flip: true }).rect(x + 1, y + 11, 18, 1, white);
  return p;
};
