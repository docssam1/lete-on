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

const additionalMocks = {
  ...require("../grade7-ee-mock-bank.js"),
  ...require("../grade7-g-mock-bank.js"),
  ...require("../grade7-sp-unit-mock-bank.js")
};
const additionalBooks = {
  ...require("../learning/grade7-ee-unit-workbooks.js"),
  ...Object.fromEntries(["g-a", "g-b", "sp-a", "sp-b", "sp-c-models"].map(function (unit) {
    const workbook = require("../learning/grade7-" + unit + "-unit-workbook.js");
    return [workbook.pack.clusterId, workbook];
  }))
};
const practiceByCourse = require("../learning/grade7-mock-review-practice.js");
require("../learning/grade7-nsa-study-topics.js");
const allGrade7Topics = globalThis.GFIELDGrade7StudyTopics;
const additionalCourseCases = [
  ["7.EE.A", "school-g7-eea", [["7.EE.A.1", 1], ["7.EE.A.2", 2]]],
  ["7.EE.B", "school-g7-eeb", [["7.EE.B.3", 1], ["7.EE.B.4a", 2], ["7.EE.B.4b", 3]]],
  ["7.G.A", "school-g7-ga", [["7.G.A.1", 1], ["7.G.A.2", 2], ["7.G.A.3", 3]]],
  ["7.G.B", "school-g7-gb", [["7.G.B.4", 1], ["7.G.B.5", 2], ["7.G.B.6", 3]]],
  ["7.SP.A", "school-g7-spa", [["7.SP.A.1", 1], ["7.SP.A.2", 3]]],
  ["7.SP.B", "school-g7-spb", [["7.SP.B.3", 1], ["7.SP.B.4", 2]]],
  ["7.SP.C.models", "school-g7-spc-models", [["7.SP.C.5", 1], ["7.SP.C.6", 2], ["7.SP.C.7b", 3], ["7.SP.C.8c", 4]]]
];
const grade7PlanLocales = ["ko", "en", "zh-Hans"];

test("each of 56 additional mock questions leads to an existing matching workbook standard and concept", function () {
  const planEngine = require("../learning/learner-plan-engine.js");
  for (const [cluster, goal, expected] of additionalCourseCases) {
    const course = allGrade7Topics.courseForCluster(cluster);
    assert.equal(course.goalId, goal);
    assert.equal(planEngine.GOALS[goal].clusterId, cluster);
    assert.equal(course.mockPage, practiceByCourse[cluster].mockPage);
    assert.deepEqual(course.topicOrder.map(topic => course.standards[topic]), expected.map(([standard]) => standard));
    const { pack } = additionalBooks[cluster];
    for (const item of additionalMocks[cluster].items) {
      const practiceId = practiceByCourse[cluster].targetIds[item.id];
      const topic = allGrade7Topics.topicForMockCourse(cluster, item, practiceId);
      assert.equal(course.standards[topic], item.standard, item.id);
      const [, conceptIndex] = expected.find(([standard]) => standard === item.standard);
      const anchor = allGrade7Topics.anchorForCourse(cluster, topic);
      assert.ok(anchor === "unit-concept-" + conceptIndex || (conceptIndex === 1 && anchor === "unit-concepts"), item.id + " " + anchor);
      assert.ok(pack.conceptPages[conceptIndex - 1]);
      for (const locale of grade7PlanLocales) assert.ok(course.topics[locale][topic].every(text => Boolean(text.trim())));
      assert.ok(pack.workbookItems.some(candidate => candidate.id === practiceId && candidate.standardIds.includes(item.standard)));
      assert.ok(pack.recheckItems.some(candidate => candidate.standardIds.includes(item.standard)));
      assert.equal(allGrade7Topics.topicForMockCourse(cluster, item, ""), null);
    }
  }
});

