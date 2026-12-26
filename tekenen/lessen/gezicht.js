(function () {
  const { spiegel } = VORM;
  const KOP = [[500, 160], [610, 190], [668, 300], [665, 410], [625, 510], [560, 580], [500, 598], [440, 580], [375, 510], [335, 410], [332, 300], [390, 190], [500, 160]];
  const BOVEN = [[402, 372], [435, 355], [468, 372]], ONDER = [[402, 372], [435, 390], [468, 372]];
  const BROUW = [[396, 338], [432, 322], [474, 332]], OOR = [[336, 372], [308, 362], [298, 400], [310, 448], [342, 470]];
  const HAAR = [[318, 440], [292, 300], [345, 172], [470, 118], [590, 130], [678, 200], [708, 310], [682, 440]], LIJN = [[340, 350], [350, 290], [392, 252], [460, 262], [540, 222], [610, 250], [648, 290], [660, 350]];
  const O = (x, y, r) => ({ ovaal: [x, y, r, r, 0, 0, 360] });
  const l = (v, dik, a) => ({ op: 'lijn', v, dik, a });
  const beide = (v, dik) => [l(v, dik), l(spiegel(v), dik)];
  const h = v => ({ op: 'hulp', v: { recht: v } });
  LES({
    id: 'gezicht', groep: 'gezichten', titel: 'Een gezicht, stap voor stap', minuten: 25, niveau: 1,
    leer: 'Je leert waar de ogen, de neus en de mond echt staan.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'lat', 'papier', 'een spiegel'],
    kijk: ['Staan je ogen hoog op je hoofd, of in het midden?', 'Hoeveel ogen passen er tussen je twee ogen?', 'Hoe hoog staan je oren?'],
    zelf: 'Ga voor de spiegel zitten en teken jezelf. Meet eerst met je potlood waar je ogen staan. Lach niet te breed, want stilzitten is al moeilijk genoeg.',
    stappen: [
      { titel: 'Het ei', doen: 'Teken een ei met de punt naar beneden, en een lijn in het midden.', delen: [
        { zeg: 'Een gezicht tekenen lijkt moeilijk, maar er bestaan vaste plekken. Als je die kent, lukt het bijna altijd.' },
        { zeg: 'Teken zacht een ei. De brede kant is boven, de smalle kant is de kin.', doe: [{ op: 'hulp', v: KOP }] },
        { zeg: 'Trek nu een lijn van boven naar onder, precies door het midden.', doe: [h([[500, 130], [500, 630]])] }] },
      { titel: 'De drie lijnen', doen: 'Zet de ooglijn in het midden, dan de neuslijn en de mondlijn.', delen: [
        { zeg: 'Nu komt het geheim. De ogen staan niet bovenaan, maar precies in het midden tussen de kruin en de kin. Trek daar een lijn.', doe: [h([[300, 376], [700, 376]])] },
        { zeg: 'De onderkant van de neus komt halverwege tussen de ogen en de kin.', doe: [h([[360, 488], [640, 488]])] },
        { zeg: 'En de mond komt een klein stukje daaronder, dichter bij de neus dan bij de kin.', doe: [h([[390, 530], [610, 530]])] }] },
      { titel: 'De ogen', doen: 'Teken twee amandels op de ooglijn, met een oogbreedte ertussen.', delen: [
        { zeg: 'Een oog lijkt op een amandel: een boog boven en een vlakkere boog onder. Teken eerst het linkeroog op de lijn.', doe: [l(BOVEN, 4.2), l(ONDER, 2.6)] },
        { zeg: 'Tussen de ogen past nog precies een oog. Teken daarna het rechteroog, even groot.', doe: [l(spiegel(BOVEN), 4.2), l(spiegel(ONDER), 2.6)] },
        { zeg: 'In elk oog komt een rond iris met een zwarte pupil. Laat een wit puntje vrij, dan leeft het oog.', doe: [435, 565].flatMap(x => [l(O(x, 373, 15), 2.6), { op: 'toon', v: O(x, 373, 14), basis: .55, stap: 3, len: 9 }, { op: 'toon', v: O(x, 373, 7), basis: 1, stap: 3, len: 7 }, { op: 'gom', v: O(x - 6, 368, 4), basis: 1, stap: 2, len: 5, dik: 5 }]) },
        { zeg: 'Boven de ogen staan de wenkbrauwen, als zachte boogjes.', doe: beide(BROUW, 5) }] },
      { titel: 'Neus, mond en oren', doen: 'Teken een klein neusje, een mond en de oren tussen ooglijn en neuslijn.', delen: [
        { zeg: 'Een neus teken je niet helemaal. Een klein boogje onderaan en twee kleine vleugeltjes zijn genoeg.', doe: [l([[482, 482], [500, 492], [518, 482]]), l([[478, 470], [470, 482], [480, 488]], 2.6), l([[522, 470], [530, 482], [520, 488]], 2.6)] },
        { zeg: 'De mond begint met de lijn tussen de lippen, met een klein dipje in het midden. Daarboven en daaronder komen de lippen.', doe: [l([[445, 527], [475, 533], [500, 530], [525, 533], [555, 527]], 3.8), l([[452, 526], [480, 516], [500, 523], [520, 516], [548, 526]], 2.4), l([[458, 533], [480, 549], [500, 552], [520, 549], [542, 533]], 2.4)] },
        { zeg: 'De oren beginnen bij de ooglijn en eindigen bij de neuslijn.', doe: beide(OOR) }] },
      { titel: 'Kin, nek en haar', doen: 'Trek de omtrek na, teken de nek en schouders en daarna het haar.', delen: [
        { zeg: 'Trek nu het onderste deel van het ei duidelijk na. Dat zijn de wangen en de kin.', doe: [l([[335, 360], [335, 410], [375, 510], [440, 580], [500, 598], [560, 580], [625, 510], [665, 410], [665, 360]])] },
        { zeg: 'De nek is bijna even breed als de ogen uit elkaar staan. Daaronder komen de schouders, als een zachte berg.', doe: beide([[450, 585], [448, 640], [400, 665], [300, 690], [250, 735]]).concat([l([[448, 640], [500, 668], [552, 640]], 2.8)]) },
        { zeg: 'Het haar begint boven het ei, want haar heeft dikte. Teken de buitenkant wat groter dan het hoofd.', doe: [l(HAAR)] },
        { zeg: 'Teken daarna de haarlijn op het voorhoofd. Gom je hulplijnen weg.', doe: [l(LIJN), { op: 'gomhulp' }] }] },
      { titel: 'Haren en schaduw', doen: 'Geef het haar streepjes en leg zachte schaduw onder de kin en naast de neus.', delen: [
        { zeg: 'Haar teken je in de richting waarin het valt: vanaf de kruin naar buiten en naar beneden.', doe: [{ op: 'toon', v: { p: HAAR.concat(LIJN.slice().reverse()), dicht: true }, basis: .34, veld: [[330, 380, 100], [360, 220, 130], [500, 150, 90], [640, 220, 50], [670, 380, 80]], len: 34, stap: 6 }] },
        { zeg: 'Een beetje grijs onder de kin, naast de neus en onder de onderlip maakt het gezicht rond. Doe het heel zacht.', doe: [{ op: 'toon', v: { recht: [[448, 598], [500, 610], [552, 598], [552, 642], [500, 660], [448, 642]] }, basis: .3, hoek: -45 }, { op: 'toon', v: { ovaal: [514, 462, 7, 26, -8, 0, 360] }, basis: .1, hoek: -70 }, { op: 'toon', v: { ovaal: [500, 562, 30, 7, 0, 0, 360] }, basis: .25, hoek: -10 }] },
        { zeg: 'Kijk nog eens naar je werk. Staan de ogen mooi in het midden? Dan heb je het belangrijkste al geleerd.' }] }
    ],
    check: ['Mijn ogen staan halverwege het hoofd', 'Tussen de ogen past een oog', 'De oren staan tussen ooglijn en neus', 'Het haar is groter dan het hoofd'],
    aandacht: 'een gezicht van voren met juiste verhoudingen: ogen halverwege het hoofd met een oogbreedte ertussen, neus halverwege ogen en kin, mond iets eronder, oren tussen ooglijn en neus, haar met volume. Wees mild: dit is moeilijk voor een kind'
  });
})();
