import "./competition/kangaroo-paper-library.js?v=20261213-4";
import "./competition/kangaroo-2024-g78-board.js?v=1";
import "./competition/kangaroo-cyprus-board-data.js?v=4";
import "./competition/kangaroo-2022-g78-board.js?v=1";
import "./competition/kangaroo-2022-g1112-board.js?v=1";
import "./competition/kangaroo-2019-g34-board.js?v=1";
import "./competition/kangaroo-2019-g56-board.js?v=2";
import "./competition/kangaroo-2019-g78-board.js?v=3";
import "./competition/kangaroo-2019-g910-board.js?v=2";
import "./competition/kangaroo-2019-g1112-board.js?v=2";
import "./competition/kangaroo-2020-g34-board.js?v=1";
import "./competition/kangaroo-2020-g56-board.js?v=1";
import "./competition/kangaroo-2020-g78-board.js?v=1";
import "./competition/kangaroo-2020-g910-board.js?v=1";
import "./competition/kangaroo-2020-g1112-board.js?v=1";
import "./competition/kangaroo-2021-g34-board.js?v=1";
import "./competition/kangaroo-2021-g56-board.js?v=1";
import "./competition/kangaroo-2021-g78-board.js?v=1";
import "./competition/kangaroo-2021-g910-board.js?v=1";
import "./competition/kangaroo-2021-g1112-board.js?v=1";
import "./competition/kangaroo-2022-g34-board.js?v=1";
import "./competition/kangaroo-2022-g56-board.js?v=1";
import "./competition/kangaroo-2022-g910-board.js?v=1";
import "./competition/kangaroo-2023-g34-board.js?v=1";
import "./competition/kangaroo-2023-g56-board.js?v=1";
import "./competition/kangaroo-2023-g78-board.js?v=1";
import "./competition/kangaroo-2023-g910-board.js?v=1";
import "./competition/kangaroo-2023-g1112-board.js?v=1";
import "./competition/kangaroo-2024-g34-board.js?v=1";
import "./competition/kangaroo-2024-g56-board.js?v=1";
import "./competition/kangaroo-2024-g910-board.js?v=1";
import "./competition/kangaroo-2024-g1112-board.js?v=1";
import "./competition/kangaroo-2026-g34-board.js?v=3";
import "./competition/kangaroo-2026-g1112-board.js?v=2";
import "./competition/kangaroo-2026-g56-board.js?v=1";
import "./competition/kangaroo-2026-g78-board.js?v=3";
import "./competition/kangaroo-2026-g910-board.js?v=3";
import "./competition/kangaroo-paper-practice.js?v=20261213-2";
import "./sasmo-worked-review.js?v=20261213-similar-practice-2";

const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
function gradeForForm(value, selectedForm) {
  const [lower, upper] = selectedForm.split("-").map(Number);
  const requested = Number(value);
  return Number.isInteger(requested) && requested >= lower && requested <= upper ? requested : lower;
}
const papers2025 = {
  "3-4": { grade: 3, hash: "62f678dbc9b63386d1efee468bcc925d0896d764b10d2795985c70530885a9c8", async lessons() {
    await import("./competition/kangaroo-2025-g34-board.js?v=1");
    return window.GFIELDKangaroo2025Grade34Board;
  } },
  "5-6": { grade: 5, hash: "625066db7206d2c5558dc6634e3c537df09c44d1da9a26150c17f1f73744bac7", async lessons() {
    await import("./competition/kangaroo-2025-g56-board.js?v=1");
    return window.GFIELDKangaroo2025Grade56Board;
  } },
  "7-8": { grade: 7, hash: "18dcf8795cbc19c064b1d94a53266c6e02894306bad695e0b5a7621676963121", async lessons() {
    await import("./competition/kangaroo-2025-g78-board.js?v=1");
    return window.GFIELDKangaroo2025Grade78Board;
  } },
  "9-10": { grade: 9, hash: "6471a57c14c57bf9855b9470f76be35f57efcec179dfa0e877290d0960555201", async lessons() {
    await import("./competition/kangaroo-2025-g910-board.js?v=1");
    return window.GFIELDKangaroo2025Grade910Board;
  } },
  "11-12": { grade: 11, hash: "c2faa3b7f6312bb8c941272f18b343bd5df053767e65703b5ddc621fbbbcdeba", async lessons() {
    await import("./competition/kangaroo-2025-g1112-board.js?v=2");
    return window.GFIELDKangaroo2025Grade1112Board;
  } }
};
function registeredPaper({ grade, hash, bytes, items }) {
  return {
    grade,
    hash,
    bytes,
    lessons() {
      return Object.fromEntries(items.map((item, index) => [index + 1, {
        title: item.title,
        hint: item.hint,
        ...item.source,
        practice: { question: item.prompt, hint: item.hint, answer: String(item.answer), solution: item.solution }
      }]));
    }
  };
}
const form = Object.hasOwn(papers2025, params.get("form")) ? params.get("form") : "5-6";
let grade = gradeForForm(params.get("grade"), form);
const requestedYear = params.get("year");
const registeredEdition = window.GFIELDKangarooPaperPractice.editionFor(requestedYear, form);
const year = registeredEdition ? Number(requestedYear) : 2025;
const paper = registeredEdition ? registeredPaper(registeredEdition) : papers2025[form];
const practicePublisher = window.GFIELDKangarooPaperPractice.editionFor(year, form)?.publisher || "us";
const exam = window.GFIELDKangarooPaperLibrary.paperFor(paper.grade, year);
const scoringPublisher = exam.officialKey ? exam.printPublisher : "us";
const practiceCompletion = window.GFIELDKangarooPaperPractice.referenceFor(year, form, 1)
  && window.GFIELDSimilarPracticeCompletion?.kangaroo(year, form, practicePublisher);