for (const [cluster, goal, expected] of additionalCourseCases) {
  test(cluster + " takes a mock result through a matching workbook and back to the same attempt", async function () {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    try {
      const course = allGrade7Topics.courseForCluster(cluster);
      const items = additionalMocks[cluster].items;
      const distinctStandards = new Set();
      await page.goto(base + course.mockPage + "?locale=ko&study=1&studyGrade=7");
      await page.locator("#mock-use-timer").uncheck();
      await page.locator("#mock-start").click();
      for (const item of items) {
        if (distinctStandards.has(item.standard)) {
          await page.locator("#mock-question-" + item.id + " .mock-choice").nth(item.answer).click();
        }
        distinctStandards.add(item.standard);
      }
      await page.locator("#mock-submit").click();
      const originalScore = await page.locator(".mock-score strong").innerText();
      const attempt = new URL(page.url()).searchParams.get("mockAttempt");
      assert.ok(attempt);
      const links = page.locator(".mock-study-plan-links a");
      assert.deepEqual(await links.evaluateAll(nodes => nodes.map(node => node.dataset.topic)), course.topicOrder);
      for (const locale of grade7PlanLocales) {
        await page.locator('.mock-languages [data-locale="' + locale + '"]').click();
        assert.deepEqual(await links.allInnerTexts(), course.topicOrder.map(topic => course.topics[locale][topic][0]));
      }
      const urls = await links.evaluateAll(nodes => nodes.map(node => node.href));
      for (const [index, link] of urls.entries()) {
        const topic = course.topicOrder[index];
        const [standard, conceptIndex] = expected[index];
        const url = new URL(link);
        assert.deepEqual([...url.searchParams.keys()].sort(), ["goal", "locale", "mockAttempt", "study", "studyGrade", "topic"]);
        assert.equal(url.searchParams.get("topic"), topic);
        assert.equal(url.searchParams.get("goal"), goal);
        await page.goto(url.href);
        const chosen = page.locator('input[name="priority-g7"]:checked');
        await chosen.waitFor();
        assert.equal(await chosen.inputValue(), topic);
        assert.equal(await page.locator("#goal-id").inputValue(), goal);
        assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
        const back = page.locator(".plan-intro #grade7-mock-return");
        assert.equal(await back.isVisible(), true);
        assert.ok(await back.evaluate(element => element.getBoundingClientRect().bottom < innerHeight));
        if (index === 0) {
          for (const locale of grade7PlanLocales) {
            await page.locator('[data-plan-locale="' + locale + '"]').click();
            assert.equal(await page.locator("html").getAttribute("lang"), locale);
            assert.equal(await chosen.inputValue(), topic);
            assert.equal(await chosen.locator("..").locator("b").textContent(), course.topics[locale][topic][0]);
            assert.doesNotMatch(await page.locator("#footer-tagline").textContent(), /7\.NS\.A/);
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
          }
        }
        const concept = new URL(await page.locator("#teacher-grid a").first().getAttribute("href"), page.url());
        assert.equal(concept.searchParams.get("cluster"), cluster);
        assert.equal(concept.searchParams.get("standard"), standard);
        assert.equal(concept.searchParams.get("locale"), "zh-Hans");
        const recheck = new URL(await page.locator("#teacher-grid a").last().getAttribute("href"), page.url());
        assert.equal(recheck.searchParams.get("standard"), standard);
        assert.equal(recheck.searchParams.get("mode"), "recheck");
        await page.goto(concept.href);
        await page.locator("#unit-concept-" + conceptIndex).waitFor();
        assert.equal(await page.locator("#standard-filter").inputValue(), standard);
        const count = additionalBooks[cluster].pack.workbookItems.filter(item => item.standardIds.includes(standard)).length;
        assert.equal(await page.locator(".book-problem").count(), count);
      }
      await page.goto(urls.at(-1));
      await page.locator("#teacher-workspace-link").click();
      await page.locator("#grade7-mock-return").click();
      assert.equal(new URL(page.url()).searchParams.get("mockAttempt"), attempt);
      assert.equal(new URL(page.url()).searchParams.get("studyGrade"), "7");
      assert.equal(await page.locator(".mock-score strong").innerText(), originalScore);
      assert.deepEqual(errors, []);
    } finally { await page.close(); }
  });
}

