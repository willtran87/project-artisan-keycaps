// Sculpts modelled by eye from archive photos, like those in models14.js: the last of the archive, many of them
// mixed bags with a shape for each cap. This set is in models80.js to models89.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, pointEar, paw, posts, strands, bowTie, tri, bones } from '../parts.js';
import { onKey, face, across, along, traced } from '../art/faces.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { borrow, lend } from '../borrow.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

/** A flat five-pointed star, R from the middle to its points. */
const h27Star = (u, v, R) => {
  const s = (2 * PI) / 5; let a = atan2(u, v); a = abs(a - s * round(a / s));
  const r = hypot(u, v), p = r * cos(a), q = r * sin(a);
  return (p - R) * 0.55 + q * 0.835 + R * 0.02;
};

// --- Catto Caps: Meowster Mash ------------------------------------------------
// A little animal tucked in on top of a key: head and paws look out over a blanket that hangs down the front,
// and the blanket has a pumpkin's face on its hem. Kinds: 0 cat under a jagged blanket, 1 long white ears, blue ball
// and a purple friend, 2 long yellow ears and an orange beret, 3 green cat with stitches on a white blanket.

const h27Mash = (kind) => (x, y, z) => {
  const ax = abs(x), v = (y - 0.34) * 0.78 + (z - 1.06) * 0.626, n = (z - 1.06) * 0.78 - (y - 0.34) * 0.626, floppy = kind === 1 || kind === 2;
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0, 0.9), 0);
  if (dist() > 0.85) return dist() - 0.65;
  add(egg(x, v - 0.02, n, 0.66, 0.45, 0.36), 1);
  if (floppy) {
    // Long ears, laid out to both sides.
    melt(limb(ax, v, n, 0.4, 0.26, 0.06, 0.78, 0.2, 0.0, 0.17, 0.21), 0.05, 2);
    add(egg(x, v - 0.4, n - 0.24, 0.27, 0.26, 0.2), 7);
    add(limb(x, v, n, 0, 0.44, 0.38, 0.06, 0.52, 0.5, 0.085, 0.05), 8);
    if (kind === 1) {
      add(egg(x + 0.38, v - 0.36, n - 0.34, 0.16, 0.17, 0.13), 9);
      add(limb(abs(x + 0.38), v, n, 0.08, 0.46, 0.34, 0.12, 0.56, 0.34, 0.06, 0.02), 9);
      paint(max(disc(x + 0.38, v - 0.35, 0.06), 0.42 - n), 5);
    }
  } else {
    melt(limb(ax, v, n, 0.36, 0.28, 0.12, 0.46, kind ? 0.42 : 0.52, 0.14, 0.18, 0.07), 0.04, 2);
    if (n > 0.14) paint(poly(ax, v, [0.24, 0.34, 0.52, 0.28, 0.5, 0.56]), 3);
  }
  add(limb(ax, y, z, 0.7, 0.08, 0.92, 0.88, 0.16, 1.02, 0.15, 0.13), 12);
  if (n > 0.15 && material() === 1) {
    if (kind === 0) {
      paint(disc(ax - 0.31, v - 0.12, 0.1, 0.08), 4);
      paint(min(line(ax, v, 0.46, 0.0, 0.58, 0.05, 0.02), line(ax, v, 0.46, -0.08, 0.58, -0.07, 0.02)), 4);
      const m = disc(x, v + 0.06, 0.18, 0.12);
      paint(m, 4); paint(m + 0.04, 5);
    } else if (kind === 3) {
      paint(disc(ax - 0.25, v - 0.04, 0.16), 5); paint(disc(ax - 0.25, v - 0.04, 0.105), 4);
      paint(disc(x, v + 0.04, 0.05), 4);
      paint(line(ax, v, 0.46, -0.04, 0.55, 0.02, 0.025), 4);
    } else {
      paint(disc(ax - 0.28, v - 0.02, 0.085, 0.1), 4);
      paint(disc(ax - 0.46, v + 0.13, 0.1, 0.08), 6);
      if (kind === 1) paint(max(abs(v + 0.12 - 0.035 * cos(x * 26)) - 0.03, ax - 0.17), 4);
      else { paint(disc(x, v + 0.03, 0.06, 0.05), 8); paint(max(abs(v + 0.16 - 2.4 * (ax - 0.07) ** 2) - 0.028, ax - 0.16), 8); }
    }
  }
  // The blanket.
  const wave = kind === 0 ? 0.15 * (1 - 2 * abs(x / 0.3 - round(x / 0.3))) - 0.1 : kind === 3 ? 0.02 - 0.3 * x * x : 0.03 * sin(x * 5) - 0.07;
  const quilt = cap(x, y, z, 0.74, 0.16, 0, 0.98) - 0.03, fold = kind === 3 ? 0 : 0.03 * smooth(0.07, 0, abs(every(x, 4, 0.36)));
  add(smax(max(quilt + (quilt < 0.1 ? fold : 0), -z), y - wave, 0.05), 10);
  if (material() === 10 && y < -0.2) {
    if (kind === 3) { const m = y + 0.4 - 0.1 * x; paint(min(max(abs(m) - 0.028, ax - 0.33), max(abs(every(x, 5, 0.14)) - 0.022, abs(m) - 0.1)), 11); }
    else if (y < -0.5) {
      if (kind === 0) paint(disc(ax - 0.27, z - 0.58, 0.12, 0.1), 11);
      else paint(poly(ax, z, [0.1, 0.48, 0.46, 0.48, 0.27, 0.74]) - 0.01, 11);
      paint(max(abs(z - 0.32 - 0.045 * cos(x * 20)) - 0.032, ax - 0.4), 11);
    }
  }
  return dist();
};

model('ea0ac85e', 'Catto Caps', 'Meowster Mash', 'body head ear inner eye mouth cheek hat stem charm cloth face paw', { head: 'body', ear: 'head', paw: 'head', inner: 'eye', hat: 'cloth', stem: 'face', charm: 'hat', cheek: 'head' }, h27Mash(0), {
  step: 0.65, defaults: { mouth: '#f4f1ea' },
  shapes: { cinna: { map: h27Mash(1), step: 0.65, of: (name, at) => at === 1 }, purin: { map: h27Mash(2), step: 0.65, of: (name, at) => at === 2 } },
});

// --- Catto Caps: Catto Caps ----------------------------------------------------
// Three cats: a white one in round black glasses on a pink key, a green one under a stitched white blanket, and a tiger bun.

model('b967cdc', 'Catto Caps', 'Catto Caps', 'body head ear inner eye mouth cheek hat stem charm cloth face paw', { head: 'body', ear: 'head', paw: 'head', inner: 'eye', hat: 'cloth', stem: 'face', charm: 'hat', cheek: 'head' }, (x, y, z) => {
  // The cat lies on its back with its paws thrown out; sweets fill the corners.
  const ax = abs(x), v = y - 0.02;
  begin();
  add(cap(x, y, z, 0.6, 0.06, 0, 0.92), 0);
  if (dist() > 0.5) return dist() - 0.35;
  if (z > 0.7) {
    add(egg(x + 0.44, y - 0.44, z - 0.96, 0.15, 0.14, 0.12), 7);
    add(egg(x + 0.42, y + 0.46, z - 0.96, 0.16, 0.14, 0.12), 7);
    add(egg(x - 0.46, y + 0.4, z - 0.96, 0.13, 0.13, 0.12), 8);
    add(egg(x - 0.46, y - 0.42, z - 0.96, 0.12, 0.13, 0.11), 8);
    add(egg(x - 0.52, y + 0.12, z - 0.95, 0.09, 0.14, 0.1), 9);
    add(egg(x + 0.52, y + 0.1, z - 0.95, 0.09, 0.12, 0.1), 9);
    add(egg(x, v, z - 1.0, 0.41, 0.43, 0.24), 1);
    melt(limb(ax, v, z, 0.22, 0.3, 1.02, 0.36, 0.56, 1.02, 0.14, 0.045), 0.06, 2);
    melt(limb(ax, v, z, 0.34, 0.02, 1.0, 0.54, 0.12, 1.0, 0.1, 0.07), 0.05, 12);
    melt(limb(ax, v, z, 0.24, -0.32, 0.98, 0.36, -0.52, 0.98, 0.11, 0.075), 0.05, 12);
    if (z > 1.0) {
      raise(min(disc(ax - 0.185, v - 0.04, 0.165, 0.155), rect(x, v - 0.07, 0.08, 0.025)), 0.05, 4);
      paint(max(disc(ax - 0.13, v - 0.1, 0.035), 1.2 - z), 5);
      if (material() !== 4) paint(max(abs(v + 0.17 - 0.9 * ax) - 0.028, ax - 0.075), 4);
    }
  }
  return dist();
}, {
  step: 0.75, defaults: { mouth: '#f4f1ea' },
  shapes: {
    toto: { map: h27Mash(3), step: 0.65, of: (name, at) => at === 1 },
    // The tiger bun: a steamed bun with ears, a snout, whiskers and the marks of a tiger painted on.
    bao: {
      map: (x, y, z) => {
        const ax = abs(x), n = 1.12 - z;
        begin();
        add(cap(x, y, z, 0.66, 0.3, 0, 1.12), 0);
        if (dist() > 0.6) return dist() - 0.4;
        melt(ball(ax - 0.52, y - 0.52, z - 1.08, 0.2), 0.05, 2);
        if (ax > 0.4 && y < 0.5) paint(ball(ax - 0.53, y - 0.42, z - 1.2, 0.13), 3);
        melt(egg(x, y + 0.04, z - 1.08, 0.24, 0.2, 0.17), 0.04, 5);
        if (y > -0.62 && z > 0.85) {
          paint(max(min(disc(x, y - 0.03, 0.065, 0.05), line(ax, y, 0, 0.0, 0.0, -0.08, 0.022), line(ax, y, 0, -0.08, 0.08, -0.14, 0.022)), 1.1 - z), 4);
          paint(disc(ax - 0.36, y - 0.08, 0.06, 0.07), 4);
          for (let i = 0; i < 3; i++) paint(line(ax, y, 0.5, -0.06 - i * 0.12, 0.66, -0.03 - i * 0.14, 0.028), 11);
          for (let i = 0; i < 3; i++) paint(rect(x, y - 0.29 - i * 0.1, i === 1 ? 0.1 : 0.13, 0.026), 11);
          paint(rect(x, y - 0.39, 0.026, 0.12), 11);
        } else if (y < 0) {
          // The sign on the front.
          const q = z - 0.42;
          paint(min(rect(x + 0.14, q, 0.028, 0.15), rect(x + 0.14, q - 0.06, 0.09, 0.026), line(x, q, -0.14, 0.02, -0.22, -0.1, 0.024), rect(x - 0.12, q - 0.12, 0.11, 0.024), rect(x - 0.12, q - 0.045, 0.08, 0.024), abs(rect(x - 0.12, q + 0.08, 0.09, 0.06)) - 0.022), 11);
        }
        return dist();
      }, step: 0.75, of: (name, at) => at === 2,
    },
  },
});

// --- Catto Caps: Catto Capsmas ---------------------------------------------------
// A white cat pressed into the top of a key, one ear and both paws brown, holding a red mug of cocoa.
// The Merry version has stripes, a red nose and a star.

const h27Muffin = (merry) => (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.66, 0.14, 0, 1.0), 0);
  if (dist() > 0.5) return dist() - 0.35;
  if (z > 0.6) {
    melt(egg(x + 0.42, y - 0.5, z - 0.95, 0.24, 0.26, 0.2), 0.08, 0);
    add(egg(x - 0.42, y - 0.5, z - 0.98, 0.29, 0.3, 0.24), 1);
    if (material() === 0 && z > 0.8) {
      paint(disc(ax - 0.32, y - 0.1, 0.062, 0.07), 2);
      paint(max(abs(hypot(ax - 0.085, y + 0.03) - 0.085) - 0.028, y + 0.02), 3);
      if (merry) for (let i = 0; i < 2; i++) { const q = x + 0.2 - i * 0.2; paint(max(min(abs(q), abs(abs(q) - 0.02 - 0.5 * abs(y - 0.48))) - 0.026, abs(y - 0.5) - 0.13), 10); }
    }
    if (merry) add(egg(x, y - 0.06, z - 1.02, 0.09, 0.085, 0.08), 8);
    add(limb(ax, y, z, 0.54, -0.4, 0.97, 0.3, -0.48, 1.01, 0.135, 0.11), 4);
    if (merry) {
      const V = (y + 0.5) * 0.85 + (z - 1.0) * 0.53, N = (z - 1.0) * 0.85 - (y + 0.5) * 0.53;
      add(smax(h27Star(x, V, 0.25), abs(N - 0.06) - 0.1, 0.05), 9);
    } else {
      // The mug, tipped a little so that the cocoa shows.
      const V = (y + 0.58) * 0.86 - (z - 0.98) * 0.51, N = (z - 0.98) * 0.86 + (y + 0.58) * 0.51;
      add(smax(egg(x, V, N, 0.29, 0.28, 0.27), N - 0.1, 0.03), 5);
      add(hypot(hypot(x + 0.31, N - 0.0) - 0.095, V) - 0.045, 5);
      paint(max(disc(x, V, 0.225), 0.07 - N), 6);
      if (material() === 6) paint(max(abs(abs(x + 0.3 * V) - 0.07) - 0.026, disc(x, V, 0.15)), 7);
    }
  }
  return dist();
};

model('14d137d5', 'Catto Caps', 'Catto Capsmas', 'body ear eye mouth arm cup foam choc nose star stripe pup saw handle leg', { ear: 'body', arm: 'ear', mouth: 'eye', stripe: 'mouth', leg: 'pup' }, h27Muffin(false), {
  step: 0.75, defaults: { foam: '#f1e6da' },
  shapes: {
    merry: { map: h27Muffin(true), step: 0.75, of: (name, at) => at === 2 },
    // The Pochitypes set: its yellow key, with a round orange dog that has a saw for a nose.
    pochi: {
      map: (x, y, z) => {
        begin();
        add(cap(x, y, z, 0.72, 0.05, 0.04, 0.95), 0);
        if (z > 0.86 && dist() < 0.2) {
          const v = y - 0.02;
          raise(min(disc(abs(x - 0.06) - 0.2, v + 0.35, 0.08, 0.12)), 0.03, 14);
          raise(disc(x - 0.06, v + 0.05, 0.4, 0.33), 0.07, 11, 0.05);
          raise(max(abs(hypot(x - 0.18, v - 0.24) - 0.17) - 0.045, -v + 0.2), 0.08, 13);
          raise(poly(x, v, [-0.24, 0.14, -0.6, 0.2, -0.64, 0.06, -0.58, -0.06, -0.26, -0.08]), 0.09, 12);
          if (material() === 12) paint(max(abs(v - 0.06) - 0.03, x + 0.3), 13);
          raise(poly(x, v, [0.44, -0.04, 0.62, 0.14, 0.58, -0.1]), 0.04, 14);
          paint(max(disc(x + 0.12, v - 0.02, 0.085), 0.96 - z), 6);
          paint(max(disc(x + 0.12, v - 0.02, 0.05), 0.96 - z), 2);
        }
        return dist();
      }, step: 0.75, of: (name, at) => at === 0,
    },
  },
});

// --- Bowbie: Breadbie --------------------------------------------------------------
// A slice of bread with two round ears and an animal painted on it: a frog, a tiger, a ginger cat.

const h27Bread = (frog) => (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.91, 0.24, 0, 0.84), 0);
  melt(egg(ax - 0.7, y - 0.72, z - 0.8, 0.22, 0.22, 0.2), 0.05, 1);
  if (dist() > 0.05) return dist();
  if (z > 0.7) {
    paint(max(ball(ax - 0.7, y - 0.68, z - 0.98, 0.13), 0.84 - z), 2);
    if (frog) paint(disc(ax - 0.6, y - 0.26, 0.15, 0.14), 7);
    else {
      paint(rect(every(x, 3, 0.25), y - 0.7, 0.05, 0.13, 0.03), 5);
      paint(min(line(ax, y, 0.4, 0.34, 0.74, 0.4, 0.035), line(ax, y, 0.4, 0.24, 0.72, 0.15, 0.035)), 5);
      paint(smax(disc(x, y + 0.6, 0.72, 0.72), -0.8 - y, 0.12), 4);
      paint(disc(x, y - 0.36, 0.37, 0.22), 3);
    }
    paint(disc(ax - 0.46, y - 0.49, 0.06), 6);
    paint(disc(x, y - 0.44, 0.045, 0.035), 9);
    paint(max(abs(y - 0.29 - 0.03 * cos(x * 21)) - 0.024, ax - 0.27), 8);
  } else if (!frog && ax > 0.7) paint(max(abs(every(y, 3, 0.36)) - 0.055, abs(z - 0.42) - 0.17), 5);
  return dist();
};

model('99348647', 'Bowbie', 'Breadbie', 'body ear inner muzzle belly stripe eye cheek mouth nose', { ear: 'body', inner: 'eye', muzzle: 'body', belly: 'muzzle', cheek: 'body', stripe: 'mouth', nose: 'mouth' }, h27Bread(false), {
  step: 0.8, defaults: { eye: '#1c1a1e', mouth: '#1c1a1e' },
  shapes: { frog: { map: h27Bread(true), step: 0.8, of: (name, at) => at === 0 } },
});

// --- Clackeys: Pubkey ---------------------------------------------------------------
// A skull without a jaw, biting into the edge of a framed key, in an old motorcycle helmet with its visor thrown up.

model('6b18fe56', 'Clackeys', 'Pubkey', 'body helmet skull socket visor rim chip bolt', { helmet: 'body', visor: 'helmet', rim: 'visor', chip: 'helmet', bolt: 'helmet', socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.84, 0.03, 0, 0.6), 0);
  if (dist() < 0.05 && z > 0.02) {
    // A frame round each side, crossed by two struts.
    const u = ax > abs(y) ? y : x, p = max(rect(u, z - 0.3, 0.72, 0.17), 0.8 - max(ax, abs(y)));
    if (p < 0.02) sink(max(p, 0.05 - abs(abs(u) - 0.2 - z * 0.7)), 0.05, 0);
  }
  if (egg(x, v - 0.25, n, 1.3, 1.6, 1.3) > 0.1 && dist() > 0.3) return min(dist(), 0.3);
  // Helmet, open around the face.
  const shell = egg(x, v - 0.26, n + 0.06, 0.84, 0.8, 0.82), open = smax(smax(ax - 0.62, v - 0.4, 0.2), 0.02 - n, 0.05);
  add(smax(shell, -max(open, -shell - 0.5), 0.04), 1);
  melt(max(abs(open) - 0.045, shell - 0.05, -shell - 0.12), 0.03, 1);
  if (material() === 1 && dist() < 0.03) paint(0.72 - noise(x * 8, y * 8, z * 8, 5) + 0.2 * smooth(0.5, 0, x), 6);
  // Skull.
  if (n > 0) {
    add(egg(x, v - 0.12, n - 0.26, 0.6, 0.52, 0.5), 2);
    melt(limb(ax, v, n, 0.3, -0.2, 0.68, 0.56, -0.16, 0.44, 0.14, 0.13), 0.08, 2);
    melt(egg(x, v + 0.42, n - 0.5, 0.36, 0.26, 0.28), 0.08, 2);
    melt(limb(ax, v, n, 0.1, 0.24, 0.74, 0.46, 0.22, 0.6, 0.08, 0.07), 0.06, 2);
    melt(limb(x, v, n, 0, 0.18, 0.72, 0, 0.0, 0.82, 0.09, 0.08), 0.05, 2);
    if (material() === 2 || dist() > -0.3) {
      carve(egg(ax - 0.27, v - 0.0, n - 0.86, 0.185, 0.16, 0.36), 0.04, 3);
      carve(max(poly(ax, v, [0, 0.0, 0.06, -0.06, 0.12, -0.24, 0.02, -0.2, 0, -0.16]), 0.52 - n), 0.02, 3);
      if (v < -0.44 && v > -0.72 && n > 0.45 && material() === 2 && dist() < 0.05) sink(max(abs(x - 0.13 * round(x / 0.13)) - 0.016, ax - 0.32), 0.05, 3, 0.02);
    }
  }
  // Visor: a broad band on two hinges, pushed up over the crown, with a slot in it.
  const p = y - 0.12, q = z - 0.84, up = p * 0.24 + q * 0.97, s = p * 0.97 - q * 0.24, r = hypot(x / 1.0, up / 1.02) - 1;
  add(smax(smax(abs(r) - 0.055, abs(s) - 0.3, 0.03), max(-up - 0.05, 0.15 - max(ax - 0.42, abs(s))), 0.03), 4);
  if (material() === 4) paint(s + 0.23, 5);
  add(smax(hypot(p, q) - 0.15, abs(ax - 0.93) - 0.12, 0.04), 7);
  return max(dist(), -z);
}, { step: 0.6, defaults: { socket: '#1b1816' } });

// --- Deathcaps: Miscellaneous ---------------------------------------------------------
// A slice of pizza left on a clear red key, the crust hanging over the back corner.

const h27LadyFace = [-0.27, 0.12, -0.14, 0.34, 0.07, 0.45, 0.48, 0.6, 0.62, 0.52, 0.53, 0.42, 0.48, 0.36, 0.64, 0.14, 0.41, 0.12, 0.47, 0.02, 0.33, -0.02, 0.38, -0.16, 0.22, -0.23, -0.02, -0.1, -0.25, -0.02];
const h27LadyHair = [-0.65, 0.62, -0.04, 0.66, 0.6, 0.65, 0.56, 0.57, 0.31, 0.51, 0.07, 0.42, -0.11, 0.32, -0.25, 0.16, -0.44, 0.05, -0.61, 0.09];
const h27LadyBust = [-0.57, -0.14, -0.34, -0.07, -0.13, -0.14, 0.14, -0.17, 0.48, -0.29, 0.59, -0.37, 0.33, -0.47, 0.15, -0.58, -0.16, -0.57, -0.36, -0.47, -0.56, -0.45];
const h27LadyLines = [[-0.55, 0.17, -0.33, 0.35, -0.1, 0.55], [-0.57, 0.33, -0.38, 0.51, -0.24, 0.62], [-0.28, 0.24, -0.05, 0.46, 0.24, 0.6]];
const h27LadyDark = [[0.22, 0.29, 0.32, 0.27, 0.44, 0.33], [0.22, 0.02, 0.3, 0.03, 0.42, 0.06], [0.3, -0.25, 0, -0.14, -0.24, -0.05]];
const h27Crown = [-0.74, 0.56, 0.0, -0.8, 1.04, -0.02, 0.11, -0.4, 0.74, 0.02, -0.38, 0.98, 0.04, 0.17, 0.08, 0.74, 0.06, 0.06, 1.04, 0.02, 0.13, 0.48, 0.7, 0.0, 0.56, 1.02, -0.03, 0.14, 0.8, 0.54, -0.05, 0.98, 0.86, -0.06, 0.15];

model('d439ccf5', 'Deathcaps', 'Miscellaneous', 'body slice crust topping eye socket hat ear line top', { slice: 'body', crust: 'slice', topping: 'slice', eye: 'body', socket: 'body', hat: 'body', ear: 'hat', line: 'body', top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.08, 0, 1.02), 0);
  if (z > 0.8) {
    const t = z - 1.02 + 0.04 * (x + y);
    add(slab(poly(x, y, [-0.7, -0.62, 0.86, -0.02, 0.72, 0.42, 0.42, 0.68, -0.04, 0.8]) + 0.03 * (noise(x * 6, y * 6, 1, 3) - 0.5), t, -0.02, 0.15 + 0.05 * (noise(x * 5, y * 5, 2, 9) - 0.5), 0.07), 1);
    add(tube(x, y, t, [0.86, -0.02, 0.1, 0.13, 0.74, 0.44, 0.12, 0.15, 0.42, 0.72, 0.12, 0.15, -0.04, 0.82, 0.1, 0.13]) - 0.02 * noise(x * 8, y * 8, z * 8, 2), 2);
    for (const [a, b, r] of [[0.3, 0.3, 0.17], [0.3, -0.08, 0.13], [-0.14, 0.02, 0.15], [-0.4, -0.38, 0.09]]) add(smax(hypot(x - a, y - b) - r, abs(t - 0.16) - 0.05, 0.05), 3);
  }
  return dist();
}, {
  step: 0.7,
  shapes: {
    // MX Blank Master: the plain key itself, in the shape of the maker's own blanks.
    blank: borrow('kaf8babb8', (name, at) => at === 1),
    // Baal: a sour old demon with a crown of stubby horns, a hooked nose and a mouth pulled right down.
    baal: {
      map: (x, y, z) => {
        const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
        begin();
        const block = wedge(x, y, z, 0.86, 0.22, 1.16, 0.34, 0.2);
        add(block, 0);
        if (block > 1) return block - 0.75;
        for (let i = 0; i < h27Crown.length; i += 7) melt(limb(x, v, n, h27Crown[i], h27Crown[i + 1], h27Crown[i + 2], h27Crown[i + 3], h27Crown[i + 4], h27Crown[i + 5], h27Crown[i + 6], 0.04), 0.07, 0);
        if (n > 0) {
          melt(egg(x, v + 0.02, n - 0.2, 0.84, 0.84, 0.3), 0.14, 0);
          // Brow driven down to the nose, wide eyes in heavy lids.
          carve(egg(ax - 0.46, v - 0.22, n - 0.62, 0.29, 0.2, 0.22), 0.08, 0);
          melt(tube(ax, v, n, [0.12, 0.38, 0.48, 0.1, 0.44, 0.56, 0.42, 0.11, 0.78, 0.38, 0.24, 0.08]), 0.12, 0);
          add(egg(ax - 0.46, v - 0.22, n - 0.42, 0.21, 0.15, 0.14), 4);
          paint(max(disc(ax - 0.44, v - 0.22, 0.06), 0.4 - n), 5);
          melt(tube(ax, v, n, [0.23, 0.16, 0.5, 0.04, 0.45, 0.4, 0.52, 0.05, 0.7, 0.2, 0.36, 0.04]), 0.02, 0);
          melt(tube(ax, v, n, [0.23, 0.16, 0.5, 0.04, 0.45, 0.07, 0.51, 0.045, 0.7, 0.2, 0.36, 0.04]), 0.02, 0);
          // The nose, long and hooked, over wide nostrils.
          melt(limb(x, v, n, 0, 0.28, 0.44, 0, -0.1, 0.78, 0.12, 0.16), 0.1, 0);
          melt(egg(ax - 0.17, v + 0.1, n - 0.6, 0.13, 0.12, 0.13), 0.04, 0);
          carve(egg(ax - 0.12, v + 0.2, n - 0.68, 0.065, 0.05, 0.1), 0.02, 5);
          // A mouth bent right down round a chin like a ball.
          melt(tube(ax, v, n, [0, -0.29, 0.6, 0.07, 0.3, -0.33, 0.54, 0.08, 0.56, -0.56, 0.4, 0.08, 0.6, -0.8, 0.28, 0.05]), 0.05, 0);
          add(egg(x, v + 0.7, n - 0.4, 0.46, 0.34, 0.3), 0);
          carve(tube(ax, v, n, [0, -0.375, 0.74, 0.03, 0.26, -0.43, 0.62, 0.035, 0.46, -0.64, 0.46, 0.035]), 0.03, 5);
        }
        if (dist() < 0.06) swell(0.05 * (noise(x * 6, y * 6, z * 6, 8) - 0.5));
        return max(dist(), -z);
      }, step: 0.6, of: (name, at) => at === 2,
    },
    // Lady: a woman's profile in low relief, her hair blown back across the top of the key.
    lady: {
      map: (x, y, z) => {
        begin();
        add(cap(x, y, z, 0.74, 0.1, 0, 0.96), 0);
        if (z > 0.75 && dist() < 0.25) {
          onKey(x, y, z, 0.74, 0.96);
          const u = across(), v = along();
          if (face() === 0) {
            const two = (l, w) => min(line(u, v, l[0], l[1], l[2], l[3], w), line(u, v, l[2], l[3], l[4], l[5], w)), flat = dist();
            raise(min(poly(u, v, h27LadyBust) + 0.03 * sin(u * 16 + v * 9), poly(u, v, [-0.34, 0.14, 0.1, 0, 0.14, -0.3, -0.42, -0.2])) - 0.02, 0.05, 1, 0.05);
            add(smax(poly(u, v, h27LadyFace) - 0.02, flat - 0.1, 0.12), 3);
            add(smax(poly(u, v, h27LadyHair) - 0.03, flat - 0.12, 0.08), 2);
            if (material() === 2) paint(min(two(h27LadyLines[0], 0.022), two(h27LadyLines[1], 0.022), two(h27LadyLines[2], 0.022)), 8);
            if (material() === 3) paint(min(two(h27LadyDark[0], 0.032), two(h27LadyDark[1], 0.022)), 8);
            else if (material() === 1) paint(two(h27LadyDark[2], 0.05), 8);
          }
        }
        return dist();
      }, step: 0.6, of: (name, at) => at === 3,
    },
    // Koshka 2016-17: the first clay of the cat in a rolled-up cap, with blank white balls for eyes.
    koshka: {
      map: (x, y, z) => {
        const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
        begin();
        const block = smax(wedge(x, y, z, 0.88, 0.26, 1.26, 0.36, 0.22), v - 1.0, 0.2);
        add(block, 0);
        if (block > 0.5) return block - 0.25;
        if (n > 0 && v < 0.6) {
          melt(egg(x, v + 0.24, n - 0.2, 0.8, 0.62, 0.32), 0.14, 0);
          melt(limb(x, v, n, 0, 0.2, 0.44, 0, -0.26, 0.62, 0.2, 0.2), 0.14, 0);
          melt(egg(ax - 0.24, v + 0.52, n - 0.5, 0.38, 0.3, 0.27), 0.12, 0);
          melt(egg(x, v + 0.78, n - 0.42, 0.34, 0.15, 0.19), 0.06, 0);
          // Round eyes, each in a thick ring.
          melt(hypot(hypot(ax - 0.45, v - 0.08) - 0.2, n - 0.5) - 0.06, 0.05, 0);
          add(ball(ax - 0.45, v - 0.08, n - 0.48, 0.185), 4);
          sink(max(disc(ax - 0.085, v + 0.31, 0.04, 0.035), 0.5 - n), 0.05, 5, 0.02);
          sink(max(min(line(ax, v, 0, -0.42, 0, -0.62, 0.02), line(ax, v, 0, -0.62, 0.36, -0.74, 0.022)), 0.4 - n), 0.05, 0, 0.05);
        }
        if (dist() < 0.05 && material() === 0) swell(0.009 * sin(atan2(v + 0.1, x) * 40 + 9 * noise(x * 4, v * 4, n * 4, 4)) * smooth(0.55, 0.85, hypot(x, v + 0.2)));
        // Ears behind the cap.
        melt(limb(ax, y, z, 0.8, 0.42, 0.9, 1.0, 0.32, 1.2, 0.26, 0.17), 0.05, 7);
        carve(egg(ax - 1.03, y - 0.14, z - 1.2, 0.1, 0.1, 0.12), 0.03, 7);
        // The cap, and its band rolled up over the brow.
        const edge = v - 0.34 + 0.22 * x * x;
        add(smax(block - 0.07, -edge, 0.06) + (dist() < 0.2 ? 0.02 * (noise(x * 5, y * 5, z * 5, 4) - 0.5) : 0), 6);
        add(smax(block - 0.15, abs(edge - 0.17) - 0.17, 0.12), 6);
        return dist();
      }, step: 0.65, of: (name, at) => at === 4,
    },
  },
});

// --- Death Dealer: Prick --------------------------------------------------------------------
// A crooked dagger laid across the top of a plain key, two drops falling from its point.

const h27Knife = [
  1, [-0.56, 0.47, -0.33, 0.58, -0.23, 0.45, -0.45, 0.32],
  2, [-0.45, 0.32, -0.23, 0.45, -0.05, 0.25, -0.27, 0.11],
  4, [-0.17, 0.02, 0.08, 0.22, 0.28, -0.02, 0.56, -0.15, 0.55, -0.29, 0.28, -0.31, 0.03, -0.17],
  3, [-0.46, 0.05, -0.29, 0.03, -0.04, 0.34, -0.07, 0.46, 0.08, 0.51, 0.28, 0.34, 0.18, 0.21, 0.06, 0.2, -0.15, -0.05, -0.15, -0.18, -0.33, -0.17],
];

model('a24faf63', 'Death Dealer', 'Prick', 'body top pommel grip guard blade line drop mark', { top: 'body', pommel: 'guard', line: 'blade', mark: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.07, 0.05, 1.05), 0);
  if (dist() < 0.3) {
    onKey(x, y, z, 0.68);
    const u = across(), v = along();
    if (face() === 0) {
      paint(-1, 1);
      for (let i = 0; i < 8; i += 2) raise(poly(u, v, h27Knife[i + 1]), i === 6 ? 0.1 : 0.07, [2, 0, 3, 0, 5, 0, 4][i], 0.05);
      if (material() === 5) paint(min(line(u, v, -0.02, 0.05, 0.16, -0.14, 0.03), line(u, v, 0.16, -0.14, 0.4, -0.22, 0.03)), 6);
      raise(min(disc(u - 0.08, v + 0.37, 0.09, 0.105), disc(u - 0.36, v + 0.46, 0.115, 0.135)), 0.09, 7, 0.06);
    } else paint(min(max(rect(u + 0.12, v - 0.3 - 0.1 * u, 0.4, 0.035), -rect(u + 0.02, 0, 0.05, 9)), rect(u - 0.3, v - 0.56, 0.12, 0.035)), 8);
  }
  return dist();
}, { step: 0.7 });

// --- Dalifu Caps: Gus ------------------------------------------------------------------------
// A bald, neckless head as round as a dumpling: bulging eyes that look two ways, a lumpy nose, a frown from cheek to cheek.

model('e8e828c', 'Dalifu Caps', 'Gus', 'body base eye eye2 pupil lid lip nose', { base: 'body', eye: 'body', eye2: 'eye', lid: 'body', lip: 'body', nose: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.84, 0.14, 0, 0.52), 1);
  const head = smin(egg(x, v - 0.24, n - 0.02, 0.9, 0.72, 0.66), egg(x, v + 0.22, n - 0.06, 1.02, 0.64, 0.66), 0.2);
  add(head, 0);
  if (dist() > 0.45) return dist() - 0.2;
  if (n > -0.1) {
    // Chin and cheeks.
    melt(egg(ax - 0.13, v + 0.58, n - 0.54, 0.25, 0.19, 0.2), 0.07, 0);
    melt(egg(ax - 0.74, v + 0.34, n - 0.36, 0.2, 0.2, 0.22), 0.08, 0);
    // The mouth, a deep line between two rolls of lip.
    const w = v + 0.17 + 0.24 * ax * ax * ax;
    if (abs(w) < 0.4) {
      const on = max(ax - 0.93, -0.05 - n);
      melt(smax(max(abs(head) - 0.045, on), abs(w - 0.1) - 0.06, 0.08), 0.05, 0);
      melt(smax(max(abs(head) - 0.05, on), abs(w + 0.09) - 0.06, 0.08), 0.05, 0);
      sink(max(abs(w) - 0.026, on), 0.09, 6, 0.05);
      paint(max(abs(w + 0.0) - 0.13 - 0.02 * sin(x * 31), on), 6);
    }
    if (v > -0.2) {
      // Eyes in stacked bags of skin.
      const ex = ax - 0.43, ey = v - (x > 0 ? 0.3 : 0.24);
      paint(max(disc(ex, ey, 0.32, 0.31), 0.1 - n), 5);
      const m = material();
      if (abs(hypot(ex, ey) - 0.26) < 0.16) melt(min(hypot(hypot(ex, ey) - 0.225, n - 0.54) - 0.05, hypot(hypot(ex, ey) - 0.33, n - 0.46) - 0.04), 0.05, m);
      add(ball(ex, ey, n - 0.52, 0.19), x > 0 ? 3 : 2);
      if (material() === 2) paint(max(disc(x + 0.45, v - 0.28, 0.06), 0.5 - n), 4);
      if (material() === 3) paint(max(disc(x - 0.4, v - 0.33, 0.062), 0.5 - n), 4);
      // Nose: a short bridge, a ball and two wings.
      melt(limb(x, v, n, 0, 0.36, 0.62, 0, 0.12, 0.76, 0.08, 0.12), 0.05, 7);
      melt(egg(x, v - 0.1, n - 0.8, 0.13, 0.12, 0.12), 0.02, 7);
      melt(egg(ax - 0.17, v - 0.04, n - 0.7, 0.1, 0.09, 0.1), 0.02, 7);
      // Wrinkled brow.
      if (v > 0.46 && dist() < 0.05) swell(0.012 * sin((v - 0.14 * cos(x * 5)) * 36) * smooth(0.95, 0.7, v) * smooth(0.8, 0.5, ax));
    }
  }
  return dist();
}, { step: 0.6 });

// --- Dalifu Caps: Sato -------------------------------------------------------------------------
// The head of a glum old man, all creases, with grey hair at the temples. The sculpt squeezes its eyes shut;
// the painted one looks up from under two huge brows.

