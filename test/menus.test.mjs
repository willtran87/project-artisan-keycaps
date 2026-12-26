import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import * as G from '../src/season/season.js';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('starting over asks first, unless there is nothing to lose', async () => {
  // menus.js needs a page to import, so take the one rule out of it.
  const rule = read('src/ui/menus.js').match(/export const untouched = (\(S\) => .*);/)[1], untouched = new Function('RULES', `return ${rule}`)(G.RULES);
  const S = G.newSeason(7);
  assert.ok(untouched(S), 'a season as it was dealt');
  G.toggleEntry(S, S.drops.find((d) => d.kind === 'raffle').id);
  assert.ok(!untouched(S), 'a raffle entered');
  const later = G.newSeason(7);
  G.closeDrops(later);
  assert.ok(!untouched(later), 'on to the mail');
});

test('a season saved under the game\'s first name still loads', () => {
  assert.match(read('src/play.js'), /const SAVE = 'grail-season';/);
});

test('resetting all progress takes everything that is saved, except your look and the options', () => {
  const saving = readdirSync(new URL('../src', import.meta.url), { recursive: true }).filter((f) => f.endsWith('.js')).map((f) => f.replaceAll('\\', '/')).filter((f) => /localStorage\.setItem/.test(read(`src/${f}`))).sort();
  const progress = ['collection/collectionscreen.js', 'play.js'], stays = ['ui/motion.js', 'sound/music.js', 'room/room.js', 'sound/sound.js'];
  // What people have said about your board is saved by remarks.js, and play.js takes it away.
  assert.deepEqual(saving, [...progress, ...stays, 'meetup/talk/remarks.js'].sort(), 'something new is saved: should a reset take it away?');
  assert.match(read('src/play.js'), /localStorage\.removeItem\(REMARKS\)/);
  for (const f of progress) assert.match(read(`src/${f}`), /localStorage\.removeItem\(SAVE\)/, f);
  for (const f of stays) assert.doesNotMatch(read(`src/${f}`), /localStorage\.removeItem/, f);
  assert.match(read('src/play.js'), /function forget\(\) \{\s*collection\.forget\(\);/);
});

test('replaying a season deals the same makers and the same first week', () => {
  const dealt = (S) => JSON.stringify([S.makers, S.drops, S.caps]);
  for (let seed = 1; seed <= 20; seed++) assert.equal(dealt(G.newSeason(seed)), dealt(G.newSeason(seed)));
});

test('a season starts with two caps in a blind bag, and opening it changes nothing else', () => {
  const S = G.newSeason(7), { bag, ...dealt } = JSON.parse(JSON.stringify(S));
  assert.equal(bag, true);
  assert.equal(S.caps.length, 2);
  G.openBag(S);
  assert.deepEqual(JSON.parse(JSON.stringify(S)), dealt);
});

test('the room tells caps apart by how they look, because ids start again in every season', () => {
  const [a, b] = [G.newSeason(1), G.newSeason(2)];
  assert.deepEqual(a.caps.map((c) => c.uid), b.caps.map((c) => c.uid));
  assert.notDeepEqual(a.caps.map((c) => c.name), b.caps.map((c) => c.name));
  assert.doesNotMatch(read('src/room/room.js'), /\.uid\b/);
});
