// Our own: a worn old print of a small boat, and of what is under it.
import { Pic, bands, hash, noise, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A man in a small boat fishing, and the giant octopus far below who is tying an old boot to his line.';

const paper = '#d8c5a0', pale = '#efe3c6', stain = '#c4ae86', brown = '#8a7c60', ink = '#0f2a26', rust = '#a8512f';
const sea = ['#86a68c', '#5d8b76', '#3f7363', '#2f6456', '#23564a', '#1b463d', '#143630'], skin = shades('#a8936a');

/** An arm with suckers along one side. `wide` is its width at the root, `side` 1 or -1 where the suckers sit. */
function arm(p, points, wide, side) {
  const path = smooth(points, false, 12), n = path.length, at = (t) => wide * (1 - t) ** 0.8 + 2;
  const l = part(p, (q) => {
    q.line(path, skin[2], [at(0), at(0.25), at(0.5), at(0.75), at(1)]);
    q.line(path.map(([x, y]) => [x - 0.6, y - 1]), skin[4], [at(0) - 3, at(0.25) - 2.5, at(0.5) - 2, at(0.75) - 1.6, 1.2]);
  }, ink);
  for (let i = 2, far = 0; i < n - 2; i++) {
    const [x, y] = path[i], [u, v] = path[i + 1], d = Math.hypot(u - x, v - y) || 1, w = at(i / n); far += d;
    if (far < w * 0.55 + 2) continue; far = 0;
    const a = x - side * ((v - y) / d) * w * 0.3, b = y + side * ((u - x) / d) * w * 0.3;
    if (w > 8) p.oval(a, b, 1.2, 1.2, pale).dot(a, b, skin[2]); else p.dot(a, b, pale);
  }
  return l;
}

export default (w, h) => {
  const p = new Pic(w, h, (x, y) => (noise(x / 16, y / 11, 4) > 0.66 ? stain : noise(x / 22, y / 14, 9) > 0.62 ? pale : paper));
  // An engraver's clouds, and gulls.
  for (const [x, y, n] of [[14, 24, 52], [92, 17, 40]]) {
    part(p, (l) => { for (const [a, b, c] of [[0.2, 4, 5], [0.42, 8, 7], [0.66, 6, 6], [0.84, 3, 4]]) l.oval(x + n * a, y - b, c * n / 44, c * n / 44, pale); l.rect(x + n * 0.1, y - 4, Math.round(n * 0.84), 4, pale); for (let j = y; j < h; j++) for (let i = 0; i < w; i++) l.px[j * w + i] = null; }, brown);
    for (let k = 0; k < 3; k++) p.line([[x + n * [0.3, 0.44, 0.16][k], y - 3 - k * 3], [x + n * [0.86, 0.8, 0.34][k], y - 3 - k * 3]], stain).line([[x + [8, 2, 14][k], y + 3 + k * 3], [x + n - [2, 12, 6][k], y + 3 + k * 3]], brown);
  }
  for (const [x, y] of [[150, 15], [161, 11], [84, 26]]) p.dots([[x, y], [x + 1, y - 1], [x + 2, y - 1], [x + 3, y], [x + 4, y - 1], [x + 5, y - 1], [x + 6, y]], ink);

  // The sea, cut open like a cake.
  const top = (x) => Math.round(38 + 1.6 * Math.sin(x / 7) + Math.sin(x / 17));
  const deep = bands([sea[0], sea[1], sea[2], sea[3], sea[4], sea[4], sea[5], sea[6]], (x, y) => (y - 38) / 74, { soft: 0.6 });
  for (let x = 6; x < w - 6; x++) { for (let y = top(x); y < h - 6; y++) p.dot(x, y, deep); p.dot(x, top(x), ink).dot(x, top(x) + 1, pale); }
  for (let i = 0; i < 30; i++) { const x = 10 + hash(i, 1, 3, 1) * 226, y = 45 + ((i * 13) % 26); p.line([[x, y], [x + 3, y - 1], [x + 6, y], [x + 9, y]], y < 54 ? sea[2] : sea[4]); }
  // Fish on their way out.
  for (const [x, y] of [[214, 62], [224, 58], [226, 67], [236, 63], [205, 57]]) p.oval(x, y, 3, 1.3, sea[0]).dots([[x - 4, y - 1], [x - 5, y - 2], [x - 4, y + 1], [x - 5, y + 2]], sea[0]).dot(x + 2, y, ink);

  // The rocks it lives in.
  part(p, (l) => l.blob([[2, 118], [6, 98], [22, 90], [34, 99], [58, 104], [110, 103], [150, 106], [196, 104], [222, 92], [240, 84], [258, 92], [262, 120]], (x, y) => (noise(x / 7, y / 4, 2) > 0.58 ? sea[4] : sea[5])), ink);

  // The octopus: far arms, body, near arms.
  arm(p, [[70, 88], [44, 92], [22, 78], [18, 60], [28, 52], [34, 60], [28, 65]], 9, 1);
  arm(p, [[100, 90], [128, 82], [142, 92], [160, 88], [168, 96]], 9, 1);
  const body = part(p, (l) => l.blob([[36, 66], [40, 52], [56, 45], [76, 49], [92, 62], [106, 70], [112, 82], [106, 94], [88, 98], [70, 92], [50, 84]], skin[4]), ink);
  const lit = (x, y, u, v, a, b) => ((x - u) / a) ** 2 + ((y - v) / b) ** 2;
  body.each((c, x, y) => (c === ink ? c : lit(x, y, 58, 58, 24, 12) < 1 ? skin[5] : lit(x, y, 66, 62, 38, 22) < 1 ? c : lit(x, y, 70, 65, 42, 29) < 1 ? skin[3] : skin[2]));
  p.put(body);
  for (const [x, y, r] of [[52, 56, 2], [62, 53, 1.4], [59, 63, 2.4], [70, 60, 1.6], [48, 66, 1.4], [70, 70, 1.8], [80, 64, 1.2]]) p.oval(x, y, r, r * 0.8, skin[3]);
  arm(p, [[74, 90], [56, 102], [34, 98], [24, 104], [14, 100]], 11, -1);
  arm(p, [[84, 94], [78, 106], [58, 109], [44, 106]], 10, -1);
  arm(p, [[98, 94], [116, 107], [146, 100], [170, 106], [196, 98], [204, 86], [196, 80], [191, 86]], 13, -1);
  arm(p, [[106, 88], [124, 94], [140, 80], [138, 66], [148, 58], [158, 62]], 11, 1);
  // Its eyes, both on the job.
  for (const [x, y, r] of [[89, 74, 6], [105, 76, 4.4]]) { part(p, (l) => l.oval(x, y, r, r, pale), ink); p.oval(x + r * 0.35, y - 0.5, r * 0.5, 1, ink).poly([[x - r, y - r - 1], [x + r, y - r - 1], [x + r, y - r * 0.3], [x - r, y - r * 0.55]], (u, v) => (p.get(u, v) === pale ? skin[3] : null)); p.line([[x - r, y - r * 0.5], [x + r, y - r * 0.3]], ink); }

  // What he has given them so far.
  const boot = (x, y, c, flip = 1) => part(p, (l) => l.poly([[x, y], [x + flip * 7, y], [x + flip * 7, y + 7], [x + flip * 14, y + 10], [x + flip * 14, y + 14], [x, y + 14]], c[0]).poly([[x, y], [x + flip * 7, y], [x + flip * 7, y + 1], [x, y + 1]], c[1]).line([[x, y + 14], [x + flip * 14, y + 14]], pale).line([[x + flip * 4, y + 4], [x + flip * 7, y + 4]], pale).line([[x + flip * 4, y + 7], [x + flip * 7, y + 7]], pale), ink);
  boot(212, 82, ['#7a4a33', rust]);
  boot(252, 74, [skin[2], skin[4]], -1);
  part(p, (l) => l.oval(230, 98, 7, 5, skin[3]).oval(229, 96, 4, 2, skin[5]).line([[236, 97], [241, 93]], skin[3], 2).rect(227, 92, 6, 1, skin[5]).ring(230, 91, 5, 4, skin[2]), ink);

  // The boat.
  part(p, (l) => {
    l.blob([[166, 31], [171, 34], [188, 35], [206, 34], [212, 30], [209, 39], [202, 43], [176, 43], [169, 38]], (x, y) => (y > 39 ? '#6f3a24' : rust)).line([[167, 32], [172, 35], [188, 36], [206, 35], [211, 32]], pale);
  }, ink);
  part(p, (l) => l.poly([[184, 24], [192, 24], [194, 35], [182, 35]], sea[3]).poly([[184, 24], [187, 24], [185, 35], [182, 35]], sea[1]).rect(185, 18, 6, 6, pale).rect(184, 22, 6, 4, stain).rect(183, 20, 1, 2, pale).rect(183, 17, 10, 1, rust).rect(185, 14, 6, 3, rust).line([[184, 27], [177, 29]], sea[1], 2), ink);
  p.dot(185, 20, ink).curve([[181, 32], [172, 24], [163, 19], [156, 19]], ink);
  p.line([[156, 19], [156, 66]], (x, y) => (y < 38 ? ink : pale));
  for (let x = 160; x < 218; x++) if ((x * 7) % 11 > 2) p.dot(x, top(x) + 4 + (x % 2), pale);
  // The next one, with the tip of the arm that has just made a neat bow.
  boot(152, 66, ['#7a4a33', rust]);
  p.ring(152, 63, 3, 2, pale).ring(160, 63, 3, 2, pale);

  // Wear: folds where the ink has gone, a torn edge, the ring of a mug.
  for (const x of [130]) for (let y = 0; y < h; y++) { if (hash(x, y >> 1, 5, 1) > 0.35) p.dot(x, y, y % 5 ? stain : pale); if (hash(x, y >> 1, 6, 1) > 0.8) p.dot(x + 1, y, paper); }
  for (let x = 0; x < w; x++) if (hash(x >> 1, 57, 5, 2) > 0.55) p.dot(x, 57, stain);
  p.ring(238, 16, 13, 13, brown).ring(238, 16, 12, 12, (x, y) => (x < 236 || y < 12 ? brown : null));
  for (let x = 0; x < w; x++) { const a = Math.round(noise(x / 5, 1, 8) * 3 - 0.6), b = Math.round(noise(x / 5, 7, 8) * 3 - 0.6); for (let j = 0; j < a; j++) p.dot(x, j, ink); for (let j = 0; j < b; j++) p.dot(x, h - 1 - j, ink); }
  for (let y = 0; y < h; y++) { const a = Math.round(noise(y / 5, 3, 8) * 3 - 0.6), b = Math.round(noise(y / 5, 5, 8) * 3 - 0.6); for (let j = 0; j < a; j++) p.dot(j, y, ink); for (let j = 0; j < b; j++) p.dot(w - 1 - j, y, ink); }
  return p;
};
