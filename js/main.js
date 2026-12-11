(function () {
  "use strict";
  var C = window.LANVP_CONFIG;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // главный экран выезжает плавно: класс ready включает анимации появления (см. css, «Появление главного экрана»)
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.add("ready"); }); });

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Если файла нет, пробуем то же имя с другим расширением (.png ↔ .jpg) ---------- */
  function altSrc(s) {
    s = s || "";
    if (/\.png$/i.test(s)) return s.replace(/\.png$/i, ".jpg");
    if (/\.jpe?g$/i.test(s)) return s.replace(/\.jpe?g$/i, ".png");
    return null;
  }
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && !t.dataset.alt) {
      var a = altSrc(t.getAttribute("src"));
      if (a) { t.dataset.alt = "1"; t.src = a; }
    }
  }, true);

  /* ---------- Тихие звуки интерфейса (синтезируются, файлов не нужно) ---------- */
  var SFXC = C.sfx || {};
  var activated = false, actx = null, master = null;
  var AC = window.AudioContext || window.webkitAudioContext;
  ["pointerdown", "keydown", "touchend"].forEach(function (t) {
    addEventListener(t, function () { activated = true; }, { capture: true, passive: true });
  });
  function audio() {                              // звук возможен только после первого действия пользователя
    if (!AC || SFXC.enabled === false || !activated) return null;
    if (!actx) {
      actx = new AC(); master = actx.createGain();
      master.gain.value = typeof SFXC.volume === "number" ? SFXC.volume : 0.7;
      master.connect(actx.destination);
    }
    if (actx.state === "suspended") actx.resume();
    return actx;
  }
  function tone(f, dur, vol, o) {
    var a = audio(); if (!a) return; o = o || {};
    var t0 = a.currentTime + (o.delay || 0);
    var osc = a.createOscillator(), g = a.createGain(), lp = a.createBiquadFilter();
    osc.type = o.type || "sine";
    osc.frequency.setValueAtTime(f, t0);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + dur);
    lp.type = "lowpass"; lp.frequency.value = o.lp || 2200;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(lp); lp.connect(g); g.connect(master);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }
  function swish(dur, vol, from, to, q, delay) {  // шорох из шума: кисть, бумага, перья
    var a = audio(); if (!a) return;
    var n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    var src = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain(), t0 = a.currentTime + (delay || 0);
    src.buffer = buf; bp.type = "bandpass"; bp.Q.value = q || 1.2;
    bp.frequency.setValueAtTime(from, t0); bp.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(bp); bp.connect(g); g.connect(master); src.start(t0);
  }
  function bell(f, dur, vol, delay) {             // колокол: несколько негармоничных обертонов, долго затухает
    var a = audio(); if (!a) return;
    var t0 = a.currentTime + (delay || 0);
    [[1, 1], [2.01, .5], [2.76, .35], [4.07, .18], [5.4, .1]].forEach(function (p) {
      var osc = a.createOscillator(), g = a.createGain();
      osc.type = "sine"; osc.frequency.value = f * p[0];
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol * p[1], t0 + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur / (1 + p[0] * 0.35));
      osc.connect(g); g.connect(master); osc.start(t0); osc.stop(t0 + dur + 0.05);
    });
  }
  var lastHover = 0;
  var sfx = {
    hover:  function () { var n = Date.now(); if (n - lastHover < 90) return; lastHover = n; swish(.08, .13, 3600, 2400, 3); },   // шорох бумаги
    click:  function () { tone(190, .15, .17, { to: 62, lp: 600 }); swish(.045, .12, 4200, 2600, 3); },                      // глухой удар
    open:   function () { swish(.32, .2, 350, 1700, .9); bell(262, 1.2, .05, .05); },                                          // взмах и колокол
    close:  function () { swish(.24, .16, 1700, 320, .9); tone(130, .2, .1, { to: 60, lp: 500 }); },
    logo:   function () { bell(196, 2, .07); bell(294, 1.8, .045, .06); swish(.5, .12, 300, 1400, .8); },                     // гонг
    step:   function (n, back) { swish(.11, .22, back ? 2000 : 3200, back ? 3200 : 2000, 3); tone(240 + n * 30, .06, .04, { type: "triangle", lp: 900 }); }, // мазок кисти
    dodge:  function () { swish(.12, .4, 900, 3200, 1.2); swish(.14, .32, 1300, 4600, 1.2, .07); },                          // взмах крыльев
    caught: function () { bell(175, 1.4, .08); tone(90, .45, .1, { to: 62, lp: 400 }); }
  };
  window.LANVP_SFX = sfx;                         // для проверки в консоли: LANVP_SFX.click()

  /* ---------- Счётчик участников ---------- */
  var num = $("#members-count");
  var mc = C.membersCount;
  if (typeof mc === "number") num.textContent = (C.membersApprox ? "~" : "") + mc;
  else if (typeof mc === "string" && mc.trim()) num.textContent = mc.trim();
  else num.textContent = "-";

  /* ---------- Переключение языка RU / ENG ---------- */
  var LKEY = "lanvp-lang";
  var lang = "ru";
  try {
    var savedLang = localStorage.getItem(LKEY);
    if (savedLang === "en" || savedLang === "ru") lang = savedLang;
  } catch (e) {}

  var I18N = {
    ru: {
      hint: "клик",
      menu: { allies: "Союзы", neutrals: "Нейтралы", enemies: "Враги", leaders: "Лидеры", skins: "Скины", join: "Вступить" },
      membersLabel: "Участников:",
      langLabel: "Язык:",
      win: { allies: "Союзы", neutrals: "Нейтралы", enemies: "Враги", leaders: "Лидеры", skins: "Скины", gallery: "Арты", author: "Контакты", join: "Вступление" },
      roleLeader: "Лидер",
      leaderLabel: "Лидер:",
      unknownAria: "неизвестен",
      emptyList: "Здесь пока никого нет.",
      skinsSoon: "Скины скоро появятся.",
      joinDesc: "Заполни анкету: сначала получаешь приписку испытательного срока, затем — клановую.",
      probation: "Испытательный срок",
      member: "Участник",
      recruitOpen: "Набор открыт",
      copied: "Скопировано",
      prev: "Назад",
      next: "Вперёд"
    },
    en: {
      hint: "click",
      menu: { allies: "Allies", neutrals: "Neutrals", enemies: "Enemies", leaders: "Leaders", skins: "Skins", join: "Join" },
      membersLabel: "Members:",
      langLabel: "Language:",
      win: { allies: "Allies", neutrals: "Neutrals", enemies: "Enemies", leaders: "Leaders", skins: "Skins", gallery: "Arts", author: "Contacts", join: "Join Us" },
      roleLeader: "Leader",
      leaderLabel: "Leader:",
      unknownAria: "unknown",
      emptyList: "Nobody here yet.",
      skinsSoon: "Skins coming soon.",
      joinDesc: "Fill out the application: first you receive the trial tag, then the clan tag.",
      probation: "Trial period",
      member: "Member",
      recruitOpen: "Recruitment open",
      copied: "Copied",
      prev: "Previous",
      next: "Next"
    }
  };
  function t(k) { return I18N[lang][k]; }

  var statusBox = $(".status");
  var langBtn = document.createElement("button");
  langBtn.type = "button";
  langBtn.className = "lang-btn";
  langBtn.setAttribute("aria-label", "Switch language / Сменить язык");
  if (statusBox) statusBox.appendChild(langBtn);

  var petalBursts = [];
  function burstTextToPetals(el) {
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    var node, range = document.createRange();
    while ((node = walker.nextNode())) {
      var str = node.nodeValue || "";
      for (var i = 0; i < str.length; i++) {
        if (/\s/.test(str[i])) continue;
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        var r = range.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          petalBursts.push({
            x: r.left + r.width / 2,
            y: r.top + r.height / 2,
            ch: str[i],
            fontSize: parseFloat(getComputedStyle(el).fontSize) || 17
          });
        }
      }
    }
  }

  function renderMorphText(targetEl, text, animate) {
    if (!targetEl) return;
    var chars = Array.from(text);
    targetEl.innerHTML = chars.map(function (ch, idx) {
      if (ch === " ") return " ";
      return '<span class="morph-ch' + (animate ? ' in' : '') + '" style="--ci:' + idx + ';z-index:' + Math.max(1, 24 - idx) + '">' + esc(ch) + '</span>';
    }).join("");
  }

  function applyLang(animate) {
    document.documentElement.lang = lang;

    var hintEl = $("#logo-hint");
    var memEl = $(".members");
    var memLabel = memEl ? $(".members-label", memEl) : null;
    if (memEl && !memLabel) {
      memLabel = document.createElement("span");
      memLabel.className = "members-label";
      var oldText = memEl.firstChild && memEl.firstChild.nodeType === 3 ? memEl.firstChild.nodeValue : "";
      if (memEl.firstChild && memEl.firstChild.nodeType === 3) memEl.removeChild(memEl.firstChild);
      memEl.insertBefore(memLabel, memEl.firstChild);
      memEl.insertBefore(document.createTextNode(" "), memLabel.nextSibling);
      if (oldText) memLabel.textContent = oldText.trim();
    }

    var langTitleEl = langBtn ? $(".lang-title", langBtn) : null;
    if (langBtn && !langTitleEl) {
      langBtn.innerHTML = '<span class="lang-title"></span> ' +
        '<span class="lang-ru">RU</span><span class="sep">/</span><span class="lang-en">ENG</span>';
      langTitleEl = $(".lang-title", langBtn);
    }

    // FLIP: запоминаем позиции всех элементов в .status, а также числа #members-count и RU/ENG
    var statusItems = statusBox ? Array.prototype.slice.call(statusBox.children) : [];
    var extraFlip = [];
    if (num) extraFlip.push(num);
    if (langBtn) {
      var ruSpan = $(".lang-ru", langBtn), sepSpan = $(".sep", langBtn), enSpan = $(".lang-en", langBtn);
      if (ruSpan) extraFlip.push(ruSpan);
      if (sepSpan) extraFlip.push(sepSpan);
      if (enSpan) extraFlip.push(enSpan);
    }
    var flipTargets = statusItems.concat(extraFlip);
    var firstRects = animate ? flipTargets.map(function (el) { return el.getBoundingClientRect(); }) : [];
    var memFirstW = (animate && memEl) ? memEl.getBoundingClientRect().width : 0;
    var langFirstW = (animate && langBtn) ? langBtn.getBoundingClientRect().width : 0;

    if (animate) {
      if (memLabel) burstTextToPetals(memLabel);
      if (langTitleEl) burstTextToPetals(langTitleEl);
      if (hintEl && !hintEl.classList.contains("gone")) burstTextToPetals(hintEl);
      $$(".menu-btn[data-open]").forEach(function (b) { burstTextToPetals(b); });
    }

    if (langBtn) {
      if (langTitleEl) renderMorphText(langTitleEl, t("langLabel"), animate);
      var ruEl = $(".lang-ru", langBtn), enEl = $(".lang-en", langBtn);
      if (ruEl) ruEl.classList.toggle("on", lang === "ru");
      if (enEl) enEl.classList.toggle("on", lang === "en");
    }

    if (hintEl) {
      var svg = hintEl.querySelector("svg");
      hintEl.innerHTML = (svg ? svg.outerHTML + " " : "") + '<span class="hint-txt"></span>';
      renderMorphText($(".hint-txt", hintEl), t("hint"), animate);
    }
    $$(".menu-btn[data-open]").forEach(function (b) {
      var k = b.dataset.open;
      if (I18N[lang].menu[k]) renderMorphText(b, I18N[lang].menu[k], animate);
    });
    if (memLabel) {
      renderMorphText(memLabel, t("membersLabel"), animate);
    }
    if (typeof placeHint === "function") placeHint();

    // FLIP: плавно анимируем изменение ширины плашек и смещение #members-count (~184), музыки, ползунка и RU/ENG
    if (animate && flipTargets.length) {
      var animateWidth = function (box, w0) {
        if (!box || !w0) return;
        var w1 = box.getBoundingClientRect().width;
        if (Math.abs(w0 - w1) > 0.5) {
          box.style.transition = "none";
          box.style.width = w0 + "px";
          box.offsetWidth;
          box.style.transition = "width .55s cubic-bezier(.22, .8, .25, 1)";
          box.style.width = w1 + "px";
          clearTimeout(box._wt);
          box._wt = setTimeout(function () { box.style.width = ""; box.style.transition = ""; }, 600);
        }
      };
      animateWidth(memEl, memFirstW);
      animateWidth(langBtn, langFirstW);

      flipTargets.forEach(function (el, i) {
        var r0 = firstRects[i];
        if (!r0) return;
        var r1 = el.getBoundingClientRect();
        var dx = r0.left - r1.left, dy = r0.top - r1.top;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
        el.style.transition = "none";
        el.style.transform = "translate(" + dx + "px," + dy + "px)";
        el.offsetWidth;
        el.style.transition = "transform .55s cubic-bezier(.22, .8, .25, 1)";
        el.style.transform = "";
        clearTimeout(el._ft);
        el._ft = setTimeout(function () { el.style.transition = ""; }, 600);
      });
    }
  }

  var lastLangSwitch = 0;
  var LANG_CD = 1000;
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var now = Date.now();
      if (now - lastLangSwitch < LANG_CD) return;
      lastLangSwitch = now;
      lang = lang === "ru" ? "en" : "ru";
      try { localStorage.setItem(LKEY, lang); } catch (e) {}
      sfx.click();
      sfx.step(2, false);
      applyLang(true);
    });
  }

  /* ---------- Содержимое окон ---------- */
  var relTitles = { allies: "Союзы", neutrals: "Нейтралы", enemies: "Враги" };

  function relationsHtml(key) {
    var list = C.relations[key] || [];
    if (!list.length) return '<p class="empty">' + esc(t("emptyList")) + "</p>";
    return '<div class="rel-list">' + list.map(function (c) {
      var inner = "<b>" + esc(c.name) + "</b>" + (c.note ? "<small>" + esc(c.note) + "</small>" : "");
      return c.url
        ? '<a class="rel-item" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + inner + "</a>"
        : '<div class="rel-item">' + inner + "</div>";
    }).join("") + "</div>";
  }

  function leadersHtml() {
    return '<div class="leader-list">' + C.leaders.map(function (l) {
      var role = (lang === "en" && l.role === "Лидер") ? t("roleLeader") : l.role;
      return '<div class="leader"><div class="role">' + esc(role) + "</div><h3>" + esc(l.name) + "</h3></div>";
    }).join("") + "</div>";
  }

  function joinHtml() {
    var L = C.links || {};
    return '<div class="join"><p>' + esc(t("joinDesc")) + '</p>' +
      '<div class="tags"><div>' + esc(t("probation")) + '<b>' + esc(C.probationTag) + "</b></div>" +
      "<div>" + esc(t("member")) + '<b>' + esc(C.tag) + "</b></div></div>" +
      '<div class="recruit">' + esc(t("recruitOpen")) + '</div>' +
      '<div class="join-links">' +
      (L.telegram ? '<a class="btn tg" href="' + esc(L.telegram) + '" target="_blank" rel="noopener">Telegram</a>' : "") +
      (L.discord ? '<a class="btn ds" href="' + esc(L.discord) + '" target="_blank" rel="noopener">Discord</a>' : "") +
      "</div></div>";
  }

  function authorHtml() {
    var A = C.author || {};
    var row = function (label, user) {
      return user ? '<button type="button" class="contact" data-copy="' + esc(user) + '"><span class="c-label">' + label +
        '</span><span class="c-user">' + esc(user) + "</span></button>" : "";
    };
    return '<div class="contacts">' + row("Telegram", A.telegram) + row("Discord", A.discord) + "</div>";
  }

  var SHOW = (C.showcase && C.showcase.length) ? C.showcase : C.skins.map(function (s) { return { name: s.name, file: s.file }; });

  function skinsHtml(list, gallery) {
    return (gallery ? '<div class="skin-view fit"><div class="art-frame"><img id="skin-big" class="on" alt=""><img alt=""></div></div>'
                    : '<div class="skin-view"><img id="skin-big" alt=""></div>') +
      (gallery ? '' : '<div class="skin-name" id="skin-name"></div>') +
      '<div class="skin-thumbs' + (gallery ? ' g' : '') + '">' + list.map(function (s, i) {
        var lbl = s.name || "";
        return '<button data-i="' + i + '"' + (lbl ? ' aria-label="' + esc(lbl) + '"' : '') + '><img src="' + esc(s.file) + '" alt=""></button>';
      }).join("") + "</div>";
  }

  // Рамка артов (как на главном экране): сцена фиксированной высоты, рамка внутри плавно подстраивается под пропорции арта,
  // а картинки перетекают друг в друга. Окно при этом не меняет размер — ничего не дёргается.
  function bindFitSkins(list, start) {
    var frame = $(".art-frame"), stage = frame.parentNode, imgs = $$("img", frame), name = $("#skin-name");
    var front = 0, token = 0, ar = 16 / 9, first = true;
    var place = function () {
      var mw = stage.clientWidth, mh = stage.clientHeight, w = mw, h = mw / ar;
      if (h > mh) { h = mh; w = mh * ar; }
      frame.style.width = Math.round(w) + "px"; frame.style.height = Math.round(h) + "px";
    };
    var label = function (s) { return s.name ? (s.name + (s.note ? " — " + s.note : "")) : ""; };
    var show = function (i) {
      var s = list[i], t = ++token;
      $$(".skin-thumbs button").forEach(function (b) { b.classList.toggle("on", +b.dataset.i === i); });
      if (!first && name) name.classList.add("out");
      var im = new Image();
      im.onload = im.onerror = function () {
        if (t !== token) return;
        if (im.naturalWidth) ar = im.naturalWidth / im.naturalHeight;
        var next = first ? 0 : 1 - front;
        imgs[next].src = s.file; imgs[next].alt = s.name || "";
        place();
        if (first) {
          first = false;
          if (name) name.textContent = label(s);
          frame.classList.add("sized");
          requestAnimationFrame(function () { requestAnimationFrame(function () { frame.classList.add("ready"); }); });
          return;
        }
        imgs[next].classList.add("on"); imgs[front].classList.remove("on"); front = next;
        setTimeout(function () { if (t === token && name) { name.textContent = label(s); name.classList.remove("out"); } }, 220);
      };
      im.src = s.file;
    };
    $$(".skin-thumbs button").forEach(function (b) {
      b.addEventListener("click", function () { sfx.click(); show(+b.dataset.i); });
    });
    addEventListener("resize", place);
    setTimeout(place, 700);                                   // окно закончило менять ширину — пересчитать рамку
    show(start || 0);
  }

  function bindSkins(list, start) {
    if ($(".skin-view.fit")) { bindFitSkins(list, start); return; }
    var big = $("#skin-big"), name = $("#skin-name"), token = 0, first = true;
    var show = function (i) {
      var s = list[i], t = ++token;
      $$(".skin-thumbs button").forEach(function (b) { b.classList.toggle("on", +b.dataset.i === i); });
      var lbl = s.name ? (s.name + (s.note ? " — " + s.note : "")) : "";
      if (first) { first = false; if (name) name.textContent = lbl; big.src = s.file; big.alt = s.name || ""; return; }
      big.classList.add("out"); if (name) name.classList.add("out");     // старый арт и подпись плавно гаснут
      setTimeout(function () {
        if (t !== token) return;
        var im = new Image();
        im.onload = im.onerror = function () {
          if (t !== token) return;
          if (name) name.textContent = lbl; big.src = s.file; big.alt = s.name || "";
          big.offsetWidth;                                       // новый арт проявляется, когда догрузится
          big.classList.remove("out"); if (name) name.classList.remove("out");
        };
        im.src = s.file;
      }, 200);
    };
    $$(".skin-thumbs button").forEach(function (b) {
      b.addEventListener("click", function () { sfx.click(); show(+b.dataset.i); });
    });
    show(start || 0);
  }

  /* ---------- Окно ---------- */
  var overlay = $("#overlay"), body = $("#win-body"), title = $("#win-title");
  var lastBtn = null;

  /* ---------- Союзы ---------- */
  var tick = null, clanSwap = 0;
  var GLYPHS = "ᚠᚢᚦᚨᚱᚲᛉᛊᛏᛒᛗᛟ ァィゥェォカキクケコサシスセソ ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊ αβγδζξψωΩΣ ԱԲԳԴԶԹԺ ა ბ გ დ ზ თ ж ъ ѣ ѫ ⌘⍟⎈⏃⍙⌬ אבגדהוזחט";
  function scramble() {
    var g = Array.from(GLYPHS.replace(/ /g, "")), n = 5 + Math.floor(Math.random() * 5), o = "";
    for (var i = 0; i < n; i++) o += g[Math.floor(Math.random() * g.length)];
    return o;
  }
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }
  function startTick() {
    stopTick();
    var els = $$(".unknown", body);
    if (!els.length) return;
    var run = function () { els.forEach(function (el) { el.textContent = scramble(); }); };
    run(); tick = setInterval(run, 110);
  }
  function leaderHtml(c) {
    return c.leader ? '<span class="who">' + esc(c.leader) + "</span>" : '<span class="who unknown" aria-label="' + esc(t("unknownAria")) + '"></span>';
  }
  var clanKey = "allies";                       // какой раздел открыт: союзы или нейтралы (у обоих карточки кланов)
  var CLAN_KEYS = { allies: 1, neutrals: 1, enemies: 1 };
  function nameVars(c) {                        // цвет названия клана (nameColor): один цвет или градиент из двух → --n0, --n1
    var n = c && c.nameColor;
    if (!n) return [];
    if (typeof n === "string") n = [n, n];
    return [["--n0", n[0]], ["--n1", n[1] || n[0]]];
  }
  function themeStyle(c) {                      // палитра клана → CSS-переменные --t0…--t7
    var th = c.theme;
    if (!th || th.length < 8) return "";
    return ' style="' + th.slice(0, 10).map(function (col, k) { return "--t" + k + ":" + esc(col); }).concat(nameVars(c).map(function (v) { return v[0] + ":" + esc(v[1]); })).join(";") + '"';
  }
  function alliesHtml() {
    var list = C.relations[clanKey] || [];
    if (!list.length) return '<p class="empty">' + esc(t("emptyList")) + "</p>";
    return '<div class="rel-list clans">' + list.map(function (c, i) {
      return '<button class="rel-item clan' + (c.theme ? ' themed' : '') + (c.theme && c.nameColor ? ' named' : '') + '" data-c="' + i + '"' + themeStyle(c) + '><b>' + esc(c.name) + "</b></button>";
    }).join("") + "</div>";
  }
  function clanHtml(c) {
    var sk = c.skins || [];
    var col = c.collage;
    var collageBlock = col
      ? '<div class="ruina-board" data-ruina-board>' +
          '<div class="ruina-grid">' +
            '<div class="ruina-q tl"><img src="' + esc(col.corners[0].file) + '" alt=""></div>' +
            '<div class="ruina-q tr"><img src="' + esc(col.corners[1].file) + '" alt=""></div>' +
            '<div class="ruina-q bl"><img src="' + esc(col.corners[3].file) + '" alt=""></div>' +
            '<div class="ruina-q br"><img src="' + esc(col.corners[2].file) + '" alt=""></div>' +
          '</div>' +
          '<div class="ruina-center"><img src="' + esc(col.avatar) + '" alt=""></div>' +
        '</div>'
      : "";
    var noteText = (lang === "en" && c.noteEn) ? c.noteEn : c.note;
    return '<button class="back" id="clan-back">← ' + esc(I18N[lang].win[clanKey]) + '</button>' +
      '<div class="clan-head"><div class="clan-name">' + esc(c.name) + "</div>" +
      '<div class="clan-tags">' + esc(c.tags) + "</div>" +
      (c.note !== undefined && !c.leader
        ? '<div class="clan-note">' + esc(noteText) + "</div></div>"          // у врагов вместо лидера — комментарий
        : '<div class="clan-leader">' + esc(t("leaderLabel")) + ' ' + leaderHtml(c) + "</div></div>") +
      (sk.length
        ? '<div class="skin-view fit"><div class="art-frame"><img id="skin-big" class="on" alt=""><img alt="">' +
          '<button class="nav prev" aria-label="' + esc(t("prev")) + '">‹</button><button class="nav next" aria-label="' + esc(t("next")) + '">›</button></div></div>' +
          '<div class="skin-name" id="skin-name"></div>' +
          '<div class="skin-thumbs g">' + sk.map(function (s, i) {
            return '<button data-i="' + i + '" aria-label="' + esc(s.name) + '"><img src="' + esc(s.file) + '" alt=""></button>';
          }).join("") + "</div>"
        : collageBlock || '<p class="empty soon">' + esc(t("skinsSoon")) + "</p>");
  }
  var winEl = $(".window"), winTimer = 0;
  function swapBody(fn) {                       // плавная смена содержимого окна + плавное изменение его высоты
    var t = ++clanSwap;
    clearTimeout(winTimer);
    var h0 = winEl.offsetHeight;
    winEl.style.transition = "none"; winEl.style.height = h0 + "px";   // фиксируем текущую высоту
    body.classList.add("swap");
    setTimeout(function () {
      if (t !== clanSwap) return;
      stopTick(); fn();
      $$(".rel-item, .clan-head, .back, .skin-view, .skin-name, .skin-thumbs button, .ruina-board, .empty", body).forEach(function (el, i) {
        el.classList.add("reveal"); el.style.setProperty("--i", Math.min(i, 10));
      });
      body.scrollTop = 0;
      var grow = function () {
        if (t !== clanSwap) return;
        winEl.style.height = "auto";
        var h1 = winEl.offsetHeight;
        winEl.style.height = h0 + "px"; winEl.offsetHeight;
        winEl.style.transition = "height .55s cubic-bezier(.65, 0, .35, 1)";
        winEl.style.height = h1 + "px";
        body.classList.remove("swap");
        winTimer = setTimeout(function () { winEl.style.height = ""; winEl.style.transition = ""; }, 600);
      };
      var pending = $$("img", body).filter(function (im) { return !im.complete; });   // ждём картинки, чтобы высота была точной
      if (!pending.length) { grow(); return; }
      var left = pending.length, fired = false;
      var one = function () { if (--left <= 0 && !fired) { fired = true; grow(); } };
      pending.forEach(function (im) { im.addEventListener("load", one); im.addEventListener("error", one); });
      setTimeout(function () { if (!fired) { fired = true; grow(); } }, 800);
    }, 180);
  }
  function applyTheme(c) {                      // индивидуальная палитра клана (config: theme — 8 цветов)
    var w = $(".window"), th = c && c.theme;
    for (var k = 0; k < 10; k++) w.style.removeProperty("--t" + k);
    w.style.removeProperty("--n0"); w.style.removeProperty("--n1"); w.classList.remove("named");
    if (th && th.length >= 8) {
      th.slice(0, 10).forEach(function (col, k) { w.style.setProperty("--t" + k, col); }); w.classList.add("themed");
      nameVars(c).forEach(function (v) { w.style.setProperty(v[0], v[1]); });
      if (c.nameColor) w.classList.add("named");
    } else w.classList.remove("themed");
  }
  function showAllies(first) {
    title.textContent = I18N[lang].win[clanKey];
    var go = function () { applyTheme(null); body.innerHTML = alliesHtml(); };
    if (first) go(); else swapBody(go);
  }
  function showClan(i) {
    var c = C.relations[clanKey][i];
    swapBody(function () {
      title.textContent = c.name;
      applyTheme(c);
      body.innerHTML = clanHtml(c);
      $("#clan-back").addEventListener("click", function () { sfx.click(); showAllies(false); });
      if ((c.skins || []).length) {
        bindSkins(c.skins, 0);
        var board = $("[data-ruina-board]", body);
        if (board) {
          board.addEventListener("click", function (e) {
            var q = e.target.closest && e.target.closest("[data-i]");
            if (!q) return;
            var idxTarget = +q.dataset.i;
            var thumb = $$(".skin-thumbs button")[idxTarget];
            if (thumb) { sfx.click(); thumb.click(); }
          });
        }
        var cur = 0, n = c.skins.length;
        var go = function (d) { cur = (cur + d + n) % n; $$(".skin-thumbs button")[cur].click(); };
        $(".nav.prev").addEventListener("click", function () { go(-1); });
        $(".nav.next").addEventListener("click", function () { go(1); });
        $$(".skin-thumbs button").forEach(function (b) { b.addEventListener("click", function () { cur = +b.dataset.i; }); });
        var view = $(".skin-view"), x0 = null;
        view.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
        view.addEventListener("touchend", function (e) {
          if (x0 === null) return;
          var dx = e.changedTouches[0].clientX - x0; x0 = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        });
        body._arrows = go;
      } else body._arrows = null;
      startTick();
    });
  }
  body.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".rel-item.clan");
    if (b) showClan(+b.dataset.c);
  });
  document.addEventListener("keydown", function (e) {
    if (!overlay.classList.contains("open") || !body._arrows) return;
    if (e.key === "ArrowLeft") body._arrows(-1);
    else if (e.key === "ArrowRight") body._arrows(1);
  });


  function stopJoinVideo() {
    var v = $("#join-video", body);
    if (v) {
      try { v.pause(); v.removeAttribute("src"); v.load(); } catch (e) {}
    }
  }

  var closeVideoTimer = 0;

  function renderJoinLinksWindow(btn) {
    var wTitles = I18N[lang].win;
    var wrap = $(".join-video-wrap", body);
    var switchContent = function () {
      stopJoinVideo();
      overlay.classList.remove("video-mode", "wide", "small");
      title.textContent = wTitles.join;
      body.innerHTML = joinHtml();
      $$(".join > *", body).forEach(function (el, i) {
        el.classList.add("reveal"); el.style.setProperty("--i", Math.min(i, 10));
      });
      if (btn) lastBtn = btn;
    };
    if (wrap && overlay.classList.contains("open")) {
      wrap.classList.add("fade-out");
      setTimeout(switchContent, 340);
    } else {
      switchContent();
    }
  }

  function showJoinIntro(btn) {
    var wTitles = I18N[lang].win;
    var jv = C.joinVideo || {};
    var sources = [
      jv.file || "assets/video/video1.mp4",
      jv.fallback || "assets/gallery/video1.mp4",
      "assets/video/video1.webm",
      "assets/gallery/video1.webm"
    ].filter(Boolean);

    overlay.classList.remove("wide", "small");
    overlay.classList.add("video-mode");
    title.textContent = wTitles.join;
    body.innerHTML =
      '<div class="join-video-wrap">' +
        '<video id="join-video" playsinline autoplay controls preload="auto"></video>' +
        '<button type="button" class="btn join-skip" id="join-skip">' + esc(lang === "en" ? "Skip" : "Пропустить") + '</button>' +
      '</div>';

    var wrap = $(".join-video-wrap", body);
    var vid = $("#join-video", body);
    var skipBtn = $("#join-skip", body);
    var finished = false;
    var srcIdx = 0;

    var goLinks = function () {
      if (finished) return;
      finished = true;
      renderJoinLinksWindow(btn);
    };

    var tryNextSource = function () {
      if (finished) return;
      if (srcIdx >= sources.length) {
        goLinks();
        return;
      }
      var nextUrl = sources[srcIdx++];
      vid.src = nextUrl;
      vid.load();
      var p = vid.play();
      if (p && p.catch) p.catch(function () {});
    };

    vid.addEventListener("loadeddata", function () {
      if (wrap) wrap.classList.add("ready");
    });
    vid.addEventListener("ended", goLinks);
    vid.addEventListener("error", tryNextSource);
    skipBtn.addEventListener("click", function () { sfx.click(); goLinks(); });
    requestAnimationFrame(function () {
      if (wrap) wrap.classList.add("ready");
    });
    tryNextSource();
  }

  function openWin(key, btn, start) {
    lastBtn = btn || null;
    sfx.open();
    clearTimeout(closeVideoTimer);
    stopJoinVideo();
    overlay.classList.remove("video-mode");
    clearTimeout(winTimer); clanSwap++; winEl.style.height = ""; winEl.style.transition = ""; body.classList.remove("swap");
    overlay.classList.toggle("wide", key === "skins" || key === "gallery" || !!CLAN_KEYS[key]);
    body._arrows = null; stopTick(); applyTheme(null);
    overlay.classList.toggle("small", key === "author");
    var wTitles = I18N[lang].win;
    if (key === "skins") { title.textContent = wTitles.skins; body.innerHTML = skinsHtml(C.skins, false); bindSkins(C.skins, 0); }
    else if (key === "gallery") { title.textContent = wTitles.gallery; body.innerHTML = skinsHtml(SHOW, true); bindSkins(SHOW, start || 0); }
    else if (key === "leaders") { title.textContent = wTitles.leaders; body.innerHTML = leadersHtml(); }
    else if (key === "author") { title.textContent = wTitles.author; body.innerHTML = authorHtml(); }
    else if (CLAN_KEYS[key]) { clanKey = key; showAllies(true); }
    else if (key === "join") { showJoinIntro(btn); }
    else { title.textContent = wTitles[key] || relTitles[key]; body.innerHTML = relationsHtml(key); }
    if (key !== "join") {
      $$(".rel-item, .clan-head, .leader, .contact, .empty, .skin-view, .skin-name, .skin-thumbs button, .join > *", body).forEach(function (el, i) {
        el.classList.add("reveal"); el.style.setProperty("--i", Math.min(i, 10));
      });
    }
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    $("#win-close").focus({ preventScroll: true });
  }

  function closeWin() {
    if (!overlay.classList.contains("open")) return;
    sfx.close();
    var isVideo = overlay.classList.contains("video-mode");
    overlay.classList.remove("open");
    clearTimeout(closeVideoTimer);
    if (isVideo) {
      var v = $("#join-video", body);
      if (v) { try { v.pause(); } catch (e) {} }
      closeVideoTimer = setTimeout(function () {
        if (!overlay.classList.contains("open")) {
          stopJoinVideo();
          overlay.classList.remove("video-mode");
        }
      }, 520);
    } else {
      stopJoinVideo();
      overlay.classList.remove("video-mode");
    }
    setTimeout(function () { if (!overlay.classList.contains("open")) stopTick(); }, 520);
    overlay.setAttribute("aria-hidden", "true");
    if (lastBtn) lastBtn.focus();
  }

  $$("[data-open]").forEach(function (b) {
    b.addEventListener("click", function () { openWin(b.dataset.open, b); });
  });
  // клик по строке контакта копирует ник в буфер обмена
  body.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-copy]");
    if (!b) return;
    var text = b.getAttribute("data-copy"), out = b.querySelector(".c-user"), done = function (ok) {
      out.textContent = ok ? t("copied") : text;
      b.classList.toggle("copied", ok);
      clearTimeout(b._t); b._t = setTimeout(function () { out.textContent = text; b.classList.remove("copied"); }, 1800);
    };
    var fallback = function () {
      var ta = document.createElement("textarea"); ta.value = text; ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select(); var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) {}
      document.body.removeChild(ta); done(ok);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    else fallback();
  });
  $("#win-close").addEventListener("click", closeWin);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeWin(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeWin(); });
  $$(".menu-btn").forEach(function (b) { b.addEventListener("mouseenter", sfx.hover); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".btn:not(.disabled), .contact");
    if (b) sfx.click();
  });

  /* ---------- Название: LANVP → L A N V P → L  A  N  V  P → Les Anges Ne Volent Pas ---------- */
  var logo = $("#logo"), logoOpen = false, logoBusy = false;
  var WORDS = ["Les", "Anges", "Ne", "Volent", "Pas"];
  var STEPS = 5;        // сколько букв максимум выезжает из слова (Volent: o-l-e-n-t)
  var STEP_MS = 450;    // пауза между выездами букв

  // Каждое слово = первая буква (она всегда видна) + остальные буквы (скрыты)
  logo.innerHTML = WORDS.map(function (w, wi) {
    var rest = w.slice(1).split("").map(function (c, i) {
      return '<span class="rest-ch" data-step="' + (i + 1) + '" style="z-index:' + (8 - i) + '">' + esc(c) + "</span>";
    }).join("");
    return '<span class="word' + (wi === WORDS.length - 1 ? " red" : "") + '"><span class="first">' + esc(w.charAt(0)) + "</span>" + rest + "</span>" +
      (wi === 2 ? '<span class="br" aria-hidden="true"></span>' : "");
  }).join("");

  // Плавный перенос: слова и меню под названием скользят на новое место, а не прыгают
  function smooth(change) {
    var box = logo.parentNode, words = $$(".word", logo);
    var h0 = box.offsetHeight;
    var first = words.map(function (w) { return w.getBoundingClientRect(); });
    change();
    var h1 = box.offsetHeight;
    var ease = "1.1s cubic-bezier(.65, 0, .35, 1)";
    words.forEach(function (w, i) {
      var r = w.getBoundingClientRect();
      var dx = first[i].left - r.left, dy = first[i].top - r.top;
      if (!dx && !dy) return;
      w.style.transition = "none";
      w.style.transform = "translate(" + dx + "px," + dy + "px)";
      w.offsetWidth; // применить стартовую позицию
      w.style.transition = "transform " + ease + ", margin-right 1s cubic-bezier(.65, 0, .35, 1)";
      w.style.transform = "";
    });
    if (h0 !== h1) {
      box.style.height = h0 + "px";
      box.offsetHeight;
      box.style.transition = "height " + ease;
      box.style.height = h1 + "px";
    }
    setTimeout(function () {
      box.style.height = ""; box.style.transition = "";
      words.forEach(function (w) { w.style.transition = ""; w.style.transform = ""; });
    }, 1200);
  }

  function setStep(n, on) {
    sfx.step(n, !on);
    $$('.rest-ch[data-step="' + n + '"]', logo).forEach(function (el) { el.classList.toggle("show", on); });
  }

  /* ---------- Подсказка «клик» со стрелкой у названия ---------- */
  var hint = $("#logo-hint");
  function placeHint() {                         // ставим стрелку сразу за последней буквой названия
    if (!hint || hint.classList.contains("gone")) return;
    var words = $$(".word", logo), last = words[words.length - 1];
    var box = logo.parentNode.getBoundingClientRect(), pr = last.getBoundingClientRect();
    hint.style.left = Math.round(pr.right - box.left + 12) + "px";
    hint.style.top = Math.round(pr.top - box.top + pr.height / 2) + "px";
  }
  placeHint();
  applyLang();
  addEventListener("load", placeHint);
  addEventListener("resize", placeHint);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeHint);

  logo.addEventListener("click", function () {
    if (hint) hint.classList.add("gone");        // после первого клика подсказка больше не нужна
    if (logoBusy) return;
    sfx.logo();
    logoBusy = true;
    var i;
    if (!logoOpen) {
      logo.classList.add("spread");                                           // L A N V P
      setTimeout(function () { logo.classList.add("wide"); }, 900);           // L  A  N  V  P
      setTimeout(function () {
        smooth(function () { logo.classList.add("full"); });                  // слова собираются
        for (i = 1; i <= STEPS; i++) (function (n) {                          // буквы по одной «пишутся»
          setTimeout(function () { setStep(n, true); }, 800 + (n - 1) * STEP_MS);
        })(i);
      }, 2000);
      setTimeout(function () { logoOpen = true; logoBusy = false; }, 2000 + 800 + STEPS * STEP_MS + 1000);
    } else {
      for (i = STEPS; i >= 1; i--) (function (n) {                            // буквы «стираются» в обратном порядке
        setTimeout(function () { setStep(n, false); }, (STEPS - n) * 220);
      })(i);
      var t = STEPS * 220 + 700;
      setTimeout(function () { smooth(function () { logo.classList.remove("full"); }); }, t);
      setTimeout(function () { logo.classList.remove("wide"); }, t + 1000);
      setTimeout(function () { logo.classList.remove("spread"); }, t + 1900);
      setTimeout(function () { logoOpen = false; logoBusy = false; }, t + 2800);
    }
  });

  /* ---------- Витрина: арты и фото по кругу, рамка подстраивается под арт ---------- */
  var stage = $("#stage"), frame = $("#showcase");
  var slides = [$("#showcase-a"), $("#showcase-b")];
  var idx = 0, front = 0, curAr = 16 / 9;
  function fit(ar) {                      // рамка вписывается в сцену с сохранением пропорций арта
    var mw = stage.clientWidth, mh = stage.clientHeight;
    var w = mw, h = mw / ar;
    if (h > mh) { h = mh; w = mh * ar; }
    frame.style.width = Math.round(w) + "px"; frame.style.height = Math.round(h) + "px";
  }
  function setSlide(el, src) { $("img", el).src = src; }
  function load(i, cb, retried) {
    var im = new Image();
    im.onload = function () { cb(im.naturalWidth / im.naturalHeight); };
    im.onerror = function () {                // нет файла — пробуем .png ↔ .jpg
      var a = altSrc(SHOW[i].file);
      if (!retried && a) { SHOW[i].file = a; load(i, cb, true); } else cb(curAr);
    };
    im.src = SHOW[i].file;
  }
  load(0, function (ar) {
    curAr = ar; fit(ar);
    setSlide(slides[0], SHOW[0].file); slides[0].classList.add("on");
    requestAnimationFrame(function () { requestAnimationFrame(function () { frame.classList.add("ready"); }); });
  });
  addEventListener("resize", function () { fit(curAr); });
  frame.addEventListener("click", function () { openWin("gallery", null, idx); });
  if (SHOW.length > 1) {
    setInterval(function () {
      var n = (idx + 1) % SHOW.length;
      load(n, function (ar) {             // сначала догружаем арт, потом меняем рамку и картинку
        idx = n; curAr = ar;
        var next = 1 - front;
        setSlide(slides[next], SHOW[n].file);
        fit(ar);
        slides[next].classList.add("on");
        slides[front].classList.remove("on");
        front = next;
      });
    }, 4500);
  }

  /* ---------- Музыка ---------- */
  var musicBtn = $("#music");
  if (musicBtn && C.music && C.music.file) {
    var bgm = new Audio(C.music.file);
    bgm.loop = true; bgm.preload = "auto";
    bgm.volume = typeof C.music.volume === "number" ? C.music.volume : 0.35;
    var KEY = "lanvp-music", VKEY = "lanvp-volume", vol = $("#volume");
    if (vol) {                                    // ползунок громкости; значение запоминается
      var sv = null; try { sv = localStorage.getItem(VKEY); } catch (e) {}
      if (sv !== null && !isNaN(+sv)) bgm.volume = Math.min(1, Math.max(0, +sv));
      var paint = function () { vol.value = Math.round(bgm.volume * 100); vol.style.setProperty("--v", vol.value + "%"); };
      paint();
      vol.addEventListener("input", function () {
        bgm.volume = vol.value / 100; paint();
        try { localStorage.setItem(VKEY, String(bgm.volume)); } catch (e) {}
      });
    }
    var saved = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
    var save = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };
    var ui = function (on) { musicBtn.classList.toggle("on", on); musicBtn.setAttribute("aria-pressed", on ? "true" : "false"); };
    var play = function () {
      var p = bgm.play();
      if (p && p.then) p.then(function () { ui(true); }, function () { ui(false); });
      else ui(!bgm.paused);
    };
    musicBtn.addEventListener("click", function () {
      if (bgm.paused) { save("on"); play(); }       // кнопка управляет только музыкой, звуки интерфейса звучат всегда
      else { save("off"); bgm.pause(); ui(false); }
      sfx.click();
    });
    if (saved() !== "off") {
      play();                                     // браузер может заблокировать — тогда включим при первом действии
      var kick = function (e) {
        if (e.target && (musicBtn.contains(e.target) || e.target === vol)) return;
        ["click", "keydown", "touchend"].forEach(function (t) { removeEventListener(t, kick, true); });
        if (saved() !== "off" && bgm.paused) play();
      };
      ["click", "keydown", "touchend"].forEach(function (t) { addEventListener(t, kick, true); });
    }
  } else if (musicBtn) { musicBtn.hidden = true; var v0 = $("#volume"); if (v0) v0.hidden = true; }

  /* ---------- «Вступить» убегает от нажатия (как кнопка выхода в MiSide) ---------- */
  var runBtn = $('.menu-btn[data-open="join"]'), RA = C.runAway || {};
  if (runBtn && RA.enabled !== false &&
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var tx = 0, ty = 0, dodges = 0, caught = false, swallow = false, swallowT = 0;
    var limit = typeof RA.dodges === "number" ? RA.dodges : 7;   // сколько нажатий она убегает; -1 — всегда

    var home = function () {                       // где кнопка стоит в меню без смещения
      var op = runBtn.offsetParent || document.body, o = op.getBoundingClientRect();
      return { l: o.left + op.clientLeft + runBtn.offsetLeft, t: o.top + op.clientTop + runBtn.offsetTop,
               w: runBtn.offsetWidth, h: runBtn.offsetHeight };
    };
    var trail = function (dx, dy) {                // красный шлейф позади, как у букв названия
      var l = Math.hypot(dx, dy) || 1;
      runBtn.style.setProperty("--dx", (-dx / l).toFixed(3));
      runBtn.style.setProperty("--dy", (-dy / l).toFixed(3));
      runBtn.classList.remove("trail"); runBtn.offsetWidth; runBtn.classList.add("trail");
    };
    var moveTo = function (x, y) {
      trail(x - tx, y - ty);
      tx = x; ty = y;
      runBtn.style.translate = x + "px " + y + "px";
      runBtn.classList.add("run");
    };
    var dodge = function (x, y) {                  // прыжок на ближайшее место, где курсор далеко
      var h = home(), m = 28, best = null, bestD = 1e9, far = null, farD = -1;
      var maxX = Math.max(m, innerWidth - h.w - m - 40), maxY = Math.max(m, innerHeight - h.h - m);
      for (var i = 0; i < 18; i++) {
        var cx = m + Math.random() * (maxX - m), cy = m + Math.random() * (maxY - m);
        var d = Math.hypot(cx + h.w / 2 - x, cy + h.h / 2 - y);
        var moved = Math.hypot(cx - (h.l + tx), cy - (h.t + ty));
        if (d > farD) { farD = d; far = [cx, cy]; }
        if (d >= 300 && moved >= 120 && d < bestD) { bestD = d; best = [cx, cy]; }
      }
      best = best || far;
      moveTo(Math.round(best[0] - h.l), Math.round(best[1] - h.t));
      sfx.dodge();
    };
    var surrender = function () {                  // устала бегать: возвращается на место и даётся в руки
      caught = true;
      trail(-tx, -ty); tx = ty = 0;
      runBtn.style.translate = "0px 0px";
      runBtn.classList.add("caught");
      sfx.caught();
      setTimeout(function () { runBtn.classList.remove("run", "caught"); }, 700);
    };
    // убегает в момент нажатия мышью; клавиатурой (Tab → Enter) открывается всегда
    runBtn.addEventListener("pointerdown", function (e) {
      if (caught || e.pointerType !== "mouse" || e.button !== 0 || overlay.classList.contains("open")) return;
      swallow = true; clearTimeout(swallowT); swallowT = setTimeout(function () { swallow = false; }, 800);
      if (limit >= 0 && dodges >= limit) surrender();
      else { dodges++; dodge(e.clientX, e.clientY); }
    });
    document.addEventListener("click", function (e) {      // то же нажатие не должно открыть окно
      if (swallow && e.target.closest && e.target.closest(".menu-btn.primary")) {
        swallow = false; e.preventDefault(); e.stopImmediatePropagation();
      }
    }, true);
    addEventListener("resize", function () { if (!caught) { tx = ty = 0; runBtn.style.translate = "0px 0px"; } });
  }

  /* ---------- Падающие лепестки (PNG из assets/petals) ---------- */
  var cv = $("#petals");
  var PC = C.petals;
  if (cv && PC && PC.sets && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var sprites = [], petals = [], started = false;
    var resize = function () {
      W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); addEventListener("resize", resize);

    // грузим все лепестки; те, что не загрузились, просто пропускаются
    PC.sets.forEach(function (set) {
      for (var n = 1; n <= set.count; n++) (function (n) {
        var img = new Image();
        img.onload = function () {
          sprites.push({ img: img, set: set });
          if (!started) { started = true; for (var k = 0; k < (PC.total || 28); k++) petals.push(make(true)); requestAnimationFrame(tick); }
        };
        img.src = set.dir + "/" + set.prefix + n + ".png";
      })(n);
    });

    function pick() {                               // выбор лепестка с учётом веса набора
      var sum = 0, i;
      for (i = 0; i < sprites.length; i++) sum += sprites[i].set.weight || 1;
      var r = Math.random() * sum;
      for (i = 0; i < sprites.length; i++) { r -= sprites[i].set.weight || 1; if (r <= 0) return sprites[i]; }
      return sprites[sprites.length - 1];
    }
    function make(rand) {
      var sp = pick(), sz = sp.set.size || [18, 34];
      var long = sz[0] + Math.random() * (sz[1] - sz[0]);
      var k = long / Math.max(sp.img.naturalWidth, sp.img.naturalHeight);
      var depth = (long - sz[0]) / (sz[1] - sz[0]);          // крупные — ближе, падают чуть быстрее
      return {
        sp: sp, w: sp.img.naturalWidth * k, h: sp.img.naturalHeight * k,
        x: Math.random() * W, y: rand ? Math.random() * H : -60,
        vy: .45 + depth * .55 + Math.random() * .45,
        sway: .25 + Math.random() * .5, swayPh: Math.random() * 6.28, swaySp: .008 + Math.random() * .014,
        a: Math.random() * 6.28, va: (Math.random() - .5) * .025,
        flip: Math.random() * 6.28, vf: .02 + Math.random() * .035,   // «кувырок» лепестка в воздухе
        alpha: .78 + depth * .2
      };
    }
    var burstPetals = [];
    function flushBursts() {
      if (!petalBursts.length || !sprites.length) return;
      while (petalBursts.length) {
        var b = petalBursts.shift();
        var sp = pick();
        var sz = 18 + Math.random() * 12;
        var k = sz / Math.max(sp.img.naturalWidth, sp.img.naturalHeight);
        var ang = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
        var spd = 0.65 + Math.random() * 1.1;
        burstPetals.push({
          sp: sp,
          w: sp.img.naturalWidth * k,
          h: sp.img.naturalHeight * k,
          x: b.x,
          y: b.y,
          ch: b.ch,
          fontSize: b.fontSize,
          vx: Math.cos(ang) * spd + (Math.random() - 0.35) * 0.8,
          vy: Math.sin(ang) * spd - 0.25,
          maxVy: 0.6 + Math.random() * 0.65,
          grav: 0.012 + Math.random() * 0.01,
          drag: 0.988,
          sway: 0.3 + Math.random() * 0.45,
          swayPh: Math.random() * 6.28,
          swaySp: 0.01 + Math.random() * 0.014,
          a: (Math.random() - 0.5) * 0.4,
          va: (Math.random() - 0.5) * 0.032,
          flip: Math.random() * 6.28,
          vf: 0.022 + Math.random() * 0.025,
          alpha: 0.85 + Math.random() * 0.13,
          age: 0,
          morphFrames: 42
        });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, W, H);
      flushBursts();
      for (var i = 0; i < petals.length; i++) {
        var p = petals[i];
        p.y += p.vy; p.swayPh += p.swaySp; p.x += Math.sin(p.swayPh) * p.sway; p.a += p.va; p.flip += p.vf;
        if (p.y > H + 60 || p.x < -80 || p.x > W + 80) { petals[i] = p = make(false); }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.scale(1, .45 + .55 * Math.abs(Math.cos(p.flip)));
        ctx.drawImage(p.sp.img, -p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      for (var j = burstPetals.length - 1; j >= 0; j--) {
        var bp = burstPetals[j];
        bp.age++;
        bp.swayPh += bp.swaySp;
        bp.vx = bp.vx * bp.drag + Math.sin(bp.swayPh) * 0.025;
        bp.vy = Math.min(bp.maxVy, bp.vy * bp.drag + bp.grav);
        bp.x += bp.vx + Math.sin(bp.swayPh) * bp.sway * 0.45;
        bp.y += bp.vy;
        bp.a += bp.va;
        bp.flip += bp.vf;

        if (bp.y > H + 60 || bp.x < -120 || bp.x > W + 120) {
          burstPetals.splice(j, 1);
          continue;
        }

        var m = Math.min(1, bp.age / bp.morphFrames);
        var letterAlpha = m < 1 ? (1 - m) : 0;
        var petalAlpha = m < 1 ? (m * bp.alpha) : bp.alpha;
        var scalePop = m < 1 ? (0.7 + m * 0.3) : 1;

        if (letterAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = letterAlpha;
          ctx.translate(bp.x, bp.y);
          ctx.rotate(bp.a * 0.5);
          ctx.scale(1 - m * 0.35, 1 + m * 0.15);
          ctx.font = bp.fontSize + 'px "Bankai", "Cormorant Garamond", serif';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#f6f3ef";
          ctx.shadowColor = "rgba(204, 29, 23, 0.85)";
          ctx.shadowBlur = 8;
          ctx.fillText(bp.ch, 0, 0);
          ctx.restore();
        }
        if (petalAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = petalAlpha;
          ctx.translate(bp.x, bp.y);
          ctx.rotate(bp.a);
          ctx.scale(scalePop, scalePop * (.45 + .55 * Math.abs(Math.cos(bp.flip))));
          ctx.drawImage(bp.sp.img, -bp.w / 2, -bp.h / 2, bp.w, bp.h);
          ctx.restore();
        }
      }
      requestAnimationFrame(tick);
    }
  }
})();
