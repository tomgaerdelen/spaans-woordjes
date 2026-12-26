(function () {
  const R = (x, y, b, h) => ({ recht: [[x, y], [x + b, y], [x + b, y + h], [x, y + h], [x, y]] });
  const O = (x, y, r) => ({ ovaal: [x, y, r, r, 0, 0, 360] });
  const KOP = R(390, 140, 220, 170), LIJF = R(350, 340, 300, 230);
  const l = v => ({ op: 'lijn', v });
  const schaduw = (x, y, b, h) => ({ op: 'toon', v: R(x + b * .7, y, b * .3, h), basis: .35, hoek: -60 });
  LES({
    id: 'robot', groep: 'voertuigen', titel: 'Een robot', minuten: 20, niveau: 1,
    leer: 'Je bouwt een robot met rechthoeken en cirkels, zoals met blokken.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'lat', 'papier'],
    kijk: ['Welke vormen zie je het meest?', 'Wat is groter, het hoofd of het lijf?', 'Aan welke kant zit de schaduw?'],
    zelf: 'Ontwerp je eigen robot. Wat kan hij: koken, vliegen of je kamer opruimen? Teken de knoppen en het gereedschap dat hij daarvoor nodig heeft.',
    stappen: [
      { titel: 'Hoofd en lijf', doen: 'Teken een vierkant hoofd, een korte nek en een groter lijf.', delen: [
        { zeg: 'Een robot bouw je met blokken. Begin met het hoofd: een rechthoek bovenaan, in het midden van je blad.', doe: [l(KOP)] },
        { zeg: 'Daaronder komt een korte nek. Twee kleine streepjes zijn genoeg.', doe: [l({ recht: [[465, 310], [465, 340]] }), l({ recht: [[535, 310], [535, 340]] })] },
        { zeg: 'Het lijf is een grotere rechthoek, breder dan het hoofd. Zorg dat de nek in het midden staat.', doe: [l(LIJF)] }] },
      { titel: 'Het gezicht', doen: 'Teken twee ronde ogen, een mond met tandjes en een antenne.', delen: [
        { zeg: 'Teken twee cirkels voor de ogen, even hoog en even groot.', doe: [l(O(450, 200, 30)), l(O(550, 200, 30))] },
        { zeg: 'De mond is een lange platte rechthoek met streepjes erin, als een rooster.', doe: [l(R(435, 255, 130, 30))].concat([461, 487, 513, 539].map(x => ({ op: 'lijn', kort: true, v: { recht: [[x, 255], [x, 285]] }, dik: 2.4 }))) },
        { zeg: 'Bovenop staat een antenne met een bolletje. En links en rechts een oor als een knop.', doe: [l({ recht: [[500, 140], [500, 90]] }), l(O(500, 76, 14)), l(R(368, 190, 22, 60)), l(R(610, 190, 22, 60))] }] },
      { titel: 'Armen en handen', doen: 'Teken twee armen als buizen, met een tang als hand.', delen: [
        { zeg: 'De arm begint boven aan het lijf. Teken twee lijnen die eerst opzij en dan naar beneden gaan.', doe: [l({ recht: [[350, 370], [260, 370], [260, 490]] }), l({ recht: [[350, 410], [300, 410], [300, 490]] })] },
        { zeg: 'De andere arm is het spiegelbeeld. Kijk goed naar de eerste en doe het aan de andere kant.', doe: [l({ recht: [[650, 370], [740, 370], [740, 490]] }), l({ recht: [[650, 410], [700, 410], [700, 490]] })] },
        { zeg: 'Elke hand is een ronde knop met een open tang eronder.', doe: [280, 720].flatMap(x => [l(O(x, 510, 22)), l({ recht: [[x - 14, 527], [x - 32, 560], [x - 12, 580]] }), l({ recht: [[x + 14, 527], [x + 32, 560], [x + 12, 580]] })]) }] },
      { titel: 'Benen en knoppen', doen: 'Teken twee benen met grote voeten, en knoppen op het lijf.', delen: [
        { zeg: 'Twee korte benen onder het lijf, even breed.', doe: [l(R(400, 570, 60, 80)), l(R(540, 570, 60, 80))] },
        { zeg: 'De voeten zijn brede blokken, zodat de robot niet omvalt.', doe: [l(R(375, 650, 105, 38)), l(R(520, 650, 105, 38))] },
        { zeg: 'Op het lijf komt een scherm, met daaronder drie ronde knoppen. Je mag er zelf meer verzinnen.', doe: [l(R(400, 375, 200, 85)), l({ recht: [[412, 430], [445, 400], [475, 440], [510, 395], [545, 425], [588, 405]] })].concat([430, 500, 570].map(x => l(O(x, 515, 22)))) }] },
      { titel: 'Metaal', doen: 'Maak de rechterkant van elk blok donkerder en de ogen zwart.', delen: [
        { zeg: 'Het licht komt van links. Daarom maken we van elk blok alleen de rechterkant donker.', doe: [schaduw(390, 140, 220, 170), schaduw(350, 340, 300, 45), { op: 'toon', v: R(600, 375, 48, 190), basis: .35, hoek: -60 }] },
        { zeg: 'Doe hetzelfde bij de benen en de voeten.', doe: [schaduw(400, 570, 60, 80), schaduw(540, 570, 60, 80), schaduw(375, 650, 105, 38), schaduw(520, 650, 105, 38)] },
        { zeg: 'Maak de ogen donker en laat een wit puntje. Kleur ook het bolletje van de antenne.', doe: [450, 550].flatMap(x => [{ op: 'toon', v: O(x, 202, 17), basis: 1, stap: 3, len: 11 }, { op: 'gom', v: O(x - 6, 196, 5), basis: 1, stap: 2, len: 5, dik: 5 }]).concat([{ op: 'toon', v: O(500, 76, 13), basis: .8, stap: 4 }]) },
        { zeg: 'Tot slot een schaduw onder de voeten. Je robot staat klaar om te werken!', doe: [{ op: 'toon', v: { ovaal: [500, 694, 190, 14, 0, 0, 360] }, buiten: [R(375, 650, 105, 38), R(520, 650, 105, 38)], basis: .45, hoek: -4 }] }] }
    ],
    check: ['Mijn ogen staan even hoog', 'De twee armen lijken op elkaar', 'Elk blok is rechts donkerder', 'De robot staat stevig op twee voeten'],
    aandacht: 'een robot van voren uit rechthoeken en cirkels: vierkant hoofd met ronde ogen, mondrooster en antenne, groter lijf met scherm en knoppen, twee gebogen armen met tangen, benen met brede voeten, schaduw telkens rechts'
  });
})();
