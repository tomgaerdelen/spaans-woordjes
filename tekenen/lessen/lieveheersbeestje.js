(function () {
  const ROOD = '#c8202f', GEEL = '#e8ae10', GROEN = '#4f8a3a', BRUIN = '#8a5a2b', ORANJE = '#d9661f', BLAUW = '#3f7fbf';
  const O = (x, y, r, ry, rot) => ({ ovaal: [x, y, r, ry || r, rot || 0, 0, 360] });
  const V = p => ({ p, dicht: true });
  const R = p => ({ recht: p.concat([p[0]]) });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const t = (v, kleur, basis, o) => Object.assign({ op: 'toon', v, kleur, basis }, o);
  const LIJF = O(500, 420, 200, 185);
  const KOP = [[398, 262], [410, 200], [460, 165], [540, 165], [590, 200], [602, 262]];
  const STIP = [[420, 350, 34], [590, 352, 34], [380, 462, 30], [620, 460, 30], [446, 540, 26], [556, 540, 26]];
  const BLAD = V([[150, 560], [260, 380], [470, 190], [720, 180], [880, 140], [850, 340], [760, 540], [540, 650], [320, 640]]);
  LES({
    id: 'lieveheersbeestje', groep: 'bloemen', titel: 'Lieveheersbeestje', minuten: 15, niveau: 1,
    leer: 'Je bouwt een diertje op uit rondjes en boogjes.',
    nodig: ['potlood HB', 'rood, groen en zwart kleurpotlood', 'papier'],
    kijk: ['Welke vorm heeft het lijfje?', 'Zijn de stippen links en rechts gelijk?', 'Hoeveel pootjes heeft het?'],
    zelf: 'Teken een heel gezin: een groot lieveheersbeestje en twee kleintjes, elk met een ander aantal stippen.',
    stappen: [
      { titel: 'Lijfje en kop', doen: 'Teken een grote ronde vorm met een halve cirkel erboven.', delen: [
        { zeg: 'Een lieveheersbeestje begint met een grote ronde vorm. Draai je potlood rustig twee keer rond.', doe: [l(LIJF)] },
        { zeg: 'Boven op het lijfje komt de kop: een halve cirkel, als een mutsje.', doe: [l(KOP)] }] },
      { titel: 'Vleugels en stippen', doen: 'Trek een lijn in het midden en teken de stippen.', delen: [
        { zeg: 'Trek een lijn van boven naar onder. Nu heeft het beestje twee vleugels.', doe: [l([[500, 238], [500, 604]])] },
        { zeg: 'Teken op elke vleugel drie ronde stippen. Zet ze links en rechts even hoog.', doe: STIP.map(([x, y, r]) => l(O(x, y, r))) }] },
      { titel: 'Sprieten en pootjes', doen: 'Geef het twee sprieten en zes pootjes.', delen: [
        { zeg: 'Twee sprieten op de kop, met een bolletje aan het einde.', doe: [l([[455, 168], [430, 118], [390, 98]]), l([[545, 168], [570, 118], [610, 98]]), t(O(384, 96, 12), undefined, 1, { stap: 3, len: 10 }), t(O(616, 96, 12), undefined, 1, { stap: 3, len: 10 })] },
        { zeg: 'Aan elke kant drie korte pootjes met een knikje.', doe: [[[314, 360], [262, 344], [240, 310]], [[300, 430], [246, 436], [222, 466]], [[332, 520], [288, 548], [284, 590]]].flatMap(p => [l({ recht: p }, { dik: 6 }), l({ recht: p.map(([x, y]) => [1000 - x, y]) }, { dik: 6 })]) }] },
      { titel: 'Kleuren', doen: 'Kleur de vleugels rood, de kop en de stippen zwart en het blad groen.', delen: [
        { zeg: 'Kleur de vleugels rood. Ga om de stippen heen.', doe: [t(LIJF, ROOD, .7, { buiten: [V(KOP)].concat(STIP.map(([x, y, r]) => O(x, y, r))), hoek: -45 })] },
        { zeg: 'De kop en de stippen worden zwart. Laat in de kop twee witte oogjes vrij.', doe: [t(V(KOP), undefined, 1, { buiten: [O(455, 220, 15), O(545, 220, 15)], hoek: -30 })].concat(STIP.map(([x, y, r]) => t(O(x, y, r), undefined, 1, { hoek: -45, len: 18 }))) },
        { zeg: 'Teken er een groot blad onder en kleur het groen. Wat zit dat beestje daar mooi!', doe: [l(BLAD, { buiten: [LIJF, V(KOP)] }), l([[150, 560], [90, 610]], { dik: 7 }), t(BLAD, GROEN, .4, { buiten: [LIJF, V(KOP)], hoek: 30, len: 50 })] }] }
    ],
    check: ['Het lijfje is mooi rond', 'De lijn staat in het midden', 'De stippen staan links en rechts gelijk', 'Er zijn zes pootjes'],
    aandacht: 'een lieveheersbeestje van boven: rond lijf in rood met middenlijn en drie zwarte stippen per vleugel, zwarte kop met oogjes, twee sprieten, zes pootjes, groen blad eronder'
  });
})();
