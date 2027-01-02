"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const test = require("node:test");
const { chromium, webkit } = require("playwright");
const engine = process.env.GFIELD_NAV_QA_ENGINE === "webkit" ? webkit : chromium;
const root = path.resolve(__dirname, "..", "..");
let server;
let browser;
let url;

test.before(async function () {
  server = http.createServer(function (request, response) {
    const pathname = new URL(request.url, "http://127.0.0.1").pathname;
    const file = path.resolve(root, `.${decodeURIComponent(pathname)}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { response.writeHead(404); response.end("Not found"); return; }
    const type = file.endsWith(".html") ? "text/html" : file.endsWith(".css") ? "text/css" : (file.endsWith(".js") || file.endsWith(".mjs")) ? "text/javascript" : "application/octet-stream";
    response.writeHead(200, { "content-type": `${type}; charset=utf-8` });
    fs.createReadStream(file).pipe(response);
  });
  await new Promise(function (resolve) { server.listen(0, "127.0.0.1", resolve); });
  url = `http://127.0.0.1:${server.address().port}/boarding-school-math/competition-paper-review.html`;
  const launchOptions = { headless: true };
  if (engine === chromium && process.env.GFIELD_CHROME_EXECUTABLE) launchOptions.executablePath = process.env.GFIELD_CHROME_EXECUTABLE;
  browser = await engine.launch(launchOptions);
});
test.after(async function () { if (browser) await browser.close(); if (server) await new Promise(function (resolve) { server.close(resolve); }); });

test("the contest paper review has the right name in each interface language", async function () {
  const page = await browser.newPage();
  try {
    for (const [locale, title] of [["ko", "경시 문제 복습"], ["en", "Contest paper review"], ["zh-Hans", "竞赛试卷复习"]]) {
      await page.goto(`${url}?view=details&program=aime&year=2026&form=II&locale=${locale}`);
      await page.waitForFunction(expected => document.title === expected, title + " | G·MAP");
      assert.equal(await page.locator("footer").innerText(), "G·MAP · " + title);
    }
  } finally {
    await page.close();
  }
});

test("the shared mock-exam form tracks paper identity, answer entry and results in Korean, English and Chinese", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    for (const [locale, words] of [["ko", ["시험지 선택", "답안 입력", "결과 확인"]], ["en", ["Choose paper", "Enter answers", "Review result"]], ["zh-Hans", ["选择试卷", "填写答案", "查看结果"]]]) {
      await page.goto(`${url}?view=details&grade=7&program=amc8&year=2023&locale=${locale}`, { waitUntil: "networkidle" });
      await page.waitForFunction(() => !document.querySelector("#exam-flow").hidden);
      assert.match(await page.locator("#exam-flow-title").innerText(), /2023.*AMC 8/i);
      assert.ok(["pick", "solve"].includes(await page.locator("#exam-flow").getAttribute("data-phase")));
      assert.deepEqual(await page.locator(".exam-flow-steps span").allInnerTexts(), words);
      const currentAnswer = await page.locator('[data-question="1"][data-field="answer"]').inputValue();
      const nextAnswer = currentAnswer === "A" ? "B" : "A";
      await page.locator(`.paper-mark-row:has([data-question="1"]) [data-omr-choice="${nextAnswer}"]`).click();
      assert.equal(await page.locator("#exam-flow").getAttribute("data-phase"), "solve");
      await page.locator(".review-submit").click();
      await page.waitForFunction(() => !document.querySelector(".review-report").hidden);
      assert.equal(await page.locator("#exam-flow").getAttribute("data-phase"), "result");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
  } finally { await page.close(); }
});

test("2023 AMC 8 supports inline printing and the official booklet preserves answers across refresh", async function () {
  const official = "https://maa.org/wp-content/uploads/2024/08/2023-Problems-AMC8-PDF.pdf";
  for (const [locale, label] of [["ko", "공식 시험지 열기 ↗"], ["en", "Open official paper ↗"], ["zh-Hans", "打开官方试卷 ↗"]]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const context = page.context();
    try {
      await context.route(official, route => route.fulfill({ body: "Official booklet route under test" }));
      await context.route("https://live.poshenloh.com/images/past-contests/pdf/amc8-2023-exam.pdf", route => route.fulfill({
        contentType: "application/pdf", headers: { "access-control-allow-origin": "*" }, body: require("./paper-pdf-fixture.cjs")(2)
      }));
      await page.goto(`${url}?view=details&grade=7&program=amc8&year=2023&locale=${locale}`, { waitUntil: "networkidle" });
      const link = page.locator("#book-official");
      const start = page.locator("#original-exam-start");
      await page.waitForFunction(expected => document.querySelector("#book-official").textContent === expected, label);
      assert.equal(await start.isDisabled(), true);
      assert.equal(await link.getAttribute("href"), official);
      await page.locator("#book-open").click();
      await page.waitForFunction(() => document.querySelector("#paper-book").dataset.renderState === "ready");
      assert.equal(await start.isEnabled(), true);
      assert.equal(await page.locator("#book-print").isVisible(), true);
      let action = link;
      if (locale === "en") {
        await page.locator(".archive-source-details summary").click();
        action = page.locator("#archive-print-link");
      }
      const [booklet] = await Promise.all([page.waitForEvent("popup"), action.click()]);
      await booklet.waitForURL(official);
      await booklet.close();
      await start.waitFor();
      await page.waitForFunction(() => !document.querySelector("#original-exam-start").disabled);
      assert.equal(await page.locator("#book-viewport").isVisible(), false);
      const answer = page.locator('[data-question="7"][data-field="answer"]');
      await page.locator('.paper-mark-row:has([data-question="7"]) [data-omr-choice="B"]').click();
      assert.equal(await answer.inputValue(), "B");
      await page.reload();
      await page.waitForFunction(() => document.querySelector("#paper-book").dataset.officialOpened === "true");
      assert.equal(await answer.inputValue(), "B");
      assert.equal(await page.locator("#book-viewport").isVisible(), false);
      if (locale === "en") {
        await page.locator("#book-tab-paper").click();
        await page.locator("#book-open").click();
        await page.waitForFunction(() => document.querySelector("#paper-book").dataset.renderState === "ready");
        await page.reload();
        await page.waitForFunction(() => document.querySelector("#paper-book").dataset.renderState === "ready");
        assert.equal(await page.locator("#paper-book").getAttribute("data-official-opened"), "true");
        assert.equal(await answer.inputValue(), "B");
        await page.locator("#book-tab-answers").click();
      }
      assert.equal(await start.isEnabled(), true);
      await start.click();
      assert.equal(await page.evaluate(() => GFIELDOriginalPaperExam.isRunning()), true);
      assert.equal(await answer.inputValue(), "B");
      await page.locator('#paper-review-form button[type="submit"]:visible').click();
      assert.match(await page.locator("#exam-confirm-title").innerText(), /24/);
      await page.locator("#exam-confirm-action").click();
      assert.equal(await page.evaluate(() => GFIELDOriginalPaperExam.isSubmitted()), true);
      assert.equal(await page.locator('.paper-mark-row[data-state="correct"]').count(), 1);
      await page.locator("#archive-year").selectOption("2022", { force: true });
      assert.equal(await link.isVisible(), false);
      assert.equal(await start.isDisabled(), true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
    } finally {
      await context.close();
    }
  }
});

test("verified AMC 10 booklets follow the selected year and session and retain a solution fallback", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const archive = "https://live.poshenloh.com/past-contests/amc10";
  const school = "https://www.isinj.com/mt-amc10";
  const maa = "https://maa.org/wp-content/uploads/2024/08";
  const rows = [
    [2021, "A", "https://drive.google.com/file/d/1R1Z3utrq_DOufr2T2bFJawHMBOjO5QKM/view", school + "/2021-AMC-10A-Solutions%28spring%29.pdf"],
    [2021, "C", school + "/2021-AMC-10A-Problems%28fall%29.pdf", school + "/2021-AMC-10A-Solutions%28fall%29.pdf"],
    [2021, "D", school + "/2021-AMC-10B-Problems%28fall%29.pdf", archive + "/2021D/solutions"],
    [2022, "A", maa + "/2022_AMC10A-Problems.pdf", maa + "/2022-AMC-10A-solutions.pdf"],
    [2022, "B", school + "/2022-AMC-10B-Problems.pdf", archive + "/2022B/solutions"]
  ];
  try {
    for (const [year, form, paper, solutions] of rows) {
      await page.goto(`${url}?view=details&grade=9&program=amc10&year=${year}&form=${form}&locale=ko`);
      assert.equal(await page.locator("#book-official").getAttribute("href"), paper);
      assert.equal(await page.locator("#archive-print-link").getAttribute("href"), paper);
      assert.equal(await page.locator("#archive-solutions-link").getAttribute("href"), solutions);
      assert.equal(await page.locator("#archive-solutions-link").textContent(), solutions.startsWith(archive) ? "해설 보기 ↗" : "공식 해설 ↗");
      assert.equal(await page.locator("#archive-answer-link").getAttribute("href"), `${archive}/${year}${form}/answers`);
    }
    const context = page.context();
    await context.route(rows[0][2], route => route.fulfill({ body: "Booklet route under test" }));
    await page.goto(`${url}?view=details&grade=9&program=amc10&year=2021&form=A&locale=en`);
    const [booklet] = await Promise.all([page.waitForEvent("popup"), page.locator("#book-official").click()]);
    await booklet.waitForURL(rows[0][2]);
    await booklet.close();
    assert.equal(await page.locator("#original-exam-start").isEnabled(), true);
    const labels = [
      ["en", "Original English PDF ↗", "Official solutions ↗", "English paper PDF ↗", "View solutions ↗", "Answer key ↗", "View paper online ↗"],
      ["zh-Hans", "英文原版 PDF ↗", "官方解答 ↗", "英文试卷 PDF ↗", "查看解答 ↗", "答案 ↗", "在线查看试卷 ↗"],
      ["ko", "영어 원본 PDF ↗", "공식 해설 ↗", "영어 시험지 PDF ↗", "해설 보기 ↗", "정답표 ↗", "웹에서 시험지 보기 ↗"]
    ];
    const sourceMenu = page.locator(".archive-source-details");
    await sourceMenu.locator("summary").click();
    for (const [locale, original, official, printable, worked, answer, online] of labels) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await page.locator("#archive-form").selectOption("A", { force: true });
      assert.equal(await page.locator("#archive-print-link").textContent(), original);
      assert.equal(await page.locator("#archive-solutions-link").textContent(), official);
      await page.locator("#archive-form").selectOption("B", { force: true });
      assert.equal(await page.locator("#book-official").isVisible(), false);
      assert.equal(await page.locator("#archive-solutions-link").getAttribute("href"), archive + "/2021B/solutions");
      assert.equal(await page.locator("#archive-print-link").textContent(), printable);
      assert.equal(await page.locator("#archive-solutions-link").textContent(), worked);
      assert.equal(await page.locator("#archive-answer-link").textContent(), answer);
      assert.equal(await page.locator("#archive-open-link").textContent(), online);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
    await page.locator("#archive-year").selectOption("2016", { force: true });
    await page.locator("#archive-form").selectOption("B", { force: true });
    assert.equal(await page.locator("#archive-route-note").isVisible(), true);
    assert.match(await page.locator("#archive-route-note").textContent(), /18번은 B.*E가 정답/);
    await page.locator("#archive-form").selectOption("A", { force: true });
    assert.equal(await page.locator("#archive-route-note").isHidden(), true);
  } finally {
    await page.close();
  }
});

test("AMC original answer-key comparison is explicit, source-linked, and preserves manual review", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=9&program=amc10&year=2025&form=A`, { waitUntil: "networkidle" });
  const button = page.locator("#apply-answer-key");
  assert.equal(await button.isVisible(), true);
  assert.equal(await button.isDisabled(), false);
  await page.locator('[data-question="1"][data-field="answer"]').selectOption("E", { force: true });
  await page.locator('[data-question="2"][data-field="answer"]').selectOption("B", { force: true });
  await page.locator('[data-question="3"][data-field="answer"]').selectOption("A", { force: true });
  await button.click();
  assert.match(await page.locator("#answer-key-action-status").innerText(), /정답 2 · 오답 1 · 미응답 22/);
  assert.equal(await page.locator('[data-question="1"][data-field="status"]').inputValue(), "correct");
  assert.equal(await page.locator('[data-question="3"][data-field="status"]').inputValue(), "wrong");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#answer-key-result-note").innerText(), /LIVE by Po-Shen Loh · 공개 답안 페이지로 25문항을 대조/);
  assert.equal(await page.locator("#answer-key-result-note a").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc10/2025A/answers");
  assert.match(await page.locator("#report-review-items-list").innerText(), /3번 · 오답 · 내 답 A · 정답 D/);
  assert.deepEqual(errors, []);
  await page.close();

  const manualPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await manualPage.goto(`${url}?view=details&grade=7&program=amc8&year=2023`, { waitUntil: "networkidle" });
  await manualPage.locator('[data-question="1"][data-field="answer"]').selectOption("E", { force: true });
  await manualPage.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await manualPage.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await manualPage.locator("#answer-key-result-note").isVisible(), false);
  assert.match(await manualPage.locator("#report-review-items-list").innerText(), /1번 · 오답 · 내 답 E/);
  await manualPage.close();
});

test("AIME integer answer key comparison accepts only 0–999 integer entries", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=10&program=aime&year=2025&form=I`, { waitUntil: "networkidle" });
  await page.locator('[data-question="1"][data-field="answer"]').fill("70");
  await page.locator('[data-question="2"][data-field="answer"]').fill("999");
  await page.locator("#apply-answer-key").click();
  assert.match(await page.locator("#answer-key-action-status").innerText(), /정답 1 · 오답 1 · 미응답 13/);
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#report-review-items-list").innerText(), /2번 · 오답 · 내 답 999 · 정답 588/);
  assert.equal(await page.locator("#answer-key-result-note a").getAttribute("href"), "https://live.poshenloh.com/past-contests/aime/2025I/answers");
  assert.deepEqual(errors, []);
  await page.close();
});

test("2004 AMC 8 historical response reference skips the bad first row and shows its cohort size", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=7&program=amc8&year=2004`, { waitUntil: "networkidle" });
  await page.locator('[data-question="2"][data-field="answer"]').selectOption("A", { force: true });
  await page.locator('[data-question="2"][data-field="status"]').selectOption("wrong");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#report-review-items-note").innerText(), /MAA 보고서 응답 집단 154,590명/);
  assert.match(await page.locator("#report-review-items-note").innerText(), /학년별 비교나 현재 기준은 아닙니다/);
  assert.match(await page.locator("#report-review-items-list").innerText(), /2번 · 오답 · 내 답 A · 정답 B/);
  assert.match(await page.locator("#report-review-items-list").innerText(), /2004 응답 집계 · 전체 응답 154,590명 · 정답률 44\.49% · A 선택 6\.20%/);
  assert.equal(await page.locator('#report-review-items-list .report-review-source-link[href*="/problem/"]').getAttribute("href"), "https://live.poshenloh.com/past-contests/amc8/2004/problem/2");
  assert.deepEqual(errors, []);
  await page.close();
});

test("yearly AMC originals expose print, answer entry, and local self-marking", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=7&program=amc8&year=2023`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#archive-year option").count(), 41);
  assert.equal(await page.locator("#archive-open-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc8/2023");
  assert.equal(await page.locator("#archive-open-link").textContent(), "웹에서 시험지 보기 ↗");
  assert.equal(await page.locator("#archive-print-link").getAttribute("href"), "https://maa.org/wp-content/uploads/2024/08/2023-Problems-AMC8-PDF.pdf");
  assert.equal(await page.locator("#archive-answer-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc8/2023/answers");
  assert.equal(await page.locator("#archive-solutions-link").getAttribute("href"), "https://maa.org/wp-content/uploads/2024/08/2023_AMC8_Solutions_.pdf");
  assert.equal(await page.locator("#archive-route-note").getAttribute("hidden"), "");
  assert.equal(await page.locator(".paper-mark-row:first-child .mark-source-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc8/2023/problem/1");
  assert.equal(await page.locator(".paper-mark-row:first-child .mark-source-link").getAttribute("target"), "_blank");
  await page.locator('[data-question="1"][data-field="answer"]').selectOption("E", { force: true });
  await page.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="1"][data-field="domain"]').selectOption("number");
  await page.locator('[data-question="1"][data-field="reason"]').selectOption("approach");
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-11-04");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#report-review-items-list").innerText(), /1번 · 오답 · 내 답 E/);
  assert.equal(await page.locator("#report-review-items-list .report-review-source-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc8/2023/problem/1");
  assert.match(await page.locator("#report-review-items-list .report-review-source-link").innerText(), /원본 문항·개념·해설/);
  await page.locator("#save-diagnostic").click();
  const saved = await page.evaluate(() => localStorage.getItem("gmap-local-learning-record-v1:competition-diagnostic-history-v1"));
  assert.doesNotMatch(saved, /answer|responses|questionNumber/i);
  await page.locator("#review-program").selectOption("amc10", { force: true });
  await page.locator("#archive-year").selectOption("2021", { force: true });
  assert.deepEqual(await page.locator("#archive-form option").allTextContents(), ["A형 · 봄", "B형 · 봄", "A형 · 가을", "B형 · 가을"]);
  await page.locator("#archive-form").selectOption("D", { force: true });
  assert.equal(await page.locator("#archive-open-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc10/2021D");
  assert.equal(await page.locator("#archive-print-link").getAttribute("href"), "https://www.isinj.com/mt-amc10/2021-AMC-10B-Problems%28fall%29.pdf");
  assert.equal(await page.locator("#archive-answer-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc10/2021D/answers");
  assert.equal(await page.locator("#archive-solutions-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc10/2021D/solutions");
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("2010 AMC 8 shows linked source concepts, permits domain overrides, and reports provenance", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=7&program=amc8&year=2010`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".mark-concept-suggestion").count(), 25);
  assert.equal(await page.locator('.paper-mark-row:has([data-question="20"]) .mark-concept-suggestion').textContent(), "개념 포함배제·최소공배수 · 교사 검토 분류 · LIVE 출처");
  assert.equal(await page.locator('.paper-mark-row:has([data-question="20"]) .mark-concept-suggestion a').getAttribute("href"), "https://live.poshenloh.com/past-contests/amc8/2010/problem/20");
  assert.equal(await page.locator('[data-question="20"][data-field="domain"]').inputValue(), "counting");
  await page.locator('[data-question="20"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="20"][data-field="reason"]').selectOption("concept");
  await page.locator('[data-question="23"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="23"][data-field="domain"]').selectOption("number");
  await page.locator('[data-question="23"][data-field="status"]').selectOption("correct");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#report-domains").innerText(), /LIVE 문항 개념 자료 25개가 연결되어 있어요\. 이 중 1문항은 제안 영역을 사용했고 1문항은 직접 분류/);
  assert.match(await page.locator("#report-review-items-list").innerText(), /20번 · 오답 · 답 미입력[\s\S]*포함배제·최소공배수 · 경우의 수와 확률 · 개념/);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("early and current AMC 8 years both load item-level concepts and source routes", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=7&program=amc8&year=1985`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".mark-concept-suggestion").count(), 25);
  assert.equal(await page.locator('.paper-mark-row:has([data-question="1"]) .mark-concept-suggestion').textContent(), "개념 분수 · 원본 태그 기반 영역 제안 · LIVE 출처");
  assert.equal(await page.locator('[data-question="1"][data-field="domain"]').inputValue(), "number");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="1"][data-field="reason"]').selectOption("concept");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#report-domains").innerText(), /LIVE 문항 개념 자료 25개가 연결되어 있어요\. 이 중 1문항은 제안 영역을 사용했고 0문항은 직접 분류/);
  assert.match(await page.locator("#report-review-items-list").innerText(), /1번 · 오답 · 답 미입력[\s\S]*분수[\s\S]*수와 정수의 성질 · 개념/);
  await page.goto(`${url}?view=details&grade=7&program=amc8&year=2026`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".mark-concept-suggestion").count(), 25);
  assert.equal(await page.locator('.paper-mark-row:has([data-question="25"]) .mark-concept-suggestion a').getAttribute("href"), "https://live.poshenloh.com/past-contests/amc8/2026/problem/25");
  assert.equal(await page.locator('[data-question="25"][data-field="domain"]').inputValue(), "geometry");
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("AMC 12 archive picker reaches the earliest listed year", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${url}?view=details&grade=10&program=amc12&year=1950`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#archive-year option").count(), 77);
  assert.equal(await page.locator("#archive-year").inputValue(), "1950");
  assert.equal(await page.locator("#archive-open-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc12/1950");
  assert.equal(await page.locator(".paper-mark-row").count(), 50);
  assert.equal(await page.locator(".paper-mark-row:last-child .mark-source-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc12/1950/problem/50");
  assert.match(await page.locator("#review-source-note").innerText(), /AHSME 1950 · 50문항/);
  assert.match(await page.locator("#review-source-note").innerText(), /초기 회차는 문항별 배점이 달라/);
  await page.locator("#archive-year").selectOption("1975", { force: true });
  assert.equal(await page.locator(".paper-mark-row").count(), 30);
  assert.match(await page.locator("#review-source-note").innerText(), /AHSME 1975 · 30문항 · 80분/);
  await page.locator("#archive-year").selectOption("1977", { force: true });
  assert.match(await page.locator("#review-source-note").innerText(), /AHSME 1977 · 30문항 · 90분/);
  await page.locator("#archive-year").selectOption("2001", { force: true });
  assert.equal(await page.locator(".paper-mark-row").count(), 25);
  assert.equal(await page.locator("#archive-form-field").isHidden(), true);
  await page.locator("#archive-year").selectOption("2021", { force: true });
  assert.deepEqual(await page.locator("#archive-form option").allTextContents(), ["A형 · 봄", "B형 · 봄", "A형 · 가을", "B형 · 가을"]);
  await page.close();
});

test("2021 spring and fall reports grade with their own key after a language change", async function () {
  const keys = require("../competition/amc-original-answer-key-reference.js");
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    for (const [program, grade, name] of [["amc10", 9, "AMC 10"], ["amc12", 10, "AMC 12"]]) {
      for (const [spring, fall, letter] of [["A", "C", "A"], ["B", "D", "B"]]) {
        const number = Array.from({ length: 25 }, (_, index) => index + 1).find(q =>
          keys.answerFor(program, 2021, spring, q).correctAnswer !== keys.answerFor(program, 2021, fall, q).correctAnswer);
        assert.ok(number);
        const springAnswer = keys.answerFor(program, 2021, spring, number).correctAnswer;
        for (const [code, season, status] of [[spring, "春季", "correct"], [fall, "秋季", "wrong"]]) {
          await page.goto(`${url}?view=details&program=${program}&grade=${grade}&year=2021&form=${code}&locale=ko`);
          const field = page.locator(`[data-question="${number}"][data-field="answer"]`);
          await field.selectOption(springAnswer, { force: true });
          await page.locator("[data-boarding-content-locale]").selectOption("zh-Hans");
          assert.equal(await page.locator("#archive-form").inputValue(), code);
          assert.equal(await field.inputValue(), springAnswer);
          assert.equal(await page.locator("#archive-form option:checked").innerText(), `${letter}卷 · ${season}`);
          assert.equal(await page.locator("#review-paper-label").inputValue(), `2021 ${name} ${letter} · ${season}`);
          await page.locator("#apply-answer-key").click();
          assert.equal(await page.locator(`[data-question="${number}"][data-field="status"]`).inputValue(), status);
          await page.locator('.review-form-actions button[type="submit"]').click();
          assert.equal(await page.locator("#answer-key-result-note a").getAttribute("href"), `https://live.poshenloh.com/past-contests/${program}/2021${code}/answers`);
          assert.match(await page.locator(".paper-score-paper").innerText(), new RegExp(`2021 ${name} ${letter} · ${season}`));
        }
      }
    }
  } finally {
    await page.close();
  }
});

