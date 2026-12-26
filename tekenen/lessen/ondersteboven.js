(function () {
  const { zet } = VORM;
  const D = {
    nekL: [[300, 165], [322, 124], [372, 112], [410, 150], [404, 220], [376, 290], [374, 356], [420, 408]],
    buik: [[300, 192], [342, 184], [356, 218], [332, 290], [318, 380], [344, 474], [430, 544], [560, 566], [690, 534], [770, 450], [806, 356]],
    rug: [[420, 408], [500, 372], [600, 356], [700, 352], [806, 326], [806, 356]],
    bek: [[300, 165], [264, 184], [242, 204], [270, 208], [300, 192]], bek2: [[246, 202], [274, 192], [300, 184]],
    vl: [[438, 432], [470, 402], [560, 400], [670, 392], [772, 352], [730, 436], [640, 492], [540, 506], [468, 484], [438, 432]],
    v1: [[540, 446], [640, 440], [738, 400]], v2: [[520, 474], [620, 470], [706, 446]],
    w: [[[180, 560], [260, 552], [340, 560]], [[230, 596], [380, 586], [560, 600], [760, 588]], [[700, 556], [800, 548], [880, 556]]]
  };
  const om = v => zet(v, 1050, 700, 180, 1);
  const OOG = { ovaal: [328, 154, 3, 3, 0, 0, 720] };
  const alles = (t, k) => [['nekL', 3.2], ['buik', 3.2], ['rug', 3.2], ['bek', 2.8], ['bek2', 2.2], ['vl', 2.8], ['v1', 2.2], ['v2', 2.2]].map(([n, d]) => ({ op: 'lijn', v: t(D[n]), dik: d * k })).concat([{ op: 'lijn', v: t(OOG), dik: 6 * k }], D.w.map(v => ({ op: 'lijn', v: t(v), dik: 2 * k, a: .6 })));
  LES({
    id: 'ondersteboven', groep: 'kijken', titel: 'Ondersteboven', minuten: 15, niveau: 1, beeld: 2,
    leer: 'Je tekent een dier op zijn kop. Zo kijk je echt naar de lijnen.',
    nodig: ['potlood HB', 'gom', 'papier'],
    kijk: ['Welk dier is dit? Niet verklappen! Kijk enkel naar de lijnen.', 'Welke lijnen zijn rond, en welke bijna recht?', 'Waar raakt een lijn een andere lijn?'],
    zelf: 'Zoek een prent in een boek of strip, en leg die ondersteboven voor je. Teken ze zo na, van boven naar onder. Draai je blad pas om als alles af is.',
    stappen: [
      { titel: 'Lijn na lijn', doen: 'Teken de eerste lijnen na. Draai je blad of je tablet niet om!', delen: [
        { zeg: 'Deze oefening lijkt gek, maar ze werkt echt. We tekenen iets dat op zijn kop staat. Je hoofd weet dan niet wat het is, en je ogen moeten het werk doen.', doe: [] },
        { zeg: 'Begin met de lange boog bovenaan. Waar begint hij? Hoe ver van de rand van je blad?', doe: [{ op: 'lijn', v: om(D.buik), dik: 3.2 }] },
        { zeg: 'Dan de lijn aan de rechterkant. Kijk hoe breed de ruimte tussen de twee lijnen is. Die ruimte is overal anders.', doe: [{ op: 'lijn', v: om(D.nekL), dik: 3.2 }] },
        { zeg: 'De derde lijn sluit de grote vorm.', doe: [{ op: 'lijn', v: om(D.rug), dik: 3.2 }] }] },
      { titel: 'De kleine lijnen', doen: 'Teken de kleine lijnen. Vergelijk telkens met wat er al staat.', delen: [
        { zeg: 'In de grote vorm zit nog een vorm, met een spitse punt aan de linkerkant. Hoe ver blijft ze van de rand?', doe: [{ op: 'lijn', v: om(D.vl), dik: 2.8 }, { op: 'lijn', v: om(D.v1), dik: 2.2 }, { op: 'lijn', v: om(D.v2), dik: 2.2 }] },
        { zeg: 'Rechts onderaan staat een klein driehoekje, met een lijntje erdoor en een stip ernaast.', doe: [{ op: 'lijn', v: om(D.bek), dik: 2.8 }, { op: 'lijn', v: om(D.bek2), dik: 2.2 }, { op: 'lijn', v: om(OOG), dik: 6 }] },
        { zeg: 'Bovenaan nog enkele zachte, golvende lijntjes.', doe: D.w.map(v => ({ op: 'lijn', v: om(v), dik: 2, a: .6 })) }] },
      { titel: 'Draai maar om', schoon: true, doen: 'Draai je blad om. Wat zie je?', delen: [
        { zeg: 'Draai je blad nu om. Verrassing, het is een zwaan!', doe: alles(v => v, 1) },
        { zeg: 'Staat ze er beter op dan je dacht? Dat komt omdat je tekende wat je zag, en niet wat je dacht. Probeer zo te kijken bij elke tekening, ook als die gewoon rechtop staat.', doe: [] }] }
    ],
    check: ['Ik draaide mijn blad pas op het einde om', 'Ik vergeleek de ruimtes tussen de lijnen', 'De zwaan is herkenbaar'],
    aandacht: 'een zwaan op het water in lijnen, die ondersteboven nagetekend werd om goed te leren kijken. De foto kan ondersteboven staan. Beoordeel verhoudingen en verloop van de lijnen; schaduw is hier niet gevraagd: geef daarvoor de score van vorm'
  });
})();
