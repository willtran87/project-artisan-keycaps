// Colorways matched by eye to archive photos, for the sculpts in models14.js and
// models15.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED8 = {
  // --- Nightcaps: Fugu v1.5
  kf80e68ed: [
    { name: 'Prototype', finish: { body: '#1c40bc' } },
    { name: 'Purple Cough', art: 'purplestripe', finish: { body: '#6c686c', spike: '#5c2c74', mouth: '#5c2c74', eye: '#94e0cc' } },
    { name: 'Pinkly Toes', finish: { body: { ...flaked('#e49cc0', '#f8d0e4', 0.15), clear: 0.5 } } },
    { name: 'Miami Nights', finish: { body: '#28272b', eye: '#f060a0' } },
    { name: 'Spiced Ham', finish: { body: '#f47cb8', spike: '#ecd4d0', eye: '#4c3468' } },
  ],

  // --- Nightcaps: Dreaming Eggface v3
  k30271caa: [
    { name: 'St. Trina', seed: 4, art: 'trina', finish: { body: marble('#5c4c6c', '#8c7494', '#b49cc0', '#d4c4dc'), face: '#d8a0b4', lid: '#8c7c98', lip: '#e4a0a8' } },
    { name: 'Garden of Deep Purple', art: 'purplerobe', finish: { body: '#2c3048', face: '#dccab0', lid: '#d0bca4', lip: '#a88894' } },
    { name: 'Knights Errant', art: 'knighthelm', finish: { body: '#1c1b1e', face: '#2c2624' } },
    { name: 'Night Terrors Phase 1', art: 'terrorgrin', finish: { body: '#19181c', face: '#c8c0b4' } },
    { name: 'Night Terrors Phase 3', art: 'terrorfangs', finish: { body: '#1a181a', face: '#d4bcac' } },
  ],

  // --- Resin Party: Topre Fn+Esc Sets
  k52c7a49d: [
    { name: 'Caked Up', art: 'confettichips', finish: { body: clear('#dcdadc', 0.7) } },
    { name: 'Pink Lemonade', art: 'citrus', finish: { body: clear('#f45ca4', 0.5) } },
    { name: 'Copper', finish: { body: metal('#94503f') } },
    { name: 'Unicorn Blood', finish: { body: flaked('#ece4d4', '#fbf4ea', 0.2) } },
    { name: 'Green & Gold', art: 'leafflakes', finish: { body: clear('#ccd8d2', 0.7) } },
  ],

  // --- Sludgekidd: Goopi The Cat
  k851cace3: [
    { name: 'Green Apple', finish: { body: clear('#c09440', 0.6), face: clear('#6c9c18', 0.3), ear: clear('#a88c60', 0.6), eye: '#4c7414', goo: '#8cd424' } },
    { name: 'Black Friday', finish: { body: clear('#b4acac', 0.8), face: { ...flaked('#26262c', '#c8d0e0', 0.12), clear: 0.3 }, ear: clear('#a09c9c', 0.7), eye: '#17161a', goo: '#34343c' } },
    { name: 'Snowed On', finish: { body: clear('#18a0a4', 0.5), face: { c: ['#189ca0', '#dce8ea', '#e8f0f0'], mix: 'fade', axis: 'z' }, ear: '#dce8ea', eye: '#60c0c0', goo: '#e8f0f0' } },
    { name: 'Citrus Blind Bag (Orange)', finish: { body: clear('#ec681c', 0.5), face: clear('#e49c88', 0.3), ear: clear('#ec6420', 0.5), eye: '#e08c74', goo: '#e8a490' } },
    { name: 'Grass is Greener', finish: { body: clear('#bce040', 0.6), face: clear('#246c34', 0.3), ear: clear('#c4e464', 0.6), eye: '#a4c84c', goo: '#34783c' } },
  ],

  // --- Artkey: Voodoo
  k19255d43: [
    { name: 'Master', finish: { body: '#949494', slit: '#6c6c70' } },
    { name: 'Black Twin', art: 'foilstreaks', finish: { body: '#26272b', slit: '#1c1d20', tongue: '#b0b6b8', stitch: '#585c60', eye: '#4c5054' } },
    { name: 'The White', art: 'inkdots', finish: { body: '#e4e6e2', slit: '#1c1b20', tongue: { ...flaked('#8c9498', '#e4e8ec', 0.3), clear: 0.4 }, stitch: '#34343a', eye: '#2c2c34' } },
    { name: 'Red Agaric', art: 'whitedots', finish: { body: '#b81c2c', slit: '#3c1418', tongue: clear('#e4cc1c', 0.3), stitch: '#dcd830', eye: '#d8482c' } },
    { name: 'Black Necromancer', art: 'winedots', finish: { body: '#1b1a1f', slit: '#121116', tongue: '#e0383f', stitch: '#cc3038', eye: '#c82c34' } },
  ],

  // --- Bad and Booj Keys: Daffy v2
  k42b4891b: [
    { name: 'OG Daffy v2', finish: { body: '#2a292d', bill: '#e0602c' } },
    { name: 'Blue-Footed Booby', finish: { body: '#28282c', bill: '#8ce0c8', eye: '#9cc8f8', pupil: '#2c4c94' } },
    { name: 'Black Pearl', finish: { body: '#2c2c30', bill: '#3c3c40', eye: '#4c4c52', pupil: '#17161a' } },
    { name: 'White Walker', finish: { body: '#e4e6ea', bill: '#3c80b0', eye: '#2cc4c4', pupil: '#0c4c5c' } },
    { name: 'A Duckwork Orange', art: 'duckworklash', finish: { body: '#ecebe8', bill: '#ec6c24', eye: '#4c8cd0', pupil: '#1c3060', brow: '#e4e0da' } },
  ],

  // --- Jelly Key: Night Hunter
  k79d6091b: [
    { name: 'Americana', finish: { body: '#1c409c', mask: '#2050b4', face: '#ecc8a0', rim: '#f1efec', eye: '#2ca0d8', pupil: '#14203c', jaw: '#8cd4d4', ear: '#d8d8dc', nose: '#e8a0a0' } },
    { name: 'Night Hunter - Caffé Doppio', finish: { body: '#8c441c', mask: '#34221c', face: '#f1e8dc', rim: '#f1efec', eye: '#e8a81c', pupil: '#2c1c14', jaw: '#cc641c', tooth: '#f0b824', nose: '#4c2c24', foot: '#8c441c' } },
    { name: 'Night Hunter - Space RangerRanger', finish: { body: '#3cac3c', mask: fade('y', '#ecdce0', '#ecdce0', '#e8d4dc', '#7c3cac'), face: '#ecdce0', rim: '#e4dce8', eye: '#2868cc', pupil: '#101c34', jaw: '#6c2ca0', tooth: '#e4dcec', nose: '#e88c9c', ear: '#ecdce0' } },
    { name: 'Night Hunter - Soul Sanctuary', finish: { body: '#e8e4e0', mask: fade('y', '#dc2c1c', '#e8541c', '#f0941c'), face: '#dc2818', rim: '#e8481c', pupil: '#3c1c14', jaw: fade('x', '#f0901c', '#e85c1c', '#dc2c18'), nose: '#1c1416', ear: '#e02c1c' } },
    { name: 'Night Hunter - Infernal Ember', art: 'embers', finish: { body: '#44443e', mask: '#4a4a44', face: '#3c3c38', rim: '#ec8424', eye: '#a8dca0', pupil: '#4c8c2c', jaw: '#8ccc2c', tooth: '#4c4c44', foot: '#ec8424', ear: '#ec8424', nose: '#ec8424' } },
  ],

  // --- Nightcaps: Wormwood
  ke4843e20: [
    { name: 'Hypercubed', finish: { body: clear('#1c90e4', 0.3) } },
    { name: 'Golden Saffron', finish: { body: flaked('#c4402c', '#e8a040', 0.3) } },
    { name: 'Chromewood: Midnight', seed: 3, finish: { body: { ...marble('#24243c', '#34306c', '#24243c', '#1c4c5c'), metal: true } } },
    { name: 'Minted Maypop', seed: 6, finish: { body: { ...marble('#8c6c54', '#a07c5c', '#6c5478', '#8c6c54'), metal: true } } },
    { name: 'Edible Gold', finish: { body: { ...fade('x', '#d8d034', '#dcc848', '#dcb45c'), clear: 0.4 } } },
  ],

  // --- Nubbinator: Dolly v2
  k3cf894e0: [
    { name: 'Purple People Eater', finish: { body: '#342822', face: '#ec5ca8', horn: '#5cb0b0', eye: '#d8dcac' } },
    { name: 'Ice Queen', finish: { body: clear('#84ac9c', 0.4), face: '#ec509c', horn: '#d84494', eye: '#2c2024' } },
    { name: 'Mistaken Pink', finish: { body: '#d43844', eye: '#a02430' } },
    { name: 'Yellow Submarine', finish: { body: clear('#1c7490', 0.3), face: '#ecbc24', horn: '#34281c', eye: '#9ccc34' } },
    { name: 'Ballpoint Blues', finish: { body: '#708e8e', eye: '#4c6666' } },
  ],

  // --- Phage Caps: Damnation
  kbe8e35bb: [
    { name: 'Double Purp Damnation (Proto)', seed: 4, finish: { body: { ...marble('#241848', '#3c2c84', '#5c4cac', '#2c1c5c'), flake: '#a498ec', density: 0.2 }, cross: '#4c40a0', star: '#17151c' } },
    { name: 'Primed Slime (GID)', finish: { body: { ...flaked('#14a068', '#5cd49c', 0.15), clear: 0.4 }, cross: '#9ce490', star: '#b8f4a4' } },
    { name: 'xero.sum', finish: { body: '#f0d020', cross: '#1c1c24', star: '#24242e' } },
    { name: 'δ Carina', seed: 5, finish: { body: { ...marble('#17151a', '#1c1a18', '#ec9c1c', '#f0c830'), flake: '#f4c040', density: 0.12 }, cross: '#ecb43c', star: '#17151a' } },
    { name: 'Drip', finish: { body: metal('#b89038', '#ecd07c', 0.15), cross: metal('#c8a448'), star: metal('#74382a') } },
  ],

  // --- 8o8keys: TT v2
  k703c7487: [
    { name: 'Dead Presidents', finish: { body: '#5c6064', face: '#eceae8', eye: '#2a2a2e', drip: '#38383c', beard: '#54565a', ear: '#44464a' } },
    { name: 'Flesh of my Flesh Blood of my Blood', finish: { body: fade('x', '#a01c34', '#a01c34', '#8c1c30', '#74747a'), face: '#cc243c', drip: '#b41c34', beard: marble('#241c20', '#3c2428', '#a81c30'), ear: '#c42038' } },
    { name: 'Orange Creamsicle', finish: { body: clear('#e87820', 0.4), eye: '#f09c3c', drip: '#ece4d8', ear: clear('#e0641c', 0.4) } },
    { name: 'Yellow M&M', art: 'emm', finish: { body: '#f0cc24', pupil: '#17151a', drip: '#e8c420' } },
    { name: 'Blueming', finish: { body: clear('#78bce4', 0.6), face: clear('#4c9cd4', 0.5), eye: clear('#1c3c80', 0.3), drip: clear('#2c6cbc', 0.4), beard: clear('#6cb4e0', 0.6), ear: clear('#3c8ccc', 0.5) } },
  ],

  // --- Artkey: Sphynix
  k846322fe: [
    { name: 'Starfire', finish: { body: '#1c40a0', face: '#f08454', ear: '#f4b06c', eye: '#f0c82c', nose: '#f0685c', phone: '#22387c', knob: '#4478c8', paw: '#ec7c3c', jewel: '#2c80e0' } },
    { name: 'Neonite', finish: { body: '#24387c', face: '#9088dc', ear: '#a894e0', eye: '#ec3c60', nose: '#1c1c2c', phone: '#24306c', knob: '#e84c5c', jewel: '#e84c6c' } },
    { name: 'Amazonian', finish: { body: '#1c8088', face: '#f4b898', ear: '#2ca4b4', eye: '#1ca4ac', nose: '#c03c4c', phone: '#34282c', knob: '#1c9098', paw: '#ec7c5c', jewel: '#e0503c' } },
    { name: 'Cryonic', finish: { body: '#146880', face: '#40b4c8', ear: '#2c98b0', eye: '#e0eef0', nose: '#1c5c70', muzzle: '#4cbccc', phone: '#144858', knob: '#2c8ca4', jewel: '#144c64' } },
    { name: 'Toraneko', art: 'toraneko', finish: { body: '#8c4c38', face: '#f09424', ear: '#f4b8b0', eye: '#5cd0b0', nose: '#e87464', muzzle: '#f4cc9c', phone: '#945844', knob: '#5c2c24', jewel: '#843c2c' } },
  ],

  // --- BKM Caps: War Face
  k9d9849fb: [
    { name: 'M.U.S.C.L.E Man Flesh (Unreleased)', finish: { body: '#f0bca4', pupil: '#e4a48c' } },
    { name: 'Pink DDDPAT', art: 'studdots', finish: { body: '#f4a8b4', ring: '#f0909c', eye: '#f4e8e0', pupil: '#d02c4c', stud: '#e43c50', tooth: WHITE } },
    { name: 'Ordnance Officer (Unreleased)', finish: { body: '#28272b', ring: '#a43028', eye: '#f0e8e0', pupil: '#7c1c1c', stud: '#b03c2c', tooth: WHITE } },
    { name: 'White Out', seed: 9, finish: { body: marble('#f0eeec', '#f0eeec', '#ecebe8', '#1c1b1f'), ring: WHITE, eye: '#1a191d', pupil: '#4c4c54', stud: WHITE, tooth: WHITE } },
    { name: 'Ocean Spray', seed: 3, art: 'blueflecks', finish: { body: marble('#5cc8c0', '#5cc8c0', '#4ca4c0', '#6050a8'), ring: '#3c94b0', eye: '#17151a', pupil: '#4c5058', stud: '#8ce0cc', tooth: WHITE } },
  ],

  // --- Booper-Omniclectic: Monkey
  k7dcf60a5: [
    { name: 'Teal', finish: { body: '#2f9488', ring: '#1c645c' } },
    { name: 'Baby Blue', finish: { body: '#70bcec', ring: '#2c70a4' } },
    { name: 'Light Purple', finish: { body: '#742a70', ring: '#481444' } },
    { name: 'Midnight Snow', finish: { body: '#465a86', face: '#3c4e7c', eye: '#3ca0e4', ring: '#142c5c' } },
    { name: 'Clockwork Purple', art: 'clockbrain', finish: { body: '#a884bc', eye: '#8cd0dc', ring: '#2c5c7c' } },
  ],

  // --- Crystal Pieces: Batonion
  ke8f302cd: [
    { name: 'The Origin (crystal)', finish: { body: '#28272c', visor: { ...fade('x', '#e8401c', '#ec6c1c', '#f0a82c'), clear: 0.5 }, suit: '#2e2e34', badge: '#f0b824', paw: WHITE } },
    { name: 'Achromat (Snowy)', finish: { body: '#28282d', visor: { ...flaked('#c4c0b0', '#f4f2ea', 0.3), clear: 0.4 }, suit: '#eceaea', badge: '#1c1b20', cape: '#a0a0a8', paw: WHITE } },
    { name: 'Blackink (crystal)', finish: { body: '#26252a', visor: clear('#e8304c', 0.5), suit: '#74747c', badge: '#ec5ca8', cape: '#ec5ca8', paw: WHITE } },
    { name: 'Blackink (nuclear)', finish: { body: '#26252a', visor: { ...flaked('#ec4c70', '#f8c4e0', 0.35), clear: 0.4 }, suit: '#74747c', badge: '#ec5ca8', cape: '#ec5ca8', paw: WHITE } },
    { name: 'The Villains (blue holo)', art: 'jokersmile', finish: { body: '#3cb83c', visor: { ...flaked('#2c8cd0', '#8ce4f0', 0.35), clear: 0.4 }, nose: '#e02c24', suit: '#7044a4', badge: '#1c9494', cape: '#e4c42c', paw: WHITE } },
  ],

  // --- Deathcaps: Oculon
  kdc56168f: [
    { name: 'Master', finish: { body: '#96989a', pupil: '#34343a' } },
    { name: 'Blackcherry Gaze', finish: { body: '#4a2446', eye: '#ecebec', pupil: '#17151a' } },
    { name: 'Purple Diesel', finish: { body: fade('z', '#7c3454', '#6c4c44', '#6c7c30', '#6c7c30'), eye: '#7c8c38', pupil: '#2c2c14' } },
    { name: 'Ocean of Europa', finish: { body: flaked('#2468c0', '#5c94dc', 0.12), pupil: '#143c7c' } },
    { name: 'Pink Milk', finish: { body: '#f49cba', pupil: '#b85c80' } },
  ],

  // --- Klaykaps: Kuma-o-nigiri
  kff8dc2a6: [
    { name: 'OG', finish: { body: '#f0eeec' } },
    { name: 'Sakura Mochi', finish: { body: '#ec8c78', nori: '#6c9c3c', nose: '#dc3c50', eye: '#e04c50', muzzle: '#f4b0a0', arm: '#f09c8c', ear: '#f8c4b8' } },
    { name: 'Sogurt', finish: { body: WHITE, nori: '#a8d0e8', nose: '#1c2448', eye: '#242c6c', ear: { c: ['#ecc83c', '#f0909c'], mix: 'split' } } },
    { name: 'Grape Ripple', seed: 7, finish: { body: marble('#f0ecf2', '#f0ecf2', '#d8bce4', '#a868c4'), nori: '#8c1ca0', nose: '#8c2ca0', eye: '#a860b8', muzzle: WHITE, arm: WHITE, ear: WHITE } },
    { name: 'Melon Ramune', finish: { body: '#acdcb8', nori: '#5cb034', nose: '#143c28', eye: '#1c5c38', muzzle: WHITE, arm: '#bce4c4', ear: '#e4546c' } },
  ],

  // --- Tokkipee: WASD and Arrow Sets
  ke37def6d: [
    { name: 'Strawberry Ice', finish: { body: clear('#eccccf', 0.7), top: clear('#f4dcde', 0.7) } },
    { name: 'Sakura Sundown', finish: { body: fade('z', '#f4b4e8', '#f08cdc', '#e85cd0', '#e044c8'), top: '#e44ccc' } },
    { name: 'Quadfreak’s Hyperfuse', seed: 5, finish: { body: { ...marble('#f1efec', '#f1efec', '#9044b8', '#3cc0d0'), scale: 1.1 } } },
    { name: 'Touch of Pink', finish: { body: clear('#ecd4c8', 0.7), top: clear('#f0dcd0', 0.7) } },
    { name: 'Valen I', finish: { body: clear('#e4c0b4', 0.6), top: clear('#ecd0c4', 0.6) } },
  ],

  // --- Clack Factory: 420s
  k952b6b3b: [
    { name: 'Green Thumb Green with Red Flower and Yellow Inlay - Toast', finish: { body: '#409440', leaf: '#b42c2c', rim: '#e8cc40' } },
    { name: 'Hack Orange - Toast', finish: { body: '#ec5c34', leaf: '#f4917a', rim: '#a02814' } },
    { name: 'Revenge Red with Yellow - O’Natural', finish: { body: '#bc1c2c', leaf: '#f0dc78', rim: '#741018' } },
    { name: 'Depth Black with Green Inlay - O’Natural', finish: { body: '#2a2630', leaf: '#242028', rim: '#44946c' } },
    { name: 'Revenge Red with White Inlay - Toast', finish: { body: '#cc242e', leaf: '#cc242e', rim: '#f4f0f0' } },
  ],

  // --- Gothcaps: Sunken Hellcap
  k4142e22d: [
    { name: 'Constellation Sinner', finish: { body: { ...flaked('#e0d0e0', '#a8c0f4', 0.25), clear: 0.4 }, seal: '#34262e' } },
    { name: 'Emerald Nightmare', finish: { body: { ...flaked('#c4b4e0', '#3cdcc8', 0.3), clear: 0.4 }, top: { ...flaked('#8cb0d8', '#3cdcc8', 0.45), clear: 0.4 }, seal: '#5c2cbc' } },
    { name: 'Nightmare Fuel', seed: 3, finish: { body: { ...marble('#19171e', '#221c2c', '#5c2454', '#2c2444'), flake: '#e06cc4', density: 0.22 }, seal: '#dccfc4' } },
    { name: 'Faerie Fire', finish: { body: flaked('#6c40b4', '#3c94f4', 0.18), top: { ...flaked('#4c6cd4', '#4cc4f4', 0.5) }, seal: '#161622' } },
    { name: 'Sakura Sunset (glow in the dark)', seed: 6, finish: { body: { ...marble('#1c1a22', '#24202c', '#c8a83c', '#2c2432'), flake: '#f07cc0', density: 0.3 }, seal: '#eceae4' } },
  ],

  // --- Jelly Key: Dragons of Eden, East Sea's guardians
  k403be545: [
    { name: 'Shulgan / 1u (SA R1)', seed: 3, finish: { body: { ...marble('#f0f2ee', '#e4e8e4', '#f0f2ee', '#8c9cb4'), clear: 0.4 }, dragon: '#1c6474', mane: '#2c94a0', head: '#e8e0d8', horn: '#e09c34' } },
    { name: 'Shulgan / 1.75u (SA R3)', seed: 8, finish: { body: { ...marble('#e8ece8', '#f0f2ee', '#dce4dc', '#6c7c9c'), clear: 0.4 }, dragon: '#1c5c70', mane: '#2c88a0', head: '#2c7c8c', horn: '#e09c34' } },
    { name: 'Vexus / 1u (SA R1)', seed: 4, finish: { body: { ...marble('#18203c', '#24345c', '#5c6c90', '#1c2848'), clear: 0.3 }, dragon: '#2464dc', mane: '#3c9cf4', head: '#e84c30', horn: '#d08440' } },
    { name: 'Terros / 1.75u (SA R3)', seed: 6, finish: { body: { ...marble('#f1ede8', '#f1ede8', '#f0d0bc', '#ec8c5c'), clear: 0.4 }, dragon: '#a02420', mane: '#3c2020', head: '#b82c20', horn: '#e8c08c' } },
    { name: 'Archion / 2.75u (SA R3)', seed: 5, finish: { body: { ...marble('#1c1c38', '#2c3050', '#54547c', '#1c1c30'), clear: 0.3 }, dragon: '#e05030', mane: '#ece4e0', head: '#e05030', horn: '#2c9c50' } },
    { name: 'Cyclonius / 2.25u (SA R3)', seed: 6, finish: { body: { ...marble('#26304c', '#34405c', '#7484a0', '#c8a03c'), clear: 0.3 }, top: '#2c3854', dragon: '#1c8c6c', mane: '#ece8e4', head: '#249474', horn: '#e07040', fall: '#d8ac38' } },
  ],

  // --- Nightcaps: Eggface, Sightless
  kf9eefe59: [
    { name: 'Describe Him To Me', art: 'goateeman', finish: { body: flaked('#bc7c94', '#ecb4c4', 0.25) } },
    { name: 'Soured Unit-01', art: 'souredunit', finish: { body: '#5c348c' } },
    { name: 'Flower Power (pink variant)', art: 'posies', finish: { body: { ...flaked('#ecdce8', '#f8d4f0', 0.25), clear: 0.5 } } },
    { name: 'Golden Friend', art: 'goldeyes', finish: { body: metal('#a48440') } },
    { name: 'White Albinauric', art: 'albinauric', finish: { body: '#b8c0c8' } },
  ],

  // --- Archetype: Clifford
  ked81e57: [
    { name: 'Stone (HP)', finish: { body: '#7c88a8', brow: '#94a0bc', eye: { c: '#2cdc6c', glow: '#2cdc6c' }, lip: '#94a0bc', crack: '#2c4c50' } },
    { name: 'Bliss Pink', finish: { body: '#e8ccc4', eye: '#2c2428', crack: '#c89c94' } },
    { name: 'Teenage Mutant', finish: { body: '#6040ac', brow: '#90a440', eye: WHITE, lip: '#90a440', crack: '#38246c' } },
    { name: 'Vaelorin', finish: { body: flaked('#26242c', '#b070d0', 0.06), eye: '#d880f0', lip: flaked('#302c3a', '#b878d8', 0.18), crack: '#5c2c80' } },
    { name: 'Sugma', seed: 4, finish: { body: marble('#1f1c1e', '#2c2422', '#c8341c', '#e8481c'), eye: '#1c1618', crack: '#c8341c' } },
  ],

  // --- Blank Beast Caps: SnoOper
  kfcb32f00: [
    { name: 'Greey', art: 'starfoil', finish: { body: '#848c90', lid: clear('#dce4e4', 0.4), hand: '#98a0a4' } },
    { name: 'BlacBlanc', finish: { body: '#54565c', lid: '#5c5e64', hand: '#989ca2' } },
    { name: 'Agus', art: 'agushair', finish: { body: '#e8e0cc', lid: '#e0d6ba', hand: '#e0d6ba' } },
    { name: 'LittleAlien', art: 'thirdeye', finish: { body: '#309460', lid: '#bcd030', hand: '#ccdc44' } },
    { name: 'Obliv 3.1', art: 'oblivmark', finish: { body: '#707a78', lid: '#808c8a', hand: { c: ['#ecac24', '#ac9ccc'], mix: 'split' } } },
  ],

  // --- Craftkey: Morphex
  k93d42907: [
    { name: 'Hyma', seed: 5, art: 'pent666', finish: { body: marble('#3c0c18', '#e42c20', '#5c1020', '#ec5020'), dome: '#a01830', horn: '#a850d0', gum: '#3c1820', tooth: '#d8d8ec' } },
    { name: 'Bat', art: 'batscar', finish: { body: '#28272b', gum: '#c88c70', tooth: '#ece4dc' } },
    { name: 'Stareye', seed: 3, finish: { body: marble('#24244c', '#d8d8ec', '#2c2c5c', '#8c84cc'), dome: clear('#8c80e8', 0.4), horn: '#bcb8e8', gum: '#2c2c44', tooth: '#e8e0c4', eye: '#c0b8f8' } },
    { name: 'Interlock', art: 'gearwork', finish: { body: { ...flaked('#bca888', '#ece4f4', 0.2), clear: 0.4 }, dome: { ...flaked('#c4b49c', '#f0ecf8', 0.15), clear: 0.5 }, horn: metal('#ac9050'), gum: '#8c7c5c', tooth: BONE, eye: '#5c4c34' } },
    { name: 'Aureon', seed: 6, finish: { body: marble('#3c4ca4', '#c8c8e4', '#8c80c8', '#4c5cb0'), dome: marble('#ec6c2c', '#2c4c80', '#ec6c2c', '#1c3868'), horn: '#f49c7c', gum: '#ec5828', tooth: '#ecd8d4', eye: '#2c74d0' } },
  ],

  // --- Deathcaps: Badluck
  ka039b9e8: [
    { name: 'Primer Grey', finish: { body: '#74787c', shade: '#c8ccd0', cane: '#94989c', drop: '#b0b4b8' } },
    { name: 'Redstone', finish: { body: clear('#b8181e', 0.4), shade: metal('#4c4446'), cane: metal('#5c5052'), drop: '#6c3830' } },
    { name: 'Acapulco Gold', seed: 3, finish: { body: { ...marble('#7c6c34', '#a88f3e', '#5c5030', '#8c7838'), metal: true }, shade: '#5ca034', cane: '#5c8c34', drop: '#8c4c34' } },
    { name: 'Mad Villian (blue)', seed: 5, finish: { body: marble('#2c1c1e', '#5c2420', '#3c1c1e', '#7c2c24'), top: marble('#2c1c1e', '#a83028', '#d84434', '#5c2420'), shade: '#e04838', cane: '#84848c', drop: '#3cacd0' } },
    { name: 'Blue Barely', finish: { body: clear('#74bcb4', 0.6), shade: { ...fade('x', '#3c8c9c', '#5c84ac', '#8c7cb8'), clear: 0.3 }, cane: '#3c848c', drop: '#3c8c94' } },
  ],

  // --- Dreadkeys: Altered Ego v2
  k79e61c07: [
    { name: 'Not So Turquoise', finish: { body: clear('#8c8cac', 0.3), skull: '#b4b8cc', eye: '#d8dce8', drip: '#18a0a0', socket: '#5c5c74' } },
    { name: 'Not Quite Yellow', finish: { body: clear('#9498b8', 0.3), skull: '#b4b4cc', eye: '#d8dce8', drip: '#ecdc2c', socket: '#5c5c74' } },
    { name: 'DCS Paperwork - Pink', finish: { body: '#ecb0d4', skull: '#e4d0dc', eye: '#e060b4', drip: '#94a4a0', socket: '#f0c8e0', hole: '#5c5c60', tooth: '#d0d8d4' } },
    { name: 'MW Voynich - Green Variant', finish: { body: clear('#18843c', 0.3), skull: '#bce0b4', eye: '#c0c85c', drip: '#44302a', socket: '#2c5c30', hole: '#e09824', tooth: '#e4f0d8' } },
    { name: 'Soul Eaters (Sort of Orange)', finish: { body: fade('z', '#9c1848', '#9c1848', '#ec9c1c', '#ec9c1c', '#ec9c1c'), skull: '#f0a020', eye: flaked('#a01c50', '#d85c8c', 0.3), drip: '#e8b0c8', socket: '#8c1844', hole: '#ec9c1c', tooth: '#d0c8b8' } },
  ],

  // --- Fraktal Kaps: Thupperhero
  ke152b69f: [
    { name: 'RANEBO', finish: { body: fade('x', '#d42820', '#ec7c1c', '#ecc824', '#2ca03c', '#1c60c4'), jowl: WHITE, eye: '#ccac6c', iris: '#2c2018', mouth: '#b4904c', ear: metal('#b09048') } },
    { name: 'Clouded Terror*', finish: { body: '#4c3498', jowl: '#2c2450', eye: '#3c2470', iris: '#3ce43c', mouth: '#3ce43c', brow: '#a8a4d0' } },
    { name: 'Bali Sunrise', finish: { body: clear('#e454d4', 0.4), jowl: clear('#6c98e4', 0.5), eye: '#f094e0', iris: '#ecb420', mouth: '#ecf4f4', brow: '#e0dcf4', ear: '#ecac1c' } },
    { name: 'Holy CR*P!', finish: { body: '#c4bcb0', iris: '#17151a', mouth: WHITE, ear: WHITE } },
    { name: 'Machine Man', art: 'appledots', finish: { body: '#ecdfda', eye: '#d02c44', iris: '#2c3c90', mouth: '#cc3440', ear: '#e04450' } },
  ],

  // --- Gothcaps: Brimcap V1
  kd27d0033: [
    { name: 'Undead Redux', finish: { body: fade('z', '#ccbcd4', '#c0a4cc', '#8c3c90', '#782c80'), seal: '#80c0d4' } },
    { name: 'Obsidian Nightmare', finish: { body: '#303234', seal: '#a0dcb4' } },
    { name: 'Prideful Purplefuse', finish: { body: metal('#74545c'), seal: '#2c948c' } },
    { name: 'Sacred Wedding Night', seed: 4, finish: { body: marble('#cc305c', '#cc305c', '#dc6488', '#b4cce8'), seal: '#cc4068' } },
    { name: 'Sakura Infused', finish: { body: flaked('#ccc0cc', '#8450b4', 0.35), seal: '#a0ecc8' } },
  ],

  // --- Grimey as Fuck: Type Beast
  k927be5f4: [
    { name: 'KLAWS', finish: { body: '#86868a', muzzle: '#d8d8d8', nose: '#4c4c50', eye: '#90ecd8', tongue: '#c43054', mouth: '#4c4c50' } },
    { name: 'OGTB (Nightwalker)', finish: { body: '#84807e', muzzle: '#6c686a', nose: '#1c1b1f', eye: '#e0dc7c', tongue: '#f09cbc', mouth: '#4c484c' } },
    { name: 'Night Sight', finish: { body: clear('#5c9028', 0.3), muzzle: clear('#b0d45c', 0.3), nose: '#34341a', eye: '#f0f8dc', tooth: '#e0f0c4', tongue: '#b4e060', mouth: '#3c5c1c', ear: clear('#b0d430', 0.4) } },
    { name: 'Tvx-Redvx', finish: { body: fade('z', '#2c2a2c', '#5c585a', '#e8e4e0', '#ece8e4', '#ece8e4'), muzzle: '#ece8e4', eye: '#1c1b1f', tongue: '#2c2a2e', mouth: '#1c1b1f', ear: '#2c2a2e' } },
    { name: 'Behemoth’s Bone', finish: { body: '#843f94', muzzle: '#54687a', nose: '#3c4854', eye: '#2cbcec', tooth: '#d8e8f4', tongue: '#d03030', mouth: '#4c2c54', ear: '#3cbce0' } },
  ],

  // --- Just Another Keymaker: Parakeyt
  k8c3cb85a: [
    { name: 'Corrupted Ruby', finish: { body: { ...flaked('#941c40', '#c84c70', 0.1), clear: 0.3 }, beak: '#9ca4bc', foot: '#a8b4c8' } },
    { name: 'Anniversary (White)', finish: { body: '#ece8e6', beak: '#e4745c', foot: '#e88470' } },
    { name: 'ROYGBV (Yellow)', finish: { body: '#ecc018', beak: '#f4d454', foot: '#f4dc6c' } },
    { name: 'Analog Dreams (Yellow)', finish: { body: '#e8ecbc', face: '#80ccdc', beak: '#d4a4e0', foot: '#cca8e0' } },
    { name: 'Red-Headed Lovebird', finish: { body: '#80dc88', face: '#f43870', bib: '#f4bc40', beak: '#c43050', foot: '#eca840' } },
  ],

  // --- Nightcaps: Nutria
  kfe601322: [
    { name: 'Fawn', finish: { body: '#a87c5c', base: '#44382f', claw: '#f0e4b8', nose: '#a83c3c' } },
    { name: 'Chris', finish: { body: flaked('#94989c', '#c4c8cc', 0.1), eye: '#3c94c8', nose: '#5c6064' } },
    { name: 'Rattus Chaoticus 04', seed: 4, finish: { body: marble('#b02c30', '#543c80', '#dc6830', '#2c4050'), eye: '#f08428', nose: '#5c1c20' } },
    { name: 'Rainbow Road B', finish: { body: fade('z', '#187444', '#187c84', '#1c5ca0', '#2c40b4'), base: '#40843c', eye: '#f49458', claw: '#1c8460', stripe: '#a0d0ec', nose: '#8cb0d0' } },
    { name: 'Queen of Refuse', finish: { body: metal('#4c4c60'), base: '#54422a', eye: '#2c84c8', claw: '#e06870', ear: '#945f28', tooth: '#d0d0d4', nose: '#d03030' } },
  ],

  // --- Raw Studio: Blank
  k420ad0d8: [
    { name: 'Noluv', art: 'noluv', finish: { body: WHITE } },
    { name: 'Kusozu', art: 'kusozu', finish: { body: '#efe4d0' } },
    { name: 'Mighty cat', art: 'mightycat', finish: { body: '#26283c' } },
    { name: 'The Brand', art: 'brandmark', finish: { body: '#2c1c16' } },
    { name: 'Sunflower field', art: 'sunflowers', finish: { body: '#3c9c3c' } },
  ],

  // --- SodieCaps: Plank
  k1dd3d64c: [
    { name: 'Good Wood', finish: { body: '#8c6a58', nail: '#a8b4c0' } },
    { name: 'Royal Purple', seed: 3, finish: { body: marble('#74509c', '#946cb8', '#5c3488', '#8058a8'), nail: '#e4a040' } },
    { name: 'Bloodwood', seed: 4, finish: { body: marble('#842024', '#5c1a1e', '#983034', '#742024'), nail: '#a0a8b0' } },
    { name: 'No Soliciting, black', art: 'goaway', finish: { body: '#8c745c', nail: '#48423c' } },
    { name: 'Coffer of the Blood Pact', finish: { body: metal('#7c404a'), nail: '#34282c' } },
  ],

  // --- Suited Up Keycaps: Patriarch
  k872d4283: [
    { name: 'Utah Meetup Proto', finish: { body: '#f0641c' } },
    { name: 'Dark Phase', finish: { body: '#2c292a', eye: '#e0e440' } },
    { name: 'Hot Punk', finish: { body: clear('#f43c54', 0.3), eye: '#f49cac' } },
    { name: 'Mariana', finish: { body: flaked('#1c3c78', '#4c74b4', 0.12), eye: '#e8ec50' } },
    { name: 'Uplink', seed: 3, finish: { body: { ...marble('#c42c50', '#e45070', '#5c1830', '#941f3a'), clear: 0.3 }, eye: '#8c1c34' } },
  ],

  // --- Crystal Pieces: Shazuski
  k5ac05bee: [
    { name: 'The Origin (crystal)', finish: { body: '#28272c', visor: { ...fade('x', '#ec4c1c', '#f0741c', '#f0a82c'), clear: 0.5 }, suit: '#b81c28', badge: '#f0c820', cape: '#ecc824' } },
    { name: 'Achromat (Snowy)', finish: { body: '#28282d', visor: { ...flaked('#c8c4b0', '#f4f2ea', 0.3), clear: 0.4 }, suit: '#acacb2', badge: WHITE, cape: '#bcbcc2' } },
    { name: 'Blackink (crystal)', finish: { body: '#26252a', visor: clear('#ec3858', 0.5), suit: '#2a292e', badge: '#ec5cac', cape: '#ec5ca8' } },
    { name: 'The Villains (Black Adam)', art: 'adamvisor', finish: { body: '#28272c', face: '#dcccb4', visor: clear('#1c1c26', 0.3), suit: '#2a292e', badge: '#f0dc20', cape: '#ecd020' } },
    { name: 'The Villains (yellow holo)', finish: { body: '#28272c', face: '#dcccb4', visor: { ...flaked('#a08418', '#ecdc40', 0.4), clear: 0.3 }, suit: '#2a292e', badge: '#f0dc20', cape: '#ecd020' } },
  ],

  // --- CYSM: BITE
  k36676f12: [
    { name: 'The Great White', finish: { body: '#748690', lip: WHITE, mouth: '#e8bcb8', fin: '#90a0a8', gill: '#1c2428' } },
    { name: 'Baby Pink', finish: { body: '#f4d4d8', lip: '#fbeaea', mouth: '#ecc4c8', eye: '#c89ca4', gill: '#e4b4bc' } },
    { name: 'Pink Domo', finish: { body: '#f4a4a0', lip: '#f8bcb8', mouth: '#cc3034', gill: '#fce4e0' } },
    { name: 'Scattered Petals', art: 'petalbite', finish: { body: '#b8cca0', lip: '#e8e0f4', mouth: '#b4c89c', eye: '#dcbc4c', gill: '#e8ece0' } },
    { name: 'HF Purple Core', finish: { body: '#54388c', lip: WHITE, mouth: '#2cbcbc', eye: '#2cccd0', fin: '#74747a', gill: '#e4dcf4' } },
  ],

  // --- Deathcaps x HWS: Revthulu
  kcdb651bb: [
    { name: 'Master', finish: { body: '#6c6862', socket: '#3c3a38' } },
    { name: 'Novel Nights', finish: { body: '#343a48', socket: '#17171d' } },
    { name: 'King’s Blood', seed: 5, finish: { body: marble('#ece4e4', '#d03850', '#cc9468', '#ece4e4'), socket: '#b83450', arm: marble('#ece4e4', '#ece4e4', '#d04c60') } },
    { name: 'Signature Red', finish: { body: '#dc2428', socket: '#a01418' } },
    { name: 'Blue Dreams', seed: 3, finish: { body: { ...marble('#7484a4', '#54848c', '#8488ac', '#6c94a0'), metal: true }, socket: '#a8c0d0' } },
  ],

  // --- Hello Caps: Vagabond
  k84033899: [
    { name: 'Smisktty', finish: { body: '#78a840', face: '#b8cc88', beak: '#ccd8a0', eye: '#5c943c', brow: '#8cb054' } },
    { name: 'Homecoming', art: 'tearbars', finish: { body: '#2064a4', face: '#e0dce8', beak: '#ccc8cc', eye: '#e43840', brow: '#6050b0' } },
    { name: 'Augur', art: 'palmleaf', finish: { body: '#ac5890', face: '#e4a8b8', beak: '#ecdcd8', eye: '#f0505c', brow: '#cc6ca0' } },
    { name: 'Coniferus', finish: { body: '#646c64', face: '#acbca4', beak: '#dce0cc', eye: '#2c7450', brow: '#4c9068', collar: '#4c6c54' } },
    { name: 'Tanuki', art: 'tanukimask', finish: { body: '#746c5c', face: '#945030', beak: '#4c2c20', eye: '#e4dce4', brow: '#3c2018', ear: '#f09084' } },
  ],

  // --- Jelly Key: Arcade Cabinets 2.0
  k49b7f98a: [
    { name: 'Neon Arcade Haus / Monster Hunter', art: 'lavabeast', finish: { body: '#f0ac20', base: '#743494', side: '#1ca47c', stick: '#2c78e0', plate: '#f0c040', slot: '#2cbc84' } },
    { name: 'Golden Coinlette / Treasure Ques', art: 'jungleloot', finish: { body: '#f0dc2c', base: '#eceef2', side: '#1c509c', stick: '#ec6c24', button: '#2c78b8', second: '#dc3c2c', plate: '#2c80b0', slot: '#1c60a0' } },
    { name: 'Golden Coinlette / Pong Balls', art: 'pinball', finish: { body: '#f0dc2c', base: '#eceef2', side: '#1c509c', stick: '#ec6c24', button: '#2c78b8', second: '#dc3c2c', plate: '#2c80b0', slot: '#1c60a0' } },
    { name: 'Blue Cloud 9 / Battle Tanks', art: 'battletanks', finish: { body: '#206cb8', base: '#eceef2', side: '#90ccac', stick: '#e44430', button: '#2c90dc', second: '#dc4c30', plate: '#2c80c0', slot: '#a0d02c', label: '#94ccf4' } },
    { name: 'Blue Cloud 9 / Flapping Birdo', art: 'flappy', finish: { body: '#206cb8', base: '#eceef2', side: '#90ccac', stick: '#e44430', button: '#2c90dc', second: '#dc4c30', plate: '#2c80c0', slot: '#a0d02c', label: '#94ccf4' } },
  ],
};
