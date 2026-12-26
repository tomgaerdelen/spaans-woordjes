(function () {
  const ZWART = '#1a1918', SEPIA = '#8a4a2a', WIT = '#fbf8f0';
  const ROND = [[500, 270], [560, 228], [648, 250], [695, 352], [668, 488], [575, 575], [500, 552], [425, 575], [332, 488], [305, 352], [352, 250], [440, 228], [500, 270]];
  const APPEL = { p: ROND, dicht: true };
  const SLAG = { ovaal: [610, 590, 210, 34, 0, 0, 360] };
  LES({
    id: 'drietinten', groep: 'houtskool', titel: 'Zwart, sepia en wit', minuten: 25, niveau: 2, materiaal: 'houtskool', papier: '#bea482',
    leer: 'Je tekent op gekleurd papier: bruin is de schaduwkleur, zwart de diepste schaduw en wit het licht.',
    nodig: ['zwart houtskoolpotlood', 'sepia potlood', 'wit houtskoolpotlood', 'bruin of grijs papier, bijvoorbeeld pakpapier of een bruine envelop', 'een kladblaadje onder je hand'],
    kijk: ['Welke kleur heeft het papier zelf?', 'Waar is er wit gebruikt?', 'Waar is het helemaal zwart?'],
    zelf: 'Leg een ui, een peer of een kopje naast een lamp. Teken het op bruin papier: eerst sepia, dan een beetje zwart, en het wit als allerlaatste.',
    stappen: [
      { titel: 'De vorm in sepia', doen: 'Teken de appel en zijn steeltje zacht met het sepia potlood.', delen: [
        { zeg: 'Vandaag tekenen we niet op wit papier, maar op bruin papier. Het papier zelf is al een tint, daarom hoef je niet alles te kleuren.' },
        { zeg: 'Neem het sepia potlood, dat is het bruine. Teken zacht een appel, met een kuiltje bovenaan.', doe: [{ op: 'lijn', kool: true, v: ROND, kleur: SEPIA, dik: 4.5, a: .8 }] },
        { zeg: 'Teken ook het steeltje.', doe: [{ op: 'lijn', kool: true, v: [[502, 268], [500, 215], [522, 170]], kleur: SEPIA, dik: 8 }] },
        { zeg: 'Zet nu in gedachten de zon linksboven. Daar komt straks het wit. Rechtsonder komt het donker.', doe: [{ op: 'licht', x: 150, y: 130 }] }] },
      { titel: 'De schaduw in sepia', doen: 'Kleur de rechterkant en de onderkant zacht met sepia.', delen: [
        { zeg: 'Houd je sepia potlood schuin. Kleur de kant die van de zon weg kijkt. Links en boven laat je het bruine papier gewoon zien.', doe: [{ op: 'toon', kool: true, v: APPEL, kleur: SEPIA, basis: .05, vlekken: [[650, 480, 320, 270, -40, .9]], hoek: -45 }] },
        { zeg: 'Veeg nu zacht met je vinger, altijd met de ronding van de appel mee. Veeg daarna je vinger schoon.', doe: [{ op: 'veeg', v: APPEL, veld: [[380, 350, -70], [520, 260, 0], [660, 360, 70], [560, 530, 160]], a: .45 }] }] },
      { titel: 'Het donkerste in zwart', doen: 'Gebruik het zwart alleen rechtsonder, bij het steeltje en onder de appel.', delen: [
        { zeg: 'Zwart is heel sterk. Gebruik het maar op een paar plekken. Begin rechtsonder, net binnen de rand.', doe: [{ op: 'toon', kool: true, v: APPEL, kleur: ZWART, basis: 0, vlekken: [[655, 505, 180, 100, -45, .75]], hoek: -45 }] },
        { zeg: 'Zet ook een beetje zwart in het kuiltje, rechts van het steeltje.', doe: [{ op: 'toon', kool: true, v: APPEL, kleur: ZWART, basis: 0, vlekken: [[520, 270, 80, 34, 10, .8]], hoek: -20, len: 26 }] },
        { zeg: 'Onder de appel komt de schaduw op de tafel. Die is bij de appel zwart en wordt naar buiten bruin.', doe: [{ op: 'toon', kool: true, v: SLAG, buiten: [APPEL], kleur: SEPIA, basis: .55, hoek: -5, len: 44 }, { op: 'toon', kool: true, v: SLAG, buiten: [APPEL], kleur: ZWART, basis: 0, vlekken: [[550, 578, 160, 40, 0, .95]], hoek: -5, len: 44 }] }] },
      { titel: 'Het licht in wit', doen: 'Zet wit linksboven. Druk eerst zacht.', delen: [
        { zeg: 'Nu het mooiste stuk: het witte potlood. Was eerst je vingers, anders wordt het wit vuil.' },
        { zeg: 'Kleur linksboven zacht wit, waar de zon op de appel schijnt. Laat tussen het wit en het bruin een stukje papier vrij.', doe: [{ op: 'toon', kool: true, v: APPEL, kleur: WIT, basis: 0, vlekken: [[385, 330, 140, 130, -30, .75]], hoek: -55 }] },
        { zeg: 'Zet nu een glansvlekje: druk hier stevig en maak het klein.', doe: [{ op: 'toon', kool: true, v: { ovaal: [382, 312, 26, 36, 35, 0, 360] }, kleur: WIT, basis: 1, stap: 4, len: 14, dik: 8 }] },
        { zeg: 'Zet ook een dun wit randje helemaal rechtsonder, en een wit streepje op het steeltje. Dat is licht dat terugkaatst.', doe: [{ op: 'lijn', kool: true, v: [[668, 470], [630, 530], [580, 566]], kleur: WIT, dik: 4, a: .5 }, { op: 'lijn', kool: true, v: [[495, 255], [493, 218], [512, 176]], kleur: WIT, dik: 3, a: .8 }] }] },
      { titel: 'De tafel', doen: 'Trek een lijn voor de tafel en maak de tafel links een beetje licht.', delen: [
        { zeg: 'Trek een rustige lijn achter de appel. Dat is de rand van de tafel.', doe: [{ op: 'lijn', kool: true, v: [[70, 480], [200, 478], [300, 480]], kleur: SEPIA, dik: 3, a: .7 }, { op: 'lijn', kool: true, v: [[702, 480], [820, 478], [930, 481]], kleur: SEPIA, dik: 3, a: .7 }] },
        { zeg: 'Met een heel klein beetje wit links op de tafel is je tekening af. Drie potloden, en toch zie je licht en donker. Heel knap!', doe: [{ op: 'toon', kool: true, v: { ovaal: [190, 548, 150, 52, 0, 0, 360] }, buiten: [APPEL, SLAG], kleur: WIT, basis: 0, vlekken: [[170, 540, 170, 70, 0, .4]], hoek: -5, len: 60 }] }] }
    ],
    check: ['Het papier is op sommige plekken nog te zien', 'Het zwart zit alleen op de donkerste plekken', 'Het wit zit aan de kant van de zon', 'Wit en zwart zijn niet door elkaar geveegd'],
    aandacht: 'een appel op bruin of grijs papier met drie houtskooltinten: sepia voor vorm en schaduw, zwart alleen in de diepste schaduw en de slagschaduw, wit voor het licht linksboven en de glans. Beoordeel of het papier als middentint zichtbaar blijft en of wit en zwart niet tot modder gemengd zijn'
  });
})();
