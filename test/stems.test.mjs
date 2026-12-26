import test from 'node:test';
import assert from 'node:assert/strict';
import { SCULPTS, MODELLED } from '../src/caps/sculpts.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { stemsOf } from '../src/caps/stems.js';
import { solid } from '../src/render/solid.js';

const find = (maker, archive, name) => {
  const id = Object.keys(SCULPTS).find((i) => SCULPTS[i].maker === maker && SCULPTS[i].archive === archive);
  const cw = COLORWAYS[id].find((c) => c.name.replace(/\s+/g, ' ') === name);
  assert.ok(cw, `${maker} / ${archive} / ${name} is in the archive`);
  return stemsOf(SCULPTS[id], cw);
};

test('a cap only gets Topre when that colorway is known to have come in it', () => {
  assert.deepEqual(find('Bro Caps', 'BroBot - BBV2', 'Brass (Topre)'), ['topre']);
  assert.deepEqual(find('Bro Caps', 'BroBot - BBV2', 'Brass (MX)'), ['mx']);
  assert.deepEqual(find('Alpha Keycaps', 'Keypora', 'Thoccc Red (T)'), ['topre']);
  assert.deepEqual(find('Grimey as Fuck', 'Typebeast v3', 'Clout9 (MX/T)'), ['mx', 'topre']);
  assert.deepEqual(find('Clack Factory', 'Solid Color Skulls', 'Mint Gum'), ['mx', 'topre']);
  assert.deepEqual(find('Clack Factory', 'Solid Color Skulls', 'Painful Red'), ['mx']);
  assert.deepEqual(find('Nightcaps', 'Menloe', 'Ransom (T Variant)'), ['mx']);
  assert.deepEqual(find('Azi Keycaps', 'Topre Blank', 'Toxic'), ['topre']);
});

test('roman numerals and rolled colorways are not mistaken for a stem', () => {
  assert.deepEqual(stemsOf(SCULPTS.velites, { name: 'Noel MMXXIII' }), ['mx']);
  assert.deepEqual(stemsOf({ maker: 'Bro Caps', archive: 'Topre Sets' }, { name: 'X', rolled: true }), ['mx']);
});

test('every Clack colorway on the seen list exists under that name', () => {
  const both = Object.keys(SCULPTS).filter((i) => SCULPTS[i].maker === 'Clack Factory')
    .flatMap((i) => COLORWAYS[i].filter((c) => stemsOf(SCULPTS[i], c).length === 2));
  assert.equal(both.length, 18);
});

test('the two stems have the right holes and reach', () => {
  const mx = solid('skull', SCULPTS.skull, 'mx').map, topre = solid('skull', SCULPTS.skull, 'topre').map;
  const solidAt = (map, x, y, z) => map(x, y, z) < 0;
  assert.ok(!solidAt(mx, 0.18, 0, 0.2) && solidAt(mx, 0.18, 0.18, 0.2), 'MX: a cross in a solid post');
  assert.ok(!solidAt(topre, 0.1, 0.1, 0.2), 'Topre: hollow in the middle');
  assert.ok(solidAt(topre, 0.26, 0, 0.2) && solidAt(topre, -0.26, 0, 0.2), 'Topre: walls left and right');
  assert.ok(!solidAt(topre, 0, 0.26, 0.2) && !solidAt(topre, 0, -0.26, 0.2), 'Topre: slits front and back');
  assert.ok(solidAt(topre, 0.26, 0, -0.06) && !solidAt(mx, 0.26, 0, -0.06), 'only Topre reaches below the rim');
});

test('every modelled shape can be drawn', () => {
  for (const id of MODELLED) {
    const s = SCULPTS[id];
    for (let x = -1; x <= 1; x += 0.25) for (let y = -1; y <= 1; y += 0.25) for (let z = 0; z <= 1.8; z += 0.2) {
      let d;
      try { d = s.map(x, y, z); } catch (e) { assert.fail(`${id} ${s.name}: ${e.message}`); }
      assert.ok(Number.isFinite(d), `${id} ${s.name} at ${x}, ${y}, ${z}: ${d}`);
    }
  }
});
