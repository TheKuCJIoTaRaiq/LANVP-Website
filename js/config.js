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

  // Союзы / Нейтралы / Враги — добавляй кланы объектами { name, note, url }
  relations: {
    allies:   [],
    neutrals: [],
    enemies:  []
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
