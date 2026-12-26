// Our own: a balloon seller cycling home. Two balloons that cross make a third colour.
import { Pic, bands, shades, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A balloon seller cycling home with clear balloons that change colour wherever two of them cross.';

const teal = shades('#6aa9b4'), red = shades('#dd1425'), gold = shades('#e0b21f'), plum = shades('#93608c'), orange = shades('#e8955a'), ink = '#33203a', cream = '#fbf0da', skin = '#c98563', dust = ['#b98f62', '#d2ab78', '#e6c692', '#f2dbb0'];
/** What a dot looks like through teal (1), red (2), yellow (4), or several of them. */
const MIX = [null, teal, red, plum, gold, shades('#8fa65a'), orange, shades('#8c5148')];
const { cos, hypot, round, sin } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands(['#f4e2c4', '#f7ead2', cream, '#fbe3c4', '#f9d6b4'], (x, y) => y / 78, { soft: 0.6 }));
  // Thin clouds, and the hills behind the town.
  for (const [x, y, n] of [[-8, 10, 46], [6, 13, 50], [186, 14, 60], [200, 17, 66], [214, 40, 60], [150, 74, 40]]) p.rect(x, y, n, 2, '#fdf8ec').rect(x + 6, y - 1, n - 18, 1, '#fdf8ec');
  hills(p, 72, 8, 52, '#c9d9d2', 3); hills(p, 80, 6, 40, '#a9c7c6', 9);

  // The town: gables, a church and a good many chimneys.
  const roofs = ['#c97f5e', '#b0604e', '#d49a68', plum[3]], walls = ['#f4e2c4', dust[3], '#f7ead2'];
  for (const [i, [x, n, t]] of [[-6, 22, 80], [14, 17, 74], [30, 22, 82], [66, 19, 78], [84, 24, 83], [107, 17, 76], [123, 24, 82], [146, 18, 78], [163, 22, 84]].entries()) {
    part(p, (l) => { l.rect(x, t, n, 40, walls[i % 3]).poly([[x - 2, t + 1], [x + n / 2, t - n * 0.42], [x + n + 1, t + 1]], roofs[i % 4]).rect(x + n - 6, round(t - n * 0.34), 3, 6, roofs[(i + 1) % 4]); for (const a of [3, n - 7]) l.rect(x + a, t + 5, 4, 5, (i + a) % 3 ? teal[2] : gold[4]); }, '#8a5a5c');
  }
  part(p, (l) => l.rect(50, 66, 13, 50, walls[2]).rect(59, 66, 4, 50, walls[1]).poly([[48, 67], [56.5, 46], [65, 67]], teal[2]).poly([[56.5, 46], [65, 67], [57, 67]], teal[1]).oval(56, 74, 3, 3, cream).line([[56, 74], [56, 72]], ink).line([[56, 74], [58, 74]], ink), '#8a5a5c');

  // A field on the right with a few poplars, a wall along the road, and the road.
  hills(p, 91, 3, 40, (x, y, top) => (y < top + 1 ? gold[4] : (x + y * 2) % 14 < 2 ? '#c4b45c' : '#d8c878'), 5, 178);
  for (const [x, y, r] of [[190, 92, 17], [249, 90, 24], [256, 92, 19]]) part(p, (l) => l.oval(x, y - r, 4, r, '#6d8a55').each((c, i) => (i > x + 1 ? '#46573f' : i < x - 2 ? '#8fa65a' : c)), '#46573f');
  part(p, (l) => { l.rect(-2, 97, 184, 9, dust[1]); for (let i = 0; i < 46; i++) { const r = i % 2, x = -4 + Math.floor(i / 2) * 8 + r * 4; l.rect(x, 98 + r * 4, 7, 3, i % 5 ? dust[2] : dust[0]); } l.rect(-2, 96, 184, 2, dust[3]); }, '#8a5a5c');
  p.rect(0, 106, w, 9, bands([dust[2], dust[1]], (x, y) => (y - 106) / 9, { soft: 0.5 })).rect(0, 106, w, 1, dust[3]);
  for (const [x, y, n] of [[10, 110, 26], [70, 112, 34], [130, 109, 22], [168, 112, 20]]) p.rect(x, y, n, 1, dust[0]);

  // The balloons, blown back. [across, down, size, colour]
  const all = [[52, 24, 15, 1], [70, 38, 15, 4], [76, 16, 14, 2], [93, 30, 16, 1], [98, 53, 13, 2], [111, 15, 14, 4], [118, 38, 16, 2], [128, 57, 12, 4], [136, 20, 15, 1], [146, 43, 15, 4], [161, 24, 14, 2], [168, 49, 13, 1], [44, 46, 13, 2]], lean = 0.45;
  const far = ([x, y, r], i, j) => { const u = i - x, v = j - y; return hypot((u * cos(lean) + v * sin(lean)) / r, (v * cos(lean) - u * sin(lean)) / (r * 1.16)); }, foot = ([x, y, r]) => [x + r * 1.16 * sin(lean), y + r * 1.16 * cos(lean)];
  for (const i of [0, 4, 7, 9, 10, 11, 12]) p.line([foot(all[i]), [197, 74]], '#8a5a5c');
  const air = p.layer();
  for (let y = 0; y < 90; y++) for (let x = 0; x < w; x++) {
    const over = all.filter((b) => far(b, x, y) <= 1), one = over.length === 1; if (!over.length) continue;
    const m = over.reduce((v, b) => v | b[3], 0), c = MIX[m], any = (f) => over.some(f), edge = any((b) => far(b, x + (x < b[0] ? -1 : 1), y) > 1 || far(b, x, y + (y < b[1] ? -1 : 1)) > 1);
    air.dot(x, y, edge ? c[m === 1 || m === 2 || m === 4 ? 1 : 2] : one && any((b) => far([b[0] - b[2] * 0.36, b[1] - b[2] * 0.5, b[2] * 0.24], x, y) <= 1) ? c[6] : one && any((b) => far([b[0] - b[2] * 0.16, b[1] - b[2] * 0.2, b[2]], x, y) > 1) ? c[3] : c[4]);
  }
  for (const b of all) { const [x, y] = foot(b); if (all.every((o) => o === b || far(o, x + 1, y + 1) > 1)) air.poly([[x, y - 1], [x + 3, y + 1], [x, y + 3]], MIX[b[3]][1]); }
  p.put(air.outline(ink));
  // One has got away, and a gull is bringing it back.
  const loose = (x, y, c) => p.put(p.layer().oval(x, y, 8, 9.2, c[4]).each((v, i, j) => (hypot(i - x + 2, j - y + 2) > 8.6 ? c[3] : hypot(i - x + 3, j - y + 5) < 2.4 ? c[6] : v)).outline(ink));
  p.curve([[203, 22], [207, 29], [216, 29], [227, 21]], ink); loose(203, 13, gold);
  part(p, (l) => l.blob([[229, 20], [235, 16], [244, 18], [254, 15], [247, 22], [236, 23]], '#fdf8ec').poly([[236, 18], [241, 5], [247, 7], [244, 19]], teal[6]).poly([[230, 18], [225, 20], [230, 22]], orange[4]), ink); p.dot(232, 19, ink);

  // The bicycle.
  p.oval(222, 109, 32, 2, dust[0]);
  for (const x of [204, 241]) { p.ring(x, 97, 11, 11, ink, 0, 2.6).ring(x, 97, 9, 9, '#a59aa0'); for (let i = 0; i < 4; i++) p.line([[x - 8 * cos(i * 0.785), 97 - 8 * sin(i * 0.785)], [x + 8 * cos(i * 0.785), 97 + 8 * sin(i * 0.785)]], '#a59aa0'); p.oval(x, 97, 1.6, 1.6, ink); }
  part(p, (l) => l.line([[204, 97], [213, 80], [234, 80], [221, 98], [204, 97]], red[3], 2).line([[213, 80], [221, 98]], red[3], 2).line([[241, 97], [233, 74]], red[3], 2).line([[212, 80], [211, 75]], '#a59aa0', 2).line([[207, 74], [216, 74]], ink, 3).line([[232, 73], [239, 72]], '#a59aa0', 2), ink);
  // The box behind the saddle that they are all tied to.
  part(p, (l) => l.rect(190, 76, 15, 10, dust[1]).rect(190, 76, 15, 2, dust[3]).rect(190, 81, 15, 1, dust[0]).rect(195, 72, 3, 5, ink), ink);
  // The seller: legs, a striped jersey, a scarf, a cap.
  part(p, (l) => l.line([[213, 74], [226, 82], [218, 93]], teal[1], [8, 7, 5]).line([[217, 95], [223, 96]], ink, 3), ink);
  part(p, (l) => l.line([[213, 74], [227, 78], [226, 97]], teal[2], [9, 8, 5]).line([[225, 100], [232, 100]], ink, 3), ink);
  part(p, (l) => l.blob([[207, 73], [208, 60], [215, 52], [223, 52], [225, 60], [220, 72], [214, 76]], cream).each((c, x, y) => ((y - round(x * 0.25)) % 5 < 2 ? red[4] : c)), ink);
  part(p, (l) => l.line([[219, 57], [225, 67], [235, 70]], cream, [7, 6, 5]).each((c, x) => (x % 5 < 2 ? red[4] : c)).oval(236, 70, 2.4, 2.4, skin), ink);
  part(p, (l) => l.line(smooth([[222, 53], [212, 52], [203, 55], [195, 51]]), gold[4], [6, 5, 4]).each((c, x) => (x % 7 < 2 ? gold[3] : c)), ink);
  part(p, (l) => l.blob([[215, 43], [217, 36], [226, 35], [231, 40], [234, 45], [230, 47], [229, 52], [221, 53], [216, 49]], skin).each((c, x) => (x < 219 ? '#a86a48' : c)), ink);
  part(p, (l) => l.blob([[212, 40], [214, 33], [223, 29], [231, 33], [232, 38], [222, 38]], teal[2]).line([[228, 38], [237, 39]], teal[1], 2).line([[217, 34], [223, 31]], teal[4]), ink);
  p.rect(227, 42, 2, 2, ink).line([[224, 48], [228, 49], [230, 47]], ink).rect(217, 43, 2, 3, skin);
  // The dog in the basket, ears out behind.
  part(p, (l) => l.blob([[242, 74], [242, 65], [247, 61], [252, 63], [259, 66], [258, 69], [251, 71], [251, 77]], '#a86a48').line([[245, 64], [237, 61], [234, 64]], '#6e4034', [4, 4, 3]), ink); p.rect(250, 64, 2, 2, ink).rect(258, 66, 2, 2, ink);
  part(p, (l) => { l.poly([[238, 75], [256, 75], [253, 86], [241, 86]], dust[2]); for (let x = 240; x < 256; x += 3) l.line([[x, 76], [x, 86]], dust[0]); l.line([[238, 75], [256, 75]], dust[3], 2).line([[240, 81], [255, 81]], dust[0]); }, ink);

  // Two who did buy one, waving.
  const small = (x, y, c, k, hair) => part(p, (l) => l.rect(x, y - 7 * k, 2 * k, 7 * k, teal[1]).rect(x + 3 * k, y - 7 * k, 2 * k, 7 * k, teal[2]).rect(x - 1, y - 15 * k, 6 * k + 1, 9 * k, c[4]).rect(x, y - 21 * k, 5 * k, 6 * k, skin).rect(x - 1, y - 22 * k, 6 * k, 3 * k, hair).line([[x + 5 * k, y - 13 * k], [x + 9 * k, y - 18 * k]], c[2], 2), ink);
  p.line([[14, 97], [11, 72]], ink); loose(11, 63, teal);
  small(20, 112, plum, 1.2, '#6e4034'); small(7, 112, orange, 0.8, ink);
  return p;
};
