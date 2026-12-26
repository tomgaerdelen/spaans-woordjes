(function () {
  const ROOD = '#c8202f', GEEL = '#e8ae10', GROEN = '#4f8a3a', BRUIN = '#8a5a2b', ORANJE = '#d9661f', BLAUW = '#3f7fbf';
  const O = (x, y, r, ry) => ({ ovaal: [x, y, r, ry || r, 0, 0, 360] });
  const V = p => ({ p, dicht: true });
  const R = p => ({ recht: p.concat([p[0]]) });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', v, kleur, basis }, o);
  const KOP = [[250, 250], [292, 200], [360, 190], [408, 228], [418, 288], [382, 330], [300, 342], [232, 332], [208, 304], [220, 274], [250, 250]];
  const RUG = [[408, 290], [430, 370], [510, 396], [590, 430], [646, 500], [656, 560]], BORST = [[300, 342], [318, 420], [326, 500], [344, 580], [384, 640]], BUIK = [[384, 640], [500, 668], [600, 640], [656, 560]];
  const LIJF = V([[300, 342], [382, 330], [408, 290]].concat(RUG.slice(1), BUIK.slice(0, -1).reverse(), BORST.slice(1, -1).reverse()));
  const VLEUGEL = [[470, 392], [506, 262], [640, 170], [778, 182], [722, 232], [746, 290], [680, 292], [690, 356], [620, 342], [598, 432]];
  const STAART = [[652, 548], [726, 596], [800, 586], [846, 528], [850, 600], [784, 664], [690, 670], [600, 648]], PIJL = R([[846, 528], [816, 486], [882, 474], [888, 540]]);
  const POOT = [[[386, 570], [362, 644], [340, 682], [424, 682], [430, 646]], [[540, 600], [556, 650], [536, 684], [622, 684], [630, 628]]];
  const HOORN = [R([[346, 191], [404, 122], [392, 208]]), R([[394, 213], [462, 172], [414, 248]])];
  const PIEK = [[424, 352, 462, 334, 462, 382], [480, 392, 522, 366, 532, 402], [548, 412, 594, 392, 600, 436], [610, 448, 656, 440, 644, 494]].map(([a, b, c, d, e, f]) => R([[a, b], [c, d], [e, f]]));
  const VUUR = R([[206, 312], [150, 284], [164, 310], [70, 290], [120, 328], [56, 356], [136, 352], [110, 392], [172, 360], [212, 330]]);
  LES({
    id: 'draak', groep: 'fantasie', titel: 'Een vriendelijke draak', minuten: 35, niveau: 2,
    leer: 'Je bouwt een draak stuk voor stuk: kop, lijf, vleugel, staart en vuur.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'groen, oranje, geel en rood kleurpotlood', 'gom', 'papier'],
    kijk: ['Uit welke stukken bestaat de draak?', 'Waar begint de vleugel?', 'Welke vorm hebben de stekels?'],
    zelf: 'Verzin je eigen draak. Heeft hij twee koppen, een lange nek of kleine vleugeltjes? Jij beslist.',
    stappen: [
      { titel: 'De kop', doen: 'Teken een ronde kop met een dikke snuit, horens en een groot oog.', delen: [
        { zeg: 'Teken links de kop. Hij is rond van achteren en heeft vooraan een dikke snuit.', doe: [l(KOP)] },
        { zeg: 'Twee puntige horens wijzen naar achter.', doe: HOORN.map(h => l(h, { buiten: [V(KOP)] })) },
        { zeg: 'Een groot vriendelijk oog, een neusgat en een lachende mond.', doe: [l(O(330, 258, 26)), t(O(324, 260, 15), undefined, 1, { buiten: [O(318, 253, 6)], stap: 3, len: 10 }), l(O(234, 284, 7)), l([[214, 314], [280, 324], [346, 304], [362, 290]])] }] },
      { titel: 'Lijf en poten', doen: 'Teken de rug, de borst, de buik en twee poten.', delen: [
        { zeg: 'Van achter de kop loopt de rug in een grote golf naar beneden.', doe: [l(RUG, { buiten: [V(VLEUGEL)] })] },
        { zeg: 'Van onder de kin komen de borst en de ronde buik.', doe: [l(BORST), l(BUIK)] },
        { zeg: 'Twee korte dikke poten, met platte voeten en drie teentjes.', doe: POOT.map(p => l(p)).concat([362, 382, 402, 560, 580, 600].map(x => l([[x, 682], [x - 6, 670]], { dik: 2.6 }))) }] },
      { titel: 'Vleugel en staart', doen: 'Teken de grote vleugel, de staart met een pijlpunt en de stekels.', delen: [
        { zeg: 'De vleugel begint op de rug. Ga omhoog tot een punt en kom terug met holle boogjes.', doe: [l({ recht: VLEUGEL })] },
        { zeg: 'In de vleugel lopen botjes, vanuit een punt naar de tippen.', doe: [[776, 184], [744, 288], [688, 352]].map(p => l([[484, 388], [560, 260 + (p[1] - 184) * .5], p], { dik: 2.6 })) },
        { zeg: 'De staart kronkelt over de grond en eindigt in een pijlpunt.', doe: [l(STAART), l(PIJL)] },
        { zeg: 'Zet op de nek en de rug kleine driehoekige stekels.', doe: PIEK.map(p => l(p, { buiten: [LIJF, V(VLEUGEL)] })) }] },
      { titel: 'Vuur en kleur', doen: 'Teken een vlam uit de bek en kleur de draak.', delen: [
        { zeg: 'Uit zijn bek komt een vlam met lange en korte punten.', doe: [l(VUUR)] },
        { zeg: 'Kleur het lijf en de kop groen.', doe: [t(LIJF, GROEN, .55, { buiten: [V(VLEUGEL)], hoek: -50 }), t(V(KOP), GROEN, .55, { buiten: [O(330, 258, 27)], hoek: -50 }), t(V(STAART), GROEN, .55, { hoek: -20 })].concat(POOT.map(p => t(V(p), GROEN, .65, { hoek: -60 }))) },
        { zeg: 'De vleugel oranje, de horens en stekels geel.', doe: [t(V(VLEUGEL), ORANJE, .55, { hoek: -30 }), t(PIJL, ORANJE, .8)].concat(HOORN.map(h => t(h, GEEL, .85, { buiten: [V(KOP)] })), PIEK.map(p => t(p, GEEL, .85, { buiten: [LIJF] }))) },
        { zeg: 'De vlam eerst geel, en bij de bek rood. Wat een prachtige draak!', doe: [t(VUUR, GEEL, .85, { hoek: -10 }), t(VUUR, ROOD, 0, { vlekken: [[196, 318, 90, 60, 0, .85]], hoek: -10 })] }] }
    ],
    check: ['De vleugel heeft holle boogjes', 'De staart eindigt in een punt', 'Er staan stekels op de rug', 'De vlam komt uit de bek'],
    aandacht: 'een vriendelijke draak opzij naar links: ronde kop met snuit, twee horens, groot oog, golvende rug, ronde buik, twee poten, grote vleugel met botjes, staart met pijlpunt, stekels, vlam, groen lijf met oranje vleugel'
  });
})();
