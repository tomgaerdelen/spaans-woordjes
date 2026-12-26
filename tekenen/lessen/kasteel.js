(function () {
  const { omk, toeval } = VORM, H = 600, R = p => ({ recht: p }), Q = p => R([...p, p[0]]), kk = y => (H - y) * .05;
  const boog = (x, b, y, van = -1, tot = 1) => Array.from({ length: 11 }, (_, i) => { const u = van + (tot - van) * i / 10; return [x + b * u, y - kk(y) * Math.sqrt(1 - u * u)]; });
  // ronde toren met kantelen: x midden, b halve breedte, t bovenkant muur, o voet
  function toren(x, b, t, o) {
    const B = b + 12, rand = t + 44, h = 26, hoeken = [-1, -.82, -.56, -.34, -.12, .12, .34, .56, .82, 1], top = [];
    hoeken.slice(0, -1).forEach((a, i) => { const y = t - (i % 2 ? 0 : h); top.push(...boog(x, B, y, a, hoeken[i + 1])); });
    return { x, b, t, o, kroon: [R(top), omk(boog(x, B, rand))], muur: [R(boog(x, b, rand - 14)), omk(boog(x, b, o))], lijn: [R(top), boog(x, B, rand), R([[x - B, t - h], [x - B, rand]]), R([[x + B, t - h], [x + B, rand]]), R([[x - b, rand], [x - b, o]]), R([[x + b, rand], [x + b, o]])] };
  }
  const L = toren(280, 74, 300, 640), RT = toren(720, 74, 300, 640), M = toren(560, 62, 150, 400);
  const DAK = [R([[560, 44], [476, 148]]), omk(boog(560, 84, 148)), R([[644, 148], [560, 44]])], WM = R([[498, 122], [498, 400], [622, 400], [622, 122], [498, 122]]), MR = [R([[498, 136], [498, 400]]), R([[622, 136], [622, 400]])];
  const kant = (() => { const p = [[340, 640], [340, 380]]; for (let i = 0; i < 11; i++) { const a = 340 + i * 320 / 11, b = a + 320 / 11, y = i % 2 ? 380 : 352; p.push([a, y], [b, y]); } p.push([660, 640]); return p; })(), POORTM = R([...kant, kant[0]]);
  const P = [[438, 640], [438, 530], [456, 484], [500, 460], [544, 484], [562, 530], [562, 640]], POORT = [R([P[0], P[1]]), P.slice(1, 6), R([P[5], P[6]])], P2 = [[424, 640], [424, 526], [444, 472], [500, 444], [556, 472], [576, 526], [576, 640]], BOOG2 = [R([P2[0], P2[1]]), P2.slice(1, 6), R([P2[5], P2[6]])];
  const BRUG = Q([[438, 640], [562, 640], [610, 736], [390, 736]]), WATER1 = [[30, 660], [180, 652], [300, 662], [430, 656]], WATER2 = [[572, 656], [700, 664], [840, 652], [970, 662]];
  const spleet = (x, y, h = 46) => [[x - 5, y + h], [x - 6, y + 6], [x, y], [x + 6, y + 6], [x + 5, y + h], [x - 5, y + h]], SP = [spleet(262, 400), spleet(300, 500), spleet(702, 400), spleet(738, 500), spleet(380, 430, 38), spleet(620, 430, 38)], RM = [[[538, 262], [538, 222], [560, 200], [582, 222], [582, 262], [538, 262]]];
  const VLAG = [[[560, 44], [560, 8]], [[560, 4], [600, 10], [640, 2], [634, 18], [642, 32], [600, 36], [560, 30]]];
  const steen = (() => { const r = toeval(9), u = []; for (const [x0, x1, y0, y1] of [[214, 346, 360, 620], [654, 786, 360, 620], [352, 430, 400, 620], [570, 648, 400, 620], [506, 616, 270, 340]]) for (let y = y0; y < y1; y += 26) for (let x = x0 + ((y / 26 | 0) % 2) * 20; x < x1 - 30; x += 42) if (r() < .34) { const b = 28 + r() * 10, h = 16 + r() * 4; u.push(R([[x, y], [x + b, y], [x + b, y + h], [x, y + h], [x, y]])); } return u; })();
  const F = [L, RT], voor = F.flatMap(t => [t.kroon, t.muur]), HEUVEL = [[30, 640], [120, 610], [206, 620]], HEUVEL2 = [[794, 620], [880, 606], [970, 634]];
  const licht = (t, d = 1) => [{ op: 'toon', v: t.muur, buiten: [t.kroon, ...SP, ...RM], basis: .1, vlekken: [[t.x + t.b * .9, (t.t + t.o) / 2, t.b * 1.05, (t.o - t.t) * .8, 0, .85 * d], [t.x, t.t + 48, t.b * 1.3, 30, 0, .6]], hoek: 86, stap: 6 }, { op: 'toon', v: t.kroon, basis: .08, vlekken: [[t.x + t.b, t.t + 10, t.b, 90, 0, .8 * d]], hoek: 86, stap: 6 }];
  LES({
    id: 'kasteel', groep: 'gebouwen', titel: 'Kasteel', minuten: 45, niveau: 3,
    leer: 'Je bouwt een kasteel uit dozen, buizen en een kegel.',
    nodig: ['potlood HB', 'zacht potlood 2B of 4B', 'gom', 'lat', 'papier'],
    kijk: ['Welke vormen herken je: waar zitten dozen, buizen en een kegel?', 'Welke torens staan vooraan, en hoe zie je dat?', 'Zijn alle stenen getekend?'],
    zelf: 'Ontwerp je eigen kasteel. Begin met vier vormen: twee buizen, een doos en een kegel. Verschuif, stapel en verander ze. Beslis dan waar het licht vandaan komt, en wie er woont.',
    stappen: [
      { titel: 'Dozen en buizen', doen: 'Teken zacht twee buizen, een doos ertussen en een hoge toren erachter.', delen: [
        { zeg: 'Een kasteel lijkt ingewikkeld, maar je kent alle stukken al. Kijk maar: dit zijn twee buizen, met een doos ertussen.', doe: [...F.flatMap(t => [{ op: 'hulp', v: R([[t.x - t.b, 300], [t.x - t.b, 640]]) }, { op: 'hulp', v: R([[t.x + t.b, 300], [t.x + t.b, 640]]) }, { op: 'hulp', v: boog(t.x, t.b, 300) }]), { op: 'hulp', v: R([[354, 380], [646, 380]]) }, { op: 'hulp', v: R([[30, 640], [970, 640]]) }] },
        { zeg: 'Erachter staat een hogere toren, niet precies in het midden. Dat is mooier. Zijn dak is een kegel.', doe: [{ op: 'hulp', v: R([[498, 380], [498, 150]]) }, { op: 'hulp', v: R([[622, 380], [622, 150]]) }, { op: 'hulp', v: R([[476, 148], [560, 44], [644, 148]]) }] }] },
      { titel: 'De torens vooraan', doen: 'Teken de twee voorste torens met kantelen.', delen: [
        { zeg: 'Begin met wat vooraan staat. Bovenaan is de toren wat breder, met kantelen: blokje, gat, blokje, gat. In het midden zijn ze breed en aan de zijkant smal, want de toren is rond.', doe: L.lijn.map(v => ({ op: 'lijn', v })) },
        { zeg: 'Teken de tweede toren rechts. Meet met je potlood of hij even hoog en even breed is.', doe: RT.lijn.map(v => ({ op: 'lijn', v })) }] },
      { titel: 'De muur en de poort', doen: 'Teken de muur tussen de torens en een poort met een boog.', delen: [
        { zeg: 'De muur ertussen is vlak. Daar zijn alle kantelen dus even breed.', doe: [{ op: 'lijn', v: R(kant.slice(1, -1)), buiten: voor }, { op: 'lijn', v: R([[340, 640], [660, 640]]), buiten: voor }] },
        { zeg: 'In het midden komt de poort. Teken een boog, en nog een boog errond.', doe: [...POORT, ...BOOG2].map(v => ({ op: 'lijn', v })) },
        { zeg: 'De ophaalbrug ligt open. Ze wordt breder naar je toe.', doe: [{ op: 'lijn', v: BRUG }, ...[1, 2, 3, 4, 5].map(i => ({ op: 'lijn', kort: true, v: R([[438 + 124 * i / 6, 642], [390 + 220 * i / 6, 734]]), dik: 2 }))] }] },
      { titel: 'De hoge toren', doen: 'Teken de toren achteraan met een spits dak, een raam en een vlag.', delen: [
        { zeg: 'De hoge toren verdwijnt achter de muur. Laat je lijnen dus stoppen bij de kantelen.', doe: [...MR.map(v => ({ op: 'lijn', v, buiten: [POORTM] })), { op: 'lijn', v: R([[476, 148], [560, 44], [644, 148]]) }, { op: 'lijn', v: boog(560, 84, 148) }] },
        { zeg: 'Een raam met een boogje, schietgaten in de muren, en een vlag in de top. Gom dan je hulplijnen weg.', doe: [...RM, ...SP].map(v => ({ op: 'lijn', v, dik: 2.4, kort: true })).concat([{ op: 'lijn', v: VLAG[0], dik: 3 }, { op: 'lijn', v: VLAG[1].map(([x, y]) => [x, y + 4]), dik: 2.6 }, { op: 'gomhulp' }]) }] },
      { titel: 'Licht van links', doen: 'Maak elke toren rond met schaduw rechts. Hou de vlakke muur gelijk van tint.', delen: [
        { zeg: 'De zon staat links. Elke toren is een buis: links licht, en naar rechts zacht donkerder.', doe: [{ op: 'licht', x: 80, y: 80 }, ...licht(L), ...licht(RT)] },
        { zeg: 'De muur is vlak, dus die krijgt één tint. De linkertoren gooit er wel een schaduw op.', doe: [{ op: 'toon', v: POORTM, buiten: [...voor, BOOG2, ...SP], basis: .26, vlekken: [[366, 500, 60, 260, 0, .6]], hoek: 86, stap: 6 }] },
        { zeg: 'De hoge toren achteraan krijgt ook een ronde schaduw. Het dak wordt donker, met streepjes die allemaal naar de top lopen.', doe: [{ op: 'toon', v: WM, buiten: [POORTM, ...RM, DAK], basis: .12, vlekken: [[618, 270, 66, 230, 0, .8], [560, 150, 90, 34, 0, .7]], hoek: 86, stap: 6 }, { op: 'toon', v: DAK, basis: .5, vlekken: [[618, 110, 50, 100, -30, .5], [520, 110, 24, 60, 30, -.25]], veld: [[510, 110, -58], [560, 100, -90], [610, 110, 58]], stap: 5 }] }] },
      { titel: 'De donkere poort', doen: 'Maak de poort en de schietgaten bijna zwart en teken het valhek.', delen: [
        { zeg: 'Binnen in de poort is het donker. Druk stevig, en laat het valhek erin uitgespaard.', doe: [{ op: 'toon', v: POORT, buiten: [462, 488, 512, 538].map(x => R([[x - 2.5, 440], [x + 2.500, 440], [x + 2.500, 584], [x, 594], [x - 2.500, 584], [x - 2.500, 440]])).concat([500, 536, 572].map(y => R([[438, y - 2.500], [562, y - 2.500], [562, y + 2.500], [438, y + 2.500], [438, y - 2.500]]))), basis: .95, hoek: 86, stap: 4.5 }, ...[...SP, ...RM].map(v => ({ op: 'toon', v, basis: .95, hoek: 86, stap: 4.5 }))] },
        { zeg: 'Teken losse stenen, maar niet allemaal! Hier een paar en daar een paar. Je hoofd maakt de muur zelf af.', doe: steen.map(v => ({ op: 'lijn', v, dik: 1.7, a: .6, kort: true, buiten: [BOOG2, ...SP] })) }] },
      { titel: 'De gracht', doen: 'Teken water met liggende streepjes en een spiegelbeeld van de torens.', delen: [
        { zeg: 'Rond het kasteel ligt een gracht. De torens spiegelen erin. Gebruik liggende streepjes, zoals bij het bergmeer.', doe: [{ op: 'lijn', v: WATER1, dik: 2.6 }, { op: 'lijn', v: WATER2, dik: 2.6 }, { op: 'toon', v: R([[30, 658], [970, 658], [970, 736], [30, 736], [30, 658]]), buiten: [BRUG], basis: .16, vlekken: [[300, 690, 100, 60, 0, .6], [740, 690, 100, 60, 0, .6]], hoek: 0, len: 44, stap: 6 }, { op: 'toon', v: BRUG, basis: .2, vlekken: [[500, 640, 90, 30, 0, .5]], hoek: 80, stap: 6 }] },
        { zeg: 'Nog wat gras, heuvels en vogels rond de toren. Jouw kasteel staat er, sterk genoeg voor duizend jaar!', doe: [{ op: 'lijn', v: HEUVEL, dik: 2.4, a: .7 }, { op: 'lijn', v: HEUVEL2, dik: 2.4, a: .7 }, { op: 'haren', v: WATER1, hoek: -84, len: 18, stap: 9, dik: 2.6, buiten: [] }, { op: 'haren', v: WATER2, hoek: -84, len: 18, stap: 9, dik: 2.6 }, ...[[400, 110, 1], [440, 70, .7], [720, 130, .8]].flatMap(([x, y, s]) => [{ op: 'lijn', kort: true, v: [[x - 26 * s, y - 6 * s], [x - 13 * s, y - 14 * s], [x, y]], dik: 2.6 }, { op: 'lijn', kort: true, v: [[x, y], [x + 13 * s, y - 14 * s], [x + 26 * s, y - 6 * s]], dik: 2.6 }])] }] }
    ],
    check: ['Ik begon met eenvoudige vormen', 'De torens zijn rond door de schaduw', 'De muur is vlak en heeft één tint', 'Ik tekende maar enkele stenen'],
    aandacht: 'een kasteel uit eenvoudige vormen: twee ronde torens met kantelen vooraan, vlakke muur met boogpoort en valhek ertussen, hogere toren met kegeldak erachter, licht van links zodat de torens rond lijken, vlakke muur in één tint, bijna zwarte poort, slechts enkele losse stenen, brug die breder wordt en gracht met spiegelbeeld'
  });
})();
