(function () {
  const H = 300, V = [560, H], naar = (p, t) => [p[0] + (V[0] - p[0]) * t, p[1] + (V[1] - p[1]) * t], R = p => ({ recht: p });
  const KADER = R([[30, 30], [970, 30], [970, 720], [30, 720], [30, 30]]);
  const WL = [150, 720], WR = [860, 720], PV = [90, 690], PT = [90, 60], T = [0, .34, .55, .69, .785, .85];
  const paal = t => [naar(PV, t), naar(PT, t)];
  const BV = [856, 560], BT = [856, 130], TB = [.06, .4, .6, .725, .81], boom = t => { const v = naar(BV, t), b = naar(BT, t), h = v[1] - b[1]; return { v, stam: R([[v[0], v[1]], [v[0], v[1] - h * .42]]), kroon: { ovaal: [v[0], v[1] - h * .66, h * .24, h * .34, 0, 0, 360] }, h }; };
  const WEG = R([WL, V, WR, WL]), streep = (a, b) => { const m1 = [492, 720], m2 = [518, 720]; return R([naar(m1, a), naar(m1, b), naar(m2, b), naar(m2, a), naar(m1, a)]); }, ST = [[.02, .28], [.4, .54], [.62, .7], [.75, .8], [.835, .868], [.89, .91]].map(q => streep(...q));
  const B = TB.map(boom);
  LES({
    id: 'perspectief', groep: 'gebouwen', titel: 'De weg naar de horizon', minuten: 20, niveau: 1,
    leer: 'Je leert het geheim van diepte: alles wordt kleiner naar één punt toe.',
    nodig: ['potlood HB', 'gom', 'lat', 'papier'],
    kijk: ['Zijn alle palen even hoog? En in het echt?', 'Wat gebeurt er met de ruimte tussen de palen?', 'Naar welk punt lopen alle lijnen?'],
    zelf: 'Ga in een gang staan, of in je straat, en kijk naar het einde. Zoek het punt waar alle lijnen naartoe lopen. Teken dan de vloer, de muren en de deuren met lijnen naar dat punt.',
    stappen: [
      { titel: 'De horizon', doen: 'Teken een kader en een rechte horizon.', delen: [
        { zeg: 'Hoe kan een plat blad papier diep lijken? Daar vonden schilders zeshonderd jaar geleden een slimme truc voor. Die heet perspectief.', doe: [{ op: 'lijn', v: KADER, dik: 2.6, a: .7 }] },
        { zeg: 'De horizon is de lijn waar de lucht de aarde raakt. Die ligt altijd precies op de hoogte van je ogen. Je mag hier een lat gebruiken.', doe: [{ op: 'hulp', v: R([[30, H], [970, H]]) }, { op: 'label', x: 190, y: 270, tekst: 'zo hoog als je ogen' }] }] },
      { titel: 'Het verdwijnpunt', doen: 'Zet een punt op de horizon en teken de weg ernaartoe.', delen: [
        { zeg: 'Zet een punt op de horizon. Dat is het verdwijnpunt. Daar verdwijnt straks alles in de verte.', doe: [{ op: 'lijn', v: { ovaal: [...V, 3, 3, 0, 0, 720] }, dik: 7 }, { op: 'pijl', x: 700, y: 210, naar: [574, 292], tekst: 'verdwijnpunt' }] },
        { zeg: 'De kanten van een weg blijven in het echt even ver van elkaar. Maar op je tekening lopen ze samen naar het verdwijnpunt.', doe: [{ op: 'lijn', v: R([WL, V]) }, { op: 'lijn', v: R([WR, V]) }] }] },
      { titel: 'Palen langs de weg', doen: 'Teken één paal, trek twee hulplijnen en zet de andere palen ertussen.', delen: [
        { zeg: 'Teken links vooraan één hoge paal. Die staat kaarsrecht.', doe: [{ op: 'lijn', v: R(paal(0)), dik: 9, spits: false }] },
        { zeg: 'Trek nu zachte hulplijnen van de top en van de voet naar het verdwijnpunt.', doe: [{ op: 'hulp', v: R([PT, V]) }, { op: 'hulp', v: R([PV, V]) }] },
        { zeg: 'Alle andere palen passen precies tussen die twee lijnen. Ze worden korter en dunner, en staan ook steeds dichter bij elkaar.', doe: T.slice(1).map(t => ({ op: 'lijn', v: R(paal(t)), dik: 9 * (1 - t) + 1.4, spits: false })) },
        { zeg: 'Maar rechtop blijven ze allemaal. Alleen de lijnen die van je weg lopen, gaan naar het verdwijnpunt.', doe: [] }] },
      { titel: 'Bomen aan de andere kant', doen: 'Doe hetzelfde met een rij bomen aan de rechterkant.', delen: [
        { zeg: 'Met bomen werkt het net zo. Trek hulplijnen van de top en de voet van de grootste boom.', doe: [{ op: 'hulp', v: R([BT, V]) }, { op: 'hulp', v: R([BV, V]) }, { op: 'lijn', v: B[0].stam, dik: 14, spits: false }, { op: 'lijn', v: B[0].kroon }] },
        { zeg: 'Zet de volgende bomen ertussen. De verste zijn bijna puntjes.', doe: B.slice(1).flatMap((b, i) => [{ op: 'lijn', v: b.stam, dik: 14 * b.h / 400 + 1, spits: false }, { op: 'lijn', v: b.kroon, dik: 2.8 - i * .3, buiten: B.slice(0, i + 1).map(c => c.kroon) }]) }] },
      { titel: 'Strepen op de weg', doen: 'Teken de witte strepen: vooraan lang, achteraan kort. Gom je hulplijnen weg.', delen: [
        { zeg: 'Ook de strepen op de weg volgen de regel. Vooraan zijn ze lang en breed, en ver weg heel kort.', doe: [...ST.map(v => ({ op: 'lijn', v, dik: 2.2, kort: true })), { op: 'lijn', v: R([[30, H], [970, H]]), dik: 2.6, buiten: B.map(b => b.kroon) }, { op: 'gomhulp' }] }] },
      { titel: 'Donker en licht', doen: 'Maak vlakbij donker en ver weg licht.', delen: [
        { zeg: 'Kleur de weg grijs rond de strepen. Vooraan het donkerst, en naar de verte steeds lichter.', doe: [{ op: 'toon', v: WEG, buiten: ST, basis: .1, vlekken: [[500, 780, 560, 460, 0, .66]], hoek: 0, len: 40, stap: 7 }] },
        { zeg: 'Geef de bomen losse krabbels, met rechts meer schaduw. De voorste is weer het donkerst.', doe: B.map((b, i) => ({ op: 'toon', v: b.kroon, buiten: B.slice(0, i).map(c => c.kroon), basis: .34 - i * .05, vlekken: [[b.v[0] + b.h * .1, b.v[1] - b.h * .56, b.h * .26, b.h * .34, 0, .65 - i * .08], [b.v[0] - b.h * .12, b.v[1] - b.h * .8, b.h * .18, b.h * .18, 0, -.25]], wild: true, len: 5 + b.h / 34, stap: 4 + b.h / 110 })) },
        { zeg: 'Nog wat gras en een paar heuvels in de verte. Kijk eens, je zou zo de weg kunnen oplopen!', doe: [{ op: 'lijn', v: [[30, 262], [150, 236], [290, 270], [400, 252], [520, 296]], dik: 1.8, a: .4 }, { op: 'toon', v: R([[30, H], [560, H], [150, 720], [30, 720], [30, H]]), basis: .05, vlekken: [[60, 720, 330, 240, 0, .4]], hoek: 4, len: 30, stap: 8 }, { op: 'toon', v: R([V, [970, H], [970, 720], [860, 720], V]), basis: .05, vlekken: [[960, 600, 200, 220, 0, .42]], hoek: -4, len: 30, stap: 8 }, { op: 'haren', v: [[40, 712], [90, 700], [142, 712]], hoek: -84, len: 28, stap: 6, dik: 3 }, { op: 'haren', v: [[880, 712], [920, 700], [962, 712]], hoek: -84, len: 28, stap: 6, dik: 3 }] }] }
    ],
    check: ['Alle lijnen van de weg lopen naar één punt', 'De palen staan recht en worden korter', 'De palen staan steeds dichter bij elkaar', 'Vooraan is het donkerder dan achteraan'],
    aandacht: 'een oefening in perspectief met één verdwijnpunt: rechte horizon, weg die naar het verdwijnpunt loopt, palen links en bomen rechts die korter worden en dichter bij elkaar staan maar rechtop blijven, strepen die korter worden, vooraan donkerder dan achteraan. Een lat gebruiken mag'
  });
})();
