// Keycap sets drawn in pixels: single keys, a whole keyboard, and the shape from the side.
//
// The profile decides how a key is built and the material how its plastic looks. Every
// key is 16 art pixels a unit whatever its shape, so artisans still fit beside them.

import { ramp } from '../../render/color.js';
import { hash } from '../../render/noise.js';
import { legendDots, nameOf, spotColour, spotRows } from './setlegend.js';
import { PROFILES, rowsOf } from './keysets.js';

const css = (c) => `rgb(${c.join()})`;

/**
 * What each profile looks like from above, in art pixels, 16 to a key and 1.2 mm each. The
 * plans are those in keysets.js. Seen from a little in front, a tall key shows more of its
 * front and less of its back.
 *
 * side, back, front   how far in the top starts on each side, counting the dark outline
 * dish                how the top is hollowed: 'scoop' curves from side to side, and the rest are bowls
 */
export const BUILDS = {
  oem: { side: 3, back: 1, front: 5, dish: 'scoop' },
  cherry: { side: 3, back: 1, front: 4, dish: 'scoop' },
  cherry0: { side: 3, back: 1, front: 4, dish: 'scoop' },
  sa: { side: 3, back: 1, front: 5, dish: 'bowl' },
  sa3: { side: 3, back: 1, front: 5, dish: 'bowl' },
  mt3: { side: 3, back: 1, front: 5, dish: 'deep' },
  kat: { side: 3, back: 2, front: 4, dish: 'bowl' },
  dsa: { side: 3, back: 3, front: 3, dish: 'bowl' },
  xda: { side: 2, back: 2, front: 2, dish: 'flat' },
  dcs: { side: 3, back: 1, front: 4, dish: 'scoop' },
  dcs5: { side: 3, back: 1, front: 4, dish: 'scoop' },
  kam: { side: 3, back: 3, front: 3, dish: 'bowl' },
  dss: { side: 3, back: 2, front: 4, dish: 'bowl' },
  asa: { side: 3, back: 1, front: 5, dish: 'bowl' },
  g20: { side: 2, back: 1, front: 3, dish: 'flat' },
  mtnu: { side: 3, back: 3, front: 3, dish: 'bowl' },
  pbs: { side: 3, back: 3, front: 3, dish: 'bowl' },
};
const DEPTH = { bowl: 0.9, deep: 1.7, flat: 0.35 };

/** Colours in the form the rest of the game uses for keys. */
export const setKeys = (k) => ({ set: k, ...Object.fromEntries(['alpha', 'mod', 'accent'].map((part) => [part, { face: k[part][0], ink: k[part][1] }])) });

/** The plastic of each key the room's desk has, for materials named 'mod:Shift' or 'mod:Right Shift' (see tools/room.mjs). */
export const deskKeys = (k, mats) => Object.fromEntries(mats.filter((m) => /^(alpha|mod|accent):/.test(m)).map((m) => {
  const [part, key] = m.split(':'), name = key.replace('Right ', '');
  return [m, coloursOf(k, part, name === 'Space' ? '' : name, 2, name !== key)[0]];
}));

/** The [plastic, legend] of one key: its own if the set names it, or else its part's. `right` is for a modifier after the letters. */
export function coloursOf(k, part, key = '', units = 1, right = false) {
  if (k.parts) k = k.parts[part];                          // a mix: this key is from another set than the letters, or may be
  if (!k.keys) return k[part];
  const name = (part === 'alpha' && !key ? 'Space' : nameOf(key, units)).replace('Ctrl', 'Control');
  return (right ? k.keys[`Right ${name}`] : null) ?? k.keys[name] ?? k[part === 'alpha' ? part : k.rest ?? part];
}

/** The shades of a colour, with steps in between, so that a shallow dish can be shaded gently. */
const tones = new Map();
function toneOf(hex, clear) {
  const id = hex + clear;
  if (!tones.has(id)) {
    const r = ramp(hex, clear), made = new Map();
    tones.set(id, (t) => {
      const q = Math.max(0, Math.min(24, Math.round(t * 4)));
      if (!made.has(q)) { const a = r[q >> 2], b = r[Math.min(6, (q >> 2) + 1)], f = (q % 4) / 4; made.set(q, css(a.map((v, i) => Math.round(v + (b[i] - v) * f)))); }
      return made.get(q);
    });
  }
  return tones.get(id);
}