const h27Sato = (shut) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.8, 0.14, 0, 0.42), 1);
  add(egg(x, v - 0.22, n - 0.02, 0.72, 0.84, 0.62), 0);
  melt(limb(x, v, n, 0, -0.36, 0.14, 0, -0.76, 0.26, 0.54, 0.32), 0.14, 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (ax > 0.5) {
    melt(egg(ax - 0.78, v + 0.1, n - 0.04, 0.18, 0.32, 0.2), 0.03, 0);
    carve(egg(ax - 0.82, v + 0.08, n - 0.23, 0.08, 0.18, 0.09), 0.03, 5);
  }
  // Hair: a thin lock on the crown, thick at the sides.
  const hair = max(min(0.96 - 0.4 * ax - v, max(0.56 - ax + 0.24 * smooth(0.1, 0.8, v), n - 0.42), n + 0.3), max(-0.12 - v, min(ax - 0.66, 0.24 - v, n + 0.16)));
  if (n > 0 && dist() < 0.4) {
    if (v > -0.25) {
      melt(tube(ax, v, n, [0.12, 0.44, 0.56, 0.06, 0.32, 0.46, 0.54, 0.08, 0.54, 0.28, 0.44, 0.06]), 0.06, 0);
      carve(egg(ax - 0.31, v - 0.2, n - 0.7, 0.22, 0.17, 0.2), 0.06, 0);
      if (shut) {
        melt(egg(ax - 0.31, v - 0.2, n - 0.5, 0.2, 0.12, 0.1), 0.02, 0);
        carve(tube(ax, v, n, [0.14, 0.14, 0.6, 0.03, 0.32, 0.23, 0.6, 0.03, 0.5, 0.14, 0.52, 0.03]), 0.02, 5);
        for (const [a, b, c, d] of [[0.5, 0.16, 0.6, 0.24], [0.5, 0.08, 0.61, 0.07], [0.44, 0.02, 0.56, -0.06], [0.16, 0.02, 0.36, -0.02]]) sink(max(line(ax, v, a, b, c, d, 0.02), -n), 0.04, 5, 0.04);
      } else {
        add(egg(ax - 0.31, v - 0.19, n - 0.46, 0.17, 0.13, 0.14), 3);
        paint(max(disc(x - (x > 0 ? 0.29 : -0.28), v - 0.19, 0.062), 0.4 - n), 4);
        melt(tube(ax, v, n, [0.13, 0.18, 0.58, 0.03, 0.31, 0.32, 0.58, 0.045, 0.5, 0.18, 0.48, 0.035]), 0.03, 0);
        melt(tube(ax, v, n, [0.14, 0.12, 0.57, 0.025, 0.32, 0.05, 0.57, 0.035, 0.5, 0.12, 0.47, 0.03]), 0.03, 0);
      }
      melt(limb(x, v, n, 0, 0.42, 0.52, 0, -0.06, 0.76, 0.075, 0.12), 0.06, 0);
      melt(egg(ax - 0.14, v + 0.08, n - 0.64, 0.09, 0.08, 0.1), 0.03, 0);
      add(tube(ax, v, n, [0.14, 0.52, 0.62, 0.05, 0.34, 0.54, 0.6, 0.085, 0.56, 0.34, 0.46, 0.05]) + (shut ? 0.03 : 0) + 0.02 * sin((v - ax) * 40), shut ? 0 : 6);
      if (v > 0.6) sink(max(abs(abs(v - 0.74 - 0.06 * cos(x * 5)) - 0.07) - 0.018, ax - 0.4), 0.03, shut ? 5 : 0, 0.04);
    }
    if (v < 0.05) {
      // Deep folds from the nose down past the corners of a drooping mouth.
      carve(tube(ax, v, n, [0.2, -0.05, 0.61, 0.04, 0.4, -0.28, 0.51, 0.055, 0.38, -0.6, 0.38, 0.05]), 0.04, 5);
      melt(egg(x, v + 0.3, n - 0.46, 0.28, 0.16, 0.2), 0.05, 0);
      carve(tube(ax, v, n, [0, -0.36, 0.67, 0.045, 0.16, -0.4, 0.62, 0.055, 0.3, -0.63, 0.46, 0.05]), 0.03, 5);
      melt(egg(x, v + 0.5, n - 0.5, 0.17, 0.07, 0.12), 0.03, 0);
      carve(tube(ax, v, n, [0, -0.59, 0.66, 0.025, 0.16, -0.66, 0.6, 0.02]), 0.04, 0);
      melt(egg(x, v + 0.78, n - 0.46, 0.22, 0.13, 0.16), 0.05, 0);
      if (dist() < 0.05 && ax > 0.44 && material() === 0 && v > -0.75) swell(0.012 * sin((ax + 0.5 * v) * 44) * smooth(0.44, 0.52, ax));
    }
  }
  if (hair < 0.06 && dist() < 0.1 && material() === 0) {
    swell(clamp(-hair / 0.05) * (0.04 + 0.018 * sin((v * 0.6 + ax) * 40 + 4 * noise(x * 4, v * 4, n * 4, 2))));
    paint(hair, 2);
  }
  return dist();
};

model('601a8f6e', 'Dalifu Caps', 'Sato', 'body base hair eye pupil line brow', { base: 'body', hair: 'body', eye: 'body', pupil: 'eye', line: 'body', brow: 'hair' }, h27Sato(true), {
  step: 0.6, defaults: { pupil: '#17151a' },
  shapes: { awake: { map: h27Sato(false), step: 0.6, of: (name, at) => at === 1 } },
});

// --- Dalifu Caps: Lulu ----------------------------------------------------------------------------
// The squid-faced old god as a bust on a cracked stone key: an angry brow, two fat feelers that curl up at the ends,
// and two great arms that loop over the head and down to the shoulders.

const h27LuluLoop = [0.2, 0.36, 1.68, 0.1, 0.4, 0.28, 1.82, 0.11, 0.68, 0.18, 1.75, 0.12, 0.92, 0.08, 1.48, 0.13, 1.0, 0.0, 1.14, 0.13, 0.9, -0.12, 0.82, 0.12, 0.64, -0.26, 0.66, 0.1];
const h27LuluFeeler = [0.46, 0.0, 1.46, 0.13, 0.52, -0.36, 1.16, 0.16, 0.44, -0.64, 0.84, 0.16, 0.26, -0.8, 0.62, 0.13, 0.08, -0.84, 0.66, 0.09, 0.07, -0.78, 0.84, 0.06];

model('c36a228', 'Dalifu Caps', 'Lulu', 'body base eye arm crust', { base: 'body', eye: 'body', arm: 'body', crust: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.8, 0.06, 0, 0.56);
  add(b, 1);
  if (b < 0.06) sink(min(line(y, z, 0.02, 0.6, 0.12, 0.34, 0.016), line(y, z, 0.12, 0.34, 0.04, 0.1, 0.016), line(x, z, 0.5, 0.6, 0.62, 0.3, 0.016), line(x, z, -0.6, 0.6, -0.5, 0.24, 0.016)), 0.04, 1);
  const far = egg(x, y, z - 1.05, 1.2, 1.1, 1.05);
  if (far > 0.1 && b > 0.1) return min(b, far);
  // Head and neck.
  add(egg(x, y - 0.02, z - 1.42, 0.56, 0.6, 0.47), 0);
  melt(limb(x, y, z, 0, 0.06, 1.0, 0, 0.1, 0.5, 0.4, 0.6), 0.12, 0);
  if (dist() < 0.05 && z > 0.9) swell(0.03 * (noise(x * 11, y * 11, z * 11, 3) - 0.5));
  // The big loops, broad and hollow on the inside.
  const loop = tube(ax, y, z, h27LuluLoop);
  add(egg(ax - 0.52, y - 0.24, z - 1.24, 0.46, 0.14, 0.5), 3);
  add(loop, 3);

  // A small curl beside each cheek.
  add(coil(ax - 0.72, z - 1.2, y + 0.1, 0.17, 1.3, 0.075, 0.3), 3);
  if (y < 0.1) {
    // Brow, eyes, then the feelers.
    melt(limb(x, y, z, 0, -0.42, 1.46, 0, -0.6, 1.22, 0.16, 0.14), 0.08, 0);
    melt(limb(ax, y, z, 0.07, -0.6, 1.46, 0.44, -0.46, 1.64, 0.055, 0.045), 0.04, 0);
    add(egg(ax - 0.28, y + 0.56, z - 1.4, 0.14, 0.1, 0.1), 2);
    melt(tube(ax, y, z, h27LuluFeeler), 0.04, 0);
    add(tube(x, y, z, [0, -0.52, 1.26, 0.13, 0.03, -0.62, 1.08, 0.11, -0.03, -0.62, 0.9, 0.08]), 3);
    add(tube(ax, y, z, [0.42, -0.38, 1.1, 0.12, 0.58, -0.48, 0.84, 0.11, 0.6, -0.56, 0.62, 0.09, 0.5, -0.62, 0.56, 0.06]), 3);
    // Short strands spill over the edge of the key.
    const i = every(x, 5, 0.21), k = round(x / 0.21);
    add(limb(i, y, z, 0, -0.66, 0.64, 0.03 * sin(k * 5), -0.9, 0.26 + 0.07 * sin(k * 9), 0.105, 0.06), 3);
  }
  if (dist() < 0.02 && material() !== 2) paint(0.74 - noise(x * 3.6, y * 3.6, z * 3.6, 12), 4);
  return max(dist(), -z);
}, { step: 0.6 });

// --- CozCaps: Miscellaneous ---------------------------------------------------------------------------
// A sky-blue key with white clay piped over it: two spoked wheels, and a long curl that runs over the edge and round the front.

const h27Wheel = (u, v, r, n) => {
  const d = hypot(u, v), s = (2 * PI) / n; let a = atan2(v, u); a -= s * round(a / s);
  return max(d - r, -max(line(d * cos(a), d * sin(a), r * 0.42, 0, r * 0.74, 0, r * 0.1), r * 0.3 - d));
};

model('705b426e', 'CozCaps', 'Miscellaneous', 'body clay', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.08, 0, 0.94), 0);
  if (dist() < 0.35) {
    if (z > 0.8) raise(min(h27Wheel(x + 0.32, y - 0.24, 0.42, 9), h27Wheel(x - 0.34, y - 0.34, 0.27, 7)), 0.07, 1, 0.05);
    add(tube(x, y, z, [0.18, -0.16, 0.95, 0.075, 0.42, -0.12, 0.96, 0.085, 0.6, -0.3, 0.96, 0.085, 0.6, -0.56, 0.94, 0.08, 0.46, -0.76, 0.84, 0.075, 0.24, -0.84, 0.62, 0.07, -0.02, -0.88, 0.5, 0.065, -0.3, -0.87, 0.55, 0.065, -0.56, -0.88, 0.5, 0.065, -0.72, -0.94, 0.28, 0.065, -0.9, -0.97, 0.14, 0.065]), 1);
    add(tube(x, y, z, [0.36, 0.76, 0.92, 0.06, 0.62, 0.74, 0.94, 0.07, 0.78, 0.58, 0.9, 0.07, 0.86, 0.34, 0.6, 0.06, 0.92, 0.24, 0.34, 0.06]), 1);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- BrewCaps: Misc --------------------------------------------------------------------------------------
// Old Man Caramel Candy: a caramel block, a paler sweet inside it, and an old man's face just showing through.

const h27Diver = [
  0.07, [-0.05, 0.34, 0.18, 0.31, 0.37, 0.41, 0.58, 0.38, 0.61, 0.51, 0.37, 0.5, 0.18, 0.4, -0.03, 0.42],
  0.07, [-0.13, 0.15, 0.18, 0.15, 0.43, 0.1, 0.47, 0.21, 0.22, 0.29, -0.11, 0.26],
  0.09, [-0.23, 0.08, 0, -0.09, 0.27, -0.18, 0.53, -0.28, 0.62, -0.12, 0.36, -0.01, 0.1, 0.07, -0.13, 0.21],
  0.09, [-0.18, -0.01, -0.12, -0.24, -0.01, -0.42, 0.13, -0.66, 0.29, -0.55, 0.15, -0.3, 0.05, -0.14, -0.05, 0.06],
  0.07, [-0.43, 0.04, -0.41, -0.22, -0.34, -0.46, -0.17, -0.38, -0.23, -0.15, -0.3, 0.08],
];

model('72c2681c', 'BrewCaps', 'Misc', 'body top line gold visor ring snow house roof ship', { top: 'body', line: 'top', visor: 'gold', ring: 'body', snow: 'body', house: 'snow', roof: 'house', ship: 'top' }, (x, y, z) => {
  begin();
  add(smax(cap(x, y, z, 0.82, 0.05, 0, 0.98), (abs(x) + abs(y)) * 0.707 - 1.36 + 0.3 * z, 0.05), 0);
  if (z > 0.8) {
    paint(smax(rect(x, y - 0.03, 0.74, 0.74, 0.14), (abs(x) + abs(y)) * 0.707 - 0.88, 0.14), 1);
    if (material() === 1) {
      const ax = abs(x), v = y;
      sink(min(max(abs(hypot(ax - 0.27, v - 0.1) - 0.15) - 0.022, 0.12 - v), line(ax, v, 0.12, 0.42, 0.42, 0.36, 0.022), line(x, v, -0.03, 0.18, -0.1, -0.1, 0.022), line(x, v, -0.1, -0.1, 0.07, -0.13, 0.022), max(abs(v + 0.3 + 0.7 * (ax - 0.12) ** 2) - 0.022, ax - 0.36), max(abs(hypot(x, v + 0.32) - 0.3) - 0.022, v + 0.44)), 0.02, 2, 0.03);
      paint(disc(x + 0.27, y - 0.13, 0.06, 0.045), 2);
    }
  }
  return dist();
}, {
  step: 0.75, defaults: { ring: '#241d12' },
  shapes: {
    // Adrift: a diver in a ribbed suit floats across a night-black key, one arm thrown up.
    adrift: {
      map: (x, y, z) => {
        begin();
        add(cap(x, y, z, 0.68, 0.06, 0.04, 1.04), 0);
        if (z > 0.85 && dist() < 0.25) {
          onKey(x, y, z, 0.68, 1.04);
          const u = across(), v = along();
          if (face() === 0) {
            for (let i = 0; i < 10; i += 2) raise(poly(u, v, h27Diver[i + 1]), h27Diver[i], 3, 0.05);
            if (material() === 3 && !(u > 0.0 && v > 0.29)) { const a = h27Rib(u, v); paint(abs(a - 0.115 * round(a / 0.115)) - 0.024, 5); }
            raise(disc(u + 0.32, v - 0.25, 0.25, 0.25), 0.1, 3, 0.06);
            if (disc(u + 0.32, v - 0.25, 0.24) < 0) paint(-1, 3);
            paint(disc(u + 0.29, v - 0.26, 0.17), 5);
            paint(disc(u + 0.29, v - 0.26, 0.115), 4);
          }
        }
        return dist();
      }, step: 0.7, of: (name, at) => at === 1,
    },
    // SnowGlobe: deep snow inside a clear key, and a little brown house in the hollow.
    globe: {
      map: (x, y, z) => {
        const ax = abs(x);
        begin();
        add(cap(x, y, z, 0.7, 0.04, 0, 0.98), 0);
        if (z > 0.1 && dist() < 0.05) paint(max(z - 0.72, rect(max(ax, abs(y - 0.03)) < ax + 1e-6 ? y - 0.03 : x, z - 0.4, 0.84 - 0.24 * z, 0.4, 0.05)), 6);
        carve(max(rect(x, y - 0.03, 0.58, 0.58, 0.08), 0.62 - z), 0.03, 0);
        if (hypot(x, y) < 0.9) {
          add(max(rect(x, y - 0.03, 0.6, 0.6, 0.06), z - 0.74 - 0.05 * sin(x * 5 + 1) * cos(y * 4)), 6);
          const p = y - 0.1;
          add(box(x, p, z - 0.88, 0.2, 0.17, 0.2, 0.02), 7);
          add(max((ax * 0.78 + (z - 1.2) * 0.62), abs(p) - 0.21, 0.98 - z), 8);
          if (material() === 7) paint(max(rect(x, z - 0.85, 0.055, 0.1), p + 0.1), 5);
        }
        return dist();
      }, step: 0.75, of: (name, at) => at === 2,
    },
    // High Seas: a green ghost ship under full sail, sunk in a clear blue key.
    ship: {
      map: (x, y, z) => {
        const ax = abs(x);
        begin();
        add(cap(x, y, z, 0.7, 0.04, 0, 0.98), 0);
        if (z > 0.6) {
          carve(max(rect(x, y - 0.03, 0.57, 0.57, 0.12), 0.72 - z), 0.03, 1);
          const v = y - 0.02, hull = smax(disc(x, v + 0.18, 0.5, 0.4), v + 0.12, 0.05);
          add(slab(hull, z, 0.7, 0.98, 0.08), 9);
          for (const [a, b, r, h] of [[-0.32, 0.06, 0.15, 0.12], [0.0, 0.16, 0.19, 0.24], [0.32, 0.08, 0.15, 0.14]]) add(slab(rect(x - a, v - b, r, h, 0.09), z, 0.7, 1.0, 0.09), 9);
          if (material() === 9) paint(min(max(abs(v + 0.12) - 0.022, ax - 0.5), max(abs(v + 0.32) - 0.02, ax - 0.36)), 2);
        }
        return dist();
      }, step: 0.75, of: (name, at) => at === 3,
    },
  },
});

/** Distance from the helmet, along whichever limb this is: the ribs of the diver's suit run across it. */
function h27Rib(u, v) { return hypot(u + 0.3, v - 0.24); }

// --- KBK-KWK: Miscellaneous Sculpts ----------------------------------------------------
// A bag of old caps. Most of them are the first 'Wrapped': a key bound in flat bandages with torn ends, and little
// rings of something nasty showing in the gaps.
const h28Strips = [
  [0, [-0.8, 0.8, 0.8, 0.8, 0.8, 0.26, -0.8, 0.42]],
  [0, [0.26, 0.29, 0.8, 0.2, 0.8, -0.1, 0.22, -0.02, 0.28, 0.06, 0.2, 0.13, 0.29, 0.2]],
  [0, [-0.8, 0.06, 0.8, -0.24, 0.8, -0.6, -0.8, -0.3]],
  [0, [-0.8, -0.38, -0.1, -0.52, 0.1, -0.8, -0.8, -0.8]],
  [1, [-0.24, 0.1, 0.8, 0.44, 0.8, 0.8, -0.38, 0.42, -0.3, 0.34, -0.37, 0.27, -0.27, 0.2]],
  [1, [-0.8, 0.42, -0.2, 0.55, 0, 0.7, -0.8, 0.78]],
  [1, [-0.8, 0.88, 0.02, 0.76, 0.3, 1.2, -0.8, 1.2]],
  [1, [0.1, 0.74, 0.8, 0.93, 0.8, 1.2, 0.4, 1.2]],
  [2, [-0.8, -0.2, -0.3, -0.2, -0.42, 1.2, -0.8, 1.2]], [2, [-0.22, -0.2, 0.32, -0.2, 0.42, 1.2, -0.34, 1.2]], [2, [0.44, -0.2, 0.8, -0.2, 0.8, 1.2, 0.54, 1.2]],
  [4, [-0.8, -0.2, -0.26, -0.2, -0.36, 0.8, -0.8, 0.5]], [4, [-0.1, -0.2, 0.18, -0.2, 0.3, 1.2, -0.28, 1.2]], [4, [0.26, -0.2, 0.8, -0.2, 0.8, 1.2, 0.38, 1.2]],
  [3, [-0.8, 0.08, 0.8, 0.16, 0.8, 0.5, -0.8, 0.44]], [3, [-0.8, 0.56, 0.8, 0.64, 0.8, 1.2, -0.8, 1.2]],
];
const h28Knots = [-0.36, 0.2, 0.07, -0.22, 0.24, 0.06, -0.1, 0.16, 0.075, 0.04, 0.2, 0.06, 0.12, 0.08, 0.07, 0.4, -0.52, 0.06, 0.5, -0.6, 0.05];

// The front of KBK's old black key: a badge with the grumpy skull that is their mark.
const h28Mark = (u, v) => {
  const a = abs(u), d = hypot(u, v);
  return min(abs(d - 0.27) - 0.03, line(a, v, 0.05, 0.04, 0.15, 0.1, 0.045), line(a, v, 0.05, -0.06, 0.15, -0.14, 0.035), disc(u, v + 0.02, 0.03, 0.06), line(u, v, -0.05, 0.17, 0.05, 0.17, 0.025));
};

model('e0ef9388', 'KBK-KWK', 'Miscellaneous Sculpts', 'body strip knot pit head eye ball', { strip: 'body', knot: 'body', pit: 'body', head: 'body', eye: 'head', ball: 'head' }, (x, y, z) => {
  const c = cap(x, y, z, 0.74, 0.03, 0, 1.0);
  begin();
  add(c, 0);
  if (c > 0.2) return dist();
  const f = onKey(x, y, z, 0.74, 1.0);
  const u = across(), v = along();
  if (f === 0) for (let i = 0; i < h28Knots.length; i += 3) add(hypot(hypot(x - h28Knots[i], y - h28Knots[i + 1]) - h28Knots[i + 2], z - 1.0) - 0.035, 2);
  let d = 9;
  for (const [g, p] of h28Strips) if (g === f) d = min(d, poly(u, v, p));
  add(smax(d, c - 0.045, 0.025), 1);
  return dist();
}, { step: 0.6, shapes: {
  // 666: a horned beast in cream clay on a red key, with two staring eyes, a ringed trunk, round cheeks and a ragged beard.
  beast: { of: (name, at) => at === 0, step: 0.6, map: (x, y, z) => {
    const ax = abs(x), Z = z - 0.6, v = y * C + Z * S + 0.12, n = Z * C - y * S;
    begin();
    add(cap(x, y, z, 0.74, 0.12, 0, 0.9), 0);
    if (v < -1.1 || z < 0.2) return dist();
    melt(egg(x, v - 0.12, n - 0.16, 0.76, 0.82, 0.46), 0.02, 4);
    melt(egg(x, v + 0.42, n - 0.2, 0.7, 0.44, 0.42), 0.1, 4);
    // Horns like big curled ears, with a leaf cut into each.
    const p = ax - 0.82 + 0.1 * (v - 0.2), q = v - 0.22;
    add(egg(p, q, n - 0.26, 0.33, 0.66, 0.34), 4);
    if (abs(p) < 0.4 && n > 0.2) {
      const leaf = max(hypot(p - 0.2, q + 0.04) - 0.36, hypot(p + 0.24, q + 0.04) - 0.36);
      sink(min(abs(leaf) - 0.022, max(leaf, abs(p - 0.02) - 0.016)), 0.04, 4, 0.03);
    }
    if (n > 0.1) {
      // Brow plate, the crest band over it.
      melt(box(x, v - 0.32, n - 0.42, 0.52, 0.3, 0.16, 0.1), 0.06, 4);
      add(box(x, v - 0.8, n - 0.4, 0.2, 0.28, 0.2, 0.08), 4);
      if (v > 0.6) sink(abs(ax - 0.12) - 0.018, 0.04, 5, 0.02);
      carve(egg(ax - 0.27, v - 0.32, n - 0.64, 0.16, 0.17, 0.16), 0.03, 5);
      add(ball(ax - 0.27, v - 0.31, n - 0.52, 0.1), 6);
      // Cheek balls, each in a dark crescent.
      melt(egg(ax - 0.42, v + 0.12, n - 0.3, 0.3, 0.3, 0.28), 0.06, 4);
      carve(egg(ax - 0.39, v + 0.02, n - 0.6, 0.2, 0.13, 0.14), 0.03, 5);
      add(ball(ax - 0.39, v + 0.08, n - 0.5, 0.15), 4);
      // Flaps of the mouth.
      for (let i = 0; i < 2; i++) add(limb(ax, v, n, 0.26, -0.44 - i * 0.17, 0.42, 0.56 - i * 0.08, -0.34 - i * 0.2, 0.36, 0.07, 0.06), 4);
      // The trunk, ringed towards its tip.
      melt(limb(x, v, n, 0, 0.28, 0.52, 0, -0.6, 0.58, 0.13, 0.26), 0.04, 4);
      if (ax < 0.2 && v < -0.26 && v > -0.62) sink(abs(every(v + 0.44, 3, 0.13)) - 0.02, 0.035, 5, 0.03);
    }
    if (v < -0.4) {
      // The beard, a ragged fringe.
      const e = 0.07 * abs(sin(x * 11));
      add(smax(egg(x, v + 0.6, n - 0.28, 0.68, 0.42, 0.36), -v - 1.0 + e, 0.04), 4);
      if (dist() < 0.05 && ax > 0.24 && v < -0.62) swell(-0.05 * abs(sin(x * 11 + v * 3)));
    }
    return dist();
  } },
  // Dethbone: crossed bones from corner to corner on a black key, the skull badge on its front.
  bones: { of: (name, at) => at === 1, step: 0.7, map: (x, y, z) => {
    begin();
    add(cap(x, y, z, 0.74, 0.05, 0.03, 0.98), 0);
    if (z > 0.8) {
      const p = (x + y) * 0.7071, q = (y - x) * 0.7071;
      const one = (a, b) => min(line(a, b, -0.62, 0, 0.62, 0, 0.068), hypot(abs(a) - 0.68, abs(b) - 0.085) - 0.1);
      const d = min(one(p, q), one(q, p));
      raise(d, 0.05, 2, 0.04);
      sink(min(hypot(abs(p) - 0.69, abs(q) - 0.085), hypot(abs(q) - 0.69, abs(p) - 0.085)) - 0.035, 0.04, 2);
    } else if (y < -0.4) {
      const u = x + 0.05, v = z - 0.46;
      raise(hypot(u, v) - 0.3, 0.02, 2);
      raise(h28Mark(u, v), 0.03, 2, 0.02);
    }
    return dist();
  } },
  // A smooth key with a round hollow in the middle of its top.
  bowl: { of: (name, at) => at === 2, map: (x, y, z) => {
    begin();
    add(cap(x, y, z, 0.72, 0.14, 0, 1.0), 0);
    carve(max(hypot(x, y - 0.04) - 0.38, 0.52 - z, egg(x, y - 0.04, z - 1.0, 0.42, 0.42, 0.48)), 0.03, 3);
    return dist();
  } },
  // A blank with the round mark pressed small into its top.
  stamp: { of: (name, at) => at === 3, map: (x, y, z) => {
    begin();
    add(cap(x, y, z, 0.7, 0.06, 0.05), 0);
    if (z > 0.85) sink(min(abs(disc(x, y, 0.24, 0.2)) - 0.022, hypot(abs(x) - 0.08, y - 0.04) - 0.03, line(x, y, -0.06, -0.08, 0.06, -0.08, 0.02)), 0.03, 3, 0.02);
    return dist();
  } },
} });

// --- KeyKollectiv: Miscellaneous ----------------------------------------------------
// Squll Squadron: the skull of a pilot in a leather cap, goggles pushed up like a bowling ball, a radio cup on each
// ear and the jaw dropped so wide that it hoops around the whole key.
model('237d7096', 'KeyKollectiv', 'Miscellaneous', 'body skull cap hole mark', { skull: 'body', cap: 'skull', hole: 'skull', mark: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.76, 0.08, 0, 0.72), 0);
  if (z < 0.2) return dist();
  // The leather cap, and the goggles standing out from it like a visor.
  add(egg(x, y - 0.26, z - 1.02, 0.76, 0.62, 0.7), 2);
  const bend = n - 0.58 + 0.3 * x * x;
  add(box(x, v - 0.42, bend, 0.88, 0.27, 0.26, 0.12), 2);
  if (n > 0.5) carve(max(min(hypot(x + 0.16, v - 0.52), hypot(x - 0.3, v - 0.54), hypot(x - 0.1, v - 0.32)) - 0.07, 0.12 - bend), 0.02, 3);
  // Radio cups.
  const r = hypot(y - 0.1, z - 0.94);
  add(smax(r - 0.29, abs(ax - 0.92) - 0.15, 0.06), 2);
  carve(max(r - 0.17, 0.99 - ax), 0.03, 3);
  // The skull: sockets under the goggles, cheekbones, upper jaw.
  melt(egg(x, v - 0.02, n - 0.26, 0.62, 0.36, 0.4), 0.03, 1);
  melt(box(x, v + 0.32, n - 0.36, 0.24, 0.22, 0.24, 0.09), 0.1, 1);
  if (n > 0.2) {
    carve(egg(ax - 0.3, v - 0.04, n - 0.66, 0.2, 0.12, 0.22), 0.04, 3);
    carve(egg(ax - 0.07, v + 0.18, n - 0.64, 0.042, 0.1, 0.14), 0.02, 3);
    if (v < -0.34) sink(max(abs(abs(every(x, 4, 0.12)) - 0.06) - 0.014, v + 0.36), 0.05, 3, 0.02);
  }
  // The dropped jaw, teeth standing on its front.
  add(tube(ax, v, n, [0.8, 0.22, 0.16, 0.12, 0.88, -0.14, 0.26, 0.13, 0.72, -0.56, 0.36, 0.14, 0.38, -0.78, 0.42, 0.15, 0, -0.84, 0.44, 0.15]), 1);
  if (v < -0.4) add(box(every(x, 4, 0.13), v + 0.66, n - 0.5, 0.052, 0.09, 0.07, 0.03), 1);
  return dist();
}, { step: 0.6, shapes: {
  // Chairman Meow: a lucky cat with a round smiling head, sitting on a key with a coin on its chest.
  meow: { of: (name, at) => at === 4, step: 0.7, map: (x, y, z) => {
    const ax = abs(x), Z = z - 1.06, v = (y - 0.05) * 0.66 + Z * 0.751, n = Z * 0.66 - (y - 0.05) * 0.751;
    begin();
    add(cap(x / 0.88, y / 0.88, z, 0.74, 0.12, 0, 0.7) * 0.88, 0);
    melt(egg(x, y - 0.05, z - 0.6, 0.52, 0.5, 0.28), 0.12, 0);
    if (z < 0.7 && y < -0.4) {
      const d = hypot(x, z - 0.36);
      raise(d - 0.24, 0.03, 0);
      raise(min(abs(d - 0.21) - 0.025, d - 0.1 - 0.045 * cos(5 * atan2(x, z - 0.36))), 0.035, 4);
      sink(d - 0.035, 0.03, 4);
    }
    add(egg(x, v, n, 0.93, 0.66, 0.7), 1);
    // Ears.
    const u = ax - 0.6 - 0.2 * (v - 0.4), e = smax((abs(u) - 0.29 * (1 - (v - 0.34) / 0.54)) * 0.86, -(v - 0.24), 0.06);
    melt(smax(e, abs(n - 0.02) - 0.11, 0.1), 0.08, 1);
    carve(smax(e + 0.1, 0.05 - n, 0.03), 0.03, 1);
    if (n > 0.3) {
      // Eyes shut in a smile, button nose, small mouth, whiskers.
      sink(abs(hypot(ax - 0.44, (v + 0.14) * 1.15) - 0.15) - 0.035 + max(0, -v - 0.12) * 2, 0.06, 3, 0.03);
      add(egg(x, v + 0.17, n - 0.66, 0.12, 0.085, 0.09), 1);
      sink(max(abs(hypot(x, v + 0.18) - 0.17) - 0.02, v + 0.27), 0.05, 3, 0.02);
      sink(min(line(ax, v, 0.62, -0.2, 0.84, -0.13, 0.014), line(ax, v, 0.6, -0.27, 0.8, -0.24, 0.014)), 0.03, 3, 0.02);
    }
    return dist();
  } },
  // Ghetto Blaster: a boombox pressed into the top, two speakers, the tape deck, a row of buttons and two knobs.
  blaster: { of: (name, at) => at === 5, step: 0.7, map: (x, y, z) => {
    begin();
    add(cap(x, y, z, 0.8, 0.09, 0, 0.92), 0);
    if (z > 0.75) {
      const v = y - 0.04, r = hypot(abs(x) - 0.44, v + 0.12);
      sink(min(abs(r - 0.27) - 0.022, abs(rect(x, v + 0.12, 0.12, 0.2, 0.02)) - 0.02, abs(rect(x, v + 0.12, 0.72, 0.36, 0.04)) - 0.018), 0.035, 4, 0.02);
      raise(min(r - 0.06, abs(r - 0.18) - 0.02), 0.025, 0, 0.02);
      sink(min(rect(every(x + 0.12, 9, 0.115), v - 0.42, 0.034, 0.06, 0.01), hypot(every(x - 0.58, 2, 0.17), v - 0.42) - 0.055), 0.04, 4, 0.02);
    }
    return dist();
  } },
  // Blanks: the maker's plain key with its little diamond on the front.
  blank: { of: (name, at) => at === 6 || at === 7, map: (x, y, z) => {
    begin();
    add(cap(x, y, z, 0.66, 0.08, 0.09), 0);
    if (y < -0.4 && z < 0.7) sink(abs(abs(x) + abs(z - 0.36) * 0.9 - 0.11) - 0.022, 0.03, 4, 0.02);
    return dist();
  } },
} });

// --- KrakenKap: SharkBoy & Gummies ----------------------------------------------------
// The clay originals of two finished caps side by side; Gummies, the puffed cheeks under a headband, is the one shown.
model('c3ef14e3', 'KrakenKap', 'SharkBoy & Gummies', 'body strap goggle gear skin cheek brow hair eye shine cross', { strap: 'body', goggle: 'body', gear: 'body', skin: 'body', cheek: 'body', brow: 'body', hair: 'body', eye: 'body', shine: 'body', cross: 'body' }, lend('k2ecbab66'), { step: 0.6 });

// --- KrakenKap: Fuzzy The Dog, Frizzy The Cat ----------------------------------------------------
// Two grumpy pets, each sprawled over its own armchair with its paws hanging off the seat: a rolled back, two rolled
// arms, a broad moustache. The cat tips its head and has pointed ears; the dog's are small and folded.
const h28Couch = (cat) => (x, y, z) => {
  const ax = abs(x);
  begin();
  // Seat, back with its bright roll, arms.
  add(cap(x, y, z, 0.92, 0.12, 0, 0.62), 0);
  add(smax(box(x, y - 0.7, z - 0.8, 0.94, 0.2, 0.66, 0.16), -z, 0.04), 0);
  add(smax(limb(ax, y, z, 0.3, 0.72, 1.44, 0.8, 0.72, 1.38, 0.16, 0.18), -9, 0.05), 1);
  add(limb(ax, y, z, 0.87, -0.66, 0.62, 0.87, 0.6, 0.7, 0.2, 0.2), 0);
  add(smax(hypot(ax - 0.87, z - 0.62) - 0.24, abs(y + 0.86) - 0.1, 0.05), x < 0 ? 8 : 9);
  if (!cat && x < 0 && y < -0.6) paint(max(hypot(ax - 0.87, z - 0.62) - 0.3, abs(abs(z - 0.62 + (ax - 0.87) * 0.5) - 0.16) - 0.06), 1);
  if (y < -0.5) {
    // The front of the seat: a white blanket for the dog, a string of berries for the cat.
    if (cat) for (let i = 0; i < 4; i++) {
      const d = hypot(x - (i - 1.5) * 0.26, z - (i & 1 ? 0.26 : 0.42), (y + 0.94) * 1.3) - 0.13;
      add(d, 10); paint(hypot(x - (i - 1.5) * 0.26, z - (i & 1 ? 0.26 : 0.42)) - 0.05 + (d > 0.02 ? 1 : 0), 7);
    } else add(smax(box(x, y + 0.88, z - 0.32 - 0.12 * x * x, 0.6, 0.12, 0.12, 0.08), -9, 0.05), 10);
  }
  // The pet lies on the seat, its big head leaning out to the front.
  const t = cat ? 0.22 : 0, c = cos(t), s = sin(t), Z = z - 1.02, Y = y + 0.12;
  const X = x * c + (Y * C + Z * S) * s, v = (Y * C + Z * S) * c - x * s, n = Z * C - Y * S, a = abs(X);
  melt(egg(x, y - 0.24, z - 0.9, 0.66, 0.6, 0.46), 0.03, 2);
  melt(egg(X, v - 0.02, n - 0.04, 0.8, 0.62, 0.5), 0.05, 2);
  if (cat) {
    const u = a - 0.46 - 0.15 * (v - 0.5), e = smax((abs(u) - 0.25 * (1 - (v - 0.36) / 0.5)) * 0.88, 0.2 - v, 0.05);
    melt(smax(e, abs(n - 0.02) - 0.1, 0.08), 0.05, 2);
    paint(max(e + 0.09, 0.03 - n, 0.36 - v), 3);
  } else {
    melt(egg(a - 0.52, v - 0.42, n - 0.1, 0.17, 0.15, 0.14), 0.04, 2);
    paint(egg(a - 0.55, v - 0.41, n - 0.18, 0.12, 0.1, 0.1), 3);
  }
  // Paws over the edge, toes parted.
  const p = limb(ax, y, z, 0.52, -0.5, 0.78, 0.55, -0.88, 0.56, 0.17, 0.16);
  add(p, 11);
  if (p < 0.03 && y < -0.86 && abs(abs(ax - 0.55) - 0.06) < 0.025) swell(-0.03);
  if (n > 0) {
    // A furrowed brow dropping to the nose.
    melt(limb(a, v, n, 0.1, 0.14, 0.48, 0.5, 0.3, 0.36, 0.08, 0.07), 0.05, 12);
    carve(egg(a - 0.32, v - 0.08, n - 0.5, 0.15, 0.09, 0.1), 0.03, 7);
    add(egg(a - 0.32, v - 0.08, n - 0.4, 0.13, 0.09, 0.08), 4);
    // Mouth, moustache, nose.
    melt(egg(X, v + 0.34, n - 0.3, 0.4, 0.16, 0.2), 0.05, 2);
    carve(egg(X, v + 0.36, n - 0.52, 0.16, 0.07, 0.1), 0.02, 7);
    add(tube(a, v, n, [0, -0.12, 0.54, 0.12, 0.3, -0.2, 0.49, 0.15, 0.68, -0.1, 0.3, 0.08]), 6);
    if (material() === 6 && dist() < 0.03) swell(0.012 * sin(a * 34 + v * 12));
    add(egg(X, v - 0.03, n - 0.64, 0.13, 0.1, 0.09), 5);
  }
  return dist();
};
const h28CouchParts = 'body trim fur ear eye nose muzzle mouth arm armr front paw brow';
const h28CouchFall = { arm: 'trim', armr: 'arm', ear: 'fur', paw: 'fur', brow: 'fur', front: 'trim' };
model('f0ee8683', 'KrakenKap', 'Fuzzy The Dog', h28CouchParts, h28CouchFall, h28Couch(false), { step: 0.65, defaults: { mouth: '#2a1c18' } });
model('7a05ff33', 'KrakenKap', 'Frizzy The Cat', h28CouchParts, h28CouchFall, h28Couch(true), { step: 0.65, defaults: { mouth: '#2a1c18' } });

