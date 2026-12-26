(function () {
  const LIJF = [[500, 80], [568, 165], [600, 290], [595, 420], [578, 520]], LINKS = LIJF.map(([x, y]) => [1000 - x, y]);
  const ROMP = { p: LIJF.concat(LINKS.slice().reverse()) };
  const VIN_L = [[408, 390], [340, 460], [310, 580], [420, 520]], VIN_R = VIN_L.map(([x, y]) => [1000 - x, y]);
  const VLAM = [[440, 540], [420, 610], [465, 590], [500, 700], [535, 590], [580, 610], [560, 540]];
  const PUNT = [[500, 80], [568, 165], [578, 186], [500, 196], [422, 186], [432, 165], [500, 80]];
  const O = (x, y, r) => ({ ovaal: [x, y, r, r, 0, 0, 360] });
  const ster = (x, y, r) => [[[x - r, y], [x + r, y]], [[x, y - r], [x, y + r]]].map(v => ({ op: 'lijn', kort: true, v: { recht: v }, dik: 2.6 }));
  const ROOD = '#c0392b', GEEL = '#e8b100', ORANJE = '#e0661a';
  LES({
    id: 'raket', groep: 'voertuigen', titel: 'Ruimteschip: de raket', minuten: 20, niveau: 1,
    leer: 'Je tekent een raket die opstijgt, met links en rechts precies hetzelfde.',
    nodig: ['potlood HB', 'rood, geel en oranje kleurpotlood', 'lat', 'gom', 'papier'],
    kijk: ['Is de linkerkant hetzelfde als de rechterkant?', 'Waar zit het raam?', 'Welke kant gaan de vlammen op?'],
    zelf: 'Teken jouw eigen ruimteschip op reis. Wie kijkt er door het raam, en naar welke planeet vliegt het?',
    stappen: [
      { titel: 'De middenlijn en de romp', doen: 'Trek een middenlijn en teken links en rechts een lange boog.', delen: [
        { zeg: 'Een raket is links en rechts hetzelfde. Daarom trekken we eerst heel zacht een rechte lijn in het midden.', doe: [{ op: 'hulp', v: { recht: [[500, 50], [500, 710]] } }] },
        { zeg: 'Zet bovenaan op die lijn een stip. Teken van daar een lange bolle lijn naar rechts onderen.', doe: [{ op: 'lijn', v: LIJF }] },
        { zeg: 'Nu dezelfde boog aan de linkerkant. Kijk steeds hoe ver je van de middenlijn bent.', doe: [{ op: 'lijn', v: LINKS }] },
        { zeg: 'Sluit de romp onderaan met een rechte lijn, en teken een boogje voor de neus.', doe: [{ op: 'lijn', v: { recht: [[422, 520], [578, 520]] } }, { op: 'lijn', v: [[422, 186], [500, 198], [578, 186]] }, { op: 'lijn', v: { recht: [[440, 520], [435, 542], [565, 542], [560, 520]] } }] }] },
      { titel: 'Vinnen en raam', doen: 'Teken links en rechts een vin, en een rond raam met een dubbele rand.', delen: [
        { zeg: 'Onderaan links komt een vin. Ze buigt naar buiten en naar beneden, en komt dan terug.', doe: [{ op: 'lijn', v: VIN_L }] },
        { zeg: 'De rechtervin is precies hetzelfde, maar omgekeerd.', doe: [{ op: 'lijn', v: VIN_R }] },
        { zeg: 'Het raam is een cirkel op de middenlijn, in de bovenste helft. Teken er nog een cirkel omheen.', doe: [{ op: 'lijn', v: O(500, 300, 46) }, { op: 'lijn', v: O(500, 300, 62) }, { op: 'gomhulp' }] }] },
      { titel: 'Vuur', doen: 'Teken puntige vlammen onder de raket en kleur ze geel en oranje.', delen: [
        { zeg: 'De raket stijgt op, dus komt er vuur uit de onderkant. Vlammen zijn zigzag: lange en korte punten.', doe: [{ op: 'lijn', v: { recht: VLAM } }] },
        { zeg: 'Kleur de vlammen eerst geel.', doe: [{ op: 'toon', v: { recht: VLAM }, basis: .65, hoek: -90, kleur: GEEL }] },
        { zeg: 'Bovenaan, dicht bij de raket, leg je er oranje over. Daar is het het heetst.', doe: [{ op: 'toon', v: { recht: VLAM }, basis: 0, vlekken: [[500, 545, 110, 90, 0, .8]], hoek: -90, kleur: ORANJE }] }] },
      { titel: 'Kleur en glans', doen: 'Kleur de neus en de vinnen rood. Maak de romp rechts grijs.', delen: [
        { zeg: 'Kleur de neus en de twee vinnen rood.', doe: [{ op: 'toon', v: { recht: PUNT }, basis: .6, hoek: -55, kleur: ROOD }, { op: 'toon', v: VIN_L, basis: .6, hoek: -55, kleur: ROOD }, { op: 'toon', v: VIN_R, basis: .6, hoek: -55, kleur: ROOD }] },
        { zeg: 'De romp blijft links wit. Rechts leg je zacht grijs, zodat ze rond lijkt.', doe: [{ op: 'toon', v: ROMP, buiten: [O(500, 300, 63)], basis: 0, vlekken: [[600, 360, 90, 300, 0, .65]], hoek: -80 }] },
        { zeg: 'In het raam zet je grijze streepjes, met een witte glans.', doe: [{ op: 'toon', v: O(500, 300, 45), buiten: [{ ovaal: [482, 282, 16, 10, -40, 0, 360] }], basis: .45, hoek: -45 }] }] },
      { titel: 'De ruimte', doen: 'Teken sterren en een maan rond de raket.', delen: [
        { zeg: 'Een ster teken je met twee kruisende streepjes. Zet er een paar groot en een paar klein.', doe: [].concat(ster(180, 130, 20), ster(260, 300, 11), ster(150, 460, 15), ster(790, 110, 13), ster(880, 380, 19), ster(760, 250, 9)) },
        { zeg: 'Teken ook een maan met twee kraters. Drie, twee, een, start!', doe: [{ op: 'lijn', v: O(830, 560, 74) }, { op: 'lijn', v: O(808, 535, 16), dik: 2.6 }, { op: 'lijn', v: O(850, 585, 22), dik: 2.6 }, { op: 'toon', v: O(830, 560, 73), basis: 0, vlekken: [[880, 600, 100, 90, -40, .6]], hoek: -45 }] }] }
    ],
    check: ['Links en rechts zijn bijna hetzelfde', 'Het raam staat in het midden', 'De vlammen wijzen naar beneden', 'De romp is aan een kant grijs'],
    aandacht: 'een opstijgende raket van voren: symmetrische spitse romp, twee vinnen, rond raam met rand, gele en oranje zigzagvlammen, rode neus en vinnen, grijze rechterkant, sterren en maan'
  });
})();
