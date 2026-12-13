const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const links = require("../competition/official-original-links.js");
const profiles = require("../competition/k8-competition-profiles.js");

const projectRoot = path.resolve(__dirname, "..");
const allowedHosts = new Set(["form.simcc.org", "sasmo.simcc.org"]);

test("official original links are organizer-hosted English external delivery records", function () {
  assert.equal(links.useMode, "noncommercial_educational");
  assert.deepEqual(links.browserDelivery, { mode: "external-only", translated: false, rehosted: false, publicPdfDelivery: false });
  assert.ok(links.records.length >= 2);

  links.records.forEach(function (record) {
    const url = new URL(record.organizerHostedUrl);
    assert.equal(url.protocol, "https:");
    assert.equal(url.hostname, record.officialHost);
    assert.equal(allowedHosts.has(url.hostname), true);
    assert.equal(record.organizer, "SIMCC");
    assert.equal(record.originalLanguage, "en");
    assert.equal(record.delivery, "external-official-link");
    assert.equal(record.uiLocalizationOnly, true);
    assert.equal(record.rehosted, false);
    assert.equal(record.storedCopy, false);
    assert.equal(record.translationAvailable, false);
    assert.match(record.coverageLabelKo, /[가-힣]/u);
    assert.deepEqual(record.organizerRegistration, {
      state: "organizer-managed",
      url: "https://sasmo.simcc.org/register/",
      gfieldRegistrationChannel: false
    });
    assert.equal(record.officialSourceAccess.url, record.organizerHostedUrl);
    assert.equal(record.officialSourceAccess.mayRequireAccount, true);
    assert.equal(record.officialSourceAccess.publicPdfDelivery, false);
    assert.deepEqual(record.gfieldReadiness, { state: "link-only", originalContentReady: false, analysisReady: false });
    assert.match(record.lastVerified, /^\d{4}-\d{2}-\d{2}$/);

    const profile = profiles.profiles.find(function (entry) { return entry.programId === record.programId; });
    assert.ok(profile, `${record.id} must bind to an official profile`);
    record.officialGradeKeys.forEach(function (grade) {
      assert.equal(profile.officialGradeKeys.some(function (official) { return String(official) === String(grade); }), true);
    });
  });
});