test("complete AMC papers compare only with the matching MAA year and form cohort", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=10&program=amc12&year=2025&form=B`, { waitUntil: "networkidle" });
  for (let question = 1; question <= 25; question += 1) {
    await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption(question <= 19 ? "correct" : "wrong");
    if (question > 19) await page.locator(`[data-question="${question}"][data-field="reason"]`).selectOption("concept");
  }
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await page.locator("#amc-cohort-reference").isVisible(), true);
  assert.match(await page.locator("#amc-cohort-summary").innerText(), /2025 AMC 12 B · Grade 10로 입력한 점수 114 \/ 150 · 공개된 해당 회차 전체 응시자 기준/);
  const bands = page.locator("#amc-cohort-bands .paper-question-band");
  assert.equal(await bands.count(), 7);
  assert.match(await bands.nth(3).innerText(), /상위 10% 기준[\s\S]*109\.5 \/ 150[\s\S]*기준점 이상/);
  assert.match(await bands.nth(2).innerText(), /상위 5% 기준[\s\S]*127\.5 \/ 150[\s\S]*기준점 미만/);
  assert.match(await page.locator("#amc-cohort-stats").innerText(), /전체 응시 16,432명/);
  assert.equal(await page.locator("#amc-cohort-source").getAttribute("href"), "https://maa.edvistas.com/eduview/report.aspx?mode=6&r500=&view=1561&schoolyear=2026&amccomp=81058&viewClicked=true");
  assert.match(await page.locator("#amc-cohort-reference").innerText(), /학년별 순위·등급/);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("Grade 9 AMC 10 review shows the matching 2025 A cohort and rejects grade-rank interpretation", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=9&program=amc10&year=2025&form=A`, { waitUntil: "networkidle" });
  for (let question = 1; question <= 25; question += 1) {
    await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption("correct");
  }
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await page.locator("#amc-cohort-reference").isVisible(), true);
  assert.match(await page.locator("#amc-cohort-summary").innerText(), /2025 AMC 10 A · Grade 9로 입력한 점수 150 \/ 150 · 공개된 해당 회차 전체 응시자 기준/);
  assert.match(await page.locator("#amc-cohort-bands").innerText(), /상위 1% 기준[\s\S]*136\.5 \/ 150[\s\S]*기준점 이상/);
  assert.match(await page.locator("#amc-cohort-stats").innerText(), /전체 응시 31,600명 · 학교 1,956곳/);
  assert.match(await page.locator("#amc-cohort-reference").innerText(), /응시 학년별 순위·등급/);
  assert.equal(await page.locator("#amc-cohort-source").getAttribute("href"), "https://maa.edvistas.com/eduview/report.aspx?mode=6&r500=&view=1561&schoolyear=2026&amccomp=81054&viewClicked=true");
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("2026 AMC DHR cutoff labels use the active interface language without relabeling other bands", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const labels = {
    ko: "특별 우등 명단",
    en: "Distinguished Honor Roll",
    "zh-Hans": "杰出荣誉榜"
  };
  try {
    for (const [locale, expectedLabel] of Object.entries(labels)) {
      await page.goto(`${url}?view=details&grade=9&program=amc10&year=2026&form=A&locale=${locale}`, { waitUntil: "networkidle" });
      await page.waitForFunction(expected => window.GFIELDContentI18n?.current() === expected, locale);
      for (let question = 1; question <= 25; question += 1) {
        await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption("correct");
      }
      await page.locator(".review-submit").click();
      const bands = page.locator("#amc-cohort-bands .paper-question-band");
      assert.equal(await bands.count(), 6);
      assert.match(await bands.nth(1).innerText(), new RegExp(`${expectedLabel}[\\s\\S]*112\\.5 \/ 150`));
      assert.doesNotMatch(await page.locator("#amc-cohort-bands").innerText(), /2\.5%/);
    }
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test("AMC result explains when grade comparison is unavailable and hides the note when a grade reference exists", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${url}?view=details&grade=7&program=amc8&year=2026`, { waitUntil: "networkidle" });
  await page.locator('[data-question="1"][data-field="status"]').selectOption("correct");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await page.locator("#amc-cohort-reference").isHidden(), true);
  for (let question = 1; question <= 25; question += 1) {
    await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption("correct");
  }
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await page.locator("#amc-cohort-reference").isVisible(), true);
  assert.match(await page.locator("#amc-cohort-summary").innerText(), /2026 AMC 8 · Grade 7로 입력한 점수 25 \/ 25/);
  assert.equal(await page.locator("#amc-grade-comparison-unavailable").isVisible(), true);
  assert.match(await page.locator("#amc-grade-comparison-unavailable").innerText(), /학년별 비교 자료는 이 화면에 연결되어 있지 않습니다/);
  await page.locator("#archive-year").selectOption("2022", { force: true });
  for (let question = 1; question <= 25; question += 1) {
    await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption("correct");
  }
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await page.locator("#amc-cohort-reference").isVisible(), true);
  assert.equal(await page.locator("#amc-grade-reference").isVisible(), true);
  assert.equal(await page.locator("#amc-grade-comparison-unavailable").isHidden(), true);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [1280, 1280]);
  await page.close();
});

test("AMC 12 original review routes into the complete GFIELD mock and then matching practice", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=10&program=amc12&year=2025&form=A`, { waitUntil: "networkidle" });
  assert.equal(await page.locator('[data-question="1"][data-field="domain"] option[value="functions"]').count(), 1);
  await page.locator('[data-question="5"][data-field="answer"]').selectOption("C", { force: true });
  await page.locator('[data-question="5"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="5"][data-field="domain"]').selectOption("functions");
  await page.locator('[data-question="5"][data-field="reason"]').selectOption("concept");
  await page.getByRole("button", { name: "결과 보기" }).click();
  const href = await page.locator("#report-mock-link").getAttribute("href");
  assert.equal(href, "./amc12-gfield-mock-exam.html?grade=10&domains=functions&sourceYear=2025&sourceForm=A&sourceQuestions=5&sourceConcepts=geometric-sequence%2Carea-ratio&locale=ko");
  await page.goto(new URL(href, url).toString(), { waitUntil: "networkidle" });
  assert.match(await page.locator("#amc12-source-paper-note").innerText(), /2025 AMC 12 A형 원본 다음/);
  assert.equal(await page.locator("#amc12-mock-back").getAttribute("href"), "http://127.0.0.1:" + new URL(url).port + "/boarding-school-math/competition-paper-review.html?grade=10&program=amc12&year=2025&form=A");
  await page.locator("#mock-start").click();
  assert.equal(await page.locator(".mock-question").count(), 25);
  assert.equal(await page.locator("#mock-timer").innerText(), "75:00");
  const mockItems = await page.evaluate(() => window.GFIELDAMC12Mock.items.map((item) => ({ id: item.id, answer: item.answer })));
  for (let index = 0; index < mockItems.length; index += 1) {
    const choice = index === 3 ? (mockItems[index].answer + 1) % 5 : mockItems[index].answer;
    await page.locator(`#mock-question-${mockItems[index].id} .mock-choice`).nth(choice).click();
  }
  assert.equal(await page.locator("#mock-progress").innerText(), "25 / 25 응답");
  await page.locator("#mock-submit").click();
  assert.match(await page.locator("#mock-results .mock-score").innerText(), /24 \/ 25/);
  const savedMock12 = await page.evaluate(() => JSON.parse(localStorage.getItem("gmap-local-learning-record-v1:gfield-mock-result-history-v1")));
  assert.equal(savedMock12.records[0].grade, 10);
  assert.equal(savedMock12.records[0].clusterId, "AMC12");
  assert.equal(await page.locator("#mock-results .mock-standard-results article").count(), 5);
  const nextStudy = await page.locator("#mock-results .mock-next-study a").first().getAttribute("href");
  assert.match(nextStudy, /amc12-practice\.html/);
  assert.match(nextStudy, /domains=geometry/);
  assert.match(nextStudy, /sourceYear=2025/);
  assert.match(nextStudy, /sourceForm=A/);
  assert.match(nextStudy, /sourceQuestions=5/);
  assert.match(nextStudy, /mockWrongQuestions=4/);
  await page.goto(new URL(nextStudy, url).toString(), { waitUntil: "networkidle" });
  assert.match(await page.locator("#targeted-practice-description").innerText(), /지필드 모의고사에서 틀리거나 비워 둔 4번 문항 · 2025 AMC 12 A 원본에서 표시한 5번 문항 이후 원본 풀이 개념.*연결된 GFIELD 창작 문항/);
  assert.equal(await page.locator(".problem-card").count(), 2);
  assert.equal(await page.locator("#practice-progress").innerText(), "0 / 2");
  const firstPractice = page.locator(".problem-card").first();
  const practiceId = await firstPractice.getAttribute("data-item-id");
  const answer = await page.evaluate((id) => GFIELDAMC12ConceptPractice.items.find((item) => item.id === id).answer, practiceId);
  await firstPractice.locator(`[data-choice="${(answer + 1) % 5}"]`).click();
  assert.match(await firstPractice.locator(".feedback").innerText(), /정답이 아니에요/);
  await firstPractice.locator(`[data-choice="${answer}"]`).click();
  assert.match(await firstPractice.locator(".feedback").innerText(), /맞았어요/);
  await firstPractice.locator(".worked-solution summary").first().click();
  assert.ok((await firstPractice.locator(".worked-solution").first().innerText()).length > 30);
  await page.goto(`${new URL("./amc12-practice.html", url)}?grade=10&sourceYear=2021&sourceForm=D`, { waitUntil: "networkidle" });
  assert.match(await page.locator("#targeted-practice-description").innerText(), /2021 AMC 12 B · 가을 원본/);
  assert.equal(await page.locator("body").evaluate((node) => node.scrollWidth <= node.clientWidth), true);
  assert.deepEqual(errors, []);
  await page.close();
});

test("AMC 8 yearly original review flows through a full mock into diagnosed GFIELD topic practice", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=7&program=amc8&year=2023`, { waitUntil: "networkidle" });
  await page.locator('[data-question="4"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="4"][data-field="domain"]').selectOption("number");
  await page.locator('[data-question="7"][data-field="status"]').selectOption("blank");
  await page.locator('[data-question="7"][data-field="domain"]').selectOption("data");
  await page.getByRole("button", { name: "결과 보기" }).click();
  const href = await page.locator("#report-mock-link").getAttribute("href");
  assert.match(href, /^\.\/amc8-grade7-mock-exam\.html\?/);
  const target = new URL(href, "http://127.0.0.1");
  assert.equal(target.searchParams.get("grade"), "7");
  assert.equal(target.searchParams.get("sourceYear"), "2023");
  assert.equal(target.searchParams.get("sourceQuestions"), "4,7");
  await page.goto(new URL(href, url).href, { waitUntil: "networkidle" });
  assert.match(await page.locator("#amc8-source-paper-note").innerText(), /2023 AMC 8 원본과 별도로/);
  assert.match(await page.locator("#mock-back-link").getAttribute("href"), /\/competition-paper-review\.html\?grade=7&program=amc8&year=2023$/);
  await page.getByRole("button", { name: "지필드 모의고사 시작" }).click();
  const mockItems = await page.evaluate(() => window.GFIELDGrade7UnitMock.items.map(({ id, answer, choices }) => ({ id, answer, choiceCount: choices.length })));
  for (let index = 0; index < mockItems.length; index += 1) {
    const item = mockItems[index];
    const choiceIndex = index === 4 || index === 15 ? (item.answer + 1) % item.choiceCount : item.answer;
    await page.locator(`#mock-question-${item.id} .mock-choice`).nth(choiceIndex).click();
  }
  await page.getByRole("button", { name: "답안 제출" }).click();
  assert.match(await page.locator(".mock-score").innerText(), /23 \/ 25/);
  const followUp = await page.locator(".mock-next-study a[href*='amc8-topic-practice']").getAttribute("href");
  assert.match(followUp, /\/amc8-topic-practice\.html\?/);
  const followUpUrl = new URL(followUp, "http://127.0.0.1");
  assert.equal(followUpUrl.searchParams.get("grade"), "7");
  assert.equal(followUpUrl.searchParams.get("domains"), "data,number");
  assert.equal(followUpUrl.searchParams.get("sourceYear"), "2023");
  assert.equal(followUpUrl.searchParams.get("sourceQuestions"), "4,7");
  assert.equal(followUpUrl.searchParams.get("mockWrongQuestions"), "5,16");
  await page.goto(new URL(followUp, url).href, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".problem-card").count(), 12);
  assert.match(await page.locator("#topic-intro-copy").innerText(), /지필드 모의고사 오답·미응답: 문항 5, 16번.*2023 AMC 8 원본 복습.*그래프·표 해석·수·비례·추정/);
  assert.match(await page.locator("#topic-source-summary").innerText(), /2023 AMC 8.*지필드 모의고사 다시 보기: 문항 5, 16번/);
  assert.equal(await page.locator("#topic-source-paper-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc8/2023");
  assert.equal(await page.locator("#topic-return-link").getAttribute("href"), "./competition-paper-review.html?grade=7&program=amc8&year=2023");
  const firstTopicItem = page.locator("#topic-items .problem-card").first();
  const firstTopicId = await firstTopicItem.getAttribute("data-item-id");
  const topicAnswer = await page.evaluate(function (id) {
    const items = GFIELDGrade7UnitMock.items.concat(GFIELDAMC8ConceptPractice.items, GFIELDAMC8ConceptPracticeExtension.items);
    return items.find(function (item) { return item.id === id; }).answer;
  }, firstTopicId);
  await firstTopicItem.locator('[data-choice="' + topicAnswer + '"]').click();
  assert.equal(await firstTopicItem.getAttribute("data-solved"), "true");
  await firstTopicItem.locator(".worked-solution summary").click();
  assert.equal(await firstTopicItem.locator(".worked-solution").evaluate(function (node) { return node.open; }), true);
  assert.ok((await firstTopicItem.locator(".worked-solution").innerText()).length > 40);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("AMC 10 original review leads to a full mock and mock practice uses its independently classified weak domain", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=9&program=amc10&year=2021&form=D`, { waitUntil: "networkidle" });
  await page.locator('[data-question="3"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="3"][data-field="domain"]').selectOption("number");
  await page.locator('[data-question="8"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="8"][data-field="domain"]').selectOption("algebra");
  await page.getByRole("button", { name: "결과 보기" }).click();
  const href = await page.locator("#report-mock-link").getAttribute("href");
  assert.match(href, /^\.\/amc10-gfield-mock-exam\.html\?/);
  const target = new URL(href, "http://127.0.0.1");
  assert.equal(target.searchParams.get("domains"), "number,algebra");
  assert.equal(target.searchParams.get("sourceYear"), "2021");
  assert.equal(target.searchParams.get("sourceForm"), "D");
  assert.equal(target.searchParams.get("sourceQuestions"), "3,8");
  await page.goto(new URL(href, url).href, { waitUntil: "networkidle" });
  assert.match(await page.locator("#amc10-source-paper-note").innerText(), /2021 AMC 10 B · 가을 원본/);
  assert.match(await page.locator("#amc10-mock-back").getAttribute("href"), /program=amc10&year=2021&form=D/);
  await page.locator("#mock-start").click();
  assert.equal(await page.locator(".mock-question").count(), 25);
  assert.equal(await page.locator("#mock-timer").innerText(), "75:00");
  const mockItems = await page.evaluate(() => window.GFIELDAMC10Mock.items.map(item => ({ id: item.id, answer: item.answer })));
  for (let index = 0; index < mockItems.length; index += 1) {
    const choice = index === 2 ? (mockItems[index].answer + 1) % 5 : mockItems[index].answer;
    await page.locator(`#mock-question-${mockItems[index].id} .mock-choice`).nth(choice).click();
  }
  await page.locator("#mock-submit").click();
  assert.match(await page.locator("#mock-results .mock-score").innerText(), /24 \/ 25/);
  const savedMock10 = await page.evaluate(() => JSON.parse(localStorage.getItem("gmap-local-learning-record-v1:gfield-mock-result-history-v1")));
  assert.equal(savedMock10.records[0].grade, 9);
  assert.equal(savedMock10.records[0].clusterId, "AMC10");
  const nextStudy = await page.locator("#mock-results .mock-next-study a").first().getAttribute("href");
  const next = new URL(nextStudy, "http://127.0.0.1");
  assert.equal(next.pathname, "/boarding-school-math/amc10-practice.html");
  assert.equal(next.searchParams.get("domains"), "geometry");
  assert.equal(next.searchParams.get("sourceYear"), "2021");
  assert.equal(next.searchParams.get("sourceForm"), "D");
  assert.equal(next.searchParams.get("sourceQuestions"), "3,8");
  assert.equal(next.searchParams.get("mockWrongQuestions"), "3");
  await page.goto(new URL(nextStudy, url).href, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".problem-card").count(), 1);
  assert.match(await page.locator("#targeted-practice-description").innerText(), /지필드 모의고사 3번.*2021 AMC 10 B · 가을 원본에서 표시한 3, 8번 문항 이후 원본 풀이 개념.*연결된 GFIELD 창작 문항/);
  assert.equal(await page.locator("#targeted-practice-return").getAttribute("href"), "./competition-paper-review.html?grade=9&program=amc10&year=2021&form=D");
  assert.equal(await page.locator("#targeted-source-paper").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc10/2021D");
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("AMC 10 direct filtering keeps the 2021 D paper route and links back to its solutions", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(`${url.replace("competition-paper-review.html", "amc10-practice.html")}?grade=9&domains=number,algebra&sourceYear=2021&sourceForm=D&sourceQuestions=3,8`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".problem-card").count(), await page.evaluate(function () {
    return GFIELDAMC10ConceptPractice.items.filter(function (item) { return ["대수", "정수론"].includes(item.domain); }).length;
  }));
  assert.equal(await page.locator("#practice-count").innerText(), `${await page.locator(".problem-card").count()}문항`);
  assert.equal(await page.locator("#practice-progress").innerText(), `0 / ${await page.locator(".problem-card").count()}`);
  assert.equal(await page.locator("#targeted-practice-note").isVisible(), true);
  assert.match(await page.locator("#targeted-practice-description").innerText(), /2021 AMC 10 B · 가을 원본에서 표시한 3, 8번 문항 이후 정수론·대수 영역/);
  assert.equal(await page.locator("#targeted-practice-return").getAttribute("href"), "./competition-paper-review.html?grade=9&program=amc10&year=2021&form=D");
  assert.equal(await page.locator("#targeted-source-paper").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc10/2021D");
  assert.equal(await page.locator("#targeted-source-paper").isVisible(), true);
  const firstNumberItem = page.locator('.problem-card[data-item-id="amc10-g7-number-01"]');
  await firstNumberItem.locator('[data-choice="3"]').click();
  assert.equal(await page.locator("#practice-progress").innerText(), `1 / ${await page.locator(".problem-card").count()}`);
  await page.getByRole("button", { name: "선택 지우기" }).click();
  assert.equal(await page.locator("#practice-progress").innerText(), `0 / ${await page.locator(".problem-card").count()}`);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  assert.deepEqual(errors, []);
  await page.close();
});

