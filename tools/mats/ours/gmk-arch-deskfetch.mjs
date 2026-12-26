// Our own: a desk under a natural stone arch, where the signal is bad and the ceiling is high.
import { Pic, bands, hash, noise, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Somebody typing at a desk beside a huge stone arch at night, with the cable plugged into the rock.';

const { abs, hypot, max, min, round, sin } = Math;
const slate = ['#0e1118', '#14171f', '#1b1f29', '#272d38', '#38404e', '#525b69', '#707681', '#8d8d8e', '#b9bcbd', '#e3e6e4'], teal = ['#1c3339', '#2a4d54', '#3d7275', '#5a9a9a', '#8cc4bf', '#cfeee6'], ink = '#090b10', amber = '#e0a95c', bone = '#e3e6e4';

export default (w, h) => {
  const p = new Pic(w, h, bands([slate[1], slate[1], slate[2], slate[2], slate[3], teal[0], teal[1]], (x, y) => y / 100, { soft: 0.5 }));
  // The Milky Way, leaning across the sky.
  const river = (x, y) => abs((x - 226 + y * 0.95) / 22 + (noise(x / 12, y / 9, 4) - 0.5) * 1.1);
  for (let y = 0; y < 92; y++) for (let x = 0; x < w; x++) { const k = river(x, y), dust = noise(x / 6 + y / 9, y / 5, 9); if (k < 0.42 && dust > 0.4) p.dot(x, y, dust > 0.62 ? teal[2] : teal[1]); else if (k < 0.8) p.dot(x, y, slate[4]); else if (k < 1 && (x + y) % 2) p.dot(x, y, slate[4]); }
  stars(p, 170, [slate[8], slate[9], slate[6]], 31, (x, y) => y < 84);
  stars(p, 400, [slate[9], slate[9], teal[4]], 12, (x, y) => y < 84 && river(x, y) < 0.7);
  // Snowy ground, far hills first.
  const peak = (x, top, foot, left, right, c, seed) => { for (let y = top; y < foot; y++) { const d = y - top, t = d / (foot - top), jag = (k) => (noise(d / 5, seed * 3 + k, seed) - 0.5) * 7 * min(1, t * 5), a = round(x - left * t ** 1.1 + jag(1)), e = round(x + right * t ** 1.1 + jag(2)), spine = x + 4 * sin(d / 6 + seed) * min(1, t * 3) + d * 0.1; for (let u = a; u <= e; u++) { const lit = u < spine, q = lit ? (u - x) + d * left / (foot - top) : (x - u) + d * right / (foot - top), snow = noise(q / 4, d / 9, seed + (lit ? 1 : 2)) > 0.1 + t * 0.5; p.dot(u, y, lit ? (snow ? c[0] : c[1]) : snow ? c[2] : c[3]); } } };
  const cold = [slate[8], slate[5], slate[6], slate[3]];
  peak(38, 58, 96, 46, 44, cold, 4); peak(4, 68, 96, 30, 30, cold, 6); peak(142, 70, 98, 36, 30, cold, 9); peak(196, 64, 98, 40, 40, cold, 12); peak(168, 74, 98, 30, 30, cold, 3);
  // The ground, with the screen's light lying on it.
  for (let x = 0; x < w; x++) { const y = round(93 + 1.6 * sin(x / 14) + 1.2 * sin(x / 5.5)); for (let j = y; j < h; j++) { const d = hypot((x - 40) / 2.3, j - 100) + 3 * noise(x / 6, j / 3, 5); p.dot(x, j, d < 13 ? teal[2] : d < 19 ? teal[1] : d < 26 ? teal[0] : j - y < 2 ? slate[6] : j - y < 9 ? slate[4] : slate[3]); } }
  for (let i = 0; i < 26; i++) { const x = round(hash(i, 1, 6, 1) * w), y = 99 + round(hash(i, 2, 6, 1) * 14), n = 4 + round(hash(i, 3, 6, 1) * 8); for (let k = 0; k < n; k++) p.dot(x + k, y, (u, v) => (teal.includes(p.get(u, v)) ? teal[3] : slate[5])); }

  // The arch, in worn layers.
  const outer = smooth([[82, 120], [88, 96], [92, 72], [102, 48], [118, 30], [142, 18], [170, 13], [200, 17], [228, 26], [264, 30], [280, 60], [280, 120]], true), inner = smooth([[124, 124], [125, 96], [130, 76], [141, 60], [158, 49], [178, 46], [198, 53], [211, 70], [217, 94], [218, 124]], true);
  const hole = p.layer().poly(inner, ink), rock = p.layer().poly(outer, slate[3]);
  rock.px = rock.px.map((c, i) => (hole.px[i] ? null : c)); rock.outline(ink);
  rock.each((c, x, y) => {
    if (c === ink) return c;
    const bend = y + 0.004 * (x - 170) ** 2 + 5 * noise(x / 15, y / 20, 3), layer = noise(bend / 4.2, x / 90, 12), under = hole.has(x, min(h - 1, y + 5)) || hole.has(max(0, x - 5), y), top = !rock.has(x - 1, y - 4) || !rock.has(x - 4, y - 1);
    if (under) return layer > 0.5 ? slate[1] : slate[0];
    if (x < 122 && y > 58 && hypot(x - 60, (y - 84) * 1.2) < 52 + 4 * noise(y / 4, 2, 2)) return layer > 0.58 ? teal[2] : layer > 0.36 ? teal[1] : teal[0];
    return top ? (layer > 0.45 ? slate[6] : slate[5]) : layer > 0.62 ? slate[4] : layer > 0.36 ? slate[3] : slate[2];
  });
  p.put(rock);

  // The desk, seen over the shoulder of whoever is sitting at it.
  for (let y = 40; y < 96; y++) for (let x = 0; x < 88; x++) { const d = hypot(x - 38, (y - 68) * 1.2); if (d > 30 && d < 37 && (x + y) % 2 && p.get(x, y) !== slate[8]) p.dot(x, y, teal[1]); }
  part(p, (l) => l.rect(8, 88, 4, 22, slate[5]).rect(70, 88, 4, 22, slate[4]).rect(4, 85, 76, 4, slate[6]).rect(4, 85, 76, 1, teal[4]), ink);
  part(p, (l) => l.rect(34, 80, 8, 5, slate[4]).rect(28, 84, 20, 1, slate[5]).rect(10, 46, 56, 34, slate[2]).rect(10, 46, 56, 1, slate[5]).rect(12, 48, 52, 29, teal[0]), ink);
  // Lines of work on the screen. They say nothing.
  for (const [y, list] of [[51, [[15, 3, 4], [20, 9, 5]]], [54, [[15, 14, 3], [31, 6, 2]]], [57, [[15, 8, 3], [25, 12, 3]]], [60, [[15, 5, 2], [22, 9, 3]]], [63, [[15, 17, 3]]], [66, [[15, 7, 3], [24, 5, 2]]], [69, [[15, 3, 4], [20, 6, 5]]], [72, [[15, 3, 4], [19, 2, 5]]]]) for (const [x, n, c] of list) p.rect(x, y, n, 1, teal[c]);
  for (const [i, n] of [5, 9, 7, 13, 10, 15, 12].entries()) p.rect(44 + i * 2, 63 - n + 4, 2, n - 3, i % 2 ? teal[2] : teal[3]);
  // The machine beside it, a mug, a lamp.
  part(p, (l) => l.rect(68, 62, 12, 23, slate[3]).rect(68, 62, 3, 23, slate[5]).rect(73, 65, 5, 1, slate[1]).rect(73, 67, 5, 1, slate[1]).oval(75, 75, 2.4, 2.4, teal[3]).rect(75, 81, 1, 1, teal[5]), ink);
  part(p, (l) => l.rect(7, 78, 6, 7, amber).rect(7, 78, 2, 7, '#f0cb8c'), ink);
  p.curve([[9, 75], [11, 71], [8, 67]], slate[7]);
  // Chair and shoulders, edged with the light.
  part(p, (l) => l.rect(44, 104, 3, 6, slate[4]).rect(36, 109, 19, 2, slate[4]), ink);
  part(p, (l) => l.blob([[29, 104], [28, 90], [32, 82], [39, 79], [51, 79], [58, 82], [62, 90], [61, 104]], slate[4]), teal[3]);
  part(p, (l) => l.oval(45, 72, 7, 8, '#3a2f33').rect(38, 76, 14, 4, slate[5]), teal[4]);
  part(p, (l) => l.ring(45, 71, 8, 9, slate[7]).rect(35, 69, 4, 7, amber).rect(51, 69, 4, 7, amber).each((c, x, y) => (y > 77 || (y > 70 && c === slate[7]) ? null : c)), ink);
  part(p, (l) => l.rect(32, 91, 27, 16, slate[2]).rect(32, 91, 27, 2, slate[5]).rect(35, 96, 21, 1, slate[4]).rect(35, 100, 21, 1, slate[4]), ink);

  // The cable, and the socket nobody can explain.
  p.curve([[74, 84], [80, 92], [78, 104], [90, 109], [100, 104], [104, 95]], ink, 2).curve([[74, 84], [80, 92], [78, 104], [90, 109], [100, 104], [104, 95]], amber);
  part(p, (l) => l.rect(99, 84, 11, 11, slate[9]).rect(99, 84, 11, 1, '#ffffff').rect(102, 90, 5, 5, slate[2]).rect(102, 87, 1, 2, ink).rect(106, 87, 1, 2, ink), ink);

  // Snow on the arch, and an aerial, for what good it does.
  for (const [x, y, n] of [[132, 23, 22], [178, 15, 30], [222, 27, 34]]) part(p, (l) => l.blob([[x, y], [x + n * 0.2, y - 3], [x + n * 0.7, y - 3], [x + n, y + 1], [x + n * 0.7, y + 2], [x + n * 0.45, y + 4], [x + n * 0.2, y + 2]], slate[9]).each((c, u, v) => (v > y + 1 ? slate[8] : c)), ink);
  part(p, (l) => l.rect(164, 2, 1, 14, slate[7]).line([[160, 15], [164, 9], [168, 15]], slate[7]), ink);
  p.rect(163, 1, 3, 2, amber); for (const s of [-1, 1]) p.curve([[164 + s * 5, 0], [164 + s * 6, 2], [164 + s * 5, 5]], amber).curve([[164 + s * 9, 0], [164 + s * 10, 3], [164 + s * 8, 7]], teal[3]);

  // A marmot, up past its bedtime because of the light.
  const fur = ['#43383a', '#66554f', '#8a7566', '#b39c86'];
  p.oval(172, 109, 14, 2, slate[1]);
  part(p, (l) => l.blob([[180, 108], [188, 106], [192, 109], [184, 111]], fur[0]), ink);
  const pet = part(p, (l) => l.blob([[162, 109], [160, 98], [162, 88], [167, 82], [175, 82], [181, 90], [184, 101], [181, 109]], fur[1]), ink);
  pet.each((c, x, y) => (c === ink ? c : x < 162 ? teal[3] : x < 171 && y > 90 ? fur[3] : x > 179 ? fur[0] : c)); p.put(pet);
  part(p, (l) => l.blob([[157, 82], [160, 76], [167, 73], [174, 76], [176, 83], [171, 88], [162, 88]], fur[2]).each((c, x, y) => (x > 172 ? fur[1] : y > 84 && x < 166 ? fur[3] : c)).oval(172, 75, 1.6, 1.6, fur[0]), ink);
  p.rect(156, 81, 3, 2, ink).rect(163, 79, 2, 2, ink).dot(163, 79, teal[5]).rect(159, 87, 2, 2, bone);
  part(p, (l) => l.line([[165, 95], [160, 98]], fur[1], 3), ink);
  return p;
};
