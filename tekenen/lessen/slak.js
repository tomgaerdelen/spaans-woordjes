(function () {
  const KRUL = Array.from({ length: 56 }, (_, k) => { const a = (90 + k * 18) * Math.PI / 180, r = 170 * (1 - k / 66); return [540 + r * Math.cos(a), 370 + r * Math.sin(a)]; });
  const HUIS = { ovaal: [540, 370, 170, 170, 0, -100, 270] };
  const LIJF = [[660, 488], [720, 545], [820, 592], [700, 602], [480, 604], [320, 598], [235, 560], [190, 490], [180, 420], [205, 378], [258, 372], [296, 410], [315, 480], [375, 522], [450, 538], [545, 540]];
  LES({
    id: 'slak', groep: 'eerste', titel: 'De slak', minuten: 15, niveau: 1,
    leer: 'Je tekent een slak met een huisje dat rond en rond draait.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'papier'],
    kijk: ['Is het huisje rond of langwerpig?', 'Waar begint de krul en waar stopt ze?', 'Hoeveel voelsprieten zie je?'],
    zelf: 'Teken nog een slak die de andere kant op kruipt. Geef haar huisje strepen of stippen die je zelf verzint.',
    stappen: [
      { titel: 'Het huisje', doen: 'Teken heel zacht een grote cirkel, rechts van het midden.', delen: [
        { zeg: 'Vandaag tekenen we een slak. We beginnen met haar huisje, want dat is het grootste stuk.' },
        { zeg: 'Zet je potlood een beetje rechts van het midden van je blad. Draai nu heel zacht een grote cirkel, zo groot als een appel.', doe: [{ op: 'hulp', v: HUIS }] },
        { zeg: 'Is ze een beetje scheef? Dat geeft niet. Draai er gerust nog een keer overheen.', doe: [{ op: 'hulp', v: { ovaal: [541, 371, 168, 172, 0, -60, 310] } }] }] },
      { titel: 'De krul', doen: 'Teken de krul. Begin onderaan en draai naar binnen.', delen: [
        { zeg: 'Nu komt de krul. Zet je potlood helemaal onderaan de cirkel.' },
        { zeg: 'Ga langs de rand omhoog en blijf draaien. Elke keer kom je een stukje dichter bij het midden, tot je in het midden stopt. Ga langzaam, je hebt alle tijd.', doe: [{ op: 'lijn', v: KRUL, dik: 4 }] }] },
      { titel: 'Het lijf', doen: 'Teken het zachte lijf met het kopje links en de staart rechts.', delen: [
        { zeg: 'De slak draagt haar huisje op haar rug. Haar lijf steekt er onderuit.' },
        { zeg: 'Begin rechts onder het huisje. Teken een spits staartje en trek dan een platte lijn over de grond naar links.', doe: [{ op: 'lijn', v: LIJF.slice(0, 7) }] },
        { zeg: 'Ga links omhoog, maak een rond kopje en kom terug naar het huisje.', doe: [{ op: 'lijn', v: LIJF.slice(6) }] }] },
      { titel: 'Voelsprieten en gezicht', doen: 'Teken twee voelsprieten met bolletjes, twee oogjes en een lachende mond.', delen: [
        { zeg: 'Op haar kop staan twee voelsprieten. Teken twee lijntjes die een beetje uit elkaar wijzen.', doe: [{ op: 'lijn', v: [[212, 382], [190, 330], [165, 284]] }, { op: 'lijn', v: [[254, 374], [262, 320], [268, 272]] }] },
        { zeg: 'Boven op elk lijntje komt een klein bolletje.', doe: [{ op: 'lijn', v: { ovaal: [160, 272, 14, 14] } }, { op: 'lijn', v: { ovaal: [269, 260, 14, 14] } }] },
        { zeg: 'Geef haar een oogje en een lachende mond. Het oogje mag helemaal zwart, met een wit puntje.', doe: [{ op: 'toon', v: { ovaal: [222, 435, 13, 13, 0, 0, 360] }, basis: 1, stap: 3, len: 9 }, { op: 'lijn', v: [[196, 478], [218, 494], [245, 486]] }, { op: 'gom', v: { ovaal: [218, 430, 4, 4, 0, 0, 360] }, basis: 1, stap: 2, len: 5, dik: 5 }] }] },
      { titel: 'Schaduw', doen: 'Maak de onderkant van het huisje en het lijf een beetje donker.', delen: [
        { zeg: 'Met grijs maak je het huisje rond. Houd je potlood schuin en kleur zacht de onderkant en de rechterkant.', doe: [{ op: 'toon', v: { ovaal: [540, 370, 168, 168, 0, 0, 360] }, basis: .05, vlekken: [[610, 460, 220, 160, -30, .55]], hoek: -45 }] },
        { zeg: 'Geef ook het lijf een lichte grijze laag onderaan.', doe: [{ op: 'toon', v: { p: LIJF, dicht: true }, basis: 0, vlekken: [[450, 600, 330, 60, 0, .4], [220, 540, 70, 110, -20, .25]], hoek: -20 }] },
        { zeg: 'Teken tot slot de grond en een schaduw onder de slak. Zo kruipt ze echt ergens op. Knap gedaan!', doe: [{ op: 'gomhulp' }, { op: 'lijn', v: [[90, 610], [350, 607], [600, 612], [900, 606]], dik: 2.6, a: .7 }, { op: 'toon', v: { ovaal: [500, 620, 330, 16, 0, 0, 360] }, basis: .25, hoek: -5 }] }] }
    ],
    check: ['Mijn krul draait naar binnen', 'De slak heeft twee voelsprieten', 'De onderkant van het huisje is donkerder', 'Ze staat op de grond'],
    aandacht: 'een slak van opzij: rond huisje met spiraal, zacht lijf met kop links en spitse staart rechts, twee voelsprieten met bolletjes, grijze onderkant en schaduw op de grond. Een makkelijke les voor beginners'
  });
})();
