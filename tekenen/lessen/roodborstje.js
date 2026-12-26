(function () {
  const omk = q => q.slice().reverse();
  const KOP = [[646, 262], [636, 218], [600, 184], [552, 172], [506, 186], [474, 220]];
  const RUG = [[474, 220], [440, 266], [396, 316], [346, 372], [296, 432]];
  const BORST = [[650, 290], [664, 330], [664, 390], [644, 450], [602, 504], [540, 540], [470, 552]];
  const ONDER = [[470, 552], [410, 552], [360, 544], [318, 534]];
  const STAARTB = [[296, 432], [250, 490], [200, 552], [158, 610]], STAARTO = [[158, 610], [184, 624], [206, 618], [262, 572], [318, 534]];
  const SNAVELB = [[646, 262], [672, 264], [698, 276]], SNAVELO = [[698, 276], [674, 284], [650, 290]];
  const VLEUGELB = [[462, 306], [410, 346], [340, 420], [276, 498], [226, 562]], VLEUGELO = [[226, 562], [300, 536], [380, 506], [450, 466], [498, 410], [506, 350], [462, 306]];
  const LIJF = [omk(KOP.concat(RUG.slice(1))), KOP.slice(0, 1), BORST, ONDER, { recht: [[318, 534], [296, 432]] }];
  const ROOD = [[646, 262], [628, 232], [598, 236], [578, 262], [560, 296], [540, 340], [536, 390], [556, 430], [596, 448], [640, 440], [664, 390], [664, 330], [650, 290]];
  const OOG = { ovaal: [600, 246, 17, 17, 0, 0, 360] };
  const veld = [[600, 200, 200], [520, 190, 160], [480, 260, 125], [400, 350, 130], [320, 440, 130], [620, 340, 105], [640, 420, 120], [560, 500, 160], [450, 530, 178], [340, 520, 165]];
  LES({
    id: 'roodborstje', groep: 'dieren', titel: 'Roodborstje', minuten: 25, niveau: 2,
    leer: 'Je leert veertjes tekenen met korte streepjes die allemaal dezelfde kant op liggen.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'oranje kleurpotlood', 'gom', 'papier'],
    kijk: ['Hoe schuin staat het lijfje?', 'Is de kop groot of klein, vergeleken met het lijf?', 'Welke kant liggen de veertjes op?'],
    zelf: 'Kijk een paar minuten door het raam naar een vogel. Maak vijf heel snelle schetsjes van een halve minuut, met alleen een ovaal, een cirkel, een snavel en een staart.',
    stappen: [
      { titel: 'Twee ronde vormen', doen: 'Teken zacht een ei voor het lijf en een cirkel voor de kop.', delen: [
        { zeg: 'Een roodborstje is een rond, bol vogeltje. Teken eerst heel zacht een schuin ei voor het lijf.', doe: [{ op: 'hulp', v: { ovaal: [478, 414, 212, 134, -34] } }] },
        { zeg: 'De kop is een cirkel die een stukje over het ei heen zit. Bij een roodborstje zie je bijna geen nek.', doe: [{ op: 'hulp', v: { ovaal: [562, 262, 90, 90, 0] } }] },
        { zeg: 'Dan de staart: twee rechte lijnen die schuin naar beneden lopen.', doe: [{ op: 'hulp', v: { recht: [[310, 440], [160, 610], [200, 620], [340, 530]] } }] }] },
      { titel: 'Snavel, oog en vleugel', doen: 'Zet de snavel, de plaats van het oog en de vleugel.', delen: [
        { zeg: 'Trek een hulplijn door het midden van de kop. Op het einde daarvan komt een klein, spits snaveltje.', doe: [{ op: 'hulp', v: { recht: [[480, 252], [700, 276]] } }, { op: 'hulp', v: { recht: [[648, 260], [698, 276], [650, 291]] } }] },
        { zeg: 'Het oog staat net boven die lijn, dicht bij de snavel.', doe: [{ op: 'hulp', v: { ovaal: [600, 246, 14, 14, 0] } }] },
        { zeg: 'De vleugel is een lange druppel. De ronde kant zit bij de schouder en de punt wijst naar de staart.', doe: [{ op: 'hulp', v: [VLEUGELB, VLEUGELO] }] }] },
      { titel: 'De echte lijnen', doen: 'Teken de omtrek met korte, losse lijntjes.', delen: [
        { zeg: 'Nu de echte omtrek. Eerst de snavel, met een streepje in het midden waar hij opengaat.', doe: [{ op: 'lijn', v: SNAVELB }, { op: 'lijn', v: SNAVELO }, { op: 'lijn', v: [[698, 276], [674, 275], [644, 278]], dik: 2.4 }] },
        { zeg: 'Ga dan over de kop en de rug naar de staart.', doe: [{ op: 'lijn', v: KOP, dik: 2.6 }, { op: 'lijn', v: RUG, dik: 2.6 }, { op: 'lijn', v: STAARTB }, { op: 'lijn', v: STAARTO }] },
        { zeg: 'De borst is mooi bol. Teken die niet met één strakke lijn, maar met kleine streepjes. Dan lijkt het zacht.', doe: [{ op: 'haren', v: BORST, hoek: 14, len: 22, stap: 8, dik: 2.4 }, { op: 'haren', v: ONDER, hoek: 14, len: 20, stap: 8, dik: 2.2 }] },
        { zeg: 'Teken de vleugel, met daarin enkele lange veren.', doe: [{ op: 'lijn', v: VLEUGELB, dik: 2.8 }, { op: 'lijn', v: VLEUGELO, dik: 2.8 }, { op: 'lijn', v: [[474, 440], [390, 480], [250, 548]], dik: 2.2 }, { op: 'lijn', v: [[448, 420], [372, 464], [254, 536]], dik: 2.2 }, { op: 'lijn', v: [[420, 400], [354, 450], [262, 524]], dik: 2.2 }] }] },
      { titel: 'Oog en pootjes', doen: 'Maak het oog donker met een wit puntje. Teken de pootjes op een tak.', delen: [
        { zeg: 'Het oog is groot en bijna helemaal zwart. Laat een klein wit puntje open. Daardoor lijkt het vogeltje te leven.', doe: [{ op: 'lijn', v: { ovaal: [600, 246, 14, 14, 0, 0, 360] }, dik: 4 }, { op: 'lijn', v: { ovaal: [600, 246, 7, 7, 0, 0, 720] }, dik: 14 }, { op: 'lijn', v: { ovaal: [605, 241, 1.4, 1.4, 0, 0, 360] }, dik: 6, kleur: '#fdfdfb', a: 1, spits: false }] },
        { zeg: 'De pootjes zijn heel dun. Ze houden een tak vast.', doe: [{ op: 'lijn', v: [[494, 548], [492, 580], [500, 612]], dik: 8, spits: false }, { op: 'lijn', v: [[432, 552], [426, 584], [432, 616]], dik: 8, spits: false }, { op: 'lijn', v: [[500, 612], [520, 616], [530, 630]], dik: 7, spits: false }, { op: 'lijn', v: [[500, 612], [504, 622], [506, 636]], dik: 7, spits: false }, { op: 'lijn', v: [[432, 616], [450, 620], [460, 634]], dik: 7, spits: false }, { op: 'lijn', v: [[432, 616], [434, 626], [436, 640]], dik: 7, spits: false }, { op: 'lijn', v: [[270, 640], [400, 624], [560, 618], [720, 602], [850, 578]], dik: 3 }, { op: 'lijn', v: [[270, 672], [400, 660], [560, 652], [720, 634], [850, 604]], dik: 3 }, { op: 'lijn', v: [[690, 604], [730, 574], [780, 556]], dik: 3 }] },
        { zeg: 'Gom je hulplijnen weg.', doe: [{ op: 'gomhulp' }] }] },
      { titel: 'De oranje borst', doen: 'Kleur het gezicht en de borst oranje met korte streepjes.', delen: [
        { zeg: 'Neem je oranje potlood. Het oranje loopt van het voorhoofd, rond het oog, tot op de borst.', doe: [{ op: 'vacht', v: ROOD, buiten: [OOG], basis: .5, vlekken: [[630, 350, 90, 130, 0, .3]], veld, kleur: '#d9541e', stap: 7, len: 22, dik: 2.2 }] },
        { zeg: 'Teken korte streepjes die naar beneden wijzen, zoals de veertjes liggen. Druk rechtsonder iets harder.', doe: [{ op: 'vacht', v: ROOD, buiten: [OOG], basis: .05, vlekken: [[636, 420, 80, 90, 20, .8], [560, 350, 40, 90, 10, .35]], veld, kleur: '#a8360f', stap: 7, len: 20, dik: 2 }] }] },
      { titel: 'Veertjes en schaduw', doen: 'Maak rug en vleugel grijs. De buik blijft licht met schaduw onderaan.', delen: [
        { zeg: 'Neem weer je gewone potlood. De kop en de rug krijgen korte, grijze streepjes. Volg altijd de richting van de veertjes.', doe: [{ op: 'licht', x: 860, y: 95 }, { op: 'toon', v: [[474, 240], [396, 318], [298, 432], [240, 510], [276, 498], [340, 420], [410, 346], [470, 300]], buiten: [[VLEUGELB, VLEUGELO]], basis: .32, hoek: 130, stap: 5.5 }, { op: 'vacht', buiten: [OOG, [VLEUGELB, VLEUGELO]], v: [[642, 246], [634, 218], [600, 186], [552, 174], [506, 188], [474, 222], [396, 318], [298, 432], [300, 480], [400, 440], [500, 370], [540, 350], [562, 290], [580, 258], [604, 232]], basis: .4, vlekken: [[440, 300, 120, 60, -48, .3], [500, 230, 60, 60, 0, .15]], veld, stap: 7 }] },
        { zeg: 'De vleugel is donkerder. Vooral tussen de lange veren mag je goed doordrukken.', doe: [{ op: 'toon', v: [VLEUGELB, VLEUGELO], basis: .22, vlekken: [[300, 520, 160, 34, -30, .4], [470, 440, 90, 30, -48, .35], [350, 455, 150, 22, -42, .3], [250, 540, 60, 30, -35, .3]], veld: [[460, 360, 130], [300, 500, 142]], len: 30, stap: 6 }, { op: 'lijn', v: [[480, 446], [390, 487], [240, 556]], dik: 4.5 }, { op: 'lijn', v: [[456, 420], [374, 466], [244, 546]], dik: 4 }, { op: 'lijn', v: [[430, 396], [354, 450], [250, 534]], dik: 4 }, { op: 'haren', v: [[470, 330], [494, 370], [484, 420], [452, 456]], hoek: 60, len: 26, stap: 7 }, { op: 'haren', v: [[440, 340], [456, 372], [446, 404], [416, 432]], hoek: 60, len: 24, stap: 7 }, { op: 'toon', v: [STAARTB, STAARTO], basis: .55, veld: [[240, 540, 130]], len: 34 }] },
        { zeg: 'De buik is bijna wit. Alleen onderaan, waar minder licht komt, teken je zachte schaduw.', doe: [{ op: 'vacht', v: [[318, 534], [410, 552], [470, 552], [540, 540], [602, 504], [640, 450], [560, 430], [530, 350], [500, 400], [440, 470], [340, 526]], buiten: [[VLEUGELB, VLEUGELO]], basis: .1, vlekken: [[450, 560, 200, 75, -6, .55], [580, 520, 90, 50, -38, .4]], veld, stap: 8, len: 22 }] },
        { zeg: 'Geef ook de tak een donkere onderkant, dan ligt hij niet plat op je blad. Kleur de snavel donker.', doe: [{ op: 'toon', v: [[[270, 640], [400, 624], [560, 618], [720, 602], [850, 578]], [[850, 604], [720, 634], [560, 652], [400, 660], [270, 672]]], basis: .22, vlekken: [[560, 652, 340, 24, -6, .5]], veld: [[560, 640, -5]], len: 34 }, { op: 'toon', v: [SNAVELB, SNAVELO], basis: .7, hoek: 10, stap: 4, len: 14 }] },
        { zeg: 'Prachtig, je eigen roodborstje!' }] }
    ],
    check: ['De kop en het lijf zijn mooi rond', 'De veertjes liggen allemaal in dezelfde richting', 'Het oog heeft een wit puntje', 'De onderkant van de buik en de tak is donkerder'],
    aandacht: 'een roodborstje in zijaanzicht op een tak: ronde kop zonder nek, eivormig lijf, klein spits snaveltje, donker oog met glanspuntje, oranje gezicht en borst, veertjes als korte streepjes in de groeirichting, schaduw onderaan de buik en onder de tak'
  });
})();
