(function () {
  const rij = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  LES({
    id: 'lijnen', groep: 'basis', titel: 'Losse lijnen', minuten: 10,
    leer: 'Je leert zacht en los tekenen. Dat heb je bij elk dier nodig.',
    nodig: ['potlood HB', 'papier'],
    stappen: [
      { titel: 'Je potlood vasthouden', doen: 'Hou je potlood wat verder van de punt en maak je pols los.', delen: [
        { zeg: 'Welkom in je tekenatelier! We beginnen met opwarmen, net zoals bij turnen. Hou je potlood losjes vast, een beetje verder van de punt dan bij schrijven.' },
        { zeg: 'Beweeg je hele arm mee, en niet alleen je vingers. Zo worden je lijnen vloeiend.', doe: [{ op: 'lijn', v: [[120, 90], [300, 60], [480, 110], [660, 60], [860, 95]], dik: 3 }] }] },
      { titel: 'Zacht en hard', doen: 'Trek vijf lijnen: van heel zacht naar goed zichtbaar.', delen: [
        { zeg: 'Trek nu vijf lange lijnen. De eerste zo zacht dat je ze bijna niet ziet. Bij elke lijn druk je een klein beetje meer.', doe: rij(5, i => ({ op: 'lijn', v: [[120, 170 + i * 34], [500, 166 + i * 34], [860, 171 + i * 34]], dik: 1.6 + i * 1.1, a: .22 + i * .19 })) },
        { zeg: 'Die eerste, zachte lijn is je beste vriend. Daarmee maak je hulplijnen, want die kun je makkelijk weggommen.', doe: [{ op: 'pijl', x: 700, y: 118, naar: [640, 160], tekst: '' }, { op: 'label', x: 760, y: 118, tekst: 'je hulplijn' }] }] },
      { titel: 'Cirkels', doen: 'Teken een rij cirkels. Draai telkens twee of drie keer rond.', delen: [
        { zeg: 'Teken nu cirkels. Draai eerst een paar keer in de lucht, vlak boven je blad, en laat dan je potlood zakken.', doe: rij(9, i => ({ op: 'lijn', v: { ovaal: [186 + Math.floor(i / 3) * 200 + (i % 3) * 3, 420 - (i % 3) * 2, 73 - (i % 3) * 3, 68 + (i % 3) * 3, i * 25, -100, 270] }, dik: 2, a: .5, spits: false })) },
        { zeg: 'Twee of drie rondjes over elkaar is prima. Je ziet vanzelf welke cirkel de mooiste is.' }] },
      { titel: 'Ovalen', doen: 'Teken een rij ovalen: liggend, schuin en rechtop.', delen: [
        { zeg: 'Druk een cirkel plat, en je hebt een ovaal. Teken er liggende, schuine en rechte.', doe: [0, -35, 35, 90].flatMap((h, i) => [0, 1].map(k => ({ op: 'lijn', v: { ovaal: [190 + i * 200 + k * 3, 600 - k * 2, 82 - k * 4, 45 + k * 4, h + k * 3, -100, 270] }, dik: 2, a: .5, spits: false }))) },
        { zeg: 'En nu het geheim: bijna elk dier bestaat uit cirkels en ovalen. Kijk maar! Een groot ovaal, een kleine cirkel, en je ziet al bijna een vogeltje.', doe: [{ op: 'ring', x: 390, y: 600, rx: 104, ry: 70, hoek: -35 }] }] },
      { titel: 'Kun je het vogeltje zien?', doen: 'Teken een schuin ovaal met een cirkel erop, een snavel en een staart.', delen: [
        { zeg: 'Teken op een nieuw stukje papier een schuin ovaal, met daarop een cirkel.', doe: [{ op: 'lijn', v: { ovaal: [776, 424, 74, 46, -32, -100, 270] }, dik: 2, a: .6 }, { op: 'lijn', v: { ovaal: [822, 356, 33, 33, 0, -100, 270] }, dik: 2, a: .6 }] },
        { zeg: 'Een snaveltje, een oogje en een staart. Klaar! Zo eenvoudig begint elke tekening.', doe: [{ op: 'lijn', v: { recht: [[853, 346], [884, 358], [853, 369]] }, dik: 2.8 }, { op: 'lijn', v: { ovaal: [831, 349, 2.5, 2.5, 0, 0, 720] }, dik: 5 }, { op: 'lijn', v: { recht: [[718, 448], [652, 500], [676, 512], [742, 470]] }, dik: 2.8 }] }] }
    ],
    check: ['Mijn eerste lijn is heel zacht', 'Mijn cirkels zijn mooi rond', 'Ik heb ovalen in verschillende richtingen'],
    aandacht: 'een opwarmblad met lijnen van zacht naar hard, losse cirkels, ovalen in verschillende richtingen en een eenvoudig vogeltje uit een ovaal en een cirkel. Beoordeel schaduw en textuur hier niet streng: geef voor schaduw het verschil tussen zachte en harde lijnen'
  });
})();