test("a full-credit probability-model result opens its own general plan without sharing another course's or tab's attempt", async function () {
  const context = await browser.newContext({ viewport: { width: 740, height: 450 } });
  const page = await context.newPage();
  try {
    const cluster = "7.SP.C.models";
    const course = allGrade7Topics.courseForCluster(cluster);
    await page.goto(base + course.mockPage + "?locale=en");
    await page.locator("#mock-use-timer").uncheck();
    await page.locator("#mock-start").click();
    for (const item of additionalMocks[cluster].items) {
      await page.locator("#mock-question-" + item.id + " .mock-choice").nth(item.answer).click();
    }
    await page.locator("#mock-submit").click();
    const general = page.locator(".mock-study-plan-links a");
    assert.equal(await general.count(), 1);
    const route = new URL(await general.getAttribute("href"));
    assert.equal(route.searchParams.get("goal"), course.goalId);
    assert.ok(!route.searchParams.has("topic"));
    await general.click();
    assert.equal(await page.locator('input[name="priority-g7"]:checked').inputValue(), course.topicOrder[0]);
    assert.equal(await page.locator("#grade7-mock-return").isVisible(), true);
    const other = await context.newPage();
    route.searchParams.set("topic", "unit-rates");
    await other.goto(route.href);
    assert.equal(await other.locator('input[name="priority-g7"]:checked').inputValue(), course.topicOrder[0]);
    assert.equal(await other.locator("#grade7-mock-return").isHidden(), true);
    await page.locator("#goal-id").selectOption("school-g7-spc");
    assert.equal(await page.locator("#grade7-mock-return").isHidden(), true);
    assert.equal(await page.locator('input[name="priority-g7"]:checked').inputValue(), "equally-likely-outcomes");
    await page.locator("#goal-id").selectOption(course.goalId);
    await page.locator("#grade7-mock-return").click();
    assert.equal(await page.locator(".mock-score strong").innerText(), "8 / 8");
  } finally { await context.close(); }
});

const recheckCases = {
  "7.NS.A": "7.NS.A.2d", "7.RP.A": "7.RP.A.1", "7.SP.C": "7.SP.C.7a",
  "7.EE.A": "7.EE.A.2", "7.EE.B": "7.EE.B.4b", "7.G.A": "7.G.A.1", "7.G.B": "7.G.B.5",
  "7.SP.A": "7.SP.A.2", "7.SP.B": "7.SP.B.4", "7.SP.C.models": "7.SP.C.8c"
};
const recheckBooks = {
  ...additionalBooks,
  "7.NS.A": require("../learning/grade7-ns-a-unit-workbook.js"),
  "7.RP.A": require("../learning/grade7-rp-a-unit-workbook.js"),
  "7.SP.C": require("../learning/grade7-sp-c-unit-workbook.js")
};
function workbookRoute(cluster, standard, mode, locale = "en") {
  const query = new URLSearchParams({ cluster, standard, mode, locale, audience: "student", paper: "A4" });
  return base + "unit-workbook.html?" + query;
}
async function grade7Answer(page, item, answer) {
  const card = page.locator('[data-item-id="' + item.id + '"]');
  if (item.choices) await card.locator('[data-answer-id="' + answer + '"]').click();
  else {
    await card.locator(".answer-input").fill(Array.isArray(answer) ? answer.join("/") : String(answer));
    await card.locator(".check-button").click();
  }
}

