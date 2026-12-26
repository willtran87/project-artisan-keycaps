// After The Day the Earth Smiled, taken by Cassini.
import { Pic, hash, mix, shades } from './kit.mjs';

const night = '#0a0914', blue = '#7f98e6', gold = shades('#b9a377'), { abs, floor, hypot } = Math;

export default (w, h) => {
  const p = new Pic(w, h, night), cx = 115.5, cy = 58, flat = 0.3, far = (x, y) => hypot(x - cx, (y - cy) / flat);
  for (let i = 0; i < 90; i++) { const c = hash(i, 3, 0, 8); p.dot(floor(hash(i, 1, 0, 8) * w), floor(hash(i, 2, 0, 8) * h), c > 0.85 ? '#a9a6cc' : c > 0.5 ? '#4b4870' : '#28264a'); }
  // The wide faint ring: flat steps of blue, brightest above and below where the light comes through.
  const glow = (x, y) => { const d = far(x, y), a = abs(d - 116) / (d < 116 ? 26 : 44), up = Math.max(0, 1 - abs(x - cx) / 92); return d > 88 ? (1 - a) * (0.44 + 0.56 * up * up) : 0; };
  const steps = [null, ...[0.1, 0.18, 0.28, 0.42, 0.6, 0.85].map((t) => mix(night, blue, t))];
  p.all((x, y) => { const g = glow(x, y) * 7.4, k = Math.min(6, floor(g)), f = g - k; return g <= 0.4 ? null : steps[Math.min(6, k + (f > 0.8 && (x + y) & 1 ? 1 : 0))]; });
  // The main rings, from the outside in: [out to, colour].
  const rings = [[74, gold[6]], [73, gold[4]], [70, gold[3]], [67, gold[4]], [63, gold[2]], [60, night], [58, gold[2]], [55, gold[1]], [51, gold[3]], [48, gold[4]], [45, gold[2]], [41, gold[3]], [37, gold[1]], [33, gold[0]], [29, null]];
  p.all((x, y) => { const d = far(x, y); if (d > 74) return null; let c = null; for (const [r, k] of rings) if (d <= r) c = k; return c; });
  // One thin bright ring outside them.
  p.ring(cx, cy, 84, 84 * flat, mix(night, blue, 0.42));
  // Saturn itself, dark, with a bright rim.
  const r = 25;
  p.oval(cx, cy, r + 1, r + 1, gold[6]);
  p.oval(cx, cy, r, r, '#15121c');
  // The rings' light on its cloud tops, and their thin shadow above that.
  const bow = (y, wide, c) => p.all((u, v) => { const k = v - (cy + y + ((u - cx) ** 2) / 90); return k >= 0 && k < wide && hypot(u - cx, v - cy) < r - 0.5 ? c : null; });
  bow(-19, 3, '#241f22'); bow(-14, 3, '#08070c'); bow(-11, 1, '#2b2522'); bow(-10, 3, '#4d4330'); bow(-7, 2, '#6a5b3c'); bow(-5, 1, '#3a3228'); bow(-4, 2, '#211c20');
  // Seven moons and, below the rings on the right, the Earth.
  for (const [x, y] of [[24, 30], [52, 82], [196, 84], [206, 40], [168, 22], [38, 58]]) p.dots([[x, y], [x + 1, y]], '#e8e4f4');
  p.dots([[165, 83], [166, 83], [165, 84], [166, 84]], '#8fc4ff').dots([[164, 83], [167, 84], [165, 82], [166, 85]], '#3a5490');
  return p;
};
