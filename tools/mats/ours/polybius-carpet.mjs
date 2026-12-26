// Our own: closing time in an arcade in 1981. One machine is still on, and two men in hats are taking notes.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A dark arcade with one odd machine lit, and two men in hats, one taking notes, one with a toy rabbit.';

const ink = '#0d0c12', dark = ['#141318', '#1c1b21', '#26252b', '#33323b', '#454450', '#5e5d6c'], teal = shades('#7fa39a'), pink = shades('#a94f9c'), gold = shades('#c9a23a'), green = shades('#3d8f6a'), skin = shades('#c99a7c');

/** A cabinet from the front, 28 dots wide and 66 high, its foot at y. `game` draws on the screen, from its top left corner. */
function cabinet(p, x, y, t, lit, game) {
  part(p, (l) => {
    l.rect(x, y - 66, 28, 66, t[2]).rect(x, y - 66, 2, 66, t[3]).rect(x + 26, y - 66, 2, 66, t[1]);
    l.rect(x + 2, y - 64, 24, 9, lit ? t[5] : t[3]).rect(x + 2, y - 64, 24, 1, lit ? t[6] : t[4]).rect(x + 2, y - 55, 24, 1, ink);
    l.rect(x + 3, y - 53, 22, 22, ink).rect(x + 5, y - 51, 18, 17, lit ? dark[0] : dark[2]);
    l.poly([[x + 1, y - 31], [x + 27, y - 31], [x + 29, y - 24], [x - 1, y - 24]], dark[3]).rect(x - 1, y - 24, 30, 2, dark[1]).rect(x + 1, y - 31, 26, 1, dark[5]);
    l.rect(x + 7, y - 31, 1, 4, dark[5]).rect(x + 6, y - 33, 3, 3, pink[4]).rect(x + 15, y - 28, 2, 2, gold[4]).rect(x + 19, y - 28, 2, 2, gold[4]).rect(x + 23, y - 28, 2, 2, green[4]);
    l.rect(x + 7, y - 19, 14, 14, dark[1]).rect(x + 7, y - 19, 14, 1, dark[4]).rect(x + 9, y - 16, 3, 5, dark[4]).rect(x + 16, y - 16, 3, 5, dark[4]).rect(x + 10, y - 15, 1, 2, gold[4]).rect(x + 17, y - 15, 1, 2, gold[4]).rect(x + 2, y - 2, 24, 2, ink);
  }, ink);
  game?.(x + 5, y - 51);
}

/** Merge the shades that are nearest to each other, the rarer into the commoner, until `n` are left. */
function fewer(p, n) {
  const list = p.colours().map(([c]) => c), rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), to = {};
  while (list.length > n) { let best = [1e9]; list.forEach((a, i) => list.slice(0, i).forEach((b) => { const x = rgb(a), y = rgb(b), d = x.reduce((s, v, k) => s + (v - y[k]) ** 2, 0); if (d < best[0]) best = [d, i, b]; })); to[list[best[1]]] = best[2]; list.splice(best[1], 1); }
  return p.each((c) => { while (to[c]) c = to[c]; return c; });
}

