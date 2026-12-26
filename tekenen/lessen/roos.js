(function () {
  const { omk } = VORM;
  // van voor naar achter; elk blad = [zichtbare rand, rest]
  const K = [[446, 236], [452, 312], [500, 352], [552, 312], [560, 236]], KR = { ovaal: [503, 236, 57, 25, 0, 0, 360] }, KN = [K, [[560, 236], [540, 218], [503, 211], [466, 218], [446, 236]]];
  const P1 = [[590, 226], [566, 300], [512, 356], [440, 384], [420, 408], [452, 434], [520, 436], [588, 396], [622, 318], [616, 244], [590, 226]];
  const P2 = [[424, 214], [440, 290], [478, 344], [520, 372], [470, 410], [420, 398], [386, 336], [384, 262], [400, 222], [424, 214]];
  const P3 = [[384, 262], [340, 246], [308, 284], [306, 372], [350, 448], [430, 490], [520, 488], [560, 452], [520, 436], [440, 430], [392, 372], [384, 262]];
  const P4 = [[616, 244], [664, 240], [698, 288], [694, 380], [650, 454], [580, 500], [500, 510], [470, 486], [560, 450], [612, 380], [616, 244]];
  const P5 = [[318, 400], [282, 420], [290, 480], [350, 540], [450, 572], [560, 566], [640, 524], [700, 460], [716, 410], [690, 390], [620, 480], [500, 510], [390, 480], [318, 400]];
  const A1 = [[384, 262], [388, 180], [446, 142], [520, 150], [560, 176], [530, 214], [440, 230], [384, 262]], A2 = [[520, 152], [586, 140], [640, 180], [650, 242], [616, 262], [560, 236], [520, 152]];
  const LA = [[340, 270], [330, 200], [384, 160], [420, 160], [400, 230], [340, 270]];
  const SL = [[488, 570], [486, 660], [500, 748]], SR = [[516, 570], [516, 660], [534, 748]], ST = [SL, omk(SR)];
  const KE = [[[420, 562], [360, 590], [318, 640], [400, 624], [470, 578]], [[580, 562], [640, 584], [690, 630], [606, 622], [530, 578]]];
  const BL = (x, y, h, s) => ['b', 'o', 'n'].map((k) => VORM.zet({ b: [[0, 0], [50, -52], [130, -62], [220, 0]], o: [[220, 0], [130, 54], [50, 46], [0, 0]], n: [[0, 0], [100, -6], [220, 0]] }[k], x, y, h, s));
  const B1 = BL(500, 700, 196, 1), B2 = BL(524, 690, -24, 1.02);
  const LAAG = [KN, P1, P2, P3, P4, P5, A1, A2, LA];
  const DIEP = { ovaal: [502, 340, 178, 190, 0, 0, 360] };
  const v = i => LAAG.slice(0, i);
  const t = (i, vl, h, b) => ({ op: 'toon', v: LAAG[i], buiten: v(i), basis: b === undefined ? .05 : b, vlekken: vl.map(([x, y, a, c, h2, d]) => [x, y, a * .9, c * .9, h2, d * .82]), veld: h, stap: 6 });
  LES({
    id: 'roos', groep: 'bloemen', titel: 'Roos', minuten: 40, niveau: 3,
    leer: 'Je bouwt een roos op van binnen naar buiten, blad per blad.',
    nodig: ['potlood HB', 'zacht potlood 2B of 4B', 'gom', 'papier'],
    kijk: ['Welk blad ligt helemaal vooraan?', 'Welke vorm heeft de hele bloem samen?', 'Waar is het het donkerst: op de randen, of diep tussen de bladeren?'],
    zelf: 'Zet een echte roos, een pioen of een kool voor je. Zoek eerst de grote vorm, dan het hart, en teken dan blad per blad naar buiten. Haast je niet, dit mag een uur duren.',
    stappen: [
      { titel: 'De grote vorm', doen: 'Teken zacht een grote ronde vorm, een klein bekertje in het midden en de steel.', delen: [
        { zeg: 'Een roos lijkt moeilijk, omdat er zoveel bladeren zijn. Maar je tekent ze niet allemaal tegelijk. We gaan van binnen naar buiten.', doe: [{ op: 'hulp', v: { ovaal: [500, 356, 212, 216, 0] } }] },
        { zeg: 'In het midden staat een klein bekertje. Dat is het hart van de roos.', doe: [{ op: 'hulp', v: { ovaal: [503, 238, 58, 26, 0] } }, { op: 'hulp', v: [[445, 240], [456, 320], [500, 352], [550, 320], [561, 240]] }, { op: 'hulp', v: [[500, 572], [500, 660], [518, 746]] }] }] },
      { titel: 'Het hart', doen: 'Teken het bekertje met een krul erin.', delen: [
        { zeg: 'Teken het bekertje, en in de opening een krul die naar binnen draait, zoals een slakkenhuis.', doe: [{ op: 'lijn', v: KR, dik: 2.8 }, { op: 'lijn', v: K, dik: 3 }, { op: 'lijn', v: [[548, 232], [516, 250], [472, 242], [474, 226], [508, 220], [530, 230], [508, 240], [492, 233]], dik: 2.4 }] }] },
      { titel: 'De eerste twee bladeren', doen: 'Teken rechts en links een blad dat het hart omhelst.', delen: [
        { zeg: 'Rond het hart zitten twee bladeren, als twee handen. Eerst het rechtse, dat ligt vooraan.', doe: [{ op: 'lijn', v: P1, buiten: v(1) }] },
        { zeg: 'Dan het linkse. Dat verdwijnt achter het rechtse, dus laat je lijn daar stoppen.', doe: [{ op: 'lijn', v: P2, buiten: v(2) }] }] },
      { titel: 'De buitenste bladeren', doen: 'Teken de grote bladeren links, rechts, onderaan en achteraan.', delen: [
        { zeg: 'Nu de grotere bladeren. Links een breed blad, met een rand die wat naar buiten krult.', doe: [{ op: 'lijn', v: P3, buiten: v(3) }] },
        { zeg: 'Rechts een ander, en maak het niet precies gelijk. Elk blad van een roos is anders.', doe: [{ op: 'lijn', v: P4, buiten: v(4) }] },
        { zeg: 'Onderaan ligt een blad dat helemaal open is gevallen.', doe: [{ op: 'lijn', v: P5, buiten: v(5) }] },
        { zeg: 'Achteraan piepen nog enkele randen boven het hart uit.', doe: [A1, A2, LA].map((q, i) => ({ op: 'lijn', v: q, buiten: v(6 + i), dik: 3 })) }] },
      { titel: 'Steel en bladeren', doen: 'Teken de steel, de kelkblaadjes en twee bladeren met een getande rand.', delen: [
        { zeg: 'Onder de bloem zitten smalle kelkblaadjes. Teken dan de steel en twee bladeren.', doe: [...KE.map(q => ({ op: 'lijn', v: q, buiten: LAAG, dik: 2.8 })), { op: 'lijn', v: SL, buiten: LAAG }, { op: 'lijn', v: SR, buiten: LAAG }, ...[B1, B2].flatMap(b => [{ op: 'lijn', v: b[0], buiten: [ST] }, { op: 'lijn', v: b[1], buiten: [ST] }, { op: 'lijn', v: b[2], dik: 2.2, buiten: [ST] }]), { op: 'gomhulp' }] },
        { zeg: 'Een rozenblad heeft kleine tandjes langs de rand. En vergeet de doornen niet!', doe: [...[B1, B2].flatMap(b => [{ op: 'haren', v: b[0], hoek: 28, len: 9, stap: 13, dik: 3 }, { op: 'haren', v: b[1].slice().reverse(), hoek: -28, len: 9, stap: 13, dik: 3 }]), { op: 'lijn', kort: true, v: { recht: [[486, 618], [470, 612], [486, 632]] }, dik: 2.6 }, { op: 'lijn', kort: true, v: { recht: [[517, 646], [534, 640], [518, 660]] }, dik: 2.6 }] }] },
      { titel: 'De diepe schaduwen', doen: 'Zoek de donkerste plekken: in het hart en waar een blad onder een ander zit.', delen: [
        { zeg: 'Begin met het allerdonkerst: de opening van het hart, en de spleten tussen de bladeren.', doe: [{ op: 'licht', x: 90, y: 90 }, { op: 'toon', v: KR, basis: .35, vlekken: [[506, 230, 44, 18, 0, .7]], hoek: 10, stap: 5 }, { op: 'toon', v: DIEP, buiten: LAAG, basis: .92, hoek: -50, stap: 5 }, t(1, [[540, 370, 80, 40, -40, .8]], [[600, 300, 100], [520, 400, 10]], .06), t(2, [[446, 330, 34, 100, 24, .95], [470, 396, 50, 26, 0, .6]], [[400, 300, 80], [470, 390, 30]], .04), t(3, [[392, 390, 34, 120, 24, .95], [470, 450, 110, 30, 5, .9]], [[330, 340, 80], [450, 460, 10]], .04), t(4, [[620, 380, 40, 140, -18, .95], [560, 470, 90, 34, -26, .9]], [[660, 340, 95], [560, 480, -20]], .08)] },
        { zeg: 'Onder de buitenste bladeren en achter het hart is het ook donker.', doe: [t(5, [[360, 470, 70, 34, 38, .85], [500, 520, 170, 28, 0, .95], [640, 480, 90, 34, -42, .9]], [[330, 470, 50], [500, 540, 4], [660, 470, -48]], .06), t(6, [[440, 226, 90, 40, -10, .95]], [[400, 200, 70], [480, 170, 90], [540, 190, 110]], .1), t(7, [[570, 236, 56, 46, 0, .95]], [[580, 200, 70], [630, 210, 95]], .12), t(8, [[390, 230, 40, 60, 20, .9]], [[370, 210, 70]], .1)] }] },
      { titel: 'Zachte overgangen', doen: 'Maak elk blad bol, en laat de randen licht.', delen: [
        { zeg: 'Leg nu zachte tinten op elk blad. Je streepjes volgen de buiging van het blad. De randen blijven bijna wit, want die krullen naar het licht.', doe: [{ op: 'toon', v: K.concat([[446, 236]]), buiten: [KR], basis: .06, vlekken: [[546, 300, 26, 70, 0, .6], [500, 356, 60, 22, 0, .6]], hoek: 85, stap: 6 }, t(1, [[600, 340, 34, 90, -14, .5]], [[600, 300, 100], [520, 400, 10]], 0), t(3, [[340, 420, 50, 70, -30, .3]], [[330, 340, 80], [450, 460, 10]], 0), t(4, [[680, 360, 40, 120, -10, .6]], [[660, 340, 95], [560, 480, -20]], 0), t(5, [[560, 560, 190, 24, -6, .4]], [[330, 470, 50], [500, 540, 4], [660, 470, -48]], 0)] },
        { zeg: 'De bladeren, de kelk en de steel mogen veel donkerder. Zo springt de bloem naar voren.', doe: [...[B1, B2].flatMap((b, i) => [{ op: 'toon', v: [b[0], omk(b[2])], buiten: [ST, ...LAAG, ...KE], basis: i ? .4 : .62, veld: i ? [[620, 620, -70]] : [[400, 680, 130]], stap: 6 }, { op: 'toon', v: [b[2], b[1]], buiten: [ST, ...LAAG], basis: i ? .72 : .4, veld: i ? [[620, 660, 20]] : [[400, 640, 60]], stap: 6 }]), ...KE.map(q => ({ op: 'toon', v: q, buiten: LAAG, basis: .6, hoek: 40, stap: 5 })), { op: 'toon', v: ST, buiten: LAAG, basis: .35, vlekken: [[510, 580, 40, 60, 0, .8], [522, 670, 12, 120, -4, .6]], hoek: 88, stap: 5 }] },
        { zeg: 'Neem tot slot je gom en maak enkele randen weer helder. Wat een prachtige roos. Hier mag je heel trots op zijn!', doe: [{ op: 'gom', v: P1, buiten: v(1), vlekken: [[604, 270, 18, 60, -10, .8]], hoek: 90, stap: 5 }, { op: 'gom', v: P3, buiten: v(3), vlekken: [[324, 310, 22, 90, 10, .8]], hoek: 90, stap: 5 }, { op: 'gom', v: P5, buiten: v(5), vlekken: [[400, 552, 120, 18, 14, .8]], hoek: 10, stap: 5 }, { op: 'gom', v: P2, buiten: v(2), vlekken: [[396, 290, 14, 70, 6, .8]], hoek: 90, stap: 5 }, { op: 'gom', v: A1, buiten: v(6), vlekken: [[450, 150, 80, 14, -10, .8]], hoek: 0, stap: 5 }, { op: 'gom', v: P4, buiten: v(4), vlekken: [[684, 300, 14, 70, -4, .8]], hoek: 90, stap: 5 }] }] }
    ],
    check: ['Ik werkte van binnen naar buiten', 'Bladeren achteraan stoppen bij het blad ervoor', 'Diep tussen de bladeren is het het donkerst', 'De randen van de bladeren zijn licht'],
    aandacht: 'een open roos: hart met krul in het midden, bladeren die elkaar overlappen van binnen naar buiten en allemaal verschillend zijn, diepste schaduw tussen de bladeren, lichte omgekrulde randen, getande donkere bladeren en een steel met doornen, licht van linksboven'
  });
})();
