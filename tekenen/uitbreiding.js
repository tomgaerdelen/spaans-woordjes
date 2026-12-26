/* Uitbreiding per les: extra stappen met schaduw, licht en textuur, na de gewone (basis)stappen.
   Voorbeeld met uitbreiding: voorbeelden/<id>-echt.webp */
(function () {
  const O = (x, y, rx, ry, rot) => ({ ovaal: [x, y, rx, ry || rx, rot || 0, 0, 360] });
  const V = p => ({ p, dicht: true });
  const R = p => ({ recht: p.concat([p[0]]) });
  const t = (v, basis, o) => Object.assign({ op: 'toon', v, basis }, o);
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const gom = (v, o) => Object.assign({ op: 'gom', v, basis: 1, stap: 3, len: 10, dik: 6 }, o);
  const veeg = (v, o) => Object.assign({ op: 'veeg', v, a: .4 }, o);
  const zon = { op: 'licht', x: 90, y: 90 };
  const U = window.UITBREIDING = {};

  /* lieveheersbeestje */
  const LB = O(500, 420, 200, 185), LBK = V([[398, 262], [410, 200], [460, 165], [540, 165], [590, 200], [602, 262]]);
  const LBS = [[420, 350, 34], [590, 352, 34], [380, 462, 30], [620, 460, 30], [446, 540, 26], [556, 540, 26]];
  const BLAD = V([[150, 560], [260, 380], [470, 190], [720, 180], [880, 140], [850, 340], [760, 540], [540, 650], [320, 640]]);
  U.lieveheersbeestje = [
    { titel: 'Bol maken', doen: 'Leg schaduw rechtsonder op het lijfje, met lagen over elkaar.', uitleg: 'Draai je streepjes mee met de ronding. Begin zacht en ga drie keer over het donkerste stukje.', delen: [
      { zeg: 'Nu maken we het beestje rond. Zet in gedachten de zon linksboven. Rechtsonder komt dan de schaduw.', doe: [zon] },
      { zeg: 'Leg met je gewone potlood een zachte grijze laag rechtsonder op het lijfje. Draai de streepjes mee met de ronding. Zo ontstaat een bol.', doe: [t(LB, 0, { buiten: [LBK], vlekken: [[600, 530, 210, 170, -35, .8]], hoek: -50 })] }] },
    { titel: 'Glans', doen: 'Gom een glansvlek linksboven op elke vleugel.', uitleg: 'Maak een puntje aan je gom en veeg in een beweging. Een kleine glans is mooier dan een grote.', delen: [
      { zeg: 'Een lieveheersbeestje glimt. Neem je gom en haal linksboven een kleine gebogen streep weg. Dat heet het glanslicht.', doe: [gom(O(385, 345, 14, 40, 40)), gom(O(555, 300, 10, 24, 50))] }] },
    { titel: 'Schaduw op het blad', doen: 'Teken een donkere schaduw onder het beestje en de nerven van het blad.', uitleg: 'De schaduw is vlak tegen het beestje het donkerst, en wordt naar buiten zachter.', delen: [
      { zeg: 'Het beestje zit op het blad, dus het maakt daar een schaduw. Kleur rechtsonder, vlak tegen het lijfje, een donkere rand.', doe: [t(O(540, 455, 205, 185), 0, { buiten: [LB, LBK], vlekken: [[640, 560, 190, 150, -35, .95]], hoek: 30 })] },
      { zeg: 'Teken tot slot de nerven van het blad. Een dikke middennerf en dunne zijtakjes. Nu lijkt het blad echt.', doe: [l([[150, 560], [420, 420], [650, 300], [860, 165]], { buiten: [LB, LBK], dik: 3 })].concat([[[290, 490], [280, 420]], [[350, 456], [420, 540]], [[700, 270], [690, 205]], [[760, 232], [830, 300]]].map(v => l(v, { dik: 2, a: .7, buiten: [LB, LBK] }))) }] }
  ];

  /* zonnebloem */
  const HART = O(500, 255, 88);
  U.zonnebloem = [
    { titel: 'Diepte bij de blaadjes', doen: 'Zet bij elk blaadje een schaduwtje vlak bij het hart en een nerf.', uitleg: 'Trek de streepjes van het hart weg en til je potlood op aan het einde. Zo wordt de schaduw vanzelf zachter.', delen: [
      { zeg: 'Bij het hart zitten de blaadjes dicht op elkaar, daar komt weinig licht. Zet rond het hart korte streepjes naar buiten.', doe: [{ op: 'haren', v: O(500, 255, 90), hoek: -90, len: 30, stap: 6, dik: 2.6, a: .55 }] },
      { zeg: 'Geef elk blaadje in het midden een dunne nerf. Dan lijkt het blaadje geplooid.', doe: Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2 - Math.PI / 2; return l([[500 + 100 * Math.cos(a), 255 + 100 * Math.sin(a)], [500 + 156 * Math.cos(a), 255 + 156 * Math.sin(a)]], { dik: 1.8, a: .65 }); }) }] },
    { titel: 'Pitten in het hart', doen: 'Teken stipjes in het hart en maak rechtsonder donker.', uitleg: 'Stipjes zet je door met de punt te tikken. In het midden groter, aan de rand kleiner.', delen: [
      { zeg: 'Een echt zonnebloemhart zit vol pitten. Tik met je potlood veel kleine rondjes, netjes in een spiraal.', doe: Array.from({ length: 70 }, (_, i) => { const a = i * 2.4, r = 9 * Math.sqrt(i); return l(O(500 + r * Math.cos(a), 255 + r * Math.sin(a), 3 + r / 40), { dik: 2.2, kort: true }); }) },
      { zeg: 'Maak de rechteronderkant van het hart extra donker. Nu staat het bol.', doe: [t(HART, 0, { vlekken: [[548, 310, 95, 80, -30, .9]], hoek: -45 })] }] },
    { titel: 'Steel en bladeren rond', doen: 'Maak een kant van de steel en de onderkant van de bladeren donker.', uitleg: 'Alle schaduwen zitten aan dezelfde kant: rechts en onder. Dat maakt de tekening geloofwaardig.', delen: [
      { zeg: 'De steel is rond. Kleur de rechterkant donker en laat links licht.', doe: [t(R([[501, 442], [512, 442], [508, 560], [516, 698], [503, 698], [498, 560]]), .65, { hoek: 85 })] },
      { zeg: 'Onder de nerf van elk blad leg je een schaduw. Zo lijkt het blad gevouwen, net als een echt blad.', doe: [t(V([[490, 545], [400, 520], [310, 502], [350, 560], [430, 575]]), .3, { hoek: 40 }), t(V([[510, 605], [600, 570], [692, 548], [652, 612], [572, 632]]), .3, { hoek: -40 })] }] }
  ];

  /* cactus */
  const STAM = V([[440, 560], [436, 300], [446, 210], [500, 170], [554, 210], [564, 300], [560, 560]]);
  const RAND = R([[372, 552], [628, 552], [628, 594], [372, 594]]), POT = R([[388, 594], [612, 594], [584, 712], [416, 712]]);
  U.cactus = [
    { titel: 'Rond als een buis', doen: 'Maak de rechterkant van de stam en de armen donker.', uitleg: 'Het donkerste stukje zit niet op de rand, maar er net naast. Aan de rand laat je een smal lichter lijntje.', delen: [
      { zeg: 'De stam is rond als een buis. Zet de zon linksboven en kijk welke kant in de schaduw ligt.', doe: [zon] },
      { zeg: 'Kleur een donkere strook net naast de rechterrand. Aan de rand zelf laat je een smal streepje lichter. Dat is teruggekaatst licht.', doe: [t(STAM, 0, { buiten: [RAND], vlekken: [[538, 380, 36, 330, 0, .9]], hoek: 88 })] },
      { zeg: 'Doe hetzelfde onderaan bij de armen.', doe: [t(V([[442, 420], [350, 416], [318, 380], [316, 290], [344, 300], [352, 385], [442, 392]]), 0, { vlekken: [[380, 418, 90, 34, 0, .85]], hoek: -10 }), t(V([[558, 470], [650, 464], [686, 424], [688, 350], [668, 360], [650, 430], [558, 440]]), 0, { vlekken: [[640, 462, 90, 34, 0, .85], [682, 400, 26, 80, 0, .7]], hoek: -20 })] }] },
    { titel: 'De pot en zijn schaduw', doen: 'Maak de pot rond, zet een schaduw onder de rand en op de tafel.', uitleg: 'Een rand werpt altijd een schaduw op wat eronder zit. Teken die als een donkere smalle band.', delen: [
      { zeg: 'De rand van de pot steekt uit. Daaronder valt een smalle donkere schaduw.', doe: [t(R([[390, 595], [610, 595], [606, 614], [394, 614]]), .75, { hoek: 0 })] },
      { zeg: 'Maak de pot rechts donkerder en veeg zacht met je vinger, zodat de overgang vloeit.', doe: [t(POT, 0, { vlekken: [[590, 660, 80, 100, 0, .85]], hoek: 75 }), veeg(POT, { hoek: 80, a: .3 })] },
      { zeg: 'Tot slot een platte schaduw op de tafel, naar rechts, weg van de zon. Nu staat je pot echt ergens.', doe: [t(O(600, 716, 130, 18), .5, { buiten: [POT], hoek: -4 }), l([[120, 712], [414, 712]], { dik: 2.2, a: .6 }), l([[586, 712], [900, 712]], { dik: 2.2, a: .6 })] }] }
  ];

  /* drie dennen */
  const DEN = (x, top, b, h) => R([[x, top], [x + b * .5, top + h * .34], [x + b * .26, top + h * .34], [x + b * .74, top + h * .66], [x + b * .46, top + h * .66], [x + b, top + h], [x - b, top + h], [x - b * .46, top + h * .66], [x - b * .74, top + h * .66], [x - b * .26, top + h * .34], [x - b * .5, top + h * .34]]);
  const DG = DEN(480, 130, 160, 470), DL = DEN(235, 270, 110, 320), DRe = DEN(745, 320, 95, 270);
  U.dennenbos = [
    { titel: 'Naalden', doen: 'Zet korte schuine streepjes onder elke laag.', uitleg: 'Streep van binnen naar buiten en naar beneden, zoals de takken hangen. Niet netjes op een rij.', delen: [
      { zeg: 'Van dichtbij zie je dat een den uit takken met naalden bestaat. Zet langs de onderkant van elke laag korte streepjes naar beneden.', doe: [[132, 130, 470, 160, 480], [290, 270, 320, 110, 235], [336, 320, 270, 95, 745]].flatMap(([, top, h, b, x], i) => [[.34, .5], [.66, .74], [1, 1]].map(([f, w]) => ({ op: 'haren', v: [[x - b * w, top + h * f - 4], [x + b * w, top + h * f - 4]], hoek: 75, len: i ? 16 : 24, stap: 7, dik: 2.4, a: .7, buiten: i ? [DG] : undefined }))) }] },
    { titel: 'Schaduw onder de takken', doen: 'Maak het stuk net onder elke laag donker.', uitleg: 'Elke laag maakt schaduw op de laag eronder. Daar druk je het hardst.', delen: [
      { zeg: 'Elke laag takken maakt schaduw op de laag eronder. Kleur daar een donkere band, rechts breder dan links.', doe: [t(DG, 0, { vlekken: [[500, 310, 90, 34, 0, .9], [510, 460, 150, 38, 0, .9], [520, 585, 190, 34, 0, .8]], hoek: 60 }), t(DL, 0, { buiten: [DG], vlekken: [[245, 390, 64, 24, 0, .8], [250, 492, 96, 26, 0, .8]], hoek: 60 }), t(DRe, 0, { buiten: [DG], vlekken: [[752, 420, 54, 20, 0, .65], [758, 506, 84, 22, 0, .65]], hoek: 60 })] }] },
    { titel: 'Maanlicht en sneeuw', doen: 'Kleur de lucht, hou de sneeuw wit en teken blauwe slagschaduwen.', uitleg: 'Een donkere lucht maakt de maan en de sneeuw veel witter. Kleur om de bomen heen.', delen: [
      { zeg: 'Maak de lucht zacht grijs en kleur om de bomen en de maan heen. Dan straalt de maan.', doe: [t(R([[60, 60], [940, 60], [940, 640], [60, 650]]), .22, { buiten: [DG, DL, DRe, O(800, 140, 54)], hoek: -45, len: 44 }), veeg(R([[60, 60], [940, 60], [940, 640], [60, 650]]), { buiten: [DG, DL, DRe, O(800, 140, 54)], a: .25 })] },
      { zeg: 'De maan staat rechts. Daarom vallen de schaduwen van de bomen naar links op de sneeuw. Teken ze plat en zacht.', doe: [t(O(380, 668, 130, 14), .45, { hoek: -3 }), t(O(150, 660, 90, 11), .35, { hoek: -3 }), t(O(690, 660, 70, 9), .3, { hoek: -3 })] }] }
  ];

  /* appelboom */
  const APP = [[330, 300], [420, 210], [545, 180], [660, 250], [690, 340], [480, 310], [590, 340], [655, 385], [322, 368]];
  const APO = APP.map(([x, y]) => O(x, y, 24));
  const KRUIN = V([[330, 420], [250, 390], [235, 300], [300, 240], [310, 160], [400, 125], [480, 150], [560, 100], [660, 130], [690, 215], [770, 250], [765, 350], [700, 405], [640, 440], [540, 420], [430, 445]]);
  const BOOM = V([[455, 650], [470, 540], [464, 458], [426, 404], [378, 372], [388, 356], [444, 390], [482, 428], [488, 352], [508, 350], [514, 428], [556, 386], [618, 354], [628, 370], [570, 406], [534, 458], [530, 540], [548, 650]]);
  U.appelboom = [
    { titel: 'Bladerbossen', doen: 'Verdeel de kruin in bolle plukken met elk een schaduw onderaan.', uitleg: 'Zie de kruin niet als een vlak, maar als een paar bollen naast elkaar. Elke bol is onderaan donker.', delen: [
      { zeg: 'Een echte kruin is niet plat. Ze bestaat uit plukken bladeren. Teken met kleine boogjes een paar plukken.', doe: [[[270, 330], [320, 350], [370, 335]], [[360, 200], [420, 260], [500, 245]], [[500, 150], [560, 240], [650, 215]], [[610, 300], [680, 310], [745, 300]], [[520, 370], [600, 400], [660, 395]]].map(v => l(v, { dik: 2.2, a: .65, buiten: APO.concat([BOOM]) })) },
      { zeg: 'Onder elke pluk komt schaduw, met kleine draaiende bewegingen. Bovenaan blijft het licht.', doe: [t(KRUIN, 0, { buiten: APO.concat([BOOM]), vlekken: [[320, 385, 90, 50, 0, .85], [430, 285, 100, 50, 0, .7], [580, 265, 100, 50, 0, .7], [690, 345, 80, 55, 0, .85], [560, 420, 130, 40, 0, .9]], wild: true, len: 14, stap: 6 })] }] },
    { titel: 'Ronde appels en bast', doen: 'Geef elke appel een schaduw en een glans, en de stam een bast.', uitleg: 'Op elke appel zit de glans op dezelfde plek: linksboven.', delen: [
      { zeg: 'Geef elke appel rechtsonder een klein schaduwtje, en haal linksboven met je gom een stipje weg.', doe: APP.flatMap(([x, y]) => [t(O(x, y, 23), 0, { vlekken: [[x + 12, y + 12, 26, 24, 0, .9]], stap: 4, len: 10 }), gom(O(x - 8, y - 8, 5), { stap: 2, len: 6 })]) },
      { zeg: 'De bast van een boom heeft ruwe lijnen van boven naar onder. Maak de rechterkant van de stam donker.', doe: [[[478, 640], [486, 560], [478, 470]], [[498, 645], [494, 590], [502, 540]], [[514, 610], [506, 520], [510, 450]], [[530, 640], [518, 570], [522, 500]]].map(v => l(v, { dik: 2.2, a: .7 })).concat([t(BOOM, 0, { vlekken: [[540, 540, 34, 150, 0, .9], [500, 440, 90, 40, 0, .6]], hoek: 85 })]) }] },
    { titel: 'Schaduw op het gras', doen: 'Teken onder de boom een grote platte schaduw.', uitleg: 'De schaduw is even breed als de kruin, maar heel plat.', delen: [
      { zeg: 'De grote kruin houdt het zonlicht tegen. Teken onder de boom een brede platte schaduw op het gras. Nu staat je boom stevig in de wei.', doe: [t(O(540, 668, 240, 22), .45, { buiten: [BOOM, O(625, 628, 24)], hoek: -3 })] }] }
  ];

  /* appel */
  const AP = [[500, 270], [560, 228], [648, 250], [695, 352], [668, 488], [575, 575], [500, 552], [425, 575], [332, 488], [305, 352], [352, 250], [440, 228], [500, 270]];
  U.appel = [
    { titel: 'Vegen en weerkaatsing', doen: 'Veeg de kleur glad en haal onderaan een smal randje licht terug.', uitleg: 'Veeg met je vingertop in kleine ronde bewegingen, altijd met de vorm van de appel mee.', delen: [
      { zeg: 'Nu maken we de appel echt glad. Veeg zacht met je vingertop over de kleur, met de ronding mee.', doe: [veeg(V(AP), { veld: [[380, 350, -70], [520, 260, 0], [660, 360, 70], [560, 530, 160]], buiten: [O(388, 325, 30, 42, 30)], a: .35 })] },
      { zeg: 'Kijk naar een echte appel: helemaal onderaan in de schaduw zit een smal lichtje. Dat is licht dat van de tafel terugkaatst. Haal het weg met je gom.', doe: [gom(V([[640, 520], [600, 558], [545, 572], [548, 564], [596, 548], [632, 514]]), { stap: 4 })] }] },
    { titel: 'Spikkels en houten tafel', doen: 'Zet kleine lichte spikkels op de appel en teken houtnerven.', uitleg: 'Weinig spikkels, niet overal even veel. Kleine onregelmatigheden maken iets echt.', delen: [
      { zeg: 'Een appel is nooit egaal. Tik met de punt van je gom een paar kleine stipjes weg, vooral aan de lichte kant.', doe: [[420, 370], [450, 330], [405, 420], [470, 300], [530, 350], [445, 455], [380, 390], [500, 400], [560, 300]].map(([x, y]) => gom(O(x, y, 4), { stap: 2, len: 5, dik: 4 })) },
      { zeg: 'Teken op de tafel een paar lange houtnerven. Achter de appel stoppen ze, want hij staat ervoor.', doe: [560, 625, 668, 706].map(y => l([[90, y], [300, y - 6], [520, y + 3], [760, y - 5], [920, y + 2]], { dik: 1.8, a: .55, buiten: [V(AP), O(580, 590, 200, 30)] })) }] }
  ];

  /* slak */
  const HUIS = O(540, 370, 168);
  const KRUL = Array.from({ length: 56 }, (_, k) => { const a = (90 + k * 18) * Math.PI / 180, r = 170 * (1 - k / 66); return [540 + r * Math.cos(a), 370 + r * Math.sin(a)]; });
  U.slak = [
    { titel: 'Een huisje met diepte', doen: 'Leg naast elke ronde lijn van de krul een schaduw.', uitleg: 'Volg de krul met je potlood op zijn kant. Binnenin druk je harder dan buitenaan.', delen: [
      { zeg: 'Elke winding van het huisje ligt een beetje over de volgende. Volg de krul met een brede zachte schaduwlijn.', doe: [l(KRUL.map(([x, y]) => [540 + (x - 540) * .93, 370 + (y - 370) * .93]), { dik: 15, a: .22, kort: false })] },
      { zeg: 'Zet dwarse streepjes over het huisje, als groeistrepen. Ze buigen mee met de vorm.', doe: Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2, b = a + .22; return l([[540 + 165 * Math.cos(a), 370 + 165 * Math.sin(a)], [540 + 140 * Math.cos(a + .1), 370 + 140 * Math.sin(a + .1)], [540 + 118 * Math.cos(b), 370 + 118 * Math.sin(b)]], { dik: 1.8, a: .6, kort: true }); }) },
      { zeg: 'Gom linksboven een gebogen glanslijn. Een slakkenhuis glimt een beetje.', doe: [gom(V([[418, 318], [450, 262], [505, 225], [508, 240], [462, 275], [434, 325]]), { stap: 4 })] }] },
    { titel: 'Slijmspoor en grasjes', doen: 'Teken een glimmend spoor achter de slak en wat gras.', uitleg: 'Gras teken je van onder naar boven, en de sprietjes kruisen elkaar.', delen: [
      { zeg: 'Achter een slak blijft een spoor liggen. Teken twee dunne lijnen met hier en daar een glimmertje.', doe: [l([[822, 596], [870, 608], [920, 600], [965, 610]], { dik: 2, a: .6 }), l([[815, 612], [868, 622], [918, 616], [960, 624]], { dik: 2, a: .6 })] },
      { zeg: 'Zet voor en achter de slak wat gras. Wat vooraan staat, teken je groter en donkerder. Dat geeft diepte.', doe: [[[140, 612], [200, 610], 60], [[660, 614], [760, 612], 34], [[850, 640], [950, 640], 56]].map(([a, b, n]) => ({ op: 'haren', v: [a, b], hoek: -85, len: n, stap: 8, dik: 3 })) }] }
  ];

  /* vis */
  const VL = [[260, 370], [330, 285], [460, 242], [590, 275], [700, 360], [700, 382], [590, 468], [460, 500], [330, 462], [260, 370]];
  U.vis = [
    { titel: 'Ronde buik en natte glans', doen: 'Maak onder de buik een schaduw en gom een glans op de rug.', uitleg: 'De glans volgt de lijn van de rug. Een lange dunne streep werkt het best.', delen: [
      { zeg: 'Een vis is niet plat. Net boven de onderrand komt een zachte schaduw. De rand zelf blijft licht.', doe: [t(V(VL), 0, { vlekken: [[500, 468, 190, 40, -3, .65]], hoek: -15 })] },
      { zeg: 'Een vis is nat en glimt. Gom een lange smalle streep net onder de rug.', doe: [gom(V([[360, 292], [430, 265], [520, 262], [590, 290], [586, 300], [518, 276], [434, 278], [366, 302]]), { stap: 4 })] },
      { zeg: 'Geef een paar schubben onderaan een donker randje. Dan liggen ze echt over elkaar.', doe: [[455, 370], [455, 420], [505, 345], [505, 395], [555, 370], [605, 345], [505, 295]].map(([x, y]) => t(O(x + 14, y + 6, 9, 18), .55, { stap: 4, len: 10, hoek: 60 })) }] },
    { titel: 'Onder water', doen: 'Kleur het water rond de vis en laat lichtstralen open.', uitleg: 'Werk met de zijkant van je potlood en veeg daarna. De stralen haal je met de gom weg.', delen: [
      { zeg: 'Maak het water zacht grijs, donkerder naar beneden. Ga netjes om de vis heen.', doe: [t(R([[90, 130], [920, 130], [920, 660], [90, 660]]), .1, { buiten: [V(VL), V([[696, 366], [840, 250], [805, 370], [840, 492]]), V([[400, 254], [450, 160], [560, 180], [590, 275]]), V([[420, 494], [450, 570], [540, 540], [545, 484]])], vlekken: [[500, 700, 600, 340, 0, .3]], hoek: -8, len: 46 })] },
      { zeg: 'Haal met je gom twee schuine stralen weg. Zo valt het zonlicht in het water. Alsof je zelf aan het duiken bent.', doe: [gom(V([[150, 135], [200, 135], [300, 330], [262, 345]]), { basis: .35, stap: 7, dik: 7 }), gom(V([[740, 135], [800, 135], [900, 300], [868, 318]]), { basis: .35, stap: 7, dik: 7 })] }] }
  ];

  /* sportauto */
  U.auto = [
    { titel: 'Spiegelende lak', doen: 'Zet glansplekken op het dak en de neus, en een donkere onderrand.', uitleg: 'Glimmende dingen hebben harde overgangen: heel licht vlak naast heel donker.', delen: [
      { zeg: 'Lak is als een spiegel: heel lichte en heel donkere stukken vlak naast elkaar. Maak eerst een donkere rand onderaan.', doe: [t(V([[380, 505], [630, 505], [632, 538], [378, 538]]), .7, { hoek: -3 }), t(V([[118, 505], [160, 505], [160, 538], [122, 538]]), .6, { hoek: -3 }), t(V([[852, 515], [920, 518], [915, 545], [850, 546]]), .6, { hoek: -3 })] },
      { zeg: 'Gom nu twee scherpe glansstrepen: een op de neus en een op de achterkant.', doe: [gom(V([[700, 428], [790, 444], [858, 468], [854, 474], [788, 454], [700, 440]]), { stap: 3 }), gom(V([[160, 424], [250, 414], [320, 392], [323, 399], [254, 424], [162, 434]]), { stap: 3 })] }] },
    { titel: 'Wegdek en vaart', doen: 'Teken de weg met een spiegeling en lange snelheidsstrepen.', uitleg: 'Trek snelheidsstrepen heel vlot, van de auto weg, en til op aan het einde.', delen: [
      { zeg: 'Kleur het wegdek onder de auto. Vlak onder de banden is het het donkerst.', doe: [t(R([[60, 628], [950, 628], [950, 690], [60, 690]]), .18, { vlekken: [[270, 632, 110, 20, 0, .9], [740, 632, 110, 20, 0, .9], [505, 634, 220, 16, 0, .5]], hoek: -3, len: 44 })] },
      { zeg: 'Trek nu achter de auto lange dunne strepen door de lucht en over de weg. Nu scheurt hij voorbij.', doe: [[30, 290, 330], [20, 340, 260], [60, 392, 90], [70, 660, 400], [520, 674, 900], [40, 600, 190]].map(([x, y, x2]) => l({ recht: [[x, y], [x2, y]] }, { dik: 2.2, a: .55 })) }] }
  ];

  /* raket */
  const ROMP = V([[500, 80], [568, 165], [600, 290], [595, 420], [578, 520], [422, 520], [405, 420], [400, 290], [432, 165]]);
  U.raket = [
    { titel: 'Glanzend metaal', doen: 'Zet een donkere en een lichte baan over de hele romp.', uitleg: 'Op een ronde metalen buis lopen de lichte en donkere banen van boven naar onder.', delen: [
      { zeg: 'Metaal krijg je door banen. Zet rechts een donkere baan van boven naar onder, net naast de rand.', doe: [t(ROMP, 0, { buiten: [O(500, 300, 62)], vlekken: [[566, 330, 22, 260, 0, .85]], hoek: 88 }), veeg(V([[520, 200], [590, 260], [588, 500], [525, 500]]), { buiten: [O(500, 300, 62)], hoek: 88, a: .25 })] },
      { zeg: 'Teken lijnen over de romp, met kleine rondjes ernaast. Dat zijn de platen en de klinknagels.', doe: [l([[408, 232], [500, 246], [592, 232]], { dik: 2.2, buiten: [O(500, 300, 62)] }), l([[402, 424], [500, 440], [598, 424]], { dik: 2.2 })].concat([430, 465, 500, 535, 570].map(x => l(O(x, 456, 4), { dik: 1.8, kort: true }))) }] },
    { titel: 'Rook en de donkere ruimte', doen: 'Maak de ruimte donker en teken rookwolken.', uitleg: 'Hoe donkerder de lucht, hoe feller de vlammen. Werk in kleine rondjes om de sterren heen.', delen: [
      { zeg: 'Teken onder de vlammen rookwolken, als bolletjes die steeds groter worden.', doe: [[420, 672, 30], [362, 694, 38], [580, 674, 28], [638, 696, 38]].map(([x, y, r]) => l(O(x, y, r), { dik: 2.4, a: .7 })).concat([[420, 672, 30], [362, 694, 38], [580, 674, 28], [638, 696, 38]].map(([x, y, r]) => t(O(x, y, r - 2), 0, { vlekken: [[x + r * .4, y + r * .5, r, r, 0, .8]] }))) },
      { zeg: 'Maak nu de ruimte donker met je zachte potlood, en ga om alles heen. Kijk hoe de raket nu oplicht.', doe: [t(R([[60, 40], [940, 40], [940, 740], [60, 740]]), .55, { stap: 10, buiten: [ROMP, O(420, 672, 32), O(362, 694, 40), O(580, 674, 30), O(638, 696, 40), V([[408, 390], [340, 460], [310, 580], [420, 520]]), V([[592, 390], [660, 460], [690, 580], [580, 520]]), V([[440, 520], [420, 610], [465, 590], [500, 700], [535, 590], [580, 610], [560, 520]]), O(830, 560, 76), O(180, 130, 24), O(260, 300, 15), O(150, 460, 19), O(790, 110, 17), O(880, 380, 23), O(760, 250, 13)], hoek: -45, len: 44 })] }] }
  ];

  /* robot */
  const RE = (x, y, b, h) => R([[x, y], [x + b, y], [x + b, y + h], [x, y + h]]);
  U.robot = [
    { titel: 'Van plat naar blok', doen: 'Teken een bovenkant en een zijkant aan het hoofd en het lijf.', uitleg: 'De lijnen naar achter lopen allemaal even schuin, naar rechts boven.', delen: [
      { zeg: 'Nu maken we van de platte rechthoeken echte blokken. Teken op elke hoek een kort lijntje schuin naar rechts boven, allemaal even lang.', doe: [[390, 140], [610, 140], [610, 310], [650, 340], [650, 570]].map(([x, y]) => l({ recht: [[x, y], [x + 34, y - 26]] })) },
      { zeg: 'Verbind de uiteinden. Zo krijgt het hoofd een bovenkant en een zijkant.', doe: [l({ recht: [[424, 114], [644, 114], [644, 284], [610, 310]] }), l({ recht: [[684, 314], [684, 544], [650, 570]] })] },
      { zeg: 'De zijkant is van het licht weggedraaid, dus die wordt donker. De bovenkant vangt het meeste licht en blijft bijna wit.', doe: [t(R([[610, 140], [644, 114], [644, 284], [610, 310]]), .7, { hoek: 60 }), t(R([[650, 340], [684, 314], [684, 544], [650, 570]]), .7, { buiten: [V([[650, 370], [740, 370], [740, 410], [650, 410]])], hoek: 60 }), t(R([[390, 140], [424, 114], [644, 114], [610, 140]]), .15, { hoek: -10 })] }] },
    { titel: 'Metalen details', doen: 'Zet schroefjes, strepen van glans en een slagschaduw.', uitleg: 'Glans op metaal zijn schuine strepen. Gom ze in een vlotte beweging.', delen: [
      { zeg: 'Zet in de hoeken van het lijf schroefjes: een rondje met een streepje.', doe: [[370, 360], [630, 360], [370, 550], [630, 550]].flatMap(([x, y]) => [l(O(x, y, 8), { dik: 2 }), l([[x - 5, y + 5], [x + 5, y - 5]], { dik: 2 })]) },
      { zeg: 'Maak het schermpje donkerder en gom er een schuine glansstreep door. Dan lijkt het van glas.', doe: [t(RE(400, 375, 200, 85), .4, { hoek: -45 }), gom(V([[440, 458], [500, 377], [526, 377], [466, 458]]), { stap: 4 })] },
      { zeg: 'Teken tot slot zijn schaduw op de grond, naar rechts. Nu staat je robot stevig in de kamer.', doe: [t(O(590, 694, 190, 15), .55, { buiten: [RE(375, 650, 105, 38), RE(520, 650, 105, 38)], hoek: -3 })] }] }
  ];

  /* vliegtuig */
  const VROMP = V([[150, 395], [165, 350], [230, 318], [350, 305], [600, 312], [760, 325], [890, 330], [890, 368], [720, 418], [500, 445], [300, 448], [185, 428]]);
  const VLEU = V([[405, 385], [610, 615], [705, 615], [580, 385]]), MOT = O(468, 505, 62, 30, 4);
  U.vliegtuig = [
    { titel: 'Een ronde romp', doen: 'Zet een schaduwbaan onder de romp en de schaduw van de vleugel erop.', uitleg: 'Een ding dat uitsteekt, gooit zijn schaduw op wat eronder zit.', delen: [
      { zeg: 'De romp is een lange buis. Onderaan komt een donkere baan, maar de onderste rand laat je wat lichter.', doe: [t(VROMP, 0, { buiten: [VLEU], vlekken: [[520, 420, 360, 24, -4, .8]], hoek: -6 })] },
      { zeg: 'De motor hangt onder de vleugel. Vlak boven de motor is de vleugel donker, door de schaduw.', doe: [t(VLEU, 0, { buiten: [MOT], vlekken: [[490, 462, 80, 30, 30, .9]], hoek: 50 }), t(MOT, 0, { vlekken: [[492, 524, 60, 24, 4, .85]], hoek: -5 })] },
      { zeg: 'Gom een lange glanslijn boven de raampjes. Metaal glimt in de zon.', doe: [gom(V([[240, 326], [350, 314], [600, 320], [820, 334], [820, 340], [600, 328], [350, 322], [242, 334]]), { stap: 3 })] }] },
    { titel: 'Hoog in de lucht', doen: 'Kleur de lucht en laat de wolken wit.', uitleg: 'Bovenaan is de lucht het donkerst. Naar beneden wordt ze lichter.', delen: [
      { zeg: 'Kleur de lucht zacht, bovenaan donkerder dan onderaan, en ga om het vliegtuig en de wolken heen.', doe: [t(R([[55, 60], [945, 60], [945, 700], [55, 700]]), .06, { buiten: [VROMP, VLEU, V([[455, 308], [585, 168], [640, 168], [580, 312]]), V([[750, 324], [842, 165], [915, 165], [892, 330]]), V([[780, 375], [885, 430], [935, 428], [868, 370]]), MOT, V([[70, 190], [95, 150], [170, 115], [245, 165], [315, 195]]), V([[690, 670], [715, 635], [790, 610], [855, 660], [905, 670], [690, 675]])], vlekken: [[500, 30, 700, 420, 0, .26]], hoek: -6, len: 46 })] },
      { zeg: 'Geef de wolken onderaan een heel zachte schaduw. Dan worden het bolle wolken. Wat vlieg je hoog!', doe: [t(V([[70, 190], [95, 150], [170, 115], [245, 165], [315, 195]]), 0, { vlekken: [[190, 195, 140, 34, 0, .5]], hoek: -10 }), t(V([[690, 670], [715, 635], [790, 610], [855, 660], [905, 670], [690, 675]]), 0, { vlekken: [[800, 678, 120, 32, 0, .5]], hoek: -10 })] }] }
  ];

  /* mensen */
  const PH = V([[432, 184], [482, 126], [578, 116], [678, 170], [732, 288], [718, 420], [736, 532], [790, 618], [704, 636], [614, 604], [568, 510], [550, 400], [524, 306], [478, 232]]);
  U.profielmeisje = [
    { titel: 'Schaduw en glans', doen: 'Zet schaduw onder de kin en langs het haar, en gom een glans in het haar.', uitleg: 'Schaduw zit onder alles wat uitsteekt: de neus, de onderlip en de kin.', delen: [
      { zeg: 'Schaduw zit onder alles wat uitsteekt. Zet een klein beetje grijs onder de neus, onder de onderlip en vooral in de nek onder de kin.', doe: [t(O(352, 436, 16, 6), .5, { stap: 4, len: 10, hoek: -20 }), t(O(372, 505, 14, 7), .45, { stap: 4, len: 10, hoek: -20 }), t(V([[452, 590], [500, 578], [556, 552], [590, 560], [588, 606], [520, 640], [466, 624]]), .24, { hoek: -40 })] },
      { zeg: 'Geef de wang en het ooglid een heel zachte schaduw.', doe: [t(O(470, 440, 80, 60), 0, { vlekken: [[500, 460, 80, 60, -30, .16]], hoek: -55 }), t(V([[388, 328], [414, 322], [446, 344], [416, 336]]), .35, { stap: 3, len: 8 })] },
      { zeg: 'In het haar komt een donkere rand bij het gezicht, en bovenaan haal je met de gom een glans weg.', doe: [t(PH, 0, { vlekken: [[550, 420, 44, 190, -8, .7], [640, 590, 130, 50, 0, .6]], hoek: 80, len: 30 }), gom(V([[540, 148], [620, 170], [678, 232], [668, 240], [610, 186], [536, 160]]), { stap: 4 })] }] }
  ];
  U.profieljongen = [
    { titel: 'Licht en schaduw', doen: 'Zet schaduw onder neus, lip en kin, en in het oor en de nek.', uitleg: 'Het licht komt van rechts, van voren. De achterkant van het hoofd en de nek zijn donkerder.', delen: [
      { zeg: 'Stel je voor dat de jongen naar het raam kijkt. Het licht valt op zijn gezicht, en achteraan wordt het donkerder. Zet alleen een smal en heel licht randje schaduw onder de kaak.', doe: [t(V([[556, 592], [514, 573], [470, 546], [462, 560], [494, 592], [546, 610]]), .2, { hoek: -130, len: 14, stap: 5 })] },
      { zeg: 'Zet een beetje grijs onder de neus en de onderlip, en binnenin het oor.', doe: [t(O(646, 436, 16, 6), .5, { stap: 4, len: 10, hoek: 20 }), t(O(626, 506, 14, 7), .45, { stap: 4, len: 10, hoek: 20 }), t(O(442, 404, 16, 28), .4, { stap: 4, len: 12, hoek: 70 })] },
      { zeg: 'Gom een paar strepen in de kuif. Zo glanst het haar in het zonlicht.', doe: [gom(V([[560, 150], [500, 140], [430, 160], [392, 196], [400, 200], [434, 170], [500, 152], [560, 160]]), { stap: 4 })] }] }
  ];
  U.schouders = [
    { titel: 'Plooien en diepte', doen: 'Zet schaduw onder de kin, naast de armen en teken plooien in het T-shirt.', uitleg: 'Plooien beginnen waar stof samenkomt: onder de arm. Ze zijn dun en lopen naar buiten uit.', delen: [
      { zeg: 'Onder de kin valt een schaduw op de nek. Daardoor komt het hoofd naar voren.', doe: [t(V([[456, 358], [500, 374], [544, 358], [546, 400], [500, 414], [454, 400]]), .28, { hoek: -40 })] },
      { zeg: 'Tussen de arm en het lijf is het donker. Zet daar een smalle schaduw, links en rechts.', doe: [t(V([[352, 586], [372, 600], [388, 740], [372, 740], [368, 660]]), .55, { hoek: 85 }), t(V([[648, 586], [628, 600], [612, 740], [628, 740], [632, 660]]), .55, { hoek: 85 })] },
      { zeg: 'Teken onder elke oksel een paar plooien, en maak de rechterkant van het lijf wat donkerder. Nu lijken het echte kleren.', doe: [[[356, 590], [396, 618], [440, 626]], [[362, 620], [392, 652], [420, 666]], [[644, 590], [606, 620], [560, 628]], [[638, 624], [610, 654], [582, 670]]].map(v => l(v, { dik: 2.4, a: .7 })).concat([t(V([[560, 436], [678, 472], [710, 510], [732, 620], [650, 628], [628, 740], [560, 740]]), 0, { vlekken: [[690, 600, 120, 170, 0, .7]], hoek: -55 })]) }] }
  ];
  U.lichaam = [
    { titel: 'Van plat naar echt', doen: 'Zet schaduw aan een kant en een slagschaduw onder de voeten.', uitleg: 'Kies een kant voor het licht, links. Dan komt overal rechts de schaduw.', delen: [
      { zeg: 'Het licht komt van links. Zet rechts op het T-shirt, de broek en het gezicht een zachte schaduw.', doe: [zon, t(V([[530, 186], [576, 208], [610, 300], [578, 312], [556, 254], [548, 320], [554, 386], [524, 386]]), .45, { hoek: -60 }), t(V([[534, 388], [554, 388], [558, 470], [552, 620], [532, 620], [536, 470]]), .5, { hoek: 80 }), t(V([[482, 388], [494, 470], [484, 620], [468, 620], [476, 470]]), .4, { hoek: 80 }), t(O(500, 115, 50, 60), 0, { vlekken: [[548, 125, 40, 70, 0, .6]], hoek: -60 })] },
      { zeg: 'Teken plooien bij de elleboog, de taille en de knieën. Kleren zijn nooit helemaal glad.', doe: [[[448, 372], [480, 364], [500, 374]], [[552, 372], [526, 362], [506, 376]], [[450, 520], [468, 530], [486, 522]], [[550, 520], [532, 532], [514, 524]], [[444, 248], [462, 262], [476, 262]], [[556, 248], [538, 262], [524, 262]]].map(v => l(v, { dik: 2.2, a: .7 })) },
      { zeg: 'Tot slot de schaduw op de grond, schuin naar rechts. Nu staat je kind echt ergens in de zon.', doe: [t(O(560, 710, 130, 12), .55, { buiten: [V([[424, 672], [486, 672], [486, 705], [424, 705]]), V([[514, 672], [576, 672], [576, 705], [514, 705]])], hoek: -3 })] }] }
  ];

  /* huisje */
  const HDAK = R([[255, 372], [500, 170], [745, 372]]), HSCH = R([[612, 190], [662, 190], [662, 320], [612, 290]]), HROND = O(500, 290, 40);
  U.huisje = [
    { titel: 'Dakpannen en stenen', doen: 'Teken rijen boogjes op het dak en stenen op de schoorsteen.', uitleg: 'Begin met de onderste rij pannen en werk naar boven. Elke rij verspringt een beetje.', delen: [
      { zeg: 'Een echt dak heeft pannen. Teken rijen kleine boogjes, en verschuif elke rij een half boogje.', doe: [[352, 290, 710], [322, 328, 672], [292, 366, 634], [262, 404, 596], [232, 446, 554]].flatMap(([y, a, b]) => Array.from({ length: Math.floor((b - a) / 34) + 1 }, (_, i) => l([[a + i * 34 - 15, y], [a + i * 34, y + 14], [a + i * 34 + 15, y]], { dik: 2, a: .7, kort: true, buiten: [HROND] }))) },
      { zeg: 'Op de schoorsteen komen bakstenen, als kleine liggende rechthoekjes.', doe: [210, 232, 254, 276].flatMap((y, i) => [l({ recht: [[614, y], [660, y]] }, { dik: 1.8 }), l({ recht: [[i % 2 ? 628 : 646, y], [i % 2 ? 628 : 646, y + 20]] }, { dik: 1.8 })]) }] },
    { titel: 'Schaduw onder het dak', doen: 'Zet schaduw onder de dakrand, aan een kant en op de grond.', uitleg: 'Wat uitsteekt, maakt schaduw. Het dak steekt uit, dus is de muur net daaronder donker.', delen: [
      { zeg: 'Het dak steekt uit. Daarom is de muur net onder het dak donker. Zet daar een smalle band.', doe: [zon, t(R([[302, 373], [698, 373], [698, 396], [302, 396]]), .55, { hoek: -10 })] },
      { zeg: 'Maak de rechterkant van het dak en de deur iets donkerder. Zo zie je waar de zon vandaan komt.', doe: [t(HDAK, 0, { buiten: [HROND, HSCH], vlekken: [[660, 330, 170, 120, 40, .7]], hoek: 40 }), t(R([[520, 505], [540, 530], [540, 638], [520, 638]]), .6, { hoek: 85 })] },
      { zeg: 'Gom in elk raam een schuine streep voor het glas, en teken de schaduw van het huis op het gras.', doe: [[350, 490], [595, 490]].map(([x, y]) => gom(V([[x, y], [x + 48, y - 54], [x + 60, y - 54], [x + 12, y]]), { stap: 4 })).concat([t(V([[700, 642], [830, 650], [800, 672], [640, 660]]), .55, { hoek: -3 })]) }] }
  ];

  /* puppy */
  const HK = O(500, 285, 138, 125), HOOR = [[400, 200], [340, 196], [300, 260], [292, 350], [316, 402], [356, 396], [372, 330], [380, 262]], HOORR = HOOR.map(([x, y]) => [1000 - x, y]);
  U.hond = [
    { titel: 'Zachte vacht', doen: 'Zet korte haartjes langs de randen en op de borst.', uitleg: 'Haartjes zet je van binnen naar buiten, over de rand heen. Dan wordt de hond pluizig.', delen: [
      { zeg: 'Een puppy is zacht en pluizig. Zet korte haartjes langs de buitenkant van de kop en de oren.', doe: [{ op: 'haren', v: [[390, 210], [430, 172], [500, 160], [570, 172], [610, 210]], hoek: -70, len: 16, stap: 7, dik: 2.2 }, { op: 'haren', v: HOOR.slice(1, 6), hoek: -30, len: 18, stap: 7, dik: 2.4 }, { op: 'haren', v: HOORR.slice(1, 6), hoek: 30, len: 18, stap: 7, dik: 2.4 }] },
      { zeg: 'Op de borst zet je een paar plukjes haar die naar beneden wijzen.', doe: [{ op: 'haren', v: [[440, 462], [500, 484], [560, 462]], hoek: 80, len: 26, stap: 8, dik: 2.2 }, { op: 'haren', v: [[462, 494], [500, 510], [538, 494]], hoek: 85, len: 22, stap: 8, dik: 2 }] }] },
    { titel: 'Rond en levend', doen: 'Zet schaduw onder de kop en onder de puppy.', uitleg: 'De kop staat voor het lijf, dus valt er schaduw op de borst.', delen: [
      { zeg: 'De kop zit voor het lijf. Daarom valt er een schaduw op de borst, net onder de halsband.', doe: [t(V([[420, 424], [500, 450], [580, 424], [586, 454], [500, 488], [414, 454]]), .25, { hoek: -40 })] },
      { zeg: 'Maak de zijkanten van de kop en het lijf een beetje grijs, en veeg zacht.', doe: [t(HK, 0, { buiten: [V(HOOR), V(HOORR), O(500, 330, 90, 70)], vlekken: [[618, 320, 70, 110, 0, .35], [382, 330, 50, 90, 0, .22]], hoek: -50 }), t(V([[576, 420], [612, 470], [624, 570], [608, 655], [556, 655], [552, 520]]), 0, { vlekken: [[610, 560, 60, 130, 0, .38]], hoek: 80 })] },
      { zeg: 'Tot slot een platte schaduw op de grond. Nu zit hij echt bij je.', doe: [t(O(520, 690, 230, 16), .55, { buiten: [O(440, 662, 48, 26), O(560, 662, 48, 26)], hoek: -3 })] }] }
  ];

  /* wolf */
  const WM = O(645, 250, 185);
  const WW = V([[640, 130], [598, 160], [556, 188], [516, 206], [430, 150], [462, 254], [438, 306], [424, 362], [388, 428], [350, 504], [336, 582], [352, 640], [392, 668], [504, 672], [590, 672], [588, 654], [560, 640], [554, 560], [560, 468], [578, 484], [600, 434], [608, 376], [580, 342], [586, 284], [648, 236], [658, 208], [568, 236], [668, 156], [672, 134]]);
  const WO = V([[478, 214], [448, 132], [538, 200]]);
  const WS = V([[352, 604], [284, 590], [196, 534], [144, 572], [122, 640], [172, 700], [280, 714], [366, 694], [392, 668]]);
  U.wolf = [
    { titel: 'Pluizige vacht', doen: 'Zet haartjes op de rug, de borst en de staart.', uitleg: 'Trek elk haartje in een snelle beweging en til je potlood op. Dik aan het begin, dun aan het einde.', delen: [
      { zeg: 'Wolvenvacht steekt in plukken uit. Zet langs de nek en de rug korte haartjes die naar beneden wijzen.', doe: [{ op: 'haren', v: [[462, 254], [438, 306], [424, 362], [388, 428], [350, 504]], hoek: 55, len: 20, stap: 9, dik: 2.4 }] },
      { zeg: 'Op de borst en bij de staart komen nog een paar lange haren.', doe: [{ op: 'haren', v: [[572, 300], [562, 370], [556, 440]], hoek: 75, len: 24, stap: 9, dik: 2 }, { op: 'haren', v: [[366, 694], [280, 714], [172, 700], [122, 640]], hoek: 160, len: 24, stap: 9, dik: 2.4 }] }] },
    { titel: 'Nacht', doen: 'Maak de lucht donkerblauw rond de maan.', uitleg: 'Hoe donkerder de lucht, hoe feller de maan. Blijf van de maan en de wolf af.', delen: [
      { zeg: 'Nu maken we het nacht. Kleur de lucht donkerblauw, om de maan en de wolf heen.', doe: [t(R([[50, 40], [950, 40], [950, 690], [50, 700]]), .55, { kleur: '#27406b', buiten: [WM, WW, WO, WS, O(652, 142, 23, 20)], stap: 9, len: 44, hoek: -45 })] },
      { zeg: 'Teken met je gom een paar sterren.', doe: [[140, 120], [230, 260], [120, 390], [870, 130], [900, 340], [820, 500], [320, 90]].map(([x, y]) => gom(O(x, y, 7), { stap: 2, len: 8, dik: 7 })) },
      { zeg: 'Maak de rots donker. Je wolf huilt nu in een echte maannacht.', doe: [t(V([[60, 704], [150, 692], [250, 716], [380, 676], [600, 676], [680, 702], [810, 692], [940, 712], [940, 740], [60, 740]]), .65, { buiten: [WW, WS], hoek: -5, len: 40 })] }] }
  ];

  /* draak */
  const DRL = V([[300, 342], [382, 330], [408, 290], [430, 370], [510, 396], [590, 430], [646, 500], [656, 560], [600, 640], [500, 668], [384, 640], [344, 580], [326, 500], [318, 420]]);
  const DRV = V([[470, 392], [506, 262], [640, 170], [778, 182], [722, 232], [746, 290], [680, 292], [690, 356], [620, 342], [598, 432]]);
  U.draak = [
    { titel: 'Schubben en buikplaten', doen: 'Teken boogjes als schubben en strepen op de buik.', uitleg: 'Schubben hoef je niet overal te zetten. Een paar groepjes zijn genoeg, je oog verzint de rest.', delen: [
      { zeg: 'De buik van een draak heeft platen. Trek gebogen strepen van de borst naar beneden.', doe: [[[322, 440], [362, 456], [388, 444]], [[328, 488], [372, 508], [406, 494]], [[336, 536], [386, 560], [428, 546]], [[348, 584], [402, 610], [454, 598]], [[372, 624], [432, 650], [490, 640]]].map(v => l(v, { dik: 2.8 })) },
      { zeg: 'Op de rug en de staart zet je groepjes kleine boogjes, als schubben.', doe: [[500, 450], [530, 470], [560, 450], [545, 500], [590, 505], [570, 540], [610, 560], [480, 480], [700, 620], [730, 634], [760, 620]].map(([x, y]) => l([[x - 14, y], [x, y + 12], [x + 14, y]], { dik: 2.2, kort: true })) }] },
    { titel: 'Diepte en gloed', doen: 'Zet schaduw onder de buik en de vleugel en teken de grond.', uitleg: 'Onder de buik is het het donkerst. In de vleugel zit schaduw net naast elk botje.', delen: [
      { zeg: 'Maak de onderkant van de buik en de kin donker. Dan wordt de draak rond en zwaar.', doe: [t(DRL, 0, { buiten: [DRV], vlekken: [[520, 650, 190, 70, 0, .85], [630, 560, 50, 110, 0, .6]], hoek: -35 }), t(V([[232, 326], [300, 340], [382, 328], [372, 346], [300, 356], [240, 344]]), .55, { hoek: -10 })] },
      { zeg: 'In de vleugel komt naast elk botje een zachte schaduw.', doe: [t(DRV, 0, { vlekken: [[640, 240, 130, 26, -36, .7], [640, 320, 110, 24, -14, .6], [590, 370, 100, 30, -6, .6]], hoek: -30 })] },
      { zeg: 'Teken tot slot de grond en zijn schaduw. Zo staat je draak stevig op zijn poten.', doe: [l([[60, 686], [330, 684]], { dik: 2.4 }), l([[640, 684], [940, 680]], { dik: 2.4 }), t(O(520, 698, 250, 18), .55, { hoek: -3 })] }] }
  ];
})();
