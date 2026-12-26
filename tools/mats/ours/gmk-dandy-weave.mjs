// Our own: a weaver copies the view from the window, and has got as far as the lower half of the sun.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A weaver at a tall loom, copying the dandelion meadow outside and halfway up the sun.';

const ink = '#3b4037', cream = '#f6f3ee', sand = '#f0d9b4', sun = '#f1bd6d', wall = '#ece4d6', sage = shades('#84987e'), gold = shades('#eab05c'), wood = shades('#b98553'), skin = '#e0ab85', hair = '#6d4a3a', white = '#fffdf8', sky = '#dbe6df', rust = shades('#c9774f');

/** A dandelion: `k` 0 is yellow, 1 is a clock with seeds, and `s` its size. */
function bloom(l, x, y, foot, s, k, stem = sage[2]) {
  l.curve([[x, y], [x + 1, (y + foot) / 2], [x - 1, foot]], stem);
  if (k) { l.oval(x, y, s, s, white); for (let i = 0; i < 8; i++) l.dot(x + Math.cos(i * 0.785) * (s - 1), y + Math.sin(i * 0.785) * (s - 1), sand); l.dot(x, y, sage[2]).dot(x, y + 1, sage[2]); }
  else l.oval(x, y, s, s * 0.8, gold[4]).oval(x - 0.5, y - s * 0.3, s * 0.6, s * 0.35, gold[6]).dot(x - s, y - 1, gold[5]).dot(x + s, y - 1, gold[3]).rect(x - 1, y + s * 0.8, 3, 1, sage[1]);
}
const leaves = (l, x, foot, s, c) => { for (const [a, b] of [[-1, 0.5], [1, 0.45], [-0.6, 0.9], [0.6, 0.85]]) l.curve([[x, foot], [x + a * s * 0.6, foot - b * s * 0.8], [x + a * s, foot - b * s]], c, [2.2, 1]); };

