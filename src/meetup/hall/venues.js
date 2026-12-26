// Where the meetups are. A season starts somewhere small and ends at the convention, and
// goes to eight of these on the way. Each venue is a floor plan: hall-map.js works out where people can walk in it, and
// tools/hall.mjs models it. No DOM in here.
//
// x runs along the back wall, y runs back towards it, z is up, and [0, 0] is the middle
// of the floor. Units are roughly metres.

import { dice, hash } from '../../season/chance.js';

/** What a pour costs at the workshop, and how many times your switches count in the studio. */
export const RESIN = 30, LOUD = 5;

/**
 * call     how to say you are there, if "at" and its name won't do
 * hall     half its width, half its depth, and the height of its walls
 * round    how round its corners are, and cut the inner corner of an L-shaped one. outline() in hall-map.js has the details
 * door     where along the left wall you come in
 * tables   by what they are for. `raffle` is where the prizes are and the numbers are called. `long` ones have two keyboards on them and `solo` ones have one
 * props    everything else that stands about: [kind, x, y, options]. tools/hall.mjs has a model for each
 * chats    where people stop to talk, as the middle of each group. Three people if there is a third number
 * plays    where people stop to play with something, browse to look through it, and drinks to have something: [x, y, direction]
 * staff    who works there, besides whoever is behind a counter: [x, y, direction]
 * says     what people say about their keyboards here and nowhere else
 * laps     where people go round and round on skates: the middle, how far that is each way, and how many of them there are
 * lamps    more light, on top of what there is over every table
 * time     the time of day, as room-paint.js counts it
 * weeks    the first and last week that you can be there, for a place with a rule of its own. A season goes to one or two of those, and everybody hears a week ahead
 * where    that rule, to go after its name. soon: what the Market says of it the week before, and the same with less room
 * loud     how many times your switches count there, and `tables` has a `pour` where you can cast a cap
 * event    what else there is to do there and nowhere else: 'strays' (strays.js), 'post' (unclaimed.js) or 'fair' (fair.js). `tables` says where, by the names in EVENT
 * rare     it is not in every season
 */
