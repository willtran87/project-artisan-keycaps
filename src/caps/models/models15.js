// The second half of the 40 begun in models14.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, smax, smooth, clamp, scales,
  ball, egg, box, limb, disc, rect, line, poly, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, bones, pointEar } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, MORE, raise, sink, heroDog, HERO } from './models14.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, PI } = Math;

// --- Jelly Key: Dragons of Eden, East Sea's guardians --------------------------------------
// A dragon in clear resin: a big maned head on the left, a body as thick as an arm that sweeps
// round the back and down the right side, and a waterfall that runs off the front.

const COIL = [-0.1, 0.5, 1.02, 0.17, 0.14, 0.62, 1.05, 0.18, 0.44, 0.52, 1.05, 0.18, 0.6, 0.24, 1.05, 0.18, 0.6, -0.1, 1.04, 0.18, 0.46, -0.4, 1.03, 0.16, 0.16, -0.54, 1.02, 0.13, -0.1, -0.5, 1.0, 0.07];

model('403be545', 'Jelly Key', 'Dragons of Eden: East Sea’s guardians (2021/9/23)', 'body top dragon mane head horn fall', { top: 'body', mane: 'dragon', head: 'dragon', horn: 'head', fall: 'top' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.16, 0, 1.1), 0);
  if (dist() > 0.6) return dist() - 0.45;
  if (dist() < 0.06) {
    paint(max(rect(x - 0.1, y - 0.1, 0.5, 0.5, 0.2), 0.9 - z), 1);
    if (y < 0) { const f = smax(abs(x + 0.44 - 0.07 * sin(z * 6)) - 0.2, 0.16 - z, 0.2); paint(f, 6); swell(0.04 * smooth(0.04, -0.06, f)); }
  }
  if (z > 0.7) {
    const b = tube(x, y, z, COIL);
    if (b < 0.3) add(b + 0.014 * sin(atan2(y - 0.04, x - 0.1) * 24), 2);
    // The mane fans out behind the head.
    const p = x + 0.3, q = y - 0.06;
    add(egg(p, q - 0.16, z - 1.04, 0.46, 0.44, 0.24) + 0.024 * sin(atan2(q + 0.1, p) * 14 + 5 * hypot(p, q)), 3);
    add(egg(p, q + 0.02, z - 1.18, 0.25, 0.26, 0.19), 4);
    melt(egg(p, q + 0.32, z - 1.12, 0.17, 0.2, 0.15), 0.06, 4);
    add(tube(abs(p), q, z, [0.12, 0.1, 1.3, 0.06, 0.28, 0.32, 1.32, 0.055, 0.36, 0.56, 1.28, 0.03]), 5);
    add(limb(abs(p), q, z, 0.26, 0.28, 1.32, 0.46, 0.28, 1.28, 0.05, 0.03), 5);
    paint(max(disc(abs(p) - 0.13, q + 0.1, 0.065, 0.05), 1.1 - z), 5);
  }
  return dist();
}, { name: 'Dragons of Eden: East Sea’s guardians', step: 0.65, defaults: { horn: '#d89c34' } });

// --- Nightcaps: Eggface, Sightless ---------------------------------------------------------
// The top of a smooth, pillowy key is itself the face: brow, nose and lips rise softly out of
// it, with nothing where the eyes go until somebody paints them in.

model('f9eefe59', 'Nightcaps', 'Eggface - Sightless', 'body face lip', { face: 'body', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.02, h = z - 0.96 - 0.2 * y;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.16, 0, 1.3), h + 0.1 * (x * x + w * w), 0.3), 0);
  if (h > -0.3) {
    paint(rect(x, w, 0.8, 0.8, 0.3) + 0.1 * h, 1);
    melt(egg(x, w - 0.32, h + 0.06, 0.6, 0.14, 0.13), 0.16, 1);
    carve(egg(ax - 0.29, w - 0.13, h - 0.12, 0.23, 0.13, 0.16), 0.12, 1);
    melt(limb(x, w, h, 0, 0.28, 0.02, 0, -0.08, 0.1, 0.06, 0.1), 0.1, 1);
    melt(egg(ax - 0.1, w + 0.11, h - 0.04, 0.08, 0.07, 0.08), 0.04, 1);
    melt(egg(x, w + 0.42, h + 0.06, 0.4, 0.26, 0.13), 0.12, 1);
    melt(tube(ax, w, h, [0, -0.32, 0.06, 0.055, 0.12, -0.3, 0.06, 0.055, 0.3, -0.35, 0.0, 0.03]), 0.03, 2);
    melt(limb(ax, w, h, 0, -0.45, 0.05, 0.18, -0.42, 0.02, 0.07, 0.045), 0.03, 2);
  }
  return dist();
}, { name: 'Eggface: Sightless', step: 0.8 });

// --- Archetype: Clifford ---------------------------------------------------------------------
// A boulder with a grudge: slabs of forehead split down the middle, heavy brows in a V over
// narrow eyes, and a wide lip that sags at both ends.

