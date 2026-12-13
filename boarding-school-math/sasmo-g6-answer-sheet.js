(function () {
  "use strict";
  const params = new URLSearchParams(window.location.search);
  const years = params.getAll("year");
  const rawYear = years.length === 1 ? years[0] : "";
  const catalog = window.GFIELDSASMOMockCatalog;
  const form = catalog?.availableFor("G6").find(function (entry) { return String(entry.year) === rawYear; });
  const valid = /^(?:2019|2020|2021|2022|2023|2024|2025|2026)$/u.test(rawYear);
  const locales = params.getAll("locale");
  const rawLocale = locales.length === 1 ? locales[0] : "ko";
  const locale = rawLocale === "en-SG" ? "en" : ["ko", "en", "zh-Hans"].includes(rawLocale) ? rawLocale : "ko";
  const audienceValues = params.getAll("audience");
  const audience = audienceValues.length === 1 && ["student", "teacher"].includes(audienceValues[0]) ? audienceValues[0] : "student";
  const studyValid = params.getAll("study").length === 1 && params.get("study") === "1"
    && params.getAll("studyGrade").length === 1 && /^(?:[3-9]|1[0-2])$/u.test(params.get("studyGrade") || "");
  const studyGrade = studyValid ? params.get("studyGrade") : "";
  const copy = {
    ko: { title: "SASMO {year} Grade 6 A4 답안지 | GFIELD", archive: "기출 자료실로", skip: "본문으로 바로 가기", tools: "페이지 도구", language: "언어 선택", invalidTitle: "SASMO Grade 6 답안지", invalid: "연도를 확인할 수 없습니다. 기출 자료실에서 연도를 선택하세요.", print: "답안지 인쇄", printAria: "A4 답안지 인쇄", score: "답안 입력·채점", heading: "{year} SASMO · Grade 6", name: "이름", date: "날짜", mc: "객관식 1–15", short: "단답형 16–25", foot: "지필드 연습용 답안지" },
    en: { title: "SASMO {year} Grade 6 A4 answer sheet | GFIELD", archive: "Back to past papers", skip: "Skip to main content", tools: "Page tools", language: "Choose language", invalidTitle: "SASMO Grade 6 answer sheet", invalid: "The year could not be verified. Choose a year from the past-paper archive.", print: "Print answer sheet", printAria: "Print A4 answer sheet", score: "Enter answers and score", heading: "{year} SASMO · Grade 6", name: "Name", date: "Date", mc: "Multiple choice 1–15", short: "Short answer 16–25", foot: "Gfield practice answer sheet" },
    "zh-Hans": { title: "SASMO {year} 小六 A4 答题纸 | GFIELD", archive: "返回历年试题", skip: "跳转至正文", tools: "页面工具", language: "选择语言", invalidTitle: "SASMO 小六答题纸", invalid: "无法核实年份。请从历年试题资料库选择年份。", print: "打印答题纸", printAria: "打印A4答题纸", score: "填写答案并批改", heading: "{year} SASMO · 小六", name: "姓名", date: "日期", mc: "选择题 1–15", short: "简答题 16–25", foot: "Gfield练习答题纸" }
  }[locale];
  const archive = new URL("./sasmo.html", window.location.href);
  archive.searchParams.set("grade", "6");
  archive.searchParams.set("locale", locale);
  archive.searchParams.set("audience", audience);
  if (valid) archive.searchParams.set("year", rawYear);
  if (studyValid) { archive.searchParams.set("study", "1"); archive.searchParams.set("studyGrade", studyGrade); }
  archive.hash = "past-papers";
  const archiveLink = document.getElementById("archive-link");
  archiveLink.href = archive.href;
  function setText(id, value) { document.getElementById(id).textContent = value; }
  setText("archive-link", copy.archive);
  document.querySelector(".skip-link").textContent = copy.skip;
  document.querySelector(".page-tools").setAttribute("aria-label", copy.tools);
  document.getElementById("language-control").setAttribute("aria-label", copy.language);
  setText("print-button", copy.print);
  document.getElementById("print-button").setAttribute("aria-label", copy.printAria);
  setText("route-notice", copy.invalid);
  const notice = document.getElementById("route-notice");
  const sheet = document.getElementById("worksheet");
  const printButton = document.getElementById("print-button");
  notice.hidden = valid;
  sheet.hidden = !valid;
  printButton.hidden = !valid;
  document.getElementById("main-title").hidden = valid;
  document.title = copy.title.replace("{year}", valid ? rawYear : "");
  document.documentElement.lang = locale === "zh-Hans" ? "zh-Hans-SG" : locale === "en" ? "en-SG" : "ko";
  document.getElementById("main-title").textContent = copy.invalidTitle;
  if (valid) {
    document.getElementById("sheet-title").textContent = copy.heading.replace("{year}", rawYear);
    setText("name-label", copy.name);
    setText("date-label", copy.date);
    setText("choice-title", copy.mc);
    setText("write-title", copy.short);
    setText("sheet-foot", copy.foot);
  }
  document.querySelectorAll("[data-locale]").forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.dataset.locale === locale));
    button.addEventListener("click", function () {
      const url = new URL(window.location.href);
      url.search = "";
      if (years.length === 1) url.searchParams.set("year", years[0]);
      url.searchParams.set("locale", button.dataset.locale);
      if (audienceValues.length === 1 && ["student", "teacher"].includes(audienceValues[0])) url.searchParams.set("audience", audience);
      if (studyValid) { url.searchParams.set("study", "1"); url.searchParams.set("studyGrade", studyGrade); }
      window.location.assign(url.href);
    });
  });
  if (valid) {
    const choiceList = document.getElementById("choice-list");
    for (let number = 1; number <= 15; number += 1) {
      const row = document.createElement("li");
      row.value = number;
      const label = document.createElement("span");
      label.className = "question-number";
      label.textContent = String(number);
      const marks = document.createElement("span");
      marks.className = "choice-marks";
      for (const letter of ["A", "B", "C", "D", "E"]) {
        const mark = document.createElement("span");
        mark.className = "choice-mark";
        mark.textContent = letter;
        marks.append(mark);
      }
      row.append(label, marks);
      choiceList.append(row);
    }
    const writeList = document.getElementById("write-list");
    for (let number = 16; number <= 25; number += 1) {
      const row = document.createElement("li");
      row.value = number;
      const label = document.createElement("span");
      label.className = "question-number";
      label.textContent = String(number);
      const line = document.createElement("span");
      line.className = "write-line";
      line.setAttribute("aria-hidden", "true");
      row.append(label, line);
      writeList.append(row);
    }
    const score = document.getElementById("score-link");
    const scoreUrl = new URL("./sasmo-real-paper.html", window.location.href);
    scoreUrl.searchParams.set("year", rawYear);
    scoreUrl.searchParams.set("locale", locale);
    scoreUrl.searchParams.set("audience", audience);
    if (studyValid) { scoreUrl.searchParams.set("study", "1"); scoreUrl.searchParams.set("studyGrade", studyGrade); }
    score.textContent = copy.score;
    score.setAttribute("aria-label", copy.score);
    score.target = "_blank";
    score.rel = "noopener";
    score.hidden = !form;
    if (form) score.href = scoreUrl.href;
    else score.removeAttribute("href");
  }
  printButton.addEventListener("click", function () { if (valid) window.print(); });
})();
