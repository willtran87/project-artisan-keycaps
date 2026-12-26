// Our own: pink cranes dancing in a marsh at first light.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { glints, hills, part } from '../bits.mjs';

export const shows = 'Two pink cranes dancing in a misty marsh at first light, one of them well off the ground.';

const sky = shades('#93ccee'), pale = '#e4eef8', lilac = shades('#c4a6dc'), navy = '#2c3a5c', pink = ['#7a3073', '#a0458f', '#c85cae', '#dc82c4', '#eeaedb', '#f8d6ec'], sun = '#fdf3e6', bill = '#e9c77f', ink = '#262a4c';
const { cos, sin, hypot } = Math;
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

/** An open wing. The arm goes from `root` to `wrist`, a feather hangs from it to each of the tips, and the outer ones are dark. */
function wing(p, root, wrist, tips, [base, shade, light], dark) {
  const l = p.layer(), n = tips.length, from = (i) => { const t = Math.min(1, (i / (n - 1)) * 1.5); return [root[0] + (wrist[0] - root[0]) * t, root[1] + (wrist[1] - root[1]) * t]; };
  tips.forEach(([x, y], i) => { const [a, b] = from(i), q = l.layer(), c = i >= n - dark ? navy : base, m = [(a + x) / 2 + (i - n / 2) * 0.4, (b + y) / 2]; q.line(smooth([[a, b], m, [x, y]]), c, [6, 7, 6, 2]); q.outline(i >= n - dark ? ink : shade); l.put(q); });
  l.line(smooth([root, [(root[0] + wrist[0]) / 2, (root[1] + wrist[1]) / 2 - 2], wrist]), base, [11, 9, 6]).line([root, wrist].map(([x, y]) => [x - 1, y - 2]), light, [4, 2]);
  l.outline(ink);
  return p.put(l);
}

