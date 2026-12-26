// Our own: a fisherman on a misty river in China, passing a hill that breathes.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { glints, part, pine } from '../bits.mjs';

export const shows = 'A fisherman and two cormorants drifting past a long green hill that is really a dragon asleep.';

const cream = '#dcdbce', jade = shades('#31534f'), mid = shades('#6d988c'), pale = '#93b2a9', orange = shades('#c8552f'), ink = '#13292a', white = '#f3f1e6', warm = '#ffd48a', body = [jade[2], jade[3], jade[4], '#44706a', '#5a877d', mid[4], '#8fb8a6'];

/** Steep hills like those along the river Li: [x, top, half width], fading into the mist at their feet. */
function karst(p, list, foot, c, light, fog) {
  for (const [x, top, r] of list) for (let i = -r; i <= r; i++) {
    const t = Math.abs(i / r), y = Math.round(top + (foot - top) * t ** 3.2 + 2 * hash(Math.floor((x + i) / 3), top, 1, 1));
    for (let j = y; j < foot; j++) p.dot(x + i, j, j > foot - fog && (j > foot - fog / 2 || (x + i + j) % 2) ? mix(c, cream, 0.55) : i < -r * 0.25 + (j - top) * 0.05 && (j - y) > 1 ? light : c);
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands(['#c4cfc3', '#d0d5c8', cream, '#e8e4d3', '#efe6d0'], (x, y) => y / 70, { soft: 0.6 }));
  karst(p, [[18, 24, 17], [52, 12, 15], [84, 26, 18], [128, 8, 16], [160, 22, 14], [196, 6, 17], [232, 20, 18], [256, 10, 14]], 74, '#b4c7bb', '#c0d0c3', 22);
  karst(p, [[4, 30, 16], [36, 34, 14], [106, 28, 15], [176, 30, 16], [216, 26, 15], [248, 36, 17]], 80, pale, '#a3bfb4', 20);
  for (const [x, y, n] of [[60, 50, 60], [126, 58, 70], [200, 46, 58], [-8, 62, 50]]) p.rect(x, y, n, 2, '#e8e4d3').rect(x + 8, y - 1, n - 20, 1, '#e8e4d3').rect(x + 5, y + 2, n - 14, 1, '#e8e4d3');
  // Two wild geese a long way up.
  for (const [x, y] of [[152, 12], [160, 9], [168, 13]]) p.line([[x - 3, y - 1], [x, y + 1], [x + 3, y - 1]], jade[4]);

  // The river.
  p.rect(0, 84, w, 31, bands(['#c3d2c5', '#a9c3b7', pale, mid[5], mid[4]], (x, y) => (y - 84) / 31, { soft: 0.6 }));

  // The dragon's back: three hills, the far one first, with scales where the trees stop.
  const hill = (pts, k) => {
    const l = p.layer().blob(pts, body[3 + k]), top = new Map();
    l.each((c, x, y) => { if (!top.has(x)) top.set(x, y); return c; });
    const d = (x, y) => y - (top.get(x) ?? y);
    l.each((c, x, y) => { const v = d(x, y), row = Math.floor(v / 5), u = (x + (row % 2) * 4) % 8, q = v % 5; return v < 3 ? body[6] : v < 12 + 2 * Math.sin(x / 4) ? body[5] : (q === 4 && u > 1 && u < 6) || (q === 3 && (u === 1 || u === 6)) || (q < 3 && (u === 0 || u === 7) && q > 0) ? body[1 + (k > 1 ? 1 : 0)] : v > 36 ? body[2] : body[3]; });
    p.put(l.outline(ink));
    return (x) => top.get(Math.round(x));
  };
  // The tail comes up out of the water at the far end.
  part(p, (l) => l.curve([[222, 92], [238, 84], [246, 72], [242, 60], [248, 50]], body[4], [12, 10, 7, 5, 3]), ink);
  part(p, (l) => l.poly([[246, 54], [238, 48], [242, 40], [246, 44], [250, 30], [253, 42], [259, 40], [256, 50], [250, 56]], (x, y) => orange[y > 47 ? 3 : x < 249 ? 5 : 4]), ink);
  const c3 = hill([[184, 96], [190, 78], [204, 66], [218, 68], [230, 80], [236, 96]], 2), c2 = hill([[122, 98], [130, 74], [148, 56], [168, 54], [186, 68], [198, 84], [202, 98]], 1), c1 = hill([[52, 98], [62, 72], [78, 50], [98, 40], [118, 46], [134, 64], [146, 84], [150, 98]], 0);
  // Fins along it that pass for rocks, trees that pass for a mane, and a pavilion.
  for (const [f, list] of [[c3, [198, 212, 224]], [c2, [140, 176, 187]], [c1, [84, 96, 121, 131]]]) for (const x of list) part(p, (l) => l.poly([[x - 5, f(x - 4) + 3], [x + 2, f(x) - 8], [x + 5, f(x + 4) + 3]], (u) => (u > x + 1 ? orange[3] : orange[4])), ink);
  for (const [f, x, n] of [[c1, 104, 20], [c1, 111, 15], [c1, 90, 13], [c2, 146, 13], [c3, 205, 11], [c3, 218, 10], [c2, 182, 12]]) pine(p, x, f(x) + 3, n, jade, { edge: ink });
  part(p, (l) => { const y = c2(160) + 2; l.rect(153, y - 3, 17, 3, cream).rect(155, y - 13, 2, 10, orange[3]).rect(166, y - 13, 2, 10, orange[3]).rect(160, y - 13, 2, 10, orange[2]).poly([[148, y - 13], [154, y - 16], [157, y - 21], [166, y - 21], [169, y - 16], [175, y - 13], [172, y - 11], [151, y - 11]], (u, v) => (v > y - 13 ? jade[1] : u % 3 ? jade[3] : jade[5])).rect(160, y - 24, 3, 3, orange[4]); }, ink);

  // The head, with its chin in the water. An egret has taken one of the antlers for a branch.
  part(p, (l) => l.curve([[56, 68], [58, 54], [50, 44], [52, 34]], '#b98a5e', [5, 4, 3, 1]).curve([[56, 54], [66, 46], [68, 36]], '#b98a5e', [3, 2, 1]).curve([[52, 46], [44, 44], [40, 38]], '#b98a5e', [2, 1]), ink);
  part(p, (l) => l.poly([[56, 66], [70, 58], [68, 66], [82, 64], [75, 72], [90, 74], [78, 80], [92, 88], [78, 88], [82, 98], [62, 96], [54, 84]], (x, y) => orange[(x + y * 2) % 11 < 3 ? 3 : x < 70 ? 5 : 4]), ink);
  part(p, (l) => l.blob([[12, 92], [10, 84], [14, 78], [22, 77], [32, 78], [40, 70], [50, 64], [62, 66], [68, 76], [68, 88], [60, 96], [36, 97], [18, 97]], (x, y) => (y < 72 || (y < 80 && x < 22) ? body[6] : y > 90 ? body[3] : body[5])), ink);
  p.curve([[12, 89], [24, 91], [40, 89], [52, 90], [60, 84]], ink); for (const x of [18, 28, 38]) part(p, (l) => l.poly([[x - 2, 91], [x, 95], [x + 2, 91]], white), null);
  p.oval(17, 81, 2, 1.2, ink).curve([[42, 78], [47, 81], [53, 78]], ink, 2).line([[44, 81], [43, 83]], ink).line([[50, 81], [51, 83]], ink);
  part(p, (l) => l.poly([[38, 74], [44, 69], [56, 70], [60, 74], [50, 73], [44, 75]], orange[4]), ink);
  for (const [x, y] of [[60, 78], [64, 82], [59, 86], [32, 82], [28, 85]]) p.line([[x - 2, y], [x, y + 1], [x + 2, y]], body[3]);
  for (const pts of [[[12, 86], [4, 92], [6, 100], [18, 104], [30, 102]], [[20, 94], [22, 104], [36, 110], [52, 108]]]) p.curve(pts, ink, 3).curve(pts, orange[5]);
  part(p, (l) => l.blob([[62, 35], [66, 29], [74, 28], [79, 31], [72, 35]], white).curve([[65, 30], [62, 25], [65, 20], [62, 17]], white, 2).line([[60, 17], [56, 18]], orange[5]), ink); p.line([[69, 36], [69, 40]], ink);
  // Its breath, which everybody takes for mist.
  for (const [x, y, n] of [[-4, 70, 15], [0, 66, 12], [2, 73, 9], [-6, 60, 16]]) p.rect(x, y, n, 2, white).rect(x + 2, y - 1, n - 5, 1, white);

  // Where the water meets the hills, and what stands on its head in it.
  p.each((c, x, y) => (y > 97 && y < 100 && x > 60 && x < 236 ? '#a9c3b7' : c)); for (let x = 58; x < 240; x += 9) p.rect(x, 97 + (x % 2), 7, 1, white);
  for (const [x, y, n] of [[70, 101, 60], [84, 104, 44], [134, 102, 44], [92, 107, 28], [196, 102, 26], [146, 105, 26], [204, 105, 14]]) p.rect(x, y, n, 1, mid[3]).rect(x + 6, y + 1, n - 12, 1, mid[3]);
  glints(p, 100, 114, [white, '#c3d2c5'], 7, { n: 34, x0: 30 });

  // The raft: bamboo with its nose turned up, a lamp, a basket, two cormorants and the fisherman.
  p.rect(166, 113, 74, 1, jade[3]);
  part(p, (l) => l.curve([[160, 103], [168, 108], [190, 110], [222, 110], [240, 107], [247, 101]], '#cdb27a', 5), ink); p.curve([[162, 103], [170, 107], [190, 109], [222, 109], [240, 106], [246, 101]], '#8d7443'); for (const x of [176, 192, 208, 224]) p.rect(x, 108, 2, 4, '#8d7443');
  part(p, (l) => l.line([[172, 107], [172, 84]], ink).rect(168, 88, 8, 9, (x) => (x > 173 ? orange[5] : warm)).rect(167, 87, 10, 1, orange[2]).rect(168, 97, 8, 1, orange[2]), ink);
  p.line([[172, 86], [172, 81]], ink);
  for (const [x, f] of [[186, 1], [234, -1]]) part(p, (l) => l.blob([[x - 4 * f, 106], [x - 3 * f, 98], [x + 1 * f, 95], [x + 4 * f, 99], [x + 2 * f, 106]], jade[1]).curve([[x + 1 * f, 97], [x + 3 * f, 92], [x + 1 * f, 89]], jade[1], 3).line([[x + 2 * f, 88], [x + 7 * f, 89]], orange[5]).rect(x + 1 * f, 91, 2, 2, white), ink);
  part(p, (l) => l.line([[230, 114], [204, 58]], '#cdb27a', 2), ink);
  part(p, (l) => l.rect(205, 99, 4, 9, jade[1]).rect(211, 99, 4, 9, jade[1]).poly([[204, 84], [213, 83], [217, 100], [203, 101]], (x) => (x > 212 ? '#3c5f86' : '#54799f')).line([[206, 87], [212, 91], [216, 94]], '#6e93b6', 4), ink);
  part(p, (l) => l.rect(205, 77, 7, 7, '#e0a882').rect(204, 82, 3, 3, white), ink); p.dot(205, 79, ink);
  part(p, (l) => l.poly([[208, 69], [220, 78], [217, 80], [199, 80], [196, 78]], (x, y) => (x > 211 ? '#b98a5e' : (x + y) % 4 ? '#cdb27a' : '#8d7443')), ink);
  part(p, (l) => l.rect(217, 89, 4, 4, '#e0a882'), ink);
  return p;
};
