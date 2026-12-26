(function () {
  const BOVEN = [[150, 395], [165, 350], [230, 318], [350, 305], [600, 312], [760, 325], [890, 330]];
  const ONDER = [[150, 395], [185, 428], [300, 448], [500, 445], [720, 418], [890, 368], [890, 330]];
  const ROMP = { p: BOVEN.concat(ONDER.slice(0, -1).reverse()), dicht: true };
  const STAART = { recht: [[750, 324], [842, 165], [915, 165], [892, 330]] };
  const VLEUGEL = { recht: [[405, 385], [610, 615], [705, 615], [580, 385], [405, 385]] };
  const VERVER = { recht: [[455, 308], [585, 168], [640, 168], [580, 312]] };
  const ACHTER = { recht: [[780, 375], [885, 430], [935, 428], [868, 370]] };
  const MOTOR = { ovaal: [468, 505, 62, 30, 4, 0, 360] };
  const O = (x, y, r) => ({ ovaal: [x, y, r, r, 0, 0, 360] });
  const l = v => ({ op: 'lijn', v });
  LES({
    id: 'vliegtuig', groep: 'voertuigen', titel: 'Een vliegtuig', minuten: 25, niveau: 2,
    leer: 'Je tekent een vliegtuig met een vleugel die naar voren komt.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'lat', 'gom', 'papier'],
    kijk: ['Welke vorm heeft de romp?', 'Hoe zie je welke vleugel vooraan zit?', 'Wijzen de vleugels naar voren of naar achteren?'],
    zelf: 'Teken een vliegtuig dat opstijgt: draai je hele tekening schuin omhoog. Verzin zelf de kleuren en de strepen van de luchtvaartmaatschappij.',
    stappen: [
      { titel: 'De romp', doen: 'Teken een lange worst met een ronde neus links en een dunne staart rechts.', delen: [
        { zeg: 'De romp is het lijf van het vliegtuig. Teken eerst heel zacht een heel lang ovaal, bijna zo breed als je blad.', doe: [{ op: 'hulp', v: { ovaal: [500, 378, 370, 70] } }] },
        { zeg: 'Begin links bij de neus. Maak die mooi rond en trek de bovenkant naar rechts, bijna recht.', doe: [l(BOVEN)] },
        { zeg: 'De onderkant loopt eerst vlak, en kruipt achteraan omhoog. Zo wordt de staart dun.', doe: [l(ONDER), { op: 'gomhulp' }] }] },
      { titel: 'De staart', doen: 'Teken de grote staartvin en een klein vleugeltje achteraan.', delen: [
        { zeg: 'Achteraan staat de staartvin recht omhoog. Ze helt naar achteren, met een platte bovenkant.', doe: [l(STAART)] },
        { zeg: 'Lager komt een klein vleugeltje dat naar achteren wijst.', doe: [l(ACHTER)] }] },
      { titel: 'De vleugels', doen: 'Teken de grote vleugel vooraan en een kleinere erachter.', delen: [
        { zeg: 'De voorste vleugel komt naar jou toe. Begin midden op de romp en ga schuin naar beneden en naar achteren. Ze is groot.', doe: [l(VLEUGEL)] },
        { zeg: 'De andere vleugel zit aan de overkant. Je ziet alleen de punt boven de romp uitsteken, en die is kleiner omdat ze verder weg is.', doe: [l(VERVER)] },
        { zeg: 'Onder de voorste vleugel hangt een motor. Teken een dik kort ovaal, met vooraan nog een smal ovaaltje.', doe: [l(MOTOR), l({ ovaal: [418, 502, 12, 27, 4, 0, 360] }), l({ recht: [[500, 478], [505, 455]] })] }] },
      { titel: 'Ramen', doen: 'Teken de ruiten van de piloot en een rij ronde raampjes.', delen: [
        { zeg: 'Bij de neus zitten de ruiten van de piloot, schuin en hoekig.', doe: [l({ recht: [[190, 362], [220, 335], [262, 333], [255, 362], [190, 362]] }), l({ recht: [[237, 334], [228, 362]] })] },
        { zeg: 'Daarachter komt een rij kleine ronde raampjes, allemaal even ver van elkaar. Tel rustig mee.', doe: [310, 355, 400, 445, 490, 535, 580, 625, 670, 715].map(x => ({ op: 'lijn', v: O(x, 352, 12), dik: 2.6 })) }] },
      { titel: 'Grijs en lucht', doen: 'Geef de buik en de vleugel schaduw en teken wolken.', delen: [
        { zeg: 'De buik van het vliegtuig ligt in de schaduw. Maak de onderkant van de romp zacht grijs.', doe: [{ op: 'toon', v: ROMP, buiten: [VLEUGEL], basis: 0, vlekken: [[500, 465, 420, 85, -3, .6]], hoek: -10 }] },
        { zeg: 'Kleur de voorste vleugel middelgrijs en de achterste donkerder. Zo zie je welke vooraan zit.', doe: [{ op: 'toon', v: VLEUGEL, buiten: [MOTOR], basis: .25, hoek: -50 }, { op: 'toon', v: VERVER, basis: .55, hoek: -50 }, { op: 'toon', v: MOTOR, basis: .1, vlekken: [[480, 530, 80, 35, 0, .7]], hoek: -5 }, { op: 'toon', v: STAART, basis: .35, hoek: -60 }, { op: 'toon', v: ACHTER, basis: .35, hoek: -20 }] },
        { zeg: 'Raampjes mogen donker. Teken daarna wolken met ronde bochtjes. Goede vlucht!', doe: [310, 355, 400, 445, 490, 535, 580, 625, 670, 715].map(x => ({ op: 'toon', v: O(x, 352, 10), basis: .65, stap: 4, len: 9 })).concat([[[70, 190], [95, 150], [145, 145], [170, 115], [225, 130], [245, 165], [300, 170], [315, 195], [70, 195]], [[690, 670], [715, 635], [760, 640], [790, 610], [840, 630], [855, 660], [905, 670], [690, 675]]].map(v => ({ op: 'lijn', v, dik: 2.6, a: .65 }))) }] }
    ],
    check: ['De neus is rond en de staart is dun', 'De voorste vleugel is het grootst', 'Mijn raampjes staan op een rij', 'De buik is grijs'],
    aandacht: 'een vliegtuig schuin van opzij met neus links: lange romp die achteraan dun wordt, staartvin, grote voorste vleugel naar achteren, kleinere verre vleugel boven de romp, motor, cockpitruiten en rij ronde raampjes, grijze buik, wolken'
  });
})();
