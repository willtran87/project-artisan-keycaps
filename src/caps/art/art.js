// Hand-painted artwork that belongs to one colorway, such as a hockey mask or a
// mahjong tile. The sculpt stays the same; only the colours change.
//
//   paints  finishes by name, in the same format as a colorway's
//   mark    (x, y, z, material) => name of the paint for that spot, if any

import { disc, rect, line, poly } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { ART2 } from './art2.js';
import { ART3 } from './art3.js';
import { ART4 } from './art4.js';
import { ART5 } from './art5.js';
import { ART6 } from './art6.js';
import { ART7 } from './art7.js';
import { ART8 } from './art8.js';
import { ART9 } from './art9.js';
import { ART10 } from './art10.js';
import { ART11 } from './art11.js';
import { ART12 } from './art12.js';
import { ART13 } from './art13.js';
import { ART14 } from './art14.js';
import { ART15 } from './art15.js';
import { ART16 } from './art16.js';
import { ART17 } from './art17.js';
import { ART18 } from './art18.js';
import { ART19 } from './art19.js';
import { ART20 } from './art20.js';
import { ART21 } from './art21.js';
import { ART22 } from './art22.js';
import { ART23 } from './art23.js';
import { ART24 } from './art24.js';
import { ART25 } from './art25.js';
import { ART26 } from './art26.js';
import { ART27 } from './art27.js';
import { ART28 } from './art28.js';
import { ART29 } from './art29.js';
import { ART30 } from './art30.js';
import { ART31 } from './art31.js';
import { ART32 } from './art32.js';
import { ART33 } from './art33.js';
import { ART34 } from './art34.js';
import { ART35 } from '../wide/casts1.js';
import { ART36 } from '../wide/casts2.js';
import { ART37 } from '../wide/casts3.js';

const { abs, max, min, hypot, atan2, sin, cos } = Math;

/** Joined strokes of the same width, points as a flat array. */
const stroke = (x, y, r, v) => {
  let d = 1e9;
  for (let i = 0; i < v.length - 2; i += 2) d = min(d, line(x, y, v[i], v[i + 1], v[i + 2], v[i + 3], r));
  return d;
};
const dots = (x, y, r, v) => {
  for (let i = 0; i < v.length; i += 2) if (hypot(x - v[i], y - v[i + 1]) < r) return true;
  return false;
};
const bow = (x, y, w, h) => abs(x) < w && abs(y) < h * (0.25 + abs(x) / w);

// --- Watcher ------------------------------------------------------------------

const HOLES = [-0.22, 0.74, -0.34, 0.7, 0.24, 0.78, 0.36, 0.74, -0.76, 0.0, -0.74, -0.18, 0.76, 0.1, 0.76, -0.14,
  0.02, -0.46, 0.18, -0.52, -0.12, -0.56, 0.06, -0.63, 0.26, -0.68, -0.18, -0.74, 0.1, -0.8, -0.56, -0.62, 0.62, -0.62];
const VEINS = [[-0.03, 0.8, 0.02, 0.4, -0.02, -0.1, -0.2, -0.36, -0.3, -0.6, -0.24, -0.86], [0.0, -0.1, 0.06, -0.4, 0.0, -0.62, 0.08, -0.9],
  [0.02, -0.1, 0.24, -0.34, 0.34, -0.6, 0.3, -0.86], [0.6, -0.36, 0.7, -0.6, 0.66, -0.84], [-0.62, -0.38, -0.7, -0.66]];
const TEETH = [-0.38, -0.3, -0.22, -0.35, -0.05, -0.36, 0.12, -0.36, 0.28, -0.33, 0.42, -0.28, -0.34, -0.47, -0.17, -0.51, 0, -0.52, 0.17, -0.51, 0.34, -0.46];

const hockey = {
  paints: { red: '#cf2b40', ink: '#1b191d' },
  mark(x, y, z, m) {
    if (m !== 'body' || z < 0.55) return;
    if (poly(x, y, [-0.13, 0.86, 0.15, 0.88, 0.1, 0.62, 0.0, 0.56, -0.08, 0.64]) < 0) return 'red';
    if (min(line(x, y, -0.4, -0.3, -0.46, -0.66, 0.075), line(x, y, 0.42, -0.28, 0.54, -0.5, 0.07)) < 0) return 'red';
    if (dots(x, y, 0.05, HOLES)) return 'ink';
  },
};

const ogre = {
  paints: { mouth: '#141316', tooth: '#b8c65c', brow: '#3c2716', skin: '#1c7a34', vest: '#4c3022', shirt: '#e8e4d8' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    if (z < 0.62 && y < -0.5) return abs(x) < 0.07 + z * 0.25 ? 'shirt' : z < 0.42 + abs(x) * 0.22 ? 'vest' : undefined;
    if (z < 0.8) return;
    const lips = disc(x, y + 0.42, 0.56, 0.22);
    if (lips < -0.03) return dots(x, y, 0.055, TEETH) ? 'tooth' : 'mouth';
    if (lips < 0.02) return 'skin';
    if (min(stroke(x, y, 0.045, [-0.68, 0.56, -0.44, 0.7, -0.16, 0.66]), stroke(x, y, 0.045, [0.14, 0.62, 0.4, 0.68, 0.66, 0.5])) < 0) return 'brow';
    if (stroke(x, y, 0.022, [-0.06, 0.3, -0.12, -0.06, 0, -0.13, 0.12, -0.06, 0.06, 0.3]) < 0) return 'skin';
    if (stroke(x, y, 0.02, [-0.12, 0.84, 0.12, 0.84]) < 0) return 'skin';
  },
};

