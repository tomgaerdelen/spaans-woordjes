(function () {
  const ROOD = '#c8202f', GEEL = '#e8ae10', GROEN = '#4f8a3a', BRUIN = '#8a5a2b', ORANJE = '#d9661f', BLAUW = '#3f7fbf';
  const O = (x, y, r, ry, rot) => ({ ovaal: [x, y, r, ry || r, rot || 0, 0, 360] });
  const V = p => ({ p, dicht: true });
  const R = p => ({ recht: p.concat([p[0]]) });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', v, kleur, basis }, o);
  const KRUIN = V([[330, 420], [250, 390], [235, 300], [300, 240], [310, 160], [400, 125], [480, 150], [560, 100], [660, 130], [690, 215], [770, 250], [765, 350], [700, 405], [640, 440], [540, 420], [430, 445]]);
  const STAM = [[455, 650], [470, 540], [464, 458], [426, 404], [378, 372], [388, 356], [444, 390], [482, 428], [488, 352], [508, 350], [514, 428], [556, 386], [618, 354], [628, 370], [570, 406], [534, 458], [530, 540], [548, 650]];
  const APPELS = [[330, 300], [420, 210], [545, 180], [660, 250], [690, 340], [480, 310], [655, 385], [322, 368]];
  LES({
    id: 'appelboom', groep: 'landschap', titel: 'Appelboom', minuten: 20, niveau: 1,
    leer: 'Je tekent een boomkruin als een wolk.',
    nodig: ['potlood HB', 'groen, rood en bruin kleurpotlood', 'papier'],
    kijk: ['Welke vorm heeft de kruin?', 'Waar is de stam het breedst?', 'Hoe liggen de appels verspreid?'],
    zelf: 'Teken dezelfde boom in de vier seizoenen: met bloesem, met appels, met gele blaadjes en kaal.',
    stappen: [
      { titel: 'De stam en de takken', doen: 'Teken een stam die onderaan breder is en bovenaan splitst als een vork.', delen: [
        { zeg: 'Begin met de stam, onderaan in het midden. Onderaan wordt hij breder, waar de wortels zitten.', doe: [l({ recht: STAM.slice(0, 3) }), l({ recht: STAM.slice(-3) })] },
        { zeg: 'Bovenaan splitst de stam in drie takken, als een vork. Elke tak is onderaan dik en wordt smaller naar het einde.', doe: [l({ recht: STAM.slice(2, -2) })] }] },
      { titel: 'De kruin', doen: 'Teken rond de takken een wolk van boogjes.', delen: [
        { zeg: 'De kruin lijkt op een grote wolk rond de takken. Maak allemaal bolle boogjes, groot en klein door elkaar.', doe: [l(KRUIN, { buiten: [V(STAM)] })] }] },
      { titel: 'Appels en gras', doen: 'Verspreid appels in de kruin en teken gras.', delen: [
        { zeg: 'Teken ronde appels, met een klein steeltje. Zet ze niet op een rij, maar kriskras.', doe: APPELS.flatMap(([x, y]) => [l(O(x, y, 24)), l([[x, y - 24], [x + 6, y - 38]], { dik: 2.6 })]) },
        { zeg: 'Teken gras in kleine plukjes van drie sprietjes, en een appel die gevallen is.', doe: [[180, 660], [270, 675], [360, 655], [640, 668], [730, 655], [830, 672]].flatMap(([x, y]) => [-14, 0, 14].map(d => l([[x + d, y], [x + d * 1.6, y - 30]], { dik: 3 }))).concat([l(O(625, 628, 24)), l([[150, 672], [500, 660], [860, 676]], { dik: 2.4 })]) }] },
      { titel: 'Kleuren', doen: 'Kleur de appels rood, de kruin groen en de stam bruin.', delen: [
        { zeg: 'Eerst de appels rood. Dan kan je er daarna makkelijk omheen.', doe: APPELS.concat([[625, 628]]).map(([x, y]) => t(O(x, y, 23), ROOD, .9, { stap: 4, len: 18 })) },
        { zeg: 'Kleur de kruin groen met kleine rondjes of streepjes. Onderaan druk je harder.', doe: [t(KRUIN, GROEN, .35, { buiten: APPELS.map(([x, y]) => O(x, y, 24)).concat([R(STAM)]), vlekken: [[540, 440, 280, 110, 0, .8]], len: 20 })] },
        { zeg: 'De stam bruin en het gras groen. Zoveel appels, die boom doet goed zijn best!', doe: [t(R(STAM), BRUIN, .65, { vlekken: [[545, 560, 40, 130, 0, .95]], hoek: 85 }), t(V([[150, 668], [500, 650], [860, 668], [780, 700], [240, 700]]), GROEN, .35, { buiten: [O(625, 628, 24), R(STAM)], hoek: 80, len: 26 })] }] }
    ],
    check: ['De stam is onderaan breder', 'De kruin heeft bolle randen', 'De appels liggen verspreid', 'De kruin is onderaan donkerder'],
    aandacht: 'een appelboom: stam die onderaan verbreedt, wolkvormige kruin in groen met donkere onderkant, verspreide rode appels, gras en een gevallen appel'
  });
})();