export default (w, h) => {
  const p = new Pic(w, h, dark[1]);
  // The wall, with a stripe of paint in three colours that has seen better days.
  p.rect(0, 0, w, 84, bands([dark[1], dark[1], dark[2]], (x, y) => y / 84, { soft: 0.5 }));
  [pink[1], gold[1], teal[2]].forEach((c, k) => { for (let x = 0; x < w; x++) { const at = 6 + k * 4 + Math.abs(((x + 20) % 52) - 26) * 0.35; p.rect(x, Math.round(at), 1, 4, c); } });
  // The light of the one that is on, on the wall behind it.
  p.each((c, x, y) => { const r = Math.hypot(x - 88, y - 40), k = [pink[1], gold[1], teal[2]].indexOf(c); return y > 83 || r > 46 || (r > 38 && (x + y) % 2) ? c : k < 0 ? dark[3] : [pink[2], gold[2], teal[3]][k]; });

  // The carpet, in perspective: triangles, bolts, moons and diamonds, a different one each time you look.
  p.rect(0, 84, w, h, dark[2]);
  const at = (u, v) => [130 + (u - 130) * (0.86 + v * 0.24), 84 + 31 * v ** 1.2];
  const shape = (pts, u, v, c) => p.poly(pts.map(([a, b]) => at(u + a, v + b / 38)), c);
  for (let j = 0; j < 4; j++) for (let i = -4; i < 17; i++) {
    const u = i * 25 + (j % 2) * 12, v = 0.03 + j * 0.27, k = (i * 3 + j * 5 + 40) % 5;
    if (k === 0) shape([[0, 0], [12, 0], [6, 8]], u, v, teal[3]).poly([[4, 2], [8, 2], [6, 5]].map(([a, b]) => at(u + a, v + b / 38)), dark[2]);
    if (k === 1) shape([[6, 0], [11, 0], [7, 3.4], [11, 3.4], [2, 9], [5, 5], [1, 5]], u, v, gold[4]);
    if (k === 2) shape([[1, 1], [6, 0], [11, 2], [12, 5], [9, 3], [5, 3], [2, 5]], u, v, pink[4]);
    if (k === 3) shape([[6, 0], [10, 4], [6, 8], [2, 4]], u, v, green[4]);
    if (k === 4) { shape([[0, 0], [10, 0], [10, 1.6], [0, 1.6]], u, v, pink[3]); shape([[3, 3.4], [13, 3.4], [13, 5], [3, 5]], u, v, teal[4]); }
  }
  // It is brighter in front of the machine.
  p.oval(86, 92, 36, 10, (x, y) => (y >= 84 && p.get(x, y) === dark[2] ? dark[3] : null));
  p.rect(0, 83, w, 2, ink);

  // Eight machines. Seven are off for the night.
  const tones = [teal, pink, dark, gold, green, teal, pink, gold];
  for (let i = 0; i < 8; i++) if (i !== 2) cabinet(p, 4 + i * 33, 86, tones[i].map((c) => mix(c, dark[1], tones[i] === teal ? 0.15 : 0.42)), false, (x, y) => p.line([[x + 2, y + 9], [x + 9, y + 1]], dark[4]).line([[x + 2, y + 12], [x + 12, y + 1]], dark[4]));
  // A note taped on one of them, and a bucket that is in the way.
  p.rect(143, 43, 11, 10, '#e4e0cf').rect(145, 45, 7, 1, dark[4]).rect(145, 47, 5, 1, dark[4]).rect(145, 49, 7, 1, dark[4]).rect(147, 42, 3, 2, gold[5]);
  // The odd one: black, with no name on it, and a picture that will not keep still.
  cabinet(p, 74, 88, ['', dark[0], dark[1], dark[4], teal[5], teal[6], '#eafff4'], true, (x, y) => {
    for (let k = 0; k < 9; k++) { const r = 10 - k * 1.15, a = k * 0.33, c = [teal[4], ink, pink[4], ink, gold[4], ink, green[5], ink, '#f3fbe9'][k]; p.poly([0, 1, 2].map((n) => [x + 8.5 + r * 1.25 * Math.cos(a + n * 2.094), y + 8.5 + r * 1.25 * Math.sin(a + n * 2.094)]), (u, v) => (u >= x && u < x + 18 && v >= y && v < y + 17 ? c : null)); }
  });

  // Whoever is playing it. The dinner they went out for is getting cold.
  p.oval(62, 107, 14, 2, ink);
  part(p, (l) => {
    l.rect(54, 84, 6, 22, teal[2]).rect(63, 84, 6, 22, teal[2]).rect(68, 84, 1, 22, teal[4]).rect(59, 84, 1, 22, teal[4]).rect(52, 104, 9, 4, '#e4e0cf').rect(62, 104, 9, 4, '#e4e0cf');
    l.blob([[50, 62], [56, 56], [68, 56], [73, 62], [70, 86], [53, 86]], gold[3]).each((c, x, y) => (c === gold[3] ? (y > 66 && y < 71 ? pink[3] : x > 67 ? gold[5] : c) : c));
  }, ink);
  part(p, (l) => l.line([[70, 63], [78, 66], [82, 58]], gold[4], [6, 5, 4]).oval(82, 57, 2, 2, skin[4]), ink);
  part(p, (l) => l.blob([[50, 48], [51, 38], [58, 32], [67, 33], [73, 40], [73, 50], [68, 57], [55, 57]], '#4a2f2a').each((c, x, y) => (x > 69 || (x > 64 && y < 36) ? '#8a5a45' : (x + y * 2) % 9 === 0 ? '#382220' : c)), ink);

  // The two men. The first has a notebook, the second has won something.
  const man = (x, y, t) => {
    p.oval(x, y + 1, 17, 2, ink);
    part(p, (l) => l.rect(x - 8, y - 10, 6, 9, t[1]).rect(x + 2, y - 10, 6, 9, t[1]).rect(x - 11, y - 3, 10, 4, dark[0]).rect(x + 1, y - 3, 10, 4, dark[0]), ink);
    part(p, (l) => { l.blob([[x - 13, y - 50], [x - 6, y - 55], [x + 6, y - 55], [x + 13, y - 50], [x + 14, y - 28], [x + 15, y - 9], [x - 15, y - 9], [x - 14, y - 28]], t[3]).rim((c, u) => (u < x ? teal[4] : c), () => t[1]); l.poly([[x - 5, y - 55], [x + 5, y - 55], [x, y - 40]], '#e4e0cf').poly([[x - 1, y - 54], [x + 1, y - 54], [x + 2, y - 44], [x, y - 40], [x - 2, y - 44]], ink).line([[x - 6, y - 55], [x, y - 38], [x, y - 10]], t[1]).line([[x + 6, y - 55], [x, y - 38]], t[1]).rect(x - 14, y - 27, 29, 3, t[2]).rect(x - 2, y - 28, 5, 5, gold[3]); }, ink);
    part(p, (l) => l.rect(x - 6, y - 69, 13, 13, skin[3]).rect(x - 6, y - 69, 3, 13, skin[5]).rect(x - 4, y - 57, 9, 2, skin[2]).rect(x - 7, y - 65, 1, 4, skin[4]), ink);
    p.rect(x - 6, y - 66, 13, 1, ink).rect(x - 5, y - 66, 5, 4, ink).rect(x + 1, y - 66, 5, 4, ink).rect(x - 4, y - 65, 1, 1, teal[6]).rect(x + 2, y - 65, 1, 1, teal[6]).rect(x - 2, y - 59, 5, 1, skin[1]);
    part(p, (l) => l.blob([[x - 8, y - 71], [x - 7, y - 80], [x - 2, y - 82], [x, y - 80], [x + 3, y - 82], [x + 8, y - 79], [x + 8, y - 71]], t[3]).rect(x - 8, y - 73, 17, 2, t[1]).rect(x - 12, y - 71, 25, 2, t[4]).rim((c, u) => (u < x ? teal[4] : c)), ink);
  };
  const coat = [dark[0], dark[1], dark[3], dark[4], dark[5]], brown = ['#1f1a1c', '#2e2628', '#453a3a', '#5c4e4b', '#7a6a62'];
  man(195, 108, coat);
  part(p, (l) => l.line([[183, 66], [182, 76], [191, 78]], coat[3], 6).line([[207, 66], [208, 77], [201, 76]], coat[3], 6), ink);
  part(p, (l) => l.poly([[188, 68], [202, 68], [201, 80], [189, 80]], '#e4e0cf').rect(190, 71, 8, 1, dark[4]).rect(190, 73, 9, 1, dark[4]).rect(190, 75, 5, 1, dark[4]).rect(188, 67, 15, 2, pink[3]), ink);
  part(p, (l) => l.oval(190, 80, 3, 2, skin[4]).oval(202, 74, 2, 3, skin[4]).line([[203, 72], [207, 64]], gold[5]), ink);
  man(233, 110, brown);
  part(p, (l) => l.line([[221, 68], [220, 80], [229, 82]], brown[3], 6).line([[245, 68], [246, 80], [238, 82]], brown[3], 6), ink);
  part(p, (l) => { l.rect(227, 54, 3, 10, pink[5]).rect(236, 54, 3, 10, pink[5]).rect(228, 56, 1, 7, pink[6]).rect(237, 56, 1, 7, pink[6]).oval(233, 67, 7, 6, pink[5]).oval(233, 79, 6, 7, pink[4]).oval(233, 80, 3, 4, pink[6]).rect(229, 66, 2, 2, ink).rect(235, 66, 2, 2, ink).rect(232, 69, 2, 1, ink); }, ink);
  part(p, (l) => l.oval(228, 82, 3, 2, skin[4]).oval(238, 82, 3, 2, skin[4]), ink);
  return fewer(p, 44);
};