const veins = {
  paints: { vein: { c: '#c2603a', metal: true } },
  mark: (x, y, z, m) => (m === 'body' && z > 0.2 && VEINS.some((v) => stroke(x, y, 0.028, v) < 0) ? 'vein' : undefined),
};

// --- Keyby ----------------------------------------------------------------------

const orchid = {
  paints: { red: '#c3222c', green: '#1f7a44', glassGreen: { c: '#4f9a6c', clear: 0.6 }, glassRed: { c: '#c8434a', clear: 0.6 } },
  mark(x, y, z, m) {
    if (m === 'eye') return x < 0 ? (x + y < -0.32 ? undefined : 'glassGreen') : x + y > 0.08 ? undefined : 'glassRed';
    if (m !== 'face') return;
    const fx = x + 0.14, fy = y - 0.42, a = atan2(fy, fx);
    if (hypot(fx, fy) < 0.14 + 0.05 * cos(a * 5 - 1)) return 'red';
    if (min(
      stroke(x, y, 0.03, [-0.2, -0.4, -0.12, 0.0, 0.08, 0.3, 0.26, 0.7]), stroke(x, y, 0.034, [-0.2, -0.1, -0.28, 0.12, -0.46, 0.26]),
      stroke(x, y, 0.034, [-0.24, -0.42, -0.36, -0.12, -0.62, 0.06]), stroke(x, y, 0.028, [-0.16, -0.38, 0.1, -0.02, 0.46, 0.1]),
      poly(x, y, [0.16, 0.17, 0.26, 0.27, 0.54, 0.32, 0.34, 0.18]), disc(x + 0.22, y + 0.4, 0.07, 0.08),
    ) < 0) return 'green';
    if (stroke(x, y, 0.035, [0.2, -0.32, 0.28, -0.36]) < 0) return 'red';
  },
};

const catbus = {
  paints: { fur: '#45281c', white: '#f4ece0', ink: '#22182a' },
  mark(x, y, z, m) {
    const ax = abs(x);
    if (m === 'eye') return rect(ax - 0.18, y + 0.16, 0.02, 0.07) < 0 ? 'ink' : undefined;
    if (m === 'foot') return z < 0.09 ? 'fur' : undefined;
    if ((m === 'body' || m === 'face') && z < 0.9) {
      // Dashes marching round the skirt.
      const run = abs(y) > ax ? x : y;
      return z > 0.2 && z < 0.74 && abs(((run * 3.4 + 40) % 1) - 0.5) < 0.23 ? 'fur' : undefined;
    }
    if (m !== 'face') return;
    if (poly(ax, y, [0.5, 0.68, 0.72, 0.66, 0.68, 0.4, 0.56, 0.36]) < 0) return 'white';
    if (poly(ax, y, [0.42, 0.78, 0.8, 0.8, 0.76, 0.32, 0.54, 0.28]) < 0) return 'fur';
    if (y > 0.02 + 0.05 * abs(sin(x * 22)) && ax < 0.13 + (y - 0.02) * 0.46) return 'fur';
    if (disc(x, y + 0.42, 0.17, 0.07) < 0) return abs(((x * 11 + 40.5) % 1) - 0.5) < 0.28 && abs(y + 0.42) < 0.045 ? 'white' : 'ink';
    if (min(line(ax, y, 0.42, -0.26, 0.6, -0.22, 0.028), line(ax, y, 0.42, -0.4, 0.62, -0.4, 0.028), line(ax, y, 0.42, -0.53, 0.6, -0.58, 0.028)) < 0) return 'ink';
  },
};

// --- Bongo Cat ------------------------------------------------------------------

/** Wrap a chest piece round the front edge: distance down from the muzzle. */
const chest = (y, z) => y + (1.05 - z) * -0.8;

const teddy = {
  paints: { red: '#b3202c', dash: '#c08236' },
  mark(x, y, z, m) {
    if (m === 'mark') return;
    if (m !== 'body') return;
    if (y < -0.2 && bow(x, chest(y, z) + 0.58, 0.19, 0.1)) return 'red';
    if (z > 0.9 && y > 0.3 && dots(abs(x), y * 0.62, 0.052, [0.12, 0.27, 0.13, 0.37, 0.15, 0.47])) return 'dash';
  },
};

const tuxedo = {
  paints: { ink: '#1b191d' },
  mark(x, y, z, m) {
    const ax = abs(x);
    if (m === 'eye' || m === 'ear' || m === 'bean' || m === 'paw') return;
    if (y < -0.2 && m === 'body') {
      const c = chest(y, z);
      if (bow(x, c + 0.56, 0.17, 0.1) || dots(x, c, 0.05, [0, -0.8, 0, -1.02])) return 'ink';
    }
    if (z > 0.9 && stroke(ax, y, 0.045, [0.27, 0.3, 0.42, 0.37, 0.57, 0.32]) < 0) return 'ink';
    if (z > 0.95 && stroke(ax, y, 0.045, [0.05, -0.05, 0.2, -0.11, 0.33, -0.03]) < 0) return 'ink';
  },
};

