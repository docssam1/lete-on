"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const test = require("node:test");
const { chromium } = require("playwright");
require("../grade7-ns-a-mock-bank.js");
const exam = globalThis.GFIELDGrade7NSAExam;
require("../grade7-rp-a-mock-bank.js");
const rpExam = globalThis.GFIELDGrade7UnitMock;
require("../amc8-grade7-mock-bank.js");
const amcExam = globalThis.GFIELDGrade7UnitMock;
const mockPractice = require("../learning/grade7-mock-review-practice.js");
const root = path.resolve(__dirname, "..", "..");
let server;
let browser;
let url;

test.before(async function () {
  server = http.createServer(function (request, response) {
    const pathname = new URL(request.url, "http://127.0.0.1").pathname;
    const file = path.resolve(root, `.${decodeURIComponent(pathname)}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      response.writeHead(404); response.end("Not found"); return;
    }
    const type = file.endsWith(".html") ? "text/html" : file.endsWith(".css") ? "text/css" : file.endsWith(".js") ? "text/javascript" : "application/octet-stream";
    response.writeHead(200, { "content-type": `${type}; charset=utf-8` });
    fs.createReadStream(file).pipe(response);
  });
  await new Promise(function (resolve) { server.listen(0, "127.0.0.1", resolve); });
  url = `http://127.0.0.1:${server.address().port}/boarding-school-math/grade7-ns-a-mock-exam.html`;
  const launchOptions = { headless: true };
  if (process.env.GFIELD_CHROME_EXECUTABLE) launchOptions.executablePath = process.env.GFIELD_CHROME_EXECUTABLE;
  browser = await chromium.launch(launchOptions);
});

test.after(async function () {
  if (browser) await browser.close();
  if (server) await new Promise(function (resolve) { server.close(resolve); });
});

test("statistics plots and simulation solutions agree with their displayed observations", function () {
  const forms = require("../grade7-sp-unit-mock-bank.js");
  const comparison = forms["7.SP.B"].items.find(item => item.id === "sp-b-m04");
  const [first, second] = comparison.dotPlot.groups;
  assert.deepEqual(first.map(value => value + 1), second);
  const shared = Array.from(new Set(first.filter(value => second.includes(value))));
  assert.deepEqual(shared, [4, 5, 6]);
  for (const locale of ["ko", "en", "zh-Hans"]) {
    const values = comparison.choices[comparison.answer][locale].match(/\d+/g).map(Number);
    assert.deepEqual(values.slice(-3), shared);
  }

  const simulation = forms["7.SP.C.models"].items.find(item => item.id === "sp-cm-m08");
  const pairs = simulation.prompt.en.match(/\b\d{2}\b/g);
  assert.equal(pairs.length, 10);
  assert.ok(pairs.includes("02") && pairs.includes("09"));
  const successes = pairs.filter(pair => Array.from(pair).filter(digit => Number(digit) <= 3).length === 1);
  assert.deepEqual(successes, ["15", "37", "62", "91", "09", "28"]);
  for (const locale of ["ko", "en", "zh-Hans"]) {
    assert.deepEqual(simulation.solution[locale].split(/[.;。]/)[0].replace(/\d+\/\d+/g, "").match(/\d{2}/g), successes);
    assert.match(simulation.choices[simulation.answer][locale], /6\/10/);
  }
});

test("the original mock covers the declared Grade 7 rational-number standards with unique, keyed items", function () {
  assert.equal(exam.id, "gfield-grade7-ns-a-mock-v1");
  assert.equal(exam.durationMinutes, 40);
  assert.equal(exam.items.length, 14);
  assert.equal(new Set(exam.items.map(function (item) { return item.id; })).size, exam.items.length);
  assert.deepEqual(exam.standards, ["7.NS.A.1", "7.NS.A.2", "7.NS.A.3"]);
  assert.deepEqual(exam.items.reduce(function (counts, item) { counts[item.standard] = (counts[item.standard] || 0) + 1; return counts; }, {}), {
    "7.NS.A.1": 5, "7.NS.A.2": 5, "7.NS.A.3": 4
  });
  for (const item of exam.items) {
    assert.equal(item.choices.length, 4, item.id);
    assert.ok(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < item.choices.length, item.id);
    assert.ok(item.focus && item.prompt && item.solution, item.id);
    assert.equal(new Set(item.choices).size, item.choices.length, item.id);
  }
  const expected = {
    "ns-a-m01": "1/12", "ns-a-m02": "11/10", "ns-a-m03": "0.55", "ns-a-m04": "2.75°C",
    "ns-a-m05": "−5/4", "ns-a-m06": "−2/3", "ns-a-m07": "−15/16", "ns-a-m08": "3/2",
    "ns-a-m09": "−6", "ns-a-m10": "0.58333…", "ns-a-m11": "4/3", "ns-a-m12": "−30m",
    "ns-a-m13": "1/8L", "ns-a-m14": "−$8.00"
  };
  for (const item of exam.items) assert.equal(item.choices[item.answer], expected[item.id], item.id);
});

test("every Grade 7 mock item has different practice within the corresponding standard", function () {
  const workbookByCluster = {
    "7.NS.A": require("../learning/grade7-ns-a-unit-workbook.js").pack,
    "7.RP.A": require("../learning/grade7-rp-a-unit-workbook.js").pack
  };
  const expectedExtras = {
    "g7nsa-pr03": (385 - 260) / 100, "g7nsa-pr04": (480 - 725) / 100 + "°C",
    "g7nsa-pr09": String(-56 / 8), "g7nsa-pr11": "1/3",
    "g7nsa-pr14": "−$" + ((2675 - 3 * 650) / 100).toFixed(2),
    "g7rpa-pr02": "$" + (14.4 / 8).toFixed(2), "g7rpa-pr04": "3/20 L", "g7rpa-pr08": "(0, 0)",
    "g7rpa-pr09": "The distance is 12 km in 1 hour.", "g7rpa-pr10": "$" + (90 * 7 / 10),
    "g7rpa-pr12": (7.5 / 2.5 * 6) + " km", "g7rpa-pr13": "$" + (80 + 80 / 8),
    "g7rpa-pr14": ((92 - 80) / 80 * 100) + "%"
  };
  for (const mock of [exam, rpExam]) {
    const course = mockPractice[mock.clusterId];
    assert.deepEqual(Object.keys(course.targetIds), mock.items.map(item => item.id));
    assert.equal(new Set(Object.values(course.targetIds)).size, mock.items.length);
    for (const question of mock.items) {
      const id = course.targetIds[question.id];
      const practice = course.extras[id] || workbookByCluster[mock.clusterId].workbookItems.find(item => item.id === id);
      assert.ok(practice && practice.standardIds.some(standard => standard === question.standard ||
        standard.startsWith(question.standard) && /^[a-z]$/.test(standard.slice(question.standard.length))), question.id);
      assert.notEqual(question.prompt, practice.prompt.ko, question.id);
      if (!course.extras[id]) continue;
      for (const locale of ["ko", "en", "zh-Hans"]) {
        assert.ok(practice.prompt[locale] && practice.hint[locale], id);
        assert.ok(practice.solution[locale].length >= 20, id);
        assert.equal(new Set(practice.choices.map(choice => choice.label[locale])).size, 4, id);
      }
      assert.doesNotMatch(practice.solution.ko, /[\u3400-\u9fff]/u);
      assert.doesNotMatch(practice.solution.en, /[\u3400-\u9fff가-힣]/u);
      assert.equal(practice.choices.find(choice => choice.id === practice.correct).label.en.replace(/^−(?=\d)/, "-"),
        String(expectedExtras[id]), id);
    }
  }
});

test("Grade 7 expressions forms map each new question to different practice on the same standard", function () {
  const forms = require("../grade7-ee-mock-bank.js");
  const workbooks = require("../learning/grade7-ee-unit-workbooks.js");
  const locales = ["ko", "en", "zh-Hans"];
  assert.deepEqual(Object.keys(forms), ["7.EE.A", "7.EE.B"]);
  for (const [cluster, form] of Object.entries(forms)) {
    assert.equal(form.items.length, 8);
    assert.equal(new Set(form.items.map(item => item.answer)).size, 4, cluster);
    const practiceByQuestion = mockPractice[cluster].targetIds;
    assert.deepEqual(Object.keys(practiceByQuestion), form.items.map(item => item.id));
    assert.equal(new Set(Object.values(practiceByQuestion)).size, 8, cluster);
    for (const item of form.items) {
      const practice = workbooks[cluster].pack.workbookItems.find(entry => entry.id === practiceByQuestion[item.id]);
      assert.ok(practice, item.id);
      assert.deepEqual(practice.standardIds, [item.standard], item.id);
      assert.equal(item.choices.length, 4, item.id);
      for (const locale of locales) {
        assert.notEqual(item.prompt[locale], practice.prompt[locale], item.id);
        assert.equal(new Set(item.choices.map(option => typeof option === "string" ? option : option[locale])).size, 4, item.id);
      }
    }
  }
  assert.deepEqual(forms["7.EE.B"].items.slice(-3).map(item => item.numberLines[item.answer]), [
    { value: 5, closed: false, direction: "left" },
    { value: 4, closed: true, direction: "left" },
    { value: 5, closed: true, direction: "right" }
  ]);
});

test("Grade 7 unit mocks restore answers and honour the chosen time limit", async function () {
  for (const [slug, timed, locale, toggle] of [
    ["grade7-ns-a", true, "en", "Use the time limit"], ["grade7-rp-a", false, "zh-Hans", "启用答题时限"]
  ]) {
    const lesson = slug === "grade7-ns-a" ? exam : rpExam;
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
      const clock = new Date("2026-12-13T04:00:00Z");
      await page.clock.install({ time: clock });
      const plain = new URL(`${slug}-mock-exam.html?locale=${locale}`, url);
      await page.goto(plain.href);
      const limit = page.getByRole("checkbox", { name: toggle });
      assert.equal(await limit.isChecked(), true);
      if (!timed) await limit.uncheck();
      await page.locator("#mock-start").click();
      const choice = page.locator(".mock-question").first().locator(".mock-choice").nth(lesson.items[0].answer);
      await choice.click();
      const attempt = new URL(page.url()).searchParams.get("mockAttempt");
      assert.ok(attempt);
      const deadline = await page.evaluate(id => JSON.parse(sessionStorage.getItem(`gfield:unit-mock:v1:${id}`)).deadline, lesson.id);
      if (timed) assert.ok(Number.isSafeInteger(deadline));
      else assert.equal(deadline, null);
      const timer = page.locator("#mock-timer");
      assert.equal(await timer.isVisible(), timed);
      await page.clock.setSystemTime(timed ? deadline - 1799000 : clock.getTime() + 3600000);
      await page.reload();
      assert.equal(await choice.getAttribute("aria-pressed"), "true");
      assert.equal(await page.locator("#mock-results").isVisible(), false);
      assert.equal(await page.evaluate(() => document.activeElement.id), `mock-prompt-${lesson.items[1].id}`);
      if (timed) assert.match(await timer.innerText(), /^29:5[6-9]$/u);
      else assert.equal(await timer.isVisible(), false);
      await page.goto(plain.href);
      assert.equal(new URL(page.url()).searchParams.get("mockAttempt"), attempt);
      assert.equal(await choice.getAttribute("aria-pressed"), "true");

      if (timed) {
        await page.clock.setSystemTime(deadline + 1000);
        await page.reload();
      } else await page.locator("#mock-submit").click();
      assert.equal(await page.locator("#mock-results-score strong").textContent(), "1 / 14");
      assert.equal(new URL(page.url()).searchParams.get("mockAttempt"), attempt);
      await page.reload();
      assert.equal(await page.locator("#mock-results-score strong").textContent(), "1 / 14");
      const summaries = await page.evaluate(id => GFIELDLocalLearningRecord.storage.loadGfieldMockResultHistory(id), lesson.id);
      assert.equal(summaries.length, 1);
      assert.equal(summaries[0].score.answered, 1);
    } finally { await page.close(); }
  }
});

test("the two public unit mocks link missed items to practice and restore the same result", async function () {
  for (const [mock, itemNumber, entryLocale, returnLocale, width] of [
    [exam, 3, "ko", "en", 390], [exam, 5, "en", "zh-Hans", 1440],
    [exam, 9, "zh-Hans", "ko", 844], [rpExam, 12, "ko", "zh-Hans", 390],
    [rpExam, 5, "en", "ko", 1440], [rpExam, 14, "zh-Hans", "en", 844]
  ]) {
    const page = await browser.newPage({ viewport: { width, height: width === 844 ? 390 : 844 } });
    const plan = mockPractice[mock.clusterId];
    const item = mock.items[itemNumber - 1];
    const target = plan.targetIds[item.id];
    try {
      await page.goto(new URL(plan.mockPage + "?study=1&studyGrade=7&locale=" + entryLocale, url).href);
      await page.locator("#mock-start").click();
      await page.locator("#mock-question-" + mock.items[0].id).locator("button").nth(mock.items[0].answer).click();
      await page.locator("#mock-question-" + item.id).locator("button").nth((item.answer + 1) % 4).click();
      await page.locator("#mock-submit").click();
      assert.equal(await page.locator(".mock-score strong").innerText(), "1 / 14");
      assert.equal(await page.locator(".mock-practice-link").count(), 13);
      assert.match(await page.locator(".mock-review-practice-status").textContent(), /0.*13/);
      assert.equal(await page.locator(".mock-review [data-correct=true] a").count(), 0);
      for (const question of mock.items.slice(1)) {
        const destination = new URL(await page.locator("#mock-result-" + question.id + " a").getAttribute("href"));
        assert.equal(destination.hash, "#practice-" + plan.targetIds[question.id]);
        assert.equal(destination.searchParams.get("mockQuestion"), question.id);
        assert.equal(destination.searchParams.get("locale"), entryLocale);
      }
      const oldSummary = await page.evaluate(examId => GFIELDLocalLearningRecord.storage.loadGfieldMockResultHistory(examId), mock.id);
      assert.equal(oldSummary.length, 1);
      await page.locator("#mock-result-" + item.id + " a").click();
      const exercise = page.locator("#practice-" + target);
      await page.waitForFunction(id => document.activeElement.id === "practice-" + id, target);
      assert.equal(await page.locator("html").getAttribute("lang"), entryLocale);
      assert.equal(await exercise.getAttribute("data-item-id"), target);
      assert.equal(await exercise.locator(".choice-button").count(), 4);
      const extra = plan.extras[target];
      const explanation = exercise.locator("details.student-worked-solution");
      await explanation.locator("summary").click();
      assert.ok((await explanation.locator("p").innerText()).length >= 20);
      if (extra) {
        const progress = await page.locator("#progress-chip").textContent();
        await exercise.locator(".choice-button:not([data-answer-id=" + extra.correct + "])").first().click();
        assert.equal(await exercise.locator(".choice-feedback.wrong").count(), 1);
        await exercise.locator("[data-answer-id=" + extra.correct + "]").click();
        assert.equal(await exercise.locator(".choice-feedback.correct").count(), 1);
        assert.equal(await page.locator("#progress-chip").textContent(), progress);
      } else {
        const workbook = mock === exam ? require("../learning/grade7-ns-a-unit-workbook.js") : require("../learning/grade7-rp-a-unit-workbook.js");
        const practiceItem = workbook.pack.workbookItems.find(candidate => candidate.id === target);
        await exercise.locator('[data-answer-id="' + workbook.solveItem(practiceItem) + '"]').click();
      }
      const back = exercise.locator(".unit-mock-return");
      await page.emulateMedia({ media: "print" });
      assert.equal(await back.isVisible(), false);
      if (extra) assert.equal(await exercise.isVisible(), false);
      await page.emulateMedia({ media: "screen" });
      await page.locator("#locale-select").selectOption(returnLocale);
      assert.equal(new URL(await back.getAttribute("href")).searchParams.get("locale"), returnLocale);
      await back.click();
      await page.waitForFunction(id => document.activeElement.id === "mock-result-" + id, item.id);
      assert.equal(await page.locator("html").getAttribute("lang"), returnLocale);
      assert.equal(await page.locator(".mock-score strong").innerText(), "1 / 14");
      assert.match(await page.locator(".mock-review-practice-status").textContent(), /1.*13/);
      assert.equal(await page.locator("#mock-result-" + item.id + " .mock-practice-complete").isVisible(), true);
      const next = mock.items.slice(1).find(candidate => candidate !== item);
      assert.equal(new URL(await page.locator(".mock-next-related-practice").getAttribute("href")).searchParams.get("mockQuestion"), next.id);
      assert.deepEqual(await page.evaluate(examId => GFIELDLocalLearningRecord.storage.loadGfieldMockResultHistory(examId), mock.id), oldSummary);
      await page.reload();
      assert.equal(await page.locator(".mock-score strong").innerText(), "1 / 14");
      assert.equal(await page.locator("#mock-result-" + item.id + " .mock-practice-complete").isVisible(), true);
      await page.locator("#mock-results button.primary-action").click();
      await page.locator("#mock-start").waitFor();
      assert.equal(new URL(page.url()).searchParams.has("mockAttempt"), false);
      assert.equal(await page.locator("#mock-results").isVisible(), false);
    } finally { await page.close(); }
  }
});

test("the probability mock saves interleaved standards and restores targeted workbook review", async function () {
  const page = await browser.newPage({ viewport: { width: 740, height: 360 } });
  const examId = "gfield-grade7-sp-c-mock-v1";
  try {
    await page.goto(new URL("grade7-sp-c-mock-exam.html?locale=en", url).href);
    await page.locator("#mock-use-timer").uncheck();
    await page.locator("#mock-start").click();
    const question = page.locator("#mock-question-sp-c-m01");
    await question.getByRole("button").nth(0).click();
    await page.locator("#mock-question-sp-c-m02").getByRole("button").nth(1).click();
    await page.locator('.mock-languages button[data-locale="zh-Hans"]').click();
    assert.equal(await page.locator('#mock-question-sp-c-m02 button[aria-pressed="true"]').count(), 1);
    assert.match(await page.locator("#mock-progress").innerText(), /2/);
    await page.locator("#mock-submit").click();
    assert.equal(await page.locator(".mock-score strong").innerText(), "1 / 8");
    const read = () => page.evaluate(id => GFIELDLocalLearningRecord.storage.loadGfieldMockResultHistory(id), examId);
    const history = await read();
    assert.equal(history.length, 1);
    assert.deepEqual(history[0].standards, [
      { id: "7.SP.C.7a", correct: 1, total: 4 },
      { id: "7.SP.C.8a", correct: 0, total: 2 },
      { id: "7.SP.C.8b", correct: 0, total: 2 }
    ]);
    assert.deepEqual(history[0].reviewFocuses.map(focus => focus.standard),
      ["7.SP.C.7a", "7.SP.C.7a", "7.SP.C.7a", "7.SP.C.8a", "7.SP.C.8b", "7.SP.C.8b", "7.SP.C.8a"]);
    assert.deepEqual(history[0].reviewFocuses.map(focus => focus.itemId),
      ["sp-c-m01", "sp-c-m03", "sp-c-m04", "sp-c-m05", "sp-c-m06", "sp-c-m07", "sp-c-m08"]);
    assert.match(await page.locator("#mock-results-title").innerText(), /概率|样本空间/);
    assert.match(await page.locator("#mock-result-sp-c-m06").innerText(), /表格|有序数对/);
    assert.match(await page.locator(".mock-result-boundary").innerText(), /8.*7\.SP\.C/u);
    await page.locator('.mock-languages button[data-locale="en"]').click();
    assert.match(await page.locator("#mock-result-sp-c-m06").innerText(), /table row|ordered pairs/i);
    const reviewUrls = await page.locator(".mock-practice-link").evaluateAll(links => links.map(link => link.href));
    assert.deepEqual(reviewUrls.map(value => new URL(value).hash),
      ["#practice-g7spc-01", "#practice-g7spc-03", "#practice-g7spc-04", "#practice-g7spc-05", "#practice-g7spc-06", "#practice-g7spc-07", "#practice-g7spc-08"]);
    const lastItem = page.locator("#mock-result-sp-c-m08");
    await lastItem.locator(".mock-practice-link").click();
    const target = page.locator("#practice-g7spc-08");
    await target.waitFor();
    const expected = await page.evaluate(() => {
      const workbook = GFIELDGrade7SPCUnitWorkbook;
      return workbook.formatResult(workbook.pack.workbookItems.find(item => item.id === "g7spc-08"));
    });
    await target.locator(".answer-input").fill(expected);
    await target.locator(".check-button").click();
    await page.locator("#locale-select").selectOption("zh-Hans");
    await target.locator(".unit-mock-return").click();
    await page.waitForFunction(() => document.activeElement.id === "mock-result-sp-c-m08");
    assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
    assert.equal(await lastItem.locator(".mock-practice-complete").isVisible(), true);
    assert.deepEqual(await read(), history);
  } finally { await page.close(); }
});

test("the practice can open without session storage and leaves the mock result open", async function () {
  const page = await browser.newPage();
  try {
    await page.addInitScript(() => Object.defineProperty(window, "sessionStorage", {
      get() { throw new Error("session storage unavailable"); }
    }));
    await page.goto(url + "?locale=ko");
    await page.locator("#mock-start").click();
    assert.equal(await page.locator("#mock-draft-status").isVisible(), true);
    await page.locator("#mock-submit").click();
    const link = page.locator("#mock-result-ns-a-m03 a");
    assert.equal(await page.locator(".mock-next-related-practice").count(), 0);
    assert.equal(await link.getAttribute("target"), "_blank");
    const [workbook] = await Promise.all([page.context().waitForEvent("page"), link.click()]);
    await workbook.locator("#practice-g7nsa-pr03").waitFor();
    assert.equal(await workbook.locator(".unit-mock-return").count(), 0);
    assert.equal(await page.locator(".mock-score strong").innerText(), "0 / 14");
    assert.equal(new URL(page.url()).searchParams.has("mockAttempt"), false);
    await workbook.close();
  } finally { await page.close(); }
});

test("the public 7.NS.A result hands off only missed topics to a localized study plan", async function () {
  const page = await browser.newPage();
  try {
    await page.goto(url + "?locale=ko");
    await page.locator("#mock-start").click();
    for (const item of exam.items) {
      if (item.id === "ns-a-m10") continue;
      await page.locator(`#mock-question-${item.id} .mock-choice`).nth(item.answer).click();
    }
    await page.locator("#mock-submit").click();
    const section = page.locator(".mock-study-plan");
    assert.equal(await section.locator("a").count(), 1);
    const link = section.locator("a").first();
    assert.equal(await link.innerText(), "분수와 소수 표현");
    let target = new URL(await link.getAttribute("href"), page.url());
    assert.deepEqual(Array.from(target.searchParams.keys()).sort(), ["goal", "locale", "mockAttempt", "topic"]);
    assert.equal(target.searchParams.get("mockAttempt"), new URL(page.url()).searchParams.get("mockAttempt"));
    assert.equal(target.searchParams.get("topic"), "rational-decimal");
    await page.locator('.mock-languages [data-locale="zh-Hans"]').click();
    assert.equal(await link.innerText(), "分数与小数表示");
    target = new URL(await link.getAttribute("href"), page.url());
    assert.equal(target.searchParams.get("locale"), "zh-Hans");
    await link.click();
    const choice = page.locator('input[name="priority-g7"][value="rational-decimal"]');
    await choice.waitFor();
    assert.equal(await choice.isChecked(), true);
    await page.locator('[data-plan-locale="en"]').click();
    assert.equal(await choice.isChecked(), true);
    await page.locator("#plan-form .primary-action").click();
    assert.equal(new URL(page.url()).searchParams.get("topic"), "rational-decimal");
    await page.goBack();
    assert.equal(await page.locator(".mock-study-plan").count(), 1);
    assert.equal(await page.locator("#mock-result-ns-a-m10").count(), 1);
  } finally { await page.close(); }
});

test("a fully correct public 7.NS.A result offers only the general Grade 7 plan", async function () {
  const page = await browser.newPage();
  try {
    await page.goto(url + "?locale=en");
    await page.locator("#mock-start").click();
    for (const item of exam.items) await page.locator(`#mock-question-${item.id} .mock-choice`).nth(item.answer).click();
    await page.locator("#mock-submit").click();
    const links = page.locator(".mock-study-plan a");
    assert.equal(await links.count(), 1);
    assert.equal(await links.innerText(), "View a general Grade 7 plan");
    const target = new URL(await links.getAttribute("href"), page.url());
    assert.deepEqual(Array.from(target.searchParams.keys()).sort(), ["goal", "locale", "mockAttempt"]);
  } finally { await page.close(); }
});

test("the GFIELD proportional-relationships form covers 7.RP.A with unique, keyed original items", function () {
  assert.equal(rpExam.id, "gfield-grade7-rp-a-mock-v1");
  assert.equal(rpExam.formVersion, "2026-11-04-v1");
  assert.equal(rpExam.durationMinutes, 40);
  assert.equal(rpExam.clusterId, "7.RP.A");
  assert.equal(rpExam.items.length, 14);
  assert.deepEqual(rpExam.standards, ["7.RP.A.1", "7.RP.A.2", "7.RP.A.3"]);
  assert.deepEqual(rpExam.items.reduce(function (counts, item) { counts[item.standard] = (counts[item.standard] || 0) + 1; return counts; }, {}), {
    "7.RP.A.1": 4, "7.RP.A.2": 5, "7.RP.A.3": 5
  });
  assert.equal(new Set(rpExam.items.map(function (item) { return item.id; })).size, 14);
  for (const item of rpExam.items) {
    assert.equal(item.choices.length, 4, item.id);
    assert.ok(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < 4, item.id);
    assert.equal(new Set(item.choices).size, 4, item.id);
  }
  assert.deepEqual(rpExam.items.map(function (item) { return item.choices[item.answer]; }), ["52마일", "$2.55", "27쪽", "1/10컵", "3.5", "x: 2, 4, 6 · y: 5, 10, 15", "y = 3.60x", "(0, 0)", "x가 1일 때 y는 4.5이다", "$90", "$127.20", "16km", "$55.20", "25%"]);
});

test("the original GFIELD AMC 8 style form has 25 uniquely keyed questions across five reasoning areas", function () {
  assert.equal(amcExam.id, "gfield-grade7-amc8-style-mock-v2");
  assert.equal(amcExam.formVersion, "2026-11-04-v2");
  assert.equal(amcExam.durationMinutes, 40);
  assert.equal(amcExam.items.length, 25);
  assert.equal(new Set(amcExam.items.map(function (item) { return item.id; })).size, 25);
  assert.deepEqual(amcExam.standards, ["수 감각·비율", "대수·규칙", "기하·공간", "경우의 수·확률", "정수·자료 해석"]);
  assert.deepEqual(amcExam.items.reduce(function (counts, item) { counts[item.standard] = (counts[item.standard] || 0) + 1; return counts; }, {}), {
    "수 감각·비율": 5, "대수·규칙": 5, "기하·공간": 5, "경우의 수·확률": 5, "정수·자료 해석": 5
  });
  const expected = ["1,000", "47", "35cm²", "6", "26권", "7.5컵", "11", "80°", "7/8", "16점", "19", "15", "13cm", "60", "3.5점", "10", "73", "12", "3/7", "45%", "47", "12cm", "64cm²", "60", "119"];
  const standardByItem = [];
  const correctChoiceCounts = [0, 0, 0, 0, 0];
  const difficultyCounts = [0, 0, 0, 0, 0];
  for (let index = 0; index < amcExam.items.length; index += 1) {
    const item = amcExam.items[index];
    assert.equal(item.choices.length, 5, item.id);
    assert.equal(new Set(item.choices).size, 5, item.id);
    assert.ok(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < 5, item.id);
    assert.ok(item.prompt && item.solution && item.focus, item.id);
    assert.equal(item.choices[item.answer], expected[index], item.id);
    assert.equal(item.difficultyBand, Math.floor(index / 5) + 1, item.id);
    correctChoiceCounts[item.answer] += 1;
    difficultyCounts[item.difficultyBand - 1] += 1;
    standardByItem.push(item.standard);
    if (item.dataTable) for (const row of item.dataTable.rows) assert.equal(row.length, item.dataTable.headers.length, item.id);
  }
  assert.deepEqual(correctChoiceCounts, [5, 5, 5, 5, 5]);
  assert.deepEqual(difficultyCounts, [5, 5, 5, 5, 5]);
  assert.equal(new Set(standardByItem.slice(0, 5)).size, 5, "question topics should be mixed rather than grouped by domain");
  assert.equal(amcExam.items.filter(function (item) { return item.dataTable; }).length, 3);
});

test("the GFIELD AMC 8 style mock records an answer-safe domain summary and its own review path", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  const amcUrl = new URL("amc8-grade7-mock-exam.html", url).href;
  await page.goto(amcUrl, { waitUntil: "networkidle" });
  assert.match(await page.locator("h1").innerText(), /문제를 읽고 연결하는[\s\S]*지필드 경시 모의고사/);
  assert.match(await page.locator("#mock-start-panel").innerText(), /학교·대회 성적을 입력하지 않아요/);
  assert.match(await page.locator("#mock-start-panel").innerText(), /40분 동안 계산기 없이/);
  assert.equal(await page.locator("input").count(), 0);
  await page.getByRole("button", { name: "지필드 모의고사 시작" }).click();
  assert.equal(await page.locator(".mock-question").count(), 25);
  assert.equal(await page.locator(".mock-data-table").count(), 3);
  assert.equal(await page.locator('.mock-question .mock-choice-mark:text-is("E")').count(), 25);
  assert.ok(await page.locator('.mock-question .math-fraction[aria-label="8분의 7"]').count() > 0, "fractions remain stacked in the mock" );
  for (const item of amcExam.items) await page.locator(`#mock-question-${item.id} .mock-choice`).nth(item.answer).click();
  await page.getByRole("button", { name: "답안 제출" }).click();
  assert.match(await page.locator(".mock-score").innerText(), /25 \/ 25/);
  assert.deepEqual(await page.locator(".mock-standard-results article").allInnerTexts(), [
    "수 감각·비율\n5 / 5 정답", "대수·규칙\n5 / 5 정답", "기하·공간\n5 / 5 정답", "경우의 수·확률\n5 / 5 정답", "정수·자료 해석\n5 / 5 정답"
  ]);
  assert.equal(await page.locator(".mock-review .mock-data-table").count(), 3);
  const nextPractice = new URL(await page.locator(".mock-next-study a[href*='amc8-topic-practice']").getAttribute("href"));
  assert.equal(nextPractice.pathname, "/boarding-school-math/amc8-topic-practice.html");
  assert.equal(nextPractice.searchParams.get("grade"), "7");
  assert.match(await page.locator(".mock-result-boundary").innerText(), /다른 회차·학년과 같은 기준으로 비교한 값이 아니며.*학년 등급을 판정하지 않아요/);
  const saved = await page.evaluate(function () { return JSON.parse(localStorage.getItem("gmap-local-learning-record-v1:gfield-mock-result-history-v1")); });
  assert.equal(saved.records[0].examTitle, "지필드 AMC 8 스타일 모의고사 · 2회");
  assert.equal(saved.records[0].score.total, 25);
  assert.equal(saved.records[0].standards.length, 5);
  assert.equal(saved.records[0].reviewFocuses.length, 0);
  assert.doesNotMatch(JSON.stringify(saved), /"(?:responses|answer|studentName|schoolScore)"\s*:/);
  await page.goto(new URL("boarding-roadmap.html?grade=7#grade-map", url).href, { waitUntil: "networkidle" });
  assert.match(await page.locator("#journey-mock-history").innerText(), /지필드 AMC 8 스타일 모의고사[\s\S]*25 \/ 25 정답/);
  assert.deepEqual(errors, []);
  await page.close();
});

test("AMC 8 mock keeps Grade 6 and Grade 8 route context through saved results and follow-up", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const { grade, year } of [{ grade: 6, year: 2024 }, { grade: 8, year: 2025 }]) {
    await page.goto(new URL(`amc8-grade7-mock-exam.html?grade=${grade}&sourceYear=${year}`, url).href, { waitUntil: "networkidle" });
    assert.match(await page.locator("#amc8-source-paper-note").innerText(), new RegExp(`${year} AMC 8 원본과 별도로`));
    assert.match(await page.locator("#mock-back-link").getAttribute("href"), new RegExp(`competition-paper-review\\.html\\?grade=${grade}&program=amc8&year=${year}$`));
    await page.getByRole("button", { name: "지필드 모의고사 시작" }).click();
    for (const item of amcExam.items) await page.locator(`#mock-question-${item.id} .mock-choice`).nth(item.answer).click();
    await page.getByRole("button", { name: "답안 제출" }).click();
    const saved = await page.evaluate(function () { return JSON.parse(localStorage.getItem("gmap-local-learning-record-v1:gfield-mock-result-history-v1")); });
    assert.equal(saved.records[0].grade, grade);
    const nextPractice = new URL(await page.locator(".mock-next-study a[href*='amc8-topic-practice']").getAttribute("href"));
    assert.equal(nextPractice.searchParams.get("grade"), String(grade));
    assert.equal(nextPractice.searchParams.get("sourceYear"), String(year));
  }
  await page.close();
});

