(function () {
  const ROND = [[500, 270], [560, 228], [648, 250], [695, 352], [668, 488], [575, 575], [500, 552], [425, 575], [332, 488], [305, 352], [352, 250], [440, 228], [500, 270]];
  const BLAD = [[505, 205], [560, 140], [640, 135], [610, 195], [505, 205]];
  const ROOD = '#c0392b', GROEN = '#5d8a3a';
  LES({
    id: 'appel', groep: 'eerste', titel: 'Een rode appel', minuten: 15, niveau: 1,
    leer: 'Je tekent een appel en maakt hem rond met kleur en een beetje schaduw.',
    nodig: ['potlood HB', 'rood en groen kleurpotlood', 'gom', 'papier', 'een echte appel, als je er een hebt'],
    kijk: ['Is de appel precies rond?', 'Waar komt het steeltje uit?', 'Waar zie je de glans?'],
    zelf: 'Leg een echte appel voor je. Draai hem tot je het steeltje goed ziet, en teken jouw appel zoals hij is, met zijn deukjes en vlekjes.',
    stappen: [
      { titel: 'De vorm', doen: 'Teken een zachte cirkel, en maak er dan een appel van.', delen: [
        { zeg: 'Teken eerst heel zacht een grote cirkel. Dit is alleen een hulplijn.', doe: [{ op: 'hulp', v: { ovaal: [500, 400, 190, 175] } }] },
        { zeg: 'Een appel heeft bovenaan een kuiltje. Begin in dat kuiltje, ga bol naar rechts en daal af naar beneden.', doe: [{ op: 'lijn', v: ROND.slice(0, 7) }] },
        { zeg: 'Onderaan zit nog een klein deukje. Ga verder naar links en weer omhoog tot in het kuiltje.', doe: [{ op: 'lijn', v: ROND.slice(6) }] }] },
      { titel: 'Steeltje en blad', doen: 'Teken het steeltje in het kuiltje en een blaadje.', delen: [
        { zeg: 'Het steeltje komt uit het kuiltje en buigt een beetje. Teken twee lijntjes dicht naast elkaar.', doe: [{ op: 'gomhulp' }, { op: 'lijn', v: [[496, 268], [494, 215], [510, 172]] }, { op: 'lijn', v: [[510, 268], [508, 218], [524, 178]] }, { op: 'lijn', v: [[510, 172], [524, 178]] }] },
        { zeg: 'Aan het steeltje hangt een blaadje. Ga met een boog naar de punt, en met een andere boog terug.', doe: [{ op: 'lijn', v: BLAD }, { op: 'lijn', v: [[510, 202], [560, 172], [625, 142]], dik: 2.4, dun: .4 }] }] },
      { titel: 'De eerste kleur', doen: 'Kleur de appel licht rood. Laat linksboven een wit plekje.', delen: [
        { zeg: 'Neem je rode potlood. Houd het schuin en druk zacht. Laat linksboven een plekje helemaal wit, dat is de glans.', doe: [{ op: 'toon', v: ROND, buiten: [{ ovaal: [388, 325, 30, 42, 30, 0, 360] }], basis: .42, hoek: -60, kleur: ROOD }] },
        { zeg: 'Kleur het blaadje groen.', doe: [{ op: 'toon', v: BLAD, basis: .55, hoek: -35, kleur: GROEN }] }] },
      { titel: 'Rond maken', doen: 'Ga rechts en onderaan nog eens over de kleur.', delen: [
        { zeg: 'Nu gaan we de appel bol maken. Ga rechts en onderaan nog een keer met rood over wat er al staat.', doe: [{ op: 'toon', v: ROND, basis: 0, vlekken: [[650, 480, 240, 210, -35, .7]], hoek: -40, kleur: ROOD }] },
        { zeg: 'Helemaal rechtsonder mag er een heel klein beetje potlood bij. Wees zuinig, want een appel is niet grijs.', doe: [{ op: 'toon', v: ROND, basis: 0, vlekken: [[640, 510, 140, 100, -40, .35]], hoek: -55 }] }] },
      { titel: 'De schaduw op de tafel', doen: 'Maak een platte schaduw onder en rechts van de appel.', delen: [
        { zeg: 'Zonder schaduw zweeft je appel in de lucht. Teken onder hem, naar rechts, een platte grijze vlek.', doe: [{ op: 'toon', v: { ovaal: [580, 590, 200, 30, 0, 0, 360] }, buiten: [{ p: ROND, dicht: true }], basis: .15, vlekken: [[540, 578, 160, 30, 0, .6]], hoek: -5 }] },
        { zeg: 'Klaar! Je ziet een appel die je zo zou willen opeten.' }] }
    ],
    check: ['Er zit een kuiltje bij het steeltje', 'De glans is wit gebleven', 'Rechtsonder is de appel donkerder', 'De appel ligt op een schaduw'],
    aandacht: 'een rode appel met kuiltje, steeltje en een groen blad, wit glansplekje linksboven, donkerder rechtsonder, platte schaduw op de tafel. Een makkelijke les met kleurpotlood'
  });
})();
