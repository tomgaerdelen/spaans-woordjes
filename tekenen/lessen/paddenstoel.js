(function () {
  const { zet, omk } = VORM;
  const HB = [[196, 352], [212, 262], [288, 176], [404, 140], [524, 170], [606, 250], [634, 346]], HO = [[634, 346], [570, 384], [420, 404], [268, 390], [196, 352]];
  const SL = [[368, 400], [378, 480], [370, 570], [342, 644]], SR = [[472, 401], [470, 480], [484, 570], [516, 644]], SO = [[342, 644], [372, 672], [430, 682], [490, 672], [516, 644]];
  const RING = [[366, 440], [420, 456], [478, 438], [500, 478], [478, 492], [452, 486], [426, 502], [398, 490], [368, 494], [348, 480], [366, 440]];
  const HOED = [HB, HO], STEEL = [SL, SO, omk(SR)];
  const STIP = [[300, 236, 26, 18, -34], [404, 196, 34, 20, 0], [512, 226, 26, 18, 32], [348, 304, 36, 24, -12], [464, 306, 38, 25, 8], [570, 306, 20, 24, 24], [246, 322, 18, 22, -20], [408, 368, 30, 13, 0], [300, 370, 20, 9, 8], [526, 364, 24, 11, -8]].map(o => ({ ovaal: [...o, 0, 360] }));
  const k = v => zet(v, 548, 320, 6, .5), kS = STIP.filter((_, i) => i < 7).map(k), kH = k(HOED), kT = k(STEEL), kR = k(RING);
  const GR = { recht: [[90, 640], [930, 640], [930, 735], [90, 735], [90, 640]] };
  const spriet = [[130, 700, 64, -14], [156, 706, 82, 6], [182, 700, 58, 20], [262, 706, 70, -18], [288, 712, 90, 2], [318, 706, 60, 18], [548, 704, 66, -16], [576, 708, 84, 8], [604, 702, 56, 22], [646, 700, 60, -12], [856, 700, 72, -10], [884, 706, 92, 10], [910, 700, 60, 24]];
  LES({
    id: 'paddenstoel', groep: 'bloemen', titel: 'Vliegenzwammen', minuten: 20, niveau: 1,
    leer: 'Je tekent rode paddenstoelen met witte stippen en maakt ze mooi rond.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'rood kleurpotlood', 'gom', 'papier'],
    kijk: ['Hoeveel keer past de hoogte van de hoed in de hele paddenstoel?', 'Zijn alle stippen even rond? Kijk goed naar de rand.', 'Waar is de steel het donkerst?'],
    zelf: 'Teken een kabouterdorp van drie paddenstoelen: een dikke, een lange en een scheve. Bedenk zelf waar de deur en de ramen komen, en hou het licht aan één kant.',
    stappen: [
      { titel: 'De grote vormen', doen: 'Teken zacht twee halve bollen met een steel eronder.', delen: [
        { zeg: 'Vliegenzwammen zijn prachtig, maar ook giftig. Tekenen mag dus altijd, aanraken liever niet.', doe: [] },
        { zeg: 'De hoed is een halve bol. Teken eerst een platte ovaal voor de onderkant, en daarboven een ronde boog.', doe: [{ op: 'hulp', v: { ovaal: [415, 350, 220, 52, 0] } }, { op: 'hulp', v: { ovaal: [415, 350, 220, 210, 0, 180, 360] } }] },
        { zeg: 'De steel is in het midden smal en onderaan dik.', doe: [{ op: 'hulp', v: SL }, { op: 'hulp', v: SR }] },
        { zeg: 'Zet er een kleintje naast. Dat is precies dezelfde vorm, maar half zo groot en een beetje scheef.', doe: [{ op: 'hulp', v: k({ ovaal: [415, 350, 220, 52, 0] }) }, { op: 'hulp', v: k({ ovaal: [415, 350, 220, 210, 0, 180, 360] }) }, { op: 'hulp', v: k(SL) }, { op: 'hulp', v: k(SR) }] }] },
      { titel: 'De omtrek', doen: 'Teken de hoeden, het rokje en de stelen met duidelijke lijnen.', delen: [
        { zeg: 'Teken nu de echte hoed. De onderste rand buigt naar beneden, daardoor lijkt hij rond.', doe: [{ op: 'lijn', v: HB }, { op: 'lijn', v: HO }] },
        { zeg: 'Rond de steel hangt een wit rokje met een gerafelde rand.', doe: [{ op: 'lijn', v: RING, dik: 2.8 }] },
        { zeg: 'Teken de steel achter het rokje, met onderaan een dikke knol.', doe: [SL, SO, SR].map(v => ({ op: 'lijn', v, buiten: [RING] })) },
        { zeg: 'Doe hetzelfde bij de kleine paddenstoel. Gom dan je hulplijnen weg.', doe: [{ op: 'lijn', v: k(HB), dik: 2.8 }, { op: 'lijn', v: k(HO), dik: 2.8 }, { op: 'lijn', v: kR, dik: 2.4 }, ...[SL, SO, SR].map(v => ({ op: 'lijn', v: k(v), dik: 2.8, buiten: [kR] })), { op: 'gomhulp' }] }] },
      { titel: 'De witte stippen', doen: 'Teken stippen: rond in het midden, smal aan de rand.', delen: [
        { zeg: 'De stippen liggen op een bol. In het midden zijn ze breed, en aan de rand worden ze smal en plat, alsof ze wegdraaien.', doe: STIP.map(v => ({ op: 'lijn', v, dik: 2.4 })) },
        { zeg: 'Geef ook de kleine paddenstoel enkele stippen.', doe: kS.map(v => ({ op: 'lijn', v, dik: 2.2 })) }] },
      { titel: 'Rood kleuren', doen: 'Kleur rond de stippen. Laat bovenaan links een lichte plek.', delen: [
        { zeg: 'Neem je rode potlood en kleur rond de stippen. Laat links bovenaan een lichte plek, want daar valt het licht.', doe: [{ op: 'licht', x: 90, y: 90 }, { op: 'toon', v: HOED, buiten: STIP, basis: .72, vlekken: [[316, 206, 110, 70, -35, -.55]], veld: [[250, 260, -60], [410, 170, 0], [580, 260, 60], [410, 370, 4]], kleur: '#d42a1e', stap: 6 }] },
        { zeg: 'Kleur ook de kleine. Leg dan aan de rechterkant en onderaan een tweede laag rood.', doe: [{ op: 'toon', v: kH, buiten: kS, basis: .74, vlekken: [[...k([[316, 206]])[0], 56, 36, -35, -.5]], veld: [[...k([[250, 260]])[0], -60], [...k([[580, 260]])[0], 60]], kleur: '#d42a1e', stap: 6 }, { op: 'toon', v: HOED, buiten: STIP, basis: 0, vlekken: [[600, 330, 190, 150, 30, .9], [415, 410, 260, 60, 0, .6]], veld: [[410, 170, 0], [580, 260, 60], [410, 370, 4]], kleur: '#a5160f', stap: 6 }, { op: 'toon', v: kH, buiten: kS, basis: 0, vlekken: [[...k([[600, 330]])[0], 95, 80, 30, .9]], hoek: 60, kleur: '#a5160f', stap: 6 }] }] },
      { titel: 'Schaduw', doen: 'Maak schaduw onder de hoed, op de steel en naast de stippen.', delen: [
        { zeg: 'Onder de hoed is het donker. Teken daar met je zachte potlood een stevige schaduw op de steel.', doe: [{ op: 'toon', v: STEEL, buiten: [RING], basis: .04, vlekken: [[420, 400, 130, 62, 0, 1], [492, 560, 60, 170, 0, .6], [430, 506, 90, 28, 0, .55]], hoek: 80, stap: 6 }, { op: 'toon', v: RING, basis: 0, vlekken: [[480, 470, 50, 50, 0, .5], [420, 446, 80, 18, 0, .5]], hoek: 85, stap: 6 }] },
        { zeg: 'De steel zelf is rond. Links blijft hij wit, en rechts wordt hij langzaam donkerder.', doe: [{ op: 'toon', v: kT, buiten: [kR], basis: .06, vlekken: [[...k([[420, 400]])[0], 70, 34, 0, 1], [...k([[500, 560]])[0], 34, 90, 0, .6]], hoek: 85, stap: 6 }, { op: 'toon', v: kR, basis: .05, vlekken: [[...k([[480, 470]])[0], 28, 28, 0, .5]], hoek: 85, stap: 6 }] },
        { zeg: 'Geef elke stip onderaan rechts een klein donker randje. Dan liggen ze echt bovenop de hoed.', doe: [...STIP, ...kS].map((v, i) => { const q = VORM.punten(v), x = q.map(a => a[0]), y = q.map(a => a[1]), a = Math.min(...x), b = Math.max(...x), c = Math.min(...y), d = Math.max(...y); return { op: 'toon', v, basis: 0, vlekken: [[a + (b - a) * .85, c + (d - c) * .9, (b - a) * .62, (d - c) * .7, 20, .6]], stap: 4.5, len: 12, hoek: 40 }; }) }] },
      { titel: 'Gras en mos', doen: 'Zet gras rond de stelen, dan staan ze stevig op de grond.', delen: [
        { zeg: 'Teken gras rond de stelen, in groepjes. Elk sprietje gaat vlot van onder naar boven.', doe: spriet.flatMap(([x, y, l, h]) => [-9, 0, 9].map((d, i) => ({ op: 'lijn', kort: true, v: [[x + d, y], [x + d * 1.3 + h * .35, y - l * .55], [x + d * 1.8 + h * 1.3, y - l * (i === 1 ? 1 : .75)]], dik: 5, dun: .25 }))) },
        { zeg: 'Maak de grond onder de paddenstoelen donker. Klaar, wat een vrolijk herfstbos!', doe: [{ op: 'toon', v: GR, buiten: [STEEL, kT], basis: 0, vlekken: [[470, 690, 330, 46, 0, .85], [760, 690, 200, 40, 0, .7], [200, 700, 130, 28, 0, .4]], hoek: 4, len: 34 }, { op: 'haren', v: [[340, 668], [430, 692], [520, 668]], hoek: -90, len: 26, stap: 8, dik: 3 }, { op: 'haren', v: [[710, 668], [764, 684], [820, 668]], hoek: -90, len: 22, stap: 8, dik: 3 }] }] }
    ],
    check: ['De hoed lijkt op een halve bol', 'De stippen worden smaller aan de rand', 'Links bovenaan is een lichte plek', 'Onder de hoed is het donker'],
    aandacht: 'twee vliegenzwammen, een grote en een kleine: halfronde rode hoed met gebogen onderrand, witte stippen die smaller worden naar de rand, wit rokje rond de steel, dikke knol onderaan, lichtplek linksboven, donkere schaduw onder de hoed en gras in groepjes rond de voet'
  });
})();
