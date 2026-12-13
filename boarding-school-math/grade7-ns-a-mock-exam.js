(function () {
  "use strict";
  const exam = window.GFIELDGrade7UnitMock || window.GFIELDGrade7NSAExam || window.GFIELDAMC10Mock || window.GFIELDAMC12Mock;
  const localRecords = window.GFIELDLocalLearningRecord;
  if (!exam || !Array.isArray(exam.items) || !exam.items.length || !Array.isArray(exam.standards)) return;
  const expressionsMock = ["7.EE.A", "7.EE.B"].includes(exam.clusterId);
  const geometryMock = ["7.G.A", "7.G.B"].includes(exam.clusterId);
  const localizedUnitMock = geometryMock || ["7.SP.A", "7.SP.B", "7.SP.C.models"].includes(exam.clusterId);
  const practicePlan = window.GFIELDGrade7MockReviewPractice?.[exam.clusterId];
  const studyTopics = ["7.NS.A", "7.RP.A", "7.SP.C"].includes(exam.clusterId) && window.GFIELDGrade7NSAStudyTopics
    ? window.GFIELDGrade7NSAStudyTopics : null;
  const course = studyTopics && studyTopics.courseForCluster(exam.clusterId);
  const reviewSession = window.GFIELDGrade7MockReviewSession;
  const localeCopy = {
    ko: { title: "문항 복습", practice: "관련 연습 풀기", count: (n, total) => `관련 연습 ${n} / ${total}문항 완료`,
      next: "다음 관련 연습", done: "연습 완료", score: (n, total) => `${n} / ${total} 정답`, workbook: "단원 워크북 열기", unanswered: "미응답", yourAnswer: "내 답", answer: "정답",
      question: n => `문항 ${n}`, questionTitle: (n, standard, focus) => `문항 ${n} · ${standard} · ${focus}`, progress: (n, total) => `${n} / ${total} 응답`,
      submitted: "제출 완료 · 결과", expired: "제한 시간 종료 · 결과", scoreCaption: n => `이번 회차 정답 · ${n}문항 응답`,
      boundarySaved: "이번 점수는 이 회차의 정답 수입니다. 결과 요약은 이 기기에, 문항별 답은 현재 탭에 저장됩니다.",
      boundaryUnsaved: "이번 점수는 이 회차의 정답 수입니다. 현재 탭에서 복습하고 이 결과로 돌아올 수 있어요.",
      boundarySavedNoAttempt: "결과 요약을 이 기기에 저장했어요. 이름·학교 학년·문항별 답은 저장하지 않습니다.",
      boundaryUnsavedNoAttempt: "이번 점수는 정답 수입니다. 저장할 수 없어 새로고침하면 사라질 수 있어요.",
      reviewNext: "다시 확인할 개념 이어서 풀기", explainNext: "풀이를 설명하고 한 걸음 더 풀기",
      missedMessage: "오답·미응답 문항 아래에서 관련 연습을 열 수 있어요.",
      allCorrect: "이번 회차의 모든 문항을 맞혔어요. 이 결과만으로 전체 영역의 숙달을 판단하지 않고, 풀이 설명과 새로운 문제로 이어갑니다.",
      retry: "한 번 더 풀기", roadmap: "로드맵에서 내 모의고사 기록 보기 →" },
    en: { title: "Review questions", practice: "Open related practice", count: (n, total) => `${n} of ${total} related exercises complete`,
      next: "Next related practice", done: "Practice complete", score: (n, total) => `${n} of ${total} correct`, workbook: "Open the unit workbook", unanswered: "No response", yourAnswer: "Your answer", answer: "Answer",
      question: n => `Question ${n}`, questionTitle: (n, standard, focus) => `Question ${n} · ${standard} · ${focus}`, progress: (n, total) => `${n} of ${total} answered`,
      submitted: "Submitted · Results", expired: "Time ended · Results", scoreCaption: n => `${n} answered in this attempt`,
      boundarySaved: "This score is the number correct on this form. The summary is saved on this device; item responses stay in this tab.",
      boundaryUnsaved: "This score is the number correct on this form. Review in this tab and return to these results.",
      boundarySavedNoAttempt: "This result summary is saved on this device. No name, school grade, or item responses are saved.",
      boundaryUnsavedNoAttempt: "This score counts correct responses. Storage is unavailable, so it may disappear when this page is refreshed.",
      reviewNext: "Continue with concepts to review", explainNext: "Explain your work and take one more step",
      missedMessage: "Open related practice below any missed or unanswered question.",
      allCorrect: "You answered every question correctly. This result alone does not establish mastery of the full domain; continue by explaining your work and trying new problems.",
      retry: "Try again", roadmap: "View my mock-exam history on the roadmap →" },
    "zh-Hans": { title: "复习试题", practice: "打开相关练习", count: (n, total) => `已完成 ${n} / ${total} 道相关练习`,
      next: "下一道相关练习", done: "已完成练习", score: (n, total) => `答对 ${n} / ${total} 题`, workbook: "打开单元练习册", unanswered: "未作答", yourAnswer: "你的答案", answer: "答案",
      question: n => `第${n}题`, questionTitle: (n, standard, focus) => `第${n}题 · ${standard} · ${focus}`, progress: (n, total) => `已作答 ${n} / ${total} 题`,
      submitted: "已提交 · 结果", expired: "时间结束 · 结果", scoreCaption: n => `本次已作答 ${n} 题`,
      boundarySaved: "本次得分表示这套题的答对题数。结果摘要保存在此设备上，逐题答案只保留在当前标签页。",
      boundaryUnsaved: "本次得分表示这套题的答对题数。你可以在当前标签页复习并返回此结果。",
      boundarySavedNoAttempt: "结果摘要保存在此设备上，不保存姓名、学校年级或逐题答案。",
      boundaryUnsavedNoAttempt: "此分数仅统计答对题数。由于无法保存，刷新页面后结果可能消失。",
      reviewNext: "继续练习需要复习的概念", explainNext: "说明解题过程，再进一步练习",
      missedMessage: "可在答错或未作答的题目下方打开相关练习。",
      allCorrect: "本套题全部答对了。仅凭此结果不能判定已掌握整个领域；请继续说明解题过程并尝试新题。",
      retry: "再做一次", roadmap: "在学习路线中查看我的模拟测验记录 →" }
  };
  const attemptKey = practicePlan && `gfield:unit-mock:v1:${exam.id}`;
  const answers = new Map();
  const startPanel = document.getElementById("mock-start-panel");
  const examPanel = document.getElementById("mock-exam-panel");
  const resultPanel = document.getElementById("mock-results");
  const questionList = document.getElementById("mock-question-list");
  const progress = document.getElementById("mock-progress");
  const timer = document.getElementById("mock-timer");
  const timerOption = document.getElementById("mock-use-timer");
  const draftStatus = document.getElementById("mock-draft-status");
  const labels = "ABCDE";
  function activeLocale() {
    const lang = document.documentElement.lang || "ko";
    if (lang === "en" || lang.toLowerCase().startsWith("en-")) return "en";
    if (lang === "zh-Hans" || lang.toLowerCase().startsWith("zh-")) return "zh-Hans";
    return "ko";
  }
  function localized(value, locale = "ko") {
    if (typeof value === "string") return value;
    if (!value || typeof value !== "object") return "";
    return value[locale] || value[locale === "zh-Hans" ? "zh" : locale] || value.ko || value.en || "";
  }
  function questionText(value) {
    if (localizedUnitMock) return localized(value, activeLocale());
    return expressionsMock && typeof value?.ko === "string" ? value.ko : localized(value);
  }
  let secondsLeft = exam.durationMinutes * 60;
  let timerId = null;
  let submitted = false;
  let resultSaved = false;
  let resultTimeExpired = false;
  let reviewPracticeObserver = null;
  let reviewPracticePageshowHandler = null;
  let renderedLocale = activeLocale();
  let currentAttemptId = null;
  let deadline = null;
  const isUnitMock = Boolean(attemptKey);
  const timeBasedId = () => `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}`;
  const validAttemptId = value => typeof value === "string" && /^[a-f\d-]{8,40}$/.test(value);

  function setAttemptUrl(id) {
    const url = new URL(location.href);
    if (id) url.searchParams.set("mockAttempt", id);
    else url.searchParams.delete("mockAttempt");
    url.searchParams.delete("mockQuestion");
    try { history.replaceState(history.state, "", url); } catch (_error) { /* The page can run without URL history. */ }
  }
  function writeAttempt(state) {
    try {
      sessionStorage.setItem(attemptKey, JSON.stringify({
        id: currentAttemptId, formVersion: exam.formVersion, answers: [...answers], ...state
      }));
      return true;
    } catch (_error) { return false; }
  }
  function readAttempt(id) {
    if (id !== null && !validAttemptId(id)) return null;
    try {
      const stored = JSON.parse(sessionStorage.getItem(attemptKey));
      if (!validAttemptId(stored?.id) || (id !== null && stored.id !== id) || stored.formVersion !== exam.formVersion) return null;
      const validAnswers = Array.isArray(stored.answers) && stored.answers.length <= exam.items.length && stored.answers.every(pair => {
        const item = Array.isArray(pair) && pair.length === 2 && exam.items.find(candidate => candidate.id === pair[0]);
        return item && Number.isInteger(pair[1]) && pair[1] >= 0 && pair[1] < item.choices.length;
      }) && new Set(stored.answers.map(pair => pair[0])).size === stored.answers.length;
      if (!validAnswers) return null;
      if (stored.stage === "active") return stored.deadline === null ||
        (Number.isSafeInteger(stored.deadline) && stored.deadline > 0) ? stored : null;
      if (id !== null && (stored.stage === "submitted" || stored.stage === undefined) &&
        typeof stored.timeExpired === "boolean" && typeof stored.savedSummary === "boolean") return stored;
    } catch (_error) { /* The mock remains available in a new session. */ }
    return null;
  }
  function saveDraft() {
    const saved = writeAttempt({ stage: "active", deadline });
    if (draftStatus) draftStatus.hidden = saved;
    if (saved && new URLSearchParams(location.search).get("mockAttempt") !== currentAttemptId) setAttemptUrl(currentAttemptId);
  }
  function saveAttempt(timeExpired, savedSummary) {
    if (!isUnitMock) return null;
    const saved = writeAttempt({ stage: "submitted", timeExpired, savedSummary });
    if (!saved) {
      try { sessionStorage.removeItem(attemptKey); } catch (_error) { /* The tab may deny storage. */ }
    }
    setAttemptUrl(saved ? currentAttemptId : null);
    return saved ? currentAttemptId : null;
  }
  function updateClock() {
    secondsLeft = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    showTime();
    if (!secondsLeft) renderResults(true);
  }
  function practiceLink(item, attemptId) {
    const practiceId = practicePlan?.targetIds[item.id];
    if (!practiceId) return null;
    const url = new URL("./unit-workbook.html", location.href);
    url.search = new URLSearchParams({
      cluster: exam.clusterId, audience: "student", mode: "workbook",
      standard: item.standard, locale: document.documentElement.lang, paper: "A4", mockQuestion: item.id
    });
    const current = new URLSearchParams(location.search);
    if (current.get("study") === "1") {
      url.searchParams.set("study", "1");
      url.searchParams.set("studyGrade", current.get("studyGrade") || "7");
    }
    const link = document.createElement("a");
    if (attemptId) url.searchParams.set("mockAttempt", attemptId);
    else { link.target = "_blank"; link.rel = "noopener"; }
    url.hash = `practice-${practiceId}`;
    link.href = url.href;
    link.className = "mock-practice-link";
    link.dataset.contentOriginal = "";
    return link;
  }

  function addMath(target, value) {
    if (window.GFIELDMathText) window.GFIELDMathText.append(target, value);
    else target.textContent = String(value);
  }
  function createNumberLine(item, choiceIndex) {
    const lines = item.numberLines;
    if (!Array.isArray(lines) || !lines.length || !lines.every(function (line) {
      return line && Number.isFinite(line.value) && typeof line.closed === "boolean" && ["left", "right"].includes(line.direction);
    })) return null;
    const row = lines[choiceIndex];
    if (!row) return null;
    const lowValue = Math.min(...lines.map(function (line) { return line.value; }));
    const highValue = Math.max(...lines.map(function (line) { return line.value; }));
    const span = Math.max(highValue - lowValue, 1);
    const low = Math.floor(lowValue - span * 0.4);
    const high = Math.ceil(highValue + span * 0.4);
    const step = Math.max(1, Math.ceil((high - low) / 7));
    const left = 18;
    const right = 302;
    const axisY = 34;
    const xFor = function (value) { return left + ((value - low) / (high - low)) * (right - left); };
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 320 68");
    svg.setAttribute("width", "320");
    svg.setAttribute("height", "68");
    svg.setAttribute("class", "mock-choice-number-line");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.style.display = "block";
    svg.style.width = "min(100%, 320px)";
    svg.style.height = "auto";

    const appendSvg = function (name, attributes) {
      const element = document.createElementNS("http://www.w3.org/2000/svg", name);
      Object.entries(attributes).forEach(function (entry) { element.setAttribute(entry[0], String(entry[1])); });
      svg.append(element);
      return element;
    };
    const marker = document.createElementNS("http://www.w3.org/2000/svg", "marker");
    const markerId = `mock-number-line-arrow-${item.id}-${choiceIndex}`;
    marker.setAttribute("id", markerId);
    marker.setAttribute("markerWidth", "7");
    marker.setAttribute("markerHeight", "7");
    marker.setAttribute("refX", "6");
    marker.setAttribute("refY", "3.5");
    marker.setAttribute("orient", "auto");
    marker.setAttribute("markerUnits", "strokeWidth");
    const arrow = document.createElementNS("http://www.w3.org/2000/svg", "path");
    arrow.setAttribute("d", "M0 0 L7 3.5 L0 7 Z");
    arrow.setAttribute("fill", "#60418f");
    marker.append(arrow);
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    defs.append(marker);
    svg.append(defs);

    appendSvg("line", { x1: 14, y1: axisY, x2: 306, y2: axisY, stroke: "#777481", "stroke-width": 1.5 });
    appendSvg("path", { d: `M19 ${axisY - 4} L12 ${axisY} L19 ${axisY + 4} Z`, fill: "#777481" });
    appendSvg("path", { d: `M301 ${axisY - 4} L308 ${axisY} L301 ${axisY + 4} Z`, fill: "#777481" });
    const ticks = new Set();
    for (let tick = Math.ceil(low / step) * step; tick <= high; tick += step) ticks.add(tick);
    ticks.add(row.value);
    Array.from(ticks).sort(function (a, b) { return a - b; }).forEach(function (tick) {
      const x = xFor(tick);
      appendSvg("line", { x1: x, y1: axisY - 6, x2: x, y2: axisY + 6, stroke: "#777481", "stroke-width": 1.3 });
      const text = appendSvg("text", { x: x, y: 58, fill: "#20212b", "font-size": 11, "text-anchor": "middle" });
      text.textContent = String(tick);
    });
    const endpointX = xFor(row.value);
    const rayEnd = row.direction === "left" ? 27 : 293;
    appendSvg("line", {
      x1: endpointX, y1: axisY, x2: rayEnd, y2: axisY,
      stroke: "#60418f", "stroke-width": 3, "marker-end": `url(#${markerId})`
    });
    appendSvg("circle", {
      cx: endpointX, cy: axisY, r: 5.5,
      fill: row.closed ? "#60418f" : "#fff", stroke: "#60418f", "stroke-width": 2
    });
    return svg;
  }
  function createQuestionFigure(item) {
    const data = item && item.figure;
    const supportedKinds = ["prism-parallel-base", "prism-opposite-edges", "rectangle-corner-cut"];
    const dotPlot = item && item.dotPlot;
    if (localizedUnitMock && dotPlot && Array.isArray(dotPlot.groups) && dotPlot.groups.length === 2 &&
        dotPlot.groups.every(group => Array.isArray(group) && group.length === 6 && group.every(value => Number.isSafeInteger(value) && value >= 0 && value <= 100)) && dotPlot.alt && typeof dotPlot.alt === "object") {
      const alt = localized(dotPlot.alt, activeLocale());
      if (!alt) return null;
      const figure = document.createElement("figure");
      figure.className = "mock-question-figure mock-dot-plot";
      figure.setAttribute("role", "img");
      figure.setAttribute("aria-label", alt);
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 360 150");
      svg.setAttribute("width", "360");
      svg.setAttribute("height", "150");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      function add(name, attributes) {
        const node = document.createElementNS("http://www.w3.org/2000/svg", name);
        for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
        svg.append(node);
        return node;
      }
      const groups = dotPlot.groups;
      const values = groups.flat();
      const low = Math.min(...values);
      const high = Math.max(...values);
      const step = Math.max(1, Math.ceil((high - low) / 8));
      const min = Math.floor(low / step) * step;
      const max = Math.ceil(high / step) * step;
      const left = 38;
      const right = 342;
      const x = value => left + ((value - min) / Math.max(max - min, step)) * (right - left);
      ["A", "B"].forEach((label, row) => {
        const base = 50 + row * 58;
        add("text", { x: 4, y: base + 4, "font-size": 13, "text-anchor": "start" }).textContent = label;
        add("line", { x1: left, y1: base, x2: right, y2: base, stroke: "#39495b", "stroke-width": 1.5 });
        for (let tick = min; tick <= max; tick += step) {
          const px = x(tick);
          add("line", { x1: px, y1: base - 4, x2: px, y2: base + 4, stroke: "#39495b", "stroke-width": 1 });
          add("text", { x: px, y: base + 19, "font-size": 13, "text-anchor": "middle" }).textContent = String(tick);
        }
        const counts = new Map();
        groups[row].forEach(value => {
          const stack = counts.get(value) || 0;
          counts.set(value, stack + 1);
          add("circle", { cx: x(value), cy: base - 9 - stack * 10, r: 4, fill: "#60418f", stroke: "#38265b", "stroke-width": .7 });
        });
      });
      figure.append(svg);
      return figure;
    }
    if (!geometryMock || !data || !supportedKinds.includes(data.kind) || !data.alt || typeof data.alt !== "object") return null;
    const locale = activeLocale();
    const alt = localized(data.alt, locale);
    if (!alt) return null;
    const figure = document.createElement("figure");
    figure.className = "mock-question-figure";
    figure.setAttribute("role", "img");
    figure.setAttribute("aria-label", alt);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 220 100");
    svg.setAttribute("width", "220");
    svg.setAttribute("height", "100");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    function shape(name, attributes) {
      const node = document.createElementNS("http://www.w3.org/2000/svg", name);
      Object.entries(attributes).forEach(function (entry) { node.setAttribute(entry[0], String(entry[1])); });
      svg.append(node);
      return node;
    }
    function edges(vertices) {
      vertices.forEach(function (edge) {
        shape("line", { x1: edge[0], y1: edge[1], x2: edge[2], y2: edge[3], class: edge[4] ? "mock-figure-hidden" : "mock-figure-edge" });
      });
    }
    if (data.kind === "prism-parallel-base") {
      shape("polygon", { points: "42,54 144,54 178,36 76,36", class: "mock-figure-plane" });
      edges([
        [42, 31, 144, 31], [144, 31, 144, 78], [144, 78, 42, 78], [42, 78, 42, 31],
        [42, 31, 76, 13], [144, 31, 178, 13], [144, 78, 178, 60], [42, 78, 76, 60],
        [76, 13, 178, 13], [178, 13, 178, 60], [178, 60, 76, 60, true], [76, 60, 76, 13]
      ]);
    } else if (data.kind === "prism-opposite-edges") {
      shape("polygon", { points: "42,28 178,10 178,59 42,77", class: "mock-figure-plane" });
      edges([
        [42, 28, 144, 28], [144, 28, 144, 77], [144, 77, 42, 77], [42, 77, 42, 28],
        [42, 28, 76, 10], [144, 28, 178, 10], [144, 77, 178, 59], [42, 77, 76, 59],
        [76, 10, 178, 10], [178, 10, 178, 59], [178, 59, 76, 59, true], [76, 59, 76, 10]
      ]);
    } else {
      shape("polygon", { points: "45,10 125,10 125,40 175,40 175,90 45,90", class: "mock-figure-outline" });
    }
    figure.append(svg);
    return figure;
  }
  function createQuestion(item, index) {
    const card = document.createElement("article");
    card.className = "mock-question";
    card.id = `mock-question-${item.id}`;
    card.dataset.itemId = item.id;
    const header = document.createElement("header");
    const number = document.createElement("strong");
    number.id = `mock-question-number-${item.id}`;
    number.textContent = localizedUnitMock ? localeCopy[activeLocale()].question(index + 1) : `문항 ${index + 1}`;
    const scope = document.createElement("span");
    scope.textContent = `${item.standard} · ${questionText(item.focus)}`;
    header.append(number, scope);
    const prompt = document.createElement("h2");
    prompt.id = `mock-prompt-${item.id}`;
    prompt.setAttribute("aria-describedby", number.id);
    addMath(prompt, questionText(item.prompt));
    const dataTable = createDataTable(item.dataTable);
    const figure = createQuestionFigure(item);
    const choices = document.createElement("div");
    choices.className = "mock-choices";
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-labelledby", prompt.id);
    item.choices.forEach(function (choice, choiceIndex) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "mock-choice";
      button.dataset.choiceIndex = String(choiceIndex);
      button.setAttribute("aria-pressed", String(answers.get(item.id) === choiceIndex));
      const mark = document.createElement("span");
      mark.className = "mock-choice-mark";
      mark.textContent = labels[choiceIndex];
      const value = document.createElement("span");
      addMath(value, questionText(choice));
      button.append(mark, value);
      if (Array.isArray(item.numberLines)) {
        const numberLine = createNumberLine(item, choiceIndex);
        if (numberLine) {
          button.style.alignItems = "flex-start";
          value.style.display = "grid";
          value.style.flex = "1 1 auto";
          value.style.gap = "8px";
          value.append(numberLine);
        }
      }
      button.addEventListener("click", function () {
        if (submitted) return;
        if (deadline !== null && deadline <= Date.now()) { renderResults(true); return; }
        answers.set(item.id, choiceIndex);
        choices.querySelectorAll("button").forEach(function (option) {
          const selected = option === button;
          option.setAttribute("aria-pressed", String(selected));
        });
        updateProgress();
        if (isUnitMock) saveDraft();
      });
      choices.append(button);
    });
    card.append(header, prompt);
    if (dataTable) card.append(dataTable);
    if (figure) card.append(figure);
    card.append(choices);
    return card;
  }
  if (expressionsMock || localizedUnitMock) window.GFIELDGrade7MockQuestionCard = createQuestion;
  function createDataTable(data) {
    if (!data || !Array.isArray(data.headers) || !Array.isArray(data.rows)) return null;
    const wrapper = document.createElement("div");
    wrapper.className = "mock-data-table-wrap";
    const table = document.createElement("table");
    table.className = "mock-data-table";
    if (data.caption) {
      const caption = document.createElement("caption");
      caption.textContent = data.caption;
      table.append(caption);
    }
    const head = document.createElement("thead");
    const headerRow = document.createElement("tr");
    data.headers.forEach(function (value) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = String(value);
      headerRow.append(cell);
    });
    head.append(headerRow);
    const body = document.createElement("tbody");
    data.rows.forEach(function (row) {
      const tr = document.createElement("tr");
      row.forEach(function (value, index) {
        const cell = document.createElement(index === 0 ? "th" : "td");
        if (index === 0) cell.scope = "row";
        cell.textContent = String(value);
        tr.append(cell);
      });
      body.append(tr);
    });
    table.append(head, body);
    wrapper.append(table);
    return wrapper;
  }
  function updateProgress() {
    progress.textContent = localizedUnitMock
      ? localeCopy[activeLocale()].progress(answers.size, exam.items.length)
      : `${answers.size} / ${exam.items.length} 응답`;
  }
  function showTime() {
    const minutes = Math.floor(secondsLeft / 60).toString().padStart(2, "0");
    const seconds = (secondsLeft % 60).toString().padStart(2, "0");
    timer.textContent = `${minutes}:${seconds}`;
  }
  function createGrade7StudyPlan(reviewFocuses, attemptId) {
    if (!studyTopics || !practicePlan) return null;
    const selected = new Set(reviewFocuses.map(function (focus) {
      const item = exam.items.find(candidate => candidate.id === focus.itemId);
      return item ? studyTopics.topicForMockCourse(exam.clusterId, item, practicePlan.targetIds[item.id]) : null;
    }).filter(topic => topic && studyTopics.topicForCourse(exam.clusterId, topic)));
    const topics = course.topicOrder.filter(topic => selected.has(topic));
    const section = document.createElement("section");
    section.className = "mock-study-plan";
    section.setAttribute("aria-labelledby", "mock-study-plan-title");
    const title = document.createElement("h3");
    title.id = "mock-study-plan-title";
    title.dataset.contentOriginal = "";
    const help = document.createElement("p");
    help.dataset.contentOriginal = "";
    const links = document.createElement("div");
    links.className = "mock-study-plan-links";
    const planUrl = new URL("./learning-plan.html", location.href);
    planUrl.searchParams.set("goal", course.goalId);
    if (validAttemptId(attemptId)) {
      planUrl.searchParams.set("mockAttempt", attemptId);
      const current = new URLSearchParams(location.search);
      const grade = current.get("studyGrade") || "7";
      if (current.get("study") === "1" && /^(?:[3-9]|1[0-2])$/.test(grade)) {
        planUrl.searchParams.set("study", "1");
        planUrl.searchParams.set("studyGrade", grade);
      }
    }
    topics.forEach(function (topic) {
      const link = document.createElement("a");
      link.dataset.topic = topic;
      link.dataset.contentOriginal = "";
      const url = new URL(planUrl);
      url.searchParams.set("topic", topic);
      link.href = url.href;
      links.append(link);
    });
    if (!topics.length) {
      const link = document.createElement("a");
      link.className = "mock-study-plan-general";
      link.dataset.contentOriginal = "";
      link.href = planUrl.href;
      links.append(link);
    }
    section.append(title, help, links);
    function syncLocale(locale) {
      const copy = {
        ko: ["복습 계획", "다시 공부할 주제를 골라요.", "7학년 학습 계획 보기"],
        en: ["Plan your review", "Choose a topic to study again.", "View a general Grade 7 plan"],
        "zh-Hans": ["复习计划", "选择要重新学习的主题。", "查看七年级通用学习计划"]
      }[locale];
      title.textContent = copy[0];
      help.textContent = copy[1];
      help.hidden = !topics.length;
      links.querySelectorAll("a").forEach(function (link) {
        link.textContent = link.dataset.topic ? course.topics[locale][link.dataset.topic][0] : copy[2];
        const url = new URL(link.href);
        url.searchParams.set("locale", locale);
        link.href = url.href;
      });
    }
    return { section: section, syncLocale: syncLocale };
  }
  function renderResults(timeExpired, restored, focusItem, localeRefresh) {
    if (submitted && !localeRefresh) return;
    if (localeRefresh) {
      timeExpired = resultTimeExpired;
      reviewPracticeObserver?.disconnect();
      reviewPracticeObserver = null;
      if (reviewPracticePageshowHandler) window.removeEventListener("pageshow", reviewPracticePageshowHandler);
      reviewPracticePageshowHandler = null;
    }
    else {
      submitted = true;
      resultTimeExpired = timeExpired;
    }
    if (timerId) window.clearInterval(timerId);
    startPanel.hidden = true;
    examPanel.hidden = true;
    resultPanel.hidden = false;
    const correctCount = exam.items.reduce(function (total, item) {
      return total + (answers.get(item.id) === item.answer ? 1 : 0);
    }, 0);
    const standardResults = exam.standards.map(function (standard) {
      const scoped = exam.items.filter(function (item) { return item.standard === standard; });
      return { id: standard, correct: scoped.filter(function (item) { return answers.get(item.id) === item.answer; }).length, total: scoped.length };
    });
    const standardTitles = {
      "7.EE.A.1": ["식의 항과 동류항 정리", "Combine terms and like terms", "合并代数式中的项"],
      "7.EE.A.2": ["상황을 식으로 나타내기", "Write expressions for situations", "用代数式表示情境"],
      "7.EE.B.3": ["유리수로 다단계 문제 풀기", "Solve multistep problems with rational numbers", "用有理数解决多步骤问题"],
      "7.EE.B.4a": ["상황을 방정식으로 나타내고 풀기", "Model and solve equations", "列方程并求解"],
      "7.EE.B.4b": ["상황을 부등식으로 나타내고 풀기", "Model and solve inequalities", "列不等式并求解"],
      "7.G.A.1": ["축척 도면의 길이와 넓이", "Lengths and areas in scale drawings", "比例图中的长度与面积"],
      "7.G.A.2": ["삼각형 조건과 합동", "Triangle conditions and congruence", "三角形条件与全等"],
      "7.G.A.3": ["입체도형의 단면", "Cross-sections of solids", "立体图形的截面"],
      "7.G.B.4": ["원주율·원주와 넓이", "Pi, circumference, and area", "圆周率、周长与面积"],
      "7.G.B.5": ["각의 관계와 방정식", "Angle relationships and equations", "角的关系与方程"],
      "7.G.B.6": ["도형의 넓이와 부피", "Areas and volumes of figures", "图形的面积与体积"],
      "7.SP.A.1": ["무작위 추출과 대표성", "Random samples and representativeness", "随机抽样与代表性"],
      "7.SP.A.2": ["모집단 추정과 표본 간 차이", "Population estimates and sampling variability", "总体估计与抽样变异"],
      "7.SP.B.3": ["분포의 겹침과 산포", "Overlap and spread of two distributions", "两组分布的重叠与离散程度"],
      "7.SP.B.4": ["중심과 산포로 두 집단 비교", "Comparing two groups using center and spread", "用中心和离散程度比较两组数据"],
      "7.SP.C.5": ["확률의 범위", "Probability as a number from 0 to 1", "概率介于0与1之间"],
      "7.SP.C.6": ["실험으로 확률 추정", "Estimate probability from experiments", "用实验估计概率"],
      "7.SP.C.7b": ["관찰 빈도에서 확률 모형 만들기", "Building an observed probability model", "根据观测频率建立概率模型"],
      "7.SP.C.8c": ["모의실험으로 복합 사건 분석", "Analyze compound events with simulations", "用模拟实验分析复合事件"]
    };
    function standardTitle(code, locale) {
      const index = locale === "en" ? 1 : locale === "zh-Hans" ? 2 : 0;
      return standardTitles[code]?.[index] || "";
    }
    const reviewFocuses = exam.items.filter(function (item) { return answers.get(item.id) !== item.answer; }).map(function (item) { return { itemId: item.id, standard: item.standard, label: item.focus.ko || item.focus }; });
    const savedResult = localeRefresh ? resultSaved : restored ? restored.savedSummary : localRecords && localRecords.storage.saveGfieldMockResult({
      schemaVersion: "gfield-mock-result-v1", id: `mock-${currentAttemptId || timeBasedId()}`,
      examId: exam.id, formVersion: exam.formVersion, grade: exam.grade,
      score: { correct: correctCount, answered: answers.size }, standards: standardResults, reviewFocuses: reviewFocuses,
      completedAt: new Date().toISOString()
    });
    const attemptId = localeRefresh ? currentAttemptId : restored ? restored.id : saveAttempt(timeExpired, Boolean(savedResult));
    if (!localeRefresh) resultSaved = Boolean(savedResult);
    const heading = document.createElement("p");
    heading.className = "mock-kicker";
    heading.id = "mock-results-kicker";
    heading.textContent = localizedUnitMock ? (timeExpired ? localeCopy[activeLocale()].expired : localeCopy[activeLocale()].submitted)
      : timeExpired ? "제한 시간 종료 · 결과" : "제출 완료 · 결과";
    const title = document.createElement("h2");
    title.id = "mock-results-title";
    title.tabIndex = -1;
    title.setAttribute("aria-describedby", "mock-results-kicker mock-results-score");
    title.textContent = questionText(exam.title);
    const score = document.createElement("div");
    score.id = "mock-results-score";
    score.className = "mock-score";
    const scoreNumber = document.createElement("strong");
    scoreNumber.textContent = `${correctCount} / ${exam.items.length}`;
    const scoreCaption = document.createElement("span");
    scoreCaption.textContent = localizedUnitMock ? localeCopy[activeLocale()].scoreCaption(answers.size) : `이번 회차 정답 · ${answers.size}문항 응답`;
    score.append(scoreNumber, scoreCaption);
    const boundary = document.createElement("p");
    boundary.className = "mock-result-boundary";
    boundary.textContent = localizedUnitMock && !exam.rangeNote
      ? attemptId ? savedResult ? localeCopy[activeLocale()].boundarySaved : localeCopy[activeLocale()].boundaryUnsaved
        : savedResult ? localeCopy[activeLocale()].boundarySavedNoAttempt : localeCopy[activeLocale()].boundaryUnsavedNoAttempt
      : exam.rangeNote ? questionText(exam.rangeNote) : attemptId
      ? savedResult
        ? "이번 점수는 이 회차의 정답 수입니다. 결과 요약은 이 기기에, 문항별 답은 현재 탭에 저장됩니다."
        : "이번 점수는 이 회차의 정답 수입니다. 현재 탭에서 복습하고 이 결과로 돌아올 수 있어요."
      : savedResult
      ? "이번 지필드 모의고사의 결과 요약을 이 기기에 저장했어요. 이름·학교 성적·문항별 답은 저장하지 않습니다. 이 점수는 다른 회차·학년과 같은 기준으로 비교한 값이 아니며, 학년 등급을 판정하지 않아요."
      : "이번 지필드 모의고사 문항에 대한 정답 수입니다. 저장 기능을 사용할 수 없어 새로고침하면 사라질 수 있어요. 다른 회차·학년과 같은 기준으로 비교한 점수나 학년 등급은 아닙니다.";
    const standards = document.createElement("div");
    standards.className = "mock-standard-results";
    const standardScores = standardResults.map(function (standard) {
      const article = document.createElement("article");
      const label = document.createElement("strong");
      const scoreLocale = localizedUnitMock ? activeLocale() : document.documentElement.lang === "en-SG" ? "en" : document.documentElement.lang;
      label.textContent = `${standard.id}${standardTitle(standard.id, scoreLocale) ? ` · ${standardTitle(standard.id, scoreLocale)}` : ""}`;
      const count = document.createElement("span");
      count.textContent = localizedUnitMock ? localeCopy[activeLocale()].score(standard.correct, standard.total) : `${standard.correct} / ${standard.total} 정답`;
      if (practicePlan) count.dataset.contentOriginal = "";
      article.append(label, count);
      standards.append(article);
      return count;
    });
    const needsReview = exam.items.some(function (item) { return answers.get(item.id) !== item.answer; });
    const nextStudy = document.createElement("section");
    nextStudy.className = "mock-next-study";
    const nextStudyHeading = document.createElement("h3");
    nextStudyHeading.textContent = localizedUnitMock
      ? needsReview ? localeCopy[activeLocale()].reviewNext : localeCopy[activeLocale()].explainNext
      : needsReview ? "다시 확인할 개념 이어서 풀기" : "풀이를 설명하고 한 걸음 더 풀기";
    const nextStudyCopy = document.createElement("p");
    const missedMessage = localizedUnitMock ? localeCopy[activeLocale()].missedMessage : practicePlan ? "오답·미응답 문항 아래에서 관련 연습을 열 수 있어요."
      : "틀렸거나 비워 둔 문항은 복습할 문제를 찾는 표시예요. 점수로 실력이나 등급을 정하지 않고, 같은 범위의 단원 연습으로 이어갑니다.";
    nextStudyCopy.textContent = needsReview ? missedMessage
      : exam.allCorrectCopy ? questionText(exam.allCorrectCopy)
        : localizedUnitMock ? localeCopy[activeLocale()].allCorrect
          : "이번 회차의 모든 문항을 맞혔어요. 이 결과만으로 전체 영역의 숙달을 판단하지 않고, 풀이 설명과 새로운 문제로 이어갑니다.";
    const resultContent = [nextStudyHeading, nextStudyCopy];
    if (reviewFocuses.length && !practicePlan) {
      const focusList = document.createElement("ul");
      focusList.className = "mock-review-focus-list";
      reviewFocuses.forEach(function (focus) {
        const entry = document.createElement("li");
        entry.textContent = `${focus.standard} · ${localized(focus.label)}`;
        focusList.append(entry);
      });
      resultContent.push(focusList);
    }
    const nextStudyLink = document.createElement("a");
    if (practicePlan) nextStudyLink.className = "mock-workbook-link";
    nextStudyLink.href = exam.nextStudyHref || `./unit-workbook.html?cluster=${encodeURIComponent(exam.clusterId)}&mode=workbook&audience=student&locale=ko&paper=A4`;
    if (["gfield-amc12-concept-mock-v1", "gfield-amc10-concept-mock-v1", "gfield-grade7-amc8-style-mock-v2"].includes(exam.id)) {
      const nextStudyUrl = new URL(nextStudyLink.href, window.location.href);
      const attemptParams = new URLSearchParams(window.location.search);
      ["sourceYear", "sourceForm", "sourceQuestions", "sourceConcepts"].forEach(function (key) {
        const value = attemptParams.get(key);
        if (value) nextStudyUrl.searchParams.set(key, value);
      });
      const practiceDomainIds = { "대수": "algebra", "대수·규칙": "algebra", "함수·삼각함수": "functions", "정수론": "number", "기하": "geometry", "기하·공간": "geometry", "경우의 수": "counting", "경우의 수·확률": "counting", "확률": "probability", "수 감각·비율": "number" };
      const wrongItems = exam.items.map(function (item, index) { return { item: item, number: index + 1 }; }).filter(function (entry) {
        return answers.get(entry.item.id) !== entry.item.answer;
      });
      if (exam.id === "gfield-grade7-amc8-style-mock-v2") {
        const mockConcepts = new Set();
        wrongItems.forEach(function (entry) { (entry.item.sourceConcepts || []).forEach(function (concept) { mockConcepts.add(concept); }); });
        if (mockConcepts.size) nextStudyUrl.searchParams.set("mockConcepts", Array.from(mockConcepts).join(","));
      }
      const mockDomains = Array.from(new Set(wrongItems.map(function (entry) {
        if (exam.id === "gfield-grade7-amc8-style-mock-v2" && entry.item.standard === "정수·자료 해석") return /나머지|배수|최소공배수/.test(entry.item.focus) ? "number" : "data";
        return practiceDomainIds[entry.item.standard];
      }).filter(Boolean)));
      if (mockDomains.length) nextStudyUrl.searchParams.set("domains", mockDomains.join(","));
      else if (attemptParams.get("domains")) nextStudyUrl.searchParams.set("domains", attemptParams.get("domains"));
      nextStudyUrl.searchParams.set("mockWrongQuestions", wrongItems.map(function (entry) { return entry.number; }).join(","));
      nextStudyLink.href = nextStudyUrl.href;
    }
    nextStudyLink.textContent = localizedUnitMock ? localeCopy[activeLocale()].workbook
      : exam.nextStudyLabel || `${exam.clusterId} 단원 워크북으로 이어서 풀기 →`;
    resultContent.push(nextStudyLink);
    if (savedResult) {
      const roadmapLink = document.createElement("a");
      roadmapLink.className = "mock-roadmap-result-link";
      const roadmapSection = ["gfield-amc12-concept-mock-v1", "gfield-amc10-concept-mock-v1", "gfield-grade7-amc8-style-mock-v2"].includes(exam.id) || exam.clusterId === "AMC8" ? "competition-diagnostic" : "grade-practice";
      roadmapLink.href = `./boarding-roadmap.html?grade=${encodeURIComponent(exam.grade || 7)}#${roadmapSection}`;
      roadmapLink.textContent = localizedUnitMock ? localeCopy[activeLocale()].roadmap : "로드맵에서 내 모의고사 기록 보기 →";
      resultContent.push(roadmapLink);
    }
    const studyPlan = createGrade7StudyPlan(reviewFocuses, attemptId);
    const studyPlanSection = studyPlan && studyPlan.section;
    if (studyPlanSection) resultContent.push(studyPlanSection);
    nextStudy.append(...resultContent);
    const review = document.createElement("div");
    review.className = "mock-review";
    const reviewLinks = [];
    exam.items.forEach(function (item, index) {
      const response = answers.get(item.id);
      const correct = response === item.answer;
      const article = document.createElement("article");
      article.dataset.correct = String(correct);
      article.id = `mock-result-${item.id}`;
      article.tabIndex = -1;
      const itemTitle = document.createElement("h3");
      itemTitle.textContent = localizedUnitMock
        ? localeCopy[activeLocale()].questionTitle(index + 1, item.standard, questionText(item.focus))
        : `문항 ${index + 1} · ${item.standard} · ${questionText(item.focus)}`;
      const dataTable = createDataTable(item.dataTable);
      const chosen = document.createElement("p");
      chosen.className = "mock-review-answer";
      const reviewLocale = document.documentElement.lang === "en-SG" ? "en" : localeCopy[document.documentElement.lang] ? document.documentElement.lang : "ko";
      const reviewText = localeCopy[localizedUnitMock ? reviewLocale : expressionsMock ? "ko" : reviewLocale];
      const responseLabel = response === undefined ? reviewText.unanswered : `${reviewText.yourAnswer} ${labels[response]}`;
      chosen.append(document.createTextNode(`${responseLabel} · ${reviewText.answer} ${labels[item.answer]} `));
      const answerValue = document.createElement("span");
      addMath(answerValue, questionText(item.choices[item.answer]));
      chosen.append(answerValue);
      const explanation = document.createElement("p");
      addMath(explanation, questionText(item.solution));
      const figure = createQuestionFigure(item);
      article.append(itemTitle);
      if (figure) article.append(figure);
      if (dataTable) article.append(dataTable);
      article.append(chosen, explanation);
      const targetedPractice = !correct && practiceLink(item, attemptId);
      if (targetedPractice) {
        const badge = document.createElement("span");
        badge.className = "mock-practice-complete";
        badge.dataset.contentOriginal = "";
        reviewLinks.push({ id: practicePlan.targetIds[item.id], link: targetedPractice, badge });
        article.append(targetedPractice, badge);
      }
      review.append(article);
    });
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "primary-action";
    retry.textContent = localizedUnitMock ? localeCopy[activeLocale()].retry : "한 번 더 풀기";
    retry.addEventListener("click", function () {
      if (attemptKey) {
        try { sessionStorage.removeItem(attemptKey); } catch (_error) { /* Storage may be unavailable. */ }
        setAttemptUrl(null);
      }
      window.location.reload();
    });
    resultPanel.replaceChildren(heading, title, score, boundary, standards, nextStudy, review, retry);
    if (practicePlan) {
      const progressStatus = document.createElement("p");
      progressStatus.className = "mock-review-practice-status";
      progressStatus.dataset.contentOriginal = "";
      progressStatus.setAttribute("role", "status");
      const nextRelatedLink = document.createElement("a");
      nextRelatedLink.className = "mock-next-related-practice";
      nextRelatedLink.dataset.contentOriginal = "";
      const tracking = Boolean(attemptId && reviewSession && reviewLinks.length);
      if (tracking) {
        nextStudyCopy.hidden = true;
        nextStudyCopy.after(progressStatus, nextRelatedLink);
      }
      nextStudyLink.dataset.contentOriginal = "";
      if (reviewLinks.length) nextStudyHeading.dataset.contentOriginal = "";

      let renderedLocale;
      function activeLocale() {
        const lang = document.documentElement.lang;
        return lang === "en-SG" ? "en" : Object.hasOwn(localeCopy, lang) ? lang : "ko";
      }
      function syncReviewPractice() {
        const locale = activeLocale();
        renderedLocale = locale;
        const copy = localeCopy[locale];
        studyPlan?.syncLocale(locale);
        if (reviewLinks.length) nextStudyHeading.textContent = copy.title;
        nextStudyLink.textContent = copy.workbook;
        standardScores.forEach(function (element, index) {
          const { correct, total } = standardResults[index];
          element.textContent = copy.score(correct, total);
        });
        const workbookUrl = new URL(nextStudyLink.href);
        if (workbookUrl.pathname.endsWith("/unit-workbook.html") && workbookUrl.searchParams.get("locale") !== locale) {
          workbookUrl.searchParams.set("locale", locale);
          nextStudyLink.href = "./unit-workbook.html" + workbookUrl.search + workbookUrl.hash;
        }
        const reviewed = new Set(tracking ? reviewSession.readReviewed(sessionStorage, exam.clusterId, attemptId, practicePlan.targetIds) : []);
        reviewLinks.forEach(function ({ id, link, badge }) {
          const url = new URL(link.href);
          url.searchParams.set("locale", locale);
          link.href = url.href;
          link.textContent = copy.practice;
          badge.hidden = !reviewed.has(id);
          badge.textContent = copy.done;
        });
        if (!tracking) return;
        const unfinished = reviewLinks.filter(entry => !reviewed.has(entry.id));
        progressStatus.textContent = copy.count(reviewLinks.length - unfinished.length, reviewLinks.length);
        nextRelatedLink.hidden = !unfinished.length;
        nextRelatedLink.textContent = copy.next;
        if (unfinished.length) nextRelatedLink.href = unfinished[0].link.href;
      }
      syncReviewPractice();
      reviewPracticeObserver = new MutationObserver(function () {
        if (activeLocale() !== renderedLocale) syncReviewPractice();
      });
      reviewPracticeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      reviewPracticePageshowHandler = syncReviewPractice;
      window.addEventListener("pageshow", reviewPracticePageshowHandler);
    }
    if (localeRefresh) {
      window.GFIELDContentI18n?.refresh();
      return;
    }
    const target = focusItem && document.getElementById(`mock-result-${focusItem}`);
    if (target) {
      window.GFIELDContentI18n?.refresh();
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: "instant", block: "start" });
    } else {
      resultPanel.scrollIntoView({ behavior: "instant", block: "start" });
      if (!restored) {
        window.GFIELDContentI18n?.refresh();
        title.focus({ preventScroll: true });
      }
    }
  }
  function showQuestions() {
    startPanel.hidden = true;
    examPanel.hidden = false;
    exam.items.forEach(function (item, index) { questionList.append(createQuestion(item, index)); });
    timer.parentElement.hidden = isUnitMock && deadline === null;
    updateProgress();
    if (isUnitMock && deadline !== null) {
      updateClock();
      if (!submitted) timerId = window.setInterval(updateClock, 1000);
    } else if (!isUnitMock) {
      showTime();
      timerId = window.setInterval(function () {
        secondsLeft -= 1;
        showTime();
        if (secondsLeft <= 0) renderResults(true);
      }, 1000);
    }
    if (submitted) return;
    const firstUnanswered = exam.items.find(item => !answers.has(item.id));
    const target = firstUnanswered
      ? document.getElementById(`mock-prompt-${firstUnanswered.id}`) : document.getElementById("mock-submit");
    if (firstUnanswered) target.tabIndex = -1;
    window.GFIELDContentI18n?.refresh();
    target.focus({ preventScroll: true });
    (target.closest(".mock-question") || target).scrollIntoView({ behavior: "instant", block: "start" });
  }
  document.getElementById("mock-start").addEventListener("click", function () {
    if (isUnitMock) {
      currentAttemptId = window.crypto?.randomUUID?.() || timeBasedId();
      deadline = timerOption?.checked === false ? null : Date.now() + secondsLeft * 1000;
      saveDraft();
    }
    showQuestions();
  });
  document.getElementById("mock-submit").addEventListener("click", function () {
    if (deadline !== null && deadline <= Date.now()) renderResults(true);
    else renderResults(false);
  });
  updateProgress();
  if (localizedUnitMock) {
    const languageNames = { ko: "언어", en: "Language", "zh-Hans": "语言" };
    function setGeometryLanguage(locale) {
      document.title = `${localized(exam.title, locale)} · G·MAP`;
      document.querySelector(".mock-languages")?.setAttribute("aria-label", languageNames[locale]);
    }
    setGeometryLanguage(activeLocale());
    new MutationObserver(function () {
      const locale = activeLocale();
      if (locale === renderedLocale) return;
      renderedLocale = locale;
      setGeometryLanguage(locale);
      if (submitted) renderResults(resultTimeExpired, null, null, true);
      else if (!examPanel.hidden) {
        const focusedPromptId = document.activeElement && questionList.contains(document.activeElement) &&
          document.activeElement.id.startsWith("mock-prompt-") ? document.activeElement.id : null;
        questionList.replaceChildren(...exam.items.map(function (item, index) { return createQuestion(item, index); }));
        updateProgress();
        window.GFIELDContentI18n?.refresh();
        if (focusedPromptId) {
          const focusedPrompt = document.getElementById(focusedPromptId);
          if (focusedPrompt) {
            focusedPrompt.tabIndex = -1;
            focusedPrompt.focus({ preventScroll: true });
          }
        }
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  const params = new URLSearchParams(location.search);
  if (isUnitMock) {
    const hasAttemptId = params.has("mockAttempt");
    const restored = readAttempt(params.get("mockAttempt"));
    if (restored) {
      currentAttemptId = restored.id;
      restored.answers.forEach(([item, choice]) => answers.set(item, choice));
      if (restored.stage === "active") {
        deadline = restored.deadline;
        if (!hasAttemptId) setAttemptUrl(currentAttemptId);
        showQuestions();
      } else renderResults(restored.timeExpired === true, restored, params.get("mockQuestion"));
    } else if (hasAttemptId) setAttemptUrl(null);
  }
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && deadline !== null && !submitted) updateClock();
  });
})();
