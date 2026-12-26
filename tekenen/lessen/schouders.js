(function () {
  const { spiegel } = VORM;
  const KOP = [[500, 118], [570, 138], [604, 205], [598, 282], [562, 345], [500, 372], [438, 345], [402, 282], [396, 205], [430, 138], [500, 118]];
  const HAAR = [[396, 268], [376, 180], [420, 108], [504, 82], [590, 112], [626, 184], [606, 268], [592, 200], [540, 168], [470, 190], [410, 196], [396, 268]];
  const NEK = [[456, 358], [454, 420], [440, 436]], SCHOUDER = [[440, 436], [380, 452], [322, 472], [290, 510], [278, 560]];
  const ARMB = [[278, 560], [262, 650], [254, 740]], ARMI = [[352, 586], [346, 660], [342, 740]], ZIJ = [[352, 586], [368, 660], [372, 740]], MOUW = [[268, 620], [308, 634], [350, 628]];
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const beide = (v, o) => [l(v, o), l(spiegel(v), o)];
  const SHIRT = { p: [[440, 436], [500, 466], [560, 436], [678, 472], [710, 510], [732, 620], [650, 628], [648, 586], [628, 740], [372, 740], [352, 586], [350, 628], [268, 620], [290, 510], [322, 472]], dicht: true };
  const O = (x, y, r, ry) => ({ ovaal: [x, y, r, ry || r, 0, 0, 360] });
  LES({
    id: 'schouders', groep: 'gezichten', titel: 'Hoofd met schouders', minuten: 25, niveau: 2,
    leer: 'Je leert hoe breed schouders zijn en hoe het hoofd erop staat.',
    nodig: ['potlood HB', 'blauw kleurpotlood', 'gom', 'papier'],
    kijk: ['Hoeveel hoofden passen er in de breedte van de schouders?', 'Zijn schouders recht of rond?', 'Waar begint de nek?'],
    zelf: 'Teken iemand van je familie tot aan de borst. Meet eerst met je potlood hoe breed de schouders zijn tegenover het hoofd.',
    stappen: [
      { titel: 'Hoofd en maten', doen: 'Teken het hoofd bovenaan en zet de breedte van de schouders uit.', delen: [
        { zeg: 'Teken bovenaan een ei voor het hoofd, met een lijn in het midden.', doe: [l(KOP), { op: 'hulp', v: { recht: [[500, 60], [500, 740]] } }] },
        { zeg: 'De schouders zijn ongeveer twee hoofden breed. Zet links en rechts een streepje, even ver van het midden.', doe: [{ op: 'hulp', v: { recht: [[290, 440], [290, 580]] } }, { op: 'hulp', v: { recht: [[710, 440], [710, 580]] } }, { op: 'hulp', v: { recht: [[290, 500], [710, 500]] } }] }] },
      { titel: 'Nek en schouders', doen: 'Teken de nek en dan de schouders als een zachte helling.', delen: [
        { zeg: 'De nek is smaller dan het hoofd. Teken twee korte lijnen die onderaan een beetje uitlopen.', doe: beide(NEK) },
        { zeg: 'De schouders zijn geen rechte hoek. Ze dalen zacht af en draaien dan rond naar de arm.', doe: beide(SCHOUDER) }] },
      { titel: 'Armen en lijf', doen: 'Teken de bovenarmen en de zijkanten van het lijf.', delen: [
        { zeg: 'De armen hangen naar beneden. Teken de buitenkant en de binnenkant.', doe: beide(ARMB).concat(beide(ARMI, { dik: 3 })) },
        { zeg: 'De zijkanten van het lijf lopen onder de armen naar beneden.', doe: beide(ZIJ).concat([{ op: 'gomhulp' }]) }] },
      { titel: 'Kleren', doen: 'Teken de halslijn, de mouwen en kleur het T-shirt.', delen: [
        { zeg: 'Een T-shirt heeft een ronde halslijn en korte mouwen.', doe: [l([[440, 436], [470, 462], [500, 468], [530, 462], [560, 436]])].concat(beide(MOUW)) },
        { zeg: 'Kleur het T-shirt. Volg de vorm van de schouders met je streepjes.', doe: [{ op: 'toon', v: SHIRT, basis: .5, hoek: -55, kleur: '#3f7fbf' }] }] },
      { titel: 'Gezicht en haar', doen: 'Teken ogen, neus, mond en haar.', delen: [
        { zeg: 'Halverwege het hoofd komen de ogen, daaronder de neus en de mond.', doe: beide([[432, 246], [454, 236], [476, 248]], { dik: 4 }).concat([442, 558].map(x => ({ op: 'toon', v: O(x, 252, 7), basis: 1, stap: 3, len: 7 })), beide([[430, 220], [454, 212], [478, 220]], { dik: 4 }), [l([[492, 288], [500, 294], [510, 286]], { dik: 3 }), l([[470, 318], [500, 332], [530, 318]])]) },
        { zeg: 'Tot slot het haar. Je ziet hoe het hele lijf het hoofd draagt. Goed gedaan!', doe: [l(HAAR), { op: 'toon', v: { p: HAAR, dicht: true }, basis: .7, veld: [[400, 240, 110], [420, 130, 160], [520, 100, 0], [600, 170, 60]], len: 24, stap: 5 }] }] }
    ],
    check: ['De schouders zijn twee hoofden breed', 'De schouders dalen zacht af', 'Links en rechts zijn gelijk', 'De nek is smaller dan het hoofd'],
    aandacht: 'een borstbeeld van voren: hoofd, smalle nek, schouders ongeveer twee hoofden breed die zacht afdalen, hangende bovenarmen, T-shirt met halslijn en mouwen, eenvoudig gezicht en haar. Wees mild'
  });
})();
