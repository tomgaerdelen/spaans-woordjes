(function () {
  const O = (x, y, r, a, b) => ({ ovaal: [x, y, r, r, 0, a === undefined ? 0 : a, b === undefined ? 360 : b] });
  // lage sportwagen, neus rechts
  const ACHTER = [[118, 540], [112, 478], [122, 430], [150, 418]];
  const BOVEN = [[150, 418], [260, 408], [350, 368], [450, 342], [545, 346], [630, 385], [690, 418]];
  const NEUS = [[690, 418], [790, 436], [880, 468], [918, 505], [922, 535], [895, 548], [842, 548]];
  const BOOG_A = O(270, 540, 108, 180, 360), BOOG_V = O(740, 540, 108, 180, 360);
  const KOETS = { p: ACHTER.concat(BOVEN.slice(1), NEUS.slice(1), [[848, 540], [824, 470], [786, 440], [740, 432], [694, 440], [656, 470], [632, 540], [378, 540], [354, 470], [316, 440], [270, 432], [224, 440], [186, 470], [162, 540]]), dicht: true };
  const RUIT = [[348, 410], [405, 374], [460, 362], [535, 364], [602, 397], [628, 416], [500, 416], [348, 410]];
  const ROOD = '#c8202f';
  const spaken = x => Array.from({ length: 5 }, (_, i) => { const h = (i * 72 - 90) * Math.PI / 180; return [-9, 9].map(d => { const g = h + d * Math.PI / 180; return { op: 'lijn', kort: true, v: { recht: [[x + 14 * Math.cos(h), 540 + 14 * Math.sin(h)], [x + 54 * Math.cos(g), 540 + 54 * Math.sin(g)]] }, dik: 3 }; }); }).flat();
  const band = x => ({ op: 'toon', v: O(x, 540, 84), buiten: [O(x, 540, 57)], basis: .92, hoek: -45, stap: 5 });
  LES({
    id: 'auto', groep: 'voertuigen', titel: 'Een sportauto', minuten: 25, niveau: 1,
    leer: 'Je tekent een lage, snelle sportauto met mooie velgen en een glanzende rode lak.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'lat', 'rood kleurpotlood', 'gom', 'papier'],
    kijk: ['Is de auto hoog of laag, vergeleken met zijn wielen?', 'Waar is de neus: scherp of stomp?', 'Waar zit de glans op de lak?'],
    zelf: 'Ontwerp je eigen supersportwagen. Geef hem een vleugel, strepen of een nummer, en velgen die nog niemand heeft.',
    stappen: [
      { titel: 'De weg en de wielen', doen: 'Trek een lijn voor de weg en teken twee grote wielen.', delen: [
        { zeg: 'Een sportauto is laag en lang, met grote wielen. We beginnen onderaan met de weg. Trek een lange rechte lijn.', doe: [{ op: 'lijn', v: { recht: [[60, 624], [950, 624]] }, dik: 2.8 }] },
        { zeg: 'Zet het achterste wiel op de lijn, links. Draai een cirkel zo groot als een koekje.', doe: [{ op: 'lijn', v: O(270, 540, 84, -90, 270) }] },
        { zeg: 'Het voorste wiel is even groot en staat ver naar rechts. Er passen bijna twee wielen tussen.', doe: [{ op: 'lijn', v: O(740, 540, 84, -90, 270) }] },
        { zeg: 'In elk wiel komt een grote cirkel voor de velg, en een klein rondje in het midden. Een sportauto heeft een grote velg en een dunne band.', doe: [{ op: 'lijn', v: O(270, 540, 57) }, { op: 'lijn', v: O(740, 540, 57) }, { op: 'lijn', v: O(270, 540, 14) }, { op: 'lijn', v: O(740, 540, 14) }] }] },
      { titel: 'De lage lijn van boven', doen: 'Teken de achterkant, het lage dak en de lange spitse neus.', delen: [
        { zeg: 'Teken eerst boven elk wiel een boog, een stukje groter dan het wiel.', doe: [{ op: 'lijn', v: BOOG_A }, { op: 'lijn', v: BOOG_V }] },
        { zeg: 'Begin achteraan bij de boog. Ga bijna recht omhoog en maak een korte, stevige achterkant.', doe: [{ op: 'lijn', v: ACHTER }] },
        { zeg: 'Nu de mooiste lijn: in één vlotte beweging over de kofferbak, een laag rond dak en de voorruit omlaag. Oefen ze eerst in de lucht.', doe: [{ op: 'lijn', v: BOVEN, dik: 4.4 }] },
        { zeg: 'De neus is lang en zakt zacht naar beneden. Vooraan is ze scherp en laag.', doe: [{ op: 'lijn', v: NEUS, dik: 4.4 }] },
        { zeg: 'Sluit onderaan: verbind de twee bogen met elkaar, en de achterste boog met de achterkant.', doe: [{ op: 'lijn', v: { recht: [[378, 540], [632, 540]] } }, { op: 'lijn', v: { recht: [[118, 540], [162, 540]] } }] }] },
      { titel: 'Ruit, lampen en details', doen: 'Teken de ruit, de koplamp, het achterlicht, de vleugel en de luchthap.', delen: [
        { zeg: 'De ruit volgt de ronding van het dak. Ze is smal, want de auto is laag.', doe: [{ op: 'lijn', v: { recht: RUIT } }, { op: 'lijn', v: { recht: [[490, 363], [480, 416]] }, dik: 3 }] },
        { zeg: 'Vooraan komt een smalle, schuine koplamp. Achteraan een dun rood licht.', doe: [{ op: 'lijn', v: { recht: [[838, 468], [888, 484], [902, 500], [852, 492], [838, 468]] } }, { op: 'lijn', v: { recht: [[118, 446], [156, 444], [154, 466], [116, 470]] } }] },
        { zeg: 'Achteraan zet je een vleugel op twee pootjes. Daardoor blijft een snelle auto op de weg.', doe: [{ op: 'lijn', v: { recht: [[96, 372], [208, 366], [204, 384], [100, 390], [96, 372]] } }, { op: 'lijn', v: { recht: [[134, 388], [140, 420]] } }, { op: 'lijn', v: { recht: [[172, 385], [176, 416]] } }] },
        { zeg: 'Teken de deur, een scherpe vouw over de zijkant en voor het achterwiel een luchthap.', doe: [{ op: 'lijn', v: [[490, 418], [492, 525]], dik: 2.6 }, { op: 'lijn', v: [[618, 418], [636, 470], [628, 525]], dik: 2.6 }, { op: 'lijn', v: [[150, 452], [300, 428], [520, 456], [720, 428], [900, 492]], dik: 2.2, a: .65 }, { op: 'lijn', v: [[402, 470], [440, 472], [470, 484], [438, 500], [405, 502], [412, 486], [402, 470]] }, { op: 'gomhulp' }] }] },
      { titel: 'Banden en velgen', doen: 'Maak de banden zwart en teken vijf dubbele spaken.', delen: [
        { zeg: 'Kleur de banden heel donker met je zachte potlood. Blijf uit de velg.', doe: [band(270), band(740)] },
        { zeg: 'Teken in elke velg vijf spaken, zoals een ster. Elke spaak is twee lijntjes die naar buiten uit elkaar gaan.', doe: spaken(270).concat(spaken(740)) },
        { zeg: 'Maak de ruimte tussen de spaken donkergrijs, dan komen de spaken naar voren.', doe: [270, 740].map(x => ({ op: 'toon', v: O(x, 540, 55), buiten: Array.from({ length: 5 }, (_, i) => { const h = (i * 72 - 90) * Math.PI / 180, p = (r, d) => [x + r * Math.cos(h + d), 540 + r * Math.sin(h + d)]; return { recht: [p(10, -.5), p(56, -.17), p(56, .17), p(10, .5)] }; }).concat([O(x, 540, 15)]), basis: .55, hoek: -30, stap: 4, len: 14 })) }] },
      { titel: 'Glanzende lak', doen: 'Kleur de auto rood, laat een glansstreep open en maak de onderkant donker.', delen: [
        { zeg: 'Kleur de auto rood. Laat over de hele zijkant een smalle witte streep open. Die streep maakt de lak glanzend.', doe: [{ op: 'toon', v: KOETS, buiten: [{ recht: RUIT }, { p: [[150, 463], [300, 442], [520, 470], [720, 442], [890, 500], [890, 510], [720, 456], [520, 486], [300, 456], [150, 476]], dicht: true }], basis: .6, hoek: -8, kleur: ROOD }] },
        { zeg: 'Onderaan leg je er nog een laag over. Daar komt minder licht.', doe: [{ op: 'toon', v: KOETS, buiten: [{ recht: RUIT }], basis: 0, vlekken: [[500, 560, 520, 85, 0, .9]], hoek: -8, kleur: ROOD }, { op: 'toon', v: [[402, 470], [440, 472], [470, 484], [438, 500], [405, 502], [412, 486], [402, 470]], basis: .9, hoek: -45, stap: 4 }] },
        { zeg: 'De ruit wordt donker, met twee schuine witte strepen. Zo zie je dat het glas is.', doe: [{ op: 'toon', v: { recht: RUIT }, buiten: [{ recht: [[404, 420], [452, 356], [474, 356], [426, 420]] }, { recht: [[520, 420], [562, 358], [574, 358], [532, 420]] }], basis: .62, hoek: -50 }] },
        { zeg: 'Tot slot de schaduw onder de auto, en snelheidsstrepen achteraan. Wat een snelle wagen!', doe: [{ op: 'toon', v: { ovaal: [510, 632, 420, 15, 0, 0, 360] }, basis: .55, hoek: -3 }].concat([[[20, 420], [86, 420]], [[12, 470], [92, 470]], [[24, 520], [90, 520]]].map(v => ({ op: 'lijn', v: { recht: v }, dik: 3, a: .6 }))) }] }
    ],
    check: ['Mijn auto is laag en lang', 'De twee wielen zijn even groot', 'Er loopt een witte glansstreep over de lak', 'De banden zijn zwart en de velgen hebben spaken'],
    aandacht: 'een moderne lage sportauto van opzij, neus rechts: grote wielen met vijf dubbele spaken, lange spitse neus, laag rond dak, smalle ruit met glansstrepen, vleugel achteraan, luchthap, rode lak met witte glansstreep, schaduw en snelheidsstrepen'
  });
})();
