# Tekenatelier

Tekenlessen als animatie met Vlaamse stem, foto van de eigen tekening met feedback, en een map die de groei toont.

## Hoe we leren (niet zomaar natekenen)
Elke les heeft drie delen: eerst kijken (vragen), samen tekenen in stappen, dan zelf zonder voorbeeld.
Houd een mix: techniek, leren kijken, dieren, natuur, gebouwen en vrije opdrachten door elkaar in het leerpad.
Elk onderwerp begint met een makkelijke les. Alle lessen zijn open. Lijnen: eerst in de lucht oefenen, dan in één vlotte beweging trekken.
Vrije opdrachten en de opwarming van de dag staan in `opdrachten.js`.

## Een les toevoegen
1. Maak `lessen/<id>.js` naar het model van `bol.js` (techniek) of `dolfijn.js` (dier).
2. Zet de regel `<script src="lessen/<id>.js?v=1"></script>` in `index.html`, op de juiste plaats in het leerpad.
   Nieuw onderwerp (bv. mensen)? Voeg de groep ook toe aan `GROEPEN` in `app.js`.
3. Bekijk alle stappen: `contact.html?les=<id>`. Eindbeeld: `render.html?les=<id>`; bewaar dat (1000 x 750) als `voorbeelden/<id>.webp`.
4. Stem: `python maak_audio.py` (nodig: `pip install edge-tts mutagen`). Enkel nieuwe zinnen worden ingesproken.
5. Verhoog `?v=` in `index.html` bij gewijzigde bestanden, commit en push.

## Opbouw van een les
`stappen: [{ titel, doen, delen: [{ zeg, doe: [opdrachten] }] }]`. Na elke stap pauzeert de les ("Jouw beurt": `doen`).
`zeg` staat tussen enkele aanhalingstekens en bevat zelf geen apostrof. Het blad is 1000 x 750.
Volgorde die werkt: hulpvormen, omtrek, details, gommen, eerste laag, schaduw, afwerking.

| op | wat |
|---|---|
| `hulp`, `lijn` | potloodlijn langs `v` (`dik`, `a`, `kleur`) |
| `toon` | arcering in vlak `v`: `basis` + `vlekken` [x, y, rx, ry, hoek, donkerte], richting `hoek` of `veld` [[x, y, hoek]], `buiten` = vlakken die wit blijven |
| `vacht` | haartjes, zelfde velden; `knip: true` houdt ze binnen het vlak |
| `haren` | haartjes langs een lijn |
| `gom` | licht weggommen, zelfde velden als `toon` |
| `veeg` | uitvegen met de vinger in vlak `v` (`hoek` of `veld`, `buiten`, `dik`, `a`, `om: true` = van rechts naar links); neem het vlak iets ruimer dan de tekening |
| `gomhulp` | alle hulplijnen weg |
| `pijl`, `label`, `ring`, `licht` | aanduidingen, enkel tijdens de stap |

Vormen (`v`): punten `[[x, y], ...]` (vloeiend), `{ recht: [...] }`, `{ ovaal: [x, y, rx, ry, hoek, van, tot] }` of een lijst van vormen.
Houtskool: zet `materiaal: 'houtskool'` bij de les en `kool: true` bij `lijn`, `toon`, `vacht` en `haren` (voorbeeld: `kerkuil.js`).
Extra: `samen: true` (tegelijk met de vorige), `van`/`tot` (breuk van het deel).

`check` = vragen voor zelfcontrole, `aandacht` = waar de feedback op let (hoogstens 600 tekens; hoogstens 15 stappen).
`niveau` = 1 makkelijk, 2 iets moeilijker, 3 uitdaging. `kijk: ['...?', '...?']` op één regel = vragen vooraf, `zelf: '...'` = opdracht erna. Beide worden voorgelezen.
`schoon: true` bij een stap = begin met een leeg blad. `beeld: 5` bij de les = het voorbeeldbeeld is het einde van stap 5.
Extra bij `haren`: `wild`, `kort`, `dun`. Hulpfuncties voor vormen: `window.VORM` in `motor.js`.

## Tempo en uitleg
De les wacht na elk getekend stukje (knop "Wacht na elk stukje", `staat.perStukje`). Extra uitleg per stap staat in `uitleg.js` (zelfde volgorde als de stappen) en verschijnt bij "Jouw beurt". Schrijf `zeg` uitgebreid en concreet: waar beginnen, welke kant op, hoe groot.
`papier: '#bea482'` bij een les geeft gekleurd papier (houtskool met wit en sepia via `kleur`).

## Feedback
`POST feedback` gaat naar de Cloudflare Worker (functie `tekenFeedback`), die Claude aanspreekt. Sleutel en code staan enkel daar.
De app stuurt mee of er met potlood of houtskool getekend is. Bij zelf tekenen gaat er geen voorbeeld mee, wel de opdracht. Elk adres `/<kind>/tekenen/` heeft een eigen map en een eigen code.
"Neem een foto" opent op Android en iPad de camera-app (`capture`), elders een camerascherm in de app zelf; "Kies een foto" neemt een bestaande.
Tekeningen staan in IndexedDB op het toestel, voortgang in localStorage `tekenatelier.v1`. Dat formaat compatibel houden.

## Basis en uitbreiding
Een les kan extra stappen "maak het echt" (schaduw, glans, textuur) krijgen in `uitbreiding.js`: `window.UITBREIDING[<id>] = [{ titel, doen, uitleg, delen }]`. De app plakt ze achter de basisstappen en toont na de basis "Je tekening is klaar!" met de keuze om verder te gaan.
Zo een les heeft ook `voorbeelden/<id>-echt.webp` nodig (1000×750), te maken met `render.html?les=<id>&echt=1`.
`uitleg.js` telt enkel de basisstappen; de uitleg van een uitbreiding staat bij de stap zelf.

## Startscherm
Drie weergaven (`staat.sorteer`): per onderwerp (tegels, elk onderwerp een eigen scherm `#/onderwerp/<groep>`), op moeilijkheid en op tijd. Een nieuwe groep ook in `BLOKKEN` (app.js) zetten, anders heeft ze geen tegel.
