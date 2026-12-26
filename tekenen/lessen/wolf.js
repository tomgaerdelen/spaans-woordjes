(function () {
  const ROOD = '#c8202f', GEEL = '#e8ae10', GROEN = '#4f8a3a', BRUIN = '#8a5a2b', ORANJE = '#d9661f', BLAUW = '#3f7fbf';
  const O = (x, y, r, ry) => ({ ovaal: [x, y, r, ry || r, 0, 0, 360] });
  const V = p => ({ p, dicht: true });
  const R = p => ({ recht: p.concat([p[0]]) });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', v, kleur, basis }, o);
  const GRIJS = '#6f7f95';
  const MAAN = O(645, 250, 185), NEUS = O(652, 142, 21, 18);
  const SNUIT = [[640, 130], [598, 160], [556, 188], [516, 206]];
  const OOR = [[516, 206], [430, 150], [462, 254]], OOR2 = [[478, 214], [448, 132], [538, 200]], BINNEN = [[492, 212], [456, 180], [474, 240]];
  const RUG = [[462, 254], [438, 306], [424, 362], [388, 428], [350, 504], [336, 582], [352, 640], [392, 668]];
  const BEK = [[668, 156], [630, 196], [568, 236], [612, 234], [658, 208], [648, 236], [612, 262], [586, 284]];
  const BORST = [[586, 284], [580, 342], [608, 376], [580, 382], [600, 434], [570, 430], [578, 484], [552, 472]];
  const WIT = V(BEK.slice(2).concat(BORST.slice(1), [[534, 420], [530, 340], [552, 280]]));
  const POOT = [[560, 468], [554, 560], [560, 640], [588, 654], [590, 672], [508, 672], [506, 648], [512, 540]];
  const POOT2 = [[506, 566], [492, 646], [464, 654], [460, 672], [508, 672]];
  const HEUP = [[386, 540], [440, 510], [490, 544], [498, 604], [470, 646], [500, 650], [504, 672], [392, 672]];
  const STAART = [[352, 604], [284, 590], [196, 534], [144, 572], [122, 640], [172, 700], [280, 714], [366, 694], [392, 668]];
  const PUNT = [[212, 548], [190, 590], [222, 602], [182, 634], [212, 654], [172, 700]];
  const PUNTV = V(PUNT.concat([[122, 640], [144, 572], [196, 534]]));
  const WOLF = V(SNUIT.concat([[430, 150], [462, 254]], RUG.slice(1), [[504, 672], [590, 672], [588, 654], [560, 640], [554, 560]], BORST.slice().reverse(), BEK.slice().reverse(), [[668, 140]]));
  const ROTS = [[60, 702], [150, 690], [250, 714], [380, 674], [600, 674], [680, 700], [810, 690], [940, 710]];
  LES({
    id: 'wolf', groep: 'dieren', titel: 'Huilende wolf', minuten: 30, niveau: 2,
    leer: 'Je tekent een wolf opzij die naar de maan huilt.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'blauwgrijs of blauw en geel kleurpotlood', 'gom', 'papier'],
    kijk: ['Welke kant wijst de neus op?', 'Hoe loopt de lijn van de rug?', 'Waar zit de staart?'],
    zelf: 'Teken een wolvenwelpje dat probeert mee te huilen. Zijn kop is groter en zijn poten zijn korter.',
    stappen: [
      { titel: 'De maan en de kop', doen: 'Teken een grote maan en daarvoor de snuit en de oren.', delen: [
        { zeg: 'Teken eerst heel zacht een grote cirkel. Dat is de volle maan, achter de wolf.', doe: [l(MAAN, { buiten: [WOLF, V(OOR2), NEUS], dik: 2.6 })] },
        { zeg: 'De wolf kijkt omhoog. Teken een rond neusje, en van daar een zachte lijn schuin naar beneden tot op zijn voorhoofd.', doe: [l(NEUS), t(NEUS, undefined, .95, { buiten: [O(647, 135, 7, 5)], stap: 3, len: 12 }), l(SNUIT)] },
        { zeg: 'Nu twee puntige oren. Het achterste zie je maar half. In het voorste teken je nog een kleine driehoek.', doe: [l(OOR2, { buiten: [V(OOR)] }), l(OOR), l(BINNEN, { dik: 2.6 })] }] },
      { titel: 'Bek en borst', doen: 'Teken de open bek, het oog en de pluizige borst.', delen: [
        { zeg: 'Onder de neus gaat de bek open, want hij huilt. Ga naar de mondhoek, en kom terug voor de onderkaak.', doe: [l(BEK.slice(0, 5)), l(BEK.slice(4))] },
        { zeg: 'Zijn oog is dicht van plezier. Dat is een klein boogje.', doe: [l([[528, 228], [544, 213], [566, 214]], { dik: 4.6 })] },
        { zeg: 'De borst is pluizig. Teken ze met een paar puntige plukjes onder elkaar.', doe: [l(BORST)] }] },
      { titel: 'Rug, poten en staart', doen: 'Teken de ronde rug, de poten en de dikke staart.', delen: [
        { zeg: 'Van het voorste oor loopt de rug in een lange, zachte boog tot op de grond.', doe: [l(RUG, { dik: 4.4 })] },
        { zeg: 'Twee voorpoten, recht naar beneden, met ronde voeten.', doe: [l(POOT), l(POOT2)].concat([534, 562].map(x => l([[x, 672], [x + 2, 658]], { dik: 2.4 }))) },
        { zeg: 'De wolf zit. Teken zijn achterpoot als een grote boog met een voet eronder.', doe: [l(HEUP)] },
        { zeg: 'De staart is dik als een pluim. Aan het uiteinde maak je een getande rand. Teken ook de rots.', doe: [l(STAART), l(PUNT, { dik: 2.8 }), l(ROTS, { dik: 3 })] }] },
      { titel: 'Kleuren', doen: 'Kleur de wolf blauwgrijs, met een witte borst, en de maan geel.', delen: [
        { zeg: 'Kleur de wolf blauwgrijs, met strepen die de vorm volgen. De borst, de onderkaak en het puntje van de staart blijven wit.', doe: [t(WOLF, GRIJS, .55, { buiten: [WIT, NEUS], veld: [[580, 190, 140], [480, 300, 120], [380, 500, 110], [500, 560, 95]], len: 30 }), t(V(OOR2), GRIJS, .7, { buiten: [V(OOR)], hoek: 70 }), t(V(STAART), GRIJS, .55, { buiten: [PUNTV, V(HEUP)], hoek: 15 })] },
        { zeg: 'Maak de rug en de binnenkant van het oor een beetje donkerder met je potlood.', doe: [t(WOLF, undefined, 0, { buiten: [WIT, NEUS], vlekken: [[370, 470, 70, 200, 32, .45], [470, 300, 44, 90, 25, .35]], hoek: 65 }), t(V(BINNEN), undefined, .6, { stap: 4, len: 14 })] },
        { zeg: 'Kleur de maan geel, om de wolf heen. Hoor je hem huilen?', doe: [t(MAAN, GEEL, .55, { buiten: [WOLF, V(OOR2), NEUS], hoek: -45 })] }] }
    ],
    check: ['De neus wijst naar de lucht', 'Er zijn twee puntige oren', 'De rug is een vloeiende lijn', 'De borst is wit en pluizig', 'De staart is dik'],
    aandacht: 'een zittende wolf opzij die naar de maan huilt: neus omhoog, open bek, dicht oog, twee spitse oren, vloeiende rug, witte pluizige borst, voorpoten, gebogen achterpoot, dikke staart, rots, gele volle maan, blauwgrijze vacht met donkere rug'
  });
})();
