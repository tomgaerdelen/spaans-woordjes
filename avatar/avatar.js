/* =========================================================
   SpaansAvatar — Chibi Avatar Studio & Gamification Engine
   Pure vanilla ES6+, 500x500 gelaagde SVG + live thumbnails
   AVG/GDPR-proof: alleen anonieme code in localStorage
   ========================================================= */
(function (global) {
  "use strict";

  const STORAGE_PREFIX = "spaanse_gami_v1_";
  const DEFAULT_USER = "ANON";
  const INK = "#422215";

  /* Unieke prefix per SVG zodat gradients/clips op dezelfde pagina nooit botsen */
  let _uid = 0;
  const nextUid = () => "sa" + (++_uid) + "_";

  /* Kleine kleur-helper voor dynamische highlights & schaduwen */
  function shadeHex(hex, amt) {
    const c = hex.replace("#", "");
    const n = parseInt(c.length === 3 ? c.split("").map(x => x + x).join("") : c, 16);
    const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amt));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    const b = Math.max(0, Math.min(255, (n & 255) + amt));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  /* ── 1. Levels (6 rangen) ── */
  const LEVELS = [
    { level: 1, xp: 0,     title: "Hola-Starter",      es: "¡Hola!",     emoji: "👋" },
    { level: 2, xp: 500, title: "Woorden-Ontdekker", es: "Explorador", emoji: "🧭" },
    { level: 3, xp: 1500, title: "Reiziger",          es: "Viajero",    emoji: "🎒" },
    { level: 4, xp: 3500, title: "Fiesta-Vriend",     es: "Amigo",      emoji: "🎉" },
    { level: 5, xp: 7000, title: "Taal-Avonturier",   es: "Aventurero", emoji: "🚀" },
    { level: 6, xp: 12000, title: "¡Campeón!",         es: "Campeón",    emoji: "👑" }
  ];

  /* ── 2. Badges ── */
  const BADGE_BONUS = 0;
  const BADGES = [
    { id: "hola",               name: "¡Hola!",             emoji: "👋", desc: "Eerste oefenreeks afgerond." },
    { id: "kleur_cijfer",       name: "Lesmeester",         emoji: "🎨", desc: "Een reeks van één les foutloos." },
    { id: "scherpe_oren",       name: "Scherpe Oren",       emoji: "👂", desc: "5 luister- of herkenningsvragen juist op rij." },
    { id: "vliegende_start",    name: "Vliegende Start",    emoji: "⚡", desc: "10 woordjes juist op rij zonder fout." },
    { id: "herhaling_loont",    name: "Herhaling loont",    emoji: "🔁", desc: "Een eerder fout woordje bij herkansing juist." },
    { id: "super_woordenschat", name: "Super-Woordenschat", emoji: "📚", desc: "50 woordjes juist beantwoord." },
    { id: "trouwe_oefenaar",    name: "Trouwe Oefenaar",    emoji: "📅", desc: "Op 3 verschillende dagen geoefend." },
    { id: "ole_100",            name: "¡Olé! 100%",         emoji: "🏆", desc: "Een volledige reeks 100% foutloos afgerond." }
  ];

  /* ── 3. Kleurpaletten ── */
  const SKIN_TONES = [
    { id: "s1", light: "#fff0e1", hex: "#ffd9b8", shade: "#e6af84", blush: "#ff8c87", name: "Lichte tint" },
    { id: "s2", light: "#fde4c8", hex: "#f4c89b", shade: "#d49a68", blush: "#ff7e79", name: "Warm licht" },
    { id: "s3", light: "#f2cba0", hex: "#e4ae7a", shade: "#c08452", blush: "#f5726d", name: "Zonnig" },
    { id: "s4", light: "#d9a473", hex: "#c68957", shade: "#9e6338", blush: "#e86360", name: "Karamel" },
    { id: "s5", light: "#b37c52", hex: "#9c633b", shade: "#754524", blush: "#d65558", name: "Warm bruin" },
    { id: "s6", light: "#875738", hex: "#6f4226", shade: "#4f2b15", blush: "#bf4b52", name: "Diep bruin" }
  ];

  const EYE_COLORS = [
    { id: "bruin",  hex: "#6a3a1e", deep: "#2c170b", glow: "#b87442", name: "Bruin" },
    { id: "donker", hex: "#3c271d", deep: "#170d08", glow: "#75513d", name: "Espresso" },
    { id: "blauw",  hex: "#2d7ee8", deep: "#123266", glow: "#7ec8ff", name: "Blauw" },
    { id: "groen",  hex: "#2ca672", deep: "#0f4730", glow: "#7ef0b4", name: "Groen" },
    { id: "amber",  hex: "#cc7d1c", deep: "#5e3307", glow: "#ffd261", name: "Amber" },
    { id: "paars",  hex: "#8b4ce6", deep: "#361666", glow: "#d2a6ff", name: "Paars" }
  ];

  const HAIR_COLORS = [
    { id: "zwart",    hex: "#2f2a2d", name: "Zwart" },
    { id: "donker",   hex: "#523222", name: "Donkerbruin" },
    { id: "kastanje", hex: "#824527", name: "Kastanje" },
    { id: "karamel",  hex: "#b26d35", name: "Karamel" },
    { id: "blond",    hex: "#e9b956", name: "Goudblond" },
    { id: "rossig",   hex: "#cf562e", name: "Rossig" },
    { id: "zilver",   hex: "#97a5b8", name: "Zilver" },
    { id: "blauw",    hex: "#2c6fe0", name: "Zeeblauw" },
    { id: "turkoois", hex: "#14b3a6", name: "Turkoois" },
    { id: "roze",     hex: "#e64f98", name: "Roze" }
  ];

  const BODY_SHAPES = [
    { id: "classic", name: "Schattig" },
    { id: "sporty",  name: "Sportief" }
  ];

  /* ── 4. Categorieën & uitgebreide winkelcatalogus ── */
  const CATEGORIES = [
    { key: "bg",       label: "Achtergrond",  es: "Fondos",      icon: "🌄" },
    { key: "body",     label: "Karakter",     es: "Cuerpo",      icon: "😊" },
    { key: "hair",     label: "Kapsels",      es: "Peinados",    icon: "💇" },
    { key: "outfit",   label: "Kleding",      es: "Ropa",        icon: "👕" },
    { key: "hat",      label: "Hoofddeksel",  es: "Sombreros",   icon: "👒" },
    { key: "glasses",  label: "Brillen",      es: "Gafas",       icon: "🕶️" },
    { key: "eyes",     label: "Ogen",         es: "Ojos",        icon: "👀" },
    { key: "mouth",    label: "Mond",         es: "Boca",        icon: "😄" },
    { key: "face",     label: "Details",      es: "Detalles",    icon: "✨" },
    { key: "back",     label: "Rug",          es: "Espalda",     icon: "🎒" },
    { key: "prop",     label: "Hand-item",    es: "Objetos",     icon: "🎸" },
    { key: "sidekick", label: "Mascotte",     es: "Mascotas",    icon: "🦜" }
  ];

  const CATALOG = {
    bg: [
      { id: "bg_strand",   name: "Zonnig strand",   es: "La playa",       price: 0,  level: 1 },
      { id: "bg_plein",    name: "Spaans plein",    es: "La plaza",       price: 0,  level: 1 },
      { id: "bg_stadion",  name: "Stadion",         es: "El estadio",     price: 10, level: 1 },
      { id: "bg_woestijn", name: "Woestijn",        es: "El desierto",    price: 10, level: 2 },
      { id: "bg_bos",      name: "Groene vallei",   es: "Bosque verde",   price: 10, level: 2 },
      { id: "bg_fiesta",   name: "Fiesta-straat",   es: "La fiesta",      price: 10, level: 2 },
      { id: "bg_pueblo",   name: "Bergdorp",        es: "Pueblo blanco",  price: 10, level: 3 },
      { id: "bg_haven",    name: "Zonnige haven",   es: "Puerto marítimo",price: 10, level: 3 },
      { id: "bg_arena",    name: "Zonne-arena",     es: "Plaza del Sol",  price: 10, level: 4 },
      { id: "bg_nacht",    name: "Sterrennacht",    es: "Noche mágica",   price: 10, level: 4 }
    ],
    hair: [
      { id: "hair_kort",      name: "Kort & fris",      es: "Corto",          price: 0,  level: 1 },
      { id: "hair_krullen",   name: "Krullenbol",       es: "Rizos",          price: 0,  level: 1 },
      { id: "hair_boblijn",   name: "Boblijn",          es: "Melena",         price: 0,  level: 1 },
      { id: "hair_stekels",   name: "Stoere stekels",   es: "Puntas",         price: 10, level: 1 },
      { id: "hair_surfer",    name: "Surferlok",        es: "Surfero",        price: 10, level: 1 },
      { id: "hair_staart",    name: "Paardenstaart",    es: "Coleta",         price: 10, level: 1 },
      { id: "hair_kuif",      name: "Coole kuif",       es: "Tupé",           price: 10, level: 2 },
      { id: "hair_slordig",   name: "Wavy lok",         es: "Despeinado",     price: 10, level: 2 },
      { id: "hair_undercut",  name: "Strak achterover", es: "Engominado",     price: 10, level: 2 },
      { id: "hair_zijvlecht", name: "Zijvlecht",        es: "Trenza",         price: 10, level: 2 },
      { id: "hair_vlechtjes", name: "Twee vlechtjes",   es: "Dos trenzas",    price: 10, level: 2 },
      { id: "hair_lang",      name: "Lang & golvend",   es: "Largo",          price: 10, level: 2 },
      { id: "hair_knotjes",   name: "Dubbele knotjes",  es: "Moños",          price: 10, level: 2 },
      { id: "hair_dreads",    name: "Stoere dreads",    es: "Rastas",         price: 10, level: 3 }
    ],
    outfit: [
      { id: "out_tshirt",     name: "¡Hola! T-shirt",   es: "Camiseta",       price: 0,  level: 1 },
      { id: "out_sport",      name: "Sporttrui",        es: "Deporte",        price: 10, level: 1 },
      { id: "out_voetbal",    name: "Voetbaltenue #10", es: "Fútbol",         price: 10, level: 1 },
      { id: "out_hoodie",     name: "Coole hoodie",     es: "Sudadera",       price: 10, level: 1 },
      { id: "out_surfer",     name: "Surferhemd",       es: "Playa",          price: 10, level: 2 },
      { id: "out_reiziger",   name: "Reizigers-vest",   es: "Viajero",        price: 10, level: 2 },
      { id: "out_kok",        name: "Paella-kok",       es: "Cocinero",       price: 10, level: 2 },
      { id: "out_spijker",    name: "Jeansjasje",       es: "Vaquero",        price: 10, level: 2 },
      { id: "out_ontdekker",  name: "Safari-ontdekker", es: "Explorador",     price: 10, level: 2 },
      { id: "out_matroos",    name: "Matroos",          es: "Marinero",       price: 10, level: 3 },
      { id: "out_fiesta",     name: "Fiesta-jasje",     es: "Fiesta",         price: 10, level: 3 },
      { id: "out_flamenco",   name: "Flamenco-jurk",    es: "Flamenco",       price: 10, level: 2 },
      { id: "out_bolero",     name: "Stoere bolero",    es: "Bolero",         price: 10, level: 3 },
      { id: "out_held",       name: "Superheld",        es: "Héroe",          price: 10, level: 4 }
    ],
    hat: [
      { id: "hat_geen",       name: "Geen",             es: "Nada",           price: 0,  level: 1 },
      { id: "hat_pet",        name: "Rode pet",         es: "Gorra",          price: 10, level: 1 },
      { id: "hat_pet_achter", name: "Pet achterstevoren",es:"Gorra atrás",    price: 10, level: 1 },
      { id: "hat_muts",       name: "Warme muts",       es: "Gorro",          price: 10, level: 1 },
      { id: "hat_roos",       name: "Flamenco-roos",    es: "Rosa",           price: 10, level: 1 },
      { id: "hat_strohoed",   name: "Strohoed",         es: "Paja",           price: 10, level: 2 },
      { id: "hat_baret",      name: "Spaanse baret",    es: "Boina",          price: 10, level: 2 },
      { id: "hat_fietshelm",  name: "Fietshelm",        es: "Casco",          price: 10, level: 2 },
      { id: "hat_piratenband",name: "Piratenbandana",   es: "Pañuelo",        price: 10, level: 2 },
      { id: "hat_bloemen",    name: "Bloemenkroon",     es: "Flores",         price: 10, level: 2 },
      { id: "hat_safari",     name: "Safari-hoed",      es: "Explorador",     price: 10, level: 3 },
      { id: "hat_sombrero",   name: "Sombrero",         es: "Sombrero",       price: 10, level: 3 },
      { id: "hat_tovenaar",   name: "Tovenaarshoed",    es: "Mago",           price: 10, level: 4 },
      { id: "hat_kroon",      name: "Gouden kroon",     es: "¡Campeón!",      price: 10, level: 5 }
    ],
    glasses: [
      { id: "gl_geen",        name: "Geen",             es: "Nada",           price: 0,  level: 1 },
      { id: "gl_rond",        name: "Ronde bril",       es: "Gafas",          price: 0,  level: 1 },
      { id: "gl_zon",         name: "Zonnebril",        es: "Gafas de sol",   price: 10, level: 1 },
      { id: "gl_ooglap",      name: "Piraatooglap",     es: "Parche",         price: 10, level: 2 },
      { id: "gl_piloot",      name: "Pilotenbril",      es: "Aviador",        price: 10, level: 2 },
      { id: "gl_duik",        name: "Duikbril",         es: "Buceo",          price: 10, level: 2 },
      { id: "gl_ster",        name: "Sterrenbril",      es: "Estrellas",      price: 10, level: 2 },
      { id: "gl_hart",        name: "Hartjesbril",      es: "Corazones",      price: 10, level: 2 },
      { id: "gl_masker",      name: "Feestmasker",      es: "Antifaz",        price: 10, level: 3 }
    ],
    eyes: [
      { id: "eyes_vrolijk",   name: "Vrolijk",          es: "Alegre",         price: 0,  level: 1 },
      { id: "eyes_knipoog",   name: "Knipoog",          es: "Guiño",          price: 0,  level: 1 },
      { id: "eyes_stoer",     name: "Stoer",            es: "Genial",         price: 10, level: 1 },
      { id: "eyes_nieuwsg",   name: "Nieuwsgierig",     es: "Curioso",        price: 10, level: 1 },
      { id: "eyes_superblij", name: "Blij dicht",       es: "¡Feliz!",        price: 10, level: 2 },
      { id: "eyes_ster",      name: "Sterrenogen",      es: "Estrellas",      price: 10, level: 2 },
      { id: "eyes_hartjes",   name: "Dolblij",          es: "¡Me encanta!",   price: 10, level: 3 }
    ],
    mouth: [
      { id: "mouth_glimlach", name: "Glimlach",         es: "Sonrisa",        price: 0,  level: 1 },
      { id: "mouth_grijns",   name: "Brede lach",       es: "¡Muy bien!",     price: 0,  level: 1 },
      { id: "mouth_lach",     name: "Schaterlach",      es: "Risa",           price: 10, level: 1 },
      { id: "mouth_cool",     name: "Stoere lach",      es: "Chulo",          price: 10, level: 1 },
      { id: "mouth_verbaasd", name: "Verbaasd",         es: "¡Olé!",          price: 10, level: 2 },
      { id: "mouth_kat",      name: "Schattig",         es: "Lindo",          price: 10, level: 2 }
    ],
    face: [
      { id: "fc_geen",        name: "Geen",             es: "Nada",           price: 0,  level: 1 },
      { id: "fc_sproeten",    name: "Sproetjes",        es: "Pecas",          price: 0,  level: 1 },
      { id: "fc_pleister",    name: "Stoere pleister",  es: "Tirita",         price: 10, level: 1 },
      { id: "fc_vlag",        name: "Spaanse schmink",  es: "Bandera",        price: 10, level: 1 },
      { id: "fc_ster",        name: "Glitter-ster",     es: "Estrella",       price: 10, level: 2 },
      { id: "fc_snor",        name: "Fiesta-snor",      es: "Bigote",         price: 10, level: 3 }
    ],
    back: [
      { id: "back_geen",      name: "Geen",             es: "Nada",           price: 0,  level: 1 },
      { id: "back_rugzak",    name: "Rugzak",           es: "Mochila",        price: 10, level: 1 },
      { id: "back_gitaar",    name: "Gitaar op rug",    es: "Guitarra",       price: 10, level: 2 },
      { id: "back_skateboard",name: "Skateboard op rug",es: "Monopatín",      price: 10, level: 2 },
      { id: "back_cape",      name: "Heldencape",       es: "Capa",           price: 10, level: 3 },
      { id: "back_vleugels",  name: "Gouden vleugels",  es: "Alas",           price: 10, level: 5 }
    ],
    prop: [
      { id: "pr_geen",        name: "Geen",             es: "Nada",           price: 0,  level: 1 },
      { id: "pr_boekje",      name: "Woordenboekje",    es: "Diccionario",    price: 10, level: 1 },
      { id: "pr_ijsje",       name: "IJsje",            es: "Helado",         price: 10, level: 1 },
      { id: "pr_voetbal",     name: "Voetbal",          es: "Balón",          price: 10, level: 1 },
      { id: "pr_vlag",        name: "Spaanse vlag",     es: "Bandera",        price: 10, level: 1 },
      { id: "pr_churros",     name: "Churros",          es: "Churros",        price: 10, level: 2 },
      { id: "pr_kaart",       name: "Schatkaart",       es: "Mapa",           price: 10, level: 2 },
      { id: "pr_castagnetten",name: "Castagnetten",     es: "Castañuelas",    price: 10, level: 2 },
      { id: "pr_gitaar",      name: "Spaanse gitaar",   es: "Guitarra",       price: 10, level: 2 },
      { id: "pr_skateboard",  name: "Skateboard",       es: "Monopatín",      price: 10, level: 2 },
      { id: "pr_micro",       name: "Microfoon",        es: "Micrófono",      price: 10, level: 3 },
      { id: "pr_verrekijker", name: "Kijker",           es: "Telescopio",     price: 10, level: 3 },
      { id: "pr_trofee",      name: "Gouden trofee",    es: "Trofeo",         price: 10, level: 4 }
    ],
    sidekick: [
      { id: "sk_geen",        name: "Geen",             es: "Nada",           price: 0,  level: 1 },
      { id: "sk_cactus",      name: "Vrolijke cactus",  es: "Cactus",         price: 10, level: 1 },
      { id: "sk_papegaai",    name: "Papegaai",         es: "Loro",           price: 10, level: 1 },
      { id: "sk_gekko",       name: "Gekko",            es: "Geco",           price: 10, level: 1 },
      { id: "sk_poes",        name: "Poesje",           es: "Gatito",         price: 10, level: 1 },
      { id: "sk_konijn",      name: "Konijntje",        es: "Conejito",       price: 10, level: 2 },
      { id: "sk_kiko",        name: "Mini-Kiko",        es: "Canguro",        price: 10, level: 2 },
      { id: "sk_stier",       name: "Schattige stier",  es: "Torito",         price: 10, level: 3 },
      { id: "sk_paard",       name: "Paardje",          es: "Caballo",        price: 10, level: 3 },
      { id: "sk_zonnevogel",  name: "Zonnevogel",       es: "Ave del sol",    price: 10, level: 4 }
    ]
  };

  /* ── 5. Standaard profiel ── */
  function createDefaultState() {
    return {
      xp: 0,
      coins: 0,
      streak: 0,
      listenStreak: 0,
      totalCorrect: 0,
      practiceDays: [],
      badges: [],
      owned: [
        "bg_strand", "bg_plein",
        "back_geen",
        "eyes_vrolijk", "eyes_knipoog",
        "mouth_glimlach", "mouth_grijns",
        "fc_geen", "fc_sproeten",
        "out_tshirt",
        "hair_kort", "hair_krullen", "hair_boblijn",
        "gl_geen", "gl_rond",
        "hat_geen",
        "pr_geen",
        "sk_geen"
      ],
      equipped: {
        skin: "s2",
        bodyShape: "classic",
        eyeColor: "bruin",
        hairColor: "kastanje",
        bg: "bg_strand",
        back: "back_geen",
        eyes: "eyes_vrolijk",
        mouth: "mouth_glimlach",
        face: "fc_geen",
        outfit: "out_tshirt",
        hair: "hair_kort",
        glasses: "gl_geen",
        hat: "hat_geen",
        prop: "pr_geen",
        sidekick: "sk_geen"
      }
    };
  }

  /* ── 6. Module status ── */
  let cfg = { userId: DEFAULT_USER, pngBasePath: "", demoMode: false, startCoins: 0, onStateChange: null };
  let state = createDefaultState();
  let mountedSelector = null;
  let showcaseSelector = null;
  let activeModeTab = "studio";
  let activeCat = "hair";
  let backdropEl = null;
  let toastStackEl = null;

  const storageKey = () => STORAGE_PREFIX + String(cfg.userId || DEFAULT_USER).replace(/[^a-zA-Z0-9_-]/g, "");

  function loadState() {
    try {
      const raw = localStorage.getItem(storageKey());
      if (!raw) return { ...createDefaultState(), coins: cfg.startCoins || 0 };
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      return {
        ...base,
        ...parsed,
        owned: Array.from(new Set([...base.owned, ...(parsed.owned || [])])),
        badges: Array.from(new Set(parsed.badges || [])),
        practiceDays: Array.from(new Set(parsed.practiceDays || [])),
        equipped: { ...base.equipped, ...(parsed.equipped || {}) }
      };
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(storageKey(), JSON.stringify(state)); } catch (e) {}
    if (typeof cfg.onStateChange === "function") cfg.onStateChange(getPublicState());
    refreshWidget();
    refreshShowcase();
  }

  function getLevelInfo(xp = state.xp) {
    let cur = LEVELS[0];
    for (const lvl of LEVELS) { if (xp >= lvl.xp) cur = lvl; }
    const idx = LEVELS.findIndex(l => l.level === cur.level);
    const next = LEVELS[idx + 1] || null;
    const pct = next ? Math.max(0, Math.min(100, ((xp - cur.xp) / (next.xp - cur.xp)) * 100)) : 100;
    return { ...cur, next, pct };
  }

  function getPublicState() {
    const info = getLevelInfo();
    return {
      xp: state.xp,
      coins: state.coins,
      level: info.level,
      levelTitle: info.title,
      badges: [...state.badges],
      equipped: { ...state.equipped },
      owned: [...state.owned]
    };
  }

  const byId = (list, id, fallback) => list.find(x => x.id === id) || fallback || list[0];

  /* ── 7. Rijke Chibi SVG Lagen (500×500) ── */

  function svgBg(id, p) {
    switch (id) {
      case "bg_plein":
        return `
          <defs>
            <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#87caff"/><stop offset="68%" stop-color="#dff2ff"/><stop offset="100%" stop-color="#fff0d4"/>
            </linearGradient>
            <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fff4e0"/><stop offset="100%" stop-color="#f2d6ab"/>
            </linearGradient>
            <linearGradient id="${p}ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#efd4b0"/><stop offset="100%" stop-color="#d9b283"/>
            </linearGradient>
          </defs>
          <rect width="500" height="500" fill="url(#${p}sky)"/>
          <circle cx="250" cy="112" r="56" fill="#ffe98a" opacity="0.55"/>
          <circle cx="250" cy="112" r="34" fill="#ffd447"/>
          <g fill="#fff" opacity="0.9">
            <ellipse cx="96" cy="82" rx="44" ry="18"/><ellipse cx="122" cy="70" rx="28" ry="16"/>
            <ellipse cx="404" cy="94" rx="48" ry="19"/><ellipse cx="380" cy="80" rx="28" ry="15"/>
          </g>
          <!-- Warm distant rooftops -->
          <rect x="132" y="254" width="236" height="122" fill="#fcecd2" stroke="#c89b6d" stroke-width="2.5"/>
          <path d="M126 254 L250 218 L374 254 Z" fill="#e06e48"/>
          <g fill="#8ab8db" opacity="0.8">
            <rect x="182" y="274" width="22" height="32" rx="11"/><rect x="239" y="274" width="22" height="32" rx="11"/><rect x="296" y="274" width="22" height="32" rx="11"/>
          </g>
          <!-- Left Andalusian building -->
          <rect x="-10" y="130" width="144" height="256" fill="url(#${p}wall)" stroke="#c79565" stroke-width="3"/>
          <path d="M-12 132 L144 132 L134 94 L-12 94 Z" fill="#d95f3c"/>
          <path d="M0 132 Q30 112 60 132 Q90 112 120 132" fill="none" stroke="#9e391e" stroke-width="3" opacity="0.5"/>
          <rect x="26" y="168" width="44" height="58" rx="22" fill="#4f8cc2" stroke="#fff" stroke-width="4"/>
          <rect x="20" y="220" width="56" height="8" rx="3" fill="#b88456"/>
          <rect x="20" y="294" width="60" height="90" rx="30" fill="#6b4228"/>
          <!-- Right building -->
          <rect x="366" y="114" width="144" height="272" fill="url(#${p}wall)" stroke="#c79565" stroke-width="3"/>
          <path d="M356 116 L512 116 L512 78 L366 78 Z" fill="#cf5236"/>
          <rect x="422" y="156" width="44" height="58" rx="22" fill="#4f8cc2" stroke="#fff" stroke-width="4"/>
          <rect x="416" y="208" width="56" height="8" rx="3" fill="#b88456"/>
          <rect x="418" y="292" width="60" height="92" rx="30" fill="#6b4228"/>
          <!-- Stone plaza floor -->
          <rect y="370" width="500" height="130" fill="url(#${p}ground)"/>
          <path d="M0 370 H500" stroke="#bd9062" stroke-width="4"/>
          <g stroke="#c89e72" stroke-width="2.5" opacity="0.55">
            <path d="M0 404 H500 M0 446 H500"/>
            <path d="M80 370 L40 500 M170 370 L150 500 M330 370 L350 500 M420 370 L460 500"/>
          </g>
          <!-- Center fountain behind avatar -->
          <g opacity="0.9">
            <ellipse cx="250" cy="382" rx="76" ry="18" fill="#89cde8" stroke="#d9c6ad" stroke-width="7"/>
            <rect x="236" y="340" width="28" height="42" rx="6" fill="#e8d8c2"/>
            <ellipse cx="250" cy="340" rx="30" ry="9" fill="#a8e2f8" stroke="#dfd0bb" stroke-width="4"/>
          </g>
          <!-- Potted orange trees / flowers -->
          <g>
            <polygon points="104,352 134,352 128,390 110,390" fill="#d4633f" stroke="#7d331d" stroke-width="2"/>
            <circle cx="119" cy="330" r="24" fill="#3a9e5f"/><circle cx="110" cy="322" r="5" fill="#ff8c24"/><circle cx="128" cy="332" r="5" fill="#ff8c24"/>
            <polygon points="366,352 396,352 390,390 372,390" fill="#d4633f" stroke="#7d331d" stroke-width="2"/>
            <circle cx="381" cy="330" r="24" fill="#3a9e5f"/><circle cx="372" cy="324" r="5" fill="#ff8c24"/><circle cx="390" cy="334" r="5" fill="#ff8c24"/>
          </g>`;

      case "bg_woestijn":
        return `
          <defs>
            <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#69b8eb"/><stop offset="48%" stop-color="#ffe19e"/><stop offset="100%" stop-color="#ffbe73"/>
            </linearGradient>
            <linearGradient id="${p}sand1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f5c06b"/><stop offset="100%" stop-color="#e39d45"/>
            </linearGradient>
            <linearGradient id="${p}sand2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ebaf56"/><stop offset="100%" stop-color="#ce8431"/>
            </linearGradient>
          </defs>
          <rect width="500" height="500" fill="url(#${p}sky)"/>
          <circle cx="398" cy="96" r="56" fill="#fff0ad" opacity="0.5"/>
          <circle cx="398" cy="96" r="36" fill="#ffd147"/>
          <!-- Distant Spanish castle silhouette -->
          <g fill="#d99652" opacity="0.72">
            <rect x="330" y="218" width="90" height="110"/><rect x="322" y="198" width="26" height="40"/>
            <rect x="364" y="182" width="28" height="46"/><rect x="404" y="204" width="24" height="36"/>
          </g>
          <!-- La Mancha Windmill -->
          <g transform="translate(88 182)">
            <path d="M-24 140 L-16 32 L16 32 L24 140 Z" fill="#fff6e6" stroke="#b88450" stroke-width="3"/>
            <path d="M-19 34 Q0 4 19 34 Z" fill="#4679a8"/>
            <g transform="translate(0 38) rotate(32)" stroke="#704224" stroke-width="3">
              <line x1="-66" y1="0" x2="66" y2="0"/><line x1="0" y1="-66" x2="0" y2="66"/>
              <rect x="12" y="-12" width="46" height="11" fill="#fff" opacity="0.75" stroke-width="1.5"/>
              <rect x="-58" y="1" width="46" height="11" fill="#fff" opacity="0.75" stroke-width="1.5"/>
              <rect x="1" y="12" width="11" height="46" fill="#fff" opacity="0.75" stroke-width="1.5"/>
              <rect x="-12" y="-58" width="11" height="46" fill="#fff" opacity="0.75" stroke-width="1.5"/>
            </g>
            <circle cx="0" cy="38" r="6" fill="#5c341d"/>
          </g>
          <path d="M0 318 Q130 278 270 318 T500 302 V500 H0 Z" fill="url(#${p}sand1)"/>
          <path d="M0 368 Q170 326 350 374 T500 356 V500 H0 Z" fill="url(#${p}sand2)"/>
          <!-- Cute Cacti -->
          <g fill="#3aa66f" stroke="#1f6341" stroke-width="3.5" stroke-linejoin="round">
            <rect x="40" y="294" width="24" height="96" rx="12"/>
            <path d="M40 342 H24 a8 8 0 0 1 -8 -8 v-20 a8 8 0 0 1 16 0 v12 h8"/>
            <path d="M64 330 H80 a8 8 0 0 0 8 -8 v-18 a8 8 0 0 0 -16 0 v10 h-8"/>
            <rect x="424" y="318" width="22" height="78" rx="11"/>
            <path d="M424 352 H410 a7 7 0 0 1 -7 -7 v-16 a7 7 0 0 1 14 0 v9 h7"/>
          </g>`;

      case "bg_stadion":
        return `
          <defs>
            <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2268cc"/><stop offset="65%" stop-color="#76c2ff"/><stop offset="100%" stop-color="#dff2ff"/>
            </linearGradient>
            <linearGradient id="${p}grass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#39b86b"/><stop offset="100%" stop-color="#1e8249"/>
            </linearGradient>
          </defs>
          <rect width="500" height="500" fill="url(#${p}sky)"/>
          <!-- Stadium Roof & Floodlights -->
          <path d="M-20 148 Q250 70 520 148 L520 198 Q250 130 -20 198 Z" fill="#e9eff8" stroke="#99adc9" stroke-width="3"/>
          <path d="M-10 158 Q250 96 510 158" fill="none" stroke="#e2483d" stroke-width="8"/>
          <path d="M-10 166 Q250 104 510 166" fill="none" stroke="#ffc83d" stroke-width="6"/>
          <!-- Crowd stands -->
          <rect x="0" y="182" width="500" height="170" fill="#183f7d"/>
          <rect x="0" y="218" width="500" height="44" fill="#1d4e9e"/>
          <rect x="0" y="274" width="500" height="48" fill="#143263"/>
          <!-- Colorful dots as cheering fans -->
          <g opacity="0.88">
            <circle cx="24" cy="204" r="6" fill="#ffc83d"/><circle cx="48" cy="200" r="6" fill="#e2483d"/><circle cx="72" cy="206" r="6" fill="#fff"/>
            <circle cx="96" cy="201" r="6" fill="#ffc83d"/><circle cx="122" cy="204" r="6" fill="#4f9eff"/><circle cx="150" cy="201" r="6" fill="#e2483d"/>
            <circle cx="350" cy="201" r="6" fill="#e2483d"/><circle cx="378" cy="205" r="6" fill="#ffc83d"/><circle cx="404" cy="200" r="6" fill="#fff"/>
            <circle cx="430" cy="206" r="6" fill="#e2483d"/><circle cx="456" cy="201" r="6" fill="#ffc83d"/><circle cx="482" cy="205" r="6" fill="#4f9eff"/>
            <circle cx="36" cy="240" r="7" fill="#fff"/><circle cx="66" cy="242" r="7" fill="#e2483d"/><circle cx="96" cy="238" r="7" fill="#ffc83d"/>
            <circle cx="404" cy="238" r="7" fill="#ffc83d"/><circle cx="434" cy="242" r="7" fill="#fff"/><circle cx="464" cy="240" r="7" fill="#e2483d"/>
          </g>
          <!-- Glowing floodlight towers -->
          <g>
            <rect x="50" y="96" width="64" height="34" rx="8" fill="#fffde0" stroke="#7c8ea8" stroke-width="4"/>
            <circle cx="68" cy="113" r="24" fill="#fffbe6" opacity="0.45"/>
            <rect x="386" y="96" width="64" height="34" rx="8" fill="#fffde0" stroke="#7c8ea8" stroke-width="4"/>
            <circle cx="418" cy="113" r="24" fill="#fffbe6" opacity="0.45"/>
          </g>
          <!-- Pitch with perspective stripes -->
          <rect y="346" width="500" height="154" fill="url(#${p}grass)"/>
          <polygon points="0,378 500,378 500,418 0,418" fill="#fff" opacity="0.1"/>
          <polygon points="0,454 500,454 500,500 0,500" fill="#fff" opacity="0.09"/>
          <line x1="0" y1="354" x2="500" y2="354" stroke="#fff" stroke-width="5" opacity="0.88"/>
          <ellipse cx="250" cy="436" rx="108" ry="26" fill="none" stroke="#fff" stroke-width="4" opacity="0.78"/>
          <!-- Ad boards -->
          <rect y="330" width="500" height="18" fill="#c60b1e"/>
          <rect y="336" width="500" height="6" fill="#ffc400"/>`;

      case "bg_fiesta":
        return `
          <defs>
            <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#4e63b8"/><stop offset="52%" stop-color="#ff9975"/><stop offset="100%" stop-color="#ffe19e"/>
            </linearGradient>
          </defs>
          <rect width="500" height="500" fill="url(#${p}sky)"/>
          <!-- Side festive buildings -->
          <rect x="-8" y="88" width="128" height="316" fill="#f7a072" stroke="#944732" stroke-width="3"/>
          <rect x="380" y="80" width="128" height="324" fill="#ffe08a" stroke="#9e6d28" stroke-width="3"/>
          <rect x="20" y="150" width="44" height="62" rx="22" fill="#3a528a"/><rect x="20" y="256" width="44" height="62" rx="22" fill="#3a528a"/>
          <rect x="424" y="140" width="44" height="62" rx="22" fill="#3a528a"/><rect x="424" y="250" width="44" height="62" rx="22" fill="#3a528a"/>
          <!-- Warm cobblestone street -->
          <rect y="366" width="500" height="134" fill="#d9b08c"/>
          <path d="M120 366 L20 500 M380 366 L480 500" stroke="#a67554" stroke-width="3" opacity="0.4"/>
          <path d="M0 404 H500 M0 452 H500" stroke="#a67554" stroke-width="2.5" opacity="0.35"/>
          <!-- String of papel picado flags -->
          <path d="M-10 72 Q250 164 510 72" fill="none" stroke="#422215" stroke-width="3.5"/>
          <g stroke="#422215" stroke-width="2">
            <polygon points="22,86 72,98 44,146" fill="#ed5546"/>
            <polygon points="88,103 138,113 110,160" fill="#31b277"/>
            <polygon points="154,117 204,122 178,170" fill="#2a6fd6"/>
            <polygon points="226,123 274,123 250,172" fill="#ff7ab6"/>
            <polygon points="296,122 346,117 322,170" fill="#ffd047"/>
            <polygon points="362,113 412,103 390,160" fill="#9a55d9"/>
            <polygon points="428,98 478,86 456,146" fill="#ed5546"/>
          </g>
          <!-- Glowing paper lanterns -->
          <path d="M-10 176 Q250 250 510 176" fill="none" stroke="#422215" stroke-width="2.5"/>
          <g>
            <circle cx="96" cy="204" r="24" fill="#ffe680" opacity="0.4"/><circle cx="96" cy="204" r="14" fill="#ff8f3d" stroke="#8a3d14" stroke-width="2"/>
            <circle cx="176" cy="218" r="22" fill="#ffe680" opacity="0.38"/><circle cx="176" cy="218" r="13" fill="#ff5e7e" stroke="#8a2442" stroke-width="2"/>
            <circle cx="326" cy="218" r="22" fill="#ffe680" opacity="0.38"/><circle cx="326" cy="218" r="13" fill="#ffd047" stroke="#996d08" stroke-width="2"/>
            <circle cx="404" cy="204" r="24" fill="#ffe680" opacity="0.4"/><circle cx="404" cy="204" r="14" fill="#32c987" stroke="#166945" stroke-width="2"/>
          </g>
          <!-- Floating confetti sparkles -->
          <g opacity="0.88">
            <rect x="64" y="294" width="12" height="6" rx="2" fill="#ed5546" transform="rotate(24 70 297)"/>
            <rect x="418" y="308" width="12" height="6" rx="2" fill="#2a6fd6" transform="rotate(-30 424 311)"/>
            <circle cx="144" cy="316" r="5" fill="#ffd047"/><circle cx="364" cy="322" r="5" fill="#ff7ab6"/>
          </g>`;

      case "bg_pueblo":
        return `
          <defs>
            <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#64baff"/><stop offset="65%" stop-color="#cfeaff"/><stop offset="100%" stop-color="#fff8e8"/>
            </linearGradient>
          </defs>
          <rect width="500" height="500" fill="url(#${p}sky)"/>
          <circle cx="92" cy="86" r="38" fill="#ffe26a"/>
          <g fill="#fff" opacity="0.92">
            <ellipse cx="380" cy="86" rx="48" ry="18"/><ellipse cx="404" cy="74" rx="30" ry="15"/>
          </g>
          <!-- Soft mountains & hills -->
          <path d="M0 248 Q120 144 260 226 T500 166 V500 H0 Z" fill="#63b084"/>
          <path d="M0 308 Q160 232 330 296 T500 244 V500 H0 Z" fill="#469165"/>
          <!-- Whitewashed hillside village houses -->
          <g stroke="#b6cde3" stroke-width="2">
            <rect x="26" y="216" width="66" height="56" fill="#fff"/>
            <rect x="78" y="236" width="58" height="48" fill="#f7fbff"/>
            <rect x="336" y="198" width="76" height="62" fill="#fff"/>
            <rect x="398" y="220" width="68" height="54" fill="#f7fbff"/>
            <rect x="366" y="264" width="72" height="52" fill="#fff"/>
          </g>
          <g fill="#d95c3c">
            <polygon points="20,216 59,192 98,216"/><polygon points="72,236 107,216 142,236"/>
            <polygon points="328,198 374,170 420,198"/><polygon points="392,220 432,196 472,220"/>
            <polygon points="360,264 402,240 444,264"/>
          </g>
          <g fill="#356eb0" opacity="0.8">
            <rect x="46" y="234" width="14" height="20" rx="7"/><rect x="356" y="218" width="16" height="22" rx="8"/>
            <rect x="422" y="238" width="14" height="20" rx="7"/>
          </g>
          <!-- Terracotta path & bougainvillea flowers -->
          <path d="M0 374 Q250 342 500 378 V500 H0 Z" fill="#e8cba0"/>
          <g fill="#eb4b98">
            <circle cx="38" cy="296" r="14"/><circle cx="58" cy="306" r="12"/><circle cx="24" cy="312" r="12"/>
            <circle cx="464" cy="292" r="15"/><circle cx="446" cy="306" r="12"/><circle cx="478" cy="312" r="12"/>
          </g>
          <g fill="#ffd447">
            <circle cx="40" cy="296" r="3.5"/><circle cx="464" cy="292" r="3.5"/>
          </g>`;

      case "bg_bos":
        return `
          <defs>
            <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#69c3ff"/><stop offset="100%" stop-color="#e3f8ff"/>
            </linearGradient>
            <linearGradient id="${p}gr" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#6fd177"/><stop offset="100%" stop-color="#3a994f"/>
            </linearGradient>
          </defs>
          <rect width="500" height="500" fill="url(#${p}sky)"/>
          <circle cx="388" cy="84" r="36" fill="#ffdf6b"/>
          <path d="M0 296 Q140 202 270 278 T500 226 V500 H0 Z" fill="#7ec989"/>
          <path d="M0 348 Q200 284 360 344 T500 318 V500 H0 Z" fill="url(#${p}gr)"/>
          <!-- Friendly trees left & right -->
          <rect x="66" y="250" width="22" height="122" rx="8" fill="#8f5932"/>
          <circle cx="77" cy="222" r="46" fill="#2e9453"/><circle cx="52" cy="236" r="30" fill="#3bb062"/><circle cx="102" cy="238" r="28" fill="#3bb062"/>
          <rect x="414" y="240" width="22" height="132" rx="8" fill="#8f5932"/>
          <circle cx="425" cy="212" r="48" fill="#2e9453"/><circle cx="398" cy="226" r="30" fill="#3bb062"/><circle cx="452" cy="228" r="30" fill="#3bb062"/>
          <path d="M180 500 Q240 410 250 342 Q270 410 330 500 Z" fill="#ebd2a4"/>
          <g fill="#ff7ab6"><circle cx="96" cy="432" r="6"/><circle cx="396" cy="442" r="6"/></g>
          <g fill="#fff"><circle cx="116" cy="456" r="5"/><circle cx="424" cy="418" r="5"/></g>`;

      case "bg_haven":
        return `
          <defs>
            <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#53b3ff"/><stop offset="72%" stop-color="#cceaff"/><stop offset="100%" stop-color="#ffecc7"/>
            </linearGradient>
            <linearGradient id="${p}sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1ca3e8"/><stop offset="100%" stop-color="#125c99"/>
            </linearGradient>
          </defs>
          <rect width="500" height="500" fill="url(#${p}sky)"/>
          <circle cx="106" cy="88" r="36" fill="#ffd954"/>
          <!-- Distant Lighthouse -->
          <rect x="404" y="168" width="32" height="128" fill="#fff" stroke="#b5c7d9" stroke-width="2"/>
          <rect x="404" y="198" width="32" height="22" fill="#e2483d"/><rect x="404" y="242" width="32" height="22" fill="#e2483d"/>
          <path d="M398 168 L420 142 L442 168 Z" fill="#e2483d"/>
          <rect y="288" width="500" height="104" fill="url(#${p}sea)"/>
          <path d="M0 326 Q55 316 110 326 T220 326 T330 326 T440 326 T500 326" fill="none" stroke="#fff" stroke-width="4" opacity="0.55"/>
          <!-- Little sailboat -->
          <path d="M74 300 Q106 322 142 300 Z" fill="#d95f3c" stroke="#5c2818" stroke-width="2"/>
          <polygon points="108,298 108,232 142,292" fill="#fff"/>
          <polygon points="104,298 104,248 78,292" fill="#ffe6a8"/>
          <!-- Wooden harbor pier -->
          <rect y="376" width="500" height="124" fill="#c79563"/>
          <g stroke="#855834" stroke-width="3" opacity="0.55">
            <line x1="0" y1="406" x2="500" y2="406"/><line x1="0" y1="442" x2="500" y2="442"/><line x1="0" y1="476" x2="500" y2="476"/>
          </g>
          <rect x="28" y="346" width="24" height="58" rx="4" fill="#7d4c28"/><rect x="448" y="346" width="24" height="58" rx="4" fill="#7d4c28"/>`;

      case "bg_arena":
        return `
          <defs>
            <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#3585eb"/><stop offset="68%" stop-color="#9ad4ff"/><stop offset="100%" stop-color="#ffefc7"/>
            </linearGradient>
          </defs>
          <rect width="500" height="500" fill="url(#${p}sky)"/>
          <circle cx="250" cy="84" r="44" fill="#ffe270"/>
          <!-- Warm golden arches wall -->
          <rect x="0" y="186" width="500" height="184" fill="#f0c98d" stroke="#b88446" stroke-width="3"/>
          <rect x="0" y="186" width="500" height="24" fill="#d95338"/>
          <g fill="#61331f" opacity="0.72">
            <path d="M26 320 V252 A32 32 0 0 1 90 252 V320 Z"/>
            <path d="M126 320 V252 A32 32 0 0 1 190 252 V320 Z"/>
            <path d="M310 320 V252 A32 32 0 0 1 374 252 V320 Z"/>
            <path d="M410 320 V252 A32 32 0 0 1 474 252 V320 Z"/>
          </g>
          <rect y="330" width="500" height="18" fill="#c60b1e"/><rect y="336" width="500" height="6" fill="#ffc400"/>
          <rect y="348" width="500" height="152" fill="#f2cf8a"/>
          <path d="M0 398 Q250 374 500 398" fill="none" stroke="#d49e52" stroke-width="4" opacity="0.6"/>`;

      case "bg_nacht":
        return `
          <defs>
            <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#142352"/><stop offset="60%" stop-color="#2c458c"/><stop offset="100%" stop-color="#5d63a8"/>
            </linearGradient>
          </defs>
          <rect width="500" height="500" fill="url(#${p}sky)"/>
          <circle cx="386" cy="96" r="40" fill="#fff0ad"/>
          <circle cx="370" cy="84" r="36" fill="#213572"/>
          <g fill="#fff8c4">
            <circle cx="64" cy="70" r="3.5"/><circle cx="122" cy="112" r="2.5"/><circle cx="196" cy="60" r="3"/>
            <circle cx="294" cy="78" r="2.5"/><circle cx="448" cy="144" r="3"/><circle cx="84" cy="166" r="2.5"/>
          </g>
          <path d="M0 302 Q140 248 280 290 T500 264 V500 H0 Z" fill="#1e2d5c"/>
          <g fill="#ffe270">
            <rect x="64" y="290" width="12" height="16" rx="3"/><rect x="86" y="296" width="12" height="16" rx="3"/>
            <rect x="404" y="280" width="12" height="16" rx="3"/><rect x="426" y="286" width="12" height="16" rx="3"/>
          </g>
          <rect y="368" width="500" height="132" fill="#283561"/>
          <ellipse cx="250" cy="466" rx="140" ry="26" fill="#465896" opacity="0.45"/>`;

      case "bg_strand":
      default:
        return `
          <defs>
            <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#48b3ff"/><stop offset="66%" stop-color="#bfe8ff"/><stop offset="100%" stop-color="#fff8db"/>
            </linearGradient>
            <linearGradient id="${p}sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#19b2e6"/><stop offset="100%" stop-color="#0f7ab8"/>
            </linearGradient>
            <linearGradient id="${p}sand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffeaa1"/><stop offset="100%" stop-color="#f2c468"/>
            </linearGradient>
          </defs>
          <rect width="500" height="500" fill="url(#${p}sky)"/>
          <circle cx="392" cy="96" r="56" fill="#fff1a6" opacity="0.45"/>
          <circle cx="392" cy="96" r="36" fill="#ffd147"/>
          <g fill="#fff" opacity="0.9">
            <ellipse cx="114" cy="92" rx="46" ry="18"/><ellipse cx="144" cy="80" rx="28" ry="16"/>
            <ellipse cx="268" cy="64" rx="36" ry="14"/>
          </g>
          <rect y="286" width="500" height="102" fill="url(#${p}sea)"/>
          <path d="M0 324 Q60 314 120 324 T240 324 T360 324 T500 324" fill="none" stroke="#fff" stroke-width="5" opacity="0.65"/>
          <path d="M0 356 Q160 328 330 358 T500 344 V500 H0 Z" fill="url(#${p}sand)"/>
          <!-- Tiny colorful beach ball -->
          <g transform="translate(394 374)">
            <circle cx="0" cy="0" r="24" fill="#fff" stroke="#422215" stroke-width="3"/>
            <path d="M-22 -8 Q0 10 22 -8 A24 24 0 0 0 -22 -8 Z" fill="#ed5546"/>
            <path d="M-12 20 Q0 4 20 12 A24 24 0 0 1 -12 20 Z" fill="#1f63c7"/>
            <circle cx="0" cy="-2" r="5" fill="#ffd047"/>
          </g>
          <!-- Swaying palm tree -->
          <path d="M26 420 Q44 316 84 224" stroke="#996136" stroke-width="18" stroke-linecap="round" fill="none"/>
          <path d="M26 420 Q44 316 84 224" stroke="#754524" stroke-width="18" stroke-linecap="round" fill="none" stroke-dasharray="4 14" opacity="0.45"/>
          <g fill="#2ea868" stroke="#1d6e43" stroke-width="2.5" stroke-linejoin="round">
            <path d="M84 224 Q20 198 -4 244 Q42 228 84 224 Z"/>
            <path d="M84 224 Q146 190 176 238 Q126 226 84 224 Z"/>
            <path d="M84 224 Q58 158 14 176 Q56 196 84 224 Z"/>
            <path d="M84 224 Q118 154 156 176 Q116 196 84 224 Z"/>
          </g>
          <circle cx="78" cy="236" r="8" fill="#704224"/><circle cx="92" cy="238" r="7" fill="#5e341b"/>`;
    }
  }

  function svgBack(id) {
    switch (id) {
      case "back_rugzak":
        return `
          <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <rect x="166" y="294" width="38" height="88" rx="16" fill="#2e9e6b"/>
            <rect x="296" y="294" width="38" height="88" rx="16" fill="#2e9e6b"/>
            <rect x="172" y="328" width="24" height="32" rx="7" fill="#ffc83d" stroke-width="3"/>
          </g>`;
      case "back_gitaar":
        return `
          <g transform="rotate(-34 250 326)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <rect x="238" y="128" width="24" height="160" rx="6" fill="#7a4524"/>
            <rect x="231" y="108" width="38" height="28" rx="8" fill="#4f2a15"/>
            <ellipse cx="250" cy="310" rx="52" ry="44" fill="#df9143"/>
            <ellipse cx="250" cy="272" rx="34" ry="26" fill="#df9143"/>
          </g>`;
      case "back_skateboard":
        return `
          <g transform="rotate(-28 250 318)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <rect x="224" y="190" width="52" height="220" rx="26" fill="#2a6fd6"/>
            <rect x="232" y="204" width="36" height="192" rx="18" fill="#ffc83d" opacity="0.9"/>
            <rect x="232" y="260" width="36" height="24" fill="#e2483d"/>
          </g>`;
      case "back_cape":
        return `
          <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <path d="M188 294 Q130 374 140 462 L360 462 Q370 374 312 294 Z" fill="#e2483d"/>
            <path d="M196 294 Q162 374 170 462 L330 462 Q338 374 304 294 Z" fill="#b82c22" opacity="0.45"/>
            <path d="M142 454 Q250 472 358 454" fill="none" stroke="#ffd047" stroke-width="5"/>
          </g>`;
      case "back_vleugels":
        return `
          <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
            <path d="M212 316 Q128 232 98 286 Q114 312 136 312 Q112 332 134 348 Q154 352 170 342 Q158 366 184 374 Q212 362 216 336 Z" fill="#ffe270"/>
            <path d="M288 316 Q372 232 402 286 Q386 312 364 312 Q388 332 366 348 Q346 352 330 342 Q342 366 316 374 Q288 362 284 336 Z" fill="#ffe270"/>
          </g>`;
      default: return "";
    }
  }

  function svgHairBack(id, hex) {
    const dk = shadeHex(hex, -30);
    switch (id) {
      case "hair_lang":
        return `<path d="M158 176 Q140 278 164 344 Q198 358 250 352 Q302 358 336 344 Q360 278 342 176 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
                <path d="M170 218 Q162 292 180 338" fill="none" stroke="${dk}" stroke-width="6" opacity="0.35" stroke-linecap="round"/>
                <path d="M330 218 Q338 292 320 338" fill="none" stroke="${dk}" stroke-width="6" opacity="0.35" stroke-linecap="round"/>`;
      case "hair_boblijn":
        return `<path d="M156 170 Q144 252 178 274 Q250 284 322 274 Q356 252 344 170 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
      case "hair_staart":
        return `<path d="M312 140 Q392 126 398 228 Q364 218 356 266 Q332 232 316 196 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
                <ellipse cx="328" cy="146" rx="14" ry="18" transform="rotate(18 328 146)" fill="#ed5546" stroke="${INK}" stroke-width="3.5"/>`;
      case "hair_zijvlecht":
        return `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
                  <ellipse cx="164" cy="252" rx="16" ry="20" fill="${hex}"/>
                  <ellipse cx="162" cy="278" rx="15" ry="19" fill="${hex}"/>
                  <ellipse cx="160" cy="304" rx="14" ry="18" fill="${hex}"/>
                  <ellipse cx="158" cy="328" rx="11" ry="13" fill="${hex}"/>
                  <rect x="148" y="314" width="20" height="8" rx="4" fill="#ed5546"/>
                </g>`;
      case "hair_vlechtjes":
        return `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
                  <circle cx="160" cy="212" r="10" fill="#ed5546"/><circle cx="340" cy="212" r="10" fill="#ed5546"/>
                  <path d="M164 214 Q142 252 152 292 Q166 298 176 286 Q168 250 176 218 Z" fill="${hex}"/>
                  <path d="M336 214 Q358 252 348 292 Q334 298 324 286 Q332 250 324 218 Z" fill="${hex}"/>
                  <rect x="146" y="274" width="22" height="7" rx="3" fill="#ffd047"/>
                  <rect x="332" y="274" width="22" height="7" rx="3" fill="#ffd047"/>
                </g>`;
      case "hair_knotjes":
        return `<g stroke="${INK}" stroke-width="4.5">
                  <circle cx="176" cy="108" r="30" fill="${hex}"/>
                  <circle cx="324" cy="108" r="30" fill="${hex}"/>
                  <path d="M158 122 Q178 140 198 124" fill="none" stroke="#ed5546" stroke-width="7" stroke-linecap="round"/>
                  <path d="M302 124 Q322 140 342 122" fill="none" stroke="#ed5546" stroke-width="7" stroke-linecap="round"/>
                </g>`;
      case "hair_krullen":
        return `<g fill="${hex}" stroke="${INK}" stroke-width="4.5">
                  <circle cx="168" cy="158" r="28"/><circle cx="332" cy="158" r="28"/>
                  <circle cx="158" cy="196" r="26"/><circle cx="342" cy="196" r="26"/>
                  <circle cx="172" cy="232" r="24"/><circle cx="328" cy="232" r="24"/>
                </g>`;
      case "hair_dreads":
        return `<g fill="${hex}" stroke="${INK}" stroke-width="4" stroke-linecap="round">
                  <rect x="142" y="160" width="20" height="106" rx="10"/><rect x="160" y="176" width="20" height="106" rx="10"/>
                  <rect x="320" y="176" width="20" height="106" rx="10"/><rect x="338" y="160" width="20" height="106" rx="10"/>
                  <rect x="142" y="236" width="20" height="7" rx="3" fill="#ffd047" stroke-width="2"/>
                  <rect x="338" y="236" width="20" height="7" rx="3" fill="#2e9e6b" stroke-width="2"/>
                </g>`;
      default: return "";
    }
  }

  /* Cute chibi full body: legs, shoes, arms, torso, neck, ears, head */
  function svgShoes(style, col1, col2) {
    if (style === "boots") {
      return `
        <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
          <path d="M203 426 H239 V454 Q239 464 214 464 Q194 464 196 448 Z" fill="${col1}"/>
          <path d="M261 426 H297 L304 448 Q306 464 286 464 Q261 464 261 454 Z" fill="${col1}"/>
          <path d="M196 452 H239 M261 452 H304" stroke="${col2}" stroke-width="5"/>
        </g>`;
    }
    return `
      <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <!-- Left sneaker -->
        <path d="M202 434 H238 L240 456 Q240 465 216 465 Q192 465 194 449 Q195 438 202 434 Z" fill="${col1}"/>
        <path d="M195 456 Q216 462 239 456" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
        <path d="M196 461 Q216 467 239 461" fill="none" stroke="${col2}" stroke-width="2.5"/>
        <!-- Right sneaker -->
        <path d="M262 434 H298 Q305 438 306 449 Q308 465 284 465 Q260 465 260 456 Z" fill="${col1}"/>
        <path d="M261 456 Q284 462 305 456" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
        <path d="M261 461 Q284 467 304 461" fill="none" stroke="${col2}" stroke-width="2.5"/>
      </g>`;
  }

  function svgChibiLegsAndOutfit(outfitId, skin, bodyShape, p) {
    const w = bodyShape === "sporty" ? 56 : 50; // half shoulder width
    const skinG = `url(#${p}skin)`;

    // Base bare legs + socks default (overridden by long pants/dress)
    const bareLegs = `
      <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <rect x="208" y="384" width="30" height="58" rx="12" fill="${skinG}"/>
        <rect x="262" y="384" width="30" height="58" rx="12" fill="${skinG}"/>
      </g>`;
    const whiteSocks = `
      <g stroke="${INK}" stroke-width="4">
        <rect x="207" y="422" width="32" height="18" rx="4" fill="#fff"/>
        <rect x="261" y="422" width="32" height="18" rx="4" fill="#fff"/>
      </g>`;

    // Base arms (left down, right bent slightly out to hold props cleanly!)
    function arms(sleeveCol, sleeveLong) {
      const L = sleeveLong
        ? `<path d="M${250 - w + 2} 302 Q170 326 164 366 Q178 374 190 366 Q198 334 210 318 Z" fill="${sleeveCol}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
           <circle cx="174" cy="370" r="14" fill="${skinG}" stroke="${INK}" stroke-width="4.2"/>`
        : `<path d="M196 310 Q172 336 168 366 Q180 374 190 364 Q198 338 208 320 Z" fill="${skinG}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
           <circle cx="177" cy="368" r="14" fill="${skinG}" stroke="${INK}" stroke-width="4.2"/>
           <path d="M${250 - w + 4} 296 Q188 308 182 328 L206 336 L216 308 Z" fill="${sleeveCol}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
      const R = sleeveLong
        ? `<path d="M${250 + w - 2} 302 Q330 326 336 362 Q322 370 310 362 Q302 334 290 318 Z" fill="${sleeveCol}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
           <circle cx="326" cy="365" r="14" fill="${skinG}" stroke="${INK}" stroke-width="4.2"/>`
        : `<path d="M304 310 Q328 334 332 362 Q320 370 310 360 Q302 336 292 320 Z" fill="${skinG}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
           <circle cx="323" cy="364" r="14" fill="${skinG}" stroke="${INK}" stroke-width="4.2"/>
           <path d="M${250 + w - 4} 296 Q312 308 318 328 L294 336 L284 308 Z" fill="${sleeveCol}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
      return L + R;
    }

    const torsoPath = `M${250 - w} 304 Q250 284 ${250 + w} 304 L${250 + w - 6} 378 Q250 388 ${250 - w + 6} 378 Z`;

    switch (outfitId) {
      case "out_voetbal":
        return `
          ${bareLegs}
          <!-- High Spain socks -->
          <rect x="206" y="408" width="34" height="32" rx="4" fill="#1b4ca0" stroke="${INK}" stroke-width="4"/>
          <rect x="206" y="414" width="34" height="7" fill="#ffc83d"/>
          <rect x="260" y="408" width="34" height="32" rx="4" fill="#1b4ca0" stroke="${INK}" stroke-width="4"/>
          <rect x="260" y="414" width="34" height="7" fill="#ffc83d"/>
          ${svgShoes("sneaker", "#ed5546", "#ffc83d")}
          <!-- Football shorts -->
          <path d="M${250 - w + 4} 370 H${250 + w - 4} L${250 + w} 404 Q276 410 250 400 Q224 410 ${250 - w} 404 Z" fill="#19458f" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <text x="278" y="394" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="13" fill="#fff">10</text>
          <rect x="206" y="388" width="14" height="8" rx="1.5" fill="#c60b1e"/><rect x="206" y="390.5" width="14" height="3" fill="#ffc400"/>
          ${arms("#e0382e", false)}
          <!-- Red & Gold Jersey #10 -->
          <path d="${torsoPath}" fill="#e0382e" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M${250 - w + 6} 310 L${250 - w + 8} 374 L${250 - w + 18} 374 L${250 - w + 16} 308 Z" fill="#ffc83d"/>
          <path d="M${250 + w - 6} 310 L${250 + w - 8} 374 L${250 + w - 18} 374 L${250 + w - 16} 308 Z" fill="#ffc83d"/>
          <path d="M224 294 Q250 322 276 294" fill="none" stroke="#ffc83d" stroke-width="7" stroke-linecap="round"/>
          <text x="250" y="352" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="36" fill="#ffc83d" stroke="${INK}" stroke-width="2" paint-order="stroke">10</text>
          <circle cx="276" cy="322" r="7" fill="#ffc83d" stroke="#851912" stroke-width="1.5"/>`;

      case "out_flamenco":
        return `
          ${bareLegs}
          ${svgShoes("sneaker", "#c91c40", "#ffd047")}
          ${arms("#e03048", false)}
          <!-- Layered ruffled polka-dot flamenco dress -->
          <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <path d="M${250 - w + 6} 304 Q250 288 ${250 + w - 6} 304 L288 358 L212 358 Z" fill="#e02b47"/>
            <path d="M210 348 L290 348 L314 396 Q250 412 186 396 Z" fill="#c91c3a"/>
            <path d="M186 388 Q250 402 314 388 L330 426 Q250 444 170 426 Z" fill="#e8354f"/>
          </g>
          <g fill="#fff" opacity="0.92">
            <circle cx="228" cy="328" r="4.5"/><circle cx="250" cy="336" r="4.5"/><circle cx="272" cy="328" r="4.5"/>
            <circle cx="218" cy="370" r="5"/><circle cx="242" cy="378" r="5"/><circle cx="268" cy="372" r="5"/><circle cx="288" cy="380" r="5"/>
            <circle cx="198" cy="410" r="5.5"/><circle cx="228" cy="418" r="5.5"/><circle cx="256" cy="412" r="5.5"/><circle cx="286" cy="420" r="5.5"/><circle cx="308" cy="410" r="5.5"/>
          </g>
          <!-- Yellow trim & ruffled neckline -->
          <path d="M174 422 Q250 438 326 422" fill="none" stroke="#ffd047" stroke-width="4"/>
          <path d="M206 300 Q228 320 250 308 Q272 320 294 300" fill="none" stroke="#ff8298" stroke-width="9" stroke-linecap="round"/>
          <path d="M206 300 Q228 320 250 308 Q272 320 294 300" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;

      case "out_sport":
        return `
          <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <rect x="206" y="378" width="34" height="62" rx="12" fill="#1b3a6e"/>
            <rect x="260" y="378" width="34" height="62" rx="12" fill="#1b3a6e"/>
            <line x1="212" y1="386" x2="212" y2="436" stroke="#ffc83d" stroke-width="4"/>
            <line x1="288" y1="386" x2="288" y2="436" stroke="#ffc83d" stroke-width="4"/>
          </g>
          ${svgShoes("sneaker", "#1f5cb8", "#fff")}
          ${arms("#1f5cb8", true)}
          <path d="${torsoPath}" fill="#1f5cb8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <rect x="200" y="338" width="100" height="18" rx="4" fill="#ffc83d"/>
          <rect x="247" y="294" width="6" height="86" fill="#fff" opacity="0.88"/>`;

      case "out_hoodie":
        return `
          <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <rect x="206" y="378" width="34" height="62" rx="12" fill="#324663"/>
            <rect x="260" y="378" width="34" height="62" rx="12" fill="#324663"/>
          </g>
          ${svgShoes("sneaker", "#ed5546", "#fff")}
          ${arms("#e84c35", true)}
          <path d="${torsoPath}" fill="#f05a37" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M${250 - w + 8} 348 H${250 + w - 8} L${250 + w - 6} 378 Q250 388 ${250 - w + 6} 378 Z" fill="#ffc83d" opacity="0.92"/>
          <path d="M222 296 Q250 326 278 296" fill="none" stroke="#c93622" stroke-width="10" stroke-linecap="round"/>
          <path d="M238 308 V332 M262 308 V332" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
          <path d="M222 360 Q250 370 278 360" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;

      case "out_spijker":
        return `
          <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <rect x="206" y="378" width="34" height="62" rx="12" fill="#3d5a80"/>
            <rect x="260" y="378" width="34" height="62" rx="12" fill="#3d5a80"/>
          </g>
          ${svgShoes("boots", "#5c3d2e", "#ffc83d")}
          ${arms("#4f7cb3", true)}
          <path d="${torsoPath}" fill="#4f7cb3" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M230 294 H270 V382 H230 Z" fill="#fff"/>
          <path d="M230 302 H270" stroke="${INK}" stroke-width="2" opacity="0.15"/>
          <rect x="237" y="328" width="26" height="14" rx="3" fill="#c60b1e"/><rect x="237" y="332" width="26" height="6" fill="#ffc400"/>
          <line x1="230" y1="296" x2="230" y2="380" stroke="${INK}" stroke-width="3.5"/>
          <line x1="270" y1="296" x2="270" y2="380" stroke="${INK}" stroke-width="3.5"/>
          <circle cx="218" cy="336" r="3" fill="#ffc83d"/><circle cx="282" cy="336" r="3" fill="#ffc83d"/>`;

      case "out_surfer":
        return `
          ${bareLegs}
          ${svgShoes("sneaker", "#17a8a3", "#ffc83d")}
          <path d="M${250 - w + 4} 370 H${250 + w - 4} L${250 + w} 406 Q276 412 250 402 Q224 412 ${250 - w} 406 Z" fill="#ff7452" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M206 392 Q226 384 246 392 M254 396 Q276 388 296 396" fill="none" stroke="#fff" stroke-width="3"/>
          ${arms("#22b5b0", false)}
          <path d="${torsoPath}" fill="#22b5b0" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M232 294 H268 V380 H232 Z" fill="#fff"/>
          <circle cx="214" cy="328" r="5" fill="#ffd047"/><circle cx="284" cy="346" r="6" fill="#ff7ab6"/><circle cx="218" cy="360" r="4" fill="#fff"/>`;

      case "out_ontdekker":
        return `
          ${bareLegs}
          ${whiteSocks}
          ${svgShoes("boots", "#7a4e2a", "#e8c488")}
          <path d="M${250 - w + 4} 370 H${250 + w - 4} L${250 + w} 406 Q276 412 250 402 Q224 412 ${250 - w} 406 Z" fill="#9c7e4f" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          ${arms("#c9ad76", false)}
          <path d="${torsoPath}" fill="#c9ad76" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M232 294 H268 V378 H232 Z" fill="#f7eed8"/>
          <text x="250" y="346" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="13" fill="#634824">HOLA</text>
          <rect x="206" y="340" width="22" height="22" rx="4" fill="#b09158" stroke="${INK}" stroke-width="2.5"/>
          <rect x="272" y="340" width="22" height="22" rx="4" fill="#b09158" stroke="${INK}" stroke-width="2.5"/>
          <path d="M220 296 Q250 324 280 296 L250 330 Z" fill="#e2483d" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;

      case "out_reiziger":
        return `
          ${bareLegs}
          ${whiteSocks}
          ${svgShoes("boots", "#6e472b", "#d9a973")}
          <path d="M${250 - w + 4} 370 H${250 + w - 4} L${250 + w} 404 Q276 410 250 400 Q224 410 ${250 - w} 404 Z" fill="#4f6d7a" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          ${arms("#2e9e6b", false)}
          <path d="${torsoPath}" fill="#2e9e6b" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M220 296 L250 368 L280 296 Z" fill="#fff" stroke="${INK}" stroke-width="3"/>
          <path d="M204 298 L294 378" stroke="#c98952" stroke-width="11" stroke-linecap="round"/>
          <circle cx="236" cy="328" r="5" fill="#ffd047" stroke="${INK}" stroke-width="2"/>`;

      case "out_kok":
        return `
          <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <rect x="206" y="378" width="34" height="62" rx="12" fill="#3a4559"/>
            <rect x="260" y="378" width="34" height="62" rx="12" fill="#3a4559"/>
          </g>
          ${svgShoes("sneaker", "#424a59", "#fff")}
          ${arms("#fff", true)}
          <path d="${torsoPath}" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M206 346 H294 L298 408 Q250 416 202 408 Z" fill="#f7f9fc" stroke="${INK}" stroke-width="4"/>
          <path d="M220 296 Q250 322 280 296 L250 326 Z" fill="#ed5546" stroke="${INK}" stroke-width="3"/>
          <circle cx="242" cy="332" r="3" fill="${INK}"/><circle cx="258" cy="332" r="3" fill="${INK}"/>`;

      case "out_matroos":
        return `
          ${bareLegs}
          ${whiteSocks}
          ${svgShoes("sneaker", "#1c4a8c", "#fff")}
          <path d="M${250 - w + 4} 370 H${250 + w - 4} L${250 + w} 404 Q276 410 250 400 Q224 410 ${250 - w} 404 Z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          ${arms("#1c4a8c", false)}
          <path d="${torsoPath}" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <g fill="#1c4a8c">
            <rect x="200" y="318" width="100" height="10"/><rect x="202" y="338" width="96" height="10"/><rect x="204" y="358" width="92" height="10"/>
          </g>
          <path d="M214 294 L250 328 L286 294" fill="#1c4a8c" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
          <polygon points="244,316 256,316 250,338" fill="#ed5546" stroke="${INK}" stroke-width="2"/>`;

      case "out_fiesta":
        return `
          ${bareLegs}
          ${svgShoes("sneaker", "#e64f98", "#ffd047")}
          <path d="M${250 - w + 4} 370 H${250 + w - 4} L${250 + w} 404 Q276 410 250 400 Q224 410 ${250 - w} 404 Z" fill="#4f88c9" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          ${arms("#e64f98", true)}
          <path d="${torsoPath}" fill="#e64f98" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M232 294 H268 V380 H232 Z" fill="#ffd047"/>
          <circle cx="250" cy="336" r="10" fill="#20b8b0" stroke="#fff" stroke-width="2.5"/>
          <path d="M206 322 Q216 312 226 322 M274 322 Q284 312 294 322" fill="none" stroke="#ffd047" stroke-width="4"/>`;

      case "out_bolero":
        return `
          <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <rect x="206" y="378" width="34" height="62" rx="12" fill="#2b2d38"/>
            <rect x="260" y="378" width="34" height="62" rx="12" fill="#2b2d38"/>
            <line x1="212" y1="384" x2="212" y2="436" stroke="#ffc83d" stroke-width="3.5"/>
            <line x1="288" y1="384" x2="288" y2="436" stroke="#ffc83d" stroke-width="3.5"/>
          </g>
          ${svgShoes("boots", "#2b2d38", "#ffc83d")}
          ${arms("#b81f2a", true)}
          <path d="${torsoPath}" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M${250 - w} 304 Q250 288 ${250 + w} 304 L${250 + w - 4} 352 Q272 356 266 316 L250 316 L234 316 Q228 356 ${250 - w + 4} 352 Z" fill="#b81f2a" stroke="${INK}" stroke-width="4.2"/>
          <rect x="204" y="356" width="92" height="22" rx="5" fill="#e2483d" stroke="${INK}" stroke-width="3.5"/>
          <path d="M210 316 Q222 332 232 316 M268 316 Q278 332 290 316" fill="none" stroke="#ffc83d" stroke-width="4"/>`;

      case "out_held":
        return `
          <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
            <rect x="206" y="378" width="34" height="62" rx="12" fill="#1d4e9e"/>
            <rect x="260" y="378" width="34" height="62" rx="12" fill="#1d4e9e"/>
          </g>
          ${svgShoes("boots", "#e2483d", "#ffd047")}
          ${arms("#1d4e9e", true)}
          <path d="${torsoPath}" fill="#1d4e9e" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <rect x="202" y="362" width="96" height="14" rx="5" fill="#ffd047" stroke="${INK}" stroke-width="3.5"/>
          <polygon points="250,312 256,326 271,328 260,338 263,352 250,344 237,352 240,338 229,328 244,326" fill="#ffd047" stroke="${INK}" stroke-width="3"/>`;

      case "out_tshirt":
      default:
        return `
          ${bareLegs}
          ${whiteSocks}
          ${svgShoes("sneaker", "#ed5546", "#ffc83d")}
          <path d="M${250 - w + 4} 370 H${250 + w - 4} L${250 + w} 404 Q276 410 250 400 Q224 410 ${250 - w} 404 Z" fill="#3a6eb5" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          ${arms("#ffd047", false)}
          <path d="${torsoPath}" fill="#ffd047" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M224 294 Q250 320 276 294" fill="none" stroke="#1f5cb8" stroke-width="8" stroke-linecap="round"/>
          <text x="250" y="352" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="25" fill="#1f5cb8">¡Hola!</text>`;
    }
  }

  function svgChibiHead(skin, p) {
    return `
      <!-- Soft neck shadow -->
      <rect x="231" y="264" width="38" height="36" rx="12" fill="url(#${p}skinD)" stroke="${INK}" stroke-width="4.5"/>
      <!-- Cute Chibi Ears -->
      <ellipse cx="158" cy="198" rx="17" ry="22" fill="url(#${p}skin)" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="160" cy="200" rx="8" ry="11" fill="${skin.shade}" opacity="0.55"/>
      <ellipse cx="342" cy="198" rx="17" ry="22" fill="url(#${p}skin)" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="340" cy="200" rx="8" ry="11" fill="${skin.shade}" opacity="0.55"/>
      <!-- Plump Chibi Head Silhouette -->
      <path d="M250 100 C316 100 342 140 340 198 C338 248 302 272 250 272 C198 272 162 248 160 198 C158 140 184 100 250 100 Z"
            fill="url(#${p}skin)" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
      <!-- Rosy Blush Cheeks -->
      <ellipse cx="188" cy="226" rx="22" ry="13" fill="url(#${p}blush)"/>
      <ellipse cx="312" cy="226" rx="22" ry="13" fill="url(#${p}blush)"/>
      <!-- Cute tiny nose -->
      <path d="M245 216 Q250 223 255 218" fill="none" stroke="${skin.shade}" stroke-width="3.6" stroke-linecap="round"/>`;
  }

  function svgEyes(id, eyeCol, p) {
    function oneOpenEye(cx, cy, lookX = 0, big = false) {
      const rx = big ? 20 : 18, ry = big ? 23 : 21;
      return `
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
        <ellipse cx="${cx + lookX}" cy="${cy + 2}" rx="${rx - 4}" ry="${ry - 4}" fill="url(#${p}iris)"/>
        <ellipse cx="${cx + lookX}" cy="${cy + 3}" rx="${rx - 9}" ry="${ry - 9}" fill="#1a0d07"/>
        <ellipse cx="${cx + lookX}" cy="${cy + 13}" rx="${rx - 8}" ry="5" fill="${eyeCol.glow}" opacity="0.68"/>
        <ellipse cx="${cx - 5 + lookX * 0.5}" cy="${cy - 7}" rx="6.2" ry="7" fill="#fff"/>
        <circle cx="${cx + 6}" cy="${cy + 8}" r="3" fill="#fff"/>
        <path d="M${cx - rx - 2} ${cy - 4} Q${cx} ${cy - ry - 4} ${cx + rx + 2} ${cy - 4}" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>`;
    }

    switch (id) {
      case "eyes_knipoog":
        return `
          ${oneOpenEye(212, 198)}
          <path d="M268 202 Q288 182 308 202" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
          <path d="M196 164 Q212 154 228 164" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M270 162 Q288 150 306 162" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
      case "eyes_stoer":
        return `
          ${oneOpenEye(212, 199, 1)}
          ${oneOpenEye(288, 199, 1)}
          <path d="M192 158 L230 169" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M308 158 L270 169" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>`;
      case "eyes_nieuwsg":
        return `
          ${oneOpenEye(212, 198, 4, true)}
          ${oneOpenEye(288, 198, 4, true)}
          <path d="M194 164 Q212 158 230 166" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M268 154 Q288 140 308 154" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
      case "eyes_superblij":
        return `
          <path d="M194 204 Q212 178 230 204" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
          <path d="M270 204 Q288 178 306 204" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
          <path d="M196 164 Q212 154 228 164" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M272 164 Q288 154 304 164" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
      case "eyes_ster":
        return `
          ${oneOpenEye(212, 198, 0, true)}
          ${oneOpenEye(288, 198, 0, true)}
          <polygon points="212,188 215,196 224,197 217,203 219,211 212,206 205,211 207,203 200,197 209,196" fill="#ffd047" stroke="${INK}" stroke-width="1.5"/>
          <polygon points="288,188 291,196 300,197 293,203 295,211 288,206 281,211 283,203 276,197 285,196" fill="#ffd047" stroke="${INK}" stroke-width="1.5"/>
          <path d="M196 160 Q212 150 228 160" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M272 160 Q288 150 304 160" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
      case "eyes_hartjes":
        return `
          <g fill="#f03e6d" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M212 220 C190 206 190 184 202 184 C208 184 211 188 212 191 C213 188 216 184 222 184 C234 184 234 206 212 220 Z"/>
            <path d="M288 220 C266 206 266 184 278 184 C284 184 287 188 288 191 C289 188 292 184 298 184 C310 184 310 206 288 220 Z"/>
          </g>
          <circle cx="204" cy="194" r="3.5" fill="#fff"/><circle cx="280" cy="194" r="3.5" fill="#fff"/>`;
      case "eyes_vrolijk":
      default:
        return `
          ${oneOpenEye(212, 198)}
          ${oneOpenEye(288, 198)}
          <path d="M196 164 Q212 154 228 164" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M272 164 Q288 154 304 164" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
    }
  }

  function svgMouth(id) {
    switch (id) {
      case "mouth_grijns":
        return `<path d="M224 234 Q250 241 276 234 C272 260 228 260 224 234 Z" fill="#fff" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
                <path d="M228 242 H272" stroke="${INK}" stroke-width="2" opacity="0.4"/>`;
      case "mouth_lach":
        return `<path d="M224 232 Q250 238 276 232 C272 264 228 264 224 232 Z" fill="#992a24" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
                <path d="M235 249 Q250 241 265 249 C260 258 240 258 235 249 Z" fill="#ff96a3"/>`;
      case "mouth_cool":
        return `<path d="M230 242 Q256 248 274 232" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
      case "mouth_verbaasd":
        return `<ellipse cx="250" cy="244" rx="12" ry="15" fill="#992a24" stroke="${INK}" stroke-width="3.8"/>
                <ellipse cx="250" cy="252" rx="7" ry="4.5" fill="#ff96a3"/>`;
      case "mouth_kat":
        return `<path d="M232 238 Q241 250 250 238 Q259 250 268 238" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`;
      case "mouth_glimlach":
      default:
        return `<path d="M228 236 Q250 256 272 236" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
    }
  }

  function svgFaceDetail(id) {
    switch (id) {
      case "fc_sproeten":
        return `<g fill="#b5714c" opacity="0.72">
                  <circle cx="192" cy="222" r="2.8"/><circle cx="204" cy="228" r="2.4"/><circle cx="200" cy="218" r="2"/>
                  <circle cx="308" cy="222" r="2.8"/><circle cx="296" cy="228" r="2.4"/><circle cx="300" cy="218" r="2"/>
                </g>`;
      case "fc_pleister":
        return `<g transform="translate(298 222) rotate(-14)">
                  <rect x="-15" y="-7" width="30" height="14" rx="6" fill="#ffd9aa" stroke="${INK}" stroke-width="2.5"/>
                  <rect x="-6" y="-6" width="12" height="12" fill="#fff" opacity="0.65"/>
                </g>`;
      case "fc_vlag":
        return `<g stroke="${INK}" stroke-width="1.5">
                  <rect x="178" y="220" width="22" height="12" rx="2" fill="#c60b1e"/><rect x="178" y="224" width="22" height="4" fill="#ffc400"/>
                  <rect x="300" y="220" width="22" height="12" rx="2" fill="#c60b1e"/><rect x="300" y="224" width="22" height="4" fill="#ffc400"/>
                </g>`;
      case "fc_ster":
        return `<polygon points="310,214 313,221 321,222 315,227 317,235 310,231 303,235 305,227 299,222 307,221" fill="#ffd047" stroke="${INK}" stroke-width="2"/>`;
      case "fc_snor":
        return `<path d="M250 227 C238 218 220 222 214 234 C228 232 238 238 250 232 C262 238 272 232 286 234 C280 222 262 218 250 227 Z" fill="#3b2217" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
      default: return "";
    }
  }

  function svgHairFront(id, hex) {
    const hi = shadeHex(hex, 42);
    const dk = shadeHex(hex, -28);
    const shine = `<path d="M196 124 Q248 106 296 124" fill="none" stroke="${hi}" stroke-width="9" stroke-linecap="round" opacity="0.52"/>`;
    switch (id) {
      case "hair_krullen":
        return `<g fill="${hex}" stroke="${INK}" stroke-width="4.5">
                  <circle cx="182" cy="128" r="26"/><circle cx="214" cy="106" r="28"/>
                  <circle cx="250" cy="100" r="30"/><circle cx="288" cy="108" r="28"/>
                  <circle cx="318" cy="130" r="25"/>
                </g>
                <g fill="${hi}" opacity="0.45"><circle cx="214" cy="96" r="10"/><circle cx="250" cy="88" r="11"/><circle cx="288" cy="96" r="10"/></g>`;
      case "hair_stekels":
        return `<path d="M158 176 L160 128 L182 138 L194 94 L218 118 L242 78 L262 114 L290 82 L302 122 L328 106 L332 142 L344 176 Q304 138 252 144 Q202 138 158 176 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
                <path d="M226 116 L242 90 L252 114" fill="${hi}" opacity="0.45"/>`;
      case "hair_kuif":
        return `<path d="M158 174 Q158 116 202 96 Q256 66 322 92 Q346 118 342 174 Q320 144 276 142 Q226 142 192 162 Q172 166 158 174 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
                <path d="M202 104 Q256 80 308 102" fill="none" stroke="${hi}" stroke-width="8" stroke-linecap="round" opacity="0.5"/>`;
      case "hair_surfer":
        return `<path d="M154 188 Q158 102 250 96 Q342 102 346 188 Q322 152 288 152 Q262 168 232 148 Q186 154 154 188 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
                <path d="M210 112 Q256 96 312 118" fill="none" stroke="${hi}" stroke-width="8" stroke-linecap="round" opacity="0.48"/>`;
      case "hair_slordig":
        return `<path d="M156 184 Q152 114 210 96 L202 82 L242 92 Q292 78 326 112 Q350 132 342 184 L322 160 L306 168 L286 146 L264 166 L246 144 L222 166 L200 146 L174 168 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
                ${shine}`;
      case "hair_undercut":
        return `<path d="M164 168 Q170 96 250 94 Q330 96 336 168 Q316 140 250 140 Q184 140 164 168 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
                <path d="M196 116 L304 116 M206 128 L294 128" fill="none" stroke="${dk}" stroke-width="3.5" opacity="0.45"/>
                ${shine}`;
      case "hair_boblijn":
        return `<path d="M154 186 Q156 98 250 96 Q344 98 346 186 Q314 148 256 150 Q198 148 154 186 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>${shine}`;
      case "hair_staart":
      case "hair_zijvlecht":
      case "hair_vlechtjes":
      case "hair_knotjes":
        return `<path d="M156 178 Q160 98 250 96 Q340 98 344 178 Q304 140 250 150 Q196 140 156 178 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>${shine}`;
      case "hair_lang":
        return `<path d="M154 196 Q156 96 250 94 Q344 96 346 196 Q314 150 250 154 Q186 150 154 196 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>${shine}`;
      case "hair_dreads":
        return `<g fill="${hex}" stroke="${INK}" stroke-width="4">
                  <rect x="166" y="102" width="22" height="58" rx="11"/><rect x="190" y="94" width="22" height="62" rx="11"/>
                  <rect x="216" y="90" width="22" height="62" rx="11"/><rect x="242" y="90" width="22" height="62" rx="11"/>
                  <rect x="268" y="90" width="22" height="62" rx="11"/><rect x="294" y="96" width="22" height="60" rx="11"/>
                  <rect x="316" y="104" width="22" height="54" rx="11"/>
                </g>`;
      case "hair_kort":
      default:
        return `<path d="M158 180 Q160 98 250 96 Q340 98 342 180 Q320 144 282 142 Q252 158 220 140 Q186 146 158 180 Z" fill="${hex}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
                ${shine}`;
    }
  }

  function svgGlasses(id) {
    switch (id) {
      case "gl_rond":
        return `<g fill="none" stroke="${INK}" stroke-width="5">
                  <circle cx="212" cy="198" r="28" fill="#ffffff" fill-opacity="0.22"/>
                  <circle cx="288" cy="198" r="28" fill="#ffffff" fill-opacity="0.22"/>
                  <path d="M240 198 H260 M158 190 L184 198 M316 198 L342 190"/>
                </g>`;
      case "gl_zon":
        return `<g stroke="${INK}" stroke-width="4.5">
                  <rect x="180" y="178" width="60" height="40" rx="14" fill="#232c3d"/>
                  <rect x="260" y="178" width="60" height="40" rx="14" fill="#232c3d"/>
                  <path d="M240 194 H260 M158 190 L180 192 M320 192 L342 190" fill="none"/>
                  <path d="M194 188 L208 206 M274 188 L288 206" stroke="#fff" stroke-width="3.5" opacity="0.5" stroke-linecap="round"/>
                </g>`;
      case "gl_piloot":
        return `<g stroke="#c4912a" stroke-width="4.5">
                  <path d="M180 180 H240 L236 210 Q210 232 184 210 Z" fill="#4f3621" fill-opacity="0.88"/>
                  <path d="M260 180 H320 L316 210 Q290 232 264 210 Z" fill="#4f3621" fill-opacity="0.88"/>
                  <path d="M240 186 H260 M240 196 H260" fill="none"/>
                  <path d="M194 190 L206 208 M274 190 L286 208" stroke="#ffe49e" stroke-width="3" opacity="0.6" stroke-linecap="round"/>
                </g>`;
      case "gl_duik":
        return `<rect x="168" y="168" width="164" height="62" rx="28" fill="#48c4ff" fill-opacity="0.34" stroke="#ed5546" stroke-width="8"/>
                <rect x="168" y="168" width="164" height="62" rx="28" fill="none" stroke="${INK}" stroke-width="3"/>
                <path d="M234 230 Q250 212 266 230" fill="#ed5546" stroke="${INK}" stroke-width="3"/>
                <path d="M188 184 L204 206" stroke="#fff" stroke-width="5" opacity="0.65" stroke-linecap="round"/>`;
      case "gl_ster":
        return `<g fill="#ffd047" stroke="#e2483d" stroke-width="4" stroke-linejoin="round">
                  <polygon points="212,162 222,184 246,186 228,202 234,226 212,213 190,226 196,202 178,186 202,184"/>
                  <polygon points="288,162 298,184 322,186 304,202 310,226 288,213 266,226 272,202 254,186 278,184"/>
                </g>
                <g fill="#4f6fd6" opacity="0.65">
                  <circle cx="212" cy="196" r="10"/><circle cx="288" cy="196" r="10"/>
                </g>`;
      case "gl_hart":
        return `<g fill="#ff6699" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
                  <path d="M212 224 C178 206 178 176 198 176 C206 176 210 182 212 186 C214 182 218 176 226 176 C246 176 246 206 212 224 Z" fill-opacity="0.72"/>
                  <path d="M288 224 C254 206 254 176 274 176 C282 176 286 182 288 186 C290 182 294 176 302 176 C322 176 322 206 288 224 Z" fill-opacity="0.72"/>
                </g>
                <line x1="238" y1="194" x2="262" y2="194" stroke="${INK}" stroke-width="4"/>`;
      case "gl_masker":
        return `<path d="M162 192 Q204 156 250 182 Q296 156 338 192 Q328 232 286 228 Q250 208 214 228 Q172 232 162 192 Z" fill="#8e4fd6" stroke="#ffd047" stroke-width="5"/>
                <ellipse cx="212" cy="198" rx="18" ry="12" fill="#fff" stroke="${INK}" stroke-width="3"/>
                <ellipse cx="288" cy="198" rx="18" ry="12" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
      case "gl_ooglap":
        return `<line x1="164" y1="164" x2="338" y2="218" stroke="${INK}" stroke-width="4.5"/>
                <ellipse cx="288" cy="198" rx="22" ry="20" fill="#2b211c" stroke="${INK}" stroke-width="4"/>
                <ellipse cx="282" cy="192" rx="6" ry="3.5" fill="#fff" opacity="0.25"/>`;
      default: return "";
    }
  }

  function svgHat(id) {
    switch (id) {
      case "hat_pet":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <path d="M160 132 Q166 68 250 68 Q334 68 340 132 Z" fill="#ed5546"/>
                  <path d="M156 130 Q250 108 364 134 Q346 150 250 138 Z" fill="#c93126"/>
                  <circle cx="250" cy="68" r="8" fill="#ffd047" stroke-width="3"/>
                  <rect x="236" y="92" width="28" height="16" rx="4" fill="#ffc400" stroke-width="2"/>
                </g>`;
      case "hat_pet_achter":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <path d="M138 134 Q180 120 220 136 Q160 144 138 134 Z" fill="#b82c22"/>
                  <path d="M160 132 Q166 68 250 68 Q334 68 340 132 Z" fill="#ed5546"/>
                  <path d="M162 128 Q250 118 338 128" fill="none" stroke="#ffd047" stroke-width="5"/>
                  <circle cx="250" cy="68" r="8" fill="#ffd047" stroke-width="3"/>
                </g>`;
      case "hat_muts":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <circle cx="250" cy="58" r="16" fill="#ffd047"/>
                  <path d="M160 132 Q166 66 250 66 Q334 66 340 132 Z" fill="#f05a37"/>
                  <rect x="156" y="114" width="188" height="28" rx="12" fill="#d43f26"/>
                  <path d="M188 118 V138 M218 118 V138 M250 118 V138 M282 118 V138 M312 118 V138" stroke="#b02e1a" stroke-width="3"/>
                </g>`;
      case "hat_roos":
        return `<g transform="translate(314 114)" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
                  <path d="M-8 10 Q-28 2 -24 22 Q-10 24 -4 14 Z" fill="#2e9e6b"/>
                  <path d="M12 14 Q34 8 28 28 Q14 28 6 16 Z" fill="#2e9e6b"/>
                  <circle cx="-10" cy="-6" r="12" fill="#e02b47"/><circle cx="10" cy="-6" r="12" fill="#e02b47"/>
                  <circle cx="0" cy="8" r="13" fill="#e02b47"/><circle cx="0" cy="-14" r="12" fill="#ed5546"/>
                  <circle cx="0" cy="-2" r="9" fill="#c21d38"/>
                </g>`;
      case "hat_strohoed":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <ellipse cx="250" cy="126" rx="134" ry="22" fill="#f5d578"/>
                  <path d="M182 124 Q188 64 250 64 Q312 64 318 124 Z" fill="#f5d578"/>
                  <rect x="182" y="106" width="136" height="16" rx="4" fill="#ed5546" stroke-width="3"/>
                </g>`;
      case "hat_baret":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <path d="M156 128 Q170 58 268 64 Q352 68 346 124 Q250 112 156 128 Z" fill="#b81f2a"/>
                  <rect x="246" y="54" width="8" height="16" rx="4" fill="${INK}"/>
                </g>`;
      case "hat_fietshelm":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <path d="M152 134 Q162 60 250 60 Q338 60 348 134 Q250 116 152 134 Z" fill="#22a6b3"/>
                  <path d="M198 78 L216 114 M250 68 L250 112 M302 78 L284 114" stroke="#144d5c" stroke-width="8" stroke-linecap="round"/>
                </g>`;
      case "hat_piratenband":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <path d="M156 138 Q166 78 250 78 Q334 78 344 138 Q250 118 156 138 Z" fill="#c92e2e"/>
                  <circle cx="212" cy="106" r="5" fill="#fff" stroke="none"/><circle cx="288" cy="106" r="5" fill="#fff" stroke="none"/>
                  <circle cx="250" cy="96" r="6" fill="#fff" stroke="none"/>
                  <path d="M332 122 L366 110 L358 142 Z" fill="#b02222"/>
                </g>`;
      case "hat_bloemen":
        return `<g stroke="${INK}" stroke-width="2.8">
                  <circle cx="176" cy="128" r="15" fill="#ff7ab6"/><circle cx="176" cy="128" r="5.5" fill="#ffd047"/>
                  <circle cx="212" cy="112" r="16" fill="#ffd047"/><circle cx="212" cy="112" r="6" fill="#ed5546"/>
                  <circle cx="250" cy="106" r="18" fill="#ed5546"/><circle cx="250" cy="106" r="6.5" fill="#ffd047"/>
                  <circle cx="288" cy="112" r="16" fill="#31b277"/><circle cx="288" cy="112" r="6" fill="#fff"/>
                  <circle cx="324" cy="128" r="15" fill="#9a55d9"/><circle cx="324" cy="128" r="5.5" fill="#ffd047"/>
                </g>`;
      case "hat_safari":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <ellipse cx="250" cy="126" rx="130" ry="22" fill="#cfa972"/>
                  <path d="M180 124 Q188 64 250 64 Q312 64 320 124 Z" fill="#d9b784"/>
                  <rect x="180" y="106" width="140" height="14" rx="3" fill="#6b4425" stroke-width="2.5"/>
                  <!-- Goggles resting on hat -->
                  <rect x="196" y="88" width="44" height="24" rx="10" fill="#70b9db" stroke="#4f331c" stroke-width="4"/>
                  <rect x="260" y="88" width="44" height="24" rx="10" fill="#70b9db" stroke="#4f331c" stroke-width="4"/>
                  <line x1="240" y1="100" x2="260" y2="100" stroke="#4f331c" stroke-width="4"/>
                </g>`;
      case "hat_sombrero":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <ellipse cx="250" cy="130" rx="154" ry="28" fill="#ebc04f"/>
                  <path d="M190 126 Q198 46 250 46 Q302 46 310 126 Z" fill="#ebc04f"/>
                  <path d="M116 134 Q250 156 384 134" fill="none" stroke="#ed5546" stroke-width="8" stroke-dasharray="14 10"/>
                  <rect x="194" y="100" width="112" height="16" rx="4" fill="#2e9e6b" stroke-width="3"/>
                  <circle cx="250" cy="108" r="6" fill="#ffd047"/>
                </g>`;
      case "hat_tovenaar":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <ellipse cx="250" cy="128" rx="126" ry="22" fill="#5b3ea8"/>
                  <path d="M186 124 Q202 36 272 22 L308 124 Z" fill="#6b4bc4"/>
                  <rect x="188" y="104" width="120" height="16" fill="#ffd047" stroke-width="3"/>
                  <polygon points="244,58 248,68 258,69 250,75 253,85 244,79 235,85 238,75 230,69 240,68" fill="#ffd047" stroke-width="2"/>
                </g>`;
      case "hat_kroon":
        return `<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
                  <path d="M178 128 L166 58 L212 96 L250 40 L288 96 L334 58 L322 128 Z" fill="#ffd047"/>
                  <circle cx="250" cy="106" r="10" fill="#ed5546" stroke-width="3"/>
                  <circle cx="208" cy="110" r="8" fill="#2a6fd6" stroke-width="3"/>
                  <circle cx="292" cy="110" r="8" fill="#31b277" stroke-width="3"/>
                </g>`;
      default: return "";
    }
  }

  function svgProp(id) {
    switch (id) {
      case "pr_boekje":
        return `<g transform="translate(332 326) rotate(10)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
                  <rect x="0" y="0" width="66" height="82" rx="8" fill="#1f5cb8"/>
                  <rect x="8" y="6" width="50" height="70" rx="4" fill="#2d74de" stroke="none"/>
                  <text x="33" y="42" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="22" fill="#ffd047" stroke="none">ES</text>
                  <path d="M16 56 H50" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
                </g>`;
      case "pr_ijsje":
        return `<g transform="translate(340 314) rotate(12)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
                  <polygon points="8,44 46,44 27,104" fill="#e6ae6e"/>
                  <circle cx="27" cy="34" r="20" fill="#ff82b8"/>
                  <circle cx="27" cy="14" r="14" fill="#fff5cc"/>
                  <circle cx="27" cy="2" r="6" fill="#ed5546"/>
                </g>`;
      case "pr_voetbal":
        return `<g transform="translate(346 374)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
                  <circle cx="0" cy="0" r="34" fill="#fff"/>
                  <polygon points="0,-16 14,-6 9,12 -9,12 -14,-6" fill="${INK}"/>
                  <path d="M0 -16 V-33 M14 -6 L30 -14 M9 12 L20 28 M-9 12 L-20 28 M-14 -6 L-30 -14" stroke-width="3.2"/>
                </g>`;
      case "pr_vlag":
        return `<g transform="translate(332 276) rotate(8)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round">
                  <rect x="0" y="0" width="8" height="142" rx="4" fill="#8f5932"/>
                  <rect x="8" y="6" width="76" height="50" rx="4" fill="#c60b1e"/>
                  <rect x="8" y="20" width="76" height="22" fill="#ffc400" stroke="none"/>
                </g>`;
      case "pr_churros":
        return `<g transform="translate(340 314) rotate(10)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round">
                  <rect x="10" y="6" width="12" height="62" rx="6" fill="#d99643" transform="rotate(-12 16 37)"/>
                  <rect x="26" y="4" width="12" height="64" rx="6" fill="#e6a955" transform="rotate(8 32 36)"/>
                  <polygon points="6,48 48,48 36,96 18,96" fill="#ed5546"/>
                  <path d="M10 66 H44" stroke="#ffd047" stroke-width="5" stroke-linecap="round"/>
                </g>`;
      case "pr_kaart":
        return `<g transform="translate(332 324) rotate(12)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round">
                  <rect x="6" y="8" width="66" height="56" rx="4" fill="#f7e2b5"/>
                  <path d="M18 28 Q32 18 46 34 T62 24" fill="none" stroke="#a66936" stroke-width="3" stroke-dasharray="4 4"/>
                  <circle cx="56" cy="46" r="5" fill="#ed5546" stroke="none"/>
                  <rect x="0" y="4" width="12" height="64" rx="6" fill="#d4aa72"/>
                </g>`;
      case "pr_castagnetten":
        return `<g transform="translate(334 338)" stroke="${INK}" stroke-width="3.5">
                  <ellipse cx="14" cy="22" rx="16" ry="20" fill="#b82424"/>
                  <ellipse cx="38" cy="28" rx="16" ry="20" fill="#d93838"/>
                  <path d="M14 4 Q26 -8 38 10" fill="none" stroke="#ffd047" stroke-width="3"/>
                </g>`;
      case "pr_gitaar":
        return `<g transform="translate(326 268) rotate(22)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
                  <rect x="28" y="0" width="14" height="84" rx="4" fill="#633a20"/>
                  <ellipse cx="35" cy="96" rx="28" ry="34" fill="#e09446"/>
                  <circle cx="35" cy="86" r="10" fill="#3a2010" stroke="none"/>
                  <line x1="32" y1="6" x2="32" y2="112" stroke="#fff" stroke-width="1.5"/>
                  <line x1="38" y1="6" x2="38" y2="112" stroke="#fff" stroke-width="1.5"/>
                </g>`;
      case "pr_skateboard":
        return `<g transform="translate(340 318) rotate(12)" stroke="${INK}" stroke-width="4">
                  <rect x="0" y="0" width="38" height="128" rx="19" fill="#22a6b3"/>
                  <rect x="6" y="16" width="26" height="96" rx="13" fill="#ffd047" stroke="none"/>
                  <circle cx="19" cy="64" r="9" fill="#ed5546" stroke-width="2.5"/>
                </g>`;
      case "pr_micro":
        return `<g transform="translate(332 322) rotate(16)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
                  <rect x="14" y="34" width="14" height="54" rx="5" fill="#2d3a54"/>
                  <circle cx="21" cy="20" r="18" fill="#cbd5e1"/>
                  <path d="M8 20 H34 M12 10 H30 M12 30 H30" stroke="#64748b" stroke-width="2"/>
                </g>`;
      case "pr_verrekijker":
        return `<g transform="translate(336 320) rotate(-14)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round">
                  <rect x="6" y="12" width="18" height="72" rx="6" fill="#d9a336"/>
                  <rect x="4" y="8" width="22" height="14" rx="4" fill="#8f5d1a"/>
                  <rect x="8" y="76" width="14" height="12" rx="3" fill="#4f331c"/>
                </g>`;
      case "pr_trofee":
        return `<g transform="translate(336 318)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
                  <path d="M8 6 H62 L55 48 Q35 66 15 48 Z" fill="#ffd047"/>
                  <path d="M8 14 Q-8 14 -2 32 Q4 38 14 34 M62 14 Q78 14 72 32 Q66 38 56 34" fill="none" stroke="#f0a818" stroke-width="5"/>
                  <rect x="28" y="56" width="14" height="20" fill="#e6a619"/>
                  <rect x="14" y="76" width="42" height="14" rx="4" fill="#8f5932"/>
                </g>`;
      default: return "";
    }
  }

  function svgSidekick(id) {
    /* Alle sidekicks: lokaal vak 110x110, grond op y=104, grote kop, grote ogen, blosjes */
    const eye = (x, y, r = 6.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/><circle cx="${x + r * 0.32}" cy="${y - r * 0.35}" r="${r * 0.38}" fill="#fff" stroke="none"/><circle cx="${x - r * 0.35}" cy="${y + r * 0.4}" r="${r * 0.18}" fill="#fff" stroke="none"/>`;
    const blush = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#ff7f8f" opacity="0.55" stroke="none"/>`;
    const shadow = `<ellipse cx="55" cy="105" rx="40" ry="7" fill="#3a2117" opacity="0.18" stroke="none"/>`;
    const wrap = (inner) => `<g transform="translate(22 362)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${shadow}${inner}</g>`;
    switch (id) {
      case "sk_cactus":
        return wrap(`
          <path d="M26 74 H84 L77 104 H33 Z" fill="#e0704a"/><rect x="22" y="68" width="66" height="12" rx="6" fill="#ee8a5f"/>
          <path d="M30 58 H18 a8 8 0 0 1 -8 -8 V36" fill="none" stroke="${INK}" stroke-width="18"/>
          <path d="M30 58 H18 a8 8 0 0 1 -8 -8 V36" fill="none" stroke="#3fc486" stroke-width="11"/>
          <path d="M80 50 H92 a8 8 0 0 0 8 -8 V28" fill="none" stroke="${INK}" stroke-width="18"/>
          <path d="M80 50 H92 a8 8 0 0 0 8 -8 V28" fill="none" stroke="#3fc486" stroke-width="11"/>
          <rect x="30" y="12" width="50" height="66" rx="25" fill="#3fc486"/>
          <path d="M44 22 V66 M66 22 V66" stroke="#2a9f69" stroke-width="2.5" fill="none" opacity="0.7"/>
          ${eye(44, 44)}${eye(66, 44)}${blush(37, 55)}${blush(73, 55)}
          <path d="M49 54 Q55 61 61 54" fill="none" stroke-width="3"/>
          <g fill="#ff7ab6"><circle cx="55" cy="8" r="6"/><circle cx="47" cy="12" r="6"/><circle cx="63" cy="12" r="6"/><circle cx="50" cy="3" r="5.5"/><circle cx="60" cy="3" r="5.5"/></g>
          <circle cx="55" cy="9" r="4" fill="#ffd047" stroke-width="2.5"/>`);
      case "sk_papegaai":
        return wrap(`
          <path d="M70 70 Q92 84 84 104 Q74 96 66 80 Z" fill="#2a6fd6"/><path d="M62 74 Q78 90 70 104 Q62 94 58 82 Z" fill="#ffd047"/>
          <ellipse cx="50" cy="68" rx="28" ry="32" fill="#ed5546"/>
          <path d="M34 60 Q22 76 38 92 Q50 84 48 66 Z" fill="#2a6fd6"/>
          <circle cx="50" cy="34" r="27" fill="#ed5546"/>
          <path d="M48 8 Q52 -2 60 4 Q54 6 56 12 Z" fill="#ffd047"/>
          <ellipse cx="38" cy="38" rx="12" ry="13" fill="#fff"/><ellipse cx="64" cy="38" rx="12" ry="13" fill="#fff"/>
          ${eye(39, 39, 6)}${eye(63, 39, 6)}
          <path d="M44 46 Q51 40 58 46 Q58 62 51 66 Q44 62 44 46 Z" fill="#ffc531"/>
          <path d="M44 46 Q51 50 58 46" fill="none" stroke-width="2.5"/>
          <path d="M42 100 V106 M58 100 V106" stroke="#f0a818" stroke-width="6"/>`);
      case "sk_gekko":
        return wrap(`
          <path d="M96 84 Q110 70 98 62 Q90 56 94 48" fill="none" stroke="${INK}" stroke-width="15"/>
          <path d="M96 84 Q110 70 98 62 Q90 56 94 48" fill="none" stroke="#52d17c" stroke-width="8"/>
          <ellipse cx="54" cy="82" rx="38" ry="20" fill="#52d17c"/>
          <ellipse cx="54" cy="88" rx="24" ry="11" fill="#d8f7b6" stroke="none"/>
          <path d="M26 98 l-8 6 M82 98 l8 6" stroke="#2fa85a" stroke-width="9"/>
          <circle cx="30" cy="62" r="12" fill="#52d17c"/><circle cx="68" cy="62" r="12" fill="#52d17c"/>
          <ellipse cx="49" cy="56" rx="33" ry="27" fill="#52d17c"/>
          <circle cx="40" cy="70" r="3" fill="#2fa85a" stroke="none"/><circle cx="58" cy="72" r="3" fill="#2fa85a" stroke="none"/>
          <circle cx="32" cy="38" r="12" fill="#fff"/><circle cx="66" cy="38" r="12" fill="#fff"/>
          ${eye(33, 39, 6)}${eye(65, 39, 6)}
          ${blush(28, 62)}${blush(70, 62)}
          <path d="M40 60 Q49 70 58 60" fill="none" stroke-width="3"/>`);
      case "sk_poes":
        return wrap(`
          <path d="M84 96 Q112 98 106 66 Q104 52 94 56" fill="none" stroke="${INK}" stroke-width="17"/>
          <path d="M84 96 Q112 98 106 66 Q104 52 94 56" fill="none" stroke="#ffb35c" stroke-width="10"/>
          <ellipse cx="55" cy="80" rx="31" ry="25" fill="#ffb35c"/>
          <ellipse cx="55" cy="86" rx="17" ry="16" fill="#fff4e0" stroke="none"/>
          <ellipse cx="40" cy="100" rx="11" ry="7" fill="#fff4e0"/><ellipse cx="70" cy="100" rx="11" ry="7" fill="#fff4e0"/>
          <path d="M18 36 L16 2 L46 18 Z" fill="#ffb35c"/><path d="M92 36 L94 2 L64 18 Z" fill="#ffb35c"/>
          <path d="M22 28 L21 11 L36 19 Z" fill="#ff9db5" stroke="none"/><path d="M88 28 L89 11 L74 19 Z" fill="#ff9db5" stroke="none"/>
          <ellipse cx="55" cy="46" rx="40" ry="33" fill="#ffb35c"/>
          <path d="M55 14 V26 M45 16 L47 27 M65 16 L63 27" stroke="#e5892c" stroke-width="3.5" fill="none"/>
          <ellipse cx="55" cy="58" rx="17" ry="12" fill="#fff4e0" stroke="none"/>
          ${eye(37, 44, 8)}${eye(73, 44, 8)}${blush(28, 58)}${blush(82, 58)}
          <path d="M51 52 L59 52 L55 57 Z" fill="#ff7f9a" stroke-width="2.5"/>
          <path d="M55 57 Q49 65 43 60 M55 57 Q61 65 67 60" fill="none" stroke-width="2.8"/>
          <path d="M20 52 L6 48 M20 58 L6 60 M90 52 L104 48 M90 58 L104 60" stroke-width="2.5" fill="none"/>`);
      case "sk_konijn":
        return wrap(`
          <circle cx="92" cy="92" r="11" fill="#fff"/>
          <ellipse cx="55" cy="80" rx="31" ry="25" fill="#f3eee6"/>
          <ellipse cx="55" cy="86" rx="17" ry="16" fill="#fff" stroke="none"/>
          <ellipse cx="40" cy="100" rx="11" ry="7" fill="#fff"/><ellipse cx="70" cy="100" rx="11" ry="7" fill="#fff"/>
          <path d="M26 32 Q14 -4 30 -4 Q46 -2 44 30 Z" fill="#f3eee6"/><path d="M84 32 Q96 -4 80 -4 Q64 -2 66 30 Z" fill="#f3eee6"/>
          <path d="M29 26 Q22 4 31 3 Q40 4 39 26 Z" fill="#ffb3c6" stroke="none"/><path d="M81 26 Q88 4 79 3 Q70 4 71 26 Z" fill="#ffb3c6" stroke="none"/>
          <ellipse cx="55" cy="50" rx="37" ry="31" fill="#f3eee6"/>
          <ellipse cx="55" cy="60" rx="16" ry="11" fill="#fff" stroke="none"/>
          ${eye(39, 46, 8)}${eye(71, 46, 8)}${blush(29, 60)}${blush(81, 60)}
          <path d="M51 55 L59 55 L55 60 Z" fill="#ff7f9a" stroke-width="2.5"/>
          <path d="M55 60 Q50 67 44 62 M55 60 Q60 67 66 62" fill="none" stroke-width="2.8"/>
          <rect x="51" y="65" width="8" height="8" rx="2" fill="#fff" stroke-width="2.5"/>
          <path d="M52 55 L52 54" stroke="none"/>`);
      case "sk_kiko":
        return `<g transform="translate(20 340) scale(0.5)">
                  <ellipse cx="128" cy="252" rx="74" ry="14" fill="#3a2117" opacity="0.2"/>
                  <path d="M168 222 C202 224 226 198 232 162 C236 144 242 150 240 172 C236 218 208 248 164 250 Z" fill="#d9853b" stroke="${INK}" stroke-width="10"/>
                  <path d="M74 238 C70 198 86 158 126 158 C166 158 182 198 178 238 Z" fill="#d9853b" stroke="${INK}" stroke-width="10"/>
                  <ellipse cx="126" cy="212" rx="34" ry="42" fill="#fce4c1"/>
                  <path d="M84 82 C62 34 52 14 70 11 C88 8 106 38 112 72 Z" fill="#d9853b" stroke="${INK}" stroke-width="10"/>
                  <path d="M168 82 C190 34 200 14 182 11 C164 8 146 38 140 72 Z" fill="#d9853b" stroke="${INK}" stroke-width="10"/>
                  <path d="M126 60 C172 60 192 88 190 124 C188 154 166 172 126 172 C86 172 64 154 62 124 C60 88 80 60 126 60 Z" fill="#e69a50" stroke="${INK}" stroke-width="10"/>
                  <ellipse cx="126" cy="138" rx="44" ry="30" fill="#fce4c1"/>
                  <circle cx="99" cy="112" r="14" fill="#22130c"/><circle cx="95" cy="107" r="5" fill="#fff"/>
                  <circle cx="153" cy="112" r="14" fill="#22130c"/><circle cx="149" cy="107" r="5" fill="#fff"/>
                  <ellipse cx="126" cy="128" rx="11" ry="8" fill="#321a10"/>
                  <path d="M83 158 C104 176 148 176 169 158 L128 198 Z" fill="#ed5546" stroke="${INK}" stroke-width="8"/>
                </g>`;
      case "sk_stier":
        return wrap(`
          <path d="M96 78 Q108 80 104 94" fill="none" stroke-width="4"/><circle cx="104" cy="96" r="5" fill="#4f2c1c"/>
          <rect x="26" y="86" width="16" height="18" rx="6" fill="#4f2c1c"/><rect x="68" y="86" width="16" height="18" rx="6" fill="#4f2c1c"/>
          <ellipse cx="55" cy="78" rx="40" ry="22" fill="#8a5538"/>
          <path d="M20 28 Q2 14 12 -2 Q18 14 32 20 Z" fill="#fff4cc"/><path d="M90 28 Q108 14 98 -2 Q92 14 78 20 Z" fill="#fff4cc"/>
          <ellipse cx="22" cy="44" rx="13" ry="9" fill="#8a5538" transform="rotate(-25 22 44)"/><ellipse cx="88" cy="44" rx="13" ry="9" fill="#8a5538" transform="rotate(25 88 44)"/>
          <ellipse cx="22" cy="44" rx="6" ry="4" fill="#ffb3a1" stroke="none" transform="rotate(-25 22 44)"/><ellipse cx="88" cy="44" rx="6" ry="4" fill="#ffb3a1" stroke="none" transform="rotate(25 88 44)"/>
          <ellipse cx="55" cy="46" rx="34" ry="30" fill="#8a5538"/>
          <path d="M44 20 Q55 10 66 20 Q55 26 44 20 Z" fill="#6e422e" stroke="none"/>
          <ellipse cx="55" cy="58" rx="20" ry="14" fill="#ffc9a8"/>
          <circle cx="48" cy="58" r="2.6" fill="${INK}" stroke="none"/><circle cx="62" cy="58" r="2.6" fill="${INK}" stroke="none"/>
          <path d="M50 65 Q55 69 60 65" fill="none" stroke-width="2.5"/>
          ${eye(40, 40)}${eye(70, 40)}${blush(33, 52)}${blush(77, 52)}`);
      case "sk_paard":
        return wrap(`
          <path d="M88 76 Q108 74 102 98 Q94 92 86 88 Z" fill="#5a3320"/>
          <rect x="26" y="86" width="14" height="18" rx="6" fill="#b87646"/><rect x="70" y="86" width="14" height="18" rx="6" fill="#b87646"/>
          <rect x="26" y="98" width="14" height="6" rx="3" fill="#5a3320"/><rect x="70" y="98" width="14" height="6" rx="3" fill="#5a3320"/>
          <ellipse cx="55" cy="78" rx="38" ry="22" fill="#d08a52"/>
          <path d="M26 30 L22 4 Q36 8 42 24 Z" fill="#d08a52"/><path d="M84 30 L88 4 Q74 8 68 24 Z" fill="#d08a52"/>
          <path d="M28 22 L26 10 L36 16 Z" fill="#ffb3a1" stroke="none"/><path d="M82 22 L84 10 L74 16 Z" fill="#ffb3a1" stroke="none"/>
          <path d="M40 14 Q55 -8 70 14 Q76 28 55 24 Q34 28 40 14 Z" fill="#5a3320"/>
          <ellipse cx="55" cy="46" rx="31" ry="30" fill="#d08a52"/>
          <path d="M44 20 Q55 6 66 20 Q60 32 55 30 Q50 32 44 20 Z" fill="#5a3320"/>
          <ellipse cx="55" cy="60" rx="21" ry="15" fill="#f6d2b0"/>
          <circle cx="48" cy="60" r="2.6" fill="${INK}" stroke="none"/><circle cx="62" cy="60" r="2.6" fill="${INK}" stroke="none"/>
          <path d="M50 67 Q55 71 60 67" fill="none" stroke-width="2.5"/>
          ${eye(41, 44)}${eye(69, 44)}${blush(34, 55)}${blush(76, 55)}`);
      case "sk_zonnevogel":
        return wrap(`
          <path d="M44 100 V106 M66 100 V106" stroke="#ed5546" stroke-width="6"/>
          <g fill="#ffd047"><path d="M55 -2 l8 16 h-16 Z"/><path d="M26 6 l16 8 -10 10 Z"/><path d="M84 6 l-16 8 10 10 Z"/><path d="M10 30 l18 2 -6 14 Z"/><path d="M100 30 l-18 2 6 14 Z"/></g>
          <ellipse cx="55" cy="66" rx="38" ry="36" fill="#ff9f1c"/>
          <ellipse cx="55" cy="78" rx="24" ry="20" fill="#ffd9a0" stroke="none"/>
          <path d="M16 64 Q2 80 18 90 Q30 84 28 66 Z" fill="#ffbb3d"/><path d="M94 64 Q108 80 92 90 Q80 84 82 66 Z" fill="#ffbb3d"/>
          <circle cx="55" cy="40" r="28" fill="#ff9f1c"/>
          ${eye(42, 38, 7)}${eye(68, 38, 7)}${blush(34, 50)}${blush(76, 50)}
          <path d="M48 46 Q55 42 62 46 L55 58 Z" fill="#ed5546"/>`);
      default: return "";
    }
  }

  /* Complete SVG Renderer — opts.mode = "full" | "portrait" */
  function renderAvatarSVG(eq = state.equipped, opts = {}) {
    const p = nextUid();
    const skin = byId(SKIN_TONES, eq.skin);
    const eyeCol = byId(EYE_COLORS, eq.eyeColor);
    const hairCol = byId(HAIR_COLORS, eq.hairColor);
    const mode = opts.mode || "full";
    const vb = mode === "portrait" ? "118 48 264 264" : "0 0 500 500";
    const sizeAttr = opts.size ? `width="${opts.size}" height="${opts.size}"` : `width="500" height="500"`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${sizeAttr} role="img" aria-label="Jouw avatar">
      <defs>
        <linearGradient id="${p}skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${skin.light}"/>
          <stop offset="60%" stop-color="${skin.hex}"/>
          <stop offset="100%" stop-color="${skin.shade}"/>
        </linearGradient>
        <linearGradient id="${p}skinD" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${skin.shade}"/>
          <stop offset="100%" stop-color="${skin.hex}"/>
        </linearGradient>
        <radialGradient id="${p}blush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${skin.blush}" stop-opacity="0.58"/>
          <stop offset="100%" stop-color="${skin.blush}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${p}iris" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stop-color="${eyeCol.glow}"/>
          <stop offset="52%" stop-color="${eyeCol.hex}"/>
          <stop offset="100%" stop-color="${eyeCol.deep}"/>
        </radialGradient>
      </defs>
      <g data-layer="bg">${svgBg(eq.bg, p)}</g>
      <ellipse cx="250" cy="466" rx="88" ry="15" fill="#2b1710" opacity="0.22"/>
      <g data-layer="back">${svgBack(eq.back)}</g>
      <g data-layer="hair_back">${svgHairBack(eq.hair, hairCol.hex)}</g>
      <g data-layer="outfit">${svgChibiLegsAndOutfit(eq.outfit, skin, eq.bodyShape, p)}</g>
      <g data-layer="head">${svgChibiHead(skin, p)}</g>
      <g data-layer="face">${svgFaceDetail(eq.face)}</g>
      <g data-layer="eyes">${svgEyes(eq.eyes, eyeCol, p)}</g>
      <g data-layer="mouth">${svgMouth(eq.mouth)}</g>
      <g data-layer="hair_front">${svgHairFront(eq.hair, hairCol.hex)}</g>
      <g data-layer="glasses">${svgGlasses(eq.glasses)}</g>
      <g data-layer="hat">${svgHat(eq.hat)}</g>
      <g data-layer="prop">${svgProp(eq.prop)}</g>
      <g data-layer="sidekick">${svgSidekick(eq.sidekick)}</g>
    </svg>`;
  }

  /* Echte vector-miniaturen voor elk winkelkaartje! */
  function renderItemThumbSVG(catKey, itemId) {
    const p = nextUid();
    const skin = byId(SKIN_TONES, state.equipped.skin);
    const eyeCol = byId(EYE_COLORS, state.equipped.eyeColor);
    const hairCol = byId(HAIR_COLORS, state.equipped.hairColor);
    const baseEq = { ...state.equipped, [catKey]: itemId };

    if (itemId && itemId.endsWith("_geen")) {
      return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="34" fill="#eef4fc" stroke="#b6cceb" stroke-width="5"/><path d="M34 34 L66 66 M66 34 L34 66" stroke="#8da6cb" stroke-width="6" stroke-linecap="round"/></svg>`;
    }
    if (catKey === "bg") {
      return `<svg viewBox="0 0 500 500" aria-hidden="true">${svgBg(itemId, p)}</svg>`;
    }
    if (catKey === "hair") {
      return `<svg viewBox="112 46 276 286" aria-hidden="true">
        <defs><linearGradient id="${p}skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skin.light}"/><stop offset="100%" stop-color="${skin.shade}"/></linearGradient>
        <linearGradient id="${p}skinD" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skin.shade}"/><stop offset="100%" stop-color="${skin.hex}"/></linearGradient>
        <radialGradient id="${p}blush" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${skin.blush}" stop-opacity="0.45"/><stop offset="100%" stop-color="${skin.blush}" stop-opacity="0"/></radialGradient></defs>
        ${svgHairBack(itemId, hairCol.hex)}${svgChibiHead(skin, p)}${svgHairFront(itemId, hairCol.hex)}</svg>`;
    }
    if (catKey === "outfit") {
      return `<svg viewBox="136 278 228 202" aria-hidden="true">
        <defs><linearGradient id="${p}skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skin.light}"/><stop offset="100%" stop-color="${skin.shade}"/></linearGradient></defs>
        ${svgChibiLegsAndOutfit(itemId, skin, state.equipped.bodyShape, p)}</svg>`;
    }
    if (catKey === "hat") {
      return `<svg viewBox="90 20 320 180" aria-hidden="true">${svgHat(itemId)}</svg>`;
    }
    if (catKey === "glasses") {
      return `<svg viewBox="150 135 200 130" aria-hidden="true">${svgGlasses(itemId)}</svg>`;
    }
    if (catKey === "eyes" || catKey === "mouth" || catKey === "face") {
      return `<svg viewBox="146 112 208 176" aria-hidden="true">
        <defs><linearGradient id="${p}skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skin.light}"/><stop offset="100%" stop-color="${skin.shade}"/></linearGradient>
        <linearGradient id="${p}skinD" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skin.shade}"/><stop offset="100%" stop-color="${skin.hex}"/></linearGradient>
        <radialGradient id="${p}blush" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${skin.blush}" stop-opacity="0.5"/><stop offset="100%" stop-color="${skin.blush}" stop-opacity="0"/></radialGradient>
        <radialGradient id="${p}iris" cx="50%" cy="42%" r="60%"><stop offset="0%" stop-color="${eyeCol.glow}"/><stop offset="52%" stop-color="${eyeCol.hex}"/><stop offset="100%" stop-color="${eyeCol.deep}"/></radialGradient></defs>
        ${svgChibiHead(skin, p)}${svgFaceDetail(baseEq.face)}${svgEyes(baseEq.eyes, eyeCol, p)}${svgMouth(baseEq.mouth)}</svg>`;
    }
    if (catKey === "back") {
      return `<svg viewBox="90 120 320 340" aria-hidden="true">${svgBack(itemId)}</svg>`;
    }
    if (catKey === "prop") {
      return `<svg viewBox="298 260 144 166" aria-hidden="true">${svgProp(itemId)}</svg>`;
    }
    if (catKey === "sidekick") {
      return `<svg viewBox="4 328 148 156" aria-hidden="true">${svgSidekick(itemId)}</svg>`;
    }
    return renderAvatarSVG(baseEq, { mode: "portrait", size: 96 });
  }

  /* ── 8. Feestelijke feedback ── */
  function ensureToastStack() {
    if (toastStackEl) return toastStackEl;
    toastStackEl = document.createElement("div");
    toastStackEl.className = "sa-toast-stack";
    document.body.appendChild(toastStackEl);
    return toastStackEl;
  }

  function showToast(emoji, title, subtitle, kind = "") {
    const stack = ensureToastStack();
    const el = document.createElement("div");
    el.className = `sa-toast ${kind}`;
    el.innerHTML = `<span class="ico">${emoji}</span><div><b>${title}</b><small>${subtitle}</small></div>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity .25s, transform .25s";
      el.style.opacity = "0";
      el.style.transform = "translateX(20px)";
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function shootConfetti(count = 70) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.className = "sa-confetti";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const colors = ["#ed5546", "#ffd047", "#31b277", "#1f5cb8", "#ff7ab6"];
    let parts = Array.from({ length: count }, () => ({
      x: canvas.width / 2, y: canvas.height * 0.42,
      vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 14 - 4,
      r: Math.random() * Math.PI, c: colors[Math.floor(Math.random() * colors.length)]
    }));
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts = parts.filter(p => p.y < canvas.height + 20);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.36; p.vx *= 0.98; p.r += 0.18;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-5, -3, 10, 6); ctx.restore();
      }
      if (parts.length) requestAnimationFrame(tick); else canvas.remove();
    }
    requestAnimationFrame(tick);
  }

  /* ── 9. Progressie, XP, Sterren & Badges ── */
  function registerPracticeDay() {
    const today = new Date().toISOString().slice(0, 10);
    if (!state.practiceDays.includes(today)) {
      state.practiceDays.push(today);
      if (state.practiceDays.length >= 3) unlockBadge("trouwe_oefenaar");
    }
  }

  function unlockBadge(badgeId) {
    if (state.badges.includes(badgeId)) return false;
    const badge = BADGES.find(b => b.id === badgeId);
    if (!badge) return false;
    state.badges.push(badgeId);
    state.coins += BADGE_BONUS;
    saveState();
    showToast(badge.emoji, `Badge: ${badge.name}`, "Nieuwe badge verdiend!", "badge");
    shootConfetti(90);
    if (backdropEl) renderModalContent();
    return true;
  }

  function awardPoints(opts = {}) {
    const { xp = 0, coins = 0, isCorrect = false, isListen = false, topic = "", isPerfect = false, isRetryCorrect = false, completedRound = false } = opts;
    const oldLvl = getLevelInfo().level;
    state.xp = Math.max(0, state.xp + xp);
    state.coins = Math.max(0, state.coins + coins);
    registerPracticeDay();
    if (isCorrect) {
      state.totalCorrect++;
      state.streak++;
      if (isListen) state.listenStreak++;
    } else if (opts.isCorrect === false) {
      state.streak = 0;
      if (isListen) state.listenStreak = 0;
    }
    if (isRetryCorrect) unlockBadge("herhaling_loont");
    if (state.streak >= 10) unlockBadge("vliegende_start");
    if (state.listenStreak >= 5) unlockBadge("scherpe_oren");
    if (state.totalCorrect >= 50) unlockBadge("super_woordenschat");
    if (completedRound || isPerfect) unlockBadge("hola");
    if (isPerfect) {
      unlockBadge("ole_100");
      if (/^#les/.test(topic)) unlockBadge("kleur_cijfer");
    }
    const newInfo = getLevelInfo();
    saveState();
    if (newInfo.level > oldLvl) {
      showToast(newInfo.emoji, `Level ${newInfo.level}: ${newInfo.title}!`, "Nieuwe items ontgrendeld!", "level");
      shootConfetti(140);
    }
    if (backdropEl) renderModalContent();
    return getPublicState();
  }

  /* ── 10. Winkel / Uitrusten ── */
  function selectOrBuyItem(catKey, item) {
    if (state.owned.includes(item.id)) {
      state.equipped[catKey] = item.id;
      saveState();
      renderModalContent();
      return;
    }
    showPreview(catKey, item);
  }

  function closePreview() {
    const el = backdropEl && backdropEl.querySelector(".sa-confirm");
    if (el) el.remove();
    return !!el;
  }

  function showPreview(catKey, item) {
    closePreview();
    const locked = getLevelInfo().level < item.level;
    const short = item.price - state.coins;
    const hint = locked ? `🔒 Vrij vanaf level ${item.level}. Blijf oefenen!`
      : short > 0 ? `Nog ${short} ${short === 1 ? "ster" : "sterren"} sparen.`
      : `Je hebt ⭐ ${state.coins}. Daarna nog ⭐ ${-short}.`;
    const el = document.createElement("div");
    el.className = "sa-confirm";
    el.innerHTML = `<div class="sa-confirm-card">
      <b>${item.name}</b><small lang="es">${item.es}</small>
      <div class="sa-stage">${renderAvatarSVG({ ...state.equipped, [catKey]: item.id })}</div>
      <p>${hint}</p>
      <div class="sa-preview-actions">
        <button type="button" class="sa-btn" data-no>${locked || short > 0 ? "Terug" : "Niet nu"}</button>
        ${locked || short > 0 ? "" : `<button type="button" class="sa-btn blad" data-yes>Koop voor ⭐ ${item.price}</button>`}
      </div>
    </div>`;
    backdropEl.appendChild(el);
    el.onclick = e => { if (e.target === el) closePreview(); };
    el.querySelector("[data-no]").onclick = closePreview;
    const yes = el.querySelector("[data-yes]");
    if (yes) yes.onclick = () => buyItem(catKey, item);
    (yes || el.querySelector("[data-no]")).focus();
  }

  function buyItem(catKey, item) {
    if (state.owned.includes(item.id) || state.coins < item.price || getLevelInfo().level < item.level) return;
    closePreview();
    state.coins -= item.price;
    state.owned.push(item.id);
    state.equipped[catKey] = item.id;
    saveState();
    showToast("🎁", `${item.name} gekocht!`, "Meteen aangetrokken.", "badge");
    shootConfetti(55);
    renderModalContent();
  }

  function affordableItems(max = 12) {
    const level = getLevelInfo().level;
    const perCat = CATEGORIES.filter(c => CATALOG[c.key]).map(c => CATALOG[c.key]
      .filter(i => !state.owned.includes(i.id) && level >= i.level && state.coins >= i.price)
      .map(i => ({ ...i, cat: c.key })));
    const out = [];
    for (let r = 0; out.length < max && perCat.some(l => l[r]); r++)
      perCat.forEach(l => { if (l[r] && out.length < max) out.push(l[r]); });
    return out;
  }

  function randomizeAvatar() {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    state.equipped.skin = pick(SKIN_TONES).id;
    state.equipped.bodyShape = pick(BODY_SHAPES).id;
    state.equipped.eyeColor = pick(EYE_COLORS).id;
    state.equipped.hairColor = pick(HAIR_COLORS).id;
    CATEGORIES.forEach(c => {
      if (c.key === "body") return;
      const ownedInCat = (CATALOG[c.key] || []).filter(i => state.owned.includes(i.id));
      if (ownedInCat.length) state.equipped[c.key] = pick(ownedInCat).id;
    });
    saveState();
    renderModalContent();
  }

  /* ── 11. Header Widget & Home Showcase ── */
  function mountWidget(selector) {
    mountedSelector = selector;
    refreshWidget();
  }

  function refreshWidget() {
    if (!mountedSelector) return;
    const host = typeof mountedSelector === "string" ? document.querySelector(mountedSelector) : mountedSelector;
    if (!host) return;
    const info = getLevelInfo();
    host.innerHTML = `
      <button type="button" class="sa-widget" aria-label="Open Avatar en Badges Studio">
        <span class="sa-widget-avatar">${renderAvatarSVG(state.equipped, { mode: "portrait", size: 64 })}</span>
        <span class="sa-widget-info">
          <span class="sa-widget-top">
            <span class="sa-widget-lvl">Lvl ${info.level}</span>
            <span class="sa-widget-coins">⭐ ${state.coins}</span>
          </span>
          <span class="sa-widget-xpbar" title="${state.xp} XP">
            <i style="width:${info.pct}%"></i>
          </span>
        </span>
      </button>`;
    host.querySelector(".sa-widget").onclick = () => openStudioModal("studio");
  }

  function mountShowcase(selector) {
    showcaseSelector = selector;
    refreshShowcase();
  }

  function refreshShowcase() {
    if (!showcaseSelector) return;
    const host = typeof showcaseSelector === "string" ? document.querySelector(showcaseSelector) : showcaseSelector;
    if (!host) return;
    const info = getLevelInfo();
    const buyCount = affordableItems(99).length;
    host.innerHTML = `
      <div class="sa-showcase" role="region" aria-label="Jouw avatar">
        <div class="sa-showcase-stage">${renderAvatarSVG(state.equipped, { mode: "full", size: 220 })}</div>
        <div class="sa-showcase-body">
          <span class="sa-showcase-kicker">Jouw avatar · <em>Crea tu personaje</em></span>
          <h3>${info.emoji} Level ${info.level}: ${info.title}</h3>
          <p class="sa-showcase-meta">⭐ <b>${state.coins}</b> sterren · ⚡ <b>${state.xp}</b> XP · 🏆 <b>${state.badges.length}/${BADGES.length}</b> badges</p>
          <div class="sa-xp-track"><i style="width:${info.pct}%"></i></div>
          <div class="sa-showcase-actions">
            <button type="button" class="sa-btn zon" id="sa-open-shop">🛍️ Winkel &amp; Studio${buyCount ? ` (${buyCount})` : ""}</button>
            <button type="button" class="sa-btn" id="sa-open-badges">🏆 Badges</button>
          </div>
        </div>
      </div>`;
    host.querySelector("#sa-open-shop").onclick = () => openStudioModal("studio");
    host.querySelector("#sa-open-badges").onclick = () => openStudioModal("badges");
  }

  /* ── 12. Studio Modal ── */
  function openStudioModal(mode) {
    if (mode === "studio" || mode === "badges") activeModeTab = mode;
    if (backdropEl) { renderModalContent(); return; }
    backdropEl = document.createElement("div");
    backdropEl.className = "sa-backdrop";
    backdropEl.setAttribute("role", "dialog");
    backdropEl.setAttribute("aria-modal", "true");
    backdropEl.setAttribute("aria-label", "Avatar Winkel en Studio");
    backdropEl.addEventListener("click", e => { if (e.target === backdropEl) closeStudioModal(); });
    document.body.appendChild(backdropEl);
    if (activeCat === "nu" && !affordableItems(1).length) activeCat = "hair";
    renderModalContent();
    document.addEventListener("keydown", onEsc);
  }

  function closeStudioModal() {
    if (!backdropEl) return;
    backdropEl.remove();
    backdropEl = null;
    document.removeEventListener("keydown", onEsc);
  }

  function onEsc(e) {
    if (e.key === "Escape" && !closePreview()) closeStudioModal();
  }

  function renderSubOptions() {
    if (activeCat === "body") {
      return `
        <div class="sa-subrow">
          <span class="sa-subrow-label">Huidskleur</span>
          <div class="sa-swatches">
            ${SKIN_TONES.map(t => `<button type="button" class="sa-swatch" style="background:${t.hex}" title="${t.name}" data-skin="${t.id}" aria-pressed="${state.equipped.skin === t.id}"></button>`).join("")}
          </div>
        </div>
        <div class="sa-subrow">
          <span class="sa-subrow-label">Bouw</span>
          ${BODY_SHAPES.map(b => `<button type="button" class="sa-chip" data-bodyshape="${b.id}" aria-pressed="${state.equipped.bodyShape === b.id}">${b.name}</button>`).join("")}
        </div>`;
    }
    if (activeCat === "eyes") {
      return `<div class="sa-subrow">
        <span class="sa-subrow-label">Oogkleur</span>
        <div class="sa-swatches">
          ${EYE_COLORS.map(c => `<button type="button" class="sa-swatch" style="background:${c.hex}" title="${c.name}" data-eyecolor="${c.id}" aria-pressed="${state.equipped.eyeColor === c.id}"></button>`).join("")}
        </div>
      </div>`;
    }
    if (activeCat === "hair") {
      return `<div class="sa-subrow">
        <span class="sa-subrow-label">Haarkleur</span>
        <div class="sa-swatches">
          ${HAIR_COLORS.map(c => `<button type="button" class="sa-swatch" style="background:${c.hex}" title="${c.name}" data-haircolor="${c.id}" aria-pressed="${state.equipped.hairColor === c.id}"></button>`).join("")}
        </div>
      </div>`;
    }
    return "";
  }

  function renderModalContent() {
    if (!backdropEl) return;
    const info = getLevelInfo();
    const shopScroll = backdropEl.querySelector(".sa-items-wrap")?.scrollTop || 0;
    const xpText = info.next ? `${state.xp} / ${info.next.xp} XP` : `${state.xp} XP (MAX!)`;
    const list = activeCat === "nu" ? affordableItems(18) : (CATALOG[activeCat] || []);

    const studioHTML = `
      <div class="sa-body">
        <div class="sa-preview-col">
          <div class="sa-stage" id="sa-stage">${renderAvatarSVG(state.equipped, { mode: "full" })}</div>
          <div class="sa-rank-card">
            <b>${info.emoji} Level ${info.level} · ${info.title}</b>
            <small>${xpText}</small>
            <div class="sa-xp-track"><i style="width:${info.pct}%"></i></div>
          </div>
          <div class="sa-preview-actions">
            <button type="button" class="sa-btn zon" id="sa-random">🎲 Verrassing</button>
            <button type="button" class="sa-btn blad" id="sa-export">📸 Download</button>
          </div>
        </div>
        <div class="sa-shop-col">
          <div class="sa-cats">
            <button type="button" class="sa-cat" data-cat="nu" aria-pressed="${activeCat === "nu"}">🎁 Nu te koop (${affordableItems(99).length})</button>
            ${CATEGORIES.map(c => `<button type="button" class="sa-cat" data-cat="${c.key}" aria-pressed="${activeCat === c.key}">${c.icon} ${c.label}</button>`).join("")}
          </div>
          ${renderSubOptions()}
          <div class="sa-items-wrap">
            ${activeCat === "body"
              ? `<div class="sa-body-preview-note">Kies hierboven jouw huidskleur en lichaamsbouw. Alle kapsels, kleding, brillen, hoeden en accessoires passen automatisch!</div>`
              : `<div class="sa-items">
                  ${activeCat === "nu" && !list.length ? `<p class="sa-empty">Nog niets nieuws binnen je budget. Oefen verder, verdien sterren en koop nieuwe items!</p>` : ""}
                  ${list.map(item => {
                    const cat = item.cat || activeCat;
                    const owned = state.owned.includes(item.id);
                    const equipped = state.equipped[cat] === item.id;
                    const levelOk = info.level >= item.level;
                    const cls = equipped ? "selected" : (!owned && !levelOk ? "locked-level" : "");
                    let tag = "";
                    if (equipped) tag = `<span class="sa-item-badge equipped">✓ Aan</span>`;
                    else if (owned) tag = `<span class="sa-item-badge owned">✓ Vrij</span>`;
                    else if (!levelOk) tag = `<span class="sa-item-badge lvl">🔒 Lvl ${item.level}</span>`;
                    else tag = `<span class="sa-item-badge price">⭐ ${item.price}</span>`;
                    return `<button type="button" class="sa-item ${cls}" data-item="${item.id}" data-incat="${cat}">
                      <span class="sa-item-thumb ${cat === "bg" ? "is-bg" : ""}">${renderItemThumbSVG(cat, item.id)}</span>
                      <span class="sa-item-name">${item.name}</span>
                      <span class="sa-item-es" lang="es">${item.es}</span>
                      ${tag}
                    </button>`;
                  }).join("")}
                </div>`}
          </div>
        </div>
      </div>`;

    const badgesHTML = `
      <div class="sa-body badges-view">
        <div>
          <div class="sa-levels-strip">
            ${LEVELS.map(l => `
              <div class="sa-lvl-step ${info.level >= l.level ? "reached" : ""}">
                <b>${l.emoji} Lvl ${l.level}</b>
                <div>${l.title}</div>
                <small>${l.xp} XP</small>
              </div>`).join("")}
          </div>
          <div class="sa-badges-grid">
            ${BADGES.map(b => {
              const earned = state.badges.includes(b.id);
              return `<div class="sa-badge-card ${earned ? "earned" : "locked"}">
                <span class="sa-badge-emoji">${b.emoji}</span>
                <b>${b.name}</b>
                <small>${b.desc}</small>
                <span class="sa-badge-tag">${earned ? "✓ Behaald" : "Nog te verdienen"}</span>
              </div>`;
            }).join("")}
          </div>
        </div>
      </div>`;

    backdropEl.innerHTML = `
      <div class="sa-modal">
        <div class="sa-modal-head">
          <img class="sa-head-kiko" src="kiko.svg?v=3" alt="">
          <div class="sa-head-titles">
            <div class="sa-modal-title">Avatar Winkel &amp; Studio</div>
            <div class="sa-modal-sub">Kies &amp; koop met je sterren · ¡Compra, viste y colecciona!</div>
          </div>
          <span class="sa-pill">⚡ ${state.xp} XP</span>
          <span class="sa-pill coins">⭐ ${state.coins}</span>
          <button type="button" class="sa-close" id="sa-close" aria-label="Sluiten">×</button>
        </div>
        <div class="sa-mode-tabs" role="tablist">
          <button type="button" class="sa-mode-tab" role="tab" data-mode="studio" aria-selected="${activeModeTab === "studio"}">🛍️ Winkel &amp; Studio</button>
          <button type="button" class="sa-mode-tab" role="tab" data-mode="badges" aria-selected="${activeModeTab === "badges"}">🏆 Badges (${state.badges.length}/${BADGES.length})</button>
        </div>
        ${activeModeTab === "studio" ? studioHTML : badgesHTML}
      </div>`;

    const wrap = backdropEl.querySelector(".sa-items-wrap");
    if (wrap) wrap.scrollTop = shopScroll;

    backdropEl.querySelector("#sa-close").onclick = closeStudioModal;
    backdropEl.querySelectorAll("[data-mode]").forEach(b => { b.onclick = () => { activeModeTab = b.dataset.mode; renderModalContent(); }; });
    const randBtn = backdropEl.querySelector("#sa-random");
    if (randBtn) randBtn.onclick = randomizeAvatar;
    const expBtn = backdropEl.querySelector("#sa-export");
    if (expBtn) expBtn.onclick = exportAvatarPNG;
    backdropEl.querySelectorAll("[data-cat]").forEach(b => { b.onclick = () => { activeCat = b.dataset.cat; renderModalContent(); }; });
    backdropEl.querySelectorAll("[data-skin]").forEach(b => { b.onclick = () => { state.equipped.skin = b.dataset.skin; saveState(); renderModalContent(); }; });
    backdropEl.querySelectorAll("[data-bodyshape]").forEach(b => { b.onclick = () => { state.equipped.bodyShape = b.dataset.bodyshape; saveState(); renderModalContent(); }; });
    backdropEl.querySelectorAll("[data-eyecolor]").forEach(b => { b.onclick = () => { state.equipped.eyeColor = b.dataset.eyecolor; saveState(); renderModalContent(); }; });
    backdropEl.querySelectorAll("[data-haircolor]").forEach(b => { b.onclick = () => { state.equipped.hairColor = b.dataset.haircolor; saveState(); renderModalContent(); }; });
    backdropEl.querySelectorAll("[data-item]").forEach(b => {
      b.onclick = () => {
        const item = (CATALOG[b.dataset.incat] || []).find(i => i.id === b.dataset.item);
        if (item) selectOrBuyItem(b.dataset.incat, item);
      };
    });
  }

  /* ── 13. Exporteer avatar als 500×500 PNG ── */
  function exportAvatarPNG() {
    const svgString = renderAvatarSVG(state.equipped, { mode: "full", size: 500 });
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 500; canvas.height = 500;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, 500, 500);
      URL.revokeObjectURL(url);
      canvas.toBlob(pngBlob => {
        if (!pngBlob) return;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(pngBlob);
        a.download = `spaanse-avatar-${cfg.userId || "mijn"}.png`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        showToast("📸", "Opgeslagen!", "Je avatar staat klaar als 500×500 PNG.");
      }, "image/png");
    };
    img.src = url;
  }

  function resetProgress() {
    state = createDefaultState();
    saveState();
    if (backdropEl) renderModalContent();
    showToast("🔄", "Opnieuw begonnen", "Voortgang en sterren zijn gereset.");
  }

  global.SpaansAvatar = {
    init(options = {}) {
      cfg = { ...cfg, ...options };
      state = loadState();
      if (cfg.demoMode && state.coins < 50) state.coins = 250;
      saveState();
      return getPublicState();
    },
    mountWidget,
    mountShowcase,
    openStudioModal,
    closeStudioModal,
    awardPoints,
    unlockBadge,
    exportAvatarPNG,
    getState: getPublicState,
    renderSVG: renderAvatarSVG,
    renderItemThumbSVG,
    CATALOG,
    CATEGORIES,
    reset: resetProgress
  };
})(window);
