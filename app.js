"use strict";
const $ = s => document.querySelector(s);
const scherm = $("#scherm");

/* ── voortgang (blijft op dit toestel) ── */
let bewaar = { sterren: 0, woord: {}, stil: false, richting: "nl" };
try { Object.assign(bewaar, JSON.parse(localStorage.getItem("spaans") || "{}")); } catch (e) {}
const opslaan = () => { try { localStorage.setItem("spaans", JSON.stringify(bewaar)); } catch (e) {} };

const ALLE = LESSEN.flatMap(l => l.woorden.map(([nl, es, pl]) => ({ nl, es, pl, les: l.nr, id: l.nr + "|" + es })));
const niveau = w => bewaar.woord[w.id] || 0;            // 0 (nieuw) t/m 3 (gekend)
function onthoud(w, goed) {
  bewaar.woord[w.id] = goed ? Math.min(3, niveau(w) + 1) : Math.max(0, niveau(w) - 1);
  opslaan();
}
const beheersing = lijst => lijst.reduce((s, w) => s + niveau(w), 0) / (3 * lijst.length);
const maat = lijst => { const n = Math.floor(beheersing(lijst) * 3 + .01); return "★".repeat(n) + "☆".repeat(3 - n); };

const schud = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kies = a => a[Math.random() * a.length | 0];
/* moeilijke woorden eerst */
const selectie = (lijst, n) => schud(lijst).sort((a, b) => niveau(a) - niveau(b) + (Math.random() - .5) * 2).slice(0, n);

/* ── geluid en uitspraak ── */
let audio;
function toon(noten) {
  if (bewaar.stil) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    noten.forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .1;
      o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .25);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .26);
    });
  } catch (e) {}
}
function zeg(tekst) {
  if (bewaar.stil || !window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(tekst.replace(/…/g, ""));
  u.lang = "es-ES"; u.rate = .85;
  const stem = speechSynthesis.getVoices().find(v => /^es[-_]ES/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^es/i.test(v.lang));
  if (stem) u.voice = stem;
  speechSynthesis.speak(u);
}
const toonGeluid = () => $("#geluid").textContent = bewaar.stil ? "🔇" : "🔊";
$("#geluid").onclick = () => { bewaar.stil = !bewaar.stil; opslaan(); toonGeluid(); };

/* ── complimenten, sterren, confetti ── */
const LOF = ["¡Muy bien!", "¡Genial!", "¡Fantástico!", "¡Súper!", "¡Bravo!", "¡Olé!", "¡Excelente!", "¡Perfecto!"];
const TROOST = ["Bijna! Volgende keer lukt het.", "Niet erg, zo leer je!", "Goed geprobeerd!", "Kijk even goed en onthoud."];
const praat = t => $("#wolkje").textContent = t;
function spring() { const p = $("#kiko"); p.classList.remove("blij"); void p.offsetWidth; p.classList.add("blij"); }
let reeks = 0;
const herkanst = () => window.SpaansAvatar?.awardPoints({ isRetryCorrect: true, isCorrect: null });
function goed() {
  reeks++; bewaar.sterren++; opslaan(); $("#sterren").textContent = bewaar.sterren;
  const extra = reeks % 5 === 0;
  const lof = extra ? reeks + " op rij! 🔥" : kies(LOF);
  praat(lof); spring(); toon([523, 659, 784]);
  document.querySelectorAll(".pop").forEach(e => e.remove());
  const p = document.createElement("div"); p.className = "pop"; p.textContent = lof; p.setAttribute("aria-hidden", "true");
  document.body.append(p); setTimeout(() => p.remove(), 1200);
  confetti(extra ? 140 : 30);
  window.SpaansAvatar?.awardPoints({ xp: 10, coins: 1, isCorrect: true, isListen: location.hash.includes("/luister") });
  const saldo = window.SpaansAvatar?.getState().coins;
  if (saldo && saldo % 10 === 0) praat("🎁 " + saldo + " sterren! Tik op je avatar en kies iets.");
}
function mis() { reeks = 0; praat(kies(TROOST)); toon([240, 180]);
  window.SpaansAvatar?.awardPoints({ xp: 0, coins: 0, isCorrect: false, isListen: location.hash.includes("/luister") }); }

const doek = $("#confetti"), ctx = doek.getContext("2d");
let snippers = [], bezig = false;
function confetti(n) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  doek.width = innerWidth; doek.height = innerHeight;
  for (let i = 0; i < n; i++) snippers.push({ x: innerWidth / 2, y: innerHeight * .45, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 3, k: kies(["#e2483d", "#ffc83d", "#2e9e6b", "#1d4e9e", "#ff7ab6"]), r: Math.random() * 6 });
  if (!bezig) { bezig = true; requestAnimationFrame(teken); }
}
function teken() {
  ctx.clearRect(0, 0, doek.width, doek.height);
  snippers = snippers.filter(s => s.y < doek.height + 20);
  for (const s of snippers) {
    s.x += s.vx; s.y += s.vy; s.vy += .35; s.vx *= .98; s.r += .2;
    ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.r); ctx.fillStyle = s.k; ctx.fillRect(-5, -3, 10, 6); ctx.restore();
  }
  if (snippers.length) requestAnimationFrame(teken); else bezig = false;
}

