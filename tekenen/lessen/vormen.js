(function () {
  const Q = p => ({ recht: [...p, p[0]] });
  // doos
  const A = [90, 330], B = [215, 372], C = [330, 318], T = [205, 282], h = 190;
  const LV = Q([A, B, [B[0], B[1] + h], [A[0], A[1] + h - 12]]), RV = Q([B, C, [C[0], C[1] + h - 14], [B[0], B[1] + h]]), BV = Q([A, B, C, T]);
  // cilinder x 500, kegel x 800
  const CT = { ovaal: [500, 270, 92, 30, 0, 0, 360] }, CB = { ovaal: [500, 540, 92, 30, 0, 180, 0] };
  const CIL = [{ recht: [[408, 270], [408, 540]] }, CB, { recht: [[592, 540], [592, 270]] }, { ovaal: [500, 270, 92, 30, 0, 0, 180] }];
  const KB = { ovaal: [800, 540, 108, 32, 0, 180, 0] }, KEG = [{ recht: [[800, 236], [692, 540]] }, KB, { recht: [[908, 540], [800, 236]] }];
  LES({
    id: 'vormen', groep: 'schaduw', titel: 'Doos, buis en kegel', minuten: 20, niveau: 2,
    leer: 'Je tekent drie vormen die in bijna elk gebouw en elke boom zitten.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'papier'],
    kijk: ['Hoeveel kanten van de doos zie je tegelijk?', 'Zijn de boven- en onderkant van de buis recht of gebogen?', 'Welke kant is bij alle drie het donkerst?'],
    zelf: 'Zoek in de keuken een doos, een blikje en iets met een punt. Zet er een lamp naast. Teken ze zoals ze daar staan, met de schaduw die je echt ziet.',
    stappen: [
      { titel: 'De doos', doen: 'Teken een doos met drie zichtbare kanten.', delen: [
        { zeg: 'Een huis is een doos, een boomstam is een buis en een torendak is een kegel. Met deze vormen kun je dus heel veel tekenen.', doe: [] },
        { zeg: 'Begin met de hoek die het dichtst bij je is. Dat is een lijn recht naar beneden. Oefen ze eerst in de lucht.', doe: [{ op: 'lijn', v: { recht: [B, [B[0], B[1] + h]] } }] },
        { zeg: 'De andere rechtopstaande lijnen zijn een beetje korter, want ze staan verder weg.', doe: [{ op: 'lijn', v: { recht: [A, [A[0], A[1] + h - 12]] } }, { op: 'lijn', v: { recht: [C, [C[0], C[1] + h - 14]] } }] },
        { zeg: 'Verbind nu de hoeken, en leg er het deksel op.', doe: [[A, B], [B, C], [[A[0], A[1] + h - 12], [B[0], B[1] + h]], [[B[0], B[1] + h], [C[0], C[1] + h - 14]], [A, T], [T, C]].map(v => ({ op: 'lijn', v: { recht: v } })) }] },
      { titel: 'De buis', doen: 'Teken een ovaal, twee rechte lijnen en een gebogen onderkant.', delen: [
        { zeg: 'Bovenop een buis zit een cirkel, maar je kijkt er schuin naar. Daarom teken je een platte ovaal.', doe: [{ op: 'lijn', v: CT }] },
        { zeg: 'Trek twee rechte lijnen naar beneden. De onderkant is weer een stuk van die ovaal, en dus nooit recht.', doe: [{ op: 'lijn', v: { recht: [[408, 270], [408, 540]] } }, { op: 'lijn', v: { recht: [[592, 270], [592, 540]] } }, { op: 'lijn', v: CB }] }] },
      { titel: 'De kegel', doen: 'Teken een middenlijn, een punt en een gebogen onderkant.', delen: [
        { zeg: 'Zet voor de kegel eerst een zachte middenlijn. Zo komt de punt precies boven het midden.', doe: [{ op: 'hulp', v: { recht: [[800, 210], [800, 580]] } }, { op: 'hulp', v: { ovaal: [800, 540, 108, 32, 0] } }] },
        { zeg: 'Verbind de punt met de zijkanten van de ovaal.', doe: [{ op: 'lijn', v: { recht: [[800, 236], [692, 540]] } }, { op: 'lijn', v: { recht: [[800, 236], [908, 540]] } }, { op: 'lijn', v: KB }, { op: 'gomhulp' }] }] },
      { titel: 'Licht op een doos', doen: 'Geef elke kant van de doos een eigen tint: licht, midden, donker.', delen: [
        { zeg: 'Het licht komt van linksboven. Een doos heeft platte kanten, dus elke kant krijgt één eigen tint, met een scherpe grens.', doe: [{ op: 'licht', x: 90, y: 110 }, { op: 'toon', v: LV, basis: .26, hoek: -80 }, { op: 'toon', v: RV, basis: .66, hoek: -70 }, { op: 'toon', v: BV, basis: .03, hoek: 0 }] }] },
      { titel: 'Licht op ronde vormen', doen: 'Laat de tint op de buis en de kegel zacht verlopen.', delen: [
        { zeg: 'Een buis is rond. Daar loopt het licht heel zacht over in donker. Trek je streepjes van boven naar onder.', doe: [{ op: 'toon', v: CIL, basis: .06, vlekken: [[566, 420, 92, 520, 0, .85], [404, 420, 26, 400, 0, .25]], hoek: 88 }] },
        { zeg: 'Zie je het lichtere randje helemaal rechts? Daar kaatst het licht van de tafel terug.', doe: [{ op: 'gom', v: CIL, vlekken: [[592, 420, 14, 240, 0, .45]], hoek: 88, stap: 5 }, { op: 'pijl', x: 660, y: 180, naar: [597, 330], tekst: 'terugkaatsing' }] },
        { zeg: 'Bij de kegel lopen alle streepjes naar de punt.', doe: [{ op: 'toon', v: KEG, basis: .06, vlekken: [[850, 470, 66, 330, -19, .9]], veld: [[740, 420, 110], [800, 420, 90], [860, 420, 70]] }] }] },
      { titel: 'Schaduw op de tafel', doen: 'Geef elke vorm een schaduw die naar rechts valt.', delen: [
        { zeg: 'Alle schaduwen vallen dezelfde kant op, weg van het licht. Vlak tegen de vorm is de schaduw het donkerst.', doe: [{ op: 'toon', v: Q([[215, 562], [330, 494], [420, 520], [320, 590]]), buiten: [RV], basis: .16, vlekken: [[270, 540, 130, 50, -28, .7]], hoek: 5, len: 32 }, { op: 'toon', v: { ovaal: [590, 560, 130, 26, 4] }, buiten: [CIL], basis: .12, vlekken: [[560, 562, 110, 34, 4, .8]], hoek: 5, len: 32 }, { op: 'toon', v: { recht: [[720, 562], [900, 548], [985, 566], [850, 586], [720, 562]] }, buiten: [KEG], basis: .14, vlekken: [[850, 566, 110, 30, 0, .75]], hoek: 5, len: 32 }] },
        { zeg: 'Heel goed. Kijk nu eens rond in je kamer. Hoeveel dozen, buizen en kegels zie je?', doe: [] }] }
    ],
    check: ['De rechtopstaande lijnen zijn echt recht', 'De onderkant van de buis is gebogen', 'De drie kanten van de doos hebben elk een eigen tint', 'Alle schaduwen vallen dezelfde kant op'],
    aandacht: 'een doos, een cilinder en een kegel naast elkaar: doos met drie vlakken in drie tinten en scherpe grenzen, cilinder en kegel met gebogen onderkant en zacht verloop, alle slagschaduwen naar rechts omdat het licht van linksboven komt'
  });
})();