// --- KUG: Prototypes / Masters / Misc ----------------------------------------------------
// Clay prototypes and masters. The Leper King, met twice: one bulging eye in a face that is all folds, stumps of
// teeth, a crown with round knobs.
const h28Hex = (u, v, r) => { const a = abs(u), b = abs(v); return max(b * 0.866 + a * 0.5, a) - r; };
const h28Cells = [0.27, 0.56, 0.56, 0.54, 0.13, 0.31, 0.42, 0.29, 0.7, 0.3];

// Greaseboy as a sack: a key pulled out at the corners, with two eyes at height ey, open holes or shallow rings.
const h28Sack = (ey, r, holes) => (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x * (1.06 - 0.05 * y * y), y * (1.06 - 0.05 * x * x), z, 0.84, 0.05, 0.05, 0.92), 0);
  melt(limb(ax, abs(y), z, 0.66, 0.66, 0.8, 0.82, 0.82, 0.96, 0.12, 0.03), 0.1, 0);
  melt(limb(ax, abs(y), z, 0.86, 0.86, 0.3, 0.96, 0.96, 0.04, 0.08, 0.04), 0.1, 0);
  if (z > 0.6) {
    const e = hypot(ax - 0.3, y - ey);
    if (holes) {
      carve(max(e - r, 0.62 - z), 0.04, 8);
      if (y > 0.55 && dist() < 0.05) swell(0.02 * sin(x * 30));
    } else sink(abs(e - r) - 0.03, 0.03, 0, 0.03);
  } else if (!holes && y < -0.5) sink(box(x, z - 0.36, 0, 0.6, 0.18, 1, 0.05), 0.05, 0, 0.04);
  return dist();
};

model('175c6fff', 'KUG', 'Prototypes / Masters / Misc', 'body crown eye tooth mouth top slice L hole skirt eyeR rim pupil', { crown: 'body', eye: 'body', tooth: 'body', mouth: 'body', top: 'body', slice: 'body', L: 'body', hole: 'body', skirt: 'body', eyeR: 'eye', rim: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.24, 0.44, 0.2), 0);
  melt(egg(x, v - 0.1, n - 0.2, 0.84, 0.7, 0.4), 0.1, 0);
  const V = v - 0.16, r = hypot(x * 0.8, V);
  if (dist() < 0.14) {
    // Folds: round the eye above, sagging in long rolls below and down the sides.
    const w = noise(x * 1.6, v * 2, n * 1.6, 5);
    if (n < 0.1 || v < -0.72) swell(0.045 * sin(z * 19 + 6 * w));
    else if (V > -0.2) swell(0.035 * sin(r * 21 + 4 * w) * smooth(0.36, 0.5, r));
  }
  if (n > 0) {
    // The eye bulges between heavy lids, a bag under it.
    carve(egg(x, V, n - 0.66, 0.36, 0.27, 0.2), 0.06, 0);
    add(ball(x, V - 0.01, n - 0.43, 0.28), 2);
    sink(abs(hypot(x, V - 0.02) - 0.11) - 0.018, 0.03, 4, 0.02);
    add(tube(ax, V, n, [0, 0.21, 0.63, 0.075, 0.2, 0.13, 0.58, 0.07, 0.38, -0.05, 0.46, 0.05]), 0);
    add(tube(ax, V, n, [0, -0.22, 0.58, 0.06, 0.2, -0.16, 0.55, 0.06, 0.38, -0.05, 0.46, 0.05]), 0);
    add(tube(ax, V, n, [0, 0.4, 0.58, 0.07, 0.3, 0.3, 0.5, 0.08, 0.62, 0.02, 0.38, 0.06]), 0);
    // The mouth with its stumps, two heavy rolls of lip and chin, cheeks that hang in knobs.
    melt(egg(x, v + 0.42, n - 0.24, 0.84, 0.36, 0.34), 0.06, 0);
    carve(smax(disc(x, v + 0.36, 0.56, 0.09), 0.3 - n, 0.04), 0.04, 4);
    for (let i = -2; i < 3; i++) add(limb(x, v, n, i * 0.21 + 0.03, -0.28, 0.54, i * 0.21 + 0.03, -0.38 - 0.03 * (i & 1), 0.56, 0.07, 0.05), 3);
    add(tube(ax, v, n, [0, -0.53, 0.54, 0.09, 0.4, -0.5, 0.48, 0.1, 0.74, -0.34, 0.3, 0.12]), 0);
    add(tube(ax, v, n, [0, -0.75, 0.4, 0.1, 0.36, -0.76, 0.36, 0.1, 0.76, -0.64, 0.22, 0.12]), 0);
    add(ball(ax - 0.8, v + 0.14, n - 0.26, 0.15), 0);
  }
  // The crown sits at the back of the head, a round knob on every point.
  if (z > 0.9) {
    const q = hypot(x / 0.86, (y - 0.34) / 0.52), s = PI * 2 / 7, a = atan2((y - 0.34) / 0.52, x / 0.86) + PI / 2, b = round(a / s) * s - PI / 2;
    add(smax((abs(q - 0.9) - 0.16) * 0.55, z - 1.46 - 0.12 * cos((a) * 7), 0.08), 1);
    add(ball(x - 0.8 * cos(b), y - 0.34 - 0.48 * sin(b), z - 1.52, 0.14), 1);
  }
  return dist();
}, { step: 0.55, name: 'Prototypes', shapes: {
  // Flyguy: a fly's face, each eye a cluster of six-sided cells, over a wide mouth full of broken teeth.
  fly: { of: (name, at) => at === 0, step: 0.65, map: (x, y, z) => {
    const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    add(wedge(x, y, z, 0.88, 0.36, 1.2, 0.4, 0.26), 0);
    if (n > -0.2) {
      melt(egg(ax - 0.42, v - 0.4, n - 0.26, 0.44, 0.42, 0.34), 0.06, 0);
      melt(egg(x, v + 0.42, n - 0.18, 0.78, 0.46, 0.4), 0.08, 0);
      for (let i = 0; i < 10; i += 2) {
        const h = h28Hex(ax - h28Cells[i], v - h28Cells[i + 1], 0.105);
        sink(h, 0.07, 8, 0.03);
        raise(abs(h - 0.025) - 0.02, 0.025, 0, 0.03);
      }
      sink(ax - 0.022 + max(0, 0.14 - v), 0.08, 8, 0.03);
      const m = disc(x, v + 0.4, 0.62, 0.26);
      carve(smax(m, 0.26 - n, 0.05), 0.04, 4);
      if (n > 0.2) {
        add(hypot(m, n - 0.54 + 0.36 * x * x) - 0.05, 0);
        for (let i = -2; i < 3; i++) {
          const g = 0.03 * sin(i * 5.3);
          add(box(x - i * 0.21, v + 0.26 + g, n - 0.42, 0.08, 0.1, 0.1, 0.03), 3);
          add(box(x - i * 0.2 - 0.08, v + 0.54 - g, n - 0.42, 0.08, 0.1, 0.1, 0.03), 3);
        }
      }
    }
    return dist();
  } },
  // Slice: a wedge of pizza in clay on a black key, its L still showing beside it.
  slice: { of: (name, at) => at === 1, map: (x, y, z) => {
    begin();
    add(cap(x, y, z, 0.74, 0.07, 0.06), 0);
    if (z > 0.8) {
      paint(min(line(x, y, 0.42, 0.44, 0.42, 0.14, 0.04), line(x, y, 0.42, 0.14, 0.58, 0.14, 0.04)), 7);
      const t = poly(x, y, [-0.04, 0.72, -0.6, -0.54, 0.54, -0.5]);
      add(smax(t, z - 1.1 - 0.02 * noise(x * 7, y * 7, 0, 2), 0.05), 6);
      add(tube(x, y, z, [-0.62, -0.56, 1.06, 0.1, 0, -0.6, 1.1, 0.11, 0.6, -0.5, 1.06, 0.1]), 6);
      if (t < 0.02) {
        for (const [a, b] of [[-0.04, 0.2], [0.14, -0.14], [-0.2, -0.2]]) raise(hypot(x - a, y - b) - 0.13, 0.035, 6, 0.04);
        sink(min(line(x, y, -0.3, 0.02, 0.2, 0.06, 0.015), line(x, y, -0.4, -0.34, 0.4, -0.32, 0.015)), 0.03, 6, 0.03);
      }
    }
    return dist();
  } },
  // Greaseboy, the first try: a clay sack with two holes to look through.
  sack: { of: (name, at) => at === 2, step: 0.7, map: h28Sack(-0.32, 0.13, true) },
  // Dimebag: the same sack cast clear with flecks of gold, its eyes only faint rings.
  dimebag: { of: (name, at) => at === 6, step: 0.7, map: h28Sack(0.2, 0.2, false) },
  grease: borrow('k1f6cae4a', (name, at) => at === 4),
  // Dabnail: the king's eye and the cracked skin around it in silver, set in a clear key with three crown knobs.
  dabnail: { of: (name, at) => at === 7, step: 0.65, map: (x, y, z) => {
    const ax = abs(x);
    begin();
    add(cap(x, y, z, 0.86, 0.05, 0, 0.94), 0);
    paint(0.76 - z + 0.24 * noise(x * 2, y * 2, 0, 3), 5);
    if (z > 0.7) {
      const Y = y - 0.02, r = hypot(x, Y * 1.06);
      // Bark-like rolls along the four edges.
      const w = 1.6 * noise(x * 4, y * 4, 0, 7), f = min(abs(abs(Y) - 0.6 + 0.12 * cos(x * 3)), abs(ax - 0.64 + 0.1 * cos(Y * 3))) - 0.13;
      add(smax(max(f, rect(x, Y, 0.84, 0.8)), z - 1.0 - 0.05 * sin((abs(Y) - abs(x) > 0 ? Y : x) * 48 + 5 * w) - 0.05 * w, 0.04), 1);
      add(smax(r - 0.36, abs(z - 0.95) - 0.05, 0.04), 1);
      sink(abs(r - 0.3) - 0.025, 0.05, 4, 0.03);
      add(egg(x, Y, z - 0.96, 0.25, 0.23, 0.17), 1);
      sink(min(abs(Y + 0.1 - 0.9 * x * x) - 0.02, abs(Y - 0.12 + 0.9 * x * x) - 0.02) + max(0, ax - 0.22), 0.04, 4, 0.03);
      // The crown: a rail with knobs along the back edge.
      add(limb(ax, y, z, 0, 0.86, 1.0, 0.76, 0.86, 1.0, 0.07, 0.07), 0);
      add(ball(every(x, 3, 0.76), y - 0.88, z - 1.06, 0.12), 0);
    }
    return dist();
  } },
} });

// --- Level caps: FAFO ----------------------------------------------------
// Two boards full of one-off test casts. From the first, the one that stares at you: a green eye as big as the key,
// white around it and bloodshot at the edges. From the second, the grape Crème with yellow eyes.
model('41978275', 'Level caps', 'FAFO', 'body blood iris ray pupil shine skull eye teeth nose stem', { blood: 'body', ray: 'iris', skull: 'body', teeth: 'skull', stem: 'skull', eye: 'skull', iris: 'body', shine: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.2, 1.2, 0.42, 0.2), 0);
  const e = square(x, y);
  if (dist() < 0.05 && noise(x * 5, y * 5, z * 4, 4) * 0.5 + e > 1.2) paint(-1, 1);
  if (n > 0) {
    const r = hypot(x, v * 0.94);
    melt(egg(x, v, n - 0.22, 0.72, 0.76, 0.4), 0.03, 2);
    if (material() === 2) {
      const a = atan2(v, x);
      if (dist() < 0.05) swell(0.025 * sin(a * 17 + 2 * noise(x * 4, v * 4, 0, 3)) * smooth(0.3, 0.45, r));
      if (sin(a * 17 + 1.4 + 3 * noise(x * 5, v * 5, 1, 9)) > 0.25 && r > 0.4) paint(-1, 3);
    }
    paint(r - 0.36, 4);
    for (const [a, b, q] of [[-0.02, 0.24, 0.085], [0.16, 0.08, 0.08], [0.24, -0.14, 0.07]]) add(ball(x - a, v - b, n - 0.6, q), 5);
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#141216', nose: '#1c1618' }, shapes: { grape: borrow('k3dca6f23', (name, at) => at === 1) } });

// --- Maison of the West: In Bloom ----------------------------------------------------
// A cushion of a key covered all over in overlapping petals, a big five-petalled flower open on the top and a dark one on
// the front.
const h28Bloom = (c, u, v, r, phase, m, heart) => {
  const a = atan2(v, u) + phase, s = PI * 2 / 5, b = a - round(a / s) * s, d = hypot(u, v), p = d * cos(b), q = d * sin(b);
  if (d > r * 1.2) return;
  add(smax(disc(p - r * 0.6, q, r * 0.43, r * 0.33), c - 0.1 + 0.05 * smooth(0.6, 0.1, p / r) + 0.6 * q * q, 0.05), m);
  add(smax(d - r * 0.24, c - 0.13, 0.05), heart);
};
model('d64fcd6f', 'Maison of the West', 'In Bloom', 'body mid dark petal heart shade', { mid: 'body', dark: 'mid', petal: 'body', heart: 'dark', shade: 'dark' }, (x, y, z) => {
  const c = cap(x, y, z, 0.86, 0.3, 0, 1.1);
  begin();
  add(c, 0);
  if (c > 0.2) return dist() - 0.1;
  const f = onKey(x, y, z, 0.86, 1.1, 0.98), u = across(), v = along();
  // Petals everywhere: the two nearest of a scatter of middles, with a groove between them.
  let d1 = 9, d2 = 9, id = 0;
  const i0 = floor(u / 0.36), j0 = floor(v / 0.34);
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) {
    const a = i0 + i, b = j0 + j, h = sin((a * 12.99 + b * 78.2 + f * 37.7)) * 43758.5, h1 = h - floor(h), g = h1 * 57.3, h2 = g - floor(g);
    const d = hypot(u - (a + 0.25 + 0.5 * h1) * 0.36, v - (b + 0.25 + 0.5 * h2) * 0.34);
    if (d < d1) { d2 = d1; d1 = d; id = h1; } else if (d < d2) d2 = d;
  }
  swell(0.07 * smooth(0, 0.1, d2 - d1) - 0.05);
  paint(-1, id < 0.45 ? 0 : id < 0.75 ? 1 : 2);
  if (f === 0) h28Bloom(c, u, v - 0.02, 0.5, 0.32, 3, 4);
  else if (f === 1) h28Bloom(c, u + 0.14, v - 0.5, 0.4, 0.3, 5, 4);
  else h28Bloom(c, u - 0.1, v - 0.5, 0.4, 0.6, f === 3 ? 3 : 5, 4);
  return dist();
}, { step: 0.6 });

// --- Maison of the West: La Boton (R2) ----------------------------------------------------
// A frosted clear key with a rosebud painted on its top: red petals wrapped tight, teal sepals and a stub of stem.
model('600d585c', 'Maison of the West', 'La Boton (R2)', 'body rose fold leaf', { fold: 'rose' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.07, 0.04, 0.96), 0);
  if (z > 0.75) {
    const u = x, v = y - 0.02;
    const leaf = min(poly(u, v, [-0.04, -0.2, 0.08, -0.2, 0.2, -0.58, 0.06, -0.62]), poly(u, v, [0, -0.2, -0.4, -0.4, -0.12, -0.14]), poly(u, v, [0, -0.2, -0.24, -0.56, -0.02, -0.3]), poly(u, v, [0.04, -0.24, 0.46, -0.34, 0.2, -0.12]), poly(u, v, [0.04, -0.2, 0.4, -0.5, 0.16, -0.24]));
    raise(leaf, 0.03, 3, 0.02);
    const bud = smin(poly(u, v, [-0.3, 0.42, -0.12, 0.62, 0.06, 0.6, 0.18, 0.56, 0.34, 0.6, 0.3, 0.3, 0.36, 0.06, 0.24, -0.2, 0, -0.26, -0.2, -0.16, -0.34, 0.12]), disc(u + 0.02, v - 0.14, 0.32, 0.36), 0.03);
    raise(bud, 0.05, 1, 0.03);
    if (bud < 0) sink(min(line(u, v, 0.18, 0.56, 0.02, 0.26, 0.018), line(u, v, 0.02, 0.26, 0.06, -0.2, 0.018), line(u, v, -0.22, 0.46, -0.12, 0.2, 0.016), line(u, v, -0.12, 0.2, 0.02, 0.26, 0.016), abs(disc(u + 0.06, v - 0.5, 0.12, 0.07)) - 0.014), 0.03, 2, 0.02);
  }
  return dist();
}, { step: 0.8 });

// --- IISUDAS STUDIO: 6 EAR MONKEY ----------------------------------------------------
// The six-eared macaque: a snarling pink mask in a head of long hair, a gold band with a cloud knot across the brow and
// three ears down each side. The first wears three small skulls, the wise one white brows, a beard and colored ears.
const h28Monkey = (wise) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.24, 1.22, 0.38, 0.2), 1);
  melt(egg(x, v - 0.46, n - 0.1, 0.86, 0.56, 0.42), 0.12, 1);
  if (dist() < 0.12) {
    // Hair combed back from the face and down the sides, a hem below it.
    const w = noise(x * 2, y * 2, z * 2, 6);
    swell(0.035 * sin((n > 0.1 && v > 0 ? atan2(v + 0.6, x) * 24 : z < 0.95 && ax > abs(y) ? y * 26 : x * 26) + 5 * w) * smooth(0.1, 0.3, z) * (wise || y > -0.7 || z > 0.6 ? 1 : 0.15) - 0.02);
    paint(wise ? z - 0.13 : max(y + 0.72, z - 0.52), 0);
  }
  // Three ears down each side.
  for (let i = 0; i < 3; i++) {
    const q = v - 0.58 + i * 0.44, d = egg(ax - 0.9 + 0.06 * (i === 0), q, n - 0.02, 0.17, 0.2, 0.2);
    if (d < 0.2) {
      add(d, (x < 0 ? 9 : 12) + i);
      carve(egg(ax - 0.93, q, n - 0.24, 0.09, 0.12, 0.14), 0.03, 2);
    }
  }
  if (n > 0) {
    // The mask: two round eye lobes, a narrow strip up the brow, a broad snout.
    let f = smin(egg(ax - 0.4, v + 0.06, n - 0.32, 0.31, 0.3, 0.24), egg(x, v - 0.14, n - 0.34, 0.2, 0.4, 0.24), 0.08);
    f = smin(f, egg(x, v + 0.36, n - 0.32, 0.6, 0.2, 0.26), 0.1);
    melt(f, 0.03, 2);
    // Staring eyes in rolled lids; nostrils and a furrow between them.
    add(hypot(disc(ax - 0.42, v + 0.05, 0.18, 0.2), n - 0.52) - 0.045, 2);
    add(egg(ax - 0.42, v + 0.05, n - 0.46, 0.17, 0.18, 0.14), 3);
    paint(max(disc(ax - 0.4, v + 0.05, wise ? 0.05 : 0.07, wise ? 0.12 : 0.07), 0.5 - n), 4);
    sink(min(line(ax, v, 0.05, 0.3, 0.09, 0.02, 0.025), line(x, v, 0, 0.36, 0, 0.12, 0.025)), 0.05, 15, 0.03);
    melt(egg(ax - 0.12, v + 0.27, n - 0.56, 0.13, 0.09, 0.09), 0.04, 2);
    carve(egg(ax - 0.12, v + 0.3, n - 0.66, 0.05, 0.035, 0.06), 0.02, 15);
    // The mouth runs right across, teeth in clumps, a fang at each end.
    const m = v + 0.56 - 0.1 * x * x;
    carve(smax(rect(x, m, 0.78, 0.1, 0.08), 0.16 - n, 0.04), 0.04, 8);
    if (abs(m) < 0.3) {
      const t = every(x, 8, 0.17), i = round(x / 0.17 + 3.5);
      add(limb(t, m, n, 0, 0.1, 0.4 - 0.2 * x * x, 0, wise ? -0.06 : -0.02 - 0.05 * (i & 1), 0.44 - 0.2 * x * x, 0.075, wise ? 0.03 : 0.06), 7);
      add(limb(ax, m, n, 0.76, -0.04, 0.24, 0.84, 0.24, 0.3, 0.09, 0.03), 7);
    }
    // The gold band over the brow, tied in a cloud of two curls.
    add(tube(ax, v, n, [0, 0.46, 0.55, 0.06, 0.34, 0.4, 0.5, 0.055, 0.68, 0.16, 0.36, 0.055, 0.76, -0.06, 0.24, 0.04]), 5);
    add(coil(ax - 0.15, v - 0.62, n - 0.52, 0.16, 1.3, 0.055, 0.25), 5);
    add(limb(ax, v, n, 0, 0.7, 0.54, 0.2, 0.74, 0.5, 0.09, 0.07), 5);
    if (wise) {
      // Long white brows, and a beard edged in gold.
      add(tube(ax, v, n, [0.2, 0.08, 0.6, 0.05, 0.3, 0.24, 0.6, 0.07, 0.5, 0.34, 0.54, 0.055, 0.6, 0.52, 0.46, 0.025]), 14 + 2);
      for (let i = 0; i < 3; i++) add(ball(x - (i - 1) * 0.17, v - 0.98 + 0.04 * abs(i - 1), n - 0.28, 0.15), 14 + 2);
      add(tube(ax, v, n, [0.5, -0.66, 0.36, 0.05, 0.86, -0.42, 0.2, 0.06, 0.96, -0.2, 0.02, 0.04]), 5);
    } else {
      // Locks across the brow; skulls and a gold crown behind them.
      add(tube(ax, v, n, [0.16, 0.42, 0.56, 0.07, 0.2, 0.2, 0.6, 0.07, 0.17, 0.0, 0.58, 0.03]), 1);
      const t = every(x, 3, 0.24), u = v - 0.9 + 0.25 * x * x;
      add(tube(x, v, n, [-0.36, 1.04, 0.34, 0.07, 0, 1.1, 0.34, 0.12, 0.36, 1.04, 0.34, 0.07]), 5);
      add(min(egg(t, u - 0.02, n - 0.46, 0.115, 0.1, 0.11), box(t, u + 0.09, n - 0.46, 0.07, 0.05, 0.08, 0.02)), 6);
      paint(max(hypot(abs(t) - 0.045, u - 0.01) - 0.03, 0.46 - n), 15);
    }
  }
  return dist();
};
model('9f6319b2', 'IISUDAS STUDIO', '6 EAR MONKEY', 'body hair face eye pupil band skull tooth mouth ear1 ear2 ear3 ear4 ear5 ear6 slot brow', {
  mouth: 'body', ear1: 'face', ear2: 'ear1', ear3: 'ear1', ear4: 'ear1', ear5: 'ear1', ear6: 'ear1', brow: 'hair', skull: 'tooth',
}, h28Monkey(false), { step: 0.6, defaults: { slot: '#7c2c2c', pupil: '#201a18' }, shapes: { wise: { of: (name, at) => at === 1, step: 0.6, map: h28Monkey(true) } } });

// --- HDKey: Gaausmeof ----------------------------------------------------
// Plush little animals puffed up like cushions, each hugging a New Year packet. The tiger cub, with stripes, broad white
// cheeks and a red packet under its claws.
const h28Plush = (x, y, z) => {
  begin();
  add(wedge(x * (1.04 - 0.04 * y * y), y, z, 0.92, 0.4, 1.14, 0.26, 0.34), 0);
  melt(egg(x, y * C + (z - 0.6) * S, (z - 0.6) * C - y * S - 0.06, 0.84, 0.84, 0.36), 0.16, 0);
};
model('f0c70736', 'HDKey', 'Gaausmeof', 'body white ink packet trim ear nose spot claw', { ear: 'body', nose: 'ear', spot: 'ear', claw: 'white', trim: 'packet' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  h28Plush(x, y, z);
  if (n < 0.02) { if (dist() < 0.05 && abs(abs(every(z + 0.06 * sin(y * 5), 3, 0.32)) - 0.12) < 0.035 && y * y < 0.5) paint(-1, 2); return dist(); }
  melt(egg(ax - 0.7, v - 0.8, n - 0.1, 0.2, 0.17, 0.17), 0.04, 0);
  paint(egg(ax - 0.71, v - 0.8, n - 0.22, 0.1, 0.09, 0.12), x < 0 ? 2 : 0);
  // White cheeks in a broad bow, muzzle on top, freckles.
  const k = v + 0.5 * x * x;
  raise(smax(disc(x - 0.02, k - 0.18, 0.82, 0.36), -v - 0.42, 0.05), 0.05, 1, 0.06);
  melt(egg(abs(x + 0.02) - 0.14, v - 0.36, n - 0.4, 0.17, 0.13, 0.12), 0.04, 1);
  raise(disc(x + 0.02, v - 0.48, 0.09, 0.055), 0.06, 6, 0.04);
  for (const [a, b] of [[-0.24, 0.36], [-0.14, 0.29], [0.1, 0.29], [0.2, 0.36]]) paint(hypot(x - a, v - b) - 0.03, 2);
  // Eyes in white rings.
  raise(hypot(ax - 0.44, v - 0.62) - 0.12, 0.02, 1, 0.03);
  raise(hypot(ax - 0.44, v - 0.62) - 0.07, 0.05, 2, 0.04);
  // Stripes.
  const st = min(line(ax, v, 0.66, 0.5, 0.62, 0.3, 0.035), line(ax, v, 0.84, 0.5, 0.88, 0.14, 0.035), line(ax, v, 0.88, 0.14, 0.74, -0.04, 0.035), line(ax, v, 0.8, -0.34, 0.7, -0.66, 0.035), line(ax, v, 0.56, -0.46, 0.42, -0.72, 0.04));
  paint(st, 2);
  // The belly, the packet held aslant, a paw with its claws over the corner.
  raise(disc(x + 0.04, v + 0.8, 0.26, 0.2), 0.04, 1, 0.05);
  const p = (x - 0.18) * 0.86 - (v + 0.14) * 0.5, q = (v + 0.14) * 0.86 + (x - 0.18) * 0.5;
  add(box(p, q, n - 0.42, 0.52, 0.2, 0.1, 0.05), 3);
  if (material() === 3) paint(min(hypot(p + 0.18, q - 0.04) - 0.09, abs(p + 0.42) - 0.03), 4);
  add(limb(x, v, n, -0.5, -0.5, 0.3, -0.04, -0.42, 0.42, 0.19, 0.17), 0);
  add(limb(x, v, n, 0.7, -0.56, 0.24, 0.52, -0.5, 0.36, 0.16, 0.14), 0);
  for (let i = 0; i < 4; i++) add(limb(x, v, n, 0.08 + 0.03 * i, -0.28 - i * 0.1, 0.5, 0.18 + 0.02 * i, -0.3 - i * 0.11, 0.54, 0.05, 0.03), 8);
  return dist();
}, { step: 0.7, defaults: { ink: '#1c1a1c' }, shapes: {
  // Pinky: a pink piglet of a bear with red-lined ears, spots, a white muzzle, and a packet with a clover on it.
  pinky: { of: (name, at) => at === 1, step: 0.7, map: (x, y, z) => {
    const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    h28Plush(x, y, z);
    if (n < 0) return dist();
    melt(egg(ax - 0.7, v - 0.78, n - 0.12, 0.25, 0.2, 0.18), 0.04, 0);
    const u = (ax - 0.7) * 0.8 + (v - 0.76) * 0.6, w = (v - 0.76) * 0.8 - (ax - 0.7) * 0.6;
    paint(max(disc(u, w, 0.2, 0.11), 0.1 - n), 5);
    raise(hypot(ax - 0.42, v - 0.46) - 0.075, 0.05, 2, 0.04);
    melt(egg(abs(x - 0.04) - 0.12, v - 0.28, n - 0.42, 0.15, 0.13, 0.13), 0.03, 1);
    raise(disc(x - 0.02, v - 0.47, 0.11, 0.055), 0.06, 6, 0.04);
    const spots = min(disc(x + 0.84, v - 0.14, 0.06, 0.13), disc(x + 0.62, v + 0.56, 0.1, 0.14), disc(x + 0.32, v + 0.56, 0.07, 0.09), disc(x - 0.4, v + 0.74, 0.1, 0.08), disc(x - 0.78, v + 0.1, 0.07, 0.12));
    paint(spots, 7);
    // The packet: white above with the clover, checked red below.
    const p = (x - 0.2) * 0.72 - (v + 0.26) * 0.69, q = (v + 0.26) * 0.72 + (x - 0.2) * 0.69;
    add(box(p, q, n - 0.36, 0.48, 0.21, 0.12, 0.05), 1);
    if (material() === 1 && dist() < 0.05 && v < 0.12) {
      if (p > 0.02) paint(-1, sin(p * 42) > -0.2 && sin(q * 42) > -0.2 ? 4 : 3);
      const a = p + 0.2, b = q;
      paint(min(rect(a, b, 0.13, 0.05), rect(a, b, 0.05, 0.13)), 2);
    }
    // Paws round it.
    add(limb(x, v, n, -0.3, 0.04, 0.38, -0.12, 0.04, 0.48, 0.1, 0.09), 0);
    paint(max(hypot(x + 0.06, v - 0.03) - 0.08, 0.4 - n), 5);
    add(limb(x, v, n, 0.76, -0.2, 0.26, 0.56, -0.12, 0.38, 0.15, 0.12), 7);
    return dist();
  } },
} });

