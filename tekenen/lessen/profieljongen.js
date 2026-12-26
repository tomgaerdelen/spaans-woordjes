(function () {
  const { spiegel } = VORM;
  const S = v => spiegel(v);
  const PROFIEL = S([[432, 184], [392, 226], [368, 292], [362, 330], [368, 352], [348, 388], [326, 420], [338, 434], [366, 438], [360, 462], [372, 474], [362, 494], [376, 514], [364, 552], [390, 582], [448, 590], [486, 570]]);
  const NEKV = S([[448, 590], [468, 626], [460, 690], [374, 706], [310, 740]]), NEKA = S([[600, 520], [604, 610], [632, 682], [712, 706], [770, 740]]);
  const HAAR = S([[414, 200], [430, 140], [492, 120], [584, 124], [670, 176], [712, 280], [700, 390], [650, 470], [606, 500], [604, 440], [588, 370], [540, 350], [500, 370], [494, 300], [462, 240], [414, 200]]);
  const OOR = S([[534, 372], [560, 356], [586, 378], [584, 420], [560, 452], [540, 448], [536, 428]]);
  const O = (x, y, r, ry) => ({ ovaal: [x, y, r, ry || r, 0, 0, 360] });
  const l = (v, o) => Object.assign({ op: 'lijn', v }, o);
  LES({
    id: 'profieljongen', groep: 'gezichten', titel: 'Jongen van opzij', minuten: 25, niveau: 2,
    leer: 'Je tekent een profiel dat naar rechts kijkt, met een oor en kort haar.',
    nodig: ['potlood HB', 'zacht potlood 2B', 'gom', 'papier'],
    kijk: ['Waar zit het oor: vooraan of achteraan?', 'Hoe hoog staat het oor?', 'Welke kant kijkt de jongen op?'],
    zelf: 'Teken twee gezichten die naar elkaar kijken, elk met een ander kapsel en een andere neus.',
    stappen: [
      { titel: 'De grote cirkel', doen: 'Teken zacht een grote cirkel en de lijn voor de ogen.', delen: [
        { zeg: 'Deze keer kijkt ons gezicht naar rechts. Teken heel zacht een grote cirkel, een beetje links van het midden.', doe: [{ op: 'hulp', v: O(470, 322, 185) }] },
        { zeg: 'Trek een lijn halverwege, voor het oog.', doe: [{ op: 'hulp', v: { recht: [[260, 346], [700, 346]] } }] }] },
      { titel: 'De lijn van het profiel', doen: 'Ga van het voorhoofd over neus en mond tot aan de kin.', delen: [
        { zeg: 'Ga van boven langs het voorhoofd naar beneden. Maak bij het oog een klein deukje, en teken dan de neus.', doe: [l(PROFIEL.slice(0, 9))] },
        { zeg: 'Twee kleine golfjes voor de lippen.', doe: [l(PROFIEL.slice(8, 13))] },
        { zeg: 'Een stevige kin, en de kaak loopt terug tot onder het oor.', doe: [l(PROFIEL.slice(12))] }] },
      { titel: 'Oog, mond en oor', doen: 'Teken het oog, de wenkbrauw en het oor.', delen: [
        { zeg: 'Teken het oog als een punt die naar achter wijst, met een smalle iris vooraan.', doe: [l(S([[390, 332], [414, 336], [448, 350]]), { dik: 4.4 }), l(S([[396, 358], [420, 362], [448, 350]]), { dik: 2.6 }), { op: 'toon', v: O(598, 346, 8, 12), basis: 1, stap: 3, len: 8 }] },
        { zeg: 'De wenkbrauw is recht en stevig. Zet ook het mondje en het neusgat.', doe: [l(S([[378, 316], [412, 306], [454, 312]]), { dik: 6 }), l(S([[372, 474], [398, 478], [418, 472]])), l(S([[350, 424], [360, 416], [370, 420]]), { dik: 2.4 })] },
        { zeg: 'Het oor zit achteraan, ongeveer van de hoogte van het oog tot de hoogte van de neus.', doe: [l(OOR), l(S([[546, 386], [568, 384], [570, 418], [554, 432]]), { dik: 2.4 })] }] },
      { titel: 'Kort haar', doen: 'Teken het haar met een kuif vooraan.', delen: [
        { zeg: 'Het korte haar loopt van de kuif vooraan, over de bol, tot achter het oor.', doe: [l(HAAR), { op: 'gomhulp' }] },
        { zeg: 'Vul het met korte streepjes, die allemaal naar voren wijzen.', doe: [{ op: 'vacht', v: { p: HAAR, dicht: true }, knip: true, basis: .75, veld: [[560, 160, 10], [440, 160, 0], [320, 260, 80], [350, 440, 100], [440, 330, 30]], len: 24, dik: 2.4 }] }] },
      { titel: 'Nek en schouders', doen: 'Teken de nek, de schouders en de kraag.', delen: [
        { zeg: 'De nek staat schuin. Aan de achterkant begint ze hoger dan aan de voorkant.', doe: [l(NEKV), l(NEKA)] },
        { zeg: 'Een ronde kraag, en je jongen is klaar. Knap getekend!', doe: [l(S([[462, 686], [540, 716], [630, 678]]))] }] }
    ],
    check: ['Het oor zit achteraan', 'Het oog staat halverwege het hoofd', 'De kaak loopt tot onder het oor', 'De haren wijzen dezelfde kant op'],
    aandacht: 'een jongenshoofd in zijaanzicht naar rechts: profiellijn met neus, lippen en kin, oog als punt, oor achteraan tussen oog en neus, kort haar met kuif, schuine nek en kraag. Wees mild'
  });
})();