model('ed81e57', 'Archetype', 'Clifford', 'body brow eye lip crack', { brow: 'body', eye: 'body', lip: 'body', crack: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.2, 0.2, 0.22), 0);
  if (n > -0.6) {
    // Forehead slabs with a cleft between them.
    melt(box(ax - 0.36, v - 0.66, n - 0.06 + 0.3 * (v - 0.66), 0.33, 0.3, 0.26, 0.2), 0.05, 0);
    melt(egg(ax - 0.76, v - 0.4, n + 0.02, 0.18, 0.3, 0.3), 0.05, 0);
    carve(egg(ax - 0.44, v - 0.1, n - 0.48, 0.36, 0.13, 0.22), 0.05, 4);
    add(egg(ax - 0.42, v - 0.1, n - 0.28, 0.2, 0.085, 0.1), 2);
    add(tube(ax, v, n, [0.1, 0.16, 0.42, 0.14, 0.36, 0.34, 0.38, 0.19, 0.66, 0.44, 0.22, 0.15]), 1);
    melt(egg(x, v + 0.02, n - 0.4, 0.17, 0.15, 0.15), 0.06, 0);
    melt(egg(ax - 0.6, v + 0.1, n - 0.18, 0.3, 0.12, 0.2), 0.05, 0);
    // The mouth is one long crack; lip and chin below it take up the rest of the face.
    const m = v + 0.24 + 0.24 * x * x;
    carve(max(abs(m) - 0.05, 0.1 - n), 0.05, 4);
    add(egg(x, m + 0.2, n - 0.18, 0.92, 0.19, 0.38), 3);
    melt(egg(x, v + 0.72, n - 0.1, 0.62, 0.22, 0.32), 0.07, 0);
  }
  if (dist() < 0.1) swell(0.05 * (noise(x * 4.5, y * 4.5, z * 4.5, 7) - 0.5) + 0.03 * (noise(x * 10, y * 10, z * 10, 3) - 0.5));
  return dist();
}, { step: 0.6 });

// --- Blank Beast Caps: SnoOper ------------------------------------------------------------------
// Something has lifted the lid of the key: two round eyes at the front edge, a tongue over
// the lip, one hand waving and the other holding on.

model('fcb32f00', 'Blank Beast Caps', 'SnoOper', 'body lid eye pupil hand tooth dark tongue', { lid: 'body', hand: 'body', tooth: 'eye' }, (x, y, z) => {
  begin();
  // The key below, the lid above, and a gap between them that opens to the front.
  add(smax(cap(x, y, z, 0.9, 0.14, 0, 0.9), z - 0.58 - 0.06 * y, 0.05), 0);
  add(cap(x * 1.14, y * 1.14 - 0.1, z, 0.86, 0.1, 0, 1.0), 6);
  add(smax(smax(rect(x, y - 0.14, 0.95 - 0.1 * z, 0.86 - 0.11 * z, 0.13), z - 1.32, 0.12), 0.72 - z, 0.06), 1);
  add(limb(abs(x), y, z, 0, -0.93, 0.56, 0.78, -0.89, 0.56, 0.085, 0.07), 0);
  // Eyes that do not match, and a few bad teeth.
  add(min(ball(x + 0.26, y + 0.7, z - 0.98, 0.26), ball(x - 0.26, y + 0.72, z - 1.0, 0.32)), 2);
  paint(min(ball(x + 0.2, y + 0.92, z - 1.12, 0.13), ball(x - 0.22, y + 0.97, z - 1.18, 0.16)), 3);
  for (const [a, h] of [[-0.42, 0.1], [0.02, 0.08], [0.56, 0.09]]) add(box(x - a, y + 0.94, z - 0.64, 0.07, 0.055, h, 0.02), 5);
  add(egg(x + 0.56, y + 0.98, z - 0.55, 0.17, 0.13, 0.2), 7);
  if (x < -0.3) {
    add(limb(x, y, z, -0.84, -0.8, 0.6, -0.76, -0.8, 0.9, 0.1, 0.15), 4);
    for (const [a, b, c] of [[-1.08, -0.78, 1.04], [-0.98, -0.72, 1.24], [-0.8, -0.68, 1.34], [-0.63, -0.72, 1.28]]) add(limb(x, y, z, -0.76, -0.8, 0.92, a, b, c, 0.075, 0.06), 4);
  } else {
    add(egg(x - 0.74, y + 0.86, z - 0.68, 0.17, 0.15, 0.12), 4);
    for (const [a, b, c] of [[0.6, -1.03, 0.46], [0.8, -1.06, 0.48], [0.98, -0.98, 0.54], [1.06, -0.8, 0.72]]) add(limb(x, y, z, 0.74, -0.86, 0.7, a, b, c, 0.075, 0.06), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f2ee', pupil: '#17151a', dark: '#1c1b20', tongue: '#e85c88' } });

// --- Craftkey: Morphex ------------------------------------------------------------------------------
// A smooth round head as big as the key with a zip of teeth, sunk in a scarf and a low cloth
// body. Two stubs of horn on the brow.

model('93d42907', 'Craftkey', 'Morphex', 'body dome horn gum tooth eye', { dome: 'body', horn: 'body', eye: 'dome', gum: 'dome' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.9, 0.24, 0, 0.66), 0);
  // The body climbs up behind the head like a hood.
  melt(egg(x, y - 0.2, z - 0.56, 0.96, 0.8, 0.56), 0.1, 0);
  if (dist() < 0.07) swell(0.02 * sin((ax + y) * 11) * sin((z * 1.4 - y) * 11));
  if (z > 0.1) {
    add(egg(x, y + 0.04, z - 0.82, 0.84, 0.84, 0.78), 1);
    add(tube(ax, y, z, [0.48, 0.1, 1.38, 0.13, 0.64, 0.2, 1.48, 0.09, 0.78, 0.32, 1.62, 0.02]), 2);
    // Eyes, no more than dents.
    carve(egg((ax - 0.34) * 0.94 + (z - 1.32) * 0.34, y + 0.7, (z - 1.32) * 0.94 - (ax - 0.34) * 0.34, 0.2, 0.18, 0.09), 0.05, 5);
    if (y < 0.1) {
      // The scarf round the chin, then the grin, wall to wall.
      const w = z - 0.9 - 0.26 * x * x;
      add(smax(egg(x, y + 0.06, z - 0.8, 0.87, 0.88, 0.8), max(w - 0.17, -w - 0.5, y - 0.05), 0.06), 3);
      const a = every(atan2(x, -y - 0.04), 11, 0.18), r = hypot(x, y + 0.04);
      add(egg(r * sin(a), r * cos(a) - 0.85, w, 0.08, 0.09, 0.135), 4);
      if (abs(w) < 0.03) carve(max(abs(w) - 0.014, y + 0.2), 0.02, 3);
    }
  }
  return dist();
}, { step: 0.65, defaults: { tooth: '#f1ece0' } });

// --- Deathcaps: Badluck -------------------------------------------------------------------------------------
// An umbrella dropped upside down across the whole top, handle in the air, and three drops
// of the rain it was meant for.

model('a039b9e8', 'Deathcaps', 'Badluck', 'body top shade cane drop', { top: 'body', shade: 'body', cane: 'body', drop: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.09, 0.03, 1.04), 0);
  if (z > 0.8) {
    paint(max(rect(x, y - 0.04, 0.69, 0.69, 0.12), 0.94 - z), 1);
    // Turned a little on its side.
    const w = y - 0.04, p = x * 0.9 + w * 0.436, q = w * 0.9 - x * 0.436;
    const bowl = smax(disc(p, q + 0.05, 0.63, 0.5), q + 0.03 - 0.12 * (1 - abs(cos(p * 7.5))), 0.02);
    add(slab(bowl, z, 0.9, 1.1 + 0.07 * smooth(0, 0.3, -bowl), 0.06), 2);
    const cane = min(line(p, q, 0.02, -0.08, 0.02, 0.36, 0.06), max(abs(hypot(p + 0.1, q - 0.36) - 0.12) - 0.06, 0.36 - q), line(p, q, -0.22, 0.36, -0.22, 0.31, 0.06));
    add(slab(cane, z, 0.9, 1.15, 0.05), 3);
    for (const [a, b] of [[-0.42, 0.16], [0.22, 0.46], [0.46, 0.27]]) add(slab(line(p, q, a, b, a, b + 0.14, 0.085 - 0.45 * max(0, q - b)), z, 0.9, 1.13, 0.04), 4);
  }
  return dist();
}, { step: 0.75 });

