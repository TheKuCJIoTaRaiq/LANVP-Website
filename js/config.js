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
      { id: "avalon", tags: "AVA / AVALON", name: "AVALON", leader: "@To_mor1", skins: [] },
      { id: "sot", tags: "SOT", name: "SWORD OF THERMIS", leader: "@Polly_0079", skins: [] },
      { id: "kor", tags: "KOR", name: "KING OF REQUEIM", leader: "", skins: [] },
      { id: "bellanity", tags: "BNTY / BELLANITY", name: "BELLANITY", leader: "", skins: [] },
      { id: "ter", tags: "TER", name: "Tarnished Empire Rising", leader: "@UlymerTG", skins: [] },
      { id: "rmpt", tags: "RMPT", name: "REIGN OF MIGHTY PHOENIX TAMOLARS", leader: "", skins: [] },
      { id: "yakuza", tags: "YAKZ", name: "YAKUZA", leader: "", skins: [] },
      { id: "ruina", tags: "RUINA / RUIN / RNA / RUiNA / ruina", name: "RUINA", leader: "@EmmMyauso", skins: [] },
      { id: "brd", tags: "BRD", name: "BIRDS ROYAL DAWN", leader: "", skins: [] }
    ],
    neutrals: [
      { id: "cop", tags: "COP", name: "Constellation of Predators", leader: "@NoobBurmalda", skins: [] },
      { id: "giowr", tags: "GIOWr / 1GIOWr1", name: "The gluttony of withered roses", leader: "@Ma33ilLA", skins: [] },
      { id: "spla", tags: "SpLa", name: "Spellbinding Lavender", leader: "@M1ntXXX", skins: [] },
      { id: "acmoon", tags: "AcMOON", name: "Artic Moon", leader: "@crimless", skins: [] },
      { id: "varu", tags: "VARU", name: "The Emerald Dominion of Pikvaru", leader: "@liwkik", skins: [] },
      { id: "dfl", tags: "DFL", name: "Double Fedora Lovers", leader: "@mrYarii", skins: [] },
      { id: "rsp", tags: "RSP", name: "Rising Star Paradise", leader: "@Duper_Ars", skins: [] },
      { id: "ifu", tags: "IFu", name: "Illusion du Firmament Uni", leader: "@Avienn_3fps", skins: [] }
    ],
    enemies: [
      { id: "wef", tags: "WEF / IWEFI", name: "WYWERNS OF THE ETERNAL FOREST", note: "Доживают последние дни. Распад близок.",
        // палитра вкладки (тёмный → светлый): фон ×3, акценты ×3, светлый ×2
        theme: ["#17302a", "#183a30", "#185a42", "#1a705a", "#1d8169", "#54b58c", "#8ee3bf", "#daceb9"],
        skins: [
          { name: "WEF — Official member", file: "assets/skins/wef1.jpg" },
          { name: "IWEFI — Probation member", file: "assets/skins/wef2.jpg" }
        ] },
      { id: "triad", tags: "TRIAD", name: "TRIAD OF THE PHOENIXES", note: "Более не хотят сражаться, ищут мира.",
        // палитра вкладки: 8 цветов как у WEF + необязательный 9-й (яркий синий для свечения и наведения)
        theme: ["#121131", "#141266", "#0f1585", "#0f1fbb", "#282ac2", "#1653c6", "#2794e5", "#b6c2ba", "#1978e9"],
        nameColor: "#ffffff",                       // цвет названия: один цвет или два (градиент слева направо)
        skins: [
          { name: "TRIAD — Venuella", file: "assets/skins/triad1.jpg" },
          { name: "TRIAD — Novus", file: "assets/skins/triad2.jpg" },
          { name: "TRIAD — Boreal", file: "assets/skins/triad3.jpg" }
        ] },
      { id: "sclk", tags: "SCLK", name: "The Festive City of Silence", note: "Доживают последние дни, прячась от нас.",
        // палитра: 8 основных + необязательные 9-й и 10-й (hover/свечение и приглушённый тон)
        theme: ["#0c0f10", "#101e2b", "#102a41", "#0f3655", "#0d3d5d", "#0e9691", "#4ad7c9", "#b0afa5", "#0e5176", "#516570"],
        nameColor: ["#53d5d3", "#a9c5a8"],
        skins: [
          { name: "SCLK — Member", file: "assets/skins/sclk1.jpg" },
          { name: "SCLK — Trial", file: "assets/skins/sclk2.jpg" }
        ] },
      { id: "exile", tags: "EXILE", name: "Wrath Of The Exiled", note: "Более менее активный враг, но все еще слабый.",
        // палитра: тёмный фон ×3 (чёрно-синий → вино), акценты ×3 (кровавые), светлые ×2, 9-й — яркий красный для свечения, 10-й — приглушённый синий
        theme: ["#06060e", "#202142", "#2e0912", "#610a0c", "#820203", "#bc100a", "#e5564b", "#c8d2e2", "#bc100a", "#2c4765"],
        nameColor: ["#e5564b", "#c8d2e2"],
        skins: [
          { name: "EXILE — Venuella", file: "assets/skins/exile1.jpg" },
          { name: "EXILE — Feral Korathos", file: "assets/skins/exile2.jpg" },
          { name: "EXILE — Coniferon", file: "assets/skins/exile3.jpg" },
          { name: "EXILE — Lucensia", file: "assets/skins/exile4.jpg" }
        ] },
      { id: "prax", tags: "PRAX", name: "PRAEXIS", note: "Слабоваты, иногда можем сражаться на одной стороне.", skins: [] },
      { id: "drim", tags: "DRIM", name: "THE DREAMLESS IMPERIUM", note: "Решили предать нас, и теперь поплатятся.", skins: [] }
    ]
  },

  // Витрина на главном экране: арты и фото со сходок, меняются по кругу.
  // Добавь файл в assets/gallery/ и впиши строку { name, file }. Клик по витрине открывает окно «Арты».
  showcase: [
    { name: "Арт 1", file: "assets/gallery/art1.jpg" },
    { name: "Арт 2", file: "assets/gallery/art2.jpg" },
    { name: "Арт 3", file: "assets/gallery/art3.jpg" },
    { name: "Арт 4", file: "assets/gallery/art4.jpg" },
    { name: "Арт 5", file: "assets/gallery/art5.jpg" },
    { name: "Арт 6", file: "assets/gallery/art6.jpg" },
    { name: "Арт 7", file: "assets/gallery/art7.jpg" },
    { name: "Арт 8", file: "assets/gallery/art8.jpg" },
    { name: "Арт 9", file: "assets/gallery/art9.jpg" },
    { name: "Арт 10", file: "assets/gallery/art10.jpg" },
    { name: "Арт 11", file: "assets/gallery/art11.jpg" },
    { name: "Арт 12", file: "assets/gallery/art12.jpg" },
    { name: "Арт 13", file: "assets/gallery/art13.jpg" },
    { name: "Арт 14", file: "assets/gallery/art14.jpg" },
    { name: "Арт 15", file: "assets/gallery/art15.jpg" },
    { name: "Арт 16", file: "assets/gallery/art16.jpg" },
    { name: "Арт 17", file: "assets/gallery/art17.jpg" },
    { name: "Фото 1", file: "assets/gallery/photo1.jpg" },
    { name: "Фото 2", file: "assets/gallery/photo2.jpg" }
  ],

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