for (const [cluster, standard] of Object.entries(recheckCases)) {
  test(cluster + " unlocks only its selected student recheck after matching practice", async function () {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    try {
      const book = recheckBooks[cluster];
      const matching = book.pack.workbookItems.filter(item => item.standardIds.includes(standard));
      const newItems = book.pack.recheckItems.filter(item => item.standardIds.includes(standard));
      const mode = page.locator('[data-mode="recheck"]');
      const filter = page.locator("#standard-filter");
      const key = "gfield-unit-workbook-progress:" + cluster + ":v1";
      await page.goto(workbookRoute(cluster, standard, "recheck"));
      await page.locator(".book-problem").first().waitFor();
      assert.equal(new URL(page.url()).searchParams.get("mode"), "workbook");
      assert.equal(await mode.isDisabled(), true);
      assert.ok((await page.locator("#workbook-status").textContent()).trim());
      assert.equal(await page.locator("#local-progress-note").isVisible(), true);
      assert.match(await page.locator("#local-progress-note").textContent(), /practice items/);
      assert.equal(await mode.getAttribute("aria-describedby"), "local-progress-note");
      assert.ok(matching.length > 0 && newItems.length > 0);
      assert.equal(await page.locator(".book-problem").count(), matching.length);
      for (const item of matching) await grade7Answer(page, item, book.solveItem(item));
      assert.equal(await mode.isEnabled(), true);
      assert.match(await page.locator("#local-progress-note").textContent(), /You can now try/);
      assert.equal(await page.evaluate(k => localStorage.getItem(k), book.pack.completionKey), null);
      await page.waitForFunction(([storageKey, count]) => JSON.parse(localStorage.getItem(storageKey))?.correctItemIds.length === count, [key, matching.length]);
      const stored = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
      assert.deepEqual(stored.correctItemIds, matching.map(item => item.id));
      assert.deepEqual(Object.keys(stored).sort(), ["correctByStandard", "correctItemIds", "packId", "schemaVersion", "totalByStandard"]);
      await mode.click();
      assert.equal(new URL(page.url()).searchParams.get("mode"), "recheck");
      assert.deepEqual([...new URL(page.url()).searchParams.keys()].sort(), ["audience", "cluster", "locale", "mode", "paper", "standard"]);
      assert.deepEqual(await page.locator(".book-problem").evaluateAll(nodes => nodes.map(node => node.dataset.itemId)), newItems.map(item => item.id));
      assert.equal(await page.locator(".teacher-key,.teacher-move").count(), 0);
      await grade7Answer(page, newItems[0], book.solveItem(newItems[0]));
      assert.deepEqual(await page.evaluate(k => JSON.parse(localStorage.getItem(k)), key), stored);
      await page.reload();
      await filter.waitFor();
      assert.equal(new URL(page.url()).searchParams.get("mode"), "recheck");
      assert.equal(await filter.inputValue(), standard);
      await filter.selectOption("");
      assert.equal(new URL(page.url()).searchParams.get("mode"), "workbook");
      assert.equal(await mode.isDisabled(), true);
      assert.equal(await page.locator(".book-problem").count(), book.pack.workbookItems.length);
    } finally { await context.close(); }
  });
}

test("Grade 7 filtered practice in two tabs keeps both sets of item IDs and scopes corrections", async function () {
  const context = await browser.newContext();
  try {
    const cluster = "7.EE.B";
    const book = recheckBooks[cluster];
    const first = book.pack.workbookItems.find(item => item.standardIds.includes("7.EE.B.3"));
    const second = book.pack.workbookItems.find(item => item.standardIds.includes("7.EE.B.4a"));
    const pageA = await context.newPage();
    const pageB = await context.newPage();
    await pageA.goto(workbookRoute(cluster, "7.EE.B.3", "workbook"));
    await pageB.goto(workbookRoute(cluster, "7.EE.B.4a", "workbook"));
    await Promise.all([pageA.locator(".book-problem").first().waitFor(), pageB.locator(".book-problem").first().waitFor()]);
    await Promise.all([grade7Answer(pageA, first, book.solveItem(first)), grade7Answer(pageB, second, book.solveItem(second))]);
    const key = "gfield-unit-workbook-progress:7.EE.B:v1";
    const ids = () => pageA.evaluate(storageKey => JSON.parse(localStorage.getItem(storageKey))?.correctItemIds, key);
    await pageA.waitForFunction(storageKey => JSON.parse(localStorage.getItem(storageKey))?.correctItemIds.length === 2, key);
    assert.deepEqual(await ids(), [first.id, second.id]);
    await grade7Answer(pageA, first, first.choices.find(choice => choice.id !== book.solveItem(first)).id);
    await pageA.waitForFunction(storageKey => JSON.parse(localStorage.getItem(storageKey))?.correctItemIds.length === 1, key);
    assert.deepEqual(await ids(), [second.id]);
    await pageA.reload();
    await pageA.locator(".book-problem").first().waitFor();
    assert.equal(await pageA.locator("#progress-chip").textContent(), "0 / 3");
  } finally { await context.close(); }
});

