// Colorways matched by eye to archive photos, for the sculpts in models38.js and
// models39.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED20 = {
  // --- Dwarf Factory: The Eye
  k2f4af8f4: [
    { name: 'Minion', finish: { body: '#f0c832', eye: '#f4f3ec', pupil: '#17151a' } },
    { name: 'Sky Blue', finish: { body: '#5fc0dc', eye: '#f6efe6', pupil: '#f02a1c' } },
    { name: 'Laser Purple', finish: { body: '#6c3aae', eye: '#1aa0a4', pupil: '#f0561c' } },
    { name: 'Deep Ocean', finish: { body: '#0f63a0', eye: '#ffbe14', pupil: '#17151a' } },
    { name: 'Milky', finish: { body: '#f2e4bc', eye: '#1c1b1e', pupil: '#e83a30' } },
  ],
  // --- Dwarf Factory: Dwarf’s Bakery
  k2e84c766: [
    { name: 'OEM Tom Sandwich', art: 'bakerysandwich', finish: { body: '#ffb80c' } },
    { name: 'OEM NYC Hot Dog', art: 'bakeryhotdog', finish: { body: '#dc822c' } },
    { name: 'OEM Jerry Cheese', art: 'bakerycheese', finish: { body: '#fbb70e' } },
    { name: 'OEM Fluffy Waffle', art: 'bakerywaffle', finish: { body: '#e09a38' } },
    { name: 'OEM Sweet Cupcakes', art: 'bakerycupcake', finish: { body: '#a8501c' } },
    { name: 'Cherry Sweet Cupcakes', finish: { body: { c: ['#d8963c', '#e4aa50', '#a8642a'], mix: 'spots', scale: 3 }, paper: '#f3e9cc', cream: '#f4b0a8', icing: { c: ['#5a2410', '#7a3818'], mix: 'marble' }, cherry: '#c8181c', berry: '#e02c1c', sugar: '#ffc41c', lime: '#a8cc3c' } },
    { name: 'Cherry Fluffy Waffle', finish: { body: { c: ['#c8781c', '#dc9230', '#b8661a'], mix: 'marble', scale: 1.4 }, hole: '#8c4410', cherry: { c: ['#8c2c10', '#b8481c'], mix: 'marble', clear: 0.25 }, butter: '#fbe69c' } },
    { name: 'Cherry Jerry Cheese', finish: { body: { c: ['#f0921c', '#fab018', '#ffc21c'], mix: 'fade', axis: 'z' }, hole: '#dc6c18' } },
    { name: 'Cherry Tom Sandwich', finish: { body: '#f4c03c', hole: '#d8893c', ham: '#8c3018', leaf: { c: ['#3cae34', '#1f8c30'], mix: 'marble' }, cheese: '#ffbc18', gap: '#c87414', toast: { c: ['#ffd84c', '#ffe27c'], mix: 'marble' } } },
    { name: 'Cherry NYC Hot Dog', finish: { body: '#dc822c', hole: { c: ['#c8681c', '#dc822c', '#e8983c'], mix: 'fade', axis: 'z' }, leaf: { c: ['#3cae34', '#1c8430', '#6cd050'], mix: 'marble', scale: 2 }, sausage: '#c8201c', mustard: '#ffb424', seed: '#f8e4b0' } },
  ],
  // --- Dwarf Factory: Kraken Lite
  kb77baa40: [
    { name: 'SA Glorious Depth', finish: { body: { c: '#f4cc34', clear: 0.1 }, blaze: { c: '#f8f2d8', clear: 0.4 }, curl: { c: '#b8502a', clear: 0.1 }, eye: '#c82a1c', gravel: { c: ['#5c5854', '#2c2a2c', '#b4aea4'], mix: 'spots', scale: 3 }, shade: '#8a5c10', sea: '#1c2230', reef: '#1f5c94', coral: '#d0461e' } },
    { name: 'SA Dreamy Theater', finish: { body: { c: '#ec6ca0', clear: 0.1 }, blaze: { c: '#f6bcc8', clear: 0.4 }, curl: { c: '#5a4a90', clear: 0.1 }, eye: '#f0c028', gravel: { c: ['#5c4a3c', '#2c2630', '#c89a3c'], mix: 'spots', scale: 3 }, shade: '#7c1f4c', sea: '#1e1c34', reef: '#2a5c9c', coral: '#c84a4c' } },
    { name: 'SA Sunken Jade', finish: { body: { c: '#8aa83a', clear: 0.1 }, blaze: { c: '#d4d03c', clear: 0.4 }, curl: { c: '#c4502a', clear: 0.1 }, eye: '#d8301c', gravel: { c: ['#54534c', '#26282a', '#a8a698'], mix: 'spots', scale: 3 }, shade: '#3c5414', sea: '#141c1a', reef: '#2c5c3c', coral: '#8a3a28' } },
    { name: 'SA Antique Treasure', finish: { body: { c: '#d8982c', clear: 0.1 }, blaze: { c: '#f4d468', clear: 0.4 }, curl: { c: '#2c5a94', clear: 0.1 }, eye: '#5c8ab0', gravel: { c: ['#4c4844', '#262428', '#9c9488'], mix: 'spots', scale: 3 }, shade: '#6c400c', sea: '#1c1a1e', reef: '#2a5480', coral: '#a8682c' } },
    { name: 'DOM Glorious Depth', finish: { body: { c: '#f4cc34', clear: 0.1 }, blaze: { c: '#f8f2d8', clear: 0.4 }, curl: { c: '#b8502a', clear: 0.1 }, eye: '#c82a1c', gravel: { c: ['#5c5854', '#2c2a2c', '#b4aea4'], mix: 'spots', scale: 3 }, shade: '#8a5c10', sea: '#1c2230', reef: '#1f5c94', coral: '#d0461e' } },
    { name: 'DOM Dreamy theater', finish: { body: { c: '#ec6ca0', clear: 0.1 }, blaze: { c: '#f6bcc8', clear: 0.4 }, curl: { c: '#5a4a90', clear: 0.1 }, eye: '#f0c028', gravel: { c: ['#5c4a3c', '#2c2630', '#c89a3c'], mix: 'spots', scale: 3 }, shade: '#7c1f4c', sea: '#1e1c34', reef: '#2a5c9c', coral: '#c84a4c' } },
    { name: 'DOM Sunken Jade', finish: { body: { c: '#8aa83a', clear: 0.1 }, blaze: { c: '#d4d03c', clear: 0.4 }, curl: { c: '#c4502a', clear: 0.1 }, eye: '#d8301c', gravel: { c: ['#54534c', '#26282a', '#a8a698'], mix: 'spots', scale: 3 }, shade: '#3c5414', sea: '#141c1a', reef: '#2c5c3c', coral: '#8a3a28' } },
    { name: 'DOM Antique Treasure', finish: { body: { c: '#d8982c', clear: 0.1 }, blaze: { c: '#f4d468', clear: 0.4 }, curl: { c: '#2c5a94', clear: 0.1 }, eye: '#5c8ab0', gravel: { c: ['#4c4844', '#262428', '#9c9488'], mix: 'spots', scale: 3 }, shade: '#6c400c', sea: '#1c1a1e', reef: '#2a5480', coral: '#a8682c' } },
  ],
  // --- Dwarf Factory: Mystic Dragon v1 Lite
  k7f0e899c: [
    { name: 'SA Golshan', finish: { body: '#ec3c6c', wing: '#d82a5c', spike: '#f8a4b4', eye: '#f6e8c0', ring: '#8c8a90', rock: { c: '#2f8088', clear: 0.3 }, moss: { c: '#5cb0b0', clear: 0.3 }, river: '#dfe8ea', deep: '#5c8088', mist: '#c4d2d4' } },
    { name: 'SA Auroroar', finish: { body: '#2cb0a8', wing: '#1f8cb8', spike: '#8ce090', eye: '#f0d040', ring: '#c0282c', rock: { c: '#8c4a2c', clear: 0.3 }, moss: { c: '#c08a3c', clear: 0.3 }, river: '#a8d0ec', deep: '#2a64a0', mist: '#dcc8c4' } },
    { name: 'SA Elios', finish: { body: '#eca41c', wing: '#d88c14', spike: '#ffd45c', eye: '#c83c1c', ring: { c: '#c0c2c6', metal: true }, rock: { c: '#174a6c', clear: 0.3 }, moss: { c: '#2f7ca0', clear: 0.3 }, river: '#d4e8ee', deep: '#3c7c98', mist: '#b4c8d4' } },
    { name: 'SA jacinth', finish: { body: '#f07a14', wing: '#e8640c', spike: '#ffb03c', eye: '#f6e070', ring: '#4c4c54', rock: { c: '#6c5c34', clear: 0.3 }, moss: { c: '#b89440', clear: 0.3 }, river: '#dcdfe8', deep: '#5c6070', mist: '#ccccd6' } },
    { name: 'DOM Golshan', finish: { body: '#ec3c6c', wing: '#d82a5c', spike: '#f8a4b4', eye: '#f6e8c0', ring: '#8c8a90', rock: { c: '#2f8088', clear: 0.3 }, moss: { c: '#5cb0b0', clear: 0.3 }, river: '#dfe8ea', deep: '#5c8088', mist: '#c4d2d4' } },
    { name: 'DOM Auroroar', finish: { body: '#2cb0a8', wing: '#1f8cb8', spike: '#8ce090', eye: '#f0d040', ring: '#c0282c', rock: { c: '#8c4a2c', clear: 0.3 }, moss: { c: '#c08a3c', clear: 0.3 }, river: '#a8d0ec', deep: '#2a64a0', mist: '#dcc8c4' } },
    { name: 'DOM Elios', finish: { body: '#eca41c', wing: '#d88c14', spike: '#ffd45c', eye: '#c83c1c', ring: { c: '#c0c2c6', metal: true }, rock: { c: '#174a6c', clear: 0.3 }, moss: { c: '#2f7ca0', clear: 0.3 }, river: '#d4e8ee', deep: '#3c7c98', mist: '#b4c8d4' } },
    { name: 'DOM jacinth', finish: { body: '#f07a14', wing: '#e8640c', spike: '#ffb03c', eye: '#f6e070', ring: '#4c4c54', rock: { c: '#6c5c34', clear: 0.3 }, moss: { c: '#b89440', clear: 0.3 }, river: '#dcdfe8', deep: '#5c6070', mist: '#ccccd6' } },
  ],
  // --- Dwarf Factory: McWhale 2022
  k3e7c8c0a: [
    { name: 'SA Sunstone', art: 'mcwhale46', finish: { body: '#ece0cc', window: '#f07a1c', fin: '#e4d4bc', jaw: '#8c8a86', hose: '#e8641c', hose2: '#1f9c74', plate: { c: '#c02c22', clear: 0.25 }, bumper: '#f0681c', block: { c: '#f05a1c', clear: 0.25 } } },
    { name: 'SA Hummingbird', art: 'mcwhale86', finish: { body: '#8cd42c', window: '#f0702c', fin: '#6cc434', jaw: '#9c9ca0', hose: '#e86424', hose2: '#6c4cb0', plate: { c: '#5a56a4', clear: 0.25 }, bumper: { c: '#a8d42c', clear: 0.3 }, block: { c: '#f0641c', clear: 0.25 } } },
    { name: 'SA Heliodor', art: 'mcwhale97', finish: { body: '#f8c010', window: '#3c3c40', fin: '#d09c18', jaw: '#8c8a88', hose: '#f0b418', hose2: '#77777d', plate: { c: '#64707c', clear: 0.25 }, bumper: { c: '#e8b020', clear: 0.3 }, block: { c: '#f0981c', clear: 0.25 } } },
    { name: 'SA Plasma', art: 'mcwhale53', finish: { body: { c: ['#f0b098', '#e0486c', '#cc2c50'], mix: 'fade', axis: 'x' }, window: '#c4b4bc', fin: '#e0405c', jaw: '#8c8890', hose: '#e03c5c', hose2: '#5454a4', plate: { c: '#e4e0e4', clear: 0.25 }, bumper: '#a8245c', block: { c: '#c42c64', clear: 0.25 } } },
    { name: 'SA Infrared', art: 'mcwhale48', finish: { body: { c: ['#f8d45c', '#f4905c', '#ec3c50'], mix: 'fade', axis: 'x' }, window: '#2cc4b4', fin: '#f0344c', jaw: '#9c98a0', hose: '#ec8460', hose2: '#1f7cc0', plate: { c: '#18d0cc', clear: 0.25 }, bumper: '#9434c8', block: { c: '#f83c48', clear: 0.25 } } },
  ],
  // --- Dwarf Factory: McWhale 2021
  ka775ddb0: [
    { name: 'SA Blubelle', art: 'mcwhale98', finish: { body: '#3c90dc', window: '#f4c42c', jaw: '#b4b6b8', hose: '#f0b81c', hose2: '#8c9098', plate: { c: '#f0ac28', clear: 0.25 }, bumper: '#24548c', block: { c: '#eca824', clear: 0.25 } } },
    { name: 'SA Sentry', art: 'mcwhale92', finish: { body: '#f8c020', window: '#58d0dc', fin: '#dc981c', jaw: '#a8aaac', hose: '#e07a2c', hose2: '#1fa09c', plate: { c: '#ece4cc', clear: 0.25 }, bumper: { c: '#1a9ca4', clear: 0.3 }, block: { c: '#f4ac30', clear: 0.25 } } },
    { name: 'SA Commander', art: 'mcwhale93', finish: { body: '#f2f0ee', window: '#f04420', jaw: '#8c8c92', hose: '#e83428', hose2: '#8c8c92', plate: { c: '#eceaee', clear: 0.25 }, bumper: { c: '#d8282c', clear: 0.3 }, block: { c: '#e03430', clear: 0.25 } } },
    { name: 'SA Mectarine', art: 'mcwhale97', finish: { body: '#f87858', window: '#a8bccc', fin: '#f0604c', jaw: '#8c8482', hose: '#a8645c', hose2: '#2490ac', plate: { c: '#f8ccb0', clear: 0.25 }, bumper: { c: '#e85c4c', clear: 0.3 }, block: { c: '#f0705c', clear: 0.25 } } },
    { name: 'SA Neonium', finish: { body: { c: ['#b4e45c', '#64d87c', '#4cc88c'], mix: 'fade', axis: 'x' }, window: '#f06ca0', fin: '#7cdc74', jaw: '#74787c', hose: '#2c9ca8', hose2: '#e06cb0', plate: { c: '#8454a4', clear: 0.25 }, bumper: { c: '#ec7cbc', clear: 0.3 }, block: { c: '#e06c98', clear: 0.25 } } },
  ],
  // --- Dwarf Factory: Keycasaurus
  ke8fff008: [
    { name: 'T-wrex Hallow', art: 'saurushallow', finish: { body: '#1c8c94', rock: '#6c4634', stone: '#a4946c' } },
    { name: 'Hammerit Silas', art: 'saurushammerit', finish: { body: '#14786a', rock: '#8c5a2c', stone: '#98895f' } },
    { name: 'Razor Riptide', art: 'saurusriptide', finish: { body: '#4a6e90', rock: '#5c5a5c', stone: '#a4946c' } },
    { name: 'Bumperboi Terra', art: 'saurusterra', finish: { body: '#b8682c', rock: '#96602c', stone: '#a4946c' } },
    { name: 'T-wrex Rexed', art: 'saurusrexed', finish: { body: '#c23026', rock: '#646266', stone: '#a4946c' } },
    { name: 'Hammerit Terra', art: 'saurushammeritterra', finish: { body: '#b87828', rock: '#7c4a30', stone: '#98895f' } },
    { name: 'Razord Terra', art: 'saurusrazorterra', finish: { body: '#a45424', rock: '#7c4a30', stone: '#98895f' } },
    { name: 'Bumperboi Silas', art: 'saurusbumpersilas', finish: { body: '#4c8428', rock: '#7c4a30', stone: '#98895f' } },
  ],
  // --- Dwarf Factory: The P.A.M
  k409b96f6: [
    { name: 'SA AFV Mars', finish: { body: { c: '#645c60', metal: true }, hull: '#575053', deck: '#7c7276', gun: { c: '#8c888c', metal: true }, skirt: '#4c4648', soil: { c: '#ea742c', clear: 0.15 }, dust: '#f59048', crack: '#7c2408' } },
    { name: 'SA AFV Neptune', finish: { body: { c: '#d0a01e', metal: true }, hull: '#94603a', deck: '#80583a', gun: { c: '#a87444', metal: true }, skirt: '#8a6430', soil: { c: '#0f5c90', clear: 0.15 }, crack: '#0a2c4c', dust: { c: ['#2a90c8', '#c8a02c'], mix: 'spots', scale: 1.5 } } },
    { name: 'SA AFV Moon', finish: { body: { c: '#94805c', metal: true }, hull: '#5c5a60', deck: '#e0402a', gun: { c: '#7c8084', metal: true }, skirt: '#5c5044', soil: { c: '#4e4c48', clear: 0.15 }, dust: '#a49e86', crack: '#242322' } },
  ],
  // --- Kook: Kook
  ka2028fda: [
    { name: 'SGMK 2022', finish: { body: '#f0bca4', hat: '#e02a30', finger: '#c8707c', eye: '#f2ebe4', gum: '#d47e6a', tooth: '#fbf6ee', tongue: '#d81f30' } },
    { name: 'Whaddup Man?', art: 'kooklids', finish: { body: '#ece6b4', hat: '#7cd8a8', finger: '#f0602a', eye: '#e08a5c', gum: '#c9b98c', tooth: '#fbfaf6', tongue: '#d41a22' } },
    { name: 'Fleshy Goodness', finish: { body: '#5fae7c', hat: '#1f8c4c', finger: '#1f5c34', eye: { c: '#5cc4ff', glow: '#4cb4ff' }, pupil: { c: '#bfeaff', glow: '#d8f4ff' }, gum: '#6c1c14', tooth: '#ead68c', tongue: '#5a3a78' } },
    { name: 'Two Face', art: 'kookhalves', finish: { body: '#ecd8c8', hat: '#26242a', finger: '#6c7886', eye: '#d4e4f4', gum: '#9c5a44', tooth: '#e8f0f2', tongue: '#c01c24' } },
    { name: 'Dollar Bling', art: 'kookbling', finish: { body: '#dfeef0', hat: '#1d1c22', finger: '#eaf4f6', eye: '#1b1a20', pupil: '#1b1a20', gum: '#c4d8dc', tooth: '#eef8fa', tongue: '#1b1a20' } },
  ],

  // --- Dwarf Factory: The Lighthouse
  k85634853: [
    { name: 'DOM Imperial Red', finish: { body: clear('#c8323e', 0.3), ripple: '#f08a66', sea: marble('#8c2c3c', '#b85060'), rock: '#2b2428', moss: '#2f8fa6', whale: '#dc4430', belly: '#c88c40', spot: '#f0a080', tower: '#7c4434', stripe: '#b0402c', lamp: metal('#a8562e') } },
    { name: 'DOM Inferno', finish: { body: clear('#e2502e', 0.3), ripple: '#ffb060', sea: marble('#c8442c', '#f07838'), rock: '#6c5c48', moss: '#a08c68', whale: '#46302a', belly: '#e08a38', spot: '#f6ece0', tower: '#cfc0a4', stripe: '#c04428', lamp: metal('#c89a50') } },
    { name: 'DOM Blue Sea', finish: { body: clear('#1e7ec8', 0.3), ripple: '#8fe2f2', sea: marble('#1c90c0', '#3cc0dc'), rock: '#2e3226', moss: '#7e8a52', whale: '#55575e', belly: '#eceae6', spot: '#f4f2ee', tower: '#f0ece4', stripe: '#dc3c28', lamp: metal('#cfc478') } },
    { name: 'DOM Borealis', finish: { body: clear('#2fae90', 0.3), ripple: '#a4ecd2', sea: marble('#3a8c60', '#62b888'), rock: '#4c3c22', moss: '#a87c34', whale: '#f28a1c', belly: '#f8d248', spot: '#fbe28a', tower: '#f0ece0', stripe: '#d83c28', lamp: metal('#d8b850') } },
    { name: 'DOM Miami', finish: { body: clear('#4aaad2', 0.3), ripple: '#f4d488', sea: marble('#d8606a', '#ee8a86'), rock: '#3c3e2c', moss: '#8c8c64', whale: '#1fa8da', belly: '#cfc6de', spot: '#f2f4f2', tower: '#f0eee8', stripe: '#2fb2cc', lamp: metal('#c8aa4c') } },
  ],
  // --- Dwarf Factory: Kraken
  k17c46801: [
    { name: 'SA Deep Ocean', finish: { body: '#1f78d8', crown: '#48bcec', pearl: '#dcf4fa', arm: '#1a58b8', weed: '#1c5c4c', coral: '#e070a8', stem: '#f09a34', bud: '#3a78d0', gold: metal('#d8a040') } },
    { name: 'SA Emerald', finish: { body: '#1c9aa0', crown: '#4cd4c4', pearl: '#d8f6ec', arm: '#187488', weed: '#1a5a58', coral: '#e08a30', stem: '#f0a63c', bud: '#2c8c98', gold: metal('#d89a3c') } },
    { name: 'SA Radium', finish: { body: '#3cc43c', crown: '#a4e44c', pearl: '#eefcc4', arm: '#168a50', weed: '#0f5c44', coral: '#e8a02c', stem: '#d8c044', bud: '#58d0a0', gold: metal('#d8b43c'), eye: '#e0607c' } },
    { name: 'SA Eternal Flame', finish: { body: '#e4322a', crown: '#f8842c', pearl: '#fce8a8', arm: '#b81c24', weed: '#5c2c2c', coral: '#2a9c8c', stem: '#d83a30', bud: '#c83028', gold: metal('#c88c30'), eye: '#7c1418' } },
    { name: 'SA Octopods', finish: { body: '#dc7c1c', crown: '#f4a828', pearl: '#fdf0b8', arm: '#b04c1c', weed: '#58602c', coral: '#c85030', stem: '#d88a50', bud: '#c06024', gold: metal('#d8a83c'), eye: '#3c9c4c' } },
  ],
  // --- Dwarf Factory: The Panzer II
  ke798d4fb: [
    { name: 'Bermuda', art: 'panzerstar', finish: { body: clear('#2c88cc', 0.4), crack: '#1a4c88', sand: '#d8c890', reef: '#e8502c', hull: '#f0b820', turret: '#f4cc30', trim: '#3aa4c4', muzzle: '#e8cc70', track: '#3a4650', hatch: '#48b0cc', mark: '#f0ecd8', growth: '#d8443c', scrap: '#7c5a3c', wall: '#1c3c70' } },
    { name: 'Desolator', finish: { body: clear('#1cb49c', 0.4), crack: '#0f7472', sand: '#b4d088', hull: '#e8541c', turret: '#f8b41c', trim: '#c83418', muzzle: '#1c1b1e', track: '#6c5c4c', growth: '#d8d45c', scrap: '#3c5c5c', wall: '#1c7c68' } },
    { name: 'Frostbite', finish: { body: clear('#e45630', 0.4), crack: '#a03420', sand: '#e8e4dc', hull: '#b4b4b4', turret: '#eceae6', trim: '#e03c28', muzzle: '#98989a', track: '#3a3c44', growth: '#8c3420', wall: '#a03420' } },
    { name: 'Mariana', art: 'panzerstar', finish: { body: clear('#1c949c', 0.4), crack: '#105860', sand: '#58a08c', reef: '#a8d8a0', hull: '#ec7c1c', turret: '#e4e0d4', trim: '#d86420', muzzle: '#c8c4b0', track: '#4c4a34', hatch: '#26262a', mark: '#f0ece4', growth: '#e0743c', wall: '#145c64' } },
    { name: 'Tsunami', finish: { body: clear('#c47e3e', 0.4), crack: '#6c4020', sand: '#4cb0d8', reef: '#e4eef0', hull: '#1f9c40', turret: '#2fae58', trim: '#e8d420', muzzle: '#4cb070', track: '#5c3c20', growth: '#7c5028', scrap: '#8c5028', wall: '#a8601c' } },
  ],
  // --- Dwarf Factory: The Anura Fruit
  k1e5b55de: [
    { name: 'Kiwi', art: 'anurakiwi', finish: { body: clear('#98a434', 0.4), rim: '#1f7038', pulp: '#c8e88c', face: '#cdeaa4', skin: '#b8a82c', ring: '#7cb048', glass: '#c4cc94' } },
    { name: 'Pineapple', art: 'anurapineapple', finish: { body: clear('#f0b41c', 0.4), rim: '#f8dc4c', pulp: '#fce460', face: '#f8d43c', skin: '#f4c83c', frill: '#f0c040', ring: '#e8b428', glass: '#e8d468' } },
    { name: 'Dragon Fruit', art: 'anuradragon', finish: { body: clear('#e4447f', 0.4), rim: '#ec4450', pulp: '#f4f0f2', face: '#f4bcc8', skin: '#2c9c48', frill: '#f08cac', ring: '#d8386c', glass: '#e0b4c4' } },
    { name: 'Watermelon', art: 'anuramelon', finish: { body: clear('#86c074', 0.4), rim: '#f0ecc4', pulp: '#ee4a38', face: '#a4d890', skin: '#8cc87c', frill: '#5cac6c', ring: '#ece8c4', glass: '#c0d0b8' } },
    { name: 'Strawberry', art: 'anurastrawberry', finish: { body: clear('#e04444', 0.4), rim: '#a83434', pulp: '#f8a890', face: '#f47c78', skin: '#e4463c', frill: '#e85048', ring: '#98a044', glass: '#e8b8b0' } },
  ],
  // --- Dwarf Factory: The Anura 2.0
  k84caf833: [
    { name: 'SA Arthas', art: 'anurapondspots', finish: { body: clear('#2460c8', 0.35), pad: '#6c90d8', edge: '#b4c8f0', vein: '#4870c4', crown: '#d03c8c', face: '#f0602c', chin: '#f8d4b8', back: '#80284c', newt: '#ff8c34', weed: '#5c2450', stick: '#a4a4c0' } },
    { name: 'SA Hopper', art: 'anurapondpatch', finish: { body: clear('#5c8498', 0.35), pad: '#7ca8b4', edge: '#eaf2f4', vein: '#a8ccd4', crown: '#7c3c7c', face: '#6c306c', chin: '#f8ecf2', back: '#4c2450', tongue: '#d8642c', newt: '#ff7038', weed: '#5c2c5c', stick: '#8c98a4' } },
    { name: 'SA Agura', art: 'anurapondrings', finish: { body: clear('#707478', 0.35), pad: '#7c5c48', edge: '#ece0cc', vein: '#d8c8b0', crown: '#e0342c', face: '#d82c28', chin: '#dcd8d4', back: '#a02420', tongue: '#d8d0c8', newt: '#2ca0c8', weed: '#4c6c28', stick: '#a49490' } },
    { name: 'SA Gorf', art: 'anurapondstripes', finish: { body: clear('#14aca8', 0.35), pad: '#3c9c38', edge: '#e0d450', vein: '#6cbc44', crown: '#d89c50', face: '#e8b040', chin: '#faead0', back: '#9c6434', newt: '#2c6cc4', weed: '#b83434', stick: '#b0a48c' } },
    { name: 'SA Romefro', art: 'anurapondstripes', finish: { body: clear('#6890c0', 0.35), pad: '#e08c24', edge: '#f4c464', vein: '#f0a83c', crown: '#4c70b8', face: '#3c60a8', chin: '#faeedc', back: '#34508c', tongue: '#d8642c', newt: '#ff6438', weed: '#1c7c74', stick: '#c08c68' } },
  ],
  // --- Dwarf Factory: The Curiosity Bottle
  k5ac0b64e: [
    { name: 'DPBoi', art: 'curiomerc', finish: { body: clear('#d2323a', 0.35), neck: clear('#c04a40', 0.4) } },
    { name: 'Nofaceboi', art: 'curiospirit', finish: { body: '#34364a', neck: '#8c8480' } },
    { name: 'Geenageboi', art: 'curioteen', finish: { body: clear('#4cac2c', 0.35), neck: clear('#7aa850', 0.4) } },
    { name: 'Pikaboi', art: 'curiomouse', finish: { body: clear('#f6cc28', 0.25), neck: clear('#d89a34', 0.4) } },
    { name: 'Mustacheboi', art: 'curioplumber', finish: { body: clear('#d0945a', 0.25), neck: clear('#c0504c', 0.4) } },
    { name: 'Geishaboi', art: 'curiogeisha', finish: { body: clear('#f4f3ef', 0.15), neck: clear('#e4e0d8', 0.4) } },
  ],
  // --- Dwarf Factory: The Underworld
  k5e1a2258: [
    { name: 'The Lord La Noche', art: 'underworldlord', finish: { body: { c: '#4c4c50', matte: true }, skull: '#18181b', frame: '#48c8c0' } },
    { name: 'The Lord El Día', art: 'underworldlordday', finish: { body: { c: '#4c4c50', matte: true }, skull: '#18181b', frame: '#f45a68' } },
    { name: 'The Lady La Noche', art: 'underworldlady', finish: { body: { c: '#4c4c50', matte: true }, skull: '#18181b', frame: '#fa8420' } },
    { name: 'The Lady El Día', art: 'underworldladyday', finish: { body: { c: '#4c4c50', matte: true }, skull: '#18181b', frame: '#f45a68' } },
    { name: 'The Soul-guide La Noche', art: 'underworldguide', finish: { body: { c: '#4c4c50', matte: true }, skull: '#18181b', frame: '#b050b8' } },
    { name: 'The Soul-guide El Día', art: 'underworldguideday', finish: { body: { c: '#4c4c50', matte: true }, skull: '#18181b', frame: '#fa7a1c' } },
  ],

  // --- MOZIcaps: Hakarri
  kae7c7831: [
    { name: 'Skyline', art: 'hakarrisky', finish: { body: { c: ['#1f86b4', '#2f98c4', '#58b0d4'], mix: 'marble', scale: 0.9, clear: 0.3 }, window: { c: ['#1470a2', '#2088b8', '#48a8d0', '#8ccce4'], mix: 'marble', scale: 1.5, clear: 0.2 } } },
    { name: 'Viola', art: 'hakarriviolet', finish: { body: { c: ['#9450b8', '#a86cc8', '#c49cd8'], mix: 'marble', scale: 0.9, clear: 0.3 }, window: { c: ['#6c2a9c', '#8c44b4', '#ac70cc', '#d0b0e0'], mix: 'marble', scale: 1.5, clear: 0.2 } } },
    { name: 'Blush', art: 'hakarrired', finish: { body: { c: ['#d44436', '#e0503e', '#ec7460'], mix: 'marble', scale: 0.9, clear: 0.3 }, window: { c: ['#bc2c26', '#cc382e', '#dc4c3c', '#ec7c68'], mix: 'marble', scale: 1.5, clear: 0.2 } } },
    { name: 'Apricot', art: 'hakarripeach', finish: { body: { c: ['#f09458', '#f4a470', '#f8bc94'], mix: 'marble', scale: 0.9, clear: 0.3 }, window: { c: ['#f08c48', '#f4a064', '#f8b888', '#fcd4b8'], mix: 'marble', scale: 1.5, clear: 0.2 } } },
    { name: 'Seafoam', art: 'hakarrisea', finish: { body: { c: ['#149c8a', '#2cb0a0', '#64ccbc'], mix: 'marble', scale: 0.9, clear: 0.3 }, window: { c: ['#047c6c', '#149888', '#3cb8a8', '#90dccf'], mix: 'marble', scale: 1.5, clear: 0.2 } } },
  ],

  // --- Goldenstar Keycap: Monkey King Reborn
  k295b93c0: [
    { name: 'Carbonized', finish: { body: '#4e5054', tuft: '#7c7f84', face: '#fc8644', crease: '#cc4c24', circlet: '#e8e8e8', fang: '#f4f2ee' } },
    { name: 'Enlightened', finish: { body: '#987020', tuft: '#e0b41c', face: '#ecd0b8', crease: '#bc8c74', circlet: '#f8c418', fang: '#f8f4ee' } },
    { name: 'Frozen', finish: { body: '#c4ccd0', tuft: '#f0f2f2', face: '#80dcd0', crease: '#3c9c98', circlet: '#686c74', fang: '#e8f8f4' } },
    { name: 'Ionized', finish: { body: fade('x', '#f08070', '#e87c70', '#80749c'), tuft: fade('x', '#fc9c84', '#f8947c', '#9c90b8'), face: '#f0d4c0', crease: '#c08c7c', circlet: '#f8cc20', fang: '#f8f4ee' } },
    { name: 'Troubled', finish: { body: '#544658', tuft: '#8c7890', face: { c: ['#98cc38', '#98cc38', '#d8c838'], mix: 'spots' }, crease: '#4c7818', circlet: '#e04424', fang: '#d8e08c' } },
  ],
  // --- Goldenstar Keycap: Avari
  k711ec669: [
    { name: 'Mossy', finish: { body: '#a0701c', lip: '#a8741c', face: '#d0a820', eye: '#e8e4d8', tooth: '#4c3430', tusk: '#4c342c', bubble: '#90e4e0', wart: '#74c040' } },
    { name: 'Dusty', finish: { body: '#c0c8d0', face: '#ccd4d8', eye: '#e42c28', tooth: '#30323a', bubble: '#f49024', wart: '#f07428' } },
    { name: 'Grinchy', finish: { body: '#5a8c24', face: '#609c28', eye: '#f06820', tooth: '#e4d8d0', bubble: '#ecb0d4' } },
    { name: 'Magma', finish: { body: '#ec6c14', lip: '#f07818', face: '#f4a014', eye: '#f4f0e4', tooth: '#ece0c8', bubble: '#e43420', wart: '#cc2c18' } },
    { name: 'Dory', finish: { body: '#2868d0', face: '#5c9ce8', eye: '#d02440', tooth: '#e8a024', bubble: '#b888b8', wart: '#e88c2c' } },
  ],
  // --- Goldenstar Keycap: Libi
  ke47136b4: [
    { name: 'Dusty', finish: { body: '#c4ccd2', face: '#d4dadd', cone: '#3a3c42', ear: '#34363c', dot: '#8c9096', eye: '#d83028', tooth: '#e8e8e4', molar: '#34363c', tongue: '#f89020', wart: '#ec6c30' } },
    { name: 'Grinchy', finish: { body: '#567c24', face: '#6c9428', cone: '#dcccc0', ear: '#c4a8a4', dot: '#7c4c54', eye: '#e4d430', tooth: '#ece4d4', tongue: fade('x', '#74305c', '#9c4c84', '#d0a0c4'), wart: '#a8643c' } },
    { name: 'Magma', finish: { body: '#e47414', face: '#e8941c', cone: '#ece0c4', dot: '#a03c14', eye: '#f4f0e8', tooth: '#f0e8d4', tongue: fade('x', '#4c1c18', '#8c1c1c', '#c0241c'), wart: '#e8c43c' } },
    { name: 'Dory', finish: { body: '#3468cc', face: '#6c9ce8', cone: '#f0a824', ear: '#a07cb8', dot: '#e8b02c', eye: '#c02c50', tooth: '#eca02c', molar: '#d87430', tongue: fade('x', '#4c7060', '#b89428', '#f4a81c'), wart: '#a884bc' } },
    { name: 'Carbon', finish: { body: '#4c4c50', face: '#5c5c60', cone: '#f0e4d4', dot: '#f08028', eye: '#ec6428', tooth: '#ece4dc', tongue: '#f07030', wart: '#e06030' } },
  ],
  // --- Goldenstar Keycap: Exocorn
  kadbf34eb: [
    { name: 'Nexus', finish: { body: '#7cb8c8', clasp: '#e0709c', visor: '#e890b4', lens: '#2c3454', face: '#f4dcd4', hair: '#f09038', horn: '#84ccd0', eye: '#4cb8c0', paw: '#3c3c58', pad: '#e8608c', disc: '#f090b4', back: marble('#6484cc', '#c4d0ec') } },
    { name: 'Ashen', art: 'exocornashen', finish: { body: '#dcd8d4', clasp: '#f49424', visor: '#f07c20', lens: '#34343c', face: '#2a2a30', hair: '#4c5464', horn: '#dcd4c8', eye: '#78d0c0', paw: '#444c60', pad: '#8cd4cc', disc: '#c46c34', back: '#4c5058' } },
    { name: 'Mictlan', art: 'exocornmictlan', finish: { body: '#2c282e', clasp: '#8c4cb8', visor: '#f0ece8', lens: '#2c282e', face: '#f4f0ee', hair: marble('#e83c84', '#f07030', '#d43490'), horn: '#8c58c0', eye: '#e83c88', paw: '#34303a', pad: '#c8c03c', disc: fade('z', '#7c3cb8', '#e06838', '#e8449c'), back: '#ec3c80' } },
    { name: 'Biohazard', art: 'exocornbiohazard', finish: { body: '#f0cc1c', clasp: '#e02c28', visor: '#ecc820', lens: '#34343c', face: '#f8e8d8', hair: marble('#7c4430', '#b46844', '#8c6c60'), horn: '#f4d8bc', eye: '#c8d048', paw: '#54586c', pad: '#d4dc34', disc: '#2c2a2e', back: '#e8c420' } },
    { name: 'Mint', art: 'exocornmint', finish: { body: '#dcd4c8', clasp: '#34c08c', visor: '#e0d8cc', lens: '#c89c3c', face: '#f4f0e8', hair: '#33333a', horn: '#a8583c', eye: '#ecc02c', paw: '#e8e0d4', pad: '#d89c5c', disc: '#38c494', back: '#d0a03c' } },
  ],
  // --- Goldenstar Keycap: Hellboy
  k18845460: [
    { name: 'Monarch', art: 'hellboymonarch', finish: { body: '#f4c414', horn: '#3c3050', hair: '#34283c', beard: '#30283a', eye: '#c03c5c', lip: '#44385c', lid: '#3c2430' } },
    { name: 'Yeeti', art: 'hellboyyeeti', finish: { body: '#dcecee', horn: '#90d4e0', hair: '#24648c', beard: '#205880', eye: '#c4e4e8', lip: '#a4dce0', lid: '#1c4060' } },
    { name: 'Cobalt', art: 'hellboycobalt', finish: { body: '#dcdcc8', horn: '#e83440', hair: marble('#d8303c', '#3c3480', '#c42c48'), beard: '#d8303c', eye: '#e84828', lip: '#2440a8', lid: '#283070' } },
    { name: 'Dalgona', art: 'hellboydalgona', finish: { body: '#f0eee4', horn: '#b0841c', hair: '#b48820', beard: '#a87c1c', eye: '#a87820', lip: '#e8e4c4', lid: '#7c5c24' } },
    { name: 'Encore', art: 'hellboyencore', finish: { body: '#5c5c60', horn: '#c4ccd4', hair: marble('#f0a0b0', '#c4a4e8', '#b8ecc0', '#f0bcae'), beard: '#f090a0', eye: '#ec3424', lid: '#1c1a1e' } },
  ],
  // --- Goldenstar Keycap: Edenhorn
  kd95663bc: [
    { name: 'Genesis', art: 'edenhorngenesis', finish: { body: '#dcdad6', muzzle: '#c4c4c4', leaf: '#d0ac5c', snake: '#f0ece6', horn: metal('#a87c50'), apple: metal('#8c5c3c'), eye: '#d0bc3c', mane: '#a8a6a4', gaze: '#dc3828' } },
    { name: 'Seraph', art: 'edenhornseraph', finish: { body: '#f0641c', muzzle: '#fca81c', leaf: '#45454c', snake: marble('#ec9018', '#3a2c20', '#e07014'), horn: fade('z', '#f07820', '#fcc030'), apple: '#f06c1c', eye: '#d8d02c', mane: '#54525a', gaze: '#60d8a0', seam: '#a04410' } },
    { name: 'Innocence', finish: { body: '#f4f0ea', muzzle: '#f0ac90', leaf: '#34a04c', snake: { c: '#dc9440', flake: '#fce0a0', density: 0.2 }, horn: '#f4b048', apple: '#d04420', eye: '#44b4ec', mane: '#7c4434', gaze: '#d42c1c', seam: '#b06c58' } },
    { name: 'Parafuse', art: 'edenhornparafuse', finish: { body: '#d4d0cc', muzzle: '#84828a', leaf: '#c434b8', snake: { c: ['#1c6470', '#34348c', '#20807c'], mix: 'marble', flake: '#50e0c0', density: 0.2 }, horn: '#b4ac9c', apple: '#b8b4a4', eye: '#90ccd4', mane: '#4c4a54', gaze: '#ec3c8c' } },
    { name: 'East of Eden', art: 'edenhorneden', finish: { body: '#e8e8dc', muzzle: '#b8b090', leaf: '#5c8458', snake: { c: '#28343c', flake: '#d8b04c', density: 0.25 }, horn: '#e4c078', apple: '#e0b868', eye: '#a0b0a8', mane: '#b09c84', gaze: '#e8e4d0', seam: '#7c7858' } },
  ],
  // --- Goldenstar Keycap: Canvas
  k27aad02a: [
    { name: 'Man in the Moon', art: 'canvasclown', finish: { body: '#ec4c34' } },
    { name: 'God of Earth', art: 'canvasearth', finish: { body: '#cc4438' } },
    { name: 'Malevolent Lion', art: 'canvaslion', finish: { body: '#f87440' } },
    { name: 'Moon Goddess', art: 'canvasgoddess', finish: { body: '#4c9044' } },
    { name: 'Mad Bunny', art: 'canvasbunny', finish: { body: '#f0bc9c' } },
    { name: 'Lapine de Seine', art: 'canvaslapine', finish: { body: '#2c84c0' } },
  ],
  // --- Goldenstar Keycap: Thi Bull
  kda972921: [
    { name: 'OG', art: 'thibullrainbow', finish: { body: '#f0ecea', muzzle: '#7cb0d4', hair: '#84b0d8', ear: '#e87c50', inner: '#f0988c', bow: '#f08c84', eye: '#d87c3c', brow: '#a04cb4', dummy: '#e0742c', button: '#f4c824', paw: '#dc9890', seam: '#a0a0ac' } },
    { name: 'Turns 5', art: 'thibullturns', finish: { body: '#f4f0f0', muzzle: '#f0a09c', hair: fade('x', '#c088c8', '#d898cc', '#9c84cc'), ear: '#ece8ec', inner: '#f4d4e4', bow: '#d44894', eye: '#c4a4dc', pupil: '#6ca8c8', brow: '#5cb0c8', dummy: '#6c9cc8', button: '#d43c84', paw: '#ecb83c', seam: '#c4a0a4' } },
    { name: 'Sweet Tooth', art: 'thibullsweet', finish: { body: '#f0f2f0', muzzle: '#f0a4c4', hair: '#f49090', ear: '#f0a8cc', inner: '#ece4f0', bow: '#ece054', eye: '#48b8ac', pupil: '#b89cd0', brow: '#f0f2f0', dummy: '#44b8ac', button: '#ecdc48', paw: '#ec6c78', seam: '#c490ac' } },
    { name: 'First Bell', art: 'thibullbell', finish: { body: '#f4c4a0', muzzle: '#ee9c7c', hair: fade('x', '#a48cd4', '#b4a4e4', '#6c9cdc'), ear: '#f4c4a0', inner: '#f0a08c', bow: '#d02424', eye: '#3c9cdc', pupil: '#1c2430', brow: '#34303c', dummy: '#ee9c7c', button: '#ee9c7c', paw: '#f0a43c', seam: '#c88468' } },
    { name: 'Mad Bunny', art: 'thibullbunny', finish: { body: '#f6ccac', muzzle: '#f0a48c', hair: '#e87c34', ear: '#f4c4a0', inner: '#ec9c88', bow: '#f4f0ea', eye: '#3ca4dc', pupil: '#1c2430', brow: '#e8508c', dummy: '#f0a48c', button: '#f0a48c', paw: '#f0ece6', seam: '#cc8c74' } },
    { name: 'Lapine de Seine', art: 'thibulllapine', finish: { body: '#f2f0f2', muzzle: '#f0ac8c', hair: '#e4508c', ear: '#f4d4c0', inner: '#ec9ca0', bow: '#2c6c9c', eye: '#4c94d0', pupil: '#f0f2f4', brow: '#4c94d0', dummy: '#f0ac8c', button: '#f0ac8c', paw: '#7cb8dc', seam: '#c0a8a4' } },
  ],

  // --- Goldenstar Keycap: Unifluid
  k911f1516: [
    { name: 'Laser', art: 'unifluidbolt', finish: { body: '#f2ecee', skull: '#dc3c5c', rim: '#2c2c80', lip: '#ec4c68', socket: '#1c1a44', cross: '#f4788c', eye: '#e0304c', nose: '#d8303c', hair: '#3cbcc4', hat: '#cc2c48', horn: { c: ['#3cbcc8', '#f0f0f0'], mix: 'bands', axis: 'z', scale: 2.2 }, disc: '#28286c', emblem: '#c8304c', hand: '#48bcc4', sleeve: '#28587c' } },
    { name: 'Death Eater', art: 'unifluidstripes', finish: { body: '#efeae6', skull: '#747276', rim: '#d42c20', lip: '#848286', tooth: '#bcb8b2', socket: '#26242a', cross: '#d83020', eye: '#d82c1c', nose: '#c82418', hair: '#c8281c', hat: flaked('#34343a', '#a8a8b4', 0.14), horn: '#dc3420', disc: '#2c2a30', emblem: '#e4e0dc', hand: '#f0ece8', sleeve: '#26242a' } },
    { name: 'Ronald', art: 'unifluidarch', finish: { body: '#dcecf8', skull: '#eca420', rim: '#eaf2fa', lip: '#d01c20', tooth: '#e4e0dc', socket: '#26222c', cross: '#ecd02c', eye: '#b4a020', nose: '#e02420', hair: '#cc2018', hat: flaked('#dca428', '#f8dc80', 0.12), brim: '#cc1c1c', horn: { c: ['#d42420', '#f0f0f0'], mix: 'bands', axis: 'z', scale: 2.2 }, disc: '#e8a01c', emblem: '#d42420', hand: '#bc2018', sleeve: { c: ['#d82420', '#f0ece8'], mix: 'bands', axis: 'z', scale: 2.2 } } },
    { name: 'Pride', finish: { body: '#fbf4f0', skull: { c: ['#6c44b8', '#3c70e0', '#48c858', '#f4e438', '#f49c2c', '#ec3c30'], mix: 'fade', axis: 'z' }, rim: '#fbf4f0', lip: { c: ['#6034a0', '#2c50c8'], mix: 'fade', axis: 'z' }, socket: '#1c1a1f', cross: '#f4f2ee', eye: { c: ['#58b8e0', '#e8d838', '#e06898'], mix: 'marble', scale: 2 }, nose: '#ec3428', hair: { c: ['#e84428', '#f0b428', '#58b848', '#38a8e0', '#3448b8'], mix: 'fade', axis: 'x' }, hat: '#f0988c', horn: { c: ['#48b858', '#f0dc30', '#f08c28', '#e83428', '#3c58c8'], mix: 'bands', axis: 'z', scale: 2.6 }, disc: '#f0a49a', emblem: { c: ['#68d0d8', '#f0d858', '#e87898'], mix: 'marble', scale: 1.6 }, hand: { c: ['#3060c0', '#48b068', '#f0b028', '#f07828'], mix: 'fade', axis: 'x' }, sleeve: '#f4c4bc' } },
    { name: 'Hazard', art: 'unifluidhazard', finish: { body: '#f0f0ec', skull: '#a4dc30', rim: '#a0d838', lip: '#8cc828', tooth: '#d8dcc8', socket: '#1c1e1a', cross: '#f0f0ec', eye: '#a4dc30', nose: '#1e1d20', hair: '#9cd82c', hat: '#2c2e2c', brim: flaked('#4a4c48', '#90948c', 0.16), horn: { c: ['#b0e034', '#f0f2e8'], mix: 'bands', axis: 'z', scale: 2.2 }, disc: '#303230', emblem: '#a4dc30', hand: '#98d42c', sleeve: '#242622' } },
  ],

  // --- Goldenstar Keycap: Klaus
  kb629068e: [
    { name: 'Noel', finish: { body: '#cc1420', band: '#e4e2e4', star: '#eceaec', pom: '#dcdce0', beard: '#dcdcde', skin: '#f09c68', crease: '#a4502c', brow: '#ececee', eye: '#fcc088', cigar: '#2c1816', ember: '#dc1c18', base: '#c41420' } },
    { name: 'Frozen', finish: { body: '#88a8c0', band: '#7898b0', star: '#d8e2ea', pom: '#7c9cb4', beard: '#7898b0', skin: '#d4dce2', crease: '#8c9cac', brow: '#8caac0', eye: '#eef2f4', tache: '#dce2e8', cigar: '#a4bccc', ember: '#b4d0e4', base: '#dce4ea' } },
    { name: 'Carbonized', finish: { body: '#ec3c14', band: '#2e2c30', star: '#ece0cc', pom: '#ece0c8', beard: '#38363a', skin: '#ecdcb8', crease: '#a48c64', brow: '#28262a', eye: '#fbf4e0', tache: '#2a282c', cigar: '#3c2018', ember: '#ec7020', base: '#ec4414' } },
    { name: 'Urban', finish: { body: '#242c44', band: '#28304a', star: '#ecd040', pom: '#f0c01c', beard: '#dc3c1c', skin: '#48d4c4', crease: '#1c7c74', brow: { c: ['#e83c24', '#ecc820'], mix: 'split' }, eye: '#b8f4ea', tache: '#ecc81c', cigar: '#4c3830', ember: '#8c7468', base: '#28282c' } },
    { name: 'Patriot', finish: { body: '#283c68', band: '#c41c2c', star: '#eceaf0', pom: '#b4b8c4', beard: '#dcdce0', skin: '#f0a078', crease: '#a4583c', brow: '#ececee', eye: '#f4d484', cigar: '#c04038', ember: '#e04850', base: '#283460' } },
  ],

  // --- Goldenstar Keycap: Thanos
  ke0bc4f68: [
    { name: 'Power Stone', finish: { body: '#a478bc', stone: { c: ['#6434c4', '#8850e4'], mix: 'marble', clear: 0.3 }, crust: { c: ['#b8903c', '#a88034', '#2c2a34', '#2c2a34', '#34323c'], mix: 'fade', axis: 'z', flake: '#e8c468', density: 0.12 } } },
    { name: 'Soul Stone', finish: { body: '#a478bc', stone: { c: ['#c45018', '#ec7c28'], mix: 'marble', clear: 0.35 }, crust: { c: ['#8c1410', '#d83c14', '#f09428', '#f4d070', '#f4d888'], mix: 'fade', axis: 'z', flake: '#b8240c', density: 0.14 } } },
    { name: 'Reality Stone', finish: { body: '#a478bc', stone: { c: ['#a81c28', '#dc3834'], mix: 'marble', clear: 0.35 }, crust: { c: ['#e070a8', '#cc4c84', '#7c2430', '#6c2028'], mix: 'fade', axis: 'z', flake: '#f0a4cc', density: 0.18 } } },
    { name: 'Time Stone', finish: { body: '#a478bc', stone: { c: ['#28602f', '#3a8c40'], mix: 'marble', clear: 0.3 }, crust: { c: ['#a4b81c', '#94a81c', '#5c6c28', '#40483c'], mix: 'fade', axis: 'z', flake: '#d4e048', density: 0.12 } } },
    { name: 'Space Stone', finish: { body: '#a478bc', stone: { c: ['#1c48c4', '#2c70e8'], mix: 'marble', clear: 0.35 }, crust: { c: ['#1c6cc0', '#4ca4e4', '#dcecf8', '#f0f6fa'], mix: 'fade', axis: 'z', flake: '#2c88d8', density: 0.16 } } },
  ],

  // --- Goldenstar Keycap: Teemo
  kb882259d: [
    { name: 'Peach', art: 'teemoblush', finish: { body: '#e8b4c8', tuft: '#8c74bc', band: '#8c5834', puff: '#d89c44', face: '#f4e4c4', cheek: '#dca450', patch: '#c07c28', slit: '#e09c3c', button: '#c48428', nose: '#8c4830', mouth: '#5c2c20', base: '#983050', knot: '#7c689c' } },
    { name: 'Luigi', finish: { body: '#c4c4cc', tuft: '#c8d838', puff: '#e4e4e8', face: '#9cd838', cheek: '#6cbc28', patch: '#349c2c', slit: '#58b83c', button: '#38a030', nose: '#4c6838', mouth: '#28481c', base: '#8c8c94', knot: '#c0c0c4' } },
    { name: 'Aki', finish: { body: { c: '#8c1c10', clear: 0.3 }, eye: '#f0e8e4', tuft: '#f0b81c', puff: '#f05c1c', face: '#f8b020', cheek: '#ec7c18', patch: '#ec5c1c', slit: '#f48c28', nose: '#7c3418', mouth: '#8c3010', base: '#48140e', knot: '#401410' } },
    { name: 'Fuyu', finish: { body: { c: '#7c8c18', clear: 0.25 }, tuft: '#eef2ec', band: '#50b828', puff: '#5cc82c', face: '#c8f0ec', cheek: '#4cc8c4', patch: '#2ca4a0', slit: '#c0cc38', button: '#28acac', nose: '#28282c', mouth: '#2c6c6c', base: '#24481c', knot: '#2c7828' } },
    { name: 'Blossom', finish: { body: '#bcd4d4', eye: '#1c7c68', tuft: '#ec7c9c', band: '#a4c4bc', puff: '#d4dc6c', face: '#ec709c', cheek: '#dc4c80', patch: '#d83c6c', slit: '#ecb0b8', button: '#dc3464', nose: '#7c2440', mouth: '#7c1c38', base: '#6cb0a8', knot: '#a0b478' } },
  ],

  // --- Goldenstar Keycap: Basilikorn
  k852bd054: [
    { name: 'Potterhead', art: 'basilikornwizard', finish: { body: flaked('#2c7054', '#8cc8a0', 0.14), lip: '#5c9468', gum: '#6c2c20', face: '#ecc09c', muzzle: '#d08858', eye: '#e8ece4', glare: '#c8dc20', hoof: '#ecc4a0', glove: '#5c3c30', beak: '#f08c28', bird: '#e8642c', jaw: '#2c6048', hilt: '#9c9ca0' } },
    { name: 'Syntherine', art: 'basilikornstripes', finish: { body: { c: ['#4c2478', '#5c2c8c', '#8c34a8', '#c43cb4'], mix: 'fade', axis: 'z' }, lip: '#d83cb0', tooth: '#f4ecd0', gum: '#4c2470', face: '#a898b4', muzzle: '#b8a8c0', eye: '#8c3c9c', glare: '#38c4ec', blade: '#28a8e4', hilt: flaked('#8c8c94', '#e4e4ec', 0.25), gem: '#d83cb8', hoof: '#48246c', glove: '#2470cc', beak: '#e0a434', bird: '#2c2438', jaw: '#442468' } },
    { name: 'Hyperfang', finish: { body: { c: ['#5c3c98', '#3c6494', '#4c7ca4'], mix: 'fade', axis: 'z' }, lip: '#5c94b0', tooth: '#dcdcd0', gum: '#3c4870', face: '#8cb0b4', muzzle: '#7ca4ac', eye: '#4cc4d4', glare: '#4ca0c8', blade: '#4c7ca8', hilt: '#7c7c94', gem: '#7ccce0', hoof: '#6ca0a8', glove: '#54465c', beak: '#ec9c30', bird: '#483c78', jaw: '#48689c' } },
    { name: 'Vesuvius', art: 'basilikornlava', finish: { body: '#6c6c72', lip: '#e0dedc', tooth: '#b0b0b4', gum: '#38383e', face: '#84868c', muzzle: '#8c8e94', eye: '#f0b41c', glare: '#e8481c', blade: '#f0a020', hilt: '#8c8c90', hoof: '#8c8c92', glove: '#6c3c2c', beak: '#f08c1c', bird: '#343a70', jaw: '#5c5c64' } },
    { name: 'Seraph', art: 'basilikornclaws', finish: { body: { c: ['#c03010', '#dc4c18', '#e8601c'], mix: 'fade', axis: 'z' }, lip: '#f0b020', tooth: '#f6f2e8', gum: '#6c3c28', face: '#e4dcd0', muzzle: '#e0b478', eye: '#70685c', glare: '#d8b828', blade: '#f4b420', hilt: '#54565c', gem: '#e84c2c', hoof: '#3c3c42', glove: '#5c6470', beak: '#f0b024', bird: '#3c3a40', jaw: '#d04414' } },
  ],

  // --- Goldenstar Keycap: Cornusa
  k22b3b26a: [
    { name: 'Viridian', art: 'cornusagold', finish: { body: '#a8bcb0', snake: flaked('#14603c', '#50d088', 0.16), head: '#1c7c4c', eye: '#c8cc24', lid: '#8ca08c', bead: '#d84830', horn: '#8c5c40', hoof: '#a4b8ac', idol: '#9c5c3c', rune: '#6c3824', belly: '#d8b440', belt: '#4c3424' } },
    { name: 'Cosmos', finish: { body: flaked('#54387c', '#b48ce0', 0.12), snake: { c: ['#7c7c84', '#a08c5c', '#6c8c94', '#8c6c84'], mix: 'marble', flake: '#e8d8b8', density: 0.18 }, head: '#a49c94', eye: '#c8c42c', lid: '#d85c8c', bead: '#e0509c', horn: '#6cb4dc', hoof: '#7c7c84', idol: '#74767e', rune: '#4c4c56', belly: '#3c2c60', belt: '#2c2838' } },
    { name: 'Petrified', finish: { body: { c: ['#e4dcd0', '#dcd4c8', '#e4dcd0', '#a4968a', '#e0d8cc'], mix: 'marble', scale: 2.4, flake: '#403a42', density: 0.3 }, snake: { c: ['#e4dcd0', '#dcd4c8', '#e4dcd0', '#a4968a', '#e0d8cc'], mix: 'marble', scale: 2.4, flake: '#403a42', density: 0.3 }, eye: '#f4f0e6', pupil: '#4c4238', lid: '#988a7a', bead: '#4c3c38', idol: { c: ['#e4dcd0', '#dcd4c8', '#e4dcd0', '#a4968a', '#e0d8cc'], mix: 'marble', scale: 2.4, flake: '#403a42', density: 0.3 }, rune: '#5c5048', horn: { c: ['#e4dcd0', '#dcd4c8', '#e4dcd0', '#a4968a', '#e0d8cc'], mix: 'marble', scale: 2.4, flake: '#403a42', density: 0.3 }, belt: '#a89c8c' } },
    { name: 'Seraph', art: 'cornusaspots', finish: { body: { c: ['#fcd430', '#fcd430', '#fcc828', '#fcac20', '#f87c1c', '#f0581c'], mix: 'fade', axis: 'z' }, snake: { c: ['#4c281c', '#3c2018', '#c86018', '#e8981c', '#4c241c'], mix: 'marble', scale: 1.5, flake: '#e8402c', density: 0.12 }, head: '#c8641c', eye: '#ccd020', lid: '#2c2826', bead: '#6cdcb0', horn: '#7c7c84', hoof: '#44464c', idol: '#a4a6ac', rune: '#5c5e64', belly: '#e84c14', belt: '#2a2a2e' } },
    { name: 'Parafuse', finish: { body: '#a498a4', snake: { c: ['#187c80', '#54ccc0', '#207880', '#a02c90'], mix: 'marble', scale: 1.4, flake: '#6cf0dc', density: 0.18 }, head: '#7cdcd0', eye: '#48d8c8', lid: '#9c3c90', bead: '#e84ca8', horn: '#b4b0b8', hoof: '#c4b8bc', idol: '#4c4a54', rune: '#40ccc0', belly: '#8c2c80', belt: '#3c3844' } },
  ],

  // --- Goldenstar Keycap: Automaton Velites
  k26c8da5d: [
    { name: 'Dark Eva', art: 'automatoncircuit', finish: { body: '#48424e', plate: '#3454b4', eye: '#e8781c', nose: '#5c5468', snout: '#544c5c', lens: '#8c78b8', fang: '#7c7484', fang2: '#f04c28', lock: '#5c5070', lock2: '#2c5cd0', jaw: '#5c1414', rib: '#b0241c', skin: '#b8acd0', lip: '#5c586c', pad: '#5c5470', disc: '#c03420' } },
    { name: 'Porcelain', art: 'automatonporcelain', finish: { body: '#3c4c9c', plate: '#ece8e4', eye: '#f0e8e0', pupil: '#c8b8b0', nose: '#3c84d0', snout: '#4858a8', lens: '#2c74cc', glass: '#dce4ec', bolt: '#3c84d0', fang: '#f4ece0', fang2: '#e8dcd0', lock: '#3454a8', lock2: '#ece6e2', jaw: '#28305c', rib: '#e8e4e0', skin: '#f0ece8', lip: '#3484d4', pad: '#e4e4e8', disc: '#4890d4' } },
    { name: 'Blink', finish: { body: '#3c3a3e', plate: { c: ['#e08098', '#44424a'], mix: 'bands', axis: 'z', scale: 1.2 }, eye: '#f0c8a0', nose: '#eca830', snout: '#48464a', lens: '#e8909c', glass: '#f0b430', bolt: '#e88ca0', fang: '#e4dca4', lock: '#dc9cc0', jaw: '#8c5c18', rib: '#eca828', skin: '#f8dcc0', lip: '#dc2024', pad: '#48464a', disc: '#d850a0' } },
    { name: 'Gravel', finish: { body: '#8c9098', plate: '#7c8088', eye: '#646870', pupil: '#4c4e54', nose: '#4c4e54', snout: '#8c9098', lens: '#74787e', glass: '#5c6066', bolt: '#a8acb4', fang: '#ccced4', lock: '#a0a4ac', jaw: '#34363c', rib: '#64686e', skin: '#747880', lip: '#54565c', pad: '#54565e', disc: '#64686e' } },
    { name: 'Cyberpsychosis', finish: { body: '#c8b0dc', plate: { c: ['#6c9c78', '#a42c3c', '#2c2a30', '#2c2a30'], mix: 'fade', axis: 'z' }, eye: '#e88ca0', pupil: '#b83c50', nose: '#ece4e0', snout: { c: ['#a8dca8', '#c0b0dc', '#c0acdc'], mix: 'fade', axis: 'z' }, lens: '#58b8a0', glass: '#2c3830', bolt: '#2c2a30', fang: '#e8e4e0', lock: { c: ['#c04c90', '#f0ec94', '#6cc880', '#78cc8c'], mix: 'fade', axis: 'z' }, lock2: { c: ['#c85ca0', '#f0e88c', '#d8c8dc'], mix: 'fade', axis: 'z' }, jaw: '#1e1c20', rib: '#6c9c78', skin: '#f8e4d4', lip: '#d454a0', pad: '#ece8ec', disc: '#4c4480' } },
  ],

  // --- Goldenstar Keycap: Automaton Wooloo
  kc2f105e0: [
    { name: 'Dark Eva', finish: { body: '#3a3a6c', face: '#54505e', plate: '#6e58a4', wool: '#2c4a9c', horn: '#5a5662', tuft: '#6c54a0', eye: { c: '#e8481c', matte: true }, shine: '#ffd23c', lip: '#625c6c', collar: '#b4b6c2', hose: '#d8402c', pad: '#2c4688', wheel: '#c83c28' } },
    { name: 'Porcelain', art: 'autowoolooporcelain', finish: { body: '#efe6da', face: '#f4efea', plate: '#f2ebe0', wool: '#f2ebe0', horn: '#2458b8', eye: { c: '#2a62bc', matte: true }, shine: '#fbfaf6', lip: '#1c56b8', line: '#1e4a98', collar: '#eef0f2', hose: '#efe4d6', pad: '#1f50ac', wheel: '#e8ecf2' } },
    { name: 'Blink', art: 'autowoolooblink', finish: { body: '#3b3d44', face: '#f6d8d2', plate: '#f09ab4', wool: '#ee8ca8', horn: '#d84c54', tuft: '#f0a41c', eye: { c: '#f09820', matte: true }, shine: '#fff8e8', lip: '#d02430', line: '#2a2428', collar: '#3e4148', hose: '#f088a4', pad: '#f0981c', wheel: '#43464e' } },
    { name: 'Gravel', art: 'autowooloogravel', finish: { body: '#5a5d64', face: '#8c8f97', plate: '#a9acb2', wool: '#b4b7bc', horn: '#7c7f87', tuft: '#868990', eye: { c: '#5c5f66', matte: true }, shine: '#f8f8f8', lip: '#6e7178', collar: '#e4e5e8', hose: '#54575e', pad: '#3a3c42', wheel: '#d8dadd' } },
    { name: 'Cyberpsychosis', art: 'autowooloocyber', finish: { body: '#cc3c52', face: '#f2eeee', plate: '#e8405c', wool: '#74b896', horn: '#2c2a44', tuft: '#4fa04c', eye: { c: '#5cc82c', matte: true }, shine: '#ffffff', lip: '#2c3090', line: '#5a1420', collar: '#e0586c', hose: '#6cae8a', pad: '#8cb450', wheel: '#7a3420' } },
  ],
  // --- Goldenstar Keycap: Automaton Bara
  kaa108736: [
    { name: 'Dark Eva', art: 'autobaraeva', finish: { body: '#6a589c', face: '#4a4854', steel: '#75708a', ear: '#4a4656', beard: '#8672b8', nose: '#4e4a5a', ring: '#2c50b8', tusk: '#f89a28', eye: { c: '#8a8494', matte: true }, lens: { c: '#f8a82c', matte: true }, rim: '#857e9c', cuff: '#e04030', strap: '#6a6484', screw: '#3458c0' } },
    { name: 'Porcelain', art: 'autobaraporcelain', finish: { body: '#ecdccc', face: '#f2ebe2', steel: '#3a6cc0', ear: '#f0e6da', beard: '#f2eae0', nose: '#e2e4ec', ring: '#2050ac', tusk: '#f4eee4', eye: { c: '#eee4d8', matte: true }, pupil: '#1c4a9c', lens: { c: '#dcecf6', matte: true }, rim: '#2458b4', cuff: '#f0ebe4', strap: '#ece6e0', screw: '#2a5cb8', gap: '#1f478f' } },
    { name: 'Blink', art: 'autobarablink', finish: { body: '#38363c', face: '#f08098', steel: '#3c3a40', ear: '#35333a', beard: '#f59628', nose: '#f0645c', ring: '#f0409c', tusk: '#f0e2d2', eye: { c: '#f6ecd8', matte: true }, pupil: '#f0941c', lens: { c: '#8c8878', matte: true }, rim: '#46444a', cuff: '#ec4c98', strap: '#3a383e', screw: '#d8c43c' } },
    { name: 'Gravel', art: 'autobaragravel', finish: { body: '#8c8f96', face: '#d4d6da', steel: '#66696f', ear: '#c4c6ca', beard: '#9b9ea5', nose: '#c0c2c7', ring: '#5c5f66', tusk: '#dcdde0', eye: { c: '#a0a3a9', matte: true }, lens: { c: '#c0c3c8', matte: true }, rim: '#5c5f66', cuff: '#a4a7ad', strap: '#52555b', screw: '#a8abb1' } },
    { name: 'Cyberpsychosis', art: 'autobaracyber', finish: { body: '#6a3a26', face: '#f0b09c', steel: '#c04a78', ear: '#8a4426', beard: '#f2d028', nose: '#f6c828', ring: '#5cccc4', tusk: '#f6f0ec', eye: { c: '#d8602c', matte: true }, lens: { c: '#c83a34', matte: true }, rim: '#5cac74', cuff: '#f0eeea', strap: '#2a5c84', screw: '#4a3c78' } },
  ],
  // --- Goldenstar Keycap: Automaton Sokratis
  k225979a8: [
    { name: 'Dark Eva', art: 'autosokratiseva', finish: { body: '#3c5cb4', skull: { c: '#57535f', matte: true }, cord: '#8c8894', thorn: '#d8d6dc', lash: '#625a76', eye: { c: '#7c6aa8', matte: true }, iris: '#b4c83c', wheel: '#e45c2c', lens: '#8c8892', beak: '#ff5a24', socket: '#2c54b4', lip: '#4a4654', grin: '#7460a8', gear: '#e85428', curl: '#7458a8' } },
    { name: 'Porcelain', art: 'autosokratisporcelain', finish: { body: '#f0e2d2', skull: '#f2e8dc', cord: '#2a60bc', thorn: '#3468c4', lash: '#f2e8dc', eye: { c: '#f4f2ee', matte: true }, iris: '#2458b4', wheel: '#5cb4e4', lens: '#eef0f2', beak: '#f2ebe2', socket: '#2050ac', lip: '#234c94', grin: '#f0dcc6', gear: '#efe4d8', curl: '#f0e2d2' } },
    { name: 'Blink', art: 'autosokratisblink', finish: { body: '#c83c8c', skull: '#50535b', cord: '#f0b41c', thorn: '#f4c03c', lash: '#50545c', eye: { c: '#f09a38', matte: true }, iris: '#c83c70', wheel: '#ee8c24', lens: '#f0d4c0', beak: '#f098b0', socket: '#f2bcd0', lip: '#7a2c3c', grin: '#b04a5c', gear: '#f0b428', curl: '#f088a0' } },
    { name: 'Gravel', art: 'autosokratisgravel', finish: { body: '#7e8188', skull: '#94979e', cord: '#8e9198', thorn: '#c4c6ca', lash: '#a2a5ab', eye: { c: '#d4d6d9', matte: true }, iris: '#54575d', wheel: '#a0a3a9', lens: '#c0c2c6', beak: '#a4a7ad', socket: '#4e5157', lip: '#484b51', grin: '#7c7f86', gear: '#5c5f66', curl: '#a8abb0' } },
    { name: 'Cyberpsychosis', art: 'autosokratiscyber', finish: { body: '#c4202c', skull: '#585b64', cord: '#a494b8', thorn: '#f4cc28', lash: '#4c4e60', eye: { c: '#efe6e2', matte: true }, iris: '#d8202c', wheel: '#b0a878', lens: '#a4a8a0', beak: '#e4222c', socket: '#6a2448', lip: '#2a2a30', grin: '#7cc0a8', gear: '#f0d42c', curl: '#a83c48' } },
  ],
  // --- Latrialum: Flakes: Imperial
  k8da1c493: [
    { name: 'Imperial Destruction', art: 'imperialdestruction', finish: { body: { c: ['#1c232e', '#33435a', '#141820'], mix: 'marble', scale: 1.8 }, top: { c: ['#12151c', '#2a384c', '#0f1116'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Imperial Serpent (2020 420 Sale)', art: 'imperialserpent', finish: { body: { c: ['#619a75', '#82b48f', '#598668'], mix: 'marble', scale: 1.8, clear: 0.22 }, top: { c: ['#7fb088', '#a4c8a0', '#639a72'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Imperial Mistletoe (2020 Xmas Sale)', art: 'imperialmistletoe', finish: { body: { c: ['#aeccb4', '#bbd7bd'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#7ea888', '#8eb696', '#74a080'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Imperial Indigo (GMK Evil Eye Collab)', art: 'imperialindigo', finish: { body: { c: ['#8289ae', '#6988c6', '#8f95b7'], mix: 'marble', scale: 1.6, clear: 0.22 }, top: { c: ['#0f1f6c', '#143c9c', '#0c1550'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Vapour (GMK MoDo Light Collab)', art: 'imperialvapour', finish: { body: { c: ['#bac0c1', '#cfd5d5', '#a8afb1'], mix: 'marble', scale: 1.8, clear: 0.22 }, top: { c: ['#8a9496', '#a4aeae', '#7a8486'], mix: 'marble', scale: 2, matte: true } } },
  ],
  // --- Latrialum: ThermalCaps
  k17f15f29: [
    { name: 'Kuro (Thermal Collab)', finish: { body: { c: '#75777c', clear: 0.22 }, glass: { c: '#17181d', matte: true }, bar: '#b8c4e0' } },
    { name: 'Soya (Thermal Collab)', finish: { body: { c: ['#f0dfce', '#f6ebdf'], mix: 'marble', scale: 1.6, clear: 0.25 }, glass: { c: ['#e6d2c0', '#f2e6d8'], mix: 'marble', scale: 2, matte: true }, bar: '#1b1a1c' } },
    { name: 'Moon (Thermal Collab)', finish: { body: { c: ['#b8babe', '#c3c4c9'], mix: 'marble', clear: 0.22 }, glass: { c: ['#74767c', '#94969c', '#606268'], mix: 'marble', scale: 2, matte: true }, bar: '#f4f4f2' } },
    { name: 'Blush (Thermal Collab)', finish: { body: { c: ['#a6aaaf', '#b7bbbf'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#4c4f56', '#74787f', '#3c3e44'], mix: 'marble', scale: 2, matte: true }, bar: '#f0c0b6' } },
    { name: 'Akuma (GMK Striker Collab)', finish: { body: { c: ['#9bb4d5', '#aec3de', '#82a8d2'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#0c4ca4', '#1a78c8', '#0a3a88'], mix: 'marble', scale: 2, matte: true }, bar: '#f4f4f0' } },
  ],
  // --- Latrialum: Seiche
  k4008ae22: [
    { name: 'Nightfall (Seiche Debut Sale)', art: 'seichenight', finish: { body: { c: '#828588', clear: 0.22 }, glass: { c: '#121316', matte: true }, moon: { c: '#c02038', matte: true }, wave: '#5a98b0' } },
    { name: 'Type-Moon (2023 Saber Sale)', art: 'seichemoon', finish: { body: { c: ['#959ebd', '#a9acc0', '#6988c0'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#10248c', '#1c3cb4', '#0c1a68'], mix: 'marble', scale: 1.8, matte: true }, moon: { c: '#3fdce4', matte: true }, rim: { c: '#dcf2f0', matte: true }, wave: '#38ccd4' } },
    { name: 'Ore (2023 GMK Copper Sale)', art: 'seicheore', finish: { body: flaked('#6a4634', '#d8a07c', 0.35), glass: flaked('#7c4c2c', '#f4b47c', 0.4), moon: { c: '#4cc8bc', matte: true }, rim: { c: '#b0e4da', matte: true }, wave: '#3cc0b2' } },
    { name: 'Roasted Waves (2023 Forbidden Rabbit Sale)', art: 'seicheroasted', finish: { body: { c: ['#8a4a18', '#a8602a', '#6c3410'], mix: 'marble', scale: 1.4 }, glass: { c: ['#4c2008', '#743810', '#381604'], mix: 'marble', scale: 2, matte: true }, moon: { c: '#e4a024', matte: true }, rim: { c: '#f0c868', matte: true }, wave: '#d8902c' } },
    { name: 'Unity (2023 Happy Pride Sale)', art: 'seicheunity', finish: { body: { c: '#8e8f95', clear: 0.22 }, glass: { c: '#121316', matte: true }, moon: { c: '#dc9410', matte: true }, wave: '#d0b428' } },
  ],
  // --- Latrialum: Ouroboros
  k8792c99d: [
    { name: 'Ouroborus (GMK Sparta Collab)', art: 'ourosparta', finish: { body: { c: ['#c99b9b', '#d2a9a8', '#ba8386'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#90101c', '#a81a26', '#780c18'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Clover (GMK British Racing Green Collab)', art: 'ouroclover', finish: { body: { c: ['#cfd8d2', '#bdccc3'], mix: 'marble', clear: 0.22 }, glass: { c: ['#0e5a30', '#157042', '#0a4524'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Black Hole (2022 Vday cap)', art: 'ourohole', finish: { body: { c: '#8f8f92', clear: 0.22 }, glass: { c: '#141215', matte: true } } },
    { name: 'Quasar (2022 Vday cap)', art: 'ouroquasar', finish: { body: { c: ['#f4d2d5', '#f8e0e1'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#eeb8be', '#f6d0d4', '#e8a8b0'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Night Terror (GMK Terror Collab)', art: 'ouroterror', finish: { body: { c: ['#bd8fc6', '#a875b7', '#c9a8d2'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#a0149c', '#b826b0', '#84107e'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Paradise (2022 420 Sale)', art: 'ouroparadise', finish: { body: { c: ['#5c6468', '#6c7478'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#0a1216', '#0e1a20', '#081014'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Dionysus (GMK Purple Night Collab)', art: 'ourodionysus', finish: { body: { c: ['#c0aadc', '#b096cc', '#d0c0e4'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#b094d4', '#a484c8', '#c0a8e0'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'El Anillo (GMK Mictlan)', art: 'ouroanillo', finish: { body: { c: ['#54565c', '#606268'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#0c0c10', '#121216'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Basalt', art: 'ourobasalt', finish: { body: { c: ['#54565c', '#64666c'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#101418', '#161a1e'], mix: 'marble', scale: 2, matte: true } } },
  ],
  // --- Latrialum: Empyrean
  kb9ff91c1: [
    { name: 'Empyrean Blood (GMK Villanelle Collab)', art: 'empyreanblood', finish: { body: { c: '#918e8f', clear: 0.22 }, glass: { c: '#171013', matte: true } } },
    { name: 'Pandora (GMK Evil Eye Collab)', art: 'empyreanpandora', finish: { body: { c: '#a8abb2', clear: 0.22 }, glass: { c: ['#0a1730', '#0b1f40'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Chalcidian (GMK Evil Eye Collab)', art: 'empyreanchalcis', finish: { body: { c: '#a5a6b4', clear: 0.22 }, glass: { c: ['#0a1034', '#0d1744'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'El PAradiso (GMK Mictlan)', art: 'empyreanparadise', finish: { body: { c: '#85858c', clear: 0.22 }, glass: { c: '#131318', matte: true } } },
    { name: 'Aya (ePBT Superstar)', art: 'empyreanaya', finish: { body: { c: '#ecebe8', clear: 0.35 }, glass: { c: '#e2e2de', matte: true } } },
  ],
  // --- Latrialum: Flakes: Serenic
  k8ac3fe0: [
    { name: 'Serenic Vitriol (GMK Copper Collab)', art: 'serenicvitriol', finish: { body: { c: ['#77a8b1', '#8fbac0', '#6b959e'], mix: 'marble', scale: 1.6, clear: 0.22 }, top: { c: ['#17707f', '#248898', '#115a68'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Serenic Solus (EPBT Sniper Collab)', art: 'serenicsolus', finish: { body: { c: ['#8fd55c', '#aee47a', '#77c04f'], mix: 'marble', scale: 1.8, clear: 0.22 }, top: { c: ['#64c01c', '#8cd83c', '#4ca414'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Serenic Gale (EPBT Sniper Collab)', art: 'serenicgale', finish: { body: { c: ['#8fe1d8', '#b1eee4', '#74d2c9'], mix: 'marble', scale: 1.6, clear: 0.22 }, top: { c: ['#26bcae', '#44d0c2', '#18a89c'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Serenic Plasma (GMK Arch Collab)', art: 'serenicplasma', finish: { body: { c: '#98969b', clear: 0.22 }, top: { c: ['#12151f', '#1c2436'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Serenic Core (GMK Arch Collab)', art: 'sereniccore', finish: { body: { c: ['#baded5', '#cce9e1', '#a8d2c9'], mix: 'marble', scale: 1.6, clear: 0.22 }, top: { c: ['#8cccc0', '#a8dcd0', '#7abcb0'], mix: 'marble', scale: 2, matte: true } } },
  ],
  // --- Latrialum: Corrupted
  k949e1b8b: [
    { name: 'Corrupted Iridium (Gmk Cojiro Collab)', art: 'corruptediridium', finish: { body: { c: '#ecebea', clear: 0.35 }, glass: { c: '#eeeff2', matte: true } } },
    { name: 'Corrupted Yutou (GMK Tuzi Collab)', art: 'corruptedyutou', finish: { body: { c: '#e6e7e6', clear: 0.35 }, glass: { c: '#e2e2e6', matte: true } } },
    { name: 'Corrupted Yuebing (GMK Tuzi Collab)', art: 'corruptedyuebing', finish: { body: { c: '#e8e4e2', clear: 0.35 }, glass: { c: '#ece0e4', matte: true } } },
    { name: 'Fou (GMK Kouhai Collab)', art: 'corruptedfou', finish: { body: { c: '#ebeae8', clear: 0.35 }, glass: { c: '#e8e6e6', matte: true } } },
    { name: 'Psychedelic (GMK Rainbow Collab)', art: 'corruptedpsychedelic', finish: { body: { c: ['#5a5650', '#4a4642', '#54504a', '#4e4a46', '#7c745c'], mix: 'marble', scale: 2.4 }, glass: { c: '#c02820', matte: true } } },
  ],
  // --- Latrialum: Encapsulated: Chaldea
  k5eda7baf: [
    { name: 'Chaldea (GMK Kouhai Collab)', finish: { body: { c: '#98979a', clear: 0.22 }, glass: { c: '#131216', matte: true }, mark: { c: '#7a5cc4', matte: true } } },
    { name: 'Chaldea Alter (2023 GMK CYL Alter Redux Sale)', art: 'chaldeaalter', finish: { body: { c: ['#bdbdcc', '#b4aec0'], mix: 'marble', clear: 0.22 }, glass: { c: ['#1c34a8', '#2444c0', '#16267c'], mix: 'marble', scale: 1.8, matte: true }, mark: { c: '#c8182a', matte: true } } },
    { name: 'Darkening (2023 GMK CYL Alter Redux Sale)', art: 'chaldeadark', finish: { body: { c: ['#b1aeb4', '#a5a0a8'], mix: 'marble', clear: 0.22 }, glass: { c: ['#3a1440', '#4c1a44', '#2a1040'], mix: 'marble', scale: 1.8, matte: true }, mark: { c: '#c41e30', matte: true } } },
    { name: 'Swirl (2023 GMK CYL Alter Redux Sale)', art: 'chaldeaswirl', finish: { body: { c: ['#babad5', '#c6c3d8'], mix: 'marble', clear: 0.22 }, glass: { c: ['#5a46d0', '#6c5adc', '#4a38c0'], mix: 'marble', scale: 1.8, matte: true }, mark: { c: '#17173a', flake: '#5a74d8', density: 0.35, matte: true } } },
    { name: 'Redeemed Chaldea (GMK Dragon Witch Sale Part 2)', art: 'chaldearedeemed', finish: { body: { c: ['#bdb1e1', '#cfc6ea', '#a898d8'], mix: 'marble', scale: 1.8, clear: 0.22 }, glass: { c: ['#9080cc', '#a89cdc', '#7c68bc'], mix: 'marble', scale: 2, matte: true }, mark: { c: '#1a1a40', flake: '#5868c0', density: 0.28, matte: true } } },
  ],
  // --- Latrialum: Textured: Moiety
  ke60d602d: [
    { name: 'Pearl (GMK Cocogoat)', art: 'moietypearl', finish: { body: { c: ['#a5bddb', '#bacee7', '#8fabcf'], mix: 'marble', scale: 1.8, clear: 0.22 }, glass: { c: ['#7898c6', '#90aed6', '#6484b6'], mix: 'marble', scale: 2, matte: true }, line: '#cfe0ee' } },
    { name: 'Xuè Yǔ (Year of the Dragon 2024 Sale)', art: 'moietyxue', finish: { body: { c: ['#bd6568', '#cf8082', '#a8565c'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#98101c', '#b01c24', '#7c0a14'], mix: 'marble', scale: 2, matte: true }, line: '#d8c080' } },
    { name: 'Lovestruck', art: 'moietylove', finish: { body: { c: ['#f1bac0', '#f7ccd1', '#e7a8b1'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#ec9ca4', '#f4b4ba', '#e48c96'], mix: 'marble', scale: 2, matte: true }, line: '#b01830' } },
    { name: 'Royal Moiety (GMK Phantom Sale)', art: 'moietyroyal', finish: { body: { c: ['#9a88c6', '#ae9ed2', '#836eb7'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#3a1a94', '#4c28b0', '#2a1070'], mix: 'marble', scale: 2, matte: true }, line: '#c8b078' } },
    { name: 'Miku (Project Diva Sale)', art: 'moietymiku', finish: { body: { c: ['#a8cfcf', '#bddbdb', '#5fa8a2'], mix: 'marble', scale: 1.2, clear: 0.22 }, glass: { c: ['#0e7a70', '#1a9086', '#0a645c'], mix: 'marble', scale: 2, matte: true }, line: '#94dcdc' } },
  ],
  // --- Latrialum: Retired: SeaCaps
  ke24e82ae: [
    { name: 'Octopi', art: 'seaoctopi', finish: { body: { c: '#f0ecd8', clear: 0.35 }, sea: { c: ['#5cc89c', '#84dcb4', '#48b48c'], mix: 'marble', scale: 2, clear: 0.3 } } },
    { name: 'Ray', art: 'searay', finish: { body: { c: '#e2ece2', clear: 0.35 }, sea: { c: ['#4ca88c', '#70c0a4', '#349078'], mix: 'marble', scale: 2, clear: 0.3 } } },
    { name: 'Ship', art: 'seaship', finish: { body: { c: '#ece8dc', clear: 0.35 }, sea: { c: ['#48acac', '#6cc4b8', '#329298'], mix: 'marble', scale: 2, clear: 0.3 } } },
    { name: 'Lifesaver', art: 'sealifesaver', finish: { body: { c: '#d2dce0', clear: 0.35 }, sea: { c: ['#266c80', '#348498', '#1e5a6c'], mix: 'marble', scale: 2, clear: 0.2 } } },
    { name: 'Seashell', art: 'seaseashell', finish: { body: { c: '#d8e2e4', clear: 0.35 }, sea: { c: ['#447c84', '#5c969c', '#346870'], mix: 'marble', scale: 2, clear: 0.2 } } },
  ],
  // --- Latrialum: Flakes: Cataclysmic
  kc6639cc2: [
    { name: 'Cataclysmic Glacier (GMK Minimal Collab)', art: 'cataclysmicglacier', finish: { body: { c: '#e8e8e6', clear: 0.35 }, top: { c: ['#e6e6e4', '#f0f0ee'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Cataclysmic Essence (GMK Striker Collab)', art: 'cataclysmicessence', finish: { body: { c: ['#9bb4d8', '#83aed8', '#aec0de'], mix: 'marble', scale: 1.6, clear: 0.22 }, top: { c: ['#1660b0', '#1c78c4', '#104c98'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Bane (GMK Noire Collab)', art: 'cataclysmicbane', finish: { body: { c: '#cac0b6', flake: '#6c645e', density: 0.12, clear: 0.22 }, top: { c: ['#c4bab0', '#d4cac0'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Io (GMK Serika Collab)', art: 'cataclysmicio', finish: { body: { c: ['#4c5048', '#5c6058', '#3a3e36'], mix: 'marble', scale: 1.4 }, top: { c: ['#262c1a', '#3a4420'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Cataclysmic Eve (GMK Villanelle Collab)', art: 'cataclysmiceve', finish: { body: { c: ['#efc6cc', '#f5d4d8'], mix: 'marble', scale: 1.6, clear: 0.22 }, top: { c: ['#e8a8b2', '#f0bcc4', '#e29ca8'], mix: 'marble', scale: 2, matte: true } } },
  ],
  // --- Latrialum: Flakes: Cursed
  k28b052a5: [
    { name: 'Cursed Midnight (GMK Sumi Collab)', art: 'cursedmidnight', finish: { body: { c: ['#2a323e', '#3c4a5a', '#222832'], mix: 'marble', scale: 1.6 }, top: { c: ['#1c222c', '#303c4a', '#161a22'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Cursed Wine (GMK Villanelle Collab)', art: 'cursedwine', finish: { body: { c: ['#a5929a', '#b4828f', '#aea3a8'], mix: 'marble', scale: 1.6, clear: 0.22 }, top: { c: ['#30080f', '#4c0e1e', '#22060c'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Cursed Majorelle (GMK Cocogoat)', art: 'cursedmajorelle', finish: { body: { c: ['#a5c6e4', '#bdd5ec', '#8fb7db'], mix: 'marble', scale: 1.8, clear: 0.22 }, top: { c: ['#5c98cc', '#7cb0dc', '#4c88be'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Cursed Lovestruck', art: 'cursedlovestruck', finish: { body: { c: ['#e4b1b7', '#eec3c6', '#d89ea5'], mix: 'marble', scale: 1.6, clear: 0.22 }, top: { c: ['#d4888e', '#e09ca0', '#c87a82'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Cursed Redemption (GMK Dragon Witch Sale Part 1)', art: 'cursedredemption', finish: { body: { c: ['#b7a8e1', '#ccc0ee', '#a392d8'], mix: 'marble', scale: 1.8, clear: 0.22 }, top: { c: ['#7a5cc8', '#947ad8', '#684ab8'], mix: 'marble', scale: 2, matte: true } } },
  ],

  // --- Latrialum: Flakes: Celestial
  k3d964f52: [
    { name: 'Celestial Subterfuge (2021 Vday Sale)', art: 'celestialsubterfuge', finish: { body: '#6e7078', top: { c: '#1b1a20', matte: true } } },
    { name: 'Celestial Glacier (2021 Vday Sale)', art: 'celestialglacier', finish: { body: marble('#d4d0cc', '#e4e1dc', '#c8c5c2'), top: { c: ['#d8d5d0', '#e8e5e0'], mix: 'marble', matte: true } } },
    { name: 'Celestial Solstice (2021 Vday Sale)', art: 'celestialsolstice', finish: { body: marble('#2a2c34', '#1c1d24', '#4c545e'), top: { c: ['#17181e', '#262a34'], mix: 'marble', matte: true } } },
    { name: 'Celestial Glare (GMK Evil Eye Collab)', art: 'celestialglare', finish: { body: marble('#5cccd8', '#74d8e0', '#48bccc'), top: { c: ['#4cc4d2', '#6cd4de'], mix: 'marble', matte: true } } },
    { name: 'Celestial Eve (GMK Villanelle Collab)', art: 'celestialeve', finish: { body: marble('#eab4bc', '#f0c4c8', '#e0a4b0'), top: { c: ['#e8b0b8', '#f0c4c8'], mix: 'marble', matte: true } } },
  ],
  // --- Latrialum: Encapsulated: Saitei
  kc2021698: [
    { name: 'Saitei (2023 LNY Sale)', art: 'saiteilunar', finish: { body: '#ece8e0', glass: { c: ['#e4e0d8', '#eeeae2', '#dad6cc'], mix: 'marble', matte: true }, moon: { c: ['#8c0c30', '#5c0820'], mix: 'marble', scale: 3, matte: true }, dot: { c: '#a00c34', matte: true } } },
    { name: 'Saitei Aegir (2023 Feelin’ Blue Sale)', art: 'saiteiaegir', finish: { body: marble('#4c7088', '#7494a8', '#345468'), glass: { c: ['#123c4c', '#1c5064', '#0e3040'], mix: 'marble', matte: true }, moon: { c: '#1f5668', matte: true }, dot: { c: '#b0dce4', matte: true }, pearl: { c: '#4c8ca4', matte: true } } },
    { name: 'Saitei: Xuè Yǔ (Year of the Dragon 2024 Sale)', art: 'saiteixueyu', finish: { body: marble('#94282e', '#b4686c', '#7c1218'), glass: { c: ['#6c080c', '#8c1010', '#540508'], mix: 'marble', matte: true }, moon: { c: '#f2eeec', matte: true } } },
    { name: 'Saitei: Lovestruck', art: 'saiteilovestruck', finish: { body: marble('#ec94a4', '#f4b0b8', '#e48494'), glass: { c: ['#e88c98', '#f0a4a8'], mix: 'marble', matte: true }, moon: { c: '#b80c28', matte: true } } },
    { name: 'Royal Saitei: Lobelia (GMK Phantom Sale)', art: 'saiteiroyal', finish: { body: marble('#7864c4', '#a8a0dc', '#4c30a4'), glass: { c: ['#2c0c7c', '#40209c', '#200860'], mix: 'marble', matte: true }, moon: { c: ['#b88c44', '#d8b468', '#f0d898'], mix: 'marble', scale: 6, matte: true }, dot: { c: '#e4d4b4', matte: true }, pearl: { c: ['#d8c090', '#f4ecd8'], mix: 'marble', scale: 6, matte: true } } },
  ],
  // --- Latrialum: Encapsulated: Saikou
  k3b964610: [
    { name: 'Saikou (2023 LNY Sale)', art: 'saikoulunar', finish: { body: '#e8e6e0', glass: { c: ['#e2e0da', '#ecebe6', '#d4d2cc'], mix: 'marble', matte: true }, dot: { c: '#900c34', matte: true }, pearl: { c: '#4c0c1c', matte: true } } },
    { name: 'Saikou Aegir (2023 Feelin’ Blue Sale)', art: 'saikouaegir', finish: { body: marble('#3c6c80', '#7898a8', '#2c5464'), glass: { c: ['#123c4a', '#1c5464', '#0e3240'], mix: 'marble', matte: true }, dot: { c: '#c0e0e8', matte: true }, pearl: { c: '#7cb4c4', matte: true } } },
    { name: 'Saikou: Xuè Yǔ (Year of the Dragon 2024 Sale)', art: 'saikouxueyu', finish: { body: marble('#8c1c24', '#a84c50', '#6c0c14'), glass: { c: ['#64080c', '#80100f', '#500508'], mix: 'marble', matte: true }, dot: { c: '#f0ecea', matte: true } } },
    { name: 'Saikou: Lovestruck', art: 'saikoulovestruck', finish: { body: marble('#ee9caa', '#f6b8c0', '#e68c9c'), glass: { c: ['#e88c98', '#f0a4a8'], mix: 'marble', matte: true }, dot: { c: '#b80c28', matte: true } } },
    { name: 'Royal Saikou (GMK Phantom Sale)', art: 'saikouroyal', finish: { body: marble('#6c54c0', '#a49cdc', '#4c30a8'), glass: { c: ['#341490', '#4c2cb0', '#280c74'], mix: 'marble', matte: true }, dot: { c: ['#c89c4c', '#ecd08c', '#f8e8b8'], mix: 'marble', scale: 7, matte: true } } },
  ],
  // --- Latrialum: Doggo
  k9524e2f2: [
    { name: 'Origin (2023 Doggo Origin Sale)', finish: { body: '#eeece8', mouth: '#b8b2b0' } },
    { name: 'Bear (Pet the Doggo Sale)', art: 'doggobear', finish: { body: '#2a2a30', eye: '#a4c8ec', pupil: '#1c2430', mouth: '#b8b0b8' } },
    { name: 'Shadow (Blue GID) (Pet the doggo sale)', finish: { body: '#2c2d34', nose: '#34353c', eye: { c: '#dcecf8', glow: '#58a8f8', matte: true }, mouth: '#1c1c22' } },
    { name: 'Corgi (Spring 2024 Doggo Sale)', art: 'doggocorgi', finish: { body: '#c47c40', eye: '#241a18', mouth: '#a89c94' } },
    { name: 'Pete (Spring 2024 Doggo Sale)', art: 'doggopete', finish: { body: '#ecefe6', mouth: '#a8aca4' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Lady Serpent
  kd797933c: [
    { name: 'Dairiseki', art: 'serpentdairi', finish: { body: marble('#84ccd4', '#c0c0d0', '#74c0cc'), rim: '#b8b8cc', crest: '#80d0d8', horn: '#6440a8', snake: '#80ccd8', slit: '#5c3c9c', lip: '#b8b4c8', tooth: '#74ccd8', face: '#d4d0e8', eye: '#5c3c9c', chin: '#6cc4d0', hair: '#54526a', wing: '#6a687c', skull: '#7cccd8', rope: '#c4c2d0' } },
    { name: 'Independence', art: 'serpentfree', finish: { body: '#a82424', rim: '#7c2030', crest: '#74203a', petal: '#ecc41c', horn: '#f4cc14', snake: '#a42c20', slit: '#f0c818', lip: '#8c241c', tooth: '#d42c28', face: '#f2cc18', eye: '#f8dc50', line: '#8c1c30', chin: '#6c1c34', hair: '#742038', wing: '#8c2430', skull: '#dc2c24', spike: '#d42824', fang: '#f0c818', rope: '#b82c24' } },
    { name: 'Bloodmoon', art: 'serpentblood', finish: { body: marble('#8c2c3c', '#4c4850', '#7c2838'), rim: '#34323a', crest: '#2e2c34', petal: '#d0d2dc', horn: '#f0eeea', snake: '#8c2c40', slit: '#eceaf0', lip: '#5c5a62', tooth: '#7c2434', face: '#eeece6', eye: '#7c1c2c', chin: '#4c4a52', hair: '#2a2930', wing: '#4a4852', cloth: '#2c2a32', skull: '#8c2c40', rope: '#6c6a74' } },
    { name: 'Sparkle', art: 'serpentsparkle', finish: { body: marble('#4c74ac', '#e0c048', '#4870a8'), rim: '#b8cce0', crest: '#e4c044', petal: '#c03440', horn: '#c83c40', plate: '#e8b048', snake: '#b42c34', slit: '#f0ece0', tooth: '#e4c044', face: '#f0f0ee', eye: '#a02c44', chin: '#b83040', hair: '#5078ac', wing: '#5880b4', skull: '#e8bc44', spike: '#c03038', rope: '#eceef0' } },
    { name: 'Flame 2.0', art: 'serpentflame', finish: { body: marble('#3c3a46', '#44424e', '#e06c24'), rim: '#3a3844', crest: '#34323c', petal: '#ec6c24', horn: '#ee7028', snake: '#dcdad8', slit: '#ec7028', lip: '#6a6878', tooth: '#ee7028', face: '#f0eee8', eye: '#f0eef0', chin: '#26242a', hair: '#f07428', wing: '#6c6a7c', cloth: '#34323c', skull: '#74728a', arm: '#ee7024', rope: '#6a687a' } },
  ],
  // --- P.Craft Studio: Unlimited Store: Oni-Chan
  k34f62616: [
    { name: 'Twilight - Limited Raffle', finish: { body: '#7c58a8', fan: '#7450a0', hair: '#d8808c', wave: '#d88890', lock: '#dc8890', skin: { c: ['#1c40b8', '#2c6cd8', '#1a2c94'], mix: 'marble', scale: 2.4 }, brow: '#6a4694', eye: '#ece6e0', horn: '#24608c', lip: '#22588c', tusk: '#ece4dc', cord: '#28608c' } },
    { name: 'UnderGround', art: 'oniunder', finish: { body: '#3498b0', fan: '#7844b0', hair: '#302e36', lock: '#38b0c8', skin: '#8444b4', eye: '#1e1c22', ball: '#e4b81c', horn: '#f0bc1c', lip: '#302e34', tusk: '#ec5c24', ear: '#e84c98', cord: '#2c2a32' } },
    { name: 'Independence', art: 'onifree', finish: { body: '#c0282c', fan: '#94283c', fold: '#8c7c90', hair: '#cc2c2c', skin: '#b82c30', eye: '#f4cc14', horn: '#f6cc10', lip: '#7c2440', tusk: '#f6cc10', ear: '#a02838', cord: '#7c2440', chin: '#f0c814' } },
    { name: 'The Bordeaux', art: 'onibordeaux', finish: { body: '#d8a058', fan: '#d89048', hair: '#94304c', skin: '#94582c', eye: '#dce0c4', horn: '#ece6bc', lip: '#583438', tusk: '#eee8cc', cord: '#54363c' } },
    { name: 'The Greenie', finish: { body: '#6cac50', fan: '#4c9850', hair: '#ecefe2', wave: '#98c43c', lock: '#a4cc48', skin: '#3c8048', brow: '#2c6c44', eye: '#e0e8d8', ball: '#c83454', horn: '#c02c50', lip: '#c83454', tusk: '#f2f2ea', ear: '#d43c5c', cord: '#347850' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Darth Sculli
  kcb007fb0: [
    { name: 'Metropolis R2', art: 'darthmetro', finish: { body: '#34363c', plate: '#eca438', band: '#eca438', stone: '#30a088', setting: '#3cac90', block: '#f0ac44', horn: '#e4482c', skull: '#38a488', eye: '#b83020', grille: '#d4402c', frame: '#2c2e34', clamp: '#34363c', pad: '#34363c', collar: '#eca438', belt: '#34363c', button: '#eca438', stud: '#2c2e34', tassel: '#e4482c' } },
    { name: 'ePBT BeTheOne', art: 'darthbeone', finish: { body: '#2c4258', plate: '#9c68b4', band: '#ec9c54', stone: '#26384c', setting: '#ec9c54', block: '#e4442c', horn: '#e4442c', skull: '#e8e0b4', eye: '#d43c28', grille: '#e4442c', frame: '#2c4258', clamp: '#ec9c54', pad: '#2c4258', collar: '#ec9c54', belt: '#2c4258', button: '#7ccc84', stud: '#26384c', tassel: '#a06cb8' } },
    { name: 'Analog Dreams', art: 'darthanalog', finish: { body: '#2f9c94', plate: '#e0dcc4', band: '#f0e08c', stone: '#f0a4b8', setting: '#3cb0a4', block: '#e894ac', horn: '#a02c54', skull: '#ece4cc', eye: '#a02c54', clamp: '#f0a4b8', pad: '#f0a8bc', collar: '#f0a4b8', button: '#f0dc98', stud: '#f0b89c', skirt: '#e4dcc8', tassel: '#38a89c' } },
    { name: 'Laser', art: 'darthlaser', finish: { body: '#4c5488', plate: '#5ccce0', band: '#5c64a0', stone: '#1c1a28', setting: '#5ccce0', block: '#58c8dc', horn: '#e4344c', skull: '#60d0dc', eye: '#d02c48', frame: '#5c64a4', clamp: '#58c8dc', pad: '#24222e', guard: '#5c64a4', collar: '#4c5488', belt: '#4c5488', button: '#e4344c', stud: '#24222e', skirt: '#58c0d4', tassel: '#e4344c' } },
    { name: 'Earth Tones', art: 'darthearth', finish: { body: '#1f5c70', plate: '#f0d8c0', band: '#a4583a', stone: '#1f5c70', setting: '#8c4a30', block: '#f2d4bc', horn: '#f2dcc4', skull: '#f0dcc4', eye: '#1c4c60', grille: '#c08444', frame: '#1f5c70', clamp: '#a4583a', pad: '#1f5c70', collar: '#a4583a', belt: '#a4583a', button: '#f0dcc4', stud: '#1f5c70', skirt: '#1f5c70', tassel: '#f0dcc4' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Hummingbird
  keaeaac78: [
    { name: 'Dairiseki', art: 'hummingdairi', finish: { body: '#8c8c98', wreath: '#7cd0d4', mask: '#6440a8', ink: '#d8d0ec', brow: '#80d4dc', beak: '#6c48b0', eye: '#4c3494', ruff: '#dcdce8', ring: '#6440a4', disc: '#d8dae2', plume: '#6c48b0', quill: '#6c6c80', bead: '#6440a4', tassel: '#d4d4de', neck: '#5c5c6c', loop: '#74ccd4', link: '#ccccd8' } },
    { name: 'Independence', finish: { body: marble('#7c2838', '#a83028', '#6c2038'), wreath: '#c03828', mask: '#f4cc18', ink: '#d8402c', brow: '#dc3c28', horn: '#f0c01c', beak: '#f4cc18', eye: '#e8c020', ruff: '#a83428', ring: '#8c2438', disc: '#a02c34', plume: '#7c2438', quill: '#8c2838', bead: '#f0c41c', tassel: '#c42c28', neck: '#74243c', loop: '#c83428', link: '#b02c28' } },
    { name: 'Bloodmoon', finish: { body: '#74747e', wreath: '#8c2838', mask: '#7c2030', ink: '#eceaec', brow: '#34323a', horn: '#8c2c3c', beak: '#f2f0ea', eye: '#e8e6ec', ruff: '#94303c', ring: '#5c5c66', disc: '#8c2c3c', plume: '#302e36', quill: '#44424a', bead: '#ecebe8', tassel: '#8c2c3c', neck: '#5a5a64', loop: '#8c2c3c', link: '#3c3a42' } },
    { name: 'Sparkle', art: 'hummingsparkle', finish: { body: '#4a78b0', wreath: '#e07c34', mask: '#c03438', ink: '#eceaec', brow: '#f0c038', horn: '#cc383c', beak: '#cc383c', eye: '#8c2438', ruff: '#ecf0f2', ring: '#ecc838', disc: '#e8ecf0', plume: '#c83438', quill: '#4c78b0', bead: '#c03438', tassel: '#e8ecee', neck: '#4870a8', loop: '#ecc838', link: '#a8c0d8' } },
    { name: 'Mictlan', art: 'hummingmictlan', finish: { body: '#2c2a34', wreath: '#e43878', mask: '#f0eef2', ink: '#ec3c70', brow: '#7450c0', horn: '#f03878', beak: '#7450c0', eye: '#e83870', ruff: '#f0eef4', ring: '#2a2832', disc: '#6c58b8', plume: '#f0a83c', quill: '#f0b42c', bead: '#2a2832', tassel: '#f0a03c', neck: '#eca82c', loop: '#38b8cc', link: '#34b4cc' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Sam
  k432af5fa: [
    { name: 'Malanga', art: 'sammalanga', finish: { body: '#34344c', roll: '#a484cc', strip: '#38384e', braid: '#ac8cd4', crest: '#f4c820', mask: '#f4c820', eye: '#24222e', nose: '#f0b424', lash: '#40b4cc', lip: '#40b4cc', tooth: '#f4cc2c', jaw: '#38384e', beard: '#4cbccc', guard: '#34344a', panel: '#f0c424', bead: '#48b8cc', fringe: '#b090d4', ring: '#9c7cc8' } },
    { name: 'Independence', art: 'samfree', finish: { body: '#8c2430', roll: '#5c2030', strip: '#4c1c2c', braid: '#a42c28', crest: '#c02c28', blade: '#f4cc1c', mask: '#6c2034', eye: '#f0c81c', nose: '#642034', lash: '#a82c2c', lip: '#b02c2c', tooth: '#f4cc1c', jaw: '#6c2034', beard: '#902830', guard: '#a42c2c', panel: '#a83030', bead: '#f0c420', fringe: '#7c2434', skirt: '#74243c', ring: '#a82c30' } },
    { name: 'Sparkle', art: 'samsparkle', finish: { body: '#4c74a8', roll: '#e4ebf0', strip: '#4870a4', braid: '#ecf0f2', crest: '#f0c440', blade: '#cc3c40', mask: '#4870a8', eye: '#a02c40', nose: '#6c98c8', lash: '#e8eef2', lip: '#c4343c', tooth: '#f0f2f0', jaw: '#5880b4', beard: '#ecc03c', guard: '#5c88bc', panel: '#c83c40', bead: '#ecc848', fringe: '#ecf0f0', skirt: '#4c74a8', ring: '#c0384c' } },
    { name: 'Dairiseki', art: 'samdairi', finish: { body: '#686a80', roll: '#686a7e', strip: '#60627a', braid: '#c8c4d6', crest: '#6440a0', mask: '#686a80', eye: '#4cc4d0', nose: '#6844a4', lash: '#74768c', lip: '#70728a', tooth: '#ece8ee', jaw: '#646680', beard: '#58c4cc', guard: '#6440a0', panel: '#6844a4', bead: '#6c48a8', fringe: '#d4d0dc', ring: '#58b8c4', block: '#50c0c8' } },
    { name: 'Flame 2.0', art: 'samflame', finish: { body: '#34343c', roll: '#54545e', strip: '#ec7c34', braid: '#34343c', crest: '#38363e', blade: '#ee7c34', mask: '#ec7830', eye: '#d0d2d8', nose: '#ec7830', lash: '#3a3a42', lip: '#34343c', tooth: '#f2f0ea', jaw: '#ec7830', beard: '#2c2a32', guard: '#44444e', panel: '#eceae2', bead: '#e8e6e2', fringe: '#ec8038', skirt: '#ec7830', ring: '#ec7830' } },
    { name: 'Bloodmoon', finish: { body: '#1c1c22', roll: '#24242a', strip: '#18181e', braid: '#54545c', crest: '#80303e', blade: '#f2f0ee', mask: '#3a3a42', eye: '#e8e4e4', nose: '#4a4a52', lash: '#1c1c22', lip: '#84303e', tooth: '#f2f0ee', jaw: '#80303e', beard: '#6c6c78', guard: '#7c2c3a', panel: '#8c3442', bead: '#e4e0e0', fringe: '#7c7c88', skirt: '#7c2c3a', ring: '#54545e' } },
    { name: 'Emerald', finish: { body: '#1f3a40', roll: '#2c5058', strip: '#1c3238', braid: '#74b0a0', crest: '#3c7078', blade: '#f2f4f2', mask: '#3a6870', eye: '#e4ecea', nose: '#4c848c', lash: '#1c3238', lip: '#3c7078', tooth: '#f2f4f2', jaw: '#3c7078', beard: '#8cb4b8', guard: '#3c7480', panel: '#4c8890', bead: '#c4dcd8', fringe: '#8cb4b4', skirt: '#2c5860', ring: '#58888c' } },
    { name: 'Ashes', finish: { body: '#1c1c20', roll: '#2c2c32', strip: '#18181c', braid: '#6c6e74', crest: '#84888f', blade: '#f4f4f4', mask: '#3c3e46', eye: '#e8e8ea', nose: '#74787f', lash: '#18181c', lip: '#4c4e56', tooth: '#f4f4f4', jaw: '#5c5e66', beard: '#8c9098', guard: { c: ['#7c8088', '#4c4e56'], mix: 'marble', scale: 2 }, panel: '#a0a4aa', bead: '#6c6e76', fringe: '#9ca0a8', skirt: '#34363c', ring: '#5c5e66' } },
    { name: 'Mictlan', finish: { body: '#241c34', roll: '#30b0bc', strip: '#1a1820', braid: { c: ['#f4b83c', '#28b0b8', '#1c1a24'], mix: 'spots', scale: 2 }, crest: '#7c54b4', blade: '#ec4474', mask: '#5c4498', eye: '#e83c50', nose: '#8458b8', lash: '#ec4474', lip: '#f4a834', tooth: '#f4b43c', jaw: '#6c4ca8', beard: '#f0a838', guard: '#f0ecf0', panel: '#ec7c5c', bead: '#3c9cc8', fringe: '#f4a840', skirt: '#2c2440', ring: '#e04464' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Toad
  kfe0a2184: [
    { name: 'Halloween 2023', art: 'toadhalloween', finish: { body: '#dc5c2c', back: '#f08c2c', ridge: '#2c2a3a', band: '#e46430', eye: '#f07c34', rim: '#2c2a3a', lip: '#d85028', tongue: '#f4b83c', face: '#f4ac30', iris: '#f07838', mark: '#2c2a3a', tooth: '#2e2c3c', gap: '#1c1a24', jaw: '#f4b43c', hose: '#ea6830', disc: '#2c2a3a', toe: '#f4b43c', buckle: '#dc5c2c', strap: '#f07838' } },
    { name: 'Copper', art: 'toadcopper', finish: { body: '#cc6048', back: '#6c404c', ridge: '#48282e', band: '#4c2c30', eye: '#6c404c', rim: '#5c3038', lip: '#d8684c', tongue: '#dc7054', face: '#dc7054', iris: '#78d0dc', mark: '#5c343c', tooth: '#84d4dc', gap: '#3c2228', jaw: '#dc7054', hose: '#4c2c32', disc: '#80d0d8', toe: '#80d0d8', buckle: '#cc6450', strap: '#80d0d8' } },
    { name: 'Hyperfuse', art: 'toadhyperfuse', finish: { body: '#8c8ca4', back: '#8444a4', ridge: '#9494ac', band: '#54ccd8', eye: '#f0eef4', rim: '#6c3c94', lip: '#8c8ca4', tongue: '#eeecf2', face: '#eeecf2', iris: '#50ccdc', mark: '#8c8ca4', tooth: '#8040a4', gap: '#3c2050', jaw: '#eeecf2', hose: '#9494ac', disc: '#6c3c94', toe: '#58ccd8', buckle: '#9090a8', strap: '#7c3ca0' } },
    { name: 'Camping', art: 'toadcamping', finish: { body: '#2f7c5e', back: '#34846a', ridge: '#2f7c5e', band: '#f0e6de', eye: '#349078', rim: '#7c4438', lip: '#2f7c5e', tongue: '#f0ebe4', face: '#f2ede6', iris: '#f4f2ec', lid: '#4c2a24', mark: '#3c8c6c', tooth: '#844a3c', gap: '#4c2c24', jaw: '#f2ede6', disc: '#7c4438', toe: '#f0e8e0', buckle: '#2f7c5e', strap: '#7c4438' } },
    { name: 'Bloodmoon', art: 'toadbloodmoon', finish: { body: '#6c7078', back: '#c42430', ridge: '#6c7078', band: '#c42430', eye: '#f2f0ec', rim: '#34343c', lip: '#6c7078', tongue: '#eeece8', face: '#f2f0ec', iris: '#f4f2ee', lid: '#4c2420', mark: '#6c7078', tooth: '#d83438', gap: '#3c1418', jaw: '#f2f0ec', hose: '#c8ccd0', disc: '#c42430', toe: '#eeece8', buckle: '#5c6068', strap: '#2c2a30' } },
  ],

  // --- P.Craft Studio: Limited Raffle: Ranger Doge
  kb8ba47b7: [
    { name: 'Scandi', art: 'dogescandi', finish: { body: '#9c5540', ear: '#e8b4c4', brow: '#8c4a38', glare: '#f1efec', muzzle: '#3f86a4', snout: '#f0a030', teeth: '#f0a030', doge: '#eceef2', cheek: '#ecc0d4', eye: '#e4e6ec', nose: '#f0a030', jaw: '#f0a030', lip: '#b8b0c8', ring: '#2c3440', pad: '#4c90ac', fin: '#3c8494', strap: '#4c90ac', shell: '#a8a8bc' } },
    { name: 'Kitsune', art: 'dogekitsune', finish: { body: '#a8b4e0', ear: '#3c5080', brow: '#2c3c64', glare: '#f0f0ec', muzzle: '#f4b8a4', snout: '#2c3c64', teeth: '#30406c', doge: '#f4bcae', cheek: '#f6c8bc', eye: '#2c3a64', nose: '#2c3a60', jaw: '#30406c', lip: '#b0b8e4', ring: '#ecebe8', pad: '#d03c40', fin: '#4c5c90', strap: '#f0b49c', shell: '#8c98cc' } },
    { name: 'Analog Dreams', finish: { body: '#3f9c8c', ear: '#9c2c50', brow: '#ec98a0', glare: '#c03c60', muzzle: '#ec98a0', snout: '#ecc878', teeth: '#4cb0a8', doge: '#f0e0bc', cheek: '#5cb4ac', eye: '#a82c50', nose: '#a82c50', jaw: '#4cb0a8', lip: '#ec98a0', ring: '#e8909c', pad: '#d07c88', fin: '#3f9c8c', strap: '#f0dc94', shell: '#4c9c94' } },
    { name: 'Awaken', art: 'dogeawaken', finish: { body: '#1f2438', ear: '#e4304c', brow: '#f0c83c', glare: '#e4304c', muzzle: '#8cc8ec', snout: '#1f2438', teeth: '#e4304c', doge: '#8cc8ec', cheek: '#f0c83c', eye: '#f0c83c', nose: '#1c2030', jaw: '#e4304c', lip: '#1f2438', ring: '#23283c', pad: '#f0c83c', fin: '#23283c', strap: '#8cc8ec', shell: '#f0c83c' } },
    { name: 'Norman', art: 'dogenorman', finish: { body: '#1f3048', ear: '#26384f', brow: '#e8e8c8', glare: '#e8e8c8', muzzle: '#22344c', snout: '#e8e8c8', teeth: '#e8e8c8', doge: '#22344c', cheek: '#e8e8c8', eye: '#101a28', nose: '#1a2638', jaw: '#e8e8c8', lip: '#22344c', ring: '#26384f', pad: '#e0e0c0', fin: '#26384f', strap: '#e8e8c8', shell: '#1f3048' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Dabruno
  k6e78893b: [
    { name: 'Kanketsu', art: 'dabrunokanketsu', finish: { body: '#a82c34', rope: '#3c3a40', cord: '#ece8dc', plate: '#efebe0', rim: '#34333a', sign: '#b42c38', band: '#3c3b42', horn: '#b42c38', face: '#efebe0', brow: '#3a393f', eye: '#f4f0e8', lip: '#b42c38', beard: '#3a393f', goatee: '#b42c38', knot: '#b02c38', bind: '#efebe0', tassel: '#3c3b42', tusk: '#efebe0', wheel: '#b02c38' } },
    { name: 'Malanga', finish: { body: '#1f9cb4', rope: '#8c70c8', cord: '#30323f', plate: '#2c2e3a', rim: '#8468bc', sign: '#f0c020', band: '#1f9cb4', horn: '#f0ac20', face: '#8468bc', brow: '#2c2e3a', eye: '#c88c30', lip: '#f0b420', beard: '#2c2e3a', knot: '#30323f', bind: '#8468bc', tassel: '#8c70c8', tusk: '#30323f', wheel: '#24a4b8' } },
    { name: 'Gladiator', finish: { body: '#2484ac', rope: '#a83440', plate: '#24262e', rim: '#a83440', sign: '#efebe4', band: '#2484ac', horn: '#efebe4', face: '#a83440', brow: '#24262e', eye: '#e0c8a0', lip: '#efebe4', beard: '#24262e', knot: '#a83440', bind: '#efebe4', tassel: '#efebe4', tusk: '#24262e', wheel: '#a83440' } },
    { name: 'Scandi', art: 'dabrunoscandi', finish: { body: '#4484a4', rope: '#4484a4', cord: '#8cd0c8', plate: '#efebe4', rim: '#2c3440', sign: '#f0a030', band: '#4484a4', horn: '#f0a030', face: '#dce0e6', brow: '#f0a030', eye: '#f0a030', lip: '#f0a030', beard: '#94503c', goatee: '#f0a030', knot: '#ecb8d0', bind: '#f0a030', tassel: '#7cd0c4', tusk: '#f0a030', wheel: '#e8b4cc' } },
    { name: 'ePBT BeTheOne', art: 'dabrunobetheone', finish: { body: '#22384c', rope: '#f0944c', cord: '#9c6cb0', plate: '#22384c', rim: '#f0944c', sign: '#ec3c24', band: '#f0944c', horn: '#ec3c24', face: '#ecd4a0', brow: '#22384c', eye: '#d84030', lip: '#ec3c24', beard: '#22384c', knot: '#4cc874', bind: '#ecd4a0', tassel: '#4cc874', tusk: '#ec3c24', wheel: '#ec3c24' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Val
  k32e60787: [
    { name: 'Mictlan', finish: { body: '#2a292e', panel: '#8068b8', rib: '#f0a030', knob: '#f0c040', horn: '#f03060', stump: '#c84ca8', wing: '#f4c850', eye: '#2a292e', face: '#ecebf0', tash: '#f03060', teeth: '#3a383e', chin: '#f09838', fur: '#d43c78', wheel: '#6458a8', hub: '#20a8b8', claw: '#f0a030', spike: '#7c64b4' } },
    { name: 'Emerald', finish: { body: '#2f5458', panel: '#84b498', rib: '#2f5458', knob: '#2f5458', horn: '#e4e8ea', wing: '#84b498', eye: '#e4e8ea', face: '#34585c', tash: '#34585c', teeth: '#e4e8ea', chin: '#84b498', fur: '#b8c4c8', wheel: '#74a48c', hub: '#2f5458', claw: '#34585c', spike: '#34585c' } },
    { name: 'Independence', finish: { body: '#7c2c30', panel: '#d44c28', rib: '#7c2c30', knob: '#e85428', horn: { c: ['#f4a020', '#fcc830'], mix: 'fade', axis: 'z' }, stump: '#ec6c20', wing: '#cc4838', eye: '#f0c820', face: '#7c2c30', tash: '#842f34', teeth: '#f8d020', chin: '#b43c38', fur: '#f0b020', wheel: '#e88c20', hub: '#7c2c30', claw: '#8c3034', spike: '#e04c28' } },
    { name: 'Sparkle', finish: { body: '#4470ac', panel: '#e4e6e8', rib: '#4470ac', knob: '#e4e6e8', horn: '#cc4444', wing: '#e8d438', eye: '#a03038', face: '#4470ac', tash: '#b83c44', teeth: '#ecebe8', chin: '#e0cc3c', fur: { c: ['#d4a83c', '#b84c40'], mix: 'marble', scale: 4 }, wheel: '#7c9ccc', hub: '#4470ac', claw: '#4470ac', spike: '#4c78b4' } },
    { name: 'Ashes', finish: { body: '#2b2b31', panel: '#8c909c', rib: '#2b2b31', knob: '#2b2b31', horn: '#f0efee', wing: '#6c707c', eye: '#a8acb8', face: '#2f2f36', tash: '#2f2f36', teeth: '#f0efee', chin: '#3a3a42', fur: '#5c5e68', wheel: '#d8d8dc', hub: '#2b2b31', claw: '#34343b', spike: '#5a5c66' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Kaizilla
  ke823e9ca: [
    { name: 'Metropolis R2', art: 'kaizillametropolis', finish: { body: '#2a2f38', plate: '#f0b450', brow: '#4cb894', glare: '#f04c30', tooth: '#f04c34', face: '#d89868', hair: '#4cb894', eye: '#2a2428', mouth: '#a85c44', horn: '#f0643c', jaw: '#f04c34', fist: '#30353e', claw: '#d8684c', disc: '#f0b450', bib: '#4cb894' } },
    { name: 'Analog Dreams', finish: { body: '#38a094', plate: '#ecdcb8', brow: '#ecdcb8', glare: '#a82c50', tooth: '#f0a0ac', face: '#f0e0c0', hair: '#f0d484', eye: '#a82c50', mouth: '#c08474', horn: '#a02c50', jaw: '#f0a0ac', arm: '#f0a0ac', fist: '#38a094', claw: '#ecdcb8', disc: '#f0d484', bib: '#f0d484' } },
    { name: 'Lazurite', art: 'kaizillalazurite', finish: { body: '#2454a4', plate: '#7cc4ec', brow: '#f0a838', glare: '#f1efec', tooth: '#f0a838', face: '#e8ecf0', hair: '#2454a4', eye: '#2454a4', mouth: '#8ca4c4', horn: '#eca438', jaw: '#f0a838', arm: '#8cc8ec', fist: { c: ['#2454a4', '#2454a4', '#e0a848'], mix: 'marble', scale: 3 }, claw: '#d8a040', disc: '#f0a838', bib: '#e8ecf0' } },
    { name: 'Earth Tones', art: 'kaizillaearth', finish: { body: '#24606c', plate: '#b46444', brow: '#b46444', glare: '#f0e4d8', tooth: '#24606c', face: '#f0d4b8', hair: '#a85c40', eye: '#3a2c2c', mouth: '#a85c40', horn: '#f0ccac', jaw: '#24606c', arm: '#24606c', fist: '#245c68', claw: '#f0ccac', disc: '#b46444', bib: '#f0d4b8' } },
    { name: 'Hyperfuse', finish: { body: '#74747c', plate: '#54ccc8', brow: '#c4c4cc', glare: '#743c78', tooth: { c: '#743c78', flake: '#c89cb0', density: 0.15 }, face: '#b8bac4', hair: '#54ccc8', eye: '#5c2c64', mouth: '#848494', horn: { c: '#743c78', flake: '#c89cb0', density: 0.15 }, jaw: { c: '#743c78', flake: '#c89cb0', density: 0.15 }, arm: '#a4a6ac', fist: '#7c7e86', claw: '#54ccc8', disc: '#743c78', bib: '#c4c4cc' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Master Rua
  k2e403094: [
    { name: 'Oblivion', art: 'ruaoblivion', finish: { body: '#74747e', seam: '#8cd028', edge: '#8cd028', hair: '#a4a6ae', rope: '#6c7078', face: '#a4a6ae', eye: '#e05c18', lid: '#8c78c0', robe: '#8c8e96', sleeve: '#a4a6ae', cord: '#f4c81c', hem: '#8c8e96', rack: '#2490d0', bead: '#9484c4', flute: '#8cd028' } },
    { name: 'Lazurite', finish: { body: '#1c78c4', seam: '#ecf0f4', edge: '#ecf0f4', hair: '#4c607c', rope: '#c4a44c', face: '#647c9c', eye: '#dce4ec', lid: '#3c68b0', robe: '#3c5478', sleeve: '#2c6cb8', cord: '#8c98ac', hem: '#c4a44c', rack: '#c4a44c', bead: '#2c6cb8', flute: '#c4a44c' } },
    { name: 'Jungle', art: 'ruajungle', finish: { body: '#6c3430', seam: '#8cecd4', edge: '#8cecd4', hair: '#84888c', rope: '#94f0dc', face: '#84888c', eye: '#f04018', lid: '#f08c1c', robe: '#f0c42c', sleeve: '#f04c20', cord: '#f8c824', hem: '#94e8d4', rack: '#94e8d4', bead: '#f07c24', flute: '#f46c1c' } },
    { name: 'Nighwatchers', finish: { body: '#5cc8dc', seam: '#2c343c', edge: { c: ['#f0903c', '#f4d44c'], mix: 'fade', axis: 'z' }, hair: '#34373c', rope: '#dc4450', face: '#acb0b4', eye: '#5ce0dc', lid: '#4cb83c', robe: '#dce4c8', sleeve: '#e44038', cord: '#ece8c0', hem: '#5cc8dc', rack: '#4cb040', bead: '#e08030', flute: '#e4dc84' } },
    { name: 'Bloodmoon', art: 'ruabloodmoon', finish: { body: '#34343a', seam: '#9c2428', edge: '#ecebdc', hair: '#b02c30', rope: '#84888e', face: '#a82c30', eye: '#f0ece4', lid: '#8c2428', robe: '#84888e', sleeve: '#3c3c42', cord: '#84888e', hem: '#a82c30', rack: '#a82c30', bead: '#4c4c54', flute: '#8c9096' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Ducky
  kcaa883d5: [
    { name: 'Camping', finish: { body: '#ecdcd0', post: '#ecdcd0', hat: '#7c3428', spiral: '#1f8c74', tile: '#ecdcd0', gem: '#f0e0d4', brim: '#1f8068', hair: '#7c3428', brow: '#1f8c74', mask: '#f4ece4', ring: '#7c3428', iris: '#1f8c74', beak: '#1f8c74', teeth: '#f4ece4', foot: '#f0e0d4', sole: '#7c3428', ear: '#7c3428', bow: '#f0e0d4', suit: '#1f8068' } },
    { name: 'Mecha-01', finish: { body: '#5c3c94', post: '#4cd048', hat: '#64449c', spiral: '#f0983c', tile: '#4cb458', gem: '#f08c2c', brim: '#2c2a30', hair: '#6848a4', brow: '#6848a4', mask: '#4cd048', ring: '#a87c2c', iris: '#8cdc7c', beak: '#f4942c', teeth: '#ded8ec', foot: '#6848a4', sole: '#5cd05c', ear: '#64449c', bow: '#e04428', suit: '#4c3480' } },
    { name: 'Bloodmoon', finish: { body: '#b42c30', post: '#b42c30', hat: '#b83034', spiral: '#6c6c74', tile: '#ecebea', gem: '#f1f0ee', brim: '#b42c30', hair: '#b83034', brow: '#64646c', mask: '#f1f0ee', ring: '#b42c30', iris: '#f0eeec', beak: '#b42c30', teeth: '#f1f0ee', foot: '#f1f0ee', sole: '#b42c30', ear: '#b42c30', bow: '#c85030', suit: '#5c5c64' } },
    { name: 'Dracula', finish: { body: '#34425c', post: '#c098d8', hat: '#3c4c68', spiral: '#ec88bc', tile: '#6cc4c4', gem: '#f08cb4', brim: '#303e58', hair: '#4c5c78', brow: '#c098d8', mask: '#ecebf0', ring: '#30384c', iris: '#f48cb4', beak: '#c098d8', teeth: '#f4a4c8', foot: '#6cc8d8', sole: '#34425c', ear: '#34425c', bow: '#6cc4a8', suit: '#303c54' } },
    { name: 'Frost Witch', finish: { body: '#8ca8e8', post: '#8ca8e8', hat: '#7c94dc', spiral: '#6c5ca4', tile: '#90acec', gem: '#7464ac', brim: '#6858a0', hair: '#88a4ec', brow: '#6858a0', mask: '#ecf0f4', ring: '#8098dc', iris: '#8ca8ec', beak: '#6858a0', teeth: '#f0f2f6', foot: '#8ca8ec', sole: '#6858a0', ear: '#6858a0', bow: '#90acec', suit: '#6c5ca4' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Bones
  kcc2964d: [
    { name: 'Halloween 2023', finish: { body: '#98cc2c', crown: '#9868b4', rim: '#34845c', stud: '#34845c', gem: '#b07cc8', brain: '#8cc434', patch: '#9868b4', badge: '#c48cd8', socket: '#2c6c4c', ball: '#a8dc34', iris: '#6c9c24', teeth: '#a878c0', beard: '#3c8c64', tuft: '#a0d034', guard: '#a470bc', coat: '#3a8860', pod: '#94c838' } },
    { name: 'Copper', art: 'bonescopper', finish: { body: '#c8604c', crown: '#d0684c', rim: '#74403c', stud: '#74403c', gem: '#7cd8dc', brain: '#d46c50', patch: '#74403c', badge: '#84dce0', socket: '#54302e', ball: '#7cd8dc', iris: '#3c8c94', teeth: '#8c4840', beard: '#84dce0', tuft: '#6c3c38', guard: '#74403c', coat: '#a04c40', pod: '#7cd8dc' } },
    { name: 'Mictlan', art: 'bonesmictlan', finish: { body: '#e8e8ee', crown: '#2c2a30', rim: '#7c5cbc', stud: '#28b4c4', gem: '#f43c6c', brain: '#f09838', patch: '#2c2a30', badge: '#f43c6c', socket: '#3a3040', ball: '#f43c6c', iris: '#b02048', teeth: '#f0a040', beard: '#8860c0', guard: '#343238', coat: '#2c2a30', pod: '#f0983c' } },
    { name: 'Hyperfuse', art: 'boneshyperfuse', finish: { body: '#ecebf2', crown: '#48ccd0', rim: '#7c3c90', stud: '#e8e8f0', gem: '#8c909c', brain: '#b4b8c4', patch: '#8c909c', badge: '#54d0d8', socket: '#6c3480', ball: '#54d0d8', iris: '#2888a0', teeth: '#8c5098', beard: '#a4a8b4', tuft: '#48ccd0', guard: '#7c3c90', coat: '#8c909c', pod: '#7c3c90' } },
    { name: 'Mizu', art: 'bonesmizu', finish: { body: '#c8ccdc', crown: '#a8cce8', rim: '#2c4468', stud: '#2c4468', gem: '#d4c8d8', brain: '#c4c6d0', patch: '#304c74', badge: '#e0dce4', socket: '#2a4060', ball: '#d8d8e4', iris: '#4c5c7c', teeth: '#a4d0ec', beard: '#2c4468', guard: '#a4d0ec', coat: '#34507c', pod: '#c8ccd8' } },
  ],

  // --- Atelier Rng: Big Brain Monkey
  k77cc5891: [
    { name: 'Bone v2', finish: { body: '#a87c40', face: '#dcb670', eye: '#e2be7c', brain: clear('#dfe5e2', 0.5), mouth: '#7a5426' } },
    { name: 'Starfruit', finish: { body: '#7f9a1a', face: '#b4c41c', eye: '#1b2a30', brain: clear('#d3ecd6', 0.5), mouth: '#4c6410' } },
    { name: 'Coal', finish: { body: '#4b4548', face: '#877c7c', eye: '#3a3a40', brain: clear('#dcd8c8', 0.5), mouth: '#2f2a2c' } },
    { name: 'Blood v2', finish: { body: '#9c2222', face: '#cc3530', eye: '#2c2c31', brain: clear('#cfcac6', 0.5), mouth: '#4a1012' } },
    { name: 'Oxidized Copper', finish: { body: { c: ['#8a4a30', '#a05a38', '#4c8478'], mix: 'marble', metal: true }, face: metal('#c87848'), brain: clear('#a8a09a', 0.4), mouth: '#4a2820' } },
  ],
  // --- Atelier Rng: Double Trunk
  k764fb219: [
    { name: 'Tropical Leaf', finish: { body: { c: ['#44a448', '#44a848', '#48a850', '#2084a8'], mix: 'fade', axis: 'y' }, tusk: '#2c6a98', crease: '#1c5c3c' } },
    { name: 'Bone v2', finish: { body: '#e2a868', tusk: '#f3ecec', crease: '#a8662c' } },
    { name: 'Ash', finish: { body: '#bcc6c8', tusk: '#f1f1f0', crease: '#7e8c92' } },
    { name: 'Glossy Black', finish: { body: '#3a3a42', eye: '#3a3a42', crease: '#1c1c22' } },
    { name: 'Oxidized copper', finish: { body: { c: ['#b4643c', '#a85a36', '#4e9a8a'], mix: 'marble', metal: true }, eye: metal('#a85a36'), tusk: metal('#c07048'), crease: '#5c3222' } },
  ],
  // --- Atelier Rng: Curious Fox
  k726e1420: [
    { name: 'Natural', finish: { body: '#f08c1c', white: '#f1efec', tip: '#2b2826', inner: '#f1e8e4', eye: '#f4f3f0', pupil: '#1b1a1d', nose: '#1f1d20', dot: '#2b2826' } },
    { name: 'Ash', finish: { body: '#8c9290', white: '#a4aaa8', inner: '#c8c8c0', eye: '#8a9092', pupil: '#1b1a1d', nose: '#1f1d20' } },
    { name: 'Emerald v2', finish: { body: marble('#3cc496', '#5cdcb0', '#48d0a2'), eye: '#1d1f20' } },
    { name: 'Bone v2', finish: { body: '#b87c2c', white: '#cc9440', eye: '#1d1b1c' } },
    { name: 'Oxidized copper', finish: { body: { c: ['#9c5c44', '#a86850', '#4a94a0'], mix: 'marble', metal: true }, white: metal('#b87454'), eye: metal('#c08060') } },
  ],
  // --- Atelier Rng: The Laughing Dude
  kf4be38ef: [
    { name: 'Electric Blue', finish: { body: '#2ea4e4', mouth: '#a82424', throat: '#2a1214', tongue: '#f08468', tooth: '#ecdc1c' } },
    { name: 'Fire Orange', finish: { body: '#f4582c', mouth: '#b41c24', throat: '#2a1214', tongue: '#f48468', tooth: '#f3f0f0' } },
    { name: '9009 - B', finish: { body: '#e08478', mouth: '#74ac80', throat: '#1f2420', tongue: '#a89474', tooth: '#efece2' } },
    { name: 'Serika - Yellow', finish: { body: '#eec014', mouth: '#33302e', throat: '#1c1a1b', tongue: '#f0c41c', tooth: '#f3f0ea' } },
    { name: 'Serika - Gray', finish: { body: '#4a4a54', mouth: '#fce428', throat: '#1c1a1d', tongue: '#45454e', tooth: '#f3f0ea' } },
  ],
  // --- Atelier Rng: Statua Leonis
  k4b8c6322: [
    { name: 'Gray Gradient', finish: { body: { c: ['#5c7480', '#7c919c', '#9fb0b8'], mix: 'fade', axis: 'z' }, face: '#d3dadd', ear: '#d8dad4', eye: '#3c444a', nose: '#6c6c70' } },
    { name: 'GMK Blot', finish: { body: '#b81c2c', eye: '#f1efee', nose: '#7c8c9c' } },
    { name: 'SDP (Satin Dark Purple)', finish: { body: '#5c34a8', face: '#6a3cb8' } },
    { name: 'Light Steel', finish: { body: metal('#7c7a78'), face: metal('#b2b2b4'), dot: '#3c3a38' } },
    { name: 'Earthy', finish: { body: '#c08a2c', face: '#e8dcc0', ear: '#e0bc6c', eye: '#d82c14', pupil: '#fca41c', nose: '#8a5a24', chin: '#d8ccb8', dot: '#5c4028' } },
  ],
  // --- Atelier Rng: GNDM
  k981acac3: [
    { name: 'Classic WR', finish: { body: '#f0eff2', base: '#cc1c34', eye: '#c81c34', camera: '#d82448', barrel: '#d02430' } },
    { name: 'Classic GB', finish: { body: '#b4babe', base: '#1c94c4', gem: '#2490c8', eye: '#2490c4', camera: '#e02c24', vent: '#26282c', barrel: '#1d1c20' } },
    { name: 'FA Army', finish: { body: marble('#5c7834', '#6c8448', '#7c8a68'), base: '#ff8a2c', gem: '#fc7018', eye: '#f05c1c', camera: '#e8301c', chin: '#fc7c1c', vent: '#2a2a30', barrel: '#1f1e24' } },
    { name: 'Imperial Gold', finish: { body: metal('#dca03c'), base: '#2c2a2a', eye: '#1b1a1d', camera: '#c8302c', chin: '#2c2a2e', vent: '#26242c', barrel: '#26242c' } },
    { name: 'Empire Red', finish: { body: '#d42a2c', base: '#3c3230', eye: '#1f1a1c', camera: '#a01c20', chin: '#383030', vent: '#26201f', barrel: '#262426' } },
  ],
  // --- Atelier Rng: Ritual Skull
  k674217e6: [
    { name: 'Light Wood', finish: { body: '#b0643f', bone: '#f2cc88', petal: '#e0962f', ring: '#a85c3c', eye: '#8c4a2e', tooth: '#e29a34', cheek: '#dc922e', bead: '#efc47c', groove: '#7c4226' } },
    { name: 'Colorful Wood', art: 'ritualpetals', finish: { body: '#48b424', bone: '#3098d4', petal: '#dc3029', ring: '#f8d024', eye: '#c42a24', tooth: '#f4bc28', jaw: '#2f94cc', cheek: '#c49a68', bead: '#48a428', groove: '#5a2c24' } },
    { name: 'Wild Violets', finish: { body: '#4c8c34', bone: '#74bc3c', petal: '#8c48a8', ring: '#7c449c', eye: '#f4a0e6', tooth: '#9450b0', cheek: '#5c9c3c', groove: '#26301f' } },
    { name: 'Blue Phoenix', finish: { body: '#2480d0', bone: '#3494e0', petal: '#c43c24', ring: '#cc4028', eye: '#fce82c', tooth: '#dc6c28', cheek: '#2c84d0', bead: '#d08830', groove: '#2a1c30' } },
    { name: 'Turquoise Timber', finish: { body: '#b46c42', bone: '#b06440', petal: '#30a4c4', ring: '#2c9cbc', eye: '#b0dcd0', tooth: '#34a8c8', cheek: '#9c6038', groove: '#4a2c24' } },
  ],
  // --- Atelier Rng: Drowned Hand
  kb4e2a3a: [
    { name: 'Swamp', finish: { body: '#ecd08c', mortar: '#b48440', resin: '#14681c', hand: '#ecdc9c', near: '#a4b440', deep: '#2c9428' } },
    { name: 'Witch', finish: { body: '#8c6a34', mortar: '#3c2c1c', resin: '#7c4cb4', hand: '#94703c', near: '#b08c58', deep: '#9468c0' } },
    { name: 'Golden Soul', finish: { body: metal('#dcb080'), mortar: '#7c5434', resin: { c: '#1450b4', flake: '#a8f0e8', density: 0.04 }, hand: metal('#d8a878'), near: '#c8a478', deep: { c: '#2888c4', flake: '#c8f8ec', density: 0.12 } } },
    { name: 'B&W', finish: { body: '#eceaf0', mortar: '#a4a2ac', resin: '#1b1a1e', hand: '#f8f8fa', near: '#a09ea4', deep: '#4c4a50' } },
    { name: 'Gore', finish: { body: '#f0cc98', mortar: '#945828', resin: '#cc141c', hand: '#f8e4b0', near: '#f49484', deep: '#e83c3c' } },
  ],

  // --- Atelier Rng: Drowned Face
  k293813d2: [
    { name: 'Void', finish: { body: '#e4b468', pool: '#1a1712', face: '#dca850', deep: '#6e5024', window: '#4a3c24' } },
    { name: 'Soul', finish: { body: metal('#b0a084'), pool: '#1238a8', face: '#dcc496', deep: '#3468a8', window: '#1c1c24' } },
    { name: 'Golden Gore', finish: { body: metal('#dca47c'), pool: '#d4163c', face: metal('#dca070'), deep: '#c8504c', window: '#6c1c20' } },
    { name: 'B&W', finish: { body: '#dcdedc', pool: '#161618', face: '#dcdee0', deep: '#5e6064', window: '#3a3c40' } },
    { name: 'Swamp', finish: { body: '#f0d8a4', pool: '#0c4416', face: '#dce0a4', deep: '#2ca034', window: '#8c5418' } },
  ],
  // --- Atelier Rng: Drowned Skull
  kf026d508: [
    { name: 'Gore', finish: { body: '#ecb450', pool: '#d81c0c', face: '#f0c07c', deep: '#e0603c', window: '#6c1c0c' } },
    { name: 'Sludge', finish: { body: metal('#a48c58'), pool: '#8c2408', face: '#c8a050', deep: '#96481c', window: '#201810' } },
    { name: 'Golden Void', finish: { body: metal('#d8965c'), pool: '#141c40', face: metal('#dcac70'), deep: '#5c5058', window: '#281c18' } },
    { name: 'B&W', finish: { body: '#dcdedc', pool: '#161618', face: '#d4d6d8', deep: '#5e6064', window: '#3a3c40' } },
    { name: 'Void', finish: { body: '#f0b04c', pool: '#1c140c', face: '#f0d49c', deep: '#7c5424', window: '#3c2410' } },
  ],
  // --- Atelier Rng: Spirowl
  kfbd6a430: [
    { name: 'Emerald v2', finish: { body: { c: '#24bc94', matte: true }, gem: clear('#0c7434', 0.35), beak: '#189470', eye: '#44cca4', pupil: '#127c60', wash: { c: '#0f7458', matte: true } } },
    { name: 'Bone v2', finish: { body: { c: '#d4a65c', matte: true }, gem: clear('#b4480c', 0.4), beak: '#8c5c34', eye: '#e4bc74', pupil: '#8c5c24', wash: { c: '#7c5020', matte: true } } },
    { name: 'Ash', finish: { body: { c: '#a4b2b6', matte: true }, gem: clear('#34465a', 0.35), eye: '#b4c0c4', pupil: '#5c6c72', wash: { c: '#4c5a60', matte: true } } },
    { name: 'Frozen', finish: { body: { c: '#3cb0ec', matte: true }, gem: clear('#1c94e8', 0.5), beak: '#6cc8f0', eye: '#58c4f4', pupil: '#1468b0', wash: { c: '#1460a4', matte: true } } },
    { name: 'Earthy', finish: { body: { c: '#b08c70', matte: true }, gem: clear('#3c180c', 0.3), eye: '#f8b018', pupil: '#d8480c', disc: { c: '#d0c4c0', matte: true }, beak: '#b49450', crest: '#c09c68', scale: { c: '#d8a24c', matte: true }, wash: { c: '#5c3c34', matte: true } } },
  ],
  // --- Bro Caps: Grumpkin
  kb3b98558: [
    { name: '2Spooky', finish: { body: '#b8c8cc', bag: '#2c6cc0', tooth: '#3070c4', gum: '#183c84', nose: '#8ca4b0' } },
    { name: 'Hallowed', finish: { body: '#ec381c', stem: '#1f7444', bag: '#e8a02c', tooth: '#f0ac34', gum: '#8c3410', nose: '#b0240c' } },
    { name: 'Toothache', finish: { body: { c: ['#f04c08', '#a83410'], mix: 'fade', axis: 'z', clear: 0.35 }, gum: '#7c200c', nose: '#8c240c' } },
    { name: 'Wicked Plum', finish: { body: '#4c3c5c', gum: '#241a30', nose: '#2c2038' } },
    { name: 'Bloodthirsty', finish: { body: '#2a282c', ball: '#ece8e0', gum: '#5c1418', lip: '#d01c28', nose: '#161418' } },
  ],
  // --- Bro Caps: Bro Caps x GSK: Exocorn
  k58b7cad2: [
    { name: 'Nexus', finish: { body: '#7cb8c8', clasp: '#d8648c', visor: '#e890b4', lens: '#2c3454', face: '#f4dcd4', hair: '#f49430', horn: '#6cc0cc', eye: '#3cb4bc', paw: '#34304c', pad: '#e8508c', disc: flaked('#ee8cb4', '#f8c8d0', 0.15), back: marble('#5070c8', '#d0dcf4') } },
    { name: 'Ashen', art: 'gskcornashen', finish: { body: '#dcd8d4', clasp: '#f49c28', visor: '#f07c20', lens: '#34343c', face: '#2a2a30', hair: '#4c5870', horn: '#dcd4c8', eye: '#78d0c0', paw: '#444c60', pad: '#8cd8d0', disc: '#c8702c', back: '#4c5058' } },
    { name: 'Eclipse', art: 'gskcorneclipse', finish: { body: fade('z', '#4c84d8', '#a4d4ec'), clasp: '#ec9cd0', visor: '#a0e0e8', lens: '#e4a4dc', face: '#2c2830', hair: marble('#3c2c88', '#6c40b0', '#2c78a8'), horn: '#8ce0cc', eye: '#eca8dc', pupil: '#fbe4f4', paw: '#302a38', pad: '#dca0e4', disc: '#84e0cc', back: '#f09ccc' } },
    { name: 'Monocorn', art: 'gskcornlines', finish: { body: '#26262a', clasp: '#ece8dc', visor: '#ece8dc', lens: '#e0dccf', face: '#ece6d8', hair: marble('#3a3c42', '#7c828a', '#50545c'), horn: '#b8b8b4', eye: '#2c2c30', pupil: '#ece8dc', paw: '#5c6068', pad: '#f0eee8', disc: '#ece8dc', back: '#26262a' } },
    { name: 'Mictlan', art: 'gskcornmictlan', finish: { body: '#2c282e', clasp: '#8c4cb8', visor: '#f0ece8', lens: '#2c282e', face: '#f4f0ee', hair: marble('#e83c84', '#f07030', '#d43490'), horn: '#8c58c0', eye: '#e83c88', paw: '#34303a', pad: '#c8c03c', disc: fade('z', '#7c3cb8', '#e06838', '#e8449c'), back: '#ec3c80' } },
  ],
  // --- Bro Caps: Cryptbot
  kf3caeace: [
    { name: 'Custard', finish: { body: { c: '#f4c414', matte: true }, face: '#b8a4d4', brow: '#b8a4d4', eye: '#1c8c84', ear: '#2c2830', chip: '#1c9c94' } },
    { name: 'Almond Milk', finish: { body: { c: '#ece0b0', matte: true }, face: '#b8a4d4', brow: '#1ca49c', eye: '#ecc01c', ear: '#f0d01c', chip: '#ecc01c' } },
    { name: 'Taro Milk', finish: { body: { c: '#b8a0dc', matte: true }, face: '#2e2c32', brow: '#1ca49c', eye: '#ecb814', ear: '#f0cc1c', chip: '#ecb814' } },
    { name: 'Carbon', finish: { body: { c: '#dcd2c4', matte: true }, face: '#2c3064', brow: '#e86c1c', eye: '#ece4d8', ear: '#2c3064', chip: '#e86c1c' } },
    { name: 'Crimson Dusk', finish: { body: { c: '#38383c', matte: true }, face: '#74747c', brow: '#2c2c30', eye: '#ec1c20', ear: '#ec2024', corner: '#2c2c30', nose: '#8c1c1c' } },
  ],
  // --- Bro Caps: Reaper V3
  k59e4721f: [
    { name: 'OG', finish: { body: '#503c84', hollow: '#101812', skull: '#a0ec14', eye: '#e42030', nose: '#28340c' } },
    { name: 'BRED', finish: { body: '#34363a', hollow: '#d0141c', eye: '#c0141c', nose: '#1c1c1e' } },
    { name: 'Hyperfuse', finish: { body: '#74746e', hollow: '#6c40c4', skull: '#ece4d4', eye: '#48bc9c', nose: '#2c6c60' } },
    { name: 'Cryllic', finish: { body: '#dcd4a0', hollow: '#1e1c1e', skull: '#f0e8c8', eye: '#e01c28' } },
    { name: 'Carbon', finish: { body: '#f4681c', hollow: '#242030', skull: '#f0e6cc', eye: '#f06c1c', nose: '#d8581c' } },
  ],
  // --- Bro Caps: Bro Caps x KWK: ScrapBot
  k282c8484: [
    { name: 'Unit 01', art: 'scrapbotspills', finish: { body: '#643cb4', face: '#6cace8', plate: '#48e43c', chin: '#f4841c', ear: '#3ce034', band: '#3c3a44', slot: '#5c6c38', lens: '#6c1018', hole: '#2c1838' } },
    { name: 'Hyper Defusion', finish: { body: '#bcbcb8', plate: '#7048b0', ear: '#34b8a8', slot: '#a09c64', lens: '#e81c7c', hole: '#7c2ca0' } },
    { name: 'BRED', art: 'scrapbotswirl', finish: { body: '#2c2c30', plate: '#e81c20', slot: '#c01c24', lens: '#f0dcd4', steel: metal('#d0ccc8') } },
    { name: 'Analog Dreams', finish: { body: '#eceadc', plate: '#e8a8d0', ear: '#ecf0b4', band: '#9ce4dc', slot: '#542c60', lens: '#d470cc', hole: '#8c6c2c', steel: metal('#c49c3c') } },
    { name: 'Night Fuse', finish: { body: { c: '#242034', flake: '#9c7ce0', density: 0.05 }, face: { c: '#2c2240', flake: '#7cd8a0', density: 0.08 }, ear: '#5c3080', slot: '#6cf44c', lens: marble('#1c74b4', '#2ccca0'), steel: metal('#c8c8cc') } },
  ],
};
