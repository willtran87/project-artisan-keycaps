// Colorways matched by eye to archive photos, for the sculpts in models54.js and
// models55.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED28 = {
  // --- IISUDAS STUDIO: BOOM!
  k3cea294: [
    { name: 'carbon', finish: { body: { c: ['#4a4854', '#f0eeee'], mix: 'split' }, face: '#f8f6f4', rim: '#e08a34', ear: '#e89a3c', inner: '#f0a848', star: '#34323a', mark: '#f09a34', tongue: '#f09a90', tuft: '#34323a' } },
    { name: 'COCO', art: 'boomcoco', finish: { body: { c: '#a8321c', clear: 0.3 }, face: '#f8ece4', rim: '#24201f', inner: '#7c2420', star: '#1f1c1f', mark: '#f8f0ea', tongue: '#c82c24' } },
    { name: 'S', art: 'booms', finish: { body: '#26242a', face: '#f4e8dc', rim: '#7c2028', inner: '#f0e2d6', star: '#1d1a1e', mark: '#f4e8dc', nose: '#8c2028', tongue: '#8c2028' } },
    { name: 'MC', art: 'boomm', finish: { body: '#f0cc1c', face: '#eeeef8', rim: '#cc2430', star: '#c82430', mark: '#f2d024', lip: '#f0c81c', nose: '#d02c24', tongue: '#cc2424' } },
  ],
  // --- IISUDAS STUDIO: Desert War Eagle
  k138098f7: [
    { name: 'OG', finish: { body: '#74503f', feather: '#fbf5ea', beak: '#dc9c24', tip: '#c4c0ba', tooth: '#d4d6dc', iris: '#5c4038', goggle: '#282a38', lens: '#c4b4a0', cigar: '#dcbc90', glove: '#8c5c48', stud: '#282a38' } },
    { name: 'COCO', finish: { body: '#8c241e', feather: '#fdf0e6', beak: '#26222a', tip: '#f0e8e4', tooth: '#f6e8de', eye: '#322c34', iris: '#1a181c', goggle: '#a82a24', lens: '#26222a', cigar: '#a82420', stud: '#26222a' } },
    { name: 'RICH', art: 'wareaglerich', finish: { body: '#2a282e', feather: '#fdfdf8', beak: '#dcc41c', tooth: '#f8f8f4', goggle: '#26242a', lens: '#2c2a30', cigar: '#d4c020', glove: '#f0efe6', stud: '#d4dc30' } },
  ],
  // --- IISUDAS STUDIO: DEMON CAT
  k718fc969: [
    { name: 'black', finish: { body: '#2e3038', inner: '#22232a', crown: '#aab8d0', eye: '#b8c4d4', nose: '#1f2026', stitch: '#d0d4dc' } },
    { name: 'pink', finish: { body: '#f2c0e4', inner: '#f092b8', crown: '#dcd8f0', eye: '#fae4f8', pupil: '#ea6c9c', horn: '#e6def0', lobe: '#e8daf0', nose: '#f48cae', whisker: '#f2c0e4', stitch: '#f8c8e8' } },
    { name: 'KLAWS', art: 'demoncatgums', finish: { body: '#9a94a2', cheek: '#f0ecea', inner: '#c0bac4', crown: '#f0cc3c', eye: '#8cd0b8', pupil: '#c4303c', horn: '#eceae6', lobe: '#54708c', nose: '#4c4c58', whisker: '#c8323c', stitch: '#4c9c80' } },
  ],
  // --- IISUDAS STUDIO: MUTANT PANDA
  kbc949f0e: [
    { name: 'OG', finish: { body: '#eeeef4', ear: '#1f1e23' } },
    { name: 'NIJIA', finish: { body: '#64666e', muzzle: '#f4f4f6', ear: '#1f1e23', inner: '#d42c34', iris: '#d83440', tongue: '#dc2c3c' } },
  ],
  // --- Maison of the West: Neighborhood Watch
  kaab1cb94: [
    { name: 'OG', art: 'watchog', finish: { body: { c: '#ecdcc8', glow: '#c8a890' } } },
    { name: 'Stay Frosty', art: 'watchfrosty', finish: { body: clear('#e4e8f0', 0.4) } },
    { name: 'All Caps', art: 'watchallcaps', finish: { body: '#f4f2f4' } },
    { name: 'Rorschach', art: 'watchrorschach', finish: { body: '#34447c' } },
  ],
  // --- Maison of the West: #132
  k8937917a: [
    { name: 'OG', finish: { body: '#9078c0', mouth: '#1f1a2c' } },
    { name: 'Summer Pack', art: 'm132band', finish: { body: clear('#f0346c', 0.3), mouth: '#1c161c', eye: '#f05a88' } },
    { name: 'Summer Pack #2', finish: { body: clear('#c8dc48', 0.35), mouth: '#1c1c18', eye: '#d0ec80' } },
    { name: 'Imitation Cherry Flavor', art: 'm132cherry', finish: { body: clear('#cc2440', 0.25), mouth: '#1c181c' } },
  ],
  // --- Maison of the West: El Tulipan
  kf2ad3cec: [
    { name: 'Soledad (deux)', finish: { body: { c: '#dcdcdc', clear: 0.5, flake: '#ffffff', density: 0.12 }, petal: '#f2e03c', back: '#cc9c1c', stem: '#1c5c50' } },
    { name: 'Morado', finish: { body: { c: '#d4d2dc', clear: 0.5, flake: '#ffffff', density: 0.12 }, petal: '#6450a8', back: '#443480', stem: '#1c8464' } },
    { name: 'Summer Pack', finish: { body: clear('#f4386c', 0.3), petal: '#fc6c94', back: '#f44c7c', stem: '#f85c88' } },
  ],
  // --- Maison of the West: Fahrenheit 451
  kfd259aea: [
    { name: 'Summer Pack', finish: { body: clear('#ec3470', 0.3), flame: '#fb84b0', front: clear('#f4447c', 0.25) } },
    { name: 'Summer Pack #2', finish: { body: '#b4c43c', flame: '#d8ee74', front: '#dcf07c' } },
    { name: 'Nostalgie', art: 'fahrenheitglitter', finish: { body: '#34343a', flame: '#54283a', front: flaked('#54404a', '#b06880', 0.25) } },
  ],
  // --- DCcaps: Piggie
  k449a00df: [
    { name: 'Original', finish: { body: '#fce8e2', snout: '#f4b0d4' } },
    { name: 'Lime', finish: { body: '#8c8488', snout: '#bcf45c' } },
    { name: 'Monochrome', finish: { body: '#2a2c32', snout: '#a8acb8' } },
  ],
  // --- DCcaps: Baby Dragon
  k77e1d078: [
    { name: 'Crouching Tiger, Hidden Dragon', finish: { body: { c: '#3c3222', flake: '#8c7640', density: 0.16 }, horn: '#302a24', eye: '#1c1a18', hole: '#241f18' } },
    { name: 'Lime', finish: { body: '#b4f024', horn: '#f0f4ec', eye: '#2c3034', hole: '#3c6c14' } },
  ],
  // --- DCcaps: Neko
  k3768d6f7: [
    { name: 'Ashen Fold', art: 'nekoashen', finish: { body: '#a0a2a8', ear: '#54545c', nose: '#f49a98', muzzle: '#f4f0f2', foot: '#f2f0f2', pad: '#e8cce0' } },
    { name: 'Calico', art: 'nekocalico', finish: { body: '#f4f4f8', ear: '#d89038', nose: '#f4ccc4', pad: '#e8dcf0', eye: '#a08c3c' } },
  ],
  // --- DCcaps: Cotton Ball
  kc9f7e0c7: [
    { name: 'Snowball', finish: { body: '#fbfaf0', nose: '#f6b4b8', pad: '#f9ccce', fluff: '#ffffff' } },
    { name: 'Cloudy', finish: { body: '#4c4a50', nose: '#fcc0a8', fluff: '#56545a' } },
  ],

  // --- Nubbinator: Generic Alien
  kcd35ff79: [
    { name: 'Cheese', finish: { body: '#f8d826', hollow: { c: '#e4ac18', matte: true } } },
    { name: 'Copper Rust', finish: { body: { c: ['#2c1c1c', '#6a3428', '#8a4a34'], mix: 'fade', axis: 'z', flake: '#b8745c', density: 0.05 }, face: { c: '#8c4a3c', flake: '#e0a080', density: 0.05 }, hollow: { c: '#241a1c', matte: true } } },
    { name: 'B-Stock', finish: { body: '#56545a', face: '#ece6dc', hollow: { c: '#4a484a', matte: true } } },
  ],
  // --- Nubbinator: Don’t Panic
  k3a27763: [
    { name: 'Apple Green', finish: { body: { c: '#449e28', flake: '#7cbc3c', density: 0.05 }, gum: { c: '#3a8426', flake: '#c8963c', density: 0.16 }, tooth: '#55ac38' } },
    { name: 'Mint', finish: { body: '#bce2ce', gum: '#8cc0a4', tooth: '#c4e8d6' } },
    { name: 'Cheese', finish: { body: '#fcc422', gum: '#e49c14', tooth: '#fccc3c' } },
  ],
  // --- Nubbinator: Deckerson
  kbb026e2: [
    { name: 'Miami', finish: { body: '#f2507c', deck: '#a8d08c' } },
    { name: 'Miami Variant', finish: { body: '#b4d094', deck: '#f4587e' } },
  ],
  // --- Nubbinator: Buckling Springs Dolly
  kb8a2dc47: [
    { name: 'Master', finish: { body: '#c4c0c4', face: '#c0b678', horn: '#d0c484', ear: '#c4c0c4', eye: '#b8b2b8', nose: '#c0b678', tooth: '#dcd8d4', mouth: '#4a4438' } },
    { name: 'v2 B-Stock', finish: { body: clear('#8aa49c', 0.35), face: '#c42cb0', horn: '#e8489c', ear: '#d83cae', eye: '#f8648c', nose: '#f8648c', tooth: '#c83cb4', mouth: '#2a1024' } },
  ],
  // --- BasilKeys: Cosmoboots
  k5ab76fa4: [
    { name: 'Sherbert', finish: { body: fade('y', '#a8c0f4', '#bca8ec', '#e8a8d0'), earl: '#eca4cc', earr: '#a886d8', inner: '#f0a0c8', ring: '#b896e0', chin: '#eca0d0', glass: '#84b8ec', eyel: '#24489c', muzzle: '#f0e6c0', heart: '#e490c8', nose: '#f08cc0', box: '#9c84d8' } },
    { name: 'Cosmic', finish: { body: fade('y', '#e03c98', '#d858ac', '#48b4dc'), earl: '#20c4dc', earr: '#ae8cdc', inner: '#f2eef2', ring: '#e44ea4', chin: '#24c0dc', glass: { c: '#26232c', flake: '#8c88a0', density: 0.12 }, eyel: '#e078c0', eyer: '#40b4d0', muzzle: '#f2f0f0', heart: '#48b4dc', nose: '#6444b4', box: '#f0eef0' } },
    { name: 'Magic', finish: { body: fade('y', '#2c80e4', '#3a68dc', '#6450cc'), earl: '#6a4ecc', earr: '#3c82e4', inner: '#dcc4ec', ring: '#7c50c8', chin: '#6c5cd4', glass: { c: '#d08cc8', flake: '#f4d0ec', density: 0.25 }, eyel: '#2c50b0', muzzle: '#f0e4bc', heart: '#ec3c84', nose: '#ec4c84', box: '#6cd8d8' } },
  ],
  // --- BasilKeys: Purrgatory
  k689817a2: [
    { name: 'OG', finish: { body: '#dc62dc', ear: '#f04cc4', bone: '#e4dcd6', muzzle: '#f6e6f2', inner: '#f8e4ec', eye: '#241c24', nose: '#f02c94', hole: '#a89c98', tooth: '#f2ece4', collar: '#9cb4ec', bell: '#f49c2c' } },
    { name: 'BloB', finish: { body: '#24232a', bone: '#ece4e0', muzzle: '#f4f0ee', eye: '#6c6c74', nose: '#1a191e', hole: '#b0a6a0', tooth: '#f8f4f0', collar: '#8c8a74', bell: '#d0ccc4' } },
    { name: 'Beige', finish: { body: '#aaa694', bone: '#e2dad8', muzzle: '#f0ebe8', eye: '#1f1e22', nose: '#8c8a74', hole: '#a69c94', tooth: '#f2ece8', collar: '#8a8874', bell: '#eab41c' } },
  ],
  // --- BasilKeys: Beta Gertie
  k66956166: [
    { name: 'Beta', finish: { body: '#9c4824', comb: '#e02c28', beak: '#f0bc1c', eye: '#17151a' } },
    { name: 'Pumpkin', art: 'betagertievine', finish: { body: '#f87a14', comb: '#e4401c', beak: '#e03c20', eye: '#f4b41c', wing: '#ec4c18' } },
  ],
  // --- BasilKeys: Blank
  kd2bc975d: [
    { name: 'Black Marble', art: 'basilblankveins', finish: { body: '#25242c' } },
    { name: 'Unicorn', finish: { body: { c: ['#54d0e0', '#cc6cc4', '#4c90d4', '#f07cb8', '#9468c8'], mix: 'marble', scale: 0.8 } } },
  ],
  // --- Inkblot Caps: Blank R1
  ke628229c: [
    { name: 'Midnight', art: 'blankr1midnight', finish: { body: fade('y', '#74c4dc', '#7cccde', '#4c7cc8', '#2c36a0', '#222878') } },
    { name: 'Mi corazón', art: 'blankr1heart', finish: { body: '#fc8c90' } },
    { name: 'Night Clouds', art: 'blankr1night', finish: { body: '#24343c' } },
    { name: 'Calcifer', art: 'blankr1calcifer', finish: { body: '#d8443e' } },
    { name: 'The Scream', art: 'blankr1scream', finish: { body: '#1f1f25' } },
  ],
  // --- Inkblot Caps: Blank V2
  k1b4db622: [
    { name: 'Beige', finish: { body: '#dcd4b4', glove: '#e2dec6', dart: '#1f1e22' } },
    { name: 'Dark Taro', finish: { body: '#2c2b2c', glove: '#b8a4dc', dart: '#ecd440' } },
    { name: 'Light Taro', finish: { body: '#c8b0e4', glove: '#2c2826', dart: '#58c0b4' } },
  ],
  // --- Inkblot Caps: Stalker
  k7651a9d7: [
    { name: 'Enie', art: 'stalkerenie', finish: { body: '#1f1e23', pit: '#121116', lip: { c: '#ff8a34', glow: '#ff9c48' }, eye: { c: '#fff0f4', glow: '#ffffff' }, pupil: { c: '#f03c94', glow: '#ff60ac' } } },
    { name: 'Poker', art: 'stalkerace', finish: { body: '#f0edea', pit: '#23222a', lip: '#d8284a', eye: '#f6f3f0', pupil: '#d42c40', other: '#1d1b20' } },
  ],

  // --- KrakenKap: Cacodemon v2
  k1a6cd0fc: [
    { name: 'OG', finish: { body: '#dc2c2c', eye: '#f2ece0', iris: '#5c8c74', pupil: '#1c2422', tooth: '#f6f2e8', horn: '#fff3da' } },
    { name: 'Carbon', art: 'cacohornroots', finish: { body: flaked('#7c7472', '#b8b2ac', 0.12), brow: '#b4aca8', ridge: '#f49020', bump: '#6c6664', eye: '#f08c1c', iris: '#f4f2ee', pupil: '#b8b4b0', tooth: '#f4eedc', horn: '#fff2c8', fold: '#f0861c' } },
    { name: 'Patina', art: 'cacopatina', finish: { body: '#a4c4b4', eye: '#7c5440', iris: '#a4c4b4', tooth: '#8c5c44', horn: { c: '#8c5238', metal: true }, fold: '#96583c', ridge: '#9cc0b0' } },
    { name: 'Daisy', art: 'cacodaisy', finish: { body: '#6c6b72', brow: '#74737a', ridge: '#28272b', eye: '#19181b', iris: '#f0cc1c', pupil: '#8c7010', tooth: '#f2f1ee', horn: '#f4f3f0', claw: '#f0c814', fold: '#222124', flap: '#f0c814' } },
    { name: 'Modo', finish: { body: '#3c3a3e', ridge: '#54d0b8', bump: '#b0aeae', eye: '#48c8b0', iris: '#f2f0ec', pupil: '#e03c34', tooth: '#eeebe4', horn: '#e04440', nub: '#48c4ac', claw: '#eeeae0', fold: '#48c4ac', flap: '#dc403c' } },
  ],
  // --- KrakenKap: Kong
  k2a8c4660: [
    { name: 'Shoko Kong', finish: { body: clear('#8cb0b0', 0.35), hair: '#f2f4f2', ear: clear('#98bcb8', 0.4), sprig: '#84c4e4', plaster: '#f8f8f6', eye: '#f8f8f6', jaw: clear('#94ccd0', 0.35), hole: '#4c7074' } },
    { name: 'Donkey Kong', art: 'kongpupils', finish: { body: '#f0d494', hair: '#6c4634', sprig: '#28a828', plaster: '#f8f6f2', eye: '#f2efe8', hole: '#9c6c3c' } },
    { name: 'Mono', art: 'kongmono', finish: { body: '#38373d', hair: '#f0eff2', ear: '#38373d', sprig: '#e4e3e8', plaster: '#f4f3f4', eye: '#dcdce4', hole: '#0e0d10' } },
    { name: 'Modo', finish: { body: '#b4b2b4', hair: '#38353a', ear: '#44c4ac', ear2: '#ec5c58', sprig: '#f0e8dc', plaster: '#f2ece0', eye: '#48ccb0', eye2: '#ec4c4c', hole: '#58565a' } },
  ],
  // --- KrakenKap: BuBloe
  k8fc87442: [
    { name: 'Mictlan', art: 'bubloemictlan', finish: { body: '#3c3a40', skull: '#38363c', fang: '#f6f5f2', socket: '#121114', mouth: '#8c6cb8', tongue: '#d42c24', star: '#fcbc34', glove: '#f4b81c', cuff: '#e03424', drip: '#f08c20', splat: '#e84c24' } },
    { name: 'Blood Moon', art: 'bubloemoon', finish: { body: '#403a3c', skull: '#e84430', socket: '#a82c20', mouth: '#7c3028', tongue: '#7c3028', star: '#7c3028', glove: '#f4a024', drip: '#ec4030', splat: '#ec4030' } },
    { name: 'Aschente', art: 'bubloespots', finish: { body: '#f8b89c', skull: '#5c38a0', socket: '#36206c', fang: '#fbeef0', mouth: '#4c2c94', star: '#ecd454', glove: '#fbe6ec', drip: '#fcc05c' } },
    { name: 'Daisy', art: 'bubloedaisy', finish: { body: '#6a696e', lip: '#36353a', skull: '#36353a', socket: '#121114', mouth: '#4c4b50', star: '#f0c020', glove: '#f6f5f2', cuff: '#f4c41c', drip: '#f4f2ea', splat: '#f0cc20' } },
  ],
  // --- MUBAI: Pilot Duck
  k667f2c75: [
    { name: 'Camo', art: 'duckcamo', finish: { body: '#6c7458', face: '#efe8dc', eye: '#1e1d20', spiral: '#f0ede6', bill: '#e8a068', scarf: '#50546c', goggle: '#5c624c', rim: '#d8bca4', pad: '#424a36' } },
    { name: 'Neon', art: 'ducklenses', finish: { body: '#5464d0', face: '#a030a4', eye: '#ecc438', spiral: '#3c2450', eye2: '#222028', cross: '#f0d038', bill: '#fcb42c', scarf: '#34323a', rim: '#d438b8', goggle: '#5464d0', pad: '#8c3cac', lens: '#7cb4e0' } },
    { name: 'Composition', art: 'duckdots', finish: { body: '#d83038', face: '#f4d8ac', eye: '#f2f0ea', spiral: '#33343e', eye2: '#26262c', cross: '#f2f0ea', bill: '#f8dc34', scarf: '#50507c', goggle: '#4a4a7c', pad: '#4c4c70' } },
    { name: 'Jack', art: 'duckjack', finish: { body: '#3e3644', face: '#fae8dc', eye: '#e85428', spiral: '#40181c', eye2: '#28161c', cross: '#ec5828', bill: '#ec4028', scarf: '#5838a0', goggle: '#5038b0', pad: '#ec5c24' } },
    { name: 'Terry', finish: { body: '#5c343c', face: '#1c9080', eye: '#ece4dc', spiral: '#6c1c2c', bill: '#ec9430', scarf: '#1c8474', goggle: '#50363c', rim: '#d4cac0', pad: '#683840' } },
  ],
  // --- MUBAI: BB-Bear v2
  k39f11f54: [
    { name: 'Taco', finish: { body: '#f8d030', fur: '#94603c', muzzle: '#dcb48c', bottle: '#a83cc0', lid: '#a8b4c4' } },
    { name: 'Aqua', art: 'bearcowspots', finish: { body: '#4cd4c4', fur: '#ebe8ee', muzzle: '#fbf9fa', inner: '#f4ecf0', bottle: '#a4b0ec', lid: '#e4e4f6', sole: '#e2e0e8' } },
    { name: 'Blossom', art: 'bearcowspots', finish: { body: '#f8b4cc', fur: '#fbdde8', ear: '#fae4ec', muzzle: '#fbf8f8', bottle: '#f88880', lid: '#fbd4d8', sole: '#f2ecf0' } },
    { name: 'Kuma', art: 'bearblush', finish: { body: '#cc2024', fur: '#46444a', muzzle: '#f2eeea', ring: '#f4f2ee', eye: '#1a191c', bottle: '#96705a', lid: '#96705a', sole: '#dcdcde' } },
  ],
  // --- MUBAI: Vesalius
  k27437161: [
    { name: 'OG', finish: { body: '#403f46', face: '#c8a47c', ring: { c: '#c88454', metal: true }, cap: '#4a4a54', word: '#5c5c66', edge: '#24242a', tab: '#98a0b0', frown: '#7c5c40' } },
    { name: 'Energy', finish: { body: '#4a4a50', face: '#8c909e', frown: '#484c58', ring: '#b8e028', cross: '#8cac34', cap: '#3a3a40', word: '#2c2c30', edge: '#b4dc2c' } },
    { name: 'Bye Bye', finish: { body: '#8444d0', face: '#bc8c64', frown: '#74503a', ring: '#d4dcec', cap: '#dce2ec', word: '#f4f6fa', edge: '#7838c4', tab: '#7434c4' } },
  ],
  // --- okeydokey studio: Froggo
  k106918d1: [
    { name: 'OG Light Green', finish: { body: '#dce4cc', eye: '#2c2c2c', dot: '#2c2c2c', halo: '#e4e4d0', cheek: '#ffac80', nostril: '#4c4c40', spot: '#6c7464' } },
    { name: 'OG Dark Green', finish: { body: '#84a07c', eye: '#262626', dot: '#262626', halo: '#e8ddc8', cheek: '#ffa474', nostril: '#2c3428', spot: '#c4d4b8' } },
    { name: 'Fern (DSA Nature Witch collab)', finish: { body: '#f5f5c2', cheek: '#e8c4d0', nostril: '#d4c888' } },
    { name: 'Moss (DSA Nature Witch collab)', finish: { body: '#c4dc74', cheek: '#f0c8c8', nostril: '#c0dc84' } },
    { name: 'Blossom (DSA Nature Witch collab)', finish: { body: '#fbe0e8', cheek: '#e4a0bc', nostril: '#dcaec0' } },
  ],
  // --- okeydokey studio: Birdo
  kff98665f: [
    { name: 'Blue', finish: { body: '#f8f6f5', head: '#a4c4d0', beak: '#f8c878', cheek: '#ffac98', wing: '#8c888c' } },
    { name: 'White', finish: { body: '#f8f7f7', cheek: '#ffb4a0', beak: '#fad070', wing: '#6c5c5c' } },
    { name: 'Yellow', finish: { body: '#f8f6f5', head: '#fce080', beak: '#f08464', cheek: '#ffa088', wing: '#948c90' } },
  ],
  // --- okeydokey studio: Gus
  k2caef320: [
    { name: 'Halloween 2021 (OG)', finish: { body: '#fbfafa', cheek: '#fcc8c4' } },
    { name: 'Halloween 2022 (GID)', finish: { body: { c: '#c4e8f8', glow: '#5cbcf0' }, cheek: '#88a4c8' } },
    { name: 'Skeleton', finish: { body: '#585a62', cheek: '#f0bcbc', rib: '#f0f2fa', eye: '#121216' } },
  ],

  // --- SM caps: SM X GSK - Lion dance
  k7d97b593: [
    { name: 'BW', finish: { body: '#2f2d31', ring: '#f2f0f0', pupil: '#2b292e', spark: '#f6f5f4', nose: WHITE, gem: '#38363b', fang: WHITE, face: '#efedec', look: '#222025', curl: '#f0efee', paw: WHITE, nail: '#2f2d31', robe: marble('#2f2d31', '#37353a', '#e4e4e4') } },
    { name: 'Jiangshi', art: 'lionjiangshi', finish: { body: '#3d6c5e', pupil: '#642536', spark: '#dcf2ea', nose: '#6254b8', gem: '#5a2230', stone: '#c4e6da', fang: '#eeece6', face: '#a6aeb8', look: '#bfe4e0', curl: '#aeeab4', lip: '#2f5a50', paw: '#a9b8b2', nail: '#e9e7dd', robe: '#2f5f52' } },
    { name: 'Zero Two', art: 'lionzerotwo', finish: { body: '#e02c36', pupil: '#46bc62', nose: '#f27c9c', gem: '#f2efec', stone: '#ee7030', fang: '#f6f4f0', face: '#f0eae8', look: '#ee7434', curl: '#ee7434', lip: '#3cc658', paw: '#dfe0e2', nail: '#ee7434', robe: '#96182a' } },
    { name: 'Mictlan', art: 'lionmictlan', finish: { body: '#2a282d', ring: '#8a4cc0', pupil: '#2cbcb8', spark: '#f4408c', nose: '#f4408c', gem: '#2cbcb8', stone: '#f4408c', fang: '#eab43c', face: '#eeeaec', look: '#f4508e', curl: '#2cbcb0', lip: '#f4408c', tusk: '#2cb4b0', paw: '#343338', nail: '#77757f', robe: marble('#343338', '#f4408c', '#d8b02c') } },
    { name: 'Hyper', art: 'lionhyper', finish: { body: '#1fa2b4', ring: '#e2dcec', pupil: '#6c3a94', spark: '#d6dadc', nose: '#6f6a4c', gem: '#66634c', stone: '#c3c8ca', fang: '#e2e6e6', face: '#e8e2ea', look: '#7a4aa4', curl: '#1fa2b4', tusk: '#7a3c98', paw: '#1fa2b4', nail: '#77724e', robe: '#7a3c98' } },
  ],
  // --- SM caps: Blind Faith
  kd30cff2c: [
    { name: 'OG', art: 'blindtears', finish: { body: '#2b2c31', coif: '#eceeec', face: '#ecd0bc', lip: '#dca894', band: '#383b42', bead: '#70757f' } },
    { name: 'OG Va', art: 'blindstitch', finish: { body: '#26272b', coif: '#eef0ee', face: '#ecd2c0', lip: '#d8a490', band: '#302f34', bead: '#4e525c' } },
    { name: 'San', art: 'blindsan', finish: { body: '#d8dcda', coif: '#e2e6e4', face: '#e6c8ba', lip: '#d8a698', band: '#e6e9e6', bead: '#eceeec' } },
    { name: 'Grit', art: 'blindgrit', finish: { body: { c: ['#6e5a62', '#7a6a64', '#585056'], mix: 'marble' }, coif: '#a3a496', face: '#ecdcd0', lip: '#dcbcae', band: '#7a5638', bead: '#8d8678' } },
  ],
  // --- SM caps: Dudu
  k24230edf: [
    { name: 'Porco Rosso Va', finish: { body: '#8fa898', top: '#efd9d2', ear: '#4a4042', brow: '#2c2a30', mark: '#6b4c3c', eye: '#2c2a30', pupil: '#5a9ee4', snout: '#f0a8c8', nostril: '#dc7ca6', bow: '#ccb29c' } },
    { name: 'Goblin', finish: { body: '#7c4344', top: '#864a4a', ear: '#96514f', brow: '#262428', eye: '#ecea24', pupil: '#222024', snout: '#ee7e8e', nostril: '#c84e62', tusk: '#dcdcd8', bow: '#4fb4b0' } },
  ],
  // --- Stone Keys: Goggles
  k93cda8f: [
    { name: 'Fizzy Snaps', finish: { body: flaked('#a0ae30', '#dce070', 0.22), shell: clear('#6b7c64', 0.5), frame: '#3c2c8c', lens: '#f6efe6', swirl: '#d8483c' } },
    { name: 'Business Casual', finish: { body: clear('#8b8d8c', 0.35), shell: clear('#b4b4aa', 0.5), frame: '#25233c', lens: '#dcdcd0' } },
    { name: 'Bargain warrior', finish: { body: '#2c211c', shell: clear('#85796c', 0.5), frame: '#2c211c', lens: '#e0581c' } },
    { name: 'Lift Ticket', finish: { body: clear('#dce4f0', 0.2), shell: clear('#c0c4bc', 0.5), frame: '#d6e2f4', lens: '#1f7cf0' } },
    { name: 'Holidaze proto', finish: { body: flaked('#dc3044', '#f08a90', 0.08), shell: clear('#eaa49c', 0.45), frame: '#2b2026', lens: '#eeca98', swirl: '#d43434' } },
  ],
  // --- Stone Keys: Bad Pig
  kbb730989: [
    { name: 'OG', finish: { body: '#20222c', eye: '#d4d6da', tooth: '#e8d68e', gum: '#14141a' } },
    { name: 'Glitter Bomb', finish: { body: flaked('#262c74', '#8cc4f0', 0.28), snout: flaked('#343c8c', '#b4e4ff', 0.3), eye: '#101018', tooth: '#efe2a6', gum: '#171a44' } },
    { name: 'Sweet Tooth (P)', finish: { body: clear('#d597a4', 0.25), snout: '#dc1688', muzzle: '#d6127e', eye: '#1c181c', tooth: '#f8f6f6', gum: '#9c0c5c' } },
    { name: 'Sweet Tooth (B)', art: 'badpigblue', finish: { body: clear('#cda2a8', 0.25), snout: '#3c92d2', muzzle: '#2e86c8', eye: '#1c181c', tooth: '#f8f8f8', gum: '#1a5a94' } },
  ],
  // --- Stone Keys: City Pigeon
  k23aadd2: [
    { name: 'Imaginary Friend', art: 'pigeonfriend', finish: { body: '#756f82', rim: '#f0c020', eye: '#1c1a22', cere: '#b4b6ba', beak: '#d6d8b0' } },
    { name: 'BTGGF', art: 'pigeonbtggf', finish: { body: '#222126', eye: '#dde1e4', cere: '#8e8e92', beak: '#f2f1ee' } },
    { name: 'Cash Grab', art: 'pigeoncash', finish: { body: clear('#5a604c', 0.3), eye: '#f4f2ee', cere: clear('#8b9084', 0.5) } },
    { name: 'Test No. 7', art: 'pigeontest', finish: { body: { c: ['#a2a2aa', '#46288c', '#8f90a0', '#38207c'], mix: 'marble', scale: 0.7 }, eye: '#9420b4', cere: clear('#3a9cb4', 0.4), beak: clear('#5e7c98', 0.5) } },
  ],
  // --- Tech. Stoned. Amish.: Time
  k80572206: [
    { name: 'Carbon Aztec Gold', finish: { body: '#4c4238', frame: metal('#80602a'), post: metal('#94702c'), glass: metal('#7a6034'), sand: metal('#a8843c'), pit: '#5c482a' } },
    { name: 'Deep Blue', finish: { body: '#24364a', frame: '#26303e', post: '#2a3c50', glass: '#303a4a', sand: '#7c8490', pit: '#26303e' } },
    { name: 'Tex Green', finish: { body: clear('#3cc850', 0.15), frame: clear('#34bc6c', 0.15), post: '#a4e070', glass: '#4cc09c', sand: '#8ad8bc', pit: '#24a060' } },
    { name: 'Brass Monkey', finish: { body: metal('#7c7038'), frame: metal('#8a7c3c'), sand: metal('#b4a458'), pit: '#706432' } },
    { name: 'Tri-Metal (Cold Cast, 1/1)', finish: { body: metal('#5c4838'), frame: metal('#8a6446'), glass: metal('#6c5442'), sand: metal('#a89888'), pit: '#5c4634' } },
  ],
  // --- Tech. Stoned. Amish.: Digman v1
  k9a971c43: [
    { name: 'OG', finish: { body: '#967e74', eye: '#26262a', lip: '#8e2c44' } },
    { name: 'Single Color', finish: { body: '#2c4c98' } },
    { name: 'Glow (GID)', finish: { body: { c: '#d8e88c', clear: 0.25, glow: '#c4f060' } } },
  ],
  // --- Tech. Stoned. Amish.: Digman v2.5
  kd17ebbb7: [
    { name: 'Elven Stash', finish: { body: { c: ['#827a60', '#666048', '#a0925c'], mix: 'marble', clear: 0.35 }, foot: flaked('#1c6a6a', '#3c9890', 0.1), eye: clear('#a8a496', 0.4), lip: flaked('#2c9c90', '#8cecd4', 0.2) } },
    { name: 'Festive Sparkles', art: 'digmanfestive', finish: { body: clear('#88c098', 0.35), foot: clear('#94c0a0', 0.3), lip: '#a8e4bc' } },
    { name: 'Brass Monkey', finish: { body: flaked('#94863c', '#b8a858', 0.1), foot: flaked('#877a38', '#a89a50', 0.1), eye: '#a89a4c', lip: '#aa9a48' } },
  ],
  // --- Unbranded.caps: Symmetry
  ka518d0b1: [
    { name: 'Trash Can', finish: { body: metal('#77746c'), eyel: metal('#8494a6'), eyer: metal('#5038a0'), nose: metal('#a4ac3c'), eara: metal('#c0703c'), earb: metal('#6e647a'), mouth: metal('#7e4a64'), tongue: metal('#74405c'), tooth: '#b096a6', pit: '#2c2830' } },
    { name: 'Aluminium Haze', finish: { body: { c: ['#5a3c78', '#5c4080', '#8c8878'], mix: 'marble', flake: '#a89cc0', density: 0.08 }, eyel: metal('#a8a292'), tongue: flaked('#6a4a90', '#a89cc0', 0.08), earb: { c: ['#604484', '#a09a8c'], mix: 'marble', metal: true }, tooth: '#d0cab8', pit: '#382850' } },
    { name: 'Not Encore', finish: { body: clear('#728892', 0.25), eyel: clear('#929cb0', 0.2), tooth: '#b4bccc', pit: '#3c4c54' } },
    { name: 'Bondi Blue', finish: { body: clear('#187c90', 0.3), eyel: clear('#3a90a2', 0.25), tooth: '#62b0c0', pit: '#0c5262' } },
    { name: 'Abstract', finish: { body: { c: ['#1f1e22', '#a4c0c0', '#2a292e', '#7cacb0'], mix: 'marble' }, eyel: '#5cc6d0', iris: '#f48c84', tooth: '#98e0e4', pit: '#24282c', tab: '#5cc6d0' } },
  ],

  // --- Unbranded.caps: Special Editions
  kbf5124b: [
    { name: 'EVA-01 WE', art: 'specialeva', finish: { body: '#7d4a94', ear: '#4cd84c', tip: '#4cd84c', eye: '#f2f1f4', foot: '#d8a83c' } },
    { name: 'Blackout at Tiffanyss', finish: { body: '#2cc4bc', ear: '#17181a', eye: '#f1ece0' } },
    { name: 'Jingle Tears of Gold', art: 'specialjingle', finish: { body: { c: '#b81c38', matte: true }, ear: flaked('#e0b040', '#fff0b0', 0.35), eye: flaked('#4a484c', '#d8d8dc', 0.5) } },
    { name: 'Jangle Tears of Gold', art: 'specialjangle', finish: { body: clear('#dfe2e4', 0.35), ear: flaked('#e0b040', '#fff0b0', 0.35), eye: flaked('#5c4c28', '#f0cc60', 0.5) } },
  ],
  // --- Unbranded.caps: Bread
  k3d7a183d: [
    { name: 'Strawberry Jam Inbreb Sleepy', art: 'breadjam', finish: { body: '#f09a2c', face: { c: '#ec2410', matte: true }, curl: '#e88058' } },
    { name: 'Strawberry Jam Unbreaded', art: 'breadplain', finish: { body: '#f09a2c', face: { c: '#ec2410', matte: true } } },
    { name: 'Jigglypuff Inbreb Sleepy', art: 'breadpuff', finish: { body: '#ecb8c6' } },
  ],
  // --- Zouabi Co.: Duskey
  k62df0411: [
    { name: 'OG', finish: { body: '#8c8674', face: '#c0b498', eye: '#dc1c0c' } },
    { name: 'OG Shiny', finish: { body: '#a85c48', face: '#c0b498', eye: '#dc1c0c' } },
    { name: 'GMK Ashes', finish: { body: '#4c5054', face: '#8a9698', eye: '#5a6a88' } },
    { name: 'Xmas 22 #1', finish: { body: clear('#9cc0ec', 0.35), face: '#5ccce4', eye: clear('#1c8cc0', 0.3) } },
    { name: 'Xmas 22 #2', finish: { body: flaked('#2c64a4', '#dcecfc', 0.45), face: '#f2f0ee', eye: '#1c8cb4' } },
  ],
  // --- Zouabi Co.: PoChan
  kc51acd84: [
    { name: 'OG', finish: { body: '#2c9ce0', face: '#fbf8f4', flipper: '#60c0f0', stripe: '#70c8ec', foot: '#2c9ce0' } },
    { name: 'Faceless', art: 'pochanfaceless', finish: { body: '#26262e', face: '#f0eef0', flipper: '#8c4490', stripe: '#a060a0', eye: '#1a1a1e', cheek: '#1a1a1e', beak: '#1a1a1e', foot: '#26262e' } },
    { name: 'Sakura', finish: { body: '#ece4ee', face: '#eef0f2', flipper: '#2e2858', stripe: '#2e2858', eye: '#2e2858', cheek: '#e8b8a4', beak: '#e4b4a4', foot: '#ecc8c0' } },
    { name: 'Starfire', finish: { body: '#6c3ca0', face: '#e0ac8c', flipper: '#6c3ca0', stripe: '#2ca03c', eye: '#2ca03c', cheek: '#dc3420', beak: '#d85420' } },
  ],
  // --- Zouabi Co.: Teddi
  kaacd9b0f: [
    { name: 'OG', finish: { body: '#f0941c', face: '#e4d8a8', shine: '#b0bcc8', claw: '#f0ece6' } },
    { name: 'Cream Matcha', finish: { body: '#2c9c84', face: '#e4d2ba', shine: '#8c98a4', claw: '#f0ece6' } },
    { name: 'GMK Ashes', finish: { body: '#6a6c6e', face: '#a8b0b2', shine: '#a4b0b8', claw: '#eceae6' } },
  ],
  // --- Zy.cap: Blanktronault
  k178a82d2: [
    { name: 'Dark Mode', art: 'blankdark', finish: { body: marble('#33383c', '#24272a', '#4a5054'), moon: marble('#c4c4c6', '#8c8c90'), crater: '#6c6c70', phone: '#d42020', pack: '#f0b81c' } },
    { name: 'Milkyway 🤷', art: 'blankmilky', finish: { body: fade('x', '#8c4c36', '#5c3e42', '#2c3a62'), moon: '#f0a024', crater: '#c87414', phone: '#e04028', band: '#3c80d0', pack: '#2448a0' } },
    { name: 'Light Mode', art: 'blanklight', finish: { body: marble('#a4acb4', '#d4d8dc', '#7c848c'), moon: marble('#34464a', '#506266'), crater: '#8ea2a6', phone: '#d42020', pack: '#f4c41c' } },
  ],
  // --- Zy.cap: Gozbat
  k4f3a8104: [
    { name: 'Pumpskin', finish: { body: '#26323a', inner: '#c86428', rim: '#b04018', fang: '#f0dcc0', nose: '#e87020', back: '#c88414', hood: '#6a3414', ghost: '#f0d4b8', wing: '#e88030', paw: '#f0a070', knob: '#d86424' } },
    { name: 'Mono', art: 'gozbatmono', finish: { body: '#9ca0a4', inner: '#84888c', rim: '#50545a', fang: '#f2f2f0', back: '#ecedea', hood: '#30343a', ghost: '#a8b0b4', wing: '#2c2e32', paw: '#5c6066', nose: '#24262a' } },
    { name: 'Twilight', finish: { body: '#2c28a0', inner: '#c81c38', rim: '#3c4cd0', fang: '#7ce0e0', eye: '#a4ecf0', nose: '#d42030', back: '#2c7ca8', hood: '#5030b0', ghost: '#e02848', wing: '#3c78e0', paw: '#e04878', knob: '#c81c38' } },
  ],
  // --- Zy.cap: Nifffy
  kcb438fed: [
    { name: 'Kimetsu', art: 'nifffykimetsu', finish: { body: '#c0502c', face: '#f4e8c8', shine: '#f8f4ec', hair: '#7c4434', strap: '#d84470', belly: '#f4e8d0', arm: '#64382c', cuff: '#d8406c', cloak: '#2ca084', flap: '#ec7c2c', base: '#ec7c34', gem: '#e8b43c' } },
    { name: 'Na’vy', art: 'nifffynavy', finish: { body: '#1c50b0', face: '#d8f0f4', eye: '#8cec80', shine: '#1c68b8', hair: '#8cf050', strap: '#d42440', belly: '#e0f4f4', arm: '#1c50b0', cuff: '#d43050', cloak: '#a02c90', flap: '#f08024', base: '#f07820', gem: '#a0e040' } },
    { name: 'Master Sculpt', finish: { body: '#b49480', face: '#b49480', eye: '#b89884', shine: '#b89884', hair: '#ac8c78', belly: '#b89884', arm: '#b09080', cuff: '#a88a78', cloak: '#ac8c7c', flap: '#b49480', base: '#a88a78' } },
  ],
  // --- Booper-Omniclectic: Grumbles
  kf83f46bc: [
    { name: 'The Gatekeepr', finish: { body: '#2a2a2c', face: '#e4e2de', inner: '#8c8e8c', eye: '#d42c4c', nose: '#6c706c', lip: '#7c807c', cord: '#a8a8a8', bead: '#e0582c' } },
    { name: 'Hulk', finish: { body: '#5c2c94', face: '#1ca464', inner: '#9c9044', fringe: '#24262a', eye: '#f2f4ec', iris: '#4cd860', pupil: '#1c2a1e', nose: '#1c9858', lip: '#8c8c3c', bead: '#44247c' } },
    { name: 'Trick or Treat: Ectoplasm', finish: { body: clear('#b4bcac', 0.35), face: clear('#b0c0a4', 0.35), eye: clear('#a8e0b0', 0.3), nose: clear('#a4c8a0', 0.3), cord: '#7cc4d8', bead: clear('#b4bcac', 0.35) } },
    { name: 'Jinx’d Vander', art: 'grumblesvander', finish: { body: '#5c5450', face: '#8a8a70', ear: '#74746a', inner: '#cca48c', fringe: '#54544a', eye: '#c8c840', pupil: '#1e1e1c', nose: '#c89c84', lip: '#d0a490', cord: '#7c7874', bead: '#e450d4' } },
  ],
  // --- Booper-Omniclectic: Amelia
  k1d5ab560: [
    { name: 'Strawmallow', finish: { body: '#ec8c78', face: '#f6ecec', nose: '#d84858', lash: '#d89c9c' } },
    { name: 'Curacao Sippin', finish: { body: '#b4ccdc', face: '#eef0f6', nose: '#e84c38', lash: '#a8b4c8' } },
    { name: 'Spring Shandy', finish: { body: '#c4d8b8', face: '#f2eef2', nose: '#e85838', lash: '#b4b8b0' } },
  ],

  // --- Booper-Omniclectic: Winter Wok
  k25e4d625: [
    { name: 'Cocoa Rosie', finish: { body: '#dcb894', trim: '#eadccb', face: '#f3f1ef', inner: '#f2b0a4', eye: { c: '#3c3c9c', flake: '#a8b8f8', density: 0.25 }, nose: '#f4a49c', lip: '#f2b6ac', cord: '#cda47e', bead: '#f0d4d4' } },
    { name: 'Sweater Weather', art: 'winterwoksweater', finish: { body: '#a01c2c', trim: '#f0e8ec', face: '#eebc98', inner: '#e8a48e', eye: { c: '#1c3cb4', flake: '#70a0f8', density: 0.15 }, nose: '#dc9484', lip: '#dc9088', cord: '#f2ece8' } },
    { name: 'Kenny', art: 'winterwokkenny', finish: { body: '#fc6824', trim: '#84482f', face: '#f3cc9c', hair: '#f7dc2c', inner: '#f0c290', eye: '#f6f5f2', glint: '#f6f5f2', nose: '#ecbc8c', lip: '#eab088', cord: '#26262c', bead: '#7c4630' } },
  ],
  // --- D.Slime: Blue-eyes Toon Dragon
  ka8270e3b: [
    { name: 'Nebula Purple', finish: { body: '#a4c8ee', claw: '#8088a4', tooth: '#eef0fa', tongue: '#d42c44', mouth: '#7c2038', iris: '#2c94e8', smoke: { c: '#6c5cac', clear: 0.4, flake: '#b8a8f0', density: 0.15 }, tile: '#e88880' } },
    { name: 'Steel Gray', finish: { body: '#4a94a6', claw: '#7c8290', tooth: '#f3f2ee', tongue: '#cc2c3c', mouth: '#642436', iris: '#4a90b4', smoke: clear('#d4d8da', 0.5), tile: '#d8a87c' } },
    { name: 'EVA 01', art: 'toondragoneva', finish: { body: '#7c48cc', claw: '#f8981c', tooth: '#fa9c20', tongue: '#cc5cb0', mouth: '#4c2050', eye: '#f4f0fa', iris: '#c8a4ec', smoke: { c: '#38c8a4', clear: 0.35 }, tile: '#7c48cc' } },
    { name: 'Mictlan', art: 'toondragonmictlan', finish: { body: '#34302f', claw: '#f0388c', horn: '#f88c34', tooth: '#7ce088', tongue: '#e82c78', mouth: '#1c1418', eye: '#f0e4fa', iris: '#c06ce0', smoke: { c: '#2c3ca8', clear: 0.3, flake: '#7080f0', density: 0.15 }, tile: '#c03cc0' } },
  ],
  // --- D.Slime: Lilith
  kb5d64706: [
    { name: 'EVA', finish: { body: '#5430b4', ear: '#3cdc40', grin: '#f89428', nose: '#3cdc40', hair: '#20203c', skin: '#f0c8e4', eye: '#fca01c', dress: '#241c40', panel: '#f48c24', strap: '#34b848', cross: '#3cdc40', frill: '#3ce468', toy: { c: ['#f48c2c', '#3c3490'], mix: 'split' } } },
    { name: 'Mictlan', finish: { body: '#32303c', ear: { c: ['#4470d8', '#8c5cc4'], mix: 'split' }, patch: { c: ['#f45c74', '#f89c64'], mix: 'split' }, grin: '#6c8498', nose: '#c8e83c', band: { c: ['#f470b0', '#f4f468'], mix: 'split' }, hair: '#24232c', skin: '#ffe2c4', eye: '#fbac4c', dress: '#282630', panel: '#f89440', strap: '#7880c8', cross: '#b8e83c', frill: '#f0506c', toy: { c: ['#5080d8', '#d8ec34'], mix: 'split' } } },
    { name: 'Midnight Blossom', finish: { body: '#70626a', ear: '#2c2a2e', grin: '#dca898', hair: '#26242a', skin: '#fcdac4', eye: '#d4b0dc', dress: '#2a282c', panel: '#d49c90', strap: '#3a383e', cross: '#eccab4', frill: '#a87c80', toy: { c: ['#38343a', '#a07c80'], mix: 'split' } } },
  ],
  // --- D.Slime: Rufus
  kb979cb1f: [
    { name: 'Pearl Ivory', finish: { body: '#fc90d4', tusk: { c: '#ece0e0', metal: true }, snout: '#f45440', nostril: '#b43878', leaf: '#1c9c70' } },
    { name: 'White Ivory', finish: { body: '#dcd6fc', tusk: '#e4f2e2', snout: '#ec5c60', tongue: '#e87480', nostril: '#d0b4d8', leaf: '#28c888' } },
  ],
  // --- Gaia’s Creature: Capybara
  k76d73db0: [
    { name: 'Original', art: 'capybaraspots', finish: { body: clear('#a08c70', 0.35), water: clear('#d8ccb4', 0.5), fur: '#f0bc78', muzzle: '#bc7834', nostril: '#7c481e', ear: '#b87434', inner: '#8c5226', claw: '#f4dca0', fruit: '#fc8c1c', leaf: '#44b030' } },
    { name: 'Buttercup', art: 'capybaracow', finish: { body: '#eaa0b0', water: { c: '#fbeef0', flake: '#ffffff', density: 0.3 }, fur: '#fce860', muzzle: '#f8c4d0', nostril: '#f08c9c', ear: '#f4d84c', inner: '#f090a8', claw: '#f4a4b0', lid: '#f0943c', fruit: '#f8f088', leaf: '#f49cb0' } },
  ],
  // --- Gaia’s Creature: Fezla
  k205e2fa4: [
    { name: 'Jadeite', seed: 4, finish: { body: { c: ['#e6f2e8', '#a8d85c', '#78c448', '#50ac4c', '#2c8c48'], mix: 'marble', scale: 1.3, clear: 0.3, flake: '#d8f4c0', density: 0.08 }, jaw: '#fffae4', tooth: '#f6f3ea', duck: '#eaf4f2', crystal: '#d8ecec' } },
    { name: 'Aquamarine', seed: 4, finish: { body: { c: ['#dceaf6', '#3c74dc', '#2050cc', '#1838a8', '#1c4cc8'], mix: 'marble', scale: 1.3, clear: 0.3, flake: '#d8b868', density: 0.1 }, jaw: '#e4f2fa', tooth: '#eef3f6', duck: '#e2f0f4' } },
    { name: 'Spinel', seed: 10, finish: { body: { c: ['#f8f2f0', '#f4e4e0', '#e4584a', '#d83424', '#e04c38'], mix: 'marble', scale: 1.2, clear: 0.2, flake: '#e8c060', density: 0.08 }, jaw: '#faece8', tooth: '#f6efec', duck: '#e6f2f0' } },
  ],
  // --- Gaia’s Creature: Yutu
  kd07406c5: [
    { name: 'The Moon Hare', finish: { body: '#f8f3de', cake: { c: ['#fc8424', '#ffa428', '#ffb038', '#ffb038'], mix: 'fade', axis: 'z' }, rim: '#e8441c', top: '#fca024', flower: '#e84c1c', inner: '#f4a8a4', nose: '#f4b4b0', blush: '#f8b0b4' } },
    { name: 'Mid Autumn', art: 'yutuswirls', finish: { body: '#f8ecac', cake: { c: ['#fc7c28', '#ffb42c', '#fcc434', '#fcc434'], mix: 'fade', axis: 'z' }, rim: '#1c70b0', top: '#f8bc30', flower: '#1c6cac', ear: '#f8ac24', inner: '#dc3014', nose: '#dc2c1c', blush: '#1c7850', paw: '#f06420' } },
    { name: 'Tuzi', art: 'yutustars', finish: { body: '#eeeefa', cake: { c: ['#c0c4f4', '#e4e6fa', '#f0f2fc', '#f0f2fc'], mix: 'fade', axis: 'z' }, rim: '#8078d0', top: '#e8e8f8', flower: '#c860a8', inner: '#a4a8e4', nose: '#c870a8', blush: '#b4acf0' } },
  ],
  // --- Hot Keys Project: Berserker
  k160efb: [
    { name: 'Neon Yellow', finish: { body: clear('#c4e41c', 0.6), eye: '#b4d41c' } },
    { name: 'Neon Black', finish: { body: '#38363a', crest: '#fc4cac', eye: '#38dc88' } },
    { name: 'Gold Bronze', finish: { body: metal('#cfc262'), eye: '#f0ead8' } },
    { name: 'Silver Stone', finish: { body: metal('#c8ccd8'), eye: '#f83428' } },
  ],

  // --- Hot Keys Project: Dark Warrior
  kf0b0ce66: [
    { name: 'Summer', finish: { body: '#6ad8d2', horn: '#f0f4f4', ridge: '#ec6ea6', face: '#dde2e6', slit: '#8c949c', eye: '#5c1a44' } },
    { name: 'Storm', finish: { body: '#2b2f36', horn: '#f2f3f5', gem: '#e8202a', face: '#66727e', slit: '#2c3038', eye: '#15161a' } },
    { name: 'Optics', finish: { body: { c: '#84b4cc', flake: '#e0f0f4', density: 0.1 }, dome: { c: ['#80b0c4', '#c0d0bc'], mix: 'marble', flake: '#f0f4dc', density: 0.12 }, horn: { c: '#d4e0cc', flake: '#f8f8e0', density: 0.15 }, ridge: metal('#cfd6e6', '#f4f4fc', 0.1), face: metal('#ccc8dc', '#f2f0fa', 0.1), slit: '#6c7c90', eye: '#2c3834' } },
    { name: 'Master', finish: { body: '#bc1a30', horn: metal('#d0b050', '#f4dc8c', 0.25), face: metal('#7a5024', '#c88444', 0.3), grille: metal('#b8603c'), slit: '#3c1c18', eye: '#28202a' } },
  ],
  // --- Hot Keys Project: Raven
  k47d8ccbf: [
    { name: 'Darkness', finish: { body: '#2a292d', lamp: '#ea2c28', goggle: '#c42826', lens: '#f04c40', engine: '#333237' } },
    { name: 'Wild Frog', finish: { body: '#9cd020', lamp: '#5c2098', goggle: '#5c2098', engine: '#5c1c90' } },
    { name: 'Laser Purple', finish: { body: '#4c2ea0', lamp: '#fc70c4', goggle: { c: '#f42c5c', clear: 0.3 }, lens: { c: '#f85070', clear: 0.3 }, engine: { c: '#f82c6c', clear: 0.35 } } },
    { name: 'Laser Pink', finish: { body: { c: '#fc2c6c', clear: 0.3 }, lamp: '#3e2284', goggle: '#3e2284', engine: '#3a1e7c' } },
  ],
  // --- Hunger Work Studio: Hindsight
  k9f073c2: [
    { name: 'Assfixation', finish: { body: { c: ['#3c9cc4', '#48a8cc', '#d4dccc'], mix: 'marble', scale: 1.6 }, nut: metal('#8c7030', '#c8a858', 0.3), glass: '#5c6070', eye: '#f0efe8', mouth: '#a878b8', tooth: '#b088c0' } },
    { name: 'Fractured', art: 'hindsightcracks', finish: { body: '#ece2c4', nut: '#232226', glass: '#4c4a50', mouth: '#8c7c64' } },
    { name: 'Fractured by Violence', art: 'hindsightviolence', finish: { body: '#34343b', hand: '#e8301e', nut: '#28282c', glass: '#e4d4dc', eye: '#eeeef0', mouth: '#17161a', tooth: '#34343c' } },
    { name: 'Grey Matter, 2B or not 2B?', finish: { body: '#85858a', hand: '#48484c', nut: '#2e2e32', glass: { c: '#b4b4ba', clear: 0.3 }, eye: '#f2efe8', mouth: '#242326' } },
  ],
  // --- Hunger Work Studio: SkEarleton (Fraktal Kaps x HWS)
  k9557018a: [
    { name: 'Legendary (Orange)', finish: { body: '#b0b0ba', eye: '#dcdce0', skin: '#a8a8b0', hood: '#f07024', stache: '#201f23', tooth: '#fffefa' } },
    { name: 'Legendary (Purple)', finish: { body: '#bcb9a8', eye: '#dedccf', skin: '#b2b0a0', hood: '#58307c', stache: '#201f23', tooth: '#fffcf0' } },
    { name: 'Legendary (Cyan)', finish: { body: '#b8b8b0', eye: '#dcdcd4', skin: '#aeaea6', hood: '#12a0a4', stache: '#201f23', tooth: '#fffdf6' } },
  ],
  // --- Noob Studio: OG Dead Kitty
  kf43cb2f: [
    { name: 'Pika', finish: { body: '#ffbe24', ear: '#26252a', skull: '#f3efe2', hollow: '#cfc6b2', bow: '#2b2a30', eye: '#26252a', pupil: '#ecebe8', star: '#d82a30', tear: '#d02028' } },
    { name: 'Pinky', art: 'pinkysocket', finish: { body: '#f468b4', ear: '#f4f1ee', skull: '#f8f4ee', hollow: '#d8ccc4', bow: '#ec3496', knot: '#60c4f0', eye: '#f6f2f2', pupil: '#e8409c', star: '#f8ac24', nose: '#e8308c', whisker: '#58b4e4', tear: '#f070b0' } },
    { name: 'Oblivion', art: 'oblivionwhiskers', finish: { body: '#29282c', skull: '#f6ead4', hollow: '#d0b898', bow: '#b4b2b2', eye: '#b0aeae', star: '#f4a81c', whisker: '#d42a28', tear: '#26252c' } },
    { name: 'OG', finish: { body: '#f0ece0', skull: '#f2eee2', hollow: '#cfc8b4', bow: '#d83040', eye: '#26252a', star: '#3c8ce0', nose: '#f4a41c', whisker: '#26252a', tear: '#cc2434' } },
  ],
  // --- Noob Studio: Evil Kitty
  k9c9ffa43: [
    { name: 'Dark Red', finish: { body: '#f41c28', skull: '#f4ecd8', hollow: '#d0c2a4', bow: '#29282c', curl: '#dc202c', eye: '#f4f2ee' } },
    { name: 'Mono', finish: { body: '#26262c', skull: '#e8dccc', hollow: '#b8a894', bow: '#e4dcd0', horn: '#e8e0d4', star: '#ece6dc', whisker: '#dcdce0', knot: '#26262c', pupil: '#26262c', curl: '#26252a', eye: '#f0ece4' } },
    { name: 'Choco', finish: { body: '#8c8078', skull: '#f2ece0', hollow: '#c8beae', bow: '#26272c', whisker: '#eceae6', curl: '#26272c', pupil: '#8898a4', eye: '#f2f0ec' } },
  ],
  // --- Noob Studio: ExtraMew
  kb29f4ff6: [
    { name: 'Super Blue', finish: { body: '#58b4d4', ear: '#f4a43c', face: '#f4c4b0', hair: '#54385c', muzzle: '#f8d4c8', nose: '#e84444', goggle: '#f05038', lens: '#b4a42c', strap: '#c4c04c', paw: '#f8dccc', bow: '#e02c38', bell: '#f49030', badge: '#ecc8c0' } },
    { name: 'Carbon No.1', finish: { body: '#f47420', ear: '#3a3b40', face: '#f0f0ec', hair: '#6c7278', nose: '#f05060', goggle: '#2c2b2e', lens: '#5c4234', bow: '#e4242e', bell: '#f4bc24', heart: '#e8b424' } },
    { name: 'Carbon No.2', finish: { body: '#4c5058', ear: '#f49428', face: '#f2f0ea', hair: '#f87c2c', nose: '#f05060', goggle: '#26252a', lens: '#e08c24', bow: '#e4242e', bell: '#f4bc24', heart: '#f0a828' } },
  ],
  // --- Phage Caps: Rubbreh
  k898b93f3: [
    { name: 'Cup Rubber PBJ', finish: { body: { c: ['#5c3cc0', '#4c60d0', '#7848cc'], mix: 'marble', clear: 0.3, flake: '#84c4f4', density: 0.12 }, rubber: '#b070e4', hole: { c: '#58b0e0', flake: '#c0f4f8', density: 0.5 } } },
    { name: 'Cup Rubber', finish: { body: { c: ['#4c4a5c', '#6c6a80'], mix: 'marble', flake: '#e0e0ec', density: 0.22 }, rubber: '#9c68d8', hole: { c: '#8c88a0', flake: '#f0f0f8', density: 0.6 } } },
    { name: 'Late/Never', finish: { body: { c: '#cc2050', clear: 0.35, flake: '#fcb0c8', density: 0.1 }, rubber: '#a85ce0', hole: { c: '#b83068', flake: '#fcc0d4', density: 0.4 } } },
  ],
  // --- Phage Caps: Hold This
  k32ca65bf: [
    { name: 'Blood Washed', art: 'holdthisblood', finish: { body: '#f8f5f3', legend: { c: '#1d1b22', matte: true } } },
    { name: 'Double Drank', finish: { body: { c: ['#8c54c0', '#7c48b0'], mix: 'marble', clear: 0.3, flake: '#dcb8f4', density: 0.08 }, legend: { c: '#1d1b22', matte: true } } },
  ],

  // --- Phage Caps: Descent
  k85f3d1ba: [
    { name: 'Weedn’t', art: 'descentmoss', finish: { body: fade('z', '#5c5890', '#5c6488', '#4c7c60'), top: { c: ['#3c6c4c', '#54706c', '#3c6c4c'], mix: 'marble', flake: '#a8d890', density: 0.15 }, spiral: '#7cd860', groove: '#2c7038' } },
    { name: 'Drip', finish: { body: { c: '#c8981c', flake: '#ecc850', density: 0.3 }, top: { c: '#b88c14', flake: '#fce480', density: 0.45 }, spiral: '#8a4420', groove: '#44200f' } },
    { name: 'Puple Cap', finish: { body: { c: '#1c8084', flake: '#50b0b2', density: 0.25 }, top: { c: '#2c969a', flake: '#a4e4e4', density: 0.35 }, spiral: '#1c8a90', groove: '#0c4c54' } },
  ],
  // --- Phage Caps: Glutton
  k28070115: [
    { name: '(Prototype)', art: 'gluttondrool', finish: { body: { c: '#4c404c', flake: '#8c7c98', density: 0.2 }, eye: '#eceae8', tooth: '#eceae8' } },
    { name: 'Blue Glue (Prototype)', finish: { body: { c: '#1c848c', metal: true, flake: '#7cd0d4', density: 0.2 }, eye: { c: '#28404c', flake: '#e4ecf4', density: 0.6 }, tooth: '#e8ecf2', pit: '#0c4048' } },
    { name: 'Blurple (Prototype)', finish: { body: '#8c9cf0', pit: '#6474cc' } },
  ],
  // --- Clack Factory: Birds
  kb6934db0: [
    { name: 'Bluetrabe', finish: { body: '#3c3440', head: '#38303c', beak: '#322a36', mouth: '#2c2430', eye: '#e8204c' } },
    { name: 'Freedom Eagle', finish: { body: '#34507c', head: '#eceef0', beak: '#f0b024', tongue: '#e07c70', eye: '#a4dc50', pupil: BLACK, mouth: '#c8b43c' } },
    { name: 'Unknown', finish: { body: '#2a2829', head: '#38332f', beak: '#ecc860', tongue: '#c89c90', eye: '#7ca0b0', pupil: BLACK, mouth: '#a88c50' } },
  ],
  // --- Clack Factory: DarkSide
  kba6360d6: [
    { name: 'Red Vader', finish: { body: '#dc1c18' } },
    { name: 'Green Vader', finish: { body: '#3c6a20' } },
    { name: 'Black Vader', finish: { body: '#26262a', grille: '#8c8c90', slot: '#141416', tip: '#f0f0f0' } },
  ],
  // --- Clack Factory: Checkey
  kac2b3871: [
    { name: 'Gold', finish: { body: metal('#7c6420'), top: metal('#8c7024'), bar: metal('#c8a848') } },
    { name: 'Silver', finish: { body: '#8496a8', top: '#7c9cbc', bar: '#94b4d0' } },
    { name: 'Dark Grey (Unknown)', finish: { body: '#868e9e', top: '#8c9cb0', bar: '#a4b2c4' } },
  ],
  // --- Jibii: Don' Apache
  kf87d3e6: [
    { name: 'OG', finish: { body: '#24488c', face: '#f8e8cc', lens: '#2c4c84', stache: '#784034', mouth: '#d0a050' } },
    { name: 'Matcha ICY', finish: { body: '#8c9458', face: '#f2e8cc', lens: '#7c4c3c', stache: '#4cacd8', mouth: '#dcb468' } },
  ],
  // --- Jibii: Don' Lark
  kc72844ac: [
    { name: 'OG', finish: { body: { c: '#4c4c54', clear: 0.3 }, face: '#f4e6e4', ear: '#c89c3c', hat: '#a42028', band: '#4c2c38', lens: '#6c7078', cord: '#6c4038', eye: '#94503c', knot: '#c89038' } },
    { name: 'Mango Sticky Rise', finish: { body: { c: '#ecbc24', clear: 0.3 }, face: '#f6f0e4', ear: '#a89020', hat: '#f8ac20', band: '#f0c89c', lens: { c: '#f4e020', clear: 0.3 }, cord: '#d0bc2c', eye: '#c88850', bow: '#b87c30', knot: '#8c8c2c' } },
    { name: 'Soft Bean', finish: { body: '#acc880', face: '#f2f6ec', ear: '#6cb094', hat: '#74c49c', band: '#dce8bc', lens: { c: '#3cb428', clear: 0.3 }, cord: '#9cd4a0', eye: '#c4b03c', nose: '#e0cc58', bow: '#4c8c5c', knot: '#e0c040' } },
  ],
  // --- Jibii: MAD
  k7728a278: [
    { name: 'OG', finish: { body: { c: ['#c86cc0', '#d88cc8', '#b454b0'], mix: 'marble', clear: 0.35 }, face: '#eadcee', rim: '#b0e0b4', heart: '#e870ac', strap: '#7c4430', eye: '#7c3c28', nose: '#ec88b4', sweet: '#984c2c', wafer: '#f4eef4', grid: '#ccaaa0', patch: '#f6f2f8' } },
    { name: 'Mango Sticky Rise', finish: { body: { c: '#c8bc34', clear: 0.35 }, face: '#f6f2e4', ear: '#e8a868', rim: '#f4b824', heart: '#8c9028', strap: '#8c9028', eye: '#8c8c28', nose: '#8c8428', sweet: '#f0e070', wafer: '#f4b430', grid: '#f4f0dc', patch: '#a4a428', bow: '#f0ead4' } },
    { name: 'Soft Bean', finish: { body: '#b4cc88', face: '#f2f6ec', rim: '#c8dca0', heart: '#7cc4a0', strap: '#8cc8a8', eye: '#dcc848', nose: '#e4d060', sweet: '#84d0a8', wafer: '#c4dca4', grid: '#eef4e4', patch: '#8ccca8' } },
  ],
  // --- Smyleey x Godmade: Gemoeey
  k9a45a1b: [
    { name: 'Fyoose', finish: { body: '#64686a', brow: '#7c3470', eye: '#a8dcc0', hand: '#dcdcdc', nail: '#84407c' } },
    { name: 'CMYW', finish: { body: fade('z', '#7cb428', '#84bc2c', '#b4dc40'), brow: '#5c4c9c', eye: '#f0bc2c', hand: '#f0ece0', nail: '#2498b0' } },
    { name: 'Moon', art: 'gemoeeymoon', finish: { body: '#2a2a2c', brow: '#b4b4b4', eye: '#ececec', hand: '#e4e4e4', nail: '#2a2a2c' } },
  ],
  // --- Smyleey x Godmade: Rush-B
  k6a402b6: [
    { name: 'CMYW', art: 'rushbleaf', finish: { body: '#7c68b4', muzzle: '#54407c', brow: '#80a830', eye: '#f4b020', nose: '#f4ead0', brim: '#7ca02c', band: '#f0ece0', hat: '#249cb0', flap: '#f0b428', badge: '#f0ece0' } },
    { name: 'Gelora', art: 'rushbmask', finish: { body: '#ececec', brow: '#d02c2c', eye: '#f4bc28', pupil: BLACK, nose: '#f4b828', brim: '#d42c2c', band: '#ececec', hat: '#989ca4', flap: '#a4a8b0', badge: '#f0bc28' } },
    { name: 'Moon', art: 'rushbmoon', finish: { body: '#2c2c2e', brow: '#b0b0b0', eye: '#ececec', pupil: BLACK, nose: '#f0ece4', brim: '#48484a', band: '#e8e8e8', hat: '#c0c0c0', flap: '#b8b8b8', badge: '#d8d8d8' } },
  ],

  // --- Smyleey x Godmade: Junkii Skuleey
  k9057b285: [
    { name: 'HYBEE', finish: { body: '#bcbcc4', hair: '#5e4c8c', frame: '#44ccba', lens: '#50545e', eye: '#a8acb4', tongue: '#3cc8b4', mouth: '#55555f', inner: '#4a4c58', skull: '#dcdcde', socket: '#c2c2c8', tooth: '#eeeeee' } },
    { name: 'LOLLIPOP', finish: { body: '#f6e4cc', hair: '#9fdcc4', frame: '#fa7ab4', lens: '#a03cc0', eye: '#efc8f0', tongue: '#f4d284', mouth: '#a83ccc', inner: '#b048cc', skull: '#f3f1dc', socket: '#dfdcc0', tooth: '#fbf8ee' } },
    { name: 'POPICE', finish: { body: '#f2f2f4', hair: '#bcbec2', frame: '#aab2ba', lens: '#1c1b20', eye: '#a4aab2', nose: '#dcdce0', tongue: '#9ea4aa', mouth: '#1a191e', inner: '#1c1b20', skull: '#f0eee2', socket: '#dcdacc', tooth: '#b8beba' } },
  ],
  // --- KeyForge: Sabre V2
  k57c6dc34: [
    { name: 'Pursuer', finish: { body: '#625a6a', tip: '#726a7a', face: '#6a6270', cheek: '#645c6a', beard: '#544c5a', eye: '#f0eef4', scar: '#a01c20', hollow: '#38323e' } },
    { name: 'Royal Slate', finish: { body: '#2e4a68', tip: '#3c5c7e', face: '#36567a', cheek: '#304e6e', beard: '#263e58', eye: '#1c2c40', scar: '#1c2c40', hollow: '#1a2a3e' } },
    { name: 'Taro', finish: { body: '#9a80d0', tip: '#ab92de', face: '#a48ad8', cheek: '#9c82d2', beard: '#876cbc', eye: '#3a1c44', scar: '#755aa8', hollow: '#6a4e9c' } },
    { name: 'RGBP', finish: { body: '#38246c', tip: '#4a7ce0', face: '#4468dc', cheek: '#3c2a78', fang: '#4a78e4', beard: '#2c2060', eye: '#f03448', wink: '#58d838', scar: '#1c143c', hollow: '#1c143c' } },
    { name: 'La Cocaína', finish: { body: '#eceef2', tip: '#f8f9fb', hollow: '#d0d4dc', eye: '#e4e6ec', scar: '#d4d8e0' } },
  ],
  // --- KeyForge: Bumpy
  k35e86f63: [
    { name: 'Master', finish: { body: '#78585e', bump: '#82626a', face: '#806068', eye: '#62505e', paw: '#745660', mouth: '#2c2028' } },
    { name: 'White Widow', finish: { body: flaked('#28523a', '#8ca49c', 0.1), bump: '#36a83c', face: '#74d43c', eye: flaked('#a81c3c', '#f06080', 0.35), paw: '#62c448', mouth: '#142218', tooth: '#a4e048' } },
    { name: 'Cyanara', finish: { body: '#b4dcdc', bump: '#d2ecec', face: '#eff5f4', eye: '#a4d4d6', paw: '#f2f8f7', mouth: '#5c9498', tooth: '#f4f8f8' } },
  ],
  // --- Mad Labs Keycaps: Snitch
  k350f36cd: [
    { name: 'hotbox', finish: { body: '#565b62', eye: '#cc2820', seam: '#c4c8cc', rope: '#b8bcc0', inner: '#484c54', mend: '#4a4e56', slit: '#24262a' } },
    { name: 'ALU # 2', finish: { body: '#606066', inner: '#46464c', eye: '#6c6c74', seam: '#76767e', slit: '#1c1c20' } },
    { name: '#7', finish: { body: '#545a62', eye: '#9c922c', seam: '#d8dcd8', rope: '#5a6068', inner: '#464c54', slit: '#24262a' } },
    { name: 'coprAPO', finish: { body: '#8c4a34', eye: '#72bccc', seam: '#bcd0dc', rope: '#744030', inner: '#663426', slit: '#2c1410' } },
    { name: 'IronJeddo', finish: { body: '#55555a', eye: '#ec7834', seam: '#f4aa58', rope: '#4c4c50', inner: '#444448', slit: '#1e1e20' } },
  ],
  // --- Mad Labs Keycaps: Virus
  kf41c9d1b: [
    { name: 'Dark Virus', finish: { body: '#3c545a', lid: '#32444a', skull: '#f4f2f0', eye: '#d8382c', mask: '#3a3c46', clamp: '#46606a', socket: '#4c2c2c', tooth: '#f6e8e4' } },
    { name: 'Cyber Dime', finish: { body: '#7c8088', lid: '#74787f', eye: '#dc3828', skull: '#868a92', socket: '#3c3e44' } },
    { name: 'ALU #2', finish: { body: '#58585e', eye: '#85858d', skull: '#6c6c72', socket: '#222226' } },
  ],
  // --- Mystic World: Bellion
  ked1efc35: [
    { name: 'Carbon', finish: { body: '#4a4c54', mane: '#2c2c32', tuft: '#53555d', face: '#7c7e86', band: '#ec5424', gem: '#5a5c66', nose: '#565862', eye: '#f0a424', tooth: '#f0e4cc', fang: '#ec5424' } },
    { name: 'GMK Panels', finish: { body: '#dc2c2c', mane: '#1f6296', tuft: '#f6b41c', face: '#24886c', band: '#f8b41c', gem: '#3aa484', nose: '#e02a2c', eye: '#f4c428', tooth: '#f6b824', clasp: '#e02c30', mouth: '#4c1c14' } },
    { name: 'Love Hunter', finish: { body: '#d41f44', mane: '#f4a4c0', tuft: '#f8ecdc', face: '#f8ecdc', band: '#f6a8c4', gem: '#dc2850', nose: '#d42448', eye: '#d42848', tooth: '#c81c3c', clasp: '#d82c50', mouth: '#58101f' } },
    { name: 'Laser', finish: { body: '#2060c4', mane: '#2c2a66', tuft: '#e8404c', face: '#e6404e', band: '#34d4dc', gem: '#ec4450', nose: '#2868d0', eye: '#e8a028', tooth: '#3cd4dc', mouth: '#2c1a4c' } },
    { name: 'WoB', finish: { body: '#38383c', mane: '#2c2c30', tuft: '#f2f0ea', face: '#424246', band: '#f4f2ec', gem: '#4a4a50', nose: '#38383d', eye: '#f4f2ec', tooth: '#f6f4ee' } },
  ],
  // --- Mystic World: Space Kid
  k8e636dc6: [
    { name: 'Universe', art: 'spacekidgalaxy', finish: { body: '#2a2a44', panel: '#f2e6d8', helmet: '#f6eade', visor: '#3c2888', ear: '#e6885a', suit: '#f4e8dc', boot: '#e8905c', chest: '#e8905c', button: '#f8f0e6' } },
    { name: 'Lag', art: 'spacekideyes', finish: { body: '#f8ac24', panel: '#f4a020', helmet: '#f4aaa0', visor: '#44ccbc', ear: '#f8b420', suit: '#f6a89a', boot: '#f6a044', chest: '#f8bc2c', button: '#f4a424' } },
  ],
  // --- Nuhz Caps: Meowlin
  k3207d474: [
    { name: 'OG', art: 'meowlinrings', finish: { body: '#6234c8', inner: '#8c7cc0', face: '#b8b0dc', eye: '#17151c', glint: '#d4d8f8', nose: '#e890b4', tongue: '#f47ca4', bell: '#e8883c', sleeve: '#c4bcf0', paw: '#b4a8dc', orb: '#7020b0' } },
    { name: 'Crescent (Light)', art: 'meowlinmoon', finish: { body: '#f0e2e4', inner: '#e0ccd0', face: '#f2e4e4', eye: '#fbf6e0', nose: '#ecd8dc', sleeve: metal('#dc9448'), paw: '#f2e4e6', orb: '#f8dc7c', bell: '#f0e2dc' } },
    { name: 'Crescent (Dark)', art: 'meowlinmoon', finish: { body: '#27262a', inner: '#343236', face: '#2e2d32', eye: '#e4e0da', nose: '#1c1b1f', sleeve: metal('#d89440'), paw: '#29282c', orb: '#f8dc88', bell: '#27262a' } },
    { name: 'Mictlan', art: 'meowlinmictlan', finish: { body: '#2a2628', inner: '#e8dcd0', face: '#ecdccc', eye: '#17151a', nose: '#1a181c', tongue: '#1f1c20', bell: '#e8a030', sleeve: '#2a2628', paw: '#ecdfd6', orb: '#b4245e' } },
    { name: 'Mictlan (GID)', art: 'meowlinglow', finish: { body: '#201e24', inner: '#d8c8d8', face: { c: '#64b8f4', glow: '#64b8f4' }, eye: '#121116', nose: '#141318', bell: '#f0b030', sleeve: '#201e24', paw: '#cbb8cc', orb: '#201e24' } },
  ],
  // --- Nuhz Caps: Dandi
  k2faec9a6: [
    { name: 'OG', finish: { body: '#955c2a', face: '#eeedec', nose: '#a0601f', tongue: '#f4508a', horn: '#f4f2f0' } },
    { name: 'Kintsugi', art: 'dandikintsugi', finish: { body: '#2c3a38', face: '#ecdfc4', nose: '#1f1e20', tongue: '#f48ca0', horn: '#f2e0b8' } },
    { name: 'B&W', finish: { body: '#2b2b2f', face: '#f2f2f4', nose: '#1d1c20', horn: '#f2f2f2' } },
  ],

  // --- Obscura: Trifurb v2.5
  k7353f6: [
    { name: 'Dale', finish: { body: { c: '#fc7c48', flake: '#fcd078', density: 0.14 }, bead: flaked('#22305c', '#a8c0ec', 0.2) } },
    { name: 'GoldenTicket', finish: { body: metal('#dca43c', '#fce494', 0.2) } },
    { name: 'Hitman Hart', finish: { body: { c: '#f8389c', clear: 0.2, flake: '#ffb0d8', density: 0.12 }, bead: { c: '#f0c0d8', clear: 0.35, flake: '#ffffff', density: 0.3 } } },
    { name: 'Blue Blazer', finish: { body: { c: '#38c8d4', clear: 0.2, flake: '#b0f4f8', density: 0.12 }, bead: flaked('#ccd0d4', '#ffffff', 0.3) } },
    { name: 'Magas', finish: { body: { c: '#8c44cc', clear: 0.2, flake: '#58c8f0', density: 0.2 }, bead: flaked('#c4c2c8', '#ffffff', 0.3) } },
  ],
  // --- Obscura: MultiPass v1.0
  k4957475d: [
    { name: 'Leeloo', finish: { body: '#fc3c14', head: '#fc2c10' } },
    { name: 'Leeloo Lite', finish: { body: clear('#ff6424', 0.3), head: clear('#ff5418', 0.2) } },
    { name: 'Zorg', finish: { body: { c: '#74e82c', glow: '#8cff3c' }, head: { c: '#68e424', glow: '#8cff3c' } } },
    { name: 'Galactose Intolerant', finish: { body: { c: ['#6c64a0', '#7c4c8c', '#8c3470'], mix: 'fade', axis: 'z', flake: '#c8c0e8', density: 0.2 }, head: flaked('#a83c74', '#e8a8c8', 0.18) } },
  ],
  // --- Resin Party: Not Dead, Yet
  k4a48234d: [
    { name: 'Degaussed', finish: { body: { c: ['#a8b4bc', '#3c6cd0', '#3860c4', '#2c8c78'], mix: 'marble', clear: 0.25 }, hair: { c: ['#b0b4b8', '#8c4c94', '#a8b0b4'], mix: 'marble', clear: 0.3 }, bone: marble('#8c4c9c', '#3c6cd0'), socket: '#3458b4', eye: '#b4c4bc', tooth: '#a490cc' } },
    { name: 'Candy Corn', finish: { body: { c: ['#f4c024', '#f07018', '#e4380c'], mix: 'fade', axis: 'z' }, hair: '#e8380c', bone: '#f6eeea', socket: '#e4400c', eye: '#f47c1c', tooth: '#f8f4f0', cheek: '#f6eeea' } },
    { name: 'Oct ‘18', finish: { body: { c: ['#3c3038', '#54242e', '#382c34'], mix: 'marble' }, hair: '#f4f2f2', bone: '#5c2830', socket: '#a01c2c', eye: '#f8f6f6', tooth: '#f6f4f2' } },
    { name: 'Oct ‘18 II', finish: { body: { c: '#2050b4', flake: '#5c90e8', density: 0.12 }, hair: '#dcbc84', socket: '#1c3c94', eye: '#a8b490', tooth: '#dcbc80' } },
    { name: 'Slasher (Topre)', finish: { body: { c: '#ecc4c8', clear: 0.35 }, hair: { c: ['#d4243c', '#e88c98', '#c81c34'], mix: 'marble' }, bone: '#e07484', socket: '#d43048', eye: '#b0101c', tooth: '#ecbcc0' } },
  ],
  // --- Resin Party: Two-Flat
  k2f28cc0: [
    { name: 'Proto', finish: { body: { c: '#d0a078', matte: true }, glass: '#a87850' } },
    { name: 'TWCKM’24(R)', finish: { body: { c: '#d41430', clear: 0.12 }, glass: '#a00c24' } },
    { name: 'TWCKM’24(B)', finish: { body: { c: '#a4e0dc', clear: 0.12 }, glass: '#74b8b8' } },
    { name: 'Copper', finish: { body: metal('#c07c58'), glass: '#7c4830' } },
    { name: 'Serpentinite', finish: { body: metal('#208c74'), glass: '#145c4c' } },
  ],
  // --- BoomSnap Caps: Blanks
  kc8c9f935: [
    { name: 'Rorschcat', art: 'blankrorschcat', finish: { body: { c: '#f0b424', flake: '#fce07c', density: 0.08 } } },
    { name: 'Licorice', finish: { body: '#a01c34', top: '#26262a' } },
    { name: 'Proto Esc GMK Plum Color sample with “boom” melted in', art: 'blankboom', finish: { body: '#981c28' } },
    { name: 'Proto FN GMK Plum Color sample with “boom” melted in', art: 'blanksnap', finish: { body: '#d4c07c' } },
  ],
  // --- BoomSnap Caps: Mini Keyper
  k72cdc4cf: [
    { name: 'Classic Blue', finish: { body: '#24348c', roof: '#ece4c4', glass: '#1c2658', lamp: '#3c50ac', grille: '#1c2658' } },
    { name: 'Giveaway Purple', finish: { body: '#6c34a8', roof: '#a4b4d0', button: '#74747c', lamp: '#8450c0', grille: '#54248c' } },
    { name: '???', finish: { body: '#f4f0e8', glass: '#ece6d8' } },
  ],
  // --- Nork: N3ko
  kdfe51160: [
    { name: 'Hello Kitty', art: 'n3kobow', finish: { body: '#f4f2f0', nose: '#f0c41c', mouth: '#b4a8a8', sleeve: '#f4cc1c', shirt: '#1c4cb0', collar: '#f0c81c', pad: '#e88c94' } },
    { name: 'Cosmos', finish: { body: { c: ['#1c2c54', '#20406c', '#1a2648'], mix: 'marble', clear: 0.2, flake: '#40d8b0', density: 0.08 }, eye: '#2c4470', pupil: '#141c34', shine: '#a8d4e8', mouth: '#101830' } },
  ],
  // --- Nork: Stella
  ka6baf5c: [
    { name: 'Zero Two', art: 'stellazero', finish: { body: '#f0ece4', hat: '#f4f0e8', peak: '#2a2830', hair: '#f4b0bc', skin: '#fcccb4', iris: '#2ca4a4', line: '#2a1c22', lip: '#e08c84', glove: '#f8f6f4', clip: '#d42c34', cuff: '#d42c34' } },
    { name: 'Zooted', art: 'stelladrip', finish: { body: '#98a070', hat: '#a0aa74', hair: '#d8e0c0', skin: '#f8c4a4', lip: '#d88c7c', clip: '#8a68b8' } },
    { name: 'That Windy City', art: 'stellastars', finish: { body: '#ecf2f4', hat: '#b4dcea', peak: '#f2f6f8', hair: '#4c98b4', skin: '#f8c4a8', iris: '#6c4830', lip: '#d48c7c', glove: '#f8f8f8', clip: '#d42434', cuff: '#cc2030' } },
    { name: 'OMG', art: 'stellaomg', finish: { body: '#2848b0', hat: '#2c54bc', hair: '#8cacd0', skin: '#f4b088', iris: '#2c8c9c', lip: '#d47c68', clip: '#1c6c70' } },
  ],
  // --- BG Caps: Captured V2
  ka969a4d0: [
    { name: 'Deadbeats', art: 'capturedgrin', finish: { body: '#7e7e82', finger: '#d0c8bc', nail: '#222226' } },
    { name: 'Synthwave', finish: { body: '#6c5088', finger: '#ec44a4', nail: '#54a8ec' } },
    { name: 'Fingapoppin’', finish: { body: '#7c6c58', finger: '#d0a488', nail: '#5c4438' } },
    { name: 'Ice Truck', art: 'capturedpolish', finish: { body: clear('#dce4ea', 0.35), finger: '#eca898', nail: '#4c1428' } },
  ],
  // --- BG Caps: Sad Zombie v1
  kd4a92e08: [
    { name: 'OG', finish: { body: { c: ['#4c8078', '#5c9084', '#427068'], mix: 'marble', flake: '#94c4b8', density: 0.12 }, bone: '#ecf0e4', brain: '#e84c58' } },
    { name: 'Munstard', finish: { body: { c: ['#e8b41c', '#d89c18', '#eec02c'], mix: 'marble' }, bone: '#f6f4ec', brain: '#3c8c90' } },
    { name: 'Electric Boogaloo', finish: { body: { c: ['#4454c0', '#3c48ac', '#4c5cc8'], mix: 'marble' }, bone: '#f0f0dc', brain: '#a44c5c', ball: '#ecece0', eye: '#f0f0dc', socket: '#d4d4c0' } },
    { name: 'Monochrome', finish: { body: '#808084', bone: '#f2f2f0', brain: '#5c5c60' } },
  ],
  // --- Slime Scholar: HOUSE SLIMESCURA (ObsuraxSlime)
  k183c1797: [
    { name: 'Pazuzu’s Basement (1/1)', finish: { body: { c: '#1c2830', flake: '#2cb08c', density: 0.25 }, top: { c: ['#cc2420', '#8c1c34', '#c82c20'], mix: 'marble' }, bud: { c: '#c45890', clear: 0.35 }, curl: { c: '#ecc8cc', clear: 0.45 }, knot: '#dc2c20', leaf: { c: '#b03c74', clear: 0.35 } } },
    { name: 'Spectral Space Multipass', finish: { body: { c: '#20202c', flake: '#8c5cb0', density: 0.12 }, top: { c: ['#7c54ac', '#5cac7c', '#8c64b4', '#3c8ca8'], mix: 'marble' }, bud: { c: '#48a4b8', clear: 0.35 }, curl: { c: '#c8dce0', clear: 0.45 }, knot: { c: '#8064b0', clear: 0.3 }, leaf: { c: '#4098c8', clear: 0.35 } } },
  ],
};
