// Talking to people at a meetup: who brings up what, what you can say to it, how it goes down, and what
// they remember. The words are in chats.js, chats-more.js, chats-folk.js, chats-guests.js and chats-play.js, and
// chatview.js shows it.
//
// A conversation is one thing to talk about after another. Each is a small tree: they say something, you
// pick an answer, they answer that, and so on. Everybody likes two kinds of answer and doesn't care for a
// third, so the same words go down differently with somebody else. Whoever likes you enough is a friend, and
// takes something off at their table (see `theirs` in tables.js).
//
// S.folk   what people think of you, by name: { like, taste, asked, kind, look }
// S.told   what you have told people about yourself: { pet: { is: 'cat', who: 'tactile_tina' } }
// S.chats  this evening's conversations, by name, and all that has been talked about this season
//
// `memory` is a list of what has ever been talked about, oldest first. It outlives a season, so that the next
// one has other things to say. Everything comes from the season, the week and that list, so a reload changes
// nothing, and none of it touches the season's own dice. No DOM in here.

import { dice, hash } from '../../season/chance.js';
import { SCULPTS } from '../../caps/sculpts.js';
import { KEYSETS } from '../../gear/keysets/keysets.js';
import { REALS } from '../../gear/boards/realboards.js';
import { SWITCHES } from '../../gear/switches/switches.js';
import { TABLE, isKeen, offersOf } from '../tables.js';
import { comingUp } from '../meetup.js';
import { isRegular } from '../regulars.js';
import { venueOf } from '../hall/venues.js';
import * as G from '../../season/season.js';
import { fill, mixed } from './talk.js';
import { ANYBODY, ASKABLE, ECHOES, NEWS_CHATS, PLACE_CHATS, STAFF_CHATS } from './chats.js';
import { ANYBODY_MORE, ASKABLE_MORE, KINDS_MORE } from './chats-more.js';
import { FOLK } from './chats-folk.js';
import { GOODBYE, HELLO, KINDS, LEAVING, NAMES } from './chats-guests.js';
import * as P from './chats-play.js';

const { min, max, round, ceil } = Math;

export const CHAT = {
  topics: 4,             // how much somebody has to say in an evening, and one more for each step they like you better
  asks: 3,               // how many things you can choose to bring up
  good: 4,               // from here you get on
  friend: TABLE.friend.like,   // and from here you are friends
  back: 3,               // a visitor who liked you this much may be there again
  returns: 0.6,          // and this often they are
  faces: 24,             // how many of them you remember from one season to the next
  remembered: 900,       // how long the list of what was talked about can get
};

// --- the words, read once ---------------------------------------------------------------------------------

