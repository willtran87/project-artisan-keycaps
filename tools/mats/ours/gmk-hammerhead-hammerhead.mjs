// Our own: a hammerhead from the front, and the one place where it cannot see you.
import { Pic, bands, mix, noise, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A hammerhead shark head on, looking left and right for the small fish that waits just before its nose.';

const ink = '#06101e', deep = '#0e1c30', navy = '#1a2a44', dusk = '#224058', steel = '#2c5769', sea = '#2f6f7b', teal = '#35878a', green = '#3db5a7', mint = '#8fdccb', pale = '#d5f2e4', gold = '#f2c14e', rust = '#d98236';
const { abs, round, sin } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands([green, teal, sea, steel, dusk, navy, deep], (x, y) => y / 118 + abs(x - 130) * 0.0022, { soft: 0.6 }));
  // Light coming down in slats.
  for (const [x, a, b, k] of [[28, 10, 24, -40], [64, 16, 30, -26], [104, 10, 20, -10], [150, 14, 28, 12], [196, 9, 24, 34], [226, 14, 26, 44]]) p.poly([[x, -1], [x + a, -1], [x + b + k, 78], [x + k, 78]], (u, v) => (v < 44 || (u + v) % 2 ? mix(p.get(u, v), mint, 0.16) : null));
  // Rock towers on both sides, one behind the other, with sea fans on them.
  const tower = (points, c, lit) => { const l = part(p, (q) => q.poly(smooth(points, false, 5), c), null); l.each((v, x, y) => (!l.has(x - 1, y - 1) || !l.has(x, y - 1) ? lit : noise(x / 5, y / 9, 3, 2) > 0.66 ? lit : v)); p.put(l); };
  tower([[-6, 118], [-4, 58], [10, 50], [18, 62], [24, 78], [36, 92], [44, 118]], steel, sea); tower([[214, 118], [222, 88], [236, 74], [240, 54], [252, 46], [266, 60], [266, 118]], steel, sea);
  tower([[-6, 118], [-4, 84], [8, 80], [20, 96], [30, 106], [58, 112], [64, 118]], navy, dusk); tower([[190, 118], [206, 110], [226, 104], [238, 90], [250, 84], [266, 88], [266, 118]], navy, dusk);
  const fan = (x, y, n, c) => { for (let i = -3; i <= 3; i++) { const a = i * 0.32, q = n * (1 - abs(i) * 0.09); p.curve([[x, y], [x + sin(a) * q * 0.5, y - q * 0.55], [x + sin(a) * q * 0.95, y - Math.cos(a) * q]], c); p.line([[x + sin(a) * q * 0.55, y - q * 0.6], [x + sin(a + 0.25) * q * 0.85, y - Math.cos(a) * q * 0.92]], c); } };
  fan(12, 84, 24, green); fan(33, 107, 18, teal); fan(245, 88, 26, green); fan(222, 106, 18, teal);

  // The shark. Back fin and body first, then the side fins.
  const both = (points) => [points, points.map(([x, y]) => [260 - x, y])];
  part(p, (l) => l.blob([[121, 26], [124, 8], [133, -6], [141, -8], [138, 8], [141, 26]], (x) => (x < 131 ? steel : navy)), ink);
  for (const [i, f] of both([[98, 74], [74, 84], [46, 98], [30, 116], [52, 112], [80, 104], [106, 94]]).entries()) part(p, (l) => l.blob(f, (x, y) => (i ? navy : dusk)), ink).each(() => null);
  part(p, (l) => l.blob([[88, 58], [94, 38], [110, 23], [130, 18], [150, 23], [166, 38], [172, 58], [168, 80], [152, 97], [130, 103], [108, 97], [92, 80]], bands([steel, dusk, dusk, navy], (x, y) => (y - 18) / 60 + (x - 100) * 0.004, { soft: 0.5 })), ink);
  p.poly(smooth([[98, 76], [114, 70], [146, 70], [162, 76], [160, 88], [148, 97], [130, 100], [112, 97], [100, 88]], true), (x, y) => { const t = (x - 130) / 32 + (y - 84) / 34; return t > 0.75 ? teal : t > 0.5 ? '#5cb9ab' : mint; });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.curve([[130 + s * (24 + i * 3.6), 76 + i * 0.5], [130 + s * (26 + i * 3.4), 83], [130 + s * (23 + i * 3), 90 - i]], ink);

  // The mouth: turned down, because that is how they come.
  part(p, (l) => l.blob([[109, 90], [116, 81], [130, 77], [144, 81], [151, 90], [142, 86], [130, 84], [118, 86]], '#3a1f33'), ink);
  for (let i = -4; i <= 4; i++) { const x = 130 + i * 4, y = round(79 + abs(i) ** 1.6 * 0.62); p.rect(x, y, 2, 1, pale).dot(x, y + 1, pale); }

  // The hammer.
  const top = [[37, 52], [38, 44], [48, 39], [66, 41], [86, 44], [108, 42], [122, 37], [130, 38], [138, 37], [152, 42], [174, 44], [194, 41], [212, 39], [222, 44], [223, 52]], foot = [[221, 62], [210, 66], [194, 62], [176, 62], [158, 68], [142, 69], [130, 66], [118, 69], [102, 68], [84, 62], [66, 62], [50, 66], [39, 62]];
  const head = part(p, (l) => l.poly(smooth([...top, ...foot], true, 6), steel), ink), edge = (x) => { let y = 0; while (y < h && !head.has(x, y)) y++; return y + 1; };
  for (let x = 38; x < 223; x++) { const a = edge(x); let b = a; while (head.has(x, b + 1)) b++; const n = b - a; for (let y = a; y < b; y++) { const t = (y - a) / n; p.dot(x, y, y === a ? green : t < 0.16 ? teal : t < 0.52 ? (t > 0.46 && (x + y) % 2 ? dusk : steel) : t < 0.8 ? dusk : navy); } }
  // Pores in rows, and a nostril by each eye.
  for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) for (const j of [0, 1]) if (i + j < 9) p.dot(130 + s * (14 + i * 6 + j * 3), 56 + j * 3 - round(i * 0.4), ink); p.curve([[130 + s * 70, 57], [130 + s * 75, 59], [130 + s * 80, 58]], ink).dot(130 + s * 75, 60, ink); }
  // An eye at each end. They are looking everywhere.
  for (const [x, dx, dy] of [[46, -2, -1.5], [214, 2, 1.5]]) { part(p, (l) => l.oval(x, 52, 8, 8, navy), ink); p.oval(x, 52, 6.4, 6.4, pale).oval(x + dx, 52 + dy, 3.4, 3.4, green).oval(x + dx, 52 + dy, 1.8, 2.6, ink).dot(x + dx - 1, 51 + dy - 1, pale).line([[x - 6, 48], [x, 45], [x + 6, 48]], navy); }

  // The small fish. It has been here for some time.
  part(p, (l) => l.oval(129, 53, 7, 4.6, gold).poly([[135, 53], [142, 48], [142, 58]], rust).poly([[126, 49], [131, 45], [134, 50]], rust).rect(129, 49, 1, 9, rust).rect(132, 50, 1, 7, rust), ink);
  p.oval(125, 52, 1.6, 1.6, pale).rect(125, 52, 1, 2, ink).dot(122, 54, ink);
  for (const [x, y, r] of [[118, 44, 1], [115, 38, 1.6], [119, 32, 1]]) p.ring(x, y, r, r, pale);
  // The others, where it can see them, keep to the rocks.
  for (const [x, y, s] of [[14, 32, -1], [24, 24, -1], [28, 34, -1], [38, 28, -1], [238, 22, 1], [230, 31, 1], [247, 33, 1], [66, 109, -1], [80, 110, -1], [186, 107, 1]]) p.oval(x, y, 3, 1.3, mint).poly([[x - s * 2, y], [x - s * 6, y - 3], [x - s * 6, y + 3]], mint).line([[x - 2, y + 1], [x + 2, y + 1]], green).dot(x + s * 2, y, ink);
  return p;
};
