// Our own: where the missing keycaps go. The kitten is looking at us while it does it.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A grey kitten at night, calmly pushing the caps of a keyboard off the edge of the desk one by one.';

const night = '#262425', soot = '#454243', brown = '#77514c', pink = '#d98f86', ink = '#141213', rosy = shades('#d98f86'), coal = shades('#5c585a'), coat = '#94908f', bib = '#cfc8c5', cream = '#f0ded6', wood = shades('#77514c');
const dim = { [coat]: '#74706f', [bib]: '#ada5a3' };

/** A piece of kitten: a shape, its markings, the shade on its far side, and a line round it. */
function fur(p, draw, marks, dx = -3, dy = 3) {
  const l = p.layer(), q = p.layer(); draw(l); marks?.(q);
  l.put(q, 0, 0, { only: (x, y) => l.has(x, y) });
  const was = l.layer().put(l);
  l.each((c, x, y) => (was.has(x - dx, y + dy) ? c : dim[c] ?? c)).outline(ink);
  p.put(l); return l;
}
/** A keycap turning over in the air: its top and two of its sides. */
function cap(p, x, y, n, turn, tone) {
  const at = (a, r) => [x + r * Math.cos(turn + a), y + r * Math.sin(turn + a)], q = Math.PI / 4;
  part(p, (l) => { const foot = [q, 3 * q, 5 * q, 7 * q].map((a) => at(a, n)), top = [q, 3 * q, 5 * q, 7 * q].map((a) => { const [u, v] = at(a, n * 0.62); return [u - n * 0.12, v - n * 0.3]; });
    l.poly(foot, tone[2]); for (const i of [0, 1, 2, 3]) l.poly([foot[i], foot[(i + 1) % 4], top[(i + 1) % 4], top[i]], tone[[2, 3, 4, 1][i]]); l.poly(top, tone[5]); }, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([night, '#2b2829', '#302c2d'], (x, y) => y / 95, { soft: 0.5 }));
  // Paper on the wall, a pattern of small crosses, and a window with the moon in it.
  for (let j = 0; j < 7; j++) for (let i = 0; i < 20; i++) { const x = 6 + i * 14 + (j % 2) * 7, y = 6 + j * 13; p.dots([[x, y], [x + 1, y - 1], [x + 1, y + 1], [x + 2, y]], '#373334'); }
  part(p, (l) => l.rect(208, 5, 46, 52, wood[3]).rect(208, 5, 46, 1, wood[5]).rect(205, 57, 52, 4, wood[4]).rect(205, 57, 52, 1, rosy[4]), ink);
  p.rect(212, 9, 38, 44, bands(['#3b3140', '#51404a', '#6b4d51'], (x, y) => (y - 9) / 44, { soft: 0.6 }));
  const pane = (x, y) => x > 211 && x < 250 && y > 8 && y < 53;
  const sky = p.layer(); stars(sky, 260, [cream, cream, pink], 3, pane); sky.oval(233, 24, 9, 9, cream).oval(229, 21, 8, 8, '#51404a'); p.put(sky, 0, 0, { only: pane });
  p.rect(230, 9, 2, 44, wood[3]).rect(212, 34, 38, 2, wood[3]);

  // The lamp and its light.
  p.poly([[58, 30], [84, 30], [134, 92], [10, 92]], (x, y) => { const e = Math.abs(x - 71 - (y - 30) * 0.02) / (13 + (y - 30) * 0.8); return e < 0.8 ? mix(p.get(x, y), pink, 0.2) : (x + y) % 2 ? mix(p.get(x, y), pink, 0.2) : null; });
  part(p, (l) => l.line([[14, 88], [10, 54], [38, 18], [62, 16]], coal[4], 3), ink);
  part(p, (l) => l.oval(16, 88, 13, 3, coal[3]).oval(10, 54, 3, 3, pink).oval(38, 18, 3, 3, pink), ink);
  part(p, (l) => l.blob([[56, 29], [60, 18], [66, 10], [76, 10], [82, 18], [86, 29]], (x) => (x < 65 ? rosy[5] : x > 78 ? rosy[3] : pink)).rect(55, 28, 32, 2, rosy[2]), ink);
  p.rect(60, 31, 22, 2, cream);

  // The desk, which stops short of the right side.
  part(p, (l) => l.rect(-2, 90, 214, 9, wood[4]).rect(-2, 90, 214, 2, wood[5]).rect(208, 90, 4, 9, wood[2]).rect(-2, 99, 206, 20, wood[2]).rect(-2, 99, 206, 2, wood[1]), ink);
  for (const x of [14, 84, 154]) { part(p, (l) => l.rect(x, 103, 40, 14, wood[3]).rect(x, 103, 40, 1, wood[4]), ink); p.rect(x + 16, 108, 8, 2, pink); }
  p.rect(20, 92, 92, 2, wood[2]);

  // The keyboard, in rows from the back to the front, with gaps.
  part(p, (l) => l.poly([[28, 66], [116, 66], [126, 88], [18, 88]], coal[2]).rect(18, 88, 108, 4, coal[1]), ink);
  const gone = [6, 11, 12, 19, 24, 25, 38, 39, 40, 53];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 14; i++) {
    const y = 68 + j * 5, L = 30 - j * 2.4, W = (116 - 2 - L + j * 2.2) / 14, x = Math.round(L + i * W), n = Math.round(L + (i + 1) * W) - x - 1, k = j * 14 + i;
    if (j === 3 && i > 3 && i < 10) { if (i === 4) p.rect(x, y, Math.round(W * 6) - 1, 4, rosy[3]).rect(x, y, Math.round(W * 6) - 1, 2, pink); continue; }
    if (gone.includes(k)) { p.rect(x, y, n, 4, ink).rect(x + 2, y + 1, 2, 2, rosy[2]); continue; }
    const t = i === 0 || i === 13 ? rosy : (i + j * 3) % 9 === 4 ? shades(brown) : coal; p.rect(x, y, n, 4, t[3]).rect(x, y, n, 3, t === coal ? t[5] : t[4]).rect(x, y, n, 1, t[6]);
  }

  // The kitten: a tail that is enjoying this, a small body, and one long arm.
  fur(p, (l) => l.curve([[144, 86], [130, 82], [124, 68], [131, 56], [126, 44]], coat, [9, 8, 7, 6, 4]));
  fur(p, (l) => l.blob([[166, 48], [150, 60], [140, 76], [141, 89], [184, 90], [186, 74], [182, 58]], coat), (q) => q.oval(176, 68, 9, 15, bib));
  p.curve([[146, 88], [148, 78], [156, 74], [163, 80], [162, 88]], ink);
  fur(p, (l) => l.oval(158, 88, 9, 4, coat), null, -1, 2);
  fur(p, (l) => l.curve([[172, 70], [173, 80], [173, 88]], coat, [11, 9, 9]), (q) => q.rect(160, 84, 26, 8, bib), -2, 1);
  fur(p, (l) => l.curve([[178, 66], [188, 76], [203, 82]], coat, [12, 9, 9]), (q) => q.oval(204, 83, 6, 6, bib), -1, 2);
  p.rect(205, 84, 2, 1, ink).rect(205, 81, 2, 1, ink);
  const X = 168, Y = 42, R = 22, T = (u, v) => [X + R * u, Y + R * v];
  fur(p, (l) => l.poly([T(-0.98, 0), T(-1.08, -1.24), T(-0.18, -0.66)], coat).poly([T(0.98, 0), T(1.08, -1.24), T(0.18, -0.66)], coat).blob([T(0, -0.74), T(-0.62, -0.62), T(-1.02, 0), T(-0.86, 0.5), T(-0.42, 0.74), T(0, 0.8), T(0.42, 0.74), T(0.86, 0.5), T(1.02, 0), T(0.62, -0.62)], coat), (q) => q.oval(...T(0, 0.52), 9, 6, bib), -2, 3);
  for (const s of [-1, 1]) {
    p.poly([T(s * 0.88, -0.44), T(s * 0.94, -0.96), T(s * 0.46, -0.6)], pink);
    const [ex, ey] = T(s * 0.46, 0.1).map(Math.round);
    p.oval(ex, ey, 6, 6, ink).oval(ex, ey, 5, 5, '#e9c98a').oval(ex, ey, 3, 4, ink).rect(ex - 2, ey - 3, 2, 2, cream).dot(ex + 1, ey + 2, cream);
    p.line([T(s * 0.74, 0.46), T(s * 1.4, 0.36)], bib).line([T(s * 0.74, 0.58), T(s * 1.34, 0.7)], bib);
  }
  p.rect(X - 2, Y + 7, 5, 2, pink).rect(X - 1, Y + 9, 3, 1, pink).dot(X - 1, Y + 7, cream).dots([[X, Y + 10], [X - 1, Y + 11], [X - 2, Y + 11], [X - 3, Y + 10], [X + 1, Y + 11], [X + 2, Y + 11], [X + 3, Y + 10]], ink);
  for (const u of [-4, 0, 4]) p.line([[X + u, Y - 14], [X + u * 0.8, Y - 9]], dim[coat]);

  // The caps on their way, and the one that is next.
  cap(p, 217, 82, 9, -0.35, rosy);
  cap(p, 232, 92, 9, 0.5, coal.map((c, i) => coal[Math.min(6, i + 1)]));
  cap(p, 247, 77, 8, 1.1, rosy);
  cap(p, 249, 105, 9, 0.2, rosy);
  cap(p, 222, 110, 8, 0.9, coal.map((c, i) => coal[Math.min(6, i + 1)]));
  for (const [x, y, n] of [[232, 74, 7], [247, 62, 6], [252, 88, 6], [221, 94, 6]]) p.rect(x, y, 1, n, brown).rect(x + 4, y - 2, 1, n, brown);
  return p;
};