test("a Grade 7 review plan links its student recheck and keeps the My Study sequence", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  try {
    await context.addInitScript(() => {
      const key = "gfield-boarding-study-plan:v1";
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({
        version: 1, items: ["7.SP.C.models", "amc8-2023"], active: "7.SP.C.models", opened: {}
      }));
    });
    await page.goto(base + "boarding-roadmap.html?grade=7&locale=zh-Hans#my-study");
    await page.locator('#study-current a[href*="grade7-sp-c-models-mock-exam.html"]').click();
    await page.locator("#mock-use-timer").uncheck();
    await page.locator("#mock-start").click();
    await page.locator("#mock-submit").click();
    const examAttempt = new URL(page.url()).searchParams.get("mockAttempt");
    assert.ok(examAttempt);
    await page.locator('.mock-study-plan a[data-topic="compound-event-simulation"]').click();
    const standard = "7.SP.C.8c";
    const recheck = page.locator('#today-blocks a[href*="mode=recheck"]');
    const route = new URL(await recheck.getAttribute("href"));
    assert.equal(route.searchParams.get("standard"), standard);
    assert.equal(route.searchParams.get("audience"), "student");
    assert.equal(route.searchParams.get("studyGrade"), "7");
    assert.equal(route.searchParams.has("mockAttempt"), false);
    await recheck.click();
    const book = recheckBooks["7.SP.C.models"];
    const mode = page.locator('[data-mode="recheck"]');
    await page.locator(".book-problem").first().waitFor();
    assert.equal(await mode.isDisabled(), true);
    for (const item of book.pack.workbookItems.filter(item => item.standardIds.includes(standard))) {
      await grade7Answer(page, item, book.solveItem(item));
    }
    await mode.click();
    assert.equal(await page.locator(".book-problem").count(), 1);
    await page.locator("#study-return-link").click();
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("gfield-boarding-study-plan:v1")));
    assert.deepEqual(stored.items, ["7.SP.C.models", "amc8-2023"]);
    assert.equal(stored.active, "7.SP.C.models");
    assert.notEqual(await page.locator("#study-current .study-scene").getAttribute("data-study-state"), "complete");
    const mockResult = page.locator('#study-current a[href*="grade7-sp-c-models-mock-exam.html"]');
    assert.equal(new URL(await mockResult.getAttribute("href")).searchParams.get("mockAttempt"), examAttempt);
    await mockResult.click();
    assert.equal(await page.locator(".mock-score strong").innerText(), "0 / 8");
  } finally { await context.close(); }
});

test("all Grade 7 review-plan topics have their own new recheck items", function () {
  let checked = 0;
  for (const [cluster, course] of Object.entries(allGrade7Topics.courses)) {
    const { workbookItems, recheckItems } = recheckBooks[cluster].pack;
    const workbookIds = new Set(workbookItems.map(item => item.id));
    for (const standard of Object.values(course.standards)) {
      const matches = item => item.standardIds.some(id => id === standard || (id.startsWith(standard) && /^[a-z]$/.test(id.slice(standard.length))));
      assert.ok(workbookItems.some(matches), standard);
      const nextItems = recheckItems.filter(matches);
      assert.ok(nextItems.length > 0 && nextItems.every(item => !workbookIds.has(item.id)), standard);
      checked++;
    }
  }
  assert.equal(checked, 28);
});
