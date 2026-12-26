(function () {
  const { zet, spiegel } = VORM;
  const HAND = spiegel([[250, 740], [246, 610], [204, 545], [142, 452], [112, 394], [126, 366], [160, 382], [206, 438], [238, 452], [232, 380], [226, 270], [224, 192], [240, 166], [262, 186], [270, 280], [282, 372], [285, 270], [288, 160], [306, 130], [328, 156], [331, 270], [334, 372], [346, 280], [357, 188], [376, 162], [394, 188], [389, 290], [380, 390], [404, 320], [428, 252], [446, 234], [460, 256], [446, 340], [426, 430], [420, 520], [398, 610], [394, 740]], 285).map(([x, y]) => [x - 40, y]);
  const N = v => zet(v, 510, 0, 0, 1);
  const scheef = HAND.map(([x, y], i) => [x * .92 + 26 * Math.sin(i * 1.9) + 20 + i * 1.6, y * .86 + 70 + 24 * Math.cos(i * 1.3)]);
  const deel = (a, b) => HAND.slice(a, b + 1);
  LES({
    id: 'contour', groep: 'kijken', titel: 'Tekenen met je ogen', minuten: 15, niveau: 1,
    leer: 'Je leert heel traag langs een rand kijken, terwijl je hand meetekent.',
    nodig: ['potlood HB', 'twee blaadjes papier', 'je eigen hand'],
    kijk: ['Leg je hand plat op tafel. Welke vinger is de langste?', 'Hoe diep gaan de inhammen tussen je vingers?', 'Waar zitten de plooien?'],
    zelf: 'Kies iets kleins uit je kamer: een schaar, een sleutel, een knuffel of je schoen. Teken alleen de rand, heel traag. Kijk langer naar het voorwerp dan naar je blad.',
    stappen: [
      { titel: 'De mier', doen: 'Kijk traag langs de rand van je hand, van je duim tot je pink. Teken nog niets.', delen: [
        { zeg: 'De meeste mensen tekenen wat ze denken te zien. Goede tekenaars tekenen wat ze echt zien. Dat gaan we oefenen met je eigen hand.', doe: [] },
        { zeg: 'Leg je hand voor je op tafel, de hand waarmee je niet tekent. Beeld je in dat er een heel klein miertje langs de rand wandelt.', doe: [{ op: 'hulp', v: deel(0, 8), dik: 4 }] },
        { zeg: 'Volg de mier met je ogen. Ze klimt elke vinger op, over het topje, en weer helemaal naar beneden. Ga nooit sneller dan een mier.', duur: 9, doe: [{ op: 'hulp', v: deel(8, 36), dik: 4 }] }] },
      { titel: 'Zonder te kijken', schoon: true, doen: 'Teken de rand van je hand zonder naar je blad te kijken.', delen: [
        { zeg: 'Nu mag je potlood meewandelen met de mier. Maar er is één regel: je kijkt alleen naar je hand, en nooit naar je blad.', doe: [] },
        { zeg: 'Leg er gerust een boek over, zodat je niet kunt spieken. Ga heel traag, en til je potlood niet op.', duur: 9, doe: [{ op: 'lijn', v: scheef, dik: 3 }] },
        { zeg: 'Klaar? Nu mag je kijken. Het ziet er grappig uit, en dat hoort zo! Je oefende niet je hand, maar je ogen.', doe: [{ op: 'label', x: 700, y: 330, tekst: 'grappig? perfect!' }] }] },
      { titel: 'Kijken, tekenen, kijken', doen: 'Teken je hand opnieuw. Stop vaak om weer goed te kijken.', delen: [
        { zeg: 'Neem een nieuw stuk papier. Deze keer mag je af en toe naar je blad kijken, maar enkel als je potlood stilstaat.', doe: [{ op: 'lijn', v: N(deel(0, 5)), dik: 3.2 }] },
        { zeg: 'Kijk, teken een klein stukje, stop, en kijk opnieuw. Vraag je telkens af: gaat de rand hier rechtdoor, of buigt hij?', doe: [{ op: 'lijn', v: N(deel(5, 15)), dik: 3.2 }, { op: 'lijn', v: N(deel(15, 21)), dik: 3.2 }] },
        { zeg: 'Vergelijk ook altijd met wat er al staat. Komt het topje van deze vinger hoger of lager dan het vorige?', doe: [{ op: 'pijl', x: 890, y: 84, naar: [812, 124], tekst: 'hoger' }, { op: 'lijn', v: N(deel(21, 27)), dik: 3.2 }, { op: 'lijn', v: N(deel(27, 36)), dik: 3.2 }] }] },
      { titel: 'De kleine plooien', doen: 'Voeg de plooien en nagels toe die je echt ziet.', delen: [
        { zeg: 'Kijk een laatste keer van dichtbij. Waar zitten de plooien van je vingers? Teken alleen wat je bij jezelf ziet.', doe: [[230, 285, 268, 282], [231, 372, 276, 376], [290, 262, 330, 262], [288, 360, 333, 362], [348, 276, 390, 282], [410, 338, 446, 350], [168, 470, 196, 440], [236, 440, 262, 436], [292, 430, 328, 430], [350, 440, 380, 444]].map(([a, b, c, d]) => [530 - a, b, 530 - c, d]).map(([a, b, c, d]) => ({ op: 'lijn', kort: true, v: N([[a, b], [(a + c) / 2, (b + d) / 2 + 5], [c, d]]), dik: 2, a: .6 })) },
        { zeg: 'Onthoud drie dingen: goed kijken voor je begint, vaak kijken terwijl je tekent, en op het einde nog één keer kijken of alles klopt. Dat doe je vanaf nu bij elke tekening.', doe: [[243, 184, 12, 15, 0], [307, 150, 12, 16, 0], [376, 182, 11, 15, 4], [446, 252, 9, 13, 14]].map(([x, y, a, b, h]) => [530 - x, y, a, b, -h]).map(([x, y, a, b, h]) => ({ op: 'lijn', kort: true, v: N({ ovaal: [x, y, a, b, h, 0, 360] }), dik: 2, a: .6 })) }] }
    ],
    check: ['Ik keek vaker naar mijn hand dan naar mijn blad', 'Ik tekende traag, zonder krabbeltjes', 'Mijn vingers hebben verschillende lengtes', 'Ik tekende plooien die er echt zijn'],
    aandacht: 'een oefenblad met een hand die in één trage lijn getekend is zonder te kijken (die mag grappig vervormd zijn en is dan juist geslaagd) en een tweede hand met af en toe kijken. Beoordeel aandacht en vlotte, trage lijnen, niet of het mooi is. Geef voor schaduw de score van lijn'
  });
})();
