(function () {
  const { spiegel } = VORM;
  const O = (x, y, r, ry) => ({ ovaal: [x, y, r, ry || r, 0, 0, 360] });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  const beide = (v, o) => [l(v, o), l(spiegel(v), o)];
  const h = v => ({ op: 'hulp', v: { recht: v } });
  const KOP = O(500, 115, 52, 62);
  const ARM = [[462, 196], [424, 208], [398, 268], [378, 340], [362, 402]], ARMI = [[386, 414], [406, 348], [428, 282], [446, 248]];
  const ZIJ = [[446, 248], [452, 320], [446, 390]], BEEN = [[446, 390], [442, 470], [446, 560], [450, 672]], BEENI = [[486, 672], [488, 560], [494, 470], [500, 420]];
  const SHIRT = { p: [[470, 186], [500, 200], [530, 186], [576, 208], [610, 300], [578, 312], [556, 254], [548, 320], [554, 386], [446, 386], [452, 320], [444, 254], [422, 312], [390, 300], [424, 208]], dicht: true };
  const BROEK = { p: [[446, 388], [554, 388], [558, 470], [552, 620], [516, 620], [506, 470], [500, 422], [494, 470], [484, 620], [448, 620], [442, 470]], dicht: true };
  LES({
    id: 'lichaam', groep: 'gezichten', titel: 'Een heel lichaam', minuten: 30, niveau: 2,
    leer: 'Je tekent een staand kind met de juiste maten: je telt in hoofden.',
    nodig: ['potlood HB', 'blauw en rood kleurpotlood', 'lat', 'gom', 'papier, rechtop'],
    kijk: ['Hoeveel hoofden hoog is een kind?', 'Tot waar komen je handen als je rechtstaat?', 'Waar zit de knie?'],
    zelf: 'Teken jezelf in een andere houding: zwaaiend, springend of met een bal. Begin weer met de stokjesfiguur.',
    stappen: [
      { titel: 'Tellen in hoofden', doen: 'Teken het hoofd en zet streepjes voor vijf en een half hoofden.', delen: [
        { zeg: 'Tekenaars meten een mens in hoofden. Teken bovenaan een klein ei voor het hoofd.', doe: [l(KOP)] },
        { zeg: 'Een kind van jouw leeftijd is ongeveer vijf en een half hoofden hoog. Zet onder het hoofd streepjes, telkens een hoofd lager.', doe: [177, 300, 424, 548, 672].map(y => h([[330, y], [670, y]])).concat([h([[500, 50], [500, 700]])]) }] },
      { titel: 'De stokjesfiguur', doen: 'Teken eerst een eenvoudig skelet met lijnen en bolletjes.', delen: [
        { zeg: 'Nu een stokjesmannetje, heel zacht. Een lijn voor de schouders en een voor de heupen.', doe: [h([[428, 214], [572, 214]]), h([[466, 392], [534, 392]])] },
        { zeg: 'Dan de armen en de benen. De handen komen tot halverwege de bovenbenen, de knieën zitten halverwege het been.', doe: [h([[428, 214], [394, 312], [370, 414]]), h([[572, 214], [606, 312], [630, 414]]), h([[466, 392], [466, 530], [468, 672]]), h([[534, 392], [534, 530], [532, 672]])].concat([[394, 312], [606, 312], [466, 530], [534, 530]].map(([x, y]) => ({ op: 'hulp', v: O(x, y, 9) }))) }] },
      { titel: 'Dikte geven', doen: 'Teken de omtrek rond het skelet: armen, lijf en benen.', delen: [
        { zeg: 'Geef het mannetje nu dikte. Begin met de nek en de armen. Een arm is bovenaan dikker dan bij de pols.', doe: beide([[482, 172], [480, 192], [462, 196]]).concat(beide(ARM), beide(ARMI)) },
        { zeg: 'Teken de zijkanten van het lijf.', doe: beide(ZIJ) },
        { zeg: 'De benen worden smaller bij de knie en bij de enkel.', doe: beide(BEEN).concat(beide(BEENI), [{ op: 'gomhulp' }]) }] },
      { titel: 'Handen, voeten en gezicht', doen: 'Teken de handen als wantjes, de schoenen en het gezicht.', delen: [
        { zeg: 'Een hand teken je eerst als een wantje met een duim. Vingers komen later wel.', doe: beide([[362, 402], [350, 432], [358, 452], [376, 450], [386, 430], [386, 414]]) },
        { zeg: 'De schoenen zijn twee platte vormen die een beetje naar buiten wijzen.', doe: beide([[450, 672], [424, 688], [426, 704], [486, 704], [486, 672]]) },
        { zeg: 'Het gezicht mag eenvoudig: twee ogen halverwege, een neusje, een lach en haar.', doe: [{ op: 'toon', v: O(482, 118, 5), basis: 1, stap: 2, len: 5 }, { op: 'toon', v: O(518, 118, 5), basis: 1, stap: 2, len: 5 }, l([[484, 146], [500, 156], [516, 146]], { dik: 3 }), l([[446, 112], [450, 62], [500, 46], [550, 62], [554, 112], [530, 80], [470, 90], [446, 112]]), { op: 'toon', v: { p: [[446, 112], [450, 62], [500, 46], [550, 62], [554, 112], [530, 80], [470, 90]], dicht: true }, basis: .7, hoek: 70, len: 16, stap: 4, kleur: '#8a5a2b' }] }] },
      { titel: 'Kleren', doen: 'Teken en kleur een T-shirt en een lange broek.', delen: [
        { zeg: 'Teken de mouwen, de rand van het T-shirt en de broek.', doe: beide([[390, 300], [422, 312], [444, 254]]).concat([l([[446, 388], [500, 392], [554, 388]]), l([[470, 186], [500, 204], [530, 186]])], beide([[448, 620], [466, 624], [484, 620]])) },
        { zeg: 'Kleur het T-shirt rood en de broek blauw. Je hebt een heel mens getekend!', doe: [{ op: 'toon', v: SHIRT, basis: .55, hoek: -60, kleur: '#c8202f' }, { op: 'toon', v: BROEK, basis: .55, hoek: 80, kleur: '#3f7fbf' }] }] }
    ],
    check: ['Het kind is ongeveer vijf en een half hoofden hoog', 'De handen komen tot aan de bovenbenen', 'De knieën zitten halverwege het been', 'Links en rechts zijn gelijk'],
    aandacht: 'een staand kind van voren met juiste maten: ongeveer 5,5 hoofden hoog, handen tot halverwege de bovenbenen, armen en benen met dikte, wantjeshanden, schoenen, T-shirt en broek. Wees mild'
  });
})();
