// Colorways matched by eye to archive photos, for the sculpts in models18.js and
// models19.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED10 = {
  // --- KeyCravings: Uruk-Key
  kc84b93b4: [
    { name: 'Bloody Mud', finish: { body: '#7c3a2a', horn: '#4c4440', eye: '#f0a41c', nose: '#4c4440', tusk: '#c8b8a4', scar: '#a89888' } },
    { name: 'Blood Spice Latte', finish: { body: '#e4c898', horn: '#5c1a38', eye: '#ec2c40', nose: '#6c1c3c', tusk: '#4c2430', scar: '#8c343c' } },
    { name: 'Copper Cold CUtie', art: 'urukpatina', finish: { body: '#64ccb8', horn: '#3c302c', eye: '#6cd0bc', nose: '#4c3830', tusk: '#40302a' } },
    { name: 'Copper CUtie', finish: { body: '#6cd8c4', horn: '#3a2e2c', eye: '#282022', nose: '#c46c50', tusk: '#c46c50' } },
    { name: 'Bat Blood', finish: { body: '#4c2448', horn: '#f48a28' } },
  ],

  // --- Level caps: Lurker
  k3910fcf: [
    { name: 'Blind Sage', finish: { body: '#403826', bone: '#ccc8b4', star: { c: '#3cf490', glow: '#3cf490' }, hole: '#1e1b14', tooth: metal('#7c7c7c') } },
    { name: 'CYMP', finish: { body: '#44329c', bone: '#ec3c94', star: '#3cb8d0', hole: '#241c60', jaw: '#c8d02c' } },
    { name: 'Jazzfoot', finish: { body: { ...marble('#c4c2bc', '#b4b2ac', '#c4c2bc', '#5ca49c', '#7c3070'), flake: '#f4f4f0', density: 0.14 }, bone: { c: '#d0ceca', clear: 0.4 }, hole: '#6c2c64' } },
    { name: 'Clear Headed', finish: { body: clear('#dcdedc', 0.7) } },
    { name: 'Obey', art: 'lurkerobey', finish: { body: '#3c60cc', bone: '#5078dc', star: BLACK, hole: '#28304c', jaw: '#dfe2f0' } },
  ],

  // --- Nightcaps: Eggface v3
  k75072193: [
    { name: 'Ragdoll', art: 'eggfaceragdoll', finish: { body: '#ecebe8' } },
    { name: 'Nightingale', art: 'eggfacenightingale', finish: { body: '#4a494d' } },
    { name: 'Oil Slick, purple-eyed', art: 'eggfaceviolet', finish: { body: BLACK } },
    { name: 'Oil Slick, green-eyed', art: 'eggfacegreen', finish: { body: BLACK } },
    { name: 'Fire Eater', art: 'eggfacefire', finish: { body: '#54180f', face: '#f0c49c' } },
  ],

  // --- PrimeCaps: Xenolurv
  kc3ef1417: [
    { name: 'Relic-Nest', art: 'xenorelic', finish: { body: metal('#74685c'), visor: { c: '#b0481c', clear: 0.3 }, knob: metal('#a8a49c'), dark: '#2c2622' } },
    { name: 'Gylcogiger', art: 'xenosugar', finish: { body: '#d8cce0', visor: '#ecebf0' } },
    { name: 'La Cycroix', art: 'xenolamps', finish: { body: marble('#8c949c', '#3c3e44', '#a0a8ae'), visor: { c: '#5c4c50', clear: 0.3 }, knob: '#c4c8c8' } },
    { name: 'Cereal Milk', art: 'xenomilk', finish: { body: marble('#8cc83c', '#e0704c', '#3cb4a0', '#5c3430', '#8cc83c'), visor: '#e8d8c8', knob: '#d4dade', dark: '#2c2428' } },
    { name: 'Dead Right', art: 'xenocross', finish: { body: '#f0b010', dark: '#c8880c' } },
  ],

  // --- Rath: BBroot
  k22484dc5: [
    { name: 'OG', finish: { body: metal('#844818'), mouth: '#3c1c0c' } },
    { name: 'Orange Skittle', finish: { body: { ...flaked('#f47c38', '#fcc89c', 0.2), clear: 0.3 }, eye: { ...flaked('#f47c38', '#fcc89c', 0.2), clear: 0.3 } } },
    { name: 'Glow Green', finish: { body: '#2c6c4c', eye: { c: '#4cf0a0', glow: '#4cf0a0' }, mouth: '#245c40' } },
    { name: 'Red Samurai', finish: { body: metal('#a01c34'), crown: '#e8d8ac', mouth: '#f0e4b8' } },
    { name: 'Black Friday', finish: { body: metal('#343a40'), mouth: '#5c6064' } },
  ],

  // --- Ritual Master: Blind Watcher
  k1992da93: [
    { name: 'Proto', finish: { body: '#8cc8e0', eye: '#64ace0' } },
    { name: 'Golden Nug', art: 'watchernug', finish: { body: { ...marble('#1c6c40', '#0c3c24', '#1c6c40', '#0c3c24'), scale: 1.8 }, eye: '#0c2418' } },
    { name: 'Digital Nightmare Yellow Variant', art: 'watchernight', finish: { body: '#ecdfa4', socket: '#17161a', eye: '#f0eca8' } },
    { name: 'Tarnished (Red Eyes)', art: 'watchertarnish', finish: { body: flaked('#16163c', '#4470e0', 0.09), eye: { c: '#a41424', clear: 0.3 } } },
    { name: 'ReDead (HP)', art: 'watcherredead', finish: { body: '#3c2c24' } },
  ],

  // --- SodieCaps: Sheetfaced Pilgrim
  k41f6d983: [
    { name: 'Original Ghost', finish: { body: '#dedcd6', socket: BLACK } },
    { name: 'Fright', art: 'sheetfright', finish: { body: '#b4c0cc', socket: BLACK, eye: '#3c3f46' } },
    { name: 'Trinket', art: 'sheettrinket', finish: { body: metal('#5c342c'), socket: metal('#4c3430') } },
    { name: 'Mictlan', art: 'sheetmictlan', finish: { body: '#2a2a2c' } },
    { name: 'Galaxy Goon', art: 'sheetgalaxy', finish: { body: '#5454b4', socket: '#8c90e0' } },
  ],

  // --- Nightcaps: Eggface v1.ii
  ka64f5fd: [
    { name: 'TIFU: makeupyourmind', art: 'eggfacemakeup', finish: { body: marble('#dad292', '#cabe7c', '#e2deac', '#a09a84'), face: '#ecebe8' } },
    { name: 'Day 26 - Arcade Floor', art: 'eggfacearcade', finish: { body: flaked('#28292f', '#b8c0d4', 0.08) } },
    { name: 'Day 69 - Calcium Abby', finish: { body: '#e6e4e0' } },
    { name: 'Exchange-Traded Fund', art: 'eggfacefund', finish: { body: '#e6e4e0' } },
    { name: 'Urban Decay Stippled B', art: 'eggfaceurban', finish: { body: '#20222e' } },
  ],

  // --- Suited Up Keycaps: Keybuto I
  kee7121b: [
    { name: 'Shogun Pink', finish: { body: '#f0a0ac' } },
    { name: 'Sunrise Orange', finish: { body: '#ec4c18' } },
    { name: 'Legend Black', finish: { body: '#2a292d' } },
    { name: 'Bronze Age', finish: { body: metal('#6c3828') } },
    { name: 'Bloodstock', finish: { body: metal('#8c1c38') } },
  ],

  // --- Unbranded.caps: Sleepy
  k9d739748: [
    { name: 'OG', finish: { body: '#dcaab4', eye: '#2c98bc', ear: '#5c4c50' } },
    { name: 'Red Valentine', art: 'sleepyhearts', finish: { body: clear('#e44c4c', 0.3), eye: '#2c302e', ear: '#1f1e20' } },
    { name: 'Ice Agate', art: 'sleepyagate', finish: { body: marble('#2c80b0', '#9cc8dc', '#dce8ec', '#3c94c0'), eye: '#e4e2e0', ear: '#b8d4e0' } },
    { name: 'Mistle Foil Black', art: 'sleepynoir', finish: { body: '#28282a', eye: flaked('#e85c38', '#f4a080', 0.2) } },
    { name: 'Mistle Foil White', art: 'sleepymistle', finish: { body: '#e8e2dc', eye: metal('#d8a430') } },
  ],

  // --- Archetype: Sýn
  k1d571eff: [
    { name: 'Eir', finish: { body: metal('#6c4438'), brain: '#5cacc8', strap: metal('#5c3830'), rivet: '#74c4dc', eye: '#5cb8d4' } },
    { name: 'Ignite', finish: { body: { c: ['#1f2528', '#3c484e'], mix: 'spots', scale: 1.6 }, brain: { c: ['#22282b', '#4c5a60'], mix: 'spots', scale: 2.4 }, strap: '#30383c', rivet: '#f07c30', eye: '#f07434' } },
    { name: 'Not As Smart', art: 'syncracks', finish: { body: '#ecdcb4', brain: marble('#a8d4cc', '#dcece8', '#e8f1ee'), strap: '#8c6450', rivet: '#ece0cc', eye: '#f1ede0', pupil: BLACK } },
    { name: 'Toxic Wasted', art: 'syntoxic', finish: { body: '#2ca088', brain: '#2c9c84', strap: '#d0e020', rivet: '#dcec34', disc: '#2ca088', eye: '#d4e41c' } },
    { name: 'Syntral Core', art: 'syncore', finish: { body: '#a48cc8', brain: '#f0b4c0', strap: '#2c3040', rivet: '#f0c0cc', disc: '#a48cc8', eye: WHITE } },
  ],

  // --- BoomSnap Caps: Backspace To The Future
  ka7268757: [
    { name: 'Great Scott! Proto', finish: { body: '#605f5b', tube: '#88c8c4', jet: '#232326' } },
    { name: 'Delaseran', finish: { body: '#2c2054', glass: '#4c3c94', tube: '#4cc0c0', jet: '#ec3c54' } },
    { name: 'Delaseran 2.0', finish: { body: metal('#3c208c'), tube: metal('#2478b4'), jet: '#f04c54' } },
    { name: 'Knight Rider', finish: { body: flaked('#1c1c28', '#5c5c74', 0.06) } },
    { name: 'Parma Purple', finish: { body: fade('y', '#544044', '#544044', '#544044', '#5c2c9c', '#6c34b0'), tube: '#5c2c9c', bumper: '#1c7474' } },
  ],

  // --- Girlycaps Studios: Mecha-01
  k8eff3112: [
    { name: 'Metro-X', finish: { body: '#2c2c40', face: '#7cd0d4', eye: '#1c2c5c', pupil: '#d04440', hair: '#ecd04c', crest: '#7cd0d4', gem: '#d04440', slat: '#ecd04c', stud: '#8cd8d8', hub: '#1c5890', panel: '#d04440', core: '#ecd04c' } },
    { name: 'Carbon', finish: { body: '#363a42', face: '#e8e0d0', eye: '#24262c', hair: '#ee7c1c', crest: '#ece4d0', gem: '#ee7c1c', vent: '#d8d4c4', puff: '#383c44' } },
    { name: 'Miku', art: 'mechamiku', finish: { body: '#1c9c8c', face: '#f0d8a8', eye: '#1c7c80', brow: '#f6e6c0', hair: '#f08c1c', gem: '#f03c9c', slat: '#242a2c', stud: '#1c3c40', hub: '#242a2c', panel: '#f03c9c', core: '#1c6c74', chin: '#2c3436' } },
    { name: 'Sumi', art: 'mechasumi', finish: { body: '#ecebe8', face: '#f0c0a0', eye: BLACK, brow: '#d89c7c', hair: '#d8301c', crest: '#2a282c', gem: '#d8301c', slat: '#2a282c', core: '#2a282c', panel: '#d8301c', chin: '#2a282c' } },
    { name: 'Neonmax', art: 'mechaneon', finish: { body: '#40207c', face: '#f0d4a4', eye: '#2c1450', pupil: '#3cc8d0', brow: '#f6e4c0', hair: '#2cb8c0', crest: '#c85cd0', gem: '#2cb8c0', vent: '#e050b0', slat: '#2cb8c0', stud: '#d82c64', panel: '#c83c88', puff: '#d03c74', chin: '#d83c8c' } },
  ],

  // --- Girlycaps Studios: Eldamar
  k5878ce6e: [
    { name: 'Rose', finish: { body: metal('#1c6c70'), face: '#e4bce4', wing: fade('z', '#4c1830', '#b02c48', '#c05c90', '#cc9ccc', '#dcc0e0'), collar: '#4c2440' } },
    { name: 'Deepblue', finish: { body: '#1c50b8', face: '#d4dce0', wing: '#2c78b0' } },
    { name: 'Ceramic White', finish: { body: '#dfe6e4' } },
    { name: 'Purple Gum', finish: { body: '#b49cd8' } },
    { name: 'Green Boi', finish: { body: { ...fade('z', '#8ce05c', '#3cbc5c', '#1c9c78', '#1c8480'), clear: 0.3, flake: '#e8f8a0', density: 0.08 } } },
  ],

  // --- Jelly Key: 8-bit series, Enigma Path
  k3c148391: [
    { name: 'Dark Chamber / 1u', art: 'enigmadark', finish: { body: '#54585c', frame: '#787c80', brick: '#e4e4e0', rose: '#d8d8e0', arch: '#3c3f46', vault: '#e4e4e0', pillar: '#a4a8ac', niche: '#1f1e24', vine: '#1c6cd0', water: '#8cb424' } },
    { name: 'Knight Fortress / 1u', art: 'enigmaknight', finish: { body: '#2ca4c8', frame: '#f0cc84', corner: '#f0481c', brick: '#f08c2c', ledge: '#54d44c', slot: '#c8f4a8', rose: '#c0683c', arch: '#e83058', pillar: '#54c8e8', niche: '#6454b8', vine: '#b8c0e0', vault: '#1c3ca4', water: '#1c4c50' } },
    { name: 'Magic Spire / 1u', art: 'enigmaspire', finish: { body: '#a090d4', frame: '#8ce484', corner: '#5cd860', brick: '#dcd05c', ledge: '#2c70c8', rose: '#3cb0dc', arch: '#3ca0d8', niche: '#f0a050', vine: '#dcd4e8', vault: '#3cb4e4', water: '#4c5468', skeleton: '#d8e4b0', chest: '#8c4c38' } },
    { name: 'Shadow Prison / 1u', art: 'enigmaprison', finish: { body: '#1c7090', frame: '#7c5cc0', corner: '#1c40b4', brick: '#4cd4c8', ledge: '#1c4cb0', rose: '#5c4424', arch: '#1c40bc', pillar: '#8468c8', niche: flaked('#1c94b0', '#8ce4e4', 0.1), vine: '#94b8e8', vault: '#4cd0c4', water: '#1c5c94', skeleton: '#dce8f4', torch: '#5cd878' } },
    { name: 'Knight Fortress / 1.25u', art: 'enigmaknight', finish: { body: '#2c9cc8', frame: '#f0a02c', corner: '#f04c1c', brick: '#f0842c', ledge: '#54cc78', slot: '#b8f090', rose: '#e8bc64', arch: '#f0b434', pillar: '#f0cc74', niche: '#4c3c90', vine: '#b0b0d8', vault: '#1c54b0', water: '#1c4c50' } },
  ],

  // --- okeydokey studio: Spook
  k7f6eed89: [
    { name: 'Ash (OG)', finish: { body: '#6c6c72', cheek: '#ccccd0' } },
    { name: 'Marigold', finish: { body: '#f0a820', cheek: '#b07848', eye: '#4c2c20', ear: '#e08c10' } },
    { name: 'Sweetheart (Blue)', art: 'spooksweetblue', finish: { body: clear('#c4dcec', 0.6), eye: '#1c2438' } },
    { name: 'Sweetheart (Purple)', art: 'spooksweetpurple', finish: { body: clear('#e4d0f0', 0.6), eye: '#2c1f30' } },
    { name: 'Purple-ish (GMK Purple-ish collab)', art: 'spookdrip', finish: { body: '#d8e0f4', cheek: '#dcec3c', eye: '#2c4480' } },
  ],

  // --- Gothcaps: Mason
  k971c6091: [
    { name: 'Flamingo Cultist', finish: { body: flaked('#d43cb4', '#8cb0f0', 0.2), seal: '#241c2c' } },
    { name: 'Subzero', finish: { body: flaked('#1c2454', '#5c8cd8', 0.3), seal: '#4cb4d8' } },
    { name: 'King Bowie', finish: { body: '#e8eaec', seal: '#232c30' } },
    { name: 'Necrolord', finish: { body: fade('z', '#4c8458', '#4c8458', '#4c8458', '#2c3450', '#2c3450', '#2c3450'), top: '#2c3450', seal: '#54c4c4' } },
    { name: 'Fearful Night (UV reactive)', finish: { body: '#1c222c', top: flaked('#1c222c', '#2cc4a0', 0.2), seal: '#5cb044' } },
  ],

  // --- trmk: Nugget
  kf9ec7b01: [
    { name: 'Camo Copper', finish: { body: marble('#3c2420', '#28201f', '#6c2c20', '#2c211f') } },
    { name: 'Chain Smoker', art: 'nuggetsmoke', finish: { body: '#1c2420' } },
    { name: 'Hidden GID', finish: { body: clear('#e4ece0', 0.3) } },
    { name: '♣', art: 'nuggetclub', finish: { body: { ...marble('#a83c4c', '#8c2838', '#c86c78'), clear: 0.4 } } },
    { name: 'Topaz Protector', art: 'nuggetstars', finish: { body: clear('#dcc834', 0.5), top: clear('#ecd84c', 0.4) } },
  ],

  // --- Zorbcaps: Shepherd
  k70796791: [
    { name: 'Voyage', finish: { body: '#643c28', face: '#645c60', hand: '#6c686c', staff: '#4c3024' } },
    { name: 'Ladybug', art: 'shepherdladybug', finish: { body: '#d42c18', face: '#3c4454', hand: '#28282c', staff: '#a8543c', lining: '#b82418' } },
    { name: 'Valley', finish: { body: marble('#f0c4d0', '#f4dce0', '#e8a0b8'), face: marble('#e85c94', '#f084ac', '#d8447c'), hand: '#f0941c', staff: '#7cb42c', club: '#c84c84', lining: '#ec9cb8' } },
    { name: 'Dewdrop', finish: { body: marble('#1c8c54', '#24945c', '#5cac84'), staff: '#ece6dc' } },
    { name: 'N9', finish: { body: metal('#2c343c'), face: '#232428', staff: '#1f2226', club: '#1f2226' } },
  ],

  // --- Artkey: Raiji
  k20336725: [
    { name: 'Master', finish: { body: '#b4b4b4', mouth: '#5c5c5c', cheek: '#8c8c8c', eye: '#54545a' } },
    { name: 'Gira', art: 'raijigira', finish: { body: '#e4ac40', horn: '#3c2420', brow: '#3c2420', nose: '#3c2420', tooth: '#3c2420', strap: '#38201c', cheek: '#a43c28' } },
    { name: 'Purc', finish: { body: { ...marble('#4c1c5c', '#2c1444', '#3c2870'), clear: 0.3 }, horn: '#c4d4ec', brow: '#b0c8ec', nose: '#e0e8f4', tooth: '#c0d4f0', eye: '#34b8c4', cheek: '#7c5434', strap: '#6c4428', belly: { ...marble('#2c1440', '#3c1c54', '#1c3c6c'), clear: 0.4 } } },
    { name: 'Coleus', art: 'raijicoleus', finish: { body: '#5c2448', horn: '#a8dc6c', brow: '#94d83c', nose: '#ac5c84', eye: '#2c9cc0', lip: '#94d83c', tooth: '#7c7480', cheek: marble('#4c5cb0', '#2ca0bc', '#5c3c8c'), mouth: '#4c2c5c', strap: '#746c78', belly: '#ac5488' } },
    { name: 'Gummy', finish: { body: fade('x', '#acdcc4', '#acdcc4', '#acdcc4', '#f4a898', '#f4a898', '#f4b4a8'), horn: '#ecebea', brow: '#ecebec', nose: '#ecebec', eye: '#a8b4bc', tooth: '#f1f0ee', cheek: fade('x', '#b0c8ec', '#b0c8ec', '#f0b8b0', '#f0b8b0'), mouth: '#b4d0dc', strap: '#ecebec', belly: '#bca8e4' } },
  ],

  // --- Artkey: King
  k417a45ed: [
    { name: 'Mayhem', finish: { body: '#6c7490', face: '#f0c0ac', hair: '#4c566c', crown: fade('z', '#5c1018', '#5c1018', '#5c1018', '#5c1018', '#7c1420', '#b82434', '#d86470'), trim: '#ecc8c8', band: '#6c101c', gem: '#e4d4d8', velvet: '#4c0c18', eye: '#241c20', lip: '#c4847c', fur: '#7c1820' } },
    { name: 'Crimson', finish: { body: '#a82818', face: '#f4d4c4', hair: marble('#dcb47c', '#d0944c', '#ecd8b8'), crown: '#6c6054', trim: '#dcccb0', band: '#5c5248', gem: '#a81c14', velvet: '#a8843c', eye: '#2c2824', lip: '#dca890', fur: '#a83c20' } },
    { name: 'Matrix Yunshu', finish: { body: '#7c6c84', face: '#f0e4dc', hair: '#e0a4b8', crown: '#a0d0d8', band: '#c0bec4', gem: '#c4c0c4', velvet: '#7c6084', eye: '#a4d4e4', fur: '#74647c' } },
    { name: 'Holy Crusade', finish: { body: '#dcd0c4', face: '#d8a47c', hair: '#2c2422', crown: metal('#c89828'), band: '#8c9098', gem: '#c4c8cc', velvet: '#242024', eye: '#b8c4c8', lip: '#c08868', fur: '#c88c1c' } },
    { name: 'Horcrux', finish: { body: '#1cb044', face: '#d4d4d6', hair: '#5c5e64', crown: '#28292e', trim: '#1cc44c', band: '#4c5058', gem: '#24d054', velvet: '#1c1d20', eye: '#1c7c34', lip: '#8c8c90', fur: '#54565c' } },
  ],

  // --- Artkey: Queen
  ka80ead35: [
    { name: 'Mayhem', art: 'queenasleep', finish: { body: '#5c647c', face: '#f4d0c4', hair: '#3c4458', crown: '#8c1824', edge: '#e0a8a8', gem: '#e4c8cc', trim: '#a01824', lash: '#241c24', lip: '#d42838', fur: '#747c94', gown: '#4c546c' } },
    { name: 'Crimson', finish: { body: '#8c2414', face: '#f0d4c4', hair: marble('#dcb47c', '#d4a464', '#ecd4a8'), crown: '#54483c', edge: '#b88c58', gem: '#a82418', trim: '#a07428', eye: '#ecebe8', pupil: '#2c2420', glint: WHITE, lash: '#2c201c', lip: '#c83428', fur: '#4c3420', gown: '#ecd4c4' } },
    { name: 'Matrix Yunshu', finish: { body: '#7c6c84', face: '#f0e4dc', hair: '#e0a4b8', crown: '#9cd0d8', gem: '#c4c0c4', eye: '#d8e4e8', pupil: '#b0d4e4', glint: '#b0d4e4', lash: '#6c6040', fur: '#e0a4c4', gown: '#ece4d8' } },
    { name: 'Holy Crusade', finish: { body: '#dcccb8', face: '#bc885c', hair: '#282426', crown: metal('#d0a030'), gem: '#d0d0d4', trim: '#d09c28', eye: '#dcdcdc', pupil: '#2c2e34', glint: WHITE, lash: '#1f1a1c', lip: '#4c2c38', fur: '#a4a8b0', gown: '#ecdcc4' } },
    { name: 'Horcrux', finish: { body: '#3c3e46', face: '#cccccc', hair: '#64666c', crown: '#28292e', edge: '#1cc44c', gem: '#24d054', trim: '#34363c', eye: '#1c9440', pupil: '#17191a', glint: '#d0e8d4', lash: '#28292c', lip: '#6c6c70', fur: '#1cac44', gown: '#94949a' } },
  ],

  // --- Artkey: Knight
  k7904db18: [
    { name: 'Mayhem', finish: { body: '#2c3448', helm: '#3c465c', rivet: '#a01c28', guard: '#a81c28', face: '#f0bca8', hair: '#4c566c', eye: '#8c1c24', mail: '#3c465c', strap: '#a01c28', wing: '#3c465c' } },
    { name: 'Crimson', finish: { body: '#7c1c14', helm: metal('#8c8c88'), band: metal('#54504c'), rivet: '#8c8478', guard: metal('#a87c3c'), face: '#f0ccc0', hair: '#84592c', eye: '#2c2420', mail: '#8c2c18', strap: '#5c4c38', wing: '#94602c' } },
    { name: 'Matrix Yunshu', finish: { body: '#b0b0b8', helm: '#a4d4dc', band: '#e0a4b8', guard: '#7c6484', face: '#ece0d0', hair: '#e0a4b8', eye: '#a0ccd8', mail: '#64587c', strap: '#e0a0b8' } },
    { name: 'Holy Crusade', finish: { body: '#9ca0a4', helm: metal('#a4a8ac'), edge: '#c89028', guard: '#d4d8dc', face: '#d8a078', hair: '#2c2624', eye: '#241c1c', lip: '#dcac90', mail: '#a8a498', strap: '#cc941c' } },
    { name: 'Horcrux', finish: { body: '#24262a', helm: '#34373e', band: '#5c626c', rivet: '#1cc44c', guard: '#4c525c', face: '#c4c4cc', hair: '#54565c', eye: '#1cac44', mail: '#a8aaac', strap: '#1cb848', wing: '#34363c' } },
  ],

  // --- Artkey: Bishop
  k90fff4d8: [
    { name: 'Mayhem', finish: { body: '#4c566c', hat: '#2c3444', stole: '#d02430', cross: '#d83440', band: '#6c101c', jewel: '#d03c40', face: '#f4c4b0', eye: '#b01c28', hair: marble('#8c94a4', '#5c6478', '#a4acb8'), pendant: '#5c6484' } },
    { name: 'Crimson', finish: { body: '#8c2c1c', hat: '#b07c34', panel: '#ecdcc4', stole: '#8c1c14', cross: '#bc8c44', band: '#701c14', jewel: '#c49c5c', face: '#f4d0c0', eye: '#3c3024', hair: marble('#dcb878', '#d0a050', '#ecdcb8'), pendant: '#6c1814' } },
    { name: 'Matrix Yunshu', finish: { body: '#7c6c90', hat: '#e0a4b8', panel: '#c0bec4', stole: '#7c6484', cross: '#9cd0d8', band: '#a0d0d8', jewel: '#c0bec4', face: '#f0e4dc', eye: '#a8d4e4', hair: '#dc9cb4', pendant: '#7c6c90' } },
    { name: 'Holy Crusade', finish: { body: '#c8b8a4', hat: '#d0a824', panel: '#d0ccc4', stole: '#d4ccc0', cross: '#ecebe8', band: '#9ca4b0', jewel: '#d0d4d8', face: '#d8a478', eye: '#a4b0b8', hair: '#2c2422', pendant: '#c4881c' } },
    { name: 'Horcrux', finish: { body: '#24262a', hat: '#3c3f46', panel: '#282a2e', stole: '#4c4f58', cross: '#24d850', band: '#1cac44', jewel: '#24d850', face: '#d8d8d8', eye: '#1c9438', hair: '#64666c', pendant: '#1cb448' } },
  ],

  // --- Lo-Ki Caps: KiBuu
  kfcaff329: [
    { name: 'OG Prototype', finish: { body: '#d880b0', tooth: '#e4d0c8' } },
    { name: 'KiBlasted', finish: { body: { ...flaked('#e02c5c', '#7c6cf4', 0.35), clear: 0.3 }, eye: '#4c3c74', pupil: '#4c3c74', tooth: '#ec7c94', tongue: '#1c141c' } },
    { name: 'Kiffracted', finish: { body: metal('#8c9298', '#d4e4f4', 0.2), pupil: '#dc2018', tooth: WHITE, hole: '#2c2c30' } },
    { name: 'Cryclops', art: 'kibuucyclops', finish: { body: '#7c1428', eye: '#74142c', pupil: '#74142c', mouth: '#4c0c1c', tongue: '#5c1428', tooth: WHITE } },
    { name: 'All American', finish: { body: '#c08c64', brow: '#ecc418', horn: '#ecc418', pupil: '#1b191c', tongue: '#241418', mouth: '#1c1418', tooth: WHITE } },
  ],

  // --- Sludgekidd: Combutiskull
  k466c4e2d: [
    { name: 'Flame', finish: { body: clear('#a41c14', 0.5), skull: clear('#6c0f0e', 0.3), socket: '#38080c', spike: clear('#8c1c24', 0.5) } },
    { name: 'Iceberg', finish: { body: clear('#1c9c98', 0.5), skull: { c: '#3cb8a4', clear: 0.3, flake: '#b4ece0', density: 0.12 }, socket: '#107068', spike: clear('#2c98a4', 0.5) } },
    { name: 'Golden Flame', finish: { body: clear('#988a4c', 0.55), skull: flaked('#382c1c', '#c89034', 0.25), socket: '#17120e', spike: clear('#8c7840', 0.5) } },
    { name: 'Black Friday', finish: { body: clear('#c4ccd0', 0.7), skull: flaked('#1f2228', '#a4b0b8', 0.14), socket: '#0e0f13', spike: clear('#8c949c', 0.5) } },
    { name: 'Grass is Greener', finish: { body: clear('#c0d02c', 0.6), skull: flaked('#3c7c1c', '#8cc45c', 0.15), socket: '#1c4410', spike: clear('#a4bc4c', 0.5) } },
  ],

  // --- Archetype: Xiro
  kf59c67: [
    { name: 'Beam', finish: { body: '#ecc01c', crest: '#ecc82c', wing: '#f0a01c', beak: '#ecdcb0', claw: '#ecdca0' } },
    { name: 'Heirloom', finish: { body: metal('#50525c'), eye: metal('#50525c'), pupil: metal('#5c5e68'), shine: metal('#5c5e68') } },
    { name: 'Scarlet Head', finish: { body: '#34386c', head: '#ec6434', beak: '#1f1d20', eye: { ...marble('#d0a040', '#e4c070'), clear: 0.3 } } },
    { name: 'Plasma', finish: { body: clear('#8c1420', 0.3), crest: marble('#8c1420', '#8c1420', '#4c4a50'), eye: '#9c1c24', beard: '#232226', beak: '#1c1b1f', claw: '#232226' } },
    { name: 'Gherkin', finish: { body: '#5c9cb0', crest: marble('#5c9cb0', '#5c9cb0', '#d04c74'), beard: '#d04870', wing: '#9ca4b0', beak: '#232226', claw: '#d04870' } },
  ],

  // --- Booper-Omniclectic: Colonel V2
  k7b0f079f: [
    { name: 'Honeywell & Co', finish: { body: '#8c8e90', rim: '#a81c3c', lens: '#ccd4d4', stache: '#d4d0c8' } },
    { name: 'Clockwork Blue', finish: { body: '#1c3490', nose: '#4c3c40', rim: metal('#a0704c'), lens: metal('#c4b8a0'), stache: '#8c7468' } },
    { name: 'Kind of Teal', finish: { body: '#105c68', nose: '#5c9c9c', rim: '#a8c8c8', lens: '#1c7480', stache: '#9cb4b4' } },
    { name: 'Kind of Red', finish: { body: '#941020', nose: '#cc2430', rim: '#f08478', lens: '#7c2838', stache: '#f07468' } },
    { name: 'Toxic Ex', finish: { body: '#383c44', rim: { c: '#b0ec2c', glow: '#b0ec2c' }, lens: { c: '#1cd834', glow: '#1cd834' }, stache: '#343840', tooth: '#5c6068' } },
  ],

  // --- Craftkey: Mr.Soma
  kca052e15: [
    { name: 'Stardust', art: 'somatuxedo', finish: { body: '#e8d090', hat: { c: ['#4c1018', '#7c1c28', '#5c1c4c'], mix: 'marble', flake: '#e0a04c', density: 0.2 }, gill: '#ecdcd4' } },
    { name: 'Hollyhorn', art: 'somaholly', finish: { body: '#ecc09c', hat: '#ece4cc', gill: '#c41c24', eye: '#28181a', nose: '#d42c34' } },
    { name: 'Adrift', art: 'somamask', finish: { body: '#5c3c8c', nose: '#a4545c', hat: { ...marble('#b48cd0', '#ecdcf0', '#9c6cc0', '#d8b0e0'), scale: 2.2 }, gill: '#d8b8dc' } },
    { name: 'Stareye', art: 'somareptile', finish: { body: '#6c5cc4', hat: { ...marble('#a49cec', '#b8c0f4'), clear: 0.3 }, gill: '#7c6cc8' } },
    { name: 'Pumpy', art: 'somapumpkin', finish: { body: '#ec7420', hat: '#28262b', gill: '#2c9430' } },
  ],

  // --- Frumpzkeys: Runeclack v1
  k223d9730: [
    { name: 'First Giveaway', finish: { body: '#4c4c50', slot: '#232226', horn: '#c02438' } },
    { name: 'Miami Pink', finish: { body: '#f080b0', slot: '#e06ca0', horn: '#1c7c84' } },
    { name: 'Creamy Yellow', finish: { body: '#f2e88c', horn: '#ecebe0' } },
    { name: 'Laser Red Horns', finish: { body: '#2c1c54', slot: '#148c84', horn: '#c41c2c' } },
    { name: 'Gummy UV Pink', finish: { body: { ...flaked('#f05c80', '#f4c85c', 0.14), clear: 0.4 }, horn: '#f0dce0' } },
  ],

  // --- Hunger Work Studio: Moose
  kbbecd824: [
    { name: 'Copper', finish: { body: metal('#7c4c34') } },
    { name: 'Escape/Fn Pair Purple', finish: { body: '#4028a4' } },
    { name: 'Green on Grey', finish: { body: '#6c6c74', moose: '#1ca070' } },
    { name: 'Frosted Red', finish: { body: marble('#e0a4a8', '#ecc0c0', '#e4b0b0', '#d86c70'), moose: clear('#dc848c', 0.3) } },
    { name: 'Mint Green', finish: { body: '#64c498' } },
  ],

  // --- Jelly Key: Analog Archive
  k75355301: [
    { name: 'Summer Jam - 1u', finish: { body: '#1cacdc', platter: clear('#8cbcd0', 0.4), record: '#9cc4d4', groove: '#5c9cbc', hub: '#c0ccd4', knob: WHITE, post: '#8c98ac', arm: '#a8b4c4', head: '#f0b81c', button: '#202024', ring: '#f0a02c', speaker: '#a8acb0', grille: '#98a0a8' } },
    { name: 'Red Alert - 1u', finish: { body: '#ecebe8', platter: '#e02c34', record: '#f0d8d8', groove: '#f4f2f0', hub: WHITE, knob: '#d8242c', post: '#dc242c', arm: '#232226', head: '#232226', button: '#a01c20', ring: '#232226', speaker: '#d0d4d4', grille: '#d42028', foot: '#d42028' } },
    { name: 'Jungle Boogie - 1u', art: 'analogjungle', finish: { body: '#ece4c0', platter: clear('#c8ccc0', 0.4), record: '#b0a898', groove: '#1ca8a4', hub: '#ece4c0', knob: '#5ca840', post: '#2c8c3c', arm: '#ece4b0', head: '#232226', button: '#5ca840', ring: '#4c9c3c', speaker: '#ece4c4', grille: '#28282c' } },
    { name: 'Retro Pop - 1u', finish: { body: '#f0e0a8', platter: clear('#ecd4b0', 0.4), record: '#e8cca4', groove: '#ec8430', hub: '#ecd040', knob: '#ec7030', post: '#1c4ca4', arm: '#e45c28', head: '#ecc824', button: '#ec7c3c', ring: '#9ca4ac', speaker: '#ec7c3c', grille: '#1c4ca4', foot: '#e46c30' } },
    { name: 'Cyber Acid - 1u', art: 'analogacid', finish: { body: '#e4e8e8', platter: clear('#a4b42c', 0.4), record: '#94a828', groove: '#3c4420', hub: WHITE, knob: WHITE, post: '#7c848c', arm: '#d0dc34', head: '#a0a8ac', button: '#c4d42c', ring: '#c8d830', speaker: '#4c545c', grille: '#b4c42c' } },
  ],

  // --- Jelly Key: Magician Klown
  k6fe381ee: [
    { name: 'Americana', art: 'klownpowder', finish: { body: '#b0242c', suit: '#1c3c94', curl: WHITE, puff: '#cc2c34', quilt: '#2450a8', check: '#dce4ec', pearl: WHITE, frame: '#44587c', lens: '#1c342c', star: '#ecd838', iris: '#28344c', face: '#f4a8b4', nose: '#e8708c', tongue: '#dc2c38', finger: '#38bc5c', cuff: '#1c2838' } },
    { name: 'Magician Klown - Red Rubicon', finish: { body: '#9c1c20', suit: '#8c181c', curl: '#d03028', puff: '#b0241f', quilt: '#c02824', check: '#8c1c1c', pearl: '#ece4dc', frame: '#a04840', lens: '#b83430', star: '#ecdcd4', iris: WHITE, face: '#ece4e0', nose: '#c42c2c', tongue: '#d4343c', finger: '#dcd0c8', cuff: '#b89484', button: '#d8b09c' } },
    { name: 'Magician Klown - Flame White', art: 'klowncracks', finish: { body: '#c8ccd0', suit: '#dcdee0', curl: '#ecedec', quilt: '#e4e6e6', pearl: '#ecedec', frame: '#b4bac0', lens: '#23262c', star: '#ecedec', iris: '#dcdee0', face: '#d0d4d8', nose: '#e8702c', tongue: '#e4e6e6', mouth: '#23262c', finger: '#e0e2e4', cuff: '#ec7430', pom: '#50565e', button: '#a4aab0' } },
    { name: 'Magician Klown - Green Abyss', art: 'klownslime', finish: { body: '#1ca878', suit: '#a0dc34', curl: '#a8e038', puff: '#28292c', quilt: '#b4e83c', check: '#28292c', pearl: '#28292c', frame: '#303136', lens: '#28292c', star: '#c4d83c', iris: '#ec4c2c', face: '#e4e6e4', nose: '#303136', tongue: '#e85048', ruffle: '#98d838', finger: '#ec7038', cuff: '#28292c', pom: '#ecebe4', button: '#28292c' } },
    { name: 'Magician Klown - Orange Ghoul', finish: { body: '#2c9438', suit: '#2c9438', curl: '#f4903c', puff: '#d83c34', quilt: '#30a444', check: '#2c2c30', frame: '#6c74b4', lens: '#8c90bc', star: '#c8cce4', iris: '#d4d8ec', face: '#605f7c', nose: '#232228', tongue: '#7880cc', pearl: '#ecebe4', finger: '#f4903c', cuff: '#dc3c30', pom: '#8088c0', button: '#7078b8' } },
  ],

  // --- SodieCaps: Freakjams
  k7b28626: [
    { name: 'Mischief Night \'25', finish: { body: '#545458', inner: '#1f1e22', mask: '#d0d0d4', skull: '#7c7c80', orb: '#a8a8ac', tooth: WHITE, torn: '#a4a4a8', flesh: '#404044', wrap: '#d0d0d4' } },
    { name: 'Jason', art: 'freakjason', finish: { body: '#a87c54', inner: '#1f1e22', mask: '#ece8e4', skull: '#ece6e0', torn: '#e8e0d8', flesh: '#ece6e0', wrap: '#ece6e0' } },
    { name: 'III', finish: { body: metal('#787c84'), inner: metal('#a0a4ac'), mask: metal('#3c4048'), eye: '#f0f2f6', nose: metal('#8c9098'), skull: metal('#9ca0a8'), torn: metal('#7c8088'), flesh: metal('#585c64'), wrap: metal('#888c94'), orb: metal('#50545c') } },
    { name: 'Hypercharged', finish: { body: '#5460c0', inner: '#38a4ac', mask: '#e8e6e4', eye: '#3ca8a8', nose: '#d8d0cc', claw: '#38a0a4', skull: '#38a49c', orb: '#e8e6e4', tooth: '#48b4ac', torn: '#ec3c9c', flesh: '#d43c94', wrap: '#3498a4' } },
    { name: 'Dark Whisper', finish: { body: '#40386c', inner: '#7c74a8', mask: '#b8a8d4', eye: '#a090c0', nose: '#9888b8', claw: '#dcd8e0', skull: '#e0d8dc', orb: '#b8a8cc', tooth: '#e8e2e4', torn: '#bca4d0', flesh: '#b4a0c8', wrap: '#e0dce4' } },
  ],

  // --- Bad Habit Caps: The Shade
  k3f2a08f9: [
    { name: 'Galactic Blue', finish: { body: flaked('#181c28', '#38507c', 0.1), face: flaked('#34466c', '#7c9cd0', 0.2), lip: '#232c44' } },
    { name: 'Redactish', finish: { body: marble('#38383a', '#6c6c70', '#232325', '#4c4c50'), eye: marble('#8c8c90', '#5c5c60', '#a4a4a8'), tooth: marble('#8c8c90', '#5c5c60', '#a4a4a8') } },
    { name: 'Heart Gold', finish: { body: metal('#8c8438', '#c8bc5c', 0.1), face: { ...marble('#948a3c', '#5c4c28', '#a89c48'), metal: true }, lip: '#5c3430', eye: '#dc4c84', tooth: '#d44c84' } },
    { name: 'The Iced', finish: { body: clear('#e0e4e8', 0.7), lip: clear('#d84c58', 0.4), eye: clear('#c83440', 0.4), tooth: clear('#ecd0d4', 0.5) } },
    { name: 'Bloodlust', art: 'shadeblots', finish: { body: '#ecebe8', face: '#dcdcda', lip: '#dc2430', eye: '#dc2c48', tooth: '#2c2b2e' } },
  ],

  // --- Bogan Caps: Blindbag
  k9552cb5: [
    { name: '24de-K', finish: { body: '#232226', bag: '#ecebea', eye: '#1d1c20', pupil: '#38373c', tooth: '#e4e2de', gold: metal('#ac7c3c'), tongue: '#28272b' } },
    { name: 'Alice in Wonderbags', finish: { body: '#7030a0', eye: '#a4b02c', pupil: '#23231a', gum: '#e488c4', tooth: WHITE, gold: '#c4bc7c', tongue: '#982c24' } },
    { name: 'Superblue/ Cyanoacrylate', finish: { body: '#2c2c2e', eye: '#88888c', gum: '#7c787c', mouth: '#2c2a2e', tooth: '#e4e4e2', tongue: '#2c90ac' } },
    { name: 'Pickle Juice', finish: { body: clear('#a8b030', 0.5), eye: clear('#c0c468', 0.4), gum: clear('#98a030', 0.4), mouth: '#747c28', tooth: '#d0e4d4', tongue: '#646c28' } },
    { name: 'White Trash', art: 'blindbaggoo', finish: { body: '#dce0b0', eye: '#cc6078', pupil: '#ecdce0', gum: '#30443c', tooth: '#d8e480', tongue: '#94749c' } },
  ],

  // --- haoN: Slayer
  k6f1c377: [
    { name: 'OG', finish: { body: '#38284c', helm: metal('#583090'), eye: '#a01c1c', horn: '#e4dcc0', tip: '#dc5044', tusk: '#e8c0a0', jaw: '#3c2850', tongue: '#e8503c', spike: '#e05840' } },
    { name: 'Unholy', art: 'slayerrust', finish: { body: '#4c4a38', helm: '#54543c', stud: '#8c8858', horn: '#bcac74', tip: '#34c028', tusk: '#c0b07c', tongue: '#34c028' } },
    { name: 'Nervewrecker', art: 'slayerlime', finish: { body: '#5c6068', helm: metal('#54389c'), stud: '#d0dc30', horn: '#e4e4dc', tusk: '#d0dc30', jaw: '#48307c', tongue: '#54389c' } },
    { name: 'Handarbeit 1', finish: { body: marble('#2c4490', '#2c4490', '#4c3494', '#c86c34'), helm: '#d82c3c', stud: '#f09844', eye: '#28283c', horn: '#5444ac', tip: '#5c4cb8', tusk: '#4c3ca4', jaw: '#cc2838', tongue: '#a0dc30', spike: '#f08c2c' } },
    { name: 'Grave Digger', art: 'slayerstripes', finish: { body: '#28272b', helm: '#2c2b2f', eye: '#5c1420', horn: '#d04464', tip: '#e87090', tusk: '#f0a8b8', tongue: '#38262c', spike: '#2c2b2f' } },
  ],

  // --- LandCaps: Barong v2
  k9445d5fe: [
    { name: 'Signature', finish: { body: '#e09414', band: '#fcc83c', gem: '#24ac98', face: '#dc3414', edge: '#f49c38', ring: '#ece8e4', iris: '#e48c34', pupil: '#28282c', lip: '#d84870', tooth: WHITE, beard: '#232226' } },
    { name: 'Stoneborn', finish: { body: '#34444f', band: '#6c8290', gem: '#8ca0ac', face: '#4c606e', edge: '#94a8b4', ring: '#e43c24', iris: '#b82c1c', pupil: '#ec5438', tooth: '#e8442c' } },
    { name: 'Ignite', art: 'barongembers', finish: { body: '#332c48', band: '#5c5478', gem: '#7c6c94', edge: '#f08c3c', face: '#e85420', wing: '#c44430', ring: '#ec7030', iris: '#30303c', pupil: '#6c7c8c', lip: '#dc4c24', tooth: '#e8602c', fang: '#f0843c' } },
    { name: 'Oblivion', art: 'barongodd', finish: { body: '#1c3444', band: '#446478', gem: '#dcd038', edge: '#c8d8dc', face: '#64808c', wing: '#849ca4', ring: '#d83c28', pupil: '#dcecf0', lip: '#84a0a8', tooth: '#d4e0e4', beard: '#2c4450' } },
    { name: 'Cosmos', finish: { body: metal('#2c2e38', '#d8b85c', 0.1), band: metal('#70788c', '#d8b85c', 0.06), gem: metal('#8c94b0'), face: metal('#444858', '#d8b85c', 0.06), edge: metal('#98a0b8'), ring: metal('#6478c8'), iris: metal('#4858a0'), pupil: '#c8d4f4', lip: metal('#5c6278'), tooth: metal('#a8b0c4') } },
  ],

  // --- Mastonon.kaps: ShittierFace
  k1fb8c096: [
    { name: 'O2 Hungry', finish: { body: marble('#dcb07c', '#cc9864', '#e4c08c'), iris: '#7ca43c', lip: '#b06454' } },
    { name: 'Blacked', finish: { body: '#4c4d50', eye: '#e8e8e6', iris: '#e8e8e6', tooth: '#6c6d70', mouth: '#28282a', tongue: '#505154' } },
    { name: 'Bluechewed', art: 'shittierstraps', finish: { body: '#dcd4b8', eye: '#d4dce4', iris: '#3c68dc', lip: '#dc948c', mouth: '#a85c5c', tooth: '#e4d0bc', tongue: '#dc8c88' } },
    { name: 'Nightmare Before Keebs 2023', finish: { body: clear('#40cc40', 0.4), eye: '#b0e43c', iris: '#b0e43c', lip: '#984458', mouth: '#4c1424', tongue: '#b0386c' } },
    { name: 'The Green Machine', art: 'shittierveins', finish: { body: '#20a844', iris: '#947420', lip: '#232226', mouth: '#1d1420', tongue: '#7030ac', tooth: WHITE } },
  ],

  // --- MUBAI: Fluid Mask
  k294fd343: [
    { name: 'OG Sample', finish: { body: '#232226', can: '#d8d8d8', disc: '#232226' } },
    { name: 'Toxic', art: 'fluidtoxic', finish: { body: '#232226', mask: '#b8dc1c', cross: '#b8dc1c', cap: '#b8dc1c', brim: '#28272b', skull: '#28272b', disc: '#b8dc1c', drip: '#28272b' } },
    { name: 'Ghost', art: 'fluidghost', finish: { body: '#232226', mask: '#e0e0e2' } },
    { name: 'Light', art: 'fluidlight', finish: { body: '#2c2c30', cross: '#d8342c', eye: '#2c2c30', cap: '#38383c', skull: '#e4e4e4', can: '#dcd8d4', disc: '#dcd8d4', drip: '#f0b830' } },
    { name: 'Light R', art: 'fluidgrin', finish: { body: '#2c2c30', cross: '#d8342c', eye: '#2c2c30', cap: '#38383c', skull: '#e4e4e4', can: '#b0a8a4', disc: '#dcd8d4', drip: '#f0b830' } },
  ],
};