// --- Noob Studio: Pandass ------------------------------------------------------------------------
// A small bear rolled onto its back: a big round bare seat in front, its face and two padded feet behind it.
model('d622679e', 'Noob Studio', 'Pandass', 'body rump pad hand brow eye snout nose tongue glint', { hand: 'body', brow: 'hand', snout: 'hand', nose: 'pad', tongue: 'pad' }, (x, y, z) => {
  const ax = abs(x), w = y + 0.27;
  begin();
  add(cap(x, y, z, 0.92, 0.3, 0, 0.92), 0);
  melt(egg(x, w, z - 0.62, 0.98, 0.76, 0.46), 0.16, 0);
  melt(ball(x - 0.12, y + 0.98, z - 0.34, 0.17), 0.05, 0);
  if (z > 0.3) {
    // The seat: one round cushion with a short crease at its upper edge, set in a rolled rim.
    const d = disc(x, w, 0.8, 0.62), o = 0.26 * smooth(-0.5, 0.35, w);
    melt(hypot(d - 0.04, z - 0.96) - 0.07, 0.08, 0);
    carve(max(d, 0.86 - z), 0.04, 0);
    add(egg(ax - o, w, z - 0.86, 0.78 - o, 0.6, 0.46), 1);
    if (w > -0.1 && w < 0.5) carve(limb(x, w, z, 0, 0.5, 1.12, 0, 0.0, 1.36, 0.05, 0.01), 0.07, 1);
    // Feet up beside the head, pads towards the player.
    const p = (y - 0.72) * 0.866 + (z - 1.0) * 0.5, n = (z - 1.0) * 0.866 - (y - 0.72) * 0.5, u = ax - 0.68;
    melt(box(u, p, n, 0.25, 0.32, 0.24, 0.2), 0.08, 0);
    if (n > 0) {
      add(egg(u, p + 0.08, n - 0.22, 0.13, 0.11, 0.07), 2);
      add(egg(abs(u) - 0.07, p - 0.15, n - 0.2, 0.055, 0.065, 0.07), 2);
      add(egg(abs(u) - 0.18, p - 0.05, n - 0.18, 0.05, 0.06, 0.07), 2);
    }
    add(ball(ax - 0.98, y - 0.22, z - 0.84, 0.17), 3);
    // The head between them.
    const q = (y - 0.6) * 0.8 + (z - 1.06) * 0.6, h = (z - 1.06) * 0.8 - (y - 0.6) * 0.6;
    add(egg(x, q, h, 0.42, 0.39, 0.36), 0);
    melt(ball(ax - 0.3, q - 0.31, h - 0.02, 0.1), 0.05, 0);
    if (h > 0) {
      add(egg(ax - 0.2, q - 0.18 + 0.3 * (ax - 0.2), h - 0.3, 0.095, 0.055, 0.06), 4);
      add(ball(ax - 0.18, q - 0.03, h - 0.3, 0.07), 5);
      paint(ball(ax - 0.165, q - 0.055, h - 0.37, 0.028), 9);
      add(egg(x, q + 0.24, h - 0.32, 0.075, 0.12, 0.06), 8);
      add(egg(ax - 0.07, q + 0.12, h - 0.33, 0.09, 0.07, 0.07), 6);
      add(egg(x, q + 0.05, h - 0.39, 0.055, 0.04, 0.04), 7);
    }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#1c1a1f', glint: '#f4f2ee', pad: '#e8608c' } });

// --- Nubbinator: Shadow Stalker/FN Sets ------------------------------------------------------------
// The Shadow Stalker of each pair; the plain function key beside it in the photos is left out.
model('c4a300b0', 'Nubbinator', 'Shadow Stalker/FN Sets', 'body face nose eye tooth mouth', { face: 'body', nose: 'face', eye: 'face', tooth: 'face', mouth: 'face' }, lend('k70665a1d'), { name: 'Shadow Stalker (FN Set)', step: 0.6 });

// --- Nubbinator: Miscellaneous ----------------------------------------------------------------------
// Rough metal test castings, printed prototypes and one-offs. The base shape is a pale cap with the
// face of an old hound: hanging ears, ringed eyes in deep sockets, folded cheeks and the tongue out.
const h29Mouth = [-0.38, -0.78, -0.36, -0.5, -0.2, -0.28, 0, -0.22, 0.2, -0.28, 0.36, -0.5, 0.38, -0.78];
model('3bc150cc', 'Nubbinator', 'Miscellaneous', 'body top pit patch', { top: 'body', pit: 'body', patch: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.2, 1.3, 0.38, 0.22), 0);
  if (n > -0.5) {
    melt(tube(ax, v, n, [0.54, 0.88, 0.28, 0.14, 0.84, 0.76, 0.3, 0.17, 0.97, 0.26, 0.28, 0.21, 1.0, -0.24, 0.22, 0.17]), 0.03, 0);
  }
  if (n > 0) {
    // Eyes: a deep hole under a heavy brow, a ringed ball inside it.
    const e = hypot((ax - 0.42) * 1.06, v - 0.44);
    melt(hypot(e - 0.35, n - 0.38) - 0.08, 0.1, 0);
    carve(egg(ax - 0.42, v - 0.44, n - 0.5, 0.32, 0.34, 0.3), 0.06, 2);
    add(egg(ax - 0.42, v - 0.44, n - 0.24, 0.2, 0.2, 0.14), 0);
    if (e < 0.2 && n < 0.5) sink(e - 0.075, 0.05, 2, 0.02);
    melt(limb(x, v, n, 0, 0.36, 0.34, 0, 0.1, 0.46, 0.05, 0.14), 0.08, 0);
    carve(egg(ax - 0.065, v - 0.04, n - 0.57, 0.045, 0.08, 0.12), 0.02, 2);
    // Cheeks folded in rays, and the drooping lip.
    melt(tube(ax, v, n, [0.06, -0.12, 0.42, 0.09, 0.3, -0.26, 0.38, 0.08, 0.52, -0.58, 0.36, 0.05]), 0.08, 0);
    carve(min(tube(ax, v, n, [0.26, -0.06, 0.45, 0.02, 0.78, 0.02, 0.4, 0.012]), tube(ax, v, n, [0.36, -0.18, 0.44, 0.02, 0.76, -0.16, 0.4, 0.012]), tube(ax, v, n, [0.46, -0.32, 0.44, 0.02, 0.76, -0.4, 0.4, 0.012])), 0.05, 0);
    carve(max(poly(x, v, h29Mouth), 0.3 - n), 0.04, 2);
    add(smax(rect(x, v + 0.6, 0.24, 0.26, 0.2), abs(n - 0.32) - 0.12, 0.08), 0);
    if (abs(x) < 0.1) carve(limb(x, v, n, 0.02, -0.4, 0.45, 0.06, -0.72, 0.45, 0.022), 0.03, 2);
  }
  return max(dist(), -z);
}, {
  step: 0.65,
  shapes: {
    // Sand cast zinc: a foam of pores, the skirt eaten through at the corners.
    h29Foam: { map: (x, y, z) => h29Cast(x, y, z, 1), step: 0.55, of: (name, at) => at === 0 },
    // The second casting: closed, but covered in beads of metal.
    h29Beads: { map: (x, y, z) => h29Cast(x, y, z, 0), step: 0.55, of: (name, at) => at === 1 },
    // Clear print of a tape deck face: ribbed band on top, reels, knobs and a bent arm on the front.
    h29Deck: {
      step: 0.7, of: (name, at) => at === 2, map: (x, y, z) => {
        const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
        begin();
        add(smax(cap(x, y, z, 0.8, 0.05, 0, 1.3), min(n - 0.36, z - 1.12 - 0.1 * y), 0.06), 0);
        add(egg(ax - 0.86, y - 0.05, z - 0.62, 0.14, 0.36, 0.36), 0);
        melt(hypot(hypot(y - 0.05, z - 0.62) - 0.2, ax - 0.97) - 0.04, 0.03, 1);
        if (n > 0) {
          for (const [a, b, r] of [[-0.34, 0.2, 0.22], [0.2, 0.12, 0.13], [-0.5, -0.42, 0.15], [0.3, -0.5, 0.22]]) {
            const e = hypot(x - a, v - b);
            raise(abs(e - r) - 0.035, 0.07, 1, 0.03); raise(e - r * 0.36, 0.06, 1, 0.03); sink(abs(e - r * 0.68) - 0.03, 0.03, 2, 0.02);
          }
          raise(min(line(x, v, 0.32, 0.2, 0.5, 0.2, 0.03), line(x, v, 0.5, 0.2, 0.66, 0.34, 0.03)), 0.05, 1, 0.03);
          raise(max(abs(rect(x - 0.02, v + 0.14, 0.7, 0.66, 0.06)) - 0.02, -v - 0.75), 0.03, 1, 0.02);
        }
        if (z > 0.9 && y > 0.1) {
          sink(max(abs(every(y - 0.36, 4, 0.075)) - 0.018, ax - 0.42), 0.04, 2, 0.02);
          raise(disc(ax - 0.42, y - 0.66, 0.07), 0.03, 1, 0.02);
        }
        return max(dist(), -z);
      },
    },
    // Noh demon print: a laughing horned mask standing on a wide key.
    h29Noh: {
      step: 0.65, of: (name, at) => at === 4, map: (x, y, z) => {
        const ax = abs(x), f = y + 0.36;
        begin();
        add(cap(x, y, z, 0.68, 0.02, 0, 0.6), 0);
        z = (z - 0.98) / 1.12 + 1.0;
        add(box(x, y - 0.02, z - 0.94, 0.55, 0.36, 0.54, 0.2), 0);
        // Brow roll, ears, horns bent in at their tips.
        melt(egg(x, y + 0.06, z - 1.3, 0.56, 0.4, 0.2), 0.08, 0);
        melt(egg(ax - 0.6, y, z - 0.93, 0.13, 0.13, 0.24), 0.04, 0);
        add(tube(ax, y, z, [0.42, 0.0, 1.34, 0.17, 0.62, -0.02, 1.48, 0.13, 0.66, -0.03, 1.64, 0.09, 0.5, -0.04, 1.86, 0.02]), 0);
        if (y < 0) {
          melt(tube(ax, y, z, [0.06, -0.42, 1.16, 0.07, 0.26, -0.42, 1.24, 0.08, 0.48, -0.32, 1.16, 0.06]), 0.05, 0);
          carve(tube(ax, y, z, [0.14, -0.46, 1.05, 0.045, 0.3, -0.45, 1.1, 0.05, 0.44, -0.38, 1.03, 0.035]), 0.04, 2);
          melt(limb(x, y, z, 0, -0.38, 1.16, 0, -0.5, 0.94, 0.07, 0.12), 0.05, 0);
          melt(egg(ax - 0.13, y + 0.42, z - 0.92, 0.09, 0.08, 0.07), 0.03, 0);
          melt(egg(ax - 0.36, y + 0.34, z - 0.9, 0.17, 0.14, 0.13), 0.06, 0);
          // The wide grin and the chin that hangs over the front of the key.
          melt(egg(x, y + 0.36, z - 0.6, 0.34, 0.2, 0.18), 0.1, 0);
          melt(tube(ax, y, z, [0, -0.45, 0.82, 0.06, 0.24, -0.44, 0.83, 0.06, 0.46, -0.34, 0.92, 0.05]), 0.04, 0);
          carve(tube(ax, y, z, [0, -0.54, 0.735, 0.045, 0.2, -0.5, 0.745, 0.045, 0.42, -0.4, 0.84, 0.03]), 0.03, 2);
          if (abs(z - 1.36) < 0.12 && f < 0.1) swell(0.02 * sin(z * 44));
        }
        return dist();
      },
    },
    // Crouching Cthulhu print: a huge bald head over a knot of feelers; the back has folded wings and a ridge.
    h29Thu: {
      step: 0.7, of: (name, at) => at === 5 || at === 6, map: (x, y, z) => {
        const ax = abs(x);
        begin();
        add(cap(x, y, z, 0.7, 0.03, 0, 0.55), 0);
        melt(egg(x, y - 0.02, z - 0.66, 0.42, 0.46, 0.3), 0.1, 0);
        add(ball(x, y + 0.02, z - 1.2, 0.68), 0);
        if (y < 0.1) {
          melt(ball(ax - 0.36, y + 0.55, z - 0.98, 0.1), 0.06, 0);
          for (const f of h29Feelers) melt(tube(x, y, z, f), 0.03, 0);
          add(tube(ax, y, z, [0.52, -0.1, 0.72, 0.12, 0.64, -0.42, 0.66, 0.1, 0.56, -0.62, 0.6, 0.08]), 0);
        } else {
          // Ridge of knobs down the back of the head, wings, stub of a tail.
          for (const [b, c, r] of [[0.16, 1.88, 0.09], [0.46, 1.7, 0.1], [0.66, 1.42, 0.1], [0.71, 1.12, 0.07]]) melt(ball(x, y - b + 0.03, z - c, r), 0.05, 0);
          add(tube(ax, y, z, [0.42, 0.62, 0.56, 0.12, 0.6, 0.6, 0.82, 0.15, 0.7, 0.5, 1.1, 0.13]), 0);
          melt(tube(ax, y, z, [0.62, 0.2, 0.6, 0.1, 0.7, 0.24, 0.9, 0.1, 0.7, 0.46, 1.08, 0.12]), 0.1, 0);
          melt(ball(x, y - 0.6, z - 0.62, 0.11), 0.05, 0);
        }
        return dist();
      },
    },
    // The first DucKey print: a duck with a tall pointed tail, sunk into the top of a steep key.
    h29Duck: {
      step: 0.75, of: (name, at) => at === 7, map: (x, y, z) => {
        const ax = abs(x);
        begin();
        add(cap(x, y, z, 0.62, 0.01, 0, 0.92), 0);
        if (z > 0.6) {
          carve(egg(x, y - 0.02, z - 1.06, 0.56, 0.6, 0.26), 0.02, 0);
          add(egg(x, y - 0.0, z - 1.04, 0.48, 0.54, 0.3), 1);
          melt(smax(limb(x, y, z, 0, 0.36, 1.08, 0, 0.62, 1.52, 0.3, 0.05), ax - 0.3 + 0.3 * (z - 1), 0.08), 0.06, 1);
          melt(limb(ax, y, z, 0.34, 0.0, 1.1, 0.36, 0.36, 1.18, 0.16, 0.08), 0.08, 1);
          melt(limb(x, y, z, 0, -0.14, 1.24, 0, -0.18, 1.46, 0.2, 0.18), 0.08, 1);
          melt(ball(x, y + 0.2, z - 1.6, 0.28), 0.03, 1);
          melt(egg(x, y + 0.5, z - 1.54, 0.14, 0.16, 0.06), 0.04, 1);
        }
        return dist();
      },
    },
  },
});
// The Cthulhu's beard, each feeler with its own bend.
const h29Feelers = [
  [-0.36, -0.46, 0.84, 0.1, -0.46, -0.62, 0.72, 0.09, -0.34, -0.74, 0.62, 0.05], [-0.2, -0.54, 0.86, 0.1, -0.24, -0.72, 0.72, 0.09, -0.16, -0.74, 0.54, 0.05],
  [0, -0.56, 0.86, 0.1, -0.02, -0.74, 0.7, 0.095, 0.05, -0.74, 0.46, 0.05], [0.18, -0.54, 0.86, 0.1, 0.22, -0.72, 0.74, 0.09, 0.24, -0.76, 0.52, 0.05],
  [0.36, -0.46, 0.84, 0.1, 0.46, -0.62, 0.74, 0.09, 0.42, -0.76, 0.6, 0.05],
];
function h29Cast(x, y, z, open) {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0.04), z > 0.98 ? 1 : 0);
  if (open && z < 0.42) {
    const k = 0.05 * noise(x * 7, y * 7, z * 7, 5);
    carve(min(egg(x - 0.98, y + 0.5, z - 0.16, 0.36, 0.2, 0.24), egg(x + 0.66, y + 1, z - 0.1, 0.24, 0.34, 0.24)) - k, 0.05, 2);
  }
  if (dist() < 0.1) {
    const m = material();
    if (open) {
      const p = noise(x * 13, y * 13, z * 13, 2);
      if (m !== 2) paint(0.68 - p, 2);
      swell(0.04 * (noise(x * 19, y * 19, z * 19, 1) - 0.5) - 0.07 * smooth(0.58, 0.78, p));
    } else {
      const p = noise(x * 14, y * 14, z * 14, 1);
      if (m === 1) paint(0.68 - p, 0); else paint(max(0.55 - noise(x * 2.6, y * 2.6, z * 2.6, 9), 0.2 - x), 3);
      if (material() !== 1) paint(p - 0.3, 2);
      swell(0.09 * (p - 0.5));
    }
  }
  return max(dist(), -z);
}

// --- Phage Caps: Miscellaneous ----------------------------------------------------------------------
// The Hex Master is the star itself, a dark block with its lines standing up; the other is a full cap.
const h29Star = [0, 0.47, -0.212, 0.114, -0.41, 0.22, -0.279, 0, -0.41, -0.22, -0.212, -0.114, 0, -0.47, 0.212, -0.114, 0.41, -0.22, 0.279, 0, 0.41, 0.22, 0.212, 0.114];
const h29HexLine = [0, 0.47, -0.41, -0.22, 0.41, 0.22, 0, -0.47, -0.41, 0.22, 0.41, -0.22, 0, 0.47];
const h29Hex = (u, v, r) => { let d = 9; for (let i = 2; i < 14; i += 2) d = min(d, line(u, v, h29HexLine[i - 2], h29HexLine[i - 1], h29HexLine[i], h29HexLine[i + 1], r)); return d; };
model('683d060c', 'Phage Caps', 'Miscellaneous', 'body line window bead', { line: 'body', window: 'body', bead: 'line' }, (x, y, z) => {
  const u = (x * 0.92 + y * 0.39) / 2.15, v = (y * 0.92 - x * 0.39) / 2.15;
  begin();
  add(slab(poly(u, v, h29Star) * 2.15, z, 0, 0.5, 0.03), 0);
  if (z > 0.35) add(slab(max(h29Hex(u, v, 0.03), poly(u, v, h29Star)) * 2.15, z, 0.4, 0.64, 0.03), 1);
  return dist();
}, {
  step: 0.75,
  shapes: {
    // The Fiend of a Thousand Faces: pearly key with a clear window, the star on it between clear shells.
    h29Fiend: {
      step: 0.7, of: (name, at) => at === 1, map: (x, y, z) => {
        begin();
        add(cap(x, y, z, 0.74, 0.07, 0.06, 1.1), 0);
        if (z > 0.8) {
          paint(max(rect(x - 0.06, y - 0.06, 0.55, 0.54, 0.1), 1.0 - z), 2);
          const u = (x + 0.04) * 0.94 + (y - 0.12) * 0.34, v = (y - 0.12) * 0.94 - (x + 0.04) * 0.34;
          for (const [a, b, r] of [[-0.62, 0.3, 0.16], [-0.38, 0.38, 0.19], [0.44, -0.02, 0.2]]) {
            const e = hypot(x - a, y - b, (z - 1.1) * 1.4);
            add(e - r, 3); carve(hypot(x - a - 0.03, y - b + 0.03, z - 1.27) - r * 0.6, 0.02, 3);
            add(ball(x - a, y - b, z - 1.16, 0.045), 3);
          }
          add(slab(h29Hex(u, v, 0.045), z, 1.0, 1.2, 0.03), 1);
        }
        return dist();
      },
    },
  },
});

// --- Rath: Hooded Plague -------------------------------------------------------------------------------
// A plague doctor looking out of a square hood: a pale mask with a short beak, tube eyes and a round-brimmed hat.
const h29Mask = [0, 0.5, 0.42, 0.46, 0.5, 0.2, 0.48, -0.36, 0.38, -0.5, 0, -0.54];
model('248289e3', 'Rath', 'Hooded Plague', 'body mask rim lens hat', { mask: 'body', rim: 'mask', hat: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.2, 0.36, 0.14), 0);
  if (n > -0.3) {
    const o = rect(x, v + 0.04, 0.72, 0.7, 0.24);
    melt(hypot(o - 0.07, n - 0.35) - 0.07, 0.12, 0);
    carve(max(o, 0.14 - n), 0.09, 0);
    add(smax(poly(ax, v, h29Mask) - 0.13, n - 0.5 + 0.3 * x * x, 0.16), 1);
    melt(tube(x, v, n, [0, 0.08, 0.36, 0.28, 0, 0.1, 0.7, 0.21, 0, 0.03, 0.96, 0.15, 0, -0.12, 1.18, 0.055]), 0.1, 1);
    const p = ax - 0.4, q = v - 0.28, r = n - 0.44, t = p * 0.38 + q * 0.2 + r * 0.9, e = sqrt(max(p * p + q * q + r * r - t * t, 0));
    add(smax(e - 0.19, abs(t - 0.04) - 0.16, 0.04), 2);
    carve(max(e - 0.14, 0.1 - t), 0.02, 3);
    add(max(e - 0.145, abs(t) - 0.13), 3);
  }
  if (z > 0.9) {
    // The hat sits on the back edge, tipped a little.
    const X = x * 0.98 - (z - 1.3) * 0.17, a = (y - 0.5) * 0.94 - (z - 1.3) * 0.34, h = (z - 1.3) * 0.92 + (y - 0.5) * 0.34 + x * 0.17, r = hypot(X, a);
    add(smax(r - 0.62, abs(h - 0.06 * smooth(0.3, 0.62, r)) - 0.045, 0.05), 4);
    add(smax(r - 0.39 - 0.08 * h, abs(h - 0.22) - 0.24, 0.07), 4);
    melt(hypot(r - 0.4, h - 0.09) - 0.05, 0.03, 4);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { lens: '#17161a' } });

// --- Rath: Space Grom --------------------------------------------------------------------------------------
// The hooded Grom with a smooth, bulging visor instead of a face, and a short blunt tip.
const h29Visor = [-0.44, -0.54, -0.44, 0.04, -0.24, 0.34, 0.24, 0.34, 0.44, 0.04, 0.44, -0.54];
model('e4b2f936', 'Rath', 'Space Grom', 'body visor', { visor: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.16, 0, 0.62), 0);
  melt(smax(wedge(x, y, z, 0.8, 0.24, 1.6, 0.4, 0.14), smax(abs(x) * 0.86 + v * 0.5 - 0.98, abs(x) - 0.96, 0.2), 0.2), 0.08, 0);
  if (n > -0.4) {
    melt(tube(x, v, n, [-0.06, 0.7, 0.2, 0.26, 0.0, 0.94, 0.3, 0.2, 0.12, 1.1, 0.34, 0.12]), 0.16, 0);
    const o = poly(x * 0.94, v * 0.94, h29Visor) - 0.29;
    carve(max(o, 0.27 - n), 0.12, 0);
    add(smax(o + 0.05, n - 0.46 + 0.12 * (x * x + v * v), 0.2), 1);
  }
  return max(dist(), -z);
}, { step: 0.75 });

// --- Rath: Murloc ----------------------------------------------------------------------------------------------
// A fish-man's head: slanting black eyes in blue lids, a swollen muzzle with one tooth, gill fins and a yellow crest.
const h29FishEye = [0.18, 0.4, 0.36, 0.54, 0.62, 0.52, 0.8, 0.34, 0.9, 0.04, 0.7, -0.06, 0.46, -0.04, 0.28, 0.12];
model('418aa018', 'Rath', 'Murloc', 'body lid eye crest gill tooth', { lid: 'body', gill: 'body', crest: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.22, 1.16, 0.34, 0.24), 0);
  if (z > 0.7) add(tube(x, y, z, [0, 0.6, 1.16, 0.15, 0, 0.34, 1.28, 0.22, 0, 0.0, 1.22, 0.16]), 3);
  if (n > -0.3) {
    melt(egg(x, v + 0.18, n - 0.3, 0.42, 0.42, 0.34), 0.2, 0);
    const e = poly(ax, v, h29FishEye);
    melt(hypot(e - 0.05, n - 0.36 + 0.16 * ax) - 0.065, 0.05, 1);
    add(smax(e, n - 0.46 + 0.16 * ax, 0.1), 2);
    melt(tube(ax, v, n, [0.88, 0.04, 0.24, 0.05, 0.96, -0.16, 0.12, 0.04]), 0.03, 1);
    // Mouth: a long lip that turns down at its corners.
    melt(tube(ax, v, n, [0, -0.5, 0.42, 0.12, 0.34, -0.48, 0.34, 0.1, 0.62, -0.32, 0.26, 0.05]), 0.08, 0);
    carve(tube(ax, v, n, [0, -0.62, 0.53, 0.05, 0.34, -0.6, 0.42, 0.045, 0.66, -0.44, 0.33, 0.03]), 0.04, 0);
    add(box(x + 0.12, v + 0.67, n - 0.52, 0.11, 0.12, 0.08, 0.04), 5);
    // Gill fin on each cheek, cut by two folds.
    const g = poly(ax, v, [0.6, -0.5, 0.96, -0.36, 1.0, -0.86, 0.66, -0.96]) - 0.02;
    raise(g, 0.05, 4, 0.03);
    if (material() === 4) sink(min(line(ax, v, 0.7, -0.62, 0.98, -0.54, 0.02), line(ax, v, 0.72, -0.78, 0.98, -0.72, 0.02)), 0.04, 4, 0.02);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#17151a', tooth: '#f0eeea' } });

// --- Rath: Sapling (Jason Freeny Edition) ----------------------------------------------------------------------------
// The Sapling cut in two: bark, eye and half a smile on the left, half a skull bedded in the lower right side.
const h29Tuft = [0.96, 1.1, 1.14, 1.42];
model('ebcec99b', 'Rath', 'Sapling (Jason Freeny Edition)', 'body eye bone socket mouth', { mouth: 'body', socket: 'bone' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.12, 1.0, 0.06, 0.06), 0);
  const i = clamp(floor((x + 0.92) / 0.23), 0, 3), e = (x + 0.92) / 0.23 - i - 0.5;
  add(smax(smax(wedge(x, y, z, 0.86, 0.2, 1.9, 0.44, 0.2), (v - h29Tuft[i] + 0.22 * e * e) * 0.8, 0.1), x, 0.03), 0);
  if (dist() < 0.06) swell(0.03 * noise(n < 0.1 ? y * 13 : x * 13, (n < 0.1 ? z : v) * 1.8, 1, 3) * (x < 0 ? 1 : 0.4) - 0.015 - 0.05 * smooth(0.66, 0.95, v) * smooth(0.32, 0.5, abs(e)) * (x < 0 ? 1 : 0));
  if (x < 0.1 && n > 0) {
    melt(tube(x, v, n, [-0.76, 0.4, 0.36, 0.05, -0.48, 0.52, 0.44, 0.08, -0.16, 0.38, 0.46, 0.05]), 0.06, 0);
    carve(ball(x + 0.46, v - 0.18, n - 0.56, 0.25), 0.04, 0);
    add(ball(x + 0.46, v - 0.18, n - 0.36, 0.21), 1);
    carve(max(tube(x, v, n, [-0.52, -0.3, 0.45, 0.02, -0.3, -0.42, 0.47, 0.045, -0.04, -0.4, 0.47, 0.05]), x + 0.01), 0.03, 4);
  }
  if (x > -0.1 && n > -0.1) {
    // Half a skull: brow and socket, cheek, then two rows of teeth.
    const c = smax(smax(disc(x, v - 0.3, 0.62, 0.52), -x + 0.02, 0.04), n - 0.36 + 0.16 * x * x, 0.1);
    add(c, 2);
    melt(smax(smax(rect(x - 0.22, v + 0.38, 0.24, 0.34, 0.07), 0.02 - x, 0.03), n - 0.33, 0.06), 0.05, 2);
    carve(egg(x - 0.3, v - 0.24, n - 0.38, 0.2, 0.2, 0.14), 0.04, 3);
    if (v < -0.12) carve(max(min(abs(v + 0.4) - 0.026, max(abs(every(x - 0.24, 2, 0.15)) - 0.02, abs(v + 0.4) - 0.19)), 0.27 - n), 0.02, 3);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { mouth: '#17151a' } });

// --- Rath: RathMew ----------------------------------------------------------------------------------------------------
// A wide smooth cat face lying on a small key: large eyes with a pale outer rim, folded ears, two short arms at the front.
const h29MewEar = [-0.1, 0.62, 0.5, 0.66, 0.8, 0.8, 0.9, 0.72, 0.9, 0.3, 0.8, -0.2, -0.1, -0.2];
model('6b2ee2b1', 'Rath', 'RathMew', 'body eye white', { white: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.86, v = (y - 0.02) * C + Z * S, n = Z * C - (y - 0.02) * S;
  begin();
  add(cap(x, y, z, 0.8, 0.14, 0, 0.72), 0);
  // Ears folded back: the two corners of one flat piece behind the head.
  melt(smax(poly(ax, v, h29MewEar) - 0.08, abs(n + 0.02) - 0.15, 0.1), 0.2, 0);
  if (n > 0) carve(limb(ax, v, n, 0.66, 0.6, 0.22, 0.78, 0.7, 0.18, 0.09, 0.04), 0.06, 0);
  melt(egg(x, v + 0.04, n + 0.02, 1.02, 0.8, 0.56), 0.03, 0);
  add(tube(ax, y, z, [0.74, -0.84, 0.12, 0.17, 0.74, -0.86, 0.5, 0.14]), 0);
  if (y < -0.7) for (let i = -1; i < 2; i++) add(ball(ax - 0.74 - 0.09 * i, y + 0.92, z - 0.58 + 0.03 * i * i, 0.07), 0);
  if (n > 0) {
    const p = ax - 0.46, q = v + 0.02, w = disc(p + 0.2 * q, q, 0.28, 0.31);
    sink(w, 0.035, 2, 0.02);
    if (material() === 2) paint(max(disc(p + 0.2 * q + 0.08, q + 0.03, 0.19, 0.25), -disc(p - 0.05, q - 0.15, 0.09, 0.08)), 1);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- Rath: Poliwhirlrath ----------------------------------------------------------------------------------------------
// Seen from above: a round white belly with a black spiral, white gloves at both sides and two eyes on the back edge.
model('c97f33f5', 'Rath', 'Poliwhirlrath', 'body belly stripe hand eye pupil', { hand: 'belly', eye: 'belly', pupil: 'stripe' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.22, 0, 0.98), 0);
  if (z > 0.4) {
    const w = y + 0.12, d = hypot(x, w);
    add(smax(d - 0.7, abs(z - 0.94) - 0.12, 0.07), 1);
    if (d < 0.75) add(coil(x, w, z - 1.05, 0.56, 2.3, 0.058, 0.3), 2);
    // Gloves: a round mitt with a thumb.
    add(box(ax - 0.84, y - 0.42, z - 0.98, 0.27, 0.36, 0.28, 0.22), 3);
    melt(limb(ax, y, z, 0.66, 0.66, 1.06, 0.56, 0.72, 1.12, 0.12, 0.1), 0.05, 3);
    const p = ax - 0.27, q = (y - 0.72) * 0.7 + (z - 1.1) * 0.71, n = (z - 1.1) * 0.7 - (y - 0.72) * 0.71;
    add(egg(p, q, n, 0.19, 0.19, 0.16), 4);
    if (n > 0.05) paint(disc(p + 0.02, q, 0.095), 5);
  }
  return dist();
}, { step: 0.75, defaults: { pupil: '#17161b' } });

// --- Raw Studio: Others -------------------------------------------------------------------------------------------------
// A black cat carved as a pumpkin, all its lines piped in orange; and a black key made as the cover of a notebook.
const h29Jag = [-0.72, -0.16, -0.6, -0.34, -0.5, -0.28, -0.4, -0.46, -0.28, -0.38, -0.16, -0.54, -0.04, -0.44, 0.08, -0.54, 0.2, -0.4, 0.32, -0.48, 0.44, -0.3, 0.56, -0.36, 0.72, -0.16, 0.7, -0.44, 0.52, -0.7, 0.36, -0.68, 0.24, -0.8, 0.1, -0.74, -0.04, -0.82, -0.18, -0.74, -0.32, -0.78, -0.46, -0.66, -0.62, -0.58];
const h29CatEye = [0.12, 0.04, 0.3, -0.1, 0.56, -0.08, 0.72, 0.18, 0.54, 0.32, 0.32, 0.28];
model('951759d3', 'Raw Studio', 'Others', 'body line glow stem spot ear', { line: 'body', glow: 'line', stem: 'line', spot: 'line', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.88, 0.16, 0, 0.9), 0);
  melt(egg(x, v - 0.02, n + 0.06, 0.92, 0.92, 0.62), 0.08, 0);
  // Ribs of the pumpkin run up to the stem.
  if (dist() < 0.08 && v > 0.2 && n > -0.3) swell(-0.03 * smooth(0.2, 0.7, v) * smooth(0.6, 1, abs(sin(atan2(x, 1.1 - v) * 4.5))));
  add(tube(x, v, n, [0, 0.9, 0.12, 0.17, 0.02, 1.08, 0.22, 0.14, 0.08, 1.24, 0.3, 0.09]), 3);
  if (material() === 3) swell(0.02 * sin(atan2(n - 0.2, x) * 6));
  pointEar(ax, y, z, 0.56, 0.42, 1.06, 0.24, 0.5, 0.16, 0, 5);
  // The piping round the edge of the face.
  const rim = rect(x, v + 0.05, 0.86, 0.9, 0.5);
  add(hypot(rim - 0.05, n - 0.12) - 0.065, 1);
  if (n > 0) {
    const e = poly(ax, v, h29CatEye);
    if (dist() < 0.05) { paint(e, 2); paint(max(e, 0.13 - v + 0.1 * ax), 4); paint(poly(x, v, h29Jag), 2); paint(disc(ax - 0.22, v - 0.52, 0.1, 0.065), 4); }
    raise(min(abs(e - 0.02) - 0.028, line(ax, v, 0.62, 0.26, 0.8, 0.44, 0.03), line(ax, v, 0.7, 0.16, 0.84, 0.2, 0.03), line(ax, v, 0.84, 0.2, 0.82, 0.32, 0.03)), 0.05, 1, 0.03);
    raise(abs(poly(x, v, h29Jag)) - 0.012, 0.02, 1, 0.02);
    add(egg(ax - 0.07, v + 0.08, n - 0.6, 0.11, 0.075, 0.09), 1);
    add(limb(x, v, n, 0, -0.1, 0.6, 0, -0.24, 0.58, 0.08, 0.035), 1);
  } else if (dist() < 0.04 && ax > abs(y)) paint(0.6 - noise(1, y * 5, z * 2.6, 4), 4);
  return max(dist(), -z);
}, {
  step: 0.6,
  shapes: {
    // Death Note: white title across a flat black cover, a torn white note stuck on below it.
    h29Note: {
      step: 0.8, of: (name, at) => at === 1, map: (x, y, z) => {
        begin();
        add(cap(x, y, z, 0.9, 0.01, 0, 0.7), 0);
        if (z > 0.6) {
          let d = 9;
          if (y > 0.2) for (const [a, b, c, e, r] of h29Title) d = min(d, line(x, y, a, b, c, e, r));
          raise(d, 0.02, 1, 0.015);
          const p = (x - 0.3) * 0.77 + (y + 0.34) * 0.64, q = (y + 0.34) * 0.77 - (x - 0.3) * 0.64;
          raise(rect(p, q, 0.31, 0.29, 0.02), 0.03, 1, 0.015);
          paint(max(min(line(p, q, -0.2, 0.06, -0.2, -0.08, 0.025), line(p, q, -0.2, -0.08, -0.11, -0.08, 0.025), line(p, q, -0.06, -0.08, -0.01, 0.07, 0.025), line(p, q, -0.01, 0.07, 0.04, -0.08, 0.025), line(p, q, 0.1, 0.07, 0.14, -0.08, 0.025), line(p, q, 0.14, -0.08, 0.2, 0.07, 0.025)), 0.7 - z), 0);
        }
        return dist();
      },
    },
  },
});
// Strokes of the title, letter by letter: x, y to x, y, width.
const h29Title = [
  [-0.76, 0.26, -0.76, 0.62, 0.028], [-0.76, 0.6, -0.6, 0.46, 0.028], [-0.6, 0.44, -0.76, 0.28, 0.028],
  [-0.5, 0.3, -0.5, 0.54, 0.025], [-0.5, 0.54, -0.39, 0.54, 0.025], [-0.5, 0.42, -0.41, 0.42, 0.025], [-0.5, 0.3, -0.39, 0.3, 0.025],
  [-0.33, 0.28, -0.26, 0.55, 0.025], [-0.26, 0.55, -0.19, 0.28, 0.025], [-0.3, 0.38, -0.22, 0.38, 0.022],
  [-0.15, 0.54, 0.0, 0.54, 0.025], [-0.07, 0.54, -0.07, 0.28, 0.025],
  [0.05, 0.28, 0.05, 0.54, 0.025], [0.05, 0.42, 0.15, 0.42, 0.025], [0.15, 0.28, 0.15, 0.54, 0.025],
  [0.3, 0.26, 0.3, 0.62, 0.028], [0.3, 0.6, 0.44, 0.28, 0.028], [0.44, 0.26, 0.44, 0.62, 0.028],
  [0.52, 0.36, 0.58, 0.36, 0.02], [0.58, 0.36, 0.58, 0.46, 0.02], [0.58, 0.46, 0.52, 0.46, 0.02], [0.52, 0.46, 0.52, 0.36, 0.02], [0.63, 0.54, 0.77, 0.54, 0.025], [0.7, 0.54, 0.7, 0.28, 0.025],
  [0.82, 0.3, 0.82, 0.54, 0.02], [0.82, 0.54, 0.88, 0.54, 0.02], [0.82, 0.42, 0.88, 0.42, 0.02], [0.82, 0.3, 0.88, 0.3, 0.02],
];

// --- Frumpzkeys: SA v1 ---------------------------------------------------------------------------------------------------
// A tall white SA key; printed on its dished top is the badge of the Trailblazer League: gold letters over a blue and red crest.
const h29League = traced([
  0, 1, [-0.3, 0.12, -0.24, 0.3, -0.12, 0.28, -0.06, 0.42, 0.04, 0.3, 0.14, 0.38, 0.18, 0.24, 0.32, 0.26, 0.3, 0.1],
  0, 4, [-0.38, -0.2, -0.2, -0.24, -0.24, -0.38, 0, -0.44, 0.24, -0.38, 0.2, -0.24, 0.38, -0.2, 0.3, -0.08, -0.3, -0.08],
  0, 3, [-0.34, -0.1, 0.34, -0.1, 0.24, -0.24, 0, -0.3, -0.24, -0.24],
  0, 1, [-0.6, 0.26, 0.6, 0.26, 0.6, -0.13, -0.6, -0.13],
]);
// L E A G U E S, and the two strokes of the second league under it.
const h29Letters = [
  [-0.6, 0.22, -0.6, -0.08], [-0.6, -0.08, -0.5, -0.08], [-0.41, 0.2, -0.41, -0.08], [-0.41, 0.2, -0.32, 0.2], [-0.41, 0.06, -0.34, 0.06], [-0.41, -0.08, -0.32, -0.08],
  [-0.24, -0.08, -0.17, 0.2], [-0.17, 0.2, -0.1, -0.08], [0.09, 0.2, -0.02, 0.2], [-0.02, 0.2, -0.02, -0.08], [-0.02, -0.08, 0.09, -0.08], [0.09, -0.08, 0.09, 0.05],
  [0.18, 0.2, 0.18, -0.08], [0.18, -0.08, 0.29, -0.08], [0.29, -0.08, 0.29, 0.2], [0.38, 0.2, 0.38, -0.08], [0.38, 0.2, 0.46, 0.2], [0.38, 0.06, 0.45, 0.06], [0.38, -0.08, 0.46, -0.08],
  [0.63, 0.2, 0.54, 0.2], [0.54, 0.2, 0.54, 0.06], [0.54, 0.06, 0.63, 0.06], [0.63, 0.06, 0.63, -0.08], [0.63, -0.08, 0.54, -0.08], [-0.05, -0.2, -0.05, -0.32], [0.05, -0.2, 0.05, -0.32],
];
model('86e92c9d', 'Frumpzkeys', 'SA v1', 'body blue gold red teal', { teal: 'blue' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.1, 0.08, 1.2), 0);
  if (dist() < 0.05) { onKey(x, y, z, 0.74, 1.2, 1.04); h29League(x, y, z); if (z > 1.04) { let d = 9; for (const [a, b, c, e] of h29Letters) d = min(d, line(x, y, a, b, c, e, 0.026)); paint(d, 2); } }
  return dist();
}, { step: 0.9 });

/** Paints outlines [material, [u, v, …], …] in order on a flat picture. */
const h30Paint = (u, v, list) => { for (let i = 0; i < list.length; i += 2) paint(poly(u, v, list[i + 1]), list[i]); };

// --- Ritual Master: One Eyed Watcher ------------------------------------------------------------------
// A soft pillow of a key with a single deep bowl and an eyeball in it, painted all over by hand.
// Grin Creeper: slime running over a row of dripping teeth.

const h30Pillow = (x, y, z, ex, r) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.2, 1.14, 0.38, 0.24), hypot(x * 0.68, y * 0.68, z * 0.58) - 1.02, 0.2), 0);
  if (n > 0) {
    const p = x - ex, q = v - 0.36;
    carve(egg(p, q, n - 0.46, 0.4, 0.4, 0.3), 0.08, 0);
    add(ball(p, q, n - 0.24, r), 1);
  }
  return [v, n];
};
const h30Slime = [
  3, [-0.78, -0.3, -0.3, -0.24, 0.3, -0.3, 1, -0.3, 1, -0.86, -0.78, -0.88],
  4, [-0.3, 0.56, 0.12, 0.72, 0.2, 0.3, 0.26, -0.02, 0.3, -0.16, 0.14, -0.17, 0.08, -0.02, 0, -0.2, -0.12, -0.16, -0.16, 0.1],
  2, [-0.58, -0.38, -0.36, -0.24, -0.24, -0.22, -0.23, -0.08, -0.17, 0.04, -0.12, -0.13, -0.02, -0.18, 0.06, -0.04, 0.14, -0.17, 0.3, -0.17, 0.2, 0.1, 0.36, 0, 0.7, 0, 0.8, 0.12, 0.86, 0.26, 1, 0.2, 0.94, -0.1, 0.97, -0.3, 0.7, -0.3, 0.58, -0.33, 0.48, -0.22, 0.38, -0.22, 0.3, -0.32, 0.02, -0.38, -0.12, -0.3, -0.24, -0.32, -0.28, -0.44, -0.4, -0.47, -0.58, -0.42],
];
const h30Fangs = [-0.55, -0.58, 0.05, 0.05, -0.37, -0.57, 0.065, 0.055, -0.17, -0.52, 0.06, 0.12, 0.03, -0.53, 0.07, 0.11, 0.23, -0.52, 0.07, 0.1, 0.45, -0.49, 0.07, 0.09, 0.67, -0.51, 0.06, 0.08, 0.85, -0.5, 0.055, 0.1,
  -0.5, -0.76, 0.055, 0.075, -0.34, -0.74, 0.075, 0.09, -0.16, -0.73, 0.065, 0.08, 0.05, -0.75, 0.065, 0.085, 0.25, -0.72, 0.065, 0.085, 0.48, -0.73, 0.06, 0.07, 0.69, -0.74, 0.05, 0.065, 0.86, -0.72, 0.05, 0.065];
const h30Pale = [-0.78, 0.4, -0.7, 0.62, -0.52, 0.72, -0.3, 0.78, -0.18, 0.62, -0.06, 0.36, 0.1, 0.18, 0.4, 0, 0.7, 0.02, 0.84, 0.06, 0.86, -0.2, 0.78, -0.5, 0.56, -0.76, 0.28, -0.92, 0, -0.96, -0.3, -0.9, -0.58, -0.7, -0.78, -0.42, -0.86, -0.1, -0.86, 0.2];
const h30Lips = [-0.36, -0.47, -0.2, -0.36, -0.06, -0.39, 0.1, -0.36, 0.3, -0.5, 0.12, -0.58, -0.02, -0.6, -0.2, -0.55];

model('f0492aca', 'Ritual Master', 'One Eyed Watcher', 'body eye slime ink drip tooth pupil face hair line iris', { eye: 'body', slime: 'body', ink: 'body', drip: 'ink', tooth: 'eye', pupil: 'ink', face: 'body', hair: 'ink', line: 'hair', iris: 'line' }, (x, y, z) => {
  const [v, n] = h30Pillow(x, y, z, 0.42, 0.21);
  if (dist() < 0.05 && n > -0.3) {
    if (material() === 0) {
      paint(disc(x - 0.44, v - 0.38, 0.46, 0.48), 3);
      h30Paint(x, v, h30Slime);
      if (hypot(x - 0.42, v - 0.36) < 0.35) paint(-1, 3);
      for (let i = 0; i < h30Fangs.length; i += 4) paint(disc(x - h30Fangs[i], v - h30Fangs[i + 1], h30Fangs[i + 2], h30Fangs[i + 3]), 5);
      paint(disc(x + 0.74, v + 0.42, 0.055, 0.055), 2); paint(disc(x + 0.69, v + 0.58, 0.04, 0.04), 5);
    } else paint(ball(x - 0.42, v - 0.36, n - 0.46, 0.11), 6);
  }
  return dist();
}, { step: 0.8, shapes: {
  // Azami: a pale face with one tired eye, the other half of it under hair that winds into a whorl.
  azami: { step: 0.8, of: (name, at) => at === 1, map: (x, y, z) => {
    const [v, n] = h30Pillow(x, y, z, 0.4, 0.22);
    if (dist() < 0.05 && n > -0.35) {
      if (material() === 1) { paint(ball(x - 0.4, v - 0.36, n - 0.47, 0.095), 6); return dist(); }
      const t = hypot(x - 0.6, v - 0.58) / 0.13 - atan2(v - 0.58, x - 0.6) / (2 * PI);
      paint(poly(x, v, h30Pale), 7);
      if (v > 0.1 && x > 0.08 - 0.5 * (v - 0.2)) paint(-1, abs(t - round(t)) < 0.24 ? 9 : 8);
      paint(disc(x + 0.52, v - 0.36, 0.25, 0.25), 3);
      paint(disc(x + 0.53, v - 0.33, 0.16, 0.1), 10); paint(disc(x + 0.53, v - 0.34, 0.06, 0.075), 3);
      paint(abs(disc(x - 0.4, v - 0.34, 0.29, 0.29)) - 0.035, 3);
      paint(min(disc(x + 0.17, v + 0.17, 0.07, 0.05), disc(x - 0.05, v + 0.17, 0.07, 0.05), line(x, v, -0.28, 0.1, -0.29, -0.14, 0.02), line(x, v, 0.14, -0.04, 0.15, -0.16, 0.022)), 3);
      paint(poly(x, v, h30Lips), 3);
      paint(line(x, v, -0.1, -0.47, 0.1, -0.47, 0.022), 10);
    }
    return dist();
  } },
  // Tobi: an orange mask with one hole, and a dark line winding out of it to the edges.
  tobi: { step: 0.8, of: (name, at) => at === 2, map: (x, y, z) => {
    const [v, n] = h30Pillow(x, y, z, -0.4, 0.2);
    if (dist() < 0.05 && material() === 0 && n > -0.5) {
      const p = x + 0.4, q = v - 0.36, b = 0.8 * p - 0.7 * q + 0.32, c = p * p + q * q - 0.04;
      const t = (2 * c) / (b + sqrt(max(0, b * b + 1.43 * c))), w = t * 3.1 - atan2(q, p) / (2 * PI);
      paint(abs(w - round(w)) - 0.1 / (0.7 + 0.5 * t), 9);
    }
    return dist();
  } },
} });