test("the Grade 7 proportional mock shows stacked fractions, stores its aggregate, and reaches its workbook and roadmap", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  const rpUrl = new URL("grade7-rp-a-mock-exam.html", url).href;
  await page.goto(rpUrl, { waitUntil: "networkidle" });
  assert.match(await page.locator("h1").innerText(), /비와 비례 관계[\s\S]*단원 모의고사/);
  assert.equal(await page.locator("input:not(#mock-use-timer)").count(), 0);
  await page.getByRole("button", { name: "모의고사 시작" }).click();
  assert.equal(await page.locator(".mock-question").count(), 14);
  assert.ok(await page.locator('.mock-question .math-fraction[aria-label="3분의 2"]').count() > 0, "fractions stay typeset as stacked math");
  for (const item of rpExam.items) await page.locator(`#mock-question-${item.id} .mock-choice`).nth(item.answer).click();
  await page.getByRole("button", { name: "답안 제출" }).click();
  assert.match(await page.locator(".mock-score").innerText(), /14 \/ 14/);
  assert.deepEqual(await page.locator(".mock-standard-results article").allInnerTexts(), ["7.RP.A.1\n4 / 4 정답", "7.RP.A.2\n5 / 5 정답", "7.RP.A.3\n5 / 5 정답"]);
  assert.equal(await page.locator(".mock-workbook-link").getAttribute("href"), "./unit-workbook.html?cluster=7.RP.A&mode=workbook&audience=student&locale=ko&paper=A4");
  const history = await page.evaluate(function () { return JSON.parse(localStorage.getItem("gmap-local-learning-record-v1:gfield-mock-result-history-v1")); });
  assert.equal(history.records[0].examTitle, "7.RP.A 비와 비례 관계");
  assert.equal(history.records[0].score.correct, 14);
  assert.doesNotMatch(JSON.stringify(history), /"(?:responses|answer|studentName|schoolScore)"\s*:/);
  await page.goto(new URL("boarding-roadmap.html?grade=7#grade-map", url).href, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#journey-mock-history").isVisible(), true);
  assert.match(await page.locator("#journey-mock-history").innerText(), /7\.RP\.A 비와 비례 관계[\s\S]*14 \/ 14 정답/);
  assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth === document.documentElement.clientWidth; }), true);
  assert.deepEqual(errors, []);
  await page.close();
});