// --- Dreadkeys: Altered Ego v2 ---------------------------------------------------------------------------------
// A skull as big as the key: whirlpools for eyes that run down its cheeks, one row of upper
// teeth, no jaw, and a few rings worn into the resin round it.

model('79e61c07', 'Dreadkeys', 'Altered Ego v2', 'body skull eye drip tooth socket hole', { skull: 'body', eye: 'skull', tooth: 'skull', drip: 'body', hole: 'drip', socket: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.26, 1.18, 0.26, 0.24), 0);
  if (n > -0.1) {
    for (const [a, b, r] of [[-0.74, -0.42, 0.12], [0.78, -0.2, 0.11], [0.5, -0.86, 0.1], [0.04, 0.86, 0.1]]) { const d = hypot(x - a, v - b); if (d < 0.2) raise(abs(d - r) - 0.045, 0.03, 6, 0.03); }
    melt(egg(x, v - 0.34, n - 0.1, 0.88, 0.6, 0.32), 0.08, 1);
    melt(egg(x, v + 0.24, n - 0.14, 0.52, 0.44, 0.3), 0.1, 1);
    melt(egg(ax - 0.6, v + 0.06, n - 0.16, 0.22, 0.2, 0.22), 0.08, 1);
    // Sockets with a coil in each.
    const p = ax - 0.43, q = v - 0.4;
    melt(hypot(disc(p, q, 0.31, 0.34), n - 0.36) - 0.07, 0.05, 1);
    carve(egg(p, q, n - 0.52, 0.3, 0.33, 0.27), 0.04, 5);
    add(coil(p, q, n - 0.32, 0.27, 2.1, 0.06, x > 0 ? 0.1 : 0.6), 2);
    for (const [a, b] of [[-0.13, 0.66], [0.08, 0.5]]) add(limb(p, q, n, a, -0.24, 0.42, a + 0.02, -b, 0.36, 0.05, 0.09), 3);
    // A long nose hole between the eyes, and big upper teeth in an arch.
    carve(egg(x, v - 0.2, n - 0.46, 0.1, 0.22, 0.16), 0.04, 5);
    const u = every(x, 7, 0.135), i = x - u;
    add(egg(u, v + 0.46 - 0.16 * i * i, n - 0.4 + 0.45 * i * i, 0.076, 0.18, 0.11), 4);
  }
  return dist();
}, { step: 0.65 });

// --- Fraktal Kaps: Thupperhero -----------------------------------------------------------------------------------
// A smooth block of a head: round staring eyes set high, a small nose, and a pale muzzle that
// spreads to the bottom corners round a mouth saying "ooh".