const slit = (x, y) => rect(abs(x) - 0.42, y - 0.13, 0.036, 0.085, 0.03) < 0;

const nightOwl = {
  paints: { pupil: '#b3245c', iris: '#f6e05a', collar: '#8c1c3a', bell: '#c9a83c', spot: '#eda066', inner: '#d98a3c' },
  mark(x, y, z, m) {
    const ax = abs(x);
    if (m === 'eye' || m === 'glint') return slit(x, y) ? 'pupil' : 'iris';
    if (m === 'ear') return abs(ax - 0.61) < 0.075 && z < 1.32 ? 'inner' : undefined;
    if (m !== 'body') return;
    if (z > 0.9 && hypot(ax - 0.15, y - 0.4) < 0.06) return 'spot';
    const c = chest(y, z);
    if (y < -0.2 && hypot(x, c + 0.74) < 0.085) return 'bell';
    if (y < -0.2 && ax < 0.5 && abs(c + 0.56 - ax * ax * 0.5) < 0.05) return 'collar';
  },
};

const tongue = {
  paints: { tongue: '#dd8398', drip: '#a9cdea' },
  mark(x, y, z, m) {
    if (m === 'body' && y < -0.15 && rect(x, y + 0.34, 0.1, 0.16, 0.08) < 0) return 'tongue';
    if (m === 'body' && z < 0.12 + 0.07 * sin(x * 9 + y * 9)) return 'drip';
  },
};

const soda = {
  paints: { heart: '#ee6a5e' },
  mark(x, y, z, m) {
    if (m !== 'body' || y > -0.2) return;
    const hx = abs(x - 0.02), hy = y + 0.32;
    if (hx < 0.1 && hy < 0.055 - (hx - 0.045) ** 2 * 12 && hy > hx * 1.15 - 0.12) return 'heart';
  },
};

const necropolis = {
  paints: { slime: { c: '#6fe89a', glow: '#7dffb0' }, dark: '#24212a' },
  mark(x, y, z, m) {
    if (m === 'eye' || m === 'glint') return slit(x, y) ? 'slime' : 'dark';
    if (m === 'ear') return abs(abs(x) - 0.61) < 0.075 && z < 1.32 ? 'dark' : undefined;
    if (m !== 'body' || y > -0.15) return;
    const c = chest(y, z);
    if (abs(x) < 0.27 && c > -0.36 - 0.17 * max(0, sin(x * 24 + 1)) - 0.07) return 'slime';
    if (hypot(x + 0.13, c + 0.74) < 0.055) return 'slime';
  },
};

// --- Keypora ---------------------------------------------------------------------

const tips = {
  paints: { tip: '#123fa6' },
  mark: (x, y, z, m) => ((m === 'plume' && abs(x) > 0.5) || (m === 'brow' && y > 0.62) ? 'tip' : undefined),
};

const goldDust = {
  paints: { gold: { c: '#a9762f', metal: true }, plum: '#3c1a5c' },
  mark(x, y, z, m) {
    const ax = abs(x);
    if (m === 'crown') return disc(x, y - 0.4, 0.17, 0.2) < 0 ? 'gold' : disc(ax - 0.33, y - 0.62, 0.055, 0.12) < 0 ? 'plum' : undefined;
    if (m === 'mask' && line(ax, y, 0.55, -0.3, 0.78, -0.24, 0.085) < 0) return 'gold';
    if (m === 'body' && y < -0.6 && abs(ax - 0.62 + 0.03 * sin(z * 19)) < 0.12 * (z - 0.42)) return 'gold';
  },
};

// --- BroBot -----------------------------------------------------------------------

const unit01 = {
  paints: { green: '#2c9a4c' },
  mark: (x, y, z, m) => ((m === 'body' || m === 'plate') && y > 0.62 && z < 0.98 ? 'green' : undefined),
};

// --- Moonblanks: one-off pours ----------------------------------------------------

const acid = {
  paints: { coral: '#fb4759', black: '#17161b', teal: '#0f9293' },
  mark(x, y, z) {
    if (disc(x + 0.2, y - 0.32, 0.27, 0.2) < 0) return 'coral';
    if (y > 0.02 + x * 0.9 && z > 0.45) return 'black';
    if (disc(x - 0.62, y + 0.95, 0.5, 0.34) < 0 || (x < -0.55 && y < 0.1 - x * 0.2)) return 'coral';
    if (y < -0.86 && x < -0.1 && z < 0.4 + x * 0.2) return 'black';
    return 'teal';
  },
};

const blueberry = {
  paints: { berry: '#b80f68', cream: '#e6dcd4', dusk: '#38292f' },
  mark(x, y, z) {
    if (y > 0.36 + 0.5 * x + 0.2 * sin(x * 3) && x < 0.5) return 'dusk';
    if (disc(x * 0.8 + y * 0.6 - 0.14, y * 0.8 - x * 0.6 + 0.24, 0.42, 0.22) < 0) return 'berry';
    if (x < -0.62 + 0.15 * sin(y * 5) || (y < -0.82 && x < 0.55 + z * 0.35) || (x > 0.55 && y > 0.45)) return 'berry';
    return 'cream';
  },
};

