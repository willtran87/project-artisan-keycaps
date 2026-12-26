// Colorways matched by eye to archive photos, for the sculpts in models34.js and
// models35.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED18 = {
  // --- PhangKey: Fukubo Glaring
  k430b6917: [
    { name: 'Hedwig', finish: { body: '#f2f1f3', brow: '#c3c6cc', beak: '#b4b7bf', cheek: '#c3c6cc', mask: '#dcdde2', rim: '#2a272a', eye: '#eec01c', pupil: '#1a181b' } },
    { name: 'Red Comet', art: 'redcometowl', finish: { body: '#dc2a2c', mask: '#221d20', rim: '#221d20', eye: metal('#a02438'), pupil: metal('#c8384c') } },
    { name: 'Karas', finish: { body: '#37363b', eye: '#eec01c', pupil: '#161417', rim: '#252327' } },
    { name: 'Soren', art: 'sorenstripes', finish: { body: '#3b4257', brow: '#efe0d0', beak: '#ee6a22', cheek: '#ee6a22', rim: '#ee6a22', eye: '#f6f0ea', pupil: '#17161a', mark: '#efe0d0' } },
    { name: 'Ugla', art: 'uglastripes', finish: { body: '#262d2c', brow: '#5b7038', beak: '#93a85a', cheek: '#a9bb74', rim: '#93a85a', eye: '#f1f1e6', pupil: '#141516', mark: '#a9bb74' } },
  ],
  // --- Slime Scholar: GARBL3 (3.0)
  k496dfab7: [
    { name: 'Spectral Space Magic (10/10)', art: 'spectralband', finish: { body: { c: ['#2f9c9c', '#3a86a4', '#38a690'], mix: 'marble' }, eye: clear('#cfe0ea', 0.7), mouth: marble('#3a78b4', '#46a89a', '#8a86c0'), pit: '#1f5a66' } },
    { name: 'Eva-01 Berserk SE (1/1)', finish: { body: flaked('#3438b4', '#2ce0c0', 0.3), eye: flaked('#36a83c', '#8af070', 0.2), mouth: '#7c1620', pit: '#1c1a4c' } },
    { name: 'Black Hole Son (1/1)', art: 'blackholesplat', finish: { body: flaked('#d5d9de', '#ffffff', 0.15), eye: '#1e1d22', mouth: '#d5d9de', pit: '#9298a2' } },
    { name: 'Orange Soda (2/2)', finish: { body: '#ff8a10', eye: '#ffb898', pupil: '#17151a', mouth: '#ff6c0c', lip: '#ffa63c', pit: '#f07008' } },
    { name: 'Lessons (1/1)', art: 'lessonsspots', finish: { body: flaked('#e9e7df', '#ffffff', 0.12), eye: '#1e1d22', mouth: '#e0dbcf', pit: '#b9b5a8' } },
  ],
  // --- Slime Scholar: GARBLE v2.5
  k8cd6821c: [
    { name: 'Butterfly Effect (1/1)', art: 'butterflyeffect', finish: { body: '#3af01c', eye: { c: '#3a4640', clear: 0.3 }, mouth: '#2cc83a', pit: '#12a81c' } },
    { name: 'Black Diamond Holo (8/8)', finish: { body: flaked('#33333a', '#e6e8f4', 0.3), lip: flaked('#77788a', '#ffffff', 0.7), mouth: flaked('#222228', '#f0f0ff', 0.4), eye: '#f3f1ea', pit: '#17171b' } },
    { name: 'Galactos Intolerant (1/1)', finish: { body: flaked('#7c1f68', '#d070c8', 0.2), eye: flaked('#a8347c', '#e890d0', 0.2), mouth: flaked('#6a2468', '#c880d0', 0.35), pit: '#3a1038' } },
    { name: 'Devil’s Ruin (1/1)', art: 'devilsruin', finish: { body: flaked('#e07ab8', '#ffd8f4', 0.25), eye: '#1d1a20', eyeb: '#f090c8', pit: '#2a2028' } },
    { name: 'Magic Mustache (1/1)', art: 'magicmustache', finish: { body: '#ece9dd', eye: flaked('#25242b', '#a8a8c0', 0.25), pit: '#cfcabb' } },
  ],
  // --- Slime Scholar: Garble v1-2/ Prototypes
  k1d06a51f: [
    { name: 'EVA Proto (2/2)', finish: { body: '#4b2c8c', eye: '#5ae072', mouth: '#251642', pit: '#2c1a58' } },
    { name: 'BL4CK0ut OG Master', finish: { body: '#3a3d43', eye: '#44484f', mouth: '#1f2125', pit: '#1c1d21' } },
    { name: 'Daddy’s Girl (1/1)', finish: { body: flaked('#4a9a98', '#b8e8e0', 0.12), lip: flaked('#f0407c', '#ffa0c0', 0.15), eye: '#f86a96', mouth: '#fbd3e6', pit: '#d84a80' } },
    { name: 'Left Wanting (1/1)', finish: { body: flaked('#4a9a98', '#b8e8e0', 0.12), lip: '#f4487e', eye: '#f86a96', mouth: flaked('#2c4470', '#a8f0e0', 0.3), pit: '#d84a80' } },
    { name: 'Ghost Bro #1 (1/1)', finish: { body: '#e6ebcf', mouth: '#dc9ade', eye: flaked('#232026', '#a070c0', 0.15), pit: '#c4cbaa' } },
  ],
  // --- Deathcaps: Necromancer
  kaa0ee181: [
    { name: 'Witches Brew', finish: { body: fade('x', '#2a78d8', '#2458a8', '#3a4668'), face: '#4a3ca4', beard: '#5a62c0', socket: '#1d1a44', lip: '#4a50b4' } },
    { name: 'Zombi Tactical', finish: { body: marble('#6cc03a', '#8ab870', '#a090b0'), face: { c: ['#8cc83a', '#b8608c', '#7cc040'], mix: 'marble', scale: 1.4 }, beard: flaked('#7ccc30', '#d04a90', 0.25), socket: '#3c4a20', lip: '#78cc30' } },
    { name: 'Anti Candy', finish: { body: fade('z', '#f0b84c', '#ee8a24', '#ee8a24'), face: '#e8eeee', socket: '#a8b4b8' } },
    { name: 'Blood and Steel', finish: { body: marble('#3c7488', '#4a5a60', '#7a2c30'), face: marble('#8e2c42', '#a83a54', '#5a2434'), beard: '#4a8098', socket: '#2c1420', lip: '#5a5a62' } },
    { name: 'Pink Milk', finish: { body: { c: '#c496a8', clear: 0.4 }, face: '#f6a4bc', socket: '#d87894' } },
  ],
  // --- Deathcaps: Koshka
  k5486960d: [
    { name: 'Ivory Stare', finish: { body: '#ece6e2', hat: '#6cc0bc', tag: '#dfe4e4', eye: '#2aa0b4', pupil: '#16181c', nose: '#eba0a4' } },
    { name: 'Carbon Tax', finish: { body: '#4a4d54', hat: '#f07c1c', tag: '#eeeae2', eye: '#26262b', nose: '#29292e' } },
    { name: 'Cry Your Eyes Out', finish: { body: '#d8cba6', hat: '#ee86cc', tag: '#2a262e', cross: '#8a8890', eye: '#a49c8c', nose: '#f09ab4', muzzle: '#f2efe8' } },
    { name: 'Zissou', finish: { body: '#4fbcd4', hat: '#1484b8', tag: '#f6d428', cross: '#2a5a70', eye: '#d0e83c', nose: '#f04430' } },
    { name: 'Bruce Banner', finish: { body: '#86ac2c', hat: '#6a42b8', tag: '#f07a2c', cross: '#3a2230', eye: '#dc4c1c', nose: '#7a4ac4', muzzle: '#a8e038' } },
  ],
  // --- Deathcaps: Oculon v2
  k2470d75: [
    { name: 'Sugary Stare', finish: { body: '#38a0b8', eye: '#ff84ac', iris: '#f2c22c', pupil: '#5a3c1c' } },
    { name: 'Dragon Born', finish: { body: { c: ['#4c3230', '#3a2c2e', '#a8341c'], mix: 'marble', scale: 1.3 }, eye: '#a8a29c', iris: '#d8242c', pupil: '#4a1014' } },
    { name: 'Mega-Smoothie', finish: { body: { c: ['#b04a7c', '#c86a84', '#f0a858', '#f6c264'], mix: 'fade', axis: 'z' }, eye: '#e9eccf', iris: '#a8d8b0', pupil: '#2c2a2a' } },
    { name: 'Pink Milk', finish: { body: '#fbaec4', eye: '#2a2630', iris: '#d870b8', pupil: '#5a2450' } },
    { name: 'Dark Amethyst', finish: { body: flaked('#40285e', '#a868e8', 0.22), eye: '#f2eef0', iris: '#6a3038', pupil: '#1e1216' } },
  ],
  // --- Destroyer Caps: Fisherman's Friend
  ka7e08605: [
    { name: 'Poser Zion', art: 'poserzion', finish: { body: flaked('#4a4b50', '#e04aa0', 0.05), face: '#f2c414', eye: '#4a545c', mouth: '#1d1c20', tongue: '#46505a', groove: '#2c2a2e' } },
    { name: 'Live, Love, Laugh', art: 'livelovelaugh', finish: { body: '#e8dcd8', face: '#6a3cc0', eye: '#6438b8', mouth: '#1c1624', tongue: '#f0dcdc', groove: '#46248c' } },
    { name: 'Splarika', art: 'splarika', finish: { body: '#f2cc28', eye: '#33333a', lip: '#2c2b31', mouth: '#1c1b1f', tongue: '#eae7e0', groove: '#24232a' } },
    { name: 'Glorious Arqbust', finish: { body: '#d8283c', face: '#f2bcbe', eye: '#e03a4c', eyeb: '#f4eeea', mouth: '#8c1424', tongue: '#cc2434', groove: '#a81c2c' } },
    { name: 'Pa! Tina is a Liar!', finish: { body: metal('#7c7468'), face: metal('#6a8478'), mouth: '#23302c', tongue: metal('#84705f'), groove: '#4a5650' } },
  ],
  // --- Destroyer Caps: Elo Havel
  k4a216557: [
    { name: 'Redtide Motorboat', finish: { body: marble('#4c3a3c', '#6a4038', '#54445c'), face: metal('#b0604a'), socket: '#5a2c26', mouth: '#4a2420', tongue: '#a04a38', snout: '#6c6484', hole: '#241c22' } },
    { name: 'Crandy Cron', art: 'crandycron', finish: { body: '#ff6410', face: '#f6f2ee', socket: '#ff5c14', mouth: '#ff5210', hole: '#c83c08' } },
    { name: 'Ol’ Sticky Pete', finish: { body: { c: ['#22b83c', '#1c3426', '#2a9a44'], mix: 'marble' }, face: '#74ccae', socket: '#2c8a68', mouth: '#2a9a72', tongue: '#a8f0e4', snout: '#5cb89a', hole: '#10241c' } },
    { name: 'Ghost Stone', finish: { body: marble('#c4bcc0', '#5a5c5c', '#c878a4'), face: '#efe6e6', socket: '#5c7a5a', mouth: '#2c3a28', tongue: '#a8c49c', snout: '#c02c6c', hole: '#1c1c1a' } },
    { name: 'Bugaboo Flu', art: 'bugabooelo', finish: { body: '#34888c', face: '#44b4bc', socket: '#6c5c84', mouth: '#4a4c64', tongue: '#34b4b8', hole: '#2a2c3c' } },
  ],
  // --- Destroyer Caps: Yarp
  k40fd6e6e: [
    { name: 'Hot Dog Smear', art: 'yarphotdog', finish: { body: '#c04a38', eye: '#34427c', rim: '#25243a', mouth: '#e6e0da', tooth: '#f0dcc4' } },
    { name: 'Relish Lord', art: 'yarprelish', finish: { body: '#39704c', eye: '#34427c', rim: '#25243a', mouth: '#e6e4da', tooth: '#eee6cc' } },
    { name: 'Karbala Fun-Dip', art: 'yarpkarbala', finish: { body: { c: ['#f0e8e0', '#e4dcd6', '#6c6a70'], mix: 'marble', scale: 1.8 }, eye: '#26302c', rim: '#18191a', mouth: '#ecd4bc', tooth: '#f6f2ea' } },
    { name: 'Bat Country', art: 'yarpbat', finish: { body: { c: ['#c8b27c', '#26242a'], mix: 'spots', scale: 1.2 }, eye: { c: ['#a8cce8', '#d8302c', '#f4d024'], mix: 'fade', axis: 'x' }, rim: '#1f1d22', mouth: '#c8b27c', tooth: '#f0a818' } },
    { name: 'Stupid Bird', art: 'yarpstupid', finish: { body: metal('#2c4c9c'), eye: '#f2cc34', rim: '#25366c', mouth: '#2a4484', tooth: '#f0e040' } },
  ],

// --- Hunger Work Studio: Hunger v2 “Sphynx”
  k951292a6: [
    { name: 'Peptonyquitap', finish: { body: { c: ['#2c84d8', '#7c48b8', '#8c50bc', '#7440ac'], mix: 'fade', axis: 'x' }, eye: '#ff5c94', tongue: '#f4688c', mouth: '#5a2468', tooth: '#f6f0f2' } },
    { name: 'Body Works', finish: { body: marble('#d02c30', '#d8383c', '#f0d8d4'), eye: '#c0483c', tongue: '#c8242c', mouth: '#7c1418', tooth: '#f4f1ee' } },
    { name: 'Don’t Look Directly Into the Laser', art: 'hungersphynxlaser', finish: { body: flaked('#4a3c94', '#8c6cd0', 0.12), jaw: '#54307c', eye: '#f03c3c', tongue: '#f05048', mouth: '#241a48', tooth: '#28c8c4' } },
    { name: 'Test Type 01/1', art: 'hungersphynxslit', finish: { body: { c: ['#7850b8', '#5c7cd4', '#6488dc', '#6c90e0'], mix: 'fade', axis: 'z' }, jaw: '#2cbc48', eye: '#16241e', tongue: '#f44c34', mouth: '#28407c' } },
    { name: 'Root Access', art: 'hungersphynxspiral', finish: { body: marble('#3a3a3e', '#46464a', '#505056'), eye: '#4c9c34', tongue: '#6c5c30', mouth: '#1e1a1a', jaw: '#403834', tooth: '#f0ece4' } },
  ],
// --- Hunger Work Studio: Lion Keyng V2
  kef8126ba: [
    { name: 'Dusk Surf', finish: { body: '#4a8ce8' } },
    { name: 'Midnight on the Beach', art: 'lionkeyngsand', finish: { body: metal('#3a3a36'), base: '#33322e' } },
    { name: 'Hot Wax', finish: { body: '#e42438', base: '#f0dcd8' } },
    { name: 'Root Beer', finish: { body: clear('#f07814', 0.45), base: clear('#5c2c18', 0.2) } },
    { name: 'Heavy Leanin\' Grape Drank', art: 'lionkeyngrub', finish: { body: '#4c34a4', base: clear('#3c2c88', 0.2) } },
  ],
// --- Hunger Work Studio: Garbage Keyng (GAF x HWS)
  k47594f0b: [
    { name: 'Carnival Can', finish: { body: '#e8b434', mane: '#c8902c', crown: flaked('#8c7430', '#e8d480', 0.4), eye: '#f0e8dc', pupil: '#1d1c20', gem: '#c0d830', nose: '#f090b0', shell: '#5ca088', lip: '#f08ca4', tongue: '#d02c44', tooth: '#f4efe2', mouth: '#94681c' } },
    { name: 'Fresh Step', art: 'garbagekeyngfresh', finish: { body: '#a0a6a8', mane: '#8c9498', crown: '#e4e8e4', eye: '#e4e8e4', pupil: '#4c94e0', gem: '#4c94e0', nose: '#4c94e0', shell: '#e8ece8', lip: '#b0b6b8', tongue: '#4c94e0', tooth: '#f0f2f0', mouth: '#4c88cc' } },
    { name: 'Labra Do Right', finish: { body: '#14a4bc', mane: '#6cd880', crown: '#f0a424', eye: '#c8d4dc', pupil: '#64788c', gem: '#f4e8d8', nose: '#4c5868', shell: '#f09c1c', lip: '#1cacc4', tongue: '#4c5868', tooth: '#f4f1ea', mouth: '#0c6478' } },
    { name: 'Atomic Furball', finish: { body: '#f0304c' } },
    { name: 'Primary Pandemonium', art: 'garbagekeyngpanic', finish: { body: { c: ['#3c5474', '#4c6484', '#e0b8bc', '#ecd4d4'], mix: 'marble', scale: 0.9 }, mane: { c: ['#344862', '#3c5474', '#b03848', '#4c5c68'], mix: 'marble', scale: 1.2 }, crown: '#33435c', eye: '#dcd0d4', pupil: '#c8bcc4', gem: '#e8d4d4', nose: '#a83c4c', shell: '#f0dcd8', lip: '#ecd4d4', tongue: '#e4c0c0', tooth: '#f4ece8', mouth: '#28344a' } },
  ],
