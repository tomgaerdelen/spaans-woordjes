(function () {
  const { spiegel } = VORM;
  const WANG = [[350, 318], [346, 410], [380, 500], [440, 560], [500, 582], [560, 560], [620, 500], [654, 410], [650, 318]];
  const HAAR = [[352, 440], [322, 330], [344, 210], [428, 142], [530, 128], [625, 165], [675, 250], [678, 340], [650, 440]];
  const PONY = [[350, 318], [392, 312], [455, 290], [520, 245], [545, 212]], PONY2 = [[545, 212], [580, 265], [620, 300], [650, 318]];
  const STAART = [[628, 170], [700, 142], [782, 186], [826, 280], [822, 390], [800, 470], [836, 548], [868, 566], [806, 580], [748, 540], [728, 460], [742, 360], [730, 270], [668, 228]];
  const VLOK = [[645, 200], [722, 215], [775, 300], [772, 420], [780, 500], [828, 556]];
  const O = (x, y, r) => ({ ovaal: [x, y, r, r, 0, 0, 360] });
  const l = (v, dik, a) => ({ op: 'lijn', v, dik, a });
  const beide = (v, dik) => [l(v, dik), l(spiegel(v), dik)];
  const BRUIN = '#8a5a2b', ROOD = '#c8202f';
  const KAP = { p: HAAR.slice(0, 9).concat(PONY2.slice().reverse(), PONY.slice().reverse()), dicht: true };
  LES({
    id: 'paardenstaart', groep: 'gezichten', titel: 'Meisje met paardenstaart', minuten: 30, niveau: 2,
    leer: 'Je tekent een meisje met een zwierige paardenstaart en glanzend haar.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'bruin en rood kleurpotlood', 'gom', 'papier'],
    kijk: ['Waar zit het elastiekje?', 'Welke kant gaan de haren op?', 'Waar glanst het haar?'],
    zelf: 'Teken een vriendin, een zus of jezelf met haar eigen kapsel. Kijk goed: waar begint het haar, waar is het vastgemaakt en waar valt het naartoe?',
    stappen: [
      { titel: 'Het gezicht', doen: 'Teken een zacht ei met de middenlijn en de ooglijn, en trek de wangen na.', delen: [
        { zeg: 'Eerst het gezicht, net zoals in de gezichtenles. Teken zacht een ei, een lijn in het midden en de ooglijn halverwege.', doe: [{ op: 'hulp', v: { ovaal: [500, 372, 156, 210] } }, { op: 'hulp', v: { recht: [[500, 140], [500, 620]] } }, { op: 'hulp', v: { recht: [[320, 376], [680, 376]] } }] },
        { zeg: 'Trek nu alleen de wangen en de kin duidelijk na. De bovenkant laten we open, daar komt het haar.', doe: [l(WANG)] }] },
      { titel: 'Ogen, neus en mond', doen: 'Teken de ogen op de lijn, een klein neusje en een lach.', delen: [
        { zeg: 'Teken twee ogen op de ooglijn, met bovenaan een dikke boog en een paar wimpers aan de buitenkant.', doe: beide([[400, 376], [434, 356], [468, 374]], 5).concat(beide([[406, 382], [434, 394], [462, 382]], 2.4), beide([[402, 373], [388, 362]], 3), beide([[410, 364], [400, 349]], 3)) },
        { zeg: 'Kleur in elk oog een ronde iris en laat een wit puntje vrij.', doe: [435, 565].flatMap(x => [{ op: 'toon', v: O(x, 376, 16), basis: .9, stap: 3, len: 10 }, { op: 'gom', v: O(x - 6, 370, 5), basis: 1, stap: 2, len: 6, dik: 6 }]) },
        { zeg: 'Voeg de wenkbrauwen toe, een klein neusje en een vrolijke mond.', doe: beide([[398, 340], [432, 326], [470, 336]], 4).concat([l([[488, 476], [502, 484], [514, 474]], 3), l([[452, 518], [478, 536], [500, 540], [522, 536], [548, 518]], 4), l([[458, 522], [500, 522], [542, 522]], 2.2)]) }] },
      { titel: 'Het haar op het hoofd', doen: 'Teken de ronding van het haar en de schuine pony.', delen: [
        { zeg: 'Het haar ligt als een muts over het hoofd, maar iets groter. Ga van de ene wang over de kruin naar de andere.', doe: [l(HAAR)] },
        { zeg: 'De pony begint bovenaan op een punt, de scheiding, en valt in een boog naar links en naar rechts.', doe: [l(PONY), l(PONY2), { op: 'gomhulp' }] }] },
      { titel: 'De paardenstaart', doen: 'Teken het elastiekje en de zwierige staart.', delen: [
        { zeg: 'Rechts bovenaan zit het elastiekje. Teken daar een klein kort bandje.', doe: [l({ ovaal: [648, 196, 20, 40, 45, 0, 360] })] },
        { zeg: 'De staart komt uit het elastiekje, gaat eerst omhoog en opzij, en valt dan naar beneden. Onderaan eindigt ze in een punt.', doe: [l(STAART.slice(0, 8), 4)] },
        { zeg: 'Teken de andere kant van de staart, terug omhoog tot bij het elastiekje.', doe: [l(STAART.slice(7).concat([[650, 225]]), 4)] },
        { zeg: 'Zet er twee lange lijnen in die met de staart meebuigen. Dat zijn lokken.', doe: [l(VLOK, 2.6, .8), l([[660, 215], [742, 270], [752, 380], [745, 450], [768, 522]], 2.6, .8)] }] },
      { titel: 'Nek en T-shirt', doen: 'Teken de oren, de nek en een T-shirt.', delen: [
        { zeg: 'Teken de oortjes net onder de ooglijn, de nek en de schouders.', doe: beide([[348, 382], [324, 376], [318, 410], [330, 446], [356, 458]]).concat(beide([[458, 578], [458, 628], [412, 648], [322, 672], [282, 735]])) },
        { zeg: 'Een ronde halslijn maakt er een T-shirt van.', doe: [l([[444, 634], [500, 672], [556, 634]])] }] },
      { titel: 'Glanzend haar', doen: 'Kleur het haar in de richting van de lokken en laat glansplekken open.', delen: [
        { zeg: 'Haar kleur je nooit kriskras. Streep altijd mee met de lokken, van de scheiding naar buiten. Laat een smalle boog open, dat is de glans.', doe: [{ op: 'toon', v: KAP, buiten: [{ p: [[370, 240], [430, 190], [520, 172], [612, 205], [650, 250], [600, 232], [520, 196], [438, 214]], dicht: true }], basis: .6, veld: [[340, 400, 100], [380, 230, 140], [500, 180, 90], [600, 220, 40], [660, 400, 80]], len: 34, stap: 6, kleur: BRUIN }] },
        { zeg: 'Doe hetzelfde in de staart, van boven naar beneden in lange streken.', doe: [{ op: 'toon', v: { p: STAART, dicht: true }, buiten: [{ ovaal: [788, 300, 13, 70, -12, 0, 360] }], basis: .6, veld: [[660, 190, 0], [760, 220, 40], [790, 350, 95], [775, 480, 80], [830, 560, 25]], len: 36, stap: 6, kleur: BRUIN }] },
        { zeg: 'Waar de staart begint en onder de pony wordt het haar donkerder. Ga daar nog eens over met je zachte potlood.', doe: [{ op: 'toon', v: { p: STAART, dicht: true }, basis: 0, vlekken: [[680, 230, 90, 70, 30, .55], [745, 500, 40, 90, 0, .35]], veld: [[660, 190, 0], [760, 220, 40], [780, 480, 90]], len: 26 }, { op: 'toon', v: KAP, basis: 0, vlekken: [[350, 400, 60, 100, 0, .5], [650, 400, 60, 100, 0, .5]], hoek: 85, len: 26 }] },
        { zeg: 'Kleur het elastiekje en het T-shirt, en geef de wangen een heel zacht blosje. Wat een vrolijk meisje!', doe: [{ op: 'toon', v: { ovaal: [648, 196, 19, 39, 45, 0, 360] }, basis: .9, stap: 4, len: 12, kleur: ROOD }, { op: 'toon', v: { p: [[444, 636], [500, 674], [556, 636], [590, 649], [678, 672], [716, 735], [284, 735], [322, 672], [412, 649]] }, basis: .45, hoek: -50, kleur: ROOD }, { op: 'toon', v: O(400, 460, 30), basis: 0, vlekken: [[400, 460, 34, 24, 0, .35]], hoek: -45, kleur: ROOD }, { op: 'toon', v: O(600, 460, 30), basis: 0, vlekken: [[600, 460, 34, 24, 0, .35]], hoek: -45, kleur: ROOD }] }] }
    ],
    check: ['De ogen staan op dezelfde hoogte', 'De staart komt uit het elastiekje', 'Mijn streepjes volgen de lokken', 'Ik heb een glans opengelaten'],
    aandacht: 'een meisje van voren met een hoge paardenstaart opzij: ogen halverwege het hoofd, pony met scheiding, zwierige staart uit een elastiekje, haarstrepen in de richting van de lokken met glansplekken, T-shirt. Wees mild over de gelijkenis'
  });
})();
