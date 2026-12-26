(function () {
  const ZWART = '#1a1918', SEPIA = '#8a4a2a', WIT = '#fbf8f0';
  const OM = [[478, 712], [506, 540], [528, 400], [520, 308], [482, 282], [404, 300], [336, 312], [302, 290], [310, 252], [372, 218], [450, 162], [522, 142], [572, 166], [592, 232], [602, 344], [628, 486], [668, 712]];
  const G = { p: OM, dicht: true };
  const OOR = [[574, 180], [630, 138], [690, 132], [650, 186], [590, 210]], OV = { p: OOR, dicht: true };
  const O = (x, y, r, ry) => ({ ovaal: [x, y, r, ry || r, 0, 0, 360] });
  const VLEKKEN = [[[525, 200], [565, 205], [572, 245], [538, 262], [512, 232]], [[540, 292], [582, 282], [590, 335], [552, 350], [532, 322]], [[538, 372], [590, 368], [600, 424], [560, 440], [534, 410]], [[530, 462], [572, 455], [588, 500], [552, 530], [522, 505]], [[590, 470], [618, 480], [630, 540], [600, 535]], [[524, 556], [590, 552], [600, 610], [548, 630], [514, 600]], [[612, 576], [640, 580], [652, 648], [622, 640]], [[508, 646], [560, 652], [570, 705], [500, 705]], [[588, 648], [636, 668], [645, 705], [590, 705]]];
  const l = (v, kleur, dik, a) => ({ op: 'lijn', kool: true, v, kleur, dik, a });
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', kool: true, v, kleur, basis }, o);
  LES({
    id: 'giraf', groep: 'houtskool', titel: 'Een giraf op geel papier', minuten: 30, niveau: 2, materiaal: 'houtskool', papier: '#e9c35c',
    leer: 'Het gele papier is al de kleur van de giraf: jij tekent alleen de vlekken, het donker en het licht.',
    nodig: ['sepia potlood', 'zwart houtskoolpotlood', 'wit houtskoolpotlood', 'geel papier'],
    kijk: ['Welke vorm hebben de vlekken?', 'Wat staat er bovenop de kop?', 'Waar is er wit gebruikt?'],
    zelf: 'Teken een luipaard of een tijger op geel papier. Kies zelf: vlekken of strepen?',
    stappen: [
      { titel: 'Kop en hals', doen: 'Teken met sepia de kop opzij en de lange hals.', delen: [
        { zeg: 'Het papier is geel, net als een giraf. Teken met sepia de kop opzij, met de snoet naar links.', doe: [l(OM, SEPIA, 4.5)] },
        { zeg: 'Het oor wijst schuin naar achter, als een blaadje.', doe: [l(OV, SEPIA, 4)] },
        { zeg: 'Bovenop staan twee stompe hoorntjes, met een zwart bolletje erop.', doe: [l([[492, 150], [484, 86]], SEPIA, 11), l([[540, 144], [556, 84]], SEPIA, 11), t(O(483, 78, 16), ZWART, 1, { stap: 4, len: 14 }), t(O(558, 76, 16), ZWART, 1, { stap: 4, len: 14 })] }] },
      { titel: 'Het gezicht', doen: 'Teken het oog, het neusgat en de mond.', delen: [
        { zeg: 'Teken een groot zwart oog met lange wimpers.', doe: [t(O(456, 212, 15, 12), ZWART, 1, { stap: 3, len: 12 }), l([[432, 205], [456, 192], [480, 204]], ZWART, 4), l([[440, 197], [426, 184]], ZWART, 2.5), l([[456, 192], [450, 176]], ZWART, 2.5), l([[471, 196], [474, 180]], ZWART, 2.5)] },
        { zeg: 'Het neusgat is een klein schuin boogje, en de mond een zachte lijn.', doe: [l([[318, 268], [332, 258], [344, 266]], ZWART, 5), l([[304, 292], [356, 294], [404, 280]], ZWART, 3.5)] }] },
      { titel: 'De vlekken', doen: 'Teken hoekige vlekken in sepia en kleur ze in.', delen: [
        { zeg: 'Giraffenvlekken zijn geen ronde stippen. Het zijn hoekige vormen, met een smal geel paadje ertussen.', doe: VLEKKEN.map(v => l({ recht: v.concat([v[0]]) }, SEPIA, 3)) },
        { zeg: 'Kleur elke vlek met sepia. Neem de tijd, vlek per vlek.', doe: VLEKKEN.map((v, i) => t({ recht: v.concat([v[0]]) }, SEPIA, .8, { hoek: -40 - i * 7, len: 22 })) }] },
      { titel: 'De manen', doen: 'Zet korte haartjes langs de achterkant van de hals.', delen: [
        { zeg: 'Langs de achterkant van de hals groeien de manen. Zet korte haartjes, eerst met sepia.', doe: [{ op: 'vacht', knip: true, kool: true, v: { p: [[574, 168], [604, 176], [632, 340], [662, 480], [704, 706], [668, 710], [628, 486], [602, 344], [592, 232]], dicht: true }, kleur: SEPIA, basis: .65, hoek: -20, len: 30, dik: 3.5 }] },
        { zeg: 'Zet er een paar zwarte haartjes tussen, vooral bovenaan.', doe: [{ op: 'vacht', knip: true, kool: true, v: { p: [[574, 170], [600, 180], [628, 340], [650, 460], [628, 470], [602, 344], [592, 232]], dicht: true }, kleur: ZWART, basis: .45, hoek: -20, len: 26, dik: 3 }, t(O(650, 165, 28, 9), ZWART, .7, { hoek: -30, len: 16 })] }] },
      { titel: 'Het licht', doen: 'Zet wit op de snoet, de voorkant van de hals en in het oog.', delen: [
        { zeg: 'Kleur de snoet zacht wit, rond de mond.', doe: [t(G, WIT, 0, { vlekken: [[350, 282, 85, 44, 0, .85]], hoek: -20, len: 22 })] },
        { zeg: 'Zet een zachte witte streep langs de voorkant van de hals. Daar valt het licht.', doe: [l([[512, 318], [516, 400], [502, 500], [488, 610], [478, 700]], WIT, 13, .65)] },
        { zeg: 'Een wit puntje in het oog, en je giraf kijkt je aan. Knap gedaan!', doe: [t(O(461, 208, 4), WIT, 1, { stap: 2, len: 6 })] }] }
    ],
    check: ['De vlekken zijn hoekig', 'Tussen de vlekken zie je geel', 'De hoorntjes hebben een bolletje', 'Er zit een wit puntje in het oog'],
    aandacht: 'een giraffenkop met lange hals in zijaanzicht op geel papier: hoekige sepia vlekken met gele paadjes, hoorntjes met zwarte bolletjes, groot oog met wimpers, manen, wit licht op snoet en hals'
  });
})();