// --- Ritual Master: Misc --------------------------------------------------------------------------------
// A drawer of one-offs. First the clear keys with a scrap of horror comic cast into the top.

const h30Cut = (list, ground, dome) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.09, 0.03), 0);
  if (dist() < 0.05) {
    onKey(x, y, z, 0.74);
    const low = min(abs(x), abs(y)), foot = dome ? 0.42 + 0.7 * low * low : 0.48 - 0.1 * x;
    if (z > foot && (!dome || hypot(x, y) < 0.94)) paint(-1, ground);
    if (dome) paint(max(abs(z - foot - 0.03) - 0.035, z - 0.9), 2);
    else if (face() === 4 && z > foot) paint(-1, list[0]);
    if (face() === 0 && (!dome || hypot(x, y) < 0.9)) h30Paint(across(), along(), list);
  }
  return dist();
};

// A hard man's face under a helmet, teeth bared.
const h30Brute = [
  2, [-0.18, 0.62, 0.7, 0.66, 0.7, 0.05, 0.56, 0.12, 0.56, 0.26, 0.47, 0.32, 0.26, 0.24, 0.12, 0.38, -0.06, 0.5, -0.16, 0.56],
  2, [-0.36, 0.6, -0.18, 0.6, -0.16, 0.45, -0.14, 0.35, -0.24, 0.38],
  2, [-0.54, 0.34, -0.48, 0.45, -0.34, 0.4, -0.22, 0.37, 0, 0.37, 0.12, 0.3, 0.22, 0.26, 0.06, 0.16, -0.04, 0.2, -0.12, 0.31, -0.26, 0.28, -0.44, 0.26],
  2, [-0.23, 0.1, -0.17, 0.13, -0.16, 0.05, -0.22, 0.03], 2, [-0.27, -0.03, -0.13, -0.07, 0.02, -0.03, 0.1, -0.02, 0.05, -0.12, -0.09, -0.15, -0.2, -0.11],
  2, [0.26, 0.02, 0.5, 0.06, 0.44, -0.18, 0.35, -0.39, 0.26, -0.41, 0.33, -0.18], 2, [-0.62, 0, -0.56, -0.14, -0.51, -0.3, -0.54, -0.38, -0.62, -0.3],
  2, [-0.38, -0.27, -0.18, -0.25, 0.04, -0.27, 0.25, -0.32, 0.25, -0.44, 0.4, -0.48, 0.4, -0.56, 0.06, -0.6, -0.26, -0.62, -0.42, -0.56, -0.38, -0.4],
  3, [-0.25, -0.33, 0.2, -0.36, 0.2, -0.47, -0.25, -0.49], 2, [-0.7, -0.52, -0.48, -0.58, -0.36, -0.7, -0.7, -0.7], 2, [0.48, -0.5, 0.7, -0.36, 0.7, -0.7, 0.28, -0.68],
];
// A crone in a hood, screaming, with white hair to both sides.
const h30Crone = [
  2, [-0.46, -0.2, -0.48, 0, -0.42, 0.25, -0.26, 0.48, -0.2, 0.53, 0.06, 0.51, 0.2, 0.45, 0.04, 0.45, -0.18, 0.47, -0.34, 0.22, -0.4, 0, -0.41, -0.2],
  2, [-0.7, -0.4, -0.48, -0.5, -0.36, -0.56, -0.26, -0.5, -0.24, -0.62, -0.32, -0.7, -0.7, -0.7], 2, [0.48, -0.62, 0.6, -0.54, 0.7, -0.7, 0.36, -0.7], 2, [0.04, 0.24, 0.22, 0.33, 0.36, 0.34, 0.38, 0.24, 0.26, 0.18, 0.2, 0.1],
  3, [-0.28, 0.17, -0.2, 0.18, -0.22, 0.1, -0.27, -0.14, -0.3, -0.36, -0.33, -0.7, -0.44, -0.7, -0.42, -0.47, -0.36, -0.19, -0.34, 0.08],
  4, [-0.21, 0.11, -0.06, 0.12, -0.04, -0.08, 0.06, 0.17, 0.18, 0.08, 0.29, 0.18, 0.33, 0.08, 0.31, -0.14, 0.28, -0.21, 0.22, -0.24, 0.12, -0.36, 0.08, -0.52, 0.1, -0.7, 0.04, -0.7, 0, -0.58, -0.08, -0.56, -0.18, -0.4, -0.24, -0.23, -0.28, -0.14, -0.21, 0],
  1, [-0.22, 0, -0.06, -0.02, 0.02, -0.1, 0.16, -0.03, 0.3, -0.08, 0.26, -0.14, 0.1, -0.13, 0.02, -0.15, -0.08, -0.12, -0.2, -0.08], 1, [-0.18, -0.26, -0.04, -0.28, 0.15, -0.28, 0.08, -0.43, 0, -0.55, -0.09, -0.54, -0.15, -0.38],
  3, [-0.13, 0.28, -0.04, 0.3, 0.06, 0.2, 0.07, 0.12, -0.04, -0.08, -0.08, -0.05, -0.07, 0.07, -0.11, 0.2], 3, [0.22, -0.25, 0.33, -0.23, 0.32, -0.45, 0.26, -0.7, 0.15, -0.7, 0.14, -0.49, 0.18, -0.34],
];
// A withered face with long white hair over a blue coat.
const h30Hag = [
  5, [-0.7, -0.5, -0.5, -0.5, -0.35, -0.56, -0.26, -0.7, -0.7, -0.7], 5, [0.13, -0.56, 0.26, -0.4, 0.52, -0.19, 0.7, -0.19, 0.7, -0.7, 0.13, -0.7],
  2, [0.02, 0.55, 0.22, 0.5, 0.37, 0.4, 0.46, 0.25, 0.53, -0.04, 0.59, -0.25, 0.53, -0.41, 0.35, -0.5, 0.26, -0.37, 0.22, -0.15, 0.15, 0.01, 0.15, 0.16, -0.31, 0.14, -0.37, -0.04, -0.4, -0.25, -0.5, -0.5, -0.62, -0.56, -0.55, -0.25, -0.46, 0.01, -0.44, 0.23, -0.35, 0.38, -0.2, 0.49],
  3, [0.12, 0.2, 0.32, 0.34, 0.45, 0.2, 0.44, 0.02, 0.4, -0.25, 0.26, -0.32, 0.2, -0.14, 0.15, 0.02],
  4, [-0.38, 0.1, -0.22, 0.2, -0.11, 0.2, 0.02, 0.07, 0.14, 0.05, 0.16, -0.14, 0.15, -0.36, 0.04, -0.54, -0.09, -0.56, -0.24, -0.5, -0.28, -0.3, -0.37, -0.19, -0.37, -0.06],
  1, [-0.38, 0.03, -0.22, -0.02, -0.21, -0.13, -0.34, -0.12], 1, [-0.09, -0.05, 0.15, 0.03, 0.15, -0.12, -0.05, -0.14], 2, [-0.32, -0.05, -0.24, -0.06, -0.25, -0.11, -0.31, -0.1], 2, [-0.03, -0.06, 0.1, -0.03, 0.1, -0.09, -0.02, -0.11],
  1, [-0.25, -0.22, -0.2, -0.3, 0.02, -0.28, -0.04, -0.33, -0.21, -0.35], 1, [-0.26, -0.36, -0.11, -0.34, 0.09, -0.34, 0.02, -0.46, -0.12, -0.48, -0.23, -0.44], 2, [-0.19, -0.37, 0.03, -0.37, 0, -0.42, -0.18, -0.43],
  4, [0.33, -0.05, 0.4, 0.01, 0.42, -0.08, 0.35, -0.15], 1, [-0.2, -0.57, 0.13, -0.53, 0.22, -0.46, 0.16, -0.7, -0.22, -0.7], 1, [0.28, -0.18, 0.36, -0.3, 0.32, -0.5, 0.24, -0.42],
];
// Dark blood running down over a pale jaw.
const h30Gore = [
  2, [-0.33, 0.02, -0.18, 0.04, 0.02, -0.12, 0.17, -0.21, 0.23, -0.5, 0.18, -0.7, -0.37, -0.7, -0.4, -0.33],
  1, [-0.31, 0, -0.24, 0, -0.25, -0.33, -0.29, -0.34], 1, [-0.08, -0.08, 0.02, -0.12, -0.02, -0.27, -0.07, -0.25], 1, [0.09, -0.14, 0.17, -0.2, 0.15, -0.3, 0.11, -0.28],
  1, [-0.36, -0.7, -0.33, -0.48, -0.27, -0.46, -0.26, -0.7], 1, [-0.19, -0.7, -0.2, -0.46, -0.14, -0.42, -0.12, -0.7], 1, [-0.03, -0.7, -0.03, -0.5, 0.03, -0.48, 0.04, -0.7], 1, [0.11, -0.7, 0.1, -0.46, 0.16, -0.42, 0.18, -0.7],
  1, [0.2, 0.02, 0.52, 0.06, 0.46, -0.4, 0.3, -0.5, 0.24, -0.2], 3, [-0.7, 0.3, -0.5, 0.28, -0.3, 0.42, -0.4, 0.2, -0.7, 0.14], 3, [-0.1, 0.36, 0.02, 0.6, 0.08, 0.4, 0.04, 0.24],
];
// A green ghost of a skull: two ring eyes, the right one running over the edge, a crooked nose, a row of teeth.
const h30Rings = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0.03), 0);
  if (dist() < 0.05) {
    if (z > 0.46) paint(-1, 1);
    if (y < 0.7) {
      const e = min(hypot(x + 0.31, y - 0.25), hypot(x > 0.7 ? 0.1 + (1.05 - z) : x - 0.64, y - 0.2));
      paint(max(e - 0.19, 0.075 - e, 0.55 - z), 2);
      if (z > 0.9) {
        paint(min(line(x, y, 0.12, 0.28, 0.06, -0.06, 0.045), line(x, y, 0.06, -0.06, -0.1, -0.36, 0.045)), 3);
        const u = every(x - 0.12, 4, 0.16);
        paint(min(max(abs(hypot(u, y + 0.6) - 0.08) - 0.03, -0.6 - y), max(abs(abs(u) - 0.08) - 0.03, abs(y + 0.64) - 0.05)), 2);
      }
    }
  }
  return dist();
};

// Watcher Variant: a smooth pillow, two long bowls and in each a ribbed iris with a knob in the middle.
const h30Variant = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.24, 1.14, 0.38, 0.28), hypot(x * 0.68, y * 0.68, z * 0.58) - 1.0, 0.24), 0);
  if (n > 0) {
    const p = ax - 0.43, q = v - 0.34, r = hypot(p, q);
    carve(smin(egg(p, q, n - 0.52, 0.34, 0.36, 0.38), egg(p + 0.03, v + 0.08, n - 0.5, 0.32, 0.56, 0.18), 0.12), 0.09, 0);
    // The iris: a cone of fine ribs round a knob with a hole in it.
    add(smax(r - 0.23, n - 0.27 + 0.3 * r, 0.04), 0);
    if (r < 0.23) { const a = (atan2(q, p) * 6) / PI; paint(max(0.1 - r, r - 0.215, abs(a - round(a)) - 0.25), 1); }
    melt(ball(p, q, n - 0.27, 0.085), 0.02, 0);
    paint(ball(p, q, n - 0.36, 0.045), 1);
  }
  return dist();
};

// Crystal Ball: a square of crumpled gold leaf with a glass dome on it, and an eye from a comic under the glass.
const h30Eye = [
  5, [-0.7, 0.3, -0.57, 0.42, -0.42, 0.42, -0.26, 0.33, -0.02, 0.32, -0.2, 0.25, -0.46, 0.25, -0.7, 0.14], 5, [0.35, 0.34, 0.6, 0.32, 0.68, 0.2, 0.5, 0.24],
  4, [-0.65, -0.24, -0.57, 0.01, -0.42, 0.07, -0.15, 0.1, 0.11, 0.12, 0.22, 0.05, 0.31, -0.22, 0.1, -0.24, -0.1, -0.22, -0.48, -0.24],
  5, [-0.56, -0.32, -0.3, -0.26, -0.1, -0.32, 0.33, -0.32, 0.44, -0.37, 0.22, -0.42, 0.02, -0.5, -0.3, -0.56, -0.46, -0.42], 3, [-0.38, -0.37, 0.02, -0.38, -0.09, -0.44, -0.33, -0.45],
  5, [-0.46, -0.7, -0.16, -0.58, 0.05, -0.53, -0.02, -0.62, -0.1, -0.72], 5, [0.1, -0.74, 0.15, -0.58, 0.33, -0.5, 0.54, -0.4, 0.44, -0.54, 0.24, -0.58, 0.18, -0.74],
];
const h30Orb = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.86, 0.12, 0, 0.8), 6);
  if (dist() < 0.08) swell(0.045 * (abs(sin((x + y) * 3 + z * 11 + 7 * noise(x * 2.4, y * 2.4, z * 3, 5))) - 0.6));
  if (z > 0.6) {
    add(egg(x, y, z - 0.86, 0.86, 0.86, 0.72), 3);
    if (material() === 3 && dist() < 0.05) {
      const v = y * 0.86 + (z - 1.3) * 0.5, u = x / 1.18, w = v / 1.18;
      h30Paint(u, w, h30Eye);
      paint(hypot(u + 0.12, w + 0.1) - 0.225, 3); paint(max(hypot(u + 0.13, w + 0.12) - 0.13, 0.075 - hypot(u + 0.11, w + 0.17), -0.22 - w), 7);
    }
  }
  return dist();
};

// Crystal Ball Mouth: the same ball, pearly, held in a ragged ring of gums with crooked teeth.
const h30Teeth = [-0.62, -0.72, 0.12, 0.17, -0.38, -0.82, 0.09, 0.1, -0.17, -0.86, 0.09, 0.12, 0.03, -0.9, 0.09, 0.12, 0.3, -0.84, 0.15, 0.24, 0.58, -0.78, 0.09, 0.12, 0.76, -0.66, 0.09, 0.15, 0.86, -0.28, 0.08, 0.1, 0.88, 0.1, 0.12, 0.17, 0.8, 0.5, 0.13, 0.2, 0.48, 0.82, 0.1, 0.13, 0.1, 0.88, 0.09, 0.11, -0.3, 0.86, 0.11, 0.16, -0.64, 0.7, 0.1, 0.13, -0.84, 0.36, 0.1, 0.13, -0.88, -0.02, 0.1, 0.14, -0.86, -0.36, 0.14, 0.2];
const h30Maw = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.88, 0.1, 0, 0.62), 3);
  if (dist() > 1.4) return dist() - 1.2;
  if (dist() < 0.06 && z < 0.5) swell(0.03 * (noise(x * 9, y * 9, z * 9, 2) - 0.5));
  const s = square(x, y), w = noise(x * 5, y * 5, 1, 4) - 0.5;
  melt(smax(max(s - 0.98 - 0.12 * w, 0.62 - s), abs(z - 0.66 - 0.12 * w) - 0.11, 0.08), 0.03, 5);
  add(egg(x, y, z - 0.98, 0.76, 0.76, 0.74), 6);
  if (material() === 6 && dist() < 0.05) swell(0.09 * (noise(x * 2.4 + 3, y * 2.4, z * 2.4, 8) - 0.5));
  if (z > 0.55) for (let i = 0; i < h30Teeth.length; i += 4) add(egg(x - h30Teeth[i], y - h30Teeth[i + 1], z - 0.8 - h30Teeth[i + 3] * 0.5, h30Teeth[i + 2], h30Teeth[i + 2], h30Teeth[i + 3]), 4);
  return dist();
};

model('ddbd03a7', 'Ritual Master', 'Misc', 'body p1 p2 p3 p4 p5 p6 p7 helm jaw eye tooth hair ear rivet slot bowl rim', { p1: 'body', p2: 'body', p3: 'body', p4: 'body', p5: 'body', p6: 'body', p7: 'body', helm: 'body', jaw: 'body', hair: 'body', ear: 'body', rivet: 'helm', bowl: 'body', eye: 'body', rim: 'body' }, h30Cut(h30Brute, 1, false), {
  step: 0.8, defaults: { slot: '#17151a' }, shapes: {
    crone: { step: 0.8, of: (name, at) => at === 1, map: h30Cut(h30Crone, 1, true) },
    rings: { step: 0.8, of: (name, at) => at === 2, map: h30Rings },
    gore: { step: 0.8, of: (name, at) => at === 3, map: h30Cut(h30Gore, 1, false) },
    hag: { step: 0.8, of: (name, at) => at === 4, map: h30Cut(h30Hag, 1, true) },
    halfhelm: borrow('kfe0ce7be', (name, at) => at === 5),
    variant: { step: 0.7, of: (name, at) => at === 6, map: h30Variant },
    orb: { step: 0.6, of: (name, at) => at === 7, map: h30Orb },
    maw: { step: 0.65, of: (name, at) => at === 8, map: h30Maw },
    crayon: borrow('kf6a189e9', (name, at) => at === 9),
  },
});

// --- Suited Up Keycaps: Aviator ----------------------------------------------------------------------------
// The head of a smiling flyer: leather cap with goggles pushed up on it, ear flaps, a scarf
// blowing out behind and the collar of a jacket.

model('64bb2808', 'Suited Up Keycaps', 'Aviator', 'body face hat goggle lens scarf collar eye', { face: 'body', hat: 'body', goggle: 'body', lens: 'goggle', scarf: 'body', collar: 'body', eye: 'face' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.16, 0, 0.32), 6);
  if (dist() < 0.06) swell(0.05 * noise(x * 3, y * 3, z * 4, 2) - 0.02);
  if (z > 1.95) return max(0.1, z - 1.85);
  // Scarf: loose folds from the nape down to the back corners.
  melt(egg(ax - 0.4, y - 0.4, z - 0.42, 0.56, 0.52, 0.62), 0.1, 5);
  if (material() === 5 && dist() < 0.07) swell(0.05 * sin(ax * 8 + z * 5 + 5 * noise(x * 2, y * 2, z * 2, 3)));
  // Head: a face leaning back a little, u up it and m out of it.
  const a = 0.94, b = 0.34, Y = y + 0.12, Z = z - 1.0, u = Z * a + Y * b, m = Z * b - Y * a;
  add(egg(x, u - 0.1, m + 0.02, 0.78, 0.76, 0.76), 2);
  melt(egg(ax - 0.62, u + 0.3, m - 0.04, 0.17, 0.42, 0.32), 0.06, 2);
  add(egg(x, u + 0.2, m - 0.24, 0.6, 0.7, 0.5), 1);
  if (m > 0) {
    melt(egg(ax - 0.33, u + 0.26, m - 0.56, 0.18, 0.15, 0.15), 0.1, 1);
    // Brows, eyes with heavy lids, nose.
    carve(egg(ax - 0.27, u - 0.0, m - 0.82, 0.18, 0.1, 0.16), 0.07, 1);
    add(egg(ax - 0.27, u + 0.01, m - 0.63, 0.13, 0.065, 0.08), 7);
    melt(limb(ax, u, m, 0.1, 0.13, 0.75, 0.44, 0.13, 0.6, 0.045, 0.035), 0.04, 1);
    melt(limb(x, u, m, 0, 0.12, 0.74, 0, -0.18, 0.84, 0.06, 0.09), 0.06, 1);
    melt(egg(ax - 0.08, u + 0.2, m - 0.77, 0.06, 0.05, 0.06), 0.03, 1);
    // A wide smile, and the chin.
    melt(egg(x, u + 0.42, m - 0.64, 0.3, 0.15, 0.14), 0.06, 1);
    carve(tube(ax, u, m, [0, -0.43, 0.8, 0.028, 0.16, -0.4, 0.76, 0.028, 0.32, -0.29, 0.64, 0.022]), 0.03, 7);
    melt(egg(x, u + 0.68, m - 0.56, 0.18, 0.13, 0.14), 0.08, 1);
    // Goggles pushed up on the brow, with their strap.
    const p = ax - 0.31, q = u - 0.42, w = m - 0.62 + 0.45 * p + 0.5 * q;
    add(smax(disc(p, q, 0.28, 0.21), abs(w) - 0.12, 0.06), 3);
    carve(egg(p, q, w - 0.16, 0.2, 0.14, 0.12), 0.02, 4);
    melt(egg(p, q, w - 0.03, 0.17, 0.12, 0.08), 0.02, 4);
  }
  if (abs(u - 0.42) < 0.2 && m < 0.6) raise(abs(u - 0.42) - 0.06, 0.05, 3, 0.03);
  // The points of the collar.
  if (y < 0.2) {
    add(limb(ax, y, z, 0.78, -0.1, 0.5, 0.12, -0.84, 0.3, 0.2, 0.16), 6);
    add(limb(ax, y, z, 0.84, -0.3, 0.26, 0.3, -0.92, 0.14, 0.14, 0.12), 6);
    if (z < 0.5 && dist() < 0.05) swell(0.03 * sin(ax * 9 - z * 12 + 3 * noise(x * 3, y * 3, z * 3, 4)));
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- Suited Up Keycaps: Miscreant -----------------------------------------------------------------------------
// A small hooded skull with its bony hands laid together in its sleeves.

model('23f71d4f', 'Suited Up Keycaps', 'Miscreant', 'body hood skull socket hand gap', { hood: 'body', skull: 'body', socket: 'body', hand: 'skull', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.08, 1.22, 0.2, 0.08), 0);
  if (n > -0.1) {
    // The hood: a fat roll round a hollow.
    const q = rect(x, v - 0.3, 0.7, 0.62, 0.36) + 0.12 * smooth(0.3, 1, v) * (1 - ax);
    paint(q, 5);
    add(hypot(q, n - 0.26) - 0.165, 1);
    // Skull: a high dome, cheekbones that flare out and down, upper jaw with its teeth.
    add(egg(x, v - 0.46, n - 0.16, 0.56, 0.42, 0.4), 2);
    melt(limb(ax, v, n, 0.2, 0.12, 0.38, 0.52, -0.02, 0.32, 0.15, 0.12), 0.08, 2);
    melt(limb(ax, v, n, 0.52, 0.06, 0.32, 0.54, -0.18, 0.32, 0.11, 0.09), 0.05, 2);
    melt(box(x, v + 0.02, n - 0.36, 0.26, 0.16, 0.16, 0.08), 0.06, 2);
    const p = ax - 0.31, s = v - 0.2 - 0.42 * p;
    carve(max(disc(p, s + 0.03, 0.19, 0.12), 0.34 - n), 0.02, 3);
    carve(max(poly(ax, v, [0, 0.15, 0.06, 0.03, 0, 0.05]), 0.4 - n), 0.02, 3);
    const t = every(x, 5, 0.11);
    add(box(t, v + 0.16, n - 0.46, 0.05, 0.08, 0.06, 0.03), 2);
    // Sleeves and hands.
    add(limb(ax, v, n, 0.74, -0.64, 0.14, 0.3, -0.76, 0.34, 0.19, 0.2), 1);
    carve(egg(ax - 0.14, v + 0.7, n - 0.5, 0.12, 0.13, 0.12), 0.03, 1);
    add(limb(ax, v, n, 0.14, -0.76, 0.42, 0.07, -0.42, 0.56, 0.12, 0.07), 4);
    melt(limb(ax, v, n, 0.16, -0.62, 0.54, 0.2, -0.46, 0.54, 0.05, 0.04), 0.03, 4);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- Tech. Stoned. Amish.: Tool of the Trade V2 ------------------------------------------------------------------
// A plain key with a water pipe inlaid in the top, and a cloud of smoke with an opal caught in it.

const h30Pipe = [
  2, [-1, 0.27, -0.81, 0.37, -0.66, 0.37, -0.53, 0.17, -0.41, -0.02, -0.22, -0.13, -0.09, -0.19, 0.16, -0.22, 0.34, -0.33, 0.46, -0.49, 0.41, -0.71, 0.22, -0.89, -0.06, -0.98, -0.37, -0.98, -0.62, -0.89, -0.7, -0.71, -0.66, -0.42, -0.69, -0.17, -0.84, 0.01, -1, 0.14],
  2, [-0.09, 0.01, -0.03, 0.08, 0.19, 0.04, 0.31, -0.05, 0.28, -0.17, 0.09, -0.16, 0.06, -0.24, -0.09, -0.2, -0.06, -0.08],
  3, [-1, 0.7, -0.75, 0.76, -0.59, 0.89, -0.25, 0.95, 0.31, 0.97, 0.75, 0.98, 1, 0.92, 1, 0.39, 0.78, 0.36, 0.66, 0.14, 0.38, 0.08, 0.22, 0.14, 0.28, 0.22, 0.19, 0.29, -0.25, 0.29, -0.44, 0.37, -0.44, 0.45, -0.69, 0.51, -1, 0.5],
  4, [-0.12, 0.68, 0.03, 0.76, 0.19, 0.82, 0.34, 0.89, 0.44, 0.79, 0.56, 0.73, 0.5, 0.61, 0.38, 0.54, 0.25, 0.64, -0.06, 0.64],
  5, [0.18, 0.92, 0.36, 0.94, 0.38, 0.84, 0.2, 0.82], 5, [0.36, 0.66, 0.5, 0.66, 0.48, 0.55, 0.36, 0.56], 6, [0.3, 0.84, 0.54, 0.78, 0.52, 0.66, 0.34, 0.68, 0.2, 0.76],
];
model('2ff5247e', 'Tech. Stoned. Amish.', 'Tool of the Trade V2', 'body key mark smoke opal fire glint', { key: 'body', smoke: 'mark', opal: 'smoke', fire: 'opal', glint: 'opal' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.05, 0, 0.9), 1);
  if (z > 0.8 && dist() < 0.05) {
    h30Paint(x / 0.74, (y - 0.04) / 0.74, h30Pipe);
    swell(material() > 1 ? 0.012 : 0);
  }
  return dist();
}, { step: 0.8 });

// --- Vice Caps: Clint -----------------------------------------------------------------------------------------------
// A scowling ape in a hooded top, beard all round his jaw and the stub of a cigar in the corner of his mouth.

const h30Hood = [-0.86, -0.86, -0.84, -0.3, -0.78, 0.36, -0.54, 0.76, -0.14, 0.94, 0.4, 0.88, 0.76, 0.52, 0.84, -0.2, 0.86, -0.86];
model('adab6c1a', 'Vice Caps', 'Clint', 'body hood face hair eye cigar ash', { hood: 'body', eye: 'face', ash: 'cigar' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.08, 1.16, 0.14, 0.08), 0);
  if (n > -0.3) {
    const q = poly(x, v, h30Hood);
    paint(max(q, -0.1 - n), 1);
    add(smax(abs(q) - 0.12, abs(n - 0.14) - 0.24, 0.14), 1);
    // Two seams in the hood.
    carve(min(line(x, v, -0.9, 0.72, -0.5, 0.5, 0.02), line(x, v, 0.12, 1.1, 0.06, 0.7, 0.02)) + max(0, q - 0.13, -0.04 - n), 0.04, 1);
    // Beard and whiskers, combed outwards.
    let h = egg(x, v + 0.36, n - 0.14, 0.78, 0.54, 0.4);
    if (h < 0.1) h -= 0.035 * sin(atan2(x, v) * 24 + 4 * noise(x * 3, v * 3, n * 3, 2)) + 0.02;
    add(h, 3);
    // Skull and the long muzzle.
    add(egg(x, v - 0.26, n - 0.18, 0.72, 0.58, 0.4), 2);
    melt(egg(x, v + 0.3, n - 0.42, 0.52, 0.42, 0.4), 0.16, 2);
    // Brow: a frown in two thick rolls that meet over the nose, a crease up the middle of the forehead.
    melt(tube(ax, v, n, [0.05, 0.3, 0.66, 0.1, 0.32, 0.46, 0.58, 0.13, 0.58, 0.36, 0.36, 0.1]), 0.09, 2);
    melt(egg(ax - 0.24, v - 0.62, n - 0.46, 0.2, 0.13, 0.12), 0.08, 2);
    carve(line(x, v, 0, 0.42, 0, 0.72, 0.02) + max(0, 0.4 - n), 0.06, 2);
    carve(egg(ax - 0.33, v - 0.24, n - 0.64, 0.18, 0.08, 0.14), 0.05, 2);
    add(ball(ax - 0.31, v - 0.23, n - 0.5, 0.085), 4);
    melt(tube(ax, v, n, [0.16, 0.14, 0.58, 0.045, 0.34, 0.09, 0.58, 0.06, 0.54, 0.18, 0.42, 0.05]), 0.05, 2);
    // Broad nose with a fold down each side, mouth pulled down at the corners.
    melt(limb(x, v, n, 0, 0.34, 0.64, 0, 0.06, 0.78, 0.09, 0.12), 0.08, 2);
    melt(egg(ax - 0.13, v - 0.01, n - 0.76, 0.12, 0.09, 0.1), 0.05, 2);
    carve(ball(ax - 0.1, v + 0.06, n - 0.86, 0.05), 0.03, 2);
    carve(tube(ax, v, n, [0.24, 0, 0.74, 0.02, 0.4, -0.2, 0.66, 0.025, 0.46, -0.4, 0.54, 0.02]), 0.05, 2);
    carve(tube(ax, v, n, [0, -0.38, 0.88, 0.028, 0.2, -0.42, 0.8, 0.03, 0.4, -0.58, 0.6, 0.03]), 0.04, 2);
    melt(egg(x, v + 0.6, n - 0.6, 0.26, 0.12, 0.16), 0.05, 2);
    // The cigar.
    add(limb(x, v, n, -0.18, -0.44, 0.76, -0.32, -0.56, 0.98, 0.085), 5);
    paint(limb(x, v, n, -0.31, -0.55, 0.96, -0.4, -0.64, 1.08, 0.12), 6);
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- Vice Caps: Hunk ---------------------------------------------------------------------------------------------------
// A broad chest in a tight T-shirt: no head, only a bit of neck in the collar, and creases across the belly.

model('3853518e', 'Vice Caps', 'Hunk', 'body skin collar', { skin: 'body', collar: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.84, 0.26, 0, 1.12), hypot(x * 0.72, y * 0.72, z * 0.62) - 1.0, 0.2), 0);
  if (z > 0.3) {
    melt(egg(ax - 0.38, y - 0.16, z - 0.86, 0.42, 0.44, 0.36), 0.14, 0);
    const r = hypot(x * 0.86, y - 0.92, (z - 1.14) * 0.9) - 0.06;
    carve(r - 0.38, 0.03, 1);
    melt(hypot(r - 0.44, (dist() + 0.01) * 0.9) - 0.05, 0.03, 2);
    // Neck and collarbones down in the opening.
    add(smax(min(egg(ax - 0.15, y - 0.68, z - 0.76, 0.17, 0.2, 0.16), egg(x, y - 0.74, z - 0.68, 0.36, 0.2, 0.2)), r - 0.4, 0.03), 1);
    if (material() === 0 && dist() < 0.07 && y < 0.1) {
      const w = y + 0.12 * sin(x * 4 + 1) + 0.1 * noise(x * 2, y * 5, 1, 3);
      swell(0.024 * sin(w * 27) * smooth(0.55, 0.15, abs(x + 0.12 * sin(y * 9))) * smooth(0.46, 0.3, abs(y + 0.32)));
    }
  }
  return dist();
}, { step: 0.7 });

// --- Wildstory Caps: WIP ---------------------------------------------------------------------------------------------------
// Clay on the workbench: a sleeping face with pursed lips, looking out of a hood with long hanging ears.

/** Closed eyes, a short nose, lips pushed out to a kiss, on a face whose front lies at n = m. */
const h30Sleeper = (x, ax, u, n, m) => {
  melt(limb(ax, u, n, 0.06, 0.3, m + 0.03, 0.42, 0.3, m - 0.08, 0.06, 0.05), 0.06, 0);
  carve(egg(ax - 0.25, u - 0.12, n - m - 0.1, 0.2, 0.15, 0.12), 0.06, 0);
  melt(egg(ax - 0.25, u - 0.12, n - m + 0.06, 0.17, 0.12, 0.12), 0.02, 0);
  carve(tube(ax, u, n, [0.1, 0.07, m + 0.05, 0.016, 0.25, 0.02, m + 0.06, 0.018, 0.4, 0.08, m, 0.016]), 0.02, 0);
  melt(limb(x, u, n, 0, 0.22, m + 0.05, 0, -0.06, m + 0.15, 0.06, 0.08), 0.05, 0);
  melt(egg(ax - 0.07, u + 0.08, n - m - 0.08, 0.06, 0.05, 0.06), 0.02, 0);
  carve(ball(ax - 0.05, u + 0.13, n - m - 0.14, 0.03), 0.02, 0);
  melt(egg(x, u + 0.27, n - m - 0.08, 0.14, 0.075, 0.1), 0.02, 0);
  melt(egg(x, u + 0.4, n - m - 0.07, 0.12, 0.07, 0.1), 0.02, 0);
  carve(max(disc(x, u + 0.335, 0.05, 0.025), m + 0.08 - n), 0.02, 0);
};
const h30Heart = [0, 0.88, 0.4, 0.84, 0.56, 0.5, 0.54, -0.1, 0.4, -0.48, 0.1, -0.8, 0, -0.84, -0.1, -0.8, -0.1, 0.88];
model('80f70f94', 'Wildstory Caps', 'WIP', 'body ear eye', { ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.08, 1.0, -0.06, 0.06), 0);
  if (n > -0.4) {
    // Face with a pointed chin, the edge of the hood round it and two swellings over the brow.
    const o = poly(ax, v, h30Heart);
    melt(smax(o - 0.04, n - 0.3 + 0.5 * x * x, 0.1), 0.04, 0);
    melt(hypot(o - 0.06, n - 0.14) - 0.075, 0.03, 0);
    melt(smax(o + 0.08, n - 0.44 + 0.9 * x * x, 0.16), 0.03, 0);
    h30Sleeper(x, ax, v, n, 0.36);
    melt(egg(ax - 0.21, v - 0.56, n - 0.36, 0.25, 0.24, 0.2), 0.02, 0);
    add(tube(ax, v, n, [0.1, 0.96, 0.12, 0.08, 0.5, 0.94, 0.16, 0.12, 0.84, 0.5, 0.16, 0.12, 1.0, -0.1, 0.12, 0.12, 1.04, -0.66, 0.12, 0.12, 1.02, -0.86, 0.14, 0.09]), 1);
    if (dist() < 0.05) swell(0.02 * (noise(x * 7, v * 5, n * 7, 3) - 0.5));
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#2a2a2e' }, shapes: {
  // WIP 2: the same face lower down on a rough block, under the snout of a bear with two beads for eyes.
  bear: { step: 0.65, of: (name, at) => at > 0, map: (x, y, z) => {
    const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    add(wedge(x, y, z, 0.88, 0.16, 1.44, 0.3, 0.16), 0);
    if (dist() < 0.07) swell(0.075 * (noise(x * 3, y * 3, z * 9, 5) - 0.5) * smooth(0.5, 0.2, n));
    if (n > -0.3) {
      melt(egg(x, v + 0.24, n - 0.2, 0.56, 0.62, 0.42), 0.05, 0);
      melt(tube(ax, v, n, [0.3, 0.44, 0.4, 0.12, 0.62, 0.1, 0.3, 0.13, 0.62, -0.4, 0.24, 0.13, 0.5, -0.86, 0.2, 0.12]), 0.05, 0);
      if (ax > 0.45 && dist() < 0.05) swell(0.025 * sin(ax * 34 + 3 * noise(x * 2, v * 2, n, 4)));
      h30Sleeper(x, ax, v + 0.24, n, 0.52);
      melt(egg(ax - 0.23, v - 0.42, n - 0.44, 0.3, 0.27, 0.27), 0.03, 0);
      melt(egg(x, v - 0.72, n - 0.26, 0.5, 0.36, 0.28), 0.1, 0);
      add(ball(ax - 0.24, v - 0.82, n - 0.5, 0.095), 2);
    }
    return max(dist(), -z);
  } },
} });

// --- BoomSnap Caps: Apollo Keymand Module ---------------------------------------------------------------------------------------
// A command module made of clay: a wide blunt cone with a round hatch, panels and bolts, a ring of
// thrusters round its neck and a saucer on top.