const hyper = {
  paints: { sky: '#7cc4f2', mint: '#63d9c6', haze: '#c9d3dc', violet: '#6a54d6' },
  mark(x, y, z) {
    if (hypot(x - 0.78, y + 0.42) < 0.19) return 'violet';
    if (hypot(x - 0.82, y + 0.3) < 0.36) return 'haze';
    if (x < -0.7 || (z > 0.8 && y > 0.2 + x * x * 0.55) || y > 0.75) return 'sky';
    if (y < -0.8 && z < 0.12 + (x + 0.1) ** 2 * 0.28) return 'sky';
    return 'mint';
  },
};

const sludge = {
  paints: { deep: '#123f3c', teal: '#1c5c58', pink: '#c0586a', rose: '#e08a94', black: '#0e1a1c', emerald: '#1f9a5c' },
  mark(x, y, z) {
    if (poly(x, y, [-0.95, 0.62, -0.5, 0.75, -0.62, 0.22]) < 0) return 'emerald';
    if (x < -0.62 && y > -0.35) return y > 0.25 ? 'rose' : 'pink';
    // Bands nested round a long fold.
    const d = hypot(max(0, x - 0.12) * 1.25, y - 0.36 + (x - 0.1) * 0.34) + 0.03 * sin(x * 7);
    const band = d + (y < 0 ? 0.05 : 0);
    if (z > 0.75) {
      if (band < 0.07) return 'black';
      if (band < 0.15) return 'rose';
      if (band < 0.21) return 'emerald';
      if (band < 0.31) return 'pink';
      if (band < 0.36) return 'rose';
    }
    // Further out the bands calm down into a few fine lines.
    const line = (band * 3.4) % 1;
    return z < 0.75 && y < -0.7 ? 'deep' : line < 0.3 ? 'teal' : line > 0.9 ? 'black' : 'deep';
  },
};

// --- Kolkrabba ----------------------------------------------------------------------

/** Torn gold leaf, mostly on the head. */
const leafOn = (x, y, z, m) => m !== 'eye' && noise(x * 5 + 3, y * 5, z * 6, 11) > (m === 'head' ? 0.6 : 0.77);
const goldLeaf = {
  paints: { leaf: { c: '#d9943a', metal: true } },
  mark: (x, y, z, m) => (leafOn(x, y, z, m) ? 'leaf' : undefined),
};

// --- Rudory --------------------------------------------------------------------------

const beans = {
  paints: { dome: { c: '#3a2a26', clear: 0.35 }, bean: '#a07a62', crack: '#5b4034', rim: '#a98058', cut: '#cfc4b4' },
  mark(x, y, z, m) {
    if (m === 'belly') return stroke(abs(x), z, 0.025, [0.12, 0.48, 0.29, 0.52]) < 0 || stroke(abs(x), z, 0.025, [0.12, 0.36, 0.29, 0.39]) < 0 ? 'cut' : undefined;
    if (!['face', 'eye', 'nose', 'cheek', 'tuft'].includes(m)) return;
    if (m === 'tuft' && y > 0.34) return 'rim';
    const a = disc((x + 0.13) * 0.8 + (y - 0.02) * 0.6, (y - 0.02) * 0.8 - (x + 0.13) * 0.6, 0.12, 0.17);
    const b = disc((x - 0.13) * 0.8 - (y - 0.02) * 0.6, (y - 0.02) * 0.8 + (x - 0.13) * 0.6, 0.12, 0.17);
    if (min(a, b) > 0) return 'dome';
    const c = x < 0 ? (x + 0.13) * 0.8 + (y - 0.02) * 0.6 : (x - 0.13) * 0.8 - (y - 0.02) * 0.6;
    return abs(c) < 0.022 ? 'crack' : 'bean';
  },
};

const bangs = {
  paints: { hair: '#e98c9a', shade: '#cf6c80', band: '#f8f2f0', gem: '#c8202e', coat: '#8c1a28', cloth: '#f6f1ec', gold: '#eab42e' },
  mark(x, y, z, m) {
    const ax = abs(x);
    if (m === 'tuft') return y > 0.46 ? 'band' : 'hair';
    if ((m === 'face' || m === 'cheek') && y > 0.13 - ax * ax * 0.5 + 0.025 * sin(x * 30)) return abs(((x * 8 + 40) % 1) - 0.5) < 0.13 ? 'shade' : 'hair';
    if (m === 'body' && z > 1.15 && ax < 0.68 && abs(hypot(x * 0.8, y - 0.02) - 0.6) < 0.055) return abs(ax - 0.38) < 0.06 ? 'gem' : 'band';
    if (m === 'belly') {
      if (hypot(x, z - 0.44) < 0.08) return 'gold';
      return z > 0.42 && ax < 0.32 ? 'cloth' : 'coat';
    }
  },
};

const cyborg = {
  paints: { steel: { c: '#8f939b', metal: true }, dark: '#2e3038', lamp: { c: '#f0262c', glow: '#ff4a44' }, navy: '#1c2748' },
  mark(x, y, z, m) {
    if (m === 'antlerL') return 'navy';
    if (m === 'hand' && x > 0) return 'steel';
    if (m === 'belly' && x > 0.16 && z > 0.25) return noise(x * 14, y * 9, z * 14, 3) > 0.55 ? 'dark' : 'steel';
    if (m !== 'face' && m !== 'eye' && m !== 'cheek') return;
    const r = hypot(x - 0.37, y + 0.02);
    if (r < 0.085) return 'lamp';
    if (r < 0.15) return 'dark';
    if (x > 0.17 + 0.05 * sin(y * 17)) return noise(x * 12, y * 12, z * 8, 5) > 0.66 ? 'dark' : 'steel';
  },
};