const band = form.replace("-", "–");
const chineseBand = { "3-4": "三至四", "5-6": "五至六", "7-8": "七至八", "9-10": "九至十", "11-12": "十一至十二" }[form];
const edition = scoringPublisher === "mawhiba"
  ? { ko: "사우디판", en: "Mawhiba edition", "zh-Hans": "沙特版" }
  : scoringPublisher === "cyprus" ? { ko: "키프로스판", en: "Cyprus edition", "zh-Hans": "塞浦路斯版" } : null;
const copy = {
  ko: ["언어", "원본 시험지 PDF를 불러오면 문제 위에 그림판서가 나옵니다.", "시험지 PDF 불러오기", "시험지 열기", "그림판서", "불러오는 중", `${year} Grade ${band} ${edition?.ko ?? "원본"} 시험지 PDF를 선택해 주세요.`, "시험지를 표시하지 못했습니다. 다시 불러와 주세요.", "결과로 돌아가기"],
  en: ["Language", "Load the exam PDF to see the worked steps marked on each question.", "Load exam PDF", "Open exam paper", "Worked solutions", "Loading the paper…", `Choose the ${year} Grade ${band} ${edition?.en ?? "original"} exam PDF.`, "The paper could not be displayed. Please load it again.", "Return to results"],
  "zh-Hans": ["语言", "载入原版试卷 PDF 后，可以在题目上查看分步板书。", "载入试卷 PDF", "打开试卷", "图解板书", "正在载入试卷……", `请选择${year}年${chineseBand}年级${edition?.["zh-Hans"] ?? "原版"}试卷 PDF。`, "无法显示试卷，请重新载入。", "返回结果"]
};
const source = $("kangaroo-paper-source");
const input = $("kangaroo-paper-file");
const loadButton = $("kangaroo-paper-open");
const openButton = $("kangaroo-board-open");
const statusNode = $("kangaroo-paper-status");
const languages = $("kangaroo-paper-languages");
const embedded = /^https?:$/.test(location.protocol) && params.get("embedded") === "1" && window.parent !== window;
const setupCloseButton = document.createElement("button");
setupCloseButton.type = "button";
setupCloseButton.className = "kangaroo-embedded-close";
setupCloseButton.hidden = !embedded;
document.querySelector("main.kangaroo-paper").prepend(setupCloseButton);
setupCloseButton.addEventListener("click", () => {
  if (embedded) window.parent.postMessage({ type: "gfield:kangaroo-board-close" }, location.origin);
});
let locale = Object.hasOwn(copy, params.get("locale")) ? params.get("locale") : "ko";
const requestedNumber = Number(params.get("number"));
let number = Number.isInteger(requestedNumber) && requestedNumber >= 1 && requestedNumber <= (form === "3-4" ? 24 : 30) ? requestedNumber : 1;
let task;
let pdf;
let board;
let boardDialog;
let boardPromise;
let statusIndex;

source.href = exam.printEditionUrl || exam.paperUrl;

function updateUrl() {
  const url = new URL(location.href);
  url.searchParams.set("locale", locale);
  url.searchParams.set("number", number);
  url.searchParams.set("grade", String(grade));
  history.replaceState(null, "", url);
}

