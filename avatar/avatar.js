/* =========================================================
   SpaansAvatar — Modulaire Avatar & Gamification Engine
   Pure vanilla ES6+, 500×500 SVG + optionele PNG-overlays
   AVG/GDPR-proof: alleen anonieme code in localStorage
   ========================================================= */
(function (global) {
  "use strict";

  const STORAGE_PREFIX = "spaanse_gami_v1_";
  const DEFAULT_USER = "ANON";

  /* ── 1. Levels (6 rangen) ── */
  const LEVELS = [
    { level: 1, xp: 0,    title: "Hola-Starter",      es: "¡Hola!",     emoji: "👋" },
    { level: 2, xp: 100,  title: "Woorden-Ontdekker", es: "Explorador", emoji: "🧭" },
    { level: 3, xp: 250,  title: "Reiziger",          es: "Viajero",    emoji: "🎒" },
    { level: 4, xp: 450,  title: "Fiesta-Vriend",     es: "Amigo",      emoji: "🎉" },
    { level: 5, xp: 700,  title: "Taal-Avonturier",   es: "Aventurero", emoji: "🚀" },
    { level: 6, xp: 1000, title: "¡Campeón!",         es: "Campeón",    emoji: "👑" }
  ];

  /* ── 2. Badges (badges geven geen extra sterren) ── */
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
    { id: "s1", hex: "#ffe0c2", shade: "#f0be93", name: "Lichte tint" },
    { id: "s2", hex: "#f5cfa0", shade: "#dda973", name: "Warm licht" },
    { id: "s3", hex: "#e6b482", shade: "#c88d58", name: "Zonnig" },
    { id: "s4", hex: "#c98e5c", shade: "#a56b3d", name: "Karamel" },
    { id: "s5", hex: "#9c663d", shade: "#7b4a26", name: "Warm bruin" },
    { id: "s6", hex: "#6f4528", shade: "#52301a", name: "Diep bruin" }
  ];

  const EYE_COLORS = [
    { id: "bruin",  hex: "#4a2f1d", name: "Bruin" },
    { id: "blauw",  hex: "#2563eb", name: "Blauw" },
    { id: "groen",  hex: "#2e9e6b", name: "Groen" },
    { id: "amber",  hex: "#b4690e", name: "Amber" },
    { id: "paars",  hex: "#7c3aed", name: "Fantasie paars" }
  ];

  const HAIR_COLORS = [
    { id: "zwart",    hex: "#1f2430", name: "Zwart" },
    { id: "donker",   hex: "#4b2e1e", name: "Donkerbruin" },
    { id: "kastanje", hex: "#7d4427", name: "Kastanje" },
    { id: "blond",    hex: "#e3b34c", name: "Blond" },
    { id: "rossig",   hex: "#c9532b", name: "Rossig" },
    { id: "zilver",   hex: "#9aa5b4", name: "Zilver" },
    { id: "turkoois", hex: "#14b8a6", name: "Fantasie turkoois" },
    { id: "roze",     hex: "#ec4899", name: "Fantasie roze" }
  ];

  const BODY_SHAPES = [
    { id: "classic", name: "Rond" },
    { id: "sporty",  name: "Sportief" }
  ];

  /* ── 4. Catalogus per laag (vaste z-index volgorde) ── */
  const CATEGORIES = [
    { key: "bg",       label: "Achtergrond",  icon: "🌄" },
    { key: "body",     label: "Karakter",     icon: "😊" },
    { key: "eyes",     label: "Ogen",         icon: "👀" },
    { key: "mouth",    label: "Mond",         icon: "😄" },
    { key: "hair",     label: "Haar",         icon: "💇" },
    { key: "outfit",   label: "Outfit",       icon: "👕" },
    { key: "back",     label: "Rug",          icon: "🎒" },
    { key: "glasses",  label: "Bril",         icon: "🕶️" },
    { key: "hat",      label: "Hoofddeksel",  icon: "👒" },
    { key: "prop",     label: "Hand-item",    icon: "🎸" },
    { key: "sidekick", label: "Mascotte",     icon: "🦜" }
  ];

  const CATALOG = {
    bg: [
      { id: "bg_strand",   name: "Zonnig strand",    es: "La playa",       icon: "🏖️", price: 0,   level: 1 },
      { id: "bg_plein",    name: "Spaans plein",     es: "La plaza",       icon: "🏛️", price: 0,   level: 1 },
      { id: "bg_woestijn", name: "Woestijn",         es: "El desierto",    icon: "🌵", price: 10,  level: 2 },
      { id: "bg_stadion",  name: "Stadion",          es: "El estadio",     icon: "🏟️", price: 10,  level: 2 },
      { id: "bg_fiesta",   name: "Fiesta-patroon",   es: "¡Fiesta!",       icon: "🎊", price: 10,  level: 3 },
      { id: "bg_pueblo",   name: "Bergdorp",         es: "Pueblo blanco",  icon: "🏔️", price: 10, level: 4 }
    ],
    back: [
      { id: "back_geen",    name: "Geen",            es: "Nada",           icon: "✖️", price: 0,  level: 1 },
      { id: "back_rugzak",  name: "Rugzak",          es: "Mochila",        icon: "🎒", price: 10, level: 1 },
      { id: "back_gitaar",  name: "Gitaar op rug",   es: "Guitarra",       icon: "🎸", price: 10, level: 2 },
      { id: "back_cape",    name: "Heldencape",      es: "Capa",           icon: "🦸", price: 10, level: 4 }
    ],
    eyes: [
      { id: "eyes_vrolijk",    name: "Vrolijk",      es: "Alegre",         icon: "😊", price: 0,  level: 1 },
      { id: "eyes_knipoog",    name: "Knipoog",      es: "Guiño",          icon: "😉", price: 0,  level: 1 },
      { id: "eyes_nieuwsg",    name: "Nieuwsgierig", es: "Curioso",        icon: "🧐", price: 10, level: 1 },
      { id: "eyes_trots",      name: "Trots",        es: "Orgulloso",      icon: "😎", price: 10, level: 2 },
      { id: "eyes_superblij",  name: "Superblij",    es: "¡Feliz!",        icon: "🤩", price: 10, level: 3 }
    ],
    mouth: [
      { id: "mouth_glimlach",  name: "Glimlach",     es: "Sonrisa",        icon: "🙂", price: 0,  level: 1 },
      { id: "mouth_grijns",    name: "Brede grijns", es: "¡Muy bien!",     icon: "😁", price: 0,  level: 1 },
      { id: "mouth_lach",      name: "Schaterlach",  es: "Risa",           icon: "😄", price: 10, level: 1 },
      { id: "mouth_verbaasd",  name: "Verbaasd",     es: "¡Olé!",          icon: "😮", price: 10, level: 2 }
    ],
    outfit: [
      { id: "out_tshirt",      name: "T-shirt",        es: "Camiseta",     icon: "👕", price: 0,   level: 1 },
      { id: "out_sport",       name: "Sporttrui",      es: "Deporte",      icon: "🏃", price: 10,  level: 1 },
      { id: "out_reiziger",    name: "Reiziger",       es: "Viajero",      icon: "🧥", price: 10,  level: 2 },
      { id: "out_voetbal",     name: "Voetbaltenue",   es: "Fútbol",       icon: "⚽", price: 10,  level: 2 },
      { id: "out_kok",         name: "Koksschort",     es: "Cocinero",     icon: "👨‍🍳", price: 10,  level: 3 },
      { id: "out_flamenco",    name: "Flamenco-stijl", es: "Flamenco",     icon: "💃", price: 10,  level: 4 },
      { id: "out_ontdekker",   name: "Ontdekker",      es: "Explorador",   icon: "🧭", price: 10, level: 5 }
    ],
    hair: [
      { id: "hair_kort",       name: "Kort & vrolijk", es: "Corto",        icon: "👦", price: 0,  level: 1 },
      { id: "hair_krullen",    name: "Krullenbol",     es: "Rizos",        icon: "🦱", price: 0,  level: 1 },
      { id: "hair_boblijn",    name: "Boblijn",        es: "Melena",       icon: "👧", price: 0,  level: 1 },
      { id: "hair_staart",     name: "Paardenstaart",  es: "Coleta",       icon: "👱", price: 10, level: 1 },
      { id: "hair_stekels",    name: "Stoere stekels", es: "Puntas",       icon: "⚡", price: 10, level: 2 },
      { id: "hair_lang",       name: "Lang & golvend", es: "Largo",        icon: "✨", price: 10, level: 2 },
      { id: "hair_knotjes",    name: "Dubbele knotjes",es: "Moños",        icon: "🎀", price: 10, level: 3 }
    ],
    glasses: [
      { id: "gl_geen",         name: "Geen",           es: "Nada",         icon: "✖️", price: 0,  level: 1 },
      { id: "gl_rond",         name: "Ronde bril",     es: "Gafas",        icon: "👓", price: 0,  level: 1 },
      { id: "gl_zon",          name: "Zonnebril",      es: "Gafas de sol", icon: "🕶️", price: 10, level: 1 },
      { id: "gl_duik",         name: "Duikbril",       es: "Buceo",        icon: "🤿", price: 10, level: 2 },
      { id: "gl_ster",         name: "Sterrenbril",    es: "Estrellas",    icon: "🤩", price: 10, level: 3 },
      { id: "gl_masker",       name: "Feestmasker",    es: "Antifaz",      icon: "🎭", price: 10, level: 4 }
    ],
    hat: [
      { id: "hat_geen",        name: "Geen",           es: "Nada",         icon: "✖️", price: 0,   level: 1 },
      { id: "hat_pet",         name: "Pet",            es: "Gorra",        icon: "🧢", price: 10,  level: 1 },
      { id: "hat_strohoed",    name: "Strohoed",       es: "Paja",         icon: "👒", price: 10,  level: 2 },
      { id: "hat_baret",       name: "Spaanse baret",  es: "Boina",        icon: "🎨", price: 10,  level: 2 },
      { id: "hat_bloemen",     name: "Bloemenkroon",   es: "Flores",       icon: "🌸", price: 10,  level: 3 },
      { id: "hat_sombrero",    name: "Sombrero",       es: "Sombrero",     icon: "🇲🇽", price: 10,  level: 4 },
      { id: "hat_kroon",       name: "Gouden kroon",   es: "¡Campeón!",    icon: "👑", price: 10, level: 6 }
    ],
    prop: [
      { id: "pr_geen",         name: "Geen",           es: "Nada",         icon: "✖️", price: 0,   level: 1 },
      { id: "pr_boekje",       name: "Woordenboekje",  es: "Diccionario",  icon: "📘", price: 10,  level: 1 },
      { id: "pr_ijsje",        name: "IJsje",          es: "Helado",       icon: "🍦", price: 10,  level: 1 },
      { id: "pr_vlag",         name: "Vlaggetje",      es: "Bandera",      icon: "🇪🇸", price: 10,  level: 2 },
      { id: "pr_voetbal",      name: "Voetbal",        es: "Balón",        icon: "⚽", price: 10,  level: 2 },
      { id: "pr_gitaar",       name: "Gitaar",         es: "Guitarra",     icon: "🎸", price: 10,  level: 3 },
      { id: "pr_trofee",       name: "Trofee",         es: "Trofeo",       icon: "🏆", price: 10, level: 5 }
    ],
    sidekick: [
      { id: "sk_geen",         name: "Geen",           es: "Nada",         icon: "✖️", price: 0,   level: 1 },
      { id: "sk_papegaai",     name: "Papegaai",       es: "Loro",         icon: "🦜", price: 10,  level: 1 },
      { id: "sk_gekko",        name: "Gekko",          es: "Geco",         icon: "🦎", price: 10,  level: 2 },
      { id: "sk_cactus",       name: "Vrolijke cactus",es: "Cactus",       icon: "🌵", price: 10,  level: 2 },
      { id: "sk_zeepaard",     name: "Zeepaardje",     es: "Caballito",    icon: "🐠", price: 10,  level: 3 },
      { id: "sk_stier",        name: "Schattige stier",es: "Torito",       icon: "🐂", price: 10, level: 4 },
      { id: "sk_zonnevogel",   name: "Zonnevogel",     es: "Ave del sol",  icon: "🐦", price: 10, level: 5 }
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
  let cfg = { userId: DEFAULT_USER, pngBasePath: "", demoMode: false, onStateChange: null };
  let state = createDefaultState();
  let mountedSelector = null;
  let activeModeTab = "studio"; // "studio" | "badges"
  let activeCat = "bg";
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
    try {
      localStorage.setItem(storageKey(), JSON.stringify(state));
    } catch (e) {}
    if (typeof cfg.onStateChange === "function") {
      cfg.onStateChange(getPublicState());
    }
    refreshWidget();
  }

  function getLevelInfo(xp = state.xp) {
    let cur = LEVELS[0];
    for (const lvl of LEVELS) {
      if (xp >= lvl.xp) cur = lvl;
    }
    const idx = LEVELS.findIndex(l => l.level === cur.level);
    const next = LEVELS[idx + 1] || null;
    const pct = next
      ? Math.max(0, Math.min(100, ((xp - cur.xp) / (next.xp - cur.xp)) * 100))
      : 100;
    return { ...cur, next, pct };
  }

  function getPublicState() {
    return {
      xp: state.xp,
      coins: state.coins,
      level: getLevelInfo().level,
      levelTitle: getLevelInfo().title,
      badges: [...state.badges],
      equipped: { ...state.equipped },
      owned: [...state.owned]
    };
  }

  /* ── 7. SVG Renderer (500×500, vaste ankerpunten) ── */
  function byId(list, id, fallback) {
    return list.find(x => x.id === id) || fallback || list[0];
  }

  function svgBg(id) {
    switch (id) {
      case "bg_plein":
        return `
          <rect width="500" height="500" fill="#cbe7ff"/>
          <circle cx="410" cy="86" r="46" fill="#ffd447"/>
          <rect y="330" width="500" height="170" fill="#f3d5a5"/>
          <path d="M0 370H500M0 420H500" stroke="#dfb982" stroke-width="4" opacity=".6"/>
          <rect x="30" y="170" width="120" height="165" rx="8" fill="#fff7e8" stroke="#e2b480" stroke-width="4"/>
          <path d="M22 175L90 128L158 175Z" fill="#e2483d"/>
          <rect x="355" y="150" width="120" height="185" rx="8" fill="#fff7e8" stroke="#e2b480" stroke-width="4"/>
          <path d="M348 155L415 112L482 155Z" fill="#d9534f"/>
          <rect x="65" y="210" width="50" height="65" rx="25" fill="#1d4e9e" opacity=".8"/>
          <rect x="390" y="195" width="50" height="65" rx="25" fill="#1d4e9e" opacity=".8"/>
          <path d="M0 330H500" stroke="#c99b63" stroke-width="6"/>`;
      case "bg_woestijn":
        return `
          <rect width="500" height="500" fill="#ffe6b0"/>
          <circle cx="110" cy="105" r="52" fill="#ff9e2c"/>
          <path d="M0 340Q130 290 260 330T500 320V500H0Z" fill="#e6a95c"/>
          <path d="M0 390Q180 350 360 395T500 380V500H0Z" fill="#d48c40"/>
          <g fill="#2e9e6b" stroke="#1e6f49" stroke-width="4" stroke-linejoin="round">
            <rect x="65" y="220" width="28" height="130" rx="14"/>
            <path d="M65 280H46a10 10 0 0 1-10-10v-26a10 10 0 0 1 20 0v16h9"/>
            <path d="M93 265h18a10 10 0 0 0 10-10v-22a10 10 0 0 0-20 0v12h-8"/>
            <rect x="405" y="255" width="22" height="90" rx="11"/>
            <path d="M405 295h-14a8 8 0 0 1-8-8v-18a8 8 0 0 1 16 0v10h6"/>
          </g>`;
      case "bg_stadion":
        return `
          <rect width="500" height="500" fill="#1d4e9e"/>
          <ellipse cx="250" cy="110" rx="280" ry="120" fill="#4f9eff"/>
          <rect y="330" width="500" height="170" fill="#2e9e6b"/>
          <path d="M0 370H500M250 330V500" stroke="#fff" stroke-width="5" opacity=".7"/>
          <circle cx="250" cy="400" r="55" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>
          <rect x="0" y="245" width="500" height="85" fill="#143976"/>
          <g fill="#ffc83d" opacity=".8">
            <circle cx="40" cy="265" r="5"/><circle cx="70" cy="268" r="5"/><circle cx="105" cy="262" r="5"/>
            <circle cx="140" cy="270" r="5"/><circle cx="360" cy="264" r="5"/><circle cx="395" cy="270" r="5"/>
            <circle cx="430" cy="263" r="5"/><circle cx="465" cy="268" r="5"/>
          </g>
          <g fill="#e2483d" opacity=".9">
            <circle cx="55" cy="292" r="5"/><circle cx="90" cy="295" r="5"/><circle cx="125" cy="290" r="5"/>
            <circle cx="380" cy="292" r="5"/><circle cx="415" cy="296" r="5"/><circle cx="450" cy="290" r="5"/>
          </g>
          <circle cx="70" cy="95" r="18" fill="#fffde0"/><circle cx="430" cy="95" r="18" fill="#fffde0"/>`;
      case "bg_fiesta":
        return `
          <rect width="500" height="500" fill="#fff3c4"/>
          <g opacity=".22">
            <circle cx="80" cy="80" r="50" fill="#e2483d"/>
            <circle cx="420" cy="110" r="60" fill="#1d4e9e"/>
            <circle cx="90" cy="400" r="65" fill="#2e9e6b"/>
            <circle cx="420" cy="390" r="55" fill="#ff7ab6"/>
          </g>
          <path d="M-10 55 Q250 130 510 55" fill="none" stroke="#14213d" stroke-width="4"/>
          <g>
            <polygon points="30,68 75,78 52,120" fill="#e2483d"/>
            <polygon points="95,82 140,89 117,132" fill="#2e9e6b"/>
            <polygon points="165,92 210,96 188,140" fill="#1d4e9e"/>
            <polygon points="235,97 280,96 258,140" fill="#ff7ab6"/>
            <polygon points="305,93 350,87 328,132" fill="#ffc83d"/>
            <polygon points="375,83 420,74 398,118" fill="#8a4fc4"/>
            <polygon points="440,68 482,58 462,102" fill="#e2483d"/>
          </g>
          <g opacity=".85">
            <rect x="60" y="210" width="14" height="8" rx="3" fill="#e2483d" transform="rotate(20 67 214)"/>
            <rect x="410" y="230" width="14" height="8" rx="3" fill="#1d4e9e" transform="rotate(-25 417 234)"/>
            <circle cx="130" cy="320" r="7" fill="#2e9e6b"/>
            <circle cx="380" cy="330" r="7" fill="#ff7ab6"/>
          </g>`;
      case "bg_pueblo":
        return `
          <rect width="500" height="500" fill="#9fd3ff"/>
          <circle cx="105" cy="90" r="42" fill="#ffe169"/>
          <path d="M0 290 Q120 190 250 265 T500 220 V500H0Z" fill="#5da678"/>
          <path d="M0 340 Q180 275 350 330 T500 300 V500H0Z" fill="#3f855b"/>
          <g fill="#ffffff" stroke="#d5e4f5" stroke-width="3">
            <rect x="55" y="245" width="70" height="55"/><rect x="115" y="260" width="60" height="45"/>
            <rect x="330" y="220" width="80" height="65"/><rect x="395" y="240" width="65" height="50"/>
          </g>
          <g fill="#d45d3f">
            <polygon points="48,245 90,218 132,245"/>
            <polygon points="108,260 145,238 182,260"/>
            <polygon points="322,220 370,190 418,220"/>
            <polygon points="388,240 428,216 468,240"/>
          </g>`;
      case "bg_strand":
      default:
        return `
          <rect width="500" height="500" fill="#a8e0ff"/>
          <circle cx="395" cy="95" r="52" fill="#ffc83d"/>
          <g fill="#fff" opacity=".88">
            <ellipse cx="115" cy="110" rx="45" ry="20"/><ellipse cx="145" cy="100" rx="30" ry="18"/>
            <ellipse cx="290" cy="70" rx="36" ry="16"/>
          </g>
          <rect y="305" width="500" height="80" fill="#1d9bf0"/>
          <path d="M0 340Q60 328 120 340T240 340T360 340T500 340" fill="none" stroke="#fff" stroke-width="5" opacity=".65"/>
          <path d="M0 375Q180 340 500 385V500H0Z" fill="#ffe194"/>
          <path d="M40 440 Q60 350 92 275" stroke="#8a5a36" stroke-width="14" stroke-linecap="round" fill="none"/>
          <g fill="#2e9e6b">
            <path d="M92 275 Q40 245 20 278 Q62 270 92 275Z"/>
            <path d="M92 275 Q145 240 165 275 Q122 268 92 275Z"/>
            <path d="M92 275 Q70 218 40 232 Q72 248 92 275Z"/>
            <path d="M92 275 Q118 216 146 230 Q114 248 92 275Z"/>
          </g>`;
    }
  }

  function svgBackAccessories(id) {
    if (id === "back_rugzak") {
      return `
        <rect x="148" y="295" width="46" height="105" rx="18" fill="#e2483d" stroke="#14213d" stroke-width="5"/>
        <rect x="306" y="295" width="46" height="105" rx="18" fill="#e2483d" stroke="#14213d" stroke-width="5"/>
        <rect x="158" y="330" width="26" height="40" rx="8" fill="#ffc83d" stroke="#14213d" stroke-width="3"/>`;
    }
    if (id === "back_gitaar") {
      return `
        <g transform="rotate(-32 250 320)">
          <rect x="238" y="130" width="24" height="150" rx="6" fill="#6d4324" stroke="#14213d" stroke-width="4"/>
          <rect x="230" y="112" width="40" height="28" rx="8" fill="#4b2e1e" stroke="#14213d" stroke-width="4"/>
          <ellipse cx="250" cy="300" rx="52" ry="44" fill="#d98a3d" stroke="#14213d" stroke-width="5"/>
        </g>`;
    }
    if (id === "back_cape") {
      return `
        <path d="M165 305 Q105 390 120 495 L380 495 Q395 390 335 305 Z" fill="#e2483d" stroke="#14213d" stroke-width="5"/>
        <path d="M175 305 Q140 390 155 495 L345 495 Q360 390 325 305 Z" fill="#c6352b" opacity=".5"/>`;
    }
    return "";
  }

  function svgHairBack(hairId, hairHex) {
    const stroke = "#14213d";
    if (hairId === "hair_lang") {
      return `<path d="M160 205 Q148 310 170 390 L330 390 Q352 310 340 205 Z" fill="${hairHex}" stroke="${stroke}" stroke-width="5"/>`;
    }
    if (hairId === "hair_boblijn") {
      return `<path d="M164 190 Q152 270 178 300 L322 300 Q348 270 336 190 Z" fill="${hairHex}" stroke="${stroke}" stroke-width="5"/>`;
    }
    if (hairId === "hair_staart") {
      return `<path d="M312 165 Q385 160 388 265 Q352 252 342 292 Q325 245 310 215 Z" fill="${hairHex}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>`;
    }
    if (hairId === "hair_knotjes") {
      return `
        <circle cx="176" cy="142" r="32" fill="${hairHex}" stroke="${stroke}" stroke-width="5"/>
        <circle cx="324" cy="142" r="32" fill="${hairHex}" stroke="${stroke}" stroke-width="5"/>`;
    }
    if (hairId === "hair_krullen") {
      return `
        <g fill="${hairHex}" stroke="${stroke}" stroke-width="5">
          <circle cx="172" cy="175" r="28"/><circle cx="328" cy="175" r="28"/>
          <circle cx="164" cy="215" r="26"/><circle cx="336" cy="215" r="26"/>
        </g>`;
    }
    return "";
  }

  function svgBodyAndHead(skin, bodyShape) {
    const sw = bodyShape === "sporty" ? 112 : 96;
    return `
      <!-- Nek -->
      <rect x="228" y="276" width="44" height="46" rx="14" fill="${skin.shade}" stroke="#14213d" stroke-width="5"/>
      <!-- Lichaam basis -->
      <path d="M${250 - sw} 495 L${250 - sw + 10} 365 Q${250 - sw + 12} 308 228 302 L272 302 Q${250 + sw - 12} 308 ${250 + sw - 10} 365 L${250 + sw} 495 Z" fill="${skin.hex}" stroke="#14213d" stroke-width="5"/>
      <!-- Oren -->
      <ellipse cx="172" cy="222" rx="16" ry="22" fill="${skin.hex}" stroke="#14213d" stroke-width="5"/>
      <ellipse cx="328" cy="222" rx="16" ry="22" fill="${skin.hex}" stroke="#14213d" stroke-width="5"/>
      <!-- Hoofd (vast ankerpunt 250,215) -->
      <ellipse cx="250" cy="215" rx="78" ry="84" fill="${skin.hex}" stroke="#14213d" stroke-width="5"/>
      <!-- Wangen -->
      <ellipse cx="198" cy="240" rx="14" ry="8" fill="#ff7ab6" opacity=".42"/>
      <ellipse cx="302" cy="240" rx="14" ry="8" fill="#ff7ab6" opacity=".42"/>
      <!-- Neusje -->
      <path d="M246 226 Q250 236 256 230" fill="none" stroke="${skin.shade}" stroke-width="4" stroke-linecap="round"/>`;
  }

  function svgOutfit(id, bodyShape) {
    const w = bodyShape === "sporty" ? 112 : 96;
    const basePath = `M${250 - w} 495 L${250 - w + 10} 365 Q${250 - w + 12} 308 222 302 Q250 326 278 302 Q${250 + w - 12} 308 ${250 + w - 10} 365 L${250 + w} 495 Z`;
    switch (id) {
      case "out_sport":
        return `
          <path d="${basePath}" fill="#1d4e9e" stroke="#14213d" stroke-width="5"/>
          <path d="M222 302 Q250 330 278 302" fill="none" stroke="#ffc83d" stroke-width="9"/>
          <rect x="200" y="365" width="100" height="18" rx="9" fill="#ffc83d"/>
          <rect x="172" y="330" width="14" height="165" fill="#fff" opacity=".85"/>
          <rect x="314" y="330" width="14" height="165" fill="#fff" opacity=".85"/>`;
      case "out_reiziger":
        return `
          <path d="${basePath}" fill="#2e9e6b" stroke="#14213d" stroke-width="5"/>
          <path d="M210 306 L250 400 L290 306" fill="#fff" stroke="#14213d" stroke-width="4"/>
          <path d="M202 308 L298 440" stroke="#c98e5c" stroke-width="14" stroke-linecap="round"/>
          <rect x="225" y="352" width="18" height="12" rx="4" fill="#ffc83d"/>`;
      case "out_voetbal":
        return `
          <path d="${basePath}" fill="#e2483d" stroke="#14213d" stroke-width="5"/>
          <rect x="232" y="320" width="36" height="175" fill="#ffc83d"/>
          <circle cx="250" cy="368" r="18" fill="#fff" stroke="#14213d" stroke-width="3"/>
          <text x="250" y="375" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="18" fill="#14213d">10</text>`;
      case "out_kok":
        return `
          <path d="${basePath}" fill="#e2483d" stroke="#14213d" stroke-width="5"/>
          <rect x="195" y="335" width="110" height="160" rx="14" fill="#fff" stroke="#14213d" stroke-width="5"/>
          <path d="M215 335 V306 M285 335 V306" stroke="#fff" stroke-width="10"/>
          <path d="M218 390 H282" stroke="#dcebff" stroke-width="6" stroke-linecap="round"/>`;
      case "out_flamenco":
        return `
          <path d="${basePath}" fill="#c81d4e" stroke="#14213d" stroke-width="5"/>
          <g fill="#fff">
            <circle cx="205" cy="360" r="8"/><circle cx="250" cy="350" r="8"/><circle cx="295" cy="360" r="8"/>
            <circle cx="222" cy="405" r="9"/><circle cx="278" cy="405" r="9"/>
            <circle cx="200" cy="450" r="8"/><circle cx="250" cy="442" r="9"/><circle cx="300" cy="450" r="8"/>
          </g>
          <path d="M192 315 Q220 345 250 325 Q280 345 308 315" fill="none" stroke="#ffc83d" stroke-width="10" stroke-linecap="round"/>`;
      case "out_ontdekker":
        return `
          <path d="${basePath}" fill="#d4b483" stroke="#14213d" stroke-width="5"/>
          <path d="M230 315 L250 365 L270 315" fill="#fff" stroke="#14213d" stroke-width="3"/>
          <rect x="190" y="385" width="40" height="32" rx="6" fill="#b89460" stroke="#14213d" stroke-width="3"/>
          <rect x="270" y="385" width="40" height="32" rx="6" fill="#b89460" stroke="#14213d" stroke-width="3"/>
          <path d="M210 312 L250 355 L290 312" fill="none" stroke="#e2483d" stroke-width="10" stroke-linecap="round"/>`;
      case "out_tshirt":
      default:
        return `
          <path d="${basePath}" fill="#ffc83d" stroke="#14213d" stroke-width="5"/>
          <path d="M222 302 Q250 328 278 302" fill="none" stroke="#1d4e9e" stroke-width="8"/>
          <text x="250" y="396" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="30" fill="#1d4e9e">¡Hola!</text>`;
    }
  }

  function svgEyes(id, colorHex) {
    if (id === "eyes_knipoog") {
      return `
        <circle cx="220" cy="212" r="14" fill="#fff" stroke="#14213d" stroke-width="4"/>
        <circle cx="220" cy="212" r="8" fill="${colorHex}"/>
        <circle cx="223" cy="208" r="3" fill="#fff"/>
        <path d="M266 214 Q280 200 294 214" fill="none" stroke="#14213d" stroke-width="5" stroke-linecap="round"/>
        <path d="M206 188 Q220 180 234 188" fill="none" stroke="#14213d" stroke-width="4" stroke-linecap="round"/>
        <path d="M266 186 Q280 176 294 186" fill="none" stroke="#14213d" stroke-width="4" stroke-linecap="round"/>`;
    }
    if (id === "eyes_nieuwsg") {
      return `
        <circle cx="220" cy="212" r="15" fill="#fff" stroke="#14213d" stroke-width="4"/>
        <circle cx="224" cy="210" r="8" fill="${colorHex}"/><circle cx="227" cy="206" r="3" fill="#fff"/>
        <circle cx="280" cy="212" r="15" fill="#fff" stroke="#14213d" stroke-width="4"/>
        <circle cx="284" cy="210" r="8" fill="${colorHex}"/><circle cx="287" cy="206" r="3" fill="#fff"/>
        <path d="M205 186 Q220 186 235 189" fill="none" stroke="#14213d" stroke-width="4" stroke-linecap="round"/>
        <path d="M265 182 Q280 170 295 182" fill="none" stroke="#14213d" stroke-width="4" stroke-linecap="round"/>`;
    }
    if (id === "eyes_trots") {
      return `
        <path d="M206 212 Q220 202 234 212" fill="none" stroke="#14213d" stroke-width="5" stroke-linecap="round"/>
        <path d="M266 212 Q280 202 294 212" fill="none" stroke="#14213d" stroke-width="5" stroke-linecap="round"/>
        <path d="M206 186 L234 192" stroke="#14213d" stroke-width="4" stroke-linecap="round"/>
        <path d="M266 192 L294 186" stroke="#14213d" stroke-width="4" stroke-linecap="round"/>`;
    }
    if (id === "eyes_superblij") {
      return `
        <g fill="#ffc83d" stroke="#14213d" stroke-width="3">
          <polygon points="220,196 225,208 238,209 228,217 231,230 220,223 209,230 212,217 202,209 215,208"/>
          <polygon points="280,196 285,208 298,209 288,217 291,230 280,223 269,230 272,217 262,209 275,208"/>
        </g>`;
    }
    return `
      <circle cx="220" cy="212" r="14" fill="#fff" stroke="#14213d" stroke-width="4"/>
      <circle cx="220" cy="212" r="8" fill="${colorHex}"/>
      <circle cx="223" cy="208" r="3" fill="#fff"/>
      <circle cx="280" cy="212" r="14" fill="#fff" stroke="#14213d" stroke-width="4"/>
      <circle cx="280" cy="212" r="8" fill="${colorHex}"/>
      <circle cx="283" cy="208" r="3" fill="#fff"/>
      <path d="M206 188 Q220 180 234 188" fill="none" stroke="#14213d" stroke-width="4" stroke-linecap="round"/>
      <path d="M266 188 Q280 180 294 188" fill="none" stroke="#14213d" stroke-width="4" stroke-linecap="round"/>`;
  }

  function svgMouth(id) {
    if (id === "mouth_grijns") {
      return `
        <path d="M222 250 Q250 278 278 250 Z" fill="#fff" stroke="#14213d" stroke-width="4" stroke-linejoin="round"/>
        <path d="M226 256 H274" stroke="#14213d" stroke-width="2.5"/>`;
    }
    if (id === "mouth_lach") {
      return `
        <path d="M222 248 Q250 286 278 248 Z" fill="#e2483d" stroke="#14213d" stroke-width="4" stroke-linejoin="round"/>
        <path d="M234 268 Q250 260 266 268" fill="#ff9eb5"/>`;
    }
    if (id === "mouth_verbaasd") {
      return `<ellipse cx="250" cy="258" rx="13" ry="17" fill="#e2483d" stroke="#14213d" stroke-width="4"/>`;
    }
    return `<path d="M228 252 Q250 272 272 252" fill="none" stroke="#14213d" stroke-width="5" stroke-linecap="round"/>`;
  }

  function svgHairFront(hairId, hairHex) {
    const s = "#14213d";
    switch (hairId) {
      case "hair_krullen":
        return `
          <g fill="${hairHex}" stroke="${s}" stroke-width="5">
            <circle cx="192" cy="150" r="24"/><circle cx="222" cy="132" r="26"/>
            <circle cx="255" cy="128" r="28"/><circle cx="288" cy="134" r="26"/>
            <circle cx="312" cy="155" r="22"/>
          </g>`;
      case "hair_boblijn":
        return `<path d="M168 188 Q170 120 250 120 Q330 120 332 188 Q295 160 255 168 Q210 158 168 188 Z" fill="${hairHex}" stroke="${s}" stroke-width="5"/>`;
      case "hair_staart":
        return `
          <path d="M172 190 Q176 120 250 120 Q324 120 328 190 Q285 156 245 162 Q200 156 172 190 Z" fill="${hairHex}" stroke="${s}" stroke-width="5"/>
          <circle cx="322" cy="164" r="10" fill="#e2483d" stroke="${s}" stroke-width="3"/>`;
      case "hair_stekels":
        return `<path d="M170 192 L182 142 L205 152 L222 108 L244 138 L268 104 L286 140 L314 118 L320 156 L332 192 Q295 158 250 158 Q205 158 170 192 Z" fill="${hairHex}" stroke="${s}" stroke-width="5" stroke-linejoin="round"/>`;
      case "hair_lang":
        return `<path d="M164 202 Q170 116 250 116 Q330 116 336 202 Q295 162 250 170 Q205 162 164 202 Z" fill="${hairHex}" stroke="${s}" stroke-width="5"/>`;
      case "hair_knotjes":
        return `<path d="M172 188 Q178 122 250 122 Q322 122 328 188 Q286 154 250 162 Q214 154 172 188 Z" fill="${hairHex}" stroke="${s}" stroke-width="5"/>`;
      case "hair_kort":
      default:
        return `<path d="M172 196 Q172 122 250 122 Q328 122 328 196 Q312 162 275 158 Q250 172 222 158 Q188 164 172 196 Z" fill="${hairHex}" stroke="${s}" stroke-width="5"/>`;
    }
  }

  function svgGlasses(id) {
    if (id === "gl_rond") {
      return `
        <g fill="none" stroke="#14213d" stroke-width="5">
          <circle cx="220" cy="212" r="24" fill="rgba(255,255,255,.18)"/>
          <circle cx="280" cy="212" r="24" fill="rgba(255,255,255,.18)"/>
          <path d="M244 212 H256 M174 205 L196 212 M304 212 L326 205"/>
        </g>`;
    }
    if (id === "gl_zon") {
      return `
        <g stroke="#14213d" stroke-width="5">
          <rect x="192" y="194" width="54" height="36" rx="12" fill="#1e293b"/>
          <rect x="254" y="194" width="54" height="36" rx="12" fill="#1e293b"/>
          <path d="M246 208 H254 M172 204 L192 206 M308 206 L328 204" fill="none"/>
          <path d="M204 204 L216 218" stroke="#fff" stroke-width="3" opacity=".5"/>
          <path d="M266 204 L278 218" stroke="#fff" stroke-width="3" opacity=".5"/>
        </g>`;
    }
    if (id === "gl_duik") {
      return `
        <rect x="182" y="185" width="136" height="56" rx="26" fill="rgba(56,189,248,.35)" stroke="#e2483d" stroke-width="8"/>
        <path d="M235 241 Q250 226 265 241" fill="#e2483d"/>
        <path d="M200 198 L216 220" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/>`;
    }
    if (id === "gl_ster") {
      return `
        <g fill="#ffc83d" stroke="#e2483d" stroke-width="4" stroke-linejoin="round">
          <polygon points="220,182 229,202 250,204 234,218 239,239 220,228 201,239 206,218 190,204 211,202"/>
          <polygon points="280,182 289,202 310,204 294,218 299,239 280,228 261,239 266,218 250,204 271,202"/>
        </g>`;
    }
    if (id === "gl_masker") {
      return `
        <path d="M174 205 Q210 176 250 196 Q290 176 326 205 Q318 242 280 238 Q250 222 220 238 Q182 242 174 205 Z" fill="#8a4fc4" stroke="#ffc83d" stroke-width="5"/>
        <ellipse cx="220" cy="212" rx="16" ry="11" fill="#fff" stroke="#14213d" stroke-width="3"/>
        <ellipse cx="280" cy="212" rx="16" ry="11" fill="#fff" stroke="#14213d" stroke-width="3"/>`;
    }
    return "";
  }

  function svgHat(id) {
    const s = "#14213d";
    switch (id) {
      case "hat_pet":
        return `
          <path d="M172 152 Q178 96 250 96 Q322 96 328 152 Z" fill="#e2483d" stroke="${s}" stroke-width="5"/>
          <path d="M168 150 Q250 132 355 152 Q340 168 250 156 Z" fill="#c6352b" stroke="${s}" stroke-width="5"/>
          <circle cx="250" cy="96" r="7" fill="#ffc83d" stroke="${s}" stroke-width="3"/>`;
      case "hat_strohoed":
        return `
          <ellipse cx="250" cy="146" rx="125" ry="22" fill="#f2d06b" stroke="${s}" stroke-width="5"/>
          <path d="M188 144 Q192 92 250 92 Q308 92 312 144 Z" fill="#f2d06b" stroke="${s}" stroke-width="5"/>
          <rect x="188" y="128" width="124" height="14" rx="5" fill="#e2483d"/>`;
      case "hat_baret":
        return `
          <path d="M164 146 Q180 86 266 92 Q340 96 336 144 Q250 132 164 146 Z" fill="#b91c1c" stroke="${s}" stroke-width="5"/>
          <rect x="246" y="80" width="8" height="16" rx="4" fill="#14213d"/>`;
      case "hat_bloemen":
        return `
          <g stroke="${s}" stroke-width="3">
            <circle cx="192" cy="146" r="14" fill="#ff7ab6"/><circle cx="192" cy="146" r="5" fill="#ffc83d"/>
            <circle cx="222" cy="134" r="15" fill="#ffc83d"/><circle cx="222" cy="134" r="5" fill="#e2483d"/>
            <circle cx="250" cy="130" r="16" fill="#e2483d"/><circle cx="250" cy="130" r="5" fill="#ffc83d"/>
            <circle cx="278" cy="134" r="15" fill="#2e9e6b"/><circle cx="278" cy="134" r="5" fill="#fff"/>
            <circle cx="308" cy="146" r="14" fill="#8a4fc4"/><circle cx="308" cy="146" r="5" fill="#ffc83d"/>
          </g>`;
      case "hat_sombrero":
        return `
          <ellipse cx="250" cy="150" rx="148" ry="28" fill="#e8b84b" stroke="${s}" stroke-width="5"/>
          <path d="M196 146 Q204 72 250 72 Q296 72 304 146 Z" fill="#e8b84b" stroke="${s}" stroke-width="5"/>
          <path d="M126 154 Q250 172 374 154" fill="none" stroke="#e2483d" stroke-width="8" stroke-dasharray="14 10"/>
          <rect x="200" y="124" width="100" height="14" fill="#2e9e6b"/>`;
      case "hat_kroon":
        return `
          <path d="M188 148 L178 86 L218 118 L250 70 L282 118 L322 86 L312 148 Z" fill="#ffc83d" stroke="${s}" stroke-width="5" stroke-linejoin="round"/>
          <circle cx="250" cy="126" r="9" fill="#e2483d" stroke="${s}" stroke-width="3"/>
          <circle cx="212" cy="130" r="7" fill="#1d4e9e" stroke="${s}" stroke-width="3"/>
          <circle cx="288" cy="130" r="7" fill="#2e9e6b" stroke="${s}" stroke-width="3"/>`;
      default:
        return "";
    }
  }

  function svgProp(id) {
    const s = "#14213d";
    switch (id) {
      case "pr_boekje":
        return `
          <g transform="translate(346 330) rotate(10)">
            <rect x="0" y="0" width="76" height="92" rx="10" fill="#1d4e9e" stroke="${s}" stroke-width="5"/>
            <rect x="10" y="8" width="56" height="76" rx="4" fill="#2b64c2"/>
            <text x="38" y="48" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="22" fill="#ffc83d">ES</text>
            <path d="M18 62 H58" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
          </g>`;
      case "pr_ijsje":
        return `
          <g transform="translate(358 320) rotate(12)">
            <polygon points="10,48 50,48 30,115" fill="#e0a96d" stroke="${s}" stroke-width="5" stroke-linejoin="round"/>
            <circle cx="30" cy="36" r="22" fill="#ff7ab6" stroke="${s}" stroke-width="5"/>
            <circle cx="30" cy="16" r="14" fill="#fff5cc" stroke="${s}" stroke-width="4"/>
            <circle cx="30" cy="4" r="6" fill="#e2483d"/>
          </g>`;
      case "pr_vlag":
        return `
          <g transform="translate(348 275) rotate(8)">
            <rect x="0" y="0" width="8" height="155" rx="4" fill="#8a5a36" stroke="${s}" stroke-width="3"/>
            <rect x="8" y="6" width="82" height="54" rx="4" fill="#c60b1e" stroke="${s}" stroke-width="4"/>
            <rect x="8" y="21" width="82" height="24" fill="#ffc400"/>
          </g>`;
      case "pr_voetbal":
        return `
          <g transform="translate(350 342)">
            <circle cx="42" cy="42" r="42" fill="#fff" stroke="${s}" stroke-width="5"/>
            <polygon points="42,20 60,33 53,54 31,54 24,33" fill="${s}"/>
            <path d="M42 20 V4 M60 33 L78 24 M53 54 L66 74 M31 54 L18 74 M24 33 L6 24" stroke="${s}" stroke-width="4"/>
          </g>`;
      case "pr_gitaar":
        return `
          <g transform="translate(335 280) rotate(22)">
            <rect x="34" y="0" width="16" height="90" rx="5" fill="#5c381f" stroke="${s}" stroke-width="4"/>
            <ellipse cx="42" cy="108" rx="34" ry="38" fill="#d98a3d" stroke="${s}" stroke-width="5"/>
            <circle cx="42" cy="96" r="12" fill="#3a2213"/>
          </g>`;
      case "pr_trofee":
        return `
          <g transform="translate(348 318)">
            <path d="M12 10 H72 L64 60 Q42 80 20 60 Z" fill="#ffc83d" stroke="${s}" stroke-width="5"/>
            <path d="M12 20 Q-6 20 0 42 Q8 50 18 46 M72 20 Q90 20 84 42 Q76 50 66 46" fill="none" stroke="#ffc83d" stroke-width="6"/>
            <rect x="34" y="70" width="16" height="22" fill="#d99d00" stroke="${s}" stroke-width="4"/>
            <rect x="18" y="92" width="48" height="16" rx="5" fill="#8a5a36" stroke="${s}" stroke-width="4"/>
          </g>`;
      default:
        return "";
    }
  }

  function svgSidekick(id) {
    const s = "#14213d";
    switch (id) {
      case "sk_papegaai":
        return `
          <g transform="translate(34 315)">
            <ellipse cx="48" cy="68" rx="28" ry="38" fill="#2e9e6b" stroke="${s}" stroke-width="5"/>
            <circle cx="52" cy="28" r="22" fill="#e2483d" stroke="${s}" stroke-width="5"/>
            <path d="M72 24 L88 30 L72 38 Z" fill="#ffc83d" stroke="${s}" stroke-width="4"/>
            <circle cx="58" cy="24" r="4" fill="${s}"/>
            <ellipse cx="38" cy="68" rx="14" ry="26" fill="#1d4e9e" stroke="${s}" stroke-width="4"/>
          </g>`;
      case "sk_gekko":
        return `
          <g transform="translate(26 335)">
            <path d="M10 85 Q0 40 36 45" fill="none" stroke="#2e9e6b" stroke-width="14" stroke-linecap="round"/>
            <ellipse cx="52" cy="60" rx="28" ry="22" fill="#48c774" stroke="${s}" stroke-width="5"/>
            <circle cx="76" cy="40" r="18" fill="#48c774" stroke="${s}" stroke-width="5"/>
            <circle cx="80" cy="34" r="6" fill="#fff" stroke="${s}" stroke-width="3"/><circle cx="82" cy="34" r="3" fill="${s}"/>
            <path d="M72 48 Q80 54 88 47" fill="none" stroke="${s}" stroke-width="3"/>
          </g>`;
      case "sk_cactus":
        return `
          <g transform="translate(34 328)">
            <polygon points="22,82 74,82 66,118 30,118" fill="#d96b43" stroke="${s}" stroke-width="5"/>
            <rect x="34" y="18" width="28" height="66" rx="14" fill="#2e9e6b" stroke="${s}" stroke-width="5"/>
            <path d="M34 52 H20a8 8 0 0 1-8-8V32" fill="none" stroke="#2e9e6b" stroke-width="11" stroke-linecap="round"/>
            <path d="M62 48 H76a8 8 0 0 0 8-8V28" fill="none" stroke="#2e9e6b" stroke-width="11" stroke-linecap="round"/>
            <circle cx="43" cy="38" r="3" fill="${s}"/><circle cx="53" cy="38" r="3" fill="${s}"/>
            <path d="M43 46 Q48 52 53 46" fill="none" stroke="${s}" stroke-width="3"/>
            <circle cx="48" cy="14" r="8" fill="#ff7ab6" stroke="${s}" stroke-width="3"/>
          </g>`;
      case "sk_zeepaard":
        return `
          <g transform="translate(38 318)">
            <path d="M42 20 Q68 20 62 50 Q58 76 34 86 Q20 94 26 106 Q40 112 46 98" fill="none" stroke="#ff9f1c" stroke-width="22" stroke-linecap="round"/>
            <circle cx="50" cy="24" r="18" fill="#ff9f1c" stroke="${s}" stroke-width="4"/>
            <rect x="64" y="20" width="16" height="8" rx="4" fill="#ff9f1c" stroke="${s}" stroke-width="3"/>
            <circle cx="54" cy="20" r="4" fill="${s}"/>
          </g>`;
      case "sk_stier":
        return `
          <g transform="translate(26 330)">
            <path d="M24 24 Q14 0 36 16 M74 24 Q84 0 62 16" fill="#fff5cc" stroke="${s}" stroke-width="4"/>
            <ellipse cx="49" cy="70" rx="32" ry="30" fill="#5c3d2e" stroke="${s}" stroke-width="5"/>
            <circle cx="49" cy="36" r="24" fill="#5c3d2e" stroke="${s}" stroke-width="5"/>
            <ellipse cx="49" cy="44" rx="14" ry="10" fill="#d9a582" stroke="${s}" stroke-width="3"/>
            <circle cx="40" cy="29" r="3.5" fill="${s}"/><circle cx="58" cy="29" r="3.5" fill="${s}"/>
          </g>`;
      case "sk_zonnevogel":
        return `
          <g transform="translate(30 315)">
            <path d="M18 42 L48 16 L78 42 L48 70 Z" fill="#ffc83d" stroke="${s}" stroke-width="5"/>
            <circle cx="52" cy="46" r="26" fill="#ff9f1c" stroke="${s}" stroke-width="5"/>
            <polygon points="76,42 94,48 76,55" fill="#e2483d" stroke="${s}" stroke-width="3"/>
            <circle cx="60" cy="40" r="4" fill="${s}"/>
            <path d="M40 72 V94 M56 72 V94" stroke="#e2483d" stroke-width="5" stroke-linecap="round"/>
          </g>`;
      default:
        return "";
    }
  }

  function renderAvatarSVG(eq = state.equipped) {
    const skin = byId(SKIN_TONES, eq.skin);
    const eyeCol = byId(EYE_COLORS, eq.eyeColor);
    const hairCol = byId(HAIR_COLORS, eq.hairColor);

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500" role="img" aria-label="Jouw avatar">
      <g data-layer="bg">${svgBg(eq.bg)}</g>
      <g data-layer="back">${svgBackAccessories(eq.back)}</g>
      <g data-layer="hair_back">${svgHairBack(eq.hair, hairCol.hex)}</g>
      <g data-layer="body">${svgBodyAndHead(skin, eq.bodyShape)}</g>
      <g data-layer="outfit">${svgOutfit(eq.outfit, eq.bodyShape)}</g>
      <g data-layer="eyes">${svgEyes(eq.eyes, eyeCol.hex)}</g>
      <g data-layer="mouth">${svgMouth(eq.mouth)}</g>
      <g data-layer="hair_front">${svgHairFront(eq.hair, hairCol.hex)}</g>
      <g data-layer="glasses">${svgGlasses(eq.glasses)}</g>
      <g data-layer="hat">${svgHat(eq.hat)}</g>
      <g data-layer="prop">${svgProp(eq.prop)}</g>
      <g data-layer="sidekick">${svgSidekick(eq.sidekick)}</g>
    </svg>`;
  }

  function renderPngOverlays(containerEl, eq = state.equipped) {
    containerEl.querySelectorAll(".sa-stage-img-layer").forEach(n => n.remove());
    if (!cfg.pngBasePath) return;
    const base = cfg.pngBasePath.replace(/\/+$/, "");
    const order = ["bg", "back", "outfit", "eyes", "mouth", "hair", "glasses", "hat", "prop", "sidekick"];
    order.forEach(key => {
      const id = eq[key];
      if (!id || id.endsWith("_geen")) return;
      const img = document.createElement("img");
      img.className = "sa-stage-img-layer";
      img.alt = "";
      img.src = `${base}/${key}/${id}.png`;
      img.onerror = () => img.remove();
      containerEl.appendChild(img);
    });
  }

  /* ── 8. Feestelijke feedback (toast + confetti) ── */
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
    const colors = ["#e2483d", "#ffc83d", "#2e9e6b", "#1d4e9e", "#ff7ab6"];
    let parts = Array.from({ length: count }, () => ({
      x: canvas.width / 2,
      y: canvas.height * 0.42,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 14 - 4,
      r: Math.random() * Math.PI,
      c: colors[Math.floor(Math.random() * colors.length)]
    }));
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts = parts.filter(p => p.y < canvas.height + 20);
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.vx *= 0.98;
        p.r += 0.18;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-5, -3, 10, 6);
        ctx.restore();
      }
      if (parts.length) requestAnimationFrame(tick);
      else canvas.remove();
    }
    requestAnimationFrame(tick);
  }

  /* ── 9. Progressie, XP, Munten & Badges ── */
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
    const {
      xp = 0,
      coins = 0,
      isCorrect = false,
      isListen = false,
      topic = "",
      isPerfect = false,
      isRetryCorrect = false,
      completedRound = false
    } = opts;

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
    const curLevel = getLevelInfo().level;
    const isOwned = state.owned.includes(item.id);
    if (isOwned) {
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
    const hint = locked ? `🔒 Kan vanaf level ${item.level}. Blijf oefenen!`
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
    showToast(item.icon, `${item.name} gekocht!`, "Meteen aangetrokken.", "badge");
    shootConfetti(50);
    renderModalContent();
  }

  /* een paar dingen die nu binnen budget zijn: om de beurt uit elke categorie */
  function affordableItems(max = 8) {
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
      const ownedInCat = CATALOG[c.key].filter(i => state.owned.includes(i.id));
      if (ownedInCat.length) state.equipped[c.key] = pick(ownedInCat).id;
    });
    saveState();
    renderModalContent();
  }

  /* ── 11. Widget ── */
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
        <span class="sa-widget-avatar">${renderAvatarSVG()}</span>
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
    host.querySelector(".sa-widget").onclick = openStudioModal;
  }

  /* ── 12. Studio Modal ── */
  function openStudioModal() {
    if (backdropEl) return;
    backdropEl = document.createElement("div");
    backdropEl.className = "sa-backdrop";
    backdropEl.setAttribute("role", "dialog");
    backdropEl.setAttribute("aria-modal", "true");
    backdropEl.setAttribute("aria-label", "Avatar en Badges Studio");
    backdropEl.addEventListener("click", e => {
      if (e.target === backdropEl) closeStudioModal();
    });
    document.body.appendChild(backdropEl);
    if (affordableItems(1).length) activeCat = "nu";
    else if (activeCat === "nu") activeCat = "bg";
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
          <span class="sa-subrow-label">Lichaamsvorm</span>
          ${BODY_SHAPES.map(b => `<button type="button" class="sa-chip" data-bodyshape="${b.id}" aria-pressed="${state.equipped.bodyShape === b.id}">${b.name}</button>`).join("")}
        </div>`;
    }
    if (activeCat === "eyes") {
      return `
        <div class="sa-subrow">
          <span class="sa-subrow-label">Oogkleur</span>
          <div class="sa-swatches">
            ${EYE_COLORS.map(c => `<button type="button" class="sa-swatch" style="background:${c.hex}" title="${c.name}" data-eyecolor="${c.id}" aria-pressed="${state.equipped.eyeColor === c.id}"></button>`).join("")}
          </div>
        </div>`;
    }
    if (activeCat === "hair") {
      return `
        <div class="sa-subrow">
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
    const shopScroll = backdropEl.querySelector(".sa-body")?.scrollTop || 0;
    const xpText = info.next ? `${state.xp} / ${info.next.xp} XP` : `${state.xp} XP (MAX!)`;

    const studioHTML = `
      <div class="sa-body">
        <div class="sa-preview-col">
          <div class="sa-stage" id="sa-stage">${renderAvatarSVG()}</div>
          <div class="sa-rank-card">
            <b>${info.emoji} Lvl ${info.level}: ${info.title}</b>
            <small>${xpText}</small>
            <div class="sa-xp-track"><i style="width:${info.pct}%"></i></div>
          </div>
          <div class="sa-preview-actions">
            <button type="button" class="sa-btn zon" id="sa-random">🎲 Verrassing</button>
            <button type="button" class="sa-btn blad" id="sa-export">📸 Download PNG</button>
          </div>
        </div>
        <div class="sa-shop-col">
          <div class="sa-cats">
            <button type="button" class="sa-cat" data-cat="nu" aria-pressed="${activeCat === "nu"}">🎁 Nu te koop</button>
            ${CATEGORIES.map(c => `<button type="button" class="sa-cat" data-cat="${c.key}" aria-pressed="${activeCat === c.key}">${c.icon} ${c.label}</button>`).join("")}
          </div>
          ${renderSubOptions()}
          ${activeCat === "body"
            ? `<p style="font-size:.9rem;color:#4b5d82;background:#fff;padding:12px;border-radius:14px;border:2px dashed #c3d8f7;">Kies hierboven jouw huidskleur en lichaamsvorm. Alle brillen, kapsels en hoeden passen er automatisch perfect op!</p>`
            : `<div class="sa-items">
                ${activeCat === "nu" && !affordableItems(1).length ? `<p class="sa-empty">Nog niets binnen je budget. Verdien 10 sterren en kies iets moois!</p>` : ""}
                ${(activeCat === "nu" ? affordableItems() : CATALOG[activeCat] || []).map(item => {
                  const owned = state.owned.includes(item.id);
                  const equipped = state.equipped[item.cat || activeCat] === item.id;
                  const levelOk = info.level >= item.level;
                  const cls = equipped ? "selected" : (!owned && !levelOk ? "locked-level" : "");
                  let tag = "";
                  if (equipped) tag = `<span class="sa-item-badge equipped">✓ Aan</span>`;
                  else if (owned) tag = `<span class="sa-item-badge owned">Van jou</span>`;
                  else if (!levelOk) tag = `<span class="sa-item-badge lvl">🔒 Lvl ${item.level}</span>`;
                  else tag = `<span class="sa-item-badge price">⭐ ${item.price}</span>`;
                  return `<button type="button" class="sa-item ${cls}" data-item="${item.id}" data-incat="${item.cat || activeCat}">
                    <span class="sa-item-icon">${item.icon}</span>
                    <span class="sa-item-name">${item.name}</span>
                    <span class="sa-item-es">${item.es}</span>
                    ${tag}
                  </button>`;
                }).join("")}
              </div>`}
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
          <div class="sa-modal-title">¡Vamos! Avatar & Badges</div>
          <span class="sa-pill">⚡ ${state.xp} XP</span>
          <span class="sa-pill coins">⭐ ${state.coins}</span>
          <button type="button" class="sa-close" id="sa-close" aria-label="Sluiten">×</button>
        </div>
        <div class="sa-mode-tabs" role="tablist">
          <button type="button" class="sa-mode-tab" role="tab" data-mode="studio" aria-selected="${activeModeTab === "studio"}">🎨 Avatar Studio</button>
          <button type="button" class="sa-mode-tab" role="tab" data-mode="badges" aria-selected="${activeModeTab === "badges"}">🏆 Badges (${state.badges.length}/${BADGES.length})</button>
        </div>
        ${activeModeTab === "studio" ? studioHTML : badgesHTML}
      </div>`;

    backdropEl.querySelector(".sa-body").scrollTop = shopScroll;
    const stage = backdropEl.querySelector("#sa-stage");
    if (stage) renderPngOverlays(stage);

    backdropEl.querySelector("#sa-close").onclick = closeStudioModal;
    backdropEl.querySelectorAll("[data-mode]").forEach(b => {
      b.onclick = () => { activeModeTab = b.dataset.mode; renderModalContent(); };
    });
    const randBtn = backdropEl.querySelector("#sa-random");
    if (randBtn) randBtn.onclick = randomizeAvatar;
    const expBtn = backdropEl.querySelector("#sa-export");
    if (expBtn) expBtn.onclick = exportAvatarPNG;

    backdropEl.querySelectorAll("[data-cat]").forEach(b => {
      b.onclick = () => { activeCat = b.dataset.cat; renderModalContent(); };
    });
    backdropEl.querySelectorAll("[data-skin]").forEach(b => {
      b.onclick = () => { state.equipped.skin = b.dataset.skin; saveState(); renderModalContent(); };
    });
    backdropEl.querySelectorAll("[data-bodyshape]").forEach(b => {
      b.onclick = () => { state.equipped.bodyShape = b.dataset.bodyshape; saveState(); renderModalContent(); };
    });
    backdropEl.querySelectorAll("[data-eyecolor]").forEach(b => {
      b.onclick = () => { state.equipped.eyeColor = b.dataset.eyecolor; saveState(); renderModalContent(); };
    });
    backdropEl.querySelectorAll("[data-haircolor]").forEach(b => {
      b.onclick = () => { state.equipped.hairColor = b.dataset.haircolor; saveState(); renderModalContent(); };
    });
    backdropEl.querySelectorAll("[data-item]").forEach(b => {
      b.onclick = () => {
        const item = (CATALOG[b.dataset.incat] || []).find(i => i.id === b.dataset.item);
        if (item) selectOrBuyItem(b.dataset.incat, item);
      };
    });
  }

  /* ── 13. Exporteer avatar als 500×500 PNG ── */
  function exportAvatarPNG() {
    const svgString = renderAvatarSVG();
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 500;
      canvas.height = 500;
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

  /* ── 14. Reset (handig voor demoMode / testpagina) ── */
  function resetProgress() {
    state = createDefaultState();
    saveState();
    if (backdropEl) renderModalContent();
    showToast("🔄", "Opnieuw begonnen", "Voortgang en munten zijn gereset.");
  }

  /* ── 15. Publieke API ── */
  global.SpaansAvatar = {
    init(options = {}) {
      cfg = { ...cfg, ...options };
      state = loadState();
      if (cfg.demoMode && state.coins < 50) state.coins = 120;
      saveState();
      return getPublicState();
    },
    mountWidget,
    openStudioModal,
    closeStudioModal,
    awardPoints,
    unlockBadge,
    exportAvatarPNG,
    getState: getPublicState,
    renderSVG: renderAvatarSVG,
    reset: resetProgress
  };
})(window);
