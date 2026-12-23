(function () {
  "use strict";
  const params = new URLSearchParams(location.search),
    requestedGrade = Number(params.get("grade")),
    grade = [6, 7, 8, 9, 10].includes(requestedGrade) ? requestedGrade : 7;
  const routes = [
      "sat-brand-route",
      "sat-nav-route",
      "sat-back-route",
      "sat-footer-route",
    ],
    localeParam = params.get("locale");
  let locale = ["ko", "en", "en-SG", "zh-Hans"].includes(localeParam)
    ? localeParam === "en-SG"
      ? "en"
      : localeParam
    : null;
  if (!locale) {
    try {
      const saved = localStorage.getItem("gfield-boarding-locale:v1");
      locale = ["ko", "en", "en-SG", "zh-Hans"].includes(saved)
        ? saved === "en-SG"
          ? "en"
          : saved
        : "ko";
    } catch (_) {
      locale = "ko";
    }
  }
  const contentLocale = () =>
      locale === "en" ? "en" : locale === "zh-Hans" ? "zh" : "ko",
    isBaseKorean = !params.has("locale");
  const copy = {
    ko: {
      title: "SAT Math 기초 연결 연습 · G·MAP",
      description:
        "Grade 6–10 지필드 자체 SAT Math 기초 복습입니다. 공식 SAT 진단이나 점수 예측이 아닙니다.",
      skip: "본문으로 건너뛰기",
      brand: "개념부터 시험까지",
      nav: "학년 성장 지도",
      concept: "개념 학습",
      official: "College Board SAT Math ↗",
      back: "로드맵으로",
      eyebrow: "GFIELD 자체 연습 · 선택 SAT Math 복습",
      h1: "SAT Math 기초 연결",
      h1b: "연습",
      lede: "학교에서 배운 비율·대수·기하·자료 해석을 다시 연결해 풀어요. 필요한 만큼 선택해 복습하고, 계산한 답이 무엇을 뜻하는지 설명합니다.",
      release: "지필드 자체 연습 · 20문항",
      scope:
        "College Board SAT Math 네 영역의 일부 개념을 참고해 새로 작성했습니다. 고급 수학은 선택 확장으로 표시하며, 공식 문항이나 점수·준비도 진단은 아닙니다.",
      domainsLink: "College Board 영역 설명 ↗",
      bankLink: "공식 수학 문제은행은 별도로 열기 ↗",
      method: "읽기 → 식으로 나타내기 → 이유 설명하기",
      methodItems: [
        "무엇을 묻는지 표시해요",
        "단위와 기준량을 확인해요",
        "필요한 식·표를 골라요",
        "답이 상황에 맞는지 설명해요",
      ],
      methodNote:
        "한 문항씩 힌트와 풀이를 확인할 수 있어요. 정답 개수는 이 화면의 연습 진행 표시이며, 학생의 수학 수준을 판정하지 않습니다.",
      toolbar: "연습 진행 상태",
      count: "문항",
      toolbarNote: "답을 골라 풀이와 연결 질문을 확인하세요.",
      progress: "정답 확인",
      domainLabel: "주제별 보기",
      filterLabel: "연습 주제 필터",
      scopeNote:
        "네 영역에서 선택한 개념을 살펴봅니다. 고급 수학 문항은 준비된 학생을 위한 확장 연습입니다. 전체 SAT 대비나 점수 진단은 아니에요.",
      items: "문항과 풀이",
      reset: "기록 지우기",
      boundaryTitle: "이 연습은 공식 SAT 진단이 아닙니다.",
      boundary:
        "점수, 대학 준비도, 과목 배정, 시험 결과를 예측하지 않습니다. 더 넓은 공식 형식과 문항은 College Board의 문제은행과 Bluebook 연습에서 확인하세요.",
      footer: "G·MAP · GFIELD 자체 SAT Math 기초 연습",
      return: "학년 로드맵으로 돌아가기",
      all: "전체",
      choiceLabel: "선택지",
      advanced: "선택 확장",
      optional: "준비되면 선택",
      own: "GFIELD 자체 연습",
      hint: "한 단계 힌트 보기",
      solution: "풀이와 연결 질문 보기",
      connection: "한 걸음 더",
      correct: "맞았어요. 풀이에서 기준량과 관계를 확인해 보세요.",
      wrong:
        "다시 생각해 봐요. 틀린 선택은 표시해 두고 다른 답을 고를 수 있어요.",
      ariaLanguage: "언어 선택",
      domains: ["대수", "고급 대수", "문제 해결·자료 분석", "기하·삼각법"],
      stages: { 기본: "기본", 연결: "연결", "선택 확장": "선택 확장" },
    },
    en: {
      title: "SAT Math Foundation Practice · G·MAP",
      description:
        "GFIELD-authored Grade 6–10 SAT Math foundation review. Not an official SAT diagnostic or score prediction.",
      skip: "Skip to content",
      brand: "From concepts to assessment",
      nav: "roadmap",
      navLabel: "Main navigation",
      concept: "Concept learning",
      official: "College Board SAT Math ↗",
      back: "Roadmap",
      eyebrow: "GFIELD ORIGINAL · OPTIONAL SAT MATH REVIEW",
      h1: "SAT Math Foundation",
      h1b: "Practice",
      lede: "Reconnect ratios, algebra, geometry and data interpretation from school mathematics. Choose what you need to review, then explain what your calculation means.",
      release: "GFIELD-authored practice · 20 items",
      scope:
        "New items informed by selected concepts from the four College Board SAT Math domains. Advanced Math is marked as an optional extension. These are not official questions or a score or readiness diagnostic.",
      domainsLink: "College Board domain overview ↗",
      bankLink: "Open the official Math Question Bank ↗",
      method: "Read → represent → explain",
      methodItems: [
        "Identify what is being asked",
        "Check units and reference quantities",
        "Choose a useful expression or table",
        "Explain whether the answer fits",
      ],
      methodNote:
        "Open a hint or worked solution for each item. The correct-answer count is practice progress on this page only; it does not assess a learner’s maths level.",
      toolbar: "Practice progress",
      count: "items",
      toolbarNote:
        "Choose an answer, then review the reasoning and follow-up question.",
      progress: "correct",
      domainLabel: "Browse by domain",
      filterLabel: "Filter practice by domain",
      scopeNote:
        "Review selected concepts from all four domains. Advanced Math items are extension practice for learners who are ready. This is not a complete SAT preparation course or score diagnostic.",
      items: "Questions and worked solutions",
      reset: "Clear practice",
      boundaryTitle: "This is not an official SAT diagnostic.",
      boundary:
        "It does not predict scores, university readiness, subject placement or test results. For the wider official format and questions, use the College Board Question Bank and Bluebook practice.",
      footer: "G·MAP · GFIELD SAT Math foundation practice",
      return: "Return to grade roadmap",
      all: "All",
      choiceLabel: "Answer choices",
      advanced: "Advanced Math · Optional extension",
      optional: "Optional extension",
      own: "GFIELD-authored practice",
      hint: "Show a one-step hint",
      solution: "Show solution and follow-up question",
      connection: "Try another step",
      correct:
        "Correct. Check the reference quantity and relationship in the solution.",
      wrong:
        "Have another go. This choice is marked as incorrect; you can select a different answer.",
      ariaLanguage: "Choose language",
      domains: [
        "Algebra",
        "Advanced Math",
        "Problem-Solving and Data Analysis",
        "Geometry and Trigonometry",
      ],
      stages: {
        기본: "Foundation",
        연결: "Application",
        "선택 확장": "Optional extension",
      },
    },
    "zh-Hans": {
      title: "SAT数学基础练习 · G·MAP",
      description:
        "GFIELD原创六至十年级SAT数学基础复习。不是官方SAT诊断，也不预测分数。",
      skip: "跳到正文",
      brand: "从概念到测评",
      nav: "年级学习路线",
      navLabel: "主导航",
      concept: "概念学习",
      official: "College Board SAT数学 ↗",
      back: "学习路线",
      eyebrow: "GFIELD原创 · 可选SAT数学复习",
      h1: "SAT数学基础衔接",
      h1b: "练习",
      lede: "重新联系校内学习的比例、代数、几何和数据解读。按需选择复习内容，并说明计算结果的含义。",
      release: "GFIELD原创练习 · 20题",
      scope:
        "参考College Board SAT数学四个领域的部分概念编写。高阶数学标为可选拓展。这些不是官方题目，也不是分数或准备度诊断。",
      domainsLink: "College Board考查领域说明 ↗",
      bankLink: "打开官方数学题库 ↗",
      method: "阅读 → 列式 → 说明理由",
      methodItems: [
        "找出题目所求",
        "核对单位和基准量",
        "选择合适的算式或表格",
        "说明答案是否符合情境",
      ],
      methodNote:
        "每题均可查看提示和解答。答对题数仅表示本页面的练习进度，不评定学习者的数学水平。",
      toolbar: "练习进度",
      count: "题",
      toolbarNote: "选择答案后，查看推理过程和延伸问题。",
      progress: "答对",
      domainLabel: "按领域浏览",
      filterLabel: "按领域筛选练习",
      scopeNote:
        "复习四个领域中的部分概念。高阶数学题是为准备好的学习者提供的拓展练习。这不是完整的SAT备考课程或分数诊断。",
      items: "题目与解答",
      reset: "清除练习",
      boundaryTitle: "这不是官方SAT诊断。",
      boundary:
        "不预测分数、大学准备度、课程分班或考试结果。更多官方题型和题目请查看College Board题库和Bluebook练习。",
      footer: "G·MAP · GFIELD SAT数学基础练习",
      return: "返回年级学习路线",
      all: "全部",
      choiceLabel: "选项",
      advanced: "高阶数学 · 可选拓展",
      optional: "可选拓展",
      own: "GFIELD原创练习",
      hint: "查看一步提示",
      solution: "查看解答与延伸问题",
      connection: "再想一步",
      correct: "正确。请在解答中核对基准量和数量关系。",
      wrong: "再想一想。此选项已标记为错误，请选择其他答案。",
      ariaLanguage: "选择语言",
      domains: ["代数", "高阶数学", "问题解决与数据分析", "几何与三角学"],
      stages: { 기본: "基础", 연결: "应用", "선택 확장": "可选拓展" },
    },
  };
  const bank = window.GFIELDSATFoundationPractice,
    translations = window.GFIELDSATFoundationPracticeLocales;
  if (!bank) return;
  const list = document.getElementById("sat-items"),
    filters = document.getElementById("sat-domain-filters"),
    progress = document.getElementById("sat-progress"),
    solved = new Set(),
    attempts = new Map(),
    panels = new Map();
  let activeDomain = "전체";
  function current() {
    return copy[locale];
  }
  function domainOf(d) {
    return current().domains[bank.domains.indexOf(d)] || d;
  }
  function itemText(item, key) {
    const translation = translations?.[item.id]?.[contentLocale()];
    if (!translation) return item[key];
    const translatedFields = {
      title: translation[0],
      prompt: translation[1],
      choices: translation[2],
      hint: translation[3],
      solution: translation[4],
      connection: translation[5],
    };
    return translatedFields[key] || item[key];
  }

  function updateAnswer(item, card, choiceIndex) {
    const isCorrect = choiceIndex === item.answer;
    const choices = card.querySelectorAll(".choice");
    const feedback = card.querySelector(".feedback");

    choices.forEach((choice, index) => {
      if (index === choiceIndex) {
        choice.classList.add(isCorrect ? "correct" : "wrong");
        choice.setAttribute("aria-pressed", "true");
      }
      choice.disabled = isCorrect || attempts.get(item.id).has(index);
    });

    feedback.className = `feedback ${isCorrect ? "correct" : "wrong"}`;
    feedback.textContent = isCorrect ? current().correct : current().wrong;

    if (isCorrect) {
      card.dataset.answered = "true";
      card.classList.add("solved");
      solved.add(item.id);
      progress.textContent = `${solved.size} / ${bank.items.length}`;
      feedback.tabIndex = -1;
      feedback.focus({ preventScroll: true });
      return;
    }

    const nextChoice = Array.from(choices).find((choice) => !choice.disabled);
    nextChoice?.focus({ preventScroll: true });
  }
  function addMath(target, value) {
    if (window.GFIELDMathText) window.GFIELDMathText.append(target, value);
    else target.textContent = String(value);
    target.querySelectorAll(".math-fraction").forEach(function (f) {
      const n = f.querySelector(".math-fraction-numerator")?.textContent || "",
        d = f.querySelector(".math-fraction-denominator")?.textContent || "";
      f.setAttribute(
        "aria-label",
        locale === "zh-Hans"
          ? d + "分之" + n
          : locale === "en"
            ? n + " over " + d
            : d + "분의 " + n,
      );
    });
  }
  function preserveAnchor(run) {
    const card = document.activeElement?.closest(".problem-card"),
      id = card?.dataset.itemId,
      button = document.activeElement?.dataset.locale;
    run();
    if (button) {
      document
        .querySelector(`[data-locale="${button}"]`)
        ?.focus({ preventScroll: true });
      return;
    }
    if (id) {
      const node = list.querySelector(`[data-item-id="${id}"]`);
      node?.scrollIntoView({ block: "nearest" });
    }
  }
  function setLocale(value) {
    if (!["ko", "en", "zh-Hans"].includes(value)) return;
    locale = value;
    params.set("locale", value);
    const next = new URL(location.href);
    next.search = params.toString();
    history.replaceState(null, "", next);
    preserveAnchor(render);
  }
  function localizeStatic() {
    const c = current();
    document.documentElement.lang = locale;
    document.title = c.title;
    document.getElementById("sat-description").content = c.description;
    document
      .querySelector(".sat-languages")
      .setAttribute("aria-label", c.ariaLanguage);
    const brand = document.querySelector("#sat-brand-route span");
    if (brand) brand.textContent = c.brand;
    const navLink = document.getElementById("sat-nav-route");
    if (navLink)
      navLink.textContent =
        locale === "ko"
          ? grade + "학년 성장 지도"
          : locale === "en"
            ? "Grade " + grade + " roadmap"
            : grade + "年级学习路线";
    const back = document.getElementById("sat-back-route");
    if (back)
      back.textContent = locale === "ko" ? c.back : grade + " " + c.back;
    const footerLink = document.getElementById("sat-footer-route");
    if (footerLink)
      footerLink.textContent =
        locale === "ko"
          ? grade + "학년 로드맵으로 돌아가기"
          : locale === "en"
            ? "Back to Grade " + grade + " roadmap"
            : "返回" + grade + "年级学习路线";
    document.getElementById("sat-item-count").textContent =
      bank.items.length + " " + c.count;
    document.getElementById("sat-domain-heading").textContent = c.domainLabel;
    document.getElementById("sat-items-heading").textContent = c.items;
    document.getElementById("sat-reset-practice").textContent = c.reset;
    document.getElementById("method-title").textContent = c.method;
    document.querySelector(".skip-link").textContent = c.skip;
    document.querySelector("nav[aria-label]").setAttribute("aria-label", c.nav);
    const conceptLink = document.getElementById("sat-concept-link");
    conceptLink.textContent = c.concept;
    conceptLink.href = "./concept-learning.html?locale=" + locale;
    document.getElementById("sat-official-link").textContent = c.official;
    const intro = document.querySelector(".practice-intro");
    intro.querySelector(".eyebrow").textContent = c.eyebrow;
    intro
      .querySelector("h1")
      .replaceChildren(document.createTextNode(c.h1 + " "));
    const span = document.createElement("span");
    span.textContent = c.h1b;
    intro.querySelector("h1").append(span);
    intro.querySelector("div>p:last-child").textContent = c.lede;
    const release = intro.querySelector(".release-note");
    release.querySelector("strong").textContent = c.release;
    release.querySelector("p").textContent = c.scope;
    release.querySelector("a").textContent = c.domainsLink;
    release.querySelector("small a").textContent = c.bankLink;
    document.querySelector(".practice-method ol").replaceChildren(
      ...c.methodItems.map((x) => {
        const li = document.createElement("li");
        li.textContent = x;
        return li;
      }),
    );
    document.querySelector(".practice-method>p").textContent = c.methodNote;
    document
      .querySelector(".bank-toolbar")
      .setAttribute("aria-label", c.toolbar);
    document.querySelector(".bank-toolbar>div:first-child span").textContent =
      " · " + c.toolbarNote;
    document.querySelector(".progress-summary span").textContent = c.progress;
    filters.setAttribute("aria-label", c.filterLabel);
    document.querySelector(".scope-note").textContent = c.scopeNote;
    document.querySelector(".practice-boundary strong").textContent =
      c.boundaryTitle;
    document.querySelector(".practice-boundary span").textContent = c.boundary;
    document.querySelector("footer>span").textContent = c.footer;
    const route =
      "./boarding-roadmap.html?grade=" +
      grade +
      (locale !== "ko" || !isBaseKorean ? "&locale=" + locale : "");
    routes.forEach((id) => {
      const a = document.getElementById(id);
      if (!a) return;
      a.href = id === "sat-back-route" ? route + "#annual-plan" : route;
    });
    document
      .querySelectorAll(".sat-languages button")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.locale === locale)),
      );
  }
  function renderFilters() {
    const c = current(),
      active = filters.querySelector('[aria-pressed="true"]')?.dataset.domain;
    const entries = [
      ["전체", c.all],
      ...bank.domains.map((d, i) => [d, c.domains[i]]),
    ];
    entries.forEach(([domain, label]) => {
      let b = filters.querySelector(`[data-domain="${CSS.escape(domain)}"]`);
      if (!b) {
        b = document.createElement("button");
        b.type = "button";
        b.className = "sat-domain-filter";
        b.dataset.domain = domain;
        filters.append(b);
      }
      b.textContent = label;
      b.setAttribute("aria-pressed", String(domain === activeDomain));
    });
    filters.querySelectorAll(".sat-domain-filter").forEach((b) => {
      if (!entries.some((x) => x[0] === b.dataset.domain)) b.remove();
    });
  }
  function renderItems(keepPanels = true) {
    const c = current(),
      visible = bank.items.filter(
        (i) => activeDomain === "전체" || i.domain === activeDomain,
      ),
      focused = document.activeElement,
      focusId = focused?.closest(".problem-card")?.dataset.itemId,
      focusChoice = focused?.dataset.choice,
      scrollY = window.scrollY;
    if (keepPanels)
      list.querySelectorAll(".problem-card").forEach((card) => {
        const hint = card.querySelector(".hint-panel"),
          solution = card.querySelector(".worked-solution:not(.hint-panel)");
        if (hint || solution)
          panels.set(card.dataset.itemId, {
            hint: Boolean(hint?.open),
            solution: Boolean(solution?.open),
          });
      });
    list.replaceChildren();
    visible.forEach((item) => {
      const index = bank.items.indexOf(item),
        state = attempts.get(item.id) || new Set(),
        card = document.createElement("article");
      card.className = "problem-card";
      card.dataset.itemId = item.id;
      card.dataset.answered = String(solved.has(item.id));
      const meta = document.createElement("div");
      meta.className = "problem-meta";
      const domain = document.createElement("b");
      domain.textContent = domainOf(item.domain) + " · " + c.stages[item.stage];
      const label = document.createElement("span");
      label.textContent = item.stage === "선택 확장" ? c.optional : c.own;
      meta.append(domain, label);
      const heading = document.createElement("h3");
      heading.textContent =
        String(index + 1).padStart(2, "0") + " · " + itemText(item, "title");
      const prompt = document.createElement("p");
      prompt.className = "problem-prompt";
      addMath(prompt, itemText(item, "prompt"));
      const choices = document.createElement("div");
      choices.className = "choices";
      choices.setAttribute("role", "group");
      choices.setAttribute(
        "aria-label",
        itemText(item, "title") + " · " + c.choiceLabel,
      );
      itemText(item, "choices").forEach((value, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "choice";
        b.dataset.choice = String(i);
        b.setAttribute("aria-pressed", String(state.has(i)));
        const mark = document.createElement("span");
        mark.className = "choice-mark";
        mark.textContent = "ABCDE"[i];
        const text = document.createElement("span");
        text.className = "choice-value";
        addMath(text, value);
        b.append(mark, text);
        if (state.has(i))
          b.classList.add(i === item.answer ? "correct" : "wrong");
        if (solved.has(item.id)) b.disabled = true;
        else if (state.has(i)) b.disabled = true;
        b.addEventListener("click", () => {
          if (solved.has(item.id) || state.has(i)) return;
          state.add(i);
          attempts.set(item.id, state);
          updateAnswer(item, card, i);
        });
        choices.append(b);
      });
      const feedback = document.createElement("p");
      feedback.className = "feedback";
      feedback.setAttribute("aria-live", "polite");
      const last = Array.from(state).pop();
      if (last !== undefined) {
        const right = last === item.answer;
        feedback.classList.add(right ? "correct" : "wrong");
        feedback.textContent = right ? c.correct : c.wrong;
      }
      const hint = document.createElement("details");
      hint.className = "worked-solution hint-panel";
      hint.open = panels.get(item.id)?.hint || false;
      const hs = document.createElement("summary");
      hs.textContent = c.hint;
      const hp = document.createElement("p");
      addMath(hp, itemText(item, "hint"));
      hint.append(hs, hp);
      const solution = document.createElement("details");
      solution.className = "worked-solution";
      solution.open = panels.get(item.id)?.solution || false;
      const ss = document.createElement("summary");
      ss.textContent = c.solution;
      const steps = document.createElement("ol");
      itemText(item, "solution").forEach((value) => {
        const li = document.createElement("li");
        addMath(li, value);
        steps.append(li);
      });
      const connection = document.createElement("p");
      connection.className = "connection-question";
      const cl = document.createElement("strong");
      cl.textContent = c.connection;
      connection.append(cl, document.createElement("br"));
      addMath(connection, itemText(item, "connection"));
      solution.append(ss, steps, connection);
      card.append(meta, heading, prompt, choices, feedback, hint, solution);
      list.append(card);
    });
    if (focusId && focusChoice !== undefined)
      list
        .querySelector(
          `[data-item-id="${focusId}"] [data-choice="${focusChoice}"]`,
        )
        ?.focus({ preventScroll: true });
    window.scrollTo({ top: scrollY, behavior: "instant" });
  }
  function render() {
    localizeStatic();
    renderFilters();
    renderItems();
  }
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("[data-domain]");
    if (!b) return;
    activeDomain = b.dataset.domain;
    renderFilters();
    renderItems();
  });
  document
    .getElementById("sat-reset-practice")
    .addEventListener("click", () => {
      solved.clear();
      attempts.clear();
      panels.clear();
      progress.textContent = `0 / ${bank.items.length}`;
      renderItems(false);
    });
  document.querySelector(".sat-languages").addEventListener("click", (e) => {
    const b = e.target.closest("[data-locale]");
    if (b) setLocale(b.dataset.locale);
  });
  render();
})();
