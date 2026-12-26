(function () {
  const R = (a, b, c, d) => ({ recht: [[a, b], [c, b], [c, d], [a, d], [a, b]] });
  const K = { recht: [[170, 50], [830, 50], [830, 700], [170, 700], [170, 50]] };
  const ZIT = { recht: [[322, 392], [678, 392], [716, 444], [284, 444], [322, 392]] };
  const DEEL = [R(336, 88, 368, 392), R(632, 88, 664, 392), R(368, 104, 632, 146), R(368, 200, 632, 234), R(368, 288, 632, 322), ZIT, R(296, 444, 330, 672), R(670, 444, 704, 672), R(372, 444, 396, 628), R(604, 444, 628, 628), R(330, 548, 670, 572)];
  const GAT = [R(368, 146, 632, 200), R(368, 234, 632, 288), R(368, 322, 632, 392)];
  const ONDER = [R(330, 444, 372, 548), R(396, 444, 604, 548), R(628, 444, 670, 548), R(330, 572, 372, 672), R(396, 572, 604, 672), R(628, 572, 670, 672)];
  const vul = (v, h) => ({ op: 'toon', v, basis: .62, hoek: h || -50, stap: 6 });
  LES({
    id: 'restvorm', groep: 'kijken', titel: 'De vorm van de lucht', minuten: 15, niveau: 2,
    leer: 'Je tekent een stoel door de lege stukken ertussen te tekenen.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'papier', 'een echte stoel met spijlen'],
    kijk: ['Kijk niet naar de stoel, maar naar de lucht tussen de spijlen. Welke vorm heeft ze?', 'Is het gat onder de zitting hoger of breder?', 'Zijn alle gaten in de rugleuning even groot?'],
    zelf: 'Zet een andere stoel voor je, een plant met veel stelen, of een fiets. Teken alleen de lege stukken en kleur ze donker. Kijk daarna wat er tevoorschijn komt.',
    stappen: [
      { titel: 'Het kader', doen: 'Teken een kader. Daar past de hele stoel in.', delen: [
        { zeg: 'Een stoel tekenen is lastig, want je hoofd zegt: een stoel heeft vier poten die even lang zijn. Maar zo zie je hem bijna nooit!', doe: [] },
        { zeg: 'Daarom gebruiken tekenaars een truc. Ze tekenen niet de stoel, maar de stukken lucht errond. Begin met een kader.', doe: [{ op: 'lijn', v: K, dik: 2.6, a: .7 }] }] },
      { titel: 'De lucht in de rugleuning', doen: 'Teken de gaten tussen de spijlen en maak ze donker.', delen: [
        { zeg: 'Kijk naar het bovenste gat tussen de spijlen. Vergeet dat het een stoel is. Je ziet gewoon een lange, liggende rechthoek.', doe: [{ op: 'lijn', v: GAT[0], dik: 2.4 }, vul(GAT[0])] },
        { zeg: 'Hoe groot is het volgende gat? Vergelijk het met het eerste. Teken het eronder, met net genoeg wit ertussen.', doe: [{ op: 'lijn', v: GAT[1], dik: 2.4 }, vul(GAT[1])] },
        { zeg: 'Het onderste gat is het hoogste van de drie.', doe: [{ op: 'lijn', v: GAT[2], dik: 2.4 }, vul(GAT[2])] }] },
      { titel: 'De lucht tussen de poten', doen: 'Teken de gaten tussen de poten. Let op hoe breed elk gat is.', delen: [
        { zeg: 'Tussen de poten zitten zes stukken lucht. Naast de voorste poten zijn ze smal, en in het midden heel breed.', doe: ONDER.slice(0, 3).flatMap(v => [{ op: 'lijn', v, dik: 2.4 }, vul(v)]) },
        { zeg: 'Onder de dwarslat gaat het verder. De achterste poten lijken korter, want die staan verder weg.', doe: ONDER.slice(3).map(v => ({ op: 'toon', v, buiten: DEEL, basis: .62, hoek: -50, stap: 6 })) }] },
      { titel: 'De lucht rond de stoel', doen: 'Maak alles tussen de stoel en het kader donker.', delen: [
        { zeg: 'Nu nog de lucht tussen de stoel en het kader. Volg de rand van die donkere vorm, en niet de rand van de stoel.', doe: [{ op: 'toon', v: K, buiten: [...DEEL, ...GAT, ...ONDER], basis: .62, hoek: -50, stap: 6 }] },
        { zeg: 'En kijk eens, daar staat hij! Je hebt geen enkele poot getekend, en toch klopt de stoel.', doe: [] },
        { zeg: 'Gebruik deze truc altijd als iets niet lukt. Kijk dan naar de lucht tussen de benen van een paard, of tussen de takken van een boom.', doe: [] }] }
    ],
    check: ['Ik keek naar de gaten, niet naar de stoel', 'De gaten zijn verschillend van grootte', 'De stoel is wit gebleven'],
    aandacht: 'een oefening met restvormen: een kader waarin de lege ruimtes rond en tussen de delen van een stoel donker zijn, zodat de stoel wit overblijft. Beoordeel of de vormen van de tussenruimtes en hun verhoudingen kloppen; textuur = hoe egaal de donkere vlakken zijn'
  });
})();
