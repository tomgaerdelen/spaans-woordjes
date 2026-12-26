(function () {
  const r = VORM.toeval(41), T = [[], [], [], [], [], []];
  // een tak splitst telkens in twee: een Y
  (function tak(x, y, h, l, w, d) {
    const a = h * Math.PI / 180, k = (r() - .5) * .28, ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l;
    T[d].push({ v: [[x, y], [x + Math.cos(a - k) * l * .5, y + Math.sin(a - k) * l * .5], [ex, ey]], w });
    if (d === 5) return;
    const s = d === 0 ? 27 : 24 + r() * 10, op = -90 - h;
    for (const z of [-1, 1]) tak(ex, ey, h + z * s * (.75 + r() * .5) + op * .12, l * (d === 0 ? .74 : .7 + r() * .16), w * .66, d + 1);
    if (d > 0 && d < 4) { const m = .45 + r() * .2, z = r() > .5 ? 1 : -1; tak(x + Math.cos(a) * l * m, y + Math.sin(a) * l * m, h + z * (38 + r() * 14), l * .55, w * .42, Math.min(5, d + 2)); }
  })(500, 650, -90, 176, 44, 0);
  const lijn = (t, o) => ({ op: 'lijn', kort: true, v: t.v, dik: t.w, dun: .68, spits: false, ...o });
  const VOETL = [[486, 560], [474, 616], [446, 656], [404, 672]], VOETR = [[514, 560], [528, 616], [556, 654], [600, 670]], VOET = [VOETL, [[404, 672], [500, 664], [600, 670]], VORM.omk(VOETR)];
  const MAAN = { ovaal: [772, 176, 62, 62, 0, 0, 360] }, LUCHT = { recht: [[40, 40], [960, 40], [960, 640], [40, 640], [40, 40]] }, GROND = [[40, 652], [260, 636], [500, 646], [760, 632], [960, 648]];
  LES({
    id: 'winterboom', groep: 'landschap', titel: 'Boom in de winter', minuten: 20, niveau: 1,
    leer: 'Je leert hoe een boom groeit: dik wordt dun, en elke tak splitst in twee.',
    nodig: ['potlood HB', 'zacht potlood 4B', 'papier', 'een boom die je door het raam ziet'],
    kijk: ['Welke tak is het dikst, en welke het dunst?', 'Zoek de letter Y in de boom. Hoeveel vind je er?', 'Groeien de takken recht omhoog, of schuin?'],
    zelf: 'Kijk door het raam of ga naar buiten, en teken een echte boom zonder bladeren. Volg eerst de stam met je ogen, dan de dikste takken. Klopt het dat elke tak dunner is dan de vorige?',
    stappen: [
      { titel: 'De stam', doen: 'Teken een stam die onderaan breder wordt.', delen: [
        { zeg: 'Veel kinderen tekenen een boom als een paal met een wolk erop. Een echte boom groeit anders. In de winter zie je dat het best.', doe: [] },
        { zeg: 'Begin onderaan. De stam staat stevig in de grond en is daar het breedst. Druk hard met een zacht potlood.', doe: [{ op: 'lijn', v: GROND, dik: 2.4, a: .5 }, ...T[0].map(t => lijn(t, { kort: false })), { op: 'toon', v: VOET, basis: .95, hoek: 80, stap: 5, laag: 'lijn' }] }] },
      { titel: 'De eerste Y', doen: 'Splits de stam in twee dikke takken, en elke tak nog eens.', delen: [
        { zeg: 'Boven splitst de stam in twee, zoals de letter Y. Elke tak is dunner dan de stam.', doe: T[1].map(t => lijn(t, { kort: false })) },
        { zeg: 'En elke tak wordt weer een Y. Teken altijd van dik naar dun, en van binnen naar buiten. Zo groeit de boom ook.', doe: T[2].map(t => lijn(t)) }] },
      { titel: 'Steeds dunner', doen: 'Laat elke tak opnieuw splitsen. Druk elke keer wat zachter.', delen: [
        { zeg: 'Ga zo verder. Druk telkens een beetje zachter. Maak de Y soms breed en soms smal, want geen twee takken zijn gelijk.', doe: T[3].map(t => lijn(t)) },
        { zeg: 'Takken mogen elkaar gerust kruisen. In het echt doen ze dat ook.', doe: T[4].map(t => lijn(t)) }] },
      { titel: 'De fijnste twijgjes', doen: 'Zet aan elk uiteinde twee heel dunne twijgjes.', delen: [
        { zeg: 'De laatste twijgjes zijn zo dun als haren. Laat je potlood op het einde van het papier komen, dan worden ze vanzelf spits.', doe: T[5].map(t => lijn(t, { dik: Math.max(1.8, t.w), dun: .3 })) }] },
      { titel: 'Maan en lucht', doen: 'Teken een maan en maak de lucht zacht grijs errond.', delen: [
        { zeg: 'Teken een cirkel voor de maan. We kleuren de maan niet, maar wel de lucht errond.', doe: [{ op: 'lijn', v: MAAN, dik: 1.8, a: .4 }, { op: 'toon', v: LUCHT, buiten: [MAAN], basis: .34, vlekken: [[772, 176, 210, 210, 0, -.3], [120, 120, 420, 320, 0, .3], [500, 660, 700, 160, 0, -.26]], hoek: -28, len: 40, stap: 9 }] },
        { zeg: 'Trek een beetje schaduw op de grond, en enkele grassprietjes. Je winterboom is klaar!', doe: [{ op: 'toon', v: { recht: [[40, 640], [960, 640], [960, 720], [40, 720], [40, 640]] }, basis: 0, vlekken: [[440, 676, 340, 26, 2, .85], [200, 690, 260, 22, 0, .3], [760, 680, 240, 20, 0, .3]], hoek: 3, len: 34 }, { op: 'haren', v: GROND, hoek: -84, len: 13, stap: 15, dik: 2 }] }] }
    ],
    check: ['De stam is onderaan het breedst', 'Elke tak is dunner dan de tak waaruit hij groeit', 'Ik zie overal de letter Y', 'De maan is wit gebleven'],
    aandacht: 'een kale winterboom als donker silhouet: stam die onderaan verbreedt, takken die telkens in een Y splitsen en stap voor stap dunner worden tot fijne twijgjes, niet symmetrisch, met een witte maan in een zacht grijze lucht. Textuur = de fijne twijgjes'
  });
})();