model('e152b69f', 'Fraktal Kaps', 'Thupperhero', 'body jowl eye iris mouth brow ear', { jowl: 'body', brow: 'body', ear: 'body', iris: 'eye', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.26, 1.18, 0.22, 0.28), 0);
  if (dist() > 0.6) return dist() - 0.45;
  if (n > -0.6) {
    add(egg(ax - 0.94, v - 0.2, n - 0.0, 0.1, 0.36, 0.18), 6);
    melt(egg(x, v - 0.46, n - 0.1, 0.8, 0.4, 0.28), 0.14, 0);
    // The muzzle, and its colour down to the desk.
    melt(egg(x, v + 0.5, n - 0.1, 0.78, 0.52, 0.38), 0.16, 0);
    paint(smax(v + 0.05 + 0.58 * ax, -n - 0.3, 0.1), 1);
    // Eyes in deep round sockets under heavy brows.
    const p = ax - 0.4, q = v - 0.4;
    carve(egg(p, q, n - 0.5, 0.27, 0.22, 0.2), 0.08, 0);
    add(egg(p, q, n - 0.32, 0.2, 0.17, 0.12), 2);
    paint(max(hypot(p + 0.01, q) - 0.09, 0.3 - n), 3);
    melt(hypot(disc(p, q + 0.02, 0.26, 0.2), n - 0.32) - 0.045, 0.05, 0);
    melt(tube(ax, q, n, [0.14, 0.18, 0.37, 0.08, 0.38, 0.28, 0.33, 0.1, 0.68, 0.2, 0.23, 0.07]), 0.04, 5);
    melt(limb(x, v, n, 0, 0.36, 0.3, 0, -0.06, 0.45, 0.06, 0.1), 0.08, 0);
    melt(egg(ax - 0.09, v + 0.08, n - 0.42, 0.08, 0.07, 0.08), 0.04, 1);
    // Pursed lips.
    melt(hypot(disc(x, v + 0.42, 0.15, 0.15), n - 0.46) - 0.065, 0.05, 1);
    carve(egg(x, v + 0.42, n - 0.54, 0.13, 0.13, 0.16), 0.02, 4);
    add(egg(x, v + 0.45, n - 0.4, 0.09, 0.08, 0.08), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f1efec' } });

// --- Gothcaps: Brimcap V1 ------------------------------------------------------------------------------------------
// The alchemist's sign for brimstone, raised in thick strokes that fill the top of a plain key.

model('d27d0033', 'Gothcaps', 'Brimcap V1', 'body top seal', { top: 'body', seal: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.08, 0.02, 1.06), 0);
  if (z > 0.8) {
    const w = y - 0.04;
    paint(max(rect(x, w, 0.69, 0.69, 0.1), 0.98 - z), 1);
    const eight = abs(hypot(abs(x) - 0.262, w + 0.35) - 0.2) - 0.075;
    const d = min(eight, rect(x, w - 0.23, 0.08, 0.42, 0.03), rect(x, w - 0.4, 0.27, 0.075, 0.03), rect(x, w - 0.11, 0.42, 0.075, 0.03));
    add(slab(d, z, 0.94, 1.19, 0.05), 2);
  }
  return dist();
}, { step: 0.75 });

// --- Grimey as Fuck: Type Beast --------------------------------------------------------------------------------------
// A bear with three bead eyes and a smooth face set in a square of fur, its jaws open from
// ear to ear on a few huge teeth, tongue out.

model('927be5f4', 'Grimey as Fuck', 'Type Beast', 'body muzzle nose eye tooth tongue mouth ear', { muzzle: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.24, 1.1, 0.12, 0.24), 0);
  if (dist() < 0.06) swell(0.014 * sin(atan2(v + 0.1, x) * 30 + 4 * noise(x * 3, v * 3, z * 3, 2)));
  if (n > -0.6) {
    // Small ears out at the corners.
    add(egg(ax - 0.84, v - 0.56, n - 0.06, 0.18, 0.2, 0.13), 7);
    carve(egg(ax - 0.84, v - 0.54, n - 0.18, 0.1, 0.12, 0.09), 0.04, 7);
    // The open mouth, then the smooth face over it.
    carve(max(disc(x, v + 0.5, 0.74, 0.36), 0.02 - n), 0.08, 6);
    add(egg(x, v - 0.3, n - 0.08, 0.84, 0.54, 0.42), 1);
    melt(limb(x, v, n, 0, 0.2, 0.3, 0, -0.14, 0.5, 0.46, 0.38), 0.1, 1);
    carve(egg(ax - 0.36, v - 0.3, n - 0.56, 0.17, 0.17, 0.14), 0.06, 1);
    add(egg(x, v + 0.18, n - 0.86, 0.19, 0.13, 0.12), 2);
    carve(ball(ax - 0.085, v + 0.22, n - 0.97, 0.05), 0.02, 2);
    // Three eyes like beads.
    add(min(ball(ax - 0.37, v - 0.32, n - 0.5, 0.145), ball(x, v - 0.56, n - 0.5, 0.135)), 3);
    // Tusks at the corners of the mouth, fangs between them, two more from below.
    add(limb(ax, v, n, 0.68, -0.22, 0.24, 0.56, -0.56, 0.36, 0.14, 0.05), 4);
    add(limb(ax, v, n, 0.33, -0.38, 0.44, 0.36, -0.62, 0.44, 0.11, 0.035), 4);
    add(limb(ax, v, n, 0.46, -0.9, 0.24, 0.42, -0.68, 0.34, 0.12, 0.05), 4);
    add(tube(x, v, n, [0, -0.4, 0.3, 0.16, 0, -0.56, 0.52, 0.17, 0, -0.74, 0.5, 0.16]), 5);
  }
  return dist();
}, { step: 0.6, defaults: { nose: '#17151a', eye: '#f1efec', tooth: '#f1ece0', tongue: '#c83c50', mouth: '#2c1c22' } });

// --- Just Another Keymaker: Parakeyt ----------------------------------------------------------------------------------
// A parakeet as round as a ball: the bird is the whole key, wings folded at its sides, tail
// fanned up behind the head and big feet on the front corners.

