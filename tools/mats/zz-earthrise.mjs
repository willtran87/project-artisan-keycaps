// After Earthrise, taken from Apollo 8.
import { Pic, bands, hash, mix, shades } from './kit.mjs';

const night = '#0b0a14', sea = shades('#3f7fc4'), cloud = '#f4f2ee', shade = shades('#b9c6da'), land = shades('#a8875a'), dust = shades('#a7a3a4');
const { abs, floor, hypot, sin } = Math;

export default (w, h) => {
  const p = new Pic(w, h, night);
  // A few stars. The real picture has none, so they are faint.
  for (let i = 0; i < 46; i++) p.dot(floor(hash(i, 1, 0, 3) * w), floor(hash(i, 2, 0, 3) * 82), hash(i, 3, 0, 3) > 0.8 ? '#6b6a8c' : '#2c2a48');

  // The Earth, lit from the upper right, with its lower half gone in the dark.
  const cx = 133, cy = 30, r = 21, ball = p.layer(), light = (x, y) => ((x - cx) * 0.33 - (y - cy) * 0.94) / r;
  ball.oval(cx, cy, r, r, sea[4]);
  // Land, and clouds in long swirls.
  ball.blob([[139, 31], [144, 28], [149, 31], [150, 36], [145, 40], [141, 37]], land[4]).blob([[126, 15], [130, 13], [132, 16], [128, 18]], land[4]);
  ball.blob([[116, 26], [122, 28], [128, 33], [122, 33], [117, 30]], sea[3]).blob([[136, 22], [143, 20], [147, 24], [140, 26]], sea[3]);
  for (const [c, wide] of [[[[113, 26], [119, 20], [126, 22], [132, 17], [138, 13], [145, 15]], [2, 4, 3, 4, 2]], [[[121, 13], [128, 10], [136, 9], [142, 11]], [2, 3, 2]], [[[116, 32], [124, 27], [131, 30], [138, 28]], [2, 3, 1.6]], [[[128, 36], [134, 33], [140, 35]], [1.6, 2.6, 1.6]], [[[147, 18], [151, 23], [153, 30]], [1.6, 3, 2]], [[[146, 41], [149, 38], [152, 37]], [1.6, 2.2]], [[[117, 24], [120, 25], [121, 23]], 1.6], [[[136, 23], [141, 24], [146, 27]], [1, 1.8]]]) { ball.curve(c.map(([x, y]) => [x, y + 1]), shade[4], wide); ball.curve(c, cloud, wide); }
  ball.each((c, x, y) => { const d = hypot(x - cx, y - cy); if (d > r + 0.4) return night; const l = light(x, y); return l < -0.24 ? night : l < -0.17 ? ((x + y) & 1 ? night : mix(sea[4], sea[0], 0.75)) : l < -0.06 ? mix(c, sea[1], 0.6) : c; });
  p.put(ball, 0, 0, { only: (x, y) => hypot(x - cx, y - cy) <= r + 0.4 });
  // Air: a thin bright line along the lit edge.
  for (let a = 0; a < 360; a++) { const x = cx + r * Math.cos((a * Math.PI) / 180), y = cy + r * sin((a * Math.PI) / 180); if (light(x, y) > 0.1) p.dot(x, y, light(x, y) > 0.7 ? '#dff0ff' : sea[6]); }

  // The Moon's edge, sloping down to the right, and its craters getting flatter and closer together far off.
  const edge = (x) => 84 + x * 0.085 + sin(x * 0.11) * 1.2 + sin(x * 0.31 + 2) * 0.8 + (x > 26 && x < 60 ? 1.5 : 0);
  p.all((x, y) => (y >= edge(x) ? bands([dust[5], dust[4], dust[4], dust[3]], (u, v) => (v - edge(u)) / 26, { soft: 0.5 })(x, y) : null));
  p.all((x, y) => (y >= edge(x) && y < edge(x) + 1 ? dust[6] : null));
  const crater = (x, y, a, b) => { if (y - b < edge(x) + 1) return; p.oval(x, y, a, b, dust[2]); p.oval(x + a * 0.22, y + b * 0.35, a * 0.72, b * 0.6, dust[3]); p.all((u, v) => (abs(hypot((u - x) / (a + 1), (v - y) / (b + 1)) - 1) < 0.5 / b && v > y && u > x - a * 0.7 ? dust[6] : null)); };
  for (const [x, y, a, b] of [[20, 97, 9, 3], [58, 107, 14, 4], [8, 110, 8, 3], [96, 101, 7, 2], [92, 111, 5, 2], [122, 109, 11, 3], [150, 104, 6, 1.6], [168, 111, 8, 2.4], [196, 108, 7, 1.8], [218, 112, 7, 2], [40, 95, 5, 1.5], [70, 96, 5, 1.3], [32, 105, 4, 1.4]]) crater(x, y, a, b);
  for (let i = 0; i < 70; i++) { const x = floor(hash(i, 5, 0, 3) * w), y = floor(88 + hash(i, 6, 0, 3) * 26); if (y > edge(x) + 2 && p.get(x, y) !== dust[2]) { p.rect(x, y, 2, 1, dust[2]); p.rect(x, y + 1, 2, 1, dust[5]); } }
  return p;
};
