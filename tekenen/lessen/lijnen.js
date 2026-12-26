(function () {
  const rij = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  LES({
    id: 'lijnen', groep: 'basis', titel: 'Losse lijnen', minuten: 15, niveau: 1,
    leer: 'Je leert zacht en los tekenen. Dat heb je bij elke tekening nodig.',
    nodig: ['potlood HB', 'papier'],
    kijk: ['Welke lijn is het zachtst?', 'Welke lijn is de vlotste?'],
    zelf: 'Vul een half blad met lijnen van punt naar punt, cirkels en ovalen. Maak daarna van drie ovalen zelf een dier. Welk dier wordt het?',
    stappen: [
      { titel: 'Je potlood vasthouden', doen: 'Hou je potlood wat verder van de punt en maak je pols los.', delen: [
        { zeg: 'Welkom in je tekenatelier! We beginnen met opwarmen, net zoals bij turnen. Hou je potlood losjes vast, een beetje verder van de punt dan bij schrijven.' },
        { zeg: 'Beweeg je hele arm mee, en niet alleen je vingers. Zo worden je lijnen vloeiend.', doe: [{ op: 'lijn', v: [[120, 90], [300, 60], [480, 110], [660, 60], [860, 95]], dik: 3 }] }] },
      { titel: 'Zacht en hard', doen: 'Trek vijf lijnen: van heel zacht naar goed zichtbaar.', delen: [
        { zeg: 'Trek nu vijf lange lijnen. De eerste zo zacht dat je ze bijna niet ziet. Bij elke lijn druk je een klein beetje meer.', doe: rij(5, i => ({ op: 'lijn', v: [[120, 170 + i * 34], [500, 166 + i * 34], [860, 171 + i * 34]], dik: 1.6 + i * 1.1, a: .22 + i * .19 })) },
        { zeg: 'Die eerste, zachte lijn is je beste vriend. Daarmee maak je hulplijnen, want die kun je makkelijk weggommen.', doe: [{ op: 'pijl', x: 700, y: 118, naar: [640, 160], tekst: '' }, { op: 'label', x: 760, y: 118, tekst: 'je hulplijn' }] }] },
      { titel: 'Van punt naar punt', schoon: true, doen: 'Zet twee puntjes. Oefen drie keer in de lucht en trek dan in één keer. Doe dat tien keer.', delen: [
        { zeg: 'Zo oefenen echte tekenaars hun lijnen. Zet twee puntjes op je blad, ongeveer zo ver uit elkaar als je hand lang is.', doe: [[130, 130], [560, 130]].map(([x, y]) => ({ op: 'lijn', v: { ovaal: [x, y, 3, 3, 0, 0, 720] }, dik: 7 })) },
        { zeg: 'Hou je potlood net boven het papier, en ga drie keer heen en weer tussen de puntjes. Je tekent nog niets, je arm leert de weg.', duur: 6, doe: [{ op: 'pijl', x: 150, y: 100, naar: [540, 100], tekst: '' }, { op: 'pijl', x: 540, y: 160, naar: [150, 160], tekst: '' }] },
        { zeg: 'Kijk nu naar het tweede puntje, niet naar je potlood, en trek de lijn in één vlotte beweging.', doe: [{ op: 'lijn', v: { recht: [[130, 130], [560, 130]] }, dik: 3.6, van: .7 }] },
        { zeg: 'Zit je ernaast? Dat is helemaal niet erg. Een vlotte lijn die net mist, is beter dan een lijn die beeft. Ga ze dus niet verbeteren, maar trek gewoon een nieuwe.', doe: [[130, 230, 560, 260], [130, 330, 560, 290], [620, 110, 880, 330], [640, 330, 900, 130]].flatMap(([a, b, c, d], i) => [{ op: 'lijn', v: { ovaal: [a, b, 3, 3, 0, 0, 720] }, dik: 6, kort: true }, { op: 'lijn', v: { ovaal: [c, d, 3, 3, 0, 0, 720] }, dik: 6, kort: true }, { op: 'lijn', v: [[a, b], [(a + c) / 2, (b + d) / 2 + (i % 2 ? 4 : -3)], [c, d + (i === 1 ? 8 : 0)]], dik: 3.4 }]) },
        { zeg: 'Probeer het ook met bogen. Oefen elke boog eerst in de lucht. Wie dit elke dag twee minuten doet, ziet na een week al verschil.', doe: [[430, 60], [500, -40], [570, 70]].flatMap(([y, h], i) => [{ op: 'lijn', v: [[130, y], [340, y - h], [560, y]], dik: 3.4 }, { op: 'lijn', v: [[620, y], [750, y + h], [890, y]], dik: 3.4 }]) }] },
      { titel: 'Cirkels', schoon: true, doen: 'Teken een rij cirkels. Draai telkens twee of drie keer rond.', delen: [
        { zeg: 'Teken nu cirkels. Draai eerst een paar keer in de lucht, vlak boven je blad, en laat dan je potlood zakken.', doe: rij(9, i => ({ op: 'lijn', v: { ovaal: [186 + Math.floor(i / 3) * 200 + (i % 3) * 3, 420 - (i % 3) * 2, 73 - (i % 3) * 3, 68 + (i % 3) * 3, i * 25, -100, 270] }, dik: 2, a: .5, spits: false })) },
        { zeg: 'Twee of drie rondjes over elkaar is prima. Je ziet vanzelf welke cirkel de mooiste is.' }] },
      { titel: 'Ovalen', doen: 'Teken een rij ovalen: liggend, schuin en rechtop.', delen: [
        { zeg: 'Druk een cirkel plat, en je hebt een ovaal. Teken er liggende, schuine en rechte.', doe: [0, -35, 35, 90].flatMap((h, i) => [0, 1].map(k => ({ op: 'lijn', v: { ovaal: [190 + i * 200 + k * 3, 600 - k * 2, 82 - k * 4, 45 + k * 4, h + k * 3, -100, 270] }, dik: 2, a: .5, spits: false }))) },
        { zeg: 'En nu het geheim: bijna elk dier bestaat uit cirkels en ovalen. Kijk maar! Een groot ovaal, een kleine cirkel, en je ziet al bijna een vogeltje.', doe: [{ op: 'ring', x: 390, y: 600, rx: 104, ry: 70, hoek: -35 }] }] },
      { titel: 'Kun je het vogeltje zien?', doen: 'Teken een schuin ovaal met een cirkel erop, een snavel en een staart.', delen: [
        { zeg: 'Teken op een nieuw stukje papier een schuin ovaal, met daarop een cirkel.', doe: [{ op: 'lijn', v: { ovaal: [776, 424, 74, 46, -32, -100, 270] }, dik: 2, a: .6 }, { op: 'lijn', v: { ovaal: [822, 356, 33, 33, 0, -100, 270] }, dik: 2, a: .6 }] },
        { zeg: 'Een snaveltje, een oogje en een staart. Klaar! Zo eenvoudig begint elke tekening.', doe: [{ op: 'lijn', v: { recht: [[853, 346], [884, 358], [853, 369]] }, dik: 2.8 }, { op: 'lijn', v: { ovaal: [831, 349, 2.5, 2.5, 0, 0, 720] }, dik: 5 }, { op: 'lijn', v: { recht: [[718, 448], [652, 500], [676, 512], [742, 470]] }, dik: 2.8 }] }] }
    ],
    check: ['Mijn eerste lijn is heel zacht', 'Mijn cirkels zijn mooi rond', 'Ik heb ovalen in verschillende richtingen', 'Mijn lijnen van punt naar punt zijn vlot, zonder te beven'],
    aandacht: 'een opwarmblad met lijnen van zacht naar hard, losse cirkels, ovalen in verschillende richtingen, vlotte lijnen van punt naar punt (een vlotte lijn die net mist is beter dan een bevende) en een eenvoudig vogeltje uit een ovaal en een cirkel. Beoordeel schaduw en textuur hier niet streng: geef voor schaduw het verschil tussen zachte en harde lijnen'
  });
})();
