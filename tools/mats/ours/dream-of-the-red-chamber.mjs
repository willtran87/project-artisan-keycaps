// Our own: the garden behind the moon gate, just after somebody has swept up the fallen flowers.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { hills, part, petals, round_ } from '../bits.mjs';

export const shows = 'A moon gate in a garden wall, a pavilion on the pond behind it, and a heap of swept petals under a peach tree.';

const pale = '#f7ccd1', cream = '#f9edcf', ink = '#3b2347', rose = shades('#c9566a'), plum = shades('#9685b9'), mauve = shades('#cf98af'), sage = shades('#8fa58f'), white = '#fdf5ec', gold = '#e2b765';

export default (w, h) => {
  const p = new Pic(w, h, bands(['#f2b6c4', pale, '#fadbd8', '#fce9dd'], (x, y) => y / 44, { soft: 0.5 }));
  // Over the wall: hills, a pagoda, and the round tops of other people's trees.
  hills(p, 30, 9, 40, '#e9b9cb', 4);
  for (let i = 0; i < 5; i++) { const y = 30 - i * 6, r = 9 - i * 1.3; p.rect(214 - r + 3, y - 3, r * 2 - 5, 5, '#d9a3bd').poly([[214 - r - 1, y - 3], [214 - r + 3, y - 6], [214 + r - 3, y - 6], [214 + r + 1, y - 3]], '#b993bf'); }
  p.rect(214, 0, 1, 4, '#b993bf');
  for (const [x, r, c] of [[118, 9, 0], [134, 12, 1], [152, 10, 0], [176, 11, 1], [190, 8, 0], [242, 13, 0], [257, 10, 1]]) p.oval(x, 34, r, r * 0.9, c ? '#c3b7c0' : '#d3bfc6').oval(x - 2, 31, r * 0.7, r * 0.5, c ? '#d3bfc6' : '#e2cdcf');

  // The ground, with a paved path that comes out of the gate.
  const top = (x) => Math.round(38 + 5 * Math.sin((x - 118) / 20.7 + Math.PI));
  p.rect(0, 88, w, h, bands([mauve[4], mauve[4], mauve[3]], (x, y) => (y - 88) / 26, { soft: 0.6 }));
  p.poly([[126, 88], [176, 88], [204, 116], [92, 116]], '#ead0cf');
  for (const [y, n] of [[92, 6], [98, 5], [106, 5], [116, 0]]) { const a = 126 - (y - 88) * 1.22, b = 176 + (y - 88); p.line([[a, y], [b, y]], mauve[3]); for (let i = 1; i < n; i++) { const t = (i + (y % 4 ? 0.5 : 0)) / n; p.line([[a + (b - a) * t, y], [a + (b - a) * t + (t - 0.5) * 9, y + (y < 95 ? 6 : 9)]], mauve[3]); } }
  p.line([[126, 88], [92, 116]], plum[2]).line([[176, 88], [204, 116]], plum[2]);

  // The wall and its wavy cap of tiles.
  for (let x = 0; x < w; x++) for (let y = top(x); y < 89; y++) p.dot(x, y, y < top(x) + 9 ? '#e5cfc4' : y > 82 ? (y === 83 ? plum[3] : '#c9b4c6') : cream);
  for (let x = 0; x < w; x++) { const y = top(x); p.rect(x, y - 3, 1, 8, x % 4 === 0 ? plum[2] : x % 4 === 1 ? plum[5] : plum[4]).dot(x, y - 4, ink).rect(x, y - 3, 1, 1, plum[5]).dot(x, y + 5, x % 4 === 0 ? ink : plum[4]).dot(x, y + 6, x % 4 === 0 ? null : ink); }

  // What the gate shows: water, a far bank, a pavilion and its crooked bridge.
  const cx = 151, cy = 62, r = 26, v = new Pic(w, h, bands(['#f7ccd1', '#fadbd8', '#fce9dd'], (x, y) => (y - 36) / 28, { soft: 0.5 }));
  hills(v, 62, 7, 16, '#d8a9c6', 6);
  v.rect(0, 67, w, h, bands(['#dcc3dd', '#c3b0d6', '#ab9bcb'], (x, y) => (y - 67) / 21, { soft: 0.6 }));
  part(v, (l) => l.rect(133, 68, 36, 4, '#d9c5cf').rect(133, 68, 36, 1, white).poly([[130, 52], [134, 51], [142, 46], [151, 40], [160, 46], [168, 51], [172, 52], [168, 55], [134, 55]], plum[3]).poly([[134, 51], [142, 46], [151, 40], [148, 51]], plum[4]).rect(150, 37, 2, 4, gold), ink);
  v.rect(137, 57, 29, 11, '#fce9dd').rect(137, 56, 29, 2, rose[2]);
  for (const x of [136, 145, 155, 164]) v.rect(x, 56, 2, 12, rose[3]);
  v.rect(136, 63, 11, 1, rose[3]).rect(155, 63, 11, 1, rose[3]);
  for (let x = 134; x < 169; x += 1) v.dot(x, 74 + (x % 3), plum[3]).dot(x, 78, x % 4 < 2 ? rose[4] : null);
  for (const [x, y] of [[132, 80], [138, 84], [168, 79], [161, 83], [172, 74]]) v.oval(x, y, 4, 1.2, sage[3]).rect(x - 3, y - 1, 4, 1, sage[5]);
  v.oval(147, 81, 1, 1, rose[5]).dot(147, 79, white);
  p.oval(cx, cy, r + 5, r + 5, ink).oval(cx, cy, r + 4, r + 4, plum[4]).oval(cx + 1, cy + 1, r + 3, r + 3, plum[3]).oval(cx, cy, r + 1, r + 1, ink);
  p.put(v, 0, 0, { only: (x, y) => Math.hypot(x - cx, y - cy) <= r + 0.2 });
  p.rect(0, 89, w, 1, mauve[2]).rect(130, 88, 43, 3, plum[5]).rect(130, 91, 43, 1, ink);

  // A window like a plum flower, with a lattice in it.
  part(p, (l) => { for (const [x, y] of round_(212, 63, 7, 5, -Math.PI / 2)) l.oval(x, y, 6, 6, plum[4]); }, ink);
  const flower = p.layer(); for (const [x, y] of round_(212, 63, 7, 5, -Math.PI / 2)) flower.oval(x, y, 4, 4, '#b7a5cd'); flower.oval(212, 63, 5, 5, '#b7a5cd');
  flower.each((c, x, y) => ((x + y) % 6 === 0 || (x - y + 600) % 6 === 0 ? ink : c)); p.put(flower);

  // The peach tree: trunk, boughs, flowers in clumps.
  const bough = (pts, wide) => part(p, (l) => l.line(smooth(pts), plum[1], wide), ink);
  bough([[30, 48], [50, 36], [72, 34], [92, 24]], [5, 3, 1.5]);
  bough([[16, 120], [24, 96], [12, 72], [22, 50], [44, 26], [78, 14], [118, 12]], [15, 11, 9, 7, 5, 3, 1.5]);
  p.line(smooth([[14, 110], [20, 94], [9, 72], [18, 52], [36, 32]]), plum[3], 2);
  bough([[10, 64], [2, 48], [-4, 40]], [6, 4]);
  const crown = p.layer(), clumps = [[2, 8, 13], [30, 6, 14], [58, 4, 11], [82, 6, 12], [106, 5, 10], [130, 4, 8], [146, 2, 5], [4, 36, 11], [18, 24, 12], [44, 18, 9], [62, 24, 8], [94, 22, 6], [74, 18, 7], [120, 15, 5]];
  for (const [i, [x, y, r]] of clumps.entries()) {
    const l = p.layer();
    for (let a = 0; a < 6.2; a += 0.52) l.oval(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.55, r * 0.3 + hash(i, a * 9, 1, 1) * 2, r * 0.26 + 1, '#f3a3b0');
    l.oval(x, y, r, r * 0.6, '#f3a3b0').each((c, a, b) => { const t = (b - y) / r + (a - x) / r / 3 + 0.18 * Math.sin(a * 0.9 + i) + 0.15 * Math.sin(b + a * 0.4); return t > 0.42 ? rose[3] : t > 0.12 ? rose[4] : t < -0.5 ? pale : c; });
    crown.put(l);
  }
  p.put(crown.outline(rose[1]));
  for (let i = 0; i < 74; i++) { const [x, y, r] = clumps[i % clumps.length], a = Math.round(x + (hash(i, 3, 1, 1) - 0.5) * r * 2.1), b = Math.round(y + (hash(i, 4, 1, 1) - 0.5) * r * 1.1); if ([[2, 0], [-2, 0], [0, 2], [0, -2]].every(([m, n]) => crown.has(a + m, b + n))) p.dots([[a - 1, b], [a + 1, b], [a, b - 1], [a, b + 1]], i % 3 ? white : pale).dot(a, b, rose[2]); }

  // A parrot on its ring, which has heard everything.
  p.line([[106, 14], [106, 43]], ink).ring(106, 53, 9, 10, ink, 0, 3).ring(106, 53, 9, 10, gold);
  part(p, (l) => l.oval(106, 54, 3, 6, sage[4], -0.25).oval(104, 48, 3, 3, rose[4]).poly([[106, 58], [110, 58], [113, 72], [111, 72]], sage[3]).rect(107, 52, 2, 7, sage[2]).rect(100, 48, 2, 2, gold), ink);
  p.dot(103, 47, ink).rect(101, 62, 11, 1, ink);

  // The heap of petals, with the hoe left standing in it, the silk bag, and the broom.
  p.oval(66, 107, 32, 4, mauve[2]);
  part(p, (l) => l.line([[58, 104], [86, 66]], '#8a5a6b', 3).line([[57, 103], [85, 65]], '#b98291').blob([[90, 61], [88, 67], [80, 67], [73, 71], [67, 79], [68, 70], [74, 62], [82, 59]], plum[4]).line(smooth([[68, 73], [74, 64], [82, 61], [88, 62]]), white).rect(83, 62, 6, 5, plum[2]), ink);
  part(p, (l) => l.blob([[34, 106], [42, 98], [54, 92], [66, 89], [78, 94], [90, 101], [96, 107], [66, 110]], bands([pale, '#f3a3b0', rose[4]], (x, y) => (y - 90) / 20 + (x - 66) / 160, { soft: 0.8 })), ink);
  for (let y = 92; y < 109; y += 3) for (let x = 36 + (y % 2) * 3; x < 96; x += 6) if (Math.abs(x - 66) < (y - 87) * 1.55) { const u = x + Math.round(hash(x, y, 1, 1) * 2), c = [white, rose[3], pale, rose[2]][Math.floor(hash(x, y, 2, 1) * 4)]; p.dots([[u, y], [u + 1, y], [u + 1, y + 1], [u + 2, y + 1]], c); }
  part(p, (l) => l.blob([[100, 99], [106, 96], [113, 97], [117, 103], [115, 109], [101, 109], [97, 104]], rose[3]).poly([[103, 96], [111, 96], [114, 91], [107, 93], [101, 91]], rose[4]).rect(103, 95, 9, 2, gold).oval(103, 102, 2, 2, rose[5]), ink);
  for (const [x, y] of round_(108, 103, 2.4, 5)) p.oval(x, y, 0.8, 0.8, pale); p.dot(108, 103, gold);

  // A garden rock with holes, and peonies at its foot.
  p.oval(236, 109, 24, 3, mauve[2]);
  const rock = part(p, (l) => l.blob([[222, 108], [219, 98], [225, 90], [220, 80], [226, 70], [236, 64], [246, 68], [244, 78], [252, 84], [248, 94], [255, 102], [252, 109]], plum[4]), ink);
  rock.each((c, x, y) => (c === ink ? c : x > 240 + 4 * Math.sin(y / 5) ? plum[2] : x < 229 + 3 * Math.sin(y / 4) ? plum[5] : c)); p.put(rock);
  for (const [x, y, a, b] of [[234, 75, 3, 4], [241, 88, 3, 3], [230, 95, 3, 4], [244, 100, 2, 3]]) p.oval(x, y, a + 1, b + 1, plum[1]).oval(x + 1, y + 1, a - 0.5, b - 0.5, ink);
  for (const [x, y, k] of [[212, 101, 5], [224, 106, 5], [250, 106, 5]]) { part(p, (l) => l.oval(x - 5, y + 4, 4, 2, sage[2], 0.4).oval(x + 5, y + 4, 4, 2, sage[3], -0.4).rect(x, y + 3, 1, 5, sage[2]), ink); part(p, (l) => l.oval(x, y, k, k - 1, rose[4]).oval(x - 1, y - 1, k - 2, k - 3, '#f3a3b0').oval(x, y, 1, 1, white), rose[1]); }
  petals(p, 60, [white, rose[4], '#f3a3b0'], 9, (x, y) => y > 91 || (y > 54 && y < 82 && x > 36 && x < 64));
  return p;
};
