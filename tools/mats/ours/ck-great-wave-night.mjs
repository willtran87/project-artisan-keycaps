// Our own: a lighthouse on a bad night, and a sea that has come to knock on its door.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A striped lighthouse on a rock at night, a wave bursting against it, and a small trawler heading home.';

const ink = '#0a1a30', night = '#0f2544', navy = '#1e4b77', deep = '#16385f', blue = '#397aaf', pale = '#779bbc', foam = '#e8e8ed', sand = '#e0d2b7', lamp = '#fff3d2', rock = shades('#33465f');

export default (w, h) => {
  const p = new Pic(w, h, bands([night, '#122d50', deep, '#1a426b'], (x, y) => y / 74, { soft: 0.4 }));
  stars(p, 60, [pale, foam, '#4a7199'], 6, (x, y) => y < 46);
  // Clouds in long flat slabs.
  const slab = (x, y, n, c) => { for (const [a, b, k] of [[0, 0, 1], [0.12, -2, 0.7], [0.3, -4, 0.35], [-0.08, 2, 0.6]]) p.rect(Math.round(x + a * n), y + b, Math.round(n * k), 2, c); };
  slab(20, 17, 70, '#24527f'); slab(112, 9, 46, '#24527f'); slab(222, 47, 60, '#24527f'); slab(-14, 52, 60, '#1f4a75'); slab(88, 46, 52, '#1f4a75');

  // The two beams. They light the clouds as well.
  const L = [213, 24];
  const beam = (end, a, b, k) => p.poly([[L[0], L[1] - 1], [end, a], [end, b], [L[0], L[1] + 1]], (x, y) => mix(p.get(x, y), sand, k));
  beam(-2, 14, 62, 0.24); beam(-2, 25, 51, 0.3);
  beam(262, 11, 30, 0.24); beam(262, 16, 25, 0.3);

  // The sea: rows of flat crests, each one leaning over to the right with foam along its back.
  p.rect(0, 70, w, h, '#1d4871').rect(0, 70, w, 1, '#2f6596');
  const crest = (x, y, n, body, lit, cap, edge) => {
    const at = (list) => list.map(([a, b]) => [x + a * n, y + b * n]), l = p.layer();
    l.poly(smooth(at([[-3.4, 0.3], [-2.2, -0.1], [-1.1, -0.42], [-0.4, -0.82], [0.1, -1], [0.5, -0.92], [0.78, -0.62]])).concat(smooth(at([[0.78, -0.62], [0.42, -0.62], [0.22, -0.4], [0.4, -0.12], [1, 0.06], [2, 0.3]]))), body);
    l.poly(smooth(at([[-0.5, -0.5], [0, -0.74], [0.24, -0.6], [0.1, -0.36], [0.3, 0], [0.9, 0.3], [-0.9, 0.3]]), true), lit);
    l.line(smooth(at([[-2, -0.13], [-1.05, -0.42], [-0.4, -0.8], [0.1, -0.96], [0.5, -0.88]])), cap, [1, n * 0.16, n * 0.3, n * 0.3]);
    for (const [a, b, r] of [[0.74, -0.62, 0.17], [0.5, -0.66, 0.15], [0.2, -0.72, 0.15], [-0.12, -0.66, 0.14], [-0.42, -0.52, 0.12]]) l.oval(x + a * n, y + b * n, r * n, r * n, cap);
    if (edge) l.outline(edge);
    p.put(l, 0, 0, { only: (u, v) => v <= y });
  };
  const row = (y, n, long, at, body, lit, cap, edge) => { for (let i = 0; i < w / long + 2; i++) crest(at + i * long + hash(i, y, 1, 1) * long * 0.3, y, n * (0.8 + 0.4 * hash(i, y, 3, 1)), body, lit, cap, edge); };
  row(74, 5, 34, -8, '#1d4871', '#25557f', pale);

  // The trawler, between two rows.
  part(p, (l) => l.poly([[31, 64], [58, 66], [63, 62], [60, 74], [35, 74]], '#28527d').line([[31, 65], [58, 67], [63, 63]], foam).rect(38, 55, 11, 10, foam).rect(38, 55, 11, 2, blue).rect(40, 58, 3, 3, lamp).rect(45, 58, 3, 3, lamp).rect(54, 48, 1, 18, sand).line([[54, 49], [45, 55]], pale).rect(43, 50, 1, 5, sand).rect(42, 49, 3, 2, lamp), ink);
  p.rect(0, 83, w, h, '#22578a').rect(0, 83, w, 1, blue);
  row(83, 9, 52, 4, '#22578a', blue, foam);

  // The rock and the tower on it.
  part(p, (l) => {
    l.poly([[172, 118], [178, 92], [188, 84], [192, 76], [204, 72], [222, 71], [232, 76], [238, 86], [250, 92], [258, 118]], rock[3]);
    l.poly([[222, 71], [232, 76], [238, 86], [250, 92], [258, 118], [226, 118], [230, 96], [221, 84]], rock[2]);
    l.poly([[192, 76], [204, 72], [222, 71], [214, 78], [198, 80]], rock[5]).poly([[178, 92], [188, 84], [196, 88], [186, 98]], rock[4]).poly([[204, 90], [216, 86], [220, 96], [208, 104]], rock[4]);
  }, ink);
  const tower = part(p, (l) => {
    l.poly([[203, 34], [223, 34], [227, 74], [199, 74]], foam);
    l.each((c, x, y) => { const t = Math.floor((y - 34) / 8) % 2, side = (x - 213) / (10 + (y - 34) * 0.1); return t ? (side > 0.45 ? deep : side < -0.5 ? blue : navy) : side > 0.45 ? pale : side > 0.1 ? '#c3cad6' : foam; });
    l.rect(209, 66, 8, 9, ink).rect(210, 67, 6, 8, sand).rect(214, 70, 1, 2, ink);
    for (const [x, y] of [[212, 38], [212, 54]]) l.rect(x, y, 4, 6, ink).rect(x + 1, y + 1, 2, 4, lamp);
  }, ink);
  part(p, (l) => l.rect(200, 31, 27, 3, pale).rect(200, 31, 27, 1, foam).rect(206, 18, 15, 13, lamp).rect(206, 18, 2, 13, sand).rect(212, 18, 1, 13, blue).rect(217, 18, 1, 13, blue).poly([[203, 18], [207, 12], [212, 10], [215, 10], [220, 12], [224, 18]], (x) => (x > 214 ? deep : blue)).rect(213, 6, 1, 4, pale), ink);
  p.line([[200, 27], [204, 27]], ink).line([[223, 27], [226, 27]], ink).rect(200, 27, 1, 4, ink).rect(226, 27, 1, 4, ink);

  // The big one, breaking on the rock. Two sheets of water, the far one in shade. Every jet goes up, bends over and lets go of a few drops.
  const sheet = (jets, white, fold, thick) => {
    const l = p.layer(), at = ([dx, high], t) => [172 + dx * (0.16 + 0.84 * t), 106 - high * (2 * t - t * t)], along = (v, t0, t1) => Array.from({ length: 9 }, (_, i) => at(v, t0 + ((t1 - t0) * i) / 8));
    l.poly([...along(jets[0], 0, 0.62), ...jets.map((v, i) => at(v, i % 2 ? 0.6 : 0.68)), ...along(jets.at(-1), 0, 0.62).reverse()], white);
    for (const v of jets) { const r = v[2], [x, y] = at(v, 1.06), s = Math.sign(v[0]); l.line(along(v, 0.1, 1.06), white, [16, 12, r * 2.3, r * 1.5]).oval(x, y, r, r * 0.9, white).oval(x + s * r * 0.8, y + r * 0.9, r * 0.6, r * 0.7, white); }
    const was = l.layer().put(l);
    jets.slice(0, -1).forEach((v, i) => { const n = jets[i + 1], m = [(v[0] + n[0]) / 2, (v[1] + n[1]) / 2]; l.line(along(m, 0.08, 0.8), fold, [5, 5, 3, 1]); if (thick) l.line(along(m, 0.02, i % 2 ? 0.36 : 0.5), thick, [7, 4, 1]); });
    for (const v of jets) l.line(along(v, 0.62, 1.02).map(([x, y]) => [x, y + v[2] * 0.7]), (x, y) => (l.get(x, y) === white ? fold : null));
    l.px = l.px.map((o, k) => (was.px[k] ? o : null));
    if (thick) l.outline(ink);
    p.put(l);
  };
  sheet([[-52, 42, 3], [-45, 57, 3], [-35, 71, 3], [-25, 82, 3], [-11, 93, 3], [6, 90, 3], [17, 77, 3], [25, 62, 3], [32, 47, 3]], pale, '#5a83ad');
  sheet([[-58, 32, 3], [-50, 48, 4], [-41, 61, 3], [-31, 73, 4], [-18, 83, 4], [-3, 86, 3], [11, 80, 4], [21, 66, 3], [27, 49, 4], [28, 32, 3]], foam, '#b4c5da', blue);
  for (const [x, y, n] of [[106, 72, 2], [110, 57, 3], [117, 44, 2], [126, 33, 3], [136, 22, 2], [148, 12, 3], [164, 8, 2], [181, 12, 3], [192, 23, 2], [101, 80, 2], [121, 31, 1], [187, 17, 1], [112, 48, 1], [142, 15, 1], [172, 6, 1]]) p.rect(x, y, n, n, foam).dot(x + n - 1, y + n - 1, pale).dot(x, y, n > 2 ? p.get(x - 1, y - 1) : foam);

  // The near rows, over the foot of it all.
  p.rect(0, 101, w, h, blue).rect(0, 101, w, 1, '#5a92c0');
  row(101, 14, 73, 40, blue, '#5a92c0', foam, ink);
  p.rect(0, 112, w, h, navy).rect(0, 112, w, 1, '#2b629a');
  row(112, 11, 62, 12, navy, '#2b629a', foam, ink);
  return p;
};