/**
 * Draw one key with its top left corner at x, y. `w` and `h` are in art pixels and `unit`
 * is how many canvas pixels each covers. `shine` is 1 for a new set and falls with use.
 * `right` is for the second Shift, Alt and so on of a row.
 */
export function drawSetKey(ctx, x, y, w, h, k, part, { legend = '', real, right: second, unit = 1, shine = 1 } = {}) {
  if (k.parts) { shine = k.shines[part]; k = k.parts[part]; }
  const [face, ink] = coloursOf(k, part, legend, w / 16, second), b = BUILDS[k.profile], tone = toneOf(face, k.material === 'pc');
  const left = b.side, top = b.back, fw = w - b.side * 2, fh = h - b.back - b.front, right = left + fw - 1, foot = top + fh - 1;
  const box = (t, i, j, a, c) => { ctx.fillStyle = tone(t); ctx.fillRect(x + i * unit, y + j * unit, a * unit, c * unit); };

  // The body: a dark outline, then four walls that meet at the corners. The front faces you, so it is the lightest.
  box(0, 1, 0, w - 2, h);
  box(0, 0, 1, w, h - 2);
  box(3, 1, 1, w - 2, h - 2);
  for (let j = 1; j < h - 1; j++) {
    // Below the top the front wall widens towards the bottom, and above it the back wall does towards the back.
    const down = Math.max(0, j - foot) / Math.max(1, b.front - 1), up = Math.max(0, top - j) / Math.max(1, b.back - 1), reach = Math.round((b.side - 1) * (1 - Math.max(down, up)));
    if (reach > 0) { box(2.5, 1, j, reach, 1); box(1.75, w - 1 - reach, j, reach, 1); }
  }
  box(2, 1, h - 2, w - 2, 1);

  // The top. A scoop is lit along both its rims and shaded inside the left one.
  box(4, left, top, fw, fh);
  if (b.dish === 'scoop') {
    box(3.5, left + 1, top, 1, fh - 1);
    box(3.75, left + 2, top, 1, fh - 1);
    box(4.25, right - 1, top, 1, fh - 1);
    box(5, left, top, 1, fh - 1);
    box(4.75, right, top, 1, fh - 1);
    box(5, left + 1, foot, fw - 2, 1);
    box(3.5, left, foot, 1, 1);
    box(3, right, foot, 1, 1);
  } else {
    // A bowl is shaded on the far side and lit on the near one. A wide key's bowl is as wide as the key.
    const deep = DEPTH[b.dish], half = (fh - 1) / 2, flat = Math.max(0, fw - fh) / 2;
    for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) {
      const across = i - (fw - 1) / 2, u = Math.sign(across) * Math.max(0, Math.abs(across) - flat) / half, v = (j - half) / half;
      // MT3's dish has a floor and four slopes. The others are round.
      const far = b.dish === 'deep' ? Math.max(0, Math.max(Math.abs(u), Math.abs(v)) - 0.3) * 1.3 : Math.hypot(u, v) ** 1.5, t = 4 + deep * far * (0.35 * u + 0.75 * v);
      if (Math.abs(t - 4) >= 0.125) box(t, left + i, top + j, 1, 1);
    }
    const rim = b.dish === 'deep' ? 5.25 : 4.75;
    box(rim, left + 1, top, fw - 2, 1);
    box(rim - 0.25, left, top + 1, 1, fh - 2);
    if (b.dish === 'deep') box(rim - 0.5, right, top + 1, 1, fh - 2);
    const round = b.dish === 'deep' ? 3.75 : 3;             // MT3 has sharp corners, and the others have soft ones
    for (const [i, j] of [[left, top], [right, top], [left, foot], [right, foot]]) box(round, i, j, 1, 1);
  }

  // The plastic.
  if (k.material === 'pbt') for (let j = 1; j < fh - 1; j++) for (let i = 1; i < fw - 1; i++) {
    const n = hash(i + x, j + y, w, 3);
    if (n > 0.9) box(n > 0.95 ? 3.5 : 4.5, left + i, top + j, 1, 1);
  }
  if (k.material === 'pc') {                             // light from the switch below comes through the skirt
    box(5, 2, foot + 1, w - 4, 1);
    box(6, 3, foot + 2, w - 6, 1);
  }
  if (k.material === 'pom') box(5, left + 1, top + 1, Math.max(2, fw >> 1), 1);
  if (k.material === 'ceramic') { box(6, left + 1, top + 1, 3, 1); box(6, left + 1, top + 2, 1, 1); }    // the lamp in the glaze
  if (k.material === 'metal') for (let i = 0; i < fh - 2; i++) box(5.25, left + fw - 3 - i, top + 1 + i, 2, 1);    // and a streak across metal

  // Finger grease and a lamp: the more a set has been used, the wider the glare.
  if (shine < 1 && !['pbt', 'ceramic', 'metal'].includes(k.material)) {
    const wide = Math.max(2, Math.round((1 - shine) * 10)), at = left + fw - 2 - wide;
    for (let s = 0; s < Math.min(fh - 2, wide + 1); s++) box(6, at + wide - s, top + 1 + s, Math.max(1, wide >> 1), 1);
  }

  if (!legend || k.legends === 'blank') return;
  const wide = w * unit, per = 16 * unit, mid = (top + fh / 2) * unit;
  if (k.dots) {
    ctx.fillStyle = spotColour(legend, ink);
    for (const [i, j, a] of spotRows(wide, per, mid)) ctx.fillRect(x + i, y + j, a, 1);
    return;
  }
  ctx.fillStyle = ink;
  for (const [i, j] of legendDots(legend, { wide, per, x: left * unit, mid, print: k.print ?? k.profile, real })) ctx.fillRect(x + i, y + j, 1, 1);
}

