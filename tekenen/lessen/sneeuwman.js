(function () {
  const ZWART = '#1a1918', SEPIA = '#5e2c16', WIT = '#fbf8f0';
  const O = (x, y, r, ry) => ({ ovaal: [x, y, r, ry || r, 0, 0, 360] });
  const BUIK = O(500, 532, 138, 128), MIDDEN = O(500, 358, 100, 94), KOP = O(500, 216, 70);
  const HOED = [[446, 70], [554, 70], [554, 152], [446, 152], [446, 70]], RAND = [[408, 150], [592, 150], [592, 170], [408, 170], [408, 150]];
  const SJAAL = [[438, 262], [500, 280], [562, 262], [566, 290], [500, 308], [434, 290], [438, 262]], SLIP = [[524, 300], [562, 294], [588, 390], [550, 400], [524, 300]];
  const l = (v, kleur, dik, o) => Object.assign({ op: 'lijn', kool: true, v, kleur, dik }, o);
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', kool: true, v, kleur, basis }, o);
  const stip = (x, y, r, kleur) => t(O(x, y, r), kleur, 1, { stap: 3, len: r });
  LES({
    id: 'sneeuwman', groep: 'houtskool', titel: 'Een sneeuwman op rood papier', minuten: 25, niveau: 1, materiaal: 'houtskool', papier: '#b5433a',
    leer: 'Je ziet hoe sterk wit en zwart zijn op rood papier.',
    nodig: ['wit houtskoolpotlood', 'zwart houtskoolpotlood', 'sepia potlood', 'rood papier'],
    kijk: ['Welke bol is de grootste?', 'Waar is de sneeuw het witst?', 'Wat is zwart en wat is bruin?'],
    zelf: 'Verzin een sneeuwhond of een sneeuwkat met dezelfde bollen. Geef hem oren, een staart en een sjaal.',
    stappen: [
      { titel: 'Drie bollen', doen: 'Teken met wit drie bollen op elkaar, de grootste onderaan.', delen: [
        { zeg: 'Op rood papier teken je met wit de vorm. Draai vanuit je schouder en teken onderaan een grote bol.', doe: [l(BUIK, WIT, 4, { buiten: [MIDDEN] })] },
        { zeg: 'Daarop komt een iets kleinere bol, en bovenaan de kleinste voor het hoofd.', doe: [l(MIDDEN, WIT, 4, { buiten: [KOP] }), l(KOP, WIT, 4)] }] },
      { titel: 'De sneeuw', doen: 'Kleur de bollen wit: links stevig, rechts zachter.', delen: [
        { zeg: 'Het licht komt van links. Kleur elke bol daar stevig wit. Naar rechts druk je zachter, zodat het rood een beetje doorschijnt.', doe: [t(BUIK, WIT, .35, { buiten: [MIDDEN], vlekken: [[440, 500, 150, 140, 0, .6]], hoek: -45 }), t(MIDDEN, WIT, .35, { buiten: [KOP], vlekken: [[455, 335, 115, 105, 0, .6]], hoek: -45 }), t(KOP, WIT, .4, { vlekken: [[470, 200, 80, 80, 0, .6]], hoek: -45 })] },
        { zeg: 'Teken ook de sneeuw op de grond.', doe: [t({ p: [[110, 690], [260, 642], [420, 664], [580, 655], [740, 638], [890, 690], [700, 716], [300, 718]], dicht: true }, WIT, .7, { buiten: [BUIK], hoek: -5, len: 60 })] }] },
      { titel: 'De hoed', doen: 'Teken een hoge zwarte hoed.', delen: [
        { zeg: 'Teken met zwart een platte rand schuin over het hoofd, en daarop een hoge hoed.', doe: [l({ recht: RAND }, ZWART, 4), l({ recht: HOED }, ZWART, 4)] },
        { zeg: 'Kleur de hoed helemaal zwart.', doe: [t({ recht: HOED }, ZWART, 1, { hoek: -80, len: 34 }), t({ recht: RAND }, ZWART, 1, { hoek: -5, len: 34 })] }] },
      { titel: 'Het gezicht', doen: 'Teken ogen, een wortelneus, een mond en knopen.', delen: [
        { zeg: 'De ogen zijn twee zwarte kooltjes.', doe: [stip(474, 198, 10, ZWART), stip(522, 198, 10, ZWART)] },
        { zeg: 'De neus is een wortel. Teken met sepia een lange punt die opzij steekt.', doe: [l({ recht: [[500, 212], [600, 232], [500, 236], [500, 212]] }, SEPIA, 4), t({ recht: [[500, 212], [600, 232], [500, 236], [500, 212]] }, SEPIA, .9, { hoek: 12, len: 24 })] },
        { zeg: 'De mond is een rij kleine steentjes in een boog. Zet ook drie knopen op de buik.', doe: [[466, 246], [483, 256], [500, 260], [517, 256], [534, 246]].map(([x, y]) => stip(x, y, 5, ZWART)).concat([338, 376, 414].map(y => stip(500, y, 11, ZWART))) }] },
      { titel: 'Sjaal, armen en vlokken', doen: 'Geef de sneeuwman een sjaal en takkenarmen, en laat het sneeuwen.', delen: [
        { zeg: 'Teken rond de hals een sjaal met een slip, en kleur ze met sepia.', doe: [l({ recht: SJAAL }, SEPIA, 4), l({ recht: SLIP }, SEPIA, 4), t({ recht: SJAAL }, SEPIA, .9, { hoek: 70, len: 22 }), t({ recht: SLIP }, SEPIA, .9, { hoek: -20, len: 22 })] },
        { zeg: 'De armen zijn takken. Trek een lange lijn en zet er korte zijtakjes aan.', doe: [l([[408, 344], [330, 312], [250, 262]], ZWART, 7), l([[300, 294], [262, 306]], ZWART, 4), l([[280, 280], [284, 240]], ZWART, 4), l([[592, 344], [672, 318], [752, 270]], ZWART, 7), l([[702, 300], [742, 310]], ZWART, 4), l([[724, 286], [718, 246]], ZWART, 4)] },
        { zeg: 'Tik met het witte potlood overal stipjes. Het sneeuwt! Wat een vrolijke sneeuwman.', doe: [[150, 120], [240, 60], [330, 170], [660, 90], [770, 160], [850, 80], [120, 330], [200, 450], [820, 380], [870, 500], [700, 440], [300, 470], [620, 180], [170, 560], [800, 580], [380, 70]].map(([x, y], i) => stip(x, y, 5 + i % 3 * 2, WIT)) }] }
    ],
    check: ['De grootste bol staat onderaan', 'Links zijn de bollen het witst', 'De hoed is diep zwart', 'Er vallen sneeuwvlokken'],
    aandacht: 'een sneeuwman op rood papier: drie bollen in wit met zachtere rechterkant, zwarte hoge hoed, kooltjes als ogen en knopen, wortelneus en sjaal in sepia, takkenarmen, sneeuwvlokken'
  });
})();