test("the mock hides answers until submission and returns only this attempt's item and standard results", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  await page.goto(url, { waitUntil: "networkidle" });
  assert.match(await page.locator("h1").innerText(), /유리수 연산[\s\S]*단원 모의고사/);
  assert.match(await page.locator("#mock-start-panel").innerText(), /이름이나 외부 성적을 입력하지 않아요/);
  assert.equal(await page.locator("input:not(#mock-use-timer)").count(), 0, "the mock must not request school scores or personal identifiers");
  await page.getByRole("button", { name: "모의고사 시작" }).click();
  assert.equal(await page.locator(".mock-question").count(), 14);
  assert.equal(await page.locator("#mock-timer").innerText(), "40:00");
  assert.ok(await page.locator('.mock-question .math-fraction[aria-label="12분의 1"]').count() > 0, "fraction notation is displayed as a stacked fraction");
  assert.equal(await page.locator(".mock-review").count(), 0, "answers and worked solutions remain hidden before submission");
  const items = exam.items;
  for (let index = 0; index < items.length; index += 1) {
    await page.locator(`#mock-question-${items[index].id} .mock-choice`).nth(items[index].answer).click();
  }
  assert.equal(await page.locator("#mock-progress").innerText(), "14 / 14 응답");
  await page.getByRole("button", { name: "답안 제출" }).click();
  assert.equal(await page.locator("#mock-results").isVisible(), true);
  assert.match(await page.locator(".mock-score").innerText(), /14 \/ 14[\s\S]*14문항 응답/);
  assert.deepEqual(await page.locator(".mock-standard-results article").allInnerTexts(), [
    "7.NS.A.1\n5 / 5 정답", "7.NS.A.2\n5 / 5 정답", "7.NS.A.3\n4 / 4 정답"
  ]);
  assert.match(await page.locator(".mock-next-study").innerText(), /모든 문항을 맞혔어요.*전체 영역의 숙달을 판단하지 않고/);
  assert.equal(await page.locator(".mock-workbook-link").getAttribute("href"), "./unit-workbook.html?cluster=7.NS.A&mode=workbook&audience=student&locale=ko&paper=A4");
  assert.equal(await page.locator(".mock-review article[data-correct='true']").count(), 14);
  assert.ok(await page.locator('.mock-review .math-fraction[aria-label="12분의 1"]').count() > 0);
  assert.match(await page.locator(".mock-result-boundary").innerText(), /이 회차의 정답 수.*문항별 답은 현재 탭에 저장/);
  assert.match(await page.locator(".mock-boundary").innerText(), /학년 등급, 학교 배정, 전체 수학 실력을 판정하지 않아요/);
  const saved = await page.evaluate(function () { return JSON.parse(localStorage.getItem("gmap-local-learning-record-v1:gfield-mock-result-history-v1")); });
  assert.equal(saved.records[0].score.correct, 14);
  assert.equal(saved.records[0].standards.length, 3);
  assert.equal(saved.records[0].reviewFocuses.length, 0);
  assert.doesNotMatch(JSON.stringify(saved), /"(?:responses|answer|studentName|schoolScore)"\s*:/);
  assert.equal(await page.locator(".mock-roadmap-result-link").getAttribute("href"), "./boarding-roadmap.html?grade=7#grade-practice");
  assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth === document.documentElement.clientWidth; }), true);
  assert.deepEqual(errors, []);
  await page.close();
});

