(function () {
  const vak = i => ({ recht: [[110 + i * 156, 120], [266 + i * 156, 120], [266 + i * 156, 270], [110 + i * 156, 270], [110 + i * 156, 120]] });
  const T = [0, .13, .27, .43, .95];
  const BALK = { recht: [[110, 350], [890, 350], [890, 430], [110, 430], [110, 350]] };
  LES({
    id: 'grijstinten', groep: 'schaduw', titel: 'Vijf grijstinten', minuten: 12, niveau: 1,
    leer: 'Je maakt met één potlood vijf verschillende tinten grijs.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'papier'],
    kijk: ['Zoek iets wits in je kamer. Is het overal even wit?', 'Waar is de donkerste plek in de kamer?'],
    zelf: 'Zoek vijf dingen in huis die elk een andere tint grijs hebben. Teken er vijf vakjes voor, van licht naar donker, en maak elk vakje even donker als het echte ding.',
    stappen: [
      { titel: 'Vijf vakjes', doen: 'Teken vijf vakjes naast elkaar.', delen: [
        { zeg: 'Schaduw tekenen begint met grijstinten. Teken vijf vakjes naast elkaar. Een meetlat mag.', doe: T.map((t, i) => ({ op: 'lijn', v: vak(i), dik: 2.2, a: .7 })) }] },
      { titel: 'Van wit naar donker', doen: 'Laat vakje 1 wit. Maak elk volgend vakje een beetje donkerder.', delen: [
        { zeg: 'Het eerste vakje blijft wit. In het tweede leg je één laag zachte streepjes, allemaal in dezelfde richting.', doe: [{ op: 'label', x: 188, y: 300, tekst: '1' }, { op: 'label', x: 344, y: 300, tekst: '2' }, { op: 'toon', v: vak(1), basis: T[1], stap: 6 }] },
        { zeg: 'In het derde vakje leg je twee lagen. De tweede laag gaat een beetje schuin over de eerste.', doe: [{ op: 'label', x: 500, y: 300, tekst: '3' }, { op: 'toon', v: vak(2), basis: T[2], stap: 5.5 }] },
        { zeg: 'Het vierde vakje krijgt drie lagen. Neem gerust je zachte potlood.', doe: [{ op: 'label', x: 656, y: 300, tekst: '4' }, { op: 'toon', v: vak(3), basis: T[3], stap: 5 }] },
        { zeg: 'En het laatste vakje maak je zo donker als je kunt, met nog meer laagjes.', doe: [{ op: 'label', x: 812, y: 300, tekst: '5' }, { op: 'toon', v: vak(4), basis: T[4], stap: 4 }] }] },
      { titel: 'Knijp je ogen dicht', doen: 'Kijk of elk vakje duidelijk donkerder is dan het vorige.', delen: [
        { zeg: 'Hier is een truc van echte kunstenaars. Knijp je ogen half dicht en kijk naar je vakjes. Zie je vijf verschillende tinten? Lijken er twee op elkaar, leg dan op de donkerste nog een laagje.', doe: [] }] },
      { titel: 'Vloeiende overgang', doen: 'Teken een lange balk die van wit naar donker loopt, zonder trapjes.', delen: [
        { zeg: 'Nu wordt het moeilijker. Teken een lange balk.', doe: [{ op: 'lijn', v: BALK, dik: 2.2, a: .7 }] },
        { zeg: 'Laat hem van wit naar donker lopen, zonder dat je een trapje ziet. Begin met een zachte laag over bijna de hele balk.', doe: [{ op: 'toon', v: BALK, basis: 0, vlekken: [[900, 390, 790, 400, 0, .3]], stap: 5.5, hoek: -60 }] },
        { zeg: 'Leg dan telkens een nieuwe laag, die iets verder naar rechts begint.', doe: [{ op: 'toon', v: BALK, basis: 0, vlekken: [[900, 390, 520, 400, 0, .5]], stap: 5, hoek: -60 }, { op: 'toon', v: BALK, basis: 0, vlekken: [[900, 390, 300, 400, 0, .85]], stap: 5, hoek: -52 }] }] },
      { titel: 'Kruisen en krabbelen', doen: 'Probeer drie soorten arcering uit.', delen: [
        { zeg: 'Je kunt een vlak op verschillende manieren vullen. Met streepjes in één richting, dat heet arceren.', doe: Array.from({ length: 16 }, (_, i) => ({ op: 'lijn', v: { recht: [[130 + i * 12, 660], [170 + i * 12, 520]] }, dik: 2.2, a: .8 })) },
        { zeg: 'Met streepjes in twee richtingen, dat heet kruisarceren.', doe: Array.from({ length: 13 }, (_, i) => ({ op: 'lijn', v: { recht: [[420 + i * 12, 660], [460 + i * 12, 520]] }, dik: 2.2, a: .8 })).concat(Array.from({ length: 11 }, (_, i) => ({ op: 'lijn', v: { recht: [[422, 526 + i * 13], [606, 536 + i * 13]] }, dik: 2.2, a: .8 }))) },
        { zeg: 'Of met heel kleine rondjes. Dat is ideaal voor een zachte huid, zoals die van een dolfijn.', doe: [{ op: 'lijn', v: { recht: Array.from({ length: 900 }, (_, i) => { const r = Math.floor(i / 180), u = i % 180; return [705 + (r % 2 ? 180 - u : u) + 11 * Math.cos(i * .75), 535 + r * 27 + 13 * Math.sin(i * .75)]; }) }, dik: 1.8, a: .7, spits: false }] },
        { zeg: 'Knap! Met deze grijstinten kun je straks elk dier rond maken.' }] }
    ],
    check: ['Ik zie vijf verschillende tinten', 'Mijn streepjes liggen dicht bij elkaar', 'Mijn balk loopt vloeiend van wit naar donker'],
    aandacht: 'een oefenblad met vijf vakjes van wit naar donker, een balk met een vloeiende overgang, en drie soorten arcering (strepen, kruisarcering, rondjes). Beoordeel vooral de tinten en overgangen; vorm = netheid van de vakjes'
  });
})();
