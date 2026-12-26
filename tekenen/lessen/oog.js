(function () {
  const BOVEN = [[262, 432], [318, 352], [400, 276], [500, 244], [600, 256], [682, 306], [742, 372]];
  const ONDER = [[742, 372], [690, 436], [610, 484], [510, 500], [400, 488], [320, 456], [262, 432]];
  const OOG = [BOVEN, ONDER], IRIS = { ovaal: [506, 366, 128, 128, 0, 0, 360] }, PUPIL = { ovaal: [506, 366, 60, 62, 0, 0, 360] };
  const GLANS = { ovaal: [462, 316, 27, 22, -30, 0, 360] };
  const PLOOI = [[250, 392], [310, 302], [396, 226], [500, 192], [612, 206], [706, 262], [776, 336]];
  const veld = [[500, 150, -80], [350, 200, -120], [250, 300, -150], [200, 420, 175], [650, 170, -55], [760, 240, -35], [830, 360, 0], [300, 520, 140], [420, 570, 110], [560, 580, 80], [700, 520, 45], [790, 450, 20]];
  const RAND = { ovaal: [502, 370, 400, 300, -4, 0, 360] };
  LES({
    id: 'oog', groep: 'dieren', titel: 'Een glanzend dierenoog', minuten: 20, niveau: 2,
    leer: 'Een oog met een glanspunt laat elk dier leven.',
    nodig: ['potlood HB', 'zacht potlood 2B of 4B', 'gom', 'papier'],
    kijk: ['Waar zit het glanspunt?', 'Is het oogwit echt wit?', 'Welke plek is het allerdonkerst?'],
    zelf: 'Kijk in de spiegel en teken je eigen oog. Teken alleen wat je ziet, ook de weerspiegeling van het raam.',
    stappen: [
      { titel: 'De vorm van het oog', doen: 'Teken zacht een bol en daarover een amandelvorm.', delen: [
        { zeg: 'We tekenen het oog van een hond, heel groot. Een oog is eigenlijk een bol, waar de oogleden overheen liggen. Teken dus eerst een zachte cirkel.', doe: [{ op: 'hulp', v: { ovaal: [502, 372, 190, 180, 0] } }] },
        { zeg: 'Teken daarover de oogleden, in de vorm van een amandel. Links loopt hij lager uit, bij de traanhoek.', doe: [{ op: 'hulp', v: BOVEN }, { op: 'hulp', v: ONDER }] }] },
      { titel: 'Iris, pupil en glanspunt', doen: 'Teken twee cirkels in elkaar en een klein ovaaltje voor de glans.', delen: [
        { zeg: 'In het midden komt de iris. Dat is het gekleurde deel. Het bovenste ooglid bedekt er een stukje van.', doe: [{ op: 'lijn', v: { ovaal: [506, 366, 128, 128, 0, -58, 238] }, dik: 3 }] },
        { zeg: 'Daarin zit de pupil, precies in het midden.', doe: [{ op: 'lijn', v: { ovaal: [506, 366, 60, 62, 0] }, dik: 2.6 }] },
        { zeg: 'En nu het belangrijkste: teken linksboven een klein ovaaltje, half over de pupil. Dat is het glanspunt, en dat blijft helemaal wit.', doe: [{ op: 'lijn', v: { ovaal: [462, 316, 27, 22, -30] }, dik: 1.8, a: .6 }, { op: 'pijl', x: 250, y: 190, naar: [436, 302], tekst: 'blijft wit', van: .5 }] }] },
      { titel: 'De oogleden', doen: 'Trek het bovenste ooglid dik aan en teken de plooi erboven.', delen: [
        { zeg: 'Trek de oogleden nu goed aan. Bovenaan mag de lijn dik en donker zijn.', doe: [{ op: 'lijn', v: BOVEN, dik: 9 }, { op: 'lijn', v: ONDER, dik: 5 }] },
        { zeg: 'Boven het ooglid loopt een plooi die dezelfde boog volgt.', doe: [{ op: 'lijn', v: PLOOI, dik: 3, a: .8 }] },
        { zeg: 'Gom de hulplijnen weg.', doe: [{ op: 'gomhulp' }] }] },
      { titel: 'De pupil', doen: 'Maak de pupil zo donker mogelijk, rond het glanspunt.', delen: [
        { zeg: 'Neem je zachte potlood en maak de pupil zo donker als je kunt. Blijf uit het glanspunt!', doe: [{ op: 'toon', v: PUPIL, buiten: [GLANS], basis: .95, stap: 4, len: 18 }, { op: 'toon', v: PUPIL, buiten: [GLANS], basis: .95, stap: 4, len: 18, hoek: 40, samen: true }] }] },
      { titel: 'De iris', doen: 'Teken streepjes van de pupil naar buiten, met een donkere rand.', delen: [
        { zeg: 'In de iris lopen de streepjes van de pupil naar buiten, zoals de spaken van een wiel.', doe: [{ op: 'toon', v: IRIS, buiten: [PUPIL, GLANS, [PLOOI, { recht: [[776, 336], [742, 372]] }, BOVEN.slice().reverse()]], basis: .28, veld: Array.from({ length: 16 }, (_, i) => { const h = i * Math.PI / 8; return [506 + 95 * Math.cos(h), 366 + 95 * Math.sin(h), (i * 22.5) % 180]; }).map(a => [a[0], a[1], a[2]]), stap: 5, len: 24 }] },
        { zeg: 'Maak de buitenste rand donker, en ook het stuk vlak onder het bovenste ooglid. Daar valt schaduw.', doe: [{ op: 'toon', v: OOG, buiten: [GLANS, PUPIL], basis: 0, vlekken: [[506, 262, 170, 62, 2, .85], [392, 372, 24, 100, 8, .45], [620, 372, 24, 100, -8, .5], [506, 484, 90, 16, 0, .5]], hoek: 80, stap: 5, len: 20 }] },
        { zeg: 'Onderaan in de iris blijft het lichter. Haal er met je gom wat weg. Zie je hoe het oog begint te gloeien?', doe: [{ op: 'gom', v: IRIS, buiten: [PUPIL], basis: 0, vlekken: [[540, 452, 60, 22, -14, .7]], hoek: 70, stap: 5, len: 18 }] }] },
      { titel: 'Het oogwit is niet wit', doen: 'Geef de hoeken van het oog een zachte schaduw.', delen: [
        { zeg: 'De hoeken van het oog lijken wit, maar er ligt altijd wat schaduw op. Geef ze een lichte, grijze laag. Zo wordt het een bol.', doe: [{ op: 'toon', v: OOG, buiten: [IRIS], basis: .16, vlekken: [[280, 425, 70, 50, 0, .5], [730, 372, 50, 60, 0, .45]], hoek: -40, stap: 5.5, len: 20 }] }] },
      { titel: 'Haartjes errond', doen: 'Teken haartjes die van het oog weg groeien.', delen: [
        { zeg: 'Rond het oog groeien haartjes, altijd van het oog weg. Vlak bij het oog zijn ze kort en donker.', doe: [{ op: 'vacht', v: RAND, buiten: [OOG], basis: 0, vlekken: [[502, 370, 330, 240, -4, .75]], veld, stap: 8, len: 28, dik: 2.2 }] },
        { zeg: 'Maak de plooi boven het oog extra donker, dan ligt het oog mooi diep.', doe: [{ op: 'vacht', v: RAND, buiten: [OOG], basis: 0, vlekken: [[390, 236, 120, 34, -36, .6], [560, 200, 170, 30, 10, .6], [720, 290, 90, 30, 40, .5], [270, 420, 60, 44, 0, .6], [560, 506, 200, 22, -8, .5]], veld, stap: 6, len: 22 }] },
        { zeg: 'Leg er je hand eens naast en kijk van ver. Het lijkt wel of de hond terugkijkt!' }] }
    ],
    check: ['Het glanspunt is helemaal wit', 'De pupil is het donkerste stuk', 'Onder het bovenste ooglid ligt schaduw', 'De haartjes groeien van het oog weg'],
    aandacht: 'een groot hondenoog: amandelvormige oogleden over een bol, ronde iris deels bedekt door het bovenste ooglid, zeer donkere pupil, wit glanspunt, schaduw onder het bovenste ooglid, lichtere onderkant van de iris, haartjes die van het oog weg groeien'
  });
})();