test("SASMO original lookup preserves truthful year-specific K2 through grade 12 coverage", function () {
  assert.equal(links.findForGrade("sasmo-k2-8", "K").length, 0);
  assert.equal(links.findForGrade("sasmo-k2-8", "K2").length, 0);
  assert.equal(links.findForGrade("sasmo-k2-8", 1).length, 1);
  assert.equal(links.findForGrade("sasmo-k2-8", 6).length, 3);
  assert.equal(links.findForGrade("sasmo-k2-8", 10).length, 3);
  assert.equal(links.findForGrade("sasmo-k2-8", 11).length, 2);
  assert.equal(links.findForGrade("sasmo-k2-8", 12).length, 1);
  assert.deepEqual(links.records.map(function (record) { return record.officialGradeKeys; }), [
    [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    [2, 3, 4, 5, 6, 7, 8, 9, 10]
  ]);
});

test("public home links to organizer sources without embedding a contest copy", function () {
  const html = fs.readFileSync(path.join(projectRoot, "index.html"), "utf8");
  assert.match(html, /competition\/official-original-links\.js/);
  assert.doesNotMatch(html, /<(?:iframe|embed|object)\b/iu);
  assert.doesNotMatch(html, /href=["'][^"']*sasmo[^"']*\.pdf/iu);

  const trackedPublicFiles = [];
  function walk(directory) {
    fs.readdirSync(directory, { withFileTypes: true }).forEach(function (entry) {
      if (["node_modules", ".git"].includes(entry.name)) return;
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(absolute);
      else trackedPublicFiles.push(absolute);
    });
  }
  walk(projectRoot);
  assert.deepEqual(trackedPublicFiles.filter(function (file) { return /sasmo.*\.pdf$/iu.test(path.basename(file)); }), []);
});

test("Math Kangaroo solution pages match the registered Mawhiba booklet fingerprints", function () {
  const library = require("../competition/kangaroo-paper-library.js");
  const practice = require("../competition/kangaroo-paper-practice.js");
  const boardScript = fs.readFileSync(path.join(projectRoot, "kangaroo-worked-paper.js"), "utf8");
  const start = boardScript.indexOf("const MAWHIBA_SOLUTIONS = ");
  const end = boardScript.indexOf("const MAWHIBA_SOLUTION_LABELS = ", start);
  assert.ok(start >= 0 && end > start);
  const sources = vm.runInNewContext(boardScript.slice(start, end) + "MAWHIBA_SOLUTIONS", {}, { timeout: 500 });

  for (const [year, forms] of Object.entries(sources)) {
    for (const [form, source] of Object.entries(forms)) {
      const context = `${year} Grade ${form}`;
      const edition = practice.editionFor(year, form);
      const exam = library.paperFor(Number(form.split("-")[0]), Number(year));
      assert.equal(edition.publisher, "mawhiba", context);
      assert.equal(exam.printPublisher, "mawhiba", context);
      assert.equal(source.examSha256, edition.hash, context);
      assert.equal(source.pages.length, edition.items.length, context);
      assert.ok(source.pages.every(page => page === null || Number.isInteger(page) && page > 0), context);
      const officialUrl = new URL(exam.solutionUrl);
      assert.equal(officialUrl.protocol, "https:", context);
      assert.match(officialUrl.hostname, /^(?:www\.)?kangarooksa\.org$/u, context);
      assert.match(officialUrl.pathname, /\.pdf$/u, context);
    }
  }

  assert.equal(sources[2020]["7-8"].pages[12], null);
  assert.equal(sources[2020]["9-10"].pages[19], 23);
});

test("Kangaroo edition references preserve booklet hashes and known choice differences", async function () {
  const practice = require("../competition/kangaroo-paper-practice.js");
  const file = path.join(projectRoot, "competition", "kangaroo-edition-solutions.js");
  const { solutionBook } = await import("data:text/javascript;base64," + fs.readFileSync(file).toString("base64"));
  const board = fs.readFileSync(path.join(projectRoot, "kangaroo-worked-paper.js"), "utf8");
  const start = board.indexOf("const papers2025 = ");
  const end = board.indexOf("function registeredPaper", start);
  assert.ok(start >= 0 && end > start);
  const papers2025 = vm.runInNewContext(board.slice(start, end) + "papers2025", {}, { timeout: 500 });

  const counted = [];
  for (const form of Object.keys(papers2025)) {
    const book = solutionBook(2025, form);
    assert.equal(book.examSha256, papers2025[form].hash, form);
    assert.equal(book.questions.length, form === "3-4" ? 24 : 30, form);
    for (const item of book.questions) {
      assert.equal(new URL(item.url).protocol, "https:");
      assert.ok(item.page === null ? item.language === "en" : Number.isInteger(item.page) && item.page > 0);
    }
    counted.push(...book.questions.flatMap((item, index) => item.choicesReordered ? [`${form} #${index + 1}`] : []));
  }
  assert.deepEqual(counted, ["11-12 #17", "11-12 #19"]);
  assert.equal(solutionBook(2025, "5-6").questions[28].page, null);

  for (const form of ["7-8", "11-12"]) {
    const book = solutionBook(2022, form);
    assert.equal(book.examSha256, practice.editionFor(2022, form).hash, form);
    assert.equal(book.questions.length, 30, form);
    const withoutMatchingChoices = book.questions.flatMap((item, index) => !item || item.choicesDiffer ? [index + 1] : []);
    assert.deepEqual(withoutMatchingChoices, form === "11-12" ? [5] : []);
  }
  assert.equal(solutionBook(2022, "9-10"), null);

  const exclusions2024 = { "3-4": [], "5-6": [], "7-8": [30], "9-10": [], "11-12": [26] };
  for (const [form, exclusions] of Object.entries(exclusions2024)) {
    const book = solutionBook(2024, form);
    assert.equal(book.examSha256, practice.editionFor(2024, form).hash, form);
    assert.equal(book.questions.length, form === "3-4" ? 24 : 30, form);
    assert.deepEqual(book.questions.flatMap((item, index) => !item || item.choicesDiffer ? [index + 1] : []), exclusions, form);
    for (const [index, item] of book.questions.entries()) {
      if (!item || item.choicesDiffer) continue;
      const url = new URL(item.url);
      assert.equal(url.protocol, "https:", form);
      if (form === "5-6" && index === 28) {
        assert.equal(url.hostname, "ncm.gu.se", form);
        assert.equal(item.language, "sv", form);
        assert.equal(item.page, 4, form);
        assert.equal(item.choicesReordered, true, form);
        continue;
      }
      assert.match(url.hostname, /^(?:www\.)?kangarooksa\.org$/u, form);
      assert.ok(decodeURIComponent(url.pathname).endsWith(`-${form}-2024.pdf`), form);
      assert.equal(item.language, "ar", form);
      assert.ok(Number.isInteger(item.page) && item.page > 1, form);
    }
  }

  const differentChoices = [
    [2022, "11-12", 5, "https://matematika.hr/wp-content/uploads/2026/03/MATEMATICKI-KLOKAN-S-2022-rjesenja.pdf", "hr", 1],
    [2024, "7-8", 30, "https://ukmt.org.uk/wp-content/uploads/2024/04/Grey-Kangaroo-2024-Solutions.pdf", "en", 13],
    [2024, "11-12", 26, "https://matematika.hr/wp-content/uploads/2024/04/MATEMATICKI-KLOKAN-S-2024-rjesenja.pdf", "hr", 6]
  ];
  for (const [year, form, question, url, language, page] of differentChoices) {
    assert.deepEqual(solutionBook(year, form).questions[question - 1],
      { url, language, page, choicesReordered: false, choicesDiffer: true });
  }

  const exclusions2019 = { "3-4": [4, 11], "5-6": [], "7-8": [4, 6], "9-10": [12, 17, 18, 21], "11-12": [9, 15, 27] };
  const reordered2019 = { "3-4": [3, 7], "5-6": [13] };
  for (const [form, exclusions] of Object.entries(exclusions2019)) {
    const book = solutionBook(2019, form);
    assert.equal(book.examSha256, practice.editionFor(2019, form).hash, form);
    assert.equal(book.questions.length, form === "3-4" ? 24 : 30, form);
    assert.deepEqual(book.questions.flatMap((item, index) => !item || item.editionNote ? [index + 1] : []), exclusions, form);
    assert.deepEqual(book.questions.flatMap((item, index) => item?.choicesReordered ? [index + 1] : []), reordered2019[form] ?? [], form);
    for (const [index, item] of book.questions.entries()) {
      if (!item || item.editionNote) continue;
      if (form === "3-4" && index === 21) {
        assert.deepEqual(item, {
          url: "https://www.mathkang.org/concours/midi2019s.html",
          language: "fr", page: null, choicesReordered: false
        });
        continue;
      }
      const url = new URL(item.url);
      assert.equal(url.protocol, "https:", form);
      assert.match(decodeURIComponent(url.pathname), /\.pdf$/u, form);
      if (form === "7-8" && index === 15) {
        assert.deepEqual(item, {
          url: "https://kengura.lt/uzduotys/2019/spC.pdf",
          language: "lt", page: 13, choicesReordered: false
        });
        continue;
      }
      if (form === "7-8" && index === 19) {
        assert.equal(url.hostname, "img1.wsimg.com", form);
        assert.equal(url.searchParams.get("ver"), "1684226827843", form);
        assert.equal(item.language, "cnr", form);
        assert.equal(item.page, 72, form);
        assert.equal(item.choiceLabelsDiffer, true, form);
        continue;
      }
      assert.match(item.language, /^(?:de|en|fi|fr|hr|no)$/u, form);
      assert.ok(Number.isInteger(item.page) && item.page > 0, form);
    }
  }

  const exclusions2026 = { "3-4": [16], "5-6": [], "7-8": [], "9-10": [3, 4], "11-12": [] };
  const reordered2026 = { "3-4": [19], "5-6": [12], "7-8": [7], "9-10": [26, 27] };
  for (const [form, exclusions] of Object.entries(exclusions2026)) {
    const book = solutionBook(2026, form);
    assert.equal(book.examSha256, practice.editionFor(2026, form).hash, form);
    assert.equal(book.questions.length, form === "3-4" ? 24 : 30, form);
    assert.deepEqual(book.questions.flatMap((item, index) => !item || item.editionNote ? [index + 1] : []), exclusions, form);
    assert.deepEqual(book.questions.flatMap((item, index) => item?.choicesReordered ? [index + 1] : []), reordered2026[form] ?? [], form);
    for (const item of book.questions.filter(Boolean)) {
      const url = new URL(item.url);
      assert.equal(url.protocol, "https:", form);
      assert.match(decodeURIComponent(url.pathname), /\.pdf$/u, form);
      assert.match(item.language, /^(?:de|en|hr|nl|no)$/u, form);
      assert.ok(Number.isInteger(item.page) && item.page > 0, form);
    }
  }

  const pink2026 = solutionBook(2026, "9-10").questions;
  const pink2026Url = "https://ukmt.org.uk/wp-content/uploads/2026/04/Pink_Kangaroo_Solutions_2026-1-1.pdf";
  for (const [question, page] of [[7, 3], [30, 14]]) {
    assert.deepEqual(pink2026[question - 1], { url: pink2026Url, language: "en", page, choicesReordered: false });
  }
  assert.deepEqual(solutionBook(2026, "11-12").questions[5], {
    url: "https://www.w4kangoeroe.nl/kangoeroe/application/files/2317/7675/5769/Uitwerkingen_wizEXPERT_2026.pdf",
    language: "nl",
    page: 1,
    choicesReordered: false
  });

  const editionNotes = [
    [2019, "3-4", 4, "https://www.mathkang.org/pdf/kangourou2019e4corr.pdf", "fr", 2, "fourCakeCuts"],
    [2019, "9-10", 12, "https://www.mathkang.org/pdf/kangourou2019j5corr.pdf", "fr", 2, "printedDenominator"],
    [2019, "9-10", 21, "https://www.kangarooksa.org/media/taxdwoks/_الحلول-الكاملة-لكانجارو-7-8-2021.pdf", "ar", 24, "mawhiba2021Choices"],
    [2026, "3-4", 16, "https://ukmt.org.uk/wp-content/uploads/2026/04/Primary_Kangaroo_Solutions_2026.pdf", "en", 14, "thirdGirl"],
    [2026, "9-10", 3, "https://matematika.hr/wp-content/uploads/2026/04/LEKT-KLOKAN-J-2026-rjesenja.pdf", "hr", 1, "allPlums"],
    [2026, "9-10", 4, "https://matematika.hr/wp-content/uploads/2026/04/LEKT-KLOKAN-J-2026-rjesenja.pdf", "hr", 1, "includes2026"]
  ];
  for (const [year, form, question, url, language, page, editionNote] of editionNotes) {
    assert.deepEqual(solutionBook(year, form).questions[question - 1],
      { url: new URL(url).href, language, page, choicesReordered: false, editionNote });
  }

  const alternate2023 = {
    "3-4:9": { hostname: "matematika.hr", language: "hr", page: 3 },
    "5-6:19": { hostname: "matematika.hr", language: "hr", page: 5 },
    "5-6:27": { hostname: "www.matematikksenteret.no", language: "no", page: 5 }
  };
  for (const form of ["3-4", "5-6", "11-12"]) {
    const book = solutionBook(2023, form);
    assert.equal(book.examSha256, practice.editionFor(2023, form).hash, form);
    assert.equal(book.questions.length, form === "3-4" ? 24 : 30, form);
    for (const [index, item] of book.questions.entries()) {
      const context = `${form}:${index + 1}`;
      const url = new URL(item.url);
      assert.equal(url.protocol, "https:", context);
      assert.match(decodeURIComponent(url.pathname), /\.pdf$/u, context);
      assert.ok(Number.isInteger(item.page) && item.page > 1, context);
      assert.equal(item.choicesReordered, false, context);
      const alternate = alternate2023[context];
      if (alternate) {
        assert.deepEqual({ hostname: url.hostname, language: item.language, page: item.page }, alternate, context);
      } else {
        assert.equal(url.hostname, "www.kangarooksa.org", context);
        assert.ok(decodeURIComponent(url.pathname).endsWith(`-${form}-2023.pdf`), context);
        assert.equal(item.language, "ar", context);
      }
    }
  }
  const recovered = [
    [2020, "7-8", 13, "old.matematika.hr", "hr", 3, true],
    [2022, "11-12", 8, "matematika.hr", "hr", 2, false],
    [2023, "7-8", 3, "www.matematikksenteret.no", "no", 2, true],
    [2023, "9-10", 5, "ukmt.org.uk", "en", 2, false]
  ];
  for (const [year, form, question, hostname, language, page, choicesReordered] of recovered) {
    const book = solutionBook(year, form);
    assert.equal(book.examSha256, practice.editionFor(year, form).hash);
    assert.equal(book.questions.length, 30);
    const item = book.questions[question - 1];
    const url = new URL(item.url);
    assert.equal(url.protocol, "https:");
    assert.deepEqual({ hostname: url.hostname, language: item.language, page: item.page, choicesReordered: item.choicesReordered },
      { hostname, language, page, choicesReordered });
    if (year !== 2022) {
      assert.equal(book.questions.filter(Boolean).length, 1);
    }
  }
});
