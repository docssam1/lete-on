(function () {
  "use strict";

  const catalog = window.GFIELDSASMOMockCatalog;
  if (!catalog) throw new Error("SASMO mock catalog did not load");
  const pageParameters = new URLSearchParams(window.location.search);
  const pageAudience = pageParameters.get("audience") === "teacher" ? "teacher" : "student";
  const runtimeToken = pageParameters.get("runtime") === "local-private" ? pageParameters.get("token") : null;
  const loopback = new Set(["127.0.0.1", "localhost", "[::1]"]).has(window.location.hostname);
  const privateRuntime = loopback && /^[A-Za-z0-9_-]{32}$/u.test(runtimeToken || "")
    ? Object.freeze({ baseUrl: new URL(`/__gfield_private/${runtimeToken}/`, window.location.origin), audience: pageAudience, token: runtimeToken })
    : null;
  const requestedYears = pageParameters.getAll("year");
  const explicitYear = requestedYears.length === 1 ? requestedYears[0] : null;
  const isExactYear = typeof explicitYear === "string" && /^\d{4}$/u.test(explicitYear);
  const requestedLocales = pageParameters.getAll("locale");
  const routeLocaleValue = requestedLocales.length === 1 ? requestedLocales[0] : null;
  const routeLocale = routeLocaleValue === "en-SG" ? "en"
    : ["ko", "en", "zh-Hans"].includes(routeLocaleValue) ? routeLocaleValue
      : ["ko", "en", "zh-Hans"].includes(window.GFIELDContentI18n?.current?.()) ? window.GFIELDContentI18n.current() : "ko";
  const forms = catalog.availableFor("G6");
  const explicitForm = isExactYear ? forms.find(row => String(row.year) === explicitYear) || null : null;
  if (!privateRuntime && requestedYears.length && (!isExactYear || !explicitForm)) {
    const destination = new URL("./sasmo.html", window.location.href);
    destination.searchParams.set("grade", "6");
    destination.searchParams.set("year", isExactYear ? explicitYear : "invalid");
    destination.searchParams.set("locale", routeLocale);
    const studyValues = pageParameters.getAll("study");
    if (studyValues.length === 1 && studyValues[0] === "1") {
      destination.searchParams.set("study", "1");
      const studyGrades = pageParameters.getAll("studyGrade");
      const requestedStudyGrade = studyGrades.length === 1 ? studyGrades[0] : null;
      if (/^(?:[3-9]|1[0-2])$/u.test(requestedStudyGrade || "")) destination.searchParams.set("studyGrade", requestedStudyGrade);
    }
    window.location.replace(destination.pathname + destination.search + "#past-papers");
    return;
  }

  const session = window.GFIELDSASMOLocalPaperSession;
  const readiness = window.GFIELDSASMOMockReadiness;
  const localRecord = window.GFIELDLocalLearningRecord;
  const pdfjs = window.pdfjsLib;
  if (!session || !readiness || !localRecord || !pdfjs) throw new Error("SASMO local diagnostic dependencies did not load");
  const form = (!privateRuntime && explicitForm) || catalog.getForm(session.FORM_ID);
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("../reading-world/vendor/pdfjs/pdf.worker.min.js", window.location.href).href;

  const axisLabels = Object.freeze({
    "number-operations": "수와 연산",
    "patterns-algebra": "규칙과 대수",
    "geometry-spatial": "기하·공간 추론",
    "combinatorics-logic": "조합과 논리",
    "data-probability": "자료와 가능성",
    "problem-solving-strategies": "문제 해결 전략"
  });
  const outcomeLabels = Object.freeze({ correct: "정답", incorrect: "오답", blank: "미응답" });
  const responseTypeLabels = Object.freeze({ "multiple-choice": "객관식", "numeric-exact": "단답형" });
  const paperFile = document.getElementById("paper-file");
  const packFile = document.getElementById("pack-file");
  const paperCanvas = document.getElementById("paper-canvas");
  const paperCanvasWrap = document.querySelector(".pdf-canvas-wrap");
  const pageIndicator = document.getElementById("page-indicator");
  const previousPage = document.getElementById("previous-page");
  const nextPage = document.getElementById("next-page");
  const openPaper = document.getElementById("open-paper");
  const paperEmpty = document.getElementById("paper-empty");
  const pdfStage = document.getElementById("pdf-stage");
  const sourceState = document.getElementById("source-state");
  const scoreButton = document.getElementById("score-button");
  const answerForm = document.getElementById("answer-form");
  const answerSheet = document.getElementById("answer-sheet");
  const results = document.getElementById("results");
  const runtimeNote = document.getElementById("runtime-note");
  const paperHistory = document.getElementById("paper-history");
  const paperHistoryRecords = document.getElementById("paper-history-records");
  const answerDraftPrefix = "gfield-sasmo-answer-draft-v1:";

  const practiceCompletion = window.GFIELDSimilarPracticeCompletion;
  const historicalPaper = form.year === 2019;
  const round = catalog.roundInfo(form.year);
  const basePoints = round.startingPoints;
  const fullScore = form.sections.reduce((sum, section) => sum + section.correctPoints * section.itemCount, basePoints);
  const paperTitle = `${form.year} Grade 6`;
  const paperInputLabel = `${paperTitle} 원본 PDF 선택`;
  const packInputLabel = `${form.year} G6 검증팩 선택`;
  let activePack = null;
  let paperFingerprint = null;
  let paperUrl = null;
  let activePdf = null;
  let activePageNumber = 1;
  let activeRenderTask = null;
  let resizeTimer = null;
  let paperSelectionVersion = 0;
  let packSelectionVersion = 0;
  let privateReviewBaseUrl = null;
  let pendingReview = null;
  let reviewDialogOpener = null;
  const workedQuestions = window.GFIELDSASMOWorkedReview[form.year];
  const contentI18n = window.GFIELDContentI18n;
  const boardLanguage = () => contentI18n.current() === "en-SG" ? "en" : contentI18n.current();
  let currentBoardLanguage = boardLanguage();
  let workedBoard = null;

  function sasmoCompletionScope(formId, formVersion, year) {
    if (!practiceCompletion || privateRuntime || pageAudience !== "student") return null;
    const canonical = catalog.getForm(formId);
    if (!canonical || canonical.formId !== formId || canonical.formVersion !== formVersion || canonical.year !== year
      || !forms.includes(canonical)) return null;
    return practiceCompletion.sasmo(canonical.formId, canonical.formVersion);
  }
  const currentPracticeScope = sasmoCompletionScope(form.formId, form.formVersion, form.year);
  const hasStudyLookup = typeof window.GFIELDSASMOSTUDYTags?.tagFor === "function"
    && typeof window.GFIELDConceptPaths?.studyForTags === "function";
  const requestedStudyGrade = pageParameters.get("study") === "1" ? Number(pageParameters.get("studyGrade")) : 6;
  const studyGrade = Number.isInteger(requestedStudyGrade) && requestedStudyGrade >= 3 && requestedStudyGrade <= 12 ? requestedStudyGrade : 6;
  const practiceCompletionCopy = {
    ko: { complete: "완료", incorrect: "오답", blank: "미응답" },
    en: { complete: "Complete", incorrect: "Incorrect", blank: "Unanswered" },
    "zh-Hans": { complete: "已完成", incorrect: "答错", blank: "未作答" }
  };
  function syncSasmoPracticeMarkers() {
    if (!practiceCompletion || privateRuntime || pageAudience !== "student") return;
    const locale = practiceCompletionCopy[boardLanguage()] ? boardLanguage() : "ko";
    const copy = practiceCompletionCopy[locale];
    document.querySelectorAll("[data-sasmo-practice-question]").forEach(function (node) {
      const question = Number(node.dataset.sasmoPracticeQuestion);
      const scope = sasmoCompletionScope(node.dataset.sasmoPracticeFormId, node.dataset.sasmoPracticeFormVersion, Number(node.dataset.sasmoPracticeYear));
      const completed = Boolean(scope?.has(question));
      node.dataset.practiceComplete = String(completed);
      let label;
      if (node.dataset.sasmoPracticeKind === "history") {
        const state = copy[node.dataset.sasmoPracticeOutcome] || "";
        label = locale === "ko" ? `${node.dataset.sasmoPracticeYear}년 ${question}번 ${state} 복습 열기`
          : locale === "zh-Hans" ? `${node.dataset.sasmoPracticeYear}年SASMO第${question}题${state}复习`
            : `${node.dataset.sasmoPracticeYear} SASMO Grade 6, Question ${question}, ${state} review`;
      } else {
        label = locale === "ko" ? `${question}번 그림판서 열기`
          : locale === "zh-Hans" ? `打开第${question}题图解板书`
            : `Open worked solution for question ${question}`;
      }
      const accessibleLabel = label + (completed ? ` · ${copy.complete}` : "");
      if (node.getAttribute("aria-label") !== accessibleLabel) node.setAttribute("aria-label", accessibleLabel);
    });
    workedBoard?.refreshPracticeStatus();
  }

  function navigationLocale() {
    const locale = contentI18n.current();
    return ["ko", "en", "en-SG", "zh-Hans"].includes(locale) ? locale : "ko";
  }
  function updateOfficialResultsLink() {
    const link = document.getElementById("official-results-link");
    const result = catalog.officialResultsFor(form.year, boardLanguage());
    link.hidden = privateRuntime || results.hidden || !result;
    if (!result || privateRuntime) return;
    link.href = result.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = result.label;
    link.title = result.ariaLabel;
    link.setAttribute("aria-label", result.ariaLabel + (boardLanguage() === "ko" ? " (새 탭에서 열기)" : boardLanguage() === "zh-Hans" ? "（在新标签页打开）" : " (opens in a new tab)"));
  }
  function studyContextSuffix() {
    if (privateRuntime || pageParameters.get("study") !== "1") return "";
    const requestedGrade = Number(pageParameters.get("studyGrade"));
    const grade = Number.isInteger(requestedGrade) && requestedGrade >= 3 && requestedGrade <= 12 ? requestedGrade : null;
    return "&study=1" + (grade ? "&studyGrade=" + grade : "");
  }
  function updateBlankAnswerSheetLink() {
    const link = document.getElementById("blank-answer-sheet-link");
    if (!link) return;
    const catalogForm = catalog.availableFor("G6").find(entry => entry.formId === form.formId && entry.year === form.year);
    link.hidden = !catalogForm;
    if (!catalogForm) return;
    const url = new URL("./sasmo-g6-answer-sheet.html", window.location.href);
    url.searchParams.set("year", String(catalogForm.year));
    const locale = navigationLocale();
    url.searchParams.set("locale", locale === "en-SG" ? "en" : locale);
    url.searchParams.set("audience", pageAudience);
    if (!privateRuntime && pageParameters.get("study") === "1") {
      url.searchParams.set("study", "1");
      const grade = Number(pageParameters.get("studyGrade"));
      if (Number.isInteger(grade) && grade >= 3 && grade <= 12) url.searchParams.set("studyGrade", String(grade));
    }
    link.target = "_blank";
    link.rel = "noopener";
    link.href = url.href;
    link.textContent = locale === "en" || locale === "en-SG" ? "Print A4 answer sheet"
      : locale === "zh-Hans" ? "打印A4答题纸" : "A4 답안지 인쇄";
    link.setAttribute("aria-label", link.textContent);
  }
  function reviewUrl(year, questionNumber) {
    const query = new URLSearchParams({ year: String(year), reviewQuestion: String(questionNumber), locale: navigationLocale(), audience: pageAudience });
    return `./sasmo-real-paper.html?${query.toString()}${studyContextSuffix()}`;
  }
  function queueEntryFor(year, questionNumber) {
    const yearForm = forms.find(function (option) { return option.year === year; });
    if (!yearForm || !Number.isInteger(questionNumber)) return null;
    const saved = localRecord.storage.getComparableCompetitionSeries(catalog, "G6").find(function (entry) { return entry.formId === yearForm.formId; });
    if (!saved || !["gfield-competition-evidence-v6", "gfield-competition-evidence-v7"].includes(saved.schemaVersion) || !Array.isArray(saved.reviewQueue)) return null;
    return saved.reviewQueue.find(function (entry) { return entry.questionNumber === questionNumber && ["incorrect", "blank"].includes(entry.outcome); }) || null;
  }
  function hasWorkedQuestion(year, questionNumber) {
    return Boolean(window.GFIELDSASMOWorkedReview?.[year]?.[questionNumber]);
  }
  function paperHistoryCount(record) {
    const incorrect = Number.isInteger(record.score.incorrect) ? record.score.incorrect : null;
    const blank = Number.isInteger(record.score.blank) ? record.score.blank : null;
    const counts = document.createElement("span");
    counts.className = "paper-history-counts";
    if (incorrect == null || blank == null) {
      counts.textContent = "오답 집계 없음 · 미응답 집계 없음";
      return counts;
    }
    const wrong = document.createElement("span");
    wrong.className = "incorrect";
    wrong.textContent = `오답 ${incorrect}문항`;
    const unanswered = document.createElement("span");
    unanswered.className = "blank";
    unanswered.textContent = `미응답 ${blank}문항`;
    counts.append(wrong, unanswered);
    return counts;
  }
  function historyHeading(record) {
    const year = document.createElement("span");
    year.className = "paper-history-year";
    year.textContent = `${record.year}년 SASMO Grade 6`;
    const score = document.createElement("strong");
    score.className = "paper-history-score";
    const offset = catalog.roundInfo(record.year)?.startingPoints || 0;
    score.textContent = `${record.score.rawScore + offset} / ${record.score.maxScore + offset}점`;
    return [year, score, paperHistoryCount(record)];
  }
  function renderPaperHistory() {
    const openedYears = new Set(Array.from(paperHistoryRecords.querySelectorAll("details[open]"), function (node) { return node.dataset.year; }));
    const comparable = !privateRuntime ? localRecord.storage.getComparableCompetitionSeries(catalog, "G6") : [];
    const records = comparable.slice().sort(function (left, right) { return left.year - right.year; });
    paperHistory.hidden = privateRuntime || records.length === 0;
    if (paperHistory.hidden) {
      paperHistoryRecords.replaceChildren();
      return;
    }
    paperHistoryRecords.replaceChildren(...records.map(function (record) {
      const queue = ["gfield-competition-evidence-v6", "gfield-competition-evidence-v7"].includes(record.schemaVersion) && Array.isArray(record.reviewQueue)
        ? record.reviewQueue
        : null;
      const host = document.createElement(queue?.length ? "details" : "article");
      host.className = "paper-history-record";
      host.dataset.year = String(record.year);
      const heading = historyHeading(record);
      if (queue?.length) {
        const summary = document.createElement("summary");
        summary.append(...heading);
        host.append(summary);
        host.open = openedYears.has(String(record.year));
        const list = document.createElement("ul");
        list.className = "paper-history-queue";
        queue.forEach(function (entry) {
          const item = document.createElement("li");
          item.className = entry.outcome;
          const outcome = entry.outcome === "incorrect" ? "오답" : "미응답";
          const label = `${entry.questionNumber}번 ${outcome}`;
          if (hasWorkedQuestion(record.year, entry.questionNumber)) {
            const sameRound = record.year === form.year;
            const action = document.createElement(sameRound ? "button" : "a");
            if (sameRound) {
              action.type = "button";
              action.addEventListener("click", function (event) { requestSavedReview(record.year, entry.questionNumber, event.currentTarget); });
            } else action.href = reviewUrl(record.year, entry.questionNumber);
            action.dataset.sasmoPracticeQuestion = String(entry.questionNumber);
            action.dataset.sasmoPracticeFormId = record.formId;
            action.dataset.sasmoPracticeFormVersion = record.formVersion;
            action.dataset.sasmoPracticeYear = String(record.year);
            action.dataset.sasmoPracticeKind = "history";
            action.dataset.sasmoPracticeOutcome = entry.outcome;
            action.textContent = label;
            action.setAttribute("aria-label", `${record.year}년 ${label} 복습 열기`);
            item.append(action);
          } else {
            const text = document.createElement("span");
            text.textContent = label;
            item.append(text);
          }
          list.append(item);
        });
        host.append(list);
      } else {
        const headingNode = document.createElement("div");
        headingNode.className = "paper-history-record-heading";
        headingNode.append(...heading);
        host.append(headingNode);
      }
      return host;
    }));
    syncSasmoPracticeMarkers();
  }

  function renderRoundChoices() {
    const host = document.getElementById("paper-rounds");
    host.hidden = Boolean(privateRuntime);
    if (privateRuntime) return;
    const records = localRecord.storage.getComparableCompetitionSeries(catalog, "G6");
    host.replaceChildren(...forms.map(function (option) {
      const link = document.createElement("a");
      link.href = `?year=${option.year}&audience=${pageAudience}&locale=${encodeURIComponent(navigationLocale())}${studyContextSuffix()}`;
      link.textContent = option.year;
      if (option.year === form.year) link.setAttribute("aria-current", "page");
      const saved = records.find(record => record.formId === option.formId);
      if (saved) {
        const score = document.createElement("span");
        const offset = catalog.roundInfo(option.year).startingPoints;
        score.textContent = `✓ ${saved.score.rawScore + offset}/${saved.score.maxScore + offset}`;
        link.append(score);
      }
      return link;
    }));
  }
  function applyRoundLabels() {
    document.getElementById("paper-nav-link").textContent = `${form.year} 원본 시험`;
    document.getElementById("selected-round").textContent = `${form.year} · Grade 6`;
    document.getElementById("format-max-score").textContent = fullScore;
    document.getElementById("score-total").textContent = fullScore;
    document.getElementById("paper-file-name").textContent = paperInputLabel;
    document.getElementById("pack-file-name").textContent = packInputLabel;
    updateOfficialResultsLink();
    const startRule = document.getElementById("start-points-rule");
    startRule.hidden = !basePoints;
    if (!basePoints) return;
    startRule.textContent = `기본점수 ${basePoints}점${round.correctionQuestion ? " · 22번의 시작 시각은 정오입니다." : ""}`;
    const reviewNote = round.correctionQuestion
      ? "인쇄본 마지막 쪽에 22번 정정 안내가 있습니다."
      : "채점한 뒤 문항별 공식 해설을 열 수 있습니다.";
    document.querySelector(".intro-copy").textContent = `${paperTitle} 시험지와 검증팩을 불러와 채점하세요. ${reviewNote}`;
    document.getElementById("score-caption").textContent = "답안 기준 연습 점수";
    scoreButton.textContent = "채점하기";
  }
  document.body.dataset.audience = pageAudience;
  if (privateRuntime) {
    const planUrl = new URL("./learning-plan.html", window.location.href);
    planUrl.search = "";
    planUrl.searchParams.set("goal", "sasmo-primary6");
    planUrl.searchParams.set("audience", privateRuntime.audience);
    planUrl.searchParams.set("runtime", "local-private");
    planUrl.searchParams.set("token", privateRuntime.token);
    ["learning-plan-nav", "plan-link"].forEach(function (id) { document.getElementById(id).href = planUrl.href; });
  }
  document.getElementById("setup-label").textContent = pageAudience === "teacher" ? "TEACHER SETUP" : "STUDENT SETUP";
  document.getElementById("answer-draft-note").hidden = pageAudience !== "student" || Boolean(privateRuntime);
  updateBlankAnswerSheetLink();
  if (pageAudience === "teacher") {
    document.getElementById("question-review-summary").textContent = "교사용 문항별 득점·관찰표와 복습 열기";
    let reviewCopy = "각 문항의 실제 득점과 학생에게 확인할 다음 행동을 봅니다. 9번·15번·19번·21번은 점수에만 포함합니다.";
    if (round.correctionQuestion) reviewCopy = "단답형은 답안 득점과 별도로 풀이 과정을 확인하세요. 22번은 인쇄본의 정정 안내를 적용합니다.";
    if (round.solutionUrl && !historicalPaper) reviewCopy = "문항마다 득점과 공식 해설을 확인할 수 있습니다.";
    document.getElementById("question-review-copy").textContent = reviewCopy;
  }
  const boardCompletionOptions = currentPracticeScope ? {
    hasPracticed(question, access) { return Boolean(access?.verifiedForPractice && currentPracticeScope.has(question)); },
    onPracticeCorrect(question, access) { return Boolean(access?.verifiedForPractice && currentPracticeScope.mark(question)); }
  } : {};
  workedBoard = window.GFIELDSASMOPaperBoard.create(document.getElementById("paper-board"), currentBoardLanguage, {
    ...boardCompletionOptions,
    ...(hasStudyLookup && { renderStudyLink: renderBoardStudyLink }),
    onLocale: locale => {
      currentBoardLanguage = locale;
      contentI18n.setLocale(locale);
    }
  });
  if (practiceCompletion) practiceCompletion.subscribe(syncSasmoPracticeMarkers);
  let observedBoardLocale = currentBoardLanguage;
  const boardLocaleObserver = new MutationObserver(() => {
    const locale = boardLanguage();
    if (locale === observedBoardLocale) return;
    observedBoardLocale = locale;
    if (locale !== currentBoardLanguage) {
      currentBoardLanguage = locale;
      workedBoard.setLocale(locale);
    }
    updateOfficialResultsLink();
    document.querySelectorAll("#paper-history a, #paper-rounds a").forEach(function (link) {
      const url = new URL(link.href);
      url.searchParams.set("locale", navigationLocale());
      link.href = url.href;
    });
    updateBlankAnswerSheetLink();
    refreshReportStudyLinks();
    syncSasmoPracticeMarkers();
  });
  boardLocaleObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  const paperBoardDialog = document.getElementById("paper-board");
  let ignoreNextDialogCloseFocus = false;
  function historySummaryFor(year) {
    const record = Array.from(paperHistoryRecords.querySelectorAll(".paper-history-record")).find(function (node) { return node.dataset.year === String(year); });
    return record?.querySelector("summary") || document.getElementById("paper-history-title");
  }
  function clearReviewQuestionFromUrl(questionNumber) {
    const url = new URL(window.location.href);
    if (questionNumber != null && url.searchParams.get("reviewQuestion") !== String(questionNumber)) return;
    url.searchParams.delete("reviewQuestion");
    window.history.replaceState(window.history.state, "", url.href);
  }
  function reviewAssetsReady(formId) {
    if (!activePack || !activePdf || !paperFingerprint || paperFingerprint !== activePack.paper.sourceFingerprintSha256 || activePack.paper.year !== form.year) return false;
    try { return session.validatePack(activePack).formId === formId && formId === form.formId; }
    catch (_error) { return false; }
  }
  function studyLocale(locale) {
    if (locale === "en-SG") return "en";
    return ["ko", "en", "zh-Hans"].includes(locale) ? locale : "ko";
  }
  function studyDestination(question, locale) {
    if (!hasStudyLookup || !Number.isInteger(question) || !workedQuestions?.[question]) return null;
    const tag = window.GFIELDSASMOSTUDYTags?.tagFor(form.formId, form.formVersion, question);
    const related = tag && window.GFIELDConceptPaths?.studyForTags([tag]);
    if (!related?.node?.href || !related.path?.id || !reviewAssetsReady(form.formId)) return null;
    const displayLocale = studyLocale(locale);
    const title = related.node.title[displayLocale] || related.node.title.ko;
    const prefix = displayLocale === "en" ? "Study · " : displayLocale === "zh-Hans" ? "教材 · " : "교재 · ";
    const newTab = displayLocale === "en" ? "opens in a new tab" : displayLocale === "zh-Hans" ? "在新标签页打开" : "새 탭에서 열기";
    const url = new URL(related.node.href, window.location.href);
    const context = new URLSearchParams({
      study: "1",
      studyGrade: String(studyGrade),
      conceptPath: related.path.id,
      conceptNode: related.node.id,
      locale: displayLocale
    });
    for (const [key, value] of context) url.searchParams.set(key, value);
    return {
      href: url.pathname + url.search + url.hash,
      text: prefix + title,
      ariaLabel: `${prefix}${title} (${newTab})`
    };
  }
  function updateStudyAnchor(link, question, locale) {
    const related = studyDestination(question, locale);
    if (!related) {
      link.removeAttribute("href");
      link.removeAttribute("aria-label");
      link.removeAttribute("data-content-original");
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.textContent = "";
      return false;
    }
    link.href = related.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.dataset.contentOriginal = "";
    link.textContent = related.text;
    link.setAttribute("aria-label", related.ariaLabel);
    return true;
  }
  function refreshReportStudyLinks() {
    document.querySelectorAll("#question-evidence [data-sasmo-study-question]").forEach(function (link) {
      updateStudyAnchor(link, Number(link.dataset.sasmoStudyQuestion), boardLanguage());
    });
  }
  function reportStudyLink(question) {
    const link = document.createElement("a");
    link.className = "source-page-link study-course-link";
    link.dataset.sasmoStudyQuestion = String(question);
    return updateStudyAnchor(link, question, boardLanguage()) ? link : null;
  }
  function renderBoardStudyLink({ link, question, locale, isFinalStep, isBoardMode, rasterReady }) {
    if (!isFinalStep || !isBoardMode || !rasterReady) {
      updateStudyAnchor(link, null, locale);
      return false;
    }
    return updateStudyAnchor(link, question, locale);
  }
  function focusPendingSetup() {
    const target = !activePdf || paperFingerprint !== form.sourceFingerprintSha256 ? paperFile : !activePack ? packFile : null;
    if (target && !target.disabled) target.focus();
  }
  function pendingReviewPrompt(entry) {
    const outcome = entry.outcome === "incorrect" ? "오답" : "미응답";
    return `${form.year}년 ${entry.questionNumber}번 ${outcome} 복습을 열려면 시험지 PDF와 검증된 채점팩을 모두 선택하세요.`;
  }
  function updatePendingReviewPrompt() {
    if (!pendingReview) return;
    const entry = queueEntryFor(pendingReview.year, pendingReview.questionNumber);
    if (!entry || pendingReview.formId !== form.formId || !hasWorkedQuestion(pendingReview.year, pendingReview.questionNumber)) return;
    document.getElementById("answer-status").textContent = pendingReviewPrompt(entry);
  }
  function requestSavedReview(year, questionNumber, opener) {
    if (privateRuntime || year !== form.year || !hasWorkedQuestion(year, questionNumber)) return;
    const entry = queueEntryFor(year, questionNumber);
    if (!entry) return;
    pendingReview = { year: year, formId: form.formId, questionNumber: questionNumber, opener: opener || null };
    updatePendingReviewPrompt();
    if (reviewAssetsReady(form.formId)) maybeOpenPendingReview();
    else focusPendingSetup();
  }
  function maybeOpenPendingReview() {
    if (!pendingReview) return;
    const request = pendingReview;
    const entry = queueEntryFor(request.year, request.questionNumber);
    if (!entry || request.formId !== form.formId || !hasWorkedQuestion(request.year, request.questionNumber)) {
      pendingReview = null;
      clearReviewQuestionFromUrl(request.questionNumber);
      return;
    }
    if (!reviewAssetsReady(request.formId)) {
      updatePendingReviewPrompt();
      focusPendingSetup();
      return;
    }
    pendingReview = null;
    clearReviewQuestionFromUrl(request.questionNumber);
    const label = entry.outcome === "incorrect" ? "오답" : "미응답";
    document.getElementById("answer-status").textContent = `${form.year}년 ${request.questionNumber}번 ${label} 복습을 엽니다.`;
    openWorkedBoard(request.questionNumber, request.opener || historySummaryFor(request.year));
  }
  function initializePendingReview() {
    const requested = pageParameters.getAll("reviewQuestion");
    if (!requested.length) return;
    const validNumber = requested.length === 1 && /^(?:[1-9]|1[0-9]|2[0-5])$/u.test(requested[0]);
    const questionNumber = validNumber ? Number(requested[0]) : null;
    const exactYearRoute = pageParameters.get("year") === String(form.year) && forms.some(function (entry) { return entry.formId === form.formId && String(entry.year) === pageParameters.get("year"); });
    const queued = !privateRuntime && exactYearRoute && questionNumber != null ? queueEntryFor(form.year, questionNumber) : null;
    if (!queued || !hasWorkedQuestion(form.year, questionNumber)) {
      clearReviewQuestionFromUrl();
      return;
    }
    pendingReview = { year: form.year, formId: form.formId, questionNumber: questionNumber, opener: null };
    updatePendingReviewPrompt();
    window.requestAnimationFrame(focusPendingSetup);
  }
  function closeBoardInternally() {
    if (paperBoardDialog.open) ignoreNextDialogCloseFocus = true;
    reviewDialogOpener = null;
    workedBoard.close();
  }
  paperBoardDialog.addEventListener("close", function () {
    if (ignoreNextDialogCloseFocus) {
      ignoreNextDialogCloseFocus = false;
      reviewDialogOpener = null;
      return;
    }
    const opener = reviewDialogOpener;
    reviewDialogOpener = null;
    const target = opener && opener.isConnected && !opener.closest("[hidden]") ? opener : !paperHistory.hidden ? historySummaryFor(form.year) : null;
    if (target && !target.closest("[hidden]")) target.focus();
    else if (!privateRuntime) focusPendingSetup();
  });

  function openWorkedBoard(question, opener) {
    const savedQueueAccess = !results.hidden && Boolean(activePdf && activePack?.paper.sourceFingerprintSha256 === paperFingerprint);
    const verifiedForPractice = Boolean(currentPracticeScope && reviewAssetsReady(form.formId));
    const queuedAccess = !privateRuntime && Boolean(queueEntryFor(form.year, question)) && (verifiedForPractice || reviewAssetsReady(form.formId));
    if ((!savedQueueAccess && !queuedAccess) || !activePdf || !activePack || !workedQuestions?.[question]) return;
    reviewDialogOpener = opener || null;
    workedBoard.open({
      year: form.year,
      pdf: activePdf,
      verifiedForPractice,
      page: number => round.questionPages[number - 1],
      answer: number => activePack.items[number - 1].privateScoring.answerValue,
      printedKey: number => activePack.items[number - 1].answerProof?.answerProof === "printed-key-transcription"
    }, question);
  }
  function boardButton(number, panel) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "paper-board-entry";
    button.dataset.sasmoPracticeQuestion = String(number);
    button.dataset.sasmoPracticeFormId = form.formId;
    button.dataset.sasmoPracticeFormVersion = form.formVersion;
    button.dataset.sasmoPracticeYear = String(form.year);
    button.textContent = panel ? `${number}번` : "그림판서";
    button.setAttribute("aria-label", `${number}번 그림판서 열기`);
    button.addEventListener("click", event => openWorkedBoard(number, event.currentTarget));
    return button;
  }

  function setPaperFileStatus(name, status) {
    const label = document.getElementById("paper-file-name");
    const fileName = document.createElement("span");
    fileName.dataset.contentOriginal = "";
    fileName.textContent = name;
    const statusText = document.createElement("span");
    statusText.textContent = status;
    label.replaceChildren(fileName, " · ", statusText);
  }
  function setSourceState(state, title, detail) {
    sourceState.dataset.state = state;
    sourceState.querySelector("b").textContent = title;
    sourceState.querySelector("p").textContent = detail;
  }
  async function sha256Hex(bytes) {
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest), function (byte) { return byte.toString(16).padStart(2, "0"); }).join("");
  }
  function updateAnsweredCount() {
    const count = responseValues().filter(Boolean).length;
    document.getElementById("answered-count").textContent = `${count} / 25 입력`;
  }
  function choice(number, letter) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    const text = document.createElement("span");
    input.type = "radio";
    input.name = `q${number}`;
    input.value = letter;
    input.disabled = true;
    text.textContent = letter;
    label.append(input, text);
    return label;
  }
  function renderAnswerSheet() {
    const fragment = document.createDocumentFragment();
    for (let number = 1; number <= session.ITEM_COUNT; number += 1) {
      const row = document.createElement("div");
      row.className = `omr-row${number === 16 ? " section-break" : ""}`;
      row.dataset.question = String(number);
      const marker = document.createElement("strong");
      marker.textContent = String(number).padStart(2, "0");
      if (number <= 15) {
        const group = document.createElement("div");
        group.className = "choice-group";
        group.setAttribute("role", "radiogroup");
        group.setAttribute("aria-label", `${number}번 답`);
        ["A", "B", "C", "D", "E"].forEach(function (letter) { group.append(choice(number, letter)); });
        row.append(marker, group);
      } else {
        const input = document.createElement("input");
        input.className = "numeric-answer";
        input.name = `q${number}`;
        input.type = "text";
        input.inputMode = "numeric";
        input.autocomplete = "off";
        input.placeholder = "숫자 또는 분수";
        input.setAttribute("aria-label", `${number}번 답`);
        input.disabled = true;
        row.append(marker, input);
      }
      fragment.append(row);
    }
    answerSheet.replaceChildren(fragment);
  }
  function setAnswerInputsEnabled(enabled) {
    answerSheet.querySelectorAll("input").forEach(function (input) { input.disabled = !enabled; });
    scoreButton.disabled = !enabled;
    document.getElementById("answer-status").textContent = enabled ? "답을 입력한 뒤 채점하세요. 미입력 문항은 빈칸으로 처리됩니다." : privateRuntime ? "검증된 로컬 학습 자료를 연결하는 중입니다." : `${form.year} 시험지 PDF와 채점팩을 모두 선택하세요.`;
  }
  function updateDiagnosticReady() {
    const ready = originalDiagnosticReady();
    setAnswerInputsEnabled(ready);
    if (ready) restoreAnswerDraft();
    if (ready) {
      let detail = "시험지와 25문항 채점팩을 확인했습니다.";
      if (historicalPaper) detail = "선택한 PDF가 문항별로 대조한 제3자 공개 보관본의 파일 지문과 일치하고 25문항 채점팩 형식을 확인했습니다.";
      if (privateRuntime) detail = "로컬 스튜디오가 문제지·채점팩·문항별 복습의 검증값을 모두 확인했습니다. 자료와 답안은 이 컴퓨터를 벗어나지 않습니다.";
      setSourceState("ready", `${paperTitle} 원본 대조 완료`, detail);
    }
    else if (activePack) setSourceState("waiting", "원본 PDF 대기", `등록된 ${paperTitle} 문제 PDF를 선택하면 답안 입력이 열립니다.`);
    else if (paperFingerprint) setSourceState("waiting", "채점팩 대기", "원본 PDF를 확인했습니다. 이 회차의 검증된 채점팩을 선택하세요.");
    updatePendingReviewPrompt();
  }
  function responseValues() {
    return Array.from({ length: session.ITEM_COUNT }, function (_, index) {
      const number = index + 1;
      if (number <= 15) {
        const selected = answerForm.querySelector(`input[name="q${number}"]:checked`);
        return selected ? selected.value : "";
      }
      const input = answerForm.querySelector(`input[name="q${number}"]`);
      return input ? input.value.trim() : "";
    });
  }
  function answerDraftKey() {
    return answerDraftPrefix + JSON.stringify([form.formId, form.formVersion, form.sourceFingerprintSha256, form.packFingerprintSha256]);
  }
  function validAnswerDraft(value) {
    return Array.isArray(value) && value.length === session.ITEM_COUNT
      && value.every(function (answer, index) {
        return index < 15 ? typeof answer === "string" && answer.length <= 200 && (answer === "" || /^[A-E]$/u.test(answer))
          : validCoordinateDraft(answer);
      });
  }
  function diagnosticReady() {
    return originalDiagnosticReady() && pdfStage.dataset.ready === "true";
  }
  function originalDiagnosticReady() {
    if (!activePdf || !activePack || !paperFingerprint || paperFingerprint !== form.sourceFingerprintSha256
      || activePack.paper.sourceFingerprintSha256 !== paperFingerprint) return false;
    return true;
  }
  function validCoordinateDraft(answer) {
    return typeof answer === "string" && answer.length <= 64 && /^[0-9/.,+\-−±\s]*$/u.test(answer);
  }
  function restoreAnswerDraft() {
    if (privateRuntime || pageAudience !== "student" || !diagnosticReady()) return;
    let saved;
    try { saved = window.sessionStorage.getItem(answerDraftKey()); } catch (_error) { return; }
    if (saved == null) return;
    try {
      const draft = JSON.parse(saved);
      if (!validAnswerDraft(draft)) return;
      draft.forEach(function (answer, index) {
        const number = index + 1;
        if (!answer) return;
        if (number <= 15) {
          const selected = answerForm.querySelector(`input[name="q${number}"]:checked`);
          if (!selected) answerForm.querySelector(`input[name="q${number}"][value="${answer}"]`).checked = true;
        } else {
          const input = answerForm.querySelector(`input[name="q${number}"]`);
          if (input && !input.value) input.value = answer;
        }
      });
      updateAnsweredCount();
    } catch (_error) { /* malformed draft is ignored */ }
  }
  function saveAnswerDraft() {
    if (privateRuntime || pageAudience !== "student" || !diagnosticReady()) return;
    const answers = Array.from({ length: session.ITEM_COUNT }, function (_, index) {
      const number = index + 1;
      if (number <= 15) return answerForm.querySelector(`input[name="q${number}"]:checked`)?.value || "";
      const value = answerForm.querySelector(`input[name="q${number}"]`)?.value || "";
      return validCoordinateDraft(value) ? value : "";
    });
    if (!validAnswerDraft(answers)) return;
    try { window.sessionStorage.setItem(answerDraftKey(), JSON.stringify(answers)); } catch (_error) { /* storage is optional */ }
  }
  function enablePack(pack, fileName) {
    session.validatePack(pack);
    activePack = pack;
    document.getElementById("pack-file-name").textContent = fileName;
    updateDiagnosticReady();
    maybeOpenPendingReview();
  }
  async function loadPackBytes(bytes, fileName, stillCurrent) {
    if (!(bytes instanceof ArrayBuffer) || bytes.byteLength <= 0 || bytes.byteLength > 1024 * 1024) throw new Error("PACK_SIZE_INVALID");
    if (await sha256Hex(bytes) !== form.packFingerprintSha256) throw new Error("PACK_FINGERPRINT_MISMATCH");
    if (stillCurrent && !stillCurrent()) return false;
    const pack = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    if (stillCurrent && !stillCurrent()) return false;
    enablePack(pack, fileName);
    return true;
  }
  function resetPack(message) {
    activePack = null;
    setAnswerInputsEnabled(false);
    setSourceState("error", "채점팩을 사용할 수 없습니다", message);
    updatePendingReviewPrompt();
  }
  function revokePaperUrl() {
    if (paperUrl) URL.revokeObjectURL(paperUrl);
    paperUrl = null;
  }
  function resetPaperEmpty() {
    paperEmpty.querySelector("strong").textContent = `${paperTitle} 원본 PDF를 선택하세요.`;
    paperEmpty.querySelector("p").textContent = "파일 지문을 대조한 뒤 문제와 답안표가 열립니다. 화면 또는 인쇄물로 풀 수 있으며 파일은 이 기기를 벗어나지 않습니다.";
  }
  async function releasePdf() {
    closeBoardInternally();
    if (activeRenderTask) {
      try { activeRenderTask.cancel(); } catch (error) { /* no-op */ }
      activeRenderTask = null;
    }
    if (activePdf) {
      try { await activePdf.destroy(); } catch (error) { /* no-op */ }
      activePdf = null;
    }
    delete pdfStage.dataset.ready;
    const context = paperCanvas.getContext("2d");
    context.clearRect(0, 0, paperCanvas.width, paperCanvas.height);
    paperCanvas.width = 0;
    paperCanvas.height = 0;
  }
  function updatePageControls() {
    const pages = activePdf ? activePdf.numPages : 1;
    pageIndicator.textContent = `${activePageNumber} / ${pages}`;
    previousPage.disabled = !activePdf || activePageNumber <= 1;
    nextPage.disabled = !activePdf || activePageNumber >= pages;
  }
  async function renderPdfPage() {
    if (!activePdf) return;
    const pageNumber = activePageNumber;
    const page = await activePdf.getPage(pageNumber);
    if (!activePdf || pageNumber !== activePageNumber) return;
    if (activeRenderTask) {
      try { activeRenderTask.cancel(); } catch (error) { /* no-op */ }
    }
    const baseViewport = page.getViewport({ scale: 1 });
    const availableWidth = Math.max(240, paperCanvasWrap.clientWidth - 24);
    const cssScale = Math.min(1.6, availableWidth / baseViewport.width);
    const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
    const viewport = page.getViewport({ scale: cssScale * pixelRatio });
    paperCanvas.width = Math.ceil(viewport.width);
    paperCanvas.height = Math.ceil(viewport.height);
    paperCanvas.style.width = `${Math.round(viewport.width / pixelRatio)}px`;
    paperCanvas.style.height = `${Math.round(viewport.height / pixelRatio)}px`;
    const renderTask = page.render({ canvasContext: paperCanvas.getContext("2d", { alpha: false }), viewport: viewport });
    activeRenderTask = renderTask;
    try {
      await renderTask.promise;
      if (pageNumber === activePageNumber) {
        pdfStage.dataset.ready = "true";
        updatePageControls();
      }
    } catch (error) {
      if (error && error.name !== "RenderingCancelledException") throw error;
    } finally {
      if (activeRenderTask === renderTask) activeRenderTask = null;
    }
  }
  async function showPaper(file) {
    const selectionVersion = ++paperSelectionVersion;
    results.hidden = true;
    paperFingerprint = null;
    updateDiagnosticReady();
    pdfStage.hidden = true;
    paperEmpty.hidden = false;
    openPaper.href = "#";
    resetPaperEmpty();
    await releasePdf();
    if (selectionVersion !== paperSelectionVersion) return;
    revokePaperUrl();
    if (!file) {
      document.getElementById("paper-file-name").textContent = paperInputLabel;
      return;
    }
    if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) {
      document.getElementById("paper-file-name").textContent = "PDF 파일만 선택할 수 있습니다.";
      paperFile.value = "";
      return;
    }
    try {
      setPaperFileStatus(file.name, "불러오는 중");
      const bytes = await file.arrayBuffer();
      if (selectionVersion !== paperSelectionVersion) return;
      const fingerprint = await sha256Hex(bytes);
      if (selectionVersion !== paperSelectionVersion) return;
      if (fingerprint !== form.sourceFingerprintSha256) throw new Error("PAPER_SOURCE_MISMATCH");
      const loadedPdf = await pdfjs.getDocument({ data: new Uint8Array(bytes) }).promise;
      if (selectionVersion !== paperSelectionVersion) { await loadedPdf.destroy(); return; }
      activePdf = loadedPdf;
      paperUrl = URL.createObjectURL(file);
      openPaper.href = paperUrl;
      activePageNumber = 1;
      paperEmpty.hidden = true;
      pdfStage.hidden = false;
      updatePageControls();
      await renderPdfPage();
      if (selectionVersion !== paperSelectionVersion) return;
      paperFingerprint = fingerprint;
      updateDiagnosticReady();
      setPaperFileStatus(file.name, `${activePdf.numPages}쪽`);
      maybeOpenPendingReview();
    } catch (error) {
      if (selectionVersion !== paperSelectionVersion) return;
      paperFingerprint = null;
      await releasePdf();
      revokePaperUrl();
      updateDiagnosticReady();
      pdfStage.hidden = true;
      paperEmpty.hidden = false;
      const mismatch = error && error.message === "PAPER_SOURCE_MISMATCH";
      paperEmpty.querySelector("strong").textContent = mismatch ? "이 회차의 원본 PDF가 아닙니다." : "문제 PDF를 화면에 표시하지 못했습니다.";
      paperEmpty.querySelector("p").textContent = mismatch ? `${paperTitle} 시험지 PDF를 불러오세요. 정답표나 다른 회차가 포함된 파일은 다시 확인해 주세요.` : "파일을 다시 선택하세요. 답안 입력은 열리지 않습니다.";
      document.getElementById("paper-file-name").textContent = mismatch ? "원본 불일치 · 다시 선택" : "PDF 표시 실패 · 다시 선택";
      updatePendingReviewPrompt();
      if (pendingReview) focusPendingSetup();
    }
  }
  function axisCard(axis) {
    const card = document.createElement("article");
    card.className = "axis-card";
    card.dataset.evidence = axis.evidenceState;
    const header = document.createElement("header");
    const title = document.createElement("h4");
    const count = document.createElement("span");
    title.textContent = axisLabels[axis.axisId] || axis.axisId;
    count.textContent = `${axis.correct} / ${axis.itemCount}`;
    header.append(title, count);
    const meter = document.createElement("div");
    meter.className = "axis-meter";
    const fill = document.createElement("i");
    fill.style.setProperty("--axis-score", `${Math.max(0, Math.min(100, axis.percentage))}%`);
    meter.append(fill);
    const detail = document.createElement("p");
    detail.textContent = axis.evidenceState === "sufficient" ? `정답률 ${axis.percentage}% · 영역 분류 검수 중` : `정답률 ${axis.percentage}% · 표본 부족·분류 검수 중`;
    card.append(header, meter, detail);
    return card;
  }
  function signedPoints(value) {
    if (value > 0) return `+${value}점`;
    if (value < 0) return `−${Math.abs(value)}점`;
    return "0점";
  }
  function diagnosticStateText(item) {
    if (item.diagnosticEligibility === "review-required") {
      if (item.diagnosticReasonCode === "language-determinacy-review") return "표현 해석 검수 필요 · 영역 진단 제외";
      if (item.diagnosticReasonCode === "whole-number-zero-scope-review") return "0 포함 범위 검수 필요 · 영역 진단 제외";
      return "문항 규칙 검수 필요 · 영역 진단 제외";
    }
    if (item.diagnosticEligibility === "score-only") return "점수만 반영 · 영역 진단 제외";
    return `영역 가분류 · ${axisLabels[item.axisId] || item.axisId} · 검수 중`;
  }
  function reviewComment(item) {
    if (item.reviewCommentCode === "diagnostic-exclusion") {
      return pageAudience === "teacher"
        ? "영역 강약 판정에 쓰지 말고 원문 검수 설명과 학생 풀이를 따로 확인하세요."
        : "점수에는 반영되지만 강점·약점 판단에는 사용하지 않습니다. 원문 검수 설명을 확인하세요.";
    }
    if (item.reviewCommentCode === "explain-strategy") {
      return pageAudience === "teacher"
        ? "학생이 풀이를 설명하게 하여 우연 정답인지 확인하세요."
        : "풀이 방법을 한 문장으로 설명해 보세요.";
    }
    if (item.reviewCommentCode === "locate-first-divergence") {
      return pageAudience === "teacher"
        ? "답만으로 오류 유형을 정하지 말고 풀이에서 처음 달라진 단계를 확인하세요."
        : "답을 보지 말고 다시 풀며 처음 막힌 단계를 표시하세요.";
    }
    return pageAudience === "teacher"
      ? "시간 부족인지 시작 방법을 찾지 못했는지 풀이 흔적으로 구분하세요."
      : "시간을 정해 다시 시도하고, 시작하지 못한 이유를 적으세요.";
  }
  function questionChip(item) {
    const chip = document.createElement(privateReviewBaseUrl ? "a" : "div");
    chip.className = "question-chip";
    chip.dataset.outcome = item.outcome;
    chip.dataset.diagnosticEligibility = item.diagnosticEligibility;
    chip.dataset.pointsEarned = String(item.pointsEarned);
    const number = document.createElement("b");
    const scoring = document.createElement("span");
    const state = document.createElement("span");
    const comment = document.createElement("p");
    number.textContent = `${String(item.questionNumber).padStart(2, "0")} · ${outcomeLabels[item.outcome]}`;
    scoring.className = "question-scoring";
    scoring.textContent = `Section ${item.sectionId} · ${responseTypeLabels[item.responseType] || item.responseType} · 배점 ${item.pointsPossible}점 · 이번 득점 ${signedPoints(item.pointsEarned)}`;
    state.className = "question-taxonomy";
    state.textContent = diagnosticStateText(item);
    comment.className = "question-comment";
    comment.textContent = reviewComment(item);
    chip.append(number, scoring, state, comment);
    if (privateReviewBaseUrl) {
      const reviewUrl = new URL(privateReviewBaseUrl.href);
      reviewUrl.searchParams.set("q", String(item.questionNumber));
      chip.href = reviewUrl.href;
      chip.target = "_blank";
      chip.rel = "noopener noreferrer";
      chip.classList.add("has-review-link");
      const action = document.createElement("small");
      action.textContent = item.diagnosticEligibility === "eligible" ? "원문·개념 복습 열기 →" : "원문·검수 설명 열기 →";
      chip.append(action);
    } else if (round.questionPages) {
      const source = document.createElement("a");
      source.className = "source-page-link";
      source.href = "#paper-title";
      source.textContent = item.questionNumber === round.correctionQuestion ? "22번 정정 보기" : "시험지에서 보기";
      source.addEventListener("click", function () {
        activePageNumber = round.questionPages[item.questionNumber - 1];
        updatePageControls();
        renderPdfPage();
      });
      chip.append(source);
      if (round.solutionUrl) {
        const solution = document.createElement("a");
        solution.className = "source-page-link";
        solution.href = `${round.solutionUrl}#page=${round.solutionPages[item.questionNumber - 1]}`;
        solution.target = "_blank";
        solution.rel = "noopener noreferrer";
        solution.textContent = "공식 해설 보기 ↗";
        solution.setAttribute("aria-label", `${item.questionNumber}번 공식 해설 보기 (새 탭)`);
        chip.append(solution);
      }
      if (workedQuestions?.[item.questionNumber]) chip.append(boardButton(item.questionNumber, false));
      const studyLink = reportStudyLink(item.questionNumber);
      if (studyLink) chip.append(studyLink);
    }
    chip.setAttribute("aria-label", `${item.questionNumber}번 ${outcomeLabels[item.outcome]}, 이번 득점 ${signedPoints(item.pointsEarned)}. ${reviewComment(item)}`);
    return chip;
  }
  function renderReport(report, saveOutcome) {
    const student = report.student;
    document.getElementById("raw-score").textContent = String(student.score.rawScore + basePoints);
    document.getElementById("correct-count").textContent = String(student.score.correct);
    document.getElementById("incorrect-count").textContent = String(student.score.incorrect);
    document.getElementById("blank-count").textContent = String(student.score.blank);
    document.getElementById("readiness-label").textContent = basePoints ? "단답형 풀이 과정은 별도 확인" : `${student.readiness.band.label} · 공식 수상 등급 아님`;
    const sectionA = student.score.sections.find(function (section) { return section.id === "A"; });
    const sectionB = student.score.sections.find(function (section) { return section.id === "B"; });
    if (!sectionA || !sectionB) throw new Error("SASMO section score summary is unavailable");
    document.getElementById("section-score-summary").textContent = `${basePoints ? `기본 ${basePoints}점 · ` : ""}A영역 ${sectionA.rawScore} / ${sectionA.maxScore} · B영역 ${sectionB.rawScore} / ${sectionB.maxScore}`;
    document.getElementById("axis-boundary").textContent = historicalPaper
      ? `25문항은 모두 인쇄 정답 기준 점수에 포함합니다. 9번은 공동 최솟값 표현, 15번은 그림 규칙의 비유일성, ${student.scoreOnlyQuestionNumbers.join("·")}번은 유한 수열 규칙의 비유일성, 21번은 원문의 ‘whole numbers’가 0을 포함하는지 불명확해 영역 관찰에서 제외합니다. 나머지 ${25 - student.diagnosticExcludedQuestionNumbers.length}문항만 관찰하며, 영역 분류 검수가 끝날 때까지 자동 약점 처방에는 사용하지 않습니다.`
      : report.teacher.followUpRule;
    const axisGrid = document.getElementById("axis-grid");
    axisGrid.replaceChildren.apply(axisGrid, student.axes.map(axisCard));
    const priority = report.localEvidence.priorityAxis;
    document.getElementById("priority-title").textContent = priority ? `우선 보완 · ${axisLabels[priority]}` : "영역별 자동 처방은 검수 대기 중입니다.";
    document.getElementById("priority-copy").textContent = priority ? "개념 교재, 수업용 워크북, 독립 연습, 재확인을 같은 영역으로 연결합니다." : "기출 점수는 이력에 남기되, 영역 분류가 확정되기 전에는 임의의 약점을 배정하지 않습니다. 교사 관찰이나 별도 점검 결과로 학습 영역을 선택할 수 있습니다.";
    const evidence = document.getElementById("question-evidence");
    evidence.replaceChildren.apply(evidence, report.teacher.questionEvidence.map(questionChip));
    if (workedQuestions) {
      const questions = Object.keys(workedQuestions).map(key => boardButton(Number(key), true));
      document.getElementById("paper-board-openers").replaceChildren(...questions);
      document.getElementById("paper-board-links").hidden = false;
    }
    const boundary = document.querySelector(".prediction-boundary");
    if (saveOutcome.saved && Array.isArray(student.prediction.expectedNextScoreRange)) {
      const range = student.prediction.expectedNextScoreRange.map(score => score + catalog.STANDARD_STARTING_POINTS);
      boundary.textContent = `서로 다른 기출 ${student.prediction.evidenceCount}회 기준 예상 ${range.join("–")}점 / 85점 · 신뢰도 낮음`;
    } else if (saveOutcome.saved) {
      boundary.textContent = `최초 응시 ${saveOutcome.count}/3회 기록. 서로 다른 동일 학년 검증 기출 3회부터 다음 시험의 점수 범위를 계산합니다. 공식 수상 등급 예측은 제공하지 않습니다.`;
    } else if (saveOutcome.reason === "duplicate-form") {
      boundary.textContent = "같은 기출을 다시 풀었습니다. 이번 채점은 연습 결과이며 저장된 최초 점수와 예상 범위를 바꾸지 않습니다.";
    } else {
      boundary.textContent = "이 기기에 최초 응시 기록을 저장하지 못했습니다. 이번 채점은 향후 점수 예상에 사용되지 않습니다.";
    }
    syncSasmoPracticeMarkers();
    results.hidden = false;
    updateOfficialResultsLink();
    results.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }
  function clearSession() {
    if (!window.confirm(contentI18n.text("이 기기의 답안과 SASMO 기출 진단 결과를 지울까요? 원본 PDF 파일은 삭제되지 않습니다."))) return;
    try {
      for (let index = window.sessionStorage.length - 1; index >= 0; index -= 1) {
        const key = window.sessionStorage.key(index);
        if (key && key.startsWith(answerDraftPrefix)) window.sessionStorage.removeItem(key);
      }
    } catch (_error) { /* storage is optional */ }
    pendingReview = null;
    clearReviewQuestionFromUrl();
    closeBoardInternally();
    if (privateRuntime && activePack && activePdf && paperFingerprint === activePack.paper.sourceFingerprintSha256) {
      answerForm.reset();
      results.hidden = true;
      localRecord.storage.clearCompetitionEvidence();
      renderPaperHistory();
      renderRoundChoices();
      updateAnsweredCount();
      updateDiagnosticReady();
      document.getElementById("answer-status").textContent = "답안과 이번 진단 결과를 지웠습니다. 검증된 로컬 자료는 연결된 상태입니다.";
      return;
    }
    paperSelectionVersion += 1;
    packSelectionVersion += 1;
    activePack = null;
    paperFingerprint = null;
    answerForm.reset();
    packFile.value = "";
    paperFile.value = "";
    document.getElementById("pack-file-name").textContent = packInputLabel;
    document.getElementById("paper-file-name").textContent = paperInputLabel;
    releasePdf();
    revokePaperUrl();
    openPaper.href = "#";
    pdfStage.hidden = true;
    paperEmpty.hidden = false;
    resetPaperEmpty();
    results.hidden = true;
    localRecord.storage.clearCompetitionEvidence();
    renderRoundChoices();
    renderPaperHistory();
    setSourceState("waiting", "채점 대기", "원본 PDF와 검증팩을 선택하면 25문항 답안표가 활성화됩니다.");
    setAnswerInputsEnabled(false);
    updateAnsweredCount();
  }

  renderAnswerSheet();
  applyRoundLabels();
  renderRoundChoices();
  renderPaperHistory();
  setAnswerInputsEnabled(false);
  initializePendingReview();
  paperFile.addEventListener("change", function () { showPaper(paperFile.files && paperFile.files[0]); });
  packFile.addEventListener("change", async function () {
    closeBoardInternally();
    const selectionVersion = ++packSelectionVersion;
    const file = packFile.files && packFile.files[0];
    results.hidden = true;
    activePack = null;
    updateDiagnosticReady();
    if (!file) { document.getElementById("pack-file-name").textContent = packInputLabel; return; }
    if (file.size > 1024 * 1024) { resetPack("검증팩 파일이 예상 크기를 초과했습니다."); return; }
    try {
      const bytes = await file.arrayBuffer();
      if (selectionVersion !== packSelectionVersion) return;
      await loadPackBytes(bytes, file.name, function () { return selectionVersion === packSelectionVersion; });
    } catch (error) {
      if (selectionVersion !== packSelectionVersion) return;
      resetPack(`검증 실패: ${error.code || (error.message === "PACK_FINGERPRINT_MISMATCH" ? error.message : "JSON_INVALID")}`);
    }
  });
  answerForm.addEventListener("input", updateAnsweredCount);
  answerForm.addEventListener("change", updateAnsweredCount);
  answerForm.addEventListener("input", saveAnswerDraft);
  answerForm.addEventListener("change", saveAnswerDraft);
  answerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!diagnosticReady()) { updateDiagnosticReady(); return; }
    try {
      const prior = localRecord.storage.getComparableCompetitionSeries(catalog, "G6");
      const alreadyRecorded = prior.some(function (entry) { return entry.formId === form.formId; });
      const history = alreadyRecorded ? null : prior.map(function (entry) {
        return { formId: entry.formId, formVersion: entry.formVersion, levelId: entry.levelId, comparisonKey: entry.comparisonKey, scoringFingerprintSha256: entry.scoringFingerprintSha256, sourceFingerprintSha256: entry.sourceFingerprintSha256, rawScore: entry.score.rawScore, maxScore: entry.score.maxScore, verifiedRealPaper: true };
      });
      const report = session.analyze(activePack, responseValues(), { catalog: catalog, readiness: readiness }, { history: history });
      const saveOutcome = localRecord.storage.saveCompetitionFirstAttempt(report.localEvidence);
      document.getElementById("answer-status").textContent = `채점 완료 · ${report.student.score.rawScore + basePoints} / ${fullScore}`;
      renderRoundChoices();
      renderPaperHistory();
      renderReport(report, saveOutcome);
    } catch (error) {
      document.getElementById("answer-status").textContent = `채점을 중단했습니다: ${error.code || "INVALID"}`;
    }
  });
  document.getElementById("clear-session").addEventListener("click", clearSession);
  previousPage.addEventListener("click", async function () { if (activePdf && activePageNumber > 1) { activePageNumber -= 1; updatePageControls(); await renderPdfPage(); } });
  nextPage.addEventListener("click", async function () { if (activePdf && activePageNumber < activePdf.numPages) { activePageNumber += 1; updatePageControls(); await renderPdfPage(); } });
  window.addEventListener("resize", function () {
    if (!activePdf) return;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () { renderPdfPage(); }, 120);
  });
  window.addEventListener("beforeunload", function () { releasePdf(); revokePaperUrl(); }, { once: true });

  async function privateResponse(relativePath, method) {
    const url = new URL(relativePath, privateRuntime.baseUrl);
    const response = await window.fetch(url.href, { method: method || "GET", cache: "no-store", credentials: "same-origin" });
    if (!response.ok || response.headers.get("x-gfield-private-studio") !== "sasmo-2019-g6-v1") throw new Error("PRIVATE_RUNTIME_RESPONSE_INVALID");
    return response;
  }
  async function loadPrivateRuntime() {
    runtimeNote.hidden = false;
    document.querySelector(".setup-panel").dataset.runtime = "local-private";
    paperFile.disabled = true;
    packFile.disabled = true;
    document.getElementById("paper-file-name").textContent = "검증된 원본 문제지 · 자동 연결 중";
    document.getElementById("pack-file-name").textContent = "검증된 채점팩 · 자동 연결 중";
    setSourceState("waiting", "로컬 스튜디오 연결 중", "문제지·채점팩·문항별 복습의 검증값을 확인하고 있습니다.");
    try {
      const responses = await Promise.all([
        privateResponse("pack.json"),
        privateResponse("paper.pdf"),
        privateResponse(`review/${privateRuntime.audience}.html`, "HEAD")
      ]);
      const packBytes = await responses[0].arrayBuffer();
      const paperBytes = await responses[1].arrayBuffer();
      await loadPackBytes(packBytes, "2019 G6 검증팩 · 로컬 자동 연결");
      privateReviewBaseUrl = new URL(`review/${privateRuntime.audience}.html`, privateRuntime.baseUrl);
      await showPaper(new File([paperBytes], "SASMO_2019_G6_Problem_Set.pdf", { type: "application/pdf" }));
      if (!activePack || !activePdf || !privateReviewBaseUrl) throw new Error("PRIVATE_RUNTIME_NOT_READY");
    } catch (error) {
      privateReviewBaseUrl = null;
      activePack = null;
      paperFingerprint = null;
      await releasePdf();
      revokePaperUrl();
      setAnswerInputsEnabled(false);
      setSourceState("error", "로컬 스튜디오 연결 실패", `검증된 자료를 열지 못했습니다: ${error.code || error.message || "INVALID"}`);
      document.getElementById("paper-file-name").textContent = "로컬 문제지 연결 실패";
      document.getElementById("pack-file-name").textContent = "로컬 채점팩 연결 실패";
    }
  }
  if (privateRuntime) loadPrivateRuntime();
})();