/* ── schermen ── */
const KLEUREN = ["#e2483d", "#2e9e6b", "#1d4e9e", "#e07a00", "#8a4fc4", "#0c8a9a"];
let beurt = 0;                       // maakt oude timers ongeldig na wisselen van scherm
const later = (fn, ms) => { const b = beurt; setTimeout(() => { if (b === beurt) fn(); }, ms); };
const hoeken = "<i></i><i></i><i></i><i></i>";

function home() {
  praat(kies(["¡Hola! Ik ben Kiko. Kies een tegel!", "¡Hola! Spring je mee? Kies een tegel.", "¡Vamos, kangoeroes! Kies een tegel."]));
  const nieuwste = Math.max(...LESSEN.map(l => l.nr));
  scherm.innerHTML = `<h1>Spaanse woordjes</h1><div class="tegels">
    <a class="tegel alles" href="#alles">${hoeken}<svg class="vlag" viewBox="0 0 30 20" aria-hidden="true"><path fill="#c60b1e" d="M0 0H30V20H0Z"/><path fill="#ffc400" d="M0 5H30V15H0Z"/></svg><b>Alles door elkaar</b><small>${ALLE.length} woorden van het hele jaar</small><span class="maat">${maat(ALLE)}</span></a>
    ${[...LESSEN].sort((a, b) => a.nr - b.nr).map(l => {
      const lijst = ALLE.filter(w => w.les === l.nr);
      return `<a class="tegel" style="--k:${KLEUREN[(l.nr - 1) % KLEUREN.length]}" href="#les${l.nr}">${hoeken}${l.nr === nieuwste ? '<span class="nieuw">nieuw</span>' : ""}
        <span class="pl">${l.plaatje}</span><small>Les ${l.nr}</small><b>${l.titel}</b><span class="maat">${maat(lijst)}</span></a>`;
    }).join("")}</div>`;
}

const SPELLEN = [
  ["praat", "💬", "Praat met Kiko", "Een gesprekje in het Spaans", "#0c8a9a"],
  ["kaarten", "🃏", "Flashcards", "Draai de kaart om", "#1d4e9e"],
  ["kiezen", "🎯", "Kies het juiste", "Tik op het goede antwoord", "#e2483d"],
  ["luister", "👂", "Luisteren", "Welk woord hoor je?", "#8a4fc4"],
  ["memory", "🧩", "Memory", "Zoek de paren", "#2e9e6b"],
  ["typ", "✏️", "Schrijven", "Typ het Spaanse woord", "#e07a00"]
];
function menu(sleutel, lijst, titel) {
  const metGesprek = LESSEN.some(l => "les" + l.nr === sleutel && l.gesprek);
  praat("Wat gaan we doen?");
  scherm.innerHTML = `<h2>${titel}</h2><div class="spellen">${SPELLEN.filter(([s]) => s !== "praat" || metGesprek).map(([s, pl, naam, uitleg, k]) =>
    `<a class="spel" style="--k:${k}" href="#${sleutel}/${s}"><span>${pl}</span><div><b>${naam}</b><small>${uitleg}</small></div></a>`).join("")}</div>
    <details class="lijst"><summary>📖 Bekijk de woorden</summary>${lijst.map((w, i) =>
      `<div><span>${w.pl}</span><span>${w.nl}</span><b lang="es">${w.es}</b><button data-i="${i}" aria-label="Luister">🔊</button></div>`).join("")}</details>`;
  scherm.querySelectorAll("[data-i]").forEach(b => b.onclick = () => zeg(lijst[b.dataset.i].es));
}

