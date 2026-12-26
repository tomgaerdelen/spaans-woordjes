(function () {
  const ROOD = '#c8202f', GEEL = '#e8ae10', GROEN = '#4f8a3a', BRUIN = '#8a5a2b', ORANJE = '#d9661f', BLAUW = '#3f7fbf';
  const O = (x, y, r, ry) => ({ ovaal: [x, y, r, ry || r, 0, 0, 360] });
  const V = p => ({ p, dicht: true });
  const R = p => ({ recht: p.concat([p[0]]) });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', v, kleur, basis }, o);
  const MUUR = R([[300, 370], [700, 370], [700, 640], [300, 640]]), DAK = R([[255, 372], [500, 170], [745, 372]]), SCHOUW = R([[612, 190], [662, 190], [662, 320], [612, 290]]);
  const DEUR = [[458, 640], [458, 530], [470, 500], [500, 488], [530, 500], [542, 530], [542, 640]];
  const RAAM = [R([[335, 425], [420, 425], [420, 505], [335, 505]]), R([[580, 425], [665, 425], [665, 505], [580, 505]])], ROND = O(500, 290, 36);
  const ZON = O(150, 140, 58);
  LES({
    id: 'huisje', groep: 'gebouwen', titel: 'Een knus huisje', minuten: 20, niveau: 1,
    leer: 'Je bouwt een huisje met een vierkant, een driehoek en rechthoeken.',
    nodig: ['potlood HB', 'lat', 'rood, geel, bruin, blauw en groen kleurpotlood', 'papier'],
    kijk: ['Welke vorm heeft het dak?', 'Staan de ramen even hoog?', 'Steekt het dak uit of niet?'],
    zelf: 'Teken je eigen huis of je droomhuis. Hoeveel ramen heeft het, en wie kijkt er naar buiten?',
    stappen: [
      { titel: 'Muur en dak', doen: 'Teken een grote rechthoek met een driehoek erop.', delen: [
        { zeg: 'We beginnen met de muur, een grote rechthoek in het midden. Gebruik je lat gerust.', doe: [l(MUUR)] },
        { zeg: 'Daarop komt het dak, een driehoek die links en rechts een beetje uitsteekt.', doe: [l(DAK)] },
        { zeg: 'Teken rechts op het dak een schoorsteen. Onderaan volgt hij de schuine lijn van het dak.', doe: [l(SCHOUW)] }] },
      { titel: 'Deur en ramen', doen: 'Teken een ronde deur, twee ramen en een rond raampje.', delen: [
        { zeg: 'De deur staat in het midden en is bovenaan rond. Zet er een klinkje op.', doe: [l(DEUR), l(O(524, 570, 7))] },
        { zeg: 'Links en rechts komt een raam met een kruis erin. Let op dat ze even hoog staan.', doe: RAAM.map(r => l(r)).concat([377, 622].flatMap(x => [l({ recht: [[x, 425], [x, 505]] }, { dik: 2.6 }), l({ recht: [[x - 42, 465], [x + 42, 465]] }, { dik: 2.6 })])) },
        { zeg: 'Onder het dak past nog een rond raampje.', doe: [l(ROND), l({ recht: [[500, 254], [500, 326]] }, { dik: 2.6 }), l({ recht: [[464, 290], [536, 290]] }, { dik: 2.6 })] }] },
      { titel: 'De tuin', doen: 'Teken de grond, een pad, rook en een zon.', delen: [
        { zeg: 'Trek de grond, en een pad dat breder wordt naar voren. Zo lijkt het dat je ernaartoe kan wandelen.', doe: [l([[60, 642], [300, 640]]), l([[700, 640], [940, 636]]), l([[466, 642], [440, 690], [390, 735]]), l([[536, 642], [580, 690], [650, 735]])] },
        { zeg: 'Uit de schoorsteen komt rook, in steeds grotere wolkjes. Teken ook een zon.', doe: [[640, 160, 20], [672, 122, 28], [722, 92, 36]].map(([x, y, r]) => l(O(x, y, r), { dik: 2.4 })).concat([l(ZON)], Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return l([[150 + 72 * Math.cos(a), 140 + 72 * Math.sin(a)], [150 + 100 * Math.cos(a), 140 + 100 * Math.sin(a)]], { dik: 4 }); })) }] },
      { titel: 'Kleuren', doen: 'Kleur het dak rood, de muur geel en de deur bruin.', delen: [
        { zeg: 'Kleur het dak rood. Ga om het ronde raampje heen.', doe: [t(DAK, ROOD, .65, { buiten: [ROND, SCHOUW], hoek: -40 }), t(SCHOUW, BRUIN, .6, { hoek: -40 })] },
        { zeg: 'De muur zacht geel, de deur bruin en de ramen blauw.', doe: [t(MUUR, GEEL, .3, { buiten: [V(DEUR)].concat(RAAM), hoek: -60 }), t(V(DEUR), BRUIN, .75, { buiten: [O(524, 570, 8)], hoek: 85 }), t(RAAM[0], BLAUW, .4), t(RAAM[1], BLAUW, .4), t(ROND, BLAUW, .4), t(ZON, GEEL, .8)] },
        { zeg: 'Het gras groen, en klaar. Daar zou je zo willen wonen!', doe: [t(V([[60, 646], [300, 642], [462, 646], [390, 735], [60, 730]]), GROEN, .4, { hoek: 80, len: 24 }), t(V([[540, 646], [700, 642], [940, 640], [940, 730], [650, 735]]), GROEN, .4, { hoek: 80, len: 24 })] }] }
    ],
    check: ['Het dak steekt aan beide kanten uit', 'De twee ramen staan even hoog', 'De deur staat in het midden', 'Het pad wordt breder naar voren'],
    aandacht: 'een eenvoudig huisje van voren: rechthoekige muur, driehoekig dak met schoorsteen en rook, ronde deur, twee ramen met kruis, rond raampje, pad, zon, ingekleurd'
  });
})();