// --- KrakenKap: Void Owl
  k606d0eef: [
    { name: 'PharaOwl', art: 'voidowlpharao', finish: { body: '#2c2a2e', brow: '#2c2a2e', eye: '#e8e8e8', pupil: '#4a4a52', beak: flaked('#6c6c74', '#b8b8c0', 0.2) } },
    { name: 'Minakami', art: 'voidowlminakami', finish: { body: '#f0f0f0', eye: '#4cbcdc', pupil: '#222126', beak: '#2c2b30' } },
    { name: 'Tortoisy', art: 'voidowltortoise', finish: { body: '#3cc0b8', eye: '#eef0ee', pupil: '#1f1e22', beak: '#eceeea' } },
    { name: 'Terror (GA)', art: 'voidowlterror', finish: { body: '#6c30b0', eye: '#242228', pupil: '#30d068', beak: '#d42c44' } },
    { name: 'Liberation', art: 'voidowlliberation', finish: { body: '#dc3420', eye: '#f2efea', pupil: '#24304c', beak: '#f2efea' } },
  ],
// --- KrakenKap: Kraken
  kc012decd: [
    { name: 'Carbon Wave', finish: { body: '#56565c', sucker: '#f0501c', siphon: '#f0581c', eye: '#f07428', ground: '#f0d43c' } },
    { name: 'Osirian', finish: { body: '#f2f1ee', sucker: '#f0b41c', eye: '#e8a818', ground: '#2c2e34' } },
    { name: 'Laser Kraken', finish: { body: '#2c3484', sucker: '#38b8ec', siphon: '#ec5474', eye: '#ec5474', ground: '#ec4c6c' } },
    { name: 'Nautilus', finish: { body: '#2c3658', sucker: '#4c9cdc', siphon: '#ecb42c', eye: '#ecb42c', ground: '#ecb42c' } },
    { name: 'Patina', finish: { body: '#8c6450', sucker: '#a47c64', ground: '#6cbc9c', eye: '#5cac90' } },
  ],
// --- KrakenKap: Threadward v2
  kb098f7f0: [
    { name: 'Daisy', art: 'threadwarddaisy', finish: { body: '#5c5c60', thread: '#f0b81c', knot: '#f0f0ee', eye: '#f0c01c', pupil: '#28272b', button: '#222126', inset: '#222126', cross: '#f0f0ee', staple: '#f0c01c' } },
    { name: 'Basin', art: 'threadwardtide', finish: { body: '#1c3a50', thread: '#38c0ac', eye: '#4cb4e4', pupil: '#f0f4f4', button: '#3cc8b4', inset: '#2c8cc0', cross: '#7ce0d4', staple: '#2c9c94' } },
    { name: 'Muertos', art: 'threadwardpetals', finish: { body: '#f0eee8', thread: '#2c2a2e', eye: '#dc3034', pupil: '#28272b', button: '#f4702c', inset: '#f4702c', cross: '#f0c42c', staple: '#f0b428' } },
    { name: 'Hush', art: 'threadwarddrip', finish: { body: '#beb8b2', jaw: '#ecbc1c', thread: '#2470dc', eye: '#34343a', pupil: '#f0f0ee', button: '#37363a', cross: '#f0ece8', staple: '#f4f2f0' } },
    { name: 'Aschente', finish: { body: '#6c3cb0', jaw: '#f4b8a4', thread: '#f4c024', eye: '#f0ecf0', pupil: '#3c2460', button: '#f8d4c4', inset: '#f4ccb8', cross: '#f0a824', staple: '#f0c82c' } },
  ],
// --- Rubrehose: Lucy
  k5385fd72: [
    { name: 'The Lucy', finish: { body: '#26252b', face: '#f2ece6', glove: '#f2ede2', horn: '#a87c50', band: '#24887c' } },
    { name: 'Hodgeman', finish: { body: '#7040b8', face: '#8c68d0', glove: '#ece4c4', horn: '#2a2430', band: '#30b0a8' } },
    { name: 'EVA-02 (3/3)', finish: { body: '#dc3414', face: '#f4a440', eye: '#5cc048', glove: '#f0ecec', horn: '#28262a', tongue: '#5cc048', band: '#4cd450' } },
    { name: 'Curly Wurly', art: 'lucyred', finish: { body: '#d4dedc', face: '#e4ecdf', eye: '#2c3cb0', glove: '#1c84bc', gloveR: '#e4301c', horn: '#f0a434', mouth: '#c4ccc4', tongue: '#f0a4a4', band: '#e8d41c' } },
    { name: 'Sullivan', art: 'lucyfur', finish: { body: '#60c0d4', face: '#3c6474', eye: '#ece4d4', glove: '#64c4d8', horn: '#a87c64', tongue: '#e08c90', band: '#28262a' } },
  ],
// --- Rubrehose: Wolf with a Pearl Necklace
  kf76a1ea2: [
    { name: 'OG', finish: { body: flaked('#8c6c34', '#dcb868', 0.3), back: '#2c2e38', wolf: '#25242a', dress: '#f0b87c', scarf: '#d0c67c', mask: '#d4dce8' } },
    { name: 'Haringboned', art: 'pearlwolfoutline', finish: { body: '#f4bc14', back: '#3c9468', wolf: '#c42c6c', ear: '#b42c98', dress: '#ecd01c', pearl: '#f08030', scarf: '#9cc8e4' } },
    { name: 'Landlubber', finish: { body: '#dcdcd2', back: { c: ['#34b88c', '#2ca8b4', '#3c84dc'], mix: 'fade', axis: 'y' }, wolf: '#28262b', dress: '#3cc4bc', scarf: '#e4e0a4' } },
    { name: 'Starscape', art: 'pearlwolfstars', finish: { body: flaked('#25242e', '#5c78e0', 0.08), back: '#4c4cac', wolf: '#28262b', dress: '#333238', scarf: '#e8e4a8' } },
    { name: 'Sunrise', art: 'pearlwolfclouds', finish: { body: { c: ['#ff9450', '#ff8c50', '#fa6cbc'], mix: 'fade', axis: 'z' }, back: '#3c6ce4', wolf: '#28262b', mask: '#bcd0ec', dress: '#a4b82c', scarf: '#9c74cc', pearl: '#4c6cc4' } },
  ],
// --- Rubrehose: Loosette
  k3eafce0a: [
    { name: 'Towelie', art: 'loosettetowel', finish: { body: '#4878dc', face: '#5c94ec', eye: '#c8d4ec', cross: '#201f24', tongue: '#e8a0a4' } },
    { name: 'Checks over Stripes', finish: { body: '#7484a0', face: '#26252a', cheek: '#6c6c74', eye: '#aab4cc', cross: '#f03c60', mouth: '#8c94a8', tongue: '#f0304c' } },
    { name: 'Brain Food', art: 'loosettegore', finish: { body: '#b4c49c', face: '#98b89c', cheek: '#b888ac', eye: '#dce4c8', cross: '#a4e048', tongue: '#f4c4bc', lip: '#b43440' } },
    { name: 'Zoot Suit Riot', finish: { body: '#5c7c5c', face: '#c4e0c8', cheek: '#8870c0', eye: '#7c5058', cross: '#f4a8a8', mouth: '#1f1c2c', tongue: '#3c3468' } },
    { name: 'Devil’s Harvest', finish: { body: '#14a080', face: '#29282c', cheek: '#e4ece4', eye: '#2c1a1e', cross: '#f03428', mouth: '#1f1e20', tongue: '#a4dc3c' } },
  ],