model('8c3cb85a', 'Just Another Keymaker', 'Parakeyt', 'body face bib beak eye wing foot', { face: 'body', bib: 'body', wing: 'body', foot: 'beak' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(box(x, y, z - 0.42, 0.92, 0.92, 0.72, 0.6), -z, 0.04), 0);
  melt(egg(x, v - 0.22, n - 0.16, 0.74, 0.68, 0.62), 0.14, 0);
  // Tail behind, wings folded at the sides, both cut into feathers.
  add(egg(x, y - 0.72, z - 1.06, 0.5 - 0.04 * abs(sin(x * 11)), 0.17, 0.46 - 0.05 * abs(sin(x * 11 + 1.57))) + 0.02 * abs(sin(x * 11 + 1.57)), 5);
  if (ax > 0.4) add(egg(ax - 0.84, y - 0.1, z - 0.64 + 0.24 * (y - 0.1), 0.23, 0.72, 0.46) + (y > 0.1 ? 0.03 * abs(sin((z - 0.64 + 0.24 * y) * 9)) * smooth(0.1, 0.5, y) : 0), 5);
  if (n > 0) {
    const q = v - 0.24, e = 0.02 * sin(atan2(q, x) * 9);
    if (material() === 0) {
      paint(disc(x, q, 0.72, 0.76) + e, 2);
      paint(disc(x, q, 0.62, 0.62) + e, 1);
    }
    add(ball(ax - 0.42, v - 0.38, n - 0.64, 0.155), 4);
    // Beak with a cere on top.
    add(tube(x, v, n, [0, 0.46, 0.68, 0.24, 0, 0.28, 0.78, 0.21, 0, 0.04, 0.8, 0.08]) + 0.02 * smooth(0.04, 0, abs(v - 0.46 - 0.5 * ax)), 3);
  }
  if (y < 0) for (const t of [-0.2, -0.07, 0.07, 0.2]) add(limb(ax - 0.6, y, z, t * 0.6, -0.7, 0.16, t * 1.1, -1.0 + 1.4 * t * t, 0.09, 0.11, 0.1), 6);
  return dist();
}, { step: 0.7, defaults: { beak: '#e8785c', eye: '#17151a' } });

// --- Nightcaps: Nutria --------------------------------------------------------------------------------------------------
// A wet rodent crouched on the key: a long wedge of a head over the front edge, round
// shoulders that are the cap itself, and thin claws curled in beside its cheeks.

model('fe601322', 'Nightcaps', 'Nutria', 'body base eye claw ear stripe tooth nose', { base: 'body', claw: 'body', ear: 'body', stripe: 'body', tooth: 'claw', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(egg(x, y - 0.04, z - 0.32, 1.26, 1.2, 0.7), cap(x, y, z, 0.96, 0.3, 0, 1.2), 0.2), 0);
  paint(z - 0.2, 1);
  if (n > -0.7) {
    add(egg(ax - 0.52, v - 0.78, n - 0.12, 0.2, 0.24, 0.13), 4);
    carve(egg(ax - 0.52, v - 0.76, n - 0.26, 0.12, 0.14, 0.1), 0.04, 4);
    // Hands low on the front corners.
    melt(egg(ax - 0.74, v + 0.4, n - 0.16, 0.3, 0.4, 0.28), 0.08, 0);
    for (const [a, b, p, q] of [[0.62, -0.06, 0.44, -0.7], [0.75, -0.12, 0.57, -0.8], [0.87, -0.2, 0.7, -0.86], [0.97, -0.32, 0.82, -0.88]]) {
      const d = max(line(ax, v, a, b, p, q, 0.058), 0.14 - z);
      if (d < 0.1) raise(d, 0.09, v < b * 0.6 + q * 0.4 ? 3 : 0, 0.06);
    }
    // A wedge of a head, longer than it is wide.
    add(egg(x, v - 0.32, n - 0.14, 0.68, 0.56, 0.54), 0);
    melt(limb(x, v, n, 0, 0.2, 0.42, 0, -0.52, 0.56, 0.42, 0.27), 0.12, 0);
    if (material() === 0 && ax < 0.22 && (n > 0.45 || v > 0.3)) paint(-1, 5);
    add(ball(ax - 0.37, v - 0.2, n - 0.6, 0.14), 2);
    paint(max(disc(x, v + 0.6, 0.12, 0.08), 0.5 - n), 7);
    carve(egg(ax - 0.06, v + 0.6, n - 0.8, 0.03, 0.04, 0.05), 0.02, 7);
    add(box(ax - 0.055, v + 0.74, n - 0.58, 0.05, 0.08, 0.05, 0.015), 6);
  }
  if (dist() < 0.05 && (material() === 0 || material() === 5)) swell(0.006 * sin(x * 38 + 6 * noise(x * 3, v * 2, n * 3, 4)));
  return dist();
}, { step: 0.65, defaults: { eye: '#b02c48' } });

// --- Raw Studio: Blank ----------------------------------------------------------------------------------------------------
// A square key kept plain as a canvas.

model('420ad0d8', 'Raw Studio', 'Blank', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0, 0.98), 0);
  return dist();
});

// --- SodieCaps: Plank -------------------------------------------------------------------------------------------------------
// A crate nailed together from old boards.

model('1dd3d64c', 'SodieCaps', 'Plank', 'body nail gap', {}, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.74, 0.04, 0, 1.06), 0);
  if (dist() < 0.12) {
    const w = y - 0.04, side = ax * 0.98 > abs(y) + 0.02 * z;
    let d = 9, e = 9, g = 0;
    if (z > 1.0 - 0.05 * 0 && ax < 0.8 && abs(w) < 0.8) {
      // Two wide boards on top.
      d = min(abs(w - 0.02), abs(ax - 0.66), abs(abs(w) - 0.68)); g = noise(x * 2.4, w * 14, 1, 3);
      e = min(hypot(ax - 0.52, w - 0.14), hypot(ax - 0.52, w - 0.52), hypot(ax - 0.52, w + 0.12), hypot(ax - 0.52, w + 0.52));
    } else if (side) {
      d = min(abs(z - 0.56), abs(abs(y) - 0.92 + 0.26 * z)); g = noise(y * 2.4, z * 14, 2, 3);
      e = min(hypot(abs(y) - 0.62, z - 0.36), hypot(abs(y) - 0.56, z - 0.76));
    } else {
      d = min(abs(x + 0.06), abs(ax - 0.92 + 0.26 * z), abs(z - 0.98)); g = noise(x * 14, z * 2.4, 2, 3);
      e = min(hypot(ax - 0.72, z - 0.24), hypot(ax - 0.6, z - 0.8), hypot(ax - 0.2, z - 0.24), hypot(ax - 0.2, z - 0.8));
    }
    if (d < 0.05) { swell(-0.045 * smooth(0.05, 0.01, d)); if (d < 0.022) paint(-1, 2); }
    swell(0.05 * (g - 0.5));
    if (e < 0.075) { swell(0.03 * smooth(0.075, 0.03, e)); paint(e - 0.052, 1); }
  }
  return dist();
}, { step: 0.55, defaults: { nail: '#8c949c', gap: '#1c1614' } });

