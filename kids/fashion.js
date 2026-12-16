// Le Studio de mode — wardrobe data and the doll drawing (original art, simple shapes).
(function () {
  const CLOTHES = [
    { id: 'robe', fr: 'robe', g: 'f', art: 'la', slot: 'dress', cat: 'robe', de: 'das Kleid', uk: 'сукня', c: '#f472b6' },
    { id: 'robelongue', fr: 'robe longue', g: 'f', art: 'la', slot: 'dress', cat: 'robe', de: 'das lange Kleid', uk: 'довга сукня', c: '#7b4fd6' },
    { id: 'tshirt', fr: 't-shirt', g: 'm', art: 'le', slot: 'top', cat: 'haut', de: 'das T-Shirt', uk: 'футболка', c: '#ffffff' },
    { id: 'chemise', fr: 'chemise', g: 'f', art: 'la', slot: 'top', cat: 'haut', de: 'das Hemd / die Bluse', uk: 'сорочка', c: '#1f46d6' },
    { id: 'pull', fr: 'pull', g: 'm', art: 'le', slot: 'top', cat: 'haut', de: 'der Pullover', uk: 'светр', c: '#e8262b' },
    { id: 'jupe', fr: 'jupe', g: 'f', art: 'la', slot: 'bottom', cat: 'bas', de: 'der Rock', uk: 'спідниця', c: '#ff8a1f' },
    { id: 'pantalon', fr: 'pantalon', g: 'm', art: 'le', slot: 'bottom', cat: 'bas', de: 'die Hose', uk: 'штани', c: '#1d1d1f' },
    { id: 'short', fr: 'short', g: 'm', art: 'le', slot: 'bottom', cat: 'bas', de: 'die kurze Hose', uk: 'шорти', c: '#2f9e44' },
    { id: 'baskets', fr: 'baskets', g: 'f', pl: true, art: 'les', slot: 'shoes', cat: 'pieds', de: 'die Turnschuhe', uk: 'кросівки', c: '#ffffff' },
    { id: 'bottes', fr: 'bottes', g: 'f', pl: true, art: 'les', slot: 'shoes', cat: 'pieds', de: 'die Stiefel', uk: 'чоботи', c: '#1d1d1f' },
    { id: 'sandales', fr: 'sandales', g: 'f', pl: true, art: 'les', slot: 'shoes', cat: 'pieds', de: 'die Sandalen', uk: 'сандалі', c: '#ffd21f' },
    { id: 'chapeau', fr: 'chapeau', g: 'm', art: 'le', slot: 'hat', cat: 'tete', de: 'der Hut', uk: 'капелюх', c: '#ffd21f' },
    { id: 'casquette', fr: 'casquette', g: 'f', art: 'la', slot: 'hat', cat: 'tete', de: 'die Kappe', uk: 'кепка', c: '#1f46d6' },
    { id: 'couronne', fr: 'couronne', g: 'f', art: 'la', slot: 'hat', cat: 'tete', de: 'die Krone', uk: 'корона', c: '#ffd21f' },
    { id: 'lunettes', fr: 'lunettes', g: 'f', pl: true, art: 'les', slot: 'glasses', cat: 'acc', de: 'die Brille', uk: 'окуляри', c: '#e8262b' },
    { id: 'echarpe', fr: 'écharpe', g: 'f', art: "l'", slot: 'scarf', cat: 'acc', de: 'der Schal', uk: 'шарф', c: '#2f9e44' },
    { id: 'sac', fr: 'sac', g: 'm', art: 'le', slot: 'bag', cat: 'acc', de: 'die Tasche', uk: 'сумка', c: '#7b4fd6' },
    // unlocked one by one with good answers
    { id: 'tutu', lock: 1, fr: 'tutu', g: 'm', art: 'le', slot: 'bottom', cat: 'bas', de: 'das Tutu', uk: 'пачка', c: '#f472b6' },
    { id: 'noeud', lock: 1, fr: 'nœud', g: 'm', art: 'le', slot: 'hat', cat: 'tete', de: 'die Schleife', uk: 'бантик', c: '#e8262b' },
    { id: 'ballerines', lock: 1, fr: 'ballerines', g: 'f', pl: true, art: 'les', slot: 'shoes', cat: 'pieds', de: 'die Ballerinas', uk: 'балетки', c: '#f472b6' },
    { id: 'veste', lock: 1, fr: 'veste', g: 'f', art: 'la', slot: 'top', cat: 'haut', de: 'die Jacke', uk: 'куртка', c: '#1f46d6' },
    { id: 'collier', lock: 1, fr: 'collier', g: 'm', art: 'le', slot: 'neck', cat: 'acc', de: 'die Halskette', uk: 'намисто', c: '#ffd21f' },
    { id: 'ailes', lock: 1, fr: 'ailes', g: 'f', pl: true, art: 'les', slot: 'back', cat: 'acc', de: 'die Flügel', uk: 'крила', c: '#f472b6' },
    { id: 'legging', lock: 1, fr: 'legging', g: 'm', art: 'le', slot: 'bottom', cat: 'bas', de: 'die Leggings', uk: 'легінси', c: '#7b4fd6' },
    { id: 'bonnet', lock: 1, fr: 'bonnet', g: 'm', art: 'le', slot: 'hat', cat: 'tete', de: 'die Mütze', uk: 'шапка', c: '#e8262b' },
    { id: 'salopette', lock: 1, fr: 'salopette', g: 'f', art: 'la', slot: 'dress', cat: 'robe', de: 'die Latzhose', uk: 'комбінезон', c: '#1f46d6' },
    { id: 'cape', lock: 1, fr: 'cape', g: 'f', art: 'la', slot: 'back', cat: 'acc', de: 'der Umhang', uk: 'плащ', c: '#e8262b' },
    { id: 'gilet', lock: 1, fr: 'gilet', g: 'm', art: 'le', slot: 'top', cat: 'haut', de: 'die Strickjacke', uk: 'кофта', c: '#2f9e44' },
    { id: 'sacados', lock: 1, fr: 'sac à dos', g: 'm', art: 'le', slot: 'bag', cat: 'acc', de: 'der Rucksack', uk: 'рюкзак', c: '#ff8a1f' },
    { id: 'jupelongue', lock: 1, fr: 'jupe longue', g: 'f', art: 'la', slot: 'bottom', cat: 'bas', de: 'der lange Rock', uk: 'довга спідниця', c: '#2f9e44' },
    { id: 'serretete', lock: 1, fr: 'serre-tête', g: 'm', art: 'le', slot: 'hat', cat: 'tete', de: 'der Haarreif', uk: 'обруч', c: '#ffd21f' },
    { id: 'chaussures', lock: 1, fr: 'chaussures', g: 'f', pl: true, art: 'les', slot: 'shoes', cat: 'pieds', de: 'die Schuhe', uk: 'туфлі', c: '#e8262b' },
    { id: 'debardeur', lock: 1, fr: 'débardeur', g: 'm', art: 'le', slot: 'top', cat: 'haut', de: 'das Top', uk: 'майка', c: '#ffd21f' },
    { id: 'manteau', lock: 1, fr: 'manteau', g: 'm', art: 'le', slot: 'top', cat: 'haut', de: 'der Mantel', uk: 'пальто', c: '#8d8d8d' },
    { id: 'gants', lock: 1, fr: 'gants', g: 'm', pl: true, art: 'les', slot: 'hands', cat: 'acc', de: 'die Handschuhe', uk: 'рукавички', c: '#e8262b' }
  ];
  const UNLOCK_ORDER = CLOTHES.filter(i => i.lock).map(i => i.id);
  const SLOT_DEFAULT = { glasses: 'lunettes', scarf: 'echarpe', bag: 'sac' };
  const idOf = (slot, v) => v && (v.id || SLOT_DEFAULT[slot]);
  const HAIR = [
    { id: 'long', fr: 'cheveux longs', de: 'lange Haare', uk: 'довге волосся' },
    { id: 'court', fr: 'cheveux courts', de: 'kurze Haare', uk: 'коротке волосся' },
    { id: 'queue', fr: 'queue de cheval', de: 'Pferdeschwanz', uk: 'хвостик' },
    { id: 'boucles', fr: 'cheveux bouclés', de: 'Locken', uk: 'кучері' },
    { id: 'tresses', fr: 'tresses', de: 'Zöpfe', uk: 'кіски' }
  ];
  const HAIR_COLOURS = [
    { id: 'blonds', fr: 'blonds', hex: '#f2c94c', de: 'blond', uk: 'світле' },
    { id: 'bruns', fr: 'bruns', hex: '#6b3d1f', de: 'braun', uk: 'каштанове' },
    { id: 'noirs', fr: 'noirs', hex: '#2a1d16', de: 'schwarz', uk: 'чорне' },
    { id: 'roux', fr: 'roux', hex: '#c8551b', de: 'rot', uk: 'руде' },
    { id: 'roses', fr: 'roses', hex: '#f472b6', de: 'rosa', uk: 'рожеве' },
    { id: 'bleus', fr: 'bleus', hex: '#4f7cf0', de: 'blau', uk: 'синє' }
  ];
  const SKINS = ['#f8d9c0', '#eab48f', '#c88a5a', '#8d5524'];
  const dark = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = x => Math.max(0, Math.min(255, Math.round(x * k))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(f).map(x => x.toString(16).padStart(2, '0')).join(''); };
  const ST = 'stroke="rgba(0,0,0,.22)" stroke-width="1.5"';

  // Layers. o = outfit: { skin, hair: {style, c}, dress, top, bottom, shoes, hat, glasses, scarf, bag } each {id, c}
  function hairBack(hs) {
    const c = hs.c, s = hs.style;
    if (s === 'long') return `<path d="M62 70 Q60 30 100 28 Q140 30 138 70 L146 168 Q100 180 54 168 Z" fill="${c}"/>`;
    if (s === 'boucles') { let g = ''; [[64, 60], [60, 90], [66, 120], [136, 60], [140, 90], [134, 120], [80, 132], [120, 132], [100, 138]].forEach(([x, y]) => { g += `<circle cx="${x}" cy="${y}" r="17" fill="${c}"/>`; }); return g; }
    if (s === 'queue') return `<path d="M128 52 Q168 60 158 120 Q152 150 140 160 Q150 120 136 80 Z" fill="${c}"/>`;
    if (s === 'tresses') return `${[70, 130].map(x => [0, 1, 2, 3].map(i => `<ellipse cx="${x}" cy="${112 + i * 15}" rx="9" ry="9" fill="${c}" ${ST}/>`).join('') + `<circle cx="${x}" cy="${176}" r="5" fill="#e8262b"/>`).join('')}`;
    return '';
  }
  function hairFront(hs) {
    const c = hs.c, s = hs.style;
    if (s === 'court') return `<path d="M64 78 Q60 30 100 30 Q140 30 136 78 Q132 60 120 54 Q100 64 76 56 Q68 62 64 78 Z" fill="${c}"/><path d="M64 78 Q62 96 70 104 L72 76 Z M136 78 Q138 96 130 104 L128 76 Z" fill="${c}"/>`;
    if (s === 'boucles') return `<path d="M66 70 Q64 32 100 30 Q136 32 134 70 Q120 50 100 56 Q80 50 66 70 Z" fill="${c}"/>${[[74, 44], [92, 36], [110, 36], [126, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/>`).join('')}`;
    return `<path d="M64 74 Q62 30 100 30 Q138 30 136 74 Q124 50 104 52 Q90 60 64 74 Z" fill="${c}"/>`;
  }
  const face = skin => `<rect x="92" y="98" width="16" height="16" fill="${skin}"/>
    <circle cx="100" cy="70" r="34" fill="${skin}"/>
    <ellipse cx="88" cy="72" rx="4.5" ry="5.5" fill="#2a1d16"/><ellipse cx="112" cy="72" rx="4.5" ry="5.5" fill="#2a1d16"/>
    <circle cx="89.5" cy="70" r="1.6" fill="#fff"/><circle cx="113.5" cy="70" r="1.6" fill="#fff"/>
    <path d="M82 66 l-3 -3 M118 66 l3 -3" stroke="#2a1d16" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="80" cy="84" r="5" fill="#ff8fa3" opacity=".45"/><circle cx="120" cy="84" r="5" fill="#ff8fa3" opacity=".45"/>
    <path d="M91 86 Q100 94 109 86" stroke="#c0392b" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  const bodySkin = skin => `<path d="M70 118 L52 196" stroke="${skin}" stroke-width="13" stroke-linecap="round"/><path d="M130 118 L148 196" stroke="${skin}" stroke-width="13" stroke-linecap="round"/>
    <circle cx="51" cy="200" r="8" fill="${skin}"/><circle cx="149" cy="200" r="8" fill="${skin}"/>
    <path d="M72 112 Q100 104 128 112 L128 220 L72 220 Z" fill="${skin}"/>
    <rect x="80" y="214" width="16" height="104" rx="7" fill="${skin}"/><rect x="104" y="214" width="16" height="104" rx="7" fill="${skin}"/>`;
  const sleeves = (c, long) => long
    ? `<path d="M72 114 L54 196" stroke="${c}" stroke-width="16" stroke-linecap="round"/><path d="M128 114 L146 196" stroke="${c}" stroke-width="16" stroke-linecap="round"/>`
    : `<path d="M72 114 L64 146" stroke="${c}" stroke-width="18" stroke-linecap="round"/><path d="M128 114 L136 146" stroke="${c}" stroke-width="18" stroke-linecap="round"/>`;
  const TOPS = {
    tshirt: c => `${sleeves(c, false)}<path d="M70 112 Q100 104 130 112 L130 220 L70 220 Z" fill="${c}" ${ST}/><path d="M88 108 Q100 118 112 108" stroke="rgba(0,0,0,.2)" stroke-width="2" fill="none"/><circle cx="100" cy="160" r="9" fill="rgba(255,255,255,.45)"/>`,
    chemise: c => `${sleeves(c, true)}<path d="M70 112 Q100 104 130 112 L130 220 L70 220 Z" fill="${c}" ${ST}/><path d="M86 106 L100 124 L114 106 L108 104 L100 114 L92 104 Z" fill="#fff"/><path d="M100 124 V218" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/>${[140, 160, 180, 200].map(y => `<circle cx="104" cy="${y}" r="2.2" fill="#fff"/>`).join('')}`,
    pull: c => `${sleeves(c, true)}<path d="M70 112 Q100 104 130 112 L132 222 L68 222 Z" fill="${c}" ${ST}/><path d="M88 108 Q100 120 112 108" stroke="${dark(c, .8)}" stroke-width="5" fill="none"/><path d="M68 214 H132" stroke="${dark(c, .8)}" stroke-width="6"/><path d="M80 150 l10 10 l10 -10 l10 10 l10 -10" stroke="rgba(255,255,255,.5)" stroke-width="3" fill="none"/>`
  };
  Object.assign(TOPS, {
    veste: c => `${sleeves(c, true)}<path d="M88 110 L112 110 L110 220 L90 220 Z" fill="#fff"/><path d="M70 112 Q84 106 96 108 L94 222 L68 222 Z" fill="${c}" ${ST}/><path d="M130 112 Q116 106 104 108 L106 222 L132 222 Z" fill="${c}" ${ST}/><path d="M96 108 L84 132 L80 112 Z M104 108 L116 132 L120 112 Z" fill="${dark(c, .75)}"/><rect x="74" y="170" width="14" height="10" rx="3" fill="${dark(c, .8)}"/><rect x="112" y="170" width="14" height="10" rx="3" fill="${dark(c, .8)}"/>`,
    manteau: c => `${sleeves(c, true)}<path d="M68 112 Q100 104 132 112 L140 272 L60 272 Z" fill="${c}" ${ST}/><path d="M100 112 V270" stroke="rgba(0,0,0,.25)" stroke-width="2"/><path d="M64 190 H136" stroke="${dark(c, .7)}" stroke-width="7"/><rect x="94" y="184" width="12" height="12" rx="2" fill="#ffd21f"/>${[140, 166, 220, 246].map(y => `<circle cx="92" cy="${y}" r="3" fill="${dark(c, .6)}"/><circle cx="108" cy="${y}" r="3" fill="${dark(c, .6)}"/>`).join('')}<path d="M86 108 L100 128 L114 108" stroke="${dark(c, .7)}" stroke-width="4" fill="none"/>`,
    gilet: c => `${sleeves(c, true)}<path d="M70 112 Q100 104 130 112 L132 222 L68 222 Z" fill="${c}" ${ST}/><path d="M88 108 L100 150 L112 108 Z" fill="#fff"/><path d="M100 150 V220" stroke="${dark(c, .7)}" stroke-width="2"/>${[164, 184, 204].map(y => `<circle cx="104" cy="${y}" r="3" fill="#fff"/>`).join('')}<path d="M68 214 H132" stroke="${dark(c, .8)}" stroke-width="6" stroke-dasharray="3 3"/>`,
    debardeur: c => `<path d="M82 108 L84 124 M118 108 L116 124" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M76 120 Q100 134 124 120 L128 220 L72 220 Z" fill="${c}" ${ST}/><path d="M86 170 q14 10 28 0" stroke="rgba(255,255,255,.55)" stroke-width="4" fill="none"/>`
  });
  const BOTTOMS = {
    jupe: c => `<path d="M72 208 L128 208 L146 266 Q100 276 54 266 Z" fill="${c}" ${ST}/><path d="M86 214 L80 268 M100 214 V272 M114 214 L120 268" stroke="rgba(0,0,0,.12)" stroke-width="2"/>`,
    pantalon: c => `<path d="M71 206 L129 206 L126 318 L104 318 L100 236 L96 318 L74 318 Z" fill="${c}" ${ST}/>`,
    short: c => `<path d="M71 206 L129 206 L131 254 L104 254 L100 232 L96 254 L69 254 Z" fill="${c}" ${ST}/>`,
    tutu: c => `<ellipse cx="100" cy="234" rx="50" ry="18" fill="${c}" opacity=".75" ${ST}/><ellipse cx="100" cy="226" rx="42" ry="14" fill="${c}" ${ST}/><ellipse cx="100" cy="220" rx="34" ry="9" fill="rgba(255,255,255,.35)"/><rect x="71" y="204" width="58" height="12" rx="5" fill="${dark(c, .8)}"/>${[70, 86, 100, 114, 130].map(x => `<circle cx="${x}" cy="${238}" r="2.4" fill="rgba(255,255,255,.85)"/>`).join('')}`,
    legging: c => `<path d="M71 206 L129 206 L122 318 L104 318 L100 236 L96 318 L78 318 Z" fill="${c}" ${ST}/><path d="M71 206 H129" stroke="${dark(c, .75)}" stroke-width="6"/>`,
    jupelongue: c => `<path d="M72 208 L128 208 L150 316 Q100 328 50 316 Z" fill="${c}" ${ST}/><path d="M86 214 L74 318 M100 214 V322 M114 214 L126 318" stroke="rgba(0,0,0,.12)" stroke-width="2"/><path d="M52 304 Q100 316 148 304" stroke="rgba(255,255,255,.6)" stroke-width="4" fill="none"/>`
  };
  const DRESSES = {
    robe: c => `<path d="M78 112 Q100 104 122 112 L128 168 L150 268 Q100 280 50 268 L72 168 Z" fill="${c}" ${ST}/><path d="M72 168 H128" stroke="rgba(255,255,255,.6)" stroke-width="6"/><circle cx="100" cy="168" r="6" fill="rgba(255,255,255,.8)"/>`,
    salopette: c => `${TOPS.tshirt('#ffffff')}<path d="M71 200 L129 200 L126 318 L104 318 L100 236 L96 318 L74 318 Z" fill="${c}" ${ST}/><rect x="82" y="138" width="36" height="66" rx="4" fill="${c}" ${ST}/><path d="M76 112 L86 140 M124 112 L114 140" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="87" cy="142" r="3" fill="#ffd21f"/><circle cx="113" cy="142" r="3" fill="#ffd21f"/><rect x="90" y="156" width="20" height="16" rx="3" fill="${dark(c, .8)}"/>`,
    robelongue: c => `${sleeves(c, false)}<path d="M74 112 Q100 104 126 112 L128 168 L158 322 Q100 334 42 322 L72 168 Z" fill="${c}" ${ST}/><path d="M72 168 H128" stroke="${dark(c, .75)}" stroke-width="5"/>${[[80, 220], [118, 250], [92, 290], [130, 300], [70, 280]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="rgba(255,255,255,.7)"/>`).join('')}`
  };
  const SHOES = {
    baskets: c => [88, 112].map(x => `<path d="M${x - 12} 310 h22 q8 0 8 12 h-30 z" fill="${c}" ${ST}/><path d="M${x - 12} 322 h30" stroke="#ddd" stroke-width="4"/><path d="M${x - 4} 314 l6 0" stroke="rgba(0,0,0,.35)" stroke-width="2"/>`).join(''),
    bottes: c => [88, 112].map(x => `<path d="M${x - 10} 270 h20 v44 q8 0 8 10 h-28 z" fill="${c}" ${ST}/>`).join(''),
    sandales: c => [88, 112].map(x => `<path d="M${x - 11} 322 h28" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 6} 312 l12 8 M${x + 6} 312 l-12 8" stroke="${c}" stroke-width="3.5"/>`).join(''),
    ballerines: c => [88, 112].map(x => `<path d="M${x - 11} 314 q13 -4 24 0 q6 4 4 10 h-30 q-2 -6 2 -10 z" fill="${c}" ${ST}/><circle cx="${x}" cy="315" r="3" fill="rgba(255,255,255,.85)"/>`).join(''),
    chaussures: c => [88, 112].map(x => `<path d="M${x - 12} 310 h22 q9 2 9 12 h-31 z" fill="${c}" ${ST}/><path d="M${x - 12} 323 h31" stroke="${dark(c, .55)}" stroke-width="4"/><path d="M${x - 10} 314 h18" stroke="${dark(c, .7)}" stroke-width="3"/><circle cx="${x + 9}" cy="314" r="2" fill="#ffd21f"/><path d="M${x - 6} 312 q4 -2 8 0" stroke="rgba(255,255,255,.7)" stroke-width="2" fill="none"/>`).join('')
  };
  const HATS = {
    chapeau: c => `<ellipse cx="100" cy="42" rx="52" ry="10" fill="${c}" ${ST}/><path d="M74 42 Q76 10 100 10 Q124 10 126 42 Z" fill="${c}" ${ST}/><rect x="75" y="33" width="50" height="6" fill="${dark(c, .7)}"/>`,
    casquette: c => `<path d="M66 52 Q66 22 100 22 Q134 22 134 52 Z" fill="${c}" ${ST}/><path d="M120 50 Q150 48 160 56 L126 56 Z" fill="${dark(c, .8)}"/><circle cx="100" cy="23" r="3" fill="${dark(c, .7)}"/>`,
    bonnet: c => `<path d="M64 58 Q64 16 100 16 Q136 16 136 58 Z" fill="${c}" ${ST}/><rect x="62" y="46" width="76" height="14" rx="6" fill="${dark(c, .8)}"/><path d="M70 50 v8 M80 50 v8 M90 50 v8 M100 50 v8 M110 50 v8 M120 50 v8 M130 50 v8" stroke="rgba(255,255,255,.35)" stroke-width="2"/><circle cx="100" cy="14" r="10" fill="#fff" ${ST}/>`,
    noeud: c => `<path d="M122 34 L104 22 L106 48 Z M122 34 L140 22 L138 48 Z" fill="${c}" ${ST}/><circle cx="122" cy="34" r="6" fill="${dark(c, .8)}"/>`,
    serretete: c => `<path d="M66 60 Q68 22 100 22 Q132 22 134 60" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>${[[76, 38], [88, 28], [100, 25], [112, 28], [124, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="rgba(255,255,255,.85)"/>`).join('')}`,
    couronne: c => `<path d="M72 44 L76 18 L88 34 L100 12 L112 34 L124 18 L128 44 Z" fill="${c}" ${ST}/><circle cx="100" cy="32" r="4" fill="#e8262b"/><circle cx="84" cy="38" r="3" fill="#1f46d6"/><circle cx="116" cy="38" r="3" fill="#2f9e44"/>`
  };
  const GLASSES = c => `<circle cx="88" cy="72" r="10" fill="rgba(255,255,255,.25)" stroke="${c}" stroke-width="3.5"/><circle cx="112" cy="72" r="10" fill="rgba(255,255,255,.25)" stroke="${c}" stroke-width="3.5"/><path d="M98 72 h4 M78 70 l-10 -3 M122 70 l10 -3" stroke="${c}" stroke-width="3"/>`;
  const SCARF = c => `<path d="M80 102 Q100 116 120 102 L122 114 Q100 128 78 114 Z" fill="${c}" ${ST}/><path d="M108 116 L114 160 L102 160 L100 118 Z" fill="${c}" ${ST}/><path d="M102 156 h12" stroke="rgba(255,255,255,.6)" stroke-width="3"/>`;
  const NECK = { collier: c => `<path d="M82 106 Q100 126 118 106" stroke="${c}" stroke-width="5" stroke-dasharray="0.1 7" stroke-linecap="round" fill="none"/><circle cx="100" cy="122" r="6" fill="${c}" ${ST}/><circle cx="98" cy="120" r="2" fill="rgba(255,255,255,.8)"/>` };
  const BACK = {
    cape: c => `<path d="M72 112 L38 306 Q100 322 162 306 L128 112 Z" fill="${c}" ${ST}/><path d="M42 300 Q100 314 158 300" stroke="${dark(c, .7)}" stroke-width="4" fill="none"/>`,
    ailes: c => `<g opacity=".85"><ellipse cx="58" cy="140" rx="30" ry="52" transform="rotate(-28 58 140)" fill="${c}" stroke="${dark(c, .7)}" stroke-width="2.5"/><ellipse cx="62" cy="196" rx="18" ry="32" transform="rotate(-50 62 196)" fill="${c}" stroke="${dark(c, .7)}" stroke-width="2.5"/><ellipse cx="142" cy="140" rx="30" ry="52" transform="rotate(28 142 140)" fill="${c}" stroke="${dark(c, .7)}" stroke-width="2.5"/><ellipse cx="138" cy="196" rx="18" ry="32" transform="rotate(50 138 196)" fill="${c}" stroke="${dark(c, .7)}" stroke-width="2.5"/></g>`
  };
  const HANDS = { gants: c => [51, 149].map(x => `<circle cx="${x}" cy="201" r="10" fill="${c}" ${ST}/><rect x="${x - 8}" y="184" width="16" height="9" rx="3" fill="${dark(c, .75)}" transform="rotate(${x < 100 ? 14 : -14} ${x} 188)"/>`).join('') };
  const SACADOS_BACK = c => `<rect x="62" y="122" width="76" height="80" rx="16" fill="${dark(c, .85)}" ${ST}/>`;
  const SACADOS_FRONT = c => `<path d="M80 112 L80 186 M120 112 L120 186" stroke="${dark(c, .7)}" stroke-width="6" stroke-linecap="round"/>`;
  const SACADOS_THUMB = c => `<rect x="70" y="122" width="60" height="78" rx="16" fill="${c}" ${ST}/><rect x="80" y="160" width="40" height="30" rx="8" fill="${dark(c, .8)}"/><path d="M86 122 Q100 106 114 122" stroke="${dark(c, .7)}" stroke-width="5" fill="none"/><circle cx="100" cy="166" r="2.5" fill="#ffd21f"/>`;
  const BAG = c => `<path d="M130 120 L160 196" stroke="${dark(c, .7)}" stroke-width="3"/><rect x="146" y="192" width="30" height="26" rx="6" fill="${c}" ${ST}/><rect x="146" y="192" width="30" height="9" rx="4" fill="${dark(c, .8)}"/><circle cx="161" cy="203" r="2.5" fill="#ffd21f"/>`;

  function doll(o, viewBox) {
    const L = [];
    const back = idOf('back', o.back), bag = idOf('bag', o.bag);
    if (back === 'ailes') L.push(BACK.ailes(o.back.c));
    if (bag === 'sacados') L.push(SACADOS_BACK(o.bag.c));
    if (back === 'cape') L.push(BACK.cape(o.back.c));
    L.push(hairBack(o.hair), bodySkin(o.skin));
    if (o.shoes && o.shoes.id === 'bottes') L.push(SHOES.bottes(o.shoes.c));
    if (o.dress) L.push(DRESSES[o.dress.id](o.dress.c));
    else {
      L.push(BOTTOMS[o.bottom ? o.bottom.id : 'short'](o.bottom ? o.bottom.c : '#cfd8e3'));
      L.push(TOPS[o.top ? o.top.id : 'tshirt'](o.top ? o.top.c : '#ffffff'));
    }
    if (o.shoes && o.shoes.id !== 'bottes') L.push(SHOES[o.shoes.id](o.shoes.c));
    if (o.neck && NECK[o.neck.id]) L.push(NECK[o.neck.id](o.neck.c));
    if (o.scarf) L.push(SCARF(o.scarf.c));
    if (bag === 'sacados') L.push(SACADOS_FRONT(o.bag.c)); else if (o.bag) L.push(BAG(o.bag.c));
    if (o.hands && HANDS[o.hands.id]) L.push(HANDS[o.hands.id](o.hands.c));
    L.push(face(o.skin), hairFront(o.hair));
    if (o.glasses) L.push(GLASSES(o.glasses.c));
    if (o.hat) L.push(HATS[o.hat.id](o.hat.c));
    return `<svg viewBox="${viewBox || '30 0 150 340'}" xmlns="http://www.w3.org/2000/svg">${L.join('')}</svg>`;
  }
  // Small picture of one item for the wardrobe buttons
  const VB = { salopette: '40 100 120 222', manteau: '36 100 128 176', tutu: '48 200 104 56', legging: '64 200 72 122', jupelongue: '46 200 108 128', noeud: '98 16 48 38', serretete: '58 12 84 52', bonnet: '58 2 84 60', neck: '76 100 48 32', cape: '34 106 132 222', ailes: '16 76 168 170', hands: '36 180 128 32', sacados: '62 102 76 102', dress: '36 100 128 236', top: '40 100 120 125', bottom: '44 200 112 125', shoes: '66 300 68 30', bottes: '66 266 68 62', hat: '46 4 118 52', glasses: '64 56 72 32', scarf: '70 96 60 70', bag: '140 184 42 40' };
  function thumb(item, c) {
    const col = c || item.c;
    let inner;
    if (item.slot === 'dress') inner = DRESSES[item.id](col);
    else if (item.slot === 'top') inner = TOPS[item.id](col);
    else if (item.slot === 'bottom') inner = BOTTOMS[item.id](col);
    else if (item.slot === 'shoes') inner = SHOES[item.id](col);
    else if (item.slot === 'hat') inner = HATS[item.id](col);
    else if (item.slot === 'glasses') inner = GLASSES(col);
    else if (item.slot === 'neck') inner = NECK[item.id](col);
    else if (item.slot === 'back') inner = BACK[item.id](col);
    else if (item.slot === 'hands') inner = HANDS[item.id](col);
    else if (item.id === 'sacados') inner = SACADOS_THUMB(col);
    else if (item.slot === 'scarf') inner = SCARF(col);
    else inner = BAG(col);
     return `<svg viewBox="${VB[item.id] || VB[item.slot]}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  }
  const hairThumb = (style, c, skin) => `<svg viewBox="40 6 120 190" xmlns="http://www.w3.org/2000/svg">${hairBack({ style, c })}${face(skin)}${hairFront({ style, c })}</svg>`;
  window.FASHION = { CLOTHES, HAIR, HAIR_COLOURS, SKINS, UNLOCK_ORDER, SLOT_DEFAULT, idOf, doll, thumb, hairThumb };
})();
