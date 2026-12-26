// Our own: the garden of a witch who makes frost, on a day when she let the snowman do it.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part, petals } from '../bits.mjs';

export const shows = 'A snowman in a witch hat stirring a cauldron of ice crystals, in front of a crooked cottage.';

const l_ = ['#353057', '#544d7a', '#766f9c', '#958db8', '#b4add0', '#cfc8df', '#e2deeb', '#f2f0f7', '#ffffff'], violet = shades('#b994cf'), ink = l_[0], ice = ['#7f93c4', '#a9bfe4', '#d3e2f6'], warm = '#ffe3ab', glow = '#f3bd7e', bark = '#6b5a78';

const FLAKE = `
...x...
.x.x.x.
..xxx..
xxxoxxx
..xxx..
.x.x.x.
...x...`;

/** A birch: a pale trunk with dark marks, and a few bare twigs. */
function birch(p, x, foot, high, k, seed) {
  p.rect(x, foot - high, k, high, l_[7]).rect(x + k - Math.ceil(k / 3), foot - high, Math.ceil(k / 3), high, l_[5]);
  for (let y = foot - high + 4; y < foot - 3; y += 7) p.rect(x + (hash(x, y, seed, 1) > 0.5 ? 0 : k - Math.ceil(k * 0.6)), y + Math.floor(hash(x, y, seed, 2) * 3), Math.ceil(k * 0.6), 1, l_[3]);
}