// --- Suited Up Keycaps: Patriarch ----------------------------------------------------------------------------------------------
///////// The head of an old dragon: blunt horns in a crown along the back and over the brows, one more in the middle
// of the forehead, narrow eyes under heavy plates, and a short square snout. The mouth is one long line that
// drops round the snout and curls up over the cheeks; under it a thick lip, a chin and a neck of big scales.

const PATRIARCH_HORNS = [
  // root (x, v, n), tip, thickness
  [0, 0.5, 0.36, 0, 0.98, 0.6, 0.125], [0.32, 0.86, 0.04, 0.36, 1.3, 0.24, 0.125], [0.58, 0.58, 0.24, 0.72, 1.04, 0.46, 0.11],
  [0.82, 0.5, -0.06, 0.99, 0.98, 0.12, 0.14], [0.84, 0.14, 0, 1.08, 0.46, 0.14, 0.12],
].map(([a, b, c, d, e, f, r]) => { const l = hypot(d - a, e - b, f - c); return [(a + d) / 2, (b + e) / 2, (c + f) / 2, (d - a) / l, (e - b) / l, (f - c) / l, l / 2, r]; });
const PATRIARCH_LIP = [0, -0.58, 0.42, 0.13, 0.26, -0.57, 0.4, 0.13, 0.46, -0.3, 0.3, 0.12, 0.64, -0.17, 0.24, 0.11, 0.9, -0.1, 0.06, 0.09];

model('872d4283', 'Suited Up Keycaps', 'Patriarch', 'body eye horn jaw', { horn: 'body', eye: 'body', jaw: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const gape = -0.44 + 0.42 * smooth(0.24, 0.52, ax) - 0.05 * smooth(0.52, 0.74, ax) + 0.09 * smooth(0.74, 0.92, ax);
  begin();
  const hull = wedge(x, y, z, 0.9, 0.24, 1.12, 0.08, 0.2);
  if (hull > 0.8) return hull - 0.6;
  add(hull, v < gape || z < 0.8 ? 3 : 0);
  // Big scales, one row over the next, and small knobs on top.
  if (hull < 0.1) {
    const b = y > ax || (ax < 0.78 && y < 0) ? x : y;
    swell(z > 1 ? 0.025 * sin(x * 15) * sin(y * 15) : 0.08 * scales(b, z, 0.27, 0.2) - 0.045);
  }
  if (n > -0.5) for (const [a, b, c, d, e, f, l, r] of PATRIARCH_HORNS) {
    const p = ax - a, q = v - b, s = n - c, t = p * d + q * e + s * f;
    add(disc(sqrt(max(0, p * p + q * q + s * s - t * t)), t, r * (1 - 0.42 * clamp(t / l, -0.4, 1)), l) * 0.9, 2);
  }
  if (n > -0.1) {
    // Lower jaw.
    if (v < 0.1) {
      const chin = egg(x, v + 0.66, n - 0.12, 0.6, 0.32, 0.36);
      melt(chin < 0.1 ? chin - 0.03 * sin(ax * 19) * sin(v * 19) : chin, 0.06, 3);
      melt(tube(ax, v, n, PATRIARCH_LIP), 0.1, 3);
    }
    // Skull, and cheeks full of small scales.
    melt(egg(x, v - 0.4, n - 0.04, 0.76, 0.46, 0.36), 0.08, 0);
    const cheek = tube(ax, v, n, [0.3, -0.1, 0.34, 0.17, 0.52, 0.06, 0.34, 0.16, 0.86, 0.12, 0.1, 0.12]);
    melt(cheek < 0.1 ? cheek - 0.02 * sin(ax * 24) * sin(v * 24) : cheek, 0.05, 0);
    // The snout widens towards the front.
    const w = v + 0.12;
    melt(box(x, w, n - 0.33 + 0.12 * w, 0.23 - 0.22 * clamp(w, -0.4, 0.4), 0.36, 0.3, 0.13) * 0.9, 0.05, 0);
    carve(egg((ax - 0.15) * 0.8 + (v + 0.3) * 0.6, (v + 0.3) * 0.8 - (ax - 0.15) * 0.6, n - 0.68, 0.05, 0.11, 0.12), 0.03, 0);
    // Eyes, half shut under the brow plates.
    const p = (ax - 0.42) * 0.9 + (v - 0.27) * 0.44, q = (v - 0.27) * 0.9 - (ax - 0.42) * 0.44;
    carve(egg(p, q, n - 0.5, 0.25, 0.13, 0.2), 0.04, 0);
    add(egg(p, q, n - 0.39, 0.2, 0.105, 0.11), 1);
    const r = (ax - 0.34) * 0.88 + (v - 0.5) * 0.47, s = (v - 0.5) * 0.88 - (ax - 0.34) * 0.47;
    melt(smax(egg(r, s + 0.02, n - 0.3, 0.44, 0.17, 0.3), 0.03 - ax, 0.03), 0.03, 0);
    // The line of the mouth.
    carve(max(abs(v - gape) * 0.5 - 0.018, ax - 0.88, 0.02 - n), 0.03, 3);
  }
  return dist();
}, { step: 0.6 });

// --- Crystal Pieces: Shazuski ------------------------------------------------------------------------------------------------------
// The same dog, struck by lightning.

const flash = (x, w) => min(
  max(abs(x + 0.5 * (w - 0.08)) - 0.12, abs(w - 0.08) - 0.13), max(abs(x + 0.08 + 0.7 * (w + 0.08)) - 0.09 - 0.3 * (w + 0.08), abs(w + 0.08) - 0.17),
);

