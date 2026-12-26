(function () {
  const { spiegel, omk } = VORM, S = v => spiegel(v), two = (o, vs) => [{ ...o }, { ...o, ...vs }];
  const BA = [[486, 300], [420, 206], [304, 124], [166, 104]], BB = [[166, 104], [144, 132], [172, 196], [160, 262], [204, 338], [300, 384], [400, 388], [486, 366]], BOV = [BA, BB, [[486, 366], [496, 366], [496, 300], [486, 300]]];
  const OA = [[486, 368], [380, 392], [282, 424], [232, 506], [250, 590], [314, 634], [342, 690], [374, 640], [440, 582], [486, 470]], OND = [OA, [[486, 470], [497, 470], [497, 368], [486, 368]]];
  const RBA = [[474, 306], [410, 232], [300, 156], [186, 132], [204, 196], [194, 258], [230, 318], [310, 358], [400, 366], [474, 352]], ROB = [RBA, [[474, 352], [474, 306]]];
  const RO = [[474, 384], [384, 408], [306, 436], [262, 508], [276, 574], [334, 606], [388, 596], [434, 556], [474, 462], [474, 384]];
  const V1 = { ovaal: [232, 184, 40, 34, 20, 0, 360] }, V1B = { ovaal: [226, 180, 20, 17, 20, 0, 360] }, V2 = { ovaal: [322, 520, 42, 38, 0, 0, 360] }, V2B = { ovaal: [322, 520, 22, 20, 0, 0, 360] };
  const VL = [[[404, 214], [364, 184], [350, 222], [366, 248], [402, 250], [404, 214]], [[322, 162], [290, 148], [284, 190], [308, 204], [322, 162]]];
  const KOP = { ovaal: [500, 268, 17, 17, 0, 0, 360] }, BORST = { ovaal: [500, 326, 21, 46, 0, 0, 360] }, LIJF = { ovaal: [500, 450, 15, 88, 0, 0, 360] };
  const SPR = [[492, 254], [456, 180], [408, 112]], ROEST = '#c2451f', BRUIN = '#3d2a20', GEEL = '#f0b429', BLAUW = '#3f6fc4';
  const veldB = [[474, 330, 10], [400, 270, 32], [300, 200, 30], [200, 160, 18], [300, 340, 6]], veldO = [[474, 420, -45], [380, 480, -50], [290, 560, -52], [340, 420, -20]];
  const beide = (o) => [o, { ...o, v: S(o.v), buiten: o.buiten && o.buiten.map(S), veld: o.veld && o.veld.map(([x, y, h]) => [1000 - x, y, -h]), vlekken: o.vlekken && o.vlekken.map(([x, y, a, b, h, d]) => [1000 - x, y, a, b, -h, d]), samen: true }];
  LES({
    id: 'vlinder', groep: 'bloemen', titel: 'Dagpauwoog', minuten: 30, niveau: 2,
    leer: 'Je tekent een vlinder die links en rechts gelijk is.',
    nodig: ['potlood HB', 'gom', 'papier', 'kleurpotloden: oranjerood, bruin, geel en blauw'],
    kijk: ['Waar loopt de spiegellijn?', 'Zijn de bovenste vleugels even groot als de onderste?', 'Is de rand van de vleugels recht, of gegolfd?'],
    zelf: 'Bedenk je eigen vlinder. Teken alleen de linkerhelft met een patroon, en maak dan de rechterhelft in spiegelbeeld. Meet met je potlood of het klopt.',
    stappen: [
      { titel: 'De spiegellijn', doen: 'Trek een rechte middenlijn en teken een groot kruis van twee schuine lijnen.', delen: [
        { zeg: 'Een vlinder is links en rechts gelijk. Dat heet symmetrie. Begin daarom met een spiegellijn in het midden.', doe: [{ op: 'hulp', v: { recht: [[500, 80], [500, 710]] } }] },
        { zeg: 'De bovenste vleugels wijzen schuin omhoog, de onderste schuin naar beneden. Trek voor elke vleugel een schuine lijn, links en rechts even lang.', doe: [{ op: 'hulp', v: { recht: [[500, 330], [166, 104]] } }, { op: 'hulp', v: { recht: [[500, 330], [834, 104]] } }, { op: 'hulp', v: { recht: [[500, 380], [290, 640]] } }, { op: 'hulp', v: { recht: [[500, 380], [710, 640]] } }] },
        { zeg: 'Leg je potlood als maatlat van het midden tot de punt. Is het links even ver als rechts?', doe: [{ op: 'pijl', x: 480, y: 66, naar: [176, 66], tekst: '' }, { op: 'pijl', x: 520, y: 66, naar: [824, 66], tekst: '' }] }] },
      { titel: 'Het lijfje', doen: 'Teken een kop, een borst en een lang achterlijf.', delen: [
        { zeg: 'Het lijfje heeft drie delen: een klein rond kopje, een dikke borst en een lang, smal achterlijf.', doe: [KOP, BORST, LIJF].map(v => ({ op: 'lijn', v, dik: 2.8 })) },
        { zeg: 'De voelsprieten buigen naar buiten, met een knopje aan het einde.', doe: [SPR, S(SPR)].flatMap(v => [{ op: 'lijn', v, dik: 2.4 }, { op: 'lijn', v: { ovaal: [...v[2], 3, 3, 0, 0, 720] }, dik: 6, kort: true }]) }] },
      { titel: 'De vleugels', doen: 'Teken eerst links, dan rechts. Vergelijk na elke lijn.', delen: [
        { zeg: 'Teken de linker bovenvleugel. De voorrand is een mooie boog, en de buitenrand is een beetje gegolfd.', doe: [{ op: 'lijn', v: BA }, { op: 'lijn', v: BB }] },
        { zeg: 'Nu dezelfde vleugel rechts, maar in spiegelbeeld. Doe het stukje voor stukje, en kijk telkens naar links.', doe: [{ op: 'lijn', v: S(BA) }, { op: 'lijn', v: S(BB) }] },
        { zeg: 'De ondervleugels zijn ronder, met onderaan een klein puntje.', doe: [{ op: 'lijn', v: OA }, { op: 'lijn', v: S(OA) }, { op: 'gomhulp' }] }] },
      { titel: 'Het patroon', doen: 'Teken de grote ogen, de vlekken en de rand, links en rechts op dezelfde plaats.', delen: [
        { zeg: 'Op elke vleugel staat een oog. Daarmee jaagt de vlinder vogels weg! Zet ze links en rechts even hoog.', doe: [V1, V2, V1B, V2B].flatMap(v => [{ op: 'lijn', v, dik: 2.4 }, { op: 'lijn', v: S(v), dik: 2.4 }]) },
        { zeg: 'Langs de vleugels loopt een donkere rand, en vooraan zitten twee donkere vlekken.', doe: [RBA, RO, ...VL].flatMap(v => [{ op: 'lijn', v, dik: 2, a: .6 }, { op: 'lijn', v: S(v), dik: 2, a: .6 }]) }] },
      { titel: 'De kleuren', doen: 'Kleur van licht naar donker: eerst geel, dan oranjerood, dan bruin.', delen: [
        { zeg: 'Begin altijd met de lichtste kleur. Geel komt rond de ogen van de bovenvleugels en tussen de vlekken.', doe: [...beide({ op: 'toon', v: V1, buiten: [V1B], basis: .75, hoek: 30, kleur: GEEL, stap: 5 }), ...beide({ op: 'toon', v: [[352, 186], [324, 164], [310, 206], [350, 222], [352, 186]], basis: .75, hoek: 30, kleur: GEEL, stap: 5 })] },
        { zeg: 'Dan het oranjerood. Je streepjes lopen van het lijfje naar de buitenrand, net als de adertjes in de vleugel.', doe: [...beide({ op: 'toon', v: ROB, buiten: [V1, ...VL, [[352, 186], [324, 164], [310, 206], [350, 222], [352, 186]]], basis: .72, vlekken: [[300, 270, 90, 50, 20, -.25]], veld: veldB, kleur: ROEST, stap: 6 }), ...beide({ op: 'toon', v: RO, buiten: [V2], basis: .7, vlekken: [[400, 470, 50, 60, 0, -.2]], veld: veldO, kleur: ROEST, stap: 6 })] },
        { zeg: 'Blauw in de ogen, en bruin in de vlekken en langs de rand.', doe: [...beide({ op: 'toon', v: V1B, basis: .8, hoek: 40, kleur: BLAUW, stap: 4.5 }), ...beide({ op: 'toon', v: V2B, basis: .85, hoek: 40, kleur: BLAUW, stap: 4.5 }), ...beide({ op: 'toon', v: V2, buiten: [V2B], basis: .3, hoek: 40, kleur: GEEL, stap: 5 }), ...VL.flatMap(v => beide({ op: 'toon', v, basis: .95, hoek: 30, kleur: BRUIN, stap: 5 })), ...beide({ op: 'toon', v: BOV, buiten: [ROB], basis: .8, veld: veldB, kleur: BRUIN, stap: 5 }), ...beide({ op: 'toon', v: OND, buiten: [RO], basis: .8, veld: veldO, kleur: BRUIN, stap: 5 })] }] },
      { titel: 'Diepte en haartjes', doen: 'Maak het donker bij het lijf en teken fijne adertjes.', delen: [
        { zeg: 'Dicht bij het lijf worden de vleugels donkerder. Leg daar wat bruin over het rood.', doe: [...beide({ op: 'toon', v: BOV, buiten: [V1], basis: 0, vlekken: [[480, 340, 120, 60, 20, .8]], veld: veldB, kleur: BRUIN, stap: 6 }), ...beide({ op: 'toon', v: OND, buiten: [V2], basis: 0, vlekken: [[480, 410, 90, 110, 0, .8], [380, 398, 120, 26, -14, .6]], veld: veldO, kleur: BRUIN, stap: 6 })] },
        { zeg: 'Trek enkele fijne adertjes, van het lijf naar de rand.', doe: [[[474, 330], [380, 290], [214, 250]], [[474, 344], [370, 336], [240, 318]], [[474, 400], [390, 450], [366, 500]], [[474, 430], [420, 520], [390, 590]]].flatMap(v => [{ op: 'lijn', v, dik: 1.8, a: .6, kleur: BRUIN, dun: .4 }, { op: 'lijn', v: S(v), dik: 1.8, a: .6, kleur: BRUIN, dun: .4 }]) },
        { zeg: 'Het lijfje krijgt korte haartjes en een donkere kant. Je vlinder is klaar om weg te vliegen!', doe: [{ op: 'toon', v: KOP, basis: .75, hoek: 70, kleur: BRUIN, stap: 5 }, { op: 'toon', v: BORST, basis: .5, vlekken: [[512, 330, 20, 50, 0, .6]], hoek: 70, kleur: BRUIN, stap: 5 }, { op: 'toon', v: LIJF, basis: .45, vlekken: [[508, 450, 14, 90, 0, .7]], hoek: 5, kleur: BRUIN, stap: 5 }, { op: 'vacht', v: BORST, basis: .7, hoek: 90, len: 16, stap: 6 }, ...[0, 1, 2, 3, 4, 5].map(i => ({ op: 'lijn', kort: true, v: [[487, 390 + i * 23], [500, 396 + i * 23], [513, 390 + i * 23]], dik: 2 }))] }] }
    ],
    check: ['Links en rechts zijn bijna gelijk', 'De ogen staan even hoog', 'Ik begon met de lichtste kleur', 'Bij het lijf zijn de vleugels donkerder'],
    aandacht: 'een dagpauwoog met open vleugels in kleurpotlood: links en rechts symmetrisch rond een middenlijn, bovenvleugels schuin omhoog met gegolfde rand, rondere ondervleugels, op elke vleugel een oogvlek op dezelfde hoogte, oranjerood met bruine rand, donkerder bij het lijf'
  });
})();
