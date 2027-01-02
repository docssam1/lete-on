"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const test = require("node:test");
const { chromium } = require("playwright");
const model = require("../shared/boarding-study-plan.js");
let browser, server, base;

test.before(async function () {
  const root = path.resolve(__dirname, "../..");
  server = http.createServer(function (req, res) {
    const file = path.resolve(root, "." + new URL(req.url, "http://localhost").pathname);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404); res.end(); return;
    }
    const ext = path.extname(file);
    res.setHeader("Content-Type", ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp" })[ext] || "application/octet-stream");
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(function (resolve) { server.listen(0, "127.0.0.1", resolve); });
  base = process.env.GFIELD_STUDY_QA_BASE || "http://127.0.0.1:" + server.address().port + "/boarding-school-math";
  browser = await chromium.launch({ headless: true, executablePath: process.env.GFIELD_CHROME_EXECUTABLE });
});
test.after(async function () {
  if (browser) await browser.close();
  if (server) await new Promise(function (resolve) { server.close(resolve); });
});

test("mixed plan persists, reorders, keeps visits after removal, and synchronizes tabs", async function () {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  await page.goto(base + "/boarding-roadmap.html?grade=7#my-study");
  await page.locator("#my-study").waitFor({ state: "visible" });
  await page.locator('[id="study-add-7.NS.A"]').click();
  await page.locator("#study-filter-kind-contest").check();
  await page.locator("#study-filter-year-2023").check();
  await page.locator("#study-add-amc8-2023").click();
  await page.locator("#study-filter-kind-topic").check();
  await page.locator("#study-add-amc8-counting").click();
  const peer = await context.newPage();
  await peer.goto(base + "/boarding-roadmap.html#my-study");
  await page.locator("#study-queue li").nth(2).getByRole("button", { name: "먼저 하기", exact: true }).click();
  assert.deepEqual(await page.locator(".study-item-title").allTextContents(), ["경우의 수와 확률", "유리수의 연산", "AMC 8 · 2023"]);
  await peer.waitForFunction(function () { return document.querySelector(".study-item-title").textContent === "경우의 수와 확률"; });
  await page.locator("#study-queue li").nth(1).getByRole("button", { name: /아래로 옮기기/ }).click();
  await page.locator("#study-queue li").nth(2).getByRole("button", { name: /위로 옮기기/ }).click();
  await page.reload();
  assert.equal(await page.locator(".study-item-title").first().textContent(), "경우의 수와 확률");
  assert.match(await page.locator("#study-current a").first().getAttribute("href"), /domains=counting/);
  await page.locator("#study-current a").first().click();
  await page.waitForURL(/amc8-topic-practice/);
  await page.goBack();
  await page.locator("#study-queue li").first().getByRole("button", { name: /목록에서 빼기/ }).click();
  await page.locator(".study-detail summary").click();
  assert.match(await page.locator("#study-history").textContent(), /경우의 수/);
  await page.getByRole("link", { name: "경시", exact: true }).click();
  await page.locator("#study-contests").waitFor({ state: "visible" });
  await page.locator("#study-filter-year-2023").check();
  assert.equal(await page.locator("#study-add-amc8-2023").textContent(), "담았어요 · 목록 보기");
  await page.locator("#study-add-amc8-2023").click();
  await page.locator("#my-study").waitFor({ state: "visible" });
  assert.equal(await page.locator("#study-item-amc8-2023").evaluate(node => node === document.activeElement), true);
  await page.getByRole("link", { name: "보딩 로드맵", exact: true }).click();
  await page.locator("#grade-map").waitFor({ state: "visible" });
  assert.equal(await page.locator("#my-study").isVisible(), false);
  await page.getByRole("link", { name: "내 공부", exact: true }).click();
  await page.locator("#my-study").waitFor({ state: "visible" });
  await page.locator("#study-filter-kind-curriculum").check();
  await page.locator("#study-filter-grade-course").check();
  await page.locator("#study-add-algebra1").click();
  await page.locator("#study-item-algebra1").click();
  await page.reload();
  assert.equal(await page.locator("#study-current h2").textContent(), "Algebra 1");
  await page.locator("#study-current a").first().click();
  await page.waitForURL(/algebra1-workbook/);
  assert.ok(await page.locator("#workbook-pages").textContent());
  await page.goBack();
  assert.deepEqual(errors, []);
  await context.close();
});

test("learner studies school and contest items, returns to the ordered plan and resumes answers", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  await page.goto(base + "/boarding-roadmap.html?grade=7#my-study");
  await page.locator('[id="study-add-7.NS.A"]').click();
  await page.locator("#study-filter-kind-topic").check();
  await page.locator("#study-add-amc8-counting").click();
  await page.locator("#study-filter-kind-contest").check();
  await page.locator("#study-filter-year-2023").check();
  await page.locator("#study-add-amc8-2023").click();
  await page.locator("#study-queue li").nth(1).getByRole("button", { name: "먼저 하기", exact: true }).click();
  await page.locator("#study-current a").first().click();
  await page.waitForURL(/amc8-topic-practice/);
  const first = page.locator("#topic-items .problem-card").first();
  const itemId = await first.getAttribute("data-item-id");
  const answer = await page.evaluate(function (id) {
    return GFIELDGrade7UnitMock.items.concat(GFIELDAMC8ConceptPractice.items, GFIELDAMC8ConceptPracticeExtension.items).find(function (item) { return item.id === id; }).answer;
  }, itemId);
  await first.locator('[data-choice="' + ((answer + 1) % 5) + '"]').click();
  assert.equal(await first.locator(".feedback.wrong").count(), 1);
  await first.locator('[data-choice="' + answer + '"]').click();
  assert.equal(await first.locator(".feedback.correct").count(), 1);
  await page.locator("#study-return-link").click();
  await page.locator("#my-study").waitFor({ state: "visible" });
  assert.equal(await page.locator(".study-item-title").first().textContent(), "경우의 수와 확률");
  await page.locator("#study-current a").first().click();
  await page.waitForURL(/amc8-topic-practice/);
  assert.equal(await page.locator('[data-item-id="' + itemId + '"] .choice.correct').count(), 1);
  assert.match(await page.locator("#topic-progress").textContent(), /^1 \/ /);
  await page.locator("#study-return-link").click();
  await page.locator('[id="study-item-7.NS.A"]').click();
  await page.locator("#study-current a").first().click();
  await page.waitForURL(/unit-workbook/);
  const workbookItem = await page.evaluate(function () {
    const source = GFIELDGrade7NSAUnitWorkbook;
    const item = source.pack.workbookItems[0];
    return { id: item.id, answer: source.solveItem(item) };
  });
  const card = page.locator('[data-item-id="' + workbookItem.id + '"]');
  await card.locator('[data-answer-id="' + workbookItem.answer + '"]').click();
  assert.equal(await card.locator(".choice-feedback.correct").count(), 1);
  await page.locator("#study-return-link").click();
  await page.locator("#my-study").waitFor({ state: "visible" });
  assert.equal(await page.locator("#study-current h2").textContent(), "유리수의 연산");
  await page.locator("#study-current a").first().click();
  await page.waitForURL(/unit-workbook/);
  assert.equal(await page.locator('[data-item-id="' + workbookItem.id + '"] .choice-feedback.correct').count(), 1);
  await page.locator("#study-return-link").click();
  await page.locator("#study-item-amc8-2023").click();
  await page.locator("#study-current a").first().click();
  await page.waitForURL(/competition-paper-review/);
  assert.equal(await page.locator("#archive-year").inputValue(), "2023");
  assert.equal(await page.locator("#review-program").inputValue(), "amc8");
  await page.locator("#exam-desk .study-back").click();
  await page.locator("#my-study").waitFor({ state: "visible" });
  assert.equal(await page.locator("#study-current h2").textContent(), "AMC 8 · 2023");
  assert.deepEqual(errors, []);
  await context.close();
});