const balk = (i, n) => `<div class="balk"><i style="width:${i / n * 100}%"></i></div>`;
function richtingKnoppen(opnieuw) {
  const d = document.createElement("div"); d.className = "richting";
  d.innerHTML = [["nl", "Nederlands → Spaans"], ["es", "Spaans → Nederlands"]].map(([r, t]) => `<button data-r="${r}" aria-pressed="${bewaar.richting === r}">${t}</button>`).join("");
  d.querySelectorAll("button").forEach(b => b.onclick = () => { bewaar.richting = b.dataset.r; opslaan(); beurt++; opnieuw(); });
  scherm.prepend(d);
}

function einde(juist, totaal, opnieuw, sleutel) {
  window.SpaansAvatar?.awardPoints({ xp: 25, coins: 0, completedRound: true, isPerfect: juist === totaal, topic: location.hash });
  const deel = juist / totaal, n = deel >= .9 ? 3 : deel >= .65 ? 2 : 1;
  const [pl, tekst] = n === 3 ? ["🏆", "¡Fantástico! Wat ben jij goed!"] : n === 2 ? ["🎉", "¡Muy bien! Knap gedaan!"] : ["💪", "Goed geoefend! Nog een keer en je kent ze nog beter."];
  praat(n > 1 ? "¡Bravo! Ik spring van blijdschap!" : "¡Vamos! Ik help je."); spring(); toon([523, 659, 784, 1047]); if (n > 1) confetti(180);
  scherm.innerHTML = `<div class="einde"><img src="kiko.svg?v=2" alt=""><div class="pl">${pl}</div><h2>${tekst}</h2><div class="rij">${"⭐".repeat(n)}</div>
    <h2>${juist} van de ${totaal} meteen juist</h2>
    <div class="knoppen"><button class="knop" id="nog">Nog een keer</button><a class="knop wit" href="#${sleutel}">Ander spel</a></div></div>`;
  $("#nog").onclick = () => { beurt++; opnieuw(); };
}

/* ── flashcards ── */
function kaarten(lijst, sleutel) {
  let stapel = selectie(lijst, 15), totaal = stapel.length, klaar = 0, meteen = 0;
  const gemist = new Set();
  (function volgende() {
    if (!stapel.length) return einde(meteen, totaal, () => kaarten(lijst, sleutel), sleutel);
    const w = stapel[0], nl = bewaar.richting === "nl";
    praat("Ken jij deze?");
    scherm.innerHTML = `${balk(klaar, totaal)}<div class="kaartvak"><button class="kaart" id="kaart">
      <span class="zijde"><span class="pl">${w.pl}</span><span class="groot">${nl ? w.nl : w.es}</span><small>Tik om te draaien</small></span>
      <span class="zijde achter"><span class="pl">${w.pl}</span><span class="groot">${nl ? w.es : w.nl}</span><small lang="es">${nl ? w.nl : w.es}</small></span></button></div>
      <div class="knoppen"><button class="knop wit" id="hoor">🔊 Luister</button></div>
      <div class="knoppen" id="oordeel" hidden><button class="knop" style="--k:var(--tomaat)" id="nogniet">Nog oefenen</button><button class="knop" style="--k:var(--blad)" id="ken">Ik ken het!</button></div>`;
    richtingKnoppen(() => kaarten(lijst, sleutel));
    $("#kaart").onclick = () => { const om = $("#kaart").classList.toggle("om"); $("#oordeel").hidden = false; if (om === nl) zeg(w.es); };
    $("#hoor").onclick = () => zeg(w.es);
    $("#ken").onclick = () => { stapel.shift(); klaar++; if (!gemist.has(w.id)) { meteen++; onthoud(w, true); } goed(); if (gemist.has(w.id)) herkanst(); volgende(); };
    $("#nogniet").onclick = () => { stapel.shift(); stapel.splice(3, 0, w); gemist.add(w.id); onthoud(w, false); reeks = 0; praat("Die komt straks terug."); volgende(); };
  })();
}

