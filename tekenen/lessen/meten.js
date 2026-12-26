(function () {
  const { zet, spiegel, omk } = VORM;
  // fles rond x = 0, breedte 150, hoogte 450 (3 keer de breedte)
  const L = [[-24, -450], [-24, -400], [-23, -342], [-38, -300], [-68, -258], [-75, -200], [-75, -90], [-74, -18], [-60, 0]], Rr = L.map(([x, y]) => [-x, y]);
  const TOP = { ovaal: [0, -450, 24, 6, 0, 0, 360] }, BODEM = [[-60, 0], [0, 10], [60, 0]], RAND = [[-28, -412], [0, -406], [28, -412]];
  const f = (v, x) => zet(v, x, 640), lijf = x => f([L, BODEM, omk(Rr)], x);
  const maat = (x, i) => ({ op: 'lijn', v: { recht: [[x, 640 - i * 150], [x, 490 - i * 150]] }, dik: 4, kleur: '#c2255c', a: .9, spits: false });
  const streep = (x, y) => ({ op: 'lijn', kort: true, v: { recht: [[x - 10, y], [x + 10, y]] }, dik: 3.4, kleur: '#c2255c', a: .9, spits: false });
  LES({
    id: 'meten', groep: 'kijken', titel: 'Meten met je potlood', minuten: 20, niveau: 2, beeld: 5,
    leer: 'Je meet met je potlood hoe breed, hoog en scheef iets is.',
    nodig: ['potlood HB', 'gom', 'papier', 'een fles of vaas'],
    kijk: ['Hoeveel keer past de breedte van de fles in de hoogte? Gok eerst eens.', 'Waar begint de hals: in de helft, of hoger?', 'Is de hals half zo breed als de fles, of nog smaller?'],
    zelf: 'Zet een beker, een lamp of een plant voor je. Schrijf eerst je gok op: hoeveel keer past de breedte in de hoogte? Meet dan met je potlood, en teken het voorwerp met de juiste maten.',
    stappen: [
      { titel: 'De fles bekijken', doen: 'Zet een fles op een tafel, een stap van je af.', delen: [
        { zeg: 'Waarom lijkt een tekening soms net niet? Meestal is er iets te groot of te klein. Daar bestaat een heel oude truc voor.', doe: [{ op: 'lijn', v: f(L, 250) }, { op: 'lijn', v: f(Rr, 250) }, { op: 'lijn', v: f(BODEM, 250) }, { op: 'lijn', v: f(TOP, 250), dik: 2.6 }, { op: 'lijn', v: f(RAND, 250), dik: 2.4 }] },
        { zeg: 'Strek je arm helemaal uit, met je potlood rechtop. Doe één oog dicht. Je arm moet altijd gestrekt blijven, anders klopt je maat niet meer.', doe: [] }] },
      { titel: 'Eén maat nemen', doen: 'Meet de breedte van je fles met je potlood en je duim.', delen: [
        { zeg: 'Leg de punt van je potlood tegen de ene kant van de fles, en schuif je duim tot aan de andere kant. Dat stukje potlood is je maat.', doe: [{ op: 'lijn', v: { recht: [[175, 672], [325, 672]] }, dik: 4, kleur: '#c2255c', a: .9, spits: false }, streep(175, 672), streep(325, 672), { op: 'label', x: 250, y: 706, tekst: '1 maat' }] },
        { zeg: 'Draai je potlood nu rechtop en tel hoeveel keer die maat in de hoogte past. Eén, twee, drie keer!', doe: [0, 1, 2].flatMap(i => [maat(370, i), streep(370, 490 - i * 150), { op: 'label', x: 404, y: 566 - i * 150, tekst: String(i + 1) }]) }] },
      { titel: 'De maten op je blad', doen: 'Teken een lijn van drie maten hoog en één maat breed.', delen: [
        { zeg: 'Op je blad kies je zelf hoe groot een maat is. Belangrijk is alleen dat het er weer drie zijn. Trek een rechte middenlijn.', doe: [{ op: 'hulp', v: { recht: [[700, 660], [700, 170]] } }, ...[0, 1, 2, 3].map(i => ({ op: 'hulp', v: { recht: [[614, 640 - i * 150], [786, 640 - i * 150]] } }))] },
        { zeg: 'Maak er een doos van die één maat breed is. Nu weet je zeker dat je fles niet te dik of te dun wordt.', doe: [{ op: 'hulp', v: { recht: [[625, 640], [625, 190], [775, 190], [775, 640], [625, 640]] } }] }] },
      { titel: 'Vergelijken', doen: 'Zoek waar de hals begint en hoe breed die is. Zet daar streepjes.', delen: [
        { zeg: 'Vergelijk nu alles met je maat. De schouder van de fles buigt net onder de tweede streep. Juist daarboven begint de hals.', doe: [{ op: 'hulp', v: { recht: [[616, 382], [784, 382]] } }, { op: 'pijl', x: 856, y: 420, naar: [790, 384], tekst: 'schouder' }, { op: 'pijl', x: 850, y: 250, naar: [728, 298], tekst: 'hals' }] },
        { zeg: 'Hoe breed is de hals? Een derde van je maat. Zet links en rechts van de middenlijn een streepje, even ver.', doe: [{ op: 'hulp', v: { recht: [[676, 190], [676, 300]] } }, { op: 'hulp', v: { recht: [[724, 190], [724, 300]] } }] }] },
      { titel: 'De fles tekenen', doen: 'Teken de fles in je doos en vergelijk met de echte.', delen: [
        { zeg: 'Teken eerst de linkerkant, en dan de rechterkant. Kijk telkens hoe ver de rand van de middenlijn ligt.', doe: [{ op: 'lijn', v: f(L, 700) }, { op: 'lijn', v: f(Rr, 700) }] },
        { zeg: 'De bovenkant en de onderkant zijn gebogen, want een fles is rond. Gom dan je hulplijnen weg.', doe: [{ op: 'lijn', v: f(TOP, 700), dik: 2.6 }, { op: 'lijn', v: f(BODEM, 700) }, { op: 'lijn', v: f(RAND, 700), dik: 2.4 }, { op: 'gomhulp' }] },
        { zeg: 'Met een beetje schaduw rechts wordt ze meteen rond. Kijk nog één keer: kloppen de maten?', doe: [{ op: 'toon', v: lijf(700), basis: .08, vlekken: [[768, 480, 62, 260, 0, .75], [722, 260, 16, 110, 0, .6]], hoek: 80 }, { op: 'toon', v: lijf(250), basis: .08, vlekken: [[318, 480, 62, 260, 0, .75], [272, 260, 16, 110, 0, .6]], hoek: 80 }] }] },
      { titel: 'Schuine lijnen meten', schoon: true, doen: 'Zoek drie schuine lijnen in je kamer en teken ze even schuin.', delen: [
        { zeg: 'Met je potlood meet je ook hoe schuin iets is. Hou het gestrekt voor je, en kantel het tot het gelijk loopt met de lijn die je ziet.', doe: [{ op: 'lijn', v: { recht: [[120, 520], [380, 300]] }, dik: 4 }, { op: 'lijn', v: { recht: [[380, 300], [640, 520]] }, dik: 4 }, { op: 'lijn', v: { recht: [[160, 486], [160, 670], [600, 670], [600, 486]] }, dik: 3.2 }] },
        { zeg: 'Denk dan aan een klok. Dit dak wijst links naar de acht, en rechts naar de vier. Zo onthoud je de richting tot op je papier.', doe: [{ op: 'lijn', v: { ovaal: [800, 330, 110, 110, 0, -90, 270] }, dik: 3 }, ...Array.from({ length: 12 }, (_, i) => { const h = i * Math.PI / 6; return { op: 'lijn', kort: true, v: { recht: [[800 + 94 * Math.sin(h), 330 - 94 * Math.cos(h)], [800 + 106 * Math.sin(h), 330 - 106 * Math.cos(h)]] }, dik: 3 }; }), { op: 'lijn', v: { recht: [[800, 330], [800 - 65, 330 + 55]] }, dik: 5, kleur: '#c2255c' }, { op: 'lijn', v: { recht: [[800, 330], [800 + 65, 330 + 55]] }, dik: 5, kleur: '#c2255c' }] }] }
    ],
    check: ['Mijn arm was gestrekt toen ik mat', 'De fles is drie maten hoog', 'Links en rechts zijn gelijk', 'Ik heb op het einde nog eens vergeleken'],
    aandacht: 'een oefening in verhoudingen: een fles van drie keer zo hoog als breed, getekend met een middenlijn en meetstreepjes, links en rechts gelijk, met gebogen boven- en onderkant. Beoordeel vooral verhoudingen en symmetrie'
  });
})();
