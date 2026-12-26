// Our own: somebody has to paint the big dots. The night shift does it, and hangs the yellow one up.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A night shift painting giant coloured balls in a yard, with a crane lifting the yellow one like a moon.';

const navy = ['#0c1622', '#111e2c', '#162535', '#1e3247', '#2a445e', '#3b5b79', '#6c8aa5'], ink = '#0a111b', green = shades('#65b88a'), blue = shades('#58c1eb'), purple = shades('#7067a6'), yellow = shades('#fbd161'), cream = '#f3ecd9', steel = shades('#5d7690'), wood = shades('#9a6f4c'), skin = '#e3a983', brown = '#8a563d';

export default (w, h) => {
  const p = new Pic(w, h, bands([navy[1], navy[1], navy[2], navy[2]], (x, y) => y / 82, { soft: 0.5 })), F = 84;
  stars(p, 70, [navy[6], cream, navy[5]], 5, (x, y) => y < 56);
  // Light round the yellow one, sheds far off, and the ground.
  const near = (x, y, r) => Math.hypot(x - 178, y - 34) < r;
  p.each((c, x, y) => (near(x, y, 33) && c !== cream ? navy[4] : near(x, y, 41) && c !== cream ? ((x + y) % 2 || near(x, y, 37) ? navy[3] : c) : c));
  for (const [x, y, n] of [[84, 14, 40], [100, 18, 34], [8, 9, 30], [20, 13, 26], [116, 42, 26]]) p.rect(x, y, n, 2, navy[3]).rect(x + 5, y - 1, n - 14, 1, navy[3]);
  for (const [x, n, y] of [[0, 32, 60], [84, 30, 62], [116, 50, 68], [168, 40, 66], [208, 52, 58]]) {
    for (let i = x; i < x + n; i += 10) p.poly([[i, y], [i, y - 6], [i + 10, y]], navy[3]).line([[i, y - 6], [i + 10, y]], navy[5]);
    p.rect(x, y, n, F - y, navy[3]).rect(x + n - 1, y, 1, F - y, navy[2]); for (let i = x + 4; i < x + n - 5; i += 8) p.rect(i, y + 5, 4, 3, hash(i, y, 1, 1) > 0.5 ? yellow[3] : navy[2]);
  }
  p.rect(0, F, w, h, bands([navy[4], navy[3], navy[3], navy[2]], (x, y) => (y - F) / 34, { soft: 0.5 })).rect(0, F, w, 1, navy[5]);
  for (const x of [-10, 60, 130, 200, 262]) p.line([[x, F], [x + (x - 130) * 0.45, h]], navy[2]);
  p.rect(0, 98, w, 1, navy[2]);

  // A ball: four tones in curves that follow the light, and a small window of light on it.
  const ball = (l, x, y, r, c) => l.oval(x, y, r, r, (u, v) => { const a = (u - x) / r, b = (v - y) / r, d = Math.hypot(a + 0.32, b + 0.38), low = Math.hypot(a + 0.12, b + 0.14); return low > 0.98 ? c[2] : low > 0.76 ? c[3] : d < 0.34 ? c[5] : c[4]; }).oval(x - r * 0.42, y - r * 0.5, r * 0.17, r * 0.1, cream, -0.6);
  const shadow = (x, y, a, b) => p.oval(x, y, a, b, navy[1]);
  // Somebody small in overalls: feet at (x, y), and the points their hands go to.
  const crew = (x, y, suit, hands, { face = skin, turn = 1, hat = yellow, step = 2, lean = 0 } = {}) => part(p, (l) => {
    l.line([[x - 1, y - 7], [x - step, y - 1]], suit[2], 3).line([[x + 1, y - 7], [x + step, y - 1]], suit[3], 3).rect(x - step - 1, y - 1, 3, 1, ink).rect(x + step - 1, y - 1, 3, 1, ink);
    l.poly([[x - 3 + lean, y - 15], [x + 3 + lean, y - 15], [x + 3, y - 6], [x - 3, y - 6]], suit[4]).rect(x + 1 + lean * 0.6, y - 13, 2, 7, suit[3]);
    for (const [a, b] of hands) l.line([[x + lean + (a > x ? 2 : -2), y - 13], [a, b]], suit[5], 2).rect(a - 1, b - 1, 2, 2, face);
    const X = x + lean * 1.4; l.oval(X, y - 18, 2.4, 2.6, face).rect(X - 3, y - 22, 7, 3, hat[4]).rect(X - 2, y - 23, 5, 1, hat[5]).rect(X - 3 + (turn > 0 ? 1 : -1), y - 20, 7, 1, hat[3]).dot(X + turn, y - 18, ink);
  }, ink);

  // The crane: its mast on the right, the arm across, and the yellow ball in a sling.
  part(p, (l) => {
    l.rect(236, 8, 8, 78, navy[0]).rect(236, 8, 1, 78, yellow[3]).rect(243, 8, 1, 78, yellow[2]); for (let y = 10; y < 84; y += 8) l.line([[237, y], [242, y + 7]], yellow[3]).line([[237, y], [242, y]], yellow[2]);
    l.rect(150, 4, 110, 1, yellow[4]).rect(150, 9, 110, 1, yellow[3]); for (let x = 150; x < 258; x += 8) l.line([[x, 9], [x + 4, 5], [x + 8, 9]], yellow[2]);
    l.rect(228, 11, 9, 9, yellow[4]).rect(229, 13, 5, 5, blue[5]).rect(230, 16, 2, 2, ink).rect(250, 10, 10, 9, steel[3]).rect(250, 10, 10, 2, steel[5]);
  }, ink);
  p.poly([[240, -1], [241, -1], [178, 4], [177, 4]], ink).rect(174, 9, 9, 3, steel[4]);
  part(p, (l) => ball(l, 178, 40, 21, yellow), ink);
  for (const s of [-1, 1]) p.curve([[178, 12], [178 + s * 9, 21], [178 + s * 14, 40], [178 + s * 8, 58]], ink).line([[178, 12], [178 + s * 8, 20]], ink);

  // The green one is not finished. Paint runs down from where the roller has been.
  shadow(52, 101, 42, 5);
  part(p, (l) => {
    ball(l, 48, 64, 35, green); const bare = l.layer(); ball(bare, 48, 64, 35, shades('#c9ccc4'));
    l.put(bare, 0, 0, { only: (x, y) => { const k = Math.floor((x + 1) / 5), run = 60 + (x - 48) * -0.55 + 7 * hash(k, 3, 1, 1) + ((x + 1) % 5 < 3 ? 9 * hash(k, 4, 1, 1) : 0); return y > run; } });
  }, ink);
  part(p, (l) => l.poly([[18, 90], [30, 97], [66, 97], [78, 90], [80, 103], [16, 103]], wood[3]).line([[18, 90], [30, 97], [66, 97], [78, 90]], wood[5]).rect(16, 100, 64, 3, wood[2]).rect(28, 98, 2, 5, wood[1]).rect(66, 98, 2, 5, wood[1]), ink);
  // Ladder, painter and roller.
  part(p, (l) => { l.line([[80, 32], [94, 106]], wood[4], 2).line([[89, 32], [104, 106]], wood[5], 2); for (let i = 1; i < 11; i++) l.line([[80 + i * 1.33, 32 + i * 7], [89 + i * 1.4, 32 + i * 7]], wood[5]); }, ink);
  part(p, (l) => l.line([[77, 40], [70, 36], [66, 38]], steel[5]).rect(60, 35, 8, 5, green[4]).rect(60, 35, 8, 1, green[6]), ink);
  crew(87, 60, blue, [[77, 41], [92, 44]], { turn: -1, lean: -1 });
  part(p, (l) => l.rect(92, 46, 6, 6, steel[4]).rect(92, 46, 6, 2, green[4]).rect(93, 48, 1, 2, green[4]), ink);

  // Two of them roll the blue one along, and it leaves a track where it was still wet.
  p.rect(146, 104, 60, 3, blue[2]).rect(150, 104, 40, 1, blue[3]);
  shadow(134, 107, 26, 4);
  part(p, (l) => ball(l, 130, 84, 22, blue), ink);
  crew(160, 106, green, [[150, 88], [151, 95]], { turn: -1, step: 4, lean: -3, face: brown });
  crew(172, 108, purple, [[164, 96], [164, 99]], { turn: -1, step: 4, lean: -3 });

  // The purple one is loaded and ready to go.
  shadow(222, 108, 40, 4);
  part(p, (l) => ball(l, 214, 77, 19, purple), ink);
  for (const s of [-10, 10]) p.curve([[214 + s, 61], [214 + s * 1.3, 77], [214 + s, 94]], cream);
  part(p, (l) => l.rect(190, 94, 46, 5, steel[3]).rect(190, 94, 46, 1, steel[5]).rect(190, 90, 3, 5, steel[4]).poly([[237, 79], [249, 79], [254, 88], [257, 90], [257, 101], [237, 101]], green[4]).poly([[240, 82], [248, 82], [251, 89], [240, 89]], blue[5]).rect(237, 97, 20, 4, green[2]).rect(254, 93, 3, 3, yellow[5]).rect(243, 92, 3, 1, green[6]), ink);
  for (const x of [199, 211, 246]) part(p, (l) => l.oval(x, 102, 5, 5, navy[0]).oval(x, 102, 2, 2, steel[5]), ink);

  // Tins of paint.
  for (const [x, c] of [[4, purple], [13, yellow], [22, blue]]) part(p, (l) => l.rect(x, 105, 7, 8, steel[4]).rect(x + 5, 105, 2, 8, steel[2]).rect(x, 105, 7, 2, c[4]).rect(x + 1, 107, 1, 3, c[4]), ink);
  return p;
};
