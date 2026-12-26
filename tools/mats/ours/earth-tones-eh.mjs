// Our own: rice terraces in the evening, a painting of them, and a buffalo with an opinion.
import { Pic, bands, mix } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'Rice terraces at dusk, a painting of them left on its easel, and a water buffalo having a look.';

const ink = '#08242d', teal = ['#0c2d38', '#143a46', '#0f4858', '#0d5566', '#2b6d7a', '#5b8f94', '#93b3ac'], sand = ['#b99a7e', '#d8c3a0', '#e6d5b4', '#f3e6cb'], clay = ['#5d3a31', '#86604f', '#b18c72', '#cda88a'], hide = ['#2d1f22', '#453237', '#5e474a', '#7d6463'], rust = '#c4683f', rose = '#e09a72';
const { exp, floor, max, round, sin } = Math;

/** Where the edge of terrace `k` is, counted from the top of the slope. */
const edge = (k, x) => 47 + k * 7.6 + k * k * 0.22 - (1 - k / 11) * (17 * exp(-(((x - 236) / 46) ** 2)) + 12 * exp(-(((x - 20) / 50) ** 2))) + (2.4 + k * 0.25) * sin(x / (19 + k * 1.6) + k * 1.1) + 1.4 * sin(x / 8.5 + k * 2.3);

/** A house on legs with a roof of straw. */
const house = (p, x, y, k) => part(p, (l) => {
  for (const s of [-6, 5]) l.rect(x + s * k, y - 7 * k, 1.4 * k, 7 * k, clay[0]);
  l.rect(x - 8 * k, y - 8 * k, 16 * k, 2, clay[2]).rect(x - 6 * k, y - 13 * k, 12 * k, 5 * k, clay[1]).rect(x - 1.5 * k, y - 12 * k, 3 * k, 4 * k, '#ffd98f');
  l.poly([[x - 11 * k, y - 11 * k], [x - 2 * k, y - 23 * k], [x + 2 * k, y - 23 * k], [x + 11 * k, y - 11 * k]], (u, v) => (u > x + (v - y + 23 * k) * 0.25 ? clay[1] : clay[2]));
  for (const s of [-7, -3, 1, 5]) l.line([[x + s * k * 0.4, y - 19 * k], [x + s * k, y - 12 * k]], s > 0 ? clay[0] : clay[3]);
}, ink);

/** A palm: a thin bent trunk and seven leaves. */
const palm = (p, x, y, n, lean) => {
  const top = [x + lean, y - n];
  part(p, (l) => l.curve([[x, y], [x + lean * 0.3, y - n * 0.5], top], clay[1], [3, 2]), ink);
  part(p, (l) => { for (const [i, [a, b]] of [[-13, 5], [-14, -2], [-8, -8], [1, -9], [9, -7], [14, -1], [12, 6]].entries()) l.curve([top, [top[0] + a * 0.55, top[1] + b * 0.7 - 4], [top[0] + a, top[1] + b + 1]], teal[i < 3 ? 4 : 3], [3, 1]); l.oval(top[0], top[1] + 1, 2, 2, clay[2]); }, ink);
};

/** The slope, for the view and for the painting of it. */
function terraces(p, x, y) {
  let k = -1; while (k < 9 && y >= edge(k + 1, x)) k++;
  if (k < 0) return null;
  const d = y - edge(k, x), wall = 2.4 + k * 0.28;
  if (d < 1) return sand[k % 2 ? 1 : 0];
  if (d < wall) return teal[k < 3 ? 2 : 1];
  const t = (d - wall) / max(1, edge(k + 1, x) - edge(k, x) - wall);
  return [1, 4, 6].includes(k) ? (t > 0.55 ? teal[5] : teal[4]) : t < 0.35 ? teal[5] : t < 0.55 ? (k < 5 || (x + y) % 2 ? teal[5] : sand[1]) : sand[k % 3 === 0 ? 2 : 1];
}

