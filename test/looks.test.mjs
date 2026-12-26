import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { BEARDS, COVERED, CUTS, DYES, FLAT, HAIRS, LOOKS, PARTS, SKINS, UPRIGHT, USUAL, WEAR, anyLook, cast, clothes, dressed, layersOf, readLook } from '../src/room/looks.js';
import { colours, unpack } from '../src/room/room-paint.js';
import { BARE, putOver, wearing } from '../src/room/wardrobe.js';
import { KITS } from '../src/season/kits.js';
import { deskKeys } from '../src/gear/keysets/setart.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';

const load = (name) => {
  const raw = readFileSync(new URL(`../${name}`, import.meta.url)), file = raw[0] === 0x1f && raw[1] === 0x8b ? gunzipSync(raw) : raw;
  return unpack(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
};
const room = load('assets/room.bin'), you = load('assets/you.bin').sprites, ids = (list) => list.map(([id]) => id);
const dice = (n = 0) => () => (n = (n * 16807 + 11) % 2147483647) / 2147483647;
/** Every layer that some look needs. */
const every = (desk) => new Set(Object.keys(WEAR.head).flatMap((head) => ids(CUTS).flatMap((cut) => layersOf({ ...USUAL, head: [head, 'week'], cut }, desk)))
  .concat(ids(BEARDS).flatMap((beard) => layersOf({ ...USUAL, beard }, desk)), PARTS.flatMap((part) => Object.keys(WEAR[part]).flatMap((it) => layersOf({ ...USUAL, [part]: [it, 'week'] }, desk)))));

test('a look from before there were clothes keeps its skin and hair', () => {
  LOOKS.forEach((was, i) => assert.deepEqual(readLook(String(i)), { ...USUAL, ...was }));
  assert.deepEqual(readLook('8'), USUAL);
});

test('a look that can\'t be read goes back to the usual, a part at a time', () => {
  for (const text of [null, '', 'NaN', '{', '[]', 'null', '"beanie"', '{"head":7}', '{"shirt":["toString","week"]}', '{"skin":"red"}']) assert.deepEqual(readLook(text), USUAL, String(text));
  assert.deepEqual(readLook('{"head":["beanie","#d8433f"],"shoes":["boots","mud"],"pants":["kilt","week"]}'), { ...USUAL, head: ['beanie', '#d8433f'], shoes: ['boots', USUAL.shoes[1]], pants: ['jeans', 'week'] });
});

test('any look can be saved and read back', () => {
  const random = dice();
  for (let i = 0; i < 300; i++) { const look = anyLook(random); assert.deepEqual(readLook(JSON.stringify(look)), look); }
  assert.ok(new Set([...SKINS, ...HAIRS].map(([hex]) => hex)).size === SKINS.length + HAIRS.length);
  for (const { skin, hair } of LOOKS) assert.ok(SKINS.some(([c]) => c === skin) && HAIRS.some(([c]) => c === hair));
});

test('glasses that were worn like a hat are now on the nose', () => {
  for (const it of ['glasses', 'shades']) assert.deepEqual(readLook(JSON.stringify({ ...USUAL, cut: undefined, beard: undefined, eyes: undefined, head: [it, '#d8433f'] })), { ...USUAL, head: ['bare', readLook(null).head[1]], eyes: [it, '#d8433f'] });
  assert.deepEqual(readLook('{"cut":"mullet","beard":"goatee","eyes":["monocle","week"]}'), { ...USUAL, beard: 'goatee', eyes: ['none', 'week'] });
});

test('everything there is to wear colours zones that the art has', () => {
  for (const part of PARTS) for (const [cut, { name, paint }] of Object.entries(WEAR[part])) for (const [dye] of DYES) {
    assert.ok(name);
    for (const [zone, colour] of Object.entries(paint(dye === 'week' ? KITS[0].accent : dye, '#c98d62'))) {
      assert.ok(room.mats.includes(zone), `${cut} colours ${zone}`);
      assert.match(colour, /^#[0-9a-f]{6}$/, `${cut} on ${zone}`);
    }
  }
});

test('two shirts, or two pairs of anything, never look the same', () => {
  for (const part of PARTS.filter((p) => !['head', 'eyes'].includes(p))) {
    const all = Object.entries(WEAR[part]).map(([cut, { layer }]) => JSON.stringify([layer, clothes(KITS[0], { ...USUAL, [part]: [cut, '#3c9a57'] })]));
    assert.equal(new Set(all).size, all.length, part);
  }
});

test('a colour that follows the keyset changes with the week', () => {
  for (const kit of KITS) assert.equal(colours(kit, dressed(USUAL)).hoodie, kit.accent);
});

test('a crowd is a mix of people, and the same ones each time', () => {
  const crowd = cast(KITS[0], 'meetup 3', 60), of = (get) => new Set(crowd.map(({ look }) => get(look.wear))).size;
  assert.deepEqual(crowd, cast(KITS[0], 'meetup 3', 60));
  assert.notDeepEqual(crowd, cast(KITS[0], 'meetup 4', 60));
  assert.equal(new Set(crowd.map(({ id }) => id)).size, 60);
  for (const [what, least] of [['cut', 9], ['skin', 6], ['hair', 7]]) assert.ok(of((w) => w[what]) >= least, `${of((w) => w[what])} kinds of ${what}`);
  for (const [part, least] of [['head', 7], ['shirt', 9], ['pants', 6], ['shoes', 5]]) assert.ok(of((w) => w[part][0]) >= least, `${of((w) => w[part][0])} kinds of ${part}`);
  // They come in the week's colours, but in nothing that the player couldn't have on.
  for (const { look: { wear } } of crowd) { const same = readLook(JSON.stringify(wear)); for (const part of PARTS) assert.equal(same[part][0], wear[part][0]); for (const part of ['skin', 'hair', 'cut', 'beard']) assert.equal(same[part], wear[part]); }
});

test('each layer is drawn everywhere people are: at the desk, at a meetup, up close and in the mirror', () => {
  const folk = load('assets/folk.bin'), crowd = load('assets/crowd.bin'), filmed = load('assets/filmfolk.bin'), mirror = load('assets/wear/mirror.bin'), poses = ['typeA', ...Object.keys(you)];
  for (const F of [folk, crowd, filmed, mirror]) {
    assert.deepEqual(F.mats.slice(0, room.mats.length), room.mats);
    const drawn = new Set(Object.keys(F.sprites).filter((s) => s.includes('/')).map((s) => s.split('/')[0]));
    for (const layer of every(false)) if (F !== crowd || !/skirt|apron/.test(layer)) assert.ok(drawn.has(layer), `${layer} is missing`);
  }
  for (const layer of every(true)) {
    const desk = load(`assets/wear/${layer}-desk.bin`);
    assert.deepEqual(desk.mats, room.mats, layer);
    for (const pose in desk.sprites) assert.ok(poses.includes(pose), `${layer} in ${pose}`);
    if (layer === 'bare') { assert.equal(Object.keys(desk.sprites).length, poses.length); assert.ok(desk.sprites.typeA.head, 'the pose the room is drawn with says where the head is'); }
  }
});

// The lights on a headset are painted live.
test('whatever is drawn on somebody has a colour', () => {
  const mirror = load('assets/wear/mirror.bin'), random = dice(5);
  for (let i = 0; i < 400; i++) {
    const look = anyLook(random), palette = colours(KITS[i % KITS.length], dressed(look)), on = new Set(wearing(mirror, String(i % mirror.turns), look).mat);
    for (const m of on) if (m && mirror.mats[m] !== 'led') { const zone = mirror.mats[m]; assert.match(palette[zone] ?? palette[zone.split(':')[0]] ?? 'none', /^#[0-9a-f]{6}$/, `${zone} on ${JSON.stringify(look)}`); }
  }
});

test('hair goes under a hat, and all of it is gone under a scarf', () => {
  const look = (head, cut) => layersOf({ ...USUAL, head: [head, 'week'], cut });
  for (const head of FLAT) for (const cut of UPRIGHT) assert.ok(!look(head, cut).includes(cut), `${cut} sticks out of a ${head}`);
  for (const head of COVERED) for (const cut of ids(CUTS)) assert.deepEqual(look(head, cut), [head]);
  assert.deepEqual(layersOf(USUAL, true), [], 'the player is drawn with the usual look on');
});

test('a keyset on the desk colours the keys and leaves the clothes alone', () => {
  for (const set of Object.values(KEYSETS)) {
    const keys = Object.keys(deskKeys(set, room.mats));
    assert.ok(keys.length > 8 && keys.every((m) => ['alpha', 'mod', 'accent'].includes(m.split(':')[0])), set.id);
  }
});

test('a layer adds itself and leaves the rest of a pose alone', () => {
  const mats = ['', 'skin', 'hair', 'hoodie', 'hat', 'specs', 'desk'], planes = ['mat', 'edge'], n = (name) => mats.indexOf(name);
  const pose = (x, y, w, h, names, more) => ({ x, y, w, h, mat: Uint8Array.from(names, (m) => (m === BARE ? BARE : m ? n(m) : 0)), edge: Uint8Array.from(names, (m) => (m && m !== BARE ? 9 : 0)), ...more });
  const was = pose(4, 4, 2, 2, ['hair', 'skin', 'hoodie', ''], { head: [5, 4] }), names = (s) => [...s.mat].map((m) => mats[m]);
  const hat = pose(3, 3, 2, 2, ['hat', '', '', BARE]), now = putOver(was, [['beanie', hat]], { mats, planes });
  assert.deepEqual([now.x, now.y, now.w, now.h], [3, 3, 3, 3]);
  assert.deepEqual(names(now), ['hat', '', '', '', '', 'skin', '', 'hoodie', ''], 'the hat, a gap where the room shows, and the rest as it was');
  assert.deepEqual(now.head, [5, 4]);
  assert.deepEqual(names(was), ['hair', 'skin', 'hoodie', ''], 'the pose it came from is not touched');
  // A pair of glasses was drawn on somebody with short hair. Its arms go under a bob, but the strap of a patch goes round it.
  const specs = pose(4, 4, 2, 1, ['specs', 'specs']);
  assert.deepEqual(names(putOver(was, [['bob', pose(4, 4, 1, 1, ['hair'])], ['glasses', specs]], { mats, planes })), ['hair', 'specs', 'hoodie', '']);
  assert.deepEqual(names(putOver(was, [['bob', pose(4, 4, 1, 1, ['hair'])], ['patch', specs]], { mats, planes })), ['specs', 'specs', 'hoodie', '']);
  assert.deepEqual(names(putOver(was, [['beanie', pose(4, 4, 1, 1, ['hat'])], ['patch', specs]], { mats, planes })), ['hat', 'specs', 'hoodie', ''], 'nothing goes over a hat');
  assert.equal(putOver(was, [['beanie', undefined]], { mats, planes }), was, 'a layer that can\'t be seen from here changes nothing');
});