test("saved mock summary appears in the Grade 7 roadmap without exposing item answers", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "모의고사 시작" }).click();
  for (const item of exam.items) await page.locator(`#mock-question-${item.id} .mock-choice`).nth(item.answer).click();
  await page.getByRole("button", { name: "답안 제출" }).click();
  await page.goto(new URL("boarding-roadmap.html?grade=7#grade-map", url).href, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#journey-mock-history").isVisible(), true);
  assert.match(await page.locator("#journey-mock-history").innerText(), /최근 지필드 모의고사[\s\S]*14 \/ 14 정답[\s\S]*7\.NS\.A\.1 · 5\/5/);
  assert.equal(await page.locator("#journey-mock-history input").count(), 0);
  assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth === document.documentElement.clientWidth; }), true);
  await page.close();
});

test("mobile mock answers can be corrected before submitting an incomplete response set", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "모의고사 시작" }).click();
  const firstQuestion = page.locator(`#mock-question-${exam.items[0].id}`);
  await firstQuestion.locator(".mock-choice").nth(0).click();
  await firstQuestion.locator(".mock-choice").nth(exam.items[0].answer).click();
  assert.equal(await firstQuestion.locator('.mock-choice[aria-pressed="true"]').count(), 1);
  await page.getByRole("button", { name: "답안 제출" }).click();
  assert.match(await page.locator(".mock-score").innerText(), /1 \/ 14[\s\S]*1문항 응답/);
  assert.equal(await page.locator(".mock-review-practice-status").innerText(), "관련 연습 0 / 13문항 완료");
  const nextPractice = page.getByRole("link", { name: "다음 관련 연습", exact: true });
  assert.equal(new URL(await nextPractice.getAttribute("href")).searchParams.get("mockQuestion"), exam.items[1].id);
  assert.match(await page.locator(".mock-review article").first().innerText(), new RegExp(`정답 ${"ABCD"[exam.items[0].answer]}`));
  assert.match(await page.locator(".mock-review article").nth(1).innerText(), /미응답/);
  assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth === document.documentElement.clientWidth; }), true);
  await page.close();
});

