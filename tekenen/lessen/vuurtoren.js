(function () {
  const { omk } = VORM, H = 490, X = 600, R = p => ({ recht: p }), w = y => 46 + (y - 210) * .085, k = y => (H - y) * .085;
  // boog rond de toren op hoogte y: boven ooghoogte bol naar boven, eronder bol naar onder
  const boog = (y, b = w(y), m = k(y)) => Array.from({ length: 9 }, (_, i) => { const h = Math.PI * i / 8; return [X - b * Math.cos(h), y - m * Math.sin(h)]; });
  const Y0 = 216, Y1 = 580, band = (a, b) => [boog(a), omk(boog(b))], B = [[262, 312], [372, 426], [490, 536]].map(q => band(...q)), TOREN = [boog(Y0), omk(boog(Y1))];
  const GAL = [boog(204, 66, 22), omk(boog(222, 66, 22))], GLAS = [boog(136, 34, 14), omk(boog(192, 34, 14))], KOEP = [[[558, 138], [566, 110], [600, 84], [634, 110], [642, 138]], omk(boog(138, 42, 14))];
  const ROTS = R([[330, 750], [350, 690], [396, 668], [408, 624], [456, 610], [470, 584], [524, 574], [530, 568], [676, 566], [724, 580], [742, 612], [800, 622], [830, 664], [886, 676], [930, 720], [980, 734], [980, 750], [330, 750]]);
  const VL = [[[470, 584], [500, 630], [456, 680], [480, 750]], [[600, 572], [580, 626], [640, 664], [610, 750]], [[742, 612], [716, 656], [770, 700], [752, 750]], [[396, 668], [430, 706], [412, 750]], [[830, 664], [820, 710], [860, 750]]];
  const DEUR = [[[580, 580], [580, 534], [596, 520], [612, 534], [612, 580]]], RAAM = [[588, 340], [592, 450]].map(([x, y]) => R([[x, y], [x + 14, y], [x + 14, y + 24], [x, y + 24], [x, y]]));
  const ROOD = '#cf3527', DR = '#8f1a14', BLAUW = '#4a86b8', DB = '#1f4f7d';
  const golf = (x, y, l, s = 1) => [[x, y], [x + l * .25, y - 7 * s], [x + l * .5, y], [x + l * .75, y - 6 * s], [x + l, y + 1]];
  const MEEUW = [[210, 170, 1], [300, 120, .7], [830, 220, .8]].flatMap(([x, y, s]) => [[[x - 44 * s, y - 8 * s], [x - 22 * s, y - 20 * s], [x, y]], [[x, y], [x + 22 * s, y - 20 * s], [x + 44 * s, y - 8 * s]]]);
  const WOLK = [[[90, 330], [120, 290], [170, 296], [200, 262], [260, 268], [280, 300], [330, 304], [350, 332]], [[760, 380], [790, 350], [830, 356], [860, 330], [910, 340], [940, 374]]];
  const LIJST = [TOREN, GAL, GLAS, KOEP, ROTS];
  LES({
    id: 'vuurtoren', groep: 'gebouwen', titel: 'Vuurtoren aan zee', minuten: 30, niveau: 2,
    leer: 'Je tekent een ronde toren en leert hoe banden eromheen buigen.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'papier', 'rood en blauw kleurpotlood'],
    kijk: ['Is de toren onderaan breder dan bovenaan?', 'Welke kant buigen de rode banden op? Zijn ze overal even bol?', 'Waar ligt de horizon?'],
    zelf: 'Zoek thuis iets ronds en hoogs: een thermosfles, een kaars of een rol keukenpapier. Hou het hoog en laag voor je, en kijk hoe de rand van vorm verandert. Bouw er dan op papier je eigen toren van.',
    stappen: [
      { titel: 'Horizon en middenlijn', doen: 'Teken een horizon en een rechte middenlijn voor de toren.', delen: [
        { zeg: 'Aan zee zie je de horizon heel goed. Trek hem recht en zacht, onder het midden van je blad.', doe: [{ op: 'hulp', v: R([[20, H], [980, H]]) }] },
        { zeg: 'De toren staat kaarsrecht. Daarom beginnen we met een middenlijn, en meten we links en rechts even ver.', doe: [{ op: 'hulp', v: R([[X, 70], [X, 600]]) }, ...[Y0, 400, Y1].map(y => ({ op: 'hulp', v: R([[X - w(y), y], [X + w(y), y]]) }))] }] },
      { titel: 'De toren', doen: 'Teken een toren die naar boven smaller wordt.', delen: [
        { zeg: 'Een vuurtoren is een lange buis, die naar boven een beetje smaller wordt. Trek beide kanten vlot van boven naar onder.', doe: [{ op: 'lijn', v: R([[X - w(Y0), Y0], [X - w(Y1), Y1]]) }, { op: 'lijn', v: R([[X + w(Y0), Y0], [X + w(Y1), Y1]]) }] },
        { zeg: 'Bovenaan komt een balkon, dan een huisje van glas voor de lamp, en een ronde koepel.', doe: [...GAL.map(v => ({ op: 'lijn', v })), { op: 'lijn', v: R([[534, 204], [534, 222]]) }, { op: 'lijn', v: R([[666, 204], [666, 222]]) }, { op: 'lijn', v: R([[566, 136], [566, 184]]) }, { op: 'lijn', v: R([[634, 136], [634, 184]]) }, ...[584, 601, 617].map(x => ({ op: 'lijn', v: R([[x, 124], [x, 180]]), dik: 2 })), { op: 'lijn', v: KOEP[0] }, { op: 'lijn', v: KOEP[1] }, { op: 'lijn', v: R([[600, 84], [600, 60]]), dik: 3 }] },
        { zeg: 'Rond het balkon loopt een leuning.', doe: [{ op: 'lijn', v: boog(172, 66, 22), dik: 2.2 }, ...boog(204, 66, 22).map(([x, y]) => ({ op: 'lijn', kort: true, v: R([[x, y], [x, y - 32]]), dik: 2 }))] }] },
      { titel: 'De banden buigen', doen: 'Teken de banden. Hoe hoger boven de horizon, hoe boller ze zijn.', delen: [
        { zeg: 'Nu opletten, dit is de kern van de les. De toren is rond, dus elke band buigt. Maar niet overal evenveel!', doe: [] },
        { zeg: 'Op de hoogte van je ogen, dus aan de horizon, is een band bijna recht. Hoe hoger je kijkt, hoe boller de boog.', doe: [490, 426, 372, 312, 262].map(y => ({ op: 'lijn', v: boog(y), dik: 2.8 })) },
        { zeg: 'En onder de horizon buigt de band de andere kant op. Probeer het maar eens met een glas dat je voor je ogen op en neer beweegt.', doe: [{ op: 'lijn', v: boog(536), dik: 2.8 }, { op: 'pijl', x: 760, y: 240, naar: [664, 268], tekst: 'bol' }, { op: 'pijl', x: 790, y: 440, naar: [682, 484], tekst: 'bijna recht' }] }] },
      { titel: 'De rotsen', doen: 'Teken hoekige rotsen, een deur en twee raampjes. Gom je hulplijnen weg.', delen: [
        { zeg: 'De toren staat op rotsen. Die teken je met korte, hoekige lijnen, heel anders dan de gladde toren.', doe: [{ op: 'lijn', v: R(ROTS.recht.slice(0, -2)) }, ...VL.map(v => ({ op: 'lijn', v: R(v), dik: 2.4 }))] },
        { zeg: 'Zet er een deurtje in en twee kleine raampjes. Gom dan je hulplijnen weg.', doe: [{ op: 'lijn', v: DEUR, dik: 2.8 }, ...RAAM.map(v => ({ op: 'lijn', v, dik: 2.4 })), { op: 'gomhulp' }] }] },
      { titel: 'Rood en rond', doen: 'Kleur de banden rood: links licht, rechts donker.', delen: [
        { zeg: 'Kleur drie banden rood. Je streepjes buigen mee rond de toren.', doe: [{ op: 'licht', x: 80, y: 80 }, ...B.map((v, i) => ({ op: 'toon', v, buiten: [...DEUR, ...RAAM], basis: .72, vlekken: [[566, [290, 400, 514][i], 22, 60, 0, -.3]], veld: [[540, 400, -8], [600, 400, 0], [660, 400, 8]], kleur: ROOD, stap: 5 })), { op: 'toon', v: KOEP, basis: .75, vlekken: [[582, 110, 18, 16, 0, -.4]], hoek: 20, kleur: ROOD, stap: 5 }] },
        { zeg: 'De toren is een buis. Rechts komt dus donkerrood op het rood, en grijs op het wit.', doe: [...B.map(v => ({ op: 'toon', v, buiten: DEUR, basis: 0, vlekken: [[660, 400, 46, 330, 0, 1]], hoek: 86, kleur: DR, stap: 5 })), { op: 'toon', v: KOEP, basis: 0, vlekken: [[632, 124, 24, 34, 0, 1]], hoek: 60, kleur: DR, stap: 5 }, { op: 'toon', v: TOREN, buiten: [...B, ...DEUR, ...RAAM], basis: .03, vlekken: [[662, 400, 56, 340, 0, .75], [600, 214, 80, 26, 0, .7]], hoek: 86, stap: 6 }, { op: 'toon', v: GAL, basis: .25, vlekken: [[650, 206, 50, 40, 0, .6]], hoek: 86, stap: 5 }, { op: 'toon', v: GLAS, basis: .1, vlekken: [[624, 150, 20, 50, 0, .6]], hoek: 86, stap: 5 }, ...[...DEUR, ...RAAM].map(v => ({ op: 'toon', v, basis: .85, hoek: 86, stap: 4.5 }))] }] },
      { titel: 'De ruwe rotsen', doen: 'Geef elk rotsblok een lichte en een donkere kant.', delen: [
        { zeg: 'Elk rotsblok is een soort doos. De linkerkant vangt licht, de rechterkant is donker. Arceer in verschillende richtingen, dan lijkt het ruw.', doe: [{ op: 'toon', v: ROTS, basis: .16, vlekken: [[480, 690, 60, 90, 20, .6], [640, 660, 70, 80, -10, .65], [770, 700, 70, 80, 0, .65], [890, 720, 80, 50, 20, .6], [600, 582, 110, 24, 0, .55]], veld: [[400, 700, 60], [520, 640, -50], [640, 680, 70], [760, 640, -40], [880, 710, 50]], stap: 6 }] }] },
      { titel: 'De zee', doen: 'Teken golven: ver weg klein en dicht op elkaar, vooraan groot.', delen: [
        { zeg: 'De zee is ver weg een rustige streep, en vooraan zie je echte golven. Net als bij perspectief worden ze groter naar je toe.', doe: [{ op: 'lijn', v: R([[20, H], [980, H]]), dik: 2, a: .6, buiten: LIJST }, ...[[40, 512, 90], [180, 508, 80], [330, 514, 90], [760, 510, 90], [890, 514, 80], [90, 542, 130], [280, 548, 130], [780, 556, 150], [40, 590, 180], [250, 604, 150], [70, 654, 220], [120, 716, 200]].map(([x, y, l]) => ({ op: 'lijn', kort: true, v: golf(x, y, l, l / 110), dik: 1.6 + l / 90, a: .7, kleur: DB, buiten: LIJST }))] },
        { zeg: 'Kleur het water blauw met liggende streepjes. Laat stukjes wit, dat is het schuim en de glinstering.', doe: [{ op: 'toon', v: R([[20, H], [980, H], [980, 740], [20, 740], [20, H]]), buiten: LIJST, basis: .42, vlekken: [[360, 640, 90, 90, 0, -.4], [200, 570, 170, 20, 0, -.3], [120, 690, 160, 18, 0, -.3], [500, 500, 700, 26, 0, .3]], hoek: 0, len: 44, stap: 7, kleur: BLAUW }] },
        { zeg: 'Nog enkele meeuwen, een wolk en wat spatten tegen de rotsen. Schip ahoi, je vuurtoren is klaar!', doe: [...MEEUW.map(v => ({ op: 'lijn', kort: true, v, dik: 3 })), ...WOLK.map(v => ({ op: 'lijn', v, dik: 2, a: .4 })), { op: 'vacht', v: [[320, 740], [330, 680], [380, 640], [440, 590], [400, 700], [320, 740]], basis: 0, vlekken: [[370, 680, 70, 90, 0, .5]], wild: true, len: 5, stap: 14, dik: 3 }] }] }
    ],
    check: ['De toren staat recht en wordt smaller naar boven', 'De banden buigen, en bovenaan het meest', 'De rechterkant van de toren is donkerder', 'De golven vooraan zijn groter'],
    aandacht: 'een ronde vuurtoren met rode en witte banden op rotsen aan zee: symmetrisch rond een middenlijn, naar boven smaller, banden die boller worden naarmate ze hoger boven de horizon liggen, schaduw rechts zodat de toren rond lijkt, hoekige rotsen met licht en donker, golven die vooraan groter zijn'
  });
})();
