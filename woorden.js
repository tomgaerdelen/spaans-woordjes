/* ── Woordenlijsten ──
   Elke week: voeg onderaan een nieuwe les toe (zelfde vorm). De tegel verschijnt vanzelf.
   Elk woord: [Nederlands, Spaans, plaatje]
*/
const LESSEN = [
  {
    nr: 1,
    titel: "Begroeten en voorstellen",
    plaatje: "👋",
    woorden: [
      ["hallo", "hola", "👋"],
      ["goedemorgen", "buenos días", "🌅"],
      ["goedemiddag", "buenas tardes", "☀️"],
      ["goedenavond", "buenas noches", "🌙"],
      ["tot later", "hasta luego", "🕒"],
      ["tot snel", "hasta pronto", "⚡"],
      ["dag (bij afscheid)", "adiós", "🚪"],
      ["Ik ben…", "Soy…", "🙋"],
      ["Ik heet…", "Me llamo…", "📛"],
      ["Hoe heet jij?", "¿Cómo te llamas?", "❓"]
    ],
    /* Gesprek met Kiko: k = wat Kiko zegt [Spaans, Nederlands], j = wat jij moet zeggen [opdracht, Spaans].
       Eindigt het Spaans op "…", dan mag je er zelf iets achter zeggen (je naam). */
    gesprek: [
      { k: ["¡Hola! Buenos días.", "Hallo! Goedemorgen."], j: ["Zeg goedemorgen terug.", "Buenos días"] },
      { k: ["Soy Kiko. ¿Cómo te llamas?", "Ik ben Kiko. Hoe heet jij?"], j: ["Zeg: Ik heet… en je naam.", "Me llamo…"] },
      { j: ["Vraag aan Kiko hoe hij heet.", "¿Cómo te llamas?"] },
      { k: ["Me llamo Kiko. ¡Buenas tardes!", "Ik heet Kiko. Goedemiddag!"], j: ["Zeg ook goedemiddag.", "Buenas tardes"] },
      { k: ["Uy, es muy tarde. ¡Buenas noches!", "Oei, het is al laat. Goedenavond!"], j: ["Zeg ook goedenavond.", "Buenas noches"] },
      { k: ["Me voy a casa.", "Ik ga naar huis."], j: ["Zeg: tot later!", "Hasta luego"] },
      { k: ["¡Sí, hasta luego!", "Ja, tot later!"], j: ["Zeg: tot snel!", "Hasta pronto"] },
      { k: ["¡Hasta pronto!", "Tot snel!"], j: ["Zeg: dag!", "Adiós"] },
      { k: ["¡Adiós! 👋", "Dag!"] }
    ]
  },
  {
    nr: 2,
    titel: "Hoe gaat het?",
    plaatje: "😊",
    woorden: [
      ["ja", "sí", "✅"],
      ["nee", "no", "❌"],
      ["Hoe gaat het?", "¿Qué tal?", "🤔"],
      ["Hoe gaat het met jou?", "¿Cómo estás?", "🫵"],
      ["heel goed", "¡Muy bien!", "🤩"],
      ["Het gaat goed met me.", "Estoy bien.", "😊"],
      ["Het gaat slecht met me.", "Estoy mal.", "😟"],
      ["dank je wel", "gracias", "🙏"],
      ["geen dank", "de nada", "🤗"],
      ["alsjeblieft", "por favor", "🎁"]
    ],
    gesprek: [
      { k: ["¡Hola! ¿Qué tal?", "Hallo! Hoe gaat het?"], j: ["Zeg: heel goed!", "¡Muy bien!"] },
      { j: ["Vraag aan Kiko: hoe gaat het met jou?", "¿Cómo estás?"] },
      { k: ["Estoy mal. ¿Tienes una galleta?", "Het gaat slecht met me. Heb je een koekje?"], j: ["Zeg: ja!", "Sí"] },
      { k: ["¡Mmm, gracias!", "Mmm, dank je wel!"], j: ["Zeg: geen dank.", "De nada"] },
      { k: ["¿Quieres una zanahoria?", "Wil jij een wortel?"], j: ["Zeg: nee.", "No"] },
      { k: ["¿Quieres un helado?", "Wil jij een ijsje?"], j: ["Zeg: ja, alsjeblieft.", "Sí, por favor"] },
      { k: ["¡Toma!", "Hier, voor jou!"], j: ["Zeg: dank je wel.", "Gracias"] },
      { k: ["De nada. ¿Cómo estás?", "Geen dank. Hoe gaat het met je?"], j: ["Zeg: het gaat goed met me.", "Estoy bien"] },
      { k: ["¡Muy bien! ¡Adiós! 👋", "Heel goed! Dag!"] }
    ]
  }
];