test("users can save an answer-free AMC review summary without turning it into roadmap diagnosis", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#official-paper-sources").isVisible(), true);
  assert.equal(await page.locator("#archive-year option").count(), 41);
  assert.equal(await page.locator("#archive-year").inputValue(), "2026");
  await page.locator("#archive-year").selectOption("2023", { force: true });
  assert.equal(await page.locator("#archive-open-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc8/2023");
  assert.equal(await page.locator("#archive-open-link").textContent(), "웹에서 시험지 보기 ↗");
  assert.equal(await page.locator("#review-paper-label").inputValue(), "2023 AMC 8");
  assert.deepEqual(await page.locator('[data-question="1"][data-field="domain"] option').allTextContents(), ["영역 선택", "식과 대수 관계", "수와 정수의 성질", "기하 도형과 측정", "경우의 수와 확률", "자료와 통계", "함수와 그래프"]);
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-10-29");
  await openReviewOptions(page);await page.locator("#review-paper-label").fill("Practice A");
  await page.locator('[data-question="1"][data-field="answer"]').selectOption("C", { force: true });
  assert.match(await page.locator("#mark-progress").innerText(), /답 입력 1문제/);
  await page.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="1"][data-field="domain"]').selectOption("algebra");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("correct");
  await page.locator('[data-question="2"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="2"][data-field="domain"]').selectOption("geometry");
  await page.locator('[data-question="2"][data-field="reason"]').selectOption("reading");
  await page.locator('[data-question="3"][data-field="status"]').selectOption("blank");
  await page.locator('[data-question="3"][data-field="domain"]').selectOption("counting");
  await page.locator('[data-question="3"][data-field="reason"]').selectOption("skipped");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await page.locator("#save-diagnostic").isVisible(), true);
  assert.equal(await page.locator("#save-diagnostic").innerText(), "복습 요약을 기기에 저장");
  await page.locator("#save-diagnostic").click();
  assert.match(await page.locator("#diagnostic-save-status").innerText(), /저장한 정답·오답·미응답 수와 영역별 합계로 입력 결과 일부를 유추할 수 있어요/);
  assert.equal(await page.locator("#save-diagnostic").isDisabled(), true);
  assert.equal(await page.locator(".saved-diagnostic-entry").count(), 1);
  const savedDomains = page.locator(".saved-diagnostic-entry-domains > div");
  assert.equal(await savedDomains.count(), 6);
  assert.match(await page.locator(".saved-diagnostic-entry-domains").innerText(), /함수와 그래프/);
  await page.setViewportSize({ width: 1440, height: 1000 });
  const desktopDomainRows = await savedDomains.evaluateAll((nodes) => nodes.map((node) => { const rect = node.getBoundingClientRect(); return { y: rect.y, width: rect.width }; }));
  assert.ok(Math.max(...desktopDomainRows.map((entry) => entry.y)) - Math.min(...desktopDomainRows.map((entry) => entry.y)) < 2 && desktopDomainRows.every((entry) => entry.width >= 150), `all six saved areas share a readable desktop row: ${JSON.stringify(desktopDomainRows)}`);
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await page.locator("#saved-diagnostic-list").getAttribute("aria-live"), null);
  assert.match(await page.locator(".saved-diagnostic-entry").innerText(), /답안 2\/25 · 정답 1 · 오답 1 · 미응답 1 · 미채점 22/);
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await page.locator("#save-diagnostic").isDisabled(), true);
  assert.match(await page.locator("#diagnostic-save-status").innerText(), /복습 요약을 이 기기에 저장했어요/);
  await page.locator(".saved-diagnostic-remove").click();
  const afterRemove = await page.evaluate(function () { return { hidden: document.getElementById("saved-diagnostic-history").hidden, rows: document.querySelectorAll(".saved-diagnostic-entry").length, raw: localStorage.getItem("gmap-local-learning-record-v1:competition-diagnostic-history-v1") }; });
  assert.equal(await page.locator("#saved-diagnostic-history").isVisible(), false, JSON.stringify(afterRemove));
  assert.equal(afterRemove.hidden, true);
  assert.equal(afterRemove.rows, 0);
  assert.equal(JSON.parse(afterRemove.raw).records.length, 0);
  await page.locator("#save-diagnostic").click();
  assert.equal(await page.locator(".saved-diagnostic-entry").count(), 1);
  assert.deepEqual(await page.evaluate(function () { return [document.documentElement.scrollWidth, document.documentElement.clientWidth]; }), [390, 390]);
  const raw = await page.evaluate(function () { return localStorage.getItem("gmap-local-learning-record-v1:competition-diagnostic-history-v1"); });
  assert.doesNotMatch(raw, /responses|answer|correct-answer/);
  assert.deepEqual(JSON.parse(raw).records[0].blankReasons, [{ id: "skipped", count: 1 }]);
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-10-30");
  await openReviewOptions(page);await page.locator("#review-paper-label").fill(`Practice B-${"X".repeat(69)}`);
  await page.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="1"][data-field="domain"]').selectOption("algebra");
  await page.locator('[data-question="1"][data-field="reason"]').selectOption("concept");
  await page.locator('[data-question="2"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="2"][data-field="domain"]').selectOption("algebra");
  await page.locator('[data-question="2"][data-field="status"]').selectOption("correct");
  await page.locator('[data-question="3"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="3"][data-field="domain"]').selectOption("algebra");
  await page.locator('[data-question="3"][data-field="reason"]').selectOption("calculation");
  await page.getByRole("button", { name: "결과 보기" }).click();
  await page.locator("#save-diagnostic").click();
  assert.equal(await page.locator(".saved-diagnostic-entry").count(), 2);
  await page.evaluate(function () {
    const key = "gmap-local-learning-record-v1:competition-diagnostic-history-v1";
    const history = JSON.parse(localStorage.getItem(key));
    history.records.push({ ...history.records[1], id: "undated-practice", examDate: null, paperLabel: "Undated practice", savedAt: "2099-01-01T00:00:00.000Z" });
    localStorage.setItem(key, JSON.stringify(history));
  });
  await page.goto(`${url.replace("competition-paper-review.html", "boarding-roadmap.html")}?grade=7&program=amc8`, { waitUntil: "networkidle" });
  assert.equal(new URL(page.url()).searchParams.get("grade"), "7");
  assert.equal(new URL(page.url()).searchParams.get("program"), "amc8");
  assert.equal(await page.locator("#competition-paper-review-route").getAttribute("href"), "./competition-paper-review.html?grade=7&program=amc8");
  assert.equal(await page.locator("#competition-saved-diagnostic").count(), 0, "original-paper summaries stay in paper review and are not presented as roadmap diagnosis");
  assert.equal(await page.locator("#competition-record-pair").count(), 0, "different contest-paper records are not compared as grade-level results");
  assert.deepEqual(await page.evaluate(function () { return [document.documentElement.scrollWidth, document.documentElement.clientWidth]; }), [390, 390]);
  await page.setViewportSize({ width: 1280, height: 900 });
  assert.deepEqual(await page.evaluate(function () { return [document.documentElement.scrollWidth, document.documentElement.clientWidth]; }), [1280, 1280]);
  await page.setViewportSize({ width: 768, height: 900 });
  assert.deepEqual(await page.evaluate(function () { return [document.documentElement.scrollWidth, document.documentElement.clientWidth]; }), [768, 768]);
  await page.goto(`${url.replace("competition-paper-review.html", "boarding-roadmap.html")}?grade=8`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#competition-paper-review-route").getAttribute("href"), "./competition-paper-review.html?grade=8&program=amc8");
  assert.equal(await page.locator("#competition-saved-diagnostic").count(), 0);
  assert.equal(await page.locator("#competition-record-pair").count(), 0);
  assert.deepEqual(errors, []);
  await context.close();
});

test("Grade 7 paper marks yield partial learning review and no score estimate", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".paper-mark-row").count(), 25);
  assert.equal(await page.locator("#mark-progress").innerText(), "0 / 25문제 채점 확인 · 답 입력 0문제");
  assert.deepEqual(await page.locator('[data-question="1"][data-field="answer"] option').allTextContents(), ["미입력", "A", "B", "C", "D", "E"]);
  assert.equal(await page.locator('[data-field="status"]').first().inputValue(), "unmarked");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="1"][data-field="domain"]').selectOption("algebra");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("correct");
  await page.locator('[data-question="2"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="2"][data-field="answer"]').selectOption("D", { force: true });
  await page.locator('[data-question="2"][data-field="domain"]').selectOption("algebra");
  await page.locator('[data-question="2"][data-field="reason"]').selectOption("reading");
  await page.locator('[data-question="3"][data-field="status"]').selectOption("blank");
  assert.equal(await page.locator("#mark-progress").innerText(), "3 / 25문제 채점 확인 · 답 입력 1문제");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#report-title").innerText(), /입력한 결과/);
  assert.match(await page.locator("#report-intro").innerText(), /답안 2\/25 · 정답 1 · 오답 1 · 미응답 1 · 미채점 22/);
  assert.match(await page.locator("#score-estimate-note").innerText(), /원본 점수는 모든 문항을 표시한 뒤 계산해요/);
  assert.match(await page.locator("#report-metrics").innerText(), /1\/2/);
  assert.match(await page.locator("#report-domains h3").innerText(), /풀이 영역 · 3\/25문항/);
  assert.match(await page.locator("#report-reasons h3").first().innerText(), /1\/1개 분류/);
  assert.equal(await page.locator("#report-roadmap-link").getAttribute("href"), "./boarding-roadmap.html?grade=7&program=amc8&locale=ko#grade-map");
  assert.equal(await page.locator("#report-roadmap-link").innerText(), "선택한 Grade 7 학습 경로 보기 →");
  assert.equal(await page.locator("#report-roadmap-link").getAttribute("aria-describedby"), "report-roadmap-note");
  assert.match(await page.locator("#report-roadmap-note").innerText(), /문항 분류와 정답률은 학년 수준을 판정하지 않습니다/);
  assert.doesNotMatch(await page.locator("#report-metrics").innerText(), /50%/);
  assert.doesNotMatch(await page.locator("#report-domains").innerText(), /50%/);
  assert.equal(await page.locator("#report-title").evaluate((node) => node === document.activeElement), true);
  assert.match(await page.locator("#report-reasons").innerText(), /조건 읽기 · 1문항/);
  assert.match(await page.locator("#report-review-items-list").innerText(), /2번 · 오답 · 내 답 D/);
  assert.match(await page.locator(".report-boundary").innerText(), /수상·AIME 진출.*판단하지 않습니다/);
  assert.equal(await page.locator("#score-estimate").isHidden(), true, "partial responses do not produce a score estimate");
  assert.equal(await page.evaluate(() => GFIELDLocalLearningRecord.storage.loadCompetitionDiagnosticHistory().length), 0);
  assert.deepEqual(errors, []);
  await page.close();
});

