(function () {
  "use strict";
  const query = new URLSearchParams(location.search);
  const requestedCluster = query.get("cluster") || "6.SP.A";
  const GEOMETRY_RENDERER = Object.freeze({ src: "../geometry/worksheet/render.js?v=20260909-1", global: "GW_RENDER" });
  const CURRICULUM_DEPENDENCIES = Object.freeze({
    "6.RP.A": Object.freeze([
      Object.freeze({ src: "./learning/grade6-rp-clinic-pack.js?v=20260909-1", global: "GFIELDGrade6RPClinicPack" }),
      Object.freeze({ src: "./learning/grade6-rp-a-unit-workbook.js?v=20260909-2", global: "GFIELDGrade6RPAUnitWorkbook" })
    ]),
    "6.NS.A": Object.freeze([
      Object.freeze({ src: "./learning/grade6-ns-a-clinic-pack.js?v=20260909-1", global: "GFIELDGrade6NSAClinicPack" }),
      Object.freeze({ src: "./learning/grade6-ns-a-unit-workbook.js?v=20260909-1", global: "GFIELDGrade6NSAUnitWorkbook" })
    ]),
    "6.NS.B": Object.freeze([
      Object.freeze({ src: "./learning/grade6-ns-b-clinic-pack.js?v=20260909-1", global: "GFIELDGrade6NSBClinicPack" }),
      Object.freeze({ src: "./learning/grade6-ns-b-unit-workbook.js?v=20260909-1", global: "GFIELDGrade6NSBUnitWorkbook" })
    ]),
    "6.NS.C": Object.freeze([
      GEOMETRY_RENDERER,
      Object.freeze({ src: "./learning/grade6-ns-c-clinic-pack.js?v=20260909-1", global: "GFIELDGrade6NSCClinicPack" }),
      Object.freeze({ src: "./learning/grade6-ns-c-unit-workbook.js?v=20260909-1", global: "GFIELDGrade6NSCUnitWorkbook" })
    ]),
    "6.EE.A": Object.freeze([
      Object.freeze({ src: "./learning/grade6-ee-a-clinic-pack.js?v=20261123-5", global: "GFIELDGrade6EEAClinicPack" }),
      Object.freeze({ src: "./learning/grade6-ee-a-unit-workbook.js?v=20261123-5", global: "GFIELDGrade6EEAUnitWorkbook" })
    ]),
    "6.EE.B": Object.freeze([
      Object.freeze({ src: "./learning/grade6-ee-b-clinic-pack.js?v=20260909-1", global: "GFIELDGrade6EEBClinicPack" }),
      Object.freeze({ src: "./learning/grade6-ee-b-unit-workbook.js?v=20260909-2", global: "GFIELDGrade6EEBUnitWorkbook" })
    ]),
    "6.EE.C": Object.freeze([
      Object.freeze({ src: "./learning/grade6-ee-c-clinic-pack.js?v=20260909-1", global: "GFIELDGrade6EECClinicPack" }),
      Object.freeze({ src: "./learning/grade6-ee-c-unit-workbook.js?v=20260909-1", global: "GFIELDGrade6EECUnitWorkbook" })
    ]),
    "6.G.A": Object.freeze([
      GEOMETRY_RENDERER,
      Object.freeze({ src: "./learning/grade6-g-a-clinic-pack.js?v=20260909-1", global: "GFIELDGrade6GAClinicPack" }),
      Object.freeze({ src: "./learning/grade6-g-a-unit-workbook.js?v=20260909-1", global: "GFIELDGrade6GAUnitWorkbook" })
    ]),
    "6.SP.A": Object.freeze([
      Object.freeze({ src: "./learning/grade6-sp-a-unit-workbook.js?v=20260909-1", global: "GFIELDGrade6SPAUnitWorkbook" })
    ]),
    "6.SP.B": Object.freeze([
      Object.freeze({ src: "./learning/grade6-sp-b-unit-workbook.js?v=20261003-1", global: "GFIELDGrade6SPBUnitWorkbook" })
    ]),
    "7.RP.A": Object.freeze([
      Object.freeze({ src: "./learning/grade7-rp-a-unit-workbook.js?v=20261103-2", global: "GFIELDGrade7RPAUnitWorkbook" })
    ]),
    "7.NS.A": Object.freeze([
      GEOMETRY_RENDERER,
      Object.freeze({ src: "./learning/grade7-ns-a-unit-workbook.js?v=20261014-1", global: "GFIELDGrade7NSAUnitWorkbook" })
    ]),
    "7.SP.C": Object.freeze([
      Object.freeze({ src: "./learning/grade7-sp-c-unit-workbook.js?v=20261212-2", global: "GFIELDGrade7SPCUnitWorkbook" })
    ]),
    "7.SP.C.models": Object.freeze([
      Object.freeze({ src: "./learning/grade7-geometry-workbook-core.js?v=20261217-1", global: "GFIELDGrade7ChoiceWorkbookCore" }),
      Object.freeze({ src: "./learning/grade7-sp-c-models-unit-workbook.js?v=20261217-1", global: "GFIELDGrade7SPCModelsUnitWorkbook" })
    ]),
    "7.SP.A": Object.freeze([
      Object.freeze({ src: "./learning/grade7-geometry-workbook-core.js?v=20261217-1", global: "GFIELDGrade7ChoiceWorkbookCore" }),
      Object.freeze({ src: "./learning/grade7-sp-a-unit-workbook.js?v=20261216-1", global: "GFIELDGrade7SPAUnitWorkbook" })
    ]),
    "7.SP.B": Object.freeze([
      Object.freeze({ src: "./learning/grade7-geometry-workbook-core.js?v=20261217-1", global: "GFIELDGrade7ChoiceWorkbookCore" }),
      Object.freeze({ src: "./learning/grade7-sp-b-unit-workbook.js?v=20261216-1", global: "GFIELDGrade7SPBUnitWorkbook" })
    ]),
    "7.EE.A": Object.freeze([
      Object.freeze({ src: "./learning/grade7-ee-unit-workbooks.js?v=20261218-1", global: "GFIELDGrade7EEAUnitWorkbook" })
    ]),
    "7.EE.B": Object.freeze([
      Object.freeze({ src: "./learning/grade7-ee-unit-workbooks.js?v=20261218-1", global: "GFIELDGrade7EEBUnitWorkbook" })
    ]),
    "7.G.A": Object.freeze([
      Object.freeze({ src: "./learning/grade7-geometry-workbook-core.js?v=20261217-1", global: "GFIELDGrade7GeometryWorkbookCore" }),
      Object.freeze({ src: "./learning/grade7-g-a-unit-workbook.js?v=20261215-1", global: "GFIELDGrade7GAUnitWorkbook" })
    ]),
    "7.G.B": Object.freeze([
      Object.freeze({ src: "./learning/grade7-geometry-workbook-core.js?v=20261217-1", global: "GFIELDGrade7GeometryWorkbookCore" }),
      Object.freeze({ src: "../hselementary/question-bank/figure-kit.js?v=20261207-1", global: "HSE_FIGURE_KIT" }),
      Object.freeze({ src: "./learning/grade7-g-b-unit-workbook.js?v=20261215-2", global: "GFIELDGrade7GBUnitWorkbook" })
    ])
  });
  const CONTEST_DEPENDENCY = Object.freeze({ src: "./learning/contest-foundations-workbooks.js?v=20261213-29", global: "GFIELDContestFoundationsWorkbooks" });
  const MOCK_REVIEW_DEPENDENCY = Object.freeze({ src: "./learning/grade7-mock-review-practice.js?v=20261213-35", global: "GFIELDGrade7MockReviewPractice" });
  const FAILURE_COPY = {
    ko: { load: "교재를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.", retry: "다시 불러오기", missing: "요청한 교재를 찾을 수 없어요.", study: "내 공부로 돌아가기" },
    en: { load: "The workbook could not be loaded. Please try again.", retry: "Retry", missing: "This workbook could not be found.", study: "Back to my study" },
    "zh-Hans": { load: "练习册加载失败，请稍后重试。", retry: "重新加载", missing: "找不到所请求的练习册。", study: "返回我的学习" }
  };
  function failureLocale() {
    const locale = query.get("locale");
    return locale === "en-SG" ? "en" : Object.hasOwn(FAILURE_COPY, locale) ? locale : "ko";
  }
  function setToolbarLoading(loading) {
    document.querySelectorAll(".workbook-toolbar button, .workbook-toolbar select").forEach(function (control) {
      if (loading) {
        if (!Object.hasOwn(control.dataset, "loadDisabled")) control.dataset.loadDisabled = String(control.disabled);
        control.disabled = true;
      } else {
        control.disabled = control.dataset.loadDisabled === "true";
        delete control.dataset.loadDisabled;
      }
    });
  }
  function showIssue(kind, retryable) {
    const locale = failureLocale();
    document.documentElement.lang = locale;
    const copy = FAILURE_COPY[locale];
    const message = kind === "load" ? copy.load : copy.missing;
    const host = document.getElementById("book-content");
    const status = document.getElementById("workbook-status");
    const printButton = document.getElementById("print-book");
    if (printButton) { printButton.disabled = true; printButton.hidden = true; }
    if (status) status.textContent = message;
    if (!host) return;
    const panel = document.createElement("section");
    panel.className = "standard-empty workbook-load-message";
    const text = document.createElement("p");
    text.textContent = message;
    panel.append(text);
    if (retryable) {
      const retry = document.createElement("button");
      retry.type = "button";
      retry.textContent = copy.retry;
      retry.addEventListener("click", function () { location.reload(); });
      panel.append(retry);
    } else {
      const study = document.createElement("a");
      study.href = "./boarding-roadmap.html";
      study.textContent = copy.study;
      panel.append(study);
    }
    host.replaceChildren(panel);
  }
  function isSupportedMockQuestion() {
    const audience = ["student", "teacher"].includes(query.get("audience")) ? query.get("audience") : "student";
    if (audience !== "student") return false;
    return Boolean(query.get("mockQuestion")) && ["7.NS.A", "7.RP.A", "7.SP.A", "7.SP.B", "7.SP.C", "7.SP.C.models", "7.EE.A", "7.EE.B", "7.G.A", "7.G.B"].includes(requestedCluster);
  }
  function loadClassicScript(dependency) {
    return new Promise(function (resolve, reject) {
      const script = document.createElement("script");
      script.async = false;
      script.src = dependency.src;
      script.onload = function () {
        if (dependency.global && window[dependency.global] == null) {
          reject(new Error("WORKBOOK_SCRIPT_GLOBAL_MISSING"));
          return;
        }
        resolve();
      };
      script.onerror = function () { reject(new Error("WORKBOOK_SCRIPT_LOAD_FAILED")); };
      document.body.append(script);
    });
  }
  async function boot() {
    setToolbarLoading(true);
    const curriculumChain = Object.hasOwn(CURRICULUM_DEPENDENCIES, requestedCluster) ? CURRICULUM_DEPENDENCIES[requestedCluster] : null;
    const contestRoute = !curriculumChain && requestedCluster.startsWith("contest-");
    if (!curriculumChain && !contestRoute) {
      showIssue("missing", false);
      return;
    }
    const dependencies = curriculumChain ? Array.from(curriculumChain) : [CONTEST_DEPENDENCY];
    if (isSupportedMockQuestion()) dependencies.push(MOCK_REVIEW_DEPENDENCY);
    try {
      for (const dependency of dependencies) await loadClassicScript(dependency);
    } catch (_error) {
      showIssue("load", true);
      return;
    }
    const registry = window.GFIELDContestFoundationsWorkbooks;
    const source = contestRoute
      ? Object.hasOwn(registry, requestedCluster) && registry[requestedCluster]
      : window[curriculumChain.at(-1).global];
    if (!source) {
      showIssue("missing", false);
      return;
    }
    setToolbarLoading(false);
    try { initializeWorkbook(source); }
    catch (_error) { setToolbarLoading(true); showIssue("load", true); }
  }

  function initializeWorkbook(source) {
  source.validatePack();
  const exactStandards = Array.from(new Set(source.pack.workbookItems.flatMap(function (item) { return item.standardIds || []; }))).sort();
  const standardOptions = Array.from(new Set(exactStandards.concat(exactStandards.map(function (standard) { return standard.replace(/(\d)[a-z]$/, "$1"); })))).sort();
  const requestedStandard = standardOptions.includes(query.get("standard")) ? query.get("standard") : "";
  function matchesStandard(item, standard) {
    return !standard || (item.standardIds || []).some(function (candidate) {
      return candidate === standard || (candidate.startsWith(standard) && /^[a-z]$/.test(candidate.slice(standard.length)));
    });
  }
  const completionKey = source.pack.completionKey || (["6.RP.A","6.NS.A","6.NS.B","6.NS.C","6.EE.A","6.EE.B","6.EE.C","6.G.A"].includes(source.pack.clusterId)?"gfield-unit-workbook:":"gfield-clinic-workbook:")+source.pack.clusterId+":v1";
  const grade7WorkbookClusters = ["7.NS.A", "7.RP.A", "7.EE.A", "7.EE.B", "7.G.A", "7.G.B", "7.SP.A", "7.SP.B", "7.SP.C", "7.SP.C.models"];
  const progressKey = grade7WorkbookClusters.includes(source.pack.clusterId)
    ? "gfield-unit-workbook-progress:" + source.pack.clusterId + ":v1" : null;
  const workbookItemIds = new Set(source.pack.workbookItems.map(function (item) { return item.id; }));
  const localChanges = new Map();
  function readStoredCorrectIds() {
    if (!progressKey) return [];
    let raw;
    try { raw = localStorage.getItem(progressKey); }
    catch (_error) { return null; }
    try {
      const saved = JSON.parse(raw || "null");
      if (!saved || saved.schemaVersion !== 1 || saved.packId !== source.pack.id || !Array.isArray(saved.correctItemIds)) return [];
      return Array.from(new Set(saved.correctItemIds.filter(id => workbookItemIds.has(id))));
    } catch (_error) { return []; }
  }
  function withProgressLock(change) {
    if (!navigator.locks) return change();
    try { return navigator.locks.request(progressKey, change).catch(change); }
    catch (_error) { return change(); }
  }
  function applyStoredProgress() {
    const stored = readStoredCorrectIds();
    if (stored === null) return false;
    const latest = new Set(stored);
    localChanges.forEach(function (correct, id) { if (correct) latest.add(id); else latest.delete(id); });
    if (latest.size === state.correct.size && [...latest].every(id => state.correct.has(id))) return false;
    state.correct.forEach(function (id) { if (!latest.has(id)) state.selected.delete(id); });
    state.correct = latest;
    return true;
  }
  function standardRecheckReadyMessage() {
    return {
      ko: "이 기준의 재확인 문제를 풀 수 있어요.",
      en: "You can now try the recheck for this standard.",
      "zh-Hans": "可以开始做本学习目标的复习题。"
    }[state.locale];
  }
  function announceRecheckReady() {
    lockedRecheckEntry = false;
    document.getElementById("workbook-status").textContent = standardRecheckReadyMessage();
  }
  function savePracticeProgress(id, correct) {
    if (!progressKey || !workbookItemIds.has(id)) return;
    localChanges.set(id, correct);
    withProgressLock(function () {
      if (!localChanges.size || readStoredCorrectIds() === null) return;
      const wasReady = canUseRecheck(state.standard);
      applyStoredProgress();
      const correctItemIds = [...workbookItemIds].filter(itemId => state.correct.has(itemId));
      const correctByStandard = {}, totalByStandard = {};
      for (const standard of standardOptions) {
        const items = standardItems(standard, source.pack.workbookItems);
        correctByStandard[standard] = items.filter(item => state.correct.has(item.id)).length;
        totalByStandard[standard] = items.length;
      }
      try {
        if (correctItemIds.length) {
          localStorage.setItem(progressKey, JSON.stringify({ schemaVersion: 1, packId: source.pack.id, correctItemIds, correctByStandard, totalByStandard }));
        } else localStorage.removeItem(progressKey);
        if (correctItemIds.length === workbookItemIds.size) localStorage.setItem(completionKey, "complete-v1");
        localChanges.clear();
      } catch (_error) { /* Keep pending practice in this tab while storage is unavailable. */ }
      if (!wasReady && state.standard && canUseRecheck(state.standard)) announceRecheckReady();
      updateProgress();
      syncModeControls();
    });
  }
  function workbookCompleted() {
    try { if (localStorage.getItem(completionKey) === "complete-v1") return true; }
    catch (_error) { /* This tab can still complete its own practice. */ }
    return workbookItemIds.size > 0 && [...workbookItemIds].every(id => state.correct.has(id));
  }
  const requestedAudience = ["student","teacher"].includes(query.get("audience")) ? query.get("audience") : "student";
  const requestedMode = ["workbook","recheck"].includes(query.get("mode")) ? query.get("mode") : "workbook";
  const mockReview = requestedAudience === "student" && window.GFIELDGrade7MockReviewPractice?.[requestedCluster];
  const mockReviewSession = window.GFIELDGrade7MockReviewSession;
  let mockStorage;
  try { mockStorage = window.sessionStorage; } catch (_error) {}
  const mockQuestion = query.get("mockQuestion");
  const mockPracticeId = mockReview && Object.hasOwn(mockReview.targetIds, mockQuestion)
    ? mockReview.targetIds[mockQuestion] : null;
  const mockExtra = mockPracticeId && mockReview.extras[mockPracticeId];
  const mockAttempt = mockPracticeId && /^[a-f\d-]{8,40}$/.test(query.get("mockAttempt") || "")
    ? query.get("mockAttempt") : null;
  const state = {
    cluster: requestedCluster,
    audience: requestedAudience,
    mode: requestedMode,
    locale: query.get("locale") === "en-SG" ? "en" : ["ko","en","zh-Hans"].includes(query.get("locale")) ? query.get("locale") : "ko",
    paper: ["A4","Letter"].includes(query.get("paper")) ? query.get("paper") : "A4",
    standard: requestedStandard,
    selected: new Map(),
    correct: new Set(requestedAudience === "student" ? readStoredCorrectIds() || [] : []),
    recheckCorrect: new Set()
  };
  function standardItems(standard, items) { return items.filter(function (item) { return matchesStandard(item, standard); }); }
  function standardRecheckAvailable(standard) {
    return Boolean(standard) && standardItems(standard, source.pack.workbookItems).length > 0 && standardItems(standard, source.pack.recheckItems).length > 0;
  }
  function standardPracticeComplete(standard) {
    const items = standardItems(standard, source.pack.workbookItems);
    return items.length > 0 && items.every(function (item) { return state.correct.has(item.id); });
  }
  function canUseRecheck(standard) {
    return workbookCompleted() || Boolean(progressKey && standardRecheckAvailable(standard) && standardPracticeComplete(standard));
  }
  let lockedRecheckEntry = requestedAudience === "student" && requestedMode === "recheck" && !canUseRecheck(state.standard);
  if (lockedRecheckEntry) state.mode = "workbook";
  const simulation = { trials: 0, successes: 0, lastBatch: [] };
  if (state.cluster !== source.pack.clusterId) throw new Error("UNIT_WORKBOOK_CLUSTER_UNSUPPORTED");

  const COPY = {
    ko:{ student:"학생용 · 단원 워크북",teacher:"교사용 · 지도서",studentEdition:"학생용",teacherEdition:"교사용",unit:"단원",recheck:"재확인",recheckLocked:"재확인은 단원 문항을 모두 맞힌 뒤 열립니다.",recheckEmpty:"이 기준에는 새 재확인 문항이 없어요. 전체 기준이나 다른 기준을 골라 주세요.",filteredUnit:"기준별 연습",filteredUnitNote:"해당 기준 문항 · 전체 단원 아님",filteredConceptNote:"개념은 전체 단원 · 문항만 기준별 필터",filteredRecheck:"기준별 재확인",filteredRecheckNote:"기준별 일부 재확인 · 전체 재확인 아님",partialHeadingSuffix:"· 선택 기준 일부",language:"언어",paper:"용지",standard:"기준",allStandards:"전체 기준",progress:"맞힌 문제",name:"이름",date:"날짜",class:"반",concept:"개념 학습",practice:"유형 연습",items:"문제",answer:"정답과 검산",teaching:"오답 지도",correct:"맞았습니다.",correctSaved:"이 기기에서 이전에 맞힌 문항이에요.",wrong:"다시 생각해 보세요.",check:"정답 확인",answerPlaceholder:"답 쓰기",record:"학습 기록 · 답안표",reflection:"내가 만든 조사 질문",reflectionPrompt:"우리 반에서 조사할 수 있고 학생마다 답이 달라질 수 있는 질문을 하나 만든 뒤, 어떤 자료를 모아야 하는지 쓰세요.",print:"워크북 인쇄 · PDF 저장",localProgress:"맞힌 문제 번호만 이 기기에 저장해요. 진단·등급·배정에는 쓰지 않아요.",clearProgress:"연습 기록 지우기",clearProgressConfirm:"이 기기에 저장된 이 단원의 연습 기록을 지울까요? 재확인이 다시 잠겨요.",progressCleared:"이 단원의 연습 기록을 지웠어요."},
    en:{ student:"Student · Unit Workbook",teacher:"Teacher · Guide",studentEdition:"Student",teacherEdition:"Teacher",unit:"Unit",recheck:"Recheck",recheckLocked:"Recheck opens after all unit items are correct.",recheckEmpty:"There are no new recheck items for this standard. Choose all standards or another standard.",filteredUnit:"Standard practice",filteredUnitNote:"Selected standard items · Not the full unit",filteredConceptNote:"Concepts cover the full unit · Only practice items are filtered",filteredRecheck:"Standard recheck",filteredRecheckNote:"Partial recheck · Not the full recheck",partialHeadingSuffix:"· selected standard only",language:"Language",paper:"Paper",standard:"Standard",allStandards:"All standards",progress:"Items correct",name:"Name",date:"Date",class:"Class",concept:"Concept Lesson",practice:"Practice",items:"items",answer:"Answer and check",teaching:"Teaching move",correct:"Correct.",correctSaved:"This item was previously marked correct on this device.",wrong:"Think again.",check:"Check answer",answerPlaceholder:"Write answer",record:"Learning Record · Answer Sheet",reflection:"My Statistical Question",reflectionPrompt:"Write one statistical question about your class. Then state which answer could vary from student to student.",print:"Print Workbook · Save PDF",localProgress:"Correct item numbers are saved on this device only. They are not diagnostic, a grade, or placement.",clearProgress:"Clear practice record",clearProgressConfirm:"Clear this unit’s practice record on this device? This will lock recheck again.",progressCleared:"Practice record for this unit cleared."},
    "zh-Hans":{ student:"学生版 · 单元练习册",teacher:"教师版 · 教学指南",studentEdition:"学生版",teacherEdition:"教师版",unit:"单元",recheck:"复测",recheckLocked:"完成单元全部题目并答对后，才能开始复测。",recheckEmpty:"此标准没有新的复测题。请选择全部标准或其他标准。",filteredUnit:"标准练习",filteredUnitNote:"所选标准的题目 · 并非完整单元",filteredConceptNote:"概念覆盖整个单元 · 仅筛选练习题",filteredRecheck:"按标准复测",filteredRecheckNote:"按标准部分复测 · 并非完整复测",partialHeadingSuffix:"· 所选标准的部分题目",language:"语言",paper:"纸张",standard:"标准",allStandards:"全部标准",progress:"答对题数",name:"姓名",date:"日期",class:"班级",concept:"概念学习",practice:"分类练习",items:"题",answer:"答案与核验",teaching:"教学提示",correct:"正确。",correctSaved:"此设备之前记录为答对的题目。",wrong:"请再想一想。",check:"核验答案",answerPlaceholder:"填写答案",record:"学习记录 · 答题表",reflection:"我提出的调查问题",reflectionPrompt:"提出一个适合在班里调查、而且答案可能因学生而不同的问题，并写出需要收集的数据。",print:"打印练习册 · 保存PDF",localProgress:"只在此设备保存答对题号，不用于诊断、评级或课程分班。",clearProgress:"清除练习记录",clearProgressConfirm:"清除此设备上本单元的练习记录吗？清除后将重新锁定复测。",progressCleared:"已清除本单元在此设备上的练习记录。"}
  };
  function c() { return COPY[state.locale]; }
  const mockLabels = {
    ko: { practice: "관련 연습", back: "← 모의고사 결과로 돌아가기", solved: "이번 복습에서 맞힌 문제예요." },
    en: { practice: "Related practice", back: "← Back to mock test results", solved: "You answered this correctly in this review." },
    "zh-Hans": { practice: "相关练习", back: "← 返回模拟测试结果", solved: "你在本次复习中答对了这道题。" }
  };
  function mockReturnLink() {
    const url = new URL("./" + mockReview.mockPage, location.href);
    url.searchParams.set("locale", state.locale);
    url.searchParams.set("mockAttempt", mockAttempt);
    url.searchParams.set("mockQuestion", mockQuestion);
    for (const key of ["study", "studyGrade"]) {
      if (query.has(key)) url.searchParams.set(key, query.get(key));
    }
    const link = el("a", "unit-mock-return screen-only", mockLabels[state.locale].back);
    link.href = url.href;
    return link;
  }
  function activeItems() {
    const items = state.mode === "workbook" ? source.pack.workbookItems : source.pack.recheckItems;
    return items.filter(function (item) { return matchesStandard(item, state.standard); });
  }
  function filteredScopeText() {
    if (!state.standard) return "";
    return (state.mode === "recheck" ? c().filteredRecheckNote : c().filteredUnitNote) + " · " + state.standard;
  }
  function recheckLockedMessage() {
    if (progressKey && standardRecheckAvailable(state.standard)) {
      const total = standardItems(state.standard, source.pack.workbookItems).length;
      return state.locale === "en" ? "Answer all " + total + " practice items for " + state.standard + " correctly to unlock its recheck." : state.locale === "zh-Hans" ? "答对" + state.standard + "的全部" + total + "道练习题后即可解锁复测。" : state.standard + " 연습 " + total + "문항을 모두 맞히면 재확인이 열려요.";
    }
    if(state.locale==="en") return "Recheck opens after all "+source.pack.workbookItems.length+" unit items are correct.";
    if(state.locale==="zh-Hans") return "完成单元"+source.pack.workbookItems.length+"题并全部答对后，才能开始复测。";
    return "재확인은 단원 "+source.pack.workbookItems.length+"문항을 모두 맞힌 뒤 열립니다.";
  }
  function text(value) { return value && (value[state.locale] || value.en || value.ko) || ""; }
  function el(tag, className, value) { const node=document.createElement(tag); if(className) node.className=className; if(value!=null) node.textContent=value; return node; }
  function fractionLabel(numerator,denominator) {
    if(state.locale==="ko") return denominator+"분의 "+numerator;
    if(state.locale==="zh-Hans") return denominator+"分之"+numerator;
    return numerator+" over "+denominator;
  }
  function mathFraction(numerator,denominator,factor,expression = false) {
    const ns="http://www.w3.org/1998/Math/MathML";
    const math=document.createElementNS(ns,"math"),row=document.createElementNS(ns,"mrow"),negative=!expression && /^[-−]/.test(numerator),signLabel=negative?(state.locale==="ko"?"음의 ":state.locale==="zh-Hans"?"负":"negative "):""; math.classList.add("math-inline-fraction"); math.setAttribute("display","inline"); math.setAttribute("aria-label",signLabel+fractionLabel(negative ? numerator.slice(1) : numerator,denominator)+(factor?" × "+factor:""));row.classList.add("math-fraction-row");
    const fraction=document.createElementNS(ns,"mfrac");
    function number(value) {
      const row = document.createElementNS(ns, "mrow");
      const symbol = document.createElementNS(ns, /^[a-z]$/i.test(value) ? "mi" : "mn");
      symbol.textContent = value.replace(/^[-−]/, "");
      row.append(symbol);
      return row;
    }
    if(negative){const minus=document.createElementNS(ns,"mo"),space=document.createElementNS(ns,"mspace");minus.textContent="−";minus.classList.add("math-fraction-sign");minus.setAttribute("form","prefix");minus.setAttribute("lspace","0em");minus.setAttribute("rspace","0em");space.classList.add("math-fraction-sign-gap");space.setAttribute("width","0.2em");row.append(minus,space);}
    const top = expression ? document.createElementNS(ns,"mtext") : number(numerator);
    if (expression) top.textContent = numerator;
    fraction.append(top,number(denominator)); row.append(fraction); if(factor){const identifier=document.createElementNS(ns,"mi");identifier.textContent=factor;row.append(identifier);} math.append(row);return math;
  }
  function mathNestedFraction(numerator, whole, partNumerator, partDenominator) {
    const outer = mathFraction(numerator, whole);
    const fraction = outer.querySelector("mfrac");
    const plus = document.createElementNS(fraction.namespaceURI, "mo");
    plus.textContent = "+";
    fraction.lastElementChild.append(plus, mathFraction(partNumerator, partDenominator).querySelector("mfrac"));
    const plusText = state.locale === "ko" ? " 더하기 " : state.locale === "zh-Hans" ? " 加 " : " plus ";
    const denominator = "(" + whole + plusText + fractionLabel(partNumerator, partDenominator) + ")";
    outer.setAttribute("aria-label", fractionLabel(numerator, denominator));
    return outer;
  }
  function repeatingBlock(value) {
    const digits=String(value).replace(/\u0305/g,""),span=el("span","math-repeating-block",digits);span.dataset.repeatBlock=digits;
    span.setAttribute("aria-label",state.locale==="ko"?"반복되는 숫자 묶음 "+digits:state.locale==="zh-Hans"?"循环节"+digits:"repeating block "+digits);return span;
  }
  function formalMathText(value) {
    return String(value).replace(/(^|[\s(=:+×÷,])-(?=\d)/g,"$1−");
  }
  function appendMathText(node,value) {
    const content = String(value == null ? "" : value);
    const ordinaryMath = /\(([0-9A-Za-zπθ +−-]+)\)\s*\/\s*([1-9]\d*)|([−-]?\d+)\s*([xX])\s*\/\s*([1-9]\d*)|([−-]?\d+)\s*\/\s*([1-9]\d*)|((?:\d\u0305)+)/;
    const nestedMath = /(?<![\w\/])([1-9]\d*)\s*\/\s*\(\s*([a-d]|[1-9]\d*)\s*\+\s*([a-d]|[1-9]\d*)\s*\/\s*([a-d]|[1-9]\d*)\s*\)|\b([a-d]|[1-9]\d*)\s*\/\s*([a-dx])\b/;
    const showNestedFractions = state.cluster === "contest-nested-fraction-bounds";
    const pattern = new RegExp(showNestedFractions ? nestedMath.source + "|" + ordinaryMath.source : ordinaryMath.source, "g");
    let cursor = 0, match;
    while ((match = pattern.exec(content))) {
      if (match.index > cursor) node.append(document.createTextNode(formalMathText(content.slice(cursor, match.index))));
      const [, outer, whole, partNumerator, partDenominator, symbolNumerator, symbolDenominator] = showNestedFractions ? match : [];
      const [expression, expressionDenominator, scaled, factor, scaledDenominator, numerator, denominator, repeating] = match.slice(showNestedFractions ? 7 : 1);
      if (outer) node.append(mathNestedFraction(outer, whole, partNumerator, partDenominator));
      else if (symbolNumerator) node.append(mathFraction(symbolNumerator, symbolDenominator));
      else if (expression) node.append(mathFraction(formalMathText(expression), expressionDenominator, "", true));
      else if (scaled) node.append(mathFraction(scaled, scaledDenominator, factor));
      else if (numerator) node.append(mathFraction(numerator, denominator));
      else node.append(repeatingBlock(repeating));
      cursor = pattern.lastIndex;
    }
    if(cursor<content.length)node.append(document.createTextNode(formalMathText(content.slice(cursor)))); return node;
  }
  function mathEl(tag,className,value){return appendMathText(el(tag,className),value);}
  function upgradeMathFractions(root) {
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); const candidates=[]; let current;
    while((current=walker.nextNode()))if(/([−-]?\d+)\s*\/\s*([1-9]\d*)/.test(current.nodeValue||"")&&!current.parentElement.closest("svg"))candidates.push(current);
    candidates.forEach(function(textNode){const fragment=document.createDocumentFragment();appendMathText(fragment,textNode.nodeValue);textNode.replaceWith(fragment);});
  }
  function setUrl() {
    const url=new URL(location.href);
    url.search="";
    if(query.get("study")==="1"){
      for(const key of ["study","studyGrade","conceptPath","conceptNode","sourceProgram","sourceYear","sourceForm","sourceQuestions"]){
        if(query.has(key)) url.searchParams.set(key,query.get(key));
      }
    }
    for (const key of ["audience", "mode", "locale", "paper"]) url.searchParams.set(key, state[key]);
    url.searchParams.set("cluster",state.cluster);
    if (mockPracticeId) url.searchParams.set("mockQuestion", mockQuestion);
    if (mockAttempt) url.searchParams.set("mockAttempt", mockAttempt);
    if(state.standard) url.searchParams.set("standard",state.standard); else url.searchParams.delete("standard");
    history.replaceState({},"",url);
  }
  function page(number, className) { const node=el("section","book-page "+(className||"")); node.dataset.pageNumber=String(number); return node; }
  function syncModeControls() {
    const locked = state.audience === "student" && !canUseRecheck(state.standard);
    const workbookCount = source.pack.workbookItems.filter(function (item) { return matchesStandard(item, state.standard); }).length;
    const recheckCount = source.pack.recheckItems.filter(function (item) { return matchesStandard(item, state.standard); }).length;
    const showStandardHint = Boolean(progressKey && state.audience === "student" && state.mode === "workbook" && state.standard && recheckCount);
    if (showStandardHint) {
      document.getElementById("local-progress-note").textContent = locked ? recheckLockedMessage() : standardRecheckReadyMessage();
    }
    document.querySelectorAll("[data-mode]").forEach(function(button){
      const isRecheck = button.dataset.mode === "recheck";
      button.textContent = (isRecheck ? (state.standard ? c().filteredRecheck : c().recheck) : (state.standard ? c().filteredUnit : c().unit)) + " " + (isRecheck ? recheckCount : workbookCount);
      button.disabled = isRecheck && (locked || recheckCount === 0);
      button.setAttribute("aria-pressed",String(button.dataset.mode===state.mode));
      if (isRecheck && showStandardHint) button.setAttribute("aria-describedby", "local-progress-note");
      else button.removeAttribute("aria-describedby");
      if (isRecheck && locked) button.title = recheckLockedMessage();
      else if (isRecheck && recheckCount === 0) button.title = c().recheckEmpty;
      else button.removeAttribute("title");
    });
  }
  function syncStandardFilter() {
    const wrapper = document.getElementById("standard-filter-wrap");
    const select = document.getElementById("standard-filter");
    wrapper.hidden = standardOptions.length <= 1;
    document.getElementById("standard-filter-label").textContent = c().standard;
    select.replaceChildren();
    const all = document.createElement("option"); all.value = ""; all.textContent = c().allStandards; select.append(all);
    standardOptions.forEach(function (standard) { const option = document.createElement("option"); option.value = standard; option.textContent = standard; option.disabled = state.audience === "student" && state.mode === "recheck" && !workbookCompleted() && !standardRecheckAvailable(standard); select.append(option); });
    all.disabled = state.audience === "student" && state.mode === "recheck" && !workbookCompleted();
    select.value = state.standard;
  }
  function updateProgress() {
    const active=activeItems();
    const progress=document.getElementById("progress-chip");
    progress.hidden=active.length===0;
    const activeCorrect = state.mode === "recheck" ? state.recheckCorrect : state.correct;
    progress.textContent=active.filter(function (item) { return activeCorrect.has(item.id); }).length+" / "+active.length;
    progress.setAttribute("aria-label",c().progress+" "+progress.textContent);
  }
  function scopeLabel() {
    if (source.pack.trackLabel) return text(source.pack.trackLabel);
    return source.pack.clusterId === "7.SP.C.models" ? source.pack.standardRange : source.pack.clusterId;
  }
  const RELATED_WORKBOOKS = Object.freeze({
    "7.SP.C": Object.freeze({
      cluster: "7.SP.C.models",
      label: { ko: "확률 모델과 모의실험", en: "Probability models and simulation", "zh-Hans": "概率模型与模拟试验" },
      nav: { ko: "관련 확률 워크북", en: "Related probability workbook", "zh-Hans": "相关概率练习册" }
    }),
    "7.SP.C.models": Object.freeze({
      cluster: "7.SP.C",
      label: { ko: "확률과 결과의 목록", en: "Probability and possible outcomes", "zh-Hans": "概率与可能结果" },
      nav: { ko: "관련 확률 워크북", en: "Related probability workbook", "zh-Hans": "相关概率练习册" }
    })
  });
  function relatedWorkbookLink() {
    const related = RELATED_WORKBOOKS[state.cluster];
    if (!related) return null;
    const url = new URL("./unit-workbook.html", location.href);
    url.searchParams.set("cluster", related.cluster);
    url.searchParams.set("mode", "workbook");
    url.searchParams.set("audience", state.audience);
    url.searchParams.set("locale", state.locale);
    url.searchParams.set("paper", state.paper);
    if (query.get("study") === "1") {
      url.searchParams.set("study", "1");
      const studyGrade = query.get("studyGrade") || query.get("grade") || "7";
      if (/^(?:[3-9]|1[0-2])$/.test(studyGrade)) url.searchParams.set("studyGrade", studyGrade);
    }
    const nav = el("nav", "unit-related-links screen-only");
    nav.setAttribute("aria-label", related.nav[state.locale]);
    const link = el("a", "", related.label[state.locale]);
    link.href = url.href;
    nav.append(link);
    return nav;
  }
  function renderCover(pageNumber) {
    const node=page(pageNumber,"book-cover");
    const gradeMatch=/^(\d+)\./.exec(String(source.pack.clusterId||source.pack.standardRange||""));
    const gradeLabel=gradeMatch?"US GRADE "+gradeMatch[1]:"US CORE MATH";
    node.append(el("p","page-kicker","GFIELD MATH · "+(source.pack.trackLabel ? scopeLabel() : gradeLabel+" · "+source.pack.standardRange)),el("h1","",text(source.pack.title)),mathEl("p","book-subtitle",text(source.pack.subtitle)),el("div","cover-rule"));
    if(state.standard) node.append(el("p","scope-notice filtered-scope-notice",filteredScopeText()));
    const grid=el("div","cover-grid");
    [[c().name,""],[c().class,""],[c().date,""]].forEach(function(entry){ const box=el("div"); box.append(el("span","",entry[0]),el("strong","","")); grid.append(box); });
    node.append(grid);
    const related = relatedWorkbookLink();
    if (related) node.append(related);
    const notice=mathEl("p","scope-notice",text(source.pack.scopeNotice)); node.append(notice); return node;
  }
  function renderProbabilitySimulation() {
    const copy = {
      ko: { title: "20번 모의실험", intro: "숫자 0–9를 두 번 독립적으로 뽑아요. 0–3은 성공이고, 한 쌍에서 한 번 이상 성공하면 그 시행을 성공으로 셉니다.", run: "20번 시행", reset: "다시 시작", trials: "누적 시행", successes: "성공", frequency: "상대도수", noTrials: "아직 시행 전", status: (trials, successes) => "누적 " + trials + "번 시행, 성공 " + successes + "번입니다.", lastBatch: "이번 묶음의 결과 · 20쌍", noBatch: "아직 모의실험을 하지 않았어요.", pair: (index, first, second, result) => "" + index + "번: (" + first + ", " + second + ") · " + result, success: "성공", failure: "실패" },
      en: { title: "20-trial simulation", intro: "Draw two independent digits from 0–9. Digits 0–3 are successes; a pair succeeds if at least one digit is a success.", run: "Run 20 trials", reset: "Start over", trials: "Total trials", successes: "Successes", frequency: "Relative frequency", noTrials: "No trials yet", status: (trials, successes) => trials + " trials total; " + successes + " successes.", lastBatch: "Latest batch · 20 pairs", noBatch: "No simulation run yet.", pair: (index, first, second, result) => "Trial " + index + ": (" + first + ", " + second + ") · " + result, success: "success", failure: "not a success" },
      "zh-Hans": { title: "20次模拟试验", intro: "从0到9中独立抽取两个数字。0–3表示成功；一对中至少有一个成功数字，这次试验就算成功。", run: "进行20次试验", reset: "重新开始", trials: "累计试验", successes: "成功次数", frequency: "相对频率", noTrials: "尚未开始试验", status: (trials, successes) => "累计试验" + trials + "次，成功" + successes + "次。", lastBatch: "最近一组结果 · 20对", noBatch: "尚未进行模拟试验。", pair: (index, first, second, result) => "第" + index + "次：（" + first + "，" + second + "）· " + result, success: "成功", failure: "未成功" }
    }[state.locale];
    const section = el("section", "probability-simulation screen-only");
    section.setAttribute("aria-labelledby", "probability-simulation-title");
    const heading = el("h4", "", copy.title);
    heading.id = "probability-simulation-title";
    const intro = el("p", "simulation-intro", copy.intro);
    const controls = el("div", "simulation-controls");
    const run = el("button", "simulation-run", copy.run);
    run.type = "button";
    const reset = el("button", "simulation-reset", copy.reset);
    reset.type = "button";
    controls.append(run, reset);
    const summary = el("dl", "simulation-summary");
    const trialValue = el("strong", "", "0");
    const successValue = el("strong", "", "0");
    const frequencyValue = el("span", "simulation-fraction", copy.noTrials);
    frequencyValue.setAttribute("role", "img");
    frequencyValue.setAttribute("aria-label", copy.noTrials);
    [[copy.trials, trialValue], [copy.successes, successValue], [copy.frequency, frequencyValue]].forEach(function (entry) {
      const cell = el("div", "simulation-stat");
      cell.append(el("dt", "", entry[0]), el("dd", "", null));
      cell.lastElementChild.append(entry[1]);
      summary.append(cell);
    });
    const status = el("p", "simulation-status", "");
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.setAttribute("aria-atomic", "true");
    const batchLabel = el("p", "simulation-batch-label", copy.noBatch);
    const batch = el("ol", "simulation-pairs");
    batch.setAttribute("aria-label", copy.lastBatch);
    section.append(heading, intro, controls, summary, status, batchLabel, batch);
    function sync() {
      trialValue.textContent = String(simulation.trials);
      successValue.textContent = String(simulation.successes);
      if (simulation.trials) {
        const numerator = el("span", "simulation-fraction-numerator", String(simulation.successes));
        const denominator = el("span", "simulation-fraction-denominator", String(simulation.trials));
        frequencyValue.replaceChildren(numerator, denominator);
        frequencyValue.setAttribute("aria-label", simulation.successes + " over " + simulation.trials);
      } else {
        frequencyValue.textContent = copy.noTrials;
        frequencyValue.setAttribute("aria-label", copy.noTrials);
      }
      status.textContent = copy.status(simulation.trials, simulation.successes);
      batchLabel.textContent = simulation.lastBatch.length ? copy.lastBatch : copy.noBatch;
      batch.replaceChildren();
      simulation.lastBatch.forEach(function (trial, index) {
        const result = trial.success ? copy.success : copy.failure;
        batch.append(el("li", trial.success ? "is-success" : "is-failure", copy.pair(index + 1, trial.first, trial.second, result)));
      });
    }
    run.addEventListener("click", function () {
      const latest = [];
      for (let index = 0; index < 20; index += 1) {
        const first = Math.floor(Math.random() * 10);
        const second = Math.floor(Math.random() * 10);
        const success = first <= 3 || second <= 3;
        latest.push({ first, second, success });
        simulation.trials += 1;
        if (success) simulation.successes += 1;
      }
      simulation.lastBatch = latest;
      sync();
    });
    reset.addEventListener("click", function () {
      simulation.trials = 0;
      simulation.successes = 0;
      simulation.lastBatch = [];
      sync();
    });
    sync();
    return section;
  }
  function renderProbabilityRecordingTable() {
    const copy = {
      ko: { title: "모의실험 기록", trial: "시행", first: "첫째 숫자", second: "둘째 숫자", success: "한 번 이상 성공", frequency: "성공의 상대도수", numerator: "성공 횟수", denominator: "전체 시행 횟수" },
      en: { title: "Simulation record", trial: "Trial", first: "First digit", second: "Second digit", success: "At least one success", frequency: "Relative frequency of success", numerator: "Number of successes", denominator: "Total trials" },
      "zh-Hans": { title: "模拟试验记录", trial: "试验", first: "第一个数字", second: "第二个数字", success: "至少成功一次", frequency: "成功的相对频率", numerator: "成功次数", denominator: "试验总次数" }
    }[state.locale];
    const section = el("section", "probability-recording print-only");
    const heading = el("h4", "", copy.title);
    const table = el("table", "probability-recording-table");
    table.setAttribute("aria-label", copy.title);
    const head = el("thead");
    const headerRow = el("tr");
    [copy.trial, copy.first, copy.second, copy.success].forEach(function (label) {
      const cell = el("th", "", label);
      cell.scope = "col";
      headerRow.append(cell);
    });
    head.append(headerRow);
    const body = el("tbody");
    for (let index = 1; index <= 4; index += 1) {
      const row = el("tr");
      const trial = el("th", "", String(index));
      trial.scope = "row";
      row.append(trial, el("td", ""), el("td", ""), el("td", "probability-recording-mark"));
      body.append(row);
    }
    table.append(head, body);
    const frequencyHeading = el("p", "probability-recording-frequency", copy.frequency);
    const fraction = el("div", "probability-recording-fraction");
    const numerator = el("span", "");
    numerator.setAttribute("aria-label", copy.numerator);
    const denominator = el("span", "");
    denominator.setAttribute("aria-label", copy.denominator);
    fraction.append(numerator, denominator);
    section.append(heading, table, frequencyHeading, fraction);
    return section;
  }
  function renderConceptPages(startPage) {
    const concepts = source.pack.conceptPages;
    const perPage = source.pack.printPlan?.conceptsPerPage || Math.max(1, concepts.length);
    const pages = [];
    for (let offset = 0; offset < Math.max(1, concepts.length); offset += perPage) {
      const node = page(startPage + pages.length, "concept-page");
      node.id = offset === 0 ? "unit-concepts" : "unit-concepts-" + (pages.length + 1);
      node.append(el("p", "page-kicker", c().concept + " · " + scopeLabel()), mathEl("h2", "", text(source.pack.subtitle)));
      const grid = el("div", "concept-grid");
      concepts.slice(offset, offset + perPage).forEach(function (concept, index) {
        const card = el("article", "concept-card");
        card.id = "unit-concept-" + (offset + index + 1);
        card.append(el("span", "concept-number", String(offset + index + 1)), mathEl("h3", "", text(concept.title)),
          mathEl("p", "", text(concept.body)), mathEl("p", "concept-example", text(concept.example)));
        if (state.cluster === "7.SP.C.models" && offset + index === 3) {
          if (state.audience === "student") card.append(renderProbabilitySimulation());
          card.append(renderProbabilityRecordingTable());
        }
        grid.append(card);
      });
      node.append(grid);
      if (state.audience === "teacher" && offset + perPage >= concepts.length) {
        node.append(mathEl("div", "teacher-observation", text(source.pack.teacherObservation)));
      }
      pages.push(node);
    }
    return pages;
  }
  function renderProblem(problem,index) {
    const card=el("article","book-problem"); card.dataset.itemId=problem.id;
    const isExtra = problem === mockExtra;
    const isCorrect = response => isExtra ? response === problem.correct : source.evaluateResponse(problem, response);
    const hint = () => isExtra ? text(problem.hint) : source.hintFor(problem, state.locale);
    const targeted = problem.id === mockPracticeId;
    const trackReview = targeted && mockAttempt && mockStorage && mockReviewSession && state.audience === "student" && state.mode === "workbook";
    const trackWorkbookProgress = !isExtra && workbookItemIds.has(problem.id) && state.audience === "student" && state.mode === "workbook";
    if (targeted) {
      card.id = "practice-" + problem.id;
      card.tabIndex = -1;
    }
    const meta=el("div","problem-meta");
    if (isExtra) {
      card.classList.add("unit-mock-extra", "screen-only");
      meta.append(el("span", "", mockLabels[state.locale].practice), el("span", "", problem.standardIds[0]));
    } else meta.append(el("span","",String(index+1).padStart(2,"0")),el("span","",text(source.pack.strands[problem.strand])));
    card.append(meta,mathEl("p","problem-prompt",text(problem.prompt)));
    const visualMarkup=!isExtra&&typeof source.renderVisual==="function"?source.renderVisual(problem,state.locale,state.audience):"";
    if(visualMarkup){const visual=el("div","problem-visual");visual.innerHTML=visualMarkup;upgradeMathFractions(visual);card.append(visual);}
    const restored=state.selected.get(problem.id);
    function recordResult(response,control){
      state.selected.set(problem.id,response);
      const feedback=card.querySelector(".choice-feedback");
      const correct = isCorrect(response);
      if (correct && trackReview) {
        mockReviewSession.markReviewed(mockStorage, state.cluster, mockAttempt, mockReview.targetIds, mockQuestion);
      }
      if (isExtra) {
        control?.classList.toggle("is-correct", correct);
        feedback.className = "choice-feedback " + (correct ? "correct" : "wrong");
        feedback.replaceChildren();
        appendMathText(feedback, correct ? c().correct : c().wrong + " " + hint());
        return;
      }
      if (state.mode === "recheck") {
        if (correct) { state.recheckCorrect.add(problem.id); if (control) control.classList.add("is-correct"); feedback.className = "choice-feedback correct"; feedback.textContent = c().correct; }
        else { state.recheckCorrect.delete(problem.id); if (control) control.classList.remove("is-correct"); feedback.className = "choice-feedback wrong"; feedback.replaceChildren(); appendMathText(feedback, c().wrong + " " + source.hintFor(problem, state.locale)); }
        updateProgress();
        return;
      }
      const wasReady = canUseRecheck(state.standard);
      if (correct) {
        state.correct.add(problem.id);
        control?.classList.add("is-correct");
        feedback.className = "choice-feedback correct";
        feedback.textContent = c().correct;
        if (!progressKey && workbookCompleted()) {
          try { localStorage.setItem(completionKey, "complete-v1"); } catch (_error) {}
        }
      } else {
        state.correct.delete(problem.id);
        control?.classList.remove("is-correct");
        feedback.className = "choice-feedback wrong";
        feedback.replaceChildren();
        appendMathText(feedback, c().wrong + " " + hint());
      }
      if (!wasReady && state.standard && progressKey && canUseRecheck(state.standard)) announceRecheckReady();
      if (trackWorkbookProgress) savePracticeProgress(problem.id, correct);
      updateProgress(); syncModeControls();
    }
    if(state.audience==="student"&&Array.isArray(problem.choices)){
      const choices=el("div","choice-list");
      problem.choices.forEach(function(choice,choiceIndex){const button=el("button","choice-button");const label=mathEl("span","choice-label",text(choice.label));button.append(label);button.type="button";button.dataset.choice=String.fromCharCode(65+choiceIndex);button.dataset.answerId=choice.id;const selected=restored===choice.id;button.classList.toggle("is-selected",selected);button.classList.toggle("is-correct",selected&&isCorrect(choice.id));button.addEventListener("click",function(){card.querySelectorAll(".choice-button").forEach(function(node){node.classList.toggle("is-selected",node===button);node.classList.remove("is-correct");});recordResult(choice.id,button);});choices.append(button);});
      card.append(choices);
    }else if(state.audience==="student"){
      const responseRow=el("div","answer-row screen-answer");const input=el("input","answer-input");input.type="text";input.inputMode=["ratio-pair","decimal-or-fraction","signed-integer"].includes(problem.responseFormat)?"text":"decimal";input.placeholder=c().answerPlaceholder;input.setAttribute("aria-label",String(index+1)+" "+c().answerPlaceholder);input.autocomplete="off";input.spellcheck=false;input.value=restored||"";const button=el("button","check-button",c().check);button.type="button";button.addEventListener("click",function(){if(!input.value.trim()){const feedback=card.querySelector(".choice-feedback");feedback.className="choice-feedback wrong";feedback.textContent=c().answerPlaceholder;input.focus();return;}recordResult(input.value.trim(),input);if(source.evaluateResponse(problem,input.value.trim())){input.disabled=true;button.disabled=true;}});input.addEventListener("keydown",function(event){if(event.key==="Enter")button.click();});responseRow.append(input,button);card.append(responseRow,el("div","print-answer-line",c().answerPlaceholder));
    }
    if(state.audience==="student"){
      const feedback=el("p","choice-feedback","");if(restored&&isCorrect(restored)){feedback.className="choice-feedback correct";feedback.textContent=c().correct;}else if(restored){feedback.className="choice-feedback wrong";appendMathText(feedback,c().wrong+" "+hint());}else if(state.correct.has(problem.id)){feedback.className="choice-feedback correct";feedback.textContent=c().correctSaved;}card.append(feedback);
      if (!restored && trackReview && mockReviewSession.readReviewed(mockStorage, state.cluster, mockAttempt, mockReview.targetIds).includes(problem.id)) {
        feedback.className = "choice-feedback correct";
        feedback.textContent = mockLabels[state.locale].solved;
      }
      if (state.mode === "workbook" && (targeted || source.pack.studentSolutions)) {
        const solution = isExtra ? text(problem.solution) : source.solutionFor(problem, state.locale);
        if (solution) {
          const explanation = el("details", "student-worked-solution screen-only");
          explanation.append(el("summary", "", c().answer), mathEl("p", "", solution));
          card.append(explanation);
        }
      }
    }else{
      const answerValue=Array.isArray(problem.choices)&&typeof source.choiceLabel==="function"?source.choiceLabel(problem,source.solveItem(problem),state.locale):source.formatResult(problem)+(text(problem.unit)?" "+text(problem.unit):"");
      const answer=el("div","teacher-key"),answerHeading=mathEl("strong","",c().answer+" · "+answerValue);answer.append(answerHeading);appendMathText(answer,source.solutionFor(problem,state.locale));
      const move=el("div","teacher-move");move.append(el("strong","",c().teaching+" · "));appendMathText(move,source.hintFor(problem,state.locale));card.append(answer,move);
    }
    return card;
  }
  function renderPracticePages(startPage,items) {
    let perPage=state.audience==="teacher"?2:source.pack.printPlan.itemsPerPracticePage;if(state.paper==="Letter"&&state.mode==="recheck"&&state.cluster==="7.NS.A")perPage=2; const pages=[];
    for(let offset=0;offset<items.length;offset+=perPage){
      const slice=items.slice(offset,offset+perPage); const node=page(startPage+pages.length,"practice-page"); const section=slice[0].section;
      if (offset === 0) node.id = "unit-practice";
      const head=el("header","practice-heading"); head.append(el("div","",null),el("span","",(offset+1)+"-"+(offset+slice.length)+" / "+items.length+" "+c().items));
      const heading=el("h2","",text(source.pack.ui.sectionLabels[section]));if(state.mode==="recheck"&&state.standard)heading.append(document.createTextNode(" "+c().partialHeadingSuffix));
      head.firstChild.append(el("p","page-kicker",c().practice+" · "+scopeLabel()),heading); node.append(head);
      const list=el("div","problem-list"); slice.forEach(function(problem,index){list.append(renderProblem(problem,offset+index));}); node.append(list); pages.push(node);
    }
    return pages;
  }
  function renderRecord(pageNumber,items) {
    const node=page(pageNumber,"record-page"); node.append(el("p","page-kicker",scopeLabel()+" · "+c().record),el("h2","",c().record));
    const grid=el("div","record-grid");
    for(let col=0;col<4;col+=1){const column=el("div","record-column"); items.slice(col*9,col*9+9).forEach(function(problem,index){const row=el("div","record-row"); row.append(el("span","",String(col*9+index+1).padStart(2,"0")),el("span","","○ △ ×")); column.append(row);}); grid.append(column);} node.append(grid);
    const reflection=el("section","reflection-box"); reflection.append(el("h3","",source.pack.reflection?text(source.pack.reflection):c().reflection),el("p","",source.pack.reflectionPrompt?text(source.pack.reflectionPrompt):c().reflectionPrompt),el("div","reflection-lines")); node.append(reflection); return node;
  }
  let renderRevision=0;
  function render() {
    const currentRender=++renderRevision;
    setUrl(); document.documentElement.lang=state.locale; document.body.classList.toggle("paper-letter",state.paper==="Letter"); document.body.dataset.audience=state.audience;
    const tracksLocalProgress=Boolean(progressKey)&&state.audience==="student";
    const progressNote=document.getElementById("local-progress-note"),clearProgressButton=document.getElementById("clear-local-progress");
    progressNote.hidden=!tracksLocalProgress; progressNote.textContent=tracksLocalProgress?c().localProgress:"";
    clearProgressButton.hidden=!tracksLocalProgress; clearProgressButton.textContent=tracksLocalProgress?c().clearProgress:"";
    let pageStyle=document.getElementById("dynamic-page-size"); if(!pageStyle){pageStyle=document.createElement("style"); pageStyle.id="dynamic-page-size"; document.head.append(pageStyle);} pageStyle.textContent="@page { size: "+state.paper+"; margin: 0; }";
    const printButton=document.getElementById("print-book"); printButton.disabled=true; printButton.dataset.ready="false"; printButton.dataset.readyPaper=""; printButton.dataset.empty="false";
    document.title=text(source.pack.title)+" · GFIELD Math";
    if (state.cluster === "7.NS.A") {
      document.querySelector(".skip-link").textContent = state.locale === "en" ? "Skip to workbook" : state.locale === "zh-Hans" ? "跳至练习册" : "본문으로 바로가기";
      document.querySelector(".site-header nav").setAttribute("aria-label", state.locale === "en" ? "Workbook navigation" : state.locale === "zh-Hans" ? "练习册导航" : "워크북 탐색");
      document.querySelector(".site-header nav a:first-child").textContent = state.locale === "en" ? "Diagnostic · analysis" : state.locale === "zh-Hans" ? "诊断与分析" : "진단·분석·처방";
      document.querySelector(".site-header nav a:last-child").textContent = state.locale === "en" ? "Concept learning" : state.locale === "zh-Hans" ? "概念学习" : "개념 학습";
      document.querySelector(".site-header .brand").setAttribute("aria-label", state.locale === "en" ? "GFIELD Math home" : state.locale === "zh-Hans" ? "GFIELD 数学主页" : "GFIELD Math 홈");
    }
    const conceptLink=document.getElementById("concept-link");conceptLink.href=source.pack.conceptDelivery==="embedded"?(state.mode==="workbook"?"#unit-concepts":"./unit-workbook.html?audience="+encodeURIComponent(state.audience)+"&mode=workbook&locale="+encodeURIComponent(state.locale)+"&paper="+encodeURIComponent(state.paper)+"&cluster="+encodeURIComponent(state.cluster)+(state.standard?"&standard="+encodeURIComponent(state.standard):"")+"#unit-concepts"):"./concept-learning.html?cluster="+encodeURIComponent(state.cluster)+"&from=diagnostic"; document.getElementById("role-chip").textContent=state.audience==="teacher"?c().teacher:c().student; document.getElementById("edition-label").textContent=state.audience==="teacher"?c().teacherEdition:c().studentEdition; printButton.textContent=c().print;
    syncModeControls(); syncStandardFilter();
    document.getElementById("locale-label").textContent=c().language; document.getElementById("paper-label").textContent=c().paper;
    document.getElementById("locale-select").value=state.locale; document.getElementById("paper-select").value=state.paper; updateProgress();
    const host=document.getElementById("book-content"); host.replaceChildren(); const items=activeItems();
    const emptyStatus=document.getElementById("workbook-status");if(items.length&&emptyStatus.textContent)emptyStatus.textContent="";printButton.removeAttribute("aria-describedby");
    if (lockedRecheckEntry && progressKey && !canUseRecheck(state.standard)) {
      emptyStatus.textContent = recheckLockedMessage();
    }
    if (mockExtra && state.mode === "workbook" && matchesStandard(mockExtra, state.standard)) host.append(renderProblem(mockExtra, 0));
    if(!items.length){if(mockAttempt)host.append(mockReturnLink());printButton.dataset.empty="true";const empty=el("p","standard-empty",c().recheckEmpty);empty.id="recheck-empty-message";if(emptyStatus.textContent!==c().recheckEmpty)emptyStatus.textContent=c().recheckEmpty;printButton.setAttribute("aria-describedby",empty.id);host.append(empty);return;}
    let number=1; host.append(renderCover(number++));
    if (state.mode === "workbook") {
      const conceptPages = renderConceptPages(number);
      host.append(...conceptPages);
      number += conceptPages.length;
    }
    const practice=renderPracticePages(number,items); practice.forEach(function(node){host.append(node);}); number+=practice.length;
    if(state.mode==="workbook"&&state.audience==="student") host.append(renderRecord(number++,items));
    if(state.standard)host.querySelectorAll(".book-page:not(.book-cover)").forEach(function(pageNode){const scope=pageNode.classList.contains("concept-page")?c().filteredConceptNote+" · "+state.standard:filteredScopeText();pageNode.prepend(el("p","standard-page-label",scope));});
    if (mockAttempt) {
      const target = document.getElementById("practice-" + mockPracticeId);
      if (target) target.append(mockReturnLink());
      else host.prepend(mockReturnLink());
    }
    void host.offsetHeight;const printHeading=host.querySelector(".book-page h2"),printFont=printHeading?getComputedStyle(printHeading).font:"",fontLoad=document.fonts&&document.fonts.load?document.fonts.load(printFont):Promise.resolve();Promise.resolve(fontLoad).then(function(){return document.fonts&&document.fonts.ready?document.fonts.ready:undefined;}).then(function(){if(currentRender!==renderRevision||printButton.dataset.empty==="true")return;printButton.dataset.readyPaper=state.paper;printButton.disabled=false;printButton.dataset.ready="true";});
  }
  function update(key, value) {
    if (key === "mode" && value === "recheck" && state.audience === "student" && !canUseRecheck(state.standard)) return;
    if (key === "mode") {
      state.selected.clear();
      state.recheckCorrect.clear();
      if (!progressKey || state.audience !== "student") state.correct.clear();
    }
    state[key] = value;
    if (state.audience === "student" && state.mode === "recheck" && !canUseRecheck(state.standard)) {
      state.mode = "workbook";
      lockedRecheckEntry = true;
    }
    render();
    if (document.getElementById("print-book").dataset.empty !== "true") document.getElementById("book-content").focus({ preventScroll: true });
  }
  document.querySelectorAll("[data-mode]").forEach(function(button){button.addEventListener("click",function(){update("mode",button.dataset.mode);});});
  document.getElementById("locale-select").addEventListener("change",function(event){update("locale",event.target.value);});
  document.getElementById("paper-select").addEventListener("change",function(event){update("paper",event.target.value);});
  document.getElementById("standard-filter").addEventListener("change",function(event){update("standard",event.target.value);});
  if (progressKey && state.audience === "student") {
    function refreshDeviceProgress() {
      const wasReady = canUseRecheck(state.standard);
      const changed = applyStoredProgress();
      const isReady = canUseRecheck(state.standard);
      if (!isReady && state.mode === "recheck") { state.mode = "workbook"; lockedRecheckEntry = true; render(); }
      else if (changed) render();
      else syncModeControls();
      if (!wasReady && isReady && state.standard) announceRecheckReady();
    }
    window.addEventListener("storage", function (event) {
      if (event.key === progressKey || event.key === completionKey || event.key === null) refreshDeviceProgress();
    });
    window.addEventListener("pageshow", refreshDeviceProgress);
  }
  document.getElementById("clear-local-progress").addEventListener("click", function () {
    if (!progressKey || !window.confirm(c().clearProgressConfirm)) return;
    state.correct.clear();
    state.recheckCorrect.clear();
    localChanges.clear();
    state.selected.clear();
    withProgressLock(function () {
      try { localStorage.removeItem(progressKey); localStorage.removeItem(completionKey); } catch (_error) {}
      if (state.mode === "recheck") state.mode = "workbook";
      lockedRecheckEntry = false;
      render();
      document.getElementById("workbook-status").textContent = c().progressCleared;
    });
  });
  document.getElementById("print-book").addEventListener("click",function(){window.print();});
  render();

  const conceptAnchor = /^#unit-concept-([1-9]\d*)$/.exec(location.hash);
  const isRenderedConceptAnchor = source.pack.conceptDelivery === "embedded" && state.mode === "workbook" &&
    (location.hash === "#unit-concepts" || Boolean(conceptAnchor && Number(conceptAnchor[1]) <= source.pack.conceptPages.length));
  if (isRenderedConceptAnchor || location.hash === "#unit-practice") {
    const anchorId = location.hash.slice(1);
    requestAnimationFrame(function () {
      const target = document.getElementById(anchorId);
      if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }
  if (mockPracticeId && location.hash === "#practice-" + mockPracticeId) {
    const target = document.getElementById("practice-" + mockPracticeId);
    if (target) requestAnimationFrame(function () {
      if (!target.isConnected) return;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }
  }
  boot().catch(function () { setToolbarLoading(true); showIssue("load", true); });
})();