test("My Study resumes the exact probability mock and opens its submitted result in the same tab", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    const entry = base + "/boarding-roadmap.html?grade=7&locale=ko#my-study";
    await page.goto(entry);
    await page.locator('[id="study-add-7.SP.C"]').click();
    await page.locator('[id="study-item-7.SP.C"]').click();
    const examLink = page.locator('#study-current a[href*="grade7-sp-c-mock-exam.html"]');
    await examLink.click();
    await page.locator("#mock-use-timer").uncheck();
    await page.locator("#mock-start").click();
    const choice = page.locator(".mock-question").first().locator(".mock-choice").first();
    await choice.click();
    const attempt = new URL(page.url()).searchParams.get("mockAttempt");
    assert.match(attempt, /^[a-f\d-]{8,40}$/);
    await page.locator("#study-return-link").click();
    assert.equal(await examLink.innerText(), "모의고사 이어서 풀기");
    assert.equal(new URL(await examLink.getAttribute("href"), page.url()).searchParams.get("mockAttempt"), attempt);
    await examLink.click();
    assert.equal(await choice.getAttribute("aria-pressed"), "true");
    await page.locator("#mock-submit").click();
    const score = await page.locator("#mock-results-score strong").innerText();
    await page.locator("#study-return-link").click();
    await page.waitForURL(target => target.pathname.endsWith("/boarding-roadmap.html") && target.hash === "#my-study");
    assert.equal(await examLink.innerText(), "모의고사 결과 보기");
    await page.locator("#study-locale").selectOption("en");
    assert.equal(new URL(page.url()).searchParams.get("locale"), "en");
    assert.equal(await examLink.innerText(), "View mock exam results");
    const peer = await context.newPage();
    await peer.goto(entry);
    const peerExam = peer.locator('#study-current a[href*="grade7-sp-c-mock-exam.html"]');
    assert.equal(new URL(await peerExam.getAttribute("href"), peer.url()).searchParams.has("mockAttempt"), false);
    await examLink.click();
    assert.equal(await page.locator("#mock-results-score strong").innerText(), score);
    assert.equal(new URL(page.url()).searchParams.get("mockAttempt"), attempt);
  } finally {
    await context.close();
  }
});

