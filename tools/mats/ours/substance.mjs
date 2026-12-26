// Our own: a hall of mirrors where nothing holds a straight line, least of all the visitor.
import { Pic, bands, smooth } from '../kit.mjs';
import { part, round_ } from '../bits.mjs';

export const shows = 'A child with a red balloon in a hall of bent mirrors, tall in one, wide in the next, wavy in another.';

const ink = '#100b0f', dark = ['#1c1016', '#2b1119', '#430d17'], red = ['#6d0c15', '#8d121c', '#b21723', '#d24040', '#ee8272'], glass = ['#8f6d70', '#b99391', '#d9b9b1', '#eed9cf'], cream = '#fbf1e6', skin = ['#d99a80', '#f3c3a4'], hair = ['#4a2a26', '#6b3f34'], gold = ['#8a5a30', '#d79a4a', '#ffe0a0'];
const { floor, PI, round, sin } = Math;

/** The visitor, 70 tall from hair to boots, drawn through `at`, which says where each point of the child ends up. */
function child(p, at, back = false) {
  const bend = (pts) => pts.flatMap((a, i) => { const b = pts[(i + 1) % pts.length]; return [0, 1, 2, 3, 4].map((k) => at(a[0] + ((b[0] - a[0]) * k) / 5, a[1] + ((b[1] - a[1]) * k) / 5)); });
  const oval = (x, y, rx, ry) => round_(0, 0, 1, 28).map(([a, b]) => at(x + a * rx, y + b * ry)), limb = (x0, y0, x1, y1, r, s = r) => bend([[x0 - r, y0], [x0 + r, y0], [x1 + s, y1], [x1 - s, y1]]);
  // The balloon and its string.
  p.line(Array.from({ length: 12 }, (_, i) => at(17 - (i / 11) * 2 + sin(i / 2), -3 + i * 3.4)), back ? glass[1] : ink);
  part(p, (l) => l.poly(oval(17, -15, 9, 11), red[2]).poly(oval(14, -18.5, 3.4, 4), red[4]).poly(bend([[15.5, -4], [18.5, -4], [19.5, -1.5], [14.5, -1.5]]), red[1]), ink);
  // Legs and boots, then the skirt.
  part(p, (l) => { for (const s of [-1, 1]) l.poly(limb(s * 4, 50, s * 4.4, 64, 2.3), cream).poly(bend([[s * 4.4 - 3, 62], [s * 4.4 + 3, 62], [s * 5 + 3.6, 70], [s * 5 - 3.6, 70]]), red[2]); }, ink);
  part(p, (l) => l.poly(bend([[-8.5, 42], [8.5, 42], [12, 56], [-12, 56]]), dark[2]).poly(bend([[-8.5, 42], [-3, 42], [-5, 56], [-12, 56]]), red[0]), ink);
  // The striped jumper.
  const row = (y, x0, x1, c) => (l) => l.poly(bend([[x0(y), y], [x1(y), y], [x1(y + 2.72), y + 2.72], [x0(y + 2.72), y + 2.72]]), c);
  part(p, (l) => { for (let i = 0; i < 8; i++) { const y = 23 + i * 2.7, c = i % 2 ? ink : cream; row(y, (v) => -7 - (v - 23) * 0.09, (v) => 7 + (v - 23) * 0.09, c)(l); } }, ink);
  part(p, (l) => { for (let i = 0; i < 7; i++) { const a = i / 7, b = (i + 1) / 7, c = i % 2 ? cream : ink, arm = (x0, y0, x1, y1) => l.poly(limb(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, x0 + (x1 - x0) * b, y0 + (y1 - y0) * b, 2.5), c); arm(-9, 25, -13, 41); arm(9, 25, 15, 36); } l.poly(oval(-13.4, 43, 2.4, 2.4), skin[1]).poly(oval(15, 36, 2.6, 2.6), skin[1]); }, ink);
  // The head.
  part(p, (l) => { l.poly(oval(0, 12, 11, 11.5), hair[1]).poly(bend([[-11, 12], [11, 12], [11.5, 23], [-11.5, 23]]), hair[1]).poly(bend([[4, 4], [10, 8], [11.5, 23], [5, 23]]), hair[0]); if (!back) l.poly(oval(0, 13.5, 8, 9), skin[1]).poly(bend([[-8.5, 12], [-8, 5], [0, 3], [8, 5], [8.5, 12], [4, 8.5], [-4, 8.5]]), hair[1]); }, ink);
  if (back) { p.line([at(-6, 6), at(-7, 20)], hair[0]).line([at(0, 5), at(0, 21)], hair[0]); } else {
    for (const s of [-1, 1]) { const [x, y] = at(s * 3.6, 13.5), [, y1] = at(s * 3.6, 16); p.rect(round(x), round(y), 1, Math.max(2, round(y1 - y)), ink); p.dots([at(s * 6, 17.5), at(s * 5.2, 17.5)], red[4]); }
    p.line([-3, -1.5, 0, 1.5, 3].map((x) => at(x, 20 - x * x * 0.16)), red[0]);
  }
  part(p, (l) => l.poly(bend([[0, 2.5], [-6, -1], [-6, 5]]), red[2]).poly(bend([[0, 2.5], [6, -1], [6, 5]]), red[3]), ink);
}

