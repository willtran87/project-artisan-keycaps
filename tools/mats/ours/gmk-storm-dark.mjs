// Our own: two storm watchers and their van, small under a very big cloud.
import { Pic, bands, hash, mix } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Two storm watchers by their van on a prairie road, under a huge stacked cloud with a funnel.';

const ink = '#1b1e21', dark = '#2f3337', slate = '#555c61', mid = '#8b9297', pale = '#c4c8cb', white = '#eef1f2', lamp = '#f2d48a', red = '#c25a4e';
const tone = ['#202326', '#282c2f', dark, '#3c4146', '#4a5055', slate, '#6d747a', mid, '#a6adb1', pale];

/** A bolt from a list of corners, with a glow beside it. */
function bolt(p, points, wide) { p.line(points.map(([x, y]) => [x + 1, y]), pale, wide + 1.4).line(points, white, wide); }

export default (w, h) => {
  // Clear light is left only along the ground.
  const p = new Pic(w, h, bands([slate, '#6d747a', '#6d747a', mid, mid, '#a6adb1', pale, white], (x, y) => (y - 6) / 84, { soft: 0.6 }));

  // Rain under the right side of the cloud.
  p.poly([[176, 40], [232, 34], [246, 88], [196, 88]], (x, y) => { const u = x - (y - 34) * 0.32, k = (Math.floor(u) + 400) % 7, side = Math.min(u - 178, 231 - u); return side < 5 && k % 3 ? null : k === 0 ? '#4a5055' : k === 3 ? mid : side < 10 && k === 5 ? mid : '#6d747a'; });

  // The funnel, thin and in no hurry, with dust round its foot.
  part(p, (l) => l.poly([[128, 60], [158, 60], [150, 68], [146, 75], [148, 82], [147, 88], [143, 88], [142, 82], [139, 75], [136, 68]], (x, y) => (x < 139 + (y - 60) * 0.2 ? tone[6] : x < 145 ? tone[5] : tone[4])));
  for (const [x, y, r] of [[134, 87, 5], [141, 85, 5], [149, 85, 6], [157, 87, 5]]) p.oval(x, y, r, r * 0.6, tone[6]);
  p.oval(143, 85, 4, 2, tone[7]).oval(151, 84, 3, 1.5, tone[7]);

  // The cloud: plates stacked on plates, lit from below by the bright strip.
  const cx = 146;
  for (const [r, side, low, c, n] of [[30, 54, 66, 4, 1], [54, 46, 60, 3, 2], [80, 37, 53, 5, 3], [106, 28, 45, 3, 4], [134, 18, 36, 4, 5], [176, 6, 26, 2, 6], [250, -8, 15, 1, 7]]) {
    for (let x = 0; x < w; x++) {
      const t = (x - cx) / r; if (Math.abs(t) >= 1) continue;
      const b = Math.round(side + (low - side) * Math.sqrt(1 - t * t) + 1.1 * Math.sin(x / 7 + n * 2) + 0.8 * Math.sin(x / 3.1 + n)), up = b - (low - side) * 0.55;
      for (let j = 0; j <= b; j++) p.dot(x, j, j === b ? tone[c + 3] : j > b - 3 ? tone[c + 1] : j < up - 2 && j > up - 4 && Math.abs(t) < 0.86 ? tone[c - 1] : tone[c]);
    }
  }
  // Torn bits hanging off the plates.
  for (const [x, y, n, c] of [[34, 40, 17, 6], [22, 52, 12, 7], [58, 49, 10, 6], [246, 48, 14, 5], [250, 30, 12, 4], [8, 32, 13, 5]]) p.oval(x, y, n, 2, tone[c]).oval(x + 4, y - 1, n * 0.6, 2, tone[c]).rect(x - n * 0.6, y + 2, n, 1, tone[c + 2]);

  bolt(p, [[84, 48], [80, 56], [87, 59], [81, 68], [86, 71], [78, 87]], 1.6);
  p.line([[86, 71], [92, 76], [91, 81]], white).line([[87, 59], [95, 63]], white);
  bolt(p, [[214, 43], [219, 52], [213, 56], [218, 65], [212, 69], [216, 87]], 1.6);
  p.line([[218, 65], [226, 71], [225, 76]], white);

  // The prairie, and a road that goes straight there.
  p.rect(0, 88, w, 1, tone[3]).rect(0, 89, w, 30, bands([tone[4], tone[3], tone[2], tone[2]], (x, y) => (y - 89) / 27, { soft: 0.6 }));
  p.poly([[141, 88], [147, 88], [196, 116], [92, 116]], bands([tone[7], tone[6], tone[5]], (x, y) => (y - 88) / 27, { soft: 0.5 }));
  for (const [y, n, k] of [[91, 1, 2], [95, 1, 3], [101, 2, 4], [109, 3, 6]]) p.poly([[144 - n / 2, y], [144 + n / 2, y], [144 + n * 0.7, y + k], [144 - n * 0.7, y + k]], white);

  // Poles that follow the road, with their wires pulled tight.
  const poles = [[196, 104, 42], [174, 96, 21], [162, 92, 11], [155, 90, 6]];
  poles.forEach(([x, y, n], i) => { p.rect(x, y - n, i < 1 ? 2 : 1, n, ink).rect(x - Math.round(n / 7), y - n + 2, Math.round(n / 3.5) + 1, 1, ink); const b = poles[i + 1]; if (b) p.line([[x - Math.round(n / 7), y - n + 2], [(x + b[0]) / 2, (y - n + b[1] - b[2]) / 2 + 4], [b[0], b[1] - b[2] + 2]], ink); });
  p.line([[191, 64], [222, 60], [262, 45]], ink);

  // A wind pump on the right with its vanes a blur of spokes.
  part(p, (l) => { l.line([[228, 110], [234, 68]], pale, 2).line([[248, 110], [240, 68]], mid, 2); for (const [y, a, b] of [[78, 234, 240], [92, 232, 243]]) l.line([[a, y], [b, y]], mid); l.line([[234, 79], [243, 92], [231, 106]], mid); }, ink);
  part(p, (l) => { l.poly([[242, 64], [251, 58], [254, 66], [251, 70]], red); l.oval(236, 65, 10, 10, tone[8]); for (let i = 0; i < 9; i++) { const a = (i / 9) * 2 * Math.PI + 0.2; l.line([[236, 65], [236 + 10 * Math.cos(a), 65 + 10 * Math.sin(a)]], slate); } l.oval(236, 65, 2, 2, white); }, ink);

  // The van.
  p.oval(48, 107, 38, 3, tone[1]);
  part(p, (l) => {
    l.poly([[14, 78], [18, 74], [66, 74], [74, 85], [85, 88], [87, 93], [87, 103], [13, 103]], (x, y) => (y < 77 ? white : y < 92 ? pale : y < 95 ? red : y < 100 ? mid : slate));
    for (const [a, b] of [[19, 31], [34, 48]]) l.rect(a, 79, b - a, 9, ink).rect(a + 1, 80, b - a - 2, 7, lamp);
    l.rect(21, 83, 3, 4, slate).rect(26, 82, 3, 5, slate).rect(37, 81, 4, 3, white).rect(43, 82, 3, 5, slate);
    l.poly([[56, 79], [65, 79], [71, 88], [56, 88]], ink).poly([[57, 80], [64, 80], [69, 87], [57, 87]], tone[7]).line([[60, 81], [64, 86]], white);
    l.rect(52, 78, 1, 24, slate).rect(73, 89, 1, 12, slate).rect(68, 92, 3, 1, ink).rect(85, 92, 2, 4, lamp).rect(11, 100, 77, 2, dark);
  }, ink);
  for (const x of [28, 73]) part(p, (l) => l.oval(x, 104, 6, 6, dark).oval(x, 104, 2.4, 2.4, pale), ink);
  // On its roof: a dish, a rack with a case, and a mast with cups that spin.
  part(p, (l) => l.rect(16, 71, 46, 1, mid).rect(18, 72, 1, 2, mid).rect(58, 72, 1, 2, mid).rect(46, 66, 12, 5, slate).rect(46, 66, 12, 1, mid).rect(27, 66, 2, 5, mid), ink);
  part(p, (l) => l.oval(28, 61, 8, 4.5, pale, -0.75).oval(29, 62, 5.5, 2.5, mid, -0.75).line([[28, 61], [34, 66]], white), ink);
  p.rect(41, 47, 1, 24, ink).rect(35, 47, 13, 1, ink); for (const x of [34, 41, 48]) p.rect(x - 1, 45, 3, 3, ink).dot(x, 46, white);
  p.poly([[42, 52], [50, 53], [42, 56]], red);

  // One points. The other has lost an argument with an umbrella.
  const person = (x, y, coat, arms) => part(p, (l) => { l.rect(x, y - 9, 2, 9, slate).rect(x + 4, y - 9, 2, 9, slate).rect(x - 1, y - 20, 8, 12, coat).rect(x + 5, y - 20, 2, 12, mix(coat, ink, 0.3)).rect(x + 1, y - 27, 4, 1, coat).rect(x, y - 26, 6, 6, coat).rect(x + 4, y - 26, 2, 6, mix(coat, ink, 0.3)).rect(x, y - 20, 7, 1, mix(coat, ink, 0.45)); arms(l); }, ink);
  person(97, 109, lamp, (l) => l.line([[103, 91], [112, 86]], lamp, 2).line([[98, 91], [94, 98]], '#c9a85f', 2));
  part(p, (l) => l.line([[122, 84], [120, 102]], white).poly([[104, 71], [111, 76], [118, 72], [125, 75], [134, 68], [131, 78], [122, 86], [112, 82]], (x, y) => (x > 124 ? mix(red, ink, 0.35) : red)), ink);
  for (const [x, y] of [[104, 71], [118, 72], [134, 68]]) p.line([[x, y], [121, 86]], ink).rect(x - 1, y - 1, 2, 2, white);
  person(113, 113, mid, (l) => l.line([[118, 96], [122, 99]], mid, 2).line([[114, 96], [121, 102]], mid, 2));

  // Grass, all of it lying over the same way.
  for (let i = 0; i < 74; i++) { const x = Math.floor(hash(i, 1, 3, 9) * w), t = hash(i, 2, 3, 9), y = 93 + Math.round(t * 23), n = 2 + Math.round(t * 4); if (Math.abs(x - 144) > 6 + (y - 88) * 1.9 && !(x < 130 && x > 6)) p.line([[x, y], [x + n * 0.5, y - n], [x + n + 2, y - n - 1]], i % 3 ? tone[5] : tone[7]); }
  return p;
};