/** The head of a crane, looking the way `turn` points. */
function head(p, x, y, turn, flip) {
  const at = (a, b) => [x + flip * (a * cos(turn) + b * sin(turn)), y + b * cos(turn) - a * sin(turn)];
  part(p, (l) => l.poly([at(3, -2.4), at(20, 0.4), at(20, 1.2), at(3, 2.6)], bill).line([at(4, 1), at(17, 1)], '#b98a56'), ink);
  part(p, (l) => l.oval(x, y, 5, 4, pale, -flip * turn).line([at(-3, -3), at(3, -3)], '#d9345c', 2), ink);
  p.rect(...at(1, 0).map(Math.round), 2, 2, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([sky[4], sky[4], sky[5], pale, '#ece0f0', '#e6cfe8'], (x, y) => y / 74, { soft: 0.6 }));
  // The sun, half out of the mist.
  p.oval(132, 50, 27, 27, sun);
  for (const [y, a, b] of [[56, 96, 150], [61, 118, 172], [66, 92, 166]]) p.rect(a, y, b - a, 2, '#ece0f0');
  // Far hills and a far line of reeds.
  hills(p, 62, 8, 44, '#d2bfe4', 6); hills(p, 70, 5, 30, lilac[4], 3);
  for (let x = 0; x < w; x += 2) p.rect(x, 73 - Math.floor(hash(x, 1, 1, 8) * 6), 1, 12, lilac[3]);

  // Five more, going over.
  for (const [x, y] of [[151, 9], [142, 13], [134, 18], [147, 21], [154, 28]]) p.line([[x - 5, y - 2], [x - 2, y], [x + 1, y], [x + 4, y - 3]], '#5c6a9a').line([[x - 1, y + 1], [x + 2, y + 1]], '#5c6a9a');

  // The water, with the sun in it.
  p.rect(0, 76, w, 50, bands(['#e6cfe8', '#d4d6ee', sky[5], sky[4], sky[4], sky[3]], (x, y) => (y - 76) / 39, { soft: 0.6 })).rect(0, 76, w, 1, lilac[3]);
  for (let y = 78; y < 112; y += 3) { const n = 46 - (y - 78) * 0.7 + (y % 4) * 5; p.rect(132 - n / 2 + (y % 5) - 2, y, n, 1, sun); }
  glints(p, 80, 114, [pale, sky[3], sky[6]], 4, { n: 70 });

  // The bird on the right, that bows. Its shape in the water first.
  p.oval(202, 107, 24, 3, sky[2]);
  wing(p, [198, 60], [214, 30], [[222, 62], [232, 57], [240, 49], [246, 40], [248, 30], [245, 20], [238, 11]], [lilac[5], lilac[3], pale], 3);
  for (const list of [[[202, 70], [204, 86], [198, 106]], [[192, 72], [190, 88], [191, 107]]]) p.line(list, ink, 4).line(list, lilac[3], 2);
  part(p, (l) => { for (const [x, y] of [[226, 80], [231, 74], [230, 68]]) l.line(smooth([[208, 62], [220, 64], [x, y]]), navy, [8, 6, 2]); }, ink);
  part(p, (l) => { l.blob([[176, 66], [182, 56], [198, 53], [212, 58], [220, 66], [206, 74], [188, 76]], pink[2]); on(l, (t) => t.blob([[176, 74], [190, 70], [210, 68], [222, 66], [208, 80], [186, 82]], pink[1]).blob([[180, 58], [192, 52], [206, 54], [194, 59], [184, 63]], pink[3])); }, ink);
  part(p, (l) => { l.line(smooth([[184, 64], [170, 62], [160, 70], [158, 82], [151, 88]]), pink[3], [13, 9, 7, 6, 6]); on(l, (t) => t.line(smooth([[172, 68], [163, 74], [160, 84], [150, 92]]), navy, [2, 6, 7, 8])); }, ink);
  head(p, 148, 88, -0.62, -1);
  wing(p, [188, 60], [176, 30], [[206, 40], [204, 28], [200, 17], [193, 8], [184, 3], [174, 2], [164, 6]], [pink[3], pink[1], pink[5]], 3);
  for (const [x, r] of [[191, 9], [198, 9], [142, 7]]) p.ring(x, x < 150 ? 100 : 107, r, 2, pale);

  // The bird on the left, in the air. It left the water in a hurry.
  p.oval(80, 108, 26, 3, sky[2]);
  wing(p, [82, 48], [104, 20], [[70, 14], [78, 7], [88, 2], [99, -2], [111, -2], [121, 3], [128, 11]].reverse(), [lilac[5], lilac[3], pale], 0);
  for (const list of [[[72, 60], [68, 78], [56, 92], [50, 94]], [[80, 62], [90, 76], [80, 86], [77, 92]]]) p.line(list, ink, 4).line(list, lilac[3], 2);
  part(p, (l) => { for (const [x, y] of [[44, 76], [50, 80], [57, 81]]) l.line(smooth([[68, 56], [58, 64], [x, y]]), navy, [8, 6, 2]); }, ink);
  part(p, (l) => { l.blob([[56, 66], [62, 54], [76, 44], [90, 40], [97, 46], [92, 57], [78, 66], [64, 71]], pink[2]); on(l, (t) => t.blob([[56, 74], [66, 66], [82, 60], [94, 50], [102, 54], [84, 72], [64, 78]], pink[1]).blob([[64, 54], [76, 45], [90, 41], [86, 47], [74, 54]], pink[3])); }, ink);
  part(p, (l) => { l.line(smooth([[88, 48], [100, 46], [108, 38], [106, 26], [112, 18]]), pink[3], [14, 10, 7, 6, 6]); on(l, (t) => t.line(smooth([[106, 48], [113, 38], [109, 28], [114, 20]]), navy, [2, 6, 7, 8])); }, ink);
  head(p, 114, 16, 0.55, 1);
  wing(p, [80, 50], [54, 26], [[62, 62], [50, 60], [38, 55], [28, 47], [21, 37], [19, 26], [23, 15]], [pink[3], pink[1], pink[5]], 3);
  // Drops off its feet.
  for (const [x, y] of [[60, 98], [68, 100], [74, 97], [84, 99], [92, 101], [66, 104], [88, 95], [54, 102]]) p.rect(x, y, 1, 2, pale).dot(x + 1, y + 1, sky[3]);
  for (const r of [12, 20]) p.ring(76, 108, r, r * 0.22, pale);

  // Reeds at both ends, near.
  for (let i = 0; i < 26; i++) {
    const left = i % 2, x = left ? -2 + i * 1.5 : 262 - i * 1.7, n = 22 + hash(i, 2, 4, 4) * 34, b = (left ? 1 : -1) * (4 + hash(i, 3, 4, 4) * 12), c = i % 3 ? navy : '#4c5a86';
    p.curve([[x, 118], [x + b * 0.2, 118 - n * 0.6], [x + b, 118 - n]], c, [2.4, 1]);
    if (i % 5 < 2) p.line([[x + b, 118 - n], [x + b + 1, 111 - n]], '#7a5a78', 3); else p.curve([[x + b * 0.2, 118 - n * 0.6], [x + b * 0.9, 114 - n * 0.8], [x + b * 2, 118 - n * 0.6]], c);
  }
  return p;
};
