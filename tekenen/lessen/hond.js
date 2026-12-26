(function () {
  const ROOD = '#c8202f', GEEL = '#e8ae10', GROEN = '#4f8a3a', BRUIN = '#8a5a2b', ORANJE = '#d9661f', BLAUW = '#3f7fbf';
  const O = (x, y, r, ry) => ({ ovaal: [x, y, r, ry || r, 0, 0, 360] });
  const V = p => ({ p, dicht: true });
  const R = p => ({ recht: p.concat([p[0]]) });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', v, kleur, basis }, o);
  const KOP = O(500, 285, 138, 125);
  const OOR = [[400, 200], [340, 196], [300, 260], [292, 350], [316, 402], [356, 396], [372, 330], [380, 262], [400, 200]], OORR = OOR.map(([x, y]) => [1000 - x, y]);
  const LIJF = [[424, 394], [392, 470], [378, 570], [392, 655]], LIJFR = LIJF.map(([x, y]) => [1000 - x, y]);
  const STAART = [[626, 590], [694, 570], [726, 512], [756, 522], [748, 584], [700, 634], [622, 648]];
  const VLEK = O(552, 272, 50, 48), SNUIT = O(500, 348, 72, 50), NEUS = O(500, 322, 28, 19), BAND = V([[420, 398], [500, 420], [580, 398], [588, 424], [500, 450], [412, 424]]);
  const POOT = [O(440, 662, 46, 24), O(560, 662, 46, 24)];
  LES({
    id: 'hond', groep: 'dieren', titel: 'Een lieve puppy', minuten: 25, niveau: 1,
    leer: 'Je tekent een hondje uit een grote ronde kop en een klein lijfje.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'bruin en rood kleurpotlood', 'gom', 'papier'],
    kijk: ['Is de kop groot of klein vergeleken met het lijf?', 'Hangen de oren of staan ze recht?', 'Waar zit de vlek?'],
    zelf: 'Teken een hond die je kent. Kijk goed naar zijn oren en zijn staart, want die zijn bij elke hond anders.',
    stappen: [
      { titel: 'De kop', doen: 'Teken een grote ronde kop met twee hangoren.', delen: [
        { zeg: 'Een puppy heeft een grote kop. Teken bovenaan een flinke ronde vorm.', doe: [l(KOP, { buiten: [V(OOR), V(OORR)] })] },
        { zeg: 'De oren hangen als twee lange druppels langs de kop.', doe: [l(OOR), l(OORR)] }] },
      { titel: 'Het gezicht', doen: 'Teken de ogen, de snuit, de neus en de tong.', delen: [
        { zeg: 'Twee ronde ogen, ver genoeg uit elkaar. Kleur ze zwart en laat een wit puntje vrij.', doe: [448, 552].flatMap(x => [l(O(x, 272, 19)), t(O(x, 272, 18), undefined, 1, { buiten: [O(x - 6, 265, 6)], stap: 3, len: 12 })]) },
        { zeg: 'Onder de ogen komt de snuit, een liggend ei, met daarop een grote neus.', doe: [l(SNUIT, { buiten: [NEUS] }), l(NEUS), t(NEUS, undefined, .95, { buiten: [O(490, 314, 8, 4)], stap: 3, len: 14 })] },
        { zeg: 'Trek een lijntje van de neus naar beneden en dan twee boogjes. Uit de mond piept een tong.', doe: [l([[500, 342], [500, 368]]), l([[462, 366], [482, 380], [500, 368], [518, 380], [538, 366]]), l([[482, 380], [484, 406], [500, 416], [516, 406], [518, 380]]), l([[500, 384], [500, 404]], { dik: 2.2 })] }] },
      { titel: 'Lijf en pootjes', doen: 'Teken het lijfje, de voorpoten en de achterpoten.', delen: [
        { zeg: 'Onder de kop komt het lijf, als een bel die naar onder breder wordt.', doe: [l(LIJF), l(LIJFR)] },
        { zeg: 'Twee rechte voorpoten met onderaan een rond pootje.', doe: [l([[454, 508], [450, 646]]), l([[546, 508], [550, 646]]), l([[500, 540], [500, 650]]), l(POOT[0]), l(POOT[1])].concat([426, 442, 546, 562].map(x => l([[x + 6, 660], [x + 6, 684]], { dik: 2.4 }))) },
        { zeg: 'Opzij zie je nog de achterpoten, als twee boogjes. En een vrolijk kwispelstaartje.', doe: [l([[388, 548], [336, 580], [326, 640], [350, 668], [394, 668]]), l([[612, 548], [664, 580], [674, 640], [650, 668], [606, 668]]), l(STAART, { buiten: [V([[600, 540], [674, 600], [674, 668], [600, 668]])] })] }] },
      { titel: 'Halsband en kleur', doen: 'Geef hem een rode halsband en bruine oren en een vlek.', delen: [
        { zeg: 'Teken een halsband met een rond penningetje, en kleur hem rood.', doe: [l(BAND), t(BAND, ROOD, .9, { stap: 4 }), l(O(500, 462, 16)), t(O(500, 462, 15), GEEL, .9, { stap: 4, len: 12 })] },
        { zeg: 'Kleur de oren bruin, en teken een vlek rond een oog. Dat maakt hem extra lief.', doe: [t(V(OOR), BRUIN, .65, { hoek: 75 }), t(V(OORR), BRUIN, .65, { hoek: 105 }), t(VLEK, BRUIN, .5, { buiten: [O(552, 272, 20), SNUIT], hoek: -45 })] },
        { zeg: 'Kleur de tong roze door zacht te drukken met rood. Woef, hij is klaar!', doe: [t(V([[482, 382], [500, 374], [518, 382], [516, 406], [500, 416], [484, 406]]), ROOD, .45, { stap: 4, len: 12 })] }] }
    ],
    check: ['De kop is groot', 'De oren hangen even laag', 'De ogen hebben een wit puntje', 'Er is een staart'],
    aandacht: 'een zittende puppy van voren: grote ronde kop, hangoren, ogen met glanspunt, snuit met grote neus, tong, klein lijf met voorpoten en achterpoten, staart, rode halsband, bruine oren en vlek'
  });
})();
