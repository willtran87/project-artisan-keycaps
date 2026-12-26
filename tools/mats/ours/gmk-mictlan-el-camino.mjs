// Our own: the ferry to Mictlan is a good dog, and he knows the way.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A golden hairless dog swims a small skeleton over a night river towards a stepped temple full of candles.';

const night = '#18131b', ink = '#0f0b12', bone = '#f1ece2', ash = shades('#b8bbc3'), plum = shades('#65459b'), gold = shades('#cca44a'), blue = shades('#0294b9'), flame = '#ffd977', orange = '#e8812f', rose = shades('#c2487a');

export default (w, h) => {
  const p = new Pic(w, h, bands([night, '#20172a', '#2b1e3d', '#3a2857', '#4d3678'], (x, y) => y / 70 - Math.abs(x - 178) * 0.0016, { soft: 0.5 }));
  stars(p, 90, [ash[4], bone, plum[5]], 6, (x, y) => y < 52);
  // The hills of obsidian, split into blades, with the wind that blows between them.
  const blades = (pts, c) => pts.forEach(([x, y, r]) => p.poly([[x, y], [x + r, 74], [x - r, 74]], (a) => (a < x + 1 ? c[1] : c[0])).line([[x, y], [x - r * 0.35, 74]], c[2]));
  blades([[8, 24, 20], [36, 34, 17], [64, 22, 21], [92, 38, 16], [118, 46, 14], [252, 30, 18], [232, 48, 12]], ['#2b1e3d', '#3a2857', '#4d3678']);
  blades([[-4, 40, 18], [22, 46, 14], [50, 42, 17], [78, 50, 13], [104, 54, 13], [262, 48, 16]], ['#20172a', '#2b1e3d', plum[4]]);
  for (const [x, y, n] of [[14, 14, 26], [70, 12, 30], [104, 26, 22]]) p.curve([[x, y], [x + n * 0.6, y - 2], [x + n, y], [x + n + 3, y - 4], [x + n, y - 7], [x + n - 3, y - 5]], ash[2]).curve([[x + 6, y + 3], [x + n * 0.6, y + 2], [x + n - 6, y + 3]], ash[2]);

  // The temple on the far side: five steps, a stair between two rails, and two houses on top.
  const mid = 178;
  part(p, (l) => { for (let i = 0; i < 5; i++) { const half = 46 - i * 7, y = 66 - i * 8; l.rect(mid - half, y, half * 2, 8, (a) => (a < mid - half + 3 ? plum[5] : a > mid + half - 6 ? plum[2] : plum[3])).rect(mid - half, y, half * 2, 1, plum[6]); for (let x = mid - half + 5; x < mid + half - 5; x += 7) l.rect(x, y + 3, 3, 3, plum[1]).rect(x, y + 3, 3, 1, plum[2]); } }, ink);
  part(p, (l) => { for (const s of [-1, 1]) { const x = mid + s * 10; l.rect(x - 8, 20, 16, 14, plum[4]).rect(x - 8, 20, 2, 14, plum[6]).rect(x - 3, 25, 6, 9, flame).rect(x - 3, 25, 1, 9, orange).poly([[x - 9, 20], [x - 6, 9], [x + 6, 9], [x + 9, 20]], s < 0 ? blue[3] : rose[3]).rect(x - 9, 18, 18, 2, bone); for (let i = -5; i <= 5; i += 5) l.rect(x + i - 1, 6, 2, 3, bone).rect(x + i - 1, 12, 2, 3, gold[5]); } }, ink);
  part(p, (l) => l.rect(mid - 13, 34, 4, 40, gold[4]).rect(mid + 9, 34, 4, 40, gold[3]).rect(mid - 9, 34, 18, 40, ash[2]), ink);
  for (let y = 35; y < 74; y += 2) p.rect(mid - 9, y, 18, 1, ash[4]);
  // Marigolds down the middle of the stair, and a candle at every corner.
  for (let y = 36; y < 75; y += 1) { const k = 1.5 + (y - 34) * 0.07; for (let x = Math.round(mid - k); x <= mid + k; x++) p.dot(x, y, hash(x, y, 2, 2) < 0.45 ? orange : hash(x, y, 2, 2) < 0.8 ? '#f5a83a' : flame); }
  const candle = (x, y) => p.rect(x, y - 3, 2, 3, bone).rect(x, y - 6, 2, 2, flame).dot(x, y - 7, orange);
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) for (const k of [0, 10, 20]) { const x = mid + s * (44 - i * 7 - k); if (Math.abs(x - mid) > 15 && (k < 20 || i < 2)) candle(x - 1, 66 - i * 8); }

  // The far bank, and the river: blue bands with curled crests, as in the old painted books.
  p.rect(0, 73, w, 3, night).rect(0, 73, w, 1, plum[2]); for (let x = 128; x < 230; x += 4) p.rect(x + (x % 3), 73, 2, 1, x % 8 ? orange : flame);
  p.rect(0, 76, w, h, bands([blue[1], blue[2], blue[2], blue[1], blue[0]], (x, y) => (y - 76) / 38, { soft: 0.6 }));
  for (let y = 78; y < 100; y += 3) { const k = 5 + (y - 78) * 0.6; for (let x = mid - 26; x < mid + 26; x += 13) p.rect(x + (y % 2) * 5 - k / 2, y, k, 1, y % 2 ? gold[4] : orange); }
  const crest = (x, y, f = 1, c = blue[5]) => p.curve([[x - 14 * f, y + 3], [x - 7 * f, y + 1], [x - 2 * f, y - 3], [x + 3 * f, y - 4], [x + 5 * f, y - 1], [x + 2 * f, y + 1], [x + 1 * f, y - 1]], c).curve([[x - 12 * f, y + 5], [x - 3 * f, y + 3], [x + 6 * f, y + 4], [x + 13 * f, y + 2]], blue[4]);
  for (const [x, y] of [[20, 82], [160, 88], [204, 84], [246, 86], [30, 97], [228, 99], [8, 108], [58, 110], [176, 104], [205, 110], [150, 111]]) crest(x, y);

  // The dog. Ears up, eyes on the other side.
  const deep = 92, wet = (draw) => { const l = p.layer(); draw(l); l.outline(ink); p.put(l, 0, 0, { only: (x, y) => y < deep + 2 * Math.sin(x / 4) }); return l; };
  wet((l) => l.line(smooth([[56, 90], [46, 82], [44, 70], [50, 62]]), gold[3], [6, 4, 3, 2]));
  const back = wet((l) => l.blob([[50, 98], [52, 85], [62, 78], [82, 80], [98, 76], [112, 64], [126, 70], [128, 98]], gold[4]));
  back.each((c, x, y) => (c === ink ? c : x < 62 && y > 82 ? gold[3] : y > 87 ? gold[3] : null)); for (let y = 60; y < 96; y++) for (let x = 48; x < 130; x++) { const c = back.get(x, y); if (c && c !== ink && y < deep + 2 * Math.sin(x / 4)) p.dot(x, y, y > 86 || (x > 118 && y > 74) ? gold[3] : y < 80 && back.get(x, y - 2) === ink ? gold[5] : c); }
  part(p, (l) => l.poly([[124, 56], [130, 34], [137, 54]], gold[2]).poly([[127, 54], [130, 39], [134, 52]], rose[2]), ink);
  const head = part(p, (l) => l.blob([[106, 62], [112, 52], [122, 48], [134, 51], [140, 58], [152, 62], [160, 66], [160, 71], [152, 75], [138, 76], [126, 80], [112, 76]], gold[4]), ink);
  head.each((c, x, y) => (c === ink ? c : y > 72 || (x > 140 && y > 69) ? gold[3] : y < 53 && x > 112 ? gold[5] : c)); p.put(head);
  part(p, (l) => l.poly([[107, 62], [104, 32], [112, 36], [120, 54], [116, 60]], gold[4]).poly([[109, 56], [107, 38], [111, 41], [116, 54]], rose[3]), ink);
  p.rect(157, 64, 4, 3, ink).curve([[159, 70], [152, 71], [144, 69]], ink).rect(135, 58, 4, 4, ink).rect(135, 58, 2, 2, bone).rect(133, 55, 6, 1, gold[2]).line([[122, 52], [128, 51]], gold[2]).line([[122, 55], [128, 54]], gold[2]).curve([[126, 72], [132, 73], [137, 70]], gold[2]);
  p.dots([[146, 66], [149, 67], [147, 68]], gold[2]);
  // His collar has a marigold on it.
  part(p, (l) => l.line(smooth([[106, 72], [112, 79], [124, 82]]), blue[4], 3.4), ink); part(p, (l) => l.oval(121, 84, 4, 4, orange).oval(120, 83, 2, 2, flame), ink);

  // The traveller, who has brought a light, a blanket and lunch.
  part(p, (l) => l.line([[96, 74], [104, 82], [106, 89]], bone, 3), ink);
  part(p, (l) => l.line([[107, 22], [101, 76]], gold[2], 2), ink);
  const cloak = part(p, (l) => l.blob([[72, 80], [73, 62], [79, 52], [90, 52], [97, 62], [99, 78], [88, 83]], rose[4]), ink);
  cloak.each((c, x, y) => (c === ink ? c : y > 74 ? (y > 78 ? rose[2] : (x >> 1) % 2 ? flame : blue[4]) : x > 91 ? rose[2] : x < 77 ? rose[5] : c)); p.put(cloak);
  part(p, (l) => l.line([[88, 60], [96, 66], [103, 61]], bone, 3).rect(101, 59, 4, 4, bone), ink);
  part(p, (l) => l.oval(68, 66, 7, 8, blue[3]).rect(66, 57, 5, 3, blue[5]), ink); p.line([[62, 62], [74, 70]], flame).line([[74, 62], [62, 70]], flame);
  part(p, (l) => l.oval(88, 40, 11, 10, bone).rect(84, 47, 11, 6, bone), ink);
  p.oval(86, 41, 3, 3, ink).oval(94, 41, 2, 3, ink).rect(90, 45, 2, 2, ink).rect(86, 49, 8, 1, ink); for (const x of [87, 89, 91, 93]) p.rect(x, 48, 1, 3, ink); p.dot(86, 41, blue[5]).dot(94, 41, blue[5]).curve([[79, 38], [80, 45], [84, 50]], ash[4]).oval(82, 46, 1, 1, rose[5]);
  for (const [x, y, r] of [[78, 34, 3], [84, 31, 4], [92, 31, 4], [98, 35, 3]]) part(p, (l) => l.oval(x, y, r, r, orange).oval(x - 0.5, y - 0.5, r - 2, r - 2, flame), ink);
  part(p, (l) => l.rect(103, 9, 9, 13, gold[2]).rect(105, 11, 5, 9, flame).rect(104, 7, 7, 2, gold[4]).rect(106, 5, 3, 2, gold[4]), ink); p.rect(107, 13, 2, 5, bone);

  // What the swimming stirs up.
  for (let x = 40; x < 134; x++) { const y = Math.round(deep + 2 * Math.sin(x / 4)); p.dot(x, y, bone).dot(x, y + 1, blue[5]).dot(x, y + 2, x % 3 ? blue[4] : null); }
  p.curve([[128, 96], [142, 99], [156, 96]], blue[5]).curve([[34, 96], [60, 101], [100, 101], [132, 103]], blue[4]);

  // A fish keeps them company, in the state one would expect.
  part(p, (l) => l.line([[86, 107], [104, 107]], bone).poly([[104, 103], [112, 106], [112, 108], [104, 111]], bone).poly([[86, 107], [80, 103], [82, 107], [80, 111]], bone).line([[90, 104], [89, 110]], bone).line([[94, 103], [93, 111]], bone).line([[98, 103], [97, 111]], bone), ink); p.rect(107, 105, 1, 2, ink);

  // The owl on her stone, who writes down who comes by.
  part(p, (l) => l.poly([[222, 116], [224, 90], [228, 84], [252, 84], [256, 90], [262, 116]], ash[2]).poly([[224, 90], [228, 84], [252, 84], [256, 90]], ash[4]), ink);
  p.line([[229, 108], [229, 97], [241, 97], [241, 105], [234, 105], [234, 101], [237, 101]], ink).line([[247, 108], [247, 97], [258, 97]], ink).line([[247, 108], [258, 108]], ink);
  const owl = part(p, (l) => l.blob([[230, 84], [227, 68], [230, 54], [240, 48], [250, 54], [253, 68], [250, 84]], plum[4]).poly([[230, 56], [228, 44], [238, 50]], plum[4]).poly([[242, 50], [252, 44], [250, 56]], plum[4]), ink);
  owl.each((c, x, y) => (c === ink ? c : x < 232 || x > 248 ? plum[2] : y > 66 ? ((x + (y >> 2) * 2) % 4 === 0 && y % 4 < 2 ? ash[4] : plum[5]) : c)); p.put(owl);
  for (const x of [235, 245]) p.oval(x, 58, 4, 4, ink).oval(x, 58, 3, 3, gold[5]).oval(x, 58, 1, 1, ink); p.poly([[238, 61], [242, 61], [240, 66]], orange); for (const x of [235, 243]) p.rect(x, 83, 4, 2, orange).rect(x + 1, 85, 1, 1, ink).rect(x + 3, 85, 1, 1, ink);

  // Petals on the water, all going the same way.
  for (let i = 0; i < 34; i++) { const x = Math.floor(hash(i, 1, 3, 9) * w), y = 80 + Math.floor(hash(i, 2, 3, 9) * 33); if (y < 95 && x > 38 && x < 136 || x > 218 && y > 82 || (y > 100 && x > 76 && x < 116)) continue; p.dots([[x, y], [x + 1, y], [x + 1, y - 1]], i % 2 ? orange : '#f5a83a'); }
  return p;
};