test("2010 AIME shows the answer count without a grade distribution or an unsupported paper distribution", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=8&program=aime&year=2010&form=I`, { waitUntil: "networkidle" });
  for (let question = 1; question <= 15; question += 1) {
    await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption(question <= 8 ? "correct" : "wrong");
  }
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#score-estimate-value").innerText(), /8 \/ 15/);
  assert.equal(await page.locator("#aime-historical-grade-reference").isVisible(), false);
  assert.equal(await page.locator("#aime-cohort-reference").isVisible(), false);
  assert.match(await page.locator("#report-roadmap-note").innerText(), /학년별 순위·등급/);
  assert.deepEqual(errors, []);
  await page.close();
});

test("2021 AIME I distinguishes the recorded positive scores from the uncertain zero-score group", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    for (const [locale, zero, positive] of [
      ["ko", "0점 동점 인원 미확인 · 1점 이상 4,610명", "동점 343명 · 높은 점수 591명"],
      ["en", "Count at zero unavailable · 4,610 scored 1 or higher", "343 at your score · 591 above your score"],
      ["zh-Hans", "0 分人数未确认 · 4,610 人得 1 分或以上", "343 人与你同分 · 591 人高于你的分数"],
    ]) {
      await page.goto(`${url}?view=details&grade=9&program=aime&year=2021&form=I&locale=${locale}`);
      for (let question = 1; question <= 15; question += 1) {
        await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption("wrong");
      }
      const submit = page.locator('.review-form-actions button[type="submit"]');
      await submit.click();
      const panel = page.locator("#aime-score-counts");
      await panel.locator("summary").click();
      const position = panel.locator("#aime-score-counts-position");
      const rows = panel.locator("tbody tr");
      assert.equal(await position.innerText(), zero);
      assert.equal(await rows.count(), 15);
      assert.equal(await rows.first().locator("th").innerText(), "1");
      assert.equal(await rows.last().locator("th").innerText(), "15");
      assert.equal(await panel.locator('[aria-current="true"]').count(), 0);
      for (let question = 1; question <= 8; question += 1) {
        await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption("correct");
      }
      await submit.click();
      if (!await panel.evaluate(node => node.open)) await panel.locator("summary").click();
      assert.equal(await position.innerText(), positive);
      assert.equal(await panel.locator('[aria-current="true"] td').innerText(), "343");
      assert.equal(await panel.locator("#aime-score-counts-archive-source").getAttribute("href"), "https://img.jingsailian.com/wp-content/uploads/2022/02/1644128800-7-1644128800.png");
      assert.equal(await page.locator("#aime-cohort-reference").isHidden(), true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
  } finally {
    await page.close();
  }
});

test("AIME shows the available archived values only for the matching paper", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    for (const [year, form, locale, title, scores, sourceHost] of [
      [2019, "II", "ko", "2019 AIME II", "내 점수 8/15 · 평균 6.47 · 중앙값 6", "www.ivytrack.org"],
      [2020, "II", "en", "2020 AOIME", "Your score 8/15 · Mean 6.13 · Median 6", "www.ivytrack.org"],
      [2020, "II", "zh-Hans", "2020 AOIME", "你的分数 8/15 · 平均分 6.13 · 中位数 6", "www.ivytrack.org"],
      [2022, "II", "ko", "2022 AIME II", "내 점수 8/15 · 중앙값 4", "artofproblemsolving.com"],
      [2022, "II", "en", "2022 AIME II", "Your score 8/15 · Median 4", "artofproblemsolving.com"],
      [2022, "II", "zh-Hans", "2022 AIME II", "你的分数 8/15 · 中位数 4", "artofproblemsolving.com"],
      [2022, "I", "ko", "2022 AIME I", "내 점수 8/15 · 중앙값 4", "artofproblemsolving.com"],
      [2022, "I", "en", "2022 AIME I", "Your score 8/15 · Median 4", "artofproblemsolving.com"],
      [2022, "I", "zh-Hans", "2022 AIME I", "你的分数 8/15 · 中位数 4", "artofproblemsolving.com"],
      [2018, "I", "ko", null],
    ]) {
      await page.goto(`${url}?view=details&grade=9&program=aime&year=${year}&form=${form}&locale=${locale}`);
      const submit = page.locator('.review-form-actions button[type="submit"]');
      const summary = page.locator("#aime-archived-summary");
      for (let number = 1; number <= 15; number++) {
        await page.locator(`[data-question="${number}"][data-field="status"]`).selectOption(number <= 8 ? "correct" : "wrong");
        if (number === 8) {
          await submit.click();
          assert.equal(await summary.isHidden(), true);
        }
      }
      await submit.click();
      assert.equal(await summary.isVisible(), Boolean(title));
      if (!title) continue;
      assert.ok((await summary.locator("h3").innerText()).startsWith(title));
      assert.equal(await summary.locator("#aime-archived-summary-scores").innerText(), scores);
      assert.equal(new URL(await summary.locator("a").getAttribute("href")).hostname, sourceHost);
      assert.equal(await page.locator("#aime-cohort-reference").isHidden(), true);
      assert.equal(await page.locator("#aime-score-counts").isHidden(), true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
  } finally {
    await page.close();
  }
});

test("2026 AIME I uses the official report to tighten the chart comparison in three languages", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    for (const [locale, label, expectedScope] of [
      ["ko", "낮은 점수 3,146–3,151명 · 동점 376–378명 · 높은 점수 1,218–1,224명", /공식 통계/],
      ["en", "3,146–3,151 below your score · 376–378 at your score · 1,218–1,224 above your score", /published statistics/],
      ["zh-Hans", "3,146–3,151 人分数较低 · 376–378 人与你同分 · 1,218–1,224 人分数较高", /公布的统计数据/],
    ]) {
      await page.goto(`${url}?view=details&grade=9&program=aime&year=2026&form=I&locale=${locale}`);
      for (let question = 1; question <= 15; question++) {
        await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption(question <= 8 ? "correct" : "wrong");
      }
      await page.locator('.review-form-actions button[type="submit"]').click();
      const panel = page.locator("#aime-score-counts");
      if (!await panel.evaluate(node => node.open)) await panel.locator("summary").click();
      assert.equal(await panel.locator("#aime-score-counts-position").innerText(), label);
      assert.match(await panel.locator("#aime-score-counts-method").innerText(), expectedScope);
      assert.equal(await panel.locator('[aria-current="true"] td').innerText(), "376–378");
      assert.equal(await page.locator("#aime-historical-grade-reference").isHidden(), true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
  } finally {
    await page.close();
  }
});

test("AMC 8 uses the official report to tighten the same-paper comparison", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(`${url}?view=details&program=amc8&year=2026&locale=ko`);
    for (let question = 1; question <= 25; question++) {
      await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption(question <= 20 ? "correct" : "wrong");
    }
    await page.locator('.review-form-actions button[type="submit"]').click();
    const panel = page.locator("#amc-historical-score-counts");
    if (!await panel.evaluate(node => node.open)) await panel.locator("summary").click();
    assert.equal(await panel.locator("#amc-historical-counts-position").innerText(),
      "낮은 점수 74,328–74,468명 · 동점 1,904–1,936명 · 높은 점수 4,595–4,735명");
    assert.match(await panel.locator("#amc-historical-counts-scope").innerText(), /공식 통계/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  } finally {
    await page.close();
  }
});

test("AMC 10 and 12 show the report-constrained range for the selected A or B paper", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    for (const [program, year, form, markable, correct, expected] of [
      ["amc10", 2025, "B", 25, 15, "22,780–22,883 below your score · 146–152 at your score · 2,173–2,274 above your score"],
      ["amc12", 2025, "A", 24, 14, "16,844–16,947 below your score · 210–216 at your score · 3,270–3,371 above your score"],
    ]) {
      await page.goto(`${url}?view=details&program=${program}&year=${year}&form=${form}&locale=en`);
      for (let question = 1; question <= markable; question++) {
        await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption(question <= correct ? "correct" : "wrong");
      }
      await page.locator('.review-form-actions button[type="submit"]').click();
      const panel = page.locator("#amc-historical-score-counts");
      if (!await panel.evaluate(node => node.open)) await panel.locator("summary").click();
      assert.equal(await panel.locator("#amc-historical-counts-position").innerText(), expected);
      assert.match(await panel.locator("#amc-historical-counts-scope").innerText(), /published statistics/);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
  } finally {
    await page.close();
  }
});

test("each competition has its own heading and AIME only exposes practice record settings", async function () {
  const page = await browser.newPage();
  try {
    const contests = [
      ["amc8", "", "AMC 8", 25, 40, 1, 0, 25],
      ["amc10", "A", "AMC 10", 25, 75, 6, 1.5, 150],
      ["amc12", "A", "AMC 12", 25, 75, 6, 1.5, 150],
      ["aime", "I", "AIME", 15, 180, 1, 0, 15]
    ];
    for (const [program, form, title, itemCount, minutes, correct, blank, max] of contests) {
      await page.goto(`${url}?view=details&grade=8&program=${program}&year=2026&form=${form}&locale=ko`);
      const summary = page.locator("#review-extra-options > summary");
      await summary.click();
      assert.equal(await page.locator("#review-grade").isVisible(), program !== "aime");
      assert.equal(await page.locator("#review-exam-date").isVisible(), true);
      for (const [locale, heading, settings] of [
        ["ko", `${title} 기출`, "풀이 기록 설정"],
        ["en", `${title} past papers`, "Practice record settings"],
        ["zh-Hans", `${title} 历年试题`, "练习记录设置"]
      ]) {
        await page.locator("[data-boarding-content-locale]").selectOption(locale);
        assert.equal((await page.locator("#review-program-heading").textContent()).trim(), heading);
        if (program === "aime") assert.equal((await summary.textContent()).trim(), settings);
        const paperName = [2026, title, form].filter(Boolean).join(" ");
        assert.equal(await page.locator("#original-exam-heading").textContent(), paperName);
        const scoring = {
          ko: `${itemCount}문항 · ${minutes}분 · 정답 ${correct}점 · 오답 0점 · 미응답 ${blank}점 · 만점 ${max}점`,
          en: `${itemCount} questions · ${minutes} minutes · Correct ${correct} · Wrong 0 · Blank ${blank} · Max ${max}`,
          "zh-Hans": `${itemCount} 题 · ${minutes} 分钟 · 答对 ${correct} · 答错 0 · 未作答 ${blank} · 满分 ${max}`
        }[locale];
        assert.equal(await page.locator("#original-exam-format").textContent(), scoring);
      }
    }
    for (const [form, season] of [["B", "봄"], ["D", "가을"]]) {
      await page.goto(`${url}?view=details&grade=8&program=amc10&year=2021&form=${form}&locale=ko`);
      assert.equal(await page.locator("#original-exam-heading").textContent(), `2021 AMC 10 B · ${season}`);
    }
    for (const [form, includesAdjustment] of [["A", true], ["B", false]]) {
      await page.goto(`${url}?view=details&grade=8&program=amc12&year=2025&form=${form}&locale=ko`);
      const summary = await page.locator("#original-exam-format").textContent();
      assert.equal(summary.includes("25번 전원 6점"), includesAdjustment);
    }
  } finally {
    await page.close();
  }
});

test("AIME review opens year/form archive, captures integer answers, and stays separate from roadmap diagnosis", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=8&program=aime&year=2026&form=II`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".paper-mark-row").count(), 15);
  assert.equal(await page.locator('[data-field="answer"]').count(), 15);
  assert.equal(await page.locator('[data-question="1"][data-field="answer"]').getAttribute("inputmode"), "numeric");
  assert.equal(await page.locator("#answer-entry-guide").isVisible(), true);
  assert.equal(await page.locator(".score-history").isHidden(), true, "AMC score-history tools should not appear in AIME paper review");
  assert.match(await page.locator("#review-source-note").innerText(), /정수 답\(0–999\)/);
  assert.equal(await page.locator("#archive-year").inputValue(), "2026");
  assert.equal(await page.locator("#archive-form").inputValue(), "II");
  assert.equal(await page.locator("#archive-open-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/aime/2026II");
  const aimeNote = page.locator("#aime-review-note");
  assert.equal(await aimeNote.isVisible(), true);
  assert.equal(await aimeNote.locator("a").getAttribute("href"), "https://maa.org/maa-invitational-competitions/");
  for (const [locale, expected] of [
    ["en", /180-minute timer.*2027 AIME.*90-minute sections.*8 questions in section 1.*7 in section 2/],
    ["zh-Hans", /180 分钟.*2027 年 AIME.*90 分钟.*第 1 部分有 8 题.*第 2 部分有 7 题/],
    ["ko", /180분.*2027 AIME.*90분씩.*1구간 8문항.*2구간 7문항/]
  ]) {
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    assert.match(await aimeNote.innerText(), expected);
    assert.equal(await page.locator("#archive-year").inputValue(), "2026");
    assert.equal(await page.locator("#archive-form").inputValue(), "II");
  }
  assert.equal(await page.locator('#archive-year option[value="2027"]').count(), 0);
  await openReviewOptions(page);await page.locator("#review-paper-label").fill("2026 AIME II");
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-11-03");
  for (let question = 1; question <= 15; question += 1) {
    await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption("wrong");
    await page.locator(`[data-question="${question}"][data-field="domain"]`).selectOption("algebra");
    await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption("correct");
  }
  await page.locator('[data-question="1"][data-field="answer"]').fill("999");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="1"][data-field="reason"]').selectOption("concept");
  await page.locator('[data-question="2"][data-field="answer"]').fill("0");
  await page.locator('[data-question="2"][data-field="status"]').selectOption("blank");
  await page.locator('[data-question="2"][data-field="domain"]').selectOption("number");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await page.locator(".review-report").isVisible(), true, await page.locator("#paper-error").innerText());
  assert.match(await page.locator("#score-estimate-value").innerText(), /AIME 원본 정답 수 · 13 \/ 15/);
  assert.equal(await page.locator("#report-review-items-list > li[data-review-question]").count(), 2);
  assert.match(await page.locator("#report-roadmap-note").innerText(), /학년별 순위·등급이나 AIME 자격 판단은 제공하지 않아요/);
  assert.match(await page.locator("#report-follow-up-link").getAttribute("href"), /aime-practice\.html.*domains=algebra%2Cnumber.*sourceYear=2026.*sourceForm=II/s);
  await page.locator("#save-diagnostic").click();
  assert.equal(await page.locator(".saved-diagnostic-entry").count(), 1);
  const saved = await page.evaluate(function () { return localStorage.getItem("gmap-local-learning-record-v1:competition-diagnostic-history-v1"); });
  assert.match(saved, /\"programId\":\"aime\"/);
  assert.doesNotMatch(saved, /responses|questionNumber|answerKey|"999"|:\s*999[,}\]]|sourceQuestions/);
  const followUpHref = await page.locator("#report-follow-up-link").getAttribute("href");
  await page.goto(new URL(followUpHref, url).href, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#source-paper-context").isVisible(), true);
  assert.equal(await page.locator("#source-paper-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/aime/2026II");
  assert.equal(await page.locator(".problem-card").count(), 8);
  assert.equal(await page.locator("#practice-count").innerText(), "8문항");
  await page.goto(`${url}?view=details&grade=9&program=aime`, { waitUntil: "networkidle" });
  await openReviewOptions(page);await page.locator("#review-paper-label").fill("2026 개인 연습 세트");
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-11-03");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="1"][data-field="domain"]').selectOption("algebra");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("correct");
  await page.getByRole("button", { name: "결과 보기" }).click();
  await page.locator("#save-diagnostic").click();
  await page.goto(`${url.replace("competition-paper-review.html", "boarding-roadmap.html")}?grade=8&program=aime#competition-diagnostic`, { waitUntil: "networkidle" });
  assert.equal(new URL(page.url()).searchParams.get("grade"), "8");
  assert.equal(new URL(page.url()).searchParams.get("program"), "aime");
  assert.equal(await page.locator("#competition-paper-review-route").getAttribute("href"), "./competition-paper-review.html?grade=8&program=aime");
  assert.equal(await page.locator("#competition-saved-diagnostic").count(), 0);
  await page.locator("#comparison-grade").selectOption("9");
  assert.equal(await page.locator("#comparison-table").isVisible(), true);
  assert.match(await page.locator("#comparison-current-label").innerText(), /8학년/);
  assert.match(await page.locator("#comparison-target-label").innerText(), /9학년/);
  assert.deepEqual(errors, []);
  await page.close();
});

test("AIME review uses integer answer fields instead of AMC multiple-choice controls", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}?view=details&grade=8&program=aime`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".paper-mark-row").count(), 15);
  assert.equal(await page.locator('[data-field="answer"]').count(), 15);
  assert.equal(await page.locator('[data-field="answer"]:not(input)').count(), 0);
  assert.equal(await page.locator("#answer-entry-guide").isVisible(), true);
  assert.equal(await page.locator(".score-history").isHidden(), true);
  assert.deepEqual(errors, []);
  await page.close();
});

test("roadmap keeps saved original-paper reviews out of grade diagnosis", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const record = {
    schemaVersion: "gfield-competition-diagnostic-v1", id: "domain-guidance", programId: "amc8", programTitle: "AMC 8", grade: 7,
    paperLabel: "Practice with area evidence", examDate: "2026-10-30", savedAt: "2026-10-30T12:00:00.000Z",
    summary: { itemCount: 25, correct: 5, wrong: 3, blank: 0, unmarked: 17, attempted: 8, domainClassified: 8, reasonClassified: 3 },
    domains: [
      { id: "algebra", attempted: 4, correct: 4, wrong: 0, blank: 0 },
      { id: "number", attempted: 0, correct: 0, wrong: 0, blank: 0 },
      { id: "geometry", attempted: 4, correct: 1, wrong: 3, blank: 0 },
      { id: "counting", attempted: 0, correct: 0, wrong: 0, blank: 0 }
    ],
    reasons: [{ id: "concept", count: 3 }]
  };
  await page.addInitScript(function (savedRecord) {
    localStorage.setItem("gmap-local-learning-record-v1:competition-diagnostic-history-v1", JSON.stringify({ schemaVersion: "gfield-competition-diagnostic-history-v1", records: [savedRecord] }));
  }, record);
  await page.goto(`${url.replace("competition-paper-review.html", "boarding-roadmap.html")}?grade=7&program=amc8#competition-diagnostic`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#competition-saved-diagnostic").count(), 0);
  assert.equal(await page.locator("#competition-review-guidance-list").count(), 0);
  assert.equal(await page.locator("#competition-paper-review-route").getAttribute("href"), "./competition-paper-review.html?grade=7&program=amc8");
  assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth === document.documentElement.clientWidth; }), true);
  await page.close();
});

test("paper review links a low-evidence area comparison to the specific wrong questions", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  for (let question = 1; question <= 6; question += 1) {
    const domain = question <= 3 ? "number" : "algebra";
    const status = question <= 3 ? "wrong" : "correct";
    await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption(status);
    await page.locator(`[data-question="${question}"][data-field="domain"]`).selectOption(domain);
  }
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#report-next").innerText(), /표시한 풀이 문항 중 정답 비율이 가장 낮게 나온 영역은 수와 정수의 성질 0\/3입니다/);
  const reviewItems = page.locator("#report-review-items-list");
  assert.match(await reviewItems.innerText(), /1번 · 오답 · 답 미입력.*수와 정수의 성질[\s\S]*3번 · 오답 · 답 미입력.*수와 정수의 성질/);
  assert.equal(await reviewItems.locator("li").count(), 3);
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await reviewItems.locator("li").count(), 3, "repeated submit replaces the result list instead of duplicating it");
  await page.close();
});

test("complete AMC 10 marks show the raw-score estimate without a qualification claim", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${url}?view=details&grade=9&program=amc10&year=2025&form=A`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#official-paper-sources").isVisible(), true);
  assert.equal(await page.locator("#review-paper-label").inputValue(), "2025 AMC 10 A");
  assert.equal(await page.locator("#archive-open-link").getAttribute("href"), "https://live.poshenloh.com/past-contests/amc10/2025A");
  for (let question = 1; question <= 25; question += 1) {
    const status = question <= 10 ? "correct" : question <= 15 ? "wrong" : "blank";
    await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption(status);
  }
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await page.locator("#score-estimate").isVisible(), true);
  assert.match(await page.locator("#score-estimate-value").innerText(), /AMC 10 원본 점수 · 75 \/ 150/);
  assert.equal(await page.locator("#paper-performance").isVisible(), true);
  assert.match(await page.locator("#paper-performance-summary").innerText(), /AMC 10 원본 75 \/ 150점/);
  assert.equal(await page.locator("#paper-question-bands .paper-question-band").count(), 4);
  assert.match(await page.locator(".paper-question-band").nth(0).innerText(), /1–10번[\s\S]*10 \/ 10 정답/);
  assert.match(await page.locator(".paper-question-band").nth(1).innerText(), /11–15번[\s\S]*0 \/ 5 정답/);
  assert.equal(await page.locator("#report-follow-up").isVisible(), true);
  const followupUrl = new URL(await page.locator("#report-follow-up-link").getAttribute("href"), "https://gfield.test");
  assert.equal(followupUrl.pathname, "/amc10-practice.html");
  assert.equal(followupUrl.searchParams.get("grade"), "9");
  assert.equal(followupUrl.searchParams.get("sourceYear"), "2025");
  assert.equal(followupUrl.searchParams.get("sourceForm"), "A");
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-10-30");
  await page.locator("#save-diagnostic").click();
  assert.match(await page.locator("#diagnostic-save-status").innerText(), /AMC 10 참고 원점수는 저장된 응답 수로 다시 계산할 수 있어요/);
  assert.equal(await page.locator("#report-roadmap-link").getAttribute("href"), "./boarding-roadmap.html?grade=9&program=amc10&locale=ko#grade-map");
  assert.equal(await page.locator("#report-roadmap-link").innerText(), "선택한 Grade 9 학습 경로 보기 →");
  assert.equal(await page.locator("#report-roadmap-link").getAttribute("aria-describedby"), "report-roadmap-note");
  assert.equal(await page.locator("#score-estimate-note").isHidden(), true);
  assert.match(await page.locator("#score-estimate").innerText(), /공식 성적과 응시 자격/);
  assert.equal(await page.locator("#score-estimate a:not([hidden])").getAttribute("href"), "https://maa.org/wp-content/uploads/2026/10/2026-2027-AMC-8-10-12-Policies.pdf");
  assert.equal(await page.locator("#score-estimate a:not([hidden])").innerText(), "MAA 2026–27 공식 채점 안내 ↗");
  assert.match(await page.locator("#score-estimate").innerText(), /해당 연도·지역의 MAA 안내/);
  assert.match(await page.locator(".report-boundary").innerText(), /수상·AIME 진출.*판단하지 않습니다/);
  await openReviewOptions(page);await page.locator("#review-grade").selectOption("8");
  assert.equal(await page.locator(".review-report").isVisible(), true, "changing grade comparison preserves the graded paper");
  assert.match(await page.locator("#report-roadmap-link").getAttribute("href"), /grade=8/);
  await page.close();
});

test("complete AMC 8 marks show a correct-count reference estimate", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  for (let question = 1; question <= 25; question += 1) {
    const status = question <= 18 ? "correct" : question <= 21 ? "wrong" : "blank";
    await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption(status);
  }
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#score-estimate-value").innerText(), /AMC 8 정답 수 · 18 \/ 25/);
  assert.match(await page.locator(".report-metrics").innerText(), /미응답/);
  await page.close();
});

test("deleting an unrelated saved contest record keeps the current result marked as saved", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  const resultButton = page.getByRole("button", { name: "결과 보기" });
  const saveButton = page.locator("#save-diagnostic");
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-10-28");
  await openReviewOptions(page);await page.locator("#review-paper-label").fill("Earlier practice");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("correct");
  await resultButton.click();
  await saveButton.click();
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-10-27");
  await openReviewOptions(page);await page.locator("#review-paper-label").fill("Oldest practice");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("blank");
  await page.locator('[data-question="1"][data-field="reason"]').selectOption("skipped");
  await resultButton.click();
  await saveButton.click();
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-10-29");
  await openReviewOptions(page);await page.locator("#review-paper-label").fill("Current practice");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("wrong");
  await page.locator('[data-question="1"][data-field="reason"]').selectOption("concept");
  await resultButton.click();
  await saveButton.click();
  assert.equal(await saveButton.isDisabled(), true);
  const currentCard = page.locator(".saved-diagnostic-entry").filter({ hasText: "Current practice" });
  assert.equal(await currentCard.count(), 1);
  await page.locator(".saved-diagnostic-entry").filter({ hasText: "Earlier practice" }).locator(".saved-diagnostic-remove").click();
  assert.equal(await saveButton.isDisabled(), true);
  await page.waitForFunction(() => document.querySelector("#diagnostic-save-status").textContent.includes("현재 결과의 저장 상태는 유지돼요"));
  assert.match(await page.locator("#diagnostic-save-status").innerText(), /현재 결과의 저장 상태는 유지돼요/);
  assert.equal(await page.evaluate(function () { return document.activeElement.classList.contains("saved-diagnostic-remove"); }), true);
  await page.evaluate(function () {
    window.__deletionStatusChanges = [];
    const status = document.getElementById("diagnostic-save-status");
    new MutationObserver(function () { window.__deletionStatusChanges.push(status.textContent); }).observe(status, { childList: true, characterData: true, subtree: true });
  });
  await page.locator(".saved-diagnostic-entry").filter({ hasText: "Oldest practice" }).locator(".saved-diagnostic-remove").click();
  await page.waitForFunction(() => window.__deletionStatusChanges.filter((message) => message === "저장된 다른 복습 요약을 삭제했어요. 현재 결과의 저장 상태는 유지돼요.").length >= 1 && window.__deletionStatusChanges.includes(""));
  assert.equal(await saveButton.isDisabled(), true, "repeating an unrelated deletion preserves the current saved state");
  await currentCard.locator(".saved-diagnostic-remove").click();
  assert.equal(await saveButton.isDisabled(), false);
  await page.waitForFunction(() => document.querySelector("#diagnostic-save-status").textContent.includes("현재 결과를 다시 저장할 수 있어요"));
  assert.match(await page.locator("#diagnostic-save-status").innerText(), /현재 결과를 다시 저장할 수 있어요/);
  assert.equal(await page.evaluate(function () { return document.activeElement.id; }), "review-program-buttons");
  await page.close();
});

test("deleting the last saved contest summary without an open result returns focus to contest selection", async function () {
  const page = await browser.newPage();
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-10-29");
  await openReviewOptions(page);await page.locator("#review-paper-label").fill("Saved practice");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("correct");
  await page.getByRole("button", { name: "결과 보기" }).click();
  await page.locator("#save-diagnostic").click();
  await page.reload({ waitUntil: "networkidle" });
  await page.locator(".saved-diagnostic-remove").click();
  assert.equal(await page.locator("#saved-diagnostic-history").isHidden(), true);
  assert.equal(await page.evaluate(function () { return document.activeElement.id; }), "review-program-buttons");
  await page.waitForFunction(function () { return document.getElementById("saved-diagnostic-announcement").textContent === "저장된 복습 요약을 삭제했어요."; });
  await page.close();
});

test("contest review opens the selected grade map from its result link", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${url}?view=details&grade=9&program=amc10&year=2025&form=A`, { waitUntil: "networkidle" });
  await page.locator('[data-question="1"][data-field="status"]').selectOption("correct");
  await page.getByRole("button", { name: "결과 보기" }).click();
  await page.locator("#report-roadmap-link").click();
  await page.waitForURL(/boarding-roadmap\.html\?grade=9&program=amc10&locale=ko#grade-map$/);
  assert.match(await page.locator("#grade-map-title").innerText(), /9학년 수학/);
  assert.equal(await page.locator("#competition-paper-review-route").getAttribute("href"), "./competition-paper-review.html?grade=9&program=amc10");
  await page.waitForFunction(function () {
    const section = document.querySelector("#grade-map");
    const shortcuts = document.querySelector(".roadmap-shortcuts");
    return section.getBoundingClientRect().top >= shortcuts.getBoundingClientRect().bottom;
  });
  await page.close();
});

