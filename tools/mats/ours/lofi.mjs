// Our own: a wet afternoon, a record, and a tabby who has watched it go round four hundred times.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A grey tabby with its chin on a record player, watching the record turn while it rains on the hills.';

const wall = '#d1d5cd', sage = shades('#92ab94'), cream = '#f4f2e7', slate = '#495364', olive = shades('#8f8c7a'), ink = '#2b3240', fur1 = '#8b93a0', fur2 = '#6f7886', pale = '#dfe0da', clay = shades('#c08a6c'), glow = '#f7e6b8';
const dim = { [fur1]: '#767e8c', [slate]: '#3c4554', [pale]: '#c3c7c6' };

/** A piece of cat: a shape, its markings, the shade along its foot, and a line round it. */
function fur(p, draw, marks, dx = 1, dy = 3) {
  const l = p.layer(), q = p.layer(); draw(l); marks?.(q);
  l.put(q, 0, 0, { only: (x, y) => l.has(x, y) });
  const was = l.layer().put(l);
  l.each((c, x, y) => (was.has(x + dx, y + dy) ? c : dim[c] ?? c)).outline(ink);
  p.put(l); return l;
}

export default (w, h) => {
  const p = new Pic(w, h, wall);
  for (let x = 4; x < w; x += 8) p.rect(x, 0, 1, 90, '#c6ccc2');

  // Outside: hills one behind the other, roofs, and rain in front of them.
  const out = p.layer().all(bands(['#b9c4be', '#c5cdc6', '#d3d8d0'], (x, y) => y / 46, { soft: 0.6 }));
  hills(out, 36, 9, 40, '#a9b9ae', 6); hills(out, 46, 8, 30, '#93a89a', 3); hills(out, 57, 6, 34, '#7b9384', 8);
  for (const [x, y, n] of [[52, 58, 17], [84, 63, 20], [142, 60, 18], [176, 57, 15], [205, 62, 20]]) { out.rect(x, y, n, 20, '#c9cdc0').rect(x, y, 3, 20, cream).poly([[x - 3, y], [x + 3, y - 8], [x + n - 3, y - 8], [x + n + 3, y]], '#5c6c75').rect(x + n - 7, y + 4, 4, 4, glow); }
  for (let i = 0; i < 120; i++) { const x = hash(i, 1, 6, 6) * 230 + 20, y = hash(i, 2, 6, 6) * 72, n = 3 + (i % 3) * 2; out.line([[x, y], [x - n * 0.4, y + n]], i % 3 ? '#dfe4dd' : '#a3b2ab'); }

  // The window: a wide frame, three panes, and drops that run down the glass.
  part(p, (l) => l.rect(34, 2, 194, 78, cream), ink);
  const panes = [[39, 56], [99, 64], [167, 56]], glass = (x, y) => y > 6 && y < 76 && panes.some(([a, n]) => x >= a && x < a + n);
  for (const [a, n] of panes) p.rect(a - 1, 6, n + 2, 72, ink);
  p.put(out, 0, 0, { only: glass });
  for (const [x, y, n] of [[46, 14, 16], [61, 30, 9], [80, 10, 22], [108, 20, 12], [124, 8, 9], [149, 14, 20], [176, 26, 11], [190, 9, 14], [214, 18, 18]]) { p.rect(x, y, 1, n, '#e8ece4').rect(x, y + n, 2, 3, cream).dot(x + 1, y + n + 2, '#a3b2ab'); }
  for (const [a, n] of panes) p.rect(a, 7, n, 1, slate);

  // Curtains.
  for (const [x, s] of [[14, 1], [246, -1]]) { part(p, (l) => l.blob([[x - s * 6, -4], [x + s * 26, -4], [x + s * 23, 24], [x + s * 9, 52], [x + s * 13, 90], [x - s * 7, 90]], sage[4]), ink); for (const k of [0, 6, 12, 18]) p.curve([[x + s * k, 0], [x + s * (k * 0.9), 26], [x + s * (k * 0.34 + 1), 52], [x + s * (k * 0.5), 84]], k % 12 ? sage[5] : sage[2], 2); p.rect(Math.min(x - s * 6, x + s * 9), 50, 16, 3, clay[4]); }
  p.rect(0, 0, w, 3, olive[2]).rect(0, 0, w, 1, olive[5]);

  // The sideboard, with the records in it.
  p.rect(0, 84, w, 9, olive[5]).rect(0, 84, w, 1, ink).rect(0, 85, w, 1, olive[6]).rect(0, 92, w, 1, ink).rect(0, 93, w, 22, olive[3]).rect(0, 93, w, 2, olive[1]);
  for (const [a, b] of [[8, 84], [92, 168], [176, 252]]) {
    p.rect(a, 98, b - a, 17, ink);
    for (let x = a + 1, i = 0; x < b - 1; i++) { const n = 2 + Math.floor(hash(i, a, 3, 3) * 3), top = 100 + Math.floor(hash(i, a, 4, 3) * 3), c = [slate, sage[4], cream, clay[4], olive[4], sage[2], '#a9b9ae'][Math.floor(hash(i, a, 5, 3) * 7)]; if (hash(i, a, 6, 3) > 0.08) p.rect(x, top, Math.min(n, b - 1 - x), 15, c); x += n + (i % 2); }
  }
  // The record player: a box, the mat, the disc with a light on it, and the arm.
  p.rect(46, 91, 78, 2, olive[3]);
  part(p, (l) => l.poly([[54, 58], [116, 58], [122, 84], [44, 84]], clay[5]).rect(44, 84, 79, 7, clay[3]).rect(44, 84, 79, 1, clay[6]).rect(50, 87, 5, 2, glow), ink);
  part(p, (l) => l.oval(80, 71, 28, 10, '#232936').rect(52, 72, 57, 1, '#232936'), ink);
  p.poly([[80, 71], [57, 65], [65, 62]], slate).poly([[80, 71], [102, 78], [94, 80]], slate);
  for (const [a, b] of [[24, 8], [19, 6]]) p.ring(80, 71, a, b, '#39424f');
  p.oval(80, 71, 10, 3.4, sage[5]).oval(80, 71, 10, 3.4, (x, y) => (y > 71 ? sage[3] : null)).rect(80, 70, 1, 2, ink);
  part(p, (l) => l.oval(111, 63, 3.4, 2, pale).line([[111, 63], [104, 66], [93, 75]], cream, 2).rect(90, 74, 4, 3, clay[1]), ink);

  // The tabby: tail round the cup, the long back, a hind leg, then the paws and the chin on the box.
  const bars = (list) => (q) => { for (const [x, y, u, v, n = 3] of list) q.curve([[x, y], [(x + u) / 2 + 2, (y + v) / 2], [u, v]], slate, [n, 1]); };
  part(p, (l) => l.rect(226, 73, 13, 16, cream).rect(236, 73, 3, 16, pale).ring(241, 80, 3, 4, cream, 0, 2).rect(226, 77, 13, 2, sage[3]), ink);
  p.curve([[230, 69], [228, 65], [232, 61], [230, 56]], cream).curve([[235, 70], [237, 66], [234, 62], [236, 58]], cream);
  fur(p, (l) => l.blob([[122, 78], [128, 62], [144, 52], [166, 48], [188, 53], [202, 66], [206, 80], [202, 90], [150, 91], [126, 90]], fur1),
    bars([[144, 50, 146, 66, 4], [155, 47, 158, 64, 5], [167, 46, 171, 64, 5], [180, 48, 184, 64, 5], [192, 54, 194, 68, 4]]));
  fur(p, (l) => l.blob([[170, 90], [168, 76], [178, 66], [194, 68], [204, 80], [202, 91]], fur1).oval(172, 89, 9, 3, fur1), bars([[182, 68, 176, 77, 4], [194, 70, 187, 80, 4], [203, 78, 194, 85, 3]]));
  fur(p, (l) => l.curve([[200, 86], [214, 90], [228, 91], [240, 87], [243, 78]], fur1, [9, 8, 8, 7, 6]), (q) => { for (const x of [209, 218, 227]) q.rect(x, 80, 4, 16, slate); q.rect(236, 74, 12, 10, slate); });
  fur(p, (l) => l.blob([[122, 90], [122, 82], [140, 80], [160, 84], [160, 91]], fur1).oval(124, 88, 6, 3.4, pale), bars([[136, 80, 137, 91, 3], [146, 80, 147, 91, 3]]));
  const X = 130, Y = 65;
  fur(p, (l) => l.poly([[111, 66], [113, 43], [127, 54]], fur1).poly([[149, 66], [147, 43], [133, 54]], fur1).blob([[X, 51], [118, 54], [109, 65], [111, 75], [120, 81], [X, 82], [140, 81], [149, 75], [151, 65], [142, 54]], fur1),
    (q) => { q.oval(X, 77, 10, 6, pale); for (const s of [-1, 1]) { q.line([[X + s * 4, 50], [X + s * 3, 59]], slate, 2).line([[X + s * 21, 66], [X + s * 13, 68]], slate, 2).line([[X + s * 21, 72], [X + s * 14, 72]], slate, 2).oval(X + s * 9, 64, 6, 5, pale); } q.rect(X, 50, 1, 8, slate); });
  for (const s of [-1, 1]) p.poly([[X + s * 16, 57], [X + s * 15, 48], [X + s * 8, 55]], clay[5]);
  // Its eyes are on the record.
  for (const x of [X - 9, X + 9]) p.oval(x, 65, 4, 3, ink).oval(x, 65, 3, 2, glow).rect(x - 3, 65, 2, 3, ink).rect(x - 4, 62, 9, 1, ink);
  p.rect(X - 1, 72, 3, 1, clay[3]).dot(X, 73, clay[3]).dots([[X, 74], [X - 1, 75], [X - 2, 75], [X + 1, 75], [X + 2, 75]], ink);
  for (const s of [-1, 1]) p.line([[X + s * 12, 75], [X + s * 27, 73]], cream).line([[X + s * 12, 77], [X + s * 26, 79]], cream);

  // A sleeve left out, and a lamp.
  part(p, (l) => l.rect(8, 64, 26, 26, sage[2]).rect(8, 64, 2, 26, sage[1]).oval(22, 77, 8, 8, glow).rect(10, 80, 24, 10, slate).poly([[10, 80], [18, 74], [26, 80]], slate).poly([[20, 81], [28, 76], [34, 80], [34, 82]], slate), ink);
  return p;
};
