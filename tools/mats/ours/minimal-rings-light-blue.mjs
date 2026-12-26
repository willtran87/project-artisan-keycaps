// Our own: the first drops of rain on a pale lake, and two who are fishing. One of them is good at it.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { hills, part, pine } from '../bits.mjs';

export const shows = 'Rings spread where rain meets a pale lake, a heron holds its fish and a rower under an umbrella has none.';

const ink = '#2c5166', blue = shades('#3fb6df'), mist = '#ececec', ice = shades('#b4d9e6'), slate = ['#34495c', '#5d7283', '#8495a2', '#a9b2bb', '#c5cdd3', '#e2e7ea'], reed = shades('#6fa3b0'), white = '#fbfcfb', w1 = '#e1eaed', w2 = '#d3e4ea', w3 = '#c4deE8'.toLowerCase(), far1 = '#dde4e7', far2 = '#ccd9df', beak = '#e3a549';
const { round, floor } = Math;

/** Rings where a drop has fallen: `n` of them round (x, y), the biggest `r` wide each way. The far side is paler. */
const rings = (p, x, y, r, n, where = () => true) => { for (let k = 0; k < n; k++) { const a = r * (1 - k / n), c = k === 0 && n > 1 ? blue[5] : blue[4]; p.ring(x, y, a, a * 0.32, (u, v) => (where(u, v) ? (v < y - a * 0.12 ? blue[5] : c) : null)); } };

