"""Spreekt alle zinnen (zeg: '...') uit lessen/*.js in met de Vlaamse stem en schrijft audio/duur.js.
Enkel nieuwe of gewijzigde zinnen worden gemaakt. Nodig: pip install edge-tts mutagen"""
import asyncio, glob, json, os, re, edge_tts
from mutagen.mp3 import MP3
os.chdir(os.path.dirname(os.path.abspath(__file__)))
STEM, TEMPO = "nl-BE-DenaNeural", "-4%"
def sleutel(t):                       # zelfde berekening als in app.js
    h = 5381
    for c in t: h = (h * 33 + ord(c)) & 0xFFFFFFFF
    return format(h, "08x")
zinnen = {}
for f in glob.glob("lessen/*.js") + ["opdrachten.js", "uitbreiding.js"]:
    tekst = open(f, encoding="utf8").read()
    vragen = [v for blok in re.findall(r"kijk: \[('.*?')\]", tekst) for v in re.findall(r"'([^']*)'", blok)]   # voorgelezen bij Eerst kijken
    for z in re.findall(r"(?:zeg|zelf|tekst|uitleg): '([^']{12,})'", tekst) + vragen: zinnen[sleutel(z)] = z
async def maak(k, z, slot):
    p = f"audio/{k}.mp3"
    if os.path.exists(p) and os.path.getsize(p) > 0: return
    async with slot:
        for poging in range(4):
            try: await edge_tts.Communicate(z, STEM, rate=TEMPO).save(p); return
            except Exception as e:
                if poging == 3: raise
                await asyncio.sleep(1 + poging)
async def alles():
    slot = asyncio.Semaphore(6)
    await asyncio.gather(*(maak(k, z, slot) for k, z in zinnen.items()))
for z in re.findall(r"'([^']{12,})'", open("uitleg.js", encoding="utf8").read()): zinnen[sleutel(z)] = z
os.makedirs("audio", exist_ok=True)
asyncio.run(alles())
for p in glob.glob("audio/*.mp3"):
    if os.path.basename(p)[:-4] not in zinnen: os.remove(p)   # stem van een zin die niet meer bestaat
duur = {k: round(MP3(f"audio/{k}.mp3").info.length, 2) for k in zinnen}
open("audio/duur.js", "w", encoding="utf8").write("window.DUUR=" + json.dumps(duur) + ";\n")
print(len(zinnen), "zinnen,", round(sum(duur.values()) / 60, 1), "minuten,", round(sum(os.path.getsize(p) for p in glob.glob("audio/*.mp3")) / 1e6, 1), "MB")