/* ── meerkeuze en luisteren ── */
function quiz(lijst, sleutel, luisteren) {
  const vragen = selectie(lijst, 10); let i = 0, juist = 0;
  (function volgende() {
    if (i >= vragen.length) return einde(juist, vragen.length, () => quiz(lijst, sleutel, luisteren), sleutel);
    const w = vragen[i], nl = !luisteren && bewaar.richting === "nl", veld = nl ? "es" : "nl";
    const opties = schud([w, ...schud(ALLE.filter(x => x[veld] !== w[veld])).slice(0, 3)]);
    scherm.innerHTML = `${balk(i, vragen.length)}<div class="vraag">${luisteren
      ? `<button class="knop" id="hoor">🔊 Speel af</button><p class="uitleg">Wat betekent het woord?</p>`
      : `<div class="pl">${w.pl}</div><div class="groot">${nl ? w.nl : w.es}</div>${nl ? "" : '<button id="hoor">🔊 Luister</button>'}`}</div>
      <div class="keuzes">${opties.map(o => `<button class="keuze">${o[veld]}</button>`).join("")}</div>`;
    if (!luisteren) richtingKnoppen(() => quiz(lijst, sleutel, luisteren));
    const hoor = $("#hoor"); if (hoor) hoor.onclick = () => zeg(w.es);
    if (!nl) later(() => zeg(w.es), 350);
    const knoppen = [...scherm.querySelectorAll(".keuze")];
    knoppen.forEach((k, n) => k.onclick = () => {
      const ok = opties[n] === w;
      knoppen.forEach(x => x.disabled = true);
      knoppen[opties.indexOf(w)].classList.add("juist");
      onthoud(w, ok);
      if (ok) { juist++; goed(); if (nl) zeg(w.es); } else { k.classList.add("fout"); mis(); zeg(w.es); }
      i++; later(volgende, ok ? 1200 : 2500);
    });
  })();
}

/* ── memory ── */
function memory(lijst, sleutel) {
  const paren = selectie(lijst, 6);
  const tegels = schud(paren.flatMap(w => [{ w, t: w.nl, es: false }, { w, t: w.es, es: true }]));
  let open = [], gevonden = 0, fouten = 0, vast = false;
  praat("Zoek de paren!");
  scherm.innerHTML = `<h2>Nederlands bij Spaans</h2><div class="memory">${tegels.map((_, i) => `<button class="m" data-i="${i}">🌞</button>`).join("")}</div>`;
  scherm.querySelectorAll(".m").forEach(b => b.onclick = () => {
    const t = tegels[b.dataset.i];
    if (vast || b.classList.contains("open") || b.classList.contains("klaar")) return;
    b.classList.add("open"); b.textContent = t.t; if (t.es) zeg(t.t);
    open.push({ b, t });
    if (open.length < 2) return;
    const [a, c] = open; vast = true;
    if (a.t.w === c.t.w) {
      later(() => {
        [a, c].forEach(x => x.b.className = "m klaar"); open = []; vast = false; gevonden++; onthoud(t.w, true); goed();
        if (gevonden === paren.length) later(() => einde(Math.max(0, paren.length - Math.floor(fouten / 2)), paren.length, () => memory(lijst, sleutel), sleutel), 1300);
      }, 500);
    } else {
      fouten++;
      later(() => { [a, c].forEach(x => { x.b.classList.remove("open"); x.b.textContent = "🌞"; }); open = []; vast = false; }, 1400);
    }
  });
}

/* ── schrijven ── */
const kaal = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[¿?¡!.,…]/g, "").replace(/\s+/g, " ").trim();
const netjes = s => s.toLowerCase().normalize("NFC").replace(/[¿?¡!.,…]/g, "").replace(/\s+/g, " ").trim();
function typ(lijst, sleutel) {
  const vragen = selectie(lijst, 8); let i = 0, juist = 0;
  (function volgende() {
    if (i >= vragen.length) return einde(juist, vragen.length, () => typ(lijst, sleutel), sleutel);
    const w = vragen[i]; let kans = 1, af = false;
    praat("Schrijf het in het Spaans.");
    scherm.innerHTML = `${balk(i, vragen.length)}<div class="vraag"><div class="pl">${w.pl}</div><div class="groot">${w.nl}</div></div>
      <form class="typ" autocomplete="off"><input id="in" lang="es" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Jouw antwoord">
      <div class="tekens">${[..."áéíóúñ¿¡"].map(c => `<button type="button">${c}</button>`).join("")}</div>
      <p class="uitleg" id="uit" aria-live="polite"></p><div class="knoppen"><button class="knop">Controleer</button></div></form>`;
    const invoer = $("#in"); invoer.focus();
    scherm.querySelectorAll(".tekens button").forEach(b => b.onclick = () => { invoer.setRangeText(b.textContent, invoer.selectionStart, invoer.selectionEnd, "end"); invoer.focus(); });
    scherm.querySelector("form").onsubmit = e => {
      e.preventDefault();
      if (af) { i++; beurt++; return volgende(); }
      if (!invoer.value.trim()) return;
      if (kaal(invoer.value) === kaal(w.es)) {
        const precies = netjes(invoer.value) === netjes(w.es);
        if (kans === 1) juist++;
        onthoud(w, kans === 1); goed(); if (kans === 2) herkanst(); zeg(w.es);
        $("#uit").innerHTML = precies ? `✅ <b lang="es">${w.es}</b>` : `✅ Goed! Let op de streepjes: <b lang="es">${w.es}</b>`;
        af = true;
      } else if (kans === 1) {
        kans = 2; mis(); $("#uit").textContent = `Probeer nog eens. Het begint met "${w.es.replace(/^[¿¡]/, "").slice(0, 2)}…"`; invoer.select(); return;
      } else {
        onthoud(w, false); mis(); zeg(w.es); $("#uit").innerHTML = `Het is: <b lang="es">${w.es}</b>`; af = true;
      }
      scherm.querySelector(".knoppen .knop").textContent = "Volgende";
      invoer.readOnly = true;
    };
  })();
}

