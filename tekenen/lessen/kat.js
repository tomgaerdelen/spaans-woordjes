(function () {
  const omk = q => q.slice().reverse(), sp = q => q.map(a => [1000 - a[0], a[1]]);
  // linkerhelft; de rechterhelft is het spiegelbeeld
  const WANG = [[330, 300], [306, 350], [298, 410], [312, 470], [350, 526], [404, 572], [456, 600], [500, 606]];
  const OORB = [[330, 300], [306, 230], [298, 160], [306, 92]], OORR = [[306, 92], [352, 130], [398, 172], [430, 212]];
  const KRUIN = [[430, 212], [465, 202], [500, 199]];
  const HELFT = [omk(KRUIN), omk(OORR), omk(OORB), WANG];
  const HOOFD = [omk(KRUIN), omk(OORR), omk(OORB), WANG, omk(sp(WANG)), sp(OORB), sp(OORR), sp(KRUIN)];
  const KOPZ = [omk(KRUIN), [[430, 212], [380, 244], [330, 300]], WANG, omk(sp(WANG)), sp([[330, 300], [380, 244], [430, 212]]), sp(KRUIN)];
  const OREN = [[...OORB, ...OORR, [380, 244], [330, 300]]];
  const OOGB = [[362, 372], [382, 346], [414, 336], [444, 352], [462, 390]], OOGO = [[462, 390], [434, 402], [398, 402], [374, 390], [362, 372]];
  const OOG = [OOGB, OOGO], NEUS = [[474, 452], [500, 446], [526, 452], [516, 470], [500, 480], [484, 470], [474, 452]];
  const BINNEN = [[336, 268], [318, 200], [320, 130], [360, 170], [398, 214], [366, 236], [336, 268]];
  const hw = [[500, 230, -90], [440, 240, -112], [380, 270, -130], [340, 330, -155], [320, 420, 170], [340, 500, 150], [400, 560, 125], [470, 590, 100], [450, 480, 160], [420, 440, 165], [490, 380, -90], [470, 420, -110], [310, 150, -95], [330, 220, -100], [400, 180, -75], [440, 320, -110]];
  const veld = hw.concat(hw.map(([x, y, h]) => [1000 - x, y, 180 - h]));
  const beide = f => [f(q => q), f(sp)];
  const NIET = [OOG, OOG.map(sp), NEUS];
  const spv = v => v.map(a => [1000 - a[0], a[1], a[2], a[3], -a[4], a[5]]);
  const dub = v => v.concat(spv(v));
  LES({
    id: 'kat', groep: 'dieren', titel: 'Kattenkop', minuten: 35, niveau: 3,
    leer: 'Je tekent een gezicht dat links en rechts gelijk is, met echte kattenogen en strepen.',
    nodig: ['potlood HB', 'zacht potlood 2B of 4B', 'gom', 'papier'],
    kijk: ['Hoe ver staan de ogen uit elkaar: past er nog een oog tussen?', 'Staan de ogen in de helft van de kop, of hoger?', 'Welke kant wijzen de haartjes op?'],
    zelf: 'Kies een foto van een hond of een kat die je kent. Meet eerst waar de ogen, de neus en de oren staan, en teken dan pas.',
    stappen: [
      { titel: 'Cirkel met een kruis', doen: 'Teken zacht een cirkel met een kruis erin.', delen: [
        { zeg: 'We kijken een kat recht in de ogen. Teken eerst heel zacht een grote cirkel.', doe: [{ op: 'hulp', v: { ovaal: [500, 392, 200, 192, 0] } }] },
        { zeg: 'Trek een lijn van boven naar beneden, precies in het midden. Trek ook een lijn van links naar rechts. Dit kruis helpt je om alles gelijk te maken.', doe: [{ op: 'hulp', v: { recht: [[500, 170], [500, 625]] } }, { op: 'hulp', v: { recht: [[280, 376], [720, 376]] } }] },
        { zeg: 'De snuit is een kleinere, platte cirkel onderaan.', doe: [{ op: 'hulp', v: { ovaal: [500, 505, 98, 76, 0] } }] }] },
      { titel: 'De oren en de ogen plaatsen', doen: 'Zet twee driehoeken voor de oren en twee ovalen voor de ogen.', delen: [
        { zeg: 'De oren zijn grote driehoeken. Ze staan aan de zijkant van de kop, niet helemaal bovenaan.', doe: [{ op: 'hulp', v: { recht: [[330, 300], [304, 88], [436, 212]] } }, { op: 'hulp', v: { recht: sp([[330, 300], [304, 88], [436, 212]]) } }] },
        { zeg: 'De ogen liggen op de dwarse lijn. Goed om te weten: tussen de twee ogen past ongeveer nog één oog.', doe: [{ op: 'hulp', v: { ovaal: [412, 370, 48, 32, 14] } }, { op: 'hulp', v: { ovaal: [588, 370, 48, 32, -14] } }] },
        { zeg: 'De neus is een klein driehoekje op de lijn in het midden.', doe: [{ op: 'hulp', v: { recht: [[472, 450], [528, 450], [500, 480], [472, 450]] } }] }] },
      { titel: 'De ogen', doen: 'Teken de ogen met een schuine binnenhoek en een smalle pupil.', delen: [
        { zeg: 'Teken eerst de ogen. Een kattenoog is een amandel. De hoek bij de neus ligt lager dan de buitenste hoek.', doe: [{ op: 'lijn', v: OOGB, dik: 5 }, { op: 'lijn', v: OOGO, dik: 3.6 }, { op: 'lijn', v: sp(OOGB), dik: 5 }, { op: 'lijn', v: sp(OOGO), dik: 3.6 }] },
        { zeg: 'De pupil is een staand ovaal. Maak die heel donker, maar laat bovenaan een wit glanspuntje.', doe: [418, 582].flatMap(x => [{ op: 'lijn', v: { ovaal: [x, 370, 15, 27, 0, 0, 360] }, dik: 4 }, { op: 'lijn', v: { ovaal: [x, 370, 6.5, 18, 0, 0, 1080] }, dik: 16 }]).concat([410, 574].map(x => ({ op: 'lijn', v: { ovaal: [x, 357, 2.4, 2.4, 0, 0, 720] }, dik: 8, kleur: '#fdfdfb', a: 1, spits: false }))) }] },
      { titel: 'Neus, mond en omtrek', doen: 'Teken neus en mond, en dan de omtrek met korte haartjes.', delen: [
        { zeg: 'Teken de neus. Daaronder komt een kort streepje, en dan twee boogjes naar opzij. Dat is de mond.', doe: [{ op: 'lijn', v: NEUS, dik: 3.6 }, { op: 'lijn', v: { recht: [[500, 480], [500, 506]] }, dik: 3 }, { op: 'lijn', v: [[500, 506], [482, 526], [456, 530], [432, 518]], dik: 3.2 }, { op: 'lijn', v: sp([[500, 506], [482, 526], [456, 530], [432, 518]]), dik: 3.2 }] },
        { zeg: 'Nu de oren. Teken de rand met een stevige lijn.', doe: [{ op: 'lijn', v: OORB }, { op: 'lijn', v: OORR }, { op: 'lijn', v: sp(OORB) }, { op: 'lijn', v: sp(OORR) }] },
        { zeg: 'De kop zelf krijgt geen strakke rand. Teken korte haartjes die naar buiten wijzen. Zo ziet hij er zacht uit.', doe: [{ op: 'haren', v: WANG, hoek: 38, len: 24, stap: 8, bocht: .15 }, { op: 'haren', v: sp(WANG), hoek: -38, len: 24, stap: 8, bocht: -.15 }, { op: 'haren', v: KRUIN, hoek: -60, len: 18, stap: 7 }, { op: 'haren', v: sp(KRUIN), hoek: 60, len: 18, stap: 7, bocht: .2 }] },
        { zeg: 'Gom de hulplijnen weg.', doe: [{ op: 'gomhulp' }] }] },
      { titel: 'De ogen laten glanzen', doen: 'Geef de ogen een grijze laag, bovenaan donkerder.', delen: [
        { zeg: 'Geef de ogen een heel lichte laag. Bovenaan maak je ze donkerder, want daar valt de schaduw van het ooglid.', doe: beide(m => ({ op: 'toon', v: OOG.map(m), buiten: [{ ovaal: [m([410, 0])[0] === 410 ? 410 : 574, 357, 6, 6, 0, 0, 360] }], basis: .14, vlekken: [[m([412, 0])[0], 340, 70, 26, 0, .65]], hoek: 85, stap: 4, len: 13 })) },
        { zeg: 'Kleur ook de neus grijs, met een lichter plekje bovenaan.', doe: [{ op: 'toon', v: NEUS, basis: .5, vlekken: [[500, 454, 22, 8, 0, -.4], [488, 470, 10, 8, 0, .4], [512, 470, 10, 8, 0, .4]], hoek: 80, stap: 4, len: 12 }] }] },
      { titel: 'Vacht in de juiste richting', doen: 'Teken korte haartjes: vanaf de neus naar buiten toe.', delen: [
        { zeg: 'Nu de vacht. De haartjes groeien vanaf de neus naar buiten. Op het voorhoofd wijzen ze omhoog, op de wangen naar opzij.', doe: [{ op: 'pijl', x: 500, y: 400, naar: [500, 260], van: 0 }, { op: 'pijl', x: 440, y: 470, naar: [330, 490], van: .12 }, { op: 'pijl', x: 560, y: 470, naar: [670, 490], van: .12 }, { op: 'vacht', v: { recht: OREN[0] }, basis: .24, veld, stap: 8, len: 16, knip: true }, { op: 'vacht', v: { recht: sp(OREN[0]) }, basis: .24, veld, stap: 8, len: 16, knip: true }, { op: 'vacht', v: KOPZ, buiten: NIET, basis: .27, vlekken: dub([[455, 510, 70, 55, 0, -.16]]), veld, stap: 8.5, len: 22 }] },
        { zeg: 'De binnenkant van de oren is donkerder. Vooraan hangen er enkele lange, witte haren voor.', doe: beide(m => ({ op: 'vacht', v: BINNEN.map(a => m([a])[0]), basis: .4, vlekken: [[m([[352, 0]])[0][0], 200, 50, 80, 0, .45]], veld, stap: 6, knip: true })) }] },
      { titel: 'De strepen', doen: 'Teken de letter M op het voorhoofd en strepen op de wangen.', delen: [
        { zeg: 'Een tijgerkat heeft een letter M op het voorhoofd. Teken die met donkere haartjes, niet met een lijn.', doe: [{ op: 'vacht', v: HOOFD, buiten: NIET, basis: 0, vlekken: [[500, 268, 15, 78, 0, .95]].concat(dub([[466, 272, 13, 76, -10, .9], [428, 278, 14, 66, -24, .85], [446, 326, 40, 11, 30, .55]])), veld, stap: 5.5, len: 22 }] },
        { zeg: 'Van de buitenste ooghoek lopen twee strepen over de wang.', doe: [{ op: 'vacht', v: HOOFD, buiten: NIET, basis: 0, vlekken: dub([[334, 398, 52, 11, -6, .95], [340, 442, 56, 12, -20, .9], [366, 494, 56, 12, -34, .8], [350, 330, 34, 11, 32, .7]]), veld, stap: 5.5, len: 20 }] }] },
      { titel: 'Schaduw en snorharen', doen: 'Leg schaduw rond de ogen, naast de neus en onder de kin. Trek dan de snorharen.', delen: [
        { zeg: 'Met schaduw krijgt de kop vorm. Maak het donkerder naast de neus, rond de ogen en onder de kin.', doe: [{ op: 'licht', x: 110, y: 90 }, { op: 'vacht', v: HOOFD, buiten: NIET, basis: 0, vlekken: dub([[472, 420, 16, 50, 6, .55], [412, 332, 62, 16, 8, .5], [410, 412, 62, 14, 4, .4], [470, 540, 60, 16, 8, .45], [440, 596, 100, 26, 22, .55]]).concat([[660, 470, 60, 150, 14, .32]]), veld, stap: 6, len: 18 }] },
        { zeg: 'Zet enkele stipjes op de snuit. Daar komen de snorharen uit.', doe: dub([[448, 500], [430, 506], [452, 514], [434, 494]].map(a => [a[0], a[1], 0, 0, 0, 0])).map(a => ({ op: 'lijn', v: { ovaal: [a[0], a[1], 1, 1, 0, 0, 360] }, dik: 4.5 })) },
        { zeg: 'De snorharen trek je in één snelle beweging, van de snuit naar buiten. Oefen dat gerust eerst op een ander blad.', doe: [[[440, 500], [340, 482], [212, 492]], [[434, 508], [330, 508], [206, 536]], [[438, 516], [346, 534], [232, 584]], [[446, 494], [352, 460], [236, 446]]].flatMap(q => [{ op: 'lijn', v: q, dik: 2.8 }, { op: 'lijn', v: sp(q), dik: 2.8 }]) },
        { zeg: 'Wauw, hij kijkt je recht aan! Goed gedaan.' }] }
    ],
    check: ['De ogen staan even hoog', 'De ogen hebben een wit glanspuntje', 'De haartjes groeien van de neus naar buiten', 'Er is schaduw naast de neus en onder de kin'],
    aandacht: 'een kattenkop recht van voren: symmetrie, amandelvormige ogen op de halve hoogte met een oogbreedte ertussen, driehoekige oren aan de zijkant, haartjes die van de neus naar buiten groeien, donkere strepen met een M op het voorhoofd, schaduw rond ogen, naast de neus en onder de kin'
  });
})();
