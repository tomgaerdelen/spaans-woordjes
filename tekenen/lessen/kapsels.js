(function () {
  const { zet } = VORM;
  const O = (x, y, rx, ry, a, b) => ({ ovaal: [x, y, rx, ry || rx, 0, a === undefined ? 0 : a, b === undefined ? 360 : b] });
  const BRUIN = '#8a5a2b', ZWART = '#2e2e2e', ORANJE = '#c8641e', GEEL = '#c99a12';
  const P = [[270, 190], [730, 190], [270, 540], [730, 540]];
  const l = (v, dik, a) => ({ op: 'lijn', v, dik, a });
  const Z = (i, v) => zet(v, P[i][0], P[i][1], 0, 1);
  // klein gezichtje rond (0,0)
  const gezicht = i => [l(Z(i, [[-72, -20], [-70, 30], [-45, 72], [0, 92], [45, 72], [70, 30], [72, -20]])), l(Z(i, [[-42, 8], [-28, -2], [-14, 8]]), 4), l(Z(i, [[14, 8], [28, -2], [42, 8]]), 4), l(Z(i, O(-28, 11, 3)), 6), l(Z(i, O(28, 11, 3)), 6), l(Z(i, [[-4, 38], [3, 42], [8, 37]]), 2.4), l(Z(i, [[-22, 58], [0, 68], [22, 58]]), 3.4)];
  const KAP = [[-76, 20], [-90, -45], [-55, -100], [0, -114], [55, -100], [90, -45], [76, 20]], PONY = [[-72, -20], [-35, -44], [10, -58], [30, -82]], PONY2 = [[30, -82], [44, -48], [72, -20]];
  const kap = i => [l(Z(i, KAP)), l(Z(i, PONY)), l(Z(i, PONY2))];
  const vul = (i, v, kleur, veld, basis) => ({ op: 'toon', v: Z(i, v), basis: basis || .6, veld: veld.map(([x, y, h]) => [P[i][0] + x, P[i][1] + y, h]), len: 22, stap: 5, kleur });
  const BOL = { p: KAP.concat(PONY2.slice().reverse(), PONY.slice().reverse()), dicht: true };
  const VELD = [[-80, 0, 100], [-50, -80, 140], [0, -110, 90], [50, -80, 40], [80, 0, 80]];
  const STAART = [[60, -92], [115, -100], [145, -40], [135, 30], [155, 80], [105, 66], [96, 0], [88, -55]];
  // vlecht: kettting van druppels die om en om schuin liggen
  const schakels = (i, k) => [0, 1, 2, 3, 4].map(n => Z(i, { ovaal: [k * (80 + n * 4) + (n % 2 ? -8 : 8), 34 + n * 26, 14, 21, n % 2 ? 35 : -35, 0, 360] }));
  const kwast = (i, k) => Z(i, [[k * 92, 160], [k * 82, 192], [k * 100, 184], [k * 112, 194], [k * 104, 160]]);
  const KROL = [[-84, 20], [-98, -20], [-90, -62], [-62, -94], [-24, -108], [18, -108], [58, -96], [88, -64], [98, -22], [86, 20], [-60, -52], [-20, -70], [24, -72], [60, -54], [-94, 52], [96, 52]];
  LES({
    id: 'kapsels', groep: 'gezichten', titel: 'Vier kapsels', minuten: 30, niveau: 2,
    leer: 'Je tekent vier keer hetzelfde gezicht, telkens met een ander kapsel.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'bruine, oranje en gele kleurpotloden', 'papier'],
    kijk: ['Welke vorm heeft een vlecht?', 'Hoe teken je krullen?', 'Waar zit een knotje?'],
    zelf: 'Verzin het gekste kapsel van de wereld. Een toren, drie staarten of een haarbos vol bloemen: alles mag.',
    stappen: [
      { titel: 'Vier gezichtjes', doen: 'Teken vier keer hetzelfde kleine gezicht, twee boven en twee onder.', delen: [
        { zeg: 'Kappers oefenen op poppen, en wij op gezichtjes. Verdeel je blad in vieren en teken linksboven een klein gezicht, zonder haar.', doe: gezicht(0) },
        { zeg: 'Teken rechtsboven precies hetzelfde gezicht.', doe: gezicht(1) },
        { zeg: 'En nu nog twee onderaan. Zo zie je straks goed wat haar allemaal verandert.', doe: gezicht(2).concat(gezicht(3)) }] },
      { titel: 'De paardenstaart', doen: 'Geef het eerste gezicht een kap met pony en een staart opzij.', delen: [
        { zeg: 'Teken eerst de kap van haar, iets groter dan het hoofd, met een schuine pony.', doe: kap(0) },
        { zeg: 'De staart begint hoog aan de zijkant, zwaait naar buiten en valt in een punt.', doe: [l(Z(0, STAART)), l(Z(0, O(66, -90, 9, 15)), 4)] },
        { zeg: 'Kleur in de richting waarin het haar valt.', doe: [vul(0, BOL, BRUIN, VELD), vul(0, { p: STAART, dicht: true }, BRUIN, [[70, -90, 0], [130, -50, 70], [130, 30, 90], [150, 75, 40]])] }] },
      { titel: 'Twee vlechten', doen: 'Teken bij het tweede gezicht twee vlechten met een kwastje.', delen: [
        { zeg: 'Ook hier begin je met de kap en de pony.', doe: kap(1) },
        { zeg: 'Een vlecht is een rij druppels die om en om schuin liggen: eerst naar links, dan naar rechts. Begin aan het oor en ga naar beneden.', doe: schakels(1, -1).map(v => l(v)) },
        { zeg: 'Maak de tweede vlecht aan de andere kant, en zet onder elke vlecht een strikje met een kwastje.', doe: schakels(1, 1).map(v => l(v)).concat([l(kwast(1, -1)), l(kwast(1, 1))]) },
        { zeg: 'Kleur elke druppel apart, dan blijven ze goed zichtbaar.', doe: [vul(1, BOL, ORANJE, VELD)].concat(schakels(1, -1).concat(schakels(1, 1)).map(v => ({ op: 'toon', v, basis: .6, hoek: -60, len: 14, stap: 4, kleur: ORANJE }))) }] },
      { titel: 'Twee knotjes', doen: 'Zet bij het derde gezicht twee ronde knotjes bovenop.', delen: [
        { zeg: 'Teken de kap en de pony.', doe: kap(2) },
        { zeg: 'Een knotje is een bol haar boven op het hoofd. Teken er twee, met in elk een krul zoals een slakkenhuisje.', doe: [-55, 55].flatMap(x => [l(Z(2, O(x, -124, 34, 32))), l(Z(2, [[x - 20, -120], [x - 8, -142], [x + 16, -138], [x + 18, -118], [x, -110], [x - 6, -122], [x + 4, -128]]), 2.6)]) },
        { zeg: 'Kleur alles donker, maar laat in elk knotje bovenaan een lichtplekje.', doe: [vul(2, BOL, ZWART, VELD, .75)].concat([-55, 55].map(x => ({ op: 'toon', v: Z(2, O(x, -124, 33, 31)), buiten: [Z(2, O(x - 12, -136, 9, 7))], basis: .75, hoek: -40, len: 18, stap: 5 }))) }] },
      { titel: 'Krullen', doen: 'Teken bij het vierde gezicht een grote bos krullen.', delen: [
        { zeg: 'Krullen zijn kleine rondjes die je niet helemaal sluit. Teken ze rond het hoofd, de ene tegen de andere.', doe: KROL.map(([x, y], n) => l(Z(3, O(x, y, 24, 24, n * 70, n * 70 + 300)), 3)) },
        { zeg: 'Zet in het midden van elke krul nog een klein boogje.', doe: KROL.map(([x, y], n) => l(Z(3, O(x, y, 11, 11, n * 70 + 90, n * 70 + 320)), 2.4)) },
        { zeg: 'Kleur de krullen geel of in je eigen lievelingskleur. Vier kapsels, en toch telkens hetzelfde gezicht!', doe: KROL.map(([x, y]) => ({ op: 'toon', v: Z(3, O(x, y, 23)), basis: .55, hoek: -45, len: 16, stap: 5, kleur: GEEL })) }] }
    ],
    check: ['Mijn vier gezichtjes lijken op elkaar', 'De vlechten hebben schuine druppels', 'De knotjes staan even hoog', 'De krullen liggen tegen elkaar'],
    aandacht: 'vier kleine gezichtjes in een vierkant, elk met een ander kapsel: paardenstaart opzij, twee vlechten uit schuine druppels, twee knotjes, een bos krullen'
  });
})();