/* ── gesprek met Kiko ── */
const Herken = window.SpeechRecognition || window.webkitSpeechRecognition;
let oor = null;                      // de lopende spraakherkenning
function afstand(a, b) {
  let rij = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    let schuin = rij[0]; rij[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const oud = rij[j];
      rij[j] = Math.min(rij[j] + 1, rij[j - 1] + 1, schuin + (a[i - 1] !== b[j - 1]));
      schuin = oud;
    }
  }
  return rij[b.length];
}
function verstaan(gehoord, doel) {
  const g = kaal(gehoord), d = kaal(doel);
  if (doel.endsWith("…")) return (" " + g).includes(" " + d + " ") || (d === "me llamo" && (" " + g).includes(" soy "));
  if ((" " + g + " ").includes(" " + d + " ")) return true;
  return d.length >= 5 && 1 - afstand(g, d) / Math.max(g.length, d.length) >= .75;
}
function gesprek(les, sleutel) {
  const beurten = les.gesprek, totaal = beurten.filter(b => b.j).length;
  let i = 0, nr = 0, juist = 0;
  praat("We praten in het Spaans. Durf maar!");
  scherm.innerHTML = `<h2>Praat met Kiko</h2><div class="chat" id="chat" aria-live="polite"></div><div class="beurtvak" id="vak">
    <p class="uitleg">Kiko zegt iets in het Spaans. Jij ziet in het Nederlands wat je moet zeggen.</p>
    <div class="knoppen"><button class="knop" id="start">💬 Begin het gesprek</button></div></div>`;
  const chat = $("#chat"), vak = $("#vak");
  function bel(wie, es, nl) {
    const d = document.createElement("div"); d.className = "bel van-" + wie;
    d.innerHTML = `<b lang="es"></b>${nl ? '<small hidden></small><span><button data-a="hoor" aria-label="Nog eens horen">🔊</button><button data-a="nl">Wat betekent dat?</button></span>' : ""}`;
    d.querySelector("b").textContent = es;
    if (nl) {
      d.querySelector("small").textContent = nl;
      d.querySelector('[data-a="hoor"]').onclick = () => zeg(es);
      d.querySelector('[data-a="nl"]').onclick = () => { const s = d.querySelector("small"); s.hidden = !s.hidden; };
    }
    chat.append(d); d.scrollIntoView({ block: "nearest" });
  }
  function volgende() {
    if (i >= beurten.length) return einde(juist, totaal, () => gesprek(les, sleutel), sleutel);
    const b = beurten[i];
    if (b.k) { bel("kiko", b.k[0], b.k[1]); zeg(b.k[0].replace("👋", "")); }
    if (!b.j) {
      vak.innerHTML = `<div class="knoppen"><button class="knop" id="klaar">Gesprek klaar!</button></div>`;
      $("#klaar").onclick = () => { i++; volgende(); };
      return;
    }
    vraag(b.j[0], b.j[1]);
  }
  function vraag(opdracht, es) {
    let fouten = 0, hulp = false, af = false;
    vak.innerHTML = `<p class="nr">Jouw beurt · ${++nr} van ${totaal}</p><p class="opdracht">${opdracht}</p>
      ${Herken ? '<button class="micro" id="micro">🎤 Praat</button>' : ""}
      <p class="uitleg" id="uit" aria-live="polite"></p>
      <div class="knoppen"><button class="knop wit" id="help">💡 Help me</button><button class="knop wit" id="tik">👆 Liever tikken</button></div>
      <div class="keuzes" id="opties" hidden></div>`;
    vak.scrollIntoView({ block: "nearest" });
    const uit = $("#uit");
    function klaar(gezegd) {
      if (af) return; af = true; oor?.abort();
      bel("jij", gezegd);
      const eerste = !fouten && !hulp;
      const w = ALLE.find(x => x.les === les.nr && kaal(x.es) === kaal(es));
      if (w) onthoud(w, eerste);
      if (eerste) juist++;
      goed(); if (fouten) herkanst();
      vak.innerHTML = ""; i++; later(volgende, 1100);
    }
    function fout(tekst) { if (!fouten) mis(); fouten++; uit.textContent = tekst; if (fouten >= 2) toonHulp(); }
    function toonHulp() {
      hulp = true;
      uit.innerHTML = `Zeg: <b lang="es">${es}</b>`; zeg(es);
    }
    $("#help").onclick = toonHulp;
    $("#tik").onclick = () => {
      oor?.abort();
      const anders = [...new Set(beurten.filter(x => x.j && kaal(x.j[1]) !== kaal(es)).map(x => x.j[1]))];
      const vak2 = $("#opties"); vak2.hidden = false;
      vak2.innerHTML = schud([es, ...schud(anders).slice(0, 2)]).map(o => `<button class="keuze" lang="es">${o}</button>`).join("");
      vak2.querySelectorAll("button").forEach(k => k.onclick = () => {
        if (k.textContent === es) { zeg(es); klaar(es); } else { k.classList.add("fout"); k.disabled = true; fout("Nog niet. Kies een ander."); }
      });
      vak2.scrollIntoView({ block: "nearest" });
    };
    const micro = $("#micro");
    if (micro) micro.onclick = () => {
      if (oor) return oor.stop();
      window.speechSynthesis?.cancel();
      const r = new Herken(); oor = r; r.lang = "es-ES"; r.maxAlternatives = 5;
      micro.classList.add("hoort"); micro.textContent = "👂 Ik luister…";
      r.onresult = e => {
        const alt = [...e.results[0]].map(a => a.transcript);
        const raak = alt.find(a => verstaan(a, es));
        if (raak) klaar(es.endsWith("…") ? raak : es);
        else fout(`Ik hoorde "${alt[0]}". Probeer nog eens.`);
      };
      r.onerror = e => {
        if (af || e.error === "aborted") return;
        uit.textContent = e.error === "no-speech" ? "Ik hoorde niets. Probeer nog eens." : "De microfoon werkt niet. Tik op \u201cLiever tikken\u201d.";
      };
      r.onend = () => { if (oor === r) oor = null; micro.classList.remove("hoort"); micro.textContent = "🎤 Praat"; };
      try { r.start(); } catch (err) { oor = null; }
    };
    else $("#tik").click();
  }
  $("#start").onclick = volgende;
}

