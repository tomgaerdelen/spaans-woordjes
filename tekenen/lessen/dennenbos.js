(function () {
  const ROOD = '#c8202f', GEEL = '#e8ae10', GROEN = '#4f8a3a', BRUIN = '#8a5a2b', ORANJE = '#d9661f', BLAUW = '#3f7fbf';
  const O = (x, y, r, ry, rot) => ({ ovaal: [x, y, r, ry || r, rot || 0, 0, 360] });
  const V = p => ({ p, dicht: true });
  const R = p => ({ recht: p.concat([p[0]]) });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', v, kleur, basis }, o);
  const DEN = (x, top, b, h) => R([[x, top], [x + b * .5, top + h * .34], [x + b * .26, top + h * .34], [x + b * .74, top + h * .66], [x + b * .46, top + h * .66], [x + b, top + h], [x - b, top + h], [x - b * .46, top + h * .66], [x - b * .74, top + h * .66], [x - b * .26, top + h * .34], [x - b * .5, top + h * .34]]);
  const GROOT = DEN(480, 130, 160, 470), LINKS = DEN(235, 270, 110, 320), RECHTS = DEN(745, 320, 95, 270);
  const STAMMEN = [R([[456, 600], [504, 600], [504, 660], [456, 660]]), R([[219, 590], [251, 590], [251, 636], [219, 636]]), R([[731, 590], [759, 590], [759, 630], [731, 630]])];
  LES({
    id: 'dennenbos', groep: 'landschap', titel: 'Drie dennen', minuten: 20, niveau: 1,
    leer: 'Je maakt bomen uit driehoeken en ziet dat groot dichtbij lijkt.',
    nodig: ['potlood HB', 'groen, bruin en geel kleurpotlood', 'papier'],
    kijk: ['Welke boom lijkt het dichtst bij?', 'Uit welke vormen is een den gemaakt?', 'Waar is de boom het donkerst?'],
    zelf: 'Teken een heel bos met kleine dennen achteraan en grote vooraan.',
    stappen: [
      { titel: 'De grote den', doen: 'Teken drie driehoeken boven elkaar.', delen: [
        { zeg: 'Een den is gemaakt van driehoeken boven elkaar, als een trapje. Begin bij de top en ga links en rechts om beurten naar beneden.', doe: [l(GROOT)] },
        { zeg: 'Onderaan komt een korte, dikke stam.', doe: [l(STAMMEN[0])] }] },
      { titel: 'Twee kleinere dennen', doen: 'Teken links en rechts een kleinere den.', delen: [
        { zeg: 'Links komt een kleinere den, op dezelfde manier.', doe: [l(LINKS, { buiten: [GROOT] }), l(STAMMEN[1])] },
        { zeg: 'Rechts de kleinste. Omdat hij kleiner is, lijkt hij verder weg.', doe: [l(RECHTS, { buiten: [GROOT] }), l(STAMMEN[2])] }] },
      { titel: 'Grond en maan', doen: 'Teken de grond, een maan en een paar sterren.', delen: [
        { zeg: 'Trek een golvende lijn voor de sneeuw op de grond.', doe: [l([[80, 668], [250, 644], [430, 666], [600, 650], [760, 638], [920, 664]])] },
        { zeg: 'Teken rechtsboven een maan en hier en daar een ster.', doe: [l(O(800, 140, 50))].concat([[140, 120], [300, 180], [640, 100], [890, 290], [110, 300]].flatMap(([x, y]) => [l([[x - 12, y], [x + 12, y]], { dik: 2.4 }), l([[x, y - 12], [x, y + 12]], { dik: 2.4 })])) }] },
      { titel: 'Kleuren', doen: 'Kleur de dennen groen, rechts donkerder, de stammen bruin en de maan geel.', delen: [
        { zeg: 'Kleur de grote den groen met streepjes schuin naar beneden. De rechterkant maak je donkerder.', doe: [t(GROOT, GROEN, .45, { vlekken: [[590, 450, 110, 260, 0, .95]], hoek: 60 })] },
        { zeg: 'Doe hetzelfde bij de twee andere. Druk bij de verste wat zachter.', doe: [t(LINKS, GROEN, .5, { buiten: [GROOT], vlekken: [[310, 500, 80, 180, 0, .85]], hoek: 60 }), t(RECHTS, GROEN, .35, { buiten: [GROOT], hoek: 60 })] },
        { zeg: 'De stammen worden bruin en de maan geel. Een stil winterbos, heel mooi!', doe: STAMMEN.map(s => t(s, BRUIN, .9, { hoek: 85, len: 20 })).concat([t(O(800, 140, 48), GEEL, .65)]) }] }
    ],
    check: ['Elke den heeft drie lagen', 'De grootste staat vooraan in het midden', 'De rechterkant is donkerder', 'De stammen staan onder het midden'],
    aandacht: 'drie dennen uit getrapte driehoeken, een grote in het midden en twee kleinere, korte stammen, golvende grond, maan en sterren, groen met donkere rechterkant'
  });
})();
