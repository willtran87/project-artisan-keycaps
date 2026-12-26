// Our own: the first train of the day, at a station with a cockerel on its wall.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An underground platform in the early morning, with a great cockerel and a sunrise in broken tile.';

const teal = shades('#018f9a'), blue = shades('#024598'), red = shades('#d00723'), mustard = shades('#d6b046'), sand = shades('#d9cfb6'), cream = '#f4ecd6', ink = '#0a1430', grout = '#0b1836', skin = ['#e0b08c', '#a86f4e'];
const FAMILY = [teal, blue, red, mustard, sand];

/** The picture on the wall before it is broken up. */
function sketch(w, h) {
  const p = new Pic(w, h, bands([blue[3], blue[4]], (x, y) => y / 74, { soft: 0 }));
  // A sun with rays, coming up over two hills.
  const sx = 170, sy = 60;
  p.all((x, y) => { const a = Math.atan2(sy - y, x - sx), d = Math.hypot(x - sx, y - sy); return y > sy ? null : d < 25 ? mustard[4] : d < 32 ? sand[5] : Math.floor((a / Math.PI) * 13 + 0.5) % 2 ? teal[4] : null; });
  p.poly([[0, 80], [0, 62], [40, 68], [96, 66], [130, 54], [168, 60], [206, 48], [262, 62], [262, 80]], teal[3]);
  // The tail, plume by plume, then the bird.
  for (const [pts, c, n] of [[[[80, 52], [86, 20], [102, 7], [118, 8], [129, 22]], mustard[4], 10], [[[82, 54], [92, 30], [106, 20], [119, 25], [126, 42]], teal[5], 9], [[[84, 56], [96, 42], [108, 36], [116, 44], [118, 58]], red[4], 9], [[[84, 60], [96, 54], [104, 54], [108, 66]], mustard[4], 7]]) p.line(smooth(pts), c, [n, n, n * 0.9, 1]);
  p.blob([[30, 42], [40, 32], [48, 42], [66, 50], [84, 46], [94, 54], [86, 68], [66, 74], [44, 70], [32, 58]], red[4]);
  p.blob([[58, 54], [74, 50], [92, 56], [82, 65], [64, 65]], teal[4]);
  p.blob([[27, 28], [32, 18], [44, 18], [52, 30], [58, 47], [46, 55], [32, 52], [28, 40]], mustard[5]);
  p.poly([[27, 19], [25, 7], [32, 12], [35, 2], [40, 11], [46, 4], [47, 13], [53, 12], [49, 22], [30, 22]], red[4]).poly([[28, 22], [12, 29], [29, 32]], sand[5]).blob([[25, 33], [32, 32], [33, 43], [27, 43]], red[4]);
  return p;
}