model('a75a8c48', 'BoomSnap Caps', 'Apollo Keymand Module', 'body hatch panel ring dish hole', { hatch: 'body', panel: 'hatch', ring: 'body', dish: 'ring', hole: 'ring' }, (x, y, z) => {
  const R = hypot(x, y), ax = abs(x);
  begin();
  add(smax((R - 1.08 + 0.47 * z) * 0.9, max(-z, z - 1.12), 0.16), 0);
  if (z < 1.2 && dist() < 0.15) {
    const q = z - 0.68;
    if (y < 0 && ax < -y * 1.4) {
      raise(max(ax - 0.36 + 0.14 * q, abs(q) - 0.3) - 0.02, 0.05, 1, 0.04);
      raise(abs(hypot(x, q) - 0.21) - 0.035, 0.09, 1, 0.03);
      raise(hypot(x, z - 0.22) - 0.075, 0.06, 2, 0.05);
      raise(min(line(ax, z, 0.2, 0.14, 0.24, 0.3, 0.035), line(ax, z, 0.24, 0.3, 0.14, 0.32, 0.03)), 0.04, 2, 0.03);
      sink(hypot(ax - 0.05, z - 0.08) - 0.03, 0.04, 2, 0.02);
      sink(abs(rect(ax - 0.62, z - 0.36, 0.08, 0.09)) - 0.016, 0.03, 0, 0.02);
      sink(rect(ax - 0.52, z - 0.84, 0.05, 0.1), 0.04, 2, 0.02);
    } else {
      // Plain panels on the other three sides.
      const u = abs(ax > abs(y) ? y : x);
      sink(abs(rect(u - 0.34, z - 0.36, 0.09, 0.1)) - 0.016, 0.03, 0, 0.02);
      raise(rect(u, z - 0.72, 0.16, 0.12, 0.03), 0.04, 2, 0.03);
    }
  }
  if (z > 0.9) {
    add(slab(R - 0.32, z, 1.0, 1.66, 0.04), 3);
    // Four thrusters like buttons with a dent, and a small plate with two holes between them.
    const s = PI / 2, a0 = atan2(y, x), a = a0 - s * floor(a0 / s) - s / 2, p = R * cos(a) - 0.6, q = R * sin(a), w = z - 1.36;
    add(hypot(hypot(q, w) - 0.16, p) - 0.12, 3);
    add(egg(p + 0.1, q, w, 0.12, 0.2, 0.2), 3);
    paint(ball(p - 0.05, q, w, 0.09), 5);
    const b = a0 - s * round(a0 / s), c = R * cos(b) - 0.44, d = R * sin(b);
    add(box(c, d, z - 1.3, 0.13, 0.2, 0.16, 0.05), 3);
    carve(egg(c - 0.13, abs(d) - 0.065, z - 1.32, 0.06, 0.035, 0.05), 0.01, 5);
    // The saucer.
    add(egg(x, y, z - 1.74, 0.66, 0.66, 0.12), 4);
    melt(hypot(R - 0.58, z - 1.76) - 0.08, 0.05, 4);
  }
  return dist();
}, { step: 0.6, defaults: { hole: '#22262c' } });

// --- 8o8keys: 8bit ------------------------------------------------------------------------------------------------------------------
// A key built from eight by eight columns, every one a pixel of a picture. First a purple one with a P.

const h30Tiles = (rows) => (x, y, z) => {
  const i = clamp(floor(x / 0.24 + 4), 0, 7), j = clamp(floor(4 - y / 0.24), 0, 7);
  begin();
  add(slab(rect(x, y, 0.96, 0.96, 0.05), z, 0, 0.94, 0.05), +rows[j][i]);
  if (dist() < 0.06) {
    const g = min(abs(x) < 0.9 ? abs(x - 0.24 * round(x / 0.24)) : 9, abs(y) < 0.9 ? abs(y - 0.24 * round(y / 0.24)) : 9);
    paint(g - 0.017, 7);
  }
  return dist();
};
model('c7493ce8', '8o8keys', '8bit', 'body one two three four five six seam', { seam: 'body', one: 'body', two: 'body', three: 'body', four: 'body', five: 'body', six: 'body' }, h30Tiles(['01111100', '01111110', '01100010', '01100010', '01111100', '01100000', '01100000', '01100000']), {
  step: 0.7, shapes: {
    // A green monster's head, some of its pixels white, olive or dark.
    creeper: { step: 0.7, of: (name, at) => at === 1, map: h30Tiles(['01020310', '00303031', '04433442', '64510542', '20314600', '20455460', '06555501', '00403401']) },
    // The alien out of an old arcade game.
    invader: { step: 0.7, of: (name, at) => at === 2, map: h30Tiles(['01000010', '00100100', '01111110', '11011011', '11111111', '01111110', '01000010', '00100100']) },
  },
});

// --- 8o8keys: Half HP ------------------------------------------------------------------------------------------------------------------
// A clear key with half a heart floating in it.

const h30Half = [0, 0.4, 0.1, 0.56, 0.28, 0.6, 0.45, 0.52, 0.52, 0.34, 0.48, 0.12, 0.34, -0.14, 0.2, -0.36, 0.1, -0.5, 0.02, -0.44, -0.02, -0.2, -0.03, 0.14];
const h30Blank = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.08, 0.06), 0);
  if (z > 0.8 && dist() < 0.06) { const h = poly(x, y - 0.02, h30Half); paint(h - 0.03, 2); paint(h, 1); }
  return dist();
};
model('17c9b8fe', '8o8keys', 'Half HP', 'body heart edge core stem', { heart: 'body', edge: 'heart', core: 'body', stem: 'body' }, h30Blank, {
  step: 0.8, shapes: {
    // Love Me Not: the half heart is the last petal of a daisy; its stem runs down the front.
    daisy: { step: 0.8, of: (name, at) => at === 1, map: (x, y, z) => {
      h30Blank(x, y, z);
      if (dist() < 0.06) {
        if (z > 0.8) paint(min(disc(x + 0.04, y + 0.43, 0.2, 0.17), disc(x + 0.08, y + 0.6, 0.22, 0.15)), 3);
        else if (y < 0) paint(line(x, z, 0.02, 0.8, -0.08, 0.42, 0.05), 4);
      }
      return dist();
    } },
  },
});

// --- AsianJoyCo: Black Sesame Roll ----------------------------------------------------------------------------------------------------
// A round bamboo steamer with a metal band inside, and three glossy black sesame rolls piled up in it.

const h30Steamer = (x, y, z) => {
  const q = hypot(x, y) - 1.03;
  add(slab(q, z, 0, 0.84, 0.05), 0);
  if (q > -0.12 && dist() < 0.05) swell(0.013 * sin(z * 40 + 5 * noise(x * 1.4, y * 1.4, z * 3, 2)) * smooth(0.8, 0.66, z) - 0.03 * clamp(1 - abs(z - 0.24) / 0.035));
  carve(slab(q + 0.1, z, 0.72, 2, 0.02), 0.02, 2);
  if (z < 0.78 && q < -0.1) paint(max(0.088 - abs(y - 0.23 * round(y / 0.23)), 0.6 - z), 3);
  add(slab(abs(q + 0.12) - 0.05, z, 0.6, 0.9, 0.035), 1);
};
const h30Roll = (x, y, z, cx, cy, cz, turn, l) => {
  const c = cos(turn), s = sin(turn), X = x - cx, Y = y - cy, p = X * c + Y * s, q = Y * c - X * s, w = z - cz;
  const d = smax(disc(q, w, 0.29, 0.21), abs(p) - l, 0.05);
  add(d, 4);
  if (d < 0.05 && abs(p) > l - 0.06) carve(coil(q * 0.74, w, 0, 0.21, 2, 0.022, 0.1), 0.02, 5);
  // The loose end of the sheet lies along the roll.
  if (d < 0.05) carve(max(hypot(q + 0.2, w - 0.13) - 0.025, abs(p) - l), 0.03, 5);
};
model('6b55eaf', 'AsianJoyCo', 'Black Sesame Roll |', 'body ring slat gap roll fold', { slat: 'body', fold: 'roll' }, (x, y, z) => {
  begin();
  h30Steamer(x, y, z);
  if (z > 0.5) {
    h30Roll(x, y, z, 0, -0.3, 0.96, 0.06, 0.62);
    h30Roll(x, y, z, 0.04, 0.3, 0.96, -0.08, 0.6);
    h30Roll(x, y, z, -0.04, 0.02, 1.34, -0.22, 0.58);
  }
  return dist();
}, { step: 0.7, name: 'Black Sesame Roll' });

// --- AsianJoyCo: Almond Cookie --------------------------------------------------------------------------------------------------------
// A baked cookie in the same steamer, a curling flower pressed into it and one almond on top.

model('d8d09b99', 'AsianJoyCo', 'Almond Cookie |', 'body ring slat gap cookie ridge nut', { slat: 'body', ridge: 'cookie' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  h30Steamer(x, y, z);
  if (z > 0.5) {
    add(smax(egg(x, y, z - 0.8, 0.82, 0.82, 0.5), 0.72 - z, 0.05), 4);
    if (z > 0.95 && dist() < 0.1) {
      const v = y + 0.12;
      // Rings like an open mouth, petals fanning out over it, notches along the lower edge.
      let d = min(abs(disc(x, v, 0.2, 0.08)) - 0.03, abs(disc(x, v + 0.02, 0.42, 0.21)) - 0.032);
      d = min(d, abs(hypot(ax - 0.34, y - 0.26) - 0.13) - 0.032, line(ax, y, 0.08, 0.14, 0.5, 0.06, 0.032), line(ax, y, 0.5, 0.06, 0.6, -0.16, 0.032));
      d = min(d, line(ax, y, 0.06, 0.24, 0.16, 0.56, 0.032));
      const a = atan2(x, -y), s = 0.36, b = a - s * round(a / s), r = hypot(x, y);
      if (abs(a) < 1.5) d = min(d, line(r * sin(b), r * cos(b), 0, 0.48, 0, 0.64, 0.032));
      raise(d, 0.05, 5, 0.04);
    }
    add(egg(x - 0.02, y - 0.36, z - 1.24, 0.09, 0.15, 0.07), 6);
  }
  return dist();
}, { step: 0.7, name: 'Almond Cookie' });

// --- theboxkeycap: One Piece Series ---------------------------------------------------------------------
// Hats and ship figureheads cast in clear resin. Each stands in the colored lower half of its key, with a low rim round it.

const h32Foot = (x, y, z, h = 0.5) => {
  begin();
  add(cap(x, y, z, 0.86, 0.12, 0, h), 0);
  if (z > h - 0.25) carve(max(rect(x, y - 0.03, 0.75, 0.75, 0.2), h - 0.07 - z), 0.05, 0);
};

/** A flat round brim of radius r at height h, its sides turned up by `up` and its front and back turned down by `dip`. */
const h32Brim = (x, y, z, r, h, up, dip, m, thick = 0.05) => {
  const q = z - h - up * x * x + dip * y * y;
  add(smax(hypot(x, y) - r, abs(q) - thick, 0.06) * 0.85, m);
};

/** A skull over crossed bones, k high, in the plane (u, w). */
const h32Skull = (u, w, k) => {
  const a = abs(u) / k, b = w / k;
  return min(disc(a, b - 0.16, 0.24, 0.22), rect(a, b + 0.06, 0.13, 0.1, 0.04), line(a, b, 0, -0.16, 0.42, -0.42, 0.055), line(a, b, 0, -0.16, 0.42, 0.06, 0.055), disc(a - 0.44, b + 0.43, 0.085), disc(a - 0.44, b - 0.07, 0.085)) * k;
};

// Luffy's: a straw hat with a red ribbon.
const h32Straw = (x, y, z) => {
  h32Foot(x, y, z);
  if (z < 0.35) return dist();
  const r = hypot(x, y - 0.02);
  h32Brim(x, y - 0.02, z, 0.86, 0.68, -0.12, 0.12, 3, 0.045);
  add(max(r - 0.55, abs(z - 0.55) - 0.12), 3);
  const c = egg(x, y - 0.02, z - 0.72, 0.6, 0.6, 0.68);
  add(smax(c, 0.64 - z, 0.03), 1);
  if (dist() < 0.05 && material() !== 0) swell(0.007 * (material() === 1 ? sin(z * 60) : sin(r * 60)));
  add(smax(c - 0.03, abs(z - 0.79) - 0.085, 0.03), 2);
  return dist();
};

// Ace's: an orange cowboy hat, a red string of beads round it, a sad and a laughing blue mask, and a medal on the chin cord.
const h32Ace = (x, y, z) => {
  h32Foot(x, y, z);
  if (z < 0.12) return dist();
  const a = atan2(x, -y), r = hypot(x, y);
  h32Brim(x, y, z, 0.9, 0.6, 0.26, 0.06, 3, 0.05);
  const c = smax(egg(x, y, z - 0.7, 0.6, 0.6, 0.74), -egg(x, y, z - 1.52, 0.16, 0.5, 0.2), 0.12);
  add(smax(c, 0.56 - z, 0.03), 1);
  if (material() === 1 && abs(z - 1.18) < 0.034 && abs(sin(a * 9)) > 0.72) paint(-1, 5);
  if (z > 0.5 && z < 1.4 && y < 0.8) {
    const s = PI / 11, i = round(a / s), q = a - i * s;
    add(ball(r * sin(q), r * cos(q) - 0.61, z - 0.77 - 0.24 * x * x, 0.088), 2);
    const u = abs(x) - 0.29, w = z - 0.95, o = y + 0.5 - 0.12 * w;
    add(egg(u, o, w, 0.27, 0.15, 0.26), 4);
    if (material() === 4 && o < 0) {
      paint(disc(u, w, 0.205), 6);
      const up = x < 0 ? 1 : -1, e = x < 0 ? u : -u;
      paint(disc(abs(e) - 0.085, w - 0.05, 0.05, 0.045), 5);
      paint(max(abs(w + 0.08 + up * (2 * u * u - 0.02)) - 0.034, abs(u) - 0.125), x < 0 ? 5 : 4);
    }
  }
  if (y < -0.4) {
    add(limb(abs(x), y, z, 0.3, -0.82, 0.66, 0.05, -0.97, 0.46, 0.028), 5);
    add(egg(x, y + 0.95, z - 0.36, 0.15, 0.08, 0.15), 4);
    if (material() === 4 && z < 0.55) paint(min(abs(hypot(x, z - 0.36) - 0.095) - 0.018, disc(abs(x) - 0.04, z - 0.375, 0.024)), 2);
  }
  return dist();
};

// Sabo's: a black top hat with blue goggles strapped round it.
const h32Top = (x, y, z) => {
  h32Foot(x, y, z);
  if (z < 0.35) return dist();
  const r = hypot(x, y), c = r - 0.53 - 0.06 * (z - 0.9);
  h32Brim(x, y, z, 0.86, 0.6, 0.24, 0.05, 3, 0.05);
  add(smax(c, max(z - 1.36, 0.55 - z), 0.07), 1);
  const b = z - 0.93;
  add(smax(c - 0.035, abs(b) - 0.075, 0.03), 2);
  // The goggles: a pale plate with two white rims, a buckle at each side.
  if (y < 0.2) {
    add(smax(c - 0.08, rect(x, b, 0.47, 0.17, 0.12), 0.04), 6);
    const u = abs(x) - 0.235, q = hypot(u, b);
    if (y < 0) {
      add(smax(c - 0.15, q - 0.185, 0.05), 4);
      if (material() === 4) { paint(q - 0.125, 6); paint(min(abs(q - 0.068) - 0.02, q - 0.018), 4); }
    }
    add(box(abs(x) - 0.57, y + 0.12, b, 0.05, 0.1, 0.13, 0.03), 4);
  }
  return dist();
};

// Law's: a white fur hat with black spots round its lower half.
const H32_SPOTS = [-2.9, 0.86, 0.09, -2.5, 0.76, 0.07, -2.1, 0.9, 0.08, -1.75, 0.76, 0.09, -1.4, 0.93, 0.07, -1.12, 0.79, 0.075, -0.82, 0.98, 0.05, -0.62, 0.84, 0.1, -0.3, 0.98, 0.05, -0.1, 0.75, 0.115, 0.22, 0.93, 0.05, 0.42, 0.9, 0.05, 0.62, 0.72, 0.09, 0.86, 0.87, 0.06, 1.12, 0.74, 0.085, 1.4, 0.92, 0.05, 1.7, 0.8, 0.09, 2.1, 0.9, 0.06, 2.4, 0.76, 0.09, 2.75, 0.9, 0.07];
const h32Law = (x, y, z) => {
  h32Foot(x, y, z);
  if (z < 0.35) return dist();
  add(smax(egg(x, y, z - 0.86, 0.8, 0.78, 0.56), egg(x, y, z - 1.08, 0.86, 0.84, 0.66), 0.12), 1);
  if (dist() < 0.06 && material() === 1) {
    swell(0.03 * noise(x * 8, y * 8, z * 8, 5) - 0.015);
    const a = atan2(x, -y);
    for (let i = 0; i < 60; i += 3) paint(hypot((a - H32_SPOTS[i]) * 0.78, (z - H32_SPOTS[i + 1] - 0.08) * 0.85) - H32_SPOTS[i + 2] * 1.2, 5);
  }
  return dist();
};

// Chopper's: a tall pink hat with a white cross, a round brim, and holes for the antlers in its sides.
const h32Chopper = (x, y, z) => {
  h32Foot(x, y, z);
  if (z < 0.35) return dist();
  const r = hypot(x, y), c = r - 0.54 - 0.12 * (z - 0.95);
  add(smax(r - 0.84, abs(z - 0.62) - 0.085, 0.09), 3);
  melt(smax(c, max(z - 1.42, 0.55 - z), 0.05), 0.06, 1);
  if (z > 1.33 && r < 0.56) { carve(max(r - 0.51, 1.385 - z), 0.03, 2); }
  if (y < -0.2) raise(min(line(x, z - 0.98, -0.15, -0.17, 0.15, 0.17, 0.05), line(x, z - 0.98, 0.15, -0.17, -0.15, 0.17, 0.05)), 0.05, 4);
  if (abs(x) > 0.35) sink(disc(y + 0.02, z - 0.94, 0.12, 0.17), 0.06, 5);
  return dist();
};

// Chopper's later cap: blue with white dots, a pink peak, a pink patch with a cross, antlers and ear flaps at the sides.
const h32Blue = (x, y, z) => {
  h32Foot(x, y, z);
  if (z < 0.2) return dist();
  const ax = abs(x), a = atan2(ax, -y);
  add(smax(egg(x, y - 0.03, z - 0.74, 0.7, 0.74, 0.72), 0.5 - z, 0.08), 1);
  melt(limb(ax, y, z, 0.6, 0.1, 0.72, 0.76, 0.02, 0.42, 0.2, 0.09), 0.1, 1);
  if (y < 0) add(smax(egg(x, y + 0.66, z - 0.6 + 0.12 * x * x, 0.56, 0.36, 0.13), y + 0.4, 0.03), 2);
  if (dist() < 0.05 && material() === 1) {
    const v = (y - 0.03) * 0.5 + (z - 0.74) * 0.866, n = (z - 0.74) * 0.5 - (y - 0.03) * 0.866;
    if (n > 0) {
      const w = v + 0.03, t = atan2(w, ax), s = PI / 8, k = round(t / s) * s;
      if (w > -0.12) paint(hypot(ax - 0.47 * cos(k), w - 0.5 * sin(k)) - 0.052, 4);
      paint(disc(x, w, 0.31, 0.35), 4);
      paint(disc(x, w, 0.25, 0.29), 2);
      paint(min(line(ax, w, 0, 0, 0.12, 0.13, 0.048), line(ax, w, 0, 0, 0.12, -0.13, 0.048)), 4);
    }
    paint(hypot(y + 0.2, z - 0.66) - 0.06, 4);
    paint(hypot(y + 0.2, z - 1.16) - 0.055, 4);
  }
  // Antlers: a thick curl at each side.
  if (ax > 0.4) {
    const q = y + 0.0, w = z - 0.92;
    add(smax(hypot(hypot(q, w) - 0.17, ax - 0.69) - 0.075, min(w, 0.13 - abs(q)), 0.03), 5);
  }
  return dist();
};

// Buttons of letters for the marine cap: strokes on a grid 0-2 wide and 0-2 high.
const H32_MARINE = [[0, 0, 0, 2, 0, 2, 1, 1, 1, 1, 2, 2, 2, 2, 2, 0], [0, 0, 1, 2, 1, 2, 2, 0, 0.5, 0.7, 1.5, 0.7], [0, 0, 0, 2, 0, 2, 1.8, 1.6, 1.8, 1.4, 0, 1, 0.8, 1, 2, 0], [1, 0, 1, 2], [0, 0, 0, 2, 0, 2, 2, 0, 2, 0, 2, 2], [0, 0, 0, 2, 0, 2, 2, 2, 0, 1, 1.6, 1, 0, 0, 2, 0]];
const h32Letters = (u, w) => {
  const i = clamp(round(u / 0.165 + 2.5), 0, 5), g = H32_MARINE[i], p = u - (i - 2.5) * 0.165 + 0.05, q = w + 0.075;
  let d = 9;
  for (let k = 0; k < g.length; k += 4) d = min(d, line(p, q, g[k] * 0.05, g[k + 1] * 0.075, g[k + 2] * 0.05, g[k + 3] * 0.075, 0.02));
  return d;
};

// The marines': a white cap with two blue stripes over it and MARINE on a blue band above the peak.
const h32Marine = (x, y, z) => {
  h32Foot(x, y, z);
  if (z < 0.35) return dist();
  // The front is flatter than the back, so that the word fits on it.
  const e = y < 0 ? 4 : 2, c = (hypot((abs(x / 0.74) ** e + abs(y / 0.74) ** e) ** (1 / e), (z - 0.68) / 0.76) - 1) * 0.66;
  add(smax(c, 0.5 - z, 0.08), 1);
  if (material() === 1 && z > 0.9) paint(abs(abs(x) - 0.13) - 0.06, 2);
  if (y < 0.1) {
    add(smax(c - 0.05, max(abs(z - 0.83) - 0.17, abs(x) - 0.66), 0.04), 2);
    add(smax(c - 0.1, max(abs(z - 1.0) - 0.035, abs(x) - 0.64), 0.03), 6);
    if (material() === 2 && z < 0.97) paint(h32Letters(x, z - 0.83), 5);
    add(smax(egg(x, y + 0.6, z - 0.62 + 0.12 * x * x, 0.62, 0.42, 0.13), z - 0.7, 0.03), 1);
  }
  return dist();
};

// Three captains' hats with a high flap in front and behind, edged with rope. 0 Whitebeard's: all white, a black skull and crossbones,
// a red band. 1 Blackbeard's: black, three white skulls over crossed bones, a feather at the side. 2 Buggy's: red and white stripes,
// a skull on a white patch, blue fluff all round, a white plume.
const h32Captain = (kind) => (x, y, z) => {
  h32Foot(x, y, z);
  if (z < 0.35) return dist();
  const r = hypot(x, y), ay = abs(y), a = atan2(x, -y);
  add(max(r - 0.62, abs(z - 0.54) - 0.09), 2);
  if (kind === 2) add(hypot(r - 0.68, z - 0.7) - 0.17 - 0.045 * sin(a * 9 + 1.5 * sin(z * 9)), 7);
  else add(egg(x, y, z - 0.76, 0.86, 0.8, 0.24), 3);
  add(egg(x, y, z - 0.86, 0.6, 0.52, 0.56), 1);
  const w = z - 1.06, o = ay - 0.5 + 0.42 * x * x + (kind ? 0.35 : 0.6) * w, e = disc(x, w, kind ? 0.8 : 0.74, kind === 1 ? 0.38 : 0.31);
  if (e < 0.4) {
    add(smax(e, abs(o) - 0.075, 0.05), 3);
    if (material() === 3 && y < 0 && o > 0) {
      if (kind === 0) paint(h32Skull(x, w, 0.44), 5);
      if (kind === 1) {
        for (const p of [-0.27, 0, 0.27]) { const u = x - p, h = w - (p ? 0.02 : 0.1); if (max(disc(u, h, 0.115, 0.1), 0) === 0 || rect(u, h + 0.1, 0.06, 0.05) < 0) paint(max(-1, 0.036 - hypot(abs(u) - 0.045, h + 0.01)), 4); }
        paint(min(line(abs(x), w, 0, -0.12, 0.36, -0.26, 0.03), line(abs(x), w, 0.36, -0.12, 0, -0.27, 0.03), disc(abs(x) - 0.38, w + 0.27, 0.05), disc(abs(x) - 0.38, w + 0.11, 0.05)), 4);
      }
      if (kind === 2) {
        if (abs(every(x, 7, 0.24)) > 0.06) paint(-1, 1);
        paint(rect(x, w, 0.3, 0.3, 0.1), 4);
        paint(line(abs(x), w, 0, -0.05, 0.24, -0.2, 0.04), 5);
        paint(line(abs(x), w, 0, -0.05, 0.24, 0.14, 0.04), 5);
        paint(min(disc(x, w - 0.04, 0.18, 0.17), rect(x, w + 0.13, 0.11, 0.08, 0.03)), 5);
        paint(min(disc(x, w - 0.04, 0.14, 0.13), rect(x, w + 0.12, 0.07, 0.05, 0.02)), 4);
        paint(disc(abs(x) - 0.06, w - 0.03, 0.045, 0.05), 5);
      }
    }
    if (kind !== 1 || w < 0) add(hypot(e, o - 0.03) - 0.052 - 0.01 * sin((x + w) * 40), 6);
  }
  if (kind === 0) add(limb(abs(x), y, z, 0.8, 0, 0.98, 0.84, -0.04, 0.72, 0.05, 0.085), 2);
  if (kind === 1 && x > 0.2) {
    const f = tube(x, y, z, [0.7, -0.44, 0.62, 0.07, 0.8, -0.46, 0.8, 0.11, 0.72, -0.4, 1.06, 0.12, 0.6, -0.32, 1.36, 0.05]);
    add(f, z < 0.86 ? 7 : z < 1.0 + 0.05 * sin(x * 40) ? 4 : 8);
  }
  if (kind === 2 && x > -0.1) {
    let f = 9;
    for (const t of [-0.5, -0.1, 0.3, 0.7]) f = min(f, limb(x, y, z, 0.3, 0.1, 1.3, 0.86, 0.12 - 0.6 * t, 1.2 - 0.38 * abs(t), 0.13, 0.09));
    add(f, sin(atan2(z - 1.3, x - 0.1) * 26 + 6 * y) > 0.72 ? 5 : 4);
  }
  return dist();
};

// The Going Merry's figurehead: a white sheep with round eyes and curled brown horns, in front of a black disc.
const h32Merry = (x, y, z) => {
  const ax = abs(x), Z = z - 1.06, v = y * 0.86 + Z * 0.5, n = Z * 0.86 - y * 0.5;
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0, 0.98), 0);
  if (z < 0.8) return dist();
  add(smax(hypot(x, y - 0.03) - 0.68, abs(z - 0.98) - 0.05, 0.03), 5);
  add(limb(x, y, z, 0, 0.1, 0.95, 0, -0.05, 1.2, 0.36, 0.34), 1);
  add(tube(ax, v, n, [0.14, 0.32, 0.2, 0.1, 0.28, 0.62, 0.22, 0.14, 0.52, 0.68, 0.18, 0.15, 0.7, 0.46, 0.16, 0.14, 0.7, 0.24, 0.18, 0.06]), 2);
  add(egg(x, v - 0.02, n - 0.26, 0.42, 0.44, 0.4), 1);
  if (material() === 1 && n > 0.2) {
    const q = hypot(ax - 0.21, v - 0.12);
    paint(q - 0.17, 5); paint(q - 0.128, 4); paint(q - 0.075, 5);
    paint(min(line(ax, v, 0, -0.08, 0, -0.16, 0.02), line(ax, v, 0, -0.16, 0.13, -0.2, 0.022), line(ax, v, 0.13, -0.2, 0.17, -0.14, 0.02)), 5);
  }
  return dist();
};

// The Thousand Sunny's figurehead: a yellow lion with a mane of orange petals and crossed bones behind it, on a patchy red ground.
const h32Sunny = (x, y, z) => {
  const ax = abs(x), Z = z - 1.06, v = y * 0.86 + Z * 0.5, n = Z * 0.86 - y * 0.5;
  begin();
  add(cap(x, y, z, 0.78, 0.1, 0, 0.98), 0);
  if (dist() < 0.05 && z > 0.36) {
    const k = noise(x * 3.4, y * 3.4, z * 3, 7), g = noise(x * 5, y * 5, z * 4, 21);
    paint(-1, k > 0.66 ? 4 : g > 0.6 ? 6 : k < 0.24 ? 3 : 2);
  }
  if (z < 0.8) return dist();
  const r = hypot(x, v - 0.02), s = PI / 6, t = atan2(v - 0.02, x), q = t - s * round(t / s);
  const p = r * cos(q) - 0.52, b = r * sin(q);
  add(smax(abs(b) - 0.17 * (1 - (p / 0.32) ** 2), abs(n - 0.04 + 0.2 * r) - 0.07, 0.04) * 0.8, 6);
  add(min(limb(ax, v, n, 0.3, 0.3, 0.1, 0.62, 0.62, 0.1, 0.075), limb(ax, v, n, 0.3, -0.3, 0.1, 0.62, -0.58, 0.1, 0.075), ball(ax - 0.7, v - 0.6, n - 0.1, 0.1), ball(ax - 0.6, v - 0.7, n - 0.1, 0.1), ball(ax - 0.7, v + 0.56, n - 0.1, 0.1), ball(ax - 0.6, v + 0.66, n - 0.1, 0.1)), 4);
  add(egg(x, v - 0.02, n - 0.2, 0.42, 0.45, 0.4), 1);
  if (n > 0.2) {
    add(egg(x, v + 0.08, n - 0.52, 0.17, 0.15, 0.12), 7);
    if (material() === 7) paint(min(disc(x, v + 0.02, 0.05, 0.035), line(ax, v, 0, 0, 0, -0.12, 0.018), line(ax, v, 0, -0.12, 0.08, -0.15, 0.018)), 5);
    if (material() === 1) { const e = hypot(ax - 0.24, v - 0.12); paint(e - 0.098, 4); paint(e - 0.075, 5); }
  }
  return dist();
};

model('f69147e7', 'theboxkeycap', 'One Piece Series', 'body hat band brim mark dark trim extra tint', { brim: 'hat', band: 'body', trim: 'band', extra: 'trim', tint: 'band' }, h32Straw, {
  step: 0.7, defaults: { dark: '#1c1b1f', mark: '#f0eeea' }, shapes: {
    ace: { map: h32Ace, step: 0.6, of: (name, at) => at === 1 },
    top: { map: h32Top, step: 0.65, of: (name, at) => at === 2 },
    fur: { map: h32Law, step: 0.7, of: (name, at) => at === 3 },
    tall: { map: h32Chopper, step: 0.7, of: (name, at) => at === 4 },
    blue: { map: h32Blue, step: 0.65, of: (name, at) => at === 5 },
    merry: { map: h32Merry, step: 0.7, of: (name, at) => at === 6 },
    sunny: { map: h32Sunny, step: 0.6, of: (name, at) => at === 7 },
    white: { map: h32Captain(0), step: 0.6, of: (name, at) => at === 8 },
    black: { map: h32Captain(1), step: 0.6, of: (name, at) => at === 9 },
    buggy: { map: h32Captain(2), step: 0.55, of: (name, at) => at === 10 },
    marine: { map: h32Marine, step: 0.65, of: (name, at) => at === 11 },
  },
});

// --- theboxkeycap: Lucky Pets -----------------------------------------------------------------------------
// A beckoning cat lying in clear resin, asleep on its feet: eyes shut, one paw by its chin, a gold coin with a bow on its belly.

const h32Neko = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.1, 1.1, 0.2, 0.08), 0);
  if (n < -0.15) return dist();
  // The ground behind the cat: deeper at the left, gold in the lower corners.
  if (dist() < 0.05 && n > 0.14) paint(-1, hypot(ax - 0.8, v + 1.05) < 0.42 ? 9 : x < 0 && v > -0.8 ? 8 : 0);
  add(egg(x, v + 0.4, n - 0.18, 0.6, 0.5, 0.36), 1);
  melt(egg(ax - 0.36, v + 0.76, n - 0.24, 0.23, 0.18, 0.26), 0.06, 1);
  melt(limb(x, v, n, 0.44, -0.06, 0.26, 0.56, -0.46, 0.3, 0.17, 0.2), 0.05, 1);
  // Ears, then the wide head over them.
  const e = poly(ax, v, [0.2, 0.62, 0.52, 0.8, 0.62, 0.36]);
  add(smax(e - 0.03, abs(n - 0.2) - 0.12, 0.08), 1);
  if (n > 0.2) paint(e + 0.07, 2);
  add(smax(egg(x, v - 0.28, n - 0.22, 0.7, 0.5, 0.4), max(ax - 0.62, v - 0.7), 0.16), 1);
  if (material() === 1 && x > 0.12 && v > 0.44 - 0.3 * (x - 0.12)) paint(-1, 10);
  add(egg(x + 0.52, v + 0.1, n - 0.42, 0.19, 0.22, 0.2), 1);
  if (n > 0.3) {
    // Sleeping eyes, lashes, whiskers, a small mouth.
    if (material() === 1 || material() === 10) {
      const u = ax - 0.29, w = v - 0.3;
      paint(max(abs(hypot(u, w + 0.12) - 0.18) - 0.026, -w - 0.06), 3);
      paint(min(line(ax, v, 0.42, 0.42, 0.5, 0.5, 0.02), line(ax, v, 0.34, 0.46, 0.4, 0.55, 0.02)), 4);
      if (v < 0.4) {
        paint(max(abs(hypot(ax - 0.075, v - 0.15) - 0.075) - 0.022, v - 0.15), 3);
        paint(min(line(ax, v, 0.38, 0.16, 0.54, 0.2, 0.018), line(ax, v, 0.38, 0.08, 0.52, 0.06, 0.018)), 3);
      }
    }
    add(egg(x, v - 0.2, n - 0.6, 0.055, 0.04, 0.05), 4);
    add(smax(disc(x + 0.02, v + 0.48, 0.27, 0.34), abs(n - 0.52) - 0.08, 0.05), 5);
    if (material() === 5 && n > 0.55) {
      const d = disc(x + 0.02, v + 0.48, 0.27, 0.34);
      paint(max(d + 0.07, 0.022 - abs(every(v + 0.48 - 0.4 * x, 5, 0.1))), 6);
    }
    add(min(egg(ax - 0.14, v + 0.12, n - 0.54, 0.13, 0.09, 0.1), ball(x, v + 0.13, n - 0.6, 0.075)), 7);
  }
  return dist();
};

// The Daruma: a round red doll with a white face, an angry gold brow and gold scrolls, on a yellow ground with red flecks.
const h32Daruma = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.1, 1.1, 0.24, 0.08), 0);
  if (dist() < 0.05 && noise(x * 3, y * 3, z * 3, 12) > 0.72) paint(-1, 8);
  if (n < -0.15) return dist();
  add(egg(x, v - 0.02, n - 0.24, 0.74, 0.76, 0.52), 1);
  if (n > 0.3) {
    const f = min(disc(ax - 0.24, v - 0.1, 0.32, 0.26), disc(x, v + 0.06, 0.4, 0.2));
    carve(max(f, 0.66 - n), 0.04, 2);
    add(smax(egg(x, v - 0.02, n - 0.2, 0.7, 0.72, 0.5), f, 0.02), 2);
    if (material() === 2) {
      paint(hypot(ax - 0.17, v - 0.13) - 0.09, 3);
      paint(disc(ax - 0.42, v - 0.0, 0.09, 0.075), 4);
      paint(min(line(ax, v, 0, 0.02, 0, -0.1, 0.03), line(ax, v, 0.02, -0.1, 0.12, -0.13, 0.024)), 3);
    }
    raise(line(ax, v, 0.05, 0.23, 0.36, 0.36, 0.05), 0.05, 5);
    if (material() === 1) {
      // Scrolls of gold round the foot.
      const u = ax - 0.22, w = v + 0.44;
      paint(max(abs(hypot(u, w) - 0.09) - 0.03, -hypot(u + 0.02, w - 0.09) + 0.05), 5);
      paint(max(abs(hypot(ax - 0.47, v + 0.32) - 0.075) - 0.028, -hypot(ax - 0.47, v - 0.02 + 0.24) + 0.04), 5);
      paint(line(ax, v, 0, 0.42, 0, 0.62, 0.0), 5);
    }
  }
  return dist();
};

model('cededdb4', 'theboxkeycap', 'Lucky Pets', 'body cat ear eye nose coin mark bow back corner patch', { ear: 'cat', nose: 'ear', bow: 'coin', back: 'body', corner: 'body', patch: 'cat', mark: 'coin' }, h32Neko, {
  step: 0.65, defaults: { eye: '#24202a' }, shapes: { daruma: { map: h32Daruma, step: 0.65, of: (name, at) => at === 6 } },
});

// --- theboxkeycap: Kappie ----------------------------------------------------------------------------------
// A green water spirit sitting in a dark pool under clear resin: a dish of water on its head, a yellow beak, water lilies
// and ripples round it. The foot is spotted green with a gold line. DOM has a round top, SA a square one.

