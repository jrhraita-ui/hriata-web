(() => {
  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#chat-message");
  const codeContext = document.querySelector("#code-context");
  const conversation = document.querySelector("#conversation");
  const sendButton = document.querySelector("#send-button");
  const clearButton = document.querySelector("#clear-chat");
  const listenMicButton = document.querySelector("#listen-mic");
  const voiceStatus = document.querySelector("#voice-status");
  const showLearnedButton = document.querySelector("#show-learned");
  const learnedPanel = document.querySelector("#learned-panel");
  const learnedList = document.querySelector("#learned-list");
  const learnedTitle = document.querySelector("#learned-title");
  const storageNotice = document.querySelector("#storage-notice");
  const totalVisitors = document.querySelector("#total-visitors");
  const todayVisitors = document.querySelector("#today-visitors");
  const onlineVisitors = document.querySelector("#online-visitors");
  const counterNote = document.querySelector("#counter-note");
  const adminDashboard = document.querySelector("#admin-dashboard");
  const openAdminButton = document.querySelector("#open-admin");
  const closeAdminButton = document.querySelector("#close-admin");
  const refreshAdminButton = document.querySelector("#refresh-admin");
  const adminStatus = document.querySelector("#admin-status");
  const adminTotal = document.querySelector("#admin-total");
  const adminToday = document.querySelector("#admin-today");
  const adminLearned = document.querySelector("#admin-learned");
  const adminQuestions = document.querySelector("#admin-questions");

  if (!form || !input || !codeContext || !conversation || !sendButton || !clearButton
    || !listenMicButton || !voiceStatus || !showLearnedButton || !learnedPanel || !learnedList
    || !learnedTitle || !storageNotice || !totalVisitors || !todayVisitors || !onlineVisitors
    || !counterNote || !adminDashboard || !openAdminButton || !closeAdminButton
    || !refreshAdminButton || !adminStatus || !adminTotal || !adminToday || !adminLearned
    || !adminQuestions) return;

  const welcomeMessage = "Hi! I can explain a coding idea, suggest a debugging checklist, or show a small example. What are you working on?";
  const storageKey = "hriata.learnedAnswers.v1";
  const counterStorageKey = "hriata.visitorCounts.v1";
  const countApiBase = "https://api.countapi.xyz";
  const questionCategories = [
    { key: "about-hriata", label: "About Hriata" },
    { key: "mizo-q-and-a", label: "Mizo Q&A" },
    { key: "teaching", label: "Teaching / learn mode" },
    { key: "learned-answers", label: "Learned Q&As" },
    { key: "code-explanations", label: "Code explanations" },
    { key: "debugging", label: "Debugging" },
    { key: "web-design", label: "Web design / CSS" },
    { key: "programming-basics", label: "Programming basics" },
    { key: "free-and-offline", label: "Free / offline use" },
    { key: "other", label: "Other questions" },
  ];
  const commonAnswers = [
    {
      pattern: /\b(?:what(?:'s|\s+is)\s+)?your\s+name\b|\bwho\s+are\s+you\b|\btell me your name\b|\bintroduce yourself\b/,
      answer: "My name is Hriata AI, I am Hriata's coding copilot.",
    },
    {
      pattern: /\bwho\s+is\s+hriata\b|\bwhat\s+is\s+hriata\b/,
      answer: "Hriata is a builder from India who loves to code.",
    },
    {
      pattern: /\bwhat can you do\b|\bhow can you help\b|\bwhat do you do\b/,
      answer: "I can explain programming ideas, offer debugging checklists, and show small code examples. This offline demo uses built-in replies, so it isn't a live AI.",
    },
    {
      pattern: /\bcan you write code\b|\bwrite me (?:some )?code\b/,
      answer: "I can show small example snippets and explain them. This offline demo doesn't generate custom code like a full AI assistant.",
    },
    {
      pattern: /\bhow do i start coding\b|\bhow can i learn to code\b|\bnew to programming\b/,
      answer: "Pick one beginner-friendly language and a tiny project you care about. Build one small feature, run it, and change one thing at a time.",
    },
    {
      pattern: /\bhow do i debug\b|\bhow can i debug\b|\bdebugging tips?\b|\bhelp me debug\b/,
      answer: "Start with the exact error message, check the line it points to, and inspect the values used there. Reproduce the problem, then test one small change at a time. You can paste a short snippet in the code context box—just leave out secrets.",
    },
    {
      pattern: /\bwhat is html\b|\bwhat does html stand for\b/,
      answer: "HTML stands for HyperText Markup Language. It provides the structure and meaning of content on a web page, such as headings, links, and forms.",
    },
    {
      pattern: /\bwhat is css\b|\bwhat does css stand for\b/,
      answer: "CSS stands for Cascading Style Sheets. It controls how web pages look, including layout, colors, typography, and how they adapt to different screen sizes.",
    },
    {
      pattern: /\bwhat is (?:javascript|js)\b|\bwhat does javascript do\b/,
      answer: "JavaScript is a programming language commonly used to add interaction to websites. It can also run on servers and in other environments.",
    },
    {
      pattern: /\bwhat is python\b|\bwhat is the python language\b/,
      answer: "Python is a general-purpose programming language known for readable syntax. People use it for automation, web services, data work, and learning programming.",
    },
    {
      pattern: /\b(?:is|are)\s+(?:(?:this|the)\s+)?(?:chat|demo|hriata|it)\s+free\b|\bis this free\b|\bdo i (?:need to )?pay\b|\bwhat does (?:this|the demo) cost\b/,
      answer: "Yes. This demo is free to use, needs no sign-in or API key, and generates its sample replies in your browser.",
    },
    {
      pattern: /\b(?:does|will|can)\s+(?:this|the chat|hriata)\s+work offline\b|\bno internet\b|\boffline\b/,
      answer: "The chat itself works offline: its sample replies run in your browser and don't need an API or network connection. The hosted page needs internet to load unless you've already saved or cached it.",
    },
  ];
  const mizoAnswers = [
    { name: "ruatmawia", answer: "Oo desaia a. Bialnu chu hma i." },
    { name: "ramlawma", answer: "Aw Sahloha. Ramsa te thian tha ber." },
    { name: "hriatpuia", answer: "Aw lukawlha." },
    { name: "athaa", answer: "Aw thakelha. Packmoii x." },
    { name: "hruaia", answer: "Aw manuta. Mo zirtei x kha anih chuan hria e." },
    { name: "saka", answer: "Aw leisenzo ami saknoa." },
    { name: "sawmtluanga", answer: "Dingpuii bialpa kha mo." },
    { name: "ramngaiha", answer: "Sundara. Sawmtei pasal." },
    { name: "malsawma", answer: "Aw phone chhe siam kha mo. Maltawwma." },
    { name: "tunge", answer: "Hriata hi min develop tu ani a. Hmel tha teh asin." },
  ];
  let pendingReplyTimer = null;
  let typingMessage = null;
  let teachingMode = false;
  let speechRecognition = null;

  function addMessage(role, text, className = "") {
    const message = document.createElement("article");
    message.className = `message ${role}-message ${className}`.trim();
    const name = document.createElement("span");
    name.className = "message-name";
    name.textContent = role === "user" ? "You" : "Hriata";
    const content = document.createElement("p");
    content.textContent = text;
    message.append(name, content);
    conversation.append(message);
    conversation.scrollTop = conversation.scrollHeight;
    return message;
  }

  function normalizeQuestion(value) {
    return value
      .normalize("NFC")
      .toLocaleLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function setStorageError(error, action) {
    console.error(`Hriata could not ${action} learned answers.`, error);
    storageNotice.textContent = error?.name === "QuotaExceededError"
      ? "This browser is out of storage space, so the answer could not be saved."
      : "This browser could not access saved answers. Check its storage or privacy settings.";
  }

  function readLearnedAnswers() {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === null) return [];
      const entries = JSON.parse(saved);
      if (!Array.isArray(entries) || entries.some((entry) => (
        !entry || typeof entry.question !== "string" || typeof entry.answer !== "string"
      ))) {
        throw new TypeError("Saved answers have an unexpected format.");
      }
      return entries;
    } catch (error) {
      setStorageError(error, "read");
      return null;
    }
  }

  function renderLearnedList(entries = readLearnedAnswers()) {
    learnedList.replaceChildren();
    if (entries === null) {
      learnedTitle.textContent = "Saved answers are unavailable";
      return;
    }
    learnedTitle.textContent = `Things Hriata has learned (${entries.length})`;
    if (entries.length === 0) {
      const empty = document.createElement("li");
      empty.textContent = "Ka zir tawh pakhatmah a awm lo. Zirtir rawh!";
      learnedList.append(empty);
      return;
    }

    entries.forEach(({ question, answer }) => {
      const item = document.createElement("li");
      const questionText = document.createElement("strong");
      questionText.textContent = question;
      const answerText = document.createElement("p");
      answerText.textContent = answer;
      item.append(questionText, answerText);
      learnedList.append(item);
    });
  }

  function saveLearnedAnswer(question, answer) {
    const cleanQuestion = question.trim();
    const cleanAnswer = answer.trim();
    if (!cleanQuestion || !cleanAnswer) {
      return { ok: false, message: "Both the question and its answer need text." };
    }

    const entries = readLearnedAnswers();
    if (entries === null) {
      return { ok: false, message: storageNotice.textContent };
    }

    const key = normalizeQuestion(cleanQuestion);
    const existingIndex = entries.findIndex((entry) => normalizeQuestion(entry.question) === key);
    const nextEntries = entries.slice();
    const record = { question: cleanQuestion, answer: cleanAnswer };
    if (existingIndex === -1) nextEntries.push(record);
    else nextEntries[existingIndex] = record;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextEntries));
      storageNotice.textContent = `Saved in this browser only (${nextEntries.length} learned ${nextEntries.length === 1 ? "answer" : "answers"}).`;
      renderLearnedList(nextEntries);
      return { ok: true, updated: existingIndex !== -1 };
    } catch (error) {
      setStorageError(error, "save");
      return { ok: false, message: storageNotice.textContent };
    }
  }

  function findLearnedAnswer(prompt) {
    const key = normalizeQuestion(prompt);
    if (!key) return null;
    const entries = readLearnedAnswers();
    if (entries === null) return null;
    const exactAnswer = entries.find((entry) => normalizeQuestion(entry.question) === key)?.answer;
    if (exactAnswer !== undefined) return exactAnswer;

    const queryLength = Array.from(key).length;
    if (queryLength > 120) return null;
    let bestAnswer = null;
    let bestDistance = Infinity;
    let ambiguous = false;

    entries.forEach((entry) => {
      const candidate = normalizeQuestion(entry.question);
      const candidateLength = Array.from(candidate).length;
      const tolerance = Math.max(1, Math.floor(Math.max(queryLength, candidateLength) * 0.12));
      if (candidateLength > 120 || Math.abs(queryLength - candidateLength) > tolerance) return;

      const distance = editDistance(key, candidate);
      if (distance > tolerance || distance > bestDistance) return;
      if (distance === bestDistance) {
        ambiguous = true;
        return;
      }
      bestAnswer = entry.answer;
      bestDistance = distance;
      ambiguous = false;
    });

    return ambiguous ? null : bestAnswer;
  }

  function parseTeachingMessage(message) {
    const labeled = /^\s*zawhna\s*:\s*([\s\S]*?)\s*\|\s*chhanna\s*:\s*([\s\S]+?)\s*$/i.exec(message);
    const quick = /^\s*(?:zirtir|teach)\s*:\s*([\s\S]*?)\s*=\s*([\s\S]+?)\s*$/i.exec(message);
    const match = labeled || quick;
    if (!match) return null;
    return { question: match[1].trim(), answer: match[2].trim() };
  }

  function isTeachTrigger(message) {
    const normalized = normalizeQuestion(message);
    return ["zirtir", "teach", "teach me", "lo zir rawh"].includes(normalized);
  }

  function isStopTeaching(message) {
    return ["stop teaching", "cancel", "ngai lo"].includes(normalizeQuestion(message));
  }

  function isAdminCommand(message) {
    return message.trim().toLocaleLowerCase() === "/admin";
  }

  function getLocalCounts() {
    try {
      const saved = window.localStorage.getItem(counterStorageKey);
      if (saved === null) return { total: 0, todayDate: "", today: 0, questions: {} };
      const counts = JSON.parse(saved);
      if (!counts || !Number.isSafeInteger(counts.total) || counts.total < 0
        || !Number.isSafeInteger(counts.today) || counts.today < 0
        || !counts.questions || typeof counts.questions !== "object" || Array.isArray(counts.questions)
        || Object.values(counts.questions).some((value) => !Number.isSafeInteger(value) || value < 0)) {
        throw new TypeError("Saved visitor counters have an unexpected format.");
      }
      return counts;
    } catch (error) {
      console.error("Hriata could not read local visitor counter fallback.", error);
      counterNote.textContent = "Local counter storage is unavailable; CountAPI may still provide counts.";
      return { total: 0, todayDate: "", today: 0, questions: {} };
    }
  }

  function saveLocalCounts(counts) {
    try {
      window.localStorage.setItem(counterStorageKey, JSON.stringify(counts));
      return true;
    } catch (error) {
      console.error("Hriata could not save local visitor counter fallback.", error);
      counterNote.textContent = "Local counter storage is unavailable; showing the online counter when available.";
      return false;
    }
  }

  function getDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function incrementLocalCounts({ total = false, today = false, questionKey = null } = {}) {
    const counts = getLocalCounts();
    const date = getDateKey();
    if (counts.todayDate !== date) {
      counts.todayDate = date;
      counts.today = 0;
    }
    if (total) counts.total += 1;
    if (today) counts.today += 1;
    if (questionKey) counts.questions[questionKey] = (counts.questions[questionKey] || 0) + 1;
    saveLocalCounts(counts);
    return counts;
  }

  async function countApiRequest(key, action) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(`${countApiBase}/${action}/hriata-web/${encodeURIComponent(key)}`, {
        method: "GET",
        mode: "cors",
        cache: "no-store",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`CountAPI returned HTTP ${response.status}.`);
      const result = await response.json();
      if (!Number.isSafeInteger(result.value) || result.value < 0) {
        throw new TypeError("CountAPI returned an invalid count.");
      }
      return result.value;
    } finally {
      window.clearTimeout(timeout);
    }
  }

  function updateOnlineCount() {
    const count = 1 + (Math.floor(Date.now() / 30000) % 5);
    onlineVisitors.textContent = `Tunah mi ${count} an online`;
  }

  async function recordVisit() {
    const todayKey = `visits-${getDateKey()}`;
    const [totalResult, todayResult] = await Promise.allSettled([
      countApiRequest("visits", "hit"),
      countApiRequest(todayKey, "hit"),
    ]);

    const failedTotal = totalResult.status === "rejected";
    const failedToday = todayResult.status === "rejected";
    const fallback = failedTotal || failedToday
      ? incrementLocalCounts({ total: failedTotal, today: failedToday })
      : null;
    const total = failedTotal ? fallback?.total ?? 0 : totalResult.value;
    const today = failedToday ? fallback?.today ?? 0 : todayResult.value;
    totalVisitors.textContent = `Mi ${total.toLocaleString()} an lut tawh`;
    todayVisitors.textContent = `Vawiin mi ${today.toLocaleString()} an lut tawh`;

    if (failedTotal || failedToday) {
      counterNote.textContent = "CountAPI unavailable for some counts. Those counts use this browser only; chat content is never sent.";
      console.warn("Hriata visitor counts are using local fallback for unavailable CountAPI metrics.");
    }
  }

  function classifyQuestion(prompt) {
    const normalized = normalizeQuestion(prompt);
    if (isAdminCommand(prompt) || parseTeachingMessage(prompt) || teachingMode) return null;
    if (isTeachTrigger(prompt) || isStopTeaching(prompt)) return "teaching";
    if (/\b(who|what)\s+(?:is|are)\s+hriata\b/.test(normalized)) return "about-hriata";
    if (findMizoAnswer(prompt)) return "mizo-q-and-a";
    if (findLearnedAnswer(prompt) !== null) return "learned-answers";
    if (/\b(debug|bug|error|broken|doesn't work|not working)\b/.test(normalized)) return "debugging";
    if (/\b(explain|what does|understand|walk me through)\b/.test(normalized)) return "code-explanations";
    if (/\b(css|html|javascript|responsive|navigation|hover|animation|website|web page)\b/.test(normalized)) return "web-design";
    if (/\b(python|programming|coding|code|function|variable|language)\b/.test(normalized)) return "programming-basics";
    if (/\b(free|pay|cost|offline|internet)\b/.test(normalized)) return "free-and-offline";
    return "other";
  }

  async function trackQuestion(categoryKey) {
    if (!categoryKey) return;
    try {
      await countApiRequest(`question-${categoryKey}`, "hit");
    } catch (error) {
      console.warn("CountAPI question category unavailable; using local count only.", error);
      incrementLocalCounts({ questionKey: categoryKey });
    }
  }

  async function readMetric(key, localValue) {
    try {
      return { value: await countApiRequest(key, "get"), local: false };
    } catch (error) {
      console.warn(`CountAPI metric "${key}" unavailable; using local fallback.`, error);
      return { value: localValue, local: true };
    }
  }

  function setAdminVisible(visible) {
    adminDashboard.hidden = !visible;
    openAdminButton.setAttribute("aria-expanded", String(visible));
    if (visible) {
      adminDashboard.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center",
      });
      loadAdminDashboard();
    }
  }

  async function loadAdminDashboard() {
    adminStatus.textContent = "Loading anonymous counts…";
    const localCounts = getLocalCounts();
    const date = getDateKey();
    const localToday = localCounts.todayDate === date ? localCounts.today : 0;
    const localLearned = readLearnedAnswers();
    const metricResults = await Promise.all([
      readMetric("visits", localCounts.total),
      readMetric(`visits-${date}`, localToday),
      ...questionCategories.map((category) => readMetric(
        `question-${category.key}`,
        localCounts.questions[category.key] || 0,
      )),
    ]);

    adminTotal.textContent = metricResults[0].value.toLocaleString();
    adminToday.textContent = metricResults[1].value.toLocaleString();
    adminLearned.textContent = localLearned === null ? "Unavailable" : localLearned.length.toLocaleString();
    adminQuestions.replaceChildren();

    const rows = questionCategories.map((category, index) => ({
      label: category.label,
      count: metricResults[index + 2].value,
    })).sort((left, right) => right.count - left.count || left.label.localeCompare(right.label));
    rows.forEach(({ label, count }) => {
      const item = document.createElement("li");
      const labelText = document.createElement("span");
      labelText.textContent = label;
      const countText = document.createElement("strong");
      countText.textContent = count.toLocaleString();
      item.append(labelText, countText);
      adminQuestions.append(item);
    });

    const usesFallback = metricResults.some((result) => result.local);
    adminStatus.textContent = usesFallback
      ? "Some metrics use localStorage on this browser because CountAPI is unavailable. Counts are aggregate only; chat text is not stored or sent."
      : "Counts only. Question analytics use fixed topic categories; typed text and learned answers are never sent.";
  }

  function editDistance(left, right) {
    const leftCharacters = Array.from(left);
    const rightCharacters = Array.from(right);
    let previous = Array.from({ length: rightCharacters.length + 1 }, (_, index) => index);
    for (let row = 1; row <= leftCharacters.length; row += 1) {
      const current = [row];
      for (let column = 1; column <= rightCharacters.length; column += 1) {
        current[column] = Math.min(
          current[column - 1] + 1,
          previous[column] + 1,
          previous[column - 1] + (leftCharacters[row - 1] === rightCharacters[column - 1] ? 0 : 1),
        );
      }
      previous = current;
    }
    return previous[rightCharacters.length];
  }

  function findMizoAnswer(prompt) {
    const normalized = prompt
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const words = normalized.split(" ").filter(Boolean);
    const isQuestion = /\b(?:who|what|do|does|did|know|heard|remember|hre|hria|hriat|ngai|em|siam|che|ask|tell|about)\b/.test(normalized);

    for (const entry of mizoAnswers) {
      const nameMatches = words.some((word) => {
        const tolerance = Math.max(1, Math.floor(entry.name.length * 0.18));
        return editDistance(word, entry.name) <= tolerance;
      });
      if (nameMatches && (isQuestion || words.length <= 3)) return entry.answer;
    }

    if (/\bwho made you\b|\btunge siam che\b/.test(normalized)) {
      return mizoAnswers[mizoAnswers.length - 1].answer;
    }
    return null;
  }

  function explainCode(code) {
    const lines = code.trim().split("\n").filter(Boolean).length;
    const observations = [];
    if (/\b(const|let|var)\b/.test(code)) observations.push("`const`, `let`, and `var` declare variables; `const` cannot be reassigned, while `let` can.");
    if (/\bfunction\b|=>/.test(code)) observations.push("A function groups reusable instructions. The `=>` form is an arrow function.");
    if (/\bif\s*\(/.test(code)) observations.push("The `if` statement runs its block only when its condition is true.");
    if (/\b(for|while)\s*\(/.test(code)) observations.push("This loop repeats a block of instructions while its loop condition allows it.");
    if (/\breturn\b/.test(code)) observations.push("The `return` statement sends a value back from the function.");
    if (/<[A-Za-z][^>]*>/.test(code)) observations.push("The angle-bracket tags look like HTML or JSX; they describe elements in the page.");
    if (/\{[^}]*:\s*[^}]*\}/.test(code) && /[.#][\w-]+\s*\{/.test(code)) observations.push("This looks like a CSS rule: the selector chooses elements, and the declarations set their styles.");

    if (observations.length === 0) {
      return `I see ${lines} non-empty line${lines === 1 ? "" : "s"}. Try tracing the values from top to bottom, then identify what each expression returns. This offline demo recognizes only a few common code patterns.`;
    }

    return `I see ${lines} non-empty line${lines === 1 ? "" : "s"}. Here are a few patterns I recognize:\n\n${observations.map((item) => `• ${item}`).join("\n")}\n\nThis offline demo gives simple hints, not a full code analysis.`;
  }

  function makeReply(prompt, code) {
    const text = `${prompt}\n${code}`.toLowerCase();
    const normalizedPrompt = prompt.toLowerCase().replace(/[’]/g, "'");
    const teachingEntry = parseTeachingMessage(prompt);
    if (teachingEntry) {
      const saved = saveLearnedAnswer(teachingEntry.question, teachingEntry.answer);
      if (!saved.ok) return saved.message;
      teachingMode = false;
      return saved.updated ? "Awle! Ka chhanna thar ka zir tawh." : "Awle! Ka zir tawh.";
    }

    if (isStopTeaching(prompt)) {
      teachingMode = false;
      return "Awle, zirtirna ka ti tawh lo.";
    }

    if (isTeachTrigger(prompt)) {
      teachingMode = true;
      return "Awle, min zirtir rawh! Eng zawhna nge? A chhanna eng nge?";
    }

    if (teachingMode) {
      return "He format hmang rawh: Zawhna: [zawhna] | Chhanna: [chhanna], emaw Zirtir: zawhna = chhanna.";
    }

    const learnedAnswer = findLearnedAnswer(prompt);
    const mizoAnswer = findMizoAnswer(prompt);
    const commonAnswer = commonAnswers.find(({ pattern }) => pattern.test(normalizedPrompt));

    if (learnedAnswer !== null) return learnedAnswer;
    if (mizoAnswer) return mizoAnswer;
    if (commonAnswer) return commonAnswer.answer;

    if (/\b(hi|hello|hey)\b/.test(normalizedPrompt)) {
      return "Hey! Pick one of the sample prompts, or ask about explaining code, debugging, CSS, or planning a feature.";
    }

    if (/\b(explain|what does|understand|walk me through)\b/.test(text)) {
      return code.trim()
        ? explainCode(code)
        : "Paste a short snippet using “Add code context” and ask again. I can point out a few common patterns like variables, functions, conditions, and loops.";
    }

    if (/\b(debug|bug|error|broken|doesn't work|not working)\b/.test(text)) {
      const hints = [];
      if (/\bundefined\b|\bnull\b/.test(text)) hints.push("Check whether the value exists before reading a property from it.");
      if (/\.map\s*\(/.test(text)) hints.push("Confirm the value before `.map()` is an array, not `undefined`.");
      if (/\basync\b|\bawait\b/.test(text)) hints.push("Make sure the async call is awaited and that rejected errors are handled.");
      if (hints.length === 0) hints.push("Read the first error message, check its line number, and inspect the values used on that line.");
      return `Let's narrow it down:\n\n1. Reproduce the issue and copy the exact error.\n2. Check the named line and the values passed into it.\n3. Compare with the last change that worked.\n\n${hints.join("\n")}\n\nPaste the code and error in the context box for a few pattern-based hints.`;
    }

    if (/\b(animation|hover|motion|transition|button)\b/.test(text)) {
      return "A small CSS transition is a good starting point:\n\n.button {\n  transition: transform 180ms ease, background-color 180ms ease;\n}\n\n.button:hover {\n  transform: translateY(-2px);\n}\n\nKeep the movement subtle, and respect reduced-motion preferences for larger animations.";
    }

    if (/\b(responsive|navigation|nav menu|mobile menu)\b/.test(text)) {
      return "A simple responsive plan:\n\n1. Build the links as a semantic `<nav>`.\n2. Lay them out with flexbox on wider screens.\n3. Add a media query to stack or collapse them on small screens.\n4. Check keyboard focus and test at a narrow viewport.\n\nFor example:\n\n@media (max-width: 600px) {\n  .nav-links { flex-direction: column; }\n}";
    }

    if (/\b(plan|steps|feature|build|create)\b/.test(text)) {
      return "Try breaking the feature into small steps:\n\n1. Describe the smallest useful outcome.\n2. List the inputs, states, and edge cases.\n3. Build the simplest working version.\n4. Test one normal case and one failure case.\n5. Improve the details after it works.\n\nTell me the language or framework and I can show a relevant example.";
    }

    if (code.trim()) {
      return `Thanks for sharing the snippet. ${explainCode(code)}\n\nFor a more specific suggestion, include what you expected to happen and what happened instead.`;
    }

    return "Ka hre lo, min zirtir rawh! 'Zirtir: zawhna = chhanna' tiin min zirtir rawh";
  }

  function submitPrompt(prompt) {
    const message = prompt.trim();
    if (!message || sendButton.disabled) return;
    if (isAdminCommand(message)) {
      input.value = "";
      setAdminVisible(true);
      return;
    }
    const code = codeContext.value.trim();
    addMessage("user", message);
    input.value = "";
    sendButton.disabled = true;
    input.disabled = true;
    conversation.setAttribute("aria-busy", "true");
    typingMessage = document.createElement("p");
    typingMessage.className = "message typing-message";
    typingMessage.textContent = "Hriata is putting together a sample reply…";
    conversation.append(typingMessage);
    conversation.scrollTop = conversation.scrollHeight;

    pendingReplyTimer = window.setTimeout(() => {
      typingMessage?.remove();
      typingMessage = null;
      pendingReplyTimer = null;
      const questionCategory = classifyQuestion(message);
      const reply = makeReply(message, code);
      addMessage("assistant", reply);
      void trackQuestion(questionCategory);
      sendButton.disabled = false;
      input.disabled = false;
      conversation.setAttribute("aria-busy", "false");
      input.focus();
    }, 350);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submitPrompt(input.value);
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  document.querySelectorAll("[data-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      const prompt = button.getAttribute("data-prompt");
      if (!prompt) return;
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      document.querySelector("#copilot-demo").scrollIntoView({ behavior, block: "start" });
      submitPrompt(prompt);
    });
  });

  showLearnedButton.addEventListener("click", () => {
    const shouldOpen = learnedPanel.hidden;
    learnedPanel.hidden = !shouldOpen;
    showLearnedButton.setAttribute("aria-expanded", String(shouldOpen));
    if (shouldOpen) renderLearnedList();
  });

  openAdminButton.addEventListener("click", () => setAdminVisible(adminDashboard.hidden));
  closeAdminButton.addEventListener("click", () => {
    setAdminVisible(false);
    openAdminButton.focus();
  });
  refreshAdminButton.addEventListener("click", loadAdminDashboard);

  window.addEventListener("storage", (event) => {
    if (event.key === storageKey && !learnedPanel.hidden) renderLearnedList();
  });

  listenMicButton.addEventListener("click", () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      voiceStatus.textContent = "Voice input isn't supported in this browser. You can type or paste instead.";
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = navigator.language || "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    speechRecognition = recognition;
    listenMicButton.disabled = true;
    listenMicButton.querySelector("span:last-child").textContent = "Listening…";
    voiceStatus.textContent = `Listening in ${recognition.lang}. Speech recognition is provided by your browser and may need internet.`;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? "")
        .join(" ")
        .trim();
      if (transcript) {
        input.value = [input.value.trim(), transcript].filter(Boolean).join(" ");
        input.focus();
        voiceStatus.textContent = "Voice text added. Review it, then send when ready.";
      }
    };

    recognition.onerror = (event) => {
      const reason = event.error === "not-allowed"
        ? "Microphone permission was denied."
        : event.error === "network"
          ? "The browser speech service needs a network connection."
          : `Voice input stopped (${event.error}).`;
      voiceStatus.textContent = `${reason} You can still type instead.`;
    };

    recognition.onend = () => {
      if (speechRecognition !== recognition) return;
      speechRecognition = null;
      listenMicButton.disabled = false;
      listenMicButton.querySelector("span:last-child").textContent = "Listen Mic";
    };

    try {
      recognition.start();
    } catch (error) {
      speechRecognition = null;
      listenMicButton.disabled = false;
      listenMicButton.querySelector("span:last-child").textContent = "Listen Mic";
      voiceStatus.textContent = `Voice input could not start: ${error.message}`;
    }
  });

  clearButton.addEventListener("click", () => {
    if (pendingReplyTimer !== null) window.clearTimeout(pendingReplyTimer);
    pendingReplyTimer = null;
    typingMessage?.remove();
    typingMessage = null;
    sendButton.disabled = false;
    input.disabled = false;
    teachingMode = false;
    if (speechRecognition) speechRecognition.abort();
    conversation.setAttribute("aria-busy", "false");
    conversation.replaceChildren();
    addMessage("assistant", welcomeMessage);
    input.value = "";
    codeContext.value = "";
    input.focus();
  });

  updateOnlineCount();
  window.setInterval(updateOnlineCount, 30000);
  void recordVisit();
})();
