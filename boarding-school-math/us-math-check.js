(function () {
  "use strict";

  const copy = {
    ko: {
      skip: "본문으로 건너뛰기", language: "언어", back: "과정 목록", check: "과정 진단",
      intro: "풀어 본 문항을 바탕으로 복습할 단원을 찾으세요.",
      size: (questions, units) => `${units}개 단원 · ${questions}문항 · 시간 제한 없음`,
      start: "진단 시작", progress: (done, total) => `${total}문항 중 ${done}문항 응답`,
      jumpUnit: "단원으로 이동", unitNumber: number => `${number}단원`,
      question: number => `${number}번`, unansweredHint: "건너뛴 문제는 미응답으로 표시됩니다.",
      submit: "답안 제출", results: "진단 결과", score: answered => `정답 · ${answered}문항 응답`,
      scope: "이번 문항의 결과를 보고 복습 순서를 정하세요.", units: "단원별 결과",
      unitScore: (correct, total, blank) => `${correct}/${total} 정답 · 미응답 ${blank}문항`,
      reviewUnit: "단원 복습", practiceUnit: "단원 더 풀기", reviewLesson: "관련 개념 복습",
      review: "문항별 풀이", mine: "내 답", answer: "정답", unanswered: "미응답",
      right: "정답", wrong: "오답", retry: "다시 풀기", missing: "과정 목록에서 진단할 과정을 고르세요."
    },
    en: {
      skip: "Skip to main content", language: "Language", back: "Courses", check: "Course check",
      intro: "Find which units to review based on the questions you try.",
      size: (questions, units) => `${units} units · ${questions} questions · No time limit`,
      start: "Start check", progress: (done, total) => `${done} of ${total} answered`,
      jumpUnit: "Jump to unit", unitNumber: number => `Unit ${number}`,
      question: number => `Question ${number}`, unansweredHint: "Skipped questions are marked unanswered.",
      submit: "Submit answers", results: "Check results", score: answered => `correct · ${answered} answered`,
      scope: "Use this set of results to decide what to review first.", units: "Results by unit",
      unitScore: (correct, total, blank) => `${correct} of ${total} correct · ${blank} unanswered`,
      reviewUnit: "Review unit", practiceUnit: "Practise this unit", reviewLesson: "Review this concept",
      review: "Worked solutions", mine: "Your answer", answer: "Correct answer", unanswered: "Unanswered",
      right: "Correct", wrong: "Incorrect", retry: "Try again", missing: "Choose a course from the course list."
    },
    "zh-Hans": {
      skip: "跳至正文", language: "语言", back: "课程列表", check: "课程诊断",
      intro: "根据这次的答题结果，找出需要复习的单元。",
      size: (questions, units) => `${units}个单元 · ${questions}道题 · 不限时`,
      start: "开始诊断", progress: (done, total) => `已答${done}题，共${total}题`,
      jumpUnit: "跳转至单元", unitNumber: number => `第${number}单元`,
      question: number => `第${number}题`, unansweredHint: "跳过的题目会标为未作答。",
      submit: "提交答案", results: "诊断结果", score: answered => `答对题数 · 已答${answered}题`,
      scope: "根据这组题的结果安排复习顺序。", units: "各单元结果",
      unitScore: (correct, total, blank) => `答对${correct}题，共${total}题 · 未作答${blank}题`,
      reviewUnit: "复习单元", practiceUnit: "继续练习", reviewLesson: "复习相关概念",
      review: "逐题解析", mine: "你的答案", answer: "正确答案", unanswered: "未作答",
      right: "答对", wrong: "答错", retry: "再做一次", missing: "请从课程列表选择要诊断的课程。"
    }
  };
  const $ = id => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  const course = window.GFIELDUSStudyCatalog.find(entry => entry.id === q.get("course"));
  const bank = course && window.GFIELDUSCourseCheckItems[course.id];
  const answers = new Map();
  const locales = Object.keys(copy);
  let locale = locales.includes(q.get("locale")) ? q.get("locale") : "ko";
  let view = "start";
  let result = null;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function math(tag, value) {
    const node = element(tag);
    window.GFIELDMathText.append(node, value, { preserveLanguage: true });
    node.querySelectorAll(".math-fraction").forEach(fraction => {
      const [top, bottom] = [...fraction.children].map(part => part.textContent);
      fraction.setAttribute("aria-label", { ko: `${bottom}분의 ${top}`, en: `${top} over ${bottom}`, "zh-Hans": `${bottom}分之${top}` }[locale]);
    });
    return node;
  }

  function link(href, title) {
    const url = new URL(href, location.href);
    url.searchParams.set("locale", locale);
    const node = element("a", title);
    node.href = url.href;
    return node;
  }

  const items = bank ? course.units.flatMap(unit => bank[unit.id].map(item => ({ ...item, unit }))) : [];

  const attemptKey = bank && `gfield:us-course-check:v1:${course.id}`;
  const signature = bank && JSON.stringify(items.map(item => [item.prompt[1], item.choices, item.answer]));
  let attemptId = null;

  function readAttempt() {
    if (!attemptKey) return null;
    try {
      return JSON.parse(sessionStorage.getItem(attemptKey));
    } catch (_error) {
      return null;
    }
  }

  function updateAttemptUrl(id) {
    const url = new URL(location.href);
    if (id) url.searchParams.set("attempt", id);
    else url.searchParams.delete("attempt");
    url.searchParams.delete("question");
    history.replaceState(null, "", url);
  }

  function saveAttempt() {
    const id = globalThis.crypto?.randomUUID?.() ?? String(Date.now());
    try {
      sessionStorage.setItem(attemptKey, JSON.stringify({ id, signature, answers: [...answers] }));
    } catch (_error) {
      return;
    }
    attemptId = id;
    updateAttemptUrl(id);
  }

  function restoreAttempt(id) {
    const saved = readAttempt();
    if (!saved || saved.id !== id || saved.signature !== signature || !Array.isArray(saved.answers) ||
        !saved.answers.length || saved.answers.length > items.length || !saved.answers.every(entry => Array.isArray(entry) && entry.length === 2 &&
          Number.isInteger(entry[0]) && items[entry[0] - 1]?.choices[entry[1]] !== undefined &&
          Number.isInteger(entry[1]))) return false;
    saved.answers.forEach(([number, choice]) => answers.set(number, choice));
    attemptId = id;
    showResults();
    return true;
  }

  function workbookLink(unit, title, lesson, number) {
    const node = link(unit.href, title);
    const url = new URL(node.href);
    if (lesson) url.hash = `lesson-${unit.id}-${lesson}`;
    if (attemptId) {
      url.searchParams.set("checkAttempt", attemptId);
      if (number) url.searchParams.set("checkQuestion", String(number));
    } else {
      node.target = "_blank";
      node.rel = "noopener";
    }
    node.href = url.href;
    return node;
  }


  function updateProgress() {
    $("check-progress").textContent = copy[locale].progress(answers.size, items.length);
    $("check-submit").disabled = !answers.size;
  }

  function unitTitle(unit) {
    if (unit.id === "sequences-complex-extensions") {
      return { ko: "수열과 복소수", en: "Sequences and complex numbers", "zh-Hans": "数列与复数" }[locale];
    }
    return unit.title[locale];
  }

  function renderUnitNavigation() {
    const navigation = $("check-units");
    navigation.replaceChildren(...course.units.map((unit, index) => {
      const first = items.findIndex(item => item.unit === unit) + 1;
      const button = element("button", String(index + 1));
      button.type = "button";
      button.title = `${copy[locale].unitNumber(index + 1)} · ${unitTitle(unit)}`;
      button.setAttribute("aria-label", button.title);
      button.addEventListener("click", () => {
        const prompt = $(`check-question-${first}`);
        prompt.focus({ preventScroll: true });
        prompt.closest("article").scrollIntoView({ block: "start", behavior: "instant" });
      });
      return button;
    }));
  }

  function question(item, number) {
    const card = element("article", "", "mock-question");
    const header = element("header");
    header.append(element("strong", copy[locale].question(number)), element("span", unitTitle(item.unit)));
    const prompt = math("h2", item.prompt[locales.indexOf(locale)]);
    prompt.id = `check-question-${number}`;
    prompt.tabIndex = -1;
    const choices = element("div", "", "mock-choices");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-labelledby", prompt.id);
    item.choices.forEach((value, index) => {
      const button = element("button", "", "mock-choice");
      button.type = "button";
      button.setAttribute("aria-pressed", String(answers.get(number) === index));
      button.append(element("span", "ABCD"[index], "mock-choice-mark"), math("span", value));
      button.addEventListener("click", () => {
        if (answers.get(number) === index) answers.delete(number);
        else answers.set(number, index);
        [...choices.children].forEach((option, i) => option.setAttribute("aria-pressed", String(answers.get(number) === i)));
        updateProgress();
      });
      choices.append(button);
    });
    card.append(header, prompt, choices);
    return card;
  }

  function renderResults() {
    const c = copy[locale];
    const score = element("div", "", "mock-score");
    const correct = result.filter(entry => entry.right).length;
    score.append(element("strong", `${correct} / ${items.length}`), element("span", c.score(answers.size)));
    const units = element("div", "", "mock-standard-results");
    course.units.forEach(unit => {
      const entries = result.filter(entry => entry.item.unit.id === unit.id);
      const correctCount = entries.filter(entry => entry.right).length;
      const blankCount = entries.filter(entry => entry.answer === undefined).length;
      const card = element("article");
      card.dataset.unit = unit.id;
      card.append(element("strong", unitTitle(unit)), element("span", c.unitScore(correctCount, entries.length, blankCount)),
        workbookLink(unit, correctCount === entries.length ? c.practiceUnit : c.reviewUnit));
      units.append(card);
    });
    $("check-summary").replaceChildren(score, element("p", c.scope, "mock-result-boundary"), element("h3", c.units), units);
    $("check-review").replaceChildren(element("h3", c.review), ...result.map(({ item, number, answer, right }) => {
      const card = element("article");
      card.dataset.correct = answer === undefined ? "blank" : String(right);
      const status = answer === undefined ? c.unanswered : right ? c.right : c.wrong;
      const heading = element("h3", `${c.question(number)} · ${status}`);
      heading.id = `check-result-${number}`;
      heading.tabIndex = -1;
      card.append(heading, math("p", item.prompt[locales.indexOf(locale)]));
      if (answer !== undefined) card.append(math("p", `${c.mine} · ${item.choices[answer]}`));
      card.append(math("p", `${c.answer} · ${item.choices[item.answer]}`), math("p", item.solution[locales.indexOf(locale)]));
      if (!right) card.append(workbookLink(item.unit, c.reviewLesson, item.lesson, number));
      return card;
    }));
  }

  function render() {
    const c = copy[locale];
    document.documentElement.lang = locale;
    document.title = `${course ? course.title + " · " : ""}${c.check} · G·MAP`;
    document.querySelectorAll("[data-copy]").forEach(node => { node.textContent = c[node.dataset.copy]; });
    document.querySelectorAll("[data-copy-label]").forEach(node => node.setAttribute("aria-label", c[node.dataset.copyLabel]));
    document.querySelectorAll("[data-locale]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.locale === locale)));
    const homeUrl = link("./us-math.html", c.back);
    if (course) {
      const url = new URL(homeUrl.href);
      url.searchParams.set("course", course.id);
      homeUrl.href = url.href;
    }
    $("check-back").href = $("check-home").href = homeUrl.href;
    $("check-course").textContent = course ? course.title : c.check;
    $("check-start-panel").hidden = !bank || view !== "start";
    $("check-exam").hidden = view !== "exam";
    $("check-results").hidden = view !== "results";
    $("check-missing").hidden = Boolean(bank);
    if (!bank) return;
    $("check-size").textContent = c.size(items.length, course.units.length);
    if (view === "exam") {
      $("check-questions").replaceChildren(...items.map((item, index) => question(item, index + 1)));
      renderUnitNavigation();
      updateProgress();
    }
    if (view === "results") renderResults();
  }

  document.querySelectorAll("[data-locale]").forEach(button => button.addEventListener("click", () => {
    locale = button.dataset.locale;
    const url = new URL(location.href);
    url.searchParams.set("locale", locale);
    history.replaceState(null, "", url);
    render();
  }));
  $("check-start").addEventListener("click", () => {
    view = "exam";
    render();
    $("check-questions").querySelector("button").focus();
  });
  function showResults() {
    result = items.map((item, index) => {
      const number = index + 1;
      const answer = answers.get(number);
      return { item, number, answer, right: answer === item.answer };
    });
    view = "results";
    render();
  }

  $("check-submit").addEventListener("click", () => {
    if (!answers.size || view !== "exam") return;
    saveAttempt();
    showResults();
    $("check-result-title").focus();
  });
  $("check-retry").addEventListener("click", () => {
    if (attemptId && readAttempt()?.id === attemptId) {
      try { sessionStorage.removeItem(attemptKey); } catch (_error) {}
    }
    attemptId = null;
    updateAttemptUrl(null);
    answers.clear();
    result = null;
    view = "start";
    render();
    $("check-start").focus();
  });
  if (q.has("attempt") && restoreAttempt(q.get("attempt"))) {
    const number = Number(q.get("question"));
    if (Number.isInteger(number) && items[number - 1]) $(`check-result-${number}`).focus();
  } else {
    if (q.has("attempt")) updateAttemptUrl(null);
    render();
  }
})();