const h32Kappie = (dome) => (x, y, z) => {
  begin();
  const s = dome ? hypot(x, y) * 0.35 + 0.65 * ((x ** 4 + y ** 4) ** 0.25) : 0;
  add(dome ? smax(cap(x, y, z, 0.9, 0.3, 0, 0.62), s - 1.02 + 0.12 * z, 0.1) : cap(x, y, z, 0.82, 0.1, 0, 0.72), 0);
  const top = dome ? 0.62 : 0.72;
  if (dist() < 0.05) {
    if (noise(x * 8, y * 8, z * 8, 3) > 0.68) paint(-1, 1);
    paint(abs(z - top + 0.1) - 0.055, 2);
  }
  if (z < top - 0.15) return dist();
  const pool = rect(x, y - 0.03, 0.74, 0.74, dome ? 0.4 : 0.16);
  carve(max(pool, top - 0.03 - z), 0.03, 3);
  if (material() === 3) {
    const w = sin(hypot(x - 0.1, y + 0.1) * 21 + 4 * noise(x * 3, y * 3, 1, 8));
    paint(w > 0.75 ? -1 : 1, 4);
    if (noise(x * 4, y * 4, 5, 2) > 0.66) paint(-1, 5);
  }
  // Water lilies.
  for (const [a, b] of [[-0.6, -0.34], [-0.34, -0.6], [0.52, -0.5], [0.6, 0.3]]) add(ball(x - a, y - b, z - top - 0.02, 0.085 + 0.015 * sin(atan2(y - b, x - a) * 5)), 6);
  // The figure, turned a little to one side under the dome: shell on its back, arms on its knees.
  const t = dome ? 0.75 : 0.12, u = x * cos(t) + (y - 0.12) * sin(t), q = (y - 0.12) * cos(t) - x * sin(t), h = z - top, au = abs(u);
  add(egg(u, q - 0.04, h - 0.1, 0.4, 0.42, 0.32), 5);
  add(egg(u, q - 0.3, h - 0.22, 0.46, 0.26, 0.36), 1);
  add(limb(au, q, h, 0.36, -0.02, 0.24, 0.4, -0.42, 0.06, 0.1, 0.11), 5);
  add(egg(u, q - 0.02, h - 0.46, 0.48, 0.44, 0.33), 5);
  if (material() === 5 && noise(x * 9, y * 9, z * 9, 14) > 0.76) paint(-1, 1);
  // Hair like leaves round the dark dish.
  const r = hypot(u, q - 0.04), k = abs(sin(atan2(q - 0.04, u) * 5));
  add(smax(egg(u, q - 0.04, h - 0.5, 0.52, 0.48, 0.35), 0.62 - 0.08 * k - h, 0.03), 7);
  add(egg(u, q - 0.04, h - 0.78, 0.34, 0.32, 0.13), 3);
  if (r < 0.3 && material() === 3) paint(max(abs(hypot(u, q - 0.04) - 0.19) - 0.025, u - q), 4);
  add(smax(egg(u, q + 0.44, h - 0.38, 0.2, 0.2, 0.12), abs(h - 0.38) - 0.1, 0.03), 8);
  if (material() === 5 && q < 0) { paint(hypot(au - 0.24, h - 0.46) - 0.085, 4); paint(hypot(au - 0.22, h - 0.46) - 0.05, 9); }
  return dist();
};

model('95ace3e0', 'theboxkeycap', 'Kappie', 'body dark gold pool wave skin lily hair beak eye', { dark: 'body', pool: 'dark', skin: 'body', wave: 'pool', hair: 'dark', beak: 'gold', lily: 'wave' }, h32Kappie(true), {
  step: 0.6, defaults: { eye: '#14181a' }, shapes: { square: { map: h32Kappie(false), step: 0.6, of: (name, at) => at === 1 } },
});

// --- theboxkeycap: Yuki -------------------------------------------------------------------------------------
// A white fox curled up asleep under clear resin, its face painted with red and black strokes, its big tail laid round it.
// Red behind it, a brown path and grass below, over a foot of dark gravel. DOM has a round top, SA a square one.

const h32Yuki = (dome) => (x, y, z) => {
  begin();
  const s = dome ? hypot(x, y) * 0.35 + 0.65 * ((x ** 4 + y ** 4) ** 0.25) : 0, top = dome ? 0.6 : 0.68;
  add(dome ? smax(cap(x, y, z, 0.9, 0.3, 0, top), s - 1.02 + 0.12 * z, 0.1) : cap(x, y, z, 0.82, 0.1, 0, top), 0);
  if (dist() < 0.05) {
    if (noise(x * 13, y * 13, z * 13, 4) > 0.6) paint(-1, 1);
    const g = z - top + 0.2 + 0.1 * noise(x * 5, y * 5, 2, 6);
    if (g > 0) paint(-1, 2);
    if (g > 0.14 && noise(x * 3, y * 3, 3, 9) > 0.4) paint(-1, 3);
  }
  if (z < top - 0.12) return dist();
  const h = z - top;
  // A red bank round the back.
  add(smax(rect(x, y - 0.1, 0.76, 0.7, 0.4), max(-rect(x, y + 0.02, 0.62, 0.62, 0.36), 0.3 - y, h - 0.62 + 0.3 * x * x), 0.06), 4);
  // Body and tail.
  add(egg(x + 0.1, y - 0.2, h - 0.24, 0.62, 0.46, 0.4), 5);
  add(tube(x, y, h, [0.2, 0.36, 0.4, 0.14, -0.3, 0.3, 0.46, 0.22, -0.56, -0.02, 0.36, 0.22, -0.5, -0.36, 0.18, 0.17]), 5);
  paint(max(hypot(x + 0.5, y + 0.38, h - 0.16) - 0.2, 0.06 - h), 6);
  // The head rests at the front right, tipped up to the light.
  const X = x - 0.16, Y = y + 0.22, H = h - 0.36, v = Y * 0.72 + H * 0.694, n = H * 0.72 - Y * 0.694, ax = abs(X);
  const e = poly(ax, v, [0.1, 0.28, 0.36, 0.66, 0.44, 0.14]);
  add(smax(e - 0.02, abs(n - 0.04) - 0.08, 0.06), 5);
  if (n > 0.04) paint(e + 0.06, 4);
  add(egg(X, v - 0.04, n - 0.06, 0.47, 0.38, 0.3), 5);
  melt(limb(X, v, n, 0, -0.08, 0.24, 0, -0.26, 0.34, 0.2, 0.1), 0.12, 5);
  if (material() === 5 && n > 0.1) {
    paint(min(line(ax, v, 0.13, -0.02, 0.32, 0.1, 0.028), line(ax, v, 0.12, 0.06, 0.24, 0.17, 0.022)), 7);
    paint(disc(X, v - 0.2, 0.045, 0.12), 4);
    paint(line(ax, v, 0.28, -0.08, 0.4, -0.03, 0.034), 4);
  }
  add(egg(X, v + 0.3, n - 0.42, 0.055, 0.04, 0.05), 7);
  return dist();
};

model('8c7b6efc', 'theboxkeycap', 'Yuki', 'body fleck grass path red fur shade ink', { fleck: 'body', path: 'body', shade: 'fur' }, h32Yuki(true), {
  step: 0.65, defaults: { ink: '#1c1b1f' }, shapes: { square: { map: h32Yuki(false), step: 0.65, of: (name, at) => at === 1 } },
});

// --- ZOMGKEY: South East Asia Cuisine -----------------------------------------------------------------------
// Little dishes under clear resin, seen from above. Each lies in a shallow tray in the top of its key.

const h32Tray = (x, y, z, m) => {
  begin();
  add(cap(x, y, z, 0.88, 0.09, 0, 1), 0);
  if (z < 0.7) return false;
  carve(max(rect(x, y - 0.04, 0.78, 0.78, 0.14), 0.9 - z), 0.03, m);
  if (material() === 2 && z < 0.95) swell(0.005 * sin((x + 0.2 * y) * 34));
  if (dist() < 0.4) return true;
  swell(0.32); // the food stands higher than the tray
  return false;
};
/** A slice or lump lying on the tray, half a by b, turned by t. */
const h32Bit = (x, y, z, px, py, a, b, t, h = 0.09) => { const c = cos(t), s = sin(t), u = x - px, v = y - py; return egg(u * c + v * s, v * c - u * s, z - 0.93, a, b, h); };
/** Half an egg with its yolk. */
const h32Egg = (x, y, z, px, py, t, k = 1) => {
  const c = cos(t), s = sin(t), u = x - px, v = y - py, p = u * c + v * s, q = v * c - u * s;
  add(smax(egg(p, q, z - 0.92, 0.17 * k, 0.22 * k, 0.17), z - 1.02, 0.02), 6);
  if (material() === 6 && z > 0.98) paint(disc(p, q + 0.02, 0.1 * k, 0.11 * k), 7);
};
/** A mound of rice with sambal on it. */
const h32Rice = (x, y, z, px, py, r) => {
  const d = hypot(x - px, y - py);
  add(egg(x - px, y - py, z - 0.92, r, r, 0.2), 4);
  if (material() === 4 && dist() < 0.04) swell(0.014 * noise(x * 14, y * 14, z * 14, 3) - 0.007);
  add(egg(x - px, y - py, z - 1.1, r * 0.64, r * 0.64, 0.08) - (d < r ? 0.02 * noise(x * 16, y * 16, 1, 5) : 0), 5);
};
/** A round sauce bowl. */
const h32Bowl = (x, y, z, px, py, r) => {
  const d = hypot(x - px, y - py);
  add(smax(d - r, z - 1.06, 0.03), 15);
  if (z > 0.98) carve(max(d - r + 0.05, 1.02 - z), 0.02, 5);
};
const h32Few = (x, y, z, list, m) => { let d = 9; for (let i = 0; i < list.length; i += 5) d = min(d, h32Bit(x, y, z, list[i], list[i + 1], list[i + 2], list[i + 3], list[i + 4])); add(d, m); };

// Nasi lemak: rice and red sambal on a square of banana leaf over a clay plate, with egg, cucumber, anchovies and peanuts.
const H32_LEAF = [0.4, 0.66, -0.68, 0.24, -0.52, -0.66, 0.66, -0.36];
const h32Lemak = (x, y, z) => {
  if (!h32Tray(x, y, z, 1)) return dist();
  x /= 1.12; y = y / 1.12 - 0.03;
  add(max(hypot(x, y - 0.02) - 0.68, abs(z - 0.88) - 0.05), 3);
  add(smax(poly(x, y, H32_LEAF), abs(z - 0.92) - 0.03, 0.02) - 0.008 * sin((y - 0.3 * x) * 50), 2);
  h32Few(x, y, z, [-0.46, 0.08, 0.13, 0.08, 0.5, -0.5, -0.12, 0.13, 0.08, -0.2, -0.42, -0.26, 0.11, 0.07, -0.6], 8);
  h32Few(x, y, z, [-0.3, 0.34, 0.12, 0.05, 0.1, -0.12, 0.42, 0.13, 0.05, 0.6, 0.02, 0.4, 0.12, 0.05, -0.3, 0.18, 0.5, 0.14, 0.05, 0.4, 0.26, 0.4, 0.1, 0.05, -0.5], 10);
  h32Few(x, y, z, [0.42, 0.3, 0.07, 0.055, 0, 0.5, 0.18, 0.07, 0.055, 1, 0.43, 0.06, 0.07, 0.055, 2, 0.54, -0.02, 0.07, 0.055, 0, 0.48, -0.15, 0.07, 0.055, 1, 0.57, -0.22, 0.06, 0.05, 0], 9);
  h32Rice(x, y, z, 0.05, -0.04, 0.36);
  h32Egg(x, y, z, -0.27, -0.48, -0.1);
  return dist();
};

// With fried chicken: a golden leg and thigh at the left, the rice at its side, the leaf filling the whole tray.
const h32Fried = (x, y, z) => {
  if (!h32Tray(x, y, z, 2)) return dist();
  x /= 1.12; y = y / 1.12 - 0.03;
  let d = smin(h32Bit(x, y, z, -0.38, 0.26, 0.24, 0.26, 0.2, 0.2), h32Bit(x, y, z, -0.34, -0.12, 0.26, 0.22, 0, 0.2), 0.08);
  d = smin(d, h32Bit(x, y, z, -0.12, -0.34, 0.24, 0.13, -0.5, 0.15), 0.08);
  add(d < 0.05 ? d - 0.04 * noise(x * 9, y * 9, z * 9, 6) + 0.02 : d, 10);
  h32Few(x, y, z, [0.06, 0.5, 0.12, 0.045, 0.7, 0.18, 0.56, 0.12, 0.045, -0.4, 0.2, 0.42, 0.1, 0.045, 0.2], 9);
  h32Few(x, y, z, [0.5, -0.02, 0.065, 0.055, 0, 0.56, -0.12, 0.065, 0.055, 1, 0.46, -0.16, 0.065, 0.055, 0], 9);
  h32Few(x, y, z, [0.04, -0.52, 0.08, 0.14, -0.4, 0.22, -0.48, 0.08, 0.15, -0.2, 0.42, -0.38, 0.08, 0.14, -0.4], 8);
  h32Egg(x, y, z, 0.38, 0.33, 0.8, 1.05);
  h32Rice(x, y, z, 0.07, 0.02, 0.3);
  return dist();
};

// Satay: four skewers of grilled meat, a bowl of peanut sauce, cubes of rice cake, red onion and cucumber.
const h32Satay = (x, y, z) => {
  if (!h32Tray(x, y, z, 2)) return dist();
  x /= 1.12; y = y / 1.12 - 0.03;
  h32Bowl(x, y, z, -0.42, 0.44, 0.2);
  for (const [a, b, t] of [[-0.44, 0.12, 0.2], [-0.27, 0.0, -0.1], [-0.52, -0.1, 0.1], [-0.42, -0.32, 0.4]]) { const c = cos(t), s = sin(t), u = x - a, v = y - b; add(box(u * c + v * s, v * c - u * s, z - 0.95, 0.085, 0.085, 0.085, 0.03), 4); }
  for (let i = 0; i < 4; i++) {
    const a = 0.02 + 0.155 * i, b = 0.52 - 0.07 * i;
    add(limb(x, y, z, a, b, 0.98, a - 0.33, b - 1.06, 0.95, 0.026), 13);
    const e = limb(x, y, z, a, b, 1.0, a - 0.19, b - 0.6, 1.0, 0.085);
    if (e < 0.06) { const w = (y + 0.35 * x) * 20 + i * 2; add(e - 0.022 * sin(w), sin(w) < -0.45 ? 12 : 11); } else add(e, 11);
  }
  add(min(hypot(hypot(x - 0.57, y - 0.14) - 0.08, z - 0.95) - 0.04, hypot(hypot(x - 0.6, y - 0.36) - 0.06, z - 0.95) - 0.035), 14);
  h32Few(x, y, z, [0.48, -0.2, 0.12, 0.08, 0.4, 0.42, -0.36, 0.13, 0.08, -0.3, 0.55, -0.48, 0.12, 0.08, 0.2], 8);
  return dist();
};

// Fried flat noodles with prawns: a heap on a square of leaf laid cornerwise on a stepped wooden block.
const h32Noodle = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0, 0.92), 16);
  if (dist() < 0.05 && z < 0.86) {
    // Three boards, each a little smaller than the one below, with a dark line between.
    const k = z / 0.29, f = abs(k - round(k)) * 0.29;
    if (round(k) > 0 && f < 0.026) { paint(-1, 17); swell(-0.02); }
  }
  if (z < 0.8) return dist();
  const u = (x + y) * 0.7071, v = (y - x) * 0.7071;
  add(box(u, v, z - 0.95 - 0.06 * (u * u + v * v), 0.6, 0.6, 0.03, 0.02), 2);
  const r = hypot(x, y);
  if (r < 0.8) {
    let d = egg(x, y, z - 0.96, 0.46, 0.46, 0.3);
    if (d < 0.07) { const s = sin(26 * (x * cos(4 * y) + 0.4 * sin(7 * z + 5 * y))) * sin(22 * (y + 0.3 * sin(6 * x))); d -= 0.035 * s; add(d, s > 0.35 ? 18 : 12); } else add(d, 18);
    for (const [a, b, t] of [[-0.22, 0.16, 0.4], [0.24, -0.1, 2.4], [0.1, 0.27, -1], [-0.1, -0.22, 3.6]]) {
      const p = x - a, q = y - b, l = p * cos(t) + q * sin(t), w = q * cos(t) - p * sin(t), h = z - 1.18 + 0.5 * (a * a + b * b);
      add(max(hypot(hypot(l, w) - 0.09, h) - 0.062, -w - 0.06), 19);
    }
  }
  return dist();
};

// Grilled fish: a whole fish across the leaf, scored and charred, with a bowl of sambal, cucumber and slices of lime.
const h32Fish = (x, y, z) => {
  if (!h32Tray(x, y, z, 2)) return dist();
  x /= 1.12; y = y / 1.12 - 0.03;
  h32Bowl(x, y, z, -0.44, 0.2, 0.17);
  h32Few(x, y, z, [-0.12, 0.42, 0.12, 0.07, 0.8, 0.04, 0.5, 0.12, 0.07, 0.9, 0.18, 0.56, 0.11, 0.06, 0.9, 0.06, 0.34, 0.1, 0.06, 0.8], 8);
  for (const [a, b] of [[0.5, -0.18], [0.42, -0.42]]) { add(smax(hypot(x - a, y - b) - 0.11, abs(z - 0.95) - 0.04, 0.03), 20); if (material() === 20) paint(hypot(x - a, y - b) - 0.065, 7); }
  // Along the fish from the head (p = -0.66) to the tail.
  const X = x + 0.02, Y = y + 0.1, p = X * 0.6 + Y * 0.8, q = Y * 0.6 - X * 0.8;
  let d = egg(p + 0.12, q, z - 0.95, 0.54, 0.27, 0.16);
  d = smin(d, limb(p, q, (z - 0.95) * 1.2, 0.3, 0, 0, 0.56, 0, 0, 0.1, 0.06), 0.1);
  d = min(d, smax(poly(p, q, [0.5, 0.03, 0.74, 0.2, 0.68, 0, 0.74, -0.2, 0.5, -0.03]), abs(z - 0.95) - 0.05, 0.03));
  d = min(d, smax(poly(p, q, [-0.3, -0.2, 0.0, -0.36, 0.3, -0.1]), abs(z - 0.95) - 0.05, 0.03), smax(poly(p, q, [-0.3, 0.2, 0.06, 0.34, 0.3, 0.1]), abs(z - 0.95) - 0.05, 0.03));
  add(d, 11);
  if (material() === 11 && d < 0.04) {
    const g = p - 0.9 * q * q;
    if (p > -0.4 && p < 0.46) paint(abs(every(g - 0.02, 5, 0.19)) - 0.042, 12);
    paint(abs(hypot(p + 0.62, q) - 0.24) - 0.03, 12);
    paint(hypot(p + 0.52, q - 0.07) - 0.04, 12);
  }
  return dist();
};

// Yong tau foo: a bowl of dark soup with stuffed bean curd and fish balls, a stuffed gourd, chilies and greens.
const h32Tau = (x, y, z) => {
  if (!h32Tray(x, y, z, 1)) return dist();
  x /= 1.12; y = y / 1.12 - 0.03;
  const r = hypot(x, y - 0.02);
  add(smax(r - 0.67, z - 1.0, 0.04), 15);
  if (z > 0.88) carve(max(r - 0.59, 0.94 - z), 0.03, 21);
  if (r > 0.75) return dist();
  h32Few(x, y, z, [-0.2, 0.42, 0.16, 0.1, 0.9, 0.38, 0.34, 0.07, 0.18, -0.5, 0.2, 0.24, 0.06, 0.16, 0.5], 8);
  add(egg(x, y - 0.44, z - 0.96, 0.17, 0.17, 0.14), 2);
  if (material() === 2 && z > 0.98) { paint(hypot(x, y - 0.44) - 0.12, 7); paint(abs(hypot(x, y - 0.44) - 0.07) - 0.02, 12); }
  for (const [a, b, s, m] of [[-0.36, 0.1, 0.19, 0], [0.02, 0.06, 0.17, 1], [-0.32, -0.28, 0.2, 0], [0.0, -0.38, 0.2, 1]]) {
    const p = x - a, q = y - b;
    add(egg(p, q, z - 0.96, s, s * 0.92, 0.14), 22);
    if (material() === 22 && z > 0.98) { if (m) paint(hypot(p, q) - s * 0.62, 7); else paint(disc(p * 0.8 - q * 0.6, q * 0.8 + p * 0.6, s * 0.72, s * 0.34), 7); if (m) paint(hypot(p, q) - s * 0.3, 12); }
  }
  for (const [a, b, c, e] of [[0.3, 0.06, 0.24, -0.46], [0.5, 0.0, 0.36, -0.42]]) {
    add(limb(x, y, z, a, b, 0.98, c, e, 0.97, 0.085, 0.035), 21 + 2);
    if (material() === 23) paint(limb(x, y, z, a, b - 0.08, 1.06, c, e + 0.16, 1.03, 0.045, 0.02), 6);
  }
  return dist();
};

model('9a348fd', 'ZOMGKEY', 'South East Asia Cuisine', 'body ground leaf plate rice sauce egg yolk cuke nut fry meat char stick onion cup wood line noodle prawn lime soup tofu chili', { ground: 'body', plate: 'body', egg: 'rice', wood: 'body', cup: 'rice', tofu: 'rice', stick: 'rice', fry: 'yolk' }, h32Lemak, {
  step: 0.7, defaults: { leaf: '#1c8c50', rice: '#f0eee6', egg: '#f4f0e4', stick: '#e8dcb0', yolk: '#f0c040', cuke: '#d8e8b0', nut: '#a0582c', char: '#6c2814', line: '#3c2818', chili: '#d02c24' }, shapes: {
    fried: { map: h32Fried, step: 0.65, of: (name, at) => at === 1 },
    satay: { map: h32Satay, step: 0.65, of: (name, at) => at === 2 },
    noodle: { map: h32Noodle, step: 0.55, of: (name, at) => at === 3 },
    fish: { map: h32Fish, step: 0.65, of: (name, at) => at === 4 },
    tau: { map: h32Tau, step: 0.65, of: (name, at) => at === 5 },
  },
});

// --- TXD: Droop ------------------------------------------------------------------------------------------------
// A long tired face on a slanted key: two tall eye slots running down into heavy bags, a button nose between them,
// jowls falling to both sides of a small round mouth, and a hollow front.

model('d9acb7f2', 'TXD', 'Droop', 'body face eye bag nose lip', { face: 'body', eye: 'face', bag: 'face', nose: 'face', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.07, 1.16, 0.22, 0.05), 0);
  // The front falls in below the face.
  carve(egg(x, y + 1.25, z - 0.12, 0.82, 0.42, 0.46), 0.08, 0);
  if (n < -0.25 || dist() > 0.4) return dist();
  if (dist() < 0.05 && n > 0.16 && rect(x, v, 0.78, 0.86, 0.4) + 0.16 * noise(x * 4, v * 4, 1, 3) < 0.04) paint(-1, 1);
  // Jowls: the lower face swells to both sides, away from the mouth.
  melt(limb(ax, v, n, 0.2, -0.18, 0.12, 0.5, -0.6, 0.08, 0.17, 0.16), 0.1, 1);
  // Slots, deepest at the top.
  carve(max(rect(ax - 0.36, v - 0.36, 0.175, 0.3, 0.16), 0.2 - 0.5 * (v - 0.1) - n), 0.03, 2);
  add(smax(rect(ax - 0.36, v - 0.34, 0.12, 0.22, 0.12), n - 0.15 + 0.3 * (v - 0.1), 0.06), 2);
  add(egg(ax - 0.36, v - 0.42, n - 0.08, 0.09, 0.08, 0.08), 2);
  // Bags.
  melt(egg(ax - 0.36, v - 0.02, n - 0.22, 0.2, 0.17, 0.2), 0.03, 3);
  carve(limb(ax, v, n, 0.22, -0.15, 0.3, 0.5, -0.15, 0.3, 0.025), 0.03, 3);
  melt(egg(ax - 0.06, v - 0.06, n - 0.24, 0.12, 0.12, 0.16), 0.05, 4);
  // The mouth: a drop with a round tongue in it.
  const m = min(disc(x, v + 0.44, 0.22, 0.21), poly(ax, v, [0, -0.1, 0.2, -0.38, 0, -0.44]));
  melt(hypot(max(m, -0.02), n - 0.24) - 0.055, 0.05, 1);
  carve(max(m + 0.03, 0.14 - n), 0.03, 5);
  add(egg(x, v + 0.44, n - 0.18, 0.15, 0.16, 0.14), 5);
  return dist();
}, { step: 0.6 });

// --- TXD: Pourrie -----------------------------------------------------------------------------------------------
// A rotting face on a soft, swollen key: one eye bulging from its socket, the other side of the brow broken open down to
// the cheek with the brain showing, a thin nose, and a small gaping mouth over a heavy lip.

const H32_WOUND = [-0.08, 0.76, 0.16, 0.84, 0.52, 0.8, 0.76, 0.56, 0.78, 0.26, 0.64, 0.02, 0.46, -0.04, 0.3, 0.06, 0.22, 0.26];
model('1ccf56ed', 'TXD', 'Pourrie', 'body face eye brain rim mouth lip', { face: 'body', eye: 'face', brain: 'face', rim: 'face', mouth: 'body', lip: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.34, 1.16, 0.2, 0.24), 0);
  if (n < -0.3 || dist() > 0.4) return dist();
  if (dist() < 0.05 && n > 0.1 && v > -0.16) paint(-1, 1);
  // Cheeks and chin.
  melt(egg(x, v + 0.56, n - 0.12, 0.62, 0.3, 0.24), 0.2, 0);
  // The whole eye, in a deep socket under a drooping brow.
  carve(egg(x + 0.5, v - 0.24, n - 0.34, 0.31, 0.28, 0.24), 0.08, 1);
  melt(limb(x, v, n, -0.78, 0.46, 0.08, -0.2, 0.58, 0.18, 0.08, 0.1), 0.2, 1);
  add(egg(x + 0.5, v - 0.22, n - 0.2, 0.215, 0.215, 0.2), 2);
  melt(max(abs(hypot(x + 0.5, v - 0.22) - 0.29) - 0.03, v - 0.14, abs(n - 0.16) - 0.08), 0.08, 1);
  // The broken brow.
  const e = poly(x, v, H32_WOUND);
  if (e < 0.3 && n > 0) {
    melt(hypot(e - 0.02, n - 0.2 + 0.12 * x * x) - 0.05, 0.06, 4);
    carve(max(e + 0.02, 0.06 - n), 0.04, 3);
    const k = sin(17 * x + 5 * sin(8 * v)) + sin(15 * v + 4 * sin(9 * x));
    add(smax(egg(x - 0.42, v - 0.4, n - 0.0, 0.5, 0.52, 0.25), e + 0.05, 0.05) - 0.03 * k, 3);
  }
  // Nose.
  melt(limb(x, v, n, -0.05, 0.38, 0.14, -0.02, -0.04, 0.32, 0.08, 0.14), 0.16, 1);
  melt(egg(abs(x + 0.02) - 0.13, v + 0.08, n - 0.26, 0.09, 0.08, 0.1), 0.05, 1);
  // Mouth: a dark arch, a fat lip under it.
  carve(max(poly(abs(x + 0.01), v, [0, -0.2, 0.12, -0.17, 0.3, -0.36, 0.16, -0.36, 0, -0.32]), 0.1 - n), 0.04, 5);
  melt(limb(abs(x), v, n, 0, -0.45, 0.32, 0.2, -0.43, 0.26, 0.09, 0.06), 0.06, 6);
  return dist();
}, { step: 0.6 });

// Fans of flat feathers in a plane (p, q), o out of it, given as [ax, ay, bx, by, w, bend, lift, …]: from (ax, ay) to a pointed
// tip (bx, by), w at the widest, bent sideways, `lift` out of the plane. A feather too far off to matter is skipped.
const h33Fan = (list) => {
  const F = []; for (let i = 0; i < list.length; i += 7) { const [ax, ay, bx, by, w, bend, lift] = list.slice(i, i + 7), l = hypot(bx - ax, by - ay); F.push([ax, ay, (bx - ax) / l, (by - ay) / l, l, w, bend, lift]); }
  return (p, q, o, m, thick = 0.05) => {
    for (let i = 0; i < F.length; i++) {
      const f = F[i], X = p - f[0], Y = q - f[1], l = f[4], w = f[5], along = X * f[2] + Y * f[3], off = X * f[3] - Y * f[2], near = dist() + 0.04;
      if (abs(off) - w - abs(f[6]) > near || along - l > near || -along > near) continue;
      const t = clamp(along / l), e = abs(off - f[6] * 4 * t * (1 - t)), W = w * (0.55 + 0.45 * smooth(0, 0.3, t)) * max(1 - t ** 3.5, 0.12);
      add(smax(hypot(max(e - W, 0), max(-along, along - l, 0)) + min(e - W, 0), abs(o - f[7]) - thick * (1 - 0.55 * min(e / W, 1)), 0.03) * 0.85, m);
    }
  };
};

const h33Long = h33Fan([0.1, 0.58, 0.92, 0.22, 0.08, -0.05, 0, 0.12, 0.6, 1.14, 0.28, 0.085, -0.06, 0.01, 0.14, 0.62, 1.32, 0.38, 0.085, -0.07, 0.02, 0.16, 0.66, 1.46, 0.5, 0.085, -0.07, 0.03, 0.18, 0.7, 1.52, 0.64, 0.085, -0.07, 0.035, 0.18, 0.76, 1.5, 0.8, 0.08, -0.08, 0.02, 0.16, 0.8, 1.4, 0.98, 0.08, -0.08, 0, 0.14, 0.84, 1.18, 1.12, 0.075, -0.08, -0.02]);
const h33Short = h33Fan([0, 0.56, 0.46, 0.3, 0.075, -0.03, 0.05, 0, 0.6, 0.62, 0.38, 0.075, -0.03, 0.06, 0, 0.64, 0.72, 0.5, 0.075, -0.03, 0.07, 0, 0.7, 0.76, 0.63, 0.075, -0.03, 0.07, 0, 0.76, 0.74, 0.77, 0.075, -0.04, 0.065, 0, 0.82, 0.62, 0.9, 0.075, -0.04, 0.05]);
const h33Tall = h33Fan([0.4, 0.78, 0.86, 1.16, 0.07, -0.08, 0, 0.5, 0.76, 1.0, 1.34, 0.075, -0.1, 0.01, 0.62, 0.76, 1.14, 1.52, 0.075, -0.12, 0.02, 0.74, 0.74, 1.3, 1.68, 0.075, -0.14, 0.025, 0.82, 0.72, 1.42, 1.44, 0.075, -0.12, 0.02, 0.9, 0.7, 1.5, 1.2, 0.075, -0.1, 0.01]);
const h33Wing = [[-PI / 4 + 0.12, 1, 0.22, 0, 0.2], [PI * 0.75, -1, 0.1, 0, 0.5], [PI * 0.75, 1, 0, 0, 0], [PI * 1.25 + 0.12, 1, 0, 0, 0], [PI / 4 - 0.1, -1, -0.12, 0.05, 0]];
/** An almond: two circles crossing. */
const h33Almond = (x, v, r, o) => hypot(x, abs(v) + o) - r;

// The low block all four keys of the row share: posts at the corners, a framed panel in every side.
const h33Plinth = (x, y, z) => {
  add(cap(x, y, z, 0.8, 0.02, 0, 0.72), 0);
  if (dist() < 0.06 && z < 0.68) {
    const u = abs(x) > abs(y) ? y : x, d = rect(u, z - 0.3, 0.68, 0.23, 0.03);
    sink(d + 0.05, 0.04, 2); if (abs(d) < 0.05) paint(-1, 1);
  }
};

// The long keys of the row, drawn one key wide: half a tube lying across a block with an arcade in front, a gold hoop at either
// end. `R` is the tube's radius, its middle at z = 0.5.
const h33Tube = (x, y, z, R) => {
  const ax = abs(x), H = hypot(y, z - 0.5);
  add(cap(x, y, z, 0.88, 0.02, 0, 0.6), 0);
  if (dist() < 0.06) {
    const u = ax > abs(y) ? y : x, c = u - 0.27 * clamp(round(u / 0.27), -2, 2), d = z < 0.26 ? abs(c) - 0.1 : hypot(c, z - 0.26) - 0.1;
    if (z > 0.08) { paint(max(d, 0.1 - z), 2); paint(max(abs(d - 0.02) - 0.028, 0.08 - z), 1); }
    if (z > 0.45) paint(-1, 1); if (z > 0.57) paint(abs(max(ax, abs(y)) - 0.8) - 0.035, 2);
  }
  add(max(H - R, 0.5 - z, ax - 0.9), 5);
  // End hoops, with a dark groove, and round plates outside them.
  add(max(smax(H - R - 0.075, abs(ax - 0.8) - 0.115, 0.03), 0.46 - z), 1);
  if (dist() < 0.04 && ax > 0.68) { if (H > R + 0.03) paint(abs(ax - 0.8) - 0.045 - 0.015 * cos(atan2(y, z - 0.5) * 22), 2); else if (ax > 0.9) paint(abs(abs(H - R * 0.62) - 0.1) - 0.05, 2); }
};
const h33Corner = h33Fan([0, 0.1, 0.62, 0.05, 0.07, 0.03, 0, 0.02, 0.18, 0.66, 0.16, 0.075, 0.05, 0.015, 0, 0.26, 0.58, 0.3, 0.075, 0.07, 0.02, 0, 0.34, 0.42, 0.44, 0.07, 0.07, 0.01]);
const h33Tuft = h33Fan([0.0, 0.4, 0.04, 0.94, 0.05, 0.02, 0, 0.04, 0.42, 0.14, 1.1, 0.055, 0.04, 0.01, 0.08, 0.42, 0.3, 1.14, 0.055, 0.06, 0.02, 0.12, 0.4, 0.44, 1.04, 0.055, 0.07, 0.03, 0.14, 0.36, 0.5, 0.84, 0.055, 0.07, 0.035]);
// Wings folded about the foot at every corner, a tuft standing up behind.
const h33Corners = (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  if (max(ax, ay) < 0.6 || ax < 0.2) return;
  const o = ay - 0.96 + 0.14 * z, e = ax - 1.02 + 0.08 * z;
  h33Corner(1.0 - ax, z, o, 3);
  add(smax(egg(ax - 0.9, ay - 0.88, z - 0.24, 0.12, 0.12, 0.26), -z, 0.03) - 0.03 * scales(ax - ay, z, 0.13, 0.11), 4);
  if (y > 0) h33Tuft(0.95 - y, z, e, 3); else h33Corner(1.0 - ay, z + 0.02, e, 3);
};
const h33Drape = h33Fan([-0.14, 0.2, -0.12, -0.5, 0.055, 0.02, 0, -0.1, 0.2, -0.04, -0.66, 0.06, 0.03, 0.01, -0.05, 0.18, 0.05, -0.8, 0.06, 0.05, 0.02, 0, 0.16, 0.14, -0.92, 0.065, 0.06, 0.03, 0.04, 0.16, 0.22, -0.84, 0.065, 0.06, 0.025, 0.08, 0.16, 0.27, -0.66, 0.06, 0.06, 0.02, 0.1, 0.18, 0.28, -0.46, 0.055, 0.05, 0.01]);
const h33Over = h33Fan([-0.15, 0.3, -0.14, -0.14, 0.055, 0.02, 0.03, -0.1, 0.3, -0.06, -0.26, 0.055, 0.03, 0.04, -0.04, 0.3, 0.02, -0.34, 0.055, 0.03, 0.05, 0.02, 0.3, 0.1, -0.36, 0.055, 0.04, 0.05, 0.06, 0.3, 0.17, -0.28, 0.055, 0.04, 0.045, 0.08, 0.32, 0.2, -0.14, 0.05, 0.04, 0.035]);
// A lion's head in relief, r its size: a mane of locks round a broad muzzle.
const h33Lion = (p, q, o, r) => {
  const R = hypot(p, q * 0.92), a = atan2(q, p), lock = cos(a * 9 + R * 14);
  if (R > r * 1.5 || abs(o) > r * 1.5) return;
  add(smax(R - r * (1.02 + 0.08 * lock), abs(o) - r * (0.42 - 0.12 * lock * smooth(0.3, 0.6, R / r) - 0.25 * smooth(0.6, 1.1, R / r)), 0.03) * 0.7, 11);
  melt(egg(p, q + r * 0.05, o - r * 0.34, r * 0.46, r * 0.56, r * 0.3), 0.03, 11);
  melt(egg(p, q + r * 0.26, o - r * 0.52, r * 0.28, r * 0.24, r * 0.26), 0.03, 11);
  if (o > r * 0.3) { paint(disc(abs(p) - r * 0.27, q - r * 0.12, r * 0.13, r * 0.1), 14); paint(tri(p, -(q + r * 0.12), r * 0.16), 14); paint(rect(p, q + r * 0.42, r * 0.2, r * 0.05), 14); }
};

const h33Guard = h33Fan([0.26, 0.12, -0.32, 0.17, 0.045, -0.02, 0.03, 0.27, 0.16, -0.24, 0.26, 0.05, -0.03, 0.035, 0.28, 0.2, -0.12, 0.35, 0.05, -0.04, 0.03, 0.3, 0.22, 0.02, 0.42, 0.05, -0.04, 0.02, 0.32, 0.22, 0.16, 0.46, 0.05, -0.03, 0.01]);
const h33Hilt = h33Fan([0.28, 0.1, 0.0, 0.16, 0.05, -0.02, 0.06, 0.29, 0.15, 0.06, 0.25, 0.05, -0.02, 0.06, 0.31, 0.18, 0.16, 0.33, 0.05, -0.02, 0.05]);

// The stand's six wings, flat in the plane facing you, right-hand half: a tall pair sweeping up to points on either side of the
// ring, a pair arching over and out, a pair hanging down towards the stem. White feathers first, then the gold ones over them.
const h33Up = [h33Fan([0.27, 1.32, 0.1, 2.04, 0.05, 0.1, 0, 0.3, 1.3, 0.2, 2.0, 0.06, 0.09, 0.01, 0.33, 1.27, 0.32, 1.9, 0.065, 0.08, 0.02, 0.35, 1.23, 0.43, 1.74, 0.065, 0.06, 0.03, 0.35, 1.18, 0.5, 1.54, 0.06, 0.04, 0.03]),
  h33Fan([0.26, 1.3, 0.25, 1.68, 0.05, 0.04, 0.05, 0.29, 1.26, 0.33, 1.66, 0.06, 0.04, 0.055, 0.32, 1.2, 0.41, 1.53, 0.06, 0.03, 0.055, 0.32, 1.14, 0.45, 1.36, 0.05, 0.03, 0.04])];
