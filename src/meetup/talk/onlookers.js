// Who comes over when you show your board, what they notice about it, and what they say. The words are in
// onlookers-words.js, and remarks.js puts them on the screen.
//
// sights() lists what is so about a loadout: what is on Esc, what matches, what the mat shows, what is new since
// the last time. Each sight has a list of lines by that name, and only what is so can be said. The regulars and
// the visitors you met in the hall come over as well, and have lines of their own for what they care about.
//
// S.shown  what you had with you at the last few meetups, so that people can tell what has changed
// `heard`  the lines that have ever been said, oldest first. It outlives a season. What hasn't been heard comes
//          first, and after that what was heard longest ago.
//
// Everything comes from the season, the week and those two, and none of it touches the season's own dice. No DOM in here.

import { dice, hash } from '../../season/chance.js';
import { sizeOfCap } from '../../caps/caps.js';
import { SCULPTS } from '../../caps/sculpts.js';
import { layoutOf } from '../../gear/boards/boards.js';
import { rigOf } from '../../gear/boards/realboards.js';
import { SWITCHES } from '../../gear/switches/switches.js';
import { MATS, hasArt } from '../../gear/mats/deskmats.js';
import { CASES } from '../../gear/cases.js';
import { goesUnder, inside, onStarter } from '../../gear/deskgear.js';
import { KEYSETS } from '../../gear/keysets/keysets.js';
import { facts, setsOn, wornSet } from '../../season/setmarket.js';
import { VENUES, loudAt, venueOf } from '../hall/venues.js';
import { levelOf, visitors } from './chatting.js';
import { aged, cast } from '../../room/looks.js';
import { isRegular, regularLook } from '../regulars.js';
import { planOf } from '../hall/hall-map.js';
import { stops } from '../meetup.js';
import { mixed } from './talk.js';
import * as G from '../../season/season.js';
import { AFTERWARDS, REGULARS, SEEN, THEMES, VISITORS } from './onlookers-words.js';

const { max, min, floor } = Math, sculptName = (cap) => SCULPTS[cap.sculpt].name, makerName = (cap) => SCULPTS[cap.sculpt].maker;
export const ONLOOKERS = {
  said: { wide: 4, tall: 3 },   // remarks while your board is being scored
  after: 13,                    // and at most this many once it is over
  quick: 62, long: 132,         // letters in one of each
  shown: 4,                     // meetups that people remember
  heard: 1600,                  // lines, of all the seasons together
  forgotten: 480,               // after this many others, a line is as good as new
};

// --- the words, read once ---------------------------------------------------------------------------------

/** Read a text as { name: [{ id, parts }] }. A line has the same `id` for as long as its words stay the same. */
export function read(text) {
  const book = {};
  let list = null, name = '';
  for (const row of text.split('\n').map((r) => r.trim()).filter(Boolean)) {
    if (row[0] === '#') { name = row.slice(2); if (book[name]) throw new Error(`Two lists are called ${name}`); list = book[name] = []; } else list.push({ id: (hash(`${name}/${row}`) >>> 0).toString(36), parts: row.split(/\s*\|\s*/) });
  }
  return book;
}
export const BOOK = { seen: read(SEEN), themes: read(THEMES), after: read(AFTERWARDS), regulars: read(REGULARS), visitors: read(VISITORS) };
/** Somebody's own lines, by the sight they are for, and '' for any time. */
const voiceOf = (book, name) => Object.entries(book).filter(([list]) => list.split(':')[0] === name).map(([list, lines]) => [list.split(': ')[1] ?? '', lines]);

const NUMBERS = 'no one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const inWords = (n) => NUMBERS[n] ?? String(n), START = ['colour', 'n', 'zone'];
/** Fill a line in, or null if there is something in it that isn't known. */
export function filled(line, about) {
  let whole = true;
  const text = line.replace(/\{(\w+)\}/g, (_, what, at) => { const word = about[what]; if (!word) { whole = false; return ''; } return START.includes(what) && /(^|[.!?] )$/.test(line.slice(0, at)) ? word[0].toUpperCase() + word.slice(1) : word; });
  return whole ? text : null;
}

// --- what there is to see ------------------------------------------------------------------------------------

