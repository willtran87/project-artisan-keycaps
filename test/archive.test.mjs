// The archive lists, the paint guessed from names, and the market built on them.

import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { SCULPTS, MODELLED } from '../src/caps/sculpts.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { COLORWAYS as NAMES } from '../data/colorways.js';
import { ORDER } from '../src/caps/archive.js';
import { MATCHED } from '../src/caps/colorways/colorways2.js';
import { MATCHED3 } from '../src/caps/colorways/colorways3.js';
import { MATCHED4 } from '../src/caps/colorways/colorways4.js';
import { MATCHED5 } from '../src/caps/colorways/colorways5.js';
import { MATCHED6 } from '../src/caps/colorways/colorways6.js';
import { MATCHED7 } from '../src/caps/colorways/colorways7.js';
import { MATCHED8 } from '../src/caps/colorways/colorways8.js';
import { MATCHED9 } from '../src/caps/colorways/colorways9.js';
import { MATCHED10 } from '../src/caps/colorways/colorways10.js';
import { MATCHED11 } from '../src/caps/colorways/colorways11.js';
import { MATCHED12 } from '../src/caps/colorways/colorways12.js';
import { MATCHED13 } from '../src/caps/colorways/colorways13.js';
import { MATCHED14 } from '../src/caps/colorways/colorways14.js';
import { MATCHED15 } from '../src/caps/colorways/colorways15.js';
import { MATCHED16 } from '../src/caps/colorways/colorways16.js';
import { MATCHED17 } from '../src/caps/colorways/colorways17.js';
import { MATCHED18 } from '../src/caps/colorways/colorways18.js';
import { MATCHED19 } from '../src/caps/colorways/colorways19.js';
import { MATCHED20 } from '../src/caps/colorways/colorways20.js';
import { MATCHED21 } from '../src/caps/colorways/colorways21.js';
import { MATCHED22 } from '../src/caps/colorways/colorways22.js';
import { MATCHED23 } from '../src/caps/colorways/colorways23.js';
import { MATCHED24 } from '../src/caps/colorways/colorways24.js';
import { MATCHED25 } from '../src/caps/colorways/colorways25.js';
import { MATCHED26 } from '../src/caps/colorways/colorways26.js';
import { MATCHED27 } from '../src/caps/colorways/colorways27.js';
import { MATCHED28 } from '../src/caps/colorways/colorways28.js';
import { MATCHED29 } from '../src/caps/colorways/colorways29.js';
import { MATCHED30 } from '../src/caps/colorways/colorways30.js';
import { MATCHED31 } from '../src/caps/colorways/colorways31.js';
import { MATCHED32 } from '../src/caps/colorways/colorways32.js';
import { MATCHED33 } from '../src/caps/colorways/colorways33.js';
import { MATCHED34 } from '../src/caps/colorways/colorways34.js';
import { readName } from '../src/caps/colorways/names.js';
import { rollColorway } from '../src/caps/colorways/roll.js';
import { add, begin } from '../src/render/sdf.js';
import { renderGeometry } from '../src/render/gbuffer.js';
import { TIERS, hypeOf, marketOf, resale } from '../src/season/market.js';
import { describe, colourFamily, makerUrl } from '../src/caps/caps.js';

const ids = Object.keys(SCULPTS);

test('every sculpt in the archive is in the game once, with all its colorways', () => {
  assert.equal(new Set(ORDER).size, ORDER.length);
  assert.deepEqual([...ids].sort(), [...new Set([...ORDER, ...MODELLED])].sort());
  const lines = NAMES.split('\n');
  assert.equal(lines.length, ORDER.length);
  for (const [i, id] of ORDER.entries()) {
    const want = lines[i].split('\t').length;
    assert.ok(COLORWAYS[id].length >= want, `${id} has ${COLORWAYS[id].length} of ${want} colorways`);
    assert.equal(SCULPTS[id].count, want);
    assert.ok(SCULPTS[id].name && SCULPTS[id].maker, id);
  }
});

