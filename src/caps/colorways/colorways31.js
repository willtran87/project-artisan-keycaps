// Colorways matched by eye to archive photos, for the sculpts in models60.js and
// models61.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });
const NANO_SUIT = { body: '#1f4f78', thread: '#7cc4e4', knob: '#e8862c', cup: '#d42a1e' };

export const MATCHED31 = {
  // --- Latrialum: Flakes: Glacial (Blue)
  k8f9c2114: [
    { name: 'Glacial Paradise', art: 'glacialparadise', finish: { body: { c: ['#7c9cb0', '#8aa8ba', '#668ea5'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#10587c', '#1c6c90', '#0c4868'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Glacial Water', art: 'glacialwater', finish: { body: { c: ['#a8ccd8', '#b4d6df', '#9dc5d3'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#a0ccd6', '#b4d8e0', '#8cbcc8'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Flakes: Immortal
  k6ca7fd54: [
    { name: 'Immortal Heat (GMK Redline Collab)', art: 'immortalheat', finish: { body: { c: ['#e43c40', '#d4444c', '#745a5c', '#4c4648'], mix: 'fade', axis: 'y', clear: 0.22 }, top: { c: ['#cc2030', '#b81828', '#e03444'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Immortal Blood (GMK Redline Collab)', art: 'immortalblood', finish: { body: { c: ['#ec3c3c', '#ee4a4a', '#e73737'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#d01824', '#dc2430'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Flakes: Ephemeral (Pink Technicolor)
  k63c8cae8: [
    { name: 'Ephemeral Oblivion (GMK Dragon Witch Sale Part 2)', art: 'ephemeraloblivion', finish: { body: { c: ['#4c4870', '#5a567e', '#3f3b62'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#241c48', '#342c60', '#181234'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Ephemeral Redemption (GMK Dragon Witch Sale Part 2)', art: 'ephemeralredemption', finish: { body: { c: ['#8c80cc', '#9a90d3', '#8175c5'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#7464c4', '#8878d0', '#5c48b4'], mix: 'marble', scale: 1.6, matte: true } } },
  ],
  // --- Latrialum: Flakes:
  k3243d87e: [
    { name: 'Regal Periwinkle (GMK Lavender Collab)', art: 'regalperiwinkle', finish: { body: { c: ['#7c7aa4', '#8d8bb0', '#666494'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#30287c', '#3c3490', '#241c60'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Regal Allium (GMK Lavender Collab)', art: 'regalallium', finish: { body: { c: ['#c8b0c4', '#d2bcce', '#bca4b8'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#c0a0bc', '#ccb0c8', '#b090ac'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Flakes: Euphoric (Three Toned)
  k36c248be: [
    { name: 'Euphoric Butterfly (GMK Purple Night Collab)', art: 'euphoricbutterfly', finish: { body: { c: ['#a486c8', '#ae92d0', '#9a7cc0'], mix: 'marble', scale: 1.4, clear: 0.15 }, top: { c: ['#7458b8', '#8468c4', '#6448a8'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Euphoric Aster (GMK Purple Night Collab)', art: 'euphoricaster', finish: { body: { c: ['#4c4c70', '#56567a', '#3f3f75'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#141060', '#1c187c', '#0e0c40'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Encapsulated: Heartbreak
  ka2266ed2: [
    { name: 'Diamond Supply (Heartbreak Collab)', art: 'heartbreakdiamond', finish: { body: { c: ['#48484a', '#545456'], mix: 'marble', scale: 1.4, clear: 0.15 }, glass: { c: '#0c0e10', matte: true }, heart: { c: '#7cd0c4', matte: true }, cross: { c: '#101416', matte: true } } },
    { name: 'Strangelove (2023 Valentines Day pt.1)', art: 'heartbreakstrangelove', finish: { body: { c: ['#fc7c84', '#fc9094', '#f46c78'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#f47c88', '#f8949c'], mix: 'marble', scale: 1.8, matte: true }, heart: { c: '#d41014', matte: true }, cross: { c: '#fca0a0', matte: true } } },
  ],
  // --- Latrialum: Encapsulated: Gudako
  k504256aa: [
    { name: 'Fiery Gudako (GMK Underworld Sale)', art: 'gudakofiery', finish: { body: { c: ['#7c7c80', '#86868a', '#757478'], mix: 'marble', scale: 1.2, clear: 0.22 }, glass: { c: ['#1c0608', '#28080a'], mix: 'marble', scale: 1.8, matte: true }, crest: { c: '#e4143c', matte: true } } },
    { name: 'Golden Gudako (GMK Underworld Sale)', art: 'gudakogolden', finish: { body: { c: ['#626668', '#6e7274', '#585c5e'], mix: 'marble', scale: 1.2, clear: 0.22 }, glass: { c: '#0a0a0a', matte: true }, crest: { c: '#c0a068', flake: '#f0dca8', density: 0.12, matte: true } } },
  ],
  // --- Latrialum: SA Profile(All)
  kf3bea514: [
    { name: 'Ethereal Bliss (SA Bliss Collab)', art: 'saetherealbliss', finish: { body: { c: ['#887c96', '#988ca6', '#786a86'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#8c84a0', '#a49cb4', '#746c88'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Royal Ethereal (SA Bliss Collab) - Esc + WASD', art: 'saroyalethereal', finish: { body: { c: ['#4c4850', '#887a88', '#c090a8', '#d898b4'], mix: 'fade', axis: 'x', clear: 0.22 }, top: { c: ['#a88ca0', '#c0a0b4'], mix: 'marble', scale: 1.6, matte: true } } },
  ],
  // --- Latrialum: Textured: Quake
  k1c2cdac: [
    { name: 'Xuè Yǔ (Year of the Dragon 2024 Sale)', art: 'quakexueyu', finish: { body: { c: ['#dededc', '#e5e5e3', '#d8d8d7'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#e2e0de', '#ecebe9', '#d6d4d2'], mix: 'marble', scale: 1.8, matte: true }, crack: { c: ['#a00c18', '#b41420'], mix: 'marble', scale: 2, matte: true } } },
  ],
  // --- Latrialum: Flakes: Seasonal & Misc.
  k9eccd827: [
    { name: 'Xmas Mistletoe (2020 Xmas Sale)', art: 'seasonalmistletoe', finish: { body: { c: ['#90b09a', '#9cbaa5', '#87a792'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#90b09a', '#a0bcaa', '#80a08c'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Chronic Paradise (2022 420 Sale)', art: 'seasonalchronic', finish: { body: { c: ['#0c8890', '#1494a0', '#0a7a84'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#087078', '#10848c', '#065c64'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Hibana (PBT Musubi. Collab)', art: 'seasonalhibana', finish: { body: { c: ['#dcdcda', '#e3e3e1', '#d5d5d4'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#e6e6e4', '#f0f0ee', '#dadad8'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Amai (GMK Hanami Dango Collab)', art: 'seasonalamai', finish: { body: { c: ['#f88890', '#fc989c', '#f07c88'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#e04c6c', '#e8607c', '#d03c5c'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Elysium (GMK Sparta Collab)', art: 'seasonalelysium', finish: { body: { c: ['#dcdcde', '#e3e3e5', '#d7d7da'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#e8e8ea', '#f2f2f4', '#dcdcde'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Encapsulated: ResinWriting
  k2d0758f9: [
    { name: 'Fate (PBT Musubi. collab)', art: 'writingfate', finish: { body: { c: ['#a8bcdc', '#b9c8e1', '#9bb3d7'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#ccd4e6', '#dce2ee', '#bcc6dc'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Héliú (GMK Shanshui Collab)', art: 'writingheliu', finish: { body: { c: ['#c0c4c8', '#ccd0d4', '#b5b9be'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#ccd0d4', '#dce0e4', '#bcc0c4'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Restless (GMK Terror Collab)', art: 'writingrestless', finish: { body: { c: ['#4c4078', '#5f5686', '#3e306d'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#1c0c58', '#28146c'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Ace (Latrialum Toy Sale)', art: 'writingace', finish: { body: { c: ['#ccccca', '#d8d8d6'], mix: 'marble', scale: 1.2, clear: 0.22 }, glass: { c: '#dededa', matte: true } } },
    { name: 'Mastery (GMK Masterpiece Collab)', art: 'writingmastery', finish: { body: { c: ['#2c78ac', '#3682b6', '#276fa3'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#0e4c74', '#185c88', '#0a3c5c'], mix: 'marble', scale: 2, matte: true } } },
  ],

  // --- Latrialum: Textured: Chibi
  k6ff620d6: [
    { name: 'Gura', art: 'chibigura', finish: { body: { c: ['#8ca8bc', '#b0c0cc', '#5488ac'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#1c6894', '#2c80b0', '#145078'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Bloop', art: 'chibibloop', finish: { body: { c: ['#b8d4da', '#cce0e4', '#a0c4cc'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#7cb0bc', '#94c4cc', '#68a0ac'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Meku (Project Diva Sale)', art: 'chibimeku', finish: { body: { c: ['#64a8a8', '#90c0c4', '#2c8c84'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#107868', '#1c9080', '#0c5c50'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: '002 (GMK Darling R2)', art: 'chibi002', finish: { body: { c: ['#983c4c', '#b87480', '#7c1428'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#7c0818', '#980c20', '#5c0410'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Chibi Peko (Kon Peko Pt.1)', art: 'chibipeko', finish: { body: { c: ['#7490e8', '#a4b0f0', '#3c64e0'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#1c50d4', '#2c68e4', '#143cb4'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Textured: Symbols
  kf3c8acf7: [
    { name: 'Inugami (Night of Curses Sale)', art: 'symbolinugami', finish: { body: { c: ['#c03c4c', '#cc5c68', '#b02434'], mix: 'marble', scale: 1.3, clear: 0.3 }, glass: { c: ['#c00c20', '#d4182c', '#a40818'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'No.1 Diva (Project Diva Sale)', art: 'symboldiva', finish: { body: { c: ['#7c849c', '#989eb4', '#545c70'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#0e141c', '#16202a', '#0a0e14'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Kumiho (Spirit Blossom Sale)', art: 'symbolkumiho', finish: { body: { c: ['#ec98a8', '#f4b0bc', '#e08494'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#eca8b4', '#f2b8c0', '#e498a6'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Oblivion (Spirit Blossom Sale)', art: 'symboloblivion', finish: { body: { c: ['#dcdade', '#e8e6e8', '#ccc8ce'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#dcdadc', '#e8e6e6', '#d0ced2'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'DNA (GMK Darling R2 Sale)', art: 'symboldna', finish: { body: { c: ['#e4e6e4', '#eef0ee', '#d4d8d6'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#e0e0dc', '#eaeae6', '#d6d6d2'], mix: 'marble', scale: 1.6, matte: true } } },
  ],
  // --- Zouabi Co.: Whimsikey
  k3dc927a3: [
    { name: 'OG', finish: { body: '#f0ecdc', skin: '#54301c', leaf: '#349c50' } },
    { name: '1/4096', finish: { body: '#f0ece4', skin: '#4c2c1e', leaf: '#3c9ce0' } },
  ],
  // --- Zouabi Co.: Explosive Karp Dragon
  k1e3db645: [
    { name: 'R3D', finish: { body: '#dc2028', lip: '#dcc8a8', tooth: '#ece4d4', palate: '#5c4c30' } },
    { name: 'OG', finish: { body: { c: ['#30bcff', '#2480e4', '#3c98cc', '#5cb4d0'], mix: 'fade', axis: 'z' }, lip: '#dca45c', tooth: '#f0e0b8', palate: '#4c443c', tongue: '#dc3c24', eye: '#ecdcd8', pupil: '#c42c20', crest: '#1c2ca4' } },
  ],
  // --- Zouabi Co.: Kakapo
  k5db22e65: [
    { name: 'Zenitsu', finish: { body: { c: ['#ff6420', '#ff8428', '#fca42c', '#f4c830', '#f4d43c'], mix: 'fade', axis: 'z' }, beak: '#ecdcbc' } },
    { name: 'Frosted', finish: { body: { c: ['#1c94d8', '#38a4dc', '#a8c4d8', '#dcdce0', '#e0e0e6'], mix: 'fade', axis: 'z' }, beak: '#2474bc' } },
  ],
  // --- Zouabi Co.: Krrr V2
  kef764749: [
    { name: 'OG', finish: { body: '#8c5030', white: '#ecdc24', iris: '#642ca0', paw: '#1c9c7c', claw: '#f0e424' } },
    { name: 'Noel', finish: { body: '#e4e6e6', side: { c: '#d4dce4', flake: '#4c5c84', density: 0.2 }, white: '#4cacc4', iris: '#e0949c', paw: '#3ca4c4', claw: '#dc8c94' } },
  ],
  // --- Zouabi Co.: Blanks
  k5bfb8b90: [
    { name: 'JoyBoy', art: 'blanksjoyboy', finish: { body: { c: ['#c4d4e4', '#e4d4dc', '#a4c4dc'], mix: 'marble', scale: 1.2, clear: 0.45 }, top: { c: ['#1484c8', '#1c98d8', '#0c74b4'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Susu', art: 'blankssusu', finish: { body: { c: '#6c5a68', clear: 0.15 }, top: { c: '#1a1a28', matte: true } } },
  ],
  // --- Zouabi Co.: Bahh
  k1fc58399: [
    { name: 'OG', finish: { body: '#e8e8f4', wool: '#f0eeec', face: '#604a38', ring: '#c8cc84', lock: '#8c8480' } },
  ],
  // --- Zouabi Co.: Fruit
  kb66feb18: [
    { name: 'Gum Gum Fruit', finish: { body: '#8480bc', stalk: '#e4b870' } },
  ],
  // --- Zouabi Co.: Greed
  k262b3eb0: [
    { name: 'OG', finish: { body: '#148444', lip: '#d02434' } },
  ],
  // --- Zouabi Co.: LechonKey
  k7c6e24f9: [
    { name: 'OG', finish: { body: '#5c6068', face: '#8c5c28', brow: '#c44c50', snout: '#ec8c84', lash: '#dccc2c' } },
  ],

  // --- Zouabi Co.: Mahh
  k47a693cf: [
    { name: 'OG', finish: { body: { c: ['#f0ee8c', '#f6f3c8'], mix: 'fade', axis: 'z' }, face: '#5cb4e2', stripe: '#c0d41c' } },
  ],
  // --- Zouabi Co.: Merry
  kdeb9148d: [
    { name: 'OG', finish: { body: '#c4b498', horn: '#6e5c38', crease: '#8e7e64' } },
  ],
  // --- Zouabi Co.: Sunny
  ka23b6db8: [
    { name: 'OG', finish: { body: '#f6a81c', mane: '#ec4a20', muzzle: '#dcc094', nose: '#8a5428', mouth: '#7a5c34' } },
  ],
  // --- Zouabi Co.: Time Wizawd
  kffb30b17: [
    { name: 'OG', finish: { body: '#f4603c', dial: '#1c4cae', lower: '#ffe620', hand: '#16a47c', fist: '#f0f2f4', cuff: '#d8a428' } },
  ],
  // --- Creasi Workshop: Elysia
  kac800060: [
    { name: 'Cylo', finish: { body: '#6c2438', wing: { c: ['#e8443c', '#ff8a4c'], mix: 'fade', axis: 'y' }, skin: { c: '#f0a070', clear: 0.2 }, hair: '#22a8ac', dress: '#f4a03c', band: '#ee4860', wave: '#e8347c', wavetwo: '#7c44a8', leaf: '#3cc048' } },
    { name: 'Xmas', finish: { body: { c: '#f6b03c', clear: 0.3 }, wing: '#fcb42c', skin: { c: '#f6c0a0', clear: 0.2 }, hair: '#f6f0e4', dress: '#b82c30', band: '#1c8850', wave: '#c02c30', leaf: '#44cc50' } },
  ],
  // --- Creasi Workshop: Aeris
  kfa015566: [
    { name: 'Mictlan', art: 'aerispaint', finish: { body: '#4a5a74', skin: { c: '#ffbe9c', clear: 0.2 }, eye: '#3c7ce0', hair: '#30bcd0', streak: '#ee3460', lock: '#7c40a8', horn: '#34466a', band: '#ee3460', plume: '#f0406c', plumetwo: '#7c44b0', plumethree: '#f4a040', gem: '#48c4cc' } },
    { name: 'Eva', art: 'aerisribbon', finish: { body: '#5c48b4', skin: { c: '#ffbe9c', clear: 0.2 }, hair: '#f4a44c', lock: '#6434a4', horn: '#5c38b0', band: '#e8446c', plume: '#34c03c', plumetwo: '#5c38a4', plumethree: '#34c03c', gem: '#e8d8dc' } },
  ],
  // --- Creasi Workshop: Clova
  kd7d40679: [
    { name: 'Fijo', art: 'clovadiamond', finish: { body: '#d8903c', stripe: '#4a3444', collar: '#583478', gem: '#f49c38', curl: '#d83444', knob: '#1ca09c', knobtwo: '#e83c34', hair: '#8a706c', skin: '#fff0da', eye: '#2c9cc8', ball: '#ee4c34', balltwo: '#50307c', ballthree: '#f89c34' } },
    { name: 'Bow', art: 'clovacrest', finish: { body: '#4a4248', stripe: '#e8e2de', collar: '#5c5258', gem: '#f0ece8', hem: '#8c8084', curl: '#e8e2e0', knob: '#584c52', knobtwo: '#584c52', hair: '#4c4046', skin: '#f2eeea', ball: '#f2eeec' } },
  ],
  // --- Creasi Workshop: Nemesis 00
  k7c58a1ef: [
    { name: 'Nesta', finish: { body: '#4c4c60', shell: '#4cc0dc', visor: { c: '#b01c54', clear: 0.35, flake: '#f8a0c0', density: 0.05 }, skin: { c: '#f49460', clear: 0.2 }, lip: '#d83c34', seam: '#8c2424', hose: '#f49420', mic: '#f0eee8', patch: '#c42c30', star: '#f49c34' } },
    { name: 'WOB', finish: { body: '#e4e4ea', shell: '#b4b6c8', visor: { c: '#ece6f0', clear: 0.35, flake: '#a088d8', density: 0.05 }, num: '#28262c', knob: '#28262c', skin: { c: '#f88c34', clear: 0.2 }, lip: '#e4502c', seam: '#982c14', strap: '#e4e4ec', hose: '#242226', mic: '#3c2a30', patch: '#585a68', star: '#f2f2f4' } },
  ],
  // --- Creasi Workshop: TAS08
  kcea9272f: [
    { name: 'Bow', finish: { body: '#e6e3dc', helm: '#efece5', num: '#2c2b2e', skull: '#cfc4a8', tank: { c: '#c4c8cc', clear: 0.35 }, cuff: '#2e2d31', finger: '#eceae4', chin: '#343236' } },
    { name: 'Dandy', finish: { body: '#4c6044', helm: '#64805c', num: '#f0e6d4', skull: '#84769c', pod: '#46544a', tank: { c: '#a4bc24', clear: 0.35 }, cuff: '#f4a42c', finger: '#f0dcd0' } },
  ],
  // --- Creasi Workshop: Nami
  k9332c35f: [
    { name: 'Whimsy', finish: { body: '#8c60dc', plait: '#20a4bc', hood: '#ee5ca4', scarf: '#f0a060', tie: '#1c98a4', skin: '#f4a88c', eye: '#3c88d0', dog: '#ee9048' } },
  ],

  // --- Creasi Workshop: Pelaga
  k146d0c04: [
    { name: 'Mari', finish: { body: '#ec7c68', arm: '#d89c6c', cup: '#f2dcc0', skin: '#ffbc9c', brow: '#34c4dc', star: '#2cb4bc', core: '#f08c30', hair: flaked('#6c2c80', '#c45cc4', 0.3), base: '#24b0b0', lip: '#e44c50' } },
  ],
  // --- Creasi Workshop: Pirapus
  k83a2ed26: [
    { name: 'Dajo', finish: { body: '#d8904c', face: '#e8ac7c', hat: '#2c6c80', trim: '#ec8848', band: '#b83c4c', swirl: '#a4a8ac', star: '#e0643c', coral: '#e85c4c' } },
  ],
  // --- Creasi Workshop: Sparate
  k354fc9c: [
    { name: 'Jasa', finish: { body: '#2c4850', bone: '#e4d4a4', hat: '#2c2c38', trim: '#e48c40', scarf: '#cc2834', hair: '#ec8848', dark: '#3c2422', cross: '#e8e6e4', hook: '#dcd8d4', bead: '#eca83c' } },
  ],
  // --- Creasi Workshop: Spedo
  k3f20a1de: [
    { name: 'Cabo', art: 'spedoplate', finish: { body: '#8c30b0', roof: '#b06cf0', trim: '#4c3084', fire: { c: ['#ff7434', '#ffb04c', '#ff6430'], mix: 'marble', glow: '#ff7a28' }, tire: '#5c3c80', rust: '#a4542c', frame: '#8cb8f8', blade: '#7c2c58', plate: '#d8b4fc', lamp: { c: '#fff0b0', glow: '#ffe890' } } },
  ],
  // --- Creasi Workshop: The Cats
  k260d64ab: [
    { name: 'Symbiote', finish: { body: '#f67c80', lilac: '#bc9cd4', dark: '#54305e', muzzle: '#c4b0e0', nose: '#f47c84', white: '#f8f4ee', pupil: '#42285c', collar: '#5c3470', back: '#c4b4ec', lid: '#7440a0' } },
  ],
  // --- D.Slime: Abaddon
  kc3536878: [
    { name: 'War Red', finish: { body: '#e2241c', horn: '#f6f3ee', wing: '#f49a30', snout: '#f7a02c', nostril: '#c24a14', hoof: '#f4f1ec', spike: '#f0b040' } },
    { name: 'Dreadful Green', finish: { body: '#8ae6ac', horn: '#b9bcc2', wing: '#c0d4d8', snout: '#f4307c', nostril: '#8c7c74', hoof: '#b2b8ba', spike: '#f0408c', crest: '#f8b428' } },
  ],
  // --- D.Slime: Pixel
  k804e186: [
    { name: 'Dreamy Pixel Glow', finish: { body: '#c0946c', left: '#8accea', right: '#eea8a0', muzzle: '#f6f3f0', nose: '#1a181c', cross: '#1c1a1e', button: '#1c1a1e', toy: '#242226', ring: '#f2b0b4', ring2: '#96c85c', foot: '#f4deb0', pad: '#c07c3c', tongue: '#ee7c5c' } },
    { name: 'Mictlan', art: 'pixelmictlan', finish: { body: '#30304a', left: '#26284a', right: '#26284a', muzzle: '#f2ccb0', nose: '#1a1a24', cross: '#4c96e4', button: '#f0508c', ring: '#f43c74', foot: '#2a2c4c', pad: '#f0c8a8', toy: { c: ['#c078e0', '#7c94ec', '#c078e0'], mix: 'bands', axis: 'x', scale: 1.5 }, tongue: '#c868dc' } },
  ],
  // --- D.Slime: Kami
  kd1bef01e: [
    { name: 'Midnight Blossom', finish: { body: '#fad0b0', ear: '#f8ae98', line: '#1b191d', white: '#f6f4f0', pupil: '#141216', blush: '#f8b8a0', paw: '#eef4f0', bow: '#e8a4dc', blanket: '#a87c90', basket: '#58606c', beret: '#6c6074' } },
    { name: 'Mictlan', art: 'kamimictlan', finish: { body: '#24243c', ear: '#ec74d0', line: { c: '#5cf0cc', glow: '#5cf0cc' }, white: '#181830', pupil: '#c8fcec', smile: '#e060b0', blush: '#f05cb4', paw: '#b8a8ec', bow: '#fcc890', blanket: '#a08c58', basket: '#4878e0' } },
  ],
  // --- D.Slime: One Pieces’s serial
  k70f277ae: [
    { name: 'Sabo - Flame Emperor', art: 'onepieceflame', finish: { body: { c: ['#ffdc58', '#fcb030', '#f07828'], mix: 'fade', axis: 'z', clear: 0.3 }, skin: '#ffd8a4', hat: '#38322e', glove: '#2c2826', hair: '#ecd070', frame: '#d4d0cc', lens: '#f8a030', scarf: '#7440a8' } },
    { name: 'ACE - Inferno Legacy', art: 'onepieceflame', finish: { body: { c: ['#ffd850', '#f8a030', '#d85c24'], mix: 'fade', axis: 'z', clear: 0.3 }, skin: '#f8d8b4', hat: '#c85c34', hair: '#201c1e', lens: '#2c70bc', bead: '#d42c24', band: '#5ca436' } },
    { name: 'Luffy - Noir Radiance', finish: { body: '#c43c2c', skin: '#fce4d4', glove: '#6a342c', hair: '#242020', curl: '#e4edf6', bead: '#c83c30' } },
  ],

  // --- D.Slime: Sleeping Beauty
  k5cc8a9e6: [
    { name: 'Royal Aurum (prank)', art: 'sleepingbeautyprank', finish: { body: '#f2f1f4', beak: '#f27420', eye: '#26242a', pillow: '#ee5cae', rim: '#2c2c30', base: clear('#98984c', 0.2) } },
    { name: 'Royal Aurum', art: 'sleepingbeautymoss', finish: { body: '#f2f1f4', beak: '#f27420', eye: '#26242a', pillow: '#ee5cae', rim: '#2c2c30', base: clear('#98984c', 0.2) } },
  ],
  // --- D.Slime: Bubble MCfin
  k2e2b3945: [
    { name: 'Sea Blue', art: 'bubblemcfinspots', finish: { body: '#f6e6f0', head: '#42a4e0', face: '#ffe2ec', mouth: '#eea8c0', tooth: '#fdfdfd', shade: '#ff84c0', slat: '#d84c92', cup: '#f6e440', ball: '#f088dc' } },
  ],
  // --- D.Slime: Buns
  k61d61e81: [
    { name: 'Ruddy Brown', finish: { body: '#d88a3c', fur: '#b88c66', cream: '#f8dcb4', lettuce: '#44ac28', cheese: '#ffe43c', seed: '#f8d890', nose: '#f0683c', tongue: '#e8261c', brow: '#fbf8f2', paw: '#cc9a68' } },
  ],
  // --- D.Slime: Dippy
  kc91f8383: [
    { name: 'Sweet Candy', finish: { body: '#60d2f0', mouth: '#2a90b4', tooth: '#eef4f8', eye: '#f8f8f8', plaster: '#ff7a38', pad: '#e86428', ball: '#c48ce0', middle: '#f8ec60' } },
  ],
  // --- D.Slime: Panko
  kd2916a9f: [
    { name: 'Grapefruit', finish: { body: '#f06a36', dark: '#4a4248', white: '#f8f6f8', cheek: '#d07034', pad: '#dc9878' } },
  ],
  // --- D.Slime: Raijin
  k9fede86e: [
    { name: 'Raijin', finish: { body: '#e03c30', hair: '#f8f6f4', base: '#2c80dc', drum: '#e4c48c', hole: '#7c4a2c' } },
  ],
  // --- D.Slime: Red-eyes Toon Dragon
  k6ae8319: [
    { name: 'Sable Flame', art: 'redeyestoonember', finish: { body: '#483a44', claw: '#3e3338', plate: '#74666e', lava: { c: '#ff5a30', glow: '#ff7a40' }, tooth: '#988894', tongue: '#f0541c', mouth: '#1e0e14', iris: '#e0524c', smoke: '#443a5c', tile: '#ffcca8' } },
  ],
  // --- D.Slime: Taro
  kfdfd1c7c: [
    { name: 'Golden Dream', finish: { body: '#ffe05c', white: '#fdf8ee', nose: '#f4808c', ear: '#f87c80', scarf: '#b4e454', cushion: '#ff929a' } },
  ],
  // --- MOZIcaps: Lepanthes
  k351a25f1: [
    { name: 'Gold', art: 'lepanthesgold', finish: { body: clear('#38342e', 0.2) } },
    { name: 'Silver', art: 'lepanthessilver', finish: { body: clear('#36322e', 0.2) } },
  ],
  // --- MOZIcaps: Altisse
  kb11111dd: [
    { name: 'White Smoke', art: 'altissesmoke', finish: { body: clear('#d6d4d0', 0.35) } },
    { name: 'Black Stain', art: 'altissestain', finish: { body: clear('#a8acb6', 0.35) } },
  ],

  // --- MOZIcaps: Rotala
  ke780adf3: [
    { name: 'Veil', art: 'rotalaveil', finish: { body: { c: '#fadcde', clear: 0.5, matte: true } } },
    { name: 'Mint', art: 'rotalamint', finish: { body: { c: '#2a9082', clear: 0.45, matte: true } } },
  ],
  // --- MOZIcaps: Avaris
  kf85b17bc: [
    { name: 'Ad Astra', art: 'avarisadastra', finish: { body: { c: '#2a2b33', matte: true } } },
    { name: 'Igno', art: 'avarisigno', finish: { body: { c: '#2c2624', matte: true } } },
  ],
  // --- MOZIcaps: Telorr
  kb4a57a34: [
    { name: 'Carnage', art: 'telorrcarnage', finish: { body: { c: ['#f2f0ec', '#e6e2e0'], mix: 'marble', clear: 0.35, matte: true } } },
    { name: 'Sui', art: 'telorrsui', finish: { body: { c: '#98ccd6', clear: 0.35, matte: true } } },
  ],
  // --- MOZIcaps: Balath
  k350c4e84: [
    { name: 'Ferric', art: 'balathferric', finish: { body: '#dedcda' } },
  ],
  // --- MOZIcaps: Ergaux
  kdce4354a: [
    { name: 'Antares', art: 'ergauxantares', finish: { body: { c: '#c4b830', clear: 0.35, matte: true } } },
  ],
  // --- MOZIcaps: Malaxis
  k17a73cb0: [
    { name: 'Chroma', art: 'malaxischroma', finish: { body: { c: '#2a2b30', matte: true } } },
  ],
  // --- MOZIcaps: Otatea
  ke310675a: [
    { name: 'Gold', art: 'otateagold', finish: { body: '#e2dcd4' } },
  ],
  // --- MOZIcaps: Syllaion
  kbd88c72b: [
    { name: 'Au', art: 'syllaionau', finish: { body: { c: '#2a2b32', matte: true } } },
  ],
  // --- MOZIcaps: Tentyra
  k383a8393: [
    { name: 'Chalcolithic', art: 'tentyrachalcolithic', finish: { body: { c: '#2a2b30', matte: true } } },
  ],
  // --- MOZIcaps: Collabs
  k7ffbbf74: [
    { name: 'GMK Soyamilk', art: 'collabssoyamilk', finish: { body: clear('#ecd4a2', 0.3) } },
    { name: 'GMK Zen Pond', art: 'collabszenpond', finish: { body: { c: '#285470', matte: true } } },
    { name: 'GMK Handarbeige', art: 'collabshandarbeige', finish: { body: clear('#f2e2d0', 0.4) } },
    { name: 'ePBT Winter Breath - Zephyr', art: 'collabszephyr', finish: { body: clear('#a2beb4', 0.25) } },
    { name: 'Domikey Ghost', art: 'collabsghost', finish: { body: clear('#54585f', 0.35), window: '#8c9298' } },
  ],
  // --- CozCaps: Big Mouth
  ke9040d9f: [
    { name: 'Unnamed 1', finish: { body: '#74cc84' } },
    { name: 'Unnamed 4', finish: { body: flaked('#5a5254', '#e8e0dc', 0.2), horn: '#a42834', eye: '#1c8a3a', tongue: '#3cc4ec', foot: '#a42834' } },
    { name: 'Unnamed 6', finish: { body: { c: ['#b4962a', '#a49a30', '#76903a'], mix: 'fade', axis: 'y', flake: '#e0dc70', density: 0.25 }, base: clear('#28406c', 0.25), eye: flaked('#a08a28', '#e0dc70', 0.2), horn: flaked('#94923c', '#e0dc70', 0.2), tongue: '#34507c' } },
    { name: 'Unnamed 8', finish: { body: '#f2d6c6', horn: '#a8cadc', eye: '#b8d8e2', tongue: '#a8d4e4' } },
    { name: 'Unnamed 9', finish: { body: '#4a3e3c', horn: '#e4481c', eye: '#2c74cc', tongue: '#d84478' } },
  ],
  // --- CozCaps: CapNaps
  k467096d4: [
    { name: 'Unnamed 8', finish: { body: '#34323a', pad: '#e090dc', mouse: '#c4b094' } },
    { name: 'Unnamed 14', finish: { body: '#2cb0ee', pad: '#f4b050' } },
    { name: 'Unnamed 13', finish: { body: '#5a2c6c', pad: '#8ae860', mouse: '#d4dcd8' } },
    { name: 'Unnamed 6', finish: { body: '#c0dcdc', pad: flaked('#2c605c', '#7cc0c8', 0.3), mouse: '#1c4840' } },
    { name: 'Unnamed 22', finish: { body: metal('#b43c44') } },
  ],
  // --- CozCaps: Control Freak
  k4b90c8c7: [
    { name: 'Unnamed 1', finish: { body: '#f2dcd2', base: '#35333a', left: '#ece0a4', tooth: '#e8e6e2', gap: '#3a3230', jaw: '#6a5248' } },
    { name: 'Unnamed 9', finish: { body: flaked('#665654', '#ece0dc', 0.18), base: '#3a3438', left: '#34b0e0', right: '#28823c', pupil: '#2a2a30', tooth: '#75625e', tongue: '#cc2c40' } },
    { name: 'Unnamed 10', finish: { body: '#a4c8ec', base: '#94b8e0', left: '#5cc8c4', pupil: '#a4dcdc', tongue: '#b0d2f4' } },
    { name: 'Unnamed 12', finish: { body: '#5c3e34', base: '#33313a', left: '#e08c34', pupil: '#4a2c24', lip: '#e08c34', tooth: '#4c3c3a', jaw: '#a09088', maw: '#2a2224' } },
    { name: 'Unnamed 15', finish: { body: { c: ['#94d8a0', '#84cc94'], mix: 'marble' }, base: '#48b064', tongue: '#74d08a' } },
  ],

  // --- CozCaps: One Eye
  k192d3693: [
    { name: 'Unnamed 21', finish: { body: '#2b2829', head: '#3a3233', eye: '#4676b8', arm: '#e8468f', lip: '#f05a1c' } },
    { name: 'Unnamed 14', finish: { body: { c: '#463a3a', flake: '#b9a7a4', density: 0.12 }, eye: '#189238', arm: '#38c3ea', lip: '#c22238' } },
    { name: 'Unnamed 2', finish: { body: { c: '#a8cfe6', clear: 0.4 }, head: { c: '#3fd0a4', clear: 0.2 }, lip: { c: '#b4d8ea', clear: 0.3 }, teeth: { c: '#a4d8dc', clear: 0.3 } } },
    { name: 'Unnamed 15', finish: { body: '#2a2627', head: '#f0dcd0', arm: '#efe6bd', teeth: '#f2e6dc' } },
    { name: 'Unnamed 18', finish: { body: { c: '#274f8e', clear: 0.3 }, head: { c: '#7f9a24', flake: '#e4ea6a', density: 0.4 }, teeth: { c: '#44607a', clear: 0.3 }, lip: { c: '#3a5f92', clear: 0.3 } } },
  ],
  // --- CozCaps: The ALTernative
  k2ef750a9: [
    { name: 'Unnamed 6', finish: { body: '#302c2c', head: '#443836', eye: '#3f7cc8', patch: '#f0499c', tooth: '#f05824', gap: '#1b1718' } },
    { name: 'Unnamed 15', finish: { body: '#3b3535', head: { c: '#4d4342', flake: '#e8e2de', density: 0.16 }, eye: '#2c8a34', patch: '#3cbdee', tooth: '#c8283c', gap: '#1f1a1b' } },
    { name: 'Unnamed 2', finish: { body: '#2a2829', head: '#f2ddd2', eye: '#ece4b0', tooth: '#f4e6dc', gap: '#c9b0a6' } },
    { name: 'Unnamed 4', finish: { body: { c: '#9cc8ee', clear: 0.2 }, eye: { c: '#53d6b4', clear: 0.2 }, gap: '#74a8da' } },
    { name: 'Unnamed 8', finish: { body: { c: '#1f3f9a', clear: 0.35 }, head: { c: '#6f8636', flake: '#dfe27a', density: 0.35 }, lip: { c: ['#d8c22c', '#76883a', '#76883a', '#d8c22c'], mix: 'fade', axis: 'x' }, tooth: '#8fa0b4', gap: '#27407c' } },
  ],
  // --- CozCaps: Volkeyno
  ke879135d: [
    { name: 'Golkeynoe', finish: { body: metal('#d8b13a'), pit: '#2c3a34' } },
    { name: 'Unnamed 1', finish: { body: { c: '#1667d8', clear: 0.35 }, snow: '#ffffff', pit: '#2f74cc' } },
    { name: 'Unnamed 6', finish: { body: { c: '#3a3d42', flake: '#8d959c', density: 0.2 }, snow: '#ffffff', pit: '#3c6aa8' } },
    { name: 'Unnamed 3', finish: { body: { c: ['#c22fd8', '#c22fd8', '#4a3a5c', '#4a3a5c'], mix: 'fade', axis: 'z', clear: 0.3 }, snow: '#ffffff', pit: '#3e6f9e' } },
    { name: 'Unnamed 11', finish: { body: { c: '#17905c', clear: 0.35, flake: '#7fe0b0', density: 0.08 }, snow: '#f2ddd2' } },
  ],
  // --- CozCaps: Coz Bot
  k84060cb1: [
    { name: 'Unnamed 5', finish: { body: '#343132', plate: '#3b2f2c', eye: '#3a86dc', eye2: '#c22a5c', mouth: '#dcea3a', knob: '#3a86dc' } },
    { name: 'Unnamed 6', finish: { body: '#3f3a3a', plate: { c: '#463a38', flake: '#f0ece8', density: 0.2 }, eye: '#1f7a30', eye2: '#35b4de', mouth: '#a82030', knob: '#a82838', ear: '#35b4de', ear2: '#1f7a30' } },
    { name: 'Unnamed 10', finish: { body: '#302d2d', plate: '#f08a28' } },
    { name: 'Unnamed 7', finish: { body: { c: '#7fa4c4', clear: 0.35 }, plate: { c: '#34c49a', clear: 0.15 }, knob: { c: '#a9c4d8', clear: 0.35 } } },
    { name: 'Unnamed 13', finish: { body: metal('#dca63c') } },
  ],
  // --- CozCaps: Steve
  k2c40e6df: [
    { name: 'Unnamed 10', finish: { body: '#3d393a', face: '#3f7fd8', eye: '#e2f03c', cigar: '#d02668' } },
    { name: 'Unnamed 3', finish: { body: '#343334', face: '#f04a1c' } },
    { name: 'Unnamed 11', art: 'stevepatina', finish: { body: metal('#d6a23c') } },
    { name: 'Unnamed 7', finish: { body: { c: '#6fd880', clear: 0.2 }, eye: '#86dca0', cigar: { c: '#cfe6c4', clear: 0.35 } } },
    { name: 'Unnamed 6', finish: { body: { c: '#6d2a52', clear: 0.35 }, face: { c: '#8a2c44', flake: '#ff7a4a', density: 0.35 }, cigar: { c: '#a83480', clear: 0.3 } } },
  ],
  // --- CozCaps: Mo
  kb611d36c: [
    { name: 'Unnamed 13', finish: { body: '#1f55a0', plate: '#f2503a', ear: '#5f96d0' } },
    { name: 'Unnamed 17', finish: { body: { c: '#b81458', clear: 0.4 }, plate: { c: '#75587a', flake: '#d8a8d8', density: 0.25 }, nose: '#2a1a36', stache: metal('#c06a4c'), lips: '#54406a', goatee: metal('#9a4a3c'), ear: { c: '#ee4a84', clear: 0.3 } } },
    { name: 'Unnamed 14', finish: { body: '#8fd02c', plate: '#2e2e30', ear: '#b4e45c' } },
    { name: 'Unnamed 4', art: 'mopatch', finish: { body: { c: '#158a9c', clear: 0.15 }, plate: '#242222', lips: '#f27a86', goatee: { c: '#38a8cc', clear: 0.2 }, ear: '#5cc6d4' } },
    { name: 'Unnamed 7', finish: { body: '#d06a34', plate: '#48433f', nose: '#d47a44', stache: '#6d6865', lips: '#5b5552', ear: '#d88450' } },
  ],
  // --- CozCaps: All In Caps
  k7fd137e1: [
    { name: 'Unnamed 4', finish: { body: '#3c3a3b', plate: '#3f78d6', card: '#b82860', card2: '#c6e63a', pip: '#7cb87a' } },
    { name: 'Unnamed 2', finish: { body: '#353536', plate: '#f59a34' } },
    { name: 'Unnamed 8', finish: { body: { c: '#8fbcd8', clear: 0.35 }, plate: { c: '#a9dcec', clear: 0.2 }, card: { c: '#54c8ac', clear: 0.15 } } },
    { name: 'Unnamed 3', finish: { body: { c: '#17804e', clear: 0.35 }, plate: { c: '#6d5b54', flake: '#b8a89e', density: 0.15 } } },
    { name: 'Unnamed 10', finish: { body: { c: '#7a2848', clear: 0.3 }, plate: { c: '#8f4a54', flake: '#e8a090', density: 0.25 }, pip: '#5c2432' } },
  ],
  // --- Artkey: Mastiv
  kfbdc556b: [
    { name: 'Reanimated', art: 'mastivspots', finish: { body: '#dc5a30', skin: '#64c258', jowl: '#6cc654', eye: '#d8a83a', pupil: '#8a2c14', nose: '#3c4a5c', mouth: '#15201c', hose: '#56625e', paw: '#c79a26', can: '#5c6672', light: '#9ad22c', ear: { c: '#8ff08a', glow: '#8ff08a' }, crown: '#a83a7c', trim: '#d2f4dc', drip: '#cfd63c' } },
    { name: 'The Dogfather', finish: { body: '#3b3532', skin: '#7c4c3c', jowl: '#8a5240', eye: '#e6e0d6', pupil: '#4a3428', nose: '#1c1617', mouth: '#1f1816', hose: '#b88a38', paw: '#a06a58', can: '#5a5550', light: '#b8934e', ear: '#4a4340', crown: '#efe2c4', trim: '#4c4440', drip: '#f25a2c', fur: '#7c7a78' } },
    { name: 'Swarm Sovereign', art: 'mastivcells', finish: { body: '#4b40a0', skin: '#2b2a40', jowl: '#474f57', eye: { c: '#d8321c', flake: '#ff9a5c', density: 0.3 }, pupil: '#1c1a22', nose: '#24262e', mouth: '#2c2620', hose: '#8fe02c', paw: '#3f9a30', can: '#4a3fa8', light: '#a4d42e', ear: '#c4e4c8', crown: '#5d5286', trim: '#a8825a', drip: '#c02a24' } },
  ],
  // --- Artkey: Leo
  kafa894f5: [
    { name: 'Leo K.Caprio', art: 'leoornament', finish: { body: '#2c3650', skin: '#f0bfa4', hair: '#5a3528', star: metal('#d6a350'), nose: '#b03a40', muzzle: '#f4dcce', eye: '#cfc8bc', pupil: '#241c1c', teeth: '#b4aa9c', can: '#e8e2dc', ring: metal('#cc9446'), hub: '#3a2c28', collar: '#e4ded6', gold: metal('#c8964a'), ear: '#d89c84' } },
  ],
  // --- Artkey: Nanoform Beowulf
  k36808346: [
    { name: 'Snuggle Squad Nanoform Beowulf', art: 'nanobeowulfcross', finish: { body: '#3a78a6', skin: '#7c4426', panel: '#a8642c', ear: '#9a5a2a', muzzle: '#d09a5e', nose: '#1c1518', cheek: '#8a4028', paw: '#a55c2e', cup: '#e23a26', patch: '#e6cf9e', stitch: '#1d1512', seam: '#8fc4dc', button: '#d8622a' } },
  ],

  // --- Artkey: Nanoform Hipo
  kb9f50d7: [
    { name: 'Snuggle Squad Nanoform Hipo', finish: { ...NANO_SUIT, fur: '#8f4a28', light: '#d08a56', snout: '#c98468', inner: '#c98258', button: '#4a78b0', patch: '#d8a468' } },
  ],
  // --- Artkey: Nanoform Sirius
  kb81af018: [
    { name: 'Snuggle Squad Nanoform Sirius', finish: { ...NANO_SUIT, fur: '#8a4a1e', light: '#d8935a', muzzle: '#f0dcc8', inner: '#6e3a20', spot: '#dca874', patch: '#6a3c36', tongue: '#d8261e' } },
  ],
  // --- Artkey: Nanoform Tusk
  k282c753e: [
    { name: 'Snuggle Squad Nanoform Tusk', finish: { ...NANO_SUIT, fur: '#94501f', light: '#c87a40', patch: '#2c68a4', inner: '#7c4626', grey: '#a8785c' } },
  ],
  // --- Artkey: Droplet Bros
  k3e77bf22: [
    { name: 'Droplet Bros Veilo', finish: { body: '#e8401e', tip: { c: '#f6802e', clear: 0.3 }, face: '#7e3c36', eye: '#6cc444', band: '#7a2c24', ring: '#f08a1e', core: '#1c1618', arm: '#f08a1e', hand: '#f0ece8', cuff: '#1c1618', mark: '#e8dcd8' } },
    { name: 'Droplet Bros Fumio', finish: { body: '#eea41c', tip: { c: '#e4e43c', clear: 0.35 }, face: { c: '#7c7a80', metal: true }, eye: '#d42a1c', ring: '#dc3420', core: '#f0b030', arm: '#eea41c', hand: '#34343a', cuff: '#f0ece4', mark: '#f4e6c4' } },
    { name: 'Droplet Bros Plumo', finish: { body: '#5a30b4', tip: { c: '#a468dc', clear: 0.35 }, face: '#2a262c', band: '#d83020', ring: '#62d23c', core: '#e87a28', arm: '#5a30b4', hand: '#26222a', cuff: '#62d23c', mark: '#ece8f0' } },
    { name: 'Droplet Bros Wiiso', art: 'dropletspots', finish: { body: '#2a282c', tip: { c: '#6a686e', metal: true }, face: '#d8d4d4', band: '#b83428', ring: '#1c1a1e', core: '#4a464c', arm: '#2a282c', hand: '#3a383e', cuff: '#5a585e', mark: '#ece8e8' } },
  ],
  // --- Artkey: Beowulf
  kd3250838: [
    { name: 'Frostbjorn', art: 'beofrost', finish: { body: '#4c5866', fur: { c: ['#eef2f4', '#c4dce6'], mix: 'marble' }, muzzle: '#ece4de', nose: '#7a2e22', visor: { c: ['#38a4dc', '#8cd4ee', '#2c88cc'], mix: 'marble' }, inner: '#9a5a48', ring: '#5a6270', cross: '#ccd4da', mouth: '#4a2420' } },
    { name: 'Pinata Fiesta', art: 'beopaper', finish: { body: '#c8307c', fur: '#2f8ad0', muzzle: '#e8b888', nose: '#eec49c', ring: '#a87848', cross: '#ec4cb4', eye: '#f4f0ee', horn: '#dc2c2c', hair: '#e84a8c', lid: '#d87cc0' } },
    { name: 'Inferno Horns', finish: { body: '#5a2024', fur: '#c42a1e', muzzle: '#dcc096', nose: '#cfae84', inner: '#d83c2c', ring: '#c8c6c8', cross: '#d8302a', eye: '#a08478', horn: '#e4e0dc', hair: { c: ['#f0a440', '#f06a3c', '#e8487c'], mix: 'fade', axis: 'x' }, lid: '#3e2220' } },
    { name: 'Rabbit Hole', finish: { body: { c: ['#3a2a24', '#8a6a2c'], mix: 'marble' }, fur: '#e05c66', muzzle: '#f09ca2', nose: '#d42420', ring: '#c89c38', cross: '#e4e0dc', horn: '#ece8e4', hair: '#cc2420', lid: '#4c9ca0', gold: '#eab43c' } },
    { name: 'Neo Bushido', finish: { body: '#5c5a78', fur: '#b4aed0', muzzle: '#4a4658', nose: '#25222c', inner: '#3a3650', ring: '#c0bad8', cross: '#4c4a60', eye: '#d83440', gold: '#a8703c' } },
  ],
  // --- Artkey: Fan Creations
  kd59ee0c8: [
    { name: 'Choco Jack Bald Created by: Darth Tater', finish: { body: '#a4502c', beard: { c: '#a8522e', flake: '#e8a060', density: 0.06 } } },
    { name: 'Triple Jack Bald Created by: Darth Tater', art: 'fanveins', finish: { body: '#52261e', beard: '#eceae6', eye: '#f4c412' } },
    { name: 'White Chocolate Present Created by: Darth Tater', finish: { body: '#f0e6ae' } },
    { name: 'Chocolate Present Created by: Darth Tater', finish: { body: '#5c2c22' } },
    { name: 'Choco Jack Bald Mold Created by: Darth Tater', finish: { body: { c: ['#c8941e', '#5a3c12'], mix: 'marble', clear: 0.45 }, beard: { c: ['#d8a024', '#7a4a16'], mix: 'fade', axis: 'z', clear: 0.45 }, brow: { c: '#4a3a18', clear: 0.2 }, eye: '#4a9a2c' } },
  ],
  // --- MelonKeys: Aviator v2
  k629c7b2e: [
    { name: 'Christmas', art: 'aviatortuft', finish: { body: '#4a2422', strap: '#d03426', goggle: '#4fae9c', lens: '#2c6c64', skin: '#ecd8b0', hair: '#3f9488', teeth: '#f0ece4', cigar: '#c42a24', tape: '#f0ece4' } },
    { name: 'Bloody', art: 'aviatorbloody', finish: { body: '#5a2422', strap: '#e84430', goggle: '#4fb8a4', lens: '#2f7f74', skin: '#f2d292', hair: '#3f9e90', teeth: '#f4ecd8', cigar: '#c8301e', tape: '#f4ecd8' } },
  ],

  // --- MelonKeys: Dragon
  k775acdf8: [
    { name: 'Blue-Eyes White Dragon', finish: { body: '#a4bccf', head: '#e9edf0', deep: '#3a78b0', claw: '#f0eee6', eye: '#3ce0cc', maw: '#1c3860', tooth: '#f4f0e6' } },
  ],
  // --- MelonKeys: Hurricane
  kaa395a06: [
    { name: 'Christmas', finish: { body: '#4a2423', beak: '#f8e6bc', band: '#eee6e6', trim: '#cc3030', hat: '#1f4a3a', check: '#eee6e6', plume: '#2c7c70', feather: '#eee6e6', gape: '#e4d2a0' } },
  ],
  // --- MelonKeys: NitroSquad: Boy
  k643885ed: [
    { name: 'Christmas', finish: { body: '#1e3836', face: '#fcead0', panel: '#3f9488', lock: '#d83430', horn: '#eee6e2', iris: '#24604f', bionic: '#d02c2c', mask: '#6c2a28', disc: '#3a9488' } },
  ],
  // --- MelonKeys: NitroSquad: Girl
  k987e31f5: [
    { name: 'Christmas', finish: { body: '#1e3432', face: '#fcead0', panel: '#2f8a7c', lock: '#d83430', horn: '#eee6e2', iris: '#24604f', mask: '#6c2a28', disc: '#2f8a7c' } },
  ],
  // --- MelonKeys: Odin
  k8e396595: [
    { name: 'HFO', finish: { body: '#5a483c', face: '#7cdcb0', beard: '#9a6abc', rim: '#c4ac8a', wing: '#cdb39c', patch: '#ecd0c0', gem: '#4cb48c' } },
  ],
  // --- MelonKeys: Silent Magician
  k33f88d75: [
    { name: 'OG', finish: { body: '#eceae4', face: '#fce8d8', hat: '#eef0ea', hair: '#aaa2b4', trim: '#1c78c8', gem: '#84e0d0', iris: '#e02c50', pupil: '#1c3c98', shade: '#8c5cac' } },
  ],
  // --- MelonKeys: Spiky
  k7c2c36b5: [
    { name: 'Atomic', finish: { body: '#62b8f0', nose: '#20242c', eye: '#e8e010', tooth: '#50c8cc', maw: '#141c28', bone: '#1c2c4c', collar: '#1c2844' } },
  ],
  // --- MelonKeys: Tourguide
  kf6aff71e: [
    { name: 'OG', art: 'tourguidedip', finish: { body: '#2a3464', face: '#fee8d4', hair: '#e8242c', bun: '#8c5cb0', skull: '#e4dccc', strap: '#e8e0d4', blush: '#f08888' } },
  ],
  // --- PrimeCaps: H.R. Gigenstuff
  k4f0be632: [
    { name: 'Predalien', art: 'gigenooze', finish: { body: '#6c6444', dome: marble('#d8c8b0', '#a48c70', '#e4dac8'), lip: '#a89474', tongue: '#8c4c4c', skull: '#dcd4c4', goo: '#48c428', rib: '#6a6440', plait: '#2c2c30', eye: '#8c8468' } },
    { name: 'Taken for Granite', finish: { body: marble('#8c8c8c', '#4c4c4c', '#b4b4b0'), dome: { c: '#a88c14', clear: 0.3 }, lip: '#9c9890', tongue: '#8c8880', skull: '#c0beb8', goo: '#2c6c28', rib: '#3c3c3c', plait: '#8c7440', eye: '#dcd8d0' } },
  ],
  // --- PrimeCaps: Al Bumen x XenoLurv
  kf0928b82: [
    { name: 'StarChild', art: 'albumenstarchild', finish: { body: '#e01c1c', visor: '#c8a494', eye: '#d4dcdc', knob: '#cc1818', strap: '#1c1a1c' } },
  ],

  // --- PrimeCaps: Keylameet
  ka261d187: [
    { name: 'Twilight Glen', finish: { body: metal('#4c4a5a'), horn: metal('#54525f'), neck: { c: '#33313b', matte: true }, eye: { c: ['#3c8a3c', '#5cae50'], mix: 'marble', clear: 0.3 } } },
  ],
  // --- PrimeCaps: MahJaw
  k7a880acb: [
    { name: 'Primordium', finish: { body: { c: ['#b48460', '#d0a07c', '#dcbca0'], mix: 'fade', axis: 'z', clear: 0.5 }, lip: '#d87c88', gum: '#c03c50', tongue: '#ec6078', tooth: '#efe0c4', bud: '#a8142c', speck: '#ecd8c8' } },
  ],
  // --- PrimeCaps: Shellby
  ka55d4268: [
    { name: 'Unnamed 1', finish: { body: '#d8362c', shell: '#e44428', skin: '#e8543c', claw: '#e04830', eye: '#141216', star: '#1c9cdc', barnacle: '#dce8f8' } },
    { name: 'Unnamed 2', finish: { body: '#8c8e92', shell: '#f0641c', skin: '#ecbc90', mouth: '#b87c54', claw: '#dc4c20', eye: '#141216', star: '#2c7cbc', barnacle: '#e8e8ec' } },
    { name: 'Unnamed 3', finish: { body: '#34248c', shell: '#38289c', skin: '#3c2ca0', claw: '#402ca4', eye: '#3cc8f0', star: '#38bcec', barnacle: '#ec74b8' } },
    { name: 'Unnamed 4', finish: { body: { c: ['#2060c8', '#4c3cc0', '#6c34b8'], mix: 'fade', axis: 'z', clear: 0.3 }, shell: { c: ['#8c34b8', '#e838a0', '#f43c94'], mix: 'fade', axis: 'z', clear: 0.3 }, skin: '#f43c98', claw: { c: ['#a434b4', '#e8389c', '#f04098'], mix: 'fade', axis: 'z' }, eye: '#f42850', star: '#e42c70', barnacle: '#e45cb0' } },
    { name: 'Lombard', finish: { body: { c: ['#a41880', '#c82098'], mix: 'fade', axis: 'z', clear: 0.3 }, shell: '#ec28b0', skin: '#f030b4', claw: '#f038b8', eye: '#f6f2f4', star: '#ec4c68', barnacle: '#f4eef2' } },
  ],
  // --- PrimeCaps: Triton
  k15b09e7b: [
    { name: 'Gamma Ray', finish: { body: { c: '#2a2a33', matte: true }, frame: '#3a3a46', glass: { c: ['#1c8c3c', '#2ca850'], mix: 'marble', clear: 0.4, flake: '#8cf4e8', density: 0.18 } } },
  ],
  // --- PrimeCaps: Xenoskull
  kf202648c: [
    { name: 'Fleshkebab', finish: { body: { c: ['#c0142c', '#dc2038', '#e03c50'], mix: 'marble', clear: 0.4 }, bone: '#ece0d0', shade: '#a08c80', socket: '#d84c60', boil: '#f07884' } },
  ],
  // --- PrimeCaps: SA R3
  keb2fe1fe: [
    { name: 'Coffee Bean', finish: { base: clear('#a05c34', 0.5), body: clear('#f4ece8', 0.4), glass: '#ece4e0', food: '#8c4420', dark: '#2c140c' } },
    { name: 'Pancake', finish: { body: clear('#f0f4f6', 0.4), glass: '#ecebe6', food: '#eccc90', dark: '#54200c', light: '#9ccc28' } },
    { name: 'Egg in a hole', finish: { body: clear('#f0f3f3', 0.4), glass: '#ece8e0', food: '#e07c2c', dark: { c: '#f4b86c', flake: '#e08c3c', density: 0.1 }, light: '#fbf4e8', yolk: '#f8d020' } },
    { name: 'Gingerbread man', finish: { body: clear('#f2e8f6', 0.4), glass: '#f6f0fa', food: '#b0441c', dark: '#dc1c14', green: '#0c6850' } },
    { name: 'Unnamed 1', finish: { base: '#1c1c20', body: clear('#f4f6f4', 0.4), glass: '#e0e4e0', light: '#f6f6e4', yolk: '#f8b41c', green: '#e4dc64', food: { c: '#dc3420', flake: '#f0a848', density: 0.25 }, rind: '#eca828' } },
  ],
  // --- Hello Caps: Build-a-Bongo
  k84b98b18: [
    { name: 'OG', finish: { body: '#f2ede2', ear: '#ccc2ba', eye: { c: '#1c2026', matte: true }, core: '#8c827c' } },
    { name: 'Geekhack', finish: { body: { c: '#383838', matte: true }, inner: { c: '#808a90', matte: true }, eye: { c: '#f4501c', matte: true }, pad: '#8c989c', lip: '#484a48' } },
  ],
  // --- Hello Caps: Apawstle
  ka86c9a5a: [
    { name: 'Sculpt', finish: { body: { c: '#8a72cc', matte: true }, eye: { c: '#64509c', matte: true }, pad: '#a896e0' } },
  ],
  // --- Hello Caps: Conga Kitty
  ke5f2cfc9: [
    { name: 'OG', finish: { body: { c: '#faf7f2', matte: true, clear: 0.12 }, inner: { c: '#f498ac', matte: true }, eye: { c: '#1c242a', matte: true } } },
  ],
};