export default (w, h) => {
  const p = new Pic(w, h, bands(['#dfe6e9', '#e6eaeb', mist, '#f3f3f1'], (x, y) => y / 36, { soft: 0.6 }));
  // The other shore, nearly gone.
  hills(p, 27, 9, 48, far1, 3); hills(p, 33, 5, 30, far2, 8);
  for (let x = 2; x < w; x += 6) if (hash(x, 1, 2, 2) > 0.35) pine(p, x + (x % 4), 38, 6 + round(hash(x, 3, 2, 2) * 6), [far2, far2, '#bfd0d8', '#bfd0d8', far2]);
  p.rect(0, 37, w, h, bands(['#f0f2f1', w1, w2, w3, ice[4]], (x, y) => (y - 37) / 82, { soft: 0.7 })).rect(0, 37, w, 1, '#b9cbd4');
  for (let i = 0; i < 26; i++) { const x = hash(i, 1, 4, 4) * w, y = 39 + (i % 5); p.rect(x, y, 5 + (i % 4) * 3, 1, i % 2 ? w2 : white); }
  // The rings, small far off and wide near by.
  for (const [x, y, r, n] of [[14, 48, 7, 1], [126, 46, 7, 2], [152, 57, 11, 2], [244, 48, 8, 2], [113, 67, 15, 3], [16, 72, 15, 3], [150, 86, 21, 4], [76, 92, 25, 4], [234, 92, 14, 2], [118, 107, 17, 2]]) rings(p, x, y, r, n);
  // Drops that have only just landed.
  for (const [x, y] of [[76, 91], [150, 85], [16, 71]]) p.line([[x, y - 5], [x, y - 1]], white).dots([[x - 3, y - 4], [x + 3, y - 4], [x - 2, y - 2], [x + 2, y - 2]], white).dot(x, y - 7, blue[3]);

  // The boat, the rower under the umbrella, and the line that nothing has touched all day.
  p.oval(60, 71, 26, 2, slate[4]).rect(44, 73, 30, 1, slate[4]);
  part(p, (l) => { l.blob([[50, 62], [50, 50], [54, 45], [62, 45], [66, 51], [67, 62]], slate[2]).each((c, x) => (x < 54 ? slate[3] : x > 63 ? slate[1] : c)).line([[60, 50], [69, 53]], slate[3], 4).oval(70, 53, 1.6, 1.6, '#e9c3a4'); }, ink);
  p.line([[56, 28], [48, 54]], '#b87a2c', 2); part(p, (l) => l.oval(49, 52, 1.8, 1.8, '#e9c3a4'), ink);
  part(p, (l) => l.oval(60, 39, 5, 5.4, '#e9c3a4').blob([[54, 41], [54, 35], [60, 32], [65, 35], [60, 37], [57, 42]], slate[0]).rect(63, 38, 1, 2, ink).dot(65, 40, '#e9c3a4').rect(62, 43, 2, 1, slate[1]), ink);
  part(p, (l) => l.poly(smooth([[32, 28], [36, 18], [47, 10], [57, 8], [67, 10], [78, 18], [82, 28]]), blue[4]).each((c, x, y) => { const u = (x - 57) / (4 + (y - 8) * 1.08); return y > 28 ? null : u < -0.55 ? blue[5] : u < -0.1 ? blue[4] : u < 0.35 ? blue[5] : blue[3]; }), ink);
  for (let x = 36; x < 82; x += 10) p.poly([[x - 3, 30], [x + 4, 30], [x + 0.5, 26]], (u, v) => (v > 27 ? far1 : null)).line([[x - 4, 28], [x, 26], [x + 5, 28]], ink);
  p.rect(57, 5, 1, 3, ink).curve([[42, 17], [48, 12], [54, 10]], blue[6]);
  part(p, (l) => l.poly(smooth([[34, 56], [42, 61], [60, 62], [80, 61], [89, 55], [85, 66], [77, 70], [46, 70], [39, 66]], true), white).each((c, x, y) => (y > 67 ? slate[3] : y > 63 && y < 66 ? blue[4] : x > 78 ? slate[5] : c)), ink);
  p.line([[70, 53], [88, 42], [108, 37]], ink).line([[108, 37], [113, 65]], slate[2]).rect(112, 65, 2, 3, beak).dot(112, 65, white);

  // Reeds on the right, behind the bird.
  for (let i = 0; i < 17; i++) { const x = 220 + ((i * 13) % 42), y = 117 - (i % 3) * 3, n = 26 + ((i * 17) % 34); p.curve([[x, y], [x + 1, y - n * 0.55], [x + (i % 3 - 1) * 5 + 1, y - n]], i % 3 ? reed[4] : reed[3], i % 2 ? [2, 1] : 1); if (i % 4 === 1) part(p, (l) => l.rect(x + (i % 3 - 1) * 5, y - n - 6, 3, 8, slate[1]).rect(x + (i % 3 - 1) * 5, y - n - 6, 1, 8, slate[2]), null); }

  // The heron, its feet each in a ring of its own.
  rings(p, 196, 103, 12, 2); rings(p, 210, 106, 13, 2);
  for (const b of [[[202, 74], [199, 88], [196, 103]], [[209, 75], [213, 89], [210, 106]]]) { p.line(b, ink, 3).line(b, slate[2]).oval(b[1][0], b[1][1], 1.4, 1.4, ink); }
  part(p, (l) => l.poly(smooth([[177, 58], [181, 48], [192, 45], [206, 48], [222, 59], [241, 78], [228, 78], [212, 79], [196, 77], [183, 70]], true), slate[4]).each((c, x, y) => (y > 72 - (x - 200) * 0.05 ? slate[3] : c)), ink);
  part(p, (l) => l.poly(smooth([[188, 52], [198, 49], [212, 54], [228, 66], [243, 81], [228, 77], [210, 73], [196, 66]], true), slate[3]).each((c, x, y) => (x + y > 299 ? slate[0] : y > 62 + (x - 196) * 0.36 ? slate[2] : c)), ink);
  for (const [x, y] of [[198, 56], [206, 60], [214, 65], [202, 65], [210, 69], [219, 72]]) p.line([[x, y], [x + 3, y + 2], [x + 7, y + 3]], slate[1]);
  part(p, (l) => l.line(smooth([[185, 57], [177, 48], [178, 38], [187, 30], [189, 21], [181, 15]]), slate[5], [11, 8, 6, 6, 7]).oval(180, 14, 6, 4.4, white), ink);
  p.curve([[177, 53], [174, 47], [175, 40], [181, 33]], white).line([[178, 41], [180, 38]], slate[1]).line([[182, 36], [184, 33]], slate[1]).line([[177, 47], [177, 44]], slate[1]).line([[179, 53], [178, 50]], slate[1]);
  for (const x of [180, 184, 188]) p.line([[x, 60], [x + 1, 69 - (x - 180) * 0.4]], white);
  part(p, (l) => l.poly([[175, 11], [152, 16], [152, 17], [175, 18]], beak).line([[174, 15], [153, 16]], '#b87a2c'), ink);
  p.line([[177, 10], [184, 10], [190, 13], [200, 18]], slate[0], 2).rect(178, 13, 2, 2, ink).dot(178, 13, white).line([[174, 13], [177, 14]], slate[1]);
  part(p, (l) => l.blob([[157, 9], [161, 14], [161, 20], [158, 25], [155, 20], [154, 14]], blue[4]).poly([[158, 24], [163, 30], [154, 31]], blue[3]).line([[156, 12], [156, 20]], blue[6]).dot(158, 12, ink), ink);

  // Lily pads in the corner, one with a flower.
  const cut = (x, y, r) => { const l = p.layer(); l.oval(x, y, r, r * 0.36, reed[4]); l.px = l.px.map((c, i) => { const u = i % w, v = floor(i / w); return c && u > x && v <= y && v > y - (u - x) * 0.45 ? null : c && v < y && u < x + 1 ? reed[5] : c; }); l.outline(ink); p.put(l); };
  cut(12, 104, 13); cut(36, 110, 14); cut(47, 101, 8);
  p.stamp(4, 91, `
.......i.......
...ii.iwi.ii...
...iwiwwwiwi...
.iiiwwiwiwwiii.
iwwiiwwiwwiiwwi
.iwwwibbbiwwwi.
..iiwwbbbwwii..
....iiiiiii....`, { i: ink, w: white, b: beak });

  // The rain itself, thin so far.
  for (let i = 0; i < 46; i++) { const x = floor(hash(i, 1, 7, 7) * w), y = floor(hash(i, 2, 7, 7) * 104); p.line([[x, y], [x - 1, y + 4]], (u, v) => ([mist, '#f3f3f1', '#e6eaeb', '#dfe6e9', far1, far2, '#f0f2f1', w1, w2, w3, ice[4]].includes(p.get(u, v)) ? (v < 37 ? '#a7c3d0' : white) : null)); }
  return p;
};