test("browser back restores the selected grade and competition", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${url.replace("competition-paper-review.html", "boarding-roadmap.html")}?grade=7&program=amc8#grade-map`, { waitUntil: "networkidle" });
  await page.locator("#next-grade").click();
  await page.waitForURL(/boarding-roadmap\.html\?grade=8#grade-map$/);
  await page.goBack();
  await page.waitForURL(/boarding-roadmap\.html\?grade=7&program=amc8#grade-map$/);
  assert.equal(await page.locator("#competition-paper-review-route").getAttribute("href"), "./competition-paper-review.html?grade=7&program=amc8");
  assert.match(await page.locator("#grade-map-title").innerText(), /7학년 수학/);
  await page.close();
});

test("legacy score files import and export without requesting a region or manual score", async function () {
  const page=await browser.newPage({viewport:{width:390,height:844}});await page.goto(url + "?view=details",{waitUntil:"networkidle"});
  assert.equal(await page.locator('#history-region, #history-grade, #history-score, #score-history-form').count(),0);
  assert.equal(await page.locator('.score-history').getAttribute('open'),null);
  await importScores(page,[{id:'amc10-record',programId:'amc10',cycle:'2026-27',form:'B',examDate:'2026-11-13',rawScore:100,maxScore:150,studentGrade:7,regionId:'maa-us-canada'}, {id:'amc8-record',programId:'amc8',cycle:'2026-27',form:'AMC 8',examDate:'2027-01-24',rawScore:20,maxScore:25,studentGrade:7,regionId:'international'}]);
  assert.equal(await page.locator('.score-history-group').count(),2);
  const pending=page.waitForEvent('download');await page.locator('#history-export').click();const download=await pending;const exported=JSON.parse(await fs.promises.readFile(await download.path(),'utf8'));
  assert.equal(exported.records.length,2);assert.equal(exported.records[0].studentGrade,7);assert.equal(exported.records[0].regionId,'maa-us-canada');assert.equal(Object.hasOwn(exported.records[0],'answers'),false);
  page.once('dialog',d=>d.dismiss());await page.locator('#history-clear').click();assert.equal(await page.locator('.score-history-group').count(),2);
  page.once('dialog',d=>d.accept());await page.locator('#history-clear').click();assert.equal(await page.locator('.score-history-group').count(),0);
  await importScores(page,[{id:'legacy',programId:'amc8',cycle:'2025-26',form:'AMC 8',examDate:'2026-01-23',rawScore:21,maxScore:25}]);
  assert.match(await page.locator('.score-history-table').innerText(),/21 \/ 25/);
  await importScores(page,[{id:'legacy',programId:'amc8',cycle:'2025-26',form:'AMC 8',examDate:'2026-01-23',rawScore:21,maxScore:25}],false);
  await page.waitForFunction(()=>document.querySelector('#score-history-error').textContent.includes('이미 있는 기록과 겹치거나'));
  await importScores(page,[{id:'unsafe',programId:'amc8',cycle:'2025-26',form:'AMC 8',examDate:'2026-01-23',rawScore:21,maxScore:25,answers:['A']}],false);
  await page.waitForFunction(()=>document.querySelector('#score-history-error').textContent.includes('기록 파일을 읽지 못했어요'));
  assert.equal(await page.locator('.score-history-group').count(),1);await page.reload({waitUntil:'networkidle'});assert.equal(await page.locator('.score-history-group').count(),0);await page.close();
});

test("score history uses only the matching year and AMC form cohort reference", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(url + "?view=details", { waitUntil: "networkidle" });
  await importScores(page,[{id:'a',programId:'amc10',cycle:'2025-26',form:'A',examDate:'2025-11-05',rawScore:100,maxScore:150,studentGrade:7},{id:'b',programId:'amc10',cycle:'2025-26',form:'B',examDate:'2025-11-13',rawScore:100,maxScore:150,studentGrade:7}]);
  const rows = page.locator(".score-history-table tbody tr");
  assert.equal(await rows.count(), 2);
  assert.match(await rows.nth(0).innerText(), /Grade 7[\s\S]*MAA 전체 응시자 기준 · 상위 10% 기준 · 94\.5 \/ 150점 이상/);
  assert.match(await rows.nth(1).innerText(), /Grade 7[\s\S]*MAA 전체 응시자 기준 · 상위 10% 기준 · 87 \/ 150점 이상/);
  assert.equal(await page.getByRole("link", { name: "2025 AMC 10 A MAA 전체 응시자 점수 분포 보기" }).getAttribute("href"), "https://maa.edvistas.com/eduview/report.aspx?mode=6&r500=&view=1561&schoolyear=2026&amccomp=81054&viewClicked=true");
  await importScores(page,[{id:'eight',programId:'amc8',cycle:'2025-26',form:'AMC 8',examDate:'2026-01-22',rawScore:19,maxScore:25,studentGrade:7}]);
  const amc8Row = page.locator(".score-history-table").first().locator("tbody tr").first();
  assert.match(await amc8Row.innerText(), /Grade 7[\s\S]*MAA 전체 응시자 기준 · 상위 10% 기준 · 19 \/ 25점 이상/);
  assert.equal(await page.getByRole("link", { name: "2026 AMC 8 MAA 전체 응시자 점수 분포 보기" }).getAttribute("href"), "https://maa.edvistas.com/eduview/report.aspx?mode=6&r500=&view=1561&schoolyear=2026&amccomp=81060&viewClicked=true");
  assert.match(await page.locator(".score-history-boundary").innerText(), /동학년 순위·등급으로 환산하지 않습니다/);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  await page.close();
});

test("direct entry waits for a contest and keeps empty results out of view", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(url + "?view=details", { waitUntil: "networkidle" });
  assert.equal(await page.locator("#review-program").inputValue(), "");
  assert.equal(await page.locator("#paper-mark-list").isHidden(), true);
  assert.equal(await page.locator("#mark-progress").isHidden(), true);
  assert.equal(await page.locator(".review-report").isHidden(), true);
  assert.equal(await page.locator("#review-paper-label-field").isHidden(), true);
  assert.equal(await page.locator("#review-amc8-practice").isHidden(), true);
  assert.equal(await page.locator(".review-related").isHidden(), true);
  await page.locator("#review-program").selectOption("amc8", { force: true });
  assert.equal(await page.locator(".paper-mark-row").count(), 25);
  assert.equal(await page.locator(".review-related").isVisible(), true);
  assert.equal(await page.locator(".review-report").isHidden(), true);
  await page.getByRole("button", { name: "결과 보기" }).click();
  await page.waitForFunction(() => document.querySelector("#paper-error").textContent.includes("먼저 답을 하나 이상 입력해 주세요"));
  assert.match(await page.locator("#paper-error").innerText(), /먼저 답을 하나 이상 입력해 주세요/);
  assert.equal(await page.locator(".review-report").isHidden(), true);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  await page.close();
});

test("phone rows show one status first, then only relevant follow-up fields", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  const row = page.locator(".paper-mark-row").first();
  assert.equal(await row.locator(".mark-domain").isHidden(), true);
  assert.equal(await row.locator(".mark-reason").isHidden(), true);
  await row.locator('[data-field="status"]').selectOption("correct");
  assert.equal(await row.locator(".mark-domain").isVisible(), true);
  assert.equal(await row.locator(".mark-reason").isHidden(), true);
  await row.locator('[data-field="status"]').selectOption("wrong");
  assert.equal(await row.locator(".mark-reason").isVisible(), true);
  const positions = await row.locator("select:visible").evaluateAll((nodes) => nodes.map((node) => { const rect = node.getBoundingClientRect(); return { x: rect.x, y: rect.y, width: rect.width }; }));
  assert.ok(Math.abs(positions[0].y - positions[1].y) < 2, `status and domain share a row: ${JSON.stringify(positions)}`);
  assert.ok(positions[2].y > positions[0].y && positions.every((position) => position.width >= 100), `reason follows with usable controls: ${JSON.stringify(positions)}`);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [390, 390]);
  await page.setViewportSize({ width: 320, height: 780 });
  const narrowWidths = await row.locator("select:visible").evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().width));
  assert.ok(narrowWidths.every((width) => width >= 100), `320px controls remain usable: ${narrowWidths}`);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [320, 320]);
  await page.close();
});

test("blank response reason is captured separately and never shown as an answer error", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  const row = page.locator(".paper-mark-row").first();
  await row.locator('[data-field="status"]').selectOption("blank");
  assert.equal(await row.locator(".mark-reason span").innerText(), "미응답 이유");
  assert.equal(await row.locator('[data-field="reason"]').isEnabled(), true);
  assert.deepEqual(await row.locator('[data-field="reason"] option').allTextContents(), ["이유 선택", "시간 부족", "건너뜀", "시작 못 함"]);
  await row.locator('[data-field="domain"]').selectOption("number");
  await row.locator('[data-field="reason"]').selectOption("skipped");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.match(await page.locator("#report-review-items-list").innerText(), /1번 · 미응답 · 답 미입력[\s\S]*수와 정수의 성질 · 건너뜀/);
  assert.match(await page.locator("#report-reasons").innerText(), /미응답 이유 · 1\/1개 공란 분류/);
  assert.match(await page.locator("#report-reasons").innerText(), /건너뜀 · 1문항/);
  assert.doesNotMatch(await page.locator("#report-reasons").innerText(), /오답 이유/);
  await page.close();
});

test("contest format changes question count and clears old marks", async function () {
  const page = await browser.newPage();
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  await page.locator('[data-question="1"][data-field="status"]').selectOption("correct");
  await page.goto(`${url}?view=details&grade=7&program=kangaroo`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".paper-mark-row").count(), 30);
  assert.equal(await page.locator('[data-question="1"][data-field="status"]').inputValue(), "unmarked");
  assert.match(page.url(), /program=kangaroo/);
  await page.locator('[data-kangaroo-grade="3"]').click();
  assert.equal(await page.locator("#review-program").inputValue(), "kangaroo");
  assert.equal(await page.locator(".paper-mark-row").count(), 24);
  await page.goto(`${url}?view=details&grade=3&program=sasmo`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".paper-mark-row").count(), 25);
  await page.close();
});

test("paper review and score history reflow without horizontal overflow", async function () {
  for (const size of [{ width: 320, height: 720 }, { width: 375, height: 812 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 844, height: 390 }]) {
    const page = await browser.newPage({ viewport: size });
    await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
    if (size.width === 320) {
      await importScores(page,[{id:'narrow',programId:'amc10',cycle:'2026-27',form:'A',examDate:'2026-11-05',rawScore:100,maxScore:150}]);
      assert.equal(await page.locator(".score-history-group").count(), 1);
    }
    const dimensions = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    assert.deepEqual(dimensions, [size.width, size.width], `overflow at ${size.width}`);
    await page.close();
  }
});

test("history announcements and delete focus support keyboard and assistive technology", async function () {
  const page = await browser.newPage({ viewport: { width: 900, height: 900 } });
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  await importScores(page,[{id:'focus',programId:'amc10',cycle:'2026-27',form:'A',examDate:'2026-11-05',rawScore:100,maxScore:150}]);
  assert.equal(await page.locator("#score-history-status").getAttribute("role"), "status");
  assert.equal(await page.locator("#score-history-error").getAttribute("role"), "alert");
  await page.locator(".history-remove").click();
  assert.equal(await page.locator("#score-history-title").evaluate((node) => node === document.activeElement), true, "after removing the last record, focus returns to the section title");
  await page.waitForFunction(() => document.querySelector("#score-history-status").textContent.includes("삭제했어요"));
  assert.match(await page.locator("#score-history-status").innerText(), /회차 기록을 삭제했어요/);
  await page.close();
});

test("the paper review still works if optional score history is unavailable", async function () {
  const page = await browser.newPage();
  await page.route("**/competition/amc-score-history.js*", (route) => route.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
  await page.goto(`${url}?view=details&grade=7&program=amc8`, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".score-history").isHidden(), true);
  assert.equal(await page.locator(".paper-mark-row").count(), 25);
  await page.locator('[data-question="1"][data-field="status"]').selectOption("correct");
  await page.getByRole("button", { name: "결과 보기" }).click();
  assert.equal(await page.locator(".review-report").isVisible(), true);
  await page.emulateMedia({ media: "print" });
  assert.equal(await page.locator(".score-history").evaluate((node) => getComputedStyle(node).display), "none");
  assert.equal(await page.locator(".review-report").evaluate((node) => getComputedStyle(node).display), "block");
  await page.close();
});