const tiger = {
  paints: { navy: '#27296a', pink: '#ee7a8c', white: '#f6f3f0', skin: '#8fc8f0' },
  mark(x, y, z, m) {
    const ax = abs(x);
    if (m === 'tuft') return min(ax, abs(ax - 0.16)) < 0.045 ? 'navy' : 'skin';
    if (m === 'nose') return 'white';
    if (m === 'body' && z > 1.2 && min(rect(x, y - 0.6, 0.04, 0.24, 0.03), rect(ax - 0.16, y - 0.56, 0.04, 0.2, 0.03)) < 0) return 'navy';
    if (m !== 'face' && m !== 'cheek') return;
    if (stroke(ax, y, 0.036, [0, -0.19, 0.11, -0.28, 0.19, -0.27]) < 0) return 'pink';
    if (min(line(ax, y, 0.51, 0.05, 0.66, 0.1, 0.028), line(ax, y, 0.52, -0.07, 0.68, -0.06, 0.028), line(ax, y, 0.49, -0.19, 0.63, -0.22, 0.028)) < 0) return 'navy';
  },
};

// --- Sky Rat ---------------------------------------------------------------------------

const bars = (x, y) => { const t = x * 0.62 - y * 0.78; return abs(t - 0.3) < 0.04 || abs(t - 0.46) < 0.04; };

const pumpkin = {
  paints: { black: '#16202a', grain: '#a8570f' },
  mark(x, y, z, m) {
    if (m === 'tile') {
      if (stroke(x, y, 0.075, [0.36, 0.6, 0.46, 0.5, 0.36, 0.34, 0.46, 0.2]) < 0) return 'black';
      if (disc(x + 0.5, y + 0.0, 0.05, 0.14) < 0 || stroke(x, y, 0.05, [0.4, 0.02, 0.54, 0.06]) < 0) return 'black';
    }
    if (m === 'body' && z < 0.92) {
      const run = abs(y) > abs(x) ? x : y;
      const wave = abs(z - 0.45 - 0.22 * sin(run * 4.2 + 1)) < 0.035 || abs(run - 0.12 + 0.1 * sin(z * 8)) < 0.03;
      return wave ? 'grain' : undefined;
    }
  },
};

const plainBars = {
  paints: { bar: '#3a3a3c', sheen: '#6d4a86' },
  mark: (x, y, z, m) => (m === 'wing' && bars(x, y) ? 'bar' : m === 'neck' && y < 0.24 ? 'sheen' : undefined),
};

const PANES = [[-0.6, 0.3, 0.6, 0.42], [-0.6, -0.12, 0.6, 0.0], [-0.6, -0.42, 0.6, -0.34], [0.34, 0.8, 0.42, -0.7], [-0.44, 0.6, -0.5, -0.6], [0.08, 0.8, 0.14, 0.2]];
const stainedGlass = {
  paints: { lead: '#34403f', pane: '#d3e4e6', bone: '#d9d5ca', bar: '#4a5256', rose: '#c4554c' },
  mark(x, y, z, m) {
    if (m === 'wing') return bars(x, y) ? 'bar' : undefined;
    if (m === 'neck') return y < 0.2 ? 'rose' : undefined;
    if (m !== 'tile') return;
    // An arched window.
    const arch = max(abs(x) - 0.58, -0.56 - y, hypot(x, max(0, y - 0.12)) - 0.58);
    if (arch > 0.03) return 'bone';
    if (arch > -0.03) return 'lead';
    return PANES.some((v) => stroke(x, y, 0.024, v) < 0) ? 'lead' : 'pane';
  },
};

const moonlit = {
  paints: { moon: '#96dc46', black: '#17181c', star: '#c8ccd2' },
  mark(x, y, z, m) {
    if (m === 'tile') {
      if (disc((x - 0.44) * 0.8 + (y - 0.36) * 0.6, (y - 0.36) * 0.8 - (x - 0.44) * 0.6, 0.18, 0.09) < 0) return hypot(x - 0.47, y - 0.42) < 0.045 ? 'star' : 'black';
      return hypot(x - 0.06, y - 0.04) < 0.6 ? 'moon' : 'black';
    }
    if (m === 'body' && z < 0.9 && noise(x * 9, y * 9, z * 9, 4) > 0.83) return 'star';
  },
};

const swirl = {
  paints: { silver: '#b4bcc6', blue: '#2c3a86', bar: '#26262c', teal: '#2f8f92' },
  mark(x, y, z, m) {
    if (m === 'wing') return bars(x, y) ? 'bar' : undefined;
    if (m === 'neck') return y > 0.26 ? 'teal' : undefined;
    if (m !== 'body' && m !== 'tile') return;
    // Rings that break up as they spread, painted outwards over the edges.
    const r = hypot(x, y - 0.05) + (1.05 - z) * 0.35;
    const a = atan2(y - 0.05, x);
    const ring = (r * 5.5 + 0.35 * sin(a * 3 + r * 6)) % 1;
    const gap = noise(Math.cos(a) * 2.4 + 5, Math.sin(a) * 2.4 + 5, r * 7, 5);
    return ring < 0.3 && gap > 0.5 ? 'silver' : ring > 0.55 && ring < 0.8 && gap < 0.42 ? 'blue' : undefined;
  },
};