test("7.NS.A and 7.RP.A keep answers when switching languages from test to review", async function () {
  for (const [file, bank] of [["grade7-ns-a-mock-exam.html", exam], ["grade7-rp-a-mock-exam.html", rpExam]]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(new URL(file + "?locale=ko", url).href);
    const languages = page.locator(".mock-languages");
    await languages.locator('[data-locale="en"]').click();
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await page.locator("#mock-start").click();
    assert.equal(await page.locator(".mock-question").count(), 14);
    const choice = page.locator(".mock-question").first().locator("button").nth(bank.items[0].answer);
    await choice.click();
    for (const locale of ["en", "zh-Hans"]) {
      await languages.locator('[data-locale="' + locale + '"]').click();
      assert.equal(await choice.getAttribute("aria-pressed"), "true");
      const korean = await page.locator("#mock-exam-panel *").evaluateAll(nodes => nodes
        .filter(node => node.children.length === 0 && /[가-힣]/.test(node.textContent))
        .map(node => node.textContent.trim()).filter(Boolean));
      assert.deepEqual([...new Set(korean)], [], file + " " + locale);
    }
    await page.locator("#mock-submit").click();
    assert.equal(await page.locator(".mock-score strong").textContent(), "1 / 14");
    for (const locale of ["zh-Hans", "en"]) {
      await languages.locator('[data-locale="' + locale + '"]').click();
      const korean = await page.locator("#mock-results *").evaluateAll(nodes => nodes
        .filter(node => node.children.length === 0 && /[가-힣]/.test(node.textContent))
        .map(node => node.textContent.trim()).filter(Boolean));
      assert.deepEqual([...new Set(korean)], [], file + " results " + locale);
    }
    const workbook = page.locator(".mock-workbook-link");
    assert.equal(new URL(await workbook.getAttribute("href"), page.url()).searchParams.get("locale"), "en");
    await workbook.click();
    assert.equal(new URL(page.url()).searchParams.get("locale"), "en");
    await page.close();
  }
});