test("2009 four-form response tables retain the MAA official-student cohort and original source",async function(){
 const page=await browser.newPage({viewport:{width:390,height:844}});
 for(const [program,form,count] of [['amc10','A',72528],['amc10','B',31395],['amc12','A',82802],['amc12','B',34228]]){
  await page.goto(`${url}?view=details&grade=9&program=${program}&year=2009&form=${form}`,{waitUntil:'networkidle'});
  await page.locator('[data-question="1"][data-field="answer"]').selectOption('A', { force: true });await page.locator('#apply-answer-key').click();await page.locator('.review-form-actions button[type=submit]').click();
  const summary=await page.locator('#item-response-summary').textContent();assert.match(summary,new RegExp(`2009 AMC ${program==='amc10'?'10':'12'}${form}`));assert.match(summary,/MAA 공식 응시자 표본/);assert.match(summary,new RegExp(count.toLocaleString('ko-KR')));assert.doesNotMatch(summary,/세계 응시자/);
  assert.ok(await page.locator('#item-response-rows tr').count()>=24);assert.match(await page.locator('#item-response-source').getAttribute('href'),/2009_HS_summary\.pdf/);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 await page.close();
});

async function openReviewOptions(page) {
  if (await page.locator("#review-extra-options").getAttribute("open") === null) await page.locator("#review-extra-options > summary").click();
}

async function importScores(page,records,success=true) {
 if(await page.locator('.score-history').getAttribute('open')===null)await page.locator('.score-history > summary').click();
 await page.locator('#history-import').setInputFiles({name:'scores.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({schemaVersion:'gfield-amc-score-history-v1',records}))});
 if(success)await page.waitForFunction(()=>document.querySelector('#score-history-status').textContent.includes('가져왔어요'));
}

test("AMC entry uses contest identity rather than school grades and grades without personal setup", async function () {
 const page=await browser.newPage({viewport:{width:390,height:844}});await page.goto(`${url}?view=details&grade=8&program=amc8&year=2025`,{waitUntil:'networkidle'});
 assert.deepEqual(await page.locator('#review-program option').allTextContents(),['대회를 선택해 주세요','AMC 8','AMC 10','AMC 12','AIME']);
 assert.equal(await page.locator('#review-grade').isVisible(),false);assert.equal(await page.locator('#review-paper-label').isVisible(),false);assert.equal(await page.locator('#history-region, #score-history-form').count(),0);
 await page.locator('[data-question="1"][data-field="answer"]').selectOption('A', { force: true });await page.locator('#apply-answer-key').click();await page.locator('.review-form-actions button[type=submit]').click();await page.locator('#save-diagnostic').click();
 assert.equal(await page.locator('.saved-diagnostic-entry').count(),1);assert.equal(await page.locator('#review-extra-options').getAttribute('open'),null);
 const date=await page.locator('#review-exam-date').inputValue();assert.match(date,/^\d{4}-\d{2}-\d{2}$/);
 await openReviewOptions(page);await page.locator('#review-grade').selectOption('11');assert.equal(await page.locator('#review-program').inputValue(),'amc8');assert.equal(await page.locator('[data-question="1"][data-field="answer"]').inputValue(),'A');assert.equal(await page.locator('.review-report').isVisible(),true);
 await page.route('**/images/past-contests/pdf/**',route=>route.abort());await page.reload({waitUntil:'networkidle'});assert.equal(await page.locator('[data-question="1"][data-field="answer"]').inputValue(),'A');
 await page.locator('#review-program').selectOption('amc12', { force: true });assert.equal(await page.locator('.paper-mark-row').count(),25);assert.equal(await page.locator('[data-question="1"][data-field="answer"]').inputValue(),'');
 await page.close();
});

test("available paper buttons open learning and retain started/completed colours after reload", async function () {
 const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const pdf=require('./paper-pdf-fixture.cjs')(3);await page.route('**/images/past-contests/pdf/**',route=>route.fulfill({contentType:'application/pdf',headers:{'access-control-allow-origin':'*'},body:pdf}));
 await page.goto(`${url}?view=details&grade=8&program=amc8`,{waitUntil:'networkidle'});
 assert.equal(await page.locator('#review-program-buttons button').count(),4);assert.equal(await page.locator('.paper-choice').count(),8);assert.equal(await page.locator('#review-program, #archive-year, #archive-form').evaluateAll(nodes=>nodes.every(n=>!n.getBoundingClientRect().height)),true);
 const paper=()=>page.locator('[data-paper-year="2025"][data-paper-form=""]');assert.equal(await paper().getAttribute('data-study-state'),'new');await paper().click();
 await page.waitForFunction(()=>document.querySelector('#paper-book').dataset.renderState==='ready');assert.equal(await paper().getAttribute('data-study-state'),'started');
 await page.locator('#book-tab-answers').click();await page.locator('[data-question="1"][data-field="answer"]').selectOption('A', { force: true });await page.locator('#apply-answer-key').click();await page.locator('.review-form-actions button[type=submit]').click();assert.equal(await paper().getAttribute('data-study-state'),'complete');const completeColour=await paper().evaluate(el=>getComputedStyle(el).backgroundColor);
 await page.reload({waitUntil:'networkidle'});assert.equal(await paper().getAttribute('data-study-state'),'complete');assert.equal(await paper().evaluate(el=>getComputedStyle(el).backgroundColor),completeColour);assert.equal(await page.locator('[data-question="1"][data-field="answer"]').inputValue(),'A');
 await page.locator('[data-review-program="amc10"]').click();assert.equal(await page.locator('.paper-choice').count(),18);assert.equal(await page.locator('[data-paper-year="2026"][data-paper-form="B"]').count(),1);await page.locator('[data-paper-year="2026"][data-paper-form="B"]').click();assert.equal(await page.locator('#archive-form').inputValue(),'B');assert.equal(await page.locator('.paper-mark-row').count(),25);
 for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}
 assert.deepEqual(errors,[]);await page.close();
});

test("unmatched source concepts do not silently turn into unrelated similar problems",async function(){
 const page=await browser.newPage();for(const route of ['amc8-topic-practice','amc10-practice','amc12-practice']){await page.goto(`${url.replace('competition-paper-review.html',route+'.html')}?grade=8&domains=number&sourceConcepts=unavailable-source-concept&sourceYear=2025&sourceQuestions=1`,{waitUntil:'networkidle'});assert.equal(await page.locator('.problem-card').count(),0,route);assert.match(await page.locator('main').textContent(),/직접 연결된 연습 문항은 아직 없습니다/);}
 await page.close();
});

test("the Chinese web paper follows the selected form and the interface language", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(`${url}?view=details&grade=9&program=amc10&year=2021&form=D&locale=ko`);
    const chinese = page.locator("#paper-chinese-web-link");
    const print = page.locator("#archive-print-link");
    assert.equal(await chinese.getAttribute("href"), "https://live.poshenloh.com/zh/past-contests/amc10/2021D");
    assert.equal(await print.getAttribute("href"), "https://www.isinj.com/mt-amc10/2021-AMC-10B-Problems%28fall%29.pdf");
    for (const [locale, label] of [["en", "Chinese paper online ↗"], ["zh-Hans", "中文网页试卷 ↗"], ["ko", "중국어 웹 시험지 ↗"]]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      assert.equal(await chinese.textContent(), label);
      assert.equal(await chinese.isVisible(), true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
    await page.locator("#archive-form").selectOption("B", { force: true });
    assert.equal(await chinese.getAttribute("href"), "https://live.poshenloh.com/zh/past-contests/amc10/2021B");
    await page.locator("#archive-year").selectOption("2018", { force: true });
    assert.equal(await chinese.isHidden(), true);
    assert.equal(await chinese.getAttribute("href"), null);
  } finally {
    await page.close();
  }
});

test('original-paper test preserves the deadline and answers on reload, grades automatically on expiry, and displays the matching paper band',async()=>{
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const pdf=require('./paper-pdf-fixture.cjs')(3);await page.route('**/images/past-contests/pdf/**',r=>r.fulfill({contentType:'application/pdf',headers:{'access-control-allow-origin':'*'},body:pdf}));
 await page.goto(`${url}?view=details&grade=7&program=amc8&year=2025`,{waitUntil:'networkidle'});
 assert.equal(await page.locator('[data-paper-language="en"]').isEnabled(),true);
 for(const lang of ['ko','zh-Hans'])assert.equal(await page.locator(`[data-paper-language="${lang}"]`).isDisabled(),true);
 assert.equal(await page.locator('#original-exam-start').isDisabled(),true);
 assert.equal(await page.locator('#paper-chinese-web-link').isVisible(),true);
 await page.locator('[data-paper-year="2025"]').click();await page.waitForFunction(()=>document.querySelector('#paper-book').dataset.renderState==='ready');
 await page.locator('#original-exam-start').click();assert.equal(await page.evaluate(()=>GFIELDOriginalPaperExam.isRunning()),true);
 assert.equal(await page.locator('#paper-chinese-web-link').isHidden(),true);
 assert.equal(await page.locator('#paper-chinese-web-link').getAttribute('href'),null);
 assert.equal(await page.locator('[data-review-program="amc10"]').isDisabled(),true);assert.equal(await page.locator('#apply-answer-key').isVisible(),false);
 await page.locator('#book-tab-answers').click();const answers=await page.evaluate(()=>Array.from({length:25},(_,i)=>GFIELDAMCOriginalAnswerKeyReference.answerFor('amc8',2025,'',i+1).correctAnswer));
 for(let i=0;i<answers.length;i++)await page.locator(`.paper-mark-row:has([data-question="${i+1}"]) [data-omr-choice="${answers[i]}"]`).click();
 const clockKey='gfield-original-exam-clock-v1:amc8:2025:';const deadline=await page.evaluate(k=>JSON.parse(sessionStorage.getItem(k)).deadline,clockKey);
 await page.reload({waitUntil:'networkidle'});await page.waitForFunction(()=>document.querySelector('#paper-book').dataset.renderState==='ready');
 assert.equal(await page.evaluate(k=>JSON.parse(sessionStorage.getItem(k)).deadline,clockKey),deadline);
 assert.equal(await page.evaluate(()=>GFIELDOriginalPaperExam.isRunning()),true);assert.equal(await page.locator('[data-question="1"][data-field="answer"]').inputValue(),answers[0]);
 assert.equal(await page.locator(`.paper-mark-row:has([data-question="1"]) [data-omr-choice="${answers[0]}"]`).getAttribute('aria-pressed'),'true');
 // Move the persisted practice clock to its boundary; the production deadline path must submit without a click.
 await page.evaluate(k=>{const row=JSON.parse(sessionStorage.getItem(k));row.deadline=Date.now()+1200;row.startedAt=row.deadline-40*60000;sessionStorage.setItem(k,JSON.stringify(row));},clockKey);
 await page.reload({waitUntil:'networkidle'});await page.waitForFunction(()=>GFIELDOriginalPaperExam.isSubmitted());
 assert.equal(await page.locator('#paper-chinese-web-link').isVisible(),true);
 assert.equal(await page.locator('.review-report').isVisible(),true);assert.equal(await page.locator('.saved-diagnostic-entry').count(),1);
 const paper=page.locator('[data-paper-year="2025"]');assert.match(await paper.textContent(),/25 \/ 25/);assert.match(await paper.textContent(),/상위 1% 점수 구간/);assert.match(await paper.textContent(),/✓ 완료/);
 assert.equal(await paper.getAttribute('data-study-state'),'complete');assert.equal(await page.locator('[data-review-program="amc10"]').isEnabled(),true);
 await page.reload({waitUntil:'networkidle'});assert.match(await page.locator('[data-paper-year="2025"]').textContent(),/25 \/ 25/);await page.waitForFunction(()=>document.querySelector('#paper-book').dataset.renderState==='ready');await page.locator('#original-exam-start').click();await page.locator('#exam-confirm-action').click();assert.equal(await page.locator('[data-question="1"][data-field="answer"]').inputValue(),'');assert.equal(await page.evaluate(()=>GFIELDOriginalPaperExam.isRunning()),true);assert.equal(await page.locator('.review-report').isVisible(),false);assert.deepEqual(errors,[]);await page.close();
});

test('a submitted blank original test receives the real blank score, while ordinary empty answer comparison remains blocked',async()=>{
 const page=await browser.newPage({viewport:{width:320,height:800}}),pdf=require('./paper-pdf-fixture.cjs')(3);
 await page.route('**/images/past-contests/pdf/**',r=>r.fulfill({contentType:'application/pdf',headers:{'access-control-allow-origin':'*'},body:pdf}));
 await page.goto(`${url}?view=details&program=amc10&year=2026&form=B`,{waitUntil:'networkidle'});await page.locator('#apply-answer-key').click();assert.match(await page.locator('#answer-key-action-status').textContent(),/먼저 답을 하나 이상/);
 await page.locator('[data-paper-year="2026"][data-paper-form="B"]').click();await page.waitForFunction(()=>document.querySelector('#paper-book').dataset.renderState==='ready');await page.locator('#original-exam-start').click();await page.locator('#book-tab-answers').click();
 await page.locator('.review-form-actions button[type=submit]').click();assert.match(await page.locator('#exam-confirm-title').innerText(),/25/);await page.locator('#exam-confirm-action').click();assert.equal(await page.evaluate(()=>GFIELDOriginalPaperExam.isSubmitted()),true);
 const paper=page.locator('[data-paper-year="2026"][data-paper-form="B"]');assert.match(await paper.textContent(),/37\.5 \/ 150/);assert.match(await paper.textContent(),/공개 기준 점수 미만/);assert.equal(await paper.getAttribute('data-study-state'),'complete');assert.equal(await page.locator('.saved-diagnostic-entry').count(),1);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await page.close();
});

test("a void AMC question stays out of answer and concept results while its six points are saved", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(`${url}?view=details&grade=9&program=amc12&year=2025&form=A`, { waitUntil: "networkidle" });
    const voided = page.locator('.paper-mark-row[data-state="voided"]');
    assert.match(await voided.innerText(), /Q25.*무효 문항.*6점/s);
    assert.equal(await voided.locator('[data-omr-choice="E"]').isDisabled(), true);
    await page.locator('[data-question="1"][data-field="answer"]').selectOption("E", { force: true });
    await page.locator("#apply-answer-key").click();
    assert.match(await page.locator("#answer-key-action-status").innerText(), /정답 1 · 오답 0 · 미응답 23/);
    await page.getByRole("button", { name: "결과 보기" }).click();
    assert.match(await page.locator("#score-estimate-value").textContent(), /46.5 \/ 150/);
    assert.equal(await page.locator('[data-review-question="25"]').count(), 0);
    assert.match(await page.locator("#paper-question-bands .paper-question-band").last().innerText(), /0 \/ 4 정답/);
    await page.locator("#save-diagnostic").click();
    assert.equal(await page.locator("#diagnostic-save-status").innerText(), "이 기기에 결과와 복습할 문항 번호를 저장했어요.");
    assert.match(await page.locator("#saved-diagnostic-list").innerText(), /AMC 12/);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("gmap-local-learning-record-v1:competition-diagnostic-history-v1")).records[0]);
    assert.deepEqual(stored.reviewQuestions, { wrong: [], blank: Array.from({ length: 23 }, (_, index) => index + 2) });
    const review = page.locator('#saved-diagnostic-list [data-authored-question-review]');
    await review.locator('summary').click();
    const blankLink = review.locator('a[data-authored-question-number="2"][data-authored-question-state="blank"]');
    assert.match(await blankLink.getAttribute("href"), /#amc12-2025A-q2$/);
    const [tutor] = await Promise.all([page.waitForEvent("popup"), blankLink.click()]);
    try {
      await tutor.locator('#paper-tutor[open]').waitFor();
      await tutor.locator('#paper-tutor [data-number="2"][aria-current="true"]').waitFor({ state: "attached" });
      assert.match(tutor.url(), /#amc12-2025A-q2$/);
    } finally { await tutor.close(); }
  } finally { await page.close(); }
});

test("versioned AIME practice completion reaches live results and saved review links in both tabs", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const paper = { program: "aime", year: 2022, form: "II" };
  async function solvePractice(view, number) {
    const tutor = view.locator("#paper-tutor[open]");
    await tutor.locator(`.tutor-numbers [data-number="${number}"][aria-current="true"]`).waitFor({ state: "attached" });
    await tutor.locator('.tutor-practice-entry[data-action="practice"]').click();
    const answer = await view.evaluate(({ paper, number }) =>
      window.GFIELDAMCItemPractice.forPaper(paper.program, paper.year, paper.form)[number].answer, { paper, number });
    const input = tutor.locator('input[name="answer"]');
    await input.fill("999999999");
    await tutor.locator('[data-action="grade"]').click();
    assert.equal(await input.isEnabled(), true);
    await input.fill(answer);
    await tutor.locator('[data-action="grade"]').click();
    assert.equal(await input.isDisabled(), true);
  }
  try {
    await page.goto(`${url}?view=details&grade=9&program=aime&year=2022&form=II&locale=ko`);
    await page.evaluate(paper => window.GFIELDStudyNotebook.recordPractice(paper, 15), paper);
    await page.locator('[data-question="1"][data-field="answer"]').fill("001", { force: true });
    await page.locator("#apply-answer-key").click();
    await page.locator(".review-form-actions button[type=submit]").click();
    await page.locator("#save-diagnostic").click();
    const score = await page.locator("#score-estimate-value").textContent();
    const review = page.locator("#saved-diagnostic-list [data-authored-question-review]");
    await review.locator("summary").click();
    const saved = number => review.locator(`[data-authored-question-number="${number}"]`);
    const row = number => page.locator(`#report-review-items-list [data-review-question="${number}"]`);
    assert.notEqual(await saved(15).getAttribute("data-practice-complete"), "true");
    await row(2).locator('[data-open-tutor="2"]').click();
    await solvePractice(page, 2);
    await page.locator("#tutor-close").click();
    await row(2).getByText("유사문제 완료", { exact: true }).waitFor();
    assert.equal(await saved(2).getAttribute("data-practice-complete"), "true");
    const [popup] = await Promise.all([page.waitForEvent("popup"), saved(15).click()]);
    try { await solvePractice(popup, 15); }
    finally { await popup.close(); }
    await row(15).getByText("유사문제 완료", { exact: true }).waitFor();
    assert.match(await saved(15).getAttribute("aria-label"), /유사문제 완료/);
    assert.notEqual(await saved(14).getAttribute("data-practice-complete"), "true");
    assert.equal(await page.locator("#score-estimate-value").textContent(), score);
    for (const [locale, label] of [["en", "Practice complete"], ["zh-Hans", "相似题已完成"]]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await row(15).getByText(label, { exact: true }).waitFor();
      assert.ok((await saved(15).getAttribute("aria-label")).includes(label));
      assert.equal(await review.evaluate(element => element.open), true);
    }
    await page.goto(`${url}?view=details&grade=9&program=aime&year=2023&form=I&locale=ko`);
    await review.locator("summary").click();
    await review.locator('[data-authored-question-number="15"][data-practice-complete="true"]').waitFor();
    assert.match(await saved(15).getAttribute("href"), /#aime-2022II-q15$/);
  } finally { await page.close(); }
});

async function assertLocalQuestion(link, grade, year, number = 1) {
  const dest = new URL(await link.getAttribute("href"), url);
  assert.equal(dest.origin + dest.pathname, url);
  assert.equal(dest.searchParams.get("program"), "kangaroo");
  assert.equal(dest.searchParams.get("grade"), String(grade));
  assert.equal(dest.searchParams.get("year"), String(year));
  assert.equal(dest.searchParams.get("number"), String(number));
}
test("Math Kangaroo retries a selected board without loading another paper", async function () {
  const page = await browser.newPage({ viewport: { width: 740, height: 360 } });
  try {
    const requested = new URL("kangaroo-worked-paper.html?year=2022&form=7-8&number=4&grade=8&locale=en", url);
    const boards = [];
    page.on("request", request => {
      const asset = new URL(request.url()).pathname;
      if (/kangaroo-\d{4}-g\d+-board\.js$/.test(asset)) boards.push(path.posix.basename(asset));
    });
    let attempts = 0;
    await page.route("**/kangaroo-2022-g78-board.js*", route => {
      attempts += 1;
      return attempts === 1 ? route.fulfill({ status: 503 }) : route.continue();
    });
    await page.goto(requested.href);
    const retry = page.locator("#kangaroo-paper-retry");
    await retry.waitFor();
    assert.equal(await page.locator("#kangaroo-paper-open, input[type=file]").count(), 0);
    assert.match(await page.locator("#kangaroo-worked-title").innerText(), /^2022 Math Kangaroo/);
    assert.equal(page.url(), requested.href);
    assert.deepEqual(boards, ["kangaroo-2022-g78-board.js"]);
    await retry.click();
    await page.locator('dialog[open][data-question="4"][data-paper="ready"]').waitFor();
    assert.equal(await retry.isVisible(), false);
    assert.equal(attempts, 2);
    assert.deepEqual(boards, ["kangaroo-2022-g78-board.js", "kangaroo-2022-g78-board.js"]);
    assert.equal(page.url(), requested.href);
  } finally {
    await page.close();
  }
});

