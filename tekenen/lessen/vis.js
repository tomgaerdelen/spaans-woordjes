(function () {
  const LIJF = [[260, 370], [330, 285], [460, 242], [590, 275], [700, 360], [700, 382], [590, 468], [460, 500], [330, 462], [260, 370]];
  const STAART = [[696, 366], [760, 300], [840, 250], [805, 370], [840, 492], [760, 440], [696, 378]];
  const RUG = [[400, 254], [450, 160], [560, 180], [590, 275]], BUIK = [[420, 494], [450, 570], [540, 540], [545, 484]];
  const boog = (x, y) => ({ op: 'lijn', kort: true, v: { ovaal: [x, y, 20, 23, 0, -90, 90] }, dik: 2.6, a: .7 });
  LES({
    id: 'vis', groep: 'eerste', titel: 'De vis', minuten: 15, niveau: 1,
    leer: 'Je tekent een vis uit een grote vorm, een driehoek en veel kleine boogjes.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'papier'],
    kijk: ['Welke vorm heeft het lijf?', 'Welke vorm heeft de staart?', 'Aan welke kant zit het oog?'],
    zelf: 'Verzin je eigen vis. Maak hem lang en dun, of juist heel dik en rond, en geef hem een staart die niemand anders heeft.',
    stappen: [
      { titel: 'Het lijf', doen: 'Teken zacht een liggend ei en maak daarna de vorm van de vis.', delen: [
        { zeg: 'Een vis begint met een liggend ei. Teken het heel zacht, midden op je blad. Het mag groot zijn.', doe: [{ op: 'hulp', v: { ovaal: [478, 372, 220, 128] } }] },
        { zeg: 'Maak nu links een rond snuitje. Ga dan bovenlangs naar rechts, tot waar de staart komt.', doe: [{ op: 'lijn', v: LIJF.slice(0, 5) }] },
        { zeg: 'Doe hetzelfde onderaan. Kijk even of de buik ongeveer even rond is als de rug.', doe: [{ op: 'lijn', v: LIJF.slice(5) }] }] },
      { titel: 'Staart en vinnen', doen: 'Teken de staart rechts, een vin boven en een vin onder.', delen: [
        { zeg: 'De staart lijkt op een driehoek met een hap eruit. Ga van het lijf schuin naar boven, kom terug naar het midden, ga schuin naar beneden en terug.', doe: [{ op: 'lijn', v: { recht: STAART } }] },
        { zeg: 'Bovenop zit een vin als een zeiltje.', doe: [{ op: 'lijn', v: RUG }] },
        { zeg: 'Onderaan komt een kleiner vinnetje.', doe: [{ op: 'lijn', v: BUIK }] }] },
      { titel: 'Oog en mond', doen: 'Teken een groot rond oog, een mond en de lijn van de kieuw.', delen: [
        { zeg: 'Het oog is rond en zit dicht bij het snuitje. Teken eerst een cirkel.', doe: [{ op: 'lijn', v: { ovaal: [340, 345, 32, 32] } }] },
        { zeg: 'Maak daarin een zwarte pupil en laat een wit puntje vrij. Nu kijkt je vis.', doe: [{ op: 'toon', v: { ovaal: [345, 348, 19, 19, 0, 0, 360] }, basis: 1, stap: 3, len: 11 }, { op: 'gom', v: { ovaal: [338, 340, 6, 6, 0, 0, 360] }, basis: 1, stap: 2, len: 6, dik: 6 }] },
        { zeg: 'Teken een klein mondje, en achter het oog een grote boog. Dat is de kieuw, daarmee ademt de vis.', doe: [{ op: 'lijn', v: [[262, 390], [285, 400], [310, 398]] }, { op: 'lijn', v: [[405, 275], [440, 370], [405, 465]] }, { op: 'gomhulp' }] }] },
      { titel: 'De schubben', doen: 'Teken rijen kleine boogjes op het lijf.', delen: [
        { zeg: 'Schubben zijn gewoon kleine boogjes, als halve maantjes. Maak eerst een rij van boven naar beneden.', doe: [320, 370, 420].map(y => boog(455, y)) },
        { zeg: 'De volgende rij komt ernaast, maar een stukje hoger of lager. Zo passen ze in elkaar.', doe: [295, 345, 395, 445].map(y => boog(505, y)) },
        { zeg: 'Ga zo verder naar de staart. Je hoeft niet te haasten.', doe: [320, 370, 420].map(y => boog(555, y)).concat([345, 395].map(y => boog(605, y))) },
        { zeg: 'Zet ook een paar streepjes in de staart en de vinnen.', doe: [[[720, 366], [800, 290]], [[725, 372], [795, 372]], [[720, 378], [800, 455]], [[455, 240], [470, 185]], [[510, 245], [525, 190]], [[470, 500], [478, 545]]].map(v => ({ op: 'lijn', kort: true, v, dik: 2.4, a: .65 })) }] },
      { titel: 'Grijs en water', doen: 'Maak de rug donker en de buik licht. Teken belletjes en golfjes.', delen: [
        { zeg: 'Bij de meeste vissen is de rug donker en de buik licht. Leg je grijs bovenaan en laat het naar onder verdwijnen.', doe: [{ op: 'toon', v: { p: LIJF, dicht: true }, buiten: [{ ovaal: [340, 345, 33, 33, 0, 0, 360] }], basis: 0, vlekken: [[480, 230, 330, 180, 0, .65]], hoek: -55 }] },
        { zeg: 'Kleur ook de vinnen en de staart zacht.', doe: [{ op: 'toon', v: { recht: STAART }, basis: .2, hoek: 0 }, { op: 'toon', v: RUG, basis: .2, hoek: -70 }, { op: 'toon', v: BUIK, basis: .15, hoek: -70 }] },
        { zeg: 'Tot slot een paar belletjes uit zijn mond, en golfjes boven. Wat een mooie vis!', doe: [[215, 330, 14], [185, 270, 20], [205, 200, 11]].map(([x, y, r]) => ({ op: 'lijn', v: { ovaal: [x, y, r, r] }, dik: 2.4 })).concat([[[320, 110], [380, 92], [440, 110], [500, 92], [560, 110]], [[620, 130], [680, 112], [740, 130], [800, 112]], [[120, 600], [180, 582], [240, 600], [300, 582]]].map(v => ({ op: 'lijn', v, dik: 2.4, a: .6 }))) }] }
    ],
    check: ['Het lijf is een mooie ronde vorm', 'De staart heeft een hap eruit', 'Het oog heeft een wit puntje', 'De rug is donkerder dan de buik'],
    aandacht: 'een vis van opzij: eivormig lijf, staart als driehoek met inkeping, vin boven en onder, oog met pupil en glanspunt, rijen schubben als boogjes, donkere rug en lichte buik, belletjes. Een makkelijke les'
  });
})();
