(function () {
  const ROOD = '#c8202f', GEEL = '#e8ae10', GROEN = '#4f8a3a', BRUIN = '#8a5a2b', ORANJE = '#d9661f', BLAUW = '#3f7fbf';
  const O = (x, y, r, ry, rot) => ({ ovaal: [x, y, r, ry || r, rot || 0, 0, 360] });
  const V = p => ({ p, dicht: true });
  const R = p => ({ recht: p.concat([p[0]]) });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', v, kleur, basis }, o);
  const HART = O(500, 255, 88);
  const BLAADJE = a => { const c = Math.cos(a), s = Math.sin(a), P = (r, z) => [500 + r * c - z * s, 255 + r * s + z * c]; return V([P(86, -26), P(130, -34), P(182, 0), P(130, 34), P(86, 26)]); };
  const KRANS = Array.from({ length: 14 }, (_, i) => BLAADJE(i / 14 * Math.PI * 2 - Math.PI / 2));
  const BL = V([[492, 540], [430, 480], [340, 470], [290, 500], [350, 560], [430, 575]]), BR = V([[508, 600], [570, 530], [660, 520], [712, 548], [652, 612], [572, 632]]);
  LES({
    id: 'zonnebloem', groep: 'bloemen', titel: 'Zonnebloem', minuten: 20, niveau: 1,
    leer: 'Je tekent een bloem vanuit het midden naar buiten.',
    nodig: ['potlood HB', 'geel, bruin en groen kleurpotlood', 'papier'],
    kijk: ['Wat staat er in het midden?', 'Welke vorm heeft een bloemblaadje?', 'Hoe dik is de steel?'],
    zelf: 'Teken drie zonnebloemen naast elkaar: een hoge, een lage en eentje die opzij kijkt.',
    stappen: [
      { titel: 'Het hart', doen: 'Teken een rondje bovenaan in het midden van je blad.', delen: [
        { zeg: 'We beginnen in het midden van de bloem. Teken bovenaan je blad een flink rondje. Laat er ruimte rond.', doe: [l(HART)] },
        { zeg: 'Trek daarin schuine lijntjes in twee richtingen. Zo krijg je ruitjes, waar de pitten zitten.', doe: [-60, -30, 0, 30, 60].flatMap(d => { const h = Math.sqrt(80 * 80 - d * d) * .7; return [l([[500 + d - h, 255 - h], [500 + d + h, 255 + h]], { dik: 2 }), l([[500 + d + h, 255 - h], [500 + d - h, 255 + h]], { dik: 2 })]; }) }] },
      { titel: 'De blaadjes', doen: 'Teken rond het hart puntige blaadjes.', delen: [
        { zeg: 'Teken eerst vier blaadjes: boven, onder, links en rechts. Elk blaadje eindigt in een punt.', doe: [0, 3, 7, 10].map(i => l(KRANS[i], { buiten: [HART] })) },
        { zeg: 'Vul nu de plaatsen ertussen met nog meer blaadjes, tot de krans vol is.', doe: [1, 2, 4, 5, 6, 8, 9, 11, 12, 13].map(i => l(KRANS[i], { buiten: [HART] })) }] },
      { titel: 'Steel en bladeren', doen: 'Teken een dikke steel met twee grote bladeren.', delen: [
        { zeg: 'De steel is dik en sterk. Trek twee lijnen naast elkaar naar beneden.', doe: [l([[490, 440], [486, 560], [492, 700]]), l([[512, 440], [508, 560], [516, 700]])] },
        { zeg: 'Teken links en rechts een groot blad in de vorm van een hart, met een nerf in het midden.', doe: [l(BL), l(BR), l([[490, 545], [400, 520], [310, 502]], { dik: 2.4 }), l([[510, 605], [600, 570], [692, 548]], { dik: 2.4 })] }] },
      { titel: 'Kleuren', doen: 'Kleur de blaadjes geel, het hart bruin en de steel groen.', delen: [
        { zeg: 'Kleur elk blaadje geel, van het hart naar de punt.', doe: KRANS.map((b, i) => t(b, GEEL, .75, { buiten: [HART], hoek: i / 14 * 360 - 90, len: 30 })) },
        { zeg: 'Het hart wordt bruin. Druk rechtsonder harder, dan lijkt het bol.', doe: [t(HART, BRUIN, .55, { vlekken: [[540, 300, 80, 70, 0, .9]] })] },
        { zeg: 'Kleur de steel en de bladeren groen. Jouw zonnebloem straalt!', doe: [t(R([[490, 442], [512, 442], [508, 560], [516, 698], [492, 698], [486, 560]]), GROEN, .8, { hoek: 85 }), t(BL, GROEN, .55, { hoek: 25 }), t(BR, GROEN, .55, { hoek: -25 })] }] }
    ],
    check: ['Het hart is rond', 'De blaadjes wijzen allemaal naar buiten', 'De steel is dik', 'Ik bleef binnen de lijnen'],
    aandacht: 'een zonnebloem van voren: rond bruin hart met ruitjes, krans van puntige gele blaadjes die vanuit het midden wijzen, dikke groene steel met twee grote bladeren'
  });
})();
