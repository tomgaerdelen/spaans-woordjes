(function () {
  const { toeval, omk } = VORM, WL = 430;
  const V = { recht: [[30, 330], [110, 270], [170, 296], [260, 214], [330, 262], [420, 196], [520, 268], [620, 210], [700, 262], [800, 200], [890, 268], [970, 230]] };
  const B1 = [[30, 372], [110, 330], [190, 262], [252, 186], [300, 118], [344, 160], [372, 206], [436, 262], [500, 322], [570, 380], [640, WL]], B2 = [[470, WL], [540, 380], [610, 330], [672, 252], [730, 180], [768, 218], [806, 276], [880, 330], [970, 372]];
  const R = p => ({ recht: p }), sl = (p, y) => R([...p, [p[p.length - 1][0], y], [p[0][0], y], p[0]]);
  const F1 = sl(B1, WL), F2 = sl(B2, WL), FV = sl(V.recht, WL);
  // schaduwkant: rechts van de bergkam
  const S1 = R([[300, 118], [344, 160], [372, 206], [436, 262], [500, 322], [570, 380], [640, WL], [380, WL], [350, 372], [366, 316], [318, 268], [332, 212], [296, 176], [300, 118]]);
  const S2 = R([[730, 180], [768, 218], [806, 276], [880, 330], [970, 372], [970, WL], [790, WL], [770, 374], [788, 322], [742, 282], [752, 236], [724, 214], [730, 180]]);
  const SN1 = R([[228, 220], [250, 236], [262, 214], [282, 246], [300, 212], [322, 252], [340, 216], [358, 236], [380, 214]]), SN2 = R([[676, 248], [694, 262], [708, 240], [726, 272], [742, 240], [758, 262], [784, 244]]);
  const om = (v, k) => ({ recht: v.recht.map(([x, y]) => [x, WL + (WL - y) * k]) });
  const OEVER = [[30, 640], [140, 616], [300, 640], [460, 676], [640, 688], [820, 664], [970, 676]], VOOR = [OEVER, R([[970, 676], [970, 735], [30, 735], [30, 640]])];
  function den(x, y, h, z) { const r = toeval(z), n = Math.round(h / 17), l = [], q = []; for (let i = 0; i < n; i++) { const u = (i + 1) / n, b = h * .2 * u; l.push([x - b * (.85 + r() * .3), y - h + h * u * .94], [x - b * .45, y - h + h * u * .94 - 5]); q.push([x + b * (.85 + r() * .3), y - h + h * u * .94], [x + b * .45, y - h + h * u * .94 - 5]); } return R([[x, y - h], ...l, [x - 5, y - h * .05], [x - 5, y], [x + 5, y], [x + 5, y - h * .05], ...q.reverse(), [x, y - h]]); }
  const D = [[112, 676, 360, 3], [196, 668, 270, 5], [84, 700, 240, 8], [262, 676, 170, 12]].map(a => den(...a)), rij = Array.from({ length: 19 }, (_, i) => den(560 + i * 22, 440 + Math.sin(i) * 2, 34 + (i * 37 % 23), 20 + i)), rij2 = Array.from({ length: 9 }, (_, i) => den(288 + i * 24, 438, 22 + (i * 31 % 15), 50 + i));
  const STEEN = [[[560, 716], [580, 684], [628, 676], [668, 694], [680, 716], [620, 724], [560, 716]], [[700, 722], [716, 700], [752, 698], [774, 722], [736, 728], [700, 722]]];
  const KADER = R([[30, 30], [970, 30], [970, 735], [30, 735], [30, 30]]);
  LES({
    id: 'bergmeer', groep: 'landschap', titel: 'Bergmeer', minuten: 35, niveau: 2,
    leer: 'Je maakt diepte: ver weg is licht en vaag, dichtbij is donker en scherp.',
    nodig: ['potlood HB', 'zacht potlood 4B', 'gom', 'papier'],
    kijk: ['Hoeveel lagen zie je achter elkaar?', 'Welke laag is het lichtst, en welke het donkerst?', 'Wat zie je op zijn kop in het water?'],
    zelf: 'Teken het uitzicht uit een raam, of een plek van op vakantie. Kies drie lagen: ver weg, in het midden en vlakbij. Maak de verste laag heel licht en de dichtste heel donker.',
    stappen: [
      { titel: 'De waterlijn', doen: 'Teken een kader en een kaarsrechte waterlijn, iets onder de helft.', delen: [
        { zeg: 'Een landschap begint met een kader. Dat is je raam. Trek dan de waterlijn. Water ligt altijd vlak, dus die lijn is kaarsrecht.', doe: [{ op: 'lijn', v: KADER, dik: 2.4, a: .6 }, { op: 'lijn', v: R([[30, WL], [970, WL]]), dik: 2.4, a: .7 }] },
        { zeg: 'Zet ze niet precies in het midden. Een beetje hoger of lager is altijd spannender.', doe: [{ op: 'pijl', x: 110, y: 530, naar: [110, 440], tekst: '' }] }] },
      { titel: 'De bergen', doen: 'Teken twee grote bergen, en heel zacht een rij bergen erachter.', delen: [
        { zeg: 'Teken de linkerberg met hoekige lijnen, die telkens van richting veranderen. Bergen zijn geen driehoeken!', doe: [{ op: 'lijn', v: R(B1), dik: 2.8 }] },
        { zeg: 'De rechterberg is wat lager, en verdwijnt achter de eerste.', doe: [{ op: 'lijn', v: R(B2), dik: 2.8, buiten: [F1] }] },
        { zeg: 'Heel ver weg zie je nog een rij bergen. Druk bijna niet, want lucht maakt alles wat ver is bleek.', doe: [{ op: 'lijn', v: V, dik: 1.8, a: .32, buiten: [F1, F2] }] }] },
      { titel: 'Zon en sneeuw', doen: 'Verdeel elke berg met een zigzaglijn in een lichte en een donkere kant.', delen: [
        { zeg: 'De zon komt van links. Trek van de top een zigzaglijn naar beneden. Links daarvan is licht, en rechts is schaduw.', doe: [{ op: 'licht', x: 90, y: 90 }, { op: 'lijn', v: R(S1.recht.slice(7).reverse()), dik: 2, a: .5 }, { op: 'lijn', v: R(S2.recht.slice(6).reverse()), dik: 2, a: .5 }] },
        { zeg: 'Kleur de schaduwkant in met schuine strepen, die de helling volgen.', doe: [{ op: 'toon', v: S1, basis: .42, vlekken: [[330, 160, 70, 110, 0, .25], [540, 420, 160, 60, 0, -.18]], hoek: 48, stap: 6 }, { op: 'toon', v: S2, basis: .4, vlekken: [[750, 220, 60, 90, 0, .22], [900, 420, 140, 60, 0, -.18]], hoek: 46, stap: 6 }] },
        { zeg: 'Teken de rand van de sneeuw als een zigzag. Onder de sneeuw is de berg wat grijzer.', doe: [{ op: 'lijn', v: SN1, dik: 2, a: .6 }, { op: 'lijn', v: SN2, dik: 2, a: .6 }, { op: 'toon', v: R([...B1.slice(0, 4), ...SN1.recht, ...B1.slice(8), [640, WL], [30, WL], [30, 372]]), basis: .15, vlekken: [[180, 320, 120, 60, -40, .12]], hoek: -48, stap: 7 }, { op: 'toon', v: R([...B2.slice(0, 4), ...SN2.recht, ...B2.slice(7), [970, WL], [470, WL]]), buiten: [F1], basis: .15, hoek: -48, stap: 7 }, { op: 'toon', v: FV, buiten: [F1, F2], basis: .1, hoek: -30, stap: 7 }] }] },
      { titel: 'Bos aan de overkant', doen: 'Teken een rij kleine dennen op de waterlijn.', delen: [
        { zeg: 'Aan de overkant staat een bos. Van zo ver zie je geen takken, alleen kleine donkere puntjes. Maak ze niet allemaal even hoog.', doe: [...rij2, ...rij].map(v => ({ op: 'toon', v, basis: .66, hoek: 85, stap: 4.5, len: 12, ruw: true })) }] },
      { titel: 'Het spiegelbeeld', doen: 'Teken alles nog eens op zijn kop in het water, zachter dan het echte.', delen: [
        { zeg: 'In stil water zie je alles op zijn kop. Een hoge berg geeft een lang spiegelbeeld, recht eronder.', doe: [{ op: 'lijn', v: om(R(B1), .62), dik: 1.8, a: .3, buiten: [VOOR] }, { op: 'lijn', v: om(R(B2), .62), dik: 1.8, a: .3, buiten: [om(F1, .62)] }] },
        { zeg: 'Kleur het spiegelbeeld in met liggende streepjes, want water is vlak. Maak het iets zachter dan het echte.', doe: [{ op: 'toon', v: om(S1, .62), buiten: [VOOR], basis: .34, hoek: 0, len: 36, stap: 6 }, { op: 'toon', v: om(S2, .62), basis: .32, hoek: 0, len: 36, stap: 6 }, ...[...rij2, ...rij].map(v => ({ op: 'toon', v: om(v, 1.1), basis: .5, hoek: 0, stap: 4.5, len: 14, ruw: true })), { op: 'toon', v: R([[32, WL], [968, WL], [968, 700], [32, 700], [32, WL]]), buiten: [VOOR], basis: .13, vlekken: [[500, 660, 560, 60, 0, .25]], hoek: 0, len: 60, stap: 8 }] },
        { zeg: 'Trek met je gom enkele dunne liggende strepen. Dat is het licht dat op het water glijdt.', doe: [[120, 330, 470], [420, 760, 500], [640, 940, 548], [330, 560, 566], [700, 900, 600]].map(([a, b, y]) => ({ op: 'gom', v: R([[a, y - 4], [b, y - 3], [b, y + 3], [a, y + 4], [a, y - 4]]), basis: .5, hoek: 0, len: 50, stap: 4 })) }] },
      { titel: 'Vlakbij is donker', doen: 'Teken vooraan grote, donkere dennen en een oever met stenen.', delen: [
        { zeg: 'Nu het geheim van diepte. Alles wat vlakbij is, wordt groot, scherp en donker. Neem je zachtste potlood.', doe: [{ op: 'lijn', v: OEVER, dik: 3 }, { op: 'toon', v: VOOR, buiten: STEEN, basis: .62, vlekken: [[160, 680, 260, 50, 0, .4]], hoek: 6, len: 30, stap: 6 }] },
        { zeg: 'Een den heeft een rechte stam, en takken die naar onder toe breder worden. Begin bovenaan met kleine streepjes.', doe: D.map(v => ({ op: 'toon', v, basis: .96, hoek: 14, stap: 4.5, len: 18, ruw: true, laag: 'lijn' })) },
        { zeg: 'Nog enkele stenen en gras, en je staat zelf aan het meer. Hoor je de stilte?', doe: [...STEEN.flatMap(v => [{ op: 'lijn', v, dik: 2.8 }, { op: 'toon', v, basis: .06, vlekken: [[v[3][0], v[0][1], 60, 36, 0, .8]], hoek: 30, stap: 5 }]), { op: 'haren', v: [[300, 650], [420, 676], [540, 690]], hoek: -80, len: 24, stap: 7, dik: 3 }, { op: 'haren', v: [[790, 676], [880, 670], [960, 680]], hoek: -80, len: 26, stap: 7, dik: 3 }] }] }
    ],
    check: ['Mijn waterlijn is kaarsrecht', 'De verste bergen zijn het lichtst', 'De bomen vooraan zijn het donkerst', 'Het spiegelbeeld staat recht onder de bergen'],
    aandacht: 'een bergmeer in lagen: vage bleke bergen ver weg, twee hoekige bergen met sneeuw en een duidelijke schaduwkant rechts, een rij kleine dennen op een rechte waterlijn, spiegelbeeld met liggende streepjes, en vooraan grote heel donkere dennen en stenen. Let vooral op diepte: ver is licht, dichtbij is donker'
  });
})();