// --- Zy.cap: Hogwig
  k4a9516de: [
    { name: 'Gryffindor', art: 'hogwiglion', finish: { body: '#a42c20', head: '#cc4824', disc: '#f4b488', brow: '#f4dc98', goggle: '#5c2a26', lens: { c: ['#4c9c7c', '#8cbc6c', '#d08c5c', '#4c7cb0'], mix: 'marble', scale: 2 }, frame: '#5c2a28', eye: '#ecb894', beak: '#b42024', ear: '#f4d4a4', scarf: '#8c2420' } },
    { name: 'Ravenclaw', art: 'hogwigraven', finish: { body: '#28508c', head: '#2c88cc', disc: '#58c4ec', brow: '#94e4d0', goggle: '#6c4434', lens: { c: ['#a8b45c', '#94ccac', '#d0cc84'], mix: 'marble', scale: 2 }, frame: '#28282e', eye: '#c4dcec', beak: '#24489c', ear: '#4cb4dc', scarf: '#44b8dc' } },
    { name: 'Slytherin', art: 'hogwigsnake', finish: { body: '#245848', head: '#2c9c38', disc: '#74dc60', brow: '#c0ec9c', goggle: '#28302e', lens: { c: ['#1c5c40', '#2c8c5c', '#24443c'], mix: 'marble', scale: 2 }, frame: '#28302e', eye: '#c8e8ec', beak: '#207c2c', ear: '#2c8c50', scarf: '#2c7c5c' } },
    { name: 'Hufflepuff', art: 'hogwigbadger', finish: { body: '#f0a424', head: '#f0a01c', disc: '#f8d858', brow: '#f8e060', goggle: '#2c3438', lens: { c: ['#e8a43c', '#f0c860', '#c88c44'], mix: 'marble', scale: 2 }, frame: '#30363a', eye: '#f2f2f0', beak: '#f0b020', ear: '#f4e4cc', scarf: '#f0eee8' } },
    { name: 'Dracula', art: 'hogwigcount', finish: { body: '#c03058', head: '#c8a4e0', disc: '#e8ecee', brow: '#dcbcec', goggle: '#5030a0', lens: { c: ['#3c2050', '#2c2c5c', '#6c2c5c'], mix: 'marble', scale: 2 }, frame: '#26242a', eye: '#f0eee8', beak: '#d02434', ear: '#d0ace4', scarf: { c: ['#8c74b8', '#9c8cc4', '#7454ac'], mix: 'marble' }, trim: '#dcb4ec' } },
  ],

  // --- Zy.cap: Lago the Fox
  k7aa2adfb: [
    { name: 'Waxen', finish: { body: '#ee6a2c', mask: '#f7b417', nose: '#3a2a26', claw: '#4c5560' } },
    { name: 'Limon', finish: { body: '#28469c', mask: '#dfe6ec', nose: '#ee5430', claw: '#6a4a40', ring: '#e07038' } },
    { name: 'Dragon Fruit', art: 'lagoseeds', finish: { body: '#e6335f', mask: '#76ae3a', muzzle: '#1f8f48', nose: '#1d1c20', claw: '#f4f2ee' } },
    { name: 'The New Hope', finish: { body: '#ea7236', mask: '#fbc4a0', muzzle: '#f8f4f0', inner: '#fbeae4', nose: '#26262b', band: '#2a2d34', zip: '#f0d158', foot: '#30333b' } },
    { name: 'Storm Trooper', finish: { body: '#f3f2ef', mask: '#7c828c', muzzle: '#f3f2ef', inner: '#26262b', nose: '#1d1c20', claw: '#6c727c', band: '#7c828c', zip: '#1d1c20', foot: '#7c828c' } },
  ],
  // --- Zy.cap: No Internet Dino
  ke2607280: [
    { name: 'Dark mode', finish: { body: '#33363c', frame: '#6c7686', screen: '#141418', dino: '#eceae6', knob: '#1d1c20', dial: '#f1efec', button: '#26262b', letter: '#eceae6', slot: '#eceae6', grille: '#8a929c' } },
    { name: 'Neon Yellow', finish: { body: '#2a2d30', screen: '#12272b', dino: '#e6ea1e', cactus: '#9cc832', knob: '#22241f', dial: '#d2d62a', button: '#d8dc22' } },
    { name: 'Mechanic', finish: { body: '#4a4e57', screen: '#26292e', dino: '#1cb4ee', cactus: '#4cbf80', cactus2: '#d2524e', ground: '#4f9f78', bird: '#e8c828', knob: '#f2643a', dial: '#f0522c', button: '#2cc878', letter: '#ffd82c', slot: '#ff7a38', grille: '#2492d8' } },
    { name: 'White Suit', finish: { body: '#dc2238', frame: '#2cb0d6', screen: '#f3f0ec', dino: '#e8202e', cactus: '#2cb0d6', ground: '#c8283c', knob: '#f4e6ea', dial: '#c01c34', button: '#e0202f', letter: '#3cbcdc', slot: '#3cbcdc', grille: '#3cbcdc' } },
    { name: 'Bento', art: 'dinosnow', finish: { body: '#3a92bc', frame: '#f6ab90', screen: '#1c2136', dino: '#f5ac94', cactus: '#8fc0d2', cactus2: '#dc4a34', ground: '#6b92a8', bird: '#3aa890', knob: '#1c2136', dial: '#1f9c8e', button: '#262b44', letter: '#f6ab90', slot: '#eceaf0', grille: '#c4dce8' } },
  ],
  // --- Atelier Rng: Devil Cat
  k42bc1576: [
    { name: 'Emerald', finish: { body: '#3f9479', line: '#1f5a4a', eye: '#1c1a1c' } },
    { name: 'Navy Blue', finish: { body: '#3a56a4', line: '#1c2a5c', eye: '#d6d8d4' } },
    { name: 'Blood v2', finish: { body: '#d63232', line: '#701418', eye: '#ea8a80' } },
    { name: 'Dandelion', finish: { body: '#f2c21c', line: '#a87408', eye: '#9a7416' } },
    { name: 'Coal', finish: { body: '#66666c', line: '#1c1c20', eye: '#8e8c78' } },
  ],
  // --- Atelier Rng: Cursed Goat
  k8a04d1d8: [
    { name: 'Moon Grey', finish: { body: '#a4a4a6', hole: '#2e2e32', eye: '#17171a', gem: '#2c2e30' } },
    { name: 'Bone', finish: { body: '#dcb768', hole: '#5c3c1a', eye: '#1d1c22', gem: '#2888e0' } },
    { name: 'Zombie', finish: { body: '#8fd23a', hole: '#2e5c1a', eye: '#da2c24', gem: '#5a6228' } },
    { name: 'Metal Starry Night', finish: { body: metal(['#3c78a8', '#7a62b0', '#2f8c9c']), hole: '#241c44', eye: '#4a7aa8', gem: '#a8aeac' } },
    { name: 'Burning', finish: { body: marble('#f4581c', '#f9a01c', '#ee3c18'), hole: '#8c1c10', eye: '#d8321c', gem: '#eea23c' } },
  ],
  // --- Atelier Rng: Lecoq
  k6da6288c: [
    { name: 'French White', finish: { body: '#f3f1ee', comb: '#dc2430', beak: '#e6b05c', mouth: '#8a4a24', eye: '#24449c' } },
    { name: 'French Blue', finish: { body: '#2a50d0', comb: '#e0282c', beak: '#e4ac58', mouth: '#8a4a24', eye: '#f1f0ee' } },
    { name: 'Bone v2', finish: { body: '#b58c48', comb: '#cfa764', beak: '#8a5a26', mouth: '#4a2c12', eye: '#1d1c20' } },
    { name: 'Garnet', finish: { body: '#a42f5c', comb: '#b83a68', beak: '#7c2038', mouth: '#3c0f1c', eye: '#26242a' } },
    { name: 'Sweet Candy', finish: { body: '#d878c4', tip: '#f4c426', comb: '#d67cc6', ring: '#f5cc24', wattle: '#f3c628', beak: '#52b8e2', mouth: '#1f5f86', eye: '#58c0e6', pupil: '#1d1c20' } },
  ],
  // --- KeyForge: Mayhem
  k7a80c62f: [
    { name: 'Nightshade', finish: { body: '#3b3568', plume: '#e4e8f8', rim: '#f2f3fb', skull: '#b9c2ea', hollow: '#1b1830' } },
    { name: 'Charon', finish: { body: '#3a3432', plume: '#5c5350', rim: '#564e4c', skull: '#c8cbd4', hollow: '#1a181c', eye: { c: '#5048ff', glow: '#4a40ff' } } },
    { name: 'Night Runner', finish: { body: '#26343f', plume: '#e42a68', rim: '#f0286c', skull: '#dc3068', hollow: '#1a222c' } },
    { name: 'White Widow', finish: { body: '#1c2a20', plume: '#58b834', rim: '#8ae838', skull: '#7cc848', hollow: '#141c16', eye: '#b8302c' } },
    { name: 'Ashen Skies', finish: { body: '#8c959a', plume: '#b8dcd8', rim: '#8cf0dc', skull: '#a4dcd4', hollow: '#3c484c' } },
  ],
  // --- KeyForge: Snakey
  k4c3d2741: [
    { name: 'Cyanara', finish: { body: '#92d0dc', snake: '#fbe6d8' } },
    { name: 'Sour Patch', finish: { body: flaked('#138a58', '#4cf0a0', 0.2), snake: '#fa3088' } },
    { name: 'Blue Malayan', finish: { body: '#2450a0', snake: '#fa8a2c' } },
    { name: 'Taro', finish: { body: '#2e2c34', snake: '#b48ada' } },
    { name: 'Master', finish: { body: '#c0b0ae', snake: '#7c6864' } },
  ],
  // --- KeyForge: Sabre
  k9a786869: [
    { name: 'Sahara', finish: { body: '#7c7690', mane: '#8a8298', face: '#bfa4b4', fang: '#e8d4da', hollow: '#484256' } },
    { name: 'Royal Slate', finish: { body: '#4a94d6', hollow: '#22588e' } },
    { name: 'Electric Orange Cream', art: 'sabrecream', finish: { body: '#e42c2c', mane: '#ec5450', face: '#f8c8cc', fang: '#fae8e6', hollow: '#a81c22' } },
    { name: 'Rising Sun', art: 'sabresun', finish: { body: '#f4f1ea', hollow: '#c4bcb0' } },
    { name: 'Volcanic', art: 'sabrelava', finish: { body: '#4a4244', hollow: '#201c1e' } },
  ],
  // --- PrimeCaps: Eggcelsior
  kc39e9211: [
    { name: 'OG', finish: { body: '#f3f1ee', face: '#fba91c', eye: '#fbf1dc' } },
    { name: 'Retro Suede', finish: { body: '#9c80cc', face: '#7c9ca4', eye: '#f08088', rim: '#a488d2', inside: '#c88494' } },
    { name: 'Ivory table', finish: { body: '#0e7c44', face: '#f3ece0', eye: '#1d1c20', inside: '#0b5a34' } },
    { name: 'Cozy love you- center', art: 'eggcelcozy', finish: { body: '#2a4684', face: '#e2b088', eye: '#f4efe6', rim: '#2450b4', inside: '#2c3040' } },
    { name: 'Blueberry Flan', finish: { body: flaked('#2c4c66', '#7ca4c0', 0.15), face: '#f6e8b8', eye: '#c8401c', inside: '#e8c040' } },
  ],
  // --- PrimeCaps: Winston
  kc1acca44: [
    { name: 'Soulrise', finish: { body: '#ea6cac', lip: '#e23a74', eye: '#1d1c20' } },
    { name: 'Rotaflyer', finish: { body: '#34343c', snout: '#868e9c', eye: '#c4d4e8', lid: '#5c626e', bead: '#26262c' } },
    { name: 'Psycho Killer', finish: { body: '#dcd4da', head: '#2a272e', snout: '#a49aac', lip: '#e8e0e6', eye: '#e03450', bead: '#26242a', throat: '#cfc6ce' } },
    { name: 'Dr. Pimple popper', art: 'winstonpits', finish: { body: '#d6ccd8', snout: '#f6f0f2', lip: '#efe6ec', throat: '#9c909e', eye: '#d85a30', lid: '#efe8ea', side: '#c4b8c8' } },
    { name: 'Toucan', art: 'winstontoucan', finish: { body: '#ea54b0', bill: '#1c8c8c', lip: '#f4b41c', eye: '#1c8c8c', lid: '#f6b81c', bead: '#f6b81c' } },
  ],

  // --- PrimeCaps: Nerdvana
  k3bd0bb87: [
    { name: 'Stall Scroller', finish: { body: '#6c6a5c', skin: '#7c7868', hood: '#68665a', frame: '#1c2230', tape: '#262a34', eye: '#f07cb0', tooth: '#f2e2cc', heart: '#f58cb4', hand: '#f2dcc4', mouth: '#2c2824' } },
    { name: 'Color Cake', art: 'nerdvanacake', finish: { body: { c: ['#6430b4', '#b4dc2c', '#f0eef2', '#28b8b4'], mix: 'marble', scale: 1.4 }, skin: '#eeecf0', hood: { c: ['#34b8b0', '#6430b4', '#b0dc2c', '#34b8b0'], mix: 'marble', scale: 1.4 }, frame: { c: ['#5c28b0', '#5c28b0', '#b0dc28'], mix: 'marble' }, tape: '#c0e42c', eye: '#16141a', tooth: '#f4f2f4', heart: '#5c2cb4', hand: '#17161b', mouth: '#7c7a86' } },
    { name: 'Thrillhouse', art: 'nerdvanamom', finish: { body: '#1b1c24', skin: '#f0ac18', hood: '#2458ac', frame: '#c81c24', eye: '#f6f2e8', third: '#f0ac18', tooth: '#f6f2e8', heart: '#d42028', hand: '#f0b01c', mouth: '#7c2c18' } },
    { name: 'Lawn Flamingo', finish: { body: '#ec3cac', skin: '#f07cc0', hood: '#f05cb4', frame: flaked('#0c7458', '#3cc89c', 0.2), tape: '#1c1c20', eye: '#f0c8d0', tooth: '#f6dce4', heart: flaked('#0c7050', '#4cd4a4', 0.3), hand: '#f49ccc', mouth: '#a02470' } },
    { name: 'Tree No Evil', finish: { body: '#5c5a62', skin: '#77757d', hood: '#8a8890', frame: clear('#2c2a30', 0.35), tape: '#a4a2aa', eye: { c: '#38e410', glow: '#38e410' }, tooth: '#a8a6ae', heart: { c: '#2cd810', glow: '#2cd810' }, hand: '#4a4850', mouth: '#1c1b20' } },
  ],

  // --- Ato Works: Wax Stamp
  k3154c4aa: [
    { name: 'Don’t Spill The Taro', art: 'waxstampboba', finish: { body: '#74d8f8', lid: '#b49cf0', logo: '#ecd82c' } },
    { name: 'Magenta Steel', finish: { body: flaked('#a8a8a8', '#dcdcdc', 0.25), lid: flaked('#bcbcbc', '#ececec', 0.25), drip: '#ec5c84', logo: '#ee6488' } },
    { name: 'Avoidance', finish: { body: '#fbfaf8', lid: '#c4141f', logo: '#e8e2dc' } },
    { name: 'Deadbeats', finish: { body: '#28282e', lid: '#b4b1b0', logo: '#17181b' } },
    { name: 'Pride', finish: { body: { c: ['#20242c', '#8c1c30', '#1c4878', '#1c3034'], mix: 'marble', scale: 1.2 }, lid: { c: ['#c0203c', '#7c2848', '#1c5c68', '#1c3860', '#243054'], mix: 'fade', axis: 'y' }, logo: '#f4f4f4' } },
  ],

  // --- Bogan Caps: Koala-Gare
  k403a6cff: [
    { name: 'Garbeige', finish: { body: '#dcd6ca', face: '#e4ded4', eye: '#f8f6f2', nose: '#17161a', tooth: '#f6f4f0', fur: '#cfc7b6', mouth: '#a49a8c' } },
    { name: 'Little Wing', finish: { body: { c: ['#a0288c', '#28b4bc'], mix: 'split' }, face: '#cc3cc0', eye: '#f6f2f4', nose: '#d03cc4', tooth: '#f6f4f4', fur: metal('#a8803c'), mouth: '#7c1c70' } },
    { name: 'Purple Haze', finish: { body: { c: ['#6c34ac', '#7c50c0'], mix: 'marble' }, face: { c: ['#6430ac', '#6a38b2', '#7048bc', '#7c60c8', '#88a8dc'], mix: 'marble', scale: 0.9 }, eye: '#f2f2f6', nose: '#5c1ca4', fur: '#6430a8', mouth: '#3c1c70' } },
    { name: 'Peep Show', finish: { body: clear('#34446c', 0.2), face: '#2c3a60', eye: '#fbfbfb', nose: '#1c2540', tooth: '#fafafa', fur: '#30406a', mouth: '#161d34' } },
    { name: 'Brain Food', art: 'koalagareblush', finish: { body: '#a8b46c', face: '#a4b268', eye: '#b4c07c', nose: '#a8b66c', tooth: '#b4bc80', fur: '#a0ac60', mouth: '#646c3c' } },
  ],

  // --- Bogan Caps: Old Mate
  kcfca1547: [
    { name: 'Brain Food*', art: 'oldmateblood', finish: { body: '#a4ac5c', hat: '#f08c88', brim: '#f0706c', hair: '#c4848c', eye: '#8a9c54', tooth: '#eee8da', mouth: '#4c1c1c', mole: '#6c2430' } },
    { name: 'Beetlesoup', art: 'oldmatecow', finish: { body: { c: ['#a4a860', '#f0eeee', '#f2f0f0', '#f2f0f0'], mix: 'fade', axis: 'z' }, hat: '#1a1a1d', brim: '#18181b', hair: '#8c9244', eye: '#c08c8c', tooth: '#ecd49c', mouth: '#7c7470', left: '#17161a', right: '#17161a' } },
    { name: 'Within Earshot', finish: { body: '#c08468', hat: '#d0141c', brim: '#cc1018', hair: '#ecd47c', eye: '#cc9078', tooth: '#fbf8f4', mouth: '#54241c', mole: '#c88870' } },
    { name: 'Beach Bum', finish: { body: { c: ['#b85c84', '#c4688c', '#a85c80'], mix: 'marble' }, hat: '#eceae6', brim: '#1c8c88', hair: '#6c2c94', eye: '#b4b43c', tooth: '#ccdc3c', mouth: '#4c1c34', mole: '#2c1c28', left: '#1c181e' } },
    { name: 'Superblue/ Cyanoacrylate', finish: { body: { c: ['#26262c', '#5c585c', '#948e8c'], mix: 'fade', axis: 'z' }, hat: '#eceaea', brim: '#1ca4b8', hair: '#1b1b1f', eye: '#7c7878', tooth: '#eeece8', mouth: '#1f1c20', mole: '#1e1c20' } },
  ],

  // --- Bogan Caps: Bludger
  kef1e1dea: [
    { name: 'OG', finish: { body: '#7cd0d4', hair: '#f49ce6', frame: { c: ['#a8481c', '#f0dca0', '#f4e8c0', '#d87c28'], mix: 'marble', scale: 1.3 }, tape: '#f4c4bc', eye: '#8cd4d4', tooth: '#dcecec', wart: '#e054e4', mouth: '#2c5c64' } },
    { name: 'Stay Frosty', art: 'bludgercandy', finish: { body: '#dce4dc', hair: '#e4eae4', frame: '#f4f2f2', tape: '#f6d8c0', eye: '#17171a', tooth: '#18181b', nose: '#f09448', mouth: '#a8b0ac' } },
    { name: 'Peep Show', finish: { body: clear('#44425c', 0.25), hair: '#eeeef0', frame: '#17181c', tape: '#f2f0e4', eye: '#c4ccdc', tooth: '#f4f4f2', wart: '#dcdce4', mouth: '#1c1b28' } },
    { name: 'Conjugal Perpes', finish: { body: { c: ['#b474e4', '#c484ec', '#a060d4'], mix: 'marble' }, frame: flaked('#dca428', '#fbe08c', 0.45), tape: '#e078c0', eye: '#e090d0', tooth: '#d894b0', mouth: '#54307c', lip: '#b87cd8' } },
    { name: 'Blinch', finish: { body: '#5cd81c', hair: '#108c20', frame: '#0c5c30', tape: '#a8cc8c', eye: '#b4e49c', tooth: '#dcecc8', wart: '#6c6c34', mouth: '#1c5c14', lip: '#9c4c8c' } },
  ],

  // --- Ato Works: Haiku
  k28d4139b: [
    { name: 'Avoidance', finish: { body: '#c01c2c', horn: '#d8e6e0', tusk: '#dce8e4', face: '#d8ccc8', eye: '#dc4450', hollow: '#5c0c18' } },
    { name: 'Don’t Spill The Taro', art: 'haikuboba', finish: { body: '#b89ce8', horn: '#d0b814', tusk: '#d4bc18', flower: '#4cccb8', eye: '#d0bcf4', hollow: '#5c4490' } },
    { name: 'Evil Eye', finish: { body: '#60b4e8', brow: '#eef2f4', horn: '#1c50b8', stub: '#1c1c22', tusk: '#1c54bc', face: '#78c0ec', robe: '#242428', flower: '#eeeeea', eye: '#a4dcf8', hollow: '#1c4c74' } },
    { name: 'Forged in Iron', finish: { body: '#444e5c', horn: '#cc7c30', stub: '#c09c50', tusk: '#cc8034', face: '#b8b4ac', flower: '#d09848', eye: '#6c7c90', hollow: '#13161c' } },
    { name: '“Letting Go”', finish: { body: '#38383c', horn: '#eeeae6', stub: '#c41c28', tusk: '#ece8e4', flower: '#ebe6e2', eye: '#646468', hollow: '#0e0e10' } },
  ],

  // --- Ato Works: Kai
  k1a0379fd: [
    { name: 'Magenta Steel', finish: { body: { c: ['#e4486c', '#c8c4c8', '#e05878'], mix: 'marble', scale: 1.4 }, face: flaked('#a8a8a8', '#f4f4f4', 0.45), eye: '#f05c80', horn: '#f05874', beard: flaked('#b8b8b8', '#f8f8f8', 0.45), mouth: '#58585c' } },
    { name: 'Pride', finish: { body: { c: ['#c42430', '#1c54a4', '#8ca420', '#1c8454'], mix: 'fade', axis: 'x' }, face: { c: ['#d02434', '#2458b4'], mix: 'split' }, eye: '#dcdce4', horn: '#eceaf0', mouth: '#501824', beard: { c: ['#c42438', '#3c74b8'], mix: 'split' } } },
    { name: 'Twinkle Pt.1', art: 'kaibaubles', finish: { body: { c: ['#2c5c48', '#3c7460', '#74a894'], mix: 'marble', scale: 1.6 }, face: '#7c5448', brow: flaked('#a08450', '#d8c08c', 0.25), eye: '#b8bcc0', horn: '#8c6050', mouth: '#38201c', beard: '#80584c' } },
    { name: 'Pumpkin Spice', art: 'kaispice', finish: { body: { c: ['#e0a860', '#ece4d8', '#d8c8b8', '#8c5040'], mix: 'marble', scale: 0.8 }, face: '#e4eeee', eye: '#b47c50', horn: '#cc9c80', tusk: '#6c3c28', mouth: '#a8b4b4' } },
    { name: '23k', finish: { body: { c: '#5c6880', flake: '#f0c870', density: 0.12 }, face: { c: '#5c6474', flake: '#f0d08c', density: 0.12 }, brow: flaked('#c4a888', '#f0dcb8', 0.35), eye: '#c4d8f4', horn: '#c8a884', mouth: '#23262f', beard: '#707c94' } },
  ],

  // --- Symbio Keys: Jormund
  ke5d12744: [
    { name: 'Dualsh[ ]t', finish: { body: '#50706c', tuft: '#56787a', face: '#5c7c78', crest: '#4c6864', horn: '#f8a414', prong: '#dc2820', eye: '#8c1418', lash: '#5cd4bc', plate: '#7c9490', bridge: '#2088c4', lip: '#92aca6', gum: '#1f2a2a', tooth: '#aabcb6' } },
    { name: 'Rose Winter', finish: { body: '#ecece8', tuft: '#f2f0ee', face: '#e8a890', crest: '#eca894', horn: '#f0b09c', prong: '#f4ece8', eye: '#4c6430', lash: '#f6f2ee', plate: '#cc3434', bridge: '#f4e2da', lip: '#e8ae9a', gum: '#344c28', tooth: '#f8f6f2' } },
    { name: 'Long Nian', finish: { body: '#ec5c5c', tuft: '#f0a020', face: '#e8a420', crest: '#74142c', horn: '#dca038', prong: '#e8b048', eye: '#8c1420', lash: '#f4d440', plate: '#d42c28', bridge: '#f0c02c', lip: '#dc2c1c', gum: '#8c1414', tooth: '#f4b428' } },
    { name: 'Greymonster', art: 'jormundstripes', finish: { body: '#4c5ca4', tuft: '#5468b0', face: '#7c8088', crest: '#e03c34', horn: metal('#8c9098'), prong: '#c4a49c', eye: '#48b4d8', lash: metal('#8c9098'), plate: '#f4a420', bridge: metal('#84888f'), lip: '#f49c18', gum: '#c42c24', tooth: '#f8f6f4' } },
    { name: 'Hyperfuse', finish: { body: { c: ['#a42c64', '#1cac94', '#28c4a8'], mix: 'fade', axis: 'z' }, tuft: '#28c0a4', face: '#5c9c98', crest: '#4ca09c', horn: '#dcd8cc', eye: '#1c7470', lash: '#c43470', plate: '#5cc4b4', bridge: '#dcd6cc', lip: '#d8d4ca', gum: '#2c3434', tooth: '#f4f2ea' } },
  ],

  // --- Symbio Keys: Mir
  k17342e9c: [
    { name: 'Cypher', finish: { body: '#1f2230', mane: '#23273a', face: '#e02c44', tuft: '#1c1f2c', mouth: '#6c1424', tooth: '#3cc4cc', disc: '#1c2c74', clip: '#24a4b4', ring: '#1b1f30', lens: '#dc3040', small: '#38b8c8', horn: '#e83850' } },
    { name: 'Lazurite One Off', finish: { body: '#2c74e4', mane: '#1c48c4', face: '#e8e6e2', tuft: '#1c48c4', mouth: '#8c8478', tooth: metal('#b89c50'), disc: metal('#c0a45c'), clip: '#f0c818', ring: '#1c54cc', lens: '#183c8c', small: '#eceef2', horn: metal('#c4ac68') } },
    { name: 'The Toro', art: 'mirgrintoro', finish: { body: '#6c5c58', mane: '#5c504e', face: '#a08c80', tuft: '#4c3c38', mouth: '#4c3c38', tooth: '#dce0e4', disc: '#ecdcac', clip: '#543028', ring: '#6c605e', lens: '#2c2c2c', small: '#e4e4e4', horn: '#5c342c' } },
    { name: 'Gateaux', finish: { body: '#ecd454', mane: '#74d0dc', face: '#f08cb8', tuft: '#f0d04c', mouth: '#5c2c34', tooth: '#f0c440', disc: '#6c3c40', clip: '#f494bc', ring: '#f4b4cc', lens: '#c88c1c', small: '#a88c5c', horn: '#f494b8' } },
    { name: 'Saint', finish: { body: '#cc1c20', mane: '#f0eeec', face: '#e87c44', tuft: '#f2f0ee', mouth: '#2c1c1c', tooth: '#f6f4f0', disc: '#3494a0', clip: '#eceaea', ring: '#2c98a4', lens: '#8c2c3c', small: '#eef0f0', horn: '#2c90a0' } },
  ],

  // --- Symbio Keys: Fenrir
  kc942ec2d: [
    { name: 'Jvara', finish: { body: metal('#a88430'), fringe: '#26221e', mask: '#d42c1c', patch: '#d8301c', brow: '#1c1a1c', eye: '#f0ece8', nose: '#d42c1c', bead: '#e03020', chest: metal('#a48434'), ear: metal('#b08c38') } },
    { name: 'Bad Santa', art: 'fenrironefrost', finish: { body: '#d01c24', mask: '#d8202a', brow: '#26262a', eye: '#f0f0f0', nose: '#2c2c30', bead: '#f2f2f4', chest: '#cc1c24' } },
    { name: 'Tannenbaum', finish: { body: { c: ['#0c4c48', '#14986c', '#0c6058'], mix: 'marble', scale: 1.4 }, fringe: '#0c6c50', mask: '#e8e4da', brow: '#e8e4da', eye: '#1c6c70', nose: metal('#b08c4c'), bead: metal('#b08c44'), chest: '#14946c', ear: metal('#b09054') } },
    { name: 'Ocean', finish: { body: '#2488d8', fringe: '#a0d4d0', mask: '#54565c', patch: '#a4d8d0', brow: '#4c4e54', eye: '#a8dcd4', nose: '#4c4e54', bead: '#a4d8d0', chest: '#54acd4', ear: '#2c90e0' } },
    { name: 'Olayf', finish: { body: { c: ['#a8d8ea', '#b8e0ee', '#c4c0d8'], mix: 'fade', axis: 'z' }, fringe: '#a4d0e0', mask: '#ebe8f0', brow: '#eceaf2', eye: '#1e1f24', nose: '#f05420', bead: '#1f2026', chest: '#b0dcec', ear: '#cfc8dc' } },
  ],

  // --- Bowbie: Sealbie
  k4e2bf56: [
    { name: '02 Sealbie', art: 'sealbiescribble', finish: { body: '#f4b8ac', glass: clear('#f8d4cc', 0.3), muzzle: '#fbe6de', tongue: '#d4203c', cheek: '#c4182c' } },
    { name: 'Sewing Tin Sealbie', art: 'sealbiestitch', finish: { body: '#2038c8', glass: clear('#5068e0', 0.4), muzzle: '#e8e6f2', tongue: '#f0a8b0', cheek: '#dce4a8' } },
    { name: 'Orange Boi Sealbie', art: 'sealbietabby', finish: { body: '#f0a070', glass: clear('#d8a488', 0.4), eye: '#4c4a20', muzzle: '#fbeee4', tongue: '#f4a8a0', cheek: '#f08c84' } },
    { name: '016 Sealbie', art: 'sealbieblue', finish: { body: '#a08c84', glass: clear('#c4b8b4', 0.4), muzzle: '#f4e4d8', tongue: '#d83848', cheek: '#f4b8b0' } },
    { name: 'Great Wave Toebean', art: 'sealbiespeck', finish: { body: '#eceef4', glass: clear('#ccd8f0', 0.4), eye: '#1c2c5c', muzzle: '#7ca4e4', tongue: '#f4a4b4', cheek: '#2c5cd0' } },
  ],
  // --- Bowbie: Toe Beans
  k31fe8318: [
    { name: 'Orange Boi Toebean', art: 'toebeancat', finish: { body: '#f0a274', glass: clear('#d8a890', 0.4), paw: '#fbeee6', bean: '#ec6c6c' } },
    { name: 'Great Wave Toebean', art: 'toebeankoi', finish: { body: clear('#18a4b8', 0.35), glass: clear('#7cd0dc', 0.5), paw: '#1c48b0', bean: WHITE } },
    { name: 'Love-a-Lot Toebean', art: 'toebeanheart', finish: { body: '#ec1c6c', glass: clear('#f870a8', 0.4), paw: '#fb9cc4', bean: '#f43c84' } },
    { name: 'Fruit Chew Toebean', art: 'toebeanfruit', finish: { body: '#f4eef2', glass: clear('#f4e4f0', 0.3), paw: '#5c20b4', bean: '#f4f0f8' } },
    { name: 'Lavender Toebean', art: 'toebeansprig', finish: { body: '#e6def0', glass: clear('#d4c4dc', 0.4), paw: '#3c2c54', bean: '#f6f2ec' } },
  ],
  // --- Bowbie: Blanks
  kdc4d16d7: [
    { name: 'Great Wave Blanks', art: 'blankswave', finish: { body: clear('#1890b8', 0.35), glass: clear('#8cd4e4', 0.5) } },
    { name: 'Sewing Tin Butter Babies(Scissors)', art: 'blanksscissors', finish: { body: clear('#2026cc', 0.3), glass: clear('#5c64f0', 0.4) } },
    { name: 'Sewing Tin Butter Babies(Heart)', art: 'blanksheart36', finish: { body: clear('#2a30d4', 0.3), glass: clear('#6c74f4', 0.4) } },
    { name: 'Jacky Bear(Purple)', art: 'blanksbear', finish: { body: clear('#e4e4e8', 0.25), glass: '#fafafc' } },
    { name: 'Doraemon', art: 'blanksbell', finish: { body: clear('#1450a4', 0.35), glass: clear('#5c9cdc', 0.5) } },
  ],
  // --- Keyzen: Vermillion
  k1eb0ae85: [
    { name: 'Dreambird', finish: { body: '#26367c', beak: '#fcc818', mask: '#2c2e3c', eye: '#fcc818', cheek: '#2c2e3c', spot: '#fcc818', line: '#1c1c28' } },
    { name: 'Falcon', finish: { body: '#ece6e0', crown: '#ecc4a4', brow: '#f4f0ec', beak: '#b0b4b8', mask: '#c4c6c8', eye: '#1c1a1c', cheek: '#9c8068', line: '#7c8084' } },
    { name: 'Olivia', finish: { body: '#f0d4c8', crown: '#f0b498', brow: '#343c38', beak: '#f4a888', mask: '#3c4440', eye: '#e8a890', cheek: '#38403c', spot: '#f0b498', line: '#a86450' } },
    { name: 'Dolch', finish: { body: '#8c8894', beak: '#74707c', mask: '#7c7884', eye: WHITE, spot: WHITE, line: '#4c4854' } },
    { name: 'Sin', art: 'vermillionsin', finish: { body: '#d83824', beak: '#dc4028', eye: '#e8dcd4', line: '#701c14' } },
  ],
  // --- Keyzen: Usami
  ka897a5b5: [
    { name: 'Tsukimi', art: 'usamimoon', finish: { body: '#1c2c48', horn: '#f0dc84', eye: WHITE, mouth: WHITE, bow: '#f0dc84', bean: '#f0dc84', blush: '#d8dcf4' } },
    { name: 'Totoro', art: 'usamitotoro', finish: { body: '#bcbcd8', eye: '#f4f4f6', pupil: '#34364c', mouth: '#34364c', bow: '#f4f4f6', horn: '#c8c8e0', bean: '#3c3e54', blush: '#eceaf6' } },
    { name: 'Soju', art: 'usamisoju', finish: { body: { c: '#74c43c', clear: 0.2, flake: '#d8f4a0', density: 0.06 }, ear: { c: '#88d450', clear: 0.4, flake: '#d8f4a0', density: 0.05 }, horn: '#a4e48c', eye: '#14403c', mouth: '#14403c', bow: '#80dc88', bean: '#84d868', blush: '#f0e0dc' } },
    { name: 'Cinnamoroll', art: 'usamicinna', finish: { body: '#f2f2f4', horn: '#4cc4ec', eye: '#3cc0ec', mouth: '#3cc0ec', bow: '#3cc0ec', bean: '#f4a49c', blush: '#f8a8a0' } },
    { name: 'Tiger V2', art: 'usamitiger', finish: { body: '#f47820', horn: '#fc9440', eye: '#1c1a20', mouth: WHITE, bow: flaked('#d84414', '#f8b040', 0.2), bean: WHITE, blush: '#fc9c60' } },
  ],
  // --- Keyzen: Yongsu V2
  kc26f7ff8: [
    { name: 'OG', finish: { body: '#bc7a48', tuft: '#f6e8e0', eye: '#28262a', glint: WHITE, nose: '#28262a', tongue: '#f8d0cc', cheek: '#f8d0cc' } },
    { name: 'Husky', art: 'yongsubrow', finish: { body: '#2a2422', face: '#f0eae8', eye: '#6cbce0', nose: '#1c1a1c', tongue: '#ec9ca0', cheek: '#ec9ca0', belly: '#f0eae8' } },
    { name: 'Melona M', finish: { body: '#b2e4b8', eye: '#f2f2fa', nose: '#dca88c' } },
    { name: 'Peachy', finish: { body: '#f6e6d2', tuft: '#ec9458', eye: '#e8583c', glint: '#fbe8dc', nose: '#e88c54' } },
    { name: 'Melona T', finish: { body: '#c0b0dc', eye: '#f6f4fa', nose: '#e8bc98' } },
  ],
  // --- rtg_caps_: LogJam
  kdbcb3bd7: [
    { name: 'Miami Night Light', finish: { body: { c: ['#34b4d4', '#58c8dc', '#5c80c4'], mix: 'marble', flake: '#a4ecf4', density: 0.12 }, log: '#fc6cac', core: '#48bcd4', ear: '#fc6cac' } },
    { name: 'Log O’ Gold', finish: { body: flaked('#0c6858', '#c8f0c8', 0.14), lip: '#f490b8', log: metal('#cc9430'), core: '#a87868' } },
    { name: 'Spring Bling', finish: { body: '#a8b820', lip: '#f4a0c4', log: '#5c4034', core: '#ac8c80' } },
    { name: 'Celebration', art: 'logjamcane', finish: { body: flaked('#187c3c', '#e8b83c', 0.18), log: '#f4f0ec', core: '#e02c24' } },
    { name: 'Mr. Banana Grabber', finish: { body: '#4c5460', log: '#fcd01c', core: '#4c5460' } },
  ],
  // --- rtg_caps_: Old Birdo
  keaecaf2c: [
    { name: 'Deluxe Blue', art: 'birdotongue', finish: { body: '#2c98ec', beak: '#ffdc34' } },
    { name: 'Gold', finish: { body: { c: ['#f4b024', '#fcc438'], mix: 'marble', flake: '#ffe080', density: 0.05 } } },
    { name: 'Pink Slime Edition', art: 'birdopink', finish: { body: marble('#c828a4', '#b41c94', '#d850b4'), rim: marble('#f4d8ec', '#d850b4', '#f8f0f4'), socket: '#b81c98', beak: '#c42ca0', under: '#c42ca0', wing: fade('z', '#f8ecf4', '#f0c8e4', '#c828a4') } },
    { name: 'Green Slime Edition', finish: { body: '#0c6c50', rim: marble('#e4f0e8', '#4c9c80', '#f0f4f0'), socket: '#0c6448', beak: { c: ['#f0f0ee', '#f0f0ee', '#a8ccc0'], mix: 'marble' }, wing: fade('z', '#f0f4f0', '#dcece4', '#0c6c50') } },
    { name: 'Mr. Banana Grabber', art: 'birdodots', finish: { body: '#4c4e54', rim: { c: ['#4c4e54', '#f0d020'], mix: 'fade', axis: 'z' }, socket: '#5c5e64', beak: '#6c727c', under: '#e8cc28', wing: fade('z', '#f0d020', '#f0d020', '#4c4e54') } },
  ],
  // --- rtg_caps_: Walter
  k1d7af084: [
    { name: 'Money Tree', finish: { body: { c: ['#b8e8bc', '#6cc470'], mix: 'marble', flake: '#2c5c30', density: 0.12 }, brow: metal('#e0a02c'), eye: WHITE, nose: flaked('#349c40', '#1c4c24', 0.25), crease: '#2c7c38' } },
    { name: 'Fresh Flowers', finish: { body: flaked('#f490a8', '#fbdce4', 0.08), brow: '#f05860', eye: '#f4ecdc', crease: '#d05c74' } },
    { name: 'Old Money', finish: { body: { c: ['#7c5438', '#5c8c78', '#6c4c34', '#7cb4a0'], mix: 'marble', metal: true }, brow: { c: ['#7c5438', '#58806c'], mix: 'marble', metal: true }, nose: metal('#9c6c48'), eye: metal('#6c4830'), crease: '#3c5c50' } },
    { name: 'Couch Naps', finish: { body: { c: '#1c64b0', clear: 0.2, flake: '#7cc4f0', density: 0.12 }, brow: '#2c5498', eye: metal('#7c9cc0'), nose: { c: '#2070bc', flake: '#7cc4f0', density: 0.1 }, stache: '#b4c0cc', crease: '#103c74' } },
    { name: 'Galactic Cookies and Cream', art: 'waltercream', finish: { body: '#2a2a2e', brow: '#cce0ec', eye: metal('#8cb0c4'), nose: '#c4dcec' } },
  ],
  // --- Unknown Keycaps: Poser “BrainHead”
  kb0014793: [
    { name: 'OGE', finish: { body: '#c4c0ac', hat: '#fc3c84', brim: clear('#f470a0', 0.35), glass: '#98d4dc', stache: '#f4f2ee', hand: '#bcb8a0', sleeve: '#7458a4', tongue: '#fc4c8c' } },
    { name: 'Sirika', finish: { body: '#dce0e0', hat: '#f8d828', brim: clear('#f4e478', 0.35), glass: '#fcdc1c', stache: '#f0eab0', hand: '#b8c8e0', sleeve: '#22283c', tongue: '#fcdc3c' } },
    { name: 'Lazer', finish: { body: '#ec2c2c', hat: '#bcc8c4', brim: clear('#dcd4d0', 0.35), glass: '#dcf0ec', stache: '#3c2c8c', hand: '#ec3434', sleeve: '#a4ccd4', tongue: '#d4ece8' } },
    { name: 'BabyCoppr', finish: { body: '#9c7450', hat: '#d8705c', brim: clear('#dc8470', 0.35), glass: '#e4ecf6', stache: '#5c3c28', hand: '#a47c5c', sleeve: '#6c4c30', tongue: '#ecf0f8', collar: '#d0604c' } },
    { name: 'Vapouware', finish: { body: '#c0c0dc', hat: '#74cce4', brim: clear('#a8dcec', 0.4), glass: '#c8c4e8', stache: '#6058a8', hand: '#c4c0e0', sleeve: '#bcb8dc', tongue: '#fc58b4', collar: '#58c4dc' } },
  ],
  // --- Unknown Keycaps: Stoner “PlainHead”
  k2726f8af: [
    { name: 'Louv', art: 'plainheadpetals', finish: { body: clear('#ecb0b0', 0.3), top: '#f4e4e0', face: '#f0dcd6', lid: '#f4a4a4', ring: '#f04c80', stache: '#e08c98', smoke: '#f45c8c', hand: '#f2ece4', sleeve: '#f0a0a0', base: '#d83c70' } },
    { name: 'FourTwenty', art: 'plainhead420', finish: { body: '#5c5474', face: '#6cb47c', glass: '#5ca86c', eye: '#f43c80', pupil: '#f43c80', lid: '#4c8c5c', ring: '#f0e8c0', stache: '#5c4c78', smoke: '#f43c80', hand: '#9cd0a0', sleeve: '#64ac74', collar: '#ece4a8' } },
    { name: 'Muertos', art: 'plainheadsun', finish: { body: '#f46c1c', top: '#fcb814', face: '#f0ece4', glass: '#26262a', lid: '#4c5054', ring: '#f43cac', stache: '#fcb01c', smoke: '#f4541c', hand: '#f0ece0', sleeve: '#6c3c94', collar: '#f43ca4', base: '#1c94a0' } },
    { name: 'Symbiote', art: 'plainheadcross', finish: { body: clear('#8c5c8c', 0.25), top: '#84587c', face: '#ecd4dc', lid: '#d8bccc', ring: '#f0505c', stache: '#a890a4', smoke: '#f4506c', hand: '#ecdfe4', sleeve: '#e4ccd8', collar: '#d83c5c' } },
    { name: 'VaporWef', art: 'plainheadvapor', finish: { body: clear('#7c64b8', 0.25), top: '#7ccce8', face: '#8c8cd4', glass: '#8488d0', eye: '#24202c', lid: '#6c50bc', ring: '#f8306c', stache: '#6c4cb0', smoke: '#f8306c', hand: '#f2eef6', sleeve: '#dccdf0', collar: '#8cd0ec', base: '#5c489c' } },
  ],

  // --- Unknown Keycaps: Stoner “BrainDead”
  kfc250e75: [
    { name: 'Nintendo', art: 'braindeadword', finish: { body: '#8c8a8e', slab: '#a6a4a8', brain: { c: ['#d42c8c', '#f060b0', '#b81c74'], mix: 'marble' }, face: '#c0bec0', glass: '#b4b2b6', lid: '#9c9a9e', eye: '#d8d6d8', ring: '#e0388c', stache: '#6c6a70', hand: '#d4d2d4', sleeve: '#4c4a50', base: '#c02c78', collar: '#d43c8c' } },
    { name: 'Muertos', art: 'braindeadcross', finish: { body: '#203434', slab: '#2c4040', brain: { c: ['#f8b41c', '#fcd038', '#f49c10'], mix: 'marble' }, face: '#dcdcc4', glass: '#26282c', lid: '#5c6064', eye: '#d0d4b0', ring: '#f03ca0', smoke: '#f47820', stache: '#f8ac1c', hand: '#f0eedc', sleeve: '#28b4c4', base: '#f42c94', collar: '#5c3c84' } },
    { name: 'VaporWef', art: 'braindeadwave', finish: { body: '#6c5cc0', slab: '#8c84d4', brain: { c: ['#f47c9c', '#f8b0c0', '#ec5c88'], mix: 'marble' }, face: '#8c84d4', glass: '#7c70cc', lid: '#5c48b0', eye: '#e4e0ec', ring: '#f02c58', stache: '#5c40b0', hand: '#f0ece8', sleeve: '#cfc4e8', base: '#5c4cb4', collar: '#78bcdc' } },
    { name: 'FourTwenty', art: 'braindeadleaf', finish: { body: '#3c3c4c', slab: '#74a484', brain: { c: ['#f0508c', '#f898b8', '#e03878'], mix: 'marble' }, face: '#5cac70', glass: '#3c8450', lid: '#4c9460', eye: '#f0eca0', ring: '#ece070', smoke: '#f03c80', stache: '#3c7c4c', hand: '#a4e0ac', sleeve: '#585468', base: '#3c3c4c', collar: '#c4d884' } },
    { name: 'Obliv', art: 'braindeadtomb', finish: { body: '#98cc20', slab: '#f0b01c', brain: { c: ['#c4c8cc', '#e8eaec', '#a4a8ac'], mix: 'marble' }, face: '#b4b8b4', glass: '#5c6064', lid: '#54585c', eye: '#ec3c1c', ring: '#c0b4ec', smoke: '#3c9ce0', stache: '#98e020', hand: '#e8e4d0', sleeve: '#6c7074', base: '#4c5054', collar: '#e0981c' } },
  ],
  // --- Backward Caps: Oh Face
  kaaae632: [
    { name: 'Sanchez Swirl', finish: { body: { c: ['#c81428', '#2a1a20', '#d82034', '#1c1418'], mix: 'marble' }, eye: '#30342c', mouth: '#7c1020' } },
    { name: 'Miami Sunny Side Up', finish: { body: '#f020b4', eye: '#f08418', mouth: '#d4149c' } },
    { name: 'A cap named git', finish: { body: flaked('#7484bc', '#b4c8f0', 0.06), eye: { c: '#20301c', flake: '#5c8c30', density: 0.2 }, mouth: '#2c3454' } },
    { name: 'Terminal Starfield', finish: { body: { c: ['#1c4870', '#1c5458', '#787444'], mix: 'fade', axis: 'z', flake: '#f0f4e8', density: 0.04 }, eye: '#a4d820', mouth: '#14282c' } },
    { name: 'Fall Of Rome', finish: { body: { c: ['#d8d4cc', '#48464a', '#ece8e0', '#8c8a88'], mix: 'marble' }, eye: '#f2efe8', mouth: '#34323a' } },
  ],
  // --- Backward Caps: Mehphisto
  k19ac747c: [
    { name: 'Gilded Friar', finish: { body: metal(['#c4a870', '#dcc490', '#a08450']), horn: metal('#8c8478'), eye: '#a01c34', stache: '#8c8474' } },
    { name: 'Grape Blast II', finish: { body: clear('#5428c0', 0.25), horn: clear('#b8a8ec', 0.3), eye: '#1e1430', stache: '#9c88e4' } },
    { name: 'Donkey Sauce', finish: { body: { c: ['#40302c', '#6c3428', '#2c2c28'], mix: 'marble' }, horn: '#fcf0a8', eye: '#20262a', stache: '#a86c34', beard: '#ecc8a8' } },
    { name: 'Jade’Or', finish: { body: clear('#3cc074', 0.25), horn: '#f8e8ac', eye: '#dcf4e8', stache: '#58d08c', beard: '#d8f0dc' } },
    { name: 'Jungle seed', finish: { body: { c: ['#1c5c6c', '#38685c', '#284858'], mix: 'marble' }, horn: '#a4a898', eye: '#f4886c', pupil: '#b84c3c', stache: '#8cb0b8' } },
  ],
  // --- Rath: Doodle
  k22fb56ff: [
    { name: 'OG V2', finish: { body: '#c49c7c', tongue: '#f4a0c0' } },
    { name: 'Penny V2', finish: { body: '#f6f4f2', tongue: '#f8b4d0' } },
    { name: 'Ollie V2', finish: { body: '#a0b8d8', tongue: '#f8a0bc' } },
    { name: 'Brownie V2', finish: { body: '#644c42', tongue: '#f8a0c0' } },
    { name: 'Carbon V2', finish: { body: '#34505f', eye: '#f0901c', nose: '#f08c14', tongue: '#d4ccb4' } },
  ],
  // --- CozCaps: Robear
  k41fee59c: [
    { name: 'Magmatic', finish: { body: '#e08064', brow: '#d8b060', left: '#d81c30', right: '#c89c50', patch: '#d8203c', thorn: '#d8a868', pin: '#cc9c50', fang: '#f0ece8', chunk: '#f89020' } },
    { name: 'Verdant Volt', finish: { body: '#b0b850', brow: '#90d4b0', left: '#20a464', right: '#7cb094', patch: '#c0c868', thorn: '#1c9c6c', pin: '#18a870', fang: '#f0f0ec', chunk: '#f0dc20' } },
    { name: 'Dark Troubles', finish: { body: '#4c4450', brow: '#dce8f4', left: '#9038c0', right: '#90ec90', patch: '#c4d4e8', thorn: '#8c30c0', pin: '#9438c4', fang: '#a8e498', chunk: '#5c4468' } },
    { name: 'Prime', finish: { body: '#6c6468', brow: '#c8c8d0', left: '#2848a8', right: '#a4a4ac', patch: '#3060b0', thorn: '#2c54a8', pin: '#c0c0c8', fang: '#c8c8cc', chunk: '#5cf048' } },
    { name: 'Purple Steel', finish: { body: '#a8aab4', left: '#a8aab4', right: '#8c3cd8', fang: '#6c34bc' } },
  ],
  // --- CozCaps: No Escape
  k45ff2958: [
    { name: 'Golden Snitch', finish: { body: { c: '#c89c40', flake: '#8c6420', density: 0.15 }, pit: '#2c2018', hand: '#a47c34', joint: '#3c2c1c' } },
    { name: 'Red', finish: { body: '#d428a0', lid: '#ec64c8', pit: '#b42088', hand: '#f088d8', joint: '#f890dc' } },
    { name: 'Forest', finish: { body: '#48c02c', lid: '#5cd838', pit: '#2c8c1c', joint: '#a4f484' } },
    { name: 'Green Algae', finish: { body: { c: ['#1c34ac', '#2450c0', '#34b888'], mix: 'fade', axis: 'z' }, lid: '#8cf01c', pit: '#58b014', hand: '#b4f04c', joint: '#84b4f8' } },
    { name: 'Stormtrooper', finish: { body: '#d8ecf4', lid: '#e0f4fc', pit: '#44586c', joint: '#b4d4e4', band: '#1c2430' } },
  ],
  // --- CozCaps: Skull Blank
  k619f33f1: [
    { name: 'Just So Grey', finish: { body: '#363a48', skirt: '#8494a0', skull: '#f47420', hole: '#a83c0c' } },
    { name: 'Not So Marb', finish: { body: '#8c30a0', skirt: '#8c98a4', skull: '#f860b0', hole: '#b42c78' } },
    { name: 'R5D', finish: { body: '#2c2c30', skull: '#2cb4cc', hole: '#14687c' } },
    { name: 'Royal Aer', finish: { body: '#24287c', skull: '#f4c440', hole: '#8c5c14' } },
    { name: 'Copper', finish: { body: flaked('#dc8450', '#f0b080', 0.08), skull: '#c87048', hole: '#6c3420' } },
  ],
  // --- Inkblot Caps: Manic Jack V2
  ke3c7ca84: [
    { name: 'Neon', art: 'jack2neon', finish: { body: '#26262a', brow: '#48f078', eye: '#26262a', pupil: '#48f078', nose: '#48f078', lip: '#48f078', tooth: '#2c2c30', gap: '#48f078', tie: '#48f078', collar: '#48f078' } },
    { name: 'Lemon', finish: { body: '#f4e02c', brow: '#f8b41c', eye: '#f8f0d8', pupil: '#f8b41c', nose: '#f8ac18', lip: '#f8b41c', tie: '#fcc434', collar: '#fcc434' } },
    { name: 'Grape', finish: { body: '#a48ccc', brow: '#34348c', pupil: '#34388c', nose: '#34348c', lip: '#2c2c84', tie: '#4848a4', collar: '#40409c' } },
    { name: 'Apple', finish: { body: '#94d82c', brow: '#1c9438', pupil: '#1c9c40', nose: '#1c9438', lip: '#1c8c34', tie: '#28b04c', collar: '#28b04c' } },
    { name: 'Blueberry', finish: { body: '#24b0f0', brow: '#1490dc', pupil: '#1c9ce8', nose: '#1490dc', lip: '#0c84d0', tie: '#1c9cf0', collar: '#1c9cf0' } },
  ],
  // --- Inkblot Caps: Stalker V2
  k85571a1: [
    { name: 'Striker', art: 'stalkerstriker', finish: { body: '#2440b4', pit: '#16182c' } },
    { name: 'Handarbeige', art: 'stalkerrainbow', finish: { body: '#ecead0', pit: '#19181c' } },
    { name: 'Don’t Blink', art: 'stalkereyes', finish: { body: '#d85464', pit: '#19161a' } },
    { name: 'Grave', art: 'stalkergrave', finish: { body: '#cac6ca', pit: '#1c1b1f' } },
    { name: 'Susuwatari', art: 'stalkersoot', finish: { body: { c: '#4a4c50', matte: true }, pit: { c: '#38383c', matte: true } } },
    { name: 'Arcade', art: 'stalkerarcade', finish: { body: '#0c0b14', pit: '#0e0d1c' } },
  ],
  // --- Inkblot Caps: Manic Jack
  kd47cb3c4: [
    { name: 'Beige', finish: { body: '#d0c4a0' } },
    { name: 'Olivia Light', finish: { body: '#f0a48c' } },
    { name: 'Olivia Dark', finish: { body: '#242226', brow: '#f4b49c', pupil: '#f4b49c', nose: '#f4b49c', lip: '#f4b49c', tie: '#f4b49c', collar: '#f4b49c' } },
    { name: 'Snowman', art: 'jack1blush', finish: { body: '#f0ece0', nose: '#d86c34', tie: '#dc2c30', collar: '#f0ece0' } },
    { name: 'No Face', art: 'jack1mauve', finish: { body: '#f4ecd8', brow: '#c888ac', nose: '#cc8cac' } },
  ],
  // --- Rath: Teenroot
  k6b490b22: [
    { name: 'OG', art: 'teenrootmoss', finish: { body: '#7c5438' } },
    { name: 'GMK Red Samurai', art: 'teenrootstraw', finish: { body: '#b41c2c', tooth: '#f0e4a4' } },
    { name: 'GMK Deku V2', art: 'teenrootmask', finish: { body: '#54c8ac', eye: '#f4f0ec', mouth: '#2c7464' } },
    { name: 'Super Saiyan V2', art: 'teenrootgold', finish: { body: '#dcd0b4', eye: '#4c9c9c', mouth: '#a89c88', tooth: '#e8e6ea' } },
    { name: 'GMK Pink on Navy V2', finish: { body: '#3c68ac', eye: '#f474b8', mouth: '#1c3468', tooth: '#dcecf0' } },
  ],

  // --- Rath: Leaf
  k24d43f04: [
    { name: 'OG', finish: { body: metal('#6b4632', '#c08a5c', 0.12), leaf: metal('#1fae86') } },
    { name: 'Psychedelic Rasta Party', finish: { body: { c: ['#e62a30', '#2ef076', '#26301c', '#e2ea50', '#2c1e1c'], mix: 'marble', scale: 0.8 }, leaf: metal('#8f9a58') } },
    { name: 'Tiger King', art: 'leaftiger', finish: { body: '#f4f1ec', leaf: '#4a4a4e' } },
    { name: 'Splash of Aqua', finish: { body: { c: ['#3fc79c', '#a6ead0', '#eef8ec'], mix: 'marble', scale: 0.7 }, leaf: fade('x', '#4ccaa4', '#6fd8b6', '#eef2dc', '#f2f2e0') } },
    { name: 'GMK Pharaoh', finish: { body: { c: ['#1c1a18', '#2a2620', '#9c8a48', '#c0ac5e'], mix: 'fade', axis: 'z', metal: true }, leaf: metal('#b8a45a') } },
  ],
  // --- Rath: Plague Doctor
  k3c436cad: [
    { name: 'Carbon', finish: { body: '#34465a', mask: '#f0eee4', lens: '#e8a024' } },
    { name: 'White on Black', finish: { body: '#26252a', mask: '#f3f1f2', lens: '#1a191e' } },
    { name: 'Gold V2', finish: { body: '#2a211e', mask: metal('#d8962c'), lens: '#17161a' } },
    { name: 'Grayscale V3', finish: { body: '#7c7e84', mask: '#c6c6ca', lens: '#17161a' } },
    { name: 'Taro V3', finish: { body: '#23222a', mask: '#8f8ee0', lens: '#f0e61c' } },
  ],
  // --- SM caps: SM X GSK - Shi
  ke845a814: [
    { name: 'Rising Sun', finish: { body: '#f2f0ea', iris: '#f0b81c', ring: '#f0b81c', nose: '#d8322c', horn: '#6e6232', fang: '#d8322c', face: '#f8eee6', flap: '#f0b41c', trim: '#d8322c', robe: '#6e6232' } },
    { name: 'Zero Two', finish: { body: '#e03a34', ring: '#f2f0ec', iris: '#f07848', nose: '#e8703c', face: '#f4ece8', eye: '#4cc07c', flap: '#ee7a4c', trim: '#d83430', robe: '#c8ccd0' } },
    { name: 'Analog Dreams', art: 'shidreams', finish: { body: '#eda0d8', ring: '#f2d6a0', iris: '#f2cf9c', spark: '#f4e8a4', nose: '#9648c4', horn: '#7fdccc', face: '#f4ebea', eye: '#74bcb4', flap: '#84dccc', trim: '#e88ed0', robe: '#7a3aa4' } },
    { name: 'Hyper', art: 'shihyper', finish: { body: '#22b2c2', iris: '#5e3490', spark: '#eef2f4', nose: '#6e645c', horn: '#f0eee8', face: '#f0eeee', eye: '#5e3a8c', trim: '#1e9fb2', robe: '#7e3ea6' } },
    { name: 'Honey', art: 'shihoney', finish: { body: '#eab41c', iris: '#5a3420', nose: '#4e3424', horn: '#3a8ed8', face: '#f6dcd4', eye: '#2c1c1a', flap: '#c4ccd8', trim: '#4a90d4', robe: '#5c3c24' } },
  ],
  // --- SM caps: Bang Bang
  k165f674b: [
    { name: 'Violet (light)', art: 'bangbangbrow', finish: { body: '#8450b4', skull: '#f0ebe0', hat: '#5cc84c' } },
    { name: 'Rainbow', art: 'bangbangrainbow', finish: { body: '#2c2a30', skull: '#f2f0ee', hat: '#ee8ca0' } },
    { name: 'The Mask', finish: { body: '#f8702c', skull: '#2f9a50', tooth: '#f2f0e8', hat: '#26242a' } },
    { name: 'Analog Dreams', art: 'bangbangdreams', finish: { body: '#ec9ad8', lock: '#7cdcdc', skull: '#e2dcdc', socket: '#2c1838', hat: '#e6dccc', badge: '#76d8d6' } },
    { name: 'Tiffany', finish: { body: '#3cc0a4', skull: '#f0ebe2', socket: '#2fae90', hat: '#8a3cc0' } },
  ],
  // --- SM caps: SM X GSK - Lion dance V1.5
  k4f5f8069: [
    { name: 'Red Lion', finish: { body: '#dc2430', ring: '#f2b81c', nose: '#f4f2ee', gem: '#5a5030', curl: '#f4c020', lip: '#6a6034', nail: '#dc2a30', robe: '#8c1a20' } },
    { name: 'Green Lion', finish: { body: '#1f6a48', ring: '#f2b81c', nose: '#d8322c', gem: '#d8322c', stone: '#e8e4d8', curl: '#f2c41c', lip: '#5a5a30', nail: '#d8322c', robe: '#2a2a2c' } },
    { name: 'Analog Dreams', finish: { body: '#ee9cd8', ring: '#f0dcd8', pupil: '#6cc8c0', nose: '#8a40bc', gem: '#f0d890', stone: '#6cd4cc', fang: '#f0e08c', curl: '#e88cd0', lip: '#7e38b0', paw: '#8cdcd0', nail: '#f0dc88' } },
    { name: 'Honey', art: 'dancehoney', finish: { body: '#ecb81c', ring: '#f2eee8', pupil: '#3a2018', nose: '#4a2c20', gem: '#4a2c20', stone: '#3a90dc', curl: '#8e9aa8', lip: '#ecb81c', paw: '#ecb81c', nail: '#a4b0c0', robe: '#5a3824' } },
    { name: 'Doraemon', art: 'dancedora', finish: { body: '#46a8dc', ring: '#f4f2ee', nose: '#2f7cc4', gem: '#3a8ed0', stone: '#e8dc28', fang: '#3a86cc', face: '#f4f2f0', curl: '#8c1c2c', lip: '#e4d420', nail: '#4a9ad8', robe: '#3a7cc8' } },
  ],
  // --- 404Artisans: ELI
  kba3e20a: [
    { name: 'OG', finish: { body: '#eeeef0', face: '#33343c', ear: '#cc2434', eye: '#f2f0ee', pad: '#f2f0ee' } },
    { name: 'PInk Bean', art: 'elipatch', finish: { body: '#e886a0', face: '#ec8ca4', ear: '#6a44a0', pad: '#b01c3c', chest: '#f6f2f2' } },
    { name: 'Witch', finish: { body: '#ecedf4', face: '#46347c', ear: '#c89a4c', eye: '#c89a4c', pad: '#c89a4c' } },
    { name: 'Pikachu', art: 'elipika', finish: { body: '#f8c41c', face: '#fbca22', nose: '#1d1a1c', pad: '#f4f0e4' } },
    { name: 'Eren', art: 'elistripes', finish: { body: '#2a2c2c', face: '#eeb48e', eye: '#12605a' } },
  ],
  // --- 404Artisans: INKM
  k41d59108: [
    { name: 'INUKUMA', finish: { body: '#26364e', muzzle: '#e8bc9e', eye: '#eceef2' } },
    { name: 'Pikachu', art: 'inkmpika', finish: { body: '#f4da4c', brow: '#2a2624' } },
    { name: 'God Killer', art: 'inkmgod', finish: { body: '#ddd6c4', muzzle: '#4c3630', brow: '#2a2624' } },
    { name: 'Derp-raemon', art: 'inkmderp', finish: { body: '#2a8ae0', muzzle: '#eef0f4', nose: '#d42a34', eye: '#f2f0ee' } },
    { name: 'Wade', art: 'inkmwade', finish: { body: '#c4262c', nose: '#c4262c', eye: '#f4f2f0', lid: '#26222a' } },
  ],
  // --- 404Artisans: #094
  k7ff111d9: [
    { name: 'OG', finish: { body: '#70469a', eye: '#c43a34' } },
    { name: "Will-O'-Wisp", finish: { body: '#f48a24', eye: '#e8eaf0', tongue: '#2a2a38' } },
    { name: 'Pikachu', art: 'g094pika', finish: { body: '#f6cc14', eye: '#26242a', pupil: '#c8c8d0', mouth: '#5a3414', tongue: '#ee8eb0' } },
    { name: 'Neo', finish: { body: '#a09890', eye: '#d0607c', tongue: '#8accba' } },
    { name: 'Deep Dive', finish: { body: '#2c3866', eye: '#f0ece4', tooth: '#7edcd4', tongue: '#5a8c8c' } },
  ],
  // --- Dalifu Caps: Frank v2
  k84852284: [
    { name: 'To Be (OG)', finish: { body: '#66b03c', hair: '#322a3c', clamp: metal('#dc7a24'), base: '#2a2432' } },
    { name: 'Muchachos', art: 'frank2mucha', finish: { body: '#d89a80', hair: '#26222a', clamp: metal('#e07a28'), base: '#f0ece0' } },
    { name: 'Shades of Grey', finish: { body: '#b4a8a4', clamp: '#d8bca4' } },
    { name: 'Creepy Crawlers', finish: { body: '#2cc43c', hair: '#ece9e4', clamp: '#f0482a', base: '#8a3a9c' } },
    { name: 'Blue Screams of Disappointment', art: 'frank2blue', finish: { body: '#d8d6c4', clamp: '#1c50c0', eye: '#1c50b8' } },
  ],

  // --- Dalifu Caps: Martian King
  k112113ec: [
    { name: 'Blood Rush (OG)', finish: { body: '#3f5c24', brain: '#c23a30', face: '#7fc23c', eye: '#f1ead6', nose: '#5a8428', lip: '#a83428', tooth: '#f0e8d2', frill: '#c4382c' } },
    { name: 'Cipher “FU”', finish: { body: '#2f3036', brain: '#3fbc9c', face: '#4cc8aa', eye: '#8c5cb8', nose: '#2c8c78', lip: '#3cae94', tooth: '#a878cc', frill: '#3cb498' } },
    { name: 'Fast Food Fridays', art: 'martianburger', finish: { body: '#f0c414', brain: '#8e3b2a', face: '#efebe4', eye: '#e9e7e2', nose: '#d42a24', lip: '#cc3428', tooth: '#f6f2e6', frill: '#efb41c' } },
    { name: 'Blue 1 1 Blue', art: 'martiancollar', finish: { body: '#a4d2d6', brain: '#2462b8', face: '#f1efec', eye: '#f4f3f0', nose: '#d82a2e', lip: '#e0484a', tooth: '#fbf8f2', frill: '#26262b' } },
    { name: 'Porcelain’d', art: 'martianscales', finish: { body: '#28407c', brain: '#3f66ac', face: '#cdd8ea', eye: '#f2f3f5', nose: '#33528e', lip: '#a9bbdc', tooth: '#f0f0ec', frill: '#e6eaf0' } },
  ],
  // --- Dalifu Caps: Carol
  k58017f1e: [
    { name: 'Rumpus (OG)', finish: { body: { c: ['#c08a2c', '#7a4a22'], mix: 'marble' }, muzzle: '#f1e6d0', nose: '#dda08c', eye: '#e6cf34', lid: '#8a5a28', horn: '#6a4034', mouth: '#7e2c40', beard: '#cc9434', paw: '#6a4430', claw: '#2e2220' } },
    { name: 'Eat Trash', art: 'carolmask', finish: { body: '#8f9298', muzzle: '#b9bdc4', nose: '#232226', lid: '#2b2a2e', horn: '#c6c8cc', mouth: '#34343a', beard: '#a4a6ac', paw: '#a2a4aa', claw: '#d8d8da' } },
    { name: 'Ding Dang Glow', art: 'carolbell', finish: { body: '#5fc9b9', muzzle: '#f3f3f1', nose: '#da1f2c', lid: '#7ed6ca', horn: '#f1efe9', mouth: '#ec9f98', beard: '#f3f1ee', paw: '#f1f0ee', claw: '#eca79e' } },
    { name: '“Moo”', finish: { body: { c: ['#f1ede5', '#2a292d'], mix: 'spots', scale: 0.5 }, muzzle: '#e4a99b', nose: '#e47c8c', lid: '#b9b5b4', horn: '#e6d6bc', mouth: '#d88a7e', beard: '#eee9e0', paw: '#f1ede5', claw: '#d6c6b4' } },
    { name: 'Cookie Mobster', finish: { body: '#2450bc', muzzle: '#2f5cc8', nose: '#ee7c90', lid: '#2a54bc', horn: '#e4dccc', mouth: '#1d1f38', beard: '#2450bc', paw: '#2c58c4', claw: '#f0ece2' } },
  ],
  // --- T-Lab: Troy
  kd7f3649c: [
    { name: 'Olivia', art: 'troystars', finish: { body: '#efecea', face: '#35322f', horn: '#ecbdaf', hoof: '#232125', tuft: '#f1b8a6', eye: '#f3f1ee', wolf: '#383435', iris: '#f1d2c6', nose: '#b27e6c', paw: '#f0c2b2', brow: '#9c7060' } },
    { name: 'Bananie', art: 'troysleepy', finish: { body: '#f5c012', face: '#5b5c63', horn: '#36363b', hoof: '#28282c', tuft: '#f3ede0', eye: '#eeedea', wolf: '#45454c', iris: '#ead024', nose: '#f5ca1a', paw: '#f1e5cd', brow: '#f1e9dc' } },
    { name: 'Cotton Candy', art: 'troyglints', finish: { body: '#8dc9ee', face: '#e0d4ca', horn: '#f1abb2', hoof: '#232125', tuft: '#f1918e', eye: '#1f1d20', wolf: '#dad9d5', iris: '#232125', pupil: '#f5f4f1', nose: '#f18e8a', paw: '#f1b2b5', brow: '#29262a' } },
    { name: 'Joker', art: 'troyjoker', finish: { body: '#7e3594', face: '#f3f0ec', horn: '#e96a36', hoof: '#eeeae5', tuft: '#1f8b42', eye: '#2a3330', wolf: '#e6e5e4', iris: '#eec91a', nose: '#ee4a2c', paw: '#ec6e3a', brow: '#1f7f3e' } },
    { name: 'Sharingan', art: 'troysharingan', finish: { body: '#404045', face: '#f3f1ef', horn: '#d2262e', hoof: '#cbcbcb', tuft: '#34343a', eye: '#d8242e', wolf: '#dfdfdf', iris: '#e21e2a', nose: '#ea363e', paw: '#d2222e', brow: '#c91e2a' } },
  ],
  // --- T-Lab: JawZ
  k5929b032: [
    { name: 'VAC Mid Autumn', art: 'jawzautumn', finish: { body: '#2f5ade', face: '#f2ac93', eye: '#f8f4ec', lip: '#f3a88e', mouth: '#d82232', tooth: '#f8f1e2', fist: '#f5b39b', belly: '#f2ac93', pants: '#d62a32', stripe: '#f5ba22', foot: '#4e2f2a' } },
    { name: 'Tipsy', art: 'jawzsoju', finish: { body: '#2a8640', face: '#5ec434', eye: '#f7f6f2', lip: '#54b82e', mouth: '#a4de66', tooth: '#f6f9f2', fist: '#1f7040', belly: '#f27c74', pants: '#f3f5f1', stripe: '#3fb43b', foot: '#1f683b' } },
    { name: 'Hungry', art: 'jawzhungry', finish: { body: '#2c2c32', face: '#f3f1ef', eye: '#dc403e', pupil: '#4f9ce2', nose: '#e6e3e0', lip: '#e23632', mouth: '#e4e2de', tooth: '#fbfaf6', fist: '#e23e36', belly: '#f1efed', pants: '#29292f', stripe: '#dc342e', foot: '#33333a' } },
    { name: 'Mickey', art: 'jawzmouse', finish: { body: '#29292e', face: '#da9b60', eye: '#f7f6f2', nose: '#211f22', lip: '#dfa46c', mouth: '#da3a3e', tooth: '#fbf8f0', fist: '#f5f3ef', belly: '#2c2c32', pants: '#bc2822', stripe: '#8a1f1e', foot: '#f2b632' } },
    { name: 'Wario', art: 'jawzwario', finish: { body: '#f2ce22', face: '#f2c098', eye: '#f7f6f2', lip: '#f1ba90', mouth: '#5e1f1a', tooth: '#fbf8f0', fist: '#f7f3eb', belly: '#80307c', pants: '#f1ede9', stripe: '#803084', foot: '#2f803b' } },
  ],
  // --- T-Lab: Toni
  kc7a1759a: [
    { name: 'Hyper', art: 'tonihyper', finish: { body: '#7f878b', face: '#5bd6c2', smirk: '#1f7c74', hat: '#a9adb1', hole: '#5bd6c2', horn: '#8f3f9c', ring: '#a3a7ab', lens: '#596166', star: '#e9edef', nose: '#8f3f9c', tongue: '#9f47a7', hair: '#8f9397', button: '#5bd6c2' } },
    { name: 'Beamer', art: 'tonibeamer', finish: { body: '#3f3f7c', face: '#ee576b', smirk: '#8c2438', hat: '#3c387a', hole: '#c84f63', horn: '#77ded2', ring: '#77ded2', lens: '#393b6b', star: '#f1f1f1', nose: '#3c3c78', tongue: '#b3eedd', hair: '#343462', button: '#77ded2' } },
    { name: 'Bananie', art: 'tonibananie', finish: { body: '#f2bb22', face: '#f3ede1', smirk: '#8c8474', hat: '#f9c212', rim: '#f5f1e7', hole: '#c8a838', horn: '#4e5056', ring: '#70747a', lens: '#52565c', star: '#f1f1ef', nose: '#f5be32', tongue: '#eed652', hair: '#505258', button: '#ede9da' } },
    { name: 'Monochrome', art: 'tonimono', finish: { body: '#3b3b40', face: '#f1f0f1', smirk: '#77767c', hat: '#39393f', rim: '#f1f0ef', hole: '#ca3629', horn: '#d8342a', ring: '#42424a', lens: '#2d272b', star: '#da3a29', nose: '#ea3229', tongue: '#ea3631', hair: '#3f3f44', button: '#ca2e29' } },
    { name: 'Candy Cane', art: 'tonicandy', finish: { body: '#22723c', face: '#f5dfb8', smirk: '#9c6c40', hat: '#cf2722', hole: '#f2bb2b', horn: '#f7f5f1', ring: '#5bb733', lens: '#26331f', star: '#f2d62b', nose: '#ca3732', tongue: '#f2be2b', hair: '#2f7033', button: '#f2bb2b' } },
  ],
  // --- Bad Habit Caps: The Deem v2
  kdbf0671c: [
    { name: 'Gold Rush', finish: { body: metal('#d6a43c'), mouth: '#5a3c12', tooth: metal('#e2ba56') } },
    { name: 'Rainy Blues', finish: { body: '#2c62c6', brow: '#66b6f2', tooth: '#cadef2', lip: '#3f9ade', mouth: '#1c2f74', tab: '#2e58c2', curl: '#2c52be', eye: '#1f3c94' } },
    { name: 'GMK Hammerhead', finish: { body: '#31424e', brow: '#2f6074', tooth: '#2fa88c', lip: '#8fd6de', mouth: '#17242e', tab: '#70c0a8', curl: '#2f3e4a', eye: '#7c98a4' } },
    { name: 'Monochrome R2 (Light)', art: 'deemstreaks', finish: { body: '#f0eef0', brow: '#302e32', tooth: '#e2203e', lip: '#f0eef0', mouth: '#8e1226', tab: '#302e32', curl: '#ecebee', eye: '#dcd8dc' } },
    { name: 'Terminal', finish: { body: '#3a3a3e', brow: '#6fbf4f', tooth: '#eeeae2', lip: '#36363a', mouth: '#566e40', tab: '#36363a', curl: '#36363a', eye: '#4f9a3b' } },
  ],
  // --- Bad Habit Caps: The Deem v1
  k42f936a6: [
    { name: 'Gold Rush', finish: { body: metal('#d6a43c'), mouth: '#5a3c12', tooth: metal('#e2ba56') } },
    { name: 'Matcha', finish: { body: fade('z', '#5f8c50', '#8a6e3a', '#927440'), brow: '#9c7e48', horn: '#a88448', tooth: '#eef0f2', lip: '#8e7040', mouth: '#4a3a20', knob: '#b28438', eye: '#c8c0b0' } },
    { name: 'GMK Hammerhead', finish: { body: '#2f4a58', brow: '#2f586a', horn: { c: ['#2f586a', '#53cbab'], mix: 'fade', axis: 'z' }, tooth: '#47bb9b', lip: '#3b5c6a', mouth: '#15232c', knob: '#5bdabb', eye: '#8a9aa2' } },
    { name: 'DSA Encore (Light)', finish: { body: '#b680da', brow: '#caa0ea', horn: '#b684de', tooth: '#dcc2ee', lip: '#c79ee6', mouth: '#7c4ca4', knob: '#9234d2', eye: '#a068cc' } },
    { name: 'Striker', finish: { body: '#3f6cb4', brow: '#4769a2', horn: '#6f6963', tooth: '#f5f5f5', lip: '#3f90d4', mouth: '#1f3058', knob: '#605c58', eye: '#8ca4c4' } },
  ],
  // --- Cantoclicks: Steamed Bun
  kb2ef5e85: [
    { name: 'OG', finish: { body: '#e6b06c', trim: '#dca25c', bun: '#f8f4ec', floor: '#cc8a46' } },
    { name: 'Cream-on-Charcoal', finish: { body: '#333945', trim: '#c9cdd2', bun: '#f0e9d6', floor: '#282c36' } },
    { name: 'Suika', finish: { body: '#4fae9e', trim: '#7cc6b8', bun: '#ee5f63', floor: '#3c8c80' } },
    { name: 'Konnyaku', finish: { body: '#8f68b0', trim: '#a888c4', bun: '#eee253', floor: '#6c4a8c' } },
    { name: 'Strawberry Poptart', finish: { body: '#da403b', trim: '#f5e6de', bun: '#f3aaa5', tip: '#e04452', floor: '#b42e2e' } },
  ],
  // --- Cantoclicks: Panda Bun
  ka75effc4: [
    { name: 'Timeless Bao Bao', finish: { body: '#eccb8d', trim: '#f0d8a8', head: '#f8f6f0', patch: '#2b292b', floor: '#d0a45c' } },
    { name: 'Strawberry Bao Bao', finish: { body: '#e24450', trim: '#f2a4a4', head: '#f8eaea', patch: '#e23c4a', cheek: '#f2a0b0', floor: '#b83038' } },
    { name: 'Sewing Tin', finish: { body: '#3030a4', trim: '#e9e9f1', head: '#f2df54', patch: '#aa7a3e', nose: '#8c5c30', floor: '#242480' } },
    { name: 'Green Bamboo Baobao', finish: { body: '#5f9f2f', trim: '#e9f1da', head: '#f8f8f4', patch: '#26252a', cheek: '#93c66a', floor: '#47781f' } },
    { name: 'BaobaoChacha', finish: { body: '#dfc8ea', trim: '#c9a6dd', head: '#f6f2f6', patch: '#6f4f9b', cheek: '#f2b72b', floor: '#c4a4d4' } },
  ],
  // --- LAZERCAPS: ESC Wiz
  k4a2aeb7b: [
    { name: 'Mono (BKMCaps Cast)', finish: { body: '#2f2f34', face: '#edefef', brow: '#303035', eye: '#f5f5f5', pupil: '#26262a', beard: '#37373c' } },
    { name: 'Necropolis (BKMCaps Cast)', art: 'escwizslime', finish: { body: '#6f53ab', face: '#8767b7', brow: '#a797eb', eye: '#574b7b', beard: '#ab9bf3' } },
    { name: 'Blood (BKMCaps Cast)', finish: { body: '#e8283c' } },
    { name: 'Marlin (BKMCaps Cast)', finish: { body: '#4f478b', face: '#eebb9b', brow: '#f1e2da', eye: '#3f2f2f', beard: '#f1ded2' } },
    { name: 'Thockfather (BKMCaps Cast)', finish: { body: '#9e5e32', face: '#da976f', brow: '#8f9ba3', eye: '#e9f1f5', pupil: '#3f87c3', beard: '#a3afb7' } },
  ],

  // --- LAZERCAPS: Clackling
  k2114a17a: [
    { name: 'Knep2n (BKMCaps Cast)', finish: { body: '#8cb0e4', eye: '#1c78d8', iris: '#28b4f0', mouth: '#3c5c98', drool: '#2c84f0' } },
    { name: 'Necropolis (BKMCaps Cast)', finish: { body: { c: ['#4a1c98', '#6c2cb0'], mix: 'fade', axis: 'z' }, eye: '#e4f0d8', iris: '#a4d020', mouth: '#34105c', drool: '#c4f434', hand: '#8838b8' } },
    { name: 'Infectious (BKMCaps Cast)', finish: { body: '#f48468', eye: '#e8402c', iris: '#f4b8a0', mouth: '#b0301c', drool: flaked('#4c342c', '#58b494', 0.12), hand: '#f4602c' } },
    { name: 'P-HAL (BKMCaps Cast)', finish: { body: '#4c484c', eye: '#d82c1c', iris: '#f4481c', mouth: '#221c20', drool: flaked('#34282c', '#c89c5c', 0.12), hand: '#443c40' } },
    { name: 'Beam', finish: { body: '#3c34a8', eye: '#f05c94', iris: '#d4f03c', mouth: '#181248', drool: flaked('#22202c', '#38dca0', 0.14) } },
  ],

  // --- ProjectKey: Kitsune
  k394b9e29: [
    { name: 'Lunar New Year', finish: { body: '#a81c30', face: '#cc2438', tip: '#e4a42c', inner: '#8c1c28', stripe: '#8c1826', can: metal('#d49c34'), hub: '#b47c24', pipe: '#5c545c' } },
    { name: 'PJK X KKB Outer Bounds', finish: { body: '#2c2a30', face: '#f4f2f0', tip: '#e4d490', inner: '#e4dcd0', stripe: '#dcd0b8', nose: '#4c4848', can: { c: ['#d8503c', '#5078d0'], mix: 'split' }, hub: { c: ['#c04434', '#6088dc'], mix: 'split' }, pipe: '#4c4a54' } },
    { name: 'White Day - Baby Pink', finish: { body: '#9c98a0', face: '#f6f2f2', tip: '#f0a0a4', inner: '#f0dcdc', stripe: '#e8dcd0', nose: '#7c787c', can: '#f4a8ac', hub: '#f0989c', pipe: '#8c8890' } },
    { name: 'Classic Black', art: 'kitsunepatch', finish: { body: '#2a282c', face: '#f4f0ee', tip: '#29272b', inner: '#dcccc8', stripe: '#c8b8ac', brow: '#f0ecea', nose: '#1f1d20', can: '#4c505c', hub: '#444854', pipe: '#34323a' } },
    { name: 'Tutankhamun', finish: { body: '#d8a040', face: '#dca438', tip: '#2c5ce0', inner: '#a87824', stripe: '#1c48d8', brow: '#c44c34', nose: '#2c2428', tuft: '#8c98b4', can: '#1c4cd4', hub: '#2c60e4', pipe: '#7c8cac' } },
  ],

  // --- ProjectKey: Space Skull v1
  k83d71789: [
    { name: 'SkyBlue and Purple', finish: { body: '#5cc8d0', skull: '#9c80ec', horn: { c: '#b8c0e4', clear: 0.5 }, eye: '#4c3c5c', glass: { c: '#6c8cd8', clear: 0.3 } } },
    { name: 'LightGreen and Yellow', finish: { body: '#b8dc1c', skull: '#fcb42c', horn: { c: '#f0d48c', clear: 0.5 }, eye: '#7c441c', glass: { c: '#d8b424', clear: 0.3 } } },
    { name: 'Red Samurai', finish: { body: '#cc1c34', skull: '#f0b83c', horn: { c: '#f0dccc', clear: 0.5 }, eye: '#742030', glass: { c: '#d8682c', clear: 0.3 } } },
    { name: 'Laser', finish: { body: '#5c34b4', skull: '#f83c84', horn: { c: '#f0c0dc', clear: 0.5 }, eye: '#48204c', glass: { c: '#a834a0', clear: 0.3 } } },
    { name: 'Phantom Ghost - Neptune', finish: { body: metal('#74685c', '#d8b48c', 0.12), skull: flaked('#2c84e0', '#90c8fc', 0.15), horn: { c: '#c8d8e8', clear: 0.5 }, eye: '#1c2028', glass: { c: '#3c74b4', clear: 0.3 } } },
  ],

  // --- Wheat Keys: Arbor
  k38fc2a62: [
    { name: 'Beacon of Light', finish: { body: '#2a2a2e', leaf: '#70d42c', bark: '#dca02c' } },
    { name: 'Magic Tree', finish: { body: '#e8e0cc', leaf: '#5c8c74', bark: '#7c6c48' } },
    { name: 'Over reactive', art: 'arborreactive', finish: { body: '#f074b0', leaf: '#2c84c4', bark: '#c8e028' } },
    { name: 'Let the Demons Out', art: 'arbordemons', finish: { body: '#2c2c74', leaf: '#3c3c44', bark: '#dcecf4' } },
    { name: 'One Tree Hill', art: 'arborhill', finish: { body: { c: ['#f8e0d4', '#f8a4b4', '#f494ac'], mix: 'fade', axis: 'z' }, leaf: '#2c6450', bark: '#6c5444' } },
  ],

  // --- Wheat Keys: Resin Lord
  ke6ad83b0: [
    { name: 'B-Boy', finish: { body: '#9434b4', core: '#ece8ec', eye: flaked('#f4d03c', '#fcf0a0', 0.25) } },
    { name: 'Peri-el', art: 'resinlordcross', finish: { body: '#c4c8e8', eye: '#f84c34' } },
    { name: 'Lake Lurker', art: 'resinlordlake', finish: { body: '#34389c', eye: '#ffa458' } },
    { name: 'Greenlit', finish: { body: '#28bca0', core: '#2464c0', eye: { c: '#64e488', glow: '#a0f8a0' } } },
    { name: 'Eater of Worlds', finish: { body: { c: ['#f85c38', '#f87c2c'], mix: 'marble', clear: 0.25 }, core: '#2478e0', eye: '#8c3454', back: '#ec4848' } },
  ],

  // --- Artzeikaps: Smunkey
  kc593c0c5: [
    { name: 'SG Specials’21', finish: { body: '#d82028', mask: '#f4f2ec', eye: '#1c1a1e', tail: '#d82028', line: '#f4e4e0' } },
    { name: 'Pirate’s Gold', finish: { body: '#28262e', mask: metal('#d4a43c'), eye: '#f4f0e4', tail: '#28262e' } },
    { name: 'Milky Oreos', finish: { body: '#e8dcc8', mask: '#2c3048', eye: '#f6f4f4', tail: '#e8dcc8' } },
    { name: 'M-01', art: 'smunkeystripes', finish: { body: '#6c2cc0', mask: '#34d02c', eye: '#f8842c', ear: '#34d02c', tail: '#5c24a8', line: '#38cc34' } },
    { name: 'Minty Peach', art: 'smunkeymint', finish: { body: '#8cdcac', mask: '#f8a47c', eye: '#1c1a1e', ear: '#2c4844', tail: '#2c4c48', line: '#24403c' } },
  ],

  // --- Artzeikaps: Chomper
  k4dc4786c: [
    { name: 'OG', finish: { body: '#dc3038', jaw: '#f4dca0', crest: '#f4bc64', claw: '#fbf8f4' } },
    { name: 'Kaeru', art: 'chomperkaeru', finish: { body: '#8cac34', jaw: '#f0e0a4', crest: '#f490a8', claw: '#f8f8fc' } },
    { name: 'Blue - The Sea Beast', art: 'chomperspots', finish: { body: '#1c60d8', jaw: '#2468dc', eye: '#e4e02c', crest: '#8c78d8', claw: '#50c8f0' } },
    { name: 'Minty Peach', art: 'chompermint', finish: { body: '#84dca8', jaw: '#f8a47c', crest: '#2c5c4c', claw: '#f0f4ec' } },
    { name: 'M-01', finish: { body: '#5c2cb4', jaw: '#b4c4e8', eye: '#f8842c', pupil: '#f8842c', glint: '#fcb06c', crest: '#34c834', claw: '#34c834', tooth: '#f4f4f8' } },
  ],

  // --- BKM Caps: Bait: Collab w/ Slimescholar
  kd00ce5b9: [
    { name: 'Orange Herbert', finish: { body: { c: ['#f8bc5c', '#f8a048'], mix: 'fade', axis: 'z', clear: 0.3 }, lip: { c: '#f49448', clear: 0.3 }, face: '#f0a45c', bulb: { c: '#f0502c', clear: 0.4 }, dot: '#d83c20', squint: '#b83c24', iris: '#b44c30', tooth: '#fbf6f0', gap: '#c8642c' } },
    { name: 'Carbon', art: 'baitcarbon', finish: { body: '#6c6c6e', lip: '#6c6c6e', face: '#f0ecdc', bulb: '#f4f0e8', dot: '#1f1d20', squint: '#d88434', ball: '#f8f0e0', iris: '#e88c34', tooth: '#f4eedc', gap: '#4c4a4c' } },
    { name: 'Octopus', art: 'baitoctopus', finish: { body: '#7c1c94', face: '#742088', bulb: '#f8f4f8', dot: '#f8f4f8', squint: '#b484c4', ball: '#f0e4f4', iris: '#b478c8', tooth: '#fbf6fb', gap: '#3c1048' } },
    { name: 'Moonlight Trout Bob', art: 'baitcrosses', finish: { body: '#e4e4de', lip: '#acaca0', face: '#d8d8d0', bulb: '#f8f8f4', dot: '#f8f8f4', squint: '#c8cc9c', ball: '#fbfbf6', iris: '#c8cc94', tooth: '#fbfbf8', gap: '#8c8c84' } },
    { name: 'Ocean Spray', finish: { body: { c: ['#2c5cb4', '#2ca0b4', '#4cc0bc'], mix: 'fade', axis: 'z' }, face: '#f0eac8', bulb: '#8cd8b4', dot: '#1f2428', squint: '#a8c078', ball: '#b4d484', iris: '#98c468', tooth: '#fbf8ec', gap: '#746c5c' } },
  ],

  // --- BKM Caps: Pleuro
  k9aac6aec: [
    { name: 'Dream Bird', art: 'pleurobird', finish: { body: '#1c2cd0', mouth: '#101a78' } },
    { name: 'GMK CHATTER', art: 'pleurochatter', finish: { body: { c: ['#f4f0f8', '#c8a8d8', '#a884c0'], mix: 'marble' }, eye: '#f4609c', mouth: '#4c2c58' } },
    { name: 'Cream Matcha', finish: { body: { c: ['#a8cc5c', '#d8e4a8', '#eceecc', '#eceecc'], mix: 'fade', axis: 'z' }, mouth: '#747c48' } },
    { name: 'Brass Age', finish: { body: metal('#a88c54'), eye: metal('#d8bc7c'), mouth: '#3c3020', nostril: '#74603c' } },
    { name: 'Blurple Cheese', art: 'pleurocheese', finish: { body: '#5c30b8', eye: '#6ca0c8', mouth: '#2c1860' } },
  ],

  // --- T-Art Universe: Bull 1.5
  kf9730532: [
    { name: 'Red Samurai', art: 'bullkatana', finish: { body: '#d83028', frame: '#38343a', visor: '#33272b', horn: '#d83028', ring: '#f0b82c' } },
    { name: 'Blue Samurai', art: 'bullkatanablue', finish: { body: '#2c68d0', frame: '#34343c', visor: '#26304a', horn: '#2c68d0', ring: '#f0bc34' } },
    { name: 'Kami', art: 'bullwings', finish: { body: '#444248', frame: '#d42c24', visor: { c: '#e8301c', clear: 0.35 }, horn: '#444248', ring: '#e8301c', stud: '#444248' } },
    { name: 'LunarNewYear', finish: { body: '#28a45c', frame: '#1c8460', visor: { c: ['#38d45c', '#5ce48c', '#2ca45c'], mix: 'marble', clear: 0.35, flake: '#a0e8f8', density: 0.15 }, horn: '#e4a434', ring: '#e8b440' } },
    { name: 'Neon Demon', art: 'bulldemon', finish: { body: '#243c94', frame: '#8c8c9c', visor: { c: '#24489c', clear: 0.25 }, horn: '#f44c8c', ring: '#f05c94', stud: '#50a8e0', foot: '#f44c8c', plate: '#f44c8c' } },
  ],

  // --- T-Art Universe: Bunniez
  kd8e30d96: [
    { name: 'Kami', art: 'bunniezwings', finish: { body: '#3a3b40', shell: '#dc2a22', ear: '#4a4b50', badge: '#f2ead6', visor: '#d8261a', nose: '#f4ecd2', tooth: '#efe6cc', paw: '#d8261e', pin: '#26262a', hollow: '#26262a', fist: '#2c2c32' } },
    { name: 'Blue Samurai', art: 'bunniezswords', finish: { body: '#2462c0', shell: '#26262c', ear: '#2466c8', badge: '#f0b81e', visor: '#17181f', nose: '#3a3a40', tooth: '#f6f4f0', paw: '#26262c', hollow: '#16408a' } },
    { name: 'Glorious', art: 'bunniezscript', finish: { body: '#a8141c', shell: '#b8161e', ear: '#e6ae2c', badge: '#a8141c', visor: '#8c0f18', nose: '#eab02c', tooth: '#f8f4ec', paw: '#e8b030', pin: '#f4efe6', fist: '#e6ae2c', hollow: '#f2ece2' } },
    { name: 'Reggae Soul', art: 'bunnieznotes', finish: { body: '#17935c', shell: '#c81c24', ear: '#17a05e', badge: '#f2b81c', visor: '#cc1820', nose: '#f0b41c', tooth: '#f6f4f0', paw: '#f0b81c', fist: '#c81c24', hollow: '#0c6a3e' } },
    { name: 'Cryptosis', art: 'bunniezchart', finish: { body: fade('x', '#34343c', '#34343c', '#34349c', '#3030c8'), shell: '#24242a', ear: fade('x', '#3a3478', '#34343c', '#3c3848'), badge: '#34343a', visor: '#14181a', muzzle: fade('x', '#8a8a90', '#7a7a86', '#4a4ac0'), nose: '#e0242a', tooth: '#30d070', pin: { c: ['#24c860', '#d8242a'], mix: 'split' }, paw: { c: ['#dc2026', '#30c868'], mix: 'split' }, hollow: '#1c1c22' } },
  ],

  // --- 8o8keys: peepo
  k393ba763: [
    { name: 'Saj', finish: { body: '#3f8a6a', pupil: '#17161b', eye: '#f2f0ea', lip: '#e8742a' } },
    { name: 'Pushin P', finish: { body: clear('#9a5cc8', 0.25), eye: flaked('#c48ae0', '#f4e0ff', 0.4), pupil: flaked('#b478d8', '#f4e0ff', 0.4), lip: '#c02c94' } },
    { name: 'Taro', art: 'peepotaro', finish: { body: '#a08cd0', eye: '#2ca4bc', pupil: '#1a1a22', lip: '#d8a018' } },
    { name: 'Penny', finish: { body: { c: ['#a85c40', '#bc7050', '#a85c40'], mix: 'marble' }, eye: '#bc6c4c', pupil: '#c47654' } },
    { name: 'Starz2theRainbow', art: 'peeporainbow', finish: { body: '#26262c', lid: '#26262c', eye: '#1e2430', pupil: flaked('#17181e', '#4a8a9a', 0.1), lip: '#e86a20', arm: '#e6e4ea' } },
  ],

  // --- 8o8keys: peepoLove
  k61a38b1b: [
    { name: 'OG', finish: { body: '#5c6e34', eye: '#f6eed0', lip: '#ff8c1c', heart: '#f43c34' } },
    { name: 'OG Fulfillment', finish: { body: '#23a096', eye: '#f2f2ee', lip: '#f4622a', heart: '#d81c48' } },
    { name: 'Cyberspace', finish: { body: { c: '#7cf0a4', glow: '#7cffb0' }, lid: '#a8f4c4', arm: '#a4f4c4', eye: '#3a4a48', lip: '#f0f4f2', heart: '#c0a4ec' } },
    { name: 'Hyperfuse', finish: { body: '#494a50', eye: '#dcdcdc', pupil: '#4a1a78', lip: '#d8d8d6', heart: '#3c9cc4' } },
    { name: 'L Lavender', finish: { body: '#b0a2de', eye: '#f4f2f0', lip: '#eceae8', heart: '#262230' } },
  ],

  // --- Bhomass Caps: ehg
  k4dc94607: [
    { name: 'OG', finish: { body: '#1f9490', white: '#f4f2f0', yolk: '#fa9a14', eye: '#f4e8dc', pupil: '#2a2024' } },
    { name: 'jade-esque', finish: { body: '#7ccabc' } },
    { name: 'vday chocolate', finish: { body: { c: ['#c86c40', '#e0905c', '#b45a34'], mix: 'marble', scale: 1.8, metal: true }, yolk: '#5a2e1e' } },
    { name: 'holover easy', art: 'ehgholo', finish: { body: '#f2f0ee', yolk: '#33304a', eye: '#eeeaea', pupil: '#1c1a24' } },
    { name: 'zombi', finish: { body: '#dc5a62', yolk: '#84cc98' } },
  ],

  // --- Bhomass Caps: Cursed Tantrum
  k6d76546d: [
    { name: 'Cursed Snow Camo 1/1', finish: { body: { c: ['#e8dccc', '#8e8a8c', '#e8dccc', '#8e8a8c'], mix: 'marble', scale: 0.8 }, horn: '#8e8a8c', band: '#8a868a', mouth: '#6e6a6e' } },
    { name: 'Cursed Smoke Giveaway 1/1', finish: { body: '#34353c', horn: fade('z', '#34353c', '#34353c', '#8a8c94'), band: '#6c7082', cross: '#50525c', mouth: '#1e1f26' } },
    { name: 'A Fools Gold', art: 'tantrumgold', finish: { body: '#26272e' } },
    { name: 'Ehgsplorer 22\u2019', finish: { body: clear('#aab2b4', 0.4), horn: flaked('#1c5a6c', '#58d8dc', 0.5), hair: flaked('#4c7c88', '#6ce0dc', 0.5), band: flaked('#5c8c96', '#7cf0e4', 0.45), cross: '#2c3c44' } },
    { name: 'it\u2019s chrismin 22\u2019', finish: { body: '#e8202c', band: '#4ab488', cross: '#58a890', mouth: '#c01824' } },
  ],

  // --- Craftkey: Misa
  k7602683d: [
    { name: 'Dreamy', art: 'misadream', finish: { body: '#f07cc0', face: '#fcd0c0', bow: '#1f8a90', gem: '#f0b830', dress: '#f0e4f0', frill: '#f884a8', tie: '#1f8a90', plush: '#f4ecf4', bead: '#2c2a30' } },
    { name: 'Cira', art: 'misacira', finish: { body: '#fa8436', face: '#fcc8a8', bow: '#1c9090', gem: '#d85a34', dress: '#44281c', frill: '#2c9c94', tie: '#f4641c', plush: '#fa7c34', bead: '#d86a48', eye: '#24303a' } },
    { name: 'Wens', art: 'misawens', finish: { body: '#ecebf0', face: '#fcd4bc', bow: '#1c9048', gem: '#d42a30', dress: '#cc1c26', frill: '#1c7c48', tie: '#1c8048', plush: '#74483c', bead: '#d42a30' } },
    { name: 'Creep', art: 'misacreep', finish: { body: '#6c5f82', face: '#34b074', bow: '#f47cae', gem: '#28b468', dress: '#2c2430', frill: '#7c78ac', tie: '#bc1c34', plush: '#28a062', bead: '#8a88c8', eye: '#3a1c34' } },
    { name: 'Rumi', art: 'misarumi', finish: { body: '#f4587c', face: '#fcd8a8', bow: '#a470c8', gem: '#3a3038', dress: '#28302c', frill: '#b078c4', tie: '#1f8c70', plush: '#f0dcd8', bead: '#2c2a2c', eye: '#1c3a34' } },
  ],

  // --- Craftkey: Bl!nk
  kd5298d6: [
    { name: 'Zapface', art: 'blinkzap', finish: { body: '#f8488a', screen: '#fadc2c' } },
    { name: 'Byte', art: 'blinkbyte', finish: { body: '#5ca4ec', screen: '#f83a80' } },
    { name: 'Luka', art: 'blinkluka', finish: { body: '#46465a', screen: '#282a3a', base: '#f4bc1c' } },
    { name: 'Erry', art: 'blinkerry', finish: { body: '#ffc834', screen: '#20222e' } },
    { name: 'Zino', art: 'blinkzino', finish: { body: '#3c3c4e', screen: '#262838', ear: '#ffc040', base: '#34343e' } },
  ],

  // --- Fraktal Kaps: Micro Hexopus
  k6b3770cb: [
    { name: 'Ros\u00e9 all Day', finish: { body: { c: ['#b0746a', '#cc9488', '#a0605a'], mix: 'marble', flake: '#f0c8bc', density: 0.12 } } },
    { name: 'Sea Shimmer', finish: { body: flaked('#0f8a96', '#48d0d0', 0.3) } },
    { name: 'Ice Queen*', finish: { body: clear('#58c0ec', 0.3), eye: '#9cdcf2' } },
    { name: 'Rotten Banana', art: 'hexopusbanana', finish: { body: '#eceef2' } },
    { name: 'Sticky Icky*', art: 'hexopussticky', finish: { body: { c: ['#24509c', '#4a3a9c', '#2c8094', '#6a3aa4', '#24509c'], mix: 'marble', flake: '#8cc8f0', density: 0.15 } } },
  ],

  // --- Fraktal Kaps: Dragonscale Blanks
  k4ebf5e17: [
    { name: 'Kandy Korn*', art: 'dragonkorn', finish: { body: fade('z', '#fcc83c', '#fcc83c', '#f88c40', '#f47848'), scale: '#f08a5c', pit: '#e8744c' } },
    { name: 'Gamer Fuel', finish: { body: { c: ['#a8d41c', '#a8d41c', '#f4a040'], mix: 'fade', axis: 'z', clear: 0.3 }, scale: '#f8b468', pit: '#b8c034' } },
    { name: 'Toxicity*', finish: { body: flaked('#0c7c38', '#3cd47c', 0.25), scale: flaked('#1ca050', '#9cf0c0', 0.35), pit: '#0a4c24' } },
    { name: 'WoBble*', finish: { body: '#3a3a3e', scale: '#cfcfcd', pit: '#18181b' } },
    { name: 'Terminator*', finish: { body: metal('#6a625e'), scale: '#d01c34', pit: '#8c1226' } },
  ],

  // --- KBK-KWK: WARus I
  kdfb3398b: [
    { name: 'Woompa White', finish: { body: '#ccd0b0', hide: '#5a5a68', eye: '#dce0c8', hollow: '#1e1e24' } },
    { name: 'Harlot Red', finish: { body: '#3a302c', hide: '#c24a30', eye: '#4c483c', hollow: '#4a1810' } },
    { name: 'Lucky Charm', finish: { body: clear('#38b83c', 0.4), hide: '#b0943c', eye: '#2c9440', hollow: '#4a3c14' } },
    { name: 'Radioactive', finish: { body: '#55525a', hide: '#8c5cb8', eye: '#f4b41c', hollow: '#2c1a38' } },
    { name: 'Yeti', finish: { body: '#ecebf0', hide: '#ac7ce0', eye: '#f0eef4', hollow: '#5c3890' } },
  ],

  // --- KBK-KWK: Boxhead II
  k5f747e29: [
    { name: 'Dark Roast\u2019d', art: 'boxheadspiral', finish: { body: '#c8b884', socket: '#6a6048', mouth: '#4c4840', eye: '#a49c8c', tooth: '#e0dcd8' } },
    { name: 'Cromag Red', finish: { body: '#e02430', socket: '#981420', mouth: '#7c101a', eye: '#f0ecd4', tooth: '#ece4c0' } },
    { name: 'Mr. Snowday', finish: { body: '#54b83c', socket: '#2c7420', mouth: '#2a5c20', eye: '#f4481c', tooth: '#f0e4e0', plate: '#f2f2f0', arrow: '#ececec' } },
    { name: 'Blk N Tan', finish: { body: '#34343a', socket: '#1c1c20', eye: '#c8b47c', tooth: '#d4d4d0', plate: '#f0f0ee', mouth: '#17171a' } },
    { name: 'Toe Goblin', art: 'boxheaddrool', finish: { body: '#f4788c', socket: '#c45468', mouth: '#8c3c54', eye: '#d8848c', tooth: '#f0c4cc' } },
  ],
};