model('5ac05bee', 'Crystal Pieces', 'Shazuski', ...HERO, (x, y, z) => heroDog(x, y, z, flash), { step: 0.65, defaults: { face: '#f1efec', nose: '#17151a', tongue: '#d83c2c' } });

// --- CYSM: BITE ----------------------------------------------------------------------------------------------------------------------
// A key that is mostly shark.

model('36676f12', 'CYSM', 'BITE', 'body lip mouth eye fin gill', { lip: 'body', fin: 'body', gill: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.12, 1.12, 0.22, 0.12), 0);
  // Fins: one on top, one each side, two feet.
  add(egg(x, y - 0.64, z - 1.12, 0.09, 0.22, 0.24), 4);
  add(egg(ax - 0.98, y + 0.1 + 0.4 * (z - 0.36), z - 0.36, 0.1, 0.15, 0.2), 4);
  add(egg(ax - 0.5, y + 0.96, z - 0.1, 0.15, 0.12, 0.11), 4);
  if (ax > 0.7) {
    add(ball(ax - 0.83, y + 0.42, z - 0.84, 0.09), 3);
    if (abs(z - 0.62) < 0.16 - 0.2 * abs(y - 0.2)) for (const a of [0.08, 0.22, 0.36]) paint(abs(y - a - 0.3 * (z - 0.62) ** 2 * 4) - 0.024, 5);
  }
  if (n > 0) {
    // One wide arch of a mouth in a thick frame, small teeth above, a tall row below.
    const arch = max(v > 0.3 ? hypot(max(ax - 0.1, 0), v - 0.3) - 0.4 : ax - 0.5, -v - 0.72);
    raise(arch - 0.11, 0.08, 1, 0.04);
    const saw = abs((((x + 9) / 0.208) % 1) - 0.5) * 0.208;
    const top = ax < 0.42 ? 0.54 - 0.3 * x * x + saw * 1.3 : 1, low = -0.1 - 1.1 * x * x - saw * 1.3;
    sink(max(arch, v - top, low - v), 0.18, 2, 0.02);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#17151a', mouth: '#c83c40' } });

// --- Deathcaps x HWS: Revthulu ------------------------------------------------------------------------------------------------------------
// A broad skull like a draped mask with three clean eye holes and a teardrop nose, no jaw;
// fat tentacles, one of them rolled up, fill the whole foot of the key below it.

model('cdb651bb', 'Deathcaps', 'Deathcaps x HWS - Revthulu', 'body socket arm', { socket: 'body', arm: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.14, 0.12, 0.14), 0);
  if (dist() > 0.65) return dist() - 0.5;
  // The skull ends in a ragged hem; everything under it is tentacle.
  const hem = v + 0.32 + 0.05 * sin(x * 13 + 1) + 0.1 * ax;
  paint(max(hem, z - 0.5), 2);
  if (n > -0.2) {
    melt(smax(box(x, v - 0.3, n - 0.06, 0.92, 0.72, 0.24, 0.24), -hem, 0.06), 0.05, 0);
    // The third eye stands up in a ring of its own.
    melt(hypot(disc(x, v - 0.78, 0.25, 0.22), n - 0.28) - 0.1, 0.07, 0);
    carve(egg(x, v - 0.78, n - 0.42, 0.2, 0.17, 0.26), 0.03, 1);
    // Brows running down to the nose, and big slanted sockets.
    const p = (ax - 0.43) * 0.96 + (v - 0.3) * 0.24, q = (v - 0.3) * 0.96 - (ax - 0.43) * 0.24;
    melt(hypot(disc(p, q - 0.03, 0.36, 0.22), n - 0.28) - 0.055, 0.08, 0);
    carve(egg(p, q, n - 0.44, 0.33, 0.17, 0.28), 0.03, 1);
    melt(tube(ax, v, n, [0.1, 0.5, 0.36, 0.07, 0.15, 0.22, 0.4, 0.07, 0.2, -0.08, 0.36, 0.07]), 0.07, 0);
    carve(egg(x, v - 0.0, n - 0.46, 0.13 - 0.22 * v, 0.23, 0.24), 0.03, 1);
    // Folds in the drape.
    for (const [a, b] of [[0.24, 0.3], [0.5, 0.58], [0.74, 0.8]]) melt(limb(ax, v, n, a, -0.04, 0.24, b, -0.33, 0.25, 0.05, 0.1), 0.1, 0);
    // One arm rolled up on the left, one hanging in the middle, one lying along the right.
    add(coil(x + 0.57, v + 0.74, n - 0.22, 0.38, 1.6, 0.125, 0.2), 2);
    add(tube(x, v, n, [-0.16, -0.38, 0.24, 0.15, -0.08, -0.72, 0.32, 0.16, -0.2, -1.0, 0.24, 0.14]), 2);
    add(tube(x, v, n, [0.24, -0.42, 0.24, 0.16, 0.2, -0.7, 0.32, 0.17, 0.5, -0.76, 0.28, 0.18, 0.86, -0.58, 0.14, 0.16]) + 0.012 * sin(x * 40), 2);
    add(tube(x, v, n, [0.2, -1.02, 0.2, 0.1, 0.6, -1.04, 0.2, 0.11, 0.94, -0.94, 0.08, 0.1]), 2);
  }
  return dist();
}, { name: 'Deathcaps x HWS: Revthulu', step: 0.6 });

// --- Hello Caps: Vagabond ------------------------------------------------------------------------------------------------------------------
// A small traveller: a smooth hood with two round ears, a peaked window with the face low in
// it, and the two flaps of a collar crossing over along the foot.

const LAPEL = [-1.1, -0.3, -0.62, -0.4, -0.24, -0.6, 0.2, -0.6, -0.1, -1.1, -0.36, -0.98, -1.1, -0.86];

