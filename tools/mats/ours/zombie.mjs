// Our own: a quarter past dusk, and the alarm has gone off.
import { Pic, bands, hash, noise, shades, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A green hand coming out of a grave to stop an alarm clock, and a neighbour in pyjamas who is up already.';

const ink = '#171a12', night = '#23281c', dark = '#2f3426', moss = '#48533a', mid = '#5a6549', sage = '#6c755a', mist = '#868d6c', pale = '#a9ad88', bone = '#d6d2ae', soil = ['#1f0f0c', '#3a1a14', '#55291d', '#74402c'], rust = '#9a4a33', stone = shades('#6f7563'), skin = ['#2f3b22', '#4d5c33', '#6d7f49', '#7f9058', '#8fa066', '#a6b57e', '#c3cd9f'], brass = shades('#a8843e');

const slab = (p, x, y, wide, high, lean, tone = stone) => {
  const r = wide / 2, l = part(p, (q) => q.poly([...Array.from({ length: 15 }, (_, i) => { const t = Math.PI * (1 + i / 14); return [x + lean + r * Math.cos(t), y - high + r * 0.7 + r * 0.7 * Math.sin(t)]; }), [x + r, y], [x - r, y]], tone[4]), ink);
  const was = p.layer().put(l); l.each((c, u, v) => (c === ink ? c : was.get(u - 2, v) === ink || was.get(u - 1, v) === ink || was.get(u, v - 1) === ink ? tone[5] : was.get(u + 1, v) === ink || was.get(u + 2, v) === ink || was.get(u + 3, v) === ink ? tone[2] : noise(u / 6, v / 4, x) > 0.68 ? tone[3] : v > y - 7 && noise(u / 3, 2, x) * 9 > y - v ? moss : c));
  return p.put(l);
};
const mound = (p, x, y, r) => { const l = part(p, (q) => q.blob([[x - r, y + 3], [x - r * 0.8, y - 5], [x - r * 0.3, y - 9], [x + r * 0.35, y - 8], [x + r * 0.85, y - 4], [x + r, y + 3], [x + r * 0.5, y + 7], [x - r * 0.5, y + 7]], soil[2]), soil[0]); l.each((c, u, v) => (c === soil[0] ? c : v > y + 2 ? soil[1] : noise(u / 4, v / 3, x) > 0.62 ? soil[3] : c)); return p.put(l); };

export default (w, h) => {
  const p = new Pic(w, h, bands([dark, '#3b4430', moss, mid, sage, mist, pale], (x, y) => y / 72 + 0.0012 * (90 - Math.abs(x - 140)), { soft: 0.7 }));
  // Clouds like old mould, a chapel, hills.
  for (const [x, y, n] of [[60, 12, 60], [96, 18, 74], [150, 9, 50], [178, 24, 60], [40, 28, 44]]) p.rect(x, y, n, 3, '#3b4430').rect(x + 8, y - 2, n - 24, 2, '#3b4430').rect(x + 6, y + 3, n - 20, 1, moss);
  hills(p, 62, 10, 40, mist, 4);
  part(p, (l) => l.rect(140, 48, 22, 20, sage).poly([[137, 49], [151, 38], [165, 49]], sage).rect(129, 38, 9, 30, sage).poly([[127, 39], [133, 22], [140, 39]], sage).rect(133, 16, 1, 7, sage).rect(131, 18, 5, 1, sage));
  p.rect(132, 43, 3, 5, bone).rect(145, 54, 3, 6, moss).rect(153, 54, 3, 6, moss);
  hills(p, 70, 7, 26, sage, 9); hills(p, 78, 4, 34, moss, 3);
  for (const [x, y] of [[72, 70], [82, 72], [118, 71], [160, 72], [216, 71], [228, 73]]) p.rect(x - 3, y - 7, 7, 9, mid).rect(x - 2, y - 8, 5, 1, mid).rect(x - 3, y - 7, 1, 9, mist);
  // Iron railings behind the graves, not all of them upright.
  for (let x = 4; x < w; x += 9) { const s = hash(x, 1, 2, 3) > 0.75 ? 3 : 0; p.line([[x, 86], [x + s, 66 + s]], dark).dot(x + s, 65 + s, dark).rect(x + s - 1, 67 + s, 3, 1, dark); }
  p.rect(0, 72, w, 1, dark).rect(0, 82, w, 1, dark);

  // Ground.
  for (let x = 0; x < w; x++) { const t = Math.round(85 - 3 * noise(x / 21, 5, 2)); for (let y = t; y < h; y++) p.dot(x, y, y === t ? sage : bands([mid, moss, moss, '#3b4430', dark], (a, b) => (b - 82) / 32, { soft: 0.7 })(x, y)); }
  for (let i = 0; i < 70; i++) { const x = hash(i, 1, 5, 5) * w, y = 88 + hash(i, 2, 5, 5) * 26; p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 3 ? dark : sage); }

  // Two bare trees that hold the picture in.
  const tree = (points, wide, arms) => part(p, (l) => { l.line(smooth(points), dark, wide); for (const [a, n] of arms) l.line(smooth(a), dark, [n, n * 0.6, 1]); }, ink);
  tree([[-1, 104], [4, 70], [-2, 38], [6, -4]], [15, 10, 9, 7], [[[[2, 40], [16, 26], [30, 24], [42, 14]], 5], [[[16, 26], [22, 14], [20, 4]], 3], [[[2, 22], [14, 10], [34, 2]], 4]]);
  tree([[258, 106], [254, 74], [260, 44], [252, 14], [254, -4]], [17, 11, 9, 7, 5], [[[[257, 46], [240, 34], [226, 34], [214, 24]], 5], [[[240, 34], [234, 22], [224, 14]], 3], [[[252, 18], [238, 8], [230, -2]], 4]]);
  p.line(smooth([[1, 98], [5, 70], [0, 44]]), moss).line(smooth([[251, 100], [249, 76], [254, 50]]), moss, 2).oval(255, 64, 2, 4, ink);

  // Bed one: does not wish to be disturbed.
  slab(p, 36, 90, 34, 44, -2);
  p.line([[28, 58], [40, 58]], stone[2]).line([[30, 62], [43, 62]], stone[2]).curve([[33, 46], [36, 50], [35, 54]], stone[1]);
  part(p, (l) => l.poly([[29, 69], [43, 67], [45, 80], [31, 82]], rust).ring(35, 66, 4, 3, rust).line([[33, 72], [40, 71]], bone).line([[33, 75], [42, 74]], bone).line([[34, 78], [39, 77]], bone), soil[0]);
  mound(p, 38, 98, 29);
  for (const x of [27, 45]) { part(p, (l) => l.oval(x, 97, 5, 7, bone).line([[x - 3, 92], [x - 5, 81]], bone, 3).line([[x + 3, 92], [x + 5, 81]], bone, 3).each((c, u) => (u > x + 3 ? pale : c)), soil[0]); p.line([[x - 4, 88], [x - 5, 83]], rust).line([[x + 4, 88], [x + 5, 83]], rust).rect(x - 2, 95, 1, 2, ink).rect(x + 2, 95, 1, 2, ink).rect(x, 98, 1, 1, rust); }
  // The crow, who has asked about the noise before.
  part(p, (l) => l.blob([[22, 40], [28, 34], [36, 33], [42, 37], [38, 43], [30, 45]], night).oval(41, 33, 5, 4.4, night).poly([[45, 31], [52, 34], [45, 36]], brass[4]).poly([[25, 39], [14, 44], [24, 43]], night).line([[31, 45], [31, 48]], brass[2]).line([[36, 44], [36, 48]], brass[2]), ink);
  p.rect(41, 31, 3, 2, bone).dot(43, 32, ink).line([[40, 30], [45, 31]], ink).line([[26, 38], [35, 40]], moss);

  // Bed two: the clock, and the hand that knows roughly where it is.
  slab(p, 102, 92, 40, 34, 1);
  p.line([[92, 70], [112, 70]], stone[2]).line([[94, 75], [110, 75]], stone[2]).line([[97, 80], [106, 80]], stone[2]);
  part(p, (l) => l.line([[95, 57], [93, 60]], brass[3], 2).line([[107, 57], [109, 60]], brass[3], 2).oval(95, 37, 5, 4, brass[4]).oval(107, 37, 5, 4, brass[3]).rect(100, 32, 2, 4, brass[5]).oval(101, 48, 11, 11, brass[4]).oval(101, 48, 8.4, 8.4, bone), ink);
  p.ring(101, 48, 10, 10, brass[5]).ring(101, 48, 8, 8, brass[2]); for (let i = 0; i < 12; i += 3) p.rect(101 + 6.4 * Math.sin((i * Math.PI) / 6), 48 - 6.4 * Math.cos((i * Math.PI) / 6), 1, 1, ink);
  p.line([[101, 48], [101, 43]], ink).line([[101, 48], [105, 50]], ink).dot(101, 48, rust);
  for (const [a, b, c, d] of [[86, 34, 82, 31], [87, 40, 81, 40], [88, 28, 86, 24], [101, 28, 101, 23]]) p.line([[a, b], [c, d]], bone);
  mound(p, 114, 100, 34);
  part(p, (l) => l.line(smooth([[134, 90], [138, 78], [137, 66], [130, 52]]), skin[4], [10, 9, 8, 7]).line([[134, 91], [138, 80]], bone, 12), ink);
  p.each((c, x, y) => (x > 124 && x < 146 && y > 76 && y < 104 && c === bone ? (Math.floor((y - x * 0.25) / 3) % 2 ? soil[3] : c) : c));
  part(p, (l) => { l.oval(127, 45, 7, 6, skin[4], 0.7); for (const [a, b, c, d] of [[122, 42, 115, 42], [122, 39, 114, 34], [126, 38, 121, 28], [130, 40, 130, 30], [128, 50, 119, 51]]) l.line([[a, b], [(a + c) / 2, (b + d) / 2 - 1], [c, d]], skin[4], [5, 4, 3]); }, ink);
  p.oval(127, 45, 6, 5, skin[4], 0.7).line(smooth([[132, 60], [140, 74], [141, 80]]), skin[2], 2).line([[126, 50], [131, 48]], skin[2]).line([[123, 45], [128, 42]], skin[2]).line([[130, 62], [134, 72]], skin[6]);
  for (const [x, y] of [[115, 41], [114, 33], [121, 27], [130, 29], [119, 50]]) p.rect(x, y, 1, 2, bone);
  for (const [x, y] of [[126, 96], [131, 99], [145, 95], [138, 99], [142, 90]]) part(p, (l) => l.oval(x, y, 2.4, 1.6, soil[3]), soil[0]);

  // Bed three: up, in a manner of speaking.
  slab(p, 184, 88, 38, 46, 3);
  p.line([[176, 82], [192, 82]], stone[2]);
  const sleeve = (pts) => { const l = part(p, (q) => q.line(smooth(pts), bone, [11, 9, 8]), ink); l.each((c, x, y) => (c === ink ? c : Math.floor((y + (x < 200 ? x : -x) * 0.5 + 400) / 3) % 2 ? soil[3] : c)); p.put(l); };
  part(p, (l) => l.line([[171, 38], [170, 28]], skin[4], 6).line([[231, 40], [233, 30]], skin[4], 6).oval(170, 25, 4, 4, skin[4]).oval(233, 27, 4, 4, skin[4]).line([[167, 24], [165, 19]], skin[4], 2).line([[170, 23], [170, 17]], skin[4], 2).line([[173, 24], [175, 19]], skin[4], 2).line([[230, 26], [228, 21]], skin[4], 2).line([[233, 25], [233, 19]], skin[4], 2).line([[236, 26], [238, 21]], skin[4], 2), ink);
  sleeve([[190, 72], [174, 58], [171, 38]]); sleeve([[212, 72], [228, 58], [231, 40]]);
  const torso = part(p, (l) => l.blob([[188, 98], [187, 74], [193, 67], [209, 67], [215, 74], [214, 98]], bone), ink);
  torso.each((c, x, y) => (c === ink ? c : Math.floor((x + 2) / 3) % 2 ? soil[3] : x > 209 ? pale : c)); p.put(torso); for (const y of [76, 83, 90]) p.rect(200, y, 2, 2, ink);
  part(p, (l) => l.blob([[188, 50], [191, 42], [201, 39], [211, 42], [214, 51], [212, 62], [206, 69], [196, 69], [190, 62]], skin[4]).oval(187, 55, 2, 3, skin[3]).oval(215, 55, 2, 3, skin[2]).each((c, x, y) => (c === skin[4] && (x > 209 || y > 66) ? skin[2] : c === skin[4] && x < 193 ? skin[5] : c)), ink);
  p.line([[193, 52], [195, 51], [198, 52]], ink).oval(207, 52, 2.6, 2.6, bone).dot(207, 52, ink).line([[193, 47], [198, 46]], ink).line([[205, 46], [211, 48]], ink);
  part(p, (l) => l.oval(201, 61, 4, 5, soil[1]).rect(198, 57, 2, 2, bone).rect(203, 57, 1, 2, bone).oval(201, 64, 2, 1, rust), ink); p.line([[210, 57], [214, 60]], soil[1]).line([[211, 60], [213, 57]], soil[1]);
  part(p, (l) => l.poly([[187, 46], [190, 36], [199, 29], [212, 27], [222, 33], [226, 43], [220, 38], [212, 38], [215, 46]], rust).each((c, x, y) => (Math.floor((x * 0.75 - y * 0.5 + 300) / 5) % 2 ? bone : x + y * 0.8 > 245 ? soil[3] : c)).rect(187, 44, 29, 2, soil[3]).oval(227, 45, 3, 3, brass[4]), ink);
  mound(p, 201, 100, 32);
  // His tea, on somebody else's stone.
  slab(p, 160, 100, 18, 17, -1); part(p, (l) => l.rect(155, 76, 9, 7, rust).rect(155, 76, 2, 7, '#bf6a4c').ring(165, 79, 2, 2, rust), ink); p.curve([[157, 73], [159, 70], [157, 66]], bone).curve([[161, 73], [163, 69], [161, 65]], bone);
  // Mist along the ground.
  for (const [x, y, n] of [[-4, 108, 40], [58, 111, 46], [138, 109, 36], [196, 112, 50], [236, 107, 30]]) p.rect(x, y, n, 1, sage).rect(x + 6, y + 1, n - 14, 1, mist).rect(x + 12, y + 2, n - 20, 1, sage);
  return p;
};
