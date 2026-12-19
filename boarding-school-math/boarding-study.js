(function () {
  "use strict";
  const model = window.GFIELDStudyPlan;
  const language = window.GFIELDStudyLocale;
  const t = language.text;
  const library = window.GFIELDAMCOriginalPaperLibrary;
  const notebook = window.GFIELDStudyNotebook;
  const kangarooLibrary = window.GFIELDKangarooPaperLibrary;
  const scoreRange = window.GFIELDPaperScoreRange;
  const sasmoCatalog = window.GFIELDSASMOMockCatalog;
  const kmoExams = window.GFIELDKMO?.exams || [];
  const paperState = window.GFIELDPaperStudyState;
  const localRecords = window.GFIELDLocalLearningRecord;
  const competitionDiagnosticHistoryKey = localRecords ? localRecords.VERSION + ":competition-diagnostic-history-v1" : "";
  const competitionSeriesStorageKey = localRecords ? localRecords.VERSION + ":competition-first-attempts-v2" : "";
  const paperId = (program, year, form) => [program, year, form].join(":");
  let paperProgress;
  let paperStates = {};
  let completedPapers = new Set();
  let completedKangarooPapers = new Set();
  let completedSasmoForms = new Set();
  const $ = function (id) { return document.getElementById(id); };
  const catalog = new Map();
  const params = new URLSearchParams(location.search);
  const requestedRoadmapGrade = Number(params.get("grade"));
  const roadmapGrade = Number.isInteger(requestedRoadmapGrade) && requestedRoadmapGrade >= 3 && requestedRoadmapGrade <= 12 ? requestedRoadmapGrade : 7;
  const curriculumGrade = roadmapGrade === 6 ? 6 : 7;
  const programNames = { amc8: "AMC 8", amc10: "AMC 10", amc12: "AMC 12", aime: "AIME", kangaroo: "매쓰 캥거루", sasmo: "SASMO", kmo: "KMO" };
  const practiceGrades = { amc8: 7, amc10: 8, amc12: 10, aime: 8 };
  const units = {
    6: [["6.NS.A", "분수의 나눗셈"], ["6.NS.B", "소수와 계산"], ["6.NS.C", "음수와 좌표"], ["6.RP.A", "비와 비율"], ["6.EE.A", "문자와 식"], ["6.EE.B", "방정식과 부등식"], ["6.EE.C", "두 양의 관계"], ["6.G.A", "도형과 넓이"], ["6.SP.A", "자료 읽기"], ["6.SP.B", "자료 요약"]],
    7: [["7.NS.A", "유리수의 연산"], ["7.RP.A", "비례 관계"], ["7.SP.A", { ko:"표본과 모집단", en:"Samples and populations", "zh-Hans":"样本与总体" }], ["7.SP.B", { ko:"두 집단의 분포 비교", en:"Comparing two distributions", "zh-Hans":"比较两组数据的分布" }], ["7.SP.C", "확률과 결과의 목록"], ["7.SP.C.models", { ko:"확률 모델과 모의실험", en:"Probability models and simulation", "zh-Hans":"概率模型与模拟试验" }], ["7.EE.A", { ko:"7.EE.A 식과 상황 표현", en:"7.EE.A Expressions and contexts", "zh-Hans":"7.EE.A 代数式与情境" }], ["7.EE.B", { ko:"7.EE.B 방정식과 부등식", en:"7.EE.B Equations and inequalities", "zh-Hans":"7.EE.B 方程与不等式" }], ["7.G.A", { ko:"축척·삼각형·단면", en:"Scale, triangles and cross sections", "zh-Hans":"比例图、三角形与截面" }], ["7.G.B", { ko:"원·각·넓이와 부피", en:"Circles, angles, area and volume", "zh-Hans":"圆、角、面积与体积" }]]
  };
  const topics = [["algebra", "식과 대수"], ["number", "수와 정수론"], ["geometry", "기하"], ["counting", "경우의 수"]];
  function register(item) { catalog.set(item.id, item); }
  function kangarooIdentity(grade, year, form, edition) {
    return ["kangaroo", grade, year, form, edition || "us"].join(":");
  }
  function kangarooItemIdentity(item) {
    return kangarooIdentity(item.grade, item.year, item.form, item.edition);
  }
  function studyTitle(item) {
    if (item.kind === "curriculum" && item.title && typeof item.title === "object") return item.title[language.current()] || item.title.en || item.title.ko;
    if (item.program === "kmo") {
      const locale = language.current();
      return (locale === "ko" ? item.title : locale === "zh-Hans"
        ? `KMO · ${item.year} · 第 ${item.round} 轮` : `KMO · ${item.year} · Round ${item.round}`)
        + (item.formLabel ? ` · ${item.formLabel}` : "");
    }
    if (item.kind === "notebook-question") {
      const locale = language.current();
      const number = locale === "ko" ? item.number + "번" : locale === "en" ? "Question " + item.number : "第" + item.number + "题";
      return library.paperTitle(item.program, item.year, item.form, locale) + " · " + number;
    }
    if (item.workbook && item.program === "kangaroo" && item.gradeScope) {
      const locale = language.current();
      const node = window.GFIELDConceptPaths?.nodes?.find(candidate => candidate.cluster === item.id);
      const localizedTitle = node?.title?.[locale];
      return typeof localizedTitle === "string" && localizedTitle.trim() ? localizedTitle : item.title;
    }
    return library.seasonalForm(item.program, item.year, item.form)
      ? library.paperTitle(item.program, item.year, item.form, language.current()) : item.title;
  }
  Object.entries(units).forEach(function (entry) {
    entry[1].forEach(function (unit) {
      register({ id: unit[0], kind: "curriculum", grade: Number(entry[0]), title: unit[1], label: "교과 · Grade " + entry[0], description: "개념과 단원 연습", href: "./unit-workbook.html?cluster=" + unit[0] + "&mode=workbook&audience=student&locale=ko&paper=A4" });
    });
  });
  [["prealgebra", "Pre-Algebra"], ["algebra1", "Algebra 1"], ["algebra2", "Algebra 2"], ["geometry", "Geometry"], ["precalculus", "Precalculus"]].forEach(function (course) {
    const id = model.canonicalCourseId(course[0]);
    const courseSource = window.GFIELDUSStudyCatalog?.find(entry => entry.id === id);
    register({ id: course[0], kind: "curriculum", grade: "course", title: course[1], course: courseSource, label: "교과 · 과정별", description: "지필드 개념 수업과 단원 연습", href: "./" + course[0] + "-workbook.html?edition=student&view=practice" });
  });
  Object.keys(practiceGrades).forEach(function (program) {
    const archive = library.archiveFor(program);
    register({ id: program, kind: "contest", program: program, title: programNames[program] + " 기출", label: "경시 기출", description: "연도와 회차 고르기", href: "./competition-paper-review.html?grade=" + practiceGrades[program] + "&program=" + program });
    archive.years.forEach(function (year) {
      library.formsFor(program, year).forEach(function (form) {
        register({ id: [program, year, form].filter(Boolean).join("-"), kind: "contest", program: program, year: year, form: form, title: programNames[program] + " · " + year + (form ? " " + form : ""), label: "경시 기출", description: "원본 시험지 · 답 입력 · 결과와 풀이", href: "./competition-paper-review.html?grade=" + practiceGrades[program] + "&program=" + program + "&year=" + year + "&form=" + form });
      });
    });
    const programTopics = topics.map(function (topic) {
      return topic[0] === "counting" && program === "amc8" ? ["counting", "경우의 수와 확률"] : topic;
    });
    if (program === "amc10") programTopics.push(["probability", "확률"]);
    if (program === "amc12") programTopics.push(["functions", "함수와 삼각함수"]);
    programTopics.forEach(function (topic) {
      register({ id: program + "-" + topic[0], kind: "topic", program: program, title: topic[1], label: programNames[program] + " · 주제 연습", description: "지필드 문제로 개념과 풀이 연습", href: "./" + (program === "amc8" ? "amc8-topic" : program) + "-practice.html?grade=" + practiceGrades[program] + "&domains=" + topic[0] });
    });
  });
  [
    ["contest-remainders", "나머지와 합동식"], ["contest-counting", "곱의 법칙과 순열·조합"],
    ["contest-geometric-probability", "넓이로 구하는 확률"], ["contest-extrema", "상한·하한과 최댓값·최솟값"],
    ["contest-floor-ceiling", "바닥 함수와 천장 함수"], ["contest-recursive-probability", "반복 시행과 확률의 점화식"],
    ["contest-trig-identities", "삼각함수의 항등식과 덧셈정리"], ["contest-triangle-rules", "사인법칙과 코사인법칙"],
    ["contest-place-value", "자릿값과 진법"], ["contest-prime-factors", "소수·약수와 팩토리얼"],
    ["contest-solid-measurement", "입체도형의 부피와 구의 단면"], ["contest-polyhedron", "전개도와 오일러의 다면체 공식"],
    ["contest-figure-transformations", "평행이동·회전·대칭이동"], ["contest-triangle-angles", "삼각형의 내각·외각과 이등변삼각형"],
    ["contest-pairing", "짝을 지어 계산하고 경우 세기"],
    ["contest-recurrence", "점화식으로 수열과 경로 구하기"],
    ["contest-multisets", "같은 것이 있는 순열과 중복조합"],
    ["contest-overlapping-counts", "포함배제와 두 가지 방법으로 세기"],
    ["contest-circle-power", "원의 방멱과 근축"],
    ["contest-triangle-centres", "삼각형의 내접원과 넓이"],
    ["contest-conditional-expectation", "조건부확률과 기댓값"],
    ["contest-vector-geometry", "벡터의 합과 내적으로 길이 구하기"],
    ["contest-perfect-powers", "완전제곱수·완전세제곱수와 제곱근"],
    ["contest-reading-graph-ranges", "그래프의 구간과 누적값"],
    ["contest-partial-fractions", "부분분수와 소거되는 합"],
    ["contest-symmetry-strategy", "대칭 전략과 바둑판 색칠"],
    ["contest-reversing-changes", "조건에 맞게 거꾸로 계산하기"],
    ["contest-rotation-colouring", "회전해서 같은 색칠 세기"],
    ["contest-nim-games", "님 게임과 이기는 자리"],
    ["contest-spatial-views", "입체도형을 보는 방향과 회전", "sasmo"],
    ["contest-grid-boundaries", "도형의 둘레와 격자에서 도형 세기", "sasmo"],
    ["contest-clue-tables", "조건표로 후보 좁히기", "sasmo"],
    ["contest-decimal-digits", "자릿수와 배수 판별", "sasmo"],
    ["contest-fraction-inversion", "가분수의 정수 부분과 역수", "sasmo"],
    ["contest-clock-relative-motion", "시곗바늘의 각도와 반복 간격", "sasmo"],
    ["contest-checking-rules", "조건의 참·거짓과 규칙 확인", "sasmo"],
    ["contest-digit-occurrences", "특정 숫자가 나타나는 횟수", "sasmo"],
    ["contest-nested-fraction-bounds", "역수를 포함한 분수의 크기", "sasmo"],
    ["contest-common-perimeters", "직사각형의 넓이와 공통 둘레", "sasmo"],
    ["contest-cycle-paths", "교환 규칙과 방향이 있는 경로", "sasmo"],
    ["contest-alternating-row-numbering", "방향이 번갈아 바뀌는 행의 번호", "sasmo", 6],
    ["contest-decimal-rounding-boundaries", "반올림하기 전 수의 범위", "sasmo", 6],
    ["contest-exposed-cube-faces", "겉으로 드러난 면과 층별 세기", "sasmo", 6],
    ["contest-balance-weight-differences", "양팔저울로 잴 수 있는 무게", "sasmo", 6],
    ["contest-primary-sum-difference", "합과 차로 두 수 구하기", "kangaroo", null, [3, 4]],
    ["contest-primary-unit-squares", "한 칸씩 세어 넓이 구하기", "kangaroo", null, [3, 4]],
    ["contest-primary-grid-paths", "격자에서 길 따라가기", "kangaroo", null, [3, 4]],
    ["contest-primary-turn-reflect", "도형을 돌리고 뒤집기", "kangaroo", null, [3, 4]],
    ["contest-primary-place-value", "자릿값과 받아올림", "kangaroo", null, [3, 4]],
    ["contest-primary-perimeter", "단위 길이로 둘레 구하기", "kangaroo", null, [3, 4]],
    ["contest-primary-cube-layers", "쌓기나무를 층별로 세기", "kangaroo", null, [3, 4]],
    ["contest-primary-equal-groups", "같은 크기의 묶음으로 나누기", "kangaroo", null, [3, 4]],
    ["contest-primary-part-whole", "전체와 부분의 합", "kangaroo", null, [3, 4]],
    ["contest-triangle-inequality", "삼각형의 세 변과 둘레", "kangaroo", null, [7, 8, 9, 10, 11, 12]],
    ["contest-organised-casework", "조건을 기준으로 경우 나누기", "kangaroo", null, [5, 6, 7, 8, 9, 10, 11, 12]]
  ].forEach(function ([id, title, program, grade, gradeScope]) {
    register({ id, title, program, ...(Number.isInteger(grade) ? { grade: grade } : {}), ...(Array.isArray(gradeScope) ? { gradeScope: Object.freeze(gradeScope.slice()) } : {}), kind: "topic", workbook: true, label: "경시 개념 교재", description: "개념과 단원 연습", href: "./unit-workbook.html?cluster=" + id + "&mode=workbook&audience=student" });
  });
  (sasmoCatalog?.availableFor("G6") || []).forEach(function (form) {
    register({ id: "sasmo-g6-" + form.year, kind: "contest", program: "sasmo", formId: form.formId, year: form.year,
      title: "SASMO · " + form.year + " · 6학년", label: "SASMO 원본 시험지", description: "원본 시험지 · 답 입력 · 결과와 풀이",
      href: "./sasmo-real-paper.html?year=" + form.year });
  });
  kmoExams.forEach((exam) => exam.forms.forEach((form) => {
    const id = ["kmo", exam.year, exam.round, form.id].join("-");
    register({ id, kind: "contest", program: "kmo", year: exam.year, round: exam.round,
      scoreKey: window.GFIELDKMO.attemptKey(exam.round, exam.year, form.id),
      formLabel: form.id === "ga" ? "A" : form.id === "na" ? "B" : "", label: "KMO", title: `KMO · ${exam.year} · ${exam.round}차`,
      href: `./kmo.html?year=${exam.year}&round=${exam.round}&form=${form.id}` });
  }));
  const kmoYears = [...new Set(kmoExams.filter((exam) => exam.forms.length).map((exam) => exam.year))];

  if (kangarooLibrary?.paperFor) {
    for (let schoolGrade = 3; schoolGrade <= 12; schoolGrade += 1) {
      kangarooLibrary.years.forEach(function (year) {
        const paper = kangarooLibrary.paperFor(schoolGrade, year);
        if (!paper) return;
        const edition = paper.officialKey ? paper.printPublisher : "";
        const band = kangarooLibrary.bandFor(schoolGrade);
        register({ id: "kangaroo-" + schoolGrade + "-" + year + (edition ? "-" + edition : ""), kind: "contest", program: "kangaroo",
          grade: schoolGrade, year: year, form: paper.form, edition: edition,
          title: "매쓰 캥거루 · " + year + " · " + schoolGrade + "학년", label: band + "–" + (band + 1) + "학년 시험지",
          description: "원본 시험지 · 답 입력 · 결과와 풀이",
          href: "./competition-paper-review.html?program=kangaroo&grade=" + schoolGrade + "&year=" + year });
      });
    }
  }
  register({ id: "kangaroo", kind: "contest", program: "kangaroo", title: "매쓰 캥거루 · 지필드 연습", label: "지필드 연습", description: "자체 문제로 유형 연습", href: "./competition-practice.html?program=kangaroo" });

  const notebookQuestionId = (program, year, form, number) => ["notebook-question", program, year, form || "-", number].join(":");
  const notebookPapers = [];
  const studyManifest = window.GFIELDAMCStudyPapers;
  (studyManifest?.papers || []).forEach(function (source) {
    const program = source?.program;
    if (!source || source.available !== true || !["amc8", "amc10", "amc12", "aime"].includes(program)) return;
    const year = source.year;
    const form = source.form;
    const canonicalForms = program === "amc8" ? [""] : program === "aime" ? ["I", "II"] : ["A", "B", "C", "D"];
    if (typeof year !== "number" || !Number.isInteger(year) || typeof form !== "string" || !canonicalForms.includes(form)
        || !library.formsFor(program, year).includes(form)) return;
    const paper = studyManifest.paperFor(program, year, form);
    const format = library.formatFor(program, year, form);
    const expectedCount = program === "aime" ? 15 : 25;
    if (paper !== source || paper.sourceUrl !== library.archiveRoute(program, year, form)
        || !Number.isInteger(format?.itemCount) || format.itemCount !== expectedCount) return;
    notebookPapers.push({ program: program, year: year, form: form });
    for (let number = 1; number <= format.itemCount; number += 1) {
      if (Object.hasOwn(format.scoreAdjustment?.pointsByQuestion || {}, number)) continue;
      const id = notebookQuestionId(program, year, form, number);
      const query = new URLSearchParams({ board: "review", program: program, year: String(year), form: form,
        number: String(number), explain: "1", grade: String(roadmapGrade) });
      const item = { id: id, kind: "notebook-question", program: program, year: year, form: form, number: number,
        practiceVersion: studyManifest.practiceVersionFor(program, year, form, number),
        label: "오답노트", href: "./prototypes/study-desk.html?" + query.toString() };
      register(item);
    }
  });
  function savedNotebookQuestions() {
    return (notebook?.savedQuestions?.(notebookPapers) || []).filter(function (entry) {
      if (!Number.isSafeInteger(entry.addedAt) || entry.addedAt <= 0) return false;
      return catalog.has(notebookQuestionId(entry.program, entry.year, entry.form, entry.number));
    }).sort(function (a, b) { return b.addedAt - a.addedAt; });
  }

  let plan;
  let storageAvailable = true;
  try {
    plan = model.load(localStorage, catalog);
    paperProgress = paperState?.create(localStorage, library, window.GFIELDAMCOriginalAnswerKeyReference);
  }
  catch (_error) {
    plan = model.clean(null, catalog);
    storageAvailable = false;
    $("study-status").textContent = t("저장한 목록을 읽을 수 없어요. 브라우저 저장 설정을 확인한 뒤 새로고침해 주세요.");
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = t(text);
    if (className) node.className = className;
    return node;
  }
  function button(text, action, className) {
    const node = element("button", text, "study-button " + (className || ""));
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  }
  function link(text, href, primary) {
    const node = element("a", text, "study-link" + (primary ? " study-primary" : ""));
    if (href.startsWith("#")) node.href = href;
    else {
      const url = new URL(href, location.href);
      url.searchParams.set("locale", language.current());
      node.href = url.href;
    }
    return node;
  }
  function save(change, message, focusId) {
    if (!storageAvailable) return false;
    try { plan = model.update(localStorage, catalog, change); }
    catch (_error) {
      $("study-status").textContent = t("목록을 저장하지 못했어요. 브라우저 저장 공간과 설정을 확인해 주세요.");
      return false;
    }
    render();
    $("study-status").textContent = t(message);
    if (focusId) {
      const target = document.getElementById(focusId);
      if (target) target.focus();
    }
    return true;
  }
  function add(id) {
    const item = catalog.get(id);
    const message = item.kind === "notebook-question" ? "문항을 내 공부에 담았어요." : studyTitle(item) + "을 내 공부에 담았어요.";
    save(function (state) {
      if (!state.items.includes(id)) state.items.push(id);
    }, message, "study-add-" + id);
  }
  function courseProgress(item) {
    if (!item.course) return null;
    try { return model.readCourseProgress(localStorage, item.course.id, item.course.units); }
    catch (_error) { return null; }
  }
  function openLink(item, text, primary, progress = courseProgress(item)) {
    let href = item.href + "&study=1&studyGrade=" + roadmapGrade;
    if (progress?.completedCount && progress.firstUnfinished) href += "#" + progress.firstUnfinished;
    const node = link(text, href, primary);
    node.addEventListener("click", function () {
      // Opening a resource records a visit, never a completion or a diagnostic result.
      save(function (state) { state.opened[item.id] = Date.now(); }, "");
    });
    return node;
  }
  function studyState(item, progress) {
    if (progress?.complete) return "complete";
    if (progress?.completedCount) return "started";
    if (item.program === "kmo") {
      try {
        const summary = JSON.parse(localStorage.getItem(item.scoreKey + ":result") || "null");
        const record = JSON.parse(localStorage.getItem(item.scoreKey) || "null");
        if (summary?.complete && record && JSON.stringify(summary.record) === JSON.stringify(record)) return "complete";
      } catch (_error) { /* The saved list can still show visits. */ }
    }
    if (item.kind === "notebook-question") {
      if (notebook?.practiced(item, item.number, item.practiceVersion)) return "complete";
      return plan.opened[item.id] ? "started" : "new";
    }
    if ((item.kind === "curriculum" && Number.isInteger(item.grade)) || item.workbook) {
      try {
        if (localStorage.getItem(model.workbookCompletionKey(item.id)) === "complete-v1") return "complete";
      } catch (_error) { /* The saved list can still show visits. */ }
    }
    if (item.program === "sasmo") {
      return completedSasmoForms.has(item.formId) ? "complete" : plan.opened[item.id] ? "started" : "new";
    }
    if (item.program === "kangaroo" && item.year) {
      return completedKangarooPapers.has(kangarooItemIdentity(item)) ? "complete" : plan.opened[item.id] ? "started" : "new";
    }
    if (item.year) {
      const id = paperId(item.program, item.year, item.form);
      if (paperStates[id] === "complete" || completedPapers.has(id)) return "complete";
      if (paperStates[id] === "started") return "started";
    }
    return plan.opened[item.id] ? "started" : "new";
  }
  function decorateStudy(container, item, label, status, progress) {
    container.dataset.studyState = status;
    if (status === "new") return;
    if (progress?.completedCount && !progress.complete) {
      const locale = language.current();
      const count = locale === "en" ? progress.completedCount + " of " + progress.total + " lessons complete"
        : locale === "zh-Hans" ? "已完成" + progress.completedCount + "课，共" + progress.total + "课"
          : progress.completedCount + "/" + progress.total + "차시 완료";
      label.after(element("span", count, "study-progress-badge"));
      return;
    }
    const badgeLabel = status === "started" ? "열어 봄"
      : item.kind === "notebook-question" ? "유사문제 완료" : item.year ? "시험 완료" : "워크북 완료";
    const badge = element("span", badgeLabel, "study-progress-badge");
    label.after(badge);
  }
  function renderCurrent() {
    const target = $("study-current");
    target.replaceChildren();
    const currentId = plan.items.includes(plan.active) ? plan.active : plan.items[0];
    const item = catalog.get(currentId);
    target.hidden = !item;
    $("study-jump-add").hidden = !item;
    if (!item) return;
    const scene = element("article", "", "study-scene");
    const label = element("span", item.label, "study-item-kind");
    const progress = courseProgress(item);
    const status = studyState(item, progress);
    const prompt = status === "complete" ? "다시 공부하기" : status === "started" ? "이어서 공부하기" : "공부 시작하기";
    const title = element("h2", studyTitle(item));
    title.id = "study-current-title";
    title.tabIndex = -1;
    scene.append(label, title);
    if (item.description) scene.append(element("p", item.description));
    const primary = openLink(item, prompt, true, progress);
    primary.id = "study-current-open";
    scene.append(primary);
    decorateStudy(scene, item, label, status, progress);
    const mockRoutes = {
      "7.NS.A": { page: "grade7-ns-a-mock-exam.html", title: "단원 모의고사 풀기" },
      "7.RP.A": { page: "grade7-rp-a-mock-exam.html", title: "단원 모의고사 풀기" },
      "7.SP.C": { page: "grade7-sp-c-mock-exam.html", title: "단원 모의고사 풀기" },
      "7.EE.A": { page: "grade7-ee-a-mock-exam.html", title: { ko: "식과 상황 표현 모의고사 풀기", en: "Take the Expressions and Contexts mock exam", "zh-Hans": "参加代数式与情境模拟测验" } },
      "7.EE.B": { page: "grade7-ee-b-mock-exam.html", title: { ko: "방정식과 부등식 모의고사 풀기", en: "Take the Equations and Inequalities mock exam", "zh-Hans": "参加方程与不等式模拟测验" } },
      "7.G.A": { page: "grade7-g-a-mock-exam.html", title: { ko: "축척·삼각형·단면 모의고사 풀기", en: "Take the Scale, Triangles and Cross Sections mock exam", "zh-Hans": "参加比例图、三角形与截面模拟测验" } },
      "7.G.B": { page: "grade7-g-b-mock-exam.html", title: { ko: "원·각·넓이와 부피 모의고사 풀기", en: "Take the Circles, Angles, Area and Volume mock exam", "zh-Hans": "参加圆、角、面积与体积模拟测验" } },
      "7.SP.A": { page: "grade7-sp-a-mock-exam.html", title: { ko: "표본과 모집단 모의고사 풀기", en: "Take the Samples and Populations mock exam", "zh-Hans": "参加样本与总体模拟测验" } },
      "7.SP.B": { page: "grade7-sp-b-mock-exam.html", title: { ko: "두 집단의 분포 비교 모의고사 풀기", en: "Take the Comparing Two Distributions mock exam", "zh-Hans": "参加比较两组数据分布模拟测验" } },
      "7.SP.C.models": { page: "grade7-sp-c-models-mock-exam.html", title: { ko: "확률 모형과 모의실험 모의고사 풀기", en: "Take the Probability Models and Simulation mock exam", "zh-Hans": "参加概率模型与模拟试验模拟测验" } }
    };
    if (mockRoutes[item.id]) {
      const exam = mockRoutes[item.id];
      const actions = element("div", "", "study-actions");
      const locale = language.current();
      const title = typeof exam.title === "string" ? t(exam.title) : exam.title[locale] || exam.title.en;
      let pointer = null;
      try { pointer = window.GFIELDGrade7MockReviewSession?.readAttemptPointer?.(window.sessionStorage, item.id) || null; }
      catch (_error) { pointer = null; }
      const activeAttempt = pointer && pointer.stage === "active";
      const submittedAttempt = pointer && pointer.stage === "submitted";
      const actionTitle = activeAttempt ? "모의고사 이어서 풀기" : submittedAttempt ? "모의고사 결과 보기" : title;
      const query = new URLSearchParams({ study: "1", studyGrade: String(roadmapGrade) });
      if (pointer) query.set("mockAttempt", pointer.id);
      actions.append(link(actionTitle, "./" + exam.page + "?" + query.toString()));
      scene.append(actions);
    }
    target.append(scene);
    const stops = element("ol", "", "study-stops");
    const last = Object.entries(plan.opened).filter(function (entry) { return entry[0] !== item.id; }).sort(function (a, b) { return b[1] - a[1]; })[0];
    const currentIndex = plan.items.indexOf(currentId);
    const next = catalog.get(plan.items[currentIndex + 1]);
    [["열어 본 공부", last ? studyTitle(catalog.get(last[0])) : "아직 없어요"], ["지금 고른 공부", studyTitle(item)]].forEach(function (entry) {
      const stop = element("li", entry[0]);
      stop.append(element("strong", entry[1]));
      stops.append(stop);
    });
    const nextStop = element("li", "다음 공부");
    const completedCurrentNotebook = item.kind === "notebook-question" && status === "complete";
    let nextItem = next;
    if (completedCurrentNotebook) {
      nextItem = plan.items.slice(currentIndex + 1).map(id => catalog.get(id))
        .find(candidate => studyState(candidate, courseProgress(candidate)) !== "complete") || next;
    }
    if (nextItem) {
      const nextId = nextItem.id;
      const nextTitle = studyTitle(nextItem);
      const nextButton = button(nextTitle, function () {
        save(function (state) { state.active = nextId; }, "", "study-current-title");
      }, "study-next-title");
      nextButton.id = "study-next-item";
      nextButton.setAttribute("aria-label", t("다음 공부") + " · " + nextTitle);
      nextStop.append(nextButton);
    } else nextStop.append(element("strong", "공부를 더 담아 보세요"));
    stops.append(nextStop);
    target.append(stops);
  }
  function renderQueue() {
    const queue = $("study-queue");
    queue.replaceChildren();
    $("study-queue-panel").hidden = !plan.items.length;
    plan.items.forEach(function (id, index) {
      const item = catalog.get(id);
      const row = element("li");
      const label = element("span", item.label, "study-item-kind");
      row.append(label);
      const progress = courseProgress(item);
      decorateStudy(row, item, label, studyState(item, progress), progress);
      const title = studyTitle(item);
      const choose = button(title, function () { save(function (state) { state.active = id; }, title + "을 골랐어요.", choose.id); }, "study-item-title");
      choose.id = "study-item-" + id;
      if (id === (plan.active || plan.items[0])) choose.setAttribute("aria-current", "true");
      row.append(choose);
      const controls = element("div", "", "study-controls");
      const up = button("위로", function () {
        save(function (state) { model.move(state, id, -1); state.active = ""; }, title + "을 위로 옮겼어요.", choose.id);
      });
      up.setAttribute("aria-label", t(title + " 위로 옮기기"));
      up.disabled = index === 0 || !storageAvailable;
      const down = button("아래로", function () {
        save(function (state) { model.move(state, id, 1); state.active = ""; }, title + "을 아래로 옮겼어요.", choose.id);
      });
      down.setAttribute("aria-label", t(title + " 아래로 옮기기"));
      down.disabled = index === plan.items.length - 1 || !storageAvailable;
      const first = button("먼저 하기", function () {
        save(function (state) {
          state.active = "";
          state.items = [id].concat(state.items.filter(function (value) { return value !== id; }));
        }, title + "부터 공부해요.", choose.id);
      });
      first.disabled = index === 0 || !storageAvailable;
      const remove = button("빼기", function () {
        const nextFocus = plan.items[index + 1] || plan.items[index - 1];
        save(function (state) { state.items = state.items.filter(function (value) { return value !== id; }); }, title + "을 목록에서 뺐어요.", nextFocus ? "study-item-" + nextFocus : "study-filter-kind-" + filters.kind);
      });
      remove.setAttribute("aria-label", t(title + " 목록에서 빼기"));
      remove.disabled = !storageAvailable;
      controls.append(up, down, first, remove);
      row.append(controls);
      queue.append(row);
    });
    const history = $("study-history");
    history.replaceChildren();
    Object.entries(plan.opened).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 20).forEach(function (entry) {
      const row = element("li");
      const item = catalog.get(entry[0]);
      row.append(openLink(item, studyTitle(item)));
      history.append(row);
    });
    $("study-recent").hidden = !history.children.length;
  }
  function renderCatalog() {
    const { kind, grade, program, year, form } = filters;
    const target = $("study-catalog");
    const notebookSelected = kind === "notebook-question";
    const archive = library.archiveFor(program);
    const shortYears = program === "kangaroo"
      ? (kangarooLibrary?.years || []).filter(value => kangarooLibrary.paperFor(Number(filters.kangarooGrade), value))
      : program === "sasmo" ? (sasmoCatalog?.availableFor("G6") || []).map(entry => entry.year) : program === "kmo" ? kmoYears : null;
    $("study-grade-field").hidden = kind !== "curriculum";
    if (kind === "contest" && program === "kangaroo") $("study-grade-field").hidden = false;
    $("study-program-field").hidden = kind === "curriculum" || notebookSelected;
    $("study-year-field").hidden = kind !== "contest" || (!archive && !shortYears);
    $("study-form-field").hidden = kind !== "contest" || !archive || !year || !form;
    const items = notebookSelected ? savedNotebookQuestions().map(function (entry) {
      return catalog.get(notebookQuestionId(entry.program, entry.year, entry.form, entry.number));
    }) : Array.from(catalog.values()).filter(function (item) {
      if (kind === "curriculum") return item.kind === kind && String(item.grade) === grade;
      if (item.kind !== kind) return false;
      if (kind === "topic" && item.workbook && !item.program) return Boolean(archive);
      if (item.program !== program) return false;
      if (kind === "topic") return !Array.isArray(item.gradeScope) || item.gradeScope.includes(roadmapGrade);
      if (program === "kangaroo") return item.id === "kangaroo" || item.grade === Number(filters.kangarooGrade) && (!year || item.year === Number(year));
      if (program === "sasmo" || program === "kmo") return !year || item.year === Number(year);
      return year ? item.year === Number(year) && item.form === form : !item.year;
    });
    target.replaceChildren();
    items.forEach(function (item) {
      const row = element("li");
      const copy = element("div", "", "study-resource-name");
      if (item.kind === "curriculum" && typeof item.grade === "number") copy.append(element("small", item.id));
      const titleLink = openLink(item, studyTitle(item));
      titleLink.className = "study-resource-link";
      titleLink.id = "study-resource-" + item.id;
      copy.append(titleLink);
      if (notebookSelected && studyState(item) === "complete") decorateStudy(copy, item, titleLink, "complete");
      if (item.kind === "contest" && item.description) copy.append(element("p", item.description, "study-muted"));
      const actions = element("div", "", "study-actions");
      const inPlan = plan.items.includes(item.id);
      const addButton = button(inPlan ? "담았어요 · 목록 보기" : "내 공부에 담기", function () {
        if (!inPlan) { add(item.id); return; }
        location.hash = "#my-study";
        showView();
        $("study-item-" + item.id).focus();
      });
      addButton.id = "study-add-" + item.id;
      addButton.classList.toggle("is-added", inPlan);
      addButton.disabled = !storageAvailable;
      addButton.setAttribute("aria-labelledby", addButton.id + " " + titleLink.id);
      actions.append(addButton);
      row.append(copy, actions);
      target.append(row);
    });
    if (!items.length) {
      if (notebookSelected) {
        target.append(element("li", "저장한 문항이 없어요. 기출 문항을 오답노트에 담으면 여기에 보여요.", "study-muted"));
        return;
      }
      const empty = element("li", program === "sasmo" ? "SASMO 주제별 자료를 준비하고 있어요." : "이 대회의 주제별 자료를 준비하고 있어요.", "study-muted");
      if (program !== "sasmo" && program !== "kmo") empty.append(openLink(catalog.get("kangaroo"), "매쓰 캥거루 연습 열기"));
      target.append(empty);
    }
  }
  function refreshNotebookCatalog() {
    const focusedId = document.activeElement?.id || "";
    drawKinds(location.hash === "#study-contests");
    renderCatalog();
    const target = focusedId && $(focusedId) || focusedId && $("study-filter-kind-" + filters.kind);
    if (target) target.focus({ preventScroll: true });
  }
  const filters = {
    kind: programNames[params.get("program")] ? "contest" : "curriculum",
    grade: String(curriculumGrade), kangarooGrade: String(roadmapGrade), program: programNames[params.get("program")] ? params.get("program") : "amc8",
    year: "", form: ""
  };
  function radio(name, value, label, selectedValue = filters[name]) {
    const wrap = element("label");
    const input = element("input");
    input.type = "radio";
    input.name = "study-filter-" + name;
    input.id = input.name + "-" + value;
    input.value = value;
    input.checked = value === selectedValue;
    wrap.append(input, element("span", label));
    return wrap;
  }
  function setOptions(name, entries, selectedValue = filters[name]) {
    $("study-" + name).replaceChildren(...entries.map(([value, label]) => radio(name, value, label, selectedValue)));
  }
  function drawGrades() {
    const kangaroo = filters.kind === "contest" && filters.program === "kangaroo";
    $("study-grade-field").hidden = filters.kind !== "curriculum" && !kangaroo;
    if (kangaroo) setOptions("grade", Array.from({ length: 10 }, function (_value, index) {
      const value = String(index + 3);
      return [value, "Grade " + value];
    }), filters.kangarooGrade);
    else setOptions("grade", [["6", "Grade 6"], ["7", "Grade 7"], ["course", "과목별 교재"]], filters.grade);
  }
  function drawForms() {
    const forms = filters.year ? library.formsFor(filters.program, Number(filters.year)) : [];
    if (!forms.includes(filters.form)) filters.form = forms[0] || "";
    setOptions("form", forms.filter(Boolean).map(value => [
      value, library.seasonalForm(filters.program, filters.year, value)
        ? library.formLabel(filters.program, filters.year, value, language.current()) : value
    ]));
  }
  function drawYears() {
    const holder = $("study-year");
    const wasOpen = holder.querySelector("details[open]");
    const archive = library.archiveFor(filters.program);
    const years = filters.program === "kangaroo"
      ? (kangarooLibrary?.years || []).filter(value => kangarooLibrary.paperFor(Number(filters.kangarooGrade), value))
      : filters.program === "sasmo" ? (sasmoCatalog?.availableFor("G6") || []).map(entry => entry.year) : filters.program === "kmo" ? kmoYears : archive?.years;
    holder.replaceChildren();
    if (!years) return;
    holder.append(radio("year", "", "회차 목록"));
    const older = element("details", "", "study-earlier-years");
    older.append(element("summary", "이전 연도"));
    const group = element("div", "", "study-options");
    years.forEach(function (year, index) {
      const value = String(year);
      const choice = radio("year", value, value);
      if (index < 8) holder.append(choice);
      else group.append(choice);
    });
    if (group.childElementCount) {
      older.open = Boolean(wasOpen) || Boolean(group.querySelector("input:checked"));
      older.append(group);
      holder.append(older);
    }
  }
  function drawKinds(contests) {
    const kinds = [["contest", "경시 기출"], ["topic", "경시 주제"]];
    if (!contests) kinds.unshift(["curriculum", "교과 단원"]);
    if (!contests && (filters.kind === "notebook-question" || savedNotebookQuestions().length)) kinds.push(["notebook-question", "오답노트"]);
    setOptions("kind", kinds);
  }
  function drawFilters() {
    drawKinds(location.hash === "#study-contests");
    drawGrades();
    setOptions("program", Object.entries(programNames));
    drawYears();
    drawForms();
  }
  function render() {
    paperStates = paperProgress ? paperProgress.snapshot() : {};
    const history = localRecords?.storage.loadCompetitionDiagnosticHistory() || [];
    completedPapers = new Set(history
      .filter(record => record.paper && record.summary.unmarked === 0 && record.summary.attempted > 0)
      .map(record => paperId(record.programId, record.paper.year, record.paper.form)));
    completedKangarooPapers = new Set();
    history.forEach(function (record) {
      if (record.programId !== "kangaroo") return;
      const paper = scoreRange?.attemptFromDiagnostic(record, library, kangarooLibrary);
      if (paper) completedKangarooPapers.add(kangarooIdentity(paper.grade, paper.year, paper.form, paper.edition));
    });
    completedSasmoForms = new Set(sasmoCatalog && localRecords?.storage.getComparableCompetitionSeries
      ? localRecords.storage.getComparableCompetitionSeries(sasmoCatalog, "G6").map(entry => entry.formId) : []);
    renderCurrent(); renderQueue(); renderCatalog();
    if (window.GFIELDConceptPathView) window.GFIELDConceptPathView.render({
      item: catalog.get(plan.items.includes(plan.active) ? plan.active : plan.items[0]),
      plan: plan, catalog: catalog, storage: storageAvailable ? localStorage : null, storageAvailable: storageAvailable, add: add
    });
  }

  const main = $("main");
  const curriculumSections = Array.from(main.children).filter(function (node) {
    return node.id !== "my-study" && node.id !== "study-contests";
  });
  const picker = $("study-add");
  const compact = matchMedia("(max-width: 760px)");
  function placeQueue() {
    const panel = $("study-queue-panel");
    const parent = compact.matches ? $("study-mobile-queue") : document.querySelector(".study-side");
    if (panel.parentElement === parent) return;
    const focused = panel.contains(document.activeElement) ? document.activeElement : null;
    parent.prepend(panel);
    if (focused) focused.focus({ preventScroll: true });
  }
  compact.addEventListener("change", placeQueue);
  placeQueue();
  function showView() {
    const hash = location.hash;
    const home = !hash || ["#my-study", "#study-add"].includes(hash);
    const contests = hash === "#study-contests";
    $("my-study").hidden = !home;
    $("study-contests").hidden = !contests;
    curriculumSections.forEach(function (node) {
      node.toggleAttribute("data-study-hidden", home || contests);

    });
    const parent = $(contests ? "study-contest-picker" : "study-home-picker");
    if (picker.parentElement !== parent) parent.append(picker);
    const status = $("study-status");
    if (contests && status.parentElement !== parent) picker.before(status);
    if (!contests && status.parentElement !== $("my-study")) document.querySelector(".study-layout").before(status);
    if (contests && !["contest", "topic"].includes(filters.kind)) filters.kind = "contest";
    drawKinds(contests);
    drawGrades();
    renderCatalog();
    document.querySelectorAll("[data-study-view]").forEach(function (node) {
      const active = node.dataset.studyView === (home ? "home" : contests ? "contests" : "curriculum");
      if (active) node.setAttribute("aria-current", "page");
      else node.removeAttribute("aria-current");
    });
  }
  picker.addEventListener("change", function (event) {
    const input = event.target;
    if (!input.matches('input[type="radio"]')) return;
    const name = input.name.slice("study-filter-".length);
    if (name === "grade" && filters.kind === "contest" && filters.program === "kangaroo") filters.kangarooGrade = input.value;
    else filters[name] = input.value;
    if (name === "kind" && filters.kind !== "notebook-question") drawGrades();
    if (name === "program") {
      filters.year = "";
      filters.form = "";
      drawGrades();
      drawYears();
    }
    if (name === "grade" && filters.kind === "contest" && filters.program === "kangaroo") drawYears();
    if (name === "program" || name === "year") drawForms();
    renderCatalog();
  });
  window.addEventListener("hashchange", showView);
  window.addEventListener("gfield-study-locale", function () {
    drawFilters();
    $("study-status").textContent = "";
    render();
    showView();
  });
  function refreshNotebookPractice(event) {
    const queued = plan.items.map(id => catalog.get(id)).filter(item => item.kind === "notebook-question");
    const listed = filters.kind === "notebook-question" ? savedNotebookQuestions() : [];
    const affectsQueue = queued.some(paper => notebook?.isPracticeChange(paper, event));
    const affectsCatalog = listed.some(paper => notebook?.isPracticeChange(paper, event));
    if (!affectsQueue && !affectsCatalog) return false;
    const focusedId = document.activeElement?.id;
    if (affectsQueue) { renderCurrent(); renderQueue(); }
    if (affectsCatalog) renderCatalog();
    if (focusedId) ($(focusedId) || $("study-current-title"))?.focus({ preventScroll: true });
    return true;
  }
  window.addEventListener("storage", function (event) {
    const notebookChanged = notebook?.isNotebookChange?.(event);
    if (notebookChanged && event.key !== null) {
      refreshNotebookCatalog();
      return;
    }
    if (event.key !== null && refreshNotebookPractice(event)) return;
    if (event.key?.startsWith("gfield-us-course-progress:") || event.key === paperState?.storageKey || event.key === competitionDiagnosticHistoryKey || event.key === competitionSeriesStorageKey ||
        event.key?.startsWith("gfield-unit-workbook:") || event.key?.startsWith("gfield-clinic-workbook:")) {
      render();
      return;
    }
    if (event.key !== model.key && event.key !== null) return;
    try { plan = model.load(localStorage, catalog); render(); if (notebookChanged) refreshNotebookCatalog(); }
    catch (_error) { $("study-status").textContent = t("목록을 다시 읽지 못했어요. 새로고침해 주세요."); }
  });
  window.addEventListener("gfield:reviewed-practice-change", refreshNotebookPractice);
  window.addEventListener("pageshow", function () { render(); refreshNotebookCatalog(); });
  drawFilters();
  render();
  showView();
})();