function updateLabels() {
  const [language, intro, load, paper, worked] = copy[locale];
  const title = edition ? `${exam.title} · ${edition[locale]}` : exam.title;
  document.title = title;
  $("kangaroo-worked-title").textContent = title;
  languages.setAttribute("aria-label", language);
  document.documentElement.lang = { ko: "ko", en: "en-SG", "zh-Hans": "zh-Hans-SG" }[locale];
  $("kangaroo-paper-intro").textContent = intro;
  loadButton.textContent = load;
  source.textContent = paper;
  openButton.textContent = worked;
  statusNode.textContent = copy[locale][statusIndex] || "";
  setupCloseButton.textContent = copy[locale][8];
  setupCloseButton.hidden = !embedded;
  statusNode.toggleAttribute("data-error", statusIndex >= 6);
  for (const label of languages.querySelectorAll("button")) {
    label.setAttribute("aria-pressed", String(label.dataset.locale === locale));
  }
}

function selectLocale(value) {
  locale = value;
  updateLabels();
  updateUrl();
}

function inlineFractions(target, text) {
  const namespace = "http://www.w3.org/1998/Math/MathML";
  let start = 0;
  target.replaceChildren();
  for (const match of text.matchAll(/(\d+)\/(\d+)/gu)) {
    target.append(text.slice(start, match.index));
    const math = document.createElementNS(namespace, "math");
    const fraction = document.createElementNS(namespace, "mfrac");
    for (const value of match.slice(1)) {
      const term = document.createElementNS(namespace, "mn");
      term.textContent = value;
      fraction.append(term);
    }
    math.append(fraction);
    target.append(math);
    start = match.index + match[0].length;
  }
  target.append(text.slice(start));
}

async function getBoard() {
  if (board) return board;
  if (boardPromise) return boardPromise;
  boardPromise = (async () => {
    const response = await fetch("./sasmo-real-paper.html?v=20261213-similar-practice-1");
    if (!response.ok) throw Error("board unavailable");
    const doc = new DOMParser().parseFromString(await response.text(), "text/html");
    const template = doc.querySelector("dialog#paper-board");
    if (!template) throw Error("missing board");
    const dialog = document.importNode(template, true);
    dialog.classList.add("kangaroo-worked-board");
    boardDialog = dialog;
    if (embedded) dialog.addEventListener("close", () => {
      window.parent.postMessage({ type: "gfield:kangaroo-board-close" }, location.origin);
    });
    document.body.append(dialog);
    const kangarooPractice = window.GFIELDKangarooPaperPractice;
    const completionOptions = practiceCompletion ? {
      hasPracticed(question) { return Boolean(pdf && practiceCompletion.has(question)); },
      onPracticeCorrect(question) { return Boolean(pdf && practiceCompletion.mark(question)); }
    } : {};
    board = window.GFIELDSASMOPaperBoard.create(dialog, locale, {
      ...completionOptions,
      formatText: inlineFractions,
      normalizeAnswer: kangarooPractice.normalizeAnswer,
      answerInputMode: kangarooPractice.answerInputMode,
      invalidAnswer: kangarooPractice.invalidAnswer,
      onLocale: selectLocale,
      renderStudyLink({ link, question: currentQuestion, locale: boardLocale, isFinalStep, isBoardMode, rasterReady }) {
        link.removeAttribute("href");
        link.removeAttribute("aria-label");
        link.textContent = "";
        if (!isFinalStep || !isBoardMode || !rasterReady || scoringPublisher !== practicePublisher
          || exam.officialKey?.voidedQuestions?.includes(currentQuestion)) return false;
        const reference = kangarooPractice.referenceFor(year, form, currentQuestion);
        const tag = reference && window.GFIELDKangarooStudyTags?.tagFor(year, form, scoringPublisher, currentQuestion, reference.sourceConcepts);
        const related = tag && window.GFIELDConceptPaths?.studyForTags([tag]);
        if (!related) return false;
        const destination = new URL(related.node.href, location.href);
        const source = new URLSearchParams({ sourceProgram: "kangaroo", sourceYear: String(year), sourceForm: form,
          sourceQuestions: String(currentQuestion), study: "1", studyGrade: String(grade),
          conceptPath: related.path.id, conceptNode: related.node.id, locale: boardLocale || "ko" });
        for (const [key, value] of source) destination.searchParams.set(key, value);
        const displayLocale = boardLocale === "en-SG" ? "en" : boardLocale;
        const title = related.node.title[displayLocale] || related.node.title.ko;
        const label = displayLocale === "en" ? "Study" : displayLocale === "zh-Hans" ? "教材" : "교재";
        const newTab = displayLocale === "en" ? "opens in a new tab" : displayLocale === "zh-Hans" ? "在新标签页打开" : "새 탭에서 열기";
        link.href = destination.pathname + destination.search + destination.hash;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = `${label} · ${title}\u00a0↗`;
        link.setAttribute("aria-label", `${label} · ${title} (${newTab})`);
        return true;
      },
      onQuestion(value) { number = value; updateUrl(); }
    });
    if (practiceCompletion) window.GFIELDSimilarPracticeCompletion.subscribe(() => board?.refreshPracticeStatus());
    return board;
  })();
  try {
    return await boardPromise;
  } finally {
    boardPromise = undefined;
  }
}