export const VENUES = {
  coffee: {
    name: 'Hot Swap Coffee', kind: 'coffee shop', size: 1, at: 'at the coffee shop', guests: 7, time: 0.46, hall: [5.7, 2.95, 2.1], door: -1.55,
    about: 'Five keyboards and one good espresso machine.',
    says: ['Mind the espresso. That\'s how I lost the last one.', 'I come here every day. The barista thinks I\'m a typist.', 'The cat likes the space bar. The cat has good taste.',
      'I\'ve had four flat whites. Watch my hands.', 'They wrote Keith on my cup. I\'m not Keith.', 'The grinder drowns out clicky switches. I\'ve tested it.', 'That table by the window\'s mine. I\'ve got no claim to it.', 'They ran out of cake at seven. That was me.'],
    tables: { you: [0.75, -1.75], star: [4.45, 1.75], makers: [[1.6, 1.95]], raffle: [-1.5, -1.95], long: [[-2.75, 0]], solo: [[0.85, 0], [3.4, -0.3]] },
    props: [['counter', -2.75, 1.95, { w: 1.7, d: 0.3 }], ['cafe', -3.6, -1.95, { w: 0.34, d: 0.34 }], ['chair', -4.25, -1.95, { dir: 'E' }], ['chair', -2.95, -1.95, { dir: 'W' }], ['sofa', 4.25, -1.72, { dir: 'S', w: 0.7 }], ['low', 4.25, -2.5, { w: 0.45, d: 0.24 }], ['cat', 5.36, -0.9, { dir: 'S' }], ['plant', -5.35, 2.55], ['plant', 5.35, 2.55], ['plant', -5.35, -0.45], ['plant', 2.95, -2.6]],
    chats: [[-0.95, 0.85], [2.2, 0.85]], lamps: [[-4.8, -1.6], [-4.7, 1], [5.2, 0.2]],
  },
  store: {
    name: 'The Key Shop', kind: 'keyboard shop', size: 1, at: 'in the shop', guests: 8, time: 0.4, hall: [5.8, 3.05, 2.1], door: -1.6,
    about: 'They stayed open late. Everything on the shelves is tempting.',
    says: ['I came in for a cable. That was in March.', 'They know my name here. It\'s not a good sign.', 'Everything on my desk came off that shelf.',
      'I said I was just browsing. They laughed. All of them.', 'I\'ve got a loyalty card. I\'m on my fourth.', 'Don\'t look at the top shelf. That\'s how it starts.', 'The till\'s warm. That\'s my doing.', 'I asked for a job here. They said they\'d lose money.'],
    tables: { you: [-0.9, -1.8], star: [4.55, 1.85], makers: [[-3.4, 1.5]], switches: [1.75, 1.9], raffle: [1.75, -2.15], long: [[-2.9, -0.2], [0.75, -0.2]], solo: [] },
    props: [...[-4.75, -3.45, -2.15, -0.85].map((x, i) => ['shelf', x, 2.88, { w: 0.62, d: 0.15, tall: 1.5, holds: i % 2 ? 'boxes' : 'sets' }]), ['gondola', 4.1, -0.65, { w: 0.42, d: 0.85, tall: 0.95 }], ['parcels', 4.95, -2.5], ['plant', 3.2, 2.7], ['plant', -5.45, -0.35]],
    chats: [[-0.7, 1], [2.75, -1.6], [-4.4, -2.45]], lamps: [[-5, -1.6], [-5, 1], [4.1, -0.6], [4.6, -2.3]],
  },
  workshop: {
    name: 'The Pour House', kind: 'resin workshop', size: 1, at: 'at the workshop', guests: 7, time: 0.48, hall: [5.5, 3.15, 2.15], door: -1.55,
    weeks: [3, 3], rare: true, where: `you can cast a cap of your own for $${RESIN}`, soon: [`Keep $${RESIN} for next week, when you can cast a cap of your own.`, `Next week you can cast a cap for $${RESIN}.`],
    about: 'A maker\'s casting bench, open for the evening. Wear something you don\'t like.',
    says: ['That bubble is meant to be there. It\'s a feature.', 'I\'ve got resin in my hair. It\'s teal. It\'s staying.', 'I made this one here. Please say something nice.',
      'Don\'t lean on the bench. I\'ve got a sleeve that lives there.', 'That smell\'s normal. I\'ve stopped smelling it.', 'Everything I touch in here, I keep.', 'I\'ve ruined three shirts in this room. This one\'s next.', 'Mine came out upside down. I didn\'t know they could.'],
    tables: { you: [0.85, -1.95], star: [4.25, 1.95], makers: [[1.75, 2.2]], raffle: [-1.75, -2.25], pour: [-0.8, 1.55], long: [[-3.0, -0.55]], solo: [[1.0, -0.35], [3.05, -0.4]] },
    props: [['shelf', -4.35, 2.98, { w: 0.62, d: 0.15, tall: 1.5, holds: 'moulds' }], ['pressure', -3.25, 2.6], ['uvbox', -5.05, 0.75, { dir: 'E', w: 0.3, d: 0.5 }], ['buffer', 5.05, -0.35, { dir: 'W', w: 0.3, d: 0.42 }], ['drums', 4.7, -2.4], ['stool', 3.1, -2.5, { dir: 'W' }], ['plant', -5.15, 1.85]],
    plays: [[-4.4, 0.75, 'W'], [4.45, -0.35, 'E']], browse: [[-4.3, 2.35, 'N']],
    chats: [[-3.7, -1.9], [2.0, 0.95], [2.5, -1.5], [-0.75, -1.25]], lamps: [[-4.8, -1.5], [-4.6, 0.8], [-3.6, 2.3], [-1.3, 1.4], [-0.3, 1.4], [4.8, -0.4], [3.9, -2.3]],
  },
  library: {
    name: 'City Library', kind: 'library', size: 2, at: 'at the library', call: 'at the City Library', guests: 10, time: 0.56, hall: [6.9, 3.85, 2.3], door: -2.1,
    about: 'Bring your quietest switches. The librarian has a list.',
    says: ['I was asked to leave last time. New switches.', 'Forty decibels. I measured it at the door.', 'It\'s due back on the ninth. I\'m joking. It\'s mine.',
      'Whisper. Not you. The keyboard.', 'I\'ve got an overdue book about keyboards. It\'s quite a fine.', 'They\'ve put me under Hobbies. I\'d have said History.', 'She let me off with a look. I\'m still thinking about the look.', 'I brought felt. Felt for under it, felt for my shoes.'],
    tables: { you: [0.1, -1.35], star: [5.5, 2.65], makers: [[-4.35, 2.25]], switches: [2.75, 2.75], raffle: [-3.9, -3], long: [[-4.35, 0.55], [-0.55, 0.55], [3.25, 0.55], [-3.7, -1.45]], solo: [] },
    props: [...[-6.05, -4.75, -3.45, -2.15, -0.85, 0.45].map((x) => ['shelf', x, 3.68, { w: 0.62, d: 0.15, tall: 1.7, holds: 'books' }]), ['shelf', -0.85, 2.2, { w: 0.85, d: 0.2, tall: 1.05, holds: 'books' }],
      ['reading', 4.05, -1.75, { w: 1.2, d: 0.42 }], ['chair', 3.5, -1.1, { dir: 'S' }], ['chair', 4.6, -1.1, { dir: 'S' }], ['chair', 5.6, -1.75, { dir: 'W' }], ['globe', 6.35, 0.2], ['sofa', -1.2, -2.85, { dir: 'S', w: 0.7 }], ['cat', 1.35, -3.3, { dir: 'E' }], ['plant', 4, 3.45], ['plant', 6.5, 3.45], ['plant', -6.5, -0.7], ['plant', -6.45, -3.4]],
    chats: [[-5.4, -2.9], [1.9, -2.6, 3], [1.3, 1.65], [6, -3]], lamps: [[-6, -2.1], [-5.4, -3], [1.8, -2.8], [6.1, 0.4], [5.9, -3]],
  },
  arcade: {
    name: 'Insert Coin', kind: 'arcade', size: 2, at: 'at the arcade', guests: 11, time: 0.74, hall: [6.9, 3.85, 2.3], door: -2.1,
    about: 'Bright, loud, and nobody can hear your switches.',
    says: ['I can\'t hear it either. It\'s clicky, trust me.', 'High score on the third machine. That\'s my name.', 'It looks better under neon. So do I.',
      'I put a coin in it out of habit.', 'Two players? I\'ve only brought the one keyboard.', 'It\'s got more buttons than any machine in here.', 'I\'ve won enough tickets for a comb.', 'The change machine and I have an understanding.'],
    tables: { you: [-0.35, -1.45], star: [5.45, 2.65], makers: [[-0.4, 2.85], [2.45, 2.85]], switches: [-3.9, -1.55], raffle: [-5.2, -3], long: [[-3.45, 0.65], [0.35, 0.65], [4.15, 0.5]], solo: [] },
    props: [...[-5.6, -4.8, -4, -3.2, -2.4].map((x, i) => ['cabinet', x, 3.42, { w: 0.3, d: 0.34, dir: 'S', n: i }]), ...[2.6, 1.8, 1].map((y, i) => ['cabinet', -6.48, y, { w: 0.34, d: 0.3, dir: 'E', n: i + 5 }]), ['hockey', 4.15, -2.05, { w: 0.95, d: 0.5 }], ['parcels', 6.35, -3.3], ['plant', 1.05, 3.5], ['plant', 6.5, 3.45], ['plant', -6.5, -3.4], ['plant', 6.5, -0.4]],
    plays: [...[-4.8, -3.2].map((x) => [x, 2.72, 'N']), [-5.78, 1.8, 'W'], [2.9, -2.05, 'E'], [5.4, -2.05, 'W']],
    chats: [[-1.9, 1.85], [1.8, -2.9, 3], [-2.3, -2.9], [2.05, -0.6]], lamps: [[-6, -2.1], [4.15, -2], [-5, 2.4], [-3, 2.4], [-5.8, 1.6], [6.2, -3]],
  },
  campus: {
    name: 'Student Union Lawn', kind: 'college campus', size: 2, at: 'on campus', call: 'on the Student Union Lawn', guests: 14, time: 0.3, hall: [8, 4.65, 2.5], door: -1.1, outside: true,
    about: 'The keyboard club has the lawn until the sprinklers come on.',
    says: ['This is my student loan. All of it.', 'There\'s a bee on the Enter key. Leave it.', 'I wrote my thesis on this. It\'s about this.',
      'The sprinklers come on at nine. I\'ve got a bin bag ready.', 'I\'ve got an exam tomorrow. It\'s not about this.', 'A frisbee went over it. I aged ten years.', 'There\'s grass in the switches. It\'s quite quiet.', 'I told them it was coursework.'],
    tables: { you: [0.2, -1.6], star: [6.35, 3.1], makers: [[-5.75, 3.05], [-2.95, 3.05]], switches: [3.2, 3.05], raffle: [0.13, 3.35], long: [[-4.95, 0.75], [-1.15, 0.75], [2.65, 0.75], [-3.75, -1.75]], solo: [] },
    props: [['tree', -7.35, 3.75, { tall: 1.9 }], ['tree', -7.2, -3.75, { tall: 1.5 }], ['tree', 7.25, -3.85, { tall: 1.5 }], ['bench', 4.55, -1.45, { dir: 'S', w: 0.7, d: 0.24 }], ['bench', -5.2, -3.45, { dir: 'S', w: 0.7, d: 0.24 }], ['streetlamp', -7.35, 0.3], ['streetlamp', 3.35, -3.95], ['streetlamp', 7.4, 1.3], ['bikes', 7.1, -1.75, { w: 0.4, d: 0.6 }]],
    chats: [[-1, -3.4, 3], [6, 1.35], [0.2, 2.1, 3], [-6.3, -0.75], [2.3, -3.1], [5.6, -3.4]], lamps: [[-7.1, 0.3], [3.35, -3.8], [7.2, 1.3], [0, 3.4], [6.4, -2.4]],
  },
  catcafe: {
    name: 'Nine Lives', kind: 'cat café', size: 1, at: 'at the cat café', guests: 7, time: 0.44, hall: [5.75, 3.15, 2.15], door: -1.6,
    weeks: [2, 2], event: 'strays', where: 'the cats have had a few caps off people\'s keyboards', soon: ['Next week it\'s the cat café, and a few lost caps need their owners back.', 'Next week you help some caps get home.'],
    about: 'Eleven cats, six keyboards and one rule, which is that the cats don\'t have any.',
    says: ['There\'s fur in my switches. I\'m calling it an upgrade.', 'He sat on my Enter key. I\'ve sent eleven emails.', 'I can\'t get up. I\'ve had a cat on me since six.',
      'That one only likes tactiles. I respect it.', 'She knocks things off on purpose. She looks at you first.', 'I was told not to feed them. I think a cat told me.', 'One of them\'s asleep in my bag. I live here now.', 'They purr at about sixty. It\'s a lovely sound. I\'ve recorded it.'],
    tables: { you: [0.95, -1.95], star: [4.4, 2.0], makers: [[1.9, 2.25]], raffle: [-1.65, -2.35], strays: [-0.75, 2.1], long: [[-3.05, 0.1], [0.75, 0.05]], solo: [[3.55, -0.35]] },
    props: [['cattree', -4.85, 2.35], ['cafe', -3.75, -2.25, { w: 0.34, d: 0.34 }], ['chair', -4.4, -2.25, { dir: 'E' }], ['chair', -3.1, -2.25, { dir: 'W' }], ['sofa', 4.45, -1.9, { dir: 'S', w: 0.7 }], ['low', 4.45, -2.7, { w: 0.45, d: 0.24 }], ['cat', 5.35, 0.65, { dir: 'W' }], ['cat', -5.3, -0.35, { dir: 'E' }], ['cat', 2.75, -2.75, { dir: 'S' }], ['plant', 5.4, 2.75], ['plant', -3.7, 2.8]],
    plays: [[-4.2, 1.9, 'W'], [4.85, 0.65, 'E'], [2.75, -2.2, 'S']],
    chats: [[-1.05, -1.15], [2.35, 1.1], [-4.6, -1.15], [2.3, -1.2], [-2.6, 1.35]], lamps: [[-4.9, -1.6], [-4.6, 1.7], [-0.75, 2.0], [5.0, -1.6], [2.6, -2.5]],
  },
  sorting: {
    name: 'The Sorting Office', kind: 'sorting office', size: 2, at: 'at the sorting office', guests: 11, time: 0.62, hall: [7.25, 4.05, 2.45], door: -2.2,
    weeks: [3, 5], event: 'post', where: 'you can pick up your post early', soon: ['Next week you can pick up your post at the meetup, and use it that night.', 'Next week you can fetch your post early.'],
    about: 'Everything you\'ve ever bought has been through this room. It\'s nice to finally meet it.',
    says: ['I\'ve paid so much postage that I feel like a shareholder.', 'It says "fragile" on my jacket. I put it there.', 'The machine can\'t read my handwriting. It sighed.',
      'I\'ve been missing a parcel since 2019. I\'m having a look round.', 'Everything I own came through here. I came to say thanks.', 'Mind the belt. Somebody\'s sandwich went to Norway.', 'I stood still for too long. There\'s a stamp on my back.', 'They know my address by heart. We\'ve never met.'],
    tables: { you: [0.35, -1.75], star: [5.65, 2.85], makers: [[2.85, 3.05]], switches: [3.95, -2.15], raffle: [-3.95, -3.25], counter: [-0.35, 3.0], parcels: [-3.45, 3.0], long: [[-4.4, 0.55], [-0.55, 0.55], [3.3, 0.55], [-3.7, -1.5]], solo: [] },
    props: [['belt', 6.45, -0.75, { w: 0.42, d: 1.3 }], ['cage', -6.3, 2.95], ['cage', 5.75, -3.7, { n: 1 }], ['pillarbox', 1.3, 3.7], ['parcels', -6.6, -0.65], ['parcels', 1.9, -3.5], ['sacks', -1.95, -3.6], ['plant', -6.65, 1.3]],
    plays: [[5.7, -0.4, 'E'], [5.7, -1.2, 'E']], browse: [[-5.5, 2.7, 'N'], [1.3, 3.15, 'N']],
    chats: [[-5.9, -3.3], [-1.6, -2.9, 3], [-2.45, 1.75], [2.5, -3.35], [5.35, 1.4], [1.45, 1.8]], lamps: [[-6.3, -2.2], [-6.2, 2.4], [-3.4, 2.9], [-0.4, 2.9], [6.3, -0.6], [5.7, -3], [-1.6, -3.1], [2.4, -3.1]],
  },
  studio: {
    name: 'Studio B', kind: 'recording studio', size: 2, at: 'in the studio', call: 'in Studio B', guests: 11, time: 0.66, hall: [7.1, 3.95, 2.4], door: -2.15,
    weeks: [3, 5], rare: true, where: 'your switches count five times', soon: ['Switches from here come in time for Studio B, where they count five times.', 'Next week your switches count five times.'], loud: LOUD,
    about: 'There\'s a microphone over every keyboard, and everybody has gone quiet.',
    says: ['Shh. They\'re recording my left Shift.', 'I lubed it for a week. Close your eyes and listen.', 'The drummer says mine\'s louder. I\'ve never been so proud.',
      'I\'ve been asked to breathe through my nose.', 'The red light\'s on. I\'ve never been so quiet.', 'They put a microphone on it. It went shy.', 'They want one more take of the space bar.', 'I oiled my chair for this.'],
    tables: { you: [0.35, -1.6], star: [5.55, 2.75], makers: [[2.75, 2.9]], switches: [3.75, -1.85], raffle: [-3.85, -3.15], long: [[-4.35, 0.45], [-0.5, 0.45], [3.35, 0.45], [-3.65, -1.5]], solo: [] },
    props: [['drumkit', -5.55, 2.75, { w: 0.78, d: 0.55 }], ['piano', -0.35, 3.15, { w: 0.85, d: 0.62 }], ['mic', -3.3, 2.75], ['amps', 6.5, -0.45, { w: 0.42, d: 0.27 }], ['guitar', 5.7, -0.5], ['sofa', 5.9, -3.3, { dir: 'S', w: 0.7 }], ['speaker', -6.65, 1.2],
      ...[[-4.35, 0.45], [-0.5, 0.45], [3.35, 0.45], [-3.65, -1.5]].map(([x, y]) => ['hangmic', x, y]), ['plant', 1.2, 3.55], ['plant', -6.6, -0.75]],
    plays: [[-5.55, 1.95, 'N'], [-2.8, 2.4, 'W'], [6.4, -1.1, 'N']], browse: [[-2.1, 3.3, 'N'], [-4.2, 3.4, 'N']],
    chats: [[-5.9, -3.2], [-1.6, -3.05, 3], [-2.4, 1.75], [2.4, -3.3], [5.3, 1.35], [1.45, 1.75]], lamps: [[-6.2, -2.15], [-5.5, 2.4], [-3.2, 2.5], [-0.8, 2.6], [6.3, -0.4], [5.6, -2.9], [-1.6, -3], [2.4, -3]],
  },
  hall: {
    name: 'Community Hall', kind: 'community hall', size: 3, at: 'at the community hall', call: 'at the Community Hall', guests: 15, time: 0.52, hall: [8.4, 4.55, 2.1], door: -1.75,
    about: 'Folding tables, fairy lights and a tea urn older than you.',
    says: ['My nan runs the tea urn. She says hello.', 'There\'s bingo in here at nine, so talk fast.', 'I\'ve never had a whole table to myself before.',
      'The chairs are from my old school. One\'s got my name on it.', 'I put out forty chairs. I\'d like that mentioned.', 'The fairy lights are mine. The keyboard\'s also mine.', 'There\'s squash, if you like squash.', 'The heating\'s on a meter. Has anybody got a coin?'],
    tables: { you: [1.1, -2.55], star: [6.4, 3.4], second: [4.75, 3.35], makers: [[-5.6, 3.6], [-2.7, 3.6]], switches: [0.2, 3.6], raffle: [-4.8, -3.5], long: [[-5.1, 1.15], [-1.2, 1.15], [2.7, 1.15], [-3.5, -1.15], [0.4, -0.7]], solo: [] },
    props: [['urn', -8.05, 1.35, { w: 0.24, d: 0.9 }], ['sofa', 5.35, -1.35, { dir: 'S', w: 0.98 }], ['sofa', 3.55, -2.75, { dir: 'E', w: 0.7 }], ['low', 5.35, -2.6, { w: 0.62, d: 0.34 }], ['parcels', 7.75, -3.9], ['chairs', -7.85, -3.85], ['plant', -8, 4.15], ['plant', -4.15, 4.25], ['plant', -1.25, 4.25], ['plant', 1.75, 4.25], ['plant', 8, 4.15], ['plant', 8, 0.7], ['plant', -8.05, -0.2]],
    chats: [[-7, -2.9], [-3.1, -3.3, 3], [-7.1, 2.8], [4.6, 2.05], [6.9, 0.2, 3], [6.5, -3.4], [-0.9, -2.9]], lamps: [[-7.6, 1], [-7.5, -1.7], [-7, -3.4], [5.3, -2.4], [7.2, 0], [7.4, -3.6], [-3, -3.4]],
  },
  ballroom: {
    name: 'The Grand Hotel', kind: 'hotel ballroom', size: 3, at: 'at the hotel', guests: 18, time: 0.62, hall: [9.1, 5.05, 2.5], door: -1.9,
    about: 'There is a pianist, a carpet and a waiting list.',
    says: ['I wore a tie for this. The keyboard has one too.', 'The pianist asked to try it. She\'s fast.', 'The minibar cost more than the switches.',
      'The carpet\'s so thick that I lost a cap in it.', 'A waiter asked if he could take that away. He meant the keyboard.', 'I\'m in room nine. The keyboard\'s in room ten.', 'They\'ve put a doily under it. I\'ve left the doily.', 'There are three forks. I only brought one keyboard.'],
    tables: { you: [-2.35, -2.95], star: [6, 3.95], second: [4.35, 3.9], third: [7.65, 3.9], makers: [[-6.3, 4.05], [-3.2, 4.05]], switches: [-0.1, 4.05], raffle: [-5.7, -3.95], long: [[-6.1, 1.45], [-2.1, 1.45], [1.9, 1.45], [5.9, 1.2], [-4.2, -0.95], [-0.2, -0.95]], solo: [] },
    props: [['piano', 6.15, -2.35, { w: 0.85, d: 0.62 }], ['chair', 4.95, -2.35, { dir: 'E', plays: true }], ['column', -8.55, 4.5], ['column', -4.75, 4.6], ['column', -1.65, 4.6], ['column', 2.4, 4.6], ['urn', -8.75, 1.2, { w: 0.24, d: 0.9 }], ['sofa', 1.95, -3.3, { dir: 'S', w: 0.98 }], ['plant', 8.7, 4.6], ['plant', 8.7, -0.9], ['plant', -8.7, -3], ['plant', 4.1, -4.55]],
    chats: [[-7.4, -3.3, 3], [-7.6, -0.4], [3.55, -0.9, 3], [-5.1, -3.1], [7.9, -0.3], [8, -3.9], [-0.1, -4.2], [3.9, 2.55], [-7.8, 2.9]], lamps: [[-8.3, 1], [-8.2, -1.9], [-7.4, -3.4], [6, -2.4], [7.9, -4], [2, -3.6], [3.6, -0.9], [8, 0.2]],
  },
  convention: {
    name: 'Keycap Con', kind: 'convention centre', size: 4, at: 'at the convention', guests: 24, time: 0.44, hall: [10.5, 5.6, 2.3], door: -2.1,
    about: 'Everybody is here. Everybody.',
    says: ['I\'ve been planning this table since last year.', 'Four hundred people have touched this. I counted.', 'My voice is gone. It\'s seventy grams.',
      'I\'ve got a wristband, a lanyard and a blister.', 'Mine\'s the table by the pillar. There are thirty pillars.', 'I came for Saturday. What day is it?', 'I\'ve shaken so many hands that I can\'t feel Shift.', 'They\'ve run out of lanyards. I\'ve been offered forty for mine.'],
    tables: { you: [-2.6, -3.6], star: [6.75, 4.5], second: [5.1, 4.45], third: [8.4, 4.45], makers: [[-7.6, 4.6], [-4.7, 4.6], [-1.8, 4.6]], switches: [1.1, 4.6], raffle: [3.25, 4.62], long: [[-7.1, 1.9], [-2.9, 1.9], [1.3, 1.9], [6.9, 1], [-5, -0.75], [-0.8, -0.75], [3.4, -0.75], [-6.9, -3.6], [1.5, -3.6]], solo: [] },
    props: [['urn', -10.14, 1.5, { w: 0.24, d: 0.9 }], ['sofa', 7.3, -1.95, { dir: 'S', w: 0.98 }], ['sofa', 5.45, -3.35, { dir: 'E', w: 0.7 }], ['low', 7.3, -3.2, { w: 0.62, d: 0.34 }], ['parcels', 9.85, -4.95], ['totem', -8.95, -0.55, { w: 0.3, d: 0.2 }], ...[[10.12, 5.2], [10.14, 1.9], [10.14, -1.1], [-10.14, -0.4], [-10.12, -4.9], [5.3, -2]].map(([x, y]) => ['plant', x, y])],
    chats: [[-9.1, -3.9], [-4.4, -4.4, 3], [-9, 3.4], [-0.1, 3.2, 3], [3.7, 3.3], [-2.7, -2.05], [1.2, -2.15], [4.3, -4.75], [9.4, -0.4], [-7.1, 0.35], [9.2, -3.9, 3], [4.6, 0.75]], lamps: [[-9.7, 1], [-9.7, 2], [7.3, -3], [-9, -2], [-9.2, -4.2], [9.4, -4.2], [4.3, -4.7], [9.4, 0.4], [3.8, 2.9], [-9, 4]],
  },
  laundromat: {
    name: 'Spin Cycle', kind: 'laundromat', size: 1, at: 'at the laundromat', guests: 7, time: 0.6, hall: [5.7, 3, 2.25], door: -1.6,
    about: 'Six machines are running. They are all louder than your switches.',
    says: ['I\'m only here because my jeans are.', 'Don\'t put a keyset in on a hot wash. Ask me how I know.', 'It\'s got nine minutes left. So have I.',
      'My lucky shirt\'s in number four. Don\'t open number four.', 'The dryer\'s the same pitch as my space bar.', 'I found a switch in my sock. Or the other way round.', 'I came in with whites. I\'ve got pinks now.', 'The soap\'s a dollar. Everything on this table\'s a bit more.'],
    tables: { you: [0.85, -1.85], star: [4.4, 1.8], makers: [[1.35, 1.95]], raffle: [-1.75, -2.1], long: [[-2.7, 0.1]], solo: [[0.8, -0.1], [3.2, -0.4]] },
    props: [...[-4.95, -4.15, -3.35, -2.55, -1.75, -0.95].map((x, i) => ['washer', x, 2.6, { n: i }]), ['vender', -5.3, 1.35, { dir: 'E', w: 0.26, d: 0.36 }], ['folding', 4.35, -2.3, { w: 0.85, d: 0.3 }], ['hamper', 5.2, -1.35], ['hamper', -4.7, 0.75], ['chair', -5.3, -0.2, { dir: 'E', cloth: true }], ['chair', -5.3, 0.4, { dir: 'E', cloth: true }], ['plant', 2.75, 2.65]],
    plays: [[-4.15, 1.95, 'N'], [-1.75, 1.95, 'N']], browse: [[-2.95, 1.95, 'N'], [4.35, -1.7, 'S']],
    chats: [[-0.4, 0.95], [2.55, -1.75]], lamps: [[-4.8, -1.6], [-4.6, 1.5], [-2.2, 1.6], [5, 0.2], [4.4, -2.2]],
  },
  records: {
    name: 'B-Side Records', kind: 'record shop', size: 1, at: 'at the record shop', guests: 8, time: 0.52, hall: [5.9, 3, 2.15], door: -1.7,
    about: 'Second-hand records, first-hand opinions.',
    says: ['The space bar is tuned to B flat. By accident.', 'It sounds warmer on a wooden desk. Fight me.', 'I sold the first pressing to buy the first run.',
      'I came for one record. I\'ve got a bag. It\'s not records.', 'There\'s a crackle on it. I\'ve left the crackle in.', 'They let me choose the music. They\'ve asked for it back.', 'I file my caps by artist, too.', 'You can hear the room in it. That\'s what the man said.'],
    tables: { you: [0.7, -1.9], star: [-4.4, 1.85], makers: [[0.95, 1.95]], raffle: [-2.1, -2.2], long: [[-2.35, -0.05]], solo: [[0.95, -0.15], [3.05, -0.35]] },
    props: [['bins', -1.95, 2.25, { w: 0.85, d: 0.36 }], ['deck', 4.05, 1.85, { w: 1.2, d: 0.3 }], ['speaker', 2.5, 2.6], ['speaker', 5.55, 2.6], ['bins', 4.9, -0.75, { w: 0.6, d: 0.42 }], ['bins', 4.25, -2.35, { w: 0.85, d: 0.36 }], ['plant', -5.5, -0.4], ['plant', -3.2, 2.62]],
    browse: [[-2.3, 1.55, 'N'], [-1.6, 1.55, 'N'], [4, -0.7, 'E'], [3.9, -1.6, 'S'], [4.6, -1.6, 'S']], plays: [[3.55, 1.2, 'N'], [4.5, 1.2, 'N']],
    chats: [[-0.4, 0.85], [2.6, -1.9]], lamps: [[-5, -1.7], [-2, 1.6], [4.1, 1.5], [5, -0.7], [4.2, -2.2]],
  },
  noodles: {
    name: 'Midnight Noodles', kind: 'noodle bar', size: 1, at: 'at the noodle bar', guests: 6, time: 0.92, hall: [5.7, 3.1, 2.15], door: -1.75,
    about: 'Open until the broth runs out. Keep your caps away from it.',
    says: ['There\'s chilli oil in the stabilisers. It\'s an improvement.', 'I ordered at eight. Typed the complaint on this.', 'That cap isn\'t food. The last guy checked.',
      'My glasses have steamed up. Is it still there?', 'I\'ve splashed it twice. I\'m calling it patina.', 'Extra broth, hold the keyboard. No, I mean hold it.', 'The chef asked what switches. We talked for an hour.', 'Chopsticks work for pulling keycaps. I\'m not proud.'],
    tables: { you: [0.95, -2.05], star: [4.35, 1.9], makers: [[1.2, 2.05]], raffle: [-1.7, -2.3], long: [[-2.75, -0.55]], solo: [[0.7, -0.1], [3, -0.35]] },
    props: [['bar', -3.05, 1.55, { w: 1.95, d: 0.28 }], ['range', -3.05, 2.86, { w: 1.7, d: 0.2 }], ...[-4.45, -3.5, -2.55, -1.6].map((x) => ['stool', x, 0.95, { dir: 'N' }]), ['diner', 4.3, -2.2, { w: 0.42, d: 0.32 }], ['chair', 3.55, -2.2, { dir: 'E' }], ['chair', 5.05, -2.2, { dir: 'W' }], ['crates', 5.3, -0.9], ['crates', -5.35, -0.55], ['plant', 2.65, 2.7]],
    staff: [[-3.75, 2.15, 'S'], [-2.1, 2.15, 'S']], drinks: [[-0.75, 1.3, 'W']],
    chats: [[-4.75, 0.1], [2.4, -1.75]], lamps: [[-4.8, -1.7], [-4.2, 1.7], [-3, 1.7], [-1.8, 1.7], [4.3, -2.1], [5.2, 0.2]],
  },
  makerspace: {
    name: 'Solder Point', kind: 'makerspace', size: 2, at: 'at the makerspace', guests: 11, time: 0.42, hall: [7, 3.9, 2.35], door: -2.1,
    about: 'Everybody here can fix your keyboard. Two of them already want to.',
    says: ['I printed the case. And the feet. And the box.', 'It\'s hand-wired. Please don\'t look at the wires.', 'The laser cutter and I are not on speaking terms.',
      'The printer\'s been going since Tuesday. It\'s nearly a foot.', 'I borrowed a clamp. I\'ve borrowed nine clamps.', 'I\'ve burnt my finger on the same iron three times.', 'Somebody\'s labelled everything. Somebody\'s labelled me.', 'The first-aid box is by the door. I\'ve been shown it twice.'],
    tables: { you: [0.35, -1.55], star: [5.5, 2.7], makers: [[2.75, 2.8]], switches: [3.75, -1.75], raffle: [-3.8, -3.1], long: [[-4.35, 0.6], [-0.45, 0.6], [3.4, 0.6], [-3.75, -1.4]], solo: [] },
    props: [['workbench', -4.55, 3.45, { w: 1.9, d: 0.3 }], ['printers', -0.95, 3.45, { w: 1.2, d: 0.3 }], ['shelf', 1.15, 3.72, { w: 0.62, d: 0.15, tall: 1.5, holds: 'spools' }], ['laser', 6.25, -2.1, { dir: 'W', w: 0.42, d: 0.7 }], ['drill', -6.5, 1.55], ['arm', 1.5, -3.05], ['crates', -6.55, -0.6], ['crates', 6.5, 0.85], ['stool', -0.45, 2.55, { dir: 'N' }], ['stool', -4.2, 2.55, { dir: 'N' }], ['plant', -6.55, -3.45]],
    plays: [[-5.55, 2.8, 'N'], [-1.6, 2.8, 'N'], [5.5, -2.1, 'E'], [0.85, -3.05, 'E']], browse: [[0.4, 2.8, 'N'], [-3.2, 2.8, 'N']],
    chats: [[-5.4, -3.1], [-1.2, -3.1, 3], [-2.4, 1.95], [4.5, -3.2], [5.6, 1.4]], lamps: [[-6.1, -2.1], [-5.4, 2.8], [-3.6, 2.8], [-0.9, 2.8], [1.2, 2.8], [6, -2], [1.4, -2.9], [-6.2, 1]],
  },
  bowling: {
    name: 'Strike Twelve', kind: 'bowling alley', size: 2, at: 'at the bowling alley', guests: 11, time: 0.7, hall: [7.2, 3.95, 2.4], door: -2.25,
    about: 'Somebody gets a strike every time you try to finish a sentence.',
    says: ['The case weighs as much as my ball. I checked.', 'They let me keep the shoes on. They match the mods.', 'I lined these up better than I ever line up a throw.',
      'I asked for the bumpers up. For the keyboard.', 'They gave me size nines and a lane. I only wanted a table.', 'I got a split tonight. I\'ve got one at home as well.', 'The pins are louder than my switches. I\'ve made a note.', 'I bowled a sixty-five. That\'s my favourite size, too.'],
    tables: { you: [0.4, -1.65], star: [5.65, 2.75], makers: [[-0.55, 2.95], [2.45, 2.95]], switches: [3.9, -1.75], raffle: [-4.7, -3.15], long: [[0.3, 0.65], [4.2, 0.6], [-4.1, -1.55]], solo: [] },
    props: [['lanes', -4.3, 2.08, { w: 2.05, d: 1.86 }], ['balls', -6.85, -0.75, { w: 0.2, d: 0.55 }], ['jukebox', 4.05, 3.65], ['shelf', 0.95, 3.76, { w: 0.62, d: 0.15, tall: 1.3, holds: 'shoes' }], ['sofa', 1.05, -3.2, { dir: 'S', w: 0.98 }], ['sofa', 6.6, -1.6, { dir: 'W', w: 0.7 }], ['low', 5.65, -3.1, { w: 0.55, d: 0.3 }], ['plant', 6.8, 3.55], ['plant', -6.8, -3.5]],
    plays: [[-5.7, -0.02, 'N'], [-2.9, -0.02, 'N'], [4.05, 3.02, 'N'], [-6.3, -0.75, 'W']],
    chats: [[-1.35, -3.05, 3], [-1.6, 0.35], [2.35, 1.85], [3.6, -3.3], [6.2, 1.35]], lamps: [[-6.2, -2.2], [-6, 0.6], [-4.3, 0.6], [-2.8, 0.6], [-4.3, 2.4], [6.3, -2.6], [1, -3], [-1.5, -2.8]],
  },
  rooftop: {
    name: 'Up on Nine', kind: 'rooftop', size: 2, at: 'on the roof', guests: 12, time: 0.9, hall: [7.4, 4.1, 2.45], door: -2.3, outside: true,
    about: 'Nine floors up. If a cap rolls off the table, it is gone.',
    says: ['The lift is out. I carried this up nine floors.', 'You can see my flat from here. I left the RGB on.', 'I taped the caps down. It\'s windy, and I\'m not stupid.',
      'Hold on to your ticket up here. Hold on to everything.', 'My hat\'s on the building next door.', 'It\'s got the best view of any desk I\'ve had.', 'I can see the post office from here. My parcel\'s in there.', 'The wind presses the keys. It can\'t spell.'],
    tables: { you: [0.1, -1.7], star: [5.7, 2.85], makers: [[-3.5, 3], [-0.6, 3]], switches: [2.3, 3], raffle: [-4.7, -3.3], long: [[-4.35, 0.7], [-0.4, 0.7], [3.5, 0.6], [-3.85, -1.65]], solo: [] },
    props: [['tower', -6.25, 3.05], ['aircon', 6.6, 0.95, { w: 0.42, d: 0.5 }], ['firepit', 4.45, -2.35], ['chair', 3.55, -2.35, { dir: 'E', cloth: true }], ['chair', 5.35, -2.35, { dir: 'W', cloth: true }], ['chair', 4.45, -1.4, { dir: 'S', cloth: true }], ['planter', 0.75, -3.75, { w: 0.95, d: 0.18 }], ['planter', -2.1, -3.75, { w: 0.95, d: 0.18 }], ['scope', 6.85, -0.75], ['mast', -7, -0.55], ['mast', 6.95, -3.7], ['mast', 6.95, 2.05], ['mast', -7, -3.75],
      ['strings', -7, -0.55, { to: [6.95, 2.05] }], ['strings', -7, -3.75, { to: [6.95, -3.7], sag: 0.45 }]],
    plays: [[6.3, -0.75, 'E']],
    chats: [[-6.2, -0.9], [-1.35, -2.95, 3], [1.7, -2.95], [-2.1, 1.95], [1.4, 1.95], [6.2, -1.7]], lamps: [[-6.4, -2.3], [-5.2, 1.5], [-5, -2.8], [-1.5, -2.8], [1.8, -2.8], [4.4, -2.3], [6.4, 0.2], [1.6, -0.6]],
  },
  glasshouse: {
    name: 'The Glasshouse', kind: 'botanical garden', size: 2, at: 'in the glasshouse', guests: 11, time: 0.24, hall: [7.2, 4, 2.55], door: -2.2,
    about: 'Warm, damp and full of palms. Keep your circuit board off the lily pads.',
    says: ['The plastic\'s sweating. So am I.', 'A butterfly sat on the Esc. I\'ve got forty photos.', 'I matched the greens to that fern. That one, there.',
      'There\'s moss on my Shift. We\'ve only been here an hour.', 'The sign says don\'t touch. I think it means the cactus.', 'My glasses fogged up. I\'m judging by sound.', 'Something\'s flowering behind you. Don\'t move.', 'There\'s a lizard. I\'ve named it after my keyset.'],
    tables: { you: [-0.15, -1.6], star: [-5.05, 2.75], makers: [[-1.5, 2.95], [1.45, 2.95]], switches: [4.35, 2.95], raffle: [-4.3, -3.2], long: [[-4.15, 0.45], [-0.2, 0.65], [3.75, 0.65], [-4, -1.5]], solo: [] },
    props: [['pond', 4.35, -2.35, { w: 1.35, d: 0.72, holds: 'lilies' }], ['palm', 6.6, 3.35, { tall: 1.9 }], ['palm', -6.65, 0.6, { tall: 1.75 }], ['palm', 6.65, -0.6, { tall: 1.35 }], ['bed', -0.02, 3.72, { w: 0.42, d: 0.2 }], ['bed', 2.92, 3.72, { w: 0.42, d: 0.2 }], ['bed', -3.15, 3.72, { w: 0.42, d: 0.2 }], ['bed', 0.35, -3.6, { w: 1.1, d: 0.26 }], ['bench', 2.05, -2.55, { dir: 'E', w: 0.24, d: 0.7 }], ['plant', -6.75, -3.5], ['plant', 5.75, 3.6], ['plant', -6.75, -0.85]],
    browse: [[5.75, -1.3, 'S'], [4, -1.25, 'S'], [4.9, -1.25, 'S'], [2.2, -3.45, 'E']],
    chats: [[-5.8, -3.25], [-1.9, -3, 3], [-2.2, 1.75], [2.15, 1.85], [5.85, 1.75], [1.4, -0.75]], lamps: [[-6, 2], [6, 2], [4.4, -2.2], [0, -3.3]],
  },
  pier: {
    name: 'South Pier', kind: 'seaside pier', size: 2, at: 'on the pier', call: 'on South Pier', guests: 13, time: 0.44, hall: [8.2, 4.1, 2.4], door: -2.3, outside: true,
    about: 'Sea air is bad for metal cases. Everybody has brought one anyway.',
    says: ['A gull took my Tab key. I\'m not joking.', 'There\'s sand in it. There\'s sand in everything.', 'It matched the sunset for about four minutes. Worth it.',
      'Don\'t mind the keys. I had chips.', 'The wind\'s got into the stabilisers. It sounds like a ghost.', 'I won a goldfish. I\'m calling it Tab.', 'The tide\'s coming in. That\'s not a hurry. It\'s a fact.', 'Salt. That\'s what I\'ll be cleaning off until spring.'],
    tables: { you: [0.25, -1.75], star: [6.25, 2.85], makers: [[-3.05, 3], [-0.15, 3]], switches: [2.75, 3], raffle: [-5.3, -3.3], long: [[-4.7, 0.65], [-0.8, 0.7], [3.1, 0.7], [-3.95, -1.6]], solo: [] },
    props: [...[-7.45, -6.3, -5.15].map((x, i) => ['hut', x, 3.45, { n: i }]), ['icecart', 4.35, -1.75, { w: 0.55, d: 0.32 }], ['bench', 1.25, -3.6, { dir: 'S', w: 0.7, d: 0.24 }], ['bench', -2.2, -3.6, { dir: 'S', w: 0.7, d: 0.24 }], ['streetlamp', -7.8, 0.4], ['streetlamp', -0.45, -3.75], ['streetlamp', 7.75, -3.7], ['scope', 7.7, 0.4], ['scope', 7.7, -1.1], ['crates', 6.3, -3.6], ['mast', 7.8, 2.2], ['strings', -7.8, 0.4, { to: [7.8, 2.2], holds: 'flags' }]],
    staff: [[4.35, -1.2, 'S']], drinks: [[4, -2.45, 'N'], [4.7, -2.45, 'N']], plays: [[7.15, 0.4, 'E'], [7.15, -1.1, 'E']],
    chats: [[-6.75, -1.1], [-6.7, 1.7, 3], [2.9, -3.2, 3], [-2.7, 1.95], [1.3, 1.95], [5.9, -0.6], [-3.6, -3.45]], lamps: [[-7.6, 0.4], [-0.45, -3.6], [7.6, -3.5], [4.35, -2], [-6.3, 2.6], [6.4, -0.6]],
  },
  aquarium: {
    name: 'The Deep End', kind: 'aquarium', size: 3, at: 'at the aquarium', guests: 15, time: 0.94, hall: [8.7, 4.7, 2.55], door: -2.3,
    about: 'Low light, slow fish and the calmest crowd of the season.',
    says: ['The octopus has been watching my Esc all evening.', 'It glows in here. It doesn\'t glow at home. I\'m moving in.', 'I tuned it to sound like rain. The rays seem to like it.',
      'A turtle\'s been past four times. I think it\'s the deskmat.', 'The jellyfish have better RGB than I do.', 'I can\'t read my own legends in here. It\'s lovely.', 'A small child told me it was a fish. I\'m fine with that.', 'The shark\'s asleep. Type softly.'],
    tables: { you: [0.55, -2.75], star: [6.55, 3.45], second: [4.9, 3.4], makers: [[-5.35, 3.6], [-1.75, 3.6]], switches: [1.75, 3.6], raffle: [-5.1, -3.8], long: [[-5.1, 1.15], [-1.2, 1.45], [4.1, 1.2], [-4.6, -1.3], [4.7, -1.2]], solo: [] },
    props: [['pond', 0.15, -0.55, { w: 1.6, d: 0.72, holds: 'rays' }], ['jelly', -8.05, 3.95], ['jelly', -3.55, 4.15], ['jelly', 0, 4.15], ['jelly', 8.1, 0.9], ['bench', -2.35, -3.75, { dir: 'S', w: 0.7, d: 0.24 }], ['bench', 3.3, -3.75, { dir: 'S', w: 0.7, d: 0.24 }], ['urn', -8.35, 0.8, { w: 0.24, d: 0.9 }], ['plant', 8.3, -4.2], ['plant', -8.3, -0.75]],
    browse: [[-3.55, 3.4, 'N'], [0, 3.4, 'N'], [-0.6, 0.55, 'S'], [0.9, 0.55, 'S'], [2.15, -0.55, 'W'], [-1.85, -0.55, 'E'], [-0.7, -1.65, 'N']],
    chats: [[-7.3, -3.4, 3], [-7.4, 2.7], [1.7, 2.45], [-3.2, 2.45], [6.8, 0.1, 3], [5.6, -3.2], [7.4, -2.4], [-2.6, -2.7]], lamps: [[-7.9, 0.8], [-7.8, -2.3], [0.1, -0.5], [1, -0.4], [6.9, 0.4], [6, -3.2], [-2.5, -3.2], [3.3, -3.3], [7.6, -2.6]],
  },
  museum: {
    name: 'Natural History Museum', kind: 'museum', size: 3, at: 'at the museum', call: 'at the Natural History Museum', guests: 16, time: 0.5, hall: [9, 4.85, 2.7], door: -2.3,
    about: 'The T. rex is on show all evening. It has never typed a word.',
    says: ['His arms are too short for a tenkeyless. Look at him.', 'Mine\'s a fossil too. It has a PS/2 plug.', 'The guard asked if it was an exhibit. I said yes.',
      'I asked where the old keyboards were. They pointed at mine.', 'Sixty-six million years, and nobody\'s dusted him.', 'There\'s a rope round my table. I put it there.', 'Do not touch. It\'s not a museum sign. I brought it from home.', 'The guard\'s been past six times. I think he wants one.'],
    tables: { you: [1.35, -3], star: [6.85, 3.6], second: [5.2, 3.55], makers: [[-1.4, 3.8], [1.6, 3.8]], switches: [4.9, -2.55], raffle: [-5.7, -3.9], long: [[-5.1, 0.35], [-1.15, 1.2], [2.85, 1.2], [-3.95, -1.75], [0.45, -0.95]], solo: [] },
    props: [['skeleton', -5.65, 3.2, { w: 2.35, d: 0.62 }], ['vitrine', 5.7, -0.55, { w: 0.5, d: 0.34, n: 0 }], ['vitrine', 7.75, 0.75, { w: 0.5, d: 0.34, n: 1 }], ['vitrine', -8.35, -0.5, { w: 0.34, d: 0.5, n: 2 }], ['pendulum', 7.55, -2.9], ['bench', -1.7, -4.1, { dir: 'S', w: 0.7, d: 0.24 }], ['bench', 4, -4.3, { dir: 'S', w: 0.7, d: 0.24 }], ['column', -2.75, 4.4], ['column', 0.1, 4.4], ['column', 3.1, 4.4], ['plant', 8.6, 4.4], ['plant', -8.55, -4.4]],
    browse: [[-6.9, 2.15, 'N'], [-5.7, 2.15, 'N'], [-4.4, 2.15, 'N'], [5.4, -1.2, 'N'], [6, 0.1, 'S'], [7.4, 0.1, 'N'], [6.45, -2.9, 'E'], [7.55, -1.85, 'S']],
    chats: [[-7.4, -3.5, 3], [-7.7, 1.2], [-3.4, -3.2, 3], [-0.6, -2.6], [4.55, 2.35], [3, -0.35], [3.1, -3.3], [6.1, -4.1]], lamps: [[-8.1, -2.3], [-7.2, 2.6], [-5.6, 2.6], [-4, 2.6], [-7.4, -3.4], [-1.8, -3.6], [5.8, -0.6], [7.8, 0.6], [7.5, -2.8], [4, -3.9]],
  },
  nightmarket: {
    name: 'Lantern Street', kind: 'night market', size: 3, at: 'at the night market', call: 'on Lantern Street', guests: 17, time: 0.96, hall: [9, 4.75, 2.6], door: -2.2, outside: true,
    about: 'Forty stalls, one keyboard club and no change for a twenty.',
    says: ['I traded two skewers for that cap. Both of us won.', 'It\'s from three stalls down. He said it was vintage.', 'It smells of garlic now. I\'ve decided I like it.',
      'I haggled for an hour. We both enjoyed it.', 'I asked for one skewer. I\'ve got a lamp and a hat.', 'It\'s cash only here. My cash was only here an hour.', 'The lantern\'s not part of the keyboard. People keep asking.', 'He said best price. I said that\'s what I say.'],
    tables: { you: [1.1, -2.75], star: [6.85, 3.45], second: [5.2, 3.4], makers: [[-5, 3.65], [-2.05, 3.65], [0.9, 3.65]], switches: [4.75, -2.7], raffle: [-4.9, -3.75], long: [[-4.7, 1.15], [-0.8, 1.15], [3.1, 1.15], [-3.6, -1.35], [0.3, -0.95]], solo: [] },
    props: [['stall', -8, 2.65, { dir: 'E', w: 0.45, d: 0.85, n: 0 }], ['stall', -8, 0.3, { dir: 'E', w: 0.45, d: 0.85, n: 1 }], ['diner', 7.6, -0.35, { w: 0.42, d: 0.32 }], ['stool', 6.95, -0.35, { dir: 'E' }], ['stool', 8.25, -0.35, { dir: 'W' }], ['scooter', 7.2, -3.9, { w: 0.55, d: 0.2 }], ['crates', -8.3, -4.1], ['crates', -7.55, -4.25], ['crates', 8.45, 2.2], ['cat', -3.05, -3.75, { dir: 'S' }], ['mast', -6.65, 1.5], ['mast', 8.7, 2.95],
      ['strings', -6.65, 1.5, { to: [8.7, 2.95], holds: 'lanterns' }], ['mast', -8.6, -3.3, { lantern: true }], ['mast', -2.5, -4.6, { lantern: true }], ['mast', 8.7, -4.5, { lantern: true }]],
    staff: [[-8.62, 2.65, 'E'], [-8.62, 0.3, 'E']], drinks: [[-7.15, 3, 'W'], [-7.15, 2.35, 'W'], [-7.15, 0.65, 'W'], [-7.15, 0, 'W']],
    chats: [[-7.3, -3, 3], [-1.6, -3.4, 3], [-6.4, -0.6], [2.7, -0.4], [5.3, 1.9], [6.1, -1.5], [3.3, -3.8], [-2.9, 2.5]], lamps: [[-7.6, 2.6], [-7.6, 0.3], [-7.6, -2.2], [-6.6, -3.4], [-2.2, -3.4], [7.5, -0.4], [7, -3.4], [5.8, 0.2], [2.6, -3.6]],
  },
  funfair: {
    name: 'The Gallopers', kind: 'funfair', size: 3, at: 'at the funfair', guests: 17, time: 0.93, hall: [9.35, 4.95, 2.75], door: -2.3, outside: true,
    weeks: [6, 7], event: 'fair', where: 'you can win tokens, and there\'s a claw machine full of caps', soon: ['Next week it\'s the funfair, with prizes to win and a claw machine full of caps.', 'Next week it\'s the funfair. Bring luck.'],
    about: 'The claw machine\'s full of keycaps, and somebody has oiled the claw.',
    says: ['I won a goldfish. It\'s a cushion. It\'s still my responsibility.', 'There\'s candyfloss on my thumbs. I can\'t let go of anything.', 'I took it on the gallopers. It sat in front.',
      'That claw\'s had nine pounds off me. I\'ve had a lovely time.', 'He guessed my weight. He guessed the keyboard\'s, too. I was in between.', 'The ghost train\'s got a rubber keyboard in it. I screamed.', 'I\'ve been on the teacups. Don\'t ask me which key\'s which.', 'I can see my house from the big wheel. The desk light\'s on.'],
    tables: { you: [1.2, -2.9], star: [7.55, 3.55], second: [5.75, 3.5], makers: [[0.55, 3.85], [3.25, 3.85]], raffle: [-5.0, -3.95], claw: [-4.85, 3.8], weigh: [-2.2, 3.85], feel: [4.95, -2.95], prizes: [7.6, -0.75], long: [[-4.75, 1.15], [-0.9, 1.15], [2.95, 1.15], [-3.6, -1.4], [0.35, -0.95]], solo: [] },
    props: [['gallopers', -7.65, 3.2], ['floss', -8.45, -0.1, { dir: 'E', w: 0.34, d: 0.5 }], ['bench', -8.0, -4.35, { dir: 'S', w: 0.7, d: 0.24 }], ['bench', 7.7, -4.3, { dir: 'S', w: 0.7, d: 0.24 }], ['balloons', 3.2, -4.25], ['balloons', 8.75, 1.55], ['mast', -5.95, 2.35], ['mast', 8.95, 2.75], ['strings', -5.95, 2.35, { to: [8.95, 2.75] }], ['mast', -8.95, -3.4], ['mast', -2.6, -4.75], ['mast', 9.0, -4.6]],
    staff: [[-8.95, -0.1, 'E']], drinks: [[-7.7, 0.2, 'W'], [-7.7, -0.35, 'W']], browse: [[-6.0, 2.6, 'W'], [-7.4, 1.55, 'N']],
    chats: [[-7.2, -3.0, 3], [-1.5, -3.5, 3], [-6.5, -0.7], [2.9, -0.45], [5.5, 1.9], [5.5, -0.9], [3.1, -3.6], [-2.95, 2.55], [6.9, -3.4]], lamps: [[-7.6, 2.4], [-8, 0], [-7.6, -2.3], [-6.6, -3.5], [-2.2, -3.5], [7.5, -0.9], [7, -3.6], [5.8, 0.4], [2.6, -3.7]],
  },
  station: {
    name: 'Keycap Con', kind: 'old railway station', size: 4, at: 'at the convention', guests: 24, time: 0.36, hall: [10.6, 5.6, 2.8], door: -2.4,
    about: 'It\'s in the old railway station this year. The next train is in 1962.',
    says: ['I came by train. Not that one.', 'I came by train. I had to explain the boxes to three people.', 'It\'s louder in here. That\'s the ceiling. I hope.',
      'The clock\'s stopped. It\'s the only reason I\'m on time.', 'The announcer said my name. Or a place that sounds like it.', 'I found a ticket on the floor. It\'s older than my dad.', 'I\'m by platform two. It\'s where the good light is.', 'Mind the gap. That\'s my case. It\'s got a gap.'],
    tables: { you: [-2.55, -3.7], star: [6.85, 4.5], second: [5.2, 4.45], third: [8.5, 4.45], makers: [[-6.35, 4.6], [-3.45, 4.6], [-0.55, 4.6]], switches: [2.35, 4.6], raffle: [4.65, -3.95], long: [[-6, 1.95], [-2, 1.95], [2, 1.95], [6.9, 1.3], [-5.3, -0.75], [-1.2, -0.75], [2.9, -0.75], [-6.8, -3.65], [1.35, -3.65]], solo: [] },
    props: [['loco', -9.35, 3.05, { w: 0.72, d: 2.3 }], ['kiosk', 9.75, -1.35, { dir: 'W', w: 0.42, d: 0.75 }], ['luggage', 9.45, -4.7, { w: 0.55, d: 0.36 }], ['luggage', -9.7, -0.35, { w: 0.45, d: 0.36 }], ['bench', 7.2, -3.4, { dir: 'S', w: 0.7, d: 0.24 }], ['bench', 7.2, -4.7, { dir: 'S', w: 0.7, d: 0.24 }], ['clockpost', 5.6, -1.6], ['urn', -10.2, -4.4, { w: 0.24, d: 0.9 }], ['plant', 10.2, 5.15], ['plant', 10.2, 1.4]],
    staff: [[10.33, -1.35, 'W']], browse: [[8.9, -1.05, 'E'], [8.9, -1.65, 'E'], [-8.2, 0.6, 'N'], [-8.15, 2.2, 'W']],
    chats: [[-4.5, -4.75, 3], [-7.9, 3.4], [0.4, 3.25, 3], [3.8, 3.25], [-3.3, -2.15], [0.9, -2.2], [5.9, -4.95], [8.6, 0.1], [-7.7, 0.35], [9.1, -3.1, 3], [4.9, 0.4], [-8.4, -2.2]], lamps: [[-9.7, -2.4], [-9, 0.3], [-8.3, 1.6], [9, -1.3], [9.3, -4.3], [7.2, -3.6], [5.6, -1.7], [3.9, 3], [9.4, 1], [-9.4, -4.3]],
  },
  train: {
    name: 'The Night Mail', kind: 'night train', size: 1, at: 'on the night train', call: 'on The Night Mail', guests: 6, time: 0.93, hall: [8.8, 2.1, 2.25], door: -0.3,
    about: 'One carriage, six keyboards and no stops before morning.',
    says: ['It\'s smooth until the points. Then it\'s all typos.', 'I booked a seat for the keyboard. It got the window.', 'We\'re an hour late. Good. I\'m not done looking.',
      'Don\'t put it on the luggage rack. I\'m not saying why.', 'The buffet\'s down to one sandwich. It\'s getting tense.', 'I\'ve been typing the same word since the tunnel.', 'They punched my ticket. They nearly punched the mat.', 'It goes faster downhill. So does my typing.'],
    tables: { you: [0.6, -1.2], star: [7.5, 1.3], makers: [[4.85, 1.3]], raffle: [-7.0, 1.3], long: [[-4.7, 1.2], [-1.5, 1.2]], solo: [[2.65, 1.2]] },
    props: [['trolley', -3.3, -1.35, { w: 0.46, d: 0.26 }], ['berth', 5.4, -1.45, { w: 0.98, d: 0.3 }], ['luggage', 8.15, -1.65, { w: 0.55, d: 0.36 }], ['luggage', -7.9, -1.65, { w: 0.45, d: 0.36 }]],
    staff: [[-3.3, -0.78, 'S']], drinks: [[-2.5, -1.35, 'W'], [-4.1, -1.35, 'E']],
    chats: [[-5.9, -1.3, 3], [2.9, -1.35], [7.1, -1.0]], lamps: [[-8, -0.4], [-6, -0.9], [-3.2, -0.6], [3.2, -0.6], [5.6, -0.8], [7.8, -0.9]],
  },
  garage: {
    name: 'Nina\'s Garage', kind: 'garage', size: 1, at: 'in the garage', call: 'in Nina\'s Garage', guests: 5, time: 0.6, hall: [4.2, 3.6, 2.35], door: -1.2,
    about: 'The car is out in the rain. The keyboards are not.',
    says: ['Mind the bulb. Everybody finds it with their head.', 'It smells of oil in here. That one\'s not my switches.', 'The car lives outside now. We talked about it.',
      'Nina said I could have one shelf. I\'m on shelf four.', 'There\'s a spanner in my bag, and I didn\'t put it there.', 'The door\'s stuck halfway. So we all live here now.', 'I walked. Nobody told me it was going to rain on the car.', 'I found the good screwdriver. I\'m not saying where.'],
    tables: { you: [0.95, -1.75], star: [2.95, 2.7], makers: [[-0.2, 2.75]], raffle: [-2.3, -2.75], long: [[-1.5, 0.65]], solo: [[2.15, 0.6]] },
    props: [['workbench', -2.7, 3.24, { w: 1.4, d: 0.3 }], ['scooter', 3.4, -1.85, { w: 0.55, d: 0.2 }], ['tyres', 3.75, -0.55], ['crates', 3.8, -3.2], ['bulb', 0.35, -0.35]],
    plays: [[-3.3, 2.6, 'N'], [-2.2, 2.6, 'N']],
    chats: [[-2.2, -0.75], [0.75, 1.65]], lamps: [[-3.2, -1.2], [0.35, -0.35], [0.35, -0.5], [3.4, -1.8], [-2.8, 2.5]],
  },
  treehouse: {
    name: 'The Old Oak', kind: 'treehouse', size: 1, at: 'in the treehouse', call: 'up in The Old Oak', guests: 4, time: 0.28, hall: [4.1, 3.1, 2.35], round: 1.4, door: -0.9, outside: true,
    about: 'Three keyboards, nine rungs and a weight limit nobody has read.',
    says: ['There was a sign that said no grown-ups. I took it down.', 'A squirrel had my Caps Lock. Fair. I never use it.', 'It sways a bit. You get used to it. I haven\'t.',
      'I came up with the bag in my teeth. I\'m fifty-one.', 'Nobody\'s to jump. We\'ve had a meeting.', 'There\'s an acorn in my space bar. It\'s an upgrade.', 'I can see your house. Is that your house?', 'I\'m the second heaviest thing up here, after the brass one.'],
    tables: { you: [-0.1, -1.4], star: [2.25, 2.15], makers: [[-0.5, 2.25]], raffle: [2.35, -0.35], long: [[-1.65, 0.4]], solo: [] },
    props: [['trunk', -2.55, 2.05], ['ropeladder', -3.55, 1.05], ['scope', 3.55, 0.85], ['stump', -3.1, -2.05], ['stump', 2.95, -2.2], ['crates', 3.6, -1.35]],
    plays: [[2.95, 0.85, 'E']],
    chats: [[1.6, -1.85], [0.95, 0.75], [-2.5, -1.05]], lamps: [[-3, -1], [1.5, -1.8], [0.9, 0.9], [-2.6, 1.2]],
  },
  observatory: {
    name: 'Hilltop Observatory', kind: 'observatory', size: 2, at: 'at the observatory', guests: 10, time: 0.97, hall: [5.5, 5.5, 2.9], round: 5.5, door: 0,
    about: 'A round room, a slot in the roof and the best view of nothing for miles.',
    says: ['That light left its star before my group buy closed.', 'I pointed it at the Moon. No layout up there either.', 'Red lights only after ten. My RGB is being very good.',
      'I\'ve found three galaxies and a nice blue.', 'The dome squeaks. I\'ve offered to lube it.', 'Somebody asked to see the stars. I said try the Esc.', 'It\'s been cloudy since eight. I brought my own lights.', 'They let me turn the telescope. I looked at a shop.'],
    tables: { you: [0.35, -3.1], star: [1.4, 4.2], makers: [[-2.95, 3.0]], switches: [-2.5, -3.45], raffle: [3.05, -3.1], long: [[-3.0, -1.6], [3.1, 1.15], [3.0, -1.0]], solo: [[-3.35, 1.05]] },
    props: [['telescope', -0.55, 0.5], ['orrery', 3.9, 2.85], ['globe', -4.35, -2.5]],
    plays: [[-1.75, -0.35, 'E'], [-0.5, -0.95, 'N']], browse: [[3.1, 2.75, 'E'], [3.9, 2.05, 'N']],
    chats: [[0.95, -1.75, 3], [1.35, 2.35], [-1.55, 2.1], [-0.85, -4.6], [4.55, 0.1]], lamps: [[-4.6, 0], [-0.4, -0.6], [0.6, 1.4], [3.9, 2.6], [-4.1, -2.4], [0.9, -1.8]],
  },
  pool: {
    name: 'The Old Baths', kind: 'empty swimming pool', size: 2, at: 'in the pool', call: 'in The Old Baths', guests: 11, time: 0.4, hall: [5.5, 5.0, 2.7], door: -2.2,
    about: 'They drained it in the spring. The echo makes every switch sound expensive.',
    says: ['No running. No diving. No clicky switches.', 'I\'m in the deep end. I bought three this month.', 'Listen to the echo. It\'s thocking back at me.',
      'I brought goggles. Nobody said it was empty.', 'The deep end\'s got the best thock. I\'ve tried both.', 'There\'s a sign about running. It\'s the only rule I\'ve kept.', 'I learned to swim in here. It was harder then.', 'You can still smell the chlorine. It\'s in the foam now.'],
    tables: { you: [-0.1, -2.95], star: [4.2, 4.0], makers: [[-4.1, 4.2], [-1.35, 4.2]], switches: [1.45, 4.2], raffle: [-3.7, -4.05], long: [[-3.1, 1.75], [0.6, 1.75], [-1.7, -0.6], [2.1, -0.65]], solo: [[3.85, 1.6]] },
    props: [['highchair', 4.75, -1.95], ['floats', 4.55, -4.0], ['poolsteps', 0.15, 4.93], ['divingboard', 2.95, 4.2]],
    browse: [[3.6, -4.0, 'E']],
    chats: [[3.0, -2.75, 3], [-4.35, 0.2], [-1.15, 0.55], [2.75, 0.5], [2.1, -4.45], [-2.0, -4.6]], lamps: [[-4.8, -2.2], [-4.4, 0], [3, -2.8], [4.4, -3.4], [2.8, 2.8], [-1.6, 2.9]],
  },
  skilodge: {
    name: 'Powder Lodge', kind: 'ski lodge', size: 3, at: 'at the ski lodge', guests: 14, time: 0.72, hall: [8.3, 5.2, 2.65], cut: [-2.4, 1.0], door: -2.9,
    about: 'Two rooms\' worth of keyboards round one very big fire.',
    says: ['My fingers thawed at four. I\'ve been typing since.', 'I skied down with it in my jacket. One of us fell.', 'Matched it to the wax. Blue, for minus ten.',
      'There\'s a snowman outside with my scarf on.', 'I can\'t type in gloves. I\'ve brought a toothpick.', 'I\'m near the fire for the lube. It likes it warm.', 'I\'ve done one run today. It was to the post office.', 'My ears have popped. Is it meant to sound like that?'],
    tables: { you: [1.0, -3.25], star: [7.0, 4.25], second: [5.35, 4.2], makers: [[-0.95, 4.35], [2.1, 4.35]], switches: [-6.35, 0.08], raffle: [-5.0, -4.15], long: [[1.05, 1.9], [5.0, 1.75], [-5.35, -1.95], [3.75, -0.9]], solo: [[7.1, -0.95]] },
    props: [['hearth', -2.25, 0.85, { w: 0.75, d: 0.75 }], ['sofa', -2.2, -1.75, { dir: 'N', w: 0.98 }], ['low', -2.2, -0.85, { w: 0.5, d: 0.2 }], ['skis', -4.45, 0.82, { w: 0.62, d: 0.12 }], ['urn', -7.95, -1.35, { w: 0.24, d: 0.9 }], ['logpile', -0.45, 0.4, { w: 0.42, d: 0.22 }], ['fir', 7.75, 1.9], ['fir', -7.75, -4.65], ['sofa', 6.35, -3.3, { dir: 'W', w: 0.7 }], ['low', 5.35, -3.3, { w: 0.24, d: 0.42 }], ['plant', 7.9, -4.75]],
    chats: [[-6.9, -2.95, 3], [-2.0, -3.4, 3], [-0.4, 2.9], [3.1, 3.05], [3.4, -3.9], [6.5, 0.45], [0.7, -0.75], [-2.0, -4.75], [4.0, -2.35]], lamps: [[-7.4, -2.8], [-2.2, -0.4], [-1.0, 0.8], [-1.9, -0.9], [-7.2, -0.9], [-2, -3.4], [6, -3.3], [7.4, 0.6], [3.4, -4]],
  },
  castle: {
    name: 'Ravenstone Castle', kind: 'castle', size: 3, at: 'at the castle', guests: 17, time: 0.6, hall: [6.9, 6.4, 2.9], door: -2.6, outside: true,
    about: 'Held in the courtyard, so the ravens can see too.',
    says: ['The walls are nine feet thick. Finally, a case like mine.', 'A raven took my Escape. There is no escape.', 'I laid siege to that group buy for two years.',
      'I\'ve pulled up the drawbridge on my wallet.', 'It\'s a drafty place to keep a keyset. They\'ve kept worse.', 'There\'s a ghost. She likes tactiles.', 'They used to pour oil from up there. I brought my own.', 'My armour\'s at home. It\'s mostly packing foam.'],
    tables: { you: [-0.6, -3.2], star: [5.4, 5.35], second: [3.75, 5.3], makers: [[-4.4, 5.55], [-1.5, 5.55]], switches: [1.35, 5.55], raffle: [-4.7, -4.7], long: [[-4.4, 2.75], [-0.3, 2.75], [3.8, 2.75], [-4.2, 0.1], [0, 0.1], [4.2, 0.1]], solo: [] },
    props: [['well', 4.15, -3.55], ['barrels', 6.2, -1.55], ['hay', 6.05, -5.65, { w: 0.62, d: 0.4 }], ['cannon', 1.95, -5.2, { w: 0.7, d: 0.34 }], ['barrels', -6.3, -0.9], ['torch', -6.05, 6.3], ['torch', -2.95, 6.3], ['torch', -0.05, 6.3], ['torch', 2.75, 6.3]],
    browse: [[3.0, -3.5, 'E'], [4.15, -4.85, 'N'], [4.15, -2.3, 'S']],
    chats: [[-5.5, -3.4], [-2.4, -5.3, 3], [2.0, -2.0, 3], [-2.35, 1.45], [1.9, 1.45], [6.2, 1.5], [-6.0, 4.2], [2.6, 4.1], [-2.3, -1.6], [0.3, -5.7]], lamps: [[-6, -2.6], [-6, 5.6], [-3, 5.6], [0, 5.6], [2.7, 5.6], [4.1, -3.2], [2, -2.2], [-2.6, -5], [6, -4.8], [-2.4, 1.2], [2, 1.2]],
  },
  theatre: {
    name: 'The Old Playhouse', kind: 'theatre', size: 3, at: 'at the theatre', call: 'on stage at The Old Playhouse', guests: 17, time: 0.82, hall: [8.6, 5.3, 2.9], door: -2.5,
    about: 'You are on the stage. Six hundred empty seats are looking at you.',
    says: ['I can\'t say the name of this switch in here. Bad luck.', 'My mum\'s in row F. She\'s clapping at everything.', 'Exit, pursued by a group buy.',
      'I\'ve got stage fright. The keyboard\'s fine.', 'I\'ve put tape on the floor, so it knows where to stand.', 'Break a leg, they said. I\'ve nearly broken the table.', 'There\'s a trapdoor. I\'m told it\'s not under me.', 'I know everybody\'s lines. They\'re all about switches.'],
    tables: { you: [0.2, -3.3], star: [6.95, 4.4], second: [5.3, 4.35], makers: [[-5.9, 4.5], [-2.9, 4.5]], switches: [0.1, 4.5], raffle: [-4.7, -4.25], long: [[-6.05, 1.85], [-2.0, 1.85], [2.05, 1.85], [6.1, 1.85], [-4.2, -0.75], [-0.15, -0.75], [3.9, -0.75]], solo: [] },
    props: [['piano', 6.35, -3.15, { w: 0.85, d: 0.62 }], ['chair', 5.15, -3.15, { dir: 'E', plays: true }], ['ghostlight', 2.95, -3.35], ['costumes', -7.35, -4.6, { w: 0.75, d: 0.24 }], ['scenery', -8.2, 0.2, { w: 0.14, d: 0.95 }], ['chest', 7.95, -0.95, { w: 0.4, d: 0.28 }], ['spotlight', 8.05, 3.1], ['spotlight', 2.55, 4.85]],
    browse: [[-7.35, -3.95, 'S'], [-6.3, -4.6, 'W']],
    chats: [[-7.0, -2.6, 3], [-2.2, -3.3, 3], [-4.05, 0.55], [0, 0.55], [4.05, 0.6], [3.9, 3.0], [2.4, -4.7], [6.2, -1.7], [-2.6, -4.8], [-7.6, 3.3]], lamps: [[-8, -2.5], [-7.2, -3.8], [2.95, -3.4], [6.3, -3.2], [-2.3, -3.6], [6.2, -1.6], [2.5, -4.6], [7.6, 0.4], [3.9, 3]],
  },
  cruise: {
    name: 'Keycap Con', kind: 'cruise ship', size: 4, at: 'at the convention', guests: 24, time: 0.4, hall: [15.2, 3.7, 2.5], round: [0, 3.0, 3.0, 0], door: -1.2, outside: true,
    about: 'It\'s on a ship this year. Nobody can leave early.',
    says: ['It\'s got sea legs. I haven\'t. Hold this.', 'I paid for an inside cabin so I could bring two more.', 'The captain announced my keyboard. I cried a bit.',
      'It slid to the left at dinner. So did dinner.', 'I\'ve put a rubber mat under the rubber mat.', 'The buffet\'s open all night. I\'m not sure that I am.', 'My cabin\'s got a round window and a flat keyboard.', 'I threw a coin in for luck. I\'d like that coin back.'],
    tables: { you: [-0.9, -1.95], star: [8.0, 2.8], second: [6.35, 2.75], third: [9.65, 2.75], makers: [[-12.3, 2.85], [-9.2, 2.85], [-6.1, 2.85]], switches: [-3.0, 2.85], raffle: [-4.7, -2.5], long: [[-12.0, 0.55], [-8.1, 0.55], [-4.2, 0.55], [-0.3, 0.55], [3.6, 0.55], [7.5, 0.35], [11.4, 0.55], [-8.9, -2.1]], solo: [[4.2, -2.1]] },
    props: [['funnel', -14.35, 2.75], ['lifeboat', 1.9, 3.3, { w: 1.6, d: 0.3 }], ['hottub', 7.75, -2.35], ['lounger', 10.7, -2.45, { w: 0.3, d: 0.75 }], ['lounger', 11.8, -2.35, { w: 0.3, d: 0.75 }], ['icecart', -12.55, -2.0, { w: 0.55, d: 0.32 }], ['bench', 1.6, -3.3, { dir: 'S', w: 0.7, d: 0.24 }], ['scope', 14.5, 0.3], ['mast', -13.55, 2.2], ['mast', 13.0, 2.6], ['strings', -13.55, 2.2, { to: [13.0, 2.6], holds: 'flags', sag: 0.3 }]],
    staff: [[-12.55, -1.45, 'S']], drinks: [[-12.9, -2.75, 'N'], [-12.2, -2.75, 'N']], browse: [[6.45, -2.35, 'E'], [9.05, -2.35, 'W']], plays: [[13.9, 0.3, 'E']],
    chats: [[-14.2, 0.1], [-11.0, -2.4], [-6.6, -1.4], [-6.15, 1.7, 3], [-2.25, 1.75], [1.65, 1.9], [2.0, -1.4, 3], [5.6, -1.6], [9.45, -0.9, 3], [12.6, 1.8], [13.2, -1.2], [-14.1, -2.9]], lamps: [],
  },
  hangar: {
    name: 'Keycap Con', kind: 'aircraft hangar', size: 4, at: 'at the convention', guests: 26, time: 0.36, hall: [9.6, 8.0, 3.2], door: -3.3,
    about: 'It\'s in an aircraft hangar this year. There is still not enough table space.',
    says: ['Hand luggage only. It\'s nine kilos. It\'s all brass.', 'I asked if I could sit in the plane. I\'ve sat in the plane.', 'It has more rivets than my keyboard. Only just.',
      'You could land a group buy in here.', 'I can\'t hear the thock. I can hear a bird, very far up.', 'The doors are ten metres high. I still ducked.', 'They weighed my bag. They weighed it again. They called a friend.', 'I\'ve walked two miles tonight, and I haven\'t left the building.'],
    tables: { you: [-0.9, -4.6], star: [7.1, 7.0], second: [5.45, 6.95], third: [8.75, 6.95], makers: [[-0.35, 7.1], [2.65, 7.1], [-6.9, -5.3]], switches: [3.6, -4.3], raffle: [-3.9, -6.7], long: [[1.0, 4.35], [5.0, 4.35], [-7.3, 1.6], [-3.3, 1.6], [0.7, 1.6], [4.7, 1.6], [-6.4, -1.2], [-2.4, -1.2], [1.6, -1.2], [5.6, -1.2]], solo: [[8.3, 1.4]] },
    props: [['plane', -5.1, 5.35, { w: 3.6, d: 1.9 }], ['engine', 8.4, -4.6, { w: 0.5, d: 0.5 }], ['drums', 8.75, -1.6], ['toolchest', 9.0, 3.6, { w: 0.42, d: 0.3 }], ['crates', 9.1, -7.4], ['crates', 8.3, -7.45], ['tug', 5.2, -6.7, { w: 0.85, d: 0.45 }], ['steps', -0.85, 5.0, { w: 0.3, d: 0.55 }]],
    browse: [[-5.1, 2.95, 'N'], [-3.2, 2.95, 'N'], [-7.0, 2.95, 'N'], [7.55, -4.6, 'E'], [8.4, -5.5, 'N']],
    chats: [[-8.4, -2.4], [-4.8, -3.4, 3], [1.5, -3.2, 3], [7.4, -2.8, 3], [-1.4, 0.2], [2.7, 0.2], [6.7, 0.2], [-5.3, 0.2], [2.9, 5.6, 3], [7.4, 5.2], [1.6, -6.6, 3], [-7.5, -7.2], [7.6, 2.9]], lamps: [[-8.8, -3.2], [-8, -6.8], [-5, 3], [-7.4, 3.4], [-2.6, 3.4], [1.6, -6.4], [5, -6.2], [8.2, -4.6], [7.4, -2.6], [2.9, 5.6], [-4.8, -3.6], [8.6, 3.4]],
  },
  arena: {
    name: 'Keycap Con', kind: 'ice arena', size: 4, at: 'at the convention', guests: 24, time: 0.44, hall: [11.6, 6.7, 2.7], round: 5.6, door: 0,
    about: 'It\'s at the ice rink this year. Your fingers will go first.',
    says: ['Cold hands, warm switches. That\'s what my gran says.', 'I\'ve skated round twice to look at that one again.', 'It\'s two degrees in here. The lube\'s gone solid.',
      'I fell over twice. The keyboard\'s never fallen over.', 'Somebody resurfaced the ice. I asked if he does mats.', 'I\'ve got two pairs of gloves on, and no thumbs left.', 'Skates off before you touch the table. It\'s a good table.', 'The organ only knows one song. I know it too now.'],
    tables: { you: [0.2, -4.55], star: [1.8, 5.6], second: [0.15, 5.55], third: [3.45, 5.55], makers: [[-5.75, 5.3], [-2.75, 5.5], [6.45, 5.2]], switches: [8.6, 3.55], raffle: [-6.6, -4.6], long: [[-4.5, 3.4], [-0.5, 3.4], [3.5, 3.4], [-7.6, 1.95], [-7.5, -1.9], [7.6, 1.2], [7.6, -1.55], [-3.7, -3.2], [4.0, -3.2]], solo: [[10.2, -0.1]] },
    props: [['rink', 0.3, 0.3, { w: 4.75, d: 1.75 }], ['icer', 7.4, -4.35, { w: 0.95, d: 0.45 }], ['urn', -10.5, -2.35, { w: 0.24, d: 0.9 }], ['bench', -9.0, 3.9, { dir: 'S', w: 0.7, d: 0.24 }], ['bench', 3.6, -5.5, { dir: 'S', w: 0.7, d: 0.24 }]],
    laps: [0.3, 0.3, 3.95, 1.1, 7],
    browse: [[-3, -1.85, 'N'], [-1, -1.85, 'N'], [1.2, -1.85, 'N'], [3, -1.85, 'N'], [5.45, 0.3, 'W'], [-4.85, 0.3, 'E'], [6.0, -4.3, 'E']],
    chats: [[-9.9, 1.4], [-9.3, -3.4, 3], [-5.6, 0.9], [-5.5, -1.1], [1.5, 2.55], [5.9, 2.5], [6.6, -2.9], [9.6, 1.7, 3], [9.4, -2.6], [-1.6, -5.7, 3], [5.8, -5.6], [-4.0, -5.2, 3], [10.4, -1.5]], lamps: [[-10.4, 0], [-9.4, -3], [-3.4, 0.3], [0.3, 0.3], [4, 0.3], [-1.6, 0.9], [2, -0.3], [7.4, -4.2], [9.6, 1.6], [9.2, -2.6], [-1.6, -5.6], [-9, 3.6], [6, -5.4]],
  },
};

