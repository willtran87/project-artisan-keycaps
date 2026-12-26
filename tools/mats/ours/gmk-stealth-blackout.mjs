// Our own: the shy aircraft at home, with the door open only as far as it likes.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An angular black jet peeping out of a dim hangar at night, while the radar looks the other way.';

const k = ['#0e0d0d', '#171516', '#1d1a1a', '#242122', '#2c2827', '#35312f', '#453f3b', '#5a514a', '#786c60'], amber = '#d6a25a', glow = ['#8f6a3e', '#6e5235', '#54412f', '#40342a'], red = '#b4483a';

const CAT = `
.i.i.............i
.iii............i.
iiiiii..........i.
iyiiyi..........i.
iiiiiiiiiiiiiiii..
.iiiiiiiiiiiiiii..
...iiiiiiiiiiiii..
...iiiiiiiiiiiii..
...ii.ii...ii.ii..
...ii..i..ii...ii.
..ii...ii.i.....i.
........i.ii....ii`;

export default (w, h) => {
  const p = new Pic(w, h, bands([k[0], k[1], k[1], k[2], k[3]], (x, y) => y / 90 + 0.0003 * (130 - x), { soft: 0.6 }));
  for (let i = 0; i < 46; i++) { const x = Math.floor(hash(i, 1, 4, 2) * 150), y = Math.floor(hash(i, 2, 4, 2) * 56); p.dot(x, y, i % 4 ? k[5] : k[8]); if (i % 11 === 0) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], k[5]); }
  // Low hills, and the apron in front of them.
  for (let x = 0; x < w; x++) { const y = Math.round(74 - 5 * Math.sin(x / 31 + 1) - 2 * Math.sin(x / 11)); p.rect(x, y, 1, 90 - y, k[2]).dot(x, y, k[4]); }
  p.rect(0, 87, w, h, bands([k[4], k[3], k[3], k[2]], (x, y) => (y - 87) / 28, { soft: 0.6 })).rect(0, 87, w, 1, k[5]);

  // The hangar: a roof with a wide low bend in it, and doors in ribs.
  part(p, (l) => l.poly([[108, 91], [108, 40], [130, 24], [170, 16], [208, 16], [248, 24], [270, 40], [270, 91]], k[3]).poly([[108, 40], [130, 24], [170, 16], [208, 16], [248, 24], [270, 40], [270, 45], [246, 30], [207, 22], [171, 22], [132, 30], [108, 45]], k[5]), k[0]);
  p.line([[108, 40], [130, 24], [170, 16], [208, 16], [248, 24], [262, 35]], k[7]);

  // Inside: a warm back wall with two lamps, brightest in the middle.
  p.poly([[136, 91], [136, 42], [242, 42], [242, 91]], (x, y) => { const d = Math.hypot((x - 188) / 62, (y - 48) / 44), t = d * 4 + ((x + y) % 2 ? 0.2 : -0.2); return glow[Math.max(0, Math.min(3, Math.floor(t)))]; });
  for (let x = 146; x < 242; x += 14) p.rect(x, 42, 1, 42, k[5]);
  p.rect(136, 84, 106, 7, glow[2]).rect(136, 84, 106, 1, k[6]);
  for (const x of [164, 212]) p.rect(x, 42, 1, 4, k[0]).poly([[x - 4, 48], [x - 2, 45], [x + 3, 45], [x + 5, 48]], k[0]).rect(x - 3, 48, 7, 2, '#f3d596');

  // The jet, all flat planes. It holds very still.
  const cx = 188, both = (l, pts, a, b) => l.poly(pts.map(([x, y]) => [cx - x, y]), a).poly(pts.map(([x, y]) => [cx + x, y]), b);
  p.oval(cx, 90, 44, 2, k[4]);
  for (const x of [cx - 17, cx, cx + 17]) part(p, (l) => l.rect(x - 1, 74, 2, 11, k[7]).rect(x - 2, 83, 4, 7, k[1]).rect(x - 2, 85, 1, 3, k[6]), k[0]);
  part(p, (l) => { both(l, [[4, 64], [14, 45], [18, 45], [13, 66]], k[4], k[2]); both(l, [[10, 66], [49, 73], [49, 74], [12, 78]], k[5], k[3]); both(l, [[10, 69], [49, 74], [14, 79]], k[2], k[1]); }, k[0]);
  part(p, (l) => {
    both(l, [[0, 58], [10, 61], [28, 70], [18, 78], [0, 80]], k[4], k[3]);
    both(l, [[0, 70], [28, 70], [18, 78], [0, 80]], k[2], k[1]);
    both(l, [[0, 51], [4, 52], [11, 62], [6, 66], [0, 67]], k[6], k[4]);
  }, k[0]);
  // Its windows, its air intakes, and the edges that catch the lamps.
  p.poly([[cx - 1, 54], [cx - 3, 54], [cx - 8, 61], [cx - 1, 62]], amber).poly([[cx + 1, 54], [cx + 3, 54], [cx + 8, 61], [cx + 1, 62]], glow[0]).rect(cx, 52, 1, 15, k[0]);
  for (const s of [-1, 1]) { p.poly([[cx + s * 12, 65], [cx + s * 22, 69], [cx + s * 19, 73], [cx + s * 12, 72]], k[0]); for (let i = 13; i < 21; i += 2) p.rect(cx + s * i, 67, 1, 5, k[6]); }
  p.line([[cx - 11, 61], [cx - 4, 51], [cx + 4, 51]], k[8]).line([[cx - 28, 69], [cx - 12, 61]], k[7]).line([[cx - 49, 73], [cx - 28, 69]], k[7]).line([[cx + 12, 61], [cx + 28, 69], [cx + 49, 73]], k[6]).line([[cx, 67], [cx - 18, 78]], k[5]).line([[cx, 67], [cx + 18, 78]], k[4]);

  // The doors. The left one still hides a wing tip.
  const door = (x0, x1) => { p.rect(x0, 40, x1 - x0, 51, k[2]).rect(x0, 40, x1 - x0, 1, k[6]).rect(x0, 90, x1 - x0, 1, k[0]); for (let x = x0 + 2; x < x1 - 1; x += 5) p.rect(x, 42, 1, 47, k[4]).rect(x + 1, 42, 1, 47, k[0]); };
  door(110, 146); door(236, 262);
  p.rect(146, 41, 1, 50, glow[0]).rect(235, 41, 1, 50, k[0]);
  p.rect(184, 27, 10, 5, k[0]).rect(185, 28, 8, 3, k[6]).rect(126, 34, 3, 3, red);

  // The light that gets out, and somebody who uses it.
  p.poly([[147, 91], [235, 91], [222, 116], [106, 116]], (x, y) => (y < 97 || (y < 101 && (x + y) % 2) ? glow[2] : y < 107 || (y < 111 && (x + y) % 2) ? glow[3] : k[5]));
  p.poly([[176, 91], [200, 91], [190, 99], [172, 99]], k[4]);
  p.poly([[139, 106], [152, 106], [140, 114], [126, 114]], k[2]).stamp(136, 95, CAT, { i: k[0], y: amber });

  // The radar on the left, very busy with the other half of the sky.
  part(p, (l) => { l.line([[34, 92], [44, 50]], k[6], 2).line([[64, 92], [54, 50]], k[5], 2); for (const [y, a, b] of [[60, 42, 56], [72, 39, 59], [84, 36, 62]]) l.line([[a, y], [b, y]], k[6]); l.line([[42, 60], [59, 72], [37, 84]], k[5]).line([[56, 60], [39, 72], [61, 84]], k[5]); l.rect(41, 45, 17, 6, k[5]).rect(41, 45, 17, 1, k[7]); }, k[0]);
  part(p, (l) => l.blob([[24, 38], [26, 19], [38, 8], [50, 8], [56, 22], [52, 36], [40, 45]], (x, y) => (x + y > 74 ? k[4] : k[5])), k[0]);
  part(p, (l) => l.oval(35, 25, 18, 7.5, k[6], -0.95).oval(34, 24, 15, 5.5, k[4], -0.95), k[0]);
  p.line([[24, 38], [18, 18]], k[7]).line([[44, 11], [18, 18]], k[7]).rect(16, 16, 4, 4, k[8]).rect(17, 17, 2, 2, red);
  for (const r of [10, 17, 24]) for (let a = -0.42; a < 0.42; a += 0.03) p.dot(17 - r * Math.cos(a + 0.55), 17 - r * Math.sin(a + 0.55), r > 20 ? k[4] : k[6]);
  // The hut below it, with a warm window and a watcher who is watching.
  p.oval(84, 94, 24, 2, k[2]);
  part(p, (l) => l.rect(66, 68, 34, 26, k[4]).rect(92, 68, 8, 26, k[3]).poly([[62, 69], [66, 62], [100, 62], [104, 69]], k[6]).rect(62, 68, 42, 1, k[2]), k[0]);
  p.rect(70, 73, 19, 12, k[0]).rect(71, 74, 17, 10, glow[0]).oval(84, 80, 2.4, 2.4, amber).rect(81, 83, 7, 1, k[0]).oval(76, 78, 2, 2, k[0]).rect(73, 80, 6, 4, k[0]).rect(74, 76, 1, 3, red);
  p.rect(93, 76, 5, 18, k[1]).dot(97, 85, k[7]);

  // Taxi lights, two rows that run off to the left.
  for (const [x, y] of [[6, 101], [34, 103], [66, 106], [98, 110], [12, 92], [112, 95]]) p.rect(x, y, 2, 2, amber).rect(x, y + 2, 2, 1, glow[2]).rect(x - 2, y + 3, 6, 1, k[5]);
  p.line([[0, 111], [40, 113], [70, 116]], k[6]).line([[0, 97], [60, 99], [118, 104]], k[5]);
  return p;
};
