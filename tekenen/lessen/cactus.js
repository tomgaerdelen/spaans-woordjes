(function () {
  const ROOD = '#c8202f', GEEL = '#e8ae10', GROEN = '#4f8a3a', BRUIN = '#8a5a2b', ORANJE = '#d9661f', BLAUW = '#3f7fbf';
  const O = (x, y, r, ry, rot) => ({ ovaal: [x, y, r, ry || r, rot || 0, 0, 360] });
  const V = p => ({ p, dicht: true });
  const R = p => ({ recht: p.concat([p[0]]) });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', v, kleur, basis }, o);
  const STAM = V([[440, 560], [436, 300], [446, 210], [500, 170], [554, 210], [564, 300], [560, 560]]);
  const AL = V([[442, 420], [350, 416], [318, 380], [316, 290], [344, 262], [376, 288], [380, 358], [442, 362]]);
  const AR = V([[558, 470], [650, 464], [686, 424], [688, 350], [658, 322], [628, 348], [622, 408], [558, 412]]);
  const RAND = R([[372, 552], [628, 552], [628, 594], [372, 594]]), POT = R([[388, 594], [612, 594], [584, 712], [416, 712]]);
  LES({
    id: 'cactus', groep: 'bloemen', titel: 'Cactus in een pot', minuten: 15, niveau: 1,
    leer: 'Je tekent met ronde vormen en kleine streepjes.',
    nodig: ['potlood HB', 'groen, oranje en rood kleurpotlood', 'papier'],
    kijk: ['Hoeveel armen heeft de cactus?', 'Welke vorm heeft de pot?', 'Waar zitten de stekels?'],
    zelf: 'Teken een vensterbank met drie cactussen: een bolle, een lange en eentje met een bloem.',
    stappen: [
      { titel: 'De pot', doen: 'Teken een brede rand met daaronder de pot.', delen: [
        { zeg: 'We beginnen onderaan met de pot. Teken eerst de rand, een lange smalle rechthoek.', doe: [l(RAND)] },
        { zeg: 'Daaronder komt de pot. Onderaan is ze smaller dan bovenaan.', doe: [l(POT)] }] },
      { titel: 'De stam', doen: 'Teken een lange stam met een ronde top.', delen: [
        { zeg: 'Uit de pot groeit de stam. Ga recht omhoog, maak bovenaan een ronde boog en kom weer naar beneden.', doe: [l(STAM, { buiten: [RAND] })] }] },
      { titel: 'De armen', doen: 'Teken links en rechts een arm die omhoog buigt.', delen: [
        { zeg: 'De linkerarm gaat eerst opzij en dan omhoog, zoals een elleboog.', doe: [l(AL, { buiten: [STAM] })] },
        { zeg: 'De rechterarm begint wat lager. Zo lijkt het echter.', doe: [l(AR, { buiten: [STAM] })] }] },
      { titel: 'Ribbels en stekels', doen: 'Zet lange ribbels en korte stekeltjes.', delen: [
        { zeg: 'Trek in de stam twee lange lijnen die de vorm volgen.', doe: [l([[480, 550], [478, 320], [492, 180]], { dik: 2.4 }), l([[524, 550], [526, 320], [510, 180]], { dik: 2.4 })] },
        { zeg: 'Stekels zijn korte streepjes, altijd twee samen, zoals een klein vinkje.', doe: [[446, 250], [452, 340], [446, 470], [554, 260], [550, 350], [554, 530], [502, 230], [502, 300], [502, 400], [502, 490], [324, 310], [350, 405], [680, 380], [648, 458]].flatMap(([x, y]) => [l([[x, y], [x - 11, y - 9]], { dik: 2.6 }), l([[x, y], [x + 11, y - 9]], { dik: 2.6 })]) }] },
      { titel: 'Kleuren en bloem', doen: 'Kleur de cactus groen, de pot oranje en teken een rode bloem.', delen: [
        { zeg: 'Kleur de stam en de armen groen. Aan de rechterkant druk je harder.', doe: [t(STAM, GROEN, .45, { buiten: [RAND], vlekken: [[560, 380, 80, 260, 0, .85]] }), t(AL, GROEN, .55, { buiten: [STAM] }), t(AR, GROEN, .6, { buiten: [STAM] })] },
        { zeg: 'De pot kleur je oranje, de rand een beetje donkerder.', doe: [t(POT, ORANJE, .55, { hoek: -60 }), t(RAND, ORANJE, .85, { hoek: -60 })] },
        { zeg: 'Zet bovenop een bloemetje met vijf ronde blaadjes. Klaar is je cactus!', doe: [[500, 140], [528, 160], [517, 190], [483, 190], [472, 160]].flatMap(([x, y]) => [l(O(x, y, 17)), t(O(x, y, 16), ROOD, .8, { stap: 4, len: 14 })]).concat([t(O(500, 168, 12), GEEL, 1, { stap: 3, len: 10 })]) }] }
    ],
    check: ['De pot is onderaan smaller', 'De armen buigen omhoog', 'De stekels staan twee aan twee', 'Er staat een bloem op'],
    aandacht: 'een cactus met twee armen in een aarden pot: ronde vormen, ribbels en stekels, groen met donkere rechterkant, oranje pot, rode bloem bovenop'
  });
})();