/** What a sculpt is, as far as its name tells. The names are the makers' own, so these are only words that can't well mean anything else. */
const words = (list) => new RegExp(`(?:^|[^a-z])(?:${list})(?![a-z])`, 'i');
export const KINDS_OF = Object.fromEntries(Object.entries({
  cat: 'cats?|catto|kitty|kittens?|neko|meow|catly|catnap|sphynix', dog: '(?<!hot )dogs?|doge|doggo|shiba|corgi|puppy|pug|husky', bear: '\\w*bears?|teddy|ursa|grizzly', panda: '(?<!trash )pandas?', rabbit: 'rabbits?|bunny|bunnies', fox: 'fox|kitsune|fennec',
  frog: 'frogs?|froggy|toads?', duck: 'ducks?|ducky|mechaduck', bird: 'birds?|birb|owls?|eagles?|falcon|ravens?|penguins?|chickens?|rooster|parrot|pigeon', fish: 'fish|goldfish|\\w*whale|sharks?|koi|fugu|dolphin', snake: 'snakes?|cobra|serpent|viper',
  monkey: 'monkeys?|apes?|gorilla|chimp', dragon: 'dragons?|drakon|drake|wyvern', dinosaur: 'dino|dinosaurs?|t-?rex|raptor|triceratops', skull: 'skulls?|skele\\w*|skearleton|sculli|skully', ghost: 'ghosts?|phantom|spectre|wraith|boo', devil: 'devils?|demons?|lucifer|baphomet|cacodemon|imp|oni',
  monster: 'monsters?|monsuta|goblins?|orcs?|ogres?|trolls?|zombies?|mutants?|kraken|golem|\\w+thulhu|gargoyle|wendigo', robot: '\\w*bots?|robots?|mechas?|mechs?|automaton|droids?|androids?', knight: 'knights?|gladiators?|samurai|warriors?|paladin|spartan|crusader',
  wizard: 'wizards?|wiz|mage|witch|warlock|sorcerer|magician', king: 'kings?|queens?|princess|pharaoh|emperor', space: 'astronauts?|cosmos|cosmonauts?|kosmonavt|planets?|galaxy|nebula|moon|lunar|asteroids?|rocketeer|rocket', eye: '[\\w-]*watchers?|eyes?|eyeball|cyclops|beholder',
  flower: 'flowers?|(?<!stupid )trees?|sapling|bonsai|succulents?|blossom|botanical|lotus|cactus|sakura', mushroom: 'mushrooms?|shrooms?|shroomie', food: 'egg tart|burgers?|bento|cookies?|cakes?|cupcake|pudding|dumplings?|nigiri|sushi|pizz+as?|donuts?|doughnuts?|ice cream|kream|bao|tiramisu|noodles?|ramen|onigiri|taco|cheese|pancakes?',
  egg: 'eggs?(?! tart)', blank: 'blanks?', doll: 'dolls?|dolly|dollface', mask: 'masks?|masked', logo: 'flags?|logos?|emblems?',
}).map(([kind, list]) => [kind, words(list)]));
export const kindOf = (name) => Object.keys(KINDS_OF).find((kind) => KINDS_OF[kind].test(name)) ?? null;
/** The pairs that there is something to say about. */
const PAIRS = Object.keys(BOOK.themes).filter((name) => name.includes(' and ')).map((name) => name.split(' and '));

const ZONES = { esc: 'Esc', wasd: 'WASD', arrows: 'arrows', frow: 'F-row', nav: 'nav keys', macros: 'macros', thumbs: 'thumb keys' };
const QUIET = ['library', 'museum', 'observatory', 'theatre', 'aquarium', 'glasshouse'], LOUD = ['arcade', 'bowling', 'convention', 'station', 'cruise', 'hangar', 'arena', 'nightmarket', 'records', 'funfair'];
const SIZES = { 40: 'small board', 60: 'sixty', 65: '', 75: 'seventyfive', tkl: 'tkl', alice: 'alice' }, UNIFORM = ['dsa', 'xda', 'sa3', 'kam', 'pbs', 'g20'], TALL = ['sa', 'mt3', 'cherry0', 'dcs5', 'kat'];
const nightOf = (S) => ((S.season ?? 1) - 1) * G.RULES.weeks + S.week;
const same = (list, of) => list.length > 0 && list.every((c) => of(c) === of(list[0]));
const count = (list, of) => list.reduce((m, c) => m.set(of(c), (m.get(of(c)) ?? 0) + 1), new Map());

