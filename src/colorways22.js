// Colorways matched by eye to archive photos, for the sculpts in models42.js and
// models43.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });
const PSY_INK = { c: '#1d1c20', matte: true };

export const MATCHED22 = {
  // --- Smyleey x Godmade: Junkoo
  kce84c2a9: [
    { name: 'PEW EW', finish: { body: '#43307c', ear: '#2cb4c4', tuft: '#d8323c', strap: '#f0c4cc', frame: '#30b8c8', lens: '#e0284c', nose: '#dc3440', mouth: '#241a48', tongue: '#e0303c', tooth: '#f0ece8', seam: '#d03044' } },
    { name: 'ARCTEEC', finish: { body: '#e6e6e6', ear: '#f0f0f0', frame: '#f6f6f6', lens: '#18181b', spot: '#f8f8f8', mouth: '#18181b', tongue: '#d8d8d8', tooth: '#f4f4f4' } },
    { name: 'FYOOSE 2.0', finish: { body: '#62d6ac', ear: '#8ce4c8', tuft: '#54488c', strap: '#54488c', frame: '#c8f0e4', lens: '#5c4c94', nose: '#50448c', spot: '#a0ecd0', mouth: '#26262c', tongue: '#dce4dc', seam: '#b8f0dc' } },
    { name: 'WEETCH', finish: { body: '#f2d69c', ear: '#f4f0ec', tuft: '#64489c', strap: '#54408c', frame: '#f6f2f0', lens: '#7c5cb4', nose: '#5c4494', spot: '#f6f0e4', mouth: '#6c4ca4', tongue: '#ece6e0', seam: '#f4ece4' } },
    { name: 'CANDEEY', finish: { body: '#efe6d0', ear: '#84dcbc', tuft: '#ec94b4', strap: '#f094b4', frame: '#74d8b4', lens: '#9c60c4', nose: '#f0cc6c', spot: '#f4dc88', mouth: '#a468c4', tongue: '#7cd8b8', tooth: '#f4f0e8', seam: '#f0d480' } },
  ],
  // --- Smyleey x Godmade: Saytoon
  k6777a997: [
    { name: 'PEW EW', finish: { body: '#43307c', eye: '#f2eef0', iris: '#e4e0e8', nose: '#e0303c', mouth: '#1e1838', tooth: '#e8d8dc', tongue: '#2cb8c8', lip: '#e42c44', hand: '#e03040', ear: '#dc3040', pad: '#d83444', stripe: '#30b8c8', band: '#5c3c8c', spot: '#e08ca0' } },
    { name: 'ARCTEEC', finish: { body: '#e8e8e8', eye: '#f6f6f6', iris: '#17171a', nose: '#b4b4b8', mouth: '#17171a', tooth: '#f4f4f4', tongue: '#b8b8bc', lip: '#c8c8cc', hand: '#f0f0f0', ear: '#b8b8bc', pad: '#f2f2f2', stripe: '#f2f2f2', band: '#e8e8e8', spot: '#b4b4b8' } },
    { name: 'FYOOSE 2.0', finish: { body: '#62d6ac', eye: '#e8f2ec', iris: '#54488c', nose: '#54488c', mouth: '#26262c', tooth: '#e0ece4', tongue: '#dce8e2', hand: '#90e4c8', ear: '#54488c', stripe: '#e4f0ea', spot: '#a4ecd4' } },
    { name: 'WEETCH', finish: { body: '#f0d094', eye: '#f4f1ee', iris: '#7850b0', nose: '#64489c', mouth: '#7852b0', tooth: '#f4f0ea', tongue: '#eeebe6', ear: '#5c4494', spot: '#f0dcb4' } },
    { name: 'CANDEEY', finish: { body: '#efe6d4', eye: '#f2d884', iris: '#9c5cc0', nose: '#ec84a8', mouth: '#a464c4', tooth: '#f4d874', tongue: '#f2d478', lip: '#f4e0a0', hand: '#88dcc0', ear: '#ec90b0', pad: '#84dcbc', stripe: '#f4ece4', band: '#ec94b4', spot: '#f4ecdc' } },
    { name: 'CEARPEE', finish: { body: '#9a9482', eye: '#f2f0ea', iris: '#1b1a1d', nose: '#d8cbb0', mouth: '#8c8d78', tooth: '#f0eee4', tongue: '#dad2be', lip: '#dcd4c2', hand: '#ece8dc', ear: '#d6cab2', pad: '#efeade', stripe: '#9a9482', band: '#a8a28e', spot: '#e6e0d2' } },
    { name: 'WEETCH 2', finish: { body: '#7e5fa0', eye: '#f2f0f2', iris: '#7c58ac', nose: '#e2b050', mouth: '#ecc048', tooth: '#f0eef0', tongue: '#d2d0d4', lip: '#dcdade', hand: '#ececf0', ear: '#e8b850', pad: '#ecc460', stripe: '#e4ac50', band: '#e4ac50', spot: '#d8d6dc' } },
  ],
  // --- Smyleey x Godmade: Patris
  k97a106db: [
    { name: 'Mono', finish: { body: { c: ['#2a2a2d', '#2e2e31', '#77777c', '#b4b4b8'], mix: 'fade', axis: 'z' }, halo: '#eeeeee', eye: '#18181a', mouth: '#2a2a2c', cross: '#ececec', candle: '#d0d0d2', blob: '#a8a8b0' } },
    { name: 'Violent Purge', finish: { body: { c: ['#36488c', '#3c4a94', '#7c3c78', '#e43458'], mix: 'fade', axis: 'z' }, halo: '#f0e8e8', eye: '#8cd8c4', cross: '#ec2c58', candle: '#e43458', blob: '#c83060' } },
    { name: 'Sadist Purge', finish: { body: { c: ['#f0305c', '#f0345f', '#c43c84', '#94488c'], mix: 'fade', axis: 'z' }, halo: '#f4ecec', eye: '#84d8c4', cross: '#f090a8', candle: '#d898b8' } },
    { name: 'Vintage', finish: { body: '#c4b8b0', halo: '#ece6e2', eye: '#1c1a1b', cross: '#1c1a1b', candle: '#d8cec8' } },
    { name: 'Twilight', finish: { body: { c: ['#5c646c', '#6c747c', '#848c94', '#98a0a8'], mix: 'fade', axis: 'z' }, halo: '#eef0f0', eye: '#58ccc4', cross: '#60d4cc', candle: '#5c646c' } },
  ],
  // --- Smyleey x Godmade: Filii
  keda250c1: [
    { name: 'Mono', finish: { body: { c: ['#28282b', '#2c2c30', '#4c4c52', '#6c6c72'], mix: 'fade', axis: 'z' }, goo: '#17171a', cross: '#ece8e6', hole: '#1c1c1f' } },
    { name: 'Violent Purge', finish: { body: { c: ['#36488c', '#3c4890', '#c03468', '#ec3458'], mix: 'fade', axis: 'z' }, goo: '#94dcc0', cross: '#f0ecea', hole: '#2c3468' } },
    { name: 'Sadist Purge', finish: { body: { c: ['#f0305c', '#f0345f', '#c04088', '#94488c'], mix: 'fade', axis: 'z' }, goo: '#90dcc0', cross: '#f0eaea', hole: '#b02450' } },
    { name: 'Vintage', finish: { body: { c: ['#a49488', '#b4a69a', '#ccc0b8', '#d8cec8'], mix: 'fade', axis: 'z' }, goo: '#1a191b', cross: '#ece6e4', hole: '#6c5c52' } },
    { name: 'Twilight', finish: { body: { c: ['#4c545c', '#5c646c', '#8c949c', '#a4acb0'], mix: 'fade', axis: 'z' }, goo: '#54ccc8', cross: '#eef0f0', hole: '#30363c' } },
  ],
  // --- Smyleey x Godmade: Sancti
  k317b9faf: [
    { name: 'Mono', finish: { body: { c: ['#28282b', '#2a2a2d', '#34343a', '#5c5c62'], mix: 'fade', axis: 'z' }, goo: '#d4d4d8', hand: '#ece8e6', nail: '#17171a', hole: '#17171a' } },
    { name: 'Violent Purge', finish: { body: { c: ['#36488c', '#384a90', '#d03064', '#ec3458'], mix: 'fade', axis: 'z' }, goo: '#94dcc0', hand: '#e4dcda', cross: '#f0ecea', nail: '#3c54ac', hole: '#262c5c' } },
    { name: 'Sadist Purge', finish: { body: { c: ['#f0305c', '#f0345f', '#a84488', '#84468c'], mix: 'fade', axis: 'z' }, goo: '#90dcc0', hand: '#e8e0de', cross: '#f0eaea', nail: '#3c54ac', hole: '#a0204c' } },
    { name: 'Vintage', finish: { body: { c: ['#a49488', '#b4a69a', '#ccc0b8', '#d8cec8'], mix: 'fade', axis: 'z' }, goo: '#1a191b', hand: '#e6dedc', cross: '#ece6e4', hole: '#5c4e46' } },
    { name: 'Twilight', finish: { body: { c: ['#4c545c', '#646c74', '#848c94', '#98a0a4'], mix: 'fade', axis: 'z' }, goo: '#54ccc8', hand: '#e8eaea', cross: '#f0f2f2', hole: '#2c3238' } },
  ],
  // --- Mad Labs Keycaps: Sinister
  k5341c416: [
    { name: 'IronJeddo', finish: { body: metal('#48484c'), eye: '#e07c38', tooth: '#e8905c' } },
    { name: 'Witch', finish: { body: '#6a2ca8', eye: '#e4d48c', tooth: '#eef0f0' } },
    { name: '1990', seed: 3, finish: { body: { c: ['#2a282c', '#b84468', '#2c2a2e'], mix: 'marble' }, cap: '#7c9490', visor: { c: ['#e8eeec', '#e8eeec', '#e8eeec', '#8cdc94'], mix: 'fade', axis: 'x' }, phone: { c: ['#d4d8e0', '#343036', '#2a282c'], mix: 'fade', axis: 'x' }, skin: { c: ['#e0e0e8', '#e4e4ec', '#5c9470'], mix: 'fade', axis: 'x' }, nose: '#f0eef0', lip: '#d8dce8', eye: '#8cc494', tooth: '#b4e08c' } },
    { name: 'copr6027', finish: { body: metal('#8c5040'), eye: '#98c8dc', tooth: '#9cccdc' } },
    { name: 'coprtina', art: 'madlabspatina', finish: { body: metal('#84503c'), eye: '#5c8c7c', tooth: '#7c9478' } },
  ],
  // --- Mad Labs Keycaps: Pillage The Village
  k9cfc1f8b: [
    { name: 'First Raid', finish: { body: '#885c3c', helm: '#7c8898', horn: '#eceae6', brow: '#f0ebdf', knob: '#a8683c', band: '#a8683c', shield: '#7c5840' } },
    { name: 'coprtina', art: 'madlabspatina', finish: { body: metal('#84503c'), horn: '#2c94c0', band: '#3ca0c4' } },
    { name: 'Copr6027', finish: { body: metal('#8c5040'), horn: '#7cc0cc', band: '#7c9cb4' } },
    { name: 'ironJeddo', finish: { body: metal('#3c3c40'), horn: '#d0603c', band: '#c07848' } },
    { name: 'Split skull', finish: { body: { c: ['#232327', '#dfe5e6'], mix: 'split', clear: 0.35 }, horn: { c: ['#f0f0f0', '#d8dfe0'], mix: 'split' } } },
  ],
  // --- Mad Labs Keycaps: Computer Love
  k4d2fbca6: [
    { name: 'First Love', finish: { body: { c: ['#7c808c', '#7c808c', '#a86874'], mix: 'fade', axis: 'x' }, plate: '#ece6dc', face: '#f0e8dc', iris: '#2a2628' } },
    { name: 'Pretty face took my green', finish: { body: { c: '#b4e08c', glow: '#a4f07c' }, plate: '#1cb488', face: '#eceaf2', iris: '#2c6c54' } },
    { name: 'Dark Love', finish: { body: '#2c2a2d', plate: '#a82438', face: '#f0e8dc', iris: '#2a2628' } },
    { name: 'copr6027', finish: { body: metal('#8c5040'), plate: '#84c4d4' } },
    { name: 'IronJeddo', finish: { body: metal('#48484c'), plate: '#b45c30' } },
  ],
  // --- Mad Labs Keycaps: Visitor
  k18df72ea: [
    { name: 'OG', finish: { body: '#333337', head: '#8c929c', eye: '#24242a' } },
    { name: 'MG', finish: { body: { c: ['#8cc0c4', '#c87c84', '#c86c78'], mix: 'fade', axis: 'x' }, head: '#c89088', eye: '#3c2c30' } },
    { name: 'Pewpew GA', finish: { body: '#38346c', head: '#4cb8e0', eye: '#d4485c' } },
    { name: 'copr6027', finish: { body: metal('#8c5040'), eye: '#90b4bc' } },
    { name: 'IronJeddo', finish: { body: metal('#48484c'), eye: '#e08448' } },
  ],
  // --- Mad Labs Keycaps: Critical Damage
  kf8f134b7: [
    { name: 'OG', finish: { body: '#333337', skull: '#d8d8dc', eye: '#b8344a' } },
    { name: 'copr6027', finish: { body: metal('#8c5040'), eye: '#84bccc' } },
    { name: 'laserblast', finish: { body: '#3c2c84', skull: '#30b4d4', eye: '#a85c4c' } },
    { name: 'IronJeddo', finish: { body: metal('#48484c'), eye: '#c86c34' } },
    { name: 'Witch', finish: { body: '#6a2ca8', skull: '#e8e8ea', eye: '#d8cc98' } },
  ],

  // --- Mad Labs Keycaps: Dogo
  kf308c68b: [
    { name: 'IronJeddo', finish: { body: '#4a4a4c', eye: '#d06c2c', nose: '#dc5c28', drool: '#c8602c' } },
    { name: 'copr6027', finish: { body: metal('#8c4832'), eye: '#7cc0dc', drool: '#78bccc', shade: '#4c2218' } },
    { name: 'Witch', finish: { body: '#5c34ac', eye: '#1c1a24', nose: '#f4f2f2', tusk: '#f2f0ee', drool: '#c4a440', shade: '#2c1660' } },
    { name: 'nightmare', finish: { body: '#38383a', eye: '#c43838', nose: '#f0eeec', tusk: '#eceae8', drool: '#dc3828', shade: '#161618' } },
    { name: 'Pew Pew', finish: { body: '#34307c', eye: '#e04838', nose: '#48c0ec', tusk: '#44bce8', drool: '#e04838', shade: '#1a1848' } },
  ],
  // --- Maison of the West: “Voir” Resin Drawn Blank
  k9393cede: [
    { name: 'Cocogoat', art: 'voircocogoat', finish: { body: '#f6e6cc' } },
    { name: 'OG Kaguya Shinomiya', art: 'voirkaguya', finish: { body: '#ece8ea' } },
    { name: 'Chika Fujiwara (left eye Chaser Variant)', art: 'voirchika', finish: { body: '#f0b8d0' } },
    { name: 'Alter', art: 'voiralter', finish: { body: '#c8b07c' } },
    { name: 'Millennium Puzzle', art: 'voirpuzzle', finish: { body: { c: '#b4dcec', clear: 0.6 } } },
    { name: 'OG Kaguya Shinomiya (Blush)', art: 'voirkaguyablush', finish: { body: '#f0eceb' } },
    { name: 'How Cute', art: 'voircute', finish: { body: '#ece8e0' } },
    { name: 'Chika Fujiwara (left eye)', art: 'voirchika', finish: { body: '#ecb0c8' } },
    { name: 'Chika Fujiwara (right eye)', art: 'voirchikaright', finish: { body: '#ecb4cc' } },
    { name: 'Chika Fujiwara (right eye Chaser Variant)', art: 'voirchikachaser', finish: { body: '#eca8c0' } },
  ],
  // --- Maison of the West: Thelonius
  kf2a9768: [
    { name: 'Corduroy', art: 'thelonbib', finish: { body: '#dc2c30', bear: '#9c5c2c', belly: '#2c8c78', muzzle: '#e4c08c' } },
    { name: 'Beach Day', art: 'thelonbeach', finish: { body: clear('#1c68b4', 0.25), bear: '#d8a47c', leg: '#d0202c', foot: '#dcac88' } },
    { name: 'Topography', art: 'thelonheat', finish: { body: '#dcdad4', bear: '#4c3c9c' } },
    { name: 'Jack Skellington', art: 'thelonjack', finish: { body: '#8c8c90', bear: '#efe8d8', belly: '#2a282c', foot: '#3c383a' } },
    { name: 'California State Flag LA ‘23', art: 'thelonflag', finish: { body: '#cce8f0', bear: '#6c5450', eye: '#3c2c2c' } },
  ],
  // --- Maison of the West: Como La Flor
  k49b69cc2: [
    { name: 'Selena', finish: { body: { c: '#f4e2e0', clear: 0.25 }, rose: '#f45c54', stem: '#2cc490' } },
    { name: 'Bleu', finish: { body: clear('#1c3890', 0.25), top: flaked('#74747c', '#d8d8e4', 0.3), rose: '#4c9ce8', stem: '#1c9478' } },
    { name: 'Soledad', finish: { body: { c: '#e4ecec', clear: 0.4 }, rose: '#ecc02c', stem: '#14706c' } },
    { name: 'Red & White Chi', finish: { body: '#f2f2f2', rose: '#e0202c', stem: '#2a282c' } },
    { name: 'Morado', finish: { body: { c: '#d8e2de', clear: 0.45 }, rose: marble('#4c3c94', '#4c3c94', '#a4a0dc'), stem: '#188468' } },
  ],
  // --- Maison of the West: Cretin
  k80e2b918: [
    { name: 'Cretin', finish: { body: '#4c4648', eye: '#2c8c5c', core: '#1cb848', nose: '#201c1e' } },
    { name: 'Cabron', finish: { body: '#ecd09c', eye: '#8c887c', core: '#f4683c', nose: '#8c7c64' } },
    { name: 'Refuse the Hype', finish: { body: '#a8a29e', eye: '#a4ecbc', core: '#c45ca4', nose: '#a04474' } },
    { name: 'Geekhack', finish: { body: '#403e3e', eye: '#f07828', core: '#f07020' } },
    { name: 'Head in the Clouds', art: 'cretinrot', finish: { body: '#8468bc', eye: '#8c2434', core: '#1c6c5c', nose: '#1c2c30' } },
  ],
  // --- Maison of the West: North Sole
  k63a5c9b9: [
    { name: 'Red & White Chi (Cherry Height)', finish: { body: '#f0f0f2', sole: '#dc2440' } },
    { name: 'DOOM MOOD', art: 'soledoomn', finish: { body: '#2c3240', sole: '#444c60' } },
    { name: 'Summer Pack', finish: { body: clear('#f03c84', 0.25), sole: '#f45ca4' } },
    { name: 'Friday the 13th', art: 'soleblade', finish: { body: '#7c989c', sole: '#38383c' } },
    { name: 'Freddy Krueger', art: 'solejumper', finish: { body: '#e8d8bc', sole: '#e4403c' } },
  ],
  // --- Maison of the West: South Sole
  kbb30caf8: [
    { name: 'Red & White Chi (Cherry Height)', finish: { body: '#f0f0f2', sole: '#dc2c4c' } },
    { name: 'DOOM MOOD', art: 'soledooms', finish: { body: '#2c3240', sole: '#4c5468' } },
    { name: 'Summer Pack', finish: { body: clear('#f03c84', 0.25), sole: '#f45ca4' } },
    { name: 'Chicago Soul', art: 'solechicago', finish: { body: '#f0f2f6', sole: '#e02c2c' } },
    { name: 'Friday the 13th', art: 'solemask', finish: { body: '#7c989c', sole: '#f0e6cc' } },
  ],
  // --- ProjectKey: Void Mask X
  kcc9f1194: [
    { name: 'Glint', finish: { body: metal('#7450dc'), dome: { c: '#d42c40', clear: 0.35 }, pane: { c: '#2c2830', clear: 0.2, flake: '#48e0a0', density: 0.22 } } },
    { name: 'Macaron', finish: { body: '#e8acb8', dome: { c: '#142028', clear: 0.2, flake: '#e83cc4', density: 0.16 }, tooth: '#f6f0ee', can: '#74d4bc', can2: '#f0307c', plug: '#a4bca0', hole: '#5c343c' } },
    { name: 'Jack O Lantern', finish: { body: '#3c3e44', dome: { c: '#f4481c', clear: 0.35, flake: '#ffa050', density: 0.12 }, hole: '#141416' } },
    { name: 'Air Force', finish: { body: '#98a890', dome: { c: '#1c2830', clear: 0.2, flake: '#3cc0b0', density: 0.16 }, hole: '#343c30' } },
    { name: 'Edge Walker', finish: { body: '#d02c28', dome: { c: '#1c9c34', clear: 0.35, flake: '#4cf060', density: 0.12 }, pane: { c: '#144c1c', clear: 0.25, flake: '#4cf060', density: 0.14 }, tooth: '#f6f4f0', can: '#f4a41c', ring: '#f2f0ec', ring2: '#f2f0ec', plug: '#2ca444', hole: '#4c0c10' } },
  ],
  // --- ProjectKey: GunDog
  k42e427c9: [
    { name: 'Metal Blue', finish: { body: metal('#2458a8', '#6ca4f0', 0.18), eye: '#4c2434', gap: '#142c58' } },
    { name: 'Transparent Red', finish: { body: { c: '#ec2434', clear: 0.35 } , eye: '#a80c1c' } },
    { name: 'Gold Marble', art: 'gundogscratch', finish: { body: '#2c2a2c', eye: '#1c1a1c' } },
    { name: 'Light Blue', finish: { body: '#6cc4e0', eye: '#2c6c84' } },
    { name: 'Purple', finish: { body: '#a48ce8', eye: '#5c448c' } },
  ],
  // --- ProjectKey: Boney
  kd6da4d51: [
    { name: 'Turquoise', finish: { body: '#5cdccc', skull: '#686c7c', eye: '#98a09c' } },
    { name: 'Sulley', finish: { body: '#34b0e0', skull: '#7c5ce0', eye: '#8c9078' } },
    { name: 'Divider', finish: { body: '#34343a', skull: '#f46c1c', eye: '#6c6c64' } },
    { name: 'Cherry Blossom', finish: { body: '#ecb8b8', skull: '#f4ece8', eye: '#a8a49c', hole: '#6c5454' } },
    { name: 'Glitter', finish: { body: flaked('#26222a', '#e83cc0', 0.1), skull: metal('#e42cb4'), eye: '#5c5c5c' } },
  ],
  // --- ProjectKey: 3 Eyes Ghost
  k99ec6fde: [
    { name: 'Pure Grey', finish: { body: '#c0ccc8', eye: '#34383a' } },
    { name: 'Plating Gold', finish: { body: metal('#dca428'), eye: '#2c1c08' } },
    { name: 'Phantom Purple', finish: { body: metal('#54448c'), eye: '#14101c' } },
    { name: 'Phantom Blue', finish: { body: metal('#2c5c7c'), eye: '#0c141c' } },
    { name: 'Christmas Limited', finish: { body: metal('#c81c2c'), eye: '#24080c' } },
  ],
  // --- ProjectKey: Evil Bros - Red Oni
  k4f2a677c: [
    { name: 'Skeleton', finish: { body: '#ece4d8', hair: '#d8cebf', horn: '#e0d6c8', gem: '#3c3634', eye: '#4c403c', beard: { c: '#c8bcac', clear: 0.35 }, rope: '#dcd2c2' } },
    { name: 'Fire Boy', finish: { body: '#ecd8bc', hair: '#ec5420', horn: '#f4f0e8', crest: { c: '#f4a044', clear: 0.35 }, gem: '#6c1c0c', eye: '#6c4c40', beard: { c: ['#c84c1c', '#ec7030', '#4c1c14'], mix: 'marble', clear: 0.3 }, rope: '#e04c1c' } },
    { name: 'Joker', art: 'onijoker', finish: { body: '#f2f2f4', hair: '#6cb834', horn: '#d82c30', crest: { c: '#f0f0f4', clear: 0.35 }, gem: '#6c7078', eye: '#8c8c90', beard: { c: ['#d8dce0', '#d02c30', '#e8eaec', '#4c5458'], mix: 'marble', clear: 0.3 }, rope: '#f0b428' } },
    { name: 'Happy Easter', finish: { body: '#f6e8e6', hair: '#ecb0d4', horn: '#dc3478', crest: { c: '#f0a4c8', clear: 0.35 }, gem: '#9c1c4c', eye: '#a44c64', beard: { c: ['#f064b0', '#e42c8c', '#f49ccc'], mix: 'marble', clear: 0.35 }, rope: '#ecd09c' } },
    { name: 'Polar Apostle', finish: { body: '#bcd0f0', hair: '#3c78e4', horn: '#3c74e0', crest: { c: '#7cb0f0', clear: 0.35 }, gem: '#1c4c94', eye: '#64809c', beard: { c: ['#3c88e4', '#7cb8f4', '#1c3c74'], mix: 'marble', clear: 0.35 }, rope: '#3464b4' } },
  ],

  // --- ProjectKey: Evil Bros: Blue Oni
  k1ba10ebb: [
    { name: 'Aqua', finish: { body: '#44a8f0', face: '#cfe4f6', horn: '#f0f2f4', flame: { c: ['#a4dcfc', '#74c0f0', '#3c7cac', '#b8e4fc'], mix: 'marble', scale: 1.8, clear: 0.5 }, eye: '#6c8aa0', rope: '#3088d0', cloth: '#2a78bc', stud: '#ece4d4' } },
    { name: 'Joker', finish: { body: '#84d42c', face: '#f2f0f2', lid: '#30587c', horn: '#c8303a', flame: { c: ['#eceeec', '#c8ccca', '#5c5456', '#f2f2f0', '#c84a48'], mix: 'marble', scale: 1.8, clear: 0.5 }, eye: '#a4a8a8', nose: '#e84430', lip: '#c8323c', rope: '#f4b020', cloth: '#c03038', stud: '#40a8a4' } },
    { name: 'Skeleton', finish: { body: '#ece2d6', face: '#f0e8de', horn: '#ece4d8', flame: { c: ['#dcd2c6', '#b4a89c', '#f2eae0', '#84786e'], mix: 'marble', scale: 1.8, clear: 0.5 }, eye: '#8c7672', rope: '#dcd0c4', cloth: '#e4d8cc', mouth: '#3a2c2a' } },
    { name: 'Chrono Drifter', finish: { body: '#409cc0', face: '#e4d8be', lid: { c: '#1c88b4', metal: true }, horn: '#f0ece4', flame: { c: ['#343a38', '#565e5a', '#2a2e2c', '#c8c8bc'], mix: 'marble', scale: 1.8, clear: 0.4 }, eye: '#30323c', rope: '#66748a', cloth: '#30446a', stud: '#e8dcc4' } },
    { name: 'Verdrix', finish: { body: '#74ac58', face: '#e0d4b6', lid: '#40a830', horn: '#444a56', flame: { c: ['#96a096', '#5c665e', '#c8d0c4', '#3c443e'], mix: 'marble', scale: 1.8, clear: 0.5 }, eye: '#94948e', rope: '#54688a', cloth: '#2c3a5c', stud: '#e0d4b8' } },
  ],
  // --- Creasi Workshop: Miki
  kd9ce9a8f: [
    { name: 'Earth', finish: { body: '#1c6e84', lock: '#2486a0', skin: { c: '#f2c2a8', clear: 0.3 }, braid: '#9a4c38', tuft: '#8c4434', band: '#ecdcc0', gem: '#8cc0c4', flower: '#e0b428', core: '#ece0b0', leaf: '#e4d4a8', coat: '#d6bc9a', trim: '#96583f', scarf: '#5a322c' } },
    { name: 'Serika', finish: { body: '#f0ac18', lock: '#ec7020', skin: { c: '#f4c0ac', clear: 0.3 }, braid: '#c8501f', tuft: '#f0dfc4', band: '#3a4462', gem: '#e8a020', flower: '#e85424', core: '#3ca4cc', leaf: '#3ca4c0', coat: '#424a66', trim: '#f0b01c', scarf: '#e6e2da' } },
    { name: 'Nigle', finish: { body: '#2f456e', lock: '#a4e0d8', skin: { c: '#f8b090', clear: 0.3 }, braid: '#90dcd2', tuft: '#5c68b0', band: '#545ca4', gem: '#f05858', flower: '#f0587a', core: '#5868bc', leaf: '#40b440', coat: '#d2d2ce', trim: '#6068a8', scarf: '#646cb0' } },
    { name: 'Darkrey', finish: { body: '#2b2b33', lock: '#8690a4', skin: { c: '#f4b8a8', clear: 0.3 }, braid: '#98a0b2', tuft: '#2e2e36', band: '#2a2a32', gem: '#c8d0dc', flower: '#70768a', core: '#4a4e5c', leaf: '#565a68', coat: '#868c9e', trim: '#62687a', scarf: '#42444f' } },
    { name: 'Xmas', finish: { body: '#d83428', lock: '#ec4c3c', skin: { c: '#f0b08c', clear: 0.3 }, braid: '#1f6a3c', tuft: '#f2e6d0', band: '#f0e4cc', gem: '#c83030', flower: '#f09c40', core: '#e8d8b4', leaf: '#2c7c44', coat: '#f0e8d8', trim: '#e08c38', scarf: '#dca458' } },
  ],
  // --- Creasi Workshop: Terminus
  k24a29296: [
    { name: 'WOB', finish: { body: '#272a33', skull: { c: ['#e8c898', '#dcb47c', '#ecd8b4', '#b88450'], mix: 'marble', scale: 1.4 }, crest: '#f4f2ee', box: '#34404e', bolt: '#e4e0d8', disk: '#e8e4dc', nub: '#e4e0d8', plate: '#e0dcd4' } },
    { name: 'Mictlan', finish: { body: '#46344a', skull: { c: ['#5c5462', '#8c8690', '#4a4450'], mix: 'marble', scale: 1.6 }, crest: '#f8547c', tongue: '#8848c4', box: '#54acb8', bolt: '#f04050', disk: '#a050d4', nub: '#f49430', plate: '#ec3c4c' } },
    { name: 'Eva', finish: { body: '#45404f', skull: { c: ['#e4c49c', '#d4a878', '#ecd6b0', '#a87850'], mix: 'marble', scale: 1.4 }, crest: '#7c34b0', tongue: '#34ac44', box: '#7038a8', bolt: '#e49c34', disk: '#8038b4', nub: '#f0a030', plate: '#34ac48' } },
    { name: 'Symbiote', finish: { body: '#e8dce4', skull: { c: ['#dcae80', '#c48c5c', '#e8cca0', '#a06c44'], mix: 'marble', scale: 1.4 }, crest: '#5a3e88', tongue: '#c4b0dc', box: '#f0e8dc', bolt: '#f0e4dc', disk: '#6a508a', nub: '#f48c6c', plate: '#f48c6c' } },
    { name: 'Laser', finish: { body: '#46465e', skull: { c: ['#ecd4a8', '#dcbc88', '#f0e0c0', '#b48c58'], mix: 'marble', scale: 1.4 }, crest: '#f47888', tongue: '#5464dc', box: '#5054bc', bolt: '#e43060', disk: '#ec3468', nub: '#78b0c8', plate: '#e03850' } },
  ],
  // --- Creasi Workshop: Miki The Witch
  kd5db95c9: [
    { name: 'Laser', finish: { body: '#3040d0', crown: { c: ['#1c48b4', '#2468c8', '#34b8dc'], mix: 'fade', axis: 'y', clear: 0.35, flake: '#a8f0f8', density: 0.1 }, skin: { c: '#f09c80', clear: 0.3 }, lock: '#f03868', cord: '#e03c58', scarf: '#2c48c0', blade: '#f88040', tine: '#f89050', bird: '#e04c3c', bone: '#b4aca4', trim: '#d83848', gem: '#282830' } },
    { name: 'Xmas', finish: { body: '#ecdcba', crown: { c: '#f8501c', clear: 0.4 }, skin: { c: '#f0a478', clear: 0.3 }, lock: '#2f7448', cord: '#d03038', scarf: '#d09840', blade: '#f0b040', tine: '#2f7048', bird: '#d43c30', bone: '#d0b080', trim: '#2f7048', gem: '#e8a030' } },
    { name: 'WoB', finish: { body: '#a0a0a2', crown: { c: '#a8a6a4', clear: 0.45, flake: '#ffffff', density: 0.08 }, skin: { c: '#e8906c', clear: 0.3 }, lock: '#54545c', cord: '#34343a', scarf: '#38383e', blade: '#8c8c92', tine: '#4c4c54', bird: '#ecebe8', bone: '#46464c', trim: '#e4e2de', gem: '#28282c' } },
    { name: 'EVA', finish: { body: '#7444c4', crown: { c: '#7a34b4', clear: 0.35, flake: '#e0a0f0', density: 0.08 }, skin: { c: '#f09c78', clear: 0.3 }, lock: '#34d034', cord: '#f09450', scarf: '#5c44a0', blade: '#f4a848', tine: '#8454c0', bird: '#3c3450', eye: '#58e060', bone: '#c8a888', trim: '#40386c', gem: '#f09040' } },
    { name: 'Sekira', finish: { body: '#30425c', crown: { c: '#4c566a', clear: 0.4, flake: '#b8e8f8', density: 0.14 }, skin: { c: '#f0a68c', clear: 0.3 }, lock: '#f8bc2c', cord: '#f0b428', scarf: '#c4c8d4', blade: '#f8bc28', tine: '#f4b824', bird: '#f0b024', bone: '#d0c8b8', trim: '#f0b428', gem: '#28282e' } },
  ],
  // --- Creasi Workshop: Soul Grace
  kb6788e26: [
    { name: 'Mictlan', finish: { body: '#443a56', skin: { c: '#f4a890', clear: 0.3 }, hair: '#f04870', hat: '#c83c50', bead: '#f09040', wing: { c: '#b878c8', clear: 0.5, flake: '#f8d0f8', density: 0.1 }, wingtwo: { c: '#a484dc', clear: 0.5, flake: '#f0e0ff', density: 0.1 }, hand: { c: ['#f06c50', '#f4a03c'], mix: 'fade', axis: 'z' }, lid: '#e84c60', ribbon: '#f08834', orb: '#3c3450', bone: '#d8ccc0' } },
    { name: 'WOB', finish: { body: '#34343a', skin: { c: '#ec9c80', clear: 0.3 }, hair: '#6c7480', hat: '#8c8e94', bead: '#c8c8c8', band: '#26262c', wing: { c: '#c8c2b8', clear: 0.5, flake: '#ffffff', density: 0.1 }, wingtwo: { c: '#a8a8a8', clear: 0.5, flake: '#ffffff', density: 0.08 }, hand: '#e4e2de', lid: '#585860', ribbon: '#a4aab0', orb: '#26262c', bone: '#ece8e0', eye: '#e0d8b8' } },
    { name: 'EVA', finish: { body: '#38346c', skin: { c: '#f49c84', clear: 0.3 }, hair: '#40d038', hat: '#6450c4', bead: '#f0a040', band: '#262844', wing: { c: '#40b448', clear: 0.45, flake: '#c8f8b0', density: 0.1 }, wingtwo: { c: '#8440d4', clear: 0.45, flake: '#e0b8f8', density: 0.1 }, hand: { c: ['#5c30a0', '#7c38b4', '#d83c9c'], mix: 'fade', axis: 'z' }, lid: '#f49c34', ribbon: '#f4682c', orb: '#24242c' } },
    { name: 'Laser', finish: { body: '#34345c', skin: { c: '#f8a67c', clear: 0.3 }, hair: '#f8b444', hat: '#d8484c', bead: '#3c88c0', band: '#2a2c44', wing: { c: '#f89044', clear: 0.5, flake: '#fff0c0', density: 0.12 }, wingtwo: { c: '#b8dce4', clear: 0.5, flake: '#ffffff', density: 0.12 }, hand: '#a03468', lid: '#e44440', ribbon: '#e84440', orb: { c: '#24382f', flake: '#40c880', density: 0.12 }, iris: '#f04498' } },
    { name: 'Sekira', finish: { body: '#32425e', skin: { c: '#f4a898', clear: 0.3 }, hair: '#f8c040', hat: '#ecd8a4', bead: '#f0b830', band: '#262c3c', wing: { c: '#f4b434', clear: 0.5, flake: '#fff4c0', density: 0.12 }, wingtwo: { c: '#b8c8d0', clear: 0.5, flake: '#ffffff', density: 0.12 }, hand: '#b0bcd0', lid: '#f0b434', ribbon: '#446088', orb: { c: '#2c2c2c', flake: '#c8b860', density: 0.08 }, bone: '#c0c4cc' } },
  ],
  // --- Creasi Workshop: Dreva
  kd8a57f13: [
    { name: 'Reita', finish: { body: '#b47844', skin: { c: '#d89c6c', clear: 0.15 }, beard: '#f4eee0', feather: '#f09838', horn: '#f07428', stripe: '#50b878', bead: '#a4dcc0', collar: '#3078c0', neck: '#f08430', stitch: '#ece4d4' } },
    { name: 'Mazca', finish: { body: '#7ce098', skin: { c: '#c49468', clear: 0.15 }, beard: '#44c47c', brow: '#30a484', scar: '#f07830', feather: '#2c6464', horn: '#30786a', stripe: '#f4a430', bead: '#f4c028', tail: '#f4a838', collar: '#306858', neck: '#ecb030', stitch: '#f4b040' } },
    { name: 'Buki', finish: { body: '#b0b6ba', skin: { c: '#eca870', clear: 0.15 }, beard: '#24809a', feather: '#f4a834', horn: '#f07c30', stripe: '#f2ece4', bead: '#e84830', tail: '#50dc50', collar: '#2f7048', neck: '#c83444', gem: '#b03040', stitch: '#3090c0' } },
    { name: 'Serika', finish: { body: '#f8b41c', skin: { c: '#d89c74', clear: 0.15 }, beard: '#f4f2ec', feather: '#e06830', horn: '#e05434', stripe: '#f4c838', bead: '#34c468', tail: '#ece8e0', collar: '#34423e', neck: '#e0542c', gem: '#dcd4c4', stitch: '#303034' } },
    { name: 'Mictlan', finish: { body: '#47445a', skin: { c: '#e4a48c', clear: 0.15 }, beard: '#e2deea', scar: '#6c3c84', feather: '#f49830', horn: '#f49c38', stripe: '#44b0bc', bead: '#e0489c', tail: '#44bcdc', collar: '#7848a0', neck: '#e89c38', gem: '#e87838', stitch: '#48c0a0' } },
  ],
  // --- Creasi Workshop: Vega
  kf5a2744b: [
    { name: 'Laser', finish: { body: '#34345a', visor: { c: '#26262e', flake: '#e8e8f0', density: 0.1 }, rim: '#444870', hair: '#34346c', lock: '#f4583c', skin: { c: '#f8b08c', clear: 0.3 }, device: '#4c5464', knob: '#f05840', pad: '#f05070', hose: '#346c6c', box: '#4a5060', gem: '#e04830' } },
    { name: 'BoW', finish: { body: '#d2d0ce', visor: '#8c8a88', rim: '#e0dedb', hair: '#2c2b2e', lock: '#f0eeeb', skin: { c: '#f2ece6', clear: 0.3 }, lip: '#a89c98', device: '#eceae6', knob: '#8c8a88', pad: '#a8a6a4', hose: '#c0bebb', box: '#e8e6e2', gem: '#38373a' } },
    { name: 'Mictlan', finish: { body: '#46308c', visor: { c: '#2c2440', flake: '#f0c040', density: 0.16 }, rim: '#8c70e0', hair: '#9c80f0', lock: '#fc9070', skin: { c: '#f09c98', clear: 0.3 }, device: '#7c5cd0', knob: '#a8449c', pad: '#f0b0a8', hose: '#f0a058', box: '#6858b8', gem: '#f07838' } },
    { name: 'Symbiote', finish: { body: '#b4a8d0', visor: { c: '#2c2434', flake: '#e8d8f0', density: 0.08 }, rim: '#bca8d0', hair: '#5a3478', lock: '#e47890', skin: { c: '#f0ac94', clear: 0.3 }, device: '#7c6a9c', knob: '#dc6c88', pad: '#e88498', hose: '#8c68a4', box: '#e484a0', gem: '#e47890' } },
    { name: 'Eva', finish: { body: '#302e3a', visor: { c: '#1e1d22', flake: '#d8d8e0', density: 0.08 }, rim: '#38363f', hair: '#7840c8', lock: '#40d840', skin: { c: '#f8a88c', clear: 0.3 }, device: '#8a8692', knob: '#f89c30', pad: '#44cc48', hose: '#5c4c6c', box: '#40d440', gem: '#f09830' } },
  ],
  // --- Fraktal Kaps: Fraktal Blank (KAT)
  ka919c9d3: [
    { name: 'Skyfall*', art: 'fraktalkatsky', finish: { body: { c: '#acdfe6', clear: 0.3 } } },
    { name: 'The Iron Price', art: 'fraktalkatprice', finish: { body: { c: ['#8c5c38', '#5a4a42', '#a87440', '#4c4746'], mix: 'marble', scale: 1.7, flake: '#e8b070', density: 0.18 } } },
    { name: 'Cookies ‘n’ Mono-creme', art: 'fraktalkatcookie', finish: { body: '#e9ebf0' } },
    { name: 'The Iron Throne*', art: 'fraktalkatthrone', finish: { body: { c: '#53636a', flake: '#8ca0a8', density: 0.45 } } },
    { name: 'Black Ice', art: 'fraktalkatice', finish: { body: { c: '#c6c6d8', clear: 0.8 } } },
  ],

  // --- Fraktal Kaps: Grumpus
  ke4743d78: [
    { name: 'Chinoiserie', finish: { body: { c: ['#3a72d4', '#dfe6f4', '#2f5cc4', '#4f86e0'], mix: 'marble', scale: 3.2 }, eye: '#f4f4f6' } },
    { name: 'Moonlit', finish: { body: { c: '#e4e8de', glow: '#b8f0c8' }, eye: '#28282b' } },
    { name: 'Green With Envy', art: 'grumpusenvy', finish: { body: { c: ['#1f9c48', '#2fb050', '#9cc42c'], mix: 'marble' }, eye: '#eef2ee' } },
    { name: 'Cosmos Killer', art: 'grumpuscosmos', finish: { body: flaked('#231f36', '#7c6cf0', 0.2), brow: '#f0305c', eye: flaked('#aeb4bc', '#f0f4f8', 0.3), nose: { c: ['#f0306c', '#f0306c', '#3454b4', '#3454b4'], mix: 'fade', axis: 'y' }, mouth: '#3050b0' } },
    { name: 'Kast Karbon', art: 'grumpuskarbon', finish: { body: '#34363c', brow: '#f4672c', eye: '#f3eee0', nose: '#f4672c' } },
  ],
  // --- Fraktal Kaps: Roz (Cherry)
  k149bda72: [
    { name: 'Bones of My Enemy*', finish: { body: clear('#c4c8ca', 0.5), head: '#ece49a', eye: '#f6efae', pit: '#8c8448', hollow: '#767c80', inside: '#9ca2a6' } },
    { name: 'Colorblind', finish: { body: clear('#c0c6cc', 0.5), head: '#f4f5f7', eye: '#43203c', pit: '#7c7f88', hollow: '#6c7278', inside: '#8e949c' } },
    { name: 'Hazmat*', finish: { body: clear('#b4c0c4', 0.5), head: { c: ['#a8e04c', '#c4ee8c', '#d4f0a8'], mix: 'fade', axis: 'y' }, eye: '#3c2458', pit: '#6c9c3c', hollow: '#4c565c', inside: '#5c686e' } },
    { name: 'Plunder’d', finish: { body: clear('#b4bed0', 0.5), head: flaked('#2c2c34', '#d8b458', 0.16), eye: '#c4d8ee', pit: '#15151a', hollow: '#787c84', inside: '#949ca8' } },
    { name: 'Photon Cannon*', finish: { body: { c: ['#8c7c98', '#6c5880', '#a49cb0'], mix: 'marble', clear: 0.4 }, head: flaked('#4c3468', '#a084d0', 0.1), eye: '#e4485c', pit: '#2c1c44', hollow: '#54446c', inside: '#6c5c80' } },
  ],
  // --- Fraktal Kaps: Sunken Mortem
  k103015f: [
    { name: 'S00perman', art: 'sunkenred', finish: { body: { c: ['#2440ac', '#2f58cc', '#2a2888'], mix: 'marble', flake: '#7098f8', density: 0.12 }, skull: '#e0202c', socket: '#7c1430' } },
    { name: 'Darkness, My Old Friend*', finish: { body: flaked('#2c323a', '#7894ac', 0.14), skull: '#dcdde2', socket: '#a4a6ae', bone: '#d4dcf4' } },
    { name: 'Sticky Icky', art: 'sunkenpink', finish: { body: { c: ['#3c7c64', '#4c8c70', '#2c6c60'], mix: 'marble', flake: '#50e4e8', density: 0.32 }, skull: '#d0206c', socket: '#841448' } },
    { name: 'Cooper*', finish: { body: { c: '#c88058', metal: true, flake: '#f4b48c', density: 0.16 }, skull: '#9c4838', socket: '#a4d0ec', tooth: '#a4d4ee', bone: '#a0d4f0' } },
    { name: 'Tactical Toxicity', finish: { body: { c: ['#dc7cc0', '#e0509c', '#ec1c5c', '#ec1c5c'], mix: 'fade', axis: 'z' }, skull: flaked('#4ca4a0', '#90d8d0', 0.12), socket: '#a01c5c', bone: '#e81c5a' } },
  ],
  // --- Fraktal Kaps: Aweigh! (KAT)
  k168f7b2b: [
    { name: 'Skyfall', finish: { body: '#a8c4d4', anchor: flaked('#22253c', '#4c5078', 0.12), shell: clear('#7c98a4', 0.5) } },
    { name: 'Atlantis', finish: { body: '#a4e0d0', anchor: flaked('#2a2c4c', '#5c6090', 0.12), shell: clear('#b8d4d0', 0.5) } },
    { name: 'Space Cadet °', finish: { body: { c: ['#2c8cc4', '#66747e', '#2c8cc4', '#66747e'], mix: 'marble', clear: 0.2 }, anchor: '#eceff4', shell: clear('#98a4ac', 0.5) } },
    { name: 'The Iron Price', finish: { body: { c: ['#a4622c', '#6c5a4c', '#b87434', '#57504a'], mix: 'marble', scale: 2, flake: '#e09c50', density: 0.16 }, anchor: '#f2f2f4', shell: clear('#8c8688', 0.5) } },
    { name: 'Cookies ‘n’ Mono-creme', art: 'aweighcookies', finish: { body: '#eceef4', anchor: '#232226', shell: clear('#b8babf', 0.5) } },
  ],
  // --- Fraktal Kaps: Sunken Aweigh!
  k43dbbece: [
    { name: 'S00perman', art: 'sunkenred', finish: { body: { c: ['#2440ac', '#2f58cc', '#3a2888'], mix: 'marble', flake: '#7098f8', density: 0.12 }, anchor: '#d82430' } },
    { name: 'Cobalty', finish: { body: { c: ['#1c5cb0', '#2474cc', '#1c3c7c'], mix: 'marble', flake: '#58acf4', density: 0.14 }, anchor: '#c8285c' } },
    { name: 'Sticky Icky', art: 'sunkenpink', finish: { body: { c: ['#3c7c64', '#4c8c70', '#2c6c60'], mix: 'marble', flake: '#50e4e8', density: 0.32 }, anchor: '#cc246c' } },
    { name: 'Kopper', art: 'sunkenkopper', finish: { body: { c: '#c0605c', flake: '#e89890', density: 0.08 }, anchor: '#5cc4dc' } },
    { name: 'Painter’s Palette', art: 'sunkenpalette', finish: { body: '#ece8e2', anchor: '#f4c01c' } },
  ],
  // --- Raw Studio: Coeur
  ka78b9d00: [
    { name: 'OG', art: 'coeurdust', finish: { body: '#2c2a2c', heart: '#cc2c1c', hole: '#2c0c0c' } },
    { name: 'Scared Heart', art: 'coeurgold', finish: { body: '#28262a', heart: flaked('#e6d8cc', '#f0c860', 0.1), vessel: '#ecdcc8', hole: '#2c2420' } },
    { name: 'Cosmic', finish: { body: flaked('#2c2a30', '#a8dce8', 0.07), heart: { c: '#5a5464', metal: true }, hole: '#141318' } },
    { name: 'Hypergangsta', finish: { body: '#8c1ca0', heart: '#6ce4c4', vessel: '#85838c', hole: '#2c2a30', halo: '#dccde2' } },
    { name: '420', art: 'coeur420', finish: { body: '#2cb45c', heart: '#3cc054', atrium: '#5c7c60', auricle: '#f0243c', vessel: '#34b83c', hole: '#14401c', halo: '#e82038' } },
  ],
  // --- Raw Studio: Camazotz
  k15743f1a: [
    { name: 'Copper', finish: { body: metal('#8c6250'), ear: metal('#9c7058'), leaf: metal('#ac8068'), eye: metal('#ac8068'), tooth: metal('#ac8068'), mouth: '#2c1410' } },
    { name: 'BoW', art: 'camazotzbow', finish: { body: '#efecdc', groove: '#6e6862', eye: '#232226', mouth: '#232226', claw: '#232226' } },
    { name: 'WoB', art: 'camazotzwob', finish: { body: '#38363c', eye: '#f4f4f4', mouth: '#141316', tooth: '#f6f6f6', claw: '#f6f6f6' } },
    { name: 'Carbon', art: 'camazotzcarbon', finish: { body: '#3c4056', ear: '#f47818', groove: '#dc9444', leaf: '#ccd0dc', eye: '#f47818', mouth: '#1c1c28', tooth: '#f2f0ec', claw: '#f47818' } },
    { name: 'Mictlan', art: 'camazotzmictlan', finish: { body: '#48484c', face: '#f0e8cc', crown: '#28262a', ear: '#ece4c8', groove: '#a8a498', leaf: '#c4c0b4', eye: '#242226', mouth: '#1c1a1e', tooth: '#f2ead0', claw: '#f47820' } },
  ],
  // --- Raw Studio: Anubis
  k8b47e5dd: [
    { name: 'Copper', finish: { body: metal('#84594a'), face: metal('#946858'), liner: metal('#b88c74'), eye: metal('#7c5444'), boss: metal('#946858'), rim: metal('#b08068'), stripe: metal('#a47460'), gap: metal('#784e40') } },
    { name: 'BoW', finish: { body: '#f2efe6', liner: '#26252a', eye: '#e4dccc', stripe: '#28272c' } },
    { name: 'WoB', art: 'anubiswob', finish: { body: '#38363c', liner: '#f4f4f4', eye: '#29272c', boss: '#38363c', stripe: '#f4f4f4' } },
    { name: 'Carbon', art: 'anubiscarbon', finish: { body: '#3a3e58', liner: '#f0ecdc', eye: '#f47c1c', brow: '#f47c1c', rim: '#f0ecdc', stripe: '#f47c1c', gap: '#8c90a4', nose: '#f47c1c' } },
    { name: 'Mictlan', art: 'anubismictlan', finish: { body: '#343034', face: '#f0e6c4', liner: '#242226', eye: '#4c4a4c', brow: '#f0506c', disc: '#2c84b4', boss: '#ecc42c', rim: '#7c3c9c', stripe: '#ecc834', gap: '#343036', cross: '#e8dcb8', nose: '#201e22' } },
  ],
  // --- Raw Studio: Snawfus v2
  kff2e7303: [
    { name: 'Copper', finish: { body: metal('#8c6250'), antler: metal('#986c58'), lash: metal('#b48870'), curl: metal('#ac8068'), nostril: '#2c1410' } },
    { name: 'BoW', finish: { body: '#f2efe6', antler: '#2a292e', eye: '#3c3b40', lash: '#28272c', nostril: '#7c706a' } },
    { name: 'WoB', finish: { body: '#38363c', antler: '#f6f6f6', lash: '#f4f4f4', nostril: '#151417' } },
    { name: 'Carbon', finish: { body: '#3a3e52', antler: '#f87418', nose: '#f47c24', lash: '#f47c1c', flower: '#f2efe8', drop: '#f47c1c', scroll: '#a4acc0', curl: '#ece6d8', tooth: '#f47c1c', nostril: '#1e1e28' } },
    { name: 'Mictlan', art: 'snawfusmictlan', finish: { body: '#f0e8c8', antler: '#2a292e', eye: '#242226', lash: '#f47c1c', flower: '#38549c', drop: '#8c4cac', scroll: '#f0608c', curl: '#8450ac', tooth: '#f0e6c4', nostril: '#242226' } },
  ],
  // --- Raw Studio: Baphomet
  kbba43164: [
    { name: 'Copper', finish: { body: metal('#8c6250'), horn: metal('#986c54'), star: metal('#b48c70'), tongue: metal('#ac8068'), hollow: '#2c1410' } },
    { name: 'BoW', finish: { body: '#f2efe6', horn: '#2a292e', tongue: '#2a292e', beard: '#2a292e', hollow: '#7c706a' } },
    { name: 'WoB', finish: { body: '#38363c', horn: '#f4f2f0', tongue: '#e8e6e6', beard: '#f4f2f0', hollow: '#151417' } },
    { name: 'Carbon', finish: { body: '#3c4056', horn: '#f87c18', ear: '#f47c1c', flourish: '#f2eee4', tongue: '#a8acc0', beard: '#f47c1c', hollow: '#1e1e28' } },
    { name: 'Mictlan', art: 'baphometmictlan', finish: { body: '#f0e8c8', horn: '#2a292e', ear: '#8448ac', star: '#7c48b0', cross: '#f07c90', eye: '#242226', flourish: '#f47820', tongue: '#9054b0', beard: '#e8e4c0', hollow: '#242226' } },
  ],
  // --- Raw Studio: Bastet
  k80925a13: [
    { name: 'Copper', finish: { body: metal('#84604c'), face: metal('#906854'), liner: metal('#b89074'), eye: metal('#745040'), nose: metal('#5e3e30'), cobra: metal('#a07860'), inner: '#5c3c30' } },
    { name: 'BoW', finish: { body: '#f2efe6', liner: '#26252a', eye: '#2c2b30', pupil: '#77737a' } },
    { name: 'WoB', finish: { body: '#38363c', liner: '#f4f0ec', eye: '#a4a09c', pupil: '#f4f0ec' } },
    { name: 'Carbon', finish: { body: '#34344a', rim: '#f0ece0', bar: '#f49420', liner: '#f0ece0', eye: '#54566c', pupil: '#f47c1c', nose: '#f47c1c', dot: '#f47c1c', cobra: '#f87820', inner: '#c4c4c8', knot: '#f47c1c' } },
    { name: 'Mictlan', art: 'bastetmictlan', finish: { body: '#2a282c', face: '#f0e8c8', rim: '#4c4c52', bar: '#8c4cac', liner: '#242226', eye: '#ecc820', dot: '#8c5cb8', cobra: '#5c5c62', inner: '#ecc820', knot: '#ece4c4' } },
  ],

  // --- Hellbent Caps: peekaboo v2
  k22c8d925: [
    { name: '1920s', finish: { body: '#2a272b', hand: '#f3f2f1', foot: '#eeedee', nose: '#1c1a1e' } },
    { name: 'Gotta Go Fast!', finish: { body: { c: '#2450b4', flake: '#5c88e0', density: 0.12 }, hand: '#f3f2f0', foot: '#e0282c', nose: '#1e1c22', arm: '#cc9468' } },
    { name: 'IP Issues', finish: { body: '#8a2a30', hand: '#f08c98', foot: '#f0ecea', nose: '#1c8c7c' } },
    { name: 'Clayful Colors', finish: { body: '#b4a4b4', hand: '#4ca4ec', foot: '#f0dc24', nose: '#d8303c' } },
    { name: 'Bright', finish: { body: { c: ['#0c7c84', '#14a4b8'], mix: 'marble', flake: '#5cd4dc', density: 0.15 }, hand: { c: '#d4ecee', clear: 0.5 }, foot: { c: '#dcf0f2', clear: 0.5 }, nose: { c: '#3cb0b4', clear: 0.4 } } },
  ],

  // --- Hellbent Caps: peek-a-boo
  kd0d0a48a: [
    { name: 'OG', finish: { body: '#5c3420', face: '#e4a476', hand: '#f2f0ec', foot: '#ee8ca0', nose: '#ee86a2' } },
    { name: 'Gotta Go Fast', finish: { body: '#1c50cc', face: '#dc9c70', hand: '#f2f1ef', foot: '#ee90a0', nose: '#ee8298' } },
    { name: 'IP Issues', finish: { body: '#8c1c24', face: '#f0ece8', hand: '#ee7c8c', foot: '#ee8492', nose: '#2cb0a0' } },
    { name: 'Rose Cold', finish: { body: '#8c8c90', face: '#e4d8c8', hand: '#252327', foot: '#44288c', nose: '#211f23' } },
    { name: 'Magic Fingers', finish: { body: '#5c38b4', face: '#1c5c48', hand: '#262428', foot: '#262428', nose: '#eceae6' } },
  ],

  // --- Hellbent Caps: tired eyes
  kf4b71650: [
    { name: 'Dreamwatcher', finish: { body: '#0e5638', eye: '#44dc50', tongue: '#28cc3c' } },
    { name: 'Spoken Through the Serpent', finish: { body: '#8e8e90', eye: '#28262a', tongue: '#2c2a2e' } },
    { name: 'Nink on Pavy', finish: { body: '#243250', eye: '#ec4450', tongue: '#e63844' } },
    { name: 'Light Up Gold', finish: { body: '#2a2622', eye: { c: '#b49418', flake: '#ecd050', density: 0.2 }, tongue: { c: '#b09014', flake: '#ecd050', density: 0.2 } } },
    { name: 'Milkshakin’', finish: { body: '#f2efea', eye: '#3868cc', wink: '#ec6880', tongue: '#f6c418' } },
  ],

  // --- Hellbent Caps: whistlin’ willie
  k9578fca3: [
    { name: '1920s', finish: { body: '#2c2a2e', face: '#f4f3f2', eye: '#222024' } },
    { name: 'Gum Drop', finish: { body: { c: '#e8485c', clear: 0.2 }, face: '#f8d0dc', eye: { c: '#ff3c9c', glow: '#ff3c9c' } } },
    { name: 'MoDular', finish: { body: '#24746a', face: { c: '#8a8a98', flake: '#d4d4e0', density: 0.2 }, eye: '#2c8c7c' } },
    { name: 'Wasted', finish: { body: '#2a2a2e', face: '#808288', eye: '#84e420' } },
    { name: 'Copper Topper', art: 'willieverdigris', finish: { body: '#1c8c94', face: '#1f949a', eye: '#7c4836', cheek: '#7c4836', ear: '#7c4836' } },
  ],

  // --- Hellbent Caps: crybaby
  kca3220b3: [
    { name: 'OG', finish: { body: '#cc8444', hair: '#262428', eye: '#ece0d2', pupil: '#4c90d8', tear: '#3c80cc', tooth: '#f2efea', mouth: '#b87038' } },
    { name: 'Love Much', finish: { body: '#ee7c94', hair: '#641418', eye: '#f2eef0', pupil: '#f08498', tear: '#f2eff0', tooth: '#f2efec', mouth: '#e46c86' } },
    { name: 'Reward Trip', finish: { body: '#0e6848', hair: '#94e49c', eye: '#e8f0ec', pupil: '#5cd0b0', tear: '#8cdc98', tooth: '#f4e8e0', mouth: '#0c5a40' } },
    { name: 'Colossus', finish: { body: '#40248c', hair: '#f07c24', eye: '#f2f0f4', pupil: '#18703c', tear: '#ec7424', tooth: '#f2f0f2', mouth: '#34207c' } },
    { name: 'Bent Nail', finish: { body: '#2a292c', hair: '#8c8c90', eye: '#f0eff0', pupil: '#262529', tear: '#eeedec', tooth: '#e8e6e2', mouth: '#232225' } },
  ],

  // --- Hot Keys Project: Tank
  k25a15a24: [
    { name: 'Dark Navy', finish: { body: '#2c4460', eye: '#f8e41c', crest: '#f0d818' } },
    { name: 'Gray Fox', finish: { body: '#6a6a6c', eye: '#f47c5c', crest: '#f45c40', jaw: '#f25c40' } },
    { name: 'Green Gold', finish: { body: '#3ca07c', eye: '#d0a030', crest: '#cc9c2c', base: { c: '#a8b818', clear: 0.5 } } },
    { name: 'Silver Stone', finish: { body: { c: '#a4a6b8', flake: '#dcdce8', density: 0.15 }, eye: '#e02440' } },
    { name: 'Maroon', finish: { body: { c: '#c41c28', clear: 0.35 }, eye: { c: '#c82430', clear: 0.3 } } },
  ],

  // --- Hot Keys Project: Bucket Head
  ke6104d28: [
    { name: 'Gray', finish: { body: '#4c6078', eye: '#48c0e4', wink: '#eca4dc', mouth: '#d8d8d4' } },
    { name: 'Crystal x White', finish: { body: { c: '#eeeef2', clear: 0.12 }, eye: '#4c30a4', wink: '#84dcf4', mouth: '#ee3c84' } },
    { name: 'Laser Pink', finish: { body: { c: ['#ff2c94', '#fc4860'], mix: 'fade', axis: 'z' }, eye: '#4c38b0', mouth: '#4434ac' } },
    { name: 'Laser Purple', finish: { body: '#4634a0', eye: '#f44cb4', mouth: '#f44cb4' } },
    { name: 'Royal Blue', finish: { body: '#1c2ccc', eye: '#bcf420', mouth: '#e0244c' } },
  ],

  // --- Hot Keys Project: Dead Man
  k664982d4: [
    { name: 'Wild Frog', finish: { body: '#8ce03c', mask: '#50307c', eye: '#24bccc', slash: '#28b8c4', beak: '#8ce03c', plate: '#5c3490' } },
    { name: 'Ocean Blue', finish: { body: { c: '#24acf0', clear: 0.2 }, mask: '#3c80b8', eye: '#f48424', slash: '#3c3cb4', beak: '#34349c', plate: '#24242c' } },
    { name: 'Red Face', finish: { body: '#5c7084', mask: '#c81c24', eye: '#3c2420', slash: '#f4c028', beak: '#7c7c84', plate: '#64788c' } },
    { name: 'Darkness', finish: { body: '#26262a', mask: '#f0e4c0', eye: '#3c1418', slash: '#e4202c', beak: '#262428', plate: '#e0202c' } },
    { name: 'Pearl White', finish: { body: '#e8eef0', mask: metal('#b8903c'), eye: '#e0282c', slash: '#2464ac', beak: '#d4d8dc', plate: '#1c5cc4' } },
  ],

  // --- Hot Keys Project: Raiden
  kc9dd2136: [
    { name: 'Gray', finish: { body: '#dcdcda', gem: '#1cdce0', band: '#4c4e58', visor: { c: '#5c1c24', clear: 0.3 }, fin: '#5c5e6c', knob: '#f03c30' } },
    { name: 'Green', finish: { body: '#1ca08c', gem: '#f08cc4', band: '#ecdcdc', visor: { c: '#7c4c2c', clear: 0.3 }, fin: '#8c90dc', tab: '#f0942c' } },
    { name: 'Pink', finish: { body: '#ec84c0', gem: '#f43c9c', band: '#38acf0', visor: { c: '#9c7c2c', clear: 0.3 }, fin: '#f45cac', knob: '#f0409c', tab: '#54b4f0' } },
    { name: 'Silver', finish: { body: metal('#c0c2cc'), gem: metal('#ccced6'), band: '#2c2c36', visor: { c: '#1cb04c', clear: 0.3 }, fin: '#2cec44', knob: metal('#d0d2da'), tab: '#f08c2c' } },
    { name: 'EVA', finish: { body: '#7060c4', gem: '#5c1ca8', band: '#7c7c84', visor: { c: '#7c7c14', clear: 0.3 }, fin: '#5cdc2c', knob: '#7060c4', tab: '#f08424' } },
  ],

  // --- Hot Keys Project: Skull Bones
  k526ac620: [
    { name: 'Black Maroon x White Skull', finish: { body: '#2c2c30', skull: '#f2efea', hole: '#64141c', top: '#78181f' } },
    { name: 'Blue x Yellow', finish: { body: '#1c60d0', skull: '#f8dc1c', hole: '#1850b0' } },
    { name: 'Gray Fox', finish: { body: '#6c6c70', skull: '#f46c3c', hole: '#4c4c50' } },
    { name: 'Green Poison', finish: { body: '#24e458', skull: '#1c1e1e', hole: '#24e458' } },
    { name: 'Red Bandana', finish: { body: '#26283a', skull: '#f0e6cc', scarf: '#dc2030', hole: '#1c1c28' } },
  ],

  // --- Level caps: Old Boy
  k84e9a092: [
    { name: 'Blandy Corn', finish: { body: '#2c2c2e', face: '#ecebe8', crown: '#e4e4e2' } },
    { name: 'Coagula', art: 'oldboycoagula', finish: { body: { c: '#2c2a2c', flake: '#a4a4a8', density: 0.05 }, jewel: '#1c1a1c' } },
    { name: 'WCE', finish: { body: '#28282a', face: '#ee6c30', crown: '#40302a' } },
    { name: 'Kali', finish: { body: '#4a44a0', brow: '#302e38', nose: '#74c8e0', jewel: '#7cc8dc', mouth: '#2e2c34', tusk: '#eeb42c', chin: '#74c4dc', horn: '#34323c' } },
    { name: 'Gum Soul Green', finish: { body: { c: '#d8a868', clear: 0.25 }, face: '#e6e9e8', brow: '#c8cecf', nose: '#a4acae', mouth: '#9ca4ac', tusk: '#f0f0ec', chin: '#eceeec', horn: '#1c8c50', crown: '#1c8048' } },
  ],

  // --- Level caps: Sailor Doom
  kf6c984df: [
    { name: 'Wednesday', art: 'sailordoomlash', finish: { body: '#2c2c32', face: '#e6d6cc', rim: '#3a3844', eye: '#4880b6', pupil: '#1c2c40', chain: '#a9a4a4', gem: '#4a4650', collar: '#f0ece8' } },
    { name: 'Monochrome', finish: { body: '#70727a', face: '#b4b5bb', rim: '#3c3d44', eye: '#6a6c74', pupil: '#1d1c20', chain: '#26252a', gem: '#b01c38', collar: '#f1f1f2' } },
    { name: 'Summer Break', art: 'sailordoomsummer', finish: { body: '#a6dcbc', face: '#b9814e', rim: '#8f6038', eye: '#b8c828', pupil: '#dfe860', chain: '#e0b41e', gem: '#ecc42c', hole: '#7a9a1c', collar: '#7cc0bc' } },
    { name: 'Doom Grill', art: 'sailordoomgrill', finish: { body: '#c41840', face: '#f0d2d0', rim: { c: '#1f2136', matte: true }, eye: '#f1efec', pupil: '#f1efec', chain: '#3a2a66', gem: '#e4cc1e', hole: '#3a2a66', collar: '#e6d41c' } },
    { name: 'Hamburgler', art: 'sailordoomburglar', finish: { body: flaked('#d06a1c', '#f0a850', 0.12), face: '#f2cfb4', rim: { c: '#1f1c1e', matte: true }, eye: '#f3efdc', pupil: '#f3efdc', chain: '#2a2628', gem: '#f2bc12', hole: '#5a3a10', collar: '#cc1c44' } },
  ],
  // --- Level caps: Joypie
  k178c62aa: [
    { name: 'Weekachu', art: 'joypieweekachu', finish: { body: '#fccb58', tuft: '#d8a034', wisp: '#f0c050', eye: '#1d1c20', nose: '#1d1c20', lip: '#f6c74e', mouth: '#b87a1c' } },
    { name: 'S’crow', art: 'joypiescrow', finish: { body: '#84705f', tuft: '#cf9a3e', wisp: '#cf9a3e', brow: '#6c8c34', eye: '#f2efe8', shine: '#17151a', nose: '#e0641c', lip: '#5c4c42', mouth: '#1d1c20' } },
    { name: 'Nite Bawler', art: 'joypiebawler', finish: { body: { c: ['#a088ea', '#a088ea', '#9678dc', '#6a50b0'], mix: 'spots', scale: 1.3 }, tuft: '#e2dcf0', wisp: '#e2dcf0', brow: '#e2dcf0', eye: '#2c78c8', shine: '#2c78c8', nose: '#9173dc', lip: '#a78be8', mouth: '#4a3488' } },
    { name: 'Sundae Service', art: 'joypiesundae', finish: { body: '#f2e6e0', tuft: '#b4aacc', wisp: '#e6da58', brow: '#c89478', eye: '#b81c34', shine: '#e88a84', nose: '#eed6cc', lip: '#eeb088', mouth: '#a86850' } },
    { name: 'M.O.G.O. (Moons Out, Goons Out)', art: 'joypiemogo', finish: { body: '#28262b', eye: '#e89a1c', shine: '#fbf4e0', lip: '#ee9c9c', mouth: '#8a3c44' } },
  ],
  // --- Level caps: Rabbot
  ke3697cc9: [
    { name: 'Gummy Orange', finish: { body: clear('#e4602c', 0.45), head: { c: '#d8481a', clear: 0.2, flake: '#ffa040', density: 0.2 }, visor: { c: '#e8661e', flake: '#ffb454', density: 0.3 }, lens: '#d88468', muzzle: clear('#d43018', 0.3), paw: clear('#e02c1c', 0.4), ear: clear('#c42018', 0.4), slot: '#7a1410' } },
    { name: 'Gummy Purple', finish: { body: clear('#7a70e0', 0.5), head: { c: '#5648c4', clear: 0.2, flake: '#b8b4f4', density: 0.2 }, visor: { c: '#7c78d8', flake: '#d4d4fa', density: 0.3 }, lens: '#a4a6dc', muzzle: clear('#6054cc', 0.3), paw: clear('#5648cc', 0.4), ear: clear('#4a3cb8', 0.4), slot: '#2a2070' } },
    { name: 'Beigie Wagie', finish: { body: clear('#b4adb4', 0.5), head: '#cfc8b8', visor: '#d8d2c2', lens: '#4a4a56', muzzle: '#d2cbba', paw: clear('#d4d2cc', 0.45), ear: clear('#c8c6c0', 0.45), slot: '#6e6454' } },
    { name: 'Hot Box', finish: { body: clear('#dfe6f2', 0.4), head: { c: ['#b87626', '#d8a050', '#e8dccc'], mix: 'marble', flake: '#f4c868', density: 0.2 }, visor: { c: '#c88a30', flake: '#f4d070', density: 0.35 }, ring: { c: '#d89a30', flake: '#f8dc80', density: 0.3 }, lens: { c: ['#c8280e', '#e8780e'], mix: 'marble', scale: 2 }, muzzle: '#f0f1f6', paw: '#f0f2f8', ear: clear('#e6ebf4', 0.35), slot: '#6e4210' } },
    { name: 'Audacity', finish: { body: clear('#26262a', 0.2), head: clear('#77777c', 0.35), visor: '#eeedec', ring: '#d8d6d6', lens: '#cc1c34', muzzle: '#f1f0ef', paw: '#f1f0ef', ear: clear('#a4a4a8', 0.4), slot: '#1d1c20' } },
  ],
  // --- Level caps: ApeDHD
  k66a032ec: [
    { name: 'Blue Alert', finish: { body: '#2a66b4', face: '#e6e8d2', eye: '#2c6cbc', slit: '#b8dcf0', tongue: '#2f6ec0', maw: '#143a70', jaw: '#e4e6d0' } },
    { name: 'Bubba Gum', finish: { body: marble('#4a3048', '#4a3048', '#d048a8', '#4aa0dc'), face: '#eaded2', eye: '#3a98d4', slit: '#e8e43c', tongue: marble('#ee2c8c', '#e040a0', '#5aa4e0'), maw: '#2e1a2e', jaw: { c: ['#4a3048', '#d8ccc6', '#e4dad2'], mix: 'marble' }, tooth: '#efe6da' } },
    { name: 'Poltergeist', finish: { body: '#2a292c', face: clear('#8cac1c', 0.25), eye: '#8a1420', slit: '#d02c34', tooth: '#a8a8ac', tongue: marble('#e0341c', '#ee6a1c'), maw: '#5a1410', jaw: clear('#92b424', 0.35) } },
    { name: 'Cinder', finish: { body: { c: ['#2e2d31', '#2e2d31', '#7c7c82'], mix: 'marble' }, face: '#eeeef0', eye: '#c81c2c', slit: '#f4cc1c', tongue: '#b8bcc6', maw: '#25242a', jaw: { c: ['#4a4a50', '#dcdce0', '#ececee'], mix: 'marble' } } },
    { name: 'Blvck Metal', finish: { body: '#29282b', face: '#b9b8b0', eye: '#1d1c20', slit: '#3a393e', tongue: '#343236', maw: '#17151a', jaw: '#a9a89e' } },
  ],
  // --- Noob Studio: Psychan
  kc30890a0: [
    { name: 'Banana', finish: { brow: PSY_INK, body: '#fbb80e', face: '#f6e6da', bill: '#eab898' } },
    { name: 'Chili', finish: { brow: PSY_INK, body: '#ac1626', face: '#f6e6da', bill: '#eab690' } },
    { name: 'Bubble Gum', finish: { brow: PSY_INK, body: '#aee0d6', face: '#dcc6d6', bill: '#f0b07c' } },
    { name: 'Blueberry', finish: { brow: PSY_INK, body: '#2338c0', face: '#f2d4bc', bill: '#e4a67e' } },
    { name: 'Carrot', finish: { brow: PSY_INK, body: '#f0601a', face: '#f6e8dc', bill: '#8c8c94', lip: '#f0661a' } },
  ],
  // --- Noob Studio: Dora
  k6d1a295: [
    { name: 'Peach Pink', finish: { body: '#f6c6c0', ear: '#f4f1ee', crown: '#48b2ea', belly: '#f4ece8', mark: '#3e3034' } },
    { name: 'Purple', finish: { body: '#6a35b4', ear: '#d6ece8', crown: '#48aee4', mark: '#2a2430', bell: '#e8d41c', belly: '#d6ece8' } },
    { name: 'Childhood', finish: { body: '#fbb614', ear: '#29282c', crown: '#29282c', arm: '#3a393e', mark: '#d8262a', dot: '#2c2c3c', bell: '#f1efec', belly: '#f1efec' } },
    { name: 'Candy Crush', finish: { body: '#d81c28', ear: '#2ca828', crown: '#7cc0ec', mark: '#eebc1e', dot: '#2c5cc0', bell: '#f4bc34', belly: '#2ca828' } },
    { name: 'Macaron Mint', finish: { body: '#b0ecdc', ear: '#d8d0f0', crown: '#86c6f2', mark: '#dce670', dot: '#c8c0e4', bell: '#f8c84c', belly: '#dcd0ee' } },
  ],
  // --- Noob Studio: Dead Kitty
  k61aba1b: [
    { name: 'Clay', art: 'deadkittyclay', finish: { body: '#ae946e', skull: '#ecd8b6', bow: '#d0bc9e', knot: '#dc242a', eye: '#efe4d4', pupil: '#dc242a', nose: '#eae0cf', whisker: '#f3ecdc' } },
    { name: 'Monochrome', art: 'deadkittymono', finish: { body: '#323136', skull: '#f8f4e6', bow: '#4c4b50', knot: '#e0383c', eye: '#f2efe8', pupil: '#dc242a', nose: '#eceae2', whisker: '#ebebe2' } },
    { name: 'Dora', art: 'deadkittydora', finish: { body: '#2fa4ea', skull: '#faf6ea', bow: '#fa3440', knot: '#f8c420', eye: '#f4f2ee', pupil: '#1d1c20', star: '#f6c01e', nose: '#dc2430', whisker: '#1d1c20', tear: '#dc2430' } },
    { name: 'DeaDiDi', art: 'deadkittydidi', finish: { body: '#e85c80', skull: '#e0f4f8', bow: '#ffb0d0', knot: '#282b32', eye: '#26252b', pupil: '#f2a4c6', star: '#26252b', nose: '#c4e4ec', whisker: '#aedce4', tear: '#f27c98' } },
    { name: 'Nezuko', art: 'deadkittynezuko', finish: { body: '#ea6460', skull: '#faf7f6', bow: '#ffb8c4', eye: '#1d1c20', pupil: '#f2a4ac', star: '#f4b22c', nose: '#1d1c20', whisker: '#1d1c20', tear: '#dc242e' } },
    { name: 'Yama', art: 'deadkittyyama', finish: { body: '#232226', skull: '#f6f3ec', bow: '#d81c28', knot: '#f0f0f0', eye: '#e8b024', pupil: '#ec5080', star: '#9c54c0', nose: '#f0b030', whisker: '#e85474', tear: '#f07c28' } },
    { name: 'Minion', art: 'deadkittyminion', finish: { body: '#f4bc18', skull: '#f6f2e6', bow: '#dc2430', eye: '#f4f2ee', pupil: '#7c5028', star: '#f4bc18', nose: '#26221c', whisker: '#26221c', tear: '#f6f2e6' } },
    { name: 'StrawHat', art: 'deadkittystraw', finish: { body: '#f0e4d8', skull: '#f4eee2', bow: '#dc2430', eye: '#f6f4f0', pupil: '#1d1c20', star: '#f0e4d8', nose: '#f0e4d8', whisker: '#1d1c20', tear: '#f4eee2' } },
  ],
  // --- Noob Studio: Bad Kitty
  k1c5209c0: [
    { name: 'V1 - OG', art: 'badkittyog', finish: { body: '#f8f7f5', bow: '#fa3a46', knot: '#fa3a46' } },
    { name: 'Watsup', art: 'badkittywatsup', finish: { body: '#f8f7f5', bow: '#f43040', knot: '#f43040' } },
    { name: 'Yami', art: 'badkittyyami', finish: { body: '#f5f2ee', knot: '#f3f1ee', nose: '#e02430', bow: '#f83440' } },
    { name: 'Oddie OG', art: 'badkittyoddie', finish: { body: '#f2eee4', nose: '#f2a020', whisker: '#22223c', bow: '#fa3650', knot: '#fa3650' } },
    { name: 'Kichita', finish: { body: '#ec5418', bow: '#d41c30', knot: '#e02c40', whisker: '#1d1c20', eye: '#f6f4f0', pupil: '#1d1c20', zip: '#c0c4cc', tongue: '#e0709c', dark: '#26262c' } },
    { name: 'My Neighbor', finish: { body: '#5a5c60', bow: '#d81c28', knot: '#e02c34', nose: '#f0b424', eye: '#f4f2ee', pupil: '#1d1c20', face: '#f4f1e8', tooth: '#ece4cc', leaf: '#4ca42c', dark: '#26262a' } },
    { name: 'Poison', finish: { body: '#6438b0', bow: '#48b82c', knot: '#58c838', nose: '#e8a83c', eye: '#f2eff4', pupil: '#c82420', tongue: '#d83c34', face: '#efe8d8', tooth: '#e8c48c', dark: '#2a2420' } },
  ],
  // --- Noob Studio: Pika-Ino
  kb4feb41b: [
    { name: 'OG', finish: { body: '#313036', ear: '#eeb0ae', eye: '#3cb0ea', iris: '#1c58c4', snout: '#f2b8b8', nostril: '#c8687c', cheek: '#dc2430' } },
    { name: 'Peach Pink', finish: { body: '#f7cdbc', ear: '#ee94a4', iris: '#34a8dc', snout: '#ee7c9c', nostril: '#b84468', cheek: '#dc2430' } },
    { name: 'Red', finish: { body: '#de2430', ear: '#3c3a3e', iris: '#1d1c20', pupil: '#5a585e', snout: '#4a484c', nostril: '#26252a', cheek: '#dc2430' } },
    { name: 'BerBlue', finish: { body: '#1668b8', ear: '#36a4d4', iris: '#2c2c2c', pupil: '#4c9a24', snout: '#38373c', nostril: '#1d1c20', cheek: '#e0301e', face: '#f6bc22' } },
    { name: 'WoB', finish: { body: '#343338', ear: '#ecebe8', iris: '#1d1c20', pupil: '#77757a', snout: '#ecebe8', nostril: '#8c8a8a', face: '#f0efec', cheek: '#1d1c20' } },
  ],
  // --- SodieCaps: Chainsawjams
  k533323: [
    { name: 'Devil Dog', finish: { body: '#dc2a26', inner: '#2a2426', face: '#ff8e4a', blade: metal('#b8c2d0'), cord: '#2c2628' } },
    { name: 'Rejeckted Taro', finish: { body: '#b0a4dc', inner: '#26242c', face: '#ffac30', blade: metal('#8c8c94'), cord: '#363064' } },
    { name: 'Unicorn, Kinda', art: 'chainsawjamsunicorn', finish: { body: '#c6c2be', inner: '#dcdcde', face: '#e6eaec', nose: '#cdbeb0', blade: '#f08a1c', tooth: '#e0202a', cord: '#b4dcd2' } },
    { name: 'Unit-01', art: 'chainsawjamsunit', finish: { body: '#5e3cc0', inner: '#5cd83a', face: '#b06cdc', rim: '#1d1c20', eye: '#e8e6c8', nose: '#6a7cd0', blade: '#5838b0', cord: '#f0801e', knot: '#1d1c20' } },
    { name: 'Good Old Days', finish: { body: { c: ['#5c403e', '#94604e', '#4c3a40', '#7a4e40'], mix: 'marble', scale: 1.8, metal: true }, face: { c: ['#4a3c42', '#8a5e54', '#6c80a0', '#5a4448'], mix: 'marble', scale: 1.2, metal: true }, rim: '#2a2024', eye: metal('#9a4430'), inner: metal('#a06a56'), blade: metal('#7a5a5c'), tooth: { c: ['#8a5648', '#8094ac'], mix: 'marble', metal: true }, cord: metal('#8a645a') } },
  ],

  // --- SodieCaps: Karasu
  kd770a5af: [
    { name: 'Noonwraith', finish: { body: { c: ['#eef2f2', '#dfe6ea', '#8c9cac'], mix: 'marble', scale: 1.6 }, face: { c: ['#c4d4e0', '#8ca0b4', '#4c6078'], mix: 'marble', scale: 1.3 }, strap: '#f0f3f2', eye: '#f0f3f2', brow: '#dfe8ee' } },
    { name: "4th O' July", finish: { body: '#f0ebe6', face: '#c42444', strap: '#f6f2ee', eye: '#2c5cb0', brow: '#2c5cb0' } },
    { name: 'Death Wish', art: 'karasudeathwish', finish: { body: { c: ['#2c3634', '#3a4844'], mix: 'marble' }, face: '#28302e', strap: '#46564f', eye: '#4c5c54' } },
    { name: 'Caped Baldy (all b-stock)', art: 'karasubaldy', finish: { body: '#ecebe6', face: '#f2c4ac', strap: '#f2c814', eye: '#f8f6f2', brow: BLACK, pupil: '#d89078' } },
    { name: 'Mictlan', art: 'karasumictlan', finish: { body: '#6a34b8', face: '#f4f2ee', strap: '#28b4c4', eye: { c: '#1c1c20', matte: true }, brow: '#f0349c' } },
  ],
  // --- SodieCaps: LIT: Crescent: MFC Collaboration
  k99d34a6c: [
    { name: 'Beachin Art', finish: { body: { c: ['#5c54c4', '#4c8cdc', '#f060a8', '#a858c8', '#48b0b8'], mix: 'marble' }, moon: '#ff6c34', star: '#c8d820', slime: '#58b49c', eye: BLACK } },
    { name: 'Iced Up', art: 'liticedup', finish: { body: { c: ['#0c8c90', '#14a0a0'], mix: 'marble', clear: 0.3 }, moon: '#f4f6f4', slime: '#eef2f0', eye: '#2c98dc', star: '#e4ecec' } },
    { name: 'Fine Dining', finish: { body: '#dcd8d0', moon: '#2468b0', slime: '#e0dcd4', eye: '#2874bc', star: '#2468b0' } },
    { name: 'Carbon', finish: { body: { c: '#4a4c52', flake: '#787c84', density: 0.1 }, moon: '#ece8dc', slime: '#ece8dc', star: '#e4683c', eye: '#f0743c' } },
    { name: 'Taro', art: 'littaro', finish: { body: '#a490d8', moon: '#48b4d0', slime: '#48b4c4', star: '#f4dc28', eye: '#f8e020' } },
  ],
  // --- SodieCaps: Scythejams: Phage Caps Collaboration
  kf2472d68: [
    { name: 'Bloody Valentine', art: 'scythehearts', finish: { body: fade('x', '#f6eef0', '#f4d0dc', '#ecaac4'), ear: '#f4eef0', eye: '#a81c24', nose: '#f4eef0', snout: '#f0c8d4', glass: { c: '#2a1c20', clear: 0.1 }, blade: '#8c8284', grip: '#a08c84', knot: '#eca4c0' } },
    { name: 'Team Slayer', finish: { body: { c: ['#c04864', '#7c6890', '#5c88ac', '#6c98b8'], mix: 'fade', axis: 'z', clear: 0.4 }, ear: { c: '#a8d0ec', clear: 0.4 }, eye: { c: '#80acd0', clear: 0.4 }, nose: '#2c88cc', glass: { c: ['#6c7480', '#94a0ac', '#5c6c84'], mix: 'marble', clear: 0.3 }, blade: '#ff4c2c' } },
    { name: 'Fear the Reaper', art: 'scythescream', finish: { body: '#28282c', ear: '#a4a8bc', eye: '#9ca0b4', nose: '#a4a8bc', glass: '#f2f2f0', blade: '#84868e', grip: '#1c1c20', knot: '#5c5e70' } },
    { name: 'Alpha Leonis Scythe', finish: { body: { c: '#3c2048', flake: '#a04c88', density: 0.15 }, ear: flaked('#e8841c', '#ffc060', 0.2), glass: { c: ['#28344c', '#4c2c58', '#2c6478'], mix: 'marble', flake: '#80c8dc', density: 0.15 }, blade: flaked('#ec881c', '#ffc868', 0.2), snout: '#38203c', rim: '#6c8494', knot: '#c07038' } },
    { name: 'Redrum', finish: { body: '#2a2a2c', ear: '#f2f0ec', nose: '#f2f0ec', glass: { c: '#dc2424', clear: 0.25 }, blade: '#7c3438', grip: '#201c1e', knot: '#c8202c' } },
  ],
  // --- SodieCaps: Bottle nCap
  k20ea3cdd: [
    { name: 'Original Grape', art: 'crowngrape', finish: { body: { c: '#4a28b4', clear: 0.3 }, top: { c: ['#4a28b4', '#5c3cc0'], mix: 'marble', clear: 0.3 }, crown: '#dcdce8', label: { c: '#ececf2', flake: '#ffffff', density: 0.1 } } },
    { name: "4th O' July", art: 'crownstar', finish: { body: { c: '#d42440', clear: 0.3 }, crown: '#5c7cc0', label: '#2c74b4' } },
    { name: 'Nuka Cola', art: 'crownnuka', finish: { body: { c: '#6c3414', clear: 0.35 }, crown: '#a83858', label: { c: '#b03454', flake: '#e898a8', density: 0.12 } } },
    { name: 'Nuka Quantum', art: 'crownnuka', finish: { body: { c: '#68c0d8', clear: 0.35 }, crown: '#5c40a0', label: { c: '#6848b0', flake: '#a890e0', density: 0.12 } } },
    { name: 'Memory Pop', art: 'crownpop', finish: { body: '#90d4d0', top: { c: '#c8ccd0', clear: 0.35 }, crown: '#a4a8b4', label: { c: '#c4c8d0', flake: '#ffffff', density: 0.12 } } },
    { name: 'Black Cola', art: 'crownnuka', finish: { body: { c: '#232326', clear: 0.2 }, crown: '#b84c60', label: { c: '#a83448', flake: '#e898a8', density: 0.08 } } },
    { name: 'Nuka Cherry', art: 'crowncherry', finish: { body: { c: '#a80c10', clear: 0.35 }, top: { c: '#b41418', clear: 0.35 }, crown: '#b41c28', label: '#f4f0ec' } },
  ],
  // --- Bhomass Caps: spiralcap
  kddf20dfa: [
    { name: 'jade-esque', finish: { body: { c: ['#48b4b0', '#58c0b8', '#7cd0c4'], mix: 'marble' }, top: { c: ['#6cccc0', '#84d8cc'], mix: 'marble' } } },
    { name: 'rust bucket', finish: { body: { c: ['#4c3828', '#6c4c2c', '#34302c'], mix: 'marble', scale: 1.4 }, top: { c: ['#c4c0bc', '#dcd8d4', '#d4d0cc', '#c8c4c0', '#cc9c70'], mix: 'marble', scale: 1.5 } } },
    { name: 'kitchen sink', finish: { body: { c: '#4a463c', flake: '#a8a090', density: 0.03 }, top: { c: '#605e5c', flake: '#d4d0c8', density: 0.05 } } },
    { name: 'it’s chrismin 22’', art: 'spiralgift', finish: { body: { c: '#e02420', clear: 0.2 }, top: { c: '#d42038', flake: '#f0a0a8', density: 0.15 } } },
    { name: 'blood gravity', art: 'spiralblood', finish: { body: '#ececf2', top: '#f4f4f8' } },
  ],
  // --- Bhomass Caps: Mouthew
  k55d41272: [
    { name: 'og', finish: { body: '#c02c34', tooth: '#eef2f4' } },
    { name: 'galactic grape', finish: { body: { c: '#2c2a30', flake: '#9ca8c4', density: 0.1 }, tooth: { c: '#a848b4', clear: 0.25 }, eye: '#7c3c88' } },
    { name: 'lemon lime', finish: { body: { c: '#20dc20', clear: 0.35, glow: '#40ff40' }, tooth: { c: '#b4ec14', clear: 0.2 }, eye: '#88dc90' } },
    { name: 'cream soda', finish: { body: { c: '#8c4c24', clear: 0.4 }, tooth: '#f0ece8' } },
    { name: 'tapetum lucidem', finish: { body: '#4a4a54', eye: { c: '#a4a4b4', metal: true } } },
  ],
  // --- Bhomass Caps: Kyler the Whale
  k3a01920: [
    { name: 'Jonah and the Hotboxed Whale 420 2021', finish: { body: '#30343c', tooth: '#5c6874', eye: '#c42834', mouth: '#1c1e24' } },
    { name: 'killer', art: 'kylerorca', finish: { body: '#26262a', tooth: '#f4f2ee', eye: '#5c5c64', mouth: '#141416' } },
    { name: 'Smoked', finish: { body: { c: ['#c4c4c8', '#a8a8ac', '#d4d4d8'], mix: 'marble', clear: 0.5 }, tooth: { c: '#dcdce0', clear: 0.4 }, eye: '#98989c', mouth: { c: '#8c8c90', clear: 0.3 } } },
    { name: 'Render', art: 'kylerspots', finish: { body: '#3c4460', tooth: '#d8c890', eye: '#1c4450', mouth: '#4c2024', socket: '#6c3438' } },
    { name: 'Watermelon rind', finish: { body: { c: ['#d8a49c', '#d49c94', '#b8a08c', '#789078'], mix: 'marble', clear: 0.4 }, tooth: { c: '#dcb0a4', clear: 0.35 }, eye: '#c89088', mouth: { c: '#a87068', clear: 0.25 } } },
  ],
  // --- Bhomass Caps: Mumi
  kf3d235ec: [
    { name: 'Ruby Dust', finish: { body: { c: '#5c5860', flake: '#a090ac', density: 0.06 }, wrap: { c: '#8c78a0', flake: '#d0b0dc', density: 0.14 }, face: { c: '#645868', flake: '#b894bc', density: 0.1 } } },
    { name: 'Emerald', finish: { body: { c: '#26303a', flake: '#6c98a8', density: 0.12 }, wrap: { c: '#28484c', clear: 0.3 }, face: { c: ['#148c4c', '#1cc82c', '#188c8c'], mix: 'marble', scale: 2, clear: 0.3 } } },
    { name: 'Freezer Burn', finish: { body: '#6cc4c4', wrap: '#2440ac', face: '#7cd0cc' } },
    { name: 'Ruby', finish: { body: { c: '#28242c', flake: '#a08c98', density: 0.1 }, wrap: { c: '#3c2c38', clear: 0.2 }, face: { c: ['#7c1838', '#c02850', '#a04c4c'], mix: 'marble', scale: 2, clear: 0.3 } } },
    { name: 'vday 2021', finish: { body: { c: '#f078cc', clear: 0.2 }, wrap: { c: '#f4a0d8', clear: 0.3 }, face: { c: ['#b0183c', '#e81c80', '#c0184c', '#e8b048'], mix: 'marble', scale: 1.2 } } },
  ],
  // --- Bogan Caps: Roadkill
  k94afc5bd: [
    { name: 'Candy Jar', art: 'roadkillwound', finish: { body: '#f0f4a4', skull: '#f4f0d0', eye: '#c86494', nose: '#c078a0', tooth: '#f4f4f0', throat: '#eca8c4' } },
    { name: 'Pink Bits', art: 'roadkillwound', finish: { body: '#f4a4a4', skull: '#f6a8a8', eye: '#c42860', nose: '#f87c60', tooth: '#fce4dc' } },
    { name: 'Pizza Box', art: 'roadkillwound', finish: { body: '#eeeae0', eye: '#8c9088', nose: '#2a282a' } },
    { name: 'Rorschach (Cast by Ariums Wife, Maia)', art: 'roadkillblots', finish: { body: { c: '#a4a4a4', clear: 0.35 }, skull: { c: ['#f0f0f0', '#c4c4c4', '#e4e4e4'], mix: 'marble' }, eye: metal('#d8a040'), nose: metal('#e0a83c'), tooth: metal('#c88c30'), throat: { c: '#b4b4b4', clear: 0.35 } } },
    { name: 'Graybles', art: 'roadkillink', finish: { body: { c: ['#9ca4ac', '#aab2b8'], mix: 'marble' }, eye: '#d4c4c0', nose: '#5c6c80', tooth: '#d4d8d8' } },
  ],
  // --- Bogan Caps: Koala-Gare Xray
  k69017060: [
    { name: 'Hot Trash', finish: { body: { c: '#dcdc8c', clear: 0.4 }, face: { c: '#c41c4c', clear: 0.2 }, eye: { c: '#1ccc3c', clear: 0.35 }, nose: { c: '#b41c30', clear: 0.2 }, cheek: { c: '#d42468', clear: 0.3 }, tooth: { c: '#d83058', clear: 0.2 }, fur: '#d4f03c', rib: '#c02070', gap: '#d87c98' } },
    { name: 'T-800', finish: { body: { c: '#c0d0dc', clear: 0.45 }, face: '#262c3c', eye: { c: '#cc1c4c', clear: 0.2 }, wink: { c: '#a8b0b8', clear: 0.3 }, cheek: '#222838', nose: '#2c3444', tooth: '#1c1e28', fur: '#eef2f6', rib: '#26282e', gap: '#a4a8a8' } },
    { name: 'Pink Eye', finish: { body: { c: '#c4d0cc', clear: 0.45 }, face: { c: '#a4c4bc', clear: 0.3 }, eye: { c: '#d8a8e0', clear: 0.25 }, nose: { c: '#b4dccc', clear: 0.3 }, cheek: { c: '#b8d4cc', clear: 0.4 }, tooth: '#d0ece4', fur: '#8c84d4', rib: '#acc8c0', gap: '#789890' } },
    { name: 'Invert Graybles', finish: { body: { c: '#c8ccc8', clear: 0.45 }, face: { c: '#8c9494', clear: 0.3 }, eye: '#1c1e26', nose: { c: '#a8b0ac', clear: 0.3 }, cheek: { c: '#d0d4cc', clear: 0.4 }, tooth: '#848c8c', fur: '#f0f2f4', rib: '#707878', gap: '#505858' } },
    { name: 'Peep Show', finish: { body: { c: '#54546c', clear: 0.35 }, face: { c: '#44465c', clear: 0.25 }, eye: { c: '#c8c8d8', clear: 0.2 }, nose: { c: '#3c3c50', clear: 0.2 }, cheek: { c: '#3c3e54', clear: 0.3 }, tooth: '#d4d0d0', fur: '#50526c', rib: '#484a60', gap: '#34364a' } },
  ],

  // --- Bogan Caps: Chad Dingo
  kc894536a: [
    { name: 'Pink Bits', finish: { body: '#f4a0a8', brow: '#f47c68', eye: '#f8ec38', nose: '#d42c80', tooth: '#f0dc6c', mouth: '#f08c98', tongue: '#f090a0' } },
    { name: 'Graybles', finish: { body: '#949494', brow: '#c4aca0', eye: '#f1efe8', nose: BLACK, mouth: '#84848a', tongue: '#949498' } },
    { name: 'Burning the Midnight Lamp', seed: 3, finish: { body: { c: ['#a43c98', '#a43c98', '#7468a4'], mix: 'fade', axis: 'y' }, brow: '#a83c9c', eye: '#dcdce8', nose: '#dcdce4', mouth: '#94388c', tongue: '#9c509c' } },
    { name: 'Colgate', finish: { body: '#6cd494', brow: '#34a878', eye: '#e4ece4', nose: '#3c4844', mouth: '#54bc80', tongue: '#60c88c' } },
    { name: 'Bronchitis', finish: { body: clear('#c8f018', 0.45), brow: clear('#d0f424', 0.4), eye: '#ecf4a4', nose: '#e4f08c', tooth: '#e8ec9c', mouth: clear('#b4e414', 0.4), tongue: clear('#bce814', 0.4) } },
  ],
  // --- Bogan Caps: Ratbastard
  k259d4f2e: [
    { name: 'Colgate', finish: { body: '#4cc8a4', mouth: '#1c7c68' } },
    { name: 'dank', finish: { body: '#6c4870', mouth: '#341c3c' } },
    { name: 'greenerr', finish: { body: '#3c8c48', mouth: '#164820' } },
    { name: 'greenish', finish: { body: '#4c5c3c', mouth: '#202a1a' } },
    { name: 'Deadbeats com.*', finish: { body: '#bcb4a4', mouth: '#7c7468' } },
  ],
  // --- Bogan Caps: Decoffinated
  kc5987951: [
    { name: 'Bone Thug', finish: { body: '#74549c', socket: '#e4d42c', eye: '#dc1c20', gum: '#a8d4e4', tooth: '#ece8c4', drip: '#74dc18', mouth: '#4c8ca0', tongue: '#c0a4cc', low: '#ece8c4' } },
    { name: 'Colourful Old Giza', finish: { body: '#84806c', socket: '#4c1018', eye: '#a01c28', gum: '#d47858', tooth: '#f4ecdc', drip: '#a43438', mouth: '#5c1820', tongue: '#c45458', low: '#f0dcc0' } },
    { name: "Dexcula's Bay Harbor Bite (Commission)", art: 'decofblood', finish: { body: '#ece8e4', socket: '#2c2e32', eye: '#54585c', gum: '#44484c', tooth: '#ece8e4', drip: '#5c6064', mouth: '#28292d', tongue: '#5c6064', low: '#d87c80' } },
    { name: "King Of D'Nile", art: 'decofnile', finish: { body: '#a0a8dc', socket: { c: '#5c4434', flake: '#c89c6c', density: 0.3 }, eye: { c: '#7c5c44', flake: '#d8ac7c', density: 0.35 }, gum: '#3c3860', tooth: '#4c4874', drip: { c: '#8c6848', flake: '#d8ac7c', density: 0.3 }, mouth: '#1f1c30', tongue: '#342c4c', low: '#6c2844' } },
    { name: 'Microplastics - Wrapped', art: 'decofplastic', finish: { body: clear('#d8d8d4', 0.25), socket: '#a8306c', eye: '#58a0a4', gum: '#7cd8d4', tooth: '#f2f0ec', drip: '#ecc41c', mouth: '#b4247c', tongue: '#ec84b8', low: '#f2f0ec' } },
  ],
  // --- CYSM: Booo (Cold Fingers)
  k443605cc: [
    { name: 'Salmon', finish: { body: { c: '#e88088', matte: true }, eye: '#c44c58' } },
    { name: 'Vanilla', finish: { body: { c: '#eeeee6', matte: true }, eye: '#dcdcc4', hand: '#e89498' } },
    { name: 'Nantes Carrot', finish: { body: { c: '#e0883c', matte: true }, eye: '#b04818' } },
    { name: 'Jalapeño Pepper', finish: { body: { c: '#4c9c48', matte: true }, eye: '#1c5424' } },
    { name: 'Pulut Taitai', finish: { body: { c: '#2c5cc8', matte: true }, eye: '#142c7c' } },
  ],
  // --- CYSM: Luna
  k392e10d6: [
    { name: 'Blue Coral', finish: { body: '#74bccc', eye: '#eef2f2', smile: '#b8dce4', cheek: '#ec6c74' } },
    { name: 'Pink Coral', finish: { body: '#ec5058', eye: '#f4e4e4', smile: '#f0b0b4', cheek: '#a8c4cc' } },
    { name: 'Very Peri', finish: { body: '#6468bc', eye: '#ecdcdc', smile: '#c8b4d0', cheek: '#383454' } },
    { name: '16-BIT ENTMT SYS', finish: { body: '#c4c4c0', eye: '#b0a8ec', eyeb: '#48207c', smile: '#8c8c94', cheek: '#b4b0ec', cheekb: '#3c1c6c' } },
    { name: 'Teradrive', finish: { body: '#6c7870', eye: '#f1efe8', cheek: '#2c2c30' } },
    { name: 'Full Moon', finish: { body: '#dcca80', eye: '#2c2624', smile: '#2c2624', cheek: '#eca48c', rabbit: '#f6f2e8' } },
    { name: 'New Moon', finish: { body: flaked('#43464c', '#8c9098', 0.06), eye: '#1c1c20', smile: '#1c1c20', cheek: '#dca8a4', rabbit: '#ecebec' } },
  ],
  // --- CYSM: Bare Bear
  ka7f08f47: [
    { name: 'Ice Bear North Pole', seed: 3, finish: { body: { c: ['#e8f2f2', '#dceeec', '#e0ecf4', '#c4d6f0'], mix: 'marble', matte: true }, head: { c: '#f2f2f0', matte: true }, back: '#2c78bc' } },
    { name: 'Grizz North Pole', seed: 3, finish: { body: { c: ['#e8f2f2', '#dceeec', '#e0ecf4', '#c4d6f0'], mix: 'marble', matte: true }, head: { c: '#94685c', matte: true }, back: '#2c78bc' } },
    { name: 'Pan-pan North Pole', seed: 3, finish: { body: { c: ['#e8f2f2', '#dceeec', '#e0ecf4', '#b4cef0'], mix: 'marble', matte: true }, head: { c: '#f2f2f0', matte: true }, ear: '#64646c', patch: '#64646c', back: '#2c78bc' } },
    { name: 'Ice Bear South Pole', seed: 5, finish: { body: { c: ['#e0ecf4', '#c4dcec', '#ccd0d8', '#dce4ec'], mix: 'marble', matte: true }, head: { c: '#f2f2f0', matte: true } } },
    { name: 'Grizz South Pole', seed: 5, finish: { body: { c: ['#dce8f4', '#bcd8ec', '#c8ccd4', '#dce4ec'], mix: 'marble', matte: true }, head: { c: '#8c6458', matte: true } } },
  ],
  // --- CYSM: Moon Bunny
  k7286bf49: [
    { name: 'Full Moon', finish: { body: '#efecb8', head: '#e4e4f4' } },
    { name: 'NASA', finish: { body: { c: ['#8494b4', '#a8bcd0'], mix: 'fade', axis: 'z' }, head: '#e4e4f4' } },
    { name: 'Galaxy', finish: { body: { c: ['#2c74ac', '#94b4bc', '#ecb48c'], mix: 'fade', axis: 'x' }, head: '#e4e4f4' } },
    { name: 'Saturn', finish: { body: metal('#a07c54', '#e0c094', 0.2), head: '#e4e4f4' } },
    { name: 'Blood Moon', finish: { body: { c: ['#56645f', '#56645f', '#d02c44'], mix: 'fade', axis: 'x' }, head: '#343c3c', eye: '#d0284c' } },
  ],
  // --- CYSM: Avo Blank
  kf67a0d92: [
    { name: 'OG Fresh', finish: { body: '#4c7c68', flesh: '#dce4b4', pit: clear('#4c7078', 0.2) } },
    { name: 'Ripe', finish: { body: '#4c4454', flesh: '#c8d8a8', pit: clear('#4c4864', 0.2) } },
    { name: 'Tamago', finish: { body: '#dcb4a8', flesh: '#bcc8f4' } },
  ],
  // --- Inkblot Caps: Blank V3
  k6c4a86b4: [
    { name: 'Apple', finish: { body: '#a4dc4c', glove: '#34a054' } },
    { name: 'Grape', finish: { body: '#a498c4', glove: '#443c6c' } },
    { name: 'Neon', art: 'blankv3neon', finish: { body: '#38383c', glove: '#404044', dart: '#4ce46c' } },
    { name: 'Analog Dreams', seed: 6, finish: { body: { c: ['#a8d0d4', '#b8d0d8', '#b89cc8', '#a868a8'], mix: 'marble' }, glove: '#f1ece8', dart: '#542c74' } },
    { name: 'Portal', seed: 4, finish: { body: { c: ['#2cb43c', '#a4e42c', '#5ccc34'], mix: 'marble', scale: 1.4 }, glove: '#b4aca8', dart: '#5ca4a4' } },
  ],
  // --- Inkblot Caps: Old Scratch
  k62960cfe: [
    { name: 'Analog Dreams', finish: { body: '#8cc4d0', mask: '#f1efec', eye: '#402060', nose: '#ece0ac', lip: '#ece6b0', tooth: '#eeeae4', gap: '#b8aca4', horn: '#c06cb0' } },
    { name: 'Monochrome', finish: { body: '#efeeec', eye: '#232226', tooth: '#f1efec', gap: '#a4a4a8', horn: '#232226' } },
    { name: 'Neon', art: 'scratchneon', finish: { body: '#2a2a2e', mask: '#303034', eye: '#28282c', nose: '#4ce46c', lip: '#4ce46c', tooth: '#2c2c30', gap: '#4ce46c', horn: '#4ce46c' } },
    { name: 'Mictlán', art: 'scratchmictlan', finish: { body: '#242226', mask: '#f1efec', eye: '#f0408c', nose: '#e8cc2c', lip: '#54349c', tooth: '#eeecea', gap: '#a09cb0', horn: '#44b0d4' } },
    { name: 'Taro', art: 'scratchtaro', finish: { body: '#a48cdc', mask: '#232226', eye: '#38b0dc', nose: '#2c94c4', lip: '#2c9cd4', tooth: '#a08cd4', gap: '#e4b43c', horn: '#f4a41c' } },
  ],
  // --- Inkblot Caps: Old Scratch V2
  ke9b91365: [
    { name: 'Dualshot', finish: { body: '#8c90a0', mask: '#f6f4f0', eye: BLACK, nose: '#f0b41c', lip: '#2c8cdc', tooth: '#d8d6d4', gap: '#84848c', horn: '#e4202c', hornb: '#3cc4c8' } },
    { name: 'Striker', finish: { body: '#2444b0', mask: '#f6f4f0', tooth: '#f8f6f4', eye: '#1c2034', gap: '#a0a0ac', horn: '#1c2034' } },
    { name: 'D’oh', art: 'scratch2sprinkles', finish: { body: '#f078b0', mask: '#f6f4f0', tooth: '#f8f6f4', eye: BLACK, nose: '#e8cc34', lip: '#b8a45c', gap: '#9cb0ac', horn: '#f0dc3c' } },
    { name: 'Future Funk', finish: { body: '#24245c', mask: '#f6f4f0', tooth: '#f8f6f4', eye: '#1c1c34', nose: '#f05ca4', lip: '#8cd0ec', gap: '#a0a0b0', horn: '#f0b8d4', hornb: '#ecec4c' } },
    { name: 'Stealth', finish: { body: '#232226', mask: '#f6f4f0', tooth: '#f8f6f4', eye: '#4c4c50', lip: '#505054', gap: '#9c9ca4', horn: '#f07c34' } },
  ],
  // --- Inkblot Caps: Blank
  k7fb206d5: [
    { name: 'Monochrome', finish: { body: '#eef0f2', glove: '#232226', dart: '#f1efec' } },
    { name: 'Olivia Light', finish: { body: '#f0b8a0', glove: '#f1efec' } },
    { name: 'Olivia Dark', finish: { body: '#242226', glove: '#f0b49c' } },
    { name: 'No Face', finish: { body: '#2c2a2c', glove: '#f0e8d8', dart: '#b87888' } },
    { name: 'Love Struck', art: 'blankheart', finish: { body: '#f0a0b0', glove: '#dcece8', dart: '#e87c94' } },
  ],

  // --- Inkblot Caps: Dickey
  k21e5f9cb: [
    { name: 'Dualshot', finish: { body: '#a6a8c0', third: '#f4c828', left: '#3aa6e4', right: '#e02440', knob: '#5a5a60', tongue: '#2ccac8', pip: '#c8243a' } },
    { name: 'Rubber', finish: { body: '#cbbc90', third: '#1d1b1c', knob: '#80643e', tongue: '#f4f0e8' } },
    { name: 'Striker', finish: { body: '#1f38b4', third: '#f4f4f6', knob: '#16226c', tongue: '#1c2250' } },
    { name: 'Frosty', finish: { body: '#74b4f4', third: '#2450c4', knob: '#f0f4f8', tongue: '#3c8cec' } },
    { name: 'Cubed', finish: { body: '#6040b8', third: '#ecc63c', left: '#e0402e', right: '#2c8a70', knob: '#8070e4', pip: '#dcdce6' } },
  ],
  // --- Sludgekidd: Bheezlebun
  ka0d17f52: [
    { name: 'It’s a boy!', finish: { body: clear('#3ea8ea', 0.3), eye: '#e8f4f8', mouth: '#8c8cc8', tongue: '#f49a90', tooth: '#f6dedc' } },
    { name: 'Rabbit of Caerbannog', art: 'bheezlebunblood', finish: { body: '#f0ece4', eye: '#c02028', mouth: '#a82c34', tongue: '#f4b0ac', tooth: '#f8dcd6' } },
    { name: 'Tastin Teal', finish: { body: '#918d86', eye: '#f0eee8', pupil: '#1d1b1c', cross: '#4a4848', mouth: '#48464a', tongue: '#24b494', tooth: '#f2f0f0' } },
    { name: 'Hypercity', finish: { body: '#ddd5c6', eye: '#24b494', pupil: '#1d1b1c', cross: '#1d2a28', mouth: '#9448bc', tongue: '#5c5c62', tooth: '#f8f4ee' } },
    { name: 'Cherry Cough Drop', finish: { body: clear('#d8201c', 0.45), ear: fade('z', '#d8201c', '#d8201c', '#f0dcd4', '#f4e8e4'), eye: '#a81420', mouth: '#1d1a1c', tongue: '#26242a', tooth: '#f4d8d0' } },
  ],
  // --- Sludgekidd: Weeper Blank
  kbbebe09e: [
    { name: 'Behind the Screen', finish: { body: clear('#788888', 0.5), crown: '#3a6466', bone: '#24c0a4', socket: '#123236', tooth: '#3caa98' } },
    { name: 'Nuka Cola', finish: { body: clear('#c83410', 0.4), crown: '#e85c14', bone: '#b83010', socket: '#5c120c', tooth: '#f0b434' } },
    { name: 'Glowing One', finish: { body: clear('#94e030', 0.4), crown: '#8cd434', bone: '#5c8430', socket: '#94e03c', tooth: '#4c7430' } },
    { name: 'Vault Kidd', finish: { body: clear('#2c6cc0', 0.4), crown: '#c89a18', bone: '#ecc020', socket: '#2c70c4', tooth: '#dcb020' } },
    { name: 'Candycorn', finish: { body: { c: ['#f4d23c', '#f4c038', '#f09a30', '#f0c890'], mix: 'fade', axis: 'z', clear: 0.4 }, crown: '#f0a03c', bone: '#e4b8b0', socket: '#e88c34', tooth: '#e4b8a4' } },
  ],
  // --- Sludgekidd: Fughoul (Nightcaps x Sludgekidd)
  k784bffde: [
    { name: 'Heck', finish: { body: '#a81a26', eye: '#e4d02c', tongue: '#e8402c', tooth: '#f0e6dc', claw: '#2a2226' } },
    { name: 'Forbidden Poison', finish: { body: '#3a9c98', brow: '#5a3aa0', eye: '#34a83c', tongue: flaked('#2c3a80', '#5a70c8'), tooth: '#ecd8b4' } },
    { name: 'Reef Terror', finish: { body: '#20b4c4', face: '#5a30b8', eye: '#8878cc', tongue: flaked('#4c8c24', '#a4d050'), tooth: '#f0e4e8' } },
    { name: 'Clear Kiss', finish: { body: '#24a4a8', eye: '#4c8c90', tongue: clear('#7c7484', 0.3), tooth: '#f0ece4' } },
    { name: 'Copper Tincture', finish: { body: fade('x', '#22b4ac', '#24a8a0', '#7c5a4c', '#6c4a40'), eye: '#a8763c', tongue: '#5a4c48', tooth: '#6c7c7c' } },
  ],
  // --- Sludgekidd: Baaaphomet Skinned
  k5d01b4f8: [
    { name: 'King of copper', finish: { body: metal('#a86a58'), skull: metal('#c07c68'), horn: metal('#c08070'), nub: metal('#b0705c'), crease: '#5e4a3e', socket: '#a8d4b4', fleece: metal('#a86a58') } },
    { name: 'King of rust', finish: { body: metal('#6c6e78'), skull: metal('#9aa0ac'), horn: metal('#a4aab8'), crease: '#6a4424', socket: '#a8702c' } },
    { name: 'Jack O’ lantern', finish: { body: '#2c221e', skull: '#ec5c1c', crease: '#2a1a16', socket: '#1c1614', fleece: '#b8481c' } },
    { name: 'Blue steel', finish: { body: clear('#1c40d0', 0.4), skull: metal('#b4bcc8'), horn: '#2c2e36', nub: metal('#a4acb8'), crease: '#5c6474', socket: '#2454e0' } },
    { name: 'Pizza Planet', finish: { body: '#4a2a84', skull: '#b4dc24', horn: '#2c50b4', nub: '#b4dc24', crease: '#7c9c1c', socket: '#2c2048' } },
  ],
  // --- Sludgekidd: Scully
  k21ac4b9a: [
    { name: 'Nuka Cola', finish: { body: clear('#b4600c', 0.45), skull: '#a82416', crease: '#4c0c0c', hole: '#c06c10', tooth: '#e8f0ec' } },
    { name: 'Thousand Hours', finish: { body: clear('#34d0b4', 0.4), skull: '#6a686c', crease: '#222026', hole: '#1c9484', tooth: clear('#2c7c7c', 0.2) } },
    { name: 'Cartoon Guts', finish: { body: '#f0589c', skull: '#5cb42c', crease: '#1c4a18', hole: '#e4242c', tooth: '#e8e47c' } },
    { name: 'Vault Kidd', finish: { body: clear('#f0b818', 0.4), skull: '#2c5c9c', crease: '#142c54', hole: '#e8c020', tooth: '#98988c' } },
    { name: 'After The Rain', art: 'scullyrain', finish: { body: clear('#d4c4bc', 0.35), skull: '#d2a424', hole: '#a88878', tooth: '#e44c24' } },
  ],
  // --- Gothcaps: Sunken Mason
  k917413b5: [
    { name: 'Windwaker', finish: { body: flaked('#464c56', '#8490a0', 0.12), top: flaked('#5a6cd4', '#e87cc8', 0.5), seal: '#ece2cc' } },
    { name: 'Obey', art: 'sunkenmasonobey', finish: { body: clear('#f4f2ee', 0.25), seal: '#24243a' } },
    { name: 'Constellation Sinner', finish: { body: clear('#e6e2de', 0.4), top: flaked('#cac2e2', '#8cecd8', 0.35), seal: '#25222e' } },
    { name: 'Stigmata', art: 'sunkenmasonstigmata', finish: { body: '#28242a', seal: '#eeeae2' } },
    { name: 'Hemostasis', finish: { body: clear('#c4101a', 0.35), top: flaked('#cc121c', '#5c0a12', 0.12), seal: '#241a1e' } },
  ],
  // --- Gothcaps: Brimcap V2
  k4b745189: [
    { name: 'Klawin\' At My Heart', finish: { body: '#8f979c', skirt: { c: ['#ecdfe0', '#a83c5c', '#ecdfe0', '#94304c'], mix: 'marble', scale: 2.4 }, seal: '#74e4c0' } },
    { name: 'Evangelion', finish: { body: '#5a2cb4', skirt: '#4c80f0', seal: '#f4a04c' } },
    { name: 'Dark Paws', finish: { body: '#4a5256', skirt: '#aaa6a2', seal: '#84dcc0' } },
    { name: 'Voidstone Oblivion', finish: { body: '#e8c8a8', seal: '#2a2e40' } },
    { name: 'Spilled Milk', art: 'brimcap2milk', finish: { body: '#c49ce8', seal: '#ecdc24' } },
  ],
  // --- Gothcaps: Sunken Visitor
  kbdebccf3: [
    { name: 'Bad Trip (Trit Variant)', art: 'sunkenvisitortrip', finish: { body: clear('#2c9c84', 0.25), top: flaked('#38b8a0', '#8cf0d8', 0.3), head: flaked('#ccd868', '#f0f4b0', 0.3), eye: '#28345c' } },
    { name: 'Crybaby', art: 'sunkenvisitorcry', finish: { body: flaked('#8c8098', '#c4b8d4', 0.2), top: flaked('#b8a4e0', '#e4dcf8', 0.35), head: '#f060ac' } },
    { name: 'Space Jace', art: 'sunkenvisitorjace', finish: { body: '#4c4044', top: flaked('#6a3a9c', '#5c84e8', 0.45), head: '#f0eeea', eye: flaked('#3c50a8', '#6ca4e8', 0.3) } },
    { name: 'Suspicious Sacrilicious', art: 'sunkenvisitorsus', finish: { body: '#25222a', head: '#f0eeea', eye: '#1d1b20' } },
    { name: 'Beige Invader (glow in the dark)', art: 'sunkenvisitorbeige', finish: { body: { c: '#d8d2bc', glow: '#7ce88c' }, head: '#f2f0ec', eye: '#1d1b20' } },
  ],
  // --- Gothcaps: Pillars
  ka137f3f1: [
    { name: 'SA R1 “Miami”', art: 'pillarsmiami', finish: { body: clear('#4a90e4', 0.4) } },
    { name: 'SA R1 “Carbon”', art: 'pillarscarbon', finish: { body: clear('#a09c98', 0.4) } },
    { name: 'SA R1 “Peaches”', art: 'pillarspeaches', finish: { body: clear('#d8bcac', 0.4) } },
  ],
  // --- Hunger Work Studio: Hidden Hunger
  k7ae7a9f1: [
    { name: 'Proof of Concept (Outer)', finish: { body: flaked('#9a938a', '#b4aca4', 0.1), gem: flaked('#a49424', '#dcd050', 0.3) } },
    { name: 'The Future is Now (Outer)', finish: { body: '#8c94a4', gem: { c: '#c4d8bc', glow: '#8cf0a4' } } },
    { name: 'Valentines 2021 (Outer)', finish: { body: '#f49cb4', gem: '#e83878' } },
    { name: 'Blurple (Outer)', finish: { body: '#848ce8', gem: '#b4c4f0' } },
    { name: 'Dopal Monster (Outer)', finish: { body: '#148ce0', gem: flaked('#343c3a', '#e0683c', 0.28) } },
  ],
  // --- Hunger Work Studio: Earl Esc
  kf4485adc: [
    { name: 'Bubblegum', finish: { body: '#ea7484' } },
    { name: 'Faux Metal', finish: { body: metal('#8498c4') } },
    { name: 'Cheesey', finish: { body: fade('z', '#e8582c', '#ec6428', '#f2a02c', '#f4d830', '#f6dc34') } },
    { name: 'Green Mess', finish: { body: '#2cc084' } },
    { name: 'Geekhack Orange', finish: { body: clear('#f4501c', 0.25) } },
  ],

  // --- Hunger Work Studio: Comedy and Tragedy
  k6e7a04f4: [
    { name: 'Pumpkin Orange', finish: { body: { c: '#d8860c', clear: 0.25 }, mask: { c: '#e4961c', clear: 0.15 }, gap: '#a85408' } },
    { name: 'Bubblegum', finish: { body: { c: ['#f85068', '#fc7888'], mix: 'fade', axis: 'z', clear: 0.2 }, mask: '#ff90a0', gap: '#c42c48' } },
    { name: 'Green Mess', finish: { body: '#54dca4', mask: '#64e4b0', gap: '#1c8c60' } },
    { name: 'Cheesey', finish: { body: { c: ['#e08830', '#dcbc28'], mix: 'fade', axis: 'z' }, mask: '#e4cc34', gap: '#b85c1c' } },
    { name: 'Mold Destroyer', finish: { body: '#1c1b20', mask: '#f45c6c', tooth: '#e46c84', eye: '#a8d8f0', gap: '#5c3848' } },
    { name: 'Faux Metal', finish: { body: '#5c6690', mask: '#8c9ac4', tooth: '#a8b4d8', eye: '#4c5478', gap: '#2a2f48' } },
  ],
  // --- Hunger Work Studio: Gargamcus
  kd0052164: [
    { name: 'Super Sticky Coprophagy', finish: { body: { c: ['#8cccdc', '#8cdc9c', '#e89cb0'], mix: 'fade', axis: 'z' }, face: { c: ['#a4dcac', '#f0e8a4', '#f4dca4'], mix: 'fade', axis: 'z' }, tache: '#8c88b8', beard: { c: ['#84d4e8', '#94dccc'], mix: 'fade', axis: 'z' }, eye: '#d8b484' } },
    { name: 'GY78BE20', finish: { body: '#a0dc2c', eye: '#68a814' } },
    { name: 'BrAF5C37-MT', finish: { body: { c: '#b86028', flake: '#f0a464', density: 0.16 }, eye: '#7c3414' } },
    { name: 'BG00BFB3', finish: { body: '#18d0c8', eye: '#0c9c98' } },
    { name: 'GrAFA9A0', finish: { body: '#ccc6b4', eye: '#948e7c' } },
  ],
  // --- KBK-KWK: Mummy I
  k38bd6a41: [
    { name: 'Riptide Rush', finish: { body: { c: ['#ccd4fc', '#cc9cf0', '#d8acf8'], mix: 'fade', axis: 'z', flake: '#f0dcfc', density: 0.08 }, seam: '#a068cc', slit: '#7c48b8', bone: '#b080e0' } },
    { name: 'Dirty Mummy', finish: { body: '#f4e09c', seam: '#8c5c20', slit: '#b02c2c', bone: '#dcb868' } },
    { name: 'Slimer', finish: { body: '#d0d470', seam: '#94a040', slit: '#64701c', bone: '#d8dc84' } },
    { name: 'King Tut', finish: { body: metal('#94703c'), seam: '#3c2818', slit: '#e01c34', bone: metal('#a88450') } },
    { name: 'BLK', finish: { body: '#38343c', seam: '#1c1a1e', slit: '#d8409c', bone: '#2c282e' } },
  ],
  // --- KBK-KWK: Karma Bat
  k68eaaa5d: [
    { name: 'Meaty', finish: { body: '#d8486c', hole: '#a02848' } },
    { name: 'Forest Whitaker', finish: { body: '#3c8450', bat: metal('#64686e'), eye: metal('#74787c'), hole: '#1a1c1e' } },
    { name: 'Honey Comb', finish: { body: '#c07030', bat: metal('#5c6066'), eye: { c: '#dca454', flake: '#f4d49c', density: 0.2 }, hole: '#1a1a1c' } },
    { name: 'Electric Green', finish: { body: '#a4c028', bat: metal('#585c62'), eye: { c: '#a8dc50', flake: '#dcf49c', density: 0.2 }, hole: '#1c1e1a' } },
    { name: 'Plum Tucker’d', finish: { body: '#8444a4', bat: metal('#5c5c8c'), eye: { c: '#8c3488', flake: '#c474c4', density: 0.15 }, hole: '#241c38' } },
  ],
  // --- KBK-KWK: Dr. Witch
  kdc78344b: [
    { name: 'Voodoo (GID)', finish: { body: { c: '#a6e424', clear: 0.2, glow: '#b4ff3c' }, skull: { c: '#b0ea34', glow: '#b4ff3c' }, hole: '#5ca00c' } },
    { name: 'Punks Dead', finish: { body: '#a0c42c', skull: metal('#74747a'), eye: '#c83454', crest: { c: ['#c87c48', '#7c4460', '#5c3050'], mix: 'fade', axis: 'y' }, hole: '#1c1a1e' } },
    { name: 'Yeti', finish: { body: '#dce4f4', skull: { c: '#a49ce4', flake: '#dcd8fc', density: 0.12 }, eye: '#e8ecf4', crest: '#9484d8', hole: '#5c4c9c' } },
    { name: 'Gremlin Green', finish: { body: '#4c9c5c', skull: metal('#5c6080'), eye: '#48a474', crest: '#4c5460', hole: '#1a1c22' } },
    { name: 'Naasfu’s Nightmare', finish: { body: { c: ['#4c4648', '#544e50', '#bcb8bc'], mix: 'fade', axis: 'z' }, skull: '#6c6466', eye: '#d42c2c', crest: { c: '#5c5658', flake: '#dcd8d8', density: 0.35 }, horn: { c: '#746e70', flake: '#e4e0e0', density: 0.3 }, hole: '#1c181a' } },
  ],
  // --- KBK-KWK: False Idol
  kcbf78641: [
    { name: 'Bet On Black', finish: { body: { c: '#38383c', flake: '#74747c', density: 0.12 }, head: metal('#54545a'), hole: '#141416' } },
    { name: 'Stay Gold', finish: { body: { c: '#b48428', flake: '#e4c06c', density: 0.2 }, head: metal('#dca83c'), hole: '#5c3c10' } },
    { name: 'Mischief (Heated)', finish: { body: { c: '#d0105c', clear: 0.2 }, head: '#e01c6c', hole: '#900840' } },
    { name: 'Graphite', finish: { body: { c: '#5c5650', flake: '#a49c90', density: 0.2 }, head: metal('#74747c'), hole: '#1a1a1c' } },
    { name: 'Master', finish: { body: '#fc98a0', head: '#347c5c', hole: '#143c2c' } },
  ],
  // --- KUG: Greaseboy v2
  k5182c875: [
    { name: 'Mr. Stealyourheart', finish: { body: '#ecebec', eye: { c: '#c4242c', flake: '#ec5c54', density: 0.15 } } },
    { name: 'Tal Rasha', art: 'greaseboytalrasha', finish: { body: metal('#54486c'), skirt: '#2c2440', eye: { c: '#64783c', flake: '#a4b46c', density: 0.25 }, rim: metal('#b49438') } },
    { name: 'Candycorn Stacks', art: 'greaseboycandycorn', finish: { body: '#f0801c', skirt: '#f0801c', eye: '#f07c28', rim: '#f4f0ec' } },
    { name: 'Pandowo', art: 'greaseboypandowo', finish: { body: '#2c2a2e', skirt: '#232126', eye: '#2c2a30', rim: '#ecebec' } },
    { name: 'Bamboo Junkie', finish: { body: '#2c2c30', skirt: '#222226', eye: { c: '#54e824', glow: '#7cff4c' }, rim: '#44444a' } },
  ],
  // --- KUG: The Sorting Cap
  k503e9a49: [
    { name: 'Starshaping', art: 'sortingstars', finish: { body: { c: '#1c2464', flake: '#5cacdc', density: 0.12 }, hat: metal('#94387c') } },
    { name: 'Cream of the Crop', art: 'sortingcream', finish: { body: '#f04c60', top: '#9498f0', hat: metal('#a4683c'), band: metal('#6c4428') } },
    { name: 'Sister of Dawn', art: 'sortingdawn', finish: { body: { c: '#a4bcdc', clear: 0.2 }, hat: { c: ['#ecc4dc', '#ec5cac', '#ecd0e0'], mix: 'marble', clear: 0.35 } } },
    { name: 'Arcade Floor', art: 'sortingarcade', finish: { body: '#34343a', hat: '#2c2838' } },
    { name: 'Mono Facial', art: 'sortingmono', finish: { body: '#2c2c30', top: '#5c5c62', hat: '#f0f0ee' } },
  ],
  // --- KUG: Monarch v1
  kb44e7cba: [
    { name: 'Mystery Machine Marble', finish: { body: { c: ['#3c5c48', '#5c5c34', '#1c7c84'], mix: 'marble' }, top: { c: ['#1c7c88', '#4c6448', '#2888a0'], mix: 'marble' }, crown: '#e07434', lid: '#2c94b8', eye: '#1c9c5c' } },
    { name: 'Black Cherry Metallic', finish: { body: '#4c1c4c', top: { c: '#5c3c74', flake: '#a48cc4', density: 0.3 }, crown: metal('#8c3c7c'), lid: metal('#742c5c'), eye: metal('#a460a4') } },
    { name: 'Bronze Age Godkiller', seed: 3, finish: { body: { c: ['#e4884c', '#246c78'], mix: 'spots' }, crown: '#e08c50', lid: '#cc6c34', eye: '#dc8448' } },
    { name: '???', finish: { body: '#34343a', top: { c: '#84888c', flake: '#c4c8cc', density: 0.25 }, crown: metal('#a0a4a8'), lid: metal('#7c8084'), eye: metal('#b0b4b8') } },
    { name: 'Timmy Turner', seed: 5, finish: { body: { c: ['#c4a0b4', '#24508c', '#b4486c', '#ccb0c0'], mix: 'marble' }, crown: { c: ['#1c5484', '#c0507c'], mix: 'split', axis: 'x' }, lid: '#cc5478', eye: '#243c6c' } },
  ],
  // --- KUG: Acid Blank
  k5ac3b6c5: [
    { name: 'Synesthesia', art: 'acidsynesthesia', finish: { body: { c: '#ecac24', clear: 0.15 } } },
    { name: 'Fear and Loathing', art: 'acidloathing', finish: { body: '#c4ccc0' } },
    { name: 'Fear and Loathing II', art: 'acidloathingtwo', finish: { body: '#28282c' } },
    { name: 'Astral Boy “Classic”', art: 'acidastralclassic', finish: { body: { c: '#5c646c', clear: 0.2 } } },
    { name: 'Astral Boy', art: 'acidastral', finish: { body: '#ecebe6' } },
  ],
  // --- Lividity: MAL-Fn
  k93522048: [
    { name: 'Abducted', art: 'malfnabducted', finish: { body: '#eabc8c', eye: '#e08c24', tooth: '#f4f2f0', lip: '#f0a4b8', hole: '#28221f', tongue: '#28221f' } },
    { name: 'Hypnoslush', art: 'malfnhypno', finish: { body: '#8c78c4', brow: '#f48cc8', eye: '#e42c24', tooth: '#232126', lip: '#f47cb8', hole: '#241c2c', tongue: '#d8282c' } },
    { name: 'Sub-Zero', art: 'malfnsubzero', finish: { body: '#eceef2', brow: '#2c64b4', eye: '#1c1c20', tooth: '#28282c', hole: '#1c2434', tongue: '#2c64b4' } },
    { name: 'Malice', finish: { body: '#8c2430', brow: '#d8a41c', eye: '#4c4c50', tooth: '#f4f2ee', lip: '#1e1a1c', hole: '#1c1214', tongue: '#e0a41c' } },
    { name: 'Infernus', finish: { body: { c: '#dc4c20', flake: '#f4a044', density: 0.08 }, brow: '#d8d4d8', eye: '#30181a', tooth: '#28262a', lip: '#e0541f', hole: '#1e1614' } },
  ],

  // --- Lividity: Baby Shriiek
  kfc3cc8bb: [
    { name: 'Carbon 14', art: 'babyshriiekcarbon', finish: { body: { c: ['#3a4ae0', '#2a30b8'], mix: 'fade', axis: 'z', flake: '#8aa4ff', density: 0.3 }, plate: { c: '#2c34c4', flake: '#a8b8ff', density: 0.35 }, socket: '#2026a0', gape: '#343ed0' } },
    { name: 'Euphoria', art: 'babyshriiekeuphoria', finish: { body: marble('#c06ad0', '#8a3cb4', '#dcaee4'), plate: marble('#e2bce8', '#cc8cd8', '#efd8f0'), socket: '#b074c8', gape: '#8038ac' } },
    { name: 'Taro', art: 'babyshriiektaro', finish: { body: '#d4d2ec', plate: '#dcdaf2', socket: '#a8a2dc', gape: '#8a80bc' } },
    { name: 'Tiger', art: 'babyshriiektiger', finish: { body: { c: ['#f07c10', '#fcb41c'], mix: 'fade', axis: 'z' }, plate: '#fbb01e', socket: '#ee8412', gape: '#d4600c' } },
    { name: 'Super Saiyan', art: 'babyshriieksaiyan', finish: { body: { c: ['#1c9cc8', '#2cb4d8'], mix: 'marble', clear: 0.2 }, plate: '#38b0d4', socket: '#1880b0', gape: '#209cc4' } },
  ],
  // --- Lividity: LivBean (DE
  k57da426a: [
    { name: 'XXX', art: 'livbeanxxx', finish: { body: marble('#9a7ce0', '#6c44c4', '#c4b0f0'), horn: '#f0b880', tip: '#d8402c', eye: '#1c1a20', cheek: '#c82c28', mouth: '#b02a24' } },
    { name: 'Splavender', art: 'livbeansplavender', finish: { body: flaked('#70727e', '#a89cd0', 0.04), horn: '#b8a0e0', tip: '#26242c', eye: '#f2f0ee', cheek: '#b8a4e4', mouth: '#4c4e58' } },
    { name: 'Orange Julius Caesar Salad', art: 'livbeanorange', finish: { body: marble('#d8d6d4', '#c2c0c0', '#e6e4e2', '#908e90'), horn: '#c02c24', eye: '#c42e26', cheek: '#dcd8d6', mouth: '#a83028' } },
    { name: 'Carbon-14', art: 'livbeancarbon', finish: { body: flaked('#2e2a38', '#7c7cb0', 0.06), horn: '#2a2632', tip: '#f2f0f0', eye: '#f45a9c', cheek: '#2e2a38', hand: '#f4f2f2', mouth: '#1a171f' } },
    { name: 'Depths', art: 'livbeandepths', finish: { body: { c: '#1c5ccc', clear: 0.35 }, horn: { c: '#2c74dc', clear: 0.35 }, tip: '#201e24', tipr: '#f2f0ee', eye: '#f4f2f0', eyer: '#201e24', cheek: '#201e24', cheekr: '#f4f2f0', mouth: '#1848a8' } },
  ],
  // --- Lividity: Liiterbox
  k71831ffc: [
    { name: 'No-Face', art: 'liiterboxnoface', finish: { body: '#2c2c30', face: '#f0f0ec', socket: '#c8c8c4', nose: '#8c8c8a', tooth: '#d4d6d4', limb: '#38383c' } },
    { name: 'Euphoria', art: 'liiterboxeuphoria', finish: { body: marble('#c462c0', '#9c48b8', '#e090d4'), face: marble('#e8b4e0', '#d48cd4', '#f0ccec'), socket: '#b060b8', nose: '#8c4ca8', limb: marble('#a868d0', '#c880d8') } },
    { name: 'Taro', art: 'liiterboxtaro', finish: { body: '#2a2a2e', face: '#c4bcec', socket: '#9084cc', nose: '#5a4c90', tooth: '#f2a81c', limb: '#36363a' } },
    { name: 'Tiger', art: 'liiterboxtiger', finish: { body: '#f08018', face: '#f68c1e', socket: '#d0601a', nose: '#9c3c18', tooth: '#f6f4ec', toe: '#f0ece4' } },
    { name: 'Beerus', art: 'liiterboxbeerus', finish: { body: '#2c74c8', face: '#7c6cac', socket: '#524684', nose: '#1f1a2c', tooth: '#f2e0cc', limb: '#2f86dc' } },
  ],
  // --- SM caps: Doll
  k99200ab1: [
    { name: 'Zero Two', art: 'dollblush', finish: { body: '#e0241c', beanie: '#e0241c', strap: '#fc8a34', star: '#e42a20', gem: '#4cd88c', face: '#f6f0ea', eye: '#5cdc90', pupil: '#f4fbf4', nose: '#f49cb4', jaw: '#dc241c', mouth: '#d8b4a8', finger: '#f8f4ee', nail: '#fc9438', pom: '#fc8a34' } },
    { name: 'Gray Space', art: 'dolldots', finish: { body: '#f0f0f0', beanie: '#6c747c', strap: '#1e1e22', star: '#f2f2f2', gem: '#7c848c', face: '#7a828c', mouth: '#3c424a', eye: '#f6f6f6', pupil: '#17171a', jaw: '#868e98', finger: '#f4f4f4', nail: '#222226', pom: '#f0f0f0' } },
    { name: 'Hyper', art: 'dolltears', finish: { body: '#2ab4c4', beanie: '#26a4b4', strap: '#dcdfe0', star: '#6a665e', gem: '#34c4cc', face: '#eceae8', eye: '#8a4cb0', pupil: '#5e5a58', nose: '#6a665e', mouth: '#a8a8ac', jaw: '#24aabc', finger: '#30b8c8', nail: '#8448a8', pom: '#6a665e' } },
    { name: 'Analog Dreams', art: 'dollcross', finish: { body: '#ee9cd8', beanie: '#5cd4cc', strap: '#f2e2a4', star: '#ee90d4', gem: '#5cd4cc', face: '#d8d0dc', eye: '#7cdcdc', pupil: '#f2dc94', nose: '#f090cc', mouth: '#9c90a8', jaw: '#e4e0e4', finger: '#f0e8ee', nail: '#f2e094', pom: '#8a24b0' } },
    { name: 'Honey', finish: { body: '#949cc8', beanie: '#e4d020', strap: '#e4d020', star: '#4a2a26', gem: '#e07050', face: '#dcb0e4', eye: '#3a90ec', pupil: '#1c1a24', nose: '#dc6850', mouth: '#a878b4', jaw: '#e07454', finger: '#d8b0e4', nail: '#4a9cf0', pom: '#e87c5c' } },
  ],
  // --- SM caps: Toad Li
  kf0496a6b: [
    { name: 'Zero Two', art: 'toadliblush', finish: { body: '#e82830', eye: '#5cdc90', nose: '#f4a0b4', tooth: '#f8f6f0', wrap: '#f88430', face: '#f6f0ee', patch: '#fc7a2c' } },
    { name: 'Hyper', art: 'toadlidrips', finish: { body: '#28acb8', ear: '#dfe0e0', eye: '#8a4cb0', nose: '#6a645c', tooth: '#f6f4ee', wrap: '#6e6a68', roll: '#9450b4', face: '#ecebe8', button: '#8a4cb0', patch: '#d8d6d0' } },
    { name: 'Analog Dreams', art: 'toadlicross', finish: { body: '#ee9cdc', eye: '#7cdcd4', nose: '#f0dc94', tooth: '#f4f0f0', wrap: '#64d8d0', roll: '#ec90d8', face: '#dcd8e0', patch: '#8c28b0' } },
    { name: 'Devils Among', art: 'toadlistripes', finish: { body: '#6a4434', ear: '#9c9ca0', eye: '#fc7420', nose: '#26201f', tooth: '#f6f2ea', wrap: '#94969a', face: '#5c3a30', button: '#6a4436', patch: '#fc7c1c' } },
    { name: 'Honey', art: 'toadlitips', finish: { body: '#ecd410', ear: '#5a3830', eye: '#6cb8e8', nose: '#4c2c28', tooth: '#98a4d0', wrap: '#3c9cf4', roll: '#8890b8', face: '#e4bce4', button: '#e07850', patch: '#ec8058' } },
  ],
  // --- SM caps: Fulu
  k46f34c5c: [
    { name: 'OG Red', finish: { body: '#2e2e32', gourd: '#d81c24', cord: '#34c054', vine: '#2c9ce4' } },
    { name: 'OG Orange', finish: { body: '#2e2e32', gourd: '#fc7440', cord: '#30bc50', vine: '#2c9ce4' } },
    { name: 'OG Yellow', finish: { body: '#2e2e32', gourd: '#f0b010', cord: '#38c45c', vine: '#2c94dc' } },
    { name: 'OG Green', finish: { body: '#2e2e32', gourd: '#18a044', cord: '#ec50a8', vine: '#2c9ce4' } },
    { name: 'OG Cyan', finish: { body: '#2e2e32', gourd: '#1c70dc', cord: '#ec50b0', vine: '#30a4ec' } },
  ],
  // --- SM caps: Egg Supreman
  k96464cbb: [
    { name: 'OG', finish: { body: '#ecc8b0', hair: '#2c2a2c', fin: '#dc2424', nose: '#e8907c', eye: '#f2f0ec', brow: '#232123' } },
    { name: 'Qixi', art: 'eggsuphearts', finish: { body: '#ece4e0', hair: '#fc90bc', fin: '#dc2830', eye: '#f0f0f0', brow: '#252326' } },
    { name: 'Action Kamen', finish: { body: '#2c50b8', hair: '#3058c4', fin: '#d42428', eye: '#e8c038', brow: '#2c50b8', beard: '#232226', jaw: '#ecc4b8' } },
    { name: 'Anlog Dreams', art: 'eggsupswirl', finish: { body: '#ece6dc', hair: '#f49cd8', fin: '#8c28a8', eye: '#f2ecc0', brow: '#74d8d8', cigarette: '#f0d850' } },
    { name: 'Taro', art: 'eggsupplaid', finish: { body: '#e6dcd2', hair: '#7c54d0', fin: '#1ca484', eye: '#a8a0ec', brow: '#232126', cigarette: '#f0cc20' } },
  ],
  // --- BKM Caps: Blobbert
  k445f9e4f: [
    { name: 'Brass Age', finish: { body: metal('#a49058'), mouth: metal('#6c5a30') } },
    { name: 'Blurple Cheese', art: 'blobbertcheese', finish: { body: '#5a34b8', eye: '#8cc8e0', mouth: '#4628a0' } },
    { name: 'Mintigoo', art: 'blobbertgoo', finish: { body: { c: ['#4ca486', '#1f7c68', '#176a5c'], mix: 'fade', axis: 'z', clear: 0.25 }, knob: '#74e09c', mouth: '#74dc98' } },
    { name: 'HvitSvartGull', art: 'blobbertgold', finish: { body: '#2a282c', eye: '#f2f0ee', knob: '#f4f2f0', mouth: '#17161a' } },
    { name: 'Octopus', art: 'blobbertband', finish: { body: '#8420a0', eye: '#e8b4f0', knob: '#b43cd0', tooth: '#f4d8f4', mouth: '#4c1064' } },
  ],
  // --- BKM Caps: G4rble: Collab
  k8447bc9d: [
    { name: 'Shark Tooth Grin', art: 'garbleteeth', finish: { body: '#7c7c48', lip: { c: '#8c8c44', clear: 0.3 }, pool: '#9ca49a', eye: '#f4f4f4', iris: '#b46c2c', pupil: '#2a1c18' } },
    { name: 'Golden Nugget', art: 'garblegold', finish: { body: { c: ['#e88c18', '#f0a020'], mix: 'marble', clear: 0.2 }, lip: '#fce028', pool: { c: '#fcbc30', flake: '#fce884', density: 0.12 }, eye: { c: '#fcb01c', clear: 0.3 }, iris: '#fcb01c', pupil: '#c42c14' } },
    { name: 'Blind Banshee', art: 'garblecracks', finish: { body: '#f03060', lip: { c: ['#d8202c', '#fc4420', '#7c2430'], mix: 'marble', clear: 0.3 }, pool: '#ff6c98', eye: '#c4f0f0' } },
    { name: 'Cookie Monster', art: 'garblecookie', finish: { body: '#1c64c8', pool: '#1c1c22', eye: '#f6f6f6', iris: '#f6f6f6', pupil: '#1c1c20' } },
    { name: 'Take the Bait', art: 'garblebait', finish: { body: { c: '#e8e8e4', flake: '#ffffff', density: 0.2 }, lip: '#a4ac34', pool: '#dcdcd6', eye: '#eeeeec', iris: '#e8a044', pupil: '#5c6484' } },
  ],
  // --- BKM Caps: Boyle
  k19c9370f: [
    { name: 'Furuncle (OG)', finish: { body: '#fce0d4', boil: '#f8a090', spot: '#f48474', eye: '#f4f0ee', pupil: '#4488b4', nose: '#f8bcac', mouth: '#dc5c60' } },
    { name: 'Blue Damasco', finish: { body: marble('#8490a4', '#646e82', '#a4b0c0', '#747e92'), boil: '#f2f2f0', spot: '#ccd2da', eye: '#74cc1c', mouth: '#2c3240', pupil: '#74cc1c' } },
    { name: 'Ocean Spray', finish: { body: { c: ['#2ca4c4', '#2048b4', '#2838a8'], mix: 'fade', axis: 'x' }, boil: '#f4f4ec', spot: '#6cc0d8', eye: '#8cb8a0', mouth: '#b4ecc4', pupil: '#8cb8a0', nose: '#2c70c4' } },
    { name: 'Citadel Seer', finish: { body: { c: ['#1c3430', '#26282a'], mix: 'fade', axis: 'z' }, boil: metal('#e0a850'), spot: metal('#c89840'), eye: '#f4f4f2', nose: '#1c1c1e', mouth: '#141416', pupil: '#f4f4f2' } },
    { name: 'Marmelade', finish: { body: { c: '#d43018', clear: 0.35 }, boil: '#fc7850', spot: '#fc8460', eye: '#b42414', pupil: '#b42414', mouth: '#a82014' } },
  ],
};
