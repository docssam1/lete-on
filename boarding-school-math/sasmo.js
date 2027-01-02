(function () {
  "use strict";

  const fallbackDomains = Object.freeze([
    Object.freeze({ id: "numbers", title: "수와 연산", description: "수 감각, 계산 구조, 분수·비와 단위의 관계를 확인합니다." }),
    Object.freeze({ id: "algebra", title: "규칙과 대수적 사고", description: "패턴을 찾고 관계를 식·표·말로 바꾸는 힘을 기릅니다." }),
    Object.freeze({ id: "geometry", title: "도형과 공간", description: "그림을 읽고 길이·각·넓이·공간 관계를 추론합니다." }),
    Object.freeze({ id: "logic", title: "경우의 수와 논리", description: "조건을 정리하고 빠짐없이 세며 반례를 점검합니다." }),
    Object.freeze({ id: "data", title: "자료와 불확실성", description: "표·그래프·확률 상황에서 필요한 정보를 골라 판단합니다." }),
    Object.freeze({ id: "strategy", title: "문제해결 전략", description: "표현 바꾸기, 그림 그리기, 거꾸로 풀기와 시간 배분을 연습합니다." })
  ]);

  const goals = Object.freeze({
    "first-attempt": Object.freeze({
      title: "첫 도전 · 형식과 기초를 먼저 확인",
      description: "영역별 시작점을 확인하고, 읽기·계산·표현의 기본 루틴을 만듭니다.",
      diagnostic: "학년별 기초·표현·추론 준비 진단",
      diagnosticDescription: "6개 영역에서 시작점을 확인한 뒤, 분석·클리닉·개념 학습·맞춤 워크북·재확인 순서를 설계하는 구조입니다. 실제 진단 문항과 워크북은 검수 잠금 상태입니다.",
      journeyDetails: [
        "학년·목표에 맞는 시작 근거를 확인합니다.",
        "영역과 문항 반응을 나누어 읽습니다.",
        "읽기·계산·표현에서 먼저 고칠 지점을 정합니다.",
        "필요한 기초 표현과 개념을 다시 연결합니다.",
        "짧은 분량의 개인별 적용 계획을 설계합니다.",
        "다음 학습 전 준비 상태를 다시 확인합니다."
      ]
    }),
    "skill-growth": Object.freeze({
      title: "실력 성장 · 약점을 수업으로 바꾸기",
      description: "선수개념·계산·표현·전략을 나누어 살피고, 먼저 보정할 순서를 정합니다.",
      diagnostic: "영역·오류 유형 준비 진단",
      diagnosticDescription: "약점 영역과 오류 유형을 분리해, 클리닉·개념 학습·맞춤 워크북·재확인 순서를 설계하는 구조입니다. 실제 진단 문항과 워크북은 검수 잠금 상태입니다.",
      journeyDetails: [
        "현재 영역별 준비 상태를 진단합니다.",
        "영역별 반응과 문항별 오류 유형을 분리합니다.",
        "선수개념·계산·표현·전략의 약점을 처방합니다.",
        "약점과 연결된 개념을 학습 순서로 제시합니다.",
        "학습 분량과 난이도를 개인별로 조정합니다.",
        "보정 뒤 변화와 다음 우선순위를 확인합니다."
      ]
    }),
    "award-target": Object.freeze({
      title: "수상 목표 · 시간과 전이까지 훈련",
      description: "공식 수상 기준을 GFIELD가 보장하지 않습니다. 다만 정확도·시간·낯선 문제 전이를 분리해 훈련합니다.",
      diagnostic: "정확도·시간·전이 준비 진단",
      diagnosticDescription: "정답률 하나가 아닌 풀이 시간, 전략 선택, 낯선 상황 전이를 함께 확인해 클리닉·개념 학습·맞춤 워크북·재확인 순서를 설계하는 구조입니다. 실제 진단 문항과 워크북은 검수 잠금 상태입니다.",
      journeyDetails: [
        "정확도·시간·전이의 현재 근거를 확인합니다.",
        "영역과 문항별로 시간·전략·오류를 분석합니다.",
        "시간 압박과 전략 선택의 병목을 보정합니다.",
        "낯선 문제에 적용할 핵심 개념을 다룹니다.",
        "목표 난이도와 시간 조건에 맞춰 계획합니다.",
        "변화 근거를 확인해 다음 훈련을 조정합니다."
      ]
    }),
    "amc-bridge": Object.freeze({
      title: "AMC 연결 · 더 긴 문제해결 가교",
      description: "SASMO 준비를 학교 수학과 AMC로 자연스럽게 잇습니다. 대회 자격과 GFIELD의 준비 권장은 별도입니다.",
      diagnostic: "전이·심화 가교 진단",
      diagnosticDescription: "SASMO 준비에서 확인한 논리·대수·기하 전략을 분석해 클리닉·개념 학습·맞춤 워크북·재확인 순서로 상위 문제해결 학습을 설계하는 구조입니다. 실제 진단 문항과 워크북은 검수 잠금 상태입니다.",
      journeyDetails: [
        "상위 문제해결로의 전이 준비 상태를 확인합니다.",
        "영역과 문항별로 논리·대수·기하 전략을 분석합니다.",
        "가교에 필요한 선수개념과 전략 약점을 보정합니다.",
        "학교 수학과 심화 문제를 잇는 개념을 학습합니다.",
        "전이 난이도에 맞춘 개인별 적용 계획을 설계합니다.",
        "가교 준비와 다음 학습 경로를 다시 확인합니다."
      ]
    })
  });

  const journeySteps = Object.freeze([
    "진단",
    "영역·문항 분석",
    "약점 클리닉",
    "개념 학습",
    "맞춤 워크북",
    "재확인"
  ]);

  const roles = Object.freeze({
    student: Object.freeze({
      kicker: "학생용 · 원본 시험과 OMR",
      title: "실제 시험지를 그대로 풉니다.",
      description: "2019·2020·2023 Grade 6 원본 시험지를 화면이나 인쇄물로 풀고, 답안을 입력해 회차별로 채점합니다.",
      previewKicker: "ORIGINAL PAPER · STUDENT",
      cta: "Grade 6 시험 고르기",
      href: "./sasmo-real-paper.html?audience=student",
      liveNote: "원본 PDF·검증팩을 이 기기에서 선택해 사용",
      previewNote: "원본 문항은 바꾸지 않고, 답안과 채점 기록만 로컬 브라우저에서 처리합니다.",
      features: Object.freeze([
        Object.freeze({ title: "원본 문제지", detail: "문항·도형·선택지·순서를 바꾸지 않은 시험지를 봅니다." }),
        Object.freeze({ title: "별도 OMR", detail: "답만 입력하고 미응답을 포함한 실제 점수를 확인합니다." }),
        Object.freeze({ title: "문항 검토", detail: "정오와 문항 번호를 확인하고 풀이 흔적을 돌아봅니다." }),
        Object.freeze({ title: "다음 학습", detail: "검수된 약점 근거가 있을 때만 개념과 연습을 연결합니다." })
      ])
    }),
    teacher: Object.freeze({
      kicker: "강사용 · 채점 근거와 관찰",
      title: "원본 답안 근거로 수업을 준비합니다.",
      description: "강사는 실제 배점 결과와 문항별 정오를 보고, 풀이 흔적을 확인한 뒤에만 오류 유형과 다음 수업을 정합니다.",
      previewKicker: "ORIGINAL PAPER · INSTRUCTOR",
      cta: "Grade 6 채점·관찰 열기",
      href: "./sasmo-real-paper.html?audience=teacher",
      liveNote: "원본 PDF·검증팩 기반 · 학생 기록은 이 기기에만 저장",
      previewNote: "한 회 점수만으로 공식 수상 등급이나 영역 실력을 단정하지 않습니다.",
      features: Object.freeze([
        Object.freeze({ title: "원본 대조", detail: "문항 번호와 답안표를 원본 시험에 맞춰 확인합니다." }),
        Object.freeze({ title: "실제 배점", detail: "Section A와 B의 서로 다른 배점·감점을 적용합니다." }),
        Object.freeze({ title: "관찰 분리", detail: "점수, 영역 분류, 오류 추정을 서로 다른 근거로 다룹니다." }),
        Object.freeze({ title: "수업 연결", detail: "풀이 흔적까지 확인한 뒤 개념·워크북·재확인을 배정합니다." })
      ])
    })
  });

  const query = new URLSearchParams(window.location.search);
  const requestedArchiveGrade = String(query.get("grade") || "").toLowerCase();
  const requestedGrade = Number(requestedArchiveGrade);
  const requestedK2 = requestedArchiveGrade === "k2" || requestedArchiveGrade === "0";
  const requestedRole = query.get("audience") === "teacher" ? "teacher" : "student";
  const state = {
    level: requestedK2 ? "K2" : Number.isInteger(requestedGrade) && requestedGrade >= 1 && requestedGrade <= 12 ? `G${requestedGrade}` : "G6",
    archiveGrade: requestedArchiveGrade === "all" ? "all" : requestedK2 ? "K2" : Number.isInteger(requestedGrade) && requestedGrade >= 1 && requestedGrade <= 12 ? String(requestedGrade) : "6",
    goal: "first-attempt",
    diagnosticYear: 2019,
    role: requestedRole
  };
  const levels = Object.freeze(["K2", "G1", "G2", "G3", "G4", "G5", "G6", "G7", "G8", "G9", "G10", "G11", "G12"]);
  const archiveLocaleKey = "gfield-boarding-locale:v1";
  const localeParams = new URLSearchParams(window.location.search);
  const supportedLocales = ["ko", "en", "zh-Hans"];
  let archiveLocaleSaved = "";
  try { archiveLocaleSaved = localStorage.getItem(archiveLocaleKey) || ""; } catch (_error) {}
  const requestedLocales = localeParams.getAll("locale");
  const requestedLocale = requestedLocales.length === 1 ? requestedLocales[0] : null;
  function normalizeArchiveLocale(value) {
    return value === "en-SG" ? "en" : supportedLocales.includes(value) ? value : null;
  }
  let archiveLocale = normalizeArchiveLocale(requestedLocale)
    || normalizeArchiveLocale(archiveLocaleSaved) || "ko";
  const archiveCopy = Object.freeze({
    ko: {
      heading: "SASMO 연도별 기출", lead: "2025년 영어 시험지는 Grade 1–12에서 열고 인쇄할 수 있어요. Grade 11과 12는 같은 시험지를 사용해요.",
      group: "자료실 언어", filter: "기출 학년", all: "전체 학년", summaryLoading: "기출 목록을 불러오는 중입니다.", keyLabel: "자료 버튼 안내", key: [["문제", "문제지"], ["정답", "답만 수록"], ["해설", "풀이 수록"], ["결합본", "문제와 답 또는 해설"]],
      statusLoading: "자료 목록을 확인하고 있습니다.", statusReady: "아래에서 연도와 자료 종류를 고르세요.", statusEmpty: "{grade}의 확인된 과거 원문 링크는 현재 자료실에 없습니다. 공식 SASMO 안내에서 제공 여부를 확인해 주세요.",
      emptyTitle: "{grade} 과거 원문 미확보", k2Empty: "등록된 K2 기출이 없습니다.", officialGuide: "SIMCC SASMO 공식 안내 ↗", error: "연도별 자료 목록을 불러오지 못했습니다. 아래 원본 색인에서 확인해 주세요.", invalidError: "자료 목록을 확인할 수 없습니다. 원본 색인에서 확인해 주세요.",
      sourceTitle: "SASMO 자료실", sourceCopy: "2025년 영어 시험지는 ICA, 브라질판은 Mathletes에서 열려요. 두 곳 모두 SIMCC의 국가별 운영처입니다.", sourceLink: "K12 Math Contests SASMO 원본 색인", grade6Scoring: "2019·2020·2023 6학년 채점·해설", labels: { p: "문제", s: "해설", ps: "문제+해설", a: "정답", pa: "문제+정답", "official-lms": "공식 자료 열기", "print-paper": "시험지 열기" },
      access: { "A4 인쇄": "A4 인쇄", "login or enrollment may be required": "로그인 또는 과정 등록이 필요할 수 있음", "登录或注册课程可能为必需": "로그인 또는 과정 등록이 필요할 수 있음" },
      groupCount: "{grade} · {n}개 연도·학년 묶음 · 연결 자료 {assets}개", gradeCount: "{n}개 학년", grade: "Grade {n}", grades: "Grade {a}–{b}", sourcePage: "자료 페이지 ↗", partnerIca: "ICA", partnerMathletes: "Mathletes", lmsSource: "공식 자료", divisionPrimary: "Primary {n}", divisionSecondary: "Secondary {n}", ariaPage: "{n}쪽", ariaGrades: "Grades {grades}", englishEdition: "영어", brazilEdition: "브라질판 · 영어·포르투갈어", unknown: "자료 열기",
      grade6Scoring: "6학년 채점·해설", yearUnavailable: "채점 준비 중", invalidYearNotice: "요청한 연도를 확인할 수 없습니다. 아래에서 Grade 6 기출 자료를 확인하세요.", noYearPaperNotice: "{year}년 Grade 6 문제지는 확인되지 않았습니다. 아래에서 공개 자료를 확인하세요.", archiveAnswerSheet: "A4 답안지 인쇄", archiveSheetAria: "{year}년 Grade 6 답안지 인쇄"
    },
    en: {
      heading: "SASMO past papers", lead: "View or print the 2025 English papers for Grades 1–12. Grades 11 and 12 share one paper.",
      group: "Archive language", filter: "Filter by grade", all: "All grades", summaryLoading: "Loading past papers…", keyLabel: "Paper link guide", key: [["Questions", "Question paper"], ["Answers", "Answers only"], ["Solutions", "Worked solutions"], ["Combined", "Questions with answers or solutions"]],
      statusLoading: "Checking the paper list…", statusReady: "Choose a year and paper type below.", statusEmpty: "No papers listed for {grade}.",
      emptyTitle: "No papers listed for {grade}.", k2Empty: "No papers listed for K2.", officialGuide: "SIMCC SASMO official information ↗", error: "Could not load the year-by-year list. Use the source index below.", invalidError: "The paper list could not be verified. Use the source index below.",
      sourceTitle: "SASMO past papers", sourceCopy: "English 2025 papers are available through ICA; the Brazil edition through Mathletes. Both are national operators for SIMCC.", sourceLink: "K12 Math Contests SASMO source index", grade6Scoring: "Grade 6 scoring and solutions (2019, 2020, 2023)", labels: { p: "Questions", s: "Solutions", ps: "Questions + solutions", a: "Answers", pa: "Questions + answers", "official-lms": "Open official materials", "print-paper": "Open paper" },
      access: { "A4 인쇄": "A4 print", "login or enrollment may be required": "Login or course enrolment may be required", "登录或注册课程可能为必需": "Login or course enrolment may be required" },
      groupCount: "{grade} · {n} year-grade groups · {assets} linked files", gradeCount: "{n} grades", grade: "Grade {n}", grades: "Grades {a}–{b}", sourcePage: "Source page ↗", partnerIca: "ICA", partnerMathletes: "Mathletes", lmsSource: "Official source", divisionPrimary: "Primary {n}", divisionSecondary: "Secondary {n}", ariaPage: "{n} pages", ariaGrades: "Grades {grades}", englishEdition: "English", brazilEdition: "Brazil edition · English and Portuguese", unknown: "Open file",
      grade6Scoring: "Grade 6 scoring and solutions", yearUnavailable: "Scoring in preparation", invalidYearNotice: "That year could not be verified. Check the Grade 6 archive below.", noYearPaperNotice: "No Grade 6 paper is listed for {year}. Check the public archive below.", archiveAnswerSheet: "Print A4 answer sheet", archiveSheetAria: "Print {year} Grade 6 answer sheet"
    },
    "zh-Hans": {
      heading: "SASMO历年真题", lead: "2025年一至十二年级英文试卷可查看和打印。十一、十二年级共用一份试卷。",
      group: "资料库语言", filter: "按年级筛选", all: "所有年级", summaryLoading: "正在加载历年试卷…", keyLabel: "试卷链接说明", key: [["题目", "试题"], ["答案", "仅答案"], ["解析", "解题步骤"], ["合订本", "题目与答案或解析"]],
      statusLoading: "正在检查试卷清单…", statusReady: "请在下方选择年份和资料类型。", statusEmpty: "暂无{grade}历年试卷。",
      emptyTitle: "暂无{grade}历年试卷。", k2Empty: "暂无K2历年试卷。", officialGuide: "SIMCC SASMO官方信息 ↗", error: "无法加载历年资料清单。请使用下方来源索引。", invalidError: "无法核实资料清单。请使用下方来源索引。",
      sourceTitle: "SASMO历年真题", sourceCopy: "2025年英文试卷由ICA提供，巴西版由Mathletes提供。两者均为SIMCC的国家地区合作机构。", sourceLink: "K12 Math Contests SASMO来源索引", grade6Scoring: "六年级真题批改与讲解（2019、2020、2023）", labels: { p: "题目", s: "解析", ps: "题目＋解析", a: "答案", pa: "题目＋答案", "official-lms": "打开官方资料", "print-paper": "打开试卷" },
      access: { "A4 인쇄": "A4打印", "login or enrollment may be required": "可能需要登录或注册课程", "登录或注册课程可能为必需": "可能需要登录或注册课程" },
      groupCount: "{grade} · {n}组年份与年级 · {assets}个资料链接", gradeCount: "{n}个年级", grade: "{n}年级", grades: "{a}–{b}年级", sourcePage: "来源页面 ↗", partnerIca: "ICA", partnerMathletes: "Mathletes", lmsSource: "官方资料", divisionPrimary: "Primary {n}", divisionSecondary: "Secondary {n}", ariaPage: "{n}页", ariaGrades: "{grades}年级", englishEdition: "英文", brazilEdition: "巴西版 · 英语·葡萄牙语", unknown: "打开资料",
      grade6Scoring: "六年级批改与讲解", yearUnavailable: "批改准备中", invalidYearNotice: "无法核实所选年份。请查看下方六年级资料。", noYearPaperNotice: "资料库中没有{year}年六年级试卷。请查看下方公开资料。", archiveAnswerSheet: "打印A4答题纸", archiveSheetAria: "打印{year}年六年级答题纸"
    }
  });
  const archiveAssetLabels = Object.freeze({
    p: "문제",
    s: "해설",
    ps: "문제+해설",
    a: "정답",
    pa: "문제+정답",
    "official-lms": "공식 기출 ↗",
    "print-paper": "시험지 열기"
  });
  let publicArchive = null;
  let archiveLoadState = "loading";
  const requestedArchiveYears = localeParams.getAll("year");
  const requestedArchiveYear = requestedArchiveYears.length === 1 ? requestedArchiveYears[0] : null;
  let archiveYearScrollDone = false;
  const gradeSixScoringYears = new Set((window.GFIELDSASMOMockCatalog?.availableFor("G6") || []).map(form => Number(form.year)));

  function text(value) { return String(value || ""); }
  function archiveText(key, values) {
    const template = archiveCopy[archiveLocale][key] || "";
    return template.replace(/\{(\w+)\}/g, function (_match, name) { return values && values[name] != null ? String(values[name]) : ""; });
  }
  function gradeText(grade) {
    return grade === "all" ? archiveText("all") : grade === "K2" ? "K2" : archiveText("grade", { n: grade });
  }
  function setArchiveLocale(locale) {
    if (!supportedLocales.includes(locale)) return;
    const focusedYear = document.activeElement?.dataset?.scoringYear || null;
    const focusedResultsYear = document.activeElement?.dataset?.officialResultsYear || null;
    const focusedAwardSummary = document.activeElement?.closest("[data-award-criteria]")?.querySelector("summary") === document.activeElement;
    const openAwardCriteria = Array.from(document.querySelectorAll("[data-award-criteria]"), node => node.open);
    archiveLocale = locale;
    try { localStorage.setItem(archiveLocaleKey, locale); } catch (_error) {}
    const url = new URL(window.location.href);
    url.searchParams.set("locale", locale);
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    renderArchiveChrome();
    if (publicArchive) renderPublicArchive();
    if (focusedYear) document.querySelector(`#archive-grade6-actions [data-scoring-year="${focusedYear}"]`)?.focus();
    if (focusedResultsYear) document.querySelector(`[data-official-results-year="${focusedResultsYear}"]`)?.focus();
    const newAwardCriteria = Array.from(document.querySelectorAll("[data-award-criteria]"));
    newAwardCriteria.forEach((node, index) => { node.open = Boolean(openAwardCriteria[index]); });
    if (focusedAwardSummary) newAwardCriteria[0]?.querySelector("summary")?.focus();
  }
  function renderGrade6Actions() {
    const panel = document.getElementById("archive-grade6-links");
    const actions = document.getElementById("archive-grade6-actions");
    const heading = document.getElementById("archive-grade6-heading");
    const show = state.archiveGrade === "6";
    panel.hidden = !show;
    panel.setAttribute("lang", archiveLocale === "en" ? "en" : archiveLocale === "zh-Hans" ? "zh-Hans-SG" : "ko");
    if (!show) return;
    const copy = archiveCopy[archiveLocale];
    const params = new URLSearchParams(window.location.search);
    heading.textContent = copy.grade6Scoring;
    const forms = window.GFIELDSASMOMockCatalog?.availableFor("G6") || [];
    actions.replaceChildren(...forms.map(function (form) {
      const link = document.createElement("a");
      const url = new URL("./sasmo-real-paper.html", window.location.href);
      url.searchParams.set("year", String(form.year));
      url.searchParams.set("audience", "student");
      url.searchParams.set("locale", archiveLocale);
      ["study", "studyGrade"].forEach(function (key) {
        const value = params.get(key);
        if (value) url.searchParams.set(key, value);
      });
      link.href = url.pathname.split("/").pop() + url.search;
      link.textContent = String(form.year);
      link.setAttribute("aria-label", `${form.year} · ${copy.grade6Scoring}`);
      link.dataset.scoringYear = String(form.year);
      return link;
    }));
  }

  function renderArchiveRouteNotice(records) {
    const notice = document.getElementById("archive-route-notice");
    if (state.archiveGrade !== "6" || !requestedArchiveYears.length) {
      notice.hidden = true;
      notice.textContent = "";
      return;
    }
    const validYear = requestedArchiveYears.length === 1 && /^\d{4}$/u.test(requestedArchiveYear || "");
    const listedGradeSixPaper = validYear && records.some(record => Number(record.year) === Number(requestedArchiveYear)
      && (record.grade === 6 || record.grades?.includes(6))
      && record.assets.some(asset => ["p", "ps", "pa", "print-paper"].includes(asset.type)));
    if (listedGradeSixPaper) {
      notice.hidden = true;
      notice.textContent = "";
      return;
    }
    notice.hidden = false;
    notice.textContent = validYear
      ? archiveText("noYearPaperNotice", { year: requestedArchiveYear })
      : archiveText("invalidYearNotice");
  }
  function renderArchiveChrome() {
    const copy = archiveCopy[archiveLocale];
    const section = document.getElementById("past-papers");
    section.lang = archiveLocale === "en" ? "en" : archiveLocale === "zh-Hans" ? "zh-Hans-SG" : "ko";
    document.getElementById("past-papers-heading").textContent = copy.heading;
    document.getElementById("archive-lead").textContent = copy.lead;
    document.getElementById("archive-languages").setAttribute("aria-label", copy.group);
    document.querySelectorAll("[data-archive-locale]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.archiveLocale === archiveLocale));
    });
    document.getElementById("archive-grade-label").textContent = copy.filter;
    renderArchiveFilter();
    document.getElementById("archive-summary").textContent = archiveLoadState === "loading" ? copy.summaryLoading : archiveLoadState === "ready" ? document.getElementById("archive-summary").textContent : "";
    const key = document.getElementById("archive-key");
    key.setAttribute("aria-label", copy.keyLabel);
    Array.from(key.children).forEach(function (item, index) {
      const values = copy.key[index];
      item.replaceChildren();
      const bold = document.createElement("b");
      bold.textContent = values[0];
      item.append(bold, document.createTextNode(` ${values[1]}`));
    });
    if (archiveLoadState === "loading") document.getElementById("archive-status").textContent = copy.statusLoading;
    else if (archiveLoadState === "error") document.getElementById("archive-status").textContent = copy.error;
    else if (archiveLoadState === "invalid") document.getElementById("archive-status").textContent = copy.invalidError;
    document.getElementById("archive-source-title").textContent = copy.sourceTitle;
    document.getElementById("archive-source-copy").textContent = copy.sourceCopy;
    const sourceLink = document.getElementById("archive-source-link");
    sourceLink.replaceChildren(document.createTextNode(copy.sourceLink + " "), Object.assign(document.createElement("span"), { textContent: "↗" }));
    renderGrade6Actions();
  }
  function levelLabel(level) {
    const value = String(level);
    return value === "K2" ? "K2" : value.replace(/^G?/, "G");
  }
  function getArchitecture() {
    return window.GFIELDSASMOProgramArchitecture || window.GFIELDSasmoProgramArchitecture || window.GFIELDSASMOArchitecture || null;
  }
  function officialLinkForLevel(level) {
    const links = window.GFIELDCompetitionOriginalLinks;
    if (!links || typeof links.findForGrade !== "function") return null;
    const gradeKey = /^G(\d+)$/.test(String(level)) ? Number(String(level).slice(1)) : level;
    const matches = links.findForGrade("sasmo-k2-8", gradeKey);
    return matches && matches[0] ? matches[0] : null;
  }
  function domainsForArchitecture() {
    const architecture = getArchitecture();
    const candidates = architecture && architecture.architecture && architecture.architecture.axes;
    if (!Array.isArray(candidates) || candidates.length !== 6) return fallbackDomains;
    const usable = candidates.map(function (entry, index) {
      const fallback = fallbackDomains[index];
      return {
        id: text(entry.id || fallback.id).replace(/[^a-z0-9-]/gi, "") || fallback.id,
        title: fallback.title,
        description: fallback.description
      };
    });
    return usable.every(function (entry) { return entry.id; }) ? usable : fallbackDomains;
  }
  function renderDomains() {
    const container = document.getElementById("domain-grid");
    container.replaceChildren();
    domainsForArchitecture().forEach(function (domain, index) {
      const article = document.createElement("article");
      article.className = "domain-card";
      article.dataset.domain = domain.id;
      const number = document.createElement("span");
      number.className = "domain-number";
      number.textContent = `DOMAIN 0${index + 1}`;
      const title = document.createElement("h3");
      title.textContent = domain.title;
      const description = document.createElement("p");
      description.textContent = domain.description;
      article.append(number, title, description);
      container.append(article);
    });
  }
  function renderLevels() {
    const container = document.getElementById("level-selector");
    container.replaceChildren();
    levels.forEach(function (level) {
      const button = document.createElement("button");
      button.type = "button";
      button.id = `level-${level}`;
      button.dataset.level = String(level);
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", "level-help");
      button.setAttribute("aria-selected", String(String(level) === state.level));
      button.tabIndex = String(level) === state.level ? 0 : -1;
      button.textContent = levelLabel(level);
      container.append(button);
    });
  }
  function updateOfficialLink() {
    const link = officialLinkForLevel(state.level);
    const anchor = document.getElementById("official-sasmo-link");
    const help = document.getElementById("level-help");
    const architecture = getArchitecture();
    const format = architecture && typeof architecture.getOfficialFormat === "function"
      ? architecture.getOfficialFormat(state.level)
      : null;
    const heroFormat = document.getElementById("hero-format");
    if (heroFormat) {
      heroFormat.textContent = format
        ? `공식 형식 · ${format.questionCount}문항 · ${format.durationMinutes}분`
        : "공식 형식 · 주최기관 확인 필요";
    }
    if (link && link.organizerHostedUrl) {
      anchor.href = link.organizerHostedUrl;
      const coverage = text(link.coverageLabelKo || link.coverageLabel);
      help.textContent = `${levelLabel(state.level)} · ${coverage}. 공식 사이트에서 접근 조건을 직접 확인합니다.`;
    } else {
      anchor.href = "https://sasmo.simcc.org/";
      help.textContent = `${levelLabel(state.level)} · 공식 SASMO 사이트에서 해당 학년의 참가·자료 제공 여부를 직접 확인합니다.`;
    }
  }
  function renderJourney() {
    const goal = goals[state.goal];
    const container = document.getElementById("journey-list");
    container.replaceChildren();
    journeySteps.forEach(function (title, index) {
      const item = document.createElement("li");
      const heading = document.createElement("h3");
      const detail = document.createElement("p");
      heading.textContent = title;
      detail.textContent = goal.journeyDetails[index];
      item.append(heading, detail);
      container.append(item);
    });
    document.getElementById("diagnostic-title").textContent = `${levelLabel(state.level)} · ${goal.diagnostic}`;
    document.getElementById("diagnostic-description").textContent = state.level === "G6"
      ? "Grade 6의 2019년, 2020년, 2023년 시험을 선택할 수 있습니다. 회차에 맞는 시험지와 검증팩을 불러와 25문항을 채점합니다."
      : goal.diagnosticDescription;
    const heroLevel = document.getElementById("hero-level-label");
    const heroAction = document.getElementById("hero-action-text");
    const roleContext = document.getElementById("role-preview-context");
    const diagnosticLink = document.getElementById("diagnostic-link");
    if (heroLevel) heroLevel.textContent = levelLabel(state.level);
    if (heroAction) heroAction.textContent = state.level === "G6"
      ? "G6 원본 시험 → OMR 채점 → 문항 검토 → 학습계획 순서로 진행합니다."
      : `${levelLabel(state.level)} ${goal.title.split(" · ")[0]} 목표에 맞춰 준비 진단의 첫 단계를 정리합니다.`;
    if (roleContext) roleContext.textContent = `${levelLabel(state.level)} · ${goal.title.split(" · ")[0]}`;
    if (diagnosticLink) {
      const liveGradeSix = state.level === "G6";
      diagnosticLink.href = liveGradeSix
        ? `./sasmo-real-paper.html?audience=${state.role}`
        : "#past-papers";
      diagnosticLink.innerHTML = liveGradeSix
        ? `${state.role === "teacher" ? "원본 채점·관찰" : "원본 25문항"} 시작 <span aria-hidden="true">→</span>`
        : `${levelLabel(state.level)} 기출 근거 보기 <span aria-hidden="true">→</span>`;
    }
  }
  function renderSourceInventory() {
    const api = window.GFIELDSASMOSourceInventory;
    const recordCount = document.getElementById("k12-record-count");
    const assetCount = document.getElementById("k12-asset-count");
    const topicCount = document.getElementById("edugain-topic-count");
    if (!api || !api.inventory || !api.validatePublicInventory(api.inventory).valid) {
      recordCount.textContent = "잠금";
      assetCount.textContent = "잠금";
      topicCount.textContent = "잠금";
      return;
    }
    const aggregate = api.inventory.k12HistoricalAggregate;
    recordCount.textContent = String(aggregate.indexRecordCount);
    assetCount.textContent = String(aggregate.physicalPdfCount);
    topicCount.textContent = String(api.inventory.edugainComparativeAggregate.selectableDomTopicNodeCount);
  }

  function getDiagnosticFoundation() {
    return window.GFIELDSASMODiagnosticFoundation || null;
  }

  function renderDiagnosticEvidence() {
    const api = getDiagnosticFoundation();
    const select = document.getElementById("diagnostic-year");
    const title = document.getElementById("diagnostic-readiness-title");
    const detail = document.getElementById("diagnostic-readiness");
    const sourceLink = document.getElementById("diagnostic-source-link");
    const workflow = document.getElementById("diagnostic-workflow");
    if (!api || !api.validateFoundation || !api.validateFoundation().valid) {
      title.textContent = "기출 진단 기준을 불러오지 못했습니다.";
      detail.textContent = "원문과 답안 근거가 확인될 때까지 해당 진단은 잠금 상태입니다.";
      return;
    }
    select.replaceChildren();
    api.YEAR_IDS.forEach(function (year) {
      const option = document.createElement("option");
      option.value = String(year);
      option.textContent = `${year} SASMO`;
      select.append(option);
    });
    select.value = String(state.diagnosticYear);
    const readiness = api.getDiagnosticReadiness(state.diagnosticYear, state.level);
    const source = api.getYearSource(state.diagnosticYear);
    sourceLink.href = source.sourcePageUrl;
    if (readiness.available) {
      if (state.diagnosticYear === 2019 && state.level === "G6") {
        title.textContent = "2019 · G6 원본 진단 사용 가능";
        detail.textContent = "원본 PDF의 파일 지문을 확인한 뒤 25문항을 그대로 표시하고 실제 배점으로 채점합니다. 원본과 검증팩은 사용자가 이 기기에서 선택하며 서버로 전송하지 않습니다. 공식 수상 등급 예측은 아직 제공하지 않습니다.";
      } else {
        title.textContent = `${state.diagnosticYear} · ${levelLabel(state.level)} 원문·해설 확보 · 문항 검수 중`;
        detail.textContent = "공식 자료의 접근 경로만 확인했습니다. 25문항의 원본·정답·영역·그림을 독립 검수하고 실제 화면을 확인하기 전에는 채점과 예측에 사용하지 않습니다.";
      }
    } else {
      title.textContent = `${state.diagnosticYear} · ${levelLabel(state.level)} 원문 기반 진단은 잠금`;
      detail.textContent = "이 연도·학년에는 공식 답·해설 접근 근거를 아직 선언하지 않았습니다. 다른 학년 기출로 대체하지 않으며, 필요 시 GFIELD 자체 제작 진단을 별도 구성합니다.";
    }
    workflow.replaceChildren();
    api.foundation.workflow.forEach(function (step, index) {
      const item = document.createElement("li");
      const number = document.createElement("span");
      const label = document.createElement("strong");
      const output = document.createElement("p");
      number.textContent = `0${index + 1}`;
      label.textContent = step.id.replace(/-/g, " ");
      output.textContent = step.output;
      item.append(number, label, output);
      workflow.append(item);
    });
  }

  function validPublicArchive(data) {
    if (!data || !data.coverage || !Array.isArray(data.records) || !Array.isArray(data.partnerPaperRecords) || !Array.isArray(data.officialLmsRecords)) return false;
    if (data.coverage.recordCount !== data.records.length || data.coverage.assetCount !== 144 || data.coverage.officialLmsRecordCount !== data.officialLmsRecords.length) return false;
    const sourceHostedRecordsAreValid = data.records.every(function (record) {
      if (!Number.isInteger(record.year) || !Number.isInteger(record.grade) || !Array.isArray(record.assets)) return false;
      try {
        const sourcePage = new URL(record.sourcePageUrl);
        if (sourcePage.protocol !== "https:" || sourcePage.hostname !== "www.k12mathcontests.com") return false;
        return record.assets.every(function (asset) {
          const file = new URL(asset.url);
          return Object.prototype.hasOwnProperty.call(archiveAssetLabels, asset.type)
            && file.protocol === "https:"
            && file.hostname === "files.k12mathcontests.com";
        });
      } catch (error) {
        return false;
      }
    });
    const partnerPaperRecordsAreValid = data.partnerPaperRecords.every(function (record) {
      if (!record || !Number.isInteger(record.year) || !Number.isInteger(record.grade) || !Number.isInteger(record.pages) || record.pages <= 0 || typeof record.url !== "string") return false;
      if (record.partner === "ica") {
        const validGrade = record.grade >= 1 && record.grade <= 10 ? record.grades === undefined
          : record.grade === 11 && Array.isArray(record.grades) && record.grades.length === 2 && record.grades[0] === 11 && record.grades[1] === 12;
        return record.year === 2025 && validGrade
          && /^https:\/\/www\.ica\.net\.pk\/new\/admin_dashboard\/uploads\/contests\/documents\/7\/doc_[a-f0-9]{14}\.[0-9]{8}\.pdf$/.test(record.url);
      }
      return record.partner === undefined && record.grade === 6 && /^https:\/\/drive\.google\.com\/file\/d\/[A-Za-z0-9_-]+\/view$/.test(record.url);
    });
    const officialLmsRecordsAreValid = data.officialLmsRecords.every(function (record) {
      try {
        const source = new URL(record.url);
        return Number.isInteger(record.grade)
          && record.grade >= 1 && record.grade <= 12
          && Number.isInteger(record.year)
          && source.protocol === "https:"
          && source.hostname === "sasmo.simcc.org"
          && (source.pathname === `/courses/sasmo-${record.year}-grade-${record.grade}/` ||
            (record.year === 2023 && record.grade === 1 && source.pathname === "/courses/sasmo-past-papers-year-2023/"))
          && typeof record.access === "string";
      } catch (error) {
        return false;
      }
    });
    return sourceHostedRecordsAreValid && partnerPaperRecordsAreValid && officialLmsRecordsAreValid;
  }

  function renderArchiveFilter() {
    const filter = document.getElementById("archive-grade-filter");
    filter.replaceChildren();
    const all = document.createElement("option");
    all.value = "all";
    all.textContent = archiveText("all");
    filter.append(all);
    const kindergarten = document.createElement("option");
    kindergarten.value = "K2";
    kindergarten.textContent = "K2";
    filter.append(kindergarten);
    for (let grade = 1; grade <= 12; grade += 1) {
      const option = document.createElement("option");
      option.value = String(grade);
      option.textContent = archiveText("grade", { n: grade });
      filter.append(option);
    }
    filter.value = state.archiveGrade;
  }

  function archiveLink(asset, record) {
    const anchor = document.createElement("a");
    anchor.className = `archive-file-link archive-file-${asset.type}`;
    anchor.href = asset.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.dataset.fileType = asset.type;
    const pageLabel = Number.isInteger(asset.pages) ? `, ${archiveText("ariaPage", { n: asset.pages })}` : "";
    const access = asset.type === "official-lms" ? "login or enrollment may be required" : asset.access;
    const accessLabel = access ? `, ${archiveCopy[archiveLocale].access[access] || archiveCopy[archiveLocale].unknown}` : "";
    const accessibleGrade = Array.isArray(record.grades) && record.grades.length > 1
      ? archiveText("ariaGrades", { grades: record.grades.join("–") })
      : gradeText(record.grade);
    const languageLabel = record.sourceKind === "partner-paper" ? ` ${archiveText(record.partner === "ica" ? "englishEdition" : "brazilEdition")}`
      : asset.language ? ` ${archiveText("englishEdition")}` : "";
    anchor.textContent = archiveCopy[archiveLocale].labels[asset.type] || archiveCopy[archiveLocale].unknown;
    anchor.setAttribute("aria-label", `${record.year} ${accessibleGrade}${languageLabel} ${anchor.textContent}${pageLabel}${accessLabel}`);
    return anchor;
  }

  function matchingArchiveGrades(record) {
    const grades = record.grades || [record.grade];
    return state.archiveGrade === "all" ? grades : grades.filter(grade => String(grade) === state.archiveGrade);
  }

  function renderAwardCriteria(container, locale) {
    const copy = window.GFIELDSASMOMockCatalog?.officialAward2026(locale);
    if (!copy) return;
    const details = document.createElement("details");
    details.className = "archive-award-criteria";
    details.dataset.awardCriteria = "";
    const summary = document.createElement("summary");
    summary.textContent = copy.criteria;
    const ratios = document.createElement("p");
    ratios.textContent = copy.groups;
    const grouping = document.createElement("p");
    grouping.textContent = copy.rules;
    const limitation = document.createElement("p");
    limitation.textContent = copy.score;
    const official = document.createElement("a");
    official.className = "archive-official-result-link";
    official.href = "https://sasmo.simcc.org/";
    official.target = "_blank";
    official.rel = "noopener noreferrer";
    official.textContent = copy.guide;
    const report = document.createElement("a");
    report.className = "archive-official-result-link";
    report.href = "https://form.simcc.org/login-page/";
    report.target = "_blank";
    report.rel = "noopener noreferrer";
    report.textContent = copy.report;
    details.append(summary, ratios, grouping, limitation, official, report);
    container.append(details);
  }

  function visibleArchiveRecords(allGrades = false) {
    if (!publicArchive) return [];
    const sourceHosted = publicArchive.records.map(function (record) {
      return { ...record, sourceKind: "source-hosted-pdf", sourceLabel: "자료 페이지 ↗" };
    });
    const partnerPapers = publicArchive.partnerPaperRecords.map(function (record) {
      const ica = record.partner === "ica";
      return {
        id: record.id,
        year: record.year,
        grade: record.grade,
        grades: record.grades,
        partner: record.partner || "mathletes",
        division: ica ? "english" : "brazil",
        sourcePageUrl: ica ? "https://www.ica.net.pk/new/contest_detail.php?id=7" : "https://olimpiadasinternacionais.org/sasmo/",
        sourceKind: "partner-paper",
        sourceLabel: ica ? "ICA ↗" : "Mathletes ↗",
        assets: [{ type: "print-paper", url: record.url, pages: record.pages, access: "A4 인쇄" }]
      };
    });
    const officialLms = publicArchive.officialLmsRecords.map(function (record) {
      return {
        id: record.id,
        year: record.year,
        grade: record.grade,
        division: "Official LMS",
        sourcePageUrl: record.url,
        sourceKind: "official-lms",
        sourceLabel: "공식 LMS ↗",
        assets: [{ type: "official-lms", url: record.url, access: record.access }]
      };
    });
    return partnerPapers.concat(sourceHosted, officialLms).filter(record => allGrades || matchingArchiveGrades(record).length > 0);
  }

  function renderPublicArchive() {
    renderGrade6Actions();
    if (!publicArchive) return;
    const list = document.getElementById("archive-year-list");
    const summary = document.getElementById("archive-summary");
    const status = document.getElementById("archive-status");
    const records = visibleArchiveRecords();
    const yearGroups = records.reduce(function (groups, record) {
      const key = String(record.year);
      if (!groups[key]) groups[key] = [];
      groups[key].push(record);
      return groups;
    }, {});
    const assetCount = records.reduce(function (total, record) { return total + record.assets.length; }, 0);
    const gradeLabel = gradeText(state.archiveGrade);
    const coveredPairs = records.flatMap(record => matchingArchiveGrades(record).map(grade => `${record.year}:${grade}`));
    const yearGradeCount = new Set(coveredPairs).size;
    summary.textContent = archiveText("groupCount", { grade: gradeLabel, n: yearGradeCount, assets: assetCount });
    status.textContent = records.length ? archiveText("statusReady") : state.archiveGrade === "K2" ? archiveText("k2Empty") : archiveText("statusEmpty", { grade: gradeLabel });
    list.replaceChildren();
    if (!records.length) {
      const unavailable = document.createElement("article");
      unavailable.className = "archive-unavailable";
      const title = document.createElement("strong");
      const official = document.createElement("a");
      title.textContent = state.archiveGrade === "K2" ? "" : archiveText("emptyTitle", { grade: gradeLabel });
      official.href = "https://sasmo.simcc.org/";
      official.target = "_blank";
      official.rel = "noopener noreferrer";
      official.textContent = archiveText("officialGuide");
      official.setAttribute("aria-label", official.textContent);
      if (title.textContent) unavailable.append(title);
      unavailable.append(official);
      list.append(unavailable);
    }
    Object.keys(yearGroups).sort(function (left, right) { return Number(right) - Number(left); }).forEach(function (year) {
      const section = document.createElement("section");
      section.className = "archive-year-card";
      section.dataset.archiveYear = year;
      const header = document.createElement("header");
      const title = document.createElement("h3");
      const count = document.createElement("span");
      title.textContent = year;
      count.textContent = archiveText("gradeCount", { n: new Set(yearGroups[year].flatMap(matchingArchiveGrades)).size });
      header.append(title, count);
      const hasGradeSixPaper = state.archiveGrade === "6" && Number(year) >= 2019 && Number(year) <= 2026
        && yearGroups[year].some(record => (record.grade === 6 || record.grades?.includes(6))
          && record.assets.some(asset => ["p", "ps", "pa", "print-paper"].includes(asset.type)));
      if (hasGradeSixPaper && !gradeSixScoringYears.has(Number(year))) {
        const readiness = document.createElement("span");
        readiness.className = "archive-scoring-status";
        readiness.textContent = archiveCopy[archiveLocale].yearUnavailable;
        header.append(readiness);
      }
      const rows = document.createElement("div");
      rows.className = "archive-records";
      yearGroups[year].forEach(function (record) {
        const row = document.createElement("div");
        row.className = "archive-record-row";
        row.dataset.archiveRecord = record.id;
        const label = document.createElement("div");
        label.className = "archive-record-label";
        const grade = document.createElement("strong");
        const division = document.createElement("small");
        grade.textContent = Array.isArray(record.grades) && record.grades.length > 1
          ? archiveText("grades", { a: record.grades[0], b: record.grades[record.grades.length - 1] })
          : gradeText(record.grade);
        division.textContent = record.sourceKind === "official-lms"
          ? archiveCopy[archiveLocale].access["login or enrollment may be required"]
          : record.sourceKind === "partner-paper" ? record.division === "english" ? archiveText("englishEdition") : archiveText("brazilEdition")
            : record.division === "Official LMS" ? archiveText("lmsSource")
              : record.division.startsWith("primary") ? archiveText("divisionPrimary", { n: record.division.slice(7) })
                : record.division.startsWith("secondary") ? archiveText("divisionSecondary", { n: record.division.slice(9) }) : archiveText("unknown");
        label.append(grade, division);
        const links = document.createElement("div");
        links.className = "archive-file-links";
        const deskLink = window.GFIELDSasmoDesk?.link(record, archiveLocale);
        if (deskLink) links.append(deskLink);
        record.assets.forEach(function (asset) { links.append(archiveLink(asset, record)); });

        const source = document.createElement("a");
        source.className = "archive-record-source";
        source.href = record.sourcePageUrl;
        source.target = "_blank";
        source.rel = "noopener noreferrer";
        source.textContent = record.sourceKind === "source-hosted-pdf" || record.sourceKind === "partner-paper" ? archiveText("sourcePage")
            : archiveText("lmsSource");
        source.setAttribute("aria-label", `${record.year} ${gradeText(record.grade)} ${source.textContent}`);
        row.append(label, links);
        if (record.sourceKind !== "official-lms") row.append(source);
        rows.append(row);
      });
      if (hasGradeSixPaper) {
        const sheet = document.createElement("a");
        const sheetUrl = new URL("./sasmo-g6-answer-sheet.html", window.location.href);
        sheetUrl.searchParams.set("year", year);
        sheetUrl.searchParams.set("locale", archiveLocale);
        sheetUrl.searchParams.set("audience", requestedRole);
        const params = new URLSearchParams(window.location.search);
        if (params.getAll("study").length === 1 && params.get("study") === "1") {
          const grades = params.getAll("studyGrade");
          if (grades.length === 1 && /^(?:[3-9]|1[0-2])$/u.test(grades[0])) {
            sheetUrl.searchParams.set("study", "1");
            sheetUrl.searchParams.set("studyGrade", grades[0]);
          }
        }
        sheet.href = sheetUrl.pathname.split("/").pop() + sheetUrl.search;
        sheet.className = "archive-answer-sheet-link";
        sheet.textContent = archiveText("archiveAnswerSheet");
        sheet.setAttribute("aria-label", archiveText("archiveSheetAria", { year }));
        rows.append(sheet);
        const officialResults = window.GFIELDSASMOMockCatalog?.officialResultsFor(Number(year), archiveLocale);
        if (officialResults) {
          const resultLink = document.createElement("a");
          resultLink.className = "archive-official-result-link";
          resultLink.href = officialResults.url;
          resultLink.target = "_blank";
          resultLink.rel = "noopener noreferrer";
          resultLink.textContent = officialResults.label;
          resultLink.setAttribute("aria-label", officialResults.ariaLabel);
          resultLink.dataset.officialResultsYear = year;
          rows.append(resultLink);
        }
        if (Number(year) === 2026) renderAwardCriteria(rows, archiveLocale);
      }
      section.append(header, rows);
      list.append(section);
    });
    list.dataset.ready = "true";
    renderArchiveRouteNotice(records);
    if (!archiveYearScrollDone && requestedArchiveYears.length === 1 && requestedArchiveYear && /^\d{4}$/u.test(requestedArchiveYear)) {
      archiveYearScrollDone = true;
      const requestedRecord = records.some(record => Number(record.year) === Number(requestedArchiveYear)
        && (record.grade === 6 || record.grades?.includes(6))
        && record.assets.some(asset => ["p", "ps", "pa", "print-paper"].includes(asset.type)));
      const requestedCard = requestedRecord && state.archiveGrade === "6"
        ? Array.from(list.querySelectorAll(".archive-year-card")).find(card => card.dataset.archiveYear === requestedArchiveYear)
        : null;
      if (requestedCard) window.requestAnimationFrame(function () { requestedCard.scrollIntoView({ block: "start", behavior: "instant" }); });
    }
  }

  async function loadPublicArchive() {
    const status = document.getElementById("archive-status");
    try {
      const response = await fetch("./competition/sasmo-k12-public-archive.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!validPublicArchive(data)) throw new Error("invalid archive metadata");
      publicArchive = data;
      archiveLoadState = "ready";
      window.GFIELDSasmoDesk?.archive(visibleArchiveRecords(true), archiveLocale);
      renderArchiveFilter();
      renderPublicArchive();
    } catch (error) {
      archiveLoadState = error && error.message === "invalid archive metadata" ? "invalid" : "error";
      document.getElementById("archive-summary").textContent = "";
      status.textContent = archiveLoadState === "invalid" ? archiveText("invalidError") : archiveText("error");
      document.getElementById("archive-year-list").dataset.ready = "error";
    }
  }
  function updateGoal(goalId) {
    if (!goals[goalId]) return;
    state.goal = goalId;
    document.querySelectorAll("[data-goal]").forEach(function (button) {
      const selected = button.dataset.goal === goalId;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    const active = document.getElementById(`goal-${goalId}`);
    document.getElementById("goal-detail").setAttribute("aria-labelledby", active.id);
    document.getElementById("goal-title").textContent = goals[goalId].title;
    document.getElementById("goal-description").textContent = goals[goalId].description;
    renderJourney();
  }
  function updateLevel(level) {
    if (!levels.some(function (candidate) { return String(candidate) === String(level); })) return;
    state.level = String(level);
    renderLevels();
    updateOfficialLink();
    renderDiagnosticEvidence();
    updateRole(state.role);
  }
  function updateRole(roleId) {
    if (!roles[roleId]) return;
    state.role = roleId;
    document.querySelectorAll("[data-role]").forEach(function (button) {
      const selected = button.dataset.role === roleId;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    const role = roles[roleId];
    const active = document.getElementById(`role-${roleId}`);
    document.getElementById("role-panel").setAttribute("aria-labelledby", active.id);
    document.getElementById("role-kicker").textContent = role.kicker;
    document.getElementById("role-title").textContent = role.title;
    document.getElementById("role-description").textContent = role.description;
    document.getElementById("role-preview-kicker").textContent = role.previewKicker;
    document.getElementById("role-preview-note").textContent = role.previewNote;
    const primaryLink = document.getElementById("role-primary-link");
    const availability = document.getElementById("role-availability");
    const liveGradeSix = state.level === "G6";
    primaryLink.href = liveGradeSix ? role.href : "#past-papers";
    primaryLink.innerHTML = liveGradeSix
      ? `${role.cta} <span aria-hidden="true">→</span>`
      : `${levelLabel(state.level)} 기출 자료 확인 <span aria-hidden="true">→</span>`;
    availability.textContent = liveGradeSix
      ? role.liveNote
      : `${levelLabel(state.level)} 직접 체험 문항은 검수 중 · 확인된 외부 기출 링크부터 제공합니다.`;
    const features = document.getElementById("role-features");
    features.replaceChildren();
    role.features.forEach(function (feature) {
      const item = document.createElement("li");
      const title = document.createElement("strong");
      const detail = document.createElement("span");
      title.textContent = feature.title;
      detail.textContent = feature.detail;
      item.append(title, detail);
      features.append(item);
    });
    renderJourney();
  }
  function moveTab(event, selector, updater, dataName) {
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
    if (!keys.includes(event.key)) return;
    const buttons = Array.from(document.querySelectorAll(selector));
    const current = buttons.indexOf(event.target);
    if (current < 0) return;
    event.preventDefault();
    let next = current;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (current - 1 + buttons.length) % buttons.length;
    else next = (current + 1) % buttons.length;
    buttons[next].focus();
    updater(buttons[next].dataset[dataName]);
  }
  function bindEvents() {
    document.addEventListener("click", function (event) {
      const archiveLanguage = event.target.closest("[data-archive-locale]");
      const level = event.target.closest("[data-level]");
      const goal = event.target.closest("[data-goal]");
      const role = event.target.closest("[data-role]");
      const roleJump = event.target.closest("[data-role-jump]");
      if (archiveLanguage) setArchiveLocale(archiveLanguage.dataset.archiveLocale);
      if (level) updateLevel(level.dataset.level);
      if (goal) updateGoal(goal.dataset.goal);
      if (role) updateRole(role.dataset.role);
      if (roleJump) updateRole(roleJump.dataset.roleJump);
    });
    document.getElementById("archive-grade-filter").addEventListener("change", function (event) {
      state.archiveGrade = event.target.value;
      const url = new URL(window.location.href);
      if (state.archiveGrade === "all") url.searchParams.set("grade", "all");
      else url.searchParams.set("grade", state.archiveGrade);
      window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
      renderPublicArchive();
    });
    document.getElementById("diagnostic-year").addEventListener("change", function (event) {
      state.diagnosticYear = Number(event.target.value);
      renderDiagnosticEvidence();
    });
    document.addEventListener("keydown", function (event) {
      if (event.target.matches("[data-level]")) moveTab(event, "[data-level]", updateLevel, "level");
      if (event.target.matches("[data-goal]")) moveTab(event, "[data-goal]", updateGoal, "goal");
      if (event.target.matches("[data-role]")) moveTab(event, "[data-role]", updateRole, "role");
    });
  }
  function initialize() {
    renderArchiveChrome();
    renderDomains();
    renderSourceInventory();
    renderDiagnosticEvidence();
    loadPublicArchive();
    renderLevels();
    updateOfficialLink();
    updateGoal(state.goal);
    updateRole(state.role);
    bindEvents();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
})();