function sheet(w, h, text) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  if (text) { c.setAttribute('role', 'img'); c.setAttribute('aria-label', text); } else c.setAttribute('aria-hidden', 'true');
  return [c, c.getContext('2d')];
}

/** One key for the board, at the size of `boardKey` in pixels.js. `real` is how wide the key really is, if it is drawn narrower. */
export function setKey(k, part, legend = '', units = 1, shine = 1, real = units, right = false) {
  const [c, ctx] = sheet(Math.round(units * 32), 32);
  drawSetKey(ctx, 0, 0, units * 16, 16, k, part, { legend, real, right, unit: 2, shine });
  return c;
}

// A 75% keyboard, in units: [width, part, what the key does]. Every row is 16 units wide.
const run = (text, part = 'alpha') => [...text].map((c) => [1, part, c]);
const keys = (names, part = 'mod', width = 1) => names.map((name) => [width, part, name]);
const LAYOUT = [
  [[1, 'accent', 'Esc'], ...keys(['F1', 'F2', 'F3', 'F4'], 'alpha'), ...keys(['F5', 'F6', 'F7', 'F8']), ...keys(['F9', 'F10', 'F11', 'F12'], 'alpha'), ...keys(['Print', 'Ins', 'Del'])],
  [...run('`1234567890-='), [2, 'mod', 'Backspace'], [1, 'mod', 'Home']],
  [[1.5, 'mod', 'Tab'], ...run('QWERTYUIOP[]'), [1.5, 'alpha', '\\'], [1, 'mod', 'PgUp']],
  [[1.75, 'mod', 'Caps Lock'], ...run('ASDFGHJKL;\''), [2.25, 'accent', 'Enter'], [1, 'mod', 'PgDn']],
  [[2.25, 'mod', 'Shift'], ...run('ZXCVBNM,./'), [1.75, 'mod', 'Shift'], [1, 'mod', '↑'], [1, 'mod', 'End']],
  [...keys(['Control', 'Code', 'Alt'], 'mod', 1.25), [6.25, 'alpha', ''], ...keys(['Alt', 'Fn', 'Ctrl']), ...run('←↓→', 'mod')],
];
export const BOARD = { w: 16 * 16 + 12, h: 6 * 17 + 14 };

function drawRows(ctx, rows, left, top, k, shine, unit) {
  rows.forEach((row, j) => {
    let x = left, right = false;
    for (const [units, part, legend] of row) {
      drawSetKey(ctx, x * unit, (top + j * 17) * unit, units * 16, 17, k, part, { legend, right, unit, shine });
      x += units * 16;
      right ||= part === 'alpha';
    }
  });
}

/**
 * A whole keyboard wearing the set, 268 by 116 art pixels. With `unit` 2 an art pixel
 * covers two canvas pixels, which leaves enough room to print the legends in full.
 */
