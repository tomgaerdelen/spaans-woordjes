(function () {
  const KOEPEL = { ovaal: [500, 315, 135, 140, 0, 180, 360] };
  const SCHOTEL = { ovaal: [500, 345, 320, 85, 0, 0, 360] };
  const BUIK = [[350, 420], [420, 465], [500, 478], [580, 465], [650, 420]];
  const STRAAL = { recht: [[435, 472], [300, 665], [700, 665], [565, 472]] };
  const O = (x, y, r) => ({ ovaal: [x, y, r, r, 0, 0, 360] });
  const PLANEET = O(850, 120, 62);
  const l = v => ({ op: 'lijn', v });
  const LICHTEN = [[235, 355], [330, 395], [440, 415], [560, 415], [670, 395], [765, 355]];
  LES({
    id: 'ruimteschip', groep: 'voertuigen', titel: 'Vliegende schotel', minuten: 25, niveau: 2,
    leer: 'Je tekent een rond ruimteschip met platte ovalen, en een lichtstraal in het donker.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'geel kleurpotlood', 'gom', 'papier'],
    kijk: ['Waarom is de ronde schotel een plat ovaal?', 'Waar is het donker, en waar licht?', 'Wat staat er voor wat?'],
    zelf: 'Verzin wie er uit het ruimteschip stapt. Teken dat wezen onderaan in de lichtstraal.',
    stappen: [
      { titel: 'De schotel', doen: 'Teken een breed, plat ovaal in het midden van je blad.', delen: [
        { zeg: 'Een rond bord zie je van opzij niet rond, maar als een plat ovaal. Zo is het ook met een vliegende schotel.' },
        { zeg: 'Teken eerst zacht een liggende lijn en een staande lijn die elkaar kruisen. Dan kan je ovaal niet scheef worden.', doe: [{ op: 'hulp', v: { recht: [[150, 345], [850, 345]] } }, { op: 'hulp', v: { recht: [[500, 150], [500, 500]] } }] },
        { zeg: 'Teken nu het ovaal rond dat kruis. De uiteinden zijn rond, en niet puntig.', doe: [{ op: 'lijn', v: SCHOTEL, buiten: [{ p: [[367, 316], [380, 240], [440, 188], [500, 176], [560, 188], [620, 240], [633, 316], [570, 340], [500, 346], [430, 340]], dicht: true }] }] }] },
      { titel: 'Koepel en onderkant', doen: 'Teken een halve bol bovenop en een kom eronder.', delen: [
        { zeg: 'Bovenop staat de koepel van glas. Teken een halve cirkel, die begint en eindigt op de schotel.', doe: [l(KOEPEL), l([[365, 315], [430, 340], [500, 346], [570, 340], [635, 315]])] },
        { zeg: 'Onderaan hangt een ondiepe kom, met daarin het gat voor het licht.', doe: [l(BUIK), l({ ovaal: [500, 468, 66, 14, 0, 0, 360] }), { op: 'gomhulp' }] }] },
      { titel: 'Lampjes en voelsprieten', doen: 'Teken ronde lampjes op de rand en een antenne op de koepel.', delen: [
        { zeg: 'Op de rand komen lampjes. In het midden zijn ze breder uit elkaar dan aan de zijkanten, want de schotel is rond.', doe: LICHTEN.map(([x, y]) => l(O(x, y, 19))) },
        { zeg: 'Geef de koepel een antenne met een bolletje.', doe: [l({ recht: [[500, 175], [500, 125]] }), l(O(500, 112, 13))] },
        { zeg: 'Teken in de koepel een wezentje met grote ogen. Alleen zijn hoofd komt erboven uit.', doe: [l([[455, 340], [445, 275], [470, 235], [500, 225], [530, 235], [555, 275], [545, 340]]), { op: 'toon', v: { ovaal: [478, 280, 13, 20, -20, 0, 360] }, basis: 1, stap: 3, len: 11 }, { op: 'toon', v: { ovaal: [522, 280, 13, 20, 20, 0, 360] }, basis: 1, stap: 3, len: 11 }, l([[485, 318], [500, 325], [515, 318]])] }] },
      { titel: 'De straal en de planeet', doen: 'Teken een lichtstraal naar beneden, de grond en een planeet met een ring.', delen: [
        { zeg: 'Van het gat onderaan lopen twee rechte lijnen naar beneden. Ze wijken uit elkaar.', doe: [l({ recht: [[435, 472], [300, 665]] }), l({ recht: [[565, 472], [700, 665]] }), l([[100, 668], [300, 655], [500, 668], [700, 655], [900, 668]])] },
        { zeg: 'Rechtsboven komt een planeet. Teken een cirkel met daarrond een heel plat ovaal als ring.', doe: [l(PLANEET), l({ ovaal: [850, 120, 108, 22, -14, -10, 190] })] }] },
      { titel: 'De nacht', doen: 'Maak de lucht donker, maar blijf van het ruimteschip en de straal af.', delen: [
        { zeg: 'Nu komt het geduldige werk: de nacht. Kleur de lucht met je zachte potlood en ga netjes rond het schip, de straal en de planeet. Werk rustig, stukje voor stukje.', doe: [{ op: 'toon', v: { recht: [[80, 40], [930, 40], [930, 655], [80, 655], [80, 40]] }, buiten: [SCHOTEL, { ovaal: [500, 315, 137, 142, 0, 0, 360] }, { p: BUIK.concat([[650, 400], [350, 400]]), dicht: true }, STRAAL, PLANEET, { ovaal: [850, 120, 112, 26, -14, 0, 360] }, O(500, 112, 15), { recht: [[493, 115], [507, 115], [507, 180], [493, 180]] }], basis: .7, hoek: -40, len: 34 }] },
        { zeg: 'Maak de schotel grijs, onderaan donkerder. De lampjes blijven wit.', doe: [{ op: 'toon', v: SCHOTEL, buiten: LICHTEN.map(([x, y]) => O(x, y, 20)).concat([{ ovaal: [500, 315, 135, 40, 0, 0, 360] }]), basis: .1, vlekken: [[500, 440, 340, 90, 0, .55]], hoek: -5 }, { op: 'toon', v: { p: BUIK, dicht: false }, basis: .45, hoek: -5 }] },
        { zeg: 'Kleur de lampjes en de straal heel licht geel. Kijk hoe de straal nu schijnt!', doe: LICHTEN.map(([x, y]) => ({ op: 'toon', v: O(x, y, 18), basis: .6, stap: 4, len: 12, kleur: '#e8b100' })).concat([{ op: 'toon', v: STRAAL, basis: .2, hoek: -90, len: 40, kleur: '#e8b100' }]) }] }
    ],
    check: ['Mijn schotel is een plat ovaal zonder punten', 'De koepel staat in het midden', 'De lucht is donker en het schip licht', 'De straal wordt breder naar onder'],
    aandacht: 'een vliegende schotel: breed plat ovaal, halve glazen koepel met wezentje, kom eronder, rij lampjes, antenne, lichtstraal die naar onder breder wordt, planeet met ring, donkere nachtlucht rond een licht schip'
  });
})();