/** Read what is written the way chats.js explains. Gives { id, tags, ask, says, replies: [{ tone, fact, text, says, replies }] } for each. */
export function read(text) {
  const all = [];
  let open = [];
  for (const row of text.split('\n')) {
    const deep = row.search(/\S/), line = row.trim();
    if (!line) continue;
    if (line[0] === '#') { const [, id, tags = ''] = line.match(/^# (\S+)(?: \[(.*)\])?$/) ?? []; if (!id) throw new Error(`Can't read "${line}"`); all.push({ id, tags: tags.split(' ').filter(Boolean), ask: null, says: null, replies: [] }); open = []; continue; }
    const topic = all.at(-1);
    if (line[0] === '?') { topic.ask = line.slice(2); continue; }
    if (line.slice(0, 2) !== '- ') { if (topic.says) throw new Error(`Two openings in ${topic.id}`); topic.says = line; continue; }
    const [, tone, key, is, says, answer] = line.match(/^- ([jksn])(?: #(\w+)=(\w+))?: (.+?) > (.+)$/) ?? [];
    if (!tone) throw new Error(`Can't read "${line}" in ${topic.id}`);
    while (open.length && open.at(-1).deep >= deep) open.pop();
    const reply = { deep, tone, fact: key ? { key, is } : null, text: says, says: answer, replies: [] };
    (open.at(-1)?.replies ?? topic.replies).push(reply);
    open.push(reply);
  }
  return all;
}

const all = new Map(), from = (text, more = {}) => read(text).map((t) => { const topic = { ...t, ...more }; if (all.has(t.id)) throw new Error(`Two topics are called ${t.id}`); all.set(t.id, topic); return topic; });
const lines = (text) => text.split('\n').map((l) => l.trim());
export const BOOK = {
  anybody: [...from(ANYBODY), ...from(ANYBODY_MORE)], ask: [...from(ASKABLE), ...from(ASKABLE_MORE)], echoes: from(ECHOES), news: from(NEWS_CHATS), staff: from(STAFF_CHATS), place: Object.values(PLACE_CHATS).flatMap((text) => from(text)),
  story: Object.fromEntries(Object.entries(FOLK).map(([name, { story }]) => [name, read(story).map((t, i) => { const topic = { ...t, id: `${name}/${t.id}`, chapter: i, of: name }; all.set(topic.id, topic); return topic; })])),
  kinds: Object.fromEntries(Object.entries(KINDS).map(([kind, { talk }]) => [kind, from(`${talk}\n${KINDS_MORE[kind] ?? ''}`, { kind })])),
};
/** Everything that is written out, by its id. */
export const TOPICS = all;

/** People who are not in the hobby, or too young for some of it, only talk about their own things and the place. */
const OUTSIDE = ['newcomer', 'plusone', 'lost', 'skeptic', 'gifter', 'courier', 'kid', 'nightnurse'];
/** What would be odd to hear from somebody. */
const NEVER = {
  sixtypercent: ['shelf', 'hands'], barebones_bo: ['shelf', 'worst'], hhkb_henrik: ['shelf', 'a-hero-2', 'most', 'most-2', 'regret', 'regret-2', 'tape', 'gift', 'into-1', 'into-2', 'into-3', 'into-4', 'maths'], moundsofcaps: ['shelf', 'maths', 'regret', 'regret-2'], tactile_tina: ['team', 'a-old'], linear_larry: ['team', 'tape', 'a-old'], clackmaster9k: ['team', 'quiet', 'tape'],
  kid: ['boss', 'old', 'a-first-job', 'a-first-job-2', 'a-school', 'a-school-2', 'a-pride-2', 'a-gift-2'], retired: ['boss', 'tomorrow', 'nerves', 'old'], oldhand: ['boss', 'tomorrow', 'into-1', 'into-2', 'into-3', 'into-4', 'old', 'tape'], student: ['boss', 'tomorrow', 'most', 'most-2', 'old'], quitter: ['shelf', 'maths'], onemorecap: ['maths'], maker: ['tape'], capslock_carl: ['quiet'], collector: ['hobby', 'hobby-2'],
};
/** Some of them sound like nobody else, whatever they talk about. */
const VOICE = { capslock_carl: (line) => line.replace(/\{(\w+)\}|[^{}]+/g, (part) => (part[0] === '{' ? part : part.toUpperCase())) };

// --- who somebody is --------------------------------------------------------------------------------------

const TASTE = { j: ['Likes a joke', 'Not one for jokes'], k: ['Likes a kind word', 'Not one for kind words'], s: ['Likes a straight answer', 'Not one for straight talk'], n: ['Likes to be asked', 'Not one for questions'] };
const folk = (S, name) => ((S.folk ??= {})[name] ??= { like: 0, taste: '', asked: [] });
const likeOf = (S, name) => S.folk?.[name]?.like ?? 0;
/** 0: you haven't met. 1: you've talked. 2: you get on. 3: you're friends. */
export const levelOf = (S, name) => { const f = S.folk?.[name]; return !f?.met ? 0 : f.like >= CHAT.friend ? 3 : f.like >= CHAT.good ? 2 : 1; };
export const LEVELS = ['You haven\'t talked before', 'You\'ve talked', 'You get on', 'You\'re friends'];
/** What you have found out about how to talk to them. */
export const tastesOf = (S, name) => [...(S.folk?.[name]?.taste ?? '')].map((t) => TASTE[t.toLowerCase()][t === t.toLowerCase() ? 0 : 1]);

/** Which evening it is, counted from your very first. */
const nightOf = (S) => ((S.season ?? 1) - 1) * G.RULES.weeks + S.week, seasonOf = (night) => ceil(night / G.RULES.weeks);
/** What has been said this evening. It starts afresh every week, and what the season remembers stays. */
function tonight(S) {
  const now = nightOf(S), was = S.chats;
  if (was?.week === now) return was;
  const on = !!was && seasonOf(was.week) === seasonOf(now);
  if (was && !on) newFaces(S);
  return (S.chats = { week: now, with: {}, all: on ? was.all : [], words: [], back: null });
}
/** Between seasons you can ask people the same again, and only the visitors you got on with best are remembered, or there would be more of them every year. */
function newFaces(S) {
  const all = Object.entries(S.folk ?? {}), kept = new Set(all.filter(([, f]) => f.kind && f.look && f.like >= CHAT.back).sort(([, a], [, b]) => b.like - a.like).slice(0, CHAT.faces).map(([name]) => name));
  S.folk = Object.fromEntries(all.filter(([name, f]) => !f.kind || kept.has(name)).map(([name, f]) => [name, { ...f, asked: [] }]));
}
const nature = (who) => FOLK[who.name] ?? KINDS[who.kind] ?? { likes: 'ks', cool: 'n' };

/**
 * The `n` people who walk round this evening, as { name, kind, is, look }. Those you got on with may be back, and only they have a `look`.
 * The rest have a name that nobody else has had this season, as long as there are any.
 */
export function visitors(S, n) {
  const night = tonight(S), d = dice(hash(`${S.seed}/${S.week}/visitors`)), was = Object.entries(S.folk ?? {}).filter(([, f]) => f.kind && f.since < nightOf(S));
  // It is settled when you come in, so what you say to them tonight doesn't change who is there.
  night.back ??= was.filter(([name, f]) => f.like >= CHAT.back && f.look && dice(hash(`${S.seed}/${S.week}/${name}/back`)).odds(CHAT.returns)).map(([name]) => name).slice(0, max(1, min(3, round(n / 5))));
  const back = night.back.map((name) => { const { kind, look } = S.folk[name]; return { name, kind, is: KINDS[kind].is, look }; });
  const names = mixed(dice(hash(`${S.seed}/names`)), NAMES).filter((name) => !was.some(([one]) => one === name)), kinds = mixed(dice(hash(`${S.seed}/kinds`)), Object.keys(KINDS)), at = (S.week - 1) * 13;
  const fresh = Array.from({ length: max(0, n - back.length) }, (_, i) => { const kind = kinds[(at + i) % kinds.length]; return { name: names[(at + i) % names.length], kind, is: KINDS[kind].is, age: KINDS[kind].age }; });
  return [...back, ...mixed(d, fresh)];
}

// --- what can come up ------------------------------------------------------------------------------------

/** Whether everything a topic needs is so. `on` is { judged, name } and so on. */
function fits(S, topic, { judged, name }) {
  const goal = G.target(S), { flex } = S.result ?? {}, week = S.week, last = week >= G.RULES.weeks;
  const is = (tag) => {
    const [what, arg] = tag.split(/:(.*)/);
    if (what === 'told') { const [key, value] = arg.split('='), fact = S.told?.[key]; return value ? fact?.is === value && fact.who !== name : !!fact; }
    return { before: !judged, passed: judged === 'passed', failed: judged === 'failed', clear: flex >= goal, again: S.season > 1, week: week === +arg, late: week >= 5 && !last, last, known: !!S.known?.length, yourcase: !!S.case, poor: S.cash < 40, rich: S.cash >= 400, news: S.news?.id === arg, at: venueOf(S) === arg }[what];
  };
  return topic.tags.every((tag) => (tag[0] === '!' ? !is(tag.slice(1)) : is(tag)));
}

/** Things to talk about, best first: what has never come up, then what was longest ago. What came up this season already is left out. */
function freshest(S, memory, list, seed) {
  const d = dice(hash(seed)), season = new Set(S.chats?.all), when = (t) => memory.lastIndexOf(t.id);
  return mixed(d, list.filter((t) => !season.has(t.id))).sort((a, b) => when(a) - when(b));
}

const speech = { wasd: 'WASD', arrows: 'the arrows', frow: 'the F-row', esc: 'the Esc key', nav: 'the nav keys', thumbs: 'the thumb keys', macros: 'the macro keys' };
const near = (n) => round(n / 5) * 5;
const makerOf = (cap) => SCULPTS[cap.sculpt].maker;
const answers = (d, list, about = {}) => mixed(d, list).map(([tone, text, says]) => ({ tone, text: fill(text, about), says: fill(d.pick(says), about), replies: [] }));

/**
 * What there is to do in a conversation. Each gives { ask, says, replies, prop }, or null if there is nothing to do it with. `on` has the people
 * at the tables as `tables`, who it is as `who`, whether the `sound` is on, and what has been said. A reply with `right` is a good one, whoever you ask.
 */
const PLAY = {
  /** Show them one of yours. What they like is what they pay more for. */
  show(S, d, { who, sold }) {
    const mine = mixed(d, S.caps.filter((c) => !sold.includes(c.uid)).sort((a, b) => b.value - a.value).slice(0, 5)).slice(0, 3);
    if (!mine.length) return null;
    const likes = who.table ? offersOf(S, who.table).likes : { by: 'colour', is: d.pick(['Neutral', 'Red', 'Gold', 'Green', 'Blue', 'Purple']) }, want = likes.by === 'maker' ? likes.is : likes.is === 'Neutral' ? 'neutral colours' : `something ${likes.is.toLowerCase()}`;
    const about = { want }, line = (list) => { const s = fill(d.pick(list), about); return s.replace(/(^|[.!?] )([a-z])/g, (_, a, b) => a + b.toUpperCase()); };
    return { ask: d.pick(P.SHOW.ask), says: d.pick(P.SHOW.says), prop: null, replies: mine.map((cap) => { const right = isKeen(likes, cap); return { text: cap.name, cap, right, says: right ? line(P.SHOW.yes) : cap.edition === 1 ? line(P.SHOW.one) : line(P.SHOW.no), replies: [] }; }) };
  },
  price(S, d, { shown }) {
    const cap = d.pick(shown.filter((c) => c.value >= 30));
    if (!cap) return null;
    const right = near(cap.value), wrong = d.odds(0.5) ? [near(right * d.in(0.4, 0.6)), near(right * d.in(1.6, 2.1))] : d.odds(0.5) ? [near(right * d.in(1.5, 1.8)), near(right * d.in(2.3, 3))] : [near(right * d.in(0.55, 0.68)), near(right * d.in(0.25, 0.4))];
    if (new Set([right, ...wrong]).size < 3) return null;
    return { ask: d.pick(P.PRICE.ask), says: d.pick(P.PRICE.says), prop: { cap }, replies: [right, ...wrong].sort((a, b) => a - b).map((n) => ({ text: `$${n}`, right: n === right, says: fill(d.pick(n === right ? P.PRICE.yes : P.PRICE.no), { price: right }), replies: [] })) };
  },
  maker(S, d, { shown }) {
    const cap = d.pick(shown), others = cap && mixed(d, [...new Set(shown.map(makerOf))].concat(S.makers.map((id) => SCULPTS[id].maker)).filter((m, i, list) => m !== makerOf(cap) && list.indexOf(m) === i)).slice(0, 2);
    if (!cap || others.length < 2) return null;
    const maker = makerOf(cap);
    return { ask: d.pick(P.MAKER.ask), says: d.pick(P.MAKER.says), prop: { cap }, replies: mixed(d, [maker, ...others]).map((m) => ({ text: m, right: m === maker, says: fill(d.pick(m === maker ? P.MAKER.yes : P.MAKER.no), { maker }), replies: [] })) };
  },
  /** Only for those who can hear it, and only two that are far enough apart. */
  ear(S, d, { sound }) {
    const list = sound ? mixed(d, Object.values(SWITCHES).filter((s) => s.mx && s.kind !== 'clicky' && s.name.length < 24)).slice(0, 30) : [], one = list[0], other = list.find((s) => one && Math.abs(s.pitch - one.pitch) > 0.4);
    if (!other) return null;
    const deep = one.pitch < other.pitch ? one : other;
    return { ask: d.pick(P.EAR.ask), says: d.pick(P.EAR.says), prop: { switches: [one.id, other.id] }, replies: [one, other].map((s, i) => ({ text: `The ${i ? 'second' : 'first'} one`, right: s === deep, says: fill(d.pick(s === deep ? P.EAR.yes : P.EAR.no), { deep: deep.name }), replies: [] })) };
  },
  esc(S, d, { shown }) {
    const list = mixed(d, shown), one = list[0], other = list.find((c) => c.name !== one?.name && c.presence !== one.presence);
    if (!other) return null;
    const best = G.presenceOf(one) > G.presenceOf(other) ? one : other;
    return { ask: d.pick(P.ESC.ask), says: d.pick(P.ESC.says), prop: null, replies: [one, other].map((cap) => ({ text: cap.name, cap, right: cap === best, says: d.pick(cap === best ? P.ESC.best : P.ESC.other), replies: [] })) };
  },
  lies(S, d) {
    const [lie, ...real] = mixed(d, P.FACTS).slice(0, 3);
    return { ask: d.pick(P.LIES.ask), says: d.pick(P.LIES.says), prop: null, replies: mixed(d, [lie, ...real]).map(([text, more]) => ({ text: `${text}.`.replace(/^I/, 'You').replace(/^You've/, 'You\'ve').replace(/^You'm/, 'You\'re').replace(/^You was/, 'You were'), right: text === lie[0], says: text === lie[0] ? d.pick(P.LIES.yes) : fill(d.pick(P.LIES.no), { more }), replies: [] })) };
  },
  quiz(S, d, { memory, now }) {
    // Once it has been asked, it stays that one.
    const left = P.QUIZ.filter(([q]) => !memory.includes(`quiz/${q}`)), [question, right, ...wrong] = P.QUIZ.find(([q]) => q === now?.asked) ?? d.pick(left.length ? left : P.QUIZ);
    return { ask: d.pick(P.QUESTION.ask), says: question, note: `quiz/${question}`, asked: question, prop: null, replies: mixed(d, [right, ...wrong]).map((text) => ({ text, right: text === right, says: fill(d.pick(text === right ? P.QUESTION.yes : P.QUESTION.no), { right }), replies: [] })) };
  },
  /** What they'd do on your board: what is empty, then what isn't full, then the weakest. */
  advice(S, d) {
    const zones = G.scoreBoard(S).zones.filter((z) => speech[z.id] && z.slots.length).map((z) => ({ ...z, n: z.slots.filter((i) => S.board[i]).length, of: z.slots.length })), empty = zones.find((z) => !z.n), part = [...zones].filter((z) => z.n < z.of).sort((a, b) => a.of - a.n - (b.of - b.n))[0], zone = empty ?? part ?? [...zones].sort((a, b) => a.presence / a.of - b.presence / b.of)[0];
    if (!zone) return null;
    return { ask: d.pick(P.ADVICE.ask), says: fill(d.pick(empty ? P.ADVICE.empty : part ? P.ADVICE.part : P.ADVICE.full), { zone: speech[zone.id], n: zone.n, of: zone.of }), prop: null, replies: answers(d, P.ADVICE.replies) };
  },
  next(S, d) {
    const drop = S.week < G.RULES.weeks && S.phase === 'meetup' && d.pick(comingUp(S));
    return drop ? { ask: d.pick(P.NEXT.ask), says: fill(d.pick(P.NEXT.says), { maker: makerOf(drop.cap), cap: drop.cap.name }), prop: { cap: drop.cap }, replies: answers(d, P.NEXT.replies) } : null;
  },
  /** What they think of somebody else here, which you can pass on. */
  who(S, d, { who, tables }) {
    const known = FOLK[who.name]?.of ?? {}, here = tables.map((t) => t.name).filter((name) => known[name] && !S.chats?.with[name]?.over), other = d.pick(here);
    if (!other) return null;
    const about = { other };
    return { ask: fill(d.pick(P.OPINION.ask), about), says: known[other], prop: null, replies: [{ tone: 'j', text: d.pick(P.OPINION.tell), says: d.pick(P.OPINION.told), word: { to: other, from: who.name, quote: known[other] }, replies: [] }, { tone: 'k', text: d.pick(P.OPINION.nice), says: d.pick(P.OPINION.liked), replies: [] }, { tone: 'n', text: d.pick(P.OPINION.why), says: d.pick(P.OPINION.since), replies: [] }] };
  },
  /** And somebody they said something about has it from you. */
  passed(S, d, { who, now }) {
    const word = S.chats?.words?.find((w) => w.to === who.name && (!w.done || now));
    if (!word) return null;
    const about = { teller: word.from, quote: word.quote };
    return { ask: null, says: fill(d.pick(P.PASSED.says), about), prop: null, replies: answers(d, P.PASSED.replies, about), then: () => { word.done = true; } };
  },
  gear(S, d, { who }) {
    const own = who.table?.own, set = own && KEYSETS[own.keysets?.find((k) => k.uid === own.worn)?.id], things = { board: own?.built?.name && REALS[own.built.id] ? own.built.name : null, switch: SWITCHES[own?.switch]?.name, set: set && !set.plain ? set.name : null }, what = d.pick(Object.keys(things).filter((k) => things[k]));
    return what ? { ask: d.pick(P.GEAR.ask[what]), says: fill(d.pick(P.GEAR.says[what]), { name: things[what] }), prop: null, replies: answers(d, P.GEAR.replies).slice(0, 3) } : null;
  },
};
/** Those anybody can ask for. The others only fit some people. */
const GAMES = ['show', 'price', 'maker', 'ear', 'esc', 'lies', 'quiz', 'advice', 'next', 'who', 'gear'], NOT_OUTSIDE = ['price', 'maker', 'ear', 'esc', 'advice', 'next', 'quiz'];

// --- the conversation -----------------------------------------------------------------------------------

/**
 * Talk to somebody. `who` is { name, kind, staff, table }: a regular has the `table` they are behind, and a visitor or somebody who works there doesn't. `on`
 * has everybody else's `tables`, the `memory`, whether it is `judged`, and whether there is `sound`. Nothing changes until `begin` or `choose` is called.
 */
export function talkWith(S, who, on) {
  const { name } = who, { memory, judged = null, tables = [], sound = false } = on, key = `${S.seed}/${S.week}/${name}`;
  tonight(S);
  const mine = nature(who), shout = VOICE[name] ?? ((line) => line), outside = OUTSIDE.includes(who.kind), evening = { ...on, who, judged, name };
  const it = () => S.chats.with[name], never = NEVER[name] ?? NEVER[who.kind] ?? [];
  const shown = () => tables.flatMap((t) => t.own.board.map((uid) => uid && t.own.caps.find((c) => c.uid === uid)).filter(Boolean));

  /** A topic by its id, with everything filled in. What is played is dealt again from the same dice, so it is the same each time. */
  function topic(id) {
    if (id.startsWith('play/')) { const what = id.split('/')[1], got = PLAY[what](S, dice(hash(`${key}/${id}`)), { ...evening, now: it()?.now?.id === id ? it().now : null, shown: shown(), sold: S.tables?.gone ?? [] }); return got && { ...got, id, tags: [], game: what }; }
    const t = all.get(id);
    if (!t) return null;
    const about = { teller: S.told?.[t.tags.find((tag) => tag.startsWith('told:'))?.slice(5).split('=')[0]]?.who, host: on.host ?? tables[hash(key) % max(1, tables.length)]?.name };
    const put = (r) => ({ ...r, says: fill(r.says, about), text: fill(r.text, about), replies: r.replies.map(put) });
    return /\{(\w+)\}/.test(JSON.stringify(t)) ? { ...put({ ...t, text: '' }), ask: t.ask } : t;
  }
  /** Where the conversation is: the topic, and the answers you have picked so far. */
  function where() {
    const { now } = it() ?? {}, t = now && topic(now.id);
    let at = t, i = 0;
    while (at && i < now.path.length) at = at.replies[now.path[i++]];
    return at ? { topic: t, at } : null;
  }

  const ok = (t) => fits(S, t, evening) && !never.includes(t.id) && (!t.id.startsWith('new-') || who.kind === 'newcomer');
  const pick = (list, what) => freshest(S, memory, list.filter(ok), `${key}/${what}/${it()?.said.length ?? 0}`)[0];
  /** What they could bring up themselves. First who they are, then what is going on, then anything. */
  function theirs() {
    const d = dice(hash(`${key}/theirs/${it()?.said.length ?? 0}`));
    if (who.staff) return pick(BOOK.staff, 'staff');
    if (PLAY.passed(S, d, evening)) return { id: 'play/passed' };
    const own = who.kind && pick(BOOK.kinds[who.kind], 'kind'), about = () => pick([...BOOK.news, ...BOOK.place], 'now'), heard = () => !outside && pick(BOOK.echoes, 'echo'), loose = () => (outside ? null : pick(BOOK.anybody, 'any'));
    const order = who.kind && !it()?.said.length ? [() => own, heard, about, loose] : mixed(d, [about, heard, loose, loose, () => own]);
    // Something you have never heard, if there is anything left, and otherwise whatever comes first.
    let first = null;
    for (const next of order) { const t = next(); if (t && !memory.includes(t.id)) return t; first ??= t || null; }
    return first;
  }
  /** The next bit of a regular's story: one an evening, in order. It starts over when it was long ago. */
  function chapter() {
    const list = BOOK.story[name];
    if (!list || it()?.said.some((id) => id.startsWith(`${name}/`))) return null;
    const next = list.find((t) => !memory.includes(t.id));
    if (next) return next;
    return memory.length - memory.lastIndexOf(list.at(-1).id) > CHAT.remembered / 3 ? list.find((t) => !S.chats.all.includes(t.id)) : null;
  }
  /** Something to ask them that you haven't asked them, and that nobody has told you the answer to that they'd give. */
  function question() {
    const asked = S.folk?.[name]?.asked ?? [];
    return outside || who.staff ? null : pick(BOOK.ask.filter((t) => !asked.includes(t.ask)), 'ask');
  }
  /** What you could say next, as ids. It is worked out once and then kept, so that it is the same after a reload. */
  function menu() {
    const { said } = it(), d = dice(hash(`${key}/menu/${said.length}`)), games = mixed(d, GAMES.filter((g) => !(outside || who.staff) || !NOT_OUTSIDE.includes(g))).map((g) => `play/${g}`).filter((id) => !said.includes(id) && topic(id)?.ask);
    // What nobody has played tonight comes first.
    const played = Object.values(S.chats.with).flatMap((o) => o.said), [game, other] = games.sort((a, b) => played.includes(a) - played.includes(b));
    // And a question that you have had an answer to before makes way for something new.
    const asked = question()?.id, own = theirs()?.id, [one, two] = asked && own && memory.includes(asked) && !memory.includes(own) ? [own, asked] : [asked, own];
    const list = [chapter()?.id, one, game, two, other].filter(Boolean);
    return [...new Set(list)].slice(0, CHAT.asks);
  }
  const patience = () => (who.staff ? 2 : CHAT.topics + max(0, levelOf(S, name) - 1));

  function start(id) {
    const t = topic(id), me = it();
    me.now = { id, path: [], ...(t.asked && { asked: t.asked }) };
    me.menu = null;
    me.said.push(id);
    me.line = t.says;
    if (t.ask) { const f = folk(S, name); if (!t.game && !t.of) f.asked = [...f.asked, t.ask]; }
    for (const note of [t.game ? null : id, t.note]) if (note) { S.chats.all.push(note); memory.push(note); }
    if (memory.length > CHAT.remembered) memory.splice(0, memory.length - CHAT.remembered);
    t.then?.();
    if (!t.replies.length) rest();
  }
  /** That was all about that. */
  function rest() {
    const me = it();
    me.now = null;
    if (me.said.length >= patience()) { me.over = true; me.menu = []; } else me.menu = menu();
    if (!me.menu.length) me.over = true;
  }

  const talk = {
    /** They look up. Called each time you come over. */
    begin() {
      const d = dice(hash(`${key}/hello`)), level = levelOf(S, name), cool = likeOf(S, name) < 0;
      let me = it();
      if (me?.over) { me.line = d.pick(lines(cool ? GOODBYE.cool : GOODBYE.warm)); me.you = null; return talk; }
      // Somebody else may have told you meanwhile what they were going to say.
      if (me?.menu?.some((id) => S.chats.all.includes(id))) me.menu = menu();
      if (me && (me.menu || where())) return talk;
      me = S.chats.with[name] = { said: me?.said ?? [], now: null, menu: null, line: '', you: null, over: false };
      const f = folk(S, name), first = theirs();
      // They have something to say, or they say hello and leave it to you. Whoever walks round always has something.
      if (first && (who.kind || who.staff || first.id === 'play/passed' || d.odds(0.6))) start(first.id);
      else { me.line = d.pick(lines(HELLO[!level ? 'new' : cool ? 'cool' : level === 3 ? 'friend' : 'again']).filter((l) => level || !isRegular(name) || !/met/.test(l))); me.menu = menu(); }
      f.met = true;
      f.since ??= nightOf(S);
      if (who.kind) Object.assign(f, { kind: who.kind, look: who.look });
      return talk;
    },
    /** Has there been any of it tonight, and is it over? */
    get begun() { return !!it(); },
    get over() { return !!it()?.over; },
    get line() { return shout(it()?.line ?? ''); },
    /** What you said last. */
    get you() { return it()?.you ?? null; },
    /** What it is about, to look at or listen to. */
    get prop() { return where()?.topic.prop ?? null; },
    /** What you can say, as { id, text, cap }. While they have more to say that is an answer, and otherwise something to bring up. */
    get choices() {
      const me = it(), spot = where(), d = dice(hash(`${key}/${me?.said.length}/order`));
      if (!me) return [];
      if (spot) { const list = spot.at.replies.map((r, i) => ({ id: `say-${i}`, text: r.text, cap: r.cap })); return spot.topic.game ? list : mixed(d, list); }
      const used = new Set(), more = () => { const line = mixed(d, P.MORE).find((l) => !used.has(l)); used.add(line); return line; };
      return (me.menu ?? []).map((id) => ({ id, text: topic(id)?.ask ?? more() }));
    },
    get goodbye() { return LEAVING[hash(`${key}/${it()?.said.length}`) % LEAVING.length]; },
    /** Say one of `choices`. Gives how it went down: 'good', 'bad' or null, whether it was `right` in a game, and what you `learnt` about them. */
    choose(id) {
      const me = it(), spot = where(), pickedText = talk.choices.find((c) => c.id === id)?.text;
      if (!me || !pickedText) return null;
      me.you = pickedText;
      if (!spot) { start(id); return { mood: null }; }
      const i = +id.slice(4), reply = spot.at.replies[i], f = folk(S, name), was = levelOf(S, name), knew = f.taste;
      me.now.path.push(i);
      me.line = reply.says;
      if (reply.fact) (S.told ??= {})[reply.fact.key] = { is: reply.fact.is, who: name };
      if (reply.word) S.chats.words.push(reply.word);
      const good = reply.right ?? mine.likes.includes(reply.tone), bad = reply.tone === mine.cool;
      f.like = min(CHAT.friend * 2, max(-3, f.like + (good ? 1 : bad ? -1 : 0)));
      if (reply.tone && (good || bad) && !f.taste.toLowerCase().includes(reply.tone)) f.taste += bad ? reply.tone.toUpperCase() : reply.tone;
      if (!reply.replies.length) rest();
      return { mood: good ? 'good' : bad ? 'bad' : null, right: reply.right, learnt: f.taste !== knew ? tastesOf(S, name).at(-1) : null, closer: levelOf(S, name) > was ? levelOf(S, name) : null };
    },
  };
  return talk;
}