export default (w, h) => {
  const p = new Pic(w, h, bands([sand[0], sand[1], sand[1], sand[2], sand[3], '#f6d9b0'], (x, y) => y / 46, { soft: 0.6 }));
  // The sun is nearly down behind far ridges.
  p.oval(148, 30, 11, 11, '#fbf1d8');
  for (const [x, y, n] of [[40, 9, 44], [70, 13, 30], [196, 7, 52], [222, 12, 26], [110, 6, 20]]) p.rect(x, y, n, 2, sand[3]).rect(x + 6, y + 2, n - 14, 1, sand[3]);
  hills(p, 33, 12, 40, mix(clay[3], sand[1], 0.4), 6);
  hills(p, 40, 11, 34, (x, y, top) => (y - top > 7 ? mix(clay[2], teal[5], 0.6) : mix(clay[2], teal[5], 0.35)), 12);
  hills(p, 45, 7, 26, teal[4], 3);

  // The slope, and rows of young rice in some of the water.
  p.all((x, y) => terraces(p, x, y));
  for (let k = 1; k < 9; k++) if ([1, 4, 6].includes(k)) for (let x = 2; x < w; x += 4) { const y = round(edge(k, x) + 5 + k * 0.4); for (const j of [0, 3]) if (y + j + 1 < edge(k + 1, x)) p.dots([[x + j, y + j], [x + j, y + j - 1]], sand[2]).dot(x + j, y + j + 1, teal[2]); }

  // Houses on the slope at the right, and palms.
  palm(p, 244, 45, 27, -5);
  house(p, 226, 41, 0.9); house(p, 203, 58, 1);
  palm(p, 184, 58, 25, 4);
  house(p, 12, 45, 0.8);
  // Two people on their way home along an edge.
  for (const [x, c] of [[150, rust], [158, sand[3]]]) { const y = round(edge(3, x)); part(p, (l) => l.rect(x - 1, y - 6, 3, 4, c).rect(x - 1, y - 2, 1, 3, hide[1]).rect(x + 1, y - 2, 1, 3, hide[1]).rect(x - 1, y - 8, 3, 2, clay[1]).poly([[x - 4, y - 8], [x, y - 11], [x + 1, y - 11], [x + 5, y - 8]], sand[2]), ink); }

  // The bank we stand on.
  const bank = part(p, (l) => l.blob([[-20, 97], [30, 94], [80, 98], [130, 97], [176, 103], [222, 101], [280, 95], [280, 135], [-20, 135]], (x, y) => (y > 109 ? teal[1] : teal[2])), ink);
  for (let i = 0; i < 60; i++) { const x = (i * 47) % w, y = 101 + ((i * 7) % 13); if (bank.has(x, y - 3)) p.line([[x, y], [x + 1, y - 3]], teal[i % 3 ? 4 : 5]).line([[x + 3, y], [x + 2, y - 2]], teal[3]); }

  // The buffalo, who came up from the water for this.
  p.oval(112, 106, 34, 3, teal[0]);
  part(p, (l) => l.rect(97, 86, 6, 18, hide[1]).rect(129, 84, 6, 19, hide[1]), ink);
  part(p, (l) => l.blob([[86, 74], [91, 65], [104, 62], [122, 63], [137, 66], [142, 77], [139, 89], [126, 93], [106, 93], [91, 88]], (x, y) => (y > 87 ? hide[1] : y < 67 ? hide[3] : hide[2])).rect(90, 84, 7, 22, hide[2]).rect(121, 86, 7, 20, hide[2]).rect(90, 103, 7, 3, hide[0]).rect(121, 103, 7, 3, hide[0]), ink);
  p.curve([[124, 70], [121, 80], [123, 90]], hide[1]).curve([[98, 68], [95, 77], [98, 86]], hide[1]);
  for (const [x, y] of [[104, 70], [110, 74], [116, 70], [131, 73]]) p.line([[x, y], [x + 4, y + 1]], hide[1]);
  part(p, (l) => l.curve([[142, 72], [146, 82], [143, 93]], hide[1], 2).rect(141, 92, 4, 5, hide[0]), ink);
  part(p, (l) => l.curve([[84, 62], [92, 56], [101, 56], [106, 61]], sand[0], [5, 2]), ink);
  part(p, (l) => l.blob([[90, 63], [96, 72], [93, 80], [84, 82], [76, 88], [68, 87], [67, 80], [73, 71], [79, 63]], (x, y) => (x < 74 && y > 77 ? hide[3] : hide[2])), ink);
  part(p, (l) => l.curve([[82, 63], [87, 55], [96, 51], [104, 53]], sand[2], [5, 2]).line([[89, 67], [98, 65]], hide[2], [5, 3]), ink);
  p.rect(80, 70, 2, 2, ink).dot(80, 70, sand[3]).line([[79, 68], [83, 68]], hide[0]).rect(68, 82, 2, 1, ink).line([[70, 86], [75, 84]], hide[0]);
  // A bird rides along.
  part(p, (l) => l.blob([[116, 61], [117, 56], [122, 54], [127, 58], [131, 61], [122, 63]], '#fbf1d8').rect(115, 51, 4, 6, '#fbf1d8').rect(112, 53, 3, 1, rose), ink).dot(116, 53, ink);
  p.dot(116, 53, ink).rect(121, 62, 1, 2, rose);

  // The easel, and the evening on it, brighter than the real one.
  p.oval(38, 110, 28, 2, teal[0]);
  part(p, (l) => l.line([[38, 40], [38, 104]], clay[1], 3).line([[24, 44], [12, 111]], clay[2], 3).line([[52, 44], [62, 111]], clay[2], 3).rect(10, 87, 54, 3, clay[3]).rect(10, 89, 54, 1, clay[1]), ink);
  part(p, (l) => l.rect(10, 48, 54, 38, '#fbf1d8'), ink);
  const art = p.layer().rect(12, 50, 50, 34, bands([rose, '#eec08e', '#f7dfae'], (x, y) => (y - 50) / 15, { soft: 0.4 }));
  art.oval(38, 60, 5, 5, rust).all((x, y) => (art.has(x, y) && y > 63 + 3 * sin(x / 6) ? [teal[3], teal[5], rust, teal[4], sand[2], teal[2]][floor((y - 60 - 3 * sin(x / 6) - 2 * sin(x / 9)) / 4) % 6] : null));
  p.put(art);
  // The last corner is only a sketch, and the hat is still here.
  p.poly([[62, 70], [62, 84], [44, 84]], '#fbf1d8').line([[48, 82], [60, 74]], clay[2]).line([[53, 82], [61, 78]], clay[2]);
  part(p, (l) => l.oval(22, 44, 12, 3, sand[1], -0.3).blob([[15, 44], [17, 37], [23, 35], [28, 41]], sand[2]).line([[15, 44], [28, 40]], rust, 2), ink);
  // Brushes in a jar on a stool.
  part(p, (l) => l.rect(31, 101, 14, 3, clay[2]).line([[33, 104], [31, 113]], clay[1], 2).line([[43, 104], [45, 113]], clay[1], 2).rect(34, 94, 8, 7, rust).rect(34, 94, 2, 7, rose).line([[36, 93], [34, 91]], sand[2]).line([[38, 93], [39, 91]], sand[2]).line([[40, 93], [43, 91]], sand[2]), ink);
  return p;
};
