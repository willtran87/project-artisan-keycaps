// Colorways matched by eye to archive photos, for the sculpts in models12.js and
// models13.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });

export const MATCHED7 = {
  // --- Fraktal Kaps: Blank (SA)
  k968c0faa: [
    { name: 'Cyberspace', seed: 3, finish: { body: { ...marble('#3c3458', '#5c5c94', '#8c7cb4', '#e41c64'), clear: 0.4 }, top: { ...marble('#5c3c74', '#e41c64', '#ec2c74', '#7cb4cc'), clear: 0.5 } } },
    { name: 'I Blue It', finish: { body: { c: '#2c9ccc', flake: '#8cd8f0', density: 0.3 } } },
    { name: 'Motion of the Ocean', seed: 5, finish: { body: { ...marble('#0c1c4c', '#143c84', '#1c5cac', '#2c74c4'), clear: 0.5 } } },
    { name: 'Shredded Mermaid', art: 'chips', finish: { body: { ...marble('#5c9c90', '#84bcac', '#b0d4c4', '#6cac9c'), clear: 0.3 } } },
    { name: 'Copper Dropper', seed: 4, finish: { body: { c: '#7c4434', flake: '#b8745c', density: 0.4 }, top: { ...marble('#7c4434', '#7c4434', '#6c5454', '#3c748c'), flake: '#b8745c', density: 0.3 } } },
  ],

  // --- KeyLabs Keycaps: Corvus
  kf0d9f9c2: [
    { name: 'Sphinx', finish: { body: '#34587c', hood: '#b4a0a6', brow: '#5c88ac', eye: '#3c78a8', third: '#4c94c4' } },
    { name: 'Black Widow', seed: 3, finish: { body: { c: ['#8c1830', '#7c1428', '#1e1a1e', '#1e1a1e'], mix: 'fade', axis: 'y' }, hood: '#201e22', brow: '#a01c38', beak: '#201d21', eye: WHITE } },
    { name: 'Blackpink', seed: 6, finish: { body: { c: ['#ece6e6', '#ece6e6', '#201c20', '#201c20'], mix: 'fade', axis: 'y' }, hood: marble('#1f1a1e', '#a83c4c', '#c85464', '#2a1c20'), brow: '#f0ecec', beak: '#201c20', eye: '#c02c3c', third: '#dc3c4c' } },
    { name: 'Mint', finish: { body: { c: '#6cd4b8', clear: 0.3 }, beak: { c: '#6cd4b8', clear: 0.3 } } },
    { name: 'Blood on the Leaves', seed: 2, finish: { body: { c: ['#5c5054', '#40383c', '#241e22'], mix: 'fade', axis: 'y' }, hood: marble('#1f1c20', '#2a2024', '#1f1c20', '#a81c24'), brow: '#d8d4d4', beak: WHITE, eye: '#d8d4d4', third: '#5c4c50' } },
  ],

  // --- Sandun: Grim Reaper
  k3814eca3: [
    { name: 'Mercury Gray', finish: { body: '#a4a4a6', skull: '#b8b8b8' } },
    { name: 'Gold', finish: { body: '#a87c2c', skull: '#dcb44c' } },
    { name: 'Orange Boi', finish: { body: '#d8483c', skull: '#e05c50', socket: '#5c1418' } },
    { name: 'Fruit Pudding Blue', finish: { body: { c: '#2c5ce0', clear: 0.4 }, skull: '#c4d0ec', socket: '#142c84', rune: '#142454' } },
    { name: 'Painful Black', finish: { body: '#4c4c56', skull: '#74747e' } },
  ],

  // --- 1of1Keycaps: Bonsai
  ke2c87564: [
    { name: 'Prosperity Uemura', art: 'coins', finish: { body: { ...marble('#0c3820', '#14582c', '#1c7c3c'), clear: 0.3 }, sand: metal('#c08c34'), leaf: '#12905c' } },
    { name: 'Pot of Gold Audubon', finish: { body: metal('#b8862c'), leaf: '#1cb444' } },
    { name: 'Pot of Gold Ferdinand', finish: { body: metal('#b8862c'), leaf: { c: ['#148c34', '#1cb444'], mix: 'fade', axis: 'x' } } },
    { name: 'Pot of Gold Patrick', finish: { body: metal('#b8862c'), leaf: '#14a040' } },
    { name: 'Pot of Gold Vasco', finish: { body: metal('#b8862c'), trunk: '#5c3420', leaf: '#28bc3c' } },
    { name: 'Oscar (1.5u)', finish: { body: marble('#a8a496', '#8a8678', '#c4c0b4'), sand: '#b4b0a2', trunk: '#6a3a20', leaf: '#1c7038' } },
    { name: 'Gerald (1.5u)', finish: { body: '#1f6a38', sand: '#2c7a44', trunk: '#6a3c22', leaf: marble('#1c9a34', '#176c38') } },
    { name: 'Gustav (1.5u)', finish: { body: marble('#8ea0b8', '#56697e', '#b8c4d4'), sand: '#c0ccdc', trunk: '#1c1c20', leaf: '#f0f0f0' } },
    { name: 'Moraine (1.75u)', finish: { body: marble('#b8b8b0', '#7e817c', '#d8d8d0'), sand: '#dcdcd4', trunk: '#7a4420', leaf: marble('#14a83c', '#126c44') } },
    { name: 'Queenie (1.5u)', finish: { body: marble('#c42c2c', '#e49090', '#a01c1c'), sand: '#e8a8a4', trunk: '#e8dcd4', leaf: '#7c8480' } },
    { name: 'Sophie (1.75u)', finish: { body: marble('#6c80a0', '#4c5c78', '#a8b8cc'), sand: '#c0cce0', trunk: '#18181c', leaf: '#e8eef4' } },
  ],

  // --- Fraktal Kaps: Frosted Blank
  k52563233: [
    { name: 'Black Ice', finish: { body: { c: '#a8acb4', clear: 0.75 }, top: { c: '#c4c8ce', clear: 0.6 } } },
    { name: 'Holy CR*P! :)', art: 'smile', finish: { body: marble('#94a4a4', '#a4b4b2', '#b0beba') } },
    { name: 'Pure Grime', art: 'grime', finish: { body: '#ece6ee' } },
    { name: 'Seltzer Static', finish: { body: { c: '#14508c', clear: 0.2 }, top: { c: '#4c8cac', flake: '#d4e4ec', density: 0.6 } } },
    { name: 'Modern Muse :(', art: 'frown', finish: { body: { c: '#0c5468', clear: 0.2 }, top: { ...marble('#1c7c9c', '#3c98b8', '#5cacc4'), flake: '#a4d4dc', density: 0.2 } } },
  ],

  // --- Gothcaps: Hellcap V1
  ke369ba92: [
    { name: 'Alter Boy', finish: { body: '#2c2628', top: '#4c4446', seal: '#ece6dc', plate: '#2c2628' } },
    { name: 'Purple Drank Communion (Black Variant)', finish: { body: '#1e1b20', top: { c: '#5c3c64', flake: '#b484bc', density: 0.4 }, seal: '#1a181c', plate: { c: '#5c3c64', flake: '#b484bc', density: 0.4 } } },
    { name: 'Shaquille O’Teal', finish: { body: '#7cc4a4' } },
    { name: 'Simp Juice', finish: { body: { c: ['#6c94d8', '#8cb0e8', '#a4bcec'], mix: 'fade', clear: 0.4, flake: '#c8f4ec', density: 0.16 }, seal: { c: '#a8c0f0', clear: 0.5 } } },
    { name: "Olivia's Lust", art: 'lustdrip', finish: { body: '#e8a08c', top: '#c4d0dc', seal: '#26262e', plate: '#c4d0dc' } },
  ],

  // --- Grimey as Fuck: Garbo Puss v1
  k6ce35f44: [
    { name: 'Clout 9', finish: { body: '#64c4b4', muzzle: '#e8e0ec', eye: '#ecf0f0', third: '#bcdc84', mouth: '#a02c74', jaw: '#dcd42c', tooth: '#f0ecb0', wart: '#ec6c84' } },
    { name: 'Bluntman (Regular & Leafy)', finish: { body: '#802ca0', muzzle: '#8c34ac', nose: '#ec9ca8', eye: '#bcc04c', mouth: '#2c1438', jaw: '#54d484', tooth: '#ece8dc', wart: '#54d484' } },
    { name: 'Meowno-chrome', art: 'tuxpuss', finish: { body: '#201f23', muzzle: '#ecebec', nose: '#1b1a1e', eye: '#f0f0f0', mouth: '#74747c', jaw: '#1d1c20', tooth: '#d8d8dc', wart: '#ecebec' } },
    { name: 'Partly Clouty', finish: { body: '#1474d4', muzzle: '#f0f0f0', nose: '#6c3c24', eye: '#3c90e8', third: '#2c9c74', mouth: '#7c3484', jaw: '#f4d800', tooth: '#f0e050', wart: '#f09068', ear: '#1c84e0' } },
    { name: 'Hype Refused', seed: 4, finish: { body: marble('#3c2468', '#6c2c94', '#8c44ac', '#2c1c4c'), muzzle: '#d4d0d8', eye: '#54c4b4', third: '#3cb4b4', mouth: '#241a34', jaw: { c: '#3c2c94', flake: '#4cb4dc', density: 0.4 }, tooth: '#f0f0ec', wart: '#241a34' } },
  ],

  // --- Jelly Key: Zen Pond III: Cherry Circle of Life
  ked9d508: [
    { name: 'Ochiba Emerald / 1u (Cherry R4)', finish: { body: { c: ['#a4c42c', '#5cb85c', '#1c9cb4', '#1c54a4'], mix: 'fade', axis: 'x' }, fall: { c: ['#dce45c', '#d4ecd0', '#5cd0e4', '#3c8cd0'], mix: 'fade', axis: 'x' }, deep: { c: ['#5c9c2c', '#2c8c6c', '#14648c', '#143c7c'], mix: 'fade', axis: 'x' }, pad: '#d4e8dc', fish: '#f0c03c', spot: '#dc441c' } },
    { name: 'Ochiba Emerald / 2.75u (Cherry R1)', finish: { body: { c: ['#54cc3c', '#3cb48c', '#2c7cc4', '#1c4494'], mix: 'fade', axis: 'x' }, fall: { c: ['#b4ec7c', '#8cdcd0', '#64b4e4', '#3c74c0'], mix: 'fade', axis: 'x' }, deep: { c: ['#2c8c2c', '#1c7c74', '#14548c', '#142c6c'], mix: 'fade', axis: 'x' }, pad: '#c8e4dc', fish: '#ec7c2c', spot: '#d43c1c' } },
    { name: 'Ghost Asagi / 1u (Cherry R4)', finish: { body: '#4c4c56', fall: '#9c9ca8', deep: '#24242a', pad: '#ccccd0', fish: '#e8582c', spot: '#ecdcd0' } },
    { name: 'Doitsu Arctic / 2.25u (Cherry R1) Shift', finish: { body: { c: ['#dcdcd8', '#8cd4d8', '#1cb0bc', '#1494a4'], mix: 'fade', axis: 'x' }, fall: { c: ['#f0f0ec', '#c4e8e8', '#74dce0', '#54c4cc'], mix: 'fade', axis: 'x' }, deep: { c: ['#b8c0bc', '#4cb8c0', '#148c9c', '#107884'], mix: 'fade', axis: 'x' }, pad: '#dceeec' } },
    { name: 'Goshiki Ruby / 6.25u (Cherry Spacebar)', finish: { body: { c: ['#3c5494', '#c83830', '#dc3c28', '#e8844c'], mix: 'fade', axis: 'x' }, fall: { c: ['#8ca0c8', '#ec7c6c', '#f0745c', '#f4b48c'], mix: 'fade', axis: 'x' }, deep: { c: ['#24346c', '#8c2424', '#a8281c', '#c8602c'], mix: 'fade', axis: 'x' }, pad: '#e8c8c0', fish: '#f0e4d4', spot: '#e0501c' } },
  ],

  // --- Jelly Key: Coral Oasis
  k9d89db60: [
    { name: 'Naiad Teardrop / 1u / SA', finish: { body: '#1c5c9c', comb: '#3cb82c', brain: '#54cc34', bloom: '#e04480', tube: '#f0602c' } },
    { name: 'Gaea Heart / 2u / SA', finish: { body: '#24644c', comb: '#e4bc74', brain: '#ccc49c', bloom: '#ecb42c', tube: '#e87c5c' } },
    { name: 'Naiad Teardrop / 2u / Naked', finish: { body: '#1c4c94', comb: '#3c7cb4', brain: '#d8ccac', bloom: '#8c349c', tube: '#f04434' } },
    { name: 'Gaea Heart / 1u / Droplet', finish: { body: '#24743c', comb: '#e8dcac', brain: '#2c3494', bloom: '#8c449c', tube: '#f0602c' } },
    { name: 'Pandora Treasure / 6.25u / Droplet', finish: { body: '#34348c', comb: '#ecc08c', brain: '#f07c24', bloom: '#8c54b4', tube: '#f0a02c' } },
  ],

  // --- Keycat: Spaceship
  k9780041a: [
    { name: 'Mizu Doge - GB', finish: { body: '#ece6e6', trim: '#d8189c', face: { c: '#6c48bc', clear: 0.2 }, muzzle: '#a48cdc', nose: '#4c2c94', eye: '#2c1c4c', dot: '#d8ccf0', tongue: '#5c3ca4' } },
    { name: 'Blue Totoro - GB', finish: { body: '#5ca4dc', trim: '#e8ecf0', face: '#4474a8', muzzle: '#e8ecec', nose: '#203c60', eye: '#e8ecec', dot: '#7cb48c', cheek: '#e8ecec', tongue: '#e8ecec' } },
    { name: 'Pink Noel Hippo - GB', finish: { body: '#ec9484', trim: '#7cccd4', face: '#6cb4cc', nose: '#5ca0bc', eye: '#1c1c24', dot: '#6cb4cc' } },
    { name: 'Laser', finish: { body: '#2c2878', trim: '#24a0b0', face: '#d8444c', muzzle: '#f0ecec', dot: '#54b8cc', tongue: '#ec7c7c' } },
    { name: 'Snowflake', finish: { body: '#94c8cc', trim: '#dce0d4', face: '#9cbcc0', muzzle: '#d8e4e4', nose: '#5c9ca4', eye: '#344c50', dot: '#c8d8d8', tongue: '#e08478' } },
  ],

  // --- MFCAPS: Topre Gamer Sets
  kac66aa33: [
    { name: 'L.A. Glass (MK2)', finish: { body: { c: '#b0b8c0', clear: 0.8 }, top: { c: '#ccd2d8', clear: 0.7 } } },
    { name: 'Basic Black', finish: { body: { c: '#222226', matte: true } } },
    { name: 'Channel Orange', finish: { body: { c: '#c47408', clear: 0.6 }, top: { c: '#bc9060', clear: 0.4, matte: true } } },
    { name: 'Pink Mink', finish: { body: { c: '#e4747c', matte: true } } },
    { name: 'Z TBD (Pink)', finish: { body: { c: '#d4549c', clear: 0.35, matte: true } } },
  ],

  // --- S-Craft Studio: Pokémon
  ke13ff002: [
    { name: 'Bulbasaur', finish: { body: '#dc501c', pocket: '#48c0b4', leaf: '#2c7c20', ear: '#2c9440', eye: '#a4181c', cheek: '#2c948c', ball: '#4ca42c', pad: '#dcd4c8', button: '#ecb81c' } },
    { name: 'Pikachu', finish: { body: '#c8101c', pocket: '#f8c81c', leaf: '#849c44', ear: '#1c181c', cheek: '#e4382c', ball: '#dc3024', pad: '#94848c', button: '#ecc41c' } },
    { name: 'Chikorita', finish: { body: '#e89ca4', pocket: '#9ccc84', leaf: '#28685c', ear: '#3c9c54', eye: '#a4283c', cheek: '#9ccc84', ball: '#c44878', pad: '#4c98a4', button: '#ecc454' } },
    { name: 'Jolteon', finish: { body: '#b0b4c0', pocket: '#f4c41c', leaf: '#149494', belly: '#f4ecdc', cheek: '#f4c41c', ball: '#149494', pad: '#2448b4', button: '#ecbc24' } },
    { name: 'Abra', finish: { body: '#147468', pocket: '#e0b84c', leaf: '#843c5c', belly: '#8c5830', eye: '#5c3c20', cheek: '#e0b84c', ball: '#c8303c', pad: '#e4e0d4', button: '#dc3038' } },
  ],

  // --- Stupid Fruit: Craglus
  k25ef9ef7: [
    { name: 'Master', finish: { body: '#b48870', eye: '#94705c' } },
    { name: 'I Dropped My Icee', seed: 5, finish: { body: { c: ['#24547c', '#6c5458', '#dc4c20', '#dc4c20'], mix: 'fade' }, lip: marble('#d8542c', '#a8949c', '#94909c', '#28242a'), mouth: '#f0602c', eye: '#24547c', crest: '#d8c8c8' } },
    { name: 'A [Bad] Fire Inside', finish: { body: '#1480c0', lip: '#1840dc', mouth: '#1438c4', eye: '#e85428' } },
    { name: 'Just Give Me The Dang Ice Cream Harold', finish: { body: { c: '#ccc8ce', clear: 0.3 }, lip: metal('#4c80cc'), mouth: '#c85484', eye: '#8c888c', crest: '#ec6c74' } },
    { name: 'Cold Pressured', seed: 7, finish: { body: marble('#2c2c2e', '#7c7c7e', '#bcbcbc', '#e4e4e4'), lip: marble('#8c8c8e', '#dcdcdc', '#ececec') } },
  ],

  // --- Bro Caps: Ribbit V2
  ke6215c16: [
    { name: 'Bubblegum Puke', seed: 4, finish: { body: marble('#5c5cc4', '#7c48b4', '#a844ac', '#cc50a8') } },
    { name: 'Blackenberry', art: 'blackberries', finish: { body: '#e02ca4' } },
    { name: 'Ribberator Blue', finish: { body: { c: '#3484c8', clear: 0.5 }, eye: { c: '#2c74b8', clear: 0.5 } } },
    { name: 'Hellfire', finish: { body: { c: ['#1a1618', '#1a1618', '#8c1818', '#a81c1c'], mix: 'fade', axis: 'y' }, eye: '#8c141c' } },
    { name: 'BRED', finish: { body: { c: '#20282c', matte: true }, eye: '#e02418' } },
  ],

  // --- Bungkee: Fuku
  ka090f969: [
    { name: 'Azuki', finish: { body: '#d8646c', face: '#f4bcb0', snout: '#e07c7c', ear: '#e07c7c', pin: '#ec9c94' } },
    { name: 'Pinku', finish: { body: '#7c7c78', face: '#c0bcbc', snout: '#ec7c84' } },
    { name: 'Cultured', finish: { body: '#c4bcd4', face: '#e4e0ea', snout: '#4c5484' } },
    { name: 'Mictlan Hot Pink', finish: { body: '#1d1a1e', face: '#c4c4ce', snout: '#d85c84' } },
    { name: 'Olivia', finish: { body: '#1d1a1e', face: '#d4d0da', snout: '#f0c09c' } },
  ],

  // --- Deathcaps: MX Blanks/Sets
  kaf8babb8: [
    { name: 'Napalm', seed: 3, finish: { body: '#d8683c', top: marble('#5c4038', '#a85838', '#d8683c', '#e07848') } },
    { name: 'Blackberry Mint', finish: { body: '#acd074', top: marble('#7c70c8', '#8c80d4', '#a498e0') } },
    { name: 'Cherry Slush', finish: { body: { c: '#ac1c2c', clear: 0.35 } } },
    { name: 'Blueberry Yougurt', seed: 2, finish: { body: marble('#9440b8', '#a858c4', '#c48cdc', '#dcb4ec') } },
    { name: 'Refresh Black', finish: { body: '#161418' } },
  ],

  // --- LandCaps: Rangda v2
  k1b73a425: [
    { name: 'Signature', finish: { body: '#f0e4d4', hair: '#e8941c', crown: '#dc641c', eye: '#f4ecdc', pupil: '#dc4c14', tooth: '#f4f0e8', tongue: '#e4581c', flame: '#f4c42c', mouth: '#2c1418' } },
    { name: 'Blood Serpent', finish: { body: '#d8e4ec', hair: { c: ['#1c4894', '#1c4894', '#b4241c', '#b4241c'], mix: 'fade', axis: 'y' }, crown: '#e44c2c', eye: '#f4bc14', tongue: '#c02420', flame: '#f0782c', nose: '#a8c4dc' } },
    { name: 'Phantasm', finish: { body: '#6c6428', hair: '#24848c', crown: '#d8b434', eye: '#34acb4', pupil: '#241c2c', tusk: '#3cb8a4', tooth: '#8c5cb8', tongue: '#c8549c', flame: '#e0cc34', mouth: '#1c1620' } },
    { name: 'Abyss', finish: { body: '#bc1c4c', hair: '#7434b0', crown: '#e8e0f4', eye: '#2484d0', pupil: '#f0f0f4', tooth: '#f4f4f4', tongue: '#b4245c', flame: '#349cdc', mouth: '#1c1428' } },
    { name: 'Hippo', finish: { body: '#4c5658', hair: '#384044', crown: '#e8b0a8', eye: '#ecd4d0', pupil: '#34343c', tusk: '#e8a8a0', tooth: '#f0d8d0', tongue: '#e8b0a8', flame: '#4c5658', mouth: '#1c1c20' } },
  ],

  // --- B.o.B Handcraft: Gengar
  k2ea1f6a1: [
    { name: 'OG', finish: { body: '#54307c', eye: '#8c281c', pupil: '#341014', tooth: '#e4dcac', mouth: '#2c1a20' } },
    { name: 'Laser B', finish: { body: '#2a3280', eye: '#cc2c60', pupil: '#ec94b4', tooth: '#e0e0e4', mouth: '#161a48' } },
    { name: 'Transparent Pink', finish: { body: { c: '#dc1c4c', clear: 0.5 }, eye: { c: '#a8143c', clear: 0.3 }, pupil: '#7c0c2c', tooth: '#ecb4a8', mouth: '#a81038' } },
    { name: 'Luminous Blue', finish: { body: { c: '#14587c', clear: 0.2 }, eye: '#e8e01c', tooth: '#dce6ec', mouth: '#0c2c44' } },
    { name: 'G030 Dark Knight Purple', finish: { body: '#4c4456', eye: '#e02420', tooth: '#ecdfc0', mouth: '#1c181e' } },
  ],

  // --- Goldenstar Keycap: Napicorn
  ke03e9874: [
    { name: 'Hyperfusion', art: 'duskmuzzle', finish: { body: '#c8beb8', hood: '#701c70', ear: '#5cc8ac', horn: '#7c2468', hair: '#5cccb4', face: '#ccbcbc', muzzle: '#5cc8b0', eye: '#2c4c74', paw: '#80247c', bean: '#7cdcc4', belly: '#349484' } },
    { name: 'Laser', finish: { body: '#c83050', hood: '#2a2250', ear: '#d03c58', horn: '#ecdcd8', hair: '#54acac', face: '#dc3c54', muzzle: '#54b0b0', eye: '#2c1c40', paw: '#2a2250', bean: '#ecd4d4', belly: '#247478' } },
    { name: 'Hanami', art: 'petals', finish: { body: '#ecdede', hood: '#dcc8c8', ear: '#8c7c74', horn: '#b4a8a0', hair: '#746c60', face: '#f0e8e8', muzzle: '#eca4b8', eye: '#54442c', paw: '#ecc8d0', bean: '#dc7494', belly: '#e898ac' } },
    { name: 'Moo', art: 'cow', finish: { body: '#f0efec', ear: '#ec8890', horn: '#eca42c', hair: '#5c341c', muzzle: '#ec949c', eye: '#1c4cb4', paw: '#2a282c', bean: '#3c383e', belly: '#8c5c4c' } },
    { name: 'Patchwork', seed: 4, finish: { body: '#ec94c4', ear: '#c83464', horn: '#ecd44c', hair: { c: ['#5cd4c4', '#f0ecc4', '#f0a4cc', '#9454cc'], mix: 'fade', axis: 'x' }, face: marble('#b490dc', '#f0a44c', '#e4d4ec', '#e85c94'), muzzle: '#b088d8', eye: '#e8504c', paw: '#f0b8d0', bean: '#e8649c', belly: '#f0b8d0' } },
  ],

  // --- Goldenstar Keycap: Unipaw
  kee42266f: [
    { name: 'OG', finish: { body: '#f0ecec', hat: { c: ['#ec8024', '#5484b8'], mix: 'split' }, ear: '#f0a0b8', horn: '#ec8024', iris: '#44a43c', muzzle: '#ec8024', nose: '#f4a4b8', stripe: { c: ['#d4681c', '#3c6498'], mix: 'split' }, bead: '#1c1a1e' } },
    { name: 'Cheshire', art: 'cheshire', finish: { body: '#4c5058', hat: '#383c46', snout: '#5c626c', ear: '#34687c', horn: '#348090', iris: '#4c94a8', muzzle: '#3c4048', nose: '#e88c54', paw: '#5c5c64', bean: '#a8b4bc', stripe: '#349cac', bead: '#ecebec' } },
    { name: 'Destiny', finish: { body: { c: '#b02c88', flake: '#e8d43c', density: 0.14 }, hat: '#1854b4', snout: '#44c8b8', ear: '#ecdc34', horn: '#24b4b4', iris: '#ec4488', muzzle: '#982478', nose: '#ecdc34', paw: '#b02c88', bean: '#ec84b4', stripe: '#ecdc34', bead: '#24245c' } },
    { name: 'Cyberella', finish: { body: '#dcb4a4', hat: '#7854b0', snout: '#ecebec', ear: '#ec6430', horn: '#ec6430', iris: '#ec5414', muzzle: '#d8a898', nose: '#ec6430', paw: '#2a2a32', bean: '#f0e8e8', stripe: '#282030', bead: '#ec5414' } },
    { name: 'Blue Totoro', finish: { body: '#5c5c68', hat: '#1858a4', snout: '#ecebea', ear: '#5c90c8', horn: '#ecebea', iris: '#2c2c34', muzzle: '#4c4c58', nose: '#26262e', paw: '#ecebea', bean: '#5c5c64', stripe: '#ecebea', bead: '#1c1a1e' } },
  ],

  // --- Kaphaus: Blanks
  k5a22b2ff: [
    { name: 'Boucher’s Water', finish: { body: { c: '#149cb4', clear: 0.6 }, top: { c: '#54bccc', clear: 0.5 } } },
    { name: 'Orange Boi', finish: { body: { c: '#e09440', clear: 0.5 }, top: { c: '#ecb06c', clear: 0.4 } } },
    { name: 'Purple King’s Chair', seed: 6, finish: { body: { ...marble('#34186c', '#44208c', '#5c3078'), clear: 0.3 }, top: { ...marble('#44208c', '#6c4470', '#94805c'), clear: 0.3 } } },
    { name: 'Ice 9', art: 'icechunks', finish: { body: '#17171b' } },
    { name: 'Clackrifice', art: 'splash', finish: { body: '#17161a' } },
  ],

  // --- YoungsterHarris: Nightmare
  k24c0717a: [
    { name: 'Prototype', finish: { body: { c: '#6c4c18', flake: '#d8b454', density: 0.5 }, skin: '#cc9c94', eye: '#d8d4d4' } },
    { name: 'Gender Reveal', finish: { body: '#1464dc', skin: '#ecbcb0', eye: '#f42c9c' } },
    { name: 'Avalanche', seed: 5, finish: { body: marble('#1c1c20', '#26262a', '#8c8c90', '#ecebec'), skin: '#dca898', eye: '#cc2030', lip: '#e0a08c' } },
    { name: 'Zkittlez', art: 'zdots', finish: { body: '#17161a', skin: '#a89498', eye: '#0e0e12' } },
    { name: 'Devils Racecourse', finish: { body: { c: ['#dc402c', '#ecdc30', '#ecdc30', '#4c9034'], mix: 'fade', axis: 'x' }, skin: '#ecd4ac', eye: '#ecebe4' } },
  ],

  // --- Zorbcaps: Flora
  kb4931397: [
    { name: 'Valley', finish: { body: '#f2e2e2', petal: '#ec7898', eye: '#f4a814', hand: '#98c428', mouth: '#e05c74' } },
    { name: 'Goldhand', seed: 3, finish: { body: marble('#5c5c58', '#7c7c76', '#8c8c86'), petal: '#54524e', eye: metal('#b48c34'), hand: '#1d1b1e', mouth: '#1d1b1e' } },
    { name: 'Sakura', finish: { body: '#e8d4d8', petal: '#b05880', eye: '#17151a', hand: '#3c1c24', mouth: '#8c2430' } },
    { name: 'Silversnow', finish: { body: { c: '#b4b4b4', flake: '#ecebeb', density: 0.3 }, eye: '#444458' } },
    { name: 'Firework', seed: 4, finish: { body: marble('#2c1a2c', '#7c1c18', '#b8380c', '#d8600c'), petal: '#8c1c10', eye: '#eca418', hand: '#e4580c', mouth: '#ec9c18' } },
  ],

  // --- Anomaly Caps: Skippy
  k3e8db8b0: [
    { name: 'Master', finish: { body: { c: '#7c7e84', matte: true }, eye: metal('#a4a8ac') } },
    { name: 'Snowy', finish: { body: { c: '#f0ecea', matte: true }, nose: '#eca4a0' } },
    { name: 'Gold Digger (Light)', art: 'goldcheek', finish: { body: { c: '#e6e6e0', matte: true }, eye: metal('#cc9830'), nose: metal('#cc9830') } },
    { name: 'Celestial Blue', art: 'galaxy', finish: { body: { c: '#1c1c22', matte: true }, eye: metal('#b8bcc4'), pupil: '#1c1c22' } },
    { name: 'Stealth Mode', finish: { body: { c: '#222226', matte: true }, eye: '#ccdc14', pupil: '#121214' } },
  ],

  // --- BrewCaps: Gobblers
  kd69ba381: [
    { name: 'Green Certified Organic', finish: { body: '#0ca488', ball: '#141418', wing: '#f0f0f0', spot: '#dc1c1c' } },
    { name: 'Blue Certified Organic', finish: { body: '#1434cc', ball: '#141418', wing: '#f0f0f0', spot: '#dc1c1c' } },
    { name: 'Purple Certified Organic 1/1', finish: { body: '#3c24a8', ball: '#141418', wing: '#f0f0f0', spot: '#dc1c1c' } },
    { name: 'Blood Magic', art: 'reddots', seed: 3, finish: { body: marble('#a81c4c', '#c4305c', '#e4a4b0', '#ecd8d8'), ball: '#ecdcd8' } },
    { name: 'The Orange Bastard', art: 'hairface', finish: { body: '#f4700c', eye: '#c85414', ball: '#2a160c' } },
  ],

  // --- Crystal Pieces: Tigo
  k9ea1f7eb: [
    { name: 'Terminator Pulsefire', finish: { body: '#34343c', visor: { c: '#44dc14', clear: 0.6 }, ear: '#34343c', crest: '#4cbc28', muzzle: '#84b0c4', nose: '#5c8ca0' } },
    { name: 'Alter Carbon (crystal)', finish: { body: '#343a50', visor: { c: '#f48c14', clear: 0.6 }, crest: '#e8541c', muzzle: '#ece0cc', nose: '#2c2c34' } },
    { name: 'Uveon (crystal)', finish: { body: '#1a2a6c', visor: { c: '#e02848', clear: 0.5 }, crest: '#dc2858', muzzle: '#4498c8', nose: '#2c74a8' } },
    { name: 'Inferno (crystal)', finish: { body: '#c41814', visor: { c: '#f86414', clear: 0.7 }, ear: '#74140c', crest: '#f4ac14', muzzle: '#f2ede4', foot: '#f4ac14', belly: '#f4a414', gem: { c: '#dc2810', clear: 0.4 } } },
    { name: 'Pika (nuclear)', art: 'bolt', finish: { body: '#f8d014', visor: { c: '#1a1a1e', flake: '#dcdce0', density: 0.2 }, ear: '#1c1a1e', crest: '#74381a', muzzle: '#f2f0e8', nose: '#1c1a1e', gem: { c: '#ecdc5c', clear: 0.4 } } },
  ],

  // --- Dreadkeys: Dread v2
  kee8ed58e: [
    { name: 'Ace of Spade', finish: { body: '#19181c', eye: WHITE, drip: WHITE, socket: '#141317' } },
    { name: 'Nightrunner', art: 'limefleck', finish: { body: '#1c2248', eye: '#c8dc24', drip: '#c8dc24', socket: '#5c6c18' } },
    { name: 'MW Fright Night - Orange Variant', finish: { body: '#f47c0c', eye: '#4ccc14', drip: '#241826', socket: '#1c5410' } },
    { name: 'Blood clots - Grayscale - Red', finish: { body: { c: '#dce2e2', clear: 0.1 }, eye: '#b80c44', drip: '#a40c20', socket: '#6c0c28' } },
    { name: 'Zooted - Purple', finish: { body: '#8c6ca0', eye: '#2c2438', drip: '#c8e8a4', socket: '#1c1828' } },
  ],

  // --- Dwarf Factory: Grumpy Pet Shop
  k626f4e7c: [
    { name: 'Lokitty Cat', finish: { body: '#4c4c50', lid: '#747478', ear: '#4c4c50', collar: '#cc4c30' } },
    { name: 'Tabby Cat (Habitat Holder)', finish: { body: '#201d20', lid: { c: ['#201d20', '#f0ebe4'], mix: 'split' }, eye: '#74c8bc', cheek: '#f0ebe4', muzzle: '#eca03c', ear: '#e0902c', collar: '#e0a02c' } },
    { name: 'Fangtooth Dragon (Limb Holder)', finish: { body: '#184838', lid: '#34484c', eye: '#8c9698', cheek: '#6cccc0', muzzle: '#6cccc0', nose: '#28584c', ear: '#184838', collar: '#184838' } },
    { name: 'Salt Sheep', finish: { body: '#e8e0d0', lid: '#e2e4e4', cheek: '#ecebea', muzzle: '#ec8880', nose: '#d86c6c', ear: '#ec8c84', collar: '#cc3c2c' } },
    { name: 'Buzz Bee', finish: { body: '#1c94bc', lid: '#1e2024', cheek: '#1e2024', nose: '#149ccc', ear: '#1e2024', collar: '#1c94bc' } },
  ],

  // --- Craftkey: Ysa
  k89f85d38: [
    { name: 'Flare', art: 'flarepaint', finish: { body: '#f06814', stripe: '#1c1a1e', hair: '#f08430', brow: '#4c2c20', braid: { c: ['#ece8e4', '#ece8e4', '#1c1a1e', '#f06814'], mix: 'fade', axis: 'x' }, gem: '#ecdcb4' } },
    { name: 'Grog', art: 'grogpaint', finish: { body: '#ecc814', stripe: '#2a2230', face: '#ecb49c', hair: '#f0601c', brow: '#4c2c20', ear: '#5c382c', nose: '#2484bc', braid: { c: ['#e8c49c', '#e87c2c', '#cc3428'], mix: 'fade', axis: 'x' }, gem: '#2484bc' } },
    { name: 'Frostir', finish: { body: '#5c44a0', stripe: '#281c40', face: '#ecb498', hair: '#34201c', ear: '#5c44a0', nose: '#d8a43c', braid: '#e8d8c0', gem: '#ecc42c' } },
    { name: 'Myra', art: 'myrapaint', finish: { body: '#ece43c', stripe: '#1c181c', face: '#f0e4e4', lip: '#dc2030', ear: '#ec2834', nose: '#7c34a0', fang: '#6cb4d4', braid: { c: ['#ece43c', '#1c181c', '#2cb45c', '#ec2c34'], mix: 'fade', axis: 'x' }, gem: '#2cb45c' } },
    { name: 'Toxin', finish: { body: '#9cbc24', stripe: '#782ca0', face: '#ecb8a8', hair: '#1c141c', ear: '#782ca0', nose: '#9cbc24', fang: '#9cbc24', braid: '#84a424', gem: '#782ca0' } },
  ],

  // --- Fraktal Kaps: Cherry Esc+Fn
  k8050f639: [
    { name: 'Tidal Pool', seed: 5, finish: { body: { ...marble('#0c3c60', '#3c84a4', '#b8d0d0', '#ecebe0'), clear: 0.4 } } },
    { name: 'Golden Ticket*', art: 'goldstar', seed: 3, finish: { body: '#1b1919', top: marble('#3c3834', '#5c5850', '#78746c') } },
    { name: 'Trippy Teal', finish: { body: { c: '#349cbc', flake: '#94ecf4', density: 0.45 } } },
    { name: 'Blackberry Fanta-sea*', seed: 2, finish: { body: marble('#161a28', '#222838', '#343c50') } },
    { name: 'Gold Duster*', seed: 6, finish: { body: { ...marble('#121a26', '#202a3a', '#2c3648', '#ac883c'), flake: '#ccd4dc', density: 0.12 } } },
  ],

  // --- Jelly Key: Retro TV series: Arcade Cabinets
  k4a9aac3: [
    { name: 'signal chassis / Retrő Tetris', art: 'tetris', finish: { body: '#1454a4', hood: '#28a8f0', side: '#ecebea', vent: '#e8601c', stick: '#2450cc', button: '#8c2424', second: '#1c3c9c', label: '#141c34' } },
    { name: 'jőker chassis/ Fire Villäin', art: 'villain', finish: { body: '#14a438', hood: '#6c2ca0', side: '#14a438', vent: '#e42c24', stick: '#ec2828', button: '#e42c4c', second: '#2838a0', label: '#ecebea' } },
    { name: 'prince pinky chassis / Vitämin in Darkland', art: 'pills', finish: { body: '#14b8cc', hood: '#f858ac', side: '#3c3c42', vent: '#f858ac', stick: '#1850c8', button: '#ac1828', second: '#2848b0', label: '#ecd42c' } },
    { name: 'red samurai chassis / Mr. Rőpősitive', art: 'robots', finish: { body: '#ece8e6', hood: '#c81018', side: '#ece0dc', vent: '#842830', stick: '#c81018', button: '#8c1818', second: '#28388c', label: '#8c1c20' } },
    { name: 'red samurai chassis / Fire Villäin', art: 'villain', finish: { body: '#ece8e6', hood: '#c81018', side: '#ece0dc', vent: '#842830', stick: '#c81018', button: '#8c1818', second: '#28388c', label: '#8c1c20' } },
  ],

  // --- Jelly Key: Mysterious Enchantimal
  kbb680ff: [
    { name: 'Pawsome - Serene Euphoria', finish: { body: '#5c3488', face: '#a8dccc', eye: '#14843c', mark: '#28584c', hat: { c: ['#148c44', '#3c4888', '#5c3490'], mix: 'fade', axis: 'x' }, snout: '#f0ece0', nose: '#e42c4c', patch: '#148c3c', cross: '#ece8dc', hand: '#e02844', mouth: '#143c30' } },
    { name: 'Pawsome - Orange Creamsicle', finish: { body: '#dc3c10', face: '#3c3834', eye: '#f03810', mark: '#2a2622', hat: '#dc3408', snout: '#f0c878', nose: '#f04c28', patch: '#f08c10', cross: '#1c1814', hand: '#f0c878', mouth: '#f0b43c' } },
    { name: 'Enshroud - Orange Creamsicle', seed: 4, finish: { body: '#2c2420', face: '#ece0c4', eye: '#f07c10', mark: '#dc4c10', hat: { c: ['#dc4410', '#2c2420'], mix: 'bands', axis: 'x', scale: 1.4 }, snout: '#2c2420', nose: '#f08c18', patch: '#e88c1c', cross: '#2c2420', hand: '#dc4410', mouth: '#5c2c14' } },
    { name: 'Floret - Tyrian Purple', finish: { body: '#5c2898', face: '#dcc8ec', eye: '#ecdc14', mark: '#241838', hat: '#a8a0e0', snout: '#ecdcc0', nose: '#ecd414', patch: '#8878d8', cross: '#e02868', hand: '#5c2898', mouth: '#5c3c6c' } },
    { name: 'Enshroud - Tyrian Purple', finish: { body: '#5c2898', face: '#dcc8ec', eye: '#ecdc14', mark: '#6c38b0', hat: '#442880', snout: '#ecdcc0', nose: '#ecb014', patch: '#e82868', cross: '#ecdcc0', hand: '#442880', mouth: '#2c1838' } },
  ],

  // --- LAZERCAPS: Lich
  k1f95454e: [
    { name: 'Dread', finish: { body: '#3c2878', socket: '#1c1044', gem: '#14a48c' } },
    { name: 'Chilled Purple (Zearoh Cast)', finish: { body: { c: '#5450cc', clear: 0.4 }, socket: { c: '#3830a0', clear: 0.3 }, gem: { c: '#4038b0', clear: 0.4 } } },
    { name: 'Nightbloom (Zearoh Cast)', finish: { body: { c: '#38302c', flake: '#a88c54', density: 0.24 }, skull: '#f0eff0', gem: { c: '#a85080', flake: '#f0b8d0', density: 0.3 } } },
    { name: 'Grimoire of Sacrifice (Zearoh Cast)', art: 'bloodskull', finish: { body: { c: '#1d1b1e', flake: '#8c1c28', density: 0.1 }, skull: '#efeae6', gem: '#4c1418' } },
    { name: 'Bronzer (BKMCaps Cast)', finish: { body: metal('#6c4824'), socket: '#2c1c0c', gem: metal('#6c4824') } },
  ],

  // --- LAZERCAPS: Ugro
  kf5a7c6e2: [
    { name: 'Wartorn', seed: 3, finish: { body: marble('#34441f', '#54743a', '#6c8c48', '#7c8c5c'), wrap: '#5c443c', eye: '#b03830', tusk: '#ccc0b0' } },
    { name: 'Battle Scarred Blue Alert (BKMCaps Cast)', seed: 5, finish: { body: marble('#101c44', '#1448b0', '#1c5ccc', '#1448b0'), wrap: '#a89c8c', tusk: '#e8e0d0' } },
    { name: 'Battle Scarred Necropolis (BKMCaps Cast)', art: 'necroslime', finish: { body: '#6c3888', wrap: '#9080cc', eye: '#4c2070', tusk: '#a4dc1c' } },
    { name: 'Probably Pears’ Favorite Color Combination, Blue and Orange (BKMCaps Cast)', seed: 5, finish: { body: marble('#14306c', '#1c64bc', '#2c78d0', '#1c64bc'), wrap: '#ecb888', eye: '#f46c0c', tusk: '#f0c8a0' } },
    { name: 'O ye dry bones (BKMCaps Cast)', finish: { body: '#1c2a28', wrap: '#d0c8b8', eye: '#dcd8c8', tusk: '#e0d8c8', nose: '#e0d8c8', stitch: '#e0d8c8' } },
  ],

  // --- Alpha Keycaps: Darth Looga
  k8915df18: [
    { name: 'Terry Bonezo', finish: { body: '#1a191c', face: '#eeedec', tooth: '#d8d8d8', mouth: '#8c8c8c' } },
    { name: 'Carole Baskin', art: 'tigerking', finish: { body: '#5c2898', face: '#eca820', eye: '#14241c', tooth: '#f0e8dc', hand: '#ecb488' } },
    { name: 'City Name', finish: { body: '#c81018', face: '#cc9470', tooth: '#f0dcc8', hand: '#241818', mouth: '#2c1410' } },
    { name: 'Trash Xiongmao', finish: { body: '#4c4c52', face: '#5c5c64', tooth: '#ece8e0', hand: '#34343a' } },
    { name: 'El Santo', art: 'santo', finish: { body: '#d40c18', face: '#ecb89c', tooth: '#f4f0ec', hand: '#f0c8b0', mouth: '#a86c58' } },
  ],

  // --- Artkey: Felix
  k7d6770ea: [
    { name: 'Kryptonite', art: 'cracks', finish: { body: '#143c44', visor: { c: ['#14a03c', '#148c54', '#107068'], mix: 'fade', axis: 'x', clear: 0.5 }, muzzle: '#64dc34', ear: '#1c5c5c', gear: '#5ce824', nose: '#14444c', paw: '#34bc28', mic: '#1c4444' } },
    { name: 'Cyberpunk', seed: 4, finish: { body: '#dcd4e0', visor: { ...marble('#6c1c5c', '#ac2470', '#d8509c'), clear: 0.5 }, muzzle: '#74707c', ear: '#e094b0', gear: '#4c3488', nose: '#c42c68', paw: '#dcd4e0', mic: '#e02860' } },
    { name: 'Euphoria', finish: { body: '#10a434', visor: '#c8d8cc', muzzle: '#1cb43c', ear: '#e03c34', gear: '#10842c', nose: '#e03c34', eye: '#e02828', pupil: '#102c18', mic: '#ecc418' } },
    { name: 'Ichigo 15', art: 'seeds', finish: { body: '#c85c6c', visor: '#c83c48', muzzle: '#f2e6de', ear: '#f0a088', nose: '#dc7c88', eye: '#f4f0ec', gear: '#c85468', paw: '#f2ece8', cheek: '#f08c88' } },
    { name: 'Calico', finish: { body: '#cc2828', visor: '#ecbc78', muzzle: '#f4c0c4', ear: '#ecb4b8', gear: '#d4a428', nose: '#f08c98', eye: '#d4bc24', paw: '#1c181c', mic: '#d42c28', cheek: '#ac5824' } },
  ],

  // --- CozCaps: No Escape v4
  k9436ba1c: [
    { name: 'Pink Pox', finish: { body: { c: '#fc2c54', clear: 0.3 }, bar: '#f04468', hand: '#742c80', lock: '#3828a4', cell: '#e02c5c' } },
    { name: 'Paved Pink', finish: { body: { c: '#5c5850', flake: '#a8a89c', density: 0.16 }, bar: metal('#54565c'), hand: '#f42c48', lock: '#b0682c', cell: '#3c342c' } },
    { name: 'Hard Ice', finish: { body: { c: '#5498b8', clear: 0.6 }, hand: '#1470c8', lock: '#1050b8', cell: { c: '#4488ac', clear: 0.4 } } },
    { name: 'Goldy Locks blue', art: 'spiral', finish: { body: '#eeecee', bar: { c: '#dcdce0', clear: 0.4 }, hand: '#1440b8', lock: '#e4a01c' } },
    { name: 'Goldy Locks red', art: 'spiral', finish: { body: '#eeecee', bar: { c: '#dcdce0', clear: 0.4 }, hand: '#d41820', lock: '#e4a01c' } },
  ],

  // --- Goldenstar Keycap: Unibun
  kbb252ee4: [
    { name: 'OG', finish: { body: '#f2eeee', hair: { c: ['#e84c2c', '#ecb42c', '#7cc874', '#54a8c4', '#5c54b0', '#5c3490'], mix: 'fade', axis: 'x' }, horn: '#ec8428', ear: '#f098ac', iris: '#44a43c', muzzle: '#ec8424', nose: '#f4a4bc', belly: '#f0a0b8', brow: '#ec8c5c' } },
    { name: 'Alice', finish: { body: '#f2f0f0', hair: '#f8cc10', horn: '#1c1a1e', iris: '#1468cc', muzzle: '#94949a', nose: '#f05c78', paw: '#a8a8ac', belly: '#1858b0', brow: '#f0a08c' } },
    { name: 'Purple Rain', art: 'raineyes', finish: { body: '#7c54bc', hair: '#5830a0', horn: '#249044', ear: '#34b450', iris: '#38c448', muzzle: '#1e1c22', nose: '#6c44b0', paw: '#28a448', belly: '#5830a0' } },
    { name: 'Satyr', art: 'flowers', finish: { body: '#f0dcd0', hair: '#8cd090', horn: '#ecc83c', ear: '#e44854', iris: '#6c3820', muzzle: '#ecd4c8', nose: '#ec8ca0', paw: '#94d498', belly: '#8cd090' } },
    { name: 'Ram', finish: { body: '#ecebee', hair: '#dc689c', horn: '#2494e4', ear: '#1c1a1e', iris: '#e0283c', muzzle: '#e6e6ea', nose: '#141216', paw: '#b8bcc8', belly: '#1c1a1e' } },
  ],

  // --- Archetype: Akkrabba
  k2dee7503: [
    { name: 'Akuma', seed: 4, finish: { body: metal('#2c3038'), mane: { c: ['#2c2c38', '#246c60', '#34a48c', '#54345c'], mix: 'marble', metal: true }, tooth: '#7c7c84', horn: metal('#44344c'), under: '#17171c' } },
    { name: 'Blood Stone', seed: 3, finish: { body: '#b02c24', mane: '#b02c24', tooth: '#c43c30', under: '#1c1214' } },
    { name: 'Golden Mist', finish: { body: { c: '#38202c', clear: 0.2, flake: '#c89c4c', density: 0.12 }, mane: { c: '#301c2c', clear: 0.3, flake: '#c89c4c', density: 0.12 }, horn: '#ece0cc' } },
    { name: 'Blood Seeker', finish: { body: '#5c4484', under: '#cc2438', mane: '#544080', eye: '#8ce024', horn: '#5c4484' } },
    { name: 'The Long Night', finish: { body: { c: ['#14404c', '#1c6470', '#6cb0b4', '#c8dcdc', '#dce8e8'], mix: 'fade' }, mane: { c: ['#184450', '#447884', '#84a8b0', '#b8d0d4'], mix: 'fade' }, tooth: '#dce8e8', eye: '#24b4c4' } },
  ],

  // --- Crystal Pieces: Suptonia
  k3cc4a4d7: [
    { name: 'The Origin (crystal)', finish: { body: '#1d1b1f', face: WHITE, visor: { c: '#e41c18', clear: 0.4, flake: '#f8a494', density: 0.14 }, suit: '#18308c', emblem: '#e42018', mark: '#f0c814', cape: '#cc201c' } },
    { name: 'Pink Soldiers (circle)', finish: { body: '#cc384c', face: '#eeecec', visor: '#131115', tongue: '#eeecec', suit: '#cc3c4c', emblem: '#2c2228', mark: '#cc3c4c', cape: '#2c2428', ear: '#dc4c58', lens: '#f4f4f4' } },
    { name: 'X-mas (black nuclear)', finish: { body: '#f2f0ee', face: '#f2f0ee', visor: { c: '#1c1d24', flake: '#d8dce4', density: 0.24 }, tongue: '#f2f0ee', suit: '#cc1018', emblem: '#ecebec', mark: '#cc1018', cape: '#cc1018', ear: '#d8181c' } },
    { name: 'Illumination (yellow holo)', finish: { body: '#1d1b1f', face: WHITE, visor: { c: '#f49014', flake: '#f8dc7c', density: 0.3 }, suit: '#8c8c92', emblem: '#f0cc14', mark: '#2c2c30', cape: '#f0cc14' } },
    { name: 'The Villains (black holo)', finish: { body: '#1d1b1f', face: WHITE, visor: { c: '#121a48', flake: '#3c94ec', density: 0.3 }, suit: '#84848a', emblem: '#2a2a2e', mark: '#84848a', cape: '#1d1b1f' } },
  ],
};