test("the mixed list reads completion from the exact paper and workbook", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    const roadmap = base + "/boarding-roadmap.html?grade=7#my-study";
    await page.goto(roadmap);
    await page.locator('[id="study-add-7.NS.A"]').click();
    await page.locator("#study-filter-kind-contest").check();
    await page.locator("#study-filter-year-2023").check();
    await page.locator("#study-add-amc8-2023").click();
    await page.locator("#study-filter-year-2022").check();
    await page.locator("#study-add-amc8-2022").click();
    const row = id => page.locator("#study-queue li").filter({ has: page.locator('[id="study-item-' + id + '"]') });
    await row("amc8-2023").getByRole("button", { name: "먼저 하기", exact: true }).click();
    assert.equal(await row("amc8-2023").getAttribute("data-study-state"), "new");
    assert.equal(await row("amc8-2023").locator(".study-progress-badge").count(), 0);

    await page.locator("#study-current a").first().click();
    await page.waitForURL(/competition-paper-review/);
    await page.locator("#exam-desk .study-back").click();
    await page.waitForURL(/boarding-roadmap/);
    assert.equal(await row("amc8-2023").locator(".study-progress-badge").innerText(), "열어 봄");
    const openedColour = await row("amc8-2023").locator(".study-progress-badge").evaluate(el => getComputedStyle(el).backgroundColor);

    const secondTab = await context.newPage();
    await secondTab.goto(roadmap);
    await page.locator("#study-current a").first().click();
    await page.locator('#exam-desk [data-act="grade"]').click();
    await page.locator('#exam-desk [data-act="pick:1:A"]').click();
    await page.locator('#exam-desk [data-act="submit"]:visible').first().click();
    await page.locator('#exam-desk [data-act="finish"]').click();
    assert.equal(await page.locator("#exam-desk .stats .blank b").innerText(), "24");
    assert.equal(await page.locator('[data-paper-year="2023"]').getAttribute("data-study-state"), "complete");
    await secondTab.locator("#study-queue li[data-study-state=complete] .study-progress-badge").waitFor();
    await page.locator("#exam-desk .logo").click();
    await page.locator("#exam-desk .study-back").click();
    await page.waitForURL(/boarding-roadmap/);
    assert.equal(await row("amc8-2023").locator(".study-progress-badge").innerText(), "시험 완료");
    assert.notEqual(await row("amc8-2023").locator(".study-progress-badge").evaluate(el => getComputedStyle(el).backgroundColor), openedColour);
    assert.equal(await row("amc8-2022").getAttribute("data-study-state"), "new");

    await page.locator('[id="study-item-7.NS.A"]').click();
    await page.locator("#study-current a").first().click();
    await page.waitForURL(/unit-workbook/);
    const questions = await page.evaluate(() => window.GFIELDGrade7NSAUnitWorkbook.pack.workbookItems.map(item => [
      item.id, window.GFIELDGrade7NSAUnitWorkbook.solveItem(item)
    ]));
    assert.equal(questions.length, 36);
    for (const [id, answer] of questions) {
      await page.locator('[data-item-id="' + id + '"] [data-answer-id="' + answer + '"]').click();
    }
    await page.locator("#study-return-link").click();
    await page.waitForURL(/boarding-roadmap/);
    assert.equal(await row("7.NS.A").locator(".study-progress-badge").innerText(), "워크북 완료");
    assert.deepEqual(await page.locator(".study-item-title").allTextContents(), ["AMC 8 · 2023", "유리수의 연산", "AMC 8 · 2022"]);

    for (const [locale, paperBadge, workbookBadge] of [
      ["en", "Paper completed", "Workbook completed"],
      ["zh-Hans", "试卷已完成", "练习册已完成"]
    ]) {
      await page.locator("#study-locale").selectOption(locale);
      await page.reload();
      assert.equal(await row("amc8-2023").locator(".study-progress-badge").innerText(), paperBadge);
      assert.equal(await row("7.NS.A").locator(".study-progress-badge").innerText(), workbookBadge);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
  } finally {
    await context.close();
  }
});

test("a US course records completed lessons and resumes without marking a visit as completion", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(base + "/boarding-roadmap.html?grade=9#my-study");
    await page.locator("#study-filter-kind-curriculum").check();
    await page.locator("#study-filter-grade-course").check();
    await page.locator("#study-add-algebra1").click();
    const badge = page.locator("#study-queue .study-progress-badge");
    const open = page.locator("#study-current a").first();
    assert.equal(await badge.count(), 0);
    await open.click();
    await page.locator("#study-return-link").click();
    assert.equal(await badge.innerText(), "열어 봄");
    await open.click();

    const lesson = page.getByRole("checkbox", { name: "이 차시 공부 완료" }).first();
    await lesson.check();
    await page.getByRole("button", { name: "English", exact: true }).click();
    const first = page.getByRole("checkbox", { name: "Mark this lesson complete" }).first();
    assert.equal(await first.isChecked(), true);
    assert.match(await page.locator("#course-progress-summary").innerText(), /1 of 32/);
    await page.locator("#study-return-link").click();
    assert.equal(await badge.innerText(), "1 of 32 lessons complete");
    assert.match(await open.getAttribute("href"), /#lesson-expressions-equations-2$/);
    await open.click();
    await page.waitForFunction(() => document.activeElement.id === "lesson-expressions-equations-2");
    assert.equal(await first.isChecked(), true);
    await page.locator("#edition-select").selectOption("teacher");
    assert.equal(await first.count(), 0);
    assert.equal(await page.locator("#course-progress-summary").isVisible(), false);
  } finally {
    await context.close();
  }
});