/** The caps on your board, from Esc on, with the key each is on. */
function onBoard(S) {
  const layout = layoutOf(S), out = [];
  for (const z of [...layout.zones].sort((a, b) => (b.id === 'esc') - (a.id === 'esc'))) for (const slot of z.slots) {
    const cap = S.board[slot] && G.capById(S, S.board[slot]), legend = layout.seats[slot]?.legend ?? '';
    if (cap) out.push({ cap, slot, zone: z.id, room: z.slots.length, key: /^[A-Za-z][\w ]*$/.test(legend) ? legend : null, kind: kindOf(sculptName(cap)) });
  }
  return out;
}
/** A maker or a name that is a sentence of its own is left to the lines without it. */
const short = (name, most = 44) => (name && name.length <= most ? name : null);
const tell = ({ cap, key, zone }) => ({ uid: cap.uid, cap: short(cap.name), sculpt: short(sculptName(cap)), maker: short(makerName(cap), 28), colour: cap.colour === 'Neutral' ? null : cap.colour?.toLowerCase(), key, zone: ZONES[zone] });

/** What people will remember of tonight. */
export function record(S) {
  const on = onBoard(S), own = wornSet(S), esc = on.find((c) => c.zone === 'esc');
  return { night: nightOf(S), board: rigOf(S)?.built?.id ?? S.layout, sets: setsOn(S).map((uid) => S.keysets.find((k) => k.uid === uid)?.id ?? 'stock').sort().join('+'), set: facts(own).plain ? null : KEYSETS[own.set ?? own.id]?.name, mat: S.mat, switch: inside(S), esc: esc ? esc.cap.uid : null, escName: esc ? short(esc.cap.name) : null, caps: on.map((c) => c.cap.uid), flex: S.result?.flex ?? 0 };
}
/** The meetups before tonight's, as record() put them down. */
const before = (S) => (S.shown ?? []).filter((r) => r.night < nightOf(S));
/** Your board has been seen: put down what it was. */
export function remember(S) {
  const now = record(S), was = before(S);
  S.shown = [...was, { ...now, best: max(now.flex, was.at(-1)?.best ?? 0) }].slice(-ONLOOKERS.shown);
}

/**
 * Everything that is so about your board and can be said, as { list, lines, zone, about, weight }. `zone` is the part of
 * the score that it belongs to, as scoreIt has them, or null for the whole of it.
 */
