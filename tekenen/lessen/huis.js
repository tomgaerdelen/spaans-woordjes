(function () {
  const { omk, toeval } = VORM, H = 440, X0 = 400, VL = -520, VR = 1500, R = p => ({ recht: p }), Q = p => R([...p, p[0]]);
  const l = (x, y) => [x, y + (H - y) * (X0 - x) / (X0 - VL)], r = (x, y) => [x, y + (H - y) * (x - X0) / (VR - X0)];
  const lw = (a, b, t, o) => Q([l(a, t), l(b, t), l(b, o), l(a, o)]), rw = (a, b, t, o) => Q([r(a, t), r(b, t), r(b, o), r(a, o)]);
  const TOP = 300, BOT = 600, XL = 190, XR = 800;
  const xm = (() => { const [a, b, c, d] = [[X0, TOP], l(XL, BOT), [X0, BOT], l(XL, TOP)], s = (b[1] - a[1]) / (b[0] - a[0]), u = (d[1] - c[1]) / (d[0] - c[0]); return (c[1] - a[1] + s * a[0] - u * c[0]) / (s - u); })();
  const nok = [xm, l(xm, 128)[1]], lijnR = x => [x, nok[1] + (H - nok[1]) * (x - xm) / (VR - xm)], NE = lijnR(716);
  // dak met overstek
  const e = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const DV = e(nok, [X0, TOP], 1.13), DL = e(nok, l(XL, TOP), 1.13), DR = e(NE, r(XR, TOP), 1.13), N0 = [nok[0] - 4, nok[1] - 6], DAK = Q([N0, NE, DR, DV]), RAND1 = R([N0, DL]), RAND2 = R([N0, DV]);
  const MUURL = Q([l(XL, TOP), nok, [X0, TOP], [X0, BOT], l(XL, BOT)]), MUURR = Q([[X0, TOP], r(XR, TOP), r(XR, BOT), [X0, BOT]]);
  const DEUR = rw(560, 632, 392, 600), RR = [rw(446, 524, 384, 500), rw(676, 760, 380, 508)], RL = [lw(330, 256, 380, 498), lw(322, 268, 246, 322)];
  const midR = (a, b, t, o) => [R([r((a + b) / 2, t), r((a + b) / 2, o)]), R([r(a, (t + o) / 2), r(b, (t + o) / 2)])], midL = (a, b, t, o) => [R([l((a + b) / 2, t), l((a + b) / 2, o)]), R([l(a, (t + o) / 2), l(b, (t + o) / 2)])];
  const KRUIS = [...midR(446, 524, 384, 500), ...midR(676, 760, 380, 508), ...midL(330, 256, 380, 498), ...midL(322, 268, 246, 322)];
  const S1 = Q([[560, 138], [600, 142], [600, lijnR(600)[1] + 26], [560, lijnR(560)[1] + 4]]), S2 = Q([[600, 142], [618, 137], [618, lijnR(618)[1] + 4], [600, lijnR(600)[1] + 26]]), SCH = [S1, S2], KAP = Q([[553, 124], [600, 130], [626, 123], [626, 138], [600, 146], [553, 140]]);
  const pan = Array.from({ length: 8 }, (_, i) => { const k = (i + 1) / 9; return R([e(N0, DV, k), e(NE, DR, k)]); });
  const PAD1 = [r(566, 600), [600, 660], [560, 735]], PAD2 = [r(630, 600), [690, 660], [724, 735]], PAD = [PAD1, R([PAD1[2], PAD2[2]]), omk(PAD2)];
  const wolk = (x, y, a, b, n) => Array.from({ length: n * 2 + 1 }, (_, i) => { const h = i * Math.PI / n, k = i % 2 ? 1.07 + .05 * Math.sin(i * 2.3) : .94; return [x + a * k * Math.cos(h), y + b * k * Math.sin(h)]; });
  const KR = wolk(144, 242, 74, 106, 12), STM = R([[112, 330], [116, 612], [146, 612], [140, 330], [112, 330]]);
  const STR = [wolk(484, 594, 62, 34, 9), wolk(776, 590, 68, 32, 9)];
  const HEK = [[40, 690], [500, 716]], hk = (a, b, n) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; return Q([[x - 7, y], [x - 7, y - 58], [x, y - 70], [x + 7, y - 58], [x + 7, y]]); });
  const PL = [...hk([48, 686], [500, 722], 13), ...hk([790, 722], [956, 704], 6)], LAT = [[[36, 652], [512, 690]], [[36, 670], [512, 708]], [[778, 690], [964, 672]], [[778, 708], [964, 690]]];
  LES({
    id: 'huis', groep: 'gebouwen', titel: 'Huis met een tuin', minuten: 35, niveau: 2,
    leer: 'Je tekent een huis op de hoek gezien, zodat je twee muren tegelijk ziet.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'lat', 'papier'],
    kijk: ['Hoeveel muren zie je?', 'Lopen de lijnen van het dak recht, of schuin naar beneden?', 'Welke muur is het lichtst?'],
    zelf: 'Ga schuin voor je eigen huis staan, zodat je twee muren ziet. Teken eerst de hoek die het dichtst bij je is. Hou dan je potlood gestrekt voor je om te meten hoe schuin het dak loopt.',
    stappen: [
      { titel: 'De hoek van het huis', doen: 'Trek een zachte horizon en een rechte lijn voor de dichtste hoek.', delen: [
        { zeg: 'Een huis is een doos met een dak erop. We gaan er schuin voor staan, zodat we twee kanten zien.', doe: [{ op: 'hulp', v: R([[20, H], [980, H]]) }] },
        { zeg: 'Begin met de hoek die het dichtst bij je is. Dat is de langste rechtopstaande lijn van het huis.', doe: [{ op: 'lijn', v: R([[X0, TOP], [X0, BOT]]) }] }] },
      { titel: 'Twee muren', doen: 'Laat de lijnen naar links en naar rechts schuin naar de horizon lopen.', delen: [
        { zeg: 'Vanaf die hoek lopen de muren van je weg. Wat boven de horizon ligt, gaat schuin naar beneden. Wat eronder ligt, gaat schuin omhoog.', doe: [{ op: 'hulp', v: R([l(20, TOP), [X0, TOP], r(980, TOP)]) }, { op: 'hulp', v: R([l(20, BOT), [X0, BOT], r(980, BOT)]) }] },
        { zeg: 'Hier zijn er dus twee verdwijnpunten, ver buiten je blad. Je hoeft ze niet te zien, als je lijnen maar een beetje naar elkaar toe lopen.', doe: [{ op: 'pijl', x: 120, y: 480, naar: [30, 446], tekst: '' }, { op: 'pijl', x: 880, y: 480, naar: [970, 446], tekst: '' }] },
        { zeg: 'Zet links en rechts een rechtopstaande lijn, waar de muur stopt.', doe: [{ op: 'lijn', v: R([l(XL, TOP), l(XL, BOT)]) }, { op: 'lijn', v: R([r(XR, TOP), r(XR, BOT)]) }, { op: 'lijn', v: R([l(XL, BOT), [X0, BOT], r(XR, BOT)]) }] }] },
      { titel: 'Het dak', doen: 'Zoek het midden van de linkermuur met een kruis en zet daarboven de punt.', delen: [
        { zeg: 'Waar komt de punt van het dak? Trek twee schuine lijnen van hoek tot hoek. Waar ze kruisen, is het echte midden van de muur.', doe: [{ op: 'hulp', v: R([[X0, TOP], l(XL, BOT)]) }, { op: 'hulp', v: R([[X0, BOT], l(XL, TOP)]) }, { op: 'hulp', v: R([[xm, 540], nok]) }] },
        { zeg: 'Verbind de punt met de muren. Laat het dak een beetje uitsteken, zoals in het echt.', doe: [{ op: 'lijn', v: RAND1 }, { op: 'lijn', v: RAND2 }] },
        { zeg: 'De nok bovenaan loopt ook naar rechts, een beetje schuin naar beneden.', doe: [{ op: 'lijn', v: R([N0, NE]), buiten: [SCH] }, { op: 'lijn', v: R([NE, DR]) }, { op: 'lijn', v: R([DV, DR]) }, { op: 'gomhulp' }] }] },
      { titel: 'Deur, ramen en schoorsteen', doen: 'Teken de deur en de ramen. Hun boven- en onderkant lopen mee met de muur.', delen: [
        { zeg: 'De deur en de ramen volgen de muur. De zijkanten staan recht, en de boven- en onderkant lopen een beetje schuin mee.', doe: [DEUR, ...RR].map(v => ({ op: 'lijn', v, dik: 2.8 })) },
        { zeg: 'Ook links zitten twee ramen. Omdat we er heel schuin naar kijken, zijn ze smaller.', doe: [...RL.map(v => ({ op: 'lijn', v, dik: 2.8 })), ...KRUIS.map(v => ({ op: 'lijn', v, dik: 2.4, kort: true }))] },
        { zeg: 'Een schoorsteen is gewoon een klein doosje op het dak.', doe: [{ op: 'lijn', v: S1, dik: 2.8, buiten: [KAP] }, { op: 'lijn', v: S2, dik: 2.8, buiten: [KAP] }, { op: 'lijn', v: KAP, dik: 2.8 }] }] },
      { titel: 'De tuin', doen: 'Teken een pad, een hek, struiken en een boom.', delen: [
        { zeg: 'Het pad wordt breder naar je toe, net als een weg die naar de horizon loopt.', doe: [{ op: 'lijn', v: PAD1 }, { op: 'lijn', v: PAD2 }] },
        { zeg: 'Zet struiken tegen de muur en een boom naast het huis. Je weet al hoe dat moet: losse, kriebelige randen.', doe: [...STR.map(v => ({ op: 'lijn', v, dik: 2.4 })), { op: 'lijn', v: KR, dik: 2.4 }, { op: 'lijn', v: R([[112, 346], [116, 612]]), dik: 2.8 }, { op: 'lijn', v: R([[140, 346], [146, 612]]), dik: 2.8 }] },
        { zeg: 'Vooraan komt een hekje, met een opening voor het pad.', doe: [...LAT.map(v => ({ op: 'lijn', v: R(v), dik: 2.2, buiten: PL })), ...PL.map(v => ({ op: 'lijn', v, dik: 2.4, kort: true }))] }] },
      { titel: 'Licht op het huis', doen: 'Hou de linkermuur wit, maak de rechtermuur grijs en het dak donker.', delen: [
        { zeg: 'De zon staat links. De linkermuur blijft dus bijna wit, en de andere muur ligt in de schaduw. Twee vlakken, twee tinten.', doe: [{ op: 'licht', x: 60, y: 70 }, { op: 'toon', v: MUURR, buiten: [...RR, DEUR, ...STR], basis: .34, vlekken: [[600, 326, 330, 30, 7, .45]], hoek: 88, stap: 6 }, { op: 'toon', v: MUURL, buiten: RL, basis: .04, vlekken: [[340, 250, 90, 22, 50, .3], [250, 250, 90, 18, -48, .3]], hoek: 88, stap: 7 }] },
        { zeg: 'Op het dak trek je lijnen die naar rechts mee schuin lopen. Dat zijn de rijen dakpannen.', doe: [{ op: 'toon', v: DAK, buiten: SCH, basis: .5, vlekken: [[440, 200, 120, 80, 40, -.16]], hoek: 52, stap: 6 }, ...pan.map(v => ({ op: 'lijn', v, dik: 2, a: .7, kort: true, buiten: SCH }))] },
        { zeg: 'Ramen zijn overdag van binnen donker. Laat er één klein lichtvlekje in, dan lijken ze van glas.', doe: [...RR, ...RL].map(v => { const p = v.recht; return { op: 'toon', v, buiten: KRUIS.map(k => { const [a, b] = k.recht, h = Math.abs(a[0] - b[0]) < 2; return Q(h ? [[a[0] - 3, a[1]], [a[0] + 3, a[1]], [b[0] + 3, b[1]], [b[0] - 3, b[1]]] : [[a[0], a[1] - 3], [b[0], b[1] - 3], [b[0], b[1] + 3], [a[0], a[1] + 3]]); }), basis: .8, vlekken: [[Math.min(p[0][0], p[1][0]) + 12, p[0][1] + 18, 34, 26, -40, -.6]], hoek: -50, stap: 5, len: 14 }; }).concat([{ op: 'toon', v: DEUR, basis: .6, hoek: 88, stap: 5 }, { op: 'toon', v: S1, basis: .2, hoek: 88, stap: 5 }, { op: 'toon', v: S2, basis: .75, hoek: 88, stap: 5 }]) }] },
      { titel: 'De tuin afwerken', doen: 'Geef de struiken en de boom schaduw, en zet er gras en bloemen bij.', delen: [
        { zeg: 'De struiken en de boom zijn bollen, dus rechts en onderaan zijn ze donker. Krabbel los.', doe: [...STR.map((v, i) => ({ op: 'toon', v, basis: .3, vlekken: [[i ? 800 : 510, 612, 110, 44, 0, .65]], wild: true, len: 11, stap: 6 })), { op: 'toon', v: KR, basis: .22, vlekken: [[180, 290, 100, 100, 0, .7], [90, 190, 60, 60, 0, -.2]], wild: true, len: 13, stap: 6 }, { op: 'toon', v: STM, buiten: [KR], basis: .35, vlekken: [[140, 480, 16, 170, 0, .5], [128, 350, 30, 50, 0, .6]], hoek: 88, stap: 5 }] },
        { zeg: 'Leg wat schaduw op het gras aan de rechterkant van het huis, en zet hier en daar bloemen en sprietjes. Welkom thuis!', doe: [{ op: 'toon', v: R([[130, 604], [980, 540], [980, 740], [20, 740], [20, 620], [130, 604]]), buiten: [MUURL, MUURR, PAD, STM, ...STR, ...PL], basis: .06, vlekken: [[880, 590, 170, 36, 3, .75], [460, 626, 110, 18, 3, .5], [210, 622, 110, 16, 0, .5]], hoek: 3, len: 30, stap: 8 }, { op: 'haren', v: [[240, 650], [360, 640], [520, 668]], hoek: -84, len: 16, stap: 11, dik: 2.4 }, { op: 'haren', v: [[740, 670], [860, 640], [960, 650]], hoek: -84, len: 16, stap: 11, dik: 2.4 }, ...[[300, 640], [340, 654], [392, 640], [450, 660], [790, 652], [850, 664], [910, 640]].flatMap(([x, y]) => [{ op: 'lijn', kort: true, v: [[x, y], [x + 2, y - 20]], dik: 2.2 }, { op: 'lijn', kort: true, v: { ovaal: [x + 2, y - 25, 5.500, 5.500, 0, 0, 360] }, dik: 2.4 }])] }] }
    ],
    check: ['De rechtopstaande lijnen staan echt recht', 'De lijnen van het dak lopen schuin naar de horizon', 'De punt van het dak staat boven het midden van de muur', 'De twee muren hebben een andere tint'],
    aandacht: 'een huis op de hoek gezien in perspectief: rechtopstaande lijnen recht, dakrand en muren lopen schuin naar de horizon, dakpunt boven het midden van de zijmuur, deur en ramen die meelopen met de muur, lichte linkermuur, grijze rechtermuur, donker dak, en een tuin met pad dat breder wordt, hek, struiken en boom'
  });
})();