export function setBoard(k, { shine = 1, desk = '#3a3340', unit = 1 } = {}) {
  const [c, ctx] = sheet(BOARD.w * unit, BOARD.h * unit, `A keyboard with ${k.name} keycaps`), shell = ramp(desk).map(css);
  const box = (colour, i, j, a, b) => { ctx.fillStyle = colour; ctx.fillRect(i * unit, j * unit, a * unit, b * unit); };
  box(shell[0], 2, 0, BOARD.w - 4, BOARD.h);
  box(shell[0], 0, 2, BOARD.w, BOARD.h - 4);
  box(shell[3], 2, 1, BOARD.w - 4, BOARD.h - 2);
  box(shell[3], 1, 2, BOARD.w - 2, BOARD.h - 4);
  box(shell[4], 2, 1, BOARD.w - 4, 1);
  box(shell[1], 5, 5, BOARD.w - 10, BOARD.h - 12);
  drawRows(ctx, LAYOUT, 6, 6, k, shine, unit);
  return c;
}

/** The top left of the keyboard, `w` by `h` art pixels, for a picture too small or too square for all of it. */
export function setCorner(k, w, h, shine = 1, unit = 1) {
  const [c, ctx] = sheet(w * unit, h * unit, `${k.name} keycaps`);
  ctx.drawImage(setBoard(k, { shine, unit }), 0, 0);
  return c;
}

// A few keys that show off all three colours, and run off the edges of a small picture.
const CLOSE = [[[1, 'accent', 'Esc'], ...run('123')], [[1.5, 'mod', 'Tab'], ...run('QWE')], [[1.75, 'mod', 'Caps Lock'], ...run('ASD')]];
export function setClose(k, shine = 1, w = 56, h = 47) {
  const [c, ctx] = sheet(w * 2, h * 2, `${k.name} keycaps`);
  drawRows(ctx, CLOSE, 0, 0, k, shine, 2);
  return c;
}

/** An accent, a letter and a modifier side by side, for a small picture that has to show all three. 96 by 34 pixels. */
export function setThree(k, shine = 1) {
  const [c, ctx] = sheet(96, 34, `${k.name} keycaps`);
  drawRows(ctx, [[[1, 'accent', 'Esc'], [1, 'alpha', 'A'], [1, 'mod', 'Tab']]], 0, 0, k, shine, 2);
  return c;
}

const SCALE = 1.5, PITCH = 19.05;                      // art pixels to the millimetre, and millimetres from key to key

/**
 * Six keys seen from the side, from the F-row at the back to the bottom row at the front. Heights,
 * depths and tilts are all to the one scale, so any two profiles can be held up to each other.
 */
export function setSide(k) {
  const p = PROFILES[k.profile], floor = 26, [c, ctx] = sheet(Math.round(6 * PITCH * SCALE), floor + 1, `${p.name} profile from the side`);
  const spare = (p.base - p.top) / 2, behind = Math.max(0.01, spare - p.back), ahead = p.base - behind - p.top;
  rowsOf(k).forEach(([height, tilt], row) => {
    const tone = toneOf(k[row % 5 ? 'alpha' : 'mod'][0], false), x = Math.round(row * PITCH * SCALE), wide = Math.round(p.base * SCALE), lean = Math.tan((tilt * Math.PI) / 180);
    const lid = (u) => height + lean * (u - behind - p.top / 2), back = lid(behind), front = lid(behind + p.top);
    /** The rim of a bowl dips between its corners, by whole pixels. A scoop hides behind its own rim. */
    const dip = (u) => { const v = (u - behind) / (p.top / 2) - 1; return p.round ? Math.round(p.dish * 0.7 * SCALE * (1 - v * v)) : 0; };
    for (let q = 0; q < wide; q++) {
      const u = ((q + 0.5) / wide) * p.base, rear = u < behind, fore = u > behind + p.top;
      const high = rear ? back * (u / behind) ** (1 / p.bulge) : fore ? front * ((p.base - u) / ahead) ** (1 / p.bulge) : lid(u), tall = Math.round(high * SCALE) - (rear || fore ? 0 : dip(u));
      for (let y = 0; y < tall; y++) {                  // up from the desk
        const near = tall - 1 - y, share = y / (height * SCALE);
        let t = p.bulge > 1 ? 3.25 + share : 3.75;      // a wall that swells turns towards the light as it closes in
        if (near === 0) t = fore ? 3 : 5;               // light along the rim
        else if (q === 0 || (rear && near < 2)) t = 4.5;
        else if (q >= wide - 1 || (fore && near < 2)) t = 2.5;
        if (y === 0) t = Math.min(t, 2.25);
        ctx.fillStyle = tone(t);
        ctx.fillRect(x + q, floor - 1 - y, 1, 1);
      }
    }
  });
  ctx.fillStyle = '#00000055';
  ctx.fillRect(0, floor, c.width, 1);
  return c;
}