export default (w, h) => {
  const p = new Pic(w, h, ink), art = sketch(w, h);
  // Break it: every dot belongs to its nearest stone. Lines are dark between two colours and faint inside one.
  const G = 7, seed = (i, j) => [(i + 0.12 + 0.76 * hash(i, j, 3, 1)) * G, (j + 0.12 + 0.76 * hash(i, j, 3, 2)) * G];
  const stone = (x, y) => { let best = [1e9]; const a = Math.floor(x / G), b = Math.floor(y / G); for (let i = a - 2; i <= a + 2; i++) for (let j = b - 2; j <= b + 2; j++) { const [u, v] = seed(i, j), d = (u - x) ** 2 + (v - y) ** 2; if (d < best[0]) best = [d, i * 91 + j]; } return best[1]; };
  const ids = Array.from({ length: 80 }, (_, y) => Array.from({ length: w + 1 }, (_, x) => stone(x, y)));
  const shade = (c, by) => { const f = FAMILY.find((s) => s.includes(c)); return f[Math.max(0, Math.min(6, f.indexOf(c) + by))]; };
  for (let y = 0; y < 78; y++) for (let x = 0; x < w; x++) {
    const c = art.get(x, y), id = ids[y][x], t = hash(id, 5, 5, 5), edge = (art.get(x + 1, y) ?? c) !== c || (art.get(x, y + 1) ?? c) !== c;
    p.dot(x, y, edge ? grout : ids[y][x + 1] !== id || ids[y + 1][x] !== id ? shade(c, -2) : shade(c, t < 0.22 ? -1 : t > 0.8 ? 1 : 0));
  }
  part(p, (l) => l.oval(36, 25, 3, 3, cream).oval(35, 25, 1.4, 1.4, ink), grout); p.line([[13, 29], [28, 28]], grout);

  // A border of plain tiles under it, and a light tube over it.
  p.rect(0, 76, w, 6, (x, y) => (y === 76 || y === 81 ? ink : x % 11 === 0 ? sand[2] : y === 77 ? cream : sand[5]));

  // The platform, its yellow edge, and the track.
  p.rect(0, 82, w, 10, bands([sand[3], sand[4]], (x, y) => (y - 82) / 9, { soft: 0.4 })); for (let x = -40; x < w + 40; x += 20) p.line([[x + (x - 130) * 0.02, 82], [x + (x - 130) * 0.1, 91]], sand[2]);
  p.rect(0, 91, w, 3, mustard[4]).rect(0, 91, w, 1, mustard[6]).rect(0, 94, w, 7, blue[1]).rect(0, 94, w, 1, ink).rect(0, 100, w, 15, '#101a2c');
  for (let x = 2; x < w; x += 13) p.poly([[x + 3, 102], [x + 9, 102], [x + 8, 113], [x, 113]], '#22304a');
  for (const y of [103, 110]) p.rect(0, y, w, 2, sand[2]).rect(0, y, w, 1, sand[5]);
  // The bench and somebody who has been up all night.
  part(p, (l) => l.rect(140, 74, 3, 14, blue[2]).rect(186, 74, 3, 14, blue[2]).rect(136, 62, 57, 4, mustard[4]).rect(136, 62, 57, 1, mustard[6]).rect(136, 75, 57, 4, mustard[3]).rect(136, 75, 57, 1, mustard[5]), ink);
  part(p, (l) => l.poly([[146, 76], [146, 60], [152, 56], [162, 57], [165, 76]], teal[2]).poly([[146, 60], [152, 56], [155, 76], [146, 76]], teal[3]).poly([[150, 72], [172, 72], [178, 86], [172, 88], [167, 78], [150, 79]], blue[1]).rect(172, 85, 10, 3, red[2]), ink);
  part(p, (l) => l.oval(155, 50, 5, 5, skin[0]).poly([[146, 50], [148, 43], [160, 42], [165, 50]], red[3]).rect(145, 49, 21, 2, red[4]), ink); p.rect(153, 54, 4, 1, skin[1]);
  part(p, (l) => l.line([[149, 62], [154, 71], [164, 70]], teal[4], [5, 4, 3]).oval(166, 70, 2, 2, skin[0]), ink);
  // Two for the same train: one with a trunk, one who has only now seen the bird.
  part(p, (l) => l.rect(107, 80, 4, 10, blue[1]).rect(113, 80, 4, 10, blue[1]).poly([[106, 58], [117, 58], [120, 82], [103, 82]], red[3]).poly([[106, 58], [109, 58], [108, 82], [103, 82]], red[5]).rect(111, 60, 1, 22, red[1]).oval(111, 51, 5, 6, skin[1]).blob([[105, 52], [105, 45], [111, 42], [118, 45], [118, 58], [114, 50], [109, 48]], '#2a1c26'), ink);
  p.rect(109, 51, 1, 2, ink).rect(113, 51, 1, 2, ink);
  part(p, (l) => l.rect(122, 74, 15, 14, mustard[2]).rect(122, 74, 15, 1, mustard[5]).rect(125, 74, 2, 14, mustard[1]).rect(132, 74, 2, 14, mustard[1]).rect(127, 71, 5, 2, ink), ink);
  part(p, (l) => l.rect(12, 80, 3, 9, blue[1]).rect(17, 80, 3, 9, blue[1]).poly([[11, 66], [20, 66], [22, 82], [9, 82]], cream).poly([[17, 66], [20, 66], [22, 82], [17, 82]], sand[4]).oval(16, 60, 5, 5, skin[0]).blob([[10, 62], [10, 55], [16, 53], [22, 56], [21, 60], [15, 60], [13, 64]], mustard[1]).line([[19, 69], [26, 62], [29, 55]], cream, 3).oval(30, 53, 1.6, 1.6, skin[0]), ink);
  // A pigeon, not impressed.
  part(p, (l) => l.blob([[62, 87], [58, 82], [62, 78], [70, 80], [78, 83], [70, 87]], blue[5]).oval(60, 77, 2.6, 2.6, teal[4]).rect(56, 77, 2, 1, mustard[5]).rect(65, 87, 1, 3, red[4]).rect(68, 87, 1, 3, red[4]), ink); p.dot(59, 76, cream).line([[66, 82], [74, 84]], blue[2]);

  // The train, first half of its first carriage.
  part(p, (l) => {
    l.poly([[212, 88], [214, 62], [220, 46], [228, 42], [262, 42], [262, 104], [214, 104]], (x, y) => (y < 47 ? sand[3] : y < 75 ? cream : y < 78 ? mustard[4] : y < 96 ? red[4] : red[2]));
    l.poly([[217, 70], [219, 60], [224, 51], [234, 51], [234, 70]], ink).poly([[219, 69], [221, 60], [225, 53], [232, 53], [232, 69]], teal[5]).line([[222, 65], [227, 55]], cream, 2);
    l.rect(240, 51, 22, 19, ink).rect(242, 53, 8, 15, mustard[6]).rect(252, 53, 8, 15, mustard[6]).rect(238, 48, 1, 48, red[1]);
    l.rect(211, 81, 4, 6, mustard[6]).rect(214, 98, 48, 5, ink);
  }, ink);
  part(p, (l) => l.oval(228, 63, 3, 3, skin[1]).rect(224, 59, 8, 2, blue[2]).rect(225, 67, 8, 3, blue[2]), null);
  for (const x of [228, 246]) part(p, (l) => l.oval(x, 104, 6, 6, sand[1]).oval(x, 104, 2, 2, sand[4]), ink);
  return p;
};