async function showBoard() {
  if (!pdf) {
    loadButton.focus();
    return;
  }
  const [currentBoard, lessons] = await Promise.all([getBoard(), paper.lessons()]);
  currentBoard.setLocale(locale);
  const questionSelector = `[data-board="questions"] button[data-question="${number}"]`;
  if (boardDialog.open) {
    boardDialog.querySelector(questionSelector)?.click();
  } else {
    currentBoard.open({ title: exam.title, pdf, lessons,
      ...(registeredEdition && { answer: question => exam.officialKey?.voidedQuestions?.includes(question) ? "" : lessons[question]?.answer }) }, number);
  }
  if (embedded) boardDialog.querySelector(questionSelector)?.focus();
}

languages.addEventListener("click", event => {
  if (event.target.dataset.locale) selectLocale(event.target.dataset.locale);
});

window.addEventListener("message", event => {
  if (!embedded || event.origin !== location.origin || event.source !== window.parent) return;
  const message = event.data;
  if (!message || typeof message !== "object" || message.type !== "gfield:kangaroo-board-open") return;
  if (!Object.hasOwn(copy, message.locale)) return;
  const maxNumber = form === "3-4" ? 24 : 30;
  if (!Number.isInteger(message.number) || message.number < 1 || message.number > maxNumber) return;
  grade = gradeForForm(message.grade ?? grade, form);
  selectLocale(message.locale);
  number = message.number;
  updateUrl();
  if (!pdf) {
    loadButton.focus();
    return;
  }
  showBoard().catch(() => {
    statusIndex = 7;
    updateLabels();
  });
});
if (embedded) window.addEventListener("keydown", event => {
  if (event.key !== "Escape" || event.defaultPrevented || boardDialog?.open) return;
  event.preventDefault();
  setupCloseButton.click();
});
loadButton.addEventListener("click", () => input.click());
openButton.addEventListener("click", async () => {
  try {
    await showBoard();
    statusIndex = undefined;
  }
  catch {
    statusIndex = 7;
  }
  updateLabels();
});
input.addEventListener("change", async () => {
  const [file] = input.files;
  input.value = "";
  if (!file) return;
  loadButton.disabled = true;
  openButton.disabled = true;
  statusIndex = 5;
  updateLabels();
  let candidate;
  try {
    if (paper.bytes ? file.size !== paper.bytes : file.size > 8 * 1024 * 1024) throw Error("paper-mismatch");
    const bytes = await file.arrayBuffer();
    const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    if (Array.from(hash, byte => byte.toString(16).padStart(2, "0")).join("") !== paper.hash) throw Error("paper-mismatch");
    const pdfjs = await import("./vendor/pdfjs/pdf.min.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("./vendor/pdfjs/pdf.worker.min.mjs", import.meta.url).href;
    candidate = pdfjs.getDocument({ data: bytes, isEvalSupported: false,
      standardFontDataUrl: new URL("./vendor/pdfjs/standard_fonts/", import.meta.url).href });
    const original = await candidate.promise;
    if (task) await task.destroy();
    task = candidate;
    pdf = original;
    candidate = null;
    openButton.hidden = false;
    await showBoard();
    statusIndex = undefined;
  } catch (error) {
    if (candidate) await candidate.destroy();
    statusIndex = error.message === "paper-mismatch" ? 6 : 7;
  } finally {
    loadButton.disabled = false;
    openButton.disabled = false;
    updateLabels();
  }
});
updateLabels();
if (embedded) window.parent.postMessage({ type: "gfield:kangaroo-board-ready" }, location.origin);
