"use strict";
// The report distinguishes item-level similar problems from concept practice.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const test = require("node:test");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "..", "..");
let server, browser, url;

test.before(async function () {
  server = http.createServer(function (request, response) {
    const file = path.resolve(root, "." + decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname));
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { response.writeHead(404); response.end(); return; }
    const type = file.endsWith(".html") ? "text/html" : file.endsWith(".css") ? "text/css" : file.endsWith(".js") ? "text/javascript" : "application/octet-stream";
    response.writeHead(200, { "content-type": type + "; charset=utf-8" });
    fs.createReadStream(file).pipe(response);
  });
  await new Promise(function (resolve) { server.listen(0, "127.0.0.1", resolve); });
  url = "http://127.0.0.1:" + server.address().port + "/boarding-school-math/competition-paper-review.html";
  browser = await chromium.launch({ headless: true, executablePath: process.env.GFIELD_CHROME_EXECUTABLE });
});
test.after(async function () { if (browser) await browser.close(); if (server) await new Promise(function (resolve) { server.close(resolve); }); });

const programs = {
  amc8: "grade=7&program=amc8&year=2023",
  amc10: "grade=9&program=amc10&year=2025&form=A",
  amc12: "grade=10&program=amc12&year=2025&form=A",
  aime: "grade=10&program=aime&year=2025&form=I"
};
const expected = {
  direct: { ko: "문항별 풀이와 유사문제를 확인하세요", en: "try its similar problem", "zh-Hans": "并做一道同类题" },
  someDirect: { ko: "유사문제가 있는 문항", en: "similar problems where available", "zh-Hans": "部分题目备有同类题" },
  mixed: { ko: "유사문제나 개념 연습", en: "a similar problem or practise the concept", "zh-Hans": "同类题或概念练习" },
  concept: { ko: "풀이와 연결된 개념 연습", en: "practise the related concept", "zh-Hans": "再做相关的概念练习" },
  someConcept: { ko: "개념 연습이 연결된 문항", en: "concept practice where available", "zh-Hans": "部分题目备有概念练习" },
  none: { ko: "각 문항의 원본 개념·힌트·해설을 확인하세요", en: "Check the original concept, hint, and explanation", "zh-Hans": "请查看每道题的原始概念" }
};

// Marks questions 1 and 2 wrong, optionally stubs the availability sources, then opens the report.
async function note(program, locale, kind = null) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  await page.goto(url + "?" + programs[program] + "&locale=" + locale, { waitUntil: "networkidle" });
  await page.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="2"][data-field="status"]').selectOption("wrong");
  if (kind) await page.evaluate(function ({ program, kind }) {
    window.GFIELDContestPracticeLoader = { ready: () => true };
    const direct = kind === "someDirect" || kind === "mixed" ? { 1: {} } : {};
    if (program === "amc8") window.GFIELDAMC8ReviewPractice = { forPaper: () => direct };
    else {
      const concept = kind === "concept" ? { 1: {}, 2: {} } :
        kind === "someConcept" || kind === "mixed" ? { 2: {} } : {};
      window.GFIELDPaperReviewStudy = { paperFor: () => ({ itemSpecific: direct }) };
      window.GFIELDContestPracticeMatch = { bankFor: () => ({ bank: concept, info: {} }) };
    }
  }, { program, kind });
  await page.locator("form .review-submit").click();
  const target = expected[kind || "direct"][locale];
  await page.locator("#report-review-items-note").filter({ hasText: target }).waitFor({ timeout: 3000 });
  const text = await page.locator("#report-review-items-note").innerText();
  assert.deepEqual(errors, []);
  await page.close();
  return text;
}
for (const program of Object.keys(programs)) {
  for (const locale of ["ko", "en", "zh-Hans"]) {
    test("report practice matches the available review items for " + program + " in " + locale, async function () {
      await note(program, locale);
      const kinds = program === "amc8" ? ["someDirect", "none"] : ["someDirect", "mixed", "concept", "someConcept", "none"];
      for (const kind of kinds) {
        const text = await note(program, locale, kind);
        if (locale !== "ko") assert.doesNotMatch(text, /[가-힣]/);
        if (["concept", "someConcept", "none"].includes(kind)) {
          assert.doesNotMatch(text, /유사문제|similar problem|同类题/);
        }
      }
    });
  }
}

test("static note before any report carries no practice promise in any program", async function () {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.goto(url + "?grade=9&program=amc10&year=2025&form=A", { waitUntil: "networkidle" });
  const html = await page.evaluate(function () { return document.getElementById("report-review-items-note").textContent; });
  assert.equal(html, "직접 표시한 오답과 미응답입니다. 각 문항의 원본 개념·힌트·해설을 확인하세요.");
  await page.close();
});
