# Tekenatelier

Tekenlessen als animatie met Vlaamse stem, foto van de eigen tekening met feedback, en een map die de groei toont.

## Een les toevoegen
1. Maak `lessen/<id>.js` naar het model van `bol.js` (techniek) of `dolfijn.js` (dier).
2. Zet de regel `<script src="lessen/<id>.js?v=1"></script>` in `index.html`, op de juiste plaats in het leerpad.
   Nieuw onderwerp (bv. mensen, landschap)? Voeg de groep ook toe aan `GROEPEN` in `app.js`.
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

`check` = vragen voor zelfcontrole, `aandacht` = waar de feedback op let.

## Feedback
`POST feedback` gaat naar de Cloudflare Worker (functie `tekenFeedback`), die Claude aanspreekt. Sleutel en code staan enkel daar.
De app stuurt mee of er met potlood of houtskool getekend is. Elk adres `/<kind>/tekenen/` heeft een eigen map en een eigen code.
Tekeningen staan in IndexedDB op het toestel, voortgang in localStorage `tekenatelier.v1`. Dat formaat compatibel houden.