/** How many weeks of a season there are for each size. */
const WEEKS = { 1: 2, 2: 3, 3: 2, 4: 1 };
/** All there were until 25 December 2026. A season saved before then has no `tour` and goes to these. */
export const FIRST_EIGHT = ['coffee', 'store', 'library', 'arcade', 'campus', 'hall', 'ballroom', 'convention'];

/** Every venue, from the smallest to the convention. */
export const PLACES = Object.keys(VENUES).sort((a, b) => VENUES[a].size - VENUES[b].size);
/** The first and last week that a season can go there. */
export function weeksOf(id) {
  const { size, weeks } = VENUES[id], before = Object.entries(WEEKS).reduce((n, [s, w]) => n + (Number(s) < size ? w : 0), 0);
  return weeks ?? [before + 1, before + WEEKS[size]];
}

/** The places with a rule of their own. */
export const SPECIAL = Object.keys(VENUES).filter((id) => VENUES[id].weeks);
/** How often something counts, in words. */
export const TIMES = ['', 'once', 'twice', 'three times', 'four times', 'five times'];
/** How often a season goes to one of those that aren't in every season as well. */
const RARE = 0.5;
/** The places on a floor plan where there is something to do that nowhere else has: the name of the table, and how wide and deep it is. */
export const EVENT = { strays: { w: 0.8, d: 0.32 }, counter: { w: 1.25, d: 0.36 }, parcels: { w: 1.1, d: 0.32 }, claw: { w: 0.62, d: 0.4 }, weigh: { w: 0.85, d: 0.32 }, feel: { w: 0.85, d: 0.32 }, prizes: { w: 0.95, d: 0.34 } };