export function sights(S) {
  const on = onBoard(S), layout = layoutOf(S), out = [], add = (list, zone = null, about = {}, weight = 1, book = BOOK.seen) => { if (!book[list]) throw new Error(`Nobody has anything to say about ${list}`); out.push({ list, lines: book[list], zone, about, weight }); };
  const at = VENUES[venueOf(S)].at, n = on.length, esc = on.find((c) => c.zone === 'esc'), was = before(S).at(-1), now = record(S);
  add('any', null, {}, 1.2);
  add('place', null, { at }, 0.7);
  // The caps, all of them together
  if (!n) add('bare', null, {}, 3); else if (n <= 4) add('few', null, tell(on[0]), 1.6); else if (n >= 14) add('many', null, { n: inWords(n) }, 2);
  if (layout.zones.filter((z) => z.id !== 'rest' && z.id !== 'big').every((z) => z.slots.every((s) => S.board[s]))) add('full', null, {}, 3);
  const makers = count(on, (c) => makerName(c.cap)), colours = count(on, (c) => c.cap.colour), [topMaker, byThem] = [...makers].sort((a, b) => b[1] - a[1])[0] ?? [], [topColour, ofIt] = [...colours].sort((a, b) => b[1] - a[1])[0] ?? [];
  if (n >= 4 && byThem >= n * 0.75) add('one maker', null, { maker: short(topMaker, 28) }, 2);
  if (makers.size >= 6) add('many makers', null, {}, 1.4);
  if (n >= 4 && ofIt >= n * 0.8) { if (topColour === 'Neutral') add('greys', null, {}, 2); else add('one colour', null, { colour: topColour.toLowerCase() }, 2.4); }
  if ([...colours.keys()].filter((c) => c !== 'Neutral').length >= 5) add('rainbow', null, {}, 1.6);
  const sculpts = [...count(on, (c) => c.cap.sculpt)].sort((a, b) => b[1] - a[1])[0];
  if (sculpts?.[1] > 1) { const one = on.find((c) => c.cap.sculpt === sculpts[0]); add(sculpts[1] > 2 ? 'triplets' : 'twins', one.zone, tell(one), 2); }
  for (const z of layout.zones) {
    const here = on.filter((c) => c.zone === z.id);
    if (!ZONES[z.id] || z.slots.length < 3 || here.length < z.slots.length) continue;
    if (same(here, (c) => c.cap.sculpt)) add('zone sculpt', z.id, tell(here[0]), 4); else if (same(here, (c) => c.cap.colour) && here[0].cap.colour !== 'Neutral') add('zone colour', z.id, tell(here[0]), 3);
  }
  // Esc, and whatever else stands out on its own
  if (esc) add('esc', 'esc', tell(esc), 2.6); else if (n) add('esc empty', 'esc', {}, 1.6);
  const dearest = [...on].sort((a, b) => b.cap.value - a.cap.value)[0];
  for (const c of on) {
    const { cap, zone } = c, it = tell(c), size = sizeOfCap(cap), first = c === dearest || zone === 'esc' ? 1.5 : 1;
    if (cap.edition === 1) add('one', zone, it, 3 * first); else if (cap.edition === 3) add('three', zone, it, 1.6 * first); else if (cap.edition === 25) add('common', zone, it, 0.35 * first);
    if (['Hyped', 'Wanted', 'Grail colorway'].includes(cap.hype)) add('wanted', zone, it, 1.6 * first); else if (['Unloved', 'Soft'].includes(cap.hype)) add('unloved', zone, it, 0.9 * first);
    if (c === dearest && cap.value >= 260) add('dear', zone, it, 2);
    if (cap.raffle) add('won', zone, it, 0.8 * first);
    if (S.poured?.uid === cap.uid) add('cast', zone, it, 5); else if (S.fresh?.includes(cap.uid)) { add('tonight', zone, it, 3); if (S.tables?.had?.some((g) => g.cap?.uid === cap.uid)) add('dealt tonight', zone, it, 3); }
    if (was?.caps.includes(cap.uid) && before(S).length > 2 && before(S).at(-3).caps.includes(cap.uid)) add('old friend', zone, it, 0.8 * first);
    if (zone === 'rest') add('elsewhere', zone, it, 0.8);
    if (size.u >= 6) add('space bar', zone, it, 3); else if (size.u !== 1) add('wide', zone, it, 1.6);
    if (size.topre) add('topre', zone, it, 1.4);
    if (zone !== 'esc') add('cap', zone, it, c.kind ? 0.5 : 0.9);
    if (c.kind) add(c.kind, zone, it, 1.5 * first, BOOK.themes);
  }
  const kinds = new Set(on.map((c) => c.kind));
  for (const [a, b] of PAIRS) if (kinds.has(a) && kinds.has(b)) add(`${a} and ${b}`, null, {}, 3, BOOK.themes);
  // The keycaps
  const own = wornSet(S), k = facts(own), profile = k.profile, name = k.plain || own.parts ? null : short(k.name);
  if (k.plain) add('plain set', 'keyset', {}, 1.8); else if (own.parts) add('mixed set', 'keyset', {}, 3); else {
    add('set', 'keyset', { set: name, maker: short(k.maker, 28) }, 2.4);
    if (k.about) add('set about', 'keyset', { set: name, about: k.about }, 1.6);
    if (k.designer) add('designer', 'keyset', { designer: short(k.designer, 28) }, 0.8);
    if (k.year && k.year <= 2012) add('old set', 'keyset', { set: name, year: String(k.year) }, 1.4);
    if (k.resale >= 260) add('rare set', 'keyset', { set: name }, 1.6);
  }
  if (k.legends === 'blank') add('blank keys', 'keyset', {}, 3); else if (TALL.includes(profile)) add('tall', 'keyset', {}, 1.2); else if (UNIFORM.includes(profile)) add('uniform', 'keyset', {}, 1.2);
  if (profile === 'mt3') add('dished', 'keyset', {}, 1.4);
  if (['ceramic', 'metal', 'pom'].includes(k.material)) add('odd stuff', 'keyset', {}, 3);
  const bright = on.filter((c) => c.cap.colour !== 'Neutral'), goes = bright.filter((c) => k.matches.includes(c.cap.colour));
  if (!k.plain && goes.length) add('matching', goes[0].zone, { ...tell(goes[0]), set: name }, 1.6); else if (!k.plain && bright.length > 2) add('clashing', bright[0].zone, { ...tell(bright[0]), set: name }, 1.6);
  // What is under it, in it and round it
  const mat = MATS[S.mat], sw = SWITCHES[inside(S)], rig = rigOf(S), built = rig?.built, box = CASES[S.case];
  if (!mat) add('no mat', 'desk', {}, 1.4); else if (S.owned.find((g) => g.id === S.mat)?.first) add('plain mat', 'desk', {}, 0.8); else {
    add('mat', 'desk', { mat: short(mat.name) }, 1.4);
    if (hasArt(mat)) add('mat shows', 'desk', { shows: mat.reserved ? mat.ours : mat.shows }, 1.6);
    if (goesUnder(S.mat, k)) add('mat match', 'desk', { set: name }, 4);
  }
  if (sw) {
    const it = { switch: short(sw.name), sound: sw.sound };
    if (['clicky', 'tactile', 'linear', 'silent'].includes(sw.kind)) add(sw.kind, 'desk', it, 1.5);
    if (sw.sound) add('switch sound', 'desk', it, 1.4);
    if (sw.force?.bottom >= 68) add('heavy switch', 'desk', it, 1); else if (sw.force?.bottom <= 45) add('light switch', 'desk', it, 1);
    if (sw.lubed) add('lubed', 'desk', it, 0.6);
    if (loudAt(S) > 1) add('listening', 'desk', {}, 4);
    if (sw.kind === 'clicky' && QUIET.includes(venueOf(S))) add('quiet place, loud keys', 'desk', { at }, 4);
    if (sw.kind === 'silent' && LOUD.includes(venueOf(S))) add('loud place, silent keys', 'desk', { at }, 4);
  }
  if (built) {
    const it = { board: short(built.name), note: built.note, maker: short(built.by, 28), hue: built.colours.length > 1 ? short(rig.colour, 20) : null, year: built.year && String(built.year), kg: built.kg && String(Math.round(built.kg * 10) / 10) };
    if (onStarter(S)) add('basic board', 'desk', {}, 1); else {
      add('board', 'desk', it, 2.2);
      add('board note', 'desk', it, 1.5);
      if (built.year && built.year < 1995) add('old board', 'desk', it, 2.4);
      if (built.price >= 700) add('dear board', 'desk', it, 1.8);
      if (built.kg >= 2.6) add('heavy board', 'desk', it, 1.6); else if (built.kg && built.kg <= 0.55) add('light board', 'desk', it, 1.6);
    }
    if (SIZES[built.size]) add(SIZES[built.size], 'desk', {}, 0.9);
  }
  if (box && G.inCase(S).length) { add('case', 'kept', { case: short(box.name) }, 2); if (G.inCase(S).length >= box.places) add('full case', 'kept', {}, 2); }
  // What has changed since they last saw it
  // A season that was going on before anybody remembered anything has neither.
  if (!was) { if (nightOf(S) === 1) add('first time', null, {}, 3); } else {
    const more = now.caps.filter((uid) => !was.caps.includes(uid)).length, moved = was.board !== now.board, keys = was.sets !== now.sets;
    if (moved) add('new board', 'desk', { was: short(rigOf({ layout: was.board })?.built?.name) }, 4);
    if (keys && !k.plain) add('new set', 'keyset', { was: was.set && short(was.set) }, 3.4);
    if (was.mat !== now.mat && mat) add('new mat', 'desk', {}, 2);
    if (!moved && was.switch !== now.switch) add('new switches', 'desk', {}, 2.4);
    if (esc && was.esc && was.esc !== now.esc) add('new esc', 'esc', { was: was.escName }, 2.6);
    if (more >= 3 && now.caps.length > was.caps.length) add('grown', null, { n: inWords(more) }, 2.4);
    if (n && !more && !moved && !keys && was.mat === now.mat && was.esc === now.esc) add('same again', null, {}, 3);
    if (before(S).length > 1 && now.flex > was.best) add('record', null, {}, 1.6);
    if (S.season > 1 && S.week <= 2) add('back again', null, {}, 2.4);
  }
  if (G.isLast(S)) add('last night', null, {}, 2.4);
  return out;
}