// --- the sculpts in models.js -------------------------------------------------------

const star5 = (x, y, r) => { const s = 0.628; let a = atan2(x, y); a = abs(a - 2 * s * Math.round(a / (2 * s))); return hypot(x, y) * (cos(a) + 0.62 * sin(a)) < r; };
const heartAt = (x, y, r) => { const a = abs(x) / r, v = y / r; return v > 0.35 ? hypot(a - 0.45, v - 0.35) < 0.5 : a * 0.76 - v * 0.65 < 0.52; };

const vampire = {
  paints: { blood: '#c01820', fang: '#f4f0e6', brow: '#2c5cc8' },
  mark(x, y, z, m) {
    if (m === 'face' && line(abs(x), y, 0.14, 0.45, 0.52, 0.47, 0.05) < 0) return 'brow';
    if (m === 'face' && poly(abs(x), y, [0.06, -0.28, 0.14, -0.28, 0.1, -0.42]) < 0) return 'fang';
    if ((m === 'face' || m === 'body') && line(x, y, 0.2, -0.28, 0.24, -0.76, 0.045) < 0) return 'blood';
  },
};
const sprinkles = {
  paints: { icing: '#e88cb2', a: '#f4e8d8', b: '#5ac0d8', c: '#f0d048' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'face') return;
    if (z < 0.86 + 0.08 * sin(atan2(y, x) * 9)) return;
    const u = x * 7.5, v = y * 7.5, i = Math.floor(u), j = Math.floor(v), k = noise(i * 3.1, j * 2.7, 1, 5);
    if (k > 0.56 && abs(u - i - 0.5) < 0.42 && abs(v - j - 0.5) < 0.22) return k > 0.68 ? 'a' : k > 0.61 ? 'b' : 'c';
    return 'icing';
  },
};
const sunmoon = {
  paints: { gold: '#e2c42c', pale: '#f3e6b4' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    if (z > 0.9 && star5(x, y - 0.7, 0.1)) return 'gold';
    if (z > 0.8 && dots(x, y, 0.045, [-0.64, 0.3, 0.66, 0.34, -0.36, 0.48, 0.38, 0.5, 0, 0.26, 0.02, -0.34])) return 'pale';
    if (z < 0.7 && noise(x * 8, y * 8, z * 8, 4) > 0.8) return 'gold';
  },
};
const stars = { paints: { star: '#f4ecd0' }, mark: (x, y, z, m) => (m === 'body' && ((z > 0.8 && (star5(x + 0.5, y - 0.42, 0.1) || star5(x - 0.5, y - 0.36, 0.08) || star5(x - 0.02, y - 0.66, 0.09))) || noise(x * 9, y * 9, z * 9, 7) > 0.84) ? 'star' : undefined) };
const tears = { paints: { tear: '#6a4a32' }, mark: (x, y, z, m) => ((m === 'face' || m === 'lip') && min(line(abs(x), y, 0.24, 0.06, 0.26, -0.44, 0.045), hypot(abs(x) - 0.26, y + 0.44) - 0.07) < 0 ? 'tear' : undefined) };
const jazz = {
  paints: { teal: '#3aaed0', purple: '#6a3aa0' },
  mark(x, y, z, m) {
    if (m !== 'face') return;
    const a = abs(x);
    if (hypot(x, y + 0.13) < 0.12 && z > 1.1) return 'teal';
    if (a < 0.17 || a > 0.6 || y > 0.02 || y < -0.52) return;
    const v = y + 0.24 + 0.09 * sin(a * 22) - (x < 0 ? 0.12 : -0.1) * a;
    return abs(v - 0.05) < 0.045 ? 'purple' : abs(v) < 0.15 ? 'teal' : undefined;
  },
};
const mimikyu = { paints: { ink: '#1e1b1a', red: '#d8703a' }, mark: (x, y, z, m) => (m !== 'face' && m !== 'lip' ? undefined : hypot(abs(x) - 0.38, y + 0.2) < 0.09 ? 'red' : m === 'face' && noise(x * 11, y * 11, z * 11, 4) > 0.82 ? 'ink' : undefined) };
const candyheart = { paints: { heart: '#f0dce0', red: '#d8485c' }, mark: (x, y, z, m) => (m === 'visor' && heartAt(x, y + 0.12, 0.2) ? 'red' : m === 'body' && z < 0.7 && y < -0.7 && heartAt(abs(x) - 0.62, z - 0.34, 0.13) ? 'heart' : undefined) };
const talisman = { paints: { glyph: '#c83a2c' }, mark: (x, y, z, m) => (m === 'body' && y > 0.1 && min(stroke(x, y, 0.032, [0, 0.62, 0, 0.18]), stroke(x, y, 0.03, [-0.13, 0.52, 0.13, 0.52]), stroke(x, y, 0.03, [-0.09, 0.36, 0.09, 0.36])) < 0 ? 'glyph' : undefined) };
const inkwash = { paints: { ink: '#4a4442', soft: '#8c8682' }, mark: (x, y, z, m) => { if (m !== 'body') return; const n = noise(x * 2.6, y * 2.6, z * 3.4, 5) + (z < 0.4 ? 0.12 : 0); return n > 0.7 ? 'ink' : n > 0.6 ? 'soft' : undefined; } };
const heartfloor = { paints: { lime: '#a8e03a' }, mark: (x, y, z, m) => (m === 'floor' && heartAt(x, y, 0.36) ? 'lime' : undefined) };
const fiesta = { paints: { red: '#d84a34', yellow: '#f0c23a', cream: '#f0e8dc' }, mark: (x, y, z, m) => { if (m !== 'body') return; const u = abs((((abs(x) > abs(y) ? y : x) * 4 + 40) % 1) - 0.5); return abs(z - 0.32) < 0.1 && u + abs(z - 0.32) * 3 < 0.36 ? 'red' : abs(z - 0.32) < 0.13 ? 'yellow' : abs(z - 0.56) < 0.03 ? 'cream' : undefined; } };
const fringe = { paints: { hair: '#1a1719', shine: '#5a555c' }, mark: (x, y, z, m) => ((m !== 'face' && !(m === 'eye' && x < 0)) ? undefined : y > 0.16 + 0.5 * x + 0.08 * abs(sin(x * 12)) ? (abs(x + 0.2 + 0.3 * y) < 0.03 ? 'shine' : 'hair') : undefined) };
const cupstripes = { paints: { red: '#d84a34', ink: '#2a2624' }, mark: (x, y, z, m) => (m !== 'body' ? undefined : z < 0.6 && y < -0.5 ? (abs(((x * 5 + 40) % 1) - 0.5) < 0.22 ? 'red' : undefined) : undefined) };
const stitchgrin = { paints: { ink: '#1c1a1c' }, mark: (x, y, z, m) => (m === 'muzzle' && (abs(y + 0.6 - 0.45 * x * x) < 0.03 || (abs(y + 0.6 - 0.45 * x * x) < 0.1 && abs(((x * 6 + 40) % 1) - 0.5) < 0.13)) && abs(x) < 0.66 ? 'ink' : undefined) };