test("Math Kangaroo years use matched papers and keep weighted records distinct", async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const library = require("../competition/kangaroo-paper-library.js");
  const practiceBank = require("../competition/kangaroo-paper-practice.js");
  try {
    await page.goto(`${url}?view=details&grade=7&program=kangaroo&year=2024&locale=ko`);
    await page.locator("#kangaroo-grading-options").evaluate(node => { node.open = true; });
    await page.locator("#kangaroo-mode").click();
    const grade = student => page.locator(`[data-kangaroo-grade="${student}"]`);
    const years = page.locator("#kangaroo-years button");
    const verifiedPrintBands = { 2019: [3, 5, 7, 9, 11], 2020: [3, 5, 7, 9, 11], 2021: [3, 5, 7, 9, 11], 2022: [3, 5, 7, 9, 11], 2023: [3, 5, 7, 9, 11], 2024: [3, 5, 7, 9, 11], 2026: [3, 5, 7, 9, 11] };
    const printNotices = {
      2019: {
        3: [["ko", /작은 조각 하나를 한 번 더 반으로/u], ["en", /final halving of one small piece/u], ["zh-Hans", /再对半切一次/u]],
        5: [["ko", /29번은 아래 보기/u], ["en", /options for question 29/u], ["zh-Hans", /第29题请使用以下选项/u]],
        7: [["ko", /6번을 무효 처리/u], ["en", /voided question 6/u], ["zh-Hans", /取消了第6题/u]],
        9: [["ko", /12번은 아래 보기/u], ["en", /options for question 12/u], ["zh-Hans", /第12题请使用以下选项/u]],
        11: [["ko", /네제곱근/u], ["en", /fourth root/u], ["zh-Hans", /四次方根/u]]
      },
      2020: { 7: [["ko", /보기 A와 B의 순서/u], ["en", /Options A and B are in a different order/u], ["zh-Hans", /选项.*顺序不同/u]] },
      2021: {
        3: [["ko", /작은 수에서 큰 수/u], ["en", /from a smaller number to a larger one/u], ["zh-Hans", /从较小的数指向较大的数/u]],
        5: [["ko", /같은 길을 되짚지 않고/u], ["en", /without retracing a road/u], ["zh-Hans", /不走回头路/u]],
        7: [["ko", /거짓말쟁이라고 지목된 사람은 20명/u], ["en", /20 people called knaves/u], ["zh-Hans", /20人被称为说谎者/u]]
      },
      2022: {
        3: [["ko", /19번 영어 보기 E는 90 cm/u], ["en", /option E of question 19 as 90 cm/u], ["zh-Hans", /第19题英文选项E应为90厘米/u]],
        5: [["ko", /14번 그림의 물 깊이는 지문대로 25 cm/u], ["en", /use the depth of 25 cm/u], ["zh-Hans", /第14题时，图中的水深按题干读作25厘米/u]]
      },
      2026: { 9: [["ko", /2026년을 포함/u], ["en", /include 2026/u], ["zh-Hans", /把2026年也算进去/u]] }
    };
    const mawhibaFiles = {
      2020: { 3: "3-4.pdf", 5: "5-6.pdf", 7: "78cadetbookfinal.pdf", 9: "9-10.pdf", 11: "11-12.pdf" },
      2021: { 3: "3-4-2.pdf", 5: "5-6-2.pdf", 7: "7-8.pdf", 9: "9-10-2.pdf", 11: "11-12-2.pdf" },
      2022: { 3: "kangaroo2022_3_4_questions.pdf", 5: "kangaroo2022_5_6_questions.pdf", 9: "9-10kangaro2023jan30.pdf" },
      2023: { 7: "kangaroomath782023.pdf", 9: "kangaroomath2023910.pdf" }
    };
    assert.equal(await years.count(), 8);
    for (const studentGrade of [3, 5, 7, 9, 11]) {
      await grade(studentGrade).click();
      for (const year of library.years) {
        const paper = library.paperFor(studentGrade, year);
        await page.locator(`[data-kangaroo-year="${year}"]`).click();
        await assertLocalQuestion(page.locator("#kangaroo-paper"), studentGrade, year);
        assert.equal(await page.locator("#kangaroo-solutions").getAttribute("href"), null);
        const printEdition = page.locator("#kangaroo-print-edition");
        assert.equal(await printEdition.isVisible(), verifiedPrintBands[year]?.includes(studentGrade) ?? false);
        if (paper.printEditionUrl) {
          await assertLocalQuestion(printEdition, studentGrade, year);
          if (paper.officialKey) {
            assert.equal(await page.locator("#kangaroo-paper").isVisible(), false);
            assert.equal(await page.locator("#kangaroo-key-source").getAttribute("href"), paper.officialKey.url);
            if (year === 2019 && studentGrade === 5) {
              assert.equal(paper.officialKey.answers[2], "D");
              assert.equal(paper.officialKey.answers[17], "D");
            } else if (year === 2019 && studentGrade === 7) {
              assert.deepEqual(paper.officialKey.voidedQuestions, [6]);
              const sixth = page.locator('.paper-mark-row:has([data-field="status"][data-question="6"])');
              assert.equal(await sixth.getAttribute("data-state"), "voided");
              assert.equal(await sixth.locator('[data-field="status"]').isDisabled(), true);
              const voidLabel = sixth.locator(".kangaroo-void-label");
              assert.equal(await voidLabel.isVisible(), true);
              assert.equal(await voidLabel.innerText(), "무효 문항");
            } else if (year === 2019 && studentGrade === 9) {
              assert.equal(paper.officialKey.answers[11], "C");
              assert.equal(paper.officialKey.answers[17], "A");
              assert.equal(paper.officialKey.answers[20], "B");
            } else if (year === 2019 && studentGrade === 11) {
              assert.equal(paper.officialKey.answers[8], "C");
              assert.equal(paper.officialKey.answers[14], "E");
              assert.equal(paper.officialKey.answers[26], "A");
            } else if (year === 2026 && studentGrade === 3) {
              assert.equal(paper.officialKey.answers.length, 24);
              assert.equal(paper.officialKey.answers[15], "B");
            } else if (year === 2026 && studentGrade === 11) {
              assert.equal(paper.officialKey.answers.length, 30);
              assert.equal(paper.officialKey.answers[19], "A");
            } else if ((year === 2022 && [7, 11].includes(studentGrade))
              || (year === 2026 && [5, 7].includes(studentGrade))) {
              const board = practiceBank.editionFor(year, paper.form);
              assert.equal(paper.printPublisher, "cyprus");
              assert.equal(board.publisher, "cyprus");
              assert.equal(paper.officialKey.answers.length, 30);
              assert.deepEqual(paper.officialKey.answers, board.items.map(item => item.source.answer));
              assert.deepEqual(paper.officialKey.voidedQuestions ?? [], []);
            } else if (year === 2026 && studentGrade === 9) {
              const board = practiceBank.editionFor(year, paper.form);
              assert.equal(paper.printPublisher, "cyprus");
              assert.equal(board.publisher, "cyprus");
              assert.equal(paper.officialKey.answers.length, 30);
              assert.deepEqual(paper.officialKey.voidedQuestions ?? [], []);
              assert.equal(paper.officialKey.answers[3], "E");
              assert.equal(board.items[3].source.answer, "D");
              assert.deepEqual(paper.officialKey.answers
                .map((answer, index) => answer === board.items[index].source.answer ? null : index + 1)
                .filter(Boolean), [4]);
              assert.match(paper.printEditionNote.text.ko, /인쇄 문구대로 2026년을 빼면 D.*공식 정답표는 2026년을 포함한 E/u);
            } else if ([2023, 2024].includes(year) && paper.printPublisher === "cyprus") {
              const board = practiceBank.editionFor(year, paper.form);
              assert.equal(board.publisher, "cyprus");
              assert.equal(paper.officialKey.answers.length, studentGrade === 3 ? 24 : 30);
              assert.deepEqual(paper.officialKey.answers, board.items.map(item => item.source.answer));
              assert.deepEqual(paper.officialKey.voidedQuestions ?? [], []);
              if (studentGrade === 3) assert.equal(paper.officialKey.answers[10], year === 2023 ? "E" : "B");
            } else if (paper.printPublisher === "mawhiba") {
              const board = practiceBank.editionFor(year, paper.form);
              assert.equal(board.publisher, "mawhiba");
              assert.deepEqual(paper.officialKey.answers, board.items.map(item => item.source.answer));
            } else {
              assert.equal(paper.officialKey.answers[10], "A");
            }
          }
          const mawhibaFile = mawhibaFiles[year]?.[studentGrade];
          if (mawhibaFile) {
            const editionUrl = new URL(paper.printEditionUrl);
            assert.equal(editionUrl.hostname, "www.kangarooksa.org");
            assert.equal(editionUrl.pathname.split("/").pop(), mawhibaFile);
            for (const [locale, label] of [["ko", "시험지 열기 ↗"], ["en", "Open paper ↗"], ["zh-Hans", "打开试卷 ↗"]]) {
              await page.locator("[data-boarding-content-locale]").selectOption(locale);
              assert.equal(await printEdition.innerText(), label);
            }
            await page.locator("[data-boarding-content-locale]").selectOption("ko");
          } else {
            assert.match(paper.printEditionUrl, new RegExp(`thalescyprus\\.com/wp-content/uploads/${year}/`, "u"));
          }
        }
        const note = page.locator("#kangaroo-print-edition-note");
        const hasSourceNote = year === 2026 && studentGrade === 9;
        const noteTexts = printNotices[year]?.[studentGrade] || [];
        const hasNote = noteTexts.length > 0;
        assert.equal(await note.isVisible(), hasNote);
        assert.equal(await printEdition.getAttribute("aria-describedby"), hasNote ? "kangaroo-print-edition-note" : null);
        if (hasNote) {
          for (const [locale, match] of noteTexts) {
            await page.locator("[data-boarding-content-locale]").selectOption(locale);
            await note.filter({ hasText: match }).waitFor();
            const noteLink = note.locator("a");
            assert.equal(await noteLink.isVisible(), hasSourceNote);
            if (hasSourceNote) assert.match(await noteLink.getAttribute("href"), /mathkangaroo\.org.+2026-MK-Sample-Questions\.pdf#page=9$/u);
            else assert.equal(await noteLink.getAttribute("href"), null);
            if (year === 2019 && [5, 9].includes(studentGrade)) assert.equal(await note.locator(".math-fraction").count(), 5);
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
          }
          await page.locator("[data-boarding-content-locale]").selectOption("ko");
        }
        if (verifiedPrintBands[year]) {
          const worked = page.locator("#kangaroo-worked-paper");
          const supported = verifiedPrintBands[year].includes(studentGrade);
          assert.equal(await worked.isVisible(), supported);
          if (supported) {
            const link = new URL(await worked.getAttribute("href"), page.url());
            assert.equal(link.searchParams.get("year"), String(year));
            assert.equal(link.searchParams.get("form") || "5-6", paper.form);
            if (year === 2021 || year === 2022) {
              const domains = await page.locator('[data-field="domain"]').evaluateAll(controls => controls.map(control => control.value));
              assert.equal(domains.length, studentGrade === 3 ? 24 : 30);
              assert.ok(domains.every(Boolean));
            }
          }
        }
        assert.equal(new URL(page.url()).searchParams.get("year"), String(year));
      }
      assert.equal(await page.locator(".paper-mark-row").count(), studentGrade === 3 ? 24 : 30);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    }
    await grade(7).click();
    for (const [year, points] of [[2026, 120], [2025, 115], [2024, 110]]) {
      await page.locator(`[data-kangaroo-year="${year}"]`).click();
      assert.equal(await page.locator('[data-question="1"][data-field="status"]').inputValue(), "unmarked");
      await page.locator('[data-field="status"]').evaluateAll((controls, deductionCount) => {
        controls.forEach((control, index) => {
          control.value = index >= controls.length - deductionCount ? "blank" : "correct";
          control.dispatchEvent(new Event("change", { bubbles: true }));
        });
      }, (120 - points) / 5);
      await page.getByRole("button", { name: "결과 보기" }).click();
      assert.match(await page.locator("#score-estimate-value").innerText(), new RegExp(points + " / 120"));
      const comparison = page.locator("#paper-score-overview .paper-score-grade #official-percentile-result");
      assert.equal(await comparison.count(), year === 2025 ? 1 : 0);
      if (year === 2025) assert.match(await comparison.innerText(), /Grade 7 · 미국 전국 4위 · 백분위 97.8/);
      assert.equal(await page.locator("#kangaroo-result-solutions").getAttribute("href"), await page.locator("#kangaroo-worked-paper").getAttribute("href"));
      await page.locator("#save-diagnostic").click();
      assert.match(await page.locator(`[data-kangaroo-year="${year}"]`).innerText(), new RegExp(points + "/120"));
    }
    const groups = page.locator('.paper-cumulative-group[data-program="kangaroo"]');
    assert.equal(await groups.count(), 2);
    assert.match(await groups.locator('xpath=self::*[@data-edition="us"]/summary').innerText(), /누적 1회/);
    assert.match(await groups.locator('xpath=self::*[@data-edition="cyprus"]/summary').innerText(), /누적 2회/);
    assert.match(await page.locator("#paper-score-forecast-value").innerText(), /3회가 필요/);
    await page.locator("[data-boarding-content-locale]").selectOption("en");
    await page.locator("#kangaroo-print-edition").filter({ hasText: "Open paper" }).waitFor();
    await page.locator("#score-estimate-value").filter({ hasText: "Your score" }).waitFor();
    await page.locator("[data-boarding-content-locale]").selectOption("zh-Hans");
    await page.locator("#kangaroo-print-edition").filter({ hasText: "打开试卷" }).waitFor();
    await page.locator("#score-estimate-value").filter({ hasText: "你的分数" }).waitFor();
    await page.reload();
    assert.match(await page.locator('[data-kangaroo-year="2024"]').innerText(), /110\/120/);
    assert.equal(await page.locator('[data-kangaroo-year="2024"]').getAttribute("aria-pressed"), "true");
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test("Math Kangaroo scores the exact verified 2025 US and registered Cyprus keys without loading a PDF", async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  const pdfRequests = [];
  page.on("request", request => { if (/^https:\/\/mathkangaroo\.org\/.+\.pdf(?:$|[?#])/iu.test(request.url())) pdfRequests.push(request.url()); });
  try {
    const library = require("../competition/kangaroo-paper-library.js");
    await page.goto(`${url}?view=details&program=kangaroo&grade=7&year=2025&locale=ko`);
    await assertLocalQuestion(page.locator("#kangaroo-paper"), 7, 2025);
    assert.equal(await page.locator("#kangaroo-grading-options").getAttribute("open"), null);
    assert.equal(await page.locator("#kangaroo-key-state").isVisible(), false);
    for (const [locale, summary, instructions] of [["en", "Scoring options", "Complete the paper, enter your answers, then score them."], ["zh-Hans", "评分选项", "完成试卷后，输入答案并评分。"], ["ko", "채점 옵션", "시험지를 풀고 답을 입력한 뒤 채점하세요."]]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      assert.equal(await page.locator("#kangaroo-grading-summary").innerText(), summary);
      assert.equal(await page.locator("#review-program-instructions").innerText(), instructions);
      assert.equal(await page.locator("#kangaroo-key-state").isVisible(), false);
    }
    await page.locator('.paper-mark-row:has([data-question="1"]) [data-omr-choice="C"]').click();
    await page.locator('.paper-mark-row:has([data-question="30"]) [data-omr-choice="A"]').click();
    await page.locator("#kangaroo-grading-options").evaluate(node => { node.open = true; });
    const mode = page.locator("#kangaroo-mode");
    await mode.click();
    assert.equal(await page.evaluate(() => document.activeElement?.id), "kangaroo-mode");
    await mode.click();
    assert.equal(await page.locator('.paper-mark-row:has([data-question="1"]) [data-omr-choice="C"]').getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator('.paper-mark-row:has([data-question="30"]) [data-omr-choice="A"]').getAttribute("aria-pressed"), "true");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    assert.equal(await page.evaluate(() => ["kangaroo-grading-summary", "kangaroo-key-source", "kangaroo-key-open", "kangaroo-mode"]
      .every(id => document.getElementById(id).getBoundingClientRect().height >= 44)), true);
    await page.getByRole("button", { name: "채점하기", exact: true }).click();
    assert.match(await page.locator("#score-estimate-value").innerText(), /3 \/ 120/);
    assert.equal(await page.locator("#answer-key-result-note a").getAttribute("href"), "https://mathkangaroo.org/mks/wp-content/uploads/2026/04/2025.pdf");

    await page.locator('[data-kangaroo-grade="3"]').click();
    assert.equal(await page.locator(".review-report").isVisible(), false);
    assert.equal(await page.locator("#kangaroo-key-state").isVisible(), false);
    await page.locator('.paper-mark-row:has([data-question="1"]) [data-omr-choice="A"]').click();
    await page.getByRole("button", { name: "채점하기", exact: true }).click();
    assert.match(await page.locator("#score-estimate-value").innerText(), /3 \/ 96/);

    await page.locator('[data-kangaroo-grade="7"]').click();
    await page.locator('[data-kangaroo-year="2019"]').click();
    assert.equal(await page.locator("#kangaroo-key-source").getAttribute("href"), library.paperFor(7, 2019).officialKey.url);
    assert.equal(await page.locator("#kangaroo-grading-options").getAttribute("open"), "");
    assert.equal(await page.locator("#kangaroo-key-state").isVisible(), false);
    await page.locator('.paper-mark-row:has([data-question="1"]) [data-omr-choice="E"]').click();
    await page.getByRole("button", { name: "채점하기", exact: true }).click();
    assert.match(await page.locator("#score-estimate-value").innerText(), /3 \/ 117/);
    await mode.click();
    await page.locator("#clear-marks").click();
    await mode.click();
    assert.equal(await page.locator('.paper-mark-row:has([data-question="1"]) [data-omr-choice="E"]').getAttribute("aria-pressed"), "false");
    assert.deepEqual(pdfRequests, []);
  } finally {
    await page.close();
  }
});

test("Kangaroo PDF grading saves the weighted result and keeps an entered review reason", async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  try {
    await page.route(/kangaroo-answer-key\.js/, route => route.fulfill({
      contentType: "text/javascript",
      body: `window.GFIELDKangarooAnswerKey = {
        sourceFor: () => "https://example.test/official.pdf",
        read: async () => ({ 7: Array(30).fill("A") })
      };`
    }));
    await page.goto(`${url}?view=details&program=kangaroo&grade=7&year=2025&locale=ko`);
    await page.locator("#kangaroo-grading-options").evaluate(node => { node.open = true; });
    const upload = page.locator("#kangaroo-key-file");
    await upload.setInputFiles({ name: "fixture.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF fixture") });
    await page.locator("#kangaroo-key-state").filter({ hasText: "2025년 공식 정답표" }).waitFor();
    for (const question of [1, 11, 21]) await page.locator(`.paper-mark-row:has([data-question="${question}"]) [data-omr-choice="A"]`).click();
    await page.locator('.paper-mark-row:has([data-question="30"]) [data-omr-choice="B"]').click();
    const submit = page.getByRole("button", { name: "채점하기", exact: true });
    await submit.click();
    assert.match(await page.locator("#score-estimate-value").innerText(), /12 \/ 120/);
    const reason = page.locator('[data-field="reason"][data-question="30"]');
    await reason.selectOption("calculation");
    await submit.click();
    const saved = await page.evaluate(() => GFIELDLocalLearningRecord.storage.loadCompetitionDiagnosticHistory(7, "kangaroo")[0]);
    assert.deepEqual(saved.reasons, [{ id: "calculation", count: 1 }]);
    assert.equal(saved.summary.blank, 26);
    assert.equal(saved.paper.points, 12);
    assert.equal(await page.locator('[data-kangaroo-year="2025"] .paper-complete-badge').innerText(), "✓ 12/120");
    assert.deepEqual(saved.reviewQuestions.wrong, [30]);
    assert.equal(saved.reviewQuestions.blank.length, 26);
    await page.reload();
    const review = page.locator("#saved-diagnostic-list [data-kangaroo-question-review]").first();
    await review.locator("summary").click();
    const restored = review.locator('a[data-kangaroo-review-number="30"]');
    const target = new URL(await restored.getAttribute("href"), page.url());
    assert.deepEqual(["year", "form", "number", "locale"].map(key => target.searchParams.get(key)), ["2025", "7-8", "30", "ko"]);
    assert.equal(await restored.getAttribute("data-kangaroo-review-state"), "wrong");
  } finally {
    await page.close();
  }
});

test("Kangaroo concept review keeps the authored title and the matching board across languages and saved results", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.route(/kangaroo-answer-key\.js/, route => route.fulfill({
      contentType: "text/javascript",
      body: 'window.GFIELDKangarooAnswerKey = { sourceFor: () => "https://example.test/key.pdf", read: async () => ({ 7: Array(30).fill("A") }) };'
    }));
    await page.goto(`${url}?view=details&program=kangaroo&grade=7&year=2025&locale=ko`, { waitUntil: "networkidle" });
    await page.locator("#kangaroo-grading-options").evaluate(node => { node.open = true; });
    await page.locator("#kangaroo-key-file").setInputFiles({ name: "fixture.pdf", mimeType: "application/pdf", buffer: Buffer.from("fixture") });
    await page.locator("#kangaroo-key-state").filter({ hasText: "2025년 공식 정답표" }).waitFor();
    await page.locator('.paper-mark-row:has([data-question="17"]) [data-omr-choice="B"]').click();
    await page.locator(".review-form-actions button[type=submit]").click();
    const current = page.locator('#current-paper-learning-profile [data-concept="forbidden-run-constraints"]');
    const saved = page.locator('#saved-diagnostic-list [data-concept="forbidden-run-constraints"]');
    const rational = page.locator('#current-paper-learning-profile [data-concept="signed-integer-operations"]');
    const titles = await page.evaluate(() => GFIELDKangarooPaperPractice.referenceFor(2025, "7-8", 17).title);
    for (const locale of ["ko", "en", "zh-Hans"]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await page.waitForFunction(({ locale, expected }) => {
        const row = document.querySelector('#current-paper-learning-profile [data-concept="forbidden-run-constraints"]');
        return row?.textContent.includes(expected) && new URL(row.querySelector(".kangaroo-board-link")?.href || location.href).searchParams.get("locale") === locale;
      }, { locale, expected: titles[locale] }, { timeout: 4500 });
      for (const item of [current, saved]) {
        assert.ok((await item.textContent()).includes(titles[locale]));
        const destination = new URL(await item.locator(".kangaroo-board-link").getAttribute("href"), page.url());
        assert.deepEqual(["year", "form", "number", "locale"].map(key => destination.searchParams.get(key)),
          ["2025", "7-8", "17", locale]);
      }
      const course = new URL(await rational.locator('a:not(.kangaroo-board-link)').getAttribute("href"), page.url());
      assert.match(course.pathname, /unit-workbook\.html$/);
      assert.deepEqual(["cluster", "conceptNode", "study", "locale"].map(key => course.searchParams.get(key)),
        ["7.NS.A", "rational-operations", "1", locale]);
    }
    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await saved.count(), 1);
    assert.match(await saved.locator(".kangaroo-board-link").getAttribute("href"), /number=17/);
  } finally {
    await page.close();
  }
});

test("Kangaroo opens the requested worked problem in the review page and reuses only the current paper frame", async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  try {
    await page.route(/kangaroo-answer-key\.js/, route => route.fulfill({
      contentType: "text/javascript",
      body: 'window.GFIELDKangarooAnswerKey = { sourceFor: () => "https://example.test/key.pdf", read: async () => ({ 7: Array(30).fill("A") }) };'
    }));
    await page.goto(`${url}?view=details&program=kangaroo&grade=7&year=2025&locale=ko`);
    await page.locator("#kangaroo-grading-options").evaluate(node => { node.open = true; });
    await page.locator("#kangaroo-key-file").setInputFiles({ name: "fixture.pdf", mimeType: "application/pdf", buffer: Buffer.from("fixture") });
    await page.locator("#kangaroo-key-state").filter({ hasText: "2025년 공식 정답표" }).waitFor();
    await page.locator('.paper-mark-row:has([data-question="1"]) [data-omr-choice="A"]').click();
    await page.locator(".review-form-actions button[type=submit]").click();
    const reportUrl = page.url();
    const works = page.locator(".kangaroo-review-dialog");
    const frame = works.frameLocator("iframe");
    const third = page.locator('li[data-review-question="3"] .kangaroo-board-link');
    const fourth = page.locator('li[data-review-question="4"] .kangaroo-board-link');
    await third.click();
    await frame.locator('dialog[open][data-question="3"][data-paper="ready"]').waitFor();
    await frame.locator("html").evaluate(node => { node.dataset.reviewFixture = "retained"; });
    await frame.locator('[data-board="close"]').click();
    await works.waitFor({ state: "hidden" });
    await page.waitForFunction(() => document.activeElement?.closest('li[data-review-question="3"]'));
    await fourth.click();
    await frame.locator("html[data-review-fixture]").waitFor({ state: "attached" });
    await page.waitForFunction(() => [...document.querySelectorAll(".kangaroo-review-dialog iframe")]
      .some(iframe => new URL(iframe.contentWindow.location.href).searchParams.get("number") === "4"));
    assert.match(await page.locator("#score-estimate-value").textContent(), /3\s*\/\s*120/);
    assert.equal(page.url(), reportUrl);
    await page.keyboard.press("Escape");
    await works.waitFor({ state: "hidden" });
    await page.locator('[data-kangaroo-year="2026"]').click();
    await page.locator("#kangaroo-worked-paper").click();
    await frame.locator('dialog[open][data-paper="ready"] [data-board="title"]').filter({ hasText: "2026" }).waitFor();
    assert.equal(await frame.locator("html[data-review-fixture]").count(), 0);
  } finally {
    await page.close();
  }
});

test("2025 Kangaroo Grades 3–12 link review items to the matching practice in all three languages", async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  try {
    await page.route(/kangaroo-answer-key\.js/, route => route.fulfill({
      contentType: "text/javascript",
      body: 'window.GFIELDKangarooAnswerKey = { sourceFor: () => "https://example.test/key.pdf", read: async () => ({ 3: Array(24).fill("A"), 5: Array(30).fill("A"), 7: Array(30).fill("A"), 9: Array(30).fill("A"), 11: Array(30).fill("A") }) };'
    }));
    await page.goto(`${url}?view=details&program=kangaroo&grade=6&year=2025&locale=ko`);
    await page.locator("#kangaroo-grading-options").evaluate(node => { node.open = true; });
    await assertLocalQuestion(page.locator("#kangaroo-paper"), 6, 2025, 1);
    assert.equal(await page.locator("[data-kangaroo-practice]").count(), 0);
    await page.locator("#kangaroo-key-file").setInputFiles({ name: "fixture.pdf", mimeType: "application/pdf", buffer: Buffer.from("fixture") });
    await page.locator("#kangaroo-key-state").filter({ hasText: "2025년 공식 정답표" }).waitFor();
    await page.locator('.paper-mark-row:has([data-question="13"]) [data-omr-choice="B"]').click();
    await page.getByRole("button", { name: "채점하기", exact: true }).click();
    assert.equal(await page.locator("[data-kangaroo-practice]").count(), 30);
    const card = page.locator('[data-kangaroo-practice="13"]');
    assert.match(await card.locator("..").locator(".kangaroo-review-summary").innerText(), /내 답 B · 정답 A/);
    const boardLink = card.locator("..").locator(".kangaroo-board-link");
    const assertWorkedRoute = async (link, expected) => {
      const workedUrl = new URL(await link.getAttribute("href"), page.url());
      assert.match(workedUrl.pathname, /kangaroo-worked-paper\.html$/);
      assert.deepEqual(Object.fromEntries(workedUrl.searchParams), expected);
    };
    await assertWorkedRoute(boardLink, { number: "13", locale: "ko", grade: "6" });
    await card.locator(":scope > summary").click();
    await assertLocalQuestion(card.locator(".kangaroo-practice-hint a"), 6, 2025, 13);
    await card.locator("input").fill("3");
    await card.locator("input").press("Enter");
    assert.equal(await card.locator("output").innerText(), "맞았어요.");
    await card.locator(".kangaroo-practice-solution summary").click();
    assert.equal(await card.getByRole("math").count(), 6);
    for (const [locale, title, feedback] of [["en", "Similar problem", "Correct."], ["zh-Hans", "相似题", "答对了。"]]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await card.locator(":scope > summary").filter({ hasText: title }).waitFor();
      assert.equal(await card.locator("output").innerText(), feedback);
      assert.equal(await card.locator("input").inputValue(), "3");
      assert.equal(await card.locator(".kangaroo-practice-solution").getAttribute("open"), "");
      assert.equal(new URL(await boardLink.getAttribute("href"), url).searchParams.get("locale"), locale);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    }
    const saved = await page.evaluate(() => GFIELDLocalLearningRecord.storage.loadCompetitionDiagnosticHistory(6, "kangaroo")[0]);
    assert.equal(saved.concepts.length, 30);
    assert.deepEqual(saved.concepts.find(({ id }) => id === "basic-probability"), { id: "basic-probability", correct: 0, wrong: 1, blank: 0 });
    assert.equal(Object.hasOwn(saved, "answers"), false);
    await page.locator('[data-kangaroo-grade="7"]').click();
    assert.equal(await page.locator("[data-kangaroo-practice]").count(), 0);
    assert.match(await page.locator("#kangaroo-worked-paper").getAttribute("href"), /form=7-8$/);
    await assertLocalQuestion(page.locator("#kangaroo-paper"), 7, 2025, 1);
    await page.locator(".review-form-actions button[type=submit]").click();
    const gradeSevenCard = page.locator('[data-kangaroo-practice="17"]');
    assert.equal(await page.locator("[data-kangaroo-practice]").count(), 30);
    await assertWorkedRoute(gradeSevenCard.locator("..").locator(".kangaroo-board-link"), { number: "17", locale: "zh-Hans", grade: "7", form: "7-8" });
    await assertLocalQuestion(gradeSevenCard.locator(".report-review-source-link"), 7, 2025, 17);
    await page.locator('[data-kangaroo-grade="4"]').click();
    await assertLocalQuestion(page.locator("#kangaroo-paper"), 4, 2025, 1);
    await page.locator(".review-form-actions button[type=submit]").click();
    assert.match(await page.locator("#score-estimate-value").innerText(), /0 \/ 96/);
    assert.equal(await page.locator("[data-kangaroo-practice]").count(), 24);
    const gradeFourCard = page.locator('[data-kangaroo-practice="19"]');
    await assertWorkedRoute(gradeFourCard.locator("..").locator(".kangaroo-board-link"), { number: "19", locale: "zh-Hans", grade: "4", form: "3-4" });
    await assertLocalQuestion(gradeFourCard.locator(".report-review-source-link"), 4, 2025, 19);
    await page.locator('[data-kangaroo-grade="10"]').click();
    await page.locator(".review-form-actions button[type=submit]").click();
    assert.match(await page.locator("#score-estimate-value").innerText(), /0 \/ 120/);
    assert.equal(await page.locator("[data-kangaroo-practice]").count(), 30);
    const gradeTenCard = page.locator('[data-kangaroo-practice="29"]');
    await assertWorkedRoute(gradeTenCard.locator("..").locator(".kangaroo-board-link"), { number: "29", locale: "zh-Hans", grade: "10", form: "9-10" });
    await assertLocalQuestion(gradeTenCard.locator(".report-review-source-link"), 10, 2025, 29);
    await page.locator('[data-kangaroo-grade="12"]').click();
    await page.locator(".review-form-actions button[type=submit]").click();
    assert.match(await page.locator("#score-estimate-value").innerText(), /0 \/ 120/);
    assert.equal(await page.locator("[data-kangaroo-practice]").count(), 30);
    const gradeTwelveCard = page.locator('[data-kangaroo-practice="29"]');
    await assertWorkedRoute(gradeTwelveCard.locator("..").locator(".kangaroo-board-link"), { number: "29", locale: "zh-Hans", grade: "12", form: "11-12" });
    await assertLocalQuestion(gradeTwelveCard.locator(".report-review-source-link"), 12, 2025, 29);
    await page.locator('[data-kangaroo-year="2024"]').click();
    assert.equal(await page.locator("[data-kangaroo-practice]").count(), 0);
    assert.match(await page.locator("#kangaroo-worked-paper").getAttribute("href"), /form=11-12&year=2024$/);
    await page.locator("#kangaroo-grading-options").evaluate(node => { node.open = true; });
    await page.locator("#kangaroo-key-file").setInputFiles({ name: "fixture.pdf", mimeType: "application/pdf", buffer: Buffer.from("fixture") });
    await page.locator("#kangaroo-key-state").filter({ hasText: "2024" }).waitFor();
    await page.locator(".review-form-actions button[type=submit]").click();
    assert.equal(await page.locator("[data-kangaroo-practice]").count(), 30);
    for (const [number, mode, answer] of [[5, "decimal", "３７．５０"], [21, "text", "−２"]]) {
      const card = page.locator(`[data-kangaroo-practice="${number}"]`);
      const input = card.locator("input");
      const submit = card.locator("button[type=submit]");
      await card.locator("summary").first().click();
      assert.equal(await input.getAttribute("inputmode"), mode);
      await input.fill("?");
      await submit.click();
      assert.equal(await card.locator("output").getAttribute("data-result"), "invalid");
      await input.fill(answer);
      await submit.click();
      assert.equal(await card.locator("output").getAttribute("data-result"), "correct");
    }
  } finally {
    await page.close();
  }
});