// --- who is there --------------------------------------------------------------------------------------------

/** Those who walk round tonight and those with a keyboard on a table, as hall.js has them in the hall, so that you know them again. */
function inTheHall(S, kit) {
  const plan = planOf(venueOf(S)), { guests } = plan.venue, laps = plan.venue.laps?.[4] ?? 0, evening = `${S.seed}/${S.week}`, d = dice(hash(`${evening}/hall`));
  const hosts = plan.stops.filter((s) => s.host), seats = plan.seats.filter((s) => s.plays || d.odds(0.85)).length, looks = cast(kit, evening, hosts.length + guests + seats + plan.staff.length + laps), tables = stops(S);
  const owners = hosts.flatMap(({ id }, i) => { const s = tables.find((t) => t.id === id); return s?.kind === 'board' && id !== 'you' ? [{ name: s.name, voice: s.name, book: BOOK.regulars, look: isRegular(s.name) ? regularLook(s.name, G.weeksIn(S)) : looks[i].look }] : []; });
  const others = looks.slice(hosts.length, looks.length - seats - plan.staff.length - laps).reverse(), round = visitors(S, guests + plan.seats.length + plan.staff.length).slice(0, guests);
  return [...owners.filter((o) => voiceOf(o.book, o.voice).length), ...round.flatMap((face, i) => (others[i] ? [{ name: face.name, voice: face.kind, book: BOOK.visitors, look: face.look ?? aged(others[i].look, face.age) }] : []))];
}