const front = (x, y, z) => (z < 0.96 && y < -0.62 ? z : undefined);
const campfire = {
  paints: { dusk: '#e8b48c', tree: '#161418', fire: '#f07a24', glow: '#f8d048' },
  mark(x, y, z, m) {
    if (z < 0.9) return;
    if (hypot(x, y + 0.48) < 0.09) return 'glow';
    if (poly(x, y, [-0.2, -0.62, 0.2, -0.62, 0.04, -0.22]) < 0) return 'fire';
    for (const [a, h] of [[-0.56, 0.5], [-0.3, 0.2], [0.34, 0.34], [0.58, 0.62], [0.08, 0.04]]) { const v = (y + 0.5) / (h + 0.5); if (v > -0.2 && v < 1 && abs(x - a) < 0.17 * (1 - v) * (0.6 + 0.4 * abs(sin(v * 12)))) return 'tree'; }
    return y < -0.42 ? 'tree' : y < 0.0 ? 'dusk' : undefined;
  },
};
const cactus = {
  paints: { cloud: '#f6f8f8', green: '#2f7a48', ground: '#a86a44', dirt: '#7c4a30' },
  mark(x, y, z) {
    if (z < 0.9) return front(x, y, z) === undefined ? (z < 0.6 ? 'ground' : undefined) : z < 0.7 + 0.05 * sin(x * 6) ? (noise(x * 7, z * 7, 1, 3) > 0.62 ? 'dirt' : 'ground') : undefined;
    if (y < -0.46 + 0.05 * sin(x * 5)) return 'ground';
    if (min(line(x, y, 0.3, -0.5, 0.3, 0.42, 0.1), stroke(x, y, 0.07, [0.3, -0.1, 0.56, -0.06, 0.56, 0.2]), stroke(x, y, 0.07, [0.3, -0.22, 0.04, -0.16, 0.04, 0.06]), line(x, y, -0.5, -0.5, -0.5, -0.1, 0.08), stroke(x, y, 0.05, [-0.5, -0.3, -0.34, -0.28, -0.34, -0.12])) < 0) return 'green';
    if (min(disc(x + 0.34, y - 0.52, 0.24, 0.08), disc(x + 0.24, y - 0.6, 0.13, 0.09)) < 0) return 'cloud';
  },
};
const headstones = {
  paints: { pink: '#e88ab0', stone: '#1c1822', moon: '#f6e6c8', ground: '#2a2036' },
  mark(x, y, z) {
    if (z < 0.9) return z < 0.66 ? 'ground' : undefined;
    for (const [a, h, w] of [[-0.42, 0.06, 0.16], [0.06, -0.1, 0.13], [0.46, 0.18, 0.18]]) if (min(rect(x - a, y - (h - 0.6) / 2, w, (h + 0.6) / 2, 0.01), hypot(x - a, y - h) - w) < 0) return (abs(x - a) < 0.025 && y > h - 0.18 && y < h + 0.08) || (abs(y - h + 0.02) < 0.025 && abs(x - a) < 0.08) ? 'pink' : 'stone';
    if (hypot(x + 0.36, y - 0.52) < 0.15) return 'moon';
    return y < -0.5 ? 'ground' : y < 0.24 ? 'pink' : undefined;
  },
};
const starhelmet = { paints: { star: '#f2f0ee' }, mark: (x, y, z, m) => { if (m !== 'helmet') return; const u = x * 4.4 + 40, v = (y - z * 0.5) * 4.4 + 40, j = Math.floor(v), i = Math.floor(u + (j & 1) * 0.5); return star5(u + (j & 1) * 0.5 - i - 0.5, v - j - 0.5, 0.34) ? 'star' : undefined; } };
const heartvisor = { paints: { heart: '#d0203c', shine: '#f4a0b0' }, mark: (x, y, z, m) => (m !== 'visor' ? undefined : heartAt(x + 0.12, y - 0.34, 0.08) ? 'shine' : heartAt(x + 0.04, y - 0.2, 0.4) ? 'heart' : undefined) };
const thirdeyecat = {
  paints: { fur: '#e8b070', eye: '#f4f0e0', ink: '#1c181e', pink: '#e88a9c' },
  mark(x, y, z, m) {
    if (m !== 'visor') return;
    const u = (x + 0.04) * 0.76, v = (y - 0.2) * 0.76, a = abs(u);
    if (hypot(a - 0.14, v - 0.04) < 0.035 || hypot(u, v - 0.17) < 0.03) return 'ink';
    if (hypot(a - 0.14, v - 0.04) < 0.08 || disc(u, v - 0.17, 0.09, 0.05) < 0) return 'eye';
    if (hypot(u, v + 0.09) < 0.04) return 'pink';
    if (hypot(u, v) < 0.3 || poly(a, v, [0.08, 0.24, 0.3, 0.14, 0.26, 0.42]) < 0) return 'fur';
  },
};
const boba = { paints: { pearl: '#3a2418' }, mark: (x, y, z, m) => { if (m !== 'body' || z > 0.72) return; const u = (abs(x) > abs(y) ? y : x) * 4 + 40, v = z * 4 + 40, i = Math.floor(u + (Math.floor(v) & 1) * 0.5); return hypot(u + (Math.floor(v) & 1) * 0.5 - i - 0.5, v - Math.floor(v) - 0.5) < 0.32 ? 'pearl' : undefined; } };
const mime = { paints: { ink: '#17161a', red: '#d0202c' }, mark: (x, y, z, m) => (m === 'face' && hypot(x, y - 0.03) < 0.1 && z > 1.1 ? 'red' : m === 'face' && poly(abs(x), y, [0.25, 0.28, 0.37, 0.28, 0.31, 0.54]) < 0 ? 'ink' : m === 'face' && poly(abs(x), y, [0.26, 0.17, 0.36, 0.17, 0.31, -0.12]) < 0 ? 'ink' : m === 'body' && y < -0.6 && abs(((z * 5) % 1) - 0.5) < 0.2 ? 'red' : undefined) };
const spiritmarks = { paints: { purple: '#4a4a9c' }, mark: (x, y, z, m) => (m !== 'body' || z < 0.8 ? undefined : min(disc(abs(x) - 0.27, y - 0.62, 0.065, 0.06), disc(abs(x) - 0.31, y - 0.02, 0.06, 0.075)) < 0 ? 'purple' : undefined) };
const blaze = { paints: { white: '#dcdcde' }, mark: (x, y, z, m) => (m === 'body' && z > 0.8 && disc(x, y - 0.42, 0.44 - 0.12 * max(0, 0.4 - y), 0.42) < 0.02 * sin(x * 40) ? 'white' : undefined) };

