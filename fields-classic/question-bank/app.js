import { FIELDS_QUESTION_BANK_ADAPTER } from "./fields-question-bank-adapter.js?v=20261207m";
import { mathText } from "./math-markup.js?v=20261129j";
import { GENERATORS } from "./generators.js?v=20261207m";
import { saveRecord } from "./study-progress.js?v=20261117a";
import { icon } from "./ui-icons.js?v=20261105b";
import { learningMapForType, learningMapInlineLabel } from "./learning-map.js?v=20260821a";
import { book01Markup } from "./book01-renderers.js?v=20261121d";
import { book02Markup } from "./book02-renderers.js?v=20261101m";
import { book03Markup } from "./book03-renderers.js?v=20261124j";
import { dimArc } from "./length-dim.js?v=20261124h";
import { book04Markup } from "./book04-renderers.js?v=20261123a";
import { book05Markup } from "./book05-renderers.js?v=20261129j";
import { book06Markup } from "./book06-renderers.js?v=20261129j";
import { book07Markup } from "./book07-renderers.js?v=20261023h";
import { book08Markup } from "./book08-renderers.js?v=20261129j";
import { book09Markup } from "./book09-renderers.js?v=20261121c";
import { book10Markup } from "./book10-renderers.js?v=20261126e";
import { mock06Markup } from "./mock06-renderers.js?v=20261123a";
import { PRINT_TEMPLATE_OPTIONS, layoutWorksheetPages, loadPrintTemplate, mountPrintTemplatePanel, printTemplateClasses } from "./print-templates.js?v=20261028w";
import { equalPartitionTreeMarkup, shapeSumTableMarkup, equalizeBagsMarkup, totalDifferenceBarsMarkup, balanceUnitEquationsMarkup, distinctShapeEquationsMarkup, numberSequencesMarkup, progressiveNumberTableMarkup, book2GrowthMarkup, centerNumberRuleMarkup, numberRuleGridMarkup, twoDigitComposeRuleMarkup, sudokuGridMarkup, symbolPatternSequenceMarkup } from "./book02-visuals.js?v=20261027b";
import { makeGeometryWorksheetProblem, geometryWorksheetMarkup } from "./geometry-worksheet-problem.js?v=20261101m";
import { foldGeometryHelpers, foldArrowSvg, foldStepArrowSvg, paperFoldMarkup, foldDiagonalGridMarkup, foldTwoDiagonalGridMarkup, foldCutPiecesMarkup, foldWidthStyle, foldStageSvg, foldCaptionSvg, FOLD_CAPTION_SPACE, foldNumberStrip, foldNumberPaperSvg, foldNumberPolygonSvg, foldCreaseSvg, foldWordStrip } from "./fold-visuals.js?v=20261123a";

// 문제·답·풀이 글의 「3/5」「2^3」을 화면·인쇄에서 수식으로 바꾼다(빗금 분수 금지, math-markup.js — 원장 2026-11-22 「정확한 수학 표현」).
// 1과정·2과정 유형 모두. 이미 수식(<math>)인 곳과 「8 13 6 / 7 9 11」처럼 띄어 쓴 줄 나눔 빗금은 그대로 둔다.
// 답(question.answer)은 채점에 그대로 쓰고 보여 줄 때만 바꾼다.
const mathShown = (question, text) => (text === null || text === undefined ? text : mathText(String(text)));
// 답 그림(칸 표)이 있을 때 곁에 붙이는 답 글. 칸 표를 줄마다 「/」로 이어 적은 답(마방진 「492/357/816」·「13 8 12 1 / 3 10 6 15 / …」)은
// 그림과 같은 수를 되풀이하고 분수처럼 읽히므로 뺀다(원장 2026-11-22 「정확한 수학 표현」). 채점용 답 값은 그대로다.
const rowCodedAnswer = (answer) => { const a = String(answer ?? "").trim(); return /^[\d\s]+(\/[\d\s]+)+$/.test(a) && (/\s\/\s/.test(a) || (a.match(/\//g) || []).length >= 2); };
// 답 그림이 표(줄마다 답을 다 적은 표)면 같은 답을 글로 한 번 더 쓰지 않는다(원장 2026-11-27 「답안 인쇄할 때 길게 한 줄로」)
const pictureAnswerText = (question, picture = "") => (rowCodedAnswer(question.answer) || /<table[\s>]/u.test(picture) ? "" : `<div class="answer-text">${mathShown(question, question.answer)}</div>`);

const {
  ageStages: AGE_STAGES,
  domains: DOMAINS,
  academyStyles: ACADEMY_STYLES,
  exams: EXAMS,
  practiceExamTypes: PRACTICE_EXAM_TYPES,
  diagnosticExamTypes: DIAGNOSTIC_EXAM_TYPES,
  finalExamTypes: FINAL_EXAM_TYPES,
  curriculum: CURRICULUM,
  course2Curriculum: COURSE2_CURRICULUM = [],
  course3Curriculum: COURSE3_CURRICULUM = [],
  course4Curriculum: COURSE4_CURRICULUM = [],
  textbookStages: TEXTBOOK_STAGES
} = FIELDS_QUESTION_BANK_ADAPTER.catalog;
// 2과정 권(본책 번호판·차시 학습지)도 같은 이름표로 찾는다. 문제은행 첫 화면에서는 「과정」 단추로 1과정·2과정 권을 나눠 보인다(SHOWN_BOOKS).
const bookById = (id) => CURRICULUM.find((book) => book.id === id) || COURSE2_CURRICULUM.find((book) => book.id === id) || COURSE3_CURRICULUM.find((book) => book.id === id) || COURSE4_CURRICULUM.find((book) => book.id === id) || null;
const { types: TYPES, sourceItems: SOURCE_QUESTION_INDEX, typeById } = FIELDS_QUESTION_BANK_ADAPTER;
const {
  questionClassificationForType,
  representativeConceptForType,
  textbookGuideForType
} = FIELDS_QUESTION_BANK_ADAPTER.services;

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
// 한 차시 교재 학습지의 짧은 주소(&session=<단원>~<차시>~book|daily): 문제 목록과 제목을 덱과 같은 study-deck.js로 다시 만든다.
// 주소에 문제 목록을 통째로 실으면 인쇄 주소가 8천 자를 넘어 서버가 「URI Too Long」으로 거절했다(원장 2026-11-11)
if (params.has("session") && !params.has("picks")) {
  const [unitText, partText, kind] = params.get("session").split("~");
  const { sessionSheetEntries } = await import("./study-deck.js?v=20261207m");
  const entries = sessionSheetEntries(bookById(params.get("book")), Number(unitText), Number(partText), kind);
  if (entries) { params.set("picks", entries.picks); if (!params.has("title")) params.set("title", entries.title); }
}
// 문제은행 첫 화면(시험지 짜기·편집·인쇄)은 관리자와 「문제은행」 권한을 받은 승인번호만, 그 아이에게 열린 권만
// (원장 2026-11-27 「권한을 열으면 학부모도 이 문제은행은 권별로 사용할 수 있도록」, fields-access.js bankGate).
// 덱·유사문제·권별 테스트·입학 모의고사에서 이어지는 학습지 주소(아래 열쇠가 있는 주소)는 예전처럼 그대로 연다.
const BANK_FLOW_KEYS = ["picks", "types", "build", "session", "as", "embed", "preview", "paper", "peek", "side", "testId", "only", "print", "week"];
let bankBooks = null;   // null = 모든 권
// 검사기용: 이 컴퓨터(localhost)에서 &audit=1로 열 때만 잠금을 건너뛴다 — 배포 주소에서는 듣지 않는다
const LOCAL_AUDIT = params.has("audit") && /^(127\.0\.0\.1|localhost)$/u.test(location.hostname);
if (!LOCAL_AUDIT && !BANK_FLOW_KEYS.some((key) => params.has(key))) {
  const { bankGate, lockBank } = await import("./fields-access.js?v=20261129c");
  const gate = await bankGate();
  if (!gate.ok) {
    lockBank(gate.why);
    await new Promise(() => {});   // 여기서 멈춘다 — 문제은행 화면을 그리지 않는다
  }
  bankBooks = gate.books ? new Set(gate.books) : null;
  if (bankBooks) {
    document.body.classList.add("bank-limited");
    // 학부모 화면에서는 「유형별」(모든 권이 섞임)·「시험 결과 진단」(모의고사용)을 감춘다
    document.head.insertAdjacentHTML("beforeend", "<style>body.bank-limited #builderTabs [data-mode=\"type\"],body.bank-limited #resultDiagnosisLink{display:none!important}</style>");
  }
}
// 이 화면에 보이는 권 — 1과정 10권 + 2과정 10권(G1 → A1 → G2 … 차례, 원장 2026-11-27 「왜 2과정은 문제은행이 없어?」). 학부모는 열린 권만.
const C2_ORDER = ["g1", "a1", "g2", "a2", "g3", "a3", "g4", "a4", "g5", "a5"];
const COURSE2_BANK = [...COURSE2_CURRICULUM].sort((a, b) => C2_ORDER.indexOf(a.id.slice(10)) - C2_ORDER.indexOf(b.id.slice(10)));
// 3과정(만든 권만, 원장 2026-11-29 「3과정도 만들어」)
const ALL_BANK_BOOKS = [...CURRICULUM, ...COURSE2_BANK, ...COURSE3_CURRICULUM, ...COURSE4_CURRICULUM];   // 4과정(원장 2026-12-06)
const SHOWN_BOOKS = bankBooks ? ALL_BANK_BOOKS.filter((book) => bankBooks.has(book.id)) : ALL_BANK_BOOKS;
const courseOfBook = (book) => (String(book?.id).startsWith("course-04") ? 4 : String(book?.id).startsWith("course-03") ? 3 : String(book?.id).startsWith("course-02") ? 2 : 1);
const student = params.get("student") || "DEMO";
// 권별테스트를 「유사형」(같은 구조, 새 숫자)으로 만들 때. 기본은 늘 같은 문제가 나오는 원본형.
const freshUnitTest = params.get("fresh") === "1";
// 학생용(?as=student): 본책에서 모르는 문제를 누르고 들어온 화면. 편집·인쇄 도구를 숨기고 「답 확인 · 다른 문제」만 둔다.
// &ref=활동 3 : 본책 문항 이름(제목에 씀) · &back=<주소> : 돌아갈 번호판(같은 사이트 안의 상대 주소만)
const asStudent = params.get("as") === "student";
const studentRef = params.get("ref") || "";
const studentBack = /^\.\/[\w.-]+\.html(\?[^#]*)?$/u.test(params.get("back") || "") ? params.get("back") : "";
// 스스로 공부 덱(한 주 흐름)에서 쓰는 학생 화면 (원장 2026-10-27 「공부하기에 문제 나오게 · 직접 풀어도 되고 인쇄해서 풀어도 되고 · 유사 문제 · 과제 · semi test · 권별 테스트 · O/X 진단 · 약점 유형」)
//   &title=학습지 제목 · &test=1 문제를 다 푼 뒤 채점표(자동 채점 + ○✕)·유형별 진단·약점 유형 유사문제 · &print=1 만들자마자 인쇄
//   &picks=유형~단계~본책 번호~단원|… 본책 번호마다 한 문제(번호 순서 그대로, 단계마다 난이도) — preselectCurriculum 참고
const studentTitle = params.get("title") || "";
const testMode = asStudent && params.get("test") === "1";
const printNow = params.get("print") === "1";
// 교재로 묶어 인쇄(&week=1, 한 차시 교재의 문제은행 쪽): 문항 위에 「본책 활동 1-1번」「오늘의 과제」처럼 어디 문제인지만
const bookMode = params.get("as") === "student" && params.get("week") === "1";
const testId = params.get("testId") || "";
if (testMode) document.body.classList.add("as-test");
if (asStudent) document.body.classList.add("as-student");
// 학생 차시 덱(study.html)의 유사문제 창 안(?embed=1): 머리줄은 덱이 맡는다
if (asStudent && params.get("embed") === "1" && parent !== window) document.body.classList.add("as-embed");
// 강사용 교안 덱 안이면 단추를 그 덱의 남색으로(styles.css 「덱 안 학습지의 단추」). 같은 사이트 안의 창이라 바깥 문서를 볼 수 있다
try { if (parent !== window && parent.document.body.classList.contains("is-class")) document.body.classList.add("in-class"); } catch { /* 다른 곳에 끼워진 창이면 학생 덱 색 그대로 */ }
// 덱 안(study.html의 공부하기·오늘의 과제·데일리·단원 평가, ?embed=1): 한 화면에 한 문제씩 넘긴다
// (원장 2026-10-30 「게임이나 학습 과정에서 아래로 스크롤을 해야 하는 경우가 있어」). 그림은 왼쪽, 문제·답은 오른쪽.
// 칸보다 크면 통째로 줄여(zoom) 넣는다. 테스트는 마지막 장이 채점 장.
const oneUp = document.body.classList.contains("as-embed");
// 스스로 공부 덱의 공부하기 장(study.js sheetUrl &deck=1): 문제 넘기기는 덱 아래 「다음 문제 →」 하나로 — 여기는 번호만 보인다
const inDeck = oneUp && params.get("deck") === "1";
if (inDeck) document.body.classList.add("as-deck");
// 오답 유사문제 화면 안의 미리보기 창(similar.js, &preview=1): 시험지 종이만 보이게 — 머리줄·인쇄 양식·문제마다 편집 단추를 감춘다
if (params.get("preview") === "1" && parent !== window) document.body.classList.add("bank-preview");
if (params.get("side") === "1" && parent !== window) document.body.classList.add("bank-side");   // 오답 유사문제 오른쪽 시험지: 문제마다 ↻(같은 유형 새 문제)만 남긴다
if (params.get("peek") === "1" && parent !== window) document.body.classList.add("bank-peek");   // 번호 아래 한 문제 미리 보기: 시험지 머리도 감춘다
if (inDeck) window.addEventListener("message", (event) => {
  if (event.origin !== location.origin || event.source !== parent || event.data?.type !== "fc-study" || event.data.cmd !== "oneup") return;
  oneUpAt += event.data.go === "prev" ? -1 : 1;
  layoutOneUp();
});
let oneUpAt = 0;
const domainIndex = Object.fromEntries(DOMAINS.map((domain, index) => [domain.id, index]));
const EXAM_SOURCES = [...DIAGNOSTIC_EXAM_TYPES, ...EXAMS, ...PRACTICE_EXAM_TYPES, ...FINAL_EXAM_TYPES];
const OUR_MOCK_EXAM_GROUPS = [
  { label: "진단 모의고사", exams: DIAGNOSTIC_EXAM_TYPES },
  { label: "실전 모의고사", exams: PRACTICE_EXAM_TYPES },
  { label: "파이널 모의고사", exams: FINAL_EXAM_TYPES }
];
const MOCK_EXAM_NAV = [
  { id: "diagnostic", label: "진단 모의고사", exams: DIAGNOSTIC_EXAM_TYPES },
  ...PRACTICE_EXAM_TYPES.map((exam) => ({ id: `exam:${exam.id}`, label: exam.label.replace("실전 모의고사 ", "실전 "), exams: [exam] })),
  ...FINAL_EXAM_TYPES.map((exam) => ({ id: `exam:${exam.id}`, label: exam.label.replace("파이널 모의고사 ", "파이널 "), exams: [exam] }))
];
const academyStyleIdsByType = new Map(TYPES.map((item) => [item.id, new Set(item.academyStyleIds || [])]));
const sourceQuestionByKey = new Map(SOURCE_QUESTION_INDEX.map((item) => [item.sourceKey, item]));
for (const sourceQuestion of SOURCE_QUESTION_INDEX) {
  sourceQuestion.classifications.forEach((classification) => {
    const styleIds = academyStyleIdsByType.get(classification.detailedTypeId) || new Set();
    classification.academyStyleIds.forEach((styleId) => styleIds.add(styleId));
    academyStyleIdsByType.set(classification.detailedTypeId, styleIds);
  });
}
const stageIds = new Set([...AGE_STAGES.map((item) => item.id), ...MOCK_EXAM_NAV.map((item) => item.id)]);

function requestedStage() {
  const requested = params.get("age");
  if (requested === "ours" || requested === "diagnostic") return "diagnostic";
  if (requested === "practice") return `exam:${PRACTICE_EXAM_TYPES[0]?.id}`;
  if (requested === "final") return `exam:${FINAL_EXAM_TYPES[0]?.id}`;
  return stageIds.has(requested) ? requested : "diagnostic";
}

const state = {
  mode: "curriculum",
  stage: requestedStage(),
  selected: { exam: new Set(), curriculum: new Set(), unitTest: new Set(), type: new Set() },
  academyStyles: new Set(ACADEMY_STYLES.map((item) => item.id)),
  count: 20,
  difficulty: "actual",
  curriculumBookId: SHOWN_BOOKS[0]?.id || "book-01",
  curriculumStage: "type",
  // 교재 단원별 목록: "units"(교재 4단원) | "unit-test"(권별평가 25문항) — 심화 옆 「권별평가」 칸
  curriculumView: "units",
  // &picks= 로 들어온 본책 번호 목록(선택 칸을 거치지 않고 그대로 문제로)
  picks: null,
  searchQuery: "",
  order: "exam",
  includeSolution: true,
  watermark: true,
  printTemplate: loadPrintTemplate(),
  questions: []
};
// 시작 화면의 「수업형」은 교재형 본문(?form=lesson)으로 연다. 이번 한 번만이고 저장된 선택은 바꾸지 않는다.
if (PRINT_TEMPLATE_OPTIONS.form.some((option) => option.id === params.get("form"))) state.printTemplate.form = params.get("form");
// 단 수도 주소로 한 번만(입학 모의고사 유사문제 시험지 = 2단 쪽당 4문항, 원장 2026-11-16 「4문제씩 정렬」)
if (PRINT_TEMPLATE_OPTIONS.cols?.some((option) => option.id === params.get("cols"))) state.printTemplate.cols = params.get("cols");
// 학생 화면은 표지·내지 없이 문제만(저장된 인쇄 양식은 바꾸지 않는다 — 패널을 건드리지 않으면 저장되지 않는다).
if (asStudent) state.printTemplate = { ...state.printTemplate, cover: "none", unit: "none", form: "basic", cols: "1" };
// 학생 덱의 「인쇄해서 풀기」는 표지를 붙인다(&cover=b, 원장 2026-10-29 「표지도 만들라고」). 이 학습지에만 — 저장하지 않는다.
// 표지 제목은 그 권 제목, 부제는 이 학습지 제목(printTemplateInfo).
if (PRINT_TEMPLATE_OPTIONS.cover.some((option) => option.id === params.get("cover") && option.id !== "none")) {
  state.printTemplate = { ...state.printTemplate, cover: params.get("cover") };
  document.body.classList.add("has-cover");   // 학생 화면은 표지를 숨기지만 인쇄에는 낸다(styles.css)
  if (PRINT_TEMPLATE_OPTIONS.ground.some((option) => option.id === params.get("ground"))) state.printTemplate.ground = params.get("ground");
}
// 교재로 묶어 인쇄(&week=1): 문항마다 어디 문제인지 보이고 쪽 번호를 찍는다. 표지·차례는 묶는 쪽(한 차시 교재)이 맡는다.
if (bookMode) document.body.classList.add("week-book");
let printTemplatePanel = null;

function normalizeSearchText(value) {
  return String(value || "").normalize("NFKC").toLocaleLowerCase("ko-KR").replace(/\s+/g, " ").trim();
}

function activeSearchTerms() {
  return normalizeSearchText(state.searchQuery).split(" ").filter(Boolean);
}

function matchesSearch(...values) {
  const terms = activeSearchTerms();
  if (!terms.length) return true;
  const haystack = normalizeSearchText(values.flat(Infinity).filter(Boolean).join(" "));
  return terms.every((term) => haystack.includes(term));
}

function typeSearchValues(item) {
  if (!item) return [];
  const domain = DOMAINS.find((entry) => entry.id === item.domain);
  const concept = representativeConceptForType(item.id);
  return [
    item.id, domain?.label, item.middle, item.label, item.catalogGroup, item.catalogStrategy,
    item.operation, item.operationLabel, item.problemStructure, item.problemStructureLabel,
    item.searchAliases, item.textbookSource, item.worksheetSource,
    concept?.label, concept?.summary, concept?.definition, concept?.principle
  ];
}

function typeMatchesSearch(item, ...context) {
  return matchesSearch(typeSearchValues(item), context);
}

function updateSearchStatus(matchCount, scopeLabel) {
  const status = $("bankSearchStatus");
  const clear = $("clearBankSearch");
  if (!status || !clear) return;
  const hasQuery = activeSearchTerms().length > 0;
  status.textContent = hasQuery ? `${scopeLabel} ${matchCount}개 찾음` : "낱말·권·단원·유형·대표 개념 검색";
  clear.hidden = !hasQuery;
}

function activeTextbookStage() {
  return TEXTBOOK_STAGES.find((item) => item.id === state.curriculumStage) || TEXTBOOK_STAGES[1];
}

function activeDifficulty() {
  if (state.mode === "curriculum") return activeTextbookStage().difficulty;
  return state.difficulty === "basic" ? 1 : state.difficulty === "advanced" ? 3 : 2;
}

function withProblemContext(problem, item, reference, sourceClassification = null) {
  const studyStage = state.mode === "curriculum" ? activeTextbookStage() : null;
  const classification = sourceClassification || questionClassificationForType(item.id);
  return {
    ...problem,
    type: item,
    reference,
    classification,
    representativeConcept: representativeConceptForType(item.id),
    studyStage,
    conceptGuide: studyStage?.id === "concept" ? textbookGuideForType(item.id) : ""
  };
}

function isReady(item) {
  // 진단 유사문제 화면은 건드리지 않는다. 이 문제은행은 원본 1:1 대조(sourceMatched)
  // 또는 공용 엔진 독립 검산(bankApproved)을 통과하고 실제 생성 경로가 있는
  // 유형만 연다. 이름만 비슷한 레거시 이미지나 시제품은 열지 않는다.
  const ownGenerator = item?.generator && GENERATORS[item.generator];
  const geometryGenerator = item?.worksheetCode && globalThis.GW_GEN?.typeInfo(item.worksheetCode);
  const provenanceApproved = item?.sourceMatched || item?.bankApproved;
  if (item?.sourceAuditBlocked) return false;
  return Boolean(provenanceApproved && (ownGenerator || geometryGenerator));
}

function hasVerifiedSource(typeId) {
  return EXAM_SOURCES.some((exam) => exam.questions.some((sourceQuestion) => sourceQuestion.verified && sourceQuestion.typeId === typeId));
}

function isSelectableType(item) {
  // 선택 근거는 시험지 대조(hasVerifiedSource), 교재 대조(textbookSource),
  // 독립 검산된 연계 문제은행(worksheetSource) 세 가지다. 교재·연계 유형은
  // 대응하는 시험 문항이 없어도 유형·교재 탭에서 열 수 있다.
  // 시험지 탭은 이 함수와 별개로 문항별 verified 플래그를 함께 요구하므로,
  // 교재 대조만으로는 미검증 시험 문항이 열리지 않는다. 그 게이트는 절대 완화하지 않는다.
  return isReady(item) && (hasVerifiedSource(item.id) || Boolean(item.textbookSource) || Boolean(item.worksheetSource));
}

function typeStatus(item) {
  if (isReady(item)) return "무한 생성";
  if (item?.geometryGame) return "3D 렌더 연결 중";
  if (item?.status === "curriculum") return "교재 유형 분석 완료";
  return "생성기 제작 대기";
}

function typeSourceLabel(item) {
  if (hasVerifiedSource(item.id)) return "실제 출제 유형";
  if (item.textbookSource) return "교재 대조 유형 · 문제번호 색인 연결";
  if (item.bankApproved && item.worksheetSource) return `연계 문제은행 유형 · ${item.worksheetSource}`;
  return "원본 대조 유형";
}

function learningMapPreviewMarkup(item) {
  const map = learningMapForType(item);
  if (map.kind === "extension") {
    return `<section class="type-learning-map extension" aria-label="사고력 확장 위치">
      <div class="learning-map-title"><strong>${map.label}</strong><span>${map.relation}</span></div>
      <p>${map.note}</p>
    </section>`;
  }

  const groupRows = map.groups.map((groupItem) => `<div class="learning-map-row">
    <span>${groupItem.nationalDomain}</span>
    <strong>${groupItem.strand}</strong>
    <small>${groupItem.gradeBand} · ${groupItem.standardRange}</small>
  </div>`).join("");
  const flow = map.groups[0].flow.map((step) => `<span>${step}</span>`).join("");
  return `<section class="type-learning-map related" aria-label="교육과정 관련 위치">
    <div class="learning-map-title"><strong>${map.label}</strong><span>${map.relation}</span></div>
    <div class="learning-map-rows">${groupRows}</div>
    <div class="learning-map-flow" aria-label="학습 흐름">${flow}</div>
    <p>${map.note} 개인 진단 결과가 아닙니다.</p>
  </section>`;
}

const typePreviewCache = new Map();
let typePreviewPanel = null;
let typePreviewAnchor = null;
let typePreviewHideTimer = null;

function ensureTypePreviewPanel() {
  if (typePreviewPanel) return typePreviewPanel;
  typePreviewPanel = document.createElement("aside");
  typePreviewPanel.id = "typePreview";
  typePreviewPanel.className = "type-preview";
  typePreviewPanel.setAttribute("role", "tooltip");
  typePreviewPanel.hidden = true;
  typePreviewPanel.addEventListener("pointerenter", () => clearTimeout(typePreviewHideTimer));
  typePreviewPanel.addEventListener("pointerleave", hideTypePreviewSoon);
  document.body.append(typePreviewPanel);
  return typePreviewPanel;
}

function unitTestPreviewContext(anchor) {
  const key = anchor?.dataset.previewUnitTestKey;
  if (!key) return null;
  const separator = key.lastIndexOf(":");
  const bookId = key.slice(0, separator);
  const number = Number(key.slice(separator + 1));
  const book = bookById(bookId);
  const question = book?.source.unitTestQuestions?.find((entry) => entry.number === number);
  if (!book || !question?.verified) return null;
  const matrixConcepts = {
    1: {
      label: "같은 도형 3개인 줄부터 값 찾기",
      summary: "같은 네모 3개의 세로 합을 똑같이 나누어 네모의 값을 먼저 찾습니다.",
      principle: "네모를 찾은 뒤 가로줄의 합을 이용해 마름모와 세모, 동그라미를 차례로 찾습니다."
    },
    2: {
      label: "같은 도형 4개인 줄부터 값 찾기",
      summary: "같은 동그라미 4개의 세로 합을 똑같이 나누어 동그라미의 값을 먼저 찾습니다.",
      principle: "동그라미를 찾은 뒤 이미 아는 도형을 빼면서 네모, 마름모, 세모의 값을 이어 찾습니다."
    },
    22: {
      label: "두 가로줄을 비교하고 세로 합 이용하기",
      summary: "첫째와 셋째 가로줄의 합을 비교해 네모와 동그라미의 값을 먼저 찾습니다.",
      principle: "찾은 두 도형의 값을 각 세로줄에 넣어 십자, 마름모, 세모를 차례로 구합니다."
    }
  };
  return {
    cacheKey: key,
    reference: `${book.label} 단원 테스트 ${number}번 · ${question.label}`,
    fixedSeed: `preview:unit-test:${key}`,
    difficulty: question.difficulty || 2,
    classification: question.classification,
    generationCase: generationCaseForSource("unit-test", bookId, number),
    label: question.label,
    concept: bookId === "book-02" ? matrixConcepts[number] || null : null
  };
}

function previewProblem(item, anchor = null) {
  const source = unitTestPreviewContext(anchor);
  const levelKey = state.mode === "curriculum" ? `curriculum:${state.curriculumStage}` : `source:${state.difficulty}`;
  const key = `${item.id}:${levelKey}:${source?.cacheKey || "type"}`;
  if (!typePreviewCache.has(key)) {
    typePreviewCache.set(key, generatedProblem(
      item,
      0,
      source?.reference || "유형 예시",
      source?.fixedSeed || `preview:${item.id}`,
      0,
      source?.difficulty || null,
      source?.classification || null,
      source?.generationCase || null
    ));
  }
  return typePreviewCache.get(key);
}

function positionTypePreview(anchor) {
  const panel = ensureTypePreviewPanel();
  const rect = anchor.getBoundingClientRect();
  const margin = 12;
  const width = Math.min(390, window.innerWidth - margin * 2);
  panel.style.width = `${width}px`;
  panel.style.maxHeight = "";
  // 화면 가득 틀(2026-10-27)에서는 오른쪽 설정 칸·「문제 구성 확인」을 덮지 않게 왼쪽 목록 칸 안에만 띄운다
  const settings = document.getElementById("bankSettings");
  const settingsLeft = settings && !document.getElementById("builderPanel").hidden ? settings.getBoundingClientRect().left : 0;
  const limitRight = settingsLeft > window.innerWidth / 2 ? settingsLeft - margin : window.innerWidth;
  const fitsRight = rect.right + margin + width <= limitRight;
  const fitsLeft = rect.left - width - margin >= 0;
  if (fitsRight || fitsLeft) {
    const left = fitsRight ? rect.right + margin : rect.left - width - margin;
    const top = Math.max(margin, Math.min(rect.top, window.innerHeight - panel.offsetHeight - margin));
    panel.style.left = `${left}px`;
    panel.style.top = `${top}px`;
    return;
  }
  // 좁은 창에서는 옆자리가 없다. 그때 미리보기가 가리키는 줄을 덮으면 그 줄의 체크칸을 누를 수 없으므로,
  // 줄의 아래나 위(넓은 쪽)에 두고 그 공간 안으로 높이를 줄인다.
  const below = window.innerHeight - rect.bottom - margin * 2;
  const above = rect.top - margin * 2;
  const room = Math.max(below, above, 120);
  panel.style.maxHeight = `${room}px`;
  const height = Math.min(panel.offsetHeight, room);
  panel.style.left = `${Math.max(margin, Math.min(limitRight - width, rect.right - width))}px`;
  panel.style.top = `${below >= above ? rect.bottom + margin : Math.max(margin, rect.top - margin - height)}px`;
}

function textbookConceptTutorialMarkup(problem, compact = false) {
  if (problem.studyStage?.id !== "concept" || !problem.representativeConcept) return "";
  const concept = problem.representativeConcept;
  const sourceBacked = concept.lessonQuality === "source-backed";
  const steps = sourceBacked
    ? concept.beats
    : [{ id: "core-method", label: "핵심 방법", text: concept.principle || problem.conceptGuide }];
  const heading = sourceBacked ? "개념 익히기" : "풀이 원리";
  const qualityClass = sourceBacked ? "source-backed" : "principle-only";
  return `<section class="textbook-concept-tutorial ${qualityClass} ${compact ? "compact" : ""}"><header><span>${heading}</span><strong>${concept.label}</strong></header><ol>${steps.map((step, index) => `<li data-beat-id="${step.id}"><b>${index + 1}</b><div><strong>${step.label}</strong><p>${mathShown(problem, step.text)}</p></div></li>`).join("")}</ol></section>`;
}

function textbookConceptSolutionMarkup(question) {
  if (question.studyStage?.id !== "concept" || !state.includeSolution || !question.solution) return "";
  return `<details class="concept-worked-solution"><summary>풀이 확인</summary><p>${escapeAttribute(question.solution).replaceAll("\n", "<br>")}</p></details>`;
}

function showTypePreview(anchor) {
  const item = typeById(anchor.dataset.previewType);
  if (!item || !isSelectableType(item)) return;
  clearTimeout(typePreviewHideTimer);
  const panel = ensureTypePreviewPanel();
  const problem = previewProblem(item, anchor);
  if (!problem) {
    hideTypePreview();
    return;
  }
  const domain = DOMAINS.find((entry) => entry.id === item.domain);
  const sourcePreview = unitTestPreviewContext(anchor);
  const previewLabel = sourcePreview?.label || item.label;
  // 미리보기는 문제만(원장 2026-10-27 「문제만 보이면 되지 너무 복잡해」): 이름 한 줄 + 문제 글 + 그림
  // 그림은 학습지와 같은 규칙(worksheetVisualMarkup) — 문장제를 다시 그린 풀이 그림은 미리보기에도 안 싣는다(원장 2026-11-26 「또 문제를 설명하는 그림이 있잖아」)
  panel.innerHTML = `<div class="type-preview-head"><span>${domain.label} · ${item.middle}</span><strong>${previewLabel}</strong></div>
    <p>${problem.prompt.replaceAll("\n", "<br>")}</p>
    ${problem.image ? `<img src="${problem.image}" alt="${item.label} 예시 그림" />` : worksheetVisualMarkup({ ...problem, image: null, parts: problem.parts, type: problem.type || item })}`;
  panel.hidden = false;
  typePreviewAnchor?.removeAttribute("aria-describedby");
  typePreviewAnchor = anchor;
  typePreviewAnchor.setAttribute("aria-describedby", panel.id);
  positionTypePreview(anchor);
}

function hideTypePreview() {
  if (!typePreviewPanel) return;
  typePreviewPanel.hidden = true;
  typePreviewAnchor?.removeAttribute("aria-describedby");
  typePreviewAnchor = null;
}

function hideTypePreviewSoon() {
  clearTimeout(typePreviewHideTimer);
  typePreviewHideTimer = setTimeout(hideTypePreview, 100);
}

function initTypePreviews() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  let keyboardPreviewMode = false;
  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab") keyboardPreviewMode = true;
    if (event.key === "Escape") hideTypePreview();
  }, true);
  document.addEventListener("pointerdown", (event) => {
    keyboardPreviewMode = false;
    if (event.target.closest("[data-touch-preview]")) return;
    if (event.target.closest("[data-preview-type]")) hideTypePreview();
  }, true);
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-touch-preview]");
    if (!trigger) return;
    event.preventDefault();
    event.stopPropagation();
    showTypePreview(trigger);
  }, true);
  document.addEventListener("keydown", (event) => {
    const trigger = event.target.closest("[data-touch-preview]");
    if (!trigger || !["Enter", " "].includes(event.key)) return;
    event.preventDefault();
    showTypePreview(trigger);
  }, true);
  document.addEventListener("pointerover", (event) => {
    if (!canHover.matches) return;
    const anchor = event.target.closest("[data-preview-type]");
    if (!anchor || anchor.contains(event.relatedTarget)) return;
    showTypePreview(anchor);
  });
  document.addEventListener("pointerout", (event) => {
    if (!canHover.matches) return;
    const anchor = event.target.closest("[data-preview-type]");
    if (!anchor || anchor.contains(event.relatedTarget) || typePreviewPanel?.contains(event.relatedTarget)) return;
    hideTypePreviewSoon();
  });
  document.addEventListener("focusin", (event) => {
    const anchor = event.target.closest("[data-preview-type]");
    if (anchor && keyboardPreviewMode) showTypePreview(anchor);
  });
  document.addEventListener("focusout", (event) => {
    const anchor = event.target.closest("[data-preview-type]");
    if (!anchor || anchor.contains(event.relatedTarget) || typePreviewPanel?.contains(event.relatedTarget)) return;
    hideTypePreviewSoon();
  });
  window.addEventListener("scroll", hideTypePreview, { passive: true });
  window.addEventListener("resize", hideTypePreview);
}

function setMode(mode) {
  if (mode === "exam" && !LOCAL_AUDIT) mode = "curriculum";   // 시험지별(모의고사) 숨김 — 원장 2026-10-28 (검사기만 localhost에서 연다)
  if (bankBooks && mode === "type") mode = "curriculum";   // 학부모(권별)는 교재 단원별만 — 유형별은 모든 권의 유형이 섞인다
  state.mode = mode;
  document.querySelectorAll("#builderTabs button").forEach((button) => button.classList.toggle("active", button.dataset.mode === mode));
  $("examBuilder").hidden = mode !== "exam";
  $("curriculumBuilder").hidden = mode !== "curriculum";
  $("typeBuilder").hidden = mode !== "type";
  $("difficultySetting").hidden = mode === "curriculum";
  $("curriculumStageSetting").hidden = mode !== "curriculum";
  typePreviewCache.clear();
  hideTypePreview();
  if (mode === "exam") renderExamList();
  if (mode === "curriculum") renderCurriculum();
  if (mode === "type") renderTypeTree();
  updateSummary();
}

function installTouchPreviewButtons(root) {
  root.querySelectorAll("label[data-preview-type]").forEach((anchor) => {
    if (anchor.querySelector("[data-touch-preview]")) return;
    const trigger = document.createElement("span");
    trigger.className = "touch-preview-button";
    trigger.dataset.touchPreview = "true";
    trigger.dataset.previewType = anchor.dataset.previewType;
    if (anchor.dataset.previewUnitTestKey) trigger.dataset.previewUnitTestKey = anchor.dataset.previewUnitTestKey;
    trigger.setAttribute("role", "button");
    trigger.setAttribute("tabindex", "0");
    trigger.setAttribute("aria-label", `${typeById(anchor.dataset.previewType)?.label || "문제"} 미리보기`);
    trigger.textContent = "보기";
    anchor.append(trigger);
  });
}

function typeTaxonomyLabel(item) {
  return [item.problemStructureLabel, item.operationLabel].filter(Boolean).join(" · ");
}

function renderStageButtons() {
  const button = (item) => `<button type="button" class="${item.id === state.stage ? "active" : ""}" data-stage="${item.id}">${item.label}</button>`;
  $("examAgeButtons").innerHTML = `${MOCK_EXAM_NAV.map(button).join("")}<span class="stage-separator">원본 선발시험</span>${AGE_STAGES.map(button).join("")}`;
  $("examAgeButtons").querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.stage = button.dataset.stage;
    renderStageButtons();
    renderExamList();
  }));
}

function visibleExams() {
  const mockStage = MOCK_EXAM_NAV.find((item) => item.id === state.stage);
  if (mockStage) return mockStage.exams;
  return EXAMS.filter((exam) => exam.stage === state.stage);
}

function examKey(examId, number) {
  return `${examId}:${number}`;
}

function renderExamList() {
  const allExams = visibleExams();
  const hasQuery = activeSearchTerms().length > 0;
  const exams = allExams.map((exam) => {
    const examMatch = matchesSearch(exam.label, exam.file);
    const questions = exam.questions.filter((sourceQuestion) => {
      const item = typeById(sourceQuestion.typeId);
      return !hasQuery || examMatch || typeMatchesSearch(item, sourceQuestion.note, `${sourceQuestion.number}번`);
    });
    return { ...exam, allQuestions: exam.questions, questions };
  }).filter((exam) => exam.questions.length > 0);
  const stage = AGE_STAGES.find((item) => item.id === state.stage);
  const mockStage = MOCK_EXAM_NAV.find((item) => item.id === state.stage);
  $("examStageTitle").textContent = stage?.label || mockStage?.label || "시험지 선택";
  const resultCount = exams.reduce((sum, exam) => sum + exam.questions.length, 0);
  $("examStageMeta").textContent = hasQuery ? `${resultCount}개 문항 검색 결과` : `${exams.length}개 시험지 · 원본 문항 번호 기준`;
  updateSearchStatus(resultCount, "시험 문항");
  $("examNotice").textContent = state.stage === "diagnostic"
    ? "선발 진단 모의고사의 문항을 고릅니다. 문항 구조를 유지한 유사문제를 만들 수 있습니다."
    : mockStage
      ? `${mockStage.label}의 문항을 고릅니다. 실제 출제 구조를 기준으로 유사문제를 만듭니다.`
      : "원본 선발시험의 문항 번호를 고른 뒤 유사문제를 만듭니다. 원본 시험 진단은 정답 대조가 끝난 시험지부터 별도로 제공합니다.";
  const examMarkup = (exam) => {
    const rows = exam.questions.map((sourceQuestion) => {
      const item = typeById(sourceQuestion.typeId);
      const verified = sourceQuestion.verified === true;
      const ready = verified && isSelectableType(item);
      const page = typeof exam.pageFor === "function" ? `원본 ${exam.pageFor(sourceQuestion.number)}쪽` : "원본 문항";
      const key = examKey(exam.id, sourceQuestion.number);
      const sourceTitle = sourceQuestion.note || item?.label || "분류 확인 중";
      const typeDetail = item?.label && sourceTitle !== item.label ? `세부 유형: ${item.label} · ` : "";
      return `<label class="exam-row ${ready ? "" : "not-ready"}"${ready ? ` data-preview-type="${item.id}"` : ""}>
        <span class="number">${sourceQuestion.number}번</span>
        <input type="checkbox" data-exam-key="${key}" ${state.selected.exam.has(key) ? "checked" : ""} ${ready ? "" : "disabled"} />
        <span><strong>${sourceTitle}</strong><span>${item?.middle || ""} · ${typeDetail}${page} · 실제 출제</span></span>
        <em class="type-status ${ready ? "" : "fixed"}">${verified ? typeStatus(item) : "원본 대조 중"}</em>
      </label>`;
    }).join("");
    // 원문 이미지가 없는 시험지(sourcePageCount 미설정)는 링크 자체를 내지 않는다.
    // 링크만 걸어 두면 빈 뷰어로 들어가게 된다.
    // 파일명에 붙은 괄호 안 시행일(230206 등)은 화면에 내보내지 않는다. 파일을 찾는 데만 쓰는 값이다.
    const fileName = String(exam.file || "").replace(/\((\d{6}|\d{8})\)/g, "");
    const diagnosisLink = exam.verified && exam.sourcePageCount ? `<a class="source-view-link" href="./original-diagnosis.html?exam=${exam.id}&student=${encodeURIComponent(student)}">빠른 채점·진단</a>` : "";
    const examReady = exam.allQuestions.every((sourceQuestion) => sourceQuestion.verified === true && isSelectableType(typeById(sourceQuestion.typeId)));
    const diagnosisStatus = diagnosisLink || `<span class="exam-source-status">${examReady ? "원본 대조 완료" : "유형 대조 중"}</span>`;
    return `<details class="tree-group" open><summary><strong>${exam.label}</strong><span>${exam.questions.length}문항</span></summary><div class="exam-source"><span>${fileName}</span>${diagnosisStatus}</div>${rows}</details>`;
  };
  const groups = [{ label: "", exams }];
  $("examTypeList").innerHTML = groups.map((group) => {
    if (!group.exams.length) return "";
    const heading = group.label ? `<div class="exam-collection-title"><strong>${group.label}</strong><span>${group.exams.length}개 시험지</span></div>` : "";
    return `<section class="exam-collection">${heading}${group.exams.map(examMarkup).join("")}</section>`;
  }).join("") || `<div class="source-notice">이 시기의 원본 시험지는 아직 등록되지 않았습니다.</div>`;
  installTouchPreviewButtons($("examTypeList"));

  $("examTypeList").querySelectorAll("input[data-exam-key]").forEach((input) => input.addEventListener("change", () => {
    if (input.checked) state.selected.exam.add(input.dataset.examKey);
    else state.selected.exam.delete(input.dataset.examKey);
    updateSummary();
  }));
}

function curriculumKey(bookId, unitIndex, typeId) {
  return `${bookId}:${unitIndex}:${typeId}`;
}

function unitTestKey(bookId, number) {
  return `${bookId}:${number}`;
}

function hasBookSource(item, book, unit = null) {
  // 문제 번호별 typeStudyRefs는 해당 권 원본을 직접 대조했다는 가장 강한 근거다.
  // 다른 권에서 먼저 만든 생성기를 재사용해도 문자열 출처 때문에 잠기지 않아야 한다.
  return Boolean(unit?.typeStudyRefs?.[item?.id]) || Boolean(item?.textbookSource?.includes(`1과정 ${book.label}`));
}

function typeStageReferences(unit, typeId, stageId) {
  if (unit?.typeStudyRefs?.[typeId]) return unit.typeStudyRefs[typeId][stageId] || [];
  return unit?.studyRefs?.[stageId] || [];
}

function isSelectableCurriculumType(item, book, unit = null, stageId = activeTextbookStage().id) {
  // 원본 교재에 이 세부 유형이 등장하는 단계와, 문제은행에서 난이도를 바꾸어
  // 생성할 수 있는 단계는 구분한다. 원본 문항 번호가 없는 단계를 가짜 번호로
  // 채우지는 않되, 검산된 생성기는 개념·유형·연습·심화 변형으로 사용할 수 있다.
  const sourceAuditBlocked = unit?.sourceAuditBlockedStages?.[item?.id]?.includes(stageId);
  return !sourceAuditBlocked && isReady(item) && hasBookSource(item, book, unit);
}

function sourceStageLabels(unit, typeId) {
  return TEXTBOOK_STAGES
    .filter((candidate) => typeStageReferences(unit, typeId, candidate.id).length > 0)
    .map((candidate) => candidate.label);
}

function studyReferenceLabel(references = []) {
  const twoDigits = (value) => String(value).padStart(2, "0");
  const compactNumbers = (numbers) => {
    const values = [...new Set(numbers)].sort((a, b) => a - b);
    const groups = [];
    for (const value of values) {
      const last = groups.at(-1);
      if (last && value === last.at(-1) + 1) last.push(value);
      else groups.push([value]);
    }
    return groups.map((group) => group.length === 1
      ? twoDigits(group[0])
      : `${twoDigits(group[0])}~${twoDigits(group.at(-1))}`).join(", ");
  };
  return references.map((reference) => {
    const range = reference.numbers
      ? compactNumbers(reference.numbers)
      : `${twoDigits(reference.from)}~${twoDigits(reference.to)}`;
    if (reference.section === "activity") return `활동 ${twoDigits(reference.group)} 본문 ${range}`;
    if (reference.section === "check") return `활동 ${twoDigits(reference.group)} 확인 ${range}`;
    if (reference.section === "practice") return `교재 연습 ${range}`;
    return `교재 도전 ${range}`;
  }).join(" · ");
}

function curriculumSearchModel(book) {
  const hasQuery = activeSearchTerms().length > 0;
  const bookMatch = matchesSearch(book.label, book.title);
  const units = book.units.map((unit, unitIndex) => {
    const unitMatch = bookMatch || matchesSearch(unit.label);
    const types = unit.typeIds
      .map((id) => typeById(id))
      .filter(Boolean)
      .filter((item) => !hasQuery || unitMatch || typeMatchesSearch(item, book.label, book.title, unit.label));
    return { unit, unitIndex, types };
  }).filter((entry) => entry.types.length > 0);
  const testQuestions = (book.source.unitTestQuestions || []).filter((question) => {
    const item = typeById(question.typeId);
    return !hasQuery || bookMatch || typeMatchesSearch(item, book.label, book.title, "단원 테스트", question.label, `${question.number}번`);
  });
  return { book, units, testQuestions, matchCount: state.curriculumView === "unit-test" ? testQuestions.length : units.reduce((sum, entry) => sum + entry.types.length, 0) };
}

function renderCurriculum() {
  const activeBook = SHOWN_BOOKS.find((book) => book.id === state.curriculumBookId) || SHOWN_BOOKS[0];
  const hasQuery = activeSearchTerms().length > 0;
  const activeCourse = courseOfBook(activeBook);
  if ($("goldenBellLink")) {
    $("goldenBellLink").href = `./golden-bell.html?student=${encodeURIComponent(student)}&book=${activeBook.id}`;
    $("goldenBellLink").hidden = activeCourse > 1;   // 2·3·4과정에는 워밍업 원본이 없다
  }
  const courses = [...new Set(SHOWN_BOOKS.map(courseOfBook))];
  const courseTabs = courses.length > 1 ? `<nav class="curriculum-book-tabs curriculum-course-tabs" aria-label="과정 선택">${courses.map((course) =>
    `<button type="button" data-curriculum-course="${course}" class="${course === activeCourse ? "active" : ""}"><strong>${course}과정</strong></button>`
  ).join("")}</nav>` : "";
  const bookTabs = `${courseTabs}<nav class="curriculum-book-tabs" aria-label="교재 권 선택">${SHOWN_BOOKS.filter((book) => courseOfBook(book) === activeCourse).map((book) =>
    `<button type="button" data-curriculum-book="${book.id}" class="${book.id === activeBook.id ? "active" : ""}">${book.label.replace(/^[23]과정 /u, "")}</button>`
  ).join("")}</nav>`;
  const unitTestView = state.curriculumView === "unit-test";
  const unitTestCount = activeBook.source.unitTestQuestions?.length || 0;
  const stageTabs = `<div class="curriculum-inline-stages" aria-label="교재 학습 단계 선택">${TEXTBOOK_STAGES.map((stage) =>
    `<button type="button" data-curriculum-stage="${stage.id}" class="${!unitTestView && stage.id === state.curriculumStage ? `active ${stage.id}` : stage.id}"><strong>${stage.label}</strong><span>${stage.sourceLabel}</span></button>`
  ).join("")}${unitTestCount ? `<button type="button" data-curriculum-view="unit-test" class="unit-test ${unitTestView ? "active" : ""}"><strong>권별평가</strong><span>단원 테스트 ${unitTestCount}문항</span></button>` : ""}</div>`;
  const bookModels = (hasQuery ? SHOWN_BOOKS : [activeBook])
    .map(curriculumSearchModel)
    .filter((model) => !hasQuery || model.matchCount > 0);
  const resultCount = bookModels.reduce((sum, model) => sum + model.matchCount, 0);
  updateSearchStatus(resultCount, "교재 항목");
  const activeBookMarkup = bookModels.map(({ book, units: unitModels, testQuestions }) => {
    const sourceFolder = book.id.replace("-", "");
    const units = unitModels.map(({ unit, unitIndex, types }) => {
      const typeRows = types.map((item) => {
        const key = curriculumKey(book.id, unitIndex, item.id);
        const stage = activeTextbookStage();
        const typeReferences = typeStageReferences(unit, item.id, stage.id);
        const ready = isSelectableCurriculumType(item, book, unit, stage.id);
        const sourceChecked = hasBookSource(item, book, unit);
        const sourceNumbers = studyReferenceLabel(typeReferences);
        const availableStageLabels = sourceStageLabels(unit, item.id);
        const alternateStageLabel = availableStageLabels.length ? `${availableStageLabels.join("·")}에서 선택 가능` : "교재 원본 문항 없음";
        const sourceAuditBlocked = unit?.sourceAuditBlockedStages?.[item.id]?.includes(stage.id);
        const sourceState = sourceNumbers
          ? `${stage.label} 원본 ${sourceNumbers}`
          : `${stage.label} 단계 변형 생성 · 원본은 ${alternateStageLabel}${sourceAuditBlocked ? " · 해당 단계 원본 검토 중" : ""}`;
        return `<label class="type-leaf curriculum-type ${ready ? "" : "not-ready"} ${sourceNumbers ? "source-stage" : "derived-stage"}"${ready ? ` data-preview-type="${item.id}"` : ""}>
          <input type="checkbox" data-curriculum-key="${key}" ${state.selected.curriculum.has(key) ? "checked" : ""} ${ready ? "" : "disabled"} />
          <span><strong>${item.label}</strong><span>${item.middle} · ${typeTaxonomyLabel(item) ? `${typeTaxonomyLabel(item)} · ` : ""}${sourceChecked ? sourceState : "교재 원본 문항 대조 전"}</span></span>
          <em class="type-status ${ready ? "" : "fixed"}">${ready ? sourceNumbers ? "원본형 무한 생성" : "단계 변형 생성" : sourceChecked ? "생성기 검증 대기" : "원본 대조 대기"}</em>
        </label>`;
      }).join("");
      const readyCount = types.filter((item) => isSelectableCurriculumType(item, book, unit)).length;
      const stageMap = unit.studyRefs ? `<div class="curriculum-stage-map" aria-label="${book.label} ${unit.label} 교재 단계별 문항 번호">
        ${TEXTBOOK_STAGES.map((stage) => `<div class="${stage.id}"><strong>${stage.label}</strong><span>${studyReferenceLabel(unit.studyRefs[stage.id])}</span></div>`).join("")}
      </div>` : "";
      return `<details class="middle-group curriculum-unit" open>
        <summary><strong>${unit.label}</strong><span>${types.length}개 세부 유형 · ${readyCount}개 생성 가능</span></summary>
        ${stageMap}
        <div class="type-leaves">${typeRows}</div>
      </details>`;
    }).join("");
    if (unitTestView) {
      // 권별평가: 원본 번호 순서 그대로, 고른 번호는 같은 구조의 문제로 나온다
      const testRows = testQuestions.map((question) => {
        const item = typeById(question.typeId);
        const ready = question.verified && isSelectableType(item);
        const key = unitTestKey(book.id, question.number);
        return `<label class="unit-test-question ${ready ? "" : "not-ready"}"${ready ? ` data-preview-type="${item.id}" data-preview-unit-test-key="${key}"` : ""}>
          <input type="checkbox" data-unit-test-key="${key}" ${state.selected.unitTest.has(key) ? "checked" : ""} ${ready ? "" : "disabled"} />
          <b>${question.number}번</b><span><strong>${question.label}</strong><small>${item?.middle || "유형 대조 중"}</small></span>
          <em>${ready ? "같은 구조 생성" : "원본 구조 재설계 중"}</em>
        </label>`;
      }).join("");
      return `<details class="tree-group curriculum-book" open>
      <summary><strong>${book.label} · ${book.title}</strong><span>권별평가 ${testQuestions.length}문항</span></summary>
      <p class="unit-test-head"><strong>권별평가</strong><span>번호를 고르면 같은 구조의 문제로 나와요</span><a class="source-view-link" href="./unit-test-viewer.html?book=${sourceFolder}&student=${encodeURIComponent(student)}">원문 보기</a></p>
      <div class="unit-test-question-list" aria-label="${book.label} 권별평가 문항">${testRows}</div>
    </details>`;
    }
    return `<details class="tree-group curriculum-book" open>
      <summary><strong>${book.label} · ${book.title}</strong><span>교재 4단원</span></summary>
      <div class="curriculum-units">${units}</div>
    </details>`;
  }).join("");
  const emptyResult = hasQuery && !bookModels.length ? `<div class="search-empty"><strong>검색 결과가 없습니다.</strong><span>다른 낱말이나 단원 이름으로 찾아보세요.</span></div>` : "";
  $("curriculumTree").innerHTML = `${bookTabs}${stageTabs}${activeBookMarkup}${emptyResult}`;
  installTouchPreviewButtons($("curriculumTree"));

  $("curriculumTree").querySelectorAll("button[data-curriculum-course]").forEach((button) => button.addEventListener("click", () => {
    const first = SHOWN_BOOKS.find((book) => courseOfBook(book) === Number(button.dataset.curriculumCourse));
    if (!first || first.id === state.curriculumBookId) return;
    state.curriculumBookId = first.id;
    renderCurriculum();
    updateSummary();
  }));
  $("curriculumTree").querySelectorAll("button[data-curriculum-book]").forEach((button) => button.addEventListener("click", () => {
    state.curriculumBookId = button.dataset.curriculumBook;
    hideTypePreview();
    renderCurriculum();
  }));
  $("curriculumTree").querySelectorAll("button[data-curriculum-stage]").forEach((button) => button.addEventListener("click", () => {
    setCurriculumStage(button.dataset.curriculumStage);
  }));
  $("curriculumTree").querySelectorAll("button[data-curriculum-view]").forEach((button) => button.addEventListener("click", () => {
    setCurriculumView(button.dataset.curriculumView);
  }));

  $("curriculumTree").querySelectorAll("input[data-curriculum-key]").forEach((input) => input.addEventListener("change", () => {
    if (input.checked) state.selected.curriculum.add(input.dataset.curriculumKey);
    else state.selected.curriculum.delete(input.dataset.curriculumKey);
    updateSummary();
  }));
  $("curriculumTree").querySelectorAll("input[data-unit-test-key]").forEach((input) => input.addEventListener("change", () => {
    if (input.checked) state.selected.unitTest.add(input.dataset.unitTestKey);
    else state.selected.unitTest.delete(input.dataset.unitTestKey);
    syncUnitTestCount();
    updateSummary();
  }));
}

function groupedTypes() {
  // 원본과 생성 경로가 모두 확정된 유형만 선택 목록에 노출한다. 미연결 분류
  // 자리는 데이터에 보존하되, 실제 문제처럼 회색 행으로 보여 주지 않는다.
  const matchesStyle = (item) => isSelectableType(item)
    && academyStyleIdsForType(item).some((id) => state.academyStyles.has(id))
    && typeMatchesSearch(item);
  return DOMAINS.map((domain) => ({
    domain,
    middles: [...new Set(TYPES.filter((item) => item.domain === domain.id && matchesStyle(item)).map((item) => item.middle))].map((middle) => ({
      middle,
      types: TYPES.filter((item) => item.domain === domain.id && item.middle === middle && matchesStyle(item))
    }))
  })).filter((group) => group.middles.length);
}

function catalogEntries(types) {
  const entries = [];
  const familyByLabel = new Map();
  for (const item of types) {
    if (!item.catalogGroup || !item.catalogStrategy) {
      entries.push({ kind: "type", item });
      continue;
    }
    let family = familyByLabel.get(item.catalogGroup);
    if (!family) {
      family = { kind: "family", label: item.catalogGroup, variants: [], variantByLabel: new Map() };
      familyByLabel.set(item.catalogGroup, family);
      entries.push(family);
    }
    let variant = family.variantByLabel.get(item.catalogStrategy);
    if (!variant) {
      variant = { label: item.catalogStrategy, types: [] };
      family.variantByLabel.set(item.catalogStrategy, variant);
      family.variants.push(variant);
    }
    variant.types.push(item);
  }
  return entries;
}

function catalogEntryCount(groups) {
  return groups.reduce((sum, group) => sum + group.middles.reduce((middleSum, middle) =>
    middleSum + catalogEntries(middle.types).reduce((entrySum, entry) => entrySum + (entry.kind === "family" ? entry.variants.length : 1), 0), 0), 0);
}

function academyStyleIdsForType(item) {
  return [...(academyStyleIdsByType.get(item?.id) || new Set(item?.academyStyleIds || []))];
}

function academyStyleIdsFor(target) {
  if (target?.classification?.academyStyleIds) return target.classification.academyStyleIds;
  if (target?.academyStyleIds) return target.academyStyleIds;
  return academyStyleIdsForType(target);
}

function academyStyleDisplayLabel(style) {
  return style?.id === FIELDS_QUESTION_BANK_ADAPTER.id ? FIELDS_QUESTION_BANK_ADAPTER.label : style?.label;
}

function academyStyleLabels(target) {
  return academyStyleIdsFor(target)
    .map((id) => academyStyleDisplayLabel(ACADEMY_STYLES.find((style) => style.id === id)))
    .filter(Boolean);
}

function renderAcademyStyleFilters() {
  $("academyStyleFilters").innerHTML = ACADEMY_STYLES.map((style) => {
    const count = TYPES.filter((item) => isSelectableType(item) && academyStyleIdsForType(item).includes(style.id)).length;
    return `<label><input type="checkbox" data-academy-style="${style.id}" ${state.academyStyles.has(style.id) ? "checked" : ""}/><span>${academyStyleDisplayLabel(style)}</span><em>${count}</em></label>`;
  }).join("");
  $("academyStyleFilters").querySelectorAll("input[data-academy-style]").forEach((input) => input.addEventListener("change", () => {
    if (input.checked) state.academyStyles.add(input.dataset.academyStyle);
    else state.academyStyles.delete(input.dataset.academyStyle);
    for (const typeId of [...state.selected.type]) {
      const item = typeById(typeId);
      if (!academyStyleIdsForType(item).some((id) => state.academyStyles.has(id))) state.selected.type.delete(typeId);
    }
    renderTypeTree();
    updateSummary();
  }));
}

// 권별평가 칸(심화 옆): 단원 목록 대신 그 권의 권별평가 번호 목록. 고른 것은 단계를 바꿔도 남는다.
function setCurriculumView(view) {
  state.curriculumView = view === "unit-test" ? "unit-test" : "units";
  $("curriculumStageChoices").querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", state.curriculumView === "unit-test" ? button.dataset.stage === "unit-test" : button.dataset.stage === state.curriculumStage);
  });
  typePreviewCache.clear();
  hideTypePreview();
  renderCurriculum();
  updateSummary();
}

function setCurriculumStage(stageId) {
  if (stageId === "unit-test") return setCurriculumView("unit-test");
  if (!TEXTBOOK_STAGES.some((stage) => stage.id === stageId)) return;
  state.curriculumStage = stageId;
  state.curriculumView = "units";
  $("curriculumStageChoices").querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.stage === stageId);
  });
  for (const key of [...state.selected.curriculum]) {
    const [bookId, indexText, typeId] = key.split(":");
    const book = bookById(bookId);
    const unit = book?.units[Number(indexText)];
    if (!book || !unit || !isSelectableCurriculumType(typeById(typeId), book, unit, stageId)) {
      state.selected.curriculum.delete(key);
    }
  }
  typePreviewCache.clear();
  hideTypePreview();
  renderCurriculum();
  updateSummary();
}

function renderTypeTree() {
  const groups = groupedTypes();
  updateSearchStatus(catalogEntryCount(groups), "유형");
  $("bankTypeTree").innerHTML = groups.map(({ domain, middles }) => `<details class="tree-group" open>
    <summary><strong>${domain.label}</strong><span>${middles.reduce((sum, group) => sum + catalogEntries(group.types).reduce((entrySum, entry) => entrySum + (entry.kind === "family" ? entry.variants.length : 1), 0), 0)}개 세부 유형</span></summary>
    ${middles.map(({ middle, types }) => `<details class="middle-group" open><summary><strong>${middle}</strong></summary><div class="type-leaves">
      ${catalogEntries(types).map((entry) => {
        if (entry.kind === "type") {
          const item = entry.item;
          return `<label class="type-leaf" data-preview-type="${item.id}">
            <input type="checkbox" data-type-id="${item.id}" ${state.selected.type.has(item.id) ? "checked" : ""} />
            <span><strong>${item.label}</strong><span>${typeTaxonomyLabel(item) ? `${typeTaxonomyLabel(item)} · ` : ""}${typeSourceLabel(item)}</span><small class="learning-map-inline ${learningMapForType(item).kind}">${learningMapInlineLabel(item)}</small></span>
            <em class="type-status">${typeStatus(item)}</em>
          </label>`;
        }
        return `<section class="catalog-family">
          <header><strong>${entry.label}</strong><span>${entry.variants.length}가지 풀이 방식</span></header>
          ${entry.variants.map((variant) => {
            const ids = variant.types.map((item) => item.id);
            const selected = ids.every((id) => state.selected.type.has(id));
            const representative = variant.types[0];
            return `<label class="type-leaf catalog-strategy" data-preview-type="${representative.id}">
              <input type="checkbox" data-type-ids="${ids.join(",")}" ${selected ? "checked" : ""} />
              <span><strong>${variant.label}</strong><span>${ids.length}가지 원본 배치에서 같은 풀이 원리</span><small class="learning-map-inline ${learningMapForType(representative).kind}">${learningMapInlineLabel(representative)}</small></span>
              <em class="type-status">원본형 무한 생성</em>
            </label>`;
          }).join("")}
        </section>`;
      }).join("")}
    </div></details>`).join("")}
  </details>`).join("") || `<div class="search-empty"><strong>검색 결과가 없습니다.</strong><span>다른 낱말이나 대표 개념으로 찾아보세요.</span></div>`;
  installTouchPreviewButtons($("bankTypeTree"));

  $("bankTypeTree").querySelectorAll("input[data-type-id]").forEach((input) => input.addEventListener("change", () => {
    if (input.checked) state.selected.type.add(input.dataset.typeId);
    else state.selected.type.delete(input.dataset.typeId);
    updateSummary();
  }));
  $("bankTypeTree").querySelectorAll("input[data-type-ids]").forEach((input) => {
    const ids = input.dataset.typeIds.split(",").filter(Boolean);
    const selectedCount = ids.filter((id) => state.selected.type.has(id)).length;
    input.indeterminate = selectedCount > 0 && selectedCount < ids.length;
    input.addEventListener("change", () => {
      ids.forEach((id) => input.checked ? state.selected.type.add(id) : state.selected.type.delete(id));
      input.indeterminate = false;
      updateSummary();
    });
  });
}

function toggleTypeSelections() {
  const inputs = [...$("bankTypeTree").querySelectorAll("input[data-type-id], input[data-type-ids]")];
  const ids = [...new Set(inputs.flatMap((input) => input.dataset.typeIds
    ? input.dataset.typeIds.split(",").filter(Boolean)
    : [input.dataset.typeId]))];
  const shouldSelect = ids.some((id) => !state.selected.type.has(id));
  ids.forEach((id) => shouldSelect ? state.selected.type.add(id) : state.selected.type.delete(id));
  renderTypeTree();
  updateSummary();
}

function generationCaseForSource(sourceKind, sourceId, number) {
  const sourceKey = `${sourceKind}:${sourceId}:q${number}`;
  const sourceRecord = sourceQuestionByKey.get(sourceKey);
  return Object.freeze({
    mode: sourceRecord?.sourceFidelity === "exact-generator" ? "source" : "variant-from-source",
    sourceKey,
    sourceKind,
    sourceId,
    number,
    sourceFidelity: sourceRecord?.sourceFidelity || "classified"
  });
}

function selectedReferences() {
  if (state.mode === "type") return [...state.selected.type].map((typeId) => ({
    typeId,
    reference: `${typeById(typeId)?.label || "유형"} 기준`,
    classification: questionClassificationForType(typeId, { academyStyleIds: academyStyleIdsForType(typeById(typeId)) })
  }));
  if (state.mode === "curriculum") {
    if (state.picks) return state.picks.map((pick) => ({ ...pick }));
    const result = [];
    for (const key of state.selected.curriculum) {
      const [bookId, indexText, typeId] = key.split(":");
      const book = bookById(bookId);
      const unit = book?.units[Number(indexText)];
      if (book && unit?.typeIds.includes(typeId) && isSelectableCurriculumType(typeById(typeId), book, unit)) {
        const stage = activeTextbookStage();
        const sourceNumbers = studyReferenceLabel(typeStageReferences(unit, typeId, stage.id));
        const availableStageLabels = sourceStageLabels(unit, typeId);
        const stageReference = sourceNumbers
          ? `${stage.label}(${sourceNumbers})`
          : `${stage.label} 단계 변형(원본 ${availableStageLabels.join("·") || "문항 대조 전"})`;
        result.push({
          typeId,
          reference: `${book.label} ${unit.label} · ${stageReference} · ${typeById(typeId)?.label || "세부 유형"}`,
          classification: questionClassificationForType(typeId)
        });
      }
    }
    for (const key of state.selected.unitTest) {
      const separator = key.lastIndexOf(":");
      const bookId = key.slice(0, separator);
      const number = Number(key.slice(separator + 1));
      const book = bookById(bookId);
      const question = book?.source.unitTestQuestions?.find((item) => item.number === number);
      const type = typeById(question?.typeId);
      if (book && question?.verified && isSelectableType(type)) {
        result.push({
          typeId: question.typeId,
          reference: `${book.label} 단원 테스트 ${number}번 · ${question.label}`,
          difficulty: question.difficulty || 2,
          fixedSeed: freshUnitTest ? null : `unit-test:${book.id}:${number}`,
          studyStage: UNIT_TEST_STAGE,
          classification: question.classification,
          generationCase: generationCaseForSource("unit-test", book.id, number)
        });
      }
    }
    return result;
  }
  const result = [];
  for (const exam of EXAM_SOURCES) {
    for (const sourceQuestion of exam.questions) {
      if (state.selected.exam.has(examKey(exam.id, sourceQuestion.number))) {
        result.push({
          typeId: sourceQuestion.typeId,
          reference: `${exam.label} ${sourceQuestion.number}번`,
          fixedSeed: sourceQuestion.fixedSeed || null,
          classification: sourceQuestion.classification,
          generationCase: generationCaseForSource("exam", exam.id, sourceQuestion.number)
        });
      }
    }
  }
  return result;
}

function selectedTypeIds() {
  return selectedReferences().map((item) => item.typeId);
}

function selectedCatalogCount(typeIds) {
  if (state.mode !== "type") return new Set(typeIds).size;
  return new Set(typeIds.map((id) => {
    const item = typeById(id);
    return item?.catalogGroup && item?.catalogStrategy ? `${item.catalogGroup}:${item.catalogStrategy}` : id;
  })).size;
}

function updateSummary() {
  const typeIds = selectedTypeIds();
  const unique = new Set(typeIds);
  const ready = [...unique].filter((id) => isSelectableType(typeById(id))).length;
  const catalogCount = selectedCatalogCount(typeIds);
  $("selectionTotal").textContent = `${catalogCount}개 유형 · ${state.count}문제`;
  $("selectionHelp").textContent = unique.size
    ? `${catalogCount}개 풀이 유형에서 검증된 ${ready}개 원본 구조를 섞어 생성합니다.`
    : "왼쪽에서 시험 문항이나 유형을 선택하세요.";
  $("buildButton").disabled = ready === 0;
}

function toggleVisible(selector, set, keyGetter) {
  const inputs = [...document.querySelectorAll(selector)].filter((input) => !input.disabled);
  const shouldSelect = inputs.some((input) => !input.checked);
  inputs.forEach((input) => {
    input.checked = shouldSelect;
    const key = keyGetter(input);
    if (shouldSelect) set.add(key);
    else set.delete(key);
  });
  updateSummary();
}

// 권별평가 문항은 원본 구조 그대로 나와 같은 번호를 여러 번 넣으면 같은 문제가 된다 —
// 권별평가만 골랐으면 문제 수를 고른 번호 수에 맞춘다(주소 &set=unit-test 와 같게).
function syncUnitTestCount() {
  if (state.mode !== "curriculum" || state.selected.curriculum.size || !state.selected.unitTest.size) return;
  const count = Math.min(MAX_QUESTIONS, state.selected.unitTest.size);
  state.count = count;
  $("questionCount").value = String(count);
  $("countChoices").querySelectorAll("button").forEach((button) => button.classList.toggle("active", Number(button.dataset.count) === count));
}

function toggleCurriculumSelections() {
  const curriculumInputs = [...document.querySelectorAll("#curriculumTree input[data-curriculum-key]")].filter((input) => !input.disabled);
  const testInputs = [...document.querySelectorAll("#curriculumTree input[data-unit-test-key]")].filter((input) => !input.disabled);
  const inputs = [...curriculumInputs, ...testInputs];
  const shouldSelect = inputs.some((input) => !input.checked);
  for (const input of inputs) {
    input.checked = shouldSelect;
    const isTest = Boolean(input.dataset.unitTestKey);
    const set = isTest ? state.selected.unitTest : state.selected.curriculum;
    const key = isTest ? input.dataset.unitTestKey : input.dataset.curriculumKey;
    if (shouldSelect) set.add(key);
    else set.delete(key);
  }
  syncUnitTestCount();
  updateSummary();
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function seededRandom(seedText) {
  let seed = 2166136261;
  for (const character of seedText) {
    seed ^= character.codePointAt(0);
    seed = Math.imul(seed, 16777619);
  }
  return () => {
    seed += 0x6d2b79f5;
    let value = seed;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function withSeed(seedText, callback) {
  if (!seedText) return callback();
  const originalRandom = Math.random;
  Math.random = seededRandom(seedText);
  try {
    return callback();
  } finally {
    Math.random = originalRandom;
  }
}


function generatedGeometryWorksheetProblem(item, sequence, reference, fixedSeed, attempt, difficultyOverride = null, sourceClassification = null) {
  const intensity = difficultyOverride || activeDifficulty();
  const made = makeGeometryWorksheetProblem(item, intensity, sequence, fixedSeed, attempt);
  return made ? { ...withProblemContext(made, item, reference, sourceClassification), generationDifficulty: intensity } : null;
}

// generationOptions: 차시에 맞춘 생성 조건(picks 5번째 칸, 예: even → countParity "even" — 10권 1단원 2차시는 짝수 개 연속수만)
function generatedProblem(item, sequence, reference, fixedSeed = null, attempt = 0, difficultyOverride = null, sourceClassification = null, generationCase = null, generationOptions = null) {
  if (item.generator && GENERATORS[item.generator]) {
    const difficulty = difficultyOverride || activeDifficulty();
    const seed = fixedSeed ? `${fixedSeed}:${difficulty}:${sequence}:${attempt}` : null;
    // 답이 유일해야 하는 배치·추리 생성기는 조건이 안 맞으면 null을 준다. 실패는 정상이므로
    // 다시 뽑는다(중복 회피 루프와 별개). 받아 주지 않으면 빈 문항 카드가 나간다.
    // 고정 시드일 때는 재시도 회차를 시드에 섞어 재현성을 지킨다.
    for (let retry = 0; retry < 400; retry += 1) {
      // retry 0은 기존 시드 형식 그대로 — 파이널 1회 교체본처럼 이미 고정 시드로 검수된
      // 문항의 출력이 바뀌면 안 된다. 접미사는 실패로 다시 뽑을 때만 붙는다.
      const retrySeed = seed ? (retry === 0 ? seed : `${seed}:r${retry}`) : null;
      const generated = withSeed(retrySeed, () => GENERATORS[item.generator]({ max: 30, difficulty, sourceCase: generationCase, ...(generationOptions || {}) }));
      if (generated) return { ...withProblemContext(generated, item, reference, sourceClassification), generationDifficulty: difficulty, generationCase, generationOptions };
    }
  }
  if (!item.generator && item.worksheetCode && globalThis.GW_GEN?.typeInfo(item.worksheetCode)) {
    return generatedGeometryWorksheetProblem(item, sequence, reference, fixedSeed, attempt, difficultyOverride, sourceClassification);
  }
  return null;
}

function problemSignature(problem) {
  return JSON.stringify([problem.reference, problem.type.id, problem.prompt, problem.visual || null, problem.image || null]);
}

function makeQuestions() {
  let references = selectedReferences().filter((item) => isSelectableType(typeById(item.typeId)));
  if (!references.length) return false;
  if (state.order === "domain") references.sort((a, b) => domainIndex[typeById(a.typeId).domain] - domainIndex[typeById(b.typeId).domain]);
  if (state.order === "mixed") references = shuffle(references);
  const counters = new Map();
  const signatures = new Set();
  const questions = Array.from({ length: state.count }, (_, index) => {
    // 같은 단원(같은 기준 문제)의 문제는 이어서 놓는다(원장 「구분이 있어야지」) — 섞기를 고르면 위에서 이미 섞였다
    const reference = references.length >= state.count ? references[index] : references[Math.floor((index * references.length) / state.count)];
    const item = typeById(reference.typeId);
    const sequence = counters.get(item.id) || 0;
    counters.set(item.id, sequence + 1);
    let problem = null;
    for (let attempt = 0; attempt < 80; attempt += 1) {
      problem = generatedProblem(item, sequence, reference.reference, reference.fixedSeed, attempt, reference.difficulty, reference.classification, reference.generationCase, reference.generationOptions);
      if (!problem || !signatures.has(problemSignature(problem))) break;
    }
    if (problem) signatures.add(problemSignature(problem));
    if (problem && reference.studyStage) applyStudyStage(problem, reference.studyStage, reference.bookRef);
    if (problem && reference.unitIndex !== undefined) problem.unitIndex = reference.unitIndex;
    return problem;
  });
  if (questions.some((problem) => !problem)) {
    state.questions = [];
    window.alert("문항을 끝까지 만들지 못했습니다. 같은 선택으로 다시 생성해 주세요.");
    return false;
  }
  state.questions = params.get("lead") === "1" ? withLeadSteps(questions) : questions;
  coverFresh = true;
  return true;
}

// 범위를 고른 뒤: 선생님은 2단계 상세 편집으로, 학생(유사문제 바로 풀기)은 곧바로 문제로.
function buildQuestions() {
  if (!makeQuestions()) return;
  if (asStudent) showWorksheet(); else openEditor();
}
// 같은 범위로 새 문제(3단계에서) — 편집 화면을 거치지 않고 그 자리에서 다시 만든다
function regenerateQuestions() {
  if (makeQuestions()) showWorksheet();
}

// ── 단계 화면: 1 범위 선택 · 2 상세 편집 · 3 인쇄 설정 ──
let coverFresh = false;
function setStepView(step) {
  document.documentElement.classList.remove("bank-booting");
  $("builderPanel").hidden = step !== 1;
  $("editorSection").hidden = step !== 2;
  $("worksheetSection").hidden = step !== 3;
  document.body.dataset.bankStep = String(step);
  // 편집 화면을 떠나면 그 안의 문제 그림을 비운다(숨은 그림이 인쇄 화면의 그림과 겹쳐 세어지지 않게, 가볍게)
  if (step !== 2) { $("edList").innerHTML = ""; $("edPane").innerHTML = ""; }
  // 인쇄 직전까지 부드러운 스크롤이 남으면 현재 스크롤 위치가 PDF에
  // 반영되어 시험지 머리글과 첫 문항 윗부분이 잘릴 수 있다.
  window.scrollTo({ top: 0, behavior: "auto" });
}
function showWorksheet() {
  mountPrintTemplate();
  if (coverFresh) { printTemplatePanel.resetCoverText(printTemplateInfo(worksheetTitleText())); coverFresh = false; }
  renderWorksheet();
  setStepView(3);
}
// 문항을 고치면 지금 보이는 단계 화면을 다시 그린다
function refreshQuestions() {
  if (!$("editorSection").hidden) renderEditor(); else renderWorksheet();
}

// ── 2단계 학습지 상세 편집(원장 2026-10-27 「박스에 막혀 있으면 안 돼」 — 매쓰플랫 상세 편집처럼) ──
// 왼쪽: 단원 요약(문제 통계·문항 표) · 새 문제 추가(고른 유형마다 한 문제씩 미리 보고 추가) · 쌍둥이·유사(같은 유형 새 문제로 교체·추가)
// 오른쪽: 선택한 문제 목록(삭제·쌍둥이). 아래: 난이도(단계)별 개수 · 문제 수 · 다음 단계(인쇄 설정).
const editor = { tab: "summary", focus: 0, twins: [], twinLevel: null, adds: null, addLimit: 12 };
const LEVEL_LABEL = { 1: "쉽게", 2: "같게", 3: "어렵게" };
// 권별평가에서 고른 문제의 단계 꼬리표(교재 4단계와 따로)
const UNIT_TEST_STAGE = Object.freeze({ id: "unit-test", label: "권별평가", sourceLabel: "단원 테스트", description: "권 전체를 확인하는 문제입니다." });
const MAX_QUESTIONS = 50;
const levelLabel = (question) => question.studyStage ? question.studyStage.label : `${LEVEL_LABEL[question.generationDifficulty] || "같게"}`;
function levelOrder() {
  return state.mode === "curriculum" ? TEXTBOOK_STAGES.map((stage) => stage.label) : [1, 2, 3].map((n) => LEVEL_LABEL[n]);
}
// 문제가 어디서 왔는지(원장 「문제집 번호나 구분이 있어야지」): 기준 문제 글에서 묶음(권·단원 / 단원 테스트 / 시험지)과 원본 번호를 뽑는다.
//   교재: 「1권 도형 움직이기 · 유형(활동 01 확인 01~03) · 유형 이름」 → 묶음 「1권 도형 움직이기」, 원본 「유형(활동 01 확인 01~03)」
//   단원 테스트: 「1권 단원 테스트 7번 · 이름」 → 묶음 「1권 단원 테스트」, 원본 「7번」 / 시험지: 「○○ 3번」 → 묶음 「○○」, 원본 「3번」
function sourceOf(question) {
  const parts = String(question.reference || "").split(" · ");
  if (parts.length >= 3) return { group: parts[0], number: parts[1] };
  const head = parts[0], match = head.match(/^(.*?)\s*(\d+번)$/);
  return match ? { group: match[1], number: `${match[2]}` } : { group: head, number: "" };
}
function openEditor() {
  Object.assign(editor, { tab: "summary", focus: 0, twins: [], twinLevel: null, adds: null, addLimit: 12 });
  renderEditor();
  setStepView(2);
}
function editorProblemMarkup(question) {
  return `<p class="question-prompt">${mathShown(question, question.prompt.replaceAll("\n", "<br>"))}</p>${worksheetVisualMarkup(question)}`;
}
function editorCardMarkup(question, index) {
  const domain = DOMAINS.find((item) => item.id === question.type.domain);
  const original = question.generationCase?.mode === "source";
  const source = sourceOf(question), previous = index ? sourceOf(state.questions[index - 1]) : null;
  const divider = !previous || previous.group !== source.group ? `<p class="ed-group">${escapeAttribute(source.group)}</p>` : "";
  return `${divider}<article class="ed-card${index === editor.focus ? " is-focus" : ""}" data-ed-card="${index}">
    <header><b>${index + 1}</b>${source.number ? `<em class="ed-src">${escapeAttribute(source.number)}</em>` : ""}<span>${escapeAttribute(question.type.label)}</span><small>${escapeAttribute(domain?.label || "")} · ${escapeAttribute(question.type.middle)}</small></header>
    <div class="ed-card-body"><em class="ed-level">${escapeAttribute(levelLabel(question))}</em><div class="ed-q">${editorProblemMarkup(question)}</div>
      <button type="button" class="ed-del" data-ed="remove" data-i="${index}" aria-label="${index + 1}번 문제 빼기" title="빼기" ${state.questions.length <= 1 ? "disabled" : ""}>${icon("trash", "18px")}</button></div>
    <footer>${original ? '<span class="ed-note">원문 문항</span>' : `<button type="button" data-ed="twin" data-i="${index}">쌍둥이 · 유사</button>`}</footer>
  </article>`;
}
function levelCounts() {
  const counts = new Map(levelOrder().map((label) => [label, 0]));
  for (const question of state.questions) { const label = levelLabel(question); counts.set(label, (counts.get(label) || 0) + 1); }
  return counts;
}
function renderEditorSummary() {
  const counts = levelCounts(), max = Math.max(1, ...counts.values());
  const types = new Set(state.questions.map((question) => question.type.id)).size;
  return `<div class="ed-stat"><div class="ed-stat-total"><span>총 문제 수</span><b>${state.questions.length}<small>문제</small></b><span>유형 ${types}가지</span></div>
    <div class="ed-bars">${[...counts].map(([label, n]) => `<div><span>${n}문제</span><i style="height:${Math.round((n / max) * 64) + 4}px"></i><small>${escapeAttribute(label)}</small></div>`).join("")}</div></div>
    <table class="ed-table"><thead><tr><th>번호</th><th>원본</th><th>단계</th><th>유형</th><th>순서</th></tr></thead><tbody>
    ${state.questions.map((question, index) => { const source = sourceOf(question); return `<tr data-ed-row="${index}" class="${index === editor.focus ? "is-focus" : ""}"><td>${index + 1}</td><td class="ed-src-cell">${escapeAttribute(source.group)}${source.number ? `<br><small>${escapeAttribute(source.number)}</small>` : ""}</td><td>${escapeAttribute(levelLabel(question))}</td><td>${escapeAttribute(question.type.label)}</td>
      <td><button type="button" data-ed="up" data-i="${index}" aria-label="위로" ${index === 0 ? "disabled" : ""}>↑</button><button type="button" data-ed="down" data-i="${index}" aria-label="아래로" ${index === state.questions.length - 1 ? "disabled" : ""}>↓</button></td></tr>`; }).join("")}
    </tbody></table>`;
}
// 같은 유형의 새 문제 몇 개(지금 목록에 없는 것)
function twinCandidates(question, level, count = 3) {
  const taken = new Set(state.questions.map(problemSignature)), out = [];
  for (let attempt = 0; attempt < 160 && out.length < count; attempt += 1) {
    const candidate = generatedProblem(question.type, attempt + out.length * 7, question.reference, null, attempt, level ?? question.generationDifficulty, question.classification, question.generationCase, question.generationOptions);
    if (!candidate) continue;
    const signature = problemSignature(candidate);
    if (taken.has(signature)) continue;
    taken.add(signature);
    out.push(candidate);
  }
  return out;
}
function renderEditorTwin() {
  const question = state.questions[editor.focus];
  if (!question) return '<p class="ed-empty">오른쪽 목록에서 문제의 「쌍둥이 · 유사」를 눌러요.</p>';
  if (question.generationCase?.mode === "source") return `<p class="ed-empty">${editor.focus + 1}번은 원문 문항이라 쌍둥이 문제를 만들지 않아요.</p>`;
  if (!editor.twins.length) editor.twins = twinCandidates(question, editor.twinLevel);
  const levels = state.mode === "curriculum" ? "" : `<div class="ed-levels" role="group" aria-label="난이도">${[1, 2, 3].map((n) => `<button type="button" data-ed="twin-level" data-level="${n}" aria-pressed="${(editor.twinLevel ?? question.generationDifficulty) === n}">${LEVEL_LABEL[n]}</button>`).join("")}</div>`;
  return `<div class="ed-pane-head"><div><strong>${editor.focus + 1}번 쌍둥이 · 유사문제</strong><span>같은 유형의 새 문제로 바꾸거나 더할 수 있어요.</span></div><button type="button" data-ed="twin-refresh">새로 불러오기</button></div>${levels}
    ${editor.twins.length ? editor.twins.map((candidate, k) => `<article class="ed-cand"><header><b>${k + 1}</b><span>${escapeAttribute(candidate.type.label)}</span><em>${escapeAttribute(levelLabel(candidate))}</em>
      <button type="button" data-ed="twin-swap" data-k="${k}">⇄ 교체</button><button type="button" data-ed="twin-add" data-k="${k}">＋ 추가</button></header><div class="ed-q">${editorProblemMarkup(candidate)}</div></article>`).join("") : '<p class="ed-empty">새 문제를 만들지 못했어요. 「새로 불러오기」를 눌러요.</p>'}`;
}
// 새 문제 추가: 고른 범위의 유형마다 한 문제씩
function addCandidates() {
  const seen = new Set(), list = [];
  for (const reference of selectedReferences()) {
    const item = typeById(reference.typeId);
    if (!isSelectableType(item) || seen.has(item.id) || reference.generationCase?.mode === "source") continue;
    seen.add(item.id);
    list.push(reference);
  }
  return list;
}
function addProblem(reference, attempt = 0) {
  const item = typeById(reference.typeId), taken = new Set(state.questions.map(problemSignature));
  for (let k = 0; k < 60; k += 1) {
    const candidate = generatedProblem(item, attempt * 61 + k, reference.reference, null, attempt * 61 + k, reference.difficulty, reference.classification, reference.generationCase, reference.generationOptions);
    if (candidate && !taken.has(problemSignature(candidate))) return candidate;
  }
  return null;
}
function renderEditorAdd() {
  if (!editor.adds) editor.adds = addCandidates().map((reference) => ({ reference, problem: null, attempt: 0 }));
  const shown = editor.adds.slice(0, editor.addLimit);
  for (const entry of shown) if (!entry.problem) entry.problem = addProblem(entry.reference, entry.attempt);
  return `<div class="ed-pane-head"><div><strong>새 문제 추가</strong><span>고른 범위의 유형 ${editor.adds.length}가지 · 유형마다 한 문제씩 보여 줘요.</span></div></div>
    ${shown.map((entry, k) => entry.problem ? `<article class="ed-cand"><header><b>${k + 1}</b><span>${escapeAttribute(entry.problem.type.label)}</span><em>${escapeAttribute(levelLabel(entry.problem))}</em>
      <button type="button" data-ed="add-other" data-k="${k}">↻ 다른 문제</button><button type="button" data-ed="add" data-k="${k}">＋ 추가</button></header><div class="ed-q">${editorProblemMarkup(entry.problem)}</div></article>` : "").join("")}
    ${editor.adds.length > editor.addLimit ? `<button type="button" class="ed-more" data-ed="add-more">유형 더 보기 (${editor.adds.length - editor.addLimit}가지 남음)</button>` : ""}`;
}
function renderEditor() {
  if (editor.focus >= state.questions.length) editor.focus = Math.max(0, state.questions.length - 1);
  document.querySelectorAll("[data-ed-tab]").forEach((tab) => tab.setAttribute("aria-selected", String(tab.dataset.edTab === editor.tab)));
  $("edPane").innerHTML = editor.tab === "add" ? renderEditorAdd() : editor.tab === "twin" ? renderEditorTwin() : renderEditorSummary();
  $("edList").innerHTML = state.questions.map(editorCardMarkup).join("");
  const counts = levelCounts();
  $("edStats").textContent = [...counts].filter(([, n]) => n).map(([label, n]) => `${label} ${n}`).join(" · ");
  $("edTotal").textContent = `문제 수 ${state.questions.length}개`;
  $("edListMeta").textContent = worksheetTitleText();
}
function editorInsert(problem, at = state.questions.length) {
  if (!problem) return;
  if (state.questions.length >= MAX_QUESTIONS) { window.alert(`학습지에는 ${MAX_QUESTIONS}문제까지 넣을 수 있어요.`); return; }
  state.questions.splice(at, 0, problem);
  syncQuestionCountControls();
}
function focusCard(index) {
  editor.focus = index;
  renderEditor();
  $("edList").querySelector(`[data-ed-card="${index}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
}
function initEditor() {
  document.querySelector(".ed-tabs").addEventListener("click", (event) => {
    const tab = event.target.closest("[data-ed-tab]");
    if (!tab) return;
    editor.tab = tab.dataset.edTab;
    renderEditor();
  });
  $("editorSection").addEventListener("click", (event) => {
    const row = event.target.closest("[data-ed-row]");
    const button = event.target.closest("[data-ed]");
    if (!button) { if (row) focusCard(Number(row.dataset.edRow)); const card = event.target.closest("[data-ed-card]"); if (card && !row) { editor.focus = Number(card.dataset.edCard); renderEditor(); } return; }
    if (button.disabled) return;
    const i = Number(button.dataset.i), k = Number(button.dataset.k), act = button.dataset.ed;
    if (act === "remove") { removeQuestion(i); return; }
    if (act === "up" || act === "down") { const to = act === "up" ? i - 1 : i + 1; moveQuestion(i, to); editor.focus = to; renderEditor(); return; }
    if (act === "twin") { editor.focus = i; editor.tab = "twin"; editor.twins = []; editor.twinLevel = null; renderEditor(); return; }
    if (act === "twin-refresh") { editor.twins = []; renderEditor(); return; }
    if (act === "twin-level") { editor.twinLevel = Number(button.dataset.level); editor.twins = []; renderEditor(); return; }
    if (act === "twin-swap") { state.questions[editor.focus] = editor.twins[k]; editor.twins.splice(k, 1); renderEditor(); return; }
    if (act === "twin-add") { editorInsert(editor.twins[k], editor.focus + 1); editor.twins.splice(k, 1); renderEditor(); return; }
    if (act === "add") { const entry = editor.adds[k]; editorInsert(entry.problem); entry.attempt += 1; entry.problem = null; renderEditor(); $("edList").lastElementChild?.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
    if (act === "add-other") { const entry = editor.adds[k]; entry.attempt += 1; entry.problem = null; renderEditor(); return; }
    if (act === "add-more") { editor.addLimit += 12; renderEditor(); }
  });
  $("edPrev").addEventListener("click", () => setStepView(1));
  $("edClose").addEventListener("click", () => setStepView(1));
  $("edNext").addEventListener("click", showWorksheet);
}

function syncQuestionCountControls() {
  state.count = state.questions.length;
  $("questionCount").value = String(state.count);
  $("countChoices").querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.count) === state.count);
  });
  updateSummary();
}

function moveQuestion(fromIndex, toIndex) {
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= state.questions.length || toIndex >= state.questions.length) return;
  const [question] = state.questions.splice(fromIndex, 1);
  state.questions.splice(toIndex, 0, question);
  refreshQuestions();
}

// 앞 단계(원장 2026-11-16 「접힌 부분 위치 찾기」 → 「그래」): 거꾸로 해결하기 문제(펼친 모양 → 접힌 종이에 자른 선)의 유사문제를 풀 때
// 같은 접기로 「다 접은 종이가 펼친 종이의 몇 번 칸인지」를 먼저 묻고 바로 그 문제로 간다. 그림·접는 차례가 그 문제와 똑같다(foldSeq).
const LEAD_STEPS = Object.freeze({ "c2-reverse-fold-line": "c2-fold-region-find", "c2-reverse-fold-shape": "c2-fold-region-find", "c2-reverse-fold-two": "c2-fold-region-find" });
function leadStepFor(problem, index) {
  const leadId = LEAD_STEPS[problem?.type?.id];
  const folds = problem?.meta?.folds;
  if (!leadId || !Array.isArray(folds)) return null;
  const item = typeById(leadId);
  const lead = item && generatedProblem(item, index, problem.reference, null, 0, problem.generationDifficulty, null, null, { foldSeq: folds });
  if (!lead) return null;
  if (problem.studyStage) applyStudyStage(lead, problem.studyStage, problem.bookRef ? `${problem.bookRef} 앞 단계` : "앞 단계");
  lead.unitIndex = problem.unitIndex;
  lead.leadStep = true;
  return lead;
}
// 유사문제 학습지(&lead=1 — 덱의 유사문제 창·오답 유사문제)는 거꾸로 문제마다 앞 단계를 붙인다
function withLeadSteps(questions) {
  return questions.flatMap((problem, index) => { const lead = leadStepFor(problem, index); return lead ? [lead, problem] : [problem]; });
}

function replaceQuestion(index) {
  // 앞 단계(위치 찾기)는 다음 거꾸로 문제의 접기를 그대로 따르므로, 앞 단계에서 누르면 둘을 함께 새로 만든다
  if (state.questions[index]?.leadStep && state.questions[index + 1]) return replaceQuestion(index + 1);
  const current = state.questions[index];
  if (!current) return;
  if (current.generationCase?.mode === "source") return;
  const currentSignature = problemSignature(current);
  const otherSignatures = new Set(state.questions.filter((_, questionIndex) => questionIndex !== index).map(problemSignature));
  let replacement = null;
  for (let attempt = 0; attempt < 120; attempt += 1) {
    const candidate = generatedProblem(current.type, index + attempt, current.reference, null, attempt, current.generationDifficulty, current.classification, current.generationCase, current.generationOptions);
    if (candidate && problemSignature(candidate) !== currentSignature && !otherSignatures.has(problemSignature(candidate))) {
      replacement = candidate;
      break;
    }
  }
  if (!replacement) {
    window.alert("같은 유형의 새 문항을 만들지 못했습니다. 잠시 후 다시 눌러 주세요.");
    return;
  }
  if (current.studyStage) applyStudyStage(replacement, current.studyStage, current.bookRef);
  replacement.unitIndex = current.unitIndex;
  state.questions[index] = replacement;
  // 거꾸로 문제면 같은 접기의 앞 단계(위치 찾기)를 바로 앞에 둔다 — 이미 앞 단계가 있으면 새 접기에 맞춰 바꾼다
  const lead = leadStepFor(replacement, index);
  if (lead) {
    if (state.questions[index - 1]?.leadStep) state.questions[index - 1] = lead;
    else state.questions.splice(index, 0, lead);
  }
  refreshQuestions();
}

// 기준 문제가 정한 단계(본책 번호의 단계·권별평가)를 문제에 붙인다 — 화면 전체의 단계 칸과 따로
function applyStudyStage(problem, stage, bookRef = "") {
  problem.studyStage = stage;
  problem.conceptGuide = stage.id === "concept" ? textbookGuideForType(problem.type.id) : "";
  if (bookRef) problem.bookRef = bookRef;
  return problem;
}

function removeQuestion(index) {
  if (state.questions.length <= 1) {
    window.alert("시험지에는 한 문제 이상이 필요합니다.");
    return;
  }
  state.questions.splice(index, 1);
  syncQuestionCountControls();
  refreshQuestions();
}

function bindQuestionEditor() {
  const grid = $("questionGrid");
  let draggedIndex = null;
  grid.querySelectorAll(".question-card").forEach((card) => {
    const index = Number(card.dataset.questionIndex);
    const handle = card.querySelector("[data-drag-handle]");
    handle?.addEventListener("dragstart", (event) => {
      draggedIndex = index;
      card.classList.add("is-dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", String(index));
    });
    handle?.addEventListener("dragend", () => {
      draggedIndex = null;
      card.classList.remove("is-dragging");
      grid.querySelectorAll(".drop-target").forEach((item) => item.classList.remove("drop-target"));
    });
    card.addEventListener("dragover", (event) => {
      if (draggedIndex === null || draggedIndex === index) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      card.classList.add("drop-target");
    });
    card.addEventListener("dragleave", () => card.classList.remove("drop-target"));
    card.addEventListener("drop", (event) => {
      event.preventDefault();
      card.classList.remove("drop-target");
      const fromIndex = draggedIndex ?? Number(event.dataTransfer.getData("text/plain"));
      moveQuestion(fromIndex, index);
    });
  });
  grid.querySelectorAll("[data-question-action]").forEach((button) => button.addEventListener("click", () => {
    const index = Number(button.dataset.questionIndex);
    if (button.dataset.questionAction === "up") moveQuestion(index, index - 1);
    if (button.dataset.questionAction === "down") moveQuestion(index, index + 1);
    if (button.dataset.questionAction === "replace") replaceQuestion(index);
    if (button.dataset.questionAction === "remove") removeQuestion(index);
  }));
  bindStudentChecks(grid);
  grid.querySelectorAll("[data-choice]").forEach((button) => button.addEventListener("click", () => {
    const index = Number(button.dataset.choiceIndex);
    if (state.questions[index]) state.questions[index].responseValue = button.dataset.choice;
    button.parentElement.querySelectorAll("[data-choice]").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    syncPickTiles(button.closest(".question-card"));
  }));
  if (oneUp) bindPickTiles(grid);
  grid.querySelectorAll(".answer-input").forEach((input) => input.addEventListener("input", () => {
    const index = Number(input.dataset.questionIndex);
    if (state.questions[index]) state.questions[index].responseValue = input.value;
  }));
}

// 덱 안: 그림 속 보기(1번~4번 그림)를 직접 눌러 고른다 — 옆에 따로 둔 번호 단추는 그림 배치와 줄이 달라 헷갈렸다
// (원장 2026-11-01 「1, 2, 3, 4 안 맞잖아」). 그림에서 보기를 못 찾는 문제는 번호 단추 그대로.
function pickTilesOf(card) {
  const buttons = [...card.querySelectorAll(".choice-buttons [data-choice]")];
  const visual = card.querySelector(".visual");
  if (!visual || buttons.length < 2) return [];
  const labels = buttons.map((button) => button.dataset.choice);
  for (const box of visual.querySelectorAll("*")) {
    if (box.closest(".print-draw") || box.children.length !== labels.length) continue;
    const kids = [...box.children];
    if (kids.every((kid, k) => kid.textContent.includes(labels[k]))) return kids;
  }
  return [];
}
function syncPickTiles(card) {
  if (!card?.classList.contains("has-pick-figure")) return;
  const picked = card.querySelector(".choice-buttons [aria-pressed=true]")?.dataset.choice || "";
  card.querySelectorAll(".pick-tile").forEach((tile) => { const on = tile.dataset.pick === picked; tile.classList.toggle("is-picked", on); tile.setAttribute("aria-pressed", String(on)); });
  const hint = card.querySelector(".choice-hint");
  if (hint) { hint.textContent = picked ? `${picked}을 골랐어요` : "알맞은 그림을 눌러 고르세요"; hint.classList.toggle("is-picked", Boolean(picked)); }
}
function bindPickTiles(grid) {
  grid.querySelectorAll(".question-card").forEach((card) => {
    const tiles = pickTilesOf(card);
    if (!tiles.length) return;
    const buttons = [...card.querySelectorAll(".choice-buttons [data-choice]")];
    card.classList.add("has-pick-figure");
    card.querySelector(".choice-buttons").insertAdjacentHTML("afterend", '<p class="choice-hint screen-only" role="status"></p>');
    tiles.forEach((tile, k) => {
      tile.classList.add("pick-tile");
      tile.dataset.pick = buttons[k].dataset.choice;
      tile.setAttribute("role", "button");
      tile.setAttribute("tabindex", "0");
      tile.setAttribute("aria-label", `${buttons[k].dataset.choice} 고르기`);
      tile.addEventListener("click", () => buttons[k].click());
      tile.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); buttons[k].click(); } });
    });
    syncPickTiles(card);
  });
}

function escapeAttribute(value) {
  return String(value || "").replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function shapeSymbol(shape) {
  return shape === "동그라미" ? "●" : shape === "세모" ? "▲" : "■";
}

function numberCardMarkup(visual) {
  return `<div class="number-balls">${visual.values.map((value) => `<span>${value}</span>`).join("")}</div><div class="equation-row equation-row-three"><span class="equation-blank"></span><b>+</b><span class="equation-blank"></span><b>-</b><span class="equation-blank"></span><b>=</b><strong>${visual.target}</strong></div>`;
}

function hiddenCardConditionsMarkup(visual) {
  return `<div class="hidden-card-clues">${visual.clues.map((clue, index) => `<div class="hidden-card-row"><span>(${index + 1})</span><div>${clue.values.map((value) => `<i>${value}</i>`).join("")}</div><strong class="${clue.hasCard ? "has" : "not"}">→ ${clue.hasCard ? "있습니다." : "없습니다."}</strong></div>`).join("")}</div>`;
}

function shapeMatrixRuleMarkup(visual) {
  const hatchId = `shape-matrix-hatch-${visual.id}`;
  const shape = (kind, cx, cy, size, className, fill) => {
    const style = fill === "hatch" ? ` style="fill:url(#${hatchId})"` : "";
    if (kind === "circle") return `<circle class="${className} fill-${fill}" cx="${cx}" cy="${cy}" r="${size}"${style}/>`;
    if (kind === "square") return `<rect class="${className} fill-${fill}" x="${cx - size}" y="${cy - size}" width="${size * 2}" height="${size * 2}"${style}/>`;
    return `<polygon class="${className} fill-${fill}" points="${cx},${cy - size} ${cx - size},${cy + size * 0.82} ${cx + size},${cy + size * 0.82}"${style}/>`;
  };
  const cells = visual.cells.map((cell, index) => {
    const column = index % 3;
    const row = Math.floor(index / 3);
    const x = 15 + column * 110;
    const y = 15 + row * 110;
    const cx = x + 55;
    const cy = y + 55;
    const content = cell
      ? `${shape(cell.outer, cx, cy, 35, "matrix-outer", "plain")}${shape(cell.inner, cx, cy, 22, "matrix-inner", cell.fill)}`
      : `<text class="matrix-missing" x="${cx}" y="${cy + 8}">㉠</text>`;
    return `<g><rect class="matrix-cell" x="${x}" y="${y}" width="110" height="110"/>${content}</g>`;
  }).join("");
  return `<svg class="shape-matrix-svg" viewBox="0 0 360 360" role="img" aria-label="큰 도형, 작은 도형, 칠한 방법의 규칙을 찾는 3행 3열 문제"><defs><pattern id="${hatchId}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#fff"/><line x1="0" y1="0" x2="0" y2="8" stroke="#847864" stroke-width="3"/></pattern></defs>${cells}</svg>`;
}

function tornCalendarMarkup(visual) {
  const headers = visual.headers.map((header, index) => {
    const weekday = visual.columns[index];
    return `<b class="${weekday === 0 ? "sunday" : weekday === 6 ? "saturday" : ""}">${header}</b>`;
  }).join("");
  const rows = visual.rows.flatMap((row) => row.map((date, index) => {
    const weekday = visual.columns[index];
    return `<span class="${weekday === 0 ? "sunday" : weekday === 6 ? "saturday" : ""}">${date || ""}</span>`;
  })).join("");
  return `<div class="torn-calendar" style="--calendar-columns:${visual.columns.length}"><strong>${visual.month}월</strong><div class="torn-calendar-grid">${headers}${rows}</div><svg viewBox="0 0 240 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 1L14 8 28 3 44 11 61 4 78 10 96 2 114 9 132 4 150 12 168 3 186 9 205 2 222 10 240 4V14H0Z"/></svg></div>`;
}

function twoTypeUnitsMarkup(visual) {
  const bicycle = (tricycle) => `<svg viewBox="0 0 150 90" aria-hidden="true"><g class="unit-drawing bike"><circle cx="35" cy="63" r="20"/><circle cx="${tricycle ? 112 : 115}" cy="63" r="20"/>${tricycle ? '<circle cx="76" cy="68" r="13"/>' : ""}<path d="M35 63L62 28 84 63H35L58 63 75 39 112 63M62 28H82M75 39L67 20M61 20H76"/></g></svg>`;
  const animal = (rabbit) => rabbit
    ? `<svg viewBox="0 0 150 90" aria-hidden="true"><g class="unit-drawing animal"><ellipse cx="70" cy="50" rx="39" ry="24"/><circle cx="109" cy="38" r="17"/><ellipse cx="101" cy="13" rx="6" ry="18"/><ellipse cx="116" cy="13" rx="6" ry="18"/><circle class="eye" cx="115" cy="35" r="2"/><path d="M44 65V82M62 68V82M83 68V82M101 64V82"/></g></svg>`
    : `<svg viewBox="0 0 150 90" aria-hidden="true"><g class="unit-drawing animal"><ellipse cx="72" cy="50" rx="34" ry="25"/><circle cx="108" cy="35" r="16"/><polygon points="123,34 142,42 123,47"/><circle class="eye" cx="112" cy="31" r="2"/><path d="M61 70V84M84 70V84M54 84H67M77 84H91"/></g></svg>`;
  return `<div class="two-type-units">${visual.items.map((item, index) => `<div>${visual.variant === "bicycles" ? bicycle(index === 1) : animal(index === 1)}<strong>${item.label}</strong><span>${visual.variant === "bicycles" ? "바퀴" : "다리"} ${item.units}개</span></div>`).join("")}</div>`;
}

function rowColumnCountMarkup(visual) {
  const cell = visual.size === 5 ? 42 : 48;
  const offset = 50;
  const gridSize = visual.size * cell;
  const width = offset + gridSize + 8;
  const height = offset + gridSize + 8;
  const lines = Array.from({ length: visual.size + 1 }, (_, index) => {
    const position = offset + index * cell;
    return `<path d="M${offset} ${position}H${offset + gridSize}M${position} ${offset}V${offset + gridSize}"/>`;
  }).join("");
  const topLabels = visual.columnCounts.map((count, index) => {
    const center = offset + index * cell + cell / 2;
    return `<polygon points="${center},6 ${center - 19},${offset - 5} ${center + 19},${offset - 5}"/><text x="${center}" y="${offset - 14}">${count}</text>`;
  }).join("");
  const rowLabels = visual.rowCounts.map((count, index) => {
    const center = offset + index * cell + cell / 2;
    return `<polygon points="6,${center} ${offset - 5},${center - 19} ${offset - 5},${center + 19}"/><text x="${offset - 18}" y="${center + 6}">${count}</text>`;
  }).join("");
  return `<div class="row-column-count-work"><div class="row-column-rule"><span>△ 안의 수 = 그 줄의 별 수</span><span>가로와 세로를 모두 맞추기</span></div><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="가로와 세로 별 개수 조건이 있는 ${visual.size} 곱하기 ${visual.size} 빈칸"><g class="count-labels">${topLabels}${rowLabels}</g><g class="count-grid">${lines}</g></svg></div>`;
}

function truthLieRankingMarkup(visual) {
  return `<div class="truth-lie-work"><div class="liar-note"><strong>거짓말</strong><span>${visual.liarNames.join(" · ")}</span></div><div class="ranking-statements">${visual.statements.map((statement) => `<div><b>${statement.speaker}</b><span>${statement.text}</span></div>`).join("")}</div></div>`;
}

function targetScoreCombinationsMarkup(visual) {
  const centerX = 150;
  const centerY = 108;
  const outerRadius = 92;
  const ringWidth = outerRadius / visual.scores.length;
  const rings = visual.scores.map((score, index) => {
    const radius = outerRadius - index * ringWidth;
    const innerRadius = Math.max(0, radius - ringWidth);
    const labelX = centerX + (radius + innerRadius) / 2;
    return `<circle class="target-ring band-${index % 2}" cx="${centerX}" cy="${centerY}" r="${radius.toFixed(2)}"/><text class="target-score-label" x="${labelX.toFixed(2)}" y="114">${score}</text>`;
  }).join("");
  const arrows = [
    [58, 31, 42],
    [78, 17, 50],
    [44, 52, 34]
  ].slice(0, visual.shotCount).map(([x, y, angle]) => `<g class="target-arrow" transform="translate(${x} ${y}) rotate(${angle})"><line x1="0" y1="0" x2="48" y2="0"/><path d="M48 0L36-6M48 0L36 6"/></g>`).join("");
  return `<svg class="target-score-svg" viewBox="0 0 300 225" role="img" aria-label="바깥쪽부터 ${visual.scores.join(", ")}점인 과녁">${rings}${arrows}<text class="target-shot-note" x="150" y="220">화살 ${visual.shotCount}번</text></svg>`;
}

function matchstickShapePoints(sides, index) {
  if (sides === 3) {
    const offset = Math.floor(index / 2) * 44;
    return index % 2 === 0
      ? [[offset, 38], [offset + 44, 38], [offset + 22, 0]]
      : [[offset + 44, 38], [offset + 66, 0], [offset + 22, 0]];
  }
  const offset = index * 44;
  if (sides === 4) return [[offset, 0], [offset + 44, 0], [offset + 44, 44], [offset, 44]];
  if (sides === 5) return [[offset, 48], [offset, 23], [offset + 22, 0], [offset + 44, 23], [offset + 44, 48]];
  return [[offset, 12], [offset + 22, 0], [offset + 44, 12], [offset + 44, 36], [offset + 22, 48], [offset, 36]];
}

function matchstickStageMarkup(visual, count) {
  const segments = new Map();
  const points = new Map();
  const pointKey = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`;
  const edgeKey = (from, to) => [pointKey(from), pointKey(to)].sort().join("|");
  for (let index = 0; index < count; index += 1) {
    const polygon = matchstickShapePoints(visual.sides, index);
    polygon.forEach((point, pointIndex) => {
      const next = polygon[(pointIndex + 1) % polygon.length];
      points.set(pointKey(point), point);
      points.set(pointKey(next), next);
      segments.set(edgeKey(point, next), [point, next]);
    });
  }
  const coordinates = [...points.values()];
  const minX = Math.min(...coordinates.map(([x]) => x));
  const maxX = Math.max(...coordinates.map(([x]) => x));
  const minY = Math.min(...coordinates.map(([, y]) => y));
  const maxY = Math.max(...coordinates.map(([, y]) => y));
  const padding = 9;
  const lines = [...segments.values()].map(([from, to]) => `<line x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}"/>`).join("");
  const heads = coordinates.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8"/>`).join("");
  const matchCount = visual.sides + (count - 1) * (visual.sides - 1);
  return `<div class="matchstick-stage"><svg viewBox="${minX - padding} ${minY - padding} ${maxX - minX + padding * 2} ${maxY - minY + padding * 2}" role="img" aria-label="${visual.shape} ${count}개, 성냥개비 ${matchCount}개"><g class="matchstick-lines">${lines}</g><g class="matchstick-heads">${heads}</g></svg><span>${count}번째</span></div>`;
}

function matchstickShapeSequenceMarkup(visual) {
  return `<div class="matchstick-sequence-work"><div class="matchstick-stages">${[1, 2, 3].map((count) => matchstickStageMarkup(visual, count)).join("")}<b class="sequence-ellipsis">…</b><em class="sequence-target">${visual.target}번째</em></div><p>${visual.clue}</p></div>`;
}

function connectedLineDegreeSumMarkup(visual) {
  const lines = visual.edges.map(([first, second]) => {
    const from = visual.nodes[first];
    const to = visual.nodes[second];
    return `<line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}"/>`;
  }).join("");
  const nodes = visual.nodes.map((node, index) => `<g><circle cx="${node.x}" cy="${node.y}" r="18"/>${visual.shown.includes(index) ? `<text x="${node.x}" y="${node.y + 6}">${visual.degrees[index]}</text>` : ""}</g>`).join("");
  return `<div class="connected-line-work"><svg viewBox="0 0 ${visual.width} ${visual.height}" role="img" aria-label="여러 원이 선으로 연결된 그림"><g class="connected-edges">${lines}</g><g class="connected-nodes">${nodes}</g></svg><p>${visual.clue}</p></div>`;
}

function letterBlockTileMarkup(word, transformed = false, blank = false) {
  const length = Array.from(word).length;
  const horizontal = !transformed && length > 1;
  const width = horizontal ? 152 : 88;
  const height = transformed && length > 1 ? 152 : 108;
  const fontSize = length > 1 ? 43 : 54;
  const content = blank
    ? ""
    : transformed
      ? `<g transform="translate(${width / 2} ${height / 2}) scale(-1 1)"><g transform="rotate(-90)"><text style="font-size:${fontSize}px" x="0" y="2">${word}</text></g></g>`
      : `<text style="font-size:${fontSize}px" x="${width / 2}" y="${height / 2 + 2}">${word}</text>`;
  const label = blank ? "답을 그릴 빈 상자" : transformed ? `${word}를 움직인 결과` : `${word} 글자 블록`;
  return `<svg class="letter-block-tile ${blank ? "blank" : ""}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}"><rect x="2" y="2" width="${width - 4}" height="${height - 4}"/>${content}</svg>`;
}

function letterBlockTransformMarkup(visual) {
  const pair = (word, showResult, label) => `<div class="letter-transform-pair"><b>${label}</b><div>${letterBlockTileMarkup(word)}<span>→</span>${showResult ? letterBlockTileMarkup(word, true) : letterBlockTileMarkup(word, false, true)}</div></div>`;
  return `<div class="letter-transform-work">${pair(visual.example, true, "보기")}${pair(visual.target, false, "문제")}<p>${visual.guide}</p></div>`;
}

function mixedSequencesMarkup(visual) {
  return `<div class="mixed-sequences-work">${visual.rows.map((row) => `<div class="mixed-sequence-row"><b>${row.label}</b><div>${row.terms.map((value, index) => `<span class="${index === row.blankIndex ? "blank" : ""}">${index === row.blankIndex ? row.answerLabel : value}</span>`).join("<i>,</i>")}<em>…</em></div>${row.clue ? `<small>${row.clue}</small>` : ""}</div>`).join("")}</div>`;
}

function vennNeitherMarkup(visual) {
  const { shown } = visual;
  const firstValue = shown.mode === "parts" || shown.mode === "hidden-overlap" ? `${shown.firstOnly}${visual.unit}` : "";
  const overlapValue = shown.mode === "hidden-overlap" ? "?" : `${shown.both}${visual.unit}`;
  const secondValue = shown.mode === "parts" ? `${shown.secondOnly}${visual.unit}` : "";
  const firstTotal = shown.mode === "parts" ? "" : `전체 ${shown.firstTotal}${visual.unit}`;
  const secondTotal = shown.mode === "parts" ? "" : `전체 ${shown.secondTotal}${visual.unit}`;
  return `<div class="venn-neither-work"><div class="venn-total">전체 ${visual.total}${visual.unit}</div><svg viewBox="0 0 420 205" role="img" aria-label="두 조건에 모두 해당하지 않는 수를 찾는 겹친 원 그림"><circle class="venn-circle first" cx="165" cy="112" r="76"/><circle class="venn-circle second" cx="255" cy="112" r="76"/><text class="venn-label" x="112" y="22">${visual.first}</text><text class="venn-total-label" x="112" y="39">${firstTotal}</text><text class="venn-label" x="308" y="22">${visual.second}</text><text class="venn-total-label" x="308" y="39">${secondTotal}</text><text class="venn-value" x="125" y="116">${firstValue}</text><text class="venn-value overlap" x="210" y="116">${overlapValue}</text><text class="venn-value" x="295" y="116">${secondValue}</text><text class="venn-neither-label" x="210" y="199">어느 쪽에도 해당하지 않음: ?</text></svg></div>`;
}

function hiddenScoreRankingMarkup(visual) {
  const scoreCells = (row) => String(row.score).split("").map((digit, index) => `<span class="${index === row.blankIndex ? "hidden" : ""}">${index === row.blankIndex ? row.symbol : digit}</span>`).join("");
  const candidates = visual.candidates ? `<div class="hidden-score-candidates"><b>사용할 숫자</b>${visual.candidates.map((value) => `<span>${value}</span>`).join("")}</div>` : "";
  return `<div class="hidden-score-work">${candidates}<div class="hidden-score-table"><div class="heading"><b>이름</b><b>우표의 수(장)</b><b>많이 모은 순서</b></div>${visual.rows.map((row) => `<div class="row"><strong>${row.name}</strong><span class="score">${scoreCells(row)}</span><em>${row.rank}</em></div>`).join("")}</div></div>`;
}

function evenCardCountMarkup(visual) {
  return `<div class="even-card-work"><div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div><div class="even-card-template"><span></span><span></span><b>짝수</b></div></div>`;
}

function reverseCountTimelineMarkup(visual) {
  return `<div class="reverse-count-work"><span class="unknown">처음 ?${visual.unit}</span>${visual.operations.map((operation) => `<i>→</i><span class="${operation.delta > 0 ? "plus" : "minus"}">${operation.delta > 0 ? "+" : "-"}${Math.abs(operation.delta)}${visual.unit}</span>`).join("")}<i>→</i><span class="final">마지막 ${visual.final}${visual.unit}</span></div>`;
}

function eraseExpressionTargetMarkup(visual) {
  return `<div class="erase-expression-work"><span>${visual.first}</span>${visual.terms.map((term) => `<span class="erasable">${term.sign > 0 ? "+" : "-"}${term.value}</span>`).join("")}<b>=</b><strong>${visual.target}</strong></div>`;
}

function collectionRepeatGapMarkup(visual) {
  const shown = visual.shownCircles.map((value, index) => `<span class="circle">${value}</span>${index < visual.shownCircles.length - 1 ? `<i><b>${visual.sums[index % 2]}</b></i>` : ""}`).join("");
  return `<div class="collection-repeat-work">${shown}<em>…</em><span class="circle target">${visual.start}</span></div>`;
}

function mixedOperationCardsMarkup(visual) {
  const slot = (index) => visual.given?.index === index
    ? `<span class="mixed-card-slot given">${visual.given.value}</span>`
    : '<span class="mixed-card-slot"></span>';
  return `<div class="mixed-card-work">
    <div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div>
    <div class="mixed-card-board">
      <div class="mixed-card-top"><b>${visual.base}</b><i>+</i>${slot(0)}<i>=</i>${slot(1)}</div>
      <div class="mixed-card-columns">
        <div><i>×</i>${slot(2)}<i>=</i>${slot(3)}</div>
        <div><i>-</i>${slot(4)}<i>=</i><b>${visual.target}</b></div>
      </div>
      ${visual.extraTarget == null ? "" : `<div class="mixed-card-extra"><i>-</i>${slot(5)}<i>=</i><b>${visual.extraTarget}</b></div>`}
    </div>
  </div>`;
}

function twoDigitCardEnumerationMarkup(visual) {
  return `<div class="two-digit-enumeration-work"><div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div><strong>${visual.condition} 두 자리 수</strong></div>`;
}

function closestCardSumMarkup(visual) {
  const blank = () => '<span class="digit-card-blank"></span>';
  return `<div class="closest-card-work"><div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div><div class="closest-card-equation"><span class="two-digit-blank">${blank()}${blank()}</span><b>+</b><span class="two-digit-blank">${blank()}${blank()}</span><b>=</b><span class="sum-blank"></span></div><small>${visual.target}에 가장 가까운 합</small></div>`;
}

function edgeSumCycleMarkup(visual) {
  const cycle = (values, edges, showValues, given = null) => {
    const [top, right, bottom, left] = edges;
    const positions = [[95,68],[235,68],[235,184],[95,184]];
    const placedValues = showValues
      ? values.map((value, index) => ({ value, index }))
      : given ? [given] : [];
    return `<div class="edge-cycle"><div class="edge-number-strip">${values.map((value) => `<span>${value}</span>`).join("")}</div><svg viewBox="0 0 330 220" role="img" aria-label="네 원 안에 수를 넣고 각 변의 합을 맞추는 문제"><line x1="95" y1="62" x2="235" y2="62"/><line x1="235" y1="62" x2="235" y2="178"/><line x1="235" y1="178" x2="95" y2="178"/><line x1="95" y1="178" x2="95" y2="62"/><circle cx="95" cy="62" r="25"/><circle cx="235" cy="62" r="25"/><circle cx="235" cy="178" r="25"/><circle cx="95" cy="178" r="25"/>${placedValues.map(({ value, index }) => `<text class="edge-inside" x="${positions[index][0]}" y="${positions[index][1]}">${value}</text>`).join("")}<text x="165" y="53">합 ${top}</text><text x="257" y="122">합 ${right}</text><text x="165" y="205">합 ${bottom}</text><text x="39" y="122">합 ${left}</text></svg></div>`;
  };
  return `<div class="edge-cycle-work"><div class="edge-cycle-example"><b>[보기]</b>${cycle([2,4,8,6], [6,12,14,8], true)}</div><div>${cycle(visual.values, visual.edges, false, visual.given)}</div></div>`;
}

function numberPyramidMarkup(visual) {
  return `<div class="pyramid-wrap"><div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div>${visual.hint ? `<small>${visual.hint}</small>` : ""}<svg class="pyramid-svg" viewBox="0 0 300 215" role="img" aria-label="세 수를 이웃한 두 수끼리 두 번 모으는 수 피라미드"><g class="pyramid-links"><path d="M55 64L100 101M150 64L100 101M150 64L200 101M245 64L200 101M100 149L150 179M200 149L150 179"/></g><g class="pyramid-boxes"><rect x="31" y="16" width="48" height="48"/><rect x="126" y="16" width="48" height="48"/><rect x="221" y="16" width="48" height="48"/><rect x="76" y="101" width="48" height="48"/><rect x="176" y="101" width="48" height="48"/></g><text class="pyramid-blank-label" x="150" y="48">㉠</text><text class="pyramid-target-label" x="150" y="207">${visual.target}</text></svg></div>`;
}

function totalDifferenceShareMarkup(visual) {
  const hint = visual.showHint ? `<strong>차이 ${visual.difference}개를 먼저 떼어 보기</strong>` : "";
  const transfer = visual.transfer ? `<small>${visual.transfer}개를 준 뒤 차이 ${visual.afterDifference}개</small>` : "";
  return `<div class="total-difference-work">${hint}<div class="share-cubes" style="--cube-columns:${visual.total <= 20 ? 5 : 7}" aria-label="큐브 ${visual.total}개">${Array.from({ length: visual.total }, () => "<i></i>").join("")}</div>${transfer}</div>`;
}

function fiveCardPyramidMarkup(visual) {
  const bottomLeft = visual.given?.index === 0 ? visual.given.value : "";
  return `<div class="five-card-pyramid-wrap"><div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div><svg class="five-card-pyramid-svg" viewBox="0 0 360 245" role="img" aria-label="아래 세 칸과 가운데 두 칸에 수 카드를 넣는 합 피라미드"><g class="five-pyramid-links"><path d="M180 42L130 72M180 42L230 72M130 120L80 153M130 120L180 153M230 120L180 153M230 120L280 153"/></g><g class="five-pyramid-boxes"><rect x="105" y="72" width="50" height="48"/><rect x="205" y="72" width="50" height="48"/><rect x="55" y="153" width="50" height="48"/><rect x="155" y="153" width="50" height="48"/><rect x="255" y="153" width="50" height="48"/></g><text class="five-pyramid-target" x="180" y="33">${visual.target}</text>${bottomLeft === "" ? "" : `<text class="five-pyramid-given" x="80" y="184">${bottomLeft}</text>`}<text class="five-pyramid-blank" x="180" y="184">㉠</text></svg></div>`;
}

function lGridPlacementMarkup(visual) {
  const cell = (index, className) => {
    const given = visual.given?.index === index ? visual.given.value : "";
    const content = index === visual.targetIndex ? "㉠" : given;
    return `<span class="${className}${given !== "" ? " given" : ""}${index === visual.targetIndex ? " target" : ""}">${content}</span>`;
  };
  return `<div class="l-grid-work"><div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div><ul>${visual.conditions.map((condition) => `<li>${condition}</li>`).join("")}</ul><div class="l-grid">${cell(0,"p0")}${cell(1,"p1")}${cell(2,"p2")}${cell(3,"p3")}</div></div>`;
}

function stairGridPlacementMarkup(visual) {
  const given = visual.given?.index === 0 ? visual.given.value : "";
  return `<div class="stair-grid-work"><div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div><div class="stair-grid"><span class="cell p0 given">${given}</span><span class="cell p1">㉠</span><span class="cell p2"></span><span class="cell p3"></span></div></div>`;
}

function verticalStairGridPlacementMarkup(visual) {
  const given = visual.given?.index === 2 ? visual.given.value : "";
  return `<div class="stair-grid-work"><div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div><div class="vertical-stair-grid"><span class="cell p0">㉠</span><span class="cell p1"></span><span class="cell p2 given">${given}</span><span class="cell p3"></span></div></div>`;
}

function raceOrderMarkup(visual, conditions) {
  return `<div class="race-order"><div class="race-track-row"><b>앞</b><div class="race-track" style="--race-count:${visual.total}">${Array.from({ length: visual.total }, (_, index) => `<span><i></i><b>${index + 1}등</b></span>`).join("")}</div><b>뒤</b></div><ul>${conditions.map((condition) => `<li>${condition}</li>`).join("")}</ul></div>`;
}

function linePositionSevenMarkup(visual) {
  const hint = visual.hint ? `<small>${visual.hint}</small>` : "";
  return `<div class="line-position-work"><ul>${visual.conditions.map((condition) => `<li>${condition}</li>`).join("")}</ul>${hint}<div class="line-position-row"><b>앞</b><div style="--line-count:${visual.total}">${Array.from({ length: visual.total }, () => "<i></i>").join("")}</div><b>뒤</b></div></div>`;
}

function totalDifferenceCandyMarkup(visual) {
  const hint = visual.showHint ? `<small>먼저 ${visual.difference}개를 떼어 놓고, 남은 사탕을 둘로 똑같이 나누어 보세요.</small>` : "";
  return `<div class="candy-share-work"><div class="candy-count" style="--candy-columns:${Math.min(10, Math.ceil(Math.sqrt(visual.total)))}">${Array.from({ length: visual.total }, () => '<span aria-hidden="true">🍬</span>').join("")}</div>${hint}${visual.transfer ? `<p>한 사람이 다른 사람에게 <b>${visual.transfer}개</b>를 주었습니다.</p>` : `<p>두 사람의 차이는 <b>${visual.difference}개</b>입니다.</p>`}</div>`;
}

function additionTableGridMarkup(visual) {
  const givenMap = new Map(visual.givens.map((item) => [`${item.row}:${item.column}`, item.value]));
  const cells = Array.from({ length: visual.size * visual.size }, (_, index) => {
    const row = Math.floor(index / visual.size);
    const column = index % visual.size;
    const key = `${row}:${column}`;
    const isTarget = row === visual.target.row && column === visual.target.column;
    return `<span class="${isTarget ? "target" : givenMap.has(key) ? "given" : "blank"}">${isTarget ? "㉠" : givenMap.get(key) ?? ""}</span>`;
  }).join("");
  const hint = visual.hint ? `<small class="addition-table-hint">${visual.hint}</small>` : "";
  return `<div class="addition-table-work">${hint}<div class="addition-table-grid" style="--table-size:${visual.size}">${cells}</div></div>`;
}

function discNumberRuleMarkup(visual) {
  const disc = (item, offset) => `<g transform="translate(${offset},76)"><circle class="disc-outer" r="52"/><path class="disc-line" d="M0-52V52M-52 0H52"/><circle class="disc-inner" r="24"/><text x="-27" y="-22">${item.northWest}</text><text x="27" y="-22">${item.northEast}</text><text x="-27" y="33">${item.southWest}</text><text x="27" y="33">${item.southEast}</text><text class="disc-center" y="7">${item.center}</text></g>`;
  return `<svg class="disc-rule-svg" viewBox="0 0 390 152" role="img" aria-label="원판 수 규칙 문제">${visual.discs.map((item, index) => disc(item, 70 + index * 125)).join("")}</svg>`;
}

function shapeSumRowTargetMarkup(visual) {
  const example = visual.showExample ? `<div class="shape-sum-example"><b>[보기]</b><div><span>5</span><span>4</span><i>9</i><span>3</span><span>7</span><i>10</i><i>8</i><i>11</i></div></div>` : "";
  const hint = visual.revealDiamond ? `<small class="shape-sum-hint">도움: ◇ = ${visual.diamond}</small>` : "";
  return `<div class="shape-sum-work source-layout ${visual.showExample ? "" : "single"}">${example}<div class="shape-sum-target">${hint}<div class="shape-sum-source-grid"><span>◇</span><span>□</span><b>${visual.rowOne}</b><span>◇</span><span>○</span><b class="target">㉠</b><b>${visual.columnOne}</b><b>${visual.columnTwo}</b></div></div></div>`;
}

function shapeSumBottomTargetMarkup(visual) {
  const example = visual.showExample ? `<div class="shape-sum-example"><b>[보기]</b><div><span>5</span><span>4</span><i>9</i><span>3</span><span>7</span><i>10</i><i>8</i><i>11</i></div></div>` : "";
  const hint = visual.revealDiamond ? `<small class="shape-sum-hint">도움: ◇ = ${visual.diamond}</small>` : "";
  return `<div class="shape-sum-work source-layout ${visual.showExample ? "" : "single"}">${example}<div class="shape-sum-target">${hint}<div class="shape-sum-source-grid"><span>◇</span><span>○</span><b>${visual.rowOne}</b><span>◇</span><span>□</span><b>${visual.rowTwo}</b><b>${visual.columnOne}</b><b class="target">㉠</b></div></div></div>`;
}

function shapeSumColumnTargetMarkup(visual) {
  const example = visual.showExample ? `<div class="shape-sum-example"><b>[보기]</b><div><span>5</span><span>4</span><i>9</i><span>3</span><span>7</span><i>10</i><i>8</i><i>11</i></div></div>` : "";
  const hint = visual.revealSquare ? `<small class="shape-sum-hint">도움: □ = ${visual.square}</small>` : "";
  return `<div class="shape-sum-work source-layout ${visual.showExample ? "" : "single"}">${example}<div class="shape-sum-target">${hint}<div class="shape-sum-source-grid"><span>◇</span><span>○</span><b>${visual.rowOne}</b><span>□</span><span>□</span><b>${visual.rowTwo}</b><b class="target">㉠</b><b>${visual.columnTwo}</b></div></div></div>`;
}

function shapeSumRepeatedColumnTargetMarkup(visual) {
  const example = visual.showExample ? `<div class="shape-sum-example"><b>[보기]</b><div><span>5</span><span>4</span><i>9</i><span>3</span><span>7</span><i>10</i><i>8</i><i>11</i></div></div>` : "";
  const hint = visual.revealCircle ? `<small class="shape-sum-hint">도움: ○ = ${visual.circle}</small>` : "";
  return `<div class="shape-sum-work source-layout ${visual.showExample ? "" : "single"}">${example}<div class="shape-sum-target">${hint}<div class="shape-sum-source-grid"><span>◇</span><span>○</span><b>${visual.rowOne}</b><span>□</span><span>○</span><b>${visual.rowTwo}</b><b class="target">㉠</b><b>${visual.columnTwo}</b></div></div></div>`;
}

function repeatShapeSequenceMarkup(visual) {
  const symbol = (item) => item === "세모" ? "△" : "○";
  return `<div class="repeat-sequence">${visual.items.map((item, index) => `<span>${visualShapeToken(symbol(item), "repeat-shape-token")}<small>${index + 1}</small></span>`).join("")}<b>…</b><strong>${visual.target}번째<br>모양 (　)</strong></div>`;
}

function repeatShapeColorDualMarkup(visual) {
  const guide = visual.showGuide ? `<small>모양 ${visual.shapeCount}개 주기 · 색 ${visual.fillCount}개 주기</small>` : "";
  return `<div class="dual-pattern-work">${guide}<div class="dual-pattern-sequence" style="--preview-count:${visual.previewCount}">${visual.items.map((item, index) => `<span class="${item.filled ? "filled" : "outline"}"><b>${visualShapeToken(item.symbol, `dual-shape-token${item.filled ? " is-filled" : ""}`)}</b><i>${index + 1}</i></span>`).join("")}</div><div class="dual-pattern-target"><b>…</b><strong>${visual.target}번째<br><i>(　　　　)</i></strong></div></div>`;
}

function patternShapeSvg(shape, extraClass = "") {
  const symbol = typeof shape === "string" ? shape : shape.symbol;
  const names = { "○": "동그라미", "◎": "겹동그라미", "□": "네모", "▭": "긴 네모", "△": "세모", "▽": "아래쪽 세모", "◇": "마름모", "☆": "별", "♡": "하트", "♣": "클로버", "✚": "십자", "⬠": "오각형", "⬡": "육각형" };
  const paths = {
    "○": '<circle class="shape-surface" cx="24" cy="24" r="18"/>',
    "◎": '<circle class="shape-surface" cx="24" cy="24" r="19"/><circle class="shape-cut" cx="24" cy="24" r="11"/>',
    "□": '<rect class="shape-surface" x="6" y="6" width="36" height="36" rx="2"/>',
    "▭": '<rect class="shape-surface" x="3" y="11" width="42" height="26" rx="2"/>',
    "△": '<polygon class="shape-surface" points="24,4 44,42 4,42"/>',
    "▽": '<polygon class="shape-surface" points="4,6 44,6 24,44"/>',
    "◇": '<polygon class="shape-surface" points="24,3 45,24 24,45 3,24"/>',
    "☆": '<polygon class="shape-surface" points="24,3 29.6,17.1 45,18 33.1,27.8 37,43 24,34.6 11,43 14.9,27.8 3,18 18.4,17.1"/>',
    "♡": '<path class="shape-surface" d="M24 43C18 36 5 28 5 16C5 7 16 3 24 12C32 3 43 7 43 16C43 28 30 36 24 43Z"/>',
    "♣": '<path class="shape-surface" d="M24 18C18 18 14 14 14 9C14 4 18 2 22 5C22 1 26 1 26 5C30 2 34 4 34 9C34 14 30 18 24 18ZM20 17C14 12 6 15 6 22C6 29 14 31 20 27C18 34 14 39 11 43H37C34 39 30 34 28 27C34 31 42 29 42 22C42 15 34 12 28 17Z"/>',
    "✚": '<path class="shape-surface" d="M18 5H30V18H43V30H30V43H18V30H5V18H18Z"/>',
    "⬠": '<polygon class="shape-surface" points="24,3 44,17.5 36.4,41 11.6,41 4,17.5"/>',
    "⬡": '<polygon class="shape-surface" points="14,4 34,4 45,24 34,44 14,44 3,24"/>'
  };
  const classes = { "○": "circle", "◎": "double-circle", "□": "square", "▭": "rectangle", "△": "triangle", "▽": "triangle", "◇": "diamond", "☆": "star", "♡": "heart", "♣": "club", "✚": "plus", "⬠": "pentagon", "⬡": "hexagon" };
  return `<svg class="pattern-shape-svg shape-${classes[symbol] || "unknown"} ${extraClass}" viewBox="0 0 48 48" role="img" aria-label="${typeof shape === "string" ? names[symbol] || "도형" : shape.name}">${paths[symbol] || paths["○"]}</svg>`;
}

function visualShapeToken(value, extraClass = "") {
  const aliases = { "●": ["○", true], "■": ["□", true], "▣": ["□", true], "◆": ["◇", true], "▲": ["△", true], "▼": ["▽", true], "★": ["☆", true], "♥": ["♡", true] };
  const direct = new Set(["○", "◎", "□", "▭", "△", "▽", "◇", "☆", "♡", "♣", "✚", "⬠", "⬡"]);
  const alias = aliases[value];
  const symbol = alias ? alias[0] : value;
  if (!direct.has(symbol)) return String(value);
  return patternShapeSvg(symbol, `inline-shape-token ${extraClass}${alias?.[1] ? " is-filled" : ""}`.trim());
}

function vectorizeShapeText(value) {
  return [...String(value)].map((character) => visualShapeToken(character)).join("");
}

function balancePiecesMarkup(kind, count) {
  const tokens = { circle: "○", square: "□", rectangle: "▭", triangle: "△", diamond: "◇", star: "☆" };
  return Array.from({ length: count }, () => `<i class="weight-piece ${kind}">${patternShapeSvg(tokens[kind], "balance-shape-svg")}</i>`).join("");
}

function threeShapeCycleMarkup(visual) {
  const guide = visual.showGuide ? `<strong class="cycle-guide">반복마디 ${visual.cycle.map((shape) => shape.symbol).join(" ")}</strong>` : "";
  return `<div class="three-shape-cycle">${guide}<div class="cycle-items">${visual.items.map((shape, index) => `<span><b>${patternShapeSvg(shape)}</b><small>${index + 1}번째</small></span>`).join("")}<i>…</i><strong><b>(　)</b><small>${visual.target}번째</small></strong></div></div>`;
}

function arrowNumberGridMarkup(visual) {
  const marker = `arrow-head-${visual.start}`;
  const step = (x1, y1, x2, y2) => {
    const direction = x2 > x1 ? "→" : x2 < x1 ? "←" : y2 > y1 ? "↓" : "↑";
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${marker})"/><text class="step-arrow" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 5}">${direction}</text>`;
  };
  const steps = [[43,172,77,172],[87,172,121,172],[126,167,126,127],[131,122,179,122],[184,117,184,77],[179,72,137,72],[127,72,85,72],[80,67,80,27]].map((coords) => step(...coords)).join("");
  return `<div class="arrow-number-rule"><svg class="arrow-legend-svg" viewBox="0 0 250 120" role="img" aria-label="화살표 규칙 보기"><defs><marker id="legend-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z"/></marker></defs><rect x="4" y="4" width="242" height="112" rx="16"/><text x="125" y="27">[보기]</text><rect x="102" y="42" width="46" height="34"/><rect x="28" y="75" width="46" height="34"/><rect x="102" y="75" width="46" height="34"/><rect x="176" y="75" width="46" height="34"/><text x="125" y="64">5</text><text x="51" y="97">14</text><text x="125" y="97">15</text><text x="199" y="97">16</text><path d="M125 75V67M102 92H76M148 92H174M125 75V79"/></svg><svg class="arrow-grid-svg" viewBox="0 0 270 210" role="img" aria-label="화살표 수 규칙 문제"><defs><marker id="${marker}" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z"/></marker></defs><g class="arrow-steps">${steps}</g><rect x="12" y="148" width="40" height="40"/><circle cx="82" cy="172" r="18"/><circle cx="126" cy="172" r="18"/><circle cx="126" cy="122" r="18"/><circle cx="184" cy="122" r="18"/><circle cx="184" cy="72" r="18"/><circle cx="132" cy="72" r="18"/><circle cx="80" cy="72" r="18"/><rect x="60" y="2" width="40" height="40"/><text x="32" y="174">${visual.start}</text><text x="80" y="28">㉠</text></svg></div>`;
}

function arrowNumberHorizontalTensMarkup(visual) {
  const marker = `arrow-tens-${visual.start}-${visual.directions.join("")}`;
  const minX = Math.min(...visual.points.map((point) => point.x));
  const maxX = Math.max(...visual.points.map((point) => point.x));
  const minY = Math.min(...visual.points.map((point) => point.y));
  const maxY = Math.max(...visual.points.map((point) => point.y));
  const placed = visual.points.map((point) => ({ x: (point.x - minX) * 62 + 34, y: (point.y - minY) * 62 + 34 }));
  const width = (maxX - minX) * 62 + 68;
  const height = (maxY - minY) * 62 + 68;
  const arrows = placed.slice(0, -1).map((point, index) => {
    const next = placed[index + 1];
    const ux = Math.sign(next.x - point.x);
    const uy = Math.sign(next.y - point.y);
    return `<line x1="${point.x + ux * 24}" y1="${point.y + uy * 24}" x2="${next.x - ux * 25}" y2="${next.y - uy * 25}" marker-end="url(#${marker})"/>`;
  }).join("");
  const nodes = placed.map((point, index) => {
    if (index === 0) return `<rect x="${point.x - 22}" y="${point.y - 22}" width="44" height="44"/><text x="${point.x}" y="${point.y + 6}">${visual.start}</text>`;
    if (index === placed.length - 1) return `<rect class="target" x="${point.x - 22}" y="${point.y - 22}" width="44" height="44"/><text x="${point.x}" y="${point.y + 6}">㉠</text>`;
    return `<circle cx="${point.x}" cy="${point.y}" r="21"/>`;
  }).join("");
  const legend = visual.legend;
  return `<div class="arrow-number-rule"><svg class="arrow-legend-svg" viewBox="0 0 230 178" role="img" aria-label="가로는 10, 세로는 1이 변하는 화살표 규칙 보기"><defs><marker id="${marker}-legend" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z"/></marker></defs><text x="115" y="16">[보기]</text><rect x="92" y="72" width="46" height="34"/><rect x="20" y="72" width="46" height="34"/><rect x="164" y="72" width="46" height="34"/><rect x="92" y="24" width="46" height="34"/><rect x="92" y="120" width="46" height="34"/><text x="115" y="94">${legend.center}</text><text x="43" y="94">${legend.left}</text><text x="187" y="94">${legend.right}</text><text x="115" y="46">${legend.up}</text><text x="115" y="142">${legend.down}</text><path style="marker-end:url(#${marker}-legend)" d="M92 89H69M138 89H161M115 72V61M115 106V117"/></svg><svg class="arrow-grid-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="화살표를 따라 수를 찾는 문제"><defs><marker id="${marker}" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z"/></marker></defs><g class="arrow-steps">${arrows}</g><g>${nodes}</g></svg></div>`;
}

function arrowNumberPathSevenMarkup(visual) {
  const minX = Math.min(...visual.points.map((point) => point.x));
  const maxX = Math.max(...visual.points.map((point) => point.x));
  const minY = Math.min(...visual.points.map((point) => point.y));
  const maxY = Math.max(...visual.points.map((point) => point.y));
  const width = (maxX - minX) * 66 + 100;
  const height = (maxY - minY) * 66 + 100;
  const placed = visual.points.map((point) => ({ x: (point.x - minX) * 66 + 50, y: (point.y - minY) * 66 + 50 }));
  const arrows = placed.slice(0, -1).map((point, index) => {
    const next = placed[index + 1];
    const ux = Math.sign(next.x - point.x);
    const uy = Math.sign(next.y - point.y);
    const sx = point.x + ux * 28;
    const sy = point.y + uy * 28;
    const ex = next.x - ux * 28;
    const ey = next.y - uy * 28;
    const bx = ex - ux * 8;
    const by = ey - uy * 8;
    const px = -uy * 4;
    const py = ux * 4;
    return `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}"/><path d="M${ex} ${ey}L${bx + px} ${by + py}L${bx - px} ${by - py}Z"/>`;
  }).join("");
  const nodes = placed.map((point, index) => {
    if (index === 0) return `<rect x="${point.x - 22}" y="${point.y - 22}" width="44" height="44"/><text x="${point.x}" y="${point.y + 6}">${visual.start}</text>`;
    if (index === placed.length - 1) return `<rect class="target" x="${point.x - 22}" y="${point.y - 22}" width="44" height="44"/><text x="${point.x}" y="${point.y + 6}">㉠</text>`;
    return `<circle cx="${point.x}" cy="${point.y}" r="21"/>`;
  }).join("");
  const legend = `<svg class="arrow-path-legend" viewBox="0 0 210 150" role="img" aria-label="화살표 수 규칙 보기"><text x="105" y="16">[보기]</text><rect x="84" y="55" width="42" height="42"/><rect x="18" y="55" width="42" height="42"/><rect x="150" y="55" width="42" height="42"/><rect x="84" y="3" width="42" height="42"/><rect x="84" y="107" width="42" height="42"/><text x="105" y="82">15</text><text x="39" y="82">14</text><text x="171" y="82">16</text><text x="105" y="30">5</text><text x="105" y="134">25</text><text class="legend-arrow" x="70" y="82">←</text><text class="legend-arrow" x="140" y="82">→</text><text class="legend-arrow" x="105" y="52">↑</text><text class="legend-arrow" x="105" y="108">↓</text></svg>`;
  return `<div class="arrow-path-work">${legend}<svg class="arrow-path-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="화살표를 따라 수를 찾는 경로"><g class="path-arrows">${arrows}</g><g class="path-nodes">${nodes}</g></svg></div>`;
}

function busStopsMarkup(visual) {
  const events = visual.events || [
    { action: "leave", count: visual.left },
    { action: "board", count: visual.boarded }
  ];
  const eventText = events.map((event, index) => `<li>${["첫", "두", "세"][index]} 번째 정류장에서 <strong>${event.count}명</strong>이 ${event.action === "board" ? "탔습니다" : "내렸습니다"}.</li>`).join("");
  return `<div class="bus-stops"><ul>${eventText}</ul>${visual.hintAfterFirst ? `<p>${visual.hintAfterFirst}</p>` : ""}</div>`;
}

// 대각선으로 한 번 접어 칠한 칸 자르기 — 처음(수 칸·접는 선·빨간 화살표) → 1번 접음 · 자르기(남은 삼각형에 칠한 칸). 분홍 색종이 기준(예전엔 초록 판 + 「한 번 접기」 글).
function foldNumberCutSumMarkup(visual) {
  const N = visual.size;
  const S = 120;
  const cell = S / N;
  const main = visual.foldDirection === "main";
  const rows = Array.from({ length: N }, (_, r) => visual.grid.slice(r * N, (r + 1) * N));
  const square = [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }];
  // 칠한 칸이 있는 쪽이 남는다: 주대각선이면 오른쪽 위, 반대 대각선이면 왼쪽 위
  const kept = main ? [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }] : [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }];
  const arrow = main ? { from: { x: 1 / 3, y: 2 / 3 }, to: { x: 2 / 3, y: 1 / 3 } } : { from: { x: 2 / 3, y: 2 / 3 }, to: { x: 1 / 3, y: 1 / 3 } };
  const crease = (x, y) => (main ? foldCreaseSvg(x, y, x + S, y + S) : foldCreaseSvg(x, y + S, x + S, y));
  const shade = (x, y) => visual.foldMask.map(([row, column]) => {
    const cx = x + column * cell;
    const cy = y + row * cell;
    if (main && row === column) return `<path d="M${cx} ${cy}H${cx + cell}V${cy + cell}Z" fill="#b03a5b"/>`;
    if (!main && row + column === N - 1) return `<path d="M${cx} ${cy}H${cx + cell}L${cx} ${cy + cell}Z" fill="#b03a5b"/>`;
    return `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="#b03a5b"/>`;
  }).join("");
  return `<div class="fold-number-cut-work">${foldNumberStrip([
    { draw: (x, y) => foldNumberPolygonSvg(square, { shift: x, top: y, S, N, rows }) + crease(x, y), arrow },
    { draw: (x, y) => foldNumberPolygonSvg(kept, { shift: x, top: y, S, N }) + shade(x, y), extra: "자르기" }
  ], { S, label: "수가 쓰인 색종이를 대각선으로 한 번 접어 칠한 부분을 자르기", cls: "fold-number-svg" })}</div>`;
}

function equalLineSumEightCardsMarkup(visual) {
  const positions = [[45, 45], [130, 45], [215, 45], [215, 130], [215, 215], [130, 215], [45, 215], [45, 130]];
  const lines = `<path d="M45 45H215V215H45Z"/>`;
  const nodes = positions.map(([x, y], index) => {
    const label = index === visual.targetIndex ? "㉠" : visual.givenIndices.includes(index) ? visual.layout[index] : "";
    const className = index === visual.targetIndex ? "target" : label ? "given" : "blank";
    return `<g class="${className}"><rect x="${x - 28}" y="${y - 28}" width="56" height="56"/><text x="${x}" y="${y + 7}">${label}</text></g>`;
  }).join("");
  return `<div class="equal-line-eight-work"><div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div><svg viewBox="0 0 260 260" role="img" aria-label="가로와 세로 네 줄의 합을 같게 만드는 여덟 수 카드"><g class="equal-eight-lines">${lines}</g><g class="equal-eight-nodes">${nodes}</g><text class="equal-eight-sum" x="130" y="136">합: ${visual.targetSum}</text></svg></div>`;
}

function equalLineCrossMarkup(visual) {
  return `<div class="equal-line-cross"><div class="cross-cards">${[1,2,3,4,5].map((value) => `<span>${value}</span>`).join("")}</div><div class="cross-grid"><span></span><b>${visual.top}</b><span></span><b>${visual.left}</b><b>㉠</b><i></i><span></span><i></i><span></span></div></div>`;
}

function numberConditionsMarkup(visual) {
  return `<div class="number-conditions"><p>십의 자리 숫자와 일의 자리 숫자의 합은 <strong>${visual.sum}</strong>입니다.</p><p>십의 자리 숫자가 일의 자리 숫자보다 <strong>${visual.gap}</strong> 큽니다.</p></div>`;
}

function twoDigitParityGapMarkup(visual) {
  const gapCondition = visual.onesGreater
    ? `일의 자리 숫자가 십의 자리 숫자보다 <strong>${visual.gap}</strong> 큽니다.`
    : `십의 자리 숫자가 일의 자리 숫자보다 <strong>${visual.gap}</strong> 큽니다.`;
  return `<div class="number-conditions parity-gap-conditions"><ul><li><strong>${visual.lower}</strong>보다 크고 <strong>${visual.upper}</strong>보다 작은 짝수입니다.</li><li>${gapCondition}</li>${visual.digitSum === null ? "" : `<li>십의 자리 숫자와 일의 자리 숫자의 합은 <strong>${visual.digitSum}</strong>입니다.</li>`}</ul>${visual.choices.length ? `<div class="parity-gap-choices"><b>[보기]</b>${visual.choices.map((value) => `<span>${value}</span>`).join("")}</div>` : ""}</div>`;
}

function twoDigitOddGapMarkup(visual) {
  return `<div class="number-conditions parity-gap-conditions"><ul><li><strong>${visual.upper}</strong>보다 작은 홀수입니다.</li><li>십의 자리 숫자가 일의 자리 숫자보다 <strong>${visual.gap}</strong> 작습니다.</li></ul>${visual.choices.length ? `<div class="parity-gap-choices"><b>[보기]</b>${visual.choices.map((value) => `<span>${value}</span>`).join("")}</div>` : ""}</div>`;
}

function twoDigitOddBoundedGapMarkup(visual) {
  return `<div class="number-conditions parity-gap-conditions"><ul><li><strong>${visual.lower}</strong>보다 크고 <strong>${visual.upper}</strong>보다 작은 홀수입니다.</li><li>일의 자리 숫자가 십의 자리 숫자보다 <strong>${visual.gap}</strong> 큽니다.</li>${visual.digitSum === null ? "" : `<li>십의 자리 숫자와 일의 자리 숫자의 합은 <strong>${visual.digitSum}</strong>입니다.</li>`}</ul>${visual.choices.length ? `<div class="parity-gap-choices"><b>[보기]</b>${visual.choices.map((value) => `<span>${value}</span>`).join("")}</div>` : ""}</div>`;
}

function triangleTileGrowthMarkup(visual) {
  const stage = (size) => {
    const height = 86;
    const stepX = 88 / size;
    const stepY = height / size;
    const point = (row, column) => ({ x: 50 - row * stepX / 2 + column * stepX, y: 4 + row * stepY });
    const lines = [];
    for (let row = 1; row <= size; row += 1) {
      for (let column = 0; column < row; column += 1) {
        const left = point(row, column);
        const right = point(row, column + 1);
        lines.push(`<line x1="${left.x}" y1="${left.y}" x2="${right.x}" y2="${right.y}" />`);
      }
      for (let column = 0; column <= row; column += 1) {
        const lower = point(row, column);
        if (column > 0) {
          const upperLeft = point(row - 1, column - 1);
          lines.push(`<line x1="${lower.x}" y1="${lower.y}" x2="${upperLeft.x}" y2="${upperLeft.y}" />`);
        }
        if (column < row) {
          const upperRight = point(row - 1, column);
          lines.push(`<line x1="${lower.x}" y1="${lower.y}" x2="${upperRight.x}" y2="${upperRight.y}" />`);
        }
      }
    }
    return `<div class="triangle-growth-stage stage-${size}"><svg viewBox="0 0 100 94" role="img" aria-label="${size}번째 정삼각형 조각 배열"><g>${lines.join("")}</g></svg><b>${size}번째</b>${visual.showCounts ? `<span>${size * size}장</span>` : ""}</div>`;
  };
  return `<div class="triangle-growth-work growth-theme-${visual.theme || "navy"}">${visual.stages.map(stage).join("")}<strong>…</strong><em>${visual.askIndex ? `${visual.pieceCount}장` : `${visual.target}번째`}</em></div>`;
}

function squareTileGrowthMarkup(visual) {
  const stage = (size) => {
    const cells = Array.from({ length: size * size }, (_, index) => {
      const row = Math.floor(index / size);
      const column = index % size;
      return `<rect x="${column * 100 / size}" y="${row * 100 / size}" width="${100 / size}" height="${100 / size}" />`;
    }).join("");
    return `<div class="square-growth-stage stage-${size}"><svg viewBox="-1 -1 102 102" role="img" aria-label="${size}번째 정사각형 조각 배열"><g>${cells}</g></svg><b>${size}번째</b>${visual.showCounts ? `<span>${size * size}장</span>` : ""}</div>`;
  };
  return `<div class="square-growth-work growth-theme-${visual.theme || "navy"}">${visual.stages.map(stage).join("")}<strong>…</strong><em>${visual.askIndex ? `${visual.pieceCount}장` : `${visual.target}번째`}</em></div>`;
}

function growingDotSquareMarkup(visual) {
  const stage = (size) => `<div><i style="--dots:${size}">${Array.from({ length: size * size }, () => "<b></b>").join("")}</i><span>${size}번째</span></div>`;
  return `<div class="growing-dot-squares growth-theme-${visual.theme || "navy"}">${[1,2,3,4].map(stage).join("")}<strong>…</strong><em>${visual.target}번째</em></div>`;
}

function symbolSumGridMarkup(visual) {
  const cells = ["☆", "□", "△", visual.rowOne, "□", "□", "☆", visual.rowTwo, "△", "□", "○", visual.rowThree, visual.rowOne, visual.columnTwo, "㉠"];
  return `<div class="symbol-sum-grid">${cells.map((cell, index) => `<span class="${index > 11 ? "sum" : ""}">${cell}</span>`).join("")}</div>`;
}

function shapeSumGridTriangleTopMarkup(visual) {
  const cells = [
    "△", "△", "△", visual.rowSums[0],
    "□", "□", "△", visual.rowSums[1],
    "○", "◇", "♡", "㉠",
    visual.columnSums[0], visual.columnSums[1], visual.columnSums[2]
  ];
  return `<div class="shape-sum-grid-top-work">${visual.hint ? `<p>${visual.hint}</p>` : ""}<div class="symbol-sum-grid">${cells.map((cell, index) => `<span class="${index > 11 ? "sum" : ""}">${cell}</span>`).join("")}</div></div>`;
}

function shapeSumGridTopTargetMarkup(visual) {
  const sumLabel = (value, key) => visual.hiddenSums.includes(key) ? "" : value;
  const cells = [
    "△", "□", "○", "㉠",
    "◇", "□", "○", sumLabel(visual.rowSums[1], "row-2"),
    "○", "△", "○", sumLabel(visual.rowSums[2], "row-3"),
    sumLabel(visual.columnSums[0], "column-1"), sumLabel(visual.columnSums[1], "column-2"), sumLabel(visual.columnSums[2], "column-3")
  ];
  return `<div class="shape-sum-grid-top-work">${visual.hint ? `<p>${visual.hint}</p>` : ""}<div class="symbol-sum-grid">${cells.map((cell, index) => `<span class="${index > 11 ? "sum" : ""}">${cell}</span>`).join("")}</div></div>`;
}

function shapeSumGridTriangleColumnTargetMarkup(visual) {
  const sumLabel = (value, key) => visual.hiddenSums.includes(key) ? "" : value;
  const cells = [
    "△", "○", "◇", "㉠",
    "△", "□", "□", sumLabel(visual.rowSums[1], "row-2"),
    "△", "◇", "□", sumLabel(visual.rowSums[2], "row-3"),
    sumLabel(visual.columnSums[0], "column-1"), sumLabel(visual.columnSums[1], "column-2"), sumLabel(visual.columnSums[2], "column-3")
  ];
  return `<div class="shape-sum-grid-top-work">${visual.hint ? `<p>${visual.hint}</p>` : ""}<div class="symbol-sum-grid">${cells.map((cell, index) => `<span class="${index > 11 ? "sum" : ""}">${cell}</span>`).join("")}</div></div>`;
}

function symbolSumGridSquareTopMarkup(visual) {
  const sumLabel = (value, key) => visual.hiddenSums.includes(key) ? "" : value;
  const cells = [
    "□", "□", "□", sumLabel(visual.rowSums[0], "row-1"),
    "□", "◇", "△", sumLabel(visual.rowSums[1], "row-2"),
    "◇", "○", "○", sumLabel(visual.rowSums[2], "row-3"),
    sumLabel(visual.columnSums[0], "column-1"), sumLabel(visual.columnSums[1], "column-2"), "㉠"
  ];
  return `<div class="symbol-sum-square-top-work">${visual.hint ? `<p>${visual.hint}</p>` : ""}<div class="symbol-sum-grid">${cells.map((cell, index) => `<span class="${index > 11 ? "sum" : ""}">${cell}</span>`).join("")}</div></div>`;
}

function shapeEquationAddSubtractMarkup(visual) {
  const token = (value) => {
    if (value === "square") return '<i class="shape-equation-symbol square" aria-label="네모">□</i>';
    if (value === "heart") return '<i class="shape-equation-symbol heart" aria-label="하트">♡</i>';
    if (value === "star") return '<i class="shape-equation-symbol star" aria-label="별">☆</i>';
    return `<strong>${value}</strong>`;
  };
  const line = (equation) => `<div class="shape-equation-line">${token(equation.left)}<b>${equation.operator}</b>${token(equation.right)}<b>=</b>${token(equation.result)}</div>`;
  const example = visual.example;
  return `<div class="shape-equation-work">
    <section class="shape-equation-example"><b>[보기]</b><div><span class="circled-number">${example.circle}</span><b>+</b><strong>${example.addend}</strong><b>=</b><strong>${example.sum}</strong></div><div><strong>${example.minuend}</strong><b>-</b><span class="circled-number">${example.circle}</span><b>=</b><strong>${example.difference}</strong></div></section>
    <section class="shape-equation-target">${visual.equations.map(line).join("")}<p>${token(visual.target)} = (　　)</p></section>
  </div>`;
}

function sourcePianoMarkup() {
  const notes = ["도", "레", "미", "파", "솔", "라", "시", "도"];
  const rows = [[1,2,3,4,5,6,7,8],[14,13,12,11,10,9,8,""],[15,16,17,18,19,20,21,22]];
  return `<div class="source-piano"><div class="source-piano-keys">${notes.map((note, index) => `<span class="${[0,1,3,4,5].includes(index) ? "has-black" : ""}"><b>${note}</b></span>`).join("")}</div><div class="piano-sequence">${rows.map((row) => row.map((number) => `<span>${number}</span>`).join("")).join("")}</div><em>…</em></div>`;
}

function balanceRelationsMarkup(visual) {
  const pieces = balancePiecesMarkup;
  const scale = (left, right, label) => `<div class="balance-example"><div class="balance-pan">${left}</div><b>=</b><div class="balance-pan">${right}</div><small>${label}</small></div>`;
  return `<div class="balance-relations"><p>양쪽에 있는 물건의 무게가 같을 때 저울은 수평이 됩니다.</p>${scale(`${pieces("circle", visual.leftCircleCount)}${pieces("rectangle", visual.starRectangles)}`, `${pieces("star", 1)}${pieces("circle", visual.rightCircleCount)}`, "[그림 1]")}${scale(pieces("circle", visual.rectangleWeight * visual.middleRectangleCount), pieces("rectangle", visual.middleRectangleCount), "[그림 2]")}${scale(`${pieces("star", 1)}${pieces("rectangle", visual.targetRectangles)}`, `<strong>○ (　)개</strong>`, "[그림 3]")}${visual.hint ? `<p>${visual.hint}</p>` : ""}</div>`;
}

function balanceScaleThreeObjectsMarkup(visual) {
  const pieces = balancePiecesMarkup;
  const scale = (left, right, label) => `<div class="balance-example three-object-scale"><div class="balance-pan">${left}</div><b>=</b><div class="balance-pan">${right}</div><small>${label}</small></div>`;
  const first = scale(pieces("circle", 1), `${pieces("square", visual.squareBesideStar)}${pieces("star", 1)}`, "[그림 1]");
  const second = scale(`${pieces("circle", 1)}${pieces("square", visual.squareBesideCircle)}`, `${pieces("diamond", 1)}${pieces("star", 1)}`, "[그림 2]");
  const third = scale(pieces("star", 1), `${pieces("square", visual.squareBesideDiamond)}${pieces("diamond", 1)}`, "[그림 3]");
  const target = visual.askCombined ? "○ + ◇ = □ (　)개" : "○ = □ (　)개";
  return `<div class="three-object-balances">${first}${second}${third}${visual.hint ? `<p class="balance-hint">도움: ${visual.hint}</p>` : ""}<strong class="balance-target">${vectorizeShapeText(target)}</strong></div>`;
}

function balanceScaleCircleTargetMarkup(visual) {
  const pieces = balancePiecesMarkup;
  const scale = (left, right, label) => `<div class="balance-example three-object-scale"><div class="balance-pan">${left}</div><b>=</b><div class="balance-pan">${right}</div><small>${label}</small></div>`;
  const first = scale(`${pieces("circle", visual.circleCount)}${pieces("diamond", visual.diamondCount)}`, pieces("star", visual.starCount), "[그림 1]");
  const second = scale(`${pieces("diamond", visual.secondDiamondCount)}${pieces("star", visual.secondStarCount)}`, pieces("circle", visual.secondCircleCount), "[그림 2]");
  const third = scale(`${pieces("diamond", visual.targetDiamondCount)}${pieces("star", visual.targetStarCount)}`, "<strong>○ (　)개</strong>", "[그림 3]");
  return `<div class="three-object-balances">${first}${second}${third}${visual.hint ? `<p class="balance-hint">${visual.hint}</p>` : ""}</div>`;
}

function balanceScaleStarTargetMarkup(visual) {
  const pieces = balancePiecesMarkup;
  const scale = (left, right, label) => `<div class="balance-example three-object-scale"><div class="balance-pan">${left}</div><b>=</b><div class="balance-pan">${right}</div><small>${label}</small></div>`;
  if (visual.mode === "direct") {
    const first = scale(pieces("circle", visual.circleCount), pieces("square", visual.squareCount), "[그림 1]");
    return `<div class="three-object-balances balance-learning-step is-direct">${first}<strong class="balance-target">○ 1개 = □ (　)개</strong></div>`;
  }
  if (visual.mode === "cancel") {
    const first = scale(`${pieces("circle", visual.circleCount)}${pieces("triangle", visual.triangleCount)}`, `${pieces("square", visual.squareCount)}${pieces("triangle", visual.triangleCount)}`, "[그림 1]");
    return `<div class="three-object-balances balance-learning-step is-cancel">${first}<p class="balance-hint">양쪽에 똑같이 있는 △를 함께 지워 보세요.</p><strong class="balance-target">○ 1개 = □ (　)개</strong></div>`;
  }
  const first = scale(pieces("circle", visual.circleCount), pieces("square", visual.squareCount), "[그림 1]");
  const second = scale(`${pieces("star", visual.starCount)}${pieces("square", visual.extraSquares)}`, pieces("circle", visual.rightCircleCount), "[그림 2]");
  return `<div class="three-object-balances balance-learning-step is-substitute">${first}${second}<p class="balance-hint">[그림 1]의 ○를 □로 바꾸어 넣어 보세요.</p><strong class="balance-target">☆ 1개 = □ (　)개</strong></div>`;
}

function balanceScaleFourObjectsMarkup(visual) {
  const pieces = balancePiecesMarkup;
  const scale = (left, right, label) => `<div class="balance-example three-object-scale"><div class="balance-pan">${left}</div><b>=</b><div class="balance-pan">${right}</div><small>${label}</small></div>`;
  const first = scale(pieces("circle", 1), `${pieces("square", visual.circleSquareCount)}${pieces("diamond", visual.circleDiamondCount)}`, "[그림 1]");
  const second = scale(pieces("star", visual.starCount), pieces("diamond", visual.diamondCount), "[그림 2]");
  const third = scale(pieces("square", 1), `${pieces("star", visual.squareStarCount)}${pieces("diamond", visual.squareDiamondCount)}`, "[그림 3]");
  return `<div class="three-object-balances four-object-balances">${first}${second}${third}${visual.hint ? `<p class="balance-hint">도움: ${visual.hint}</p>` : ""}<strong class="balance-target">○ 1개 = ◇ (　)개</strong></div>`;
}

function symbolRelationsMarkup(visual) {
  const repeat = (symbol, count) => Array.from({ length: count }, () => symbol).join(" + ");
  // 양쪽 식을 따로 묶어 두면 폰 폭에서 = 앞뒤로만 줄이 바뀐다(한쪽 식은 끊기지 않음).
  const relation = (left, right) => `<p><span class="relation-side">${left}</span><span class="relation-equals">=</span><span class="relation-side">${right}</span></p>`;
  return `<div class="symbol-relations">${visual.hint ? `<small>${visual.hint}</small>` : ""}${relation(repeat("☆", visual.firstStar), repeat("○", visual.firstCircle))}${relation("☆ + ○", "▽ + ▽")}${relation(visual.final.join(" + "), "□")}</div>`;
}

function numberLineSixPointsMarkup(visual) {
  const d = visual.distances;
  const gaps = visual.gaps || [
    d.ac - (d.bd - (d.ad - d.ac)),
    d.bd - (d.ad - d.ac),
    d.ad - d.ac,
    d.ce - (d.ad - d.ac),
    d.bf - (d.bd - (d.ad - d.ac)) - (d.ad - d.ac) - (d.ce - (d.ad - d.ac))
  ];
  const total = gaps.reduce((sum, value) => sum + value, 0);
  const displayGaps = gaps.map((value) => 20 + (310 * value) / total);
  const labels = ["A", "B", "C", "D", "E", "F"];
  let running = 0;
  const xs = Object.fromEntries(labels.map((label, index) => {
    if (index > 0) running += displayGaps[index - 1];
    return [label, 28 + running];
  }));
  const arc = (from, to, value, side, height, className = "") => {
    const x1 = xs[from];
    const x2 = xs[to];
    // 길이 표시 = 바깥 곡선 점선 + 끊은 자리 글자(스킬 gfield-textbook-design 4-3, 원장 2026-11-24)
    const target = className === "target";
    return dimArc(x1, 78, x2, 78, (side === "top" ? -1 : 1) * height / 2, String(value), target ? { size: 17, color: "#c58a19", labelColor: "#9a670b", width: 1.6, halo: true } : { size: 14, halo: true });
  };
  const hints = visual.hints.map((hint) => `<span>${hint.from}${hint.to} = ${hint.value}</span>`).join("");
  const targetArc = visual.target === "AF" ? arc("A", "F", "?", "top", 116, "target") : arc("E", "F", "?", "top", 30, "target");
  return `<div class="six-point-line-work"><svg viewBox="0 0 466 166" role="img" aria-label="A부터 F까지 여섯 점과 겹쳐 표시한 거리">
    <line class="number-line-base" x1="28" y1="78" x2="438" y2="78"/>
    ${arc("A", "D", d.ad, "top", 76)}${arc("C", "E", d.ce, "top", 40)}${arc("A", "C", d.ac, "bottom", 46)}${arc("B", "D", d.bd, "bottom", 88)}${arc("B", "F", d.bf, "bottom", 132)}${targetArc}
    ${Object.entries(xs).map(([label, x]) => `<circle cx="${x}" cy="78" r="4"/><text class="point-label" x="${x}" y="94">${label}</text>`).join("")}
  </svg>${hints ? `<div class="line-distance-hints"><b>도움</b>${hints}</div>` : ""}<strong>구할 거리: ${visual.target[0]}와 ${visual.target[1]}</strong></div>`;
}

function goStoneDifferenceInverseMarkup(visual) {
  const stage = (size) => `<div class="go-triangle-stage">${Array.from({ length: size }, (_, rowIndex) => {
    const row = rowIndex + 1;
    const color = row % 2 === 1 ? "black" : "white";
    return `<div>${Array.from({ length: row }, () => `<i class="${color}"></i>`).join("")}</div>`;
  }).join("")}<span>${size}번째</span></div>`;
  return `<div class="go-difference-work"><div class="go-triangle-stages">${Array.from({ length: visual.stages }, (_, index) => stage(index + 1)).join("")}<b>…</b></div>${visual.hint ? `<p>${visual.hint}</p>` : ""}<strong>${visual.targetText || `${visual.targetColor}이 ${visual.difference}개 더 많은 때`}</strong></div>`;
}

function fiveCellPlacementMarkup(visual) {
  const cells = [
    [140, 12, "top"], [76, 76, "target"], [140, 76, "center"], [204, 76, "right"], [204, 140, "bottom"]
  ];
  const givenValue = visual.given?.position === "top" ? visual.given.value : "";
  return `<div class="five-cell-placement-work"><div class="five-cell-cards">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div><div class="five-cell-body"><svg viewBox="0 0 340 212" role="img" aria-label="위 한 칸, 가운데 세 칸, 오른쪽 아래 한 칸으로 이어진 다섯 칸"><g>${cells.map(([x, y, position]) => `<rect x="${x}" y="${y}" width="64" height="64"/><text x="${x + 32}" y="${y + 39}">${position === "target" ? "㉠" : position === "top" ? givenValue : ""}</text>`).join("")}</g></svg><div class="five-cell-clues">${visual.clues.map((clue) => `<p>${clue}</p>`).join("")}${visual.extra ? `<strong>${visual.extra}</strong>` : ""}</div></div></div>`;
}

function coloredShapeNumberMarkup(visual) {
  const examples = [[1,[0,0,0,1]],[2,[0,0,0,2]],[5,[0,0,1,1]],[8,[0,0,2,0]],[19,[0,1,0,3]],[68,[1,0,1,0]]];
  const grid = (digits, label, target = false) => `<div class="base-four-grid ${target ? "target" : ""}">${Array.from({ length: 3 }, (_, row) => digits.map((count) => `<i class="${row >= 3 - count ? "filled" : ""}"></i>`).join("")).join("")}<span>${label}</span></div>`;
  return `<div class="colored-shape-number"><div class="color-examples">${examples.map(([label, digits]) => grid(digits, label)).join("")}</div>${grid(visual.digits, "?", true)}</div>`;
}

function sourceGoStonesMarkup(visual) {
  const patterns = [
    [[1,0],[0,0]],
    [[1,0,1],[0,0,1],[1,1,1]],
    [[1,0,1,0],[0,0,1,0],[1,1,1,0],[0,0,0,0]],
    [[1,0,1,0,1],[0,0,1,0,1],[1,1,1,0,1],[0,0,0,0,1],[1,1,1,1,1]]
  ];
  return `<div class="source-go-stones">${patterns.map((pattern, index) => `<div><i style="--size:${index + 2}">${pattern.flat().map((black) => `<b class="${black ? "black" : "white"}"></b>`).join("")}</i><span>${index + 1}번째</span></div>`).join("")}<strong>…</strong><em>${visual.target}번째</em></div>`;
}

function nonadjacentPyramidMarkup(visual) {
  const rows = [[visual.top], [visual.left, ""], ["", "", ""], ["", "", "㉠", ""]];
  return `<div class="nonadjacent-pyramid">${rows.map((row, rowIndex) => `<div style="--row:${rowIndex}">${row.map((value) => `<span>${value}</span>`).join("")}</div>`).join("")}</div>`;
}

function polygonPoints(sides, radius, cx, cy) {
  return Array.from({ length: sides }, (_, index) => {
    const angle = -Math.PI / 2 + index * Math.PI * 2 / sides;
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];
  });
}

function polygonStoneDots(sides, perSide, radius, cx, cy) {
  const vertices = polygonPoints(sides, radius, cx, cy);
  const dots = [];
  vertices.forEach(([x1, y1], index) => {
    const [x2, y2] = vertices[(index + 1) % sides];
    for (let step = 0; step < perSide - 1; step += 1) {
      const ratio = step / (perSide - 1);
      dots.push([x1 + (x2 - x1) * ratio, y1 + (y2 - y1) * ratio]);
    }
  });
  return dots;
}

function g1SourceMarkup(visual) {
  if (visual.kind === "g1-bus-two-stops") {
    return `<div class="g1-event-flow"><strong>출발 ${visual.start}명</strong>${visual.events.map(({ left, boarded }, index) => `<span>→</span><section><b>${index + 1}번째 정류장</b><small>${left}명 내림</small><small>${boarded}명 탐</small></section>`).join("")}</div>`;
  }
  if (visual.kind === "g1-condition-list") {
    return `<div class="g1-condition-panel"><strong>${visual.title}</strong><ul>${visual.conditions.map((condition) => `<li>${condition}</li>`).join("")}</ul></div>`;
  }
  if (visual.kind === "g1-equation-panel") {
    return `<div class="g1-equation-panel">${visual.equations.map((equation) => `<p>${equation}</p>`).join("")}${visual.hint ? `<small>${visual.hint}</small>` : ""}</div>`;
  }
  if (visual.kind === "g1-fold-cut-pieces") {
    // 접힌 모양 위에 자르는 선(대각선·가운데 선)을 그린다 — 접힌 직사각형의 두 대각선이면 펼쳐 7조각처럼 답과 같은 모양
    const cutLines = (x, y, size, poly, box) => {
      const P = (px, py) => `${(x + px * size).toFixed(1)} ${(y + py * size).toFixed(1)}`;
      const seg = (a, b) => `<path d="M${P(a[0], a[1])}L${P(b[0], b[1])}" stroke="#b03a5b" stroke-width="2.6"/>`;
      const mx = (box.x0 + box.x1) / 2; const my = (box.y0 + box.y1) / 2;
      const d1 = seg([box.x0, box.y0], [box.x1, box.y1]); const d2 = seg([box.x0, box.y1], [box.x1, box.y0]);
      const h = seg([box.x0, my], [box.x1, my]); const v = seg([mx, box.y0], [mx, box.y1]);
      return { diagonal: d1 + d2, cross: h + v, "diagonal-middle": d1 + d2 + v, "cross-diagonal": h + v + d1 }[visual.cutPattern] || d1 + d2;
    };
    return `<div class="g1-fold-flow-strip">${foldWordStrip(visual.folds, { final: cutLines, finalExtra: "자르기", label: "색종이를 접어 선을 따라 자르기" })}</div>`;
  }
  if (visual.kind === "g1-repeated-digit-addition") {
    const resultText = String(visual.result).split("").join(" ");
    return `<div class="g1-vertical-addition"><p>${visual.digitSymbol} ${visual.otherSymbol}</p><p><b>+</b> ${visual.digitSymbol} ${visual.otherSymbol}</p><hr><p>${resultText}</p></div>`;
  }
  if (visual.kind === "g1-balance-three-relations") {
    const repeated = (symbol, count) => Array.from({ length: count }, () => symbol).join(" ");
    return `<div class="g1-balance-relations"><section><span>${repeated("▭", visual.triangleRectangles)}</span><b>=</b><span>△</span><small>[그림 1]</small></section><section><span>${repeated("▭", visual.circleRectangles)} ${repeated("△", visual.circleTriangles)}</span><b>=</b><span>○</span><small>[그림 2]</small></section><section><span>△ ○</span><b>=</b><span>▭ (　)개</span><small>[그림 3]</small></section></div>`;
  }
  if (visual.kind === "g1-summer-height-order") {
    return `<div class="g1-height-order"><div class="g1-condition-panel"><strong>어린이들의 말</strong><ul>${visual.conditions.map((condition) => `<li>${condition}</li>`).join("")}</ul></div><div class="g1-rank-slots"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div></div>`;
  }
  if (visual.kind === "g1-summer-balance-chain") {
    const pieces = (symbol, count, center) => {
      const row = (rowCount, y, rowName) => {
        const spacing = 24;
        const start = center - (rowCount - 1) * spacing / 2;
        return Array.from({ length: rowCount }, (_, index) => `<text class="balance-piece" data-piece-row="${rowName}" x="${start + index * spacing}" y="${y}">${symbol}</text>`).join("");
      };
      if (count < 4) return row(count, 38, "lower");
      const lowerCount = Math.ceil(count / 2);
      return `${row(count - lowerCount, 15, "upper")}${row(lowerCount, 45, "lower")}`;
    };
    const scale = (left, right, label) => `<section><svg viewBox="0 -8 220 112" role="img" aria-label="${label} 양팔저울"><line x1="24" y1="62" x2="196" y2="62"/><line x1="110" y1="54" x2="110" y2="87"/><path d="M84 88h52l-12 10H96z"/><ellipse cx="58" cy="55" rx="39" ry="7"/><ellipse cx="162" cy="55" rx="39" ry="7"/>${left}${right}</svg><small>${label}</small></section>`;
    return `<div class="g1-summer-balance">${scale(pieces("○", visual.circles, 58), pieces("□", visual.squares, 162), "[그림 1]")}${scale(pieces("□", 1, 58), pieces("△", visual.triangles, 162), "[그림 2]")}${scale(pieces("○", 1, 58), `<text x="162" y="33" class="target">△ (　)개</text>`, "[그림 3]")}</div>`;
  }
  if (visual.kind === "g1-summer-five-box-weight") {
    const slots = Array.from({ length: visual.boxCount }, () => "<span>　</span>").join("<b>&gt;</b>");
    return `<div class="g1-five-box-weight"><div class="g1-condition-panel"><strong>상자 무게 조건</strong><ul>${visual.conditions.map((condition) => `<li>${condition}</li>`).join("")}</ul></div><div class="g1-box-order" aria-label="무거운 순서 빈칸">${slots}</div></div>`;
  }
  if (visual.kind === "g1-summer-four-shape-chain") {
    return `<div class="g1-summer-shape-chain"><p>☆ + ○ = ${visual.sum}</p><p>◇ − ☆ = ${visual.difference}</p><p>◇ + ◇ = ${visual.diamond * 2}</p><p>○ − □ = ${visual.difference}</p></div>`;
  }
  if (visual.kind === "g1-summer-pentagon-product") {
    const [, upperLeft, lowerLeft, lowerRight, upperRight] = visual.values;
    const [topLeftProduct, leftProduct, bottomProduct, rightProduct, topRightProduct] = visual.products;
    return `<svg class="g1-summer-pentagon" viewBox="0 0 320 270" role="img" aria-label="오각형의 이웃한 두 수의 곱"><path d="M160 28L68 96L103 212H217L252 96Z"/><circle cx="160" cy="28" r="25" class="target"/><circle cx="68" cy="96" r="25"/><circle cx="103" cy="212" r="25"/><circle cx="217" cy="212" r="25"/><circle cx="252" cy="96" r="25"/><rect x="94" y="47" width="46" height="34" rx="2"/><rect x="67" y="137" width="46" height="34" rx="2"/><rect x="137" y="196" width="46" height="34" rx="2"/><rect x="207" y="137" width="46" height="34" rx="2"/><rect x="180" y="47" width="46" height="34" rx="2"/><text x="160" y="35" class="target-text">　</text><text x="68" y="103">${upperLeft}</text><text x="103" y="219">${lowerLeft}</text><text x="217" y="219">${lowerRight}</text><text x="252" y="103">${upperRight}</text><text x="117" y="70" class="product">${topLeftProduct}</text><text x="90" y="160" class="product">${leftProduct}</text><text x="160" y="219" class="product">${bottomProduct}</text><text x="230" y="160" class="product">${rightProduct}</text><text x="203" y="70" class="product">${topRightProduct}</text></svg>`;
  }
  if (visual.kind === "g1-summer-four-by-four-sum") {
    const cells = visual.cells || ["□", "□", "□", "□", "△", "◇", "☆", "○", "△", "☆", "☆", "○", "△", "△", "◇", "◇"];
    const targetRow = Number.isInteger(visual.targetRow) ? visual.targetRow : 2;
    return `<div class="g1-sum-layout"><div class="g1-sum-core">${cells.map((cell) => `<span>${cell}</span>`).join("")}</div><div class="g1-sum-rows">${visual.rowSums.map((sum, index) => `<b class="${index === targetRow ? "target" : ""}">${index === targetRow ? "　" : sum}</b>`).join("")}</div><div class="g1-sum-columns">${visual.columnSums.map((sum) => `<b>${sum}</b>`).join("")}</div></div>`;
  }
  if (visual.kind === "g1-summer-circle-points") {
    const pointMarkup = Array.from({ length: visual.points }, (_, index) => {
      const angle = -Math.PI / 2 + (Math.PI * 2 * index) / visual.points;
      const x = 120 + Math.cos(angle) * 82;
      const y = 120 + Math.sin(angle) * 82;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/>`;
    }).join("");
    return `<svg class="g1-summer-circle-points" viewBox="0 0 240 240" role="img" aria-label="원 위의 ${visual.points}개 점"><circle cx="120" cy="120" r="82" class="outline"/>${pointMarkup}</svg>`;
  }
  if (visual.kind === "g1-summer-vertical-shape-addition") {
    return `<div class="g1-summer-vertical-addition"><p>◎　□</p><p>＋◆　□</p><hr/><p>◆　◆　${visual.finalDigit}</p></div>`;
  }
  if (visual.kind === "g1-summer-one-three-rods") {
    return `<div class="g1-summer-rods"><section><i>㉠</i></section><section><i>㉡</i><i>㉡</i><i>㉡</i></section><strong><i>㉠</i><i>㉡</i><b>${visual.total}cm</b></strong></div>`;
  }
  if (visual.kind === "g1-summer-square-composition") {
    const n = visual.targetUnits;
    const u = 23;
    const width = (n * 2 + 1) * u;
    const height = n * 2 * u;
    const rightX = (n + 1) * u;
    const targetY = n * u;
    const leftTop = (n - 1) * u;
    const smallX = leftTop;
    return `<svg class="g1-summer-square-composition" viewBox="0 0 ${width + 12} ${height + 12}" role="img" aria-label="정사각형을 붙여 만든 도형"><rect x="6" y="6" width="${width}" height="${height}"/><rect x="6" y="6" width="${leftTop}" height="${leftTop}"/><rect x="${6 + smallX}" y="6" width="${u}" height="${u}"/><rect x="${6 + smallX + u}" y="6" width="${u}" height="${u}"/><rect x="${6 + smallX}" y="${6 + u}" width="${u * 2}" height="${leftTop - u}"/><rect x="6" y="${6 + leftTop}" width="${rightX}" height="${rightX}"/><rect x="${6 + rightX}" y="6" width="${n * u}" height="${n * u}"/><rect class="target" x="${6 + rightX}" y="${6 + targetY}" width="${n * u}" height="${n * u}"/><text x="${6 + smallX + u / 2}" y="${6 + u * .68}">㉠</text><text x="${6 + rightX + n * u / 2}" y="${6 + targetY + n * u / 2 + 8}">㉡</text><text x="${6 + smallX + u / 2}" y="${6 + u + 15}" class="measure">${visual.unit}cm</text></svg>`;
  }
  if (visual.kind === "g1-summer-fold-cut-triangles") {
    const diagonal = visual.diagonal === "left" ? "M18 68L62.2 22" : "M23.8 22L68 68"; // 원본 선 그대로, 종이(위 끝 22) 밖으로 나가는 부분만 잘라 냄
    return `<div class="g1-summer-fold-cut"><figure><svg viewBox="0 0 130 130" role="img" aria-label="첫 번째 접기"><rect x="12" y="12" width="104" height="104"/><path class="dash" d="M64 12V116"/><path class="arrow" d="M98 58Q84 85 65 79"/><path class="arrow-head" d="M65 79l9-2-4 8z"/></svg><figcaption>처음</figcaption></figure><svg class="step" viewBox="0 0 34 14" aria-hidden="true"><path d="M0 7H24" stroke="#95a5a6" stroke-width="3"/><polygon points="34,7 24,0 24,14" fill="#95a5a6"/></svg><figure><svg viewBox="0 0 82 130" role="img" aria-label="두 번째 접기"><rect x="8" y="12" width="60" height="104"/><path class="dash" d="M8 64H68"/><path class="arrow" d="M52 40Q39 56 44 77"/><path class="arrow-head" d="M44 77l-5-8 9 3z"/></svg><figcaption>1번 접음</figcaption></figure><svg class="step" viewBox="0 0 34 14" aria-hidden="true"><path d="M0 7H24" stroke="#95a5a6" stroke-width="3"/><polygon points="34,7 24,0 24,14" fill="#95a5a6"/></svg><figure><svg viewBox="0 0 84 130" role="img" aria-label="대각선 자르기"><rect x="18" y="22" width="50" height="72"/><path class="seam" d="M43 22V94"/><path class="cut" d="${diagonal}"/></svg><figcaption>2번 접음 · 자르기</figcaption></figure></div>`;
  }
  if (visual.kind === "g1-summer-four-symbol-relation") {
    return `<div class="g1-summer-four-symbol"><p>☆ + □ = ◇</p><p>☆ + ☆ + ☆ = ○ + ○ + ○ + ○</p><p>☆ + ☆ = ◇ + ○</p></div>`;
  }
  if (visual.kind === "g1-summer-shape-height-cycle") {
    const stack = ({ shape, height, number }) => `<section><span>${Array.from({ length: height }, () => `<i>${shape}</i>`).join("")}</span><b>${number}</b></section>`;
    return `<div class="g1-summer-shape-cycle">${visual.items.map(stack).join("")}<em>…</em><section class="target"><span></span><b>${visual.target}</b></section></div>`;
  }
  if (visual.kind === "g1-summer-orange-ratio") {
    return `<div class="g1-summer-orange-ratio"><section><b>어린이</b><span>○ ○ ○</span><em>귤 1개</em></section><section><b>어른</b><span>○</span><em>귤 3개</em></section><strong>모두 ${visual.people}명 · 귤 ${visual.oranges}개</strong></div>`;
  }
  if (visual.kind === "g1-summer-rectilinear-perimeter") {
    const { height, top, inner, lower, notch } = visual;
    const scale = 18;
    const h = height * scale;
    const topW = top * scale;
    const lowerW = lower * scale;
    const notchW = notch * scale;
    const insetX = topW - notchW;
    const upperY = h * .33;
    const lowerY = h * .67;
    return `<svg class="g1-summer-perimeter" viewBox="0 0 ${lowerW + 90} ${h + 62}" role="img" aria-label="직각으로 꺾인 도형의 둘레"><path d="M43 20H${43 + topW}V${20 + upperY}H${43 + insetX}V${20 + lowerY}H${43 + lowerW}V${20 + h}H43Z"/><path class="measure" d="M43 11H${43 + topW}"/><text x="${43 + topW / 2}" y="10">${top}cm</text><path class="measure" d="M30 20V${20 + h}"/><text x="15" y="${20 + h / 2}">${height}cm</text><path class="measure" d="M${43 + insetX} ${20 + lowerY - 10}H${43 + lowerW}"/><text x="${43 + insetX + (lowerW - insetX) / 2}" y="${20 + lowerY - 13}">${inner}cm</text><path class="measure" d="M43 ${h + 33}H${43 + lowerW}"/><text x="${43 + lowerW / 2}" y="${h + 52}">${lower}cm</text></svg>`;
  }
  if (visual.kind === "g1-summer-opposite-sequences") {
    const top = Array.from({ length: 4 }, (_, index) => visual.topStart + visual.topStep * index);
    const bottom = Array.from({ length: 4 }, (_, index) => visual.bottomStart + visual.bottomStep * index);
    return `<table class="g1-summer-sequences"><tbody><tr>${top.map((item) => `<td>${item}</td>`).join("")}<td>…</td><td>${visual.topLast}</td></tr><tr>${bottom.map((item) => `<td>${item}</td>`).join("")}<td>…</td><td>㉠</td></tr></tbody></table>`;
  }
  if (visual.kind === "g1-fall-linear-table") {
    const columns = [...visual.anchors, { input: visual.targetInput, output: "㉠" }];
    return `<table class="g1-fall-linear-table"><tbody><tr><th>윗줄</th>${columns.map((item) => `<td>${item.input}</td>`).join("")}</tr><tr><th>아랫줄</th>${columns.map((item) => `<td class="${item.output === "㉠" ? "target" : ""}">${item.output}</td>`).join("")}</tr></tbody></table>`;
  }
  if (visual.kind === "g1-fall-three-person-transfer") {
    return `<div class="g1-fall-transfer"><div>${visual.people.map((person) => `<section><b>${person.name}</b><span>${person.count ?? "?"}개</span></section>`).join("")}</div><p><strong>${visual.people[1].name}</strong><em>구슬 ${visual.transfer}개</em><strong>${visual.people[2].name}</strong></p></div>`;
  }
  if (visual.kind === "g1-fall-number-set-chain") {
    return `<div class="g1-fall-number-chain"><div>${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div><ol>${visual.conditions.map((condition) => `<li>${condition}</li>`).join("")}</ol></div>`;
  }
  if (visual.kind === "g1-fall-latin-two-target") {
    const cells = visual.grid.map((value, index) => {
      const targetIndex = visual.targetIndices.indexOf(index);
      const label = targetIndex === 0 ? "㉠" : targetIndex === 1 ? "㉡" : "";
      const shown = visual.clueIndices.includes(index) ? value : label;
      return `<span class="${label ? "target" : ""}">${shown}</span>`;
    }).join("");
    return `<div class="g1-fall-latin" style="--latin-size:${visual.size}">${cells}</div>`;
  }
  if (visual.kind === "g1-fall-pentagon-products-all") {
    const productPositions = [[117, 70], [90, 160], [160, 219], [230, 160], [203, 70]];
    const circles = [[160, 28], [68, 96], [103, 212], [217, 212], [252, 96]];
    return `<svg class="g1-fall-pentagon" viewBox="0 0 320 270" role="img" aria-label="오각형의 다섯 원과 이웃한 두 수의 곱"><path d="M160 28L68 96L103 212H217L252 96Z"/>${circles.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="25"/><text x="${x}" y="${y + 7}">　</text>`).join("")}${productPositions.map(([x, y], index) => `<rect x="${x - 23}" y="${y - 17}" width="46" height="34"/><text x="${x}" y="${y + 7}" class="product">${visual.products[index]}</text>`).join("")}</svg>`;
  }
  if (visual.kind === "g1-fall-shape-sum-four-targets") {
    return `<div class="g1-fall-four-sums"><div class="core">${visual.symbols.map((symbol) => `<span>${symbol}</span>`).join("")}</div><div class="rows">${visual.rowSums.map((sum, index) => `<b class="${visual.hiddenRows.includes(index) ? "target" : ""}">${visual.hiddenRows.includes(index) ? "　" : sum}</b>`).join("")}</div><div class="columns">${visual.columnSums.map((sum, index) => `<b class="${visual.hiddenColumns.includes(index) ? "target" : ""}">${visual.hiddenColumns.includes(index) ? "　" : sum}</b>`).join("")}</div></div>`;
  }
  if (visual.kind === "g1-fall-four-one-rods") {
    return `<div class="g1-fall-rods"><section class="short">${Array.from({ length: visual.shortCount }, () => "<i>㉠</i>").join("")}</section><section class="long"><i>㉡</i></section><strong><span>㉠</span><span>㉡</span><b>${visual.total}cm</b></strong></div>`;
  }
  if (visual.kind === "g1-fall-stacked-square-sides") {
    return `<svg class="g1-fall-stacked-squares" viewBox="0 0 230 145" role="img" aria-label="크기가 다른 정사각형 네 개"><rect x="8" y="8" width="120" height="120"/><rect x="128" y="8" width="80" height="80"/><rect x="128" y="88" width="40" height="40"/><rect x="168" y="88" width="40" height="40"/><text x="68" y="72">가</text><text x="168" y="52">나</text><text x="148" y="113">다</text><text x="188" y="113">라</text><path d="M8 136H128"/><text x="68" y="143" class="measure">${visual.big}cm</text></svg>`;
  }
  if (visual.kind === "g1-fall-three-fold-crease-cut") {
    // 아래로 → 왼쪽으로 → (대각선) → (다른 대각선) 접는 흐름. 펼친 뒤의 접힌 선은 문제의 답이라 그리지 않는다.
    const first = visual.diagonal === "up" ? "대각선-오름" : "대각선-내림";
    const second = visual.diagonal === "up" ? "대각선-내림" : "대각선-오름";
    const words = ["아래로", "왼쪽으로", first, second].slice(0, visual.folds);
    return `<div class="g1-fold-flow-strip">${foldWordStrip(words, { label: `색종이를 ${visual.folds}번 접기` })}</div>`;
  }
  if (visual.kind === "g1-fall-triple-share") {
    return `<div class="g1-fall-triple-share"><strong>모두 ${visual.total}장</strong><div><section><b>${visual.largerName}</b><span>□ □ □</span></section><section><b>${visual.smallerName}</b><span>□</span></section></div></div>`;
  }
  if (visual.kind === "g1-fall-four-blank-addition") {
    const width = Math.max(...visual.rows.map((row) => row.length));
    const row = (digits, sign = "") => `<p><b>${sign}</b>${Array.from({ length: width - digits.length }, () => "<i></i>").join("")}${digits.map((digit) => `<i class="${digit === null ? "blank" : ""}">${digit === null ? "" : digit}</i>`).join("")}</p>`;
    return `<div class="g1-fall-blank-addition">${row(visual.rows[0])}${row(visual.rows[1], "+")}<hr/>${row(visual.rows[2])}</div>`;
  }
  if (visual.kind === "g1-fall-square-chain-perimeter") {
    return `<svg class="g1-fall-square-chain" viewBox="0 0 245 190" role="img" aria-label="여러 정사각형을 붙인 직사각형"><rect x="10" y="10" width="150" height="150"/><rect x="160" y="10" width="60" height="60"/><rect x="160" y="70" width="60" height="60"/><rect x="160" y="130" width="30" height="30"/><rect class="target" x="190" y="130" width="30" height="30"/><path class="measure" d="M10 174H220"/><text x="115" y="187">${visual.totalWidth}cm</text></svg>`;
  }
  if (visual.kind === "g1-fall-consecutive-three-sum") {
    const shown = (value) => {
      const digits = String(value).split("");
      return digits.map((digit, index) => index < digits.length - visual.visibleDigits ? "□" : digit).join("");
    };
    return `<div class="g1-fall-consecutive-sum"><p>${shown(visual.values[0])}</p><p>＋ ${shown(visual.values[1])}</p><p>${shown(visual.values[2])}</p><hr/><strong>${visual.total}</strong></div>`;
  }
  if (visual.kind === "g1-winter-shared-box-multiplication") {
    return `<svg class="g1-winter-shared-box" viewBox="0 0 300 225" role="img" aria-label="공유 상자가 있는 두 단계 곱셈"><path d="M150 50L55 103M150 50L150 103M150 137L150 180M245 103L150 180"/><rect x="116" y="12" width="68" height="46"/><rect class="target" x="21" y="80" width="68" height="46"/><rect x="116" y="80" width="68" height="46"/><rect x="211" y="80" width="68" height="46"/><rect x="116" y="168" width="68" height="46"/><text x="150" y="43">${visual.topProduct}</text><text x="55" y="111">㉠</text><text x="150" y="111">　</text><text x="245" y="111">${visual.right}</text><text x="150" y="199">${visual.bottomProduct}</text><text class="times" x="103" y="112">×</text><text class="times" x="198" y="112">×</text></svg>`;
  }
  if (visual.kind === "g1-winter-shape-sum-target-row") {
    return `<div class="g1-winter-sum-layout"><div class="core">${visual.grid.flat().map((symbol) => `<span>${symbol}</span>`).join("")}</div><div class="rows">${visual.rowSums.map((value, index) => `<b class="${index === visual.targetRow ? "target" : ""}">${value === null ? "㉠" : value}</b>`).join("")}</div><div class="columns">${visual.columnSums.map((value) => `<b>${value}</b>`).join("")}</div></div>`;
  }
  if (visual.kind === "g1-winter-opponent-step-game") {
    const width = visual.limit * 34 + 30;
    const points = Array.from({ length: visual.limit }, (_, index) => `${18 + index * 34},${visual.limit * 13 - index * 13 + 18} ${50 + index * 34},${visual.limit * 13 - index * 13 + 18} ${50 + index * 34},${visual.limit * 13 - index * 13 + 5}`).join(" ");
    return `<div class="g1-winter-step-game"><div class="events"><b>시작 ${visual.start}번째</b><span>A 승리 ${visual.wins}번</span><span>비김 ${visual.draws}번</span><span>A 패배 ${visual.losses}번</span></div><svg viewBox="0 0 ${width} ${visual.limit * 13 + 42}" role="img" aria-label="계단 이동"><polyline points="${points}"/>${Array.from({ length: visual.limit }, (_, index) => `<text x="${34 + index * 34}" y="${visual.limit * 13 - index * 13 + 13}">${index + 1}</text>`).join("")}</svg></div>`;
  }
  if (visual.kind === "g1-winter-sudoku-four-full") {
    return `<div class="g1-winter-sudoku">${visual.puzzle.flat().map((value, index) => `<span class="r${Math.floor(index / 4)} c${index % 4}">${value ?? ""}</span>`).join("")}</div>`;
  }
  if (visual.kind === "g1-winter-product-placement-four") {
    return `<div class="g1-winter-product-layout"><div class="core">${Array.from({ length: 16 }, (_, index) => `<span class="${visual.shadedIndices.includes(index) ? "target" : "plain"}">${visual.shadedIndices.includes(index) ? "" : "·"}</span>`).join("")}</div><div class="rows">${visual.rowProducts.map((value) => `<b>${value}</b>`).join("")}</div><div class="columns">${visual.columnProducts.map((value) => `<b>${value}</b>`).join("")}</div><div class="cards">${visual.numbers.map((value) => `<i>${value}</i>`).join("")}</div></div>`;
  }
  if (visual.kind === "g1-winter-three-digit-cards-above") {
    // 숫자 카드만 그린다 — 기준 수는 문제 글에 있으니 상자에 다시 쓰지 않는다
    return `<div class="g1-winter-card-threshold"><div>${visual.digits.map((digit) => `<span>${digit}</span>`).join("")}</div></div>`;
  }
  if (visual.kind === "g1-winter-three-balance-substitution") {
    const repeat = (symbol, count) => Array.from({ length: count }, () => symbol).join(" ");
    const r = visual.relations;
    return `<div class="g1-winter-three-balance"><section><span>${repeat("☆", r.starCount)}</span><b>=</b><span>${repeat("◇", r.diamondCount)}</span></section><section><span>□</span><b>=</b><span>${repeat("☆", r.squareStars)} ${repeat("◇", r.squareDiamonds)}</span></section><section><span>○</span><b>=</b><span>${repeat("□", r.circleSquares)} ${repeat("◇", r.circleDiamonds)}</span></section><p>○ 1개 = ◇ (　)개</p></div>`;
  }
  if (visual.kind === "g1-winter-three-cards-parity-chain") {
    return `<div class="g1-winter-card-chain"><div>${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div></div>`;
  }
  if (visual.kind === "g1-stacked-shape-cycle") {
    return `<div class="g1-stacked-cycle">${visual.items.map((item, index) => `<section><span>${Array.from({ length: item.count }, () => `<i>${patternShapeSvg(item.shape, "stacked-shape-svg")}</i>`).join("")}</span><b>${index + 1}</b></section>`).join("")}<em>…</em><strong>${visual.target}번째</strong></div>`;
  }
  if (visual.kind === "g1-triangle-color-difference") {
    const stage = (size) => `<section><div>${Array.from({ length: size }, (_, row) => `<span>${Array.from({ length: row + 1 }, () => "△").join("")}</span>${row < size - 1 ? `<span class="filled">${Array.from({ length: row + 1 }, () => "▽").join("")}</span>` : ""}`).join("")}</div><b>${size}번째</b></section>`;
    return `<div class="g1-triangle-growth">${[1, 2, 3].map(stage).join("")}<em>…</em><strong>${visual.target}번째</strong></div>`;
  }
  if (visual.kind === "g1-shape-sum-grid-four") {
    const cells = ["○", "○", "◇", "◇", visual.rowSums[0], "□", "▣", "◇", "◇", visual.rowSums[1], "□", "○", "○", "○", visual.rowSums[2], "○", "▣", "□", "◇", "㉠", ...visual.columnSums];
    return `<div class="g1-shape-grid-wrap">${visual.hint ? `<small>${visual.hint}</small>` : ""}<div class="g1-shape-grid">${cells.map((cell, index) => `<span class="${index % 5 === 4 || index >= 20 ? "sum" : ""}">${cell}</span>`).join("")}</div></div>`;
  }
  if (visual.kind === "g1-rod-ratio-total") {
    return `<div class="g1-rods"><section>${Array.from({ length: visual.topUnits }, () => "<i>㉠</i>").join("")}</section><section>${Array.from({ length: visual.bottomUnits }, () => "<i>㉡</i>").join("")}</section><strong><i>㉠</i><i>㉡</i><b>${visual.total}cm</b></strong></div>`;
  }
  if (visual.kind === "g1-polygon-stones") {
    const sourceVertices = polygonPoints(visual.sourceSides, 62, 80, 76).map((point) => point.join(",")).join(" ");
    const targetVertices = polygonPoints(visual.targetSides, 62, 240, 76).map((point) => point.join(",")).join(" ");
    const sourceDots = polygonStoneDots(visual.sourceSides, Math.min(visual.sourcePerSide, 12), 62, 80, 76);
    const targetDots = polygonStoneDots(visual.targetSides, Math.min(visual.targetPerSide, 12), 62, 240, 76);
    return `<svg class="g1-polygon-stones" viewBox="0 0 320 165" role="img" aria-label="다각형 둘레에 놓인 바둑돌을 다른 다각형으로 다시 늘어놓기"><polygon points="${sourceVertices}"/><polygon points="${targetVertices}"/>${sourceDots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}${targetDots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}<text x="80" y="158">${visual.sourceName} · 한 변 ${visual.sourcePerSide}개</text><text x="240" y="158">${visual.targetName} · 한 변 ?개</text></svg>`;
  }
  if (visual.kind === "g1-paired-sequences") {
    const top = Array.from({ length: 4 }, (_, index) => visual.topStart + index * visual.topStep);
    const bottom = Array.from({ length: 4 }, (_, index) => visual.bottomStart + index * visual.bottomStep);
    return `<div class="g1-paired-table"><span>${top.join("　")}</span><b>…</b><strong>${visual.topLast}</strong><span>${bottom.join("　")}</span><b>…</b><strong>㉮</strong></div>`;
  }
  if (visual.kind === "g1-ratio-distribution") {
    return `<div class="g1-ratio-panel"><section><b>어린이</b><span>${visual.childGroup}명</span><em>귤 1개</em></section><section><b>어른</b><span>1명</span><em>귤 ${visual.adultItems}개</em></section><strong>모두 ${visual.people}명 · 귤 ${visual.items}개</strong></div>`;
  }
  if (visual.kind === "g1-odd-even-difference") {
    return `<div class="g1-odd-even-strip"><span>1, 2, 3, 4, … ,</span><strong>㉠</strong><small>홀수 합과 짝수 합의 차: ${visual.difference}</small></div>`;
  }
  return "";
}

function cryptarithmVerticalMarkup(visual) {
  // 자리를 오른쪽으로 맞춰 세로셈처럼 세운다. 자리 수가 다르면 왼쪽을 빈칸으로 채운다.
  const addends = visual.addends || [visual.first, visual.second];
  const width = Math.max(...addends.map((row) => row.length), visual.sum.length);
  const pad = (row) => Array.from({ length: width - row.length }, () => "").concat(row);
  const line = (row, sign) => `<div class="cv-row">${sign ? `<b class="cv-sign">${sign}</b>` : `<b class="cv-sign"></b>`}${pad(row).map((cell) => `<span>${cell}</span>`).join("")}</div>`;
  return `<div class="cryptarithm-vertical" style="--cv-cols:${width}">${addends.map((row, index) => line(row, index === addends.length - 1 ? "+" : "")).join("")}<div class="cv-bar"></div>${line(visual.sum, "")}</div>`;
}

function foldNumberGridMarkup(visual) {
  const N = 4;
  const cell = 30;
  const up = visual.hDir === "up";      // 아래쪽을 위로 → 위 반쪽이 남는다
  const left = visual.vDir === "left";  // 오른쪽을 왼쪽으로 → 왼 반쪽이 남는다
  const hy = up ? 0 : 2;                // 한 번 접은 뒤 남는 반쪽의 윗줄(칸)
  const qx = left ? 0 : 2;
  const stages = [
    { draw: (x, y) => foldNumberPaperSvg({ shift: x, top: y, cell, w: N, h: N, rows: visual.grid }) + foldCreaseSvg(x, y + 2 * cell, x + N * cell, y + 2 * cell),
      arrow: { from: { x: 0.5, y: up ? 0.75 : 0.25 }, to: { x: 0.5, y: up ? 0.25 : 0.75 } } },
    { draw: (x, y) => foldNumberPaperSvg({ shift: x, top: y, cell, y0: hy, w: N, h: 2 }) + foldCreaseSvg(x + 2 * cell, y + hy * cell, x + 2 * cell, y + (hy + 2) * cell),
      arrow: { from: { x: left ? 0.75 : 0.25, y: (hy + 1) / N }, to: { x: left ? 0.25 : 0.75, y: (hy + 1) / N } } },
    { draw: (x, y) => foldNumberPaperSvg({ shift: x, top: y, cell, x0: qx, y0: hy, w: 2, h: 2 })
        + visual.cells.map(({ r, c }) => `<rect x="${x + (qx + c) * cell}" y="${y + (hy + r) * cell}" width="${cell}" height="${cell}" fill="#b03a5b"/>`).join(""),
      extra: "자르기" }
  ];
  return `<div class="fold-number-steps" data-fold-horizontal="${visual.hDir}" data-fold-vertical="${visual.vDir}">${foldNumberStrip(stages, { S: N * cell, label: "수가 쓰인 색종이를 두 번 접어 색칠한 부분을 자르기" })}</div>`;
}

// 목표 합 색칠: 수가 보이도록 뒤로 두 번 접는다 — 접은 뒤에도 남은 칸의 수가 보인다
function foldNumberInverseMarkup(visual) {
  const N = 4;
  const cell = 30;
  const S = N * cell;
  const g = visual.grid;
  const pr = visual.packetRow;
  const pc = visual.packetCol;
  const sub = (r0, c0, h, w) => Array.from({ length: h }, (_, r) => Array.from({ length: w }, (_, c) => g[r0 + r][c0 + c]));
  const hFirst = visual.firstFold === "h";
  const hLine = (x, y, y0, x0 = 0, w = N) => foldCreaseSvg(x + x0 * cell, y + y0 * cell, x + (x0 + w) * cell, y + y0 * cell);
  const vLine = (x, y, x0, y0 = 0, h = N) => foldCreaseSvg(x + x0 * cell, y + y0 * cell, x + x0 * cell, y + (y0 + h) * cell);
  // 남는 쪽: 가로 접기면 packetRow 쪽 반, 세로 접기면 packetCol 쪽 반
  const hArrow = (y0, h) => ({ from: { x: 0.5, y: (pr === 0 ? y0 + h * 0.75 : y0 + h * 0.25) / N }, to: { x: 0.5, y: (pr === 0 ? y0 + h * 0.25 : y0 + h * 0.75) / N } });
  const vArrow = (x0, w) => ({ from: { x: (pc === 0 ? x0 + w * 0.75 : x0 + w * 0.25) / N, y: 0 }, to: { x: (pc === 0 ? x0 + w * 0.25 : x0 + w * 0.75) / N, y: 0 } });
  const mid = hFirst ? { x0: 0, y0: pr, w: N, h: 2 } : { x0: pc, y0: 0, w: 2, h: N };
  const at = (arrow, y) => ({ from: { ...arrow.from, y: arrow.from.y || y }, to: { ...arrow.to, y: arrow.to.y || y } });
  const stages = [
    { draw: (x, y) => foldNumberPaperSvg({ shift: x, top: y, cell, w: N, h: N, rows: g }) + (hFirst ? hLine(x, y, 2) : vLine(x, y, 2)),
      arrow: hFirst ? hArrow(0, N) : at(vArrow(0, N), 0.5) },
    { draw: (x, y) => foldNumberPaperSvg({ shift: x, top: y, cell, ...mid, rows: sub(mid.y0, mid.x0, mid.h, mid.w) }) + (hFirst ? vLine(x, y, 2, pr, 2) : hLine(x, y, 2, pc, 2)),
      arrow: hFirst ? at(vArrow(0, N), (pr + 1) / N) : { from: { x: (pc + 1) / N, y: pr === 0 ? 0.75 : 0.25 }, to: { x: (pc + 1) / N, y: pr === 0 ? 0.25 : 0.75 } } },
    { draw: (x, y) => foldNumberPaperSvg({ shift: x, top: y, cell, x0: pc, y0: pr, w: 2, h: 2, rows: sub(pr, pc, 2, 2) }) }
  ];
  return foldNumberStrip(stages, { S, label: "목표 합이 되게 색칠하기 문제", cls: "fold-inverse-svg" });
}

function foldPunchMarkup(visual) {
  const { foldLine, foldArrow } = foldGeometryHelpers();
  const n = visual.stages.length;
  const size = n <= 3 ? 100 : 84;
  const gap = 34;
  let shift = 6;
  let parts = "";
  visual.stages.forEach((stage, index) => {
    parts += foldStageSvg(stage.polygon, { shift, top: 6, size, index, fold: stage.fold }) + foldCaptionSvg(shift + size / 2, 6 + size + 22, index, stage.fold ? "" : "펀치");
    if (stage.fold) {
      const segment = foldLine(stage.polygon, stage.fold);
      if (segment) parts += `<line x1="${(shift + segment[0].x * size).toFixed(1)}" y1="${(6 + segment[0].y * size).toFixed(1)}" x2="${(shift + segment[1].x * size).toFixed(1)}" y2="${(6 + segment[1].y * size).toFixed(1)}" stroke="#d4756c" stroke-width="1.6" stroke-dasharray="6 5"/>`;
      const arrow = foldArrow(stage.polygon, stage.fold);
      if (arrow) parts += foldArrowSvg(arrow.from, arrow.to, shift, 6, size);
    } else {
      for (const q of visual.punches) {
        const cx = shift + q.cx * size;
        const cy = 6 + q.cy * size;
        const r = q.r * size;
        if (q.type === "full") {
          parts += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#8a8a94" stroke-width="1.8"/>`;
        } else {
          // 남는 반쪽은 법선의 반대편이다 — 개수 판정 규칙(dot <= 0)과 같은 쪽.
          // 시작각 θ+π/2에서 sweep-flag 1로 그리면 θ+π(법선 반대편)를 지나 안쪽으로 부푼다.
          // 화면이 작으면 밖으로 나간 것처럼 보이지만 아니다 — 네 가장자리 208개를 좌표로
          // 재봐서 전부 종이 안임을 확인했다. 눈으로만 보고 방향을 뒤집지 말 것.
          const a0 = Math.atan2(q.ny, q.nx) + Math.PI / 2;
          const a1 = a0 + Math.PI;
          const sx = cx + r * Math.cos(a0);
          const sy = cy + r * Math.sin(a0);
          const ex = cx + r * Math.cos(a1);
          const ey = cy + r * Math.sin(a1);
          parts += `<path d="M${sx.toFixed(1)} ${sy.toFixed(1)} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)} Z" fill="#fff" stroke="#8a8a94" stroke-width="1.8"/>`;
        }
      }
    }
    shift += size + 12;
    if (index < n - 1) { parts += foldStepArrowSvg(shift, 6 + size / 2); shift += gap; }
  });
  return `<svg class="fold-punch-svg" ${foldWidthStyle(shift + 6, size)} viewBox="0 0 ${shift + 6} ${size + 16 + FOLD_CAPTION_SPACE}" role="img" aria-label="반원·원 펀치 문제">${parts}</svg>`;
}

function foldStackMarkup(visual) {
  const u = 46;
  const ox = 6;
  const oy = 6;
  let parts = "";
  for (let k = 7; k >= 0; k -= 1) {
    const p = visual.pos[visual.z[k]];
    parts += `<rect x="${ox + p.c * u}" y="${oy + p.r * u}" width="${2 * u}" height="${2 * u}" fill="#fff" stroke="#7e735f" stroke-width="2"/>`;
  }
  visual.spots.forEach((spot, index) => {
    parts += `<text x="${ox + spot.x * u}" y="${oy + spot.y * u + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="#333">${visual.order[index]}</text>`;
  });
  return `<svg class="fold-stack-svg" viewBox="0 0 ${4 * u + 12} ${4 * u + 12}" role="img" aria-label="겹친 색종이 순서 문제">${parts}</svg>`;
}

function foldUnfoldChoiceMarkup(visual) {
  const { foldLine, foldArrow, clip } = foldGeometryHelpers();
  const size = 92;
  const square = [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }];
  let x = 6;
  const top = 6;
  let parts = `<polygon points="${square.map((p) => `${(x + p.x * size).toFixed(1)},${(top + p.y * size).toFixed(1)}`).join(" ")}" fill="#f9c8c4" stroke="#e8968f" stroke-width="2"/>` + foldCaptionSvg(x + size / 2, top + size + 22, 0);
  const seg1 = foldLine(square, visual.directions[0]);
  if (seg1) parts += `<line x1="${(x + seg1[0].x * size).toFixed(1)}" y1="${(top + seg1[0].y * size).toFixed(1)}" x2="${(x + seg1[1].x * size).toFixed(1)}" y2="${(top + seg1[1].y * size).toFixed(1)}" stroke="#d4756c" stroke-width="1.6" stroke-dasharray="6 5"/>`;
  const arrow1 = foldArrow(square, visual.directions[0]);
  if (arrow1) parts += foldArrowSvg(arrow1.from, arrow1.to, x, top, size);
  x += size + 10;
  parts += foldStepArrowSvg(x, top + size / 2);
  x += 42;

  const half = clip(square, { v: (p) => 0.5 - p.x, h: (p) => 0.5 - p.y, d1: (p) => p.x - p.y, d2: (p) => 1 - p.x - p.y }[visual.directions[0]]);
  parts += `<polygon points="${half.map((p) => `${(x + p.x * size).toFixed(1)},${(top + p.y * size).toFixed(1)}`).join(" ")}" fill="#f9c8c4" stroke="#e8968f" stroke-width="2"/>` + foldCaptionSvg(x + size / 2, top + size + 22, 1, visual.directions.length === 1 ? "자르기" : "");
  // 한 번 접기(1권 2단원 1차시): 둘째 접기 없이 반쪽에 자를 곳만 칠한다
  if (visual.directions.length === 1) {
    parts += `<polygon points="${visual.cut.map((p) => `${(x + p.x * size).toFixed(1)},${(top + p.y * size).toFixed(1)}`).join(" ")}" fill="#b03a5b"/>`;
    return foldUnfoldChoiceFinish(visual, parts, x, size, square);
  }
  const seg2 = foldLine(half, visual.directions[1]);
  if (seg2) parts += `<line x1="${(x + seg2[0].x * size).toFixed(1)}" y1="${(top + seg2[0].y * size).toFixed(1)}" x2="${(x + seg2[1].x * size).toFixed(1)}" y2="${(top + seg2[1].y * size).toFixed(1)}" stroke="#d4756c" stroke-width="1.6" stroke-dasharray="6 5"/>`;
  const arrow2 = foldArrow(half, visual.directions[1]);
  if (arrow2) parts += foldArrowSvg(arrow2.from, arrow2.to, x, top, size);
  x += size + 10;
  parts += foldStepArrowSvg(x, top + size / 2);
  x += 42;

  const quad = clip(half, { v: (p) => 0.5 - p.x, h: (p) => 0.5 - p.y, d1: (p) => p.x - p.y, d2: (p) => 1 - p.x - p.y }[visual.directions[1]]);
  parts += `<polygon points="${quad.map((p) => `${(x + p.x * size).toFixed(1)},${(top + p.y * size).toFixed(1)}`).join(" ")}" fill="#f9c8c4" stroke="#e8968f" stroke-width="2"/>` + foldCaptionSvg(x + size / 2, top + size + 22, 2, "자르기");
  parts += `<polygon points="${visual.cut.map((p) => `${(x + p.x * size).toFixed(1)},${(top + p.y * size).toFixed(1)}`).join(" ")}" fill="#b03a5b"/>`;

  return foldUnfoldChoiceFinish(visual, parts, x, size, square);
}
function foldUnfoldChoiceFinish(visual, parts, x, size, square) {
  const stageSvg = `<svg class="fold-unfold-stage-svg" ${foldWidthStyle(x + size + 10, size)} viewBox="0 0 ${x + size + 10} ${size + 16 + FOLD_CAPTION_SPACE}" role="img" aria-label="색종이 접기 단계">${parts}</svg>`;
  // 보기의 접은 선: 접은 방향만(한 번 접기면 한 줄)
  const lines = new Set(visual.directions);
  const optionSvg = visual.options.map((opt, index) => {
    let optParts = `<polygon points="${square.map((p) => `${(6 + p.x * size).toFixed(1)},${(6 + p.y * size).toFixed(1)}`).join(" ")}" fill="#f9c8c4" stroke="#e8968f" stroke-width="2"/>`;
    if (lines.has("v") || lines.size > 1) optParts += `<line x1="${6 + size / 2}" y1="6" x2="${6 + size / 2}" y2="${6 + size}" stroke="#d4756c" stroke-width="1.4" stroke-dasharray="5 4"/>`;
    if (lines.has("h") || lines.size > 1) optParts += `<line x1="6" y1="${6 + size / 2}" x2="${6 + size}" y2="${6 + size / 2}" stroke="#d4756c" stroke-width="1.4" stroke-dasharray="5 4"/>`;
    for (const poly of opt.polygons) {
      optParts += `<polygon points="${poly.map((p) => `${(6 + p.x * size).toFixed(1)},${(6 + p.y * size).toFixed(1)}`).join(" ")}" fill="#fff"/>`;
    }
    return `<div class="fold-unfold-option"><svg viewBox="0 0 ${size + 12} ${size + 12}" role="img" aria-label="보기 ${"①②③④"[index]}">${optParts}</svg><b>${"①②③④"[index]}</b></div>`;
  }).join("");

  // print-draw: 학생 인쇄 교재에서는 보기 대신 접은 선만 있는 빈 색종이에 펼친 모양을 그린다(styles.css)
  const blank = `<svg viewBox="0 0 ${size + 12} ${size + 12}" role="img" aria-label="펼친 모양을 그릴 빈 색종이"><polygon points="${square.map((p) => `${(6 + p.x * size).toFixed(1)},${(6 + p.y * size).toFixed(1)}`).join(" ")}" fill="#fff" stroke="#e8968f" stroke-width="2"/>${lines.has("v") || lines.size > 1 ? `<line x1="${6 + size / 2}" y1="6" x2="${6 + size / 2}" y2="${6 + size}" stroke="#d4756c" stroke-width="1.2" stroke-dasharray="5 4"/>` : ""}${lines.has("h") || lines.size > 1 ? `<line x1="6" y1="${6 + size / 2}" x2="${6 + size}" y2="${6 + size / 2}" stroke="#d4756c" stroke-width="1.2" stroke-dasharray="5 4"/>` : ""}</svg>`;
  return `<div class="fold-unfold-choice-work">${stageSvg}<div class="fold-unfold-options">${optionSvg}</div><div class="print-draw fold-draw-answer">${blank}<b>펼친 모양</b></div></div>`;
}

function foldCutUnfoldDrawMarkup(visual) {
  const { foldLine, foldArrow } = foldGeometryHelpers();
  const size = 92;
  const top = 7;
  const polygonPoints = (polygon, shift) => polygon.map((point) => `${(shift + point.x * size).toFixed(1)},${(top + point.y * size).toFixed(1)}`).join(" ");
  if (visual.reveal) {
    let answer = `<rect x="7" y="${top}" width="${size}" height="${size}" fill="#f9c8c4" stroke="#e8968f" stroke-width="2"/>`;
    for (let line = 1; line < 4; line += 1) {
      answer += `<line x1="${7 + line * size / 4}" y1="${top}" x2="${7 + line * size / 4}" y2="${top + size}" stroke="#d6a09a" stroke-width="1" stroke-dasharray="4 3"/>`;
      answer += `<line x1="7" y1="${top + line * size / 4}" x2="${7 + size}" y2="${top + line * size / 4}" stroke="#d6a09a" stroke-width="1" stroke-dasharray="4 3"/>`;
    }
    for (const cut of visual.unfoldedCuts) answer += `<polygon points="${polygonPoints(cut, 7)}" fill="#fff" stroke="#b03a5b" stroke-width="1.4"/>`;
    return `<svg class="fold-cut-draw-svg" viewBox="0 0 ${size + 14} ${size + 14}" role="img" aria-label="색종이를 펼친 정답 그림">${answer}</svg>`;
  }

  let shift = 7;
  let parts = "";
  visual.stages.forEach((stage, index) => {
    parts += foldStageSvg(stage.polygon, { shift, top, size, index, fold: stage.fold }) + foldCaptionSvg(shift + size / 2, top + size + 22, index, stage.fold ? "" : "자르기");
    if (stage.fold) {
      const segment = foldLine(stage.polygon, stage.fold);
      if (segment) parts += `<line x1="${(shift + segment[0].x * size).toFixed(1)}" y1="${(top + segment[0].y * size).toFixed(1)}" x2="${(shift + segment[1].x * size).toFixed(1)}" y2="${(top + segment[1].y * size).toFixed(1)}" stroke="#d4756c" stroke-width="1.6" stroke-dasharray="6 5"/>`;
      const arrow = foldArrow(stage.polygon, stage.fold);
      if (arrow) parts += foldArrowSvg(arrow.from, arrow.to, shift, top, size);
    } else {
      parts += `<polygon points="${polygonPoints(visual.cut, shift)}" fill="#b03a5b"/>`;
    }
    if (index < visual.stages.length - 1) {
      shift += size + 10;
      parts += foldStepArrowSvg(shift, top + size / 2);
      shift += 42;
    }
  });
  shift += size + 10;
  parts += foldStepArrowSvg(shift, top + size / 2);
  shift += 42;
  parts += `<rect x="${shift}" y="${top}" width="${size}" height="${size}" fill="#fff" stroke="#a99f8d" stroke-width="2"/>` + `<text x="${(shift + size / 2).toFixed(1)}" y="${(top + size + 22).toFixed(1)}" font-size="13" font-weight="800" text-anchor="middle" fill="#7a4a44" font-family="'Noto Sans KR',sans-serif">펼친 모양 그리기</text>`;
  for (let line = 1; line < 4; line += 1) {
    parts += `<line x1="${shift + line * size / 4}" y1="${top}" x2="${shift + line * size / 4}" y2="${top + size}" stroke="#f9d978" stroke-width="1" stroke-dasharray="4 3"/>`;
    parts += `<line x1="${shift}" y1="${top + line * size / 4}" x2="${shift + size}" y2="${top + line * size / 4}" stroke="#f9d978" stroke-width="1" stroke-dasharray="4 3"/>`;
  }
  return `<svg class="fold-cut-draw-svg" ${foldWidthStyle(shift + size + 8, size)} viewBox="0 0 ${shift + size + 8} ${size + 14 + FOLD_CAPTION_SPACE}" role="img" aria-label="색종이를 접어 자른 뒤 펼친 모양 그리기">${parts}</svg>`;
}


// ── main 갈래에서 이식한 파이널 2·3회 시각자료 (2026-08-18) ──────────────

function magicSquareMarkup(visual) {
  const cards = visual.cards.map((value) => `<span>${value}</span>`).join("");
  const grid = visual.shown.flat()
    .map((value) => (value === null ? `<span class="ms-blank"></span>` : `<span>${value}</span>`)).join("");
  return `<div class="magic-square-work"><div class="number-balls">${cards}</div><div class="magic-square-grid">${grid}</div></div>`;
}

function sumGridMarkup(visual) {
  const columns = visual.cells[0].length;
  const cell = (item) => {
    if (item === null) return `<span class="sg-void"></span>`;
    if (item.t === "num") return `<span>${item.v}</span>`;
    if (item.t === "shape") return `<span class="sg-shape">${item.s}</span>`;
    return `<span class="sg-blank"></span>`;
  };
  const sum = (value) => (value === null || value === undefined
    ? `<b class="sg-void"></b>`
    : `<b>${value}</b>`);
  const rows = visual.cells.map((row, index) => (
    row.map(cell).join("") + sum(visual.rowSums[index])
  )).join("");
  const footer = visual.colSums.map(sum).join("") + `<b class="sg-void"></b>`;
  const cards = visual.cards
    ? `<div class="number-balls">${visual.cards.map((value) => `<span>${value}</span>`).join("")}</div>`
    : "";
  return `<div class="sum-grid-work">${cards}<div class="sum-grid" style="--sg-cols:${columns + 1}">${rows}${footer}</div></div>`;
}

// 파이널 2회 16번 전용. 합을 표 바깥에 숫자로 적는 sum-grid와 달리, 원본은 합을 삼각형
// 안에 적고 삼각형이 자기가 가리키는 쪽 칸들을 뜻한다 — 위 삼각형은 그 아래 세로줄,
// 오른쪽 삼각형은 그 왼쪽 가로줄. 왼쪽 위처럼 칸이 비는 자리가 있으면 세로줄 삼각형은
// 그 줄에서 실제로 가장 위에 있는 칸 위에 앉는다(원본 그림이 그렇다).
function triangleSumGridMarkup(visual) {
  const S = 46;          // 칸 한 변
  const TH = 28;         // 위 삼각형 높이
  const TW = 30;         // 오른쪽 삼각형 너비
  const rowCount = visual.cells.length;
  const colCount = visual.cells[0].length;
  const X0 = 2;
  const Y0 = TH + 2;
  const width = X0 + colCount * S + TW + 4;
  const height = Y0 + rowCount * S + 4;
  const has = (r, c) => visual.cells[r] && visual.cells[r][c] !== null && visual.cells[r][c] !== undefined;

  let parts = "";
  for (let r = 0; r < rowCount; r += 1) {
    for (let c = 0; c < colCount; c += 1) {
      if (!has(r, c)) continue;
      const item = visual.cells[r][c];
      const x = X0 + c * S;
      const y = Y0 + r * S;
      parts += `<rect x="${x}" y="${y}" width="${S}" height="${S}" class="tsg-cell"/>`;
      if (item && item.t === "num") parts += `<text x="${x + S / 2}" y="${y + S / 2}" class="tsg-num">${item.v}</text>`;
    }
  }
  visual.colSums.forEach((value, c) => {
    if (value === null || value === undefined) return;
    let top = -1;
    for (let r = 0; r < rowCount; r += 1) if (has(r, c)) { top = r; break; }
    if (top < 0) return;
    const x = X0 + c * S;
    const y = Y0 + top * S;
    parts += `<polygon points="${x},${y} ${x + S},${y} ${x + S / 2},${y - TH}" class="tsg-tri"/>` +
      `<text x="${x + S / 2}" y="${y - TH * 0.32}" class="tsg-sum">${value}</text>`;
  });
  visual.rowSums.forEach((value, r) => {
    if (value === null || value === undefined) return;
    let last = -1;
    for (let c = 0; c < colCount; c += 1) if (has(r, c)) last = c;
    if (last < 0) return;
    const x = X0 + (last + 1) * S;
    const y = Y0 + r * S;
    parts += `<polygon points="${x},${y} ${x},${y + S} ${x + TW},${y + S / 2}" class="tsg-tri"/>` +
      `<text x="${x + TW * 0.34}" y="${y + S / 2}" class="tsg-sum">${value}</text>`;
  });

  return `<div class="triangle-sum-grid"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="삼각형 합 채우기">${parts}</svg></div>`;
}

function checkerSquareGrowthMarkup(visual) {
  const stage = (side) => {
    const cells = [];
    for (let r = 0; r < side; r += 1) {
      for (let c = 0; c < side; c += 1) cells.push(`<b class="${(r + c) % 2 === 0 ? "white" : "black"}"></b>`);
    }
    return `<div><i style="--side:${side}">${cells.join("")}</i><span>${side - 2}번째</span></div>`;
  };
  return `<div class="checker-growth">${visual.shown.map(stage).join("")}<strong>…</strong><em>${visual.target}번째</em></div>`;
}

function stoneTriangleRowsMarkup(visual) {
  const rows = Array.from({ length: visual.shown }, (_, index) => {
    const count = index + 1;
    const color = count % 2 === 1 ? "black" : "white";
    return `<div>${Array.from({ length: count }, () => `<b class="${color}"></b>`).join("")}<span>${count}번째 줄</span></div>`;
  });
  return `<div class="stone-triangle-rows">${rows.join("")}<strong>⋮</strong></div>`;
}

function statementListMarkup(visual) {
  return `<ul class="statement-list">${visual.items.map((text) => `<li>${text}</li>`).join("")}</ul>`;
}

function balanceOrderChainMarkup(visual) {
  // 막대가 기울면 접시도 함께 내려간다. 접시는 평평한 판 + 줄 둘(곡선 접시 ✕), 땅 선·접시 밑줄은 그리지 않는다.
  const W = 180, H = 128, cx = 90, cy = 36, half = 62, tilt = 10 * Math.PI / 180;
  const scale = (row) => {
    const dir = row.heavier === "left" ? 1 : -1;
    const dx = half * Math.cos(tilt), dy = half * Math.sin(tilt) * dir;
    const ends = [{ x: cx - dx, y: cy + dy, load: row.left }, { x: cx + dx, y: cy - dy, load: row.right }];
    const pan = (end) => {
      const py = end.y + 38;
      return `<line x1="${end.x}" y1="${end.y}" x2="${end.x - 22}" y2="${py}"/><line x1="${end.x}" y1="${end.y}" x2="${end.x + 22}" y2="${py}"/>` +
        `<line x1="${end.x - 26}" y1="${py}" x2="${end.x + 26}" y2="${py}" stroke-width="3.5"/>` +
        `<text x="${end.x}" y="${py - 5}" text-anchor="middle" font-size="25" font-weight="900" stroke="none" fill="#54493a">${end.load}</text>`;
    };
    return `<svg class="balance-compare-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${row.heavier === "left" ? row.left : row.right} 쪽으로 기운 양팔저울" stroke="#837763" stroke-width="2" stroke-linecap="round">` +
      `<polygon points="${cx},${cy} ${cx - 15},${H - 6} ${cx + 15},${H - 6}" fill="#f9d66e" stroke="#c9a640" stroke-width="1.5"/>` +
      `<line x1="${ends[0].x}" y1="${ends[0].y}" x2="${ends[1].x}" y2="${ends[1].y}" stroke-width="3.5"/>` +
      `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#837763" stroke="none"/>` +
      ends.map(pan).join("") + `</svg>`;
  };
  return `<div class="balance-order-work">${visual.relations.map(scale).join("")}</div>`;
}

const DIAGNOSTIC_ANIMAL_ASSETS = {
  토끼: "animal-rabbit.png", 거북: "animal-turtle.png", 다람쥐: "animal-squirrel.png",
  여우: "animal-fox.png", 사슴: "animal-deer.png", 오리: "animal-duck.png"
};

function diagnosticAnimalBalanceOrderMarkup(visual) {
  const load = (name) => `<div class="animal-balance-load"><img src="../mock/assets/${DIAGNOSTIC_ANIMAL_ASSETS[name]}" alt="${name}" /><strong>${name}</strong></div>`;
  const scale = (row, index) => `<figure class="animal-balance ${row.heavier}">${load(row.left)}<span class="animal-balance-beam"></span><span class="animal-balance-pivot"></span>${load(row.right)}<figcaption>[저울 ${index + 1}]</figcaption></figure>`;
  return `<div class="animal-balance-order-work">${visual.relations.map(scale).join("")}</div>`;
}

function triangleEdgeSumMarkup(visual) {
  // 꼭짓점 3 + 변 가운데 3. 자리 번호는 생성기와 같다(0·1·2 꼭짓점, 3·4·5 변 가운데).
  const W = 300, H = 260, r = 21;
  const P = [
    { x: W / 2, y: 26 },          // 0 위 꼭짓점
    { x: 34, y: H - 26 },         // 1 왼쪽 아래
    { x: W - 34, y: H - 26 },     // 2 오른쪽 아래
  ];
  P[3] = { x: (P[0].x + P[1].x) / 2, y: (P[0].y + P[1].y) / 2 };
  P[4] = { x: (P[1].x + P[2].x) / 2, y: (P[1].y + P[2].y) / 2 };
  P[5] = { x: (P[2].x + P[0].x) / 2, y: (P[2].y + P[0].y) / 2 };
  const givenMap = new Map((visual.given || []).map((g) => [g.slot, g.value]));
  const edges = [[0, 1], [1, 2], [2, 0]].map(([a, b]) =>
    `<line x1="${P[a].x}" y1="${P[a].y}" x2="${P[b].x}" y2="${P[b].y}" />`).join("");
  const slots = P.map((p, i) => {
    const v = givenMap.get(i);
    return `<circle cx="${p.x}" cy="${p.y}" r="${r}" class="${v == null ? "tes-blank" : "tes-given"}" />` +
      (v == null ? "" : `<text x="${p.x}" y="${p.y + 6}" text-anchor="middle">${v}</text>`);
  }).join("");
  const cards = `<div class="tes-cards">${visual.numbers.map((n) => `<span>${n}</span>`).join("")}</div>`;
  return `<div class="triangle-edge-sum">${cards}<svg class="tes-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="삼각형 여섯 자리에 수 놓기">${edges}${slots}</svg></div>`;
}


// ── main 갈래에서 이식: 파이널 2·3회 시각자료 (2026-08-18) ──────────────

function symbolChainMarkup(visual) {
  const symbols = { square: "□", circle: "○", doubleCircle: "◎", heart: "♥", club: "♣", diamond: "◆", star: "★", triangle: "▲" };
  const token = (value) => symbols[value]
    ? `<span class="chain-symbol ${value}">${symbols[value]}</span>`
    : `<span class="chain-token">${value}</span>`;
  const givens = Object.entries(visual.given).map(([key, value]) => `${token(key)}<b>=</b><strong>${value}</strong>`).join("");
  return `<div class="symbol-chain"><div class="symbol-chain-given">${givens}</div><div class="symbol-chain-board">${visual.rows.map((row) => `<p>${row.map(token).join("")}</p>`).join("")}</div></div>`;
}

function alignedRodLengthsMarkup(visual) {
  const rows = visual.rows.map((row) => `<div class="aligned-rod-row">${row.map((part) => `<span style="--rod-part:${part.length}" title="막대 ${part.label}">${part.label}</span>`).join("")}</div>`).join("");
  return `<div class="aligned-rods"><div class="aligned-rod-board">${rows}</div><p><b>${visual.knownLabel}</b> 막대 = ${visual.knownLength}cm${visual.showTotal ? ` · 전체 ${visual.total}cm` : ""}</p></div>`;
}

function twoFunctionMachinesMarkup(visual) {
  const examples = (items, shape) => `<div class="function-example-list">${items.map(({ input, output }) => `<p><span class="function-shape ${shape}">${input}</span><b>→</b><strong>${output}</strong></p>`).join("")}</div>`;
  return `<div class="two-function-machines"><section><header>동그라미 규칙</header>${examples(visual.firstExamples, "circle")}${visual.firstHint ? `<small>${visual.firstHint}</small>` : ""}</section><section><header>네모 규칙</header>${examples(visual.secondExamples, "square")}${visual.secondHint ? `<small>${visual.secondHint}</small>` : ""}</section><div class="function-target"><span class="function-shape circle">${visual.targetInput}</span><b>→</b><span class="function-shape square blank">?</span><b>→</b><span class="function-result blank">?</span></div></div>`;
}

function unusedCardEquationsMarkup(visual) {
  const cards = `<div class="number-cards compact">${visual.cards.map((value) => `<span class="number-card">${value}</span>`).join("")}</div>`;
  const equations = `<div class="unused-card-equations">${visual.targets.map((target) => `<p><i></i><b>+</b><i></i><b>=</b><strong>${target}</strong></p>`).join("")}</div>`;
  return `<div class="unused-card-work">${cards}${equations}</div>`;
}

function recorderMatchstickLengthMarkup(visual) {
  const segment = (item) => item.kind === "match"
    ? `<i class="measure-match" style="--measure-span:${item.units}" aria-label="성냥개비"></i>`
    : `<i class="measure-pencil" style="--measure-span:${item.units}" aria-label="연필"></i>`;
  const rows = visual.rows.map((row) => `<div class="measure-row" style="--measure-columns:${visual.totalUnits}">${row.map(segment).join("")}</div>`).join("");
  return `<div class="recorder-measure"><div class="recorder-shape" aria-label="리코더"><i></i><span></span></div>${rows}</div>`;
}

const transformOperationLabels = {
  "flip-lr": ["↔", "오른쪽으로 뒤집기"],
  "flip-tb": ["↕", "아래로 뒤집기"],
  "rotate-cw": ["↻", "오른쪽으로 1/4바퀴"],
  "rotate-ccw": ["↺", "왼쪽으로 1/4바퀴"]
};

function shapeTransformGridSvg(grid, blank = false) {
  const cells = Array.from({ length: 4 }, (_, index) => {
    const row = Math.floor(index / 2);
    const column = index % 2;
    const x = 8 + column * 72;
    const y = 8 + row * 72;
    if (blank) return `<rect x="${x}" y="${y}" width="72" height="72"/>`;
    const cell = grid[index];
    const cx = x + 36;
    const cy = y + 36;
    const shape = matrixShapeSvg(cell.shape, cx, cy, 31, cell.shape === "circle" ? "#f8e8e6" : "#fff", "#665d4d", 2.5);
    return `<rect x="${x}" y="${y}" width="72" height="72"/><g transform="rotate(${(cell.direction || 0) * 90} ${cx} ${cy})">${shape}</g>`;
  }).join("");
  return `<svg class="shape-transform-grid" viewBox="0 0 160 160" role="img" aria-label="네 칸 도형 배치"><g>${cells}</g></svg>`;
}

function shapeTransformGridMarkup(visual) {
  if (visual.answerOnly) return `<div class="shape-transform-answer">${shapeTransformGridSvg(visual.final)}</div>`;
  const operations = visual.operations.map((operation) => {
    const [symbol, label] = transformOperationLabels[operation];
    return `<div class="shape-transform-operation"><b>${symbol}</b><span>${label}</span></div>`;
  }).join("");
  return `<div class="shape-transform-work">${shapeTransformGridSvg(visual.start)}<div class="shape-transform-operations">${operations}</div><b class="shape-transform-arrow">→</b>${shapeTransformGridSvg(null, true)}</div>`;
}

function cubeAddToMatchMarkup(visual) {
  const renderer = globalThis.GW_RENDER;
  if (!renderer?.renderIso) return "";
  const actual = renderer.renderIso(visual.map, visual.width, visual.depth, { u: 22 });
  const full = renderer.renderIso(visual.fullMap, visual.width, visual.depth, { u: 22 });
  return `<div class="cube-add-match"><figure><div>${actual}</div><figcaption>현재 모양</figcaption></figure><b>→</b><figure><div>${full}</div><figcaption>완성 모양</figcaption></figure></div>`;
}

function overlappingRunSequenceMarkup(visual) {
  return `<div class="overlapping-run-sequence">${visual.items.map((value) => value === null ? "<i>?</i>" : `<span>${value}</span>`).join("<b>,</b>")}<strong>…</strong></div>`;
}

function alternatingPeopleMarkup(visual) {
  return `<div class="alternating-people" aria-label="남학생과 여학생이 번갈아 선 모습">${visual.line.map((kind) => `<i class="${kind}"><b>${kind === "boy" ? "남" : "여"}</b></i>`).join("")}</div>`;
}

function matrixShapeSvg(shape, cx, cy, size, fill = "none", stroke = "#746a58", width = 2) {
  if (shape === "circle") return `<circle cx="${cx}" cy="${cy}" r="${size / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  if (shape === "square") return `<rect x="${cx - size / 2}" y="${cy - size / 2}" width="${size}" height="${size}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  if (shape === "diamond") return `<polygon points="${cx},${cy - size * 0.62} ${cx + size * 0.62},${cy} ${cx},${cy + size * 0.62} ${cx - size * 0.62},${cy}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const top = cy - size * 0.58;
  const bottom = cy + size * 0.46;
  return `<polygon points="${cx},${top} ${cx - size * 0.58},${bottom} ${cx + size * 0.58},${bottom}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
}

function shapeMatrixThreeMarkup(visual) {
  const cellSize = 76;
  const figures = visual.cells.map((cell) => {
    const cx = cell.column * cellSize + cellSize / 2;
    const cy = cell.row * cellSize + cellSize / 2;
    if (cell.missing && !cell.hintOuter) return "";
    if (cell.missing) return `${matrixShapeSvg(cell.outer, cx, cy, 47, "none", "#d1c5ae", 2)}<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="19" font-weight="800" fill="#a99f8e">?</text>`;
    const fill = cell.fill === "gray" ? "#b8bdc1" : cell.fill === "hatch" ? "url(#matrix-hatch)" : "#fff";
    return `${matrixShapeSvg(cell.outer, cx, cy, 48, "#fff")}${matrixShapeSvg(cell.inner, cx, cy, 30, fill)}`;
  }).join("");
  const lines = Array.from({ length: 4 }, (_, index) => `<line x1="${index * cellSize}" y1="0" x2="${index * cellSize}" y2="${cellSize * 3}"/><line x1="0" y1="${index * cellSize}" x2="${cellSize * 3}" y2="${index * cellSize}"/>`).join("");
  return `<svg class="shape-matrix-three" viewBox="0 0 ${cellSize * 3} ${cellSize * 3}" role="img" aria-label="도형 규칙 3 곱하기 3 표"><defs><pattern id="matrix-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#71818a" stroke-width="2"/></pattern></defs><g class="matrix-grid">${lines}</g>${figures}</svg>`;
}

function triangleCycleSvg(position = null) {
  const points = {
    top: "50,5 27.5,45 72.5,45",
    "bottom-left": "5,85 27.5,45 50,85",
    "bottom-right": "95,85 72.5,45 50,85",
    center: "27.5,45 72.5,45 50,85"
  };
  const fill = position ? `<polygon points="${points[position]}" fill="#fadc82"/>` : "";
  return `<svg viewBox="0 0 100 90" role="img" aria-label="${position ? "한 칸이 칠해진" : "빈"} 삼각형">${fill}<path d="M50 5L5 85H95Z M27.5 45H72.5 M27.5 45L50 85 M72.5 45L50 85" fill="none" stroke="#e3b250" stroke-width="2"/></svg>`;
}

function trianglePositionCycleMarkup(visual) {
  const shown = visual.sequence.map((position, index) => `<figure>${triangleCycleSvg(position)}<figcaption>${index + 1}번째</figcaption></figure>`).join("");
  return `<div class="triangle-cycle">${shown}<b aria-hidden="true">…</b><figure class="target">${triangleCycleSvg()}<figcaption>${visual.target}번째</figcaption></figure></div>`;
}

function overlapBondsMarkup(visual) {
  const count = visual.shownParts.length;
  const width = count * 78;
  const partX = (index) => 39 + index * 78;
  const bonds = visual.totals.map((total, index) => {
    const x = (partX(index) + partX(index + 1)) / 2;
    return `<path d="M${x} 34V52 M${x} 62L${partX(index)} 88 M${x} 62L${partX(index + 1)} 88"/><rect class="total" x="${x - 16}" y="4" width="32" height="30"/><text x="${x}" y="24">${total}</text><rect class="junction" x="${x - 12}" y="50" width="24" height="24"/>`;
  }).join("");
  const parts = visual.shownParts.map((value, index) => {
    const label = value === "star" ? "☆" : value === "blank" ? "?" : value;
    const shared = visual.highlightShared && index === 1 ? " shared" : "";
    return `<rect class="part${shared}" x="${partX(index) - 16}" y="87" width="32" height="30"/><text x="${partX(index)}" y="108">${label}</text>`;
  }).join("");
  return `<svg class="overlap-bonds" viewBox="0 0 ${width} 124" role="img" aria-label="서로 이어진 가르기 모으기">${bonds}${parts}</svg>`;
}


function geometryWorksheetAnswerMarkup(visual) {
  const renderer = globalThis.GW_RENDER;
  const problem = visual.problem;
  if (!renderer || !problem) return "";
  const answer = problem.answer || {};
  const figure = (label, svg) => `<figure><figcaption>${label}</figcaption>${svg}</figure>`;
  if (problem.type === "TC") {
    return `<div class="geometry-answer-row">${figure("앞", renderer.renderMiniFilled(answer.front))}${figure("오른쪽 옆", renderer.renderMiniFilled(answer.side))}</div>`;
  }
  if (problem.type === "VC") {
    return figure("위에서 본 모양에 쓴 수", renderer.renderSolveTable(
      problem.figures.footprint,
      problem.figures.width,
      problem.figures.depth,
      { numbers: answer.numbers, colMax: answer.colMax, rowMax: answer.rowMax }
    ));
  }
  if (problem.type === "VM") {
    const maximum = figure("가장 많이 놓은 경우", renderer.renderSolveTable(
      problem.figures.footprint,
      problem.figures.width,
      problem.figures.depth,
      { numbers: answer.numbers, colMax: answer.colMax, rowMax: answer.rowMax }
    ));
    const minimum = figure("가장 적게 놓은 경우", renderer.renderSolveTable(
      problem.figures.footprint,
      problem.figures.width,
      problem.figures.depth,
      { numbers: answer.minNumbers, colMax: answer.colMax, rowMax: answer.rowMax }
    ));
    return `<div class="geometry-answer-row geometry-answer-minmax">${maximum}${minimum}</div>`;
  }
  if (problem.type === "VP") return figure(answer.hiddenLabel, renderer.renderMiniFilled(answer.hidden, 18));
  if (problem.type === "HL") return renderer.renderHoleLayers(problem);
  return "";
}

function cellShapeMarkup(visual) {
  const unit = 30;
  const minR = Math.min(...visual.cells.map((cell) => cell[0]));
  const minC = Math.min(...visual.cells.map((cell) => cell[1]));
  const maxR = Math.max(...visual.cells.map((cell) => cell[0]));
  const maxC = Math.max(...visual.cells.map((cell) => cell[1]));
  const width = unit * (maxC - minC + 1) + 2;
  const height = unit * (maxR - minR + 1) + 2;
  const squares = visual.cells.map(([r, c]) => `<rect x="${1 + unit * (c - minC)}" y="${1 + unit * (r - minR)}" width="${unit}" height="${unit}" />`).join("");
  return `<svg class="cell-shape-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="칸을 붙여 만든 도형">${squares}</svg>`;
}

function repeatShapeAnswerMarkup(visual) {
  const symbols = { "동그라미": "○", "세모": "△", "네모": "□", "마름모": "◇", "별": "☆" };
  return `<div class="repeat-shape-answer" role="img" aria-label="정답 ${visual.item}">${symbols[visual.item] || "○"}</div>`;
}

function heightExtremesMarkup(visual) {
  return `<div class="height-extremes-work"><div class="height-name-row">${visual.names.map((name) => `<span>${name}</span>`).join("")}</div><ul>${visual.clues.map((clue) => `<li>${clue}</li>`).join("")}</ul></div>`;
}

function diagnosticPartWholeBarMarkup(visual) {
  const parts = visual.parts.map((value, index) => `<span style="--part-width:${visual.widths[index]}"><b>${value === null ? "?" : value}</b></span>`).join("");
  return `<div class="diagnostic-part-whole"><div class="whole"><small>전체</small><b>${visual.total}</b></div><div class="parts">${parts}</div></div>`;
}

function diagnosticNumberDiscMarkup(disc, label) {
  const positions = [[55, 55], [115, 55], [55, 112], [115, 112]];
  const values = disc.outer.map((value, index) => `<text class="${disc.blankIndex === index ? "blank" : ""}" x="${positions[index][0]}" y="${positions[index][1]}">${disc.blankIndex === index ? "?" : value}</text>`).join("");
  return `<div class="diagnostic-disc"><svg viewBox="0 0 170 165" role="img" aria-label="바깥 네 수와 가운데 수의 관계 원판"><circle class="outer" cx="85" cy="82" r="66"/><circle class="inner" cx="85" cy="82" r="28"/><path d="M85 16V54M85 110V148M19 82H57M113 82H151"/>${values}<text class="center" x="85" y="89">${disc.center}</text></svg><b>${label}</b></div>`;
}

function diagnosticNumberRelationMarkup(visual) {
  const examples = visual.examples.map((disc, index) => diagnosticNumberDiscMarkup(disc, visual.examples.length === 1 ? "보기" : `보기 ${index + 1}`)).join("");
  const targets = visual.targets.map((disc, index) => diagnosticNumberDiscMarkup(disc, visual.targets.length === 1 ? "문제" : `문제 ${index + 1}`)).join("");
  return `<div class="diagnostic-number-relation"><div>${examples}${targets}</div>${visual.showHint ? "<p>힌트: 바깥 네 수를 모두 더해 보세요.</p>" : ""}</div>`;
}

function cubeDifferentShapeMarkup(visual) {
  const labels = ["①", "②", "③", "④", "⑤", "⑥"];
  return `<div class="cube-different-shape-work">${visual.options.map((coords, index) => `<figure>${globalThis.GW_RENDER?.renderIsoCoords(coords, { u: 24 }) || ""}<figcaption>${labels[index]}</figcaption></figure>`).join("")}</div>`;
}

function maskedAdditionNumberMarkup(value, hiddenIndexes = []) {
  const hidden = new Set(hiddenIndexes);
  return [...String(value)].map((digit, index) => hidden.has(index)
    ? '<i class="masked-digit" aria-label="가려진 숫자"></i>'
    : `<b>${digit}</b>`).join("");
}

function maskedVerticalAdditionsMarkup(visual) {
  const labels = ["①", "②", "③"];
  return `<div class="masked-vertical-additions-work">${visual.equations.map((equation, index) => `<figure><figcaption>${labels[index]}</figcaption><div class="masked-vertical-equation"><div class="top"><span></span><p>${maskedAdditionNumberMarkup(equation.top, equation.hidden.top)}</p></div><div class="bottom"><span>+</span><p>${maskedAdditionNumberMarkup(equation.bottom, equation.hidden.bottom)}</p></div><hr><div class="result"><span></span><p>${maskedAdditionNumberMarkup(equation.result, equation.hidden.result)}</p></div></div></figure>`).join("")}</div>`;
}

function givenShapeExpressionMarkup(visual) {
  const values = visual.entries.map((entry) => `<span><i>${entry.symbol}</i><b>=</b><strong>${entry.value}</strong></span>`).join("");
  const expression = visual.terms.map((term, index) => `${index ? `<b>${term.operator}</b>` : ""}<i>${term.symbol}</i>`).join("");
  return `<div class="given-shape-expression-work"><div class="given-shape-values">${values}</div><div class="given-shape-calculation">${expression}<b>=</b><em>?</em></div></div>`;
}

function pairedGrowingSequencesMarkup(visual) {
  const labels = ["①", "②"];
  return `<div class="paired-growing-sequences-work">${visual.rows.map((row, rowIndex) => `<div><b>${labels[rowIndex]}</b><p style="--sequence-count:${row.items.length}">${row.items.map((value) => `<span class="${value === null ? "blank" : ""}">${value === null ? "" : value}</span>`).join("")}</p></div>`).join("")}</div>`;
}

function triangleFanCountMarkup(visual) {
  const apexX = 180;
  const apexY = 22;
  const baseY = 205;
  const baseHalf = 145;
  const rays = Array.from({ length: visual.rayCount }, (_, index) => {
    const x = apexX - baseHalf + (baseHalf * 2 * index) / (visual.rayCount - 1);
    return `<line x1="${apexX}" y1="${apexY}" x2="${x}" y2="${baseY}"/>`;
  }).join("");
  const horizontals = visual.horizontalFractions.map((fraction) => {
    const y = apexY + (baseY - apexY) * fraction;
    const halfWidth = baseHalf * fraction;
    return `<line x1="${apexX - halfWidth}" y1="${y}" x2="${apexX + halfWidth}" y2="${y}"/>`;
  }).join("");
  return `<svg class="triangle-fan-count" viewBox="0 0 360 230" role="img" aria-label="꼭짓점에서 여러 선과 가로선으로 나뉜 삼각형"><g>${rays}${horizontals}<line x1="${apexX - baseHalf}" y1="${baseY}" x2="${apexX + baseHalf}" y2="${baseY}"/></g></svg>`;
}

function reverseOperationLadderMarkup(visual) {
  const topY = 50;
  const bottomY = 210;
  const leftX = visual.columnCount === 3 ? 80 : 48;
  const rightX = visual.columnCount === 3 ? 280 : 312;
  const xs = Array.from({ length: visual.columnCount }, (_, index) => leftX + ((rightX - leftX) * index) / (visual.columnCount - 1));
  const rails = xs.map((x, index) => `<line class="rail" x1="${x}" y1="${topY}" x2="${x}" y2="${bottomY}"/><rect class="top-blank" x="${x - 20}" y="7" width="40" height="35" rx="4"/><circle class="bottom-value" cx="${x}" cy="232" r="19"/><text class="bottom-text" x="${x}" y="237">${visual.bottomValues[index]}</text>`).join("");
  const rungs = visual.rungs.map((rung) => {
    const x1 = xs[rung.left];
    const x2 = xs[rung.right];
    const y1 = topY + (bottomY - topY) * rung.leftY;
    const y2 = topY + (bottomY - topY) * rung.rightY;
    const labelX = (x1 + x2) / 2;
    const labelY = (y1 + y2) / 2 - 7;
    return `<line class="rung" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text class="operation-label" x="${labelX}" y="${labelY}">${rung.label}</text>`;
  }).join("");
  return `<svg class="reverse-operation-ladder" viewBox="0 0 360 258" role="img" aria-label="계산이 표시된 사다리 타기">${rails}${rungs}</svg>`;
}

function plusMinusExpressionMarkup(numbers, operators, target, blankOperators = false) {
  const terms = numbers.slice(1).map((value, index) => `${blankOperators ? '<i class="operator-blank" aria-label="연산 기호 빈칸"></i>' : `<b>${operators[index]}</b>`}<span>${value}</span>`).join("");
  return `<p><span>${numbers[0]}</span>${terms}<em>=</em><strong>${target}</strong></p>`;
}

function plusMinusMultiTargetMarkup(visual) {
  const labels = ["①", "②", "③", "④"];
  const exampleOperators = Array(visual.numbers.length - 1).fill("+");
  const rows = visual.rows.map((row, index) => `<figure><figcaption>${labels[index]}</figcaption>${plusMinusExpressionMarkup(visual.numbers, row.operators, row.target, true)}</figure>`).join("");
  return `<div class="plus-minus-multi-target-work"><div class="plus-minus-example"><small>보기</small>${plusMinusExpressionMarkup(visual.numbers, exampleOperators, visual.exampleResult)}</div><div class="plus-minus-targets">${rows}</div></div>`;
}

function twoCustomOperationsMarkup(visual) {
  const labels = ["①", "②"];
  const definitions = visual.definitions.map((definition) => `<p><span>가</span><b>${definition.symbol}</b><span>나</span><em>=</em><strong>${definition.expression}</strong></p>`).join("");
  const queries = visual.queries.map((query, index) => `<p><small>${labels[index]}</small><span>${query.left}</span><b>${query.symbol}</b><span>${query.right}</span><em>=</em><i aria-label="답을 쓰는 빈칸"></i></p>`).join("");
  return `<div class="two-custom-operations-work"><div class="custom-operation-definitions">${definitions}</div><div class="custom-operation-queries">${queries}</div></div>`;
}

function visualMarkup(visual) {
  if (!visual) return "";
  if (visual.kind.startsWith("mock6-")) return `<div class="visual mock06-visual">${mock06Markup(visual)}</div>`;
  if (visual.kind === "book1") return `<div class="visual book01-visual">${book01Markup(visual)}</div>`;
  if (visual.kind === "book2") return `<div class="visual book02-visual">${book02Markup(visual)}</div>`;
  if (visual.kind === "book3") return `<div class="visual book03-visual">${book03Markup(visual)}</div>`;
  if (visual.kind === "book4") return `<div class="visual book04-visual">${book04Markup(visual)}</div>`;
  if (visual.kind === "book5") return `<div class="visual book05-visual">${book05Markup(visual)}</div>`;
  if (visual.kind === "book6") return `<div class="visual book06-visual">${book06Markup(visual)}</div>`;
  if (visual.kind === "book7") return `<div class="visual book07-visual">${book07Markup(visual)}</div>`;
  if (visual.kind === "book8") return `<div class="visual book08-visual">${book08Markup(visual)}</div>`;
  if (visual.kind === "book9") return `<div class="visual book09-visual">${book09Markup(visual)}</div>`;
  if (visual.kind === "book10") return `<div class="visual book10-visual">${book10Markup(visual)}</div>`;
  // 2과정(course2-g1-generators.js): 생성기가 그림(SVG)과 보기 목록을 html로 만든다
  if (visual.kind === "c2") return `<div class="visual c2-visual">${visual.html}</div>`;
  if (visual.kind === "fig") return `<div class="visual fig-visual">${visual.html}</div>`;
  if (visual.kind === "shape-matrix") return `<div class="visual shape-matrix-visual">${visual.html}</div>`;
  if (visual.kind.startsWith("g1-")) return `<div class="visual g1-source-visual">${g1SourceMarkup(visual)}</div>`;
  if (visual.kind === "hidden-card-conditions") return `<div class="visual hidden-card-visual">${hiddenCardConditionsMarkup(visual)}</div>`;
  if (visual.kind === "shape-matrix-rule") return `<div class="visual shape-matrix-visual">${shapeMatrixRuleMarkup(visual)}</div>`;
  if (visual.kind === "torn-calendar") return `<div class="visual torn-calendar-visual">${tornCalendarMarkup(visual)}</div>`;
  if (visual.kind === "two-type-units") return `<div class="visual two-type-units-visual">${twoTypeUnitsMarkup(visual)}</div>`;
  if (visual.kind === "row-column-count-placement") return `<div class="visual row-column-count-visual">${rowColumnCountMarkup(visual)}</div>`;
  if (visual.kind === "truth-lie-ranking") return `<div class="visual truth-lie-ranking-visual">${truthLieRankingMarkup(visual)}</div>`;
  if (visual.kind === "target-score-combinations") return `<div class="visual target-score-visual">${targetScoreCombinationsMarkup(visual)}</div>`;
  if (visual.kind === "matchstick-shape-sequence") return `<div class="visual matchstick-sequence-visual">${matchstickShapeSequenceMarkup(visual)}</div>`;
  if (visual.kind === "connected-line-degree-sum") return `<div class="visual connected-line-visual">${connectedLineDegreeSumMarkup(visual)}</div>`;
  if (visual.kind === "letter-block-transform") return `<div class="visual letter-transform-visual">${letterBlockTransformMarkup(visual)}</div>`;
  if (visual.kind === "mixed-sequences") return `<div class="visual mixed-sequences-visual">${mixedSequencesMarkup(visual)}</div>`;
  if (visual.kind === "venn-neither") return `<div class="visual venn-neither-visual">${vennNeitherMarkup(visual)}</div>`;
  if (visual.kind === "hidden-score-ranking") return `<div class="visual hidden-score-visual">${hiddenScoreRankingMarkup(visual)}</div>`;
  if (visual.kind === "even-card-count") return `<div class="visual even-card-visual">${evenCardCountMarkup(visual)}</div>`;
  if (visual.kind === "reverse-count-timeline") return `<div class="visual reverse-count-visual">${reverseCountTimelineMarkup(visual)}</div>`;
  if (visual.kind === "erase-expression-target") return `<div class="visual erase-expression-visual">${eraseExpressionTargetMarkup(visual)}</div>`;
  if (visual.kind === "collection-repeat-gap") return `<div class="visual collection-repeat-visual">${collectionRepeatGapMarkup(visual)}</div>`;
  if (visual.kind === "mixed-operation-cards") return `<div class="visual mixed-operation-card-visual">${mixedOperationCardsMarkup(visual)}</div>`;
  if (visual.kind === "two-digit-card-enumeration") return `<div class="visual two-digit-enumeration-visual">${twoDigitCardEnumerationMarkup(visual)}</div>`;
  if (visual.kind === "closest-card-sum") return `<div class="visual closest-card-visual">${closestCardSumMarkup(visual)}</div>`;
  if (visual.kind === "number-card-plus-minus") return `<div class="visual card-equation-visual">${numberCardMarkup(visual)}</div>`;
  if (visual.kind === "edge-sum-cycle") return `<div class="visual edge-sum-visual">${edgeSumCycleMarkup(visual)}</div>`;
  if (visual.kind === "five-cell-placement") return `<div class="visual five-cell-placement-visual">${fiveCellPlacementMarkup(visual)}</div>`;
  if (visual.kind === "equalize-bags") return `<div class="visual equalize-visual">${equalizeBagsMarkup(visual)}</div>`;
  if (visual.kind === "total-difference-share") return `<div class="visual total-difference-visual">${totalDifferenceShareMarkup(visual)}</div>`;
  if (visual.kind === "total-difference-bars") return `<div class="visual total-difference-bars-visual">${totalDifferenceBarsMarkup(visual)}</div>`;
  if (visual.kind === "number-pyramid") return `<div class="visual pyramid-visual">${numberPyramidMarkup(visual)}</div>`;
  if (visual.kind === "five-card-pyramid") return `<div class="visual five-card-pyramid-visual">${fiveCardPyramidMarkup(visual)}</div>`;
  if (visual.kind === "stair-grid-placement") return `<div class="visual stair-grid-placement-visual">${stairGridPlacementMarkup(visual)}</div>`;
  if (visual.kind === "vertical-stair-grid-placement") return `<div class="visual stair-grid-placement-visual">${verticalStairGridPlacementMarkup(visual)}</div>`;
  if (visual.kind === "l-grid-placement") return `<div class="visual l-grid-placement-visual">${lGridPlacementMarkup(visual)}</div>`;
  if (visual.kind === "race-order") return `<div class="visual race-order-visual">${raceOrderMarkup(visual, visual.conditions || [])}</div>`;
  if (visual.kind === "line-position-seven") return `<div class="visual line-position-visual">${linePositionSevenMarkup(visual)}</div>`;
  if (visual.kind === "total-difference-candy") return `<div class="visual total-difference-candy-visual">${totalDifferenceCandyMarkup(visual)}</div>`;
  if (visual.kind === "addition-table-grid") return `<div class="visual addition-table-visual">${additionTableGridMarkup(visual)}</div>`;
  if (visual.kind === "disc-number-rule") return `<div class="visual disc-rule-visual">${discNumberRuleMarkup(visual)}</div>`;
  if (visual.kind === "shape-sum-table") return `<div class="visual shape-sum-visual">${shapeSumTableMarkup(visual)}</div>`;
  if (visual.kind === "shape-sum-row-target") return `<div class="visual shape-sum-visual">${shapeSumRowTargetMarkup(visual)}</div>`;
  if (visual.kind === "shape-sum-bottom-target") return `<div class="visual shape-sum-visual">${shapeSumBottomTargetMarkup(visual)}</div>`;
  if (visual.kind === "shape-sum-column-target") return `<div class="visual shape-sum-visual">${shapeSumColumnTargetMarkup(visual)}</div>`;
  if (visual.kind === "shape-sum-repeated-column-target") return `<div class="visual shape-sum-visual">${shapeSumRepeatedColumnTargetMarkup(visual)}</div>`;
  if (visual.kind === "repeat-shape-sequence") return `<div class="visual repeat-sequence-visual">${repeatShapeSequenceMarkup(visual)}</div>`;
  if (visual.kind === "repeat-shape-answer") return `<div class="visual repeat-shape-answer-visual">${repeatShapeAnswerMarkup(visual)}</div>`;
  if (visual.kind === "number-sequences") return `<div class="visual number-sequences-visual">${numberSequencesMarkup(visual)}</div>`;
  if (visual.kind === "height-extremes") return `<div class="visual height-extremes-visual">${heightExtremesMarkup(visual)}</div>`;
  if (visual.kind === "diagnostic-part-whole-bar") return `<div class="visual diagnostic-part-whole-visual">${diagnosticPartWholeBarMarkup(visual)}</div>`;
  if (visual.kind === "diagnostic-number-relation") return `<div class="visual diagnostic-number-relation-visual">${diagnosticNumberRelationMarkup(visual)}</div>`;
  if (visual.kind === "cube-different-shape") return `<div class="visual cube-different-shape-visual">${cubeDifferentShapeMarkup(visual)}</div>`;
  if (visual.kind === "masked-vertical-additions") return `<div class="visual masked-vertical-additions-visual">${maskedVerticalAdditionsMarkup(visual)}</div>`;
  if (visual.kind === "given-shape-expression") return `<div class="visual given-shape-expression-visual">${givenShapeExpressionMarkup(visual)}</div>`;
  if (visual.kind === "paired-growing-sequences") return `<div class="visual paired-growing-sequences-visual">${pairedGrowingSequencesMarkup(visual)}</div>`;
  if (visual.kind === "triangle-fan-count") return `<div class="visual triangle-fan-count-visual">${triangleFanCountMarkup(visual)}</div>`;
  if (visual.kind === "reverse-operation-ladder") return `<div class="visual reverse-operation-ladder-visual">${reverseOperationLadderMarkup(visual)}</div>`;
  if (visual.kind === "plus-minus-multi-target") return `<div class="visual plus-minus-multi-target-visual">${plusMinusMultiTargetMarkup(visual)}</div>`;
  if (visual.kind === "two-custom-operations") return `<div class="visual two-custom-operations-visual">${twoCustomOperationsMarkup(visual)}</div>`;
  if (visual.kind === "equal-partition-tree") return `<div class="visual equal-partition-visual">${equalPartitionTreeMarkup(visual)}</div>`;
  if (visual.kind === "balance-order-chain") return `<div class="visual balance-order-visual">${balanceOrderChainMarkup(visual)}</div>`;
  if (visual.kind === "diagnostic-animal-balance-order") return `<div class="visual diagnostic-animal-balance-visual">${diagnosticAnimalBalanceOrderMarkup(visual)}</div>`;
  if (visual.kind === "balance-unit-equations") return `<div class="visual balance-unit-visual">${balanceUnitEquationsMarkup(visual)}</div>`;
  if (visual.kind === "distinct-shape-equations") return `<div class="visual distinct-shape-visual">${distinctShapeEquationsMarkup(visual)}</div>`;
  if (visual.kind === "symbol-pattern-sequence") return `<div class="visual symbol-pattern-visual">${symbolPatternSequenceMarkup(visual)}</div>`;
  if (visual.kind === "progressive-number-table") return `<div class="visual progressive-table-visual">${progressiveNumberTableMarkup(visual)}</div>`;
  if (visual.kind === "book2-growth") return `<div class="visual book2-growth-visual">${book2GrowthMarkup(visual)}</div>`;
  if (visual.kind === "center-number-rule") return `<div class="visual center-number-rule-visual">${centerNumberRuleMarkup(visual)}</div>`;
  if (visual.kind === "number-rule-grid") return `<div class="visual number-rule-grid-visual">${numberRuleGridMarkup(visual)}</div>`;
  if (visual.kind === "two-digit-compose-rule") return `<div class="visual two-digit-compose-visual">${twoDigitComposeRuleMarkup(visual)}</div>`;
  if (visual.kind === "sudoku-grid") return `<div class="visual sudoku-grid-visual">${sudokuGridMarkup(visual)}</div>`;
  if (visual.kind === "repeat-shape-color-dual") return `<div class="visual repeat-sequence-visual">${repeatShapeColorDualMarkup(visual)}</div>`;
  if (visual.kind === "three-shape-cycle") return `<div class="visual three-shape-cycle-visual">${threeShapeCycleMarkup(visual)}</div>`;
  if (visual.kind === "arrow-number-grid") return `<div class="visual arrow-grid-visual">${arrowNumberGridMarkup(visual)}</div>`;
  if (visual.kind === "arrow-number-horizontal-tens") return `<div class="visual arrow-grid-visual">${arrowNumberHorizontalTensMarkup(visual)}</div>`;
  if (visual.kind === "arrow-number-path-seven") return `<div class="visual arrow-path-seven-visual">${arrowNumberPathSevenMarkup(visual)}</div>`;
  if (visual.kind === "bus-stops") return `<div class="visual bus-stops-visual">${busStopsMarkup(visual)}</div>`;
  if (visual.kind === "fold-number-cut-sum") return `<div class="visual fold-number-cut-visual">${foldNumberCutSumMarkup(visual)}</div>`;
  if (visual.kind === "equal-line-eight-cards") return `<div class="visual equal-line-eight-visual">${equalLineSumEightCardsMarkup(visual)}</div>`;
  if (visual.kind === "equal-line-cross") return `<div class="visual equal-line-cross-visual">${equalLineCrossMarkup(visual)}</div>`;
  if (visual.kind === "number-conditions") return `<div class="visual number-conditions-visual">${numberConditionsMarkup(visual)}</div>`;
  if (visual.kind === "two-digit-parity-gap") return `<div class="visual number-conditions-visual">${twoDigitParityGapMarkup(visual)}</div>`;
  if (visual.kind === "two-digit-odd-gap") return `<div class="visual number-conditions-visual">${twoDigitOddGapMarkup(visual)}</div>`;
  if (visual.kind === "two-digit-odd-bounded-gap") return `<div class="visual number-conditions-visual">${twoDigitOddBoundedGapMarkup(visual)}</div>`;
  if (visual.kind === "triangle-tile-growth") return `<div class="visual triangle-tile-growth-visual">${triangleTileGrowthMarkup(visual)}</div>`;
  if (visual.kind === "square-tile-growth") return `<div class="visual square-tile-growth-visual">${squareTileGrowthMarkup(visual)}</div>`;
  if (visual.kind === "growing-dot-square") return `<div class="visual growing-dot-square-visual">${growingDotSquareMarkup(visual)}</div>`;
  if (visual.kind === "symbol-sum-grid") return `<div class="visual symbol-sum-grid-visual">${symbolSumGridMarkup(visual)}</div>`;
  if (visual.kind === "shape-sum-grid-triangle-top") return `<div class="visual symbol-sum-grid-visual">${shapeSumGridTriangleTopMarkup(visual)}</div>`;
  if (visual.kind === "shape-sum-grid-top-target") return `<div class="visual symbol-sum-grid-visual">${shapeSumGridTopTargetMarkup(visual)}</div>`;
  if (visual.kind === "shape-sum-grid-triangle-column-target") return `<div class="visual symbol-sum-grid-visual">${shapeSumGridTriangleColumnTargetMarkup(visual)}</div>`;
  if (visual.kind === "symbol-sum-grid-square-top") return `<div class="visual symbol-sum-grid-visual">${symbolSumGridSquareTopMarkup(visual)}</div>`;
  if (visual.kind === "shape-equation-add-subtract") return `<div class="visual shape-equation-add-subtract-visual">${shapeEquationAddSubtractMarkup(visual)}</div>`;
  if (visual.kind === "source-piano") return `<div class="visual source-piano-visual">${sourcePianoMarkup()}</div>`;
  if (visual.kind === "balance-relations") return `<div class="visual balance-relations-visual">${balanceRelationsMarkup(visual)}</div>`;
  if (visual.kind === "balance-scale-three-objects") return `<div class="visual balance-relations-visual">${balanceScaleThreeObjectsMarkup(visual)}</div>`;
  if (visual.kind === "balance-scale-circle-target") return `<div class="visual balance-relations-visual">${balanceScaleCircleTargetMarkup(visual)}</div>`;
  if (visual.kind === "balance-scale-star-target") return `<div class="visual balance-relations-visual">${balanceScaleStarTargetMarkup(visual)}</div>`;
  if (visual.kind === "balance-scale-four-objects") return `<div class="visual balance-relations-visual">${balanceScaleFourObjectsMarkup(visual)}</div>`;
  if (visual.kind === "symbol-relations") return `<div class="visual symbol-relations-visual">${symbolRelationsMarkup(visual)}</div>`;
  if (visual.kind === "symbol-relation-two-to-three") return `<div class="visual symbol-relations-visual">${symbolRelationsMarkup(visual)}</div>`;
  if (visual.kind === "symbol-relation-three-to-four") return `<div class="visual symbol-relations-visual">${symbolRelationsMarkup(visual)}</div>`;
  if (visual.kind === "number-line-six-points") return `<div class="visual number-line-six-points-visual">${numberLineSixPointsMarkup(visual)}</div>`;
  if (visual.kind === "go-stone-difference-inverse") return `<div class="visual go-stone-difference-inverse-visual">${goStoneDifferenceInverseMarkup(visual)}</div>`;
  if (visual.kind === "colored-shape-number") return `<div class="visual colored-shape-number-visual">${coloredShapeNumberMarkup(visual)}</div>`;
  if (visual.kind === "source-go-stones") return `<div class="visual source-go-stones-visual">${sourceGoStonesMarkup(visual)}</div>`;
  if (visual.kind === "nonadjacent-pyramid") return `<div class="visual nonadjacent-pyramid-visual">${nonadjacentPyramidMarkup(visual)}</div>`;
  if (visual.kind === "cards") return `<div class="visual"><div class="number-cards">${visual.values.map((value) => `<span class="number-card">${value}</span>`).join("")}</div></div>`;
  if (visual.kind === "bus") return `<div class="visual"><div class="bus-row"><span>${visual.start}명</span><b>+</b><span class="bus-icon">버스</span><span>+${visual.boarded}</span><span>-${visual.left}</span></div></div>`;
  if (visual.kind === "place") return `<div class="visual"><div class="place-grid"><b>십의 자리</b><b>일의 자리</b><strong>${visual.tens}</strong><strong>${visual.ones}</strong></div></div>`;
  if (visual.kind === "shapes") return `<div class="visual"><div class="shape-row">${visual.items.map((token) => `<span class="shape-token ${token.color === "검은색" ? "black" : "white"}">${shapeSymbol(token.shape)}</span>`).join("")}</div></div>`;
  if (visual.kind === "piano") return `<div class="visual"><div class="piano-row">${Array.from({ length: visual.keys }, (_, index) => `<span class="piano-key">${index + 1}</span>`).join("")}</div></div>`;
  if (visual.kind === "line") return `<div class="visual"><div class="people-row">${Array.from({ length: visual.total }, (_, index) => `<i class="${index + 1 === visual.first ? "marked" : ""}">${index + 1}</i>`).join("")}</div></div>`;
  // 옛 요약 그림("한 번 접기 → 구멍 → 펼치기")은 접는 방향을 안 보여줬다.
  // 이제 생성기가 단계 폴리곤(stages)을 주므로 실제 접는 과정을 화살표와 함께 그린다.
  if (visual.kind === "triangle-edge-sum") return `<div class="visual triangle-edge-sum-visual">${triangleEdgeSumMarkup(visual)}</div>`;
  if (visual.kind === "symbol-chain") return `<div class="visual symbol-chain-visual">${symbolChainMarkup(visual)}</div>`;
  if (visual.kind === "aligned-rod-lengths") return `<div class="visual aligned-rods-visual">${alignedRodLengthsMarkup(visual)}</div>`;
  if (visual.kind === "two-function-machines") return `<div class="visual two-function-machines-visual">${twoFunctionMachinesMarkup(visual)}</div>`;
  if (visual.kind === "unused-card-equations") return `<div class="visual unused-card-equations-visual">${unusedCardEquationsMarkup(visual)}</div>`;
  if (visual.kind === "recorder-matchstick-length") return `<div class="visual recorder-matchstick-visual">${recorderMatchstickLengthMarkup(visual)}</div>`;
  if (visual.kind === "shape-transform-grid") return `<div class="visual shape-transform-grid-visual">${shapeTransformGridMarkup(visual)}</div>`;
  if (visual.kind === "cube-add-to-match") return `<div class="visual cube-add-to-match-visual">${cubeAddToMatchMarkup(visual)}</div>`;
  if (visual.kind === "overlapping-run-sequence") return `<div class="visual overlapping-run-sequence-visual">${overlappingRunSequenceMarkup(visual)}</div>`;
  if (visual.kind === "alternating-people") return `<div class="visual alternating-people-visual">${alternatingPeopleMarkup(visual)}</div>`;
  if (visual.kind === "shape-matrix-three") return `<div class="visual shape-matrix-three-visual">${shapeMatrixThreeMarkup(visual)}</div>`;
  if (visual.kind === "triangle-position-cycle") return `<div class="visual triangle-position-cycle-visual">${trianglePositionCycleMarkup(visual)}</div>`;
  if (visual.kind === "triangle-position-answer") return `<div class="visual triangle-position-answer-visual">${triangleCycleSvg(visual.position)}</div>`;
  if (visual.kind === "overlap-bonds") return `<div class="visual overlap-bonds-visual">${overlapBondsMarkup(visual)}</div>`;
  if (visual.kind === "geometry-worksheet") return `<div class="visual geometry-worksheet-visual">${geometryWorksheetMarkup(visual)}</div>`;
  if (visual.kind === "geometry-worksheet-answer") return `<div class="geometry-worksheet-answer-visual">${geometryWorksheetAnswerMarkup(visual)}</div>`;
  if (visual.kind === "triangle-sum-grid") return `<div class="visual triangle-sum-grid-visual">${triangleSumGridMarkup(visual)}</div>`;
  if (visual.kind === "sum-grid") return `<div class="visual sum-grid-visual">${sumGridMarkup(visual)}</div>`;
  if (visual.kind === "magic-square") return `<div class="visual magic-square-visual">${magicSquareMarkup(visual)}</div>`;
  if (visual.kind === "statement-list") return `<div class="visual statement-visual">${statementListMarkup(visual)}</div>`;
  if (visual.kind === "stone-triangle-rows") return `<div class="visual stone-triangle-visual">${stoneTriangleRowsMarkup(visual)}</div>`;
  if (visual.kind === "cell-shape") return `<div class="visual cell-shape-visual">${cellShapeMarkup(visual)}</div>`;
  if (visual.kind === "checker-square-growth") return `<div class="visual checker-growth-visual">${checkerSquareGrowthMarkup(visual)}</div>`;
  if (visual.kind === "paper-fold") return `<div class="visual paper-fold-visual">${paperFoldMarkup(visual)}</div>`;
  if (visual.kind === "cryptarithm-vertical") return `<div class="visual cryptarithm-vertical-visual">${cryptarithmVerticalMarkup(visual)}</div>`;
  if (visual.kind === "fold-number-grid") return `<div class="visual fold-number-visual">${foldNumberGridMarkup(visual)}</div>`;
  if (visual.kind === "fold-diagonal-grid") return `<div class="visual fold-diagonal-visual">${foldDiagonalGridMarkup(visual)}</div>`;
  if (visual.kind === "fold-number-inverse") return `<div class="visual fold-inverse-visual">${foldNumberInverseMarkup(visual)}</div>`;
  if (visual.kind === "fold-cut-pieces") return `<div class="visual fold-pieces-visual">${foldCutPiecesMarkup(visual)}</div>`;
  if (visual.kind === "fold-punch") return `<div class="visual fold-punch-visual">${foldPunchMarkup(visual)}</div>`;
  if (visual.kind === "fold-stack") return `<div class="visual fold-stack-visual">${foldStackMarkup(visual)}</div>`;
  if (visual.kind === "fold-unfold-choice") return `<div class="visual fold-unfold-visual">${foldUnfoldChoiceMarkup(visual)}</div>`;
  if (visual.kind === "fold-cut-unfold-draw") return `<div class="visual fold-unfold-visual">${foldCutUnfoldDrawMarkup(visual)}</div>`;
  if (visual.kind === "fold-two-diagonal-grid") return `<div class="visual fold-diagonal-visual">${foldTwoDiagonalGridMarkup(visual)}</div>`;
  return "";
}

// 글로 다 주어진 문장제에 그 내용을 막대·표·흐름·식으로 다시 그린 그림은 학습지에 싣지 않는다 — 그림이 문제를 설명(풀이 틀)해 버린다
// (원장 2026-11-01 「이렇게 문제를 설명하면 안 돼」). 2026-11-01 전 유형을 띄워 「그림 글의 수가 모두 문제 글에 있고 그림 자체(모눈·도형)가 없는」 것을
// 찾아 하나씩 보고 고름. 그림을 보고 푸는 문제(조건표·저울·색종이·세로셈·「그림의」「다음」이 들어간 문제)는 남김.
// 원문 그대로 옮긴 문항(generationCase.mode === "source")은 교재 모양대로 둔다.
// 2026-11-26 원장 「또 문제를 설명하는 그림이 있잖아」 — 그림 있는 유형 370여 개를 다시 띄워 보고 표·막대·흐름·벤·식 틀·칠한 달력·점 그림을 더 뺌(그림에만 있던 정보는 글로 옮김).
const TEXT_ONLY_TYPES = new Set(["digit-sum-enumeration", "walking-step-ratio", "route-distance-multiple", "unit-object-length", "equivalent-object-length", "object-combination-equivalent-count", "proportional-rods-common-total", "difference-unit-measure", "binary-weight-selection", "two-digit-digit-sum-rank", "two-digit-digit-difference-rank", "symbol-product-pair", "bar-ratio-total-length", "balance-ratio-book6", "balance-weight-ratio", "stride-ratio-total", "repeated-unit-length-total", "near-round-multiplication", "facing-page-number", "consecutive-numbers-from-sum", "newspaper-page-pair", "digit-occurrence-count", "digit-exclusion-count", "remove-plus-concatenation", "weekday-after-days-b7", "time-unit-conversion-b7", "reverse-linear-equation-b7", "two-score-value-assumption-b7", "two-coin-value-assumption-b7", "correct-wrong-score-assumption-b7", "shared-consumption-assumption-b7", "exchange-container-total-b7", "reverse-doubling-target-day-b7", "doubling-fraction-start-count-b7", "doubling-start-count-b7", "doubling-two-start-earlier-b7", "closed-perimeter-object-count-b7", "closed-perimeter-from-spacing-count-b7", "between-objects-subdivision-count-b7", "perimeter-capacity-b7", "between-object-perimeter-b7", "three-digit-palindrome-digit-sum-b7", "clock-time-palindrome-b7", "reversed-two-digit-difference-enumeration-b7", "reversed-two-digit-difference-extreme-b7", "reversed-digit-given-tens-b7", "palindrome-adjacent-digit-difference-b7", "total-difference-bars-b8", "future-age-sum-b8", "sum-multiple-bars-b8", "difference-multiple-bars-b8", "sum-multiple-offset-b8", "three-person-difference-b8", "transfer-to-multiple-b8", "conditional-three-share-b8", "fraction-share-difference-b8", "reverse-two-container-transfers-b8", "three-container-condition-b8", "fraction-subgroup-count-b8", "multi-count-consecutive-decomposition-b10", "consecutive-page-range-b10", "catch-up-growing-amount-b10", "catch-up-shrinking-amount-b10", "catch-up-distance-b10", "delayed-start-catch-up-b10", "digit-sum-three-digit-count-b10", "digit-sum-ranked-number-b10", "three-digit-step-count-b10", "monotone-digit-count-b10", "most-frequent-digit-b10", "digit-occurrence-range-b10", "positive-range-number-digit-count-b10", "calendar-week-span-weekday-b10", "digit-sum-ranked-large-b10", "disjoint-groups-rest-b7", "give-as-much-equal-b8", "near-ten-times-b6", "neither-set-count", "new-people-reverse-b10", "palindrome-range-digit-sum-b7", "same-budget-reverse-b10", "doubling-before-full-b7", "doubling-half-full-day-b7", "equal-bars-whole-length-b6", "equal-interval-length", "equal-step-digit-numbers-b10", "equalize-transfer-b8", "even-odd-position", "exchange-only-count-b7", "factor-pair-divisor-count-b10", "finger-bounce-sequence", "finger-double-end-b5", "four-group-complement-total-b7", "four-point-distance-chain-b7", "fraction-difference-whole-b8", "fraction-given-away-original-b8", "give-as-much-once-b8", "give-as-much-return-b8", "handshake-pair-count", "inclusive-range-count", "inverse-pair-count", "kaprekar-495-b7", "last-number-from-digit-total", "leap-year-cross-month-weekday-b7", "lineup-count-b10", "loop-lamp-bench-people-b7", "loop-spacing-from-count-b7", "loop-total-trees-perimeter-b7", "loop-tree-flower-count-b7", "age-sum-after-years-b8", "all-consecutive-decompositions-b10", "alternating-line-total", "arithmetic-sequence-nth-b7", "arithmetic-sequence-position-b7", "bounded-symbol-sum-extrema-b7", "calendar-cross-month-weekday-b7", "calendar-date-palindrome-b7", "calendar-mixed-weekday-sum-b5", "calendar-month-shift-weekday-b7", "calendar-ordinal-pair-sum-steps-b5", "calendar-ordinal-pair-sum-weekday-b5", "calendar-ordinal-sum-infer-weekday-book5", "calendar-same-weekday-sum", "calendar-special-date-offset-book5", "chained-difference-equalize-b8", "climb-slip-days-b7", "complement-groups-total-b7", "consecutive-tens-digit-condition-b10", "consecutive-tens-digit-total-b10", "correct-wrong-zero-base-b7", "count-difference-assumption-b7", "cube-shell-interior-b9", "date-palindrome-count-range-b7", "digit-directed-difference-b5", "digit-occurrence-hundreds-b10", "digit-occurrence-wide-b10", "shaded-fraction-count-b8", "symbol-product-difference-b5", "total-give-equal-b8", "total-written-digits-block-b10", "total-written-digits-four-b10", "total-written-digits", "transfer-for-multiple-b8", "two-card-value-assumption-b7", "two-class-total-difference", "two-leg-animal-assumption-b7", "two-wheel-vehicle-assumption-b7", "unused-number-card-equations", "venn-exactly-one-b7", "venn-neither-b7", "venn-overlap-all-b7", "venn-overlap-with-neither-b7", "venn-union-total-b7", "venn-total-neither-one-b7", "win-loss-net-zero-b7", "square-number-odd-sum", "month-date-palindrome-b7", "most-frequent-digit-count-b10", "new-participants-equal-share-b10", "nth-even-odd", "number-line-midpoint-book6", "number-line-two-part-distance", "number-line-unit-distance-book6", "palindrome-length-count-b7", "perimeter-spacing-reverse-b10", "perimeter-spacing-third-b10", "polygon-border-point-count-b7", "polygon-border-shape-conversion-b7", "polygon-border-side-count-inverse-b7", "polygon-stakes-from-side-b7", "range-number-digit-count", "rect-perimeter-tree-count-b7", "reverse-add-palindrome-b7", "reverse-bus-stops-b8", "reverse-floor-moves-b8", "reverse-number-steps-b8", "reverse-people-marbles-b8", "reversed-diff-smallest-b7", "reversed-digit-grows-b7", "reversed-digit-pair-range-b7", "rod-difference-from-counts-b6", "rod-difference-measure-count", "same-budget-price-count-b10", "same-parity-consecutive-sum-b10", "digit-contain-count-b6", "digit-exclude-count-b6", "complete-graph-segment-count", "binary-switch-count-b10", "pascal-row-sum"]);
function worksheetVisualMarkup(question) {
  if (TEXT_ONLY_TYPES.has(question.type?.id) && question.generationCase?.mode !== "source") return "";
  if (question.image) return `<img class="legacy-image" src="${question.image}" alt="${question.type.label} 문제 그림" />`;
  if (question.visual?.layoutRole === "support" && question.visual.compactPolicy === "omit") return "";
  if (!Array.isArray(question.parts) || question.parts.length <= 1) return visualMarkup(question.visual);
  return `<div class="multi-part-visuals">${question.parts.map((part, index) => {
    const picture = visualMarkup(part.visual);
    return `<figure><figcaption>(${index + 1})</figcaption>${part.prompt ? `<p>${part.prompt}</p>` : ""}${picture}</figure>`;
  }).join("")}</div>`;
}

function answerVisualMarkup(question) {
  if (Array.isArray(question.answerVisuals) && question.answerVisuals.some(Boolean)) {
    return `<div class="multi-part-visuals answer-part-visuals">${question.answerVisuals.map((visual, index) => (
      `<figure><figcaption>(${index + 1})</figcaption>${visual ? visualMarkup(visual) : ""}</figure>`
    )).join("")}</div>`;
  }
  if (!question.answerVisual) return "";
  if (question.answerVisual.kind === "letter-block-answer") {
    return `<div class="letter-answer-preview">${letterBlockTileMarkup(question.answerVisual.word, true)}</div>`;
  }
  return visualMarkup(question.answerVisual);
}

function watermarkMarkup() {
  return Array.from({ length: 3 }, () => `<span>${student} · GFIELD · ${student} · GFIELD · ${student}</span>`).join("");
}

// 학생 화면: 답을 쓰고 「답 확인」. 처음 틀리면 다시 생각하게 하고, 두 번째에 정답과 풀이를 연다(먼저 생각하게).
// &hand=1(스스로 공부 덱의 공부하기): 풀이 글 없이 정답만 손글씨 필기로(원장 2026-10-29 「답 확인하기 누르면 필기만」)
// &hand=solve(오늘의 과제): 손글씨 정답 + 풀이도 손글씨로(원장 2026-10-29 「오늘의 과제 풀이도 있어야지」 — 집에서 혼자 확인하니까)
const handAnswers = ["1", "solve"].includes(params.get("hand"));
const handSolution = params.get("hand") === "solve";
function studentCheckMarkup(question, index) {
  const picture = answerVisualMarkup(question);
  const typed = !["drawing", "visual-fill"].includes(question.responseKind);
  return `<div class="student-check" data-student-index="${index}">
    <div class="student-check-actions"><button type="button" class="student-check-button" data-student-check="${index}">${typed ? "답 확인" : "정답 보기"}</button>
      ${question.generationCase?.mode === "source" ? "" : `<button type="button" data-question-action="replace" data-question-index="${index}">유사문제 풀기</button>`}</div>
    <p class="student-check-message" role="status"></p>
    <div class="student-answer${handAnswers ? " is-hand" : ""}" hidden><strong>정답</strong>${picture ? `${picture}${pictureAnswerText(question, picture)}` : `<span>${mathShown(question, question.answer)}</span>`}${question.solution && (!handAnswers || handSolution) ? `<p class="${handSolution ? "hand-solution" : ""}"><b>풀이</b> ${mathShown(question, question.solution)}</p>` : ""}</div>
  </div>`;
}

// 보기에서 고르는 문제(①~④ · 1번~4번): 화면에서는 보기 단추, 학생 인쇄 교재에서는 보기 없이 그리거나 쓴다
// (원장 2026-11-01 「그냥 고르기로 할까? … 그러자 대신 교재에는 보기 없도록 · 원본 교재처럼 모눈이 있어야지」)
const CIRCLED = "①②③④⑤";
function choiceOf(question) {
  const options = question.visual?.options;
  if (!Array.isArray(options) || options.length < 2) return null;
  const answer = String(question.answer || "");
  const circled = /^[①②③④⑤]$/u.test(answer);
  if (!circled && !/^\d번/u.test(answer)) return null;
  const labels = options.map((_, k) => circled ? CIRCLED[k] : `${k + 1}번`);
  const kind = question.visual.kind === "fold-unfold-choice" || question.visual.subtype === "shape-transform" ? "draw"
    : question.visual.subtype === "digital-transform" ? "write" : "keep";
  return { labels, kind };
}
// 학생 인쇄 교재 문장: 고르기 → 그리기 · 쓰기
function printPromptOf(question, kind) {
  const prompt = String(question.prompt || "");
  if (kind === "draw" && question.visual.kind === "fold-unfold-choice") return prompt.replace(/그림으로 알맞은 것을 고르시오\.?$/u, "모양을 빈 색종이에 그려 넣으시오.");
  if (kind === "draw") return prompt.replace(/알맞은 결과를 고르세요\.?$/u, "움직인 모양을 빈 모눈에 그려 넣으세요.");
  if (kind === "write") return prompt.replace(/고르세요/u, "쓰세요");
  return prompt;
}
function studentAnswerMatches(typed, answer) {
  const plain = (value) => String(value || "").replace(/<[^>]+>/gu, "").replace(/[\s,.·]/gu, "");
  const a = plain(answer);
  const t = plain(typed);
  if (!t) return null;
  // 고르기 답(① · 3번 · 3번 (6)): 번호만 맞으면 된다 — 「③」「3」「3번」 어느 꼴로 써도
  const pick = a.match(/^([①②③④⑤])/u)?.[1] || a.match(/^(\d)번/u)?.[1];
  if (pick) {
    const want = CIRCLED.includes(pick) ? String(CIRCLED.indexOf(pick) + 1) : pick;
    const got = t.match(/^([①②③④⑤])/u)?.[1] || t.match(/^(\d)/u)?.[1];
    if (got) return (CIRCLED.includes(got) ? String(CIRCLED.indexOf(got) + 1) : got) === want;
  }
  if (t === a) return true;
  const numbers = a.match(/-?\d+(?:\/\d+)?/gu) || [];
  return numbers.length === 1 && t.replace(/[^\d/-]/gu, "") === numbers[0];
}

function bindStudentChecks(grid) {
  grid.querySelectorAll("[data-student-check]").forEach((button) => button.addEventListener("click", () => {
    const index = Number(button.dataset.studentCheck);
    const question = state.questions[index];
    const box = button.closest(".student-check");
    const message = box.querySelector(".student-check-message");
    const reveal = () => { box.querySelector(".student-answer").hidden = false; button.hidden = true; };
    if (["drawing", "visual-fill"].includes(question.responseKind)) return reveal();
    const verdict = studentAnswerMatches(question.responseValue, question.answer);
    if (verdict === null) { message.textContent = choiceOf(question) ? "보기에서 하나를 먼저 골라 보세요." : "답을 먼저 써 보세요."; return; }
    if (verdict) { message.textContent = "맞았어요!"; box.dataset.result = "right"; return reveal(); }
    if (box.dataset.tried) { message.textContent = "정답과 풀이를 보고 다시 풀어 보세요."; box.dataset.result = "wrong"; return reveal(); }
    box.dataset.tried = "1";
    message.textContent = "다시 생각해 보세요. 한 번 더 틀리면 정답과 풀이가 열려요.";
  }));
}

function worksheetTitleText() {
  if (studentTitle) return studentTitle;
  if (asStudent && studentRef) {
    const book = bookById(state.curriculumBookId);
    return `${book ? `${book.label} · ` : ""}${studentRef} 유사문제`;
  }
  if (state.mode === "curriculum" && state.selected.unitTest.size && !state.selected.curriculum.size) {
    const book = bookById(state.curriculumBookId);
    if (book) return `${book.label} 권별 테스트 유사문제`;
  }
  return state.mode === "exam" ? "맞춤 모의고사" : state.mode === "curriculum" ? "단원 학습지" : "유형별 맞춤 학습지";
}

function renderWorksheet() {
  hideTypePreview();
  const title = worksheetTitleText();
  $("worksheetTitle").textContent = title;
  const questionCards = state.questions.map((question, index) => {
    const domain = DOMAINS.find((item) => item.id === question.type.domain);
    const choice = asStudent ? choiceOf(question) : null;
    const visualPolicy = question.visual?.layoutRole === "support"
      ? `support-${question.visual.compactPolicy || "keep"}`
      : "required";
    return `<article class="question-card" data-question-index="${index}" data-type-id="${escapeAttribute(question.type.id)}" data-visual-policy="${visualPolicy}">
      <div class="question-edit-tools" aria-label="${index + 1}번 문항 편집">
        <button type="button" draggable="true" data-drag-handle title="끌어서 순서 변경" aria-label="끌어서 순서 변경">↕</button>
        <button type="button" data-question-action="up" data-question-index="${index}" title="위로 이동" aria-label="위로 이동" ${index === 0 ? "disabled" : ""}>↑</button>
        <button type="button" data-question-action="down" data-question-index="${index}" title="아래로 이동" aria-label="아래로 이동" ${index === state.questions.length - 1 ? "disabled" : ""}>↓</button>
        ${question.generationCase?.mode === "source" ? "" : `<button type="button" data-question-action="replace" data-question-index="${index}" title="같은 유형의 새 문제" aria-label="같은 유형의 새 문제">↻</button>`}
        <button type="button" data-question-action="remove" data-question-index="${index}" title="문항 삭제" aria-label="문항 삭제" ${state.questions.length <= 1 ? "disabled" : ""}>×</button>
      </div>
      <div class="question-top"><span class="question-number">${String(index + 1).padStart(2, "0")}</span><span class="question-type">${domain.label} · ${question.type.middle} · ${question.type.label}</span></div>
      <div class="question-style-tags">${academyStyleLabels(question).map((label) => `<span>${label}</span>`).join("")}</div>
      ${question.representativeConcept && question.studyStage?.id !== "concept" ? `<div class="question-concept"><strong>대표 개념</strong><span>${question.representativeConcept.label}</span></div>` : ""}
      ${question.studyStage ? `<div class="study-stage-banner ${question.studyStage.id}"><strong>${question.studyStage.label}</strong><span>${question.studyStage.sourceLabel} · ${question.studyStage.description}</span></div>` : ""}
      <span class="question-reference">${bookMode && question.bookRef ? question.bookRef : `기준 문제: ${question.reference}`}</span>
      ${textbookConceptTutorialMarkup(question)}
      ${question.studyStage?.id !== "concept" && question.conceptGuide ? `<div class="concept-guide"><strong>개념 발판</strong><span>${mathShown(question, question.conceptGuide)}</span></div>` : ""}
      ${choice && choice.kind !== "keep"
        ? `<p class="question-prompt"><span class="screen-only">${mathShown(question, question.prompt.replaceAll("\n", "<br>"))}</span><span class="print-only">${mathShown(question, printPromptOf(question, choice.kind).replaceAll("\n", "<br>"))}</span></p>`
        : `<p class="question-prompt">${mathShown(question, question.prompt.replaceAll("\n", "<br>"))}</p>`}
      ${worksheetVisualMarkup(question)}
      ${choice ? `<div class="choice-buttons screen-only" role="group" aria-label="${index + 1}번 보기 고르기">${choice.labels.map((label) => `<button type="button" data-choice-index="${index}" data-choice="${escapeAttribute(label)}" aria-pressed="${question.responseValue === label}">${label}</button>`).join("")}</div>${choice.kind === "write" ? `<label class="answer-line print-only">답 <input class="answer-input" aria-label="${index + 1}번 답" /></label>` : ""}`
        : question.responseKind === "drawing"
        ? `<span class="drawing-answer-note">${oneUp ? "그림" : "위 그림"}에 직접 그려서 답하세요.</span>`
        : question.responseKind === "visual-fill"
          ? '<span class="drawing-answer-note">그림의 빈칸에 수를 써 넣으세요.</span>'
          : `<label class="answer-line ${question.responseKind === "list" ? "wide-answer-line" : ""}">답 <input class="answer-input" data-question-index="${index}" value="${escapeAttribute(question.responseValue)}" aria-label="${index + 1}번 답" /></label>`}
      ${testMode ? "" : textbookConceptSolutionMarkup(question)}
      ${testMode ? testAnswerMarkup(question) : asStudent ? studentCheckMarkup(question, index) : ""}
    </article>`;
  });
  const info = printTemplateInfo(title);
  const book = state.mode === "curriculum" ? bookById(state.curriculumBookId) : null;
  const { lead, grid } = layoutWorksheetPages({ cards: questionCards, questions: state.questions, settings: state.printTemplate, info, book });
  const section = $("worksheetSection");
  section.className = ["worksheet-section", ...printTemplateClasses(state.printTemplate)].join(" ");
  $("printTemplateLead").innerHTML = lead;
  $("worksheetBand").textContent = state.printTemplate.form === "exam" ? `GIFTED MATH BANK${info.bookLabel ? ` · ${info.bookLabel}` : ""}` : "GIFTED MATH BANK";
  $("worksheetLessonNo").textContent = info.volume || "1";
  $("worksheetGoal").textContent = info.goal;
  $("questionGrid").innerHTML = grid;
  $("watermark").innerHTML = state.watermark ? watermarkMarkup() : "";
  $("answerWatermark").innerHTML = state.watermark ? watermarkMarkup() : "";
  document.querySelectorAll(".b4-paper-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const steps = button.nextElementSibling;
      if (!steps?.classList.contains("is-steps")) return;
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      button.textContent = expanded ? "한 장씩 보기" : "과정 접기";
      steps.hidden = expanded;
    });
  });
  bindQuestionEditor();
  if (testMode) renderTestPanel();
  if (oneUp) layoutOneUp();
}

// 덱 안에서 한 화면에 한 문제씩(아래 layoutOneUp)
function layoutOneUp() {
  const cards = [...$("questionGrid").querySelectorAll(".question-card")];
  cards.forEach((card) => {
    if (card.querySelector(":scope > .oneup-side")) return;
    const figure = card.querySelector(":scope > .visual");
    const side = document.createElement("div");
    side.className = "oneup-side";
    side.append(...[...card.children].filter((child) => child !== figure));
    if (figure) {
      const left = document.createElement("div");
      left.className = "oneup-figure";
      left.append(figure);
      card.append(left);
      card.classList.add("has-figure");
    }
    card.append(side);
  });
  const steps = cards.length + (testMode ? 1 : 0);
  oneUpAt = Math.max(0, Math.min(oneUpAt, steps - 1));
  let nav = $("oneUpNav");
  if (!nav) {
    nav = document.createElement("nav");
    nav.id = "oneUpNav";
    nav.className = "oneup-nav";
    nav.setAttribute("aria-label", "문제 넘기기");
    document.querySelector(".worksheet-actions").append(nav);
    nav.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-oneup]");
      if (!button || button.disabled) return;
      const go = button.dataset.oneup;
      oneUpAt = go === "prev" ? oneUpAt - 1 : go === "next" ? oneUpAt + 1 : Number(go);
      layoutOneUp();
    });
    new ResizeObserver(() => requestAnimationFrame(fitOneUp)).observe(document.body);
    new MutationObserver(() => requestAnimationFrame(fitOneUp)).observe($("worksheetSection"), { subtree: true, childList: true, attributes: true, attributeFilter: ["hidden", "data-result"] });
  }
  const atPanel = testMode && oneUpAt === cards.length;
  const label = (i) => i === cards.length ? "채점" : String(i + 1);
  const dots = `<ol>${Array.from({ length: steps }, (_, i) => `<li><button type="button" data-oneup="${i}" class="${i === oneUpAt ? "is-on" : ""}${i === cards.length ? " is-grade" : ""}" aria-current="${i === oneUpAt ? "step" : "false"}" aria-label="${i === cards.length ? "채점" : `${i + 1}번 문제`}">${label(i)}</button></li>`).join("")}</ol>`;
  nav.innerHTML = inDeck ? dots : `<button type="button" data-oneup="prev" ${oneUpAt === 0 ? "disabled" : ""}>‹ 앞 문제</button>
    ${dots}
    <button type="button" class="oneup-next" data-oneup="next" ${oneUpAt === steps - 1 ? "disabled" : ""}>${testMode && oneUpAt === cards.length - 1 ? "채점하러 가기 ›" : "다음 문제 ›"}</button>`;
  cards.forEach((card, i) => card.classList.toggle("is-current", i === oneUpAt));
  document.body.classList.toggle("oneup-panel", atPanel);
  // 덱(오늘의 과제 칠판)이 지금 보이는 문제와 같은 번호·유형을 적도록 알린다
  if (parent !== window) parent.postMessage({ type: "fc-embed", event: "oneup", index: oneUpAt, total: cards.length, steps, grade: testMode, label: state.questions[oneUpAt]?.type?.label || "" }, location.origin);
  requestAnimationFrame(fitOneUp);
}
function fitOneUp() {
  const panel = document.body.classList.contains("oneup-panel");
  const box = panel ? $("testPanel") : $("questionGrid");
  const target = panel ? box : box.querySelector(".question-card.is-current");
  if (!target) return;
  // 칸에 꼭 맞게 — 크면 줄이고 작으면 키운다(원장 2026-11-01 「태블릿이나 PC에서 공부할 거야, 화면에 가득 차야지」)
  const fits = () => target.getBoundingClientRect().bottom <= innerHeight - 10 && document.documentElement.scrollWidth <= innerWidth + 1;
  const search = (el, lo, hi, ok) => {
    el.style.zoom = "";
    if (ok()) lo = 1; else hi = 1;
    for (let step = 0; step < 7; step += 1) {
      const mid = (lo + hi) / 2;
      el.style.zoom = String(mid);
      if (ok()) lo = mid; else hi = mid;
    }
    el.style.zoom = String(Math.floor(lo * 100) / 100);
  };
  const visual = panel ? null : target.querySelector(".oneup-figure > .visual");
  if (visual) visual.style.zoom = "";
  search(target, 0.5, 1.25, fits);
  // 그다음 그림만 판 너비까지 키운다 — 그림이 이 화면의 주인공(frontend-design 「한 곳에만 힘을」)
  if (visual) {
    // 판 안에서 그림 조각이 서로 겹치거나 넘치면 거기서 멈춘다(보기 모눈이 좁은 칸에 눌려 겹치던 것)
    // SVG 안의 글자(<text>)는 제 상자보다 넓게 재져 늘 「넘친다」로 나왔다 — 그림 속은 빼고 본다(세 번 접기 그림이 반으로 줄던 것)
    const room = () => [visual, ...visual.querySelectorAll("*:not(svg *)")].every((el) => !el.clientWidth || el.scrollWidth <= el.clientWidth);
    // 색종이 접기 그림은 키우지 않는다 — 그림마다 배율이 달라 색종이 한 장의 크기가 문항마다 달라졌다(원장 2026-11-16 「스스로 풀기도 크기도 다르고」).
    // 그림 자체가 색종이 한 장을 같은 크기로 그리므로(fold-visuals.js foldWidthStyle) 넘칠 때만 줄인다.
    const paper = visual.querySelector(".paper-fold-svg, .fold-punch-svg, .fold-pieces-svg, .fold-cut-draw-svg, .b4-fold-process");
    search(visual, 0.4, paper ? 1 : 2.6, () => room() && fits());   // 좁은 칸(과제 칠판 옆)에서는 그림을 줄여서라도 겹치지 않게
  }
}

// ── 테스트(semi test·약점 확인): 다 풀고 채점 → ○✕ → 유형별 진단 → 약점 유형 유사문제 ──
// 화면에서 푼 답은 자동으로 ○✕를 채우고(그림 답·빈 답은 비워 둔다), 인쇄해서 푼 학생은 ○✕만 누르면 된다.
const testMarks = [];
let testGraded = false;
function testAnswerMarkup(question) {
  const picture = answerVisualMarkup(question);
  return `<div class="test-answer" hidden><strong>정답</strong>${picture ? `${picture}${pictureAnswerText(question, picture)}` : `<span>${mathShown(question, question.answer)}</span>`}${question.solution ? `<p><b>풀이</b> ${mathShown(question, question.solution)}</p>` : ""}</div>`;
}
function testTypeRows() {
  const rows = new Map();
  state.questions.forEach((question, index) => {
    const row = rows.get(question.type.id) || { type: question.type, stage: question.studyStage?.id || "practice", unit: question.unitIndex, numbers: [], wrong: 0, right: 0 };
    row.numbers.push(index + 1);
    if (testMarks[index] === "wrong") row.wrong += 1;
    if (testMarks[index] === "right") row.right += 1;
    rows.set(question.type.id, row);
  });
  return [...rows.values()];
}
function weakStudyLink(rows) {
  const picks = rows.flatMap((row) => [0, 1].map(() => [row.type.id, row.stage, "약점 유형", row.unit ?? ""].join("~"))).join("|");
  const url = new URLSearchParams(params);
  ["picks", "test", "testId", "print", "title", "units", "only", "stage", "count", "set", "numbers", "ref"].forEach((key) => url.delete(key));
  url.set("picks", picks); url.set("build", "1"); url.set("title", "약점 유형 다시 공부하기");
  return `./index.html?${url}`;
}
function renderTestPanel() {
  const panel = $("testPanel");
  panel.hidden = false;
  if (!testGraded) {
    panel.innerHTML = `<p>다 풀었으면 채점해요. 인쇄해서 풀었다면 채점하기를 누르고 번호마다 ○ · ✕를 눌러요.</p><button type="button" class="test-grade" data-test="grade">다 풀었어요 · 채점하기</button>`;
  } else {
    const marked = testMarks.filter(Boolean).length, right = testMarks.filter((mark) => mark === "right").length, total = state.questions.length;
    const rows = testTypeRows(), weak = rows.filter((row) => row.wrong);
    panel.innerHTML = `<div class="test-score"><b>${right} / ${total}</b><span>${marked < total ? `${total - marked}문제 채점 전 — ○ · ✕를 눌러요` : weak.length ? `약점 유형 ${weak.length}가지` : "모두 맞았어요!"}</span></div>
      <ol class="test-marks">${state.questions.map((question, index) => `<li class="${testMarks[index] ? `is-${testMarks[index]}` : ""}"><b>${index + 1}</b><span>${escapeAttribute(question.type.label)}</span>
        <button type="button" data-test-mark="${index}" data-value="right" aria-pressed="${testMarks[index] === "right"}" aria-label="${index + 1}번 맞음">○</button><button type="button" data-test-mark="${index}" data-value="wrong" aria-pressed="${testMarks[index] === "wrong"}" aria-label="${index + 1}번 틀림">✕</button></li>`).join("")}</ol>
      <h3>유형별 진단</h3>
      <table class="test-diagnosis"><thead><tr><th>유형</th><th>번호</th><th>결과</th></tr></thead><tbody>${rows.map((row) => `<tr class="${row.wrong ? "is-weak" : ""}"><td>${escapeAttribute(row.type.middle)} · ${escapeAttribute(row.type.label)}</td><td>${row.numbers.join(", ")}</td><td>${row.wrong ? `✕ ${row.wrong}` : row.right === row.numbers.length ? "○" : "채점 전"}</td></tr>`).join("")}</tbody></table>
      ${weak.length ? `<a class="test-weak" href="${escapeAttribute(weakStudyLink(weak))}">약점 유형 공부하기 · ${weak.length}유형 × 2문제 →</a>` : marked === total ? `<p class="test-clear">약점 유형이 없어요. 다음으로 가요.</p>` : ""}`;
    if (testId) saveRecord(student, "test", testId, { right, total, marked, weak: weak.map((row) => row.type.id) });
    if (parent !== window) parent.postMessage({ type: "fc-embed", event: "test-result", testId, right, total, marked, weak: weak.map((row) => row.type.label) }, location.origin);
  }
  panel.querySelector("[data-test=grade]")?.addEventListener("click", () => {
    testGraded = true;
    state.questions.forEach((question, index) => {
      const verdict = ["drawing", "visual-fill"].includes(question.responseKind) ? null : studentAnswerMatches(question.responseValue, question.answer);
      testMarks[index] = verdict === null ? testMarks[index] || null : verdict ? "right" : "wrong";
    });
    document.querySelectorAll("#questionGrid .test-answer").forEach((box) => { box.hidden = false; });
    renderTestPanel();
    if (!oneUp) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  panel.querySelectorAll("[data-test-mark]").forEach((button) => button.addEventListener("click", () => {
    const index = Number(button.dataset.testMark);
    testMarks[index] = testMarks[index] === button.dataset.value ? null : button.dataset.value;
    renderTestPanel();
  }));
}

// 표지·내지·바닥글에 쓸 공개 정보. 교재 단원 학습지면 그 권의 제목과 번호를 쓴다.
function printTemplateInfo(title) {
  const book = state.mode === "curriculum" ? bookById(state.curriculumBookId) : null;
  const middles = [...new Set(state.questions.map((question) => question.type.middle))];
  return {
    title: book ? book.title : title,
    // 학생 덱에서 인쇄하면 표지 부제 = 그 학습지 제목(예: 1권 1단원 · 본책 활동 1)
    subtitle: asStudent && studentTitle ? studentTitle : book ? `사고력 수학 · ${activeTextbookStage().label}` : `${state.questions.length}문항 맞춤 학습지`,
    volume: book ? String(book.label).replace(/[^0-9]/g, "") : "",
    bookLabel: book ? book.label : "",
    footLabel: book ? `Gifted Math · ${book.label}` : `지필드 문제은행 · ${title}`,
    goal: `학습 내용 · ${middles.slice(0, 3).join(" · ")}${middles.length > 3 ? " 외" : ""}`,
    stats: `${state.questions.length}문항\n${middles.length}가지 학습 내용`
  };
}

function mountPrintTemplate() {
  const info = printTemplateInfo(worksheetTitleText());
  if (!printTemplatePanel) {
    printTemplatePanel = mountPrintTemplatePanel($("printTemplatePanel"), state.printTemplate, info, (settings, { textOnly }) => {
      // 표지 글자만 바뀌면 문항 쪽은 그대로 두고 표지만 다시 그린다.
      if (!textOnly) return renderWorksheet();
      const book = state.mode === "curriculum" ? bookById(state.curriculumBookId) : null;
      $("printTemplateLead").innerHTML = layoutWorksheetPages({ cards: [], questions: state.questions, settings, info: printTemplateInfo(worksheetTitleText()), book }).lead;
    });
  }
}

function openAnswers() {
  $("answerBody").innerHTML = state.questions.map((question, index) => {
    const domain = DOMAINS.find((item) => item.id === question.type.domain);
    // 답이 그림인 문항은 답안지에도 그림이 있어야 한다. 예전에는 글자 블록만 그렸고
    // 나머지 answerVisual은 조용히 버려져서, 도형 행렬·삼각형 위치 문항의 답안이
    // 말로만 적혀 나왔다. 그림을 그리되 글로 쓴 답도 함께 남긴다 — 채점자가 그림만
    // 보고 판단하지 않아도 되게.
    const answerPicture = answerVisualMarkup(question);
    const answer = answerPicture ? `${answerPicture}${pictureAnswerText(question, answerPicture)}` : mathShown(question, question.answer);
    return `<tr><td>${index + 1}</td><td>${domain.label}</td><td>${question.type.middle}</td><td>${question.type.label}</td><td>${question.representativeConcept?.label || question.type.middle}</td><td>${academyStyleLabels(question).join(" · ")}</td><td>${answer}</td><td>${state.includeSolution ? mathShown(question, question.solution) : "-"}</td></tr>`;
  }).join("");
  // 답안지 머리 = 그 시험지 제목(인쇄해서 문제지와 짝을 맞추게 — 원장 2026-11-16 「인쇄해야지」)
  const head = document.querySelector("#answerDialog .dialog-head h2");
  if (head) head.textContent = `${worksheetTitleText()} · 답안지`;
  $("answerDialog").showModal();
}

function initControls() {
  $("studentName").textContent = student;
  $("introLink").href = `./home.html?student=${encodeURIComponent(student)}`;
  $("startLink").href = `./start.html?student=${encodeURIComponent(student)}&book=${state.curriculumBookId}`;
  if (asStudent) {
    $("regenerateButton").textContent = "모두 유사문제로";
    const back = document.createElement("a");
    back.className = "back-link student-back";
    back.href = studentBack || $("startLink").href;
    // 돌아갈 곳에 맞춘 이름(입학 모의고사·진단 화면에서 온 유사문제도 이 단추로 돌아간다)
    back.textContent = !studentBack ? "← 처음 화면" : studentBack.startsWith("./entrance.html") ? "← 입학 모의고사" : studentBack.startsWith("./result-diagnosis.html") ? "← 진단 결과" : "← 번호 고르기로";
    document.querySelector(".header-links").prepend(back);
    // 머리줄의 작은 글은 선생님용 안내(「… 맞춤 학습지를 만듭니다」)라 학생 화면에서는 학생이 할 일로 바꾼다
    const lead = document.querySelector(".app-header .brand-block span");
    if (lead) lead.textContent = testMode ? "다 풀고 채점하면 맞은 문제와 틀린 문제를 알려 줘요." : "풀고 나서 답을 확인하고, 어려우면 유사문제로 다시 풀어요.";
  }
  $("worksheetStudent").textContent = student;
  if ($("resultDiagnosisLink")) $("resultDiagnosisLink").href = `./result-diagnosis.html?student=${encodeURIComponent(student)}`;
  $("goldenBellLink").href = `./golden-bell.html?student=${encodeURIComponent(student)}&book=${state.curriculumBookId}`;
  $("builderTabs").querySelectorAll("button").forEach((button) => button.addEventListener("click", () => setMode(button.dataset.mode)));
  const runSearch = () => {
    state.searchQuery = $("bankSearch").value;
    typePreviewCache.clear();
    hideTypePreview();
    if (state.mode === "exam") renderExamList();
    if (state.mode === "curriculum") renderCurriculum();
    if (state.mode === "type") renderTypeTree();
  };
  $("bankSearch").addEventListener("input", runSearch);
  $("bankSearch").addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    $("bankSearch").value = "";
    runSearch();
  });
  $("clearBankSearch").addEventListener("click", () => {
    $("bankSearch").value = "";
    runSearch();
    $("bankSearch").focus();
  });
  $("toggleExamTypes").addEventListener("click", () => toggleVisible("#examTypeList input[data-exam-key]", state.selected.exam, (input) => input.dataset.examKey));
  $("toggleCurriculum").addEventListener("click", toggleCurriculumSelections);
  $("toggleBankTypes").addEventListener("click", toggleTypeSelections);
  $("countChoices").querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.count = Number(button.dataset.count);
    $("questionCount").value = state.count;
    $("countChoices").querySelectorAll("button").forEach((item) => item.classList.toggle("active", item === button));
    updateSummary();
  }));
  $("questionCount").addEventListener("change", (event) => {
    state.count = Math.max(1, Math.min(50, Number(event.target.value) || 20));
    event.target.value = state.count;
    updateSummary();
  });
  $("difficultyChoices").querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.difficulty = button.dataset.level;
    $("difficultyChoices").querySelectorAll("button").forEach((item) => item.classList.toggle("active", item === button));
    typePreviewCache.clear();
  }));
  $("curriculumStageChoices").querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    setCurriculumStage(button.dataset.stage);
  }));
  $("orderChoices").querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.order = button.dataset.order;
    $("orderChoices").querySelectorAll("button").forEach((item) => item.classList.toggle("active", item === button));
  }));
  $("solutionToggle").addEventListener("change", (event) => { state.includeSolution = event.target.checked; });
  $("watermarkToggle").addEventListener("change", (event) => { state.watermark = event.target.checked; });
  $("buildButton").addEventListener("click", buildQuestions);
  $("backToBuilder").addEventListener("click", () => { renderEditor(); setStepView(2); });
  $("regenerateButton").addEventListener("click", regenerateQuestions);
  initEditor();
  document.body.dataset.bankStep = "1";
  $("answerButton").addEventListener("click", openAnswers);
  $("printButton").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "auto" });
    window.print();
  });
  $("closeAnswer").addEventListener("click", () => $("answerDialog").close());
  $("closeAnswerBottom").addEventListener("click", () => $("answerDialog").close());
  $("printAnswerButton").addEventListener("click", () => {
    document.body.classList.add("printing-answers");
    window.scrollTo({ top: 0, behavior: "auto" });
    window.print();
    setTimeout(() => document.body.classList.remove("printing-answers"), 400);
  });
}

renderStageButtons();
renderExamList();
renderCurriculum();
renderAcademyStyleFilters();
renderTypeTree();
initControls();
initTypePreviews();
setMode(params.get("mode") === "type" ? "type" : params.get("mode") === "exam" && LOCAL_AUDIT ? "exam" : "curriculum");

// ?exam=<시험지 id> 로 들어오면 그 시험지에서 열려 있는 문항을 모두 골라 둔다.
// 프로그램 페이지의 모의고사 카드에서 바로 넘어올 때 쓴다. 잠긴 문항은 건드리지 않으므로
// 검증 게이트는 그대로다.
(function preselectExam() {
  const wanted = params.get("exam");
  if (!wanted) return;
  const exam = EXAM_SOURCES.find((item) => item.id === wanted);
  if (!exam) return;
  if (DIAGNOSTIC_EXAM_TYPES.includes(exam)) state.stage = "diagnostic";
  else if (FINAL_EXAM_TYPES.includes(exam) || PRACTICE_EXAM_TYPES.includes(exam)) state.stage = `exam:${exam.id}`;
  else if (exam.stage && stageIds.has(exam.stage)) state.stage = exam.stage;
  renderStageButtons();
  renderExamList();
  let picked = 0;
  exam.questions.forEach((sourceQuestion) => {
    if (!sourceQuestion.verified || !isSelectableType(typeById(sourceQuestion.typeId))) return;
    state.selected.exam.add(examKey(exam.id, sourceQuestion.number));
    picked += 1;
  });
  if (!picked) return;
  state.count = picked;
  $("questionCount").value = String(picked);
  $("countChoices").querySelectorAll("button").forEach((button) => button.classList.toggle("active", Number(button.dataset.count) === picked));
  renderExamList();
  updateSummary();
})();

// 진단 결과에서 넘어온 여러 취약 유형을 유형별 탭에 미리 체크한다.
// 원격 링크가 오래되어도 현재 선택 가능한 유형만 남겨 검증 게이트를 우회하지 않는다.
(function preselectTypes() {
  const requested = [
    ...params.getAll("type"),
    ...(params.get("types") || "").split(",")
  ].map((id) => id.trim()).filter(Boolean);
  if (!requested.length) return;
  // 난이도도 주소로(입학 모의고사 유사문제 고르기, 원장 2026-11-16 「더 어렵게 쉽게」) — 1단계 난이도 단추와 같은 값
  const level = params.get("level");
  if (["basic", "actual", "advanced"].includes(level)) {
    state.difficulty = level;
    $("difficultyChoices").querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.level === level));
  }
  setMode("type");
  state.selected.type.clear();
  requested.forEach((typeId) => {
    const item = typeById(typeId);
    if (item && isSelectableType(item)) state.selected.type.add(typeId);
  });
  const requestedCount = Number(params.get("count"));
  if (Number.isFinite(requestedCount) && requestedCount >= 1 && requestedCount <= 50) {
    state.count = requestedCount;
    $("questionCount").value = String(requestedCount);
    $("countChoices").querySelectorAll("button").forEach((button) => button.classList.toggle("active", Number(button.dataset.count) === requestedCount));
  }
  renderTypeTree();
  updateSummary();
  // build=1이면 고른 유형으로 곧장 만든다(입학 모의고사 유사문제, 원장 2026-11-16 「문제은행식으로 시험지 형태로」):
  // 선생님 쪽은 2단계 편집을 건너뛰고 3단계 시험지(미리보기·인쇄)로, 학생 화면(as=student)은 문제로. 아래 주소 처리가 끝난 뒤에.
  if (params.get("build") === "1" && state.selected.type.size) setTimeout(() => { if (asStudent) buildQuestions(); else if (makeQuestions()) showWorksheet(); }, 0);
})();

// 시작 화면(start.html)에서 넘어오는 주소. 고를 것을 미리 골라 두어 학생·선생님이 긴 목록을 헤매지 않게 한다.
//   ?mode=curriculum&book=book-03                         그 권을 연다
//   &set=unit-test                                         권별테스트 25문항(원본과 같은 순서·구조, 늘 같은 문제)
//   &set=unit-test&fresh=1                                 같은 구조로 숫자를 바꾼 새 문제
//   &units=0,2&stage=practice&count=20                     교재 단원·단계(개념·유형·연습·심화)·문항 수
//   &build=1                                               고른 대로 바로 학습지를 만든다
// 검증 게이트는 그대로다 — 준비되지 않은 유형·문항은 고르지 않는다.
(function preselectCurriculum() {
  if (params.get("mode") !== "curriculum") return;
  const book = bookById(params.get("book"));
  if (!book || (bankBooks && !bankBooks.has(book.id))) return;
  state.curriculumBookId = book.id;
  const stageId = params.get("stage");
  if (TEXTBOOK_STAGES.some((stage) => stage.id === stageId)) setCurriculumStage(stageId);
  const setCount = (count) => {
    state.count = count;
    $("questionCount").value = String(count);
    $("countChoices").querySelectorAll("button").forEach((button) => button.classList.toggle("active", Number(button.dataset.count) === count));
  };
  let picked = 0;
  if (params.get("set") === "unit-test") {
    // &numbers=3,7: 원문을 풀고 틀린 번호만(권별테스트 원문 풀기 화면에서 넘어온다).
    const numbers = params.has("numbers") ? new Set(params.get("numbers").split(",").map(Number)) : null;
    for (const question of book.source.unitTestQuestions || []) {
      if (numbers && !numbers.has(question.number)) continue;
      if (!question.verified || !isSelectableType(typeById(question.typeId))) continue;
      state.selected.unitTest.add(unitTestKey(book.id, question.number));
      picked += 1;
    }
    if (picked) setCount(picked);
    state.curriculumView = "unit-test";
    $("curriculumStageChoices").querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.stage === "unit-test"));
  } else if (params.has("picks")) {
    // 본책 번호마다 한 문제: 유형~단계~본책 번호(「활동 1-3번」)~단원 번호. 그 단계에서 아직 못 만들면 가까운 단계로 물러선다.
    const refs = [];
    for (const item of params.get("picks").split("|").filter(Boolean)) {
      const [typeId, stageId, label = "", unitText = "", only = ""] = item.split("~");
      const generationOptions = only === "even" || only === "odd" ? { countParity: only } : null;
      const type = typeById(typeId);
      const unitIndex = unitText === "" ? book.units.findIndex((entry) => entry.typeIds.includes(typeId)) : Number(unitText);
      const unit = book.units[unitIndex];
      if (!type) continue;
      // 권별테스트에만 있는 유형(어느 단원에도 없는 것)은 단원 대조 없이 검증된 유형이면 연습 난이도로
      if (!unit) {
        if (!isSelectableType(type)) continue;
        const stage = TEXTBOOK_STAGES.find((entry) => entry.id === (stageId || "practice")) || TEXTBOOK_STAGES[2];
        refs.push({ typeId, reference: `${book.label} ${label || stage.label} · ${type.label}`, classification: questionClassificationForType(typeId), difficulty: stage.difficulty, studyStage: stage, bookRef: label });
        continue;
      }
      // 그 단계를 못 만들면 난이도가 가까운 단계부터(단원 평가의 심화 → 연습 → 유형)
      const NEAR = { concept: ["type", "practice", "advanced"], type: ["concept", "practice", "advanced"], practice: ["advanced", "type", "concept"], advanced: ["practice", "type", "concept"] };
      const stage = [stageId, ...(NEAR[stageId] || ["type", "practice", "concept", "advanced"])].map((id) => TEXTBOOK_STAGES.find((entry) => entry.id === id))
        .find((entry) => entry && isSelectableCurriculumType(type, book, unit, entry.id));
      if (!stage) continue;
      refs.push({
        typeId, unitIndex,
        reference: `${book.label} ${unit.label} · ${label || stage.label} · ${type.label}`,
        classification: questionClassificationForType(typeId),
        difficulty: stage.difficulty,
        studyStage: stage,
        bookRef: label,
        generationOptions
      });
    }
    // 오답 유사문제 시험지 짜기(원장 2026-11-17): &each=N 번호마다 N문제(1~3) · &level=basic|advanced 본책 단계보다 한 칸 쉽게/어렵게
    const each = Math.max(1, Math.min(3, Number(params.get("each")) || 1));
    const shift = { basic: -1, advanced: 1 }[params.get("level")] || 0;
    if (shift) refs.forEach((ref) => { ref.difficulty = Math.max(1, Math.min(3, ref.difficulty + shift)); });
    if (each > 1) refs.splice(0, refs.length, ...refs.flatMap((ref) => Array.from({ length: each }, () => ({ ...ref }))));
    if (refs.length) {
      state.picks = refs.slice(0, MAX_QUESTIONS);
      picked = state.picks.length;
      setCount(picked);
    }
  } else if (params.has("units")) {
    const wanted = new Set(params.get("units").split(",").map(Number));
    const pick = () => book.units.forEach((unit, unitIndex) => {
      if (!wanted.has(unitIndex)) return;
      for (const typeId of unit.typeIds) {
        // &only=<유형 id>: 본책 번호판에서 고른 한 문항의 유형만
        if (params.has("only") && typeId !== params.get("only")) continue;
        if (!isSelectableCurriculumType(typeById(typeId), book, unit)) continue;
        state.selected.curriculum.add(curriculumKey(book.id, unitIndex, typeId));
        picked += 1;
      }
    });
    pick();
    // 번호판에서 누른 문항의 유형이 그 단계에서는 아직 못 만들면(예: 3권 4단원 활동 2-2) 가까운 단계로 물러선다 — 학생이 빈 화면을 보지 않게.
    if (!picked && params.has("only")) {
      for (const fallback of ["type", "practice", "concept", "advanced"]) {
        if (fallback === state.curriculumStage) continue;
        setCurriculumStage(fallback);
        pick();
        if (picked) break;
      }
    }
    const requestedCount = Number(params.get("count"));
    if (Number.isFinite(requestedCount) && requestedCount >= 1 && requestedCount <= 50) setCount(requestedCount);
  }
  renderCurriculum();
  updateSummary();
  if (picked && params.get("build") === "1") {
    // &paper=1: 선생님 쪽 문제은행처럼 3단계 시험지(미리보기·답안 보기·문제 인쇄)로 바로 — 오답 유사문제 「시험지 만들기」
    if (params.get("paper") === "1" && !asStudent) { if (makeQuestions()) showWorksheet(); }
    else buildQuestions();
    // 인쇄해서 풀기: 글꼴·그림이 자리 잡은 뒤 인쇄 창
    if (printNow) document.fonts.ready.then(() => setTimeout(() => window.print(), 400));
  }
})();
// 문제를 못 만들었으면(고른 것이 없거나 준비 안 된 유형) 감춘 화면을 바로 걷는다 — 주소 처리(setTimeout 0 포함)가 끝난 뒤
setTimeout(() => document.documentElement.classList.remove("bank-booting"), 60);
