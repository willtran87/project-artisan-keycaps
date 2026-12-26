// An artisan case as a solid thing, for turning it over in your collection. It is built from the same
// `look` in cases.js that caseart.js paints from above, so whatever a case has there, it has here.
//
// The places are the real number, and so is what each case is made of, how far it tips and what is on it.
// How high its walls are is a guess for most of them: high enough for a cap where there is a lid, and low
// for a tray. A lid lies on it, shut, and you look in through the glass.
//
// In millimetres, and z = 0 is the desk.

import { Mesh, circleOf, ringOf, shades } from './facets.js';
import { rowsOf, seatsOf } from '../gear/caseart.js';
import { hash } from './noise.js';

const { abs, atan2, cos, floor, hypot, max, min, round, sin, PI } = Math;
const CELL = 19.05, RIM = 7;                           // from one place to the next, and how wide the edge round them is
const GLOW = ['#ff5c8a', '#ffb13d', '#fff06a', '#54e08c', '#4fc3ff', '#a584ff'];

/** Is it made of clear plastic, all of it, and does it have a lid you can see through? */
const plastic = ({ about, look }) => !look.glass && !look.frost && !look.print && /acrylic|clear lid/i.test(about);
export const lidded = ({ name, look }) => !!look.glass || (!!look.clear && !look.wedge && !/\btray\b/i.test(name));
/** How far it tips towards you, in degrees. */
const tipOf = ({ about, look }) => { const said = Number(/(\d+) degrees/.exec(about)?.[1]); return said || (look.terminal ? 58 : look.stand ? 15 : look.wedge ? (look.slope ? 24 : 9) : look.roll ? 6 : look.pins && /tipped/.test(about) ? 5 : /sets how far it tips/.test(about) ? 9 : 0); };

