// Our own: a circus, where the triangles hold up a roof.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Striped circus tents under strings of flags, and a tightrope walker crossing from one mast to the other.';

const pink = ['#7a0a3c', '#a80a4e', '#ee0d69', '#ff5a92'], pale = ['#d97f9e', '#e893b0', '#f5a6c0', '#fbc6d6'], teal = ['#0a5f7a', '#0784a0', '#09a6c4', '#4cc4da'], navy = ['#130c33', '#241b4f', '#3a2f74', '#5a4f9a'], white = ['#c6c2d4', '#dcd9e2', '#f7f6f4', '#ffffff'], ink = '#130c33', skin = ['#f4cdb8', '#c98f74', '#8a5a4a'], gold = '#f6c64a';
const { cos, PI, round, sin } = Math;
/** The next darker tone of the same colour. */
const under = (c) => { const t = [pink, pale, teal, navy, white].find((v) => v.includes(c)); return t ? t[Math.max(0, t.indexOf(c) - 1)] : c; };

/** A round tent: a roof of `n` panels from the mast down to the eaves, flags along them, and a striped wall. */
function tent(p, x, top, eave, foot, r, n, a, b, flag, door) {
  const at = (i, t) => [x + r * cos(PI - (i / n) * PI) * t ** 1.45, top + (eave - top) * t + r * 0.13 * sin((i / n) * PI) * t], down = (i, y) => [x + r * 0.93 * cos(PI - (i / n) * PI), y + r * 0.12 * sin((i / n) * PI)], T = [0, 0.2, 0.4, 0.6, 0.8, 1], shade = (i) => (i < n * 0.28 ? 3 : i < n * 0.66 ? 2 : i < n * 0.85 ? 1 : 0);
  part(p, (l) => {
    for (let i = 0; i < n; i++) l.poly([down(i, eave), down(i + 1, eave), down(i + 1, foot), down(i, foot)], (i % 2 ? a : b)[Math.max(0, shade(i) - 1)]);
    l.each((c, i, j) => (j < eave + r * 0.13 * Math.sqrt(Math.max(0, 1 - ((i - x) / r) ** 2)) + 7 ? under(c) : c));
    if (door) { const y = foot + r * 0.12; l.poly([[x - door, y + 1], [x - door, eave + 9], [x, eave + 5], [x + door, eave + 9], [x + door, y + 1]], navy[1]).poly([[x - door, y + 1], [x - door, eave + 9], [x, eave + 5], [x - door * 0.7, foot - 5], [x - door * 0.55, y + 1]], pale[2]).poly([[x + door, y + 1], [x + door, eave + 9], [x, eave + 5], [x + door * 0.7, foot - 5], [x + door * 0.55, y + 1]], pale[1]); }
  }, ink);
  part(p, (l) => {
    for (let i = 0; i < n; i++) l.poly([...T.map((t) => at(i, t)), ...T.slice().reverse().map((t) => at(i + 1, t))], (i % 2 ? a : b)[shade(i)]);
    const m = n * 2; for (let i = 0; i < m; i++) { const [q, s] = [at((i * n) / m, 1), at(((i + 1) * n) / m, 1)]; l.poly([q, s, [(q[0] + s[0]) / 2, (q[1] + s[1]) / 2 + 6]], flag[i > m * 0.7 ? 1 : 2]); }
  }, ink);
  for (let i = 1; i < n; i++) p.line(T.slice(1).map((t) => at(i, t)), (x, y) => under(p.get(x, y) ?? ink));
  part(p, (l) => l.rect(x, top - 9, 1, 10, ink).poly([[x + 1, top - 9], [x + 11, top - 6], [x + 1, top - 3]], flag[2]), ink);
}

