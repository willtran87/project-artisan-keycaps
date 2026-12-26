// Our own: a white tiled platform, drawn in true perspective, with the lines of the map running along its wall.
import { Pic, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A train coming in to a white tiled platform, with four coloured lines round the vault and a pigeon waiting.';

const pale = shades('#d4d3d6'), white = '#ebeaea', bright = '#fbfaf7', red = shades('#d2403a'), blue = shades('#3565b0'), pink = shades('#e58fb1'), green = shades('#2e9a57'), ink = '#22263a', dark = '#3a3f55', gold = '#f3cf6a', skin = ['#e6b796', '#b07a58'];

export default (w, h) => {
  const p = new Pic(w, h, white), vx = 96, vy = 47, f = 74;
  // Where a point in the tunnel lands on the mat: right, down and along, with the eye at nought.
  const at = (X, Y, z) => [vx + (X * f) / z, vy + (Y * f) / z];
  const lines = [red, blue, pink, green], CX = -0.2, CY = -0.12, FLOOR = 0.52, BED = 0.78, EDGE = -0.2;
  // Every dot looks down the tunnel and says what it meets first: floor, edge, track or tiles.
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const a = (x + 0.5 - vx) / f, b = (y + 0.5 - vy) / f, A = a * a + b * b, B = a * CX + b * CY, C = CX * CX + CY * CY - 1.3, z = (B + Math.sqrt(B * B - A * C)) / A;
    let best = z, what = 'tile';
    if (b > 0) { const zf = FLOOR / b; if (zf < best && a * zf > EDGE) { best = zf; what = 'floor'; } const zb = BED / b; if (zb < best && a * zb <= EDGE) { best = zb; what = 'bed'; } }
    if (a < 0) { const ze = EDGE / a, Y = b * ze; if (ze < best && Y > FLOOR && Y < BED) { best = ze; what = 'edge'; } }
    const X = a * best, Y = b * best, u = 1 / best;
    let c;
    if (what === 'tile') {
      const t = Math.atan2(Y - CY, X - CX), ring = best * 1.9, k = Math.floor(ring), r = ring - k, up = Y < -0.38;
      c = best > 4.6 ? ink : best > 3.2 ? dark : up ? white : bright;
      if (best <= 3.2) {
        // The four lines: along the wall at the height of a hand, and once each round the vault.
        const v = (Y + 0.02) / 0.052, n = Math.floor(v);
        if (u > 0.55 && best < 1.6 && (r < 0.05 || (!up && Math.abs((Y * 9) % 1) < 0.07))) c = pale[4];
        if (r > 0.44 && r < 0.68 && Y < 0) c = lines[k % 4][X > CX + 0.5 && up ? 3 : 4];
        if (v >= 0 && v < 4) c = lines[n][4];
        if (Y > 0.45) c = X > 0 ? blue[1] : dark;
        if (best > 2.2 && c === bright) c = pale[4]; else if (best > 2.2 && c === white) c = pale[3];
        if (X < EDGE - 0.4 && !up) c = c === bright ? pale[5] : c === pale[4] ? pale[3] : c;
      }
    } else if (what === 'floor') {
      const s = X - EDGE; c = s < 0.045 ? bright : s < 0.09 ? pale[1] : s < 0.13 ? gold : pale[3];
      if (c === pale[3] && best < 1.7 && (((best * 3.1) % 1 < 0.05 && best < 1.2) || Math.abs((X * 4 + 40) % 1) < 0.035)) c = pale[2];
      if (best > 2.4) c = s < 0.09 ? pale[4] : pale[2];
    } else if (what === 'edge') c = Y < FLOOR + 0.05 ? pale[1] : dark;
    else { const s = Math.abs(X - -0.42) < 0.018 || Math.abs(X - -0.86) < 0.018; c = s ? pale[5] : (best * 7) % 1 < 0.42 && X > -0.98 && X < -0.3 && best < 1.8 ? '#5a5260' : dark; if (best > 2.4) c = ink; }
    p.dot(x, y, c);
  }
  // Lamps along the vault.
  for (const z of [0.62, 0.95, 1.4, 2]) { const [x0, y0] = at(-0.02, -0.98, z), [x1, y1] = at(-0.02, -0.98, z * 1.22), [x2] = at(0.12, -0.98, z), [x3] = at(0.12, -0.98, z * 1.22); part(p, (l) => l.poly([[x0, y0], [x2, y0], [x3, y1], [x1, y1]], '#fff3c4'), pale[2]); }

  // Posters on the wall on the right: a hill, a cup, a wave. Each is a slice of the wall, so it leans with it.
  const poster = (z0, z1, draw) => {
    const X = 0.9, l = p.layer();
    for (let x = 0; x < w; x++) { const z = (X * f) / (x - vx); if (!(z > z0 && z < z1)) continue; const t = 1 - (z - z0) / (z1 - z0); for (let y = 0; y < h; y++) { const s = (((y - vy) * z) / f + 0.31) / 0.27; if (s >= 0 && s <= 1) l.dot(x, y, t < 0.07 || t > 0.93 || s < 0.05 || s > 0.95 ? bright : draw((t - 0.07) / 0.86, (s - 0.05) / 0.9)); } }
    l.outline(ink); p.put(l);
  };
  poster(0.435, 0.545, (t, s) => ((t - 0.68) ** 2 + (s - 0.3) ** 2 < 0.02 ? bright : s > 0.62 + 0.16 * Math.sin(t * 5 + 3) ? green[s > 0.8 ? 2 : 4] : s > 0.5 + 0.1 * Math.cos(t * 6) ? green[5] : gold));
  poster(0.58, 0.72, (t, s) => (s > 0.82 ? blue[2] : s > 0.42 && s < 0.76 && t > 0.24 && t < 0.62 ? bright : s > 0.48 && s < 0.66 && t >= 0.62 && t < 0.78 && !(s > 0.53 && s < 0.61 && t < 0.7) ? bright : s > 0.14 && s < 0.34 && Math.abs(t - 0.36 - 0.05 * Math.sin(s * 40)) < 0.045 ? blue[6] : blue[4]));
  poster(0.96, 1.2, (t, s) => (s > 0.7 ? red[2] : (t - 0.5) ** 2 + (s - 0.45) ** 2 < 0.05 ? gold : pink[4]));

  // The train, half out of the dark: its front, and its side going back into it.
  const Z = 1.12, L = -1.02, R = -0.27, T = -0.47, F = 0.7, near = (X, Y, z = Z) => at(X, Y, z);
  part(p, (l) => {
    const far = 4.4, quad = (Y0, Y1, z0, z1, c) => l.poly([near(R, Y0, z0), near(R, Y0, z1), near(R, Y1, z1), near(R, Y1, z0)], c);
    l.poly([near(R - 0.12, T, Z), near(R - 0.12, T, far), near(R, T + 0.1, far), near(R, F, far), near(R, F, Z), near(R, T + 0.1, Z)], red[2]);
    quad(-0.26, 0.1, Z * 1.06, 1.36, gold); quad(-0.26, 0.1, 1.66, 2, gold); quad(-0.26, 0.1, 2.3, 2.9, gold); quad(-0.33, 0.5, 1.42, 1.6, bright); quad(0.52, 0.7, Z, far, blue[2]);
    const [x0, y0] = near(L, T), [x1, y1] = near(R, F);
    l.blob([[x0, y1], [x0, y0 + 17], [x0 + 5, y0 + 5], [x0 + 15, y0], [x1 - 15, y0], [x1 - 5, y0 + 5], [x1, y0 + 17], [x1, y1]], red[4]);
  }, ink);
  const [fx, fy] = at(L, T, Z).map(Math.round), fw = Math.round((R - L) * f / Z);
  p.each((c, x, y) => (c === red[4] && x >= fx - 1 && x <= fx + fw && y > 60 ? (y > 88 ? blue[2] : y > 80 ? blue[4] : c) : c));
  part(p, (l) => l.blob([[fx + 5, fy + 33], [fx + 5, fy + 18], [fx + 12, fy + 9], [fx + 20, fy + 8], [fx + 21, fy + 33]], '#aee0ea').blob([[fx + fw - 5, fy + 33], [fx + fw - 5, fy + 18], [fx + fw - 12, fy + 9], [fx + fw - 20, fy + 8], [fx + fw - 21, fy + 33]], '#aee0ea').each((c, x, y) => (x + y * 0.7 > fx + 41 && x + y * 0.7 < fx + 45 ? bright : c)), ink);
  p.rect(fx + 23, fy + 9, fw - 45, 45, red[3]).rect(fx + 23, fy + 9, 1, 45, red[2]).rect(fx + fw - 23, fy + 9, 1, 45, red[2]);
  part(p, (l) => l.rect(fx + 11, fy + 23, 6, 9, blue[2]).rect(fx + 12, fy + 18, 4, 5, skin[0]).rect(fx + 11, fy + 16, 6, 2, ink), null);
  for (const x of [fx + 5, fx + fw - 11]) part(p, (l) => l.rect(x, fy + 43, 7, 5, '#fff3c4').rect(x + 1, fy + 44, 4, 3, bright), ink);
  part(p, (l) => l.rect(fx + 16, fy + 2, fw - 32, 5, ink).rect(fx + 18, fy + 4, fw - 37, 1, gold), null);

  // People waiting. Their eyes are all level with ours, however far off they stand, as they are on a real platform.
  const tiny = (X, z, c) => { const [x, y] = at(X, FLOOR, z).map(Math.round), k = Math.round((FLOOR * f) / z), n = Math.round(k * 0.3); part(p, (l) => l.rect(x, y - k + 2, n, Math.round(k * 0.24), skin[0]).rect(x, y - k, n, 3, ink).rect(x - 1, y - Math.round(k * 0.7), n + 2, Math.round(k * 0.45), c[4]).rect(x + n - 1, y - Math.round(k * 0.7), 2, Math.round(k * 0.45), c[2]).rect(x, y - Math.round(k * 0.26), 2, Math.round(k * 0.26), dark).rect(x + n - 2, y - Math.round(k * 0.26), 2, Math.round(k * 0.26), dark), ink); };
  tiny(0.16, 2, pink);
  tiny(0.3, 1.45, green);
  // One in a long coat, with a case, and a child who has seen the driver.
  p.rect(136, 102, 52, 2, pale[2]);
  part(p, (l) => l.rect(142, 88, 5, 13, dark).rect(151, 88, 5, 13, ink).rect(140, 99, 7, 3, ink).rect(149, 99, 7, 3, ink), ink);
  part(p, (l) => l.blob([[138, 91], [139, 72], [142, 62], [153, 62], [158, 70], [160, 91]], blue[4]).each((c, x) => (x > 154 ? blue[2] : x < 142 ? blue[5] : c)), ink);
  part(p, (l) => l.oval(147, 53, 6, 7, skin[1]).rect(141, 52, 2, 3, skin[1]).poly([[142, 49], [143, 45], [149, 44], [154, 47], [155, 59], [151, 57], [149, 50]], ink).rect(140, 44, 15, 3, dark).rect(143, 40, 10, 5, dark), ink);
  p.dot(143, 53, ink).dot(143, 52, ink);
  part(p, (l) => l.rect(142, 60, 13, 4, pink[4]).rect(150, 63, 4, 12, pink[3]).rect(142, 60, 13, 1, pink[6]), ink);
  part(p, (l) => l.line([[156, 68], [160, 78], [164, 82]], blue[2], 4).oval(165, 83, 2, 2, skin[1]), ink);
  part(p, (l) => l.rect(127, 86, 14, 15, '#a8683e').rect(127, 86, 14, 2, '#d09a68').rect(130, 86, 1, 15, '#d09a68').rect(137, 86, 1, 15, '#7d4a2c').rect(131, 83, 6, 1, ink).rect(131, 83, 1, 3, ink).rect(136, 83, 1, 3, ink), ink);
  part(p, (l) => l.rect(167, 95, 4, 7, dark).rect(173, 95, 4, 7, dark).blob([[165, 96], [166, 82], [170, 78], [176, 79], [179, 96]], gold).rect(176, 82, 6, 11, red[4]).rect(176, 82, 6, 2, red[5]), ink);
  part(p, (l) => l.oval(171, 72, 6, 6, skin[1]).blob([[165, 69], [167, 65], [174, 64], [178, 70], [177, 77], [174, 72]], ink).oval(178, 66, 2, 2, ink), ink);
  part(p, (l) => l.line([[167, 83], [160, 76], [158, 70]], gold, 3).oval(158, 68, 2, 2, skin[1]), ink);
  p.rect(167, 72, 1, 2, ink).rect(166, 75, 2, 1, red[2]);
  // The pigeon, well behind the yellow line, since it knows the rules.
  p.rect(102, 109, 16, 1, pale[2]);
  part(p, (l) => l.blob([[103, 99], [108, 96], [116, 99], [121, 104], [113, 106], [106, 105]], pale[2]).blob([[108, 99], [115, 100], [119, 104], [111, 103]], pale[4]).oval(104, 95, 3, 3, dark).rect(103, 97, 4, 3, green[4]).rect(99, 95, 2, 1, gold).rect(107, 107, 1, 3, red[4]).rect(111, 107, 1, 3, red[4]), ink);
  p.dot(103, 94, gold).line([[112, 103], [118, 104]], ink);
  return p;
};
