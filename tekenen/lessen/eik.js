(function () {
  const { toeval, omk } = VORM;
  function wolk(x, y, a, b, z) { const r = toeval(z), n = 11, p = []; for (let i = 0; i < n; i++) { const h = i * 2 * Math.PI / n, h2 = h + Math.PI / n, k = .95 + r() * .12; p.push([x + a * k * Math.cos(h), y + b * k * Math.sin(h)], [x + a * (k + .1) * Math.cos(h2 - .12), y + b * (k + .1) * Math.sin(h2 - .12)]); if (i % 2) p.push([x + a * (k - .04) * Math.cos(h2 + .2), y + b * (k - .04) * Math.sin(h2 + .2)]); } p.push(p[0]); return p; }
  // van voor naar achter: x, y, breedte, hoogte
  const M = [[430, 330, 128, 84], [640, 316, 118, 82], [264, 320, 110, 76], [540, 216, 138, 88], [346, 204, 124, 80], [774, 330, 86, 62], [690, 196, 98, 66], [470, 118, 110, 62]];
  const W = M.map((m, i) => wolk(...m, 11 + i * 5)), v = i => W.slice(0, i);
  const SL = [[452, 380], [458, 480], [444, 570], [402, 634], [350, 656]], SR = [[548, 380], [540, 480], [560, 570], [606, 630], [664, 652]], VO = [[350, 656], [420, 650], [500, 668], [580, 650], [664, 652]], ST = [SL, VO, omk(SR)];
  const TL = [[[466, 440], [420, 400], [350, 366]], [[350, 384], [410, 420], [462, 480]]], TR = [[[536, 440], [590, 404], [660, 370]], [[664, 388], [600, 430], [540, 484]]];
  const schors = Array.from({ length: 15 }, (_, i) => { const r = toeval(90 + i), x = 462 + i * 5.6, k = (i - 7) / 7; return [[x + r() * 4, 400 + r() * 60], [x + k * 6 + (r() - .5) * 10, 500 + r() * 30], [x + k * 34 + (r() - .5) * 8, 590 + r() * 44]]; });
  const licht = m => ({ basis: .2, vlekken: [[m[0] - m[2] * .35, m[1] - m[3] * .45, m[2] * .9, m[3] * .8, 0, -.2], [m[0] + m[2] * .4, m[1] + m[3] * .6, m[2] * 1.05, m[3] * .85, 10, .78]] });
  LES({
    id: 'eik', groep: 'landschap', titel: 'Oude eik', minuten: 35, niveau: 3,
    leer: 'Je tekent een grote boom als bollen met licht en schaduw, niet blaadje per blaadje.',
    nodig: ['potlood HB', 'zacht potlood 2B of 4B', 'gom', 'papier'],
    kijk: ['Knijp je ogen half dicht. Hoeveel groepen bladeren zie je?', 'Welke kant van elke groep is donker?', 'Hoeveel keer past de stam in de breedte van de kroon?'],
    zelf: 'Ga buiten voor een grote boom staan, of kijk door het raam. Knijp je ogen half dicht, teken eerst de grote vorm van de kroon, dan de groepen, en pas op het einde enkele blaadjes.',
    stappen: [
      { titel: 'De grote vorm', doen: 'Teken zacht een brede kroon en een korte, dikke stam.', delen: [
        { zeg: 'Een eik heeft duizenden bladeren. Als je die allemaal tekent, ben je morgen nog bezig. Kijk daarom eerst naar de grote vorm.', doe: [{ op: 'hulp', v: [[150, 330], [190, 210], [340, 100], [500, 56], [680, 110], [830, 230], [870, 340], [720, 400], [500, 420], [280, 400], [150, 330]] }] },
        { zeg: 'Een oude eik is breder dan hij hoog is. De stam is kort en heel dik.', doe: [{ op: 'hulp', v: SL }, { op: 'hulp', v: SR }] }] },
      { titel: 'De kroon in groepen', doen: 'Verdeel de kroon in zeven of acht losse bollen.', delen: [
        { zeg: 'Knijp je ogen half dicht als je naar een boom kijkt. Dan zie je geen blaadjes meer, maar groepen. Teken die als losse bollen, van voor naar achter.', doe: W.slice(0, 4).map((q, i) => ({ op: 'hulp', v: { ovaal: [...M[i], 0] } })) },
        { zeg: 'Maak ze verschillend van grootte. Laat hier en daar een gaatje waar je de lucht ziet.', doe: W.slice(4).map((q, i) => ({ op: 'hulp', v: { ovaal: [...M[i + 4], 0] } })) }] },
      { titel: 'De rand van de bladeren', doen: 'Teken rond elke bol een losse, kriebelige rand.', delen: [
        { zeg: 'Geef elke groep een losse, kriebelige rand. Niet te netjes, en geen wolkjes die allemaal gelijk zijn.', doe: W.map((q, i) => ({ op: 'lijn', v: q, dik: 2.3, a: .75, buiten: v(i), kort: i > 3 })) }] },
      { titel: 'Stam en takken', doen: 'Teken de dikke stam met wortels, en takken die in het blad verdwijnen.', delen: [
        { zeg: 'Teken de stam met zijn wortels. Twee dikke takken verdwijnen tussen de bladeren.', doe: [...[...TL, ...TR].map(q => ({ op: 'lijn', v: q, buiten: W, dik: 3 })), { op: 'lijn', v: SL, buiten: W }, { op: 'lijn', v: SR, buiten: W }, { op: 'gomhulp' }] },
        { zeg: 'De schors heeft diepe groeven. Trek lange, bibberende lijnen van boven naar de wortels.', doe: schors.map(q => ({ op: 'lijn', kort: true, v: q, buiten: W, dik: 2.4, a: .7 })) }] },
      { titel: 'Licht en donker per groep', doen: 'Krabbel elke groep onderaan rechts donker. Laat de bovenkant licht.', delen: [
        { zeg: 'De zon staat linksboven. Elke groep is een bol, zoals je al geleerd hebt: bovenaan licht, onderaan rechts donker. Krabbel los, in alle richtingen.', doe: [{ op: 'licht', x: 80, y: 80 }, ...[0, 1, 2].map(i => ({ op: 'toon', v: W[i], buiten: v(i), ...licht(M[i]), wild: true, len: 15, stap: 7 }))] },
        { zeg: 'Doe hetzelfde bij de groepen erachter. Waar een groep achter een andere verdwijnt, wordt het nog donkerder.', doe: [3, 4, 5, 6, 7].map(i => ({ op: 'toon', v: W[i], buiten: v(i), ...licht(M[i]), wild: true, len: 15, stap: 7 })) }] },
      { titel: 'De stam wordt rond', doen: 'Maak de stam donker onder de bladeren en aan de rechterkant.', delen: [
        { zeg: 'Onder de kroon valt een diepe schaduw op de stam. Links onderaan blijft de stam wat lichter.', doe: [{ op: 'toon', v: ST, buiten: W, basis: .24, vlekken: [[500, 400, 120, 90, 0, .8], [560, 540, 56, 180, 0, .7], [620, 640, 80, 30, 0, .6]], hoek: 84, stap: 6 }, ...[[TL[0], TL[1]], [TR[0], TR[1]]].map(q => ({ op: 'toon', v: q, buiten: [...W, ST], basis: .85, hoek: 20, stap: 5 }))] }] },
      { titel: 'Enkele blaadjes en de grond', doen: 'Zet losse blaadjes aan de randen en een schaduw op het gras.', delen: [
        { zeg: 'Nu pas tekenen we enkele echte blaadjes, alleen aan de randen. Je hoofd vult de rest zelf in!', doe: W.map((q, i) => ({ op: 'haren', v: q, buiten: v(i), hoek: -70, len: 9, stap: 15, dik: 4.5, a: .8 })) },
        { zeg: 'De boom werpt een brede schaduw op het gras, naar rechts. Zet er wat sprietjes in, en je oude eik is af. Prachtig!', doe: [{ op: 'toon', v: { recht: [[90, 630], [960, 630], [960, 735], [90, 735], [90, 630]] }, buiten: [ST], basis: 0, vlekken: [[620, 678, 330, 32, 1, .9], [420, 676, 150, 20, 0, .5]], hoek: 3, len: 34 }, { op: 'haren', v: [[110, 680], [300, 664], [420, 676], [520, 690], [660, 700], [940, 672]], hoek: -84, len: 17, stap: 10, dik: 2.4 }] }] }
    ],
    check: ['De kroon bestaat uit losse groepen', 'Elke groep is bovenaan licht en onderaan donker', 'De stam is kort en dik, met wortels', 'Ik tekende alleen aan de rand blaadjes'],
    aandacht: 'een oude brede eik: kroon opgebouwd uit zeven of acht groepen loof, elke groep als een bol met licht linksboven en donker rechtsonder, losse krabbels in plaats van losse blaadjes, korte dikke stam met wortels en schorsgroeven, diepe schaduw onder de kroon en een schaduw op het gras naar rechts'
  });
})();
