(function () {
  const RUG = [[232, 356], [252, 318], [292, 286], [350, 264], [420, 251], [500, 247]];
  const RUG2 = [[618, 262], [700, 292], [770, 336], [822, 390], [846, 424]];
  const SNUITB = [[232, 356], [200, 366], [165, 378], [148, 389]];
  const SNUITO = [[148, 389], [152, 402], [176, 408], [214, 412], [250, 420]];
  const BUIK = [[250, 420], [310, 440], [400, 456], [500, 455], [600, 440], [700, 420], [780, 420], [822, 446]];
  const VIN = [[500, 247], [524, 214], [556, 184], [592, 166]], VINA = [[592, 166], [588, 200], [596, 234], [618, 262]];
  const BORST = [[352, 418], [372, 462], [410, 512], [452, 546], [484, 556]], BORSTA = [[484, 556], [480, 520], [462, 480], [446, 436]];
  const STAART1 = [[846, 424], [872, 402], [908, 384], [954, 380]], STAART1A = [[954, 380], [926, 404], [900, 432], [874, 452]];
  const STAART2 = [[874, 452], [884, 484], [886, 522], [874, 562]], STAART2A = [[874, 562], [848, 530], [828, 492], [822, 446]];
  const omk = q => q.slice().reverse();
  const BV = [BORST, BORSTA];
  const LIJF = [RUG, { recht: [[500, 247], [618, 262]] }, RUG2, { recht: [[846, 424], [822, 446]] }, omk(BUIK), omk(SNUITO), omk(SNUITB)];
  const STAART = [STAART1, STAART1A, STAART2, STAART2A];
  LES({
    id: 'dolfijn', groep: 'dieren', titel: 'Dolfijn', minuten: 20, niveau: 2,
    leer: 'Je bouwt een dier op uit grote vormen en maakt een gladde huid rond met schaduw.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'papier'],
    kijk: ['Welke grote boog zie je van de snuit tot de staart?', 'Hoeveel keer past de kop in de hele dolfijn?', 'Waar is de dolfijn het lichtst?'],
    zelf: 'Teken een dolfijn of een vis die de andere kant op springt. Begin weer met de boog, en laat het licht van dezelfde kant komen.',
    stappen: [
      { titel: 'De boog', doen: 'Teken heel zacht een boog met daarop een lang ovaal.', delen: [
        { zeg: 'We tekenen een dolfijn die uit het water springt. Begin met één gebogen lijn. Dat is zijn sprong.', doe: [{ op: 'hulp', v: [[150, 392], [300, 345], [470, 330], [640, 345], [770, 390], [870, 455]] }] },
        { zeg: 'Teken op die lijn een lang ovaal voor zijn lijf. Druk heel zacht, want dit gommen we later weg.', doe: [{ op: 'hulp', v: { ovaal: [440, 348, 225, 98, -1] } }] },
        { zeg: 'Vooraan komt een cirkel voor zijn kop. Die zit helemaal links in het ovaal.', doe: [{ op: 'hulp', v: { ovaal: [306, 352, 78, 72, 0] } }] }] },
      { titel: 'Snuit, vinnen en staart als driehoeken', doen: 'Zet eenvoudige vormen voor de snuit, de vinnen en de staart.', delen: [
        { zeg: 'De snuit is een kleine, stompe punt voor de cirkel.', doe: [{ op: 'hulp', v: { recht: [[238, 352], [150, 382], [150, 402], [246, 414]] } }] },
        { zeg: 'Boven op de rug staat een driehoek die naar achteren leunt. Onderaan, net achter de kop, komt de borstvin.', doe: [{ op: 'hulp', v: { recht: [[498, 250], [594, 164], [620, 264]] } }, { op: 'hulp', v: { recht: [[352, 420], [486, 558], [448, 438]] } }] },
        { zeg: 'De staart bestaat uit twee driehoeken, een beetje zoals een strik.', doe: [{ op: 'hulp', v: { recht: [[834, 436], [956, 378], [872, 454], [876, 564], [834, 436]] } }] }] },
      { titel: 'De echte omtrek', doen: 'Teken nu één vloeiende lijn rond je hulpvormen.', delen: [
        { zeg: 'Nu trekken we de echte lijn. Begin bij de snuit, ga met een bultje omhoog over het voorhoofd, en dan rustig over de rug.', doe: [{ op: 'lijn', v: omk(SNUITB) }, { op: 'lijn', v: RUG }] },
        { zeg: 'De rugvin is niet recht zoals een driehoek. De voorkant is bol en de achterkant is hol.', doe: [{ op: 'lijn', v: VIN }, { op: 'lijn', v: VINA }] },
        { zeg: 'Ga verder over de rug. Naar de staart toe wordt het lijf steeds smaller.', doe: [{ op: 'lijn', v: RUG2 }] },
        { zeg: 'Maak ook de staart zacht en gebogen, met een inkeping in het midden.', doe: [{ op: 'lijn', v: STAART1 }, { op: 'lijn', v: STAART1A }, { op: 'lijn', v: STAART2 }, { op: 'lijn', v: STAART2A }] },
        { zeg: 'En dan de onderkant: van de snuit, langs de buik, tot bij de staart. De borstvin teken je er mooi overheen.', doe: [{ op: 'lijn', v: [SNUITO, [[250, 420], [300, 438], [360, 449]]] }, { op: 'lijn', v: [[452, 456], [520, 454], [600, 440], [700, 420], [780, 420], [822, 446]] }, { op: 'lijn', v: BORST }, { op: 'lijn', v: BORSTA }] }] },
      { titel: 'Mond en oog', doen: 'Teken de mondlijn en een klein oog met een glanspuntje.', delen: [
        { zeg: 'De mond is een lange lijn vanaf de snuit, die achteraan een beetje omhoog krult. Daarom lijkt een dolfijn altijd te lachen.', doe: [{ op: 'lijn', v: [[150, 393], [190, 390], [228, 390], [258, 382], [272, 370]], dik: 2.8 }] },
        { zeg: 'Het oog staat net boven het einde van de mond. Hou het klein, en laat er een wit puntje in.', doe: [{ op: 'lijn', v: [[284, 350], [294, 341], [308, 341], [317, 350]], dik: 3 }, { op: 'lijn', v: [[284, 350], [296, 358], [317, 350]], dik: 2.2 }, { op: 'lijn', v: { ovaal: [301, 349, 5, 4.5, 0, 0, 360] }, dik: 9 }, { op: 'lijn', v: { ovaal: [298, 346, 1, 1, 0, 0, 360] }, dik: 4, kleur: '#fdfdfb', a: 1, spits: false }] },
        { zeg: 'Gom nu alle hulplijnen weg.', doe: [{ op: 'gomhulp' }] }] },
      { titel: 'Licht en eerste laag', doen: 'Geef de rug een lichtgrijze laag. De buik blijft bijna wit.', delen: [
        { zeg: 'Het licht komt van boven. Maar let op: een dolfijn heeft een donkere rug en een lichte buik. Dat is zijn eigen kleur.', doe: [{ op: 'licht', x: 150, y: 95 }] },
        { zeg: 'Geef de bovenste helft een zachte, grijze laag. Laat je streepjes meebuigen met het lijf.', doe: [{ op: 'toon', v: LIJF, buiten: [BV], basis: .07, vlekken: [[470, 290, 420, 125, 4, .42], [760, 370, 150, 80, 38, .3], [190, 385, 70, 30, -10, .15]], veld: [[200, 380, -10], [300, 320, -30], [450, 300, 0], [600, 310, 12], [780, 380, 40]], len: 30 }] },
        { zeg: 'De rugvin, de borstvin en de staart zijn iets donkerder dan het lijf.', doe: [{ op: 'toon', v: [VIN, VINA], basis: .42, vlekken: [[600, 230, 50, 60, 0, .25]], hoek: -55 }, { op: 'toon', v: BV, basis: .36, vlekken: [[455, 490, 36, 90, -35, .4]], hoek: 55, stap: 5.5 }, { op: 'toon', v: STAART, basis: .42, vlekken: [[850, 445, 45, 45, 0, .3]], hoek: -35 }] }] },
      { titel: 'Rond maken met schaduw', doen: 'Maak de flank donkerder, maar laat bovenaan een glansstreep.', delen: [
        { zeg: 'Nu maken we hem rond, net zoals de bol. Leg een donkere band over de zijkant, onder de rug.', doe: [{ op: 'toon', v: LIJF, buiten: [BV], basis: 0, vlekken: [[500, 330, 330, 48, 3, .52], [740, 372, 140, 34, 34, .5], [275, 352, 60, 40, -30, .28]], veld: [[250, 350, -20], [450, 330, 0], [600, 340, 8], [780, 395, 38]], len: 28 }] },
        { zeg: 'Ook onder de borstvin en helemaal onderaan de buik komt een zacht schaduwtje.', doe: [{ op: 'toon', v: LIJF, buiten: [BV], basis: 0, vlekken: [[440, 452, 200, 26, 2, .4], [470, 440, 60, 40, 0, .3], [205, 408, 60, 12, 6, .4]], hoek: 5, len: 22 }] },
        { zeg: 'Haal met je gom een lichte streep weg, boven op de rug. Daar glanst het water in de zon.', doe: [{ op: 'gom', v: LIJF, basis: 0, vlekken: [[400, 276, 135, 13, -8, 1], [700, 310, 60, 9, 26, .8], [272, 318, 26, 12, -48, .8]], veld: [[300, 290, -20], [420, 262, -6], [700, 306, 26]], len: 24, stap: 5 }] }] },
      { titel: 'Water', doen: 'Teken enkele losse golfjes en druppels.', delen: [
        { zeg: 'Tot slot een beetje water. Enkele losse golflijnen onderaan en een paar druppels zijn genoeg.', doe: [{ op: 'lijn', v: [[560, 640], [610, 622], [660, 636], [720, 612], [780, 632], [850, 610], [930, 628]], dik: 2.4, a: .7 }, { op: 'lijn', v: [[640, 672], [700, 656], [760, 670], [830, 650], [900, 664]], dik: 2.2, a: .6 }, { op: 'lijn', v: [[430, 660], [480, 648], [530, 662]], dik: 2, a: .5 }, { op: 'lijn', v: { ovaal: [905, 590, 6, 8, 20, 0, 360] }, dik: 2 }, { op: 'lijn', v: { ovaal: [842, 592, 5, 7, 0, 0, 360] }, dik: 2 }, { op: 'lijn', v: { ovaal: [930, 560, 4, 6, 0, 0, 360] }, dik: 2 }, { op: 'toon', v: { recht: [[380, 600], [990, 600], [990, 730], [380, 730]] }, basis: 0, vlekken: [[640, 660, 170, 22, 0, .3], [820, 650, 170, 26, -3, .4], [720, 690, 190, 16, 0, .25]], hoek: 0, len: 44 }] },
        { zeg: 'Klaar! Kijk van een afstandje naar je dolfijn. Lijkt zijn lijf mooi rond?' }] }
    ],
    check: ['Het lijf is een vloeiende boog', 'De rugvin leunt naar achteren', 'De rug is donker en de buik is licht', 'Er is een glansstreep op de rug'],
    aandacht: 'een springende dolfijn in zijaanzicht: vloeiende boog van het lijf, bol voorhoofd met korte snuit, rugvin die naar achteren leunt, donkere rug en lichte buik, ronde vorm door schaduw op de flank, glansstreep boven'
  });
})();