/**
 * The ids of the venues a season goes to, week by week. They get bigger as it goes on. Which ones they are, and in what order, is
 * different every season. The places with something of their own to do take the place of others, one early on, one in the middle and one late,
 * and in half of the seasons one of the others with a rule of its own comes on top of those.
 */
export function tourOf(seed, ids = Object.keys(VENUES)) {
  const d = dice(hash(`${seed}/venues`)), usual = ids.filter((id) => !SPECIAL.includes(id)), special = ids.filter((id) => SPECIAL.includes(id));
  const tour = Object.entries(WEEKS).flatMap(([size, weeks]) => { const left = usual.filter((id) => VENUES[id].size === Number(size)); return Array.from({ length: weeks }, () => left.splice(d.int(0, left.length - 1), 1)[0]); });
  // With dice of its own, so the other weeks are the same as they would be without.
  const s = dice(hash(`${seed}/special`));
  const rare = special.filter((id) => VENUES[id].rare), going = [...special.filter((id) => !VENUES[id].rare), ...(rare.length && s.odds(RARE) ? [s.pick(rare)] : [])];
  // Every way to give each of them a week of its own, and one of those.
  const ways = going.reduce((all, id) => all.flatMap((way) => tour.flatMap((_, i) => (i + 1 >= VENUES[id].weeks[0] && i + 1 <= VENUES[id].weeks[1] && !way.includes(i) ? [[...way, i]] : []))), [[]]);
  s.pick(ways).forEach((i, n) => { tour[i] = going[n]; });
  return tour;
}
/** The id of this week's venue. */
export const venueOf = ({ tour, week }) => tour[Math.min(week, tour.length) - 1];
/** Where the meetup is, to go after "It's", with the rule it has if it has one: "in Studio B, where your switches count five times". */
export const placeOf = (id) => { const { call, name, where } = VENUES[id]; return `${call ?? `at ${name}`}${where ? `, where ${where}` : ''}`; };
/** Next week's venue, if it is one you should know about ahead of time. */
export const comingSpecial = ({ tour, week }) => (SPECIAL.includes(tour[week]) ? tour[week] : null);
/** What there is to do at this week's meetup and nowhere else, if anything. */
export const eventAt = (S) => (S.tour && S.week > 0 && VENUES[venueOf(S)].event) || null;
/** How many times switches count at this week's meetup. Without a season there is no meetup, and they count once. */
export const loudAt = (S) => (S.tour && S.week > 0 && VENUES[venueOf(S)].loud) || 1;
