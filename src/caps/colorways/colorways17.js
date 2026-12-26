// Colorways matched by eye to archive photos, for the sculpts in models32.js and
// models33.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED17 = {
  // --- B.o.B Handcraft: Bulge-eyed Dog
  ke32761b1: [
    { name: 'B002', finish: { body: '#6236a4', face: '#c9c5cb', tongue: '#f284b4' } },
    { name: 'B003', finish: { body: '#62c2ba', face: '#bfc0c4', tongue: '#c45cc6' } },
    { name: 'B006', finish: { body: '#34343a', face: '#6cba7a', tongue: '#2672d2' } },
    { name: 'B009', finish: { body: '#3c5ea8', face: '#e6e2cc', tongue: '#e02a52' } },
    { name: 'B010', finish: { body: '#d2741e', face: '#c08460', tongue: '#f2a898' } },
  ],
  // --- B.o.B Handcraft: Lion
  kfa32d3d3: [
    { name: 'Black Titanium Alloy', art: 'lionheat', finish: { body: { c: '#c086c0', metal: true }, mane: { c: '#8258a8', metal: true }, eye: { c: '#6c4288', metal: true }, hollow: '#241a34' } },
    { name: 'Green Titanium Alloy', art: 'lionsea', finish: { body: { c: '#6cc4b4', metal: true }, mane: { c: '#38888c', metal: true }, eye: { c: '#2a6c70', metal: true }, hollow: '#10282e' } },
    { name: 'Gray with Lime Eyes', finish: { body: '#96979a', mane: '#808184', eye: '#5fdc7c', hollow: '#38393e' } },
    { name: 'Yellow with White Eyes', finish: { body: '#f8ba34', mane: '#f0a826', eye: '#f8ece0', hollow: '#8c4a10' } },
    { name: 'Translucent Blue with Yellow Eyes', finish: { body: clear('#3474dc', 0.45), mane: clear('#2460cc', 0.45), eye: '#e4cc3a', hollow: '#0e2460' } },
  ],
  // --- Latrialum: Adrift (Ink Suspension)
  k73fc430: [
    { name: 'Adrift (GMK Seafarer Collab)', art: 'adriftink', finish: { body: '#8a9099', glass: { c: '#10245c', matte: true } } },
    { name: 'Tempest (GMK Seafarer Collab)', art: 'tempestink', finish: { body: '#d9dbe2', glass: { c: '#eceef0', matte: true } } },
    { name: 'Lament (GMK Lavender Collab)', art: 'lamentink', finish: { body: '#cbb4d2', glass: { c: '#e2d6e8', matte: true } } },
    { name: 'Styx (GMK Sparta Collab)', art: 'styxink', finish: { body: marble('#a03c46', '#b85a62', '#8c2832'), glass: { c: ['#7c1420', '#961c28'], mix: 'marble', matte: true } } },
    { name: 'Naut (GMK Seafarer Collab)', art: 'nautink', finish: { body: '#8f979b', glass: { c: '#1b323e', matte: true } } },
  ],
  // --- Latrialum: Splatter
  k69444510: [
    { name: 'Shōri (GMK Serika Collab)', art: 'shorisplat', finish: { body: '#77787a', glass: { c: '#1d1f1a', matte: true } } },
    { name: 'Arcus (GMK Colorchrome Collab)', art: 'arcussplat', finish: { body: '#6c7072', glass: { c: '#121518', matte: true } } },
    { name: 'Iris (GMK Colorchrome Collab)', art: 'irissplat', finish: { body: '#d8e0dc', glass: { c: '#f0f2f0', matte: true } } },
    { name: '52 (EPBT Dreamscape Collab)', art: 'cloudsplat', finish: { body: '#e6d8d8', glass: { c: '#f2eaea', matte: true } } },
    { name: 'Bleeding Vengeance (GMK Villanelle Collab)', art: 'vengeancesplat', finish: { body: '#8c7a90', glass: { c: '#541a5c', matte: true } } },
  ],
  // --- Latrialum: Flakes: Radiant (White Gold)
  kb3cafb97: [
    { name: 'Radiant Sonata (GMK Maestro Collab)', art: 'radiantsonata', finish: { body: { c: ['#d6a24a', '#e8cfa6', '#c88a2c'], mix: 'marble', scale: 1.8 }, top: { c: ['#c88c2e', '#dcb870', '#eadcb8'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Radiant Mirage (GMK Kouhai Collab)', art: 'radiantmirage', finish: { body: { c: ['#e6a4b0', '#f0c0c8', '#d88c9c'], mix: 'marble', scale: 1.8 }, top: { c: ['#d07e92', '#e4a2b0', '#c86c84'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Radiant Wine (GMK Villanelle)', art: 'radiantwine', finish: { body: { c: ['#8a6c7c', '#b04a74', '#94848e'], mix: 'marble', scale: 1.8 }, top: { c: ['#2a0a14', '#4c0c20', '#1c0a10'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Divina (GMK Birch Collab)', art: 'radiantdivina', finish: { body: { c: ['#a4b4ba', '#c6d0d0', '#7e98a4'], mix: 'marble', scale: 1.8 }, top: { c: ['#174660', '#1f5878', '#123850'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Radiant Redemption (GMK Dragon Witch Sale Part 1)', art: 'radiantredemption', finish: { body: { c: ['#a694dc', '#c8bcec', '#8a72ce'], mix: 'marble', scale: 1.8 }, top: { c: ['#7a5cc4', '#9c84d8', '#6244b0'], mix: 'marble', scale: 2, matte: true } } },
  ],
  // --- Latrialum: Encapsulated: Bunnies
  k94dddc1f: [
    { name: 'Tokki (2022 V-Day Sale)', finish: { body: marble('#f0b8c0', '#f8d4d6'), glass: { c: ['#ec9aa8', '#f6c4ca'], mix: 'marble', matte: true }, bunny: { c: '#f9c8d2', matte: true }, edge: flaked('#e2707c', '#fbd0b8', 0.5), eye: flaked('#e8806c', '#fbd8a8', 0.5) } },
    { name: 'Licorice (2022 V-Day Sale)', finish: { body: '#74757e', glass: { c: '#141318', matte: true }, bunny: { c: '#19181d', matte: true }, edge: flaked('#c88a90', '#f6d8c8', 0.4), eye: flaked('#d8a09c', '#fbe4cc', 0.5) } },
    { name: 'Copium (2022 April Fool’s Day Sale)', art: 'bunnytears', finish: { body: marble('#bfe2e6', '#d6eef0'), glass: { c: ['#9ccfd8', '#bce2e6'], mix: 'marble', matte: true }, bunny: { c: '#eef4f4', matte: true }, eye: { c: '#1b1a22', matte: true } } },
    { name: 'Haemolacria (Dec ‘22 Surprise Sale)', art: 'bunnyblood', finish: { body: '#55565c', glass: { c: '#121116', matte: true }, bunny: { c: '#eeeff2', matte: true }, eye: { c: '#1b1a20', matte: true } } },
    { name: 'Cursed Nightmare (2023 Last of BunniesDiscord Exclusive Sale)', art: 'bunnycursed', finish: { body: marble('#2f7a34', '#5c8a62', '#24602a'), glass: { c: ['#1c5c1e', '#5a9a1c', '#164a1a'], mix: 'marble', matte: true }, bunny: { c: '#b2ea4c', matte: true }, eye: { c: '#b2ea4c', matte: true } } },
  ],
  // --- Latrialum: Textured: Ghostie
  ka366ab0b: [
    { name: 'Tiān Lán (Year of the Dragon 2024 Sale)', art: 'ghostiedragon', finish: { body: { c: ['#4aa8cc', '#8ccbe0'], mix: 'marble', scale: 1.8 }, glass: { c: ['#1e8cc0', '#4fb0d8', '#1878ac'], mix: 'marble', scale: 2, matte: true }, ghost: { c: '#4aaedc', matte: true }, line: { c: '#1b1f78', matte: true } } },
    { name: 'Love at Ghost Sight', art: 'ghostielove', finish: { body: { c: ['#ecaab2', '#f6ccd0'], mix: 'marble', scale: 1.8 }, glass: { c: ['#e48c98', '#f0b0b8', '#da7a88'], mix: 'marble', scale: 2, matte: true }, ghost: { c: '#f8c8d2', matte: true }, line: { c: '#b81838', matte: true } } },
    { name: 'Royal Ghostie (GMK Phantom Sale)', art: 'ghostiecrown', finish: { body: { c: ['#9a8cbc', '#b8aed0', '#6c50a4'], mix: 'marble', scale: 1.8 }, glass: { c: ['#4a1ea0', '#6c3cc4', '#341478'], mix: 'marble', scale: 2, matte: true }, ghost: { c: '#9470d8', matte: true }, line: { c: '#191638', matte: true } } },
    { name: 'Akuma (Night of Curses Sale)', art: 'ghostieakuma', finish: { body: '#5a5e64', glass: { c: '#111014', matte: true }, ghost: { c: '#c8222a', matte: true }, line: { c: '#e8b0a8', matte: true } } },
    { name: 'Miku (Project Diva Sale)', art: 'ghostiemiku', finish: { body: { c: ['#5cb0aa', '#90c8c4', '#2c8a84'], mix: 'marble', scale: 1.8 }, glass: { c: ['#107a74', '#22968c', '#0c625e'], mix: 'marble', scale: 2, matte: true }, ghost: { c: '#2cb4b4', matte: true }, line: { c: '#bc1c70', matte: true } } },
  ],
  // --- Latrialum: Kanji
  ka4b7e2e7: [
    { name: 'Red Heaven (2019 Halloween Sale)', art: 'kanjiheaven', finish: { body: { c: ['#d03a32', '#e25a4c', '#b82824'], mix: 'marble', scale: 1.8 }, glass: { c: ['#d03a32', '#e25a4c', '#b82824'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Holy Kanji (White variant)', art: 'kanjiholy', finish: { body: { c: ['#2c8cbc', '#5cb2d4', '#1c74a4'], mix: 'marble', scale: 1.8 }, glass: { c: ['#2c8cbc', '#5cb2d4', '#1c74a4'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Lilith.Death (2020 Halloween Sale)', art: 'kanjideath', finish: { body: { c: ['#5a2c98', '#8c48b0', '#c860b0', '#d070b8'], mix: 'fade', axis: 'z' }, glass: { c: ['#cc64b2', '#dc88c4', '#b44e9e'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Akito.Life (2020 Halloween Sale)', art: 'kanjilife', finish: { body: { c: ['#dfe2dc', '#eef0ea', '#ccd0c8'], mix: 'marble', scale: 1.8 }, glass: { c: ['#dfe2dc', '#eef0ea', '#ccd0c8'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Hana (GMK Lavender Collab)', art: 'kanjihana', finish: { body: { c: ['#8c84a8', '#a8a0bc', '#6c6494'], mix: 'marble', scale: 1.8 }, glass: { c: ['#2c2468', '#40368a', '#211a50'], mix: 'marble', scale: 2, matte: true } } },
  ],
  // --- Latrialum: KAT Profile (All)
  k243a201a: [
    { name: 'Blue Haven (KAT Oasis Collab)', art: 'kathaven', finish: { body: marble('#62c4b4', '#8cd8ca', '#4cb0a2') } },
    { name: 'Exalted Destruction (KAT Iron Collab)', art: 'katiron', finish: { body: marble('#5c6468', '#8c969a', '#3c4246', '#a4acb0') } },
    { name: 'Pearl (KAT Monochrome Collab)', art: 'katpearl', finish: { body: marble('#efeae4', '#fbf8f4', '#e0dad4') } },
    { name: 'Respite (KAT Eternal Collab)', art: 'katrespite', finish: { body: { c: ['#6a3a9c', '#b06cc0', '#cc90cc', '#c864b4', '#cc3c9c'], mix: 'fade', axis: 'z' } } },
    { name: 'Eimi (KAT Great Wave Collab)', art: 'kateimi', finish: { body: marble('#5c6c9c', '#7c88ac', '#2c48a0'), top: marble('#123cb8', '#1c58cc', '#0e2c90') } },
  ],
  // --- Ritual Master: Skrab
  k7ffc8d6c: [
    { name: 'DC Meetup Variant 1', finish: { body: clear('#d81c7c', 0.3), skull: clear('#ee4a9c', 0.3), eye: '#fbeef0', tooth: '#fbeef0', socket: '#a01058' } },
    { name: 'Gooooooold', finish: { body: { c: '#8a6a30', metal: true }, skull: { c: '#b8924a', metal: true }, eye: { c: '#a07c38', metal: true }, tooth: { c: '#d8b468', metal: true }, socket: '#3a2a14' } },
    { name: 'Lilac', finish: { body: '#6a62d0', skull: '#7a72dc', eye: '#8c84ec', socket: '#38308c' } },
    { name: 'Laser', finish: { body: { c: ['#262c6c', '#34388a', '#a02850'], mix: 'marble', scale: 2 }, skull: '#2c3274', eye: '#e8506c', tooth: '#3c4488', socket: '#12143a' } },
    { name: 'Hydro Beta', finish: { body: '#1c78ea', skull: '#2a8af6', eye: '#eef2f6', tooth: '#eef2f6', socket: '#0c3c90' } },
  ],
  // --- Ritual Master: Helmutt Halfhelm
  kfe0ce7be: [
    { name: 'Typhon', finish: { body: '#1f7a80', helm: { c: '#8a7040', metal: true }, jaw: marble('#e8dcc0', '#c8b088', '#f0e8d4'), eye: '#c0202c', tooth: '#efe2bc', rivet: '#d0202a' } },
    { name: 'Carbon Based', finish: { body: marble('#e4cc92', '#c49a4c', '#f0e2b8'), helm: '#35343a', jaw: marble('#c49a50', '#a87a34', '#e0c484'), eye: '#f05a20', tooth: '#e85a24', rivet: '#f06a24' } },
    { name: 'Emerald Shadow', finish: { body: '#39423e', helm: { c: '#1f8a68', metal: true, flake: '#8cf0c4', density: 0.3 }, jaw: '#2f3834', eye: '#f0c83c', tooth: '#c88088' } },
    { name: 'Mudbeam Sunny (HP)', finish: { body: '#f6d32c', helm: '#3c3f44', eye: '#f05a24', tooth: '#e8dcc0', rivet: '#ecd634' } },
    { name: 'Tropic Sunset (HP)', art: 'halfhelmtropic', finish: { body: '#c23c84', helm: '#d8357c', jaw: '#5c2a78', eye: '#f284b4', tooth: '#b0a090', hair: '#2a2328', ear: '#6a3694' } },
  ],
  // --- Ritual Master: Watcher X
  kc2d75a57: [
    { name: 'Yellow', finish: { body: '#e6c222', eye: '#1e1810' } },
    { name: 'Blue', finish: { body: '#1f80c4', eye: '#0c1420' } },
    { name: 'White', finish: { body: '#ececf0', eye: '#1c181a' } },
    { name: 'Fluorange', finish: { body: '#f03a22', eye: '#f8583a' } },
    { name: 'Carbon Grey', finish: { body: '#66686c', eye: '#7a7c80' } },
    { name: 'Halloween Blindbag', finish: { body: '#c6281c', eye: '#b0e020' } },
    { name: 'Mixed Mutants (New & Extras)', finish: { body: '#eeedf0', eye: '#d4242c' } },
  ],
  // --- Ritual Master: Blanks
  kbded17de: [
    { name: 'Miami', art: 'blankmiami', finish: { body: '#17878c' } },
    { name: 'Drops', art: 'blankdrops', finish: { body: '#9a98a8' } },
    { name: 'Gender Reveal', art: 'blankreveal', finish: { body: '#5cc0b4' } },
    { name: 'Widow’s Wail', art: 'blankwail', finish: { body: { c: '#62ee48', matte: true, glow: '#6cff4c' } } },
    { name: 'Tarnished', finish: { body: '#2c261c', rim: { c: '#b8963c', metal: true }, top: { c: ['#3f4078', '#6a70ac', '#a4acdc', '#7c84bc', '#4c4e88'], mix: 'fade', axis: 'y', matte: true } } },
  ],
  // --- Ritual Master: Ocularium
  k811928d6: [
    { name: 'Summoning Circle', art: 'oculariumsummon', finish: { body: { c: '#3a78a4', metal: true }, fang: { c: '#4c3450', metal: true }, orb: '#f43a9c' } },
    { name: 'Cerulean Tears', art: 'oculariumtears', finish: { body: { c: '#66543a', metal: true }, fang: { c: '#a89058', metal: true }, orb: '#3a94d0' } },
    { name: 'Robin’s Egg', finish: { body: { c: '#7a4c46', metal: true }, fang: { c: '#cc7444', metal: true }, orb: { c: ['#9cb8a8', '#b4ccbe', '#a4d4dc'], mix: 'marble', flake: '#d4f4fa', density: 0.05 } } },
    { name: 'Palantír', art: 'oculariumpalantir', finish: { body: { c: '#58565e', metal: true }, fang: { c: '#a09ea6', metal: true }, orb: '#4a1430' } },
    { name: 'Punkn’', art: 'oculariumpunkn', finish: { body: { c: '#2c5850', metal: true }, fang: { c: '#3a6e62', metal: true }, orb: flaked('#f0641c', '#ffc040', 0.2) } },
  ],

  // --- Ritual Master: Hive
  k7e77a2e5: [
    { name: 'BoneHive (HP)', finish: { body: '#d8b660', ridge: '#f2e8d8', hole: '#7c4c20' } },
    { name: 'BloodHive (HP)', finish: { body: '#d42434', ridge: '#e43c4a', hole: '#6c101c' } },
    { name: 'Lilac', finish: { body: '#9a92f2', hole: '#7268d4' } },
    { name: 'Jelly Ooze', finish: { body: clear('#3cb424', 0.5), ridge: clear('#58cc34', 0.5), hole: clear('#249418', 0.4) } },
    { name: 'Mudbeam', finish: { body: '#c8aa74', ridge: '#dcc08c', hole: '#302e3a' } },
  ],
  // --- Booper-Omniclectic: Lilith
  ka93759a7: [
    { name: 'Baby Blue', finish: { body: '#84c8f0' } },
    { name: 'Fusion Frenzy', finish: { body: '#12a8b0', horn: '#7a1c8c', eye: '#c4ccc8' } },
    { name: 'Seductive Succubus', finish: { body: '#6c6c72', horn: '#5430a8', eye: '#34d8c4' } },
    { name: 'Enraged (Variant)', finish: { body: { c: '#c01c28', flake: '#e8606c', density: 0.06 }, horn: '#2a2430', eye: '#dcd4e8' } },
    { name: 'Light Purple', finish: { body: '#b04ca4' } },
  ],
  // --- Booper-Omniclectic: Monkey v2: Miso
  k9784077b: [
    { name: 'OG Miso', art: 'misofire', finish: { body: '#a86450', leaf: '#1c8a4c', mask: '#f0d4bc', nose: '#b07864', eye: '#c02878', pupil: '#17151a' } },
    { name: 'Keycon 2026', art: 'misoglint', finish: { body: '#4c4e56', leaf: '#f07420', mask: '#b4aeb0', eye: '#3c94d0', pupil: '#17181e' } },
    { name: 'Keycon 2025', art: 'misostar', finish: { body: '#f0eeec', leaf: '#a01424', mask: '#b81830', eye: '#f6c4c8', maw: '#4c0814' } },
    { name: 'Winter Blush', finish: { body: '#f4a0b8', leaf: '#eceaf0', eye: flaked('#6c98dc', '#d8ecff', 0.3), maw: '#b04a68' } },
    { name: 'Metallic Starkle', finish: { body: '#8448c0', leaf: '#8c84d8', eye: flaked('#a49cd4', '#b8f4e4', 0.35), maw: '#2c1444' } },
  ],
  // --- Booper-Omniclectic: Blanks v2
  ke0154c1f: [
    { name: 'Juicy Lilac', art: 'blanksheart', finish: { body: '#c4b0ec', top: flaked('#7c24c0', '#e8a0f0', 0.14) } },
    { name: 'Baby Flakes Pink', art: 'blanksflake', finish: { body: '#fc94c4', top: flaked('#e0709c', '#f4c4a4', 0.16) } },
    { name: 'Roswell', art: 'blanksalien', finish: { body: '#24222a', top: '#5a4cd8' } },
    { name: 'The Greyt Xscape', art: 'blankscross', finish: { body: metal('#94969c'), coin: metal('#5c5d64') } },
    { name: 'Hyperfuse - Cyan', finish: { body: '#54dcdc' } },
  ],
  // --- Booper-Omniclectic: Petunia
  k35e5aa13: [
    { name: 'OG', art: 'petuniaglint', finish: { body: '#f4dccc', coat: '#eca8bc', snout: '#c49a84', nose: '#8e6258', eye: '#17151a', flower: '#e0c82c', bud: '#c8b4d8', vine: '#6c4a3a', leaf: '#54a47c', bow: '#f07ca4' } },
    { name: 'Gelb', finish: { body: '#fcd014', nose: '#f89058', eye: '#2454b8', flower: '#f49c90', bud: '#7848a8', vine: '#1c9470', leaf: '#5cc07c', bow: '#e42c34' } },
    { name: 'Meringue', finish: { body: '#ece2d8', nose: '#ecaedc', eye: '#a42cc4', flower: '#e4a4dc', bud: '#8cdcd4', vine: '#ece8b0', leaf: '#8cdcd4', bow: '#90e0d0' } },
    { name: 'Azucar', art: 'petuniasugar', finish: { body: '#f4f2f2', coat: '#28242c', nose: '#201e24', eye: '#2c9ca8', flower: '#f0389c', bud: '#20a8a8', vine: '#6c3ca0', leaf: '#20a8a8', bow: '#f07824' } },
    { name: 'Toxic Ex', finish: { body: '#38373f', eye: '#3cf43c', flower: '#a4e83c', vine: '#58b43c', bow: '#12944c' } },
  ],
  // --- Booper-Omniclectic: Booper x KK: Kosmonavt
  k420720b: [
    { name: 'Challenger', finish: { body: '#14a4ac', visor: flaked('#7c1c84', '#c468c8', 0.05), hole: '#3e1048' } },
    { name: 'Columbia', finish: { body: '#7c1c78', visor: '#1c9c90', hole: '#0c4c4c' } },
    { name: 'X15', finish: { body: '#444a66', visor: '#e07444', hole: '#6c2c1c' } },
    { name: 'Soyuz', finish: { body: '#34343a', visor: '#ec2c2c', hole: '#701014' } },
    { name: 'Codebreaker (Blue)', finish: { body: '#24a0b8', visor: flaked('#5a5862', '#c8c8d4', 0.05), hole: '#26262e' } },
  ],
  // --- Booper-Omniclectic: Booper x KK: Kosmonavt Reissue
  k701971c9: [
    { name: 'Explorer (1/1)', finish: { body: '#e8e6e2', visor: flaked('#c09a50', '#f0d898', 0.12), hole: '#2c2416' } },
    { name: 'Sputnik (1/1)', finish: { body: '#cc1c28', visor: flaked('#b0b0b4', '#e8e8ec', 0.1), hole: '#1e1c20' } },
    { name: 'Event Horizon', finish: { body: { c: ['#38b4c4', '#3c7cc8', '#5048a8', '#483c98'], mix: 'fade', axis: 'y' }, visor: flaked('#26262a', '#c8b890', 0.05) } },
    { name: 'Challenger', finish: { body: '#34c4e0', visor: flaked('#7c30a0', '#c890dc', 0.05), hole: '#34104c' } },
    { name: 'Gemini (GID)', finish: { body: '#5a5458', visor: { c: '#50e070', glow: '#50ff80' }, hole: '#14502c' } },
  ],
  // --- Stupid Fruit: Yaatana v2
  k20a500c1: [
    { name: 'An Average OG', finish: { body: clear('#4460b8', 0.4), head: '#fc6c24', flap: clear('#fc8c60', 0.2), maw: '#d83c10' } },
    { name: 'An Average Anura', finish: { body: clear('#a4c4b4', 0.4), head: '#1c84dc', flap: clear('#6cacec', 0.3), maw: '#164c9c', tongue: '#ec3c48' } },
    { name: 'An Average Snake', finish: { body: clear('#7ca4b8', 0.4), head: marble('#20c49c', '#64f088', '#2cd89c'), flap: clear('#5cdcb0', 0.3), maw: '#38c46c', tongue: '#a4f4b0' } },
    { name: 'Faded Before The Party Starts', finish: { body: clear('#c4b44c', 0.4), head: '#f87c34', flap: clear('#f8a070', 0.3), maw: '#fc4c18', tongue: '#4c1c34', other: '#f04c1c' } },
    { name: 'Not Necrodancer', art: 'yaatana2chin', finish: { body: clear('#a898d4', 0.4), head: clear('#9c80d4', 0.3), flap: clear('#b4a0e4', 0.3), maw: '#6c40a8', tongue: '#e4ecd8' } },
  ],
  // --- Stupid Fruit: Stupid Tree v1
  kdd3b0471: [
    { name: 'Sloppery Coppery', art: 'tree1pupils', finish: { body: flaked(['#84492f', '#74402e'], '#8cae94', 0.07), socket: '#a4b09c', eye: '#1e1c1c', mouth: '#a4bca4' } },
    { name: 'A Dump Cake of Sherbet', art: 'tree1sherbet', finish: { body: '#8890e4', eye: '#f0ece8', mouth: '#8cb8cc', knot: '#9c7090' } },
    { name: 'Big Honkin’ Steel Baby', art: 'tree1tears', finish: { body: flaked('#48464a', '#c09a48', 0.08), socket: metal('#44525c'), eye: '#1c1a1c', mouth: '#1c1a1a' } },
    { name: 'Only Here For Ice Cream', finish: { body: clear('#2c60dc', 0.5), socket: clear('#4488f4', 0.5), eye: '#4c94f8', mouth: clear('#2c6ce4', 0.4) } },
    { name: 'Free The Log', art: 'tree1log', finish: { body: clear('#a0d8a4', 0.5), socket: '#9c8c84', eye: '#f4f4f2', mouth: '#4c342c', knot: clear('#88c48c', 0.4) } },
  ],
  // --- Stupid Fruit: Mr. Paul Emery Niss
  kb470521c: [
    { name: 'Literally Just Copper', finish: { body: { c: '#bc6c4c' } } },
    { name: 'Color Test #1', finish: { body: '#f0c8a0', mask: '#5c3cb0', rim: '#382078', socket: '#2c1860', bead: '#5838b8', maw: '#d09c74' } },
    { name: 'Cola Eyes', finish: { body: '#d8a07c', mask: '#1c70b0', rim: '#ece484', bead: '#8a4c34', strap: '#1c70b0', maw: '#6c3c30' } },
    { name: 'Double Pounder', finish: { body: '#f0c8a0', mask: metal('#a89438'), rim: '#5434c4', socket: '#4424a8', bead: '#e4ac3c', maw: '#5c3420' } },
    { name: 'Hidden Mac & Cheese Desires', finish: { body: '#d8c8b4', mask: '#f8d40c', rim: '#a02c20', socket: '#1c1c22', bead: '#383a42', strap: '#f8d40c', maw: '#7c6050', base: '#9c2cd0' } },
  ],
  // --- Stupid Fruit: Flambert
  k9c47bcbc: [
    { name: 'Bad Cola', finish: { body: '#1c5ca4', foot: '#0c7c44', lip: '#e05060', tongue: '#e02828', cross: '#f0eef0', maw: '#143c70' } },
    { name: 'Cheat Ahhhhhh', art: 'flambertspots', finish: { body: '#fca020', lip: '#ec3044', cross: '#f6f2ee', maw: '#b03c14' } },
    { name: 'Stealing A Whale’s Lunch', finish: { body: '#2468cc', lip: '#e0f0cc', tongue: { c: '#d4eed0', glow: '#90ffb0' }, cross: '#dcecf0', maw: '#3c80d0' } },
    { name: 'Ringing A Successful Alarm', finish: { body: '#b8b4ae', lip: '#d4dcd4', tongue: '#1c54b8', cross: '#ececec', maw: '#a4a4a0' } },
    { name: 'Five Cents', finish: { body: '#5c584c', lip: metal('#b4b0a4'), tongue: metal('#8c887c'), cross: metal('#948f82'), tooth: metal('#7c786c'), maw: '#34302a' } },
  ],

  // --- Stupid Fruit: Stupid Tree v3
  kd05f95cb: [
    { name: 'Poop Log', finish: { body: marble('#6c5a48', '#6c5a48', '#3a3430', '#7c6a56'), socket: '#3c342c', pupil: '#f4f4f0', mouth: '#5c4e42', tooth: '#d8e0e0' } },
    { name: 'Visiting Poop Francisco', finish: { body: { c: ['#c8ccd4', '#b08858', '#a47c50', '#7c5c40'], mix: 'fade', axis: 'x' }, socket: '#6c5038', pupil: '#2c2c34', mouth: '#5c4434' } },
    { name: 'Eating Glass Is Bad For Poop i', art: 'stumpblood', finish: { body: '#93785a', socket: '#5c3c2c', pupil: '#54545c', mouth: '#6c4a3c', tooth: '#e8f0f0' } },
    { name: 'Poking A Log', art: 'stumpcopper', finish: { body: '#4c3630', socket: '#4c3028', pupil: '#4c4c54', mouth: '#b06c48' } },
    { name: 'Another Poop, Another Log', finish: { body: { c: ['#7c981c', '#6c8c1c', '#90ac20'], mix: 'marble', clear: 0.3 }, socket: '#6c8c14', pupil: '#3c3c44', mouth: '#2c3414' } },
  ],

  // --- Stupid Fruit: Grimacing 😬 v2
  k1f9c1400: [
    { name: '53 m/s', art: 'grimacespill', finish: { body: '#2c2c34', tooth: '#a4f02c', eye: '#a4f02c' } },
    { name: 'Stupid or Sour', finish: { body: '#4cc018', head: { c: ['#a8d414', '#e0dc10', '#c8d810'], mix: 'fade', axis: 'x' }, lip: '#f0e010', tooth: '#e8dc14', eye: '#dcdc18', nose: '#f0d810' } },
    { name: 'Subtlety', finish: { body: clear('#b0b4bc', 0.45), head: { c: ['#7c5cac', '#a0487c', '#c03c54', '#6c58a8'], mix: 'marble', clear: 0.2 }, lip: { c: ['#4ca49c', '#58a8a4', '#74609c'], mix: 'fade', axis: 'z' }, nose: '#6c3474', eye: '#f8f6f8' } },
    { name: 'Dad’s Work Assistant Who Helps At The Office And At Home', art: 'grimaceclown', finish: { body: '#f0ccb4', lip: '#e0241c', eye: '#f4f2ee' } },
    { name: 'Buying Time', finish: { body: '#f0602c', head: '#f4702c', lip: '#c0541c', nose: '#e8601c', eye: '#f4a47c' } },
  ],

  // --- Navacaps: Quill
  kfa239d79: [
    { name: 'RgB', art: 'quillspill', finish: { body: clear('#c0c4cc', 0.6), top: clear('#989ca4', 0.6), feather: '#dc1c34' } },
    { name: 'Aurora', art: 'quillopal', finish: { body: '#2a3038', top: '#2c3e58', feather: '#7c70bc', base: '#6c80a8', shaft: '#a09cd0' } },
    { name: 'Primitive', art: 'quillhalf', finish: { body: '#7cc4d0', feather: '#5c6878', tip: '#54606e', shaft: '#c4ccd4' } },
    { name: 'CorrBlood', finish: { body: marble('#2c2026', '#2c2026', '#6c1828'), top: marble('#54464e', '#9c1c30', '#4c3a42'), base: '#b8a4a8', feather: { c: ['#e8b4b8', '#c42c40'], mix: 'marble' }, tip: '#c41c34', shaft: '#d8c0c0' } },
    { name: 'Rusting', art: 'quillrust', finish: { body: '#f0ccd0', top: '#f4dce0', base: '#d88c94', feather: '#ec4c90', tip: '#f41c80', shaft: '#d89c64' } },
  ],

  // --- Navacaps: Hammu
  k32d1991f: [
    { name: 'OG', finish: { body: '#5a5450', face: '#eabc94', ear: '#d88448', inner: '#f49088', brow: '#dccab0', nose: '#f49490', tooth: '#f4ece4' } },
    { name: 'Peachy Puke', art: 'hammuspots', finish: { body: '#f8b8a8', inner: marble('#8c54a8', '#f498b4'), nose: '#f48ca4', tooth: '#f490a8' } },
    { name: 'Fishy Puke', finish: { body: '#4c5270', inner: { c: ['#f07c20', '#f0a828', '#70d830'], mix: 'fade', axis: 'x' }, eye: '#f07c20', nose: '#a0b828', tooth: '#a4e838' } },
    { name: 'Carrot Me', finish: { body: '#fc9450', inner: marble('#5cc4e8', '#f0e060', '#f4a0b0'), nose: '#58b8d8', tooth: '#ece46c' } },
    { name: 'EggPlant ed', art: 'hammugreen', finish: { body: '#54307c', inner: '#18c878', eye: '#20d488', nose: '#28d08c', tooth: '#b4ec70' } },
  ],

  // --- Navacaps: Yasha
  k1e44896f: [
    { name: 'Djinn', finish: { body: '#343a42', eye: '#f42c44', hollow: '#1c1e24' } },
    { name: 'Thyrsif', finish: { body: marble('#8488e0', '#8488e0', '#7478d4'), eye: '#e02438', crest: '#2c3060', beard: '#4c50a0' } },
    { name: 'Alpinia', finish: { body: '#ec2c24', eye: '#f0c424', crest: '#3c2424', beard: '#4c4438' } },
    { name: 'Hibiscus', finish: { body: '#e8148c', eye: '#f0a02c', crest: '#8460b8', beard: '#b87cc8' } },
    { name: 'Jin', finish: { body: { ...metal(['#c0a858', '#c0a858', '#b08c4c', '#94503c']), mix: 'fade', axis: 'x' }, eye: '#b42420', crest: metal('#c42824') } },
  ],

  // --- Navacaps: Symbio
  k569f7b53: [
    { name: 'Origin', finish: { body: '#2e2e36', gap: '#3a363e' } },
    { name: 'Ameerega', art: 'symbiofrog', finish: { body: '#e4d02c', eye: '#dcdcf4', tooth: '#d8d8f4', gap: '#4c4a5c' } },
    { name: 'Dendrobat', art: 'symbiofrog', finish: { body: '#ec5420', eye: '#c4ecec', tooth: '#c8ecec', gap: '#54383a' } },
    { name: 'Pumilio', art: 'symbiofrogs', finish: { body: '#8c2430', gap: '#4c2c30' } },
    { name: 'Blue Aurora', finish: { body: { ...flaked('#1c50b8', '#6cb8f4', 0.2) }, eye: flaked('#2c68cc', '#8cd0f8', 0.2), tooth: flaked('#2c60c4', '#8cd0f8', 0.2), gap: '#143c90' } },
  ],

  // --- Navacaps: Miner
  k6b7e9f72: [
    { name: 'Ashen Sky', finish: { body: '#2c2a34', head: '#94806c', eye: '#5cb8d4', nose: '#2c2624', claw: { c: ['#dce4e4', '#e4e8e4', '#64b4d0'], mix: 'marble' }, gem: '#2c2a34' } },
    { name: 'AI Cooper', finish: { body: metal('#a86448'), head: '#8c7c6c', eye: '#e048b0', nose: '#c48c74', claw: marble('#c4d4ec', '#ece4e0') } },
    { name: 'Miami', finish: { body: '#38b8ec', head: '#f88cd4', eye: '#f4c42c', nose: '#d8ecf0', claw: '#b8e0f4', gem: '#5cc4f0' } },
    { name: 'Camping', finish: { body: marble('#84cc8c', '#84cc8c', '#e8e0c8'), rock: marble('#c0303c', '#c0303c', '#84c484'), head: '#84d08c', eye: '#b02430', nose: '#f4f0e8', claw: { c: ['#d83038', '#f0ece0', '#d83038', '#f0ece0'], mix: 'marble' } } },
    { name: 'Temple Guard', finish: { body: clear('#e8402c', 0.4), head: '#3a3634', eye: '#c42c2c', nose: '#2c2828', claw: metal('#c8a878'), gem: '#d83028' } },
  ],

  // --- Navacaps: FxSkooly
  k732e60fb: [
    { name: 'Propane', finish: { body: '#1c58c8', flesh: '#2ca0f0', bone: '#dcecf4', eye: '#1c3078', dim: '#2058a8', mouth: '#1c2c68' } },
    { name: 'Toxic Waste', finish: { body: '#3cac34', flesh: '#80dc60', bone: '#dcf0dc', eye: '#1c2420', dim: '#3c7c48', mouth: '#2c7c3c' } },
    { name: 'AvocadoSplat', art: 'skoolystrands', finish: { body: '#2c3230', flesh: '#3a403c', bone: '#a8a4bc', eye: '#e8248c', dim: '#2c2c30', mouth: '#1e2222' } },
    { name: 'Hydrogen', finish: { body: '#4c34a0', flesh: '#34447c', bone: '#3c4c80', eye: '#d42cb0', dim: '#b02cb0', mouth: '#1c2448' } },
    { name: 'CO', art: 'skoolyembers', finish: { body: '#2c3434', flesh: '#4c2c24', bone: '#f45c34', eye: '#f0a020', dim: '#94381c', mouth: '#1c1818' } },
  ],

  // --- Alpha Keycaps: Albison
  kf003f619: [
    { name: 'Bumblebee', finish: { body: '#f4c81c', spot: '#2c2a30', horn: '#2c2a30', face: '#f4f2f0', nose: '#2c2a30' } },
    { name: 'El Vee', art: 'albisonlouis', finish: { body: '#463a30', horn: '#94582c', face: '#f6ece6', nose: metal('#9c7c3c') } },
    { name: 'Shoopreem', finish: { body: '#d8181c', horn: '#f4f2f0', face: '#f4f2f0', nose: '#dc1c20' } },
    { name: 'Rocketeer', finish: { body: '#2c94e4', spot: '#a8d8f4', horn: '#f0e430', face: '#a4e0f0', nose: '#f0e034', eye: '#ecdce4', ear: '#8cd4f0' } },
    { name: 'Goochee', finish: { body: '#2a2a30', horn: '#e4202c', face: '#245048', nose: '#e8202c' } },
  ],

  // --- Alpha Keycaps: Geekpora
  k4cdcc84a: [
    { name: 'Setan Labu', art: 'geekgums', finish: { body: '#f4741c', ring: '#5c2c5c', eye: '#8ce81c', nose: '#4c2850', lip: '#d81c44', mouth: '#a42c30', ball: '#a8f014' } },
    { name: 'Haku', art: 'geekriver', finish: { body: '#c8e8e0', horn: '#a07038', ring: '#98a4b0', eye: '#20d090', nose: '#c884c4', lip: '#a8bcc8', gum: '#a03c78', mouth: '#c0a8d4', ball: '#c874cc' } },
    { name: 'Beige Standard', finish: { body: '#b8b4a4', ring: '#ecece8', eye: '#34343c', nose: '#d4bcac', lip: '#b8bcc0', mouth: '#a49684', ball: '#2c2c34' } },
    { name: 'Necropolis', art: 'geekfan', finish: { body: '#2c2a30', crown: '#54387c', ring: '#382c50', eye: '#74dc34', nose: '#3c3048', lip: '#8ce820', mouth: '#1c5c1c', ball: '#24d42c', tooth: '#d0e8c0' } },
    { name: 'Reptar', art: 'geekreptar', finish: { body: '#94e020', ring: '#c46cc0', eye: '#f47c1c', nose: '#7cd02c', lip: '#9ce428', gum: '#6c3c94', mouth: '#24222c', ball: '#2438a8' } },
  ],

  // --- Alpha Keycaps: MF Belooga
  k33e064b7: [
    { name: 'Oh-Kei', finish: { body: { c: '#20a0bc', clear: 0.2 }, face: '#38b0cc', eye: '#f4b824', slot: '#2c2c34', cheek: '#f0b830', lip: '#1c4c9c', tooth: '#ece4d8', seam: '#a89c94' } },
    { name: 'Jason X', art: 'beloogahockey', finish: { body: { c: '#d8ccb8', clear: 0.2 }, face: '#e4d8c4', eye: '#2c2a30', slot: '#2c2a30', tooth: '#34323a', seam: '#1c1a20' } },
    { name: 'Skeletor', art: 'beloogaskeletor', finish: { body: { c: '#4060a0', clear: 0.25 }, face: '#c0dc3c', slot: '#e8381c', tooth: '#d0e070', seam: '#84982c' } },
    { name: 'Hulk', finish: { body: { c: '#74c814', clear: 0.2 }, face: '#8cd824', slot: '#28342c', tooth: '#ece8dc', seam: '#a4a89c' } },
    { name: 'Dolice', finish: { body: { c: '#d41c34', clear: 0.2 }, face: '#f0e8ec', eye: '#e02c3c', slot: '#2c6c50', cheek: '#e84c50', lip: '#f4b8c4', tooth: '#f4f0ec', seam: '#c8a8ac' } },
  ],

  // --- Alpha Keycaps: Mr Worldwide
  k6ddc89e1: [
    { name: 'Ice King', finish: { body: '#e4e8ec', ear: clear('#3cc4dc', 0.5), eye: '#2cc8dc', nose: clear('#4ccce0', 0.5), collar: '#1c7484' } },
    { name: 'Major Lazer', art: 'worldwidemask', finish: { body: '#4028b0', ear: '#f43468', eye: '#f83060', nose: '#f83c6c', collar: '#d82c54' } },
    { name: 'Mr Stache', finish: { body: '#f4ecc8', ear: '#2c2e38', eye: '#f45c24', nose: '#2c2e38', muzzle: '#e85424', collar: '#24242c' } },
    { name: 'Corn Candy', finish: { body: '#f4541c', base: '#f4dc38', ear: '#f4f0ec', eye: '#f8f4f4', nose: '#f8f4f0', collar: '#f0ece8' } },
    { name: 'Dalmatian', art: 'worldwidespots', finish: { body: '#f0eeec', ear: '#28262c', eye: '#38a8d0', nose: '#201e24', collar: '#d83434' } },
  ],

  // --- Alpha Keycaps: Blinker
  kd737a321: [
    { name: 'OG', finish: { body: '#34323a', patch: '#f8a42c', eye: '#1c1a20', rim: '#f4f0ec', glint: '#f8f6f4', nose: '#f0eeec', tache: '#f4f2f0', chin: '#f0eeec', lip: '#a8a4a8' } },
    { name: 'Aqualime', finish: { body: '#249ce8', eye: '#dcec3c', nose: '#1c2c3c', tache: '#e4f0fc', lip: '#1c70b0' } },
    { name: 'Shortcake', finish: { body: '#f47cb4', eye: '#a894ec', nose: '#4028a0', tache: '#fce4f0', lip: '#c84c88' } },
    { name: 'Chewy', finish: { body: '#c87c44', eye: '#1c1a1e', glint: '#f8f4f0', nose: '#34343c', tache: '#7c5030', lip: '#4c3428', chin: '#b06c3c' } },
    { name: 'Four Twenty', finish: { body: '#4c9c40', eye: flaked('#c02038', '#f4607c', 0.15), nose: '#7cdc54', tache: '#80e458', lip: '#347c30' } },
  ],

  // --- Alpha Keycaps: Cherep
  ka773e619: [
    { name: 'Reverse Hydrophobic', finish: { body: '#f0e8e0', brain: '#2094e4', eye: '#28262c', tooth: '#28262c', mouth: '#e0d4c8', hole: '#8c7c78' } },
    { name: 'Goblin', finish: { body: '#5cac28', brain: '#c0dc40', eye: '#24282a', tooth: '#28282c', mouth: '#4c9428', hole: '#2c5c20' } },
    { name: 'Tearple', finish: { body: '#30b4a4', brain: '#7c1838', eye: '#5c3448', tooth: '#54d0c0', mouth: '#28988c', hole: '#1c6460' } },
    { name: 'Nebu', finish: { body: metal('#a88c54'), brain: { c: ['#2cacd0', '#58d0dc', '#2c94c0'], mix: 'marble', clear: 0.4 }, eye: '#a0b87c', tooth: metal('#c0a870'), hole: '#4c3c24' } },
    { name: 'Miami Vice', finish: { body: '#34303a', brain: '#74dcc4', eye: '#e07cb0', tooth: '#74dcc8', hole: '#1c1a22' } },
  ],

  // --- M1K ART: Neko
  k49b6e980: [
    { name: 'Kitsune', art: 'nekokitsune', finish: { body: '#f4f4f4', hair: clear('#f4b4b0', 0.35), inner: '#9c2c34', collar: '#d43438', bell: metal('#9ca0a8'), garb: '#f0e4e4' } },
    { name: 'Kitsune - Kurama', art: 'nekokurama', finish: { body: '#f48434', hair: '#fca44c', inner: '#3c2420', collar: '#e85c44', bell: metal('#dcac3c'), garb: '#f07c34' } },
    { name: 'Kitsune - Paintful (Collectible Prize 3)', art: 'nekopainful', finish: { body: '#fcf0e8', hair: marble('#c43444', '#b05078', '#c43444', '#3078d0'), inner: '#f0343c', collar: '#6cb0ec', bell: metal('#e0b030'), garb: '#a02c34' } },
    { name: 'Cupid', art: 'nekocupid', finish: { body: '#fcdccc', hair: '#f8c448', ear: '#fce0d4', inner: '#f8c8b8', collar: '#f0e4ec', bell: metal('#e0ac34'), garb: '#b4ccf0' } },
    { name: 'Cupid Antique', art: 'nekoantique', finish: { body: metal('#c89048'), hair: metal('#c89048'), collar: metal('#b88040'), bell: metal('#c89048') } },
  ],

  // --- M1K ART: Shiba
  kd976aa47: [
    { name: 'Wukong', finish: { body: '#34343a', face: '#d8a468', muzzle: '#f4f2f0', ear: '#34343a', inner: '#f0a078', band: '#ecb430', belly: '#d0a470' } },
    { name: 'Wukong - Akara', art: 'shibabeads', finish: { body: '#e4d0a8', face: '#e87470', muzzle: '#f4dcc0', brow: '#f8f4f0', paw: '#ecd8b4', ear: '#e8d4b0', inner: '#f07870', band: '#ecb02c', belly: '#d8b88c' } },
    { name: 'Wukong - Haku', art: 'shibacross', finish: { body: '#ece8f0', face: '#34302e', muzzle: '#d8a878', brow: '#e8e4e8', eye: '#e04434', nose: '#e84c38', tongue: '#f07c84', paw: '#ece8f0', ear: '#3c3a40', inner: '#e8a088', band: metal('#7c7c88'), belly: '#e0b484' } },
    { name: 'Wukong - Jade', finish: { body: '#4c4e58', face: '#dc9c60', muzzle: '#f2f2f2', ear: '#54505a', inner: '#e88858', band: '#8cdc80', belly: '#d8a470' } },
    { name: 'Saru', finish: { body: '#8c6838', face: '#f0c8a4', muzzle: '#f8d8b8', brow: '#f4ecdc', nose: '#f49080', tongue: '#f07c7c', paw: '#f8c8a0', ear: '#f4a434', inner: '#f0a83c', band: metal('#c08c3c'), belly: '#4c2c24', crown: '#f8a834' } },
  ],

  // --- M1K ART: Daruma Bushido
  k5800a507: [
    { name: 'TicTok (A)', art: 'bushidotictok', finish: { body: '#3c3438', horn: { ...metal('#8c6c4c', '#d8b488', 0.2) }, eye: '#4c484c', pupil: '#c0a878', skin: '#e0a894', lip: '#a83428', disc: '#2c282c', claw: '#8c7050', guard: '#b43c2c' } },
    { name: 'Eva01 (A)', art: 'bushidoeva', finish: { body: '#5440b4', horn: '#44d45c', eye: '#f49c28', pupil: '#fcc848', skin: '#ec7c34', lip: '#f08838', disc: '#1c1e22', claw: '#647068', guard: '#2c6c48' } },
    { name: 'Seiryuu (A)', art: 'bushidoseiryuu', finish: { body: '#2460c8', horn: metal('#b48c4c', '#ecd09c', 0.2), skin: '#f0a890', lip: '#cc8c48', disc: '#1c2840', claw: '#285ca0', guard: '#34444c' } },
    { name: 'Ton-Yoku (B)', art: 'bushidotonyoku', finish: { body: '#e03c20', horn: flaked('#f4c828', '#fff088', 0.2), eye: '#b84838', pupil: '#ecc8b4', skin: '#7c3828', lip: '#d83c24', disc: '#d43c20', claw: '#f0c42c', guard: '#e04024' } },
    { name: 'Ferrum Vitae (A)', art: 'bushidoferrum', finish: { body: metal('#a0a0a4'), horn: metal('#b0b0b4'), eye: '#283868', pupil: '#d8dce4', skin: '#f0c89c', tooth: '#f0d8b4', lip: '#f0cca0', disc: '#24305c', claw: metal('#bcbcc0'), guard: metal('#a4a4ac') } },
  ],

  // --- M1K ART: Daruma OG
  k3898a1d4: [
    { name: 'OG', art: 'darumafuku', finish: { body: '#d43c2c', brow: '#34323a', skin: '#ecb850', disc: '#f0b838' } },
    { name: 'Kichi', art: 'darumakichi', finish: { body: '#1c70c4', brow: '#302e34', skin: '#d8a468', disc: metal('#d8a834') } },
    { name: 'Tengu', art: 'darumatengu', finish: { body: '#f0ece0', brow: '#c49c74', skin: '#d8342c', disc: '#ec5c58' } },
    { name: 'Iwa', art: 'darumaiwa', finish: { body: '#38323a', brow: '#b8b4b8', eye: '#e8843c', skin: '#34303a', disc: '#2c2a30', claw: '#b4b0b4' } },
    { name: 'Last Puff', art: 'darumapuff', finish: { body: '#1c5434', brow: '#3c3238', eye: '#f85440', skin: '#8c6454', tooth: '#c49454', disc: '#246040', claw: '#a8a4a0' } },
  ],

  // --- M1K ART: Daruma
  k21d166ef: [
    { name: 'SaoVang', art: 'darumastar', finish: { body: '#3c8038', visor: '#d0401c', disc: '#2c4c28', claw: '#e43c2c', bolt: metal('#e0b444') } },
    { name: 'Radar', art: 'darumaradar', finish: { body: '#a8aca8', visor: '#1c9068', disc: '#44484c', claw: '#505458' } },
    { name: 'Ferrum Vitae', art: 'darumaferrum', finish: { body: metal('#a8a8ac'), visor: '#54503c', disc: '#24305c', claw: metal('#b8b8bc'), bolt: '#3444a0' } },
    { name: 'TicTok', art: 'darumatictok', finish: { body: '#403838', visor: '#4c3c34', disc: '#3c302c', claw: metal('#a07c50'), bolt: metal('#b47c48') } },
    { name: 'Tobi', art: 'darumatobi', finish: { body: '#403c40', visor: '#f49c34', disc: '#343034', claw: '#4c484c', bolt: '#ece8e4' } },
  ],

  // --- Mastonon.kaps: Fry Guy V2
  k42e77afa: [
    { name: 'OG', finish: { body: '#ec5844', eye: '#f6f2ee', fry: { c: '#f4d42c', clear: 0.3 }, gum: '#d44c44', tooth: '#f0a498' } },
    { name: 'Bluechewed', art: 'fryguytears', finish: { body: '#ece8cc', fry: '#f4f0d8', eye: '#c8dcf4', iris: '#4c7cd8', pupil: '#e8f0f8', gum: '#e07470', tooth: '#f4ecec', lid: '#4c78d4' } },
    { name: 'Pikafoo', art: 'fryguypika', finish: { body: '#f8d020', fry: fade('z', '#dca458', '#dca458', '#f8c824'), eye: '#2c1c1c', pupil: '#17151a', gum: '#cc3c50', tooth: '#f4ecf0' } },
    { name: 'Grease Lantern', art: 'fryguylantern', finish: { body: '#38a468', fry: '#f8dcb0', eye: '#f8f8fc', pupil: '#f8f8fc', gum: '#186848', tooth: '#f8f4e8', lid: '#24503c' } },
    { name: 'Maulding', art: 'fryguymaul', finish: { body: '#ec3024', fry: '#ecbc7c', eye: '#f4d8c0', iris: '#f46c1c', gum: '#c03c44', tooth: '#e8d08c' } },
  ],

  // --- Mastonon.kaps: Thumper Bumper
  k3b6b6b54: [
    { name: 'Agaric', art: 'thumperagaric', finish: { body: '#f43848', base: '#18845c', maw: '#e84458', tooth: '#fca8b0', seam: '#a82038' } },
    { name: 'Pristine Brassy Boi', finish: { body: metal('#c09c4c'), base: marble('#a05838', '#a05838', '#d8b458'), maw: '#5c3c30', tooth: '#e8cc84', seam: '#6c3828' } },
    { name: 'Sapphire Sandtrout', finish: { body: '#2c7c9c', base: '#4c84ac', maw: '#1c4458', tooth: '#a4c8d8', seam: '#9cb8b8' } },
    { name: 'Peppermint Melange', finish: { body: marble('#f8c8cc', '#f06c74', '#fce4e4', '#e84450'), base: '#f4e4ec', maw: '#f07c84', tooth: '#fce8e8', seam: '#d85864' } },
    { name: 'Ube', finish: { body: marble('#5c3c9c', '#4c8ce4', '#f4c03c', '#5c3490'), base: marble('#c49ce4', '#5c9ce8', '#d8b05c', '#a878d8'), maw: marble('#c08cdc', '#f4c040'), tooth: '#d8a8f0', seam: '#38246c' } },
  ],

  // --- Mastonon.kaps: Marrow
  k5fefa661: [
    { name: 'OG', finish: { body: clear('#ecd0a0', 0.2), crest: clear('#e4e8ee', 0.55), eye: clear('#f4e4bc', 0.3), pupil: '#ecd4a0', tooth: '#f2dfc0', maw: '#8a5634', nub: '#e4c8a0' } },
    { name: 'Cyberscream', finish: { body: clear('#6a4ed0', 0.2), crest: clear('#c0c0f0', 0.5), eye: '#a878f0', pupil: '#f060e8', tooth: metal('#8c8c9c'), maw: '#2c1c68', nub: '#a89cf0' } },
    { name: 'Grease Lantern', finish: { body: marble('#1c9c50', '#127a3c', '#3cbc6c'), crest: clear('#dce4ec', 0.55), eye: '#eaf4f0', pupil: '#ffffff', tooth: '#f0e0b0', maw: '#6c5a24', nub: '#e4cc9c' } },
    { name: 'Pack Ripper Charded', finish: { body: marble('#f08030', '#e8702c', '#f49c50'), crest: clear('#f0502c', 0.5), eye: '#f8a818', pupil: '#ffc830', tooth: '#e8b848', maw: '#8c4010', nub: '#e42c20' } },
    { name: 'Holiday Drip', finish: { body: marble('#d82c28', '#e43c34', '#2c2024', '#c42420'), crest: clear('#dcecc8', 0.45), eye: clear('#f0605c', 0.2), pupil: '#f8a09c', tooth: '#b8a4a0', maw: '#b01c20', nub: '#2c2428' } },
  ],
  // --- Mastonon.kaps: Fry Guy
  k54c83f50: [
    { name: 'OEM', finish: { body: '#ec5c54', stripe: '#f0e6cc', fry: '#f6e44c', face: '#f4f0e0', eye: BLACK } },
    { name: 'Toil & Trouble', finish: { body: '#38363a', stripe: '#e8a428', fry: '#1f7c34', face: '#f2eee6', eye: BLACK } },
    { name: 'Fremen Fries', art: 'fryguynoseplug', finish: { body: '#24508c', stripe: '#1c94b0', fry: { c: ['#c09c80', '#a88468', '#d4b498'], mix: 'spots', scale: 9, matte: true }, face: '#e0b8a0', eye: '#5cb0dc' } },
    { name: 'Gilded', finish: { body: metal('#c89c38', '#f8e08c', 0.3), stripe: metal('#a87c28', '#f8e08c', 0.25), fry: clear('#e0dfdc', 0.5), face: clear('#ecebe6', 0.35), eye: '#c4c2bc' } },
    { name: 'Blind Bag (Sweet Potato)', finish: { body: '#f84c34', stripe: '#fcecc4', fry: marble('#f88420', '#f47814', '#fc9c40'), face: '#f2e8c4', eye: '#4a3c20' } },
  ],
  // --- Mastonon.kaps: Goom Coom
  k3d960fce: [
    { name: 'Golden Trip', finish: { body: marble('#5c4680', '#4a3460', '#7060a0'), stem: '#f0e6cc', cap: metal('#ac6c48', '#f0c0a0', 0.2), crack: '#3a2440' } },
    { name: 'Black Magic', finish: { body: marble('#8c9cac', '#a4b4c0', '#7c8c9c'), stem: '#c8d4da', cap: metal('#4c5c64', '#8ca0a8', 0.15), crack: '#4c5a68' } },
    { name: 'Internet Princess', finish: { body: { c: ['#f088b8', '#ec78ac', '#e0408c', '#f4a0c4'], mix: 'marble', flake: '#fbd8ec', density: 0.2 }, stem: '#fcc4dc', cap: flaked('#d49cd0', '#f8e8fc', 0.5), crack: '#d84890' } },
    { name: 'Agaric', art: 'goomcoomwarts', finish: { body: '#2c9468', stem: '#fbf6ec', cap: '#ec2c40', crack: '#1c6c4c' } },
    { name: 'Heard', finish: { body: marble('#f0f2f2', '#dce8f0', '#58b0e8'), stem: '#a4d4f0', cap: marble('#f2f3f1', '#eef2f2', '#e8f0f4', '#90ccf0'), crack: '#2c94dc' } },
  ],
  // --- Sandun: Baphomet v2
  k967eb9b3: [
    { name: 'OG Red', finish: { body: '#d03038', star: '#1c181c', eye: '#b02028', pupil: '#5c1418', socket: '#6c1418' } },
    { name: 'Modern Dolch Light', finish: { body: '#d0d4d2', star: '#54d0b8', eye: '#e8848c', pupil: '#a03c48', chin: '#e4e6e4', socket: '#8c9490' } },
    { name: 'Maestro', finish: { body: '#3c3a3a', star: '#ecb42c', eye: '#ecb42c', pupil: '#3a2c10', chin: '#f0b830', socket: '#1c1a1a' } },
    { name: 'Bento', finish: { body: '#f4705c', star: '#2c74bc', eye: '#2c5c94', pupil: '#f4e8e0', chin: '#3474b0', socket: '#8c3c3c' } },
    { name: 'British Racing Green', finish: { body: '#2c6448', star: '#f0e4c0', eye: '#e4c468', pupil: '#2c2818', chin: '#e8dcb8', socket: '#163428' } },
  ],
  // --- Sandun: Lord Of Terror Resurrected
  ke82b5b3e: [
    { name: 'Infernal Red', finish: { body: '#403c42', head: '#9c3040', spike: '#38343a', eye: '#1c1216', tooth: '#b04858' } },
    { name: 'Vanilla', finish: { body: '#ece4c4', head: '#f0e8cc', spike: '#f2ecd4', eye: '#8c7c58', maw: '#9c8c64', tooth: '#f6f0dc' } },
    { name: 'Abyss', finish: { body: clear('#1c8c94', 0.25), head: '#54546c', spike: '#1c4a78', eye: '#1a1c28', tooth: '#7c7c94' } },
    { name: 'Fire', finish: { body: fade('z', '#fcd424', '#f4a01c', '#cc3c1c'), head: '#a47c6c', spike: '#7c2028', eye: '#2c1614', tooth: '#c4a08c' } },
    { name: 'Terror Green', finish: { body: '#4c3c84', head: '#8cc84c', spike: '#4c3c84', eye: '#2c2048', tooth: '#a8dc6c' } },
  ],
  // --- Sandun: Lord Of Terror
  kd0e098de: [
    { name: 'White', finish: { body: '#c4c6c4', head: '#dcdedb', horn: '#d4d6d2', spike: '#dcdedb', tooth: '#eceeea' } },
    { name: 'Red', finish: { body: '#8c2024', head: '#c42830', horn: '#bc262c', spike: '#c42830', tooth: '#dc6c64' } },
    { name: 'Pearl Pink', finish: { body: '#ecc8c4', head: '#f6e0d8', horn: '#f0c4c0', spike: '#c8a4a0', tooth: '#fbf2ea', eye: '#6c3438', maw: '#8c3c40' } },
    { name: 'Silver', finish: { body: metal('#74849c'), head: metal('#8c9cb4'), horn: metal('#94a0b0'), spike: metal('#a0acbc'), tooth: metal('#c4ccd4') } },
    { name: 'White B', finish: { body: '#8c8c8c', head: '#d8d8d6', horn: '#38363a', spike: '#c8c8c6', tooth: '#ececea' } },
  ],
  // --- Sandun: Pepper
  kc741ffd5: [
    { name: 'Original', finish: { body: '#a8a4a0', belly: '#d8d8d6', inner: '#ecc4bc', paw: '#e8cfc8', foot: '#ecc4bc' } },
    { name: 'Reddish Brown', finish: { body: '#a0743c', belly: '#dcbc84', inner: '#c49c60', paw: '#dcbc84' } },
    { name: 'Faster', finish: { body: '#1848c4', belly: '#ecd4a4', inner: '#d8b888', paw: '#f4f2ee', foot: '#d02824' } },
    { name: 'Olivia Pink', finish: { body: '#f0bcb0', belly: '#dcdcdc', ear: '#2c2a2e', paw: '#dcdcdc', foot: '#dcdcdc' } },
    { name: 'Shoko Sky', finish: { body: '#9cd4f0', belly: '#c0c8d4', ear: '#8c98ac', paw: '#c8d0dc', nose: '#6c7c94' } },
  ],
  // --- Sandun: Salt
  kcf8c7b36: [
    { name: 'White', finish: { body: '#f0f0ee', eye: BLACK } },
    { name: 'Slate Gray', finish: { body: '#5c6e80', muzzle: '#eceeee', eye: '#232830' } },
    { name: 'Ivory', finish: { body: '#d8bc88', muzzle: '#b08850', eye: '#3a2a24' } },
    { name: 'Olivia Pink', finish: { body: '#ecbcb0', muzzle: '#d4d0ce', eye: BLACK, dot: '#d8706c' } },
    { name: 'Shoko Sky', finish: { body: '#9ccce4', muzzle: '#e8eef2', eye: '#28303c' } },
  ],
  // --- SodieCaps: Happy Camper
  k3ce9f133: [
    { name: 'Watermelon', art: 'happycampermelon', finish: { body: '#f0406c', bag: marble('#54d490', '#6ce0a4', '#38b878'), nose: '#f8a0b0', ear: '#d83058' } },
    { name: 'Knocked Out', art: 'happycamperdizzy', finish: { body: '#6c6c74', bag: '#1c2c4c', eye: '#d8d8d8', pupil: '#d8d8d8', shine: '#d8d8d8', nose: '#f0a8c4', ear: '#f0a8c4' } },
    { name: 'Calico Hypersleep', art: 'happycampercalico', finish: { body: '#f0efec', bag: { ...marble('#a8dce8', '#6850c0', '#bce8ec', '#8468cc'), scale: 2 }, eye: '#a4c43c', nose: '#f0b4b4', ear: '#f0b0b0' } },
    { name: 'Black Hypersleep', finish: { body: '#2c2a30', bag: { ...marble('#a8dce8', '#6850c0', '#bce8ec', '#8468cc'), scale: 2 }, eye: '#f4b82c', nose: '#f4b4b8', ear: '#f0b0b8' } },
    { name: 'Darkling', finish: { body: metal('#948c50'), bag: metal('#8c844a'), eye: metal('#c8c070'), pupil: metal('#c8c070'), shine: metal('#c8c070'), nose: metal('#c8b45c'), ear: metal('#5c5228') } },
  ],
  // --- SodieCaps: Mage
  k8f3a42: [
    { name: 'Vivi', art: 'magehatband', finish: { body: '#5ca8f0', hat: '#ecc45c', tail: marble('#f0843c', '#f4b848', '#e8682c'), pom: '#f4d04c', face: '#2c2a2e', eye: '#fce454', bow: '#7c3830' } },
    { name: 'Black Mage', art: 'magehatband', finish: { body: '#5c3460', hat: '#e4b850', tail: marble('#f0843c', '#f4b848', '#e8682c'), pom: '#d8c4a0', face: '#2a282c', eye: '#fcdc3c', bow: '#f0bc3c' } },
    { name: 'Goblin', finish: { body: '#6c48c4', hat: '#6c3cc8', pom: metal('#a8983c'), face: '#1ca84c', eye: '#f0383c', bow: '#d8b42c', collar: '#64508c' } },
    { name: '3D Glasses', art: 'mageglasses', finish: { body: '#d8d6d2', hat: '#d4d0ca', pom: '#d8d4cc', face: '#e6e2da', bow: '#dcd8d2' } },
    { name: 'Tears of the Covenant', art: 'magetears', finish: { body: '#302e34', hat: '#2c2a30', pom: '#38363c', face: '#efece8', eye: '#ec3430', bow: '#c8c6c8' } },
  ],

  // --- SodieCaps: Happy Camper (Smooth Face)
  kb2ad0db1: [
    { name: 'Cult Classic', art: 'campercult', finish: { body: '#bdb5a8', head: '#f1efec' } },
    { name: 'Panda', art: 'camperpanda', finish: { body: '#2a282c', head: '#f3f1ee', ear: '#2a282c', arm: '#2a282c' } },
    { name: 'Maple Cookie', art: 'campermaple', finish: { body: '#f4b478', head: '#f4f0ea', bag: '#f4f0ea' } },
    { name: 'Big Berry Adventure', finish: { body: '#a084d8', head: { c: ['#ff90b0', '#fa90b6', '#c48ccc', '#9c8adc'], mix: 'fade', axis: 'z', flake: '#e8f0ff', density: 0.14 }, ear: '#9c88d8', arm: '#a88cd8', bag: '#ff90b0', cuff: flaked('#f89cc0', '#f0f0ff', 0.08) } },
    { name: 'Unicorn, Kinda', art: 'camperunicorn', finish: { body: '#3454c0', head: '#f3f1ee', ear: '#cfc9c0', arm: '#e4e6ec', bag: '#18805c', foot: '#ecc820', knob: '#e42c24' } },
  ],
  // --- SodieCaps: Flipper
  k40ef793e: [
    { name: 'Proto', finish: { body: '#3496ae', mouth: '#123c4a', eye: '#1d1c20', money: '#58b868' } },
    { name: 'Private Caller', art: 'flippercaller', finish: { body: '#94d2ce', head: '#e4a4dc', jaw: '#94d2ce', mouth: '#7c4c84', eye: '#f0dc94', money: '#8c44b8' } },
    { name: 'Delftware', art: 'flipperdelft', finish: { body: '#ece9e4', mouth: '#7c8494', eye: '#ece9e4' } },
    { name: 'Flipper Zero', art: 'flipperhack', finish: { body: '#ebe8e2', mouth: '#86807a', eye: '#f8643c', money: '#f05c3c' } },
    { name: 'Overripe Banana For Scale', art: 'flipperbanana', finish: { body: '#f2b824', head: '#f1ecdc', mouth: '#7c6440', eye: '#dcd8f0', money: '#ecd08c' } },
  ],
  // --- SodieCaps: Catjam
  k79857f7a: [
    { name: 'Proto', finish: { body: '#23496c', inner: '#86b0d8', cross: '#1a191d', face: '#f0ebe4', fold: '#f0cdb8', eye: '#5cc49c', nose: '#f0b0bc', cord: '#23496c' } },
    { name: 'Calico Hypersleep', art: 'catjamcalico', finish: { body: { c: ['#a8cdee', '#a4c4ec', '#7c68cc'], mix: 'marble', scale: 4 }, inner: '#f1efec', cross: '#1a191d', face: '#f3f0ea', eye: '#a4cc48', nose: '#f4c4c8' } },
    { name: 'Black Hypersleep', finish: { body: { c: ['#a8cdee', '#a4c4ec', '#7c68cc'], mix: 'marble', scale: 4 }, inner: '#f1efec', cross: '#1a191d', face: '#2c2a2e', eye: '#f4b428', nose: '#f4ccd0' } },
    { name: 'Necropolis', art: 'catjamnecro', finish: { body: '#3c3a4c', inner: '#c0dcd8', snout: '#4c4a5c', cross: '#d8ece8', bead: '#a4e440', face: '#8c7cc8', fold: '#a494dc', eye: '#a4e440', slit: '#2c2a34', nose: '#2c2a34' } },
    { name: 'Church the Cat', art: 'catjamchurch', finish: { body: '#3c7ca0', inner: '#4484b0', snout: '#4c8cb4', cross: '#28506f', face: '#50525e', eye: '#d0dc5c', slit: '#d0dc5c', nose: '#26262c', cord: '#3c7ca0' } },
  ],
  // --- Crystal Pieces: Kyuna
  k6be135d7: [
    { name: 'OG', art: 'kyunadots', finish: { body: '#f4f1f0', cuff: '#2c9cd4', skin: '#fdebd6', cheek: '#f0a48c', brow: '#e878b0', iris: '#3c9ce4', hair: '#ec80b8', ear: '#f6c4d8', flame: { c: ['#e43c8c', '#b81c64', '#f07cb4'], mix: 'marble', clear: 0.35 }, fox: { c: ['#d42c50', '#a81840'], mix: 'marble', clear: 0.3 }, mark: '#8c1030', mask: '#f3f1ee' } },
    { name: 'Cupidon', art: 'kyunacupid', finish: { body: '#f6ecec', cuff: '#e4382c', skin: '#fdebd6', cheek: '#f0a48c', brow: '#b4b8c0', iris: '#6cc834', hair: '#b4b8c0', ear: '#f4dce0', flame: { c: '#e8281c', clear: 0.35 }, mark: '#f4a08c', mask: '#f3f1ee' } },
    { name: 'Kyuyasha', art: 'kyunayasha', finish: { body: '#d02c28', skin: '#fae0c4', brow: '#28242a', iris: '#f4a41c', hair: '#eceae8', ear: '#f0a49c', flame: { c: ['#58c4e0', '#b8e4ec'], mix: 'marble', clear: 0.35 }, fox: { c: '#e6eef2', clear: 0.2 }, mark: '#d02c34' } },
    { name: 'No-face', art: 'kyunanoface', finish: { body: '#2c2a30', cuff: '#d4d2d4', skin: '#f3efec', brow: '#8c64c8', iris: '#7c3430', hair: '#2f2d34', ear: '#d8342c', flame: { c: ['#8c5cc4', '#6438a0'], mix: 'marble', clear: 0.35 }, mark: '#d83028', mask: '#f3f1ee', mouth: '#e8a0a8' } },
    { name: 'Harley Quinn', art: 'kyunaquinn', finish: { body: '#2a282e', cuff: '#d02c34', skin: '#fdeada', cheek: '#f0a0a4', brow: '#e8c03c', iris: '#3c84d4', hair: '#f4d43c', ear: '#f4d43c', flame: { c: ['#d42c3c', '#d42c3c', '#2c4cc0', '#2c4cc0'], mix: 'fade', axis: 'x', clear: 0.35 }, fox: { c: '#f0ecf0', clear: 0.15 }, mark: '#e85ca4' } },
  ],
  // --- Crystal Pieces: Yuito
  k79bec345: [
    { name: 'OG', art: 'yuitoflowers', finish: { body: '#f3f1ee', collar: '#2c5cb8', belt: '#f0cc2c', skin: '#fdebd6', cheek: '#f0a48c', brow: '#28262a', iris: '#3ca4e4', hair: '#2e2c30', side: '#b0b2b8', ear: '#a47850', leaf: '#3cac34', flame: { c: ['#e43c8c', '#b81c64', '#f07cb4'], mix: 'marble', clear: 0.35 } } },
    { name: 'Cupidon', art: 'yuitohearts', finish: { body: '#f8e8ea', collar: '#e8442c', skin: '#f8e0c4', cheek: '#f0a48c', brow: '#a4b0b0', iris: '#5cc034', hair: '#e6e6e4', side: '#a8b0b2', ear: '#b88858', leaf: '#2c9c34', flame: { c: '#e8281c', clear: 0.35 } } },
    { name: 'Yushomaru', art: 'yuitoyusho', finish: { body: '#f1eef0', collar: '#f1eef0', belt: '#f0c42c', skin: '#fdebd6', brow: '#28262a', iris: '#f4a41c', hair: '#ecebea', side: '#e2e2e4', ear: '#e8c49c', flame: { c: ['#e4c820', '#e8a01c', '#e43c1c', '#e0301c'], mix: 'fade', axis: 'x', clear: 0.35 } } },
    { name: 'Joker', art: 'yuitojoker', finish: { body: '#8c64c8', collar: '#3c9848', belt: '#2c7c3c', hand: '#2a282c', skin: '#f3ebe2', brow: '#d03430', iris: '#48a83c', hair: '#23402f', side: '#284c38', ear: '#ecebe8', flame: { c: '#2cb83c', clear: 0.35 } } },
    { name: 'Kagutsuchi', art: 'yuitofire', finish: { body: '#e04420', collar: '#2c2624', skin: '#f8eddc', brow: '#c83420', iris: '#5c3c28', hair: '#33292a', ear: '#c83420', flame: { c: '#e8341c', clear: 0.35 } } },
  ],
  // --- Crystal Pieces: Drageris (GB)
  k65ed7e99: [
    { name: 'Zirconis', art: 'dragerisspiral', finish: { body: '#249c44', jaw: '#ece8f0', horn: '#b8b0d0', claw: '#c4c0dc', tongue: '#ec6c5c', spot: '#ec6c3c' } },
    { name: 'Reddeath', art: 'dragerisspiral', finish: { body: '#d8342e', jaw: '#c4dcec', horn: '#f8dc20', tongue: '#ec6450', spot: '#a4d0e8' } },
    { name: 'Aquaxerax', art: 'dragerisheart', finish: { body: '#3cbcc0', jaw: '#ecead8', horn: '#f0b428', tongue: '#d83c38', spot: '#208c98' } },
    { name: 'Aureolin', art: 'dragerisheart', finish: { body: '#f8b81c', jaw: '#f1efec', horn: '#2c282a', tongue: '#dc2c30', spot: '#2c282a' } },
    { name: 'Purixac', art: 'dragerisheart', finish: { body: '#7048c0', jaw: '#f4c81c', horn: '#a8a4cc', claw: '#c0bcd8', tongue: '#e86454', spot: '#2c7c50' } },
  ],
  // --- Crystal Pieces: .Diviana.
  k33369d95: [
    { name: 'The Origin', art: 'divianastar', finish: { body: '#c43828', cape: '#2c3c98', stripe: '#f4cc18', visor: '#f06c14', rim: '#f08c2c', hair: '#29282d' } },
    { name: 'Uveon', art: 'divianaswirl', finish: { body: '#38308c', cape: '#2c74dc', stripe: '#f4c41c', visor: '#6c38c4', hair: '#ec2c30', face: '#f1e8f0' } },
    { name: 'Blackjack', art: 'divianacards', finish: { body: '#8c8c90', cape: '#2e2c30', stripe: '#f4d01c', visor: '#8c7470', rim: '#5c3428', hair: '#b83424' } },
    { name: 'Lime', art: 'divianasmoke', finish: { body: '#3c9434', cape: '#34343a', stripe: '#ec6424', visor: '#2c6430', rim: '#e4e8e0', hair: '#b4b8bc' } },
    { name: 'Gundam', art: 'divianabolt', finish: { body: '#2c78d0', cape: '#eceef0', stripe: '#c8302c', visor: '#f04424', rim: '#f0643c', tiara: '#d03428', hair: '#5a6470' } },
  ],
  // --- Crystal Pieces: Dragorex
  kbd3523df: [
    { name: 'OG', finish: { body: '#2c94b4', ruff: '#2c7c94', ridge: '#f0d8dc', brow: '#48bcc8', lid: '#e4f0f4', eye: '#dcc428', snout: '#2a3440', jaw: '#ecf4f6', belly: '#4cb4cc', arm: '#28485c', claw: '#f4f2f0', wing: '#64c8dc' } },
    { name: 'Ignivar', finish: { body: '#a42c18', ruff: '#a4481c', ridge: '#f06424', brow: '#dc5c1c', lid: '#dc3820', eye: '#e0b428', snout: '#a01c18', jaw: '#f4d4a8', belly: metal('#c89438'), arm: '#a42818', claw: '#a86c34', chin: '#ec5424', tooth: '#f4ecdc', wing: '#f0cc2c' } },
    { name: 'EVA', finish: { body: '#6430b4', ruff: '#54289c', ridge: '#c0308c', brow: '#48c84c', lid: '#dc3c2c', eye: '#5ccc6c', snout: '#6c38c0', jaw: '#7c48c8', belly: '#48b85c', arm: '#5c34a4', claw: '#e4a82c', wing: '#4cc490' } },
    { name: 'Gaia', finish: { body: '#4c4238', ruff: '#ece9e4', ridge: '#c4c6cc', brow: metal('#c0902c'), lid: '#a83c24', eye: '#78c838', snout: '#332a26', jaw: '#ecdcc8', belly: metal('#a8a8b0'), arm: '#3a322e', claw: '#f1efec', chin: '#f0cc30', wing: '#e4e6ea' } },
    { name: 'Verdant', finish: { body: '#28a47c', ruff: '#23906c', ridge: '#f08c5c', brow: '#ec7c4c', lid: '#24607c', eye: '#38a88c', snout: '#2cac84', jaw: '#f4a484', belly: '#e8e4a0', claw: '#9c5a34', chin: '#246c8c', tooth: '#ecece0', wing: '#7cd0b4' } },
  ],
  // --- Suited Up Keycaps: Sentinel
  ke3260848: [
    { name: 'Fire Starter', art: 'sentinelfangs', finish: { body: '#f88018', bead: '#f8b850', nub: '#1c5450', eye: '#c08c5c' } },
    { name: 'Incinerated (Variant A)', art: 'sentinelcoals', finish: { body: '#3a383a', jaw: '#7c7a7a', lip: '#a42828', bead: '#8c8a8a', horn: '#a82428', nub: '#3a383a', eye: '#b83c34' } },
    { name: 'Wavecrest (Variant A)', art: 'sentinelwave', finish: { body: { c: ['#ecd8cc', '#ecd4c8', '#54b4a4', '#2c9c90'], mix: 'fade', axis: 'z' }, jaw: '#ecd8cc', lip: '#e4d45c', horn: '#f0e88c', nub: '#ecd8cc', eye: '#8cd84c' } },
    { name: 'Keybento (Variant A)', art: 'sentinelring', finish: { body: '#2f5c8c', mask: '#ec6858', jaw: '#24466c', bead: '#e46458', horn: '#d4dade', eye: '#e8ecee' } },
    { name: 'Chuchu', finish: { body: '#f0d828', horn: '#28262a', nub: '#b4242c', eye: '#2c2820' } },
  ],

  // --- Suited Up Keycaps: Legion
  k74c99b46: [
    { name: 'Fallen Kings', finish: { body: metal('#b4603e'), eye: '#5a2418' } },
    { name: 'Crazed', finish: { body: '#6a1c78', skull: '#a4dc24', eye: '#4c7418' } },
    { name: 'Twilight', finish: { body: clear('#3c7cd0', 0.35), skull: '#eef0f4', eye: '#7c9ccc' } },
    { name: 'Eerie', finish: { body: '#25211f', skull: '#f4501c', eye: '#f8c020' } },
    { name: 'Spectral', finish: { body: clear('#9a9da2', 0.4), skull: '#d4d6d8', eye: '#3c94e0' } },
  ],
  // --- Suited Up Keycaps: Mechakeybuto
  kad9fb34f: [
    { name: 'Keybento', finish: { body: '#28466a', helm: '#2f5a86', gem: '#d86468', horn: '#dc4c44', face: '#f2ece6' } },
    { name: 'Red Friday', finish: { body: '#2c2a30', pod: '#7c2a2c', gem: '#f0d09c', horn: '#f6dca8', cog: '#7c2628', face: '#8a2c34', plate: '#f4d8a0' } },
    { name: 'Synthwave', finish: { body: '#2c1c4c', helm: '#4c3484', pod: { c: ['#5cdce0', '#f8506c'], mix: 'split' }, gem: '#f0e42c', horn: '#f84c68', face: { c: ['#5cd8dc', '#f84c6c'], mix: 'split' }, jaw: { c: ['#f84c6c', '#5cd8dc'], mix: 'split' }, plate: '#f84c6c' } },
    { name: 'Wavecrest', finish: { body: clear('#0f7468', 0.35), gem: '#d8e040', horn: '#efe4dc', face: '#efe4dc', eye: '#2c9c70' } },
    { name: 'Grapeheart', finish: { body: '#7440a8', eye: '#3c1c60', mouth: '#3a1c5c' } },
  ],
  // --- Suited Up Keycaps: Katana Keybuto
  k4f2a8fcc: [
    { name: 'Silicon Slasher', finish: { body: '#25262e', helm: '#6cc4e4', brim: '#dc3454', skull: '#dc3454', face: '#6cc4e4' } },
    { name: 'Hack’d', finish: { body: '#2c2b32', helm: '#4a4955', skull: '#f0eef0', face: '#f05a1c' } },
    { name: 'Sainted', finish: { body: '#b81c2c', helm: '#c42032', brim: '#f47a9c', badge: '#f0709a', skull: '#fbdce4', face: '#f47098' } },
    { name: 'Endless Snow', finish: { body: '#34333a', helm: '#eeedea', brim: '#5cb0e4', skull: '#5cb0e4', face: '#f0efec' } },
    { name: 'Shadow Eye', finish: { body: '#3a3532', helm: '#4c4846', skull: '#efece8', face: '#c41c28' } },
  ],
  // --- Suited Up Keycaps: Maw Keybuto
  kc36f39b: [
    { name: 'Silicon Slasher', finish: { body: '#23242c', helm: '#6cc4e4', eye: '#dc3450', tongue: '#dc3450' } },
    { name: 'Night Terror', finish: { body: '#2a2440', helm: '#4c3c78', eye: '#9cdc4c', tongue: '#ccf01c' } },
    { name: 'Greyblade', finish: { body: '#38343a', helm: '#6a6062', eye: '#dc8c24', tongue: flaked('#d8842c', '#f8c870', 0.3) } },
    { name: 'Endless Snow', finish: { body: '#302f36', helm: '#efeeeb', eye: '#7cc4e8', tongue: '#5ca4d4' } },
    { name: 'Fog Strike', finish: { body: '#2b2b30', helm: '#dcdce0', eye: '#e4202c', tongue: '#d41828' } },
  ],
  // --- DRiiiP Keys: Lil'Zombie
  k893c7c6: [
    { name: 'Carbon', finish: { body: '#59616a', brain: '#f0601c' } },
    { name: 'Jean Biche', art: 'lilzombiegold', finish: { body: flaked('#2c6a5c', '#4c9480', 0.12), brain: metal('#a8682c', '#d09040', 0.12) } },
    { name: 'Zombie', art: 'lilzombieblood', finish: { body: '#9cdcb4', eye: '#e8bc34', tooth: '#d8c468', gum: '#c41c34', brain: '#e07c98', patch: '#c8c0cc', hole: '#c42038' } },
    { name: 'Blinker Fluid', finish: { body: '#84c4e0', tooth: '#f0561c', gum: '#c4380c', brain: '#ec4c18' } },
    { name: 'Zombie royal', art: 'lilzombiebronze', finish: { body: '#2038c0', eye: '#c4d8f0', tooth: '#80b0f0', brain: '#9cc4f4', patch: metal('#a87838'), hole: '#16248c' } },
  ],
  // --- DRiiiP Keys: Ronron
  k2786ed37: [
    { name: 'Putain', finish: { body: '#982028', eye: '#f2efec' } },
    { name: 'Azumaril', art: 'ronronbib', finish: { body: '#2468b8', eye: '#1b1a20', nose: '#1b1a20', ear: '#f0ece4' } },
    { name: 'Deadly nurse', art: 'ronronnurse', finish: { body: '#ec86ac', eye: '#58ccc8', nose: '#dc2c2c', ear: '#e0302c' } },
    { name: 'Toxic', art: 'ronrontoxic', finish: { body: '#5a5868', eye: '#94d028', nose: '#a4d828', ear: '#b4e01c' } },
    { name: 'God', finish: { body: metal('#b4702c', '#d89c48', 0.1), eye: metal('#d8a040') } },
  ],
  // --- DRiiiP Keys: Olive
  k80f52b7b: [
    { name: 'Patoune', finish: { body: '#30363e', ear: '#b4605c', eye: '#d4706c', nose: '#dc7470' } },
    { name: 'Bloodlust (camo)', art: 'olivecamo', finish: { body: '#2e2c30', eye: '#26242a', nose: '#26242a', tongue: '#d42c30' } },
    { name: 'Green goldstone', finish: { body: flaked('#25302b', '#34a868', 0.12), nose: '#64dc34', tongue: '#5cc42c' } },
    { name: 'Deadly Nurse', art: 'olivenurse', finish: { body: '#f08cb0', pupil: '#50c4bc', nose: '#d8241c' } },
    { name: 'Stonks', finish: { pupil: '#1c181a', body: marble('#7c8088', '#9ca0a8', '#6a6e78'), eye: '#c07c34', nose: '#c87434' } },
  ],
  // --- DRiiiP Keys: Lil'F***
  ke0b28bf2: [
    { name: 'Hero', finish: { body: '#1c7a30', tooth: '#90e8e0', hand: metal('#dc8430', '#f8c078', 0.2) } },
    { name: 'First multishot', finish: { body: flaked('#28282c', '#48b45c', 0.06), tooth: '#40cc34', hand: '#44cc38' } },
    { name: 'Cherry Top', finish: { body: '#4c4d55', top: '#8c1c30', eye: '#d8cc78', tooth: '#dcd078', hand: '#901c34' } },
    { name: 'Goldstone', finish: { body: flaked('#26242a', '#d8a820', 0.3), tooth: '#d8c020', hand: '#f8c81c' } },
    { name: 'Blinker Fluid', finish: { body: '#8cb8cc', eye: '#e8d8b4', tooth: '#e84818', hand: '#ec4418' } },
  ],
  // --- DRiiiP Keys: Lil'Mutant
  k36b66abf: [
    { name: 'Jean Biche', finish: { body: flaked('#2f6e60', '#50947f', 0.1), patch: '#a8682c', tongue: '#a8642c', cheek: '#a8682c' } },
    { name: 'Amethyst', finish: { body: flaked('#5c2070', '#c040b0', 0.16), hood: flaked('#36303c', '#7c3c80', 0.08), patch: '#8c80dc', tongue: '#8c84dc', cheek: '#8c80dc' } },
    { name: 'Toxic Light', art: 'mutantblots', finish: { body: '#a8e034', hood: '#332f34', eye: '#1c1a1e', tooth: '#a8e034', tongue: '#2a282c', cheek: '#2a282c' } },
    { name: 'Racing Red', finish: { body: flaked('#b8202a', '#e04c48', 0.08), tongue: '#a01824' } },
    { name: 'Highvocado', finish: { body: '#28a848', patch: '#8c7cd8', eye: '#8c1c28', tooth: '#7cc890', cheek: '#8074cc' } },
  ],
  // --- Black Mage Caps: Mana Toad V2: Retired
  k5d55ecf4: [
    { name: 'OG Mana Toad', finish: { body: '#1c8c3c', palate: '#7c6844', tongue: '#f48cb0', belly: '#f0dca4', gem: clear('#1c50a8', 0.4) } },
    { name: 'Lamia', finish: { body: '#ec1c84', tongue: '#2c94b4', eye: '#ec3c94', gem: clear('#3c4c9c', 0.4) } },
    { name: 'Holy', finish: { body: '#efeeee', tongue: metal('#b09028'), belly: metal('#a88828'), eye: '#dcd840', gem: metal('#a4882c') } },
    { name: 'The Great Ice Drake', finish: { body: marble('#d4f0f4', '#a8e0ec', '#eaf6f6'), palate: '#78c4e4', tongue: '#2c94e0', belly: '#d4ecf8', gem: clear('#1c40b0', 0.4) } },
    { name: 'Fire Wyrm', finish: { body: '#c41c44', tongue: '#f8dc64', belly: '#f8f4e8', eye: '#e0a838', gem: clear('#7c1430', 0.4) } },
  ],
  // --- Black Mage Caps: Mage Blank
  k7bc2ab4: [
    { name: 'Sleep', art: 'magesleep', finish: { body: '#1c3ca4' } },
    { name: 'Berserk', art: 'mageberserk', finish: { body: '#f05c14' } },
    { name: 'Haste', art: 'magehaste', finish: { body: metal('#a8702c', '#f0c060', 0.3) } },
    { name: 'Amethyst Dreams', art: 'mageamethyst', finish: { body: marble('#8c4cd0', '#a878e0', '#6c2cb0') } },
    { name: 'The Beauty in Failure', art: 'magepetal', finish: { body: marble('#e4ac9c', '#dc9c8c', '#ecbcac') } },
  ],

  // --- Black Mage Caps: GOBLIN
  kad3a4962: [
    { name: 'Green Tongue', finish: { body: '#6c9c78', hat: '#8c6054', eye: { c: '#3c3028', flake: '#d8a050', density: 0.3 }, mouth: '#34503c', tongue: { c: '#1c4430', flake: '#48905c', density: 0.3 } } },
    { name: 'Soulless', finish: { body: '#d8d4dc', hat: '#50289c', eye: '#28242c', mouth: '#6c6874', tongue: '#44309c' } },
    { name: 'Ahriman', finish: { body: '#f4a818', hat: '#e4dcdc', eye: '#b01420', mouth: '#5c3890', tongue: '#e42c18' } },
    { name: 'MM10 - Hydra', finish: { body: '#6cc8c0', hat: '#f4d4c4', eye: { c: '#a8a0a8', flake: '#f0f0f4', density: 0.35 }, mouth: '#c4a8a8', tongue: { c: '#8c5430', metal: true } } },
    { name: 'Toxic', finish: { body: '#a878c8', hat: '#30c468', eye: '#a81820', mouth: { c: '#4c5430', flake: '#8c9848', density: 0.3 }, tongue: { c: '#d04cb4', flake: '#f090e0', density: 0.25 } } },
    { name: 'Goblin Attack Force', finish: { body: '#9caa34', hat: '#c4501f', eye: { c: '#3c2470', flake: '#8c6cc8', density: 0.25 }, mouth: '#5c6620', tongue: '#c4d0de' } },
  ],
  // --- Black Mage Caps: Mana Toad V3
  k79eb0f34: [
    { name: 'OG Mana Toad', finish: { body: '#1c8848', belly: '#fcecc8', crystal: clear('#2c88b8', 0.5), tongue: '#f49cac', eye: '#f4e02c', mouth: { c: '#14402c', matte: true } } },
    { name: 'Green Dragon', finish: { body: { c: '#0c6c50', flake: '#38a47c', density: 0.2 }, belly: '#fce8b8', crystal: clear('#b424c0', 0.4), tongue: '#e41c20', eye: '#eca428', mouth: { c: '#0c2c24', matte: true } } },
    { name: 'Mr. Meeseeks', finish: { body: '#5cb4d4', crystal: '#f45c1c', tongue: '#e02424', eye: '#241c1c', pupil: '#17151a', mouth: { c: '#24485c', matte: true } } },
    { name: 'Crimson Drake', finish: { body: { c: '#b41c3c', flake: '#e0506c', density: 0.2 }, belly: '#fcf6ec', crystal: clear('#d02440', 0.4), tongue: '#f0303c', eye: '#c8b070', mouth: { c: '#440c18', matte: true } } },
    { name: 'Emerald Bracers', finish: { body: metal('#c47444', '#f0b080', 0.2), belly: clear('#147848', 0.4), crystal: clear('#18a058', 0.5), tongue: '#241c1c', eye: '#8c8430', pupil: '#4c4420', mouth: { c: '#2c1814', matte: true } } },
  ],
  // --- Black Mage Caps: Gateway: Apothecary Caps Collaboration
  k9dd814a0: [
    { name: '20 Minute Adventure', art: 'gatewaylime', finish: { body: { c: '#5c5054', flake: '#8c7c80', density: 0.3 }, stone: '#b4e020', pane: '#4c8c38' } },
    { name: 'Hidden Elderglass', finish: { body: { c: ['#5c4838', '#a08058', '#4c4040', '#b89864'], mix: 'marble', scale: 2, metal: true }, stone: metal('#d09858', '#f4c890', 0.2), pane: { c: ['#0c4448', '#0c605c', '#103438'], mix: 'marble', flake: '#3cb8a8', density: 0.12 } } },
    { name: 'Blue Alert Bliss', art: 'gatewaybliss', finish: { body: '#d4c4b8', stone: '#f0ece8', pane: '#3c84d8' } },
    { name: 'THE GATES', art: 'gatewayrainbow', finish: { body: { c: '#2c2080', flake: '#5c50c0', density: 0.25 }, stone: '#d0c8e0', pane: '#dc2030' } },
    { name: 'MM11 - Gilded Folly', art: 'gatewaygold', finish: { body: metal('#c49c3c', '#e8c870', 0.15), stone: '#f0ece8', pane: '#ece4dc' } },
  ],
  // --- BrewCaps: Regular Hands
  kabf9b965: [
    { name: 'HydroHands', finish: { body: '#2844b8', brow: '#ece8e4', eye: '#e8e4e0', tooth: '#f0ece8', gap: '#101c54' } },
    { name: 'Minneapolis Meetup 2019', finish: { body: '#5028a0', brow: '#d8d838', eye: '#b8b438', tooth: '#d8d438', gap: '#20103c' } },
    { name: 'Not Terminal But Close Enough', finish: { body: '#5cc82c', brow: '#38383c', eye: '#30342c', tooth: '#3c3c40', gap: '#184010' } },
    { name: 'Lost to War', finish: { body: '#9c2020', brow: '#d08c20', eye: '#c08020', tooth: '#c88820', gap: '#3c0c0c' } },
    { name: 'Carbon', finish: { body: '#3c3e46', brow: '#f07c24', eye: '#e88028', tooth: '#f08028', gap: '#141418' } },
  ],
  // --- BrewCaps: Eternity
  k991eb485: [
    { name: 'Gravestone Grey', finish: { body: '#7c8488', socket: '#3c4044' } },
    { name: 'Ashen One', finish: { body: metal('#a8a09c'), bone: metal('#c0b8b4'), coral: metal('#b0a8a4'), floor: '#e4301c', socket: '#381814' } },
    { name: 'Rain Water', finish: { body: '#2c50c8', socket: '#10206c' } },
    { name: 'Divinity', finish: { body: { c: '#4c90d4', flake: '#8cc4f0', density: 0.2 }, bone: { c: '#a08c38', flake: '#dcc46c', density: 0.3 }, floor: '#24408c', socket: '#38301c' } },
    { name: 'Ectoplasm', finish: { body: '#34343a', bone: '#3cc474', coral: '#4c4a50', socket: '#0c2c1c' } },
  ],
  // --- BrewCaps: Party Gnomes v1
  k1fa6cc48: [
    { name: 'Glow in The Bark', finish: { body: '#3a54c0', rim: '#4864cc', floor: '#1c2c80', gnome: '#f09050', gap: '#141c54' } },
    { name: 'Gamecube 1/1', finish: { body: clear('#f45c18', 0.5), rim: clear('#f47c30', 0.4), floor: '#e85828', gnome: '#f0e024', gap: '#a02c0c' } },
    { name: 'Deep Forest Democracy', finish: { body: '#c07c4c', groove: '#2c1c18', rim: '#e8a870', floor: '#8c4c30', gnome: '#1c9478', second: '#a42c44', third: '#c8bcd0', gap: '#20140f' } },
    { name: 'Cookies and Cream', finish: { body: '#eceee6', floor: '#c4c8c0', gnome: '#2c3034', gap: '#707468' } },
    { name: 'Candy Cursed', finish: { body: '#a884e4', floor: '#8c68d0', gnome: '#f4a4dc', gap: '#5c3ca0' } },
  ],
  // --- BrewCaps: Party Gnomes v2
  k86af9df2: [
    { name: 'OG', finish: { body: '#7c5028', stair: '#dcb878', floor: '#54381c', gnome: '#d86c80', second: '#2c8c6c', third: '#3c78c8', hat: '#d86c80', gap: '#2c1a0c' } },
    { name: '10 Below', finish: { body: clear('#2c78d0', 0.4), stair: '#c0d8f0', floor: '#7cb0e8', gnome: '#ecf2f8', gap: '#12408c' } },
    { name: 'Carbon', finish: { body: '#3c3c40', stair: '#e88844', floor: '#e08040', gnome: '#f49c60', gap: '#141416' } },
    { name: 'Tokyo Nights', finish: { body: '#38383e', stair: '#802c88', window: '#a04ca8', floor: '#5c3864', gnome: '#8ce0cc', gap: '#141418' } },
    { name: 'Analog Dreams', finish: { body: '#e4dcd4', stair: '#6ce4cc', window: '#dc98dc', floor: '#80e4d4', gnome: '#7448b8', hat: '#f0a0dc', gap: '#a89c94' } },
  ],
  // --- BrewCaps: BrewOgres
  k8a020385: [
    { name: 'Amber', finish: { body: { c: ['#e0a020', '#d89418', '#5c2c10', '#e8b030'], mix: 'marble', scale: 1.1, clear: 0.5 }, jaw: clear('#e8d078', 0.6), nose: clear('#d8a43c', 0.6), ear: clear('#eca828', 0.6), hollow: { c: '#cc861e', matte: true } } },
    { name: 'White Geode', finish: { body: { c: ['#e4e0e4', '#d4e8e0', '#ecdce4'], mix: 'marble', clear: 0.6, flake: '#a0f0d0', density: 0.16 }, jaw: { c: '#c4ccdc', clear: 0.7, flake: '#80e8d0', density: 0.15 }, hollow: { c: '#ccd2d8', matte: true } } },
    { name: 'Pink Geode', finish: { body: { c: ['#e868b8', '#f08cc8', '#d450a8'], mix: 'marble', clear: 0.5, flake: '#f8e0a0', density: 0.2 }, hollow: { c: '#d45cac', matte: true } } },
    { name: 'King of Fools 1/1', finish: { body: { c: ['#5c3818', '#a8782c', '#3c2414', '#c89840'], mix: 'marble', scale: 1.2, metal: true }, jaw: { c: ['#6c4820', '#8c6428', '#64707c'], mix: 'marble', clear: 0.4 }, nose: clear('#d8d0c4', 0.6), ear: clear('#c4d0e0', 0.6), hollow: { c: '#80582a', matte: true } } },
    { name: 'Stargazer', finish: { body: { c: '#9c9420', clear: 0.4, flake: '#f0e890', density: 0.2 }, jaw: { c: ['#6c6888', '#7c7440'], mix: 'fade', axis: 'z', clear: 0.5, flake: '#e8d8a0', density: 0.12 }, nose: clear('#9c9468', 0.6), ear: clear('#a89c50', 0.6), hollow: { c: '#8c841c', matte: true } } },
  ],
  // --- Hot Keys Project: Berserker V2
  k30fc304e: [
    { name: 'Flash', finish: { body: '#606068', crest: '#f0e02c', eye: '#58e03c', mouth: '#e6d626', disc: '#ead828', base: clear('#ecdcbc', 0.5) } },
    { name: 'White & Blue', finish: { body: '#dce4ec', crest: '#2878e0', eye: '#2464c8', mouth: '#2c7ce0', base: clear('#a8bccc', 0.4) } },
    { name: 'Retro', finish: { body: '#28b4a4', crest: '#f46420', eye: '#e8542c', face: '#d8d4dc', mouth: '#5030a0', disc: '#4c2c98', panel: '#5030a0', base: clear('#dcd0e4', 0.4) } },
    { name: 'Luxe', finish: { body: '#2c4498', crest: metal('#d09c3c'), eye: '#38cc70', mouth: metal('#c8943c') } },
    { name: 'Maroon', finish: { body: clear('#b01c24', 0.3), eye: '#98e05c' } },
  ],
  // --- Hot Keys Project: Specter Crosseyes XX
  k9f124a29: [
    { name: 'Neon Orange', finish: { body: '#ff8020', horn: '#3c9ca8', mask: '#ff8824', rim: '#3c90a0', lens: '#f0b8cc', cross: '#f0389c', ring: '#2c8498', plug: '#fc8418', can: '#5c3890' } },
    { name: 'Black Orange', finish: { body: '#38424c', mask: '#2c3038', rim: '#fc7010', lens: metal('#b8c4d0'), cross: '#fc7c14', ring: '#fc6810', plug: '#2c2c30', can: '#fc6c18' } },
    { name: 'Green/Gray', finish: { body: '#84d828', horn: '#3c4048', mask: '#444850', rim: '#7cd428', lens: '#a0d8c8', cross: '#44c0b4', ring: '#7cd424', plug: '#444850', can: '#80d828' } },
    { name: 'Pink Blue', finish: { body: '#f4a0cc', mask: '#30a4d4', rim: '#f490c0', lens: '#d8c8e4', cross: '#34b0dc', ring: '#f490bc', plug: '#f8d81c', can: '#38a8dc' } },
    { name: 'Gray / Purple / Yellow', finish: { body: '#606c74', horn: { c: ['#7c2ca8', '#f0d024'], mix: 'split' }, mask: '#a49cac', rim: '#2c2a30', lens: '#a8b4b8', cross: { c: ['#ecd81c', '#7c24a8'], mix: 'split' }, ring: '#34302e', plug: '#f0542c', can: { c: ['#7c28a8', '#f0d420'], mix: 'split' } } },
  ],

  // --- Hot Keys Project: Diesel
  k9193e010: [
    { name: 'Pilot', finish: { body: '#ee3c26', crest: '#f1efec', hair: '#8a8890', face: '#62626e', beard: '#f1efec', eye: '#ec2008', gap: '#5a1a18' } },
    { name: 'Off White', finish: { body: '#f0e6d0', hair: '#8a949c', face: '#8a949e', beard: '#76808a', eye: '#1c94ee', gap: '#3a3634' } },
    { name: 'Woodland', finish: { body: '#12806a', crest: '#e8c890', hair: '#c07c74', face: '#96544c', beard: '#e4c08a', eye: '#e81c0c', gap: '#1c2a28' } },
    { name: 'Saturn', finish: { body: '#8c6238', helmet: '#e2442e', crest: '#74727a', hair: '#84828a', face: '#c4ae88', beard: '#e0402a', eye: '#1c96f8', gap: '#3a2618' } },
    { name: 'Outerspace', finish: { body: '#1c5478', helmet: '#7fb6c6', hair: '#f0745e', face: '#ee6450', beard: '#dc4a38', eye: '#127e80', gap: '#12283a' } },
  ],
  // --- Hot Keys Project: Hannya
  k8d18fd68: [
    { name: 'Dark Shadow', finish: { body: '#2e3a48', mask: '#d41e2c', horn: metal('#c49a3a'), eye: '#7e8c9c', pupil: '#c02430', tusk: WHITE } },
    { name: 'Purple / Green', finish: { body: '#5a2896', mask: '#c0d41c', horn: '#26d850', eye: '#8c9490', pupil: '#b03038', tusk: '#26d850' } },
    { name: 'White Pearl', finish: { body: flaked('#d2d2d0', '#ffffff', 0.12), mask: '#1e5cc8', horn: metal('#a8acb4'), emblem: '#dcdee2', eye: '#f0209a', mark: '#c8ccd2', tusk: '#d4d6da' } },
    { name: 'Pink Blue', finish: { body: '#12b0dc', mask: '#e87cba', horn: '#f8d414', emblem: '#1cb0d8', eye: '#7cb4d4', tusk: '#1cb0d8' } },
    { name: 'Pale', finish: { body: '#8e8e9c', mask: '#f4f2f4', horn: '#b41c2c', emblem: '#96969e', eye: '#941822', pupil: '#1a1214', mark: '#e4303c', tusk: '#e4303c' } },
  ],
  // --- Hot Keys Project: Pharaoh
  kb598d4a1: [
    { name: 'Blue/Purple', finish: { body: '#58bcea', face: '#a4a6ae', eye: '#f4301e', wing: '#5a2a8c', jewel: { c: '#d838f0', clear: 0.4 }, gap: '#3a86b8' } },
    { name: 'Obsidian', finish: { body: '#5a7494', eye: '#c42430', wing: metal('#d0a836'), band: '#dc2a2e', jewel: { c: '#f03228', clear: 0.3 }, gap: '#36485e' } },
    { name: 'Red Sun', finish: { body: { c: '#dc1a26', clear: 0.25 }, eye: '#f0a01e', wing: { c: '#f2a41e', clear: 0.25 }, beard: '#e83a1c', band: '#dc1a26', jewel: { c: '#f4dc1c', clear: 0.35 }, gap: '#94101c' } },
    { name: 'Silver', finish: { body: { c: '#b4b6ba', metal: true, flake: '#ffffff', density: 0.05 }, eye: '#1c7050', wing: { c: '#38d83c', clear: 0.3 }, band: { c: '#38d83c', clear: 0.3 }, gap: '#5c5e64' } },
    { name: 'Golden', finish: { body: metal('#ecc054'), eye: '#2a1c18', wing: metal('#1e64c0'), beard: metal('#ecc054'), jewel: { c: '#1a6ca8', clear: 0.35 }, gap: '#7a5618' } },
  ],
  // --- Lividity: Biine
  kf4d65c7a: [
    { name: 'Pumpkiin', art: 'biinepumpkin', finish: { body: '#f08410', horn: '#30d848', gap: '#2c1a12', eye: '#f8dc1c', spot: '#e8780e' } },
    { name: 'R2Biine2', art: 'biinedroid', finish: { body: '#f0ede2', horn: '#3c3a3c', gap: '#1c3c94', eye: '#26262a', spot: '#f0ede2' } },
    { name: 'Waavy', art: 'biinewave', finish: { body: '#3e3c94', horn: { c: ['#f03c8c', '#f8b8d0', '#e82c80'], mix: 'marble', scale: 1.6 }, gap: '#3cc0b4', eye: '#f05a9c', spot: '#48ccbc' } },
    { name: 'Euphoria', art: 'biinetears', finish: { body: { c: ['#5a2894', '#8c48b8', '#c88cd4', '#dcacdc'], mix: 'fade', axis: 'z' }, horn: '#c890d0', gap: '#b064c0', eye: '#f1efec', spot: '#221c24' } },
    { name: 'Snow Tiger', art: 'biinetiger', finish: { body: '#c2c8c4', horn: '#f1efea', gap: '#3a3e3e', eye: '#eceae4', spot: '#201f22' } },
  ],
  // --- Lividity: Gouge
  kdda36d8b: [
    { name: 'Search Party', finish: { body: { c: '#6a3c96', flake: '#c8a8e4', density: 0.1 }, rope: '#f1efea', rim: '#ece6f0', sucker: '#189078', slit: '#1c7a70', socket: '#22102e' } },
    { name: 'Infinum', art: 'gougepink', finish: { body: { c: ['#5a4a9c', '#3f86a4', '#58b4b8', '#5cb4bc'], mix: 'marble', scale: 0.9 }, rope: '#6cc4c4', rim: '#5cb0b8', sucker: '#f04858', slit: '#28506e', socket: '#1c3448' } },
    { name: 'Face to Face', art: 'gougeink', finish: { body: '#f0f0f0', rope: '#26262a', rim: '#f0f0f0', sucker: '#232327', slit: '#1d1c20', socket: '#77777d' } },
    { name: 'Bloom', finish: { body: { c: ['#d8202c', '#e85058', '#f4b4b4', '#e23c44'], mix: 'marble', scale: 1.1 }, rope: '#ece8cc', rim: '#f6ecea', sucker: '#c41420', slit: '#9c141c', socket: '#8c1420' } },
    { name: 'Eternal', finish: { body: '#4a2c9c', rope: '#a48ce0', rim: '#6446b8', sucker: '#e4e4ee', slit: '#cfc4f0', socket: '#1e1246' } },
  ],
  // --- Lividity: Gramps
  k1c90c6f7: [
    { name: 'Pygmy', finish: { body: '#a48ccc', pit: { c: '#4c3a78', matte: true }, sucker: '#42dc48', tentacle: '#2050c4' } },
    { name: 'Arigato', finish: { body: { c: ['#4c4a48', '#6e6c68', '#8c8a84'], mix: 'marble', flake: '#d0ccc4', density: 0.04 }, pit: { c: '#2c2a2c', matte: true }, sucker: '#dc241c', tentacle: '#f4c410' } },
    { name: 'Takk', finish: { body: '#c4c2bc', pit: { c: '#6c6a66', matte: true }, sucker: '#202022', tentacle: '#107a50', jowl: '#4ce04c' } },
    { name: 'Bad Boys', art: 'grampsblood', finish: { body: '#2cb0a4', pit: { c: '#14585a', matte: true }, sucker: '#a478d4', tentacle: '#f42c94' } },
    { name: 'Invazion', finish: { body: '#6c8cc0', pit: { c: '#2a3a6a', matte: true }, sucker: '#28bcaa', tentacle: '#b42420', jowl: '#4a2c9c' } },
  ],
  // --- Lividity: Mute
  k2862a483: [
    { name: 'Envious', finish: { body: '#3c3e4a', mask: '#0e9478', eye: '#18a084', scar: '#189478', hole: '#0a4c40', socket: '#1e1f26' } },
    { name: 'Blues Lagoon', art: 'mutelagoon', finish: { body: '#109474', mask: '#30323e', eye: '#5a9cdc', scar: '#6cacec', hole: '#141419', socket: '#142c2a' } },
    { name: 'SUPREME', finish: { body: '#74787e', mask: '#d6352c', eye: '#c6cacc', scar: '#bcc2c8', hole: '#6c1614', socket: '#24262c' } },
    { name: 'Sizzurp Overdose', art: 'mutesizzurp', finish: { body: '#f0eeec', mask: '#2c2d36', eye: '#8a68cc', scar: '#9a7cd8', hole: '#121216', socket: '#4c3a70' } },
    { name: 'Hyper Silence', finish: { body: '#a2a4aa', mask: '#41279a', eye: '#1c88b4', scar: '#1c8cb8', hole: '#1c1050', socket: '#262830' } },
  ],
  // --- Lividity: Parasyte
  k61703ed8: [
    { name: 'Arigato', finish: { body: '#45413f', skull: { c: '#5c5a5a', flake: '#c8c6c4', density: 0.2 }, cross: '#e02a20', tongue: '#f4c41c', pit: '#1c1a1c' } },
    { name: 'Takk', finish: { body: '#c0bcb2', skull: { c: '#b0aea8', flake: '#eeece8', density: 0.15 }, cross: '#1f1f21', tooth: '#58e444', tongue: '#0f8450', pit: '#5e5c58' } },
    { name: 'Oasis', finish: { body: '#4c3432', cross: '#f0e8cc', tongue: '#5ca4e0', pit: '#1e1414' } },
    { name: 'Bad Boys', art: 'parasyteblood', finish: { body: '#24b4a4', cross: '#a47cd8', tongue: '#f42c94', pit: '#12605e' } },
    { name: 'Invazion', art: 'parasytestain', finish: { body: '#6c88c0', cross: '#20bca4', tongue: '#c02424', pit: '#26386a' } },
  ],
  // --- trmk: Osas
  k341acd91: [
    { name: 'HFO', art: 'osashfo', finish: { body: '#4c3890', beard: '#2cb89c', face: '#dcecf2', eye: '#58c8b0', tuft: '#2c2a3c' } },
    { name: 'Arthur', art: 'osasclown', finish: { body: '#f0eee6', beard: '#1c8a3a', face: '#f4f2ee', eye: '#cfe4dc', lip: '#cc1c24', tuft: '#f07028' } },
    { name: 'Na’vi', art: 'osasstripes', finish: { body: '#1c4c90', beard: { c: ['#6c94c8', '#8cacd8'], mix: 'spots' }, face: '#48b0e4', eye: '#d8dc28', lip: '#94749c', tuft: '#94689c' } },
    { name: 'The Puppet', art: 'osaspuppet', finish: { body: '#2a2a2c', face: '#f4f2f0', eye: '#d42430', lip: '#d42428', tuft: '#dc2c30' } },
    { name: 'Betula Paranoia', art: 'osasbirch', finish: { body: '#f0eee8', beard: '#ece0c4', face: '#285470', eye: '#f6f2e6', tuft: '#f2ece0' } },
  ],
  // --- trmk: Kapybara
  k25e1cc07: [
    { name: 'Brown (OG)', finish: { body: '#ae8a70', snout: '#96605a', eye: '#17151a', paw: '#b4907a', nostril: '#3c2020' } },
    { name: 'Toxin', art: 'kapylip', finish: { body: '#b8b6a2', snout: '#46484e', eye: '#4cc438', ear: '#c0beb0', paw: '#46484e', nostril: '#141416' } },
    { name: 'Zesty', finish: { body: '#f0bc18', snout: '#ece4d0', eye: '#f4405c', belly: '#ff5686', paw: '#f0dca8', nostril: '#94643c' } },
    { name: 'Penguin', finish: { body: '#e8ecf0', snout: '#26282e', eye: '#17171c', ear: '#d4dae2', belly: '#ff9630', paw: '#2c2e36', nostril: '#0c0c10' } },
    { name: 'Plump', art: 'kapyclaws', finish: { body: '#302c50', snout: '#f4dc18', eye: '#f4d824', ear: '#6cdcaa', nostril: '#3a3010' } },
  ],

  // --- Gothcaps: Hellblank
  ke1a7e62f: [
    { name: 'Future Funk', seed: 3, finish: { body: { c: ['#e060bc', '#3c94ec', '#e868b8', '#3c94ec'], mix: 'marble', scale: 1.2 } } },
    { name: 'Crimson Dawn', finish: { body: '#686264', top: flaked('#3a3234', '#5c5254', 0.12), band: '#fc3c50' } },
    { name: 'Carbon Dust', finish: { body: '#4c4844', top: '#dce8e2', band: '#d8843c' } },
    { name: 'Cult Cake', art: 'hellblankheart', finish: { body: '#4c484e', top: flaked('#26222a', '#c8c4cc', 0.05) } },
    { name: 'Syntax - Error', art: 'hellblankwindow', finish: { body: '#d8d0c8' } },
  ],
  
  // --- Gothcaps: Hellbound Mason
  k4eee8315: [
    { name: 'Silver Spring', finish: { body: '#2a2830', top: { c: ['#0c6c6c', '#14448c', '#0c7c5c'], mix: 'marble', flake: '#3ce0a0', density: 0.25 }, seal: '#e4f0ec', glass: '#74a8ac' } },
    { name: 'Belial', finish: { body: '#ece8de', seal: '#dc3024', glass: '#f4dcd0' } },
    { name: 'Gorefiend (UV Reactive)', finish: { body: '#34363c', top: flaked('#2c2e34', '#a0a8a8', 0.06), seal: '#54d458', glass: '#94bca0' } },
    { name: 'Pink Eyed Starburst', finish: { body: '#ccccc4', top: { c: '#8c9494', flake: '#e8b4d4', density: 0.3 }, seal: '#34303a', glass: '#f47cb8' } },
    { name: 'Original Sin', finish: { body: { ...flaked('#b43474', '#e88cc4', 0.12) }, top: flaked('#b464a4', '#a8e0d8', 0.22), seal: '#e4b8dc', glass: '#c884bc' } },
  ],
  
  // --- Gothcaps: Sunken Lucifer
  k8ffcc585: [
    { name: 'Beige Bandit', finish: { body: '#b8ae92', seal: '#1e1c24' } },
    { name: 'Tiffany\'s Epiphany', finish: { body: '#18b4c4', top: '#2cc4d0', seal: '#d8f0f0' } },
    { name: 'Galactic Tempest (glow in the dark)', seed: 5, finish: { body: { c: ['#1c1824', '#a04cb0', '#1c1824', '#5c4cb8'], mix: 'marble', scale: 1.6, flake: '#c890e0', density: 0.12 }, top: { c: ['#1c1c2c', '#4c64c8', '#8c50a8', '#1c1c2c'], mix: 'marble', scale: 1.8, flake: '#8cb0f4', density: 0.2 }, seal: '#f4a838' } },
    { name: 'Alter Boy', finish: { body: '#2c2e3a', top: '#1e2028', seal: '#c8d8ec' } },
    { name: 'Annihilation (uv reactive)', seed: 2, finish: { body: { c: ['#d8a8a0', '#c89890'], mix: 'marble', flake: '#c8d048', density: 0.12 }, top: { c: ['#ec2c7c', '#f05c3c', '#d024a0', '#e8a02c'], mix: 'marble', scale: 2, flake: '#b8e048', density: 0.18 }, seal: '#f4eef0' } },
  ],
  
  // --- Gothcaps: Sunken Ankh
  k42e0a779: [
    { name: 'Life Giver', finish: { body: '#e8408c', top: flaked('#f45c9c', '#fcd0e4', 0.05), seal: '#1e1a22' } },
    { name: 'Pharaoh’s Folly', finish: { body: metal('#a89c64', '#dcd498', 0.14), top: flaked('#bcb070', '#ece4ac', 0.2), seal: '#343a48' } },
    { name: 'Silver Spring', seed: 3, finish: { body: '#34303a', top: { c: ['#1458b0', '#127498', '#1c44a0'], mix: 'marble', scale: 2, flake: '#5cec70', density: 0.36 }, seal: '#d0d4d0' } },
    { name: 'Hemostasis', seed: 4, finish: { body: { c: ['#a81c20', '#841418', '#b82828'], mix: 'marble' }, top: { c: ['#bc2430', '#a81c28', '#c82c38'], mix: 'marble', scale: 3, flake: '#5c1018', density: 0.12 }, seal: '#1c1216' } },
    { name: 'Tiffany\'s Epiphany', finish: { body: '#1cc0d0', top: '#3cccd8', seal: '#dcecf0' } },
  ],

  // --- KeyKollectiv: Snackeys Fruit Reboot
  kc7550059: [
    { name: 'Watermelon', art: 'snackeysmelon', finish: { body: fade('z', '#10b496', '#14bc9c', '#58d4bc'), flesh: '#d83c84' } },
    { name: 'Coconut', art: 'snackeyscoconut', finish: { body: '#8c5424', flesh: '#e4e4f0' } },
    { name: 'Banana', art: 'snackeysbanana', finish: { body: '#ecd80c', flesh: '#ece0b0' } },
    { name: 'Dragonfruit', art: 'snackeysdragon', finish: { body: '#cc1c3c', flesh: '#d8b8c4' } },
    { name: 'Sour Grape', art: 'snackeysgrape', finish: { body: '#8420b0', flesh: '#8c84a4' } },
  ],

  // --- WildKeyCaps: RANDAL V2
  k7a520212: [
    { name: 'BARYON', art: 'randalbaryon', finish: { body: '#dc2030', nose: '#201c24', beast: '#f0d8d4', hair: '#f4b810', band: '#26222a', skin: '#f4e4d0', eye: '#d8d4d4' } },
    { name: 'JOKER', art: 'randaljoker', finish: { body: '#2c48b0', nose: '#d02034', beast: '#5cd824', hair: '#68d820', band: '#b41c34', skin: '#eef0f4', eye: '#d8d8dc' } },
    { name: 'EGYPT', finish: { body: '#2a2628', nose: '#f0a014', beast: '#d83444', hair: '#f4a010', band: '#e88808', skin: '#302c32', eye: '#4c4650' } },
    { name: 'SHIRO', art: 'randalshiro', finish: { body: '#dcd8d0', nose: '#2a282c', hair: '#dcd8d0', band: '#2c2a30', skin: '#e8e4dc', eye: '#201e22', beard: '#34323a' } },
    { name: 'LUMUT', finish: { body: '#1c6444', nose: '#48c878', beast: '#e8e4d4', hair: '#4cc890', band: '#1c7468', skin: '#ece8d4', eye: '#1c5040' } },
  ],
  
  // --- WildKeyCaps: RANDAL RAGE
  kb77854d1: [
    { name: 'CHICAGO', finish: { body: '#a4dce4', nose: '#d8202c', beast: '#e8f0f0', hair: '#dc2024', band: '#dcdce4', skin: '#f0eeee', eye: '#b4d8dc', lip: '#f0eeee' } },
    { name: 'EARTH', finish: { body: '#145468', nose: '#b45c28', beast: '#ece0d0', hair: '#a8561c', band: '#f0c8a4', skin: '#f0c49c', eye: '#145468', lip: '#f4d0b0' } },
    { name: 'GMK MICTLAN', art: 'randalmictlan', finish: { body: '#24222a', nose: '#ec6c94', beast: '#d8343c', hair: '#6c50b4', band: '#ec6c94', skin: '#e8ecf0', eye: '#d8c02c', beard: '#2c9cdc', teeth: '#d8482c', lip: '#eceef0' } },
    { name: 'VAPORWAVE', finish: { body: '#c4a0e4', nose: '#48c8d0', beast: '#e87cc4', hair: '#6c3ca4', band: '#5cc8dc', skin: '#ece4f0', eye: '#e05cb0', lip: '#ecdcec' } },
    { name: 'ZOOTED', finish: { body: '#5cA878', nose: '#5c3c84', beast: '#7c4c94', hair: '#b8ecb8', band: '#6c4c94', skin: '#a4e0a4', eye: '#c03c3c', teeth: '#ecf0e4', lip: '#c4f0c0' } },
  ],
  
  // --- WildKeyCaps: RANADAL
  k25247e7c: [
    { name: 'GMK AGENT 01', finish: { body: '#24262e', nose: '#5cd4d0', beast: '#a82430', hair: '#a41c28', band: '#74d8dc', skull: '#f0eeec' } },
    { name: 'DREAMS', art: 'ranadalstars', finish: { body: '#38c4bc', nose: '#ecd890', beast: '#7434a0', hair: '#f0b0c8', band: '#8434a4', skull: '#f0eae0', socket: '#c8bcb8' } },
    { name: 'NO FACE', art: 'ranadaltears', finish: { body: '#262830', nose: '#8060b0', beast: '#7048a8', hair: '#d8dcec', band: '#7850ac', skull: '#eceef0' } },
    { name: 'TSUNA', finish: { body: '#d0c0a0', nose: '#d4242c', beast: '#c42830', hair: '#d0242c', band: '#e8e0d8', skull: '#f0ece4' } },
    { name: 'GMK MICTLAN', art: 'ranadalmictlan', finish: { body: '#26242c', nose: '#ec6c94', beast: '#d83c3c', hair: '#2c8cd8', band: '#ec7c34', skull: '#dcecf4', socket: '#1c1a22' } },
  ],
  
  // --- WildKeyCaps: RANDAL V1
  ke35b53a8: [
    { name: 'CARBON', art: 'randaltears', finish: { body: '#2a282c', nose: '#ec3424', beast: '#e03024', hair: '#8c888a', band: '#f04c24', skin: '#f0e8d8', eye: '#1e1a1c' } },
    { name: 'LIVION', finish: { body: '#32343e', nose: '#9ca4b4', beast: '#f0b01c', hair: '#a0a8b8', band: '#54bcec', skin: '#3c3e4c', eye: '#e42c34' } },
    { name: 'MONONOKE', art: 'randaltears', finish: { body: '#dccf9c', nose: '#ec2c28', beast: '#2c2820', hair: '#a89c74', band: '#e43c30', skin: '#c8bc90', eye: '#24201c' } },
    { name: 'DATE', finish: { body: '#24409c', nose: '#847438', beast: '#7c7038', hair: '#2c3838', band: '#988848', skin: '#e4dc9c', eye: '#1e2024' } },
    { name: 'TARO', finish: { body: '#a8a4dc', nose: '#2cd4e8', beast: '#ecc424', hair: '#24d4e4', band: '#ecc82c', skin: '#b0acdc', eye: '#ecc824', fang: '#ecc424' } },
  ],

  // --- trmk: Rob & Max
  k7d583350: [
    { name: 'Gentleman', art: 'robgentleman', finish: { body: '#26242a', hat: '#eeeeee', ball: '#e4e4e6', face: '#e8e8e8', goggle: '#2a282e', eye: '#e8e8ea', buckle: '#eeeeee' } },
    { name: 'Tobiano', art: 'robtobiano', finish: { body: '#d8e0de', hat: '#dce4e2', snout: '#2a282e', ball: '#26242a', face: '#d8dedc', goggle: '#2c2a32', eye: '#e8eceb', buckle: '#26242a' } },
    { name: 'Taegeukgi', art: 'robtaegeukgi', finish: { body: '#2c2a30', hat: '#ecebea', snout: '#242226', ball: { c: ['#d02034', '#1c3c5c'], mix: 'split' }, face: '#ecebea', goggle: { c: ['#d02034', '#244c70'], mix: 'split' }, eye: { c: ['#3c5c74', '#a03c40'], mix: 'split' }, buckle: '#f0efee', pipe: '#d02838' } },
    { name: 'Red Alert', art: 'robredalert', finish: { body: '#c4bca8', hat: '#ecebe4', ball: '#d4202c', face: '#d4202c', goggle: '#c4c0a4', eye: '#f0efea', buckle: '#ecebe6' } },
    { name: 'Azure', art: 'robazure', finish: { body: '#1c3c58', hat: '#1c4468', snout: '#ecebe8', ball: '#ec3424', face: '#eceae4', goggle: '#24507c', eye: '#f0eeea', buckle: '#ecebe8', pipe: '#1c3c58' } },
  ],
  
  // --- trmk: Ofelia
  k72c4c97b: [
    { name: 'Observer', art: 'ofeliagrid', finish: { body: '#1c5478', wave: '#2c84b4', rim: '#2484c0', face: '#2c94d4', lash: '#14507c' } },
    { name: 'Nightfall', art: 'ofeliatears', finish: { body: '#b8d0cc', wave: '#148078', rim: '#2c9c94', face: '#3c3c44', lash: '#16161a' } },
    { name: 'Mindweaver', art: 'ofeliathird', finish: { body: '#d8a4b0', wave: '#c08498', rim: '#e8a8b0', face: '#f0b4b4', lash: '#c47c84' } },
    { name: 'Blood Crimson', art: 'ofeliablood', finish: { body: '#a01c28', wave: '#4c1820', rim: '#841c28', face: '#e8dccc', lash: '#7c5c50' } },
    { name: 'Eclipse', art: 'ofeliastars', finish: { body: '#84888c', wave: '#a8acb0', rim: '#b0b4b8', face: '#5c6066', lash: '#26282c' } },
  ],

  // --- KeyKollectiv: Kosmonavt
  kcc1f685b: [
    { name: 'X15', finish: { body: '#545456', visor: '#f07c34', hollow: '#4c1c10' } },
    { name: 'Watermelon', finish: { body: '#38dcb4', visor: { c: '#ec2c5c', clear: 0.3 }, hollow: '#a01c48' } },
    { name: 'Soyuz', finish: { body: '#3c3a3e', visor: '#ec2428', hollow: '#5c1018' } },
    { name: 'Columbia', finish: { body: '#6c2484', visor: flaked('#1c94bc', '#a0e4f0', 0.05), hollow: '#143c5c' } },
    { name: 'Gemini (GID)', seed: 3, finish: { body: '#34343a', visor: { c: ['#3cc83c', '#1c4c24', '#48d844'], mix: 'marble', scale: 2.4, glow: '#4cf04c' }, hollow: '#141c18' } },
  ],

  // --- KeyKollectiv: Kosmonavt Reissue
  kcad857ed: [
    { name: 'Challenger', finish: { body: '#38c4e4', skull: '#8a38a4', socket: '#2c1238' } },
    { name: 'X15', finish: { body: '#4a4654', skull: '#f09440', socket: '#6a3414' } },
    { name: 'Soyuz', finish: { body: '#34323a', skull: '#e03028', socket: '#4c0c10' } },
    { name: 'Gemini (GID)', finish: { body: '#68625e', skull: { c: '#4ce07c', glow: '#58f08c' }, socket: '#145030' } },
    { name: 'Beep', finish: { body: '#2464b8', skull: '#f4cc4c', socket: '#a4701c' } },
  ],
  // --- KeyKollectiv: Frankenfurt
  k49e049a6: [
    { name: 'Juicy', finish: { body: clear('#e85c84', 0.35), brow: '#d8b4b4', bag: '#94d4a8', socket: '#3c8c64', nose: '#e8949c', tooth: '#a4dcb4', jaw: '#d4b8b0', bolt: '#e85c84' } },
    { name: 'Forged', finish: { body: clear('#c48c6c', 0.4), brow: '#a8a0a4', bag: '#8890a0', socket: '#343440', nose: '#e0c0b0', tooth: '#c4bcbc', jaw: '#d4b09c' } },
    { name: 'Frozen Flame', finish: { body: clear('#2c7c84', 0.4), brow: '#e4b080', bag: '#f0a45c', socket: '#a8501c', nose: '#a0a49c', tooth: '#f4b484', jaw: '#c49c78' } },
    { name: 'Bloodlust', finish: { body: clear('#74141c', 0.35), brow: '#d8282c', bag: '#e43434', socket: '#40080e', nose: '#883038', tooth: '#e85454', jaw: '#b82028' } },
    { name: 'Furtive', finish: { body: clear('#4cb4b0', 0.4), brow: '#e4dce4', bag: '#dcc4d4', socket: '#6c5c78', nose: '#7cc8c4', tooth: '#ecdce4', jaw: '#b8dcd8' } },
  ],
  // --- Maison of the West: Sad
  kf0951bde: [
    { name: '$SSadboihours', finish: { body: '#bcbdb0', lid: '#7c8070', brow: '#565a54', white: '#f0ece0', iris: '#8c9088', pupil: '#3a3c3a' } },
    { name: 'For You (Blue)', finish: { body: { c: '#c0b8b4', clear: 0.35 }, lid: '#8c8480', brow: '#3a3638', iris: '#8cbce4', tear: '#a8cce8' } },
    { name: 'Red Dead Sad', art: 'sadblood', finish: { body: '#c0245c', lid: '#7c1438', brow: '#38182c', iris: '#4c3c44', tear: '#5c84d0' } },
    { name: 'F/W 23’ Solstice', art: 'sadsolstice', finish: { body: flaked('#3c3634', '#8c847c', 0.2), brow: '#1e1b1c', white: '#8ca4e4', iris: metal('#d8a440'), pupil: '#2c241c', tear: '#6878d4' } },
    { name: 'Voir', art: 'sadvoir', finish: { body: '#f0e0b4', brow: '#3c84cc', iris: '#d8504c', pupil: '#24447c', tear: '#3c94d8', lid: '#22262e' } },
  ],
  // --- Maison of the West: This Guise
  k57a90730: [
    { name: 'OG', finish: { body: '#d4b494', left: '#b8b4b0', right: flaked('#e83048', '#ff8c98', 0.2), nose: '#aca8a4' } },
    { name: 'cabron', finish: { body: '#ead8b8', left: '#ff8a50', nose: '#5c5a5c' } },
    { name: 'Refuse the Hype', finish: { body: '#908e8e', left: '#ccffe8', nose: '#c43c8c' } },
    { name: 'Alter', art: 'guiseveins', finish: { body: '#3444a8', top: '#98a4e8', left: '#fff040', nose: '#1c1c28' } },
    { name: 'Trapped Under Ice', art: 'guiseice', finish: { body: { c: '#dce8f4', clear: 0.3 }, left: '#2c7cd8', nose: '#6cacec' } },
  ],
  // --- Maison of the West: Choker
  k6ac12151: [
    { name: 'Frio', finish: { body: { c: '#c8dcf0', clear: 0.4 }, band: '#2c78d4', heart: '#6cb8ec' } },
    { name: 'Belle at the Ball', art: 'chokerbelle', finish: { body: '#f0c414', back: '#ecb494', band: '#f4d440', heart: '#f4d83c' } },
    { name: 'Cocogoat', art: 'chokergoat', finish: { body: '#dcf0e4', back: '#f4dcb8', band: '#eca850', heart: '#e8a43c' } },
    { name: 'Bonjour Kitty', art: 'chokerkitty', finish: { body: '#2c5cac', band: '#f0e07c', heart: '#f6f4f6' } },
    { name: 'Rorschach', art: 'chokercrack', finish: { body: '#3c4478', back: '#5c6484', band: '#803c3c', heart: '#ecdcdc' } },
  ],
  // --- Maison of the West: Gimme
  k66896108: [
    { name: 'Burger', art: 'gimmeburger', finish: { body: '#c0906c', top: '#e0b080', hand: '#e4b07c' } },
    { name: 'Chicago Dog', art: 'gimmedog', finish: { body: '#dc5450', top: '#ec4c50', hand: '#e42c34' } },
    { name: 'Red Thug ‘23', art: 'gimmethug', finish: { body: '#e4ece8', hand: '#e8ecea' } },
    { name: 'Slimer', art: 'gimmeslime', finish: { body: '#1cc83c', hand: clear('#54e478', 0.3) } },
    { name: 'La Vie en La Rosa (Variant)', finish: { body: { c: '#d0c8c8', clear: 0.4 }, top: '#f2eef4', hand: '#5c2c4c' } },
  ],
  // --- shirouu.kaps: Nekomata
  ke162c3e7: [
    { name: 'Dark Knight (KAT Crusader collab)', art: 'nekobow', finish: { body: '#f4a41c', capl: '#3c4454', earl: '#d4d4d4', patch: '#eceef0', eye: '#2a303e', nose: '#f4ecdc', whisker: '#f4ecdc' } },
    { name: 'Cobalt (GMK Cobalt collab)', art: 'nekogear', finish: { body: '#1c36b4', earl: '#dce8dc', patch: '#f43c80', eye: '#dce8dc' } },
    { name: 'Sora (JTK Sora collab)', art: 'nekoswirl', finish: { body: '#f0ecf4', capl: '#3c9cec', capr: '#f0949c', earl: '#f0949c', earr: '#3c9cec', patch: '#17151b', eye: '#0e0c12', brow: '#f0949c', whisker: '#b8983c' } },
    { name: 'Encore (DSA Encore collab)', art: 'nekonote', finish: { body: '#212128', earl: '#8cb0c8', patch: '#c4a4dc', eye: '#dca4d4', brow: '#8cb0c8', mouth: '#d4b8d4', whisker: '#b4b4d0' } },
    { name: 'Nova (GMK Nova collab)', art: 'nekobone', finish: { body: '#a41a26', earl: '#ecdcdc', patch: '#17141a', eye: '#0e0c12', nose: '#ecdcdc', whisker: '#ecdcdc' } },
  ],
  // --- shirouu.kaps: Tsuneko, collaborations
  k6ce59352: [
    { name: 'Tsuki (GMK Tuzi collab)', art: 'tsunekotuzi', finish: { body: '#6c2c6c', ear: '#f0dc98', ring: '#f0ecec', eye: '#a03040', nose: '#6c2c44', bow: '#6c2c6c' } },
    { name: 'Starry Eyes (GMK Stargaze)', art: 'tsunekostars', finish: { body: '#183046', ear: '#f0c8a8', ring: '#3c6c94', eye: '#3c6c94', nose: '#e4e0dc', whisker: '#e4e0dc', bow: '#183046' } },
    { name: 'Kouhai (GMK Kouhai collab)', art: 'tsunekoblush', finish: { body: '#f4ecea', cap: '#6ca0d0', ear: '#ec949c', ring: '#a494c8', eye: '#0e0c12', nose: '#141016', whisker: '#f4ecea', bow: '#6c4c64' } },
    { name: 'Tiramisu (GMK Tiramisu collab)', art: 'tsunekocake', finish: { body: '#6a382a', ear: '#dccca4', ring: '#ece0c8', eye: '#1c1620', nose: '#2c1a18', bow: '#6a382a' } },
    { name: 'Aerial (KAM Soaring Skies collab)', art: 'tsunekosky', finish: { body: '#5cacdc', ear: '#b4c0e8', ring: '#e8f0f4', eye: '#1c4ca4', nose: '#e8f0f4', whisker: '#e8f0f4', bow: '#5cacdc' } },
  ],
  // --- shirouu.kaps: Kitsune Mask, collaborations
  k7d3d923a: [
    { name: 'Tsuki (GMK Tuzi collab)', art: 'kitsunemoon', finish: { body: '#a4a8d0', ear: '#e4ecf4', flower: '#a4a8d0', mouth: '#e4ecf4', whisker: '#e4ecf4' } },
    { name: 'Sora (JTK Sora collab)', finish: { body: '#eeeaf4', ear: '#f08c88', flower: '#4ca0ec', dot: '#f08c88', mouth: '#0e0c12', whisker: '#bc9c34' } },
    { name: 'Axolotl (ePBT Axolotls collab)', art: 'kitsunesmile', finish: { body: '#f0b4d0', ear: '#d0488c', flower: '#f0b4d0', mouth: '#f0b4d0', whisker: '#f0b4d0' } },
    { name: 'Dreamer (JTK Dreaming Girl collab)', art: 'kitsunedream', finish: { body: '#292482', ear: '#cc9cd8', flower: '#292482', mouth: '#292482', whisker: '#292482' } },
    { name: 'Evil Eye (GMK Evil Eye collab)', art: 'kitsuneeye', finish: { body: '#eef0f4', ear: '#1c4494', flower: '#eef0f4', dot: '#2494e0', mouth: '#0e0c12', whisker: '#2494e0' } },
  ],
  // --- shirouu.kaps: Blobby Bear
  kc703447a: [
    { name: 'Rainbow + white', finish: { body: '#f4f0f4', snout: '#c4a0e4', earl: '#ec6c94', earr: '#84c0ec', bowl: '#f0dc64', bowr: '#94d08c' } },
    { name: 'Dark gray + gray', finish: { body: '#a4a8b8', earl: '#4c5468', bowl: '#e4588c' } },
    { name: 'Light teal on white', finish: { body: '#f4f0f0', earl: '#b8dcd4', bowl: '#f0b0c8' } },
    { name: 'White on black', finish: { body: '#454858', snout: '#f2f0f4', earl: '#f2f0f4', bowl: '#4c5870', eye: '#c8ccd8' } },
    { name: 'Black on pink', finish: { body: '#ec9cc8', earl: '#3a4052', bowl: '#f2f0f4' } },
  ],
  // --- PhangKey: MeOw
  k6831ce68: [
    { name: 'Gure', art: 'meowtabby', finish: { body: '#8494a8', ear: '#5c6470', eye: '#d8dc24', nose: '#5c6470', muzzle: '#a4b0bc', freckle: '#30343c', mouth: '#3c4048' } },
    { name: 'Berlioz (Calico)', art: 'meowcalico', finish: { body: '#f2ece8', ear: '#ecc8a8', eye: '#d8b444', nose: '#eca888', muzzle: '#f6f0ea', freckle: '#b46c44', mouth: '#b46c44' } },
    { name: 'Snowbell (White)', finish: { body: '#f6ece8', ear: '#f0a890', eye: '#d8a424', nose: '#f0a890', freckle: '#c48464', mouth: '#d48c74' } },
    { name: 'Coco (Black)', finish: { body: '#38363e', ear: '#5c545c', eye: '#b8c838', nose: '#26242a', freckle: '#232126', mouth: '#1a181c' } },
    { name: 'Luna', art: 'meowmoon', finish: { body: '#5c4c74', ear: '#d450a0', eye: '#d43c44', nose: '#e48cb8', freckle: '#3c3050', mouth: '#30263c' } },
  ],
  // --- PhangKey: Fukubo Original
  ke39b8d6f: [
    { name: 'Hedwig', art: 'fukuboflecks', finish: { body: '#f0eef0' } },
    { name: 'Red Ranger', finish: { body: '#e8383e', halo: '#f08c8c' } },
    { name: 'Green Ranger', finish: { body: '#22a058', halo: '#6cc094' } },
    { name: 'Pink Ranger', finish: { body: '#f494bc', halo: '#fad4e2' } },
    { name: 'Hermes', finish: { body: '#3c404c', mask: '#e8562c', brow: '#ecdccc', eye: '#e8562c', pupil: '#dcc8c0', beak: '#ec6434', chin: '#e4ccb8' } },
  ],
};
