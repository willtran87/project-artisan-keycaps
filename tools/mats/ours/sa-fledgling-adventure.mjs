// Our own: one of three has dyed its hair and packed its bag.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A young grey bird with red hair and a bundle at the end of a branch, and its family in the nest behind it.';

const stone = shades('#bdb4a4'), sky = shades('#c6d4d7'), sage = shades('#77a69a'), red = shades('#b4574b'), slate = shades('#585a69'), ink = '#262836', cream = '#f5efe2', pale = '#f7ecd0', bark = shades('#7d6a5c'), beak = shades('#dba35a');

export default (w, h) => {
  const p = new Pic(w, h, bands([sky[3], sky[4], sky[5], '#e2e6dd', '#efead8', pale], (x, y) => y / 66, { soft: 0.5 }));
  // A pale sun with a wide ring of light, and flat clouds.
  p.oval(58, 44, 25, 25, '#f3ecd6').oval(58, 44, 17, 17, '#fdf8e8');
  for (const [x, y, n] of [[-6, 14, 46], [4, 17, 58], [18, 20, 34], [96, 9, 50], [110, 12, 54], [84, 38, 40], [90, 41, 48], [10, 50, 28], [140, 28, 36], [148, 31, 40]]) p.rect(x, y, n, 2, cream).rect(x + 5, y - 1, n - 16, 1, cream).rect(x + 3, y + 2, n - 12, 1, sky[4]);
  // Others who left in good time, in a long bent line.
  for (let i = -4; i <= 3; i++) { const x = 156 + i * 6, y = 4 + Math.abs(i) * 2.4; p.dots([[x - 2, y - 1], [x - 1, y], [x, y], [x + 1, y - 1], [x + 2, y - 1]], slate[3]); }

  // Ridge after ridge, down to a strip of sea.
  hills(p, 62, 9, 34, '#b9cbcb', 4);
  p.rect(0, 66, w, 5, '#dfe5dd').rect(0, 66, w, 1, cream);
  hills(p, 73, 6, 40, '#a3c0b9', 7); hills(p, 80, 7, 36, (x, y, t) => (y < t + 1 ? '#a9c9bd' : sage[4]), 12); hills(p, 89, 8, 44, (x, y, t) => (y < t + 1 ? sage[4] : sage[3]), 3);
  const near = p.layer(); hills(near, 100, 8, 52, (x, y, t) => (y < t + 1 ? sage[3] : sage[2]), 8); p.put(near);
  // Fields and hedges on them, and the road that goes on and on.
  for (let i = 0; i < 40; i++) { const x = Math.floor(hash(i, 1, 2, 3) * w), y = 82 + Math.floor(hash(i, 2, 2, 3) * 30), c = p.get(x, y); if (c === sage[3] || c === sage[2]) p.oval(x, y, 2 + (y > 95 ? 1 : 0), 1 + (y > 95 ? 1 : 0), c === sage[3] ? sage[2] : sage[1]).rect(x - 1, y - 1, 2, 1, sage[4]); }
  p.line(smooth([[122, 118], [92, 111], [70, 107], [84, 101], [110, 97], [100, 92], [72, 89], [64, 85], [80, 81], [92, 78], [84, 75], [70, 73], [64, 71]]), stone[3], [13, 9, 7, 5, 4, 3, 2, 1.4]);
  p.line(smooth([[121, 117], [92, 110], [70, 106], [84, 100], [110, 96], [100, 91], [72, 88], [64, 84], [80, 81], [92, 78], [84, 75], [70, 73], [64, 71]]), stone[5], [10, 7, 5, 3.4, 3, 2, 1.4, 1]);
  // A finger post where it forks, and two walkers who set off this morning.
  part(p, (l) => l.rect(50, 91, 3, 23, bark[3]).poly([[52, 93], [66, 93], [69, 96], [66, 99], [52, 99]], stone[5]).poly([[51, 101], [38, 101], [35, 104], [38, 107], [51, 107]], stone[4]), ink); p.line([[55, 95], [64, 95]], slate[3]).line([[55, 97], [61, 97]], slate[3]).line([[39, 103], [48, 103]], slate[3]).line([[41, 105], [48, 105]], slate[3]);
  for (const [x, y, c] of [[84, 111, red], [91, 113, slate]]) p.oval(x + 1, y, 3, 0.7, stone[3]).rect(x - 1, y - 7, 4, 5, ink).rect(x, y - 6, 2, 4, c[4]).rect(x, y - 9, 2, 2, stone[4]).rect(x - 1, y - 10, 4, 1, ink).dot(x, y - 1, ink).dot(x + 2, y - 1, ink);

  // The branch, from the trunk at the right.
  part(p, (l) => l.line(smooth([[256, 120], [252, 84], [257, 50], [254, 20], [260, -4]]), bark[3], [42, 36, 30, 32, 34]).line(smooth([[250, 84], [214, 84], [180, 79], [148, 77], [118, 71], [97, 73]]), bark[3], [15, 11, 9, 7, 5, 3]).line(smooth([[176, 78], [160, 88], [146, 92]]), bark[3], [5, 3, 2]).line(smooth([[246, 26], [220, 14], [196, 13]]), bark[3], [10, 6, 3]).line(smooth([[140, 75], [130, 66], [126, 60]]), bark[3], [3, 1.5]), ink);
  p.line(smooth([[240, 78], [212, 79], [180, 75], [148, 74], [118, 69], [100, 71]]), bark[5], [2, 2, 1]);
  for (const pts of [[[240, 112], [238, 88], [243, 56]], [[250, 100], [247, 74], [251, 50], [246, 24]], [[256, 112], [254, 84], [258, 58]], [[241, 40], [240, 22], [245, 4]], [[222, 87], [196, 84], [178, 82]]]) p.curve(pts, bark[1]);
  p.oval(248, 66, 4, 6, ink).ring(248, 66, 5, 7, bark[5]);
  const leaf = (x, y, a, c = sage) => { part(p, (l) => l.oval(x, y, 5, 2.2, c[3], a), ink); p.line([[x - 3 * Math.cos(a), y - 3 * Math.sin(a)], [x + 3 * Math.cos(a), y + 3 * Math.sin(a)]], c[5]); };
  for (const [x, y, a] of [[126, 55, -1.2], [120, 60, 0.3], [133, 62, -0.5], [142, 95, 2.6], [150, 96, 1.2], [156, 90, 0.5], [138, 89, 0.1], [192, 9, 0.4], [188, 16, -0.4], [202, 19, 1.1], [208, 8, -0.9], [220, 21, 0.9], [228, 9, -0.6], [214, 24, 1.8], [91, 71, -0.4], [94, 79, 1.1], [168, 91, 1.4], [236, 29, 0.7]]) leaf(x, y, a);

  // The nest, and the three who stay for the time being.
  const chick = (x, y, k, open, hair) => {
    const l = part(p, (q) => q.oval(x, y + 9 * k, 9 * k, 9 * k, slate[4]).oval(x, y, 7.5 * k, 7 * k, slate[4]), ink);
    l.each((c, u, v) => (c === ink ? c : Math.hypot(u - x + 1, (v - y - 11 * k) * 0.9) < 6 * k ? cream : u > x + 5 * k ? slate[2] : v < y - 3 * k && u < x + 2 ? slate[5] : c)); p.put(l);
    if (hair) hair();
  };
  chick(222, 53, 1); chick(200, 55, 0.95);
  p.oval(217, 52, 1.4, 1.8, ink).dot(217, 51, cream).oval(195, 54, 1.4, 1.8, ink).dot(195, 53, cream);
  part(p, (l) => l.poly([[214, 53], [206, 55], [214, 58]], beak[4]), ink); part(p, (l) => l.poly([[193, 56], [184, 52], [187, 57], [184, 62], [193, 60]], beak[4]).poly([[192, 57], [188, 57], [192, 59]], red[2]), ink);
  p.dots([[222, 45], [223, 44], [224, 45], [200, 48], [201, 47], [199, 47]], slate[2]);
  const nest = part(p, (l) => l.blob([[180, 65], [190, 68], [212, 69], [232, 65], [236, 70], [228, 80], [212, 84], [194, 82], [183, 75]], stone[3]), ink);
  for (let i = 0; i < 64; i++) { const x = 180 + hash(i, 1, 6, 6) * 52, y = 66 + hash(i, 2, 6, 6) * 16, a = (hash(i, 3, 6, 6) - 0.5) * 1.1, c = [stone[5], bark[2], stone[2], bark[4]][i % 4], n = 5 + hash(i, 4, 6, 6) * 5; for (let t = 0; t < n; t += 0.5) { const u = Math.round(x + t * Math.cos(a)), v = Math.round(y + t * Math.sin(a)); if (nest.get(u, v) && nest.get(u, v) !== ink) p.dot(u, v, c); } }
  for (const [a, b] of [[[181, 68], [174, 63]], [[233, 67], [240, 62]], [[186, 78], [178, 80]], [[226, 81], [234, 84]]]) p.line([a, b], ink);

  // The one who is going: wings half out, hair just done, everything it owns on a stick.
  part(p, (l) => l.line([[112, 58], [150, 34]], bark[4], 2), ink);
  part(p, (l) => l.blob([[142, 34], [150, 28], [160, 31], [164, 40], [158, 47], [147, 46], [141, 41]], red[4]).poly([[148, 30], [145, 22], [152, 27], [157, 21], [157, 31]], red[3]), ink); p.dots([[148, 37], [149, 37], [154, 34], [155, 34], [152, 42], [153, 42], [159, 40], [160, 40], [146, 41]], cream).curve([[158, 33], [161, 40], [156, 45]], red[2]);
  p.line([[108, 64], [107, 71]], beak[3], 2).line([[116, 64], [117, 71]], beak[3], 2).line([[103, 71], [110, 72]], beak[3]).line([[113, 71], [121, 72]], beak[3]);
  part(p, (l) => l.blob([[122, 50], [134, 48], [139, 53], [132, 56], [137, 60], [126, 61], [120, 58]], slate[2]).poly([[122, 58], [134, 65], [132, 70], [118, 63]], slate[3]), ink);
  const hero = part(p, (l) => l.oval(111, 53, 13, 12, slate[4]).oval(107, 35, 11, 10, slate[4]), ink);
  hero.each((c, x, y) => (c === ink ? c : Math.hypot(x - 106, (y - 56) * 0.95) < 8.5 ? cream : x > 118 || (x > 114 && y > 40) ? slate[2] : y < 31 && x < 112 ? slate[5] : c)); p.put(hero);
  for (const [x, y] of [[102, 54], [107, 57], [104, 61], [110, 53], [100, 58]]) p.line([[x, y], [x + 1, y + 1]], stone[4]).dot(x + 2, y, stone[4]);
  part(p, (l) => l.line([[96, 66], [126, 48]], bark[4], 2), ink);
  part(p, (l) => l.blob([[99, 50], [90, 52], [82, 60], [80, 66], [86, 64], [87, 68], [92, 65], [100, 60]], slate[3]), ink); p.curve([[96, 53], [89, 57], [85, 62]], slate[5]);
  part(p, (l) => l.blob([[99, 27], [97, 18], [103, 22], [104, 12], [110, 19], [116, 12], [116, 21], [124, 19], [119, 28], [109, 26]], red[4]), ink); p.line([[101, 24], [106, 24]], red[5]).line([[105, 17], [108, 21]], red[5]).line([[114, 17], [112, 23]], red[2]).line([[119, 22], [115, 25]], red[2]);
  part(p, (l) => l.poly([[98, 36], [87, 39], [98, 43]], beak[4]), ink); p.line([[90, 39], [97, 39]], beak[2]).oval(102, 34, 2, 2.4, ink).rect(101, 32, 2, 2, cream).line([[99, 29], [103, 28]], ink).oval(105, 40, 2, 1, red[5]);
  return p;
};
