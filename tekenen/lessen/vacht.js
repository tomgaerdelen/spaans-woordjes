(function () {
  const vl = (x, y) => ({ ovaal: [x, y, 125, 105, 0, 0, 360] });
  const LAP = [[560, 420], [680, 390], [800, 410], [900, 470], [910, 580], [840, 670], [700, 690], [580, 650], [530, 540]];
  const golf = [[560, 440, 30], [640, 420, 15], [740, 430, 35], [860, 480, 65], [580, 560, 45], [700, 540, 40], [820, 580, 75], [640, 650, 30], [780, 660, 60]];
  LES({
    id: 'vacht', groep: 'dieren', titel: 'Zachte vacht', minuten: 15, niveau: 2,
    leer: 'Je leert korte, lange en gestreepte vacht tekenen.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'papier'],
    kijk: ['Welke kant groeien de haartjes op?', 'Waar zijn ze kort, en waar lang?', 'Zie je overal haartjes, of vooral in het donker?'],
    zelf: 'Neem een zachte knuffel. Teken een stukje vacht zo groot als je hand, en volg de richting die je echt ziet.',
    stappen: [
      { titel: 'Eén haartje', doen: 'Oefen een rij haartjes: begin stevig en laat los op het einde.', delen: [
        { zeg: 'Een haartje is geen gewoon streepje. Het begint dik en eindigt in een heel dun puntje. Zet je potlood neer, veeg, en til het meteen op.', doe: [{ op: 'haren', v: { recht: [[110, 130], [900, 130]] }, hoek: -55, len: 62, stap: 44, dik: 6, bocht: -.2 }] },
        { zeg: 'Doe dat een hele rij lang, telkens snel en los.', doe: [{ op: 'haren', v: { recht: [[110, 190], [900, 190]] }, hoek: -55, len: 40, stap: 14, dik: 4, bocht: -.2 }] }] },
      { titel: 'Korte vacht', doen: 'Vul een ovaal met korte haartjes in één richting.', delen: [
        { zeg: 'Korte vacht, zoals bij een paard of een kat. Teken zacht een ovaal en vul het met korte haartjes, rij na rij, als dakpannen over elkaar.', doe: [{ op: 'hulp', v: { ovaal: [240, 345, 125, 105, 0] } }, { op: 'vacht', v: vl(240, 345), basis: .4, veld: [[180, 300, 40], [300, 300, 30], [240, 420, 50]], stap: 7, len: 20 }] },
        { zeg: 'De haartjes liggen bijna gelijk, maar nooit helemaal. Laat ze een klein beetje kruisen.', doe: [{ op: 'label', x: 240, y: 480, tekst: 'kort' }] }] },
      { titel: 'Lange vacht', doen: 'Teken lange haren in plukjes die naar elkaar toe buigen.', delen: [
        { zeg: 'Lange vacht, zoals bij een langharige hond, teken je in plukken. Enkele haren buigen samen naar één punt.', doe: [{ op: 'hulp', v: { ovaal: [540, 330, 125, 90, 0] } }, { op: 'vacht', v: { ovaal: [540, 315, 115, 75, 0, 0, 360] }, basis: .34, veld: [[450, 300, 100], [500, 330, 75], [540, 300, 105], [580, 330, 75], [630, 300, 100]], stap: 9, len: 62, dik: 2.4 }] },
        { zeg: 'Tussen de plukken maak je het donkerder. Daardoor lijkt de vacht dik.', doe: [{ op: 'vacht', v: { ovaal: [540, 315, 115, 75, 0, 0, 360] }, basis: 0, vlekken: [[470, 330, 16, 60, 5, .9], [522, 310, 14, 60, -8, .9], [566, 335, 14, 60, 6, .9], [612, 310, 14, 60, -6, .9]], veld: [[450, 300, 100], [540, 300, 90], [630, 300, 95]], stap: 6, len: 46 }, { op: 'label', x: 540, y: 480, tekst: 'lang' }] }] },
      { titel: 'Strepen en vlekken', doen: 'Teken lichte vacht en leg er strepen van donkere haartjes over.', delen: [
        { zeg: 'Voor strepen teken je eerst overal een lichte vacht.', doe: [{ op: 'hulp', v: { ovaal: [820, 330, 115, 95, 0] } }, { op: 'vacht', v: { ovaal: [820, 330, 113, 92, 0, 0, 360] }, basis: .2, hoek: 20, stap: 7.5, len: 22 }] },
        { zeg: 'Daarover leg je strepen, met donkere haartjes in dezelfde richting. Trek nooit een lijn rond je streep, dan blijft ze zacht.', doe: [{ op: 'vacht', v: { ovaal: [820, 330, 113, 92, 0, 0, 360] }, basis: 0, vlekken: [[755, 330, 17, 90, 12, 1], [808, 330, 17, 96, 8, 1], [862, 330, 17, 90, 4, 1], [908, 330, 13, 60, 0, .9]], hoek: 20, stap: 5.5, len: 18 }, { op: 'label', x: 820, y: 480, tekst: 'gestreept' }] }] },
      { titel: 'Vacht op een bol', doen: 'Teken een bol met vacht: licht linksboven, donker rechtsonder.', delen: [
        { zeg: 'Nu alles samen: een bol met vacht. De haartjes volgen de ronding, en het licht komt van linksboven.', doe: [{ op: 'licht', x: 60, y: 520 }, { op: 'hulp', v: { ovaal: [280, 615, 108, 104, 0] } }, { op: 'vacht', v: { ovaal: [280, 615, 104, 100, 0, 0, 360] }, basis: .22, vlekken: [[240, 575, 60, 50, 0, -.14]], veld: [[200, 560, -160], [280, 520, -80], [360, 560, -20], [380, 640, 20], [320, 700, 70], [240, 700, 110], [190, 640, 160], [280, 615, 40]], stap: 7, len: 20 }] },
        { zeg: 'Leg rechtsonder meer haartjes over elkaar. Zo krijg je schaduw, zonder harder te drukken.', doe: [{ op: 'vacht', v: { ovaal: [280, 615, 104, 100, 0, 0, 360] }, basis: 0, vlekken: [[325, 660, 95, 62, -48, .95]], veld: [[360, 560, -20], [380, 640, 20], [320, 700, 70], [240, 700, 110], [280, 615, 40]], stap: 5.5, len: 18 }, { op: 'toon', v: { recht: [[200, 690], [560, 690], [560, 745], [200, 745]] }, buiten: [{ ovaal: [280, 615, 108, 104, 0, 0, 360] }], basis: 0, vlekken: [[350, 718, 150, 18, 0, .8]], hoek: 0 }, { op: 'gomhulp' }] },
        { zeg: 'Mooi zo! Nu ben je klaar voor een konijn of een kat.' }] }
    ],
    check: ['Mijn haartjes eindigen in een dun puntje', 'De haartjes liggen in dezelfde richting', 'De strepen hebben geen harde rand', 'De pluizige bol is rechtsonder donkerder'],
    aandacht: 'een oefenblad met een rij losse haartjes, een vlak korte vacht, een vlak lange vacht in plukken, een gestreept vlak en een bol met vacht die rechtsonder donkerder is. Let vooral op textuur en richting van de haartjes'
  });
})();