test('every sculpt matched to photos has its own model and a finish for its body', () => {
  for (const [id, list] of Object.entries({ ...MATCHED, ...MATCHED3, ...MATCHED4, ...MATCHED5, ...MATCHED6, ...MATCHED7, ...MATCHED8, ...MATCHED9, ...MATCHED10, ...MATCHED11, ...MATCHED12, ...MATCHED13, ...MATCHED14, ...MATCHED15, ...MATCHED16, ...MATCHED17, ...MATCHED18, ...MATCHED19, ...MATCHED20, ...MATCHED21, ...MATCHED22, ...MATCHED23, ...MATCHED24, ...MATCHED25, ...MATCHED26, ...MATCHED27, ...MATCHED28, ...MATCHED29, ...MATCHED30, ...MATCHED31, ...MATCHED32, ...MATCHED33, ...MATCHED34 })) {
    assert.ok(MODELLED.includes(id) && !SCULPTS[id].standIn, `${id} fell back to a stand-in`);
    assert.ok(SCULPTS[id].mats.includes('body'), `${id} has no body`);
    for (const cw of list) assert.ok(cw.finish.body, `${id} ${cw.name} has no body finish`);
  }
});

test('no sculpt takes a material from the one drawn before it', () => {
  for (const id of MODELLED) {
    begin();
    add(-1, 99); // what another cap might leave behind
    const g = renderGeometry(SCULPTS[id], 4), { mats } = SCULPTS[id];
    for (let k = 0; k < g.hit.length; k++) if (g.hit[k] === 1) assert.ok(g.mat[k] < mats.length, `${id} has no material ${g.mat[k]}`);
  }
});

test('every sculpt can be painted from a name, always the same way', () => {
  const hex = /^#[0-9a-f]{6}$/;
  for (const id of ids) for (const cw of [COLORWAYS[id][0], COLORWAYS[id].at(-1)]) {
    const mats = [SCULPTS[id], ...Object.values(SCULPTS[id].shapes ?? {})].flatMap((s) => s.mats ?? []); // a costume may have parts that the plain one lacks
    for (const [m, f] of Object.entries(cw.finish)) {
      for (const c of [].concat(f.c ?? f)) assert.match(c, hex, `${id} ${cw.name} ${m}`);
      if (cw.byName) assert.ok(mats.includes(m), `${id} has no ${m}`);
    }
    assert.ok(cw.finish.body, `${id} ${cw.name} has no body`); // whatever a colorway leaves out is painted like the body
    assert.ok(describe(cw) && colourFamily(cw));
  }
});

test('names are read the way a collector reads them', () => {
  assert.equal(readName('Red').colours[0], '#c5222e');
  assert.deepEqual(readName('Zxqv').colours, []);
  assert.ok(readName('Copper Patina').how.has('metal'));
  assert.notEqual(readName('Dark Red').colours[0], readName('Red').colours[0]);
});

test('colorways rolled in older saves keep their colours', () => {
  const h = createHash('sha256');
  for (const id of ids.slice(0, 10)) for (let seed = 0; seed < 200; seed++) h.update(JSON.stringify(rollColorway(SCULPTS[id], seed)));
  assert.equal(h.digest('hex').slice(0, 16), '43085b5eaef722ad');
});

test('prices stay inside the range the research found', () => {
  for (const id of ids) {
    const m = marketOf(id), values = COLORWAYS[id].slice(0, 40).map((cw) => resale(id, cw.name));
    assert.ok(TIERS[m.tier] && m.middle > 0 && m.odds > 0 && m.odds < 1, id);
    assert.ok(values.every((v) => v > 0 && v <= 3500), id);
  }
  const all = ORDER.slice(0, 400).flatMap((id) => COLORWAYS[id].slice(0, 30).map((cw) => hypeOf(id, cw.name).label));
  const share = (l) => all.filter((x) => x === l).length / all.length;
  assert.ok(Math.abs(share('Unloved') - 0.1) < 0.02 && Math.abs(share('Hyped') - 0.07) < 0.02);
});

test('Keycap Archivist maker URLs drop punctuation that 404s', () => {
  assert.equal(makerUrl({ maker: 'B.o.B Handcraft' }), 'https://keycap-archivist.com/maker/bob-handcraft/');
  assert.equal(makerUrl({ maker: 'shirouu.kaps' }), 'https://keycap-archivist.com/maker/shirouukaps/');
  assert.equal(makerUrl({ maker: 'Gaia’s Creature' }), 'https://keycap-archivist.com/maker/gaias-creature/');
  assert.equal(makerUrl({ maker: 'Ochre + Moss' }), 'https://keycap-archivist.com/maker/ochre-+-moss/');
  assert.equal(makerUrl({ maker: 'rtg_caps_' }), 'https://keycap-archivist.com/maker/rtg_caps_/');
  for (const id of ORDER) {
    const slug = makerUrl(SCULPTS[id]).replace('https://keycap-archivist.com/maker/', '').slice(0, -1);
    assert.doesNotMatch(slug, /[.’'\s]/, `${id}: ${SCULPTS[id].maker} -> ${slug}`);
  }
});
