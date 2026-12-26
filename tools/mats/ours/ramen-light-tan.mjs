// Our own: a bowl of ramen as a hot spring, with bathers between the eggs.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A huge bowl of ramen used as a hot spring, with small bathers resting between the eggs and the noodles.';

const { floor, round, sin, cos, PI, hypot } = Math;
const tan = shades('#e6bd7a'), cream = '#f6edce', red = shades('#c8372d'), ink = '#33302a', wood = shades('#8a6a3a'), broth = shades('#d08a34'), noodle = shades('#f0d284'), yolk = shades('#ef9a2c'), white = '#fffaea', pork = shades('#d99a72'), leaf = shades('#6f9a3f'), nori = shades('#46593f'), skin = shades('#dfa678'), pink = '#ea7f86';

const CX = 130, CY = 56, RX = 118, RY = 34;
const inBowl = (x, y, k = 1) => ((x - CX) / (RX * k)) ** 2 + ((y - CY) / (RY * k)) ** 2 <= 1;

/** Half an egg lying in the broth. */
const egg = (p, x, y, r, turn = 0) => { p.oval(x + 1, y + r * 0.45, r * 1.16, r * 0.62, broth[2]); part(p, (l) => l.oval(x, y + 2, r, r * 0.66, tan[4], turn).oval(x, y, r, r * 0.66, white, turn).oval(x + 1, y + 1, r * 0.56, r * 0.4, yolk[3], turn).oval(x, y, r * 0.52, r * 0.36, yolk[4], turn).oval(x - r * 0.16, y - r * 0.12, r * 0.2, r * 0.1, yolk[6]), ink); };
/** A slice of fish cake with a pink swirl. */
const naruto = (p, x, y, r) => { p.oval(x + 1, y + 3, r + 1, r * 0.6, broth[2]); part(p, (l) => { for (let k = 0; k < 10; k++) l.oval(x + r * 0.86 * cos(k * PI / 5), y + r * 0.56 * sin(k * PI / 5), r * 0.24, r * 0.2, white); l.oval(x, y, r * 0.9, r * 0.58, white); }, ink); p.line(Array.from({ length: 26 }, (_, i) => { const a = i * 0.42, d = (1 - i / 27) * r * 0.62; return [x + d * cos(a), y + d * 0.62 * sin(a)]; }), pink); };
/** Somebody in up to the shoulders: a head with a folded towel on it. `look` moves the eyes. */
const bather = (p, x, y, hair, tone, { look = 0, shut = false, towel = white } = {}) => {
  p.oval(x + 4, y + 13, 9, 2, broth[6]).oval(x + 4, y + 14, 8, 2, broth[3]);
  part(p, (l) => l.blob([[x - 2, y + 13], [x - 2, y + 10], [x + 1, y + 8], [x + 8, y + 8], [x + 11, y + 10], [x + 11, y + 13]], tone[4]).rect(x + 1, y + 1, 8, 8, tone[4]).rect(x, y + 3, 10, 4, tone[4]).rect(x, y, 10, 3, hair).rect(x, y + 3, 1, 3, hair).rect(x + 9, y + 3, 1, 3, hair).rect(x + 2, y - 2, 6, 2, towel).rect(x + 2, y - 1, 6, 1, towel === white ? cream : red[3]), ink);
  if (shut) p.rect(x + 2, y + 5, 2, 1, ink).rect(x + 6, y + 5, 2, 1, ink); else p.dot(x + 3 + look, y + 4, ink).dot(x + 3 + look, y + 5, ink).dot(x + 6 + look, y + 4, ink).dot(x + 6 + look, y + 5, ink);
  p.oval(x + 4.5, y + 13.4, 9.5, 1.2, broth[6]).rect(x, y + 13, 9, 1, broth[4]);
  p.dot(x + 1, y + 6, pink).dot(x + 8, y + 6, pink).rect(x + 4 + look, y + 7, 2, 1, red[3]);
};

