// Our own: a piece of needlework that was put down in the middle of a hill.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Hills and an orange sun half stitched in a wooden hoop, the needle still in, with spools and scissors.';

const { PI, abs, cos, floor, hypot, round, sin } = Math;
const cloth = shades('#e8e5e2'), blue = shades('#4f78b0'), orange = shades('#e08a4c'), navy = shades('#27405f'), ink = '#16253a', wood = shades('#c99a68'), pale = shades('#a9c0dc'), steel = shades('#a4a9b4');

/** Satin stitch: threads side by side at an angle, each with its own short lengths. */
const satin = (tone, turn, long = 9) => (x, y) => { const u = round(x * cos(turn) + y * sin(turn)), v = round(-x * sin(turn) + y * cos(turn)), k = floor((u + 400 + floor(hash(v, 3, 5, 1) * long)) / long); return (u + 400 + floor(hash(v, 3, 5, 1) * long)) % long === 0 ? tone[2] : (v + k) % 3 === 0 ? tone[5] : v % 2 ? tone[3] : tone[4]; };

/** A spool lying down, `long` from end to end and `wide` across, turned by `turn`. */
function spool(p, cx, cy, long, wide, turn, tone) {
  const k = cos(turn), s = sin(turn), r = long;
  p.oval(cx + 3, cy + 4, long * 0.5, wide * 0.42, cloth[3], turn);
  part(p, (l) => {
    for (let y = floor(cy - r); y < cy + r; y++) for (let x = floor(cx - r); x < cx + r; x++) {
      const u = (x - cx) * k + (y - cy) * s, v = (y - cy) * k - (x - cx) * s, end = abs(u) > long / 2 - 4, t = v / (wide / 2);
      if (abs(u) > long / 2 || abs(v) > wide / 2 - (end ? 0 : 2)) continue;
      if (end) l.dot(x, y, abs(u) < long / 2 - 3 ? wood[1] : t < -0.6 ? wood[6] : t > 0.5 ? wood[3] : wood[4]);
      else l.dot(x, y, (round(u + v * 0.25) + 60) % 3 === 0 ? tone[t > 0.4 ? 1 : 3] : t < -0.55 ? tone[4] : t < -0.2 ? tone[6] : t > 0.4 ? tone[2] : tone[4]);
    }
  }, ink);
}

