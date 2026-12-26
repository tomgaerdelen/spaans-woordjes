(function () {
  const vlak = (x, y, b, h) => ({ recht: [[x, y], [x + b, y], [x + b, y + h], [x, y + h], [x, y]] });
  const EI = { ovaal: [640, 540, 128, 98, -14, 0, 360] };
  const ROND = { ovaal: [640, 540, 128, 98, -14] };
  LES({
    id: 'houtskool', groep: 'houtskool', titel: 'Werken met houtskool', minuten: 20, niveau: 1, materiaal: 'houtskool',
    leer: 'Je leert breed tekenen, uitvegen met je vinger en licht terughalen met je gom.',
    nodig: ['houtskoolpotlood', 'kneedgom of zachte gom', 'stevig papier', 'een kladblaadje voor onder je hand'],
    kijk: ['Welke streken zijn smal, en welke breed?', 'Waar is er geveegd?', 'Waar is er licht weggegomd?'],
    zelf: 'Maak een heel blad grijs met houtskool en je vinger. Teken er dan met je gom een maan, wolken of een landschap in.',
    stappen: [
      { titel: 'Smal en breed', doen: 'Teken drie smalle lijnen en drie brede banen.', delen: [
        { zeg: 'Houtskool is donkerder en zachter dan een gewoon potlood. Het geeft ook af, dus leg een kladblaadje onder je hand.', doe: [] },
        { zeg: 'Met de punt teken je smalle lijnen. Druk eerst zacht, en dan steeds harder.', doe: [{ op: 'lijn', kool: true, v: [[80, 90], [200, 74], [330, 98], [450, 80]], dik: 4, a: .5 }, { op: 'lijn', kool: true, v: [[80, 140], [200, 124], [330, 148], [450, 130]], dik: 6, a: .8 }, { op: 'lijn', kool: true, v: [[80, 194], [200, 178], [330, 202], [450, 184]], dik: 9 }] },
        { zeg: 'Hou je potlood nu bijna plat, en teken met de zijkant. Zo krijg je brede banen waarin je het papier nog ziet.', doe: [{ op: 'toon', kool: true, v: vlak(550, 62, 370, 34), basis: .3, hoek: 0 }, { op: 'toon', kool: true, v: vlak(550, 112, 370, 34), basis: .55, hoek: 0 }, { op: 'toon', kool: true, v: vlak(550, 162, 370, 38), basis: .95, hoek: 0 }] }] },
      { titel: 'Uitvegen', doen: 'Kleur twee vakken. Veeg het tweede vak zacht uit met je vinger.', delen: [
        { zeg: 'Teken twee vakken, en maak ze allebei links donker en rechts licht.', doe: [{ op: 'toon', kool: true, v: vlak(80, 260, 390, 130), basis: .1, vlekken: [[80, 325, 330, 400, 0, .95]], hoek: -60 }, { op: 'toon', kool: true, v: vlak(530, 260, 390, 130), basis: .1, vlekken: [[530, 325, 330, 400, 0, .95]], hoek: -60 }] },
        { zeg: 'Veeg met je vinger zachtjes over het tweede vak, van licht naar donker. De korrels verdwijnen en het grijs wordt zo zacht als rook.', doe: [{ op: 'veeg', v: vlak(518, 250, 414, 150), hoek: 180, a: .5, om: true }, { op: 'veeg', v: vlak(518, 250, 414, 150), hoek: 170, a: .4, om: true }] },
        { zeg: 'Maak je vinger daarna schoon, want anders komen er vlekken op je blad. Stof blaas je weg, dat veeg je nooit weg met je hand.', doe: [] }] },
      { titel: 'Tekenen met je gom', doen: 'Maak een donker vak en gom er een maan en sterren uit.', delen: [
        { zeg: 'Nu komt het leukste. Maak een vak helemaal donker en veeg het uit.', doe: [{ op: 'toon', kool: true, v: vlak(80, 440, 310, 240), basis: .85, hoek: -50 }, { op: 'veeg', v: vlak(68, 428, 334, 264), hoek: 130, a: .5 }] },
        { zeg: 'Kneed je gom tot een puntje. Duw en veeg er licht mee uit het donker, bijvoorbeeld een maan.', doe: [{ op: 'gom', v: [{ ovaal: [250, 540, 66, 66, 0, -120, 120] }, { ovaal: [215, 540, 60, 60, 0, 108, -108] }], basis: 1, stap: 5, len: 16, dik: 7, hoek: 80 }] },
        { zeg: 'Met een heel spits puntje maak je kleine sterren. Zo teken je met licht in plaats van met donker.', doe: [[130, 490, 9], [160, 610, 7], [340, 480, 8], [345, 630, 9], [120, 560, 5], [262, 646, 6]].map(([x, y, r]) => ({ op: 'gom', v: { ovaal: [x, y, r, r, 0] }, basis: 1, stap: 3, len: 8, dik: 5 })) }] },
      { titel: 'Een ei van houtskool', doen: 'Teken een ei met een lichte kant, een donkere kant en een schaduw op de tafel.', delen: [
        { zeg: 'We gebruiken alles samen voor een ei. Teken de vorm zacht. Het licht komt van linksboven.', doe: [{ op: 'licht', x: 455, y: 452 }, { op: 'lijn', kool: true, v: ROND, dik: 3.5, a: .45 }] },
        { zeg: 'Maak de kant rechtsonder donker, met de zijkant van je potlood. Leg ook een schaduw op de tafel.', doe: [{ op: 'toon', kool: true, v: EI, basis: .05, vlekken: [[740, 600, 220, 150, -30, 1]], hoek: -40, len: 40 }, { op: 'toon', kool: true, v: { ovaal: [735, 624, 180, 32, 3] }, buiten: [EI], basis: .12, vlekken: [[705, 624, 160, 34, 3, .95]], hoek: 4, len: 50 }] },
        { zeg: 'Veeg het ei rond uit. Volg met je vinger de bolle vorm.', doe: [{ op: 'veeg', v: EI, veld: [[560, 500, -70], [640, 455, -10], [730, 520, 60], [660, 620, 170]], dik: 30, len: 44, a: .45 }, { op: 'veeg', v: { ovaal: [740, 624, 200, 40, 3] }, buiten: [EI], hoek: 4, a: .4, dik: 24 }] },
        { zeg: 'Gom linksboven een glanzend plekje open, en maak de rand onderaan nog iets donkerder. Knap, je kunt nu met houtskool werken!', doe: [{ op: 'gom', v: EI, vlekken: [[592, 496, 60, 40, -30, 1]], stap: 5, len: 16, dik: 6 }, { op: 'lijn', kool: true, v: { ovaal: [640, 540, 128, 98, -14, 40, 130] }, dik: 7, a: .85 }] }] }
    ],
    check: ['Ik heb smalle en brede strepen', 'Mijn uitgeveegde vak heeft geen korrels meer', 'De maan en sterren zijn licht in het donker', 'Mijn ei heeft een lichte en een donkere kant'],
    aandacht: 'een oefenblad met houtskool: smalle en brede strepen, een vak met korrel naast een uitgeveegd vak met zachte overgang, een donker vak met een uitgegomde maan en sterren, en een ei met lichte kant, donkere kant en slagschaduw. Beoordeel vooral overgangen en het verschil tussen licht en donker; vorm = de vorm van het ei; textuur = verschil tussen korrelig en uitgeveegd'
  });
})();