/* ── navigatie via #les2/memory, zodat de terugknop van de tablet werkt ── */
function route() {
  beurt++; reeks = 0;
  window.SpaansAvatar?.closeStudioModal();
  oor?.abort();
  if (window.speechSynthesis) speechSynthesis.cancel();
  const [sleutel, spel] = location.hash.slice(1).split("/");
  const les = LESSEN.find(l => "les" + l.nr === sleutel);
  const lijst = sleutel === "alles" ? ALLE : les ? ALLE.filter(w => w.les === les.nr) : null;
  const terug = $("#terug");
  terug.hidden = !lijst; terug.href = spel ? "#" + sleutel : "#";
  window.scrollTo(0, 0);
  document.body.classList.toggle("thuis", !lijst);
  if (!lijst) return home();
  const titel = les ? `Les ${les.nr}: ${les.titel}` : "Alles door elkaar";
  if (spel === "praat" && les?.gesprek) gesprek(les, sleutel);
  else if (spel === "kaarten") kaarten(lijst, sleutel);
  else if (spel === "kiezen") quiz(lijst, sleutel, false);
  else if (spel === "luister") quiz(lijst, sleutel, true);
  else if (spel === "memory") memory(lijst, sleutel);
  else if (spel === "typ") typ(lijst, sleutel);
  else menu(sleutel, lijst, titel);
}
window.onhashchange = route;
if (window.speechSynthesis) speechSynthesis.getVoices();
$("#sterren").textContent = bewaar.sterren;
toonGeluid();
window.SpaansAvatar?.init({ userId: "KANGOEROE", startCoins: bewaar.sterren });
window.SpaansAvatar?.mountWidget("#avatar-slot");
route();
