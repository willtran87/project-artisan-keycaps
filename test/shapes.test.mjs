// Names in the archive that cover more than one real sculpt: each colorway is drawn in the shape it has.

import test from 'node:test';
import assert from 'node:assert/strict';
import { SCULPTS, MODELLED, shapeOf } from '../src/caps/sculpts.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { rollColorway } from '../src/caps/colorways/roll.js';
import { renderGeometry } from '../src/render/gbuffer.js';
import { shade } from '../src/render/shade.js';
import { isLeftOut } from '../src/caps/caps.js';

/** A cap for a bigger key is drawn wider. That is no shape of its own. */
const plainly = (id) => id.replace(/~[\d.]+u$/, '');
const several = MODELLED.filter((id) => SCULPTS[id].shapes);

test('every extra shape belongs to colorways of its own', () => {
  assert.ok(several.length >= 9, `${several.length} sculpts`);
  for (const id of several) {
    const { shapes, mats, maker, name } = SCULPTS[id], drawn = new Map();
    for (const cw of COLORWAYS[id]) {
      const own = plainly(shapeOf(id, cw));
      drawn.set(own, (drawn.get(own) ?? 0) + 1);
      assert.ok(Object.keys(shapes).filter((k) => shapes[k].of(cw.name, cw.at)).length < 2, `${id} ${cw.name} has two shapes`);
    }
    for (const k in shapes) {
      const own = SCULPTS[`${id}~${k}`];
      assert.ok(drawn.has(`${id}~${k}`), `${id}: nothing is drawn as ${k}`);
      assert.equal(own.maker, maker);
      assert.equal(own.name, name);
      assert.equal(own.shapes, undefined);
      assert.notEqual(own.map, SCULPTS[id].map);
      if (!shapes[k].mats) assert.equal(own.mats, mats);
    }
  }
});

test('a cap whose real shape was left out is said to be a plain key', () => {
  const left = MODELLED.flatMap((id) => COLORWAYS[id].filter((cw) => isLeftOut(id, cw)).map((cw) => `${id} ${cw.name}`));
  assert.equal(left.length, 41);
  assert.ok(left.includes('k1fd744a Anpanman') && !left.includes('k1fd744a Capybara'));
  assert.ok(!COLORWAYS.k1fd744a.some((cw) => /Doxie/.test(cw.name) && isLeftOut('k1fd744a', cw)));
});

test('the extra shapes are not sculpts of their own', () => {
  for (const id of [...Object.keys(SCULPTS), ...MODELLED, ...Object.keys(COLORWAYS)]) assert.ok(!id.includes('~'), id);
});

test('asking again gives the same shape, and a cap nobody made has the first', () => {
  for (const id of several) {
    for (const cw of COLORWAYS[id]) assert.equal(shapeOf(shapeOf(id, cw), cw), shapeOf(id, cw));
    assert.equal(shapeOf(id), id);
    assert.equal(shapeOf(id, rollColorway(SCULPTS[id], 5)), id);
  }
  assert.equal(shapeOf('skull', COLORWAYS.skull[0]), 'skull');
});

/** Drawing them all takes minutes, so they are dealt out over several tests that can run side by side. */
const PARTS = 8;
for (let part = 1; part <= PARTS; part++) test(`every extra shape can be drawn and differs from the first, part ${part} of ${PARTS}`, () => {
  let n = 0;
  for (const id of several) {
    let first;
    for (const k in SCULPTS[id].shapes) {
      if (n++ % PARTS !== part - 1) continue;
      first ??= renderGeometry(SCULPTS[id], 32);
      const own = `${id}~${k}`, sculpt = SCULPTS[own], g = renderGeometry(sculpt, 32), cw = COLORWAYS[id].find((c) => plainly(shapeOf(id, c)) === own);
      const a = shade(g, sculpt, cw);
      let hit = 0, other = 0;
      for (let i = 0; i < g.hit.length; i++) {
        if (g.hit[i] === 1) { hit++; assert.equal(a[i * 4 + 3], 255, `${own}: a hole in the paint`); }
        if (g.hit[i] !== first.hit[i] || g.mat[i] !== first.mat[i]) other++;
      }
      assert.ok(hit > 100, `${own}: ${hit} pixels`);   // a key fob or a small figure takes up less room than a cap
      if (other > 10) continue;
      // Some only differ in a detail such as one painted jewel or a digit. That has to show at the size a cap is looked at,
      // which is larger for a wide one.
      const [near, plain] = [sculpt, SCULPTS[id]].map((s) => renderGeometry(s, s.half > 1 ? 192 : 96));
      const seen = near.hit.reduce((n, hit, i) => n + (hit !== plain.hit[i] || near.mat[i] !== plain.mat[i]), 0);
      assert.ok(seen > 2, `${own}: only ${seen} pixels differ`);
    }
  }
});