export default (w, h) => {
  const p = new Pic(w, h, bands([tan[5], tan[4], tan[4]], (x, y) => y / h, { soft: 0.7 }));
  // A bamboo fence behind, tied in two places.
  for (let x = 0; x < w; x += 7) { const top = 3 + (x % 3); p.rect(x, top, 7, 60, tan[4]).rect(x + 1, top, 2, 60, tan[5]).rect(x + 5, top, 1, 60, tan[3]).rect(x + 6, top, 1, 60, wood[3]).rect(x, top, 6, 1, wood[3]); for (const y of [20 + (x % 11), 42 + (x % 9)]) p.rect(x, y, 6, 1, tan[3]); }
  for (const y of [13, 34]) { p.rect(0, y, w, 4, wood[4]).rect(0, y, w, 1, tan[3]).rect(0, y + 3, w, 1, wood[2]); for (let x = 3; x < w; x += 28) p.rect(x, y - 1, 2, 6, ink).rect(x + 3, y - 1, 1, 6, ink); }
  // The ground: flat stones, and the shadow of the bowl.
  p.rect(0, 64, w, 60, tan[3]).rect(0, 63, w, 1, wood[2]);
  for (const [x, y, a] of [[6, 72, 15], [30, 86, 14], [4, 98, 17], [34, 108, 18], [252, 74, 15], [228, 88, 12], [256, 100, 16], [226, 110, 19]]) p.oval(x, y + 1, a, a * 0.36, wood[4]).oval(x, y, a, a * 0.36, tan[5]).oval(x - 2, y - 1, a * 0.6, a * 0.16, tan[6]);
  p.oval(132, 112, 104, 12, wood[3]);
  // The bowl, with a cream band and red hooks on it, and a rim that catches the light.
  const side = part(p, (l) => l.poly([[12, 56], [248, 56], [237, 82], [214, 103], [186, 118], [74, 118], [46, 103], [23, 82]], (x, y) => { const t = (x - CX) / (RX * (1 - ((y - 56) / 62) ** 2 * 0.45)); return t < -0.62 ? red[5] : t < 0.2 ? red[4] : t < 0.62 ? red[3] : red[2]; }), ink);
  const front = (x, d) => CY + d + RY * Math.sqrt(Math.max(0, 1 - ((x - CX) / RX) ** 2));
  for (let x = 14; x < 247; x++) for (let j = 0; j < 9; j++) { const far = Math.abs(x - CX) > RX * 0.93, y = round(front(x, 4 + j)), k = floor((Math.asin(Math.max(-1, Math.min(1, (x - CX) / RX))) + PI / 2) * 38), u = k % 8, on = j === 0 || j === 8 || (!far && u < 6 && ((j === 2 && u < 6) || (u === 5 && j < 7) || (j === 6 && u > 1) || (u === 2 && j > 3) || (j === 4 && u > 1 && u < 4))); if (side.has(x, y) && side.get(x, y) !== ink) p.dot(x, y, on ? (x > 205 ? red[2] : red[3]) : x > 205 ? tan[4] : cream); }
  part(p, (l) => l.oval(CX, CY, RX, RY, red[5]), ink);
  p.oval(CX, CY, RX - 3, RY - 2, red[2]).oval(CX, CY + 1, RX - 5, RY - 3, bands([broth[3], broth[4], broth[5], broth[4]], (x, y) => (y - 24) / 66, { soft: 0.6 }));
  // Light on the soup, and drops of fat.
  for (let i = 0; i < 40; i++) { const a = hash(i, 1, 9, 2) * 6.28, d = Math.sqrt(hash(i, 2, 9, 2)) * 0.88, x = CX + RX * d * cos(a), y = CY + RY * d * sin(a); p.rect(x - 3, y, 5 + (i % 4), 1, i % 3 ? broth[5] : broth[6]); }
  // Nori stands at the back like a screen.
  for (const [x, y, n] of [[116, 6, 24], [138, 9, 24]]) part(p, (l) => { l.poly([[x, y], [x + n, y - 2], [x + n + 2, y + 34], [x + 2, y + 35]], nori[2]); for (let j = 0; j < 7; j++) l.line([[x + 1, y + 4 + j * 5], [x + n, y + 2 + j * 5]], nori[j % 2 ? 1 : 3]); l.line([[x + 1, y + 1], [x + 3, y + 34]], nori[4]); }, ink);
  // Noodles, folded over in the front, and a heap at the back on the left.
  const strands = (pts, n, gap, dx = 0) => part(p, (l) => { for (let k = 0; k < n; k++) l.curve(pts.map(([x, y]) => [x + k * dx, y + k * gap]), noodle[3], 4); for (let k = 0; k < n; k++) l.curve(pts.map(([x, y]) => [x + k * dx, y + k * gap]), k % 3 === 1 ? noodle[5] : noodle[4], 2); for (let k = 0; k < n; k++) l.curve(pts.map(([x, y]) => [x + k * dx, y + k * gap + 1]), k === n - 1 ? noodle[2] : noodle[3]); }, ink);
  strands([[28, 50], [44, 42], [64, 44], [84, 36], [104, 38]], 5, 2.6);
  strands([[40, 64], [58, 56], [78, 64], [96, 58], [112, 66]], 7, 2.7, 1);
  strands([[96, 74], [116, 66], [138, 74], [156, 70]], 5, 2.7, -1);
  // Pork, as a raft.
  p.oval(197, 53, 23, 9, broth[2]);
  part(p, (l) => l.oval(196, 50, 22, 9, pork[3]).oval(196, 48, 22, 9, pork[4]).ring(196, 48, 21, 8, wood[3]).ring(196, 48, 16, 5.4, cream, 0, 2).ring(196, 48, 8, 2.4, pork[6]), ink);
  // Chopsticks from the top right lift noodles, which come down like a waterfall.
  part(p, (l) => { l.rect(212, 17, 20, 40, noodle[3]); for (let k = 0; k < 9; k++) { const x = 212 + k * 2.2; l.line([[x, 17 - k * 0.3], [x + 1.2 * sin(k), 34], [x + 1.6 * sin(k + 1), 60 - Math.abs(k - 4)]], k % 3 === 1 ? noodle[5] : noodle[4], 2).line([[x + 1, 18], [x + 1 + 1.2 * sin(k), 34], [x + 1 + 1.6 * sin(k + 1), 60 - Math.abs(k - 4)]], noodle[3]); } }, ink);
  p.oval(221, 62, 12, 2, broth[6]);
  part(p, (l) => l.line([[203, 21], [262, 6]], red[3], 3).line([[203, 20], [262, 5]], red[5]), ink);
  part(p, (l) => l.line([[204, 14], [262, -4]], red[3], 3).line([[204, 13], [262, -5]], red[5]), ink);

  egg(p, 90, 50, 17, -0.1); egg(p, 172, 70, 19, 0.12);
  naruto(p, 62, 76, 10); naruto(p, 150, 52, 9); naruto(p, 224, 72, 8);
  for (const [x, y] of [[34, 58], [118, 57], [132, 82], [142, 63], [200, 66], [206, 78], [106, 84], [78, 82], [170, 47], [28, 66], [188, 84]]) part(p, (l) => l.oval(x, y, 3, 2, leaf[4]).dot(x, y, broth[4]).dot(x - 1, y - 1, leaf[6]), leaf[1]);

  // The bathers.
  bather(p, 44, 41, ink, skin, { look: 1 });
  bather(p, 104, 36, wood[1], shades('#b9805a'), { shut: true, towel: red[4] });
  bather(p, 121, 41, ink, skin, { look: -1 });
  bather(p, 194, 62, shades('#b9b2a8')[4], skin, { shut: true });
  bather(p, 134, 72, wood[2], shades('#8d5f45'), { towel: red[4] });
  // One lies on the raft.
  part(p, (l) => l.rect(183, 42, 25, 5, skin[4]).rect(190, 41, 11, 6, white).rect(190, 45, 11, 2, cream).rect(206, 40, 3, 4, skin[4]).oval(180, 42, 4, 4, skin[4]).rect(176, 38, 3, 8, ink).line([[183, 46], [179, 48], [175, 46]], skin[4], 2), ink);
  p.rect(179, 41, 3, 2, ink).rect(178, 41, 5, 1, ink).dot(183, 44, red[3]).line([[196, 41], [196, 46]], red[4]);

  // A ladder over the rim, and the sandals left at the foot of it.
  for (let k = 0; k < 7; k++) p.line([[22 - k * 1.8, 65 + k * 8], [35 - k * 1.2, 67 + k * 8]], ink, 4).line([[22 - k * 1.8, 65 + k * 8], [35 - k * 1.2, 67 + k * 8]], tan[5], 2);
  part(p, (l) => l.line([[24, 54], [10, 116]], wood[4], 2), ink); part(p, (l) => l.line([[37, 57], [27, 118]], wood[4], 2), ink);
  for (const [x, y, c] of [[38, 107, red], [47, 110, leaf], [56, 108, nori]]) part(p, (l) => l.oval(x, y, 1.4, 2.4, tan[5]).oval(x + 4, y, 1.4, 2.4, tan[5]).rect(x - 1, y - 1, 3, 1, c[3]).rect(x + 3, y - 1, 3, 1, c[3]), ink);
  // A tub on the right.
  part(p, (l) => { l.poly([[232, 94], [256, 94], [253, 110], [235, 110]], wood[4]).oval(244, 94, 12, 4, wood[2]).ring(244, 94, 12, 4, tan[5]).oval(244, 95, 9, 2, '#a9c6c4'); for (const x of [236, 242, 248, 253]) l.line([[x, 99], [x, 109]], wood[2]); l.rect(233, 102, 22, 2, tan[4]); }, ink);
  // Steam.
  for (const [x, y] of [[58, 32], [92, 24], [174, 30], [236, 38], [30, 36]]) p.curve([[x, y], [x + 5, y - 6], [x - 1, y - 13], [x + 4, y - 20], [x + 1, y - 25]], cream, [1, 3, 2, 1]);
  return p;
};