export default (w, h) => {
  const p = new Pic(w, h, bands([wall, wall, '#e6dbc8'], (x, y) => y / 90 + 0.0012 * (130 - x), { soft: 0.5 }));
  // Boards on the floor, and the sun lying on them.
  p.rect(0, 88, w, 40, wood[5]).rect(0, 86, w, 2, cream).rect(0, 88, w, 1, wood[2]);
  for (const [y, k] of [[94, 0], [101, 1], [109, 2]]) { p.rect(0, y, w, 1, wood[4]); for (let x = 20 + k * 31; x < w; x += 74) p.rect(x, y - 6, 1, 6, wood[4]); }
  p.poly([[150, 90], [204, 90], [186, 114], [118, 114]], (x, y) => ([94, 101, 109].includes(y) ? sand : '#fbe9c4'));
  p.poly([[176, 90], [179, 90], [153, 114], [149, 114]], wood[5]);

  // The window: the meadow as it is, with the whole sun.
  part(p, (l) => l.rect(156, 6, 82, 64, white).rect(158, 8, 78, 60, wood[4]), ink);
  const view = p.layer().rect(160, 10, 74, 56, bands([sky, '#e8ecdc', '#f7ecd2'], (x, y) => (y - 10) / 40, { soft: 0.6 }));
  view.oval(212, 27, 11, 11, '#fbe2ae').oval(212, 27, 8, 8, sun).blob([[150, 48], [172, 40], [196, 44], [220, 38], [246, 44], [246, 76], [150, 76]], sage[6]).blob([[150, 55], [178, 50], [206, 53], [246, 49], [246, 76], [150, 76]], sage[5]);
  for (let i = 0; i < 26; i++) view.rect(160 + hash(i, 1, 4, 9) * 74, 53 + hash(i, 2, 4, 9) * 5, 2, 1, i % 3 ? gold[5] : white);
  for (const [x, y, s, k] of [[166, 53, 4, 1], [176, 58, 3, 0], [188, 51, 4, 0], [203, 57, 3, 0], [221, 53, 5, 1], [230, 59, 3, 0]]) { leaves(view, x, 68, 6, sage[3]); bloom(view, x, y, 68, s, k); }
  for (const [x, y] of [[178, 34], [186, 28], [195, 37], [205, 44], [184, 42], [172, 24]]) view.dot(x, y + 2, sage[2]).rect(x - 1, y, 3, 1, white).dot(x, y + 1, white);
  p.put(view, 0, 0, { only: (x, y) => x >= 160 && x < 234 && y >= 10 && y < 66 });
  p.rect(195, 8, 3, 60, wood[4]).rect(195, 8, 1, 60, wood[6]).rect(158, 37, 78, 2, wood[4]).rect(158, 37, 78, 1, wood[6]);
  part(p, (l) => l.rect(150, 70, 94, 4, wood[5]).rect(150, 73, 94, 1, wood[3]), ink);
  // Curtains, tied to the sides.
  for (const s of [-1, 1]) { const m = 197, X = (v) => m + s * v; part(p, (l) => l.blob([[X(52), 2], [X(28), 3], [X(27), 16], [X(35), 32], [X(42), 44], [X(38), 60], [X(36), 78], [X(52), 80], [X(54), 44]], (x, y) => ((x * 2 + (y >> 3)) % 9 < 3 ? sand : (x * 2 + (y >> 3)) % 9 === 3 ? sun : '#fbeed3')), ink); part(p, (l) => l.rect(X(47) - 6, 43, 12, 3, sage[4]), ink); }
  part(p, (l) => l.rect(140, 1, 114, 3, wood[3]).rect(140, 1, 114, 1, wood[5]).rect(136, 0, 5, 5, wood[4]).rect(253, 0, 5, 5, wood[4]), ink);

  // The loom: posts and feet, then threads, then the cloth that grows from below.
  p.oval(68, 106, 66, 4, wood[3]);
  part(p, (l) => { for (const x of [8, 121]) l.rect(x, 4, 8, 100, wood[4]).rect(x, 4, 2, 100, wood[6]).rect(x + 6, 4, 2, 100, wood[2]).rect(x - 5, 101, 18, 6, wood[3]).rect(x - 5, 101, 18, 1, wood[5]); }, ink);
  p.rect(18, 14, 101, 80, '#d8ccb6');
  for (let x = 18; x < 119; x += 2) p.rect(x, 14, 1, 80, cream);
  const edge = (x) => 47 + [0, 0, 4, 4, 1, -3, -3, 2, 5, 5, 1, -2, -2][Math.floor((x - 18) / 8)], cloth = p.layer();
  cloth.rect(18, 36, 101, 60, sky).oval(66, 44, 17, 17, '#fbe2ae').oval(66, 44, 13, 13, sun);
  cloth.blob([[10, 66], [34, 58], [60, 63], [88, 56], [126, 62], [126, 100], [10, 100]], sage[6]).blob([[10, 74], [44, 69], [78, 73], [126, 67], [126, 100], [10, 100]], sage[5]);
  for (const [x, y, s, k] of [[26, 62, 5, 0], [40, 71, 4, 1], [53, 66, 5, 0], [70, 72, 4, 0], [85, 64, 6, 1], [100, 72, 4, 0], [111, 62, 5, 0]]) { leaves(cloth, x, 86, 9, sage[3]); bloom(cloth, x, y, 86, s, k, sage[1]); }
  // Its border of lozenges, one of the first things that weavers learn.
  cloth.rect(18, 84, 101, 12, cream).rect(18, 84, 101, 1, gold[3]);
  for (let x = 18; x < 119; x++) { const t = Math.abs(((x - 18) % 10) - 5); cloth.dot(x, 85 + t, sun).dot(x, 95 - t, sun); if ((x - 18) % 10 === 5) cloth.rect(x - 1, 90, 3, 1, sage[3]).rect(x, 89, 1, 3, sage[3]); }
  // The threads show a little in the weave.
  p.put(cloth, 0, 0, { only: (x, y) => x > 17 && x < 119 && y > edge(x) && y < 96 });
  for (let x = 18; x < 119; x++) p.dot(x, edge(x), x % 2 ? sand : gold[3]);
  for (let y = 53; y < 84; y += 4) for (let x = 19 + (y % 3) * 2; x < 118; x += 6) p.dot(x, y, { [sky]: cream, [sage[5]]: sage[4], [sage[6]]: sage[5], [sun]: gold[5], '#fbe2ae': cream }[p.get(x, y)] ?? null);
  // Rollers at the top and foot, a rod between the threads, and bobbins that hang where they were last used.
  part(p, (l) => l.rect(4, 8, 130, 7, wood[4]).rect(4, 8, 130, 2, wood[6]).rect(4, 13, 130, 2, wood[2]).rect(1, 9, 4, 5, wood[3]).rect(133, 9, 4, 5, wood[3]), ink);
  part(p, (l) => l.rect(4, 93, 130, 7, wood[4]).rect(4, 93, 130, 2, wood[6]).rect(4, 98, 130, 2, wood[2]), ink);
  part(p, (l) => l.rect(12, 27, 114, 2, wood[5]).rect(12, 28, 114, 1, wood[3]), ink);
  for (let x = 20; x < 118; x += 6) p.rect(x, 26, 1, 4, cream);
  for (const [x, c, n] of [[30, sage, 9], [52, gold, 7], [79, gold, 10], [94, sage, 6]]) { const y = edge(x); p.line([[x, y], [x, y + n]], c[2]); part(p, (l) => l.oval(x, y + n + 3, 2, 3, c[4]).rect(x - 1, y + n + 1, 1, 4, c[6]).dot(x, y + n + 7, wood[2]), ink); }

  // The weaver, on a stool.
  p.oval(150, 108, 20, 2.4, wood[3]);
  part(p, (l) => l.line([[142, 92], [138, 108]], wood[3], 2).line([[160, 92], [164, 108]], wood[2], 2).line([[140, 101], [162, 101]], wood[3]).rect(138, 89, 26, 4, wood[4]).rect(138, 89, 26, 1, wood[6]), ink);
  part(p, (l) => l.blob([[142, 74], [160, 72], [164, 88], [158, 92], [142, 93], [134, 98], [133, 106], [125, 106], [126, 92], [132, 84]], (x, y) => (y > 88 + (x - 126) * 0.1 && x > 136 ? sage[2] : x < 131 ? sage[5] : sage[4])).rect(126, 104, 7, 4, rust[2]).rect(122, 106, 9, 2, rust[2]), ink);
  part(p, (l) => l.blob([[142, 50], [152, 47], [160, 53], [162, 76], [142, 78], [140, 64]], (x) => (x > 155 ? gold[3] : x < 145 ? gold[5] : gold[4])).rect(141, 74, 21, 3, cream), ink);
  part(p, (l) => l.line([[150, 56], [138, 66], [123, 57]], gold[4], [6, 5, 4]).line([[123, 57], [117, 53]], skin, 3), ink);
  p.line([[115, 53], [108, 50], [102, edge(102)]], gold[2]);
  part(p, (l) => l.rect(146, 43, 7, 6, skin).oval(148, 37, 7, 8, skin).rect(140, 37, 2, 2, skin), ink);
  part(p, (l) => l.blob([[143, 31], [148, 27], [156, 29], [159, 37], [156, 45], [152, 43], [151, 36], [146, 34]], hair).oval(161, 29, 4, 4, hair).rect(147, 28, 5, 1, '#94694f').dot(160, 27, '#94694f'), ink);
  p.rect(144, 37, 1, 2, ink).rect(142, 42, 3, 1, rust[3]).rect(146, 40, 2, 1, rust[5]);

  // A basket of wool, and one ball that has left it.
  p.oval(218, 110, 27, 2.6, wood[3]);
  for (const [x, y, r, c] of [[205, 85, 7, sage], [229, 85, 8, gold], [217, 81, 8, rust], [217, 89, 6, [ink, wood[3], sand, sand, cream, white, white]]]) part(p, (l) => l.oval(x, y, r, r, (u, v) => ((u - x) + (v - y) > r * 0.8 ? c[2] : (u - x) + (v - y) < -r * 0.7 ? c[5] : c[4])).line([[x - r + 2, y + 2], [x, y - 3], [x + r - 3, y - 4]], c[3]).line([[x - r + 3, y + 4], [x + 2, y], [x + r - 2, y - 1]], c[3]).line([[x - 3, y - r + 2], [x + 1, y + 3], [x, y + r - 1]], c[5]), ink);
  part(p, (l) => l.poly([[194, 90], [242, 90], [237, 110], [199, 110]], (x, y) => ((Math.floor(x / 4) + Math.floor(y / 3)) % 2 ? wood[5] : x > 226 ? wood[2] : wood[3])).rect(192, 88, 52, 3, wood[4]).rect(192, 88, 52, 1, wood[6]), ink);
  p.curve([[180, 109], [190, 112], [186, 105], [174, 106]], gold[3]);
  part(p, (l) => l.oval(178, 103, 6, 6, (x, y) => (x + y > 285 ? gold[2] : gold[4])).line([[173, 104], [178, 100], [183, 100]], gold[6]).line([[174, 107], [179, 103], [184, 103]], gold[3]), ink);
  return p;
};
