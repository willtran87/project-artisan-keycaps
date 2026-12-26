// The real keyboards, switches and deskmats that people bring to a meetup: is everything there that
// their cards and pictures need, and can every keyboard be turned over?

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { REALS, worksOf } from '../src/gear/boards/realboards.js';
import { SWITCHES, inBoards, onTester, playOf } from '../src/gear/switches/switches.js';
import { MATS, matCredit, matDots, matLine } from '../src/gear/mats/deskmats.js';
import { caseLike, gapsOf, sizeOf, undersideOf } from '../src/gear/boards/casework.js';
import { ABOVE, BELOW, PITCH, drawSolid, frameOf, solidBoard } from '../src/render/solidboard.js';
import { SIZES } from '../src/gear/boards/boards.js';
import { edgesOf, paintCase } from '../src/gear/gearcards.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';
import { dice } from '../src/season/chance.js';

const boards = Object.values(REALS), switches = Object.values(SWITCHES), mats = Object.values(MATS), PIC = { w: 420, h: 240, foot: 100 }, hex = /^#[0-9a-f]{6}$/;
const see = (solid, yaw, elevation) => ({ ...drawSolid(solid, PIC.w, PIC.h, frameOf(solid, { yaw, elevation }, PIC)) });

test('there is a real keyboard of every size, and enough for a whole convention', () => {
  for (const size of SIZES) assert.ok(boards.filter((b) => b.size === size).length >= 2, size);
  assert.ok(boards.length >= 21 && inBoards().length >= 21);
  assert.equal(new Set(boards.map((b) => b.name)).size, boards.length);
});

// An Alice's keys are drawn upright and step down towards the middle, so there they do overlap a little.
const tilted = (name) => boards.find((b) => b.name === name).size === 'alice';
test('no two keys of a real keyboard overlap, and an artisan has somewhere to go', () => {
  for (const { name, layout } of boards) {
    layout.keys.forEach((k, i) => { for (const o of layout.keys.slice(i + 1)) { const wide = Math.min(k.x + k.w, o.x + o.w) - Math.max(k.x, o.x), high = Math.min(k.y, o.y) + 1 - Math.max(k.y, o.y); assert.ok(wide < 0.02 || high < (tilted(name) ? 0.2 : 0.02), `${name}: ${k.legend} and ${o.legend} by ${wide.toFixed(2)} × ${high.toFixed(2)}`); } });
    assert.ok(layout.keys.every((k) => k.x >= -0.01 && k.x + k.w <= layout.w + 0.01 && k.y >= -0.01 && k.y + 1 <= layout.h + 0.01), name);
    assert.ok(layout.zones.some((z) => z.id === 'esc' || z.name === 'Esc') && layout.places >= 3, `${name} has nowhere for its best cap`);
  }
});

test('every real keyboard says what it is', () => {
  for (const b of boards) {
    for (const part of ['name', 'by', 'kind', 'made', 'story', 'says', 'below']) assert.ok(b[part], `${b.name}: ${part}`);
    assert.ok(b.price > 0 && b.colours.length && b.colours.every((c) => c.name && hex.test(c.hex) && (!c.metal || hex.test(c.metal))), `${b.name}: price or colours`);
    assert.equal(b.weight === null || !!b.weight.name, true, `${b.name}: weight`);
  }
});

test('every real keyboard can be seen from above, from the side and from underneath', () => {
  const set = KEYSETS.olivia ?? Object.values(KEYSETS)[0];
  for (const b of boards) {
    const solid = solidBoard(b.layout, set, { works: worksOf(b) }), size = [ABOVE, 0.3, -0.6, BELOW].map((e) => { const { rgba } = see(solid, e < 0 ? Math.PI : 0.6, e); let n = 0; for (let i = 3; i < rgba.length; i += 4) n += rgba[i] === 255; return n; });
    assert.ok(size.every((n) => n > 8000), `${b.name}: ${size}`);
  }
});

test('a weight you can see is on the underside, and a hidden one is not', () => {
  for (const b of boards) {
    const works = worksOf(b), on = (works.weight ?? []).length + (works.plates ?? []).length;
    if (b.weight && !b.weight.hidden) assert.ok(on, `${b.name} says it has a weight and shows none`);
    const like = caseLike(works), size = sizeOf(like, b.layout, PITCH);
    assert.ok(undersideOf(like, size, () => [[90, 90, 90], [120, 120, 120], [60, 60, 60]]), b.name);
    for (const g of gapsOf(b.layout, like.extras)) assert.ok(g.w > 0 && g.h > 0, b.name);
  }
});

/** What is painted of a keyboard that lies flat: the colour of every dot, with the keys' own corner at 0, 0. */
function flat(b, art, works = worksOf(b)) {
  const { left, right, top, bottom } = edgesOf(b.layout, works, art), w = Math.ceil(b.layout.w * art) + left + right, h = Math.ceil(b.layout.h * art) + top + bottom, dots = Array(w * h), out = [];
  const ctx = { fillStyle: '', fillRect(x, y, a, c) { for (let j = y; j < y + c; j++) for (let i = x; i < x + a; i++) { const p = i + left, q = j + top; if (p < 0 || q < 0 || p >= w || q >= h) out.push([i, j]); else dots[q * w + p] = this.fillStyle; } } };
  paintCase(ctx, b.layout, works, art);
  paintCase(ctx, b.layout, works, art, true);
  return { out, at: (x, y) => dots[(Math.floor(y * art) + top) * w + Math.floor(x * art) + left] };
}

