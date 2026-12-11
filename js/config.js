/* ============================================================
   LANVP — Les Anges Ne Volent Pas
   ВСЕ настройки сайта живут здесь. Правь только этот файл.
   ============================================================ */
window.LANVP_CONFIG = {
  clanName: "Les Anges Ne Volent Pas",
  tag: "LANVP",          // приписка участника
  probationTag: "ANGES", // приписка испытательного срока

  // Счётчик участников. null или "-" — покажет прочерк.
  // membersApprox: true — перед числом покажется «~» (примерное количество).
  membersCount: 184,
  membersApprox: true,

  // Музыка на сайте. Положи mp3 в assets/music/ и впиши путь. volume — громкость от 0 до 1.
  // Браузеры не дают играть звуку сами по себе: музыка включается при первом клике на странице,
  // а кнопка с эквалайзером под меню выключает и включает только музыку (выбор запоминается).
  music: { file: "assets/music/pyrokinesis.mp3", volume: 0.08 },

  // Звуки интерфейса (клик, окна, название, «Вступить»): удар, шорох кисти, колокол. Синтезируются в браузере, файлов не нужно.
  // Звучат всегда, кнопка музыки их не выключает. volume — громкость от 0 до 1; enabled: false — выключить совсем.
  sfx: { enabled: true, volume: 0.35 },

  // Кнопка «Вступить» убегает от нажатия мышью, как кнопка выхода в MiSide (только на компьютере с мышью).
  // dodges — сколько нажатий она убегает, потом «сдастся» и вернётся на место — и следующее нажатие откроет окно.
  // -1 — убегает всегда (тогда открыть можно только с клавиатуры: Tab → Enter). enabled: false — выключить совсем.
  runAway: { enabled: true, dodges: 7 },

  // Ссылка на анкетницу. Пока пусто — кнопка будет неактивна.
  applicationUrl: "",

  // Кнопки в окне «Вступить»
  links: {
    telegram: "https://t.me/LANVP_COS",
    discord:  "https://discord.gg/NwN7Bt6bYd"
  },

  // Подпись автора сайта (еле заметная, в левом нижнем углу). Клик открывает окно с контактами:
  // telegram — ник без @ (откроется ссылка), discord — ник (Discord не даёт ссылок на ники, поэтому он копируется).
  author: { name: "TheKuCJloTa", telegram: "CWS_Raiq_Enjoyer", discord: "zzeffffezz_33917" },

  leaders: [
    { name: "Alastor", role: "Лидер" },
    { name: "Tokz",    role: "Лидер" },
    { name: "Tamik",   role: "Лидер" }
  ],

  // Союзы, нейтралы и враги (оформлены одинаково; у врагов вместо leader — note: комментарий). Скины клана: положи картинки в assets/allies/<id>/ и перечисли в skins:
  //   skins: [ { name: "Скин 1", file: "assets/allies/avalon/1.jpg" } ]
  // leader: "" — лидер неизвестен (покажется меняющаяся надпись).
  relations: {
    allies: [
      { id: "avalon", tags: "AVA / AVALON", name: "AVALON", leader: "@To_mor1",
        // фон: основной тёмный #111216 + тёмные тона (#15161a, #191c23), акценты: #323441, #000153, #0b1865, #2323b8, светлый: #fffefc
        theme: ["#111216", "#15161a", "#191c23", "#323441", "#000153", "#0b1865", "#2323b8", "#fffefc", "#2323b8", "#2323b8"],
        nameColor: ["#2323b8", "#fffefc"],
        skins: [
          { name: "AVA — Galtekron", file: "assets/skins/ava1.png" },
          { name: "AVA — Magnacetus", file: "assets/skins/ava2.png" },
          { name: "AVA — Morthorax", file: "assets/skins/ava3.png" }
        ] },
      { id: "sot", tags: "SOT", name: "SWORD OF THERMIS", leader: "@Polly_0079",
        // фон: глубокий тёмно-зелёный / тёмный янтарь (#0f2419, #2e4a28, #391903), акценты: #2c561a, #6a2d08, #a45314, #fe8405, свечение и светлые: #fcd402, #fcfd5a, #fdfba8
        theme: ["#0f2419", "#2e4a28", "#391903", "#2c561a", "#6a2d08", "#a45314", "#fe8405", "#fdfba8", "#fcd402", "#fcfd5a"],
        nameColor: ["#fe8405", "#fcfd5a"],
        skins: [
          { name: "SOT — Sang Toare", file: "assets/skins/sot1.jpg" },
          { name: "SOT — Okiamano", file: "assets/skins/sot2.jpg" },
          { name: "SOT — Oxytalis", file: "assets/skins/sot3.jpg" }
        ] },
      { id: "kor", tags: "KOR", name: "KING OF REQUEIM", leader: "",
        // фон: глубокий тёмно-фиолетовый / почти чёрный (#12091d, #1e0f30, #2b1642), акценты: #4b2478, #7332b8, #9c47e8, свечение и светлые: #b86bff, #dfb8ff
        theme: ["#12091d", "#1e0f30", "#2b1642", "#4b2478", "#7332b8", "#9c47e8", "#b86bff", "#dfb8ff", "#b86bff", "#9c47e8"],
        nameColor: ["#b86bff", "#dfb8ff"],
        skins: [
          { name: "KOR — Venuella", file: "assets/skins/kor1.jpg" },
          { name: "KOR — Feral Korathos", file: "assets/skins/kor2.jpg" },
          { name: "KOR — Boreal Warden", file: "assets/skins/kor3.jpg" }
        ] },
      { id: "bellanity", tags: "BNTY / BELLANITY", name: "BELLANITY", leader: "",
        // фон: глубокий угольно-чёрный и тёмный дымчато-серый (#09090b, #141418, #1f1e26), акценты и детали: #3d3b4a, #5c576e, #7d7491, лавандово-серый и светлый: #a89bb8, #cfc4dc
        theme: ["#09090b", "#141418", "#1f1e26", "#3d3b4a", "#5c576e", "#7d7491", "#a89bb8", "#cfc4dc", "#a89bb8", "#7d7491"],
        nameColor: ["#a89bb8", "#cfc4dc"],
        skins: [
          { name: "BNTY — Korathos", file: "assets/skins/bnty1.png" },
          { name: "BNTY — Valkyrie", file: "assets/skins/bnty2.png" },
          { name: "BNTY — Novus Warden", file: "assets/skins/bnty3.png" },
          { name: "BNTY — Eigion Warden", file: "assets/skins/bnty4.png" }
        ] },
      { id: "ter", tags: "TER", name: "Tarnished Empire Rising", leader: "@UlymerTG",
        // фон: глубокий тёмно-бордовый / дымчато-угольный (#140908, #260d0a, #3d120c), акценты: #6e1810, #a62614, #d96b18, золотистый и светлый: #f2b729, #fff7e6
        theme: ["#140908", "#260d0a", "#3d120c", "#6e1810", "#a62614", "#d96b18", "#f2b729", "#fff7e6", "#d96b18", "#f2b729"],
        nameColor: ["#d96b18", "#f2b729"],
        skins: [
          { name: "TER — Venuella", file: "assets/skins/ter1.jpg" },
          { name: "TER — Kendyll", file: "assets/skins/ter2.jpg" },
          { name: "TER — Banishi", file: "assets/skins/ter3.jpg" },
          { name: "TER — Vaumora", file: "assets/skins/ter4.jpg" }
        ] },
      { id: "rmpt", tags: "RMPT", name: "REIGN OF MIGHTY PHOENIX TAMOLARS", leader: "",
        // фон: глубокий тёмно-изумрудный и лесной (#071712, #0d261d, #143628), акценты: #1f5c43, #288a62, #38c488, мятный и светлый: #6ef2b4, #c8ffe4
        theme: ["#071712", "#0d261d", "#143628", "#1f5c43", "#288a62", "#38c488", "#6ef2b4", "#c8ffe4", "#38c488", "#6ef2b4"],
        nameColor: ["#38c488", "#6ef2b4"],
        skins: [
          { name: "RMPT — Korathos", file: "assets/skins/rmpt1.jpg" },
          { name: "RMPT — Geortharoc", file: "assets/skins/rmpt2.jpg" },
          { name: "RMPT — Abyssal Geortharoc", file: "assets/skins/rmpt3.jpg" },
          { name: "RMPT — Kavouradis", file: "assets/skins/rmpt4.jpg" }
        ] },
      { id: "yakuza", tags: "YAKZ", name: "YAKUZA", leader: "",
        // фон: глубокий ночной синий / тёмный индиго (#070d1f, #0d1a3a, #152b5c), акценты: #1d4ed8, #2563eb, #2979ff, ярко-голубой и ледяной светлый: #4da6ff, #bae6fd
        theme: ["#070d1f", "#0d1a3a", "#152b5c", "#1d4ed8", "#2563eb", "#2979ff", "#4da6ff", "#bae6fd", "#2979ff", "#4da6ff"],
        nameColor: ["#2979ff", "#bae6fd"],
        skins: [
          { name: "YAKZ — Venuella", file: "assets/skins/yakz1.jpg" },
          { name: "YAKZ — Korathos", file: "assets/skins/yakz2.jpg" },
          { name: "YAKZ — Valkyrie", file: "assets/skins/yakz3.jpg" }
        ] },
      { id: "ruina", tags: "RUINA / RNA", name: "RUINA", leader: "@EmmMyauso",
        // фон: чёрный центр эмблемы + тёмные тона (#09090b, #171416, #281517), акценты: #5c1f1a, #9e2c22, #d4822a, светлые / эмблема: #e5dfd7, #f7f5f0
        theme: ["#09090b", "#171416", "#281517", "#5c1f1a", "#9e2c22", "#d4822a", "#e5dfd7", "#f7f5f0", "#c83728", "#e5dfd7"],
        nameColor: ["#e5dfd7", "#d4822a"],
        collage: {
          base: "assets/skins/ruina.png",
          avatar: "assets/skins/ruina0.png",
          corners: [
            { index: 1, pos: "tl", file: "assets/skins/ruina1.png", name: "RAINA — Левый-верхний" },
            { index: 2, pos: "tr", file: "assets/skins/ruina2.png", name: "RAINA — Правый-верхний" },
            { index: 3, pos: "br", file: "assets/skins/ruina3.png", name: "RAINA — Правый нижний" },
            { index: 4, pos: "bl", file: "assets/skins/ruina4.png", name: "RAINA — Левый-нижний" }
          ]
        },
        skins: [] },
      { id: "brd", tags: "BRD", name: "BIRDS ROYAL DAWN", leader: "",
        // палитра: тёмный фон ×3 (винный → угольно-тёмный → тёмно-лесной), акценты ×3 (бордовый, тёмно-синий, глубокий зелёный), светлые ×2 (песочно-золотой, кремовый), 9-й — изумруд/свечение, 10-й — тёплое золото/рамка
        theme: ["#1b0b0d", "#141210", "#09170f", "#5e1922", "#1e3a8a", "#1b5e36", "#e2b254", "#f4ecd8", "#34b868", "#c99b42"],
        nameColor: ["#e2b254", "#f4ecd8"],
        skins: [
          { name: "BRD — Reeox", file: "assets/skins/brd1.jpg" },
          { name: "BRD — Fellisio", file: "assets/skins/brd2.jpg" },
          { name: "BRD — Cavengauu", file: "assets/skins/brd3.jpg" }
        ] }
    ],
    neutrals: [
      { id: "cop", tags: "COP", name: "Constellation of Predators", leader: "@NoobBurmalda",
        theme: ["#04070e", "#0d182c", "#19253b", "#2b374f", "#4a63a6", "#5374c1", "#88aee9", "#b6dbfd", "#97beeb", "#f4f7f1"],
        nameColor: ["#88aee9", "#dacbe9"],
        skins: [
          { name: "COP — Admin skin", file: "assets/skins/cop1.jpg" },
          { name: "COP — Member skin", file: "assets/skins/cop2.jpg" },
          { name: "COP — Skins", file: "assets/skins/cop3.jpg" }
        ] },
      { id: "giowr", tags: "GIOWr / 1GIOWr1", name: "The gluttony of withered roses", leader: "@Ma33ilLA",
        theme: ["#26192c", "#3c0a2f", "#4d2a50", "#6f3c5c", "#cd6983", "#e183a0", "#eb99b5", "#e9c5c8", "#e854a8", "#e1a4b6"],
        nameColor: ["#e183a0", "#e9c5c8"],
        skins: [
          { name: "GIOWr — Skins", file: "assets/skins/giowr.png" },
          { name: "GIOWr — Sigmatox", file: "assets/skins/giowr1.jpg" },
          { name: "GIOWr — Xenolif", file: "assets/skins/giowr2.jpg" },
          { name: "GIOWr — Valkyrie", file: "assets/skins/giowr3.jpg" },
          { name: "GIOWr — Isolun", file: "assets/skins/giowr4.jpg" },
          { name: "GIOWr — Heiboktoruk", file: "assets/skins/giowr5.jpg" }
        ] },
      { id: "spla", tags: "SpLa", name: "Spellbinding Lavender", leader: "@M1ntXXX",
        // фон: глубокий тёмно-фиолетовый / почти чёрный (#342150, #16183f, #090a1f), акценты: #0b215d, #1a396f, #254893, #4f377d, светлые / обводка: #3470b0, #928aad
        theme: ["#342150", "#16183f", "#090a1f", "#0b215d", "#1a396f", "#254893", "#4f377d", "#928aad", "#3470b0", "#3470b0"],
        nameColor: ["#928aad", "#3470b0"],
        skins: [
          { name: "SpLa — Nolumoth", file: "assets/skins/spla1.jpg" }
        ] },
      { id: "acmoon", tags: "AcMOON", name: "Artic Moon", leader: "@crimless",
        // палитра: фон ×3 (градиент: беловатый → серо-фиолетовый → чёрный), акценты ×3 (серо-фиолетовый, дымчатый, серо-голубой), светлые ×2 (ледяной голубой, белёсый), 9-й — серый (свечение, наведение), 10-й — рамка арта
        theme: ["#cfd8e7", "#5c5c78", "#0b0b0d", "#747385", "#989aa6", "#42425a", "#42425a", "#747385", "#b1b1b9", "#bfcacc"],
        skins: [
          { name: "AcMOON — Galiryn", file: "assets/skins/acmoon1.jpg" },
          { name: "AcMOON — Angelic Warden", file: "assets/skins/acmoon2.jpg" }
        ] },
      { id: "varu", tags: "VARU", name: "The Emerald Dominion of Pikvaru", leader: "@liwkik",
        // палитра: фон ×3 (градиент: тёмно-зелёный → зелёный → синий, как на скинах), акценты ×3 (зелёные), светлые ×2 (лаймовый, мятный), 9-й — яркий зелёный (свечение, наведение), 10-й — синий (рамка арта)
        theme: ["#09221c", "#123f26", "#00037f", "#177c15", "#219b17", "#46a814", "#6ed129", "#bee9be", "#40cc24", "#0504b0"],
        nameColor: ["#bee9be", "#6ed129"],
        skins: [
          { name: "VARU — Korathos", file: "assets/skins/varu1.jpg" },
          { name: "VARU — Angelic Warden", file: "assets/skins/varu2.jpg" },
          { name: "VARU — Novus Warden", file: "assets/skins/varu3.jpg" },
          { name: "VARU — Galtekron", file: "assets/skins/varu4.jpg" }
        ] },
      { id: "dfl", tags: "DFL", name: "Double Fedora Lovers", leader: "@mrYarii",
        // палитра: фон ×3 (градиент: тёмное золото → серо-синий → почти чёрный), акценты ×3 (золотые), светлые ×2 (светлое золото), 9-й — золото (свечение, наведение), 10-й — медь (рамка арта)
        theme: ["#634516", "#353d4a", "#121315", "#b17a1f", "#ddad29", "#ddad29", "#e3ce65", "#e3ce65", "#ddad29", "#b17a1f"],
        skins: [
          { name: "DFL — Korathos", file: "assets/skins/dfl1.jpg" },
          { name: "DFL — Aeries", file: "assets/skins/dfl2.jpg" }
        ] },
      { id: "rsp", tags: "RSP", name: "Rising Star Paradise", leader: "@Duper_Ars",
        // фон: глубокий тёмно-фиолетовый / чёрный (#631046, #360aba, #04070e), акценты: #2408a2, #4e0dc1, #4e42aa, #8220ca, #a31176, светлые / обводка: #87abf3, #d2fafc
        theme: ["#631046", "#360aba", "#04070e", "#2408a2", "#4e0dc1", "#4e42aa", "#8220ca", "#a31176", "#87abf3", "#d2fafc"],
        nameColor: ["#87abf3", "#d2fafc"],
        skins: [
          { name: "RSP — Turrim, Coniferon, Feral Korathos, Boreal Warden", file: "assets/skins/rsp1.jpg" }
        ] },
      { id: "ifu", tags: "IFu", name: "Illusion du Firmament Uni", leader: "@Avienn_3fps",
        theme: ["#4d1931", "#742644", "#9d2745", "#ad1911", "#c43a13", "#e0541a", "#e6b744", "#efebea", "#e55a1a", "#67c5e1"],
        nameColor: ["#e0541a", "#e6b744"],
        skins: [
          { name: "IFu — Vorpalus", file: "assets/skins/ifu1.jpg" },
          { name: "IFu — Eigion Warden", file: "assets/skins/ifu2.jpg" },
          { name: "IFu — Zarrax", file: "assets/skins/ifu3.jpg" }
        ] },
    ],
    enemies: [
      { id: "wef", tags: "WEF / IWEFI", name: "WYWERNS OF THE ETERNAL FOREST", note: "Доживают последние дни. Распад близок.", noteEn: "Living out their final days. Collapse is near.",
        theme: ["#17302a", "#183a30", "#185a42", "#1a705a", "#1d8169", "#54b58c", "#8ee3bf", "#daceb9"],
        nameColor: ["#54b58c", "#8ee3bf"],
        skins: [
          { name: "WEF — Official member", file: "assets/skins/wef1.jpg" },
          { name: "IWEFI — Probation member", file: "assets/skins/wef2.jpg" }
        ] },
      { id: "triad", tags: "TRIAD", name: "TRIAD OF THE PHOENIXES", note: "Более не хотят сражаться, ищут мира.", noteEn: "No longer wish to fight, seeking peace.",
        theme: ["#121131", "#141266", "#0f1585", "#0f1fbb", "#282ac2", "#1653c6", "#2794e5", "#b6c2ba", "#1978e9"],
        nameColor: ["#2794e5", "#b6c2ba"],
        skins: [
          { name: "TRIAD — Venuella", file: "assets/skins/triad1.jpg" },
          { name: "TRIAD — Novus", file: "assets/skins/triad2.jpg" },
          { name: "TRIAD — Boreal", file: "assets/skins/triad3.jpg" }
        ] },
      { id: "sclk", tags: "SCLK", name: "The Festive City of Silence", note: "Доживают последние дни, прячась от нас.", noteEn: "Living out their final days, hiding from us.",
        theme: ["#0c0f10", "#101e2b", "#102a41", "#0f3655", "#0d3d5d", "#0e9691", "#4ad7c9", "#b0afa5", "#0e5176", "#516570"],
        nameColor: ["#53d5d3", "#a9c5a8"],
        skins: [
          { name: "SCLK — Member", file: "assets/skins/sclk1.jpg" },
          { name: "SCLK — Trial", file: "assets/skins/sclk2.jpg" }
        ] },
      { id: "exile", tags: "EXILE", name: "Wrath Of The Exiled", note: "Более менее активный враг, но все еще слабый.", noteEn: "A somewhat active enemy, yet still weak.",
        // палитра: тёмный фон ×3 (чёрно-синий → вино), акценты ×3 (кровавые), светлые ×2, 9-й — яркий красный для свечения, 10-й — приглушённый синий
        theme: ["#06060e", "#202142", "#2e0912", "#610a0c", "#820203", "#bc100a", "#e5564b", "#c8d2e2", "#bc100a", "#2c4765"],
        nameColor: ["#e5564b", "#c8d2e2"],
        skins: [
          { name: "EXILE — Venuella", file: "assets/skins/exile1.jpg" },
          { name: "EXILE — Feral Korathos", file: "assets/skins/exile2.jpg" },
          { name: "EXILE — Coniferon", file: "assets/skins/exile3.jpg" },
          { name: "EXILE — Lucensia", file: "assets/skins/exile4.jpg" }
        ] },
      { id: "prax", tags: "PRAX", name: "PRAEXIS", note: "Слабоваты, иногда можем сражаться на одной стороне.", noteEn: "Rather weak; occasionally we can fight on the same side.",
        theme: ["#191c23", "#251b4a", "#3e2696", "#3b2db4", "#543bc0", "#543bc0", "#e9e4dc", "#e9e4dc", "#0c05d2", "#543bc0"],
        nameColor: ["#543bc0", "#e9e4dc"],
        skins: [
          { name: "PRAX — Venuella", file: "assets/skins/prax1.jpg" },
          { name: "PRAX — Feral Korathos", file: "assets/skins/prax2.jpg" },
          { name: "PRAX — Boreal Warden", file: "assets/skins/prax3.jpg" }
        ] },
      { id: "drim", tags: "DRIM", name: "THE DREAMLESS IMPERIUM", note: "Решили предать нас, и теперь поплатятся.", noteEn: "Chose to betray us, and now they will pay the price.",
        // палитра: фон ×3 (чёрный → тёмно-синий → намёк бордо), акценты ×3 (синий, серо-синий, красный), светлые ×2 (голубой, белый), 9-й — синий (свечение, наведение), 10-й — рамка арта
        theme: ["#040406", "#090b14", "#5a0e23", "#225ee0", "#637b9d", "#c10839", "#8eb8d9", "#f7feff", "#225ee0", "#637b9d"],
        nameColor: "#f7feff",
        skins: [
          { name: "DRIM — Feral Korathos", file: "assets/skins/drim1.jpg" },
          { name: "DRIM — Valkyrie", file: "assets/skins/drim2.jpg" },
          { name: "DRIM — Geortharoc", file: "assets/skins/drim3.jpg" }
        ] }
    ]
  },

  // Витрина на главном экране: арты и фото со сходок, меняются по кругу.
  // Добавь файл в assets/gallery/ и впиши строку { name, file }. Клик по витрине открывает окно «Арты».
  showcase: [
    { file: "assets/gallery/art1.jpg" },
    { file: "assets/gallery/art2.jpg" },
    { file: "assets/gallery/art3.jpg" },
    { file: "assets/gallery/art4.jpg" },
    { file: "assets/gallery/art5.jpg" },
    { file: "assets/gallery/art6.jpg" },
    { file: "assets/gallery/art7.jpg" },
    { file: "assets/gallery/art8.jpg" },
    { file: "assets/gallery/art9.jpg" },
    { file: "assets/gallery/art10.jpg" },
    { file: "assets/gallery/art11.jpg" },
    { file: "assets/gallery/art12.jpg" },
    { file: "assets/gallery/art13.jpg" },
    { file: "assets/gallery/art14.jpg" },
    { file: "assets/gallery/art15.jpg" },
    { file: "assets/gallery/art16.jpg" },
    { file: "assets/gallery/art17.jpg" },
    { file: "assets/gallery/art18.jpg" },
    { file: "assets/gallery/art19.jpg" },
    { file: "assets/gallery/art20.jpg" },
    { file: "assets/gallery/photo1.jpg" },
    { file: "assets/gallery/photo2.jpg" },
    { file: "assets/gallery/photo3.jpg" },
    { file: "assets/gallery/photo4.jpg" },
    { file: "assets/gallery/photo5.jpg" },
    { file: "assets/gallery/photo6.jpg" },
    { file: "assets/gallery/win1.jpg" },
    { file: "assets/gallery/win2.jpg" },
    { file: "assets/gallery/win3.jpg" },
    { file: "assets/gallery/win4.jpg" }
  ],

  // Видео при нажатии на «Вступить» (после окончания открывается окно со ссылками)
  joinVideo: {
    file: "assets/video/video1.mp4",
    fallback: "assets/gallery/video1.mp4"
  },

  // Падающие лепестки на фоне (PNG из assets/petals/<папка>/<префикс>N.png, N от 1 до count).
  // Добавил новые лепестки в папку — увеличь count. weight — как часто выпадает этот вид.
  petals: {
    total: 28,   // сколько лепестков летает одновременно
    sets: [
      { dir: "assets/petals/red",     prefix: "rpetal", count: 13, weight: 3, size: [18, 36] },
      { dir: "assets/petals/blossom", prefix: "bpetal", count: 17, weight: 3, size: [14, 28] }
    ]
  },

  // Скины: положи картинки в assets/skins/ и перечисли здесь.
  // Если файла нет — на его месте покажется заглушка.
  // group: "lanvp" — участники, "anges" — испытательный срок
  skins: [
    { name: "LANVP · I",   file: "assets/skins/lanvp-1.jpg", group: "lanvp", note: "" },
    { name: "LANVP · II",  file: "assets/skins/lanvp-2.jpg", group: "lanvp", note: "" },
    { name: "LANVP · III", file: "assets/skins/lanvp-3.jpg", group: "lanvp", note: "" },
    { name: "ANGES · I",   file: "assets/skins/anges-1.jpg", group: "anges", note: "" },
    { name: "ANGES · II",  file: "assets/skins/anges-2.jpg", group: "anges", note: "" },
    { name: "ANGES · III", file: "assets/skins/anges-3.jpg", group: "anges", note: "" }
  ]
};
