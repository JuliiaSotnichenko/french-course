// Simple drawings for the school words. Each takes a colour so the « Raconte » game can colour them.
(function () {
  const S = (inner) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  const shadow = '<ellipse cx="50" cy="90" rx="34" ry="4" fill="rgba(0,0,0,.10)"/>';
  const art = {
    trousse: { c: '#e8262b', d: c => `${shadow}<rect x="10" y="38" width="80" height="40" rx="20" fill="${c}"/>
      <rect x="10" y="38" width="80" height="40" rx="20" fill="url(#none)" stroke="rgba(0,0,0,.15)" stroke-width="2"/>
      <path d="M22 47 H78" stroke="#fff" stroke-width="3" stroke-dasharray="3 3"/>
      <rect x="76" y="44" width="10" height="7" rx="3" fill="#d4af37"/>
      <path d="M24 62 Q50 72 76 62" stroke="rgba(255,255,255,.35)" stroke-width="4" fill="none" stroke-linecap="round"/>` },
    stylo: { c: '#c0392b', d: c => `${shadow}<g transform="rotate(-35 50 50)">
      <rect x="6" y="43" width="54" height="14" rx="7" fill="${c}"/>
      <rect x="12" y="39.5" width="24" height="3.5" rx="1.7" fill="#d4af37"/>
      <rect x="58" y="44" width="12" height="12" fill="#333"/>
      <polygon points="70,44 94,50 70,56" fill="#d4af37"/><line x1="74" y1="50" x2="92" y2="50" stroke="#7a6420" stroke-width="1.2"/></g>` },
    feutre: { c: '#2f9e44', d: c => `${shadow}<g transform="rotate(-35 50 50)">
      <rect x="6" y="40" width="22" height="20" rx="5" fill="${c}"/>
      <rect x="28" y="42" width="46" height="16" rx="2" fill="#f6f6f6" stroke="#cfcfcf"/>
      <rect x="48" y="42" width="7" height="16" fill="${c}"/>
      <polygon points="74,43 84,47 84,53 74,57" fill="#dedede"/>
      <rect x="83" y="47.5" width="8" height="5" rx="2.5" fill="${c}"/></g>` },
    crayon: { c: '#f2b632', d: c => `${shadow}<g transform="rotate(-35 50 50)">
      <rect x="6" y="42" width="11" height="16" rx="3" fill="#f39cb2"/>
      <rect x="17" y="42" width="8" height="16" fill="#c9c9c9"/>
      <rect x="25" y="42" width="50" height="16" fill="${c}"/>
      <rect x="25" y="49" width="50" height="2" fill="rgba(0,0,0,.13)"/>
      <polygon points="75,42 93,50 75,58" fill="#f3d3a0"/><polygon points="87,47.4 93,50 87,52.6" fill="#333"/></g>` },
    gomme: { c: '#f6a26b', d: c => `${shadow}<g transform="rotate(-18 50 55)">
      <rect x="16" y="40" width="68" height="32" rx="7" fill="${c}"/>
      <rect x="52" y="40" width="32" height="32" rx="7" fill="#2b4a9b"/><rect x="52" y="40" width="9" height="32" fill="#2b4a9b"/>
      <rect x="16" y="40" width="68" height="8" rx="4" fill="rgba(255,255,255,.25)"/></g>` },
    cartable: { c: '#2f62c8', d: c => `${shadow}<path d="M38 30 V22 Q50 12 62 22 V30" stroke="#555" stroke-width="5" fill="none"/>
      <rect x="16" y="28" width="68" height="60" rx="14" fill="${c}"/>
      <rect x="16" y="28" width="68" height="32" rx="14" fill="rgba(0,0,0,.18)"/>
      <rect x="30" y="54" width="8" height="12" rx="2" fill="#e6e6e6"/><rect x="62" y="54" width="8" height="12" rx="2" fill="#e6e6e6"/>
      <circle cx="68" cy="40" r="3" fill="#ffd21f"/><circle cx="58" cy="36" r="2" fill="#ffd21f"/>` },
    colle: { c: '#2f9e44', d: c => `${shadow}<g transform="rotate(18 50 55)">
      <rect x="38" y="22" width="22" height="10" rx="2" fill="#f4efd6"/>
      <rect x="36" y="30" width="26" height="56" rx="5" fill="${c}"/>
      <rect x="36" y="48" width="26" height="14" fill="#fff" opacity=".85"/>
      <rect x="36" y="30" width="7" height="56" rx="3" fill="rgba(255,255,255,.25)"/></g>
      <rect x="70" y="66" width="18" height="20" rx="5" fill="${c}"/>` },
    cahier: { c: '#2f9e44', d: c => `${shadow}<rect x="24" y="12" width="56" height="74" rx="4" fill="${c}"/>
      <rect x="24" y="12" width="9" height="74" rx="3" fill="rgba(0,0,0,.2)"/>
      <rect x="42" y="26" width="30" height="16" rx="2" fill="#fff"/>
      <path d="M46 31 H68 M46 37 H62" stroke="#9bb" stroke-width="2"/>` },
    livre: { c: '#ffd21f', d: c => `${shadow}<rect x="27" y="15" width="54" height="72" rx="3" fill="#fff" stroke="#d0d0d0"/>
      <rect x="21" y="11" width="54" height="72" rx="4" fill="${c}"/>
      <rect x="21" y="11" width="8" height="72" rx="3" fill="rgba(0,0,0,.18)"/>
      <rect x="34" y="19" width="34" height="9" rx="2" fill="#fff"/>
      <circle cx="51" cy="54" r="13" fill="rgba(255,255,255,.55)"/><text x="51" y="55" font-size="16" text-anchor="middle" dominant-baseline="central">🐘</text>` },
    classeur: { c: '#e8572c', d: c => `${shadow}<rect x="26" y="8" width="50" height="80" rx="4" fill="${c}"/>
      <rect x="26" y="8" width="50" height="80" rx="4" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="2"/>
      <rect x="55" y="16" width="13" height="36" rx="2" fill="#fff"/>
      <circle cx="61.5" cy="70" r="6" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width="2"/>` },
    feuille: { c: '#ffffff', d: () => {
      let g = ''; for (let i = 16; i < 88; i += 6) g += `<path d="M28 ${i} H72" stroke="#c9d3e0" stroke-width="1"/>`;
      for (let i = 32; i < 72; i += 6) g += `<path d="M${i} 12 V88" stroke="#c9d3e0" stroke-width="1"/>`;
      return `${shadow}<rect x="26" y="10" width="48" height="80" fill="#fff" stroke="#9aa5b1" stroke-width="1.5"/>${g}`; } },
    chaise: { c: '#9bbf5e', d: c => `${shadow}<rect x="31" y="10" width="38" height="30" rx="5" fill="${c}"/>
      <rect x="33" y="38" width="4" height="14" fill="#555"/><rect x="63" y="38" width="4" height="14" fill="#555"/>
      <rect x="38" y="58" width="4" height="26" fill="#888"/><rect x="58" y="58" width="4" height="26" fill="#888"/>
      <rect x="27" y="50" width="46" height="9" rx="3" fill="${c}"/>
      <rect x="29" y="58" width="4" height="30" fill="#555"/><rect x="67" y="58" width="4" height="30" fill="#555"/>` },
    porte: { c: '#c98a4b', d: c => `<rect x="26" y="6" width="48" height="86" fill="#7a4e24"/>
      <rect x="30" y="10" width="40" height="82" fill="${c}"/>
      <rect x="35" y="16" width="30" height="28" rx="2" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="2"/>
      <rect x="35" y="52" width="30" height="34" rx="2" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="2"/>
      <circle cx="64" cy="50" r="3.2" fill="#d4af37"/>` },
    tableau: { c: '#24402f', d: c => `<rect x="5" y="20" width="90" height="58" rx="3" fill="#8a5a2b"/>
      <rect x="9" y="24" width="82" height="50" fill="${c}"/>
      <text x="50" y="51" fill="#fff" font-size="15" font-style="italic" font-family="'Snell Roundhand','Segoe Script',cursive" text-anchor="middle" dominant-baseline="central">Bonjour</text>
      <rect x="12" y="76" width="76" height="4" rx="1" fill="#6b4421"/><rect x="20" y="73" width="8" height="3" fill="#fff"/>` },
    bureau: { c: '#c98a4b', d: c => `${shadow}<rect x="6" y="32" width="88" height="9" rx="2" fill="${c}"/>
      <rect x="6" y="32" width="88" height="4" rx="2" fill="rgba(255,255,255,.25)"/>
      <rect x="56" y="41" width="34" height="34" fill="${c}" stroke="rgba(0,0,0,.25)"/>
      <path d="M56 52 H90 M56 63 H90" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>
      <circle cx="73" cy="47" r="1.6" fill="#555"/><circle cx="73" cy="58" r="1.6" fill="#555"/><circle cx="73" cy="69" r="1.6" fill="#555"/>
      <rect x="11" y="41" width="5" height="44" fill="#7a4e24"/><rect x="58" y="75" width="5" height="10" fill="#7a4e24"/><rect x="83" y="75" width="5" height="10" fill="#7a4e24"/>` },
    banc: { c: '#d9b27c', d: c => `${shadow}<path d="M24 42 V86 M76 42 V86 M16 86 H32 M68 86 H84 M24 64 H76" stroke="#555" stroke-width="4" stroke-linecap="round"/>
      <rect x="12" y="34" width="76" height="9" rx="2" fill="${c}"/><rect x="12" y="34" width="76" height="3" rx="1.5" fill="rgba(255,255,255,.3)"/>` }
  };

  function blob(hex) {
    const stroke = hex.toLowerCase() === '#ffffff' ? '#9aa5b1' : 'rgba(0,0,0,.18)';
    const pts = [[50, 30], [68, 36], [74, 54], [66, 70], [48, 74], [31, 68], [25, 50], [33, 34]];
    const circles = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="${hex}" stroke="${stroke}" stroke-width="2"/>`).join('');
    return S(circles + pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="${hex}"/>`).join('') + `<circle cx="50" cy="52" r="20" fill="${hex}"/>`);
  }

  // The chameleon and the box, like on the school sheet.
  function prep(kind) {
    const box = (open) => `<rect x="26" y="58" width="48" height="30" rx="4" fill="#d5e5f3" stroke="#56769a" stroke-width="2"/>
      <rect x="46" y="66" width="8" height="5" rx="2" fill="#56769a"/>` + (open ? '' : `<rect x="23" y="50" width="54" height="10" rx="3" fill="#e4eef8" stroke="#56769a" stroke-width="2"/>`);
    const lid = `<g transform="rotate(-28 26 58)"><rect x="23" y="49" width="54" height="10" rx="3" fill="#e4eef8" stroke="#56769a" stroke-width="2"/></g>`;
    const liz = (x, y, s, flip) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central"${flip ? ` transform="translate(${2 * x} 0) scale(-1 1)"` : ''}>🦎</text>`;
    const floor = '<path d="M6 92 H94" stroke="#e0d6c8" stroke-width="3" stroke-linecap="round"/>';
    let inner;
    if (kind === 'sur') inner = floor + box(false) + liz(50, 38, 26);
    else if (kind === 'sous') inner = floor + liz(50, 86, 22) + `<g transform="translate(0 -12)">${box(false)}</g>` + '<rect x="28" y="76" width="4" height="12" fill="#56769a"/><rect x="68" y="76" width="4" height="12" fill="#56769a"/>';
    else if (kind === 'dans') inner = floor + lid + liz(52, 56, 26) + box(true);
    else if (kind === 'devant') inner = floor + box(false) + liz(50, 80, 32);
    else inner = floor + liz(62, 44, 22, true) + box(false);
    return S(inner);
  }

  window.PICS = {
    has: n => !!art[n],
    colourable: ['trousse', 'stylo', 'feutre', 'crayon', 'gomme', 'cartable', 'colle', 'cahier', 'livre', 'classeur', 'chaise', 'porte'],
    svg: (n, colour) => S(art[n].d(colour || art[n].c)),
    blob, prep
  };
})();