test("Kangaroo worked paper waits for its library before showing the selected source", async function () {
  const page = await browser.newPage();
  try {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/kangaroo-paper-library.js*", async function (route) {
      await new Promise(resolve => setTimeout(resolve, 350));
      await route.continue();
    });
    const target = new URL("kangaroo-worked-paper.html?form=9-10&number=30&locale=zh-Hans", url);
    await page.goto(target.href);
    await page.locator('dialog[open][data-paper="ready"][data-question="30"]').waitFor();
    assert.equal(await page.locator("#kangaroo-paper-source, input[type=file]").count(), 0);
    assert.ok(await page.evaluate(() => performance.getEntriesByType("resource").some(r => r.name.endsWith("/2025-g910/30.webp"))));
    assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans-SG");
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test("Math Kangaroo keeps answers in the tab for the exact student grade and printed round", async function () {
  const context = await browser.newContext({ viewport: { width: 320, height: 740 } });
  try {
    const page = await context.newPage();
    await page.goto(`${url}?view=details&grade=7&program=kangaroo&year=2019&locale=ko`);
    const question = number => page.locator(`[data-field="answer"][data-question="${number}"]`);
    const choose = (number, letter) => page.locator(`.paper-mark-row:has([data-question="${number}"]) [data-omr-choice="${letter}"]`).click();
    const grade = number => page.locator(`[data-kangaroo-grade="${number}"]`);
    const year = number => page.locator(`[data-kangaroo-year="${number}"]`);
    assert.equal(await page.locator("#review-grade").isVisible(), false);
    assert.equal(await grade(7).getAttribute("aria-pressed"), "true");
    assert.equal(await question(6).isDisabled(), true);
    await choose(1, "E");
    await grade(8).focus();
    await page.keyboard.press("Enter");
    assert.equal(await grade(8).getAttribute("aria-pressed"), "true");
    assert.equal(await grade(8).evaluate(button => document.activeElement === button), true);
    assert.equal(await question(1).inputValue(), "");
    await choose(1, "B");
    await grade(7).click();
    assert.equal(await question(1).inputValue(), "E");
    await year(2025).click();
    await choose(1, "C");
    await page.reload();
    assert.equal(await question(1).inputValue(), "C");
    const other = await context.newPage();
    await other.goto(page.url());
    assert.equal(await other.locator('[data-field="answer"][data-question="1"]').inputValue(), "");
    await other.close();
    await page.locator("#kangaroo-grading-options > summary").click();
    await page.locator("#kangaroo-mode").click();
    assert.equal(await question(1).count(), 0);
    await page.locator("#kangaroo-mode").click();
    assert.equal(await question(1).inputValue(), "C");
    await page.locator("#clear-marks").click();
    await page.reload();
    assert.equal(await question(1).inputValue(), "");
    await year(2019).click();
    assert.equal(await question(1).inputValue(), "E");
    assert.equal(await question(6).inputValue(), "");
    await grade(8).click();
    assert.equal(await question(1).inputValue(), "B");
  } finally {
    await context.close();
  }
});

test("untimed results score typed answers in AMC 8, AMC 10, AMC 12, and AIME without a separate key preview", async function () {
  const cases = [
    { program: "amc8", year: 2023, form: "", first: "D", second: "A", count: 25, graded: 25, locale: "ko" },
    { program: "amc10", year: 2021, form: "C", first: "C", second: "A", count: 25, graded: 25, locale: "en" },
    { program: "amc12", year: 2025, form: "A", first: "E", second: "A", count: 25, graded: 24, locale: "zh-Hans" },
    { program: "aime", year: 2023, form: "II", first: "220", second: "000", count: 15, graded: 15, locale: "zh-Hans" }
  ];
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    for (const row of cases) {
      const { program, year, form, first, second, count, graded, locale } = row;
      await page.goto(`${url}?view=details&${new URLSearchParams({ grade: "8", program, year, form, locale })}`);
      const answers = page.locator(".paper-mark-row [data-field=answer]");
      await answers.first().waitFor({ state: "attached" });
      assert.equal(await answers.count(), count);
      const gradeAction = { ko: "결과 보기", en: "View results", "zh-Hans": "查看结果" }[locale];
      await page.waitForFunction(label => document.querySelector("#answer-entry-guide p").textContent.includes(label), gradeAction);
      const firstInput = page.locator('[data-question="1"][data-field="answer"]');
      const secondInput = page.locator('[data-question="2"][data-field="answer"]');
      if (program === "aime") {
        await firstInput.fill(first);
        await secondInput.fill(second);
      } else {
        await page.locator(`.paper-mark-row:nth-child(1) [data-omr-choice="${first}"]`).click();
        await page.locator(`.paper-mark-row:nth-child(2) [data-omr-choice="${second}"]`).click();
      }
      assert.equal(await page.evaluate(() => GFIELDOriginalPaperExam.isRunning()), false);
      await page.locator('.review-form-actions button[type="submit"]').click();
      await page.locator(".review-report").waitFor();
      const counts = await page.locator(".paper-mark-row [data-field=status]").evaluateAll(nodes => {
        const values = nodes.map(node => node.value);
        return ["correct", "wrong", "blank", "unmarked"].map(status => values.filter(value => value === status).length);
      });
      assert.deepEqual(counts, [1, 1, graded - 2, count - graded], program);
      assert.equal(await page.locator("#answer-key-result-note").isVisible(), true);
      assert.match(await page.locator("#answer-key-result-note a").getAttribute("href"), new RegExp(`/${program}/${year}${form}/answers$`));
      if (program === "aime") {
        const wrongRow = page.locator('#report-review-items-list [data-review-question="2"]');
        assert.equal(await wrongRow.getAttribute("data-review-answer"), "000");
      }
      if (program === "amc12") assert.equal(await answers.last().isDisabled(), true);
    }
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test("answer-only submissions regrade edits and clear stale results when the last answer is removed", async function () {
  const page = await browser.newPage();
  try {
    await page.goto(`${url}?view=details&grade=7&program=amc8&year=2023`);
    const row = page.locator(".paper-mark-row").first();
    const results = page.locator('.review-form-actions button[type="submit"]');
    const report = page.locator(".review-report");
    await row.locator('[data-omr-choice="A"]').click();
    await results.click();
    await report.waitFor();
    assert.equal(await row.locator("[data-field=status]").inputValue(), "wrong");
    await row.locator('[data-omr-choice="D"]').click();
    await results.click();
    await report.waitFor();
    assert.equal(await row.locator("[data-field=status]").inputValue(), "correct");
    await row.locator('[data-omr-choice="D"]').click();
    await results.click();
    assert.equal(await report.isVisible(), false);
    await page.locator("#paper-error").waitFor();
    assert.equal(await row.locator('[data-omr-choice="A"]').evaluate(button => button === document.activeElement), true);
    await row.locator('[data-omr-choice="A"]').click();
    await results.click();
    await report.waitFor();
    await row.locator("[data-field=status]").selectOption("unmarked");
    await results.click();
    await report.waitFor();
    assert.equal(await row.locator("[data-field=status]").inputValue(), "unmarked");
  } finally {
    await page.close();
  }
});

test("the AMC 8 date gap and original paper language are visible before opening a paper", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(url + "?view=details&program=amc8&year=2023&locale=ko");
    for (const [code, title, language] of [
      ["ko", "최근 8회 기출", "원본 시험지 · 영어"],
      ["en", "Last 8 contests", "Original paper · English"],
      ["zh-Hans", "最近8届试题", "原版试卷 · 英文"]
    ]) {
      await page.locator("[data-boarding-content-locale]").selectOption(code);
      assert.equal(await page.locator("#paper-choice-title").innerText(), title);
      assert.equal(await page.locator("#paper-choice-language").innerText(), language);
      assert.match(await page.locator("#paper-choice-schedule").innerText(), /2020.*2022/);
      assert.deepEqual(await page.locator(".paper-choice").evaluateAll(nodes => nodes.map(n => n.dataset.paperYear)),
        ["2026", "2025", "2024", "2023", "2022", "2020", "2019", "2018"]);
      for (const [width, height] of [[320,640], [390,844], [844,390], [1366,850]]) {
        await page.setViewportSize({ width, height });
        const fits = await page.locator("#paper-choice-language").evaluate(node => {
          const r = node.getBoundingClientRect();
          return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight && document.documentElement.scrollWidth <= innerWidth;
        });
        assert.ok(fits, code + " / " + width);
      }
    }
    await page.locator('[data-review-program="amc10"]').click();
    assert.equal(await page.locator("#paper-choice-schedule").isVisible(), false);
    assert.equal(await page.locator('[data-paper-year="2021"]').count(), 4);
  } finally { await page.close(); }
});

test("draft answers survive cancellation, an untimed start and reload; a partial submission counts actual answers and opens the wrong question", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  try {
    const pdf = require("./paper-pdf-fixture.cjs")(3);
    await page.route("**/images/past-contests/pdf/**", r => r.fulfill({
      contentType: "application/pdf", headers: { "access-control-allow-origin": "*" }, body: pdf
    }));
    await page.goto(url + "?view=details&grade=7&program=amc8&year=2023&locale=ko");
    await page.locator('[data-paper-year="2023"]').tap();
    const ready = () => page.waitForFunction(() => document.querySelector("#paper-book").dataset.renderState === "ready");
    await ready();
    await page.locator("#book-tab-answers").tap();
    const [right, wrong] = await page.evaluate(() => {
      const key = n => GFIELDAMCOriginalAnswerKeyReference.answerFor("amc8", 2023, "", n).correctAnswer;
      return [key(1), key(24) === "A" ? "B" : "A"];
    });
    const answer = n => page.locator('[data-question="' + n + '"][data-field="answer"]');
    for (const [n, choice] of [[1, right], [24, wrong]]) {
      await page.locator('.paper-mark-row:has([data-question="' + n + '"]) [data-omr-choice="' + choice + '"]').tap();
    }
    assert.equal(await page.locator("#original-exam-start").innerText(), "이어서 풀기");
    for (const button of ["#clear-marks", "#original-exam-restart"]) {
      await page.locator(button).tap();
      assert.ok(await page.locator("#exam-confirm").isVisible());
      await page.locator("#exam-confirm-cancel").tap();
      assert.equal(await answer(1).inputValue(), right);
      assert.equal(await answer(24).inputValue(), wrong);
    }
    await page.locator("#exam-timed").uncheck();
    await page.locator("#original-exam-start").tap();
    await page.reload();
    await ready();
    assert.equal(await page.evaluate(() => GFIELDOriginalPaperExam.isRunning()), true);
    assert.ok(await page.locator("#original-exam-clock").isHidden());
    assert.equal(await answer(1).inputValue(), right);
    assert.equal(await answer(24).inputValue(), wrong);
    await page.locator("#book-tab-answers").tap();
    const submit = page.locator(".review-form-actions button[type=submit]");
    await submit.tap();
    assert.match(await page.locator("#exam-confirm-title").innerText(), /23/);
    await page.locator("#exam-confirm-cancel").tap();
    assert.equal(await page.evaluate(() => GFIELDOriginalPaperExam.isRunning()), true);
    assert.equal(await page.locator(".saved-diagnostic-entry").count(), 0);
    await submit.tap();
    await page.locator("#exam-confirm-action").tap();
    for (const [code, summary] of [
      ["ko", "답안 2/25 · 정답 1 · 오답 1 · 미응답 23"],
      ["en", "Answered 2/25 · Correct 1 · Incorrect 1 · Unanswered 23"],
      ["zh-Hans", "已作答 2/25 · 答对 1 · 答错 1 · 未作答 23"]
    ]) {
      await page.locator("[data-boarding-content-locale]").selectOption(code);
      assert.equal(await page.locator("#report-intro").innerText(), summary);
      assert.equal(await page.locator(".saved-diagnostic-entry [data-response-summary]").innerText(), summary);
    }
    assert.equal(await page.locator("#report-review-items-list").evaluate(el => getComputedStyle(el).listStyleType), "none");
    const button = page.locator("#tutor-report-open");
    const box = await button.boundingBox();
    assert.ok(box && box.height >= 44);
    await button.tap();
    await page.locator('#paper-tutor[open] [data-number="24"][aria-current="true"]').waitFor({ state: "attached" });
  } finally { await page.close(); }
});