export default (w, h) => {
  // The cloth, with long soft folds.
  const p = new Pic(w, h, (x, y) => bands([cloth[4], cloth[5], cloth[5], cloth[6], cloth[5]], () => 0.55 + 0.42 * sin(x / 31 + y / 46 + 1.1 * sin(y / 38) + 4.4), { soft: 0.7 })(x, y));
  // Its hem, with a running stitch all the way round.
  p.rect(0, 0, w, 3, cloth[3]).rect(0, 3, w, 1, cloth[2]).rect(0, h - 4, w, 4, cloth[3]).rect(0, h - 5, w, 1, cloth[2]);
  for (let x = 2; x < w; x += 8) p.rect(x, 6, 5, 1, blue[4]).rect(x, h - 8, 5, 1, orange[4]);

  // The hoop's shadow, then what is stitched in it.
  const [cx, cy, r] = [66, 57, 48];
  p.oval(cx + 4, cy + 5, r + 2, r + 2, cloth[3]);
  const art = p.layer(), hill = (points, c) => art.poly([...smooth(points), [130, 120], [0, 120]], c);
  art.oval(cx, cy, r, r, cloth[6]);
  // The sun, in rings of short stitches with rays.
  for (let i = 0; i < 18; i++) { const a = i * PI / 9; art.line([[80 + 17 * cos(a), 37 + 17 * sin(a)], [80 + (i % 2 ? 20 : 23) * cos(a), 37 + (i % 2 ? 20 : 23) * sin(a)]], orange[4]); }
  art.oval(80, 37, 14, 14, (x, y) => { const d = hypot(x - 80, y - 37), a = Math.atan2(y - 37, x - 80); return round(a * 14) % 3 === 0 ? orange[3] : round(d) % 5 === 0 ? orange[6] : d < 6 ? orange[5] : orange[4]; });
  // Clouds in running stitch, and two birds.
  for (const [x, y, n] of [[30, 28, 4], [26, 32, 5], [36, 36, 3], [54, 17, 3], [50, 21, 4]]) for (let i = 0; i < n; i++) art.rect(x + i * 6, y, 4, 1, i % 2 ? pale[4] : blue[5]);
  for (const [x, y] of [[48, 44], [57, 40]]) art.line([[x - 4, y - 2], [x - 1, y], [x + 2, y - 2]], navy[4]);
  // Three hills. The last one stops where the evening did.
  hill([[10, 66], [28, 54], [46, 62], [66, 50], [90, 58], [120, 48]], satin(pale, 0.5));
  hill([[10, 74], [34, 68], [58, 76], [84, 64], [120, 72]], satin(blue, -0.45));
  const front = [[10, 92], [30, 80], [52, 84], [74, 94], [96, 84], [120, 80]];
  hill(front, cloth[6]);
  const done = smooth(front), stop = (y) => 78 - (y - 84) * 0.6;
  hill(front, (x, y) => (x < stop(y) + (hash(y, 8, 2, 1) * 6 - 3) ? satin(navy, 0.3, 12)(x, y) : null));
  done.filter(([x]) => x > 80).forEach(([x, y], i) => { if (i % 4 < 2) art.dot(x, y, blue[4]).dot(x + 1, y, blue[4]); });
  for (const [x, y, n] of [[92, 92, 7], [101, 90, 6]]) art.line([[x, y - n], [x - 3, y - 1]], pale[3]).line([[x, y - n], [x + 3, y - 1]], pale[3]).line([[x - 3, y], [x + 3, y]], pale[3]);
  // Firs in long stitches, and a house with the lamp lit.
  for (const [x, y, n] of [[26, 86, 17], [34, 84, 13], [70, 95, 14], [63, 92, 18]]) for (let i = 0; i < n; i += 2) { const a = 1 + i * 0.34; art.line([[x, y - n + i - 1], [x - a, y - n + i + 1]], navy[1]).line([[x, y - n + i - 1], [x + a, y - n + i + 1]], navy[2]).dot(x, y - n + i, blue[5]); }
  art.rect(43, 76, 13, 10, (x, y) => (y % 2 ? cloth[6] : cloth[4])).poly([[40, 76], [49, 68], [59, 76]], (x, y) => ((x + y) % 3 ? orange[4] : orange[2])).rect(46, 79, 3, 3, orange[5]).rect(51, 79, 3, 7, navy[2]).rect(53, 69, 2, 4, navy[3]);
  p.put(art, 0, 0, { only: (x, y) => hypot(x - cx, y - cy) < r });

  // The hoop itself and its brass screw.
  const ring = p.layer().ring(cx, cy, r + 1, r + 1, wood[4], 0, 5);
  ring.each((c, x, y) => { const d = hypot(x - cx, y - cy) - r - 1, lit = (x - cx) + (y - cy) < 0; return d > 1.4 ? (lit ? wood[6] : wood[2]) : d < -1.2 ? (lit ? wood[2] : wood[5]) : (floor(Math.atan2(y - cy, x - cx) * 20) % 9 === 0 ? wood[3] : wood[4]); }).outline(ink);
  p.put(ring);
  part(p, (l) => l.line([[101, 23], [108, 16]], orange[3], 5).line([[105, 10], [114, 19]], orange[4], 4).line([[105, 9], [114, 18]], orange[6]).line([[103, 19], [105, 17]], orange[5]), ink);

  // One long thread from the last stitch, through the needle, to its spool.
  const thread = (points, c) => { p.line(smooth(points).map(([x, y]) => [x + 1, y + 2]), cloth[3], 2); p.line(smooth(points), c[3], 2); p.line(smooth(points).map(([x, y]) => [x, y - 0.6]), c[5]); };
  spool(p, 214, 36, 40, 27, -0.35, navy);
  thread([[84, 90], [96, 80], [110, 88], [126, 86]], navy);
  thread([[126, 86], [142, 74], [132, 58], [124, 44], [140, 34], [156, 46], [150, 64], [160, 76], [178, 68], [186, 52], [200, 48], [207, 50]], navy);
  p.line([[113, 95], [138, 82]], cloth[3], 3);
  part(p, (l) => l.line([[110, 92], [116, 90], [136, 80]], steel[5], [1, 2.4, 3]).line([[128, 84], [134, 81]], ink), ink);
  p.line([[118, 88], [126, 84]], cloth[6]);

  // More spools, a pair of small scissors, buttons and snips of thread.
  spool(p, 238, 72, 34, 24, 1.15, orange); spool(p, 171, 24, 28, 20, 0.3, pale);
  p.line([[178, 101], [206, 86]], cloth[3], 4);
  part(p, (l) => l.poly([[166, 83], [198, 91], [196, 95], [180, 92]], steel[4]).line([[167, 83], [196, 91]], steel[6]), ink);
  part(p, (l) => l.poly([[165, 100], [180, 91], [197, 87], [199, 91], [182, 96]], steel[5]).line([[168, 99], [182, 92]], cloth[6]).oval(189, 91, 1.4, 1.4, ink), ink);
  part(p, (l) => l.line([[196, 93], [203, 97]], orange[3], 4).ring(210, 101, 8, 5, orange[3], 0.4, 3).line([[197, 89], [204, 84]], orange[4], 4).ring(211, 80, 8, 5, orange[4], -0.4, 3).ring(211, 79, 7, 4, orange[6], -0.4), ink);
  for (const [x, y, c] of [[146, 100, blue], [156, 93, orange], [250, 24, blue], [242, 103, navy]]) { p.oval(x + 2, y + 2, 6, 6, cloth[3]); part(p, (l) => l.oval(x, y, 5, 5, c[4]).ring(x, y, 4, 4, c[5]).dots([[x - 1, y - 1], [x + 1, y - 1], [x - 1, y + 1], [x + 1, y + 1]], c[1]), ink); }
  for (const [pts, c] of [[[[8, 100], [14, 95], [18, 103], [24, 100]], orange], [[[6, 14], [12, 20], [8, 26]], blue], [[[132, 16], [140, 12], [146, 19], [152, 14]], orange], [[[224, 100], [230, 95], [228, 105]], blue], [[[186, 14], [194, 10], [198, 17]], blue], [[[122, 102], [130, 106], [136, 100]], orange], [[[250, 44], [255, 52], [250, 58]], orange]]) p.curve(pts, c[4]);
  return p;
};
