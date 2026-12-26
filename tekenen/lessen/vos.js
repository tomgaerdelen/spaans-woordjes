(function () {
  const ZWART = '#1a1918', SEPIA = '#8a4a2a', WIT = '#fbf8f0';
  const OOR = [[318, 330], [300, 130], [450, 262]], OORR = OOR.map(([x, y]) => [1000 - x, y]);
  const BINNEN = [[340, 290], [332, 185], [410, 265]], BINNENR = BINNEN.map(([x, y]) => [1000 - x, y]);
  const KOP = { p: [[450, 262], [500, 256], [550, 262], [630, 288], [682, 330], [706, 388], [722, 440], [672, 450], [620, 472], [576, 514], [545, 562], [518, 606], [500, 618], [482, 606], [455, 562], [424, 514], [380, 472], [328, 450], [278, 440], [294, 388], [318, 330], [370, 288], [450, 262]] };
  const WANG = [[282, 440], [370, 420], [430, 470], [470, 540], [500, 610], [455, 560], [380, 470]], WANGR = WANG.map(([x, y]) => [1000 - x, y]);
  const OOG = [[388, 385], [418, 368], [450, 390], [418, 398], [388, 385]], OOGR = OOG.map(([x, y]) => [1000 - x, y]);
  const NEUS = [[470, 570], [500, 560], [530, 570], [515, 600], [500, 606], [485, 600], [470, 570]];
  const l = (v, kleur, dik) => ({ op: 'lijn', kool: true, v, kleur, dik });
  LES({
    id: 'vos', groep: 'houtskool', titel: 'Vossenkop in drie tinten', minuten: 30, niveau: 2, materiaal: 'houtskool', papier: '#e2d6bf',
    leer: 'Je tekent een vos met sepia voor de rode vacht, wit voor de wangen en zwart voor ogen en neus.',
    nodig: ['zwart houtskoolpotlood', 'sepia potlood', 'wit houtskoolpotlood', 'licht gekleurd papier (beige of grijs)', 'kneedgom'],
    kijk: ['Welke delen van de vos zijn wit?', 'Waar staan de ogen: hoog of laag in de kop?', 'In welke richting groeien de haren?'],
    zelf: 'Teken een ander dier met deze drie potloden, bijvoorbeeld een eekhoorn of een hert. Kies zelf waar het wit komt.',
    stappen: [
      { titel: 'De grote vorm', doen: 'Teken een middenlijn, de brede kop met de spitse snuit en twee grote oren.', delen: [
        { zeg: 'Een vossenkop lijkt op een schild met een punt onderaan. Trek eerst heel zacht een lijn in het midden.', doe: [{ op: 'hulp', v: { recht: [[500, 100], [500, 660]] } }] },
        { zeg: 'Teken met sepia de omtrek. Bovenaan recht, dan schuin naar de wangen, en van daar naar het puntje van de snuit.', doe: [l(KOP, SEPIA, 4)] },
        { zeg: 'De oren zijn grote driehoeken. Maak ze links en rechts even hoog.', doe: [l({ recht: OOR }, SEPIA, 4), l({ recht: OORR }, SEPIA, 4), l({ recht: BINNEN }, SEPIA, 3), l({ recht: BINNENR }, SEPIA, 3)] }] },
      { titel: 'Ogen, neus en wangen', doen: 'Teken de schuine ogen, de neus en de lijn van de witte wangen.', delen: [
        { zeg: 'De ogen staan ongeveer halverwege de kop. Ze zijn schuin, met de buitenhoek hoger.', doe: [l(OOG, ZWART, 4), l(OOGR, ZWART, 4)] },
        { zeg: 'De neus is een klein driehoekje met ronde hoeken, helemaal onderaan.', doe: [l(NEUS, ZWART, 3.5)] },
        { zeg: 'Teken een golvende lijn van elke wang naar de neus. Daaronder wordt alles wit.', doe: [l(WANG.slice(0, 5), SEPIA, 3), l(WANGR.slice(0, 5), SEPIA, 3), { op: 'gomhulp' }] }] },
      { titel: 'De rode vacht', doen: 'Zet korte sepia haartjes boven de witte wangen, van de neus weg.', delen: [
        { zeg: 'Haren groeien van de neus weg naar buiten. Zet met sepia korte streepjes in die richting. Begin bij de snuit.', doe: [{ op: 'vacht', knip: true, kool: true, v: KOP, buiten: [{ recht: WANG }, { recht: WANGR }, { recht: OOG }, { recht: OOGR }, { recht: NEUS }], kleur: SEPIA, basis: .55, veld: [[500, 540, -90], [500, 300, -90], [350, 340, -145], [650, 340, -35], [300, 440, 180], [700, 440, 0]], len: 26, dik: 2.6 }] },
        { zeg: 'Kleur ook de oren sepia.', doe: [{ op: 'toon', kool: true, v: { recht: OOR }, kleur: SEPIA, basis: .65, hoek: -60 }, { op: 'toon', kool: true, v: { recht: OORR }, kleur: SEPIA, basis: .65, hoek: -120 }] }] },
      { titel: 'De witte wangen', doen: 'Kleur de wangen, de kin en de binnenkant van de oren wit.', delen: [
        { zeg: 'Was je vingers. Kleur nu met wit de twee wangen, met streepjes die schuin naar buiten gaan.', doe: [{ op: 'toon', kool: true, v: { recht: WANG.concat([WANG[0]]) }, kleur: WIT, basis: .85, hoek: 35 }, { op: 'toon', kool: true, v: { recht: WANGR.concat([WANGR[0]]) }, kleur: WIT, basis: .85, hoek: 145 }] },
        { zeg: 'Zet witte haartjes in de oren.', doe: [{ op: 'vacht', knip: true, kool: true, v: { recht: BINNEN.concat([BINNEN[0]]) }, kleur: WIT, basis: .8, hoek: -100, len: 30 }, { op: 'vacht', knip: true, kool: true, v: { recht: BINNENR.concat([BINNENR[0]]) }, kleur: WIT, basis: .8, hoek: -80, len: 30 }] },
        { zeg: 'Langs de rand van de wangen trek je losse witte plukjes naar buiten. Zo wordt de vos pluizig.', doe: [{ op: 'haren', v: [[282, 440], [380, 470], [455, 560]], kleur: WIT, len: 30, hoek: 60, dik: 3 }, { op: 'haren', v: [[718, 440], [620, 470], [545, 560]], kleur: WIT, len: 30, hoek: -60, dik: 3 }] }] },
      { titel: 'Zwart en glans', doen: 'Maak de ogen, de neus en de puntjes van de oren zwart. Zet witte puntjes in de ogen.', delen: [
        { zeg: 'Neem nu het zwart. Kleur de ogen helemaal donker.', doe: [{ op: 'toon', kool: true, v: OOG, kleur: ZWART, basis: 1, stap: 4, len: 14, dik: 6 }, { op: 'toon', kool: true, v: OOGR, kleur: ZWART, basis: 1, stap: 4, len: 14, dik: 6 }] },
        { zeg: 'Ook de neus wordt zwart, en de puntjes van de oren.', doe: [{ op: 'toon', kool: true, v: NEUS, kleur: ZWART, basis: 1, stap: 4, len: 14, dik: 6 }, { op: 'toon', kool: true, v: { recht: OOR }, kleur: ZWART, basis: 0, vlekken: [[300, 140, 75, 95, 0, 1]], hoek: -60, len: 26 }, { op: 'toon', kool: true, v: { recht: OORR }, kleur: ZWART, basis: 0, vlekken: [[700, 140, 75, 95, 0, 1]], hoek: -120, len: 26 }] },
        { zeg: 'Met wit zet je in elk oog een klein puntje, en op de neus een streepje. Nu kijkt je vos je aan!', doe: [l({ ovaal: [426, 380, 3, 3] }, WIT, 6), l({ ovaal: [582, 380, 3, 3] }, WIT, 6), l([[488, 572], [502, 569]], WIT, 4), l([[500, 606], [500, 620]], ZWART, 3)] },
        { zeg: 'Teken tot slot een paar zwarte snorhaartjes naast de snuit.', doe: [[[470, 590], [420, 600], [350, 590]], [[470, 600], [425, 622], [370, 635]], [[530, 590], [580, 600], [650, 590]], [[530, 600], [575, 622], [630, 635]]].map(v => ({ op: 'lijn', kool: true, v, kleur: ZWART, dik: 2.2, dun: .2 })) }] }
    ],
    check: ['De oren zijn even hoog', 'De wangen zijn wit en de bovenkant sepia', 'De haartjes wijzen van de neus weg', 'In elk oog zit een wit puntje'],
    aandacht: 'een vossenkop van voren op licht gekleurd papier: brede kop met spitse snuit, grote driehoekige oren, sepia vacht in haarrichting, witte wangen en oorhaartjes, zwarte schuine ogen met glanspunt, neus en oorpunten'
  });
})();
