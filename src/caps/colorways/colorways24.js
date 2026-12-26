// Colorways matched by eye to archive photos, for the sculpts in models46.js and
// models47.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });
const LOVE = { c: ['#ec6c9c', '#f08c54', '#f4d858', '#7cd08c', '#5ca4e4', '#9478dc'], mix: 'fade', axis: 'x', clear: 0.4 };

export const MATCHED24 = {
  // --- Zorbcaps: Templar
  k36d5650e: [
    { name: 'Mithril Green', finish: { body: '#74e4c8', helmet: metal('#465060'), hole: metal('#2a2e36'), cross: '#86ecd4' } },
    { name: 'Demonic', finish: { body: '#f6ac9c', helmet: metal('#3e4754'), hole: metal('#24272e'), frame: metal('#c99a30'), cross: '#d8584c' } },
    { name: 'Frozen', finish: { body: '#eee3ae', helmet: '#4a86a0', cross: '#3f7890', hole: '#3a7088' } },
    { name: 'Magma', finish: { body: '#6c5a50', helmet: '#f39a3c', cross: '#e48c30', hole: '#d47826' } },
    { name: 'Fusion', finish: { body: '#77776a', helmet: { c: ['#5a94b0', '#ee8c3c'], mix: 'split' }, cross: { c: ['#5a94b0', '#ee8c3c'], mix: 'split' }, hole: { c: ['#457a94', '#cc6e24'], mix: 'split' } } },
  ],
  // --- Zorbcaps: Halloweentling
  k9674941: [
    { name: 'Grave Blue', finish: { body: '#5f7f9e', hole: '#4a6480', tooth: '#f0e8ee', root: '#46607a' } },
    { name: 'Pumpkin Orange', finish: { body: '#ea8c22', hole: '#cc7820', tooth: '#a4dcee', root: '#c87018' } },
    { name: 'Olive Green', finish: { body: '#667a3c', hole: '#566832', tooth: '#e4f0e4', root: '#4e5e2e' } },
    { name: 'Corrupted Bone', finish: { body: marble('#e6e8ea', '#c8ccd2', '#8c94a0'), hole: '#eceef0', tooth: '#4c5262' } },
    { name: 'Retro', art: 'tlingretro', finish: { body: '#54402e', hole: '#aa4a42', tooth: '#f6f2ea', root: '#655c56', moss: '#96423a' } },
  ],
  // --- Booper-Omniclectic: Cocogoat
  k1aa31962: [
    { name: 'OG', finish: { body: '#4a80d0', skin: '#ecd8cc', horn: '#4a2c34', iris: '#d83a6c', lash: '#1e1b22', lip: '#d8a49c', collar: '#4e3c30' } },
    { name: 'CocoXO', finish: { body: '#f42a9c', skin: '#ecd4cc', horn: '#38203a', iris: '#ff8cc4', lash: '#e42a90', lip: '#f04a9c', collar: '#38203a', bow: '#f42a9c' } },
    { name: 'Dream Girl', finish: { body: '#f4eb9c', skin: '#eedfd2', horn: '#8cdcc4', iris: '#c044c0', lash: '#f0a0c4', lip: '#f090c4', collar: '#8cdcc4', bow: '#eca0cc' } },
    { name: 'Flores', art: 'cocoflores', finish: { body: '#34323a', skin: '#f6f3f0', horn: '#f4f0ec', eye: '#1b191d', iris: '#2ab0c0', lash: '#1b191d', lip: '#f04a9c', collar: '#e8a420', bow: '#1c94a0' } },
    { name: 'DMG-01', finish: { body: '#a09aa8', skin: '#e4d8d2', horn: '#a81a58', iris: '#b8245c', lash: '#2c2c32', lip: '#a4a2b0', collar: '#a81a58', bow: '#283a8c' } },
  ],
  // --- Booper-Omniclectic: Grove
  kd1f9f518: [
    { name: 'The First Grove', finish: { body: { c: '#a4aea8', clear: 0.6 }, leaf: '#46b03a', rib: '#96744a', frame: '#7466c4', shroom: '#36acd8', spot: '#d8f0f8', stem: '#f0e6ca', rock: '#d0e4d8', flower: '#f06a80', heart: '#f4b848' } },
    { name: 'HandarGrove', finish: { body: '#d01c22', leaf: marble('#2e9464', '#6ccc7c', '#3caa6c'), frame: '#f68440', shroom: '#2058c4', stem: '#2a62cc', rock: '#f4a098', flower: '#f6c02a', heart: '#d89010' } },
    { name: 'Toxic Ex', finish: { body: { c: '#a8f428', clear: 0.6 }, leaf: '#84e42c', frame: '#94ec28', shroom: '#7ce034', stem: '#9cee2a', rock: '#a0f02a', flower: '#70d838' } },
    { name: 'Laser Tag', finish: { body: { c: ['#c81e70', '#b01c6c'], mix: 'marble', clear: 0.5, flake: '#6ce0e8', density: 0.12 }, leaf: '#7a3488', frame: '#a83a86', shroom: '#8c2c80', stem: '#c43480', rock: '#a82e78', flower: '#5c3c90' } },
    { name: 'Blueps', finish: { body: { c: '#7cace0', flake: '#dcecfa', density: 0.08 }, leaf: '#6e9ed4', shroom: '#78a8dc', rock: '#80b0e2' } },
  ],
  // --- BrewCaps: Silence
  kf34832c2: [
    { name: 'OG', finish: { body: '#28272c', glass: { c: '#74747c', clear: 0.6 }, top: flaked('#2c2b30', '#b8a088', 0.05), skull: '#f4f2ee' } },
    { name: 'Lemon Lime 1/1', finish: { body: { c: '#c0dc22', clear: 0.5 }, glass: { c: '#d8e868', clear: 0.6 }, top: { c: '#c4de2c', clear: 0.4 }, skull: '#249440' } },
    { name: 'Pool Cleaner 1/1', art: 'silencepool', finish: { body: { c: '#2a78d4', clear: 0.3 }, glass: { c: '#5a9ce4', clear: 0.5 }, top: '#2a74d0', skull: '#f0f0f0' } },
    { name: 'Gold Splat 3/3', art: 'silencesplat', finish: { body: flaked('#54575e', '#8c9098', 0.12), glass: { c: '#9a9ca2', clear: 0.6 }, top: flaked('#3c3f46', '#8c9098', 0.12), skull: '#b8962c' } },
    { name: 'Lost to War', art: 'silencewar', finish: { body: { c: '#b4282c', clear: 0.3 }, glass: { c: '#c8484a', clear: 0.5 }, top: flaked('#a01c22', '#e07060', 0.08), skull: '#b89040' } },
  ],
  // --- BrewCaps: Hobbit Holes
  kcdfe853a: [
    { name: 'Gingerbread House', art: 'hobbitcandy', finish: { body: '#f4f0e2', base: '#b87c44', wall: '#9c6630', door: '#cc9858', lawn: '#c88c50', path: '#9c6430', stone: '#e23c34', edge: '#f8f4ec' } },
    { name: '10-below', finish: { body: { c: '#6c98dc', clear: 0.3, flake: '#7cecf0', density: 0.1 }, wall: '#a8b8c4', door: '#c4d0d8', stone: '#f8f8f6', path: '#4c6cb0', lawn: '#7ca4dc' } },
    { name: 'Lump of coal', finish: { body: flaked('#33323a', '#d0d0dc', 0.18), wall: '#28344e', door: '#4a5a78', lawn: flaked('#6a6a70', '#e4e4ea', 0.25), stone: '#9c9ca2', path: '#2a2a30' } },
    { name: 'Hobbit Hole', finish: { body: '#1c9c68', wall: '#54382e', door: '#94705f', lawn: '#22a870', path: '#24262a', stone: '#c0c2cc' } },
    { name: 'Brown Hobbit Hole', finish: { body: '#b8a684', wall: '#8c785c', door: '#a48c68', lawn: '#a08c6c', path: '#7c6a50', stone: '#c4ac84' } },
  ],
  // --- Deathcaps: Death Trip
  kc58dfe12: [
    { name: 'Primer Grey', finish: { body: '#6c6e76', socket: '#3c3d44', tooth: '#9a9ca2', eye: '#d8d8da', shroom: '#a4a6ac', stem: '#84868c' } },
    { name: 'Psychedelia', finish: { body: '#14a4a4', socket: '#0c6468', tooth: '#c4dc30', eye: '#a8c83c', shroom: '#f45a9c', stem: '#d42a3a' } },
    { name: 'Ube Milk', finish: { body: { c: '#a85cc8', clear: 0.3 }, socket: '#843ea4', tooth: '#f4eaf4', eye: '#f8f4f8', shroom: '#f0e4f4', stem: '#d8b4e4' } },
    { name: 'Matcha Milk', finish: { body: { c: '#84dc94', clear: 0.3 }, socket: '#58b46c', tooth: '#f8f6f0', eye: '#fcfaf4', shroom: '#f8f0f0', stem: '#d4ecd4' } },
    { name: 'The Alchemist', finish: { body: '#ece6dc', socket: '#8c8c92', tooth: '#f8f4ec', eye: '#22b4dc', shroom: '#dc3424', stem: metal('#c09a4c') } },
  ],
  // --- Deathcaps: Acid Blank
  kaa7f5c7: [
    { name: 'Blue Dreams', art: 'aciddreams', finish: { body: marble('#c4b8dc', '#a8c4d8', '#d0c4e0'), top: marble('#ccc4e0', '#b4ccdc', '#d8cce6') } },
    { name: '420noscope', art: 'acidnoscope', finish: { body: { c: ['#8c9a20', '#b8b428', '#5c9428'], mix: 'marble', flake: '#e8e060', density: 0.2 } } },
    { name: 'Sea of Green', art: 'acidsea', finish: { body: marble('#14806c', '#1c9ab4', '#0c5c5c', '#18a478'), top: marble('#1c8c74', '#2c9c84', '#14705c') } },
    { name: 'Center of the Universe', art: 'aciduniverse', finish: { body: { c: ['#2c8c34', '#3c5c94', '#b04834', '#c8583c', '#5c8438', '#b04834'], mix: 'marble', scale: 1.2 }, top: { c: ['#8c94a0', '#7c98a0', '#4c9c5c', '#38a044'], mix: 'fade', axis: 'x' } } },
    { name: 'Solar Fire', art: 'acidsolar', finish: { body: { c: ['#9c2418', '#b83018', '#d4541c', '#8c3c5c', '#c03818'], mix: 'marble', scale: 1.2 }, top: marble('#c4684c', '#b05c54', '#d47c4c') } },
  ],
  // --- DRiiiP Keys: Bleblublubleu
  k3c5117ba: [
    { name: 'OK DRiiiP', art: 'blebludriiip', finish: { body: '#f6f0e4', mouth: '#eee6d8', tooth: '#f4eee2', eye: '#f4eee2' } },
    { name: 'Green', finish: { body: '#148a34', mouth: '#0c4c1e', patch: '#9aa29c' } },
    { name: 'Green goldstone', finish: { body: flaked('#26282a', '#5ce070', 0.13), mouth: '#18261a', tooth: flaked('#6cc824', '#d8f060', 0.2), patch: '#3c6830' } },
    { name: 'ICE', finish: { body: marble('#2c74dc', '#4a90e8', '#2460cc'), mouth: '#1a50b0', tooth: '#4ca4e8', eye: '#4a9ce8', patch: '#3c84e0' } },
    { name: 'Kabuto', art: 'bleblugold', finish: { body: flaked('#b03428', '#d87858', 0.18), mouth: '#5c1814', patch: '#a07c3c' } },
  ],
  // --- DRiiiP Keys: Lil'Caster
  k14711f51: [
    { name: 'Carbon (proto)', finish: { body: '#e8482c', mask: '#2a3040', valve: '#f0ead8', clamp: '#f0ead8' } },
    { name: 'Black and yellow (proto)', finish: { body: '#38383e', mask: '#f4cc14', valve: '#f4f2ea' } },
    { name: 'Magma', finish: { body: { c: ['#d84420', '#e87c1c', '#c82e30'], mix: 'marble', clear: 0.35, flake: '#f0c840', density: 0.08 }, mask: '#ece8da', valve: '#8c2820', buckle: '#a03024' } },
    { name: '270', finish: { body: flaked('#4a4d54', '#e0b450', 0.14), valve: '#e89a30', eye: '#d89a28', hose: '#e09a34', cuff: '#4a4d54', clamp: '#e8a83c' } },
    { name: 'Jean Biche', finish: { body: flaked('#30806c', '#8cd0b8', 0.14), valve: '#d8842c', hose: '#d8842c', cuff: '#f0ece4', buckle: '#a86434' } },
  ],

  // --- Stupid Fruit: Not Slank
  kfa785865: [
    { name: 'It’s Summer 2025 And It’s Hot So That Means Brass And Tungsten Get Made', finish: { body: metal('#808287'), line: '#505258' } },
    { name: 'Not Necrodancer (fn)', art: 'slankdancer', finish: { body: '#8c8f95', line: '#6c6e75', head: '#8c78d0', neck: '#e4e0f4', rib: '#5c4a94', back: '#dcecb4', eye: '#f6f4f6', pupil: '#5c2c34' } },
    { name: 'Helping You Cross The Street', finish: { body: marble('#5c605c', '#8c8f8c', '#c8ccc0'), line: '#5c5f60', head: '#a4ec14', neck: '#f4f6f2', rib: '#55555f', back: '#a4ec14', eye: '#f4f6f2', pupil: '#8c9094' } },
    { name: '15 Foot Organ', art: 'slanktongue', finish: { body: '#7e8184', line: '#585b5f', head: '#f47cac', neck: '#f4f0f4', rib: '#ec5c98', back: '#f4f0f4', eye: '#f6f2f4', pupil: '#c06c8c' } },
    { name: 'Fell In Bubblegum', finish: { body: { c: ['#f08cac', '#ec80b0', '#c064bc', '#6c30b8'], mix: 'fade', axis: 'x', clear: 0.25 }, line: '#a83c84', rib: '#a444a8', back: '#8c3cb0' } },
  ],
  // --- Stupid Fruit: Grimacing 😬 v1
  ka3257161: [
    { name: 'Ate Like 40 Starbursts™', finish: { body: { c: ['#f0dc98', '#ec8c9c', '#5c9cdc', '#e88498', '#68bcdc'], mix: 'marble', scale: 1.2 }, tooth: '#dce8f8', mouth: '#8c4460' } },
    { name: 'Let Me Mustache You A Question', art: 'grimacestache', finish: { body: metal('#8c7434'), tooth: '#f4f4f2', eye: '#9c8444', mouth: '#4c3c18' } },
    { name: 'Twinkledumb', finish: { body: { c: '#f08c2c', clear: 0.3, flake: '#fcd48c', density: 0.05 }, tooth: { c: '#f4a044', clear: 0.3 }, eye: { c: '#f8bc88', clear: 0.3 }, mouth: '#c05c14' } },
    { name: 'Greyface', finish: { body: '#a4a0aa', tooth: '#f8f8f6', mouth: '#6c6874' } },
    { name: 'That’s A Lot of DMG', finish: { body: { c: ['#8c80a8', '#a8a4ac', '#b0acb4'], mix: 'fade', axis: 'x' }, tooth: '#f8f6f6', eye: '#c43c6c', mouth: '#625c70' } },
  ],
  // --- Zy.cap: Sala Naja
  k6c57c1e4: [
    { name: 'Dracula', finish: { body: flaked('#a41c7c', '#f8d4ec', 0.05), horn: '#8c94d0', ring: '#38425c', spine: '#9890cc', eye: '#f8c020', pupil: '#34145c', face: '#b098ec', muzzle: '#cdbcf8', belly: { c: ['#6434a8', '#a83c9c'], mix: 'spots', scale: 0.7 }, claw: '#505464', foot: '#d8b4ee', wing: '#34444c', arm: '#c8208c' } },
    { name: 'Xmas', finish: { body: flaked('#0c7c54', '#f4c83c', 0.05), horn: '#f8b820', ring: '#d8301c', spine: '#e0401c', eye: '#eaf0dc', pupil: '#163c30', face: '#f4b41c', muzzle: '#f8c488', belly: { c: ['#f0b020', '#d8401c'], mix: 'spots', scale: 0.7 }, claw: '#d83020', foot: '#64d0a8', wing: '#2cb088' } },
    { name: 'Marshmallow', finish: { body: flaked('#30b0b8', '#b4f0e8', 0.05), horn: '#bcb0b8', ring: '#dc9c90', spine: '#ece4a4', eye: '#2c2a34', pupil: '#0e0e12', iris: '#8c54b0', face: '#9cdcc4', muzzle: '#ccf0d0', belly: { c: ['#7c9c5c', '#7c3c70'], mix: 'spots', scale: 0.7 }, claw: '#dce8ea', foot: '#f0bcd4', wing: '#94407c' } },
    { name: 'Espresso', finish: { body: { c: ['#4c2c20', '#7c4028', '#d8703c'], mix: 'marble', scale: 1.6, flake: '#f8e4d4', density: 0.04 }, horn: '#fcf0e4', ring: '#f0743c', spine: '#f8d8c0', eye: '#8c3018', face: '#fbeadc', muzzle: '#f49038', belly: { c: ['#f6eade', '#a84c2c'], mix: 'spots', scale: 0.7 }, claw: '#e87834', foot: '#fbece4', wing: '#e46428', arm: '#7c3c28' } },
    { name: 'Na’vy', finish: { body: { c: ['#2038a4', '#2c50c4', '#58a4e0'], mix: 'marble', flake: '#d860c0', density: 0.04 }, horn: '#a4f4b4', ring: '#c464bc', spine: '#d850a8', eye: '#64dccc', pupil: '#142060', face: '#64c0e4', muzzle: '#88d4f0', belly: '#78cce8', claw: '#f4a444', foot: '#3c60cc', wing: '#94e494' } },
  ],
  // --- Zy.cap: Pikama
  kf52263c3: [
    { name: 'OG', art: 'pikamaog', finish: { body: '#0c5c70', face: '#5cd8f0', string: '#1c9c50', charm: '#f8d01c', skirt: flaked('#1c70b0', '#58b4e0', 0.06), cape: '#0c5868', paw: '#1c6c80' } },
    { name: 'Noface', art: 'pikamanoface', finish: { body: '#23303c', ear: '#1c2028', face: '#d8eef2', string: '#e8ecec', charm: '#f8d43c', paw: '#1c1c22', cape: '#26323c', skirt: '#b4e4e4' } },
    { name: 'Mictlan Black', art: 'pikamamictlan', finish: { body: flaked('#242228', '#a45c94', 0.05), face: '#ece8d8', string: '#38343c', charm: '#f07838', cape: '#242228', skirt: '#dce4dc' } },
    { name: 'Banana', art: 'pikamabanana', finish: { body: '#f4c85c', face: '#fcf0d4', string: '#fcf4e4', charm: '#f49c9c', skirt: '#fbf2dc' } },
    { name: 'Strawberry', art: 'pikamastrawberry', finish: { body: '#e85c6c', face: '#fbdcd0', string: '#fbeadf', charm: '#f8b4b4', skirt: '#fbead8' } },
    { name: 'Mictlan White', art: 'pikamamictlanwhite', finish: { body: '#eceee4', ear: '#eceee4', face: '#262228', paw: '#eceee4', string: '#26242a', charm: '#e04c94', cape: '#e6e8de', skirt: '#28252b' } },
    { name: 'Wizard', art: 'pikamawizard', finish: { body: '#c41f22', face: '#f4d2ae', paw: '#ecb42c', string: '#f0c034', charm: '#a01c20', cape: '#28242c', skirt: '#2c2a38' } },
  ],
  // --- Anomaly Caps: Skele Face
  kad9c13a1: [
    { name: 'Beige', art: 'skeleink', finish: { body: '#d8d0b8', skull: '#f8f4ec', skin: '#e0d4bc', crease: '#a89878', socket: '#d8ccb8' } },
    { name: 'OG', art: 'skelespecks', finish: { body: '#646264', skull: '#f8f4ee', skin: '#6f6c6e', crease: '#38363a', socket: '#d4ccc4' } },
    { name: 'Taro', finish: { body: '#8c5cac', skin: '#9868b8', crease: '#5c3480', skull: { c: ['#54209c', '#b83ccc', '#4468dc', '#30c0a8'], mix: 'marble', scale: 2.6, flake: '#e0b0fc', density: 0.12 }, socket: '#6c2ca0', gap: '#4c2080' } },
    { name: 'Mictlan', art: 'skelemictlan', finish: { body: '#35343a', skull: '#f6f4ee', skin: '#3a393f', crease: '#1c1b20', socket: '#d8d4cc' } },
    { name: 'Bad junkie', art: 'skelejunkie', finish: { body: '#5cb478', skull: '#fafaf8', skin: '#64bc80', crease: '#48307c', socket: '#dcdce0' } },
  ],
  // --- Anomaly Caps: TrappedFace
  k73970f43: [
    { name: 'Mictlan', art: 'trappedmictlan', finish: { body: '#26262b', glass: '#5c5c66', skin: '#e8a030', crease: '#a86020' } },
    { name: 'DualShock', art: 'trappeddualshock', finish: { body: '#8c9094', glass: '#b8bec2', skin: '#94989a', crease: '#686c70' } },
    { name: 'Green Goddes', art: 'trappedgoddes', finish: { body: '#74bc88', glass: '#c4e0cc', skin: '#7cc490', crease: '#4c9064' } },
    { name: 'Nerve', art: 'trappednerve', finish: { body: marble('#8c3080', '#a83c8c', '#b4b430'), glass: '#c08cb0', skin: '#ccd034', crease: '#8c8c24' } },
    { name: 'Parasite', art: 'trappedparasite', finish: { body: '#dca4c8', glass: '#e8bcd8', skin: '#dca4c8', crease: '#b070a0' } },
  ],
  // --- BasilKeys: Seamonster Gertie
  k40d98228: [
    { name: 'Seamonster', finish: { body: '#60e02c', ring: '#1c9c48', face: '#a45838', comb: '#20ac50', tongue: '#c81c6c', belly: '#b0f07c' } },
    { name: 'Abominable Snowgert', finish: { body: '#fae8e4', ring: '#8cb0e4', face: '#b8d2e6', comb: '#a8d2de', tongue: '#dc1820', belly: '#fcf0ec', ball: '#dc9428' } },
    { name: 'Dragondance', finish: { body: '#dc1e1c', ring: '#f8a01c', face: '#2c80bc', comb: '#f48c20', tongue: '#e4ecec', belly: '#fca430', ball: '#60b8e8' } },
    { name: 'CMYK (1)', finish: { body: fade('x', '#e054ac', '#b070c0', '#3cbcc8'), ring: '#e43c94', face: '#90def0', comb: '#e450a0', spot: fade('x', '#48c8d8', '#c42c84'), tongue: '#2cc0d0', belly: '#f4a4dc' } },
    { name: 'Galaxy', finish: { body: { c: ['#3c80b8', '#7860b0', '#c83c94'], mix: 'fade', axis: 'x' }, ring: '#2c98b8', face: flaked('#2c2a30', '#e8e4e8', 0.05), eye: '#a8dcd8', comb: '#8cd0dc', spot: '#e484bc', tongue: '#d43c84', belly: '#a4d8f4' } },
  ],
  // --- BasilKeys: Pepper
  k5a913cac: [
    { name: 'Gregory Dog', finish: { body: '#fcbc14', muzzle: '#fcf8f2' } },
    { name: 'Lilac', finish: { body: '#c068a8', muzzle: '#f4ccd0' } },
    { name: 'Teal', finish: { body: '#68cce8', muzzle: '#f8f4fa', tongue: '#e4309c' } },
    { name: 'Patchwork', art: 'pepperpatch', finish: { body: '#4c48a8', earl: '#34b4b8', earr: '#e4408c', muzzle: '#f8f4f8', bib: '#ec5ca4', tongue: '#f48cb0' } },
    { name: 'Red', finish: { body: '#e81c20', muzzle: '#fcf6f4', tongue: '#f49cb0' } },
  ],
  // --- Beetlecaps: Scarab
  k71777817: [
    { name: 'Pharaoh', finish: { body: metal('#b0a03c'), groove: '#5c5018', base: '#2c3c60' } },
    { name: 'Opal Dream', finish: { body: { c: '#a4bcf0', clear: 0.4, flake: '#f4e8fc', density: 0.16 }, groove: { c: '#7c98d8', clear: 0.3 } } },
    { name: 'Jack O’ Scarab', art: 'scarabjack', finish: { body: '#f8741c', groove: '#a83c10', base: '#38b070' } },
    { name: 'Toxic', finish: { body: '#c0e81c', groove: '#4c5c10', base: '#22212c' } },
    { name: 'Skelly', finish: { body: '#f4f4f6', groove: '#5c626c', base: '#25262a' } },
  ],
  // --- Beetlecaps: Orb
  k104be863: [
    { name: 'Sakura', finish: { body: marble('#fcf0ec', '#fcd8d0', '#fb9484'), crack: '#f0887c', orb: { c: '#f4a0ac', clear: 0.4, flake: '#fce4e8', density: 0.05 } } },
    { name: 'Divine', finish: { body: { c: ['#c4c4c4', '#eeeeec', '#f4f4f2'], mix: 'marble', flake: '#c8a040', density: 0.06 }, crack: '#8c8a88', orb: { c: ['#6c4818', '#d89428', '#f0b840'], mix: 'marble', scale: 2.6, flake: '#fce08c', density: 0.3 } } },
    { name: 'Galaxy', finish: { body: flaked('#3c3942', '#8c64a4', 0.05), crack: '#1c1a20', orb: { c: ['#26222c', '#3c3448', '#4c7060'], mix: 'marble', flake: '#e070b8', density: 0.1 } } },
    { name: 'Dream', finish: { body: '#474241', crack: '#201d1c', orb: { c: ['#a8a4d8', '#bcc8dc', '#ccd4dc'], mix: 'marble', clear: 0.35, flake: '#f0a8e8', density: 0.16 } } },
    { name: 'Autumn', finish: { body: '#8a807f', crack: '#4e4746', orb: { c: '#40303c', flake: '#f0986c', density: 0.25 } } },
  ],
  // --- C.Y.O Keycaps: Bear Claw
  kae3ea499: [
    { name: '9009', finish: { body: '#d47484', pad: '#f0ece4' } },
    { name: 'Taro', finish: { body: '#48acb0', pad: '#d0c4f0' } },
    { name: 'Wilderness', finish: { body: '#2f3138', top: flaked('#30343c', '#6c7888', 0.08), pad: flaked('#c07428', '#f8c478', 0.15), claw: '#c08434' } },
    { name: 'Caffeinated', finish: { body: '#4c4244', top: '#d4bfb4', pad: '#f4f2ee' } },
    { name: 'Illustrated Bear', finish: { body: '#d84c58', top: '#cc1c30', pad: '#26262a' } },
  ],

  // --- C.Y.O Keycaps: YetiOwl
  kcc40a8ff: [
    { name: 'Black magic', finish: { body: '#3c3e42', face: '#8c9094', eye: '#26262a', third: '#26262a', socket: '#1c1c20' } },
    { name: 'Baloo', finish: { body: '#26262a', ear: '#90dcd8', eye: '#dcdee0', third: '#90dcd8', socket: '#141418' } },
    { name: 'Bingsu', finish: { body: '#6c2438', eye: '#f0ecec', socket: '#3c1420' } },
    { name: 'Kill or be killed', art: 'yetiowlblood', finish: { body: '#d8a488', eye: '#c08c74', third: '#b8141c', socket: '#9c6450' } },
    { name: 'MOD', finish: { body: '#38383c', face: '#58585e', eye: '#3cb890', socket: '#1a1a1e' } },
  ],

  // --- Clack Factory: Blanks
  kd5198544: [
    { name: 'Blue (ClackVent)', finish: { body: { c: ['#1450a8', '#1c74d0', '#0c3c88'], mix: 'marble', clear: 0.25, flake: '#a0dcfc', density: 0.18 } } },
    { name: 'Candy Corn', finish: { body: '#fcc440', band: '#f42420', top: '#f4f0ec' } },
    { name: 'Julysicle', finish: { body: '#5ca0dc', band: '#e8d4e4', top: '#c40c38' } },
    { name: 'Oktoberfest', finish: { body: clear('#dc9820', 0.35), band: '#ece4d4', top: '#f8f8f6' } },
    { name: 'Buzzed', finish: { body: clear('#ecd42c', 0.45) } },
  ],

  // --- Clack Factory: Splats
  k8cefbf87: [
    { name: 'BloodSplat', art: 'splatsblood', finish: { body: '#28201e' } },
    { name: 'Red, White, & Blue', art: 'splatsrwb', finish: { body: '#e8eef2' } },
    { name: 'Camouflage', art: 'splatscamo', finish: { body: '#84907c' } },
    { name: 'Paintball', art: 'splatspaintball', finish: { body: '#546c8c' } },
    { name: 'White/Red', art: 'splatswhite', finish: { body: '#e8e4f0' } },
  ],

  // --- Death Dealer: Slumber
  kadcbf616: [
    { name: 'Rekto', finish: { body: clear('#34343a', 0.3), top: '#4c4c54', coffin: { c: '#2cb468', flake: '#a8fce0', density: 0.35 } } },
    { name: 'Now, not later.', finish: { body: '#5c24b8', top: '#8058c8', coffin: '#2ca44c' } },
    { name: 'Tiffanys’ for breakfast.', finish: { body: clear('#6cc4b8', 0.4), top: '#70b8ac', coffin: { c: '#1c64ac', flake: '#fcc4a8', density: 0.35 } } },
    { name: 'Blood Money', art: 'slumberblood', finish: { body: '#4c4846', top: '#5c5e6c', coffin: metal('#d8cc88') } },
    { name: 'Forbidden Fruit', finish: { body: clear('#f8b4c0', 0.4), top: { c: '#fca888', flake: '#f05c1c', density: 0.5 }, coffin: '#fc7c38' } },
  ],

  // --- Death Dealer: Godric V1.1
  k89b58d91: [
    { name: 'Dazed Darla', art: 'godricvsmile', finish: { body: clear('#eca840', 0.2), socket: '#1f1c1e', eye: '#1b191c', tooth: '#f8f4f2', gum: '#f478a8' } },
    { name: 'Battle Creek', art: 'godricvstitch', finish: { body: '#1c5ce0', socket: '#10389c', eye: '#2c8c54', tooth: '#3c80f0', gum: '#1c1c22' } },
    { name: 'Midnight Snack', finish: { body: clear('#7840c8', 0.25), lip: '#3868d4', socket: '#4c2494', eye: '#5c2ca4', tooth: '#3868d4', gum: '#2c58b8' } },
    { name: 'Space Ace', art: 'godricvace', finish: { body: '#503090', socket: '#1b181f', eye: '#1b181f', tooth: '#2cb06c', gum: '#1c1a20' } },
    { name: 'Tom Riddle', finish: { body: '#90a8b0', socket: '#2c3438', eye: '#1b1d20', tooth: '#d0d0a4', gum: metal('#b4b6bc') } },
  ],

  // --- Jusherhoe: Apester
  kfab12222: [
    { name: 'Original', finish: { body: '#38363a', eye: '#4c484c', mouth: '#1a181b', ferret: '#6c6c74', hand: '#f4f0f0', belly: '#f4f2f0', snout: '#e4e2e2', tongue: '#f08c94', tooth: '#f0d080' } },
    { name: 'Cotton Candy Banana Smoothie', finish: { body: '#fcd4e0', eye: '#2c2a30', mouth: '#f4acc4', ferret: '#f4e47c', tongue: '#fca89c', tooth: '#f8f6f0' } },
    { name: 'Glitter de Vil', art: 'apestervil', finish: { body: { c: '#b4b2ac', flake: '#f8f8f8', density: 0.3 }, eye: '#f4f4f2', mouth: '#8c8a86', ferret: '#f4f4f2', tongue: '#8c2c30', tooth: '#e4d4b4', back: '#58565a' } },
    { name: 'Meteors Loves Boba', finish: { body: '#c4a8e0', eye: '#2cb8d4', mouth: '#7c60a0', ferret: '#e88c3c', tongue: '#20b4c8', tooth: '#fce82c', back: '#2c2a34' } },
    { name: 'Freddie versus Jason', art: 'apesterjason', finish: { body: '#f0ece4', eye: '#2c2628', mouth: '#a08c88', ferret: '#c82028', hand: '#dc5c5c', snout: '#f0a49c', tongue: '#f0909c', tooth: '#f4ecd4' } },
  ],

  // --- Jusherhoe: iScream
  k44a7b132: [
    { name: 'Busted Custard', finish: { body: '#f0e498', hair: '#4c2c20', nose: '#1d1b1f', mouth: '#e0d080', tooth: '#f8f6f0', tongue: '#f07c94', shirt: '#2c6cc4', tie: '#c82838', cone: '#ecd090', scoop: '#e8a8dc', drip: '#5cbcf0', cuff: '#ece8ec' } },
    { name: 'Flintstones', art: 'iscreamrubble', finish: { body: '#fcc8ac', hair: '#28242a', nose: '#1d1b1f', mouth: '#f0b098', tooth: '#f8f6f0', tongue: '#fca888', shirt: '#1c8880', cone: '#94909c', scoop: '#f8708c', drip: '#f0607c', cuff: '#f47020' } },
    { name: 'Pennycries', art: 'iscreamclown', finish: { body: '#eceef0', hair: '#c86c28', eye: '#232024', nose: '#d42038', mouth: '#ccd0d0', tooth: '#d4cc9c', tongue: '#f8b8a4', shirt: '#dcdcd8', tie: '#c42c34', cone: '#ecdc94', scoop: '#e82430', cuff: '#e0dcd4' } },
    { name: 'Bitterjuice', art: 'iscreambitter', finish: { body: '#d8c4b4', hair: '#58e01c', nose: '#201c20', mouth: '#c4ac9c', tooth: '#e8dcac', tongue: '#7c1c94', shirt: '#ece8e0', cone: '#7050a4', scoop: '#e83864', cuff: '#ece4dc' } },
    { name: 'Ahhvatar', art: 'iscreamahh', finish: { body: '#2084c4', hair: '#242228', eye: '#1c1c24', nose: '#f8a090', mouth: '#1c6ca4', tooth: '#f8f6f0', tongue: '#f89c94', cone: '#8c7c68', scoop: '#b87ca4', drip: '#d08cb0', cuff: '#ece4a4', tie: '#28647c' } },
  ],

  // --- Kin Caps: Kinsman
  k734583b0: [
    { name: '●▲■', art: 'kinsmantriangle', finish: { body: '#d01820', face: '#242226', lash: '#242226' } },
    { name: 'Vlad', finish: { body: '#24343c', face: '#f0e4d4', visor: '#506870', collar: '#2c3c44', clasp: '#566c74', eye: '#b8bcc0', lash: '#24282c' } },
    { name: 'Jester', art: 'kinsmanjester', finish: { body: '#8c1820', face: '#f8ecec', visor: '#d42028', collar: '#6c141c', clasp: '#2a1c20', strip: '#a81c24', eye: '#f4f0f0', lash: '#1c181c' } },
    { name: 'Simp', art: 'kinsmansimp', finish: { body: '#f0849c', face: '#fcf0ec', visor: '#f8a4b4', collar: '#e87088', clasp: '#f8b8c4' } },
    { name: 'Tarnished Cu', art: 'kinsmanpatina', finish: { body: '#a8583c', eye: '#e8f0ec', lash: '#4c2c28' } },
  ],

  // --- Kin Caps: Kiddo
  k1f9b5161: [
    { name: 'OG', art: 'kiddoog', finish: { body: '#f8eef0', tuft: '#1d1c20' } },
    { name: 'Pika', art: 'kiddopika', finish: { body: '#dce43c' } },
    { name: 'Cub', art: 'kiddocub', finish: { body: '#f09c38' } },
    { name: 'Matcha Candy', art: 'kiddomatcha', finish: { body: '#8cb868' } },
    { name: 'Candycane', art: 'kiddocane', finish: { body: '#fcece4' } },
  ],

  // --- LandCaps: Wayang
  k5984b983: [
    { name: 'Merdeka merah', finish: { body: '#c0303c', top: '#f6f2f2', puppet: '#c4243c' } },
    { name: 'Honeybee', finish: { body: '#2a2a2c', puppet: '#fcc810' } },
    { name: 'Neon Night', finish: { body: '#2c3058', top: '#4c484c', puppet: '#f4605c' } },
    { name: 'Crimson Bone', finish: { body: '#ece0d4', puppet: '#e4383c' } },
    { name: 'Spirit Dawnstone', finish: { body: '#a4ecbc', puppet: '#74707a' } },
  ],

  // --- LandCaps: Pocong
  kce8badab: [
    { name: 'Liftoff', art: 'pocongiris', finish: { body: '#f2f0ec', face: '#e43820', rim: '#1c1a1c', socket: '#1c1a1c', eye: '#f0f0ee', tooth: '#e88c2c' } },
    { name: 'CNY', finish: { body: '#dc3818', face: '#c83418', rim: metal('#e8b860'), socket: '#48141c', eye: '#f0643c', tooth: metal('#ecc068'), tie: '#e09448' } },
    { name: 'Mariner', finish: { body: '#1c6cd4', eye: '#48dce4', tooth: '#f4b81c', knot: '#fcac10', tie: '#38d0dc' } },
    { name: 'King Boo', art: 'pocongboo', finish: { body: '#eef2f8', eye: '#22242a', knot: '#e8a020', tie: '#f0b030', tooth: '#f8f4f4' } },
    { name: 'Universe', art: 'pocongstars', finish: { body: '#146c68', face: '#5c7074', socket: '#28343a', eye: '#fcc410', tooth: '#ecc82c', tie: '#e4f0f0' } },
  ],

  // --- Obscura: MultiPass v1.5
  k393db3d2: [
    { name: 'Magas', finish: { body: { c: '#a838e0', clear: 0.3, flake: '#6cdcfc', density: 0.22 }, head: clear('#b458f0', 0.25) } },
    { name: 'Dale’s Orange', finish: { body: { c: '#f05c2c', clear: 0.25, flake: '#fcd878', density: 0.2 }, head: '#f0602c' } },
    { name: 'Ghosted', finish: { body: { c: '#ecf0d8', clear: 0.35 }, head: '#f0f4d0' } },
    { name: 'GoldenTicket', finish: { body: metal('#dca43c', '#fce494', 0.12) } },
    { name: 'Guttural', finish: { body: flaked('#383a46', '#a0a8b8', 0.12) } },
  ],

  // --- Obscura: Space Spider
  kd17d8343: [
    { name: 'Hypothermia', finish: { body: marble('#2c3a52', '#4c5e7c', '#33425c', '#6c7c94'), egg: '#dcd4c2', fang: '#d8cfba' } },
    { name: 'Sludge City', finish: { body: clear('#a8cc20', 0.25), egg: '#26262a', fang: '#eceadc' } },
    { name: 'EVA Redux', finish: { body: clear('#3cb820', 0.2), egg: '#3c2ca4', fang: '#e6e8dc' } },
    { name: 'Magas', finish: { body: { c: ['#6c1c94', '#a044c0', '#7c28a8'], mix: 'marble', clear: 0.3 }, egg: metal('#c4c4c8', '#ffffff', 0.5), fang: '#f4ecf0' } },
    { name: 'Deep Blue Sea', finish: { body: flaked('#223c94', '#6c8cd8', 0.12), egg: '#40d0b8', fang: { c: '#b4bccc', flake: '#ffffff', density: 0.3 } } },
  ],
  // --- Stone Keys: Crime Bunny
  kbf87c043: [
    { name: 'Meat Sock', finish: { body: '#f0eadc', tipl: '#c43c48', rim: '#66666a', eye: '#3c3c42', pupil: '#121216', muzzle: '#4c4c52', tooth: '#f4f0d0' } },
    { name: 'Love Bandit', art: 'bunnylove', finish: { body: clear('#e01ca4', 0.2), tipl: { c: ['#dc2894', '#e85434', '#fcbc48', '#d43c4c'], mix: 'marble', scale: 2 }, rim: '#1c1a1e', muzzle: '#f4f0ee', gap: '#4c3c44' } },
    { name: 'Sweet Tooth', finish: { body: { c: '#d0b8dc', clear: 0.25, flake: '#f8f0fc', density: 0.15 }, tipl: '#e42c5c', tipr: '#2c48c4', rim: '#1c1a1e', muzzle: '#f8f4f4', gap: '#54485c' } },
    { name: 'Green Beer', finish: { body: clear('#127048', 0.15), tipl: '#a0e0dc', rim: '#1c1a1e', muzzle: '#f0ece0', tooth: '#f0a024', gap: '#4c3818' } },
    { name: '24 Carrot', finish: { body: { c: ['#c8a454', '#b08c40', '#7c5c24'], mix: 'marble', scale: 2.4 }, tipl: '#b89448', rim: '#6c5024', pupil: '#e83058', muzzle: '#e8e8ec', tooth: '#c8c8d0', gap: '#3c3c44' } },
  ],
  // --- Stone Keys: SKandal Baby
  kcad99324: [
    { name: 'Office Prophet', finish: { body: marble('#a8a294', '#b8b4a8', '#9c9688'), eye: '#1c1c28', face: '#f0c8c4', shade: '#c08c88', nub: '#6c5a24' } },
    { name: 'F in chat', finish: { body: '#2a2c32', lip: '#c42c30', eye: '#f4f2f4', face: '#f2eef0', shade: '#a8a4ac', nub: '#17171b' } },
    { name: 'Golden boy', finish: { body: marble('#6c74b8', '#8890cc', '#7880c0'), eye: '#17171f', face: metal('#c8a02c'), shade: '#6c5014', nub: '#9ca4dc' } },
    { name: 'Kings Milk', finish: { body: marble('#d4d8e8', '#e8eaf2', '#dcdeec'), eye: '#17171f', face: '#e8a4a4', shade: '#b86c70', nub: '#f4f4f8' } },
    { name: 'Cap n Bells', art: 'skandalgold', finish: { body: '#2824a4', eye: '#b0c4e8', face: '#ecd4e0', shade: '#a888a4', nub: '#8c84b4' } },
  ],
  // --- 8o8keys: TT v1
  ke935253d: [
    { name: 'OG', finish: { body: '#429ae8', earl: '#fc9890', tl: '#fc9890' } },
    { name: 'Graduation', finish: { body: '#6c7078', earl: '#fcb45c', tl: '#fcb45c' } },
    { name: 'Taegeukgi', art: 'ttwhiskers', finish: { body: '#f4f4f8', earl: '#e8205c', earr: '#2450a8', tl: '#2450a8', tr: '#e8205c' } },
    { name: 'Grinch', art: 'ttdrops', finish: { body: '#70cc5c', tl: '#d4e418' } },
    { name: 'Transparent V-day', finish: { body: { c: ['#e87c90', '#f0a0ac', '#dc5c74'], mix: 'marble', clear: 0.5 }, tl: '#f8f0f8' } },
  ],
  // --- 8o8keys: Brisé des Garçons
  k4980713d: [
    { name: 'OG', finish: { body: '#f2f2f6', heart: '#dc1838', eye: '#f8dcd8', pupil: '#2c1014', crack: '#7c0c20' } },
    { name: 'Dead Presidents', finish: { body: '#5c5e62', top: { c: '#3a3c42', flake: '#a8b0b8', density: 0.16, matte: true }, heart: '#ced2d2', eye: '#202226', crack: '#6c7074' } },
    { name: 'Rainbow Road', finish: { body: clear('#c4c0bc', 0.4), top: { c: '#ccd0cc', flake: '#ffffff', density: 0.4, clear: 0.2 }, heart: fade('x', '#e83028', '#e83028', '#ec3c28', '#f48424', '#fce024', '#3cbc64', '#3c9ccc', '#6068c0', '#8c64bc', '#8c64bc'), eye: '#f4ece0', pupil: '#1c1a20', crack: '#3c3c34' } },
    { name: 'Bred', finish: { body: '#606266', top: { c: '#303238', flake: '#98a0a8', density: 0.16, matte: true }, heart: '#c02c3c', eye: '#202226', crack: '#24161c' } },
    { name: 'Pushin P', finish: { body: clear('#a878d0', 0.3), top: { c: '#8c58c0', flake: '#c8a0e8', density: 0.2 }, heart: '#cc44ac', eye: '#8450b4', crack: '#7c2c80' } },
  ],
  // --- Hello Caps: Pockey
  k32157c5a: [
    { name: 'OG', finish: { body: '#d84054', stick: '#b08858', word: '#f4e0cc' } },
    { name: 'Snow', finish: { body: '#f4efe2' } },
    { name: 'Waves', finish: { body: marble('#0c7c84', '#18a8ac', '#0c8c94', '#e4f2ee') } },
    { name: 'Lime', finish: { body: '#6cdc74' } },
    { name: 'Seashine', finish: { body: marble('#10807c', '#e0dc40', '#e4d83c', '#189480') } },
  ],
  // --- Hello Caps: Bongo Cat v1
  kdbd073ea: [
    { name: 'OG', finish: { body: '#f6e8d2', lip: '#a88c78', inner: '#f07c98', pad: '#e8709c' } },
    { name: 'Flavored Ice', finish: { body: fade('z', '#f0f4f4', '#dcecf2', '#a8dcf0', '#80ccec', '#7cc8ec'), inner: '#f0b0cc', eye: '#f0ee9c', paw: '#c8e6f2', pad: '#f8e0a8', lip: '#5494bc' } },
    { name: 'Reaper', art: 'bongoreaper', finish: { body: '#34344c', eye: '#24243a', pad: '#2c2c44', lip: '#706c7c' } },
    { name: 'All Hallow’s Eve', art: 'bongohallow', finish: { body: '#f4e09c', eye: '#f0ec98', pad: '#f6e6a0', lip: '#b4682c' } },
    { name: '3D', art: 'bongothreed', finish: { body: '#f2e6d6', inner: '#f060a0', eye: '#e8588c', pad: '#f060a0', lip: '#a08c80' } },
  ],
  // --- ZellKey: CATLHU
  kdf074bbd: [
    { name: 'Classic', finish: { body: '#34d45c', horn: '#1c9494', eye: '#24245c' } },
    { name: 'Maleficent', finish: { body: { c: '#42444e', matte: true }, horn: '#f84c5c', eye: '#f84c5c' } },
    { name: 'Orange', finish: { body: '#d0b8cc', ear: '#fc9420', horn: '#c01c3c', eye: '#c01c3c', ring: '#fc9420', beard: '#fc8c1c' } },
    { name: 'Boreal', art: 'catlhutips', finish: { body: { c: '#3a3e40', matte: true }, ear: '#f8b4c4', horn: fade('y', '#ffffff', '#ffffff', '#f4ecec', '#f8a0b0', '#f8909c'), eye: '#74e8e0', beard: '#3a4244', arm: marble('#f8909c', '#f8b0bc', '#64d4cc', '#58c4c0') } },
    { name: 'Striker', finish: { body: { c: '#2c48b0', matte: true }, horn: '#fcc8bc', eye: '#fcc8bc' } },
  ],
  // --- ZellKey: CHATVALIER
  k2d29a1be: [
    { name: 'Classic', finish: { body: { c: '#343c5c', matte: true }, stud: '#e82c40', face: '#3c4a74', eye: '#f8f8f8', nose: '#e84050', scarf: '#e03850', slot: '#1a1c2c' } },
    { name: 'Orange&Purple', finish: { body: { c: '#36363c', matte: true }, ear: '#fca01c', face: '#d4c4e4', eye: '#b81c38', pupil: '#6c1428', nose: '#fc9c24', scarf: '#fca01c', slot: '#17171b' } },
    { name: 'striker', finish: { body: '#2448ac', stud: '#d0dcec', face: '#5890cc', eye: '#f0ecdc', nose: '#cce0ec', slot: '#142870' } },
    { name: 'LightPink', art: 'chatdots', finish: { body: '#f8b4cc', eye: '#3c74cc', pupil: '#1c2460', nose: '#e8486c', slot: '#d8809c' } },
    { name: 'Pumpkin', art: 'chathearts', finish: { body: '#f87c38', face: '#f8e8d4', eye: '#9494a0', nose: '#f08c50', scarf: '#9c8c88', slot: '#c04c18' } },
  ],
  // --- Bowbie: Domie
  ka8677091: [
    { name: 'OG Domio', finish: { body: '#6c3e3a', mouth: '#a82430', tie: '#ec5058' } },
    { name: 'Tuzi Domio', finish: { body: '#8c88cc', mouth: '#24245c', tooth: '#eceaf4', tie: '#544c94' } },
    { name: 'Soju Domio', finish: { body: '#34845c', mouth: clear('#fcbcc8', 0.4), tooth: '#fdf4f2', tie: '#f8a49c' } },
  ],
  // --- Bowbie: Hannabie
  k818b8bfc: [
    { name: 'Bouquet Hannabie', finish: { body: clear('#ec8ca0', 0.35), face: clear('#fcc4c8', 0.35), eye: '#e42c4c', ear: '#5c9cdc', flower: '#e83c50' } },
    { name: 'Halloween Hannabie (Purple)', art: 'hannabiepurple', finish: { body: '#2c3248', face: clear('#eaf4fc', 0.3), eye: '#ecc060', lash: '#24242e', shine: '#f8ecfc', mouth: '#7c4ca0', ear: '#1c7c6c', flower: '#bce0ec' } },
    { name: 'Halloween Hannabie (PInk)', art: 'hannabiepink', finish: { body: '#262a40', face: clear('#d8ecfe', 0.3), eye: '#e4cc94', lash: '#24242e', shine: '#e8dcfc', mouth: '#7c4ca0', ear: '#1c7468', flower: '#c8dcf4' } },
    { name: '02 Hannabie', art: 'hannabieband', finish: { body: clear('#f08ca4', 0.35), face: clear('#ffe6c0', 0.35), eye: '#1c9c68', ear: '#e42434', flower: '#fbeef2' } },
    { name: 'Rin Hannabie', art: 'hannabiebow', finish: { body: clear('#c42494', 0.3), face: clear('#fffaec', 0.3), eye: '#f47c90', ear: '#84bcec', flower: '#24222c' } },
  ],

  // --- RADcaps: Pando
  k358359fd: [
    { name: 'Pando', finish: { body: '#f0ecd8', ear: '#74789c', patch: '#6c7098', nose: '#7c80a4' } },
    { name: 'Berry', finish: { body: '#f0b0a8', patch: '#a4dcbc', nose: '#acdcc0' } },
    { name: 'Mint', finish: { body: '#8cdcbc', patch: '#f4b4a4', nose: '#f0b0a0' } },
    { name: 'Coal', finish: { body: '#34343c', patch: '#a4b4cc', nose: '#8c9cb4' } },
    { name: 'Cinnamon', finish: { body: clear('#ec2c1c', 0.3), patch: '#f4b8dc', nose: '#2c1c1e' } },
  ],

  // --- RADcaps: ESC
  k25ecba3e: [
    { name: 'Raleigh', finish: { body: { c: ['#b044c4', '#e8489c', '#c048bc', '#6848d8', '#d048b0'], mix: 'marble', clear: 0.25, scale: 0.7 } } },
    { name: 'Spare Change', finish: { body: { c: ['#1c9088', '#5c8068', '#d08040', '#d8843c'], mix: 'fade', axis: 'x', metal: true, flake: '#f4c878', density: 0.2 } } },
    { name: 'Neon Geneva', art: 'escgeneva', finish: { body: '#4c2c84' } },
    { name: 'Tidal', finish: { body: { c: ['#123c3c', '#1c5448', '#48a45c', '#184844'], mix: 'marble', scale: 2.4, flake: '#8cf09c', density: 0.22 } } },
    { name: 'Vaportrails', finish: { body: { c: ['#f09cc8', '#c45cc0', '#6c34a8', '#5c2c9c'], mix: 'fade', axis: 'y', clear: 0.35, flake: '#fce4f4', density: 0.15 } } },
  ],

  // --- Just Another Keymaker: Croakey
  kabaa7c59: [
    { name: 'OG', finish: { body: '#2c7458', chin: '#123428' } },
    { name: 'Golden Day', finish: { body: flaked('#eca844', '#fcd88c', 0.12), chin: '#8c4c10' } },
    { name: 'Aquifer', finish: { body: clear(['#34c4dc', '#54dcd4', '#30b4dc'], 0.4), chin: '#1c7898', eye: '#3c2c34' } },
    { name: 'Poisoned Amethyst', art: 'croakeyspots', finish: { body: flaked('#9c40b0', '#c47cd8', 0.1), chin: '#441058' } },
    { name: 'Arcade Floor', art: 'croakeyarcade', finish: { body: '#302e34', chin: '#141218', eye: '#444248' } },
  ],

  // --- KeyCravings: Uruk-Key / Mono Series
  k1c50740f: [
    { name: 'Cobalt Gray', finish: { body: '#c8ccc8', shade: '#84888a' } },
    { name: 'Cobalt Blue', finish: { body: '#2c60d4', shade: '#183a90' } },
    { name: 'Cobalt Pink', finish: { body: '#f45070', shade: '#b42848' } },
    { name: 'Arch Accent', finish: { body: '#8cd4c8', shade: '#4c948e' } },
    { name: 'Arch Alpha Base', finish: { body: '#484c58', shade: '#24272e' } },
  ],

  // --- KeyLabs Keycaps: Wyvern
  k3a7bab0d: [
    { name: 'Foliage', finish: { body: { c: ['#24282a', '#24282a', '#3c7c5c'], mix: 'marble' }, skull: '#eae8e4', crest: '#c4dce8', tooth: '#d4d0c0', eye: '#7cd8b0', hollow: '#c4c4c0' } },
    { name: 'Tangie', finish: { body: '#ec8450', skull: '#f0c8b4', crest: clear('#ec6c24', 0.3), tooth: '#f4eeea', eye: '#f09c1c', hollow: '#d8a48c' } },
    { name: 'Hyacinth', finish: { body: '#a0a0ec', skull: '#443c8c', crest: '#8078d0', tooth: '#5c54a8', eye: '#eceefa', hollow: '#9c94e0' } },
    { name: 'Pharaoh', finish: { body: { c: ['#2c3c9c', '#24307c', '#3c5cb0'], mix: 'marble', flake: '#6cb4c8', density: 0.2 }, skull: metal('#b88434'), crest: '#5c2c2c', tooth: '#c09848', eye: '#3cb4e0', hollow: '#8c5c24' } },
    { name: 'Paper Lantern', finish: { body: { c: ['#a81c2c', '#7c1828'], mix: 'marble', clear: 0.25 }, skull: clear('#c41c24', 0.35), crest: clear('#dca854', 0.45), tooth: clear('#d8b0a0', 0.4), eye: metal('#e0b03c'), hollow: '#7c1420' } },
  ],

  // --- T-Lab: Mooe
  kfa1d10e5: [
    { name: 'Carbonie', art: 'mooecarbonie', finish: { body: '#f0eadc', patch: '#ec5a24', horn: '#f49c1c', band: '#33353c', hair: '#ee6424', muzzle: '#3c4048', udder: flaked('#ee6830', '#fce0b0', 0.4), teat: '#f8981c', hoof: '#5c6068', button: '#ec6428' } },
    { name: 'Beamer', art: 'mooebeamer', finish: { body: '#34346c', patch: '#4c5490', horn: '#48c8b8', band: '#d83c50', hair: '#d43848', muzzle: '#d43c4c', udder: flaked('#3c3c88', '#a4acec', 0.3), teat: '#e03c50', hoof: '#3cc0b0', button: '#d43c4c' } },
    { name: 'Wiz', art: 'mooewiz', finish: { body: '#f8b41c', patch: '#fcc438', horn: '#f0e8dc', band: '#2c2c32', hair: '#ece4dc', muzzle: '#3e4046', udder: flaked('#4c4a50', '#b4b0ac', 0.25), teat: '#c4e430', hoof: '#64666c', button: '#ece8dc' } },
    { name: 'Marley', art: 'mooemarley', finish: { body: '#84b42c', patch: '#94c43c', horn: '#94942c', band: '#7c7c24', hair: '#8c8428', muzzle: '#3a4238', udder: flaked('#f4ac3c', '#fcecb4', 0.35), teat: '#f0941c', hoof: '#48503c', button: '#94882c' } },
    { name: 'BoW', art: 'mooebow', finish: { body: '#f2f0ee', patch: '#f2f0ee', horn: '#2c1c1e', band: '#1f1c20', hair: '#201e22', muzzle: '#222024', udder: flaked('#26242c', '#9cc4e4', 0.3), teat: '#f2f0ee', hoof: '#28262a', button: '#222024' } },
  ],

  // --- Unknown Keycaps: Poser “IceyBone”
  k2fdc0e9a: [
    { name: 'OGE', finish: { body: clear('#dcdcd4', 0.45), hat: '#f43c84', strap: '#f2eeec', brim: '#7c60b0', glass: clear('#ecc8d4', 0.4), eye: '#fc4c90', stache: clear('#ecb4c4', 0.35), tongue: '#f83c84' } },
    { name: 'Sirika', finish: { body: clear('#dcdcd0', 0.45), hat: '#f4dc80', strap: '#f2eee4', brim: '#f4cc2c', glass: clear('#e8e8dc', 0.4), eye: '#f4cc1c', tongue: '#f8cc1c' } },
    { name: 'Lazer', finish: { body: clear('#a4d0d8', 0.45), hat: '#24349c', strap: '#f2f0ee', brim: '#f0443c', glass: clear('#bcdce4', 0.4), eye: '#f4f2ee', tongue: '#f2f0ee' } },
    { name: 'Santa', finish: { body: clear('#9cc424', 0.4), hat: '#3c9c24', strap: '#f2f0ee', brim: '#c83420', glass: clear('#acd048', 0.4), eye: '#f4f2ee', stache: clear('#b4cc48', 0.35), tongue: '#f4e04c' } },
    { name: 'Codet', finish: { body: clear('#5c90d4', 0.4), hat: '#3464bc', strap: '#f0eeec', brim: '#3c4c64', glass: clear('#7cacdc', 0.4), eye: '#f0f0ee', stache: clear('#a4c8e8', 0.35), tongue: '#f0f2f2' } },
  ],

  // --- Zouabi Co.: Flying Bison
  kae1a1c2f: [
    { name: 'OG', finish: { body: '#ece4dc', face: '#ecd8c4', horn: '#26242a', heart: metal('#74583c'), muzzle: flaked('#b46c2c', '#e8a860', 0.25) } },
    { name: 'Ai', finish: { body: '#f0dce0', horn: '#f0a8b0', heart: '#ec8094', nose: '#e0647c', muzzle: flaked('#c02450', '#f084ac', 0.25) } },
    { name: 'Cream Matcha', finish: { body: '#ecdcb8', horn: '#54c0ac', heart: '#3c9c6c', nose: '#5cc4b0', muzzle: '#3ca468' } },
    { name: 'Noel', finish: { body: '#f0eeec', horn: '#f0a8a4', heart: '#54b8d0', nose: '#f0b0ac', muzzle: '#2ca4b8' } },
    { name: 'Copper', finish: { body: '#7c4838', horn: '#4c9c90', heart: '#dc7844', nose: '#58a498', muzzle: '#d86c3c', eye: '#3c2420' } },
  ],

  // --- jankycaps: Infinite Topo
  kcc7727f0: [
    { name: 'Huat Ah!', finish: { body: '#ff4838', top: metal('#d8bc48') } },
    { name: 'Verdigris', finish: { body: { c: ['#389890', '#4cac9c', '#34868c'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Pink Lake', finish: { body: '#fcb0b4' } },
    { name: 'Atlantic', finish: { body: '#ecdcc8', top: { c: ['#58bcac', '#8cd0bc', '#e4dccc', '#4cb0a8'], mix: 'marble' } } },
    { name: 'Weathering Iron', finish: { body: { c: ['#8c4430', '#a4583c', '#743424'], mix: 'marble', scale: 2, matte: true } } },
  ],

  // --- Keysense: Boggo
  ka9695aa: [
    { name: 'Plasmo', art: 'boggoplasmo', finish: { body: '#e8e6e4', trim: '#f0c020', hair: '#26262c', horn: '#ecdcb8', strap: '#f0b820', frame: '#1c6ca4', lens: '#8cd0e8', face: '#747880', crease: '#6c483c', muzzle: '#dcb8a4', ring: '#e0b41c', fur: '#d8c4a0' } },
    { name: 'Racing Green', finish: { body: '#24604c', trim: '#ece4cc', hair: '#1c5040', horn: '#ecdcb4', strap: '#2c6450', frame: '#d8c08c', lens: '#ece8dc', face: '#8c8c88', crease: '#84807c', muzzle: '#ece8e2', ring: '#ecd49c', fur: '#dccca8' } },
    { name: 'Metamorph', finish: { body: '#54445c', trim: '#6c4c58', hair: '#4c3c54', horn: '#d4686c', strap: '#74687c', frame: '#5c4464', lens: '#ec8c84', face: '#74607c', crease: '#3c2c44', muzzle: '#a08ca4', ring: '#e87870', fur: '#b45c5c' } },
    { name: 'Doubleshock', art: 'boggoshock', finish: { body: '#6c6c70', trim: '#58a4dc', hair: '#38383c', horn: '#f4c41c', strap: '#58a4e4', frame: '#e0342c', lens: '#3cc8bc', face: '#68686c', crease: '#343438', muzzle: '#909096', ring: '#4c9cec', fur: '#98989a' } },
    { name: 'Bloodsucker', art: 'boggoblood', finish: { body: '#2c2a2e', trim: '#a4281e', hair: '#222024', horn: '#cc2c20', strap: '#3c3a40', frame: '#3c3a3e', lens: '#e4281c', face: '#5c5856', crease: '#54403c', muzzle: '#c0b0a4', ring: '#48484c', fur: '#b42c20' } },
  ],

  // --- Krap Shop: Capt Sachi
  kbd2abe0d: [
    { name: 'Shinobi', art: 'sachimark', finish: { body: '#34344c', lens: '#d8382c', pupil: '#28181c', face: '#fcb48c', nose: '#28242c', teeth: '#f4d4bc' } },
    { name: 'Summer CMYK', art: 'sachidots', finish: { body: '#30c4bc', lens: '#343a48', pupil: '#f2f4f2', face: '#dc3c9c', nose: '#e8e44c', teeth: '#f0a4c8', flap: '#d8e83c' } },
    { name: 'Clown', art: 'sachigrin', finish: { body: '#5040b0', lens: '#74a068', pupil: '#3c5c40', face: '#ececf8', nose: '#44485c', teeth: '#f0f0f4', flap: '#74c83c' } },
    { name: 'Blue Sky', finish: { body: clear('#a4c8d8', 0.2), lens: '#88b4c0', pupil: '#5c8c9c', face: '#fcc42c', nose: '#d82c1c', teeth: '#f0c870' } },
    { name: 'Violas', finish: { body: '#c06cd8', lens: metal('#a470c0'), pupil: '#7c4c9c', face: '#ffa470', nose: '#dca4d4', teeth: '#fca878' } },
  ],

  // --- Luna Keycaps: Bunny Bento
  ke643ca1f: [
    { name: 'Sushi', art: 'bunnysushi', finish: { body: '#e0a4e0', maki: '#2f8c48', olive: '#26262c', pea: '#7cd040', tuna: '#f04438', salmon: '#f49038' } },
    { name: 'Calcifer', art: 'bunnycalcifer', finish: { body: { c: '#f04a18', clear: 0.25 }, eye: '#f04a18', shine: '#f04a18', smile: '#f04a18', maki: '#c8452c', wrap: '#b83c28', olive: '#c8452c', pea: '#f6f2e8', tuna: '#26222a', salmon: '#f6f2e8' } },
    { name: 'Dimsum', finish: { body: '#dca85c', smile: '#c03828', maki: marble('#24602c', '#3c8440'), olive: '#ecc83c', pea: { c: ['#ecc83c', '#f08c50'], mix: 'marble' }, tuna: '#f0d8c8', salmon: '#f2dcd4' } },
    { name: 'MOMS BDAY 2021', finish: { body: '#a88ce0', eye: '#4c2c98', smile: '#4c2c98', maki: '#f0a4d0', wrap: '#f0a4d0', olive: '#fbeef6', pea: '#f0c840', tuna: '#d83c9c', salmon: '#c4c2cc' } },
    { name: 'Tea at Z’s', finish: { body: '#2a282e', eye: '#141316', maki: '#e0342c', wrap: '#e0b884', olive: '#e4dcec', pea: '#8ccc34', tuna: '#7c3a30', salmon: '#f0c440' } },
    { name: 'BONE APPÉTIT', finish: { body: '#1b1a1d', ear: '#1b1a1d', eye: '#17151a', maki: '#ec38a8', tuna: '#f6f4f2' } },
    { name: 'TIRAMISU (GMK Tiramisu Collab)', finish: { body: '#ecb464', ear: '#dc9c4c', eye: '#8c4418', smile: '#8c4418', shine: '#fff4e0', tuna: '#8c5034', salmon: '#c89478' } },
  ],
  // --- Mariotheguy: Star Wand
  ke8f8d4bb: [
    { name: 'OG', finish: { body: '#efe6c8', star: marble('#6c4418', '#b07c24', '#d09c3c'), stick: '#5c5854' } },
    { name: 'Concord', finish: { body: '#8c74b4', star: '#1c8c94', stick: '#4c5258' } },
    { name: '64ish', finish: { body: '#e8e6d4', star: '#14a08c', stick: '#2470b8' } },
    { name: 'Pollen', finish: { body: '#8c8c94', star: '#f4dc48', stick: '#4a4a52' } },
    { name: 'Seabound', finish: { body: { c: '#1c98a8', clear: 0.3 }, star: metal('#c08060'), stick: metal('#b07858') } },
  ],
  // --- Phage Caps: Blanks
  k4d8fde7c: [
    { name: 'Money Bag', finish: { body: { c: '#c8e0e4', clear: 0.6 }, top: { c: ['#8cbcb0', '#b0d4d0', '#c4e0e0'], mix: 'marble', scale: 2, clear: 0.4, flake: '#f4eed0', density: 0.3 } } },
    { name: 'Cake Farts', finish: { body: { c: '#9c98a8', clear: 0.5, flake: '#c89cd8', density: 0.25 }, top: { c: ['#4c58c0', '#c8b8d8', '#58b8b0', '#d8c468'], mix: 'marble', scale: 3, flake: '#f4f0fc', density: 0.4 } } },
    { name: 'Void', finish: { body: { c: ['#1f2030', '#24283c', '#2c5cb0'], mix: 'marble', flake: '#7cb0f0', density: 0.2 }, top: { c: ['#23232e', '#282a38', '#444858'], mix: 'marble', matte: true, flake: '#8c90a0', density: 0.12 } } },
    { name: 'Blood Washed', art: 'phagebloodwashed', finish: { body: '#f0ebe4' } },
    { name: 'Lunar Dust', finish: { body: { c: '#747a84', flake: '#c4ccd4', density: 0.3 }, top: { c: ['#747a84', '#7c828c', '#48a898'], mix: 'spots', scale: 1.6, flake: '#c8dce0', density: 0.3 } } },
  ],
  // --- Tokkipee: Tokkibeehole
  kb27c263e: [
    { name: 'Matcha', finish: { body: '#a8cca6', top: '#f8d4dc', dab: '#f08c94' } },
    { name: 'Myookes', finish: { body: '#9c8cd8', top: '#d0ccf4', dab: '#3cd868', hole: '#3c5c4c' } },
    { name: 'Lucky Butt', art: 'beeholelucky', finish: { body: '#a08060', top: '#f6f4f0', dab: '#a0dca0' } },
    { name: 'Brrmph', finish: { body: '#b0e6f0', top: '#f6eedc', dab: '#8c5c40', hole: '#6cd0d8' } },
    { name: 'Plum Pudding', finish: { body: '#34343c', top: '#2c2c34', dab: '#b4b8cc', hole: '#17161a' } },
    { name: 'Neapoolitan', finish: { body: '#f6d8dc', top: '#f4ecdc', dab: '#8c6438', hole: '#f0b0ac' } },
    { name: 'Wonderland', art: 'beeholewonder', finish: { body: '#f8dcdc', top: '#f8eeee', dab: '#a4d8f0', hole: '#f4b4b4' } },
    { name: 'Pthhpth', finish: { body: '#8ce8bc', top: '#f2e6d0', dab: '#744838', hole: '#50d894' } },
    { name: 'Leopard Carriage', finish: { body: '#e8e8e6', top: '#f4f3f0', dab: '#7c7470', hole: '#d4d2cc' } },
  ],
  // --- WildKeyCaps: GORDAL
  kb72f23a5: [
    { name: 'CHICAGO', art: 'gordalchicago', finish: { body: '#8cd4ec', eye: '#a4dcf0', tooth: '#f2f4f2', fold: '#e43428', nose: '#d8eef4' } },
    { name: 'EARTH', art: 'gordalearth', finish: { body: '#1c6474', eye: { c: ['#1c3c74', '#3c78b8', '#c0d8ec'], mix: 'marble', scale: 2.5 }, tooth: '#f2eee0', fold: '#d88448' } },
    { name: 'OG', art: 'gordalgloss', finish: { body: '#d08cc8', eye: { c: ['#74348c', '#d8489c', '#f4c4dc'], mix: 'marble', scale: 2 }, tooth: '#f6eee4', fold: '#e0305c', nose: '#4cc0c0' } },
    { name: 'TSUNA', art: 'gordalgloss', finish: { body: '#c8bc9c', eye: { c: ['#5c1430', '#d8447c', '#f088ac'], mix: 'marble', scale: 3.5 }, tooth: '#f2ecdc', fold: '#cc2c30' } },
    { name: 'GMK COPPER A', art: 'gordalcopper', finish: { body: '#a4503c', eye: '#a0503c', tooth: '#4cd0d4' } },
  ],
  // --- 404Artisans: RUE
  k807cb2cc: [
    { name: 'Suicune', finish: { body: '#a87cc0', hair: '#a87cc0', fringe: '#f4f0ec', ear: '#5c88a4', skin: '#6cb0c4', nose: '#5c88ac', muzzle: '#f2eeea', eye: '#c83440' } },
    { name: 'Entei', finish: { body: '#b8684c', hair: '#c07050', fringe: '#f0d078', ear: '#f0d078', skin: '#c83434', nose: '#a4a0a0', muzzle: '#f0d8a8' } },
    { name: 'Raikou', finish: { body: '#f2f0ec', hair: '#f0eeea', fringe: '#2c2a30', ear: '#c890bc', skin: '#ecc44c', nose: '#a4c8dc', muzzle: '#a8ccdc', eye: '#d83434' } },
    { name: 'Yip²', finish: { body: '#ece0c4', hair: '#ece4d4', fringe: '#b06848', ear: '#262428', skin: '#5c3c34', nose: '#30262a', muzzle: '#5c3c34', eye: '#8c6c58' } },
    { name: 'No Face', art: 'ruenoface', finish: { body: '#2a282e', hair: '#2a282e', fringe: '#dce4f4', ear: '#2a282e', skin: '#d4dcf0', nose: '#c8d4ec', muzzle: '#dce4f4', eye: '#e8d8e0' } },
  ],
  // --- BG Caps: Sad Zombie v2
  k4da07fb2: [
    { name: 'OG', finish: { body: '#a8c088', socket: '#f0eed4', ball: '#4c4c58', eye: '#f4f2e4', tongue: '#d88c84' } },
    { name: 'Munstard', finish: { body: marble('#8c6014', '#e0a020', '#eeb02c'), socket: '#e8e6f0', ball: '#17151c', eye: '#74c8ec', tongue: '#4c98dc' } },
    { name: 'Grand Daddy Purp', finish: { body: '#6c3ca4', socket: '#8450bc', ball: '#26242c', eye: '#c4c83c', tongue: '#a0cc3c' } },
    { name: 'MAC', finish: { body: '#8cc84c', socket: '#ecece4', ball: '#26222a', eye: '#f0ece0', tongue: '#e08c3c' } },
    { name: 'Unnamed Gray', finish: { body: '#5c6870', ball: '#747f88', eye: '#828c94', hole: '#333a42', tooth: '#5c6870' } },
  ],
  // --- BoomSnap Caps: BOSS Car
  k634cdbf2: [
    { name: 'Water Level', finish: { body: '#2468c8', wing: '#eeece6' } },
    { name: 'Emission', finish: { body: '#545458', wing: '#e84c28' } },
    { name: 'Radiator', finish: { body: '#5c5e60', wing: '#249ca0' } },
    { name: 'Angst of Akron', finish: { body: '#8c2440', wing: '#36343a' } },
    { name: '???', finish: { body: '#b8aca4', wing: '#5c1c98' } },
  ],
  // --- Clackeys: Apollo
  kb9416058: [
    { name: 'NASA', finish: { body: '#dcdcde', chest: '#d0ccc8', moon: marble('#3c3e44', '#686a70', '#80705c'), hose: '#302e34', left: '#2c4cb0', right: '#dc2c2c', rim: '#55565c' } },
    { name: 'Hyperspace', finish: { body: '#2c3cac', chest: '#242c80', moon: marble('#343840', '#6c727c', '#98a0ac'), hose: '#38a4e4', left: '#2c4cc4', right: '#e02c2c', port: '#e02c2c', rim: '#20204c' } },
    { name: 'ApolloGarde', finish: { body: '#8c8a94', chest: '#5c38a4', moon: { c: ['#17182c', '#1c3c50', '#34346c'], mix: 'marble', flake: '#8cc4e8', density: 0.07 }, hose: '#38363e', left: '#7048b8', port: '#f060c8', rim: '#c848a8' } },
    { name: 'Apollo Mercury', finish: { body: metal('#a88478'), moon: marble('#3c5c94', '#6494c8', '#c0a07c'), hose: '#8c7c7c', left: '#5c5a64', rim: '#6c5450' } },
    { name: 'Gold Plated', finish: { body: metal('#e0a030'), moon: metal('#e8b040'), hose: metal('#dca030'), left: metal('#dca030'), rim: metal('#a87020') } },
  ],
  // --- Craftkey: Kabi
  k78cd7b: [
    { name: 'Candle Bearer', art: 'kabicandle', finish: { body: '#cc3c2c', face: '#ecbcac', nose: '#ec5454', helm: '#a08850', crest: '#302c34', gem: '#302c34', mouth: '#7c3438' } },
    { name: 'Stonewyrm', finish: { body: '#5c5c68', face: '#74483c', nose: '#54444a', helm: '#74747e', crest: '#8c8c94', spire: '#80808a', gem: '#f0283c', collar: '#e48c28' } },
    { name: 'Emberguard', finish: { body: '#2c2e3a', face: '#e8c4a8', nose: '#c08c78', helm: '#2c58bc', crest: '#28a0d0', spire: '#7c3cc0', gem: '#f86428', mouth: '#74483c' } },
    { name: 'Fuzz', finish: { body: '#38385c', face: '#80483a', nose: '#4c3c44', helm: '#38385c', crest: '#f030a0', spire: '#40406a', gem: '#40406a', collar: '#f030a0' } },
    { name: 'Vigil', finish: { body: '#48342e', face: '#a0542c', nose: '#4c302a', helm: '#543a32', crest: '#a0542c', spire: '#6c4a3c', gem: '#e8dcc4', collar: '#b08838' } },
    { name: 'Nova', art: 'kabivents', finish: { body: '#5a5452', face: '#744232', nose: '#4a3434', eye: '#17151a', helm: '#645c58', crest: '#8c8886', gem: { c: ['#1c8c34', '#48dc40', '#7cf05c'], mix: 'marble', glow: '#38c838' }, collar: '#8c8680', mouth: '#2a1c1e' } },
    { name: '420:HIGH', art: 'kabismoke', finish: { body: { c: ['#ec4c9c', '#f08438', '#7c44b8'], mix: 'marble', scale: 2 }, face: { c: ['#f07838', '#ec4c94', '#8c4cc0', '#f4b838'], mix: 'marble', scale: 2.4 }, nose: '#3a2c34', eye: '#17151a', helm: { c: ['#ec5ca4', '#f49c40', '#8c5cc8', '#54b0dc'], mix: 'marble', scale: 1.6 }, crest: { c: ['#f07cb0', '#f4a850', '#9c6cd4', '#54b0dc'], mix: 'marble', scale: 1.8 }, collar: '#e0447c', mouth: '#2a1c1e' } },
    { name: 'Symbra', art: 'kabirunes', finish: { body: '#5c3426', face: '#844a34', nose: '#4c3834', eye: '#e0d8e8', shine: '#ec4c7c', helm: '#4a2c74', collar: '#8c5c3c', mouth: '#2a1c1e' } },
  ],
  // --- DCcaps: Ariete
  k8717b833: [
    { name: 'Original', finish: { body: { c: '#f2f1ee', matte: true }, face: '#ecc4a0', horn: '#94482c', mouth: '#b08460' } },
    { name: 'Valentine', finish: { body: { c: '#f0b8d0', matte: true }, face: '#eef2f6', horn: '#e4688c', mouth: '#b4bcc8' } },
    { name: 'Lime', finish: { body: { c: '#7c7e80', matte: true }, face: '#f0eae2', horn: '#c4e444', mouth: '#b8aca0' } },
    { name: 'Carbon', finish: { body: { c: '#4c4c50', matte: true }, face: '#f4ecdc', horn: '#ec5c24', mouth: '#b8a890' } },
    { name: 'Minty', finish: { body: { c: '#a4f0b4', matte: true }, face: '#f6f5f0', horn: '#ec4c5c', mouth: '#b4b8b0' } },
  ],

  // --- Destroyer Caps: Jethro
  k97354428: [
    { name: 'Karbala Fun-Dip', art: 'jethromoss', finish: { body: '#f0dfcf', rim: '#e8d4b4', eye: '#efe4e0', socket: '#2a2f22', tooth: '#e9dcd6', mouth: '#1f7a34' } },
    { name: 'Glorious Hole', art: 'jethrotar', finish: { body: { c: ['#ee4a22', '#f4642a', '#f59a34'], mix: 'marble', scale: 1.5 }, eye: '#22c890', eyer: '#2458b0', socket: '#6a1420', tooth: '#1c78c4', mouth: '#1fcf96' } },
    { name: 'Fake Rössler', art: 'jethrocoat', finish: { body: '#dce9ea', eye: '#2c2440', socket: '#352c54', tooth: '#cfe0dc', mouth: '#2a2038' } },
    { name: 'Ghost Stone', art: 'jethrostone', finish: { body: { c: ['#8a5a78', '#b083a0', '#c49ab4'], mix: 'marble', scale: 1.6 }, rim: '#c8a4bc', lip: '#c4a0b8', gum: '#cdb4c4', eye: '#6a2c40', socket: '#381824', tooth: '#e0c8d8', mouth: '#33141f' } },
    { name: 'Bugaboo Flu', art: 'jethroflu', finish: { body: { c: ['#7cbc94', '#8a9c78', '#92d0ac'], mix: 'marble' }, rim: '#8cd0b0', eye: '#7cc8a4', eyer: '#58b494', socket: '#5a3c3a', tooth: '#90d0a4', low: '#a4dcb4', mouth: '#5c4a34', lip: '#84cca4' } },
  ],
  // --- EzKeys: EzBee
  ka846a6fb: [
    { name: 'Honey', finish: { body: '#f2c214', beard: '#ecebe8', feeler: '#fbfaf7', eye: '#1a181c', hood: '#1f1d20', mark: '#f4f2ee' } },
    { name: 'Dora', finish: { body: '#f6c81c', beard: '#e2e0dd', eye: '#3c94e4', lip: '#3a90dc', feeler: '#3488e4', band: '#4c98dc', mark: '#ee4c30' } },
    { name: 'Merry Merry', finish: { body: '#1f8650', beard: '#ecebe8', eye: '#17161a', glint: '#f4f4f2', feeler: '#fbfaf7', lip: '#1a7446', hood: '#e23c44', mark: '#f2f0ec', crown: '#f4c418' } },
    { name: 'Jester', finish: { body: { c: ['#232025', '#b02038'], mix: 'split' }, beard: { c: ['#232025', '#a81c34'], mix: 'split' }, eye: '#e42c28', lip: { c: ['#b02038', '#232025'], mix: 'split' }, feeler: { c: ['#232025', '#c02a44'], mix: 'split' }, hood: { c: ['#b02038', '#b02038'], mix: 'split' }, band: '#e8e4e4', mark: { c: ['#b02038', '#232025'], mix: 'split' }, crown: '#f0eeec' } },
    { name: 'Nova', art: 'ezbeecamo', finish: { body: '#2c7c64', beard: '#2c7c64', eye: '#f6d414', tooth: '#e8c81c', feeler: '#1d1a20', mark: '#8ede44' } },
    { name: 'Flappy', art: 'ezbeebird', finish: { body: '#7c7c88', beard: '#1f9048', eye: '#f47850', lip: '#1f9048', tooth: '#f47850', feeler: '#f88868', hood: '#1a8040', band: '#ec6c48', mark: '#1f9048', crown: '#ec6040', gum: '#1c1a1e', glass: '#74cce0', rim: '#ec6444' } },
    { name: 'Pazer', art: 'ezbeemaze', finish: { body: '#3c3c7c', beard: '#2c2c64', eye: '#54b8dc', lip: '#2c2c64', tooth: '#54b8dc', feeler: '#6c80e0', hood: '#28285c', band: '#c83c44', mark: '#2c2c64', crown: '#c83440', gum: '#17151a', glass: '#1c1c22', rim: '#e03844' } },
  ],
  // --- HDKey: Ikarus
  kcfee1bc2: [
    { name: 'Son of the Forest', finish: { body: '#24583a', leaf: '#c8de28', leafb: '#58b43c', back: '#3f8c3c', seg: '#d0d42c', segb: '#4f9434', beak: '#e4502c', cord: '#f0c41c', wing: '#1c4430', foot: '#1c4430' } },
    { name: 'The King without Throne', finish: { body: '#8c1c2a', leaf: '#f8743c', leafb: '#ee4c2c', back: '#a4202c', seg: '#f07c2c', segb: '#7c1a24', beak: '#4c2a26', cord: '#f4e6d4', foot: '#f0ccc4', wing: '#6c1420' } },
    { name: 'The Great Wall', finish: { body: '#8c4e2c', leaf: '#e4b828', leafb: '#c89422', back: '#5a3422', seg: '#dcac2c', segb: '#74412a', beak: '#3c241c', cord: '#f6ece0', wing: '#6a3c26' } },
    { name: 'Man of Steel', finish: { body: '#2e2d32', leaf: '#f0e8d2', leafb: '#8c8e96', back: '#5a5c64', seg: '#6c6e76', segb: '#3c3c42', beak: '#f0e8d2', cord: '#f0e6cc', foot: '#d0c8b4' } },
    { name: 'Carbonika', finish: { body: '#20263a', leaf: '#f07420', leafb: '#f4ecd4', back: '#e06c24', seg: '#f07420', segb: '#7888a4', beak: '#ec6820', cord: '#f2ecd8', foot: '#f07420' } },
  ],
  // --- Monstera Keycaps: Monsuta
  kfdfd2b86: [
    { name: 'Pavati', finish: { body: '#1f4ca4', crest: '#1c2a6c', eye: '#f8bc1c' } },
    { name: 'Ube', finish: { body: '#ac98e0', crest: '#4a2c94', eye: '#e4ec94' } },
    { name: 'South Beach', finish: { body: '#28262b', crest: '#4cc8e4', eye: '#fc7468' } },
    { name: 'Boov', finish: { body: '#12b8c4', crest: '#4a4a52', eye: '#5c2c80' } },
    { name: 'Death Stalker', finish: { body: '#28272a', crest: '#b8ea58', eye: '#a8e448' } },
  ],
  // --- MUBAI: BB-Bear
  kabaa6329: [
    { name: 'Panda', finish: { body: '#2a292e', head: '#f0eee8', ear: '#2a292e', inner: '#2a292e', lash: { c: '#0f0e11', matte: true }, muzzle: '#f6f0ea', jar: '#4cdc24', cross: '#2a282c', claw: '#2a292e', belly: '#ecebe6' } },
    { name: 'Brown', finish: { body: '#7c4a30', lash: { c: '#34190f', matte: true }, muzzle: '#ecdcc8', inner: '#f4ece4', nose: '#33343e', jar: '#ecd040', cross: '#3a3430', claw: '#f2eae0' } },
    { name: 'Mocha', art: 'bearnought', finish: { body: '#7cb85c', lash: { c: '#33602a', matte: true }, muzzle: '#f0ecc4', nose: '#54382c', inner: '#5c3a2c', jar: '#34502e' } },
    { name: 'Kunamon', art: 'bearcheeks', finish: { body: '#34333c', lash: { c: '#0c0b0f', matte: true }, inner: '#e6ebf2', muzzle: '#f0ece8', jar: '#e23428', claw: '#34333c' } },
    { name: 'Valentine Day', art: 'bearalert', finish: { body: '#f48cb8', lash: { c: '#a83468', matte: true }, muzzle: '#fbeef0', nose: '#e84c7c', jar: '#ec2c34' } },
  ],
  // --- shirouu.kaps: Nekomata
  k5d5f23e8: [
    { name: 'Original', art: 'nekomataswirl', finish: { body: '#f2ece6', earl: '#6a4430', earr: '#eeb090', innerl: '#ee7030', eye: { c: '#1b191c', matte: true }, brow: '#7a5038', whisker: '#c89a24' } },
    { name: 'LPW (lavender purple white)', art: 'nekomatagrape', finish: { body: '#bca0e0', earl: '#6a3cc0', innerl: '#ece6f0', eye: { c: '#1d1a22', matte: true }, patch: { c: '#3c3b48', matte: true }, brow: '#6a3cc0', whisker: '#7446c8' } },
    { name: 'Camping', art: 'nekomataleaf', finish: { body: '#f4e6e0', earl: '#58cca0', earr: '#4ca4dc', innerl: '#1b191c', eye: { c: '#3c2024', matte: true }, brow: '#6cb4e4', nose: '#f0a0a4', whisker: '#5cd0a4' } },
    { name: 'Stroobery', art: 'nekomataberry', finish: { body: '#f0a8b0', earl: '#94202c', innerl: '#f0dcdc', eye: { c: '#8c1c28', matte: true }, patch: { c: '#c01c2c', matte: true }, brow: '#a02834', whisker: '#f2e4e4', nose: '#a02834' } },
    { name: 'WB (white black)', art: 'nekomatabone', finish: { body: '#f0e6da', earl: '#232126', innerl: '#f2ece4', eye: { c: '#1b191c', matte: true }, brow: '#1b191c', nose: '#1b191c' } },
  ],
  // --- CozCaps: XP v2
  kf79e64db: [
    { name: 'WarTorn', art: 'xpwound', finish: { body: '#e8d49c', eye: '#6c2434', tooth: '#f0e2b8', mouth: '#a02c28', tongue: '#e23a2a', slug: '#2c78b8' } },
    { name: 'BWM', art: 'xpsoot', finish: { body: '#ece8e2', eye: '#1c1b1f', tongue: '#f4f1ec', mouth: '#4a4848', slug: '#1c1b1f' } },
    { name: 'Bleeding Clouds', art: 'xpclouds', finish: { body: { c: ['#2c90bc', '#54b4d8', '#c4e4ee'], mix: 'marble', scale: 1.4 }, eye: '#f4f4f0', socket: '#1c5478', tongue: '#5cc0e0', slug: '#e4482c' } },
    { name: 'Pink Skies', art: 'xpskies', finish: { body: { c: ['#c8307c', '#e890bc', '#f6e4ee', '#a878c4'], mix: 'marble', scale: 1.3 }, eye: '#f6f2f4', socket: '#8c2468', tongue: '#f4e4ec', slug: '#2c88cc' } },
    { name: '94 Core', finish: { body: '#38286c', rag: '#402e78', brain: '#2c84d8', eye: '#1c1a22', socket: '#1a1430', tooth: '#4c3c80', tongue: '#b4e8c0', slug: '#1b1722' } },
  ],
  // --- DarkDarkPark: Puppet
  k816be7d9: [
    { name: 'OG', art: 'puppetpatch', finish: { body: '#cc2c48', padl: '#2c78b8', ringl: '#f0eef0', hole: '#2c2a30', nose: '#f0ecec', brow: '#e8e6ea', padr: '#d43c4c', rimr: '#2468b0', ringr: '#28242c', ball: '#f4f2f2', lip: '#2c6cb0', lipin: '#cc3048', tongue: '#e8c848', cheekr: '#ecebf0' } },
    { name: 'Test', finish: { body: '#8c8e90', padl: '#f4a01c', ringl: '#f2efe8', hole: '#262427', nose: '#f0ede6', brow: '#8c8e90', padr: '#d4b090', ringr: '#c02c24', ball: '#f4f0ea', lip: '#c8b49c', lipin: '#4c4a4c', tongue: '#f2efe8' } },
    { name: 'Contact dermatitis', art: 'puppetrash', finish: { body: '#bc7c50', ringl: '#c4bccc', hole: '#3a4038', nose: '#e0d4e4', brow: '#c08458', padr: '#7c2a20', ringr: '#64201a', ball: '#ccc0e0', lip: '#8c3424', tongue: '#e4d4e0' } },
    { name: 'Remaster', finish: { body: '#a09c96', hole: '#7c7873', lipin: '#75716c' } },
    { name: 'Prototype', finish: { body: '#ecc4b4', hole: '#dcac9c', lipin: '#c48c7c' } },
  ],
  // --- Alpha Keycaps: Pintut
  k81729267: [
    { name: 'Harvey', art: 'pintutmask', finish: { body: '#2c2c30', face: '#d8d0ba', iris: '#7c1c24', nail: '#2a282a' } },
    { name: 'Raymond', art: 'pintutbar', finish: { body: '#1c62d8', face: '#f2eee2', iris: '#2464d4', nail: '#2c74dc' } },
    { name: 'Frank', art: 'pintutdrool', finish: { body: '#34343a', face: '#6ca45c', iris: '#1c1a1e', nail: '#d4d4d8' } },
    { name: 'Mortimer', art: 'pintutgoo', finish: { body: '#4c2c98', face: flaked('#3c1a5c', '#d048e0', 0.4), band: '#8ce420', chin: '#84e01c', iris: '#b4ec48', nail: '#232026' } },
    { name: 'Kakuzu', art: 'pintutscarf', finish: { body: '#2a282b', face: '#b08a68', band: flaked('#a4a8b0', '#f4f6fa', 0.4), chin: '#4c506c', eye: '#7c2444', iris: '#54d4a4', nail: '#b4b8c0' } },
  ],
  // --- Animech: Mecko v2
  k81d3d023: [
    { name: 'Mr. Bee', finish: { body: '#f4b41c', wheel: '#7cc4c0', hub: '#f0a820', gear: '#9c8428', core: '#f0902c', shield: '#ec8c28', horn: '#3c74b0', snout: '#e88428', hair: '#6c6434', skin: '#fce4c0', mech: flaked('#8c9094', '#e4e8ec', 0.35), lens: '#5cb4d4', bulb: '#2c5474', bolt: '#d8862c', cuff: '#f4a82c', chest: '#b88c24', strap: '#e4b02c', foot: '#8c7424' } },
    { name: 'T800', finish: { body: '#34343a', wheel: '#e4e4e6', hub: '#e0403c', gear: '#7c808c', core: '#dc342c', shield: '#7c4a40', horn: '#dc3430', snout: '#3c4ca4', hair: '#a4543c', skin: '#fcc89c', mech: '#54565e', visor: '#3c3e46', lens: '#4c4e56', bulb: '#ec2c2c', bolt: '#8c4238', cuff: '#a0483c', chest: '#34449c', strap: '#3c50b4', foot: '#d8dce4' } },
    { name: 'Bushido', finish: { body: '#d8342c', wheel: '#2c70b0', hub: '#c43438', gear: '#54545c', core: '#f0eef0', shield: '#f0ecea', horn: '#d43c34', snout: '#f0ecea', hair: '#a42c34', skin: '#e8b484', mech: flaked('#a0a4a8', '#f0f2f4', 0.35), visor: '#2c78b8', lens: '#2c80c0', bulb: '#1c3c64', bolt: '#2c68a8', cuff: '#ecebee', chest: '#3c3c42', strap: '#ecebee', foot: '#2c78b8' } },
    { name: 'Bloody Valentine', finish: { body: '#ec3c54', wheel: '#a4586c', hub: '#e83c68', gear: '#f48cac', core: '#f4b428', shield: '#d068b8', horn: '#f8dce0', snout: '#dca42c', hair: '#c83c8c', skin: '#fcc4c8', mech: '#8c2c44', visor: '#c42c4c', lens: '#e8b430', bulb: '#7c2434', bolt: '#9c4cb4', cuff: '#f4dcec', chest: '#c89430', strap: '#f4e8ec', foot: '#ecb42c' } },
    { name: 'Zoro', finish: { body: '#0c7c70', wheel: '#2cc454', hub: '#3cd8b0', gear: '#5cd48c', core: '#2cc4a0', shield: '#2cb44c', horn: '#ec8c50', snout: '#28b09c', hair: '#3cb444', skin: '#f0dc90', mech: '#2c9c7c', visor: '#34c04c', lens: '#2cc4bc', bulb: '#145c64', bolt: '#5c3c2c', cuff: '#e0402c', chest: '#1cac8c', strap: '#24a474', foot: '#f0b42c' } },
  ],

  // --- Bailong: Hunter
  k718cc7e3: [
    { name: 'Camouflage', art: 'huntercamo', finish: { body: '#fcbc80', hat: '#747a74', beard: '#dcdce4', suit: '#54603c' } },
    { name: 'Cowboy', finish: { body: '#fcc084', hat: '#6c4428', beard: '#dcdce0', suit: '#54341c' } },
    { name: 'Ice and Snow', finish: { body: '#f0c890', hat: '#5c94d8', beard: '#f4d44c' } },
    { name: 'Luigi', art: 'hunterluigi', finish: { body: '#ecc490', hat: '#3cac3c', beard: '#60503c', pupil: '#2c6cc4', suit: '#24509c' } },
    { name: 'Mario', art: 'huntermario', finish: { body: '#f4cc98', hat: '#d42438', beard: '#6c5440', pupil: '#2c6cc4', suit: '#2c4c9c' } },
  ],

  // --- Cantoclicks: Eggtart
  k4674e52c: [
    { name: 'Strawberry Poptart', art: 'eggtartberry', finish: { body: '#e84840', trim: '#f8c0bc', tart: '#e88c3c', fill: '#f4e0e0' } },
    { name: 'Sewing Tin', art: 'eggtartpretzel', finish: { body: '#3c30a0', trim: '#ecebf6', tart: '#e4b478', fill: '#e4d870' } },
    { name: 'Snow-frosted', art: 'eggtartholly', finish: { body: '#f0d8b0', trim: '#f8f4f0', tart: '#8c5038', fill: '#f4f0ec' } },
    { name: 'Valentines', art: 'eggtartheart', finish: { body: '#fcd8d4', trim: '#f89ca0', tart: '#f48c90', fill: '#fcecea' } },
    { name: 'Matcha & Cream', art: 'eggtartleaf', finish: { body: '#f8ecc4', trim: '#b0d078', tart: '#e8a440', fill: '#8cac94' } },
  ],

  // --- EchoppCaps: Gudes
  k7bad6eb5: [
    { name: 'SmileWoB', art: 'gudessmile', finish: { body: '#2c2a2c', socket: '#1c1a1d' } },
    { name: 'Gum', art: 'gudesgum', finish: { body: '#b068c8' } },
    { name: 'Grillz', art: 'gudesgrillz', finish: { body: '#26242a', socket: '#1a181c' } },
    { name: 'Christmas', art: 'gudeschristmas', finish: { body: '#ece4d8' } },
    { name: 'Sand', art: 'gudessand', finish: { body: '#b89c74' } },
    { name: 'WoB', art: 'gudeswob', finish: { body: '#1a1a1c', socket: '#121214' } },
  ],

  // --- IISUDAS STUDIO: SUGER CUBE SUIT
  kcbb9aaab: [
    { name: 'OG', finish: { body: '#28282c', coat: '#74767c', trim: '#2c2c32', shirt: '#eceae8', tie: '#c03038', jabot: '#eceae8', button: '#dca050', pocket: '#54565c', grip: '#dca050', trouser: '#54565c', shoe: '#a0a2a8' } },
    { name: 'White suit', finish: { body: '#f0eeec', coat: '#f4f2f0', trim: '#26252a', shirt: '#f4f2f0', tie: '#c4303a', jabot: '#26252a', button: '#38363c', glove: '#26252a', grip: '#c4303a', trouser: '#26252a', shoe: '#38363c', cuff: '#26252a', brolly: '#26252a' } },
    { name: 'coco', art: 'sugercubecoco', finish: { body: '#2a2220', coat: '#c41c28', trim: '#f0ece8', shirt: '#b0a8a8', tie: '#f0ece8', button: '#2a2220', glove: '#841018', hat: '#26252a', trouser: '#d42430', shoe: '#26252a', cuff: '#f0ece8' } },
    { name: 'MC', art: 'sugercubemc', finish: { body: '#cc2018', coat: '#f8b41c', trim: '#dc2c1c', shirt: '#f8f0e4', tie: '#dc2c1c', glove: '#f8b41c', hat: '#f8f0e4', shoe: '#e83020', cuff: '#f8f0e4' } },
    { name: 'WOB', finish: { body: '#2a2a2e', coat: '#3c3c42', trim: '#f0f0f2', shirt: '#3c3c42', tie: '#f0f0f2', button: '#808088', glove: '#f0f0f2', trouser: '#ecebee', shoe: '#38383e' } },
  ],

  // --- Mastonon.kaps: Fastsquatch Fry Guy
  k75d2b4ec: [
    { name: 'OG', finish: { body: '#c41418', suit: '#e8242c', fry: '#f8cc18', chest: '#c4745c' } },
    { name: 'Mongo Mono', finish: { body: { c: '#989ca4', flake: '#d0d4d8', density: 0.08 }, suit: '#38383e', fry: '#bcb8bc', chest: '#a09ca0' } },
    { name: 'Geeked', finish: { body: '#2c2a2c', suit: '#9c9894', fry: '#f45020', chest: '#d84c30', eye: '#f0b45c' } },
    { name: 'Grimace', finish: { body: '#a86ce0', suit: '#6450c4', fry: '#40286c', chest: '#7054a4' } },
    { name: 'Powder Room', finish: { body: '#b4c4cc', suit: '#d0e4e8', fry: '#dceaea', chest: metal('#d8a850') } },
  ],

  // --- Navacaps: Pokcap
  k5ed3d9c9: [
    { name: 'Shadow Black', finish: { body: '#26252a', eye: '#e83440', tusk: '#e8dcc8', nostril: '#161518' } },
    { name: 'Cyanipok', finish: { body: '#7cd0c8', eye: '#f0749c', nostril: '#4c9c9c' } },
    { name: 'Pingpok', finish: { body: '#fc9cb0', eye: '#f4c420', tusk: '#ecf0e8', nostril: '#d86c84' } },
    { name: 'Purplepok', finish: { body: '#5434ac', eye: '#f0d820', nostril: '#301c70' } },
    { name: 'Toxinopok', finish: { body: '#e4f08c', eye: '#1c9c8c', tusk: '#f0ecf0', nostril: '#b0bc58' } },
  ],

  // --- Object.Garage: DisCat
  k74eb6da0: [
    { name: 'B & W', finish: { body: '#302f35', shutter: metal('#8c8e92'), eye: '#dcdee0', muzzle: '#46454c', nose: '#dcdee0', pad: '#f0b4bc', tail: '#26252a', stripe: '#b4bcc4' } },
    { name: 'Choco Banana', finish: { body: { c: ['#f0c420', '#f0c420', '#8c6844', '#84603c', '#84603c'], mix: 'fade', axis: 'z' }, shutter: metal('#5c6468'), eye: '#2c2a2c', muzzle: '#f0ece8', pad: '#f4b8bc', ear: '#f0dcd4', paw: '#f0ece8', tail: '#f4d468', stripe: '#7c5434' } },
    { name: 'Red Chili', finish: { body: { c: ['#1c7c40', '#1c7c40', '#e03c2c', '#e03c2c', '#e03c2c'], mix: 'fade', axis: 'z' }, shutter: metal('#d8a040'), eye: '#2c9c54', muzzle: '#e03c2c', pad: '#f8e4e0', paw: '#e03c2c', tail: '#1c7c40' } },
    { name: 'Hyper', finish: { body: '#9458cc', shutter: metal('#c4c4cc'), eye: '#7cdcdc', muzzle: '#a874d8', nose: '#f0a0d0', pad: '#f0ecf4', tail: '#9468d0', stripe: '#acdcf0' } },
    { name: 'Blossom', finish: { body: clear('#f4a0b8', 0.25), shutter: '#742440', eye: '#f8ecf0', muzzle: '#f4a0b8', nose: '#6448a8', pad: '#6448a8', ear: '#f8dce4', tail: '#f4b0c4', stripe: '#e85c84' } },
  ],

  // --- Ochre + Moss: Goob
  k6ef94a3d: [
    { name: 'Original', art: 'goobspots', finish: { body: '#54d47c', horn: clear('#b8f4d0', 0.4), rim: '#f0f8f0', cheek: '#e8b8dc', belly: '#f0f4ec', nostril: '#2c8c54' } },
    { name: 'Peperomia', art: 'goobyellow', finish: { body: '#fcb4bc', horn: clear('#f8e8f0', 0.35), eye: '#741c3c', rim: '#f48ca0', cheek: '#e4dce8', belly: '#fcecec', nostril: '#dc6478' } },
    { name: 'Lazuli (GMK Lazurite)', art: 'gooblazuli', finish: { body: '#f0ece6', horn: '#2444a0', eye: '#2454b4', rim: '#f4f2ee', cheek: '#f0ece6', belly: '#d8b478', nostril: '#c4bcb4' } },
    { name: 'Orion (GMK Stargaze)', art: 'gooborion', finish: { body: '#27324c', horn: '#f4d484', eye: '#1b1a1f', rim: '#e8e4e0', cheek: '#f0b8ac', nostril: '#121828' } },
    { name: 'Lady (SA Fledgling)', art: 'gooblady', finish: { body: '#f46478', horn: '#dcc4bc', eye: '#2c2440', cheek: '#f8b0bc', nostril: '#a82c44' } },
  ],

  // --- okeydokey studio: Bok
  k89245346: [
    { name: 'OG', finish: { body: '#c8ecfa', head: '#fcf6e6', comb: '#f45c48', eye: '#56626c', beak: '#f8c02c', cheek: '#f8dcc8', wing: '#c0e098' } },
    { name: 'Cheese', art: 'bokcheese', finish: { body: '#ffdc60', head: '#fff0c0', comb: '#f4542c', eye: '#3c64ac', beak: '#fcd860', cheek: '#fcb894' } },
    { name: 'Freg', art: 'bokfreg', finish: { body: '#b0ecb8', head: '#d8f6d8', comb: '#b4e8bc', brow: '#74b86c', eye: '#1c5c40', beak: '#e4e46c', cheek: '#f0c8a4' } },
    { name: 'Baer', art: 'bokbaer', finish: { body: '#f8dfc2', head: '#fcf3e8', comb: '#f0d4bc', brow: '#eca884', eye: '#5c4440', beak: '#e4a47c', cheek: '#c89078' } },
    { name: 'Potion (DSA Sylph Potion collab)', art: 'bokpotion', finish: { body: '#f6f0f8', head: '#fcf8fc', comb: '#84c8e8', brow: '#e8b4e0', eye: '#8cd0ec', beak: '#d8a0dc', cheek: '#f4d8e8', wing: '#dca8dc' } },
  ],

  // --- Omega Keycaps: Bear Princess
  k9192f54e: [
    { name: 'First Love', finish: { body: '#fcc4cc', rim: '#fcb4c0', muzzle: '#f8f0f2', nose: '#f05464', ear: '#fcb0bc', inner: '#cce4f0', bow: flaked('#e8e4e4', '#ffffff', 0.35), knot: '#c0e4f0', skin: '#fce8dc', lash: '#f48c94', curl: '#e4ecf0', tooth: '#fcf6f2', brace: '#94dcec', mouth: '#d83c68' } },
    { name: 'Grape', finish: { body: flaked('#50389c', '#8c78d0', 0.15), rim: '#d4b8f0', muzzle: '#ecf0f4', nose: '#dc6ca4', dot: '#26222e', inner: '#c8b4dc', ear: '#dcc4f0', bow: metal('#7c9c30'), skin: '#fcf4f4', lash: '#7c2038', curl: '#c878ac', brace: '#6cd0e4', mouth: '#5c5868' } },
    { name: 'Banana', finish: { body: '#fce024', rim: '#ecf4b4', muzzle: '#f8f6ee', nose: '#5c3420', ear: '#6c4020', inner: '#f4f0e8', bow: flaked('#a4e030', '#e0f880', 0.3), knot: '#a0e424', skin: '#fcecdc', lash: '#7c4420', curl: '#fcdc30', tooth: '#fcf8f0', brace: '#c0ecac', mouth: '#a86c58' } },
    { name: 'Honey Peach', finish: { body: '#dcd0a0', rim: '#f8ccc8', muzzle: '#e8e4e0', nose: '#d43c2c', dot: '#e8504c', ear: '#f0ecea', inner: '#f0b4b0', bow: flaked('#d4384c', '#f8a0a8', 0.35), knot: '#f03c44', skin: '#fcf2ec', lash: '#ec5458', curl: '#f4a4a4', brace: '#ecf0f2', mouth: '#ac4048' } },
    { name: 'Starry Night', finish: { body: flaked('#2c6494', '#a0c8e0', 0.15), rim: '#2c44b0', muzzle: '#64b0ec', nose: '#2c3cac', dot: '#c0ccd4', ear: '#2c44b0', inner: '#b0ccec', bow: flaked('#d8cc88', '#fcf8d0', 0.35), skin: '#e4ecfc', lash: '#2c44a0', curl: '#58a8e4', brace: '#9ce0ec', mouth: '#5c3ca0' } },
  ],

  // --- rtg_caps_: SA Blank
  kfcf1bcdb: [
    { name: 'Blue Capped', art: 'sablankcapped', finish: { body: { c: ['#3c80e4', '#5c98f0', '#8cb8f8', '#a4c8fc', '#a4c8fc'], mix: 'fade', axis: 'z' } } },
    { name: 'Orange Juice Drips', art: 'sablankorange', finish: { body: { c: '#f8981c', clear: 0.5 } } },
    { name: 'Twisted Lime Juice Drips', art: 'sablanktwisted', finish: { body: { c: '#38b01c', clear: 0.45 } } },
    { name: 'Spring Bling', art: 'sablankspring', finish: { body: { c: ['#c8a010', '#b8a814', '#6c9c1c', '#3c8c1c', '#2c7c18'], mix: 'fade', axis: 'z', clear: 0.35 } } },
    { name: 'Miami Night Light', art: 'sablankmiami', finish: { body: { c: ['#3c8c98', '#58a4a8'], mix: 'marble', clear: 0.35 } } },
  ],
  // --- Soom Caps: Catbutt (x tinymakesthings)
  k8d271a31: [
    { name: 'Kirby', art: 'catbuttkirby', finish: { body: '#fc8cb0', inner: '#fce8ec', pad: '#d8142c', mark: '#fce4ec' } },
    { name: 'Poor Man’s Bongo', art: 'catbuttbongo', finish: { body: '#eeecec', pad: '#f49cb4' } },
    { name: 'TWCKM25', finish: { body: '#9ce41c', pad: '#1e1e22' } },
    { name: 'Pure Beige', art: 'catbuttbeige', finish: { body: '#ccc6b4', head: '#9498a2', inner: '#eceae4', pad: '#1e1e22', arm: '#9498a2', leg: '#ccc6b4', tail: '#888c98', rump: '#9498a2' } },
    { name: 'Tuxedo', finish: { body: '#f2f1f2', head: '#2c2b30', inner: '#b494e0', eye: '#88e020', pad: '#48474e', paw: '#2c2b30', tail: '#2c2b30', rump: '#2c2b30', mark: '#1a191d' } },
  ],
  // --- Sway Caps: Boneana
  kfdde04e2: [
    { name: 'OG', finish: { body: '#2c2c2e', bone: '#ece6d8', peel: '#f4e81c' } },
    { name: 'Cupid’s Tip', finish: { body: '#f48c98', top: '#f89ca8', bone: '#f6f4f4', peel: '#e8201c' } },
    { name: 'TT-KEY', finish: { body: '#4c34b4', top: '#5c44c0', bone: '#fc8c34', peel: '#30b060' } },
    { name: 'BANana', finish: { body: { c: '#5c5038', flake: '#a08c50', density: 0.2 }, top: { c: '#1c6c6c', flake: '#4cf0d0', density: 0.5 }, bone: { c: '#4c20a8', flake: '#8c60e8', density: 0.2 }, peel: '#54c8dc' } },
    { name: 'Kamikakushi', finish: { body: '#2a2526', bone: '#f0ece0', peel: '#a084dc' } },
  ],
  // --- Unbranded.caps: Smokey
  kf2859582: [
    { name: 'Encore', art: 'smokeyencore', finish: { body: '#9c7cc8', ear: '#58b8cc', eye: '#68c4d8', nose: '#2c2428', tail: '#58b8cc' } },
    { name: 'Shamrock Shake', art: 'smokeyshamrock', finish: { body: { c: ['#148058', '#3ca880', '#c8dccc', '#eceee4'], mix: 'marble' }, eye: '#eeeee8' } },
    { name: 'Retro Light', art: 'smokeyretro', finish: { body: '#f2f1f0', eye: '#26252a' } },
    { name: 'Skeledoodle', art: 'smokeyskele', finish: { body: '#2a2a2e', eye: '#f4f3f1', groove: '#141416' } },
    { name: 'Toadstool', art: 'smokeytoad', finish: { body: '#0c7c60', eye: '#f4f3f1', groove: '#086048' } },
  ],
  // --- Aero Keys: Aerophant V1.3
  kd0b7a86d: [
    { name: 'Savanna Grey', finish: { body: '#b8b4c4', hole: '#6c6878', eye: '#f4f6f4', tusk: '#e8dcac' } },
    { name: 'Desert Brown', finish: { body: '#b48c70', hole: '#64483c', eye: '#f0ecd4', tusk: '#6c7ca4' } },
    { name: 'Carbon Copy', finish: { body: '#5c6064', hole: '#2c2e32', eye: '#ecece0', tusk: '#f45414' } },
    { name: 'Viper', finish: { body: '#28282a', hole: '#121214', tusk: '#5cd42c' } },
    { name: 'Blackriver', finish: { body: '#5c686c', hole: '#2c3438', eye: '#a02c98', tusk: '#c42cb8' } },
  ],
  // --- Apothecary Caps: Phantom Gateway
  kc614b47c: [
    { name: 'Borealis', art: 'phantomborealis', finish: { body: { c: '#4c28a4', flake: '#a880f8', density: 0.3, clear: 0.25 }, stone: '#dcd8dc', pool: '#2c1c78' } },
    { name: 'You Died (again)', finish: { body: { c: ['#8c7444', '#b8a47c', '#6c6444'], mix: 'marble', scale: 1.6, clear: 0.45 }, stone: '#c0c8cc', pool: { c: ['#24240f', '#6c6430', '#aca470', '#34301a'], mix: 'marble', scale: 3.6 } } },
    { name: 'Neutral', art: 'phantomspiral', finish: { body: { c: ['#3c3a40', '#a8a4ac', '#e4dce4', '#78747c'], mix: 'marble', scale: 1.4, clear: 0.35 }, stone: '#ccc4c8', pool: '#8c848c' } },
    { name: 'The Fade', art: 'phantomhand', finish: { body: { c: '#2c2c30', clear: 0.25 }, stone: '#a4a4a8', pool: '#161618' } },
    { name: 'Hadestown', art: 'phantomrose', finish: { body: { c: ['#1e161c', '#30141c', '#7c1420'], mix: 'marble', clear: 0.3 }, stone: { c: '#e0ac44', metal: true }, pool: '#2c0c10' } },
  ],
  // --- Ato Works: Kaps
  k4318ebcb: [
    { name: 'Twinkle Pt.1', art: 'kapstwinkle', finish: { body: '#2c6850', splash: '#1c6044', face: '#a86450', cap: '#247854', eye: '#f4f3f4', nose: '#e41c24', mark: '#b87c54' } },
    { name: 'Pumpkin Spice', art: 'kapsspice', finish: { body: { c: ['#dcb88c', '#e8d4b4', '#b88454'], mix: 'marble', scale: 1.4 }, splash: '#e6ebe6', face: '#eceeea', eye: '#8c5440', mark: '#a87058' } },
    { name: 'Mountain Peak', finish: { body: { c: ['#48b8b0', '#8cdcd4'], mix: 'marble', clear: 0.4 }, splash: { c: '#8cdcd4', clear: 0.4 }, face: { c: '#28b8b0', clear: 0.3 }, cap: { c: '#28b0a8', clear: 0.3 }, eye: '#e4eeec', nose: '#64d0cc', mark: '#188c88' } },
    { name: 'Magenta Steel', art: 'kapsmagenta', finish: { body: { c: ['#c0bfc4', '#f0406c', '#b4b3b8'], mix: 'marble', scale: 1.2, flake: '#f0f0f4', density: 0.08 }, splash: { c: '#b4b4b8', flake: '#f0f0f4', density: 0.1 }, face: { c: '#c0c0c4', flake: '#f4f4f8', density: 0.08 }, eye: '#f4506c', mark: '#6c6c74' } },
    { name: '23k', finish: { body: { c: '#585c6c', clear: 0.3, flake: '#e8d088', density: 0.1 }, splash: { c: '#585c6c', clear: 0.35, flake: '#ecd48c', density: 0.14 }, face: { c: '#484c5c', flake: '#f0d88c', density: 0.2 }, cap: { c: '#c8a474', flake: '#f4e0a8', density: 0.25 }, eye: '#98a0b4', nose: '#8088a0', mark: '#20222c' } },
  ],
  // --- Bad Habit Caps: Mori
  k92ee8150: [
    { name: 'Aluminum', finish: { body: { c: '#807a80', matte: true }, ball: '#867f86', finger: '#aaa4aa' } },
    { name: 'Copper', finish: { body: { c: '#a4543c', matte: true }, ball: '#b04c2c', finger: '#cc7454' } },
    { name: 'Bronze', finish: { body: { c: '#74583c', matte: true }, ball: '#7c5430', finger: '#a48058' } },
    { name: 'Cream Matcha', art: 'morimatcha', finish: { body: { c: ['#148c3c', '#24a84c', '#54c070'], mix: 'marble', scale: 1.5 }, rope: { c: ['#24a84c', '#a8d0a0', '#e8e0c4'], mix: 'marble', scale: 2 } } },
    { name: 'Memento MorGreen', art: 'morigreen', finish: { body: '#34323a', ball: { c: ['#4c4818', '#8c6820', '#5c6420', '#b08430'], mix: 'marble', scale: 1.6, clear: 0.45 }, finger: { c: '#ecd4d8', clear: 0.5 }, ground: { c: '#7c7c70', clear: 0.3 } } },
  ],
  // --- Coconut Keycaps: Melca
  kdf770293: [
    { name: 'MGB', art: 'melcamgb', finish: { body: '#f0e8cc', nose: '#f49484', mouth: '#f4846c' } },
    { name: 'Sniper', finish: { body: '#f2f3f8', low: '#26252c', ear: '#26252c', inner: '#4c94c8', nose: '#1c1b20', mouth: '#f0b4a8', foot: '#4c94c8' } },
    { name: 'Bubblegum', finish: { body: '#f8b8c4', low: '#98e0cc', inner: '#74d4bc', nose: '#1c1b20', foot: '#98e0cc', mouth: '#fc7c74' } },
    { name: 'Traveling', art: 'melcatravel', finish: { body: '#ccd8f0', nose: '#fc7c94', mouth: '#f8848c', hand: '#dce4f8', foot: '#dce4f8' } },
    { name: 'Moon', art: 'melcamoon', finish: { body: '#f6f5f5', low: '#9c9ca4', inner: '#fc7c84', nose: '#1c1b20', mouth: '#f88c88', foot: '#f6f5f5' } },
  ],
  // --- Dreadkeys: Six Feet Under
  k60ec77f5: [
    { name: 'Pharaoh', art: 'sixfeetpharaoh', finish: { body: '#b8cce0', under: '#26262c', eye: '#f0a81c' } },
    { name: 'Quasimummy', art: 'sixfeetquasi', finish: { body: '#dce028', under: '#222420', eye: '#e4e4e8', drip: '#f0301c', grub: '#ec341c' } },
    { name: 'Toxic Waste', art: 'sixfeettoxic', finish: { body: { c: '#a08c98', metal: true }, under: '#3c2c40', eye: '#18d85c', drip: '#28e06c', grub: '#7c9c80' } },
    { name: 'Voodoo (Commission)', art: 'sixfeetvoodoo', finish: { body: '#dcd4f0', under: '#28242c', eye: '#c8303c', drip: '#e81c24', grub: '#74342c' } },
    { name: 'Brass Attack - HGSP1', finish: { body: '#a89438', under: '#7c6c28', eye: '#b4a040' } },
  ],
  // --- Emotikeys: Frowny V1.5
  kc7b9b81d: [
    { name: 'Kaonashi', art: 'frownykao', finish: { body: '#302f34', stitch: '#7868c4', face: '#28272b', teeth: '#f2f1ee', mouth: '#a02424', finger: '#302f34' } },
    { name: 'Kaonashi : Side Print', art: 'frownykaoside', finish: { body: '#302f34', stitch: '#7868c4', face: '#28272b', teeth: '#f2f1ee', mouth: '#a02424', finger: '#302f34' } },
    { name: 'Anal Drip', art: 'frownydrip', finish: { body: '#e494b8', rim: '#6ce8dc', stitch: '#d82cb0', face: { c: '#e4e0c8', clear: 0.35 }, mouth: '#b4ac80', finger: '#f8f2e8' } },
    { name: 'Mictlan V2', art: 'frownymictlan', finish: { body: '#28272b', stitch: '#e8c43c', face: { c: '#242430', flake: '#6c84e0', density: 0.1 }, mouth: '#1c1c28', teeth: { c: '#a0a0a8', clear: 0.3 }, finger: { c: '#c4c4cc', clear: 0.35 } } },
    { name: 'SIMP Byote', art: 'frownysimptwo', finish: { body: '#b06cb4', rim: '#f4c4d8', stitch: '#f8d8e0', face: '#5c2c5c', mouth: '#7c3c64', teeth: { c: '#d8a4b8', clear: 0.4 }, finger: '#f8f6f4' } },
  ],

  // --- LazyCaps: Blind Bob
  kdcf4db63: [
    { name: 'Master', finish: { body: '#ac8070', hole: '#4c3028' } },
    { name: 'Ace Chemical Spill', art: 'blindbobace', finish: { body: '#f2f0ee', wrap: '#6c3c7c', hair: '#a8dc3c', nose: '#f6f4f2', mouth: '#a8302a', hole: '#d8a8a0' } },
    { name: 'Love is Love', finish: { body: LOVE, hair: { c: ['#f0a03c', '#f4b440', '#9ccc7c', '#48b4a4', '#4878d0'], mix: 'fade', axis: 'x', clear: 0.4 }, nose: clear('#b4d060'), mouth: clear('#a4cc5c'), cheek: { c: ['#f0a454', '#3464c8'], mix: 'split', clear: 0.4 } } },
    { name: 'Colorado in May', finish: { body: { c: ['#dce8f0', '#a8c4d8', '#e8f0f4'], mix: 'marble', clear: 0.3 }, wrap: { c: ['#a4bccc', '#84a0b4'], mix: 'marble' }, nose: '#dce6ec', cheek: '#b8ccd8', mouth: '#7c9cb4', hole: '#28445c' } },
  ],
  // --- DCcaps: Tusky
  kd425c60c: [
    { name: 'OG', finish: { body: '#cccac2', tusk: '#fbfaf6', eye: '#5c5a54' } },
    { name: 'Minty-Strawberry', finish: { body: '#74d0a4', tusk: '#f46480', eye: '#2c5c48' } },
    { name: 'Carbon', finish: { body: '#7c7c86', tusk: '#ece8da', nail: '#f88a30', eye: '#2c2c32' } },
    { name: 'Lime', finish: { body: '#80868e', tusk: '#a8dc24', eye: '#2c3034' } },
  ],
  // --- Rubrehose: Acid ‘Yote
  k3cfb5015: [
    { name: 'Proto', finish: { body: '#a09084', eye: '#6c5e54', ink: '#b0a094', nostril: '#5c4e46' } },
    { name: 'OG', finish: { body: '#26252b', mask: '#b8cce4', eye: '#17161a', ink: '#dce8f4', nose: '#1b1a1f', nostril: '#5c6470', fang: '#e4ecf4' } },
    { name: 'Joy (Flocked)', art: 'acidyoteflock', finish: { body: { c: ['#f2eec0', '#e4dca0'], mix: 'spots', scale: 3, matte: true }, ear: { c: ['#f4c47c', '#f8dca0'], mix: 'spots', scale: 3, matte: true }, mask: { c: ['#f8d094', '#fce0ac'], mix: 'spots', scale: 3, matte: true }, eye: '#7a5434', ink: '#f8f0d4', muzzle: { c: ['#f4f0c8', '#e8e0a8'], mix: 'spots', scale: 3, matte: true }, nose: '#2e2622', nostril: '#8c7c64' } },
    { name: 'Joy', art: 'acidyotejoy', finish: { body: '#f0eccc', ear: '#f8c484', mask: '#fcd098', eye: '#7c5434', ink: '#f8f0dc', muzzle: '#f4f0d4', nose: '#2e2622', nostril: '#94846c' } },
  ],
  // --- CozCaps: BucketHead
  k429e2db2: [
    { name: 'Green Algae', finish: { body: clear('#3474d4'), lid: clear('#44c044', 0.3), gap: '#2c5ca4', jaw: clear('#2848b8'), tooth: '#5c88d8' } },
    { name: 'Pink and Blue', finish: { body: clear('#5cecf4', 0.5), lid: clear('#54b0f4'), gap: '#3c9ce0' } },
    { name: 'Forest', finish: { body: clear('#64dc80', 0.25), gap: '#2c8048' } },
    { name: 'Golden Snitch', finish: { body: metal('#c4ac40'), lid: metal('#d8c45c'), gap: '#3c3418', dent: metal('#80641c') } },
  ],
  // --- Nubbinator: Harder Knock Waz
  k7b460375: [
    { name: 'Master', finish: { body: '#beb040', gap: '#7c7440' } },
    { name: 'Prototype', finish: { body: '#34bcb0', gap: '#1c8480' } },
    { name: 'Skeletor Variant', art: 'skeletorwaz2', finish: { body: clear('#4cc830') } },
    { name: 'Skeletor', art: 'skeletorwaz', finish: { body: '#d02448' } },
  ],
  // --- IISUDAS STUDIO: RASCAL
  k934369b9: [
    { name: 'Unripe', art: 'rascalunripe', finish: { body: '#c4d4d4', face: '#eceeec', hat: '#d8e0dc', brim: '#5c9ca4', ear: '#5c9ca4', inner: '#d8e0dc', hair: '#74b4b8', badge: '#dce4e0', button: '#4c8c96', cup: '#dce4e0', bow: '#5c9ca4' } },
    { name: 'No face MC', art: 'rascalnoface', finish: { body: '#4c3e20', face: '#f6e8c0', hat: '#4a3e22', hair: '#54462a', badge: '#6c5a30', bow: '#c42030' } },
    { name: 'Count’s kiss BLACK GOAT', art: 'rascalgoat', finish: { body: '#2a262b', face: '#f2eae6', hat: '#2a262b', inner: '#c02430', hair: '#f2eeec', badge: '#c02430', button: '#f0ece8', cup: '#b0242c', bow: '#f0ece8' } },
    { name: 'COCO', art: 'rascalcoco', finish: { body: '#4c3830', face: '#f6e0bc', hat: '#4a362e', brim: '#e8bc28', hair: '#f48c78', badge: '#f0a490', button: '#e8c028', cup: '#e88068', bow: '#c43c2c' } },
  ],
  // --- LazyCaps: Wicked Wanda
  k16cedf05: [
    { name: 'Master', finish: { body: '#7c7c86', pupil: '#34343a', ball: metal('#8c8890') } },
    { name: 'Love is Love', finish: { body: LOVE, skin: { c: ['#f0a080', '#f0dc88', '#a4d8a0', '#80b8e0', '#8c84d8'], mix: 'fade', axis: 'x', clear: 0.4 }, hair: '#eef0ee', brow: clear('#e8dc94'), eye: clear('#f0e8a4'), pupil: '#b4a85c', ball: clear('#7c80dc'), tag: clear('#8c84d8') } },
    { name: 'Wanda’s Corruption', finish: { body: '#2c2430', rim: flaked('#1c4c48', '#38c49c', 0.35), skin: '#f0c090', hair: '#34464c', eye: '#f4f4f2', pupil: '#d4d8d8', ball: metal('#6c6c74'), tag: '#ece8e4' } },
    { name: 'Ace Chemical Spill', art: 'wandaace', finish: { body: '#c02c24', skin: '#d8aca0', hair: '#f4cc20', eye: '#f4f4f6', pupil: '#3c98d8', ball: { c: '#5c4c54', clear: 0.5 }, tag: '#b0302c' } },
  ],
  // --- KBK-KWK: Death Lives v1
  kba20138c: [
    { name: 'Stone', finish: { body: { c: ['#b0ac98', '#bcb8a4', '#acaca4'], mix: 'marble' }, socket: '#6c6850' } },
    { name: 'Tinman', finish: { body: { c: ['#5c5046', '#7c6c5e', '#90806e'], mix: 'marble', scale: 1.6, metal: true }, face: metal('#b0a498'), socket: '#241c18' } },
    { name: 'Tang!', finish: { body: '#fc7c3c', socket: '#d8481c' } },
    { name: 'Crapple (1/1)', finish: { body: { c: ['#947448', '#a88a56', '#b89864', '#c0a874', '#b0a85a'], mix: 'marble', scale: 2 }, face: { c: ['#ac8c58', '#8c6c40'], mix: 'marble', scale: 2 }, socket: '#3c2a18' } },
  ],
};