test('a keyboard that lies flat shows all that is on its case, on the border too', () => {
  for (const b of boards) for (const art of [16, 32]) {
    const { out, at } = flat(b, art);
    assert.deepEqual(out.slice(0, 3), [], `${b.name} has something past the edge of its picture`);
    for (const e of worksOf(b).extras) assert.ok([0, -0.6, 0.6].some((off) => at(e.x + e.w / 2 + (e.w < e.h ? off / art : 0), e.y + e.h / 2 + (e.w < e.h ? 0 : off / art))), `${b.name}: a ${e.kind} at ${e.x}, ${e.y} is not there`);
  }
});

test('the Plaid has its strip of tartan, its diodes and its lights when it lies flat', () => {
  const { at } = flat(REALS.plaid, 32), row = (y, x0, x1) => new Set(Array.from({ length: Math.round((x1 - x0) * 32) }, (_, i) => at(x0 + (i + 0.5) / 32, y)).filter(Boolean));
  assert.ok(row(-0.95, 0.5, 6.7).size >= 2, 'the tartan has two colours');
  assert.equal(row(-0.45, 0.5, 6.7).size, 4, 'copper and black diodes, each with a light and a dark side');
  const red = at(11.06, -0.75).match(/\d+/g).map(Number), green = at(11.39, -0.75).match(/\d+/g).map(Number);
  assert.ok(red[0] > red[1] + 60 && green[1] > green[0] + 60, `${red} and ${green}`);
});

test('only what stands up between the keys is painted over them', () => {
  const painted = (b, last) => { let n = 0; paintCase({ fillRect() { n++; } }, b.layout, worksOf(b), 32, last); return n; };
  assert.ok(painted(REALS['tex-shinobi'], true) > 10, 'the red pointing stick');
  assert.equal(painted(REALS.plaid, true), 0);
});

test('every switch has a number to show, a sound to make and a line that runs one way', () => {
  for (const s of switches) {
    for (const part of ['name', 'by', 'kind', 'story', 'says', 'colours', 'force', ...(s.short ? [] : ['sound'])]) assert.ok(s[part], `${s.name}: ${part}`);
    assert.ok(!Object.keys(s.force).length || [s.force.actuation, s.force.peak, s.force.bottom].some((g) => g > 0), `${s.name} has half a force`);
    if (s.curve) assert.ok(s.curve.every(([mm, g], i) => g >= 0 && g < 400 && (!i || mm > s.curve[i - 1][0])), `${s.name}: its line`);
    if (s.measured) assert.ok(s.curve, `${s.name} was measured by ${s.measured}, and the line is missing`);
    assert.ok(playOf(s, 1).length, `${s.name} makes no sound`);
  }
  assert.ok(inBoards().every((id) => SWITCHES[id].mx), 'a switch that does not take the caps is in a keyboard');
});

test('a keyboard that needs switches of its own names some that the game has', () => {
  for (const b of boards) assert.ok(!b.takes || (b.takes.length && b.takes.every((id) => SWITCHES[id] && !SWITCHES[id].mx)), b.name);
});

test('the switch tester has some of each kind', () => {
  for (let seed = 1; seed < 40; seed++) {
    const trays = onTester(dice(seed));
    assert.equal(new Set(trays.flat()).size, trays.flat().length, 'one is on it twice');
    for (const tray of trays) { const kinds = new Set(tray.map((id) => SWITCHES[id].kind)); assert.ok(tray.length === 12 && kinds.has('linear') && kinds.has('tactile') && kinds.has('clicky'), `${seed}: ${[...kinds]}`); }
  }
});

test('a deskmat shows art only when it is free to use and the picture is here', () => {
  assert.ok(mats.length >= 12);
  for (const m of mats) {
    assert.ok(m.name && m.shows && m.story && matLine(m) && m.colours.every((c) => hex.test(c)), m.name);
    if (m.art) {
      assert.ok(m.art.free ?? m.art.rights ?? m.art.credit ?? m.art.from, `${m.name}: nobody wrote down why it is free`);
      assert.ok(existsSync(new URL(`../tools/mats/${m.id}.mjs`, import.meta.url)), `${m.name}: nobody drew it`);
      // Its width and height are 16 bytes into a PNG. It is in the game's own dots, and in few colours.
      const png = readFileSync(new URL(`../assets/mats/${m.id}.png`, import.meta.url)), colours = png.indexOf('PLTE');
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], matDots(m.size), `${m.name}: bake it again with tools/mats.mjs`);
      assert.ok(colours > 0 && png.readUInt32BE(colours - 4) / 3 <= 64, `${m.name}: too many colours for a drawing`);
    } else if (m.reserved) assert.match(matCredit(m), /not ours to copy/);
  }
});
