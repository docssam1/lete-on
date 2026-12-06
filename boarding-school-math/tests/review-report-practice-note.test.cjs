"use strict";
// Review-report note ("다시 볼 문항"): the closing practice sentence must match what exists for the selected paper,
// in Korean, English and Singapore Simplified Chinese. AMC 8 may say "similar" only for questions with a direct pair;
// AMC 10 / AMC 12 / AIME say concept practice chosen by shared concepts, never a same-type problem.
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
  amc8: { query: "grade=7&program=amc8&year=2023", kind: "direct" },
  amc10: { query: "grade=9&program=amc10&year=2025&form=A", kind: "concept" },
  amc12: { query: "grade=10&program=amc12&year=2025&form=A", kind: "concept" },
  aime: { query: "grade=10&program=aime&year=2025&form=I", kind: "concept" }
};
const expected = {
  "direct-all": { ko: "지필드 유사 유형으로 이어갈 수 있어요", en: "similar GFIELD type", "zh-Hans": "类似的 GFIELD类型" },
  "direct-some": { ko: "준비된 일부 문항에서만", en: "ready for only some questions", "zh-Hans": "仅部分题目备有逐题对应的同类题" },
  "direct-none": { ko: "문항별 유사문제가 아직 없어요", en: "no question-level similar problems yet", "zh-Hans": "暂时还没有逐题对应的同类题" },
  "concept-all": { ko: "겹치는 개념으로 고른 것이며, 같은 유형의 문제는 아니에요", en: "linked to that question. The practice is chosen by concepts it shares with the question; it is not a problem of the same type.", "zh-Hans": "并非同一题型的题目" },
  "concept-some": { ko: "개념 연습이 연결된 문항에서 이어갈 수 있어요", en: "on the questions that have it linked", "zh-Hans": "对已关联概念练习的题目继续练习" },
  "concept-none": { ko: "연결된 개념 연습이 아직 없어요", en: "no linked concept practice yet", "zh-Hans": "暂时还没有关联的概念练习" }
};

// Marks questions 1 and 2 wrong, optionally stubs the availability sources, then opens the report.
async function note(program, locale, stub) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  await page.goto(url + "?" + programs[program].query + "&locale=" + locale, { waitUntil: "networkidle" });
  await page.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="2"][data-field="status"]').selectOption("wrong");
  if (stub) await page.evaluate(stub);
  await page.locator("form .review-submit").click();
  await page.evaluate(function () { window.GFIELDContentI18n.refresh(); });
  const text = await page.locator("#report-review-items-note").innerText();
  assert.deepEqual(errors, []);
  await page.close();
  return text;
}
const stubs = {
  // availability = which of the marked questions (1 and 2) have something linked
  all: { direct: "window.GFIELDAMC8ReviewPractice={forPaper:function(){return {1:{},2:{}};}}", concept: "window.GFIELDContestPracticeMatch={bankFor:function(){return {bank:{1:{},2:{}},info:{}};}}" },
  some: { direct: "window.GFIELDAMC8ReviewPractice={forPaper:function(){return {1:{}};}}", concept: "window.GFIELDContestPracticeMatch={bankFor:function(){return {bank:{1:{}},info:{}};}}" },
  none: { direct: "window.GFIELDAMC8ReviewPractice={forPaper:function(){return null;}}", concept: "window.GFIELDContestPracticeMatch={bankFor:function(){return {bank:{},info:{}};}}" }
};
const overclaim = { ko: /유사 유형|유사문제/, en: /similar/i, "zh-Hans": /类似|同类/ };

for (const program of Object.keys(programs)) {
  for (const locale of ["ko", "en", "zh-Hans"]) {
    test("report note for " + program + " in " + locale + " matches the real per-paper practice (real data + forced all/some/none)", async function () {
      const kind = programs[program].kind;
      // Real data: every AMC 8 2023 and AMC 10/12/AIME 2025 question has practice linked.
      const real = await note(program, locale);
      assert.ok(real.includes(expected[kind + "-all"][locale]), program + " " + locale + ": " + real);
      for (const state of ["all", "some", "none"]) {
        const text = await note(program, locale, stubs[state][kind]);
        assert.ok(text.includes(expected[kind + "-" + state][locale]), program + " " + state + " " + locale + ": " + text);
        if (locale !== "ko") assert.equal(/[가-힣]/.test(text), false, "Korean left in " + locale + ": " + text);
        if (kind === "concept") {
          // No similar-problem promise anywhere except the explicit denial "not a problem of the same type".
          const rest = text.replace(/it is not a problem of the same type/i, "").replace(/并非同一题型的题目/, "").replace(/같은 유형의 문제는 아니에요/, "");
          assert.doesNotMatch(rest, overclaim[locale], program + " " + state + " " + locale + ": " + text);
        }
        if (kind === "direct" && state !== "all") assert.equal(text.includes(expected["direct-all"][locale]), false, "AMC 8 " + state + " must not repeat the type-level claim");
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
