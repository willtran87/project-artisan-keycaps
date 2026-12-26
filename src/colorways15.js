// Colorways matched by eye to archive photos, for the sculpts in models28.js and
// models29.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED15 = {
  // --- Jelly Key: Cyborg snail
  keece1ba0: [
    { name: 'Americana Champ – Glory Red & Blue', finish: { body: '#a8d8f4', face: '#a4d8f8', helm: '#dc2418', badge: '#1c48b4', goggle: '#2040a8', eye: '#c01c24', shell: '#d8281c', coil: '#1c3ca8', core: '#d8281c', plate: '#f0f0f0' } },
    { name: 'Obsidian Snailbot – Black', finish: { body: flaked('#26242a', '#8c8c98', 0.08), face: '#2c2a30', helm: '#ecebe8', badge: '#1c1b20', goggle: '#8c8c90', eye: '#e42424', shell: '#6c6c74', coil: '#dcdcdc', core: '#e8e8ec', plate: '#f4f4f4', horn: '#dce0e4' } },
    { name: 'Magenta Cybersnail – Violet', finish: { body: '#f4dcec', face: '#f4c8e0', helm: '#d41c8c', badge: '#f0eef4', goggle: '#40289c', eye: '#3cc09c', shell: '#a8d024', coil: '#4430a0', core: '#6c3cb0', plate: '#2478d8', horn: '#e82c94' } },
    { name: 'Marmalade Mechanicshell – Orange', finish: { body: '#6cb82c', face: '#549c34', helm: '#f07420', badge: '#7cacdc', goggle: '#a83420', eye: '#d42820', shell: '#e8445c', coil: '#f08c2c', core: '#f0a03c', plate: '#f4ece0', horn: '#e8501c' } },
    { name: 'Sunshine Automollusk – Golden', finish: { body: '#ece8d8', face: '#f8cc70', helm: '#f4b828', badge: '#e8ecec', goggle: '#e0a030', eye: '#9cb4b8', shell: '#a4cc30', coil: '#f0ac24', core: '#f4b428', plate: '#2c8c6c', horn: '#ecc044' } },
  ],
  // --- Jelly Key: Charming Christmas
  k6de9bdf8: [
    { name: 'Minto Wrap Crimson', art: 'charmingcane', finish: { body: { c: '#e8242c', clear: 0.4, flake: '#f06070', density: 0.06 }, lid: '#f4f0ea', ribbon: '#f0eeee' } },
    { name: 'Minto Wrap Azure', art: 'charmingcane', finish: { body: clear('#2c90e4', 0.4), lid: '#f4f0ea', ribbon: '#f0eeee' } },
    { name: 'Minto Wrap Jade', art: 'charmingjade', finish: { body: clear('#24b05c', 0.4), lid: clear('#1c9c60', 0.2), ribbon: '#f0eeee' } },
    { name: 'Joyful Gift Blossom', art: 'charmingdots', finish: { body: '#fcb8cc', ribbon: '#f8f4f2' } },
    { name: 'Joyful Gift Amber', art: 'charmingpolka', finish: { body: clear('#ff983c', 0.4), lid: '#f4f0ea', ribbon: '#ffdc50' } },
  ],
  // --- Jelly Key: Retro TV series: Galaxy Thieves
  k888826c2: [
    { name: '1u / Gray Explosion / Big Bang', art: 'galaxyboom', finish: { body: clear('#a8d8e4', 0.3), hood: '#3cb4d0', rear: '#38a4c4', block: '#2c7c9c', base: clear('#c4d0d8', 0.4), bar: '#2c343c', ear: '#24485c', lamp: '#f0b824' } },
    { name: '1u / Milky White / Big Bang', art: 'galaxyboom', finish: { body: clear('#c4d8ec', 0.3), hood: '#e4e6ec', rear: '#dce0e8', block: '#2c78d0', base: clear('#dc201c', 0.4), bar: '#f0f0f0', ear: '#2468cc', seam: '#8ca4c0', lamp: '#f0c02c' } },
    { name: '1u / Pinwheel / Big Bang', art: 'galaxyboom', finish: { body: clear('#f0c848', 0.3), hood: '#f8c01c', rear: '#f0b41c', block: '#dc4424', base: clear('#e83420', 0.4), bar: '#3c48b0', ear: '#2450b8', lamp: '#b4d030' } },
    { name: '1u / Rosy Telly / Big Bang', art: 'galaxyboom', finish: { body: clear('#f4d0dc', 0.3), hood: '#f474ac', rear: '#f06ca4', block: '#e8d088', base: clear('#e898d4', 0.4), bar: '#5c5470', ear: '#f4ecf0', seam: '#a8a0b0', lamp: '#d8344c' } },
    { name: '1u / Greeny Purple / Big Bang', art: 'galaxyboom', finish: { body: clear('#6cc49c', 0.3), hood: '#1c4c94', rear: '#243c84', block: '#2ca05c', base: clear('#7c4cb8', 0.4), bar: '#48b048', ear: '#8ccc3c', seam: '#b8d4e0', lamp: '#58b83c' } },
  ],
  // --- Jelly Key: Gaccha series: Capsule Keepers
  k57e0650: [
    { name: 'Slam Jam', art: 'keepersslam', finish: { body: fade('y', '#30bc60', '#b8ec58'), rim: '#1c80d8', wall: '#1c5cac', court: '#2878c8', ball: '#e86820', hatch: '#48b868', foot: '#f8bc18', grip: '#c0ec60', leaf: '#dcd020', dial: '#e85c1c' } },
    { name: 'Dark Pass', art: 'keeperspass', finish: { body: fade('y', '#241e20', '#74482f'), rim: '#1e1c20', wall: '#3c3638', court: '#1c7c58', ball: '#5c3830', hatch: '#ecd8dc', foot: '#f0ecec', grip: '#e8a4cc', leaf: '#d8a0c8', dial: '#28242a' } },
    { name: 'Bat Hit', art: 'keepersbat', finish: { body: fade('y', '#a44c24', '#f08c34'), rim: '#1c1a1c', wall: '#38302e', court: '#c04c1c', ball: '#f4f0ec', hatch: '#a81c20', foot: '#7c4c40', grip: '#201e22', knob: '#262c38', leaf: '#f0c020', dial: '#f4f0ec' } },
    { name: 'Goal Up', art: 'keepersgoal', finish: { body: fade('y', '#1c5c28', '#a4c830'), rim: '#0c4c1c', wall: '#3c5440', court: '#20b030', ball: '#f0f0ee', hatch: '#f4ece4', foot: '#f47c1c', grip: '#8c9094', leaf: '#2c8c3c', dial: '#f08c1c' } },
    { name: 'Spin Ace', art: 'keepersspin', finish: { body: '#f88c18', rim: '#90e020', wall: '#e89018', court: '#148c90', ball: '#dce81c', hatch: '#14a4a8', foot: '#14a0a8', grip: '#e02c1c', knob: '#f4ece0', leaf: '#dccc20', dial: '#28a854' } },
  ],
  // --- Jelly Key: Cosmos series: Astronaut odyssey
  kd8bcd4bd: [
    { name: 'Milky Way Explorer / 1u', finish: { body: flaked('#18182c', '#8ca0dc', 0.1), swirl: '#3c5cb0', haze: '#c0c8e0', suit: '#dce0ec', chest: '#e08c8c', planet: '#a8c8ec', grille: '#2c2a30', mesh: '#c8c8c8', trim: '#2c2a30', hose: '#d02c20' } },
    { name: 'Violet Yam Spaceflyer / 1u', finish: { body: flaked('#281430', '#d87cc0', 0.1), swirl: '#c83c8c', haze: '#dcb8d8', suit: '#d4d8ec', chest: '#4cc4cc', planet: '#f0b0d0', grille: '#48b030', mesh: '#a83c50', trim: '#e8a424' } },
    { name: 'Cadet in Aurora Borealis / 1u', finish: { body: flaked('#182448', '#5ca0e0', 0.1), swirl: '#2484c4', haze: '#a8d0e8', suit: '#f08430', chest: '#30a0c0', planet: '#b4e0a8', grille: '#f0c018', mesh: '#54545c', trim: '#2440b8', hose: '#5c5c64' } },
    { name: 'Multiverse Cabin Crew / 1u', finish: { body: flaked('#a82c84', '#f8a8d8', 0.12), swirl: '#e45cac', haze: '#e4dcec', suit: '#eceef0', chest: '#28a890', planet: '#e8c8f0', grille: '#cc1c1c', mesh: '#4c4c54', trim: '#cc1c1c', hose: '#5c6470' } },
    { name: 'Intergalactic Spacepilot / 1u', finish: { body: flaked('#3c5c9c', '#c8dcf4', 0.1), swirl: '#7ca8d8', haze: '#e4ecf4', suit: '#dce0e8', chest: '#d85c5c', planet: '#d0e0f0', grille: '#e45c78', mesh: '#a8405c', trim: '#3c68c0', hose: '#8c9cdc' } },
  ],
  // --- Jelly Key: The Rehabilitation of Lost Cities
  kfa232e06: [
    { name: 'Amazil City / Cubic', finish: { body: clear('#98d49c', 0.35), wall: clear('#a09484', 0.3), roof: '#c4bcb0', moss: clear('#3cdc50', 0.5), soil: clear('#7cc83c', 0.5), river: clear('#48f0d8', 0.5), street: '#38a048' } },
    { name: 'Ararica / Cubic', finish: { body: clear('#d4dce0', 0.35), wall: clear('#bcbcb8', 0.3), roof: '#f0f0f0', moss: clear('#f4f6f8', 0.5), soil: clear('#eef2f8', 0.5), river: clear('#3c90ec', 0.5), street: '#3c9450' } },
    { name: 'Sunlley City / Cubic', finish: { body: clear('#a86050', 0.35), wall: clear('#a08070', 0.3), roof: '#c4a494', moss: clear('#b4e434', 0.5), soil: clear('#b87058', 0.5), river: clear('#ff6430', 0.5), street: '#e8401c' } },
    { name: 'Basem City / Cubic', finish: { body: clear('#a8b8ac', 0.35), wall: clear('#a89c90', 0.3), roof: '#ccc4bc', moss: clear('#30c46c', 0.5), soil: clear('#f05cd0', 0.5), river: clear('#ffc838', 0.5), street: '#2c8450' } },
    { name: 'Basem City / SA R3 - 2.25u', finish: { body: clear('#c8b8a8', 0.35), wall: clear('#a0907c', 0.3), roof: '#d0c8b8', moss: clear('#c0e038', 0.5), soil: { c: ['#f44cb0', '#4858d8'], mix: 'marble', scale: 2, clear: 0.5 }, river: clear('#ff7c2c', 0.5), street: '#a8482c' } },
  ],
  // --- Jelly Key: The Type Writer series
  kabb17eb1: [
    { name: 'Miami', finish: { body: '#a4dcb4', tray: '#e42c90', key: '#ece4e0' } },
    { name: 'Neon Orange', finish: { body: '#fc4c14', tray: '#241e20', key: '#f0eae4' } },
    { name: 'Chocolate', finish: { body: '#5c2c20', tray: '#f0eee8', key: '#f0b860', bar: '#f0e0a0' } },
    { name: 'Purple Constellation', finish: { body: { c: '#4c289c', clear: 0.3, flake: '#e07cc4', density: 0.14 }, tray: '#b8b0d8', key: '#f0e8e4' } },
    { name: 'VNMK (limited edition)', finish: { body: flaked('#eca838', '#fcdc88', 0.12), key: '#f8f6f2', tray: '#e09c30' } },
  ],

  // --- Jelly Key: Cosmos Series: Celestial Sphere
  kb5a82631: [
    { name: '1u – Ace of Guardians I', finish: { body: flaked('#3a30b0', '#d468e0', 0.2), glass: '#2a2060', ring: '#dcdcfa', well: '#2c34a0', gem: marble('#2444b0', '#3c6cd8', '#dce8fc'), pod: '#5478e0' } },
    { name: '1u – Ace of Guardians II', finish: { body: flaked('#1870b8', '#3ce0c0', 0.3), glass: '#1c2c70', ring: '#f0e8e0', well: '#14687c', gem: marble('#e84820', '#f47838', '#fca868'), pod: '#f08c30' } },
    { name: '1u – Ace of Guardians III', finish: { body: { c: ['#3040a8', '#287c98', '#5c3c9c'], mix: 'marble', flake: '#e8586c', density: 0.22 }, glass: '#38304c', ring: '#f0dcd4', well: '#4c4468', gem: marble('#a86c1c', '#e0a030', '#f8d888'), pod: '#c89468' } },
    { name: '1u – Ace of Guardians IV', finish: { body: { c: ['#3c2ca0', '#5c2888'], mix: 'marble', flake: '#e03c50', density: 0.22 }, glass: '#38204c', ring: '#ecdcec', well: '#2c2888', gem: marble('#1c98c0', '#30c4dc', '#88ecec'), pod: '#a898c8' } },
    { name: '1.25u – Page of Galaxy IV', finish: { body: flaked('#2c2cb8', '#5c78f0', 0.2), glass: '#301c4c', ring: '#ecdcf0', well: '#241c78', gem: marble('#c83410', '#f06020', '#f89040'), pod: '#d83450' } },
  ],
  // --- Jelly Key: Witching Hour
  k8ccc8af6: [
    { name: 'Pumpkie Spooki', finish: { body: { c: '#fcece2', clear: 0.35, matte: true }, eye: { c: '#f89828', clear: 0.3 }, blush: { c: '#fcd4ac', clear: 0.35, matte: true } } },
    { name: 'Lilac Spooki', finish: { body: { c: '#dcdaf6', clear: 0.35, matte: true }, eye: { c: '#8884c8', clear: 0.2 }, blush: { c: '#ccc8f0', clear: 0.35, matte: true } } },
    { name: 'Bluie Spooki Glowlight', finish: { body: clear('#28b4e0', 0.4), head: { c: '#b4dcec', flake: '#ffffff', density: 0.3 }, eye: '#dcf0ec', mouth: '#f4fcfa', blush: { c: '#b4dcec', flake: '#ffffff', density: 0.3 } } },
    { name: 'Midnight Spooki Glowlight', finish: { body: clear('#a09c9c', 0.35), head: { c: '#28222e', flake: '#5c78d8', density: 0.12 }, eye: '#d4d4d8', mouth: '#f0f0f4', blush: { c: '#28222e', flake: '#5c78d8', density: 0.12 } } },
    { name: 'Rosie Spooki Glowlight', finish: { body: { c: '#fc80a4', clear: 0.35, flake: '#ffc8d8', density: 0.1 }, eye: '#ec3c6c', blush: { c: '#fa6c94', clear: 0.35, flake: '#ffc0d4', density: 0.08 } } },
  ],
  // --- Jelly Key: Artifact series: Seasonal terraced field
  k4b98e9d3: [
    { name: 'Aquatic Fall / SA profile (r1)', finish: { body: '#6c5244', line: '#e0d0c0', bloom: '#bccc58', field: '#dcd454', paddy: '#98cc80', edge: '#e8f4d4', water: '#3c8cc0', moss: '#7cac34', shade: '#5c8878' } },
    { name: 'Eternal Spring / SA profile (r1)', finish: { body: '#6c5244', line: '#e0d0c0', bloom: '#ec6048', field: '#dcc03c', paddy: '#a4cc58', edge: '#eceed0', water: '#2c9c90', moss: '#5c9c2c', shade: '#4c7460' } },
    { name: 'Tropical Summer / SA profile (r1)', finish: { body: '#6c5244', line: '#e0d0c0', bloom: '#f0745c', field: '#e8b098', paddy: '#d8c4b4', edge: '#f8ece4', water: '#b86c38', moss: '#a0a830', shade: '#6c6048' } },
    { name: 'Supreme Terrace / SA profile (r1)', finish: { body: '#6c5244', line: '#e0d0c0', bloom: '#f07ca0', field: '#ec4ca4', paddy: '#f0a080', edge: '#f4e8ec', water: '#1c88b4', moss: '#78a430', shade: '#2c3c6c' } },
    { name: 'B&W Winter / SA profile (r1)', finish: { body: '#6c5850', line: '#e0d4cc', bloom: '#4c504c', field: '#b8bcbc', paddy: '#84888a', edge: '#f4f6f6', water: '#a0a4ac', moss: '#ecf0f0', shade: '#2c2c30' } },
  ],
  // --- Jelly Key: Arcade Cabinets: Virtual Frontier
  kac9ab4cf: [
    { name: 'Deep Indigo - Speed Racer', art: 'frontierracer', finish: { body: '#2c70c8', base: { c: ['#a83c58', '#e4e0ea', '#f0eef4', '#c0b8cc'], mix: 'marble', scale: 2 }, side: { c: ['#d8d8e4', '#e83c34', '#8c98b4'], mix: 'marble', scale: 1.6 }, frame: '#2c5ca8', stick: '#2090d8', button: '#d02840', second: '#2c5cc0', plate: '#2868c8', arrow: '#f4c020', slot: '#3468b8', grille: '#d8ccd4' } },
    { name: 'Golden Azure - Knockout', art: 'frontierknockout', finish: { body: '#2c78a8', base: { c: ['#5c98c0', '#a8c8dc', '#d4e4ee', '#e08c3c'], mix: 'marble', scale: 2 }, side: { c: ['#a8c4d8', '#f0a420', '#3c78a0'], mix: 'marble', scale: 1.6 }, frame: '#2c5470', stick: '#1c84cc', button: '#a82430', second: '#2c70b8', plate: '#28282c', arrow: '#e84028', slot: '#2c70a0', grille: '#98a0a8' } },
    { name: 'Obsidian Gold - I am great', art: 'frontiergreat', finish: { body: '#f4bc14', base: { c: ['#1c8c98', '#94a0a8', '#c4ccd0', '#5c5c68'], mix: 'marble', scale: 2 }, side: { c: ['#9ca4ac', '#5cb4c8', '#d8a828'], mix: 'marble', scale: 1.6 }, frame: '#e4ac18', stick: '#1c90d4', button: '#982438', second: '#2050a8', plate: '#4c4c58', arrow: '#f4c020', slot: '#505460', grille: '#28a0b0' } },
    { name: 'Pastel Amethyst - Impact', art: 'frontierimpact', finish: { body: '#d8e0a8', base: { c: ['#5cb8c4', '#d8e8e4', '#ece8e0', '#a8d8dc'], mix: 'marble', scale: 2 }, side: { c: ['#d4c4e4', '#f0ece8', '#f0a4b4'], mix: 'marble', scale: 1.6 }, frame: '#e4e4d0', stick: '#2898c4', button: '#e02c3c', second: '#24a4c4', plate: '#e0c4dc', arrow: '#f0ecd8', slot: '#7cb8c4', grille: '#1c84a4' } },
    { name: 'Violet Nebula - PixelStack', art: 'frontierstack', finish: { body: '#283c84', base: { c: ['#6c3c94', '#b058b8', '#e468b4', '#8c4ca8'], mix: 'marble', scale: 2 }, side: { c: ['#34347c', '#ec4c94', '#3cb478'], mix: 'marble', scale: 1.6 }, frame: '#b8bcd8', stick: '#8cd87c', button: '#b82c48', second: '#2c4cb0', plate: '#2c9c4c', arrow: '#f03c4c', slot: '#2c8c4c', grille: '#4c9c6c' } },
  ],
  // --- Jelly Key: Born of forest series: Seasons of Sylvan Splendor
  kd540d24d: [
    { name: 'Awakening Blossom / 1u SA', finish: { body: '#b09c84', water: '#58c0e4', foam: '#eafaff', cliff: '#6c5844', tree: '#44c84c', fir: '#78dc50', red: '#dca4d0', bush: '#58c42c', bloom: '#e8a83c', roof: '#d8a07c', log: '#a47850' } },
    { name: 'Sunlit Canopy / 1u SA', finish: { body: '#a89c80', water: '#5cb8ec', foam: '#eafaff', cliff: '#4c4c38', tree: '#44cc58', fir: '#e4d444', red: '#80d844', bush: '#48bc40', bloom: '#a8b83c', roof: '#d09c74', log: '#94703c' } },
    { name: 'Amber Twilight / 1u SA', finish: { body: '#b89468', water: '#4cb8dc', foam: '#e8f8fc', cliff: '#6c4424', tree: '#f0a828', fir: '#f04428', red: '#e89824', bush: '#e88830', bloom: '#40ac50', roof: '#d49858', log: '#a4683c' } },
    { name: 'Sunlit Canopy / 1u Droplet', finish: { body: '#a4947c', water: '#60c4ec', foam: '#ecfaff', cliff: '#4c443c', tree: '#38b440', fir: '#e4e840', red: '#50b434', bush: '#4cb42c', bloom: '#dce04c', roof: '#a87c54', log: '#8c6440' } },
    { name: 'Awakening Blossom / 2.25u SA', finish: { body: '#b8a480', water: '#64c4e0', foam: '#eafaff', cliff: '#7c6444', tree: '#50c044', fir: '#44b040', red: '#ec94b8', bush: '#74c43c', bloom: '#ec8cb4', roof: '#b48860', log: '#98704c' } },
  ],
  // --- Jelly Key: Year of the Rattilicious
  k2002bf28: [
    { name: 'Hazel the Baker', finish: { body: '#34b0c8', face: '#d47cc4', ear: '#f87cb4', rightear: '#f48cc0', back: '#4cb0d0', patch: '#c890d8', spot: '#f860a8', nose: '#f474b0', tooth: '#f4f2f0', paw: '#f080c0', hat: '#f4eee4', cheese: '#dcb438', hole: '#b8882c' } },
    { name: 'Cheese Wiz', finish: { body: '#b01c28', back: '#f4bc34', ear: '#f4b428', nose: '#c8a04c', paw: '#a01c24', crumb: '#ec9c50', hat: '#f8b820', band: '#e84420', cheese: '#f08424', hole: '#d04420', line: '#3c1014' } },
    { name: 'Gordon Ratsay', finish: { body: '#30343e', back: '#f0eeec', ear: '#f0b494', nose: '#f0a088', paw: '#f0c8b4', line: '#a8a4a8', hat: '#f8f8f8', cheese: '#f0a824', hole: '#c47020' } },
    { name: 'Rémy', finish: { body: '#f4ead4', ear: '#ecbc78', rightear: '#786058', patch: '#786058', nose: '#a06c48', paw: '#e8cc94', hat: '#30ac44', hole: '#c87420' } },
    { name: 'Biscuit', finish: { body: '#f4f0e4', ear: '#f0ecdc', rightear: '#f05c28', spot: '#f05c28', nose: '#f4b0c0', paw: '#f4b4d0', hat: '#5cc4e0', hole: '#c87420' } },
  ],
  // --- Jelly Key: Summer Sneaker collection
  kf22a12d1: [
    { name: 'Gazelle', finish: { body: { c: '#c8a48c', flake: '#f0c040', density: 0.12 }, sole: '#f0ece8', toe: '#e8e0c8', rib: '#f6f0dc', eyelet: '#ccac98', lace: '#f8f4f4', stripe: '#28262a', tongue: '#c8b8b0', badge: '#e8c028', mark: '#2c2828', lining: '#a88470' } },
    { name: 'Sorbet Primeknit', finish: { body: '#f8a8c4', sole: '#f8b0c4', toe: '#94d8dc', rib: '#b4e8e8', eyelet: '#f07c4c', lace: '#f4b428', stripe: '#90d4d8', middle: '#f08cb4', last: '#f4a440', tongue: '#f49cc4', badge: '#f8b4d4', mark: '#ec70ac', lining: '#f490bc' } },
    { name: 'Saigon Ultra', finish: { body: '#f0a818', sole: '#6c3c2c', toe: '#1c607c', rib: '#2c7c98', eyelet: { c: ['#f2efe9', '#1d1c20'], mix: 'spots', scale: 1.6 }, lace: '#d02c34', stripe: { c: ['#f2efe9', '#1d1c20'], mix: 'spots', scale: 1.8 }, tongue: '#f0ac20', badge: '#1c6484', mark: '#f0b020', lining: '#c07c14' } },
    { name: 'Nikko Solarboost', finish: { body: '#2c3468', sole: '#243c50', toe: '#d8bc20', rib: '#f0d83c', eyelet: '#7cb428', lace: '#18806c', stripe: '#1c8c6c', tongue: '#343864', badge: '#e0d030', mark: '#24284c', lining: '#242850' } },
    { name: 'Marou Recon', finish: { body: '#5c342c', sole: '#c83028', toe: '#90d0cc', rib: '#b8ece8', eyelet: '#ec5c28', lace: '#ecb41c', stripe: '#d83428', middle: '#ec6c28', last: '#ecb024', tongue: '#5c342c', badge: '#a0dcdc', mark: '#3c2828', lining: '#40221e' } },
  ],
  // --- Jelly Key: Mosaic Rose
  kc6e41e70: [
    { name: 'Mosaic Sonata', finish: { body: { c: ['#5c585c', '#4a474c', '#a08c7c'], mix: 'marble', scale: 2 }, petal: clear('#f47038', 0.3), second: clear('#d02c38', 0.3), tile: clear('#3c3848', 0.3), third: clear('#dc3438', 0.3), skirt: clear('#3050b0', 0.3), chip: clear('#74e040', 0.3), grout: '#6cc4a8', heart: '#2c74e0', leaf: '#5c40b8', pip: '#3ca0e4' } },
    { name: 'Holy Rosy', finish: { body: { c: ['#f4f2ee', '#1d1c20'], mix: 'spots', scale: 1.1 }, petal: clear('#f85cb0', 0.3), second: clear('#f85cb0', 0.3), tile: clear('#3c70c4', 0.3), third: clear('#3c70c4', 0.3), skirt: clear('#d83034', 0.3), chip: clear('#a8dce8', 0.3), grout: '#b03c50', heart: '#f02c20', leaf: '#64303c', pip: '#f4642c' } },
    { name: 'Silhouette Sunrise', finish: { body: { c: ['#5c585c', '#4a474c', '#a08c7c'], mix: 'marble', scale: 2 }, petal: clear('#f46038', 0.3), second: clear('#ec4c60', 0.3), tile: clear('#f0982c', 0.3), third: clear('#ec4834', 0.3), skirt: clear('#f4bc34', 0.3), chip: clear('#f8c840', 0.3), grout: '#e8c0a4', heart: '#b4e4e8', leaf: '#6450a0', pip: '#f084c0' } },
    { name: 'Marian Blue', finish: { body: marble('#f0eeec', '#e4e2e2', '#a8a8b0'), petal: clear('#2084d4', 0.3), second: clear('#2084d4', 0.3), tile: clear('#20a89c', 0.3), third: clear('#2084d4', 0.3), skirt: clear('#2c64b4', 0.3), chip: clear('#60d440', 0.3), grout: '#c4e0ec', heart: '#a8dce4', leaf: '#7048b0', pip: '#f094d0' } },
    { name: 'Sea Poppies', finish: { body: { c: ['#5c585c', '#4a474c', '#a08c7c'], mix: 'marble', scale: 2 }, petal: clear('#ec3c2c', 0.3), second: clear('#ec3c2c', 0.3), tile: clear('#f8e4c8', 0.3), third: clear('#f4742c', 0.3), skirt: clear('#e44428', 0.3), chip: clear('#f0b030', 0.3), grout: '#7c80c8', heart: '#c8e4ec', leaf: '#5c409c', pip: '#3454ac' } },
  ],

  // --- Jelly Key: Atlantis Coral collection
  kc2d4348c: [
    { name: 'Atlantis Flower (Cherry profile - 1u)', finish: { body: '#4c3a5c', petal: '#ff8a34', gap: '#e8301c', bead: '#ffc81c', hole: '#a85a10', fan: '#38b0dc', shell: '#ff8058', bud: '#7c50b4', leaf: '#c4cc4c', pebble: '#c8bcd4' } },
    { name: 'Atlantis Bud (Cherry profile - 1u)', finish: { body: '#2a88d0', petal: '#ff8cb8', gap: '#a03c90', bead: '#f8cc18', hole: '#7c5a10', fan: '#ff9080', shell: '#7440a8', bud: '#f070a8', leaf: '#f4d024', pebble: '#ffd0c4' } },
    { name: 'Coralisticism (Cherry profile - 1u)', art: 'atlantisrope', finish: { body: '#44525e', petal: '#ff9a5a', bead: '#ffc23c', fan: '#ff9868', shell: '#f4c020', bud: '#ff8a5c', leaf: '#e8b820', pebble: '#f4ecdc', knob: '#ffc8c8' } },
    { name: 'Animated Coral (Cherry profile - 1u)', art: 'atlantisropeyellow', finish: { body: '#ecbc1c', petal: '#e8341c', bead: '#ffc428', fan: '#f4a018', shell: '#ec5030', bud: '#e8602c', leaf: '#7cb038', pebble: '#fff0b0', knob: '#fff0e0' } },
    { name: 'Sun Under Water (SA profile R3 - 1u)', finish: { body: '#54405c', petal: '#ff9a28', gap: '#e8542c', bead: '#ffc03c', heart: { c: ['#b8c4d4', '#7c94c4'], mix: 'spots' }, hole: '#5c4c6c', fan: '#ffa838', shell: '#b47cc8', bud: '#b8c0cc', knob: '#2c9cc4', leaf: '#f4602c', pebble: '#58ccc8' } },
  ],
  // --- Jelly Key: Retro TV series: Universality
  k38dc01a7: [
    { name: 'Orangium Planet / Red', art: 'orangiumplanet', finish: { body: '#e83028', screen: { c: '#ff9448', matte: true }, bezel: '#f06838', grille: '#f4efe6' } },
    { name: 'Galaxy Telly / Light puple - Green', art: 'galaxytelly', finish: { body: '#c474d4', screen: { c: '#1c1a34', matte: true }, bezel: '#1c1a28', grille: '#8ce8a0', dial: '#f2f0ea', slot: '#4c9c68' } },
    { name: 'Hero Cosmonaut / Orange', art: 'herocosmonaut', finish: { body: '#ff8444', screen: { c: '#34363c', matte: true }, bezel: '#3c3430', grille: '#3a4048', dial: '#f2efe8', slot: '#17181c' } },
    { name: 'Milky Way / Grey', art: 'milkyway', finish: { body: '#b0b0b2', screen: { c: '#2c3036', matte: true }, bezel: '#24262a', grille: '#4c5158', dial: '#f0eee8', slot: '#1c1e22' } },
    { name: 'Limited / Beige', art: 'starrynight', finish: { body: '#e0cda0', screen: { c: '#24407c', matte: true }, bezel: '#2c3440', grille: '#d0d0d6', dial: '#f2f0ea', slot: '#7c7a80' } },
  ],
  // --- Jelly Key: Meditation Gems series
  kbe485ec5: [
    { name: 'Hidden Kindness Gem', finish: { body: { c: '#18b830', clear: 0.4, flake: '#a8f45c', density: 0.2 }, streak: { c: '#0c9c28', clear: 0.4 }, cloud: { c: '#28c43c', clear: 0.4, flake: '#c8ff80', density: 0.2 }, drip: { c: '#20b034', clear: 0.4 }, deep: { c: '#0a7420', clear: 0.3 }, edge: '#5cdc68', foil: '#e4f4dc' } },
    { name: 'The Third Eye Gem', finish: { body: { c: '#3a3e50', clear: 0.2 }, streak: { c: '#6c7488', clear: 0.2 }, cloud: { c: '#565c72', clear: 0.2 }, drip: { c: '#8890a4', clear: 0.2 }, deep: '#20222e', rim: { c: ['#b4ac9c', '#c0b8ac', '#a47c98'], mix: 'spots', clear: 0.3 }, edge: '#8c94a8', foil: '#f0eee8' } },
    { name: 'Confidence', art: 'confidencegem', finish: { body: { c: '#a83cd4', clear: 0.3 }, streak: { c: '#7c28b8', clear: 0.3 }, cloud: { c: '#f060d4', clear: 0.3 }, drip: { c: '#f490dc', clear: 0.3 }, deep: { c: '#b830c0', clear: 0.3 }, edge: '#f490dc', foil: '#f8b4dc' } },
    { name: 'Creativity Gem', finish: { body: { c: '#ff6840', clear: 0.3 }, streak: { c: '#ff8c50', clear: 0.3 }, cloud: { c: '#ffc81c', clear: 0.3 }, drip: { c: '#ffb07c', clear: 0.3 }, deep: { c: '#ff9020', clear: 0.3 }, edge: '#ffc858', foil: '#ffdc3c' } },
    { name: 'Euphoria Gem ( limited edition)', art: 'euphoriagem', finish: { body: '#f050c0', cloud: '#f4e4dc', deep: '#2c78c0', edge: '#f0c4e0', foil: '#f8f0ec' } },
  ],
  // --- Jelly Key: Cosmos Series: Act of Creation
  k17cdc18: [
    { name: 'Crystalline', finish: { body: { c: '#16204c', clear: 0.2 }, glass: '#3c5c8c', foil: { c: '#241c40', flake: '#e8404c', density: 0.35 }, spark: { c: '#7c2440', flake: '#ff8450', density: 0.3 }, opal: '#38a0dc', veil: '#4c5a7c' } },
    { name: 'Chaotic Benders', finish: { body: { c: '#103440', clear: 0.2 }, glass: '#3c94a0', foil: { c: '#1c2440', flake: '#3cc478', density: 0.35 }, spark: { c: '#2c2c74', flake: '#7ce87c', density: 0.3 }, opal: '#d4d8d0', veil: '#3c6c58' } },
    { name: 'Gemini Rubies', finish: { body: { c: '#2c2060', clear: 0.2 }, glass: '#8c84c0', foil: { c: '#8c1c34', flake: '#ff7848', density: 0.35 }, spark: { c: '#c02838', flake: '#ffa060', density: 0.3 }, opal: '#f858a8', veil: '#544a84' } },
    { name: 'Infinity Loop', art: 'infinityloop', finish: { body: { c: '#1c1a5c', clear: 0.2 }, glass: '#5058a0', foil: { c: '#181450', flake: '#5c50f0', density: 0.35 }, spark: { c: '#3420a0', flake: '#8c80ff', density: 0.3 }, opal: '#3c78e4' } },
    { name: 'Phoenix Spell', art: 'phoenixspell', finish: { body: { c: '#f4405c', clear: 0.3 }, glass: '#f0a0a0', foil: { c: '#e88830', flake: '#ffe070', density: 0.35 }, opal: '#f49a34' } },
  ],
  // --- Jelly Key: A Big Toothed Life keycap series
  kf37f7bc6: [
    { name: 'Two Faces', finish: { body: '#48bcc4', gum: '#2c2c34', tooth: { c: '#b4ccd4', clear: 0.3 }, brace: metal('#d0a028'), patch: '#ff9ca0', stitch: '#24242a', nose: '#ffbc90', ear: '#ff9498' } },
    { name: 'Cheetah', art: 'cheetahlife', finish: { body: '#f0bc24', gum: '#26262e', tooth: '#2a2a32', brace: '#ece6da', wire: metal('#e0b840'), patch: '#e8e6e4', stitch: '#3a3c44', nose: '#e8b428', ear: '#ecd9a0', inside: '#e0a81c' } },
    { name: 'Nyanko', finish: { body: '#f2eeea', half: '#3c3432', gum: '#ff3c9c', tooth: { c: '#ffc8bc', clear: 0.3 }, brace: '#f47038', wire: '#d8342c', patch: '#ffb83c', nose: '#ffc0a0', ear: '#ff8c50' } },
    { name: 'Donut', art: 'donutlife', finish: { body: '#f47c90', half: '#4c2c28', gum: '#ff9c98', tooth: '#f0d0a0', brace: metal('#c49430'), patch: '#ffdcac', stitch: '#6ce0d8', nose: '#ffc49c', ear: '#583430' } },
    { name: 'Joyous Liquid', finish: { body: '#6c4cbc', gum: '#f060c8', tooth: { c: '#2c48b0', clear: 0.3 }, brace: '#f0b028', wire: '#e4d8f0', patch: '#7cccec', stitch: '#ffb84c', nose: '#ffa8cc', ear: '#4c3494' } },
  ],
  // --- Jelly Key: Poring Ghoul
  kc5bdd759: [
    { name: 'Fen fire / Cateye ball', finish: { body: { c: '#54c0c0', clear: 0.2 }, streak: '#b4ecdc', deep: '#3cacb2', iris: '#84cc2c', ray: '#f4f8f4', horn: { c: '#6cd0d0', clear: 0.3 }, paw: '#90dce0' } },
    { name: 'Lapis / Cateye ball', finish: { body: { c: '#6c54c8', clear: 0.2 }, streak: '#a890ec', deep: '#5444b4', iris: '#3454b4', ray: '#f2f4fa', horn: { c: '#8468cc', clear: 0.3 }, paw: { c: '#7438a8', flake: '#a070d0', density: 0.2 } } },
    { name: 'Bubble Gum / Cateye ball', finish: { body: { c: '#ec3c68', clear: 0.2 }, streak: '#ff7ca4', deep: '#dc2c56', iris: '#f0803c', ray: '#f8f0ec', horn: { c: '#f86088', clear: 0.3 }, paw: { c: '#ffa8bc', flake: '#ffd8e0', density: 0.2 } } },
    { name: 'Blobby / Cateye ball', finish: { body: { c: '#80cc30', clear: 0.2 }, streak: '#b8ec68', deep: '#6cbc26', iris: '#d8c81c', ray: '#f6f6ee', horn: { c: '#90d848', clear: 0.3 }, paw: { c: ['#f2ead0', '#d4c878'], mix: 'spots', scale: 2 } } },
    { name: 'Raven Pom / Cateye ball', finish: { body: { c: '#50587c', clear: 0.2 }, streak: '#9c90d8', deep: '#40466a', iris: '#5c4ca4', ray: '#f4f4fa', horn: { c: '#6c6898', clear: 0.3 }, paw: { c: '#b49cc8', flake: '#e4d4f0', density: 0.2 } } },
  ],
  // --- Jelly Key: Artifact series: Frozen Realms
  k14daf34a: [
    { name: 'Glacier (SA profile, Row 3)', finish: { body: '#a87c64', band: '#f4eee4', snow: '#eceae0', moss: '#68a04c', lake: '#1c74c8', pool: '#44b4ec', ridge: '#8c8474' } },
    { name: 'Magenta Hillside (SA profile, Row 3)', finish: { body: '#a87c6c', band: '#f4ece4', snow: '#eee6e0', moss: '#c01c50', lake: '#c42458', pool: '#4c60bc', ridge: '#5c4448' } },
    { name: 'Extraordinary Autumn (Cherry profile)', finish: { body: '#946450', band: '#f8f0e4', snow: '#c8c028', moss: '#d8341c', lake: '#e04428', pool: { c: '#14a498', flake: '#6cf0c0', density: 0.2 }, ridge: '#8c3c1c' } },
    { name: 'Warm Glacier (SA profile, Row 1)', finish: { body: '#a48478', band: '#f6f0ea', snow: '#efe6e4', moss: '#6ca83c', lake: '#e8e0e0', pool: { c: ['#ffa85c', '#ff6c84'], mix: 'fade', axis: 'z' }, ridge: '#4c5860' } },
    { name: 'Pastel Lichen (SA profile, Row 3)', finish: { body: '#b88c7c', band: '#f4e6de', snow: '#ece4e0', moss: '#6474c4', lake: '#5c60d0', pool: { c: ['#4c9cec', '#b070ec'], mix: 'bands', axis: 'z' }, ridge: '#5c5460' } },
  ],

  // --- Jelly Key: Retro TV series: Fly to the moon
  k32de06a3: [
    { name: 'Velvet / Flag on', art: 'moonflag', finish: { body: '#c04858', trim: '#f4f2f0', vent: '#4c141c' } },
    { name: 'Dark Mink / Full Moon', art: 'moonfull', finish: { body: '#8ce0d8', trim: '#f4f2f0', vent: '#20605c' } },
    { name: 'Charcoal / Into the Universe', finish: { body: '#404046', trim: '#f2f1f0', vent: '#121216', glass: { c: '#22222c', flake: '#b4c0d8', density: 0.2, matte: true } } },
    { name: 'Smoky / Flag on', art: 'moonflag', finish: { body: '#c8c8c8', trim: '#f6f5f3', vent: '#58585c' } },
    { name: 'Velvet / Full Moon', art: 'moonfull', finish: { body: '#c04858', trim: '#f4f2f0', vent: '#4c141c' } },
  ],
  // --- Jelly Key: Retro TV series: Life on planets
  kf3e415bb: [
    { name: 'RBY Monitor / First Visitor / 1u keycaps', art: 'planetvisit', finish: { body: clear('#ece4d4', 0.3), hood: '#efebe2', rear: '#d83424', block: '#f0c838', base: '#1c50b8', bar: '#d8402c', ear: '#f0cc58' } },
    { name: 'Carrot Showtube / First Visitor / 1u keycaps', art: 'planetvisit', finish: { body: clear('#f4c8a8', 0.3), hood: '#7cc8e0', rear: '#f0702c', block: '#2c2c34', base: '#f0682c', bar: '#64b4cc', ear: '#e88478', seam: '#f89c5c' } },
    { name: 'Cerulean Telemachine / First Visitor / 1u keycaps', art: 'planetvisit', finish: { body: clear('#d8ecdc', 0.3), hood: '#1c90e0', rear: '#28a0c8', block: '#f0cc48', base: '#dcecdc', bar: '#2c5cb0', ear: '#d8ecec', seam: '#d4ec90' } },
    { name: 'Viola Sororia Box / First Visitor / 1u keycaps', art: 'planetvisit', finish: { body: clear('#b08cc4', 0.3), hood: '#44349c', rear: '#6c3494', block: '#2c84a8', base: '#382c80', bar: '#d83c74', ear: '#7888d8', seam: '#e84470' } },
    { name: 'Reddish Telebox / First Visitor / 1u keycaps', art: 'planetvisit', finish: { body: clear('#f0d8d4', 0.3), hood: '#dc3020', rear: '#d43c30', block: '#f0ece8', base: '#f2e8e4', bar: '#5c4c54', ear: '#6c7484' } },
  ],
  // --- Jelly Key: Year of the Dragon
  kb0d55f59: [
    { name: 'Emerald Enchanter', art: 'elderbeard', finish: { body: '#f0ecea', stripe: '#3ca82c', roof: '#44a428', plate: '#f0ecec', horn: '#5c7c2c', tip: metal('#c4c8cc'), tuft: '#2cb834', ring: '#2ca838', star: metal('#e8c45c'), cuff: '#f0ecec', mark: '#48b02c', knot: '#1c6ca0', orb: metal('#c07c30') } },
    { name: 'Crimson Champion', art: 'elderbeard', finish: { body: '#8c1c1c', stripe: '#ece8e6', roof: '#a81c20', plate: '#a01c20', horn: '#c4c8cc', tip: '#e02c2c', tuft: metal('#c88c3c'), ring: '#ecc044', star: '#d83030', cuff: '#9c1c20', mark: '#e8702c', knot: metal('#d8a040'), orb: '#1c1a24' } },
    { name: 'Azure Admiral', art: 'elderbeard', finish: { body: '#eceef0', stripe: '#38a4c4', roof: '#e8ecf0', plate: '#2888d0', horn: metal('#c4c8cc'), tip: '#2848b8', tuft: '#2c9c94', ring: '#38a8bc', star: metal('#e0a850'), cuff: metal('#b0b4bc'), mark: '#30a0c0', knot: metal('#d8c4b8'), orb: '#1c3c9c', stud: '#38a4b8' } },
    { name: 'Golden Governor', art: 'elderbeard', finish: { body: '#f4f0e8', stripe: '#f0c43c', roof: '#f0cc1c', plate: '#f4f0ee', horn: metal('#c88848'), tip: metal('#c07840'), tuft: '#5cac34', ring: '#a0c040', star: metal('#e0a45c'), cuff: '#f4f0ee', mark: '#f0cc20', knot: '#1c8444', orb: '#e8b41c', tooth: '#f0a040', stud: metal('#c89470') } },
    { name: 'Copper Clown', art: 'elderbeard', finish: { body: '#a86040', stripe: '#7c4028', roof: '#a4603c', plate: '#a85c3c', horn: '#7c3424', tip: metal('#e0a43c'), tuft: metal('#b0b0b4'), ring: '#4c4444', star: metal('#dcdcdc'), cuff: '#8c4c34', mark: '#e8a424', knot: '#5c34a0', orb: '#f09420', stud: metal('#b4aca4') } },
    { name: 'Silver Sage', art: 'elderbeard', finish: { body: '#ece0d0', stripe: '#c8a868', roof: '#e0d8c4', plate: '#d8cdbc', stud: '#8c8c90', horn: '#a8a8ac', tip: '#d0d0d4', tuft: '#c8b078', skin: '#f0b498', ring: '#c8a058', star: '#8c8c94', cuff: '#dcd4cc', mark: '#c83c34', knot: '#8c2024', orb: '#1c1a1e' } },
  ],
  // --- Jelly Key: Cans Craft
  k3b450e09: [
    { name: 'Kola Kola', art: 'cankola', finish: { body: '#d8141c', rim: '#d8dadc', lid: metal('#c4c8ce') } },
    { name: 'Popsi Zero', art: 'canpopsi', finish: { body: '#1c50b8', rim: '#d8dadc', lid: metal('#c4c8ce') } },
    { name: 'Beast', art: 'canbeast', finish: { body: '#2a2c38', rim: '#d8dadc', lid: metal('#c4c8ce') } },
    { name: 'Fruita Orange', art: 'canfruita', finish: { body: '#f47c20', rim: '#d0d2d4', lid: metal('#c4c8ce') } },
    { name: 'Spirit Lime', art: 'canspirit', finish: { body: '#1c9c34', rim: '#e8eaea', lid: metal('#c4c8ce') } },
  ],
  // --- EzKeys: KyBook
  ka8774c93: [
    { name: 'Space', art: 'kyspace', finish: { body: flaked('#2c3444', '#4c8c98', 0.12), page: '#e4e0d4', head: '#80848e', inner: { c: ['#e03434', '#f0c830'], mix: 'split' }, paw: { c: ['#f0c420', '#d82c30'], mix: 'split' }, pad: '#8a8e96', banner: '#8a8e98', word: '#343844', clasp: '#efe8d4' } },
    { name: 'Dia de Muertos', art: 'kymuertos', finish: { body: '#232226', page: '#f0eeea', head: '#f4f2ee', inner: '#7040b4', paw: '#f2f0ec', pad: '#6c3cb0', banner: '#f4f0ea', word: '#f0c420', clasp: '#efece6' } },
    { name: 'Black Pink', art: 'kypink', finish: { body: '#2a282c', page: '#f07c9c', head: '#f4809c', inner: '#2a282c', paw: '#f4809c', pad: '#262428', banner: '#f4809c', word: '#2a282c', clasp: '#f4809c', glass: '#1a181c' } },
    { name: 'Galaxy', finish: { body: '#8cb0c4', page: '#2a2830', head: '#26242a', inner: flaked('#8c3cb0', '#f07cc8', 0.4), paw: flaked('#3c2c5c', '#c84cb4', 0.35), pad: '#26242a', banner: flaked('#3c2c5c', '#c84cb4', 0.35), word: '#1c1a20', clasp: '#c89cc8', glass: flaked('#b03ca4', '#6ca4f0', 0.45) } },
    { name: 'Terror', art: 'kyterror', finish: { body: '#7c3cc4', page: '#d8d0e0', head: '#8cd83c', inner: '#7c3cc4', paw: '#8cd83c', pad: '#8044c8', banner: '#8cd83c', word: '#7c3cc4', clasp: '#9054cc', glass: '#d8ccd8' } },
  ],
  // --- Keycat: Tony
  kfa244acf: [
    { name: 'Xmas', finish: { hair: '#26242a', brow: '#26242a', body: '#1c8c5c', ear: '#d42c34', suit: '#c42430', tie: '#c42430' } },
    { name: 'Mizu', finish: { body: '#8cd0dc', ear: '#24407c', hair: '#24407c', brow: '#24407c', suit: '#2c4878', tie: '#34508c', eye: '#24305c' } },
    { name: 'Carbon', finish: { hair: '#2a2628', brow: '#2a2628', body: '#f47c1c', ear: '#34343a', suit: '#302e34', tie: '#f08424' } },
    { name: 'Taro', finish: { body: '#a48cd0', ear: '#3c3850', hair: '#f0c038', brow: '#e8b434', suit: '#484460', tie: '#30b4b0', skin: '#f0c8c4' } },
    { name: 'White Rainbow', finish: { body: { c: ['#2c50b8', '#3c9c44', '#f4d024', '#f89428'], mix: 'fade', axis: 'z' }, ear: '#d82c3c', hair: '#f4c42c', brow: '#26242c', suit: '#c84cb0', tie: '#c84cb0', collar: '#f4eef4' } },
  ],

  // --- Jelly Key: Retro TV series: First Frame
  k1c174ef2: [
    { name: '1u / Violet Neon / Milk way greetings V4', art: 'tvhellocolor', finish: { body: clear(['#4038c0', '#5048d0', '#3454d8'], 0.4), shell: clear('#cdd2e2', 0.5), base: clear(['#5a3cb8', '#4838a8'], 0.4), works: '#f4b41c', flower: '#f0641c', slot: '#7a58c4', knob: '#9c5cd0', bezel: '#9a9ca0', screen: '#f4f4f0' } },
    { name: '1u / Ivory Classic / From the other side V4', art: 'tvhelloink', finish: { body: '#f4deaa', shell: clear('#d4d6e0', 0.5), base: clear('#f0d8b0', 0.3), works: '#e8a058', flower: '#3c9058', slot: '#b49aa4', knob: '#f07838', bezel: '#6c6e74', screen: '#f4f4f0' } },
    { name: '1u / Cocoa Ocean / HAL Eye', art: 'tvhal', finish: { body: clear(['#a8b0b4', '#c4c8ca'], 0.5), shell: clear('#cdd4da', 0.5), base: clear(['#3c3a40', '#4c4644'], 0.3), works: '#b87440', flower: '#8cccd8', slot: '#a0683c', knob: '#b0845c', bezel: '#14161a', screen: flaked('#0c1c22', '#48c8d4', 0.35) } },
    { name: '1u / Amber Blaze / I am great V4', art: 'tvgreat', finish: { body: clear(['#f07c20', '#ec6818', '#f49430'], 0.4), shell: clear('#dccfd2', 0.5), base: clear(['#e04c1c', '#d83c18'], 0.4), works: '#f8b428', flower: '#f06038', slot: '#b8241c', knob: '#8cd41c', bezel: '#12141a', screen: '#0c1624' } },
    { name: '1u / Circuit Green / Error 404', art: 'tverror', finish: { body: clear(['#b8c48c', '#c8d0b0', '#a8c060'], 0.5), shell: clear('#d0d8d2', 0.5), base: clear(['#58b030', '#7cc838'], 0.4), works: '#f0901c', flower: '#38b04c', slot: '#c8e07c', knob: '#b8bc34', bezel: '#14161a', screen: '#8cd81c' } },
  ],
  // --- Jelly Key: Tiger Cubs
  k44303092: [
    { name: 'Indochinese Librarian', art: 'cubswallet', finish: { body: '#f47a18', cheek: '#f6f1e6', item: '#1cacd8', foot: '#f4a0b4' } },
    { name: 'Cub of Wealth', art: 'cubswallet', finish: { body: flaked('#b8882c', '#f4dc80', 0.35), cheek: flaked('#c09434', '#f8e498', 0.35), stripe: '#c0b0cc', nose: '#e87c84', item: '#1cacd8', foot: '#e88c94' } },
    { name: 'Siberian Cubinfluencer', art: 'cubsphone', finish: { body: '#f47a18', cheek: '#f6f1e6', item: '#1cb4b4', foot: '#f47a18' } },
    { name: 'Bleached Bookkeeping Tiger', art: 'cubswallet', finish: { body: '#eceaf2', cheek: '#f8f6f8', eye: '#2484dc', item: '#1cacd8', foot: '#f08ca0' } },
    { name: 'GenZ White Cub', art: 'cubsphone', finish: { body: '#eceaf2', cheek: '#f8f6f8', eye: '#2484dc', item: '#1cb4b4', foot: '#eceaf2' } },
  ],
  // --- Jelly Key: Zen Pond
  k8fddeea0: [
    { name: 'Midori Tancho', finish: { body: clear(['#3cb41c', '#54c428', '#8cc820'], 0.7), deep: clear('#2c9418', 0.6), weed: '#b8e498', pad: '#9cdc6c', fish: '#f0ece2', crown: '#e42418' } },
    { name: 'Pinkuno Tancho', finish: { body: { c: ['#f098bc', '#f4acc8', '#b4c84c'], mix: 'fade', axis: 'z', clear: 0.7 }, deep: { c: ['#e07ca8', '#e488b0', '#94ac34'], mix: 'fade', axis: 'z', clear: 0.6 }, weed: '#d8e8a8', pad: '#dce478', fish: '#f0ece2', crown: '#e42418' } },
    { name: 'Aoi Tancho', finish: { body: clear(['#18a4b4', '#20b4c0', '#20ac8c'], 0.7), deep: clear('#108098', 0.6), weed: '#c8ecd4', pad: '#d8ece0', fish: '#f0ece2', crown: '#dc3428' } },
    { name: 'Midori Taisho', finish: { body: clear(['#18b45c', '#24c468', '#1ca850'], 0.7), deep: clear('#109048', 0.6), weed: '#a4e8c0', pad: '#c4f0d4', fish: '#f0ece2', crown: '#e42c1c', patch: '#e42c1c', ink: '#1c1a1e' } },
    { name: 'Aoi Kohaku', finish: { body: clear(['#28b4d0', '#38c4d8', '#30b0c0'], 0.7), deep: clear('#1c98b8', 0.6), weed: marble('#c8ecec', '#c4dc50'), pad: '#e4f4ec', fish: '#f4efe6', patch: '#e04c30', ink: '#e04c30' } },
  ],
  // --- Dwarf Factory: The Happy Hippo
  ke7186cad: [
    { name: 'DOM Cyberpunk', finish: { body: marble('#64406c', '#7c4468', '#5c4478'), floor: '#a44470', hippo: '#20b8cc', spot: '#e8307c', eye: '#f09820', boat: '#6c3c74', hold: '#3c2048', coral: '#3450b4', reef: '#f06028' } },
    { name: 'DOM Savana', finish: { body: marble('#5c9440', '#6ca048', '#4c8438'), floor: '#a0c054', hippo: '#f4b030', spot: '#f0641c', eye: '#f8e488', boat: '#d85c20', hold: '#7c2c14', coral: '#c8601c', reef: '#f4a01c' } },
    { name: 'DOM Coral', finish: { body: marble('#1c6c94', '#2478a0'), floor: '#38b4ac', hippo: '#f08c88', spot: '#20a4ac', eye: '#f0d070', boat: '#e83c40', hold: '#981c30', coral: '#e85c38', reef: '#f07c44' } },
    { name: 'DOM Basik', finish: { body: marble('#8c6c48', '#7c5c3c', '#9c7c50'), floor: '#b89c68', hippo: '#4c3c3c', spot: '#4c3c3c', eye: '#c4a040', boat: '#7c5820', hold: '#33240f', coral: '#9c8c2c', reef: '#b8a834' } },
    { name: 'DOM Murray', art: 'happyhippowraps', finish: { body: marble('#4c5438', '#586040', '#444a34'), floor: '#74804c', hippo: '#8c9430', spot: '#8c9430', eye: '#c8b848', boat: '#d8501c', hold: '#4c1c10', coral: marble('#c8a024', '#8c8c28'), reef: '#c0dc68' } },
  ],
  // --- Dwarf Factory: Viking Novelty
  k603b078a: [
    { name: 'Copper Horned Helm', art: 'vikingnovhelm', finish: { body: { c: ['#b08070', '#bc8870'], mix: 'spots', scale: 2, matte: true }, top: { c: '#a4583c', flake: '#c47c58', density: 0.3, matte: true } } },
    { name: 'Metal Black Battleworn Sword', art: 'vikingnovswords', finish: { body: { c: '#54555c', flake: '#8c8e96', density: 0.2, matte: true }, top: { c: '#56575c', flake: '#a09ea0', density: 0.4, matte: true } } },
    { name: 'Copper Mithril Axe', art: 'vikingnovaxe', finish: { body: { c: ['#b08070', '#bc8870'], mix: 'spots', scale: 2, matte: true }, top: { c: '#a4583c', flake: '#c47c58', density: 0.3, matte: true } } },
    { name: 'Metal Black Wooden Shield', art: 'vikingnovshield', finish: { body: { c: '#54555c', flake: '#8c8e96', density: 0.2, matte: true }, top: { c: '#56575c', flake: '#a09ea0', density: 0.4, matte: true } } },
    { name: 'Copper Battle Hammer', art: 'vikingnovhammer', finish: { body: { c: ['#b08070', '#bc8870'], mix: 'spots', scale: 2, matte: true }, top: { c: '#a4583c', flake: '#c47c58', density: 0.3, matte: true } } },
  ],
  // --- Dwarf Factory: The Seacrets
  k5897386: [
    { name: 'Jasper Mermaid', finish: { body: marble('#6c4a3c', '#54443e'), plank: '#a05c34', pipe: { c: '#c04430', matte: true }, eye: { c: '#e02430', clear: 0.9 }, weed: '#5ca84c', sea: '#2c8464', tail: '#f47424', fin: '#f4a850', hair: '#5c3024', reef: '#d8a424' } },
    { name: 'Herbie Mermaid', finish: { body: marble('#64503c', '#4c443c'), plank: '#9c6c34', pipe: { c: '#a07038', matte: true }, eye: { c: '#44d42c', clear: 0.9 }, weed: '#f08c1c', sea: '#1c8c94', tail: '#24a868', fin: '#94d8bc', hair: '#e84440', reef: '#ec981c' } },
    { name: 'Dreamie Mermaid', finish: { body: marble('#4c4c6c', '#346884'), plank: '#8c5038', pipe: { c: '#7458a4', matte: true }, eye: { c: '#c828a4', clear: 0.9 }, weed: '#3cc8b8', sea: '#285c9c', tail: '#8ca0dc', fin: '#c0a8dc', hair: '#8ce0dc', reef: '#e0546c' } },
    { name: 'Honey Mermaid', finish: { body: marble('#5c4c44', '#34586c'), plank: '#8c5834', pipe: { c: '#2c88ac', matte: true }, eye: { c: '#f08c1c', clear: 0.9 }, weed: '#4cb04c', sea: '#1c74a4', tail: '#f8c81c', fin: '#f8dc6c', hair: '#f8e4a0', reef: '#58ac34' } },
    { name: 'Kana Mermaid', finish: { body: marble('#5c4c40', '#48423c'), plank: '#84604c', pipe: { c: '#7c6450', matte: true }, eye: { c: '#d89c54', clear: 0.9 }, weed: '#4c9c3c', sea: '#1c946c', tail: '#d8b488', fin: '#ecdcc0', hair: '#f0dcb4', reef: '#b8a434' } },
  ],
  // --- Dwarf Factory: The Astrovert
  k9a199686: [
    { name: 'Comet Coral Galactic Sea', art: 'astrosea', finish: { body: '#f0562c', cross: '#26262a', badge: '#f0562c', strap: '#54565e', scene: '#1c6480' } },
    { name: 'Lunar Crimson Galactic Sea', art: 'astroseared', finish: { body: '#e8e8ea', cross: '#d8202c', badge: '#d4d6da', strap: '#54565e', scene: '#4c2024' } },
    { name: 'Nebula Pink Galactic Sea', art: 'astroseapink', finish: { body: '#dc3c94', cross: '#2ca8d4', badge: '#d85ca4', strap: '#6c6884', scene: '#4038a0' } },
    { name: 'Comet Coral Dupey Stuff', art: 'astrojungle', finish: { body: '#f0562c', cross: '#26262a', badge: '#f0562c', strap: '#54565e', scene: '#38b03c' } },
    { name: 'Nebula Pink Dupey Stuff', art: 'astrojunglepink', finish: { body: '#dc3c94', cross: '#2ca8d4', badge: '#d85ca4', strap: '#6c6884', scene: '#2c88c8' } },
  ],

  // --- Dwarf Factory: The Primal Mecha
  k31f65295: [
    { name: 'Commander Mc.Voyager X', finish: { body: '#4c4048', bumper: '#e4202c', stripe: '#a82834', pipe: '#b0283c', rig: '#5c5458', wire: '#d8c4bc', head: '#ecebec', snout: { c: '#e02c24', clear: 0.3 }, jaw: '#e4e2e4', joint: '#ec4030', mark: '#ffffff', tooth: '#d83c34' } },
    { name: 'Sentry Mc.Voyager X', finish: { body: '#38383e', bumper: '#f4cc1c', stripe: '#2cb0bc', pipe: { c: '#d0b82c', clear: 0.3 }, rig: '#54545c', wire: '#e4a424', head: '#1ca8cc', snout: { c: '#1c98bc', clear: 0.3 }, jaw: '#24b0cc', joint: '#f0ac24', mark: '#f0f4f0' } },
    { name: 'Aqua Kunzite Mc.Voyager X', finish: { body: '#2c98a4', bumper: '#f82c70', stripe: '#24a4b0', pipe: { c: '#2c9cb0', clear: 0.3 }, rig: '#4c4e58', wire: '#34a8b8', head: '#f4508c', snout: { c: '#e8605c', clear: 0.3 }, jaw: '#f05c94', joint: '#30b4cc', mark: '#f4f0f4', tooth: '#e83c7c' } },
    { name: 'Goblin Mc.Voyager X', finish: { body: '#44403e', bumper: '#74bc3c', stripe: '#5c5450', pipe: { c: '#4c9c34', clear: 0.3 }, rig: '#54504e', wire: '#c8bca4', head: '#74b868', snout: { c: '#5c9c64', clear: 0.3 }, jaw: '#ccd0c8', joint: '#54b83c', mark: '#f0f4ec', tooth: '#7cc83c' } },
    { name: 'Sundowner Mc.Voyager X', finish: { body: '#40383c', bumper: '#f04424', stripe: '#6c3c38', pipe: { c: '#d83c24', clear: 0.3 }, rig: '#544c50', wire: '#d8b088', head: '#f8842c', snout: { c: '#c8842c', clear: 0.3 }, jaw: '#f88c34', joint: '#3cc0b8', mark: '#f8f0e4', tooth: '#e85424' } },
  ],
  // --- Dwarf Factory: Albert XI
  k901812bf: [
    { name: 'Colossus Astronaut', finish: { body: flaked('#34343a', '#a8a8b4', 0.05), plate: flaked('#45454c', '#b0b0bc', 0.05), trim: '#c8783c', lamp: '#8a5a3c', lamp2: '#6c4a38', button: '#e08838', face: flaked('#6c6e82', '#ccccdc', 0.14), brow: '#3c3c48', hollow: '#101014' } },
    { name: 'Cyberpunk Astronaut', finish: { body: '#2a3050', plate: '#34406c', trim: '#e8203c', lamp: '#3c94b8', lamp2: '#2c84a8', button: '#e8243c', face: { c: ['#a85838', '#c05038', '#e8242c'], mix: 'fade', axis: 'x' }, brow: '#9c4c34' } },
    { name: 'SpaceWrecker Astronaut', finish: { body: '#24505c', plate: '#2c8098', trim: '#e04c34', lamp: '#f0a424', lamp2: '#e04a2c', button: '#e8542c', face: { c: ['#e8602c', '#e8a43c', '#e0a844', '#e8642c'], mix: 'fade', axis: 'x' }, brow: '#c88438' } },
    { name: 'Terra Trooper Astronaut', finish: { body: '#2c2e2c', plate: '#587c48', trim: '#54403c', lamp: '#7ca048', lamp2: '#a0744c', button: '#26282a', face: '#b0604c', brow: '#7c3c30' } },
    { name: 'Magma Astronaut', finish: { body: '#38383c', plate: '#e4502c', trim: '#4c4a4c', lamp: '#e88830', lamp2: '#f09c34', button: '#3c3c40', face: '#d47c3c', brow: '#a85424' } },
  ],
  // --- Dwarf Factory: The Heist
  k3a5029c0: [
    { name: 'Tribal Squad The Knuckles', art: 'heiststripes', finish: { body: '#3c4254', strap: '#4a5064', board: '#cc4c4c', rim: '#983440', boardeye: '#c8a48c', boardnose: '#f0b8a0', dash: '#3cacb8', face: '#f0d8c0', mask: '#7c7c7c', snout: '#f4ece0', nose: '#6c2430', collar: '#c04450', patch: '#e89c80' } },
    { name: 'FreeSky Squad The Knuckles', finish: { body: '#28647c', strap: '#40b4c8', board: '#44b0c0', rim: '#1f7488', boardeye: '#d4d0cc', boardnose: '#a4dce4', dash: '#f08c3c', face: '#f4efe8', mask: '#ec7034', snout: '#f8f4ee', nose: '#6c2830', collar: '#2c8498', patch: '#f0a868' } },
    { name: 'BornPink Squad The Knuckles', finish: { body: '#e88c94', strap: '#f0a8a8', board: '#ecb8b4', rim: '#d8606c', boardeye: '#f0dcd4', boardnose: '#e04c58', dash: '#dc4854', face: '#f8d4c8', mask: '#e86450', snout: '#ec6458', nose: '#c82438', pupil: '#5c2830', collar: '#f4dcd8', patch: '#f8ecdc' } },
    { name: 'Midnight Squad The Knuckles', art: 'heistlick', finish: { body: '#42424e', strap: '#54545f', board: '#9c948e', rim: '#4a4a54', boardeye: '#d42430', boardnose: '#4c4c58', dash: '#b0a8a4', face: '#ecebf2', mask: '#6e6c70', snout: '#44444e', nose: '#2c2c34', collar: '#3a3a44', patch: '#b8b8be' } },
    { name: 'Tribal Squad T-Bone', art: 'heistcow', finish: { body: '#3c4254', strap: '#4a5064', board: '#c0ac90', rim: '#2c6c3c', boardeye: '#f0b428', boardnose: '#5ca074', dash: '#ec6434', face: '#f0dcc4', mask: '#6c5a58', snout: '#f09c90', nose: '#7c2c34', pupil: '#2c2024', collar: '#3c7444', patch: '#5ca45c', bill: '#d8dce0', leaf: '#e85428', plank: '#7c4430' } },
    { name: 'Tribal Squad Triple Q', art: 'heiststripes', finish: { body: '#3c4254', strap: '#4a5064', board: '#dc7c30', rim: '#c8642c', boardeye: '#34b8b8', boardnose: '#f4a478', dash: '#c43040', face: '#f4dcc8', mask: '#6c6c70', eye: '#f4f2ee', pupil: '#2c2024', snout: '#f49038', bill: '#f49038', nose: '#c86c28', collar: '#2ca4a4', patch: '#f4dcc8', leaf: '#2ca4a4' } },
    { name: 'Midnight Squad Triple Q', art: 'heistlick', finish: { body: '#42424e', strap: '#54545f', board: '#a09a98', rim: '#6c6a70', boardeye: '#d42430', boardnose: '#8c909c', dash: '#c02c34', face: '#ecebf2', mask: '#3c3c44', eye: '#f1efec', pupil: '#2c2c34', snout: '#4c505c', bill: '#4c505c', nose: '#2c2c34', collar: '#3a3a44', patch: '#ecebf2', leaf: '#5c5c66' } },
    { name: 'Midnight Squad T-Bone', art: 'heistlick', finish: { body: '#42424e', strap: '#54545f', board: '#a09a98', rim: '#50505a', boardeye: '#d42430', boardnose: '#4c4c58', dash: '#c02c34', face: '#ecebf2', mask: '#3c3c44', eye: '#f1efec', pupil: '#2c2c34', snout: '#3c3e48', bill: '#d8dce0', nose: '#1c1c22', collar: '#3a3a44', patch: '#ecebf2', leaf: '#5c5c66', plank: '#4c4c56' } },
  ],
  // --- Dwarf Factory: S’Weed
  kb0f3afc0: [
    { name: 'DOM Monstera', finish: { body: '#a8783c', rim: '#e4d8b4', rope: '#9c5c34', tag: '#ecdcc8', leaf: '#58c040', low: '#34903c', rib: '#c0f084', bloom: '#e8402c', bloom2: '#f07c34', seed: '#3c74c0', dark: '#1c4024' } },
    { name: 'DOM Vieria', finish: { bug: '#e42c28', body: '#a87034', rim: '#ecdcb8', rope: '#a86c44', tag: '#e48030', leaf: '#48b84c', low: '#2c8c44', rib: '#d0f0a0', bloom: '#48b84c', bloom2: '#40ac48', seed: '#f4e0b0', heart: '#48b84c', dark: '#143c20' } },
    { name: 'DOM Fairy Monstera', finish: { body: '#2ca8c0', rim: '#d4e4dc', rope: '#ec8c8c', tag: '#ecc838', leaf: '#f4a81c', low: '#2c9cb0', rib: '#fcdc3c', bloom: '#e42c3c', bloom2: '#f4a09c', seed: '#f4d03c', dark: '#1c3c5c' } },
    { name: 'DOM Fairy Vieria', finish: { bug: '#e42c28', body: '#ec4824', rim: '#f0d0ac', rope: '#f0902c', tag: '#2cac94', leaf: '#34a4d8', low: '#2478bc', rib: '#b4e8ec', bloom: '#34a4d8', bloom2: '#3098cc', seed: '#f0b440', heart: '#34a4d8', dark: '#142c54' } },
    { name: 'DOM Fairy Paleo', finish: { body: '#b0a0dc', rim: '#dccce8', rope: '#4ca4d8', tag: '#e8a0b0', leaf: '#d05cb0', low: '#9444a4', rib: '#f4b0dc', bloom: '#ec5c84', bloom2: '#f484a0', seed: '#a8d05c', dark: '#30205c' } },
  ],
  // --- Dwarf Factory: Weapon Box
  kad9f6816: [
    { name: 'Desert 1u', finish: { body: '#b48858', zip: '#3c3a3c', slide: metal('#5c5c64'), gun: '#403e44', grip: '#7c5444', mag: '#bc7430', cloth: '#6c5048', bottle: '#3c3a3c', strap: '#6c4838', roll: '#6c6c68' } },
    { name: 'Guerrilla 1u', finish: { body: '#4c7048', zip: '#38383a', slide: metal('#5c5c64'), gun: '#403e44', grip: '#4c7450', mag: '#c4863c', cloth: '#c89c60', bottle: '#3a3a3c', strap: '#c08c54', roll: '#58605c' } },
    { name: 'Respawn 1u', finish: { body: '#4c4c56', zip: '#38383e', slide: '#f46c24', gun: '#34343a', grip: '#44444c', mag: '#50545c', cloth: '#f0602c', bottle: '#34343a', strap: '#f06824', roll: '#74746c' } },
    { name: 'Stealth 1u', finish: { body: '#4c4c58', zip: '#3a3a42', slide: metal('#54545e'), gun: '#38383e', grip: '#4c4648', mag: '#5c6070', cloth: '#5c5a5c', bottle: '#32323a', strap: '#686868', roll: '#5c5c60' } },
    { name: 'Respawn 2.75u', finish: { body: '#4c4c56', zip: '#38383e', slide: '#f46c24', gun: '#34343a', grip: '#f06a26', mag: '#50545c', cloth: '#f0602c', bottle: '#34343a', strap: '#f06824', roll: '#74746c' } },
    { name: 'Camo Guerrilla 2.75u', finish: { body: '#50545c', zip: '#34363a', slide: { c: ['#3c4440', '#5ca04c', '#2c6440', '#78b45c'], mix: 'marble', scale: 2.4 }, gun: '#383a3e', grip: { c: ['#5ca04c', '#2c6440'], mix: 'marble', scale: 2.4 }, mag: '#5c6468', cloth: '#6c7070', bottle: '#34363a', strap: '#7c8078', roll: '#5c6060' } },
  ],
  // --- Dwarf Factory: Ancient Judgment
  k2b1f83f8: [
    { name: 'Magma Core Undertow', finish: { body: { c: '#b8745c', clear: 0.5 }, rock: '#33262a', arm: '#ec7440', ridge: '#f0e4d8', sucker: '#f08430', head: '#f05c24', horn: '#f4ece4', web: '#f4a02c', gem: '#2c4c5c', eye: '#f8e060', ruin: '#5c5458', ember: '#e83c1c' } },
    { name: 'Blood Omen Undertow', finish: { body: { c: '#b08474', clear: 0.5 }, rock: '#242228', arm: '#7c7c88', ridge: '#e4e4e8', sucker: '#e42424', head: '#c0c2ca', horn: '#f2f2f4', web: '#e82c2c', gem: '#e01c2c', eye: '#f4341c', ruin: '#5c5c66', ember: '#ec2c24' } },
    { name: 'Violet Rebirth Undertow', finish: { body: { c: '#5c60b8', clear: 0.5 }, rock: '#1c2448', arm: '#2c44b0', ridge: '#7c54c8', sucker: '#54bc7c', head: '#58d06c', horn: '#7ce47c', web: '#f03c78', gem: '#e41c58', eye: '#f05838', ruin: '#5c6078', ember: '#f47c2c' } },
    { name: 'Arcane Aura Undertow', finish: { body: { c: '#c49cd4', clear: 0.5 }, rock: '#1c3444', arm: '#1c8ca4', ridge: '#5cccd4', sucker: '#ec4c98', head: '#54c4d0', horn: '#94e0e4', web: '#f03c94', gem: '#d8244c', eye: '#f0384c', ruin: '#50606c', ember: '#e82c94' } },
    { name: 'Noble Ash Undertow', finish: { body: { c: '#b88c78', clear: 0.5 }, rock: '#3a2c24', arm: '#c4a47c', ridge: '#f0e4d0', sucker: '#a4683c', head: '#ecdcc0', horn: '#f6eedc', web: '#c89454', gem: '#2cb0bc', eye: '#34b4bc', ruin: '#7c5c44', ember: '#3c8c84' } },
  ],
  // --- Dwarf Factory: Great Duckie
  k4f7dc40a: [
    { name: 'DOM Thalassa', art: 'duckiesea', finish: { body: '#1c4c80', rim: '#f0ece0', floor: '#1c4478', wall: '#4c98d0', tip: '#dcecf4', duck: '#f8d020', beak: '#f09428', prop: '#f4f0ec', prop2: '#e43c30' } },
    { name: 'DOM Noella', art: 'duckiegift', finish: { body: '#d03c34', rim: '#f0e8d8', floor: '#143c2c', wall: '#1c7444', tip: '#3ca05c', duck: '#f4c81c', beak: '#ec8424', hat: '#e03028', trim: '#f4f0ec', prop: '#f4f0ec', prop2: '#d83830' } },
    { name: 'DOM Keto', art: 'duckiesalmon', finish: { body: '#f49438', rim: '#f4d0a8', floor: '#5c8c30', wall: '#84b83c', tip: '#c4e070', duck: '#f8d01c', beak: '#f08c28', hat: '#f4f4f0', trim: '#44a0a4', prop: '#e85428', prop2: '#f07c38' } },
    { name: 'DOM Kamo', art: 'duckiewaves', finish: { body: '#3c7cb0', rim: '#f0ece0', floor: '#c08c34', wall: '#e8a838', tip: '#f8dc7c', duck: '#f8cc1c', beak: '#ec8424', hat: '#f4f4f0', trim: '#f8cc1c', coat: '#4888b8', prop: '#f4ece8', prop2: '#ec7ca0' } },
    { name: 'DOM Poppy', art: 'duckiecorn', finish: { body: '#f4eee4', rim: '#f0e4d4', floor: '#a8781c', wall: '#d8a42c', tip: '#f4d060', duck: '#2cb898', beak: '#f0a028', eye: '#e03c34', prop: '#e4ecec', prop2: '#e04c3c' } },
  ],
  // --- Dwarf Factory: Mystic Dragon v1
  k2a3dc848: [
    { name: 'DOM Devcry', finish: { body: { c: '#5c5458', clear: 0.4 }, rock: '#5c5452', river: { c: '#8c8684', clear: 0.4 }, deep: '#262226', ring: '#e8302c', scale: '#d4c8c4', spike: '#f2ece8', wing: '#8c7e7a', bone: '#f0e8e4' } },
    { name: 'DOM Ethanion', finish: { body: { c: '#c86c2c', clear: 0.4 }, rock: '#4c4444', river: { c: '#f07c1c', clear: 0.5 }, deep: '#581c18', ring: metal('#9c9088'), scale: '#f0a420', spike: '#f8d048', wing: '#d8681c', bone: '#f8cc3c', eye: '#40281c' } },
    { name: 'DOM Viola', finish: { body: { c: '#b03c74', clear: 0.4 }, rock: '#44588c', river: { c: '#d088ac', clear: 0.5 }, deep: '#24204c', ring: '#ec7030', scale: '#e83c60', spike: '#f8a0a4', wing: '#a42450', bone: '#f47c74', eye: '#3c2c60' } },
    { name: 'DOM Glacier', finish: { body: { c: '#5cb4cc', clear: 0.4 }, rock: '#a4b0bc', river: { c: '#e8f0f4', clear: 0.5 }, deep: '#1c4c64', ring: metal('#b8c0c8'), scale: '#2c78ac', spike: '#b8dce8', wing: '#34608c', bone: '#b0c8e4', eye: '#1c2c4c' } },
    { name: 'DOM Vinerious', finish: { body: { c: '#c8b0b4', clear: 0.4 }, rock: '#8c6c44', river: { c: '#7cb8dc', clear: 0.5 }, deep: '#2c281c', ring: '#e07c44', scale: '#6ca828', spike: '#f0dc3c', wing: '#2c8c38', bone: '#d8d840', eye: '#3c2c1c' } },
  ],

  // --- Dwarf Factory: Mystic Dragon v3
  kc433a964: [
    { name: 'DOM Igneus', finish: { body: marble('#5c6068', '#3c3e44', '#6c7078'), cave: '#3a1c18', dragon: '#b4301c', wing: '#dcb884', spike: '#ecc468' } },
    { name: 'DOM Caelum Illusion', finish: { body: marble('#b83460', '#8c2448', '#cc4c70'), cave: '#1c3c4c', dragon: '#2494c4', wing: '#dc9484', spike: '#ec8468' } },
    { name: 'DOM Thunderstrike', finish: { body: marble('#1c8494', '#14606c', '#30a0a8'), cave: '#1c2c20', dragon: '#1c78b0', wing: '#a8b040', spike: '#dcd44c' } },
    { name: 'DOM Poison Hazard', finish: { body: marble('#2c8038', '#1c5c28', '#48a04c'), cave: '#24182c', dragon: '#b03c98', wing: '#8cac4c', spike: '#e08cd0' } },
    { name: 'DOM Verdant', finish: { body: marble('#a05828', '#743c1c', '#bc7034'), cave: '#20281c', dragon: '#2ca04c', wing: '#c89c3c', spike: '#c4d84c' } },
  ],
  // --- Dwarf Factory: Terrarium v2
  k7c6fc089: [
    { name: 'DOM Aqualia', finish: { body: '#7450a8', grain: '#38205c', lotus: '#1c8c84', rose: '#ec9420', rosa: '#a83c74', rosb: '#2ca898', bush: '#4c9c50', bead: '#a4c470', vine: '#24a4b0', leaf: '#2c5c6c' } },
    { name: 'DOM Easter Dream', finish: { body: '#e48ca4', grain: '#7c3048', lotus: '#6ca4c4', rose: '#8878b0', rosa: '#c09ca4', rosb: '#a0c4ac', bush: '#c0709c', bead: '#80b8a0', vine: '#54b0a0', leaf: '#84ac90' } },
    { name: 'DOM Arduinna', finish: { body: '#bc8840', grain: '#543414', lotus: '#90a040', rose: '#dc6c30', rosa: '#3c8ca4', rosb: '#9c74b4', bush: '#c84830', bead: '#7c9c4c', vine: '#90bc54', leaf: '#3c8468' } },
    { name: 'DOM Garish Sun', finish: { body: '#a07050', grain: '#40241c', lotus: '#d8581c', rose: '#e08c20', rosa: '#5878b0', rosb: '#4ca48c', bush: '#7ca43c', bead: '#80609c', vine: '#6cb458', leaf: '#44805c' } },
    { name: 'SA Aqualia', finish: { body: '#7c58a0', grain: '#3c2458', lotus: '#2ca484', rose: '#f0a028', rosa: '#c4508c', rosb: '#40b4a4', bush: '#5cac40', bead: '#b0cc80', vine: '#2cb0bc', leaf: '#2c5c80' } },
  ],
  // --- Dwarf Factory: Miracle Islands
  k361c527d: [
    { name: 'DOM Kelfle', art: 'jewelbeetle', finish: { body: clear('#e8741c', 0.4), petal: '#f45434', stamen: '#f4a0c4', bug: '#24b0b8', bloom: '#e8602c' } },
    { name: 'DOM Felix', art: 'longhorn', finish: { body: clear('#1c98c4', 0.4), petal: '#ec3c74', stamen: '#f49cd0', bug: '#8cc43c', bloom: '#e43c7c' } },
    { name: 'DOM Konoe', art: 'spreadladybird', finish: { body: clear('#249c5c', 0.4), petal: '#2c9cdc', stamen: '#e87cc8', bug: '#f0a42c', head: '#2c2420', bloom: '#c04cb0' } },
    { name: 'DOM Crismish', art: 'bigspots', finish: { body: clear('#c42c6c', 0.4), petal: '#7c50b0', stamen: '#f0a430', bug: '#f48424', bloom: '#d05cb4' } },
    { name: 'DOM Occulus', art: 'snailshell', finish: { body: clear('#84c43c', 0.4), petal: '#f88430', stamen: '#fcb844', bug: '#7450a0', head: '#ec5c30', bloom: '#ec5830' } },
  ],
  // --- Dwarf Factory: Stardust
  k416083a3: [
    { name: 'Redshift (DOM)', finish: { body: marble('#c41c2c', '#9c1420', '#d42830'), sea: '#d41c24', ripple: '#f4743c' } },
    { name: 'Nebula Dream (DOM)', finish: { body: marble('#c8a0d0', '#a884c4', '#d8b8dc'), sea: fade('y', '#b898d4', '#8c9cd4', '#3c9ccc', '#2494c4'), ripple: '#e8d4ec', deck: '#24588c', boat: '#4c94bc' } },
    { name: 'Cosmerald (DOM)', finish: { body: marble('#1c9c74', '#148464', '#30b08c'), sea: '#1c9c90', ripple: '#80d4b8', boat: '#a87850', oar: '#b48c5c' } },
    { name: 'Sunflare (DOM)', finish: { body: marble('#ec7820', '#dc6018', '#f49438'), sea: '#ec7c1c', ripple: '#fcc068' } },
    { name: 'Dark Matter (DOM)', finish: { body: marble('#3c444c', '#8c98a4', '#2c3038'), sea: '#30343c', ripple: '#8c949c', gold: '#d0703c' } },
  ],
  // --- Dwarf Factory: Terrarium v1
  ke5669133: [
    { name: 'DOM Everspring Lotus', art: 'sprigpot', finish: { body: '#90a468', band: { c: '#a0b078', matte: true }, card: '#c09858', peg: '#4c3428', lotus: '#f89c3c', spiky: '#3c9454', pink: '#a04864', plump: '#4c9450', tall: '#7c6ca4', back: '#8ca03c', berry: '#c87c30' } },
    { name: 'DOM Raindrop Carnival', art: 'rainpot', finish: { body: '#3cc4d0', band: { c: '#a8bc94', matte: true }, card: '#5c3c2c', ink: '#e8dcb8', peg: '#946c50', lotus: '#c0301c', spiky: '#4c9c5c', pink: '#f08c3c', plump: '#80c49c', tall: '#d8b48c', back: '#c03c34', berry: '#b03c3c' } },
    { name: 'DOM Rainless Garden', art: 'gridpot', finish: { body: '#a88c74', band: { c: '#d4c094', matte: true }, card: '#a0703c', peg: '#4c3428', lotus: '#5cb0c0', spiky: '#3c8c54', pink: '#b87098', plump: '#f0845c', tall: '#dca03c', back: '#7c68ac', berry: '#c85c38' } },
    { name: 'SA Everspring Lotus', art: 'sprigpale', finish: { body: '#9cb074', band: { c: '#b0bc84', matte: true }, card: '#c8a064', peg: '#4c3428', lotus: '#fca444', spiky: '#449c5c', pink: '#a84c60', plump: '#5c9c40', tall: '#8c78a8', back: '#94a438', berry: '#e08c30' } },
    { name: 'SA Raindrop Carnival', art: 'rainpale', finish: { body: '#54ccd8', band: { c: '#b8c498', matte: true }, card: '#64402c', ink: '#e8dcb8', peg: '#9c7458', lotus: '#b83420', spiky: '#60b470', pink: '#e89048', plump: '#90cca4', tall: '#dcbc94', back: '#b44434', berry: '#c0504c' } },
  ],

  // --- Dwarf Factory: Vivarium
  k6465f2a9: [
    { name: 'Celeste Papillon (DOM)', art: 'vivariumceleste', finish: { body: marble('#7c4438', '#a83c30', '#5c3430'), glass: { c: '#1e1a1c', matte: true } } },
    { name: 'Marigold Papillon (DOM)', art: 'vivariummarigold', finish: { body: marble('#a86428', '#7c4c20', '#c08038'), glass: { c: '#1c1812', matte: true } } },
    { name: 'Celeste Libellule (DOM)', art: 'vivariumplum', finish: { body: marble('#7c4438', '#94443a', '#5c3430'), glass: { c: '#4a2030', matte: true } } },
    { name: 'Marigold Libellule (DOM)', art: 'vivariumpond', finish: { body: marble('#a86428', '#7c4c20', '#c08038'), glass: { c: '#1c3a2c', matte: true } } },
    { name: 'Celeste Scarabée (DOM)', art: 'vivariumruby', finish: { body: marble('#8c4038', '#a83434', '#5c3030'), glass: { c: '#3a1a26', matte: true } } },
  ],
  // --- Dwarf Factory: Apollo
  k8fcaf26e: [
    { name: 'SA Moon', finish: { body: '#2a2c30', vein: '#b8bec6', wall: '#24262a', glass: clear('#ccd6de', 0.4), leg: metal('#d8a83c') } },
    { name: 'SA Mars', finish: { body: '#30180c', vein: '#e8801c', wall: '#2c160c', glass: clear('#d8b8a4', 0.4), leg: metal('#dcb050') } },
    { name: 'SA Uranus', finish: { body: '#0c3a3c', vein: '#4cc49c', wall: '#0a2c28', glass: clear('#a8d4c8', 0.4), leg: metal('#e0b040') } },
    { name: 'SA Venus', finish: { body: '#3c1434', vein: { c: ['#a83c74', '#e0582c'], mix: 'marble' }, wall: '#24121c', glass: clear('#d4a8ac', 0.4), leg: metal('#d8a83c') } },
    { name: 'SA Neptune', finish: { body: flaked('#125478', '#f0dc8c', 0.3), vein: '#2c94bc', wall: '#0c2c58', glass: clear('#9cc4dc', 0.4), leg: metal('#e0bc58') } },
  ],
  // --- Dwarf Factory: Moondust
  kd292737d: [
    { name: 'DOM Luna', finish: { body: marble('#9698a0', '#c8cad0', '#7c7e88'), pit: '#1e1e22', vein: '#8c8478', helmet: '#f4f2ec', pack: '#e88c1c', suit: '#c04c20', pole: '#b43430', shovel: '#ece8e0', rim: '#c4c8d0' } },
    { name: 'DOM Sage', finish: { body: marble('#34acae', '#84d8d0', '#209498'), pit: '#0c2a2a', vein: '#2c9470', helmet: '#f4f2ec', pack: '#d4d8dc', suit: '#a8b0bc', pole: '#e88428', shovel: '#ecdcc0', rim: '#a4dcdc' } },
    { name: 'DOM Azura', finish: { body: marble('#2c84d0', '#70b8ec', '#1c64b8'), pit: '#0c1a34', vein: '#4c84c4', helmet: '#f4f2ec', pack: '#ec8c1c', suit: '#c4481c', pole: '#b43430', shovel: '#f0ece4', rim: '#9cc8f0' } },
    { name: 'DOM Lucid', finish: { body: marble('#a03c9c', '#d084cc', '#743070'), pit: '#241020', vein: '#d0502c', helmet: '#f4f2ec', pack: '#1c98a0', suit: '#1c808c', pole: '#d87030', shovel: '#f0e8dc', rim: '#dca8dc' } },
    { name: 'DOM Radiant', finish: { body: marble('#dc5c50', '#f4a498', '#c84030'), pit: '#28100c', vein: '#e0642c', helmet: '#f4f2ec', pack: { c: ['#c8c4bc', '#e8a43c'], mix: 'spots' }, suit: '#a49c98', pole: '#d89040', shovel: '#f0e4cc', rim: '#f4c0b4' } },
  ],
  // --- Dwarf Factory: Gnarly Drakon
  kcb3808d4: [
    { name: 'DOM Amado', finish: { body: '#4c3a34', stone: '#a4d4d4', thread: '#c87c34', drake: '#8c4018', ridge: '#e8a048', wing: '#f09c28', rib: '#6c3414', skull: '#c8c8cc', eye: '#d83c1c', bone: '#ece8e0' } },
    { name: 'DOM Cockle', finish: { body: '#a49c98', stone: '#d08058', thread: '#e0dcd8', drake: '#c06030', ridge: '#f0c480', wing: '#f0b058', rib: '#fae0ac', skull: '#e0bc74', eye: '#c83820', bone: '#f0ece4' } },
    { name: 'DOM Crambione', finish: { body: '#28484c', stone: '#b83864', thread: '#48a0a0', drake: '#b82c5c', ridge: '#48a49c', wing: '#f05ca8', rib: '#4cb4a8', skull: '#ece0c8', eye: '#c83828', bone: '#f0ece4' } },
    { name: 'DOM Leafty', finish: { body: '#4c3854', stone: '#8cbc48', thread: '#9468a4', drake: '#5c8c2c', ridge: '#d8d838', wing: '#38a05c', rib: '#c8dc3c', skull: '#b8b438', eye: '#2c5cb4', bone: '#f0ece4' } },
    { name: 'DOM Spyro', finish: { body: '#3c3c2c', stone: '#e8bc38', thread: '#3c9c4c', drake: '#8c6c2c', ridge: '#f0d484', wing: '#b06cc4', rib: '#f0c838', skull: '#dcb038', eye: '#c03c20', bone: '#f0ece4' } },
  ],
  // --- Dwarf Factory: Fluffy Unicorn
  ka43343c0: [
    { name: 'DOM Twilight Sparkle', finish: { glass: clear('#f8fafb', 0.7), body: { c: ['#9094d0', '#a4a8dc'], clear: 0.3, flake: '#fbeef4', density: 0.05 }, cloud: { c: '#6cb0e4', clear: 0.3, flake: '#fbf4e4', density: 0.06 }, mist: '#bcc0dc', pony: '#c088d0', belly: '#8848a8', mane: '#2ca4c4', curl: '#b42458', lock: '#e47cb0', tail: '#2474c8', streak: '#8cc4ec', horn: '#2c7cc8', cheek: '#8c40b0' } },
    { name: 'DOM Lime Sorbet', finish: { glass: clear('#f8fafb', 0.7), body: { c: ['#24a880', '#3cb890'], clear: 0.3, flake: '#fbeef4', density: 0.05 }, cloud: { c: '#a4dc6c', clear: 0.3, flake: '#fbf4e4', density: 0.06 }, mist: '#a4d4a8', pony: '#e4ece4', belly: '#c4d8cc', mane: '#f09c3c', curl: '#a48cd8', lock: '#f49cbc', tail: '#c4dc58', streak: '#f0883c', horn: '#d8a040', cheek: '#f48ca4' } },
    { name: 'DOM Minty Marshmallow', finish: { glass: clear('#f8fafb', 0.7), body: { c: ['#a8d43c', '#bce058'], clear: 0.3, flake: '#fbeef4', density: 0.05 }, cloud: { c: '#f0d848', clear: 0.3, flake: '#fbf4e4', density: 0.06 }, mist: '#dcdc9c', pony: '#a8dc4c', belly: '#1ca05c', mane: '#f0a030', curl: '#2cb478', lock: '#24a868', tail: '#2ca888', streak: '#f0c44c', horn: '#ec9c30', cheek: '#30b468' } },
    { name: 'DOM Spicy Pumpkin', finish: { glass: clear('#f8fafb', 0.7), body: { c: ['#f0a01c', '#f4b038'], clear: 0.3, flake: '#fbeef4', density: 0.05 }, cloud: { c: '#94d8c4', clear: 0.3, flake: '#fbf4e4', density: 0.06 }, mist: '#ecc8a4', pony: '#f89c28', belly: '#ec5c20', mane: '#1c8c70', curl: '#3c9cb0', lock: '#ecc468', tail: '#1c8c50', streak: '#8cd0b4', horn: '#e87c60', cheek: '#e83c20' } },
    { name: 'DOM Strawberry Shortcake', finish: { glass: clear('#f8fafb', 0.7), body: { c: ['#ec9c98', '#f0b0a8'], clear: 0.3, flake: '#fbeef4', density: 0.05 }, cloud: { c: '#84c8d8', clear: 0.3, flake: '#fbf4e4', density: 0.06 }, mist: '#ecb8b4', pony: '#f490b4', belly: '#e8505c', mane: '#48bc8c', curl: '#f0a048', lock: '#9880d0', tail: '#48b484', streak: '#f490ac', horn: '#e0a038', cheek: '#e84c78' } },
  ],
  // --- Dwarf Factory: Kraken Absolut
  k8e840f17: [
    { name: 'DOM Velvet Thunder', finish: { body: '#d06840', crown: '#e08c74', arm: '#e88458', tip: '#e0784c', sea: '#4c4468', wart: '#f4dcd0', eye: '#b8c83c', prize: '#c8c8cc', sucker: '#4cc0bc' } },
    { name: 'DOM Abyss Scream', finish: { body: '#2c9c80', crown: '#8cd0ac', arm: '#54bc98', tip: '#8c88c8', deep: '#1c1c28', sea: '#6c3c74', wart: '#d4f0dc', eye: '#d83c28', prize: '#c08850', sucker: '#e074b8' } },
    { name: 'DOM Vile Flame', finish: { body: '#ec5c54', crown: '#f0bc64', arm: '#f8745c', tip: '#f86c90', deep: '#2c1c24', sea: '#4c4c84', wart: '#f8ecd0', eye: '#e05424', prize: '#d4ccc4', sucker: '#fcb850' } },
    { name: 'DOM Noxious', finish: { body: '#dc8ca0', crown: '#f0d8a4', arm: '#f0a4ac', tip: '#b88cd8', deep: '#201c2c', sea: '#3c7ca4', wart: '#f8f0dc', eye: '#e04028', prize: '#e0a85c', sucker: '#a4dc84' } },
    { name: 'DOM Arsenic', finish: { body: '#8cc428', crown: { c: ['#b8d42c', '#b8d42c', '#b8d42c', '#b8d42c', '#c0d42c', '#f0a028', '#ecd82c', '#ecd82c'], mix: 'fade', axis: 'z' }, arm: '#a0d838', tip: '#34cc94', deep: '#1c2430', sea: '#2c5cb0', wart: '#f8ec90', eye: '#e03c20', prize: '#ec7c64', sucker: '#90f088' } },
  ],
  // --- Goldenstar Keycap: Hundun
  k8a07dd39: [
    { name: 'World Eater', finish: { body: '#b43cc0', limb: '#a02cb0', gum: '#ec5420', tooth: '#fbf8d8', tongue: flaked('#4c30b8', '#e484f0', 0.2), throat: '#3c3424', ridge: '#8c8434' } },
    { name: 'Pale', art: 'hundunpale', finish: { body: '#ecebe8', gum: '#201c20', tooth: '#f4a81c', tongue: { c: ['#a02c90', '#d85490'], mix: 'marble' }, throat: '#1c7cb0', ridge: '#40b4dc' } },
    { name: 'Buu', art: 'hundunbuu', finish: { body: '#f09cc8', gum: '#d02458', tooth: '#fdfcf4', tongue: flaked('#3c84d0', '#c4e4ff', 0.2), throat: '#241820', ridge: '#4c2434' } },
    { name: 'Pika', art: 'hundunpika', finish: { body: '#f4e020', gum: '#c0281c', tooth: '#f6f6f2', tongue: { c: ['#f07c3c', '#f48c9c'], mix: 'fade', axis: 'z' }, throat: '#a02c18', ridge: '#d05428' } },
    { name: 'Cheshire', art: 'hunduncheshire', finish: { body: '#5c2484', lip: '#f07cac', gum: '#a81c5c', tooth: '#fbf4d4', tongue: flaked('#e43c84', '#ffc4e0', 0.2), throat: '#581038', ridge: '#a42468' } },
  ],
  // --- Goldenstar Keycap: Namicorn
  k5f768931: [
    { name: 'Shogun', art: 'namicornsmoke', finish: { body: '#f0eeea', muzzle: '#4c4a4e', lock1: { c: '#6c8090', metal: true }, horn: '#d03c24', stripe: '#8c2418', ear: '#d84428', tuft: '#a4acb4', shell: '#5c6c78', hoof: '#d83c24', sole: '#2c2c30', belly: '#a82c24', eye: '#2c2422' } },
    { name: 'Imperia', finish: { body: '#f4f1ee', muzzle: '#c83030', lock1: flaked('#a01c24', '#e87068', 0.15), horn: '#e04028', stripe: '#8c2020', ear: '#5cc4bc', tuft: '#f0503c', shell: '#3cb0a0', eye: '#f0d890', iris: '#c43018', belly: '#d84838' } },
    { name: 'Dracula', finish: { body: '#34424e', muzzle: '#28343e', lock1: '#d02c80', lock2: '#9470d8', lock3: '#48b8cc', lock4: { c: ['#f0dc2c', '#58c43c'], mix: 'fade', axis: 'z' }, horn: '#ece0c8', stripe: '#c8b494', ear: '#e8dcc0', tuft: '#e05ca0', shell: '#38606c', hoof: '#4c4070', eye: '#48bcd0', iris: '#5cd0dc', belly: '#7c60b8' } },
    { name: 'Uta', art: 'namicornnotes', finish: { body: '#f6f0e4', muzzle: '#c4a4d4', lock1: '#f06c6c', lock2: '#f49088', lock3: '#f4f2f4', lock4: '#a470c4', horn: '#f4cc2c', stripe: '#5cc8c8', ear: '#ecc840', tuft: '#f08c88', shell: '#f4b8a4', hoof: '#f4c44c', sole: '#f0a030', belly: '#e84c40', eye: '#262024', iris: '#1c4c5c' } },
    { name: 'Mictlan', art: 'namicornskull', finish: { body: '#f8f4f2', muzzle: '#242024', lock1: '#30b0b8', lock2: '#8c2ca4', lock3: '#f0449c', lock4: '#f49438', horn: '#f4f2f0', stripe: '#1c1a1e', ear: '#c8b0dc', tuft: '#f06c9c', shell: { c: ['#f4a030', '#40bcc4', '#e84c80'], mix: 'bands', axis: 'z', scale: 3 }, hoof: '#2a262a', belly: '#e87c38', eye: '#1c181c' } },
  ],

  // --- Goldenstar Keycap: Longshou
  k5497dd34: [
    { name: 'Galarian', finish: { body: '#eceaf0', mane: '#4f8fae', brow: '#a9dccf', fur: '#f2f0f2', lip: '#dcc0de', nose: '#8fd0c0', ball: '#4a74b8', horn: { c: ['#4a3458', '#f2eef2', '#4a3458', '#f2eef2'], mix: 'bands', axis: 'z', scale: 2 }, iris: '#4a3458', belly: '#b9b8bc', paw: '#4a3458', fang: '#5a86cc' } },
    { name: 'Shogun', art: 'longshoushogun', finish: { body: '#2a292e', mane: '#f0eeec', brow: metal('#9fb0ba'), fur: '#f2f0ee', lip: '#a9b4bc', nose: '#2c2b30', ball: '#d8361e', horn: '#a8321e', iris: '#232126', belly: '#2b2a2e', paw: '#cfcac8', fang: '#f0e6da' } },
    { name: 'Imperia', finish: { body: '#8a1c24', mane: '#aee6cc', brow: metal('#a8242c'), fur: '#f0d4cc', lip: '#e23028', nose: '#1f8068', ball: '#2f7484', horn: '#c42a22', iris: '#c0201c', belly: '#a01a20', paw: '#1f7866', fang: '#efdcb4' } },
    { name: 'Dracula', finish: { body: '#2c3a50', mane: '#ece026', brow: { c: ['#2aa6d8', '#38506c', '#4cc83c', '#38506c', '#c8409c'], mix: 'bands', axis: 'x', scale: 3 }, fur: '#38343e', lip: { c: ['#2c2a34', '#d8d83c', '#2c2a34', '#30b0c8', '#2c2a34', '#d0408c'], mix: 'bands', axis: 'z', scale: 3 }, nose: '#e02478', ball: '#a02cb4', horn: '#d8ccb0', iris: '#2aa8d0', belly: '#34465e', paw: '#2a3240', fang: '#cfc4b4' } },
    { name: 'Fluffy', finish: { body: '#e8a0c4', mane: '#f0ecf4', brow: { c: ['#d84a78', '#7ea4dc', '#9a5cc0', '#e88cb0'], mix: 'bands', axis: 'x', scale: 3 }, fur: '#f0dcec', lip: '#ee9cbc', nose: '#c08028', ball: flaked('#6c3ca0', '#b890e0', 0.3), horn: '#c88a34', iris: '#2f7cc8', belly: '#f6bc98', paw: '#a85a20', fang: '#f6ecdc' } },
  ],
  // --- Goldenstar Keycap: Kitsune
  k1237cdf7: [
    { name: 'OG', finish: { body: '#e6e6f0', hair: '#a03420', ear: '#c42430', iris: '#c02028', liner: '#222027', mark: '#cc2a30', nose: '#222126', rope: '#9c2028', bell: '#e8bc1c', claw: '#242228' } },
    { name: 'Kurama', finish: { body: '#ee7a1c', hair: '#f08a24', ear: '#262226', iris: '#dc2c24', liner: '#262226', mark: '#2c2426', nose: '#232024', rope: '#8c1c24', bell: '#ecc01c', claw: '#262428' } },
    { name: 'Hwa', finish: { body: '#dc2a1a', hair: '#a47ce0', ear: '#f0ecf2', iris: '#2c9a60', liner: '#f4eee8', mark: '#f4b41c', nose: '#f0a81c', rope: { c: ['#c83c94', '#28242c'], mix: 'bands', axis: 'x', scale: 4 }, bell: '#eceaea', claw: '#f6bc1c' } },
    { name: 'Purple Haze', finish: { body: '#f0ece6', hair: marble('#7442ac', '#8c54bc', '#d878ac'), ear: '#6c4494', iris: '#7450a0', liner: '#5c3488', mark: '#6c4094', nose: '#c85878', rope: '#c84c6c', bell: '#eab420', claw: '#6a4490' } },
    { name: 'Arashiyama', art: 'kitsunearashiyama', finish: { body: '#e8d8bc', hair: '#1f5c5c', ear: '#a86848', iris: '#8c9a98', liner: '#2a6c6c', mark: '#a8382c', nose: '#c43038', rope: '#8a6a50', bell: '#d8642c', claw: '#d8603c' } },
  ],
  // --- Goldenstar Keycap: Puffycorn
  kd424c899: [
    { name: 'Galarian', finish: { body: '#a6d8cc', face: '#f0eeec', trim: '#d4a8cc', nose: '#8ccaba', crest: '#4c90ae', orb: '#f2eeec', iris: '#4a3050', whisker: '#d0a4c8', stache: '#6a9ad0', tooth: '#6c86cc', beard: '#d0a8cc', lip: '#a8dace', tongue: '#e6bcd2', hand: '#4c3054' }, art: 'puffycornswirl' },
    { name: 'Shogun', finish: { body: '#38383e', face: '#efedea', trim: '#2a2a2e', nose: '#7c1c1a', crest: '#efecea', orb: '#3a1616', iris: '#1f1d21', whisker: '#741e1a', stache: metal('#a4b0b8'), tooth: '#f2efec', beard: '#4c5a64', lip: '#262529', tongue: '#ece6e2', hand: '#ece8e4' }, art: 'puffycornsilver' },
    { name: 'Imperia', art: 'puffycornimperia', finish: { body: metal('#8e1c24'), face: '#f2eeec', trim: '#c8242a', nose: '#2c9076', crest: '#8ed8c8', orb: '#d82c18', iris: '#c43018', whisker: '#2c7888', stache: '#c02428', tooth: '#f4f0ec', beard: marble('#2c3040', '#343a4a', '#c43020'), lip: '#d42424', tongue: '#b01c20', hand: '#1f7a62' } },
    { name: 'Dracula', finish: { body: '#2c3444', face: '#42566e', trim: '#7c3ca4', nose: '#e0286c', crest: '#ece22c', orb: '#1f1d24', iris: '#2ca4c8', whisker: '#e8e02c', stache: '#3cc45c', tooth: '#dccfb8', beard: '#24252c', lip: '#7c3c9c', tongue: '#d8c42c', hand: '#2c3a48' } },
    { name: 'Fluffy', finish: { body: metal('#5c5c66'), face: '#f2f0f0', trim: '#4e4e58', nose: '#b87c28', crest: '#6a44a8', orb: '#2c94dc', iris: '#2c8ad0', whisker: '#98501c', stache: '#e03468', tooth: '#cc8a2c', beard: marble('#5a7cd0', '#c02c60', '#8a48b0'), lip: '#6a7280', tongue: flaked('#7c50b0', '#e080b0', 0.3), hand: '#f0ecea' } },
  ],
  // --- Goldenstar Keycap: Dynacorn
  k2c637e3f: [
    { name: 'Galarian', finish: { body: '#c4a4c8', horn: '#f0ecec', mane: '#4c3454', trim: '#a4d8cc', edge: '#8cc8bc', ring: '#4c3454', orb: '#d8e0b8', tooth: '#6488cc', fringe: '#d0accc', face: '#f0eeec', iris: '#4c3454', muzzle: '#b4b2b2', hoof: '#4a3050', strap: '#5c4468', bell: '#6a94d4' } },
    { name: 'Shogun', art: 'dynacornshogun', finish: { body: metal('#a4b4bc'), horn: '#efecea', mane: '#6c1e18', trim: '#c4301e', edge: '#4a4a50', ring: '#c4301e', orb: '#c0402c', tooth: '#f2efec', fringe: metal('#90a0aa'), face: '#f0eeec', iris: '#222024', muzzle: '#2c2b30', hoof: '#242328', strap: '#2c2c30', bell: '#c42a20' } },
    { name: 'Imperia', finish: { body: metal('#941c26'), horn: '#2c7c90', mane: '#5cc4ac', trim: '#2c9484', edge: '#b02430', ring: '#58bcaa', orb: '#f08c2c', pupil: '#d02c1c', tooth: '#f4f0e8', fringe: marble('#2a3040', '#323a4c', '#c43420'), face: '#f2f0ec', iris: '#c0281c', muzzle: '#b81c22', hoof: '#1f7a68', strap: '#a82028', bell: '#2c7484' } },
    { name: 'Dracula', finish: { body: { c: ['#26262e', '#2c2c36', '#48b848', '#26262e', '#d04088'], mix: 'bands', axis: 'x', scale: 3 }, horn: '#3cb4d0', mane: { c: ['#e8407c', '#f08c38', '#ecd83c'], mix: 'fade', axis: 'z' }, trim: '#6c34a0', edge: '#3ca0b4', ring: '#e0347c', orb: '#48b8c4', pupil: '#2a2030', tooth: '#e8dcc0', fringe: '#26282e', face: '#3e5068', iris: '#38acd0', muzzle: '#2e3f54', hoof: '#262b34', strap: '#e6dc30', bell: '#38b438' } },
    { name: 'Fluffy', finish: { body: '#4a4a54', horn: '#c8862c', mane: flaked('#5c3494', '#a070d0', 0.25), trim: '#e494b0', edge: '#c8a4c4', ring: '#d8942c', orb: '#58a0dc', tooth: '#d8922c', fringe: marble('#5c80d0', '#7c54bc', '#c43c78'), face: '#f2eeec', iris: '#2c86cc', muzzle: '#f4bc90', hoof: '#9c4c1c', strap: '#c4842c', bell: '#e46c94' } },
  ],
  // --- Goldenstar Keycap: Mictlan Rebirth: The Revenants
  k72e06780: [
    { name: 'Yollo - Light Sparkle', art: 'yollosparkle', finish: { body: '#ece8ea', one: '#ecc41c', two: '#f07a20', three: '#e8288c', four: '#7c34c4', frame: '#ecc820', nose: '#38a8dc', bead: '#e82c88', rib: '#38a0dc', band: '#e85c20' } },
    { name: 'Yollo - Dark Sparkle', art: 'yollosparkle', finish: { body: '#26242c', one: '#ecc41c', two: '#38a8dc', three: '#ecc41c', four: '#f0eeee', frame: '#e8309c', nose: '#8a3cc8', dot: '#e8702c', bead: '#d8c420', rib: '#38a4dc', band: '#d8641c' } },
    { name: 'Yollo - Light Bored', art: 'yollobored', finish: { body: '#ece8ea', one: '#ecc41c', two: '#f07a20', three: '#e8288c', four: '#7c34c4', frame: '#ecc820', nose: '#38a8dc', bead: '#e82c88', rib: '#38a0dc', band: '#e85c20' } },
    { name: 'Yollo - Light Dazed', art: 'yollodazed', finish: { body: '#ece8ea', one: '#ecc41c', two: '#f07a20', three: '#e8288c', four: '#7c34c4', frame: '#ecc820', nose: '#38a8dc', bead: '#e82c88', rib: '#38a0dc', band: '#e85c20' } },
    { name: 'Yollo - Dark Cross', art: 'yollocross', finish: { body: '#26242c', one: '#ecc41c', two: '#38a8dc', three: '#ecc41c', four: '#f0eeee', frame: '#e8309c', nose: '#8a3cc8', dot: '#e8702c', bead: '#d8c420', rib: '#38a4dc', band: '#d8641c' } },
  ],
  // --- Goldenstar Keycap: Elle
  k887da70: [
    { name: 'Heritage', art: 'elleheritage', finish: { body: '#f2bcd0', rim: metal('#cc8c2c'), crown: metal('#dc9c34'), gem: '#c01c4c', cloth: '#3c9ca4', trunk: '#eea6c0', brow: '#6a3a2c', tusk: '#f6e8ea', nail: '#eeb42c' } },
    { name: 'Cintamani', art: 'ellecintamani', finish: { body: { c: ['#d4d8dc', '#c0d8d4', '#e4c4d0'], mix: 'fade', axis: 'z', flake: '#f6f2f6', density: 0.2 }, rim: metal('#cc8838'), crown: { c: '#c4d4d6', flake: '#eef2f4', density: 0.2 }, gem: '#e8e4ec', cloth: '#b8ccd0', brow: '#cc8838', iris: '#b8501c', tusk: '#cc8a44', nail: '#d8963c' } },
    { name: 'Marakata', finish: { body: { c: '#1cc83c', clear: 0.7, glow: '#30e850' }, rim: metal('#8c5424'), crown: metal('#7c4820'), gem: '#1c5c2c', cloth: '#4c8c4c', brow: '#4c3018', eye: '#1c4a28', iris: '#2c7838', tusk: '#4cdc5c', nail: '#24b440' } },
    { name: 'Pompeii', finish: { body: { c: ['#c8c6c4', '#dcdad8', '#8c8886', '#c09c50'], mix: 'spots', scale: 3 }, rim: metal('#b0903c'), crown: metal('#a08434'), gem: '#c8a860', cloth: '#aaa6a2', brow: '#c4c0bc', eye: '#8c7430', iris: '#c8a840', tusk: '#c8a040', nail: '#d4d2d0' } },
    { name: 'Seigaiha', art: 'elleseigaiha', finish: { body: flaked('#235a86', '#4c8cb8', 0.15), rim: metal('#b88838'), crown: { c: '#2a3040', flake: '#e08cc8', density: 0.45 }, gem: '#5c70b8', cloth: '#1c3c5c', trunk: '#2468a0', brow: '#1c2c44', eye: { c: '#5c8cc0', flake: '#e8b0e0', density: 0.4 }, iris: '#a8c4e0', tusk: metal('#b8843c'), nail: metal('#b07c38') } },
  ],
  // --- Goldenstar Keycap: Rey
  k40fbc759: [
    { name: 'Iris', art: 'reyiris', finish: { body: '#2c50b0', skull: '#f2eee6', rope: { c: ['#6c34a0', '#2c64c4', '#38a040', '#ecc428', '#ec7424', '#d42c28', '#ecc428', '#38a040', '#2c64c4'], mix: 'bands', axis: 'x', scale: 2 }, tache: '#3a3a3e', rose: '#d42824', bud: '#e06c24', leaf: '#8cb82c', socket: '#b8601c', orb: '#ec8c1c', tooth: '#ecc828', strap: '#7c8428', boot: '#c43820' } },
    { name: 'EVA-01', art: 'reyeva', finish: { body: '#34303c', skull: '#a070d8', rope: '#f07c1c', tache: '#2c2a30', rose: '#7440b4', leaf: '#4cb83c', orb: '#ece8ec', tooth: '#f4f0ec', strap: '#e86c1c', boot: '#d82c1c', trim: '#4cb83c' } },
    { name: 'Purple Haze', art: 'reyhaze', finish: { body: '#3c2850', skull: '#e8e4ee', rope: '#c0487c', tache: fade('z', '#cc7cae', '#cc7cae', '#b868b0', '#7c4cb4', '#7c4cb4'), rose: marble('#a050b8', '#e4c8dc', '#8c44a8'), leaf: '#6c3c94', socket: '#4c2c84', orb: '#6438a0', tooth: '#7c44a4', strap: '#4c3064', boot: '#d89428', trim: '#d8d0e0' } },
    { name: 'Serenity', art: 'reyserenity', finish: { body: marble('#6cb4dc', '#e4a8c8', '#8cc4e4'), skull: '#eeeef2', rope: '#5cb8e4', tache: fade('z', '#6cb4e0', '#6cb4e0', '#74b0dc', '#c48cc0', '#c48cc0'), rose: '#e878a4', leaf: '#dc6c9c', socket: '#a8a4c4', orb: '#b8a4c8', tooth: '#eeeaf4', jaw: '#5c9cd0', strap: '#ece8f0', boot: '#d87ca8', trim: '#f0f0f4' } },
    { name: 'Klaxxon', art: 'reyklaxxon', finish: { body: '#c4281c', skull: '#f0dcd0', rope: marble('#f0d8d0', '#ecc4bc', '#e89088'), tache: '#e0685c', rose: '#cc2428', leaf: '#5cbc60', socket: '#a82420', orb: '#ece8e0', tooth: '#f2ece4', jaw: '#6c4438', strap: '#d06024', boot: '#ece4dc', trim: '#f0ece6' } },
  ],
  // --- Goldenstar Keycap: Reina
  kf24d579d: [
    { name: 'Iris', art: 'reinairis', finish: { body: { c: ['#f0c81c', '#f0b41c', '#2c9444', '#24803c', '#2c50b0'], mix: 'fade', axis: 'x' }, face: '#f4f0ea', band: '#eeeae4', flower: '#2c2c32', heart: '#ec8424', rose: '#7c2c84', bloom: { c: ['#2c60c4', '#ecc420', '#ec7424'], mix: 'fade', axis: 'x' }, leaf: '#8cc02c', ring: '#7c3c94', lid: '#3ca048', iris: '#ee9420', lip: '#ecc42c' } },
    { name: 'Grito de Dolores', finish: { body: '#4a3c38', face: '#f0e0cc', band: '#c42c20', flower: '#2ca03c', heart: '#f0e8d0', rose: '#c8281e', bloom: '#e8e4dc', leaf: '#ecac20', ring: '#d8401c', lid: '#ec8c20', iris: '#3c4048', lip: '#b82424' } },
    { name: 'Serenity', finish: { body: { c: ['#d87cb0', '#c4a4d4', '#8cccec', '#dcecf4'], mix: 'fade', axis: 'z' }, face: '#f2f0f4', band: '#3c9cd8', flower: '#e08cb0', heart: '#f0ecf0', rose: '#d8689c', bloom: marble('#d870a0', '#5c98cc', '#d870a0'), leaf: '#48a0d4', ring: '#d87ca4', lid: '#3c9cd4', iris: '#d8688c', lip: { c: ['#4c9cd4', '#c85c94'], mix: 'fade', axis: 'z' } } },
    { name: 'Labyrinth', art: 'reinalabyrinth', finish: { body: '#d8bc84', face: '#f4ecdc', band: '#ece4d0', flower: '#c8441c', heart: '#ece4cc', rose: '#c4401c', bloom: '#48b4a0', leaf: '#3cac98', ring: '#58bca8', lid: '#4cb4a0', eye: '#c84c24', iris: '#30303a', lip: '#c4281c' } },
    { name: 'Klaxxon', art: 'reinaklaxxon', finish: { body: '#e0686c', face: '#f4e8e4', band: '#d8641c', flower: '#b82028', heart: '#8c9490', rose: '#cc2828', bloom: '#d83c2c', leaf: '#4cb86c', ring: '#e06c60', lid: '#dc6c64', iris: '#5cb83c', lip: '#c82c30' } },
  ],
  // --- Goldenstar Keycap: Guerrera
  k5d46a684: [
    { name: 'Iris', art: 'guerrerairis', finish: { body: '#2c54b4', skull: '#f2eee6', brim: '#343438', rose: '#2c64c4', bloom: '#e4481e', bud: '#ecc820', leaf: '#9cc42c', ring: '#7c3494', lid: '#3ca04c', iris: '#ee9c1c', tooth: '#ecc828', trim: '#eeeef2', charm: '#ec6c1c' } },
    { name: 'EVA-01', art: 'guerreraeva', finish: { body: '#34303c', skull: '#a878dc', brim: '#ec741c', rose: '#7c44bc', bloom: '#8048c0', bud: '#d82c20', leaf: '#4cb83c', ring: '#ec7a1c', lid: '#38343c', iris: '#dcd8dc', tooth: '#f4f0ee', trim: '#4cb83c', charm: '#d82c1c', hole: '#4a2c70' } },
    { name: 'Serenity', art: 'guerreraserenity', finish: { body: marble('#ece8f0', '#7cbce0', '#e8a0c0'), skull: '#f0eef2', brim: '#3c9cd4', rose: '#e07ca8', bloom: '#6cb8e4', bud: '#f0ecf0', leaf: '#dc6c98', ring: '#d8749c', lid: '#4c9cd0', iris: '#b83c60', tooth: '#e8eaf2', trim: '#d8689c', hole: '#b0487c', charm: '#d8649c' } },
    { name: 'Klaxxon', art: 'guerreraklaxxon', finish: { body: '#ece2dc', skull: '#f0dcd2', brim: '#e8948c', rose: '#cc2428', bloom: '#cc2428', bud: '#eee8e2', leaf: '#58bc6c', ring: '#e08c84', lid: '#dc7c74', iris: '#58b03c', tooth: '#f4eee8', trim: '#dc641c', hole: '#5c3c34', charm: '#ec7420' } },
    { name: 'Inferno', art: 'guerrerainferno', finish: { body: '#cc2c1c', skull: '#f0e2ce', brim: '#38404a', rose: '#cc2820', bloom: '#d03420', bud: '#e8741c', leaf: '#eca428', ring: '#2e343c', lid: '#38424c', eye: '#4c5058', iris: '#e8301c', tooth: '#e89c2c', trim: '#eca02c', charm: '#eca02c' } },
  ],
  // --- Goldenstar Keycap: Lahan
  kb41a8240: [
    { name: 'Blood', finish: { body: '#c01c20', brow: '#2c282c', eye: '#5c2c24', third: '#2c2428', bone: '#ecd8ac', band: '#2c282c', beard: '#ecd4a4', lip: '#ecd4a8', ribbon: '#e4c898', pearl: '#c42024', mouth: '#4c1418' } },
    { name: 'Carbon', finish: { body: '#2c2a30', brow: '#f07020', eye: '#ee5c1c', third: '#e87420', bone: '#ece0c0', band: '#302e34', beard: '#ece0c0', ribbon: '#e8641c', pearl: '#302e34', mouth: '#1c1a1e' } },
    { name: 'Jungle', finish: { body: { c: ['#7cc848', '#3c9c38', '#5cb850'], mix: 'marble', clear: 0.25 }, brow: '#26282a', eye: '#e84020', bone: '#a4cc1c', band: '#6cb444', beard: { c: '#2c8c38', clear: 0.3 }, lip: '#94b81c', ribbon: '#a4cc24', pearl: '#ccc82c', mouth: '#1c4c2c' } },
    { name: 'Nauti', finish: { body: '#2464a4', brow: '#f0b820', eye: '#c43428', bone: '#3c3468', band: '#38305c', beard: '#ecb41c', lip: '#2c68a4', ribbon: '#ecb41c', pearl: '#2c68a4', mouth: '#1c2c50' } },
    { name: 'Teageukgi', finish: { body: '#e6e4e4', brow: '#2c3870', eye: '#c4484c', bone: '#eeece8', band: '#2c3c78', beard: '#2c4488', lip: '#e0dedc', ribbon: '#c43444', pearl: '#b82c38', mouth: '#5c545c' } },
  ],
};
