(function () {
  const ZWART = '#1a1918', SEPIA = '#8a4a2a', WIT = '#fbf8f0';
  const HALS = [[302, 505], [282, 430], [296, 368], [346, 306], [366, 258], [350, 222], [308, 214], [262, 222], [256, 188], [286, 152], [340, 140], [400, 162], [434, 218], [426, 288], [378, 352], [366, 400], [412, 446]];
  const LIJF = [[302, 505], [372, 448], [480, 424], [580, 430], [660, 392], [778, 346], [752, 420], [776, 462], [712, 528], [610, 570], [470, 580], [360, 556], [302, 505]];
  const HV = { p: HALS, dicht: true }, LV = { p: LIJF, dicht: true };
  const SNAVEL = [[264, 186], [208, 222], [178, 248], [188, 258], [222, 246], [268, 222], [264, 186]];
  const VLEUGEL = [[414, 478], [500, 436], [606, 444], [690, 410], [748, 372]];
  const l = (v, kleur, dik, a) => ({ op: 'lijn', kool: true, v, kleur, dik, a });
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', kool: true, v, kleur, basis }, o);
  LES({
    id: 'zwaan', groep: 'houtskool', titel: 'Een witte zwaan op roze papier', minuten: 25, niveau: 2, materiaal: 'houtskool', papier: '#e8b4b8',
    leer: 'Je tekent een witte vogel: op roze papier is wit meteen het mooiste om te zien.',
    nodig: ['wit houtskoolpotlood', 'zwart houtskoolpotlood', 'sepia potlood', 'roze papier', 'een kladblaadje onder je hand'],
    kijk: ['Welke vorm heeft de hals?', 'Waar is de zwaan zwart?', 'Wat zie je in het water?'],
    zelf: 'Teken twee zwanen die naar elkaar kijken. Zie je welke vorm de twee halzen samen maken?',
    stappen: [
      { titel: 'De hals', doen: 'Teken met sepia een sierlijke hals met een kleine kop.', delen: [
        { zeg: 'De hals van een zwaan heeft de vorm van een grote letter S. Zwaai die S eerst een paar keer in de lucht.' },
        { zeg: 'Teken nu zacht met sepia de hals en de kop. Bovenaan is de kop rond, onderaan wordt de hals breder.', doe: [l(HALS, SEPIA, 3.5, .8)] }] },
      { titel: 'Het lijf en de vleugel', doen: 'Teken het lijf als een bootje en daarin de vleugel.', delen: [
        { zeg: 'Het lijf lijkt op een bootje. De staart wijst een beetje omhoog.', doe: [l(LIJF, SEPIA, 3.5, .8)] },
        { zeg: 'In het lijf komt de vleugel: een lange boog van voren naar de staart.', doe: [l(VLEUGEL, SEPIA, 3, .8), l([[452, 522], [560, 500], [660, 476], [732, 436]], SEPIA, 3, .7)] }] },
      { titel: 'Alles wit', doen: 'Kleur de hals en het lijf wit. Onderaan druk je zachter.', delen: [
        { zeg: 'Neem nu het witte potlood. Kleur de hals en de kop, in de richting van de S.', doe: [t(HV, WIT, .85, { veld: [[360, 480, -110], [300, 390, -70], [400, 290, -95], [390, 180, -160], [300, 180, 180]], len: 34 })] },
        { zeg: 'Kleur het lijf wit. Bovenaan stevig, onderaan heel zacht. Dan schijnt daar het roze door en lijkt de zwaan rond.', doe: [t(LV, WIT, .35, { buiten: [HV], vlekken: [[520, 445, 250, 85, -8, .6]], hoek: -12, len: 46 })] },
        { zeg: 'Zet op de vleugel lange witte veren, elke veer in een beweging.', doe: [[470, 490, 690, 428], [492, 512, 712, 448], [520, 532, 706, 476], [610, 455, 752, 376]].map(([a, b, c, d]) => l([[a, b], [(a + c) / 2, (b + d) / 2 + 8], [c, d]], WIT, 6, .9)) }] },
      { titel: 'Snavel en oog', doen: 'Teken met zwart de snavel, het masker en het oog.', delen: [
        { zeg: 'Was je vingers niet vergeten. Teken met zwart de snavel, schuin naar beneden.', doe: [l({ recht: SNAVEL }, ZWART, 3.5), t({ recht: SNAVEL }, ZWART, .7, { hoek: 40, len: 16 })] },
        { zeg: 'Tussen de snavel en het oog zit een zwart driehoekje.', doe: [t({ recht: [[262, 186], [308, 180], [272, 222], [262, 186]] }, ZWART, 1, { stap: 4, len: 14 })] },
        { zeg: 'Zet het oog als een zwart bolletje, en daarin een heel klein wit puntje.', doe: [t({ ovaal: [320, 180, 9, 9, 0, 0, 360] }, ZWART, 1, { stap: 3, len: 10 }), t({ ovaal: [317, 177, 3, 3, 0, 0, 360] }, WIT, 1, { stap: 2, len: 5 })] }] },
      { titel: 'Het water', doen: 'Teken het water en de weerspiegeling.', delen: [
        { zeg: 'Trek onder de zwaan rustige golfjes met sepia.', doe: [[120, 260, 578], [330, 560, 594], [620, 880, 578], [200, 400, 630], [520, 760, 642], [360, 620, 686]].map(([a, b, y]) => l([[a, y], [a + (b - a) * .33, y - 7], [a + (b - a) * .66, y + 6], [b, y]], SEPIA, 3.5, .8)) },
        { zeg: 'Zet daartussen korte witte streepjes. Dat is de zwaan die in het water glinstert. Prachtig!', doe: [[380, 470, 606], [500, 660, 615], [420, 540, 660], [590, 690, 664], [290, 350, 652], [460, 520, 712]].map(([a, b, y]) => l([[a, y], [b, y]], WIT, 7, .7)) }] }
    ],
    check: ['De hals heeft een mooie S', 'Onderaan de zwaan zie je nog roze', 'Het zwart zit alleen bij snavel en oog', 'Het wit is niet vuil geworden'],
    aandacht: 'een witte zwaan in zijaanzicht op roze papier: S-vormige hals, lijf als een bootje, vleugel met veren, wit voor het verenkleed met zachtere onderkant, zwarte snavel en oog, golfjes in sepia en wit'
  });
})();