test("public mock exams move keyboard focus accessibly", async function () {
  const shells = [
    "grade7-ns-a-mock-exam.html",
    "grade7-rp-a-mock-exam.html",
    "amc8-grade7-mock-exam.html",
    "amc10-gfield-mock-exam.html",
    "amc12-gfield-mock-exam.html"
  ];
  const localizedShells = new Set([
    "grade7-ns-a-mock-exam.html",
    "grade7-rp-a-mock-exam.html"
  ]);

  for (const file of shells) {
    const locales = localizedShells.has(file) ? ["ko", "en", "zh-Hans"] : ["ko"];
    for (const locale of locales) {
      const page = await browser.newPage({ viewport: { width: 1024, height: 768 } });
      try {
        await page.goto(new URL(file + "?locale=ko", url).href);
        if (locale !== "ko") {
          await page.locator('.mock-languages [data-locale="' + locale + '"]').click();
        }

        await page.locator("#mock-start").press("Enter");
        const prompt = page.locator(".mock-question").first().locator("h2");
        await page.waitForFunction(function () {
          return document.activeElement === document.querySelector(".mock-question:first-child h2");
        });
        assert.equal(await prompt.getAttribute("tabindex"), "-1");
        assert.equal(await prompt.evaluate(function (node) {
          const id = node.getAttribute("aria-describedby");
          return Boolean(id && document.getElementById(id));
        }), true);

        const examTitle = (await page.locator("#mock-exam-title").innerText()).trim();
        assert.equal(await page.getByRole("region", { name: examTitle }).count(), 1);

        const timerLabel = (await page.locator("#mock-timer-label").innerText()).trim();
        assert.equal(await page.getByRole("timer", { name: timerLabel }).count(), 1);

        await page.keyboard.press("Tab");
        await page.waitForFunction(function () {
          return document.activeElement === document.querySelector(
            ".mock-question:first-child .mock-choice"
          );
        });

        assert.equal(
          await page.locator("#mock-submit").getAttribute("aria-describedby"),
          "mock-submit-note"
        );
        await page.locator("#mock-submit").focus();
        await page.keyboard.press("Enter");

        await page.waitForFunction(function () {
          return document.activeElement?.id === "mock-results-title";
        });
        const resultTitle = page.locator("#mock-results-title");
        assert.equal(await resultTitle.getAttribute("tabindex"), "-1");
        const describedScore = await resultTitle.evaluate(function (node) {
          const ids = (node.getAttribute("aria-describedby") || "").split(/\s+/);
          return ids.map(function (id) {
            return document.getElementById(id)?.innerText || "";
          }).join(" ");
        });
        const scoreText = await page.locator(".mock-score").innerText();
        assert.ok(describedScore.includes(scoreText));
      } finally {
        await page.close();
      }
    }
  }
});