test("Kangaroo and SASMO original papers share the ordered study list with school units", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(base + "/boarding-roadmap.html?grade=7#my-study");
    await page.locator('[id="study-add-7.NS.A"]').click();
    await page.locator("#study-filter-kind-contest").check();
    await page.locator("#study-filter-program-kangaroo").check();
    await page.locator("#study-filter-grade-8").check();
    await page.locator("#study-filter-year-2023").check();
    const kangaroo = page.locator("#study-catalog li", { has: page.locator('a[href*="program=kangaroo&grade=8&year=2023"]') });
    await kangaroo.getByRole("button").click();
    await page.locator("#study-filter-program-sasmo").check();
    await page.locator("#study-filter-year-2023").check();
    await page.locator("#study-add-sasmo-g6-2023").click();
    const sasmo = page.locator("#study-queue li", { has: page.locator("#study-item-sasmo-g6-2023") });
    await sasmo.getByRole("button", { name: "먼저 하기", exact: true }).click();
    await page.reload();
    assert.deepEqual(await page.locator(".study-item-title").allTextContents(), [
      "SASMO · 2023 · 6학년", "유리수의 연산", "매쓰 캥거루 · 2023 · 8학년"
    ]);
    await page.locator("#study-current .study-primary").click();
    await page.waitForURL(/sasmo-real-paper\.html/);
    const activeRound = page.locator('#exam-desk .year-grid [aria-current="page"]');
    assert.equal(await activeRound.innerText(), "2023");
    const anotherRound = page.locator('#exam-desk .year-grid a[href*="year=2020"]');
    const alternate = new URL(await anotherRound.getAttribute("href"), page.url());
    assert.deepEqual([alternate.searchParams.get("study"), alternate.searchParams.get("studyGrade")], ["1", "7"]);
    await anotherRound.click();
    await page.waitForURL(alternate.href);
    assert.equal(await activeRound.innerText(), "2020");
    assert.match(await page.locator("#exam-desk .cover h2").innerText(), /2020/);
    await page.locator("#exam-desk .study-back").click();
    await page.locator("#my-study").waitFor();
    await page.locator("#study-queue li").last().locator(".study-item-title").click();
    await page.locator("#study-current .study-primary").click();
    await page.waitForURL(/competition-paper-review\.html/);
    assert.equal(new URL(page.url()).searchParams.get("grade"), "8");
    await page.locator('#exam-desk .year-grid a[href*="year=2024"]').click();
    await page.waitForURL(/year=2024/);
    await page.locator('#exam-desk [data-act="lang:1"]').click();
    const back = new URL(await page.locator("#exam-desk .study-back").getAttribute("href"));
    assert.equal(back.searchParams.get("grade"), "7");
    assert.equal(back.hash, "#my-study");
    assert.equal(back.searchParams.get("locale"), "en");
    await page.locator("#exam-desk .study-back").click();
    await page.locator("#my-study").waitFor();
    assert.equal(await page.locator("#study-queue li").count(), 3);
  } finally {
    await context.close();
  }
});

test("phone layouts retain usable controls and paper form selection", async function () {
  for (const width of [320, 390, 768]) {
    const context = await browser.newContext({ viewport: { width: width, height: 850 } });
    const page = await context.newPage();
    await page.goto(base + "/boarding-roadmap.html?grade=7#my-study");
    await page.locator('[id="study-add-7.RP.A"]').click();
    await page.getByRole("link", { name: "경시", exact: true }).click();
    await page.locator("#study-filter-program-amc10").check();
    await page.locator("#study-filter-year-2021").check();
    await page.locator("#study-filter-form-D").check();
    await page.locator("#study-add-amc10-2021-D").click();
    assert.match(await page.locator("#study-catalog a").getAttribute("href"), /year=2021&form=D/);
    await page.getByRole("link", { name: "내 공부", exact: true }).click();
    await page.locator("#my-study").waitFor({ state: "visible" });
    assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth <= innerWidth; }), true, "No overflow at " + width);
    const heights = await page.locator("#study-queue .study-controls button").evaluateAll(function (nodes) { return nodes.map(function (node) { return node.getBoundingClientRect().height; }); });
    assert.ok(heights.every(function (height) { return height >= 44; }));
    await context.close();
  }
});

test("language changes preserve the mixed study plan, paper selection and workbook return locale", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  await page.goto(base + "/boarding-roadmap.html?grade=7#my-study");
  await page.locator('[id="study-add-7.NS.A"]').click();
  await page.locator("#study-filter-kind-contest").check();
  await page.locator("#study-filter-program-amc10").check();
  await page.locator("#study-filter-year-2021").check();
  await page.locator("#study-filter-form-D").check();
  await page.locator("#study-add-amc10-2021-D").click();
  const ids = await page.evaluate(function () { return JSON.parse(localStorage.getItem("gfield-boarding-study-plan:v1")).items; });
  for (const locale of ["en", "zh-Hans", "ko"]) {
    await page.locator("#study-locale").selectOption(locale);
    assert.equal(await page.locator("html").getAttribute("lang"), locale);
    assert.equal(await page.locator("#study-home-title").textContent(), { ko: "내 공부", en: "My study", "zh-Hans": "我的学习" }[locale]);
    assert.equal(await page.locator("#study-year input:checked").inputValue(), "2021");
    assert.equal(await page.locator("#study-form input:checked").inputValue(), "D");
    const currentIds = await page.evaluate(function () { return JSON.parse(localStorage.getItem("gfield-boarding-study-plan:v1")).items; });
    assert.deepEqual(currentIds, ids);
    assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth <= innerWidth; }), true);
    if (locale !== "ko") assert.doesNotMatch(await page.locator("#my-study").textContent(), /[가-힣]/);
  }
  await page.locator("#study-locale").selectOption("en");
  await page.locator("#study-queue li").nth(1).getByRole("button", { name: "Study first", exact: true }).click();
  await page.reload();
  assert.equal(await page.locator("#study-home-title").textContent(), "My study");
  assert.equal(await page.locator(".study-item-title").first().textContent(), "2021 AMC 10 B · Fall");
  await page.locator("#study-locale").selectOption("zh-Hans");
  await page.locator('[id="study-item-7.NS.A"]').click();
  await page.locator("#study-current a").first().click();
  await page.waitForURL(/unit-workbook/);
  assert.equal(new URL(page.url()).searchParams.get("locale"), "zh-Hans");
  assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
  assert.equal(await page.locator("#study-return-link").textContent(), "← 返回我的学习");
  await page.locator("#study-return-link").click();
  await page.locator("#my-study").waitFor({ state: "visible" });
  await page.waitForFunction(() => window.GFIELDStudyLocale && window.GFIELDStudyLocale.current() === "zh-Hans");
  assert.equal(await page.locator("#study-locale").inputValue(), "zh-Hans");
  assert.equal(await page.locator("#study-current h2").textContent(), "有理数运算");
  await page.getByRole("link", { name: "寄宿学校学习路线", exact: true }).click();
  await page.locator("#grade-map").waitFor({ state: "visible" });
  assert.doesNotMatch(await page.locator("#grade-core").textContent(), /[가-힣]/);
  assert.deepEqual(errors, []);
  await context.close();
});

