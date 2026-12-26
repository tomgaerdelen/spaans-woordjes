/* Zelf tekenen: opdrachten zonder voorbeeldlijnen, en korte opwarmingen (elke dag een andere).
   Nieuwe opdracht: een regel erbij met een eigen id dat met z- begint. tekst en kijk worden ingesproken door maak_audio.py. */
window.OPDRACHTEN = [
  { id: 'z-schoen', titel: 'Je eigen schoen', niveau: 1, minuten: 20, tekst: 'Zet een schoen voor je op tafel, een beetje schuin. Teken eerst de grote vorm, dan de zool, en pas op het einde de veters.', kijk: ['Is de schoen langer dan hij hoog is? Hoeveel keer?', 'Waar buigt de zool?', 'Welke kant van de schoen is donker?'] },
  { id: 'z-fruit', titel: 'Fruit met een lamp', niveau: 1, minuten: 20, tekst: 'Leg twee stukken fruit naast elkaar en zet er een lamp bij. Laat ze elkaar een beetje bedekken. Teken ze met licht en schaduw.', kijk: ['Welk stuk ligt vooraan?', 'Waar is het lichtste plekje?', 'Hoe lang is de schaduw op de tafel?'] },
  { id: 'z-snel', titel: 'Vijf snelle schetsen', niveau: 1, minuten: 10, tekst: 'Vraag iemand om vijf keer een andere houding aan te nemen, of kijk naar een huisdier. Teken elke houding in één minuut. Alleen de grote bogen en vormen, geen details.', kijk: ['Welke boog loopt van het hoofd naar de voeten?', 'Waar steunt het gewicht?'] },
  { id: 'z-verzin', titel: 'Een dier dat niet bestaat', niveau: 1, minuten: 25, tekst: 'Meng drie dieren tot één nieuw dier. Neem de kop van het ene, het lijf van het andere en de poten van een derde. Begin met ovalen en geef het een echte vacht, veren of schubben.', kijk: ['Welke drie dieren kies je?', 'Waar woont je dier, en wat eet het?', 'Is het zacht, glad of stekelig?'] },
  { id: 'z-glas', titel: 'Een glas en een lepel', niveau: 2, minuten: 25, tekst: 'Zet een glas water voor je met een lepel erin. Teken precies wat je ziet, ook als het raar lijkt. De lepel ziet er in het water anders uit!', kijk: ['Hoe rond is de bovenkant van het glas, en hoe rond de onderkant?', 'Wat gebeurt er met de lepel aan de rand van het water?', 'Waar zie je witte glansplekken?'] },
  { id: 'z-kamer', titel: 'Een hoek van je kamer', niveau: 2, minuten: 30, tekst: 'Ga in een hoek van je kamer zitten en teken de hoek aan de overkant. Begin met de rechte lijn waar twee muren samenkomen. Meet met je potlood hoe schuin de andere lijnen lopen.', kijk: ['Lopen de lijnen van het plafond omhoog of omlaag?', 'Wat staat vooraan, en wat achteraan?', 'Waar komt het licht binnen?'] },
  { id: 'z-raam', titel: 'Uit het raam', niveau: 2, minuten: 30, tekst: 'Teken een kader en daarin wat je door het raam ziet. Kies drie lagen: vlakbij, in het midden en ver weg. Maak vlakbij donker en ver weg licht.', kijk: ['Waar ligt de horizon?', 'Wat is het grootste ding dat je ziet?', 'Wat laat je weg? Je hoeft niet alles te tekenen.'] },
  { id: 'z-verhaal', titel: 'Een plek uit je verhaal', niveau: 2, minuten: 40, tekst: 'Bedenk een plek waar een avontuur begint. Gebruik iets wat je al leerde: een boom, een berg, een toren of een dier. Maak eerst drie kleine schetsjes zo groot als een luciferdoosje, en kies dan de beste.', kijk: ['Waar moet iemand het eerst naar kijken?', 'Is het dag of nacht?', 'Van waar komt het licht?'] },
  { id: 'z-gezin', titel: 'Een portret van iemand thuis', niveau: 3, minuten: 40, tekst: 'Vraag iemand om stil te zitten, bijvoorbeeld met een boek. Teken eerst een ei voor het hoofd. De ogen staan halverwege, en niet bovenaan. Meet alles na.', kijk: ['Hoeveel ogen passen er tussen de twee ogen?', 'Hoe breed is de mond, vergeleken met de neus?', 'Welke kant van het gezicht is donkerder?'] },
  { id: 'z-opnieuw', titel: 'Dezelfde tekening, maanden later', niveau: 1, minuten: 25, tekst: 'Open je map en kies een tekening van lang geleden. Teken hetzelfde opnieuw, zonder te spieken. Leg de twee naast elkaar. Wat kun je nu dat je toen nog niet kon?', kijk: ['Wat was toen het moeilijkst?', 'Wat ga je nu anders doen?'] }
].map(o => ({ groep: 'zelf', vrij: true, stappen: [], ...o }));
window.OPWARMING = [
  'Zet tien keer twee puntjes en verbind ze telkens in één vlotte beweging. Oefen elke lijn eerst drie keer in de lucht.',
  'Teken een rij van tien cirkels, allemaal even groot. Draai elke cirkel twee keer rond.',
  'Teken je hand zonder naar je blad te kijken. Ga zo traag als een mier.',
  'Maak vijf vakjes van bijna wit naar bijna zwart. Leg laagje op laagje, zonder hard te drukken.',
  'Teken tien ovalen in alle richtingen. Maak er daarna drie diertjes van.',
  'Kijk een halve minuut naar een voorwerp. Leg het weg en teken het uit je hoofd. Haal het terug en vergelijk.',
  'Vul een kader met schuine streepjes, allemaal even ver uit elkaar. Leg er dan een tweede laag kruiselings over.',
  'Teken vijf dozen, elke keer anders gedraaid. De rechtopstaande lijnen blijven altijd recht.',
  'Teken de lucht tussen je vingers, en niet je vingers zelf.',
  'Gok hoeveel keer de breedte van je tablet in de hoogte past. Meet het daarna na met je potlood.'
];