/**
 * The `n` people behind your board, the last `front` of them in front, as { look, name, voice }. Those with something to say about
 * what is on it come first, and your friends. Whoever has no name is somebody you haven't met.
 */
export function crowdOf(S, kit, n, front) {
  const d = dice(hash(`${S.seed}/${S.week}/onlookers`)), lists = new Set(sights(S).map((s) => s.list)), strangers = cast(kit, `${S.seed}/${S.week}/strangers`, n).map(({ look }) => ({ look }));
  const cares = (p) => (levelOf(S, p.name) > 1 ? 2 : 0) + (voiceOf(p.book, p.voice).some(([list]) => list && lists.has(list)) ? 1.5 : 0) + d.next();
  const known = inTheHall(S, kit).map((p) => [cares(p), p]).sort((a, b) => b[0] - a[0]).slice(0, n > 12 ? 9 : 3).map(([, p]) => p);
  // Most of them are in the front row, with people between them that you don't know.
  const places = mixed(d, Array.from({ length: front }, (_, i) => n - front + i)).slice(0, max(2, floor(front * 0.6))).concat(mixed(d, Array.from({ length: n - front }, (_, i) => i)));
  known.forEach((p, i) => { strangers[places[i]] = p; });
  return strangers;
}

// --- what they say ----------------------------------------------------------------------------------------------

/**
 * What is said tonight about your board, as { zones, after }. `zones` has a quick remark for some of the `lit` parts of the score,
 * by their id, and `after` is what they say once it is over. A remark is { by, parts, ids }: `by` is who of `people` says the first
 * part, or null for anybody without a voice of their own, and the next part is somebody else's. `uid` is the cap they are
 * looking at, if it is one of them.
 */
