// Our own: a sunbird meets a bird of paradise and is not sure which of them is the bird.
import { Pic, bands, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A sunbird with a raised crest stares at a bird of paradise flower that seems to be staring back.';

const pink = '#f7a4a5', hot = '#e93878', sage = '#9aa689', mint = '#bac6a6', plum = '#784975', ink = '#3a2140', cream = '#ffeade', gold = '#f7c46c';
const L = ['#46594f', '#62786a', '#7e917a', sage, mint, '#d9e2c4'], H = ['#8f1f56', '#bd2767', hot, '#f86f97', '#ffaab9'], V = ['#4c2c56', '#613a68', plum, '#9a68a0', '#c39ac6'];
const { cos, sin } = Math;

/** Points of a long pointed petal from (x, y), at an angle, `n` long and `b` wide. */
const spear = (x, y, a, n, b, bend = 0) => { const at = (u, v) => [x + cos(a) * u - sin(a) * (v + bend * (u / n) ** 2), y + sin(a) * u + cos(a) * (v + bend * (u / n) ** 2)]; return { edge: [...smooth([at(0, -b * 0.25), at(n * 0.35, -b / 2), at(n * 0.7, -b * 0.36), at(n, 0)]), ...smooth([at(n, 0), at(n * 0.7, b * 0.36), at(n * 0.35, b / 2), at(0, b * 0.25)])], under: [...smooth([at(0, 0), at(n * 0.5, 0.3), at(n, 0)]), ...smooth([at(n, 0), at(n * 0.7, b * 0.36), at(n * 0.35, b / 2), at(0, b * 0.25)])], rib: smooth([at(n * 0.08, 0), at(n * 0.5, 0), at(n * 0.92, 0)]) }; };
const petal = (p, s, t, edge = ink) => { part(p, (l) => l.poly(s.edge, t[2]).poly(s.under, t[1]).line(s.rib, t[3]), edge); };

/** The flower: a stem that turns into a beak, and a crest that stands up out of the neck. `f` is 1 when it looks to the right. */
function strelitzia(p, x, y, k, f, foot, lean, tone = { h: H, v: V, l: L, edge: ink }) {
  const X = (u) => x + f * u * k, Y = (v) => y + v * k, turn = (a) => (f > 0 ? a : -Math.PI - a), one = (u, v, a, n, b, t, bend = 0) => petal(p, spear(X(u), Y(v), turn(a), n * k, b * k, f * bend * k), t, tone.edge);
  part(p, (l) => l.line(smooth([[X(-lean), foot], [X(-lean * 0.3), (foot + Y(20)) / 2], [X(-4), Y(12)], [X(4), Y(3)]]), tone.l[2], [9 * k, 8 * k, 8 * k, 11 * k]), tone.edge);
  p.line(smooth([[X(-lean) - 2 * k, foot], [X(-lean * 0.3) - 2 * k, (foot + Y(20)) / 2], [X(-4) - 2 * k, Y(12)]]), tone.l[4], Math.max(1, 2 * k));
  // The crest: long bright ones behind, then the dark arrows, then a bright one in front.
  one(8, 0, -2.2, 40, 10, tone.h, 3); one(26, 0, -1.02, 44, 10, tone.h, -3); one(12, 0, -1.82, 50, 11, tone.h, 2); one(24, 0, -1.3, 50, 11, tone.h);
  for (const [u, a, n] of [[30, -0.52, 42], [20, -0.78, 34]]) { one(u, 0, a, n, 5, tone.v); one(u + cos(a) * n * 0.45, sin(a) * n * 0.45, a, n * 0.62, 11, tone.v); }
  one(17, 1, -1.52, 46, 11, tone.h);
  // The beak.
  part(p, (l) => l.poly([...smooth([[X(-8), Y(8)], [X(-3), Y(-2)], [X(12), Y(-5)], [X(34), Y(-3)], [X(62), Y(-3)], [X(92), Y(-9)]]), ...smooth([[X(92), Y(-9)], [X(66), Y(4)], [X(36), Y(11)], [X(10), Y(14)], [X(-6), Y(15)]])], (i, j) => { const u = ((i - x) * f) / k, v = (j - y) / k; return v > 8 - u * 0.09 ? tone.l[1] : v > 4 - u * 0.09 ? tone.l[2] : tone.l[3]; }), tone.edge);
  p.line(smooth([[X(1), Y(-2)], [X(14), Y(-3.4)], [X(34), Y(-1.4)], [X(62), Y(-1.4)], [X(88), Y(-7.4)]]), tone.h[2], k > 0.6 ? 2 : 1);
}
/** A paddle of a leaf on its stalk, with a pale rib and slits where the wind has been. */
function paddle(p, x, y, a, n, b, t = L, edge = ink) {
  const at = (u, v) => [x + cos(a) * u - sin(a) * v, y + sin(a) * u + cos(a) * v];
  part(p, (l) => l.blob([at(0, 0), at(n * 0.2, -b * 0.42), at(n * 0.55, -b * 0.5), at(n * 0.88, -b * 0.26), at(n, 0), at(n * 0.88, b * 0.26), at(n * 0.55, b * 0.5), at(n * 0.2, b * 0.42)], (i, j) => ((j - y) * cos(a) - (i - x) * sin(a) > 0 ? t[1] : t[2])), edge);
  for (let i = 1; i < 7; i++) for (const s of [-1, 1]) p.line([at(n * i * 0.13, 0), at(n * (i * 0.13 + 0.09), s * b * 0.36)], s < 0 ? t[3] : t[2]);
  p.line([at(-n * 0.1, 0), at(n * 0.96, 0)], t[4], n > 50 ? 2 : 1);
}

export default (w, h) => {
  const p = new Pic(w, h, bands(['#f58f9c', pink, pink, '#f9b7b0', '#fccabb', '#fddcc9'], (x, y) => y / 76, { soft: 0.6 }));
  // Evening over a bay: a low sun, a flat mountain, the sea.
  p.oval(150, 46, 17, 17, cream);
  for (const [x, y, n] of [[120, 40, 34], [142, 52, 44], [178, 22, 60], [96, 14, 46]]) p.rect(x, y, n, 1, '#fddcc9').rect(x + 5, y + 1, n - 12, 1, '#f9b7b0');
  p.poly([[96, 74], [120, 62], [134, 58], [140, 50], [196, 49], [204, 57], [222, 62], [262, 70], [262, 78], [96, 78]], '#d391a8').poly([[168, 78], [174, 62], [180, 50], [196, 49], [204, 57], [222, 62], [262, 70], [262, 78]], '#c07f9f');
  hills(p, 73, 3, 26, '#a56b94', 4);
  p.rect(0, 76, w, h, bands(['#e58ba0', '#cf7a9b', '#b0699a', '#9a5a90'], (x, y) => (y - 76) / 38, { soft: 0.6 }));
  for (const [x, y, n] of [[138, 78, 26], [142, 81, 18], [134, 84, 30], [146, 87, 14], [138, 91, 24], [104, 80, 16], [176, 83, 20], [188, 79, 14], [112, 88, 14], [216, 81, 18], [240, 85, 16]]) p.rect(x, y, n, 1, x > 130 && x < 150 ? cream : '#f9b7b0');

  // The house at the end of the wall: tiles, a window with its shutters open, a lamp just lit.
  part(p, (l) => l.rect(224, 22, 40, 76, '#fddcc9').rect(224, 22, 3, 76, cream).rect(224, 22, 40, 5, '#e8a5a8'), ink);
  part(p, (l) => { l.poly([[214, 22], [226, 6], [264, 6], [264, 22]], H[1]); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = 226 - j * 4 + i * 8, y = 6 + j * 5; l.line([[x, y], [x - 3, y + 4]], H[0]).line([[x + 2, y], [x - 1, y + 4]], H[3]); } l.rect(213, 21, 52, 3, H[2]).rect(213, 23, 52, 1, H[0]); }, ink);
  part(p, (l) => l.rect(238, 36, 16, 26, V[1]).rect(240, 38, 12, 22, gold).rect(245, 38, 2, 22, V[1]).rect(240, 48, 12, 1, V[1]).rect(240, 38, 12, 3, cream), ink);
  for (const x of [230, 255]) { part(p, (l) => l.rect(x, 35, 7, 28, L[2]), ink); for (let y = 38; y < 62; y += 3) p.rect(x + 1, y, 5, 1, L[1]).rect(x + 1, y - 1, 5, 1, L[4]); }
  part(p, (l) => l.rect(236, 64, 20, 3, '#e8a5a8').rect(236, 64, 20, 1, cream), ink);

  // Leaves behind the flower.
  paddle(p, 6, 86, -1.35, 74, 26); paddle(p, 26, 112, -1.95, 62, 26);

  // The one that is a flower.
  strelitzia(p, 40, 62, 1, 1, 118, 10);

  // A wall to stand on.
  part(p, (l) => l.rect(138, 96, 130, 6, '#fddcc9').rect(138, 96, 130, 2, cream).rect(142, 102, 130, 20, '#e8a5a8').rect(142, 102, 130, 2, '#cf7a9b'), ink);
  for (const [x, y] of [[150, 107], [174, 110], [200, 106], [226, 110], [246, 107]]) p.rect(x, y, 14, 1, '#cf7a9b').rect(x + 13, y - 3, 1, 3, '#cf7a9b');

  // The one that is a bird.
  part(p, (l) => l.poly([[206, 78], [234, 92], [238, 98], [230, 97], [202, 86]], V[1]).line([[208, 81], [233, 95]], V[3]), ink);
  part(p, (l) => l.line([[190, 86], [188, 95]], V[0], 2).line([[197, 86], [197, 95]], V[0], 2).line([[183, 95], [190, 95]], V[0]).line([[192, 95], [199, 95]], V[0]), null);
  for (const [a, n] of [[-1.05, 17], [-1.4, 20], [-1.75, 17]]) petal(p, spear(184, 50, a, n, 6), H);
  part(p, (l) => l.blob([[174, 54], [178, 47], [186, 45], [193, 49], [195, 56], [203, 64], [209, 75], [206, 85], [194, 89], [182, 87], [174, 79], [172, 68], [175, 61]], (x, y) => { const front = x < 183 + (y - 60) * 0.4; return y < 59 ? (y < 50 ? V[4] : V[3]) : front && y < 65 ? V[2] : front && y < 73 ? hot : front || y > 82 ? (y > 84 ? '#e8a5a8' : cream) : V[2]; }), ink);
  p.line([[174, 66], [184, 66]], H[3]).line([[173, 72], [188, 72]], H[1]);
  part(p, (l) => l.blob([[190, 63], [200, 66], [210, 77], [218, 90], [206, 87], [195, 80], [189, 71]], V[1]), ink);
  for (const [a, b] of [[[195, 68], [205, 80]], [[199, 68], [210, 83]], [[193, 72], [202, 83]]]) p.line([a, b], V[3]);
  p.line(smooth([[174, 54], [165, 55], [157, 60], [152, 67]]), ink, [4, 3, 2, 1]).line(smooth([[173, 53], [166, 54], [159, 58]]), V[3]);
  p.oval(181, 53, 3, 3, cream).oval(180, 53, 1.4, 1.4, ink).dot(180, 52, cream);

  // A pot of aloe on the wall, minding its own business.
  for (const [u, v] of [[-10, -9], [9, -10], [-6, -15], [6, -16], [0, -19]]) part(p, (l) => l.line([[249, 84], [249 + u * 0.5, 84 + v * 0.7], [249 + u, 84 + v]], u < 0 ? L[4] : L[2], [5, 4, 1]), ink);
  part(p, (l) => l.poly([[242, 84], [256, 84], [254, 95], [244, 95]], (x) => (x < 246 ? H[3] : x > 251 ? H[1] : H[2])).rect(241, 83, 17, 3, H[3]), ink);

  // Near leaves along the bottom left.
  paddle(p, 84, 122, -0.55, 52, 20, [L[0], L[0], L[1], L[2], L[3]]); paddle(p, 60, 120, -2.6, 58, 22, [L[0], L[0], L[1], L[2], L[3]]);
  return p;
};
