(function () {
  const N = 11, X = 500, Y = 590, A0 = 197, A1 = 343, hoek = i => (A0 + (A1 - A0) * i / N) * Math.PI / 180;
  const op = (i, f) => { const h = hoek(i); return [X + 372 * f * Math.cos(h) * (1 + .02 * Math.sin(i)), Y + 470 * f * Math.sin(h) * (1 - .06 * Math.abs(i - N / 2) / N)]; };
  const rib = i => [op(i, .1), op(i + (i - N / 2) * .012, .5), op(i, .965)];
  const golf = i => [op(i, .965), op(i + .2, 1.0), op(i + .5, 1.022), op(i + .8, 1.0), op(i + 1, .965)];
  const RAND = Array.from({ length: N }, (_, i) => golf(i)), idx = [...Array(N).keys()];
  const vak = i => [rib(i), golf(i), rib(i + 1).reverse()];
  const LICH = [rib(0), ...RAND, rib(N).reverse()];
  const O1 = [[466, 566], [388, 570], [372, 618], [392, 652], [470, 650]], O2 = [[534, 566], [612, 570], [628, 618], [608, 652], [530, 650]], VOET = [[470, 650], [500, 662], [530, 650]];
  const OREN = [O1, VOET, O2.slice().reverse()], boog = f => Array.from({ length: N * 2 + 1 }, (_, j) => op(j / 2, f + (j % 2 ? .022 : 0)));
  LES({
    id: 'schelp', groep: 'bloemen', titel: 'Schelp van het strand', minuten: 25, niveau: 2,
    leer: 'Je tekent ribbels die allemaal uit één punt komen.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'papier'],
    kijk: ['Uit welk punt komen alle ribbels?', 'Zijn de ribbels overal even breed?', 'Welke kant van elke ribbel is donker?'],
    zelf: 'Neem een echte schelp, een steen of een dennenappel in je hand. Draai hem rond tot je een mooie kant ziet, zet een lamp ernaast en teken hem groter dan hij is.',
    stappen: [
      { titel: 'De waaier', doen: 'Teken een punt, een middenlijn en een grote waaier.', delen: [
        { zeg: 'Een schelp groeit elk jaar een stukje, vanuit één punt. Dat punt is dus het begin van je tekening.', doe: [{ op: 'hulp', v: { recht: [[500, 80], [500, 680]] } }, { op: 'hulp', v: { ovaal: [500, 590, 14, 14, 0] } }] },
        { zeg: 'Trek er een grote ronde boog rond, zoals een open waaier.', doe: [{ op: 'hulp', v: idx.concat(N).map(i => op(i, 1)) }, { op: 'hulp', v: { recht: [op(0, .05), op(0, 1)] } }, { op: 'hulp', v: { recht: [op(N, .05), op(N, 1)] } }] }] },
      { titel: 'De ribbels verdelen', doen: 'Verdeel de waaier in stukken. Begin in het midden.', delen: [
        { zeg: 'Verdeel nu de waaier. Begin in het midden en werk naar de zijkanten. Alle lijnen gaan terug naar hetzelfde punt.', doe: [5, 6, 4, 7, 3, 8, 2, 9, 1, 10].map(i => ({ op: 'hulp', v: rib(i) })) },
        { zeg: 'Kijk goed: onderaan zijn de stukken heel smal, en bovenaan breed.', doe: [{ op: 'pijl', x: 150, y: 640, naar: [430, 560], tekst: 'smal' }, { op: 'pijl', x: 130, y: 90, naar: [330, 160], tekst: 'breed' }] }] },
      { titel: 'De golvende rand', doen: 'Teken aan elke ribbel een boogje. Teken onderaan twee oortjes.', delen: [
        { zeg: 'Aan het einde van elke ribbel zit een boogje. Samen vormen ze een golvende rand.', doe: RAND.map(v => ({ op: 'lijn', v, kort: true })) },
        { zeg: 'Teken de zijkanten en de ribbels zelf, vlot vanuit het punt naar buiten.', doe: [{ op: 'lijn', v: rib(0) }, { op: 'lijn', v: rib(N) }, ...idx.slice(1).map(i => ({ op: 'lijn', v: rib(i), dik: 2.4, a: .8, kort: true }))] },
        { zeg: 'Onderaan zitten twee oortjes, met een kort recht stukje ertussen. Gom je hulplijnen weg.', doe: [{ op: 'lijn', v: O1, buiten: [LICH] }, { op: 'lijn', v: O2, buiten: [LICH] }, { op: 'lijn', v: VOET }, { op: 'gomhulp' }] }] },
      { titel: 'Elke ribbel is rond', doen: 'Geef elke ribbel één donkere kant.', delen: [
        { zeg: 'Het licht komt van links. Elke ribbel is als een halve buis, dus elke ribbel heeft links licht en rechts schaduw.', doe: [{ op: 'licht', x: 80, y: 110 }, ...idx.map(i => { const m = [.2, .4, .6, .8, .93].map(f => op(i + .84, f)), h = hoek(i + .84) * 180 / Math.PI; return { op: 'toon', v: vak(i), basis: .05 + i * .012, vlekken: m.map(([x, y], j) => [x, y, 120, 8 + j * 6.5, h, .62]), hoek: h, stap: 6 }; })] },
        { zeg: 'Doe dit bij alle ribbels op dezelfde manier. Dat vraagt geduld, maar het effect is prachtig.', doe: [] }] },
      { titel: 'De hele schelp is bol', doen: 'Maak de rechterkant en het onderste deel donkerder.', delen: [
        { zeg: 'De schelp zelf is ook bol. Leg daarom over de rechterkant en onderaan nog een laag.', doe: [{ op: 'toon', v: LICH, basis: 0, vlekken: [[770, 420, 170, 330, 20, .55], [500, 570, 200, 100, 0, .6], [240, 470, 60, 130, -20, .25]], veld: [1, 3, 5.5, 8, 10].map(i => [...op(i, .6), hoek(i) * 180 / Math.PI]), stap: 6 }, { op: 'toon', v: OREN, buiten: [LICH], basis: .22, vlekken: [[440, 600, 60, 30, 0, .6], [590, 610, 70, 50, 0, .6]], hoek: 85, stap: 6 }] },
        { zeg: 'Teken enkele zachte bogen dwars over de ribbels. Dat zijn de groeilijnen, zoals de jaarringen van een boom.', doe: [.36, .58, .76, .88].map((f, i) => ({ op: 'lijn', v: boog(f), dik: 1.9, a: .5, kort: i > 0 })) }] },
      { titel: 'In het zand', doen: 'Geef de schelp een schaduw en strooi er wat zandkorrels rond.', delen: [
        { zeg: 'De schaduw valt naar rechts. Vlak tegen de schelp is ze het donkerst.', doe: [{ op: 'toon', v: { recht: [[380, 640], [640, 600], [860, 420], [930, 480], [820, 640], [640, 710], [440, 690], [380, 640]] }, buiten: [LICH, OREN], basis: 0, vlekken: [[700, 610, 260, 90, -28, .85], [520, 670, 170, 34, 0, .8]], hoek: 5, len: 32 }] },
        { zeg: 'Tik hier en daar met je potlood op je blad. Zo maak je zand. Knap gedaan!', doe: [{ op: 'vacht', v: { recht: [[60, 600], [380, 660], [640, 720], [950, 560], [960, 740], [60, 740], [60, 600]] }, basis: 0, vlekken: [[250, 690, 230, 60, 0, .55], [780, 690, 220, 60, 0, .6]], wild: true, len: 4, dik: 3, stap: 15 }] }] }
    ],
    check: ['Alle ribbels komen uit hetzelfde punt', 'De ribbels worden breder naar de rand', 'Elke ribbel heeft links licht en rechts schaduw', 'De hele schelp lijkt bol'],
    aandacht: 'een waaiervormige sint-jakobsschelp: alle ribbels vertrekken uit één punt onderaan en worden breder naar de golvende rand, elke ribbel links licht en rechts donker, de hele schelp donkerder rechts en onderaan, twee oortjes, dwarse groeilijnen en een schaduw naar rechts in het zand'
  });
})();
