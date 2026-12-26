(function () {
  const PROFIEL = [[432, 184], [392, 226], [366, 290], [360, 330], [366, 352], [344, 392], [320, 424], [334, 434], [364, 436], [356, 462], [370, 474], [358, 494], [374, 514], [368, 546], [392, 576], [446, 586], [478, 572]];
  const NEKV = [[446, 586], [466, 624], [458, 690], [380, 708], [330, 740]], NEKA = [[596, 540], [592, 610], [618, 684], [690, 708], [740, 740]];
  const HAAR = [[432, 184], [482, 126], [578, 116], [678, 170], [732, 288], [718, 420], [736, 532], [790, 618], [704, 636], [614, 604], [568, 510], [550, 400], [524, 306], [478, 232], [432, 184]];
  const LOK = [[[490, 168], [580, 250], [610, 380], [636, 500], [700, 600]], [[560, 150], [650, 240], [676, 380], [686, 500], [742, 590]], [[470, 190], [540, 290], [576, 420], [590, 520], [638, 588]]];
  const O = (x, y, r, ry) => ({ ovaal: [x, y, r, ry || r, 0, 0, 360] });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  LES({
    id: 'profielmeisje', groep: 'gezichten', titel: 'Meisje van opzij', minuten: 25, niveau: 2,
    leer: 'Je tekent een gezicht in zijaanzicht. Dat heet een profiel.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'bruin kleurpotlood', 'gom', 'papier'],
    kijk: ['Wat steekt het verst naar voren: de neus of de kin?', 'Hoeveel ogen zie je van opzij?', 'Welke vorm heeft het oog van opzij?'],
    zelf: 'Vraag iemand om opzij te gaan zitten en teken hun profiel. Kijk vooral goed naar de vorm van de neus.',
    stappen: [
      { titel: 'De grote cirkel', doen: 'Teken zacht een grote cirkel en de lijn voor de ogen.', delen: [
        { zeg: 'Van opzij is een hoofd bijna een bol. Teken heel zacht een grote cirkel, een beetje rechts van het midden.', doe: [{ op: 'hulp', v: O(530, 322, 185) }] },
        { zeg: 'Trek een zachte lijn halverwege. Daarop komt straks het oog.', doe: [{ op: 'hulp', v: { recht: [[300, 346], [740, 346]] } }] }] },
      { titel: 'De lijn van het profiel', doen: 'Ga van het voorhoofd over de neus en de lippen tot de kin.', delen: [
        { zeg: 'Dit is de belangrijkste lijn. Ga van boven langs het voorhoofd naar beneden, maak een klein deukje en dan de neus, als een kleine helling.', doe: [l(PROFIEL.slice(0, 9))] },
        { zeg: 'Onder de neus komen de twee lippen, als twee kleine golfjes.', doe: [l(PROFIEL.slice(8, 13))] },
        { zeg: 'Dan de ronde kin, en de lijn van de kaak die terug naar achter gaat.', doe: [l(PROFIEL.slice(12))] }] },
      { titel: 'Oog en wenkbrauw', doen: 'Teken het oog als een liggende punt en daarboven de wenkbrauw.', delen: [
        { zeg: 'Van opzij lijkt een oog op een punt van een taart. Teken twee lijntjes die achteraan bij elkaar komen.', doe: [l([[388, 332], [412, 336], [446, 350]], { dik: 4.6 }), l([[394, 358], [418, 362], [446, 350]], { dik: 2.6 })] },
        { zeg: 'De iris is een smal rondje vooraan in het oog. Zet er een paar wimpers bij.', doe: [{ op: 'toon', v: O(400, 346, 8, 12), basis: 1, stap: 3, len: 8 }, l([[388, 332], [374, 324]], { dik: 3 }), l([[398, 328], [388, 316]], { dik: 3 })] },
        { zeg: 'De wenkbrauw is een zachte boog. De mondhoek is een kort streepje tussen de lippen.', doe: [l([[378, 318], [408, 302], [450, 310]], { dik: 5 }), l([[370, 474], [396, 478], [414, 474]]), l([[348, 424], [358, 416], [368, 420]], { dik: 2.4 })] }] },
      { titel: 'Het lange haar', doen: 'Teken het haar rond de achterkant van het hoofd, met lange lokken.', delen: [
        { zeg: 'Het haar begint bovenaan bij het voorhoofd, gaat ruim over de bol en valt achteraan naar beneden.', doe: [l(HAAR), { op: 'gomhulp' }] },
        { zeg: 'Zet er lange lokken in die allemaal dezelfde beweging maken.', doe: LOK.map(v => l(v, { dik: 2.4, a: .75 })) }] },
      { titel: 'Nek en kleur', doen: 'Teken de nek en schouders en kleur het haar.', delen: [
        { zeg: 'De nek staat een beetje schuin naar voren. Onderaan beginnen de schouders.', doe: [l(NEKV), l(NEKA), l([[458, 690], [530, 712], [618, 684]], { dik: 2.6 })] },
        { zeg: 'Kleur het haar met lange streken die de lokken volgen. Klaar is je profiel!', doe: [{ op: 'toon', v: { p: HAAR, dicht: true }, basis: .55, veld: [[480, 180, 40], [640, 260, 75], [650, 450, 85], [730, 590, 50]], len: 40, stap: 6, kleur: '#8a5a2b' }] }] }
    ],
    check: ['De neus steekt het verst uit', 'Er is maar een oog te zien', 'Het haar is groter dan de cirkel', 'De nek staat schuin'],
    aandacht: 'een meisjeshoofd in zijaanzicht naar links: voorhoofd, neus, lippen en kin in een vloeiende lijn, oog als liggende punt, wenkbrauw, lang haar met lokken, schuine nek. Wees mild'
  });
})();
