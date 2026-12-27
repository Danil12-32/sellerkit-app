(() => {
  const element = (id) => document.getElementById(id);
  const telegram = window.Telegram?.WebApp;
  const name = String(telegram?.initDataUnsafe?.user?.first_name || "").split(/\s+[|｜]\s+/, 1)[0].trim().slice(0, 40);
  const tips = [
    "Обложка должна сразу отвечать на два вопроса. Что это и зачем мне?",
    "Один слайд — одна мысль. Остальные аргументы разнеси по галерее.",
    "Проверь главный слайд в размере выдачи. Мелкий текст в ленте почти исчезает.",
    "Покажи товар в деле. Покупателю проще представить, как он им воспользуется.",
    "Вынеси важный размер на отдельный кадр. На фото без масштаба легко ошибиться.",
    "УТП работает лучше, когда его можно увидеть прямо на фото.",
    "Начни разбор карточки с первого кадра, заголовка и вопросов из отзывов.",
    "Если на обложке всё выделено, глаз не понимает, куда смотреть первым.",
    "Дай покупателю разглядеть товар. Оставь отступ между ним и текстом.",
    "Фраза «удобно в дороге» лучше работает вместе с кадром, где видно почему.",
    "Для сравнения двух обложек меняй один элемент за раз.",
    "Прочитай заголовок вслух. Если он звучит как список ключей, убери повторы."
  ];

  function greet() {
    const hour = new Date().getHours();
    const hello = hour < 6 ? "Доброй ночи" : hour < 12 ? "Доброе утро" : hour < 18 ? "Добрый день" : hour < 23 ? "Добрый вечер" : "Доброй ночи";
    element("homeGreeting").textContent = name ? hello + ", " + name : hello;
    const slot = Math.floor(Date.now() / 7_200_000);
    const next = tips[(slot + Math.floor(slot / tips.length)) % tips.length];
    element("homeDesignTip").textContent = next;
  }

  greet();
  function refreshVisiblePage() {
    if (document.hidden) return;
    greet();
    if (element("assistant").classList.contains("active")) renderControls();
  }
  setInterval(refreshVisiblePage, 60_000);
  document.addEventListener("visibilitychange", refreshVisiblePage);

  const userId = telegram?.initDataUnsafe?.user?.id;
  const storageKey = userId ? "sellerkit-assistant-dialogs:" + userId : null;
  let dialogs = [];
  if (storageKey) {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (Array.isArray(saved)) dialogs = saved.filter(dialog =>
        dialog && typeof dialog.id === "string" && Array.isArray(dialog.messages) &&
        dialog.messages.length > 0 && typeof dialog.title === "string"
      ).slice(0, 30);
    } catch {}
  }
  let current = null;
  let request = null;
  let accessRequest = null;
  let available = false;
  let accessText = "";
  let access = null;
  let usage = null;
  let usageTimer;

  const history = element("assistantHistory");
  const question = element("assistantQuestion");
  const status = element("assistantStatus");
  const accessNode = element("assistantAccess");
  const limits = element("assistantLimits");
  const requestBar = element("assistantRequestsBar");
  const daysBar = element("assistantDaysBar");

  function readableAnswer(value) {
    return String(value ?? "")
      .replace(/\r\n?/g, "\n")
      .replace(/^[ \t]{0,3}(?:`{3,}|~{3,})[^\n]*$/gm, "")
      .replace(/^[ \t]{0,3}#{1,6}(?:[ \t]+|$)/gm, "")
      .replace(/[ \t]+#{1,6}[ \t]*$/gm, "")
      .replace(/^[ \t]{0,3}(?:[-*_][ \t]*){3,}$/gm, "")
      .replace(/^[ \t]{0,3}>[ \t]?/gm, "")
      .replace(/!?\[([^\]\n]+)\]\([^)\n]+\)/g, "$1")
      .replace(/\*\*([^*\n]+)\*\*|__([^_\n]+)__/g, (_, bold, underline) => bold ?? underline)
      .replace(/(^|[\s([{"«–—])(?:\*([^*\s\n][^*\n]*?)\*|_([^_\s\n][^_\n]*?)_)(?=$|[\s.,!?;:)\]}"»–—])/gm,
        (_, before, a, b) => before + (a ?? b))
      .replace(/`([^`\n]+)`/g, "$1")
      .replace(/^([ \t]*)[-*+][ \t]+/gm, "$1• ")
      .replace(/\n(?:[ \t]*\n){2,}/g, "\n\n")
      .trim();
  }

  function renderHistory() {
    history.replaceChildren();
    element("assistantEmpty").hidden = dialogs.length > 0;
    for (const dialog of dialogs) {
      const button = document.createElement("button");
      button.className = "assistantHistoryRow";
      button.type = "button";
      const title = document.createElement("strong");
      title.textContent = dialog.title;
      const preview = document.createElement("small");
      preview.textContent = readableAnswer(dialog.messages.at(-1)?.content);
      button.append(title, preview);
      button.onclick = () => start(dialog);
      history.append(button);
    }
  }

  function appendMessage(role, content, { translate = false } = {}) {
    const bubble = document.createElement("p");
    bubble.className = role === "user" ? "assistantBubble assistantBubbleUser" : "assistantBubble";
    if (!translate) bubble.dataset.keepLanguage = "";
    bubble.textContent = role === "assistant" ? readableAnswer(content) : content;
    element("assistantMessages").append(bubble);
  }

  function renderThread() {
    if (!current) return;
    const title = element("assistantTitle");
    title.toggleAttribute("data-keep-language", Boolean(current.title));
    title.textContent = current.title || "Новый диалог";
    element("assistantMessages").replaceChildren();
    element("assistantContinue").hidden=current.messages.at(-1)?.role!=="assistant"||Boolean(request);
    if (!current.messages.length) appendMessage("assistant", "Я ИИ-дизайнер SellerKit. Расскажи, что продаёшь и что хочешь улучшить в карточке или тексте.\n\nРазработка @danyaaarrrrr52", { translate: true });
    for (const message of current.messages) appendMessage(message.role, message.content);
    if (request?.dialog === current) appendMessage("user", request.text);
    element("assistantSuggestions").hidden = current.messages.length > 0 || request?.dialog === current;
    const list = element("assistantMessages");
    list.scrollTop = list.scrollHeight;
  }

  function renderLimits(now) {
    limits.hidden = !access;
    window.dashboard?.daily(available && usage?.resetAt > now ? usage : null);
    if (!access) return;

    const today = available && usage?.resetAt > now ? usage : null;
    element("assistantRequestsValue").textContent = today ? String(today.remaining) : "—";
    element("assistantRequestsDetail").textContent = today
      ? today.periodEnd && today.used >= today.limit ? "Лимит периода исчерпан до " + new Date(today.periodEnd).toLocaleString("ru-RU") : "из " + today.dailyLimit + " · обновится в " + new Date(today.resetAt).toLocaleTimeString("ru-RU", {
        hour: "2-digit", minute: "2-digit"
      })
      : available ? "Дневной остаток пока недоступен" : "Нужна активная подписка";
    requestBar.hidden = !today;
    if (today) {
      requestBar.max = today.dailyLimit;
      requestBar.value = today.remaining;
    }

    const until = access.until;
    const unlimited = available && until === null;
    const days = available && Number.isFinite(until) ? Math.max(0, Math.ceil((until - now) / 86_400_000)) : 0;
    element("assistantDaysValue").textContent = unlimited ? "Без срока" : String(days);
    element("assistantDaysDetail").textContent = unlimited ? "Доступ владельца" : days > 0
      ? "Активна до " + new Date(until).toLocaleString("ru-RU", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })
      : until > 0 && until <= now ? "Доступ закончился" : "Активируй подписку в профиле";
    const start = access.accessStartedAt;
    const hasTerm = available && Number.isFinite(until) && Number.isFinite(start) && start < until;
    daysBar.hidden = !hasTerm;
    if (hasTerm) daysBar.value = Math.min(1, Math.max(0, (until - now) / (until - start)));
  }

  function renderControls() {
    const now = Date.now();
    if (available && Number.isFinite(access?.until) && access.until <= now) {
      available = false;
      accessText = "Срок доступа к ассистенту закончился.";
    }
    accessNode.textContent = accessText;
    accessNode.hidden = !accessText;
    renderLimits(now);
    element("assistantSend").disabled = !available || Boolean(request);
    element("assistantContinue").disabled=!available||Boolean(request)||usage?.remaining===0||Boolean(question.value.trim());
    question.readOnly = request?.dialog === current && Boolean(request);
  }

  function updateUsage(next) {
    if (!next) return;
    const { dailyLimit, remaining, resetAt } = next;
    if (!Number.isSafeInteger(dailyLimit) || dailyLimit < 1 || !Number.isSafeInteger(remaining) ||
        remaining < 0 || remaining > dailyLimit || !Number.isFinite(resetAt) || resetAt <= Date.now()) return;
    if (!next.periodEnd && usage && (resetAt < usage.resetAt || (resetAt === usage.resetAt && remaining > usage.remaining))) return;

    usage = { ...next, dailyLimit, remaining, resetAt };
    clearTimeout(usageTimer);
    usageTimer = setTimeout(() => {
      usage = null;
      renderControls();
      if (["home","assistant"].some(id=>element(id).classList.contains("active"))) refreshAccess();
    }, Math.min(2147483647,resetAt - Date.now()));
  }

  async function api(action, fields = {}) {
    const result = await fetch(SELLERKIT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({ action, initData: telegram.initData, language: window.sellerkitLanguage?.() || "ru", ...fields }),
      signal: AbortSignal.timeout(33000)
    });
    const data = await result.json().catch(() => ({}));
    if (!result.ok) throw Object.assign(new Error(data.error || "ASSISTANT_UNAVAILABLE"), { resetAt: data.resetAt, usage: data.usage });
    return data;
  }

  function refreshAccess() {
    if (accessRequest) return accessRequest;
    if (!telegram?.initData) {
      available = false;
      accessText = "Для переписки открой SellerKit через Telegram.";
      renderControls();
      return;
    }
    accessText = "Проверяем доступ…";
    renderControls();
    accessRequest = api("assistant_access").then((result) => {
      access = result;
      available = result.available === true;
      updateUsage(result.usage);
      accessText = available ? "" : "Переписка доступна в течение оплаченного срока подписки.";
    }).catch(error => {
      access = null;
      available = false;
      accessText = error.message === "INVALID_TELEGRAM_AUTH"
        ? "Сессия устарела. Закрой и снова открой SellerKit в Telegram."
        : "Не удалось проверить доступ к чату. Открой раздел ещё раз.";
    }).finally(() => {
      accessRequest = null;
      renderControls();
    });
    return accessRequest;
  }

  function overview() {
    current = null;
    element("assistantOverview").hidden = false;
    element("assistantThread").hidden = true;
    element("assistantOverview").insertBefore(limits, element("assistantHistoryHeading"));
    renderHistory();
    renderControls();
  }

  function start(dialog = null) {
    if (!element("assistant").classList.contains("active")) openPage("assistant");
    current = dialog || { id: crypto.randomUUID(), title: "", messages: [] };
    element("assistantOverview").hidden = true;
    element("assistantThread").hidden = false;
    element("assistantThread").append(limits);
    question.value = request?.dialog === current ? request.text : "";
    status.textContent = request?.dialog === current ? "Готовлю ответ…" : "";
    renderThread();
    renderControls();
  }

  function save(dialog) {
    dialogs = [dialog, ...dialogs.filter(item => item.id !== dialog.id)].slice(0, 30);
    try {
      if (!storageKey) return false;
      localStorage.setItem(storageKey, JSON.stringify(dialogs));
      return true;
    } catch {
      return false;
    }
  }

  element("assistantForm").onsubmit = async event => {
    event.preventDefault();
    const text = question.value.trim();
    if (!text || !current || !available || request) return;
    const dialog = current;
    request = { dialog, text };
    status.textContent = "Готовлю ответ…";
    renderThread();
    renderControls();

    try {
      const messages = dialog.messages.slice(-8).map(({ role, content }) => ({
        role, content: role === "assistant" ? (readableAnswer(content) || content).slice(-1800) : content.slice(0,1800)
      }));
      const data = await api("assistant_chat", { question: window.personal?.question(text)??text, language:window.personal?.language(text)||window.sellerkitLanguage?.()||"ru", history: messages });
      updateUsage(data.usage);
      const answer = typeof data.answer === "string" ? readableAnswer(data.answer) : "";
      if (!answer) throw Error("ASSISTANT_UNAVAILABLE");
      dialog.title ||= text.slice(0, 56);
      dialog.messages = [...dialog.messages, { role: "user", content: text }, { role: "assistant", content: answer }].slice(-80);
      dialog.at = Date.now();
      const saved = save(dialog);
      window.dashboard?.record("chat");
      if (current === dialog) {
        question.value = "";
        status.textContent = saved ? "" : "Диалог сохранён до закрытия страницы.";
      }
      if (!current) renderHistory();
    } catch (error) {
      updateUsage(error.usage);
      let message = {
        ASSISTANT_LIMIT: "Дневной лимит исчерпан. Попробуй позже.",
        PREF_LENGTH: "Сократи вопрос. Вместе с настройками доступно 2 000 символов.",
        ASSISTANT_TIMEOUT: "Ответ задержался. Попробуй задать вопрос ещё раз.",
        INVALID_ASSISTANT_INPUT: "Проверь текст вопроса. Максимум 2 000 символов.",
        INVALID_TELEGRAM_AUTH: "Сессия устарела. Открой SellerKit заново в Telegram."
      }[error.message] || "Ответ пока недоступен. Попробуй ещё раз.";
      if (error.message === "ASSISTANT_LIMIT" && Number.isFinite(error.resetAt)) {
        const reset = new Date(error.resetAt).toLocaleString("ru-RU", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
        message = "Дневной лимит исчерпан. Восстановится " + reset + ".";
      }
      if (error.message === "ASSISTANT_ACCESS_REQUIRED") {
        available = false;
        accessText = "Переписка доступна в течение оплаченного срока подписки.";
        message = "Проверь срок доступа в профиле.";
      }
      if (current === dialog) status.textContent = message;
    } finally {
      request = null;
      renderThread();
      renderControls();
    }
  };

  question.addEventListener("input",()=>{element("assistantContinue").disabled=!available||Boolean(request)||usage?.remaining===0||Boolean(question.value.trim())});
  element("assistantContinue").onclick=()=>{
    if(!current||request||!available||question.value.trim())return;
    const prompts={ru:"Продолжи предыдущий ответ с места остановки. Не повторяй начало, кратко заверши вывод и рекомендации.",en:"Continue your last answer from where it stopped. Finish briefly without repetition.",de:"Setze deine letzte Antwort ab dem Abbruch kurz und ohne Wiederholung fort.",zh:"从上一条回答中断处继续，简洁完成建议，不要重复。",th:"ตอบต่อจากจุดที่หยุด สรุปคำแนะนำสั้น ๆ ไม่ต้องซ้ำ"};
    question.value=prompts[window.sellerkitLanguage()]||prompts.ru;
    element("assistantForm").requestSubmit();
  };
  question.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing && matchMedia("(pointer: fine)").matches) {
      event.preventDefault();
      element("assistantForm").requestSubmit();
    }
  });
  for (const button of element("assistantSuggestions").querySelectorAll("button")) {
    button.onclick = () => {
      if (question.readOnly) return;
      const briefs = {
        ru:"Составь ТЗ на 5 слайдов карточки. Для каждого дай короткий заголовок, композицию и что показать на фото. Не выдумывай характеристики. Товар и факты: ",
        en:"Plan 5 listing slides. Give a short headline, layout and photo direction for each. Use only these product facts: ",
        de:"Plane 5 Produktfolien mit kurzer Überschrift, Layout und Fotoidee pro Folie. Nutze nur diese Produktdaten: ",
        zh:"规划五张商品图，每张提供短标题、构图和拍摄建议。只使用以下商品信息：",
        th:"วางแผนภาพสินค้า 5 สไลด์ พร้อมหัวข้อสั้น การจัดวาง และแนวทางถ่ายภาพแต่ละสไลด์ ใช้เฉพาะข้อมูลสินค้านี้: "
      };
      question.value = button.id==="wbBrief" ? briefs[window.sellerkitLanguage()] || briefs.ru : button.textContent;
      question.focus();
    };
  }
  for (const button of document.querySelectorAll("[data-assistant-new]")) button.onclick = () => start();
  for (const button of document.querySelectorAll("[data-assistant-open]")) button.onclick = () => openPage("assistant");
  element("assistantBack").onclick = overview;

  window.sellerDesigner = { clear(){if(request)return alert("Дождись ответа ассистента.");if(storageKey)localStorage.removeItem(storageKey);dialogs=[];current=null;question.value="";renderHistory()}, updateUsage, latest:()=>dialogs[0], resume:()=>start(dialogs[0]), draft(text) { start(); question.value=text; }, open() { overview(); refreshAccess(); } };
window.dashboard?.render();
  if (telegram?.initData && window.dashboard) refreshAccess();
})();

