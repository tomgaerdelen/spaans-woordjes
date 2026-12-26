(function () {
  const omk = q => q.slice().reverse();
  const KOPB = [[366, 236], [326, 238], [286, 260], [252, 296], [226, 334]], SNUIT = [[226, 334], [218, 352], [224, 370], [244, 384], [276, 392], [316, 392], [348, 384]];
  const OOR1 = [[366, 236], [366, 170], [384, 104], [416, 56], [440, 44]], OOR1A = [[440, 44], [454, 84], [448, 146], [428, 204], [408, 246]];
  const OOR2 = [[430, 198], [456, 140], [492, 96], [526, 78]], OOR2A = [[526, 78], [526, 124], [502, 180], [464, 230], [430, 262]];
  const RUG = [[430, 262], [478, 286], [540, 290], [610, 302], [680, 340], [734, 402], [758, 472], [752, 540], [724, 588]];
  const STAART = [[744, 520], [778, 508], [806, 528], [806, 566], [780, 590], [742, 586]];
  const BORST = [[348, 384], [326, 420], [318, 464], [328, 510], [344, 546]];
  const POOT = [[344, 546], [334, 580], [316, 604], [320, 620], [356, 624], [388, 616], [398, 582], [408, 548]];
  const ACHTER = [[724, 588], [690, 616], [620, 626], [540, 626], [486, 624], [474, 608], [492, 594], [540, 588]];
  const DIJ = [[540, 588], [508, 548], [506, 490], [540, 438], [600, 420], [660, 440]];
  const BUIK = [[408, 548], [440, 572], [488, 592]];
  const LIJF = [KOPB, SNUIT, BORST, POOT, BUIK, omk(ACHTER).slice(1, 5).reverse(), omk(RUG), { recht: [[430, 262], [366, 236]] }];
  const ROMP = [[366, 236], [326, 238], [286, 260], [252, 296], [226, 334], [218, 352], [224, 370], [244, 384], [276, 392], [348, 386], [326, 420], [318, 464], [328, 510], [344, 546], [334, 580], [316, 606], [322, 622], [356, 624], [388, 616], [400, 580], [408, 550], [440, 572], [488, 594], [474, 610], [488, 625], [540, 626], [620, 626], [690, 616], [724, 588], [752, 540], [758, 472], [734, 402], [680, 340], [610, 302], [540, 290], [478, 286], [430, 262]];
  const OOG = { ovaal: [300, 300, 23, 20, -12, 0, 360] };
  const veld = [[240, 345, -50], [280, 270, -30], [340, 250, -10], [300, 350, 10], [380, 300, 25], [350, 380, 40], [340, 460, 80], [350, 580, 95], [430, 340, 20], [500, 310, 8], [600, 320, 18], [700, 390, 50], [745, 480, 85], [720, 580, 130], [560, 400, 15], [440, 450, 60], [440, 540, 40], [560, 480, 60], [620, 460, 35], [680, 520, 70], [600, 560, 60], [600, 610, 175], [400, 120, -78], [430, 200, -78], [500, 130, -58], [470, 200, -55]];
  LES({
    id: 'konijn', groep: 'dieren', titel: 'Konijn', minuten: 30, niveau: 2,
    leer: 'Je tekent een zittend dier met een dikke, zachte vacht.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'papier'],
    kijk: ['Welke drie ovalen zie je in het konijn?', 'Zijn de oren langer of korter dan de kop?', 'Waar valt de schaduw?'],
    zelf: 'Teken een konijn dat iets anders doet: slapen, eten of springen. Begin met zachte ovalen en kijk naar een foto uit een boek.',
    stappen: [
      { titel: 'Drie ovalen', doen: 'Teken zacht een groot ovaal, een dij en een kop.', delen: [
        { zeg: 'Een zittend konijn is een grote, ronde bol met een kleinere bol ervoor. Teken eerst heel zacht het grote lijf.', doe: [{ op: 'hulp', v: { ovaal: [560, 455, 200, 158, 16] } }] },
        { zeg: 'Links boven komt de kop. Dat is een ei met de spitse kant naar links, een beetje naar beneden.', doe: [{ op: 'hulp', v: { ovaal: [318, 316, 104, 72, -24] } }] },
        { zeg: 'Achteraan zit een sterke achterpoot. Teken een cirkel voor de dij.', doe: [{ op: 'hulp', v: { ovaal: [606, 522, 104, 100, 0] } }] }] },
      { titel: 'Oren, poten en staart', doen: 'Zet de oren, de poten en het staartje.', delen: [
        { zeg: 'De oren zijn lang, bijna even lang als de kop zelf. Teken twee smalle blaadjes die naar achteren leunen.', doe: [{ op: 'hulp', v: [OOR1, OOR1A] }, { op: 'hulp', v: [OOR2, OOR2A] }] },
        { zeg: 'De voorpoot staat recht onder de borst. De achterpoot is lang en ligt plat op de grond.', doe: [{ op: 'hulp', v: { recht: [[340, 440], [338, 600], [318, 622], [388, 622], [410, 540]] } }, { op: 'hulp', v: { ovaal: [590, 608, 118, 20, 0] } }] },
        { zeg: 'En natuurlijk een pluizig staartje.', doe: [{ op: 'hulp', v: { ovaal: [776, 550, 36, 38, 0] } }] }] },
      { titel: 'De kop', doen: 'Teken de kop, het grote oog en de oren.', delen: [
        { zeg: 'Teken nu de echte lijn van de kop, van het voorhoofd tot aan de neus.', doe: [{ op: 'lijn', v: KOPB, dik: 2.8 }, { op: 'lijn', v: SNUIT, dik: 2.8 }] },
        { zeg: 'De oren zijn bovenaan afgerond. Teken in het voorste oor een tweede lijn, zodat je erin kunt kijken.', doe: [{ op: 'lijn', v: OOR1 }, { op: 'lijn', v: OOR1A }, { op: 'lijn', v: [[384, 222], [388, 160], [408, 100], [434, 60]], dik: 2.2 }, { op: 'lijn', v: OOR2 }, { op: 'lijn', v: OOR2A }] },
        { zeg: 'Het oog staat aan de zijkant van de kop. Het is groot, rond en donker, met een wit glanspuntje.', doe: [{ op: 'lijn', v: { ovaal: [300, 300, 21, 18, -12, 0, 360] }, dik: 4.5 }, { op: 'lijn', v: { ovaal: [300, 300, 11, 9, -12, 0, 1080] }, dik: 17 }, { op: 'lijn', v: { ovaal: [293, 293, 2.4, 2.4, 0, 0, 720] }, dik: 8, kleur: '#fdfdfb', a: 1, spits: false }] },
        { zeg: 'De neus is een klein schuin streepje, en de mond een kort lijntje daaronder.', doe: [{ op: 'lijn', v: [[224, 338], [236, 344], [238, 356]], dik: 4 }, { op: 'lijn', v: [[238, 356], [240, 368], [258, 374]], dik: 2.8 }] }] },
      { titel: 'Het lijf', doen: 'Teken het lijf met korte haartjes in plaats van een strakke lijn.', delen: [
        { zeg: 'Een konijn is zacht. Teken de rug daarom met korte haartjes die naar achteren wijzen.', doe: [{ op: 'haren', v: RUG, hoek: -14, len: 24, stap: 8 }] },
        { zeg: 'Doe hetzelfde voor de borst en het staartje.', doe: [{ op: 'haren', v: BORST, hoek: 18, len: 22, stap: 8 }, { op: 'haren', v: STAART, hoek: -35, len: 22, stap: 6 }] },
        { zeg: 'De poten krijgen een duidelijkere lijn, met kleine streepjes voor de tenen.', doe: [{ op: 'lijn', v: POOT, dik: 3 }, { op: 'lijn', v: BUIK, dik: 2.6 }, { op: 'lijn', v: ACHTER, dik: 3 }, { op: 'lijn', v: [[334, 622], [336, 610]], dik: 2.6 }, { op: 'lijn', v: [[352, 623], [354, 610]], dik: 2.6 }, { op: 'lijn', v: [[494, 624], [500, 610]], dik: 2.6 }, { op: 'lijn', v: [[512, 625], [518, 611]], dik: 2.6 }] },
        { zeg: 'Gom de hulplijnen weg.', doe: [{ op: 'gomhulp' }] }] },
      { titel: 'De eerste laag vacht', doen: 'Vul alles met korte, zachte haartjes in de groeirichting.', delen: [
        { zeg: 'Nu de vacht. Haartjes groeien van de neus naar de staart. Kijk naar de pijlen, en draai je blad gerust mee.', doe: [{ op: 'pijl', x: 400, y: 330, naar: [540, 350], van: 0 }, { op: 'pijl', x: 620, y: 370, naar: [710, 460], van: .1 }, { op: 'pijl', x: 360, y: 430, naar: [362, 540], van: .2 }, { op: 'vacht', v: ROMP, buiten: [OOG], basis: .3, vlekken: [[270, 372, 60, 26, 10, -.14], [300, 300, 44, 38, 0, -.14]], veld, stap: 8.5, len: 25 }] },
        { zeg: 'Geef ook de oren een laag, en maak de binnenkant donkerder.', doe: [{ op: 'vacht', v: [OOR1, OOR1A], basis: .24, vlekken: [[420, 140, 24, 100, 14, .5]], veld, stap: 7, len: 18, knip: true }, { op: 'vacht', v: [OOR2, OOR2A], basis: .34, vlekken: [[470, 190, 50, 60, 0, .35]], veld, stap: 7, len: 18, knip: true }] }] },
      { titel: 'Schaduw geeft vorm', doen: 'Maak het donkerder onder de kop, rond de dij en onderaan.', delen: [
        { zeg: 'Het licht komt van linksboven. Waar kan het licht niet goed bij? Onder de kin, achter de oren en onder de buik.', doe: [{ op: 'licht', x: 110, y: 95 }, { op: 'vacht', v: ROMP, buiten: [OOG], basis: 0, vlekken: [[372, 398, 70, 40, 24, .65], [440, 560, 90, 50, 25, .75], [416, 300, 56, 34, 10, .45], [400, 480, 40, 90, 0, .3]], veld, stap: 6.5, len: 22 }] },
        { zeg: 'Laat de dij opbollen. Maak een donkere rand ervoor, en maak de achterkant van het lijf donkerder.', doe: [{ op: 'vacht', v: ROMP, basis: 0, vlekken: [[496, 520, 26, 90, 8, .8], [540, 436, 70, 24, -34, .5], [724, 520, 60, 130, 8, .6], [630, 604, 130, 30, 0, .6]], veld, stap: 6.5, len: 22 }, { op: 'haren', v: omk(DIJ), hoek: -20, len: 18, stap: 9, dik: 2 }] },
        { zeg: 'Maak ook de haartjes op de rug wat voller. Het staartje blijft wit, met alleen onderaan wat schaduw.', doe: [{ op: 'vacht', v: ROMP, buiten: [OOG], basis: 0, vlekken: [[560, 330, 180, 46, 12, .4], [330, 262, 60, 24, -12, .35]], veld, stap: 7 }, { op: 'vacht', v: STAART, basis: .05, vlekken: [[770, 584, 50, 30, 0, .6]], hoek: 60, stap: 7, len: 18 }] }] },
      { titel: 'De grond en snorharen', doen: 'Leg schaduw onder het konijn, met wat gras. Trek de snorharen.', delen: [
        { zeg: 'Zonder schaduw op de grond lijkt je konijn te zweven. Leg een platte schaduw onder zijn poten, een beetje naar rechts.', doe: [{ op: 'toon', v: { recht: [[260, 590], [940, 590], [940, 690], [260, 690]] }, buiten: [ROMP, STAART], basis: 0, vlekken: [[560, 632, 290, 30, 0, .6], [720, 636, 210, 28, 0, .45]], hoek: 0, len: 36, stap: 6 }] },
        { zeg: 'Enkele grassprietjes maken het af.', doe: [{ op: 'haren', v: { recht: [[250, 640], [320, 646]] }, hoek: -88, len: 34, stap: 10, dik: 3 }, { op: 'haren', v: { recht: [[420, 652], [500, 656]] }, hoek: -84, len: 28, stap: 10, dik: 3 }, { op: 'haren', v: { recht: [[800, 646], [900, 640]] }, hoek: -80, len: 40, stap: 10, dik: 3 }] },
        { zeg: 'En tot slot de snorharen, met snelle, dunne streken.', doe: [{ op: 'lijn', v: [[248, 358], [200, 372], [150, 400]], dik: 2.4 }, { op: 'lijn', v: [[250, 364], [212, 390], [176, 424]], dik: 2.4 }, { op: 'lijn', v: [[254, 352], [300, 366], [350, 366]], dik: 2.2 }, { op: 'lijn', v: [[254, 360], [300, 382], [344, 394]], dik: 2.2 }] },
        { zeg: 'Klaar! Wat een zacht konijn heb jij getekend.' }] }
    ],
    check: ['De oren zijn lang genoeg', 'De haartjes volgen het lijf naar achteren', 'Onder de kin en de buik is het donkerder', 'Er ligt schaduw op de grond'],
    aandacht: 'een zittend konijn in zijaanzicht naar links: eivormige kop, lange oren, groot donker oog aan de zijkant met glanspunt, ronde rug, bolle dij, vacht als korte haartjes in de groeirichting, schaduw onder kin en buik, schaduw op de grond'
  });
})();