test("Grade 7 equations mock prints unmarked question paper after a submitted attempt", async function () {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
  try {
    const target = new URL("./grade7-ee-b-mock-exam.html?locale=ko", url).href;
    await page.goto(target);
    const print = page.locator("#ee-print-exam");
    assert.equal(await print.isVisible(), true);
    await page.locator("#mock-start").click();
    const graph = page.locator('[data-item-id="ee-b-m07"] .mock-choice');
    assert.equal(await graph.locator("svg").count(), 4);
    await graph.first().click();
    const prompt = page.locator("#mock-prompt-ee-b-m07");
    await page.locator('.mock-languages [data-locale="en"]').click();
    assert.match(await prompt.textContent(), /number[- ]line/i);
    await page.locator('.mock-languages [data-locale="zh-Hans"]').click();
    assert.match(await prompt.textContent(), /数轴/);
    assert.equal(await graph.first().getAttribute("aria-pressed"), "true");
    await page.locator("#mock-submit").click();
    await page.evaluate(() => {
      window.print = () => window.dispatchEvent(new Event("beforeprint"));
    });
    await print.click();
    await page.emulateMedia({ media: "print" });
    const sheets = page.locator(".ee-exam-paper:visible");
    assert.equal(await sheets.count(), 4);
    assert.equal(await sheets.locator(".ee-exam-print-question").count(), 8);
    assert.equal(await sheets.locator(".ee-exam-print-option").count(), 32);
    assert.equal(await sheets.locator("[aria-pressed], .mock-result, button").count(), 0);
    const rays = await sheets.locator("[marker-end]").evaluateAll(lines => lines.map(line => {
      const id = line.getAttribute("marker-end").slice(5, -1);
      return document.getElementById(id)?.closest(".ee-exam-print-option") === line.closest(".ee-exam-print-option");
    }));
    assert.deepEqual(rays, Array(12).fill(true));
    assert.equal(await page.locator("#mock-results").isVisible(), false);
  } finally {
    await page.close();
  }
});
