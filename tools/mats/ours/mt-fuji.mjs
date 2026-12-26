// Our own: the tea harvest below the mountain, with paper carp up and the train going by.
import { Pic, bands, hash, noise } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Carp streamers over rows of tea, two pickers at work, and a white train passing below Mount Fuji.';

const { abs, floor, min, round, sin } = Math;
const sky = '#bcd8ea', teal = ['#1f5f7d', '#33809f', '#4fa9c9', '#86c8de'], pink = ['#7d2a6c', '#9c3c87', '#c14fa4', '#dd86c4'], white = '#f4f6f8', shade = '#c9dcea', tea = ['#4d6a2c', '#6d8a30', '#8ba335', '#a6b83a', '#c8d468'], ink = '#23394f', straw = ['#b98a45', '#dcb566', '#f0d592'], skin = '#e3b18d';

export default (w, h) => {
  const p = new Pic(w, h, bands(['#9ccbe3', sky, '#cfe4f0', '#e2eff5'], (x, y) => y / 66, { soft: 0.5 }));
  // Flat clouds, drawn as long bars with round ends.
  for (const [x, y, n] of [[92, 13, 40], [112, 19, 34], [226, 9, 44], [236, 15, 30], [96, 42, 28], [-8, 53, 40]]) p.rect(x + 2, y, n - 4, 5, white).rect(x, y + 1, n, 3, white);

  // The mountain, off to the right.
  const mx = 184, top = 15, foot = 70, side = (y) => 9 + 88 * ((y - top) / (foot - top)) ** 1.55;
  for (let y = top; y < foot; y++) for (let x = round(mx - side(y)); x <= mx + side(y); x++) {
    const u = (x - mx) / side(y), d = y - top, tooth = 15 + 7 * abs(((u * 4.2 + 9) % 1) * 2 - 1) + 4 * abs(((u * 9.7 + 9.3) % 1) * 2 - 1), dip = d < 2 && abs(x - mx) < 5, dark = u > 0.18 + 0.1 * sin(y / 3);
    if (!dip) p.dot(x, y, d < tooth ? (dark ? shade : white) : dark ? teal[1] : noise(u * 9 + 20, d / 26, 2) > 0.62 ? teal[3] : teal[2]);
  }
  // Blue hills in front, and dark cedars.
  for (let x = 0; x < w; x++) { const y = round(60 - 5 * sin(x / 31 + 2) - 2 * sin(x / 9)); for (let j = y; j < 74; j++) p.dot(x, j, '#6fa58a'); }
  for (let x = 0; x < w; x++) { const y = round(65 - 2.4 * abs(sin(x / 4.4)) - 1.5 * sin(x / 23)); for (let j = y; j < 76; j++) p.dot(x, j, '#3f7a68'); }

  // The train, already leaving.
  p.rect(0, 71, w, 3, '#8a9aa3').rect(0, 71, w, 1, shade);
  for (let x = 6; x < w; x += 34) p.rect(x, 55, 1, 17, ink).rect(x - 3, 56, 7, 1, ink);
  p.rect(0, 55, w, 1, '#5a7284');
  part(p, (l) => { l.blob([[96, 70], [101, 66], [112, 62], [122, 60], [140, 60], [140, 71], [97, 71]], white).rect(122, 60, 140, 11, white).rect(98, 68, 164, 1, teal[2]).rect(97, 70, 165, 2, shade).poly([[112, 64], [119, 61], [121, 65], [111, 65]], ink); for (let x = 128; x < w; x += 6) if ((x - 128) % 48 < 40) l.rect(x, 63, 4, 3, teal[0]); for (let x = 172; x < w; x += 48) l.rect(x, 60, 1, 11, shade); }, ink);

  // Tea, in long clipped hedges that run away from us.
  for (let y = 72; y < h; y++) for (let x = 0; x < w; x++) {
    const s = y - 62, q = (x - 128 + 0.012 * (y - 72) ** 2) / (s + 5) * 1.36 + 40.25, f = q - floor(q), bump = 0.05 * sin((y * 60) / s + floor(q) * 2);
    p.dot(x, y, f < 0.13 || f > 0.95 ? tea[0] : f < 0.36 + bump ? tea[4] : f < 0.68 + bump ? tea[3] : f < 0.85 ? tea[2] : tea[1]);
  }
  for (let i = 0; i < 150; i++) { const t = hash(i, 2, 3, 1), y = round(78 + t * 36), x = round(hash(i, 1, 3, 1) * w), c = p.get(x, y); if (c === tea[3]) p.dots([[x, y], [x + 1, y - 1]], tea[4]); else if (c === tea[4] && t > 0.3) p.dots([[x, y], [x + 1, y - 1], [x + 2, y]], '#e2e89a'); else if (c === tea[2]) p.dots([[x, y], [x + 1, y]], tea[1]); }

  // Carp on a pole: the wind goes in at the mouth and out at the tail.
  part(p, (l) => l.rect(15, 4, 2, 104, straw[0]).rect(15, 4, 1, 104, straw[2]).oval(16, 3, 2, 2, straw[1]), ink);
  const carp = (x, y, n, high, c, wave) => {
    const mid = (t) => y + 3.2 * sin(t * 5.4 + wave) * min(1, t * 3), half = (t) => high / 2 * (t < 0.72 ? 1 - 0.55 * (t / 0.72) ** 1.6 : 0.45 + (t - 0.72) * 2.4);
    p.line([[16, y - 3], [x, y - high / 2 + 1]], ink).line([[16, y - 3], [x, y + high / 2 - 1]], ink);
    const l = part(p, (q) => { for (let i = 0; i <= n; i++) { const t = i / n, a = mid(t) - half(t), b = mid(t) + half(t); for (let j = round(a); j <= round(b); j++) if (t < 0.86 || abs(j - mid(t)) > (t - 0.86) * high * 2.6) q.dot(x + i, j, c[2]); } q.poly([[x + n * 0.34, mid(0.34) + half(0.34) - 1], [x + n * 0.5, mid(0.5) + half(0.5) - 1], [x + n * 0.52, mid(0.5) + high * 0.78]], c[1]).poly([[x + n * 0.3, mid(0.3) - half(0.3) + 1], [x + n * 0.5, mid(0.5) - half(0.5) + 1], [x + n * 0.52, mid(0.5) - high * 0.7]], c[1]); }, ink);
    l.each((v, i, j) => {
      if (v === ink || v === c[1]) return v; const t = (i - x) / n, d = (j - mid(t)) / half(t);
      if (t < 0.05) return white; if (t > 0.78) return (j + round(t * 8)) % 3 === 0 ? c[1] : c[2]; if (d > 0.62) return white; if (t < 0.24) return d < -0.45 ? c[3] : c[2];
      const u = i - x + (floor((j - round(mid(t)) + 40) / 3) % 2) * 3, k = (j - round(mid(t)) + 40) % 3; return (u % 6 === 0 && k < 2) || (k === 2 && u % 6 > 3) ? c[0] : d < -0.5 ? c[3] : c[2];
    });
    p.put(l); const e = x + round(n * 0.14), ey = round(mid(0.14)) - 2; p.oval(e, ey, 2.4, 2.4, white).rect(e, ey - 1, 2, 2, ink).curve([[x + n * 0.24, mid(0.24) - half(0.24) + 1], [x + n * 0.27, mid(0.24)], [x + n * 0.23, mid(0.24) + half(0.24) - 1]], c[0]);
  };
  carp(24, 15, 76, 17, teal, 0.4); carp(24, 35, 64, 15, pink, 1.4); carp(24, 52, 50, 12, ['#c06a1e', '#d98a2c', '#eeaa3f', '#f8cf7a'], 2.2);

  // Two pickers in straw hats, each with a basket.
  const picker = (x, y, c, s) => {
    p.oval(x, y + 24, 13, 2, tea[0]);
    part(p, (l) => l.blob([[x + s * 7, y + 5], [x + s * 15, y + 6], [x + s * 15, y + 19], [x + s * 8, y + 20]], straw[1]).each((v, u, t) => ((u + t) % 3 === 0 ? straw[0] : v)).rect(min(x + s * 7, x + s * 15), y + 4, 9, 2, tea[3]), ink);
    part(p, (l) => l.blob([[x - 8, y + 26], [x - 9, y + 12], [x - 5, y + 3], [x + 5, y + 3], [x + 9, y + 12], [x + 8, y + 26]], c[2]).each((v, u) => (u < x - 4 ? c[3] : u > x + 4 ? c[1] : v)).rect(x - 8, y + 16, 17, 2, white), ink);
    part(p, (l) => l.line([[x - s * 5, y + 7], [x - s * 11, y + 14], [x - s * 17, y + 17]], c[2], 4).rect(x - s * 18 - 1, y + 16, 4, 3, skin), ink);
    part(p, (l) => l.oval(x, y, 5, 5, skin).rect(x - 5, y + 5, 11, 2, white), ink);
    p.dot(x - s * 3, y + 1, ink).dot(x, y + 1, ink).dot(x - s * 2, y + 3, '#b5624f').dots([[x - s * 17, y + 14], [x - s * 18, y + 13], [x - s * 16, y + 13], [x - s * 17, y + 12]], tea[4]);
    part(p, (l) => l.poly([[x - 12, y - 3], [x - 2, y - 11], [x + 2, y - 11], [x + 12, y - 3], [x + 6, y - 2], [x - 6, y - 2]], straw[1]).each((v, u, t) => (u > x + 3 ? straw[0] : u < x - 3 ? straw[2] : v)), ink);
  };
  picker(182, 78, teal, -1); picker(236, 82, pink, 1);
  // The hedge they are working on.
  const hedge = part(p, (l) => { for (let x = 156; x < w; x += 9) l.oval(x + 3, 108 + 1.6 * sin(x), 8, 7, tea[3]); l.rect(154, 108, 106, 10, tea[3]); }, tea[0]);
  hedge.each((c, x, y) => (c === tea[0] ? c : y < 104 + 1.6 * sin(x / 3) ? tea[4] : y > 111 + sin(x / 2) ? tea[2] : c)); p.put(hedge);
  for (let i = 0; i < 24; i++) { const x = 156 + round(hash(i, 1, 8, 1) * 98), y = 104 + round(hash(i, 2, 8, 1) * 10); p.dots([[x, y], [x + 1, y - 1], [x + 2, y]], i % 2 ? '#e2e89a' : tea[1]); }
  return p;
};
