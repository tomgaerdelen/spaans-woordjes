(function () {
  const { spiegel, omk } = VORM;
  const ML = [[500, 436], [424, 398], [396, 300], [428, 194], [500, 116]], MR = omk(spiegel(ML)), M = [ML, MR];
  const LA = [[500, 436], [408, 428], [338, 360], [322, 250], [352, 138]], LB = [[352, 138], [404, 166], [446, 176]], L = [LA, LB, [[446, 176], [500, 436]]];
  const R = L.map(v => spiegel(v)), AL = [[398, 166], [428, 110], [462, 96], [486, 132]], AR = spiegel(AL);
  const SL = [[488, 436], [484, 560], [504, 746]], SR = [[514, 436], [512, 560], [536, 746]], S = [SL, omk(SR)];
  const B1 = [[506, 746], [408, 672], [306, 540], [246, 372]], B2 = [[246, 372], [350, 462], [446, 580], [504, 700]], B = [B1, B2, [[504, 700], [506, 746]]];
  const C1 = [[534, 746], [570, 640], [650, 530], [772, 430]], C2 = [[772, 430], [742, 560], [664, 680], [580, 746]], C = [C1, C2, [[580, 746], [534, 746]]];
  const ROZE = '#e2497f', DONKER = '#a31c50', GROEN = '#5d9440', DGROEN = '#2d5c2a';
  const waaier = [[400, 200, -76], [400, 380, 40], [500, 160, 90], [500, 400, 90], [430, 300, 80], [570, 300, 100], [600, 200, -104], [600, 380, 140]];
  LES({
    id: 'tulp', groep: 'bloemen', titel: 'Tulp', minuten: 25, niveau: 2,
    leer: 'Je tekent een tulp vanuit een ei en leert kleuren in laagjes.',
    nodig: ['potlood HB', 'gom', 'papier', 'kleurpotloden: roze, donkerrood, lichtgroen en donkergroen'],
    kijk: ['Welke grote vorm heeft de bloem: een bol, een ei of een beker?', 'Hoeveel blaadjes zie je? Welk blad ligt vooraan?', 'Waar is de kleur het donkerst?'],
    zelf: 'Teken een tulp die al wijd openstaat, of een die nog dicht is. Kies zelf een andere kleur, en leg eerst een lichte laag en dan een donkere.',
    stappen: [
      { titel: 'Een ei op een steel', doen: 'Teken zacht een ei, een steel en twee bogen voor de bladeren.', delen: [
        { zeg: 'Elke bloem heeft een grote, eenvoudige vorm. Bij de tulp is dat een ei. Zoek altijd eerst die grote vorm.', doe: [{ op: 'hulp', v: [[500, 440], [372, 400], [326, 270], [380, 150], [500, 112], [620, 150], [674, 270], [628, 400], [500, 440]] }] },
        { zeg: 'De steel is een beetje gebogen, want niets in de natuur is kaarsrecht. Zet twee lange bogen voor de bladeren.', doe: [{ op: 'hulp', v: [[500, 440], [498, 570], [520, 746]] }, { op: 'hulp', v: [[508, 740], [390, 620], [246, 372]] }, { op: 'hulp', v: [[546, 744], [640, 600], [772, 430]] }] }] },
      { titel: 'Het voorste blad', doen: 'Teken het middelste bloemblad met een punt bovenaan.', delen: [
        { zeg: 'Begin met het blad dat het dichtst bij je is. Dat zie je helemaal. Het is breed in het midden, en het eindigt in een punt.', doe: [{ op: 'lijn', v: ML }, { op: 'lijn', v: MR }] }] },
      { titel: 'De bladeren erachter', doen: 'Teken links en rechts een blad dat achter het voorste verdwijnt.', delen: [
        { zeg: 'Links komt een blad van achter het voorste blad. Laat je lijn stoppen waar het verdwijnt.', doe: [{ op: 'lijn', v: LA, buiten: [M] }, { op: 'lijn', v: LB, buiten: [M] }] },
        { zeg: 'Rechts hetzelfde. Kijk goed of het even breed is als links.', doe: [{ op: 'lijn', v: R[0], buiten: [M] }, { op: 'lijn', v: R[1], buiten: [M] }] },
        { zeg: 'Helemaal achteraan zie je nog twee puntjes. Door dat verstoppen krijgt je bloem diepte.', doe: [{ op: 'lijn', v: AL, dik: 2.8, buiten: [M, L] }, { op: 'lijn', v: AR, dik: 2.8, buiten: [M, R] }] }] },
      { titel: 'Steel en bladeren', doen: 'Teken de steel en twee lange, spitse bladeren. Gom je hulplijnen weg.', delen: [
        { zeg: 'Teken de steel met twee lijnen, en daarna de lange bladeren met elk twee vlotte bogen. Oefen ze eerst in de lucht.', doe: [{ op: 'lijn', v: B1 }, { op: 'lijn', v: B2, buiten: [S] }, { op: 'lijn', v: C1, buiten: [S] }, { op: 'lijn', v: C2 }, { op: 'lijn', v: SL, buiten: [B] }, { op: 'lijn', v: SR, buiten: [C] }, { op: 'gomhulp' }] },
        { zeg: 'Een lange nerf in elk blad toont hoe het buigt.', doe: [{ op: 'lijn', v: [[500, 726], [396, 610], [270, 408]], dik: 2.4, a: .6 }, { op: 'lijn', v: [[556, 730], [646, 590], [756, 454]], dik: 2.4, a: .6 }] }] },
      { titel: 'De eerste laag kleur', doen: 'Kleur alles heel licht. Volg de richting van de bloembladeren.', delen: [
        { zeg: 'Nu kleuren we, maar niet meteen hard drukken! Eerst een zachte laag. Je streepjes lopen van onder naar de punt, net als de lijntjes in een echt bloemblad.', doe: [{ op: 'licht', x: 90, y: 100 }, { op: 'toon', v: M, basis: .5, vlekken: [[455, 250, 60, 130, 10, -.42]], veld: waaier, kleur: ROZE, stap: 6 }, { op: 'toon', v: L, buiten: [M], basis: .56, vlekken: [[352, 230, 34, 90, 6, -.3]], veld: waaier, kleur: ROZE, stap: 6 }, { op: 'toon', v: R, buiten: [M], basis: .62, veld: waaier, kleur: ROZE, stap: 6 }, { op: 'toon', v: [AL, omk([[398, 166], [446, 176], [486, 132]])], buiten: [M, L], basis: .85, hoek: 80, kleur: DONKER, stap: 5 }, { op: 'toon', v: [AR, omk(spiegel([[398, 166], [446, 176], [486, 132]]))], buiten: [M, R], basis: .85, hoek: 100, kleur: DONKER, stap: 5 }] },
        { zeg: 'De steel en de bladeren krijgen een laagje lichtgroen, in de lengte.', doe: [{ op: 'toon', v: S, basis: .55, hoek: 88, kleur: GROEN, stap: 6 }, { op: 'toon', v: B, buiten: [S], basis: .55, veld: [[480, 700, 45], [380, 590, 52], [270, 420, 62]], kleur: GROEN, stap: 6 }, { op: 'toon', v: C, buiten: [S], basis: .6, veld: [[570, 720, -65], [650, 590, -52], [750, 460, -42]], kleur: GROEN, stap: 6 }] }] },
      { titel: 'Donkere kleur geeft diepte', doen: 'Leg donkerrood waar een blad achter een ander verdwijnt.', delen: [
        { zeg: 'Neem donkerrood, geen zwart. Leg het op de plekken waar een blad achter een ander verdwijnt, en onderaan de bloem.', doe: [{ op: 'toon', v: L, buiten: [M], basis: 0, vlekken: [[424, 310, 62, 190, 4, .95], [430, 430, 120, 50, 0, .7]], veld: waaier, kleur: DONKER, stap: 6 }, { op: 'toon', v: R, buiten: [M], basis: .16, vlekken: [[576, 310, 66, 200, -4, .95], [570, 430, 120, 50, 0, .7], [670, 330, 40, 130, 0, .5]], veld: waaier, kleur: DONKER, stap: 6 }] },
        { zeg: 'Op het voorste blad leg je enkele lange donkere streepjes, van onder naar boven en van de punt naar onder. Het midden blijft licht.', doe: [{ op: 'toon', v: M, basis: 0, vlekken: [[500, 436, 110, 120, 0, .75], [584, 300, 40, 150, 0, .7], [500, 122, 40, 90, 0, .5]], veld: waaier, kleur: DONKER, stap: 6 }, { op: 'vacht', v: M, knip: true, basis: 0, vlekken: [[510, 350, 80, 160, 0, .5]], veld: [[430, 300, -98], [500, 300, -90], [570, 300, -82]], len: 60, stap: 15, kleur: DONKER }] },
        { zeg: 'Donkergroen komt onder de bloem, langs de steel en aan de voet van de bladeren.', doe: [{ op: 'toon', v: S, basis: 0, vlekken: [[500, 440, 30, 90, 0, 1], [522, 600, 16, 260, -4, .8]], hoek: 88, kleur: DGROEN, stap: 5 }, { op: 'toon', v: B, buiten: [S], basis: 0, vlekken: [[440, 650, 170, 60, 48, .9], [300, 500, 170, 22, 56, .6]], veld: [[480, 700, 45], [380, 590, 52], [270, 420, 62]], kleur: DGROEN, stap: 6 }, { op: 'toon', v: C, buiten: [S], basis: 0, vlekken: [[580, 700, 90, 110, 0, .9], [690, 620, 170, 26, -52, .7]], veld: [[570, 720, -65], [650, 590, -52], [750, 460, -42]], kleur: DGROEN, stap: 6 }] },
        { zeg: 'Kijk hoe je tulp nu bol staat. Dat komt niet door hard drukken, maar door laagje op laagje te leggen.', doe: [] }] }
    ],
    check: ['De bloem lijkt op een ei', 'De bladeren erachter stoppen bij het voorste blad', 'Ik kleurde eerst licht en dan donker', 'Onder de bloem is de steel donker'],
    aandacht: 'een tulp met kleurpotlood: eivormige bloem met een heel voorste bloemblad en twee bladeren die erachter verdwijnen, licht gebogen steel, twee lange spitse bladeren, kleur in lagen met streepjes in de lengterichting, donkerder waar bladeren elkaar overlappen, licht van linksboven'
  });
})();
