(function () {
  "use strict";
  const params = new URLSearchParams(location.search);
  if (params.get("study") !== "1") return;
  const requestedGrade = Number(params.get("studyGrade"));
  const grade = Number.isInteger(requestedGrade) && requestedGrade >= 3 && requestedGrade <= 12 ? requestedGrade : 7;
  const locale = params.get("locale") === "en-SG" ? "en" : ["ko", "en", "zh-Hans"].includes(params.get("locale")) ? params.get("locale") : "ko";
  const bar = document.createElement("div");
  bar.className = "study-return-bar screen-only";
  const link = document.createElement("a");
  link.id = "study-return-link";
  const roadmapPath = location.pathname.endsWith("/prototypes/study-desk.html") ? "../boarding-roadmap.html" : "./boarding-roadmap.html";
  link.href = roadmapPath + "?grade=" + grade + "&locale=" + encodeURIComponent(locale) + "#my-study";
  const returnUrl = new URL(link.href, location.href);
  ["conceptPath", "conceptNode"].forEach(function (key) {
    const value = params.get(key);
    if (/^[a-z0-9-]{1,64}$/.test(value || "")) returnUrl.searchParams.set(key, value);
  });
  const evidencePatterns = { sourceProgram: /^(amc8|amc10|amc12|aime)$/, sourceYear: /^\d{4}$/, sourceForm: /^(A|B|C|D|I|II)?$/, sourceQuestions: /^\d{1,2}(,\d{1,2}){0,24}$/ };
  const kangarooSourceFields = ["sourceProgram", "sourceYear", "sourceForm", "sourceQuestions"];
  function validKangarooSource() {
    if (kangarooSourceFields.some(key => params.getAll(key).length !== 1)
        || params.getAll("studyGrade").length !== 1 || !/^(?:[3-9]|1[0-2])$/.test(params.get("studyGrade"))) return false;
    const yearText = params.get("sourceYear");
    const year = Number(yearText);
    const band = grade % 2 ? grade : grade - 1;
    const maximum = grade <= 4 ? 24 : 30;
    return /^\d{4}$/.test(yearText) && year >= 2019 && year <= 2026
      && params.get("sourceForm") === band + "-" + (band + 1)
      && /^(?:[1-9]|[12]\d|30)$/.test(params.get("sourceQuestions"))
      && Number(params.get("sourceQuestions")) <= maximum;
  }
  if (params.get("sourceProgram") === "kangaroo") {
    if (validKangarooSource()) {
      kangarooSourceFields.forEach(function (key) { returnUrl.searchParams.set(key, params.get(key)); });
      if (grade <= 4) returnUrl.searchParams.set("program", "kangaroo");
    }
  } else {
    Object.entries(evidencePatterns).forEach(function (entry) {
      if (params.has(entry[0]) && entry[1].test(params.get(entry[0]))) returnUrl.searchParams.set(entry[0], params.get(entry[0]));
    });
  }
  let renderedLocale;
  function setReturnLocale(value) {
    const selected = ["ko", "en", "zh-Hans"].includes(value) ? value : locale;
    if (selected === renderedLocale) return;
    renderedLocale = selected;
    returnUrl.searchParams.set("locale", selected);
    link.href = returnUrl.href;
    link.textContent = selected === "en" ? "← Back to my study" : selected === "zh-Hans" ? "← 返回我的学习" : "← 내 공부로 돌아가기";
  }
  setReturnLocale(locale);
  function activeLocale() {
    const board = document.getElementById("study-board-window");
    return board?.open && ["ko", "en", "zh-Hans"].includes(board.lang) ? board.lang : document.documentElement.lang;
  }
  const refreshLocale = () => setReturnLocale(activeLocale());
  new MutationObserver(refreshLocale)
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  const board = document.getElementById("study-board-window");
  if (board) new MutationObserver(refreshLocale).observe(board, { attributes: true, attributeFilter: ["lang"] });
  bar.append(link);
  const isVisible = element => {
    if (!element || element.closest("[hidden]")) return false;
    const style = getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden" && style.visibility !== "collapse"
      && [...element.getClientRects()].some(rect => rect.width > 0 && rect.height > 0);
  };
  const header = [...document.querySelectorAll("header")].find(isVisible);
  if (header) header.after(bar);
  else {
    const practiceView = document.querySelector("#practice-view");
    (isVisible(practiceView) ? practiceView : document.body).prepend(bar);
  }
  const style = document.createElement("style");
  style.textContent = ".study-return-bar{padding:6px max(16px,calc((100% - 1160px)/2));background:#f5f0fa}.study-return-bar a{display:inline-flex;align-items:center;min-height:44px;color:#60418f;font:inherit;font-weight:700;text-decoration:none}.study-return-bar a:focus-visible{outline:3px solid #60418f;outline-offset:2px}@media print{.study-return-bar{display:none!important}}";
  document.head.append(style);
})();
