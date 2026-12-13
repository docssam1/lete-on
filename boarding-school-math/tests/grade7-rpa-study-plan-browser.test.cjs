"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const test = require("node:test");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "..", "..");
let server;
let browser;
let base;

test.before(async function () {
  server = http.createServer(function (request, response) {
    const file = path.resolve(root, `.${decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname)}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { response.writeHead(404); response.end(); return; }
    const type = file.endsWith(".html") ? "text/html" : file.endsWith(".css") ? "text/css" : file.endsWith(".js") ? "text/javascript" : "application/octet-stream";
    response.writeHead(200, { "content-type": `${type}; charset=utf-8` });
    fs.createReadStream(file).pipe(response);
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  base = process.env.GFIELD_STUDY_QA_BASE || `http://127.0.0.1:${server.address().port}/boarding-school-math/`;
  browser = await chromium.launch({ headless: true, executablePath: process.env.GFIELD_CHROME_EXECUTABLE || undefined });
});
test.after(async function () {
  if (browser) await browser.close();
  if (server) await new Promise(resolve => server.close(resolve));
});

test("7.RP.A mock review maps wrong and blank answers to ordered topics and preserves locale", async function () {
  const page = await browser.newPage();
  try {
    await page.goto(`${base}grade7-rp-a-mock-exam.html?locale=ko`);
    await page.locator("#mock-use-timer").uncheck();
    await page.locator("#mock-start").click();
    require("../grade7-rp-a-mock-bank.js");
    const bank = globalThis.GFIELDGrade7UnitMock;
    for (let index = 0; index < 14; index += 1) {
      const card = page.locator(".mock-question").nth(index);
      const standard = await card.locator("header span").innerText();
      const itemId = await card.getAttribute("data-item-id");
      const item = bank.items.find(entry => entry.id === itemId);
      if (index !== 10) await card.locator(".mock-choice").nth((item.answer + 1) % item.choices.length).click();
      assert.ok(standard.startsWith("7.RP.A."));
    }
    await page.locator("#mock-submit").click();
    const links = page.locator(".mock-study-plan a[data-topic]");
    assert.deepEqual(await links.evaluateAll(nodes => nodes.map(node => node.dataset.topic)), ["unit-rates", "proportional-representations", "proportions-percent"]);
    assert.deepEqual(await links.evaluateAll(nodes => nodes.map(node => new URL(node.href).searchParams.get("goal"))), Array(3).fill("school-g7-rpa"));
    await page.locator('.mock-languages [data-locale="en"]').click();
    assert.deepEqual(await links.allInnerTexts(), ["Unit rates", "Proportional relationships in tables, graphs, and equations", "Proportions and percentages"]);
    await page.locator('.mock-languages [data-locale="zh-Hans"]').click();
    assert.deepEqual(await links.allInnerTexts(), ["单位率", "用表格、图像和方程表示正比例关系", "比例与百分率"]);
    const route = new URL(await links.nth(1).getAttribute("href"), page.url());
    assert.deepEqual([...route.searchParams].sort(), [["goal", "school-g7-rpa"], ["locale", "zh-Hans"], ["mockAttempt", new URL(page.url()).searchParams.get("mockAttempt")], ["topic", "proportional-representations"]]);
  } finally { await page.close(); }
});

test("all-correct 7.RP.A results fall back to the general course plan", async function () {
  const page = await browser.newPage();
  try {
    await page.goto(`${base}grade7-rp-a-mock-exam.html?locale=en`);
    await page.locator("#mock-use-timer").uncheck();
    await page.locator("#mock-start").click();
    const items = require("../grade7-rp-a-mock-bank.js");
    for (const item of globalThis.GFIELDGrade7UnitMock.items) await page.locator(`#mock-question-${item.id} .mock-choice`).nth(item.answer).click();
    await page.locator("#mock-submit").click();
    const link = page.locator(".mock-study-plan a");
    assert.equal(await link.count(), 1);
    const route = new URL(await link.getAttribute("href"), page.url());
    assert.equal(route.searchParams.get("goal"), "school-g7-rpa");
    assert.equal(route.searchParams.has("topic"), false);
    assert.equal(route.searchParams.get("locale"), "en");
    await link.click();
    await page.locator("#grade7-mock-return").click();
    assert.equal(await page.locator(".mock-score strong").innerText(), "14 / 14");
  } finally { await page.close(); }
});

test("a review plan returns to the same submitted unit mock in three languages and checks its tab and course", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  try {
    for (const [file, goal, otherGoal, cluster] of [["grade7-ns-a-mock-exam.html", "school-g7-nsa", "school-g7-rpa", "7.NS.A"], ["grade7-rp-a-mock-exam.html", "school-g7-rpa", "school-g7-nsa", "7.RP.A"]]) {
      await page.goto(`${base}${file}?locale=ko&study=1&studyGrade=8`);
      await page.locator("#mock-use-timer").uncheck();
      await page.locator("#mock-start").click();
      const exam = await page.evaluate(() => GFIELDGrade7UnitMock.id);
      const attemptId = new URL(page.url()).searchParams.get("mockAttempt");
      const planUrl = new URL(`${base}learning-plan.html?goal=${goal}&mockAttempt=${attemptId}`);
      await page.goto(planUrl.href);
      assert.equal(await page.locator("#grade7-mock-return").isHidden(), true);
      await page.goBack();
      await page.locator("#mock-submit").click();
      const originalScore = await page.locator(".mock-score strong").innerText();
      const firstPractice = page.locator(".mock-practice-link").first();
      const practiceUrl = new URL(await firstPractice.getAttribute("href"));
      const questionId = practiceUrl.searchParams.get("mockQuestion");
      const practiceId = practiceUrl.hash.slice("#practice-".length);
      const { extras } = require("../learning/grade7-mock-review-practice.js")[cluster];
      const workbook = require(cluster === "7.NS.A" ? "../learning/grade7-ns-a-unit-workbook.js" : "../learning/grade7-rp-a-unit-workbook.js");
      const answer = extras[practiceId]?.correct || workbook.solveItem(workbook.pack.workbookItems.find(item => item.id === practiceId));
      await firstPractice.click();
      const exercise = page.locator(`#practice-${practiceId}`);
      await exercise.locator(`[data-answer-id="${answer}"]`).click();
      await exercise.locator(".unit-mock-return").click();
      const completion = page.locator(`#mock-result-${questionId} .mock-practice-complete`);
      await completion.waitFor();
      const review = page.locator(".mock-study-plan a[data-topic]").first();
      const link = new URL(await review.getAttribute("href"));
      assert.deepEqual(Array.from(link.searchParams.keys()).sort(), ["goal", "locale", "mockAttempt", "study", "studyGrade", "topic"]);
      await review.click();
      const back = page.locator("#grade7-mock-return");
      for (const [locale, label, resultContext] of [["en", "Return to this mock-exam result", /mock-exam result/], ["zh-Hans", "返回本次模拟测验结果", /模拟测验结果/], ["ko", "이 모의고사 결과로 돌아가기", /모의고사 결과/]]) {
        await page.locator(`[data-plan-locale="${locale}"]`).click();
        await back.waitFor();
        assert.equal(await back.innerText(), label);
        assert.match(await page.locator("#today-description").innerText(), resultContext);
        const destination = new URL(await back.getAttribute("href"), page.url());
        assert.equal(destination.pathname, new URL(`${base}${file}`).pathname);
        assert.deepEqual([...destination.searchParams].sort(), [["locale", locale], ["mockAttempt", attemptId], ["study", "1"], ["studyGrade", "8"]]);
      }
      const teacherLink = page.locator("#teacher-workspace-link");
      assert.equal(new URL(await teacherLink.getAttribute("href"), page.url()).searchParams.get("mockAttempt"), attemptId);
      await teacherLink.click();
      await back.click();
      assert.equal(await page.locator(".mock-score strong").innerText(), originalScore);
      assert.equal(new URL(page.url()).searchParams.get("mockAttempt"), attemptId);
      assert.equal(await completion.isVisible(), true);
      const otherTab = await context.newPage();
      try {
        await otherTab.goto(link.href);
        assert.equal(await otherTab.locator("#grade7-mock-return").isHidden(), true);
        assert.equal(await otherTab.locator("#grade7-mock-return").getAttribute("href"), null);
      } finally { await otherTab.close(); }
      planUrl.searchParams.set("goal", otherGoal);
      await page.goto(planUrl.href);
      assert.equal(await back.isHidden(), true);
      await page.evaluate(exam => {
        const key = "gfield:unit-mock:v1:" + exam;
        const attempt = JSON.parse(sessionStorage.getItem(key));
        attempt.answers = [["invalid-question", 1]];
        sessionStorage.setItem(key, JSON.stringify(attempt));
      }, exam);
      await page.goto(link.href);
      assert.equal(await back.isHidden(), true);
      assert.equal(await back.getAttribute("href"), null);
    }
  } finally { await context.close(); }
});

test("7.RP.A topic plans retain settings, use real workbook filters and anchors, and switch courses", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  try {
    await page.goto(`${base}learning-plan.html?goal=school-g7-rpa&topic=proportional-representations&locale=ko`, { waitUntil: "networkidle" });
    assert.equal(await page.locator('input[name="priority-g7"]:checked').inputValue(), "proportional-representations");
    await page.locator("#study-days").selectOption("5");
    await page.locator("#minutes-per-day").selectOption("60");
    await page.locator("#plan-form").evaluate(form => form.requestSubmit());
    assert.equal(await page.locator("#goal-program").innerText(), "Grade 7 · 7.RP.A");
    const topicLinks = await page.locator("#teacher-grid a").evaluateAll(nodes => nodes.map(node => node.href));
    const first = new URL(topicLinks[0]);
    assert.equal(first.searchParams.get("cluster"), "7.RP.A");
    assert.equal(first.searchParams.get("standard"), "7.RP.A.2");
    assert.equal(first.hash, "#unit-concept-2");
    assert.equal(new URL(topicLinks[1]).searchParams.get("standard"), "7.RP.A.2");
    await page.locator('[data-plan-locale="en"]').click();
    assert.equal(await page.locator('input[name="priority-g7"]:checked').inputValue(), "proportional-representations");
    assert.equal(await page.locator("#study-days").inputValue(), "5");
    assert.equal(await page.locator("#minutes-per-day").inputValue(), "60");
    assert.match(await page.locator("#plan-title").innerText(), /week learning plan/);
    assert.match(await page.locator("#grade7-plan-notice").innerText(), /public mock exam/i);
    assert.equal(new URL(await page.locator("#grade7-mock-link").getAttribute("href"), page.url()).pathname.endsWith("/grade7-rp-a-mock-exam.html"), true);
    await page.locator("#goal-id").selectOption("school-g7-nsa");
    assert.equal(await page.locator('input[name="priority-g7"]:checked').inputValue(), "rational-add");
    await page.locator("#goal-id").selectOption("school-g7-rpa");
    assert.equal(await page.locator('input[name="priority-g7"]:checked').inputValue(), "proportional-representations");
    assert.equal(await page.locator("#goal-program").innerText(), "Grade 7 · 7.RP.A");
    assert.equal(await page.locator("#teacher-grid a").first().evaluate(node => new URL(node.href).searchParams.get("standard")), "7.RP.A.2");
    await page.locator("#plan-form").evaluate(form => form.requestSubmit());
    assert.equal(new URL(page.url()).searchParams.get("goal"), "school-g7-rpa");
    assert.equal(new URL(page.url()).searchParams.get("topic"), "proportional-representations");
  } finally { await page.close(); }
});

test("the existing 7.NS.A study-topic contract and routes remain intact", async function () {
  const page = await browser.newPage();
  try {
    await page.goto(`${base}learning-plan.html?goal=school-g7-nsa&topic=rational-decimal&locale=ko`, { waitUntil: "networkidle" });
    assert.equal(await page.locator('input[name="priority-g7"]:checked').inputValue(), "rational-decimal");
    const href = new URL(await page.locator("#diagnostic-action").getAttribute("href"), page.url());
    assert.equal(href.searchParams.get("cluster"), "7.NS.A");
    assert.equal(href.searchParams.get("standard"), "7.NS.A.2d");
    assert.equal(href.hash, "");
  } finally { await page.close(); }
});

test("7.RP.A standards expose the expected filtered workbook counts and concept navigation", async function () {
  const page = await browser.newPage();
  try {
    for (const [standard, count] of [["7.RP.A.1", 8], ["7.RP.A.2", 20], ["7.RP.A.3", 8]]) {
      await page.goto(`${base}unit-workbook.html?cluster=7.RP.A&standard=${standard}&mode=workbook&audience=student&locale=en&paper=A4`, { waitUntil: "networkidle" });
      assert.match(await page.locator('[data-mode="workbook"]').innerText(), new RegExp(`\\b${count}\\b`));
      assert.equal(await page.locator(".book-problem").count(), count);
    }
    await page.goto(`${base}learning-plan.html?goal=school-g7-rpa&topic=proportional-representations&locale=en`, { waitUntil: "networkidle" });
    await page.locator("#diagnostic-action").click();
    await page.waitForURL(/unit-workbook\.html/);
    assert.equal(new URL(page.url()).hash, "");
    assert.equal(new URL(page.url()).searchParams.get("standard"), "7.RP.A.2");
    await page.goBack({ waitUntil: "networkidle" });
    if (await page.locator("#teacher-grid").isVisible()) {
      await page.locator("#teacher-grid a").first().click();
    } else {
      await page.locator("#teacher-workspace-link").click();
      await page.waitForURL(/audience=teacher/);
      await page.locator("#teacher-grid a").first().click();
    }
    await page.waitForURL(/unit-workbook\.html/);
    assert.equal(new URL(page.url()).hash, "#unit-concept-2");
    assert.equal(new URL(page.url()).searchParams.get("standard"), "7.RP.A.2");
  } finally { await page.close(); }
});

test("all eight probability mock questions map to review topics supported by their workbook exercises", function () {
  require("../learning/grade7-nsa-study-topics.js");
  require("../grade7-sp-c-mock-bank.js");
  const { items, clusterId } = globalThis.GFIELDGrade7UnitMock;
  const { pack } = require("../learning/grade7-sp-c-unit-workbook.js");
  const { targetIds } = require("../learning/grade7-mock-review-practice.js")[clusterId];
  const topics = globalThis.GFIELDGrade7StudyTopics;
  const expectedTopics = Array(4).fill("equally-likely-outcomes").concat(Array(4).fill("compound-event-outcomes"));
  assert.deepEqual(items.map(item => topics.topicForMockCourse(clusterId, item, targetIds[item.id])), expectedTopics);
  items.forEach((item, index) => {
    const practice = pack.workbookItems.find(candidate => candidate.id === targetIds[item.id]);
    assert.ok(practice.standardIds.includes(topics.standardForCourse(clusterId, expectedTopics[index])), item.id);
  });
});

test("probability review suggests distinct topics and opens the matching concept plan", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(`${base}grade7-sp-c-mock-exam.html?locale=en`);
    await page.locator("#mock-use-timer").uncheck();
    await page.locator("#mock-start").click();
    const items = await page.evaluate(() => GFIELDGrade7UnitMock.items.map(({ id, answer }) => ({ id, answer })));
    for (const item of items.slice(0, 4)) {
      await page.locator(`#mock-question-${item.id} .mock-choice`).nth(item.answer).click();
    }
    await page.locator("#mock-submit").click();
    const links = page.locator(".mock-study-plan-links a");
    assert.deepEqual(await links.evaluateAll(nodes => nodes.map(node => node.dataset.topic)), ["compound-event-outcomes"]);
    await page.locator('.mock-languages [data-locale="zh-Hans"]').click();
    const route = new URL(await links.first().getAttribute("href"));
    assert.equal(route.searchParams.get("locale"), "zh-Hans");
    assert.equal(route.searchParams.get("goal"), "school-g7-spc");
    await links.first().click();
    await page.locator('input[name="priority-g7"][value="compound-event-outcomes"]:checked').waitFor();
    assert.equal(await page.locator('input[name="priority-g7"]:checked').inputValue(), "compound-event-outcomes");
    await page.locator("#study-days").selectOption("5");
    await page.locator("#minutes-per-day").selectOption("60");
    await page.locator("#plan-form").evaluate(form => form.requestSubmit());
    await page.reload();
    assert.equal(await page.locator("#study-days").inputValue(), "5");
    assert.equal(await page.locator("#minutes-per-day").inputValue(), "60");
    const sameResult = page.locator("#grade7-mock-return");
    assert.equal(await sameResult.isVisible(), true);
    const returnRoute = new URL(await sameResult.getAttribute("href"), page.url());
    assert.equal(returnRoute.searchParams.get("mockAttempt"), route.searchParams.get("mockAttempt"));
    assert.equal(returnRoute.searchParams.get("locale"), "zh-Hans");
    const href = new URL(await page.locator("#teacher-grid a").first().getAttribute("href"), page.url());
    assert.equal(href.searchParams.get("cluster"), "7.SP.C");
    assert.equal(href.searchParams.get("standard"), "7.SP.C.8a");
    assert.equal(href.hash, "#unit-concept-2");
    await page.goto(href.href);
    await page.locator("#unit-concept-2").waitFor();
    assert.equal(await page.locator(".book-problem").count(), 4);
    assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
  } finally { await page.close(); }
});
