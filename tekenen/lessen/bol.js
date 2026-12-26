(function () {
  const BOL = { ovaal: [470, 330, 190, 190, 0, -110, 262] };
  const SLAG = { ovaal: [610, 508, 240, 44, -5, 0, 360] };
  LES({
    id: 'bol', groep: 'schaduw', titel: 'Van cirkel naar bol', minuten: 15, niveau: 1,
    leer: 'Met schaduw maak je van een platte cirkel een ronde bol.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'papier'],
    kijk: ['Waar is de bol het lichtst?', 'Is de overgang van licht naar donker zacht of scherp?', 'Waar is de schaduw op de tafel het donkerst?'],
    zelf: 'Leg een appel of een bal naast een lamp. Teken wat je echt ziet: waar valt het licht, en waar de schaduw? Verzet daarna de lamp en teken opnieuw.',
    stappen: [
      { titel: 'De cirkel', doen: 'Teken heel zacht een grote cirkel.', delen: [
        { zeg: 'Vandaag leer je een geheim van alle tekenaars. Met schaduw wordt een platte cirkel een echte, ronde bol.' },
        { zeg: 'Teken eerst heel zacht een cirkel. Draai losjes een paar keer rond, het hoeft niet meteen perfect te zijn.', doe: [{ op: 'hulp', v: { ovaal: [470, 330, 192, 188, 0, -100, 270] } }, { op: 'hulp', v: { ovaal: [470, 331, 188, 191, 0, -80, 285] } }] },
        { zeg: 'Kies nu de mooiste lijn en maak die iets duidelijker. Druk nog altijd niet hard.', doe: [{ op: 'lijn', v: BOL, dik: 2.2, a: .7 }] }] },
      { titel: 'Waar komt het licht vandaan?', doen: 'Zet een zonnetje op je blad en teken een klein ovaaltje op de bol.', delen: [
        { zeg: 'Voor je schaduw tekent, kies je altijd waar het licht staat. Bij ons schijnt de zon linksboven.', doe: [{ op: 'licht', x: 110, y: 95 }, { op: 'pijl', x: 165, y: 135, naar: [300, 215], van: .4 }] },
        { zeg: 'Waar het licht recht op de bol valt, komt de glansplek. Teken daar heel zacht een klein ovaaltje. Dat stukje blijft wit.', doe: [{ op: 'hulp', v: { ovaal: [395, 250, 34, 25, -40] } }, { op: 'label', x: 395, y: 312, tekst: 'blijft wit', van: .6 }] }] },
      { titel: 'De eerste grijze laag', doen: 'Geef de hele bol een lichtgrijze laag, behalve de glansplek.', delen: [
        { zeg: 'Leg je potlood een beetje plat. Geef de bol een lichte, grijze laag met streepjes die dicht bij elkaar liggen. Laat de glansplek wit.', doe: [{ op: 'toon', v: BOL, basis: .1, vlekken: [[395, 250, 100, 84, -40, -.25], [540, 410, 280, 230, -48, .1]], hoek: -50, stap: 5 }] }] },
      { titel: 'De donkere kant', doen: 'Maak de kant rechtsonder donkerder, laagje na laagje.', delen: [
        { zeg: 'De kant die van de zon wegkijkt, is donkerder. Dat is rechtsonder. Leg daar een tweede laag, en dan nog een.', doe: [{ op: 'licht', x: 110, y: 95 }, { op: 'toon', v: BOL, basis: 0, vlekken: [[530, 408, 240, 150, -48, .36]], hoek: -42, stap: 5 }] },
        { zeg: 'Druk niet harder om donkerder te worden, maar teken gewoon nog een laagje. Zo krijg je zachte overgangen.', doe: [{ op: 'toon', v: BOL, basis: 0, vlekken: [[532, 398, 205, 66, -48, .62]], hoek: -48, stap: 5 }] },
        { zeg: 'Kijk goed naar de rand. Helemaal rechtsonder blijft een smal, lichter randje. Dat is licht dat van de tafel terugkaatst. Daardoor lijkt de bol pas echt rond.', doe: [{ op: 'pijl', x: 800, y: 330, naar: [627, 440], tekst: 'lichter randje' }] }] },
      { titel: 'De schaduw op de tafel', doen: 'Teken een plat ovaal naast de bol en maak het donker.', delen: [
        { zeg: 'De bol houdt het licht tegen. Daarom valt er een schaduw op de tafel, aan de andere kant van de zon. Teken daarvoor een plat ovaal.', doe: [{ op: 'licht', x: 110, y: 95 }, { op: 'hulp', v: SLAG }] },
        { zeg: 'Vlak onder de bol is die schaduw het donkerst. Verder weg wordt ze stilaan lichter.', doe: [{ op: 'toon', v: SLAG, buiten: [{ ovaal: [470, 330, 191, 191, 0, 0, 360] }], basis: .06, vlekken: [[600, 530, 290, 90, -4, .4], [530, 520, 170, 50, -4, .5]], hoek: -6, stap: 5 }] }] },
      { titel: 'Afwerken', doen: 'Gom je hulplijnen weg en maak de glansplek mooi wit.', delen: [
        { zeg: 'Gom nu voorzichtig de hulplijnen weg.', doe: [{ op: 'gomhulp' }] },
        { zeg: 'Maak met een puntje van je gom de glansplek helemaal wit. En kijk eens: je cirkel is een bol geworden!', doe: [{ op: 'gom', v: { ovaal: [395, 250, 40, 28, -40, 0, 360] }, basis: .1, vlekken: [[395, 250, 40, 28, -40, 1]], stap: 5, len: 14 }] },
        { zeg: 'Onthoud: licht, grijs, donker, een lichter randje, en de schaduw op de tafel. Dat gebruik je straks bij elk dier.', doe: [{ op: 'label', x: 300, y: 200, tekst: '1 licht' }, { op: 'label', x: 330, y: 400, tekst: '2 grijs' }, { op: 'label', x: 545, y: 400, tekst: '3 donker' }, { op: 'label', x: 775, y: 420, tekst: '4 lichter randje' }, { op: 'label', x: 740, y: 590, tekst: '5 schaduw op de tafel' }] }] }
    ],
    check: ['De glansplek is wit gebleven', 'De donkerste plek zit aan de kant weg van de zon', 'De schaduw ligt aan de andere kant dan de zon', 'Je ziet zachte overgangen van licht naar donker'],
    aandacht: 'een bol met lichtbron linksboven: glansplek linksboven, kernschaduw rechtsonder, lichter randje door teruggekaatst licht, slagschaduw rechts op tafel, zachte overgangen'
  });
})();
