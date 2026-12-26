// Our own: a crash dump, as in a dump, with a lorry. Everything is in the blues of the real mat.
import { Pic, bands, hash } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A tipper lorry unloads broken windows and loose white blocks on a heap, watched by gulls and a moon.';

const [ink, navy, deep, blue, mid, light, pale, white] = ['#00133c', '#01225f', '#01378d', '#074eb0', '#2b6fca', '#6ea2e2', '#abc9ef', '#e7edf7'];

export default (w, h) => {
  const p = new Pic(w, h, bands([deep, blue, blue, blue, mid], (x, y) => y / 84, { soft: 0.5 }));
  stars(p, 46, [light, white, mid], 6, (x, y) => y < 56 && Math.hypot(x - 218, y - 26) > 24);
  // The moon, with squares for seas.
  p.oval(218, 26, 18, 18, white).each((c, x, y) => (c === white && Math.hypot(x - 213, y - 22) > 18 ? pale : c));
  for (const [x, y, n] of [[210, 18, 5], [220, 28, 7], [208, 32, 4], [226, 16, 3]]) p.rect(x, y, n, n, pale).rect(x, y, n, 1, light);
  // Older heaps behind, in steps.
  const steps = (y, high, long, c, top, seed, size) => { for (let x = 0; x < w; x += size) { const t = Math.round((y - high * Math.sin(x / long + seed) - high * 0.6 * hash(x, seed, 1, 1)) / 3) * 3; p.rect(x, t, size, h - t, c).rect(x, t, size, 1, top); } };
  steps(74, 8, 22, blue, light, 1, 6);
  steps(85, 6, 17, deep, blue, 4, 8);
  // The ground.
  p.rect(0, 96, w, h, bands([navy, navy, ink], (x, y) => (y - 96) / 20, { soft: 0.6 })).rect(0, 96, w, 1, blue);
  for (const [x, y, n] of [[110, 107, 40], [160, 111, 50], [214, 104, 36], [100, 112, 24], [226, 110, 28]]) for (let i = 0; i < n; i += 5) p.rect(x + i, y, 3, 1, deep);

  // The heap: blocks from the top down, so that each lies on the ones behind it.
  const block = (x, y, a, b, kind) => part(p, (l) => {
    l.rect(x, y, a, b, white).rect(x, y + b - 2, a, 2, pale).rect(x + a - 1, y, 1, b, pale);
    if (kind === 0) { l.rect(x, y, a, 3, mid).rect(x + 1, y + 1, Math.round(a / 2), 1, white); l.line([[x + a * 0.6, y + 3], [x + a * 0.45, y + b * 0.55], [x + a * 0.65, y + b * 0.65], [x + a * 0.5, y + b - 1]], ink); }
    if (kind === 1) l.rect(x + 2, y + 2, a - 5, 1, mid).rect(x + 2, y + 4, a - 7, 1, mid);
    if (kind === 2) l.rect(x, y, a, b, light).rect(x, y, a, 1, pale).rect(x + 2, y + 2, a - 4, b - 5, pale).rect(x, y + b - 2, a, 2, mid);
    if (kind === 3) l.rect(x, y, a, b, mid).rect(x, y, a, 1, light).rect(x + 2, y, a - 5, 3, white).rect(x + 2, y + b - 4, a - 4, 4, pale);
  }, ink);
  const heap = (x) => 99 - 52 * Math.exp(-(((x - 44) / 40) ** 2)) - 14 * Math.exp(-(((x - 98) / 18) ** 2));
  for (let j = 0; j < 9; j++) for (let i = 0; i < 11; i++) {
    const x = -9 + i * 12 + (j % 2) * 6 + Math.round(hash(i, j, 1, 1) * 4), y = 43 + j * 7 + Math.round(hash(i, j, 2, 1) * 3); if (y < heap(x + 6) || y > 103 || x > 108) continue;
    const kind = [1, 0, 1, 2, 0, 3][Math.floor(hash(i, j, 3, 4) * 6)];
    block(x, y, [18, 11, 11, 12][kind], [13, 11, 10, 11][kind], kind);
  }

  // The lorry. Its frame and wheels first.
  p.rect(114, 101, 104, 4, ink);
  part(p, (l) => l.rect(112, 84, 100, 6, mid).rect(112, 84, 100, 1, light).rect(112, 88, 100, 2, deep).rect(108, 86, 5, 8, deep), ink);
  part(p, (l) => l.line([[158, 86], [152, 58]], light, 4).line([[160, 86], [154, 58]], mid, 2), ink);
  // The cab, with somebody in it who is looking the other way.
  part(p, (l) => {
    l.poly([[182, 53], [205, 53], [211, 70], [217, 73], [218, 93], [182, 93]], pale).rect(182, 53, 23, 2, white).rect(182, 53, 2, 40, white);
    l.poly([[191, 58], [203, 58], [207, 70], [191, 70]], deep).rect(195, 62, 5, 5, white).rect(194, 60, 6, 2, light).rect(194, 67, 8, 3, mid).rect(200, 64, 1, 1, white);
    l.rect(188, 73, 1, 16, light).rect(208, 73, 1, 16, light).rect(191, 76, 4, 1, mid).rect(182, 87, 36, 6, light).rect(182, 92, 36, 1, mid).rect(213, 77, 5, 5, white).rect(212, 85, 6, 1, mid);
    l.rect(176, 50, 3, 38, mid).rect(176, 50, 1, 38, light);
  }, ink);
  for (const x of [128, 149, 199]) part(p, (l) => l.oval(x, 95, 9, 9, navy).oval(x, 95, 5, 5, light).oval(x, 95, 3, 3, pale).rect(x - 1, 94, 3, 3, navy), ink);

  // What is still sliding out, then the body, up at its steepest.
  for (const [x, y, k] of [[97, 76, 0], [104, 66, 1], [88, 70, 2], [96, 62, 3], [80, 60, 1]]) block(x, y, [18, 11, 11, 12][k], [13, 11, 10, 11][k], k);
  part(p, (l) => {
    const at = (a, b) => [116 + a * 0.82 - b * 0.57, 82 - a * 0.57 - b * 0.82];
    l.poly([at(0, 0), at(74, 0), at(74, 27), at(-6, 27)], pale).poly([at(0, 0), at(74, 0), at(74, 5), at(0, 5)], light);
    l.poly([at(-6, 24), at(74, 24), at(74, 27), at(-6, 27)], white);
    for (const a of [10, 26, 42, 58]) l.poly([at(a, 1), at(a + 4, 1), at(a + 4, 25), at(a, 25)], light).line([at(a, 1), at(a, 25)], white);
    l.line([at(1, 0), at(74, 0)], mid, 2);
  }, ink);
  part(p, (l) => l.line([[97, 59], [84, 53]], light, 3).line([[97, 58], [84, 52]], white), ink);

  // The gulls, who know a good heap when they see one.
  const gull = (x, y, k) => part(p, (l) => l.curve([[x - 9 * k, y - 1], [x - 5 * k, y - 4 * k], [x, y], [x + 5 * k, y - 4 * k], [x + 9 * k, y - 1]], white, [1, 2, 2, 1]).oval(x, y + 1, 1.5, 1, white), ink);
  gull(74, 18, 1); gull(26, 26, 1); gull(112, 14, 0.8); gull(50, 10, 0.7); gull(172, 16, 0.8);
  part(p, (l) => l.oval(43, 41, 6, 3.4, white).rect(46, 34, 5, 6, white).rect(51, 36, 3, 1, light).line([[33, 42], [40, 40]], light, 2).rect(41, 45, 1, 4, light).rect(44, 45, 1, 4, light).rect(49, 35, 1, 1, ink).line([[38, 41], [45, 43]], pale), ink);

  // Somebody has to write it all down.
  p.rect(230, 108, 16, 2, ink);
  part(p, (l) => l.rect(234, 97, 3, 11, mid).rect(239, 97, 3, 11, mid).rect(233, 84, 10, 13, white).rect(233, 88, 10, 2, light).rect(241, 84, 2, 13, pale).rect(235, 76, 7, 7, pale).rect(234, 74, 9, 3, white).rect(233, 76, 11, 1, light).rect(236, 79, 1, 1, ink).rect(227, 86, 8, 2, white).rect(224, 81, 6, 9, pale).rect(225, 83, 4, 1, blue).rect(225, 85, 3, 1, blue).rect(225, 87, 4, 1, blue), ink);
  return p;
};