export default (w, h) => {
  // Walls in stripes that sway.
  const p = new Pic(w, h, (x, y) => { const k = floor((x + 3.5 * sin(y / 8) + 2 * sin(y / 19 + x / 40)) / 8); return k % 2 ? dark[0] : dark[1]; });
  // The floor: squares, seen in water by the look of them.
  for (let y = 98; y < h; y++) for (let x = 0; x < w; x++) { const d = (y - 88) / 10, u = (x - w / 2 + 3 * sin(y / 2.4)) / (9 * d); p.dot(x, y, (floor(u + 50) + (y < 102 ? 0 : y < 109 ? 1 : 2)) % 2 ? red[0] : ink); }
  for (let x = 0; x < w; x++) p.dot(x, 97 + sin(x / 7), red[2]).dot(x, 98 + sin(x / 7), ink);

  // The mirrors: a thick red band round a glass that wobbles.
  const mirrors = [
    { cx: 33, phase: 0, at: (cx) => (x, y) => [cx - 3 + x * 0.55, 36 + y * (y < 0 ? 0.68 : 0.83)] },
    { cx: 90, phase: 2, at: (cx) => (x, y) => [cx - 3 + x * (1 + 0.55 * sin(Math.max(0, Math.min(1, (y + 6) / 80)) * PI)) * 0.98, 58 + y * 0.49] },
    { cx: 175, phase: 4, at: (cx) => (x, y) => [cx - 4 + x * 0.95 + 6 * sin(y / 9.5), 42 + y * 0.74] },
    { cx: 233, phase: 1, at: (cx) => (x, y) => { const v = (y + 26) / 96; return [cx - 6 + x * (1.62 - 1.2 * v), 20 + 74 * v ** 0.66]; } },
  ];
  for (const { cx, phase, at } of mirrors) {
    const side = (y) => 24 + 2.6 * sin(y / 6 + phase), ring = (m) => { const right = [], left = []; for (let y = 26; y <= 92; y += 4) { right.push([cx + side(y) - m, y]); left.unshift([cx - side(y + 11) + m, y]); } return smooth([[cx - 13, 14 + m], [cx, 11 + m], [cx + 13, 14 + m], ...right, [cx + 12, 101 - m], [cx, 98 - m], [cx - 12, 101 - m], ...left], true, 4); };
    part(p, (l) => l.poly(ring(-3), red[2]).each((c, x, y) => ((x > cx + 12 && y > 20) || y > 97 ? red[1] : c)).rim((c, x, y) => (x < cx + 10 && y < 97 ? red[4] : c)), ink);
    const pane = p.layer().poly(ring(2), bands([glass[3], glass[2], glass[2], glass[1], glass[0]], (x, y) => (x - cx + y * 1.4 + 6 * sin(y / 7 + phase)) / 175, { soft: 0.3 }));
    const l = p.layer().put(pane);
    // Its own floor, a shine, and whoever is in it.
    l.each((c, x, y) => (y > 91 + 1.5 * sin(x / 4 + phase) ? (floor((x + y) / 6) % 2 ? red[1] : dark[2]) : c));
    for (const s of [0, 7]) l.line(smooth([[cx - 18 + s, 48], [cx - 10 + s, 32], [cx - 4 + s, 19]]), cream, s ? 1 : 3);
    child(l, at(cx));
    p.put(l, 0, 0, { only: (x, y) => pane.has(x, y) });
    pane.outline(ink); p.put(pane, 0, 0, { only: (x, y) => pane.get(x, y) === ink });
  }

  // Drapes and bulbs along the top.
  part(p, (l) => { for (let i = 0; i < 9; i++) { const x = i * 33 - 2; l.blob([[x - 17, -8], [x + 17, -8], [x + 15, 4], [x, 10], [x - 15, 4]], (u, v) => [red[1], red[2], red[2], red[0], red[1]][floor((u - x + 20 + v * 0.3 * (u < x ? 1 : -1)) / 4) % 5]); } l.rect(0, 0, w, 3, red[0]); }, ink);
  for (let i = 0; i < 8; i++) { const x = 14 + i * 33.5; part(p, (l) => l.oval(x, 9, 2.4, 2.4, gold[2]).rect(x - 1, 5, 3, 2, gold[0]).dot(x + 2, 11, gold[1]), ink); }

  // The visitor, between them, from behind.
  p.oval(132, 116, 17, 3, ink);
  child(p, (x, y) => [132 + x * 0.98, 47 + y * 0.98], true);
  return p;
};