const h33Side = [h33Fan([0.56, 1.3, 0.66, 0.82, 0.045, -0.1, -0.01, 0.6, 1.32, 0.78, 0.7, 0.055, -0.12, 0, 0.6, 1.34, 0.87, 0.82, 0.055, -0.12, 0.015, 0.58, 1.35, 0.9, 1.0, 0.055, -0.1, 0.025]),
  h33Fan([0.48, 1.31, 0.64, 1.06, 0.05, -0.05, 0.045, 0.46, 1.34, 0.74, 1.12, 0.055, -0.07, 0.055, 0.44, 1.36, 0.78, 1.24, 0.05, -0.06, 0.05])];
const h33Low = [h33Fan([0.54, 0.98, 0.06, 0.58, 0.045, -0.13, 0, 0.55, 0.98, 0.16, 0.5, 0.05, -0.12, 0.01, 0.57, 0.98, 0.29, 0.47, 0.055, -0.1, 0.02, 0.58, 0.99, 0.42, 0.5, 0.055, -0.08, 0.03, 0.57, 1.0, 0.52, 0.62, 0.05, -0.05, 0.03]),
  h33Fan([0.46, 1.05, 0.3, 0.75, 0.05, -0.05, 0.05, 0.49, 1.05, 0.39, 0.72, 0.055, -0.05, 0.055, 0.52, 1.05, 0.48, 0.76, 0.05, -0.03, 0.05])];

// --- Dwarf Factory: Celestial Archive ---------------------------------------
// Ophanim: a glass globe on a square plinth with a wheel inside it, an eye in an eight-pointed star before the wheel, and
// four wings wrapped round the globe.
model('124afed6', 'Dwarf Factory', 'Celestial Archive', 'body gold panel feather quill orb wheel white iris pupil star lion blade gem ink cuff', {
  panel: 'body', quill: 'feather', wheel: 'gold', star: 'gold', lion: 'white', blade: 'white', gem: 'iris', cuff: 'gold',
}, (x, y, z) => {
  begin();
  h33Plinth(x, y, z);
  const h = z - 0.86, n = h * 0.87 - y * 0.49, v = y * 0.87 + h * 0.49, r = hypot(x, v);
  add(ball(x, y, h, 0.78), 5);
  if (n > 0.2 && dist() < 0.3) {
    // The wheel: a hoop and dark windows, seen through the glass.
    if (dist() < 0.05) { paint(r - 0.55, 14); paint(abs(r - 0.52) - 0.045, 6); }
    // The star, its points running out over the globe.
    const s = PI / 4, a = atan2(v, x), b = a - s * round(a / s), p = r * cos(b), q = r * sin(b), long = 0.66 + 0.04 * cos(a * 2);
    add(limb(p, q, n, 0.1, 0, 0.8, long, 0, 0.6, 0.115, 0.022) * 0.9, 10);
    const e = h33Almond(x, v, 0.46, 0.23);
    melt(smax(e, abs(n - 0.78) - 0.1, 0.04), 0.04, 10);
    carve(max(e + 0.07, 0.82 - n), 0.02, 14);
    add(max(e + 0.09, egg(x, v, n - 0.66, 0.5, 0.4, 0.24)), 7);
    if (e < -0.08 && n > 0.79) { paint(r - 0.135, 8); paint(r - 0.07, 9); }
  }
  // The wings, laid out flat round the globe: one from every corner, the next one's shoulder over its tips.
  const H = hypot(x, y), far = hypot(max(abs(H - 0.95) - 0.12, 0), max(abs(z - 0.92) - 0.62, 0)) - 0.08;
  if (far > 0.08) add(far, 3);
  else {
    const A = atan2(y, x);
    for (let k = 0; k < 5; k++) {
      // Near, left and far corner; the far one once more the other way round, and a short one low on the right.
      const w = h33Wing[k]; let t = w[1] * (A - w[0]); t -= 2 * PI * floor((t + 0.6) / (2 * PI));
      if (t > 1.9) continue;
      const p = t * 0.95, q = z + 0.06 - w[2] * p, o = H - 0.98 + 0.07 * p + 0.08 * max(z - 0.7, 0) + w[3];
      if (k < 2) h33Tall(p + w[4], z + 0.02, o, 3);
      h33Long(p, q, o, 3); h33Short(p, q, o, 4);
      if (abs(p) < 0.5) add(egg(p - 0.06, q - 0.7, o - 0.05, 0.27, 0.26, 0.1) - 0.045 * scales(q, -p, 0.13, 0.12), 4);
    }
  }
  return dist();
}, { step: 0.7, shapes: {
  // Cherubim, a two-unit key: a glass tube with a lion's head in it, an eye below the lion and a wing over the glass on either side.
  cherubim: { step: 0.7, of: (name, at) => at >= 4 && at < 8, map: (x, y, z) => {
    begin();
    h33Tube(x, y, z, 0.7); h33Corners(x, y, z);
    const H = hypot(y, z - 0.5), q = atan2(y, z - 0.5) * 0.7, o = H - 0.7;
    if (z > 0.4 && abs(o) < 0.4) {
      if (dist() < 0.05 && abs(x) < 0.68) paint(abs(cos(x * 17 + sin(q * 9) * 1.6)) - 0.3, 2);
      h33Lion(x, q - 0.12, o + 0.02, 0.36);
      for (let k = -1; k < 2; k += 2) {
        const p = x - 0.43 * k; if (abs(p) > 0.6) continue;
        h33Drape(p, q, o - 0.06, 3); h33Over(p, q, o - 0.06, 4);
        add(tube(p, q, o, [-0.26, 0.68, 0.0, 0.05, -0.16, 0.44, 0.04, 0.08, 0.06, 0.32, 0.05, 0.07]) - 0.02 * scales(p, q, 0.11, 0.1), 4);
      }
      const e = h33Almond(x, q + 0.44, 0.27, 0.12);
      add(smax(e - 0.04, abs(o) - 0.08, 0.03), 10);
      add(max(e + 0.02, egg(x, q + 0.44, o, 0.3, 0.25, 0.14)), 7);
      if (e < -0.02 && o > 0.05) { const r = hypot(x, q + 0.44); paint(r - 0.105, 8); paint(r - 0.048, 9); }
    }
    return dist();
  } },
  // Sword of Spirit, a space bar: a sword lying in the tube, its guard a pair of wings folded back along the blade.
  sword: { step: 0.7, of: (name, at) => at >= 8 && at < 12, map: (x, y, z) => {
    begin();
    h33Tube(x, y, z, 0.62); h33Corners(x, y, z);
    const H = hypot(y, z - 0.5), q = atan2(y, z - 0.5) * 0.62 + 0.24, o = H - 0.62, aq = abs(q);
    if (z > 0.4 && abs(o) < 0.4) {
      // Scrollwork along both edges of the glass.
      if (abs(x) < 0.68 && aq > 0.28) { const u = x - 0.27 * round(x / 0.27), w = aq - 0.5; add(max(min(abs(hypot(u, w) - 0.1) - 0.028, abs(aq - 0.36 - 0.03 * cos(x * 23)) - 0.026), abs(o) - 0.045), 11); }
      // Blade with a ridge, tip to the left; the band round the tube; grip, cross wrap and pommel.
      add(max(aq - 0.115 * smooth(-0.74, -0.46, x), abs(o) - 0.15 + aq * 0.8, x - 0.26, -x - 0.74) * 0.75, 12);
      add(smax(abs(x + 0.47) - 0.065, abs(o) - 0.09, 0.03), 1); if (dist() < 0.03) paint(max(abs(x + 0.47) - 0.025, 0.07 - o), 2);
      h33Guard(x, aq, o, 3); h33Hilt(x, aq, o, 4);
      add(limb(x, q, o, 0.26, 0, 0.1, 0.56, 0, 0.1, 0.07), 15); if (dist() < 0.03 && x > 0.32 && aq < 0.1 && o > 0.04) paint(sin(x * 40 + q * 14), 2);
      add(ball(x - 0.62, q, o - 0.1, 0.1), 1);
      add(ball(x - 0.25, q, o - 0.13, 0.095), 13);
    }
    return dist();
  } },
  // Throne, a stand: a gem of an eye set in a low round foot, a thin stem, a ring of dark glass on it and six wings behind the ring.
  throne: { step: 0.65, of: (name, at) => at >= 12, map: (x, Y0, z) => {
    begin();
    // It leans back a little from the foot up, as a mirror does, or it would look squat from above.
    const y = Y0 - 0.2 * max(z - 0.42, 0), ax = abs(x) * 1.2, H = hypot(x, y), w = y - 0.06, far = max(abs(x) - 0.9, abs(y) - 0.5, z - 1.97); if (far > 0.12) { add(far, 1); return far; }
    if (z < 0.75) {
      // Foot: a flaring skirt with dark windows and a star, a mound over it, scrolls curling off its flanks.
      add(smax(H - 0.42 + 0.05 * smooth(0.03, 0.07, z) + 0.7 * max(z - 0.06, 0), max(-z, z - 0.17), 0.03), 1);
      if (dist() < 0.04 && z > 0.06 && z < 0.17) { const a = atan2(y, x), b = a - (PI / 5) * round(a / (PI / 5)); paint(max(abs(b) - 0.2, abs(z - 0.11) - 0.035), 2); }
      melt(egg(x, y, z - 0.24, 0.23, 0.22, 0.22), 0.03, 1);
      add(coil(abs(x) - 0.28, z - 0.23, y + 0.02, 0.09, 1.2, 0.026, 0.4), 1);
      const e = h33Almond(x, z - 0.3, 0.215, 0.06);
      add(smax(e - 0.035, abs(y + 0.17) - 0.07, 0.03), 1); add(max(e, egg(x, y + 0.1, z - 0.3, 0.26, 0.18, 0.2)), 7);
      if (y < -0.2 && e < 0) { const r = hypot(x, z - 0.31); paint(r - 0.11, 8); paint(r - 0.045, 9); }
    }
    add(limb(x, y, z, 0, 0.03, 0.42, 0, 0.02, 1.05, 0.045, 0.03), 1); add(egg(x, y - 0.03, z - 0.47, 0.065, 0.065, 0.05), 1);
    // The ring round its glass, tipped towards you, beads along the rim, a shallow bowl under it.
    const cz = z - 1.12, Y = y + 0.12, m = Y * 0.92 + cz * 0.39, k = cz * 0.92 - Y * 0.39, R = hypot(x, m);
    add(smax(egg(x, m, k, 0.25, 0.23, 0.13), k - 0.04, 0.02), 1);
    add(hypot((R - 0.23) * 0.9, k - 0.04) - 0.042 - 0.008 * cos(atan2(m, x) * 14), 1);
    if (dist() < 0.03 && k > 0.02) paint(R - 0.195, 14);
    if (dist() < 0.03 && k < 0) paint(max(abs(k + 0.045) - 0.02, 0.1 - abs(sin(atan2(m, x) * 9)) * 0.2), 2);
    // Arms and talons, then the wings.
    add(tube(ax, y, z, [0.18, 0, 1.05, 0.04, 0.34, 0.04, 1.03, 0.045, 0.48, 0.06, 1.05, 0.065, 0.4, 0.06, 1.16, 0.032, 0.38, 0.06, 1.26, 0.035, 0.45, 0.06, 1.35, 0.045, 0.58, 0.06, 1.37, 0.028]), 1);
    add(tube(ax, y, z, [0.31, 0, 1.0, 0.04, 0.18, -0.02, 0.94, 0.033, 0.11, -0.02, 0.8, 0.012]), 1);
    add(tube(ax, y, z, [0.16, 0.08, 1.1, 0.045, 0.25, 0.07, 1.24, 0.045, 0.25, 0.06, 1.38, 0.035, 0.19, 0.06, 1.48, 0.025]), 1);
    if (z > 0.35 && abs(w) < 0.3) { const o = abs(w) - 0.01, t = z + 0.16 * max(z - 1.2, 0); for (const f of [h33Up, h33Side, h33Low]) { const v = f === h33Up ? t : z; f[0](ax, v, o, 3, 0.03); f[1](ax, v, o, 4, 0.04); } }
    return dist();
  } },
}, defaults: { ink: '#1c1a20', pupil: '#14161c', white: '#f0eeea' } });

// --- Jelly Key: Sweet Scrooge -----------------------------------------------
// Seven little Christmas houses that are also masks. All faces are drawn on the leaning plane: v up the face, n out of it.
const h33Front = (map) => (x, y, z) => {
  const Z = z - 0.6, n = Z * C - y * S, ax = abs(x), far = max(ax - 1.18, abs(y) - 1.12, n - 1.04, z - 1.92);
  begin(); if (far > 0.1) add(far, 0); else map(x, y, z, y * C + Z * S, n, ax);
  return dist();
};
/** A band of candy-cane stripes: true where the stripe is white. */
const h33Cane = (t, w = 0.22) => t / w - floor(t / w) < 0.45;
/** Rough wool on a shape at distance d: the noise is only worked out close by. */
const h33Wool = (d, h, x, y, z, k) => (d > 0.12 ? d - h : d - h * noise(x * k, y * k, z * k, 5));
// White blobs scattered over a coat.
const h33Dots = (x, y, z, m, k = 0.31, r = 0.09) => { const j = round(z / k), X = x + (j & 1) * k * 0.5, i = round(X / k), l = round(y / k); if (hypot(X - i * k, y - l * k, z - j * k) < r + 0.02 * ((i + l) & 1)) paint(-1, m); };

// Festive Vasa: a long gold snout with a huge red nose and tusks under a snowy gable, striped eyes, beads along the foot.
const h33Vasa = h33Front((x, y, z, v, n, ax) => {
  add(wedge(x, y, z, 0.86, 0.12, 1.36, 0.46, 0.08), 0);
  if (z > 0.35 && z < 1.15 && dist() < 0.04 && n < 0.3) paint(abs(z - 0.3 - 0.27 * round((z - 0.3) / 0.27)) - 0.03, 6);
  if (n > 0) {
    raise(line(ax, v, 0.3, 0.2, 0.84, 0.32, 0.1), 0.14, 2);
    const e = disc(ax - 0.6, v + 0.1, 0.25, 0.16);
    raise(e, 0.12, 5); if (e < 0.02 && n > 0.48 && h33Cane(ax + v * 0.4, 0.17)) paint(-1, 2);
    raise(min(disc(x, v - 0.56, 0.33, 0.26), rect(x, v - 0.1, 0.18, 0.5, 0.05), disc(x, v + 0.36, 0.46, 0.2)), 0.17, 4);
    if (n > 0.55) { paint(min(disc(x, v - 0.62, 0.24, 0.16), disc(x, v - 0.42, 0.13, 0.17)), 2); paint(disc(ax - 0.13, v - 0.64, 0.08, 0.06), 4); paint(min(disc(ax - 0.035, v - 0.54, 0.045, 0.045), tri(x, -(v - 0.51), 0.09)), 1); }
    add(egg(x, v + 0.3, n - 0.72, 0.34, 0.32, 0.27), 1);
    add(tube(ax, v, n, [0.3, -0.5, 0.6, 0.1, 0.33, -0.76, 0.64, 0.085, 0.16, -1.0, 0.62, 0.03]), 7);
    add(tube(ax, v, n, [0, -0.96, 0.5, 0.11, 0.4, -0.94, 0.5, 0.11, 0.74, -0.78, 0.5, 0.11]), 1); add(limb(ax, v, n, 0.7, -0.8, 0.5, 0.9, -0.66, 0.48, 0.13, 0.12), 2);
  }
  // The gable: two boards meeting over the head, red and dotted below, snow above, running back over the house.
  const g = v + 0.42 * ax - 0.98, board = smax(max(abs(g) - 0.18, 0.1 - ax, ax - 1.02), max(n - 0.68, -n - 0.02), 0.05) * 0.9;
  add(board, 1); if (board < 0.03) { paint(-g + 0.03, 2); if (g < 0 && n > 0.4) paint(hypot(ax - 0.2 - 0.2 * round((ax - 0.2) / 0.2), g + 0.08) - 0.04, 2); }
  add(box(ax - 0.17, v - 1.06, n - 0.42, 0.13, 0.16, 0.2, 0.05), 2);
  // Beads round the foot; a red candle with a white flame-shaped cap on each flank.
  const ay = abs(y), side = ax > ay;
  add(ball((side ? y : x) - 0.27 * clamp(round((side ? y : x) / 0.27), -3, 3), (side ? ax : ay) - 0.95, z - 0.1, 0.135), 6);
  add(limb(ax, y, z, 0.96, 0.1, 0.3, 0.92, 0.1, 0.68, 0.11), 1); add(egg(ax - 0.92, y - 0.1, z - 0.78, 0.12, 0.12, 0.13), 2);
});

// Scroogey Hei: an owl in a Santa hat, green eyes under candy-cane brows, an orange beak over a striped tie.
const h33Hei = h33Front((x, y, z, v, n, ax) => {
  add(wedge(x, y, z, 0.9, 0.24, 1.26, 0.44, 0.16), 0);
  if (dist() < 0.04 && z < 1.1) swell(0.03 * scales(ax > abs(y) ? y : x, -z, 0.42, 0.17));
  if (n > 0) {
    const u = ax - 0.5, w = v + 0.12, r = hypot(u, w), a = atan2(w, u);
    raise(r - 0.55 - 0.06 * abs(cos(a * 9)), 0.07, w > 0.1 ? 0 : 1);
    raise(disc(u, w, 0.47, 0.42), 0.13, 3);
    if (n > 0.52) { paint(disc(u, w - 0.02, 0.36, 0.32), 11); paint(disc(u + 0.04, w - 0.03, 0.29, 0.26), 2); paint(disc(u + 0.06, w - 0.03, 0.24, 0.22), 5); paint(disc(u + 0.08, w - 0.03, 0.17, 0.17), 6); }
    const brow = tube(ax, v, n, [0.98, 0.1, 0.5, 0.09, 0.72, 0.28, 0.6, 0.125, 0.4, 0.22, 0.68, 0.13, 0.14, -0.16, 0.7, 0.1]);
    add(brow, 1); if (brow < 0.02 && h33Cane(ax + v * 0.55, 0.23)) paint(-1, 2);
    const t = rect(x, v + 0.84, 0.24, 0.3, 0.05); raise(t, 0.12, 5); if (t < 0.02 && dist() < 0.02 && h33Cane(v + x * 0.7, 0.19)) paint(-1, 2);
    add(smax(limb(ax * 0.9, v, n, 0, 0.04, 0.62, 0, -0.78, 0.74, 0.21, 0.025), ax * 0.8 + n - 0.94, 0.02), 10);
  }
  // Ear tufts, then the hat: a soft red bag falling to the right in a white brim, its bobble hanging before the brow.
  add(egg(ax - 0.86, y - 0.12, z - 1.0, 0.13, 0.26, 0.28), 13);
  add(egg(x, y - 0.3, z - 1.3, 0.58, 0.46, 0.42), 1);
  add(limb(x, y, z, 0.42, 0.15, 1.42, 0.52, -0.18, 1.3, 0.2, 0.12), 1);
  const f = hypot(x / 0.64, (y - 0.3) / 0.54), rim = hypot((f - 1) * 0.54, z - 1.22 + 0.16 * (y - 0.3)) - 0.11;
  add(h33Wool(rim, 0.025, x, y, z, 9) * 0.85, 2); add(h33Wool(ball(x - 0.52, y + 0.3, z - 1.22, 0.19), 0.02, x, y, z, 11), 2);
});

// Jolly Tomatoe: a tiki mask with a gold plaque on its brow, laughing eyes in red rims, bared teeth, mittens and sweets below.
const h33Tomatoe = h33Front((x, y, z, v, n, ax) => {
  add(wedge(x, y, z, 0.84, 0.14, 1.3, 0.36, 0.08), 0);
  if (n > -0.1) {
    add(slab(min(disc(x, v - 0.05, 0.86, 0.82), rect(x, v - 0.55, 0.7, 0.3, 0.12)), n, 0.1, 0.52, 0.06), 3);
    raise(line(ax, v, 0.16, 0.22, 0.7, 0.42, 0.1), 0.13, 2);
    raise(disc(ax - 0.46, v - 0.08, 0.31, 0.25), 0.1, 1);
    if (n > 0.55) { paint(disc(ax - 0.46, v - 0.08, 0.21, 0.165), 2); if (v > 0.05) paint(abs(hypot(ax - 0.46, v - 0.05) - 0.11) - 0.036, 6); }
    add(slab(rect(x, v - 0.76, 0.27, 0.46, 0.14), n, 0.2, 0.66, 0.05), 4); if (n > 0.6) { paint(rect(x, v - 0.7, 0.075, 0.22, 0.05), 2); paint(max(abs(ax - 0.18) - 0.02, 0.5 - v), 10); }
    // The mouth: white lips, two dark corners parted by crossed teeth, a red lower lip.
    raise(rect(x, v + 0.5, 0.6, 0.17, 0.14), 0.13, 1);
    raise(min(rect(x, v + 0.36, 0.64, 0.2, 0.16), disc(ax - 0.42, v + 0.3, 0.26, 0.24)), 0.16, 2);
    sink(poly(ax, v, [0.16, -0.33, 0.36, -0.2, 0.56, -0.2, 0.58, -0.44, 0.4, -0.5]), 0.08, 6); if (n > 0.5) paint(min(rect(ax - 0.36, v + 0.45, 0.035, 0.07), rect(ax - 0.48, v + 0.24, 0.035, 0.07)), 2);
    add(egg(x, v - 0.06, n - 0.66, 0.1, 0.24, 0.1), 4); add(egg(ax - 0.07, v + 0.1, n - 0.68, 0.1, 0.09, 0.1), 4);
    // Mittens and striped sweets along the front.
    add(egg(ax - 0.42, v + 0.92, n - 0.44, 0.24, 0.2, 0.2) - 0.02 * abs(sin(ax * 22)), 1);
    const s = min(ball(x, v + 0.94, n - 0.52, 0.19), ball(ax - 0.84, v + 0.8, n - 0.42, 0.19)); add(s, 5); if (s < 0.02 && h33Cane(x + v, 0.15)) paint(-1, 2);
  }
  // Red coral antlers behind the mask, striped stockings and holly down the flanks.
  if (z > 0.95) { const u = every(x, 3, 0.34); add(tube(u, y, z, [0, 0.35, 1.2, 0.08, 0, 0.34, 1.6, 0.065, 0.12, 0.33, 1.76, 0.04]), 1); add(limb(u, y, z, 0, 0.34, 1.58, -0.12, 0.33, 1.74, 0.055, 0.04), 1); }
  if (ax < 0.55) return;
  const p = limb(ax, y, z, 0.96, 0.15, 0.5, 0.88, 0.15, 1.2, 0.14, 0.12); add(p, 1); if (p < 0.02 && h33Cane(z, 0.34)) paint(-1, 2);
  add(limb(ax, y, z, 0.88, 0.15, 1.22, 0.8, 0.12, 1.44, 0.11, 0.03), 2);
  add(egg(ax - 0.98, y - 0.12, z - 0.34, 0.12, 0.32, 0.12), 5); add(egg(ax - 0.95, y + 0.2, z - 0.22, 0.14, 0.26, 0.2), 1);
});

// Kringle Tala: windows with snow on the lintels and stockings under them, a gold ladle for a nose, an iced ring for a mouth,
// red gloves, a white bow and a fan of white feathers behind.
const h33Tala = h33Front((x, y, z, v, n, ax) => {
  add(wedge(x, y, z, 0.86, 0.1, 1.3, 0.44, 0.06), 0);
  add(box(ax - 0.3, y - 0.3, z - 1.3, 0.24, 0.24, 0.14, 0.03), 0);
  { const a = atan2(z - 0.7, ax), b = a - 0.33 * clamp(round(a / 0.33), -1, 4), r = hypot(ax, z - 0.7); add(egg(r * cos(b) - 0.84 - 0.12 * max(sin(a), 0), r * sin(b), y - 0.42 - 0.1 * b, 0.33, 0.165, 0.08), 2); } add(box(x, y - 0.62, z - 0.7, 0.72, 0.14, 0.5, 0.1), 6);
  if (n > 0) {
    raise(rect(ax - 0.54, v - 0.36, 0.3, 0.14, 0.02), 0.06, 1); if (n > 0.45) paint(rect(ax - 0.54, v - 0.35, 0.2, 0.05), 6);
    raise(line(ax, v, 0.28, 0.62, 0.8, 0.54, 0.1), 0.15, 2);
    raise(rect(ax - 0.54, v - 0.06, 0.33, 0.16, 0.03), 0.12, 2); if (n > 0.5) { const s = ax - 0.54, i = s - 0.2 * clamp(round(s / 0.2), -1, 1); paint(min(rect(i, v - 0.09, 0.04, 0.09), disc(i + 0.02, v - 0.0, 0.065, 0.05)), 1); }
    add(limb(x, v, n, -0.02, 1.0, 0.66, 0, 0.36, 0.64, 0.075, 0.09), 4); add(ball(x + 0.02, v - 1.02, n - 0.66, 0.1), 4);
    raise(poly(x, v, [-0.09, 0.44, 0.09, 0.44, 0.3, 0.12, 0.2, 0.02, -0.2, 0.02, -0.3, 0.12]), 0.2, 4);
    // The iced ring, frosted red below.
    const w = v + 0.38, r = hypot(x, w), o = hypot(r - 0.3, n - 0.56) - 0.165;
    add(o, 2); if (o < 0.02) paint(w + 0.04 + 0.05 * cos(atan2(w, x) * 11), 1);
    add(egg(ax - 0.76, v + 0.3, n - 0.42, 0.24, 0.33, 0.26) - 0.03 * abs(sin(v * 15)), 1);
    const b = bowTie(x, v + 0.88, 0.4); raise(b, 0.2, 2); if (b < 0 && n > 0.5) paint(rect(ax - 0.28, v + 0.92, 0.08, 0.03), 9);
    add(egg(ax - 0.7, v + 0.84, n - 0.42, 0.12, 0.2, 0.12), 5);
  }
  if (z < 0.16) paint(-1, 6);
});

// Merry Octo: a black octopus with white spots, its pale head thrown back over a huge laughing mouth, a Santa hat on top.
const h33Octo = h33Front((x, y, z, v, n, ax) => {
  add(smax(wedge(x, y, z, 0.88, 0.3, 1.3, 0.42, 0.2), hypot(x, y, (z - 0.4) * 0.7) - 1.2, 0.2), 0);
  // Arms curling round the flanks.
  add(tube(ax, y, z, [0.9, 0.5, 0.2, 0.2, 0.96, 0.3, 0.7, 0.19, 0.9, -0.1, 1.0, 0.17, 0.84, -0.42, 0.86, 0.12]), 0);
  if (n > 0) {
    const w = v + 0.2, m = disc(x, w, 0.7, 0.46);
    add(egg(x, v - 0.44, n - 0.3, 0.78, 0.5, 0.38), 7); raise(disc(x, w + 0.06, 0.82, 0.58), 0.08, 10);
    sink(max(m, v - 0.12), 0.24, 8);
    if (m < 0.05 && v < 0.12 && n < 0.45) { const r = hypot(x * 0.8, v + 0.72); paint(r - 0.62, 3); paint(r - 0.53, 1); paint(r - 0.44, 8); paint(r - 0.34, 3); paint(r - 0.24, 6); }
    // Teeth: a straight row above, a ring of them round the jaw.
    add(egg(every(x, 8, 0.165), v - 0.12, n - 0.58, 0.095, 0.08, 0.09), 2);
    if (v < 0.1) { const a = atan2(w / 0.46, x / 0.7), b = (PI / 11) * round(a / (PI / 11)); add(egg(x - 0.7 * cos(b), w - 0.46 * sin(b), n - 0.53, 0.11, 0.09, 0.09), 2); }
    add(egg(ax - 0.76, v - 0.16, n - 0.52, 0.13, 0.12, 0.13), 1);
    for (const [r, h, k] of [[0.23, 0.05, 8], [0.175, 0, 2], [0.13, 0, 6], [0.055, 0, 11]]) raise(disc(ax - 0.29, v - 0.56, r, r * 0.86), h === 0.05 ? 0.05 : 0.012, k, 0.01);
    // Holly on the left of the jaw; a spotted arm and a teal sleeve with a snowdrift across the front.
    add(min(ball(x + 0.52, v + 0.34, n - 0.64, 0.08), ball(x + 0.36, v + 0.54, n - 0.64, 0.08), ball(x + 0.4, v + 0.26, n - 0.64, 0.07)), 5);
    const t = tube(x, v, n, [-0.92, -0.3, 0.36, 0.15, -0.72, -0.84, 0.46, 0.17, -0.34, -0.92, 0.52, 0.15, -0.16, -0.66, 0.6, 0.09]); add(t, 0);
    const s = min(egg(x - 0.22, v + 0.94, n - 0.42, 0.34, 0.22, 0.24), egg(x - 0.86, v + 0.44, n - 0.34, 0.2, 0.36, 0.26)); add(s, 3);
    if (s < 0.02) paint(min(disc(x - 0.2, v + 0.95, 0.2, 0.08), disc(x - 0.3, v + 0.88, 0.1, 0.09), disc(x - 0.88, v + 0.4, 0.1, 0.16)), 2);
  }
  if (material() === 0 && dist() < 0.05) h33Dots(x, y, z, 2);
  add(egg(x - 0.3, y - 0.42, z - 1.34, 0.38, 0.3, 0.3), 1); add(limb(x, y, z, 0.4, 0.4, 1.48, 0.72, 0.2, 1.36, 0.17, 0.1), 1);
  add(tube(x, y, z, [-0.1, 0.3, 1.32, 0.09, 0.26, 0.14, 1.34, 0.1, 0.62, 0.22, 1.26, 0.09]), 2); add(h33Wool(ball(x - 0.82, y - 0.06, z - 1.26, 0.2), 0.02, x, y, z, 11), 2);
});

// Rudolph in Disguise: a round gold deer's head in a red hood, ringed eyes, a red ball on a white muzzle, coral antlers.
const h33Rudolph = h33Front((x, y, z, v, n, ax) => {
  add(wedge(x, y, z, 0.8, 0.2, 0.86, 0.3, 0.16), 0); if (dist() < 0.04) h33Dots(x, y, z, 2, 0.36, 0.1);
  add(egg(x, v - 0.3, n + 0.12, 0.9, 0.78, 0.6), 1);
  add(egg(x, v - 0.2, n - 0.16, 0.86, 0.68, 0.56), 4);
  if (n > 0.2) {
    const u = ax - 0.45 + 0.12 * (v - 0.28), w = v - 0.28;
    raise(disc(u, w, 0.26, 0.36), 0.035, 2, 0.01); if (dist() < 0.02 && abs(u) < 0.3 && abs(w) < 0.38) { paint(disc(u, w - 0.02, 0.215, 0.305), 8); paint(disc(u, w - 0.02, 0.15, 0.235), 12); paint(disc(u - 0.03, w - 0.1, 0.045, 0.07), 11); }
    raise(min(disc(x, v - 0.08, 0.27, 0.27), disc(ax - 0.19, v + 0.2, 0.19, 0.24)), 0.09, 2);
    add(ball(x, v - 0.12, n - 0.82, 0.17), 1);
    paint(max(disc(ax - 0.12, v - 0.76, 0.1, 0.05), 0.3 - n), 2);
  }
  // Scarf, mitten and sleeve.
  if (n > -0.2) {
    const s = tube(ax, v, n, [0, -0.52, 0.42, 0.13, 0.5, -0.46, 0.34, 0.15, 0.84, -0.24, 0.14, 0.14]); add(s, 3); if (s < 0.02) paint(min(disc(ax - 0.34, v + 0.46, 0.11, 0.1), disc(ax - 0.74, v + 0.3, 0.1, 0.12)), 2);
    add(egg(x + 0.52, v + 0.88, n - 0.34, 0.36, 0.2, 0.22), 1); add(egg(x - 0.6, v + 0.8, n - 0.34, 0.24, 0.3, 0.2), 3); add(egg(x - 0.62, v + 0.98, n - 0.4, 0.22, 0.12, 0.16), 2);
  }
  add(tube(ax, y, z, [0.4, 0.1, 1.32, 0.09, 0.56, 0.08, 1.48, 0.075, 0.78, 0.04, 1.54, 0.06, 0.92, 0.0, 1.74, 0.035]), 7);
  add(limb(ax, y, z, 0.56, 0.08, 1.48, 0.52, 0.02, 1.76, 0.065, 0.035), 7); add(limb(ax, y, z, 0.74, 0.05, 1.53, 0.71, 0, 1.75, 0.055, 0.035), 7);
});

// Santa's Helper: a red cottage with big eyes looking out from under the snow, a teal bow, a gold star and mittened arms.
const h33Helper = h33Front((x, y, z, v, n, ax) => {
  add(wedge(x, y, z, 0.88, 0.16, 1.24, 0.4, 0.12), 0);
  if (n > 0) {
    raise(disc(x, v - 0.14, 0.38, 0.38), 0.05, 4);
    raise(disc(ax - 0.46, v - 0.1, 0.3, 0.23), 0.12, 6); if (n > 0.46) { paint(disc(ax - 0.46, v - 0.05, 0.21, 0.13), 9); paint(disc(x - 0.4 * sign(x) - 0.1, v - 0.1, 0.075, 0.075), 2); }
    add(ball(x, v - 0.08, n - 0.5, 0.085), 1);
  }
  // Roof: two red slopes with a snowy, dripping eave.
  const g = v + 0.3 * ax - 0.62, drip = 0.05 * abs(cos(ax * 11));
  add(smax(max(-g, ax - 1.0 + 0.1 * z), max(n - 0.54, -n - 0.1, v - 1.02), 0.06) * 0.92, 1);
  add(smax(max(abs(g + 0.03 + drip * 0.5) - 0.1 - drip * 0.5, ax - 0.98), max(n - 0.64, -n + 0.1), 0.05) * 0.8, 2);
  if (n > 0.3) {
    // A snowflake on the left slope, a two-holed button on the right.
    const p = x + 0.5, q = v - 0.72, a = atan2(q, p), b = a - (PI / 3) * round(a / (PI / 3)), r = hypot(p, q), c = r * cos(b), s = abs(r * sin(b));
    raise(min(max(s - 0.03, c - 0.25), max(abs(s - c + 0.13) * 0.7 - 0.026, c - 0.23, 0.12 - c)), 0.05, 2, 0.01);
    raise(disc(x - 0.46, v - 0.74, 0.32, 0.2), 0.12, 3); if (n > 0.6) paint(disc(abs(x - 0.46) - 0.12, v - 0.74, 0.05, 0.08), 4);
    // Bow, its tails and the star between them.
    raise(poly(ax, v, [0.02, -0.3, 0.2, -0.3, 0.42, -0.84, 0.2, -0.88]), 0.12, 3);
    const w = bowTie(x, v + 0.36, 0.44); raise(smax(w, ax - 0.4, 0.12) - 0.03, 0.24, 3); if (w < 0.03 && n > 0.5) paint(abs(ax - 0.12) - 0.018, 5);
    const t = atan2(x, v + 0.72), k = t - (2 * PI / 5) * round(t / (2 * PI / 5)), R = hypot(x, v + 0.72); raise(R * cos(k) + abs(R * sin(k)) * 1.35 - 0.21, 0.2, 4);
    raise(rect(x, v + 1.0, 0.3, 0.14), 0.05, 11);
    // Arms with white cuffs and black mittens.
    add(limb(ax, v, n, 0.7, -0.26, 0.42, 0.62, -0.84, 0.44, 0.17, 0.2), 1); add(ball(ax - 0.72, v + 0.2, n - 0.52, 0.18), 2); if (dist() < 0.02) paint(ball(ax - 0.66, v + 0.1, n - 0.56, 0.16), 6);
    add(ball(ax - 0.86, v + 0.6, n - 0.46, 0.17), 6);
  }
  if (z < 0.17) { swell(0.03); paint(-1, 2); }
  add(h33Wool(egg(x + 0.05, y - 0.5, z - 1.42, 0.32, 0.26, 0.24), 0.03, x, y, z, 7), 2);
  add(egg(x + 0.78, y - 0.2, z - 1.22, 0.17, 0.16, 0.24), 2); add(egg(x - 0.7, y - 0.3, z - 1.26, 0.2, 0.18, 0.18), 2);
  add(ball(x + 0.9, y - 0.06, z - 1.04, 0.1), 5);
  if (dist() < 0.05 && ax > 0.8 && z < 0.9) { paint(disc(abs(y) - 0.3, z - 0.62, 0.09, 0.2), 3); paint(disc(abs(y) - 0.3, z - 0.62, 0.05, 0.15), 4); }
});

model('545a8ca4', 'Jelly Key', 'Sweet Scrooge artisan keycaps for Christmas', 'body red white teal gold green black skin wine grey orange pink iris cream', {
  iris: 'black', cream: 'white', skin: 'white',
}, h33Vasa, { name: 'Sweet Scrooge', step: 0.6, shapes: {
  hei: { map: h33Hei, step: 0.6, of: (name, at) => at === 1 },
  tomatoe: { map: h33Tomatoe, step: 0.6, of: (name, at) => at === 2 },
  tala: { map: h33Tala, step: 0.6, of: (name, at) => at === 3 },
  octo: { map: h33Octo, step: 0.6, of: (name, at) => at === 4 },
  rudolph: { map: h33Rudolph, step: 0.6, of: (name, at) => at === 5 },
  helper: { map: h33Helper, step: 0.6, of: (name, at) => at === 6 },
} });
