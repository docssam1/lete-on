(function () {
  "use strict";
  const roadmap = window.GFIELDBoardingGradeRoadmap;
  const analyzer = window.GFIELDPaperReviewAnalysis;
  const historyEngine = window.GFIELDAMCScoreHistory;
  const paperLibrary = window.GFIELDAMCOriginalPaperLibrary;
  const kangarooLibrary = window.GFIELDKangarooPaperLibrary;
  const kangarooAnswerKey = window.GFIELDKangarooAnswerKey;
  const kangarooPractice = window.GFIELDKangarooPaperPractice;
  const practiceCompletion = window.GFIELDSimilarPracticeCompletion;
  const answerKeyReference = window.GFIELDAMCOriginalAnswerKeyReference;
  const itemConceptReference = window.GFIELDAMCOriginalItemConceptReference;
  const localRecords = window.GFIELDLocalLearningRecord;
  if (!roadmap || !analyzer) return;
  const $ = function (id) { return document.getElementById(id); };
  const alertVersions = Object.create(null);
  const params = new URLSearchParams(location.search);
  let grade = roadmap.getGrade(params.get("grade")) ? Number(params.get("grade")) : 7;
  let programId = params.get("program") || "";
  let kangarooYear = kangarooLibrary?.years.includes(Number(params.get("year"))) ? Number(params.get("year")) : kangarooLibrary?.years[0];
  let kangarooManual = false;
  const kangarooKeys = new Map();
  const kangarooDraftCache = new Map();
  const kangarooDraftStoragePrefix = "gfield-kangaroo-answer-draft:v1:";
  let keyReadVersion = 0;
  let keyState = null;
  const reviewGradeLabel = $("review-grade-label");
  const reviewGradeHome = reviewGradeLabel.parentElement;
  const statuses = [{ id: "unmarked", title: "표시 안 함" }, { id: "correct", title: "O · 맞힘" }, { id: "wrong", title: "X · 틀림" }, { id: "blank", title: "미응답 · 답안 공란" }];
  const reasons = [{ id: "none", title: "이유 선택" }, { id: "concept", title: "개념" }, { id: "approach", title: "접근 아이디어" }, { id: "calculation", title: "계산" }, { id: "reading", title: "조건 읽기" }, { id: "time", title: "시간" }];
  const blankReasons = [{ id: "none", title: "이유 선택" }, { id: "time", title: "시간 부족" }, { id: "skipped", title: "건너뜀" }, { id: "could-not-start", title: "시작 못 함" }];
  const answerChoices = [{ id: "", title: "미입력" }, { id: "A", title: "A" }, { id: "B", title: "B" }, { id: "C", title: "C" }, { id: "D", title: "D" }, { id: "E", title: "E" }];
  let scoreHistory = [];
  let lastDiagnostic = null;
  let lastKangarooGrading = null;
  let lastOverviewContext = null;
  let lastAutoGradeSummary = null;
  let lastAutoGradeScope = null;
  let lastSavedDiagnosticId = null;
  let savedDiagnosticAnnouncementVersion = 0;
  let diagnosticSaveStatusVersion = 0;
  let historySuccessVersion = 0;
  function setText(id, value) { $(id).textContent = value; }
  function showAlert(id, message) {
    const region = $(id);
    const version = (alertVersions[id] || 0) + 1;
    alertVersions[id] = version;
    region.hidden = false;
    region.textContent = "";
    window.requestAnimationFrame(function () { if (alertVersions[id] === version) region.textContent = message; });
  }
  function clearAlert(id) {
    alertVersions[id] = (alertVersions[id] || 0) + 1;
    $(id).hidden = true;
    $(id).textContent = "";
  }
  function announceSavedDiagnostic(message) {
    const region = $("saved-diagnostic-announcement");
    const version = ++savedDiagnosticAnnouncementVersion;
    region.textContent = "";
    window.requestAnimationFrame(function () {
      if (version === savedDiagnosticAnnouncementVersion) region.textContent = message;
    });
  }
  function announceDiagnosticSaveStatus(message) {
    const region = $("diagnostic-save-status");
    const version = ++diagnosticSaveStatusVersion;
    region.textContent = "";
    window.requestAnimationFrame(function () {
      if (version === diagnosticSaveStatusVersion) region.textContent = message;
    });
  }
  function reviewFormats() {
    const formats = roadmap.competitionOptions(8).filter(function (entry) { return ["amc8", "amc10", "amc12", "aime"].includes(entry.id); });
    const legacy = roadmap.competitionOptions(grade).find(function (entry) { return entry.id === params.get("program") && ["sasmo", "kangaroo"].includes(entry.id); });
    return legacy ? formats.concat(legacy) : formats;
  }
  function selectedFormat() { return reviewFormats().find(function (entry) { return entry.id === programId; }); }
  function selectedPaperFormat(format) {
    if (!format) return null;
    const archive = paperLibrary && paperLibrary.archiveFor(format.id);
    const selectedYear = archive ? Number($("archive-year").value || params.get("year")) : NaN;
    if (archive && Number.isInteger(selectedYear)) return paperLibrary.formatFor(format.id, selectedYear, $("archive-form").value || params.get("form") || "");
    const paper = { title: format.title, itemCount: format.itemCount, durationMinutes: null, scoring: null, rawOnly: false, formatNote: "" };
    const voided = format.id === "kangaroo" ? selectedKangarooPaper()?.officialKey?.voidedQuestions : null;
    if (voided?.length) paper.scoreAdjustment = { pointsByQuestion: Object.fromEntries(voided.map(number => [number, 0])) };
    return paper;
  }
  function syncExamFlow() {
    const flow = $("exam-flow");
    if (!flow) return;
    const format = selectedFormat();
    if (!format) { flow.hidden = true; return; }
    flow.hidden = false;
    const locale = window.GFIELDContentI18n?.current() || "ko";
    const copy = locale.startsWith("en")
      ? { stages: ["Choose paper", "Enter answers", "Review result"], choose: "Choose a paper and confirm its instructions.", solve: "Enter your answers, then submit for a paper-specific review.", result: "Your paper result and review are ready.", count: (total, done) => `${done} of ${total} answered`, label: "Selected paper" }
      : locale.startsWith("zh")
        ? { stages: ["选择试卷", "填写答案", "查看结果"], choose: "选择试卷并确认考试说明。", solve: "填写答案后提交，查看本试卷的诊断。", result: "本试卷的成绩与复习结果已生成。", count: (total, done) => `已答 ${done} / ${total} 题`, label: "当前试卷" }
        : { stages: ["시험지 선택", "답안 입력", "결과 확인"], choose: "시험지를 고르고 시험 안내를 확인하세요.", solve: "답을 입력한 뒤 제출하면 이 시험 기준으로 진단합니다.", result: "선택한 시험의 채점 결과와 복습 내용을 확인하세요.", count: (total, done) => `${total}문항 중 ${done}문항 입력`, label: "선택한 시험" };
    const paper = format.id === "kangaroo" ? selectedKangarooPaper() : null;
    const year = paper?.year ?? Number($("archive-year")?.value || params.get("year"));
    const form = $("archive-form")?.value || params.get("form") || "";
    let identity = paper ? kangarooPaperTitle(paper) : paperLibrary?.paperTitle(format.id, year, form, locale);
    if (!identity) identity = format.id === "aime" ? "AIME" : format.id.toUpperCase();
    if (paper) identity = `${identity} · Grade ${paper.form}`;
    else if (Number.isInteger(year) && year > 0 && paperLibrary?.archiveFor(format.id) && !String(identity || "").startsWith(String(year))) identity = `${year} ${identity}${form ? ` · ${form}` : ""}`;
    $("exam-flow-title").textContent = identity;
    flow.querySelector(".exam-flow-kicker").textContent = copy.label;
    $("exam-flow-title").setAttribute("aria-label", `${copy.label}: ${identity}`);
    const list = $("paper-mark-list");
    const answerFields = Array.from(list.querySelectorAll('[data-field="answer"]'));
    const answered = answerFields.filter(node => String(node.value || "").trim() !== "").length;
    const statusesMarked = Array.from(list.querySelectorAll('[data-field="status"]')).filter(node => node.value !== "unmarked").length;
    const total = answerFields.length || list.children.length || (selectedPaperFormat(format)?.itemCount || format.itemCount || 0);
    const reportVisible = !document.querySelector(".review-report").hidden;
    const originalExam = window.GFIELDOriginalPaperExam;
    const hasStarted = Boolean(originalExam?.isRunning?.() || answered || statusesMarked);
    const phase = reportVisible ? "result" : hasStarted ? "solve" : "pick";
    flow.dataset.phase = phase;
    const labels = { pick: copy.choose, solve: copy.solve, result: copy.result };
    $("exam-flow-next").textContent = labels[phase];
    $("exam-flow-count").textContent = phase === "pick" ? `${total} ${locale.startsWith("en") ? "questions" : locale.startsWith("zh") ? "题" : "문항"}` : copy.count(total, answered);
    const fill = $("exam-flow-gauge-fill");
    fill.style.width = `${phase === "result" ? 100 : phase === "solve" && total ? Math.min(96, Math.round(answered / total * 100)) : 0}%`;
    flow.querySelectorAll("[data-step]").forEach(node => {
      const step = node.dataset.step;
      node.dataset.state = step === "pick" && phase === "pick" || step === "solve" && phase === "solve" || step === "result" && phase === "result"
        ? "now"
        : ["pick", "solve", "result"].indexOf(step) < ["pick", "solve", "result"].indexOf(phase) ? "done" : "todo";
      node.querySelector("span").textContent = copy.stages[["pick", "solve", "result"].indexOf(step)];
    });
    const submitHint = $("review-submit-hint");
    if (submitHint) {
      submitHint.textContent = locale.startsWith("en") ? `${answered} of ${total} answers entered.` : locale.startsWith("zh") ? `已填写 ${answered} / ${total} 题。` : `${total}문항 중 ${answered}문항의 답을 입력했어요.`;
    }
  }
  function option(value, title) { const node = document.createElement("option"); node.value = value; node.textContent = title; return node; }
  function syncArchiveLabels(format) {
    const year = Number($("archive-year").value);
    const formSelect = $("archive-form");
    const locale = window.GFIELDContentI18n?.current() || "ko";
    const title = paperLibrary?.paperTitle(format.id, year, formSelect.value, locale);
    if (!title) return;
    formSelect.dataset.contentOriginal = "";
    Array.from(formSelect.options).forEach(function (choice) {
      const label = paperLibrary.formLabel(format.id, year, choice.value, locale);
      if (choice.textContent !== label) choice.textContent = label;
    });
    const memo = $("review-paper-label");
    if (!memo.value.trim() || memo.value === memo.dataset.archiveDefault) memo.value = title;
    memo.dataset.archiveDefault = title;
  }
  const kangarooCopy = {
    ko: { instructions: "시험지를 풀고 답을 입력한 뒤 채점하세요.", grade: "학생 학년", year: "연도", date: "풀이 날짜", options: "채점 옵션", tabDraft: "자동 채점 답안은 이 탭에만 임시 저장돼요.",
      paper: "시험지 열기 ↗", printEditionSource: "미국판 문항 ↗", solutions: "해설 열기 ↗", scoring: "Math Kangaroo 채점 기준 ↗",
      score: "내 점수", adjustedScore: "지필드 진단 점수", voided: "무효 문항", scoreNote: "직접 표시한 정답에 문항별 3·4·5점 배점을 적용했어요.",
      key: "공식 정답표 PDF ↗", load: "PDF 불러오기", ready: year => `${year}년 공식 정답표를 불러왔어요.`,
      waiting: "공식 정답표 PDF를 불러와 입력한 답을 채점하세요.", reading: "정답표를 읽고 있어요.",
      wrongYear: "다른 연도의 정답표예요. 선택한 연도의 PDF를 불러와 주세요.",
      mawhiba: { name: "사우디판", key: "사우디 공식 정답표 PDF ↗", wrongEdition: "위의 사우디 공식 정답표를 불러오세요." },
      cyprus: { name: "원본", key: "공식 정답표 PDF ↗", wrongEdition: "위의 공식 정답표를 불러오세요." },
      invalid: "이 PDF를 확인할 수 없어요. 위의 공식 정답표를 다시 내려받아 주세요.",
      manual: "채점 결과 직접 표시", auto: "답안으로 채점", gradeAction: "채점하기", results: "결과 보기",
      graded: ({correctCount, wrongCount, blankCount}) => `공식 정답표로 채점했어요. 정답 ${correctCount} · 오답 ${wrongCount} · 미응답 ${blankCount}.`,
      autoScore: "공식 정답표와 대조한 뒤 문항별 3·4·5점 배점을 적용했어요.",
      answers: items => `${items}문항 · A–E에서 답을 고르세요. 빈칸은 미응답으로 채점해요.`,
      band: (start, end, weight) => `${start}–${end}번 · 각 ${weight}점` },
    en: { instructions: "Complete the paper, enter your answers, then score them.", grade: "Student grade", year: "Year", date: "Practice date", options: "Scoring options", tabDraft: "Automatic-scoring answers stay temporarily in this tab only.",
      paper: "Open paper ↗", printEditionSource: "US question ↗", solutions: "Open solutions ↗", scoring: "Math Kangaroo scoring ↗",
      score: "Your score", adjustedScore: "GFIELD review score", voided: "Voided question", scoreNote: "Your marked correct answers are worth 3, 4 or 5 points each.",
      key: "Official answer key PDF ↗", load: "Open PDF", ready: year => `The official ${year} answer key is ready.`,
      waiting: "Open the official answer key PDF to score your answers.", reading: "Reading the answer key…",
      wrongYear: "This answer key is for a different year. Open the PDF for the year you selected.",
      mawhiba: { name: "Mawhiba edition", key: "Mawhiba official answer key PDF ↗", wrongEdition: "Open the Mawhiba answer key above." },
      cyprus: { name: "Original paper", key: "Official answer key PDF ↗", wrongEdition: "Open the official answer key above." },
      invalid: "This PDF could not be verified. Download the official answer key above and try again.",
      manual: "Mark answers yourself", auto: "Score from answers", gradeAction: "Score answers", results: "See results",
      graded: ({correctCount, wrongCount, blankCount}) => `Scored with the official key. Correct ${correctCount} · incorrect ${wrongCount} · blank ${blankCount}.`,
      autoScore: "The official key was used to score each question at 3, 4 or 5 points.",
      answers: items => `${items} questions · Choose A–E. Blank responses receive no points.`,
      band: (start, end, weight) => `Questions ${start}–${end} · ${weight} points each` },
    "zh-Hans": { instructions: "完成试卷后，输入答案并评分。", grade: "学生年级", year: "年份", date: "练习日期", options: "评分选项", tabDraft: "自动评分答案仅暂存在此标签页。",
      paper: "打开试卷 ↗", printEditionSource: "美国版题目 ↗", solutions: "打开解答 ↗", scoring: "Math Kangaroo 评分规则 ↗",
      score: "你的分数", adjustedScore: "GFIELD诊断分数", voided: "不计分题目", scoreNote: "每道标记为答对的题目按原卷计3分、4分或5分。",
      key: "官方答案表 PDF ↗", load: "打开 PDF", ready: year => `已读入 ${year} 年官方答案表。`,
      waiting: "打开官方答案表 PDF，为你的答案评分。", reading: "正在读取答案表……",
      wrongYear: "此答案表属于其他年份。请打开所选年份的 PDF。",
      mawhiba: { name: "沙特版", key: "沙特版官方答案表 PDF ↗", wrongEdition: "请载入上方的沙特版官方答案表。" },
      cyprus: { name: "原卷", key: "官方答案表 PDF ↗", wrongEdition: "请载入上方的官方答案表。" },
      invalid: "无法核实此 PDF。请从上方下载官方答案表后重试。",
      manual: "手动标记结果", auto: "按答案评分", gradeAction: "评分", results: "查看结果",
      graded: ({correctCount, wrongCount, blankCount}) => `已按官方答案表评分。答对 ${correctCount} · 答错 ${wrongCount} · 未作答 ${blankCount}。`,
      autoScore: "对照官方答案表，按每题3分、4分或5分计分。",
      answers: items => `${items} 题 · 请选择 A 至 E。空白答案不得分。`,
      band: (start, end, weight) => `第 ${start}–${end} 题 · 每题 ${weight} 分` }
  };
  function kangarooLabels() {
    const locale = window.GFIELDContentI18n?.current() || "ko";
    return kangarooCopy[locale === "en-SG" ? "en" : locale] || kangarooCopy.ko;
  }
  function selectedKangarooPaper() { return kangarooLibrary?.paperFor(grade, kangarooYear); }
  function kangarooDraftIdentity(paper) {
    if (!paper) return null;
    return [grade, paper.year, paper.form, paper.officialKey ? paper.printPublisher : "us"].join(":");
  }
  function kangarooDraftStorageKey(identity) { return kangarooDraftStoragePrefix + identity; }
  function validKangarooDraft(answers, count) {
    return Array.isArray(answers) && answers.length === count && answers.every(answer => typeof answer === "string" && (answer === "" || /^[A-E]$/.test(answer)));
  }
  function readKangarooDraft(identity, count) {
    if (!identity) return null;
    if (kangarooDraftCache.has(identity)) return kangarooDraftCache.get(identity);
    try {
      const value = JSON.parse(sessionStorage.getItem(kangarooDraftStorageKey(identity)) || "null");
      if (!validKangarooDraft(value, count)) return null;
      return value;
    } catch (_error) { return null; }
  }
  function persistKangarooDraft() {
    if (selectedFormat()?.id !== "kangaroo" || kangarooManual) return;
    const paper = selectedKangarooPaper(), key = kangarooDraftIdentity(paper), rows = Array.from($("paper-mark-list").children);
    const expected = selectedPaperFormat(selectedFormat())?.itemCount;
    if (!key || !expected || rows.length !== expected) return;
    const answers = rows.map(row => {
      const input = row.querySelector('[data-field="answer"]');
      return !input || input.disabled || !/^[A-E]$/.test(input.value) ? "" : input.value;
    });
    kangarooDraftCache.set(key, answers);
    try { sessionStorage.setItem(kangarooDraftStorageKey(key), JSON.stringify(answers)); } catch (_error) {}
  }
  function restoreKangarooDraft() {
    const paper = selectedKangarooPaper(), key = kangarooDraftIdentity(paper), rows = Array.from($("paper-mark-list").children);
    const itemCount = selectedPaperFormat(selectedFormat())?.itemCount;
    const answers = readKangarooDraft(key, itemCount);
    if (!answers || rows.length !== itemCount) return;
    rows.forEach((row, index) => {
      const input = row.querySelector('[data-field="answer"]');
      if (input && !input.disabled && /^[A-E]$/.test(answers[index])) input.value = answers[index];
    });
    syncChoiceButtons();
  }
  function selectedKangarooPractice(number) {
    const paper = selectedKangarooPaper();
    return kangarooPractice?.referenceFor(paper?.year, paper?.form, number);
  }
  function kangarooPracticeCompletionIdentity(paper) {
    if (!paper || !kangarooPractice || !practiceCompletion) return null;
    const publisher = kangarooPractice.editionFor(paper.year, paper.form)?.publisher || "us";
    const printedPublisher = paper.officialKey ? paper.printPublisher : "us";
    if (printedPublisher !== publisher) return null;
    const scope = practiceCompletion.kangaroo(paper.year, paper.form, publisher);
    return scope ? { year: paper.year, form: paper.form, publisher: publisher, scope: scope } : null;
  }
  function kangarooPracticeCompletionScope(node) {
    if (!practiceCompletion || !node?.dataset.kangarooCompletionYear) return null;
    return practiceCompletion.kangaroo(Number(node.dataset.kangarooCompletionYear), node.dataset.kangarooCompletionForm, node.dataset.kangarooCompletionPublisher);
  }
  function kangarooKeyScope(paper) {
    return paper.officialKey ? `${paper.year}:${paper.form}:${paper.printPublisher}` : paper.year;
  }
  function kangarooKeySource(paper) {
    return paper.officialKey?.url || kangarooAnswerKey?.sourceFor(paper.year);
  }
  function selectedKangarooAnswers() {
    const paper = selectedKangarooPaper();
    const band = kangarooLibrary.bandFor(grade);
    const uploaded = paper && kangarooKeys.get(kangarooKeyScope(paper))?.[band];
    if (uploaded) return uploaded;
    if (paper?.officialKey?.band === band && Array.isArray(paper.officialKey.answers)) return paper.officialKey.answers;
    return kangarooAnswerKey?.answersForPaper?.(paper, band) || null;
  }
  function kangarooPaperTitle(paper) {
    return paper.title;
  }
  function renderKangarooKeyControls() {
    const labels = kangarooLabels();
    const paper = selectedKangarooPaper();
    const source = kangarooKeySource(paper);
    const edition = paper.officialKey && labels[paper.printPublisher];
    const scope = kangarooKeyScope(paper);
    const hasAnswers = Boolean(selectedKangarooAnswers());
    const hasCurrentStatus = keyState?.scope === scope;
    $("kangaroo-grading-summary").textContent = labels.options;
    $("kangaroo-key-source").href = source || "#";
    setText("kangaroo-key-source", edition?.key ?? labels.key);
    setText("kangaroo-key-open", labels.load);
    setText("kangaroo-mode", kangarooManual ? labels.auto : labels.manual);
    document.querySelector(".kangaroo-key-actions").hidden = !source;
    $("kangaroo-key-open").hidden = kangarooManual;
    const keyMessage = hasCurrentStatus
      ? keyState.message === "loaded" ? labels.ready(kangarooYear) : edition?.[keyState.message] ?? labels[keyState.message]
      : labels.waiting;
    setText("kangaroo-key-state", keyMessage);
    $("kangaroo-key-state").hidden = !hasCurrentStatus && (hasAnswers || kangarooManual);
    if (!hasAnswers && !kangarooManual) $("kangaroo-grading-options").open = true;
    const submit = document.querySelector(".review-form-actions button[type=submit]");
    submit.dataset.contentOriginal = "";
    submit.textContent = kangarooManual ? labels.results : labels.gradeAction;
    updateReviewSourceNote(selectedFormat());
  }
  function kangarooRankNote(paper, score) {
    const reference = paper && !paper.officialKey && Number.isInteger(score) && window.GFIELDKangarooRankReference?.referenceFor(paper.year, grade, score);
    if (!reference) return null;
    const locale = document.documentElement.lang || "ko";
    const lexicon = locale.startsWith("en")
      ? { exact: (rank, percentile) => `U.S. national rank ${rank} · percentile ${percentile}`, missing: "The U.S. score table does not list this score.",
          source: "U.S. score table ↗",
          crosscheck: percentile => `The national PDF also lists ${percentile}. Official state tables agree on the national percentile shown here.`, crosscheckSource: "Massachusetts score table ↗",
          awardMatch: rank => `Same score on the winners list · U.S. national rank ${rank}`, awardMissing: "This score does not appear in the U.S. top 20 ranks.", awardSource: "U.S. winners list ↗" }
      : locale.startsWith("zh")
      ? { exact: (rank, percentile) => `美国全国第 ${rank} 名 · 百分位数 ${percentile}`, missing: "美国全国成绩表未列出该分数。",
          source: "美国全国成绩表 ↗",
          crosscheck: percentile => `全国成绩表还列有 ${percentile}。此处显示的全国百分位数已与州级官方表格核对。`, crosscheckSource: "马萨诸塞州成绩表 ↗",
          awardMatch: rank => `获奖名单中的同分名次 · 美国全国第 ${rank} 名`, awardMissing: "美国全国前20名中未列出该分数。", awardSource: "美国获奖名单 ↗" }
      : { exact: (rank, percentile) => `미국 전국 ${rank}위 · 백분위 ${percentile}`, missing: "미국 전국 점수표에 이 점수가 없어요.",
          source: "미국 전국 점수표 ↗",
          crosscheck: percentile => `전국표에는 백분위 ${percentile}도 적혀 있어요. 이 화면의 값은 주별 공식 표의 전국 백분위와 대조했어요.`, crosscheckSource: "매사추세츠주 점수표 ↗",
          awardMatch: rank => `미국 전국 수상자 표의 같은 점수 · ${rank}위`, awardMissing: "미국 전국 1–20위 표에 같은 점수가 없어요.", awardSource: "미국 전국 수상자 표 ↗" };
    let text;
    if (reference.rankOnly) text = reference.rank == null ? lexicon.awardMissing : lexicon.awardMatch(reference.rank);
    else if (reference.rank == null) text = lexicon.missing;
    else text = lexicon.exact(reference.rank, reference.percentile);
    const note = document.createElement("p");
    note.id = "official-percentile-result";
    note.className = "score-estimate-note";
    note.dataset.contentOriginal = "";
    const link = document.createElement("a");
    link.href = reference.sourceUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = reference.rankOnly ? lexicon.awardSource : lexicon.source;
    note.append(`${reference.year} · Grade ${reference.grade} · ${text} `, link);
    if (reference.percentileCrosscheck) {
      const crosscheckLink = document.createElement("a");
      crosscheckLink.href = reference.percentileCrosscheck.sourceUrl;
      crosscheckLink.target = "_blank";
      crosscheckLink.rel = "noopener noreferrer";
      crosscheckLink.textContent = lexicon.crosscheckSource;
      note.append(" ", lexicon.crosscheck(reference.percentileCrosscheck.alternatePercentile), " ", crosscheckLink);
    }
    return note;
  }
  function renderKangarooPaperSources(format) {
    const section = $("kangaroo-paper-sources");
    const paper = format?.id === "kangaroo" ? selectedKangarooPaper() : null;
    const language = window.GFIELDContentI18n;
    const labels = kangarooLabels();
    const gradeText = reviewGradeLabel.firstChild;
    const isAime = format?.id === "aime";
    if (paper) {
      reviewGradeLabel.hidden = true;
      gradeText.textContent = labels.grade;
      $("review-grade").setAttribute("aria-label", labels.grade);
    } else {
      if (reviewGradeLabel.parentElement !== reviewGradeHome) reviewGradeHome.prepend(reviewGradeLabel);
      reviewGradeLabel.hidden = isAime;
      gradeText.textContent = language?.text("학년별 비교") || "학년별 비교";
      $("review-grade").removeAttribute("aria-label");
    }
    $("kangaroo-grade-label").textContent = labels.grade;
    $("kangaroo-year-label").textContent = labels.year;
    const gradeButtons = $("kangaroo-grade-buttons");
    if (!gradeButtons.childElementCount) {
      for (let studentGrade = 3; studentGrade <= 12; studentGrade += 1) {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.kangarooGrade = String(studentGrade);
        button.addEventListener("click", function () {
          if (studentGrade === grade) return;
          changeReviewGrade(studentGrade);
          gradeButtons.querySelector(`[data-kangaroo-grade="${studentGrade}"]`)?.focus();
        });
        gradeButtons.append(button);
      }
    }
    gradeButtons.querySelectorAll("button").forEach(function (button) {
      const studentGrade = Number(button.dataset.kangarooGrade);
      button.textContent = String(studentGrade);
      const locale = window.GFIELDContentI18n?.current() || "ko";
      const gradeName = locale === "en" || locale === "en-SG" ? `Grade ${studentGrade}` : locale === "zh-Hans" ? `${studentGrade}年级` : `${studentGrade}학년`;
      button.setAttribute("aria-label", gradeName);
      button.setAttribute("aria-pressed", String(studentGrade === grade));
    });
    const archiveTitle = paperLibrary?.archiveFor(format?.id)?.title;
    const pastPapersHeading = archiveTitle ? archiveTitle + " 기출" : "AMC · AIME 기출";
    setText("review-program-heading", paper ? "Math Kangaroo" : language?.text(pastPapersHeading) || pastPapersHeading);
    setText("review-program-instructions", paper ? labels.instructions : language?.text("대회와 회차를 선택해 시험지를 풀고 답을 입력하세요.") || "대회와 회차를 선택해 시험지를 풀고 답을 입력하세요.");
    document.querySelector(".paper-library").hidden = Boolean(paper);
    const settingsTitle = isAime ? "풀이 기록 설정" : "학년별 비교·풀이 기록 설정";
    document.querySelector("#review-extra-options > summary").textContent = paper ? labels.date
      : language?.text(settingsTitle) || settingsTitle;
    section.hidden = !paper;
    if (!paper) {
      const submit = document.querySelector(".review-form-actions button[type=submit]");
      if (submit.hasAttribute("data-content-original")) {
        submit.removeAttribute("data-content-original");
        submit.textContent = language?.text("결과 보기") || "결과 보기";
      }
      return;
    }
    setText("kangaroo-paper-title", kangarooPaperTitle(paper));
    const yearList = $("kangaroo-years");
    if (!yearList.childElementCount) kangarooLibrary.years.forEach(function (year) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "paper-choice";
      button.dataset.kangarooYear = String(year);
      button.textContent = String(year);
      yearList.append(button);
    });
    const history = localRecords?.storage.loadCompetitionDiagnosticHistory(grade, "kangaroo") || [];
    yearList.querySelectorAll("button").forEach(function (button) {
      const year = Number(button.dataset.kangarooYear);
      const yearPaper = kangarooLibrary.paperFor(grade, year);
      const edition = yearPaper.officialKey ? yearPaper.printPublisher : undefined;
      const result = history.find(record => record.paper?.year === year && record.paper.form === paper.form &&
        record.paper.edition === edition && record.paper.points != null);
      button.setAttribute("aria-pressed", String(year === paper.year));
      button.classList.toggle("is-complete", Boolean(result));
      button.textContent = String(year);
      if (result) {
        const badge = document.createElement("span");
        badge.className = "paper-complete-badge";
        badge.textContent = `✓ ${result.paper.points}/${result.paper.max}`;
        button.append(badge);
      }
    });
    $("kangaroo-paper").href = localKangarooQuestion(paper);
    $("kangaroo-paper").hidden = Boolean(paper.officialKey);
    const printEdition = $("kangaroo-print-edition");
    printEdition.hidden = !paper.officialKey;
    printEdition.classList.toggle("archive-print-link", Boolean(paper.officialKey));
    if (paper.officialKey) printEdition.href = localKangarooQuestion(paper);
    else printEdition.removeAttribute("href");
    printEdition.textContent = labels.paper;
    const note = paper.printEditionNote;
    const noteElement = $("kangaroo-print-edition-note");
    const noteLink = noteElement.querySelector("a");
    noteElement.hidden = !note;
    if (note) {
      const locale = kangarooReviewLocale();
      const noteCopy = noteElement.querySelector("span");
      noteCopy.textContent = note.text[locale];
      if (note.options) appendSolutionMath(noteCopy, " " + note.options, locale);
      noteLink.hidden = !note.url;
      if (note.url) {
        noteLink.href = note.url;
        noteLink.textContent = labels.printEditionSource;
      } else {
        noteLink.removeAttribute("href");
      }
      printEdition.setAttribute("aria-describedby", noteElement.id);
    } else {
      printEdition.removeAttribute("aria-describedby");
    }
    const solutions = $("kangaroo-solutions");
    // The worked board already contains our explanations for this whole paper.
    solutions.hidden = true;
    solutions.removeAttribute("href");
    setText("kangaroo-paper", labels.paper);
    setText("kangaroo-solutions", labels.solutions);
    const boardLink = $("kangaroo-worked-paper");
    boardLink.hidden = !selectedKangarooPractice(1);
    if (!boardLink.hidden) setKangarooBoardLink(boardLink, 1, kangarooReviewLocale());
    renderKangarooKeyControls();
  }
  function inLanguage(ko, en, zh) {
    const locale = window.GFIELDContentI18n?.current() || "ko";
    return locale.startsWith("en") ? en : locale.startsWith("zh") ? zh : ko;
  }
  function syncPaperHeading() {
    const program = selectedFormat()?.id;
    if (!paperLibrary?.archiveFor(program)) return;
    const years = paperLibrary.studyYearsFor(program);
    const recent = years.includes(Number($("archive-year").value));
    const single = program === "amc8";
    setText("paper-choice-title", !recent ? inLanguage("연도별 기출", "Papers by year", "历年试卷")
      : single ? inLanguage(`최근 ${years.length}회 기출`, `Last ${years.length} contests`, `最近${years.length}届试题`)
      : inLanguage(`최근 ${years.length}개년 기출`, `Past ${years.length} years`, `近${years.length}年试题`));
    setText("paper-choice-language", inLanguage("원본 시험지 · 영어", "Original paper · English", "原版试卷 · 英文"));
    $("paper-choice-schedule").hidden = !single || !years.includes(2020);
    setText("paper-choice-schedule", inLanguage(
      "일정 변경으로 2020년 11월 다음 시험은 2022년 1월에 열렸어요.",
      "The schedule changed. The next AMC 8 after November 2020 was in January 2022.",
      "因考试日期调整，2020年11月之后的下一届 AMC 8 于2022年1月举行。"));
  }
  function renderOfficialPaperSources(format) {
    renderKangarooPaperSources(format);
    const section = $("official-paper-sources");
    const picker = $("amc-archive-picker");
    if (!paperLibrary || !format) { section.hidden = true; picker.hidden = true; if (window.GFIELDPaperBookReader) window.GFIELDPaperBookReader.selectPaper(null); return; }
    const archive = paperLibrary.archiveFor(format.id);
    picker.hidden = !archive;
    if (archive) {
      const yearSelect = $("archive-year");
      const formSelect = $("archive-form");
      const responsePopulationField = $("archive-response-population-field");
      const responsePopulationSelect = $("archive-response-population");
      yearSelect.replaceChildren();
      archive.years.forEach(function (year) { yearSelect.append(option(String(year), String(year))); });
      const requestedYear = Number(params.get("year"));
      yearSelect.value = archive.years.includes(requestedYear) ? String(requestedYear) : String(archive.years[0]);
      const syncArchiveActions = function () {
        syncPaperHeading();
        const year = Number(yearSelect.value);
        const form = formSelect.value;
        const label = paperLibrary.paperTitle(format.id, year, form);
        const booklet = paperLibrary.officialBookletFor(format.id, year, form);
        $("archive-open-link").href = paperLibrary.archiveRoute(format.id, year, form);
        $("archive-open-link").textContent = "웹에서 시험지 보기 ↗";
        $("archive-print-link").href = booklet?.problems || paperLibrary.printRoute(format.id, year, form);
        $("archive-print-link").textContent = booklet?.problems ? "영어 원본 PDF ↗" : "영어 시험지 PDF ↗";
        if (window.GFIELDPaperBookReader) {
          window.GFIELDPaperBookReader.selectPaper({ language: params.get("paperLanguage") || "en", grade: grade, programId: format.id, year: year, form: form, title: label });
        }
        $("archive-answer-link").href = paperLibrary.answerRoute(format.id, year, form);
        $("archive-answer-link").textContent = "정답표 ↗";
        const officialSolutions = booklet?.solutions;
        $("archive-solutions-link").href = officialSolutions || paperLibrary.solutionsRoute(format.id, year, form);
        $("archive-solutions-link").textContent = officialSolutions ? "공식 해설 ↗" : "해설 보기 ↗";
      };
      const syncResponsePopulation = function () {
        const selectedForm = formSelect.value || "";
        const reference = window.GFIELDAMC10_12ItemResponseReference;
        const populations = reference && ["amc10", "amc12"].includes(format.id)
          ? reference.populationsFor(format.id, Number(yearSelect.value), selectedForm)
          : [];
        if (["amc10", "amc12"].includes(format.id) && populations.length > 1) {
          responsePopulationSelect.replaceChildren();
          populations.forEach(function (population) {
            const count = Number(population.respondentCount);
            const countLabel = Number.isFinite(count) && count > 0 ? ` · ${count.toLocaleString("ko-KR")}명` : "";
            const label = population.id === "taiwan" ? `대만 응시자 표본${countLabel}` : population.id === "global" ? `세계 응시자 표본${countLabel}` : population.id === "aime-qualifiers" ? `AIME 진출자 표본${countLabel}` : population.label;
            responsePopulationSelect.append(option(population.id, label));
          });
          responsePopulationSelect.value = populations.some(function (population) { return population.id === params.get("population"); }) ? params.get("population") : "global";
          responsePopulationField.hidden = false;
          responsePopulationField.querySelector("small").textContent = "별도 집단의 과거 응답 비율입니다. 학년별 미국 기준이나 현재 규준은 아닙니다.";
          responsePopulationField.childNodes[0].textContent = "응답 집단";
        } else {
          if (format.id === "amc8" && Number(yearSelect.value) === 2009) {
            responsePopulationSelect.replaceChildren(option("korea", "한국 참가자 표본 · 741명"), option("maa-national", "MAA 보고서 Table 8 · 151,367명"));
            responsePopulationSelect.value = params.get("population") === "maa-national" ? "maa-national" : "korea";
            responsePopulationField.childNodes[0].textContent = "2009 문항 응답 비교 집단";
            responsePopulationField.querySelector("small").textContent = "MAA Table 8 표본 수는 같은 보고서의 Table 1 수치(150,733명)와 다르게 적혀 있어요.";
          } else {
            responsePopulationSelect.replaceChildren(option("global", "세계 응시자 표본"));
            responsePopulationField.childNodes[0].textContent = "응답 비교 집단";
          }
          responsePopulationField.hidden = !(format.id === "amc8" && Number(yearSelect.value) === 2009);
        }
      };
      const syncArchiveRouteNote = function () {
        const year = Number(yearSelect.value);
        const archiveNote = $("archive-route-note");
        const showCorrection = format.id === "amc10" && year === 2016 && formSelect.value === "B";
        archiveNote.hidden = !showCorrection;
        archiveNote.textContent = showCorrection ? "정답표 확인: LIVE 인쇄용 답안 PDF의 18번은 B로 잘못 표기되어 있어요. LIVE 공개 정답표와 전문 풀이, MAA 해설 자료는 E가 정답임을 확인합니다. 아래 자동 채점도 E를 기준으로 합니다." : "";
      };
      const renderArchiveRoute = function () {
        const year = Number(yearSelect.value);
        const forms = paperLibrary.formsFor(format.id, year);
        $("archive-form-field").hidden = format.id === "amc8" || forms.length === 1;
        formSelect.replaceChildren();
        forms.forEach(function (form) { formSelect.append(option(form, "")); });
        formSelect.value = forms.includes(params.get("form")) ? params.get("form") : forms[0];
        syncArchiveLabels(format);
        syncResponsePopulation();
        syncArchiveActions();
        syncArchiveRouteNote();
        updateReviewSourceNote(format);
        updateAimeSolutionCoverage();
        updateUrl();
      };
      yearSelect.onchange = function () { renderArchiveRoute(); renderMarks(); };
      responsePopulationSelect.onchange = function () {
        const url = new URL(location.href);
        if (responsePopulationField.hidden) url.searchParams.delete("population");
        else url.searchParams.set("population", responsePopulationSelect.value);
        history.replaceState(null, "", url);
        if (!document.querySelector(".review-report").hidden) resetReport("응답 비교 집단을 바꿨어요");
      };
      formSelect.onchange = function () {
        syncResponsePopulation();
        syncArchiveActions();
        updateAimeSolutionCoverage();
        syncArchiveRouteNote();
        syncArchiveLabels(format);
        updateUrl();
        renderMarks();
      };
      renderArchiveRoute();
    }
    section.hidden = !archive;
    if (!archive) { if (window.GFIELDPaperBookReader) window.GFIELDPaperBookReader.selectPaper(null); return; }
  }
  function syncReasonField(row, status) {
    const number = row.querySelector('[data-field="status"]').dataset.question;
    const reasonSelect = row.querySelector('[data-field="reason"]');
    const reasonLabel = row.querySelector(".mark-reason span");
    const isBlank = status === "blank";
    const reasonName = isBlank ? "미응답 이유" : "오답 이유";
    const values = isBlank ? blankReasons : reasons;
    reasonLabel.textContent = reasonName;
    reasonSelect.setAttribute("aria-label", `${number}번 ${reasonName}`);
    reasonSelect.replaceChildren();
    values.forEach(function (entry) { reasonSelect.append(option(entry.id, entry.title)); });
    reasonSelect.disabled = status !== "wrong" && !isBlank;
  }
  function updateUrl() {
    const url = new URL(location.href);
    url.searchParams.set("grade", String(grade));
    if (programId) url.searchParams.set("program", programId);
    else url.searchParams.delete("program");
    const archivePicker = $("amc-archive-picker");
    if (!archivePicker.hidden && $("archive-year").value) {
      url.searchParams.set("year", $("archive-year").value);
      if (!$("archive-form-field").hidden && $("archive-form").value) url.searchParams.set("form", $("archive-form").value);
      else url.searchParams.delete("form");
      if (!$("archive-response-population-field").hidden) url.searchParams.set("population", $("archive-response-population").value);
      else url.searchParams.delete("population");
    } else {
      if (programId === "kangaroo" && selectedKangarooPaper()) url.searchParams.set("year", String(kangarooYear));
      else url.searchParams.delete("year");
      url.searchParams.delete("form");
      url.searchParams.delete("population");
    }
    history.replaceState(null, "", url);
    const gradeMap = `./boarding-roadmap.html?grade=${grade}${programId ? `&program=${encodeURIComponent(programId)}` : ""}#grade-map`;
    $("review-grade-map-link").href = gradeMap;
    $("back-to-roadmap").href = gradeMap;
  }
  function resetReport(message) {
    clearAlert("paper-error");
    document.querySelector(".review-report").hidden = true;
    document.querySelector(".review-layout").classList.add("is-empty");
    setText("report-title", message || "아직 결과가 없어요");
    setText("report-intro", "문제를 표시한 뒤 ‘결과 보기’를 누르세요. 표시하지 않은 문제는 정답률에 넣지 않아요.");
    $("answer-key-result-note").hidden = true;
    $("answer-key-result-note").replaceChildren();
    setText("report-next", "학습 단계를 정하려면 실제 풀이를 확인해야 해요.");
    $("score-estimate").hidden = true;
    setText("score-estimate-value", "");
    $("score-estimate-note").hidden = true;
    setText("score-estimate-note", "");
    $("paper-performance").hidden = true;
    setText("paper-performance-summary", "");
    $("paper-question-bands").replaceChildren();
    $("item-response-reference").hidden = true;
    setText("item-response-summary", "");
    $("item-response-rows").replaceChildren();
    $("item-response-source").removeAttribute("href");
    $("report-follow-up").hidden = true;
    setText("report-follow-up-copy", "");
    $("report-follow-up-link").removeAttribute("href");
    $("maa-contest-resources").hidden = true;
    setText("maa-contest-resources-title", "");
    setText("maa-contest-resources-description", "");
    setText("maa-resource-index-link", "");
    $("maa-contest-resource-list").replaceChildren();
    $("report-metrics").replaceChildren();
    $("report-domains").replaceChildren();
    $("report-review-items-list").replaceChildren();
    $("report-reasons").replaceChildren();
    $("save-diagnostic").hidden = true;
    $("save-diagnostic").disabled = false;
    $("diagnostic-save-status").textContent = "";
    lastDiagnostic = null;
    lastKangarooGrading = null;
    lastSavedDiagnosticId = null;
  }
  function publicAnswerKeyForm(format, paperFormat) {
    if (!answerKeyReference || !["amc8", "amc10", "amc12", "aime"].includes(format?.id) || !paperFormat) return null;
    const year = Number($("archive-year").value || params.get("year"));
    const form = $("archive-form").value || params.get("form") || "";
    const reference = answerKeyReference.formFor(format.id, year, form);
    return reference && reference.itemCount === paperFormat.itemCount ? reference : null;
  }
  function updateAnswerEntryGuide(format, hasPublicKey) {
    const guide = $("answer-entry-guide");
    const supported = ["amc8", "amc10", "amc12", "aime"].includes(format?.id);
    guide.hidden = !supported;
    if (!supported) return;
    guide.querySelector("strong").textContent = "답을 입력하고 결과를 확인해요";
    const copy = format.id === "aime"
      ? hasPublicKey
        ? "각 문항에 내가 쓴 정수 답(0–999)을 입력하고 ‘결과 보기’를 누르면 공개 정답표와 자동으로 대조해 채점합니다. 빈칸은 미응답으로 처리해요. 풀이 영역과 오답 이유는 결과 화면에서 조정할 수 있어요."
        : "각 문항에 내가 쓴 정수 답(0–999)을 입력한 뒤 ‘결과 보기’를 누르세요. 공개 정답표가 없는 회차는 각 문항의 ‘정답 확인’에서 맞힘·오답·미응답을 직접 표시해 주세요."
      : hasPublicKey
        ? "A–E에서 고른 답을 입력하고 ‘결과 보기’를 누르면 공개 정답표와 자동으로 대조해 채점합니다. 빈칸은 미응답으로 처리해요. 풀이 영역과 오답 이유는 결과 화면에서 조정할 수 있어요."
        : "A–E에서 고른 답을 입력한 뒤 각 문항의 ‘정답 확인’에서 맞힘·오답·미응답을 표시하고 ‘결과 보기’를 누르세요. 공개 정답표가 없는 회차는 직접 표시해야 해요.";
    guide.querySelector("p").textContent = copy;
  }
  function updateReviewSourceNote(format) {
    const paperFormat = selectedPaperFormat(format);
    const note = $("review-source-note");
    if (format?.id === "kangaroo" && !kangarooManual) {
      $("answer-entry-guide").hidden = true;
      note.dataset.contentOriginal = "";
      note.textContent = `${kangarooLabels().answers(paperFormat.itemCount)} ${kangarooLabels().tabDraft}`;
      return;
    }
    note.removeAttribute("data-content-original");
    const publicKey = publicAnswerKeyForm(format, paperFormat);
    updateAnswerEntryGuide(format, Boolean(publicKey));
    setText("review-source-note", format
      ? ["amc8", "amc10", "amc12"].includes(format.id)
        ? `${paperFormat && paperFormat.title === "AHSME" ? `${paperFormat.title} ${$("archive-year").value} · ` : `${format.title} · `}${paperFormat ? `${paperFormat.itemCount}문항${paperFormat.durationMinutes ? ` · ${paperFormat.durationMinutes}분` : ""}` : `${format.itemCount}문항`}. ${paperFormat?.formatNote ? ` ${paperFormat.formatNote}${paperFormat.rawOnly ? " 시간은 원본 시험지 안내를 확인하세요." : ""}` : ""}`
        : format.id === "aime"
          ? `${format.title} · ${format.itemCount}문항 · 정수 답(0–999)`
        : `${format.title} · ${format.itemCount}문항. 공개 정답표를 확인한 뒤 맞힘·오답·미응답을 표시하세요. 풀이 영역을 모르면 비워 두세요.`
      : "먼저 대회를 선택하세요.");
  }
  function updateAimeSolutionCoverage() {
    const coverageNote = $("aime-solution-coverage");
    coverageNote.hidden = programId !== "aime";
    if (programId !== "aime" || !window.GFIELDAIMEChineseSolutions) return;
    const year = Number($("archive-year").value || params.get("year"));
    const form = $("archive-form").value || params.get("form") || "";
    const coverage = window.GFIELDAIMEChineseSolutions.coverageForPaper(year, form);
    const overall = window.GFIELDAIMEChineseSolutions.coverageSummary();
    const locale = window.GFIELDContentI18n ? window.GFIELDContentI18n.current() : "ko";
    if (locale === "en" || locale === "en-SG") {
      coverageNote.textContent = `2019–2026 AIME I and II: ${overall.reviewed}/${overall.total} GFIELD solutions reviewed. ${year} AIME ${form} has ${coverage.reviewed}/${coverage.total}. Reviewed explanations are available in Korean, English, and Simplified Chinese.`;
    } else if (locale === "zh-Hans") {
      coverageNote.textContent = `2019–2026年 AIME I、II：GFIELD自编解答已核对 ${overall.reviewed}/${overall.total} 题。${year} AIME ${form} 为 ${coverage.reviewed}/${coverage.total} 题。已核对解答提供韩语、英语和简体中文。`;
    } else {
      coverageNote.textContent = `2019–2026 AIME I·II 지필드 풀이 ${overall.reviewed}/${overall.total}문항을 검수했습니다. ${year} AIME ${form}은 ${coverage.reviewed}/${coverage.total}문항입니다. 검수한 풀이는 한국어·영어·중국어로 볼 수 있어요.`;
    }
  }
  let archiveLabelLocale = window.GFIELDContentI18n?.current();
  new MutationObserver(function () {
    const locale = window.GFIELDContentI18n?.current();
    if (locale === archiveLabelLocale) return;
    archiveLabelLocale = locale;
    syncPaperHeading();
    if (lastDiagnostic) renderReportIntro(lastDiagnostic);
    savedSummaries.forEach(syncResponseSummary);
    const format = selectedFormat();
    if (format && paperLibrary?.archiveFor(format.id)) syncArchiveLabels(format);
    renderKangarooPaperSources(format);
    updateReviewSourceNote(format);
    updateAimeSolutionCoverage();
    if (format?.id === "kangaroo") {
      document.querySelectorAll(".kangaroo-void-label").forEach(label => { label.textContent = kangarooLabels().voided; });
    }
    if (format?.id === "kangaroo" && lastDiagnostic) {
      const score = lastDiagnostic.scoreEstimate;
      const labels = kangarooLabels();
      if (score) {
        renderKangarooScore(lastDiagnostic, selectedKangarooPaper(), lastAutoGradeSummary);
        setText("score-estimate-policy", labels.scoring);
      }
      document.querySelectorAll("#paper-question-bands .paper-question-band strong").forEach(function (label, index) {
        const band = lastDiagnostic.questionBands[index];
        label.textContent = labels.band(band.start, band.end, band.weight);
      });
      setText("kangaroo-result-solutions", labels.solutions);
      renderAnswerKeyNote(lastAutoGradeSummary, true);

      syncKangarooPracticeLocale();
    }
    if (!document.querySelector(".review-report").hidden) {
      syncReportLinkLocale();
      refreshScoreOverview();
    }
    window.GFIELDPaperScoreOverview.syncPositionBandLocale(locale);
    window.GFIELDPaperLearningProfileUI.syncKangarooLocale();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  function appendSolutionMath(node, text, locale) {
    const parts = String(text).split(/([-−]?\d+\/\d+)/g);
    parts.forEach(function (part) {
      const match = part.match(/^([-−]?\d+)\/(\d+)$/);
      if (!match) {
        node.append(document.createTextNode(part));
        return;
      }
      const fraction = document.createElement("span");
      fraction.className = "math-fraction";
      fraction.setAttribute("role", "math");
      const spokenFraction = locale === "ko"
        ? `${match[2]}분의 ${match[1]}`
        : locale === "zh-Hans"
          ? `${match[2]}分之${match[1]}`
          : `${match[1]} over ${match[2]}`;
      fraction.setAttribute("aria-label", spokenFraction);
      const numerator = document.createElement("span");
      numerator.setAttribute("aria-hidden", "true");
      numerator.textContent = match[1];
      const denominator = document.createElement("span");
      denominator.setAttribute("aria-hidden", "true");
      denominator.textContent = match[2];
      fraction.append(numerator, denominator);
      node.append(fraction);
    });
  }
  const kangarooReviewCopy = {
    ko: { practice: "유사문제", hint: "기출 풀이 실마리", answer: "내 답", check: "확인", complete: "유사문제 완료",
      solution: "유사문제 풀이", correct: "맞았어요.", wrong: "다시 계산해 보세요.", invalid: kangarooPractice?.invalidAnswer?.ko,
      grid: "유사문제 격자", closed: "검은 칸", open: "빈칸", wrongItem: "오답", blankItem: "미응답", key: "정답", source: "시험지에서 보기 ↗",
      board: "그림판서", note: "다시 볼 문항에서 그림판서를 열거나 유사문제를 풀 수 있어요." },
    en: { practice: "Similar problem", hint: "Where to start on the original", answer: "My answer", check: "Check", complete: "Practice complete",
      solution: "Similar problem solution", correct: "Correct.", wrong: "Try again.", invalid: kangarooPractice?.invalidAnswer?.en,
      grid: "Practice grid", closed: "Black square", open: "Open square", wrongItem: "Incorrect", blankItem: "Blank", key: "Answer", source: "Find in the original paper ↗",
      board: "Worked solutions", note: "Open a worked solution or try a similar problem." },
    "zh-Hans": { practice: "相似题", hint: "原题解题提示", answer: "我的答案", check: "检查", complete: "相似题已完成",
      solution: "相似题解答", correct: "答对了。", wrong: "再试一次。", invalid: kangarooPractice?.invalidAnswer?.["zh-Hans"],
      grid: "练习方格图", closed: "黑格", open: "空格", wrongItem: "答错", blankItem: "未作答", key: "正确答案", source: "在原试卷中查看 ↗",
      board: "图解板书", note: "选择要复习的题目，查看板书或练习相似题。" }
  };
  function kangarooReviewLocale() {
    const locale = window.GFIELDContentI18n?.current();
    return locale === "en-SG" ? "en" : locale || "ko";
  }
  function localKangarooQuestion(paper, number = 1) {
    const query = new URLSearchParams({ program: "kangaroo", grade, year: paper.year, number, locale: kangarooReviewLocale() });
    return "./competition-paper-review.html?" + query;
  }
  function setKangarooBoardLink(link, number, locale) {
    const { form, year } = selectedKangarooPaper();
    const query = new URLSearchParams({ number, locale, grade: String(grade) });
    if (form !== "5-6") query.set("form", form);
    if (year !== 2025) query.set("year", year);
    link.href = `./kangaroo-worked-paper.html?${query}`;
    link.textContent = kangarooReviewCopy[locale].board;
  }
  function syncKangarooPracticeLocale() {
    const locale = kangarooReviewLocale();
    const copy = kangarooReviewCopy[locale];
    const cards = $("report-review-items-list").querySelectorAll("[data-kangaroo-practice]");
    if (cards.length) setText("report-review-items-note", copy.note);
    for (const card of cards) {
      const item = selectedKangarooPractice(Number(card.dataset.kangarooPractice));
      const row = card.parentElement;
      const state = row.dataset.reviewStatus === "wrong" ? copy.wrongItem : copy.blankItem;
      const reasonOptions = row.dataset.reviewStatus === "wrong" ? reasons : blankReasons;
      const reason = reasonOptions.find(value => value.id !== "none" && value.id === row.dataset.reviewReason);
      row.querySelector(".kangaroo-review-summary").textContent = [card.dataset.kangarooPractice, state,
        row.dataset.reviewAnswer && `${copy.answer} ${row.dataset.reviewAnswer}`,
        row.dataset.reviewExpectedAnswer && `${copy.key} ${row.dataset.reviewExpectedAnswer}`,
        reason && (window.GFIELDContentI18n?.text(reason.title) || reason.title)].filter(Boolean).join(" · ");
      card.querySelector("summary").textContent = (item.similarTitle || item.title)[locale] + " · " + copy.practice;
      card.querySelector(".kangaroo-practice-hint strong").textContent = copy.hint;
      card.querySelector(".kangaroo-practice-hint p").textContent = (item.similarHint || item.hint)[locale];
      const questionLink = card.querySelector(".kangaroo-practice-hint .report-review-source-link");
      questionLink.textContent = inLanguage("기출문제 보기", "View question", "查看原题");
      questionLink.href = localKangarooQuestion(selectedKangarooPaper(), card.dataset.kangarooPractice);
      setKangarooBoardLink(row.querySelector(".kangaroo-board-link"), Number(card.dataset.kangarooPractice), locale);
      for (const [selector, text] of [[".kangaroo-practice-prompt", item.prompt[locale]], [".kangaroo-practice-solution p", item.solution[locale]]]) {
        const field = card.querySelector(selector);
        field.replaceChildren();
        appendSolutionMath(field, text, locale);
      }
      card.querySelector("label span").textContent = copy.answer;
      card.querySelector("button").textContent = copy.check;
      card.querySelector(".kangaroo-practice-solution summary").textContent = copy.solution;
      const grid = card.querySelector("table");
      if (grid) {
        grid.setAttribute("aria-label", copy.grid);
        for (const cell of grid.querySelectorAll("[data-square]")) cell.setAttribute("aria-label", copy[cell.dataset.square]);
      }
      const feedback = card.querySelector("output");
      feedback.textContent = copy[feedback.dataset.result] || "";
    }
    syncKangarooPracticeCompletion();
  }
  function syncKangarooPracticeCompletion() {
    const locale = kangarooReviewLocale();
    const copy = kangarooReviewCopy[locale];
    document.querySelectorAll("[data-kangaroo-completion-question]").forEach(function (marker) {
      const scope = kangarooPracticeCompletionScope(marker);
      const completed = Boolean(scope?.has(Number(marker.dataset.kangarooCompletionQuestion)));
      marker.dataset.practiceComplete = String(completed);
      marker.hidden = !completed;
      marker.textContent = completed ? copy.complete : "";
    });
  }
  if (practiceCompletion) practiceCompletion.subscribe(syncKangarooPracticeCompletion);
  function renderKangarooPractice(item, number, paper) {
    const card = document.createElement("details");
    card.dataset.kangarooPractice = String(number);
    card.dataset.contentOriginal = "";
    card.className = "kangaroo-practice-card";
    card.innerHTML = '<summary></summary><div class="kangaroo-practice-hint"><strong></strong><p></p><a class="report-review-source-link" target="_blank" rel="noopener noreferrer"></a></div><p class="kangaroo-practice-prompt"></p>'
      + '<form class="kangaroo-practice-answer"><label><span></span><input type="text" inputmode="numeric" maxlength="8" autocomplete="off"></label><button type="submit" class="review-clear"></button></form>'
      + '<output class="kangaroo-practice-feedback" aria-live="polite"></output><details class="kangaroo-practice-solution"><summary></summary><p></p></details>';
    const identity = kangarooPracticeCompletionIdentity(paper);
    if (item.grid) {
      const grid = document.createElement("table");
      grid.className = "kangaroo-practice-grid";
      const body = grid.createTBody();
      for (const pattern of item.grid) {
        const row = body.insertRow();
        for (const mark of pattern) {
          const cell = row.insertCell();
          if (mark === "#" || mark === ".") {
            cell.dataset.square = mark === "#" ? "closed" : "open";
          } else cell.textContent = mark;
        }
      }
      card.querySelector(".kangaroo-practice-prompt").after(grid);
    }
    const form = card.querySelector("form");
    const input = form.querySelector("input");
    input.inputMode = kangarooPractice.answerInputMode(item.answer);
    const feedback = card.querySelector("output");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const value = kangarooPractice.normalizeAnswer(input.value);
      const result = value === null ? "invalid" : value === String(item.answer) ? "correct" : "wrong";
      if (result === "correct") identity?.scope.mark(number);
      feedback.dataset.result = result;
      feedback.textContent = kangarooReviewCopy[kangarooReviewLocale()][result];
    });
    return card;
  }
  function renderSettings() {
    const gradeSelect = $("review-grade");
    if (!gradeSelect.childElementCount) roadmap.grades.forEach(function (entry) { gradeSelect.append(option(String(entry.grade), `Grade ${entry.grade}`)); });
    gradeSelect.value = String(grade);
    const programSelect = $("review-program");
    const formats = reviewFormats();
    if (!formats.some(function (entry) { return entry.id === programId; })) programId = "";
    programSelect.replaceChildren();
    programSelect.append(option("", "대회를 선택해 주세요"));
    formats.forEach(function (entry) { programSelect.append(option(entry.id, entry.id === "aime" ? "AIME" : entry.title)); });
    programSelect.value = programId;
    const format = selectedFormat();
    renderOfficialPaperSources(format);
    $("review-paper-label-field").hidden = !format || format.id === "kangaroo";
    $("review-exam-date-field").hidden = !format;
    if (format?.id === "kangaroo" && !$("review-exam-date").value) $("review-exam-date").value = localToday();
    $("aime-review-note").hidden = programId !== "aime";
    document.querySelector(".score-history").hidden = ["aime", "kangaroo"].includes(programId) || !historyEngine;

    document.querySelector(".review-change-note").hidden = !format;
    $("review-amc8-practice").hidden = !(grade === 6 && programId === "amc8");
    $("review-sasmo-source").hidden = programId !== "sasmo";
    document.querySelector(".review-related").hidden = !format;
    updateReviewSourceNote(format);
    updateAimeSolutionCoverage();
    updateUrl();
    renderSavedDiagnosticHistory();
  }
  function renderMarks() {
    lastAutoGradeSummary = null;
    lastAutoGradeScope = null;
    $("answer-key-action-status").textContent = "";
    const list = $("paper-mark-list");
    list.replaceChildren();
    const format = selectedFormat();
    const isKangaroo = format?.id === "kangaroo";
    const kangarooAuto = format?.id === "kangaroo" && !kangarooManual;
    const hasChoiceAnswers = Boolean(kangarooAuto || format && ["amc8", "amc10", "amc12"].includes(format.id));
    const hasIntegerAnswers = Boolean(format && format.id === "aime");
    const hasAnswerEntry = hasChoiceAnswers || hasIntegerAnswers;
    list.hidden = !format;
    list.dataset.choiceEntry = String(hasAnswerEntry);
    $("mark-progress").hidden = !format;
    $("paper-answer-panel").classList.toggle("is-kangaroo-auto", kangarooAuto);
    document.querySelector(".mark-head").hidden = !format || kangarooAuto;
    document.querySelector(".mark-head").dataset.choiceEntry = String(hasAnswerEntry);
    document.querySelector(".mark-head span:nth-child(2)").hidden = !hasAnswerEntry;
    document.querySelector(".review-form-actions").hidden = !format;
    if (!format) { resetReport(); return; }
    const paperFormat = selectedPaperFormat(format);
    const itemCount = paperFormat ? paperFormat.itemCount : format.itemCount;
    const domains = [{ id: "unclassified", title: "영역 선택" }].concat(analyzer.domainsFor(format.id));
    const selectedYear = Number($("archive-year").value || params.get("year"));
    const selectedForm = $("archive-form").value || params.get("form") || "";
    const answerKeyForm = answerKeyReference ? answerKeyReference.formFor(format.id, selectedYear, selectedForm) : null;
    $("apply-answer-key").hidden = !hasAnswerEntry || kangarooAuto;
    $("apply-answer-key").disabled = !answerKeyForm || answerKeyForm.itemCount !== itemCount;
    for (let index = 0; index < itemCount; index += 1) {
      const number = index + 1;
      const li = document.createElement("li");
      li.className = "paper-mark-row";
      li.dataset.responseFormat = hasChoiceAnswers ? "choice" : hasIntegerAnswers ? "integer" : "manual";
      li.dataset.choiceEntry = String(hasAnswerEntry);
      li.dataset.state = "unmarked";
      const adjustedPoints = paperFormat?.scoreAdjustment?.pointsByQuestion[number];
      const voided = Number.isFinite(adjustedPoints);
      if (voided) li.dataset.state = "voided";
      const concept = voided ? null : isKangaroo ? selectedKangarooPractice(number)
        : itemConceptReference?.referenceFor(format.id, selectedYear, selectedForm, number);
      if (isKangaroo && concept) li.dataset.kangarooConcept = String(number);
      li.dataset.suggestedDomain = concept ? concept.domain : "unclassified";
      li.dataset.domainOrigin = concept ? "source-mapped" : "unclassified";
      const marker = document.createElement("strong");
      marker.textContent = `Q${String(number).padStart(2, "0")}`;
      li.append(marker);
      if (isKangaroo && voided) {
        const label = document.createElement("span");
        label.className = "kangaroo-void-label";
        label.dataset.contentOriginal = "";
        label.textContent = kangarooLabels().voided;
        li.append(label);
      }
      [
        ...(hasChoiceAnswers ? [{ field: "answer", values: answerChoices, label: "내 답" }] : []),
        ...(hasIntegerAnswers ? [{ field: "answer", label: "내 답" }] : []),
        { field: "status", values: statuses, label: "정답 확인" },
        { field: "domain", values: domains, label: "영역" },
        { field: "reason", values: reasons, label: "오답 이유" }
      ].forEach(function (config) {
        const field = document.createElement("div");
        field.className = `mark-field mark-${config.field}`;
        const caption = document.createElement("span"); caption.textContent = config.label;
        const select = config.field === "answer" && hasIntegerAnswers ? document.createElement("input") : document.createElement("select");
        select.dataset.field = config.field;
        select.dataset.question = String(number);
        select.setAttribute("aria-label", `${number}번 ${config.label}`);
        if (config.field === "answer" && hasIntegerAnswers) {
          select.type = "text";
          select.inputMode = "numeric";
          select.maxLength = 3;
          select.pattern = "[0-9]{1,3}";
          select.placeholder = "0–999";
          select.autocomplete = "off";
        } else (config.values || []).forEach(function (entry) { select.append(option(entry.id, entry.title)); });
        if (config.field === "reason" || voided || kangarooAuto && config.field === "status") select.disabled = true;
        if (voided && config.field === "status") select.replaceChildren(option("unmarked", isKangaroo ? kangarooLabels().voided : `무효 문항 · ${adjustedPoints}점`));
        if (config.field === "domain" && concept) select.value = concept.domain;
        if (config.field === "answer" && hasIntegerAnswers) select.addEventListener("input", function () {
          if (lastAutoGradeSummary || lastAutoGradeScope) select.dispatchEvent(new Event("change", { bubbles: true }));
        });
        select.addEventListener("change", function () {
          if (config.field === "status") {
            li.dataset.state = select.value;
            if (select.value === "unmarked") delete li.dataset.statusOrigin;
            else li.dataset.statusOrigin = "manual";
            syncReasonField(li, select.value);
            const reasonSelect = li.querySelector('[data-field="reason"]');
            if (reasonSelect.disabled) reasonSelect.value = "none";
            if (select.value === "unmarked") {
              li.querySelector('[data-field="domain"]').value = "unclassified";
              li.dataset.domainOrigin = "unclassified";
            } else if (li.dataset.domainOrigin === "unclassified" && concept) {
              li.querySelector('[data-field="domain"]').value = concept.domain;
              li.dataset.domainOrigin = "source-mapped";
            }
          }
          if (config.field === "domain") li.dataset.domainOrigin = concept && select.value === concept.domain ? "source-mapped" : select.value === "unclassified" ? "unclassified" : "manual";
          if (config.field === "answer" && (lastAutoGradeSummary || lastAutoGradeScope || kangarooAuto && li.dataset.state !== "unmarked")) {
            const hadAutoGrade = Boolean(lastAutoGradeSummary || lastAutoGradeScope);
            lastAutoGradeSummary = null;
            lastAutoGradeScope = null;
            if (hadAutoGrade && !kangarooAuto) clearAutomaticMarks();
            else {
              li.querySelector('[data-field="status"]').value = "unmarked";
              li.dataset.state = "unmarked";
              delete li.dataset.statusOrigin;
              syncReasonField(li, "unmarked");
              li.querySelector('[data-field="reason"]').value = "none";
            }
            if (!kangarooAuto) $("answer-key-action-status").textContent = "답이 바뀌었어요. ‘결과 보기’를 눌러 다시 확인해요.";
          } else if (config.field === "status" && lastAutoGradeSummary) lastAutoGradeSummary.adjusted = true;
          if (config.field === "answer") persistKangarooDraft();
          if (config.field === "status" || config.field === "answer") updateProgress();
          resetReport("내용이 바뀌었어요");
        });
        field.append(caption, select);
        if (config.field === "answer" && hasChoiceAnswers) {
          select.hidden = true; select.setAttribute("aria-hidden", "true"); select.tabIndex = -1;
          const choices = document.createElement("div"); choices.className = "omr-answer-buttons"; choices.setAttribute("role", "group"); choices.setAttribute("aria-label", `${number}번 내 답`);
          "ABCDE".split("").forEach(function (letter) {
            const button = document.createElement("button"); button.type = "button"; button.textContent = letter; button.dataset.omrChoice = letter; button.setAttribute("aria-pressed", "false"); button.disabled = voided;
            button.addEventListener("click", function () { select.value = select.value === letter ? "" : letter; select.dispatchEvent(new Event("change", { bubbles: true })); }); choices.append(button);
          });
          field.append(choices); select.addEventListener("change", syncChoiceButtons);
        }
        if (config.field === "domain" && concept && !isKangaroo) {
          const suggestion = document.createElement("small");
          suggestion.className = "mark-concept-suggestion";
          const mappingCopy = concept.mappingStatus === "teacher-review-override"
            ? "교사 검토 분류"
            : concept.mappingStatus === "source-tag-crosswalk-suggestion"
              ? "원본 태그 기반 영역 제안"
              : concept.mappingStatus === "editorial-source-solution-crosswalk"
                ? "공개 풀이 기반 개념 제안 · 교사 검토 필요"
              : "자동 영역 제안 · 교사 검토 필요";
          suggestion.append(document.createTextNode(`개념 ${concept.topicLabel} · ${mappingCopy} · `));
          const sourceLink = document.createElement("a");
          sourceLink.href = concept.sourceUrl;
          sourceLink.target = "_blank";
          sourceLink.rel = "noopener noreferrer";
          sourceLink.textContent = concept.sourceLabel && concept.sourceLabel.includes("LIVE") ? "LIVE 출처" : "분류 출처";
          sourceLink.setAttribute("aria-label", `${number}번 문항 개념 분류 출처 열기`);
          suggestion.append(sourceLink);
          suggestion.dataset.sourceConcepts = concept.sourceConcepts.join(";");
          field.append(suggestion);
        }
        if (config.field === "status" && paperLibrary && ["amc8", "amc10", "amc12", "aime"].includes(format.id)) {
          const year = Number($("archive-year").value || params.get("year"));
          const form = $("archive-form").value || params.get("form") || "";
          const source = paperLibrary.problemRoute(format.id, year, form, number);
          if (source) {
            const sourceLink = document.createElement("a");
            sourceLink.className = "mark-source-link";
            sourceLink.href = source;
            sourceLink.target = "_blank";
            sourceLink.rel = "noopener noreferrer";
            sourceLink.textContent = "원본 풀이·개념 ↗";
            sourceLink.setAttribute("aria-label", `${year} ${format.title} ${form ? `${form} ` : ""}${number}번 원본 풀이와 개념 열기`);
            field.append(sourceLink);
          }
        }
        li.append(field);
      });
      list.append(li);
    }
    if (kangarooAuto) restoreKangarooDraft();
    updateProgress();
    resetReport();
    document.dispatchEvent(new Event("gfield:paper-marks-ready"));
  }
  function updateProgress() {
    const marked = Array.from($("paper-mark-list").querySelectorAll('[data-field="status"]')).filter(function (node) { return node.value !== "unmarked"; }).length;
    const format = selectedFormat();
    if (format) {
      const paperFormat = selectedPaperFormat(format);
      const voidedCount = Object.keys(paperFormat?.scoreAdjustment?.pointsByQuestion || {}).length;
      const itemCount = (paperFormat ? paperFormat.itemCount : format.itemCount) - voidedCount;
      const answerInputs = $("paper-mark-list").querySelectorAll('[data-field="answer"]:not(:disabled)');
      if (answerInputs.length) {
        const answered = Array.from(answerInputs).filter(function (node) { return node.value !== ""; }).length;
        setText("mark-progress", `${marked} / ${itemCount}문제 채점 확인 · 답 입력 ${answered}문제`);
      } else setText("mark-progress", `${marked} / ${itemCount}문제 채점 확인`);
    }
    syncExamFlow();
  }
  function syncChoiceButtons() {
    document.querySelectorAll(".paper-mark-row[data-response-format=choice]").forEach(function (row) { const value = row.querySelector('[data-field="answer"]').value; row.querySelectorAll("[data-omr-choice]").forEach(function (button) { button.setAttribute("aria-pressed", String(button.dataset.omrChoice === value)); }); });
  }
  function readMarks() {
    return Array.from($("paper-mark-list").children, function (li) {
      const answer = li.querySelector('[data-field="answer"]');
      return { answer: answer ? answer.value : "",
        status: li.querySelector('[data-field="status"]').value,
        domain: li.querySelector('[data-field="domain"]').value,
        suggestedDomain: li.dataset.suggestedDomain || "unclassified",
        domainOrigin: li.dataset.domainOrigin || "unclassified",
        sourceConceptLabel: conceptLabelFor(li),
        reason: li.querySelector('[data-field="reason"]').value };
    });
  }

  function clearAutomaticMarks() {
    for (const row of $("paper-mark-list").children) {
      if (row.dataset.statusOrigin !== "automatic") continue;
      const status = row.querySelector('[data-field="status"]');
      const reason = row.querySelector('[data-field="reason"]');
      status.value = "unmarked";
      row.dataset.state = "unmarked";
      delete row.dataset.statusOrigin;
      syncReasonField(row, "unmarked");
      reason.value = "none";
    }
  }
  function hasManualStatus() {
    return Array.from($("paper-mark-list").children).some(function (row) {
      return row.dataset.statusOrigin === "manual" && row.querySelector('[data-field="status"]').value !== "unmarked";
    });
  }
  function hasEnabledAnswer() {
    return Array.from($("paper-mark-list").querySelectorAll('[data-field="answer"]:not(:disabled)'))
      .some(function (input) { return input.value.trim() !== ""; });
  }
  function focusFirstAnswer() {
    const target = $("paper-mark-list").querySelector('.omr-answer-buttons button:not(:disabled), input[data-field="answer"]:not(:disabled)');
    if (target) { target.focus(); target.scrollIntoView({ block: "nearest" }); }
  }
  function focusFirstStatus() {
    const toggle = $("book-detail-marks");
    if (toggle.getClientRects().length && toggle.getAttribute("aria-pressed") === "false") toggle.click();
    const target = $("paper-mark-list").querySelector('[data-field="status"]:not(:disabled)');
    if (target) { target.focus(); target.scrollIntoView({ block: "nearest" }); }
  }
  function autoGradeScopeMatches(format) {
    return Boolean(lastAutoGradeScope && lastAutoGradeScope.program === format.id
      && lastAutoGradeScope.year === Number($("archive-year").value || params.get("year"))
      && lastAutoGradeScope.form === ($("archive-form").value || params.get("form") || ""));
  }

  function applyPublicAnswerKey(format, options) {
    if (!format) return null;
    const kangaroo = format.id === "kangaroo";
    if (!kangaroo && (!answerKeyReference || !["amc8", "amc10", "amc12", "aime"].includes(format.id))) return null;
    const answers = kangaroo ? selectedKangarooAnswers() : null;
    const voidedQuestions = kangaroo ? selectedKangarooPaper()?.officialKey?.voidedQuestions : null;
    const year = Number($("archive-year").value || params.get("year"));
    const form = $("archive-form").value || params.get("form") || "";
    const formReference = kangaroo
      ? answers && { itemCount: answers.length, sourceUrl: kangarooKeySource(selectedKangarooPaper()) }
      : answerKeyReference.formFor(format.id, year, form);
    const rows = Array.from($("paper-mark-list").children);
    if (!formReference || formReference.itemCount !== rows.length) return null;
    const answerInputs = rows.map(function (row) { return row.querySelector('[data-field="answer"]'); });
    const enteredCount = answerInputs.filter(function (input) { return input && !input.disabled && input.value.trim() !== ""; }).length;
    if (enteredCount === 0 && !(options && options.allowBlank)) return null;
    let blankCount = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let voidedCount = 0;
    for (let index = 0; index < rows.length; index += 1) {
      const row = rows[index];
      const answerInput = answerInputs[index];
      const answer = answerInput ? answerInput.value.trim() : "";
      const reference = kangaroo ? { answer: answers[index], voided: voidedQuestions?.includes(index + 1) }
        : answerKeyReference.answerFor(format.id, year, form, index + 1);
      if (!reference) return null;
      if (reference.voided) { voidedCount += 1; continue; }
      const matches = kangaroo ? answer === reference.answer : answerKeyReference.accepts(reference, answer);
      const status = answer === "" ? "blank" : matches ? "correct" : "wrong";
      if (status === "blank") blankCount += 1;
      else if (status === "correct") correctCount += 1;
      else wrongCount += 1;
      const statusField = row.querySelector('[data-field="status"]');
      const reasonField = row.querySelector('[data-field="reason"]');
      const reason = kangaroo && statusField.value === status ? reasonField.value : "none";
      statusField.value = status;
      row.dataset.state = status;
      row.dataset.statusOrigin = "automatic";
      syncReasonField(row, status);
      reasonField.value = reason;
      if (row.dataset.domainOrigin === "unclassified" && row.dataset.suggestedDomain && row.dataset.suggestedDomain !== "unclassified") {
        row.querySelector('[data-field="domain"]').value = row.dataset.suggestedDomain;
        row.dataset.domainOrigin = "source-mapped";
      }
    }
    updateProgress();
    return { enteredCount: enteredCount, correctCount: correctCount, wrongCount: wrongCount, blankCount: blankCount, voidedCount: voidedCount, itemCount: rows.length - voidedCount, sourceUrl: formReference.sourceUrl, sourceLabel: formReference.sourceLabel };
  }

  function conceptLabelFor(li) {
    if (li.dataset.kangarooConcept) { const item = selectedKangarooPractice(Number(li.dataset.kangarooConcept)); return (item?.similarTitle || item?.title)?.[kangarooReviewLocale()] || ""; }
    const suggestion = li.querySelector(".mark-concept-suggestion");
    if (!suggestion) return "";
    return suggestion.firstChild ? suggestion.firstChild.textContent.replace(/^개념 /, "").replace(/ · (?:영역 제안|원본 태그 기반 영역 제안|자동 영역 제안 · 교사 검토 필요|교사 검토 분류) · $/, "") : "";
  }
  function metric(label, value, note) {
    const node = document.createElement("div");
    const title = document.createElement("span"); title.textContent = label;
    const number = document.createElement("strong"); number.textContent = value;
    const small = document.createElement("small"); small.textContent = note;
    node.append(title, number, small); return node;
  }
  function scoreHistoryCohortReference(record) {
    const distribution = window.GFIELDAMCScoreDistributionReference;
    if (!distribution) return null;
    const cycle = /^(\d{4})-\d{2}$/.exec(record.cycle);
    if (!cycle) return null;
    const contestYear = Number(cycle[1]) + (record.programId === "amc8" ? 1 : 0);
    const form = record.programId === "amc8" ? "" : record.form;
    const reference = distribution.referenceFor(record.programId, contestYear, form);
    if (!reference) return null;
    const reached = distribution.bands.find(function (band) { return record.rawScore >= reference[band.id]; });
    const lowerBand = distribution.bands.slice().reverse().find(function (band) {
      return band.id !== "dhr" && Number.isFinite(reference[band.id]);
    });
    const match = reached
      ? `${reached.label} · ${reference[reached.id]} / ${record.maxScore}점 이상`
      : lowerBand
        ? `${lowerBand.label} 미만 · ${reference[lowerBand.id]} / ${record.maxScore}점`
        : "비교 기준 자료 없음";
    return Object.freeze({ contestYear: contestYear, reference: reference, match: match });
  }
  function renderHistory() {
    const host = $("score-history-groups");
    host.replaceChildren();
    const groups = historyEngine.compare(scoreHistory);
    if (!groups.length) {
      const empty = document.createElement("p"); empty.className = "score-history-empty"; empty.textContent = "아직 추가된 회차가 없습니다."; host.append(empty);
    }
    groups.forEach(function (group) {
      const section = document.createElement("section"); section.className = "score-history-group";
      const heading = document.createElement("h3"); heading.textContent = group.title; section.append(heading);
      const table = document.createElement("table"); table.className = "score-history-table";
      const caption = document.createElement("caption"); caption.className = "visually-hidden"; caption.textContent = `${group.title} 회차별 성적표 원점수 기록`; table.append(caption);
      const thead = document.createElement("thead"); const headRow = document.createElement("tr");
      ["시험 날짜", "주기 · 시험지", "응시 당시 학년", "성적표 원점수", "기록"].forEach(function (label) { const th = document.createElement("th"); th.scope = "col"; th.textContent = label; headRow.append(th); });
      thead.append(headRow); table.append(thead);
      const tbody = document.createElement("tbody");
      group.entries.forEach(function (record) {
        const row = document.createElement("tr");
        [record.examDate, `${record.cycle} · ${record.form}`, record.studentGrade == null ? "미기록" : record.studentGrade === "K" ? "Kindergarten" : `Grade ${record.studentGrade}`].forEach(function (value) { const cell = document.createElement("td"); cell.textContent = value; row.append(cell); });
        const scoreCell = document.createElement("td"); scoreCell.textContent = `${record.rawScore} / ${record.maxScore}`;
        const progress = historyEngine.qualificationProgress(record);
        if (progress) { const note = document.createElement("small"); note.className = `score-history-benchmark${progress.reached ? " is-reached" : ""}`; note.textContent = progress.label; scoreCell.append(document.createElement("br"), note); }
        const cohort = scoreHistoryCohortReference(record);
        if (cohort) {
          const note = document.createElement("small"); note.className = "score-history-cohort"; note.textContent = `MAA 전체 응시자 기준 · ${cohort.match}`;
          const link = document.createElement("a"); link.href = cohort.reference.sourceUrl; link.target = "_blank"; link.rel = "noopener noreferrer"; link.textContent = "같은 시험지 분포 ↗";
          link.setAttribute("aria-label", `${cohort.contestYear} ${group.title}${record.programId === "amc8" ? "" : ` ${record.form}`} MAA 전체 응시자 점수 분포 보기`);
          scoreCell.append(document.createElement("br"), note, document.createElement("br"), link);
        }
        row.append(scoreCell);
        const actionCell = document.createElement("td"); const remove = document.createElement("button"); remove.type = "button"; remove.className = "history-remove"; remove.dataset.removeHistory = record.id; remove.setAttribute("aria-label", `${record.cycle} ${group.title} ${record.form} 기록 삭제`); remove.textContent = "삭제"; actionCell.append(remove); row.append(actionCell); tbody.append(row);
      });
      table.append(tbody); section.append(table); host.append(section);
    });
    $("history-export").disabled = scoreHistory.length === 0;
    $("history-clear").disabled = scoreHistory.length === 0;
  }
  // An unanswered question has been graded, but it is not an attempted question.
  // Use the same counts for a live result and for earlier saved summaries.
  function responseSummary(counts, itemCount, voided) {
    const { correct, wrong, blank, unmarked } = counts;
    const attempted = correct + wrong;
    const answers = attempted + "/" + (itemCount - voided);
    const parts = [
      inLanguage("답안 " + answers, "Answered " + answers, "已作答 " + answers),
      inLanguage("정답 " + correct, "Correct " + correct, "答对 " + correct),
      inLanguage("오답 " + wrong, "Incorrect " + wrong, "答错 " + wrong),
      inLanguage("미응답 " + blank, "Unanswered " + blank, "未作答 " + blank)
    ];
    if (unmarked) parts.push(inLanguage("미채점 " + unmarked, "Ungraded " + unmarked, "未评分 " + unmarked));
    if (voided) parts.push(inLanguage("무효 " + voided, "Voided " + voided, "作废 " + voided));
    return parts.join(" · ");
  }
  function renderReportIntro(result) {
    const text = responseSummary(result.counts, result.itemCount, result.voidedCount);
    const label = $("review-paper-label");
    const memo = label.value.trim();
    setText("report-intro", memo && memo !== label.dataset.archiveDefault ? text + " · " + memo : text);
  }
  const savedSummaries = new Map();
  function syncResponseSummary(record, node) {
    const { summary, grade, officialPercentile } = record;
    const total = summary.itemCount - (summary.voided || 0);
    const { domainClassified } = summary;
    node.querySelector("[data-response-summary]").textContent = responseSummary(summary, summary.itemCount, summary.voided || 0);
    const notes = [];
    if (domainClassified < total) notes.push(inLanguage(
      `영역 분류 ${domainClassified}문항`, `Classified by topic: ${domainClassified}`, `已按知识点分类 ${domainClassified} 题`));
    if (officialPercentile != null) notes.push(inLanguage(
      `성적표 Grade ${grade} 전국 백분위 ${officialPercentile}%`, `Grade ${grade} national percentile: ${officialPercentile}%`, `${grade} 年级全国百分位：${officialPercentile}%`));
    node.querySelector("[data-response-note]").textContent = notes.length ? " · " + notes.join(" · ") : "";
  }
  function renderSavedDiagnosticHistory() {
    const section = $("saved-diagnostic-history");
    const host = $("saved-diagnostic-list");
    if (!localRecords) { section.hidden = true; return; }
    const history = localRecords.storage.loadCompetitionDiagnosticHistory();
    section.hidden = history.length === 0;
    savedSummaries.clear();
    host.replaceChildren();
    history.forEach(function (record) {
      const card = document.createElement("article"); card.className = "saved-diagnostic-entry";
      const heading = document.createElement("div"); heading.className = "saved-diagnostic-entry-heading";
      const identity = window.GFIELDPaperLearningProfileUI.identityLabel(record);
      const title = document.createElement("h3"); title.textContent = `${identity || record.programTitle} · Grade ${record.grade}`;
      const date = document.createElement("time"); date.textContent = `응시 날짜 · ${record.examDate || "날짜 미입력"}`; if (record.examDate) date.dateTime = record.examDate;
      heading.append(title, date);
      const meta = document.createElement("p");
      const summary = document.createElement("span");
      summary.dataset.contentOriginal = "";
      summary.dataset.responseSummary = "";
      const note = document.createElement("span");
      note.dataset.contentOriginal = "";
      note.dataset.responseNote = "";
      meta.append(summary, note);
      savedSummaries.set(meta, record);
      syncResponseSummary(record, meta);
      const savedPaper = record.paper;
      const archived = savedPaper && record.programId === "kangaroo" ? kangarooLibrary?.paperFor(record.grade, savedPaper.year) : null;
      const defaultNames = archived ? [archived.title, ...Object.values(kangarooCopy).map(copy => {
        const name = copy[savedPaper.edition]?.name;
        return name ? archived.title + " · " + name : archived.title;
      })] : savedPaper ? [
        [savedPaper.year, record.programTitle, savedPaper.form].filter(Boolean).join(" "),
        ...["ko", "en", "zh-Hans"].map(locale => paperLibrary.paperTitle(record.programId, savedPaper.year, savedPaper.form, locale))
      ] : [];
      if (record.paperLabel && !defaultNames.includes(record.paperLabel)) {
        const memoLabel = document.createElement("span"); memoLabel.textContent = "메모";
        const memo = document.createElement("span"); memo.textContent = record.paperLabel; memo.dataset.paperMemo = ""; memo.dataset.contentOriginal = "";
        meta.prepend(memoLabel, document.createTextNode(" · "), memo, document.createTextNode(" · "));
      }
      const domainHost = document.createElement("div"); domainHost.className = "saved-diagnostic-entry-domains"; domainHost.dataset.domainCount = String(record.domains.length);
      record.domains.forEach(function (domain) {
        const item = document.createElement("div");
        const label = document.createElement("strong"); label.textContent = domain.name;
        const marked = domain.attempted + domain.blank;
        const value = document.createElement("span"); value.textContent = marked ? `${domain.correct}/${marked}${marked < 3 ? "" : ` · ${Math.round(domain.correct / marked * 100)}%`}` : "—";
        const note = document.createElement("small"); note.textContent = `미응답 포함${domain.blank ? ` · 미응답 ${domain.blank}` : ""}`;
        item.append(label, value, note); domainHost.append(item);
      });
      const reasonSummary = document.createElement("p");
      reasonSummary.textContent = `오답 이유 분류 ${record.summary.reasonClassified}/${record.summary.wrong}${record.reasons.length ? ` · ${record.reasons.map(function (reason) { const label = reasons.find(function (entry) { return entry.id === reason.id; }); return `${label ? label.title : "기타"} ${reason.count}`; }).join(" · ")}` : ""}`;
      const remove = document.createElement("button"); remove.type = "button"; remove.className = "saved-diagnostic-remove"; remove.dataset.removeDiagnostic = record.id; remove.textContent = "이 기록 삭제";
      remove.setAttribute("aria-label", `${record.programTitle} Grade ${record.grade} ${record.examDate || "날짜 미입력"} 복습 요약 삭제`);
      card.append(heading, meta, window.GFIELDPaperLearningProfileUI.card(record, history), domainHost, reasonSummary, remove); host.append(card);
    });
    window.GFIELDPaperLearningProfileUI.accumulated(history, { grade: grade, programId: programId, asOf: localToday() });
    window.GFIELDPaperLearningProfileUI.refreshAuthoredCompletion();
  }
  function clearHistoryMessages() { historySuccessVersion += 1; clearAlert("score-history-error"); $("score-history-status").textContent = ""; }
  function historyError(message) { $("score-history-status").textContent = ""; showAlert("score-history-error", message); }
  function historySuccess(message) {
    $("score-history-error").hidden = true;
    const version = ++historySuccessVersion;
    setText("score-history-status", "");
    window.requestAnimationFrame(function () { if (version === historySuccessVersion) setText("score-history-status", message); });
  }
  function makeHistoryId() { return typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`; }
  if (historyEngine) {
  $("score-history-groups").addEventListener("click", function (event) {
    const button = event.target.closest("[data-remove-history]");
    if (!button) return;
    const group = button.closest(".score-history-group");
    const row = button.closest("tr");
    const rowIndex = Array.from(row.parentElement.children).indexOf(row);
    const groupTitle = group.querySelector("h3").textContent;
    scoreHistory = scoreHistory.filter(function (record) { return record.id !== button.dataset.removeHistory; });
    renderHistory();
    const nextGroup = Array.from($("score-history-groups").querySelectorAll(".score-history-group")).find(function (entry) { return entry.querySelector("h3").textContent === groupTitle; });
    const nextButtons = nextGroup ? nextGroup.querySelectorAll("[data-remove-history]") : [];
    if (nextButtons.length) nextButtons[Math.min(rowIndex, nextButtons.length - 1)].focus();
    else if (nextGroup) { const heading = nextGroup.querySelector("h3"); heading.tabIndex = -1; heading.focus(); }
    else $("score-history-title").focus();
    historySuccess("회차 기록을 삭제했어요.");
  });
  $("history-export").addEventListener("click", function () {
    if (!scoreHistory.length) return;
    const archive = historyEngine.validateArchive({ schemaVersion: historyEngine.schemaVersion, records: scoreHistory });
    const blob = new Blob([JSON.stringify(archive, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const link = document.createElement("a");
    link.href = url; link.download = "gfield-amc-score-history.json"; link.click(); window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });
  $("history-import").addEventListener("change", async function (event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    clearHistoryMessages();
    try {
      if (file.size > 100000) throw Object.assign(new Error("IMPORT_TOO_LARGE"), { code: "IMPORT_TOO_LARGE" });
      const archive = historyEngine.validateArchive(JSON.parse(await file.text()));
      const ids = new Set(scoreHistory.map(function (record) { return record.id; }));
      if (archive.records.some(function (record) { return ids.has(record.id); }) || scoreHistory.length + archive.records.length > 100) throw Object.assign(new Error("IMPORT_COLLISION"), { code: "IMPORT_COLLISION" });
      scoreHistory = scoreHistory.concat(archive.records);
      renderHistory();
      historySuccess(`${archive.records.length}개 기록을 가져왔어요.`);
    } catch (error) {
      historyError(error.code === "IMPORT_TOO_LARGE" ? "기록 파일은 100KB 이하만 가져올 수 있어요." : error.code === "IMPORT_COLLISION" ? "이미 있는 기록과 겹치거나 100회 한도를 넘습니다. 현재 기록을 저장한 뒤 다시 시도해 주세요." : "기록 파일을 읽지 못했어요. GFIELD AMC 기록 JSON 파일인지 확인해 주세요.");
    } finally { event.target.value = ""; }
  });
  $("history-clear").addEventListener("click", function () {
    if (!scoreHistory.length || !window.confirm(window.GFIELDContentI18n.text("이 화면에 불러온 모든 회차 기록을 비울까요? 저장한 JSON 파일은 그대로 남습니다."))) return;
    scoreHistory = []; renderHistory(); clearHistoryMessages(); historySuccess("화면 기록을 비웠어요."); $("score-history-title").focus();
  });
  } else {
    document.querySelector(".score-history").hidden = true;
  }
  function reviewPracticeTail(paper, numbers) {
    const reviewLead = "각 문항의 원본 개념·힌트·해설을 확인하세요.";
    if (!["amc8", "amc10", "amc12", "aime"].includes(paper.program)) return reviewLead;
    const pairs = paper.program === "amc8" ? window.GFIELDAMC8ReviewPractice?.forPaper("amc8", paper.year, "") : null;
    const study = paper.program === "amc8" ? null : window.GFIELDPaperReviewStudy?.paperFor(paper);
    const match = study && window.GFIELDContestPracticeMatch?.bankFor(paper, study);
    let direct = 0;
    let concepts = 0;
    numbers.forEach(function (number) {
      if (pairs?.[number] || study?.itemSpecific?.[number] || match?.info?.[number]?.status === "direct") direct++;
      else if ((match?.bank || study?.bank)?.[number]) concepts++;
    });
    if (direct && direct === numbers.length) return "문항별 풀이와 유사문제를 확인하세요.";
    if (direct && concepts) return "준비된 문항은 유사문제나 개념 연습으로 이어집니다.";
    if (direct) return "유사문제가 있는 문항은 이어서 풀 수 있어요.";
    if (concepts && concepts === numbers.length) return "각 문항의 풀이와 연결된 개념 연습을 확인하세요.";
    if (concepts) return "개념 연습이 연결된 문항에서 이어서 풀 수 있어요.";
    return reviewLead;
  }
  function reviewCourseLabel(node, locale) {
    const displayLocale = locale === "en-SG" ? "en" : locale;
    const title = node.title[displayLocale] || node.title.ko;
    const label = displayLocale === "en" ? "Study" : displayLocale === "zh-Hans" ? "教材" : "교재";
    const newTab = displayLocale === "en" ? "opens in a new tab" : displayLocale === "zh-Hans" ? "在新标签页打开" : "새 탭에서 열기";
    return { text: label + " · " + title + "\u00a0↗", ariaLabel: label + " · " + title + " (" + newTab + ")" };
  }
  function reviewCourseLinkFor(paper, number, locale, reviewedTags) {
    const graph = window.GFIELDConceptPaths;
    const reference = itemConceptReference?.referenceFor(paper.program, paper.year, paper.form, number);
    const sourceTags = reference?.sourceConcepts || [];
    const tags = reviewedTags || graph?.reviewTags(reference) || sourceTags;
    return reviewCourseDestination(paper, number, locale, graph?.studyForTags([...tags.slice(sourceTags.length), ...sourceTags]));
  }
  function reviewCourseDestination(paper, number, locale, related) {
    if (!related) return null;
    const url = new URL(related.node.href, location.href);
    const evidence = new URLSearchParams({ sourceProgram: paper.program, sourceYear: String(paper.year), sourceForm: paper.form || "",
      sourceQuestions: String(number), study: "1", studyGrade: String(grade), conceptPath: related.path.id,
      conceptNode: related.node.id, locale: locale || "ko" });
    for (const [key, value] of evidence) url.searchParams.set(key, value);
    const label = reviewCourseLabel(related.node, locale || "ko");
    return { href: url.pathname + url.search + url.hash, node: related.node, text: label.text, ariaLabel: label.ariaLabel };
  }
  function appendReviewCourseLink(row, related) {
    if (!related) return;
    const link = document.createElement("a");
    link.href = related.href;
    link.className = "report-review-course-link";
    link.dataset.reviewCourse = related.node.id;
    link.dataset.contentOriginal = "";
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = related.text;
    link.setAttribute("aria-label", related.ariaLabel);
    row.append(link);
  }
  window.GFIELDPaperReviewCourse = Object.freeze({
    linkFor: function (paper, number, locale) { return reviewCourseLinkFor(paper, number, locale); }
  });
  function syncReportLinkLocale() {
    const locale = window.GFIELDContentI18n?.current() || "ko";
    const rowLinks = Array.from(document.querySelectorAll("#report-review-items-list [data-review-course]"));
    for (const link of rowLinks) {
      const node = window.GFIELDConceptPaths?.nodes.find(entry => entry.id === link.dataset.reviewCourse);
      if (!node) continue;
      const label = reviewCourseLabel(node, locale);
      link.textContent = label.text;
      link.setAttribute("aria-label", label.ariaLabel);
    }
    const reportLinks = ["report-roadmap-link", "report-concept-path-link", "report-follow-up-link", "report-mock-link"].map($);
    for (const link of [...reportLinks, ...rowLinks]) {
      const href = link?.getAttribute("href");
      if (!href || link.hidden) continue;
      const url = new URL(link.href);
      url.searchParams.set("locale", locale);
      link.setAttribute("href", href.split(/[?#]/, 1)[0] + url.search + url.hash);
    }
  }
  function renderAnswerKeyNote(summary, kangaroo) {
    const note = $("answer-key-result-note");
    note.hidden = !summary;
    note.replaceChildren();
    if (!summary) return;
    const labels = kangarooLabels();
    const link = document.createElement("a");
    link.href = summary.sourceUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const paper = kangaroo ? selectedKangarooPaper() : null;
    link.textContent = paper ? (paper.officialKey ? labels[paper.printPublisher].key : labels.key) : "정답표 출처 ↗";
    if (kangaroo) note.dataset.contentOriginal = "";
    else note.removeAttribute("data-content-original");
    const message = kangaroo ? labels.graded(summary) :
      `${summary.sourceLabel || "LIVE 공개 정답표"}로 ${summary.itemCount}문항을 대조했어요. 정답 ${summary.correctCount} · 오답 ${summary.wrongCount} · 미응답 ${summary.blankCount}${summary.adjusted ? " · 이후 답안 상태를 직접 수정" : ""} ·`;
    note.append(message, " ", link);
  }
  function renderKangarooScore(result, paper, autoGradeSummary) {
    const { points, max } = result.scoreEstimate;
    const labels = kangarooLabels();
    const adjusted = Boolean(result.voidedCount);
    const details = adjusted ? paper.printEditionNote.text[kangarooReviewLocale()]
      : autoGradeSummary ? labels.autoScore : labels.scoreNote;
    setText("score-estimate-value", `${adjusted ? labels.adjustedScore : labels.score} · ${points} / ${max}`);
    $("score-estimate").querySelector("span").textContent = details;
  }
  function renderResult(result, autoGradeSummary) {
    const kangarooPaper = selectedFormat().id === "kangaroo" ? selectedKangarooPaper() : null;
    const label = kangarooPaper ? kangarooPaperTitle(kangarooPaper) : $("review-paper-label").value.trim();
    const domains = [{ id: "unclassified", title: "영역 미분류" }].concat(analyzer.domainsFor(selectedFormat().id));
    const paperFormat = selectedPaperFormat(selectedFormat());
    const selectedYear = kangarooPaper?.year ?? Number($("archive-year").value || params.get("year"));
    const selectedForm = kangarooPaper?.form ?? ($("archive-form").value || params.get("form") || "");
    lastKangarooGrading = kangarooPaper && result.complete && autoGradeSummary && selectedKangarooAnswers()
      && autoGradeSummary.sourceUrl === kangarooKeySource(kangarooPaper)
      ? { grade, scope: kangarooKeyScope(kangarooPaper), form: kangarooPaper.form, autoGradeSummary } : null;
    const seasonalTitle = paperLibrary?.seasonalForm(selectedFormat().id, selectedYear, selectedForm)
      ? paperLibrary.paperTitle(selectedFormat().id, selectedYear, selectedForm) : "";
    lastDiagnostic = result;
    $("report-roadmap-link").href = `./boarding-roadmap.html?grade=${encodeURIComponent(grade)}&program=${encodeURIComponent(selectedFormat().id)}#grade-map`;
    $("report-roadmap-link").textContent = `선택한 Grade ${grade} 학습 경로 보기 →`;
    setText("report-roadmap-note", result.level
      ? selectedFormat().id === "aime" ? "AIME 원본의 정답 수만 보여 줍니다. 학년별 순위·등급이나 AIME 자격 판단은 제공하지 않아요." : "원본 점수와 문항 구간은 이 시험지에서 확인한 실전 결과예요. 영역별 정답률은 직접 표시한 문항을 기준으로 읽어 주세요."
      : "문항 분류와 정답률은 학년 수준을 판정하지 않습니다.");
    const reportTitle = kangarooPaper ? kangarooPaperTitle(kangarooPaper)
      : paperLibrary?.paperTitle(selectedFormat().id, selectedYear, selectedForm) || selectedFormat().title;
    setText("report-title", `${reportTitle} · ${result.complete ? "전체 결과" : "입력한 결과"}`);
    renderReportIntro(result);
    renderAnswerKeyNote(autoGradeSummary, Boolean(kangarooPaper));

    $("score-estimate").hidden = !result.scoreEstimate;
    const scorePolicyLink = $("score-estimate-policy");
    if (scorePolicyLink) {
      const paperYear = Number($("archive-year").value || params.get("year"));
      const isHistoricalAhsm = selectedFormat().id === "amc12" && paperYear < 2000;
      scorePolicyLink.hidden = selectedFormat().id === "aime" ||
        Boolean(kangarooPaper?.officialKey && kangarooPaper.printPublisher === "cyprus");
      scorePolicyLink.href = kangarooPaper ? kangarooLibrary.scoringUrl : isHistoricalAhsm
        ? "https://www.ams.org/bookstore/pspdf/prb-34-pref.pdf"
        : "https://maa.org/wp-content/uploads/2026/10/2026-2027-AMC-8-10-12-Policies.pdf";
      scorePolicyLink.textContent = kangarooPaper ? kangarooLabels().scoring : isHistoricalAhsm ? "AHSME 시험 형식의 역사 · AMS/MAA ↗" : "MAA 2026–27 공식 채점 안내 ↗";
    }
    if (result.scoreEstimate && kangarooPaper) renderKangarooScore(result, kangarooPaper, autoGradeSummary);
    else if (result.scoreEstimate) {
      setText("score-estimate-value", `${result.scoreEstimate.label} · ${result.scoreEstimate.points} / ${result.scoreEstimate.max}`);
      $("score-estimate").querySelector("span").textContent = result.scoreEstimate.adjustmentNote
        || "선택한 원본 시험지의 답안에 직접 대조해 입력한 참고 집계예요. 공식 성적과 응시 자격은 해당 연도·지역의 MAA 안내를 확인하세요.";
    }
    const scoreAdjustmentSource = $("score-estimate-adjustment-source");
    if (scoreAdjustmentSource) {
      scoreAdjustmentSource.hidden = !result.scoreEstimate || !result.scoreEstimate.adjustmentSourceUrl;
      scoreAdjustmentSource.href = result.scoreEstimate && result.scoreEstimate.adjustmentSourceUrl || "";
      scoreAdjustmentSource.textContent = "무효 문항 안내 ↗";
    }
    const amcReference = window.GFIELDAMCScoreDistributionReference;
    const amcCohortSection = $("amc-cohort-reference");
    const amcCohort = ["amc8", "amc10", "amc12"].includes(selectedFormat().id) && result.complete && result.scoreEstimate && amcReference
      ? amcReference.referenceFor(selectedFormat().id, selectedYear, selectedForm)
      : null;
    amcCohortSection.hidden = !amcCohort;
    if (amcCohort) {
      const cohortName = amcCohort.displayLabel || (selectedFormat().id === "amc8" ? "AMC 8" : `${selectedFormat().title} ${selectedForm}`);
      setText("amc-cohort-summary", `${seasonalTitle || `${selectedYear} ${cohortName}`} · Grade ${grade}로 입력한 점수 ${result.scoreEstimate.points} / ${result.scoreEstimate.max} · 공개된 해당 회차 전체 응시자 기준과 대조합니다.`);
      const cohortBands = $("amc-cohort-bands");
      cohortBands.replaceChildren();
      const locale = window.GFIELDContentI18n?.current() || "ko";
      amcReference.bands.filter(function (band) { return Number.isFinite(amcCohort[band.id]); }).forEach(function (band) {
        const item = document.createElement("div");
        const reached = result.scoreEstimate.points >= amcCohort[band.id];
        item.className = "paper-question-band aime-cohort-band" + (reached ? " is-reached" : "");
        const label = document.createElement("strong"); label.textContent = band.labels?.[locale] || band.label;
        const score = document.createElement("span"); score.textContent = `${Number.isInteger(amcCohort[band.id]) ? amcCohort[band.id] : amcCohort[band.id].toFixed(1)} / ${result.scoreEstimate.max}`;
        const details = document.createElement("small"); details.textContent = reached ? "기준점 이상" : "기준점 미만";
        item.append(label, score, details); cohortBands.append(item);
      });
      const reportAsOf = amcCohort.reportAsOf ? `자료 기준일 ${amcCohort.reportAsOf}` : "";
      const statParts = [
        Number.isFinite(amcCohort.students) ? `전체 응시 ${amcCohort.students.toLocaleString("en-US")}명` : "",
        Number.isFinite(amcCohort.schools) ? `학교 ${amcCohort.schools.toLocaleString("en-US")}곳` : "",
        Number.isFinite(amcCohort.average) ? `평균 ${amcCohort.average.toFixed(2)}` : "",
        Number.isFinite(amcCohort.standardDeviation) ? `표준편차 ${amcCohort.standardDeviation.toFixed(2)}` : "",
        Number.isFinite(amcCohort.perfectScores) ? `만점 ${amcCohort.perfectScores.toLocaleString("en-US")}명` : "",
        Number.isFinite(amcCohort.aimeCutoff) ? `AIME 진출선 ${amcCohort.aimeCutoff}` : "",
        reportAsOf
      ].filter(Boolean);
      setText("amc-cohort-stats", statParts.length ? `${statParts.join(" · ")}.` : "출처에서 확인한 평균·표본 수는 없습니다.");
      const sourceNote = $("amc-cohort-source-note");
      const sourceLink = $("amc-cohort-source");
      sourceNote.replaceChildren(document.createTextNode(`${amcCohort.sourceNote || "MAA 공개 보고서의 같은 연도·시험지 전체 응시자 기준점입니다. 동점자가 있을 수 있어 개인의 정확한 백분위가 아니며, 응시 학년별 순위·등급이나 공식 자격 판정이 아닙니다. 다른 연도·회차와 직접 비교하지 마세요."} `), sourceLink);
      const summarySources = [...(amcCohort.summarySources || [])];
      if (amcCohort.corroboratingSourceUrl) {
        summarySources.push({ label: "교차 확인 자료 ↗", url: amcCohort.corroboratingSourceUrl });
      }
      for (const { label, url } of summarySources) {
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = label;
        sourceNote.append(document.createTextNode(" "), link);
      }
      if (amcCohort.scoreReportImageUrl) {
        const reportImageLink = document.createElement("a");
        reportImageLink.href = amcCohort.scoreReportImageUrl;
        reportImageLink.target = "_blank";
        reportImageLink.rel = "noopener noreferrer";
        reportImageLink.textContent = "점수 보고서 이미지 ↗";
        sourceNote.append(reportImageLink);
      }
      sourceLink.href = amcCohort.sourceUrl;
      sourceLink.textContent = amcCohort.sourceLabel || (amcCohort.sourceNote ? `${selectedYear} MAA 보고서 재게시 출처 ↗` : "MAA 공개 점수 분포 ↗");
    }
    const historicalAwardReference = window.GFIELDAMC8HistoricalAwardReference;
    const historicalAwardSection = $("amc8-historical-award-reference");
    const historicalAward = selectedFormat().id === "amc8" && result.complete && result.scoreEstimate && historicalAwardReference
      ? historicalAwardReference.referenceFor(selectedYear)
      : null;
    historicalAwardSection.hidden = !historicalAward;
    if (historicalAward) {
      const awardLocale = window.GFIELDContentI18n?.current() || "ko";
      const awardSummary = {
        ko: `${historicalAward.year} AMC 8 · 입력 학년 Grade ${grade} · ${result.scoreEstimate.points}/25점 · 전체 응시자 기준선`,
        en: `${historicalAward.year} AMC 8 · Grade ${grade} · practice score ${result.scoreEstimate.points}/25 · all-participant cutoffs`,
        "zh-Hans": `${historicalAward.year} AMC 8 · ${grade}年级 · 练习成绩 ${result.scoreEstimate.points}/25 · 全体参赛者分数线`
      }[awardLocale] || `${historicalAward.year} AMC 8 · 입력 학년 Grade ${grade} · ${result.scoreEstimate.points}/25점 · 전체 응시자 기준선`;
      setText("amc8-historical-award-summary", awardSummary);
      const historicalAwardBands = $("amc8-historical-award-bands");
      historicalAwardBands.replaceChildren();
      [
        { key: "honorRoll", cutoff: historicalAward.honorRollTop5 },
        { key: "distinguishedHonorRoll", cutoff: historicalAward.distinguishedHonorRollTop1 },
        { key: "achievement", cutoff: historicalAward.certificateOfAchievement.minScore },
        { key: "perfect", cutoff: historicalAward.perfectScore }
      ].forEach(function (datum) {
        const item = document.createElement("div");
        const earnedScore = result.scoreEstimate.points;
        const locale = window.GFIELDContentI18n?.current() || "ko";
        const copy = {
          ko: { honorRoll: "Honor Roll · 상위 약 5%", distinguishedHonorRoll: "Distinguished Honor Roll · 상위 약 1%", achievement: "Certificate of Achievement · 6학년 이하, 15점 이상", perfect: "만점", reached: "연습 점수가 기준에 도달", missed: "기준까지", ineligible: "학년 기준 해당 없음" },
          en: { honorRoll: "Honor Roll · top ~5%", distinguishedHonorRoll: "Distinguished Honor Roll · top ~1%", achievement: "Certificate of Achievement · Grade 6 or below, 15+", perfect: "Perfect score", reached: "Practice score meets this line", missed: "Points to this line", ineligible: "Grade condition not met" },
          "zh-Hans": { honorRoll: "Honor Roll · 前约5%", distinguishedHonorRoll: "Distinguished Honor Roll · 前约1%", achievement: "Certificate of Achievement · 六年级及以下且不少于15分", perfect: "满分", reached: "练习成绩达到此线", missed: "距离此线", ineligible: "年级条件不符合" }
        }[locale] || { honorRoll: "Honor Roll · 상위 약 5%", distinguishedHonorRoll: "Distinguished Honor Roll · 상위 약 1%", achievement: "Certificate of Achievement · 6학년 이하, 15점 이상", perfect: "만점", reached: "연습 점수가 기준에 도달", missed: "기준까지", ineligible: "학년 기준 해당 없음" };
        const gradeEligible = datum.key !== "achievement" || grade <= historicalAward.certificateOfAchievement.maxGrade;
        const reached = gradeEligible && earnedScore >= datum.cutoff;
        item.className = "paper-question-band aime-cohort-band" + (reached ? " is-reached" : "");
        const label = document.createElement("strong"); label.textContent = copy[datum.key];
        const scoreNode = document.createElement("span"); scoreNode.textContent = `${datum.cutoff} / 25`;
        const distance = earnedScore - datum.cutoff;
        const details = document.createElement("small");
        details.textContent = !gradeEligible ? copy.ineligible : reached ? copy.reached : `${copy.missed} ${Math.abs(distance)}${locale === "en" ? " points" : locale === "zh-Hans" ? "分" : "점"}`;
        item.append(label, scoreNode, details); historicalAwardBands.append(item);
      });
      $("amc8-historical-award-source").href = historicalAward.sourceUrl;
    }
    const aimeCutoffReference = window.GFIELDAMCAIMECutoffReference;
    const aimeCutoffSection = $("amc-aime-cutoff-reference");
    const attainableCutoffSection = $("amc-aime-attainable-bands");
    attainableCutoffSection.hidden = true;
    const aimeCutoff = ["amc10", "amc12"].includes(selectedFormat().id) && result.complete && result.scoreEstimate && aimeCutoffReference
      ? aimeCutoffReference.referenceFor(selectedFormat().id, selectedYear, selectedForm)
      : null;
    aimeCutoffSection.hidden = !aimeCutoff;
    if (aimeCutoff) {
      const contestLabel = selectedFormat().id === "amc10" ? "AMC 10" : "AMC 12";
      const paperLabel = seasonalTitle || `${selectedYear} ${contestLabel}${selectedForm ? ` ${selectedForm}` : ""}`;
      const score = result.scoreEstimate.points;
      const difference = score - aimeCutoff.cutoff;
      const fixedThreshold = aimeCutoff.sourceStatus === "maa-official-fixed-registration-threshold";
      const attainable = fixedThreshold && window.GFIELDPaperScoreRange?.attainableCutoffBands(
        paperLibrary.formatFor(selectedFormat().id, selectedYear, selectedForm), aimeCutoff.cutoff
      );
      const cutoffLabel = fixedThreshold ? "AIME 등록 점수 기준" : "당시 AIME 진출 점수선";
      const scoreLabel = fixedThreshold ? "연습 점수" : "응시 점수";
      setText("amc-aime-cutoff-summary", `${paperLabel} · ${scoreLabel} ${score} / 150점 · ${cutoffLabel} ${aimeCutoff.cutoff}점`);
      const bands = $("amc-aime-cutoff-bands");
      bands.replaceChildren();
      const item = document.createElement("div");
      item.className = "paper-question-band aime-cohort-band" + (difference >= 0 ? " is-reached" : "");
      const label = document.createElement("strong"); label.textContent = cutoffLabel;
      const cutoff = document.createElement("span"); cutoff.textContent = `${aimeCutoff.cutoff} / 150`;
      const comparison = document.createElement("small");
      comparison.textContent = fixedThreshold && attainable?.reached
        ? difference >= 0 ? "이번 연습에서 기준 이상" : `기준에 도달하려면 ${attainable.reached.lower - score}점 더 필요`
        : difference > 0 ? `기준보다 ${difference}점 위` : difference === 0 ? "기준과 같음" : `기준까지 ${Math.abs(difference)}점`;
      item.append(label, cutoff, comparison); bands.append(item);
      if (attainable?.below && attainable.reached) {
        setText("amc-aime-attainable-below", `${attainable.below.lower}–${attainable.below.upper}점`);
        setText("amc-aime-attainable-reached", `${attainable.reached.lower}–${attainable.reached.upper}점`);
        attainableCutoffSection.hidden = false;
      }
      setText("amc-aime-cutoff-note-copy", fixedThreshold
        ? "미국·캐나다의 2027 AIME 등록 기준입니다. 실제 등록에는 공식 성적과 응시 자격 요건이 적용됩니다. 국제 참가자는 해당 지역 주관 기관의 안내를 확인하세요."
        : "선택한 연도·시험형에 발표된 점수선과 입력 점수를 나란히 봅니다. 당시 기준과의 비교이며 공식 초대·자격 판정은 아닙니다. 2021년은 봄·가을 시험을 구분합니다.");
      $("amc-aime-cutoff-source").href = aimeCutoff.sourceUrl;
      $("amc-aime-cutoff-source").textContent = fixedThreshold ? "MAA 2027 AIME 공식 기준 ↗" : aimeCutoff.year === 2025 ? "MAA 공식 발표와 대조한 점수선 ↗" : "연도별 AIME 점수선 자료 ↗";
    }
    const historicalGradeReference = window.GFIELDAMCHistoricalGradeReference;
    const gradePopulationId = ["amc10", "amc12"].includes(selectedFormat().id) && !$("archive-response-population-field").hidden && $("archive-response-population").value !== "aime-qualifiers" ? $("archive-response-population").value : undefined;
    const gradeReferenceSection = $("amc-grade-reference");
    const gradeReference = ["amc8", "amc10", "amc12"].includes(selectedFormat().id) && result.complete && result.scoreEstimate && historicalGradeReference
      ? historicalGradeReference.referenceFor(selectedFormat().id, selectedYear, selectedForm, grade, gradePopulationId)
      : null;
    const gradeComparison = gradeReference && historicalGradeReference && typeof historicalGradeReference.comparisonFor === "function"
      ? historicalGradeReference.comparisonFor(selectedFormat().id, selectedYear, selectedForm, grade, gradePopulationId)
      : null;
    gradeReferenceSection.hidden = !gradeReference;
    const gradeComparisonWrap = $("amc-grade-comparison-wrap");
    const gradeComparisonBody = $("amc-grade-comparison-body");
    gradeComparisonWrap.hidden = !gradeComparison || gradeComparison.rows.length === 0;
    gradeComparisonBody.replaceChildren();
    if (gradeReference) {
      const formatLabel = selectedFormat().id === "amc8" ? "AMC 8" : `${selectedFormat().title} ${selectedForm}`;
      const isUsForumTranscription = gradeReference.sourceStatus === "secondary-forum-transcription-of-MAA-us-grade-report";
      const globalReport = gradeReference.sourceStatus === "secondary-international-administrator-report";
      const webIndexedAdministratorReport = gradeReference.sourceStatus === "secondary-international-administrator-report-web-indexed-text";
      const regionalAdministratorReport = gradeReference.sourceStatus === "secondary-international-administrator-report-printed-table";
      const reproducedMaaImage = gradeReference.sourceStatus === "secondary-reproduction-of-MAA-grade-report-image-apple-vision-and-visual-check";
      const reportPopulation = regionalAdministratorReport ? "대만 참가자" : (globalReport || webIndexedAdministratorReport) && gradeReference.population.indexOf("United States and Canada") === 0 ? "미국·캐나다 참가자" : (globalReport || webIndexedAdministratorReport) ? "세계 참가자" : "";
      const maaImageScope = reproducedMaaImage && gradeReference.population.indexOf("MAA report Overall") === 0 ? " · MAA 보고서 Location: Overall" : "";
      setText("amc-grade-reference-summary", `Grade ${grade} · ${seasonalTitle || `${selectedYear} ${formatLabel}`} · 기록된 학년 참가자 ${gradeReference.participants.toLocaleString("en-US")}명${isUsForumTranscription ? " · 미국 위치 기준" : reportPopulation ? ` · ${reportPopulation} 보고서` : maaImageScope}${gradeReference.note ? ` · ${gradeReference.note}` : ""}`);
      const plot = $("amc-grade-reference-plot");
      plot.replaceChildren();
      plot.setAttribute("aria-label", `응시 점수 ${result.scoreEstimate.points}점과 해당 학년 평균 ${gradeReference.mean}점 비교`);
      [
        { label: "이번 원본", value: result.scoreEstimate.points, kind: "learner" },
        { label: "해당 학년 평균", value: gradeReference.mean, kind: "mean" }
      ].forEach(function (datum) {
        const row = document.createElement("div"); row.className = `amc-grade-reference-row is-${datum.kind}`;
        const label = document.createElement("span"); label.textContent = datum.label;
        const value = document.createElement("strong"); value.textContent = `${Number.isInteger(datum.value) ? datum.value : datum.value.toFixed(2)} / ${gradeReference.max}`;
        const track = document.createElement("div"); track.className = "amc-grade-reference-track"; track.setAttribute("aria-hidden", "true");
        const fill = document.createElement("span"); fill.style.width = `${Math.max(0, Math.min(100, datum.value / gradeReference.max * 100))}%`;
        track.append(fill); row.append(label, value, track); plot.append(row);
      });
      if (gradeComparison) {
        gradeComparison.rows.forEach(function (datum) {
          const row = document.createElement("tr");
          if (datum.selected) row.className = "is-current";
          const gradeCell = document.createElement("th"); gradeCell.scope = "row";
          const gradeLabel = datum.gradeGroup
            .replace(/^(?:<=|≤)(\d+)$/, "$1학년 이하")
            .replace(/^(\d+)-(\d+)$/, "$1~$2학년")
            .replace(/^(\d+)$/, "$1학년");
          gradeCell.textContent = datum.selected ? `${gradeLabel} · 선택 학년` : gradeLabel;
          const meanCell = document.createElement("td"); meanCell.textContent = `${datum.mean.toFixed(2)} / ${datum.max}`;
          const countCell = document.createElement("td"); countCell.textContent = `${datum.participants.toLocaleString("en-US")}명`;
          row.append(gradeCell, meanCell, countCell);
          gradeComparisonBody.append(row);
        });
      }
      const difference = result.scoreEstimate.points - gradeReference.mean;
      const pointsFromMean = Math.abs(difference).toFixed(2);
      const meanComparison = difference === 0 ? "해당 학년 평균과 같아요."
        : difference > 0 ? `해당 학년 평균보다 ${pointsFromMean}점 높아요.`
        : `해당 학년 평균보다 ${pointsFromMean}점 낮아요.`;
      setText("amc-grade-reference-delta", meanComparison);
      const gradeReferenceSource = $("amc-grade-reference-source");
      gradeReferenceSource.href = gradeReference.sourceUrl;
      const secondarySource = gradeReference.sourceStatus === "secondary-school-publication-reporting-national-grade-statistic";
      const forumTranscription = gradeReference.sourceStatus === "secondary-forum-transcription-of-MAA-us-grade-report";
      gradeReferenceSource.textContent = secondarySource ? "학교 공개 통계 원문 ↗" : forumTranscription ? "MAA 표 전사 원문 ↗" : globalReport ? "99CEF 통계 보고서 ↗" : (webIndexedAdministratorReport || regionalAdministratorReport) ? "GEMT 보고서 원문 ↗" : reproducedMaaImage ? "MAA 통계 이미지 재게시 ↗" : "원자료 보고서 ↗";
      setText("amc-grade-reference-source-note", secondarySource
        ? "학교가 공개한 전국 학년별 통계의 재인용입니다. MAA 원본 보고서 파일을 확보하지 못했습니다. 이 표본 평균은 현재 기준점·백분위·능력 등급이 아닙니다. "
          : globalReport
          ? gradeReference.population.indexOf("United States and Canada") === 0
            ? "99CEF 분석 보고서의 미국·캐나다 참가자 집계입니다. 세계 참가자 통계와 서로 다른 모집단이므로 연도별 추세로 직접 비교하지 않습니다. 해당 회차·기록 학년의 과거 평균일 뿐 백분위·현재 규준·능력 등급이 아닙니다. "
            : "99CEF 분석 보고서의 세계 참가자 집계이며 미국 단독 모집단은 아닙니다. 해당 연도·시험형·기록 학년의 과거 평균만 비교합니다. 백분위·현재 규준·능력 등급이 아닙니다. "
          : forumTranscription
          ? "포럼에 전사된 MAA 학년 평균표입니다. 표의 Location은 United States이며 MAA 원본 보고서는 회수하지 못했습니다. 미국 응시집단의 당시 평균 비교이며 전국 전체·백분위·현재 능력 등급이 아닙니다. "
          : reproducedMaaImage
          ? "재게시된 MAA 학년·성별 평균표 이미지에서 전사한 과거 통계입니다. Location 표기와 지리적 모집단은 원 이미지에 명시된 범위만 적용합니다. 해당 연도·기록 학년의 평균이며 백분위·현재 규준·능력 등급이 아닙니다. "
          : webIndexedAdministratorReport
          ? "GEMT 연례 분석 보고서의 웹 검색 색인 텍스트에서 옮긴 세계 참가자 통계입니다. PDF 페이지 이미지를 직접 대조하지 못했으며 원문 색인 전사 수준으로 표시합니다. 같은 연도·시험형·기록 학년의 과거 평균이며 백분위·현재 규준·능력 등급이 아닙니다. "
          : regionalAdministratorReport
          ? "GEMT 보고서에 직접 실린 대만 지역 참가자 통계입니다. Grade 7 표본은 19명으로 작습니다. 세계 또는 미국 학년 기준과 섞지 않으며, 백분위·현재 규준·능력 등급이 아닙니다. "
          : "같은 연도·시험형·기록 학년이 확인되는 과거 응시 집단 평균입니다. 현재 기준점이나 능력 등급이 아니며, 다른 연도·시험형으로 비교하지 않습니다. 표본과 범위는 연결된 출처 기준입니다. ");
    }
    const gradePercentileReference = window.GFIELDAMCGradePercentileReference;
    const gradePercentile = gradePercentileReference && ["amc10", "amc12"].includes(selectedFormat().id) && result.complete && result.scoreEstimate
      ? gradePercentileReference.referenceFor(selectedFormat().id, selectedYear, selectedForm, grade)
      : null;
    const gradePercentileSection = $("amc-grade-percentile-reference");
    gradePercentileSection.hidden = !gradePercentile;
    const gradePercentileRows = $("amc-grade-percentile-rows");
    gradePercentileRows.replaceChildren();
    const gradeBoundary = $("amc-grade-percentile-boundary");
    gradeBoundary.hidden = true;
    if (gradePercentile) {
      const learnerScore = result.scoreEstimate.points;
      const scoreDisplay = Number.isInteger(learnerScore) ? String(learnerScore) : learnerScore.toFixed(1);
      const paperLabel = paperLibrary.paperTitle(gradePercentile.program, gradePercentile.year, gradePercentile.canonicalForm);
      const minimum = gradePercentile.minimumRecordedScore;
      const count = new Intl.NumberFormat("ko-KR");
      const headcount = count.format(gradePercentile.participantCount);
      setText("amc-grade-percentile-title", `${paperLabel} · 학년별 점수 경계`);
      setText("amc-grade-percentile-summary", minimum > 0
        ? `${paperLabel} · ${grade}학년 · ${minimum}점 이상 기록 ${headcount}명 · 입력 점수 ${scoreDisplay}/150점`
        : `${paperLabel} · ${grade}학년 · 차트 학년 표본 n=${headcount} · 입력 점수 ${scoreDisplay}/150점`);
      gradePercentile.rows.forEach(function (benchmark) {
        const row = document.createElement("tr");
        const band = document.createElement("th"); band.scope = "row"; band.textContent = `${benchmark.percentile}백분위 경계`;
        const score = document.createElement("td"); score.textContent = `${Number.isInteger(benchmark.scoreThreshold) ? benchmark.scoreThreshold : benchmark.scoreThreshold.toFixed(1)}점`;
        const percentile = document.createElement("td"); percentile.textContent = `${benchmark.reportedCumulativePercent.toFixed(2)}%`;
        row.append(band, score, percentile); gradePercentileRows.append(row);
      });
      const crossed = gradePercentile.rows.filter(function (benchmark) { return learnerScore >= benchmark.scoreThreshold; });
      const highest = crossed[crossed.length - 1];
      const next = gradePercentile.rows.find(function (benchmark) { return learnerScore < benchmark.scoreThreshold; });
      let position = "입력 점수는 표의 50백분위 경계 아래에 있어요.";
      if (highest) {
        position = learnerScore === highest.scoreThreshold
          ? `내 점수는 ${highest.percentile}백분위 경계인 ${highest.scoreThreshold}점과 같아요.`
          : `입력 점수는 ${highest.percentile}백분위 경계(${highest.scoreThreshold}점)를 넘었어요.`;
      }
      if (minimum === 0 && gradePercentile.participantCount < 100) position += ` 학년 표본이 ${gradePercentile.participantCount}명으로 적어 백분위 경계는 거친 참고치예요.`;
      if (highest && next) position += ` 다음 경계는 ${next.percentile}백분위 · ${next.scoreThreshold}점입니다.`;
      else if (highest && !next) position += " 표에 표시된 가장 높은 구간까지 도달했어요.";
      const exactPosition = gradePercentileReference.scorePositionFor(gradePercentile, learnerScore);
      if (exactPosition) {
        const { below, tied, above } = exactPosition;
        setText("amc-grade-percentile-position", below === null
          ? `같은 학년에서 내 점수보다 높은 점수 ${count.format(above)}명 · 동점 ${count.format(tied)}명`
          : `같은 학년에서 내 점수보다 낮은 점수 ${count.format(below)}명 · 동점 ${count.format(tied)}명 · 높은 점수 ${count.format(above)}명`);
        gradeBoundary.textContent = position;
        gradeBoundary.hidden = false;
      } else {
        setText("amc-grade-percentile-position", position);
      }
      $("amc-grade-percentile-source").href = gradePercentile.sourceUrl;
    }
    const overallCohortReference = window.GFIELDAMC8OverallCohortReference;
    const overallCohortSection = $("amc8-overall-cohort-reference");
    const overallCohort = selectedFormat().id === "amc8" && result.complete && result.scoreEstimate && overallCohortReference
      ? overallCohortReference.referenceFor(selectedYear, result.scoreEstimate.points)
      : null;
    overallCohortSection.hidden = !overallCohort;
    if (overallCohort) {
      const populationLabel = overallCohort.population === "Global" ? "세계 응시자" : overallCohort.population === "United States" ? "미국 응시자" : overallCohort.population === "MAA Overall reported-grade cohort" ? "MAA 전체 보고서 표본" : "미국·캐나다 응시자";
      const cohortFacts = [];
      if (overallCohort.participants !== null) cohortFacts.push(`${overallCohort.participants.toLocaleString("en-US")}명`);
      cohortFacts.push(`평균 ${overallCohort.meanScore.toFixed(2)}점`);
      if (overallCohort.perfectScores !== null) cohortFacts.push(`만점 ${overallCohort.perfectScores.toLocaleString("en-US")}명`);
      if (overallCohort.scoreAtLeast20 !== null) cohortFacts.push(`20점 이상 ${overallCohort.scoreAtLeast20.toLocaleString("en-US")}명`);
      const cohortDetails = `${populationLabel} ${cohortFacts.join(" · ")}`;
      setText("amc8-overall-cohort-summary", `${overallCohort.year} AMC 8 · 입력 점수 ${overallCohort.learnerScore}/25점 · ${cohortDetails}`);
      const difference = overallCohort.differenceFromMean;
      const meanComparison = difference === 0 ? "전체 응시자 평균과 같은 점수" : `전체 응시자 평균보다 ${Math.abs(difference).toFixed(2)}점 ${difference > 0 ? "높아요" : "낮아요"}`;
      const scorePosition = overallCohort.strictlyLowerShare === null ? "" : ` · 당시 ${overallCohort.population === "Global" ? "세계" : "해당 모집단"} 응시자 중 이 점수보다 낮은 점수 ${overallCohort.strictlyLowerShare.toFixed(2)}% (동점 제외, 보고서 빈도로 계산)`;
      setText("amc8-overall-cohort-result", `${meanComparison}${scorePosition}`);
      if (overallCohort.year >= 2002 && overallCohort.year <= 2004) {
        setText("amc8-overall-cohort-note", `${overallCohort.year}년 자료는 MAA 2006 연례 보고서 Table 1의 전체 응시 인원·평균·만점자 수입니다. 해당 표에는 전체 점수별 빈도표가 없어 백분위나 점수 위치는 계산하지 않습니다. MAA는 이 시험에 확립된 규준이 없으며 학교 수업·배치시험과 비교할 수 없다고 안내합니다. 따라서 이 값은 같은 해 전체 응시 집단 평균과의 참고 비교이며 현재 능력 등급이나 학년 배치가 아닙니다. `);
      } else if (overallCohort.year === 2005) {
        setText("amc8-overall-cohort-note", `2005년은 MAA 2006 연례 보고서 Table 6의 점수별 빈도표를 연결했습니다. 빈도 합계는 Table 1 참가자 수 ${overallCohort.participants.toLocaleString("en-US")}명과 일치합니다. 다만 이 빈도로 계산한 평균은 9.845점이고, Table 1에 적힌 평균은 9.835점으로 약 0.01점 차이가 있습니다. 그래서 점수 위치는 표의 빈도 합계 기준으로, 평균 비교는 보고서 기재 평균 기준으로 따로 표시합니다. 역사적 전체 응시자 비교이며 공식 percentile·학년 순위·현재 규준·실력 등급이 아닙니다. `);
      } else if (overallCohort.year === 2006) {
        setText("amc8-overall-cohort-note", "2006년 MAA 2006 연례 보고서 Table 4의 전체 점수 빈도를 사용합니다. 보고서는 0점을 일부 문항을 시도한 23명과 미시도 299명으로 구분했으며, 점수 위치를 계산할 때만 합쳐 총 147,210명으로 대조합니다. 보고 평균 10.14점, 20점 이상 4,428명, 만점 289명과 표본 합계가 보고서 요약과 일치합니다. 점수 위치는 과거 전체 응시자 분포에서 계산한 참고값이며 공식 percentile·학년 순위·현재 규준·실력 등급이 아닙니다. ");
      } else if (overallCohort.year === 2007) {
        setText("amc8-overall-cohort-note", "2007년은 MAA 2008 연례 보고서 Table 8의 점수별 빈도표를 사용합니다. 26개 점수 빈도의 합과 가중평균이 Table 1의 참가자 수·평균에 맞습니다. 전체 응시 코호트의 과거 점수 위치이며 공식 percentile·학년 순위·현재 규준·실력 등급은 아닙니다. ");
      } else if (overallCohort.year === 2008) {
        setText("amc8-overall-cohort-note", "2008년 MAA 보고서 Table 8에는 148,478명의 점수 빈도가 있고, 표 아래에는 아무 문제도 시도하지 않은 참가자 253명이 따로 표시됩니다. 이 253명을 0점에 포함하면 분모 148,731명과 가중평균 11.45점이 보고서 Table 1과 맞습니다. 이 0점 포함은 표에 적힌 미응시 인원을 반영한 계산입니다. 과거 전체 응시 코호트 위치이며 공식 percentile·학년 순위·현재 규준·실력 등급은 아닙니다. ");
      } else if (overallCohort.year === 2009) {
        setText("amc8-overall-cohort-note", "2009년 MAA 보고서의 집계 수치가 표마다 다릅니다. Table 1은 답안지 150,733장·평균 10.28점을, 4년 통계 요약 블록은 같은 인원·평균 10.25점을 적었습니다. 별도의 점수 빈도표와 문항 응답표는 151,367명이며, 빈도표는 0점 중 일부 문항을 푼 27명과 미시도 212명을 구분합니다. 아래 점수 위치는 그 빈도표 기준(가중평균 10.2769점, 20점 이상 3,452명)이고, 평균 비교는 Table 1의 10.28점 기준입니다. 서로 다른 표본 표기를 한 수치로 합치지 않았으며 공식 percentile·학년 순위·현재 규준·실력 등급이 아닙니다. ");
      } else if (overallCohort.year === 2010) {
        setText("amc8-overall-cohort-note", "2010년 99CEF 보고서 Table 3의 세계 점수 빈도 26개를 사용합니다. 빈도 합계 153,211명과 가중평균 9.9827점(보고 평균 9.98점), 만점 499명은 요약표와 맞습니다. 다만 점수 20–25 빈도를 합하면 5,840명인데, 같은 보고서의 누적표와 요약은 5,849명이라고 적습니다. 점수 위치는 인쇄된 점수별 빈도 합으로 계산하고, 20점 이상 인원은 요약표 수치를 유지해 차이를 표시합니다. 공식 percentile·학년 순위·현재 규준·실력 등급은 아닙니다. ");
      } else if (overallCohort.year === 2011) {
        setText("amc8-overall-cohort-note", "2011년 99CEF 연례 분석 보고서의 세계 점수 분포를 사용합니다. 0–25점 빈도 합계 152,745명, 가중평균 10.7565점(보고 평균 10.76점), 20점 이상 6,709명, 만점 284명이 보고서 요약과 맞습니다. 대만 참가자는 별도 모집단으로 유지합니다. 점수 위치는 당시 세계 응시자 분포에서 계산한 역사적 참고이며 공식 percentile·학년 순위·현재 규준·실력 등급은 아닙니다. ");
      } else if (overallCohort.year === 2012) {
        setText("amc8-overall-cohort-note", "2012년은 99CEF의 당시 상세 보고서(세계 151,117명, 평균 10.64점)와 점수별 빈도를 사용합니다. 99CEF의 2019년 회고표에는 150,360명·평균 10.66점이 기재되어 있어 이 보고서와 수치가 다릅니다. 서로 섞거나 조정하지 않고, 이 비교는 연결된 2012년 보고서 값 그대로 표시합니다. 점수보다 낮은 응시자 비율은 표의 점수 빈도로 계산한 역사적 위치이며, 공식 percentile·학년 순위·현재 규준·실력 등급이 아닙니다. ");
      } else if (overallCohort.year === 2013) {
        setText("amc8-overall-cohort-note", "2013년은 99CEF 당시 상세 보고서의 Global 점수별 빈도(n=149,709)와 평균 10.70점을 사용합니다. 점수보다 낮은 응시자 비율은 동점을 제외해 해당 빈도표에서 계산한 역사적 위치이며, 공식 percentile·학년 순위·현재 규준·실력 등급이 아닙니다. 대만 코호트는 별도 기록으로 보존합니다. ");
      } else if (overallCohort.year === 2014) {
        setText("amc8-overall-cohort-note", `2014년 보고서의 점수별 빈도 합계는 ${overallCohort.distributionParticipants.toLocaleString("en-US")}명으로, 같은 보고서의 전체 참가자 수 ${overallCohort.participants.toLocaleString("en-US")}명보다 560명 적습니다. 빈도표 가중평균은 11.46점, 보고서 요약 평균은 11.44점입니다. 점수보다 낮은 비율은 빈도표의 인원 합계를 분모로 계산했으며, 전체 평균·만점·20점 이상 통계는 보고서 요약 값을 그대로 따로 표시합니다. 공식 percentile·학년 순위·현재 규준·실력 등급이 아닙니다. 대만 코호트는 별도 기록으로 보존합니다. `);
      } else if (overallCohort.year === 2015) {
        setText("amc8-overall-cohort-note", "2015년은 99CEF 연례 보고서의 Global 점수 빈도표(n=149,844)를 사용합니다. 점수별 인원 합은 전체 참가자 수와 일치하며, 점수보다 낮은 비율은 동점을 제외해 직접 계산한 역사적 위치입니다. 공식 percentile·학년 순위·현재 규준·실력 등급이 아닙니다. 대만 코호트는 별도 기록으로 보존합니다. ");
      } else if (overallCohort.year === 2016) {
        setText("amc8-overall-cohort-note", "2016년 99CEF 회고표는 미국·캐나다 108,227명, 평균 9.36으로 기록하고 MAA Michigan 뉴스레터는 108,295명, 평균 9.36으로 기록합니다. 반면 Ivy League Education Center의 2016년 결과 글은 미국 196,019명·평균 9.35를 보고합니다. 집계 범위가 확인되지 않아 이 화면은 연결된 99CEF 값을 출처별 참고치로 보여 주며, 공식 전국 순위나 학년 규준으로 해석하지 않습니다. 정확한 0–25점 빈도와 전국 Grade 7 평균은 확인되지 않았습니다. ");
      } else if (overallCohort.year === 2017) {
        setText("amc8-overall-cohort-note", "2017년은 99CEF 보고서의 美加(Global North America) 점수 빈도표(n=81,386)를 연결했습니다. 분포표의 가중평균은 9.064점(반올림 9.06)이며, 같은 보고서 요약에는 9.05점으로 적혀 있습니다. 둘을 합치지 않고 평균은 요약값, 점수 위치는 원빈도표로 계산합니다. 이 비율은 공식 percentile·학년 순위·현재 규준·실력 등급이 아닙니다. 대만 응시자는 별도 코호트입니다. ");
      } else if (overallCohort.year === 2018) {
        setText("amc8-overall-cohort-note", "2018년은 99CEF 보고서 본문의 美加(Global North America) 점수 빈도표를 사용합니다. PDF 파일의 제목 메타데이터는 2009로 잘못 표시되지만, 본문은 2018 34회 대회로 표기하고 인원 합계도 98,389명으로 보고서 요약과 일치합니다. 이 자료는 공식 percentile·학년 순위·현재 규준·실력 등급이 아닙니다. 대만 응시자는 별도 코호트입니다. ");
      } else if (overallCohort.year === 2019) {
        setText("amc8-overall-cohort-note", `2019년 MAA 점수표의 보고 학년 그룹(5학년 이하, 6–8학년, 미기재)을 합한 분포는 ${overallCohort.distributionParticipants.toLocaleString("en-US")}명입니다. 99CEF 회고 요약의 미국·캐나다 참가자 수 ${overallCohort.participants.toLocaleString("en-US")}명과 14명 차이가 나므로 분포 비율은 점수표 합계를 분모로 계산합니다. 원본 MAA 표 이미지는 제3자 게시물에서 확인했습니다. 공식 percentile·학년 순위·현재 규준·실력 등급이 아닙니다. `);
      } else if (overallCohort.year === 2022) {
        setText("amc8-overall-cohort-note", "2022 MAA 전체(Overall) 보고서 이미지의 학년별 점수 빈도를 합산했습니다. 다섯 학년 그룹의 점수별 인원 합은 보고서 표의 All 열과 일치하며, 표본의 지역 범위는 이미지에서 확인되지 않습니다. 이 점수 위치는 공식 percentile·현재 규준·실력 등급이 아니며, Grade 7 순위로 해석하지 않습니다. 원 이미지는 2차 게시본입니다. ");
      }
      $("amc8-overall-cohort-source").href = overallCohort.sourceUrl;
    }
    const koreaPercentileReference = window.GFIELDAMC8KoreaPercentileReference;
    const koreaPercentileSection = $("amc8-korea-percentile-reference");
    const koreaPercentile = selectedFormat().id === "amc8" && result.complete && result.scoreEstimate && koreaPercentileReference
      ? koreaPercentileReference.referenceFor(selectedYear, grade, result.scoreEstimate.points)
      : null;
    koreaPercentileSection.hidden = !koreaPercentile;
    if (koreaPercentile) {
      setText("amc8-korea-percentile-summary", `${koreaPercentile.year} AMC 8 · Grade ${koreaPercentile.sourceGradeLabel} · ${koreaPercentile.score}/25점 · 점수 ${koreaPercentile.studentsAtScore}명 · 학년 표본 ${koreaPercentile.gradeParticipants}명`);
      const percentileLabel = koreaPercentile.percentileType === "reported-in-source-table" ? "원자료 기록 백분위" : "학년별 점수 분포 계산 백분위";
      setText("amc8-korea-percentile-value", `${percentileLabel} ${koreaPercentile.reportedPercentile.toFixed(2)}% · ${koreaPercentile.percentileMethod}`);
      $("amc8-korea-percentile-source").href = koreaPercentile.sourceUrl;
    }
    const koreaGradeMeanReference = window.GFIELDAMC8KoreaGradeMeanReference;
    const koreaGradeMeanSection = $("amc8-korea-grade-mean-reference");
    const koreaGradeMean = selectedFormat().id === "amc8" && result.complete && result.scoreEstimate && koreaGradeMeanReference
      ? koreaGradeMeanReference.referenceFor(selectedYear, grade, result.scoreEstimate.points)
      : null;
    koreaGradeMeanSection.hidden = !koreaGradeMean;
    if (koreaGradeMean) {
      setText("amc8-korea-grade-mean-summary", `${koreaGradeMean.year} AMC 8 · 한국 보고 응시집단 · Grade ${grade} · 학년 평균 ${koreaGradeMean.mean.toFixed(2)}점 · 학년 표본 ${koreaGradeMean.participants.toLocaleString("en-US")}명`);
      const difference = koreaGradeMean.differenceFromMean;
      setText("amc8-korea-grade-mean-result", difference === 0 ? "한국 해당 학년 평균과 같은 점수" : `입력 점수 ${difference > 0 ? "+" : "−"}${Math.abs(difference).toFixed(2)}점 · 한국 해당 학년 평균보다 ${difference > 0 ? "높아요" : "낮아요"}`);
      setText("amc8-korea-grade-mean-note", `${koreaGradeMean.year === 2010 ? "Internet Archive에 보존된 MAA 한국 결과 원문" : "한국 응시집단의 과거 결과표"} 값입니다. 보고된 전체 ${koreaGradeMean.total.toLocaleString("en-US")}명 중 학년 표에 ${koreaGradeMean.gradeListed.toLocaleString("en-US")}명이 기재되어 ${koreaGradeMean.unlistedGradeCount}명은 학년 집계에 포함되지 않았습니다. 현재 규준이나 다른 지역 응시자 비교가 아닙니다.`);
      $("amc8-korea-grade-mean-source").href = koreaGradeMean.sourceUrl;
    }
    const globalGradeScoreReference = window.GFIELDAMC8GlobalGradeScoreReference;
    const globalGradeScoreSection = $("amc8-global-grade-score-reference");
    const globalGradeScore = selectedFormat().id === "amc8" && result.complete && result.scoreEstimate && globalGradeScoreReference
      ? globalGradeScoreReference.referenceFor(selectedYear, grade, result.scoreEstimate.points)
        || globalGradeScoreReference.upperReferenceFor(selectedYear, grade, result.scoreEstimate.points)
      : null;
    const globalGradeComparison = selectedFormat().id === "amc8" && result.complete && result.scoreEstimate && globalGradeScoreReference
      ? globalGradeScoreReference.comparisonFor(selectedYear, grade, result.scoreEstimate.points)
      : null;
    globalGradeScoreSection.hidden = !globalGradeScore;
    const globalGradeComparisonWrap = $("amc8-global-grade-comparison-wrap");
    const globalGradeComparisonBody = $("amc8-global-grade-comparison-body");
    globalGradeComparisonWrap.hidden = !globalGradeComparison;
    globalGradeComparisonBody.replaceChildren();
    const upperGrade = globalGradeScore?.minimum;
    $("amc8-global-grade-full-note").hidden = Boolean(upperGrade);
    if (upperGrade) {
      const count = new Intl.NumberFormat("ko-KR");
      setText("amc8-global-grade-score-summary", `2020 AMC 8 · ${globalGradeScore.gradeLabel} · ${globalGradeScore.score}/25점 · 12점 이상 기록 ${count.format(globalGradeScore.recordedParticipants)}명`);
      setText("amc8-global-grade-score-value", `이 학년 그룹에서 내 점수보다 높은 점수 ${count.format(globalGradeScore.strictlyHigherCount)}명 · 동점 ${count.format(globalGradeScore.participantsAtScore)}명`);
      setText("amc8-global-grade-score-note", "보존된 MAA 학년별 점수표는 12점부터 확인할 수 있어요.");
      $("amc8-global-grade-score-source").href = globalGradeScore.sourceUrl;
      $("amc8-global-grade-report-source").href = globalGradeScore.reportUrl;
    } else if (globalGradeScore) {
      setText("amc8-global-grade-score-summary", `${globalGradeScore.year} AMC 8 · ${globalGradeScore.gradeLabel} · ${globalGradeScore.score}/25점 · 해당 점수 ${globalGradeScore.participantsAtScore.toLocaleString("en-US")}명 · 학년 표본 ${globalGradeScore.gradeParticipants.toLocaleString("en-US")}명`);
      setText("amc8-global-grade-score-value", `점수보다 낮은 응시자 ${globalGradeScore.strictlyLowerShare.toFixed(2)}% · ${globalGradeScore.strictlyLowerCount.toLocaleString("en-US")}/${globalGradeScore.gradeParticipants.toLocaleString("en-US")}명`);
      const globalScoreNote = {
        2006: "2006 MAA AMC 8 보고서 Table 5의 학년별 점수 빈도입니다. 4–5학년은 원자료의 묶음이며, 국제 학교 참가자도 보고서 모집단에 포함됩니다. 원문은 제3자 보관 사본에서 확인했고 0점의 시도/미시도 구간은 합산했습니다.",
        2007: "2007 MAA 연례 보고서 Table 7의 기록 학년별 점수 분포입니다. 4–5학년은 원자료의 묶음입니다. MAA 원본 보고서의 웹 보관 사본에서 전사했으며 현재 규준이 아닙니다.",
        2008: "2008 MAA 연례 보고서 Table 7의 기록 학년별 점수 분포입니다. 4–5학년은 원자료의 묶음입니다. MAA 원본 보고서의 웹 보관 사본에서 전사했으며 현재 규준이 아닙니다.",
        2009: "2009년 MAA 연례 보고서에 제시된 전체 응시학교의 기록 학년별 점수 분포입니다. 4–5학년은 원자료의 묶음입니다.",
        2019: "2019 MAA Overall 성적 보고서 이미지의 학년별 점수 빈도입니다. Grade 5 이하는 원자료에서 한 그룹으로 묶인 표본이며, Grade 6–8은 각각 따로 보고됐습니다. 학년 미기록 표본은 학년 비교에서 제외했으며, 그룹별 표본 수와 가중 평균을 보고서 요약과 대조했습니다.",
        2022: "2022 MAA Overall 점수×학년 보고서 이미지의 전사 자료입니다. Grade 5 이하는 원자료의 묶음이고 Grade 6–8은 각각 따로 보고됐습니다. 학년 미기재 표본은 비교에서 제외했습니다. 그룹별 합계와 점수 0–25의 전체 빈도 합을 이미지와 대조했고, 학년 평균은 별도 MAA Overall 평균표와 소수 둘째 자리까지 일치하는지 확인했습니다. 이미지는 Think Matrix 재게시본입니다."
      };
      setText("amc8-global-grade-score-note", globalScoreNote[globalGradeScore.year] || "");
      $("amc8-global-grade-score-source").href = globalGradeScore.sourceUrl;
      $("amc8-global-grade-report-source").href = globalGradeScore.reportUrl;
    }
    if (globalGradeComparison) {
      globalGradeComparison.rows.forEach(function (datum) {
        const row = document.createElement("tr");
        if (datum.selected) row.className = "is-current";
        const gradeCell = document.createElement("th"); gradeCell.scope = "row";
        gradeCell.textContent = datum.selected ? `${datum.gradeLabel} · 선택 그룹` : datum.gradeLabel;
        const shareCell = document.createElement("td");
        shareCell.textContent = `${datum.strictlyLowerShare.toFixed(2)}% · ${datum.strictlyLowerCount.toLocaleString("en-US")}명`;
        const countCell = document.createElement("td"); countCell.textContent = `${datum.gradeParticipants.toLocaleString("en-US")}명`;
        row.append(gradeCell, shareCell, countCell);
        globalGradeComparisonBody.append(row);
      });
    }
    const gradeComparisonUnavailable = $("amc-grade-comparison-unavailable");
    const hasGradeComparisonReference = Boolean(gradeReference || gradePercentile || koreaPercentile || koreaGradeMean || globalGradeScore);
    gradeComparisonUnavailable.hidden = !(result.complete && result.scoreEstimate && ["amc8", "amc10", "amc12"].includes(selectedFormat().id) && !hasGradeComparisonReference);
    const aimeReference = window.GFIELDAimeScoreDistributionReference;
    const aimeCohort = $("aime-cohort-reference");
    const aimeKeyYear = Number($("archive-year").value || params.get("year"));
    const aimeKeyForm = $("archive-form").value || params.get("form") || "";
    const cohort = selectedFormat().id === "aime" && result.complete && result.scoreEstimate && aimeReference
      ? aimeReference.referenceFor(aimeKeyYear, aimeKeyForm)
      : null;
    aimeCohort.hidden = !cohort;
    if (cohort) {
      $("aime-cohort-source").href = cohort.sourceUrl;
      setText("aime-cohort-summary", `${aimeKeyYear} AIME ${aimeKeyForm} · ${result.scoreEstimate.points}/15 정답 · 같은 시험지 응시자 분포 기준점과 비교합니다.`);
      const cohortBands = $("aime-cohort-bands");
      cohortBands.replaceChildren();
      aimeReference.bands.forEach(function (band) {
        const item = document.createElement("div");
        item.className = "paper-question-band aime-cohort-band" + (result.scoreEstimate.points >= cohort[band.id] ? " is-reached" : "");
        const label = document.createElement("strong"); label.textContent = band.label;
        const score = document.createElement("span"); score.textContent = `${cohort[band.id]} / 15`;
        const details = document.createElement("small"); details.textContent = result.scoreEstimate.points >= cohort[band.id] ? "기준점 이상" : "기준점 미만";
        item.append(label, score, details); cohortBands.append(item);
      });
      setText("aime-cohort-stats", `참가자 ${cohort.students.toLocaleString("en-US")}명 · 학교 ${cohort.schools.toLocaleString("en-US")}곳 · 평균 ${cohort.average.toFixed(2)} · 표준편차 ${cohort.standardDeviation.toFixed(2)}. MAA 공개 분포 보고서의 해당 연도·회차 값입니다.`);
    }
    const paperPerformance = $("paper-performance");
    paperPerformance.hidden = !result.level || !result.questionBands.length;
    if (!paperPerformance.hidden) {
      setText("paper-performance-summary", `${selectedFormat().title} 원본 ${result.scoreEstimate.points} / ${result.scoreEstimate.max}점 · 문항 구간별 결과로 실전 풀이 범위를 확인해요.`);
      const bands = $("paper-question-bands");
      bands.replaceChildren();
      result.questionBands.forEach(function (band) {
        const item = document.createElement("div");
        item.className = "paper-question-band";
        const label = document.createElement("strong"); label.textContent = band.weight ? kangarooLabels().band(band.start, band.end, band.weight) : `${band.start}–${band.end}번`;
        const score = document.createElement("span"); score.textContent = band.weight ? `${band.correct * band.weight} / ${band.total * band.weight}` : `${band.correct} / ${band.total} 정답`;
        const details = document.createElement("small"); details.textContent = `오답 ${band.wrong} · 미응답 ${band.blank}`;
        item.append(label, score, details); bands.append(item);
      });
    }
    const amc10And12ResponseReference = window.GFIELDAMC10_12ItemResponseReference;
    const itemResponseSection = $("item-response-reference");
    const itemResponseProgram = selectedFormat().id;
    const itemResponseForm = $("archive-form").value || params.get("form") || "";
    const cohortItemResponses = result.complete && ["amc10", "amc12"].includes(itemResponseProgram) && amc10And12ResponseReference
      ? result.reviewItems.map(function (reviewItem) {
        const populationId = $("archive-response-population-field").hidden ? "global" : $("archive-response-population").value;
        return { reviewItem: reviewItem, reference: amc10And12ResponseReference.responseFor(itemResponseProgram, selectedYear, itemResponseForm, reviewItem.number, reviewItem.answer, populationId) };
      }).filter(function (item) { return Boolean(item.reference); })
      : [];
    itemResponseSection.hidden = cohortItemResponses.length === 0;
    if (cohortItemResponses.length) {
      const cohort = cohortItemResponses[0].reference;
      const responsePopulationLabel = cohort.population.includes("AIME qualifier") ? `AIME 진출자 표본${cohort.respondentCount ? ` · ${cohort.respondentCount.toLocaleString("ko-KR")}명` : ""}` : cohort.population.toLowerCase().includes("all official") ? `MAA 공식 응시자 표본${cohort.respondentCount ? ` · ${cohort.respondentCount.toLocaleString("ko-KR")}명` : ""}` : cohort.population.includes("Taiwan") ? `대만 응시자 표본${cohort.respondentCount ? ` · ${cohort.respondentCount.toLocaleString("ko-KR")}명` : ""}` : cohort.population.includes("MAA U.S.") ? `MAA 미국 참가자 표본${cohort.respondentCount ? ` · ${cohort.respondentCount.toLocaleString("ko-KR")}명` : ""}` : `세계 응시자 표본${cohort.respondentCount ? ` · ${cohort.respondentCount.toLocaleString("ko-KR")}명` : ""}`;
      setText("item-response-title", cohort.population.includes("AIME qualifier") ? "AIME 진출자 표본의 보기 선택 분포" : "같은 회차 응시자의 보기 선택 분포");
      const cohortSummaryWarning = cohort.sourceStatus.includes("Source reconciliation warning")
        ? " · 원본 평균 불일치: 문항 응답 참고용"
        : "";
      const inferredOmittedNotes = cohortItemResponses.filter(function ({ reference }) { return reference.omittedPercentInferred; }).map(function ({ reference }) {
        return `Q${reference.question} 미응답률 ${reference.omittedPercent.toFixed(2)}%는 원문 인쇄값 ${reference.sourcePrintedOmittedPercent.toFixed(2)}%가 응답률 합계와 맞지 않아 나머지 비율에서 계산한 값입니다.`;
      });
      const inferredOmittedWarning = inferredOmittedNotes.length ? ` ${inferredOmittedNotes.join(" ")}` : "";
      setText("item-response-summary", `${seasonalTitle || `${selectedYear} AMC ${itemResponseProgram === "amc10" ? "10" : "12"}${itemResponseForm}`} · ${responsePopulationLabel} · 오답·미응답 문항의 보기 선택을 나란히 표시합니다.${cohortSummaryWarning}${inferredOmittedWarning}`);
      setText("item-response-scope-copy", cohort.population.includes("AIME qualifier")
        ? "MAA High School Summary의 AIME 진출자 응답표입니다. 전체 응시자 분포가 아니며, 선발된 고득점 집단의 응답 참고 자료입니다. 학생 개인의 풀이 원인이나 AIME 진출 가능성을 판정하지 않습니다. "
        : "선택한 집단의 공개 응답 분포입니다. 표본의 범위는 원자료 표기를 따릅니다. 보기 선택만으로 개인의 풀이 원인이나 개념 숙달을 판정하지 않습니다. ");
      const rows = $("item-response-rows");
      rows.replaceChildren();
      cohortItemResponses.forEach(function ({ reviewItem, reference }) {
        const row = document.createElement("tr");
        const addCell = function (value) { const cell = document.createElement("td"); cell.textContent = value; row.append(cell); };
        addCell(String(reviewItem.number));
        addCell(reviewItem.status === "blank" ? "미응답" : reviewItem.answer);
        addCell(reviewItem.status === "blank" || !reviewItem.answer ? "—" : `${reviewItem.answer} · ${reference.selectedResponsePercent.toFixed(1)}%`);
        addCell(`${reference.mostCommonDistractor.answer} · ${reference.mostCommonDistractor.percent.toFixed(1)}%`);
        addCell(`${reference.correctAnswer} · ${reference.correctResponsePercent.toFixed(1)}%`);
        rows.append(row);
      });
      $("item-response-source").href = cohort.sourceUrl;
    }
    const scoreNote = $("score-estimate-note");
    const isAmcRawReference = ["amc8", "amc10", "amc12"].includes(selectedFormat().id);
    scoreNote.hidden = !isAmcRawReference || Boolean(result.scoreEstimate);
    if (isAmcRawReference && !result.scoreEstimate) {
      setText("score-estimate-note", result.counts.unmarked
        ? `${paperFormat && paperFormat.rawOnly ? `${paperFormat.title} 초기 회차는 문항별 배점이 달라 전체 정답 개수만 표시합니다. ` : "원본 점수는 모든 문항을 표시한 뒤 계산해요. "}아직 표시하지 않은 ${result.counts.unmarked}문항은 ‘표시 안 함’으로 두고, 답안 공란은 ‘미응답’으로 표시하세요.`
        : paperFormat && paperFormat.rawOnly
          ? `${paperFormat.title} 초기 회차는 문항별 배점이 달라 이 화면에서 점수 환산을 하지 않습니다. 원본 PDF의 배점 안내를 확인하세요.`
          : "참고 원점수를 계산할 수 없어요. 선택한 시험지의 채점 안내와 공식 성적표를 확인하세요.");
    }
    const metrics = $("report-metrics");
    metrics.replaceChildren(
      metric("정답", String(result.counts.correct), "입력한 O"),
      metric("오답", String(result.counts.wrong), "입력한 X"),
      metric("미응답", String(result.counts.blank), "답안 공란"),
      metric("푼 문제 정답률", result.accuracy === null ? result.attempted ? `${result.counts.correct}/${result.attempted}` : "—" : `${result.accuracy}%`, result.accuracy === null ? "3문제 미만 · 비율 보류" : "공식 점수 아님")
    );
    const domainHost = $("report-domains");
    domainHost.replaceChildren();
    const heading = document.createElement("h3"); heading.textContent = `풀이 영역 · ${result.domainClassified}/${result.itemCount - result.voidedCount}문항`; domainHost.append(heading);
    const domainNote = document.createElement("p"); domainNote.className = "report-evidence-note";
    const mappingNote = result.sourceConceptReferenceCount
      ? ` ${kangarooPaper ? "지필드 문항 개념" : "LIVE 문항 개념 자료"} ${result.sourceConceptReferenceCount}개가 연결되어 있어요. 이 중 ${result.sourceMappedCount}문항은 제안 영역을 사용했고 ${result.manualDomainCount}문항은 직접 분류했어요. 영역은 문항마다 바꿀 수 있습니다.`
      : " 원본 풀이의 문항별 개념 태그 연결 자료가 없는 회차는 직접 분류한 영역만 사용합니다.";
    domainNote.textContent = `정답률은 표시한 풀이 문항만으로 계산하고, 미응답은 따로 보여 드려요.${mappingNote} 3문제 미만은 비교하지 않습니다.`;
    domainHost.append(domainNote);
    result.domains.forEach(function (domain) {
      const row = document.createElement("div"); row.className = "report-domain-row";
      const title = document.createElement("strong"); title.textContent = domain.name;
      const value = document.createElement("span"); value.textContent = domain.attempted ? `${domain.correct}/${domain.attempted}${domain.rate === null ? "" : ` · ${domain.rate}%`}` : "—";
      const detail = document.createElement("small"); detail.textContent = `${domain.evidence}${domain.blank ? ` · 미응답 ${domain.blank}` : ""}`;
      row.append(title, value, detail); domainHost.append(row);
    });
    const reviewList = $("report-review-items-list");
    reviewList.replaceChildren();
    const itemResponseReference = window.GFIELDAMC8ItemResponseReference;
    const amc10And12ItemResponseReference = window.GFIELDAMC10_12ItemResponseReference;
    const responseForItem = function (question, answer) {
      if (selectedFormat().id === "amc8" && itemResponseReference) {
        const populationId = selectedYear === 2009 && $("archive-response-population").value === "maa-national" ? "maa-national" : undefined;
        return itemResponseReference.responseFor(selectedYear, question, answer, grade, populationId);
      }
      if (["amc10", "amc12"].includes(selectedFormat().id) && amc10And12ItemResponseReference) {
        const populationId = $("archive-response-population-field").hidden ? "global" : $("archive-response-population").value;
        return amc10And12ItemResponseReference.responseFor(selectedFormat().id, selectedYear, $("archive-form").value || params.get("form") || "", question, answer, populationId);
      }
      return null;
    };
    const cohortForYear = Array.from({ length: 25 }, function (_, index) { return responseForItem(index + 1, ""); }).find(Boolean) || null;
    const showItemResponses = Boolean(cohortForYear);
    const isSchoolCohort = Boolean(cohortForYear && /school cohort/i.test(cohortForYear.sourceStatus));
    const responseCohortLabel = cohortForYear && cohortForYear.population.includes("MAA") ? "MAA 보고서 응답 집단" : cohortForYear && cohortForYear.population.includes("Taiwan") ? "대만 참가자 표본" : cohortForYear && cohortForYear.population.includes("South Korea") ? "한국 참가자" : cohortForYear && cohortForYear.population.includes("United States and Canada") ? "미국·캐나다 참가자" : cohortForYear && cohortForYear.population.includes("global") ? "세계 참가자" : "대회 응답 집단";
    const responseCohortQualityNote = cohortForYear && cohortForYear.sourceStatus.includes("Source reconciliation warning")
      ? " 원본 보고서의 문항 정답률로 계산한 평균과 요약 평균이 일치하지 않아, 이 비율은 문항별 응답 참고용으로만 표시합니다."
      : "";
    const noteNumbers = result.reviewItems.length
      ? result.reviewItems.map(function (item) { return item.number; })
      : Array.from({ length: (paperFormat && paperFormat.itemCount) || 25 }, function (_, index) { return index + 1; });
    const practicePaper = {program:selectedFormat().id, year:selectedYear, form:selectedForm};
    const kangarooPracticeIdentity = kangarooPaper && kangarooPracticeCompletionIdentity(kangarooPaper);
    const contest = practicePaper.program;
    const conceptGraph = window.GFIELDConceptPaths;
    const sourceConcepts = new Set();
    const courseEvidence = new Map();
    const studyContext = { sourceProgram: contest, sourceYear: String(selectedYear), sourceForm: selectedForm };
    const practiceTail = () => reviewPracticeTail(practicePaper, noteNumbers);
    const practiceNote = () => showItemResponses
      ? `직접 표시한 오답과 미응답입니다. ${responseCohortLabel}${cohortForYear.respondentCount == null ? " (응답자 수·지역 범위 미공개)" : ` ${cohortForYear.respondentCount.toLocaleString("en-US")}명`}의 문항별 응답 비율을 참고로 보여 줍니다. ${cohortForYear.availableQuestionCount < 25 ? `공개된 문항별 비율은 25문항 중 ${cohortForYear.availableQuestionCount}문항입니다. ` : ""}${selectedYear === 2009 && cohortForYear.respondentCount === 151367 ? "같은 보고서의 점수 요약과 집계 인원이 달라 문항별 응답표의 인원을 사용했어요." : isSchoolCohort ? "특정 학교 응시집단 표본이며 전국 학년 기준이 아닙니다." : "과거 응답 자료이며 학년별 비교나 현재 기준은 아닙니다."}${responseCohortQualityNote}`
      : `직접 표시한 오답과 미응답입니다. ${["amc8", "amc10", "amc12"].includes(selectedFormat().id) ? "이 연도·시험지의 공개 문항별 응답 통계가 없어 집단 정답률 비교는 표시하지 않습니다. " : ""}${practiceTail()}`;
    const practiceAssets = window.GFIELDContestPracticeLoader;
    const hasKangarooPractice = Boolean(kangarooPaper && selectedKangarooPractice(1));
    $("report-review-items-note").toggleAttribute("data-content-original", hasKangarooPractice);
    const needsPractice = !hasKangarooPractice && !showItemResponses && practiceAssets && !practiceAssets.ready(practicePaper);
    $("report-review-items-note").textContent = needsPractice ? "직접 표시한 오답과 미응답입니다." : practiceNote();
    if (needsPractice) practiceAssets.ensure(practicePaper).then(function () {
      if (lastDiagnostic === result) $("report-review-items-note").textContent = practiceNote();
    });
    result.reviewItems.forEach(function (item) {
      const itemReference = showItemResponses ? responseForItem(item.number, item.answer) : null;
      const row = document.createElement("li");
      const domain = domains.find(function (entry) { return entry.id === item.domain; });
      const reason = reasons.find(function (entry) { return entry.id === item.reason; });
      row.dataset.reviewQuestion = String(item.number);
      row.dataset.reviewStatus = item.status;
      row.dataset.reviewAnswer = item.answer || "";
      row.dataset.reviewReason = item.reason || "";
      const kangarooExercise = kangarooPaper && selectedKangarooPractice(item.number);
      if (kangarooExercise) {
        if (autoGradeSummary && selectedKangarooAnswers()) row.dataset.reviewExpectedAnswer = selectedKangarooAnswers()[item.number - 1];
        const summary = document.createElement("span");
        summary.className = "kangaroo-review-summary";
        summary.dataset.contentOriginal = "";
        const boardLink = document.createElement("a");
        boardLink.className = "kangaroo-board-link";
        boardLink.setAttribute("aria-haspopup", "dialog");
        boardLink.target = "_blank";
        boardLink.rel = "noopener noreferrer";
        const completionMarker = document.createElement("span");
        completionMarker.className = "kangaroo-practice-completion";
        completionMarker.dataset.kangarooCompletionQuestion = String(item.number);
        completionMarker.hidden = true;
        if (kangarooPracticeIdentity) {
          completionMarker.dataset.kangarooCompletionYear = String(kangarooPracticeIdentity.year);
          completionMarker.dataset.kangarooCompletionForm = kangarooPracticeIdentity.form;
          completionMarker.dataset.kangarooCompletionPublisher = kangarooPracticeIdentity.publisher;
        }
        const heading = document.createElement("div");
        heading.className = "kangaroo-review-heading";
        heading.append(summary, boardLink, completionMarker);
        row.append(heading);
        const studyEvidence = kangarooStudyEvidenceFor(kangarooPaper, item.number);
        const source = { program: "kangaroo", year: kangarooPaper.year, form: kangarooPaper.form };
        appendReviewCourseLink(row, reviewCourseDestination(source, item.number, kangarooReviewLocale(), studyEvidence?.course));
        row.append(renderKangarooPractice(kangarooExercise, item.number, kangarooPaper));
        reviewList.append(row);
        return;
      }
      const itemState = item.status === "wrong" ? "오답" : "미응답";
      const blankReason = blankReasons.find(function (entry) { return entry.id === item.reason; });
      const selectedForm = $("archive-form").value || params.get("form") || "";
      const answerKey = answerKeyReference ? answerKeyReference.answerFor(selectedFormat().id, selectedYear, selectedForm, item.number) : null;
      const answerLabel = answerKey ? `정답 ${answerKey.acceptedAnswers.join("·")}${answerKey.erratum ? " (인쇄 오류 정정 적용)" : ""}` : "";
      const details = [item.answer ? `내 답 ${item.answer}` : "답 미입력", answerLabel, item.sourceConceptLabel, domain && item.domain !== "unclassified" ? domain.title : "영역 미분류", item.status === "wrong" && reason && item.reason !== "none" ? reason.title : "", item.status === "blank" && blankReason && item.reason !== "none" ? blankReason.title : ""].filter(Boolean);
      const summary = document.createElement("span");
      summary.textContent = `${item.number}번 · ${itemState} · ${details.join(" · ")}`;
      row.append(summary);
      const aimeSolutions = window.GFIELDAIMEChineseSolutions;
      const aimeSolution = selectedFormat().id === "aime" && aimeSolutions
        ? aimeSolutions.solutionFor(selectedYear, selectedForm, item.number)
        : null;
      if (aimeSolution) {
        const locale = window.GFIELDContentI18n ? window.GFIELDContentI18n.current() : "zh-Hans";
        const displayLocale = locale === "en-SG" ? "en" : locale;
        const explanation = aimeSolution.explanation[displayLocale] || aimeSolution.explanation["zh-Hans"];
        const localSolution = document.createElement("details");
        localSolution.className = "gfield-authored-solution";
        const localHeading = document.createElement("summary");
        localHeading.textContent = locale === "ko" ? "지필드 풀이 보기" : locale === "en" || locale === "en-SG" ? "View GFIELD solution" : "查看 GFIELD 解答";
        const solutionLabel = document.createElement("p");
        solutionLabel.className = "gfield-solution-meta";
        const answerLabel = locale === "ko" ? "정답" : locale === "en" || locale === "en-SG" ? "Answer" : "答案";
        solutionLabel.textContent = `${aimeSolution.domainByLocale[displayLocale] || aimeSolution.domainByLocale["zh-Hans"]} · ${aimeSolution.conceptsByLocale[displayLocale].join(" · ")} · ${answerLabel} ${aimeSolution.answer}`;
        const steps = document.createElement("ol");
        explanation.forEach(function (step) { const line = document.createElement("li"); appendSolutionMath(line, step, displayLocale); steps.append(line); });
        localSolution.append(localHeading, solutionLabel, steps);
        row.append(localSolution);
      }
      if (itemReference) {
        const population = document.createElement("small");
        population.className = "report-item-response-reference";
        const commonDistractor = itemReference.mostCommonDistractor;
        const acceptedAnswerNote = itemReference.acceptedAnswers.length > 1 ? ` · 인정 답 ${itemReference.acceptedAnswers.join("·")}` : "";
        const cohortSize = itemReference.respondentCount == null ? " · 응답자 수 미공개" : ` · 전체 응답 ${itemReference.respondentCount.toLocaleString("en-US")}명`;
        const responseTitle = itemReference.program ? seasonalTitle || `${selectedYear} ${selectedFormat().title} ${itemReference.form}` : selectedYear;
        population.textContent = item.answer
            ? `${responseTitle} 응답 집계${cohortSize} · 정답률 ${itemReference.correctResponsePercent.toFixed(2)}% · ${item.answer} 선택 ${itemReference.selectedResponsePercent.toFixed(2)}%${acceptedAnswerNote}`
            : `${responseTitle} 응답 집계${cohortSize} · 정답 ${itemReference.acceptedAnswers.join("·")} · 정답률 ${itemReference.correctResponsePercent.toFixed(2)}% · 최다 오답 ${commonDistractor.answer} ${commonDistractor.percent.toFixed(2)}%${acceptedAnswerNote}`;
        row.append(population);
      }
      const reference = itemConceptReference?.referenceFor(contest, selectedYear, selectedForm, item.number);
      const sourceTags = reference?.sourceConcepts || [];
      const reviewedTags = conceptGraph?.reviewTags(reference) || sourceTags;
      for (const tag of sourceTags) sourceConcepts.add(tag);
      for (const tag of new Set(reviewedTags)) {
        if (!courseEvidence.has(tag)) courseEvidence.set(tag, []);
        courseEvidence.get(tag).push(item.number);
      }
      // Prefer a question-specific review match over a broad source tag.
      const related = reviewCourseLinkFor(practicePaper, item.number, window.GFIELDContentI18n?.current() || "ko", reviewedTags);
      appendReviewCourseLink(row, related);
      if (paperLibrary && ["amc8", "amc10", "amc12", "aime"].includes(selectedFormat().id)) {
        const year = Number($("archive-year").value || params.get("year"));
        const form = $("archive-form").value || params.get("form") || "";
        const source = paperLibrary.problemRoute(selectedFormat().id, year, form, item.number);
        if (source) {
          const sourceLink = document.createElement("a");
          sourceLink.className = "report-review-source-link";
          sourceLink.href = source;
          sourceLink.target = "_blank";
          sourceLink.rel = "noopener noreferrer";
          sourceLink.textContent = "원본 문항·개념·해설 ↗";
          sourceLink.setAttribute("aria-label", `${paperLibrary.paperTitle(selectedFormat().id, year, form)} · ${item.number}번 원본 문항, 개념, 해설 열기`);
          row.append(sourceLink);
        }
      }
      if (itemReference) {
        const sourceLink = document.createElement("a");
        sourceLink.className = "report-review-source-link";
        sourceLink.href = itemReference.sourceUrl;
        sourceLink.target = "_blank";
        sourceLink.rel = "noopener noreferrer";
        sourceLink.textContent = "문항 응답 집계 출처 ↗";
        sourceLink.setAttribute("aria-label", `${seasonalTitle || `${selectedYear} ${selectedFormat().title}${selectedForm ? ` ${selectedForm}` : ""}`} · ${item.number}번 문항 응답 집계 출처 열기`);
        row.append(sourceLink);
      }
      reviewList.append(row);
    });
    syncKangarooPracticeLocale();
    $("report-review-items").hidden = result.reviewItems.length === 0;
    const reasonHost = $("report-reasons");
    reasonHost.replaceChildren();
    if (result.counts.wrong > 0) {
      const reasonHeading = document.createElement("h3"); reasonHeading.textContent = `오답 이유 · ${result.reasonClassified}/${result.counts.wrong}개 분류`; reasonHost.append(reasonHeading);
      const reasonNote = document.createElement("p"); reasonNote.className = "report-evidence-note";
      reasonNote.textContent = "선택한 오답 이유만 모았어요. 이유를 고르지 않은 오답은 집계하지 않습니다.";
      reasonHost.append(reasonNote);
      if (result.reasons.length) result.reasons.forEach(function (reason) {
        const row = document.createElement("p"); row.textContent = `${reason.name} · ${reason.count}문항`; reasonHost.append(row);
      });
      else { const empty = document.createElement("p"); empty.textContent = "아직 선택된 오답 이유가 없습니다."; reasonHost.append(empty); }
    }
    if (result.counts.blank > 0) {
      const blankReasonHeading = document.createElement("h3"); blankReasonHeading.textContent = `미응답 이유 · ${result.blankReasonClassified}/${result.counts.blank}개 공란 분류`; reasonHost.append(blankReasonHeading);
      const blankReasonNote = document.createElement("p"); blankReasonNote.className = "report-evidence-note";
      blankReasonNote.textContent = "직접 선택한 미응답 이유예요. 결과를 저장하면 누적 진단에도 반영해요.";
      reasonHost.append(blankReasonNote);
      if (result.blankReasons.length) result.blankReasons.forEach(function (reason) {
        const row = document.createElement("p"); row.textContent = `${reason.name} · ${reason.count}문항`; reasonHost.append(row);
      });
      else { const empty = document.createElement("p"); empty.textContent = "아직 선택된 미응답 이유가 없습니다."; reasonHost.append(empty); }
    }
    const lowestAreas = result.lowestDomains.map(function (entry) { return `${entry.name} ${entry.correct}/${entry.attempted}`; });
    setText("report-next", lowestAreas.length
      ? `표시한 풀이 문항 중 정답 비율이 가장 낮게 나온 영역은 ${lowestAreas.join(" · ")}입니다. 적은 문항의 관찰이므로 학습 수준을 판정하지 않아요.`
      : `두 개 이상 영역에서 각각 3문제 이상 푼 경우에만 정답 비율을 참고 비교해요.${result.unclassified ? ` 영역 미분류 ${result.unclassified}문항은 직접 확인해 주세요.` : ""}`);
    const practiceDomains = Array.from(new Set(result.reviewItems.map(function (item) { return item.domain; }).filter(function (domain) { return domain !== "unclassified"; })));
    const practiceParams = new URLSearchParams();
    if (practiceDomains.length) practiceParams.set("domains", practiceDomains.join(","));
    practiceParams.set("sourceYear", $("archive-year").value || params.get("year") || "");
    practiceParams.set("sourceForm", $("archive-form").value || params.get("form") || "");
    practiceParams.set("sourceQuestions", result.reviewItems.map(function (item) { return item.number; }).join(","));
    if (sourceConcepts.size) practiceParams.set("sourceConcepts", [...sourceConcepts].join(","));
    const conceptLink = $("report-concept-path-link");
    if (conceptLink) {
      // Use the recurring reviewed concept first. A tie keeps source order.
      const ranked = [...courseEvidence].sort(([, a], [, b]) => b.length - a.length).map(([tag]) => tag);
      const recommended = conceptGraph?.studyForTags(ranked);
      conceptLink.hidden = !recommended;
      if (recommended) {
        const { node, path } = recommended;
        const questions = [...new Set(node.tags.flatMap(concept => courseEvidence.get(concept) || []))].sort((a, b) => a - b);
        const query = new URLSearchParams({ ...studyContext, sourceQuestions: questions.join(","),
          grade: String(grade), conceptPath: path.id, conceptNode: node.id });
        conceptLink.href = "./boarding-roadmap.html?" + query.toString() + "#my-study";
      } else {
        conceptLink.removeAttribute("href");
      }
    }
    const followUpRoutes = {
      amc8: { href: `./amc8-grade7-mock-exam.html?${new URLSearchParams({ grade: String(grade), domains: practiceDomains.join(","), sourceYear: practiceParams.get("sourceYear") || "", sourceForm: practiceParams.get("sourceForm") || "", sourceQuestions: practiceParams.get("sourceQuestions") || "", sourceConcepts: practiceParams.get("sourceConcepts") || "" }).toString()}`, title: "지필드 AMC 8 범위 모의고사", copy: "원본에서 표시한 개념을 지필드 자체 모의고사와 후속 창작 연습으로 연결합니다. 원본 결과와 모의고사 결과는 별도로 확인해요." },
      amc10: { href: `./amc10-gfield-mock-exam.html?${new URLSearchParams({ grade: String(grade), domains: practiceDomains.join(","), sourceYear: practiceParams.get("sourceYear") || "", sourceForm: practiceParams.get("sourceForm") || "", sourceQuestions: practiceParams.get("sourceQuestions") || "", sourceConcepts: practiceParams.get("sourceConcepts") || "" }).toString()}`, title: "지필드 AMC 10 범위 모의고사", copy: "원본에서 틀리거나 비워 둔 문항의 개념을 지필드 자체 모의고사와 연결해 연습합니다. 연결 문항이 없는 개념은 영역 연습으로 이어집니다." },
      amc12: { href: `./amc12-gfield-mock-exam.html?${new URLSearchParams({ grade: String(grade), domains: practiceDomains.join(","), sourceYear: practiceParams.get("sourceYear") || "", sourceForm: practiceParams.get("sourceForm") || "", sourceQuestions: practiceParams.get("sourceQuestions") || "", sourceConcepts: practiceParams.get("sourceConcepts") || "" }).toString()}`, title: "지필드 AMC 12 범위 모의고사", copy: "원본에서 틀리거나 비워 둔 문항의 개념을 지필드 자체 모의고사와 연결해 연습합니다. 연결 문항이 없는 개념은 영역 연습으로 이어집니다." },
      aime: { href: `./aime-practice.html?${new URLSearchParams({ grade: String(grade), domains: practiceDomains.join(","), sourceYear: practiceParams.get("sourceYear") || "", sourceForm: practiceParams.get("sourceForm") || "", sourceQuestions: practiceParams.get("sourceQuestions") || "", sourceConcepts: practiceParams.get("sourceConcepts") || "" }).toString()}`, title: "지필드 AIME 개념 연습", copy: "원본에서 틀리거나 비워 둔 문항의 개념 태그와 일치하는 지필드 창작 문제를 먼저 보여 줍니다. 직접 연결되는 문항이 없는 경우 영역 연습으로 이어집니다." }
    };
    let followUpConfig = followUpRoutes[selectedFormat().id];
    const directPractice = { amc8: "amc8-topic-practice.html", amc10: "amc10-practice.html", amc12: "amc12-practice.html" }[selectedFormat().id];
    $("report-mock-link").hidden = !directPractice;
    if (directPractice && followUpConfig) {
      $("report-mock-link").href = followUpConfig.href;
      practiceParams.set("grade", String(grade));
      followUpConfig = { href: "./" + directPractice + "?" + practiceParams.toString(), title: "틀린 개념 연습", copy: "이번 회차에서 틀리거나 비워 둔 문항의 개념과 연결된 연습으로 이어집니다." };
    }
    if (kangarooPaper && [5, 6].includes(grade) && result.reviewItems.length) {
      followUpConfig = { href: `./competition-practice.html?program=kangaroo&grade=${grade}&locale=${encodeURIComponent(window.GFIELDContentI18n?.current() || "ko")}`,
        title: "지필드 Math Kangaroo 연습", copy: "5–6학년의 3·4·5점 유형을 연습해요." };
    }
    setText("kangaroo-result-solutions", kangarooLabels().solutions);
    const solutionsLink = $("kangaroo-result-solutions");
    solutionsLink.hidden = !kangarooPaper;
    solutionsLink.classList.add("kangaroo-board-link");
    if (kangarooPaper) setKangarooBoardLink(solutionsLink, 1, kangarooReviewLocale());
    else solutionsLink.removeAttribute("href");
    $("report-follow-up").hidden = !followUpConfig;
    if (followUpConfig) {
      setText("report-follow-up-copy", followUpConfig.copy);
      $("report-follow-up-link").href = followUpConfig.href;
      $("report-follow-up-link").textContent = `${followUpConfig.title} →`;
    }
    const strategyResources = window.GFIELDAMCMAAStrategyResources;
    const officialStrategyResources = strategyResources ? strategyResources.forContest(selectedFormat().id, result.reviewItems) : null;
    const strategySection = $("maa-contest-resources");
    const strategyList = $("maa-contest-resource-list");
    strategyList.replaceChildren();
    strategySection.hidden = !officialStrategyResources;
    if (!strategySection.hidden) {
      setText("maa-contest-resources-title", officialStrategyResources.title);
      setText("maa-contest-resources-description", officialStrategyResources.description);
      setText("maa-resource-index-link", officialStrategyResources.indexTitle);
      officialStrategyResources.resources.forEach(function (resource) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = resource.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = resource.title;
        item.append(link);
        strategyList.append(item);
      });
    }
    syncReportLinkLocale();
    lastOverviewContext = {
      result: result,
      programId: selectedFormat().id,
      grade: grade,
      year: selectedYear,
      form: selectedForm,
      title: selectedFormat().id === "aime" ? "AIME" : selectedFormat().title,
      reference: selectedFormat().id === "aime" ? cohort : amcCohort,
      sourceUrl: $(selectedFormat().id === "aime" ? "aime-cohort-source" : "amc-cohort-source").getAttribute("href"),
      bands: selectedFormat().id === "aime" ? aimeReference && aimeReference.bands : amcReference && amcReference.bands
    };
    refreshScoreOverview();
    $("save-diagnostic").hidden = !localRecords;
    if (!$("save-diagnostic").disabled) $("diagnostic-save-status").textContent = "";
    document.querySelector(".review-report").hidden = false;
    syncExamFlow();
    document.querySelector(".review-layout").classList.remove("is-empty");
    $("report-title").focus({ preventScroll: true });
    $("report-title").scrollIntoView({ block: "start" });
    document.dispatchEvent(new CustomEvent("gfield:paper-study-result", { detail: { complete: Boolean(result.complete && lastAutoGradeSummary && (result.attempted > 0 || window.GFIELDOriginalPaperExam && window.GFIELDOriginalPaperExam.isSubmitted())), score: result.complete && result.scoreEstimate ? { points: result.scoreEstimate.points, max: result.scoreEstimate.max } : null } }));
  }
  const countRangeCopy = {
    ko: { title: "점수별 응시 인원 범위", people: "인원 범위", source: "MAA 그래프 ↗",
      gaps: " 점수를 확인할 수 있는 막대만 표에 표시해요.",
      unavailable: "그래프에서 내 점수에 해당하는 막대를 확인할 수 없어요.",
      scope: n => `MAA 그래프 표본 ${n}명. 막대 높이에서 읽은 범위예요.`,
      reportedScope: n => `MAA 응시자 ${n}명. 그래프의 막대 높이와 공식 통계를 함께 반영한 범위예요.`,
      position: (lower, tied, higher) => `낮은 점수 ${lower}명 · 동점 ${tied}명 · 높은 점수 ${higher}명` },
    en: { title: "Estimated contestants by score", people: "Count range", source: "MAA chart ↗",
      gaps: " The table lists bars with identifiable scores.",
      unavailable: "The chart does not identify the bar for your score.",
      scope: n => `MAA chart of ${n} contestants. The ranges come from the bar heights.`,
      reportedScope: n => `MAA report for ${n} contestants. The ranges use the chart and the published statistics.`,
      position: (lower, tied, higher) => `${lower} below your score · ${tied} at your score · ${higher} above your score` },
    "zh-Hans": { title: "各分数的参赛人数范围", people: "人数范围", source: "美国数学协会图表 ↗",
      gaps: " 表格仅列出能确认分数的柱形。",
      unavailable: "在图表中无法确认对应你分数的柱形。",
      scope: n => `美国数学协会图表涵盖 ${n} 名参赛者。人数范围根据柱形高度换算。`,
      reportedScope: n => `美国数学协会报告涵盖 ${n} 名参赛者。人数范围根据图表和公布的统计数据计算。`,
      position: (lower, tied, higher) => `${lower} 人分数较低 · ${tied} 人与你同分 · ${higher} 人分数较高` },
  };
  function formatCountRange(format, [low, high]) {
    return low === high ? format.format(low) : `${format.format(low)}–${format.format(high)}`;
  }
  function frequencyObservation(rows, step, partial, estimated, positionBand) {
    return { rows: rows, step: step, partial: Boolean(partial), estimated: Boolean(estimated), positionBand: positionBand || null };
  }
  function overallPopulationLabel(population, locale) {
    const labels = {
      ko: { Global: "전 세계", "United States": "미국", "United States and Canada": "미국·캐나다", "MAA Overall reported-grade cohort": "MAA 보고 학년 응시 집단" },
      en: { Global: "Global", "United States": "United States", "United States and Canada": "US/Canada", "MAA Overall reported-grade cohort": "MAA reported-grade cohort" },
      "zh-Hans": { Global: "全球", "United States": "美国", "United States and Canada": "美国/加拿大", "MAA Overall reported-grade cohort": "MAA报告年级参赛群体" }
    };
    return (labels[locale] || labels.ko)[population] || population;
  }
  function refreshAimeArchivedSummary() {
    const context = lastOverviewContext;
    const summary = context?.programId === "aime" && context.result.complete && context.result.scoreEstimate
      && window.GFIELDAimeScoreDistributionReference?.archivedSummaryFor(context.year, context.form);
    $("aime-archived-summary").hidden = !summary;
    if (!summary) return;
    const locale = window.GFIELDContentI18n?.current() || "ko";
    const labels = {
      ko: { title: "같은 회차 성적 요약", score: "내 점수", average: "평균", median: "중앙값",
        scope: "보존 자료의 응시 인원과 지역 범위는 확인되지 않았어요.", source: "성적 자료 ↗" },
      en: { title: "Scores from the same paper", score: "Your score", average: "Mean", median: "Median",
        scope: "The archived summary gives no verified headcount or geographic scope.", source: "Archived scores ↗" },
      "zh-Hans": { title: "同场考试成绩摘要", score: "你的分数", average: "平均分", median: "中位数",
        scope: "存档资料的参赛总人数和地区范围未获确认。", source: "成绩存档 ↗" }
    };
    const copy = labels[locale === "en-SG" ? "en" : locale] || labels.ko;
    const scores = [];
    if (Number.isFinite(summary.average)) {
      const mean = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(summary.average);
      scores.push(`${copy.average} ${mean}`);
    }
    scores.push(`${copy.median} ${summary.median}`);
    setText("aime-archived-summary-title", `${summary.title} · ${copy.title}`);
    const cohortStats = document.createElement("span");
    cohortStats.id = "aime-archived-summary-cohort-stats";
    cohortStats.textContent = scores.join(" · ");
    $("aime-archived-summary-scores").replaceChildren(`${copy.score} ${context.result.scoreEstimate.points}/15 · `, cohortStats);
    setText("aime-archived-summary-scope", copy.scope);
    const link = $("aime-archived-summary-source");
    link.href = summary.sourceUrl;
    link.textContent = copy.source;
  }
  function refreshAimeScoreCounts() {
    const context = lastOverviewContext;
    const useAime = context?.programId === "aime" && context.result.complete && context.result.scoreEstimate;
    const official = useAime && context.reference?.scoreCounts;
    const archive = useAime && !official && window.GFIELDAimeScoreDistributionReference?.archivedFrequencyFor(context.year, context.form);
    const library = window.GFIELDAMCHistoricalScoreCounts;
    const range = useAime && !official && !archive && library?.chartRangeFor("aime", context.year, context.form);
    const counts = official || archive?.scoreCounts || range?.countRanges;
    const details = $("aime-score-counts");
    const sourceLink = $("aime-score-counts-archive-source");
    details.hidden = !counts;
    sourceLink.hidden = !(archive || range);
    if (!counts) {
      details.open = false;
      $("aime-score-counts-rows").replaceChildren();
      return null;
    }
    const locale = window.GFIELDContentI18n?.current() || "ko";
    const format = new Intl.NumberFormat(locale);
    const labels = {
      ko: { title: "점수별 응시 인원", score: "정답 수", people: "응시 인원",
        position: (below, tied, above) => `낮은 점수 ${below}명 · 동점 ${tied}명 · 높은 점수 ${above}명`,
        method: "MAA가 공개한 해당 회차 분포 그래프에서 인원을 환산했습니다.",
        partialPosition: (tied, above) => `동점 ${tied}명 · 높은 점수 ${above}명`,
        zeroPosition: above => `0점 동점 인원 미확인 · 1점 이상 ${above}명`,
        partialChart: n => `공개 자료의 미국 표본에서 1점 이상 ${n}명을 확인했어요. 0점에 결시자가 포함됐을 수 있어요.`,
        chart: n => `공개 자료의 미국 표본 ${n}명. 누적 비율을 인원으로 환산했어요.`,
        overallTable: n => `MAA 전체 성적표에 기록된 ${n}명이에요.`,
        copyOfReport: n => `AoPS에 게시된 집계 ${n}명. 게시자는 MAA에서 받은 수치라고 밝혔으며 표본의 지역은 확인되지 않았어요.`, source: "게시 자료 ↗" },
      en: { title: "Number of contestants by score", score: "Correct answers", people: "Contestants",
        position: (below, tied, above) => `${below} below your score · ${tied} at your score · ${above} above your score`,
        method: "Counts were recovered from the MAA distribution chart for this paper.",
        partialPosition: (tied, above) => `${tied} at your score · ${above} above your score`,
        zeroPosition: above => `Count at zero unavailable · ${above} scored 1 or higher`,
        partialChart: n => `The published U.S. data identifies ${n} people with scores of 1 or higher. The zero-score group may include absences.`,
        chart: n => `Published U.S. cohort of ${n}. Counts were recovered from cumulative percentages.`,
        overallTable: n => `The MAA overall score report lists ${n} contestants.`,
        copyOfReport: n => `AoPS transcription covering ${n}. The poster attributes the counts to the MAA. The geographic scope is unspecified.`, source: "Published source ↗" },
      "zh-Hans": { title: "各分数的参赛人数", score: "答对题数", people: "参赛人数",
        position: (below, tied, above) => `${below} 人低于你的分数 · ${tied} 人与你同分 · ${above} 人高于你的分数`,
        method: "人数根据美国数学协会公布的本场分布图换算。",
        partialPosition: (tied, above) => `${tied} 人与你同分 · ${above} 人高于你的分数`,
        zeroPosition: above => `0 分人数未确认 · ${above} 人得 1 分或以上`,
        partialChart: n => `公开的美国样本中有 ${n} 人得 1 分或以上。0 分组可能包括缺考者。`,
        chart: n => `公开资料中的美国样本共 ${n} 人。人数由累计百分比换算。`,
        overallTable: n => `美国数学协会的总成绩表记录了 ${n} 名参赛者。`,
        copyOfReport: n => `AoPS 帖文收录 ${n} 人。发帖人称数据来自美国数学协会，地理范围未注明。`, source: "资料出处 ↗" }
    };
    const language = locale === "en-SG" ? "en" : locale;
    const copy = labels[language] || labels.ko;
    const rangeCopy = countRangeCopy[language] || countRangeCopy.ko;
    const points = context.result.scoreEstimate.points;
    const minimum = archive?.minimum ?? 0;
    setText("aime-score-counts-title", range ? rangeCopy.title : copy.title);
    setText("aime-score-counts-score", copy.score);
    setText("aime-score-counts-people", range ? rangeCopy.people : copy.people);
    if (range) {
      const chartPosition = library.chartPositionFor(range, points);
      setText("aime-score-counts-position", chartPosition ? rangeCopy.position(...[chartPosition.below, chartPosition.tied, chartPosition.above].map(value => formatCountRange(format, value))) : rangeCopy.unavailable);
      const describeScope = range.cumulativeCountRanges ? rangeCopy.reportedScope : rangeCopy.scope;
      setText("aime-score-counts-method", describeScope(format.format(range.participants)));
    } else {
      const index = points - minimum;
      const lower = counts.slice(0, Math.max(0, index)).reduce((sum, value) => sum + value, 0);
      const tied = counts[index] ?? 0;
      const participants = counts.reduce((sum, count) => sum + count, 0);
      const above = format.format(participants - lower - tied);
      const tiedCount = format.format(tied);
      const position = minimum === 0 ? copy.position(format.format(lower), tiedCount, above)
        : index < 0 ? copy.zeroPosition(above) : copy.partialPosition(tiedCount, above);
      setText("aime-score-counts-position", position);
      const archiveMethods = { "us-chart": minimum ? copy.partialChart : copy.chart, "overall-table": copy.overallTable, "forum-transcription": copy.copyOfReport };
      const describeArchive = archive && archiveMethods[archive.kind];
      setText("aime-score-counts-method", describeArchive ? describeArchive(format.format(participants)) : copy.method);
    }
    if (archive || range) {
      sourceLink.href = (archive || range).sourceUrl;
      sourceLink.textContent = range ? rangeCopy.source : copy.source;
    }
    const observations = [];
    const values = counts.map(function (count, index) {
      const score = range
        ? range.plottedScores ? range.plottedScores[index] : (range.minimum ?? 0) + index
        : index + minimum;
      if (score === null) return null;
      const low = range ? count[0] : count;
      const high = range ? count[1] : count;
      observations.push({ score: score, low: low, high: high });
      const row = document.createElement("tr");
      if (score === points) { row.className = "is-current"; row.setAttribute("aria-current", "true"); }
      const scoreCell = document.createElement("th"); scoreCell.scope = "row"; scoreCell.textContent = format.format(score);
      const countCell = document.createElement("td"); countCell.textContent = range ? formatCountRange(format, count) : format.format(count);
      row.append(scoreCell, countCell);
      return row;
    }).filter(Boolean);
    $("aime-score-counts-rows").replaceChildren(...values);
    const partial = Boolean(archive && archive.minimum > 0 || range && (range.minimum > 0 || range.plottedScores?.includes(null)));
    const participants = range ? range.participants : counts.reduce((sum, value) => sum + value, 0);
    const rawPosition = range ? library.chartPositionFor(range, points) : {
      below: counts.slice(0, Math.max(0, points - minimum)).reduce((sum, value) => sum + value, 0),
      tied: counts[points - minimum] ?? 0,
      above: counts.slice(Math.max(0, points - minimum + 1)).reduce((sum, value) => sum + value, 0)
    };
    const identified = range ? library.chartCoverageForPosition(range, points) : !partial;
    const totalLow = range ? range.countRanges.reduce((sum, item) => sum + item[0], 0) : counts.reduce((sum, count) => sum + count, 0);
    const totalHigh = range ? range.countRanges.reduce((sum, item) => sum + item[1], 0) : totalLow;
    const cohortMatches = Number.isInteger(participants) && totalLow <= participants && totalHigh >= participants;
    const positionBand = identified && cohortMatches && rawPosition
      ? window.GFIELDPaperScoreRange.scorePositionBand(rawPosition.below, rawPosition.tied, rawPosition.above, participants) : null;
    return frequencyObservation(observations, 1, partial, Boolean(range), positionBand);
  }
  function refreshAmcHistoricalScoreCounts() {
    const context = lastOverviewContext;
    const library = window.GFIELDAMCHistoricalScoreCounts;
    const complete = context?.programId !== "aime" && context?.result.complete && context.result.scoreEstimate;
    let ref = complete && (library?.referenceFor(context.programId, context.year, context.form)
      || library?.chartRangeFor(context.programId, context.year, context.form));
    let overallFallback = null;
    if (!ref && context?.programId === "amc8" && complete) {
      overallFallback = window.GFIELDAMC8OverallCohortReference?.referenceFor(context.year, context.result.scoreEstimate.points);
      if (Array.isArray(overallFallback?.scoreCounts)) {
        const countTotal = overallFallback.scoreCounts.reduce((sum, count) => sum + count, 0);
        ref = { counts: overallFallback.scoreCounts, minimum: 0, scoreStep: 1,
          participants: countTotal === overallFallback.distributionParticipants ? overallFallback.distributionParticipants : null, sourceUrl: overallFallback.sourceUrl };
      }
    }
    const panel = $("amc-historical-score-counts");
    const rows = $("amc-historical-counts-rows");
    panel.hidden = !ref;
    if (!ref) {
      panel.open = false;
      rows.replaceChildren();
      return null;
    }
    const locale = window.GFIELDContentI18n?.current() || "ko";
    const format = new Intl.NumberFormat(locale);
    const labels = {
      ko: { title: "점수별 응시 인원", score: "점수", people: "응시 인원", source: "MAA 보존본 ↗",
        full: n => `MAA 점수표 표본 ${n}명`, partial: minimum => `MAA 보존본은 ${minimum}점부터 확인할 수 있어요.`,
        position: (below, tied, above) => `내 점수보다 낮은 점수 ${below}명 · 같은 점수 ${tied}명 · 높은 점수 ${above}명`,
        above: (count, ties) => `내 점수보다 높은 점수 ${count}명 · 같은 점수 ${ties}명`,
        unavailable: "내 점수의 응시 인원은 보존본에서 확인할 수 없어요.", overallTable: n => `${n}명` , tableSource: "점수표 출처" },
      en: { title: "Number of contestants by score", score: "Score", people: "Contestants", source: "Archived MAA report ↗",
        full: n => `${n} contestants in this MAA table`, partial: minimum => `Archived MAA table covers scores from ${minimum} upward.`,
        position: (below, tied, above) => `${below} below your score · ${tied} at your score · ${above} above your score`,
        above: (count, ties) => `${count} above your score · ${ties} at your score`,
        unavailable: "Your score is outside the available range.", overallTable: n => `${n} contestants`, tableSource: "Score table source" },
      "zh-Hans": { title: "各分数的参赛人数", score: "分数", people: "参赛人数", source: "美国数学协会存档 ↗",
        full: n => `这份美国数学协会表格涵盖 ${n} 名参赛者`, partial: minimum => `存档表格收录 ${minimum} 分及以上的数据。`,
        position: (below, tied, above) => `${below} 人低于你的分数 · ${tied} 人与你同分 · ${above} 人高于你的分数`,
        above: (count, ties) => `${count} 人的分数高于你的分数 · ${ties} 人与你同分`,
        unavailable: "存档表格未收录你的分数。", overallTable: n => `${n} 人`, tableSource: "成绩表出处" },
    };

    const language = locale === "en-SG" ? "en" : locale;
    const copy = labels[language] || labels.ko;
    const rangeCopy = countRangeCopy[language] || countRangeCopy.ko;
    const points = context.result.scoreEstimate.points;
    const isChartRange = Boolean(ref.countRanges);
    const position = isChartRange ? library.chartPositionFor(ref, points) : library.positionFor(ref, points);
    const renderNumber = value => format.format(value);
    const renderRange = value => formatCountRange(format, value);
    const chartGaps = ref.plottedScores?.includes(null) ? rangeCopy.gaps : "";
    const describeChartScope = ref.cumulativeCountRanges ? rangeCopy.reportedScope : rangeCopy.scope;
    const description = overallFallback
      ? `${overallPopulationLabel(overallFallback.population, language)} · ${copy.overallTable(renderNumber(ref.participants))}`
      : isChartRange ? describeChartScope(renderNumber(ref.participants)) + chartGaps
      : ref.participants === null ? copy.partial(renderNumber(ref.minimum)) : copy.full(renderNumber(ref.participants));
    setText("amc-historical-counts-title", isChartRange ? rangeCopy.title : copy.title);
    setText("amc-historical-counts-score", copy.score);
    setText("amc-historical-counts-people", isChartRange ? rangeCopy.people : copy.people);
    setText("amc-historical-counts-scope", description);
    setText("amc-historical-counts-position", !position ? (isChartRange ? rangeCopy.unavailable : copy.unavailable)
      : isChartRange ? rangeCopy.position(renderRange(position.below), renderRange(position.tied), renderRange(position.above))
      : position.below === null ? copy.above(renderNumber(position.above), renderNumber(position.tied))
      : copy.position(renderNumber(position.below), renderNumber(position.tied), renderNumber(position.above)));
    const link = $("amc-historical-counts-source");
    link.href = ref.sourceUrl;
    link.textContent = overallFallback ? copy.tableSource : isChartRange ? rangeCopy.source : copy.source;
    const entries = [];
    const observations = [];
    const step = ref.scoreStep ?? (context.programId === "amc8" ? 1 : library.step);
    (ref.countRanges || ref.counts).forEach(function (count, index) {
      const score = ref.plottedScores ? ref.plottedScores[index] : ref.minimum + index * step;
      if (score === null) return;
      const low = isChartRange ? count[0] : count;
      const high = isChartRange ? count[1] : count;
      observations.push({ score: score, low: low, high: high });
      const row = document.createElement("tr");
      if (score === points) { row.className = "is-current"; row.setAttribute("aria-current", "true"); }
      const scoreCell = document.createElement("th");
      scoreCell.scope = "row";
      scoreCell.textContent = renderNumber(score);
      const countCell = document.createElement("td");
      countCell.textContent = isChartRange ? renderRange(count) : renderNumber(count);
      row.append(scoreCell, countCell);
      entries.push(row);
    });
    rows.replaceChildren(...entries);
    const partial = Boolean(ref.minimum > 0 || ref.plottedScores?.includes(null));
    const participants = ref.participants ?? (ref.counts && ref.minimum === 0 ? ref.counts.reduce((sum, value) => sum + value, 0) : null);
    const identified = isChartRange ? library.chartCoverageForPosition(ref, points) : !partial;
    const totalLow = isChartRange ? ref.countRanges.reduce((sum, item) => sum + item[0], 0) : participants;
    const totalHigh = isChartRange ? ref.countRanges.reduce((sum, item) => sum + item[1], 0) : participants;
    const cohortMatches = Number.isInteger(participants) && totalLow <= participants && totalHigh >= participants;
    const positionBand = identified && cohortMatches && position
      ? window.GFIELDPaperScoreRange.scorePositionBand(position.below, position.tied, position.above, participants) : null;
    return frequencyObservation(observations, step, partial, isChartRange, positionBand);
  }
  function refreshScoreOverview() {
    if (!lastOverviewContext) return;
    refreshAimeArchivedSummary();
    const aimeFrequency = refreshAimeScoreCounts();
    const amcFrequency = refreshAmcHistoricalScoreCounts();
    const range = window.GFIELDPaperScoreRange;
    const context = lastOverviewContext;
    const format = paperLibrary && paperLibrary.formatFor(context.programId, context.year, context.form);
    const records = localRecords ? localRecords.storage.loadCompetitionDiagnosticHistory(grade, context.programId) : [];
    const attempts = records.map(function (record) { return range.attemptFromDiagnostic(record, paperLibrary, kangarooLibrary); }).filter(Boolean);
    const current = context.result.scoreEstimate;
    const kangaroo = context.programId === "kangaroo";
    const paper = kangaroo ? selectedKangarooPaper() : null;
    const edition = paper?.officialKey ? paper.printPublisher : null;
    const adjusted = Boolean(kangaroo ? context.result.voidedCount : format?.scoreAdjustment);
    const scoringKey = kangaroo ? (adjusted ? null : ["3-4-5", context.result.itemCount / 3, edition].filter(Boolean).join(":")) : range.scoringKey(format);
    const examDate = $("review-exam-date").value;
    const today = localToday();
    const asOf = examDate && examDate <= today ? examDate : today;
    if (context.result.complete && current && scoringKey && !adjusted) attempts.push({ programId: context.programId, grade: grade, year: context.year, form: context.form,
      points: current.points, max: current.max, scoringKey,
      examDate: examDate || (kangaroo ? today : ""), savedAt: "~current", complete: true });
    const forecast = range.forecast(attempts, { programId: context.programId, grade: grade, max: current?.max || format?.scoring?.max,
      scoringKey, adjusted, asOf });
    const kangarooRank = kangaroo ? kangarooRankNote(paper, current?.points) : null;
    window.GFIELDPaperScoreOverview.render(Object.assign({}, context, { scoringFormat: format, forecast, adjustedScore: adjusted, examDate, kangarooRank,
      frequency: context.programId === "aime" ? aimeFrequency : amcFrequency, locale: window.GFIELDContentI18n?.current() || "ko" }));
    window.GFIELDPaperLearningProfileUI.current({ programId: context.programId, grade: grade, paper: { year: context.year, form: context.form,
      edition: edition || undefined }, domains: context.result.domains,
      reviewQuestions: kangaroo ? savedKangarooReviewQuestions(paper) : null,
      concepts: collectConceptEvidence(context.programId, context.year, context.form) });
  }
  function localToday() { return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
  function kangarooStudyEvidenceFor(paper, number) {
    if (!paper || paper.officialKey?.voidedQuestions?.includes(number)) return null;
    const publisher = paper.officialKey ? paper.printPublisher : "us";
    const bankPublisher = kangarooPractice?.editionFor(paper.year, paper.form)?.publisher || "us";
    if (publisher !== bankPublisher) return null;
    const reference = kangarooPractice?.referenceFor(paper.year, paper.form, number);
    if (!reference) return null;
    const tag = window.GFIELDKangarooStudyTags?.tagFor(paper.year, paper.form, publisher, number, reference.sourceConcepts);
    const course = tag ? window.GFIELDConceptPaths?.studyForTags([tag]) : null;
    return { reference, tag, course };
  }
  function collectConceptEvidence(program, year, form) {
    const paper = program === "kangaroo" ? selectedKangarooPaper() : null;
    const edition = paper?.officialKey ? paper.printPublisher : "us";
    const bankEdition = kangarooPractice?.editionFor(year, form)?.publisher || "us";
    if (program === "kangaroo" && (!paper || paper.year !== year || paper.form !== form || edition !== bankEdition)) return [];
    return window.GFIELDPaperLearningProfile.conceptsFromMarks(readMarks(), function (number) {
      if (program === "kangaroo") {
        const evidence = kangarooStudyEvidenceFor(paper, number);
        return evidence?.course ? { sourceConcepts: [evidence.tag] } : evidence?.reference;
      }
      if (answerKeyReference?.answerFor(program, year, form, number)?.voided) return null;
      const reference = itemConceptReference ? itemConceptReference.referenceFor(program, year, form, number) : null;
      const primary = window.GFIELDConceptPaths?.reviewedTagFor(reference);
      return primary ? { sourceConcepts: [primary] } : reference;
    });
  }
  function savedKangarooReviewQuestions(paper) {
    const context = lastKangarooGrading;
    if (!paper || !context || kangarooManual || context.grade !== grade || context.form !== paper.form
      || context.scope !== kangarooKeyScope(paper) || context.autoGradeSummary !== lastAutoGradeSummary
      || !selectedKangarooAnswers() || !lastDiagnostic.scoreEstimate) return null;
    const publisher = paper.officialKey ? paper.printPublisher : "us";
    const authoredPublisher = kangarooPractice?.editionFor(paper.year, paper.form)?.publisher || "us";
    if (publisher !== authoredPublisher || !kangarooPractice?.referenceFor(paper.year, paper.form, 1)) return null;
    const reviewQuestions = { wrong: [], blank: [] };
    lastDiagnostic.reviewItems.forEach(function (item) {
      if (item.status === "wrong") reviewQuestions.wrong.push(item.number);
      else if (item.status === "blank") reviewQuestions.blank.push(item.number);
    });
    reviewQuestions.wrong.sort(function (a, b) { return a - b; });
    reviewQuestions.blank.sort(function (a, b) { return a - b; });
    return reviewQuestions.wrong.length || reviewQuestions.blank.length ? reviewQuestions : null;
  }
  function rememberAutoGrade(graded, format) {
    lastAutoGradeSummary = graded;
    lastAutoGradeScope = { program: format.id, year: Number($("archive-year").value || params.get("year")), form: $("archive-form").value || params.get("form") || "" };
  }
  function savedAuthoredReviewQuestions(format) {
    const program = format?.id;
    if (!["amc8", "amc10", "amc12", "aime"].includes(program) || !lastDiagnostic?.complete
      || !lastAutoGradeSummary || lastAutoGradeSummary.adjusted || !lastAutoGradeScope) return null;
    const year = Number($("archive-year").value || params.get("year"));
    const form = $("archive-form").value || params.get("form") || "";
    const voidedCount = Number(lastAutoGradeSummary.voidedCount || 0);
    if (lastAutoGradeScope.program !== program || lastAutoGradeScope.year !== year || lastAutoGradeScope.form !== form
      || !lastDiagnostic.scoreEstimate
      || lastAutoGradeSummary.itemCount + voidedCount !== lastDiagnostic.itemCount
      || voidedCount !== Number(lastDiagnostic.voidedCount || 0)
      || voidedCount !== (program === "amc12" && year === 2025 && form === "A" ? 1 : 0)
      || lastAutoGradeSummary.correctCount !== lastDiagnostic.counts.correct
      || lastAutoGradeSummary.wrongCount !== lastDiagnostic.counts.wrong
      || lastAutoGradeSummary.blankCount !== lastDiagnostic.counts.blank || lastDiagnostic.counts.unmarked !== 0) return null;
    const keyForm = answerKeyReference?.formFor(program, year, form);
    const authored = window.GFIELDAMCStudyPapers?.paperFor(program, year, form);
    if (!keyForm || !authored?.available || keyForm.itemCount !== lastDiagnostic.itemCount) return null;
    let keyedVoids = 0;
    for (let number = 1; number <= keyForm.itemCount; number += 1) {
      const answer = answerKeyReference.answerFor(program, year, form, number);
      if (!answer) return null;
      if (answer.voided) keyedVoids += 1;
    }
    if (keyedVoids !== voidedCount || lastDiagnostic.reviewItems.some(function (item) {
      return answerKeyReference.answerFor(program, year, form, item.number)?.voided === true;
    })) return null;
    const result = { wrong: [], blank: [] };
    lastDiagnostic.reviewItems.forEach(function (item) {
      if (item.status === "wrong") result.wrong.push(item.number);
      else if (item.status === "blank") result.blank.push(item.number);
    });
    result.wrong.sort((a, b) => a - b); result.blank.sort((a, b) => a - b);
    return result.wrong.length || result.blank.length ? result : null;
  }
  const kangarooQuestionsSaved = "이 기기에 결과와 복습할 문항 번호를 저장했어요.";
  if (window.GFIELDContentTranslations) {
    window.GFIELDContentTranslations[kangarooQuestionsSaved] = [
      "Results and question numbers to review were saved on this device.",
      "成绩和需复习的题号已保存在此设备。"
    ];
  }
  document.addEventListener("gfield:original-exam-started", function () {
    // Continuing an attempt must keep the answer fields and their tab draft.
    lastAutoGradeSummary = null;
    lastAutoGradeScope = null;
    clearAutomaticMarks();
    updateProgress();
    resetReport();
    syncExamFlow();
  });
  document.addEventListener("gfield:original-exam-ended", syncExamFlow);
  document.addEventListener("gfield:paper-answers-restored", function () { syncChoiceButtons(); updateProgress(); });
  $("review-exam-date").addEventListener("change", function () { if (!document.querySelector(".review-report").hidden) refreshScoreOverview(); });
  function changeReviewGrade(nextGrade) {
    grade = Number(nextGrade);
    if (["sasmo", "kangaroo"].includes(programId)) { renderSettings(); renderMarks(); return; }
    if (window.GFIELDPaperBookReader) window.GFIELDPaperBookReader.setGradeContext(grade);
    updateUrl(); renderSavedDiagnosticHistory();
    if (lastDiagnostic) renderResult(lastDiagnostic, lastAutoGradeSummary);
  }
  $("review-grade").addEventListener("change", function (event) { changeReviewGrade(event.target.value); });
  $("kangaroo-key-open").addEventListener("click", function () { $("kangaroo-key-file").click(); });
  $("kangaroo-key-file").addEventListener("change", async function (event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    const paper = selectedKangarooPaper();
    const scope = kangarooKeyScope(paper);
    const version = ++keyReadVersion;
    kangarooKeys.delete(scope);
    keyState = { scope, message: "reading" };
    $("kangaroo-grading-options").open = true;
    renderKangarooKeyControls();
    try {
      const key = await kangarooAnswerKey.read(file, paper.year, paper.officialKey);
      if (version !== keyReadVersion) return;
      kangarooKeys.set(scope, key);
      keyState = { scope, message: "loaded" };
      clearAlert("paper-error");
    } catch (error) {
      if (version !== keyReadVersion) return;
      const errorMessages = { "wrong-year": "wrongYear", "wrong-edition": "wrongEdition" };
      keyState = { scope, message: errorMessages[error.message] || "invalid" };
    }
    if (selectedFormat()?.id === "kangaroo") renderKangarooKeyControls();
  });
  $("kangaroo-mode").addEventListener("click", function () {
    kangarooManual = !kangarooManual;
    renderKangarooKeyControls();
    renderMarks();
    updateReviewSourceNote(selectedFormat());
    $("kangaroo-mode").focus({ preventScroll: true });
  });
  $("kangaroo-years").addEventListener("click", function (event) {
    const button = event.target.closest("[data-kangaroo-year]");
    if (!button || Number(button.dataset.kangarooYear) === kangarooYear) return;
    kangarooYear = Number(button.dataset.kangarooYear);
    renderKangarooPaperSources(selectedFormat());
    updateUrl();
    renderMarks();
  });
  $("review-program").addEventListener("change", function (event) { programId = event.target.value; $("review-paper-label").value = ""; $("review-paper-label").dataset.archiveDefault = ""; renderSettings(); renderMarks();
    if (selectedFormat() && params.get("view") !== "details" && window.GFIELDExamDesk) location.reload();
  });
  $("review-paper-label").addEventListener("input", function () { resetReport("내용이 바뀌었어요"); });
  $("clear-marks").addEventListener("click", function () {
    if (selectedFormat()?.id === "kangaroo") {
      const key = kangarooDraftIdentity(selectedKangarooPaper());
      if (key) { kangarooDraftCache.delete(key); try { sessionStorage.removeItem(kangarooDraftStorageKey(key)); } catch (_error) {} }
    }
    renderMarks(); $("review-paper-label").value = "";
  });
  $("paper-review-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const format = selectedFormat();
    if (!format) { showAlert("paper-error", "대회를 선택해 주세요."); return; }
    if (format.id === "kangaroo" && !kangarooManual) {
      const graded = applyPublicAnswerKey(format, { allowBlank: true });
      if (!graded) {
        showAlert("paper-error", kangarooLabels().waiting);
        $("kangaroo-grading-options").open = true;
        if (!$("kangaroo-key-open").hidden) $("kangaroo-key-open").focus();
        else $("kangaroo-grading-summary").focus();
        return;
      }
      rememberAutoGrade(graded, format);
    }
    const originalExam = window.GFIELDOriginalPaperExam;
    const submittedOriginal = Boolean(originalExam && originalExam.isRunning());
    if (submittedOriginal) {
      const graded = applyPublicAnswerKey(format, { allowBlank: true });
      if (!graded) { showAlert("paper-error", "선택한 회차의 정답표를 확인할 수 없습니다."); return; }
      rememberAutoGrade(graded, format); originalExam.finish();
    }
    const paperFormat = selectedPaperFormat(format);
    const keySupported = ["amc8", "amc10", "amc12", "aime"].includes(format.id);
    const keyForm = keySupported ? publicAnswerKeyForm(format, paperFormat) : null;
    if (!submittedOriginal && keySupported && !hasManualStatus() && (!lastAutoGradeSummary || !autoGradeScopeMatches(format))) {
      if (!keyForm) {
        showAlert("paper-error", "이 회차는 공개 정답표가 없어요. 각 문항의 ‘정답 확인’에서 맞힘·오답·미응답을 표시한 뒤 결과 보기를 누르세요.");
        focusFirstStatus();
        return;
      }
      if (!hasEnabledAnswer()) {
        showAlert("paper-error", "먼저 답을 하나 이상 입력해 주세요. 빈칸은 자동으로 미응답 처리됩니다.");
        focusFirstAnswer();
        return;
      }
      const graded = applyPublicAnswerKey(format);
      if (!graded) {
        showAlert("paper-error", "선택한 회차의 공개 정답표로 채점하지 못했어요. 문항별 정답 확인을 직접 표시해 주세요.");
        focusFirstStatus();
        return;
      }
      rememberAutoGrade(graded, format);
    }
    const result = analyzer.analyze(readMarks(), paperFormat ? paperFormat.itemCount : format.itemCount, format.id, paperFormat);
    if (!result.valid) { showAlert("paper-error", result.error === "문항별 표시와 영역을 확인하세요." ? "문항별 표시·영역·이유를 확인하세요." : result.error); return; }
    clearAlert("paper-error");
    renderResult(result, lastAutoGradeSummary);
    if ((submittedOriginal || format.id === "kangaroo" && !kangarooManual) && localRecords && !$("save-diagnostic").disabled) $("save-diagnostic").click();
  });
  $("apply-answer-key").addEventListener("click", function () {
    const format = selectedFormat();
    const result = applyPublicAnswerKey(format);
    if (!result) {
      $("answer-key-action-status").textContent = "먼저 답을 하나 이상 입력하고, 선택한 연도·시험형의 공개 정답표가 있는지 확인하세요.";
      return;
    }
    rememberAutoGrade(result, format);
    $("answer-key-action-status").textContent = `LIVE 답안 대조 완료 · 정답 ${result.correctCount} · 오답 ${result.wrongCount} · 미응답 ${result.blankCount}. 아래 ‘결과 보기’를 누르면 영역별 진단이 나옵니다.`;
    clearAlert("paper-error");
    resetReport("답안을 대조했어요");
  });
  $("save-diagnostic").addEventListener("click", function () {
    if (!lastDiagnostic || !localRecords) return;
    const format = selectedFormat();
    const kangarooPaper = format.id === "kangaroo" ? selectedKangarooPaper() : null;
    const examDate = $("review-exam-date").value || (kangarooPaper ? localToday() : "");
    if (!examDate) { $("review-extra-options").open = true; $("diagnostic-save-status").textContent = "풀이 날짜를 입력한 뒤 저장해 주세요."; $("review-exam-date").focus(); return; }
    const reviewQuestions = format.id === "kangaroo" ? savedKangarooReviewQuestions(kangarooPaper) : savedAuthoredReviewQuestions(format);
    const record = localRecords.storage.saveCompetitionDiagnostic({
      schemaVersion: "gfield-competition-diagnostic-v1", id: makeHistoryId(), programId: format.id, programTitle: format.title,
      grade: grade, paperLabel: kangarooPaper ? kangarooPaperTitle(kangarooPaper) : $("review-paper-label").value.trim(), examDate: examDate,
      paper: kangarooPaper || (paperLibrary && paperLibrary.archiveFor(format.id))
        ? { year: kangarooPaper?.year ?? Number($("archive-year").value), form: kangarooPaper?.form ?? ($("archive-form").value || ""),
          ...(kangarooPaper?.officialKey ? { edition: kangarooPaper.printPublisher } : {}),
          ...(lastDiagnostic.complete && lastDiagnostic.scoreEstimate ? { points: lastDiagnostic.scoreEstimate.points, max: lastDiagnostic.scoreEstimate.max } : {}) } : null,
      summary: { itemCount: lastDiagnostic.itemCount, ...(lastDiagnostic.voidedCount ? { voided: lastDiagnostic.voidedCount } : {}), correct: lastDiagnostic.counts.correct, wrong: lastDiagnostic.counts.wrong, blank: lastDiagnostic.counts.blank,
        unmarked: lastDiagnostic.counts.unmarked, attempted: lastDiagnostic.attempted, domainClassified: lastDiagnostic.domainClassified, reasonClassified: lastDiagnostic.reasonClassified },
      domains: lastDiagnostic.domains.map(function (domain) { return { id: domain.id, attempted: domain.attempted, correct: domain.correct, wrong: domain.wrong, blank: domain.blank }; }),
      reasons: lastDiagnostic.reasons.filter(function (reason) { return reason.count > 0; }).map(function (reason) { return { id: reason.id, count: reason.count }; }),
      concepts: collectConceptEvidence(format.id, kangarooPaper?.year ?? Number($("archive-year").value), kangarooPaper?.form ?? ($("archive-form").value || "")),
      blankReasons: lastDiagnostic.blankReasons.filter(function (reason) { return reason.count > 0; }).map(function (reason) { return { id: reason.id, count: reason.count }; }),
      ...(reviewQuestions ? { reviewQuestions: reviewQuestions } : {})
    });
    const amcResultDisclosure = lastDiagnostic.complete && ["amc8", "amc10", "amc12"].includes(format.id)
      ? `${format.title} 참고 원점수는 저장된 응답 수로 다시 계산할 수 있어요.`
      : "저장한 정답·오답·미응답 수와 영역별 합계로 입력 결과 일부를 유추할 수 있어요.";
    lastSavedDiagnosticId = record ? record.id : null;
    $("diagnostic-save-status").textContent = record ? record.reviewQuestions
      ? kangarooQuestionsSaved
      : `${record.programTitle} · Grade ${record.grade} 복습 요약을 이 기기에 저장했어요. 정답·오답·미응답 수와 영역별 합계를 저장합니다. ${amcResultDisclosure} 문항별 답과 번호는 저장하지 않습니다.`
      : "저장하지 못했어요. 입력한 학년과 문항 결과를 확인해 주세요.";
    $("save-diagnostic").disabled = Boolean(record);
    renderSavedDiagnosticHistory();
    refreshScoreOverview();
    if (kangarooPaper) renderKangarooPaperSources(format);
  });
  $("saved-diagnostic-list").addEventListener("click", function (event) {
    const button = event.target.closest("[data-remove-diagnostic]");
    if (!button || !localRecords) return;
    const removeButtons = Array.from($("saved-diagnostic-list").querySelectorAll(".saved-diagnostic-remove"));
    const removedIndex = removeButtons.indexOf(button);
    const removedCurrentResult = button.dataset.removeDiagnostic === lastSavedDiagnosticId;
    if (!localRecords.storage.removeCompetitionDiagnostic(button.dataset.removeDiagnostic)) {
      const message = "저장된 복습 요약을 지우지 못했어요. 다시 시도해 주세요.";
      if (document.querySelector(".review-report").hidden) announceSavedDiagnostic(message);
      else announceDiagnosticSaveStatus(message);
      return;
    }
    if (removedCurrentResult) {
      lastSavedDiagnosticId = null;
      $("save-diagnostic").disabled = false;
      if (document.querySelector(".review-report").hidden) announceSavedDiagnostic("저장한 복습 요약을 삭제했어요. 현재 결과를 다시 저장할 수 있어요.");
      else announceDiagnosticSaveStatus("저장한 복습 요약을 삭제했어요. 현재 결과를 다시 저장할 수 있어요.");
    } else {
      const message = lastDiagnostic ? "저장된 다른 복습 요약을 삭제했어요. 현재 결과의 저장 상태는 유지돼요." : "저장된 복습 요약을 삭제했어요.";
      if (document.querySelector(".review-report").hidden) announceSavedDiagnostic(message);
      else announceDiagnosticSaveStatus(message);
    }
    renderSavedDiagnosticHistory();
    if (!document.querySelector(".review-report").hidden) refreshScoreOverview();
    const nextRemoveButtons = Array.from($("saved-diagnostic-list").querySelectorAll(".saved-diagnostic-remove"));
    if (nextRemoveButtons.length) nextRemoveButtons[Math.min(removedIndex, nextRemoveButtons.length - 1)].focus();
    else $("review-program-buttons").focus();
  });
  // The round desk and detailed report share the same answer fields and grader.
  window.GFIELDReviewDesk = Object.freeze({
    selection() {
      const format = selectedFormat();
      if (!format) return null;
      const paper = format.id === "kangaroo" ? selectedKangarooPaper() : null;
      return {program: format.id, grade, year: paper?.year || Number($("archive-year").value),
        form: paper?.form || $("archive-form").value || "", spec: selectedPaperFormat(format),
        paper, answers: paper ? selectedKangarooAnswers() : null};
    },
    draft: () => readMarks().map(row=>row.answer),
    clear() {
      $("clear-marks").click();
    },
    submit({states, responses, manual}) {
      const format = selectedFormat(), spec = selectedPaperFormat(format);
      const rows = Array.from($("paper-mark-list").children);
      if (!spec || rows.length !== states.length || rows.length !== spec.itemCount) return null;
      lastAutoGradeSummary = lastAutoGradeScope = null;
      rows.forEach((row,i) => {
        if (states[i] === "void") return;
        const answer = row.querySelector('[data-field="answer"]');
        if (answer && !manual) answer.value = responses[i];
        const field = row.querySelector('[data-field="status"]');
        field.value = states[i]; row.dataset.state = states[i];
        row.dataset.statusOrigin = manual ? "manual" : "automatic";
        syncReasonField(row, states[i]);
        if(row.dataset.suggestedDomain && row.dataset.domainOrigin === "unclassified"){
          row.querySelector('[data-field="domain"]').value=row.dataset.suggestedDomain;
          row.dataset.domainOrigin="source-mapped";
        }
      });
      if (!manual) {
        const auto = applyPublicAnswerKey(format);
        if (!auto || readMarks().some((row,i)=>states[i]!=="void" && row.status!==states[i])) return null;
        rememberAutoGrade(auto,format);
      } else updateProgress();
      const entries = readMarks().map(row => manual ? {...row, answer:""} : row);
      const result = analyzer.analyze(entries, rows.length, format.id, spec);
      if (!result.valid || !result.complete) return null;
      renderResult(result, lastAutoGradeSummary);
      if (localRecords && !$("save-diagnostic").disabled) $("save-diagnostic").click();
      return {score:result.scoreEstimate, saved:Boolean(localRecords && $("save-diagnostic").disabled)};
    }
  });
  $("review-exam-date").value = localToday();
  renderSettings();
  renderMarks();
  renderSavedDiagnosticHistory();
  if (historyEngine) renderHistory();
})();