test("stored IDs cannot inject a destination and stale tabs edit the latest order", function () {
  const catalog = new Map([["unit", {}], ["contest", {}]]);
  const cleaned = model.clean({ version: 1, items: ["unit", "unit", "javascript:alert(1)"], opened: { unit: 123, unknown: 123, contest: "bad" } }, catalog);
  assert.deepEqual(cleaned.items, ["unit"]);
  assert.deepEqual(cleaned.opened, { unit: 123 });
  let value = JSON.stringify({ version: 1, items: ["unit"], opened: {} });
  const storage = { getItem: function () { return value; }, setItem: function (_key, next) { value = next; } };
  model.update(storage, catalog, function (plan) { plan.items.push("contest"); });
  const latest = model.update(storage, catalog, function (plan) { model.move(plan, "contest", -1); });
  assert.deepEqual(latest.items, ["contest", "unit"]);
  assert.throws(function () { model.update({ getItem: storage.getItem, setItem: function () { throw new Error("quota"); } }, catalog, function (plan) { plan.items = []; }); }, /quota/);
  assert.deepEqual(model.load(storage, catalog).items, ["contest", "unit"]);
});

test("first visit starts in the catalogue and older paper selections survive language changes", async function () {
  const context = await browser.newContext({ viewport: { width: 320, height: 800 } });
  const page = await context.newPage();
  await page.goto(base + "/boarding-roadmap.html?grade=7#my-study");
  assert.equal(await page.locator("#study-queue-panel").isVisible(), false);
  assert.equal(await page.locator("#study-current").isVisible(), false);
  assert.equal(await page.locator("#study-recent").isVisible(), false);
  await page.locator("#study-filter-kind-contest").check();
  await page.locator("#study-filter-program-amc10").check();
  await page.locator("#study-year summary").click();
  await page.locator("#study-filter-year-2016").check();
  await page.locator("#study-filter-form-A").focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator("#study-filter-form-B").isChecked(), true);
  await page.locator("#study-locale").selectOption("zh-Hans");
  assert.equal(await page.locator("#study-filter-year-2016").isChecked(), true);
  assert.equal(await page.locator("#study-filter-year-2016").isVisible(), true);
  assert.equal(await page.locator("#study-catalog a").textContent(), "AMC 10 · 2016 B");
  const backHome = await page.locator(".entry-brand").getAttribute("href");
  assert.match(backHome, /international\.html\?locale=zh-Hans/);
  await page.locator("#study-add-amc10-2016-B").click();
  assert.equal(await page.locator("#study-mobile-queue #study-queue-panel").isVisible(), true);
  assert.equal(await page.locator("#study-recent").isVisible(), false);
  await page.setViewportSize({ width: 1200, height: 850 });
  await page.locator(".study-side #study-queue-panel").waitFor({ state: "visible" });
  assert.equal(await page.locator("#study-filter-form-B").isChecked(), true);
  await context.close();
});

// The locale button updates immediately, then the workbook rebuilds its lesson picker
// and pages in the next animation frame. Check content only after that render.
async function waitForWorkbookLocale(page, locale) {
  const label = { ko: "차시 선택", en: "Choose a lesson", "zh-Hans": "选择课程" }[locale];
  await page.locator('#lesson-picker[aria-label="' + label + '"] .lesson-library').waitFor();
  assert.equal(await page.locator("#lesson-picker h2").textContent(), label);
  assert.equal(new URL(await page.locator("#lesson-picker .lesson-library").getAttribute("href"), page.url()).searchParams.get("locale"), locale);
}

