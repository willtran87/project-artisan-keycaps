// Our own: an octopus at the decks, who has never needed a second pair of hands.
import { Pic, bands, hash, mix, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A pink octopus in headphones playing two decks, a mixer and a synth at once under crossing lasers.';

const ink = '#150e26', night = '#221a38', violet = '#31264a', dusk = '#3e365e', slate = '#4c4972', steel = '#6d6b9c', haze = '#a3a0cc', plum = '#70193a', wine = '#9c2049', pink = '#cb2b58', hot = '#ee5580', blush = '#ffa3b4', pale = '#fde3e6', cyan = '#59cdd6', gold = '#ffcf7a';
const { PI, abs, cos, floor, hypot, round, sin } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands([ink, night, violet, violet, dusk], (x, y) => y / 92, { soft: 0.6 }));
  // Lasers: two lamps, each with a fan of beams, a soft edge on every one.
  const beam = (x0, y0, a, c, wide) => { const x1 = x0 + 300 * cos(a), y1 = y0 + 300 * sin(a), k = [-sin(a) * wide, cos(a) * wide]; p.poly([[x0, y0], [x1 + k[0], y1 + k[1]], [x1 - k[0], y1 - k[1]]], (x, y) => mix(p.get(x, y), c, 0.2)); p.line([[x0, y0], [x1, y1]], c); };
  for (let i = 0; i < 7; i++) beam(252, 7, PI - 0.06 - i * 0.17, i % 2 ? cyan : hot, 9);
  for (let i = 0; i < 6; i++) beam(6, 7, 0.1 + i * 0.2, i % 2 ? hot : cyan, 9);
  // The rig along the top, and a ball of mirrors.
  p.rect(0, 0, w, 2, slate).rect(0, 6, w, 1, slate); for (let x = 0; x < w; x += 8) p.line([[x, 6], [x + 4, 1], [x + 8, 6]], slate);
  for (const [x, c] of [[6, cyan], [252, hot]]) part(p, (l) => l.rect(x - 5, 3, 10, 8, steel).rect(x - 2, 8, 4, 4, c).rect(x - 5, 3, 10, 1, haze), ink);
  p.rect(150, 6, 1, 8, haze); part(p, (l) => l.oval(150, 23, 10, 10, (x, y) => { const row = floor((y - 13) / 3), k = floor((x - 140 + row) / 3); return (y - 13) % 3 === 2 || (x - 140 + row) % 3 === 2 ? slate : [haze, steel, pale, steel, blush, haze, cyan][(k * 3 + row * 2 + 14) % 7]; }), ink);

  // Speakers: a tall stack on the right, one on the left.
  const cone = (l, x, y, r) => l.oval(x, y, r, r, steel).oval(x, y, r - 1, r - 1, ink).oval(x, y, r - 2.4, r - 2.4, night).ring(x, y, r - 4, r - 4, violet).oval(x, y, r * 0.35, r * 0.35, slate).oval(x - 1, y - 1, r * 0.15, r * 0.15, haze);
  for (const [x, y, n, k] of [[216, 22, 40, 38], [212, 62, 48, 56], [-10, 30, 36, 50]]) part(p, (l) => { l.rect(x, y, n, k, violet).rect(x, y, n, 1, steel).rect(x, y, 1, k, slate).rect(x + n - 3, y, 3, k, night); cone(l, x + n / 2, y + k * (k > 45 ? 0.62 : 0.5), n * 0.36); if (k > 45) l.oval(x + n / 2, y + 7, 4, 4, ink).oval(x + n / 2, y + 7, 2, 2, steel); }, ink);

  // An arm: thick at the body and thin at the tip, with suckers along one side.
  const arm = (points, wide, side = 1, tone = pink) => {
    const line = smooth(points, false, 10); part(p, (l) => l.line(line, tone, [wide, wide * 0.72, wide * 0.5, 2.4]).rim(() => (tone === pink ? hot : pink), () => (tone === pink ? wine : plum)), ink);
    for (let i = 5; i < line.length - 3; i += 5) { const [x, y] = line[i], [a, b] = line[i + 1], d = hypot(a - x, b - y) || 1, r = wide * (0.5 - 0.36 * (i / line.length)) - 1.2; if (r > 0.6) p.rect(round(x - ((b - y) / d) * r * side - 0.5), round(y + ((a - x) / d) * r * side - 0.5), r > 2 ? 2 : 1, r > 2 ? 2 : 1, blush); }
  };
  // Those behind the desk: one with a record, one with a drink, one waving.
  arm([[62, 58], [44, 48], [36, 32], [42, 18]], 10, 1, wine);
  arm([[98, 58], [122, 52], [128, 36], [122, 26]], 10, -1, wine);
  part(p, (l) => l.oval(42, 15, 10, 9, night).ring(42, 15, 7, 6, slate).ring(42, 15, 5, 4, violet).oval(42, 15, 2.6, 2.4, gold), ink);
  part(p, (l) => l.poly([[115, 14], [129, 14], [125, 26], [119, 26]], cyan).poly([[116, 14], [128, 14], [127, 17], [117, 17]], pale).line([[124, 18], [128, 9]], hot), ink);

  // The octopus: a big soft head, headphones, eyes nearly shut.
  const head = part(p, (l) => l.blob([[60, 70], [54, 56], [50, 40], [56, 22], [70, 13], [86, 13], [100, 21], [107, 38], [103, 56], [98, 70]], pink), ink);
  p.each((c, x, y) => { if (!head.has(x, y) || c === ink) return c; const d = hypot((x - 72) / 1.05, y - 32); return d < 13 ? hot : x > 96 - abs(y - 40) * 0.12 || y > 62 ? wine : c; });
  for (const [x, y, r] of [[92, 24, 2.4], [97, 32, 1.6], [86, 19, 1.4], [62, 27, 1.5], [68, 20, 2]]) p.oval(x, y, r, r, blush);
  for (const x of [66, 90]) { part(p, (l) => l.oval(x, 45, 6.5, 5.5, pale), ink); p.rect(x - 7, 38, 14, 6, pink).line([[x - 7, 44], [x + 6, 44]], ink).rect(x - 3, 46, 7, 2, ink).rect(x - 5, 41, 10, 1, wine); }
  p.curve([[73, 56], [78, 59], [84, 56]], ink).oval(59, 53, 2.6, 1.6, blush).oval(97, 53, 2.6, 1.6, blush);
  part(p, (l) => l.curve([[50, 40], [54, 18], [78, 7], [102, 17], [107, 38]], slate, 4).curve([[53, 26], [62, 13], [78, 8]], haze), ink);
  for (const x of [48, 108]) part(p, (l) => l.rect(x - 4, 33, 8, 16, slate).rect(x - 4, 33, 8, 1, haze).rect(x - 4, 38, 8, 6, cyan).rect(x + 2, 34, 2, 14, dusk), ink);

  // The desk with what is on it.
  part(p, (l) => l.poly([[10, 74], [158, 74], [164, 86], [4, 86]], slate).rect(4, 86, 160, 34, violet).rect(4, 86, 160, 1, steel).rect(10, 74, 148, 1, haze), ink);
  for (const x of [36, 124]) { part(p, (l) => l.poly([[x - 22, 72], [x + 22, 72], [x + 25, 84], [x - 25, 84]], dusk).line([[x - 22, 72], [x + 22, 72]], steel), ink); part(p, (l) => l.oval(x - 3, 77.5, 17, 4.6, night).ring(x - 3, 77.5, 13, 3.4, slate).ring(x - 3, 77.5, 9, 2.4, violet).oval(x - 3, 77.5, 4, 1.4, hot), ink); p.line([[x + 18, 73], [x + 17, 78], [x + 9, 80]], haze); }
  part(p, (l) => l.poly([[66, 71], [94, 71], [96, 84], [64, 84]], steel).line([[66, 71], [94, 71]], pale), ink);
  for (let i = 0; i < 6; i++) p.rect(68 + i * 4, 74, 1, 8, ink).rect(67 + i * 4, 75 + ((i * 5) % 6), 3, 2, i % 2 ? hot : cyan);
  // Bars on the front of it, as loud as they go.
  for (let i = 0; i < 26; i++) { const n = 1 + round(3.4 * abs(sin(i * 0.9) * sin(i * 0.37 + 1))); for (let k = 0; k < n; k++) p.rect(9 + i * 6, 100 - k * 3, 4, 2, k > 2 ? pale : k > 1 ? hot : k > 0 ? pink : wine); }

  // The synth on its stand.
  part(p, (l) => l.line([[170, 82], [198, 112]], steel, 2).line([[198, 82], [170, 112]], steel, 2), ink);
  part(p, (l) => l.poly([[162, 70], [206, 70], [209, 82], [159, 82]], dusk).rect(159, 82, 51, 3, night).line([[162, 70], [206, 70]], haze), ink);
  for (let i = 0; i < 12; i++) p.rect(162 + i * 4, 76, 3, 6, pale).dot(164 + i * 4, 81, haze); for (const i of [0, 1, 3, 4, 5, 7, 8, 10]) p.rect(164 + i * 4, 76, 2, 3, ink); for (let i = 0; i < 7; i++) p.rect(166 + i * 5, 73, 2, 1, i % 3 ? cyan : gold);

  // The arms that are at work.
  arm([[60, 62], [40, 58], [22, 62], [24, 76]], 11, -1); arm([[66, 66], [58, 64], [50, 68], [46, 77]], 9, -1); arm([[76, 68], [75, 72], [73, 79]], 8, 1);
  arm([[90, 66], [89, 72], [86, 78]], 8, -1); arm([[96, 64], [108, 60], [118, 66], [117, 77]], 10, 1); arm([[100, 60], [126, 54], [158, 54], [176, 64], [178, 77]], 11, 1);

  // The front row: fish and crabs. All with light sticks.
  const stick = (x, y, a, c) => part(p, (l) => l.line([[x, y], [x + 10 * sin(a), y - 10 * cos(a)]], c, 2.4), ink);
  p.rect(0, 112, w, 3, ink);
  for (let i = 0; i < 13; i++) {
    const x = 8 + i * 20.4 + hash(i, 1, 6, 1) * 4, y = 108 + (i % 2) * 2, s = i % 3 === 1 ? -1 : 1, c = [slate, plum, dusk][i % 3], up = [steel, wine, slate][i % 3];
    if (i % 4 === 2) { for (const k of [-1, 1]) { stick(x + k * 9, y - 6, k * 0.35, [cyan, gold, hot][(i + k + 3) % 3]); part(p, (l) => l.line([[x + k * 5, y + 1], [x + k * 9, y - 4]], c, 2).oval(x + k * 9, y - 6, 2.6, 2.4, c), ink); } part(p, (l) => l.oval(x, y + 2, 7.5, 4.6, c).rect(x - 5, y - 2, 9, 1, up).rect(x - 3, y - 6, 1, 4, c).rect(x + 2, y - 6, 1, 4, c), ink); }
    else { stick(x + s * 2, y - 4, (hash(i, 3, 6, 1) - 0.5) * 1.3, [hot, cyan, gold][i % 3]); part(p, (l) => l.blob([[x + s * 9, y], [x + s * 4, y - 4.5], [x - s * 4, y - 3], [x - s * 7, y], [x - s * 4, y + 4], [x + s * 4, y + 5]], c).poly([[x - s * 5, y], [x - s * 12, y - 5], [x - s * 10, y], [x - s * 12, y + 5]], c).poly([[x + s * 2, y - 4], [x - s * 4, y - 8], [x - s * 4, y - 2]], c).line([[x - s * 2, y - 3], [x + s * 5, y - 3]], up), ink); p.rect(round(x + s * 5), y - 1, 1, 2, pale); }
  }
  // Bubbles, in time.
  for (const [x, y, r] of [[140, 44, 2], [146, 38, 1.4], [184, 44, 2.4], [190, 36, 1.4], [178, 32, 1], [30, 44, 1.6], [204, 50, 1.6], [134, 60, 1.4]]) p.ring(x, y, r, r, haze);
  return p;
};
