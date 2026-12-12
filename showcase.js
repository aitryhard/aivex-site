(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

  const icons = {
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 5h6"/><path d="M19 2v6"/><path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.5"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/><circle cx="9" cy="9" r="2"/></svg>`,
    monitor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>`,
    audio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h7M15 7h5M4 17h3M11 17h9"/><circle cx="13" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>`,
    history: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>`,
    minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v5h-5"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
  };

  const arrow = `<svg viewBox="0 0 12 19"><path d="M1 1 1 17 4.2 13.8 6.8 19 9.5 17.7 6.9 12.4 11 12.4Z" fill="#fff" stroke="#111" stroke-width="0.7" stroke-linejoin="round"/></svg>`;

  const themeCard = (name, panel, ai, user) =>
    `<div class="sw-theme-card" data-theme-option="${name.toLowerCase()}">
      <b>${name}</b>
      <span class="sw-theme-dots"><i style="--c:${panel}"></i><i style="--c:${ai}"></i><i style="--c:${user}"></i></span>
    </div>`;

  const settings = `
    <div class="sw-menu">
      <span class="sw-menu-item sw-menu-settings">${icons.settings} Настройки</span>
    </div>
    <div class="sw-settings">
      <div class="sw-panel-label">Темы</div>
      <div class="sw-theme-grid">
        ${themeCard("Midnight", "#0c1222", "#e2e8f0", "#60a5fa")}
        ${themeCard("Slime", "#0a1f14", "#a7f3d0", "#6ee7b7")}
        ${themeCard("Ocean", "#081c2e", "#cffafe", "#38bdf8")}
        ${themeCard("Violet", "#140c26", "#e9d5ff", "#a78bfa")}
        ${themeCard("Cherry", "#1f0a0c", "#fce4ec", "#fb7185")}
        ${themeCard("Mint", "#eef5f0", "#d8e8de", "#50b080")}
        ${themeCard("Sand", "#f0e8d8", "#e0d8c8", "#b89060")}
        ${themeCard("Sky", "#e8f4f8", "#d0e8f0", "#4a90d9")}
        <div class="sw-theme-card sw-theme-card-new">
          <b>+ Свой</b>
          <span>Сохранить стиль</span>
        </div>
      </div>
    </div>`;

  const profileMenu = `
    <div class="sw-profile-menu">
      <span class="sw-menu-item" data-profile="Quick">Quick</span>
      <span class="sw-menu-item" data-profile="Tutor">Tutor</span>
      <span class="sw-menu-item" data-profile="Detailed">Detailed</span>
      <span class="sw-menu-item" data-profile="Code">Code</span>
    </div>`;

  const historyPanel = `
    <div class="sw-menu">
      <span class="sw-menu-item sw-menu-history">${icons.history} История чатов</span>
    </div>
    <div class="sw-history">
      <div class="sw-history-head"><span>История</span><span class="sw-panel-close sw-history-close">✕</span></div>
      <div class="sw-history-search">${icons.search}<span>Поиск по чатам...</span></div>
      <div class="sw-history-new">+ Новый чат</div>
      <div class="sw-history-list">
        <div class="sw-history-item" data-history="python">
          <div class="sw-history-top"><span class="sw-history-icon">${icons.chat}</span><b>Ошибка в Python</b><span class="sw-history-time">16:22</span></div>
          <p>Сбит отступ или смешаны табы и пробелы. Выровняйте блок одинаковыми пробелами.</p>
        </div>
        <div class="sw-history-item" data-history="plan">
          <div class="sw-history-top"><span class="sw-history-icon">${icons.chat}</span><b>План на неделю</b><span class="sw-history-time">вчера</span></div>
          <p>Разбить подготовку к тесту по дням и оставить вечер для практики.</p>
        </div>
        <div class="sw-history-item" data-history="theme">
          <div class="sw-history-top"><span class="sw-history-icon">${icons.chat}</span><b>Темы и цвета</b><span class="sw-history-time">2 дня назад</span></div>
          <p>Восемь готовых тем и редактор панели, сообщений и акцентов.</p>
        </div>
      </div>
    </div>`;

  const peek = `
    <div class="sw-peek-view">
      <div class="sw-peek-top">
        <div class="sw-peek-brand">
          <span>Aivex</span><i class="sw-peek-status"></i>
          <span class="sw-peek-badge">Анализ</span>
        </div>
        <div class="sw-peek-actions">
          <span class="sw-peek-action sw-peek-settings">${icons.settings}</span>
          <span class="sw-peek-action sw-peek-refresh">${icons.refresh}Обновить</span>
          <span class="sw-peek-action sw-peek-chat">${icons.chat}Чат</span>
        </div>
        <div class="sw-peek-controls">
          <span>${icons.minus}</span><span class="sw-peek-square"></span><span>${icons.close}</span>
        </div>
      </div>
      <div class="sw-peek-body">
        <div class="sw-peek-history">
          <span class="sw-peek-history-item is-selected">Screen Peek работает в демо-режиме</span>
          <span class="sw-peek-history-item">Сборка упала: Module not found</span>
          <span class="sw-peek-history-item">Терминал: ошибка color-scheme</span>
        </div>
        <div class="sw-peek-main">
          <span class="sw-peek-scan">Сканирование экрана...</span>
          <span class="sw-peek-view-text"></span>
        </div>
      </div>
      <div class="sw-peek-footer"><span class="sw-peek-send">${icons.send}Отправить в чат</span></div>
    </div>`;

  const shell = (demo, layer, overlay = "") => `
    <div class="app-window showcase-window" data-demo="${demo}" data-theme="midnight">
      <div class="app-titlebar">
        <div class="titlebar-drag"></div>
        <div class="titlebar-actions">
          <span class="tb-btn tb-min">${icons.minus}</span>
          <span class="tb-btn tb-close">${icons.close}</span>
        </div>
      </div>
      <div class="app-header">
        <div class="app-brand"><span class="app-name">Aivex</span><i class="app-status"></i></div>
        <div class="app-header-actions">
          <span class="app-profile">Tutor</span>
          <span class="app-menu">${icons.menu}</span>
        </div>
      </div>
      <div class="app-chat">
        <div class="app-start">Напишите что-нибудь, чтобы начать</div>
        <div class="app-thread"></div>
      </div>
      <div class="app-composer">
        <div class="app-composer-field">
          <div class="app-input-text">
            <span class="app-placeholder">Спросите Aivex</span><span class="app-typed"></span><span class="app-caret" hidden></span>
          </div>
          <div class="app-composer-row">
            <div class="app-tools">
              <span class="app-tool sw-tool-image">${icons.image}</span>
              <span class="app-tool sw-tool-monitor">${icons.monitor}</span>
              <span class="app-tool sw-tool-audio">${icons.audio}</span>
            </div>
            ${demo === "whisper" ? `<div class="sw-wave">${"<i></i>".repeat(7)}</div>` : ""}
            <span class="app-send">Отправить</span>
          </div>
          ${demo === "images" ? `<div class="sw-image-preview"><span class="sw-thumb"></span></div>` : ""}
        </div>
      </div>
      <div class="sw-layer">${layer}</div>
      ${overlay}
      <div class="sw-cursor" aria-hidden="true">${arrow}</div>
    </div>`;

  const templates = {
    themes: () => shell("themes", settings),
    profiles: () => shell("profiles", profileMenu),
    screen: () => shell("screen", "", peek),
    history: () => shell("history", historyPanel),
    images: () => shell("images", ""),
    whisper: () => shell("whisper", ""),
  };

  const pointFor = (win, selector, dx = 0, dy = 0) => {
    const element = win.querySelector(selector);
    if (!element) return { x: 0, y: 0 };
    let x = 0;
    let y = 0;
    let node = element;
    while (node && node !== win) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent;
    }
    return {
      x: x + element.offsetWidth / 2 + dx,
      y: y + element.offsetHeight / 2 + dy,
    };
  };

  const placeCursor = (cursor, point) => {
    cursor.style.transition = "none";
    cursor.style.transform = `translate(${point.x}px, ${point.y}px)`;
    void cursor.offsetWidth;
    cursor.style.transition = "";
    cursor.classList.add("is-visible");
  };

  const moveCursor = async (win, cursor, selector, dx = 0, dy = 0) => {
    const point = pointFor(win, selector, dx, dy);
    cursor.classList.add("is-visible");
    cursor.style.transitionDuration = "700ms";
    cursor.style.transform = `translate(${point.x}px, ${point.y}px)`;
    await wait(700);
    cursor.style.transitionDuration = "";
    return point;
  };

  const clickCursor = async (cursor) => {
    cursor.classList.add("is-clicking");
    await wait(110);
    cursor.classList.remove("is-clicking");
    await wait(110);
  };

  const hideCursor = async (cursor) => {
    cursor.classList.remove("is-visible");
    await wait(160);
  };

  const show = (win, selector) => {
    win.querySelectorAll(selector).forEach((el) => el.classList.add("is-visible"));
  };

  const hide = (win, selector) => {
    win.querySelectorAll(selector).forEach((el) => el.classList.remove("is-visible"));
  };

  const selectTheme = (win, name) => {
    win.querySelectorAll(".sw-theme-card").forEach((el) => el.classList.remove("is-selected"));
    const target = win.querySelector(`[data-theme-option="${name}"]`);
    if (target) target.classList.add("is-selected");
  };

  const chatScroll = (win) => {
    const chat = win.querySelector(".app-chat");
    if (chat) chat.scrollTop = chat.scrollHeight;
  };

  const hideStart = (win) => {
    const start = win.querySelector(".app-start");
    if (start) start.classList.add("is-hidden");
  };

  const time = () =>
    new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const inputParts = (win) => ({
    typed: win.querySelector(".app-typed"),
    caret: win.querySelector(".app-caret"),
    placeholder: win.querySelector(".app-placeholder"),
  });

  const typePrompt = async (win, text) => {
    const { typed, caret, placeholder } = inputParts(win);
    typed.textContent = "";
    placeholder.hidden = true;
    caret.hidden = false;
    for (const char of text) {
      typed.textContent += char;
      await wait(30);
    }
    await wait(350);
  };

  const clearComposer = (win) => {
    const { typed, caret, placeholder } = inputParts(win);
    typed.textContent = "";
    caret.hidden = true;
    placeholder.hidden = false;
  };

  const addUser = (win, text, withImage = false) => {
    const thread = win.querySelector(".app-thread");
    const row = document.createElement("div");
    row.className = "app-msg app-msg-user";
    const bubble = document.createElement("div");
    bubble.className = "app-bubble app-bubble-user";
    if (withImage) {
      bubble.classList.add("sw-image-user");
      const thumb = document.createElement("span");
      thumb.className = "sw-thumb";
      const label = document.createElement("span");
      label.textContent = text;
      bubble.append(thumb, label);
    } else {
      bubble.textContent = text;
    }
    const stamp = document.createElement("span");
    stamp.className = "app-time";
    stamp.textContent = time();
    row.append(bubble, stamp);
    thread.append(row);
    hideStart(win);
    clearComposer(win);
    chatScroll(win);
    return row;
  };

  const addPrewrittenUser = (win, text) => {
    const thread = win.querySelector(".app-thread");
    const row = document.createElement("div");
    row.className = "app-msg app-msg-user";
    const bubble = document.createElement("div");
    bubble.className = "app-bubble app-bubble-user";
    bubble.textContent = text;
    const stamp = document.createElement("span");
    stamp.className = "app-time";
    stamp.textContent = time();
    row.append(bubble, stamp);
    thread.append(row);
    hideStart(win);
  };

  const addThinking = (win) => {
    const thread = win.querySelector(".app-thread");
    const row = document.createElement("div");
    row.className = "app-msg app-msg-ai";
    const bubble = document.createElement("div");
    bubble.className = "app-bubble app-bubble-ai app-thinking";
    const dots = document.createElement("span");
    dots.className = "app-dots";
    dots.innerHTML = "<i></i><i></i><i></i>";
    const label = document.createElement("span");
    label.textContent = "Aivex думает";
    bubble.append(dots, label);
    row.append(bubble);
    thread.append(row);
    chatScroll(win);
    return row;
  };

  const addPrewrittenAi = (win, text) => {
    const thread = win.querySelector(".app-thread");
    const row = document.createElement("div");
    row.className = "app-msg app-msg-ai";
    const bubble = document.createElement("div");
    bubble.className = "app-bubble app-bubble-ai";
    bubble.textContent = text;
    const side = document.createElement("div");
    side.className = "app-msg-side";
    const stamp = document.createElement("span");
    stamp.className = "app-time";
    stamp.textContent = time();
    side.append(stamp);
    row.append(bubble, side);
    thread.append(row);
    chatScroll(win);
  };

  const typeAnswer = async (win, text, extra = null) => {
    const thread = win.querySelector(".app-thread");
    const row = document.createElement("div");
    row.className = "app-msg app-msg-ai";
    const bubble = document.createElement("div");
    bubble.className = "app-bubble app-bubble-ai";
    const answer = document.createElement("span");
    answer.className = "app-answer-text";
    bubble.append(answer);
    const side = document.createElement("div");
    side.className = "app-msg-side";
    const stamp = document.createElement("span");
    stamp.className = "app-time";
    stamp.textContent = time();
    side.append(stamp);
    row.append(bubble, side);
    thread.append(row);
    for (const char of text) {
      answer.textContent += char;
      chatScroll(win);
      await wait(15);
    }
    if (extra) {
      bubble.append(extra);
      chatScroll(win);
    }
    return row;
  };

  const screenCard = () => {
    const wrap = document.createElement("div");
    wrap.className = "sw-screen";
    wrap.innerHTML = `<div class="sw-screen-bar"><i></i><i></i><i></i><span>powershell</span></div>
      <div class="sw-screen-body">PS C:\\Aivex&gt; npm run build<br><span class="err">Module not found: color-scheme</span><br>at imports.ts:42</div>`;
    return wrap;
  };

  const codeBlock = () => {
    const block = document.createElement("div");
    block.className = "app-code is-in";
    block.innerHTML = `<pre><code>word = "Aivex"
print(word[::-1])</code></pre>`;
    return block;
  };

  const clickInput = async (win, cursor) => {
    await moveCursor(win, cursor, ".app-input-text");
    await clickCursor(cursor);
    await hideCursor(cursor);
  };

  const clickSend = async (win, cursor) => {
    placeCursor(cursor, pointFor(win, ".app-input-text"));
    await wait(120);
    await moveCursor(win, cursor, ".app-send");
    await clickCursor(cursor);
    await hideCursor(cursor);
  };

  const resetWindow = (win) => {
    win.dataset.theme = "midnight";
    win.classList.remove("is-scanning", "is-peeking");
    win
      .querySelectorAll(".is-visible, .is-selected, .is-active")
      .forEach((el) =>
        el.classList.remove("is-visible", "is-selected", "is-active"),
      );
    const profile = win.querySelector(".app-profile");
    if (profile) profile.textContent = "Tutor";
    const start = win.querySelector(".app-start");
    if (start) start.classList.remove("is-hidden");
    const peekText = win.querySelector(".sw-peek-view-text");
    if (peekText) peekText.textContent = "";
    const peekBadge = win.querySelector(".sw-peek-badge");
    if (peekBadge) peekBadge.textContent = "Анализ";
    const peekScan = win.querySelector(".sw-peek-scan");
    if (peekScan) peekScan.hidden = false;
    clearComposer(win);
  };

  const resetThread = async (win) => {
    const thread = win.querySelector(".app-thread");
    if (!thread) return;
    if (!thread.childElementCount) {
      thread.classList.remove("is-resetting");
      return;
    }
    thread.classList.add("is-resetting");
    await wait(380);
    thread.replaceChildren();
    thread.classList.remove("is-resetting");
    const start = win.querySelector(".app-start");
    if (start) start.classList.remove("is-hidden");
    const chat = win.querySelector(".app-chat");
    if (chat) chat.scrollTop = 0;
  };

  const steps = {
    themes: async (win, cursor) => {
      await moveCursor(win, cursor, ".app-menu");
      await clickCursor(cursor);
      show(win, ".sw-menu");
      await moveCursor(win, cursor, ".sw-menu-settings");
      await clickCursor(cursor);
      hide(win, ".sw-menu");
      show(win, ".sw-settings");
      await wait(500);
      const order = ["sand", "mint", "slime", "ocean", "violet", "cherry", "sky", "midnight"];
      for (const name of order) {
        await moveCursor(win, cursor, `[data-theme-option="${name}"]`);
        await clickCursor(cursor);
        win.dataset.theme = name;
        selectTheme(win, name);
        await wait(1100);
      }
      await wait(700);
    },
    profiles: async (win, cursor) => {
      await moveCursor(win, cursor, ".app-profile");
      await clickCursor(cursor);
      show(win, ".sw-profile-menu");
      await moveCursor(win, cursor, '[data-profile="Code"]');
      await clickCursor(cursor);
      hide(win, ".sw-profile-menu");
      const profile = win.querySelector(".app-profile");
      if (profile) profile.textContent = "Code";
      await wait(300);
      await clickInput(win, cursor);
      await typePrompt(win, "Как перевернуть строку в Python?");
      await clickSend(win, cursor);
      addUser(win, "Как перевернуть строку в Python?");
      await wait(300);
      const thinking = addThinking(win);
      await wait(750);
      thinking.remove();
      await typeAnswer(win, "Срез с шагом -1:", codeBlock());
      await wait(1000);
    },
    screen: async (win, cursor) => {
      await moveCursor(win, cursor, ".sw-tool-monitor");
      await clickCursor(cursor);
      win.querySelector(".sw-tool-monitor").classList.add("is-active");
      win.classList.add("is-peeking");
      const badge = win.querySelector(".sw-peek-badge");
      const scan = win.querySelector(".sw-peek-scan");
      const text = win.querySelector(".sw-peek-view-text");
      if (badge) badge.textContent = "Анализ";
      if (scan) scan.hidden = false;
      await wait(800);
      if (scan) scan.hidden = true;
      const answer =
        "Вижу ошибку сборки в терминале.\n\nПричина: в цепочке импортов не хватает зависимости color-scheme.\n\nЧто сделать:\n1. Установите пакет color-scheme.\n2. Перезапустите npm run build.";
      for (const char of answer) {
        if (text) text.textContent += char;
        await wait(14);
      }
      if (badge) badge.textContent = "3 анализа";
      await wait(1800);
      await moveCursor(win, cursor, ".sw-peek-chat");
      await clickCursor(cursor);
      win.classList.remove("is-peeking");
      win.querySelector(".sw-tool-monitor").classList.remove("is-active");
      await wait(700);
    },
    history: async (win, cursor) => {
      await moveCursor(win, cursor, ".app-menu");
      await clickCursor(cursor);
      show(win, ".sw-menu");
      await moveCursor(win, cursor, ".sw-menu-history");
      await clickCursor(cursor);
      hide(win, ".sw-menu");
      show(win, ".sw-history");
      await wait(400);
      await moveCursor(win, cursor, '[data-history="python"]');
      await clickCursor(cursor);
      hide(win, ".sw-history");
      addPrewrittenUser(win, "Почему Python ругается на IndentationError?");
      addPrewrittenAi(win, "Сбит отступ или смешаны табы и пробелы. Выровняйте блок одинаковыми пробелами.");
      await wait(500);
      await clickInput(win, cursor);
      await typePrompt(win, "А как исправить?");
      await clickSend(win, cursor);
      addUser(win, "А как исправить?");
      await wait(300);
      const thinking = addThinking(win);
      await wait(750);
      thinking.remove();
      await typeAnswer(win, "Выделите блок и замените табы на четыре пробела - ошибка уйдёт.");
      await wait(1000);
    },
    images: async (win, cursor) => {
      await moveCursor(win, cursor, ".sw-tool-image");
      await clickCursor(cursor);
      show(win, ".sw-image-preview");
      await wait(400);
      await clickInput(win, cursor);
      await typePrompt(win, "Что на картинке?");
      await clickSend(win, cursor);
      hide(win, ".sw-image-preview");
      addUser(win, "Что на картинке?", true);
      await wait(300);
      const thinking = addThinking(win);
      await wait(750);
      thinking.remove();
      await typeAnswer(win, "Вижу график с ростом за последние месяцы. Похоже на отчёт по продажам.");
      await wait(1000);
    },
    whisper: async (win, cursor) => {
      await moveCursor(win, cursor, ".sw-tool-audio");
      await clickCursor(cursor);
      win.querySelector(".sw-tool-audio").classList.add("is-active");
      show(win, ".sw-wave");
      await wait(1500);
      hide(win, ".sw-wave");
      win.querySelector(".sw-tool-audio").classList.remove("is-active");
      addUser(win, "Системный звук");
      await wait(300);
      const thinking = addThinking(win);
      await wait(750);
      thinking.remove();
      await typeAnswer(
        win,
        "Слышу системный звук, микрофон не используется. Фрагмент: «Проверка связи, звук с компьютера идёт нормально».",
      );
      await wait(1000);
    },
  };

  const staticState = (demo, win) => {
    const cursor = win.querySelector(".sw-cursor");
    if (cursor) cursor.classList.remove("is-visible");
    if (demo === "themes") {
      win.dataset.theme = "sand";
      selectTheme(win, "sand");
      show(win, ".sw-settings");
    } else if (demo === "screen") {
      win.classList.add("is-peeking");
      win.querySelector(".sw-tool-monitor").classList.add("is-active");
      const scan = win.querySelector(".sw-peek-scan");
      if (scan) scan.hidden = true;
      const badge = win.querySelector(".sw-peek-badge");
      if (badge) badge.textContent = "3 анализа";
      const text = win.querySelector(".sw-peek-view-text");
      if (text) {
        text.textContent =
          "Вижу ошибку сборки в терминале.\n\nПричина: в цепочке импортов не хватает зависимости color-scheme.\n\nЧто сделать:\n1. Установите пакет color-scheme.\n2. Перезапустите npm run build.";
      }
    } else if (demo === "profiles") {
      const profile = win.querySelector(".app-profile");
      if (profile) profile.textContent = "Code";
      addPrewrittenUser(win, "Как перевернуть строку в Python?");
      addPrewrittenAi(win, "Срез с шагом -1:\nword = \"Aivex\"\nprint(word[::-1])");
    } else if (demo === "history") {
      show(win, ".sw-history");
    } else if (demo === "images") {
      addUser(win, "Что на картинке?", true);
      addPrewrittenAi(win, "Вижу график с ростом за последние месяцы. Похоже на отчёт по продажам.");
    } else if (demo === "whisper") {
      addPrewrittenUser(win, "Системный звук");
      addPrewrittenAi(
        win,
        "Слышу системный звук, микрофон не используется. Фрагмент: «Проверка связи, звук с компьютера идёт нормально».",
      );
    }
    clearComposer(win);
  };

  const waitUntilActive = async (win) => {
    while (win.dataset.active !== "true" && win.isConnected) {
      await wait(250);
    }
  };

  const addTilt = (win) => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    if (win.dataset.demo === "screen") return;
    const visual = win.closest(".showcase-visual");
    if (!visual) return;
    visual.addEventListener("pointermove", (event) => {
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      win.style.setProperty("--ry", `${x * 7}deg`);
      win.style.setProperty("--rx", `${-y * 7}deg`);
    });
    visual.addEventListener("pointerleave", () => {
      win.style.setProperty("--ry", "0deg");
      win.style.setProperty("--rx", "0deg");
    });
  };

  const runDemo = async (demo, win) => {
    const cursor = win.querySelector(".sw-cursor");
    for (;;) {
      await waitUntilActive(win);
      resetWindow(win);
      await resetThread(win);
      await wait(450);
      placeCursor(cursor, {
        x: 600,
        y: Math.round(win.offsetHeight * 0.45),
      });
      await wait(180);
      await steps[demo](win, cursor);
      await hideCursor(cursor);
      while (win.dataset.active === "true" && win.isConnected) {
        await wait(250);
      }
    }
  };

  document.querySelectorAll(".showcase-visual[data-demo]").forEach((visual) => {
    const demo = visual.dataset.demo;
    if (!templates[demo]) return;
    visual.innerHTML = templates[demo]();
    const win = visual.querySelector(".showcase-window");
    addTilt(win);
    if (reduced) {
      staticState(demo, win);
      return;
    }
    const windowHeight = win.getBoundingClientRect().height || 1;
    const threshold = Math.min(
      0.9,
      Math.max(0.5, (window.innerHeight - 80) / windowHeight),
    );
    const observer = new IntersectionObserver(
      ([entry]) => {
        win.dataset.active = entry.isIntersecting ? "true" : "false";
      },
      { threshold },
    );
    observer.observe(win);
    runDemo(demo, win);
  });
})();