test("Algebra 1 workbook switches all pages between three languages and keeps the edition and unit", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  await page.goto(base + "/algebra1-workbook.html?study=1&studyGrade=7&locale=ko&view=practice");
  const buttons = page.locator("[data-boarding-language-buttons]");
  const unit = page.locator("#unit-select");
  const edition = page.locator("#edition-select");
  const sheets = page.locator(".print-page");
  await page.locator("#workbook-pages .lesson-page").first().waitFor({ state: "attached" });
  assert.equal(await sheets.count(), 102);
  for (const locale of ["en", "zh-Hans", "ko"]) {
    const button = buttons.locator('[data-locale="' + locale + '"]');
    await button.click();
    await waitForWorkbookLocale(page, locale);
    assert.equal(await button.getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("html").getAttribute("lang"), locale);
    const text = await page.locator("body").evaluate(function (body) {
      function visible(element) {
        for (let current = element; current; current = current.parentElement) {
          const style = window.getComputedStyle(current);
          if (current.hidden || current.getAttribute("aria-hidden") === "true" || style.display === "none" || style.visibility === "hidden" || style.visibility === "collapse" || style.opacity === "0") return false;
        }
        return true;
      }
      return Array.from(body.querySelectorAll("main, .workbook-header a, #study-return-link"))
        .map(function (region) {
          const walker = document.createTreeWalker(region, NodeFilter.SHOW_TEXT);
          const text = [];
          while (walker.nextNode()) {
            const node = walker.currentNode;
            if (visible(node.parentElement)) text.push(node.textContent);
          }
          return text.join("");
        }).join("\n");
    });
    if (locale === "ko") assert.match(text, /[가-힣]/);
    else assert.doesNotMatch(text, /[가-힣]/, text.match(/[^\n]*[가-힣][^\n]*/)?.[0]);
    const englishOrChinese = locale === "en" ? /Print student edition/ : /打印学生版/;
    if (locale !== "ko") assert.match(await page.locator("#print-workbook").textContent(), englishOrChinese);
    assert.equal(new URL(await page.locator("#study-return-link").getAttribute("href")).searchParams.get("locale"), locale);
    assert.equal(await sheets.count(), 102);
    assert.equal(await page.locator(".lesson-page").count(), 32);
    assert.equal(await page.locator(".practice-page").count(), 32);
    assert.equal(await page.locator(".workbook-challenge-link").count(), 32);
    assert.equal(await page.locator(".challenge-page .challenge-prompt").count(), 32);
    assert.equal(await page.locator(".challenge-answer-page").count(), 0);
  }
  const selected = "systems-inequalities";
  await unit.selectOption(selected);
  await edition.selectOption("teacher");
  await buttons.locator('[data-locale="zh-Hans"]').click();
  await waitForWorkbookLocale(page, "zh-Hans");
  assert.equal(await unit.inputValue(), selected);
  assert.equal(await edition.inputValue(), "teacher");
  assert.equal(await page.locator(".answer-page .teacher-feedback").count(), 12);
  assert.equal(await page.locator(".challenge-answer-page .challenge-solution").count(), 6);
  assert.equal(await page.locator(".challenge-page").count(), 0);
  const fractionLabels = section => page.locator(section + " .math-fraction").evaluateAll(
    fractions => fractions.map(node => node.getAttribute("aria-label"))
  );
  assert.deepEqual(await fractionLabels(".answer-page"), ["3分之8", "3分之14"]);
  assert.deepEqual(await fractionLabels(".challenge-answer-page"), Array(9).fill("3分之7"));
  assert.doesNotMatch(await page.locator("#workbook-pages").textContent(), /[가-힣]/);
  await page.reload();
  await waitForWorkbookLocale(page, "zh-Hans");
  assert.equal(await unit.inputValue(), selected);
  assert.equal(await edition.inputValue(), "teacher");
  assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
  assert.deepEqual(errors, []);
  await context.close();
});

test("each US math workbook has three languages in both print editions", async function () {
  const books = { prealgebra: 59, geometry: 38, algebra2: 42, precalculus: 38 };
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  for (const [name, sheets] of Object.entries(books)) {
    await page.goto(base + "/" + name + "-workbook.html?study=1&studyGrade=7&locale=ko&view=practice");
    await page.locator("#workbook-pages .lesson-page").first().waitFor({ state: "attached" });
    assert.equal(await page.locator(".print-page").count(), sheets, name);
    assert.equal(await page.locator(".workbook-challenge-link").count(), 0, name);
    for (const edition of ["student", "teacher"]) {
      await page.locator("#edition-select").selectOption(edition);
      for (const locale of ["en", "zh-Hans", "ko"]) {
        await page.locator('[data-boarding-language-buttons] [data-locale="' + locale + '"]').click();
        await waitForWorkbookLocale(page, locale);
        const printable = await page.locator("#workbook-pages").textContent();
        assert.equal(await page.locator("html").getAttribute("lang"), locale);
        if (locale === "ko") assert.match(printable, /[가-힣]/);
        else {
          const korean = await page.locator("main *").evaluateAll(nodes => nodes
            .filter(node => node.children.length === 0 && /[가-힣]/.test(node.textContent))
            .map(node => node.textContent.trim()).filter(Boolean));
          assert.deepEqual([...new Set(korean)], [], [name, edition, locale].join(" "));
        }
        assert.equal(await page.locator(".print-page").count(), sheets);
        const lessons = await page.locator(".lesson-page").count();
        assert.ok(lessons > 0);
        assert.equal(await page.locator(".practice-page").count(), edition === "student" ? lessons : 0);
        assert.equal(await page.locator(".answer-page").count(), edition === "teacher" ? lessons : 0);
        assert.match(await page.locator("#study-return-link").getAttribute("href"), new RegExp("locale=" + locale));
      }
    }
  }
  assert.deepEqual(errors, []);
  await context.close();
});

