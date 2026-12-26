(function () {
  const { zet, omk } = VORM;
  // blad langs de x-as, lengte 100
  const BOVEN = [[0, 0], [12, -15], [36, -27], [64, -22], [86, -9], [100, 0]], ONDER = BOVEN.map(([x, y]) => [x, -y]);
  const G = v => zet(v, 215, 590, -36, 6.3);
  const NERF = [[-14, 3], [0, 0], [30, 1], [65, 1], [100, 0]];
  const T = [10, 23, 36, 49, 61, 72], rand = x => { const i = BOVEN.findIndex(p => p[0] >= x), a = BOVEN[i - 1], b = BOVEN[i]; return -(a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])); };
  const zij = (x, k) => { const e = x + 17, h = rand(e) * .93; return [[x, .5], [x + 7, k * h * .42], [e, k * h]]; };
  const HB = [BOVEN, omk([[0, 0], [30, 1], [65, 1], [100, 0]])], HO = [ONDER, omk([[0, 0], [30, 1], [65, 1], [100, 0]])];
  const HART = [[0, 0], [-14, -16], [-36, -14], [-44, 10], [-30, 40], [0, 72]], HARTR = HART.map(([x, y]) => [-x, y]);
  const EIKB = [[0, 0], [14, -10], [22, -20], [32, -14], [36, -10], [44, -26], [56, -26], [60, -11], [68, -22], [80, -20], [82, -8], [92, -8], [100, 0]], EIKO = EIKB.map(([x, y]) => [x, -y]);
  const GRAS = [[0, 0], [30, -8], [65, -9], [100, 6]], GRASO = [[0, 5], [32, -1], [66, -2], [100, 6]];
  const h = v => zet(v, 235, 130, 14, 1.75), e = v => zet(v, 640, 640, -14, 2.9), g = (v, i) => zet(v, 670 + i * 34, 480 - i * 10, -62 + i * 22, 2.1);
  LES({
    id: 'blad', groep: 'bloemen', titel: 'Blaadjes', minuten: 15, niveau: 1,
    leer: 'Je tekent een groot blad met nerven en schaduw, en daarna drie andere soorten.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'papier', 'een echt blaadje uit de tuin, als je er een vindt'],
    kijk: ['Is het blad het breedst in het midden, of dichter bij de steel?', 'Waar eindigen de nerven: aan de rand of net ervoor?', 'Welke helft is donkerder?'],
    zelf: 'Zoek buiten een echt blaadje en leg het naast je papier. Kijk goed naar de vorm, de rand en de nerven, en teken wat je ziet. Niet wat je denkt dat een blad is!',
    stappen: [
      { titel: 'De middenlijn', doen: 'Teken een zachte, licht gebogen lijn schuin over je blad.', delen: [
        { zeg: 'Bijna elke bloem, struik en boom heeft blaadjes. Wie een blaadje kan tekenen, kan dus al heel veel.', doe: [] },
        { zeg: 'Begin met de middenlijn, schuin over je papier. Maak ze een klein beetje gebogen, want in de natuur is bijna niets kaarsrecht.', doe: [{ op: 'hulp', v: G(NERF) }] },
        { zeg: 'Teken er zacht een lange ovaal rond. Zo weet je hoe breed je blad wordt.', doe: [{ op: 'hulp', v: G({ ovaal: [48, 0, 49, 25, 0] }) }] }] },
      { titel: 'De vorm', doen: 'Teken de twee kanten van het blad, met een spitse punt.', delen: [
        { zeg: 'Start aan de steel, ga bol naar buiten en eindig in een spits puntje.', doe: [{ op: 'lijn', v: G(BOVEN) }] },
        { zeg: 'Doe hetzelfde aan de andere kant. De twee kanten hoeven niet precies gelijk te zijn, dat maakt je blad net echt.', doe: [{ op: 'lijn', v: G(ONDER) }] },
        { zeg: 'Geef het steeltje twee lijntjes naast elkaar en gom je hulplijnen weg.', doe: [{ op: 'lijn', v: G([[-14, 2], [-6, 1], [0, 0]]), dik: 3.4 }, { op: 'lijn', v: G([[-14, 4.4], [-6, 3.2], [2, 1.6]]), dik: 3.4 }, { op: 'gomhulp' }] }] },
      { titel: 'De nerven', doen: 'Teken de hoofdnerf en daarna de zijnerven, twee aan twee.', delen: [
        { zeg: 'De hoofdnerf is dik aan de steel en wordt steeds dunner naar de punt.', doe: [{ op: 'lijn', v: G([[0, 0], [30, 1], [65, 1], [99, 0]]), dik: 6, dun: .3 }] },
        { zeg: 'De zijnerven vertrekken van de hoofdnerf en buigen mee naar de punt. Teken ze zacht, en stop net voor de rand.', doe: T.flatMap(x => [-1, 1].map(k => ({ op: 'lijn', v: G(zij(x, k)), dik: 2.8, dun: .5, a: .75 }))) },
        { zeg: 'Tussen de grote nerven zitten nog heel fijne lijntjes. Zet er hier en daar enkele, niet overal.', doe: [16, 29, 42, 54].flatMap(x => [-1, 1].map(k => ({ op: 'lijn', kort: true, v: G([[x + 6, k * 5], [x + 13, k * 9], [x + 17, k * 14]]), dik: 1.8, a: .45 }))) }] },
      { titel: 'Licht en schaduw', doen: 'Maak één helft donkerder en geef elke nerf een klein schaduwrandje.', delen: [
        { zeg: 'Een blad is langs de hoofdnerf een beetje geplooid. Daarom vangt de ene helft meer licht dan de andere.', doe: [{ op: 'licht', x: 90, y: 330 }, { op: 'toon', v: G(HO), basis: .3, hoek: -75 }] },
        { zeg: 'De bovenste helft blijft licht. Leg daar maar één zachte laag.', doe: [{ op: 'toon', v: G(HB), basis: .1, hoek: -10 }] },
        { zeg: 'Maak het nu bol. Teken net naast elke nerf een donker randje, dat zachter wordt naar buiten toe.', doe: T.flatMap(x => [-1, 1].map(k => { const a = G([[x + 12, k * rand(x + 17) * .42]]); return { op: 'toon', v: G(k < 0 ? HB : HO), basis: 0, vlekken: [[a[0][0], a[0][1], 100, 26, -36 + k * Math.atan2(rand(x + 17), 17) * 57.3, k < 0 ? .3 : .42]], hoek: k < 0 ? -10 : -75, stap: 6 }; })) },
        { zeg: 'Donker het blad ook wat aan langs de hoofdnerf en bij de steel. Zie je hoe het van je papier loskomt?', doe: [{ op: 'toon', v: G(HO), basis: 0, vlekken: [[...G([[40, 3]])[0], 300, 34, -36, .5], [...G([[4, 4]])[0], 90, 60, -36, .5]], hoek: -75 }, { op: 'toon', v: G(HB), basis: 0, vlekken: [[...G([[4, -3]])[0], 80, 50, -36, .4]], hoek: -10 }] }] },
      { titel: 'Andere blaadjes', doen: 'Teken een hartvormig blad, een eikenblad en een bosje gras.', delen: [
        { zeg: 'Niet elk blad heeft dezelfde vorm. Dit blad lijkt op een hart, zoals bij een lindeboom.', doe: [{ op: 'lijn', v: h(HART) }, { op: 'lijn', v: h(HARTR) }, { op: 'lijn', v: h([[2, -30], [0, 0], [2, 34], [0, 70]]), dik: 3, dun: .4 }].concat([12, 28, 44].flatMap(y => [-1, 1].map(k => ({ op: 'lijn', kort: true, v: h([[0, y - 6], [k * 12, y - 10], [k * (34 - y * .4), y - 12]]), dik: 2, a: .6 })))).concat([{ op: 'toon', v: h([HARTR, omk([[0, 0], [2, 34], [0, 72]])]), basis: .28, hoek: -60 }]) },
        { zeg: 'Een eikenblad heeft ronde bochten, alsof er hapjes uit gebeten zijn.', doe: [{ op: 'lijn', v: e(EIKB) }, { op: 'lijn', v: e(EIKO) }, { op: 'lijn', v: e([[-16, 3], [0, 0], [50, 1], [98, 0]]), dik: 3, dun: .4 }].concat([18, 40, 64].flatMap(x => [-1, 1].map(k => ({ op: 'lijn', kort: true, v: e([[x, 0], [x + 8, k * 9], [x + 11, k * 16]]), dik: 2, a: .6 })))).concat([{ op: 'toon', v: e([EIKO, omk([[0, 0], [50, 1], [100, 0]])]), basis: .3, hoek: -60 }]) },
        { zeg: 'En gras is lang en smal. Teken elk sprietje in één vlotte beweging, van onder naar boven. Goed gedaan, nu ben je klaar voor de bloemen!', doe: [0, 1, 2, 3].flatMap(i => [{ op: 'lijn', v: g(GRAS, i), dik: 2.8 }, { op: 'lijn', v: g(GRASO, i), dik: 2.8 }, { op: 'toon', v: g([GRAS, omk(GRASO)], i), basis: .3, hoek: -62 + i * 22, len: 18, stap: 5 }]) }] }
    ],
    check: ['Mijn hoofdnerf wordt dunner naar de punt', 'De zijnerven buigen mee naar de punt', 'Eén helft van mijn blad is donkerder', 'Ik heb drie verschillende soorten blaadjes'],
    aandacht: 'een groot blad met spitse punt, een hoofdnerf die dunner wordt, zijnerven die meebuigen, een lichte en een donkere helft met schaduwrandjes naast de nerven, en daarnaast een hartvormig blad, een eikenblad en grassprieten'
  });
})();
