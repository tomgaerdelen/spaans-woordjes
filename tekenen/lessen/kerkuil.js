(function () {
  const sp = p => p.map(([x, y]) => [1000 - x, y]).reverse();
  // linkerhelft, rechts gespiegeld
  const KOPL = [[500, 92], [420, 104], [352, 150], [312, 222], [304, 300], [322, 376], [352, 436]];
  const HARTL = [[500, 204], [478, 172], [434, 158], [388, 176], [356, 224], [348, 290], [364, 358], [404, 418], [456, 460], [500, 480]];
  const HART = [HARTL, sp(HARTL)];
  const SCHL = [[352, 436], [300, 474], [256, 540], [232, 630], [226, 750]];
  const BORSTL = [[372, 452], [356, 540], [352, 640], [366, 750]];
  const rug = p => p.slice().reverse();
  const OMTREK = [rug(SCHL), rug(KOPL), sp(rug(KOPL)), sp(rug(SCHL))];
  const VLL = [SCHL, { recht: [[226, 750], [366, 750]] }, BORSTL.slice().reverse()], VLR = [BORSTL, { recht: [[366, 750], [226, 750]] }, SCHL.slice().reverse()].map(v => Array.isArray(v) ? v.map(([x, y]) => [1000 - x, y]) : { recht: v.recht.map(([x, y]) => [1000 - x, y]) });
  const BORST = [BORSTL, { recht: [[366, 750], [634, 750]] }, sp(BORSTL), { recht: [[628, 452], [500, 480], [372, 452]] }];
  const OOGL = { ovaal: [432, 300, 27, 33, 24, 0, 360] }, OOGR = { ovaal: [568, 300, 27, 33, -24, 0, 360] };
  const SNAVEL = [[[494, 372], [484, 396], [488, 426], [500, 456]], [[500, 456], [512, 426], [516, 396], [506, 372]]];
  const RUIM = { recht: [[24, 24], [976, 24], [976, 750], [24, 750], [24, 24]] };
  const BLAD = { recht: [[40, 40], [960, 40], [960, 750], [40, 750], [40, 40]] };
  const stip = [[404, 520], [452, 548], [420, 590], [470, 622], [398, 650], [446, 690], [548, 530], [592, 556], [560, 600], [606, 634], [536, 664], [584, 700], [500, 580], [506, 716], [516, 508]];
  const kruinVeld = [[500, 110, -90], [380, 160, -140], [620, 160, -40], [320, 300, 170], [680, 300, 10], [350, 430, 130], [650, 430, 50]];
  LES({
    id: 'kerkuil', groep: 'houtskool', titel: 'Kerkuil', minuten: 35, niveau: 3, materiaal: 'houtskool',
    leer: 'Je tekent een witte uil in de nacht. Het donker maak je met houtskool, het licht met je gom.',
    nodig: ['houtskoolpotlood', 'kneedgom of zachte gom', 'stevig papier', 'een kladblaadje voor onder je hand'],
    kijk: ['Welke vorm heeft het gezicht?', 'Waar is de uil bijna wit, en waar heel donker?', 'Zie je echt lijnen, of vooral vlekken?'],
    zelf: 'Teken een ander dier van de nacht in houtskool: een vleermuis, een egel of een vos. Begin met de donkere vlekken, en teken het licht met je gom.',
    stappen: [
      { titel: 'De grote vormen', doen: 'Teken heel zacht de kop, de schouders en het hart.', delen: [
        { zeg: 'Een kerkuil heeft een wit gezicht in de vorm van een hart. Begin heel zacht met een grote, ronde kop.', doe: [{ op: 'hulp', v: { ovaal: [500, 285, 194, 192, 0] } }] },
        { zeg: 'Teken een lijn door het midden en een lijn dwars door de kop. Daar komen straks de snavel en de ogen.', doe: [{ op: 'hulp', v: { recht: [[500, 80], [500, 500]] } }, { op: 'hulp', v: { recht: [[300, 300], [700, 300]] } }] },
        { zeg: 'Laat de schouders langs twee kanten naar beneden lopen. Een uil heeft bijna geen nek.', doe: [{ op: 'hulp', v: SCHL }, { op: 'hulp', v: SCHL.map(([x, y]) => [1000 - x, y]) }] },
        { zeg: 'Teken dan het hart. Bovenaan in het midden zit een kuiltje, en onderaan loopt het rond toe.', doe: [{ op: 'hulp', v: HARTL }, { op: 'hulp', v: HARTL.map(([x, y]) => [1000 - x, y]) }] }] },
      { titel: 'Ogen en snavel', doen: 'Teken twee schuine ogen en een lange, smalle snavel.', delen: [
        { zeg: 'De ogen staan op de dwarse lijn, ongeveer twee ogen uit elkaar. Maak ze een beetje schuin, als twee amandelen.', doe: [{ op: 'lijn', kool: true, v: OOGL, dik: 4 }, { op: 'lijn', kool: true, v: OOGR, dik: 4 }] },
        { zeg: 'De snavel is lang en smal, en zit voor een groot deel onder de veertjes. Enkel de punt steekt uit.', doe: [{ op: 'lijn', kool: true, v: SNAVEL[0], dik: 3.5, a: .8 }, { op: 'lijn', kool: true, v: SNAVEL[1], dik: 3.5, a: .8 }] },
        { zeg: 'Maak de ogen heel donker, met de punt van je potlood. Laat in elk oog een klein wit puntje open.', doe: [{ op: 'toon', kool: true, v: OOGL, basis: 1, stap: 5, len: 14, dik: 7 }, { op: 'toon', kool: true, v: OOGR, basis: 1, stap: 5, len: 14, dik: 7 }, { op: 'lijn', v: { ovaal: [432, 300, 14, 18, 24, 0, 720] }, dik: 24, kleur: '#1a1918', spits: false }, { op: 'lijn', v: { ovaal: [568, 300, 14, 18, -24, 0, 720] }, dik: 24, kleur: '#1a1918', spits: false }, { op: 'lijn', v: { ovaal: [424, 287, 2.2, 2.2, 0, 0, 360] }, dik: 8, kleur: '#fdfdfb', a: 1, spits: false }, { op: 'lijn', v: { ovaal: [560, 287, 2.2, 2.2, 0, 0, 360] }, dik: 8, kleur: '#fdfdfb', a: 1, spits: false }] }] },
      { titel: 'De nacht', doen: 'Maak alles rond de uil donker en veeg het uit.', delen: [
        { zeg: 'Nu wordt het nacht. Leg je potlood plat en maak het papier rond de uil donker. Blijf netjes buiten de lijn.', doe: [{ op: 'toon', kool: true, v: BLAD, buiten: [OMTREK], basis: .62, vlekken: [[300, 200, 200, 300, 0, .3], [720, 200, 200, 300, 0, .3], [180, 700, 200, 200, 0, .3], [820, 700, 200, 200, 0, .3]], hoek: -55 }] },
        { zeg: 'Veeg het donker uit met je vinger. Ga met de rand van de uil mee, en veeg niet over de uil zelf.', doe: [{ op: 'veeg', v: RUIM, buiten: [OMTREK], veld: [[250, 200, -70], [500, 60, 0], [750, 200, 70], [150, 600, 100], [850, 600, 80]], a: .42 }] },
        { zeg: 'Zie je hoe wit de uil nu al lijkt? Maak het vlak naast hem nog wat donkerder, dan springt hij echt naar voren. Gom daarna je hulplijnen weg.', doe: [{ op: 'toon', kool: true, v: BLAD, buiten: [OMTREK], basis: 0, vlekken: [[290, 330, 90, 220, 0, .5], [710, 330, 90, 220, 0, .5], [500, 70, 260, 60, 0, .45], [250, 510, 80, 120, 35, .5], [750, 510, 80, 120, -35, .5], [205, 690, 60, 180, 0, .5], [795, 690, 60, 180, 0, .5]], hoek: -55 }, { op: 'gomhulp' }] }] },
      { titel: 'Kop en vleugels', doen: 'Geef de kop en de vleugels een zachte grijze laag en veeg ze uit.', delen: [
        { zeg: 'De bovenkant van de kop en de vleugels zijn grijs. Druk hier maar half zo hard als bij de nacht.', doe: [{ op: 'toon', kool: true, v: OMTREK, buiten: [HART], basis: 0, vlekken: [[500, 110, 260, 130, 0, .5], [300, 300, 90, 240, 0, .42], [700, 300, 90, 240, 0, .42], [268, 660, 130, 280, 0, .75], [732, 660, 130, 280, 0, .75]], veld: kruinVeld, len: 36 }] },
        { zeg: 'Veeg zachtjes uit, in de richting van de veren.', doe: [{ op: 'veeg', v: OMTREK, buiten: [HART], veld: kruinVeld, dik: 26, len: 44, a: .4 }] },
        { zeg: 'Teken met de punt kleine veertjes over de kop, en langere veren op de vleugels.', doe: [{ op: 'vacht', kool: true, v: OMTREK, buiten: [HART, BORST, VLL, VLR], knip: true, basis: .32, veld: kruinVeld, len: 17, stap: 11, dik: 2.4 }, { op: 'vacht', kool: true, v: VLL, basis: .4, veld: [[280, 520, 110], [290, 700, 95]], len: 40, stap: 14, dik: 3.4 }, { op: 'vacht', kool: true, v: VLR, basis: .4, veld: [[720, 520, 70], [710, 700, 85]], len: 40, stap: 14, dik: 3.4 }] }] },
      { titel: 'Het witte gezicht', doen: 'Zet een donkere rand rond het hart en zachte schaduw naast de snavel.', delen: [
        { zeg: 'Rond het hart staan korte, stijve veertjes. Teken ze als kleine donkere streepjes naast elkaar.', doe: [{ op: 'haren', kool: true, v: HARTL.slice(1), hoek: 80, len: 15, stap: 6, dik: 3 }, { op: 'haren', kool: true, v: HARTL.slice(1).map(([x, y]) => [1000 - x, y]), hoek: -80, len: 15, stap: 6, dik: 3, bocht: .2 }] },
        { zeg: 'Maak een zachte schaduw in de hoek tussen de ogen en de snavel. Het gezicht is daar een beetje hol.', doe: [{ op: 'toon', kool: true, v: HART, buiten: [OOGL, OOGR, SNAVEL], basis: 0, vlekken: [[466, 330, 34, 80, 18, .75], [534, 330, 34, 80, -18, .75], [404, 312, 46, 60, 0, .28], [596, 312, 46, 60, 0, .28], [500, 470, 90, 46, 0, .5]], stap: 8, len: 22, dik: 8, veld: [[450, 320, 110], [550, 320, 70]] }, { op: 'veeg', v: HART, buiten: [OOGL, OOGR, SNAVEL], veld: [[420, 260, -110], [580, 260, -70], [420, 380, 120], [580, 380, 60]], dik: 22, len: 34, a: .4 }] },
        { zeg: 'Teken fijne haartjes die van de snavel naar buiten waaieren.', doe: [{ op: 'vacht', kool: true, v: HART, buiten: [OOGL, OOGR, SNAVEL], knip: true, basis: .1, vlekken: [[500, 330, 70, 120, 0, .25]], veld: [[480, 230, -100], [520, 230, -80], [390, 220, -130], [610, 220, -50], [380, 320, 178], [620, 320, 2], [420, 410, 130], [580, 410, 50], [500, 470, 90]], len: 24, stap: 11, dik: 1.8 }, { op: 'toon', v: SNAVEL, basis: .25, vlekken: [[512, 420, 16, 60, 0, .75], [500, 456, 20, 24, 0, .7]], stap: 4, len: 14, hoek: 90, kleur: '#1a1918' }] }] },
      { titel: 'De borst', doen: 'Laat de borst wit, met een zachte schaduw en kleine stipjes.', delen: [
        { zeg: 'De borst blijft bijna wit. Enkel onder de kop en langs de vleugels komt een zachte schaduw.', doe: [{ op: 'toon', kool: true, v: OMTREK, buiten: [HART], basis: 0, vlekken: [[500, 484, 150, 80, 0, .75], [378, 640, 60, 230, 0, .42], [622, 640, 60, 230, 0, .42]], hoek: 100, len: 34 }, { op: 'veeg', v: { ovaal: [500, 610, 172, 200, 0] }, buiten: [HART], hoek: 95, dik: 28, len: 50, a: .42 }] },
        { zeg: 'Zet er kleine, donkere stipjes op, zoals druppeltjes. Zet ze niet op een rij, maar los door elkaar.', doe: stip.map(([x, y]) => ({ op: 'lijn', v: [[x, y - 4], [x + 1, y + 3]], dik: 8, kleur: '#2b2927', a: .85, spits: false })) }] },
      { titel: 'Licht terughalen', doen: 'Gom lichte veertjes langs de kop en op de vleugels.', delen: [
        { zeg: 'Neem je kneedgom met een scherp puntje. Haal het wit van het gezicht weer helder, vooral boven de ogen en op de wangen.', doe: [{ op: 'gom', v: HART, buiten: [OOGL, OOGR], vlekken: [[425, 215, 60, 44, -20, .95], [575, 215, 60, 44, 20, .95], [410, 390, 44, 46, 0, .85], [590, 390, 44, 46, 0, .85], [492, 390, 9, 44, 0, 1]], stap: 6, len: 20, dik: 5, veld: [[420, 210, -120], [580, 210, -60], [410, 390, 130], [590, 390, 50]] }] },
        { zeg: 'Trek langs de rand van de kop kleine, lichte haartjes in het donker. Zo wordt de uil zacht en donzig.', doe: [{ op: 'haren', v: KOPL, hoek: 28, len: 15, stap: 6, dik: 2.4, kleur: '#d9d8d4', a: .6 }, { op: 'haren', v: KOPL.map(([x, y]) => [1000 - x, y]), hoek: -28, len: 15, stap: 6, dik: 2.4, kleur: '#d9d8d4', a: .6, bocht: .2 }] },
        { zeg: 'Gom ook enkele lichte randen op de vleugels. Klaar! Dit is echt een tekening om op te hangen.', doe: [[[286, 520], [270, 580], [262, 640]], [[318, 540], [304, 610], [300, 690]], [[262, 660], [254, 700], [252, 742]], [[336, 640], [330, 690], [334, 740]]].flatMap(p => [p, p.map(([x, y]) => [1000 - x, y])]).map(p => ({ op: 'haren', v: p, hoek: 8, len: 26, stap: 13, dik: 4, kleur: '#e9e8e4', a: .6 })) }] }
    ],
    check: ['Het gezicht heeft de vorm van een hart', 'De ogen staan even hoog en hebben een wit puntje', 'De nacht rond de uil is donker en zacht uitgeveegd', 'Met mijn gom heb ik lichte veertjes gemaakt'],
    aandacht: 'een kerkuil van voren in houtskool: ronde kop zonder nek, wit hartvormig gezicht, twee donkere schuine ogen met glanspuntje op gelijke hoogte, lange smalle snavel, donkere uitgeveegde achtergrond waardoor de uil wit afsteekt, grijze kruin en vleugels met veertjes in de groeirichting, bijna witte borst met stipjes, lichte haartjes die met kneedgom zijn teruggehaald'
  });
})();