test("saved question notes join My Study without copying note text; queue edits preserve notes and visit history", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(base + "/boarding-roadmap.html?grade=8#my-study");
  await page.locator('[id="study-add-7.NS.A"]').click();
  await page.evaluate(function () {
    return GFIELDPaperStudyState.create(localStorage, GFIELDAMCOriginalPaperLibrary, GFIELDAMCOriginalAnswerKeyReference)
      .mark("amc8", 2023, "", "complete", { points: 25, max: 25 });
  });
  assert.equal(await page.locator("#study-filter-kind-notebook-question").count(), 0);

  const peer = await context.newPage();
  await peer.goto(base + "/prototypes/study-desk.html");
  const marker = "PUBLIC_NOTE_FIXTURE_MUST_NOT_LEAK";
  await peer.evaluate(async function (privateText) {
    const notes = GFIELDStudyNotebook;
    const older = { program: "amc10", year: 2021, form: "D" };
    const recent = { program: "amc8", year: 2023, form: "" };
    notes.add(older, 8);
    notes.write(older, 8, "older fixture");
    await new Promise(resolve => setTimeout(resolve, 25));
    notes.add(recent, 7);
    notes.write(recent, 7, privateText);
  }, marker);
  await page.locator("#study-filter-kind-notebook-question").waitFor();
  await page.locator("#study-filter-kind-notebook-question").check();
  const rows = page.locator("#study-catalog li");
  assert.equal(await rows.count(), 2);
  assert.equal(await rows.nth(0).locator("a").textContent(), "2023 AMC 8 · 7번");
  assert.match(await rows.nth(1).locator("a").textContent(), /^2021 AMC 10 B · 가을 · 8번$/);
  assert.doesNotMatch(await page.locator("#study-catalog").textContent(), new RegExp(marker));

  const questionId = "notebook-question:amc8:2023:-:7";
  await page.locator('[id="study-add-' + questionId + '"]').click();
  const planAfterAdd = await page.evaluate(() => JSON.parse(localStorage.getItem("gfield-boarding-study-plan:v1")));
  assert.ok(planAfterAdd.items.includes(questionId));
  assert.doesNotMatch(JSON.stringify(planAfterAdd), new RegExp(marker));
  const questionRow = page.locator("#study-queue li", { has: page.locator('[id="study-item-' + questionId + '"]') });
  assert.equal(await questionRow.getAttribute("data-study-state"), "new");
  await page.locator('[id="study-resource-' + questionId + '"]').click();
  await page.waitForURL(/prototypes\/study-desk\.html/);
  const route = new URL(page.url());
  assert.deepEqual([route.searchParams.get("board"), route.searchParams.get("program"), route.searchParams.get("year"),
    route.searchParams.get("form"), route.searchParams.get("number"), route.searchParams.get("explain"), route.searchParams.get("practice")],
  ["review", "amc8", "2023", "", "7", "1", null]);
  assert.equal(route.searchParams.get("studyGrade"), "8");
  await page.waitForFunction(() => document.querySelector("#study-board-window")?.open === true);
  assert.equal(await page.locator("#study-board-window .sb-printed-no").textContent(), "7번");
  assert.doesNotMatch(await page.locator("body").textContent(), new RegExp(marker));
  await page.locator('#study-board-window [data-sb="language"][data-locale="en"]').click();
  await page.getByRole("link", { name: "← Back to my study" }).waitFor();
  const returnUrl = new URL(await page.locator("#study-return-link").getAttribute("href"), page.url());
  assert.deepEqual([returnUrl.searchParams.get("grade"), returnUrl.searchParams.get("locale"), returnUrl.hash], ["8", "en", "#my-study"]);
  assert.equal(returnUrl.pathname, new URL(base + "/boarding-roadmap.html").pathname);
  await page.locator('#study-board-window [data-sb="close"]').click();
  await page.locator("#study-return-link").click();
  await page.waitForURL(/boarding-roadmap\.html.*#my-study/);
  const queuedQuestion = page.locator("#study-queue li", { has: page.locator('[id="study-item-' + questionId + '"]') });
  assert.equal(await queuedQuestion.getAttribute("data-study-state"), "started");
  assert.doesNotMatch(await page.locator("#study-queue").textContent(), new RegExp(marker));
  await page.locator("#study-filter-kind-notebook-question").check();
  await queuedQuestion.locator(".study-controls button").last().click();
  assert.deepEqual(await page.locator(".study-item-title").allTextContents(), ["Operations with rational numbers"]);
  const preserved = await page.evaluate(function () {
    return GFIELDStudyNotebook.entries({ program: "amc8", year: 2023, form: "" })[7]?.note;
  });
  assert.equal(preserved, marker);
  assert.equal(await page.evaluate(id => JSON.parse(localStorage.getItem("gfield-boarding-study-plan:v1")).opened[id] > 0, questionId), true);

  await page.locator("#study-filter-kind-notebook-question").focus();
  await peer.evaluate(function () {
    GFIELDStudyNotebook.remove({ program: "amc10", year: 2021, form: "D" }, 8);
    GFIELDStudyNotebook.remove({ program: "amc8", year: 2023, form: "" }, 7);
  });
  await page.getByText("No saved questions. Add a past-paper question to your mistake notebook to see it here.").waitFor();
  assert.equal(await page.locator("#study-filter-kind-notebook-question").isChecked(), true);
  assert.equal(await page.evaluate(() => document.activeElement.id), "study-filter-kind-notebook-question");
  assert.deepEqual(await page.locator(".study-item-title").allTextContents(), ["Operations with rational numbers"]);
  assert.deepEqual(errors, []);
  await context.close();
});

