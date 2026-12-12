(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDAMCOriginalPaperLibrary = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // GFIELD stores routes and metadata for contest material hosted elsewhere.
  const archives = Object.freeze({
    amc8: Object.freeze({ title: "AMC 8", years: Object.freeze(Array.from({ length: 42 }, function (_, index) { return 2026 - index; }).filter(function (year) { return year !== 2021; })), forms: Object.freeze([""]), archiveUrl: "https://live.poshenloh.com/past-contests", path: "amc8" }),
    amc10: Object.freeze({ title: "AMC 10", years: Object.freeze(Array.from({ length: 27 }, function (_, index) { return 2026 - index; })), forms: Object.freeze(["A", "B"]), archiveUrl: "https://live.poshenloh.com/past-contests", path: "amc10" }),
    amc12: Object.freeze({ title: "AMC 12", years: Object.freeze(Array.from({ length: 77 }, function (_, index) { return 2026 - index; })), forms: Object.freeze(["A", "B"]), archiveUrl: "https://live.poshenloh.com/past-contests", path: "amc12" }),
    aime: Object.freeze({ title: "AIME", years: Object.freeze(Array.from({ length: 44 }, function (_, index) { return 2026 - index; })), forms: Object.freeze(["I", "II"]), archiveUrl: "https://live.poshenloh.com/past-contests", path: "aime" })
  });
  function archiveFor(programId) { return Object.hasOwn(archives, programId) ? archives[programId] : null; }

  function formsFor(programId, year) {
    const archive = archiveFor(programId);
    const selectedYear = Number(year);
    if (!archive || !archive.years.includes(selectedYear)) return Object.freeze([]);
    if (programId === "amc8" || programId === "aime" && selectedYear <= 1999 || (programId === "amc10" || programId === "amc12") && selectedYear <= 2001) return Object.freeze([""]);
    if ((programId === "amc10" || programId === "amc12") && selectedYear === 2021) return Object.freeze(["A", "B", "C", "D"]);
    return programId === "aime" ? Object.freeze(["I", "II"]) : Object.freeze(["A", "B"]);
  }

  function studyYearsFor(programId) { const archive = archiveFor(programId); return archive ? Object.freeze(archive.years.slice(0, 8)) : Object.freeze([]); }

  function contestCount(programId) {
    const archive = archiveFor(programId);
    return archive ? archive.years.reduce(function (total, year) { return total + formsFor(programId, year).length; }, 0) : 0;
  }

  function formatFor(programId, year, form) {
    const archive = archiveFor(programId);
    const selectedYear = Number(year);
    if (!archive || !archive.years.includes(selectedYear)) return null;
    if (programId === "amc12" && selectedYear < 2000) {
      const itemCount = selectedYear < 1960 ? 50 : selectedYear < 1968 ? 40 : selectedYear < 1974 ? 35 : 30;
      const durationMinutes = selectedYear < 1974 ? null : selectedYear < 1977 ? 80 : 90;
      const scoring = selectedYear < 1974 ? null : selectedYear < 1977
        ? Object.freeze({ correct: 5, wrong: -1, blank: 0, max: 150, label: "AHSME 원본 점수" })
        : selectedYear < 1986
          ? Object.freeze({ base: 30, correct: 4, wrong: -1, blank: 0, max: 150, label: "AHSME 원본 점수" })
          : Object.freeze({ correct: 5, wrong: 0, blank: 2, max: 150, label: "AHSME 원본 점수" });
      return Object.freeze({ title: selectedYear < 2000 ? "AHSME" : "AMC 12", itemCount: itemCount, durationMinutes: durationMinutes, scoring: scoring, rawOnly: selectedYear < 1974, formatNote: selectedYear < 1974 ? "초기 회차는 문항별 배점이 달라 정답 개수만 집계합니다." : "해당 연도 AHSME 배점 기준으로 계산합니다." });
    }
    if (programId === "amc12" || programId === "amc10") {
      const scoring = selectedYear < 2002
        ? Object.freeze({ correct: 6, wrong: 0, blank: 2, max: 150, label: `${archive.title} 원본 점수` })
        : selectedYear < 2007
          ? Object.freeze({ correct: 6, wrong: 0, blank: 2.5, max: 150, label: `${archive.title} 원본 점수` })
          : Object.freeze({ correct: 6, wrong: 0, blank: 1.5, max: 150, label: `${archive.title} 원본 점수` });
      const selectedForm = String(form || "").toUpperCase();
      const scoreAdjustment = programId === "amc12" && selectedYear === 2025 && selectedForm === "A"
        ? Object.freeze({ pointsByQuestion: Object.freeze({ 25: 6 }), note: "2025 AMC 12A 25번은 무효 문항입니다. 공식 점수에는 답과 관계없이 6점을 반영합니다. 풀이 기록은 학습용으로 따로 확인하세요.", sourceUrl: "https://live.poshenloh.com/past-contests/amc12/2025A/problem/25" })
        : null;
      return Object.freeze({ title: archive.title, itemCount: 25, durationMinutes: 75, scoring: scoring, scoreAdjustment: scoreAdjustment, rawOnly: false, sourceStatus: "maa-authorized-live-archive", formatNote: scoreAdjustment ? scoreAdjustment.note : "해당 연도 공식 배점으로 계산합니다." });
    }
    if (programId === "amc8") {
      const title = selectedYear < 1999 ? "AJHSME" : archive.title;
      return Object.freeze({ title: title, itemCount: 25, durationMinutes: 40, scoring: Object.freeze({ correct: 1, wrong: 0, blank: 0, max: 25, label: `${title} 정답 수` }), rawOnly: false, formatNote: "정답 수로 표시합니다." });
    }
    if (programId === "aime") return Object.freeze({ title: archive.title, itemCount: 15, durationMinutes: 180, scoring: Object.freeze({ correct: 1, wrong: 0, blank: 0, max: 15, label: "AIME 원본 정답 수" }), rawOnly: false, formatNote: "정답 수로 표시합니다." });
    return null;
  }

  function archiveRoute(programId, year, form) {
    const archive = archiveFor(programId);
    const selectedYear = Number(year);
    if (!archive || !archive.years.includes(selectedYear)) return archive ? archive.archiveUrl : "";
    const formId = String(form || "").toUpperCase();
    if (!formsFor(programId, year).includes(formId)) return "";
    const suffix = formId;
    return `https://live.poshenloh.com/past-contests/${archive.path}/${Number(year)}${suffix}`;
  }

  const seasons = Object.freeze({
    spring: Object.freeze({ ko: "봄", en: "Spring", "zh-Hans": "春季" }),
    fall: Object.freeze({ ko: "가을", en: "Fall", "zh-Hans": "秋季" })
  });
  const seasonalForms = Object.freeze({
    A: Object.freeze({ letter: "A", season: "spring" }),
    B: Object.freeze({ letter: "B", season: "spring" }),
    C: Object.freeze({ letter: "A", season: "fall" }),
    D: Object.freeze({ letter: "B", season: "fall" })
  });

  function seasonalForm(programId, year, form) {
    const code = String(form || "").toUpperCase();
    return Number(year) === 2021 && (programId === "amc10" || programId === "amc12") && Object.hasOwn(seasonalForms, code)
      ? seasonalForms[code] : null;
  }

  function seasonName(session, locale) {
    const labels = seasons[session.season];
    return labels[locale === "en-SG" ? "en" : locale] || labels.ko;
  }

  function formLabel(programId, year, form, locale = "ko") {
    const code = String(form || "").toUpperCase();
    if (!code) return locale === "zh-Hans" ? "单场试卷" : locale.startsWith("en") ? "Single paper" : "단일 시험지";
    const session = seasonalForm(programId, year, code);
    const letter = session ? session.letter : code;
    const suffix = locale === "zh-Hans" ? "卷" : locale.startsWith("en") ? "" : "형";
    return letter + suffix + (session ? " · " + seasonName(session, locale) : "");
  }

  function paperTitle(programId, year, form, locale = "ko") {
    const code = String(form || "").toUpperCase();
    if (!formsFor(programId, year).includes(code)) return "";
    if (programId === "aime" && Number(year) === 2020 && code === "II") return "2020 AOIME";
    const session = seasonalForm(programId, year, code);
    const name = [Number(year), formatFor(programId, year, code).title, session ? session.letter : code].filter(Boolean).join(" ");
    return name + (session ? " · " + seasonName(session, locale) : "");
  }

  function printRoute(programId, year, form) {
    const route = archiveRoute(programId, year, form);
    if (!route || route === "https://live.poshenloh.com/past-contests") return "";
    const archive = archiveFor(programId);
    const contestId = route.slice(route.lastIndexOf("/") + 1);
    return `https://live.poshenloh.com/images/past-contests/pdf/${archive.path}-${contestId}-exam.pdf`;
  }

  const officialBooklets = Object.freeze({
    "amc8:2023:": Object.freeze({
      problems: "https://maa.org/wp-content/uploads/2024/08/2023-Problems-AMC8-PDF.pdf",
      solutions: "https://maa.org/wp-content/uploads/2024/08/2023_AMC8_Solutions_.pdf"
    }),
    "amc10:2021:A": Object.freeze({
      problems: "https://drive.google.com/file/d/1R1Z3utrq_DOufr2T2bFJawHMBOjO5QKM/view",
      solutions: "https://www.isinj.com/mt-amc10/2021-AMC-10A-Solutions%28spring%29.pdf"
    }),
    "amc10:2021:C": Object.freeze({
      problems: "https://www.isinj.com/mt-amc10/2021-AMC-10A-Problems%28fall%29.pdf",
      solutions: "https://www.isinj.com/mt-amc10/2021-AMC-10A-Solutions%28fall%29.pdf"
    }),
    "amc10:2021:D": Object.freeze({
      problems: "https://www.isinj.com/mt-amc10/2021-AMC-10B-Problems%28fall%29.pdf"
    }),
    "amc10:2022:A": Object.freeze({
      problems: "https://maa.org/wp-content/uploads/2024/08/2022_AMC10A-Problems.pdf",
      solutions: "https://maa.org/wp-content/uploads/2024/08/2022-AMC-10A-solutions.pdf"
    }),
    "amc10:2022:B": Object.freeze({
      problems: "https://www.isinj.com/mt-amc10/2022-AMC-10B-Problems.pdf"
    }),
    "amc10:2026:A": Object.freeze({
      problems: "https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-10A-Paper.pdf"
    }),
    "amc10:2026:B": Object.freeze({
      problems: "https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-10B-Paper.pdf"
    }),
    "amc12:2026:A": Object.freeze({
      problems: "https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-12A-Paper.pdf"
    }),
    "amc12:2026:B": Object.freeze({
      problems: "https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-12B-Paper.pdf"
    }),
    "aime:2019:I": Object.freeze({
      solutions: "https://www.isinj.com/mt-aime/2019AIME-ISolutions.pdf"
    }),
    "aime:2020:I": Object.freeze({
      problems: "https://www.isinj.com/mt-aime/2020AIME-IProblems.pdf"
    }),
    "aime:2020:II": Object.freeze({
      solutions: "https://www.isinj.com/mt-aime/2020AOIME-IISolutions.pdf"
    }),
    "aime:2021:I": Object.freeze({
      solutions: "https://www.isinj.com/mt-aime/2021AIME-ISolutions.pdf"
    }),
    // The archive PDF includes the answer table. Link to it only from the solutions entry.
    "aime:2022:II": Object.freeze({
      solutions: "https://hdgmvietnam.org/wp-content/uploads/2024/05/De-thi-kem-dap-an-chinh-thuc-ky-thi-Toan-hoc-Hoa-Ky-AIME.pdf#page=11"
    })
  });

  function officialBookletFor(programId, year, form) {
    if (!formsFor(programId, year).includes(String(form || "").toUpperCase())) return null;
    const key = [programId, Number(year), String(form || "").toUpperCase()].join(":");
    return Object.hasOwn(officialBooklets, key) ? officialBooklets[key] : null;
  }

  function answerRoute(programId, year, form) {
    const route = archiveRoute(programId, year, form);
    return route && route !== "https://live.poshenloh.com/past-contests" ? `${route}/answers` : "";
  }

  function solutionsRoute(programId, year, form) {
    const route = archiveRoute(programId, year, form);
    return route && route !== "https://live.poshenloh.com/past-contests" ? `${route}/solutions` : "";
  }

  function problemRoute(programId, year, form, questionNumber) {
    const selectedYear = Number(year);
    const format = formatFor(programId, year);
    const number = Number(questionNumber);
    if (!format || !Number.isInteger(number) || number < 1 || number > format.itemCount) return "";
    const selectedForm = String(form || "").toUpperCase();
    if (!formsFor(programId, year).includes(selectedForm)) return "";
    const route = archiveRoute(programId, year, form);
    return route && route !== "https://live.poshenloh.com/past-contests" ? `${route}/problem/${number}` : "";
  }

  function chineseStudyRoute(programId, year, form, questionNumber) {
    if (!studyYearsFor(programId).includes(Number(year))) return "";
    const route = questionNumber === undefined
      ? archiveRoute(programId, year, form)
      : problemRoute(programId, year, form, questionNumber);
    return route ? route.replace("/past-contests/", "/zh/past-contests/") : "";
  }

  return Object.freeze({ schemaVersion: "2.5.0", archives: archives, archiveFor: archiveFor, studyYearsFor: studyYearsFor, formsFor: formsFor, contestCount: contestCount, seasonalForm: seasonalForm, formLabel: formLabel, paperTitle: paperTitle, archiveRoute: archiveRoute, printRoute: printRoute, officialBookletFor: officialBookletFor, answerRoute: answerRoute, solutionsRoute: solutionsRoute, problemRoute: problemRoute, chineseStudyRoute: chineseStudyRoute, formatFor: formatFor });
});