const lantern = {
  paints: { amber: '#f6a83c', cream: '#f4eed0' },
  mark(x, y, z, m) {
    if (m === 'horn' || z < 0.85) return;
    const a = abs(x), eye = poly(a, y, [0.08, 0.1, 0.2, -0.04, 0.42, -0.04, 0.56, 0.16, 0.36, 0.46, 0.2, 0.32]), grin = disc(x, y + 0.36 - 0.16 * x * x, 0.6, 0.16);
    if (min(line(a, y, 0.32, 0.02, 0.36, 0.3, 0.045), line(a, y, 0.2, 0.11, 0.44, 0.13, 0.04), grin + 0.06 + 0.05 * abs(sin(x * 16)), poly(a, y, [0, -0.02, 0.1, -0.16, 0, -0.16])) < 0) return 'cream';
    if (min(eye, grin) < 0) return 'amber';
  },
};

export const ART = {
  ...ART2,
  ...ART3,
  ...ART4,
  ...ART5,
  ...ART6,
  ...ART7,
  ...ART8,
  ...ART9,
  ...ART10,
  ...ART11,
  ...ART12,
  ...ART13,
  ...ART14,
  ...ART15,
  ...ART16,
  ...ART17,
  ...ART18,
  ...ART19,
  ...ART20,
  ...ART21,
  ...ART22,
  ...ART23,
  ...ART24,
  ...ART25,
  ...ART26,
  ...ART27,
  ...ART28,
  ...ART29,
  ...ART30,
  ...ART31,
  ...ART32,
  ...ART33,
  ...ART34,
  ...ART35,
  ...ART36,
  ...ART37,
  hockey, ogre, veins, orchid, catbus, teddy, tuxedo, nightOwl, tongue, soda, necropolis, tips, goldDust, unit01,
  acid, blueberry, hyper, sludge, goldLeaf, beans, bangs, cyborg, tiger, pumpkin, plainBars, stainedGlass, moonlit, swirl,
  vampire, sprinkles, sunmoon, stars, tears, jazz, mimikyu, candyheart, talisman, inkwash, heartfloor, fiesta, fringe, cupstripes, stitchgrin,
  campfire, cactus, headstones, starhelmet, heartvisor, thirdeyecat, boba, mime, spiritmarks, blaze, lantern,
};