test("My Study reflects current similar practice and advances through the chosen mixed order", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(base + "/boarding-roadmap.html?grade=7#my-study");
    const peer = await context.newPage();
    await peer.goto(base + "/prototypes/study-desk.html?board=review&program=aime&year=2022&form=II&number=15&explain=1&locale=ko");
    await peer.evaluate(function () {
      const aime = { program: "aime", year: 2022, form: "II" };
      const amc = { program: "amc8", year: 2023, form: "" };
      GFIELDStudyNotebook.add(aime, 15);
      GFIELDStudyNotebook.recordPractice(aime, 15);
      GFIELDStudyNotebook.markPractice(aime, 15, true);
      GFIELDStudyNotebook.add(amc, 8);
      GFIELDStudyNotebook.recordPractice(amc, 8);
    });
    const items = ["notebook-question:aime:2022:II:15", "notebook-question:amc8:2023:-:8", "7.NS.A"];
    const choose = id => page.locator(`[id="study-item-${id}"]`);
    const row = id => page.locator("#study-queue li", { has: choose(id) });
    await page.locator("#study-filter-kind-notebook-question").check();
    for (const id of items.slice(0, 2)) await page.locator(`[id="study-add-${id}"]`).click();
    await page.locator("#study-filter-kind-curriculum").check();
    await page.locator('[id="study-add-7.NS.A"]').click();
    await choose(items[0]).focus();
    assert.equal(await row(items[0]).getAttribute("data-study-state"), "new");
    assert.equal(await row(items[1]).getAttribute("data-study-state"), "complete");
    const dialog = peer.locator("#study-board-window[open]");
    await dialog.locator('[data-sb="twin"]:visible').first().click();
    const answer = await peer.evaluate(() => GFIELDStudyPaperIndex.practice({ program: "aime", year: 2022, form: "II" }, 15).answer);
    await dialog.locator('form[data-for="practice"] input[name="response"]').fill(answer);
    await dialog.locator('form[data-for="practice"] button[type="submit"]').click();
    await row(items[0]).getByText("유사문제 완료", { exact: true }).waitFor();
    assert.equal(await choose(items[0]).evaluate(element => document.activeElement === element), true);
    assert.equal(await choose(items[0]).getAttribute("aria-current"), "true");
    await page.locator("#study-current .study-scene").getByText("유사문제 완료", { exact: true }).waitFor();
    await page.locator("#study-filter-kind-notebook-question").check();
    const listed = page.locator("#study-catalog li", { has: page.locator(`[id="study-resource-${items[0]}"]`) });
    await listed.getByText("유사문제 완료", { exact: true }).waitFor();
    for (const [locale, text, width, height] of [["en", "Practice complete", 740, 360], ["zh-Hans", "相似题已完成", 1280, 800], ["ko", "유사문제 완료", 320, 740]]) {
      await page.setViewportSize({ width, height });
      await page.locator("#study-locale").selectOption(locale);
      await row(items[0]).getByText(text, { exact: true }).waitFor();
      await listed.getByText(text, { exact: true }).waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
    const next = page.locator("#study-current .study-stops").getByRole("button", { name: /유리수의 연산/ });
    await next.click();
    assert.equal(await page.locator("#study-current h2").textContent(), "유리수의 연산");
    assert.equal(await page.evaluate(() => document.activeElement.id), "study-current-title");
    assert.equal(await choose(items[2]).getAttribute("aria-current"), "true");
    assert.deepEqual(await page.locator("#study-queue .study-item-title").evaluateAll(buttons => buttons.map(button => button.id.slice("study-item-".length))), items);
    await page.reload();
    assert.equal(await row(items[0]).getAttribute("data-study-state"), "complete");
    assert.equal(await choose(items[2]).getAttribute("aria-current"), "true");
  } finally { await context.close(); }
});

test("the four Grade 6 concept workbooks are available through the SASMO topic picker and My Study", async function () {
  const context = await browser.newContext({ viewport: { width: 1180, height: 840 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const clusters = ["contest-alternating-row-numbering", "contest-decimal-rounding-boundaries", "contest-exposed-cube-faces", "contest-balance-weight-differences"];
  try {
    await page.goto(base + "/boarding-roadmap.html?grade=6#my-study");
    await page.locator("#my-study").waitFor({ state: "visible" });
    await page.locator("#study-filter-kind-topic").check();
    await page.locator("#study-filter-program-sasmo").check();
    for (const cluster of clusters) {
      const resource = page.locator('[id="study-resource-' + cluster + '"]');
      assert.equal(await resource.count(), 1, cluster);
      const href = new URL(await resource.getAttribute("href"), page.url());
      assert.equal(href.searchParams.get("cluster"), cluster);
      assert.equal(href.searchParams.get("audience"), "student");
      assert.equal(href.searchParams.get("mode"), "workbook");
    }
    const first = clusters[0];
    await page.locator('[id="study-add-' + first + '"]').click();
    const plan = await page.evaluate(() => JSON.parse(localStorage.getItem("gfield-boarding-study-plan:v1")));
    assert.ok(plan.items.includes(first));
    await page.locator("#study-current a").first().click();
    await page.waitForURL(/unit-workbook\.html/);
    assert.equal(new URL(page.url()).searchParams.get("cluster"), first);
    assert.equal(await page.locator(".concept-card").count(), 1);
    assert.equal(await page.locator(".book-problem").count(), 2);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});
