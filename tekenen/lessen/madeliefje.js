(function () {
  const { zet, omk } = VORM;
  const CX = 385, CY = 270, P = [[52, -9], [96, -21], [150, -20], [176, -7], [178, 5], [152, 20], [96, 19], [52, 9]];
  const plat = v => zet(v, 0, 0, 0, 1, .88);
  const blad = (h, l) => zet(plat(zet({ p: P, dicht: true }, 0, 0, h, l, 1)), CX, CY);
  const N = 10, A = Array.from({ length: N }, (_, i) => blad(-90 + i * 360 / N, 1 + .05 * Math.sin(i * 2.3))), B = Array.from({ length: N }, (_, i) => blad(-72 + i * 360 / N, 1.02 + .05 * Math.cos(i * 1.7)));
  const HART = { ovaal: [CX, CY, 60, 52, 0, 0, 360] };
  const vouw = h => [zet(plat(zet([[66, -4], [110, -6], [160, -3]], 0, 0, h)), CX, CY), zet(plat(zet([[66, 5], [104, 7], [146, 6]], 0, 0, h)), CX, CY)];
  // tweede bloem, van opzij
  const Q = [[0, 0], [40, -12], [92, -15], [118, -3], [94, 12], [40, 11]];
  const zijb = [[-172, 1], [-150, 1.02], [-128, .9], [-104, .8], [-76, .8], [-52, .9], [-30, 1.02], [-8, 1]].map(([h, l]) => zet({ p: Q, dicht: true }, 752, 402, h, l, 1));
  const KELK = [[[712, 396], [718, 424], [752, 440], [786, 424], [792, 396]], [[792, 396], [752, 408], [712, 396]]];
  const ST1 = [[380, 330], [384, 470], [402, 610], [440, 745]], ST1b = [[394, 330], [399, 468], [417, 606], [456, 745]];
  const ST2 = [[746, 436], [742, 540], [700, 660], [640, 745]], ST2b = [[760, 437], [757, 544], [716, 668], [660, 745]];
  const LB = [[430, 742], [360, 690], [280, 610], [200, 590], [150, 620], [170, 670], [250, 700], [350, 722], [430, 742]], LB2 = [[520, 745], [560, 670], [560, 590], [520, 520], [486, 560], [484, 640], [500, 700], [520, 745]];
  LES({
    id: 'madeliefje', groep: 'bloemen', titel: 'Madeliefje', minuten: 20, niveau: 1,
    leer: 'Je leert bloemblaadjes netjes rond een hartje verdelen.',
    nodig: ['potlood HB', 'geel kleurpotlood', 'gom', 'papier'],
    kijk: ['Zijn alle blaadjes even lang?', 'Welke blaadjes zie je helemaal, en welke zitten half verstopt?', 'Hoe ziet dezelfde bloem eruit van opzij?'],
    zelf: 'Zet een echte bloem in een glas, of kies een andere bloem uit de tuin. Draai ze tot je ze schuin ziet. Tel de blaadjes en teken ze zonder deze les.',
    stappen: [
      { titel: 'Twee cirkels', doen: 'Teken zacht een grote en een kleine ovaal, en de twee stelen.', delen: [
        { zeg: 'Een madeliefje groeit overal in het gras. Teken heel zacht een grote cirkel, die een klein beetje platgedrukt is.', doe: [{ op: 'hulp', v: { ovaal: [CX, CY, 180, 158, 0] } }] },
        { zeg: 'In het midden komt een kleine ovaal. Dat wordt het gele hartje.', doe: [{ op: 'hulp', v: { ovaal: [CX, CY, 60, 52, 0] } }] },
        { zeg: 'Teken een gebogen steel, en rechts een tweede bloem die we van opzij zien.', doe: [{ op: 'hulp', v: [[387, 325], [391, 470], [410, 610], [448, 745]] }, { op: 'hulp', v: { ovaal: [752, 372, 122, 78, 0] } }, { op: 'hulp', v: [[753, 436], [750, 542], [708, 664], [650, 745]] }] }] },
      { titel: 'De eerste blaadjes', doen: 'Verdeel tien blaadjes rond het hartje, tot aan de grote cirkel.', delen: [
        { zeg: 'Begin met vier blaadjes: boven, onder, links en rechts ervan. Zo verdeel je ze mooi, net als op een klok.', doe: [{ op: 'lijn', v: HART, dik: 3 }, ...[0, 5, 2, 7].map(i => ({ op: 'lijn', v: A[i], dik: 2.8, buiten: [HART] }))] },
        { zeg: 'Vul de open plaatsen op. Elk blaadje is smal aan het hartje en rond aan het einde.', doe: [1, 3, 4, 6, 8, 9].map(i => ({ op: 'lijn', v: A[i], dik: 2.8, buiten: [HART] })) }] },
      { titel: 'De blaadjes erachter', doen: 'Teken in elke opening nog een blaadje dat erachter zit.', delen: [
        { zeg: 'Tussen de blaadjes piepen er nog andere uit. Teken enkel het stukje dat je ziet, want de rest zit verstopt achter de voorste.', doe: B.map(b => ({ op: 'lijn', v: b, dik: 2.6, buiten: [...A, HART] })) },
        { zeg: 'Gom je hulplijnen weg.', doe: [{ op: 'gomhulp' }] }] },
      { titel: 'De bloem van opzij', doen: 'Teken de tweede bloem, de stelen en de bladeren onderaan.', delen: [
        { zeg: 'Van opzij zie je het hartje bijna niet. De blaadjes gaan open als een waaier, met een groen kommetje eronder.', doe: [{ op: 'lijn', v: KELK[0] }, ...[3, 4, 2, 5, 1, 6, 0, 7].map((i, n, l) => ({ op: 'lijn', v: zijb[i], dik: 2.8, buiten: [KELK, ...l.slice(0, n).map(j => zijb[j])] }))] },
        { zeg: 'Geef elke steel twee lijnen. Buig ze zacht, want een rechte steel lijkt op een stok.', doe: [ST1, ST1b].map(v => ({ op: 'lijn', v, buiten: [...A, ...B, LB, LB2] })).concat([ST2, ST2b].map(v => ({ op: 'lijn', v, buiten: [KELK, LB2] }))) },
        { zeg: 'Onderaan groeien ronde blaadjes in de vorm van een lepel, met een nerf in het midden.', doe: [{ op: 'lijn', v: LB }, { op: 'lijn', v: [[425, 738], [320, 685], [190, 625]], dik: 2.4, dun: .4 }, { op: 'lijn', v: LB2 }, { op: 'lijn', v: [[519, 740], [528, 640], [521, 545]], dik: 2.4, dun: .4 }] }] },
      { titel: 'Het gele hartje', doen: 'Kleur het hartje geel en vul het met kleine stipjes.', delen: [
        { zeg: 'Neem je gele potlood en kleur het hartje.', doe: [{ op: 'toon', v: HART, basis: .8, hoek: -30, kleur: '#e8b21a' }] },
        { zeg: 'Het hartje bestaat uit heel veel kleine bolletjes. Teken er stipjes op met je gewone potlood, dicht bij elkaar aan de rand onderaan en losser bovenaan.', doe: [{ op: 'vacht', wild: true, knip: true, v: HART, basis: .28, vlekken: [[CX + 14, CY + 34, 80, 46, 0, .7]], len: 5, stap: 7, dik: 3 }] }] },
      { titel: 'Zachte schaduw', doen: 'Maak schaduw dicht bij het hartje, op de stelen en op de bladeren.', delen: [
        { zeg: 'De blaadjes zijn wit, dus gebruik maar heel weinig grijs. Teken enkele fijne lijntjes in de lengte van elk blaadje.', doe: Array.from({ length: N }, (_, i) => vouw(-90 + i * 36)).flat().map(v => ({ op: 'lijn', kort: true, v, dik: 1.7, a: .4 })) },
        { zeg: 'De blaadjes die erachter zitten, liggen in de schaduw. Maak die iets donkerder, vooral bij het hartje.', doe: [...B.map(v => ({ op: 'toon', v, buiten: [...A, HART], basis: .12, vlekken: [[CX, CY, 170, 150, 0, .6]], hoek: -50 })), ...A.map(v => ({ op: 'toon', v, buiten: [HART], basis: 0, vlekken: [[CX, CY, 108, 95, 0, .6]], hoek: -50, stap: 6 }))] },
        { zeg: 'Geef ook de andere bloem, de stelen en de bladeren een donkere kant. Het licht komt van linksboven.', doe: [{ op: 'licht', x: 80, y: 80 }, ...[0, 1, 2, 5, 6, 7].map(i => ({ op: 'toon', v: zijb[i], buiten: [zijb[3], zijb[4], KELK], basis: .03, vlekken: [[752, 402, 90, 60, 0, .5]], hoek: -50 })), { op: 'toon', v: KELK, basis: .45, vlekken: [[780, 420, 40, 40, 0, .4]], hoek: 80 }, { op: 'toon', v: [ST1, omk(ST1b)], buiten: [...A, ...B, LB, LB2], basis: .4, hoek: 85, stap: 5 }, { op: 'toon', v: [ST2, omk(ST2b)], buiten: [KELK, LB2], basis: .4, hoek: 100, stap: 5 }, { op: 'toon', v: LB, basis: .22, vlekken: [[330, 712, 200, 40, 20, .5]], hoek: 30 }, { op: 'toon', v: LB2, basis: .22, vlekken: [[552, 640, 34, 130, 0, .5]], hoek: 80 }] },
        { zeg: 'Prachtig! Teken er gerust nog enkele bij, dan heb je een hele weide.' }] }
    ],
    check: ['De blaadjes zijn mooi rond het hartje verdeeld', 'Sommige blaadjes zitten achter andere', 'Mijn stelen zijn een beetje gebogen', 'Bij het hartje is het donkerder'],
    aandacht: 'twee madeliefjes: één van voren met een geel hartje vol stipjes en twee lagen witte blaadjes die gelijk verdeeld zijn en gedeeltelijk achter elkaar zitten, en één van opzij als een waaier met een kommetje; gebogen stelen, lepelvormige bladeren onderaan, weinig grijs op de witte blaadjes en meer schaduw bij het hartje'
  });
})();
