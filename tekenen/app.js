(function () {
  'use strict';
  const $ = (s, w) => (w || document).querySelector(s), scherm = $('#scherm'), stem = $('#stem');
  const API = 'feedback';
  // uitbreiding met schaduw en techniek: komt achter de basisstappen; l.basis = aantal basisstappen
  for (const l of window.LESSEN) { const u = (window.UITBREIDING || {})[l.id]; if (u && !l.basis) { l.basis = l.stappen.length; l.beeld = l.beeld || l.basis; l.stappen = l.stappen.concat(u); } }
  const GROEPEN = {
    eerste: ['Makkelijk beginnen', 'Rustige tekeningen voor wie even zin heeft in iets eenvoudigs.'],
    basis: ['Opwarmen', 'Een losse hand, dat is het begin van elke tekening.'],
    kijken: ['Leren kijken', 'Teken wat je ziet, niet wat je denkt te zien. Dit maakt al je tekeningen beter.'],
    schaduw: ['Werken met schaduw', 'Van plat naar rond, met alleen licht en donker.'],
    dieren: ['Dieren', 'Van gladde huid over veertjes tot zachte vacht.'],
    bloemen: ['Bloemen en kleine natuur', 'Van een blaadje tot een roos. Zoek altijd eerst de grote vorm.'],
    landschap: ['Bomen en landschap', 'Zo maak je diepte: ver weg is licht, dichtbij is donker.'],
    gebouwen: ['Gebouwen', 'Dozen, buizen en kegels worden huizen, torens en kastelen.'],
    zelf: ['Zelf tekenen', 'Opdrachten zonder voorbeeld. Hier word je echt een tekenaar.'],
    gezichten: ['Gezichten en mensen', 'Van voren, van opzij, met schouders en helemaal rechtop.'],
    fantasie: ['Fantasie', 'Draken en andere wezens die alleen in je hoofd bestaan.'],
    voertuigen: ['Voertuigen en ruimte', 'Auto, robot, vliegtuig en ruimteschip: bouwen met eenvoudige vormen.'],
    houtskool: ['Houtskool', 'Donker, zacht en snel. Je veegt met je vinger en tekent licht met je gom.']
  };
  const VAARDIG = { vorm: 'Vorm en verhouding', lijn: 'Lijnen', schaduw: 'Licht en schaduw', textuur: 'Textuur en details' };
  const MATERIAAL = { potlood: 'Potlood', houtskool: 'Houtskool' };
  const MOEILIJK = ['', 'Makkelijk', 'Iets moeilijker', 'Uitdaging'];
  const ZELFCHECK = ['Ik keek eerst goed, voor ik begon', 'Ik keek vaak opnieuw terwijl ik tekende', 'Ik begon met de grote vorm', 'Op het einde vergeleek ik nog een keer'];
  const NIVEAU = ['', 'net begonnen', 'op weg', 'goed', 'sterk'];
  const sleutel = t => { let h = 5381; for (const c of t) h = (Math.imul(h, 33) + c.codePointAt(0)) >>> 0; return h.toString(16).padStart(8, '0'); };
  // elk kind heeft een eigen adres (/<kind>/tekenen/) en dus een eigen map; het eerste adres houdt de oorspronkelijke namen zonder achtervoegsel
  const KIND = sleutel(location.pathname.split('/')[1].toLowerCase()), ACHTER = KIND === '7c940d7e' ? '' : '-' + KIND;
  const STAAT = 'tekenatelier.v1' + ACHTER, OPSLAG = 'tekenatelier' + ACHTER;

  /* ---------- bewaren ---------- */
  let staat = { gezien: {}, klaar: {}, traag: false, stil: false, code: '' };
  try { staat = Object.assign(staat, JSON.parse(localStorage.getItem(STAAT) || '{}')); } catch (e) { /* onleesbaar: met een lege map beginnen */ }
  if (!staat.code && !ACHTER) try { staat.code = localStorage.getItem('verhalendraak.code') || ''; } catch (e) { /* zelfde code als de Verhalendraak; elk ander adres heeft een eigen code */ }
  const bewaar = () => { try { localStorage.setItem(STAAT, JSON.stringify(staat)); } catch (e) { /* privévenster */ } };
  let _db;
  const db = () => _db || (_db = new Promise((ja, nee) => {
    const v = indexedDB.open(OPSLAG, 1);
    v.onupgradeneeded = () => v.result.createObjectStore('pogingen', { keyPath: 'id' });
    v.onsuccess = () => ja(v.result); v.onerror = () => nee(v.error);
  }));
  const doe = async (soort, f) => { const d = await db(); return new Promise((ja, nee) => { const t = d.transaction('pogingen', soort), r = f(t.objectStore('pogingen')); t.oncomplete = () => ja(r && r.result); t.onerror = () => nee(t.error); }); };
  const pogingen = async () => { try { return (await doe('readonly', s => s.getAll())).sort((a, b) => a.id - b.id); } catch (e) { return []; } };
  const bewaarPoging = p => doe('readwrite', s => s.put(p));
  const blobNaarData = b => new Promise((ja, nee) => { const r = new FileReader(); r.onload = () => ja(r.result); r.onerror = nee; r.readAsDataURL(b); });
  const dataNaarBlob = d => { const [k, i] = d.split(','), b = atob(i), u = new Uint8Array(b.length); for (let j = 0; j < b.length; j++) u[j] = b.charCodeAt(j); return new Blob([u], { type: k.slice(5).split(';')[0] }); };

  /* ---------- kleine hulpjes ---------- */
  function el(naam, eig, ...kinderen) {
    const e = document.createElement(naam);
    for (const k in eig || {}) k.startsWith('on') ? e.addEventListener(k.slice(2), eig[k]) : k === 'html' ? e.innerHTML = eig[k] : eig[k] !== undefined && eig[k] !== false && e.setAttribute(k, eig[k] === true ? '' : eig[k]);
    e.append(...kinderen.flat().filter(k => k !== null && k !== undefined && k !== false)); return e;
  }
  const les = id => window.LESSEN.find(l => l.id === id) || window.OPDRACHTEN.find(l => l.id === id);
  const datum = id => new Date(id).toLocaleDateString('nl-BE', { day: 'numeric', month: 'long', year: 'numeric' });
  let opruimen = [], urls = [];
  const fotoUrl = b => { const u = URL.createObjectURL(b); urls.push(u); return u; };
  const IC = { links: 'M14 4l2.5 2.5L11 12l5.500 5.500L14 20l-8-8z', speel: 'M7 4v16l13-8z', pauze: 'M6 4h4v16H6zM14 4h4v16h-4z', terug: 'M6 5h3v14H6zM20 5v14L10 12z', verder: 'M15 5h3v14h-3zM4 5v14l10-7z', weer: 'M12 5V1L6 6l6 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z', aan: 'M4 9v6h4l5 5V4L8 9zM16 8a5 5 0 0 1 0 8zM16 4a9 9 0 0 1 0 16v-2a7 7 0 0 0 0-12z', uit: 'M4 9v6h4l5 5V4L8 9zM15 9l6 6M21 9l-6 6' };
  const ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true"${n === 'uit' ? ' stroke="currentColor" stroke-width="2"' : ''}><path d="${IC[n]}"/></svg>`;

  /* ---------- voorlezen ---------- */
  const lezer = new Audio();
  const stopLezen = () => { lezer.onended = null; lezer.pause(); };
  function leesVoor(teksten) {
    let i = 0; stopLezen(); lezer.muted = false;
    const f = () => { if (i < teksten.length) { lezer.src = `audio/${sleutel(teksten[i++])}.mp3`; lezer.playbackRate = staat.traag ? .8 : 1; lezer.play().catch(() => { /* geen geluid: de tekst staat er ook */ }); } };
    lezer.onended = () => setTimeout(f, 700); f();
  }
  const leesKnop = teksten => el('button', { type: 'button', class: 'knop stil', onclick: () => leesVoor(teksten), html: ic('aan') + 'Lees voor' });

  /* ---------- start ---------- */
  const SORTEER = { onderwerp: 'Per onderwerp', moeilijk: 'Van makkelijk naar moeilijk', tijd: 'Hoeveel tijd heb je?' };
  const BLOKKEN = [['Wat wil je tekenen?', ['dieren', 'bloemen', 'landschap', 'gebouwen', 'voertuigen', 'gezichten', 'fantasie', 'houtskool']], ['Leer beter tekenen', ['basis', 'eerste', 'kijken', 'schaduw', 'zelf']]];
  const opNiveau = (a, b) => a.niveau - b.niveau || !!a.vrij - !!b.vrij || a.minuten - b.minuten;
  const verbergKnop = opnieuw => el('button', { type: 'button', class: 'verberg', 'aria-pressed': String(!!staat.verberg), onclick: () => { staat.verberg = !staat.verberg; bewaar(); opnieuw(); } }, staat.verberg ? 'Toon ook wat klaar is' : 'Verberg wat klaar is');
  const bladen = (ls, p, klaar) => el('ul', { class: 'bladen' }, ls.map(l => {
    const n = p.filter(q => q.les === l.id).length;
    const st = n ? `${n} ${n === 1 ? 'tekening' : 'tekeningen'} in je map` : klaar(l.id) ? 'Les bekeken' : staat.gezien[l.id] > 0 ? `Bezig, stap ${staat.gezien[l.id] + 1}` : '';
    return el('li', {}, el('a', { class: 'vel', href: (l.vrij ? '#/zelf/' : '#/les/') + l.id }, l.vrij ? '' : el('img', { src: `voorbeelden/${l.id}.webp`, alt: '', loading: 'lazy', width: 1000, height: 750 }), el('span', {}, el('b', {}, l.titel), l.vrij ? el('em', {}, l.tekst.split('. ')[0] + '.') : '', el('small', {}, el('span', { class: 'bol', 'aria-hidden': 'true' }, '●'.repeat(l.niveau) + '○'.repeat(3 - l.niveau)), `${MOEILIJK[l.niveau]}, ${l.minuten} minuten${l.basis ? ', met uitbreiding' : ''}`), st ? el('small', { class: n || klaar(l.id) ? 'klaar' : undefined }, st) : '')));
  }));
  // een onderwerp op een eigen scherm, van makkelijk naar moeilijk
  async function toonOnderwerp(g) {
    const p = await pogingen(), klaar = id => staat.klaar[id] || p.some(q => q.les === id);
    const ls = [...window.LESSEN, ...window.OPDRACHTEN].filter(l => l.groep === g && !(staat.verberg && klaar(l.id))).sort(opNiveau);
    scherm.replaceChildren(el('section', { class: 'groep' }, el('h1', {}, GROEPEN[g][0]), el('p', {}, GROEPEN[g][1]),
      el('div', { class: 'spring' }, verbergKnop(() => toonOnderwerp(g))),
      ls.length ? bladen(ls, p, klaar) : el('p', {}, 'Hier heb je alles al gedaan. Knap!')));
  }
  async function start() {
    const p = await pogingen(), klaar = id => staat.klaar[id] || p.some(q => q.les === id);
    const volg = window.LESSEN.find(l => !klaar(l.id)) || window.LESSEN[window.LESSEN.length - 1];
    const c = el('canvas', { 'aria-hidden': 'true' }), bezig = staat.gezien[volg.id] > 0;
    const uit = [el('section', { class: 'volgend' }, c, el('div', {}, el('h1', {}, volg.titel), el('p', {}, volg.leer), el('a', { class: 'knop', href: '#/les/' + volg.id }, bezig ? 'Verder tekenen' : 'Begin met tekenen')))];
    const alles = [...window.LESSEN, ...window.OPDRACHTEN], van = g => alles.filter(l => l.groep === g);
    let dag = Math.floor(Date.now() / 864e5) % window.OPWARMING.length; const warm = el('p', {}, window.OPWARMING[dag]);
    const warmBlok = (el('section', { class: 'warm' }, el('div', {}, el('h2', {}, 'Twee minuten opwarmen'), warm), el('button', { type: 'button', class: 'knop stil', onclick: () => { dag = (dag + 1) % window.OPWARMING.length; warm.textContent = window.OPWARMING[dag]; } }, 'Een andere')));
    // drie manieren om te kijken; de keuze wordt onthouden
    const kies = el('div', { class: 'spring', role: 'group', 'aria-label': 'Sorteer de tekeningen' }), lijst = el('div');
    const toon = () => {
      const hoe = SORTEER[staat.sorteer] ? staat.sorteer : 'onderwerp';
      kies.replaceChildren(...Object.entries(SORTEER).map(([k, naam]) => el('button', { type: 'button', 'aria-pressed': String(k === hoe), onclick: () => { staat.sorteer = k; bewaar(); toon(); } }, naam)),
        hoe === 'onderwerp' ? '' : verbergKnop(toon));
      if (hoe === 'onderwerp') lijst.replaceChildren(...BLOKKEN.map(([kop, gs]) => el('section', { class: 'groep' }, el('h2', {}, kop),
        el('ul', { class: 'bladen tegels' }, gs.filter(g => van(g).length).map(g => {
          const ls = van(g).sort(opNiveau), k = ls.filter(l => klaar(l.id)).length, beeld = ls.find(l => !l.vrij);
          return el('li', {}, el('a', { class: 'vel', href: '#/onderwerp/' + g }, beeld ? el('img', { src: `voorbeelden/${beeld.id}.webp`, alt: '', loading: 'lazy', width: 1000, height: 750 }) : '', el('span', {}, el('b', {}, GROEPEN[g][0]), beeld ? '' : el('em', {}, GROEPEN[g][1]), el('small', {}, `${ls.length} ${ls.length === 1 ? 'tekening' : 'tekeningen'}, ${k} klaar`))));
        })))));
      else {
        const over = alles.filter(l => !(staat.verberg && klaar(l.id))).sort(opNiveau);
        const delen = hoe === 'moeilijk' ? [1, 2, 3].map(n => [MOEILIJK[n], over.filter(l => l.niveau === n)])
          : [['Even tussendoor, tot 20 minuten', over.filter(l => l.minuten <= 20)], ['Een half uurtje', over.filter(l => l.minuten > 20 && l.minuten <= 30)], ['Lekker lang', over.filter(l => l.minuten > 30)]];
        lijst.replaceChildren(...delen.filter(d => d[1].length).map(([kop, ls]) => el('section', { class: 'groep' }, el('h2', {}, kop), bladen(ls, p, klaar))));
      }
    };
    toon(); uit.push(kies, lijst, warmBlok);
    scherm.replaceChildren(...uit);
    // de volgende tekening tekent zichzelf één keer
    const t = new Tekenaar(c, volg, Math.min(1.6, Math.max(.6, c.clientWidth * devicePixelRatio / 1000)));
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { opruimen.push(() => t.weg()); return t.alles(); }
    const delen = volg.stappen.slice(0, volg.beeld).flatMap((s, i) => s.delen.map((d, j) => [i, j, t.duur(i, j)])).filter(d => d[2] > 0), tot = delen.reduce((a, d) => a + d[2], 0);
    let k = 0, u = 0, vorig = 0, id; t.begin(delen[0][0], delen[0][1]);
    const f = nu => {
      u += Math.min(.05, (nu - (vorig || nu)) / 1000) * tot / 9; vorig = nu;
      while (k < delen.length && u >= delen[k][2]) { t.tot(1); u -= delen[k][2]; if (++k < delen.length) t.begin(delen[k][0], delen[k][1]); }
      if (k >= delen.length) { t.alles(); return; }
      t.tot(u / delen[k][2]); t.aant = []; t.toon(); id = requestAnimationFrame(f);
    };
    id = requestAnimationFrame(f); opruimen.push(() => { cancelAnimationFrame(id); t.weg(); });
  }

  /* ---------- les afspelen ---------- */
  function toonLes(l, beginstap) {
    document.body.classList.add('leszicht');
    const c = el('canvas', { role: 'img', 'aria-label': 'Tekenanimatie: ' + l.titel });
    const zin = el('p', { class: 'zin', 'aria-live': 'polite' }), lijst = el('ol', { class: 'stappen' }), vul = el('i');
    const beurt = el('div', { class: 'beurt', hidden: true });
    const even = el('div', { class: 'beurt even', hidden: true }, el('p', {}, el('b', {}, 'Teken dit stukje na'), 'Neem rustig je tijd.'), el('button', { type: 'button', class: 'knop', onclick: () => verderDeel() }, 'Klaar, verder'), el('button', { type: 'button', class: 'knop stil', onclick: () => { ga(si, di); speel(true); } }, 'Leg nog eens uit'));
    const bStukje = el('button', { type: 'button', class: 'stukje', onclick: () => { staat.perStukje = staat.perStukje === false; bewaar(); zetKnoppen(); } });
    const kijk = el('div', { class: 'kijk', hidden: true }, el('b', {}, 'Eerst kijken'), el('ol', {}, (l.kijk || []).map(t => el('li', {}, t))), el('button', { type: 'button', class: 'knop', onclick: () => wissel() }, 'Start de les'), leesKnop(l.kijk || []));
    const doel = el('figure', { class: 'doel', hidden: true, onclick: () => wissel() }, el('img', { src: `voorbeelden/${l.id}.webp`, alt: '' }), el('figcaption', {}, 'Dit ga je tekenen'));
    const knop = (naam, tekst, f, extra) => el('button', Object.assign({ type: 'button', 'aria-label': tekst, title: tekst, onclick: f, html: ic(naam) }, extra));
    const bSpeel = el('button', { type: 'button', class: 'speel', onclick: () => wissel() });
    const bVorig = el('button', { type: 'button', 'aria-label': 'Vorige stap', onclick: () => { ga(Math.max(0, si - 1), 0); speel(true); }, html: ic('terug') + 'Vorige' });
    const opnieuw = () => { ga(si, 0); speel(true); };
    const bTraag = el('button', { type: 'button', onclick: () => { staat.traag = !staat.traag; bewaar(); zetKnoppen(); } }, 'Trager');
    const bStil = el('button', { type: 'button', onclick: () => { staat.stil = !staat.stil; bewaar(); zetKnoppen(); } });
    l.stappen.forEach((s, i) => lijst.append(el('li', { 'data-kop': i === l.basis && 'Uitbreiding: maak het echt' }, el('button', { type: 'button', onclick: () => { ga(i, 0); speel(true); } }, el('i', {}, String(i + 1)), s.titel))));
    scherm.replaceChildren(el('section', { class: 'les' },
      el('div', { class: 'tekenblad' }, c, doel),
      el('div', { class: 'zij' }, el('h1', {}, l.titel), zin, kijk, even, beurt, lijst, bStukje),
      el('div', { class: 'bediening' }, bVorig, bSpeel, knop('weer', 'Stap opnieuw', () => opnieuw()), el('button', { type: 'button', 'aria-label': 'Volgende stap', onclick: () => volgende(), html: 'Volgende' + ic('verder') }), el('div', { class: 'balk' }, vul), bTraag, bStil)));
    const t = new Tekenaar(c, l, Math.min(1.25, Math.max(1, c.clientWidth * devicePixelRatio / 1000)));
    let wacht = false, si = 0, di = 0, u = 0, speelt = false, klaarStap = false, vorig = 0, raf = 0, slot = null;
    c.addEventListener('click', () => wissel());

    const deel = () => l.stappen[si].delen[di];
    const audioDuur = () => (window.DUUR || {})[sleutel(deel().zeg)] || deel().zeg.length / 14;
    const D = () => Math.max(audioDuur() + .9, t.duur(si, di) * 1.25);
    const tempo = () => staat.traag ? .76 : .92;
    function zetKnoppen() {
      bSpeel.innerHTML = ic(speelt ? 'pauze' : 'speel') + (speelt ? 'Pauze' : wacht ? 'Verder' : 'Speel');
      const per = staat.perStukje !== false; bStukje.setAttribute('aria-pressed', per); bStukje.textContent = per ? 'Wacht na elk stukje: aan' : 'Wacht na elk stukje: uit';
      bTraag.setAttribute('aria-pressed', staat.traag); bStil.innerHTML = ic(staat.stil ? 'uit' : 'aan'); bStil.setAttribute('aria-label', staat.stil ? 'Stem aanzetten' : 'Stem uitzetten');
      bVorig.disabled = si === 0; stem.muted = staat.stil; stem.playbackRate = tempo();
    }
    let getoond = '';
    function zetStap() {
      if (zin.textContent !== deel().zeg) zin.textContent = deel().zeg;
      if (getoond !== String(si)) { getoond = String(si); [...lijst.children].forEach((li, i) => { const b = li.firstChild; b.classList.toggle('gedaan', i < si); i === si ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }); }
      const s = l.stappen[si], tot = s.delen.length; vul.style.width = 100 * (di + Math.min(1, u / D())) / tot + '%';
    }
    function laadStem() { stem.src = `audio/${sleutel(deel().zeg)}.mp3`; stem.playbackRate = tempo(); }
    function ga(s, d) { speelt = false; stem.pause(); si = s; di = d; u = 0; klaarStap = wacht = false; even.hidden = true; beurt.hidden = kijk.hidden = true; zin.hidden = false; doel.hidden = true; stopLezen(); t.naar(si, di); t.toon(); laadStem(); zetStap(); zetKnoppen(); }
    function speel(aan) {
      speelt = aan; zetKnoppen(); if (aan && !doel.hidden) { doel.hidden = kijk.hidden = true; stopLezen(); zetStap(); }
      if (aan) { if (u < audioDuur()) { stem.play().catch(() => { /* zonder stem gaat de animatie gewoon door */ }); } vorig = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(beeld); wakker(); }
      else stem.pause();
    }
    function wissel() { if (klaarStap) return volgende(); if (wacht) return verderDeel(); speel(!speelt); }
    function verderDeel() { wacht = false; even.hidden = true; di++; u = 0; t.begin(si, di); laadStem(); zetStap(); speel(true); }
    function volgende() { if (si < l.stappen.length - 1) { ga(si + 1, 0); speel(true); } else { ga(si, l.stappen[si].delen.length - 1); einde(); } }
    const uitleg = i => l.stappen[i].uitleg || ((window.UITLEG || {})[l.id] || [])[i];
    function einde() {
      speelt = wacht = false; even.hidden = true; klaarStap = true; t.tot(1); t.toon(); u = D(); zetStap(); zetKnoppen();
      const laatste = si === l.stappen.length - 1;
      const basisKlaar = !laatste && si === l.basis - 1;
      staat.gezien[l.id] = laatste || basisKlaar ? 0 : Math.max(staat.gezien[l.id] || 0, si + 1); if (laatste || basisKlaar) staat.klaar[l.id] = true; bewaar();
      beurt.replaceChildren(el('p', {}, el('b', {}, laatste ? 'Klaar met je tekening?' : basisKlaar ? 'Je tekening is klaar!' : 'Jouw beurt'), laatste ? 'Werk rustig af en neem er een foto van.' : basisKlaar ? 'Wil je ze nog echter maken? In de uitbreiding werk je met schaduw en licht.' : l.stappen[si].doen),
        ...(basisKlaar ? [el('img', { class: 'echt', src: `voorbeelden/${l.id}-echt.webp`, alt: 'Zo ziet het eruit met de uitbreiding' }), el('button', { type: 'button', class: 'knop', onclick: volgende }, 'Uitbreiding: maak het echt'), el('a', { class: 'knop stil', href: '#/foto/' + l.id }, 'Neem een foto')]
          : [laatste ? el('a', { class: 'knop', href: '#/foto/' + l.id }, 'Neem een foto') : el('button', { type: 'button', class: 'knop', onclick: volgende }, 'Volgende stap')]),
        uitleg(si) ? el('div', { class: 'hoe' }, el('b', {}, 'Zo doe je dat'), el('p', {}, uitleg(si)), leesKnop([uitleg(si)])) : '',
        (laatste || basisKlaar) && l.zelf ? el('a', { class: 'knop stil', href: '#/zelf/' + l.id }, 'Nu zelf, zonder voorbeeld') : '',
        el('button', { type: 'button', class: 'knop stil', onclick: opnieuw }, 'Bekijk deze stap opnieuw'));
      beurt.hidden = false; zin.hidden = true;
    }
    function beeld(nu) {
      if (!speelt) return;
      // de stem is de klok, zodat tekening en uitleg ook op een trage tablet gelijk lopen
      if (!stem.paused && !stem.ended && stem.currentTime > 0) u = Math.max(u, stem.currentTime);
      else u += Math.min(1, (nu - (vorig || nu)) / 1000) * tempo();
      vorig = nu;
      const d = D();
      t.tot(Math.min(1, u / d)); t.toon(); zetStap();
      if (u >= d) {
        if (di < l.stappen[si].delen.length - 1) {
          t.tot(1);
          // even stoppen zodat het kind dit stukje kan natekenen
          if (staat.perStukje !== false && (deel().doe || []).some(o => ['lijn', 'hulp', 'toon', 'vacht', 'haren', 'gom', 'veeg', 'gomhulp'].includes(o.op))) { wacht = true; speelt = false; t.toon(); even.hidden = false; zetKnoppen(); return; }
          di++; u = 0; t.begin(si, di); laadStem(); stem.play().catch(() => {}); zetStap(); }
        else return einde();
      }
      raf = requestAnimationFrame(beeld);
    }
    async function wakker() { try { if (!slot && navigator.wakeLock) { slot = await navigator.wakeLock.request('screen'); slot.addEventListener('release', () => slot = null); } } catch (e) { /* scherm mag dan uitgaan */ } }
    const toets = e => { if (e.target.closest('button,a,input')) return; if (e.key === ' ') { e.preventDefault(); wissel(); } else if (e.key === 'ArrowRight') volgende(); else if (e.key === 'ArrowLeft') { ga(Math.max(0, si - 1), 0); speel(true); } };
    const zicht = () => { if (document.hidden && speelt) speel(false); };
    document.addEventListener('keydown', toets); document.addEventListener('visibilitychange', zicht);
    opruimen.push(() => { speelt = false; stopLezen(); stem.pause(); cancelAnimationFrame(raf); t.weg(); if (slot) slot.release(); document.removeEventListener('keydown', toets); document.removeEventListener('visibilitychange', zicht); document.body.classList.remove('leszicht'); });
    const s0 = beginstap !== undefined ? beginstap : staat.gezien[l.id] || 0;
    ga(Math.max(0, Math.min(l.stappen.length - 1, s0)), 0);
    if (s0 === 0) { doel.hidden = false; kijk.hidden = !l.kijk; }
    if (s0 === 0) zin.textContent = `Leg klaar: ${l.nodig.join(', ')}. ${l.kijk ? 'Kijk dan rustig naar het voorbeeld.' : 'Druk op Speel als je er klaar voor bent.'}`;
    document.fonts && document.fonts.ready.then(() => t.toon());
  }

  /* ---------- foto en feedback ---------- */
  async function verklein(bestand) {
    let b; try { b = await createImageBitmap(bestand, { imageOrientation: 'from-image' }); } catch (e) { throw new Error('Deze foto kan ik niet openen. Neem een nieuwe foto of kies een jpg.'); }
    const f = Math.min(1, 1100 / Math.max(b.width, b.height)), c = el('canvas'); c.width = Math.round(b.width * f); c.height = Math.round(b.height * f);
    c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); b.close();
    return new Promise(ja => c.toBlob(ja, 'image/jpeg', .85));
  }
  /* 'Neem een foto': op Android en iPad opent dit meteen de camera-app (capture), elders een camerascherm in de app zelf */
  const mobiel = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const bestandKnop = (tekst, f, id, stil, camera) => { const i = el('input', { type: 'file', accept: 'image/*', class: 'bestand', id, onchange: e => { const b = e.target.files[0]; if (b) f(b); } }); if (camera) i.setAttribute('capture', 'environment'); return [i, el('label', { class: 'knop' + (stil ? ' stil' : ''), for: id }, tekst)]; };
  const fotoKnoppen = f => [
    !mobiel && navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? el('button', { type: 'button', class: 'knop', onclick: () => camera(f) }, 'Neem een foto') : bestandKnop('Neem een foto', f, 'fotocamera', false, true),
    bestandKnop('Kies een foto', f, 'fotokeuze', true)].flat();
  async function camera(f) {
    const video = el('video', { playsinline: '', autoplay: '' }), melding = el('p', { role: 'status' }, 'De camera gaat open. Kies Toestaan als je tablet dat vraagt.');
    video.muted = true; let stroom = null, dicht = false;
    const sluit = () => { if (dicht) return; dicht = true; if (stroom) stroom.getTracks().forEach(t => t.stop()); d.remove(); };
    const maak = el('button', { type: 'button', class: 'knop', disabled: true, onclick: () => {
      const c = el('canvas'); c.width = video.videoWidth; c.height = video.videoHeight; c.getContext('2d').drawImage(video, 0, 0);
      c.toBlob(b => { sluit(); f(b); }, 'image/jpeg', .92);
    } }, 'Maak de foto');
    const d = el('dialog', { class: 'camera', 'aria-label': 'Foto nemen', onclose: sluit }, video, melding, el('div', { class: 'rij' }, maak, el('button', { type: 'button', class: 'knop stil', onclick: () => sluit() }, 'Stoppen')));
    document.body.append(d); d.showModal(); opruimen.push(sluit);
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1440 } } });
      if (dicht) return s.getTracks().forEach(t => t.stop());
      stroom = s; video.srcObject = s; await video.play(); maak.disabled = false; melding.textContent = 'Hou je blad helemaal in beeld.';
    } catch (e) { if (!dicht) melding.textContent = e.name === 'NotAllowedError' ? 'De camera mag niet open. Vraag aan mama of papa om de camera toe te staan voor deze site, of gebruik Kies een foto.' : 'Ik vind geen camera die werkt. Gebruik Kies een foto.'; }
  }

  /* zelf tekenen: een opdracht zonder voorbeeldlijnen, uit een les of los */
  function toonZelf(l) {
    const tekst = l.vrij ? l.tekst : l.zelf, vragen = l.vrij ? l.kijk : [];
    scherm.replaceChildren(el('section', { class: 'papier' }, el('h1', {}, l.vrij ? l.titel : 'Nu zelf: ' + l.titel.toLowerCase()),
      el('p', { class: 'opdracht' }, tekst),
      vragen.length ? [el('h2', {}, 'Eerst kijken'), el('ul', { class: 'goed' }, vragen.map(t => el('li', {}, t)))] : '',
      el('h2', {}, 'Zo kijkt een tekenaar'), el('ol', { class: 'goed' }, ['Kijk een volle minuut voor je begint. Zoek de grote vorm.', 'Kijk telkens opnieuw terwijl je tekent, vaker naar het voorwerp dan naar je blad.', 'Kijk op het einde nog een keer. Klopt alles?'].map(t => el('li', {}, t))),
      el('p', {}, 'Het hoeft niet te lijken op een foto. Je oefent je ogen, en daarvan leer je het meest.'),
      el('div', { class: 'rij' }, el('a', { class: 'knop', href: `#/foto/${l.id}/zelf` }, 'Klaar, neem een foto'), leesKnop([tekst, ...vragen]))));
    opruimen.push(stopLezen);
  }

  function toonFoto(l, zelf) {
    const fout = el('p', { class: 'fout', role: 'alert', hidden: true }); let materiaal = l.materiaal || 'potlood';
    scherm.replaceChildren(el('section', { class: 'papier' }, el('h1', {}, 'Neem een foto van je tekening'),
      el('p', {}, 'Leg je blad plat, op een plek met veel licht. Hou je tablet er recht boven, zonder schaduw van je hand.'),
      el('fieldset', { class: 'keuze' }, el('legend', {}, 'Waarmee tekende je?'), Object.keys(MATERIAAL).map(m => el('label', {}, el('input', { type: 'radio', name: 'materiaal', checked: m === materiaal, onchange: () => { materiaal = m; } }), MATERIAAL[m]))),
      el('div', { class: 'rij' }, fotoKnoppen(async b => {
        try { const foto = await verklein(b), p = { id: Date.now(), les: l.id, zelf: zelf || !!l.vrij, materiaal, foto, check: [], feedback: null }; await bewaarPoging(p); if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); location.hash = '#/tekening/' + p.id; }
        catch (e) { fout.textContent = e.message || 'De foto is niet bewaard. Probeer het nog eens.'; fout.hidden = false; }
      })), fout));
  }

  const schaal = n => el('span', { class: 'schaal', role: 'img', 'aria-label': NIVEAU[n] }, [1, 2, 3, 4].map(i => el('i', { class: i <= n ? 'v' + i : undefined })));

  async function vraagFeedback(p, l, vorige) {
    if (!staat.code) throw new Error('De code voor feedback is nog niet ingevuld. Vraag aan mama of papa om dat te doen bij Ouders.');
    const vb = p.zelf ? null : await fetch(`voorbeelden/${l.id}.webp`).then(r => r.blob()).catch(() => null);
    let r;
    try {
      r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code: staat.code, titel: p.zelf ? 'eigen tekening: ' + l.titel : l.titel, materiaal: p.materiaal || l.materiaal || 'potlood', aandacht: p.zelf ? 'Dit is een eigen tekening zonder voorbeeld. Kijk of het kind goed waarnam: grote vorm, verhoudingen, licht en donker. Een andere keuze dan in een les is geen fout. De opdracht was: ' + (l.tekst || l.zelf) : l.aandacht, stappen: l.stappen.map(s => s.titel), vorige: vorige || '', foto: (await blobNaarData(p.foto)).split(',')[1], voorbeeld: vb ? (await blobNaarData(vb)).split(',')[1] : '' }) });
    } catch (e) { throw new Error('Er is geen internet. Je foto is bewaard, dus je kunt later feedback vragen.'); }
    const j = await r.json().catch(() => null);
    if (!r.ok || !j) throw new Error({ 401: 'De code voor feedback klopt niet. Vraag aan mama of papa om ze na te kijken bij Ouders.', 429: 'Je hebt vandaag al veel feedback gevraagd. Morgen kan het weer. Je foto is bewaard.', 503: 'De feedback is nog niet aangezet. Je foto is bewaard, dus je kunt ze later vragen.' }[r.status] || 'De feedback lukt nu niet. Je foto is bewaard, dus probeer het straks opnieuw.');
    return j;
  }

  async function toonTekening(id) {
    const alle = await pogingen(), p = alle.find(q => q.id === id), l = p && les(p.les);
    if (!l) return toonMap();
    const eerder = alle.filter(q => q.les === p.les && !!q.zelf === !!p.zelf && q.id < p.id), f = p.feedback;
    const fout = el('p', { class: 'fout', role: 'alert', hidden: true }), vak = el('div');
    const vraag = el('button', { type: 'button', class: 'knop', onclick: async () => {
      vraag.disabled = true; fout.hidden = true; const w = el('p', { class: 'wacht', role: 'status' }, 'Even goed kijken naar je tekening…'); vak.append(w);
      try {
        const v = [...eerder].reverse().find(q => q.feedback && q.feedback.is_tekening);
        p.feedback = await vraagFeedback(p, l, v && v.feedback.tip); await bewaarPoging(p); if (location.hash === '#/tekening/' + id) toonTekening(id);
      } catch (e) { w.remove(); vraag.disabled = false; fout.textContent = e.message; fout.hidden = false; }
    } }, 'Vraag feedback');
    if (f && f.is_tekening) {
      vak.append(el('h2', {}, 'Dit is al goed'), el('ul', { class: 'goed' }, f.goed.map(g => el('li', {}, g))),
        f.vooruitgang ? el('p', {}, f.vooruitgang) : '',
        el('h2', {}, 'Probeer dit de volgende keer'), el('p', { class: 'tip' }, f.tip),
        f.stap >= 1 && f.stap <= l.stappen.length ? el('div', { class: 'rij' }, el('a', { class: 'knop stil', href: `#/les/${l.id}/${f.stap}` }, `Bekijk stap ${f.stap} opnieuw`)) : '',
        el('p', {}, 'Teken het gerust nog een keer, met alleen deze tip in je hoofd. Van een tweede versie leer je het meest.'),
        el('h2', {}, 'Je grijstinten'), el('dl', { class: 'tinten' }, Object.keys(VAARDIG).flatMap(k => [el('dt', {}, VAARDIG[k]), el('dd', {}, schaal(f.scores[k])), el('dd', {}, NIVEAU[f.scores[k]])])));
    } else {
      if (f) vak.append(el('p', { class: 'tip' }, f.tip), el('p', {}, 'Neem een nieuwe foto en vraag opnieuw feedback.'));
      vak.append(el('h2', {}, 'Kijk eerst zelf'), el('ul', { class: 'vink' }, (p.zelf ? ZELFCHECK : l.check).map((t, i) => el('li', {}, el('label', {}, el('input', { type: 'checkbox', checked: p.check.includes(i), onchange: e => { p.check = e.target.checked ? [...p.check, i] : p.check.filter(x => x !== i); bewaarPoging(p); } }), t)))),
        el('div', { class: 'rij' }, vraag), fout);
    }
    scherm.replaceChildren(el('section', { class: 'papier' }, el('h1', {}, p.zelf && !l.vrij ? 'Zelf getekend: ' + l.titel.toLowerCase() : l.titel),
      el('div', { class: 'naast' }, el('figure', {}, el('img', { src: fotoUrl(p.foto), alt: 'Jouw tekening' }), el('figcaption', {}, `Jouw tekening${p.materiaal === 'houtskool' ? ' in houtskool' : ''}, ${datum(p.id)}`)),
        p.zelf && !eerder.length ? '' : el('figure', {}, el('img', { src: eerder.length ? fotoUrl(eerder[0].foto) : `voorbeelden/${l.id}.webp`, alt: eerder.length ? 'Je eerste tekening' : 'Het voorbeeld' }), el('figcaption', {}, eerder.length ? 'Je eerste poging, ' + datum(eerder[0].id) : 'Het voorbeeld'))),
      vak, el('div', { class: 'rij' }, el('a', { class: 'knop stil', href: '#/foto/' + l.id + (p.zelf ? '/zelf' : '') }, 'Nieuwe foto'), !p.zelf && l.zelf ? el('a', { class: 'knop stil', href: '#/zelf/' + l.id }, 'Nu zelf, zonder voorbeeld') : '', el('a', { class: 'knop stil', href: '#/map' }, 'Naar mijn map'))));
  }

  /* ---------- map met alle tekeningen ---------- */
  async function toonMap() {
    const p = await pogingen(), m = p.filter(q => q.feedback && q.feedback.is_tekening), n = window.LESSEN.filter(l => staat.klaar[l.id] || p.some(q => q.les === l.id)).length;
    const uit = [el('section', { class: 'papier' }, el('h1', {}, 'Mijn map'),
      el('p', {}, p.length ? `Je volgde ${n} van de ${window.LESSEN.length} lessen en bewaarde ${p.length} ${p.length === 1 ? 'tekening' : 'tekeningen'}.` : 'Hier komen al je tekeningen. Volg een les en neem een foto van je blad, dan zie je hier hoe je groeit.'),
      m.length ? [el('h2', {}, 'Zo groei je'), el('p', {}, 'Elk vakje is één tekening. Hoe donkerder, hoe sterker.'), el('dl', { class: 'tinten', style: 'margin-top:14px' }, Object.keys(VAARDIG).flatMap(k => {
        const r = m.slice(-12).map(q => q.feedback.scores[k]), nu = Math.round(r.slice(-3).reduce((a, b) => a + b, 0) / Math.min(3, r.length));
        return [el('dt', {}, VAARDIG[k]), el('dd', {}, el('span', { class: 'schaal', role: 'img', 'aria-label': r.map(x => NIVEAU[x]).join(', ') }, r.map(x => el('i', { class: 'v' + x })))), el('dd', {}, 'Nu: ' + NIVEAU[nu])];
      }))] : '', p.length ? '' : el('div', { class: 'rij' }, el('a', { class: 'knop', href: '#/' }, 'Kies een les')))];
    [...window.LESSEN, ...window.OPDRACHTEN].forEach(l => {
      const q = p.filter(x => x.les === l.id); if (!q.length) return;
      uit.push(el('section', { class: 'papier' }, el('h2', { style: 'margin-top:0' }, l.titel), el('div', { class: 'album' }, q.map((x, i) => el('a', { href: '#/tekening/' + x.id }, el('figure', {}, el('img', { src: fotoUrl(x.foto), alt: `${l.titel}, poging ${i + 1}` }), el('figcaption', {}, `${x.zelf ? 'Zelf getekend' : 'Poging ' + (i + 1)}, ${new Date(x.id).toLocaleDateString('nl-BE', { day: 'numeric', month: 'short' })}`)))))));
    });
    scherm.replaceChildren(...uit);
  }

  /* ---------- ouders ---------- */
  function toonOuders() {
    const inv = el('input', { type: 'password', id: 'code', autocomplete: 'off', value: staat.code }), meld = el('p', { role: 'status' }), meld2 = el('p', { role: 'status' });
    scherm.replaceChildren(el('section', { class: 'papier' }, el('h1', {}, 'Voor ouders'),
      el('h2', {}, 'Feedback op tekeningen'), el('p', {}, 'Na een klik op "Vraag feedback" gaat enkel de foto van de tekening naar Claude (Anthropic). Dat kost enkele eurocent per foto, met een maximum per dag. ' + (ACHTER ? 'Deze pagina heeft een eigen code.' : 'De code is dezelfde als bij de Verhalendraak.') + ' Zorg dat er geen personen op de foto staan.'),
      el('div', { class: 'rij' }, el('label', { for: 'code' }, 'Code'), inv, el('button', { type: 'button', class: 'knop', onclick: () => { staat.code = inv.value.trim(); bewaar(); meld.textContent = staat.code ? 'De code is bewaard op dit toestel.' : 'De code is gewist.'; } }, 'Code bewaren')), meld,
      el('h2', {}, 'Reservekopie'), el('p', {}, 'De tekeningen staan enkel op dit toestel. Bewaar af en toe een kopie, zeker voor je de browsergegevens wist of van toestel wisselt.'),
      el('div', { class: 'rij' }, el('button', { type: 'button', class: 'knop stil', onclick: async () => {
        const p = await pogingen(), { code, ...rest } = staat, d = { app: 'tekenatelier', staat: rest, pogingen: await Promise.all(p.map(async q => ({ ...q, foto: await blobNaarData(q.foto) }))) };
        const u = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' })); el('a', { href: u, download: `tekenatelier-${new Date().toISOString().slice(0, 10)}.json` }).click(); setTimeout(() => URL.revokeObjectURL(u), 9000); meld2.textContent = `Kopie gemaakt met ${p.length} tekeningen.`;
      } }, 'Kopie bewaren'), el('input', { type: 'file', accept: '.json,application/json', class: 'bestand', id: 'terug', onchange: async e => {
        try { const d = JSON.parse(await e.target.files[0].text()); if (d.app !== 'tekenatelier') throw 0; for (const q of d.pogingen) await bewaarPoging({ ...q, foto: dataNaarBlob(q.foto) }); Object.assign(staat.gezien, d.staat.gezien); Object.assign(staat.klaar, d.staat.klaar); bewaar(); meld2.textContent = `${d.pogingen.length} tekeningen teruggezet.`; }
        catch (x) { meld2.textContent = 'Dit bestand is geen kopie van het Tekenatelier. Er is niets gewijzigd.'; }
      } }), el('label', { class: 'knop stil', for: 'terug' }, 'Kopie terugzetten')), meld2));
  }

  /* ---------- navigatie ---------- */
  const terug = $('#terug'); let hier = '', vandaan = '';
  // elk scherm behalve het startscherm heeft een terugknop; van een tekening naar de les of de camera ga je terug naar die tekening
  function zetTerug(a, l) {
    if (location.hash !== hier) { vandaan = hier; hier = location.hash; }
    const tek = vandaan.startsWith('#/tekening/') && (a === 'les' || a === 'foto' || a === 'zelf');
    const [naar, tekst] = tek ? [vandaan, 'Mijn tekening'] : a === 'foto' && l ? (l.vrij || location.hash.endsWith('/zelf') ? ['#/zelf/' + l.id, 'Terug naar de opdracht'] : ['#/les/' + l.id, 'Terug naar de les']) : a === 'zelf' && l && !l.vrij ? ['#/les/' + l.id, 'Terug naar de les'] : a === 'tekening' ? ['#/map', 'Mijn map'] : a === 'les' && l && (staat.sorteer || 'onderwerp') === 'onderwerp' ? ['#/onderwerp/' + l.groep, GROEPEN[l.groep][0]] : ['#/', 'Alle lessen'];
    terug.hidden = !(a === 'onderwerp' || a === 'les' && l || a === 'zelf' && l || a === 'foto' && l || a === 'tekening' || a === 'map' || a === 'ouders');
    terug.href = naar; terug.innerHTML = ic('links') + '<span></span>'; terug.lastChild.textContent = tekst;
  }
  async function route() {
    opruimen.forEach(f => f()); opruimen = []; urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
    const [, a, b, c] = location.hash.split('/'), l = les(b);
    document.querySelectorAll('[data-nav]').forEach(n => n.dataset.nav === ({ map: 'map', tekening: 'map', ouders: 'ouders' }[a] || '') ? n.setAttribute('aria-current', 'page') : n.removeAttribute('aria-current'));
    zetTerug(a, l); scrollTo(0, 0);
    if (l && (a === 'zelf' || a === 'les' && l.vrij)) toonZelf(l); else if (a === 'les' && l) toonLes(l, c ? +c - 1 : undefined); else if (a === 'foto' && l) toonFoto(l, c === 'zelf'); else if (a === 'tekening') await toonTekening(+b); else if (a === 'map') await toonMap(); else if (a === 'ouders') toonOuders(); else if (a === 'onderwerp' && GROEPEN[b]) await toonOnderwerp(b); else await start();
    document.title = ((a === 'les' || a === 'zelf') && l ? l.titel + ' | ' : '') + 'Tekenatelier';
  }
  addEventListener('hashchange', route); route();
})();