/** Somebody in the queue, `n` dots tall. */
function visitor(p, x, y, n, coat, legs, hair, tone = 0, way = 1) {
  const k = n / 18, r = (a, b, c, d, v) => [round(x + a * k * way - (way < 0 ? c * k : 0)), round(y - b * k), Math.max(1, round(c * k)), Math.max(1, round(d * k)), v];
  part(p, (l) => l.rect(...r(-2, 6, 2, 6, legs[1])).rect(...r(1, 6, 2, 6, legs[2])).rect(...r(-3, 12, 6, 7, coat[2])).rect(...r(-3, 12, 2, 7, coat[1])).rect(...r(-2, 17, 5, 5, skin[tone])).rect(...r(-3, 18, 5, 3, hair)).rect(...r(-3, 16, 2, 3, hair)).rect(...r(1, 15, 1, 1.4, ink)), ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands(['#e3e6ee', '#ecebea', '#f3eceb', '#f8dfe3', '#f8d3dd'], (x, y) => y / 84, { soft: 0.6 }));
  // Hills with straight sides, and firs like flags stuck in the ground.
  for (const [x, y, n, c, d] of [[128, 44, 60, '#d5dcea', '#c3cde0'], [186, 34, 76, '#d5dcea', '#c3cde0'], [250, 46, 56, '#d5dcea', '#c3cde0'], [6, 40, 60, '#d5dcea', '#c3cde0'], [156, 58, 50, '#a9cfe0', '#8dbdd3'], [100, 60, 44, '#a9cfe0', '#8dbdd3'], [236, 60, 54, '#a9cfe0', '#8dbdd3']]) p.poly([[x, y], [x + n, 90], [x - n, 90]], c).poly([[x, y], [x + n, 90], [x + n * 0.15, 90]], d);
  for (let i = 0; i < 9; i++) { const x = 118 + i * 7, n = 9 + hash(i, 2, 2, 2) * 9; p.poly([[x, 86 - n], [x + 4, 88], [x - 4, 88]], i % 3 ? teal[1] : teal[0]); }
  // The field, with trodden paths.
  p.rect(0, 86, w, h, bands([pale[3], pale[2], pale[2], pale[1]], (x, y) => (y - 86) / 29, { soft: 0.6 })).rect(0, 86, w, 1, white[2]);
  p.poly([[58, 92], [76, 92], [150, 116], [40, 116]], white[1]).poly([[202, 92], [212, 92], [206, 116], [150, 116]], white[1]);
  for (let i = 0; i < 34; i++) { const x = hash(i, 1, 9, 2) * w, y = 92 + hash(i, 2, 9, 2) * 20; if (p.get(round(x), round(y)) !== white[1]) p.poly([[x, y], [x + 2, y - 3], [x + 4, y]], pale[0]); }

  tent(p, 149, 50, 70, 86, 25, 9, navy, pale, teal, 0);
  tent(p, 208, 31, 62, 88, 44, 11, teal, white, pink, 8);
  tent(p, 63, 14, 56, 90, 66, 13, pink, white, navy, 13);

  // Strings of flags from mast to mast and out of the picture.
  const flags = (way, seed) => { const s = smooth(way, false, 10); p.line(s, ink); for (let i = 4; i < s.length - 2; i += 6) { const [x, y] = s[i], c = [pink, teal, navy, pale][(i / 2 + seed) % 4]; part(p, (l) => l.poly([[x - 3, y + 1], [x + 3, y + 1], [x, y + 8]], c[2]).line([[x - 3, y + 1], [x + 3, y + 1]], c[3]), ink); } };
  flags([[63, 8], [30, 20], [-4, 14]], 1); flags([[208, 26], [234, 34], [264, 22]], 0);

  // The rope, and the one on it, with a pole and a paper umbrella.
  p.line([[66, 8], [140, 28]], ink).line([[140, 28], [205, 25]], ink).line([[112, 14], [164, 12]], ink);
  part(p, (l) => l.line([[138, 27], [136, 19]], teal[2], 2).line([[144, 27], [140, 19]], teal[1], 2).rect(135, 11, 6, 8, pink[2]).rect(135, 11, 2, 8, pink[3]).rect(136, 6, 5, 5, skin[0]).rect(135, 4, 6, 3, navy[1]).rect(134, 6, 2, 3, navy[1]).line([[140, 12], [150, 12]], skin[0], 2).line([[135, 12], [126, 13]], skin[0], 2), ink);
  p.dot(139, 8, ink).line([[151, 13], [153, 5]], ink); part(p, (l) => l.poly([[154, 1], [167, 8], [142, 7]], pale[2]).poly([[154, 1], [159, 8], [149, 7]], white[2]), ink);

  // A popcorn cart.
  part(p, (l) => { l.rect(108, 86, 26, 15, pink[2]).rect(108, 86, 3, 15, pink[3]).rect(130, 86, 4, 15, pink[1]).rect(110, 70, 22, 16, '#dff1f5').blob([[111, 86], [112, 79], [118, 76], [124, 78], [131, 80], [131, 86]], '#fff3cf').dots([[115, 80], [119, 83], [124, 81], [127, 84], [114, 84]], gold); for (let i = 0; i < 6; i++) l.poly([[106 + i * 5, 63], [111 + i * 5, 63], [111 + i * 5, 70], [108.5 + i * 5, 73], [106 + i * 5, 70]], i % 2 ? white[2] : teal[2]); }, ink);
  for (const x of [114, 128]) part(p, (l) => l.oval(x, 103, 4.4, 4.4, navy[1]).oval(x, 103, 2, 2, gold), ink);
  p.poly([[114, 90], [128, 90], [121, 98]], white[2]);

  // The queue, a child with a balloon, and a dog who works here.
  visitor(p, 74, 107, 19, teal, navy, navy[2], 0, -1); visitor(p, 86, 109, 20, navy, pink, '#7a3a2a', 1, -1); visitor(p, 97, 110, 13, pale, teal, gold, 0, -1);
  p.curve([[100, 101], [103, 92], [101, 84]], ink); part(p, (l) => l.oval(101, 78, 5, 6, teal[2]).rect(98, 74, 2, 2, white[3]), ink);
  visitor(p, 45, 108, 20, pink, navy, navy[1], 2, 1); visitor(p, 10, 110, 21, pale, teal, '#7a3a2a', 0, 1); visitor(p, 22, 111, 13, teal, pink, navy[2], 0, 1);
  part(p, (l) => l.oval(178, 103, 8, 8, teal[2]).poly([[178, 95], [184, 98], [178, 103]], white[2]).poly([[170, 103], [178, 103], [173, 109]], white[2]).poly([[186, 104], [182, 110], [178, 103]], white[2]), ink);
  part(p, (l) => l.line([[173, 94], [173, 88]], white[2], 2).line([[183, 94], [182, 88]], white[2], 2).blob([[171, 88], [172, 82], [182, 81], [186, 84], [184, 90], [174, 90]], white[2]).oval(187, 77, 5, 4, white[2]).rect(190, 77, 4, 3, white[2]).poly([[183, 74], [186, 74], [184, 81], [181, 80]], navy[2]).line([[171, 84], [167, 79]], white[2], 2).rect(174, 83, 4, 3, navy[2]).poly([[185, 73], [191, 73], [188, 66]], gold), ink);
  p.dot(188, 76, ink).rect(193, 77, 2, 1, ink).dot(188, 71, pink[2]);
  visitor(p, 222, 108, 20, navy, teal, gold, 0, -1); visitor(p, 234, 109, 14, pink, navy, navy[1], 1, -1); visitor(p, 251, 111, 21, teal, pink, navy[2], 2, -1);
  return p;
};
