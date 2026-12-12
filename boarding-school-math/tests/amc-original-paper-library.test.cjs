"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const library = require("../competition/amc-original-paper-library.js");

test("year and form routes preserve LIVE archives including all four 2026 forms", function () {
  assert.equal(library.archiveFor("amc8").years.length, 41);
  assert.equal(library.archiveFor("amc8").years[0], 2026);
  assert.equal(library.archiveFor("amc8").years.at(-1), 1985);
  assert.equal(library.archiveFor("amc8").years.includes(2021), false);
  assert.equal(library.contestCount("amc8"), 41);
  assert.equal(library.archiveFor("amc10").years.length, 27);
  assert.equal(library.contestCount("amc10"), 54);
  assert.equal(library.archiveFor("amc12").years.length, 77);
  assert.equal(library.archiveFor("amc12").years.at(-1), 1950);
  assert.equal(library.contestCount("amc12"), 104);
  assert.equal(library.archiveFor("aime").years.length, 44);
  assert.equal(library.archiveFor("aime").years[0], 2026);
  assert.equal(library.archiveFor("aime").years.at(-1), 1983);
  assert.equal(library.archiveFor("aime").years.filter((year) => year >= 2000).length * 2 + library.archiveFor("aime").years.filter((year) => year <= 1999).length, 71);
  assert.equal(library.archiveRoute("amc8", 2023), "https://live.poshenloh.com/past-contests/amc8/2023");
  assert.equal(library.archiveRoute("amc10", 2025, "A"), "https://live.poshenloh.com/past-contests/amc10/2025A");
  assert.equal(library.archiveRoute("amc10", 2021, "D"), "https://live.poshenloh.com/past-contests/amc10/2021D");
  assert.deepEqual(library.formsFor("amc10", 2021), ["A", "B", "C", "D"]);
  assert.deepEqual(library.formsFor("amc8", 2023), [""]);
  assert.deepEqual(library.formsFor("amc10", 2000), [""]);
  assert.deepEqual(library.formsFor("aime", 1999), [""]);
  assert.equal(library.archiveRoute("amc12", 2024, "B"), "https://live.poshenloh.com/past-contests/amc12/2024B");
  assert.equal(library.archiveRoute("amc12", 1950, ""), "https://live.poshenloh.com/past-contests/amc12/1950");
  assert.equal(library.archiveRoute("amc10", 2000, ""), "https://live.poshenloh.com/past-contests/amc10/2000");
  assert.equal(library.archiveRoute("aime", 2026, "II"), "https://live.poshenloh.com/past-contests/aime/2026II");
  assert.equal(library.archiveRoute("aime", 2000, "I"), "https://live.poshenloh.com/past-contests/aime/2000I");
  assert.equal(library.archiveRoute("aime", 1999, ""), "https://live.poshenloh.com/past-contests/aime/1999");
  assert.equal(library.archiveRoute("aime", 1983, ""), "https://live.poshenloh.com/past-contests/aime/1983");
  assert.equal(library.printRoute("amc8", 2024, ""), "https://live.poshenloh.com/images/past-contests/pdf/amc8-2024-exam.pdf");
  assert.equal(library.printRoute("amc10", 2025, "A"), "https://live.poshenloh.com/images/past-contests/pdf/amc10-2025A-exam.pdf");
  assert.equal(library.printRoute("amc12", 1950, ""), "https://live.poshenloh.com/images/past-contests/pdf/amc12-1950-exam.pdf");
  assert.equal(library.printRoute("aime", 1983, ""), "https://live.poshenloh.com/images/past-contests/pdf/aime-1983-exam.pdf");
  assert.equal(library.printRoute("aime", 2024, "I"), "https://live.poshenloh.com/images/past-contests/pdf/aime-2024I-exam.pdf");
  const aime2022 = library.officialBookletFor("aime", 2022, "II");
  assert.equal(aime2022.problems, undefined);
  assert.equal(new URL(aime2022.solutions).hostname, "hdgmvietnam.org");
  assert.equal(new URL(aime2022.solutions).hash, "#page=11");
  assert.equal(library.officialBookletFor("aime", 2022, "I"), null);
  assert.equal(library.printRoute("aime", 2022, "II"), "https://live.poshenloh.com/images/past-contests/pdf/aime-2022II-exam.pdf");
  assert.equal(library.answerRoute("amc10", 2021, "D"), "https://live.poshenloh.com/past-contests/amc10/2021D/answers");
  assert.equal(library.solutionsRoute("amc12", 1950, ""), "https://live.poshenloh.com/past-contests/amc12/1950/solutions");
  assert.equal(library.printRoute("amc10", 2030, "A"), "");
  assert.equal(library.archiveRoute("amc10", 2025, "D"), "");
  assert.equal(library.answerRoute("amc10", 2030, "A"), "");
  assert.equal(library.solutionsRoute("amc10", 2030, "A"), "");
  assert.equal(library.archiveRoute("amc10", 2030, "A"), "https://live.poshenloh.com/past-contests");
  assert.equal(library.problemRoute("amc8", 2023, "", 1), "https://live.poshenloh.com/past-contests/amc8/2023/problem/1");
  assert.equal(library.problemRoute("amc10", 2021, "D", 25), "https://live.poshenloh.com/past-contests/amc10/2021D/problem/25");
  assert.equal(library.problemRoute("amc12", 1950, "", 50), "https://live.poshenloh.com/past-contests/amc12/1950/problem/50");
  assert.equal(library.problemRoute("aime", 2026, "II", 15), "https://live.poshenloh.com/past-contests/aime/2026II/problem/15");
  assert.equal(library.formLabel("amc10", 2021, "A"), "A형 · 봄");
  assert.equal(library.formLabel("amc10", 2021, "C"), "A형 · 가을");
  assert.equal(library.formLabel("amc12", 2021, "D"), "B형 · 가을");
  assert.equal(library.formLabel("amc8", 2025, ""), "단일 시험지");
  assert.equal(library.formLabel("amc12", 2025, "B"), "B형");
  assert.equal(library.problemRoute("amc8", 2023, "", 26), "");
  assert.equal(library.problemRoute("aime", 2026, "III", 1), "");
  assert.equal(library.problemRoute("amc10", 2025, "D", 1), "");
  assert.equal(library.problemRoute("amc10", 2000, "A", 1), "");

  const contests = Object.entries(library.archives).flatMap(([programId, archive]) => archive.years.flatMap((year) => {
    const forms = programId === "amc8" || programId === "aime" && year <= 1999 || (programId === "amc10" || programId === "amc12") && year <= 2001
      ? [""]
      : year === 2021 && (programId === "amc10" || programId === "amc12") ? ["A", "B", "C", "D"]
      : programId === "aime" ? ["I", "II"] : ["A", "B"];
    return forms.map((form) => ({ programId, year, form, route: library.archiveRoute(programId, year, form) }));
  }));
  assert.equal(contests.length, 270);
  assert.equal(contests.reduce((total, contest) => total + library.formatFor(contest.programId, contest.year, contest.form).itemCount, 0), 6600);
  const catalogRows = fs.readFileSync(path.join(__dirname, "../competition/amc-original-source-catalog.csv"), "utf8").trimEnd().split(/\r?\n/);
  assert.equal(catalogRows.length - 1, contests.length);
  assert.equal(new Set(contests.map((contest) => contest.route)).size, 270);
  contests.forEach(({ programId, year, form, route }) => {
    assert.match(route, /^https:\/\/live\.poshenloh\.com\/past-contests\/(?:amc8|amc10|amc12|aime)\//);
    assert.equal(library.printRoute(programId, year, form).endsWith("-exam.pdf"), true);
    assert.equal(library.answerRoute(programId, year, form), `${route}/answers`);
    assert.equal(library.solutionsRoute(programId, year, form), `${route}/solutions`);
  });
});

test("Chinese web routes retain all checked paper and question identities without changing PDF routes", function () {
  let papers = 0;
  let questions = 0;
  for (const program of Object.keys(library.archives)) {
    for (const year of library.studyYearsFor(program)) {
      for (const form of library.formsFor(program, year)) {
        const source = library.archiveRoute(program, year, form);
        const translated = source.replace("/past-contests/", "/zh/past-contests/");
        assert.equal(library.chineseStudyRoute(program, year, form), translated);
        assert.ok(library.printRoute(program, year, form).startsWith("https://live.poshenloh.com/images/"));
        const { itemCount } = library.formatFor(program, year, form);
        for (let number = 1; number <= itemCount; number++) {
          assert.equal(library.chineseStudyRoute(program, year, form, number), `${translated}/problem/${number}`);
          questions++;
        }
        assert.equal(library.chineseStudyRoute(program, year, form, itemCount + 1), "");
        papers++;
      }
    }
  }
  assert.equal(papers, 60);
  assert.equal(questions, 1340);
  assert.equal(library.chineseStudyRoute("amc8", 2017, ""), "");
  assert.equal(library.chineseStudyRoute("amc10", 2021, "E"), "");
  assert.equal(library.chineseStudyRoute("aime", 2025, "II", 0), "");
});

test("2026 English problem PDFs are registered for exactly the four AMC 10/12 forms while LIVE routes remain unchanged", function () {
  const pdfs = {
    "amc10:2026:A": "https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-10A-Paper.pdf",
    "amc10:2026:B": "https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-10B-Paper.pdf",
    "amc12:2026:A": "https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-12A-Paper.pdf",
    "amc12:2026:B": "https://www.thethinkacademy.com/blog/wp-content/uploads/2026/11/2026-AMC-12B-Paper.pdf"
  };
  for (const [key, url] of Object.entries(pdfs)) {
    const [program, year, form] = key.split(":");
    assert.deepEqual(library.officialBookletFor(program, year, form), { problems: url });
    assert.equal(library.archiveRoute(program, year, form), `https://live.poshenloh.com/past-contests/${program}/${year}${form}`);
    assert.equal(library.printRoute(program, year, form), `https://live.poshenloh.com/images/past-contests/pdf/${program}-${year}${form}-exam.pdf`);
    assert.equal(library.answerRoute(program, year, form), `https://live.poshenloh.com/past-contests/${program}/${year}${form}/answers`);
    assert.equal(library.solutionsRoute(program, year, form), `https://live.poshenloh.com/past-contests/${program}/${year}${form}/solutions`);
  }
});

test("AMC 12 yearly formats preserve historical item counts, time, and score rules", function () {
  const format = library.formatFor;
  assert.deepEqual([1955, 1965, 1970, 1975, 1977, 1985, 1986, 1999, 2000, 2002, 2007, 2025].map((year) => {
    const value = format("amc12", year);
    return [value.title, value.itemCount, value.durationMinutes, value.rawOnly, value.scoring && value.scoring.correct, value.scoring && value.scoring.blank, value.scoring && value.scoring.base];
  }), [
    ["AHSME", 50, null, true, null, null, null],
    ["AHSME", 40, null, true, null, null, null],
    ["AHSME", 35, null, true, null, null, null],
    ["AHSME", 30, 80, false, 5, 0, undefined],
    ["AHSME", 30, 90, false, 4, 0, 30],
    ["AHSME", 30, 90, false, 4, 0, 30],
    ["AHSME", 30, 90, false, 5, 2, undefined],
    ["AHSME", 30, 90, false, 5, 2, undefined],
    ["AMC 12", 25, 75, false, 6, 2, undefined],
    ["AMC 12", 25, 75, false, 6, 2.5, undefined],
    ["AMC 12", 25, 75, false, 6, 1.5, undefined],
    ["AMC 12", 25, 75, false, 6, 1.5, undefined]
  ]);
  assert.equal(format("amc12", 1949), null);
});

test("paper review points to the year-by-year archive without shipping contest content", function () {
  const projectRoot = path.resolve(__dirname, "..");
  const html = fs.readFileSync(path.join(projectRoot, "competition-paper-review.html"), "utf8");
  assert.match(html, /competition\/amc-original-paper-library\.js/);
  assert.match(html, /연도별 원본 기출/);
  assert.match(html, /archive-print-link/);
  assert.match(html, /archive-answer-link/);
  assert.match(html, /archive-solutions-link/);
  assert.match(html, /id="archive-open-link" href="https:\/\/live\.poshenloh\.com\/past-contests"/);
  const reviewScript = fs.readFileSync(path.join(projectRoot, "competition-paper-review.js"), "utf8");
  assert.match(reviewScript, /정수 답\(0–999\)/);
  assert.match(reviewScript, /paperLibrary\.officialBookletFor\(format\.id, year, form\)/);
  assert.match(reviewScript, /paperLibrary\.printRoute\(format\.id, year, form\)/);
  assert.doesNotMatch(html, /<(?:iframe|embed|object)\b/iu);
  const files = fs.readdirSync(path.join(projectRoot, "competition"));
  assert.deepEqual(files.filter((name) => /^(?:2022|2023).*amc.*\.pdf$/iu.test(name)), []);
});

test("2021 titles identify two A/B administrations without changing archive identities", function () {
  for (const [program, name] of [["amc10", "AMC 10"], ["amc12", "AMC 12"]]) {
    for (const [code, letter, ko, en, zh] of [
      ["A", "A", "봄", "Spring", "春季"], ["B", "B", "봄", "Spring", "春季"],
      ["C", "A", "가을", "Fall", "秋季"], ["D", "B", "가을", "Fall", "秋季"]
    ]) {
      assert.equal(library.paperTitle(program, "2021", code), `2021 ${name} ${letter} · ${ko}`);
      assert.equal(library.paperTitle(program, 2021, code, "en-SG"), `2021 ${name} ${letter} · ${en}`);
      assert.equal(library.paperTitle(program, 2021, code, "zh-Hans"), `2021 ${name} ${letter} · ${zh}`);
      assert.equal(library.archiveRoute(program, 2021, code), `https://live.poshenloh.com/past-contests/${program}/2021${code}`);
      assert.equal(library.printRoute(program, 2021, code), `https://live.poshenloh.com/images/past-contests/pdf/${program}-2021${code}-exam.pdf`);
      assert.equal(library.answerRoute(program, 2021, code), `https://live.poshenloh.com/past-contests/${program}/2021${code}/answers`);
    }
  }
  assert.equal(library.paperTitle("aime", 2021, "II"), "2021 AIME II");
  assert.equal(library.paperTitle("amc10", 2022, "D"), "");
  assert.equal(library.paperTitle("unlisted", 2021, "B"), "");
});