/** A cluster of ice crystals, each [x, y of its foot, length, half width, lean]. */
function crystals(p, list) {
  for (const [x, y, n, r, lean] of list) { const at = (u, v) => [x + u * Math.cos(lean) + v * Math.sin(lean), y - v * Math.cos(lean) + u * Math.sin(lean)]; part(p, (l) => l.poly([at(-r, 0), at(-r, n - r * 1.6), at(0, n), at(r, n - r * 1.6), at(r, 0)], ice[1]).poly([at(-r, 0), at(-r, n - r * 1.6), at(0, n), at(-r * 0.2, n - r * 2), at(-r * 0.2, 0)], ice[2]).poly([at(r * 0.45, 0), at(r * 0.45, n - r * 2), at(r, n - r * 1.6), at(r, 0)], ice[0]), ink); }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([l_[4], l_[5], l_[5], l_[6], l_[7]], (x, y) => y / 66, { soft: 0.6 }));
  // Woods behind woods.
  p.oval(118, 30, 15, 15, l_[7]).oval(118, 30, 12, 12, l_[8]);
  hills(p, 50, 8, 40, l_[5], 5);
  for (let i = 0; i < 40; i++) { const x = Math.round(i * 6.7 + hash(i, 1, 2, 2) * 4); p.rect(x, 18 + Math.round(hash(i, 2, 2, 2) * 14), 2, 46, l_[5]).rect(x, 18 + Math.round(hash(i, 2, 2, 2) * 14), 1, 46, l_[6]); }
  hills(p, 61, 5, 36, l_[6], 8);
  for (const [x, f, k] of [[6, 66, 4], [58, 66, 3], [74, 69, 4], [98, 65, 3], [136, 67, 3], [150, 69, 4], [246, 70, 4]]) { birch(p, x, f, f + 2, k, 3); for (const [a, b, s] of [[14, 11, 1], [24, 9, -1], [36, 8, 1]]) p.curve([[x + k / 2, a + 8], [x + k / 2 + s * b * 0.5, a + 2], [x + k / 2 + s * b, a - 3]], l_[3]).line([[x + k / 2 + s * b * 0.5, a + 2], [x + k / 2 + s * b * 0.7, a - 5]], l_[3]); }
  // Snow, lying in folds.
  hills(p, 72, 4, 52, (x, y, top) => (y < top + 2 ? l_[8] : y < top + 8 ? l_[7] : l_[6]), 2);
  hills(p, 86, 5, 70, (x, y, top) => (y < top + 2 ? l_[8] : y < top + 12 ? l_[7] : bands([l_[7], l_[6]], () => (y - top - 12) / 14, { soft: 0.6 })(x, y)), 6);

  // The cottage. The roof has been to the same hatter as its owner.
  p.oval(206, 93, 42, 5, l_[4]);
  part(p, (l) => { l.poly([[176, 58], [236, 58], [233, 92], [179, 92]], l_[5]).poly([[216, 58], [236, 58], [233, 92], [214, 92]], l_[4]); for (const [x, y] of [[182, 64], [205, 63], [184, 84], [209, 72], [226, 82], [222, 64], [208, 86]]) l.rect(x, y, 5, 3, l_[3]).rect(x, y, 5, 1, l_[6]); }, ink);
  part(p, (l) => l.rect(222, 22, 8, 22, l_[3]).rect(222, 22, 3, 22, l_[4]).rect(220, 19, 12, 4, l_[4]).rect(220, 18, 12, 2, l_[8]), ink);
  part(p, (l) => l.blob([[164, 60], [178, 54], [188, 40], [195, 22], [193, 8], [182, 5], [176, 10], [178, 1], [194, -2], [207, 8], [215, 26], [226, 44], [246, 56], [250, 62], [240, 66], [206, 62], [174, 66]], (x, y) => { const mid = y < 10 ? 202 : 200 + (y - 10) * 0.32; return x > mid + 8 ? violet[1] : x > mid - 6 ? violet[2] : violet[3]; }), ink);
  part(p, (l) => l.blob([[186, 41], [206, 45], [226, 41], [230, 48], [206, 53], [182, 48]], l_[1]).rect(200, 43, 11, 9, warm).rect(202, 45, 7, 5, l_[1]), ink);
  for (const line of [[[163, 61], [178, 55], [187, 46]], [[205, 8], [212, 22], [220, 36]], [[181, 3], [194, 0], [203, 6]]]) p.curve(line, l_[8], 3);
  for (const [x, n] of [[170, 5], [175, 8], [181, 4], [194, 5], [214, 4], [226, 7], [233, 4], [240, 6]]) p.poly([[x - 1.5, 64], [x + 1.5, 64], [x, 64 + n]], ice[2]).line([[x + 1, 64], [x, 63 + n]], ice[0]);
  part(p, (l) => l.rect(190, 72, 13, 20, violet[1]).oval(196, 72, 6, 5, violet[1]).rect(196, 69, 1, 23, violet[0]).rect(200, 80, 1, 2, warm).rect(193, 73, 3, 3, warm).rect(198, 73, 3, 3, warm), ink);
  part(p, (l) => l.oval(221, 76, 6, 6, warm).oval(221, 78, 4, 3, glow).rect(221, 69, 1, 14, ink).rect(214, 76, 14, 1, ink), ink);
  p.poly([[190, 93], [204, 93], [210, 99], [186, 99]], warm).poly([[192, 93], [202, 93], [204, 97], [189, 97]], l_[8]);
  for (const [x, y, r] of [[227, 13, 3], [232, 7, 4], [240, 3, 5]]) p.oval(x, y, r, r * 0.8, l_[8]).oval(x + 1, y + 1, r * 0.6, r * 0.4, l_[7]);
  // Her broom, parked, and the tracks from the door.
  part(p, (l) => l.line([[241, 66], [249, 92]], bark, 2).poly([[246, 88], [252, 86], [258, 102], [246, 105]], glow).line([[248, 91], [250, 103]], '#b98a62').line([[251, 90], [255, 101]], '#b98a62').rect(246, 87, 7, 2, violet[2]), ink);
  for (let i = 0; i < 9; i++) p.oval(183 - i * 8.5, 98 + (i % 2) * 4 + i * 0.5, 2, 1, l_[4]);

  // The cauldron, and what it is making.
  p.oval(80, 106, 28, 4, l_[4]);
  crystals(p, [[66, 78, 26, 4, -0.5], [96, 78, 24, 4, 0.55], [75, 78, 38, 5, -0.2], [90, 78, 33, 4, 0.24], [83, 79, 46, 6, 0.02]]);
  part(p, (l) => l.blob([[58, 80], [54, 90], [60, 100], [70, 104], [92, 104], [101, 100], [107, 90], [103, 80]], (x, y) => (x > 94 ? l_[0] : x < 63 ? l_[3] : l_[1])).rect(55, 75, 51, 5, l_[2]).rect(55, 75, 51, 1, l_[4]).rect(92, 76, 14, 4, l_[1]).rect(62, 85, 3, 7, l_[4]), ink);
  part(p, (l) => { for (const [x, n, d] of [[58, 9, -2], [65, 14, 1], [74, 9, -1], [82, 13, 2], [91, 8, -1], [99, 13, 1], [106, 9, 3]]) l.blob([[x - 5, 109], [x - 4, 103], [x + d, 108 - n], [x + 3, 101], [x + 5, 109]], ice[1]); for (const [x, n] of [[60, 5], [68, 8], [78, 5], [86, 7], [96, 6], [103, 5]]) l.poly([[x - 4, 109], [x - 1, 109 - n], [x + 4, 109]], l_[8]); }, ice[0]);
  p.stamp(77, 84, FLAKE, { x: ice[1], o: l_[8] });

  // The snowman, with a borrowed hat and the other broom.
  p.oval(28, 109, 24, 4, l_[4]);
  const ball = (x, y, r) => part(p, (l) => l.oval(x, y, r, r * 0.95, l_[8]).each((c, u, v) => { const d = (u - x) * 0.7 + (v - y) * 0.75; return d > r * 0.62 ? l_[4] : d > r * 0.3 ? l_[6] : c; }), ink);
  ball(28, 95, 17); ball(28, 72, 12); ball(29, 54, 10);
  part(p, (l) => l.line([[38, 72], [48, 68], [55, 62]], bark, 2).line([[53, 65], [58, 65]], bark), ink);
  part(p, (l) => l.line([[52, 42], [64, 74]], glow, 2).poly([[48, 28], [56, 25], [55, 43], [51, 44]], glow).line([[51, 31], [53, 42]], '#b98a62').rect(50, 41, 6, 2, violet[2]), ink);
  part(p, (l) => l.line([[18, 71], [8, 66], [3, 58]], bark, 2).line([[7, 65], [2, 67]], bark), ink);
  part(p, (l) => l.blob([[19, 61], [29, 65], [39, 61], [40, 65], [29, 69], [18, 65]], violet[3]).poly([[34, 65], [39, 64], [41, 79], [35, 80]], violet[2]).rect(35, 75, 6, 2, violet[4]), ink);
  p.rect(26, 52, 2, 3, ink).rect(35, 52, 2, 3, ink).dots([[27, 59], [29, 60], [31, 60], [33, 60], [35, 59]], ink).rect(28, 73, 2, 2, ink).rect(28, 78, 2, 2, ink);
  part(p, (l) => l.poly([[30, 55], [42, 57], [30, 58]], '#eb9a6b'), ink);
  part(p, (l) => { l.blob([[12, 47], [28, 43], [46, 45], [47, 49], [30, 50], [12, 51]], l_[2]).poly([[19, 46], [23, 30], [21, 19], [11, 17], [22, 12], [31, 18], [37, 32], [40, 46]], l_[2]).poly([[28, 46], [28, 16], [31, 18], [37, 32], [40, 46]], l_[1]).rect(19, 41, 21, 4, violet[4]).rect(30, 41, 10, 4, violet[3]).rect(26, 40, 6, 6, warm).rect(28, 42, 2, 2, l_[1]); l.line([[13, 48], [27, 45]], l_[4]); }, ink);

  // Ice flowers in the garden, and snow in the air.
  for (const [x, y, n] of [[122, 108, 11], [133, 112, 8], [146, 107, 13], [163, 111, 9], [222, 109, 10], [236, 112, 13], [112, 113, 6]]) { p.line([[x, y], [x, y - n]], l_[2]).line([[x, y - 3], [x + 3, y - 6]], l_[2]); part(p, (l) => l.stamp(x - 3, y - n - 5, FLAKE, { x: n % 2 ? ice[1] : violet[4], o: warm }), l_[2]); }
  for (const [x, y] of [[106, 12], [140, 44], [10, 6], [158, 20], [66, 14], [250, 34], [130, 72]]) p.stamp(x, y, FLAKE, { x: l_[8], o: l_[5] });
  petals(p, 40, [l_[8]], 9, (x, y) => y < 66 && (x < 162 || x > 232) && x > 44);
  return p;
};