model('84033899', 'Hello Caps', 'Vagabond', 'body face beak eye brow ear collar', { collar: 'body', ear: 'body', brow: 'face', beak: 'face', eye: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v + 0.18;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.14, 0.26, 0.2), 0);
  if (n > -0.5) {
    melt(egg(ax - 0.66, v - 0.72, n - 0.12, 0.22, 0.21, 0.21), 0.04, 0);
    paint(max(disc(ax - 0.66, v - 0.7, 0.13, 0.12), 0.24 - n), 5);
    // Hood: an opening with a peak in the middle.
    const o = smax(rect(x, w - 0.12, 0.69, 0.5, 0.34), w - 0.53 + 0.6 * max(0, 0.2 - ax), 0.04);
    raise(o - 0.16, 0.07, 0, 0.14);
    carve(max(o, 0.1 - n), 0.04, 1);
    add(smax(egg(x, w - 0.1, n + 0.02, 0.76, 0.6, 0.35), o + 0.01, 0.03), 1);
    // Eyes cut like clover, one brow across the middle.
    sink(min(hypot(ax - 0.28, w - 0.22) - 0.09, hypot(ax - 0.42, w - 0.2) - 0.09, hypot(ax - 0.35, w - 0.09) - 0.09), 0.05, 3, 0.02);
    add(tube(ax, w, n, [0, 0.3, 0.36, 0.05, 0.15, 0.26, 0.33, 0.045]), 4);
    add(tube(x, w, n, [0, 0.14, 0.34, 0.14, 0, -0.04, 0.45, 0.12, 0, -0.24, 0.46, 0.02]), 2);
    // The collar crosses over in front.
    raise(poly(-x, v, LAPEL), 0.07, 6, 0.05);
    raise(poly(x, v, LAPEL), 0.08, 6, 0.05);
  }
  return dist();
}, { step: 0.7 });

// --- Jelly Key: Arcade Cabinets 2.0 --------------------------------------------------------------------------------------------------------------
// The arcade machine again, taller and rounder: a fat hood round a big bulging window, a
// control deck with a ball on a stick, and a low base with "20" and a play button.

model('49b7f98a', 'Jelly Key', 'Retro TV series – Arcade Cabinets 2.0: Classic Never Dies (2020/11/25)', 'body base screen side stick button second plate label slot', { base: 'body', side: 'base', second: 'button', plate: 'base', slot: 'side' }, (x, y, z) => {
  // The window leans back 43 degrees: t runs up it, m comes out of it.
  const ax = abs(x), t = y * 0.685 + (z - 0.7) * 0.728 - 0.13, m = (z - 0.7) * 0.685 - y * 0.728;
  begin();
  add(smax(rect(x, y, 1.0 - 0.1 * z, 1.0 - 0.1 * z, 0.26), max(z - 0.48, -z), 0.1), 1);
  if (z < 0.48 && y < -0.7) {
    // A play button on the right, a big "20" on the left.
    const u = x - 0.5, w = z - 0.23, b = rect(u, w, 0.32, 0.18, 0.06);
    if (b < 0.05) { swell(0.03 * smooth(0.05, 0, b)); paint(b, 9); }
    paint(min(max(abs(u + 0.12) + abs(w) - 0.09, -0.12 - u), abs(rect(u - 0.13, w, 0.075, 0.075, 0.02)) - 0.022), 8);
    const two = min(line(x, w, -0.74, 0.12, -0.44, 0.12, 0.028), line(x, w, -0.44, 0.12, -0.44, 0, 0.028), line(x, w, -0.74, 0, -0.44, 0, 0.028), line(x, w, -0.74, 0, -0.74, -0.12, 0.028), line(x, w, -0.74, -0.12, -0.44, -0.12, 0.028));
    paint(min(two, abs(rect(x + 0.14, w, 0.15, 0.12, 0.03)) - 0.028), 7);
  }
  // Round speakers on the sides.
  add(smax(hypot(y - 0.1, z - 0.8) - 0.34, abs(ax - 0.9) - 0.12, 0.06), 3);
  if (z > 0.3) {
    // The hood, one fat rounded frame, and the glass that bulges out of it.
    add(smax(smax(rect(x, y - 0.09 + 0.16 * z, 0.96 - 0.08 * z, 0.99 - 0.16 * z, 0.34), z - 1.52, 0.34), max(m - 0.46, 0.44 - z), 0.12), 0);
    carve(max(rect(x, t, 0.72, 0.58, 0.2), 0.26 - m), 0.05, 0);
    add(smax(egg(x, t, m - 0.1, 0.94, 0.84, 0.38), rect(x, t, 0.71, 0.57, 0.2), 0.03), 2);
    add(limb(ax, t, m, 0, 0.62, 0.44, 0.6, 0.6, 0.42, 0.11, 0.1), 0);
    // Control deck and its row of buttons, the maker's name along its front.
    add(box(x, y + 0.56, z - 0.55, 0.94, 0.4, 0.14, 0.11), 0);
    if (y < -0.86 && abs(z - 0.56) < 0.06) paint(max(abs(x - 0.2) - 0.56, max(abs((((x + 9) / 0.14) % 1) - 0.5) - 0.36, -9)), 8);
    add(limb(x, y, z, -0.52, -0.78, 0.6, -0.52, -0.8, 0.84, 0.05, 0.045), 4);
    add(ball(x + 0.52, y + 0.8, z - 0.88, 0.15), 4);
    for (const [a, k] of [[-0.12, 5], [0.2, 6], [0.52, 5]]) add(smax(hypot(x - a, y + 0.78) - 0.1, abs(z - 0.66) - 0.07, 0.04), k);
  }
  return dist();
}, { name: 'Retro TV series: Arcade Cabinets 2.0: Classic Never Dies', step: 0.7, defaults: { screen: '#17181e', stick: '#ec6c24', button: '#c42c30', second: '#2468b0', label: '#1c1a20', plate: '#2468b0' } });