export function solidCase(box) {
  const { look, name } = box, { cols } = look, rows = rowsOf(box), m = new Mesh(), lid = lidded(box), glassy = plastic(box), tray = !lid;
  // The part with the places, and what goes on past it: a groove or a cat's head at the back, and the rest of a console at the front.
  const X = (cols * CELL) / 2, Y = (rows * CELL) / 2, back = look.groove ? 15 : look.cat ? 24 : 0, front = look.chin ? 34 : 0, x1 = X + RIM, y0 = -Y - RIM - front, y1 = Y + RIM + back;
  const H = look.slab ? 9 : tray ? 12 : 23, bed = look.slab ? 9 : 7, pale = look.pale ? 0.35 : 0, r = look.cut ? 9 : 3, bends = look.cut ? 1 : 3, metal = !look.wood && !look.print && !look.frost && !glassy && !look.swirl && !look.drip && !look.holes && !look.slab && !/resin|cast|printed/i.test(box.about);
  const tones = (hex, clear) => shades(hex, clear), shell = tones(look.shell, look.frost || glassy), floor_ = tones(look.bed), dark = tones('#141218'), seed = [...name].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 997, 7);
  const speck = (x, y, z, k = 1) => hash(floor(x / k) + 500, floor(y / k) + 500, floor(z / k) + 50, seed);

  // --- how it stands ---

  const tip = (tipOf(box) * PI) / 180, lift = look.base ? 8 : look.fins ? 9 : look.roll ? 3 : 0, [c, s] = [cos(tip), sin(tip)], Z = look.terminal ? 9 : 0;
  const pose = { to: ([x, y, z]) => [x, y0 + (y - y0) * c - z * s, (y - y0) * s + z * c + lift + Z], from: ([x, y, z]) => [x, y0 + (y - y0) * c + (z - lift - Z) * s, (z - lift - Z) * c - (y - y0) * s] };
  m.pose = pose;

  // --- what it is made of ---

  /** Grain, layers, speckles and whatever else runs through all of it. */
  function skin(x, y, z, n, t) {
    t += pale;
    if (look.wood) { const g = hash(floor((x + 400) / 9 + hash(floor(y / 1.2) + 300, floor(z / 1.2) + 60, 3, seed) * 9), floor((n[2] > 0.5 ? y : z) / 1.1) + 300, 2, seed); return t + (g > 0.78 ? 0.7 : g < 0.26 ? -0.7 : 0); }
    if (look.print) return t - (abs(n[2]) > 0.6 ? (floor((x + y) / 1.6) & 1 ? 0.3 : 0) : floor(z / 1.5) & 1 ? 0.55 : 0);
    if (look.frost) return min(6, t + 0.3 + (speck(x, y, z, 1.4) > 0.8 ? 0.4 : 0));
    if (look.speckle && speck(x, y, z, 1.7) > 0.965) return [2.6, tones(look.speckle)];
    if (look.swirl) { const w = sin(x * 0.09 + 2.6 * sin(y * 0.055 + z * 0.09) + 1.4 * sin(x * 0.03 - y * 0.08)); return w > 0.72 ? [min(6, t + 0.5), tones(look.swirl)] : w < -0.8 ? t - 0.7 : t; }
    if (look.holes) for (let i = 0; i < 26; i++) {
      // A hole is a round dent, wherever one of these comes to the surface.
      const a = hash(i, 1, 1, seed), b = hash(i, 2, 1, seed), side = i % 4, q = [(a * 2 - 1) * x1, y0 + b * (y1 - y0), 3 + hash(i, 3, 1, seed) * (H - 5)];
      if (side === 0) q[1] = y0; else if (side === 1) q[1] = y1; else if (side === 2) q[0] = -x1; else q[0] = x1;
      const far = hypot(x - q[0], y - q[1], z - q[2]), big = 1.8 + hash(i, 4, 1, seed) * 2.6;
      if (far < big) return [far > big - 0.9 ? 1.6 : 2.6, tones(look.holes)];
    }
    return t;
  }
  /** Which square of the grid that is, and where in it. */
  const spot = (x, y) => { const i = floor((x + X) / CELL), j = floor((Y - y) / CELL); return { i, j, n: j * cols + i, u: x + X - (i + 0.5) * CELL, v: y - Y + (j + 0.5) * CELL }; };

  const wall = (x, y, z, n, t) => {
    const [fx, fy] = [abs(x) > x1 - 0.4, y < y0 + 0.4];
    // What is only on the outside of it.
    if (look.drip && z > H - 4 - 3.4 * max(0, sin(x * 0.42 + y * 0.42 + seed)) ** 2) return [min(6, t + 0.4), tones(look.drip)];
    if (look.joins && (fx || fy || y > y1 - 0.4) && abs(z - H / 2) < 1.6 && [0.25, 0.5, 0.75].some((f) => abs((fx ? (y - y0) / (y1 - y0) : (x + x1) / (2 * x1)) - f) * (fx ? y1 - y0 : 2 * x1) < 1.7)) return [5, tones(look.joins)];
    if (look.glow && z < 3) return [5.2, tones(GLOW[floor(((x + y + 900) / 26) % GLOW.length)])];
    if (look.lightbar && fy && z < 3.2) return [6, tones(look.lightbar)];
    if (look.panel && fy) {
      const w = (x + x1) / (2 * x1), q = z / H;
      if (w > 0.06 && w < 0.33 && q > 0.2 && q < 0.85) return (floor(z / 3.2) & 1 ? t + 0.5 : t - 1.1);
      if (w > 0.38 && w < 0.64 && q > 0.14 && q < 0.86) return w < 0.395 || w > 0.625 || q < 0.2 || q > 0.8 ? 0.9 : abs(w - 0.51) < 0.012 ? 1 : t - 0.4;
      if (w > 0.7 && w < 0.95 && q > 0.2 && q < 0.8) return floor(x / 2.2) & 1 ? 0.7 : t;
    }
    if (look.badge && fy && abs(x) < 9 && abs(z - H / 2) < 2.6) return [abs(x) > 8 || abs(z - H / 2) > 1.9 ? 3 : 5, tones(look.badge)];
    return skin(x, y, z, n, z < 1.2 ? t - 0.8 : t);
  };

  /** Something cut into a flat place, so that a shade more of it is dark. */
  const star = (u, v) => { const R = CELL * 0.38, d = hypot(u, v); if (abs(d - R) < 0.7) return true; for (let k = 0; k < 5; k++) { const a = (k * 2 * PI) / 5, b = ((k + 2) * 2 * PI) / 5, p = [sin(a) * R, cos(a) * R], q = [sin(b) * R, cos(b) * R], l = hypot(q[0] - p[0], q[1] - p[1]), e = ((u - p[0]) * (q[0] - p[0]) + (v - p[1]) * (q[1] - p[1])) / (l * l); if (e >= 0 && e <= 1 && abs((u - p[0]) * (q[1] - p[1]) - (v - p[1]) * (q[0] - p[0])) / l < 0.6) return true; } return false; };
  const spark = (u, v) => abs(u) * abs(v) < 2.2 && max(abs(u), abs(v)) < 6;
  const seats = new Set(seatsOf(box)), gaps = new Set(look.gap ?? []);
  // A cat with its eyes shut, looking up at you from the end of the case.
  const cat = (x, y) => { const v = y - (Y + RIM + 9), eye = (cx) => abs(hypot(x - cx, v - 1) - 4.6) < 0.8 && v < 1.4; return eye(-x1 * 0.5) || eye(x1 * 0.5) || (abs(hypot(abs(x) - 2.6, v + 3) - 2.6) < 0.7 && v < -2.6) || (abs(x) < 1.4 && abs(v + 1.6) < 0.8); };

  const rim = (x, y, z, n, t) => {
    if (look.drip) return [min(6, t + 0.2), tones(look.drip)];
    if (look.ringlight && max(abs(x) - X, abs(y) - Y) < 4) return [6, tones(look.ringlight)];
    if (look.cat && y > Y + RIM && cat(x, y)) return 0.8;
    if (look.groove && y > Y + RIM) { const v = (y - Y - RIM - 5) / 4.5; if (abs(v) < 1 && abs(x) < x1 - 5) return skin(x, y, z, n, t + v * 1.6 - 0.8); }
    if (look.chin && y < -Y - RIM) { const u = x - x1 * 0.55, v = y - y0 - 12; if (abs(u) < 11 && abs(v) < 6.5 && ((u + v * 0.5 + 60) % 4.4) < 1.6) return 0.9; if (abs(y + Y + RIM + 5) < 0.7 && x < x1 * 0.2 && x > -x1 + 6) return t - 1.2; }
    if (look.etched && y < -Y && abs(y + Y + RIM / 2) < 1.6 && abs(x) < 17 && speck(x, 0, 0, 2.4) > 0.34) return [3, tones(look.etched)];
    return skin(x, y, z, n, t);
  };

  const lights = look.lights || look.lit, floorAt = (x, y, z, n, t) => {
    const { i, j, n: q, u, v } = spot(x, y), e = max(abs(u), abs(v));
    if (gaps.has(q) || !seats.has(q)) {
      if (look.mark === 'star' && star(u, v)) return [0.9, shell];
      if (look.mark === 'spark' && spark(u, v)) return [1, shell];
      return skin2(x, y, z, n, [t + 0.4, shell]);
    }
    if (look.open) return skin2(x, y, z, n, [t, floor_]);
    if (e > CELL / 2 - 0.8) return skin2(x, y, z, n, [t + 0.1, floor_]);
    if (lights) { const lamp = look.lit ?? GLOW[(q + j) % GLOW.length]; return e < 4.6 && e > 3 ? [5, tones(lamp)] : e <= 3 ? [6, tones('#ffffff')] : [5, tones(lamp)]; }
    // The edge of the recess throws a little shadow into it.
    return skin2(x, y, z, n, [t - (v > CELL / 2 - 2.2 || u < -CELL / 2 + 2 ? 1.6 : 0.75), floor_]);
  };
  const skin2 = (x, y, z, n, [t, own]) => { if (!look.wood && !look.swirl && !look.print) return [t, own]; const got = skin(x, y, z, n, t); return typeof got === 'number' ? [got, own] : got; };

  // --- the body ---

  const finish = metal ? 'satin' : undefined, body = m.mat({ tones: shell, finish, at: wall, glass: glassy ? 0.62 : undefined }), top = m.mat({ tones: shell, finish, at: rim, glass: glassy ? 0.7 : undefined }), base = m.mat({ tones: floor_, at: floorAt }), well = m.mat({ tones: floor_, at: (x, y, z, n, t) => skin2(x, y, z, n, [min(4, t) - 0.6, floor_]) }), under = m.mat({ tones: shell, finish, at: (x, y, z, n, t) => { const e = min(x1 - abs(x), y - y0, y1 - y); return e < 2 ? t : hypot(x1 - 9 - abs(x), min(y - y0, y1 - y) - 9) < 4 ? [1.4, dark] : skin2(x, y, z, n, [t - 0.35, shell]); } });
  const outer = ringOf(-x1, x1, y0, y1, r, bends), soft = ringOf(-x1 + 1, x1 - 1, y0 + 1, y1 - 1, max(1, r - 1), bends);
  m.loft([[outer, 0], [outer, H - 1], [soft, H]], body, { lid: null, foot: under });
  if (look.slab) m.flat(soft, H, top);
  else {
    // The top is a frame round the places, in four pieces, with what is past them.
    const mid = ringOf(-X, X, -Y, Y);
    const strip = (a, b) => m.quad([...a[0], H], [...a[1], H], [...b[1], H], [...b[0], H], top), n = soft.length;
    // Each point of the outside goes to the nearest corner of the hole.
    const near = soft.map(([x, y]) => (y < 0 ? (x < 0 ? 0 : 1) : x < 0 ? 3 : 2));
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; strip([soft[i], soft[j]], [mid[near[i]], mid[near[j]]]); }
    if (!look.open || lid) m.loft([[mid, bed], [mid, H]], well, { lid: null, inside: true });
    m.flat(mid, bed, base);
  }

  // --- the places ---

  const postTones = look.lights || look.lit ? shell : floor_, post = m.mat({ tones: postTones, at: (x, y, z, n, t) => t - (look.frost ? 0.6 : 1.3) }), foot = m.mat({ tones: tones('#d5d9dd'), finish: 'satin' }), ramp = m.mat({ tones: floor_, at: (x, y, z, n, t) => t }), side = m.mat({ tones: floor_, at: (x, y, z, n, t) => t - 1 }), square = m.mat({ tones: floor_, at: (x, y, z, n, t) => t });
  for (const n of seats) {
    const cx = ((n % cols) + 0.5) * CELL - X, cy = Y - (floor(n / cols) + 0.5) * CELL, half = CELL / 2 - 1;
    if (look.open) { m.pin(cx, cy, 3.3, bed, bed + 3.4, foot, { k: 10, tip: 0.6, foot: null }); continue; }
    if (look.slab) {
      m.loft([[ringOf(cx - half, cx + half, cy - half, cy + half), H], [ringOf(cx - half + 2.6, cx + half - 2.6, cy - half + 2.6, cy + half - 2.6), H + 4]], square, { lid: null });
      m.flat(ringOf(cx - half + 2.6, cx + half - 2.6, cy - half + 2.6, cy + half - 2.6), H + 4, m.mat({ tones: floor_, at: (x, y, z, q, t) => (max(abs(x - cx), abs(y - cy)) < 4 ? t - 0.9 : t) }));
      continue;
    }
    let up = bed;
    if (look.slope && !tip) {
      // Each place is a little ramp, so that the caps lean towards you.
      const [a, b, p, q] = [cx - half, cx + half, cy - half, cy + half], high = bed + 5;
      m.quad([a, p, bed + 0.2], [b, p, bed + 0.2], [b, q, high], [a, q, high], ramp); m.quad([b, q, bed], [a, q, bed], [a, q, high], [b, q, high], side); m.quad([a, q, bed], [a, p, bed], [a, p, bed + 0.2], [a, q, high], side); m.quad([b, p, bed], [b, q, bed], [b, q, high], [b, p, bed + 0.2], side);
      up = bed + 2;
    }
    m.box(cx - 2, cx + 2, cy - 0.65, cy + 0.65, up, up + 4.2, post, { foot: null }); m.box(cx - 0.65, cx + 0.65, cy - 2, cy + 2, up, up + 4.2, post, { foot: null });
  }
  for (const n of gaps) {
    const cx = ((n % cols) + 0.5) * CELL - X, cy = Y - (floor(n / cols) + 0.5) * CELL;
    if (look.mark === 'badge') { const brass = m.mat({ tones: tones('#d9ab4e'), finish: 'brushed' }); m.loft([[ringOf(cx - 7.6, cx + 7.6, cy - 7.6, cy + 7.6, 1.5), bed], [ringOf(cx - 7.6, cx + 7.6, cy - 7.6, cy + 7.6, 1.5), H - 0.6], [ringOf(cx - 6.8, cx + 6.8, cy - 6.8, cy + 6.8, 1.5), H]], brass); }
    if (look.mark === 'screw' || look.mark === 'magnet') m.pin(cx, cy, 4, bed, bed + (look.mark === 'screw' ? 7 : 1.6), m.mat({ tones: tones(look.mark === 'screw' ? '#dfe3e6' : '#70757d'), finish: 'satin', at: (x, y, z, q, t) => (look.mark === 'screw' && q[2] > 0.5 && hypot(x - cx, y - cy) < 1.7 ? 1 : t) }), { tip: 0.6, foot: null });
  }
  if (look.plate) {
    // A nameplate, screwed on, with a light that runs round its crest.
    const [px, py, pw, ph] = look.plate, a = -X + px * CELL + 0.8, b = a + pw * CELL - 1.6, q = Y - py * CELL - 0.8, p = q - ph * CELL + 1.6, cx = (a + b) / 2, cy = (p + q) / 2;
    m.box(a, b, p, q, bed, H - 1, m.mat({ tones: tones('#3b3f42'), finish: 'satin', at: (x, y, z, n, t) => { if (n[2] < 0.5) return t; const d = hypot(x - cx, y - cy); if (abs(d - 10) < 1.3) return [5, tones(GLOW[floor(((atan2(y - cy, x - cx) / PI + 1) / 2) * 5.99)])]; if (hypot(abs(x - cx) - (b - a) / 2 + 3.5, abs(y - cy) - (q - p) / 2 + 3.5) < 1.5) return [5, tones('#c9ccd0')]; return d < 2.2 ? [4.5, tones('#8b9094')] : t; } }), { foot: null });
  }

  // --- what is on the edge of it ---

  const thing = (hex, how) => m.mat({ tones: tones(hex), finish: 'satin', ...how }), edge = -Y - RIM / 2;
  if (look.bar) m.box(-x1 + 4, x1 - 4, edge - 2, edge + 2, H - 0.2, H + 2.4, thing(look.bar, { finish: 'brushed' }), { foot: null });
  if (look.knob) m.pin(0, edge, 3, H, H + 5, thing(look.knob), { tip: 0.8, foot: null });
  if (look.pins) for (const x of [-1, 1]) for (const y of [-1, 1]) m.pin(x * (x1 - 3.4), (y0 + y1) / 2 + y * ((y1 - y0) / 2 - 3.4), 2.1, H, H + 1.8, thing(look.pins), { tip: 0.5, k: 10, foot: null });
  if (look.ring) { const q = [x1 - 9, edge]; m.pin(...q, 3, H, H + 1.6, thing(look.ring, { at: (x, y, z, n, t) => (n[2] > 0.5 && hypot(x - q[0], y - q[1]) < 1.5 ? 0.8 : t) }), { foot: null }); }
  if (look.cat) for (const x of [-1, 1]) { const cx = x * (x1 - 11), p = [cx - 8, y1 - 1], q = [cx + 8, y1 - 1], o = [cx + x * 2, y1 + 11]; m.loft([[[p, q, o, o], 0], [[p, q, o, o], H - 1]], body, { lid: null, foot: under }); m.flat([p, q, o, o], H - 1, top); }
  if (look.bands) for (const x of [-0.72, 0.72]) { const e = thing(look.bands, { finish: undefined }), [a, b] = [x * x1 - 3.4, x * x1 + 3.4]; m.loft([[ringOf(a, b, y0 - 0.7, y1 + 0.7), -0.4], [ringOf(a, b, y0 - 0.7, y1 + 0.7), H + 4]], e); }

  // --- the lid ---

  if (lid) {
    const deep = look.cut && look.glass ? 9 : 3, frosty = look.frost ? 0.1 : 0, a = ringOf(-x1 + 2, x1 - 2, -Y - RIM + 2, Y + RIM - 2, look.cut ? 8 : 2, bends), b = ringOf(-x1 + 2.8, x1 - 2.8, -Y - RIM + 2.8, Y + RIM - 2.8, look.cut ? 7.6 : 1.6, bends), slides = X * 0.5;
    const pane = m.mat({ tones: tones('#dff1f7', true), glass: 0.17, at: (x, y, z, n, t, { C, R }) => {
      if (n[2] < 0.3) return [min(6, t + 0.6), undefined, 0.5];
      // Light falls across it at a slant, and goes over it as you turn it.
      const along = x - y * 0.7 + (C[0] * 1.3 + R[1]) * X * 1.4 - slides, lit = (along > 0 && along < 15) || (along > 21 && along < 26);
      return [6, undefined, (lit ? 0.36 : 0.14) + frosty];
    } });
    m.loft([[a, H], [a, H + deep - 0.8], [b, H + deep]], pane);
    if (look.screws) for (const x of [-1, 1]) m.pin(x * (x1 - 5.5), 0, 3.4, H + deep, H + deep + 5, thing(look.screws, { at: (px, py, z, n, t) => (n[2] < 0.5 && floor(atan2(py, px - x * (x1 - 5.5)) * 6) & 1 ? t - 0.8 : t) }), { tip: 0.6 });
  }

  // --- what it stands on ---

  m.pose = null;
  const at = (x, y, z) => pose.to([x, y, z]), depth = at(0, y1, 0);
  /** From the desk up to its underside, which leans. */
  const prop = (a, b, from, id) => {
    const [, ya, za] = at(0, from, 0), [, yb, zb] = at(0, y1 - 1, 0);
    m.quad([a, ya, 0], [a, ya, za], [a, yb, zb], [a, yb, 0], id); m.quad([b, ya, 0], [b, yb, 0], [b, yb, zb], [b, ya, za], id); m.quad([b, yb, 0], [a, yb, 0], [a, yb, zb], [b, yb, zb], id); m.quad([a, ya, 0], [a, yb, 0], [b, yb, 0], [b, ya, 0], id);
    if (za > 0.2) m.quad([a, ya, 0], [b, ya, 0], [b, ya, za], [a, ya, za], id);
  };
  const plain = m.mat({ tones: shell, finish, at: (x, y, z, n, t) => { const got = skin(x, y, z, n, z < 1 ? t - 0.7 : t); return typeof got === 'number' ? got - 0.5 : got; }, glass: glassy ? 0.62 : undefined });
  if (tip && look.stand) for (const x of [-1, 1]) prop(x * x1 * 0.6 - 3.5, x * x1 * 0.6 + 3.5, y0 + (y1 - y0) * 0.35, plain);
  else if (tip && look.roll) { const brass = m.mat({ tones: tones(look.roll), finish: 'brushed' }), z = max(4, depth[2] / 2 + 0.4), k = 14; for (let i = 0; i < k; i++) { const [p, q] = [i, i + 1].map((j) => [depth[1] - z - 2 + z * cos((j / k) * 2 * PI), z + z * sin((j / k) * 2 * PI)]), e = x1 + 3; m.quad([e, ...p], [e, ...q], [-e, ...q], [-e, ...p], brass); m.quad([e, depth[1] - z - 2, z], [e, depth[1] - z - 2, z], [e, ...q], [e, ...p], brass); m.quad([-e, depth[1] - z - 2, z], [-e, depth[1] - z - 2, z], [-e, ...p], [-e, ...q], brass); } }
  else if (look.terminal) {
    // An old computer: the box behind its screen, with a ribbed roof, and a keyboard in front.
    const hull = m.mat({ tones: shell, at: (x, y, z, n, t) => (n[2] > 0.5 && y > depth[1] - 1 && floor((x + 200) / 3.4) & 1 ? t - 1.2 : skin(x, y, z, n, t)) }), [, ya] = at(0, y0, 0), [, yt, zt] = at(0, y1 - 1, 0), keys = m.mat({ tones: shell, at: (x, y, z, n, t) => (n[2] < 0.5 || abs(x) > x1 - 4 || y > ya - 6 || y < ya - 25 ? t : ((x + 200) % 5) < 1.1 || ((y + 200) % 5) < 1.1 ? 1.2 : t + 0.4) });
    m.loft([[ringOf(-x1, x1, ya, yt + 16), 0], [ringOf(-x1, x1, ya, yt + 16), Z]], hull, { foot: hull });
    m.quad([-x1, ya, Z], [-x1, yt, zt], [-x1, yt + 16, zt - 2], [-x1, yt + 16, Z], hull); m.quad([x1, ya, Z], [x1, yt + 16, Z], [x1, yt + 16, zt - 2], [x1, yt, zt], hull); m.quad([-x1, yt, zt], [x1, yt, zt], [x1, yt + 16, zt - 2], [-x1, yt + 16, zt - 2], hull); m.quad([x1, yt + 16, Z], [-x1, yt + 16, Z], [-x1, yt + 16, zt - 2], [x1, yt + 16, zt - 2], hull);
    m.loft([[ringOf(-x1 + 1, x1 - 1, ya - 28, ya - 2, 2), 0], [ringOf(-x1 + 1, x1 - 1, ya - 28, ya - 2, 2), 5], [ringOf(-x1 + 2, x1 - 2, ya - 27, ya - 3, 2), 6]], keys, { foot: hull });
    m.pin(x1 - 7, ya - 1, 2.6, 2, 6.4, m.mat({ tones: tones(look.terminal), glow: true, at: (x, y, z, n, t) => max(4, t) }), { tip: 0.6 });
  } else if (tip) { const less = look.cut ? 9 : 0.5; prop(-x1 + less, x1 - less, y0 + (look.cut ? 4 : 0), plain); }
  if (look.base) {
    const wood = /walnut/i.test(box.about), slab = m.mat({ tones: tones(look.base), at: (x, y, z, n, t) => (look.lightbar && y < y0 + 1.6 && z > 2 && z < 6 ? [6, tones(look.lightbar)] : wood ? t + (hash(floor((x + 300) / 9), floor((abs(n[2]) > 0.5 ? y : z) / 1.2) + 200, 4, seed) > 0.7 ? 0.6 : 0) : t) });
    m.loft([[ringOf(-x1 + 1, x1 - 1, y0 + 1, y1 - 1, 3), 0], [ringOf(-x1 + 1, x1 - 1, y0 + 1, y1 - 1, 3), lift]], slab, { lid: null, foot: slab });
  }
  // It stands on legs, like anything that has to come down on a moon.
  if (look.fins) for (const x of [-1, 1]) for (const y of [-1, 1]) { const f = m.mat({ tones: tones(look.fins) }), cx = x * (x1 - 7), cy = y * ((y1 - y0) / 2 - 7) + (y0 + y1) / 2; m.loft([[ringOf(cx + x * 5 - 3.4, cx + x * 5 + 3.4, cy + y * 5 - 3.4, cy + y * 5 + 3.4), 0], [ringOf(cx + x * 5 - 3, cx + x * 5 + 3, cy + y * 5 - 3, cy + y * 5 + 3), 1.4], [ringOf(cx - 2, cx + 2, cy - 2, cy + 2), lift + 1]], f, { lid: null, foot: f }); }
  if (look.charm) {
    // The slice hangs from the corner, on a chain.
    const y = y0 - 9, gold = m.mat({ tones: tones(look.charm), at: (x, py, z, n, t) => (hypot(x + x1 - 12, py - y + 1.5) < 1.5 ? t - 1.6 : t) });
    m.loft([[[[-x1 + 4, y - 5], [-x1 + 17, y - 1], [-x1 + 17, y + 1], [-x1 + 4, y + 5]], 0], [[[-x1 + 4, y - 5], [-x1 + 17, y - 1], [-x1 + 17, y + 1], [-x1 + 4, y + 5]], 5]], gold, { foot: gold });
    for (let i = 0; i < 3; i++) m.pin(-x1 + 3 - i * 0.4, y0 - 1.4 - i * 2.4, 1, 3 - i * 0.6, 4.4 - i * 0.6, m.mat({ tones: tones('#c4c8cc') }), { k: 6 });
  }
  // The body of clear plastic is empty, and its floor is only as thick as the places are deep.
  m.flat(ringOf(-x1 + 1, x1 - 1, y0 + 1, max(depth[1], y1 * (tip ? 0 : 1)) - 1, 6).map(([x, y]) => [x + 5, y - 6]), 0, m.mat({ shadow: true }));
  return m.done();
}