export function commentary(S, { lit = [], people = [], heard = [], many = ONLOOKERS.said.wide }) {
  const d = dice(hash(`${S.seed}/${S.week}/remarks`)), all = sights(S), lists = new Map(all.map((s) => [s.list, s])), when = new Map(heard.map((id, i) => [id, i + 1])), said = new Set(), used = new Map(), spoke = new Map();
  const table = people.filter((p) => p.book === BOOK.regulars), friend = table.length ? d.pick(table).name : null;
  // What the people who came over from the hall have to say for themselves.
  const own = people.flatMap((p, by) => (!p.voice ? [] : voiceOf(p.book, p.voice).flatMap(([list, lines]) => {
    const sight = lists.get(list);
    if (list && !sight) return [];
    return [{ list: `${p.voice}: ${list}`, lines, by, zone: sight?.zone ?? null, about: { ...sight?.about, n: lists.get('many')?.about.n, friend }, weight: list ? 3.2 : 1.2, loud: p.voice === 'capslock_carl' }];
  })));
  const pool = [...all.map((s) => ({ ...s, by: null })), ...own];
  /** What can still be said from one list, with what has been heard least lately first. */
  const ready = (s, most, alone) => s.lines.flatMap(({ id, parts }) => {
    if (said.has(id) || (alone && parts.length > 1)) return [];
    const text = parts.map((part) => filled(s.loud ? part.replace(/\{\w+\}|[^{}]+/g, (bit) => (bit[0] === '{' ? bit : bit.toUpperCase())) : part, s.about));
    // The same line about another set or keyboard is news.
    const key = /\{(about|note|shows|sound)\}/.test(parts.join()) ? `${id}/${(hash(Object.values(s.about).join()) >>> 0).toString(36)}` : id;
    return text.every((t) => t && t.length <= most) ? [{ id: key, line: id, parts: text, age: heard.length - (when.get(key) ?? -Infinity) >= ONLOOKERS.forgotten ? 0 : when.get(key) }] : [];
  });
  const take = (from, most, alone = false, fresh = false) => {
    const can = from.map((s) => ({ s, lines: ready(s, most, alone) })).filter((o) => o.lines.length), news = can.filter((o) => o.lines.some((l) => !l.age)), open = news.length ? news : can;
    if (!open.length || (fresh && !news.length)) return null;
    // Something new to say comes first, and nobody goes on about one thing.
    const weigh = ({ s }) => s.weight / (1 + 5 * (used.get(s.list) ?? 0)) / (s.by === null ? 1 : 1 + 2 * (spoke.get(s.by) ?? 0));
    let left = d.next() * open.reduce((a, o) => a + weigh(o), 0);
    const { s, lines } = open.find((o) => (left -= weigh(o)) <= 0) ?? open.at(-1), oldest = min(...lines.map((l) => l.age)), line = d.pick(lines.filter((l) => l.age <= (oldest ? oldest + 2 : 0)));
    said.add(line.line);
    used.set(s.list, (used.get(s.list) ?? 0) + 1);
    if (s.by !== null) spoke.set(s.by, (spoke.get(s.by) ?? 0) + 1);
    return { list: s.list, by: s.by, parts: line.parts, id: line.id, uid: s.about.uid ?? null };
  };
  const zones = {}, worth = (id) => (id === 'esc' ? 9 : max(0, ...pool.filter((s) => s.zone === id).map((s) => s.weight)) + d.next());
  const chosen = lit.filter((id) => pool.some((s) => s.zone === id)).sort((a, b) => worth(b) - worth(a)).slice(0, many);
  for (const id of lit) if (chosen.includes(id)) {
    // Something new about that part, or something new about the whole of it, or else what they have said before.
    const here = pool.filter((s) => s.zone === id), remark = take(here, ONLOOKERS.quick, true, true) ?? take(pool.filter((s) => !s.zone), ONLOOKERS.quick, true, true) ?? take(here, ONLOOKERS.quick, true);
    if (remark) zones[id] = remark;
  }
  const { passed, flex, target } = S.result ?? {}, end = (list, weight) => ({ list, lines: BOOK.after[list], by: null, about: {}, weight });
  const how = [end(passed ? 'passed' : 'failed', 2), ...(!passed && flex >= target * 0.85 ? [end('close', 3)] : []), ...(passed && flex >= target * 2 ? [end('huge', 2.5)] : [])];
  const friends = people.flatMap((p, by) => (p.name && levelOf(S, p.name) > 1 ? [{ ...end('friend', 2), by, list: `friend ${by}`, loud: p.voice === 'capslock_carl' }] : []));
  const after = [take(how, ONLOOKERS.long)];
  for (let i = 1; i < ONLOOKERS.after; i++) after.push((i % 5 === 4 && take([...how, ...friends], ONLOOKERS.long, false, true)) || take(pool, ONLOOKERS.long));
  return { zones, after: after.filter(Boolean) };
}

/** Put down that a line has been said. */
export function hear(heard, id) {
  const at = heard.indexOf(id);
  if (at >= 0) heard.splice(at, 1);
  heard.push(id);
  if (heard.length > ONLOOKERS.heard) heard.splice(0, heard.length - ONLOOKERS.heard);
}
